// Grade 6 Math Magician, Chapter 1 sims (whole numbers). Each is (L, root) => void and may only use window.G4.

/* 101 Nine-digit builder: three groups of three digits (millions, thousands, units). */
exports.s101 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const grid = q(root, 'grid'), out = q(root, 'out'), tgt = q(root, 'target'), live = q(root, 'live');
  let d = Array(9).fill(0), target = 0;
  const val = () => d.reduce((a, x) => a * 10 + x, 0);
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:5px;max-width:460px;margin:10px auto';
  function draw() {
    grid.innerHTML = [0, 1, 2].map(g => '<div style="border:1.5px solid rgba(226,232,240,.35);border-radius:10px;padding:5px 2px;text-align:center"><div style="font-size:13px;font-weight:800;margin-bottom:4px">' + L.groups[g] + '</div><div style="display:flex;justify-content:center">' +
      [0, 1, 2].map(k => { const i = g * 3 + k; const bt = (dir, s, lab) => '<button class="g4-btn ghost" data-' + dir + '="' + i + '" aria-label="' + lab + ' ' + L.names[i] + '" style="padding:0;width:100%;height:30px;min-height:0;min-width:0;font-size:12px">' + s + '</button>';
        return '<div style="flex:1;min-width:0;padding:0 1px">' + bt('up', '▲', L.up) + '<div style="font-size:28px;font-weight:900;padding:4px 0">' + d[i] + '</div>' + bt('dn', '▼', L.dn) + '</div>'; }).join('') + '</div></div>').join('');
    live.innerHTML = '<b>' + fmt(val()) + '</b>';
  }
  function fresh() {
    const g = [rnd(1, 999), rnd(0, 3) ? rnd(1, 99) : 0, rnd(0, 3) ? rnd(1, 999) : rnd(1, 9)];
    if (Math.random() < 0.3) g[1] = rnd(100, 999);
    target = g[0] * 1000000 + g[1] * 1000 + g[2];
    tgt.textContent = L.say(g[0], g[1], g[2]);
    d = Array(9).fill(0); out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const focus = b.dataset.up ? '[data-up="' + b.dataset.up + '"]' : b.dataset.dn ? '[data-dn="' + b.dataset.dn + '"]' : '';
    if (b.dataset.up) { const i = +b.dataset.up; d[i] = (d[i] + 1) % 10; draw(); }
    else if (b.dataset.dn) { const i = +b.dataset.dn; d[i] = (d[i] + 9) % 10; draw(); }
    else if (b.dataset.k === 'check') {
      const want = String(target).padStart(9, '0').split('').map(Number), i = d.findIndex((x, k) => x !== want[k]);
      out.className = 'g4-out ' + (i < 0 ? 'good' : 'bad'); out.innerHTML = i < 0 ? L.good(fmt(target)) : L.bad(L.names[i], d[i], want[i]);
    } else if (b.dataset.k === 'new') fresh();
    if (focus) grid.querySelector(focus).focus({ preventScroll: true });
  });
  fresh();
};

/* 102 Digit Dash: seven digits come one at a time; place each one to make a bigger number than the robot. */
exports.s102 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const me = q(root, 'me'), bot = q(root, 'bot'), card = q(root, 'card'), out = q(root, 'out');
  let digits = [], turn = 0, mine = [], his = [];
  const cell = (v, i, tap) => '<button class="g4-btn ghost" ' + (tap ? 'data-i="' + i + '"' : 'disabled') + ' aria-label="' + L.names[i] + (v === null ? '' : ': ' + v) + '" style="flex:1;min-width:0;padding:0;height:46px;font-size:24px;font-weight:900;opacity:1' + (i === 1 || i === 4 ? ';margin-left:9px' : '') + '">' + (v === null ? '·' : v) + '</button>';
  function draw(end) {
    me.innerHTML = mine.map((v, i) => cell(v, i, v === null && !end)).join('');
    bot.innerHTML = his.map((v, i) => cell(end ? v : v === null ? null : '?', i, false)).join('');
    card.textContent = end ? '' : digits[turn];
  }
  function fresh() {
    digits = Array.from({ length: 7 }, () => rnd(0, 9)); if (digits.every(x => !x)) digits[0] = 5;
    turn = 0; mine = Array(7).fill(null); his = Array(7).fill(null);
    draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function robot(v) {
    const want = Math.round((9 - v) / 9 * 6); let best = -1;
    his.forEach((x, i) => { if (x === null && (best < 0 || Math.abs(i - want) < Math.abs(best - want))) best = i; });
    his[best] = v;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.i === undefined || turn > 6) return;
    mine[+b.dataset.i] = digits[turn]; robot(digits[turn]); turn++;
    if (turn < 7) { draw(false); return; }
    draw(true);
    const A = +mine.join(''), B = +his.join(''), best = +digits.slice().sort((x, y) => y - x).join('');
    const i = mine.findIndex((v, k) => v !== his[k]);
    out.className = 'g4-out ' + (A >= B ? 'good' : 'bad');
    out.innerHTML = fmt(A) + ' ' + (A > B ? '&gt;' : A < B ? '&lt;' : '=') + ' ' + fmt(B) + '. ' + (i < 0 ? L.tie : L.res(A > B, L.names[i], mine[i], his[i])) + ' ' + (A === best ? L.perfect : L.best(fmt(best)));
  });
  fresh();
};

/* 103 Round catcher: tap every number that rounds to the target. */
exports.s103 = function (L, root) {
  const { q, rnd, fmt, shuffle } = window.G4;
  const pool = q(root, 'pool'), goal = q(root, 'goal'), out = q(root, 'out');
  let base = 100, T = 0, cards = [], pick = new Set();
  q(root, 'bases').innerHTML = [5, 10, 100, 1000].map(b => '<button class="g4-btn ghost" data-b="' + b + '">' + L.toB(fmt(b)) + '</button>').join('');
  const rd = v => Math.floor(v / base + 0.5) * base;
  function draw() { pool.innerHTML = cards.map((n, i) => '<button class="g4-btn ghost" data-i="' + i + '" aria-pressed="' + pick.has(i) + '" style="font-size:19px;min-width:134px">' + fmt(n) + '</button>').join(''); }
  function fresh() {
    root.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.b === base));
    T = rnd(1200, 98000) * 1000 + rnd(0, 999) * (base === 1000 ? 1000 : 1); T = rd(T);
    const lo = base === 5 ? -2 : -base / 2, hi = base === 5 ? 2 : base / 2 - 1, set = new Set();
    if (base > 5) { set.add(T + lo); set.add(T + hi + 1); }
    let guard = 0;
    while (set.size < 4 && guard++ < 99) set.add(T + rnd(lo, hi));
    while (set.size < 6 && guard++ < 999) set.add(T + (Math.random() < 0.5 ? lo - rnd(1, Math.max(3, base * 0.4)) : hi + rnd(2, Math.max(4, base * 0.4))));
    cards = shuffle([...set]); pick = new Set(); draw();
    goal.innerHTML = L.goal(fmt(T), fmt(base)); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.b) { base = +b.dataset.b; return fresh(); }
    if (b.dataset.i !== undefined) { const i = +b.dataset.i; pick.has(i) ? pick.delete(i) : pick.add(i); draw(); pool.querySelector('[data-i="' + i + '"]').focus({ preventScroll: true }); return; }
    if (b.dataset.k === 'new') return fresh();
    const i = cards.findIndex((n, k) => (rd(n) === T) !== pick.has(k));
    if (i < 0) { out.className = 'g4-out good'; out.innerHTML = base === 5 ? L.good5(fmt(T - 2), fmt(T + 2)) : L.good(fmt(T - base / 2), fmt(T + base / 2 - 1)); return; }
    const n = cards[i], low = Math.floor(n / base) * base;
    out.className = 'g4-out bad'; out.innerHTML = L.bad(fmt(n), fmt(low), fmt(low + base), fmt(rd(n)), (n - low) * 2 === base);
  });
  fresh();
};

/* 104 Factor rectangles: arrange n tiles in equal rows to find every factor pair. */
exports.s104 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), goal = q(root, 'goal'), list = q(root, 'list'), rw = q(root, 'rows');
  const NS = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48];
  let n = 24, r = 1, found = [];
  const pairs = () => { const p = []; for (let k = 1; k * k <= n; k++) if (n % k === 0) p.push(k); return p; };
  function draw() {
    const c = Math.ceil(n / r), s = Math.min(380 / c, 200 / r, 44), full = n % r === 0, base = Math.floor(n / r);
    // n tiles dealt into r rows: the first (n mod r) rows get one tile more, so rows are equal only when r is a factor
    let g = '';
    for (let y = 0; y < r; y++) { const len = base + (y < n % r ? 1 : 0); for (let x = 0; x < len; x++) g += '<rect x="' + (200 - c * s / 2 + x * s + 0.8).toFixed(1) + '" y="' + (4 + y * s + 0.8).toFixed(1) + '" width="' + (s - 1.6).toFixed(1) + '" height="' + (s - 1.6).toFixed(1) + '" rx="' + Math.min(4, s / 6) + '" fill="' + (full ? '#9ed43c' : x >= base ? '#f43f5e' : '#94a3b8') + '"/>'; }
    svg.setAttribute('viewBox', '0 0 400 ' + (r * s + 8).toFixed(0)); svg.innerHTML = g;
    rw.textContent = r; list.innerHTML = found.length ? found.slice().sort((a, b) => a - b).map(k => '<b>' + k + ' × ' + n / k + '</b>').join(' &nbsp; ') : '–';
  }
  function fresh() { let m; do m = NS[rnd(0, NS.length - 1)]; while (m === n); n = m; r = 1; found = []; goal.innerHTML = L.goal(n); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  const say = (c, h) => { out.className = 'g4-out' + c; out.innerHTML = h; };
  root.addEventListener('click', e => {
    const k = (e.target.closest('button') || { dataset: {} }).dataset.k; if (!k) return;
    if (k === 'new') return fresh();
    if (k === 'less' || k === 'more') { r = Math.max(1, Math.min(8, r + (k === 'more' ? 1 : -1))); draw(); return; }
    if (k === 'save') {
      if (n % r) return say(' bad', L.left(n, r, Math.floor(n / r), n % r));
      const a = Math.min(r, n / r);
      if (found.includes(a)) return say('', r > n / r ? L.turned(r, n / r) : L.again);
      found.push(a); draw(); return say(' good', L.saved(r, n / r, n));
    }
    if (k === 'check') {
      const p = pairs(), miss = p.length - found.length;
      if (miss) return say(' bad', L.miss(miss));
      const f = [...new Set(p.concat(p.map(x => n / x)))].sort((a, b) => a - b);
      say(' good', L.all(n, f.join('; '), f.length));
    }
  });
  fresh();
};

/* 105 Prime sieve: tap the next prime to cross out its multiples; what is left to 100 is prime. Then a quick quiz. */
exports.s105 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), quiz = q(root, 'quiz'), qn = q(root, 'qn');
  let cut = new Map(), primes = [], done = false, ask = 0, answered = false;
  const COL = { 2: '#38bdf8', 3: '#f59e0b', 5: '#22c55e', 7: '#c084fc' };
  function draw() {
    let g = '';
    for (let n = 1; n <= 100; n++) {
      const x = ((n - 1) % 10) * 40, y = Math.floor((n - 1) / 10) * 40, c = cut.get(n), p = primes.includes(n);
      g += '<g data-n="' + n + '" style="cursor:pointer"><rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="37" height="37" rx="6" fill="' + (p ? '#9ed43c' : 'rgba(148,163,184,.14)') + '" stroke="' + (c ? COL[c] || '#64748b' : 'rgba(226,232,240,.4)') + '" stroke-width="1.5"/><text x="' + (x + 20) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="20" font-weight="800" fill="' + (p ? '#10220a' : c !== undefined ? '#8fa0b7' : '#fff') + '">' + n + '</text>' +
        (c !== undefined ? '<line x1="' + (x + 6) + '" y1="' + (y + 34) + '" x2="' + (x + 34) + '" y2="' + (y + 6) + '" stroke="' + (COL[c] || '#94a3b8') + '" stroke-width="3" opacity=".8"/>' : '') + '</g>';
    }
    svg.innerHTML = g;
  }
  function next() { let n = 2; while (cut.has(n) || primes.includes(n)) n++; return n; }
  function newQuiz() { ask = rnd(2, 100); if (Math.random() < 0.45) { const ps = [...primes]; ask = ps[rnd(0, ps.length - 1)]; } answered = false; qn.textContent = ask; }
  function fresh() { cut = new Map([[1, 0]]); primes = []; done = false; quiz.style.display = 'none'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  const isP = n => { if (n < 2) return 0; for (let k = 2; k * k <= n; k++) if (n % k === 0) return k; return 1; };
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) {
      if (b.dataset.k === 'new') return fresh();
      if (b.dataset.k === 'again') { newQuiz(); out.className = 'g4-out'; out.innerHTML = L.quiz; return; }
      if (!b.dataset.v || answered) return;
      const k = isP(ask), ok = (k === 1) === (b.dataset.v === 'p'); answered = true;
      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + (k === 1 ? L.isPrime(ask) : L.isComp(ask, k, ask / k)); return;
    }
    const t = e.target.closest('[data-n]'); if (!t || done) return;
    const n = +t.dataset.n, want = next();
    if (n === 1) { out.className = 'g4-out bad'; out.innerHTML = L.one; return; }
    if (n !== want) { out.className = 'g4-out bad'; out.innerHTML = primes.includes(n) ? L.had(n) : cut.has(n) ? L.crossed(n, cut.get(n)) : L.smaller(n); return; }
    primes.push(n); let c = 0;
    for (let m = n * 2; m <= 100; m += n) if (!cut.has(m)) { cut.set(m, n); c++; }
    out.className = 'g4-out good'; out.innerHTML = L.hit(n, c);
    if (n === 7) {
      for (let m = 11; m <= 100; m++) if (!cut.has(m)) primes.push(m);
      done = true; out.innerHTML += ' ' + L.done(primes.length); quiz.style.display = ''; newQuiz();
    }
    draw();
  });
  fresh();
};
