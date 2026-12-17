// Grade 7 Math Magician, Chapter 1 sims (whole numbers). Data makers and figures for the shared engine `multi` (Grade 6, sims_ch15.js).
const { inp } = require('../math-gr6/sims_ch15.js');
/* 1234567 → 1 234 567 */
const N = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
Object.assign(exports, { inp, N });
/* Number line from lo to hi with ten spaces and a dot at v (null = no dot); labels at both ends, and in the middle if mid. */
exports.nl = (lo, hi, v, mid, w) => { const X = x => 45 + (x - lo) / (hi - lo) * 310; let g = '<line x1="30" y1="40" x2="370" y2="40" stroke="currentColor" stroke-width="3"/>'; for (let i = 0; i <= 10; i++) g += '<line x1="' + (45 + i * 31) + '" y1="' + (i % 5 ? 33 : 26) + '" x2="' + (45 + i * 31) + '" y2="' + (i % 5 ? 47 : 54) + '" stroke="currentColor" stroke-width="' + (i % 5 ? 1.5 : 3) + '"/>'; const n = u => String(u).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), t = (x, s) => '<text x="' + x + '" y="76" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor">' + s + '</text>'; g += t(52, n(lo)) + t(348, n(hi)) + (mid ? t(200, n((lo + hi) / 2)) : ''); if (v !== null) g += '<circle cx="' + X(v).toFixed(1) + '" cy="40" r="8" fill="#f59e0b" stroke="currentColor" stroke-width="2"/>'; return '<svg viewBox="0 0 400 84" style="width:100%;max-width:' + (w || 460) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>'; };

/* 101 Put it in order: tap five big numbers from smallest to biggest. A wrong tap compares the first digit that differs. */
exports.s101 = function (L, root) {
  const { q, rnd, shuffle, fmt } = window.G4; const pool = q(root, 'pool'), done = q(root, 'done'), out = q(root, 'out'); let a = [], s = [], pos = 0;
  const PL = [1e8, 1e7, 1e6, 1e5, 1e4, 1e3, 100, 10, 1], dg = (n, p) => Math.floor(n / p) % 10;
  function fresh() {
    const base = rnd(1, 9) * 1e8 + rnd(0, 999) * 1e5 + rnd(10000, 99999), set = new Set([base]);
    while (set.size < 4) { const p = PL[rnd(3, 8)]; set.add(base + (rnd(0, 9) - dg(base, p)) * p); } set.add(Math.floor(base / 10));
    a = shuffle([...set]); s = a.slice().sort((x, y) => x - y); pos = 0; done.innerHTML = '';
    pool.innerHTML = a.map((v, i) => '<button class="g4-btn" data-i="' + i + '" style="font-variant-numeric:tabular-nums">' + fmt(v) + '</button>').join(''); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh(); if (t.dataset.i === undefined || t.disabled) return;
    const v = a[+t.dataset.i], r = s[pos];
    if (v !== r) { const lv = String(v).length, lr = String(r).length; let i = 0; while (dg(v, PL[i]) === dg(r, PL[i])) i++; out.className = 'g4-out bad'; out.innerHTML = lv !== lr ? L.len(fmt(r), lr, lv) : L.bad(fmt(v), fmt(r), L.pl[i], dg(r, PL[i]), dg(v, PL[i])); return; }
    t.disabled = true; pos++; done.innerHTML += (pos > 1 ? ' &lt; ' : '') + '<span style="white-space:nowrap">' + fmt(v) + '</span>';
    out.className = 'g4-out' + (pos === 5 ? ' good' : ''); out.innerHTML = pos === 5 ? L.good : L.next;
  });
  fresh();
};
/* 102 Rounding: the multiple below, the one above and the answer */
exports.g102 = rnd => { const u = [5, 10, 100, 1000][rnd(0, 3)]; let v; do v = u < 100 ? rnd(101, 9999) : rnd(10001, 999999); while (v % u === 0); const lo = v - v % u, hi = lo + u; return { k: u, u, v, lo, hi, w: [lo * 100, hi * 100, (v - lo < hi - v ? lo : hi) * 100] }; };
/* 103 Clever sums: 0 = a × (100 − c), 1 = b × a × c with b × c round, 2 = a × b + a × c with b + c = 100 */
exports.g103 = rnd => { const k = rnd(0, 2), a = rnd(6, 39); if (k === 0) { const c = rnd(1, 3); return { k, a, c, w: [a * 1e4, a * c * 100, a * (100 - c) * 100] }; } if (k === 1) { const p = [[25, 4], [5, 20], [50, 2], [125, 8]][rnd(0, 3)]; return { k, a, b: p[0], c: p[1], w: [p[0] * p[1] * 100, a * p[0] * p[1] * 100] }; } const b = rnd(11, 89); return { k, a, b, c: 100 - b, w: [1e4, a * 1e4] }; };
/* 104 Column multiplication in two rows */
exports.g104 = rnd => { const a = rnd(1012, 6987), t = rnd(1, 6), u = rnd(2, 9); return { k: u, a, t, u, b: t * 10 + u, w: [a * u * 100, a * t * 1000, a * (t * 10 + u) * 100] }; };
/* 105 Long division: quotient, remainder and check */
exports.g105 = rnd => { let d; do d = rnd(12, 48); while (d % 10 === 0); const Q = rnd(31, 180), r = rnd(0, 3) ? rnd(1, d - 1) : 0; return { k: d, d, N: Q * d + r, Q, r, w: [Q * 100, r * 100, Q * d * 100] }; };
