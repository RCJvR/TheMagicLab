// Grade 7 Math Magician, Chapter 13 sims (numeric and geometric patterns): data makers for the shared engine `multi`. d.w is in hundredths.
const { inp, sel, d2, tab } = require('./sims_ch10.js'), { sticks } = require('../math-gr6/sims_ch9.js');
Object.assign(exports, { inp, sel, d2, tab, sticks });
/* 1301 Sequences in hundredths. t = 0 add, 1 subtract, 2 multiply, 3 add one more every time */
exports.g1301 = rnd => {
  const t = rnd(0, 3), s = [100, 100, 50, 25, 10][rnd(0, 4)]; let a, k = 0, x;
  if (t === 0) { k = rnd(2, 12) * s; a = rnd(1, 20) * s; x = i => a + i * k; } else if (t === 1) { k = rnd(2, 9) * s; a = k * 6 + rnd(1, 20) * s; x = i => a - i * k; }
  else if (t === 2) { k = rnd(2, 4); a = [100, 200, 300, 500, 50, 25][rnd(0, 5)]; x = i => a * k ** i; } else { k = rnd(1, 4); a = rnd(1, 10) * 100; x = i => a + 100 * (k * i + i * (i - 1) / 2); }
  return { k: t + '-' + a, t, n: k, v: [0, 1, 2, 3, 4, 5].map(x), w: [(t + 1) * 100, x(4), x(5)] };
};
/* 1302 Term = m × position + c (c may be subtracted); a term far away, and the position of a given term */
exports.g1302 = rnd => { const m = rnd(2, 9), neg = rnd(0, 2) === 0, c = neg ? rnd(1, m - 1) : rnd(1, 9), N = [10, 20, 25, 50, 100][rnd(0, 4)], p = rnd(6, 15), g = n => m * n + (neg ? -c : c); return { k: m + '-' + c, m, c, neg, N, p, x: [1, 2, 3, 4].map(g), y: g(p), w: [m * 100, g(N) * 100, p * 100] }; };
/* 1303 Squares and cubes, sometimes with a number added. e = 2 or 3 */
exports.g1303 = rnd => { const e = rnd(0, 2) ? 2 : 3, c = rnd(0, 1) ? rnd(1, 9) : 0, g = n => n ** e + c, p = e === 2 ? rnd(7, 15) : rnd(5, 6), N = e === 2 ? [10, 20, 30][rnd(0, 2)] : 10; return { k: e + '-' + c, e, c, p, N, x: [1, 2, 3, 4].map(g), y: g(p), w: [g(5) * 100, g(N) * 100, p * 100] }; };
/* 1304 Matchstick figures: the next one, one far away, and which figure uses a given number */
exports.g1304 = rnd => { const i = rnd(0, 3), kind = ['sq', 'tri', 'gsq', 'hex'][i], m = [3, 2, 4, 6][i], c = [1, 1, 0, 0][i], N = [10, 20, 30, 50][rnd(0, 3)], p = rnd(6, 16); return { k: kind, kind, m, c, N, p, y: m * p + c, w: [(m * 4 + c) * 100, (m * N + c) * 100, p * 100] }; };
