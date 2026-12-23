/* Gr12 Electrolysis in industry — two animated cells.
 *  Membrane cell (chlor-alkali): anode (+) 2Cl⁻ → Cl₂ + 2e⁻; cathode (−) 2H₂O + 2e⁻ → H₂ + 2OH⁻. The membrane lets only Na⁺
 *    through, so NaOH forms at the cathode, free of Cl⁻ and Cl₂. Without it Cl₂ would meet H₂ (explosive) and NaOH (bleach).
 *  Aluminium: Al₂O₃ in molten cryolite, about 1 000 °C. Cathode (carbon lining) Al³⁺ + 3e⁻ → Al(ℓ), sinks and is tapped;
 *    anode (carbon blocks) 2O²⁻ → O₂ + 4e⁻, and C + O₂ → CO₂ burns the anodes away.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text, h } = MLX;
  const T = {
    aria: { en: 'Industrial electrolytic cell', af: 'Industriële elektrolitiese sel' }, v: { en: 'Process', af: 'Proses' }, mem: { en: 'Membrane cell', af: 'Membraansel' }, al: { en: 'Aluminium', af: 'Aluminium' }, run: { en: 'Power supply on', af: 'Kragbron aan' }, hasM: { en: 'Ion-selective membrane in place', af: 'Ioonselektiewe membraan in plek' }, an: { en: 'Anode (+), oxidation', af: 'Anode (+), oksidasie' }, ca: { en: 'Cathode (−), reduction', af: 'Katode (−), reduksie' }, net: { en: 'Overall', af: 'Algeheel' }, pr: { en: 'Products', af: 'Produkte' }, brine: { en: 'brine in', af: 'pekel in' }, wat: { en: 'water in', af: 'water in' }, membrane: { en: 'membrane', af: 'membraan' },
    lin: { en: 'carbon cathode lining', af: 'koolstofkatode-voering' }, blk: { en: 'carbon anodes', af: 'koolstofanodes' }, mel: { en: 'Al₂O₃ in molten cryolite', af: 'Al₂O₃ in gesmelte krioliet' }, liq: { en: 'molten aluminium', af: 'gesmelte aluminium' }, pure: { en: 'pure', af: 'suiwer' }, mix: { en: 'mixed and unsafe', af: 'gemeng en onveilig' }, wear: { en: 'Anode left', af: 'Anode oor' }, neu: { en: 'Fit new anodes', af: 'Sit nuwe anodes in' }, tap: { en: 'tapped off', af: 'afgetap' },
    cM: { en: 'Only Na⁺ passes through the membrane. It joins the OH⁻ made at the cathode to form NaOH, and Cl₂ stays on its own side.', af: 'Net Na⁺ gaan deur die membraan. Dit verbind met die OH⁻ wat by die katode vorm om NaOH te maak, en Cl₂ bly aan sy eie kant.' },
    cN: { en: 'Without the membrane Cl₂ mixes with H₂ (an explosive mixture) and reacts with NaOH to form bleach, so no product is pure.', af: 'Sonder die membraan meng Cl₂ met H₂ (’n plofbare mengsel) en reageer dit met NaOH om bleikmiddel te vorm, dus is geen produk suiwer nie.' },
    cO: { en: 'The reaction is non-spontaneous: with the power off, nothing happens.', af: 'Die reaksie is nie-spontaan: met die krag af gebeur niks nie.' },
    cA: { en: 'Al³⁺ moves down to the cathode and O²⁻ up to the anodes. The hot oxygen burns the carbon anodes to CO₂, so they must be replaced.', af: 'Al³⁺ beweeg af na die katode en O²⁻ op na die anodes. Die warm suurstof verbrand die koolstofanodes tot CO₂, dus moet hulle vervang word.' },
  };
  const S = { v: 'mem', on: true, m: true, t: 0, wear: 1 };
  const R = { mem: ['2Cl⁻(aq) → Cl₂(g) + 2e⁻', '2H₂O(ℓ) + 2e⁻ → H₂(g) + 2OH⁻(aq)', '2NaCl + 2H₂O → Cl₂ + H₂ + 2NaOH'], al: ['2O²⁻ → O₂(g) + 4e⁻', 'Al³⁺ + 3e⁻ → Al(ℓ)', '2Al₂O₃ → 4Al + 3O₂'] };
  const ui = MLX.layout(root, { height: w => w < 640 ? 320 : 400, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const c = MLX.card(ui.side); const sv = MLX.seg(c, { label: T.v, options: [['mem', T.mem], ['al', T.al]], value: S.v, onChange: v => { S.v = v; build(); update(); } }); const box = h('div', { style: 'display:contents' }); ui.side.appendChild(box); let ro;
  function build() {
    box.innerHTML = ''; const k = MLX.card(box); MLX.check(k, { label: T.run, value: S.on, onChange: v => { S.on = v; update(); } });
    if (S.v === 'mem') MLX.check(k, { label: T.hasM, value: S.m, onChange: v => { S.m = v; update(); } }); else MLX.button(k, T.neu, () => { S.wear = 1; update(); });
    [[T.an, 0], [T.ca, 1], [T.net, 2]].forEach(([l, i]) => { const q = MLX.card(box, l); q.appendChild(h('div', { style: 'font-weight:700;font-size:14px;color:var(--text,#e3e8ef)', text: R[S.v][i] })); if (i === 2) ro = MLX.readout(q, S.v === 'mem' ? [['p', T.pr]] : [['w', T.wear]]); });
  }
  function update() { if (S.v === 'mem') ro.set('p', !S.on ? '–' : L(S.m ? T.pure : T.mix)); else ro.set('w', num(S.wear * 100, 0) + '%'); ui.setCaption(!S.on ? T.cO : S.v === 'al' ? T.cA : S.m ? T.cM : T.cN); ui.cv.draw(); }
  const lp = MLX.loop(ui.cv.el, dt => { if (!S.on) return; S.t += dt; if (S.v === 'al') { S.wear = Math.max(0.25, S.wear - dt * 0.012); ro.set('w', num(S.wear * 100, 0) + '%'); } ui.cv.draw(); });
  MLX.onTheme(() => ui.cv.draw());
  const fr = v => v - Math.floor(v);
  function draw(x, W, H) {
    const c = MLX.colors(), sm = W < 640, t = S.t, on = S.on; x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    const ion = (X, Y, s, col) => { x.fillStyle = col; x.beginPath(); x.arc(X, Y, sm ? 10 : 13, 0, 7); x.fill(); text(x, s, X, Y + 4, { size: sm ? 9.5 : 11.5, weight: 800, align: 'center', color: '#0b0d10' }); };
    const bub = (X, Y, col) => { x.strokeStyle = col; x.lineWidth = 1.7; x.beginPath(); x.arc(X, Y, 4, 0, 7); x.stroke(); }, YL = c.light ? '#7c8a10' : '#c3d13a', HB = c.light ? '#2563eb' : '#9cc9ff';
    if (S.v === 'mem') {
      const x0 = sm ? 14 : W * 0.1, x1 = W - x0, y0 = 84, y1 = H - 40, mx = (x0 + x1) / 2, xa = x0 + (x1 - x0) * 0.13, xc = x1 - (x1 - x0) * 0.13, q = xc - xa;
      x.fillStyle = S.m || !on ? 'rgba(195,209,58,0.13)' : 'rgba(195,209,58,0.13)'; x.fillRect(x0, y0 + 16, mx - x0, y1 - y0 - 16); x.fillStyle = S.m ? 'rgba(53,166,240,0.15)' : 'rgba(195,209,58,0.13)'; x.fillRect(mx, y0 + 16, x1 - mx, y1 - y0 - 16);
      x.strokeStyle = c.glass; x.lineWidth = 2.5; x.strokeRect(x0, y0, x1 - x0, y1 - y0);
      if (S.m) { x.strokeStyle = '#f59e0b'; x.lineWidth = 4; x.setLineDash([8, 5]); x.beginPath(); x.moveTo(mx, y0); x.lineTo(mx, y1); x.stroke(); x.setLineDash([]); text(x, L(T.membrane), mx, y1 + 18, { size: 12, align: 'center', color: c.text2 }); }
      x.strokeStyle = c.text2; x.lineWidth = 2; x.beginPath(); x.moveTo(xa, y0 + 30); x.lineTo(xa, 22); x.lineTo(mx - 10, 22); x.moveTo(mx + 10, 22); x.lineTo(xc, 22); x.lineTo(xc, y0 + 30); x.stroke(); x.lineWidth = 3; x.beginPath(); x.moveTo(mx - 10, 9); x.lineTo(mx - 10, 35); x.moveTo(mx + 10, 15); x.lineTo(mx + 10, 29); x.stroke();
      x.fillStyle = c.light ? '#6b7280' : '#8b93a0'; x.fillRect(xa - 7, y0 + 30, 14, y1 - y0 - 46); x.fillRect(xc - 7, y0 + 30, 14, y1 - y0 - 46); text(x, '+', xa - 18, 26, { size: 17, weight: 800, align: 'center', color: c.ink }); text(x, '−', xc + 18, 26, { size: 17, weight: 800, align: 'center', color: c.ink });
      if (on) { x.fillStyle = '#f5b23d'; for (let k = 0; k < 4; k++) { const u = fr(k / 4 + t * 0.2); x.beginPath(); x.arc(xa + u * (mx - 10 - xa), 22, 3.2, 0, 7); x.arc(mx + 10 + u * (xc - mx - 10), 22, 3.2, 0, 7); x.fill(); } text(x, 'e⁻', (xa + mx) / 2, 42, { size: 12, weight: 700, align: 'center', color: '#f5b23d' }); }
      const yy = k => y0 + 52 + (y1 - y0 - 80) * (k + 0.5) / 4;
      for (let k = 0; k < 4; k++) { const u = on ? fr(t * 0.09 + k * 0.27) : 0.2 + k * 0.13; ion(xa + q * (0.12 + 0.72 * u), yy(k), 'Na⁺', '#c4a5ff'); }
      for (let k = 0; k < 3; k++) { const u = on ? fr(t * 0.11 + k * 0.33) : 0.3; ion(xa + q * (0.4 - 0.33 * u), yy(k) + (y1 - y0) * 0.09, 'Cl⁻', '#b9cc3c'); if (on) ion(xc - q * (0.06 + 0.3 * fr(t * 0.08 + k * 0.33)), yy(k) + (y1 - y0) * 0.1, 'OH⁻', '#7cc4ff'); }
      if (on) for (let k = 0; k < 9; k++) { const u = fr(k * 0.38 + t * 0.3), Y = y1 - 26 - u * (y1 - y0 - 30); bub(xa + (k % 2 ? 1 : -1) * (13 + k % 3 * 5), Y, YL); bub(xc + (k % 2 ? 1 : -1) * (13 + k % 3 * 5), Y, HB); if (!S.m && k < 6) bub(xa + q * fr(k * 0.21 + t * 0.12), y0 + 30 + k * 13, YL); }
      if (on) { text(x, 'Cl₂(g) ↑', xa + 12, y0 - 8, { size: 13.5, weight: 800, color: YL }); text(x, 'H₂(g) ↑', xc - 12, y0 - 8, { size: 13.5, weight: 800, align: 'right', color: HB }); text(x, S.m ? 'NaOH(aq)' : 'NaOH + Cl₂ → NaClO', x1 - 4, y1 + 18, { size: 12.5, weight: 700, align: 'right', color: c.text }); }
      text(x, 'NaCl(aq), ' + L(T.brine), x0, y1 + 18, { size: 12.5, weight: 700, color: c.text }); return;
    }
    const x0 = sm ? 20 : W * 0.12, x1 = W - x0, y0 = 104, y1 = H - 34, wall = sm ? 16 : 24, ya = y1 - wall - (H * 0.12);
    x.fillStyle = c.light ? '#5b626d' : '#4a515c'; x.fillRect(x0, y0, x1 - x0, y1 - y0); x.fillStyle = c.light ? '#fbbf80' : '#b4500f'; x.fillRect(x0 + wall, y0, x1 - x0 - 2 * wall, y1 - y0 - wall); x.fillStyle = '#c3ccd6'; x.fillRect(x0 + wall, ya, x1 - x0 - 2 * wall, y1 - wall - ya); text(x, L(T.liq), (x0 + x1) / 2, (ya + y1 - wall) / 2 + 5, { size: 13, weight: 800, align: 'center', color: '#14181d' });
    x.strokeStyle = c.text2; x.lineWidth = 2; x.beginPath(); x.moveTo(x0 + 40, 26); x.lineTo(x1 - 40, 26); x.stroke(); const n = 3, sp = (x1 - x0 - 2 * wall) / n, bw = sp * 0.5, full = (ya - y0) * 0.62;
    for (let i = 0; i < n; i++) { const X = x0 + wall + sp * (i + 0.5), bh = 34 + full * S.wear; x.strokeStyle = c.text2; x.beginPath(); x.moveTo(X, 26); x.lineTo(X, y0 - 34); x.stroke(); x.fillStyle = c.light ? '#2b3038' : '#1b1f26'; x.fillRect(X - bw / 2, y0 - 34, bw, bh); x.strokeStyle = c.lineHard; x.strokeRect(X - bw / 2, y0 - 34, bw, bh); text(x, '+', X, y0 - 14, { size: 17, weight: 800, align: 'center', color: '#f2f5f9' });
      if (on) for (let k = 0; k < 4; k++) { const u = fr(k * 0.27 + t * 0.35 + i * 0.3); bub(X + (k % 2 ? 1 : -1) * (bw / 2 + 7), y0 - 34 + bh - u * bh, c.light ? '#374151' : '#e8edf3'); } }
    const lo = y0 + full + 14, gap = ya - 14 - lo; for (let k = 0; k < (sm ? 4 : 6); k++) { const X = x0 + wall + 20 + (x1 - x0 - 2 * wall - 40) * (k + 0.5) / (sm ? 4 : 6), u = on ? fr(t * 0.16 + k * 0.29) : 0.5; k % 2 ? ion(X, ya - 14 - u * gap, 'O²⁻', '#ff9f9f') : ion(X, lo + u * gap, 'Al³⁺', '#dfe6ee'); }
    text(x, L(T.blk) + (on ? ',  CO₂(g) ↑' : ''), x0, 16, { size: 12.5, weight: 700, color: c.text }); text(x, L(T.lin) + ' (−)', (x0 + x1) / 2, y1 + 20, { size: 12.5, weight: 700, align: 'center', color: c.text }); if (!sm) { x.save(); x.translate(x0 - 12, (y0 + y1) / 2); x.rotate(-Math.PI / 2); text(x, L(T.mel), 0, 0, { size: 12, align: 'center', color: c.text2 }); x.restore(); }
  }
  window.ElecInd = { S, set(o) { Object.assign(S, o); sv.set(S.v); build(); update(); } };
  build(); update(); if (MLX.reducedMotion) S.t = 3; else lp.start();
});
