// Grade 7 Math Magician, Chapter 2 sims (multiples, factors and primes). Each sNNN is (L, root) => void and may only use window.G4.
exports.inp = require('../math-gr6/sims_ch15.js').inp;

/* 201 Two frogs: jump a and b at a time until both frogs sit on the same number. */
exports.s201 = function (L, root) {
  const { q, rnd } = window.G4; const svg = q(root, 'svg'), out = q(root, 'out'), l1 = q(root, 'l1'), l2 = q(root, 'l2'); let a = 4, b = 6, i = 0, j = 0, m = 12, last = '';
  const gcd = (x, y) => y ? gcd(y, x % y) : x;
  function row(y, s, n, col) {
    const X = v => 20 + v / (m * 1.15) * 360; let g = '<line x1="16" y1="' + y + '" x2="390" y2="' + y + '" stroke="#e2e8f0" stroke-width="2.5"/>';
    for (let k = 0; k <= n; k++) { const x = X(k * s), p = X((k - 1) * s); if (k) g += '<path d="M' + p.toFixed(1) + ' ' + y + ' Q' + ((p + x) / 2).toFixed(1) + ' ' + (y - 44) + ' ' + x.toFixed(1) + ' ' + y + '" fill="none" stroke="' + col + '" stroke-width="2.5"/>'; g += '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="' + (k === n ? 8 : 4) + '" fill="' + col + '"/>'; if (k === n) g += '<text x="' + x.toFixed(1) + '" y="' + (y + 25) + '" font-size="18" font-weight="800" text-anchor="middle" fill="#fff">' + k * s + '</text>'; }
    return g;
  }
  function draw() {
    svg.innerHTML = row(48, a, i, '#f59e0b') + row(128, b, j, '#38bdf8'); const list = (s, n) => Array.from({ length: n }, (_, k) => (k + 1) * s).join('; ') || '…'; l1.innerHTML = L.mul(a) + ' ' + list(a, i); l2.innerHTML = L.mul(b) + ' ' + list(b, j);
    if (i && i * a === j * b) { out.className = 'g4-out good'; out.innerHTML = i * a === m ? L.good(m, a, b) : L.later(i * a, m); } else { out.className = 'g4-out'; out.innerHTML = !i && !j ? L.ask : L.next(i * a < j * b ? 0 : 1); }
  }
  function fresh() { do { a = rnd(3, 12); b = rnd(4, 15); m = a * b / gcd(a, b); } while (a >= b || m > 90 || a + '-' + b === last || m === b && rnd(0, 2)); last = a + '-' + b; i = j = 0; root.querySelector('[data-j="1"]').textContent = L.jump(0, a); root.querySelector('[data-j="2"]').textContent = L.jump(1, b); draw(); }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();
    if (t.dataset.j === '1' && i * a < m) i++; else if (t.dataset.j === '2' && j * b < m) j++; else if (t.dataset.j && !(i * a === m && j * b === m)) { out.className = 'g4-out bad'; out.innerHTML = L.wait; return; } draw();
  });
  fresh();
};
/* 202 Factor hunt: tap every factor; factors come in pairs. */
exports.s202 = function (L, root) {
  const { q, rnd } = window.G4; const big = q(root, 'big'), pool = q(root, 'pool'), pairs = q(root, 'pairs'), out = q(root, 'out'); let n = 24, F = [], got = new Set(), last = 0;
  const fac = v => { const r = []; for (let i = 1; i <= v; i++) if (v % i === 0) r.push(i); return r; };
  function fresh() {
    do n = [18, 20, 23, 24, 28, 29, 30, 36, 37, 40, 42, 45, 47, 48, 49, 54, 60, 64, 72][rnd(0, 18)]; while (n === last); last = n; F = fac(n); got = new Set(); big.textContent = n; pairs.innerHTML = '';
    const set = new Set(F); let k = 2; while (set.size < Math.max(12, F.length + 4)) { if (k < n) set.add(k); k++; if (k >= n) break; }
    pool.innerHTML = [...set].sort((a, b) => a - b).map(v => '<button class="g4-btn" data-n="' + v + '" aria-pressed="false" style="min-width:56px">' + v + '</button>').join(''); out.className = 'g4-out'; out.innerHTML = L.ask(n);
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();
    if (t.dataset.k === 'check') { const left = F.length - got.size; out.className = 'g4-out ' + (left ? 'bad' : 'good'); out.innerHTML = left ? L.more(left) : L.good(n, F.length); return; }
    const v = +t.dataset.n; if (!v || got.has(v)) return;
    if (n % v) { out.className = 'g4-out bad'; out.innerHTML = L.bad(n, v, Math.floor(n / v), n % v); return; }
    got.add(v); t.setAttribute('aria-pressed', 'true'); out.className = 'g4-out'; out.innerHTML = v * v === n ? L.self(v, n) : got.has(n / v) ? L.pair(v, n / v, n) : L.find(v, n);
    pairs.innerHTML = F.filter(x => x * x <= n && got.has(x) && got.has(n / x)).map(x => '<span style="white-space:nowrap">' + x + ' × ' + n / x + ' = ' + n + '</span>').join('; ');
  });
  fresh();
};
/* 203 Prime ladder: keep dividing by a prime number until you reach 1. */
exports.s203 = function (L, root) {
  const { q, rnd } = window.G4; const tb = q(root, 'tb'), out = q(root, 'out'), prod = q(root, 'prod'); let n = 140, cur = 140, P = [], last = 0;
  function draw() { let c = n, h = ''; P.forEach(p => { h += '<tr><td style="border-right:2.5px solid currentColor;padding:3px 12px;color:#f59e0b;font-weight:800;text-align:right">' + p + '</td><td style="padding:3px 12px;text-align:right">' + c + '</td></tr>'; c /= p; }); h += '<tr><td style="border-right:2.5px solid currentColor;padding:3px 12px;text-align:right">' + (c === 1 ? '' : '?') + '</td><td style="padding:3px 12px;font-weight:800;text-align:right">' + c + '</td></tr>'; tb.innerHTML = h; cur = c; prod.innerHTML = P.length ? n + ' = ' + P.join(' × ') + (c > 1 ? ' × ' + c : '') : '&nbsp;'; }
  function fresh() { const pr = [2, 2, 2, 3, 3, 5, 7, 11, 13]; do { n = 1; while (n < 60) n *= pr[rnd(0, 8)]; } while (n > 900 || n === last); last = n; P = []; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();
    if (t.dataset.k === 'back') { P.pop(); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; return; }
    const p = +t.dataset.p; if (!p || cur === 1) return;
    if (cur % p) { out.className = 'g4-out bad'; out.innerHTML = L.bad(cur, p, p === 2 ? 0 : p === 3 ? 1 : p === 5 ? 2 : 3); return; }
    P.push(p); draw(); out.className = 'g4-out' + (cur === 1 ? ' good' : ''); out.innerHTML = cur === 1 ? L.good(n, [...new Set(P)].sort((a, b) => a - b).join('; ')) : L.next(cur);
  });
  fresh();
};
/* Two ovals that overlap: a = only left, b = both, c = only right (arrays of primes). */
exports.venn = (A, B, a, b, c, w) => { const col = (x, s) => s.map((t, i) => '<text x="' + x + '" y="' + (92 - (s.length - 1) * 13 + i * 26) + '" font-size="20" font-weight="800" text-anchor="middle" fill="currentColor">' + t + '</text>').join(''); return '<svg viewBox="0 0 400 176" style="width:100%;max-width:' + (w || 400) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true"><ellipse cx="150" cy="96" rx="118" ry="72" fill="#f59e0b" fill-opacity=".2" stroke="currentColor" stroke-width="2.5"/><ellipse cx="250" cy="96" rx="118" ry="72" fill="#38bdf8" fill-opacity=".2" stroke="currentColor" stroke-width="2.5"/><text x="60" y="20" font-size="20" font-weight="800" text-anchor="middle" fill="currentColor">' + A + '</text><text x="340" y="20" font-size="20" font-weight="800" text-anchor="middle" fill="currentColor">' + B + '</text>' + col(82, a) + col(200, b) + col(318, c) + '</svg>'; };
/* 204 HCF and LCM from the prime factors */
exports.g204 = rnd => { const P = [2, 2, 3, 3, 5, 7], pick = k => Array.from({ length: k }, () => P[rnd(0, 5)]).sort((x, y) => x - y), m = s => s.reduce((x, y) => x * y, 1); let a, b, c, t = 0; do { b = pick(rnd(1, 3)); a = pick(rnd(1, 2)); c = pick(rnd(1, 2)); } while ((a.some(x => c.includes(x)) || m(a) * m(b) > 240 || m(c) * m(b) > 240 || m(a) * m(b) * m(c) > 2000 || m(a) === m(c)) && t++ < 500); return { k: m(a) * m(b) + '-' + m(c) * m(b), a, b, c, A: m(a) * m(b), B: m(c) * m(b), w: [m(b) * 100, m(a) * m(b) * m(c) * 100] }; };
