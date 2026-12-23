/* Gr10 Representing chemical change — balance an equation with particle pictures.
 *  Only the coefficients may change (never the subscripts). Each term is drawn as that many particles, and the
 *  atoms of each element are counted on both sides: the equation is balanced when every element has the same
 *  number of atoms on the left and the right (law of conservation of mass: atoms are rearranged, not made or
 *  destroyed). The final answer uses the smallest whole-number coefficients.
 *  Answers: 4Fe + 3O₂ → 2Fe₂O₃; H₂ + Cl₂ → 2HCl; N₂ + 3H₂ → 2NH₃; CH₄ + 2O₂ → CO₂ + 2H₂O;
 *  C₃H₈ + 5O₂ → 3CO₂ + 4H₂O; Mg + 2HCl → MgCl₂ + H₂; 2H₂O₂ → 2H₂O + O₂; 2Na + 2H₂O → 2NaOH + H₂;
 *  4Al + 3O₂ → 2Al₂O₃; CaCO₃ → CaO + CO₂ (balanced as written).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const sp = (f, atoms) => ({ f, atoms });
  const EQ = [
    { l: [sp('Fe', { Fe: 1 }), sp('O₂', { O: 2 })], r: [sp('Fe₂O₃', { Fe: 2, O: 3 })], ans: [4, 3, 2] },
    { l: [sp('H₂', { H: 2 }), sp('Cl₂', { Cl: 2 })], r: [sp('HCl', { H: 1, Cl: 1 })], ans: [1, 1, 2] },
    { l: [sp('N₂', { N: 2 }), sp('H₂', { H: 2 })], r: [sp('NH₃', { N: 1, H: 3 })], ans: [1, 3, 2] },
    { l: [sp('CH₄', { C: 1, H: 4 }), sp('O₂', { O: 2 })], r: [sp('CO₂', { C: 1, O: 2 }), sp('H₂O', { H: 2, O: 1 })], ans: [1, 2, 1, 2] },
    { l: [sp('C₃H₈', { C: 3, H: 8 }), sp('O₂', { O: 2 })], r: [sp('CO₂', { C: 1, O: 2 }), sp('H₂O', { H: 2, O: 1 })], ans: [1, 5, 3, 4] },
    { l: [sp('Mg', { Mg: 1 }), sp('HCl', { H: 1, Cl: 1 })], r: [sp('MgCl₂', { Mg: 1, Cl: 2 }), sp('H₂', { H: 2 })], ans: [1, 2, 1, 1] },
    { l: [sp('H₂O₂', { H: 2, O: 2 })], r: [sp('H₂O', { H: 2, O: 1 }), sp('O₂', { O: 2 })], ans: [2, 2, 1] },
    { l: [sp('Na', { Na: 1 }), sp('H₂O', { H: 2, O: 1 })], r: [sp('NaOH', { Na: 1, O: 1, H: 1 }), sp('H₂', { H: 2 })], ans: [2, 2, 2, 1] },
    { l: [sp('Al', { Al: 1 }), sp('O₂', { O: 2 })], r: [sp('Al₂O₃', { Al: 2, O: 3 })], ans: [4, 3, 2] },
    { l: [sp('CaCO₃', { Ca: 1, C: 1, O: 3 })], r: [sp('CaO', { Ca: 1, O: 1 }), sp('CO₂', { C: 1, O: 2 })], ans: [1, 1, 1] },
  ];
  const COL = { Fe: '#a8a29e', O: '#ef4444', H: '#f1f5f9', Cl: '#4ade80', N: '#60a5fa', C: '#4b5563', Mg: '#cbd5e1', Na: '#a78bfa', Al: '#94a3b8', Ca: '#f59e0b' };
  const T = {
    aria: { en: 'A chemical equation drawn as particles, with the atoms counted on each side', af: '’n Chemiese vergelyking as deeltjies geteken, met die atome aan elke kant getel' },
    bal: { en: 'Balanced?', af: 'Gebalanseer?' }, yes: { en: 'Yes', af: 'Ja' }, no: { en: 'Not yet', af: 'Nog nie' },
    eq: { en: 'Equation', af: 'Vergelyking' }, co: { en: 'Coefficient of {f}', af: 'Koëffisiënt van {f}' },
    reset: { en: 'Reset', af: 'Herstel' }, show: { en: 'Show the answer', af: 'Wys die antwoord' },
    left: { en: 'reactants', af: 'reaktante' }, right: { en: 'products', af: 'produkte' }, atoms: { en: 'atoms', af: 'atome' },
    cap0: { en: 'Change only the coefficients (the big numbers in front), never the subscripts. Count each kind of atom on both sides.', af: 'Verander net die koëffisiënte (die groot getalle voor), nooit die onderskrifte nie. Tel elke soort atoom aan albei kante.' },
    capOff: { en: '{e} is not balanced yet: {a} on the left and {b} on the right.', af: '{e} is nog nie gebalanseer nie: {a} links en {b} regs.' },
    capOk: { en: 'Balanced: every element has the same number of atoms on both sides, so mass is conserved.', af: 'Gebalanseer: elke element het dieselfde getal atome aan albei kante, dus bly die massa behoue.' },
    capBig: { en: 'Balanced, but every coefficient can be divided by {g}: use the smallest whole numbers.', af: 'Gebalanseer, maar elke koëffisiënt kan deur {g} gedeel word: gebruik die kleinste heelgetalle.' },
    capOne: { en: ' This one was balanced as written.', af: ' Hierdie een was reeds gebalanseer soos geskryf.' },
  };
  const S = { e: 0, k: [1, 1, 1] };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 360 : Math.max(340, Math.min(400, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.bal, unit: '' });
  const c0 = MLX.card(ui.side, null);
  const segE = MLX.seg(c0, { label: T.eq, options: EQ.map((e, i) => [i, e.l.map(s => s.f).join(' + ')]), value: S.e, onChange: (v) => { S.e = +v; reset(); } });
  const c1 = MLX.card(ui.side, null);
  const c2 = MLX.card(ui.side, null), bR = MLX.h('div', { class: 'mlx-btns' }); c2.appendChild(bR);
  MLX.button(bR, T.reset, () => reset());
  MLX.button(bR, T.show, () => { S.k = EQ[S.e].ans.slice(); build(); update(); });
  let sliders = [];
  function terms() { const e = EQ[S.e]; return e.l.concat(e.r); }
  function build() {
    c1.innerHTML = '';
    sliders = terms().map((t, i) => MLX.slider(c1, { label: L(T.co).replace('{f}', t.f), min: 1, max: 8, step: 1, value: S.k[i], onInput: (v) => { S.k[i] = v; update(); } }));
  }
  function reset() { S.k = terms().map(() => 1); build(); update(); }

  function count() {
    const e = EQ[S.e], nl = e.l.length, tally = {};
    terms().forEach((t, i) => Object.entries(t.atoms).forEach(([el, n]) => { tally[el] = tally[el] || [0, 0]; tally[el][i < nl ? 0 : 1] += n * S.k[i]; }));
    return tally;
  }
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  function update() {
    const tally = count(), els = Object.keys(tally), off = els.filter(el => tally[el][0] !== tally[el][1]);
    const ok = !off.length, g = S.k.reduce(gcd);
    prim.set(L(ok ? T.yes : T.no));
    prim.el.querySelector('.mlx-primary-val').style.color = ok ? '#30a46c' : '';
    let cap = T.cap0;
    if (ok) cap = g > 1 ? L(T.capBig).replace('{g}', g) : L(T.capOk) + (S.e === 9 && S.k.every(x => x === 1) ? L(T.capOne) : '');
    else if (S.k.some(x => x > 1)) { const el = off[0]; cap = L(T.capOff).replace('{e}', el).replace('{a}', tally[el][0]).replace('{b}', tally[el][1]); }
    S.ok = ok && g === 1;
    ui.setCaption(cap);
    const eqs = terms().map((t, i) => (S.k[i] > 1 ? S.k[i] : '') + t.f), nl = EQ[S.e].l.length;
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + eqs.slice(0, nl).join(' + ') + ' → ' + eqs.slice(nl).join(' + ') + '. ' + els.map(el => el + ' ' + tally[el][0] + '/' + tally[el][1]).join(', ') + '.');
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function atomBall(x, y, r, el) {
    ctx.fillStyle = COL[el] || '#999'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c.light ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.55)'; ctx.lineWidth = 1; ctx.stroke();
  }
  // one particle: the atoms packed into a small cluster, the first element in the middle row
  function particle(cx, cy, r, atoms) {
    const list = []; Object.entries(atoms).forEach(([el, n]) => { for (let i = 0; i < n; i++) list.push(el); });
    const perRow = list.length <= 3 ? list.length : list.length <= 6 ? 3 : 4, rows = Math.ceil(list.length / perRow), s = r * 1.45;
    list.forEach((el, i) => {
      const row = Math.floor(i / perRow), col = i % perRow, inRow = Math.min(perRow, list.length - row * perRow);
      atomBall(cx + (col - (inRow - 1) / 2) * s, cy + (row - (rows - 1) / 2) * s, r, el);
    });
    return { w: perRow * s + r * 0.6, h: rows * s + r * 0.6 };
  }
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const e = EQ[S.e], ts = terms(), nl = e.l.length, n = ts.length, small = W < 640;
    // the equation with its coefficients
    const parts = []; ts.forEach((t, i) => { if (i) parts.push(i === nl ? '→' : '+'); parts.push({ i, t }); });
    const fs = small ? 18 : 24, slot = W / (n * 2 - 1 + 0.4), x0 = slot * 0.2;
    parts.forEach((p, j) => {
      const x = x0 + slot * (j + 0.5);
      if (typeof p === 'string') { text(ctx, p, x, 34, { size: fs, weight: 700, align: 'center', color: c.text2 }); return; }
      const k = S.k[p.i];
      text(ctx, (k > 1 ? k : '') + p.t.f, x, 34, { size: fs, weight: 800, align: 'center', color: c.ink });
      // the particles under the term
      const top = 54, area = H - top - (small ? 112 : 110), r0 = small ? 6 : 10;
      const nAt = Object.values(p.t.atoms).reduce((a, b) => a + b, 0), per = nAt <= 3 ? nAt : nAt <= 6 ? 3 : 4, rows = Math.ceil(nAt / per);
      const cols = k > 4 ? 2 : 1, pr = Math.ceil(k / cols);
      const r = Math.max(3, Math.min(r0, area / pr / (rows * 1.45 + 1.6), slot * 0.9 / cols / (per * 1.45 + 1.6)));
      const ph = rows * 1.45 * r + r * 1.6, pw = per * 1.45 * r + r * 1.6;   // a clear gap between particles
      for (let q = 0; q < k; q++) {
        const cc = q % cols, rr = Math.floor(q / cols);
        particle(x + (cc - (cols - 1) / 2) * pw, top + ph * (rr + 0.5) + (area - ph * pr) / 2, r, p.t.atoms);
      }
    });
    // atom tally: left vs right for each element
    const tally = count(), els = Object.keys(tally), ty = H - (small ? 98 : 96), rowH = Math.min(22, 90 / els.length);
    ctx.strokeStyle = c.lineSoft; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(12, ty - 8); ctx.lineTo(W - 12, ty - 8); ctx.stroke();
    text(ctx, L(T.left), W * 0.34, ty + 6, { size: 10, weight: 700, align: 'right', color: c.text3 });
    text(ctx, L(T.right), W * 0.66, ty + 6, { size: 10, weight: 700, color: c.text3 });
    const maxN = Math.max(...els.map(el => Math.max(...tally[el]))), unit = Math.min(10, (W * 0.3 - 40) / maxN);
    els.forEach((el, i) => {
      const y = ty + 18 + i * rowH, [a, b] = tally[el], eqOk = a === b;
      text(ctx, el, W / 2, y + 4, { size: 12, weight: 800, align: 'center', color: c.ink });
      for (let q = 0; q < a; q++) atomBall(W / 2 - 22 - q * unit - unit / 2, y, Math.min(4.5, unit * 0.42), el);
      for (let q = 0; q < b; q++) atomBall(W / 2 + 22 + q * unit + unit / 2, y, Math.min(4.5, unit * 0.42), el);
      text(ctx, String(a), W / 2 - 30 - a * unit, y + 4, { size: 12, weight: 800, mono: true, align: 'right', color: eqOk ? '#30a46c' : '#e5484d' });
      text(ctx, String(b) + (eqOk ? ' ✓' : ''), W / 2 + 30 + b * unit, y + 4, { size: 12, weight: 800, mono: true, color: eqOk ? '#30a46c' : '#e5484d' });
    });
  }

  window.BalanceEq = { S, EQ, update, count, set(o) { if ('e' in o) { S.e = o.e; segE.set(o.e); reset(); } if (o.k) { S.k = o.k.slice(); build(); update(); } } };
  reset();
});
