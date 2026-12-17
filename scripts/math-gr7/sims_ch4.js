// Grade 7 Math Magician, Chapter 4 sims (exponents). Data makers and figures for the shared engine `multi`, plus the power builder s401.
exports.inp = require('../math-gr6/sims_ch15.js').inp;

/* 401 Power builder: set the base and the exponent to make the target number. */
exports.s401 = function (L, root) {
  const { q, rnd, fmt } = window.G4; const big = q(root, 'big'), long = q(root, 'long'), task = q(root, 'task'), out = q(root, 'out'); let b = 2, e = 2, T = 8, last = 0;
  const pw = (x, n) => { let r = 1; for (let i = 0; i < n; i++) r *= x; return r; };
  function draw() { big.innerHTML = b + '<sup>' + e + '</sup>'; q(root, 'b').textContent = b; q(root, 'e').textContent = e; long.textContent = e === 1 ? L.one(b) : Array(e).fill(b).join(' × ') + ' = ' + (pw(b, e) > 1e4 ? L.huge : fmt(pw(b, e))); out.className = 'g4-out'; out.innerHTML = L.ask; }
  function fresh() { do { const x = rnd(2, 10), n = rnd(2, x < 4 ? 5 : x < 7 ? 3 : 2); T = x === 10 ? pw(10, rnd(2, 4)) : pw(x, n); } while (T === last); last = T; b = 2; e = 1; task.innerHTML = L.task(fmt(T)); draw(); }
  root.addEventListener('click', ev => {
    const t = ev.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();
    if (t.dataset.b) { b = Math.max(1, Math.min(10, b + +t.dataset.b)); return draw(); } if (t.dataset.e) { e = Math.max(1, Math.min(5, e + +t.dataset.e)); return draw(); }
    if (t.dataset.k !== 'check') return; const v = pw(b, e);
    if (v !== T) { out.className = 'g4-out bad'; out.innerHTML = v < T ? L.small(fmt(v)) : L.big(fmt(v)); return; }
    const more = []; for (let x = 2; x <= 10; x++) for (let n = 2; n <= 5; n++) if (pw(x, n) === T && x !== b) more.push(x + '<sup>' + n + '</sup>');
    out.className = 'g4-out good'; out.innerHTML = L.good(b + '<sup>' + e + '</sup>', fmt(T)) + (more.length ? ' ' + L.more(more.join(L.and)) : '');
  });
  fresh();
};
/* Square of n × n small squares */
exports.sq = (n, w) => { const u = 240 / n; let g = ''; for (let i = 0; i < n * n; i++) g += '<rect x="' + (5 + (i % n) * u).toFixed(1) + '" y="' + (5 + Math.floor(i / n) * u).toFixed(1) + '" width="' + u.toFixed(1) + '" height="' + u.toFixed(1) + '"/>'; return '<svg viewBox="0 0 250 250" style="width:' + (w || 190) + 'px;max-width:100%;display:block;margin:8px 0" role="img" aria-hidden="true"><g fill="rgba(56,189,248,.28)" stroke="currentColor" stroke-width="1.6">' + g + '</g><rect x="5" y="5" width="240" height="240" fill="none" stroke="currentColor" stroke-width="3"/></svg>'; };
/* Cube of n × n × n blocks */
exports.cube = (n, w) => { const u = 100 / n, A = [0.866, -0.5], B = [-0.866, -0.5], O = [110, 220]; const P = (a, b, c) => (O[0] + (a * A[0] + b * B[0]) * u).toFixed(1) + ',' + (O[1] + (a * A[1] + b * B[1] - c) * u).toFixed(1); let g = ''; const f = (p, c) => { g += '<polygon points="' + p.join(' ') + '" fill="' + c + '"/>'; }; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { f([P(i, 0, j), P(i + 1, 0, j), P(i + 1, 0, j + 1), P(i, 0, j + 1)], 'rgba(245,158,11,.5)'); f([P(0, i, j), P(0, i + 1, j), P(0, i + 1, j + 1), P(0, i, j + 1)], 'rgba(245,158,11,.25)'); f([P(i, j, n), P(i + 1, j, n), P(i + 1, j + 1, n), P(i, j + 1, n)], 'rgba(158,212,60,.4)'); } return '<svg viewBox="15 12 190 216" style="width:' + (w || 180) + 'px;max-width:100%;display:block;margin:8px 0" role="img" aria-hidden="true"><g stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">' + g + '</g></svg>'; };
/* 402 Square and square root */
exports.g402 = rnd => { const n = rnd(3, 12); let m; do m = rnd(2, 12); while (m === n); return { k: n, n, m, w: [n * n * 100, n * 100, m * 100] }; };
/* 403 Layers, cube and cube root */
exports.g403 = rnd => { const n = rnd(2, 6); let m; do m = rnd(1, 6); while (m === n); return { k: n, n, m, w: [n * n * 100, n * n * n * 100, m * 100] }; };
/* 404 Order of operations in three kinds; d.s = [expression, label of step 1, label of step 2] */
exports.g404 = rnd => {
  const k = rnd(0, 3), p = (b, e) => b + '<sup>' + e + '</sup>';
  if (k === 0) { const b = rnd(2, 6), i = rnd(2, 5), e = rnd(2, 3); return { k, h: '(' + (b + i) + ' − ' + b + ')<sup>' + e + '</sup>', s: [(b + i) + ' − ' + b, p(i, e)], w: [i * 100, i ** e * 100] }; }
  if (k === 1) { const t = [[9, 16], [36, 64], [25, 144], [81, 144]][rnd(0, 3)], s = t[0] + t[1]; return { k, h: '√(' + t[0] + ' + ' + t[1] + ')', s: [t[0] + ' + ' + t[1], '√' + s], w: [s * 100, Math.sqrt(s) * 100] }; }
  if (k === 2) { const a = rnd(5, 40), b = rnd(2, 6), c = rnd(2, 5), s = b * b; return { k, h: a + ' + ' + c + ' × ' + p(b, 2), s: [p(b, 2), c + ' × ' + s, a + ' + ' + c * s], w: [s * 100, c * s * 100, (a + c * s) * 100] }; }
  const r = rnd(4, 10), b = rnd(2, 4), c = rnd(2, 5), o = b ** 3 + r * c; return { k, h: '√' + r * r + ' × ' + c + ' + ' + p(b, 3), s: ['√' + r * r, p(b, 3), r * c + ' + ' + b ** 3], w: [r * 100, b ** 3 * 100, o * 100] };
};
/* 405 Message chain */
exports.g405 = rnd => { const n = rnd(2, 6), r = n < 4 ? rnd(4, 5) : 3; let tot = 0; for (let i = 1; i <= r; i++) tot += n ** i; return { k: n + '-' + r, n, r, tot, w: [n * n * 100, n ** r * 100, tot * 100] }; };
exports.chain = (n, w) => { let g = '', x = i => 200 + (i - (n - 1) / 2) * (340 / n); for (let i = 0; i < n; i++) { g += '<line x1="200" y1="18" x2="' + x(i).toFixed(1) + '" y2="64" stroke="currentColor" stroke-width="2"/>'; for (let j = 0; j < n; j++) { const y = x(i) + (j - (n - 1) / 2) * (340 / n / n); g += '<line x1="' + x(i).toFixed(1) + '" y1="64" x2="' + y.toFixed(1) + '" y2="112" stroke="currentColor" stroke-width="1.5"/><circle cx="' + y.toFixed(1) + '" cy="112" r="' + (n > 4 ? 4 : 6) + '" fill="#9ed43c"/>'; } g += '<circle cx="' + x(i).toFixed(1) + '" cy="64" r="9" fill="#38bdf8"/>'; } return '<svg viewBox="0 0 400 124" style="width:100%;max-width:' + (w || 420) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '<circle cx="200" cy="18" r="11" fill="#f59e0b"/></svg>'; };
