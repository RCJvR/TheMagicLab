// Grade 5 Math Magician, Chapter 2 sims (addition and subtraction). Each is (L, root) => void and may only use window.G4.

/* 201 Jump there: break the second number into place-value jumps to get from the start to the answer. */
exports.s201 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const out = q(root, 'out'), task = q(root, 'task'), cur = q(root, 'cur'), hist = q(root, 'hist'), pad = q(root, 'pad');
  let a = 0, b = 0, sign = 1, now = 0, jumps = [];
  const STEP = [10000, 1000, 100, 10, 1];
  function fresh() {
    sign = Math.random() < 0.5 ? 1 : -1;
    a = rnd(12000, 69999); b = rnd(1101, 9999);
    if (String(b).replace(/0/g, '').length < 3) b += 111;
    now = a; jumps = [];
    task.innerHTML = fmt(a) + ' ' + (sign > 0 ? '+' : '−') + ' ' + fmt(b) + ' = ?';
    pad.innerHTML = STEP.map(s => '<button class="g4-btn" data-j="' + s + '">' + (sign > 0 ? '+' : '−') + ' ' + fmt(s) + '</button>').join('') + '<button class="g4-btn ghost" data-k="undo">' + L.undo + '</button>';
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function draw() {
    cur.textContent = fmt(now);
    hist.innerHTML = jumps.length ? fmt(a) + jumps.map(j => ' ' + (sign > 0 ? '+' : '−') + ' ' + fmt(j)).join('') + ' = <b>' + fmt(now) + '</b>' : '';
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') return fresh();
    if (t.dataset.k === 'undo') { if (jumps.length) { now -= sign * jumps.pop(); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; } return; }
    if (!t.dataset.j) return;
    const goal = a + sign * b, j = +t.dataset.j;
    if ((goal - now) * sign <= 0) return;
    jumps.push(j); now += sign * j; draw();
    const left = (goal - now) * sign;
    if (left === 0) {
      const best = String(b).split('').reduce((s, d) => s + +d, 0);
      out.className = 'g4-out good'; out.innerHTML = L.done(fmt(goal), jumps.length, best);
    } else if (left < 0) { out.className = 'g4-out bad'; out.innerHTML = L.over(fmt(-left)); }
    else { out.className = 'g4-out'; out.innerHTML = L.left(fmt(left)); }
  });
  fresh();
};

/* 202 / 203 Column calculator: type the answer digits from right to left; a wrong column explains the carry or exchange. */
exports.col = function (L, root) {
  const { q, rnd } = window.G4;
  const grid = q(root, 'grid'), out = q(root, 'out');
  const add = L.op === '+';
  let a = 0, b = 0, ans = 0, n = 6;
  function fresh() {
    if (add) { a = rnd(10000, 89999); b = Math.random() < 0.4 ? rnd(10000, 99999 - a) : rnd(1000, 9999); }
    else { a = rnd(20000, 99999); if (Math.random() < 0.4) a = Math.floor(a / 1000) * 1000 + rnd(0, 9) * 10; b = rnd(1000, a - 1000); }
    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);
    const row = (v, lab) => '<tr><td style="padding:0 6px;font-size:24px;text-align:right">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style="width:34px;text-align:center">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';
    grid.innerHTML = '<table style="border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff">' +
      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style="font-size:12px;font-family:inherit;opacity:.6;font-weight:600">' + c + '</th>').join('') + '</tr>' +
      row(a, '') + row(b, add ? '+' : '−') +
      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style="border-top:3px solid #e2e8f0;padding-top:6px"><input class="g4-input" data-i="' + i + '" inputmode="numeric" maxlength="1" aria-label="' + L.digit + ' ' + L.cols[6 - n + i] + '" style="width:34px;padding:4px 0;text-align:center;font-size:24px"></td>').join('') + '</tr></table>';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const want = String(ans).padStart(n, ' ');
    const ins = [...grid.querySelectorAll('input')];
    let bad = -1;
    for (let i = n - 1; i >= 0; i--) {
      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];
      const ok = v === w || (w === '' && v === '0');
      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';
      if (!ok && bad < 0) bad = i;
    }
    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }
    // explain the first wrong column from the right
    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);
    let carry = 0;
    for (let i = n - 1; i >= 0; i--) {
      if (add) {
        const s = da[i] + db[i] + carry;
        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }
        carry = s >= 10 ? 1 : 0;
      } else {
        const top = da[i] - carry, ex = top < db[i];
        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }
        carry = ex ? 1 : 0;
      }
    }
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('input', e => {
    if (!e.target.matches('input[data-i]')) return;
    const i = +e.target.dataset.i;
    if (e.target.value && i > 0) grid.querySelector('[data-i="' + (i - 1) + '"]').focus();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 204 Does it make sense? Estimate to judge a claimed answer, then see the inverse check. */
exports.s204 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const task = q(root, 'task'), out = q(root, 'out'), sc = q(root, 'score');
  let a = 0, b = 0, add = true, real = 0, shown = 0, done = false, right = 0, tries = 0;
  const r1000 = v => Math.round(v / 1000) * 1000;
  function fresh() {
    add = Math.random() < 0.5; a = rnd(12000, 89000); b = rnd(2000, add ? 9999 : a - 2000);
    if (!add && b > 60000) b = rnd(2000, 40000);
    real = add ? a + b : a - b;
    const k = rnd(0, 3);
    shown = k === 0 ? real + (Math.random() < 0.5 ? 10000 : -10000) : k === 1 ? real + (add ? -1 : 1) * 2 * b : real;
    if (shown <= 0) shown = real;
    done = false;
    task.innerHTML = fmt(a) + ' ' + (add ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(shown);
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') return fresh();
    if (!t.dataset.v || done) return;
    done = true; tries++;
    const ok = shown === real, said = t.dataset.v === 'yes', est = add ? r1000(a) + r1000(b) : r1000(a) - r1000(b);
    const good = said === ok; if (good) right++;
    const check = add ? fmt(real) + ' − ' + fmt(b) + ' = ' + fmt(a) : fmt(real) + ' + ' + fmt(b) + ' = ' + fmt(a);
    out.className = 'g4-out ' + (good ? 'good' : 'bad');
    out.innerHTML = L.res(good, ok, fmt(r1000(a)) + ' ' + (add ? '+' : '−') + ' ' + fmt(r1000(b)) + ' = ' + fmt(est), fmt(real), check);
    sc.textContent = L.score(right, tries);
  });
  fresh();
};
