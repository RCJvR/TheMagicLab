/* Gr9 Types of chemical reactions — three views.
 *  Reaction types: the lesson's examples of synthesis, decomposition, single displacement, double displacement and
 *    combustion as particle models. Play moves every atom from the reactants to the products, so the atom count
 *    on each side stays the same (conservation of mass). Ion groups (SO₄, NO₃) are drawn as one particle.
 *  Balance it: change only the coefficients until every element has the same number of atoms on both sides.
 *  Activity series: K Na Ca Mg Al Zn Fe Ni Sn Pb (H) Cu Ag Au. A metal displaces a metal lower in the series from a
 *    solution of its salt; otherwise nothing happens. Colours: copper(II) sulfate blue, iron(II) sulfate pale green,
 *    the others colourless; copper coats as a red-brown layer, silver as grey crystals.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Reaction types simulator: particle models of five types of reaction, balancing equations, and the activity series', af: 'Reaksietipes-simulator: deeltjiemodelle van vyf soorte reaksies, die balansering van vergelykings, en die aktiwiteitsreeks' },
    view: { en: 'View', af: 'Aansig' }, vT: { en: 'Reaction types', af: 'Reaksietipes' }, vB: { en: 'Balance it', af: 'Balanseer dit' }, vA: { en: 'Activity series', af: 'Aktiwiteitsreeks' },
    type: { en: 'Type', af: 'Soort' }, ex: { en: 'Example', af: 'Voorbeeld' }, play: { en: 'Play', af: 'Speel' }, back: { en: 'Back to reactants', af: 'Terug na reaktante' },
    pat: { en: 'Pattern', af: 'Patroon' }, eqn: { en: 'Equation', af: 'Vergelyking' }, energy: { en: 'Energy', af: 'Energie' }, atoms: { en: 'Atoms left → right', af: 'Atome links → regs' },
    exo: { en: 'exothermic (gives out heat)', af: 'eksotermies (gee hitte af)' }, endo: { en: 'endothermic (takes in energy)', af: 'endotermies (neem energie in)' },
    reac: { en: 'reactants', af: 'reaktante' }, prod: { en: 'products', af: 'produkte' },
    eqPick: { en: 'Equation', af: 'Vergelyking' }, bal: { en: 'Balanced?', af: 'Gebalanseer?' }, yes: { en: 'Yes', af: 'Ja' }, no: { en: 'Not yet', af: 'Nog nie' },
    small: { en: 'Balanced, but use the smallest whole numbers', af: 'Gebalanseer, maar gebruik die kleinste heelgetalle' }, reset: { en: 'Reset', af: 'Herstel' },
    metal: { en: 'Metal', af: 'Metaal' }, sol: { en: 'Solution', af: 'Oplossing' }, happens: { en: 'Does it react?', af: 'Reageer dit?' },
    obs: { en: 'You would see', af: 'Jy sou sien' }, why: { en: 'Why', af: 'Waarom' }, more: { en: 'more reactive', af: 'meer reaktief' }, less: { en: 'less reactive', af: 'minder reaktief' },
    capT: { en: 'In every reaction the atoms are only rearranged: count them before and after and the numbers match. The type of reaction tells you how they are rearranged.', af: 'In elke reaksie word die atome net herrangskik: tel hulle voor en na en die getalle stem ooreen. Die soort reaksie sê hoe hulle herrangskik word.' },
    capB: { en: 'Change only the big numbers in front (coefficients). Changing a small number inside a formula would make a different substance.', af: 'Verander net die groot getalle voor (koëffisiënte). Om ’n klein getal binne ’n formule te verander, sou ’n ander stof maak.' },
    capA: { en: 'A metal higher in the activity series pushes a lower metal out of its compound. A lower metal cannot push out a higher one.', af: '’n Metaal hoër in die aktiwiteitsreeks stoot ’n laer metaal uit sy verbinding. ’n Laer metaal kan nie ’n hoër een uitstoot nie.' },
  };
  const TYPES = {
    syn: [{ en: 'Synthesis', af: 'Sintese' }, 'A + B → AB'], dec: [{ en: 'Decomposition', af: 'Ontbinding' }, 'AB → A + B'],
    sd: [{ en: 'Single displacement', af: 'Enkelverplasing' }, 'A + BC → AC + B'], dd: [{ en: 'Double displacement', af: 'Dubbelverplasing' }, 'AB + CD → AD + CB'],
    com: [{ en: 'Combustion', af: 'Verbranding' }, { en: 'fuel + O₂ → CO₂ + H₂O', af: 'brandstof + O₂ → CO₂ + H₂O' }],
  };
  // [equation, lhs [[n, atoms]], rhs, exo?]
  const RX = {
    syn: [['2H₂ + O₂ → 2H₂O', [[2, 'H H'], [1, 'O O']], [[2, 'H O H']], true], ['2Na + Cl₂ → 2NaCl', [[2, 'Na'], [1, 'Cl Cl']], [[2, 'Na Cl']], true], ['C + O₂ → CO₂', [[1, 'C'], [1, 'O O']], [[1, 'O C O']], true]],
    dec: [['2H₂O → 2H₂ + O₂', [[2, 'H O H']], [[2, 'H H'], [1, 'O O']], false], ['CaCO₃ → CaO + CO₂', [[1, 'Ca C O O O']], [[1, 'Ca O'], [1, 'O C O']], false], ['2H₂O₂ → 2H₂O + O₂', [[2, 'H O O H']], [[2, 'H O H'], [1, 'O O']], true]],
    sd: [['Fe + CuSO₄ → FeSO₄ + Cu', [[1, 'Fe'], [1, 'Cu SO₄']], [[1, 'Fe SO₄'], [1, 'Cu']], true], ['Zn + 2HCl → ZnCl₂ + H₂', [[1, 'Zn'], [2, 'H Cl']], [[1, 'Cl Zn Cl'], [1, 'H H']], true], ['Mg + 2HCl → MgCl₂ + H₂', [[1, 'Mg'], [2, 'H Cl']], [[1, 'Cl Mg Cl'], [1, 'H H']], true]],
    dd: [['AgNO₃ + NaCl → AgCl + NaNO₃', [[1, 'Ag NO₃'], [1, 'Na Cl']], [[1, 'Ag Cl'], [1, 'Na NO₃']], true], ['HCl + NaOH → NaCl + H₂O', [[1, 'H Cl'], [1, 'Na O H']], [[1, 'Na Cl'], [1, 'H O H']], true], ['Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl', [[1, 'Na SO₄ Na'], [1, 'Cl Ba Cl']], [[1, 'Ba SO₄'], [2, 'Na Cl']], true]],
    com: [['CH₄ + 2O₂ → CO₂ + 2H₂O', [[1, 'H C H H H'], [2, 'O O']], [[1, 'O C O'], [2, 'H O H']], true], ['2CH₄ + 3O₂ → 2CO + 4H₂O', [[2, 'H C H H H'], [3, 'O O']], [[2, 'C O'], [4, 'H O H']], true]],
  };
  const AC = { H: '#f1f5f9', O: '#e5484d', C: '#3f3f46', N: '#3b82f6', Cl: '#30a46c', Na: '#a855f7', Fe: '#b45309', Cu: '#c2410c', 'SO₄': '#eab308', Zn: '#94a3b8', Mg: '#d4d4d8', Ca: '#f0abfc', Ag: '#cbd5e1', 'NO₃': '#60a5fa', Ba: '#14b8a6', Al: '#a1a1aa' };
  const BAL = [ // species: [formula, {el:count}], side index (0 left, 1 right), answer
    [[['H₂', { H: 2 }], ['O₂', { O: 2 }]], [['H₂O', { H: 2, O: 1 }]], [2, 1, 2]],
    [[['Na', { Na: 1 }], ['Cl₂', { Cl: 2 }]], [['NaCl', { Na: 1, Cl: 1 }]], [2, 1, 2]],
    [[['Mg', { Mg: 1 }], ['O₂', { O: 2 }]], [['MgO', { Mg: 1, O: 1 }]], [2, 1, 2]],
    [[['N₂', { N: 2 }], ['H₂', { H: 2 }]], [['NH₃', { N: 1, H: 3 }]], [1, 3, 2]],
    [[['CH₄', { C: 1, H: 4 }], ['O₂', { O: 2 }]], [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], [1, 2, 1, 2]],
    [[['Zn', { Zn: 1 }], ['HCl', { H: 1, Cl: 1 }]], [['ZnCl₂', { Zn: 1, Cl: 2 }], ['H₂', { H: 2 }]], [1, 2, 1, 1]],
    [[['Al', { Al: 1 }], ['O₂', { O: 2 }]], [['Al₂O₃', { Al: 2, O: 3 }]], [4, 3, 2]],
  ];
  const SERIES = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Ni', 'Sn', 'Pb', 'H', 'Cu', 'Ag', 'Au'];
  const METALS = ['Mg', 'Zn', 'Fe', 'Cu', 'Ag'];
  const MNAME = { Mg: { en: 'magnesium', af: 'magnesium' }, Zn: { en: 'zinc', af: 'sink' }, Fe: { en: 'iron', af: 'yster' }, Cu: { en: 'copper', af: 'koper' }, Ag: { en: 'silver', af: 'silwer' } };
  const SALT = { Mg: 'MgSO₄', Zn: 'ZnSO₄', Fe: 'FeSO₄', Cu: 'CuSO₄', Ag: 'AgNO₃' };
  const SOLC = { Cu: 'rgba(37,99,235,0.55)', Fe: 'rgba(132,204,22,0.32)' };
  const STRIP = { Mg: '#d4d4d8', Zn: '#94a3b8', Fe: '#57534e', Cu: '#c2410c', Ag: '#e2e8f0' };
  const S = { view: 't', ty: 'syn', ex: 0, t: 0, run: 0, b: 0, co: [1, 1, 1], m: 'Fe', s: 'Cu', g: 1 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 340 : Math.max(320, Math.min(400, Math.round(w * 0.45))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.type, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.pat], ['b', T.eqn], ['c', T.energy], ['d', T.atoms]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const setRows = (labs) => labs.forEach((l, i) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); });

  const cv = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv, { options: [['t', T.vT], ['b', T.vB], ['a', T.vA]], value: S.view, onChange: (v) => { S.view = v; show(); } });
  const cT = MLX.card(ui.side, null);
  const segT = MLX.seg(cT, { label: T.type, options: Object.keys(TYPES).map(k => [k, TYPES[k][0]]), value: S.ty, onChange: (v) => { S.ty = v; S.ex = 0; S.t = 0; S.run = 0; exWrapBuild(); update(); } });
  const exWrap = MLX.h('div'); cT.appendChild(exWrap); let segEx;
  function exWrapBuild() { exWrap.innerHTML = ''; segEx = MLX.seg(exWrap, { label: T.ex, options: RX[S.ty].map((r, i) => [i, r[0]]), value: S.ex, onChange: (v) => { S.ex = v; S.t = 0; S.run = 0; update(); } }); }
  exWrapBuild();
  const bT = MLX.h('div', { class: 'mlx-btns' }); cT.appendChild(bT);
  MLX.button(bT, T.play, () => { S.t = 0; S.run = 1; }, 'primary');
  MLX.button(bT, T.back, () => { S.t = 0; S.run = 0; update(); });
  const cB = MLX.card(ui.side, null);
  const segB = MLX.seg(cB, { label: T.eqPick, options: BAL.map((e, i) => [i, e[0].map(x => x[0]).join(' + ') + ' → ' + e[1].map(x => x[0]).join(' + ')]), value: S.b, onChange: (v) => { S.b = v; S.co = BAL[v][2].map(() => 1); buildSteppers(); update(); } });
  const stepWrap = MLX.h('div'); cB.appendChild(stepWrap);
  function buildSteppers() {
    stepWrap.innerHTML = '';
    const sp = BAL[S.b][0].concat(BAL[S.b][1]);
    sp.forEach((x, i) => {
      const row = MLX.h('div', { class: 'mlx-btns', style: 'align-items:center;margin:4px 0' }); stepWrap.appendChild(row);
      MLX.button(row, '−', () => { S.co[i] = Math.max(1, S.co[i] - 1); update(); });
      const lab = MLX.h('span'); lab.style.cssText = 'min-width:90px;text-align:center;font-weight:700;font-size:16px'; lab.dataset.i = i; row.appendChild(lab);
      MLX.button(row, '+', () => { S.co[i] = Math.min(9, S.co[i] + 1); update(); });
    });
    const r = MLX.h('div', { class: 'mlx-btns' }); stepWrap.appendChild(r);
    MLX.button(r, T.reset, () => { S.co = BAL[S.b][2].map(() => 1); update(); });
  }
  buildSteppers();
  const cA = MLX.card(ui.side, null);
  const segM = MLX.seg(cA, { label: T.metal, options: METALS.map(m => [m, m]), value: S.m, onChange: (v) => { S.m = v; S.g = 0; update(); } });
  const segS = MLX.seg(cA, { label: T.sol, options: METALS.map(m => [m, SALT[m]]), value: S.s, onChange: (v) => { S.s = v; S.g = 0; update(); } });

  function show() { cT.style.display = S.view === 't' ? '' : 'none'; cB.style.display = S.view === 'b' ? '' : 'none'; cA.style.display = S.view === 'a' ? '' : 'none'; update(); }
  const expand = (side) => side.flatMap(([n, a]) => Array.from({ length: n }, () => a.split(' ')));
  const tally = (mols) => { const t = {}; mols.flat().forEach(a => { t[a] = (t[a] || 0) + 1; }); return t; };
  const sumSide = (sp, co, off) => { const t = {}; sp.forEach(([f, el], i) => Object.keys(el).forEach(k => { t[k] = (t[k] || 0) + el[k] * co[off + i]; })); return t; };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const reacts = () => S.m !== S.s && SERIES.indexOf(S.m) < SERIES.indexOf(S.s);
  function dispEq() {
    const M = S.m, X = S.s;
    if (X === 'Ag') return M + ' + 2AgNO₃ → ' + M + '(NO₃)₂ + 2Ag';
    return M + ' + ' + SALT[X] + ' → ' + M + 'SO₄ + ' + X;
  }

  function update() {
    let cap;
    if (S.view === 't') {
      const r = RX[S.ty][S.ex], tl = tally(expand(r[1])), tr = tally(expand(r[2]));
      head.textContent = L(T.type); prim.set(L(TYPES[S.ty][0])); unitEl.textContent = '';
      setRows([T.pat, T.eqn, T.energy, T.atoms]);
      ro.set('a', L(TYPES[S.ty][1])); ro.set('b', r[0]); ro.set('c', L(r[3] ? T.exo : T.endo));
      ro.set('d', Object.keys(tl).map(k => k + ' ' + tl[k] + '→' + (tr[k] || 0)).join(', ') + (Object.keys(tl).every(k => tl[k] === tr[k]) ? ' ✓' : ''));
      cap = T.capT;
    } else if (S.view === 'b') {
      const e = BAL[S.b], l = sumSide(e[0], S.co, 0), r = sumSide(e[1], S.co, e[0].length), els = Object.keys(l);
      const ok = els.every(k => l[k] === r[k]), g = S.co.reduce(gcd);
      head.textContent = L(T.bal); prim.set(L(ok ? (g > 1 ? T.small : T.yes) : T.no)); unitEl.textContent = '';
      setRows([T.eqn, T.atoms, null, null]);
      const sp = e[0].concat(e[1]), fmt = (i) => (S.co[i] > 1 ? S.co[i] : '') + sp[i][0];
      ro.set('a', e[0].map((_, i) => fmt(i)).join(' + ') + ' → ' + e[1].map((_, i) => fmt(e[0].length + i)).join(' + '));
      ro.set('b', els.map(k => k + ' ' + l[k] + '/' + r[k]).join(', '));
      stepWrap.querySelectorAll('span[data-i]').forEach(s => { const i = +s.dataset.i; s.textContent = S.co[i] + ' ' + sp[i][0]; });
      cap = T.capB;
    } else {
      const yes = reacts();
      head.textContent = L(T.happens); prim.set(L(S.m === S.s ? { en: 'No change', af: 'Geen verandering' } : yes ? T.yes : { en: 'No', af: 'Nee' })); unitEl.textContent = '';
      setRows([T.why, yes ? T.eqn : null, yes ? T.obs : null, null]);
      ro.set('a', S.m === S.s ? L({ en: 'same metal', af: 'dieselfde metaal' }) : S.m + ' ' + L(yes ? T.more : T.less) + ' ' + L({ en: 'than', af: 'as' }) + ' ' + S.s);
      if (yes) { ro.set('b', dispEq()); ro.set('c', L(obsText())); }
      cap = T.capA;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }
  function obsText() {
    const X = S.s, M = S.m;
    const coat = X === 'Cu' ? { en: 'a red-brown layer of copper on the ' + L(MNAME[M]), af: '’n rooibruin laag koper op die ' + L(MNAME[M]) } : X === 'Ag' ? { en: 'grey crystals of silver growing on the ' + L(MNAME[M]), af: 'grys kristalle silwer wat op die ' + L(MNAME[M]) + ' groei' } : { en: 'a dark grey coating of ' + L(MNAME[X]) + ' on the ' + L(MNAME[M]), af: '’n donkergrys laag ' + L(MNAME[X]) + ' op die ' + L(MNAME[M]) };
    const col = X === 'Cu' ? (M === 'Fe' ? { en: '; the blue colour fades to pale green', af: '; die blou kleur verbleik na liggroen' } : { en: '; the blue colour fades', af: '; die blou kleur verbleik' }) : M === 'Cu' ? { en: '; the solution turns blue', af: '; die oplossing word blou' } : X === 'Fe' ? { en: '; the pale green colour fades', af: '; die liggroen kleur verbleik' } : '';
    return { en: L({ en: coat.en, af: coat.en }) + (col ? col.en : ''), af: coat.af + (col ? col.af : '') };
  }

  MLX.loop(ui.cv.el, (dt) => {
    if (S.view === 't' && S.run) { S.t = Math.min(1, S.t + dt / 2); if (S.t >= 1) S.run = 0; ui.cv.draw(); }
    if (S.view === 'a' && S.g < 1) { S.g = Math.min(1, S.g + dt / 2.5); ui.cv.draw(); }
  }).start();
  MLX.onTheme(() => update());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 't') drawT(W, H); else if (S.view === 'b') drawB(W, H); else drawA(W, H);
  }
  const rad = (a) => a.length > 2 ? 14 : 11;
  function atom(a, x, y) {
    const r = rad(a); ctx.fillStyle = AC[a] || '#888'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c.light ? 'rgba(15,23,42,0.5)' : 'rgba(0,0,0,0.45)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, a, x, y + 4, { size: a.length > 2 ? 9 : 10, weight: 700, align: 'center', color: ['H', 'Mg', 'Ag', 'SO₄', 'Ca'].includes(a) ? '#111' : '#fff' });
  }
  // lay out molecules in a box; returns per-atom positions in order
  function layout(mols, x0, x1, y0, y1) {
    const n = mols.length, cols = Math.min(n, Math.max(1, Math.floor((x1 - x0) / 76))), rows = Math.ceil(n / cols), out = [];
    mols.forEach((m, i) => {
      const cx = x0 + (x1 - x0) * ((i % cols) + 0.5) / cols, cy = y0 + (y1 - y0) * (Math.floor(i / cols) + 0.5) / rows;
      if (m.length === 5 && m[1] === 'C') { out.push({ a: m[0], x: cx, y: cy - 17 }); out.push({ a: 'C', x: cx, y: cy }); out.push({ a: m[2], x: cx + 17, y: cy }); out.push({ a: m[3], x: cx, y: cy + 17 }); out.push({ a: m[4], x: cx - 17, y: cy }); return; }
      let w = 0; m.forEach((a, j) => { w += j ? rad(m[j - 1]) + rad(a) - 6 : 0; });
      let x = cx - w / 2; m.forEach((a, j) => { if (j) x += rad(m[j - 1]) + rad(a) - 6; out.push({ a, x, y: cy }); });
    });
    return out;
  }
  function drawT(W, H) {
    const r = RX[S.ty][S.ex], L0 = expand(r[1]), R0 = expand(r[2]), small = W < 640;
    const top = 40, bot = H - 50;
    const A = small ? layout(L0, 10, W - 10, top, (top + bot) / 2 - 10) : layout(L0, 10, W / 2 - 30, top, bot);
    const B = small ? layout(R0, 10, W - 10, (top + bot) / 2 + 10, bot) : layout(R0, W / 2 + 30, W - 10, top, bot);
    // match atoms by element, k-th to k-th
    const used = {}, pairs = A.map(p => { const list = B.filter(q => q.a === p.a); const k = used[p.a] = (used[p.a] || 0) + 1; return [p, list[k - 1] || p]; });
    text(ctx, T.reac, small ? W / 2 : W / 4, 22, { size: 12, weight: 700, align: 'center', color: c.text2 });
    if (!small || S.t > 0.85 || S.t === 0) text(ctx, T.prod, small ? W / 2 : W * 0.75, small ? (top + bot) / 2 + 6 : 22, { size: 12, weight: 700, align: 'center', color: c.text2 });
    if (!small) text(ctx, '→', W / 2, H / 2, { size: 28, weight: 700, align: 'center', color: c.text3 });
    else text(ctx, '↓', W - 22, (top + bot) / 2 + 4, { size: 22, weight: 700, align: 'center', color: c.text3 });
    // ghost of the products, then the moving atoms
    ctx.globalAlpha = S.t > 0 ? 0 : 0.18; B.forEach(q => atom(q.a, q.x, q.y)); ctx.globalAlpha = 1;
    const e = S.t < 0.5 ? 2 * S.t * S.t : 1 - Math.pow(-2 * S.t + 2, 2) / 2, lift = Math.sin(Math.PI * S.t) * 18;
    pairs.forEach(([p, q], i) => atom(p.a, p.x + (q.x - p.x) * e, p.y + (q.y - p.y) * e - lift * ((i % 3) - 1)));
    text(ctx, r[0], W / 2, H - 16, { size: small ? 14 : 17, weight: 700, align: 'center', color: c.ink });
  }
  function drawB(W, H) {
    const e = BAL[S.b], sp = e[0].concat(e[1]), nL = e[0].length, l = sumSide(e[0], S.co, 0), r = sumSide(e[1], S.co, nL), els = Object.keys(l), small = W < 640;
    // equation along the top
    const parts = []; sp.forEach((x, i) => { if (i === nL) parts.push('→'); else if (i) parts.push('+'); parts.push((S.co[i] > 1 ? S.co[i] : '') + x[0]); });
    text(ctx, parts.join(' '), W / 2, 30, { size: small ? 18 : 22, weight: 800, align: 'center', color: c.ink });
    // atom counts as rows of dots per element
    const rowH = Math.min(46, (H - 70) / els.length), xm = W / 2, dot = small ? 5 : 6, maxN = Math.max(...els.map(k => Math.max(l[k], r[k]))), gap = Math.min(dot * 2 + 3, (W / 2 - 54) / Math.max(1, maxN));
    els.forEach((k, j) => {
      const y = 64 + j * rowH + rowH / 2, ok = l[k] === r[k];
      text(ctx, k, xm, y + 4, { size: 13, weight: 800, align: 'center', color: ok ? (c.light ? '#1f8a3e' : '#4acf6b') : '#e5484d' });
      for (let i = 0; i < l[k]; i++) { ctx.fillStyle = AC[k]; ctx.beginPath(); ctx.arc(xm - 26 - i * gap, y, dot, 0, Math.PI * 2); ctx.fill(); }
      for (let i = 0; i < r[k]; i++) { ctx.fillStyle = AC[k]; ctx.beginPath(); ctx.arc(xm + 26 + i * gap, y, dot, 0, Math.PI * 2); ctx.fill(); }
      text(ctx, String(l[k]), 12, y + 4, { size: 12, mono: true, color: c.text2 }); text(ctx, String(r[k]), W - 12, y + 4, { size: 12, mono: true, align: 'right', color: c.text2 });
    });
    text(ctx, { en: 'left side', af: 'linkerkant' }, W * 0.25, H - 8, { size: 11, align: 'center', color: c.text3 }); text(ctx, { en: 'right side', af: 'regterkant' }, W * 0.75, H - 8, { size: 11, align: 'center', color: c.text3 });
  }
  function drawA(W, H) {
    const small = W < 640, yes = reacts(), g = yes ? S.g : 0;
    // series bar
    const x0 = 10, x1 = W - 10, cw = (x1 - x0) / SERIES.length, sy = 16;
    SERIES.forEach((m, i) => {
      const on = m === S.m || m === S.s; ctx.fillStyle = on ? (m === S.m ? c.accent : c.warn) : (c.light ? '#e2e8f0' : '#1f2630'); MLX.roundRect(ctx, x0 + i * cw + 1, sy, cw - 2, 24, 5); ctx.fill();
      text(ctx, m, x0 + (i + 0.5) * cw, sy + 16, { size: small ? 9 : 12, weight: 700, align: 'center', color: on ? (c.light ? '#fff' : '#0b0f14') : c.text2 });
    });
    text(ctx, '← ' + L(T.more), x0, sy + 40, { size: 11, color: c.text3 }); text(ctx, L(T.less) + ' →', x1, sy + 40, { size: 11, align: 'right', color: c.text3 });
    // beaker with the metal strip
    const bw = small ? 120 : 160, bh = small ? 150 : 190, bx = W / 2 - bw / 2, by = H - bh - 22;
    const solBase = SOLC[S.s] || (c.light ? 'rgba(186,210,230,0.45)' : 'rgba(186,210,230,0.18)'), solNew = SOLC[S.m] || (c.light ? 'rgba(186,210,230,0.45)' : 'rgba(186,210,230,0.18)');
    ctx.fillStyle = solBase; ctx.globalAlpha = 1 - g; ctx.fillRect(bx + 2, by + bh * 0.3, bw - 4, bh * 0.7 - 2); ctx.globalAlpha = g; ctx.fillStyle = solNew; ctx.fillRect(bx + 2, by + bh * 0.3, bw - 4, bh * 0.7 - 2); ctx.globalAlpha = 1;
    ctx.strokeStyle = c.light ? '#475569' : '#cbd5e1'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx - 6, by); ctx.lineTo(bx, by + 4); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + 4); ctx.lineTo(bx + bw + 6, by); ctx.stroke();
    const sx = W / 2 - 9, st = by - 26, sb = by + bh - 16;
    ctx.fillStyle = STRIP[S.m]; ctx.fillRect(sx, st, 18, sb - st);
    if (g > 0) {
      const coat = S.s === 'Cu' ? '#9a3412' : S.s === 'Ag' ? '#9ca3af' : '#3f3f46', yTop = by + bh * 0.3;
      ctx.fillStyle = coat; for (let i = 0; i < 40 * g; i++) { const yy = yTop + ((i * 37) % 100) / 100 * (sb - yTop), side = i % 2 ? -1 : 1; ctx.beginPath(); ctx.arc(W / 2 + side * (9 + ((i * 13) % 5)), yy, 3 + (i % 3), 0, Math.PI * 2); ctx.fill(); }
    }
    text(ctx, S.m, W / 2, st - 6, { size: 13, weight: 800, align: 'center', color: c.ink });
    text(ctx, SALT[S.s] + ' (aq)', bx + bw + 10, by + bh * 0.6, { size: 12, weight: 700, color: c.text2 });
  }

  window.ReactionTypes = { S, update, reacts, dispEq, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); if (o.ty) { segT.set(o.ty); exWrapBuild(); } if ('b' in o) { segB.set(o.b); if (!o.co) S.co = BAL[o.b][2].map(() => 1); buildSteppers(); } if (o.m) segM.set(o.m); if (o.s) segS.set(o.s); show(); } };
  show();
});
