/* Gr9 Acids, bases and pH — three views.
 *  pH scale: everyday substances at the lesson's approximate pH, tested with universal indicator, litmus,
 *    phenolphthalein or methyl orange. Indicator colours use the usual ranges: litmus red below about 4.5, blue above
 *    about 8.3 (purple between); phenolphthalein colourless below 8.2, pink above 10; methyl orange red below 3.1,
 *    yellow above 4.4. Each pH step is a factor of 10 in the H⁺ concentration (compared with pure water at pH 7).
 *  Neutralise: 50 cm³ of acid (0,10 mol/dm³ of H⁺) in a beaker; base with 0,10 mol/dm³ of OH⁻ is added from a burette.
 *    Strong acid and strong base, so pH = −log(excess H⁺ ÷ total volume) before the end point, pH 7 at 50 cm³, and
 *    14 + log(excess OH⁻ ÷ volume) after it. (Sulfuric acid 0,050 mol/dm³ and calcium hydroxide 0,050 mol/dm³ each
 *    give 0,10 mol/dm³ of H⁺ or OH⁻.) The salt is named from the metal of the base and the acid's anion.
 *  Mystery solution: test an unknown with indicators, then decide acid, neutral or alkali.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'pH simulator: the pH scale with indicators, neutralisation of an acid by a base, and testing a mystery solution', af: 'pH-simulator: die pH-skaal met indikators, neutralisasie van ’n suur deur ’n basis, en die toets van ’n raaiseloplossing' },
    view: { en: 'View', af: 'Aansig' }, vS: { en: 'pH scale', af: 'pH-skaal' }, vN: { en: 'Neutralise', af: 'Neutraliseer' }, vM: { en: 'Mystery solution', af: 'Raaiseloplossing' },
    subst: { en: 'Substance', af: 'Stof' }, ind: { en: 'Indicator', af: 'Indikator' },
    uni: { en: 'Universal', af: 'Universeel' }, lit: { en: 'Litmus', af: 'Lakmoes' }, php: { en: 'Phenolphthalein', af: 'Fenolftaleïen' }, mo: { en: 'Methyl orange', af: 'Metieloranje' },
    kind: { en: 'Acid, neutral or alkali', af: 'Suur, neutraal of alkali' }, acid: { en: 'Acid', af: 'Suur' }, neu: { en: 'Neutral', af: 'Neutraal' }, alk: { en: 'Alkali', af: 'Alkali' },
    colour: { en: 'Indicator colour', af: 'Indikatorkleur' }, vsW: { en: 'H⁺ compared with pure water', af: 'H⁺ vergeleke met suiwer water' },
    times: { en: 'times more', af: 'keer meer' }, less: { en: 'times less', af: 'keer minder' }, same: { en: 'the same', af: 'dieselfde' },
    pair: { en: 'Acid and base', af: 'Suur en basis' }, vol: { en: 'Base added from the burette', af: 'Basis bygevoeg uit die buret' },
    salt: { en: 'Salt formed', af: 'Sout gevorm' }, eq: { en: 'Equation', af: 'Vergelyking' }, stage: { en: 'In the beaker', af: 'In die beker' },
    exA: { en: 'acid left over', af: 'suur oor' }, exB: { en: 'base left over', af: 'basis oor' }, endp: { en: 'exactly neutralised', af: 'presies geneutraliseer' },
    test: { en: 'Test with', af: 'Toets met' }, answer: { en: 'Your answer', af: 'Jou antwoord' }, next: { en: 'Next solution', af: 'Volgende oplossing' },
    results: { en: 'Results', af: 'Resultate' }, score: { en: 'Score', af: 'Punte' }, solution: { en: 'Solution', af: 'Oplossing' },
    right: { en: 'Correct!', af: 'Reg!' }, wrong: { en: 'Not quite.', af: 'Nie heeltemal nie.' }, itWas: { en: 'It was', af: 'Dit was' },
    capS: { en: 'Below 7 is acidic, 7 is neutral and above 7 is alkaline. Each step on the scale means ten times more (or fewer) hydrogen ions, so lemon juice (pH 2) has about 100 000 times more H⁺ than pure water.', af: 'Onder 7 is suur, 7 is neutraal en bo 7 is alkalies. Elke stap op die skaal beteken tien keer meer (of minder) waterstofione, dus het suurlemoensap (pH 2) sowat 100 000 keer meer H⁺ as suiwer water.' },
    capN: { en: 'Acid + base → salt + water. The H⁺ ions of the acid and the OH⁻ ions of the base join to form water. Notice how suddenly the pH jumps near the end point.', af: 'Suur + basis → sout + water. Die H⁺-ione van die suur en die OH⁻-ione van die basis verbind om water te vorm. Let op hoe skielik die pH naby die eindpunt spring.' },
    capM: { en: 'Litmus tells you only acid or alkali; phenolphthalein turns pink only in alkalis; universal indicator gives an estimate of the pH itself.', af: 'Lakmoes sê net suur of alkali; fenolftaleïen word net in alkalieë pienk; universele indikator gee ’n skatting van die pH self.' },
  };
  const SUB = [
    [{ en: 'Battery acid', af: 'Batterysuur' }, 0.5], [{ en: 'Stomach acid', af: 'Maagsuur' }, 1.5], [{ en: 'Lemon juice', af: 'Suurlemoensap' }, 2.4], [{ en: 'Vinegar', af: 'Asyn' }, 2.9],
    [{ en: 'Coffee', af: 'Koffie' }, 5], [{ en: 'Rainwater', af: 'Reënwater' }, 5.6], [{ en: 'Pure water', af: 'Suiwer water' }, 7], [{ en: 'Blood', af: 'Bloed' }, 7.4],
    [{ en: 'Seawater', af: 'Seewater' }, 8], [{ en: 'Baking soda solution', af: 'Koeksoda-oplossing' }, 8.7], [{ en: 'Milk of magnesia', af: 'Magnesiamelk' }, 10.5],
    [{ en: 'Ammonia solution', af: 'Ammoniakoplossing' }, 11.5], [{ en: 'Bleach', af: 'Bleikmiddel' }, 12.5], [{ en: 'Sodium hydroxide', af: 'Natriumhidroksied' }, 13.5],
  ];
  const PAIRS = [
    ['HCl', 'NaOH', 'NaCl', { en: 'sodium chloride', af: 'natriumchloried' }, 'HCl + NaOH → NaCl + H₂O'],
    ['HCl', 'KOH', 'KCl', { en: 'potassium chloride', af: 'kaliumchloried' }, 'HCl + KOH → KCl + H₂O'],
    ['HNO₃', 'NaOH', 'NaNO₃', { en: 'sodium nitrate', af: 'natriumnitraat' }, 'HNO₃ + NaOH → NaNO₃ + H₂O'],
    ['H₂SO₄', 'NaOH', 'Na₂SO₄', { en: 'sodium sulfate', af: 'natriumsulfaat' }, 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O'],
    ['HCl', 'Ca(OH)₂', 'CaCl₂', { en: 'calcium chloride', af: 'kalsiumchloried' }, '2HCl + Ca(OH)₂ → CaCl₂ + 2H₂O'],
  ];
  const UNI = ['#d7263d', '#e8453c', '#f26b38', '#f7943a', '#f9b93e', '#f4d03f', '#c8d84a', '#58b947', '#2e9e6b', '#2a8a9c', '#2f6fb3', '#3b4fa8', '#4b3b99', '#5b2c8a', '#6a1f7a'];
  const hex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mixC = (a, b, t) => { const A = hex(a), B = hex(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; };
  const ramp = (pH, lo, hi, a, b) => pH <= lo ? a : pH >= hi ? b : mixC(a, b, (pH - lo) / (hi - lo));
  const COLW = { red: { en: 'red', af: 'rooi' }, orange: { en: 'orange', af: 'oranje' }, yellow: { en: 'yellow', af: 'geel' }, green: { en: 'green', af: 'groen' }, blue: { en: 'blue', af: 'blou' }, purple: { en: 'purple', af: 'pers' }, violet: { en: 'violet', af: 'violet' }, none: { en: 'colourless', af: 'kleurloos' }, pink: { en: 'pink', af: 'pienk' }, lpink: { en: 'pale pink', af: 'ligpienk' } };
  function indColour(ind, pH) {
    if (ind === 'uni') { const i = Math.max(0, Math.min(13.999, pH)), k = Math.floor(i); return [mixC(UNI[k], UNI[k + 1], i - k), pH < 2.5 ? 'red' : pH < 4 ? 'orange' : pH < 6.5 ? 'yellow' : pH < 7.5 ? 'green' : pH < 11 ? 'blue' : 'violet']; }
    if (ind === 'lit') return [pH < 4.5 ? '#d43a4a' : pH > 8.3 ? '#3557c9' : mixC('#d43a4a', '#3557c9', (pH - 4.5) / 3.8), pH < 5.5 ? 'red' : pH > 7.5 ? 'blue' : 'purple'];
    if (ind === 'php') return [pH < 8.2 ? 'rgba(220,235,245,0.35)' : ramp(pH, 8.2, 10, '#f5c6dc', '#d6187a'), pH < 8.2 ? 'none' : pH < 9.3 ? 'lpink' : 'pink'];
    return [ramp(pH, 3.1, 4.4, '#d8322f', '#f2c12e'), pH < 3.1 ? 'red' : pH < 4.4 ? 'orange' : 'yellow'];
  }
  const kindOf = (pH) => pH < 6.8 ? 'acid' : pH > 7.2 ? 'alk' : 'neu';
  const S = { view: 's', sub: 3, ind: 'uni', pair: 0, V: 20, m: 0, tests: [], ans: null, ok: 0, n: 0 };
  const newMystery = () => { let k; do { k = Math.floor(Math.random() * SUB.length); } while (k === S.m && SUB.length > 1); S.m = k; S.tests = []; S.ans = null; S.q = (S.q || 0) + 1; };
  newMystery();
  function pHof(V) { const nH = 0.005, nOH = 0.1 * V / 1000, vt = (50 + V) / 1000; if (Math.abs(nH - nOH) < 1e-9) return 7; return nH > nOH ? -Math.log10((nH - nOH) / vt) : 14 + Math.log10((nOH - nH) / vt); }

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 340 : Math.max(330, Math.min(410, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: 'pH', unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.kind], ['b', T.colour], ['c', T.vsW]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const setRows = (labs) => labs.forEach((l, i) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); });

  const cv = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv, { options: [['s', T.vS], ['n', T.vN], ['m', T.vM]], value: S.view, onChange: (v) => { S.view = v; show(); } });
  const cI = MLX.card(ui.side, null);
  const segI = MLX.seg(cI, { label: T.ind, options: [['uni', T.uni], ['lit', T.lit], ['php', T.php], ['mo', T.mo]], value: S.ind, onChange: (v) => { S.ind = v; update(); } });
  const cS = MLX.card(ui.side, null);
  const slS = MLX.slider(cS, { label: T.subst, min: 0, max: SUB.length - 1, step: 1, value: S.sub, fmt: (v) => L(SUB[v][0]), onInput: (v) => { S.sub = v; update(); } });
  const cN = MLX.card(ui.side, null);
  const segP = MLX.seg(cN, { label: T.pair, options: PAIRS.map((p, i) => [i, p[0] + ' + ' + p[1]]), value: S.pair, onChange: (v) => { S.pair = v; update(); } });
  const slV = MLX.slider(cN, { label: T.vol, min: 0, max: 100, step: 0.5, value: S.V, fmt: (v) => num(v, 1) + ' cm³', onInput: (v) => { S.V = v; update(); } });
  const cM = MLX.card(ui.side, null);
  const bM = MLX.h('div', { class: 'mlx-btns', style: 'flex-wrap:wrap' }); cM.appendChild(bM);
  [['uni', T.uni], ['lit', T.lit], ['php', T.php], ['mo', T.mo]].forEach(([k, lab]) => MLX.button(bM, lab, () => { if (!S.tests.includes(k)) S.tests.push(k); S.ind = k; update(); }));
  const mMsg = MLX.h('p', { 'aria-live': 'polite' }); mMsg.style.cssText = 'margin:10px 0 8px;font-size:14px;line-height:1.45'; cM.appendChild(mMsg);
  const bA = MLX.h('div', { class: 'mlx-btns' }); cM.appendChild(bA);
  const ansBtns = [['acid', T.acid], ['neu', T.neu], ['alk', T.alk]].map(([k, lab]) => MLX.button(bA, lab, () => { if (S.ans) return; S.ans = k; S.n++; if (k === kindOf(SUB[S.m][1])) S.ok++; update(); }));
  const bA2 = MLX.h('div', { class: 'mlx-btns' }); cM.appendChild(bA2);
  MLX.button(bA2, T.next, () => { newMystery(); update(); }, 'primary');

  function show() {
    cI.style.display = S.view === 'm' ? 'none' : ''; cS.style.display = S.view === 's' ? '' : 'none'; cN.style.display = S.view === 'n' ? '' : 'none'; cM.style.display = S.view === 'm' ? '' : 'none';
    update();
  }
  const kindLab = (pH) => L({ acid: T.acid, neu: T.neu, alk: T.alk }[kindOf(pH)]);
  function vsWater(pH) { const d = Math.round((7 - pH) * 10) / 10; if (Math.abs(d) < 0.05) return L(T.same); const f = Math.pow(10, Math.abs(d)); return MLX.big(f >= 100 ? Math.round(f / 10 ** (Math.floor(Math.log10(f)) - 1)) * 10 ** (Math.floor(Math.log10(f)) - 1) : Math.round(f)) + ' ' + L(d > 0 ? T.times : T.less); }

  function update() {
    let cap;
    if (S.view === 's') {
      const pH = SUB[S.sub][1];
      head.textContent = 'pH · ' + L(SUB[S.sub][0]); prim.set(num(pH, 1)); unitEl.textContent = '';
      setRows([T.kind, T.colour, T.vsW]); ro.set('a', kindLab(pH)); ro.set('b', L(COLW[indColour(S.ind, pH)[1]])); ro.set('c', vsWater(pH));
      cap = T.capS;
    } else if (S.view === 'n') {
      const pH = pHof(S.V), p = PAIRS[S.pair];
      head.textContent = 'pH'; prim.set(num(pH, 1)); unitEl.textContent = '';
      setRows([T.stage, T.salt, T.eq]);
      ro.set('a', L(Math.abs(S.V - 50) < 0.01 ? T.endp : S.V < 50 ? T.exA : T.exB)); ro.set('b', p[2] + ' (' + L(p[3]) + ')'); ro.set('c', p[4]);
      cap = T.capN;
    } else {
      const pH = SUB[S.m][1];
      head.textContent = L(T.score); prim.set(S.ok + '/' + S.n); unitEl.textContent = '';
      setRows([null, null, null]);
      if (S.ans) { const ok = S.ans === kindOf(pH); mMsg.textContent = L(ok ? T.right : T.wrong) + ' ' + L(T.itWas) + ' ' + L(SUB[S.m][0]).toLowerCase() + ', pH ' + num(pH, 1) + ' (' + kindLab(pH).toLowerCase() + ').'; mMsg.style.color = ok ? (MLX.colors().light ? '#1f8a3e' : '#4acf6b') : (MLX.colors().light ? '#a86a00' : '#f5b23d'); }
      else { mMsg.textContent = S.tests.length ? L({ en: 'Is it an acid, neutral or an alkali?', af: 'Is dit ’n suur, neutraal of ’n alkali?' }) : L({ en: 'Test the solution with one or more indicators.', af: 'Toets die oplossing met een of meer indikators.' }); mMsg.style.color = ''; }
      ansBtns.forEach(b => { b.disabled = !!S.ans || !S.tests.length; });
      cap = T.capM;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }
  MLX.onTheme(() => update());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 's') drawScale(W, H); else if (S.view === 'n') drawNeut(W, H); else drawMyst(W, H);
  }
  function beaker(x, y, w, h, fill, frac) {
    const lh = h * frac, r = Math.min(9, w * 0.1), ly = y + h - lh;
    ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(x + 2, ly); ctx.lineTo(x + 2, y + h - r); ctx.quadraticCurveTo(x + 2, y + h - 2, x + 2 + r, y + h - 2); ctx.lineTo(x + w - 2 - r, y + h - 2); ctx.quadraticCurveTo(x + w - 2, y + h - 2, x + w - 2, y + h - r); ctx.lineTo(x + w - 2, ly); ctx.closePath(); ctx.fill();
    MLX.art.surface(ctx, x + 2, x + w - 2, ly, fill);
    ctx.strokeStyle = c.light ? '#475569' : '#cbd5e1'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.quadraticCurveTo(x, y, x, y + 6); ctx.lineTo(x, y + h - r); ctx.quadraticCurveTo(x, y + h, x + r, y + h); ctx.lineTo(x + w - r, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - r); ctx.lineTo(x + w, y + 6); ctx.quadraticCurveTo(x + w, y, x + w + 6, y); ctx.stroke();
    ctx.lineWidth = 1.2; ctx.beginPath(); for (let k = 1; k < 6; k++) { const my = y + h - k * h * 0.15; ctx.moveTo(x + w - 3, my); ctx.lineTo(x + w - (k % 2 ? 11 : 17), my); } ctx.stroke();
    MLX.art.shine(ctx, x + w * 0.13, y + 16, x + w * 0.13, y + h - 16, Math.max(2.5, w * 0.035));
  }
  function scaleBar(x0, x1, y, pH, label) {
    const bw = (x1 - x0) / 15;
    for (let i = 0; i <= 14; i++) { ctx.fillStyle = UNI[i]; ctx.fillRect(x0 + i * bw, y, bw, 16); text(ctx, String(i), x0 + (i + 0.5) * bw, y + 30, { size: 10, mono: true, align: 'center', color: c.text3 }); }
    if (pH != null) { const x = x0 + (pH + 0.5) * bw; ctx.fillStyle = c.ink; ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.lineTo(x - 6, y - 12); ctx.lineTo(x + 6, y - 12); ctx.closePath(); ctx.fill(); if (label) text(ctx, label, Math.max(40, Math.min(x1 - 40, x)), y - 16, { size: 11, weight: 700, align: 'center', color: c.ink }); }
    text(ctx, T.acid, x0, y + 44, { size: 11, color: c.text2 }); text(ctx, T.neu, (x0 + x1) / 2, y + 44, { size: 11, align: 'center', color: c.text2 }); text(ctx, T.alk, x1, y + 44, { size: 11, align: 'right', color: c.text2 });
  }
  function meter(x, y, pH) {
    ctx.fillStyle = c.light ? '#1e293b' : '#0b0f14'; MLX.roundRect(ctx, x, y, 74, 40, 8); ctx.fill();
    text(ctx, 'pH ' + num(pH, 1), x + 37, y + 26, { size: 15, weight: 700, mono: true, align: 'center', color: '#4ade80' });
  }

  function drawScale(W, H) {
    const pH = SUB[S.sub][1], small = W < 640, bw = small ? 90 : 130, bh = small ? 110 : 150, bx = W / 2 - bw / 2, by = 30;
    beaker(bx, by, bw, bh, indColour(S.ind, pH)[0], 0.7);
    ctx.strokeStyle = c.text2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + bw * 0.72, by - 18); ctx.lineTo(bx + bw * 0.72, by + bh - 14); ctx.stroke();
    meter(bx + bw + 14, by - 4, pH);
    text(ctx, SUB[S.sub][0], W / 2, by + bh + 22, { size: 13, weight: 700, align: 'center', color: c.ink });
    scaleBar(16, W - 16, H - 66, pH, null);
  }

  function drawNeut(W, H) {
    const small = W < 640, pH = pHof(S.V);
    const bw = small ? 70 : 110, bh = small ? 90 : 120, bx = small ? 22 : 40, by = H - bh - 40;
    // burette
    const ux = bx + bw / 2, top = 10, bot = by - 18;
    ctx.strokeStyle = c.light ? '#475569' : '#cbd5e1'; ctx.lineWidth = 2; ctx.strokeRect(ux - 7, top, 14, bot - top - 12);
    const lev = (bot - top - 12) * (1 - S.V / 100);
    ctx.fillStyle = c.light ? 'rgba(148,163,184,0.5)' : 'rgba(203,213,225,0.35)'; ctx.fillRect(ux - 5, top + (bot - top - 12) - lev, 10, lev);
    ctx.beginPath(); ctx.moveTo(ux - 3, bot - 12); ctx.lineTo(ux - 1, bot); ctx.lineTo(ux + 1, bot); ctx.lineTo(ux + 3, bot - 12); ctx.stroke();
    text(ctx, PAIRS[S.pair][1], ux + 12, top + 14, { size: 11, weight: 700, color: c.text2 });
    beaker(bx, by, bw, bh, indColour(S.ind, pH)[0], 0.35 + 0.4 * S.V / 100);
    text(ctx, PAIRS[S.pair][0] + ' + ' + L(T.ind).toLowerCase(), bx + bw / 2, by + bh + 18, { size: 11, align: 'center', color: c.text2 });
    // graph
    const gx = bx + bw + (small ? 22 : 50);
    const ax = MLX.axes(ctx, { x0: gx, y0: 10, w: W - gx - 8, h: H - 16, xMin: 0, xMax: 100, yMin: 0, yMax: 14, xTitle: { en: 'Base added (cm³)', af: 'Basis bygevoeg (cm³)' }, yTitle: 'pH', xTicks: small ? 2 : 4, yTicks: 7 });
    const { X, Y, box } = ax;
    ctx.strokeStyle = c.lineHard; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(box.x0, Y(7)); ctx.lineTo(box.x1, Y(7)); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2.2; ctx.beginPath(); for (let v = 0; v <= 100; v += 0.25) { const x = X(v), y = Y(pHof(v)); v ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(X(S.V), Y(pH), 5, 0, Math.PI * 2); ctx.fill();
    text(ctx, { en: 'end point', af: 'eindpunt' }, X(50) + 6, Y(7) - 6, { size: 11, color: c.text3 });
  }

  function drawMyst(W, H) {
    const small = W < 640, pH = SUB[S.m][1], n = 4, tw = Math.min(70, (W - 40) / n), th = small ? 100 : 130, y = 40;
    text(ctx, L(T.solution) + ' ' + String.fromCharCode(64 + ((S.q - 1) % 26) + 1), W / 2, 22, { size: 14, weight: 700, align: 'center', color: c.ink });
    ['uni', 'lit', 'php', 'mo'].forEach((k, i) => {
      const x = W / 2 + (i - n / 2 + 0.5) * (tw + 10) - tw / 2 + 10, done = S.tests.includes(k);
      const fill = done ? indColour(k, pH)[0] : (c.light ? 'rgba(186,210,230,0.45)' : 'rgba(186,210,230,0.18)');
      ctx.fillStyle = fill; MLX.roundRect(ctx, x + 6, y + th * 0.35, tw - 12, th * 0.65, 10); ctx.fill();
      ctx.strokeStyle = c.light ? '#475569' : '#cbd5e1'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 6, y); ctx.lineTo(x + 6, y + th - 10); ctx.arcTo(x + 6, y + th, x + tw / 2, y + th, 10); ctx.arcTo(x + tw - 6, y + th, x + tw - 6, y + th - 10, 10); ctx.lineTo(x + tw - 6, y); ctx.stroke();
      const lab = L({ uni: T.uni, lit: T.lit, php: T.php, mo: T.mo }[k]);
      text(ctx, small ? lab.slice(0, 6) + (lab.length > 6 ? '.' : '') : lab, x + tw / 2, y + th + 18, { size: 11, align: 'center', color: done ? c.ink : c.text3 });
      if (done) text(ctx, COLW[indColour(k, pH)[1]], x + tw / 2, y + th + 34, { size: 11, weight: 700, align: 'center', color: c.text });
    });
    if (S.ans) scaleBar(16, W - 16, H - 50, pH, 'pH ' + num(pH, 1));
  }

  window.PHLab = { S, update, pHof, indColour, newMystery, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); if ('sub' in o) slS.set(o.sub); if (o.ind) segI.set(o.ind); if ('pair' in o) segP.set(o.pair); if ('V' in o) slV.set(o.V); show(); } };
  show();
});
