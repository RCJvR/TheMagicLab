/* Math Magician Grade 9 — sims for chapters 1–5 (number, proportion, money,
   integers, fractions, percentages, exponents, patterns). See sims.js. */
(function () {
  'use strict';
  const K = window.MMSims9;
  if (!K) return;

  /* 101 Prime factors, HCF and LCM */
  K.add(101,
    ['Prime Factor Venn', 'Divide each number by prime numbers until you reach 1. Then use the picture to find the HCF and the LCM.'],
    ['Priemfaktor-venn', 'Deel elke getal deur priemgetalle totdat jy 1 bereik. Gebruik dan die prent om die GGD en die KGV te vind.'],
    (root, U) => {
      const PAIRS = [[84, 120], [60, 72], [90, 84], [48, 180], [126, 90], [56, 140], [75, 90], [66, 110]], PR = [2, 3, 5, 7, 11];
      let p = 0, N, rem, fac;
      root.innerHTML = [0, 1].map(i => `<div class="g8-row"><span class="g8-mono" data-k="n${i}" style="min-width:190px;color:#e2e8f0"></span><span>${PR.map(x => `<button type="button" class="g8-btn ghost" data-n="${i}" data-p="${x}">÷ ${x}</button>`).join(' ')}</span></div>`).join('') +
        K.out('msg') + K.stage('95 5 450 230', 0, 'svg', 560) + `<div data-k="ans">${K.row(`<label>${U.t('HCF', 'GGD')} <input class="g8-in" data-k="h" autocomplete="off"></label><label>${U.t('LCM', 'KGV')} <input class="g8-in" data-k="l" autocomplete="off"></label>${K.btn('chk', U.t('Check', 'Kontroleer'))}`)}${K.out()}</div>` + K.row(K.btn('new', U.t('New numbers', 'Nuwe getalle'), 1));
      const q = k => U.q(root, k), done = () => rem[0] === 1 && rem[1] === 1;
      const venn = () => {
        const A = fac[0].slice(), B = fac[1].slice(), both = [];
        for (let i = A.length - 1; i >= 0; i--) { const j = B.indexOf(A[i]); if (j >= 0) { both.unshift(A[i]); A.splice(i, 1); B.splice(j, 1); } }
        return [A, both, B];
      };
      function draw() {
        [0, 1].forEach(i => { q('n' + i).innerHTML = `${N[i]} = ${fac[i].join(' × ')}${rem[i] > 1 ? (fac[i].length ? ' × ' : '') + `<b style="color:#fcd34d">${rem[i]}</b>` : ''}`; });
        root.querySelectorAll('[data-p]').forEach(b => { b.disabled = rem[+b.dataset.n] === 1; });
        const parts = done() ? venn() : [[], [], []], col = (a, x, c) => a.map((f, i) => U.text(x, 128 + (i - (a.length - 1) / 2) * 25, f, c, 19)).join('');
        q('svg').innerHTML = U.circle(250, 122, 100, 'rgba(56,189,248,.12)', 'stroke="#38bdf8" stroke-width="2"') + U.circle(390, 122, 100, 'rgba(251,146,60,.12)', 'stroke="#fb923c" stroke-width="2"') +
          U.text(120, 40, N[0], '#38bdf8', 18) + U.text(520, 40, N[1], '#fb923c', 18) + col(parts[0], 215, '#7dd3fc') + col(parts[1], 320, '#fcd34d') + col(parts[2], 425, '#fdba74') + (done() ? '' : U.text(320, 128, '?', '#94a3b8', 26));
        q('ans').style.display = done() ? '' : 'none';
      }
      function start() { N = PAIRS[p]; rem = N.slice(); fac = [[], []]; q('h').value = q('l').value = ''; U.say(q('msg'), '', U.t('Choose a prime number that divides into the yellow number.', 'Kies ’n priemgetal wat in die geel getal in deel.')); U.say(q('out'), '', U.t('HCF: multiply the middle. LCM: multiply everything in the picture.', 'GGD: vermenigvuldig die middel. KGV: vermenigvuldig alles in die prent.')); draw(); }
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-p]'); if (!b) return;
        const i = +b.dataset.n, x = +b.dataset.p;
        if (rem[i] % x) return U.say(q('msg'), 'bad', U.t(`${x} does not divide into ${rem[i]} without a remainder.`, `${x} deel nie sonder ’n res in ${rem[i]} nie.`));
        U.say(q('msg'), 'good', `${rem[i]} ÷ ${x} = ${rem[i] / x}`); rem[i] /= x; fac[i].push(x); fac[i].sort((a, c) => a - c); draw();
        if (done()) U.say(q('msg'), 'good', U.t('Both numbers are done. The prime factors they share are in the middle.', 'Albei getalle is klaar. Die priemfaktore wat hulle deel, is in die middel.'));
      });
      const H = () => U.gcd(N[0], N[1]), L = () => N[0] * N[1] / H();
      q('chk').onclick = () => {
        const h = U.num(q('h').value) === H(), l = U.num(q('l').value) === L(), m = a => a.length ? a.join(' × ') : 1, [A, M, B] = venn();
        U.say(q('out'), h && l ? 'good' : 'bad', h && l ? `${U.ok}${U.t('HCF', 'GGD')} = ${m(M)} = ${H()}. ${U.t('LCM', 'KGV')} = ${m(A.concat(M, B))} = ${U.fmt(L())}.` : U.no + (h ? U.t('The HCF is right. Look at the LCM again: use every number in the picture once.', 'Die GGD is reg. Kyk weer na die KGV: gebruik elke getal in die prent een keer.') : U.t('For the HCF, use only the numbers in the middle.', 'Vir die GGD, gebruik net die getalle in die middel.')));
      };
      q('new').onclick = () => { p = (p + 1) % PAIRS.length; start(); };
      start();
      const solve = () => { [0, 1].forEach(i => PR.forEach(x => { while (rem[i] % x === 0) root.querySelector(`[data-n="${i}"][data-p="${x}"]`).click(); })); q('h').value = H(); };
      K.hook(root, { name: 'venn', next: () => q('new').click(), right: () => { solve(); q('l').value = L(); q('chk').click(); return q('out').className; }, wrong: () => { solve(); q('l').value = L() + 1; q('chk').click(); return q('out').className; } });
    });

  /* 102 Direct and indirect proportion */
  K.add(102,
    ['Which One Stays the Same?', 'Move the slider and watch the last two columns. One of them never changes.'],
    ['Watter een bly dieselfde?', 'Skuif die skuiwer en hou die laaste twee kolomme dop. Een van hulle verander nooit nie.'],
    (root, U) => {
      const M = { d: { f: x => 7 * x, max: 84, x: U.t('pens', 'penne'), y: U.t('cost (R)', 'koste (R)') }, i: { f: x => 60 / x, max: 60, x: U.t('workers', 'werkers'), y: U.t('days', 'dae') } };
      let mode = 'd', seen = { d: new Set([1]), i: new Set([1]) };
      root.innerHTML = K.tabs([['d', U.t('Pens at R7 each', 'Penne teen R7 elk')], ['i', U.t('Workers build a wall', 'Werkers bou ’n muur')]]) + K.row(K.slider('x', 'x', 1, 12, 1)) + `<div class="g8-scroll"><table class="g8-table"><thead><tr data-k="hd"></tr></thead><tbody><tr data-k="tr"></tr></tbody></table></div>` + K.stage(640, 260) + K.out();
      const draw = () => {
        const x = K.val(root, U, 'x'), m = M[mode], y = m.f(x); seen[mode].add(x);
        U.q(root, 'hd').innerHTML = `<th>x: ${m.x}</th><th>y: ${m.y}</th><th>y ÷ x</th><th>x × y</th>`;
        const r = v => U.fmt(+v.toFixed(2)), hi = (on, v) => `<td${on ? ' class="hi"' : ''}>${v}</td>`;
        U.q(root, 'tr').innerHTML = `<td>${x}</td><td>${r(y)}</td>${hi(mode === 'd', r(y / x))}${hi(mode === 'i', r(x * y))}`;
        const X = v => 60 + v * 44, Y = v => 225 - v / m.max * 195; let h = U.line(60, 20, 60, 225, '#94a3b8') + U.line(60, 225, 610, 225, '#94a3b8') + U.text(612, 212, m.x, '#94a3b8', 14, 'end') + U.text(68, 18, m.y, '#94a3b8', 14, 'start');
        for (let i = 1; i <= 12; i++) h += U.text(X(i), 243, i, '#94a3b8', 11);
        if (seen[mode].size > 5) { const c = []; for (let v = mode === 'd' ? 0 : 1; v <= 12.01; v += .1) c.push(X(v).toFixed(1) + ',' + Y(m.f(v)).toFixed(1)); h += `<polyline points="${c.join(' ')}" fill="none" stroke="#9ed43c" stroke-width="2" opacity=".6"/>`; }
        seen[mode].forEach(v => { h += U.circle(X(v), Y(m.f(v)), v === x ? 7 : 4, v === x ? '#fcd34d' : '#9ed43c'); });
        U.q(root, 'svg').innerHTML = h;
        U.say(U.q(root, 'out'), '', mode === 'd' ? U.t('Direct proportion: y ÷ x is always <b>7</b>, so y = 7x. If x doubles, y doubles. The graph is a straight line through the origin.', 'Direkte eweredigheid: y ÷ x is altyd <b>7</b>, so y = 7x. As x verdubbel, verdubbel y. Die grafiek is ’n reguit lyn deur die oorsprong.')
          : U.t('Indirect proportion: x × y is always <b>60</b>, so xy = 60. If x doubles, y halves. The graph is a curve that never touches the axes.', 'Omgekeerde eweredigheid: x × y is altyd <b>60</b>, so xy = 60. As x verdubbel, halveer y. Die grafiek is ’n kromme wat nooit aan die asse raak nie.'));
      };
      K.onTabs(root, k => { mode = k; draw(); }); U.q(root, 'x').oninput = draw; draw();
      let last = -1;
      K.choice(root, U, () => {
        let t; do { t = U.rnd(0, 2); } while (t === last); last = t;
        const xs = [2, 4, 5, 10], k = t === 0 ? U.rnd(3, 9) : t === 1 ? U.pick([40, 80, 100, 120]) : U.rnd(3, 9), ys = xs.map(x => t === 0 ? k * x : t === 1 ? k / x : x + k);
        return { q: U.t('Is this table direct proportion, indirect proportion or neither?', 'Is hierdie tabel direkte eweredigheid, omgekeerde eweredigheid of nie een nie?') + `<div class="g8-scroll"><table class="g8-table"><tr><th>x</th>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>y</th>${ys.map(y => `<td>${U.fmt(y)}</td>`).join('')}</tr></table></div>`,
          opts: [U.t('Direct', 'Direk'), U.t('Indirect', 'Omgekeerd'), U.t('Neither', 'Nie een nie')], a: t,
          hint: U.t('Work out y ÷ x and x × y for every column.', 'Bereken y ÷ x en x × y vir elke kolom.'),
          ex: t === 0 ? U.t(`y ÷ x is ${k} in every column.`, `y ÷ x is ${k} in elke kolom.`) : t === 1 ? U.t(`x × y is ${k} in every column.`, `x × y is ${k} in elke kolom.`) : U.t(`y is always ${k} more than x, but neither y ÷ x nor x × y stays the same.`, `y is altyd ${k} meer as x, maar nóg y ÷ x nóg x × y bly dieselfde.`) };
      });
    });

  /* 103 Financial contexts */
  K.add(103,
    ['Money Machine', 'Choose a situation and move the sliders. See what is added, what is taken off, and what you really pay.'],
    ['Geldmasjien', 'Kies ’n situasie en skuif die skuiwers. Sien wat bygetel word, wat afgetrek word, en wat jy regtig betaal.'],
    (root, U) => {
      const R = n => 'R' + U.fmt(Math.round(n * 100) / 100, Math.abs(n - Math.round(n)) < 0.005 ? 0 : 2), tab = {
        hp: { s: [['p', U.t('Cash price', 'Kontantprys'), 2000, 12000, 6000, 500], ['d', U.t('Deposit %', 'Deposito %'), 0, 30, 10, 5], ['r', U.t('Interest % a year', 'Rente % per jaar'), 5, 25, 15, 1], ['y', U.t('Years', 'Jare'), 1, 3, 2]],
          f: v => { const dep = v.p * v.d / 100, loan = v.p - dep, int = loan * v.r / 100 * v.y; return { bar: [[dep, '#38bdf8', U.t('deposit', 'deposito')], [loan, '#9ed43c', U.t('loan', 'lening')], [int, '#fb7185', U.t('interest', 'rente')]], l: [
            `${U.t('Deposit', 'Deposito')} = ${v.d}% × ${R(v.p)} = ${R(dep)}`, `${U.t('Loan', 'Lening')} = ${R(v.p)} − ${R(dep)} = ${R(loan)}`, `${U.t('Interest', 'Rente')} = ${R(loan)} × ${U.fmt(v.r / 100)} × ${v.y} = ${R(int)}`, `${U.t('Instalment', 'Paaiement')} = ${R(loan + int)} ÷ ${v.y * 12} = ${R((loan + int) / (v.y * 12))}`, `<b>${U.t('HP price', 'HK-prys')} = ${R(dep + loan + int)}</b>, ${U.t('which is', 'dit is')} ${R(int)} ${U.t('more than the cash price', 'meer as die kontantprys')}`] }; } },
        ex: { s: [['a', U.t('Dollars ($)', 'Dollar ($)'), 10, 500, 120, 10], ['k', U.t('Rand for $1', 'Rand vir $1'), 15, 22, 18, .5]],
          f: v => ({ bar: [[v.a * v.k, '#9ed43c', R(v.a * v.k)]], l: [`$ → R: ${v.a} × ${U.fmt(v.k)} = <b>${R(v.a * v.k)}</b>`, `R → $: ${U.fmt(v.a * v.k)} ÷ ${U.fmt(v.k)} = <b>$${v.a}</b>`] }) },
        co: { s: [['m', U.t('Sales (R)', 'Verkope (R)'), 10000, 200000, 80000, 10000], ['c', U.t('Commission %', 'Kommissie %'), 1, 10, 5], ['b', U.t('Basic salary (R)', 'Basiese salaris (R)'), 0, 8000, 5000, 500]],
          f: v => ({ bar: [[v.b, '#38bdf8', U.t('basic', 'basies')], [v.m * v.c / 100, '#9ed43c', U.t('commission', 'kommissie')]], l: [`${U.t('Commission', 'Kommissie')} = ${U.fmt(v.c / 100)} × ${R(v.m)} = ${R(v.m * v.c / 100)}`, `<b>${U.t('Salary', 'Salaris')} = ${R(v.b)} + ${R(v.m * v.c / 100)} = ${R(v.b + v.m * v.c / 100)}</b>`] }) }
      };
      let t = 'hp';
      root.innerHTML = K.tabs([['hp', U.t('Hire purchase', 'Huurkoop')], ['ex', U.t('Exchange rate', 'Wisselkoers')], ['co', U.t('Commission', 'Kommissie')]]) + '<div class="g8-row" data-k="sl"></div>' + K.stage(640, 74) + '<ul class="g8-steps" data-k="l"></ul>';
      const draw = () => {
        const v = {}; tab[t].s.forEach(s => { v[s[0]] = K.val(root, U, s[0]); });
        const o = tab[t].f(v), tot = o.bar.reduce((a, b) => a + b[0], 0), cap = Math.max(tot, { hp: 12000, ex: 4000, co: 14000 }[t]); let x = 10, h = '';
        o.bar.forEach(b => { const w = b[0] / cap * 620; h += `<rect x="${x}" y="12" width="${w}" height="30" fill="${b[1]}" rx="3"/>`; if (w > 64) h += U.text(x + w / 2, 60, b[2], b[1], 14); x += w; });
        U.q(root, 'svg').innerHTML = tot ? h : ''; U.q(root, 'l').innerHTML = o.l.map(s => `<li>${s}</li>`).join('');
      };
      const sliders = () => { U.q(root, 'sl').innerHTML = tab[t].s.map(s => K.slider(...s.slice(0, 5), s[5])).join(''); U.q(root, 'sl').oninput = draw; draw(); };
      K.onTabs(root, k => { t = k; sliders(); }); sliders();
      let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 4;
        if (n === 0) { const c = U.rnd(6, 12) * 500, d = U.rnd(1, 3) * 200, m = 12, i = Math.ceil((c - d) * 1.15 / m / 10) * 10; return { q: U.t(`A fridge costs ${R(c)} cash. On hire purchase you pay a deposit of ${R(d)} and ${m} instalments of ${R(i)}. How much more than the cash price do you pay?`, `’n Yskas kos ${R(c)} kontant. Op huurkoop betaal jy ’n deposito van ${R(d)} en ${m} paaiemente van ${R(i)}. Hoeveel meer as die kontantprys betaal jy?`), a: d + m * i - c, ex: `${R(d)} + ${m} × ${R(i)} = ${R(d + m * i)}; ${R(d + m * i)} − ${R(c)} = ${R(d + m * i - c)}` }; }
        if (n === 1) { const k = U.rnd(16, 20), a = U.rnd(5, 30) * 10; return { q: U.t(`One dollar costs ${R(k)}. How many dollars do you get for ${R(a * k)}?`, `Een dollar kos ${R(k)}. Hoeveel dollar kry jy vir ${R(a * k)}?`), a, ex: `${U.fmt(a * k)} ÷ ${k} = ${a}. ` + U.t('Rand to dollars: divide by the rate.', 'Rand na dollar: deel deur die koers.') }; }
        if (n === 2) { const c = U.rnd(2, 8), s = U.rnd(4, 20) * 5000; return { q: U.t(`A salesperson earns ${c}% commission on sales of ${R(s)}. How many rand is that?`, `’n Verkoopspersoon verdien ${c}% kommissie op verkope van ${R(s)}. Hoeveel rand is dit?`), a: s * c / 100, ex: `${U.fmt(c / 100)} × ${U.fmt(s)} = ${U.fmt(s * c / 100)}` }; }
        const h = U.rnd(8, 16) * 500, c = U.pick([5, 6, 8, 10]); return { q: U.t(`Rent of ${R(h)} a month increases by ${c}%. What is the new rent?`, `Huur van ${R(h)} per maand styg met ${c}%. Wat is die nuwe huur?`), a: h * (100 + c) / 100, ex: `${U.fmt(h)} × ${U.fmt(1 + c / 100)} = ${U.fmt(h * (100 + c) / 100)}` };
      });
    });

  /* 201 Integers in context */
  K.add(201,
    ['Up and Down', 'Read the story, move the marker to where it ends, and check. The dashed line shows where you started.'],
    ['Op en af', 'Lees die storie, skuif die merker na waar dit eindig, en kontroleer. Die stippellyn wys waar jy begin het.'],
    (root, U) => {
      const unit = [' m', ' °C', ''], ST = [
        [(a, b, c) => `A diver is at ${a}. The diver ${b < 0 ? 'sinks' : 'rises'} ${Math.abs(b)} m and then ${c < 0 ? 'sinks' : 'rises'} ${Math.abs(c)} m. Where is the diver now?`, (a, b, c) => `’n Duiker is by ${a}. Die duiker ${b < 0 ? 'sak' : 'styg'} ${Math.abs(b)} m en ${c < 0 ? 'sak' : 'styg'} dan ${Math.abs(c)} m. Waar is die duiker nou?`],
        [(a, b, c) => `At sunrise it is ${a}. The temperature ${b < 0 ? 'drops' : 'rises'} by ${Math.abs(b)} degrees and then ${c < 0 ? 'drops' : 'rises'} by ${Math.abs(c)} degrees. What is it now?`, (a, b, c) => `Met sonop is dit ${a}. Die temperatuur ${b < 0 ? 'daal' : 'styg'} met ${Math.abs(b)} grade en ${c < 0 ? 'daal' : 'styg'} dan met ${Math.abs(c)} grade. Wat is dit nou?`],
        [(a, b, c) => `A team’s goal difference is ${a}. It changes by ${U.br(b)} in the next match and by ${U.br(c)} in the one after that. What is it now?`, (a, b, c) => `’n Span se doelverskil is ${a}. Dit verander met ${U.br(b)} in die volgende wedstryd en met ${U.br(c)} in die een daarna. Wat is dit nou?`]];
      let s = -1, a, b, c, pos;
      root.innerHTML = `<div data-k="st" style="font-size:16px;line-height:1.6;color:#e2e8f0"></div>` + K.stage('190 0 330 300', 0, 'svg', 420) + K.row([-10, -5, -1, 1, 5, 10].map(d => `<button type="button" class="g8-btn ghost" data-d="${d}">${d < 0 ? '−' : '+'}${Math.abs(d)}</button>`).join('')) + K.row(K.btn('chk', U.t('Check', 'Kontroleer')) + K.btn('new', U.t('New story', 'Nuwe storie'), 1)) + K.out();
      const q = k => U.q(root, k), Y = v => 150 - v * 6.5;
      const draw = () => {
        let h = s === 0 ? `<rect x="0" y="150" width="640" height="150" fill="rgba(56,189,248,.14)"/>` : '';
        h += U.line(300, 15, 300, 285, '#94a3b8', 3); for (let v = -20; v <= 20; v += 5) h += U.line(290, Y(v), 310, Y(v), '#94a3b8') + U.text(280, Y(v) + 5, U.fmt(v), v ? '#94a3b8' : '#fcd34d', 14, 'end');
        h += U.line(300, Y(a), 460, Y(a), '#64748b', 2, 'stroke-dasharray="6 5"'); if (pos !== a) h += U.arrow(400, Y(a), 400, Y(pos), pos > a ? '#9ed43c' : '#fb7185');
        q('svg').innerHTML = h + U.circle(300, Y(pos), 9, '#fcd34d') + U.text(330, Y(pos) + 5, U.fmt(pos) + unit[s], '#fcd34d', 16, 'start');
      };
      const make = () => { s = (s + 1) % 3; do { a = U.rnd(-15, 8); b = U.rnd(-14, 14); c = U.rnd(-14, 14); } while (!b || !c || a >= 0 && s === 0 || b * c > 0 || Math.abs(a + b) > 19 || Math.abs(a + b + c) > 19 || (s === 0 && (a + b > 0 || a + b + c > 0))); pos = a; q('st').innerHTML = U.t(...ST[s].map(f => f(U.fmt(a) + unit[s], b, c))); U.say(q('out'), '', U.t('Move the marker with the buttons.', 'Skuif die merker met die knoppies.')); draw(); };
      root.addEventListener('click', e => { const x = e.target.closest('[data-d]'); if (x) { pos = Math.max(-20, Math.min(20, pos + +x.dataset.d)); draw(); } });
      q('chk').onclick = () => { const ok = pos === a + b + c, w = `${U.fmt(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`; U.say(q('out'), ok ? 'good' : 'bad', ok ? `${U.ok}${w} = ${U.fmt(a + b)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${U.fmt(pos)}` : `${U.no}${U.t('Work out', 'Bereken')} ${w}.`); };
      q('new').onclick = make; make();
      const go = t => { while (pos !== t) root.querySelector(`[data-d="${pos < t ? 1 : -1}"]`).click(); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'move', next: make, right: () => go(a + b + c), wrong: () => go(a + b + c + 1) });
    });

  /* 301 Squares, cubes and roots of fractions */
  K.add(301,
    ['Square a Fraction', 'The big square is 1 by 1. The sides of the coloured square are a/b long. Count its blocks to see its area.'],
    ['Kwadreer ’n breuk', 'Die groot vierkant is 1 by 1. Die sye van die gekleurde vierkant is a/b lank. Tel sy blokkies om sy oppervlakte te sien.'],
    (root, U) => {
      root.innerHTML = K.row(K.slider('a', 'a', 1, 6, 2) + K.slider('b', 'b', 2, 6, 3)) + K.stage('20 5 580 240') + '<ul class="g8-steps" data-k="l"></ul>';
      const draw = () => {
        const b = K.val(root, U, 'b'), sa = U.q(root, 'a'); sa.max = b; const a = K.val(root, U, 'a'), s = 220 / b; let h = `<rect x="80" y="${235 - a * s}" width="${a * s}" height="${a * s}" fill="rgba(158,212,60,.35)"/>`;
        for (let i = 0; i <= b; i++) h += U.line(80 + i * s, 15, 80 + i * s, 235, '#94a3b8', i % b ? 1 : 2.5) + U.line(80, 15 + i * s, 300, 15 + i * s, '#94a3b8', i % b ? 1 : 2.5);
        const F = (n, d) => `${n}/${d}`;
        h += U.text(70, 235 - a * s / 2, F(a, b), '#fcd34d', 16, 'end') + U.text(350, 90, U.t(`${a * a} of the ${b * b} blocks`, `${a * a} van die ${b * b} blokkies`), '#c3e56f', 18, 'start') + U.text(350, 125, `(${F(a, b)})² = ${F(a * a, b * b)}`, '#e2e8f0', 20, 'start') + U.text(350, 160, `√(${F(a * a, b * b)}) = ${F(a, b)}`, '#e2e8f0', 20, 'start');
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'l').innerHTML = `<li>(${F(a, b)})³ = ${F(a, b)} × ${F(a, b)} × ${F(a, b)} = ${F(a ** 3, b ** 3)}</li><li>∛(${F(a ** 3, b ** 3)}) = ${F(a, b)}<span class="why">${a < b ? U.t('The fraction is smaller than 1, so its square is smaller than the fraction itself.', 'Die breuk is kleiner as 1, so sy kwadraat is kleiner as die breuk self.') : U.t('1 squared and 1 cubed are both 1.', '1 kwadraat en 1 tot die mag 3 is albei 1.')}</span></li>`;
      };
      root.querySelector('.g8-row').oninput = draw; draw();
      let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 6; const b = U.pick([3, 5, 7, 9]), a = U.pick([1, 2, 4].filter(x => x < b && U.gcd(x, b) === 1)), d = U.rnd(2, 9), T = U.t('Work out', 'Bereken');
        if (n === 0) return { q: `${T} (${a}/${b})²`, a: a * a / b / b, s: `${a * a}/${b * b}`, ex: `${a}² = ${a * a}, ${b}² = ${b * b}: ${a * a}/${b * b}` };
        if (n === 1) return { q: `${T} √(${a * a}/${b * b})`, a: a / b, s: `${a}/${b}`, ex: `√${a * a} = ${a}, √${b * b} = ${b}: ${a}/${b}` };
        if (n === 2) return { q: `${T} (0,${d})²`, a: d * d / 100, ex: U.t(`${d}² = ${d * d}, and the answer needs 2 decimal places: ${U.fmt(d * d / 100)}`, `${d}² = ${d * d}, en die antwoord het 2 desimale plekke nodig: ${U.fmt(d * d / 100)}`) };
        if (n === 3) return { q: `${T} (−1/${d > 5 ? 5 : d})³`, a: -1 / (d > 5 ? 5 : d) ** 3, s: `−1/${(d > 5 ? 5 : d) ** 3}`, ex: U.t('Three negative factors give a negative answer: ', 'Drie negatiewe faktore gee ’n negatiewe antwoord: ') + `−1/${(d > 5 ? 5 : d) ** 3}` };
        if (n === 4) return { q: `${T} √${U.fmt(d * d / 100, 2)}`, a: d / 10, ex: `√(${d * d}/100) = ${d}/10 = ${U.fmt(d / 10)}` };
        const r = U.rnd(2, 3), w = U.pick([[9, 4, '2 1/4'], [25, 16, '1 9/16'], [49, 9, '5 4/9'], [25, 4, '6 1/4']]), x = Math.sqrt(w[0]), y = Math.sqrt(w[1]);
        return { q: `${T} √(${w[2]})`, a: x / y, s: `${x}/${y}`, ex: `${w[2]} = ${w[0]}/${w[1]}; √(${w[0]}/${w[1]}) = ${x}/${y}` };
      }, U.t('Your turn (type a fraction as 4/9)', 'Jou beurt (tik ’n breuk as 4/9)'));
    });

  /* 302 Percentages */
  K.add(302,
    ['Percentage Bar', 'Set the original amount and the change. The first bar is always 100%.'],
    ['Persentasiestaaf', 'Stel die oorspronklike bedrag en die verandering. Die eerste staaf is altyd 100%.'],
    (root, U) => {
      root.innerHTML = K.row(K.slider('o', U.t('Original', 'Oorspronklik'), 100, 1000, 400, 50) + K.slider('c', U.t('Change', 'Verandering'), -50, 50, 20, 5)) + K.stage(640, 130) + '<ul class="g8-steps" data-k="l"></ul>';
      const draw = () => {
        const o = K.val(root, U, 'o'), c = K.val(root, U, 'c', v => (v > 0 ? '+' : '') + U.fmt(v) + '%'), n = o * (100 + c) / 100, W = 360, w = W * (100 + c) / 100;
        U.q(root, 'svg').innerHTML = `<rect x="20" y="14" width="${W}" height="34" rx="4" fill="#38bdf8"/><rect x="20" y="72" width="${w}" height="34" rx="4" fill="${c < 0 ? '#fb7185' : '#9ed43c'}"/>` + U.line(20 + W, 8, 20 + W, 116, '#fcd34d', 2, 'stroke-dasharray="6 4"') + U.text(30, 37, U.fmt(o), '#0b1020', 16, 'start', 'font-weight="800"') + U.text(30, 95, U.fmt(n), '#0b1020', 16, 'start', 'font-weight="800"') + U.text(20 + W + 10, 37, '100%', '#7dd3fc', 16, 'start') + U.text(Math.max(20 + W, 20 + w) + 10, 95, 100 + c + '%', '#e2e8f0', 16, 'start');
        U.q(root, 'l').innerHTML = `<li>${U.t('New amount', 'Nuwe bedrag')} = ${U.fmt(o)} × ${U.fmt((100 + c) / 100)} = ${U.fmt(n)}</li><li>${U.t('Change', 'Verandering')} = ${U.fmt(n)} − ${U.fmt(o)} = ${U.fmt(n - o)}</li><li>${U.t('Percentage change', 'Persentasieverandering')} = ${U.fmt(n - o)} ÷ ${U.fmt(o)} × 100% = ${U.fmt(c)}%<span class="why">${U.t('Always divide by the original amount.', 'Deel altyd deur die oorspronklike bedrag.')}</span></li>`;
      };
      root.querySelector('.g8-row').oninput = draw; draw();
      let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 4; const p = U.rnd(3, 17) * 5, w = U.rnd(2, 20) * 20;
        if (n === 0) return { q: U.t(`What is ${p}% of R${w}?`, `Wat is ${p}% van R${w}?`), a: p * w / 100, ex: `${U.fmt(p / 100)} × ${w} = ${U.fmt(p * w / 100)}` };
        if (n === 1) return { q: U.t(`Write ${p * w / 100 === Math.round(p * w / 100) ? p * w / 100 : p / 5} out of ${p * w / 100 === Math.round(p * w / 100) ? w : 20} as a percentage.`, `Skryf ${p * w / 100 === Math.round(p * w / 100) ? p * w / 100 : p / 5} uit ${p * w / 100 === Math.round(p * w / 100) ? w : 20} as ’n persentasie.`), a: p, unit: '%', ex: p * w / 100 === Math.round(p * w / 100) ? `${p * w / 100} ÷ ${w} × 100% = ${p}%` : `${p / 5} ÷ 20 × 100% = ${p}%` };
        const c = U.pick([5, 10, 15, 20, 25, 30, 40]) * (n === 2 ? 1 : -1), m = w * (100 + c) / 100;
        return { q: U.t(`A price changes from R${w} to R${U.fmt(m)}. What is the percentage change? (Use − for a decrease.)`, `’n Prys verander van R${w} na R${U.fmt(m)}. Wat is die persentasieverandering? (Gebruik − vir ’n afname.)`), a: c, unit: '%', ex: `${U.fmt(m)} − ${w} = ${U.fmt(m - w)}; ${U.fmt(m - w)} ÷ ${w} × 100% = ${U.fmt(c)}%` };
      });
    });

  /* 401 Simplifying with several laws */
  K.add(401,
    ['One Law per Line', 'Simplify the expression one step at a time. Choose the line that follows. The wrong ones are mistakes learners often make.'],
    ['Een wet per reël', 'Vereenvoudig die uitdrukking een stap op ’n slag. Kies die reël wat volg. Die verkeerdes is foute wat leerders dikwels maak.'],
    (root, U) => K.guide(root, U, [
      { q: '(3a²)² × 2a⁻³ ÷ 6a⁻¹', end: '3a²', steps: [
        { opts: ['9a⁴ × 2a⁻³ ÷ 6a⁻¹', '3a⁴ × 2a⁻³ ÷ 6a⁻¹', '9a⁴ × 2a⁻³ ÷ 36a⁻¹'], why: U.t('(ab)ⁿ = aⁿbⁿ: square the 3 as well as the a².', '(ab)ⁿ = aⁿbⁿ: kwadreer die 3 sowel as die a².'), hint: U.t('The power outside the bracket works on every factor inside, and only on those.', 'Die mag buite die hakie werk op elke faktor daarbinne, en net op dié.') },
        { opts: ['18a ÷ 6a⁻¹', '18a⁻¹² ÷ 6a⁻¹', '11a ÷ 6a⁻¹'], why: U.t('Multiply the numbers, add the exponents: 4 + (−3) = 1.', 'Vermenigvuldig die getalle, tel die eksponente op: 4 + (−3) = 1.'), hint: U.t('Same base, multiplying: add the exponents. Multiply the numbers.', 'Dieselfde grondtal, vermenigvuldig: tel die eksponente op. Vermenigvuldig die getalle.') },
        { opts: ['3a²', '3a⁰', '12a²'], why: U.t('Divide the numbers, subtract the exponents: 1 − (−1) = 2.', 'Deel die getalle, trek die eksponente af: 1 − (−1) = 2.'), hint: U.t('1 − (−1) is not 0, and 18 is divided by 6.', '1 − (−1) is nie 0 nie, en 18 word deur 6 gedeel.') }] },
      { q: '(2x²y)³ ÷ 4x⁴y⁵', end: '2x²/y²', steps: [
        { opts: ['8x⁶y³ ÷ 4x⁴y⁵', '6x⁶y³ ÷ 4x⁴y⁵', '8x⁵y³ ÷ 4x⁴y⁵'], why: U.t('2³ = 8 and (x²)³ = x⁶.', '2³ = 8 en (x²)³ = x⁶.'), hint: U.t('A power of a power: multiply the exponents. 2³ is not 6.', '’n Mag van ’n mag: vermenigvuldig die eksponente. 2³ is nie 6 nie.') },
        { opts: ['2x²y⁻²', '2x²y²', '4x²y⁻²'], why: U.t('8 ÷ 4 = 2, x⁶⁻⁴ = x² and y³⁻⁵ = y⁻².', '8 ÷ 4 = 2, x⁶⁻⁴ = x² en y³⁻⁵ = y⁻².'), hint: U.t('Subtract in this order: top exponent minus bottom exponent.', 'Trek in hierdie volgorde af: boonste eksponent minus onderste eksponent.') },
        { opts: ['2x²/y²', '−2x²y²', '1/(2x²y²)'], why: U.t('a⁻ⁿ = 1/aⁿ: only the y² moves to the bottom.', 'a⁻ⁿ = 1/aⁿ: net die y² skuif na onder.'), hint: U.t('A negative exponent does not make the term negative.', '’n Negatiewe eksponent maak nie die term negatief nie.') }] },
      { q: '5⁰ + (3/4)⁻²', end: '2 7/9', steps: [
        { opts: ['1 + (3/4)⁻²', '0 + (3/4)⁻²', '5 + (3/4)⁻²'], why: U.t('Any number except 0 to the power 0 is 1.', 'Enige getal behalwe 0 tot die mag 0 is 1.') },
        { opts: ['1 + (4/3)²', '1 − (3/4)²', '1 + (3/4)²'], why: U.t('A negative exponent flips the fraction.', '’n Negatiewe eksponent keer die breuk om.') },
        { opts: ['1 + 16/9', '1 + 8/6', '1 + 16/3'], why: U.t('Square the top and the bottom.', 'Kwadreer die teller en die noemer.') },
        { opts: ['25/9 = 2 7/9', '17/9 = 1 8/9', '17/10 = 1 7/10'], why: '1 = 9/9: 9/9 + 16/9 = 25/9.' }] },
      { q: '2ˣ⁺¹ = 32', end: 'x = 4', steps: [
        { opts: ['2ˣ⁺¹ = 2⁵', '2ˣ⁺¹ = 2¹⁶', 'x + 1 = 32'], why: U.t('Write both sides with the same base: 32 = 2⁵.', 'Skryf albei kante met dieselfde grondtal: 32 = 2⁵.') },
        { opts: ['x + 1 = 5', '2(x + 1) = 5', 'x = 5'], why: U.t('The bases are equal, so the exponents are equal.', 'Die grondtalle is gelyk, so die eksponente is gelyk.') },
        { opts: ['x = 4', 'x = 6', 'x = 5'], why: '5 − 1 = 4' }] }
    ]));

  /* 402 Problems with scientific notation */
  K.add(402,
    ['Powers of Ten Line', 'Set two numbers in scientific notation. Every step on the line is 10 times bigger than the one before.'],
    ['Magte-van-tien-lyn', 'Stel twee getalle in wetenskaplike notasie. Elke stap op die lyn is 10 keer groter as die vorige een.'],
    (root, U) => {
      root.innerHTML = K.row(K.slider('a', 'A:', 1, 9.5, 6, .5) + K.slider('m', '× 10ⁿ, n =', -9, 12, 8)) + K.row(K.slider('b', 'B:', 1, 9.5, 3, .5) + K.slider('n', '× 10ⁿ, n =', -9, 12, 5)) + K.stage(640, 130) + '<ul class="g8-steps" data-k="l"></ul>';
      const norm = (c, e) => { while (c >= 10) { c /= 10; e++; } while (c < 1) { c *= 10; e--; } return [+c.toFixed(3), e]; };
      const draw = () => {
        const [a, m, b, n] = ['a', 'm', 'b', 'n'].map(k => K.val(root, U, k)), X = (c, e) => 40 + (e + Math.log10(c) + 9) / 22 * 560; let h = U.line(30, 70, 610, 70, '#94a3b8', 3);
        for (let e = -9; e <= 13; e++) h += U.line(X(1, e), 64, X(1, e), 76, '#94a3b8') + (e % 3 ? '' : U.text(X(1, e), 98, '10' + K.sup(e), '#94a3b8', 14));
        h += U.circle(X(a, m), 70, 8, '#38bdf8') + U.text(X(a, m), 48, 'A', '#38bdf8', 18) + U.circle(X(b, n), 70, 8, '#fb923c') + U.text(X(b, n), 28, 'B', '#fb923c', 18); U.q(root, 'svg').innerHTML = h;
        const big = m === n ? (a === b ? '=' : a > b ? '>' : '<') : m > n ? '>' : '<', P = norm(a * b, m + n), Q = norm(a / b, m - n), st = (c, e, N) => +c.toFixed(3) === N[0] && e === N[1] ? K.sci(U, ...N) : `${U.fmt(+c.toFixed(3))} × 10${K.sup(e)} = <b>${K.sci(U, ...N)}</b>`;
        U.q(root, 'l').innerHTML = `<li>A ${big} B<span class="why">${m === n ? U.t('The powers of 10 are equal, so compare the first parts.', 'Die magte van 10 is gelyk, so vergelyk die eerste dele.') : U.t('The bigger power of 10 is the bigger number.', 'Die groter mag van 10 is die groter getal.')}</span></li>
          <li>A × B = (${U.fmt(a)} × ${U.fmt(b)}) × 10${K.sup(m)}⁺${n < 0 ? '⁽' + K.sup(n) + '⁾' : K.sup(n)} = ${st(a * b, m + n, P)}</li><li>A ÷ B = (${U.fmt(a)} ÷ ${U.fmt(b)}) × 10${K.sup(m)}⁻${n < 0 ? '⁽' + K.sup(n) + '⁾' : K.sup(n)} = ${Math.abs(Q[0] - a / b * (Q[1] === m - n ? 1 : 10)) > 1e-9 ? '≈ ' : ''}${st(a / b, m - n, Q)}</li>`;
      };
      root.querySelectorAll('.g8-row').forEach(r => { r.oninput = draw; }); draw();
      let k = -1;
      K.ask(root, U, () => {
        k = (k + 1) % 4; const c = U.rnd(12, 89) / 10, e = U.rnd(3, 9), f = U.rnd(2, 5), g = U.rnd(2, 4);
        if (k === 0) return { q: `${U.fmt(c * 10)} × 10${K.sup(e)} = ${U.fmt(c)} × 10ⁿ. n = ?`, a: e + 1, ex: U.t(`The first part became 10 times smaller, so the power is one more: 10${K.sup(e + 1)}.`, `Die eerste deel het 10 keer kleiner geword, so die mag is een meer: 10${K.sup(e + 1)}.`) };
        if (k === 1) return { q: `(${f * g} × 10${K.sup(e + f)}) ÷ (${f} × 10${K.sup(f)}) = ${g} × 10ⁿ. n = ?`, a: e, ex: `${e + f} − ${f} = ${e}` };
        if (k === 2) { const s = U.rnd(2, 9); return { q: U.t(`Light travels 3 × 10⁵ km per second. How many seconds does it take to travel ${K.sci(U, 3 * s >= 10 ? 3 * s / 10 : 3 * s, 3 * s >= 10 ? 6 : 5)} km?`, `Lig beweeg 3 × 10⁵ km per sekonde. Hoeveel sekondes neem dit om ${K.sci(U, 3 * s >= 10 ? 3 * s / 10 : 3 * s, 3 * s >= 10 ? 6 : 5)} km te beweeg?`), a: s, unit: 's', ex: `${3 * s} × 10⁵ ÷ (3 × 10⁵) = ${s}` }; }
        return { q: `(${U.fmt(c)} × 10${K.sup(-e)}) × (1 × 10${K.sup(f)}) = ${U.fmt(c)} × 10ⁿ. n = ?`, a: f - e, ex: `${U.fmt(-e)} + ${f} = ${U.fmt(f - e)}` };
      });
    });

  /* 501 Geometric patterns */
  K.add(501,
    ['Grow or Shrink', 'Choose the first term a and the rule. The bars show the first seven terms.'],
    ['Groei of krimp', 'Kies die eerste term a en die reël. Die stawe wys die eerste sewe terme.'],
    (root, U) => {
      const RU = [['x2', '× 2', x => x * 2, 2], ['x3', '× 3', x => x * 3, 3], ['h', '× ½', x => x / 2, .5], ['p', '+ 5', x => x + 5], ['m', '− 4', x => x - 4]]; let r = RU[0];
      root.innerHTML = K.tabs(RU.map(x => [x[0], x[1]])) + K.row(K.slider('a', 'a', 1, 64, 3)) + K.stage(640, 240) + K.out();
      const draw = () => {
        const a = K.val(root, U, 'a'), T = [a]; for (let i = 1; i < 7; i++) T.push(r[2](T[i - 1]));
        const hi = Math.max(0, ...T), lo = Math.min(0, ...T), sc = 165 / (hi - lo), base = 28 + hi * sc; let h = U.line(30, base, 610, base, '#94a3b8');
        T.forEach((v, i) => { const x = 45 + i * 82, y = v >= 0 ? base - v * sc : base; h += `<rect x="${x}" y="${y}" width="52" height="${Math.max(1, Math.abs(v) * sc)}" rx="4" fill="${r[3] ? '#9ed43c' : '#38bdf8'}"/>` + U.text(x + 26, v >= 0 ? y - 6 : y + Math.abs(v) * sc + 17, U.fmt(+v.toFixed(3)), '#e2e8f0', 14) + U.text(x + 26, 232, `T${'₁₂₃₄₅₆₇'[i]}`, '#94a3b8', 14); });
        U.q(root, 'svg').innerHTML = h;
        U.say(U.q(root, 'out'), '', r[3] ? U.t(`Constant <b>ratio</b>: every term ÷ the one before is ${r[3] === .5 ? '½' : r[3]}. This is a geometric pattern: Tₙ = ${a} × ${r[3] === .5 ? '(½)' : r[3]}ⁿ⁻¹.`, `Konstante <b>verhouding</b>: elke term ÷ die vorige een is ${r[3] === .5 ? '½' : r[3]}. Dit is ’n meetkundige patroon: Tₙ = ${a} × ${r[3] === .5 ? '(½)' : r[3]}ⁿ⁻¹.`)
          : U.t(`Constant <b>difference</b>: ${r[1]} every time. This is a linear pattern: Tₙ = ${K.lin(U, r[2](0), a - r[2](0)).replace('x', 'n')}.`, `Konstante <b>verskil</b>: ${r[1]} elke keer. Dit is ’n lineêre patroon: Tₙ = ${K.lin(U, r[2](0), a - r[2](0)).replace('x', 'n')}.`));
      };
      K.onTabs(root, k => { r = RU.find(x => x[0] === k); draw(); }); U.q(root, 'a').oninput = draw; draw();
      let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 4; const a = U.rnd(2, 6), q = U.rnd(2, 4), T = [0, 1, 2, 3].map(i => a * q ** i), S = T.join('; ') + '; …';
        if (n === 0) return { q: U.t(`What is the constant ratio of ${S}`, `Wat is die konstante verhouding van ${S}`), a: q, ex: `${T[1]} ÷ ${T[0]} = ${q}` };
        if (n === 1) return { q: U.t(`Find T₆ of ${S}`, `Vind T₆ van ${S}`), a: a * q ** 5, ex: `T₆ = ${a} × ${q}⁵ = ${a} × ${U.fmt(q ** 5)} = ${U.fmt(a * q ** 5)}` };
        if (n === 2) { const h = U.pick([48, 80, 96, 160]); return { q: U.t(`A ball drops from ${h} cm. Every bounce is half as high as the one before: ${h}; ${h / 2}; … What is the 5th height, in cm?`, `’n Bal val van ${h} cm. Elke hop is half so hoog soos die vorige een: ${h}; ${h / 2}; … Wat is die 5de hoogte, in cm?`), a: h / 16, unit: 'cm', ex: `${h} × (½)⁴ = ${h} ÷ 16 = ${U.fmt(h / 16)}` }; }
        return { q: U.t(`${S} Which term is ${U.fmt(a * q ** 4)}? n = ?`, `${S} Watter term is ${U.fmt(a * q ** 4)}? n = ?`), a: 5, ex: `${a} × ${q}⁴ = ${U.fmt(a * q ** 4)}, ` + U.t('so n − 1 = 4 and n = 5.', 'so n − 1 = 4 en n = 5.') };
      });
    });

  /* 502 Patterns from pictures */
  K.add(502,
    ['Build the Picture', 'Move the slider to build the pattern. Watch how many are added each time, then complete the rule.'],
    ['Bou die prent', 'Skuif die skuiwer om die patroon te bou. Kyk hoeveel elke keer bykom, en voltooi dan die reël.'],
    (root, U) => {
      const L = (x1, y1, x2, y2) => U.line(x1, y1, x2, y2, '#fcd34d', 5, 'stroke-linecap="round"');
      const P = {
        sq: { m: 3, c: 1, n: U.t('matches', 'vuurhoutjies'), d: n => { let h = L(90, 60, 90, 130); for (let i = 0; i < n; i++) { const x = 90 + i * 74; h += L(x + 4, 56, x + 70, 56) + L(x + 4, 134, x + 70, 134) + L(x + 74, 60, x + 74, 130); } return h; } },
        tr: { m: 2, c: 1, n: U.t('matches', 'vuurhoutjies'), d: n => { let h = L(90, 135, 125, 62); for (let i = 0; i < n; i++) { const u = i % 2, x = 90 + i * 37; h += u ? L(x + 4, 58, x + 70, 58) + L(x + 74, 62, x + 38, 135) : L(x + 4, 139, x + 70, 139) + L(x + 37, 62, x + 74, 135); } return h; } },
        hx: { m: 5, c: 1, n: U.t('matches', 'vuurhoutjies'), d: n => { let h = L(90, 75, 90, 122); for (let i = 0; i < n; i++) { const x = 90 + i * 76; h += L(x + 3, 71, x + 36, 50) + L(x + 41, 50, x + 73, 71) + L(x + 3, 126, x + 36, 147) + L(x + 41, 147, x + 73, 126) + L(x + 76, 75, x + 76, 122); } return h; } },
        ta: { m: 2, c: 2, n: U.t('chairs', 'stoele'), d: n => { let h = ''; for (let i = 0; i < n; i++) { const x = 100 + i * 72; h += `<rect x="${x}" y="70" width="70" height="56" fill="rgba(56,189,248,.25)" stroke="#38bdf8" stroke-width="2"/>` + U.circle(x + 35, 54, 9, '#fcd34d') + U.circle(x + 35, 142, 9, '#fcd34d'); } return h + U.circle(84, 98, 9, '#fcd34d') + U.circle(100 + n * 72 + 14, 98, 9, '#fcd34d'); } }
      };
      let k = 'sq', seen = {};
      root.innerHTML = K.tabs([['sq', U.t('Squares', 'Vierkante')], ['tr', U.t('Triangles', 'Driehoeke')], ['hx', U.t('Hexagons', 'Seshoeke')], ['ta', U.t('Tables and chairs', 'Tafels en stoele')]]) + K.row(K.slider('n', 'n', 1, 6, 1)) + K.stage(640, 190) + '<div class="g8-scroll" data-k="tb"></div>' + K.row(`<span class="g8-mono">Tₙ = </span><input class="g8-in" data-k="m" aria-label="${U.t('number in front of n', 'getal voor n')}" autocomplete="off"><span class="g8-mono">n + </span><input class="g8-in" data-k="c" aria-label="${U.t('number to add', 'getal om by te tel')}" autocomplete="off">${K.btn('chk', U.t('Check the rule', 'Kontroleer die reël'))}`) + K.out();
      const q = x => U.q(root, x);
      const draw = () => { const n = K.val(root, U, 'n'), p = P[k]; seen[n] = 1; q('svg').innerHTML = p.d(n) + U.text(320, 180, `n = ${n}: ${p.m * n + p.c} ${p.n}`, '#e2e8f0', 16); q('tb').innerHTML = `<table class="g8-table"><tr><th>n</th>${[1, 2, 3, 4, 5, 6].map(i => `<td>${i}</td>`).join('')}</tr><tr><th>Tₙ</th>${[1, 2, 3, 4, 5, 6].map(i => `<td${i === n ? ' class="hi"' : ''}>${seen[i] ? p.m * i + p.c : '?'}</td>`).join('')}</tr></table>`; };
      const reset = () => { seen = {}; q('m').value = q('c').value = ''; U.say(q('out'), '', U.t('How many are added every time? That number goes in front of n.', 'Hoeveel kom elke keer by? Daardie getal kom voor n.')); draw(); };
      q('chk').onclick = () => { const p = P[k], m = U.num(q('m').value) === p.m, c = U.num(q('c').value) === p.c; U.say(q('out'), m && c ? 'good' : 'bad', m && c ? `${U.ok}Tₙ = ${p.m}n + ${p.c}. T₅₀ = ${p.m} × 50 + ${p.c} = ${p.m * 50 + p.c}` : U.no + (m ? U.t(`Test n = 1: ${p.m} × 1 plus what gives ${p.m + p.c}?`, `Toets n = 1: ${p.m} × 1 plus wat gee ${p.m + p.c}?`) : U.t('Look in the table: how much does Tₙ grow when n grows by 1?', 'Kyk in die tabel: hoeveel groei Tₙ as n met 1 groei?'))); };
      let ask; K.onTabs(root, x => { k = x; reset(); ask.next(); }); q('n').oninput = draw; reset();
      ask = K.ask(root, U, () => { const p = P[k], n = U.rnd(12, 40); return { q: U.t(`Which picture in this pattern uses exactly ${p.m * n + p.c} ${p.n}? n = ?`, `Watter prent in hierdie patroon gebruik presies ${p.m * n + p.c} ${p.n}? n = ?`), a: n, ex: `${p.m}n + ${p.c} = ${p.m * n + p.c}; ${p.m}n = ${p.m * n}; n = ${n}` }; });
      const go = d => { q('m').value = P[k].m; q('c').value = P[k].c + d; q('chk').click(); return q('out').className; }, ks = Object.keys(P);
      K.hook(root, { name: 'rule', count: 4, next: () => root.querySelector(`[data-tab="${ks[(ks.indexOf(k) + 1) % 4]}"]`).click(), right: () => go(0), wrong: () => go(1) });
    });
})();
