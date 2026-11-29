/* Math Magician Grade 8 — sims for chapters 1–7 (whole numbers, integers,
   exponents, functions, algebraic expressions, equations). See sims.js. */
(function () {
  'use strict';
  const S = window.MMSims8;
  if (!S) return;

  // ── shared: property tester (102 whole numbers, 207 integers) ────────────
  function propTester(root, L, U, ints) {
    root.innerHTML = `
      <div class="g8-row"><label>${L.op} <select class="g8-sel" data-k="op"><option value="+">+</option><option value="−">−</option><option value="×">×</option><option value="÷">÷</option></select></label>
        <span data-k="props"></span></div>
      <div class="g8-row">a <input class="g8-in" data-k="a" value="${ints ? -6 : 12}"> b <input class="g8-in" data-k="b" value="${ints ? 4 : 4}"> <span data-k="cwrap">c <input class="g8-in" data-k="c" value="${ints ? -2 : 2}"></span>
        <button class="g8-btn ghost" data-k="rand">${L.random}</button></div>
      <ul class="g8-steps" data-k="out"></ul><div class="g8-out" data-k="verdict"></div>`;
    const props = [['comm', L.comm], ['assoc', L.assoc]].concat(ints ? [['dist', L.dist]] : []);
    U.q(root, 'props').innerHTML = props.map(([k, t], i) => `<button class="g8-btn ghost" data-p="${k}" aria-pressed="${i === 0}">${t}</button>`).join(' ');
    let prop = 'comm';
    const f = (o, x, y) => o === '+' ? x + y : o === '−' ? x - y : o === '×' ? x * y : (y === 0 ? NaN : x / y);
    function draw() {
      const op = U.q(root, 'op').value, a = U.num(U.q(root, 'a').value), b = U.num(U.q(root, 'b').value), c = U.num(U.q(root, 'c').value);
      U.q(root, 'cwrap').style.display = prop === 'comm' ? 'none' : '';
      U.q(root, 'op').disabled = prop === 'dist';
      const out = U.q(root, 'out'), v = U.q(root, 'verdict');
      if ([a, b].some(isNaN) || (prop !== 'comm' && isNaN(c))) { out.innerHTML = ''; v.className = 'g8-out bad'; v.textContent = L.numbers; return; }
      const B = U.br, F = n => isNaN(n) ? L.undef : U.fmt(+n.toFixed(4));
      let l, r, lt, rt;
      if (prop === 'comm') { l = f(op, a, b); r = f(op, b, a); lt = `${B(a)} ${op} ${B(b)} = ${F(l)}`; rt = `${B(b)} ${op} ${B(a)} = ${F(r)}`; }
      else if (prop === 'assoc') { const ab = f(op, a, b), bc = f(op, b, c); l = f(op, ab, c); r = f(op, a, bc); lt = `(${B(a)} ${op} ${B(b)}) ${op} ${B(c)} = ${F(ab)} ${op} ${B(c)} = ${F(l)}`; rt = `${B(a)} ${op} (${B(b)} ${op} ${B(c)}) = ${B(a)} ${op} ${F(bc)} = ${F(r)}`; }
      else { l = a * (b + c); r = a * b + a * c; lt = `${B(a)} × (${B(b)} + ${B(c)}) = ${B(a)} × ${F(b + c)} = ${F(l)}`; rt = `${B(a)} × ${B(b)} + ${B(a)} × ${B(c)} = ${F(a * b)} + ${B(a * c)} = ${F(r)}`; }
      out.innerHTML = `<li>${lt}</li><li>${rt}</li>`;
      const same = !isNaN(l) && !isNaN(r) && Math.abs(l - r) < 1e-9;
      v.className = 'g8-out ' + (same ? 'good' : 'bad');
      const name = props.find(p => p[0] === prop)[1];
      v.innerHTML = same ? L.same(name, prop === 'dist' ? '×' : op) : L.diff(name, op);
    }
    root.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.p) { prop = t.dataset.p; root.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', x === t)); if (prop === 'dist') U.q(root, 'op').value = '×'; }
      if (t.dataset.k === 'rand') { ['a', 'b', 'c'].forEach(k => { U.q(root, k).value = ints ? U.pick([-1, 1]) * U.rnd(1, 9) : U.rnd(2, 20); }); }
      draw();
    });
    root.addEventListener('input', draw); root.addEventListener('change', draw);
    draw();
  }
  const propEN = {
    op: 'Operation', random: 'Random numbers', comm: 'Commutative (swap order)', assoc: 'Associative (move brackets)', dist: 'Distributive',
    numbers: 'Type a number in every box.', undef: 'undefined',
    same: (p, o) => `✓ Both sides are equal here. The <b>${p}</b> property holds for ${o}. Try other numbers — it always works for ${o}.`,
    diff: (p, o) => `✗ The two sides are different, so the <b>${p}</b> property does <b>not</b> hold for ${o}. One counter-example is enough to show that.`
  };
  const propAF = {
    op: 'Bewerking', random: 'Lukrake getalle', comm: 'Kommutatief (ruil om)', assoc: 'Assosiatief (skuif hakies)', dist: 'Distributief',
    numbers: 'Tik ’n getal in elke blokkie.', undef: 'ongedefinieer',
    same: (p, o) => `✓ Albei kante is hier gelyk. Die <b>${p}</b> eienskap geld vir ${o}. Probeer ander getalle — dit werk altyd vir ${o}.`,
    diff: (p, o) => `✗ Die twee kante verskil, dus geld die <b>${p}</b> eienskap <b>nie</b> vir ${o} nie. Een teenvoorbeeld is genoeg om dit te wys.`
  };

  /* 102 Properties of whole numbers */
  S.add(102, {
    en: Object.assign({ title: 'Property Tester', how: 'Pick an operation and a property, then test it with your own numbers. Which operations pass every test?' }, propEN),
    af: Object.assign({ title: 'Eienskap-toetser', how: 'Kies ’n bewerking en ’n eienskap, en toets dit met jou eie getalle. Watter bewerkings slaag elke toets?' }, propAF),
    build: (root, L, U) => propTester(root, L, U, false)
  });

  /* 207 Properties with integers */
  S.add(207, {
    en: Object.assign({ title: 'Property Tester with Integers', how: 'Test the properties with negative numbers too. Then try the distributive property: a × (b + c) = a × b + a × c.' }, propEN),
    af: Object.assign({ title: 'Eienskap-toetser met heelgetalle', how: 'Toets die eienskappe ook met negatiewe getalle. Probeer dan die distributiewe eienskap: a × (b + c) = a × b + a × c.' }, propAF),
    build: (root, L, U) => propTester(root, L, U, true)
  });

  /* 103 Calculation techniques: compensation on a number line */
  S.add(103, {
    en: { title: 'Round and Compensate', how: 'Adding or subtracting a number close to a round number? Use the round number, then fix the difference.', newp: 'New sum', add: 'Add', sub: 'Subtract',
      step1: (n, r) => `${n} is close to ${r}.`, step2: (a, o, r, v) => `${a} ${o} ${r} = ${v}`, fix: (d, o) => `You used ${d} too much, so ${o} ${d} again.`, fix2: (d, o) => `You used ${d} too little, so ${o} ${d} more.` },
    af: { title: 'Rond af en kompenseer', how: 'Tel of trek jy ’n getal naby ’n ronde getal by of af? Gebruik die ronde getal en maak dan die verskil reg.', newp: 'Nuwe som', add: 'Tel op', sub: 'Trek af',
      step1: (n, r) => `${n} is naby aan ${r}.`, step2: (a, o, r, v) => `${a} ${o} ${r} = ${v}`, fix: (d, o) => `Jy het ${d} te veel gebruik, so ${o} weer ${d}.`, fix2: (d, o) => `Jy het ${d} te min gebruik, so ${o} nog ${d}.` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><button class="g8-btn" data-k="add" aria-pressed="true">${L.add}</button><button class="g8-btn ghost" data-k="sub">${L.sub}</button><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-row"><span class="g8-val" style="font-size:22px" data-k="sum"></span></div>
        <div class="g8-stage"><svg viewBox="0 0 640 150" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      let mode = '+', a, n, r;
      function make() {
        a = U.rnd(120, 780); const base = U.pick([100, 200, 300, 400]); const d = U.pick([-3, -2, -1, 1, 2, 3, 4]); r = base; n = base + d;
        if (mode === '−' && n >= a) a += 400;
        draw();
      }
      function draw() {
        const sign = mode, res = sign === '+' ? a + n : a - n, mid = sign === '+' ? a + r : a - r, d = n - r;
        U.q(root, 'sum').textContent = `${a} ${sign} ${n} = ?`;
        const X = v => v === a ? (sign === '+' ? 60 : 580) : v === mid ? (sign === '+' ? 470 : 170) : (sign === '+' ? (res > mid ? 580 : 360) : (res > mid ? 280 : 60)); // schematic, not to scale
        let h = U.line(20, 100, 620, 100, '#94a3b8', 2);
        [a, mid, res].forEach(v => { h += U.line(X(v), 93, X(v), 107, '#e2e8f0') + U.text(X(v), 128, v, '#e2e8f0', 14); });
        const x1 = X(a), x2 = X(mid), x3 = X(res);
        h += `<path d="M${x1} 95 Q${(x1 + x2) / 2} 30 ${x2} 95" fill="none" stroke="#9ed43c" stroke-width="3"/>` + U.text((x1 + x2) / 2, 42, (sign === '+' ? '+' : '−') + r, '#9ed43c', 15);
        if (d) h += `<path d="M${x2} 102 Q${(x2 + x3) / 2} 140 ${x3} 102" fill="none" stroke="#fcd34d" stroke-width="3"/>` + U.text((x2 + x3) / 2, 146, (res > mid ? '+' : '−') + Math.abs(d), '#fcd34d', 14);
        h += U.circle(x3, 100, 6, '#fcd34d');
        U.q(root, 'svg').innerHTML = h;
        const fixOp = res > mid ? '+' : '−';
        const why = (sign === '+') === (d > 0) ? L.fix2(Math.abs(d), fixOp === '+' ? (U.af ? 'tel' : 'add') : (U.af ? 'trek' : 'subtract')) : L.fix(Math.abs(d), fixOp === '+' ? (U.af ? 'tel' : 'add') : (U.af ? 'trek' : 'subtract'));
        U.q(root, 'steps').innerHTML = `<li>${L.step1(n, r)}</li><li>${L.step2(a, sign, r, mid)}</li>` + (d ? `<li>${mid} ${fixOp} ${Math.abs(d)} = <b>${res}</b><span class="why">${why}</span></li>` : '');
      }
      root.addEventListener('click', e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.dataset.k === 'add' || t.dataset.k === 'sub') { mode = t.dataset.k === 'add' ? '+' : '−'; U.q(root, 'add').setAttribute('aria-pressed', mode === '+'); U.q(root, 'sub').setAttribute('aria-pressed', mode === '−'); U.q(root, 'add').className = 'g8-btn' + (mode === '+' ? '' : ' ghost'); U.q(root, 'sub').className = 'g8-btn' + (mode === '−' ? '' : ' ghost'); make(); }
        if (t.dataset.k === 'new') make();
      });
      make();
    }
  });

  /* 104 Simplifying calculations: area model for the distributive property */
  S.add(104, {
    en: { title: 'Break It Apart (Area Model)', how: 'Multiply a number by a two-digit number by splitting it into tens and units. The two rectangles together make the whole product.', a: 'First number', n: 'Second number' },
    af: { title: 'Breek dit op (oppervlakmodel)', how: 'Vermenigvuldig ’n getal met ’n tweesyfergetal deur dit in tiene en ene op te breek. Die twee reghoeke saam is die hele produk.', a: 'Eerste getal', n: 'Tweede getal' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>${L.a} <input type="range" class="g8-range" min="2" max="40" value="7" data-k="a"><span class="g8-val" data-k="av"></span></label>
        <label>${L.n} <input type="range" class="g8-range" min="11" max="99" value="34" data-k="n"><span class="g8-val" data-k="nv"></span></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 240" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw() {
        const a = +U.q(root, 'a').value, n = +U.q(root, 'n').value, t = Math.floor(n / 10) * 10, u = n % 10;
        U.q(root, 'av').textContent = a; U.q(root, 'nv').textContent = n;
        const W = 560, wt = u ? W * t / n : W, wu = W - wt, H = 40 + Math.max(70, Math.min(170, W * a / n));
        let h = `<rect x="50" y="40" width="${wt}" height="${H - 40}" fill="rgba(158,212,60,.28)" stroke="#9ed43c" stroke-width="2"/>`;
        h += U.text(50 + wt / 2, 40 + (H - 40) / 2 + 6, `${a} × ${t} = ${a * t}`, '#ecfccb', 16);
        if (u) { h += `<rect x="${50 + wt}" y="40" width="${wu}" height="${H - 40}" fill="rgba(96,165,250,.28)" stroke="#60a5fa" stroke-width="2"/>`; h += wu > 90 ? U.text(50 + wt + wu / 2, 40 + (H - 40) / 2 + 6, `${a} × ${u} = ${a * u}`, '#dbeafe', 15) : U.text(Math.min(600, 50 + wt + wu / 2), H + 20, `${a} × ${u} = ${a * u}`, '#93c5fd', 14, 'end'); }
        h += U.text(50 + wt / 2, 30, t, '#9ed43c', 15) + (u ? U.text(50 + wt + wu / 2, 30, u, '#60a5fa', 15) : '') + U.text(32, 40 + (H - 40) / 2 + 6, a, '#fcd34d', 16);
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'steps').innerHTML = `<li>${a} × ${n} = ${a} × (${t} + ${u})</li><li>= ${a} × ${t} + ${a} × ${u}</li><li>= ${a * t} + ${a * u} = <b>${a * n}</b></li>`;
      }
      root.addEventListener('input', draw); draw();
    }
  });

  // ── number line used by integers ─────────────────────────────────────
  function numberLine(U, lo, hi, marks) {
    const X = v => 30 + (v - lo) / (hi - lo) * 580;
    let h = U.line(20, 110, 620, 110, '#94a3b8', 2);
    for (let v = lo; v <= hi; v++) {
      const big = v % 5 === 0;
      h += U.line(X(v), big ? 102 : 105, X(v), big ? 118 : 115, v === 0 ? '#fcd34d' : '#cbd5e1', v === 0 ? 3 : 1.5);
      if (big || hi - lo <= 14) h += U.text(X(v), 138, v < 0 ? '−' + (-v) : v, v === 0 ? '#fcd34d' : 'rgba(226,232,240,.75)', 13);
    }
    return { X, h };
  }
  function jump(U, X, from, to, y, col, label) {
    const x1 = X(from), x2 = X(to), top = y - Math.min(70, 18 + Math.abs(x2 - x1) * 0.35);
    return `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${top} ${x2} ${y}" fill="none" stroke="${col}" stroke-width="3"/>` + U.arrow(x2 - (x2 > x1 ? 1 : -1), y - 4, x2, y, col) + (label ? U.text((x1 + x2) / 2, top + 6, label, col, 14) : '');
  }

  /* 201 Counting in integers */
  S.add(201, {
    en: { title: 'Count in Steps', how: 'Choose where to start and the size of each step. Negative steps count backwards, past zero into the negative numbers.', start: 'Start', step: 'Step size', count: 'Number of steps', seq: 'Sequence' },
    af: { title: 'Tel in treë', how: 'Kies waar om te begin en hoe groot elke tree is. Negatiewe treë tel terug, verby nul tot by die negatiewe getalle.', start: 'Begin', step: 'Treegrootte', count: 'Aantal treë', seq: 'Ry' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>${L.start} <input type="range" class="g8-range" min="-15" max="15" value="8" data-k="s"><span class="g8-val" data-k="sv"></span></label>
        <label>${L.step} <input type="range" class="g8-range" min="-5" max="5" value="-3" data-k="d"><span class="g8-val" data-k="dv"></span></label>
        <label>${L.count} <input type="range" class="g8-range" min="1" max="8" value="6" data-k="n"><span class="g8-val" data-k="nv"></span></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 160" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div>`;
      function draw() {
        const s = +U.q(root, 's').value; let d = +U.q(root, 'd').value; const n = +U.q(root, 'n').value;
        if (d === 0) d = 1;
        U.q(root, 'sv').textContent = U.fmt(s); U.q(root, 'dv').textContent = (d > 0 ? '+' : '') + U.fmt(d); U.q(root, 'nv').textContent = n;
        const vals = [s]; for (let i = 0; i < n; i++) vals.push(vals[i] + d);
        const lo = Math.min(-5, ...vals) - 1, hi = Math.max(5, ...vals) + 1;
        const nl = numberLine(U, lo, hi);
        let h = nl.h;
        for (let i = 0; i < n; i++) h += jump(U, nl.X, vals[i], vals[i + 1], 104, d > 0 ? '#9ed43c' : '#f472b6');
        vals.forEach((v, i) => { h += U.circle(nl.X(v), 110, i ? 5 : 7, i ? '#fcd34d' : '#60a5fa'); });
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'out').innerHTML = `${L.seq}: <b>${vals.map(v => U.fmt(v)).join('; ')}</b>`;
      }
      root.addEventListener('input', draw); draw();
    }
  });

  /* 203 Adding integers */
  S.add(203, {
    en: { title: 'Adding on the Number Line', how: 'Start at the first number. Adding a positive number moves right; adding a negative number moves left.',
      exp: (a, b, r) => b >= 0 ? `Start at ${a} and move ${b} to the right: you land on <b>${r}</b>.` : `Start at ${a} and move ${-b} to the left: you land on <b>${r}</b>.` },
    af: { title: 'Optel op die getallelyn', how: 'Begin by die eerste getal. As jy ’n positiewe getal bytel, beweeg jy regs; as jy ’n negatiewe getal bytel, beweeg jy links.',
      exp: (a, b, r) => b >= 0 ? `Begin by ${a} en beweeg ${b} na regs: jy land op <b>${r}</b>.` : `Begin by ${a} en beweeg ${-b} na links: jy land op <b>${r}</b>.` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>a <input type="range" class="g8-range" min="-10" max="10" value="-3" data-k="a"><span class="g8-val" data-k="av"></span></label>
        <label>b <input type="range" class="g8-range" min="-10" max="10" value="7" data-k="b"><span class="g8-val" data-k="bv"></span></label></div>
        <div class="g8-row"><span class="g8-val" style="font-size:22px" data-k="eq"></span></div>
        <div class="g8-stage"><svg viewBox="0 0 640 192" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div>`;
      function draw() {
        const a = +U.q(root, 'a').value, b = +U.q(root, 'b').value, r = a + b;
        U.q(root, 'av').textContent = U.fmt(a); U.q(root, 'bv').textContent = U.fmt(b);
        U.q(root, 'eq').textContent = `${U.br(a)} + ${U.br(b)} = ${U.fmt(r)}`;
        const nl = numberLine(U, Math.min(-5, a, r) - 2, Math.max(5, a, r) + 2);
        let h = nl.h + (a ? U.arrow(nl.X(0), 165, nl.X(a), 165, '#60a5fa', 3) + U.text((nl.X(0) + nl.X(a)) / 2, 182, U.fmt(a), '#60a5fa', 13) : '');
        if (b) h += jump(U, nl.X, a, r, 104, b > 0 ? '#9ed43c' : '#f472b6', (b > 0 ? '+' : '') + U.fmt(b));
        h += U.circle(nl.X(r), 110, 7, '#fcd34d');
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'out').innerHTML = L.exp(U.fmt(a), b, U.fmt(r));
      }
      root.addEventListener('input', draw); draw();
    }
  });

  /* 204 Subtracting integers = adding the opposite */
  S.add(204, {
    en: { title: 'Subtract = Add the Opposite', how: 'Every subtraction can be rewritten as adding the opposite number. Watch both versions land on the same point.',
      rule: (a, b, nb, r) => `${a} − ${b} = ${a} + ${nb} = <b>${r}</b>`, why: 'Subtracting a negative moves you right, because taking away a debt leaves you better off.', why2: 'Subtracting a positive number moves you left.' },
    af: { title: 'Aftrek = tel die teenoorgestelde by', how: 'Elke aftrekking kan as die optel van die teenoorgestelde getal geskryf word. Kyk hoe albei weergawes op dieselfde punt land.',
      rule: (a, b, nb, r) => `${a} − ${b} = ${a} + ${nb} = <b>${r}</b>`, why: 'Om ’n negatiewe getal af te trek, skuif jou na regs: as jy ’n skuld wegneem, is jy beter daaraan toe.', why2: 'Om ’n positiewe getal af te trek, skuif jou na links.' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>a <input type="range" class="g8-range" min="-10" max="10" value="2" data-k="a"><span class="g8-val" data-k="av"></span></label>
        <label>b <input type="range" class="g8-range" min="-10" max="10" value="-5" data-k="b"><span class="g8-val" data-k="bv"></span></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 160" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div>`;
      function draw() {
        const a = +U.q(root, 'a').value, b = +U.q(root, 'b').value, r = a - b;
        U.q(root, 'av').textContent = U.fmt(a); U.q(root, 'bv').textContent = U.fmt(b);
        const nl = numberLine(U, Math.min(-5, a, r) - 2, Math.max(5, a, r) + 2);
        let h = nl.h + U.circle(nl.X(a), 110, 6, '#60a5fa');
        if (b) h += jump(U, nl.X, a, r, 104, b < 0 ? '#9ed43c' : '#f472b6', `+ ${U.br(-b)}`);
        h += U.circle(nl.X(r), 110, 7, '#fcd34d');
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'out').innerHTML = L.rule(U.br(a), U.br(b), U.br(-b), U.fmt(r)) + (b ? '<br>' + (b < 0 ? L.why : L.why2) : '');
      }
      root.addEventListener('input', draw); draw();
    }
  });

  /* 206 Sign rules for × and ÷ */
  S.add(206, {
    en: { title: 'Sign Rules for × and ÷', how: 'Choose the signs and the operation. Same signs give a positive answer; different signs give a negative answer.', first: 'First number', second: 'Second number', pos: 'positive', neg: 'negative',
      same: 'Same signs → positive answer.', diff: 'Different signs → negative answer.', try: 'Now try some:' },
    af: { title: 'Tekenreëls vir × en ÷', how: 'Kies die tekens en die bewerking. Dieselfde tekens gee ’n positiewe antwoord; verskillende tekens gee ’n negatiewe antwoord.', first: 'Eerste getal', second: 'Tweede getal', pos: 'positief', neg: 'negatief',
      same: 'Dieselfde tekens → positiewe antwoord.', diff: 'Verskillende tekens → negatiewe antwoord.', try: 'Probeer nou ’n paar:' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${L.first}: <button class="g8-btn ghost" data-s="a">+</button> &nbsp; ${L.second}: <button class="g8-btn ghost" data-s="b">−</button> &nbsp; <button class="g8-btn ghost" data-s="op">×</button></div>
        <div class="g8-row"><span class="g8-val" style="font-size:24px" data-k="eq"></span></div><div class="g8-out" data-k="out"></div>
        <table class="g8-table" data-k="grid"></table><p class="g8-how" style="margin-top:12px">${L.try}</p><div data-k="prac"></div>`;
      let sa = 1, sb = -1, op = '×';
      const grid = U.q(root, 'grid');
      function draw() {
        root.querySelector('[data-s="a"]').textContent = sa > 0 ? '+' : '−';
        root.querySelector('[data-s="b"]').textContent = sb > 0 ? '+' : '−';
        root.querySelector('[data-s="op"]').textContent = op;
        const m = U.rnd(2, 9), n = U.rnd(2, 9), A = sa * (op === '×' ? m : m * n), B = sb * n, R = op === '×' ? A * B : A / B;
        U.q(root, 'eq').textContent = `${U.br(A)} ${op} ${U.br(B)} = ${U.fmt(R)}`;
        U.q(root, 'out').className = 'g8-out';
        U.q(root, 'out').innerHTML = sa === sb ? L.same : L.diff;
        grid.innerHTML = `<tr><th>${op}</th><th>+</th><th>−</th></tr><tr><th>+</th><td class="${sa > 0 && sb > 0 ? 'hi' : ''}">+</td><td class="${sa > 0 && sb < 0 ? 'hi' : ''}">−</td></tr><tr><th>−</th><td class="${sa < 0 && sb > 0 ? 'hi' : ''}">−</td><td class="${sa < 0 && sb < 0 ? 'hi' : ''}">+</td></tr>`;
      }
      root.addEventListener('click', e => {
        const t = e.target.closest('[data-s]'); if (!t) return;
        if (t.dataset.s === 'a') sa = -sa; else if (t.dataset.s === 'b') sb = -sb; else op = op === '×' ? '÷' : '×';
        draw();
      });
      draw();
      U.practice(U.q(root, 'prac'), L, () => {
        const o = U.pick(['×', '÷']), m = U.rnd(2, 12), n = U.rnd(2, 9), s1 = U.pick([1, -1]), s2 = U.pick([1, -1]);
        const A = s1 * (o === '×' ? m : m * n), B = s2 * n, R = o === '×' ? A * B : A / B;
        return { prompt: `${U.br(A)} ${o} ${U.br(B)} = ?`, answer: R, explain: `${U.br(A)} ${o} ${U.br(B)} = <b>${U.fmt(R)}</b> (${s1 === s2 ? L.same : L.diff})` };
      });
    }
  });

  /* 303 Mixed operations with exponents: step through BODMAS */
  S.add(303, {
    en: { title: 'Powers First — Step by Step', how: 'Choose an expression and reveal one step at a time. Brackets first, then powers and roots, then × and ÷, then + and −.', next: 'Next step', reset: 'Start again',
      ex: [
        ['3² + 4 × 2³', [['9 + 4 × 8', 'Powers first: 3² = 9 and 2³ = 8'], ['9 + 32', 'Then multiply: 4 × 8 = 32'], ['<b>41</b>', 'Add last']]],
        ['(5 − 2)³ − 10', [['3³ − 10', 'Brackets first: 5 − 2 = 3'], ['27 − 10', 'Power: 3³ = 3 × 3 × 3 = 27'], ['<b>17</b>', 'Subtract']]],
        ['2 × (3² − 1)²', [['2 × (9 − 1)²', 'Inside the brackets, the power first: 3² = 9'], ['2 × 8²', 'Finish the brackets: 9 − 1 = 8'], ['2 × 64', 'Power: 8² = 64'], ['<b>128</b>', 'Multiply']]],
        ['√36 + 2⁴ ÷ 8', [['6 + 16 ÷ 8', 'Roots and powers: √36 = 6 and 2⁴ = 16'], ['6 + 2', 'Divide before adding: 16 ÷ 8 = 2'], ['<b>8</b>', 'Add']]],
        ['−2⁴ and (−2)⁴', [['−2⁴ = −(2 × 2 × 2 × 2) = <b>−16</b>', 'Without brackets only the 2 is raised to the power'], ['(−2)⁴ = (−2)(−2)(−2)(−2) = <b>16</b>', 'With brackets the −2 is the base; an even number of negatives gives a positive']]]
      ] },
    af: { title: 'Magte eerste — stap vir stap', how: 'Kies ’n uitdrukking en wys een stap op ’n slag. Hakies eerste, dan magte en wortels, dan × en ÷, dan + en −.', next: 'Volgende stap', reset: 'Begin weer',
      ex: [
        ['3² + 4 × 2³', [['9 + 4 × 8', 'Magte eerste: 3² = 9 en 2³ = 8'], ['9 + 32', 'Vermenigvuldig dan: 4 × 8 = 32'], ['<b>41</b>', 'Tel laaste op']]],
        ['(5 − 2)³ − 10', [['3³ − 10', 'Hakies eerste: 5 − 2 = 3'], ['27 − 10', 'Mag: 3³ = 3 × 3 × 3 = 27'], ['<b>17</b>', 'Trek af']]],
        ['2 × (3² − 1)²', [['2 × (9 − 1)²', 'Binne die hakies eers die mag: 3² = 9'], ['2 × 8²', 'Voltooi die hakies: 9 − 1 = 8'], ['2 × 64', 'Mag: 8² = 64'], ['<b>128</b>', 'Vermenigvuldig']]],
        ['√36 + 2⁴ ÷ 8', [['6 + 16 ÷ 8', 'Wortels en magte: √36 = 6 en 2⁴ = 16'], ['6 + 2', 'Deel voor jy optel: 16 ÷ 8 = 2'], ['<b>8</b>', 'Tel op']]],
        ['−2⁴ en (−2)⁴', [['−2⁴ = −(2 × 2 × 2 × 2) = <b>−16</b>', 'Sonder hakies word net die 2 tot die mag verhef'], ['(−2)⁴ = (−2)(−2)(−2)(−2) = <b>16</b>', 'Met hakies is −2 die grondtal; ’n ewe aantal negatiewe gee ’n positiewe antwoord']]]
      ] },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${L.ex.map((e, i) => `<button class="g8-btn ghost g8-mono" data-e="${i}" aria-pressed="${i === 0}">${e[0]}</button>`).join('')}</div>
        <div class="g8-row"><span class="g8-val" style="font-size:22px" data-k="expr"></span></div><ul class="g8-steps" data-k="list"></ul>
        <div class="g8-row"><button class="g8-btn" data-k="next">${L.next}</button><button class="g8-btn ghost" data-k="reset">${L.reset}</button></div>`;
      const st = U.stepper(U.q(root, 'list'), [], U.q(root, 'next'), U.q(root, 'reset'));
      function pick(i) {
        U.q(root, 'expr').textContent = L.ex[i][0] + (L.ex[i][0].includes(' and ') || L.ex[i][0].includes(' en ') ? '' : ' =');
        st.set(L.ex[i][1].map(([h, w]) => ({ html: (L.ex[i][0].includes('(−2)') ? '' : '= ') + h, why: w })));
        root.querySelectorAll('[data-e]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.e === i));
      }
      root.addEventListener('click', e => { const t = e.target.closest('[data-e]'); if (t) pick(+t.dataset.e); });
      pick(0);
    }
  });

  // ── functions: m, c sliders shared by 502 / 504 ─────────────────────────
  const fx = (m, c, U) => `y = ${m === 1 ? '' : m === -1 ? '−' : U.fmt(m)}x${c ? (c > 0 ? ' + ' + c : ' − ' + (-c)) : ''}`;
  function graphSVG(U, m, c, xs) {
    const X = x => 320 + x * 40, Y = y => 140 - y * 9;
    let h = '';
    for (let x = -7; x <= 7; x++) h += U.line(X(x), 10, X(x), 270, 'rgba(255,255,255,.06)', 1);
    for (let y = -14; y <= 14; y += 2) h += U.line(20, Y(y), 620, Y(y), 'rgba(255,255,255,.06)', 1);
    h += U.line(20, Y(0), 620, Y(0), '#94a3b8', 1.5) + U.line(X(0), 8, X(0), 272, '#94a3b8', 1.5);
    for (let x = -6; x <= 6; x += 2) if (x) h += U.text(X(x), Y(0) + 16, x < 0 ? '−' + (-x) : x, 'rgba(226,232,240,.6)', 11);
    for (let y = -12; y <= 12; y += 4) if (y) h += U.text(X(0) - 8, Y(y) + 4, y < 0 ? '−' + (-y) : y, 'rgba(226,232,240,.6)', 11, 'end');
    const x1 = -7, x2 = 7;
    h += `<clipPath id="g8clip"><rect x="20" y="8" width="600" height="264"/></clipPath>`;
    h += `<g clip-path="url(#g8clip)">` + U.line(X(x1), Y(m * x1 + c), X(x2), Y(m * x2 + c), 'rgba(158,212,60,.55)', 2) + '</g>';
    xs.forEach(x => { const y = m * x + c; if (Math.abs(y) <= 14) h += U.circle(X(x), Y(y), 5.5, '#fcd34d'); });
    return h;
  }

  /* 502 Tables of values */
  S.add(502, {
    en: { title: 'Table of Values', how: 'Set the rule with the sliders. Hide the outputs, fill in the table yourself and check — then see the points on the graph.', hide: 'Hide outputs (I will fill them in)', check: 'Check table', all: 'All correct! Every output fits the rule.', some: n => `${n} wrong — work out m × x + c for those inputs again.` },
    af: { title: 'Tabel van waardes', how: 'Stel die reël met die skuifbalkies. Versteek die uitsette, vul die tabel self in en kontroleer — kyk dan na die punte op die grafiek.', hide: 'Versteek uitsette (ek vul dit in)', check: 'Kontroleer tabel', all: 'Alles reg! Elke uitset pas by die reël.', some: n => `${n} verkeerd — bereken weer m × x + c vir daardie insette.` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>m <input type="range" class="g8-range" min="-3" max="4" value="2" data-k="m"><span class="g8-val" data-k="mv"></span></label>
        <label>c <input type="range" class="g8-range" min="-5" max="5" value="1" data-k="c"><span class="g8-val" data-k="cv"></span></label>
        <span class="g8-val" style="font-size:20px" data-k="rule"></span></div>
        <div class="g8-row"><label><input type="checkbox" data-k="hide"> ${L.hide}</label><button class="g8-btn ghost" data-k="chk" style="display:none">${L.check}</button></div>
        <div class="g8-scroll"><table class="g8-table" data-k="tab"></table></div><div class="g8-out" data-k="out" style="display:none"></div>
        <div class="g8-stage"><svg viewBox="0 0 640 280" data-k="svg"></svg></div>`;
      const xs = [-2, -1, 0, 1, 2, 3];
      function draw() {
        const m = +U.q(root, 'm').value, c = +U.q(root, 'c').value, hide = U.q(root, 'hide').checked;
        U.q(root, 'mv').textContent = U.fmt(m); U.q(root, 'cv').textContent = U.fmt(c); U.q(root, 'rule').textContent = fx(m, c, U);
        U.q(root, 'tab').innerHTML = `<tr><th>x</th>${xs.map(x => `<td>${U.fmt(x)}</td>`).join('')}</tr><tr><th>y</th>${xs.map((x, i) => hide ? `<td><input data-i="${i}" inputmode="numeric" aria-label="y"></td>` : `<td class="hi">${U.fmt(m * x + c)}</td>`).join('')}</tr>`;
        U.q(root, 'chk').style.display = hide ? '' : 'none'; U.q(root, 'out').style.display = 'none';
        U.q(root, 'svg').innerHTML = graphSVG(U, m, c, hide ? [] : xs);
      }
      U.q(root, 'chk').onclick = () => {
        const m = +U.q(root, 'm').value, c = +U.q(root, 'c').value; let bad = 0;
        root.querySelectorAll('[data-i]').forEach(inp => { const ok = U.num(inp.value) === m * xs[+inp.dataset.i] + c; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok) bad++; });
        const o = U.q(root, 'out'); o.style.display = ''; o.className = 'g8-out ' + (bad ? 'bad' : 'good'); o.innerHTML = bad ? L.some(bad) : L.all;
        if (!bad) U.q(root, 'svg').innerHTML = graphSVG(U, m, c, xs);
      };
      ['m', 'c', 'hide'].forEach(k => U.q(root, k).addEventListener('input', draw));
      U.q(root, 'hide').addEventListener('change', draw);
      draw();
    }
  });

  /* 503 Word and symbolic formulae: order matters */
  S.add(503, {
    en: { title: 'Words to Formula', how: 'Build a rule in words. See how the order of the steps changes the formula and the output.', first: 'First', then: 'then', mul: 'multiply by', add: 'add', input: 'Input x', out: 'Output y',
      note: 'Multiplying first gives y = mx + c. Adding first needs brackets: y = m(x + c).' },
    af: { title: 'Woorde na formule', how: 'Bou ’n reël in woorde. Kyk hoe die volgorde van die stappe die formule en die uitset verander.', first: 'Eers', then: 'dan', mul: 'vermenigvuldig met', add: 'tel op', input: 'Inset x', out: 'Uitset y',
      note: 'As jy eers vermenigvuldig, kry jy y = mx + c. As jy eers optel, het jy hakies nodig: y = m(x + c).' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${L.first} <select class="g8-sel" data-k="o1"><option value="m">${L.mul}</option><option value="a">${L.add}</option></select><input class="g8-in" data-k="v1" value="3">
        ${L.then} <select class="g8-sel" data-k="o2"><option value="a">${L.add}</option><option value="m">${L.mul}</option></select><input class="g8-in" data-k="v2" value="2"></div>
        <div class="g8-row"><label>${L.input} <input class="g8-in" data-k="x" value="5"></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 120" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div><p class="g8-how" style="margin-top:8px">${L.note}</p>`;
      function draw() {
        const o1 = U.q(root, 'o1').value, o2 = U.q(root, 'o2').value, v1 = U.num(U.q(root, 'v1').value), v2 = U.num(U.q(root, 'v2').value), x = U.num(U.q(root, 'x').value);
        if ([v1, v2, x].some(isNaN)) return;
        const ap = (o, v, t) => o === 'm' ? t * v : t + v, mid = ap(o1, v1, x), y = ap(o2, v2, mid);
        const lab = (o, v) => (o === 'm' ? '× ' : '+ ') + U.fmt(v);
        let formula;
        if (o1 === 'm' && o2 === 'a') formula = `y = ${U.fmt(v1)}x + ${U.fmt(v2)}`;
        else if (o1 === 'a' && o2 === 'm') formula = `y = ${U.fmt(v2)}(x + ${U.fmt(v1)})`;
        else if (o1 === 'm') formula = `y = ${U.fmt(v1 * v2)}x`;
        else formula = `y = x + ${U.fmt(v1 + v2)}`;
        const box = (x0, s, col) => `<rect x="${x0}" y="35" width="110" height="50" rx="10" fill="${col}" stroke="rgba(255,255,255,.25)"/>` + U.text(x0 + 55, 67, s, '#fff', 17);
        U.q(root, 'svg').innerHTML = box(10, 'x = ' + U.fmt(x), 'rgba(96,165,250,.25)') + U.arrow(122, 60, 168, 60, '#94a3b8') + box(172, lab(o1, v1), 'rgba(158,212,60,.2)') + U.arrow(284, 60, 330, 60, '#94a3b8') + U.text(307, 50, U.fmt(mid), '#fcd34d', 13) + box(334, lab(o2, v2), 'rgba(158,212,60,.2)') + U.arrow(446, 60, 492, 60, '#94a3b8') + box(496, 'y = ' + U.fmt(y), 'rgba(250,204,21,.22)');
        U.q(root, 'out').innerHTML = `<b>${formula}</b> &nbsp;→&nbsp; ${L.out} = ${U.fmt(y)}`;
      }
      root.addEventListener('input', draw); root.addEventListener('change', draw); draw();
    }
  });

  /* 504 Equivalent forms: one rule, five representations */
  S.add(504, {
    en: { title: 'One Rule, Five Ways', how: 'A relationship can be shown in words, as a flow diagram, a formula, a table and a graph. Change the rule and watch all five change together.', words: (m, c) => `Multiply the input by ${m}, then ${c >= 0 ? 'add ' + c : 'subtract ' + (-c)}.` },
    af: { title: 'Een reël, vyf maniere', how: '’n Verwantskap kan in woorde, as ’n vloeidiagram, ’n formule, ’n tabel en ’n grafiek gewys word. Verander die reël en kyk hoe al vyf saam verander.', words: (m, c) => `Vermenigvuldig die inset met ${m} en ${c >= 0 ? 'tel dan ' + c + ' op' : 'trek dan ' + (-c) + ' af'}.` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>m <input type="range" class="g8-range" min="-3" max="4" value="3" data-k="m"><span class="g8-val" data-k="mv"></span></label>
        <label>c <input type="range" class="g8-range" min="-5" max="5" value="-2" data-k="c"><span class="g8-val" data-k="cv"></span></label></div>
        <ul class="g8-steps"><li data-k="w"></li><li data-k="f"></li><li data-k="e"></li></ul>
        <div class="g8-scroll"><table class="g8-table" data-k="tab"></table></div>
        <div class="g8-stage"><svg viewBox="0 0 640 280" data-k="svg"></svg></div>`;
      const xs = [-1, 0, 1, 2, 3];
      function draw() {
        const m = +U.q(root, 'm').value, c = +U.q(root, 'c').value;
        U.q(root, 'mv').textContent = U.fmt(m); U.q(root, 'cv').textContent = U.fmt(c);
        U.q(root, 'w').innerHTML = (U.af ? 'Woorde: ' : 'Words: ') + L.words(U.fmt(m), c);
        U.q(root, 'f').innerHTML = (U.af ? 'Vloeidiagram: ' : 'Flow diagram: ') + `x → <b>× ${U.br(m)}</b> → <b>${c >= 0 ? '+ ' + c : '− ' + (-c)}</b> → y`;
        U.q(root, 'e').innerHTML = (U.af ? 'Formule: ' : 'Formula: ') + `<b>${fx(m, c, U)}</b>`;
        U.q(root, 'tab').innerHTML = `<tr><th>x</th>${xs.map(x => `<td>${U.fmt(x)}</td>`).join('')}</tr><tr><th>y</th>${xs.map(x => `<td class="hi">${U.fmt(m * x + c)}</td>`).join('')}</tr>`;
        U.q(root, 'svg').innerHTML = graphSVG(U, m, c, xs);
      }
      root.addEventListener('input', draw); draw();
    }
  });

  // ── algebra helpers ───────────────────────────────────────────────
  // term {k: coefficient, v: 'x²'|'xy'|''} → text
  const sup = { 2: '²', 3: '³', 4: '⁴', 5: '⁵' };
  const mono = (k, v, first) => {
    if (k === 0) return '';
    const sign = k < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ');
    const a = Math.abs(k);
    return sign + (a === 1 && v ? '' : a) + v;
  };
  const poly = terms => { const s = terms.filter(t => t.k).map((t, i) => mono(t.k, t.v, i === 0)).join(''); return s || '0'; };
  const isEq = (U, typed, answer) => window.MMAnswer ? MMAnswer.matches(typed, { answer: answer.replace(/[²³]/g, m => '^' + (m === '²' ? 2 : 3)).replace(/−/g, '-') }) : typed.replace(/\s/g, '') === answer.replace(/\s/g, '');

  /* 601 Algebraic language: anatomy of an expression */
  S.add(601, {
    en: { title: 'Anatomy of an Expression', how: 'Pick an expression (or type your own). Each term is split up: its sign, coefficient, variable part and whether it is a constant.', own: 'Your own:', term: 'Term', coef: 'Coefficient', vari: 'Variable part', kind: 'Type', constant: 'constant', variable: 'variable term', count: n => `This expression has <b>${n}</b> term${n === 1 ? '' : 's'}.`, bad: 'Use numbers, letters, + and −, e.g. 3x² − 5xy + 7.' },
    af: { title: 'Anatomie van ’n uitdrukking', how: 'Kies ’n uitdrukking (of tik jou eie). Elke term word opgebreek: die teken, koëffisiënt, veranderlike deel en of dit ’n konstante is.', own: 'Jou eie:', term: 'Term', coef: 'Koëffisiënt', vari: 'Veranderlike deel', kind: 'Soort', constant: 'konstante', variable: 'veranderlike term', count: n => `Hierdie uitdrukking het <b>${n}</b> term${n === 1 ? '' : 'e'}.`, bad: 'Gebruik getalle, letters, + en −, bv. 3x² − 5xy + 7.' },
    build(root, L, U) {
      const presets = ['3x² − 5xy + 7', '−a + 4b − 2', 'x³ − x + 10', '8 − 2p²q'];
      root.innerHTML = `<div class="g8-row">${presets.map(p => `<button class="g8-btn ghost g8-mono" data-p="${p}">${p}</button>`).join('')}</div>
        <div class="g8-row">${L.own} <input class="g8-in wide" data-k="e" value="${presets[0]}" aria-label="${L.own}"></div>
        <div class="g8-scroll"><table class="g8-table" data-k="tab"></table></div><div class="g8-out" data-k="out"></div>`;
      function draw() {
        const raw = U.q(root, 'e').value.replace(/[−–]/g, '-').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\s+/g, '');
        const parts = raw.match(/[+-]?[^+-]+/g) || [];
        const rows = []; let ok = parts.length > 0;
        parts.forEach(p => {
          const m = p.match(/^([+-]?)(\d*\.?\d*)([a-z²³]*)$/i);
          if (!m || (!m[2] && !m[3])) { ok = false; return; }
          const sign = m[1] === '-' ? '−' : '+', num = m[2] === '' ? 1 : +m[2], vars = m[3];
          rows.push(`<tr><td>${(sign === '−' ? '−' : '') + (m[2] || '') + vars}</td><td>${vars ? (sign === '−' ? '−' : '') + num : '–'}</td><td>${vars || '–'}</td><td>${vars ? L.variable : L.constant}</td></tr>`);
        });
        U.q(root, 'tab').innerHTML = ok ? `<tr><th>${L.term}</th><th>${L.coef}</th><th>${L.vari}</th><th>${L.kind}</th></tr>` + rows.join('') : '';
        U.q(root, 'out').className = 'g8-out' + (ok ? '' : ' bad');
        U.q(root, 'out').innerHTML = ok ? L.count(rows.length) : L.bad;
      }
      root.addEventListener('click', e => { const t = e.target.closest('[data-p]'); if (t) { U.q(root, 'e').value = t.dataset.p; draw(); } });
      U.q(root, 'e').addEventListener('input', draw); draw();
    }
  });

  /* 602 Like and unlike terms: group the like terms */
  S.add(602, {
    en: { title: 'Collect the Like Terms', how: 'Tap all the terms that are like terms (same variable part, same exponents), then press Combine. Keep going until the expression is simplified.', comb: 'Combine selected', newp: 'New expression', notlike: 'Those are not all like terms — their variable parts differ.', done: e => `Simplified: <b>${e}</b>`, pick: 'Select at least one term.' },
    af: { title: 'Versamel die gelyksoortige terme', how: 'Tik al die terme wat gelyksoortig is (dieselfde veranderlike deel, dieselfde eksponente) en druk dan Kombineer. Gaan aan totdat die uitdrukking vereenvoudig is.', comb: 'Kombineer gekose terme', newp: 'Nuwe uitdrukking', notlike: 'Dit is nie almal gelyksoortige terme nie — hul veranderlike dele verskil.', done: e => `Vereenvoudig: <b>${e}</b>`, pick: 'Kies minstens een term.' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row" data-k="chips"></div><div class="g8-row"><button class="g8-btn" data-k="comb">${L.comb}</button><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-out" data-k="out"></div><div class="g8-out" data-k="res"></div>`;
      let terms, sel, done;
      function make() {
        const fam = U.pick([['a', 'b', 'a²'], ['x', 'y', 'xy'], ['p', 'p²', '']]);
        terms = [];
        fam.forEach(v => { const n = U.rnd(1, 2) + (v === fam[0] ? 1 : 0); for (let i = 0; i < n; i++) terms.push({ k: U.pick([1, -1]) * U.rnd(1, 9), v }); });
        terms.sort(() => Math.random() - 0.5);
        sel = new Set(); done = []; draw('');
      }
      function draw(msg, bad) {
        U.q(root, 'chips').innerHTML = terms.map((t, i) => `<span class="g8-chip${sel.has(i) ? ' on' : ''}" data-i="${i}" role="button" tabindex="0">${mono(t.k, t.v, true)}</span>`).join('') || '—';
        U.q(root, 'out').className = 'g8-out' + (bad ? ' bad' : '');
        U.q(root, 'out').innerHTML = msg || (U.af ? 'Uitdrukking: ' : 'Expression: ') + '<b>' + poly(terms.concat(done)) + '</b>';
        const res = U.q(root, 'res');
        if (!terms.length) { res.style.display = ''; res.className = 'g8-out good'; res.innerHTML = L.done(poly(done.sort((a, b) => b.v.length - a.v.length)));} else res.style.display = 'none';
      }
      root.addEventListener('click', e => {
        const c = e.target.closest('[data-i]');
        if (c) { const i = +c.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); draw(); return; }
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.k === 'new') make();
        if (b.dataset.k === 'comb') {
          if (!sel.size) return draw(L.pick, true);
          const chosen = [...sel].map(i => terms[i]);
          if (new Set(chosen.map(t => t.v)).size > 1) return draw(L.notlike, true);
          const v = chosen[0].v, k = chosen.reduce((s, t) => s + t.k, 0);
          const left = terms.filter((t, i) => !sel.has(i));
          if (left.some(t => t.v === v)) { terms = left.concat([{ k, v }]); }
          else { terms = left; done.push({ k, v }); }
          sel = new Set();
          draw(`${chosen.map((t, i) => mono(t.k, t.v, i === 0)).join('')} = <b>${mono(k, v, true) || '0'}</b>`);
        }
      });
      root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.i != null) { e.preventDefault(); e.target.click(); } });
      make();
    }
  });

  /* 603 Adding and subtracting expressions: line up like terms */
  S.add(603, {
    en: { title: 'Line Up the Like Terms', how: 'Add or subtract two expressions. Write like terms under each other; when subtracting, change the sign of every term in the second bracket first.', add: 'Add', sub: 'Subtract', next: 'Next step', reset: 'Start again', newp: 'New one', s1: 'Write like terms in columns', s2: 'Subtracting: change every sign in the second expression', s3: 'Add each column', answer: 'Answer' },
    af: { title: 'Gelyksoortige terme onder mekaar', how: 'Tel twee uitdrukkings op of trek hulle af. Skryf gelyksoortige terme onder mekaar; as jy aftrek, verander eers die teken van elke term in die tweede hakie.', add: 'Tel op', sub: 'Trek af', next: 'Volgende stap', reset: 'Begin weer', newp: 'Nuwe een', s1: 'Skryf gelyksoortige terme in kolomme', s2: 'Aftrek: verander elke teken in die tweede uitdrukking', s3: 'Tel elke kolom op', answer: 'Antwoord' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><button class="g8-btn" data-k="add" aria-pressed="true">${L.add}</button><button class="g8-btn ghost" data-k="sub">${L.sub}</button><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-row"><span class="g8-val" style="font-size:19px" data-k="q"></span></div><ul class="g8-steps" data-k="list"></ul>
        <div class="g8-row"><button class="g8-btn" data-k="next">${L.next}</button><button class="g8-btn ghost" data-k="reset">${L.reset}</button></div><div data-k="prac"></div>`;
      let op = '+';
      const vs = ['x²', 'x', ''];
      const st = U.stepper(U.q(root, 'list'), [], U.q(root, 'next'), U.q(root, 'reset'));
      function gen() { return vs.map(v => ({ k: U.pick([1, -1]) * U.rnd(1, 9), v })); }
      function make() {
        const A = gen(), B = gen(), B2 = B.map(t => ({ k: op === '+' ? t.k : -t.k, v: t.v })), R = A.map((t, i) => ({ k: t.k + B2[i].k, v: t.v }));
        U.q(root, 'q').textContent = `(${poly(A)}) ${op} (${poly(B)})`;
        const col = T => `<span style="display:inline-grid;grid-template-columns:repeat(3,minmax(70px,auto));gap:4px;text-align:right">${T.map((t, i) => `<span>${t.k ? mono(t.k, t.v, true) : ''}</span>`).join('')}</span>`;
        const steps = [{ html: col(A) + '<br>' + col(B), why: L.s1 }];
        if (op === '−') steps.push({ html: col(A) + '<br>' + col(B2), why: L.s2 });
        steps.push({ html: col(R), why: L.s3 }, { html: `${L.answer}: <b>${poly(R)}</b>` });
        st.set(steps);
      }
      root.addEventListener('click', e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.dataset.k === 'add' || t.dataset.k === 'sub') { op = t.dataset.k === 'add' ? '+' : '−'; ['add', 'sub'].forEach(k => { const b = U.q(root, k); const on = (k === 'add') === (op === '+'); b.className = 'g8-btn' + (on ? '' : ' ghost'); b.setAttribute('aria-pressed', on); }); make(); }
        if (t.dataset.k === 'new') make();
      });
      make();
      U.practice(U.q(root, 'prac'), L, () => {
        const o = U.pick(['+', '−']), A = [{ k: U.rnd(2, 9), v: 'a' }, { k: U.pick([1, -1]) * U.rnd(1, 9), v: 'b' }], B = [{ k: U.pick([1, -1]) * U.rnd(1, 9), v: 'a' }, { k: U.pick([1, -1]) * U.rnd(1, 9), v: 'b' }];
        const R = A.map((t, i) => ({ k: t.k + (o === '+' ? B[i].k : -B[i].k), v: t.v })), ans = poly(R);
        return { prompt: `(${poly(A)}) ${o} (${poly(B)}) = ?`, check: t => isEq(U, t, ans), explain: `= <b>${ans}</b>` };
      });
    }
  });

  /* 604 Multiplying expressions: area model for a monomial × binomial */
  S.add(604, {
    en: { title: 'Multiply with an Area Model', how: 'The rectangle has width kx and length (px + q). Its area is the product: multiply kx by each term inside the bracket.', k: 'k', p: 'p', q: 'q' },
    af: { title: 'Vermenigvuldig met ’n oppervlakmodel', how: 'Die reghoek het breedte kx en lengte (px + q). Die oppervlakte is die produk: vermenigvuldig kx met elke term binne die hakie.', k: 'k', p: 'p', q: 'q' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>k <input type="range" class="g8-range" min="1" max="6" value="3" data-k="k"><span class="g8-val" data-k="kv"></span></label>
        <label>p <input type="range" class="g8-range" min="1" max="6" value="2" data-k="p"><span class="g8-val" data-k="pv"></span></label>
        <label>q <input type="range" class="g8-range" min="-6" max="8" value="5" data-k="q"><span class="g8-val" data-k="qv"></span></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 210" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul><div data-k="prac"></div>`;
      function draw() {
        const k = +U.q(root, 'k').value, p = +U.q(root, 'p').value, q = +U.q(root, 'q').value;
        U.q(root, 'kv').textContent = k; U.q(root, 'pv').textContent = p; U.q(root, 'qv').textContent = U.fmt(q);
        const kx = mono(k, 'x', true), px = mono(p, 'x', true);
        const w1 = 330, w2 = q ? 200 : 0, H = 120;
        let h = `<rect x="70" y="50" width="${w1}" height="${H}" fill="rgba(158,212,60,.25)" stroke="#9ed43c" stroke-width="2"/>` + U.text(70 + w1 / 2, 118, `${kx} × ${px} = ${mono(k * p, 'x²', true)}`, '#ecfccb', 17);
        if (q) h += `<rect x="${70 + w1}" y="50" width="${w2}" height="${H}" fill="${q > 0 ? 'rgba(96,165,250,.25)' : 'rgba(244,114,182,.22)'}" stroke="${q > 0 ? '#60a5fa' : '#f472b6'}" stroke-width="2"/>` + U.text(70 + w1 + w2 / 2, 118, `${kx} × ${U.br(q)} = ${mono(k * q, 'x', true)}`, '#e0e7ff', 15);
        h += U.text(70 + w1 / 2, 38, px, '#9ed43c', 16) + (q ? U.text(70 + w1 + w2 / 2, 38, U.br(q), q > 0 ? '#60a5fa' : '#f472b6', 16) : '') + U.text(40, 116, kx, '#fcd34d', 17);
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'steps').innerHTML = `<li>${kx}(${poly([{ k: p, v: 'x' }, { k: q, v: '' }])})</li><li>= ${kx} × ${px}${q ? ` ${q > 0 ? '+' : '+'} ${kx} × ${U.br(q)}` : ''}</li><li>= <b>${poly([{ k: k * p, v: 'x²' }, { k: k * q, v: 'x' }])}</b></li>`;
      }
      root.addEventListener('input', draw); draw();
      U.practice(U.q(root, 'prac'), L, () => {
        const k = U.pick([1, -1]) * U.rnd(2, 5), v = U.pick(['a', 'x', 'y']), p = U.rnd(1, 5), q = U.pick([1, -1]) * U.rnd(1, 7);
        const ans = poly([{ k: k * p, v: v + '²' }, { k: k * q, v }]);
        return { prompt: `${mono(k, v, true)}(${poly([{ k: p, v }, { k: q, v: '' }])}) = ?`, check: t => isEq(U, t, ans), explain: `= <b>${ans}</b>` };
      });
    }
  });

  /* 605 Dividing expressions: divide every term */
  S.add(605, {
    en: { title: 'Divide Every Term', how: 'To divide an expression by a monomial, divide each term separately: divide the coefficients, then subtract the exponents of x.', newp: 'New one', next: 'Next step', reset: 'Start again', each: 'Write each term over the divisor', calc: 'Divide coefficients, subtract exponents', ans: 'Answer' },
    af: { title: 'Deel elke term', how: 'Om ’n uitdrukking deur ’n monoom te deel, deel elke term afsonderlik: deel die koëffisiënte en trek dan die eksponente van x af.', newp: 'Nuwe een', next: 'Volgende stap', reset: 'Begin weer', each: 'Skryf elke term oor die deler', calc: 'Deel koëffisiënte, trek eksponente af', ans: 'Antwoord' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><span class="g8-val" style="font-size:19px" data-k="q"></span><button class="g8-btn ghost" data-k="new">${L.newp}</button></div><ul class="g8-steps" data-k="list"></ul>
        <div class="g8-row"><button class="g8-btn" data-k="next">${L.next}</button><button class="g8-btn ghost" data-k="reset">${L.reset}</button></div><div data-k="prac"></div>`;
      const st = U.stepper(U.q(root, 'list'), [], U.q(root, 'next'), U.q(root, 'reset'));
      const xp = e => e === 0 ? '' : e === 1 ? 'x' : 'x' + sup[e];
      function gen() {
        const d = U.rnd(2, 5), de = U.rnd(1, 2), n = U.rnd(2, 3);
        const terms = []; for (let i = 0; i < n; i++) terms.push({ k: U.pick([1, -1]) * d * U.rnd(1, 6), e: de + n - 1 - i });
        return { d, de, terms };
      }
      function make() {
        const { d, de, terms } = gen();
        const dv = mono(d, xp(de), true);
        U.q(root, 'q').textContent = `(${poly(terms.map(t => ({ k: t.k, v: xp(t.e) })))}) ÷ ${dv}`;
        const res = terms.map(t => ({ k: t.k / d, v: xp(t.e - de) }));
        st.set([
          { html: terms.map((t, i) => `${i ? (t.k < 0 ? ' − ' : ' + ') : (t.k < 0 ? '−' : '')}${Math.abs(t.k)}${xp(t.e)}/${dv}`).join(''), why: L.each },
          { html: terms.map((t, i) => `${i ? (t.k < 0 ? ' − ' : ' + ') : (t.k < 0 ? '−' : '')}${Math.abs(t.k / d)}${xp(t.e - de)}`).join(''), why: L.calc },
          { html: `${L.ans}: <b>${poly(res)}</b>` }
        ]);
      }
      U.q(root, 'new').onclick = make; make();
      U.practice(U.q(root, 'prac'), L, () => {
        const { d, de, terms } = gen(); const dv = mono(d, xp(de), true), ans = poly(terms.map(t => ({ k: t.k / d, v: xp(t.e - de) })));
        return { prompt: `(${poly(terms.map(t => ({ k: t.k, v: xp(t.e) })))}) ÷ ${dv} = ?`, check: t => isEq(U, t, ans), explain: `= <b>${ans}</b>` };
      });
    }
  });

  // ── equations ─────────────────────────────────────────────────────────
  function balance(U, left, right, tilt) {
    const t = Math.max(-1, Math.min(1, tilt)) * 12, cx = 320, cy = 70;
    const a = t * Math.PI / 180, dx = 200 * Math.cos(a), dy = 200 * Math.sin(a);
    const lx = cx - dx, ly = cy + dy, rx = cx + dx, ry = cy - dy;
    let h = `<polygon points="${cx - 30},200 ${cx + 30},200 ${cx},${cy + 6}" fill="#475569"/>` + U.line(lx, ly, rx, ry, '#cbd5e1', 5);
    [[lx, ly, left], [rx, ry, right]].forEach(([x, y, s]) => {
      h += U.line(x, y, x - 60, y + 50, '#94a3b8', 1.5) + U.line(x, y, x + 60, y + 50, '#94a3b8', 1.5) + `<path d="M${x - 75} ${y + 50} L${x + 75} ${y + 50} Q${x} ${y + 85} ${x - 75} ${y + 50}" fill="rgba(158,212,60,.18)" stroke="#9ed43c"/>` + U.text(x, y + 43, s, '#fff', 18);
    });
    return h;
  }

  /* 701 What is an equation: the balance */
  S.add(701, {
    en: { title: 'Balance the Scale', how: 'An equation is a balance: both sides must have the same value. Change x until the scale is level — that value of x is the solution.', newp: 'New equation',
      lv: (x, l, r) => `If x = ${x}: left side = ${l}, right side = ${r}.`, heavy: s => `The ${s} side is heavier — not balanced yet.`, left: 'left', right: 'right', ok: x => `Balanced! x = <b>${x}</b> is the solution.` },
    af: { title: 'Balanseer die skaal', how: '’n Vergelyking is ’n balans: albei kante moet dieselfde waarde hê. Verander x totdat die skaal gelyk hang — daardie waarde van x is die oplossing.', newp: 'Nuwe vergelyking',
      lv: (x, l, r) => `As x = ${x}: linkerkant = ${l}, regterkant = ${r}.`, heavy: s => `Die ${s} kant is swaarder — nog nie gebalanseer nie.`, left: 'linker', right: 'regter', ok: x => `Gebalanseer! x = <b>${x}</b> is die oplossing.` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><span class="g8-val" style="font-size:22px" data-k="eq"></span><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-row"><label>x <input type="range" class="g8-range" min="0" max="12" value="0" data-k="x"><span class="g8-val" data-k="xv"></span></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 210" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div>`;
      let a, b, c;
      function make() { a = U.rnd(2, 6); const s = U.rnd(1, 12); b = U.rnd(1, 15); c = a * s + b; U.q(root, 'x').value = 0; draw(); }
      function draw() {
        const x = +U.q(root, 'x').value, l = a * x + b;
        U.q(root, 'eq').textContent = `${a}x + ${b} = ${c}`; U.q(root, 'xv').textContent = x;
        U.q(root, 'svg').innerHTML = balance(U, `${a}(${x}) + ${b} = ${l}`, String(c), (l - c) / Math.max(10, c));
        const o = U.q(root, 'out');
        o.className = 'g8-out ' + (l === c ? 'good' : '');
        o.innerHTML = L.lv(x, l, c) + ' ' + (l === c ? L.ok(x) : L.heavy(l > c ? L.left : L.right));
      }
      U.q(root, 'new').onclick = make; U.q(root, 'x').addEventListener('input', draw); make();
    }
  });

  /* 702 Solving by inspection */
  S.add(702, {
    en: { title: 'Solve by Inspection', how: 'Ask yourself: "Which number makes this true?" Type a guess — the sim substitutes it and tells you whether the left side is too big or too small.', newp: 'New equation', guess: 'Guess', test: 'Test',
      big: 'too big — try a smaller number.', small: 'too small — try a bigger number.', ok: 'That makes the equation true!' },
    af: { title: 'Los op deur inspeksie', how: 'Vra jouself: "Watter getal maak dit waar?" Tik ’n raaiskoot — die simulasie stel dit in en sê of die linkerkant te groot of te klein is.', newp: 'Nuwe vergelyking', guess: 'Raai', test: 'Toets',
      big: 'te groot — probeer ’n kleiner getal.', small: 'te klein — probeer ’n groter getal.', ok: 'Dit maak die vergelyking waar!' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><span class="g8-val" style="font-size:22px" data-k="eq"></span><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-row">x = <input class="g8-in" data-k="g" inputmode="numeric" aria-label="${L.guess}"><button class="g8-btn" data-k="t">${L.test}</button></div><ul class="g8-steps" data-k="log"></ul>`;
      let f, show, rhs, sol;
      function make() {
        sol = U.rnd(-6, 12); const a = U.rnd(2, 9), b = U.rnd(1, 20), kind = U.rnd(0, 3);
        if (kind === 0) { f = x => x + b; show = `x + ${b}`; }
        else if (kind === 1) { f = x => a * x; show = `${a}x`; }
        else if (kind === 2) { sol = a * U.rnd(1, 6); f = x => x / a; show = `x/${a}`; }
        else { f = x => a * x - b; show = `${a}x − ${b}`; }
        rhs = f(sol); U.q(root, 'eq').textContent = `${show} = ${U.fmt(rhs)}`; U.q(root, 'log').innerHTML = ''; U.q(root, 'g').value = '';
      }
      function test() {
        const g = U.num(U.q(root, 'g').value); if (isNaN(g)) return;
        const v = f(g), li = document.createElement('li');
        li.innerHTML = `x = ${U.fmt(g)}: ${show.replace('x', `(${U.fmt(g)})`).replace(/^(\d+)\(/, '$1 × (')} = ${U.fmt(+v.toFixed(3))} ${Math.abs(v - rhs) < 1e-9 ? '✓ <b>' + L.ok + '</b>' : '→ ' + (v > rhs ? L.big : L.small)}`;
        U.q(root, 'log').prepend(li); U.q(root, 'g').select();
      }
      U.q(root, 'new').onclick = make; U.q(root, 't').onclick = test;
      U.q(root, 'g').addEventListener('keydown', e => { if (e.key === 'Enter') test(); });
      make();
    }
  });

  /* 704 Variables on both sides: choose the moves */
  S.add(704, {
    en: { title: 'Do the Same to Both Sides', how: 'Choose a move. Whatever you do to one side, you do to the other, so the equation stays balanced. Aim for x = a number.', newp: 'New equation', mx: c => `Subtract ${c} from both sides`, mk: k => k > 0 ? `Subtract ${k} from both sides` : `Add ${-k} to both sides`, dv: d => `Divide both sides by ${d}`, done: x => `Solved: x = <b>${x}</b>. Check by substituting it into the original equation.` },
    af: { title: 'Doen dieselfde aan albei kante', how: 'Kies ’n stap. Wat jy aan een kant doen, doen jy aan die ander kant, sodat die vergelyking gebalanseer bly. Mik na x = ’n getal.', newp: 'Nuwe vergelyking', mx: c => `Trek ${c} van albei kante af`, mk: k => k > 0 ? `Trek ${k} van albei kante af` : `Tel ${-k} by albei kante`, dv: d => `Deel albei kante deur ${d}`, done: x => `Opgelos: x = <b>${x}</b>. Kontroleer deur dit in die oorspronklike vergelyking te vervang.` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><button class="g8-btn ghost" data-k="new">${L.newp}</button></div><ul class="g8-steps" data-k="log"></ul><div class="g8-row" data-k="moves"></div><div class="g8-out" data-k="out" style="display:none"></div>`;
      let s;
      const side = (x, k) => poly([{ k: x, v: 'x' }, { k, v: '' }]);
      const eqText = () => `${side(s.lx, s.lk)} = ${side(s.rx, s.rk)}`;
      function make() {
        const x = U.rnd(-5, 9), rx = U.rnd(1, 5), lx = rx + U.rnd(1, 5), lk = U.pick([1, -1]) * U.rnd(1, 12), rk = (lx - rx) * x + lk;
        s = { lx, lk, rx, rk };
        U.q(root, 'log').innerHTML = `<li>${eqText()}</li>`; draw();
      }
      function draw() {
        const m = U.q(root, 'moves'), out = U.q(root, 'out'); let h = '';
        if (s.rx) h += `<button class="g8-btn" data-m="x">${L.mx(mono(s.rx, 'x', true))}</button>`;
        if (s.lk) h += `<button class="g8-btn" data-m="k">${L.mk(s.lk)}</button>`;
        if (!s.rx && !s.lk && s.lx !== 1) h += `<button class="g8-btn" data-m="d">${L.dv(s.lx)}</button>`;
        m.innerHTML = h;
        if (!s.rx && !s.lk && s.lx === 1) { out.style.display = ''; out.className = 'g8-out good'; out.innerHTML = L.done(U.fmt(s.rk)); } else out.style.display = 'none';
      }
      root.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.k === 'new') return make();
        const mv = b.dataset.m; if (!mv) return;
        let why = b.textContent;
        if (mv === 'x') { s.lx -= s.rx; s.rx = 0; }
        if (mv === 'k') { s.rk -= s.lk; s.lk = 0; }
        if (mv === 'd') { s.rk /= s.lx; s.lx = 1; }
        const li = document.createElement('li'); li.innerHTML = `${eqText()}<span class="why">${why}</span>`; U.q(root, 'log').appendChild(li);
        draw();
      });
      make();
    }
  });

  /* 705 Word problems: bar model → equation */
  S.add(705, {
    en: { title: 'From Words to an Equation', how: 'Pick a problem type. The bar model shows the unknown as x; the equation comes straight from the picture. Reveal the solution one step at a time.', newp: 'New numbers', next: 'Next step', reset: 'Start again',
      types: ['Consecutive numbers', 'Ages', 'Rectangle'],
      p0: s => `The sum of three consecutive whole numbers is ${s}. Find the numbers.`, p1: (k, s) => `Thabo is ${k} years older than Lindi. Their ages add up to ${s}. How old is Lindi?`, p2: (k, P) => `A rectangle is ${k} cm longer than it is wide. Its perimeter is ${P} cm. Find the width.`,
      let0: 'Let the smallest number be x.', let1: 'Let Lindi’s age be x.', let2: 'Let the width be x cm.', ans0: x => `The numbers are ${x}, ${x + 1} and ${x + 2}.`, ans1: x => `Lindi is ${x} years old (Thabo is older).`, ans2: (x, k) => `The width is ${x} cm (length ${x + k} cm).`, check: 'Check it in the original words!' },
    af: { title: 'Van woorde na ’n vergelyking', how: 'Kies ’n soort probleem. Die staafmodel wys die onbekende as x; die vergelyking kom reguit uit die prentjie. Wys die oplossing een stap op ’n slag.', newp: 'Nuwe getalle', next: 'Volgende stap', reset: 'Begin weer',
      types: ['Opeenvolgende getalle', 'Ouderdomme', 'Reghoek'],
      p0: s => `Die som van drie opeenvolgende heelgetalle is ${s}. Vind die getalle.`, p1: (k, s) => `Thabo is ${k} jaar ouer as Lindi. Hul ouderdomme tel op tot ${s}. Hoe oud is Lindi?`, p2: (k, P) => `’n Reghoek is ${k} cm langer as wat dit breed is. Die omtrek is ${P} cm. Vind die breedte.`,
      let0: 'Laat die kleinste getal x wees.', let1: 'Laat Lindi se ouderdom x wees.', let2: 'Laat die breedte x cm wees.', ans0: x => `Die getalle is ${x}, ${x + 1} en ${x + 2}.`, ans1: x => `Lindi is ${x} jaar oud (Thabo is ouer).`, ans2: (x, k) => `Die breedte is ${x} cm (lengte ${x + k} cm).`, check: 'Kontroleer dit in die oorspronklike woorde!' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${L.types.map((t, i) => `<button class="g8-btn ghost" data-t="${i}" aria-pressed="${i === 0}">${t}</button>`).join('')}<button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-out" data-k="prob"></div><div class="g8-stage"><svg viewBox="0 0 640 120" data-k="svg"></svg></div><ul class="g8-steps" data-k="list"></ul>
        <div class="g8-row"><button class="g8-btn" data-k="next">${L.next}</button><button class="g8-btn ghost" data-k="reset">${L.reset}</button></div>`;
      let type = 0;
      const st = U.stepper(U.q(root, 'list'), [], U.q(root, 'next'), U.q(root, 'reset'));
      const bar = (x0, w, y, s, col) => `<rect x="${x0}" y="${y}" width="${w}" height="34" rx="6" fill="${col}" stroke="rgba(255,255,255,.3)"/>` + U.text(x0 + w / 2, y + 23, s, '#fff', 15);
      function make() {
        let prob, svg = '', steps;
        if (type === 0) {
          const x = U.rnd(8, 60), s = 3 * x + 3; prob = L.p0(s);
          svg = bar(20, 140, 20, 'x', 'rgba(96,165,250,.35)') + bar(170, 140, 20, 'x', 'rgba(96,165,250,.35)') + bar(314, 36, 20, '1', 'rgba(250,204,21,.35)') + bar(365, 140, 20, 'x', 'rgba(96,165,250,.35)') + bar(509, 36, 20, '1', 'rgba(250,204,21,.35)') + bar(549, 36, 20, '1', 'rgba(250,204,21,.35)') + U.text(320, 90, '= ' + s, '#fcd34d', 18);
          steps = [{ html: L.let0 }, { html: `x + (x + 1) + (x + 2) = ${s}` }, { html: `3x + 3 = ${s}` }, { html: `3x = ${s - 3}` }, { html: `x = ${x}` }, { html: `<b>${L.ans0(x)}</b>`, why: L.check }];
        } else if (type === 1) {
          const x = U.rnd(5, 30), k = U.rnd(2, 9), s = 2 * x + k; prob = L.p1(k, s);
          svg = bar(30, 240, 15, 'x', 'rgba(96,165,250,.35)') + bar(30, 240, 60, 'x', 'rgba(96,165,250,.35)') + bar(275, 80, 60, String(k), 'rgba(250,204,21,.35)') + U.text(500, 60, `= ${s}`, '#fcd34d', 18);
          steps = [{ html: L.let1 }, { html: `x + (x + ${k}) = ${s}` }, { html: `2x + ${k} = ${s}` }, { html: `2x = ${s - k}` }, { html: `x = ${x}` }, { html: `<b>${L.ans1(x)}</b>`, why: L.check }];
        } else {
          const x = U.rnd(3, 25), k = U.rnd(2, 10), P = 2 * (2 * x + k); prob = L.p2(k, P);
          svg = `<rect x="200" y="15" width="${200 + k * 6}" height="80" fill="rgba(158,212,60,.18)" stroke="#9ed43c" stroke-width="2"/>` + U.text(300 + k * 3, 112, `x + ${k}`, '#9ed43c', 15) + U.text(185, 60, 'x', '#60a5fa', 16, 'end') + U.text(560, 60, `P = ${P}`, '#fcd34d', 18);
          steps = [{ html: L.let2 }, { html: `2x + 2(x + ${k}) = ${P}` }, { html: `4x + ${2 * k} = ${P}` }, { html: `4x = ${P - 2 * k}` }, { html: `x = ${x}` }, { html: `<b>${L.ans2(x, k)}</b>`, why: L.check }];
        }
        U.q(root, 'prob').innerHTML = prob; U.q(root, 'svg').innerHTML = svg; st.set(steps);
      }
      root.addEventListener('click', e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.dataset.t) { type = +t.dataset.t; root.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b === t)); make(); }
        if (t.dataset.k === 'new') make();
      });
      make();
    }
  });
})();
