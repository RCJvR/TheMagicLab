/* Gr12 Plant responses — phototropism and auxin (the classic coleoptile experiments).
 * Auxin is made in the shoot tip and moves down. Light from one side makes auxin move to the SHADED side; cells
 * there elongate more, so the shoot bends towards the light (positive phototropism). Light from above, or darkness:
 * auxin is spread evenly and the shoot grows straight. Tip covered with foil: the tip cannot detect the direction,
 * no bend. Tip removed: no auxin, little growth and no bend.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'An oat seedling shoot with auxin moving to the shaded side and the shoot bending towards the light', af: '\'n Hawersaailing-loot met ouksien wat na die skadukant beweeg en die loot wat na die lig buig' },
    bend: { en: 'Bend towards the light', af: 'Buiging na die lig' }, aux: { en: 'Auxin on the shaded side', af: 'Ouksien aan die skadukant' }, grow: { en: 'Growth', af: 'Groei' },
    light: { en: 'Light', af: 'Lig' }, left: { en: 'From the left', af: 'Van links' }, top: { en: 'From above', af: 'Van bo' }, right: { en: 'From the right', af: 'Van regs' }, dark: { en: 'Dark', af: 'Donker' },
    tip: { en: 'Shoot tip', af: 'Lootpunt' }, normal: { en: 'Normal', af: 'Normaal' }, foil: { en: 'Covered with foil', af: 'Met foelie bedek' }, cut: { en: 'Removed', af: 'Verwyder' },
    play: { en: 'Grow', af: 'Groei' }, reset: { en: 'New seedling', af: 'Nuwe saailing' }, hours: { en: 'h', af: 'h' },
    capSide: { en: 'Auxin moves to the shaded side; those cells elongate more, so the shoot bends towards the light.', af: 'Ouksien beweeg na die skadukant; daardie selle verleng meer, dus buig die loot na die lig.' },
    capEven: { en: 'Light from above (or none): auxin is spread evenly, so both sides grow equally and the shoot grows straight.', af: 'Lig van bo (of geen): ouksien is eweredig versprei, dus groei albei kante ewe veel en die loot groei reguit.' },
    capFoil: { en: 'With the tip covered, the shoot cannot detect where the light comes from: it grows straight. The tip is where light is detected.', af: 'Met die punt bedek kan die loot nie bespeur waar die lig vandaan kom nie: dit groei reguit. Die punt is waar lig bespeur word.' },
    capCut: { en: 'Without the tip there is no auxin: the shoot hardly grows and does not bend. The tip makes auxin.', af: 'Sonder die punt is daar geen ouksien nie: die loot groei skaars en buig nie. Die punt maak ouksien.' },
  };
  const S = { light: 'left', tip: 'normal', t: 0, playing: true };
  const TMAX = 12;
  function model() {
    const side = S.light === 'left' ? -1 : S.light === 'right' ? 1 : 0;
    const detects = S.tip === 'normal';
    const auxin = S.tip !== 'cut';
    const shaded = auxin ? (side && detects ? 0.72 : 0.5) : 0;      // fraction of auxin on the shaded side
    const growth = auxin ? 1 : 0.15;
    const bend = side && detects ? side * 38 * (S.t / TMAX) : 0;    // degrees; negative = towards the left (canvas y points down)
    return { side, shaded, growth, bend, len: 70 + 80 * growth * (S.t / TMAX) };
  }
  const ui = MLX.layout(root, { height: (w) => w < 640 ? 380 : Math.max(340, Math.min(420, Math.round(w * 0.42))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.bend, unit: '°' });
  const ro = MLX.readout(prim.el, [['a', T.aux], ['g', T.grow]]);
  const c1 = MLX.card(ui.side);
  const regrow = () => { S.t = 0; S.playing = true; update(); };
  MLX.seg(c1, { label: T.light, options: [['left', T.left], ['top', T.top], ['right', T.right], ['dark', T.dark]], value: S.light, onChange: (v) => { S.light = v; regrow(); } });
  MLX.seg(c1, { label: T.tip, options: [['normal', T.normal], ['foil', T.foil], ['cut', T.cut]], value: S.tip, onChange: (v) => { S.tip = v; regrow(); } });
  const bt = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bt);
  MLX.button(bt, T.reset, regrow, 'primary');
  MLX.loop(ui.cv.el, (dt) => { if (S.playing) { S.t = Math.min(TMAX, S.t + (MLX.reducedMotion ? TMAX : dt * 1.5)); if (S.t >= TMAX) S.playing = false; update(); } }).start();
  MLX.onTheme(() => ui.cv.draw());

  function draw(ctx, W, H) {
    const c = MLX.colors(), A = MLX.art, m = model();
    ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const base = H - 74, k = Math.min(2, (H - 110) / 152), cx = W / 2;
    // light source and rays
    const lit = S.light !== 'dark', lx = S.light === 'left' ? 46 : S.light === 'right' ? W - 46 : cx, ly = S.light === 'top' ? 24 : H * 0.36;
    if (lit) {
      ctx.strokeStyle = c.light ? 'rgba(200,130,0,0.7)' : 'rgba(253,224,71,0.6)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
      const ar = (x, y, dx, dy) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y + dy); const a = Math.atan2(dy, dx); ctx.lineTo(x + dx - 8 * Math.cos(a - 0.5), y + dy - 8 * Math.sin(a - 0.5)); ctx.moveTo(x + dx, y + dy); ctx.lineTo(x + dx - 8 * Math.cos(a + 0.5), y + dy - 8 * Math.sin(a + 0.5)); ctx.stroke(); };
      for (let i = -2; i <= 2; i++) { if (S.light === 'top') ar(lx + i * 32, ly + 26, 0, 34); else { const d = S.light === 'left' ? 1 : -1; ar(lx + d * 34, ly + i * 24, d * Math.min(90, W * 0.16), 0); } }
      if (S.light === 'top') A.ball(ctx, lx, ly, 17, '#f6c21c');
      else { const d = S.light === 'left' ? 1 : -1; ctx.fillStyle = A.cyl(ctx, ly - 34, ly + 34, '#7d8794'); ctx.beginPath(); ctx.moveTo(lx - d * 16, ly - 14); ctx.lineTo(lx + d * 10, ly - 34); ctx.lineTo(lx + d * 10, ly + 34); ctx.lineTo(lx - d * 16, ly + 14); ctx.closePath(); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.rect(d > 0 ? lx + 10 : lx - 50, ly - 40, 40, 80); ctx.clip(); A.ball(ctx, lx + d * 8, ly, 20, '#f6c21c'); ctx.restore(); }
    } else text(ctx, T.dark, 16, 24, { size: 13, color: c.text2 });
    // pot and soil
    const pot = '#b9623a';
    ctx.fillStyle = A.cyl(ctx, cx - 62, cx + 62, pot, true); ctx.beginPath(); ctx.moveTo(cx - 56, base + 10); ctx.lineTo(cx + 56, base + 10); ctx.lineTo(cx + 42, H - 8); ctx.lineTo(cx - 42, H - 8); ctx.closePath(); ctx.fill();
    MLX.roundRect(ctx, cx - 62, base, 124, 16, 3); ctx.fill(); ctx.fillStyle = '#4a3020'; ctx.beginPath(); ctx.ellipse(cx, base + 1, 56, 6, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#7a5638'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(cx - 50 + ((i * 0.618) % 1) * 100, base - 1 + ((i * 0.38) % 1) * 5, 1.3, 0, 7); ctx.fill(); }
    // shoot: drawn as a curve of segments; each side's length differs by the auxin split, bending it
    const segs = 24, L0 = m.len * k, w0 = 17 * k;
    let x = cx, y = base, ang = -Math.PI / 2;
    const dAng = (m.bend * Math.PI / 180) / segs, left = [], right = [], mid = [];
    for (let i = 0; i <= segs; i++) {
      const nx = Math.cos(ang + Math.PI / 2), ny = Math.sin(ang + Math.PI / 2), tw = w0 * (S.tip === 'cut' ? 1 : i > segs - 4 ? 1 - Math.pow((i - segs + 4) / 4, 2) * 0.45 : 1);
      left.push([x - nx * tw / 2, y - ny * tw / 2]); right.push([x + nx * tw / 2, y + ny * tw / 2]); mid.push([x, y, nx, ny, ang]);
      if (i < segs) { ang += dAng; x += Math.cos(ang) * L0 / segs; y += Math.sin(ang) * L0 / segs; }
    }
    const G = c.light ? '#7db54d' : '#76ad47', end = mid[segs];
    const outline = () => { ctx.beginPath(); left.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); if (S.tip === 'cut') ctx.lineTo(right[segs][0], right[segs][1]); else { const r = w0 * 0.62; ctx.bezierCurveTo(left[segs][0] + Math.cos(end[4]) * r, left[segs][1] + Math.sin(end[4]) * r, right[segs][0] + Math.cos(end[4]) * r, right[segs][1] + Math.sin(end[4]) * r, right[segs][0], right[segs][1]); } for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]); ctx.closePath(); };
    outline(); ctx.fillStyle = G; ctx.fill(); ctx.save(); outline(); ctx.clip();
    // rows of cells, longer on the side that grows faster
    [[0.36, -0.5, A.dark(G, 0.28)], [0.2, 0.18, A.pale(G, 0.3)]].forEach(([lw, o, col]) => { ctx.strokeStyle = col; ctx.globalAlpha = 0.6; ctx.lineWidth = w0 * lw; ctx.beginPath(); mid.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0] - p[2] * w0 * o, p[1] - p[3] * w0 * o)); ctx.stroke(); }); ctx.globalAlpha = 1;
    ctx.strokeStyle = A.dark(G, 0.32); ctx.lineWidth = 0.9; ctx.beginPath(); [-0.25, 0, 0.25].forEach(o => mid.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0] + p[2] * w0 * o, p[1] + p[3] * w0 * o))); for (let i = 1; i < segs; i += 2) { ctx.moveTo(left[i][0], left[i][1]); ctx.lineTo(mid[i][0], mid[i][1]); ctx.moveTo(mid[i + 1][0], mid[i + 1][1]); ctx.lineTo(right[i + 1][0], right[i + 1][1]); } ctx.stroke(); ctx.restore();
    outline(); ctx.strokeStyle = A.dark(G, 0.45); ctx.lineWidth = 1.6; ctx.stroke();
    if (S.tip === 'foil') { ctx.save(); outline(); ctx.clip(); ctx.fillStyle = '#b9c2cc'; ctx.beginPath(); ctx.arc(end[0], end[1], w0 * 1.25, 0, 7); ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4; for (let i = -3; i < 4; i++) { ctx.beginPath(); ctx.moveTo(end[0] - w0, end[1] + i * 6); ctx.lineTo(end[0] + w0, end[1] + i * 6 - 7); ctx.stroke(); } ctx.restore(); outline(); ctx.strokeStyle = c.text2; ctx.lineWidth = 1.2; ctx.stroke(); }
    if (S.tip === 'cut') { ctx.strokeStyle = A.pale(G, 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(left[segs][0], left[segs][1]); ctx.lineTo(right[segs][0], right[segs][1]); ctx.stroke(); }
    // auxin dots: more on the shaded side (the side away from the light)
    if (m.shaded > 0) {
      const AU = '#d6336c', nS = Math.round(18 * m.shaded), nL = Math.round(18 * (1 - m.shaded)), shadeIsLeft = m.side > 0;
      const put = (n, onLeft) => { for (let i = 0; i < n; i++) { const j = 2 + Math.floor((i / n) * (segs - 4)), a = onLeft ? left[j] : right[j], b = onLeft ? right[j] : left[j], f = i % 2 ? 0.16 : 0.3; ctx.fillStyle = AU; ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 2.7, 0, 7); ctx.fill(); ctx.stroke(); } };
      if (m.side) { put(nS, shadeIsLeft); put(nL, !shadeIsLeft); } else { put(9, true); put(9, false); }
      ctx.fillStyle = AU; ctx.beginPath(); ctx.arc(20, H - 18, 4, 0, 7); ctx.fill(); text(ctx, { en: 'auxin', af: 'ouksien' }, 30, H - 14, { size: 13, color: c.text });
    }
  }
  function update() {
    const m = model();
    prim.set(num(Math.abs(m.bend), 0));
    ro.set('a', m.shaded > 0 ? num(100 * m.shaded, 0) + '%' : '—');
    ro.set('g', num(S.t, 1) + ' ' + L(T.hours));
    ui.setCaption(S.tip === 'cut' ? T.capCut : S.tip === 'foil' && m.side ? T.capFoil : m.side ? T.capSide : T.capEven);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + num(Math.abs(m.bend), 0) + '°.');
    ui.cv.draw();
  }
  update();
});
