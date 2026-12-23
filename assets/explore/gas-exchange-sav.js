/* Gr11 Gas Exchange — why big animals need lungs.
 * Body modelled as a ball (round body), a thin sheet (flat body, like a
 * flatworm) or a ball with lungs and blood. Oxygen demand grows with volume,
 * supply through the skin with surface area, and diffusion time with the
 * square of the distance (t ≈ x² / 2D, D ≈ 2 × 10⁻⁹ m²/s in tissue).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Cross-section of a body coloured by how much oxygen reaches it', af: 'Deursnee van \'n liggaam, gekleur volgens hoeveel suurstof dit bereik' },
    body: { en: 'Body', af: 'Liggaam' }, size: { en: 'Size', af: 'Grootte' }, shape: { en: 'Body plan', af: 'Liggaamsplan' },
    round: { en: 'Round', af: 'Rond' }, flat: { en: 'Flat (like a flatworm)', af: 'Plat (soos \'n platwurm)' }, lungs: { en: 'Round + lungs and blood', af: 'Rond + longe en bloed' },
    res: { en: 'Gas exchange', af: 'Gaswisseling' }, sa: { en: 'Surface area', af: 'Oppervlakte' }, vol: { en: 'Volume', af: 'Volume' },
    ratio: { en: 'Surface area : volume', af: 'Oppervlakte : volume' }, dist: { en: 'Furthest cell from a surface', af: 'Verste sel van \'n oppervlak' },
    time: { en: 'Time for O₂ to diffuse there', af: 'Tyd vir O₂ om daar te diffundeer' }, supply: { en: 'O₂ supplied vs needed', af: 'O₂ voorsien teenoor benodig' },
    plenty: { en: 'enough', af: 'genoeg' },
    o2hi: { en: 'plenty of O₂', af: 'baie O₂' }, o2lo: { en: 'no O₂', af: 'geen O₂' }, notScale: { en: 'cross-section, not to scale', af: 'deursnee, nie volgens skaal nie' },
    sec: { en: 's', af: 's' }, min: { en: 'min', af: 'min' }, hr: { en: 'h', af: 'h' },
  };
  const D = 2e-9;                                   // m²/s, O₂ in tissue
  let sizeI = 10, shape = 'round', t0 = 0;
  const sizes = [];                                  // 0.1 mm … 50 mm, log steps
  for (let k = 0; k <= 30; k++) sizes.push(0.1 * Math.pow(500, k / 30));
  const mm = () => sizes[sizeI];

  const ui = MLX.layout(root, { height: (w) => Math.max(290, Math.min(370, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.cv.el.classList.add('mlx-themed'); MLX.onTheme(() => ui.cv.draw());
  const c1 = MLX.card(ui.side, T.body);
  MLX.slider(c1, { label: T.size, min: 0, max: 30, value: sizeI, fmt: (i) => fmtMm(sizes[i]), onInput: (i) => { sizeI = i; update(); } });
  MLX.seg(c1, { label: T.shape, options: [['round', T.round], ['flat', T.flat], ['lungs', T.lungs]], value: shape, onChange: (v) => { shape = v; update(); } });
  const c2 = MLX.card(ui.side, T.res);
  const ro = MLX.readout(c2, [['sa', T.sa], ['vol', T.vol], ['ratio', T.ratio], ['dist', T.dist], ['time', T.time], ['sup', T.supply]]);

  function fmtMm(v) { return v < 1 ? num(v, 2) + ' mm' : v < 10 ? num(v, 1) + ' mm' : Math.round(v) + ' mm'; }
  function fmtT(s) { if (s < 0.1) return '< ' + num(0.1, 1) + ' ' + L(T.sec); return s < 60 ? num(s, s < 10 ? 1 : 0) + ' ' + L(T.sec) : s < 3600 ? num(s / 60, s < 600 ? 1 : 0) + ' ' + L(T.min) : num(s / 3600, 1) + ' ' + L(T.hr); }
  function model() {
    const s = mm();
    let sa, v, dist;
    if (shape === 'flat') { const th = Math.min(0.2, s); sa = 2 * s * s + 4 * s * th; v = s * s * th; dist = th / 2; }
    else { sa = Math.PI * s * s; v = Math.PI * s * s * s / 6; dist = s / 2; }   // a ball of diameter s: SA:V = 6/s, the same as a cube of side s
    let exchange = sa;
    if (shape === 'lungs') { exchange = sa * 120; dist = Math.min(dist, 0.01); }   // folded internal surface; blood carries O₂ to every cell
    const time = Math.pow(dist / 1000, 2) / (2 * D);
    const supply = (exchange / v) / 4;               // 1 = just enough (SA:V of 4 per mm)
    const centre = Math.max(0, Math.min(1, 1 - Math.pow(dist / 1.0, 2)));   // O₂ left at the centre (none beyond ~1 mm)
    return { s, sa, v, ratio: sa / v, dist, time, supply, centre };
  }
  function update() {
    const m = model();
    const unit2 = ' mm²', unit3 = ' mm³';
    const f = (x) => x < 10 ? num(x, 2) : x < 1000 ? num(x, 0) : MLX.big(x);
    ro.set('sa', f(m.sa) + unit2 + (shape === 'lungs' ? ' (+ ' + L({ en: 'lungs', af: 'longe' }) + ')' : ''));
    ro.set('vol', f(m.v) + unit3);
    ro.set('ratio', num(m.ratio, m.ratio < 10 ? 1 : 0) + ' : 1');
    ro.set('dist', fmtMm(m.dist));
    ro.set('time', fmtT(m.time), m.time > 600 ? '#fca5a5' : m.time > 30 ? '#fde68a' : '#86efac');
    ro.set('sup', m.supply >= 1 ? L(T.plenty) : Math.round(m.supply * 100) + '%', m.supply >= 1 ? '#86efac' : m.supply > 0.5 ? '#fde68a' : '#fca5a5');
    ui.setCaption(caption(m));
    ui.cv.draw();
  }
  function caption(m) {
    if (shape === 'lungs') return { en: 'Lungs fold a huge surface inside the body, and blood carries O₂ from it to every cell — so size no longer matters.', af: 'Longe vou \'n groot oppervlak binne die liggaam, en bloed dra O₂ daarvandaan na elke sel — so grootte maak nie meer saak nie.' };
    if (shape === 'flat') return { en: 'A flat body keeps every cell close to the surface, so diffusion alone is fast enough, however long the body gets.', af: '\'n Plat liggaam hou elke sel naby die oppervlak, so diffusie alleen is vinnig genoeg, hoe lank die liggaam ook al word.' };
    if (m.supply >= 1 && m.centre > 0.5) return { en: 'Small and round: the surface is large compared with the volume, and O₂ reaches the centre quickly.', af: 'Klein en rond: die oppervlak is groot in vergelyking met die volume, en O₂ bereik die middel vinnig.' };
    return { en: `At ${fmtMm(m.s)} the volume has outgrown the surface: O₂ would take ${fmtT(m.time)} to reach the centre, so the inner cells are starved.`, af: `By ${fmtMm(m.s)} het die volume die oppervlak ontgroei: O₂ sou ${fmtT(m.time)} neem om die middel te bereik, so die binneste selle kry te min.` };
  }

  // Oxygen in the tissue: one neutral-to-green ramp (dark = none, green = plenty).
  // Red/blue is avoided because textbooks reserve it for oxygenated/deoxygenated blood.
  function o2col(c) {
    return `rgb(${Math.round(34 + 40 * c)},${Math.round(38 + 169 * c)},${Math.round(46 + 61 * c)})`;
  }
  function draw(ctx, W, H) {
    const m = model(), c = MLX.colors(), A = MLX.art;
    ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const sm = W < 480, cx = W * (sm ? 0.36 : 0.42), cy = H * 0.47, flat = shape === 'flat';
    const bw = flat ? Math.min(W * (sm ? 0.54 : 0.66), 420) : Math.min(H * 0.74, sm ? W * 0.56 : 250), bh = flat ? 34 : bw;
    const outline = () => { if (flat) MLX.roundRect(ctx, cx - bw / 2, cy - bh / 2, bw, bh, bh / 2); else { ctx.beginPath(); ctx.arc(cx, cy, bw / 2, 0, 7); } };
    // cells, coloured by the O₂ that reaches them (O₂ only gets about 1 mm into tissue)
    outline(); ctx.fillStyle = o2col(0.5); ctx.fill(); ctx.save(); outline(); ctx.clip();
    const q = flat ? 12 : bw / 15, row = q * 0.87;
    for (let j = -1; j * row < bh + q; j++) for (let i = -1; i * q < bw + q; i++) {
      const x = cx - bw / 2 + i * q + (j & 1 ? q / 2 : 0) + Math.sin(i * 7 + j * 3) * q * 0.09, y = cy - bh / 2 + j * row + Math.cos(i * 5 + j) * q * 0.09;
      const d = Math.max(0, Math.min(1, flat ? 1 - Math.abs(y - cy) / (bh / 2) : 1 - Math.hypot(x - cx, y - cy) / (bw / 2)));
      const o = shape === 'lungs' ? 1 : 1 - Math.min(1, Math.pow(d * m.dist, 2)), col = o2col(o);
      ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; ctx[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q * 0.56, y + Math.sin(a) * q * 0.56); } ctx.closePath();
      ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.42)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.arc(x + q * 0.08, y + q * 0.05, q * 0.14, 0, 7); ctx.fill();
    }
    ctx.restore();
    if (shape === 'lungs') {
      const R = bw / 2, y0 = cy - R;
      // vessels carry O₂ from the lungs to every part (red) and bring blood back (blue)
      [-1, 1].forEach((d) => {
        A.tube(ctx, (k) => A.spline(k, [[cx + d * R * 0.2, cy - R * 0.1], [cx + d * R * 0.72, cy + R * 0.05], [cx + d * R * 0.6, cy + R * 0.58], [cx + d * R * 0.1, cy + R * 0.82]]), 6, '#d6453f');
        A.tube(ctx, (k) => A.spline(k, [[cx + d * R * 0.1, cy + R * 0.82], [cx + d * R * 0.34, cy + R * 0.45], [cx + d * R * 0.2, cy + R * 0.12]]), 6, '#4574cf');
        ctx.beginPath(); ctx.ellipse(cx + d * R * 0.36, cy - R * 0.22, R * 0.27, R * 0.43, d * -0.18, 0, 7); ctx.fillStyle = c.light ? '#f3b9b3' : '#c97f7b'; ctx.fill(); ctx.strokeStyle = '#8f4545'; ctx.lineWidth = 1.4; ctx.stroke();
      });
      const tree = (x, y, a, len, n) => { if (!n) { ctx.fillStyle = '#fff4ee'; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); return; } const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; ctx.strokeStyle = '#fff4ee'; ctx.lineWidth = n; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke(); tree(x2, y2, a - 0.5, len * 0.72, n - 1); tree(x2, y2, a + 0.5, len * 0.72, n - 1); };
      A.tube(ctx, (k) => { k.beginPath(); k.moveTo(cx, y0 - 6); k.lineTo(cx, cy - R * 0.5); }, 11, '#d9d2c4');
      [-1, 1].forEach((d) => tree(cx, cy - R * 0.5, Math.PI / 2 - d * 0.95, R * 0.26, 4));
    }
    outline(); ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.stroke();
    // O₂ molecules arriving at the surface
    for (let k = 0; k < 26; k++) {
      const out = 30 * (1 - ((t0 * 0.5 + k * 0.17) % 1)) + 3; let x, y;
      if (flat) { x = cx - bw / 2 + 14 + ((k * 0.311) % 1) * (bw - 28); y = cy + (k % 2 ? 1 : -1) * (bh / 2 + out); } else { const a = k * 2.39996; x = cx + Math.cos(a) * (bw / 2 + out); y = cy + Math.sin(a) * (bw / 2 + out); }
      A.ball(ctx, x - 2, y, 3, '#5b9bea'); A.ball(ctx, x + 2, y, 3, '#5b9bea');
    }
    text(ctx, fmtMm(m.s) + ' · ' + L(T.notScale), cx, H - 8, { within: W, size: 12, mono: true, align: 'center', color: c.text2 });
    // key
    const kx = W - (sm ? 90 : 120), ky = H * 0.26;
    for (let i = 0; i <= 20; i++) { ctx.fillStyle = o2col(1 - i / 20); ctx.fillRect(kx, ky + i * 6, 16, 6.5); }
    text(ctx, T.o2hi, kx + 24, ky + 10, { size: 12, color: c.text2 });
    text(ctx, T.o2lo, kx + 24, ky + 124, { size: 12, color: c.text2 });
  }

  update();
  MLX.loop(ui.stage, (dt) => { t0 += dt; ui.cv.draw(); }).start();
});
