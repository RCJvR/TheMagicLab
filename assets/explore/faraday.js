/* Gr12 Faraday calculations. Q = I·Δt; n(e⁻) = Q / F, F = 96 500 C·mol⁻¹; n(product) = n(e⁻) / z; m = n·M or V = n·22,4 dm³.
 *  Ag⁺ + e⁻ → Ag (107,9 → CAPS table 108), Cu²⁺ + 2e⁻ → Cu (63,5), Al³⁺ + 3e⁻ → Al (27, molten Al₂O₃), 2Cl⁻ → Cl₂ + 2e⁻ (71).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text, h } = MLX, F = 96500;
  const P = { cu: { z: 2, M: 63.5, hr: 'Cu²⁺ + 2e⁻ → Cu', s: 'Cu', ion: 'Cu²⁺', col: '#c8713a', sol: 'rgba(59,130,246,0.30)' }, ag: { z: 1, M: 108, hr: 'Ag⁺ + e⁻ → Ag', s: 'Ag', ion: 'Ag⁺', col: '#c9d1da', sol: 'rgba(148,163,184,0.20)' }, al: { z: 3, M: 27, hr: 'Al³⁺ + 3e⁻ → Al', s: 'Al', ion: 'Al³⁺', col: '#aab6c4', sol: 'rgba(234,88,12,0.32)' }, cl: { z: 2, M: 71, hr: '2Cl⁻ → Cl₂ + 2e⁻', s: 'Cl₂', ion: 'Cl⁻', col: '#a3b82e', sol: 'rgba(163,184,46,0.16)', gas: true } };
  const T = {
    aria: { en: 'Electrolytic cell and graph of product against time', af: 'Elektrolitiese sel en grafiek van produk teenoor tyd' }, p: { en: 'Product', af: 'Produk' }, I: { en: 'Current I', af: 'Stroom I' }, t: { en: 'Time Δt', af: 'Tyd Δt' }, m: { en: 'Mass formed', af: 'Massa gevorm' }, V: { en: 'Volume at STP', af: 'Volume by STD' },
    Q: { en: 'Charge Q', af: 'Lading Q' }, ne: { en: 'n(e⁻)', af: 'n(e⁻)' }, n: { en: 'n(product)', af: 'n(produk)' }, N: { en: 'Number of electrons', af: 'Aantal elektrone' }, ax: { en: 'time (min)', af: 'tyd (min)' }, cu: { en: 'Copper', af: 'Koper' }, ag: { en: 'Silver', af: 'Silwer' }, al: { en: 'Aluminium', af: 'Aluminium' }, cl: { en: 'Chlorine', af: 'Chloor' },
    cat: { en: 'cathode (−)', af: 'katode (−)' }, an: { en: 'anode (+)', af: 'anode (+)' }, cmp: { en: 'Same charge, other products', af: 'Dieselfde lading, ander produkte' }, step: { en: 'Working', af: 'Berekening' },
    cap: { en: 'The number of electrons in the half-reaction decides how much forms: the same charge gives 1 mol Ag, ½ mol Cu or ⅓ mol Al for each mole of electrons.', af: 'Die aantal elektrone in die halfreaksie bepaal hoeveel vorm: dieselfde lading gee 1 mol Ag, ½ mol Cu of ⅓ mol Al vir elke mol elektrone.' },
  };
  const S = { p: 'cu', I: 2, t: 30 };
  const calc = (p = S.p, t = S.t) => { const q = P[p], Q = S.I * t * 60, ne = Q / F, n = ne / q.z; return { Q, ne, n, m: n * q.M, V: n * 22.4 }; };
  const ui = MLX.layout(root, { height: w => w < 640 ? 400 : 330, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.m, unit: 'g' }), ro = MLX.readout(prim.el, [['V', T.V], ['Q', T.Q], ['e', T.ne], ['n', T.n], ['N', T.N]]), vRow = prim.el.querySelector('.mlx-row');
  const c = MLX.card(ui.side); const sp = MLX.seg(c, { label: T.p, options: Object.keys(P).map(k => [k, T[k]]), value: S.p, onChange: v => { S.p = v; update(); } });
  const sI = MLX.slider(c, { label: T.I, min: 0.5, max: 10, step: 0.5, value: S.I, fmt: v => num(v, 1) + ' A', onInput: v => { S.I = v; update(); } }), sT = MLX.slider(c, { label: T.t, min: 5, max: 120, step: 5, value: S.t, fmt: v => v + ' min', onInput: v => { S.t = v; update(); } });
  const w = MLX.card(ui.side, T.step), wl = h('div', { class: 'mlx-note', style: 'line-height:1.9' }); w.appendChild(wl);
  const lp = MLX.loop(ui.cv.el, (dt, t) => { S.a = t; ui.cv.draw(); });
  function update() {
    const r = calc(), q = P[S.p], s3 = v => v >= 0.1 ? num(v, 3) : num(v, 4);
    prim.set(num(r.m, 2)); vRow.style.display = q.gas ? '' : 'none'; ro.set('V', num(r.V, 2) + ' dm³'); ro.set('Q', MLX.big(r.Q) + ' C'); ro.set('e', s3(r.ne) + ' mol'); ro.set('n', s3(r.n) + ' mol'); { const N = r.Q / 1.6e-19, e = Math.floor(Math.log10(N)); ro.set('N', num(N / 10 ** e, 2) + ' × 10' + [...String(e)].map(k => '⁰¹²³⁴⁵⁶⁷⁸⁹'[k]).join('')); }
    wl.innerHTML = ''; ['Δt = ' + S.t + ' × 60 = ' + MLX.big(S.t * 60) + ' s', 'Q = IΔt = ' + num(S.I, 1) + ' × ' + MLX.big(S.t * 60) + ' = ' + MLX.big(r.Q) + ' C', 'n(e⁻) = Q ÷ F = ' + MLX.big(r.Q) + ' ÷ 96 500 = ' + s3(r.ne) + ' mol', q.hr, 'n(' + q.s + ') = n(e⁻) ÷ ' + q.z + ' = ' + s3(r.n) + ' mol', 'm = nM = ' + s3(r.n) + ' × ' + num(q.M, q.M % 1 ? 1 : 0) + ' = ' + num(r.m, 2) + ' g'].forEach(s => wl.appendChild(h('div', { text: s })));
    ui.setCaption(T.cap); ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  function draw(x, W, H) {
    const c = MLX.colors(), small = W < 640, q = P[S.p], r = calc(); x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    const cw = small ? W : W * 0.42, ch = small ? 190 : H, bx = cw / 2 - 90, by = ch * 0.36, bw = 180, bh = ch * 0.5, a = S.a || 0;
    x.fillStyle = q.sol; x.fillRect(bx, by + 14, bw, bh - 14); x.strokeStyle = c.glass; x.lineWidth = 2; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx, by + bh); x.lineTo(bx + bw, by + bh); x.lineTo(bx + bw, by); x.stroke();
    const xa = bx + 45, xc = bx + bw - 45, top = by - 18, bot = by + bh - 14; x.strokeStyle = c.text2; x.lineWidth = 2; x.beginPath(); x.moveTo(xa, top); x.lineTo(xa, 24); x.lineTo(cw / 2 - 16, 24); x.moveTo(cw / 2 + 16, 24); x.lineTo(xc, 24); x.lineTo(xc, top); x.stroke();
    x.beginPath(); x.moveTo(cw / 2 - 16, 12); x.lineTo(cw / 2 - 16, 36); x.moveTo(cw / 2 + 16, 17); x.lineTo(cw / 2 + 16, 31); x.lineWidth = 3; x.stroke(); text(x, '+', cw / 2 - 28, 15, { size: 13, weight: 800, align: 'center', color: c.text }); text(x, '−', cw / 2 + 28, 15, { size: 13, weight: 800, align: 'center', color: c.text });
    x.fillStyle = c.light ? '#6b7280' : '#8b93a0'; x.fillRect(xa - 6, top, 12, bot - top); x.fillRect(xc - 6, top, 12, bot - top);
    // electrons leave the anode and arrive at the cathode; dots move faster for a larger current
    x.fillStyle = '#f5b23d'; const leg = xc - cw / 2 - 16, L2 = leg + top - 24; for (let k = 0; k < 5; k++) { const u = ((k / 5 + a * S.I * 0.05) % 1) * L2, p = u < leg ? [cw / 2 + 16 + u, 24] : [xc, 24 + u - leg], p2 = u < top - 24 ? [xa, top - u] : [xa + u - (top - 24), 24]; [p, p2].forEach(([X, Y]) => { x.beginPath(); x.arc(X, Y, 3.2, 0, 7); x.fill(); }); }
    if (q.gas) { x.strokeStyle = q.col; x.lineWidth = 1.6; const nb = Math.min(16, 2 + Math.round(S.I * 1.4)); for (let k = 0; k < nb; k++) { const u = ((k * 0.381 + a * 0.25) % 1), s = k % 2 ? 1 : -1; x.beginPath(); x.arc(xa + s * (11 + (k * 7) % 9), bot - u * (bot - by - 18), 3, 0, 7); x.stroke(); } text(x, 'Cl₂', xa - 26, by + 2, { size: 13, weight: 800, align: 'center', color: q.col }); }
    else { const th = Math.min(24, 2 + Math.cbrt(r.m) * 4.5); x.fillStyle = q.col; MLX.roundRect(x, xc - 6 - th / 2, by + 24, 12 + th, bot - by - 20, 5); x.fill(); }
    text(x, L(T.an), xa, by + bh + 18, { size: 12, align: 'center', color: c.text2 }); text(x, L(T.cat), xc, by + bh + 18, { size: 12, align: 'center', color: c.text2 }); text(x, q.ion, cw / 2, by + bh * 0.6, { size: 14, weight: 700, align: 'center', color: c.text });
    const gx = small ? 0 : cw, gy = small ? ch + 24 : 6, mx = Math.max(0.5, calc(S.p, 120).m * 1.08), A = MLX.axes(x, { x0: gx, y0: gy, w: W - gx, h: H - gy, xMin: 0, xMax: 120, yMin: 0, yMax: mx, xTicks: 4, xTitle: L(T.ax), yTitle: 'm (g)' });
    x.strokeStyle = c.accent; x.lineWidth = 2.5; x.beginPath(); x.moveTo(A.X(0), A.Y(0)); x.lineTo(A.X(120), A.Y(calc(S.p, 120).m)); x.stroke(); x.fillStyle = c.ink; x.beginPath(); x.arc(A.X(S.t), A.Y(r.m), 5.5, 0, 7); x.fill();
  }
  window.Faraday = { S, calc, set(o) { Object.assign(S, o); sp.set(S.p); sI.set(S.I); sT.set(S.t); update(); } };
  update(); if (!MLX.reducedMotion) lp.start();
});
