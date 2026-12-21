/* Math Magician Grade 9 — sims for chapters 6–9 (relationships, algebraic
   expressions, factorising, equations). See sims.js. */
(function () {
  'use strict';
  const K = window.MMSims9;
  if (!K) return;

  /* 601 One relationship, four descriptions */
  K.add(601,
    ['One Rule, Every Form', 'Change m and c in y = mx + c. The words, the flow diagram, the table and the graph change together.'],
    ['Een reël, elke vorm', 'Verander m en c in y = mx + c. Die woorde, die vloeidiagram, die tabel en die grafiek verander saam.'],
    (root, U) => {
      const words = (m, c) => (m === 0 ? U.t('Always write', 'Skryf altyd') + ' ' + U.fmt(c) : U.t(`Multiply the number by ${U.fmt(m)}`, `Vermenigvuldig die getal met ${U.fmt(m)}`) + (c ? c > 0 ? U.t(`, then add ${c}`, ` en tel dan ${c} by`) : U.t(`, then subtract ${-c}`, ` en trek dan ${-c} af`) : '')) + '.';
      const table = (m, c) => `<table class="g8-table"><tr><th>x</th>${[-1, 0, 1, 2, 3].map(x => `<td>${U.fmt(x)}</td>`).join('')}</tr><tr><th>y</th>${[-1, 0, 1, 2, 3].map(x => `<td>${U.fmt(m * x + c)}</td>`).join('')}</tr></table>`;
      let goal = null, form = 0;
      root.innerHTML = K.row(K.slider('m', 'm', -4, 4, 2) + K.slider('c', 'c', -5, 5, 3)) + `<div class="g8-steps" data-k="v"></div>` + K.stage(400, 400, 'svg', 330) + `<div class="g8-out" data-k="goal"></div>` + K.row(K.btn('chk', U.t('Check', 'Kontroleer')) + K.btn('new', U.t('New target', 'Nuwe teiken'), 1)) + K.out();
      const q = k => U.q(root, k), get = () => [+q('m').value, +q('c').value];
      const draw = () => {
        const m = K.val(root, U, 'm'), c = K.val(root, U, 'c'), P = K.plane(U, -6, 6);
        q('v').innerHTML = `<ul class="g8-steps"><li><b>${U.t('Words', 'Woorde')}</b><br>${words(m, c)}</li><li><b>${U.t('Flow diagram', 'Vloeidiagram')}</b><br>x → [ × ${U.br(m)} ] → [ ${c < 0 ? '−' : '+'} ${Math.abs(c)} ] → y</li><li><b>${U.t('Formula', 'Formule')}</b><br>y = ${K.lin(U, m, c)}</li><li><b>${U.t('Table', 'Tabel')}</b><div class="g8-scroll">${table(m, c)}</div></li></ul>`;
        q('svg').innerHTML = P.html + K.graph(U, P, -6, 6, m, c, '#9ed43c') + U.circle(P.X(0), P.Y(c), 6, '#fcd34d');
      };
      const target = () => { form = (form + 1) % 2; const [a, b] = get(); do { goal = [U.rnd(-4, 4), U.rnd(-5, 5)]; } while (goal[0] === 0 || goal[0] === a || goal[1] === b); q('goal').innerHTML = `<b>${U.t('Target: set the sliders so that the rule matches this', 'Teiken: stel die skuiwers sodat die reël hierby pas')}</b><br>` + (form ? table(...goal) : words(...goal)); U.say(q('out'), '', U.t('Set m and c, then check.', 'Stel m en c, en kontroleer dan.')); };
      q('chk').onclick = () => { const [m, c] = get(), a = m === goal[0], b = c === goal[1]; U.say(q('out'), a && b ? 'good' : 'bad', a && b ? `${U.ok}y = ${K.lin(U, m, c)}` : U.no + (a ? U.t('m is right. Look at y when x = 0 to find c.', 'm is reg. Kyk na y as x = 0 om c te vind.') : U.t('How much does y change when x goes up by 1? That is m.', 'Hoeveel verander y as x met 1 opgaan? Dit is m.'))); };
      q('new').onclick = target; root.querySelector('.g8-row').oninput = draw; draw(); target();
      const go = d => { K.set(root, U, 'm', goal[0]); K.set(root, U, 'c', goal[1] === 5 ? 5 - d : goal[1] + d); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'match', next: target, right: () => go(0), wrong: () => go(1) });
    });

  /* 701 Algebraic language */
  K.add(701,
    ['Collect the Like Terms', 'Click two like terms to add them together. Go on until there are no like terms left, then name the expression.'],
    ['Versamel gelyksoortige terme', 'Klik op twee gelyksoortige terme om hulle op te tel. Gaan aan totdat daar geen gelyksoortige terme oor is nie, en gee die uitdrukking dan ’n naam.'],
    (root, U) => {
      const SETS = [['x²', 'x', ''], ['a²b', 'ab²', 'ab'], ['y²', 'y', ''], ['x²', 'xy', 'y²']]; let set = -1, terms, sel, step;
      const coef = t => (Math.abs(t.c) === 1 && t.v ? '' : Math.abs(t.c)) + t.v, show = (t, first) => first ? (t.c < 0 ? '−' : '') + coef(t) : `${t.c < 0 ? '−' : '+'} ${coef(t)}`;
      root.innerHTML = `<div class="g8-row" data-k="ts" style="min-height:52px"></div>` + K.out('msg') + `<div class="g8-row" data-k="nm"></div>` + K.row(K.btn('new', U.t('New expression', 'Nuwe uitdrukking'), 1));
      const q = k => U.q(root, k), left = () => terms.some((t, i) => terms.some((s, j) => j > i && s.v === t.v));
      const names = [U.t('monomial', 'monoom'), U.t('binomial', 'binoom'), U.t('trinomial', 'drieterm')];
      const draw = () => {
        q('ts').innerHTML = terms.map((t, i) => `<button type="button" class="g8-chip${sel === i ? ' on' : ''}" data-i="${i}" style="font-size:18px">${show(t, !i)}</button>`).join('');
        q('nm').innerHTML = step === 1 ? names.map((n, i) => `<button type="button" class="g8-btn ghost" data-n="${i + 1}">${n}</button>`).join('') : '';
      };
      const start = () => {
        set = (set + 1) % SETS.length; const V = SETS[set], n = set % 3 + 1; terms = []; sel = null; step = 0;
        V.forEach((v, i) => { let a, b; do { a = U.pick([-1, 1]) * U.rnd(1, 8); b = U.pick([-1, 1]) * U.rnd(1, 8); } while (i < n ? a + b === 0 : false); if (i >= n) b = -a; terms.push({ c: a, v }, { c: b, v }); });
        do { terms = K.shuffle(terms); } while (terms[0].c < 0 && terms.some(t => t.c > 0));
        U.say(q('msg'), '', U.t('Like terms have exactly the same letters with the same exponents. The sign belongs to the term.', 'Gelyksoortige terme het presies dieselfde letters met dieselfde eksponente. Die teken hoort by die term.')); draw();
      };
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-i]'), nb = e.target.closest('[data-n]');
        if (b && step === 0) {
          const i = +b.dataset.i; if (sel === null) { sel = i; return draw(); } if (sel === i) { sel = null; return draw(); }
          const s = terms[sel], t = terms[i];
          if (s.v !== t.v) { U.say(q('msg'), 'bad', U.t(`${show(s, 1)} and ${show(t, 1)} are not like terms, so you cannot add them.`, `${show(s, 1)} en ${show(t, 1)} is nie gelyksoortig nie, so jy kan hulle nie optel nie.`)); sel = null; return draw(); }
          const c = s.c + t.c, lo = Math.min(sel, i), hi = Math.max(sel, i); U.say(q('msg'), 'good', `${show(s, 1)} ${show(t)} = ${c ? show({ c, v: s.v }, 1) : 0}`);
          terms.splice(hi, 1); if (c) terms[lo] = { c, v: s.v }; else terms.splice(lo, 1); sel = null;
          if (!left()) { step = 1; terms.sort((x, y) => SETS[set].indexOf(x.v) - SETS[set].indexOf(y.v)); q('msg').innerHTML += '<br>' + U.t('No like terms are left. What do we call this expression?', 'Geen gelyksoortige terme is oor nie. Wat noem ons hierdie uitdrukking?'); }
          draw();
        }
        if (nb && step === 1) { const ok = +nb.dataset.n === terms.length; U.say(q('msg'), ok ? 'good' : 'bad', (ok ? U.ok : U.no) + U.t(`Count the terms: there ${terms.length === 1 ? 'is 1' : 'are ' + terms.length}.`, `Tel die terme: daar is ${terms.length}.`)); }
      });
      q('new').onclick = start; start();
      const solve = () => { let g = 0; while (step === 0 && g++ < 20) { let d = 0; for (let i = 0; i < terms.length && !d; i++) for (let j = i + 1; j < terms.length && !d; j++) if (terms[i].v === terms[j].v) { d = 1; root.querySelector(`[data-i="${i}"]`).click(); root.querySelector(`[data-i="${j}"]`).click(); } } };
      K.hook(root, { name: 'terms', next: start, right: () => { solve(); root.querySelector(`[data-n="${terms.length}"]`).click(); return q('msg').className; }, wrong: () => { if (step === 0) { const j = terms.findIndex(t => t.v !== terms[0].v); root.querySelector('[data-i="0"]').click(); root.querySelector(`[data-i="${j}"]`).click(); } else root.querySelector(`[data-n="${terms.length % 3 + 1}"]`).click(); return q('msg').className; } });
    });

  /* 702 Dividing, substituting and roots of terms */
  K.add(702,
    ['Substitution Machine', 'Choose an expression and set a and b. Every value goes in with brackets, and that matters most for negative numbers.'],
    ['Vervangmasjien', 'Kies ’n uitdrukking en stel a en b. Elke waarde gaan met hakies in, en dit is die belangrikste by negatiewe getalle.'],
    (root, U) => {
      const EX = {
        e1: ['2a² − 3ab', (a, b) => [`2(${a})² − 3(${a})(${b})`], (a, b) => [`2(${U.fmt(a * a)}) − (${U.fmt(3 * a * b)})`, 2 * a * a - 3 * a * b]],
        e2: ['−a² + 4b', (a, b) => [`−(${a})² + 4(${b})`], (a, b) => [`−(${U.fmt(a * a)}) + (${U.fmt(4 * b)})`, -a * a + 4 * b]],
        e3: ['(a − b)²', (a, b) => [`((${a}) − (${b}))²`], (a, b) => [`(${U.fmt(a - b)})²`, (a - b) ** 2]],
        e4: ['a³ − ab', (a, b) => [`(${a})³ − (${a})(${b})`], (a, b) => [`(${U.fmt(a ** 3)}) − (${U.fmt(a * b)})`, a ** 3 - a * b]]
      }; let k = 'e1';
      root.innerHTML = K.tabs(Object.entries(EX).map(([i, e]) => [i, e[0]])) + K.row(K.slider('a', 'a', -5, 5, -2) + K.slider('b', 'b', -5, 5, 5)) + '<ul class="g8-steps" data-k="l"></ul>' + K.out();
      const draw = () => {
        const a = K.val(root, U, 'a'), b = K.val(root, U, 'b'), E = EX[k], r = E[2](a, b);
        U.q(root, 'l').innerHTML = `<li>${E[0]}</li><li>= ${E[1](U.fmt(a), U.fmt(b))[0]}<span class="why">${U.t('put the values in brackets', 'sit die waardes tussen hakies')}</span></li><li>= ${r[0]}<span class="why">${U.t('powers and products first', 'magte en produkte eerste')}</span></li><li>= <b>${U.fmt(r[1])}</b></li>`;
        U.say(U.q(root, 'out'), '', a < 0 ? U.t(`Careful: (${U.fmt(a)})² = ${a * a}, but without brackets ${U.fmt(a)}² means −(${-a}²) = ${U.fmt(-a * a)}.`, `Pasop: (${U.fmt(a)})² = ${a * a}, maar sonder hakies beteken ${U.fmt(a)}² dieselfde as −(${-a}²) = ${U.fmt(-a * a)}.`) : U.t('Now make a negative and see why the brackets matter.', 'Maak a nou negatief en kyk hoekom die hakies saak maak.'));
      };
      K.onTabs(root, x => { k = x; draw(); }); root.querySelectorAll('.g8-row')[1].oninput = draw; draw();
      let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 4; const a = -U.rnd(2, 5), b = U.rnd(2, 6), c = U.rnd(2, 5), d = U.rnd(2, 9);
        if (n === 0) return { q: U.t(`Find a² − ${c}b if a = ${U.fmt(a)} and b = ${b}.`, `Bepaal a² − ${c}b as a = ${U.fmt(a)} en b = ${b}.`), a: a * a - c * b, ex: `(${U.fmt(a)})² − ${c}(${b}) = ${a * a} − ${c * b} = ${U.fmt(a * a - c * b)}` };
        if (n === 1) return { q: U.t(`(${c * d}x³ − ${c * b}x²) ÷ ${c}x = □x² − ${b}x. Which number belongs in the □?`, `(${c * d}x³ − ${c * b}x²) ÷ ${c}x = □x² − ${b}x. Watter getal hoort in die □?`), a: d, ex: `${c * d}x³ ÷ ${c}x = ${d}x². ` + U.t('Divide every term by the monomial.', 'Deel elke term deur die monoom.') };
        if (n === 2) return { q: U.t(`√(${d * d}x${K.sup(2 * c)}) = ${d}xⁿ. n = ?`, `√(${d * d}x${K.sup(2 * c)}) = ${d}xⁿ. n = ?`), a: c, ex: `(${d}x${K.sup(c)})² = ${d * d}x${K.sup(2 * c)}` };
        return { q: `∛(−${c ** 3}a⁶) = □a². □ = ?`, a: -c, ex: `(−${c}a²)³ = −${c ** 3}a⁶` };
      });
    });

  /* 801 Trinomials with a common factor */
  K.add(801,
    ['Factorise in Two Steps', 'First take out the highest common factor. Then find the two numbers for the brackets.'],
    ['Faktoriseer in twee stappe', 'Haal eers die grootste gemene deler uit. Vind dan die twee getalle vir die hakies.'],
    (root, U) => {
      let k, p, qv, step; const q = x => U.q(root, x), tri = (a, b, c) => `${a === 1 ? '' : a === -1 ? '−' : U.fmt(a)}x²${b ? ` ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x` : ''}${c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : ''}`, br = v => `(x ${v < 0 ? '−' : '+'} ${Math.abs(v)})`, K1 = () => k === -1 ? '−' : k;
      root.innerHTML = `<div class="g8-row"><span class="g8-mono" data-k="e" style="font-size:20px;color:#fcd34d"></span></div><div data-k="s1"></div><div data-k="s2"></div>` + K.out() + K.row(K.btn('new', U.t('New trinomial', 'Nuwe drieterm'), 1));
      const live = () => { const a = K.val(root, U, 'p'), b = K.val(root, U, 'r'), B = p + qv, C = p * qv, m = (x, y) => `<b style="color:${x === y ? '#86efac' : '#fda4af'}">${U.fmt(x)}</b>`; q('lv').innerHTML = `${U.t('product', 'produk')}: ${m(a * b, C)} (${U.t('you need', 'jy het nodig')} ${U.fmt(C)}) &nbsp; ${U.t('sum', 'som')}: ${m(a + b, B)} (${U.t('you need', 'jy het nodig')} ${U.fmt(B)})`; };
      const draw = () => {
        const B = p + qv, C = p * qv; q('e').innerHTML = step === 0 ? tri(k, k * B, k * C) : `${tri(k, k * B, k * C)} = ${K1()}(${tri(1, B, C)})`;
        const cand = K.shuffle([...new Set([k, k < 0 ? 1 : 1, 2, 3, 5, k === 4 ? 2 : 4])]).sort((a, b) => a - b);
        q('s1').innerHTML = step === 0 ? K.row(`<span style="color:#e2e8f0">1. ${U.t('Take out:', 'Haal uit:')}</span>` + cand.map(c => `<button type="button" class="g8-btn ghost" data-f="${c}">${U.fmt(c)}</button>`).join('')) : '';
        q('s2').innerHTML = step === 1 ? K.row(`<span style="color:#e2e8f0">2. (x + □)(x + □)</span>` + K.slider('p', '□', -9, 9, 1) + K.slider('r', '□', -9, 9, 1)) + `<div class="g8-row g8-mono" data-k="lv"></div>` + K.row(K.btn('chk', U.t('Check', 'Kontroleer'))) : '';
        if (step === 1) { q('s2').oninput = live; live(); q('chk').onclick = () => { const a = +q('p').value, b = +q('r').value, ok = a * b === C && a + b === B; U.say(q('out'), ok ? 'good' : 'bad', ok ? `${U.ok}${tri(k, k * B, k * C)} = <b>${K1()}${p === qv ? br(p) + '²' : br(p) + br(qv)}</b>` : U.no + U.t('Both the product and the sum must be right.', 'Die produk en die som moet albei reg wees.')); }; }
      };
      const start = () => { do { k = U.pick([2, 3, 4, 5, -1]); p = U.pick([-1, 1]) * U.rnd(1, 7); qv = U.pick([-1, 1]) * U.rnd(1, 7); } while (p === -qv && k === -1); step = 0; U.say(q('out'), '', U.t('Which is the biggest number that divides into every term? If the first term is −x², take out −1.', 'Wat is die grootste getal wat in elke term in deel? As die eerste term −x² is, haal −1 uit.')); draw(); };
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-f]'); if (!b) return; const f = +b.dataset.f, all = [k, k * (p + qv), k * p * qv].every(x => x % f === 0);
        if (f === k) { step = 1; draw(); return U.say(q('out'), 'good', U.ok + U.t(`Now find two numbers that multiply to ${U.fmt(p * qv)} and add up to ${U.fmt(p + qv)}.`, `Vind nou twee getalle met ’n produk van ${U.fmt(p * qv)} en ’n som van ${U.fmt(p + qv)}.`)); }
        U.say(q('out'), 'bad', U.no + (all ? k === -1 ? U.t('The first term is negative. Take out −1.', 'Die eerste term is negatief. Haal −1 uit.') : U.t(`${f} divides into every term, but a bigger number does too.`, `${f} deel in elke term in, maar ’n groter getal doen dit ook.`) : U.t(`${f} does not divide into every term.`, `${f} deel nie in elke term in nie.`)));
      });
      q('new').onclick = start; start();
      const go = d => { if (step === 0) root.querySelector(`[data-f="${k}"]`).click(); K.set(root, U, 'p', p); K.set(root, U, 'r', d ? (qv > 8 ? qv - 1 : qv + 1) : qv); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'factor', next: start, right: () => go(0), wrong: () => go(1) });
    });

  /* 802 Simplifying algebraic fractions */
  K.add(802,
    ['Cancel Factors, Not Terms', 'Factorise the top and the bottom first. Then click a factor at the top and the same factor at the bottom to cancel them.'],
    ['Kanselleer faktore, nie terme nie', 'Faktoriseer eers bo en onder. Klik dan op ’n faktor bo en dieselfde faktor onder om hulle te kanselleer.'],
    (root, U) => {
      const P = [
        { T: ['x²', '− 9'], B: ['x²', '+ 5x', '+ 6'], t: ['(x − 3)', '(x + 3)'], b: ['(x + 2)', '(x + 3)'], r: '(x − 3)/(x + 2)' },
        { T: ['x²', '+ 7x', '+ 12'], B: ['x²', '− 16'], t: ['(x + 3)', '(x + 4)'], b: ['(x − 4)', '(x + 4)'], r: '(x + 3)/(x − 4)' },
        { T: ['4a²', '− 8a'], B: ['2a'], t: ['2', '2a', '(a − 2)'], b: ['2a'], r: '2(a − 2) = 2a − 4' },
        { T: ['x²', '− 2x', '− 15'], B: ['3x', '− 15'], t: ['(x + 3)', '(x − 5)'], b: ['3', '(x − 5)'], r: '(x + 3)/3' },
        { T: ['2y²', '− 18'], B: ['2y', '+ 6'], t: ['2', '(y − 3)', '(y + 3)'], b: ['2', '(y + 3)'], r: 'y − 3' }];
      let p = 0, f, off, sel; const q = k => U.q(root, k);
      root.innerHTML = `<div style="display:inline-block;text-align:center;max-width:100%"><div data-k="t" style="padding:6px"></div><div style="border-top:3px solid #94a3b8"></div><div data-k="b" style="padding:6px"></div></div>` + K.row(K.btn('fac', U.t('Factorise', 'Faktoriseer')) + K.btn('new', U.t('Next fraction', 'Volgende breuk'), 1)) + K.out();
      const chips = side => (f ? P[p][side] : P[p][side.toUpperCase()]).map((x, i) => { const c = off.includes(side + i); return `<button type="button" class="g8-chip${sel === side + i ? ' on' : ''}" data-c="${side + i}" ${c ? 'disabled' : ''} style="font-size:19px;${c ? 'text-decoration:line-through;opacity:.4' : ''}">${x}</button>`; }).join(f ? '<span class="g8-mono"> × </span>' : ' ');
      const draw = () => { q('t').innerHTML = chips('t'); q('b').innerHTML = chips('b'); q('fac').disabled = f; };
      const start = () => { f = false; off = []; sel = null; U.say(q('out'), '', U.t('Try to cancel something, or press Factorise.', 'Probeer iets kanselleer, of druk Faktoriseer.')); draw(); };
      root.addEventListener('click', e => {
        const c = e.target.closest('[data-c]'); if (!c) return; const id = c.dataset.c;
        if (!f) return U.say(q('out'), 'bad', U.t(`${c.textContent.replace(/^[+−] /, '')} is a term, not a factor. You may not cancel terms. Factorise first.`, `${c.textContent.replace(/^[+−] /, '')} is ’n term, nie ’n faktor nie. Jy mag nie terme kanselleer nie. Faktoriseer eers.`));
        if (!sel || sel[0] === id[0]) { sel = id; return draw(); }
        const v = s => P[p][s[0]][+s[1]];
        if (v(sel) !== v(id)) { U.say(q('out'), 'bad', U.t(`${v(sel)} and ${v(id)} are not the same factor.`, `${v(sel)} en ${v(id)} is nie dieselfde faktor nie.`)); sel = null; return draw(); }
        off.push(sel, id); sel = null; draw(); const more = P[p].t.some((x, i) => !off.includes('t' + i) && P[p].b.some((y, j) => !off.includes('b' + j) && x === y));
        U.say(q('out'), 'good', `${v(id)} ÷ ${v(id)} = 1. ` + (more ? U.t('There is another pair.', 'Daar is nog ’n paar.') : `${U.t('The answer is', 'Die antwoord is')} <b>${P[p].r}</b>`));
      });
      q('fac').onclick = () => { f = true; sel = null; U.say(q('out'), '', U.t('Now everything is multiplied, so equal factors may cancel.', 'Nou word alles vermenigvuldig, so gelyke faktore mag kanselleer.')); draw(); };
      q('new').onclick = () => { p = (p + 1) % P.length; start(); }; start();
      K.hook(root, { name: 'cancel', count: 5, next: () => q('new').click(), wrong: () => { root.querySelector('[data-c="t0"]').click(); return q('out').className; }, right: () => { q('fac').click(); P[p].t.forEach((x, i) => P[p].b.forEach((y, j) => { if (x === y) { root.querySelector(`[data-c="t${i}"]`).click(); root.querySelector(`[data-c="b${j}"]`).click(); } })); return /<b>/.test(q('out').innerHTML) ? q('out').className : 'unfinished'; } });
    });

  /* 901 Equations with brackets and fractions */
  K.add(901,
    ['Solve It Line by Line', 'Choose the next line of the solution. The wrong lines show mistakes with signs and with the LCD.'],
    ['Los dit reël vir reël op', 'Kies die volgende reël van die oplossing. Die verkeerde reëls wys foute met tekens en met die KGN.'],
    (root, U) => K.guide(root, U, [
      { q: '2(x + 3) − 3(x − 4) = 10', end: U.t('x = 8. Check: 2(11) − 3(4) = 22 − 12 = 10 ✓', 'x = 8. Toets: 2(11) − 3(4) = 22 − 12 = 10 ✓'), steps: [
        { opts: ['2x + 6 − 3x + 12 = 10', '2x + 6 − 3x − 12 = 10', '2x + 3 − 3x + 4 = 10'], why: '−3 × (−4) = +12', hint: U.t('Multiply both terms in each bracket. What is −3 × (−4)?', 'Vermenigvuldig albei terme in elke hakie. Wat is −3 × (−4)?') },
        { opts: ['−x + 18 = 10', '5x + 18 = 10', '−x − 6 = 10'], why: U.t('Collect like terms.', 'Versamel gelyksoortige terme.') },
        { opts: ['−x = −8', '−x = 28', 'x = −8'], why: U.t('Subtract 18 on both sides.', 'Trek 18 aan albei kante af.') },
        { opts: ['x = 8', 'x = −8', 'x = 0'], why: U.t('Divide both sides by −1.', 'Deel albei kante deur −1.') }] },
      { q: 'x/2 + (x − 2)/3 = 6', end: U.t('x = 8. Check: 8/2 + 6/3 = 4 + 2 = 6 ✓', 'x = 8. Toets: 8/2 + 6/3 = 4 + 2 = 6 ✓'), steps: [
        { ask: U.t('What do you multiply every term by?', 'Waarmee vermenigvuldig jy elke term?'), opts: ['6', '5', '3'], why: U.t('The LCD of 2 and 3 is 6.', 'Die KGN van 2 en 3 is 6.') },
        { opts: ['3x + 2(x − 2) = 36', '3x + 2(x − 2) = 6', '3x + 2x − 2 = 36'], why: U.t('Every term × 6, also the 6 on the right.', 'Elke term × 6, ook die 6 regs.'), hint: U.t('Multiply the right side too, and keep a bracket around x − 2.', 'Vermenigvuldig ook die regterkant, en hou ’n hakie om x − 2.') },
        { opts: ['5x − 4 = 36', '5x − 2 = 36', '5x + 4 = 36'], why: '3x + 2x − 4' },
        { opts: ['5x = 40', '5x = 32', 'x = 35'], why: U.t('Add 4 on both sides.', 'Tel 4 aan albei kante by.') },
        { opts: ['x = 8', 'x = 35', 'x = 45'], why: '40 ÷ 5 = 8' }] },
      { q: '5(x − 1) = 3(x + 5)', end: U.t('x = 10. Check: 5(9) = 45 and 3(15) = 45 ✓', 'x = 10. Toets: 5(9) = 45 en 3(15) = 45 ✓'), steps: [
        { opts: ['5x − 5 = 3x + 15', '5x − 1 = 3x + 5', '5x − 5 = 3x + 5'], why: U.t('Multiply both terms in each bracket.', 'Vermenigvuldig albei terme in elke hakie.') },
        { opts: ['2x − 5 = 15', '8x − 5 = 15', '2x − 5 = −15'], why: U.t('Subtract 3x on both sides.', 'Trek 3x aan albei kante af.') },
        { opts: ['2x = 20', '2x = 10', '2x = −20'], why: U.t('Add 5 on both sides.', 'Tel 5 aan albei kante by.') },
        { opts: ['x = 10', 'x = 18', 'x = 40'], why: '20 ÷ 2 = 10' }] },
      { q: '(2x + 1)/5 − (x − 3)/2 = 1', end: U.t('x = 7. Check: 15/5 − 4/2 = 3 − 2 = 1 ✓', 'x = 7. Toets: 15/5 − 4/2 = 3 − 2 = 1 ✓'), steps: [
        { opts: ['2(2x + 1) − 5(x − 3) = 10', '2(2x + 1) − 5(x − 3) = 1', '5(2x + 1) − 2(x − 3) = 10'], why: U.t('Every term × 10, the LCD of 5 and 2.', 'Elke term × 10, die KGN van 5 en 2.'), hint: '10 ÷ 5 = 2, 10 ÷ 2 = 5, 10 × 1 = 10' },
        { opts: ['4x + 2 − 5x + 15 = 10', '4x + 2 − 5x − 15 = 10', '4x + 1 − 5x − 3 = 10'], why: '−5 × (−3) = +15' },
        { opts: ['−x + 17 = 10', '−x − 13 = 10', '9x + 17 = 10'], why: U.t('Collect like terms.', 'Versamel gelyksoortige terme.') },
        { opts: ['x = 7', 'x = −7', 'x = 27'], why: U.t('−x = −7, so x = 7.', '−x = −7, so x = 7.') }] }
    ]));

  /* 902 Word problems */
  K.add(902,
    ['Balance the Story', 'Choose the equation that tells the story. Then move x until the two bars are equally long.'],
    ['Balanseer die storie', 'Kies die vergelyking wat die storie vertel. Skuif x dan totdat die twee stawe ewe lank is.'],
    (root, U) => {
      const P = [
        { s: U.t('The sum of three consecutive numbers is 114. Let the first number be x.', 'Die som van drie opeenvolgende getalle is 114. Laat die eerste getal x wees.'), o: ['x + (x + 1) + (x + 2) = 114', '3x = 114', 'x + 2x + 3x = 114'], l: x => 3 * x + 3, r: () => 114, a: 37, hi: 50, e: U.t('The numbers are 37, 38 and 39.', 'Die getalle is 37, 38 en 39.') },
        { s: U.t('A mother is four times as old as her child. In 6 years she will be three times as old. Let the child be x years old now.', '’n Ma is vier keer so oud soos haar kind. Oor 6 jaar sal sy drie keer so oud wees. Laat die kind nou x jaar oud wees.'), o: ['4x + 6 = 3(x + 6)', '4x = 3x + 6', '4x + 6 = 3x'], l: x => 4 * x + 6, r: x => 3 * (x + 6), a: 12, hi: 25, e: U.t('The child is 12 and the mother is 48. In 6 years: 54 = 3 × 18.', 'Die kind is 12 en die ma is 48. Oor 6 jaar: 54 = 3 × 18.') },
        { s: U.t('A rectangle is three times as long as it is wide. Its perimeter is 72 cm. Let the width be x cm.', '’n Reghoek is drie keer so lank soos wat dit breed is. Sy omtrek is 72 cm. Laat die breedte x cm wees.'), o: ['2(3x + x) = 72', '3x + x = 72', '3x × x = 72'], l: x => 8 * x, r: () => 72, a: 9, hi: 20, e: U.t('The width is 9 cm and the length is 27 cm.', 'Die breedte is 9 cm en die lengte is 27 cm.') },
        { s: U.t('You have 40 coins: R2 and R5 coins. Together they are worth R134. Let x be the number of R2 coins.', 'Jy het 40 munte: R2- en R5-munte. Saam is hulle R134 werd. Laat x die getal R2-munte wees.'), o: ['2x + 5(40 − x) = 134', '2x + 5x = 134', '2x + 5(x − 40) = 134'], l: x => 2 * x + 5 * (40 - x), r: () => 134, a: 22, hi: 40, e: U.t('There are 22 R2 coins and 18 R5 coins: 44 + 90 = 134.', 'Daar is 22 R2-munte en 18 R5-munte: 44 + 90 = 134.') },
        { s: U.t('Gym A costs R120 to join and R20 a visit. Gym B costs R35 a visit. Let x be the number of visits for which they cost the same.', 'Gim A kos R120 om aan te sluit en R20 per besoek. Gim B kos R35 per besoek. Laat x die getal besoeke wees waarvoor hulle ewe veel kos.'), o: ['120 + 20x = 35x', '120x + 20 = 35x', '140x = 35x'], l: x => 120 + 20 * x, r: x => 35 * x, a: 8, hi: 15, e: U.t('After 8 visits both cost R280.', 'Ná 8 besoeke kos albei R280.') }];
      let p = 0, ok; const q = k => U.q(root, k);
      root.innerHTML = `<div data-k="s" style="font-size:16px;line-height:1.6;color:#e2e8f0"></div><div class="g8-row" data-k="o"></div><div data-k="w">${K.row(K.slider('x', 'x', 0, 50, 0))}${K.stage(640, 132)}${K.row(K.btn('chk', U.t('Check', 'Kontroleer')))}</div>` + K.out() + K.row(K.btn('new', U.t('Next story', 'Volgende storie'), 1));
      const draw = () => { const x = K.val(root, U, 'x'), P0 = P[p], [l, r] = P0.o[0].split(' = '), L = P0.l(x), R = P0.r(x), m = Math.max(P0.l(P0.hi), P0.l(0), P0.r(P0.hi)), w = v => v / m * 500; q('svg').innerHTML = [[L, 8, '#7dd3fc', l], [R, 70, '#fdba74', r]].map(b => `<rect x="10" y="${b[1]}" width="${Math.max(2, w(b[0]))}" height="26" rx="4" fill="${b[2]}"/>` + U.text(20 + w(b[0]), b[1] + 19, U.fmt(b[0]), '#e2e8f0', 16, 'start') + U.text(12, b[1] + 48, b[3], b[2], 16, 'start')).join(''); };
      const start = () => { ok = false; const P0 = P[p]; q('s').innerHTML = P0.s; q('o').innerHTML = K.shuffle(P0.o.map((o, i) => `<button type="button" class="g8-btn ghost g8-mono" data-o="${i}">${o}</button>`)).join(''); q('w').style.display = 'none'; q('x').max = P0.hi; q('x').value = 0; U.say(q('out'), '', U.t('Which equation tells this story?', 'Watter vergelyking vertel hierdie storie?')); };
      q('o').onclick = e => { const b = e.target.closest('[data-o]'); if (!b || ok) return; if (+b.dataset.o) return U.say(q('out'), 'bad', U.no + U.t('Try a value for x in the story and in the equation. Do they agree?', 'Probeer ’n waarde vir x in die storie en in die vergelyking. Stem hulle ooreen?')); ok = true; q('o').querySelectorAll('button').forEach(x => { x.disabled = x !== b; x.setAttribute('aria-pressed', x === b); }); q('w').style.display = ''; draw(); U.say(q('out'), 'good', U.ok + U.t('Now solve it on paper, or move x until both sides are equal.', 'Los dit nou op papier op, of skuif x totdat albei kante gelyk is.')); };
      q('x').oninput = draw; q('chk').onclick = () => { const y = +q('x').value === P[p].a; U.say(q('out'), y ? 'good' : 'bad', y ? `${U.ok}x = ${P[p].a}. ${P[p].e}` : U.no + U.t('The two sides are not equal yet.', 'Die twee kante is nog nie gelyk nie.')); };
      q('new').onclick = () => { p = (p + 1) % P.length; start(); }; start();
      const go = d => { if (!ok) q('o').querySelector('[data-o="0"]').click(); K.set(root, U, 'x', P[p].a + d); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'story', count: 5, next: () => q('new').click(), right: () => go(0), wrong: () => go(1) });
    });
})();
