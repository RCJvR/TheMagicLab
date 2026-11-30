// Grade 5 Math Magician, Chapter 10 sims (long multiplication and division). Each is (L, root) => void and may only use window.G4.

/* 1001 Long multiplication frame: estimate, then the two part products and the total; each box gets its own feedback. */
exports.s1001 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const fr = q(root, 'frame'), out = q(root, 'out');
  let a = 0, b = 0;
  const box = (k, w) => '<input class="g4-input" data-b="' + k + '" inputmode="numeric" aria-label="' + L.lab[k] + '" style="width:' + w + 'px;text-align:right;font-family:inherit">';
  const line = (left, right, note) => '<div style="display:flex;justify-content:flex-end;align-items:center;gap:8px;min-height:46px"><span style="opacity:.75;font-size:15px;margin-right:auto">' + (note || '') + '</span><span style="font-size:22px;min-width:22px;text-align:center">' + left + '</span>' + right + '</div>';
  function fresh() {
    a = rnd(112, 989); b = rnd(1, 9) * 10 + rnd(1, 9); if (b < 12) b = 12 + rnd(0, 7);
    const big = s => '<span style="font-size:26px;font-weight:800;letter-spacing:1px;min-width:120px;text-align:right">' + s + '</span>';
    fr.innerHTML = '<div style="max-width:330px;margin:0 auto">' + line('', box('est', 120), L.est(Math.round(a / 100) * 100, Math.round(b / 10) * 10)) + '<hr style="border:0;border-top:1px dashed rgba(226,232,240,.3);margin:6px 0">' +
      line('', big(fmt(a))) + line('×', big(b)) + '<div style="border-top:3px solid currentColor;margin:2px 0 4px auto;width:170px"></div>' +
      line('', box('p1', 120), L.row1(a, b % 10)) + line('+', box('p2', 120), L.row2(a, b - b % 10)) + '<div style="border-top:3px solid currentColor;margin:2px 0 4px auto;width:170px"></div>' + line('', box('tot', 120), L.totLab) + '</div>';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const u = b % 10, t = b - u, want = { est: Math.round(a / 100) * 100 * Math.round(b / 10) * 10, p1: a * u, p2: a * t, tot: a * b };
    let first = null;
    ['est', 'p1', 'p2', 'tot'].forEach(k => { const i = fr.querySelector('[data-b="' + k + '"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && !first) first = k; });
    if (!first) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(a * b), fmt(want.est)); }
    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(first, a, u, t); }
  }
  root.addEventListener('click', e => { const bt = e.target.closest('button'); if (!bt) return; if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1002 Double and halve: halve one factor and double the other until the product is easy; the product never changes. */
exports.s1002 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const pair = q(root, 'pair'), log = q(root, 'log'), out = q(root, 'out'), inp = q(root, 'ans'), bl = q(root, 'hl'), br = q(root, 'hr');
  let x = 0, y = 0, prod = 0;
  function show() {
    pair.innerHTML = '<span style="font-size:32px;font-weight:900">' + fmt(x) + ' × ' + fmt(y) + '</span>';
    bl.disabled = x % 2 !== 0; br.disabled = y % 2 !== 0;
  }
  function fresh() {
    const R = [10, 100, 100, 1000][rnd(0, 3)], s = rnd(3, 9);
    x = R; y = s; const steps = R === 10 ? 1 : R === 100 ? 2 : 3;
    for (let i = 0; i < steps; i++) { x /= 2; y *= 2; }
    if (Math.random() < 0.5) [x, y] = [y, x];
    prod = x * y; log.innerHTML = ''; inp.value = ''; show();
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const bt = e.target.closest('button'); if (!bt) return;
    if (bt.dataset.k === 'hl' && x % 2 === 0) { log.innerHTML += '<li>' + fmt(x) + ' × ' + fmt(y) + ' = ' + fmt(x / 2) + ' × ' + fmt(y * 2) + '</li>'; x /= 2; y *= 2; show(); }
    else if (bt.dataset.k === 'hr' && y % 2 === 0) { log.innerHTML += '<li>' + fmt(x) + ' × ' + fmt(y) + ' = ' + fmt(x * 2) + ' × ' + fmt(y / 2) + '</li>'; x *= 2; y /= 2; show(); }
    else if (bt.dataset.k === 'check') { const ok = num(inp.value) === prod; out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(fmt(prod)) : L.bad; }
    else if (bt.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) { q(root, 'check').click(); } });
  fresh();
};

/* 1003 Clue board division: subtract multiples of the divisor from a clue board until less than the divisor is left. */
exports.s1003 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const task = q(root, 'task'), board = q(root, 'board'), log = q(root, 'log'), left = q(root, 'left'), out = q(root, 'out'), iq = q(root, 'q'), ir = q(root, 'r');
  let d = 17, N = 442, rem = 442, got = 0;
  const MULTS = [100, 50, 20, 10, 5, 2, 1];
  function draw() {
    board.innerHTML = MULTS.filter(m => m * d <= N).map(m => '<button class="g4-btn ghost" data-m="' + m + '"' + (m * d > rem ? ' disabled' : '') + ' style="min-width:120px">' + m + ' × ' + d + ' = ' + fmt(m * d) + '</button>').join('');
    left.textContent = L.left(fmt(rem), got);
  }
  function fresh() {
    d = rnd(12, 39); const qq = Math.random() < 0.5 ? rnd(11, 40) : rnd(41, 150); N = qq * d + rnd(0, d - 1); if (N < 200) N += d * 10;
    rem = N; got = 0; log.innerHTML = ''; iq.value = ''; ir.value = '';
    task.textContent = fmt(N) + ' ÷ ' + d + ' = ?'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask(d);
  }
  root.addEventListener('click', e => {
    const bt = e.target.closest('button'); if (!bt) return;
    if (bt.dataset.m) { const m = +bt.dataset.m; if (m * d > rem) return; log.innerHTML += '<li>' + fmt(rem) + ' − ' + fmt(m * d) + ' = ' + fmt(rem - m * d) + ' &nbsp;(' + m + ' × ' + d + ')</li>'; rem -= m * d; got += m; draw(); out.className = 'g4-out'; out.innerHTML = rem < d ? L.done : L.more; return; }
    if (bt.dataset.k === 'undo') { fresh(); return; }
    if (bt.dataset.k === 'new') return fresh();
    if (bt.dataset.k !== 'check') return;
    const Q = Math.floor(N / d), R = N % d, ok = num(iq.value) === Q && (num(ir.value) || 0) === R;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(fmt(N), d, Q, R, fmt(Q * d)) : rem >= d ? L.notDone(d) : L.bad;
  });
  fresh();
};

/* 1004 Check by multiplying: is the division right? Work out quotient × divisor + remainder and compare. */
exports.s1004 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const st = q(root, 'st'), out = q(root, 'out'), inp = q(root, 'prod'), sc = q(root, 'score');
  let N = 0, d = 0, qq = 0, r = 0, truth = true, right = 0, tries = 0, done = false;
  function fresh() {
    d = rnd(12, 48); const Q = rnd(21, 199), R = rnd(0, d - 1); N = Q * d + R; truth = Math.random() < 0.5;
    qq = Q; r = R;
    if (!truth) { if (Math.random() < 0.5) qq = Q + (Math.random() < 0.5 ? 1 : -1); else r = (R + rnd(1, d - 1)) % d; } // a different quotient or remainder can never give N
    st.innerHTML = '<span style="font-size:26px;font-weight:900">' + fmt(N) + ' ÷ ' + d + ' = ' + qq + (r ? ' ' + L.remWord + ' ' + r : '') + '</span>';
    inp.value = ''; done = false; out.className = 'g4-out'; out.innerHTML = L.ask(qq, d, r);
  }
  root.addEventListener('click', e => {
    const bt = e.target.closest('button'); if (!bt) return;
    if (bt.dataset.k === 'new') return fresh();
    if (!bt.dataset.v || done) return;
    const p = num(inp.value), want = qq * d + r;
    if (p !== want) { out.className = 'g4-out bad'; out.innerHTML = L.badProd(qq, d, r); return; }
    done = true; tries++;
    const ok = (bt.dataset.v === 'yes') === (want === N); if (ok) right++;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = (ok ? L.yes : L.no) + ' ' + (want === N ? L.isRight(fmt(want)) : L.isWrong(fmt(want), fmt(N), Math.floor(N / d), N % d));
    sc.textContent = L.score(right, tries);
  });
  fresh();
};
