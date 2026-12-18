// Grade 7 Math Magician, Chapter 19 sims (patterns and algebra with integers): data makers for the engine multiN. d.w is in hundredths.
const { inpn, sel, z, zb, nl, multiN } = require('./sims_ch18.js'), { tab } = require('./sims_ch10.js');
Object.assign(exports, { inpn, sel, z, zb, nl, multiN, tab });
/* 1901 Constant difference through zero: the difference and the next two terms */
exports.g1901 = rnd => { const n = rnd(2, 12) * (rnd(0, 2) ? -1 : 1), k = rnd(1, 4), a = -n * k + (n < 0 ? 1 : -1) * rnd(0, 3), v = Array.from({ length: 6 }, (_, i) => a + i * n); return { k: n + '/' + a, n, v, w: [n * 100, v[4] * 100, v[5] * 100] }; };
/* 1902 Table from a formula with negative numbers: 0 y = x + c, 1 y = x − c, 2 y = mx − c with whole x. Two outputs and one input are missing. */
exports.g1902 = rnd => { const t = rnd(0, 2), m = rnd(2, 5), c = t === 2 ? rnd(8, 20) : rnd(3, 12), g = v => t === 0 ? v + c : t === 1 ? v - c : m * v - c; let x; do x = t === 2 ? [0, 1, rnd(2, 4), rnd(5, 8)] : [-rnd(8, 15), -rnd(3, 7), rnd(0, 2), rnd(3, 9)]; while (new Set(x).size < 4); return { k: t + '/' + c, t, m, c, x, y: x.map(g), f: ['x + ' + c, 'x − ' + c, m + 'x − ' + c][t], w: [g(x[1]) * 100, g(x[2]) * 100, x[3] * 100] }; };
/* 1903 Substitute a negative p and a positive q */
exports.g1903 = rnd => { const p = -rnd(2, 12), q = rnd(2, 12), m = rnd(2, 6); return { k: p + '/' + q, p, q, m, w: [(p + q) * 100, (p - q) * 100, (m * q - p) * 100] }; };
/* 1904 Three number sentences with integers: x + a = b, x − c = e, f − x = g */
exports.g1904 = rnd => { const x = rnd(-9, -1), a = rnd(2, 12), y = rnd(-9, 6), c = rnd(2, 12), v = rnd(-9, 9) || -3, f = rnd(-5, 9); return { k: x + '/' + y, x, a, b: x + a, y, c, e: y - c, v, f, g: f - v, w: [x * 100, y * 100, v * 100] }; };
