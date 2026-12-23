/* Gr12 Population genetics — Hardy–Weinberg: p + q = 1 and p² + 2pq + q² = 1.
 *  Solve: from the percentage showing the recessive trait, q = √(q²), p = 1 − q, carriers = 2pq.
 *  Generations: a real (finite) population simulated allele by allele. Each generation the parents' allele frequency is
 *    changed by selection (aa survives with chance 1 − s) and then 2N alleles are drawn at random (genetic drift).
 *    A very large N with s = 0 stays flat (equilibrium); small N drifts; s > 0 lowers q.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text, h } = MLX;
  const T = {
    aria: { en: 'Hardy–Weinberg genotype frequencies', af: 'Hardy–Weinberg-genotipefrekwensies' }, v: { en: 'View', af: 'Aansig' }, solve: { en: 'Find p, q and carriers', af: 'Vind p, q en draers' }, gen: { en: 'Over generations', af: 'Oor generasies' },
    aa: { en: 'Show the recessive trait (aa)', af: 'Toon die resessiewe eienskap (aa)' }, car: { en: 'Carriers, 2pq', af: 'Draers, 2pq' }, dom: { en: 'AA, p²', af: 'AA, p²' }, rec: { en: 'aa, q²', af: 'aa, q²' }, sum: { en: 'Check: p² + 2pq + q²', af: 'Kontrole: p² + 2pq + q²' },
    N: { en: 'Population size', af: 'Populasiegrootte' }, s: { en: 'Selection against aa', af: 'Seleksie teen aa' }, q0: { en: 'q at the start', af: 'q aan die begin' }, run: { en: 'Run 40 generations', af: 'Laat 40 generasies loop' }, clr: { en: 'Clear', af: 'Maak skoon' }, qn: { en: 'q after 40 generations', af: 'q ná 40 generasies' }, g: { en: 'generation', af: 'generasie' }, fq: { en: 'frequency of a (q)', af: 'frekwensie van a (q)' }, runs: { en: 'Runs so far', af: 'Lopies tot dusver' }, lost: { en: 'Runs where an allele was lost', af: 'Lopies waar ’n alleel verlore gegaan het' }, big: { en: 'very large', af: 'baie groot' },
    cs: { en: 'Always start from aa: it is the only genotype you can recognise by its phenotype. AA and Aa look the same.', af: 'Begin altyd by aa: dit is die enigste genotipe wat jy aan sy fenotipe kan herken. AA en Aa lyk dieselfde.' },
    c0: { en: 'Press Run. Try a very large population with no selection first, then a small one, and run each a few times.', af: 'Druk Laat loop. Probeer eers ’n baie groot populasie sonder seleksie, dan ’n klein een, en laat elkeen ’n paar keer loop.' },
    cE: { en: 'Very large population, no selection: q hardly changes. This population is in Hardy–Weinberg equilibrium.', af: 'Baie groot populasie, geen seleksie: q verander skaars. Hierdie populasie is in Hardy–Weinberg-ewewig.' },
    cD: { en: 'No selection, yet q wanders: in a small population chance alone changes allele frequencies (genetic drift).', af: 'Geen seleksie nie, tog dwaal q: in ’n klein populasie verander toeval alleen alleelfrekwensies (genetiese drywing).' },
    cS: { en: 'Selection removes aa individuals, so q falls. It falls more slowly later, because most a alleles are then hidden in carriers.', af: 'Seleksie verwyder aa-individue, dus daal q. Later daal dit stadiger, omdat die meeste a-allele dan in draers versteek is.' },
  };
  const S = { v: 'solve', aa: 9, N: 10000, s: 0, q0: 0.5, runs: [] };
  const NS = [20, 50, 200, 1000, 10000];
  // binomial draw: exact for small n, normal approximation for large n
  function draw2N(n, q) { if (n * 2 > 1000) { const u = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); return Math.min(1, Math.max(0, q + u * Math.sqrt(q * (1 - q) / (2 * n)))); } let k = 0; for (let i = 0; i < 2 * n; i++) if (Math.random() < q) k++; return k / (2 * n); }
  function sim() { let q = S.q0; const out = [q]; for (let g = 0; g < 40; g++) { const w = 1 - S.s * q * q; q = draw2N(S.N, w > 0 ? (q * (1 - q) + q * q * (1 - S.s)) / w : 0); out.push(q); } return out; }
  const ui = MLX.layout(root, { height: w => w < 640 ? 330 : 380, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const c0 = MLX.card(ui.side), sv = MLX.seg(c0, { label: T.v, options: [['solve', T.solve], ['gen', T.gen]], value: S.v, onChange: v => { S.v = v; build(); update(); } }), box = h('div', { style: 'display:contents' }); ui.side.appendChild(box); let prim, ro;
  function build() {
    box.innerHTML = '';
    if (S.v === 'solve') { prim = MLX.primary(box, { label: T.car, unit: '%' }); ro = MLX.readout(prim.el, [['q', 'q = √q²'], ['p', 'p = 1 − q'], ['A', T.dom], ['a', T.rec], ['s', T.sum]]); MLX.slider(MLX.card(box), { label: T.aa, min: 1, max: 81, value: S.aa, fmt: v => v + '%', onInput: v => { S.aa = v; update(); } }); }
    else {
      prim = MLX.primary(box, { label: T.qn, unit: '' }); ro = MLX.readout(prim.el, [['r', T.runs], ['l', T.lost]]); const c = MLX.card(box), clr = () => { S.runs = []; update(); };
      MLX.seg(c, { label: T.N, options: NS.map(n => [n, n === 10000 ? T.big : MLX.big(n)]), value: S.N, onChange: v => { S.N = v; clr(); } }); MLX.slider(c, { label: T.s, min: 0, max: 100, step: 10, value: S.s * 100, fmt: v => v + '%', onInput: v => { S.s = v / 100; clr(); } }); MLX.slider(c, { label: T.q0, min: 0.1, max: 0.9, step: 0.1, value: S.q0, fmt: v => num(v, 1), onInput: v => { S.q0 = v; clr(); } });
      const b = h('div', { class: 'mlx-btns' }); c.appendChild(b); MLX.button(b, T.run, () => { S.runs.push(sim()); if (S.runs.length > 8) S.runs.shift(); update(); }, 'primary'); MLX.button(b, T.clr, clr);
    }
  }
  const hw = () => { const q = Math.sqrt(S.aa / 100), p = 1 - q; return { p, q, AA: p * p, Aa: 2 * p * q, aa: q * q }; };
  function update() {
    if (S.v === 'solve') { const r = hw(); prim.set(num(r.Aa * 100, 1)); ro.set('q', '√' + num(r.aa, 2) + ' = ' + num(r.q, 2)); ro.set('p', num(r.p, 2)); ro.set('A', num(r.AA, 3)); ro.set('a', num(r.aa, 2)); ro.set('s', num(r.AA + r.Aa + r.aa, 2)); ui.setCaption(T.cs); }
    else { const l = S.runs[S.runs.length - 1]; prim.set(l ? num(l[40], 2) : '–'); ro.set('r', String(S.runs.length)); ro.set('l', String(S.runs.filter(r => r[40] === 0 || r[40] === 1).length)); ui.setCaption(!l ? T.c0 : S.s ? T.cS : S.N >= 10000 ? T.cE : T.cD); }
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  const COL = () => MLX.colors().light ? ['#2563eb', '#a16207', '#be185d'] : ['#7cb8ff', '#f5c451', '#f48fb1'];
  function draw(x, W, H) {
    const c = MLX.colors(), cl = COL(); x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    if (S.v === 'gen') {
      const A = MLX.axes(x, { x0: 0, y0: 0, w: W, h: H, xMin: 0, xMax: 40, yMin: 0, yMax: 1, xTitle: L(T.g), yTitle: L(T.fq) }); x.setLineDash([5, 5]); x.strokeStyle = c.text2; x.beginPath(); x.moveTo(A.X(0), A.Y(S.q0)); x.lineTo(A.X(40), A.Y(S.q0)); x.stroke(); x.setLineDash([]);
      S.runs.forEach((r, i) => { const last = i === S.runs.length - 1; x.strokeStyle = last ? c.accent : c.text3; x.lineWidth = last ? 2.8 : 1.4; x.beginPath(); r.forEach((q, g) => x.lineTo(A.X(g), A.Y(q))); x.stroke(); }); return;
    }
    // the unit square: sides split p : q, so the areas are p², 2pq and q²; beside it 100 people
    const r = hw(), sm = W < 640, sd = sm ? Math.min(W * 0.62, 190) : Math.min(H - 70, W * 0.42), x0 = sm ? 50 : 60, y0 = 38, a = r.p * sd, b = r.q * sd;
    [[0, 0, a, a, 0], [a, 0, b, a, 1], [0, a, a, b, 1], [a, a, b, b, 2]].forEach(([X, Y, w, hh, k]) => { x.fillStyle = cl[k]; x.globalAlpha = 0.85; x.fillRect(x0 + X, y0 + Y, w - 1.5, hh - 1.5); x.globalAlpha = 1; if (w > 30 && hh > 20) text(x, ['AA', 'Aa', 'aa'][k], x0 + X + w / 2, y0 + Y + hh / 2 + 5, { size: 15, weight: 800, align: 'center', color: '#0b0d10' }); });
    text(x, 'A  p = ' + num(r.p, 2), x0 + a / 2, y0 - 10, { size: 13, weight: 700, align: 'center', color: c.text }); if (b > 34) text(x, 'a  q = ' + num(r.q, 2), x0 + a + b / 2, y0 - 10, { size: 13, weight: 700, align: 'center', color: c.text }); text(x, 'A', x0 - 16, y0 + a / 2 + 5, { size: 14, weight: 800, align: 'center', color: c.text }); text(x, 'a', x0 - 16, y0 + a + b / 2 + 5, { size: 14, weight: 800, align: 'center', color: c.text });
    const n2 = Math.round(r.aa * 100), n1 = Math.round(r.Aa * 100), gx = sm ? 16 : x0 + sd + 50, gy = sm ? y0 + sd + 22 : y0 + 4, cols = sm ? 25 : 10, st = sm ? (W - 32) / 25 : Math.min((W - gx - 16) / 10, (sd - 4) / 10);
    for (let i = 0; i < 100; i++) { const k = i < 100 - n1 - n2 ? 0 : i < 100 - n2 ? 1 : 2; x.fillStyle = cl[k]; x.beginPath(); x.arc(gx + (i % cols + 0.5) * st, gy + (Math.floor(i / cols) + 0.5) * st, st * 0.34, 0, 7); x.fill(); }
    if (!sm) text(x, MLX.af ? 'Uit 100 mense' : 'Out of 100 people', gx, y0 - 10, { size: 13, weight: 700, color: c.text });
  }
  window.HardyW = { S, hw, sim, set(o) { Object.assign(S, o); sv.set(S.v); build(); update(); } };
  build(); update();
});
