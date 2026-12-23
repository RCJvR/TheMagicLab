// Grade 6 Math Magician, Chapter 2 sims (number sentences). Each is (L, root) => void and may only use window.G4.

/* 201 Story to sentence: the Grade 5 sim, with two-step Grade 6 stories passed in through L.items. */
exports.s201 = require('../math-gr5/sims_ch4.js').s401;

/* 202 Which step first? Tap the operation to do next until one number is left. */
exports.s202 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const line = q(root, 'line'), log = q(root, 'log'), out = q(root, 'out');
  let tk = [], slips = 0;
  const calc = (a, o, b) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : a / b;
  // value of a token list: brackets first, then × and ÷ from left to right, then + and − from left to right
  function value(t) {
    t = t.slice(); let c;
    while ((c = t.indexOf(')')) >= 0) { const s = t.lastIndexOf('(', c); t.splice(s, c - s + 1, value(t.slice(s + 1, c))); }
    for (const set of ['×÷', '+−']) for (let i = 1; i < t.length;) { if (set.includes(t[i])) t.splice(i - 1, 3, calc(t[i - 1], t[i], t[i + 1])); else i += 2; }
    return t[0];
  }
  function after(i) {
    const t = tk.slice(); t.splice(i - 1, 3, calc(tk[i - 1], tk[i], tk[i + 1]));
    const k = i - 1; if (t[k - 1] === '(' && t[k + 1] === ')') { t.splice(k + 1, 1); t.splice(k - 1, 1); }
    return t;
  }
  const isNum = x => typeof x === 'number';
  const ok = i => isNum(tk[i - 1]) && isNum(tk[i + 1]) && value(after(i)) === value(tk);
  const text = t => t.map(x => isNum(x) ? fmt(x) : x).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
  function draw() {
    line.innerHTML = tk.map((x, i) => isNum(x) ? '<span class="g4-big" style="font-size:26px">' + fmt(x) + '</span>' : x === '(' || x === ')' ? '<span style="font-size:32px;font-weight:300">' + x + '</span>' :
      '<button class="g4-btn" data-i="' + i + '" aria-label="' + L.op[x] + '" style="font-size:22px;padding:4px 11px;min-width:40px">' + x + '</button>').join('');
  }
  function fresh() {
    const r = rnd, a = r(2, 9), b = r(2, 9), c = r(2, 9), d = r(3, 9), k = r(0, 6);
    tk = k === 0 ? [r(20, 60), '+', a, '×', b] : k === 1 ? ['(', r(11, 30), '+', b, ')', '×', c] : k === 2 ? [(a + 10) * 10, '−', b, '×', c, '+', d] :
      k === 3 ? [a * b, '÷', b, '+', c, '×', d] : k === 4 ? [c, '×', '(', b + d + 2, '−', b, ')', '+', r(10, 40)] : k === 5 ? [r(60, 99), '−', '(', r(10, 25), '+', r(5, 20), ')', '−', a] : ['(', c * (d + 8) - b, '+', b, ')', '÷', c, '×', a];
    slips = 0; log.innerHTML = '<li>' + text(tk) + '</li>'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.i === undefined) return;
    const i = +b.dataset.i;
    if (!ok(i)) {
      slips++; out.className = 'g4-out bad';
      out.innerHTML = tk.includes('(') ? L.bracket : '+−'.includes(tk[i]) && tk.some(x => x === '×' || x === '÷') ? L.times : L.left; return;
    }
    const said = fmt(tk[i - 1]) + ' ' + tk[i] + ' ' + fmt(tk[i + 1]) + ' = ' + fmt(calc(tk[i - 1], tk[i], tk[i + 1]));
    tk = after(i); log.innerHTML += '<li>= ' + text(tk) + '</li>'; draw();
    out.className = 'g4-out good'; out.innerHTML = tk.length === 1 ? L.done(fmt(tk[0]), slips) : L.step(said);
  });
  fresh();
};

/* 203 Break it up: an area model for 2-digit × 2-digit; fill in the four parts and add them. */
exports.s203 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const box = q(root, 'box'), out = q(root, 'out'), task = q(root, 'task');
  let A = [20, 5], B = [20, 7];
  function fresh() {
    A = [rnd(1, 6) * 10, rnd(2, 9)]; B = [rnd(1, 5) * 10, rnd(2, 9)];
    const inp = (k, w, lab) => '<input class="g4-input" data-p="' + k + '" inputmode="numeric" aria-label="' + lab + '" style="width:' + w + ';min-width:0;font-size:20px;text-align:center">';
    const cell = (r, c, col) => '<div style="background:' + col + ';border:2px solid rgba(226,232,240,.5);padding:12px 4px;text-align:center"><div style="font-size:15px;margin-bottom:4px">' + A[r] + ' × ' + B[c] + '</div>' + inp(r * 2 + c, '84px', A[r] + ' × ' + B[c]) + '</div>';
    const head = v => '<div style="text-align:center;font-weight:900;font-size:22px;align-self:center">' + v + '</div>';
    task.innerHTML = (A[0] + A[1]) + ' × ' + (B[0] + B[1]) + ' = (' + A[0] + ' + ' + A[1] + ') × (' + B[0] + ' + ' + B[1] + ')';
    box.innerHTML = '<div style="display:grid;grid-template-columns:34px 1.3fr 1fr;max-width:380px;margin:8px auto">' + head('×') + head(B[0]) + head(B[1]) +
      head(A[0]) + cell(0, 0, 'rgba(245,158,11,.22)') + cell(0, 1, 'rgba(56,189,248,.18)') + head(A[1]) + cell(1, 0, 'rgba(158,212,60,.18)') + cell(1, 1, 'rgba(244,114,182,.18)') + '</div>' +
      '<div class="g4-row" style="align-items:center;justify-content:center"><b>' + L.total + '</b>' + inp(4, '120px', L.total) + '</div>';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const want = [A[0] * B[0], A[0] * B[1], A[1] * B[0], A[1] * B[1]]; want.push(want.reduce((s, v) => s + v, 0));
    let bad = -1;
    want.forEach((w, i) => { const el = box.querySelector('[data-p="' + i + '"]'), ok = num(el.value) === w; el.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });
    out.className = 'g4-out ' + (bad < 0 ? 'good' : 'bad');
    out.innerHTML = bad < 0 ? L.good(want.slice(0, 4).map(fmt).join(' + '), fmt(want[4])) : bad === 4 ? L.badSum : L.bad(A[bad >> 1], B[bad % 2]);
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 204 Undo machine: start at the output and undo the steps in reverse order to find the starting number. */
exports.s204 = function (L, root) {
  const { q, rnd, fmt, shuffle } = window.G4;
  const chain = q(root, 'chain'), pad = q(root, 'pad'), log = q(root, 'log'), out = q(root, 'out');
  const INV = { '+': '−', '−': '+', '×': '÷', '÷': '×' };
  const calc = (a, [o, n]) => o === '+' ? a + n : o === '−' ? a - n : o === '×' ? a * n : a / n;
  let x = 0, steps = [], left = 0, now = 0;
  const arrow = '<span aria-hidden="true" style="opacity:.85">→</span>';
  const box = (h, on) => '<span style="border:2px solid ' + (on ? '#9ed43c' : 'rgba(226,232,240,.45)') + ';border-radius:8px;padding:5px 9px;font-size:20px;font-weight:800;white-space:nowrap">' + h + '</span>';
  function draw() {
    chain.innerHTML = box(left ? '□' : fmt(x), !left) + steps.map((s, i) => arrow + box(s[0] + ' ' + s[1], i >= left) + (i === steps.length - 1 ? arrow + '<span class="g4-big" style="font-size:24px">' + fmt(steps.reduce(calc, x)) + '</span>' : '')).join('');
  }
  function fresh() {
    const m = rnd(3, 9), c = rnd(6, 40), p = rnd(2, 12); x = rnd(6, 25);
    const k = rnd(0, 3);
    steps = k === 0 ? [['×', m], ['+', c]] : k === 1 ? [['+', p], ['×', m]] : k === 2 ? [['×', m], ['−', Math.min(c, x * m - 5)]] : [['+', p], ['×', m], ['−', Math.min(c, (x + p) * m - 5)]];
    left = steps.length; now = steps.reduce(calc, x); log.innerHTML = '';
    const all = steps.flatMap(s => [[s[0], s[1]], [INV[s[0]], s[1]]]);
    pad.innerHTML = shuffle(all).map(s => '<button class="g4-btn" data-o="' + s[0] + '" data-n="' + s[1] + '">' + s[0] + ' ' + s[1] + '</button>').join('');
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask(fmt(now));
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (!b.dataset.o || !left) return;
    const s = steps[left - 1], o = b.dataset.o, n = +b.dataset.n;
    if (o !== INV[s[0]] || n !== s[1]) {
      const inv = steps.some(t => INV[t[0]] === o && t[1] === n);
      out.className = 'g4-out bad'; out.innerHTML = inv ? L.order(s[0] + ' ' + s[1]) : L.same(s[0] + ' ' + s[1]); return;
    }
    const was = now; now = calc(now, [o, n]); left--;
    log.innerHTML += '<li>' + fmt(was) + ' ' + o + ' ' + n + ' = ' + fmt(now) + '</li>'; draw();
    out.className = 'g4-out good';
    if (left) { out.innerHTML = L.step(s[0] + ' ' + s[1], fmt(now)); return; }
    let v = x, chk = ''; steps.forEach(t => { const w = calc(v, t); chk += (chk ? '; ' : '') + fmt(v) + ' ' + t[0] + ' ' + t[1] + ' = ' + fmt(w); v = w; });
    out.innerHTML = L.done(fmt(x), chk);
  });
  fresh();
};
