// Grade 5 Math Magician, Chapter 14 sims (numeric and geometric patterns). Each is (L, root) => void and may only use window.G4.

/* Static matchstick pattern for questions: kind 'sq' (squares in a row), 'tri' (triangles in a row), 'house'; stages 1..k. */
exports.sticks = function (kind, k, w, labs) {
  let g = '', x0 = 6;
  const ln = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
  for (let n = 1; n <= k; n++) {
    const u = 22, base = 70, wd = kind === 'tri' ? (n + 1) / 2 * u : n * u;
    const pad = labs ? Math.max(0, ((labs.length + 2) * 8.6 - wd) / 2) : 0; x0 += pad; // room for the word under a narrow figure
    if (kind === 'tri') { // a strip of n triangles, alternately up and down: 2n + 1 sticks
      const h = u * 0.87, P = k => k % 2 ? [x0 + u / 2 + (k - 1) / 2 * u, base - h] : [x0 + k / 2 * u, base];
      for (let k = 0; k < n + 1; k++) { const a = P(k), b = P(k + 1); g += ln(a[0], a[1], b[0], b[1]); }
      for (let k = 0; k < n; k++) { const a = P(k), b = P(k + 2); g += ln(a[0], a[1], b[0], b[1]); }
    }
    for (let i = 0; i < (kind === 'tri' ? 0 : n); i++) {
      const x = x0 + i * u;
      if (kind === 'sq') { g += ln(x, base, x + u, base) + ln(x, base - u, x + u, base - u) + ln(x + u, base, x + u, base - u); if (!i) g += ln(x, base, x, base - u); }
      else { g += ln(x, base, x + u, base) + ln(x + u, base, x + u, base - u) + ln(x, base - u, x + u / 2, base - u * 1.7) + ln(x + u / 2, base - u * 1.7, x + u, base - u); if (!i) g += ln(x, base, x, base - u); }
    }
    g += '<text x="' + (x0 + wd / 2) + '" y="' + (base + 22) + '" font-size="15" font-weight="800" text-anchor="middle" fill="currentColor">' + (labs ? labs + ' ' : '') + n + '</text>';
    x0 += wd + pad + (labs ? 16 : 26);
  }
  return '<svg viewBox="0 0 ' + x0 + ' 100" style="width:' + (w || Math.min(330, x0 * 1.1)) + 'px;max-width:100%;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1401 Pattern gaps: a sequence with a constant difference or ratio and two gaps; fill them in. */
exports.s1401 = function (L, root) {
  const { q, rnd, num, fmt, shuffle } = window.G4;
  const row = q(root, 'row'), out = q(root, 'out');
  let seq = [], gaps = [], kind = 'add', step = 0;
  function fresh() {
    const r = rnd(0, 3);
    if (r === 0) { kind = 'add'; step = [3, 4, 6, 7, 8, 9, 11, 12, 15, 25, 50, 125][rnd(0, 11)]; const s = rnd(1, 60); seq = [0, 1, 2, 3, 4, 5].map(i => s + i * step); }
    else if (r === 1) { kind = 'sub'; step = [3, 4, 6, 7, 9, 11, 12, 25, 75][rnd(0, 8)]; const s = step * 6 + rnd(5, 200); seq = [0, 1, 2, 3, 4, 5].map(i => s - i * step); }
    else if (r === 2) { kind = 'mul'; step = [2, 3, 10][rnd(0, 2)]; const s = step === 10 ? rnd(2, 9) : step === 3 ? rnd(1, 4) : rnd(1, 12); seq = [0, 1, 2, 3, 4, 5].map(i => s * Math.pow(step, i)); }
    else { kind = 'div'; step = [2, 10][rnd(0, 1)]; const e = rnd(1, 9); seq = [5, 4, 3, 2, 1, 0].map(i => e * Math.pow(step, i)); }
    gaps = shuffle([1, 2, 3, 4, 5]).slice(0, 2);
    row.innerHTML = seq.map((n, i) => gaps.includes(i) ? '<input class="g4-input" data-i="' + i + '" inputmode="numeric" aria-label="' + L.box + '" style="width:96px">' : '<span class="g4-big" style="font-size:22px">' + fmt(n) + '</span>').join('<span aria-hidden="true" style="opacity:.45;font-size:22px">;</span>');
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const bad = gaps.filter(i => { const inp = row.querySelector('[data-i="' + i + '"]'), ok = num(inp.value) === seq[i]; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; return !ok; });
    out.className = 'g4-out ' + (bad.length ? 'bad' : 'good');
    out.innerHTML = bad.length ? L.bad : L.good(kind, step);
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1402 Two-step flow diagram: work out the missing outputs, and the input that gives an output. */
exports.s1402 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const fl = q(root, 'flow'), out = q(root, 'out');
  let a = 2, b = 1, ins = [], outs = [], blankOut = [], blankIn = 0;
  const f = x => x * a + b;
  function fresh() {
    a = rnd(2, 9); b = rnd(1, 12) * (Math.random() < 0.25 ? -1 : 1); if (b < 0 && a < 4) b = -b;
    const pool = []; while (pool.length < 4) { const v = rnd(1, 12); if (!pool.includes(v) && f(v) > 0) pool.push(v); }
    ins = pool; outs = ins.map(f); blankOut = [0, rnd(1, 2)]; blankIn = 3;
    const cell = (v, k, i) => '<td style="padding:3px 2px;text-align:center">' + ((k === 'o' && blankOut.includes(i)) || (k === 'i' && i === blankIn) ? '<input class="g4-input" data-' + k + '="' + i + '" inputmode="numeric" aria-label="' + (k === 'o' ? L.output : L.input) + '" style="width:52px">' : '<strong style="font-size:20px">' + v + '</strong>') + '</td>';
    fl.innerHTML = '<div style="display:flex;justify-content:center;gap:6px;align-items:center;margin:6px 0;font-size:20px;font-weight:800;flex-wrap:wrap"><span>' + L.input + '</span><span>→</span><span style="border:2px solid #fbbf24;border-radius:10px;padding:4px 10px">× ' + a + '</span><span>→</span><span style="border:2px solid #fbbf24;border-radius:10px;padding:4px 10px">' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + '</span><span>→</span><span>' + L.output + '</span></div>' +
      '<table style="margin:4px auto;border-collapse:collapse"><tr><th style="padding:3px 4px;text-align:left">' + L.input + '</th>' + ins.map((v, i) => cell(v, 'i', i)).join('') + '</tr><tr><th style="padding:3px 4px;text-align:left">' + L.output + '</th>' + outs.map((v, i) => i === blankIn ? '<td style="padding:3px 2px;text-align:center"><strong style="font-size:20px">' + v + '</strong></td>' : cell(v, 'o', i)).join('') + '</tr></table>';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    let wrongOut = false, wrongIn = false;
    blankOut.forEach(i => { const inp = fl.querySelector('[data-o="' + i + '"]'), ok = num(inp.value) === outs[i]; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok) wrongOut = true; });
    const ii = fl.querySelector('[data-i="' + blankIn + '"]'), okI = num(ii.value) === ins[blankIn]; ii.style.borderColor = okI ? '#22c55e' : '#f43f5e'; wrongIn = !okI;
    out.className = 'g4-out ' + (wrongOut || wrongIn ? 'bad' : 'good');
    out.innerHTML = wrongOut ? L.badOut(a, b) : wrongIn ? L.badIn(outs[blankIn], b, a) : L.good;
  }
  root.addEventListener('click', e => { const bt = e.target.closest('button'); if (!bt) return; if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1403 Matchstick patterns: see stages 1–3, fill in the table for stages 4, 5 and 10, then find the stage that uses N sticks. */
exports.s1403 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const pic = q(root, 'pic'), tb = q(root, 'tb'), out = q(root, 'out');
  const K = { sq: [3, 1], tri: [2, 1], house: [4, 1] };
  let kind = 'sq', m = 3, c = 1, big = 0, N = 0;
  const f = n => m * n + c;
  function fresh() {
    kind = ['sq', 'tri', 'house'][rnd(0, 2)]; [m, c] = K[kind]; big = [10, 20, 50][rnd(0, 2)]; N = f(rnd(12, 30));
    pic.innerHTML = L.sticks(kind, 3, 320, L.stage);
    const cell = k => '<input class="g4-input" data-s="' + k + '" inputmode="numeric" aria-label="' + L.stage + ' ' + k + '" style="width:50px">';
    tb.innerHTML = '<table style="margin:6px auto;border-collapse:collapse;font-size:17px"><tr><th style="padding:3px 3px;text-align:left;font-size:15px">' + L.stage + '</th><td style="padding:3px 4px">1</td><td style="padding:3px 4px">2</td><td style="padding:3px 4px">3</td><td style="padding:3px 4px">4</td><td style="padding:3px 4px">5</td><td style="padding:3px 4px">' + big + '</td></tr><tr><th style="padding:3px 3px;text-align:left;font-size:15px">' + L.sticksW + '</th><td style="padding:3px 4px">' + f(1) + '</td><td style="padding:3px 4px">' + f(2) + '</td><td style="padding:3px 4px">' + f(3) + '</td><td>' + cell(4) + '</td><td>' + cell(5) + '</td><td>' + cell(big) + '</td></tr></table><p style="text-align:center;font-size:18px;margin:6px 0">' + L.which(N) + ' <input class="g4-input" data-s="N" inputmode="numeric" aria-label="' + L.stage + '" style="width:50px"></p>';
    out.className = 'g4-out'; out.innerHTML = L.ask(m);
  }
  function check() {
    const want = { 4: f(4), 5: f(5), [big]: f(big), N: (N - c) / m }; let first = null;
    Object.keys(want).forEach(k => { const i = tb.querySelector('[data-s="' + k + '"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first === null) first = k; });
    out.className = 'g4-out ' + (first === null ? 'good' : 'bad');
    out.innerHTML = first === null ? L.good(m, c) : first === 'N' ? L.badN(N, c, m) : +first === big ? L.badBig(big, m, c) : L.bad(m);
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1404 Same rule, different forms: which description fits every pair in the table? */
exports.s1404 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const tb = q(root, 'tb'), opts = q(root, 'opts'), out = q(root, 'out');
  let right = '', done = false;
  function fresh() {
    const a = rnd(2, 6), b = rnd(1, 9), ins = [1, 2, 3, 5].map(x => x + rnd(0, 1) * 0), outs = ins.map(x => a * x + b);
    // distractors that work for the first pair only (or for none)
    const cand = [
      { k: 'w', a, b, ok: true },
      { k: 's', a, b, ok: true },
      { k: 'f', a, b, ok: true },
      { k: 'w', a: 1, b: outs[0] - ins[0], ok: false },
      { k: 's', a: a + 1, b: Math.max(1, b - 1), ok: false },
      { k: 'f', a: b > 1 && b !== a ? b : a + 2, b: b > 1 && b !== a ? a : b, ok: false },
      { k: 'p', a, b, ok: false }
    ].filter(o => o.ok || !ins.every(x => (o.k === 'p' ? (x + o.b) * o.a : x * o.a + o.b) === a * x + b));
    const good = cand.filter(o => o.ok)[rnd(0, 2)], bad = shuffle(cand.filter(o => !o.ok)).slice(0, 3);
    const all = shuffle([good].concat(bad));
    right = String(all.indexOf(good)); done = false;
    tb.innerHTML = '<table style="margin:6px auto;border-collapse:collapse;font-size:20px"><tr><th style="padding:4px 8px;text-align:left">' + L.input + '</th>' + ins.map(v => '<td style="padding:4px 10px">' + v + '</td>').join('') + '</tr><tr><th style="padding:4px 8px;text-align:left">' + L.output + '</th>' + outs.map(v => '<td style="padding:4px 10px">' + v + '</td>').join('') + '</tr></table>';
    opts.innerHTML = all.map((o, i) => '<button class="g4-btn ghost" data-o="' + i + '" style="display:block;width:100%;margin:6px 0;font-size:18px;text-align:left">' + L.form(o.k, o.a, o.b) + '</button>').join('');
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.o === undefined || done) return;
    const ok = b.dataset.o === right; if (ok) done = true;
    b.setAttribute('aria-pressed', 'true');
    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good : L.bad;
  });
  fresh();
};
