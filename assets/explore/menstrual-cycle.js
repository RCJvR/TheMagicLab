/* Gr12 Hormonal control of the menstrual cycle — 28-day model, hormone levels as smooth curves (relative units).
 *  FSH: small rise at the start, small peak with the LH surge. LH: sharp surge just before day 14. Oestrogen: peaks about
 *  day 12, second smaller rise about day 21. Progesterone: high days 15–25. Endometrium: sheds days 1–5, thickens to day 14,
 *  thick to day 26, then breaks down. With fertilisation the corpus luteum stays, progesterone and oestrogen stay high,
 *  FSH and LH stay low, and there is no menstruation.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Hormone levels, follicle and endometrium through a 28-day cycle', af: 'Hormoonvlakke, follikel en endometrium deur ’n siklus van 28 dae' }, day: { en: 'Day of the cycle', af: 'Dag van die siklus' }, preg: { en: 'The ovum is fertilised', af: 'Die ovum word bevrug' }, play: { en: 'Play', af: 'Speel' }, pause: { en: 'Pause', af: 'Pouseer' }, show: { en: 'Hormones shown', af: 'Hormone gewys' }, ph: { en: 'Stage', af: 'Stadium' }, ov: { en: 'In the ovary', af: 'In die ovarium' }, en: { en: 'Endometrium', af: 'Endometrium' },
    fsh: { en: 'FSH', af: 'FSH' }, lh: { en: 'LH', af: 'LH' }, oe: { en: 'Oestrogen', af: 'Estrogeen' }, pr: { en: 'Progesterone', af: 'Progesteroon' }, lev: { en: 'hormone level', af: 'hormoonvlak' }, dd: { en: 'day', af: 'dag' }, thick: { en: 'thickness', af: 'dikte' },
    st: [{ en: 'menstruation', af: 'menstruasie' }, { en: 'follicle grows', af: 'follikel groei' }, { en: 'ovulation', af: 'ovulasie' }, { en: 'corpus luteum', af: 'corpus luteum' }, { en: 'corpus luteum breaks down', af: 'corpus luteum breek af' }, { en: 'pregnancy', af: 'swangerskap' }],
    e: [{ en: 'breaks down', af: 'breek af' }, { en: 'thickens', af: 'verdik' }, { en: 'thick, many blood vessels', af: 'dik, baie bloedvate' }],
    c: [{ en: 'Progesterone and oestrogen are low, so the endometrium breaks down. Nothing inhibits FSH, so it rises and a new follicle starts to grow.', af: 'Progesteroon en estrogeen is laag, dus breek die endometrium af. Niks inhibeer FSH nie, dus styg dit en ’n nuwe follikel begin groei.' }, { en: 'The growing follicle secretes oestrogen, which rebuilds the endometrium. Rising oestrogen inhibits FSH.', af: 'Die groeiende follikel skei estrogeen af, wat die endometrium herbou. Stygende estrogeen inhibeer FSH.' }, { en: 'High oestrogen has triggered a surge of LH. LH causes ovulation and turns the empty follicle into the corpus luteum.', af: 'Hoë estrogeen het ’n skerp styging in LH veroorsaak. LH veroorsaak ovulasie en verander die leë follikel in die corpus luteum.' }, { en: 'The corpus luteum secretes progesterone, which keeps the endometrium thick and inhibits FSH and LH, so no new follicle develops.', af: 'Die corpus luteum skei progesteroon af, wat die endometrium dik hou en FSH en LH inhibeer, dus ontwikkel geen nuwe follikel nie.' }, { en: 'No fertilisation: the corpus luteum breaks down and progesterone falls, so the endometrium will soon be shed.', af: 'Geen bevrugting: die corpus luteum breek af en progesteroon daal, dus gaan die endometrium binnekort afgeskei word.' }, { en: 'The corpus luteum, and later the placenta, keeps progesterone high. The endometrium stays and there is no menstruation.', af: 'Die corpus luteum, en later die plasenta, hou progesteroon hoog. Die endometrium bly en daar is geen menstruasie nie.' }],
  };
  const S = { d: 12, preg: false, run: false, on: { fsh: 1, lh: 1, oe: 1, pr: 1 } };
  const g = (d, m, s) => Math.exp(-((d - m) ** 2) / (2 * s * s)), sg = (d, m, w) => 1 / (1 + Math.exp(-(d - m) / w));
  const V = {
    fsh: d => 0.12 + 0.2 * g(d, 3.5, 3) + 0.28 * g(d, 13.3, 0.8) + (S.preg ? -0.05 * sg(d, 18, 2) : 0.12 * sg(d, 27, 0.7)), lh: d => 0.09 + 0.86 * g(d, 13.2, 0.75) - 0.03 * sg(d, 18, 2),
    oe: d => 0.08 + 0.68 * g(d, 12, d < 12 ? 3 : 1.4) + (S.preg && d > 21 ? 0.4 + 0.02 * (d - 21) : 0.4 * g(d, 21, 3.3)), pr: d => 0.04 + (S.preg && d > 21 ? 0.76 + 0.01 * (d - 21) : 0.76 * g(d, 21, d < 21 ? 3 : 2.5)),
  };
  const endo = d => d <= 5 ? 0.85 - 0.7 * (d - 1) / 4 : d <= 14 ? 0.15 + 0.6 * (d - 5) / 9 : d <= 21 ? 0.75 + 0.2 * (d - 14) / 7 : S.preg ? 0.95 : d < 26 ? 0.95 : 0.95 - 0.1 * (d - 26) / 2;
  const stage = d => d <= 5 ? 0 : d < 13 ? 1 : d <= 14.6 ? 2 : d < 25 ? 3 : S.preg ? 5 : 4;
  const COL = () => MLX.colors().light ? { fsh: '#2563eb', lh: '#a16207', oe: '#be185d', pr: '#15803d' } : { fsh: '#7cb8ff', lh: '#f5c451', oe: '#f48fb1', pr: '#4acf6b' };
  const ui = MLX.layout(root, { height: w => w < 640 ? 400 : 470, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.day, unit: '' }), ro = MLX.readout(prim.el, [['o', T.ov], ['e', T.en]]), c = MLX.card(ui.side);
  const sd = MLX.slider(c, { label: T.day, min: 1, max: 28, step: 0.5, value: S.d, fmt: v => num(Math.floor(v)), onInput: v => { S.d = v; S.run = false; lp.stop(); update(); } }), ck = MLX.check(c, { label: T.preg, value: false, onChange: v => { S.preg = v; update(); } }), btn = MLX.button(c, T.play, () => { S.run = !S.run; if (S.run) { if (S.d >= 28) S.d = 1; lp.start(); } else lp.stop(); update(); }, 'primary');
  const c2 = MLX.card(ui.side, T.show); ['fsh', 'lh', 'oe', 'pr'].forEach(k => MLX.check(c2, { label: T[k], value: true, onChange: v => { S.on[k] = v; ui.cv.draw(); } }));
  const lp = MLX.loop(ui.cv.el, dt => { S.d += dt * 1.6; if (S.d >= 28) { S.d = 28; S.run = false; lp.stop(); } sd.set(S.d); update(); });
  let lc; function update() { const k = stage(S.d); prim.set(num(Math.floor(S.d))); ro.set('o', L(T.st[k === 0 ? 1 : k === 5 ? 3 : k])); ro.set('e', L(T.e[k === 0 ? 0 : k === 1 ? 1 : 2])); btn.textContent = L(S.run ? T.pause : T.play); if (lc !== k + '' + S.preg) { lc = k + '' + S.preg; ui.setCaption(T.c[k]); } ui.cv.draw(); }
  MLX.onTheme(() => ui.cv.draw());
  function draw(x, W, H) {
    const c = MLX.colors(), cl = COL(), sm = W < 640; x.fillStyle = c.stage; x.fillRect(0, 0, W, H); const h1 = H * 0.52, A = MLX.axes(x, { x0: 0, y0: 22, w: W, h: h1, xMin: 1, xMax: 28, yMin: 0, yMax: 1.02, fmtX: () => '', fmtY: () => '', xTitle: '', yTitle: L(T.lev) }), b = A.box;
    let lx = sm ? 8 : b.x0; ['fsh', 'lh', 'oe', 'pr'].forEach(k => { if (!S.on[k]) return; x.strokeStyle = cl[k]; x.lineWidth = 2.6; x.beginPath(); for (let d = 1; d <= 28.01; d += 0.1) x.lineTo(A.X(d), A.Y(V[k](d))); x.stroke(); x.fillStyle = cl[k]; x.fillRect(lx, 9, 14, 4); text(x, L(T[k]), lx + 19, 15, { size: sm ? 12 : 13, weight: 700, color: c.text }); lx += x.measureText(L(T[k])).width + (sm ? 27 : 46); });
    const fy = h1 + 26, fr = sm ? 13 : 19, eb = H - 26, eh = H - 26 - fy - fr - 20;
    // follicle row
    for (const d of sm ? [2, 6, 10, 14, 18, 22, 26.5] : [2, 4.5, 7, 9.5, 11.8, 14, 16.4, 18.9, 21.4, 23.9, 26.6]) { const X = A.X(d), q = stage(d); x.lineWidth = 1.5; if (q <= 1) { const r = fr * (0.3 + 0.7 * d / 13); x.fillStyle = c.light ? '#f7cfdc' : '#5a2f40'; x.strokeStyle = cl.oe; x.beginPath(); x.arc(X, fy, r, 0, 7); x.fill(); x.stroke(); x.fillStyle = cl.oe; x.beginPath(); x.arc(X, fy, Math.max(2, r * 0.27), 0, 7); x.fill(); } else if (q === 2) { x.strokeStyle = cl.oe; x.beginPath(); x.arc(X, fy, fr, -0.9, 4.4); x.stroke(); x.fillStyle = cl.lh; x.beginPath(); x.arc(X + fr * 0.5, fy - fr * 1.05, 4.5, 0, 7); x.fill(); } else { const r = fr * (q === 4 ? 0.45 : 0.9); x.fillStyle = q === 4 ? c.text3 : '#e0a93a'; x.beginPath(); for (let a = 0; a < 6.3; a += 0.3) x.lineTo(X + Math.cos(a) * r * (1 + 0.12 * Math.sin(a * 5)), fy + Math.sin(a) * r * (1 + 0.12 * Math.sin(a * 5))); x.fill(); } }
    // endometrium
    x.fillStyle = c.light ? '#e58a97' : '#a8475a'; x.beginPath(); x.moveTo(b.x0, eb); for (let d = 1; d <= 28.01; d += 0.2) x.lineTo(A.X(d), eb - endo(d) * eh); x.lineTo(b.x1, eb); x.fill(); x.strokeStyle = c.light ? '#b3243d' : '#ffb3c0'; x.lineWidth = 1.5; for (let d = 2; d <= 27.6; d += 1.6) { const t = endo(d) * eh; x.beginPath(); for (let k = 0; k <= 10; k++) x.lineTo(A.X(d) + Math.sin(k * 1.4) * 2.5, eb - t * 0.88 * k / 10); x.stroke(); }
    [1, 5, 10, 14, 20, 25, 28].forEach(d => text(x, String(d), A.X(d), eb + 17, { size: 12, mono: true, align: 'center', color: c.text2 })); text(x, L(T.dd), b.x0 - 12, eb + 17, { size: 12, align: 'right', color: c.text2 });
    [[L(T.ov), fy], [L(T.en), eb - eh / 2]].forEach(([s, y]) => { x.save(); x.translate(18, y); x.rotate(-Math.PI / 2); text(x, s, 0, 0, { size: 11.5, align: 'center', color: c.text2 }); x.restore(); });
    x.strokeStyle = c.ink; x.lineWidth = 1.6; x.beginPath(); x.moveTo(A.X(S.d), b.y0); x.lineTo(A.X(S.d), eb); x.stroke();
  }
  window.MenstrualCycle = { S, V, endo, stage, set(o) { Object.assign(S, o); sd.set(S.d); ck.set(S.preg); update(); } };
  update();
});
