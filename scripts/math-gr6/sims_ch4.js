// Grade 6 Math Magician, Chapter 4 sims (common fractions). Each is (L, root) => void and may only use window.G4.
// The static figure helpers (F, bar, pie, dots, nline) are the Grade 5 ones; grid100 is new.
const base = require('../math-gr5/sims_ch8.js');
Object.assign(exports, { F: base.F, bar: base.bar, pie: base.pie, dots: base.dots, nline: base.nline });
/* A 10 by 10 grid with the first k small squares shaded, column by column. */
exports.grid100 = k => { let g = ''; for (let i = 0; i < 100; i++) g += `<rect x="${3 + Math.floor(i / 10) * 20}" y="${3 + (i % 10) * 20}" width="20" height="20" fill="${i < k ? '#f59e0b' : 'rgba(148,163,184,.12)'}" stroke="currentColor" stroke-width="1"/>`; return `<svg viewBox="0 0 206 206" style="display:block;width:100%;max-width:210px;margin:10px 0" role="img" aria-hidden="true">${g}<rect x="3" y="3" width="200" height="200" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`; };

/* 401 Cut it again: cut every part of the top bar into smaller equal parts to make an equivalent fraction. */
exports.s401 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), goal = q(root, 'goal'), inp = q(root, 'ans'), cut = q(root, 'cut'), out = q(root, 'out');
  let a = 2, b = 3, k = 1, K = 4;
  function row(y, n, on, col) {
    let g = ''; const w = 388 / n;
    for (let i = 0; i < n; i++) g += '<rect x="' + (6 + i * w).toFixed(2) + '" y="' + y + '" width="' + w.toFixed(2) + '" height="50" fill="' + (i < on ? col : 'rgba(148,163,184,.12)') + '" stroke="#e2e8f0" stroke-width="' + (n > 40 ? 1 : 2) + '"/>';
    return g;
  }
  function draw() {
    let g = row(6, b, a, '#f59e0b') + row(76, b * k, a * k, '#38bdf8');
    for (let i = 0; i <= b; i++) { const x = 6 + i * 388 / b; g += '<line x1="' + x + '" y1="56" x2="' + x + '" y2="76" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4 3"/>'; }
    svg.innerHTML = g; cut.textContent = L.cuts(k, b * k);
  }
  function fresh() {
    b = [2, 3, 4, 5, 6, 8, 10][rnd(0, 6)]; a = rnd(1, b - 1);
    K = b === 10 ? [2, 3, 10][rnd(0, 2)] : rnd(2, b > 5 ? 5 : 7); k = 1; inp.value = '';
    goal.innerHTML = L.F(a, b) + ' = ' + L.F('?', b * K);
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask(b * K);
  }
  function check() {
    const v = num(inp.value); if (v === null) return;
    const ok = v === a * K; if (ok) { k = K; draw(); }
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(a, b, K) : k !== K ? L.cutFirst(b, b * K) : L.count(a, K);
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'less') { k = Math.max(1, k - 1); draw(); } else if (t.dataset.k === 'more') { k = Math.min(10, k + 1); draw(); }
    else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};

/* 402 Smallest first: tap four fractions from smallest to biggest; the bars show why. */
exports.s402 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const pool = q(root, 'pool'), done = q(root, 'done'), svg = q(root, 'svg'), out = q(root, 'out');
  let D = 12, fr = [], pos = 0;
  const val = f => f[0] * D / f[1];
  function bars(list) {
    let g = '';
    list.forEach((f, j) => { const y = 4 + j * 50, w = 312 / f[1]; g += '<text x="76" y="' + (y + 27) + '" text-anchor="end" font-size="19" font-weight="800" fill="#fff">' + f[0] + '/' + f[1] + '</text>'; for (let i = 0; i < f[1]; i++) g += '<rect x="' + (82 + i * w).toFixed(2) + '" y="' + y + '" width="' + w.toFixed(2) + '" height="40" fill="' + (i < f[0] ? ['#f59e0b', '#38bdf8', '#9ed43c', '#f472b6'][j] : 'rgba(148,163,184,.12)') + '" stroke="#e2e8f0" stroke-width="' + (f[1] > 20 ? 0.4 : 1.5) + '"/>'; });
    svg.setAttribute('viewBox', '0 0 400 ' + (list.length * 50 + 4)); svg.style.display = list.length ? '' : 'none'; svg.innerHTML = g;
  }
  function fresh() {
    const S = [[12, [2, 3, 4, 6, 12]], [8, [2, 4, 8]], [20, [2, 4, 5, 10, 20]], [100, [2, 4, 5, 10, 20, 100]], [24, [3, 4, 6, 8, 12]]][rnd(0, 4)];
    D = S[0]; fr = []; let guard = 0;
    while (fr.length < 4 && guard++ < 500) { const d = S[1][rnd(0, S[1].length - 1)], n = rnd(1, d - 1), f = [n, d]; if (!fr.some(g => val(g) === val(f)) && fr.filter(g => g[1] === d).length < 2) fr.push(f); }
    if (fr.length < 4) { D = 12; fr = [[1, 2], [5, 12], [2, 3], [3, 4]]; }
    pos = 0; done.innerHTML = ''; bars([]);
    shuffle(fr); fr.sorted = fr.slice().sort((x, y) => val(x) - val(y));
    pool.innerHTML = fr.map((f, i) => '<button class="g4-btn" data-i="' + i + '" aria-label="' + f[0] + '/' + f[1] + '" style="font-size:22px;min-width:58px">' + L.F(f[0], f[1]) + '</button>').join('');
    out.className = 'g4-out'; out.innerHTML = L.ask(D);
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') return fresh();
    if (t.dataset.i === undefined || t.disabled) return;
    const f = fr[+t.dataset.i], r = fr.sorted[pos];
    if (f !== r) { bars([r, f]); out.className = 'g4-out bad'; out.innerHTML = L.bad(L.F(r[0], r[1]), L.F(val(r), D), L.F(f[0], f[1]), L.F(val(f), D)); return; }
    t.disabled = true; pos++; done.innerHTML += (pos > 1 ? ' &lt; ' : '') + L.F(f[0], f[1]);
    if (pos === 4) { bars(fr.sorted); out.className = 'g4-out good'; out.innerHTML = L.good(fr.sorted.map(x => L.F(val(x), D)).join(' &lt; ')); }
    else { out.className = 'g4-out'; out.innerHTML = L.next; }
  });
  fresh();
};

/* 403 Hundred square: shade tenths (columns) and hundredths (small squares) to show a fraction. */
exports.s403 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), goal = q(root, 'goal'), live = q(root, 'live'), out = q(root, 'out');
  let n = 0, t = 30, f = [3, 10], last = -1;
  function draw() {
    let g = '';
    for (let i = 0; i < 100; i++) g += '<rect x="' + (2 + Math.floor(i / 10) * 24) + '" y="' + (2 + (i % 10) * 24) + '" width="24" height="24" fill="' + (i < n ? (i < Math.floor(n / 10) * 10 ? '#f59e0b' : '#38bdf8') : 'rgba(148,163,184,.12)') + '" stroke="#e2e8f0" stroke-width="1"/>';
    svg.innerHTML = g; live.innerHTML = L.live(Math.floor(n / 10), n % 10, L.F(n, 100));
  }
  function fresh() {
    let i; do i = rnd(0, 4); while (i === last); last = i;
    const pick = (d, max) => [rnd(1, max || d - 1), d];
    f = i === 0 ? pick(10) : i === 1 ? pick(100) : i === 2 ? pick(5) : i === 3 ? (rnd(0, 1) ? pick(4) : [1, 2]) : (rnd(0, 1) ? pick(20) : rnd(0, 1) ? pick(25) : pick(50));
    t = f[0] * 100 / f[1]; n = 0;
    goal.innerHTML = L.goal(L.F(f[0], f[1])); draw(); out.className = 'g4-out'; out.innerHTML = f[1] === 100 || f[1] === 10 ? L.ask : L.conv(f[1]);
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) { const v = n + +b.dataset.d; if (v >= 0 && v <= 100) { n = v; draw(); } return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const ok = n === t; out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(L.F(f[0], f[1]), L.F(t, 100), t % 10 === 0 ? L.F(t / 10, 10) : '') : (n > t ? L.many : L.few) + ' ' + (f[1] === 100 ? '' : L.how(f[0], f[1], 100 / f[1]));
  });
  fresh();
};

/* 404 Share the bar: find one part, then a parts, of a whole number. Answers can be mixed numbers. */
exports.s404 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), goal = q(root, 'goal'), one = q(root, 'one'), all = q(root, 'all'), out = q(root, 'out'), l1 = q(root, 'l1'), l2 = q(root, 'l2');
  let a = 3, b = 4, N = 18;
  const gcd = (x, y) => y ? gcd(y, x % y) : x;
  const mix = (n, d) => { const w = Math.floor(n / d), r = n % d, g = gcd(r, d); return r ? (w ? w + ' ' : '') + L.F(r / g, d / g) : String(w); };
  function parse(s) { s = s.trim().replace(/\s*\/\s*/, '/'); let m = s.match(/^(\d+)\s+(\d+)\/(\d+)$/); if (m && +m[3]) return [+m[1] * +m[3] + +m[2], +m[3]]; m = s.match(/^(\d+)\/(\d+)$/); if (m && +m[2]) return [+m[1], +m[2]]; m = s.match(/^\d+$/); return m ? [+s, 1] : null; }
  const eq = (p, n, d) => p && p[0] * d === n * p[1];
  function draw(show) {
    let g = '<path d="M6 34 V24 H394 V34" fill="none" stroke="#e2e8f0" stroke-width="2"/><text x="200" y="17" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">' + N + '</text>'; const w = 388 / b;
    for (let i = 0; i < b; i++) { const whole = Math.floor(N / b), r = N % b, G = gcd(r, b), t = r ? (whole ? whole + ' ' : '') + r / G + '/' + b / G : whole; g += '<rect x="' + (6 + i * w) + '" y="38" width="' + w + '" height="50" fill="' + (i < a ? 'rgba(245,158,11,.5)' : 'rgba(148,163,184,.12)') + '" stroke="#e2e8f0" stroke-width="2"/><text x="' + (6 + i * w + w / 2) + '" y="69" text-anchor="middle" font-size="' + (b > 6 ? 15 : 18) + '" font-weight="800" fill="#fff">' + (show ? t : '?') + '</text>'; }
    svg.innerHTML = g;
  }
  function fresh() {
    b = rnd(2, 8); a = b === 2 ? 1 : rnd(2, b - 1); const m = rnd(2, 12); N = Math.random() < 0.45 ? b * m : b * m + rnd(1, b - 1);
    if (gcd(a, b) > 1) a = 1 + (b > 2 && b % 2 === 0 ? 2 : 1); if (a >= b || gcd(a, b) > 1) a = 1;
    goal.innerHTML = L.of(L.F(a, b), N); l1.innerHTML = L.of(L.F(1, b), N) + ' ='; l2.innerHTML = L.of(L.F(a, b), N) + ' =';
    l2.parentNode.style.display = a === 1 ? 'none' : ''; one.value = all.value = ''; one.style.borderColor = all.style.borderColor = '';
    draw(false); out.className = 'g4-out'; out.innerHTML = L.ask(N, b);
  }
  function check() {
    const p = parse(one.value), r = parse(all.value), ok1 = eq(p, N, b), ok2 = a === 1 || eq(r, N * a, b);
    one.style.borderColor = ok1 ? '#22c55e' : '#f43f5e'; all.style.borderColor = ok2 ? '#22c55e' : '#f43f5e'; draw(ok1);
    out.className = 'g4-out ' + (ok1 && ok2 ? 'good' : 'bad');
    out.innerHTML = !ok1 ? (one.value && !p ? L.form : L.badOne(N, b, Math.floor(N / b), N % b)) : !ok2 ? (all.value && !r ? L.form : L.badAll(a, mix(N, b))) : L.good(N, b, mix(N, b), a, mix(N * a, b));
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
