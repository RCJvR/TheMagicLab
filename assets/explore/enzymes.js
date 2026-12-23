/* Gr10 Chemistry of life — enzyme action (lock-and-key model), temperature and pH.
 * Below the optimum the rate roughly doubles for every 10 °C (slow, not zero, at 0 °C); above about 40 °C the
 * active site changes shape and the rate falls steeply. Heating past about 50 °C denatures the enzyme permanently:
 * cooling it again does not bring the active site back (a fresh enzyme is needed). Each enzyme has an optimum pH:
 * salivary amylase ≈ 7, pepsin (stomach) ≈ 2. Extreme pH also denatures it.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'An enzyme with its active site and substrate molecules, and graphs of the reaction rate against temperature and pH', af: '\'n Ensiem met sy aktiewe setel en substraatmolekules, en grafieke van die reaksietempo teen temperatuur en pH' },
    rate: { en: 'Rate of reaction', af: 'Reaksietempo' }, unit: { en: '% of the maximum', af: '% van die maksimum' }, state: { en: 'Enzyme', af: 'Ensiem' },
    ok: { en: 'active', af: 'aktief' }, den: { en: 'denatured (permanent)', af: 'gedenatureer (permanent)' }, phden: { en: 'denatured by the pH', af: 'gedenatureer deur die pH' },
    conds: { en: 'Conditions', af: 'Toestande' }, enz: { en: 'Enzyme', af: 'Ensiem' }, amy: { en: 'Amylase (saliva)', af: 'Amilase (speeksel)' }, pep: { en: 'Pepsin (stomach)', af: 'Pepsien (maag)' },
    temp: { en: 'Temperature', af: 'Temperatuur' }, ph: { en: 'pH', af: 'pH' }, fresh: { en: 'Use a fresh enzyme', af: 'Gebruik \'n vars ensiem' },
    enzL: { en: 'enzyme', af: 'ensiem' }, site: { en: 'active site', af: 'aktiewe setel' }, sub: { en: 'substrate', af: 'substraat' }, prod: { en: 'products', af: 'produkte' },
    yR: { en: 'Rate (%)', af: 'Tempo (%)' }, xT: { en: 'Temperature (°C)', af: 'Temperatuur (°C)' }, xP: { en: 'pH', af: 'pH' },
    capOk: { en: 'The substrate fits the active site like a key in a lock, and is broken into products.', af: 'Die substraat pas in die aktiewe setel soos \'n sleutel in \'n slot, en word in produkte afgebreek.' },
    capCold: { en: 'Cold: the enzyme is not damaged, but molecules move slowly, so fewer substrates reach the active site.', af: 'Koud: die ensiem is nie beskadig nie, maar molekules beweeg stadig, dus bereik minder substrate die aktiewe setel.' },
    capDen: { en: 'Denatured: the active site has changed shape, so the substrate no longer fits. Heat damage is permanent.', af: 'Gedenatureer: die aktiewe setel het van vorm verander, dus pas die substraat nie meer nie. Hitteskade is permanent.' },
    capPh: { en: 'This pH is far from the enzyme\'s optimum: the active site changes shape and the rate drops.', af: 'Hierdie pH is ver van die ensiem se optimum: die aktiewe setel verander van vorm en die tempo daal.' },
  };
  const S = { T: 37, pH: 7, enz: 'amy', heat: false, t: 0 };
  const optPH = () => S.enz === 'amy' ? 7 : 2;
  const fT = (t) => t <= 37 ? Math.pow(2, (t - 37) / 10) : Math.exp(-Math.pow((t - 37) / 7, 2));
  const fP = (p) => Math.exp(-Math.pow((p - optPH()) / 1.6, 2));
  const phDen = () => Math.abs(S.pH - optPH()) > 4.5;
  const rate = (t, p) => (S.heat || phDen()) && t === S.T && p === S.pH ? 0 : fT(t) * fP(p);

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 420 : Math.max(330, Math.min(400, Math.round(w * 0.4))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.rate, unit: T.unit });
  const ro = MLX.readout(prim.el, [['s', T.state]]);
  const c1 = MLX.card(ui.side, T.conds);
  MLX.seg(c1, { label: T.enz, options: [['amy', T.amy], ['pep', T.pep]], value: S.enz, onChange: (v) => { S.enz = v; update(); } });
  const sT = MLX.slider(c1, { label: T.temp, min: 0, max: 70, step: 1, value: S.T, fmt: (v) => v + ' °C', onInput: (v) => { S.T = v; if (v > 50) S.heat = true; update(); } });
  const sP = MLX.slider(c1, { label: T.ph, min: 0, max: 14, step: 0.5, value: S.pH, fmt: (v) => num(v, 1), onInput: (v) => { S.pH = v; update(); } });
  const bt = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bt);
  MLX.button(bt, T.fresh, () => { S.heat = false; S.T = 37; sT.set(37); S.pH = optPH(); sP.set(S.pH); update(); }, 'primary');
  MLX.loop(ui.cv.el, (dt) => { if (!MLX.reducedMotion) { S.t += dt; ui.cv.draw(); } }).start();
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (W >= 640) { const aw = Math.round(W * 0.42); scene(0, aw, H); ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(aw + 0.5, 14); ctx.lineTo(aw + 0.5, H - 14); ctx.stroke(); graphs(aw + 6, W - aw - 6, 0, H); }
    else { scene(0, W, H * 0.45); graphs(0, W, H * 0.45, H * 0.55); }
  }
  // enzyme: a rounded body with a notch (active site); when denatured the notch is distorted
  function scene(x0, w, H) {
    const A = MLX.art, cx = x0 + w * 0.5, cy = H * 0.58, R = Math.min(w * 0.3, H * 0.3);
    const bad = S.heat || phDen(), EC = c.light ? '#5aa878' : '#3f8f63', wob = 0.012 * Math.sin(S.t * 2);
    // globular protein with a cleft (the active site); when denatured it unfolds and the cleft loses its shape
    const pts = bad
      ? [[-0.3, -0.72], [-0.62, -1.02], [-0.98, -0.5], [-0.78, -0.1], [-1.16, 0.3], [-0.7, 0.62], [-0.42, 1.02], [0.02, 0.76], [0.46, 1.0], [0.8, 0.52], [1.2, 0.28], [0.84, -0.16], [1.04, -0.62], [0.56, -0.84], [0.34, -0.5], [0.06, -0.78]]
      : [[-0.36, -0.36], [-0.4, -0.66], [-0.5, -0.92], [-0.82, -0.78], [-1.04, -0.34], [-1.06, 0.18], [-0.86, 0.62], [-0.46, 0.94], [0.06, 1.0], [0.56, 0.9], [0.92, 0.54], [1.06, 0.06], [1.0, -0.42], [0.8, -0.8], [0.5, -0.92], [0.4, -0.66], [0.36, -0.36], [0.18, -0.22], [0, -0.3], [-0.18, -0.22]];
    const body = () => A.spline(ctx, pts.map(([u, v], i) => [cx + u * R * (1 + wob * (i % 3 - 1)), cy + v * R]), true);
    const g = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.3, R * 0.1, cx, cy, R * 1.25); g.addColorStop(0, A.pale(EC, 0.45)); g.addColorStop(0.6, EC); g.addColorStop(1, A.dark(EC, 0.35));
    body(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = A.dark(EC, 0.5); ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); body(); ctx.clip(); ctx.strokeStyle = A.dark(EC, 0.35); ctx.globalAlpha = 0.45; ctx.lineWidth = 2;     // folded chain
    for (let i = 0; i < 6; i++) { A.spline(ctx, [[cx - R * 1.1, cy + (i * 0.3 - 0.5) * R], [cx - R * 0.5, cy + (i * 0.3 - 0.25) * R], [cx, cy + (i * 0.3 - 0.05) * R], [cx + R * 0.5, cy + (i * 0.3 - 0.3) * R], [cx + R * 1.1, cy + (i * 0.3 - 0.4) * R]]); ctx.stroke(); } ctx.restore();
    text(ctx, T.enzL, cx, cy + R * 0.42, { size: 14, weight: 700, align: 'center', color: '#fff' });
    if (!bad) { ctx.strokeStyle = c.text2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - R * 0.3, cy - R * 0.36); ctx.lineTo(cx - R * 0.95, cy - R * 1.12); ctx.stroke(); }
    text(ctx, T.site, Math.max(x0 + 10, cx - R * 1.0), cy - R * 1.18, { size: 12, weight: 600, align: 'center', color: c.text });
    // substrate: fits the cleft; it docks and splits into two products at a rate ∝ rate
    const r = rate(S.T, S.pH), cyc = r > 0.02 ? 3.5 / (0.3 + r) : 1e9, ph = (S.t % cyc) / cyc, SC = '#e58f1f', sy = cy - R * 0.56;
    const piece = (X, Y, rot, part) => {
      ctx.save(); ctx.translate(X, Y); ctx.rotate(rot);
      const h = (d) => { ctx.beginPath(); ctx.moveTo(0, -R * 0.3); ctx.quadraticCurveTo(d * R * 0.32, -R * 0.34, d * R * 0.36, -R * 0.06); ctx.quadraticCurveTo(d * R * 0.38, R * 0.22, d * R * 0.18, R * 0.3); ctx.quadraticCurveTo(d * R * 0.05, R * 0.28, 0, R * 0.22); ctx.closePath(); const q = ctx.createLinearGradient(0, -R * 0.3, 0, R * 0.3); q.addColorStop(0, A.pale(SC, 0.4)); q.addColorStop(1, A.dark(SC, 0.2)); ctx.fillStyle = q; ctx.fill(); ctx.strokeStyle = A.dark(SC, 0.45); ctx.lineWidth = 1.4; ctx.stroke(); };
      if (part !== 1) h(-1); if (part !== -1) h(1); ctx.restore();
    };
    if (r > 0.02) {
      if (ph < 0.45) { const f = ph / 0.45, e = 1 - f * f; piece(cx + e * R * 0.5, sy - e * R * 1.35, e * 0.7); }
      else if (ph < 0.6) piece(cx, sy, 0);
      else { const f = (ph - 0.6) / 0.4; piece(cx - f * R * 0.7, sy - f * R * 1.1, -f, -1); piece(cx + f * R * 0.7, sy - f * R * 1.1, f, 1); }
    } else piece(cx + R * 0.55, cy - R * 1.45, 0.5);
    text(ctx, T.sub, x0 + 12, 22, { size: 13, weight: 700, color: c.light ? '#9a5b06' : '#f5b23d' });
  }
  function graphs(x0, w, y0, H) {
    const half = H / 2;
    const g = (yy, hh, xMin, xMax, title, f, cur) => {
      const ax = MLX.axes(ctx, { x0, y0: yy + 4, w, h: hh - 4, xMin, xMax, yMin: 0, yMax: 100, xTitle: title, yTitle: T.yR, xTicks: 7, yTicks: 2 });
      ctx.strokeStyle = c.accent; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 100; i++) { const x = xMin + (xMax - xMin) * i / 100, X = ax.X(x), Y = ax.Y(100 * f(x)); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
      ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(ax.X(cur), ax.Y(100 * rate(S.T, S.pH)), 5, 0, Math.PI * 2); ctx.fill();
    };
    g(y0, half, 0, 70, T.xT, (t) => fT(t) * fP(S.pH), S.T);
    g(y0 + half, half, 0, 14, T.xP, (p) => fT(S.T) * fP(p), S.pH);
  }
  function update() {
    const r = rate(S.T, S.pH);
    prim.set(num(100 * r, 0));
    ro.set('s', L(S.heat ? T.den : phDen() ? T.phden : T.ok));
    ui.setCaption(S.heat ? T.capDen : phDen() || fP(S.pH) < 0.4 ? T.capPh : S.T < 20 ? T.capCold : T.capOk);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + S.T + ' °C, pH ' + num(S.pH, 1) + ': ' + num(100 * r, 0) + '%.');
    ui.cv.draw();
  }
  update();
});
