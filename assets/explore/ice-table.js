/* Gr12 Equilibrium calculations — the ICE table worked live.
 *  The learner sets the starting moles, the volume and how much of the limiting reactant has reacted (the result an exam
 *  question would give). Change follows the mole ratio; c = n / V; Kc = [products] / [reactants], each to its coefficient.
 *  At one temperature Kc is fixed, so each setting stands for a different experiment. Curves: c(t) = c₀ + Δc(1 − e^(−t/τ)).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text, h } = MLX;
  const R = {
    hi: { sp: ['H₂', 'I₂', 'HI'], k: [1, 1, 2], eq: 'H₂(g) + I₂(g) ⇌ 2HI(g)', kc: 'Kc = [HI]² ÷ ([H₂][I₂])', a: 0.5, b: 0.5, V: 2, x: 80, max: 2, st: 0.1 },
    so: { sp: ['SO₂', 'O₂', 'SO₃'], k: [2, 1, 2], eq: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', kc: 'Kc = [SO₃]² ÷ ([SO₂]²[O₂])', a: 4, b: 2, V: 2, x: 75, max: 6, st: 0.5 },
    nh: { sp: ['N₂', 'H₂', 'NH₃'], k: [1, 3, 2], eq: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', kc: 'Kc = [NH₃]² ÷ ([N₂][H₂]³)', a: 2, b: 6, V: 2, x: 50, max: 8, st: 0.5 },
  };
  const T = {
    aria: { en: 'Concentration against time as the reaction reaches equilibrium', af: 'Konsentrasie teenoor tyd terwyl die reaksie ewewig bereik' }, rx: { en: 'Reaction', af: 'Reaksie' }, n0: { en: 'Initial', af: 'Aanvanklik' }, V: { en: 'Volume of the container', af: 'Volume van die houer' },
    x: { en: 'Limiting reactant used up', af: 'Beperkende reagens opgebruik' }, hide: { en: 'Hide the answers so I can work them out', af: 'Versteek die antwoorde sodat ek dit self kan uitwerk' }, rows: [{ en: 'Initial (mol)', af: 'Aanvanklik (mol)' }, { en: 'Change (mol)', af: 'Verandering (mol)' }, { en: 'Equilibrium (mol)', af: 'Ewewig (mol)' }, { en: 'c (mol·dm⁻³)', af: 'c (mol·dm⁻³)' }],
    t: { en: 'time', af: 'tyd' }, c: { en: 'c (mol·dm⁻³)', af: 'c (mol·dm⁻³)' }, lim: { en: 'Limiting reactant', af: 'Beperkende reagens' }, yld: { en: 'Kc means', af: 'Kc beteken' }, hi: { en: 'high yield of products', af: 'hoë opbrengs produkte' }, lo: { en: 'low yield of products', af: 'lae opbrengs produkte' }, eqm: { en: 'equilibrium', af: 'ewewig' },
    cap: { en: 'The Change row always follows the mole ratio of the balanced equation: reactants lose, products gain. Divide by the volume only after the Equilibrium row.', af: 'Die Verandering-ry volg altyd die molverhouding van die gebalanseerde vergelyking: reagense neem af, produkte neem toe. Deel eers ná die Ewewig-ry deur die volume.' },
    capH: { en: 'Fill in the Change, Equilibrium and concentration rows on paper, work out Kc, then untick the box to check.', af: 'Vul die Verandering-, Ewewig- en konsentrasierye op papier in, bereken Kc, en haal dan die regmerkie weg om te kontroleer.' },
  };
  const S = { r: 'hi', hide: false }; const load = () => { const q = R[S.r]; Object.assign(S, { a: q.a, b: q.b, V: q.V, x: q.x }); }; load();
  const COL = () => MLX.colors().light ? ['#2563eb', '#b45309', '#15803d'] : ['#7cb8ff', '#f5b23d', '#4acf6b'];
  function calc() {
    const q = R[S.r], [ka, kb, kp] = q.k, lim = S.a / ka <= S.b / kb ? 0 : 1, xi = Math.min(S.a / ka, S.b / kb) * S.x / 100;
    const n0 = [S.a, S.b, 0], d = [-ka * xi, -kb * xi, kp * xi], n = n0.map((v, i) => v + d[i]), c = n.map(v => v / S.V);
    return { q, lim, n0, d, n, c, c0: n0.map(v => v / S.V), Kc: c[2] ** kp / (c[0] ** ka * c[1] ** kb) };
  }
  const f = v => { const s = Math.abs(v) < 0.1 && v ? num(v, 3) : num(v, 2); return s; };
  const ui = MLX.layout(root, { height: w => w < 640 ? 240 : 290, ariaLabel: T.aria, draw }); ui.cv.el.classList.add('mlx-themed');
  const eq = h('div', { style: 'font-weight:700;font-size:15px;text-align:center;margin:12px 0 6px' }), tab = h('div', { style: 'overflow-x:auto' }), wk = h('div', { class: 'mlx-note', style: 'text-align:center;margin:10px 0 0' });
  eq.className = 'mlx-caption'; ui.stage.insertBefore(eq, ui.caption); ui.stage.insertBefore(tab, ui.caption); ui.stage.insertBefore(wk, ui.caption);
  const prim = MLX.primary(ui.side, { label: 'Kc', unit: '' }), ro = MLX.readout(prim.el, [['l', T.lim], ['y', T.yld]]);
  const c0 = MLX.card(ui.side); const segR = MLX.seg(c0, { label: T.rx, options: [['hi', 'HI'], ['so', 'SO₃'], ['nh', 'NH₃']], value: S.r, onChange: v => { S.r = v; load(); build(); update(); } });
  const c1 = MLX.card(ui.side);
  function build() {
    c1.innerHTML = ''; const q = R[S.r], m = v => num(v, 1) + ' mol';
    MLX.slider(c1, { label: L(T.n0) + ' ' + q.sp[0], min: q.st, max: q.max, step: q.st, value: S.a, fmt: m, onInput: v => { S.a = v; update(); } });
    MLX.slider(c1, { label: L(T.n0) + ' ' + q.sp[1], min: q.st, max: q.max, step: q.st, value: S.b, fmt: m, onInput: v => { S.b = v; update(); } });
    MLX.slider(c1, { label: T.V, min: 0.5, max: 5, step: 0.5, value: S.V, fmt: v => num(v, 1) + ' dm³', onInput: v => { S.V = v; update(); } });
    MLX.slider(c1, { label: T.x, min: 5, max: 95, step: 5, value: S.x, fmt: v => v + '%', onInput: v => { S.x = v; update(); } });
    MLX.check(c1, { label: T.hide, value: S.hide, onChange: v => { S.hide = v; update(); } });
  }
  function update() {
    const r = calc(), q = r.q, cell = (v, sign) => (sign && v > 0 ? '+' : '') + f(v), hid = S.hide;
    eq.textContent = q.eq; tab.innerHTML = '';
    const tr = (hd, vals) => h('tr', {}, [h('th', { text: L(hd), scope: 'row' }), ...vals.map(v => h('td', { text: v }))]);
    tab.appendChild(h('table', { class: 'mlx-table' }, [h('tr', {}, [h('th'), ...q.sp.map(s => h('th', { text: s, scope: 'col' }))]), tr(T.rows[0], r.n0.map(v => cell(v))), tr(T.rows[1], r.d.map(v => hid ? '?' : cell(v, 1))), tr(T.rows[2], r.n.map(v => hid ? '?' : cell(v))), tr(T.rows[3], r.c.map(v => hid ? '?' : cell(v)))]));
    const k = r.Kc >= 100 ? num(r.Kc, 0) : r.Kc >= 1 ? num(r.Kc, 1) : num(r.Kc, 3), pw = (v, e) => '(' + f(v) + ')' + (e > 1 ? '⁰¹²³'[e] : '');
    wk.textContent = q.kc + (hid ? '' : ' = ' + pw(r.c[2], q.k[2]) + ' ÷ (' + pw(r.c[0], q.k[0]) + pw(r.c[1], q.k[1]) + ') = ' + k);
    prim.set(hid ? '?' : k); ro.set('l', Math.abs(S.a / q.k[0] - S.b / q.k[1]) < 1e-9 ? '–' : q.sp[r.lim]); ro.set('y', hid ? '?' : L(r.Kc > 1 ? T.hi : T.lo));
    ui.setCaption(hid ? T.capH : T.cap); ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  function draw(x, W, H) {
    const c = MLX.colors(), r = calc(), col = COL(); x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    const mx = Math.max(...r.c0, ...r.c) * 1.12, A = MLX.axes(x, { x0: 0, y0: 0, w: W - 52, h: H, xMin: 0, xMax: 10, yMin: 0, yMax: mx, fmtX: () => '', xTitle: L(T.t), yTitle: L(T.c) });
    x.setLineDash([4, 4]); x.strokeStyle = c.text3; x.lineWidth = 1; x.beginPath(); x.moveTo(A.X(6), A.box.y0); x.lineTo(A.X(6), A.box.y1); x.stroke(); x.setLineDash([]); text(x, L(T.eqm) + ' →', A.X(6) + 6, A.box.y1 - 8, { size: 12, color: c.text2 });
    const ends = [];
    r.c.forEach((ce, i) => { const same = i === 1 && Math.abs(r.c[0] - r.c[1]) < 1e-9 && Math.abs(r.c0[0] - r.c0[1]) < 1e-9;
      x.strokeStyle = col[i]; x.lineWidth = 2.5; if (same) x.setLineDash([9, 9]); x.beginPath(); for (let t = 0; t <= 10; t += 0.1) { const u = t >= 6 ? 1 : (1 - Math.exp(-t / 1.2)) / (1 - Math.exp(-5)); x.lineTo(A.X(t), A.Y(r.c0[i] + (ce - r.c0[i]) * u)); } x.stroke(); x.setLineDash([]); ends.push([A.Y(ce), i]); });
    ends.sort((p, q) => p[0] - q[0]); let last = -99; ends.forEach(([y, i]) => { const yy = Math.max(y + 4, last + 16); last = yy; text(x, r.q.sp[i], A.box.x1 + 8, yy, { size: 13, weight: 800, color: col[i] }); });
  }
  window.IceTable = { S, calc, set(o) { if (o.r) { S.r = o.r; load(); segR.set(o.r); } Object.assign(S, o); build(); update(); } };
  build(); update();
});
