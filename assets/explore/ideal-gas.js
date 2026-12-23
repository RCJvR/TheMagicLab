/* Gr11 Ideal gases — 1,00 mol of gas in a cylinder with a piston, and the graph the learner builds from it.
 *
 * Every reading comes from pV = nRT with n = 1 mol and R = 8,31 J·K⁻¹·mol⁻¹. With p in kPa and V in dm³ the
 * product pV is in joule, so pV/T = 8,31 throughout.
 *   Boyle       T fixed (300 K),   change V  → p = 2493/V
 *   Charles     p fixed (100 kPa), change T  → V = 0,0831·T
 *   Gay-Lussac  V fixed (25 dm³),  change T  → p = 0,3324·T
 * The dots are a picture, not a count: their speed goes as √T, and they do not touch each other
 * (an ideal gas has no forces between its particles).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'A gas in a cylinder with a movable piston and a pressure gauge, next to a graph of the readings recorded', af: '\'n Gas in \'n silinder met \'n beweegbare suier en \'n drukmeter, langs \'n grafiek van die lesings wat aangeteken is' },
    law: { en: 'Which law?', af: 'Watter wet?' }, boyle: { en: 'p and V', af: 'p en V' }, charles: { en: 'V and T', af: 'V en T' }, gay: { en: 'p and T', af: 'p en T' },
    p: { en: 'Pressure', af: 'Druk' }, V: { en: 'Volume', af: 'Volume' }, Tm: { en: 'Temperature', af: 'Temperatuur' }, k: { en: 'Constant', af: 'Konstant' },
    change: { en: 'Change', af: 'Verander' }, rec: { en: 'Record reading', af: 'Teken lesing aan' }, clear: { en: 'Clear graph', af: 'Vee grafiek uit' },
    axis: { en: 'Horizontal axis', af: 'Horisontale as' }, line: { en: 'Draw the line through the readings', af: 'Trek die lyn deur die lesings' },
    pV: { en: 'Pressure p (kPa)', af: 'Druk p (kPa)' }, vV: { en: 'Volume V (dm³)', af: 'Volume V (dm³)' }, inv: { en: '1/V (dm⁻³)', af: '1/V (dm⁻³)' },
    tK: { en: 'Temperature T (K)', af: 'Temperatuur T (K)' }, tC: { en: 'Temperature (°C)', af: 'Temperatuur (°C)' },
    gas: { en: '1 mol of gas', af: '1 mol gas' }, locked: { en: 'piston locked', af: 'suier vasgesit' }, free: { en: 'piston free to move', af: 'suier kan vry beweeg' },
    none: { en: 'Record at least 4 readings', af: 'Teken minstens 4 lesings aan' },
    capB: { en: 'The temperature stays at 300 K. Less space means the particles hit the walls more often, so the pressure rises.', af: 'Die temperatuur bly 300 K. Minder ruimte beteken die deeltjies tref die wande meer dikwels, dus styg die druk.' },
    capC: { en: 'The pressure stays at 100 kPa. Hotter particles push the piston out until the pressure inside is 100 kPa again.', af: 'Die druk bly 100 kPa. Warmer deeltjies stoot die suier uit totdat die druk binne weer 100 kPa is.' },
    capG: { en: 'The volume stays at 25 dm³. Hotter particles hit the walls harder and more often, so the pressure rises.', af: 'Die volume bly 25 dm³. Warmer deeltjies tref die wande harder en meer dikwels, dus styg die druk.' },
    predict: { en: 'If you halve the volume of the gas at constant temperature, what happens to the pressure?', af: 'As jy die volume van die gas by konstante temperatuur halveer, wat gebeur met die druk?' },
    test: { en: 'Record a reading at 40 dm³ and another at 20 dm³. Then record a few more and change the horizontal axis to 1/V.', af: 'Teken \'n lesing by 40 dm³ aan en nog een by 20 dm³. Teken dan nog \'n paar aan en verander die horisontale as na 1/V.' },
  };
  const R = 8.31, N = 34;
  const S = { law: 'boyle', V: 30, T: 300, ax: { boyle: 'V', charles: 'K', gay: 'K' }, line: false, pts: { boyle: [], charles: [], gay: [] } };
  // current state of the gas: p in kPa, V in dm³, T in K
  function gas() {
    if (S.law === 'boyle') return { p: R * 300 / S.V, V: S.V, T: 300 };
    if (S.law === 'charles') return { p: 100, V: R * S.T / 100, T: S.T };
    return { p: R * S.T / 25, V: 25, T: S.T };
  }
  const VMAX = 55;

  const panel = root.closest('.tab-panel') || root.parentNode;
  root.parentNode.insertBefore(MLX.predict(panel, { predict: T.predict, test: T.test }), root);
  const ui = MLX.layout(root, { height: (w) => w < 640 ? 520 : Math.max(360, Math.min(440, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.cv.el.classList.add('mlx-themed');

  const cLaw = MLX.card(ui.side);
  MLX.seg(cLaw, { label: T.law, options: [['boyle', T.boyle], ['charles', T.charles], ['gay', T.gay]], value: S.law, onChange: (v) => { S.law = v; S.line = false; ck.set(false); show(); } });
  const prim = MLX.primary(ui.side, { label: T.p, unit: 'kPa' });
  const ro = MLX.readout(prim.el, [['a', T.V], ['b', T.Tm], ['k', T.k]]);
  const cCh = MLX.card(ui.side, T.change);
  const sV = MLX.slider(cCh, { label: T.V, min: 10, max: 50, step: 5, value: S.V, fmt: (v) => v + ' dm³', onInput: (v) => { S.V = v; update(); } });
  const sT = MLX.slider(cCh, { label: T.Tm, min: 200, max: 600, step: 50, value: S.T, fmt: (v) => v + ' K', onInput: (v) => { S.T = v; update(); } });
  const bt = MLX.h('div', { class: 'mlx-btns' }); cCh.appendChild(bt);
  MLX.button(bt, T.rec, record, 'primary');
  MLX.button(bt, T.clear, () => { S.pts[S.law] = []; S.line = false; ck.set(false); update(); });
  const cG = MLX.card(ui.side);
  const axB = MLX.seg(cG, { label: T.axis, options: [['V', { en: 'V', af: 'V' }], ['inv', { en: '1/V', af: '1/V' }]], value: 'V', onChange: (v) => { S.ax.boyle = v; update(); } });
  const axT = MLX.seg(cG, { label: T.axis, options: [['K', { en: 'kelvin', af: 'kelvin' }], ['C', { en: '°C', af: '°C' }]], value: 'K', onChange: (v) => { S.ax.charles = S.ax.gay = v; update(); } });
  const ck = MLX.check(cG, { label: T.line, value: false, onChange: (v) => { S.line = v; update(); } });

  function record() {
    const g = gas(), key = S.law === 'boyle' ? 'V' : 'T', list = S.pts[S.law];
    if (!list.some((q) => q[key] === g[key])) list.push(g);
    update();
  }
  function show() {
    sV.el.style.display = axB.el.style.display = S.law === 'boyle' ? '' : 'none';
    sT.el.style.display = axT.el.style.display = S.law === 'boyle' ? 'none' : '';
    update();
  }
  function update() {
    const g = gas();
    const main = S.law === 'charles' ? ['V', num(g.V, 1), 'dm³'] : ['p', num(g.p, 0), 'kPa'];
    prim.el.querySelector('.mlx-card-title').textContent = L(T[main[0]]);
    prim.el.querySelector('.mlx-primary-unit').textContent = main[2];
    prim.set(main[1]);
    const lab = prim.el.querySelectorAll('.mlx-row > span:first-child');
    lab[0].textContent = L(S.law === 'charles' ? T.p : T.V);
    ro.set('a', S.law === 'charles' ? '100 kPa' : num(g.V, 0) + ' dm³');
    ro.set('b', g.T + ' K  (' + num(g.T - 273, 0) + ' °C)');
    lab[2].textContent = S.law === 'boyle' ? 'p × V' : S.law === 'charles' ? 'V ÷ T' : 'p ÷ T';
    ro.set('k', S.law === 'boyle' ? num(g.p * g.V, 0) + ' kPa·dm³' : S.law === 'charles' ? num(g.V / g.T, 4) + ' dm³·K⁻¹' : num(g.p / g.T, 3) + ' kPa·K⁻¹');
    ui.setCaption(S.law === 'boyle' ? T.capB : S.law === 'charles' ? T.capC : T.capG);
    ui.cv.draw();
  }

  // particles in unit coordinates: x is a fraction of the gas length, y of the cylinder height
  const dots = [];
  for (let i = 0; i < N; i++) { const a = i * 2.399963; dots.push({ x: (i * 0.618034 + 0.07) % 1, y: (i * 0.754878 + 0.11) % 1, dx: Math.cos(a), dy: Math.sin(a) }); }
  let shownV = S.V, box = { len: 200, h: 100 };
  const loop = MLX.loop(ui.cv.el, (dt) => {
    const g = gas(); shownV += (g.V - shownV) * Math.min(1, dt * 8);
    if (!MLX.reducedMotion) {
      const v = 95 * Math.sqrt(g.T / 300);          // px per second
      dots.forEach((d) => {
        d.x += d.dx * v * dt / box.len; d.y += d.dy * v * dt / box.h;
        if (d.x < 0) { d.x = -d.x; d.dx = Math.abs(d.dx); } if (d.x > 1) { d.x = Math.max(0, 2 - d.x); d.dx = -Math.abs(d.dx); }
        if (d.y < 0) { d.y = -d.y; d.dy = Math.abs(d.dy); } if (d.y > 1) { d.y = Math.max(0, 2 - d.y); d.dy = -Math.abs(d.dy); }
      });
    }
    ui.cv.draw();
  });
  loop.start();
  MLX.onTheme(() => ui.cv.draw());

  function draw(ctx, W, H) {
    const c = MLX.colors();
    ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (W >= 640) {
      const a = Math.round(W * 0.45);
      cylinder(ctx, 0, 0, a, H, c);
      ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a + 0.5, 14); ctx.lineTo(a + 0.5, H - 14); ctx.stroke();
      graph(ctx, a + 6, 0, W - a - 6, H, c);
    } else { cylinder(ctx, 0, 0, W, 220, c); graph(ctx, 0, 222, W, H - 222, c); }
  }

  function cylinder(ctx, x0, y0, w, h, c) {
    const g = gas(), r = Math.min(34, h * 0.13), cx = x0 + 24, len = w - 84;
    const ch = Math.min(150, h - 2 * r - 92), top = y0 + 2 * r + 34 + Math.max(0, (h - ch - 2 * r - 92) / 2), bot = top + ch;
    // pressure gauge, 0–250 kPa over 270°
    const gx = cx + r + 4, gy = top - r - 14, A = (p) => Math.PI * (0.75 + 1.5 * p / 250);
    ctx.strokeStyle = c.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx, gy + r); ctx.lineTo(gx, top); ctx.stroke();
    ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(gx, gy, r, 0, Math.PI * 2); ctx.stroke();
    for (let p = 0; p <= 250; p += 50) { ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(gx + Math.cos(A(p)) * (r - 6), gy + Math.sin(A(p)) * (r - 6)); ctx.lineTo(gx + Math.cos(A(p)) * (r - 2), gy + Math.sin(A(p)) * (r - 2)); ctx.stroke(); }
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(A(g.p)) * (r - 9), gy + Math.sin(A(g.p)) * (r - 9)); ctx.stroke();
    text(ctx, 'p = ' + num(g.p, 0) + ' kPa', gx + r + 12, gy - 4, { size: 15, weight: 700, mono: true, color: c.ink });
    text(ctx, 'T = ' + g.T + ' K', gx + r + 12, gy + 17, { size: 13, mono: true, color: c.text2 });
    // cylinder, gas and piston
    const px = cx + len * shownV / VMAX;
    box = { len: Math.max(20, px - cx - 12), h: ch - 12 };
    ctx.globalAlpha = 0.12; ctx.fillStyle = c.accent; ctx.fillRect(cx, top, px - cx, ch); ctx.globalAlpha = 1;
    ctx.strokeStyle = c.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx + len, top); ctx.lineTo(cx, top); ctx.lineTo(cx, bot); ctx.lineTo(cx + len, bot); ctx.stroke();
    ctx.fillStyle = c.accent;
    dots.forEach((d) => { ctx.beginPath(); ctx.arc(cx + 6 + d.x * box.len, top + 6 + d.y * box.h, 3, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = c.text2; ctx.fillRect(px, top + 1, 9, ch - 2); ctx.fillRect(px + 9, (top + bot) / 2 - 3, 34, 6); ctx.fillRect(px + 41, (top + bot) / 2 - 15, 5, 30);
    // volume scale under the cylinder
    for (let v = 0; v <= 50; v += 10) { const X = cx + len * v / VMAX; ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X, bot + 3); ctx.lineTo(X, bot + 9); ctx.stroke(); text(ctx, String(v), X, bot + 22, { size: 11, mono: true, align: 'center', color: c.text3 }); }
    text(ctx, L(T.vV) + '  ·  ' + L(T.gas) + ', ' + L(S.law === 'charles' ? T.free : T.locked), cx, bot + 40, { size: 12, color: c.text2, within: x0 + w });
  }

  function graph(ctx, x0, y0, w, h, c) {
    const b = S.law === 'boyle', inv = b && S.ax.boyle === 'inv', cel = !b && S.ax[S.law] === 'C', ch = S.law === 'charles';
    const xOf = (q) => b ? (inv ? 1 / q.V : q.V) : cel ? q.T - 273 : q.T, yOf = (q) => ch ? q.V : q.p;
    const o = b ? (inv ? { xMin: 0, xMax: 0.12, fmtX: (v) => num(v, 2) } : { xMin: 0, xMax: 60 }) : cel ? { xMin: -300, xMax: 350, xTicks: 7 } : { xMin: 0, xMax: 650, xTicks: 7 };
    const ax = MLX.axes(ctx, Object.assign({ x0, y0: y0 + 6, w, h: h - 6, yMin: 0, yMax: ch ? 60 : 300, xTitle: b ? (inv ? T.inv : T.vV) : cel ? T.tC : T.tK, yTitle: ch ? T.vV : T.pV, xTicks: 6, yTicks: 6 }, o));
    const list = S.pts[S.law];
    if (S.line && list.length >= 4) {
      const law = (t) => ch ? R * t / 100 : R * t / 25;
      ctx.strokeStyle = c.accent; ctx.lineWidth = 2;
      if (b) {
        ctx.beginPath();
        for (let V = 9; V <= 60; V += 0.5) { const q = { V, p: R * 300 / V }, X = ax.X(xOf(q)), Y = ax.Y(q.p); V === 9 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); }
        ctx.stroke();
        if (inv) { ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(ax.X(0), ax.Y(0)); ctx.lineTo(ax.X(1 / 60), ax.Y(R * 5)); ctx.stroke(); ctx.setLineDash([]); }
      } else {
        const X = (t) => ax.X(cel ? t - 273 : t);
        ctx.beginPath(); ctx.moveTo(X(200), ax.Y(law(200))); ctx.lineTo(X(610), ax.Y(law(610))); ctx.stroke();
        ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(X(0), ax.Y(0)); ctx.lineTo(X(200), ax.Y(law(200))); ctx.stroke(); ctx.setLineDash([]);
        text(ctx, cel ? '−273 °C' : '0 K', X(0) + 48, ax.Y(0) - 8, { size: 12, mono: true, color: c.ink });
      }
    }
    list.forEach((q) => { ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(ax.X(xOf(q)), ax.Y(yOf(q)), 4, 0, Math.PI * 2); ctx.fill(); });
    const g = gas(); ctx.strokeStyle = c.accent; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ax.X(xOf(g)), ax.Y(yOf(g)), 7, 0, Math.PI * 2); ctx.stroke();
    if (list.length < 4) text(ctx, L(T.none) + ' (' + list.length + '/4)', ax.box.x1 - 6, ax.box.y0 + 16, { size: 12, align: 'right', color: c.text2 });
  }
  show();
});
