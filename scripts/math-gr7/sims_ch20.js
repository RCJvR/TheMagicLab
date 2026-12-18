// Grade 7 Math Magician, Chapter 20 sims (data handling): figures (bar graph, histogram, stem-and-leaf, tally marks, pie) and data makers for the engine `multi`. d.w is in hundredths.
const { ppie } = require('../math-gr6/sims_ch16.js'), { inp, sel } = require('./sims_ch10.js');
Object.assign(exports, { inp, sel, ppie });
/* Bar graph. o = { c: names under the bars (histogram: the numbers at the edges, one more than bars), s: one or two rows of values, n: names of the rows (key), lo: first number on the axis (0), Y: last, st: step, yl, xl, hist, w } */
exports.bars = function (o) {
  const lo = o.lo || 0, C = ['#f59e0b', '#38bdf8'], x0 = 50, y0 = 34, W = 320, H = 180, n = o.s[0].length, u = W / n, Y = v => y0 + H - (v - lo) / (o.Y - lo) * H, tx = (x, y, t, a, z) => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (z || 14) + '" font-weight="700" text-anchor="' + a + '" fill="currentColor">' + t + '</text>'; let g = '';
  for (let v = lo; v <= o.Y; v += o.st) g += '<line x1="' + x0 + '" y1="' + Y(v).toFixed(1) + '" x2="' + (x0 + W) + '" y2="' + Y(v).toFixed(1) + '" stroke="currentColor" stroke-opacity=".25"/>' + tx(x0 - 7, Y(v) + 5, String(v).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
  const k = o.s.length, bw = o.hist ? u : u * 0.68 / k;
  o.s.forEach((r, j) => r.forEach((v, i) => { const x = x0 + i * u + (o.hist ? 0 : u * 0.16 + j * bw); g += '<rect x="' + x.toFixed(1) + '" y="' + Y(v).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (y0 + H - Y(v)).toFixed(1) + '" fill="' + C[j] + '" fill-opacity=".85" stroke="currentColor" stroke-width="1.8"/>'; }));
  o.c.forEach((t, i) => { g += tx(x0 + (o.hist ? i : i + 0.5) * u, y0 + H + 19, t, 'middle', n > 4 && !o.hist ? 12 : 14); });
  g += '<path d="M' + x0 + ' ' + (y0 - 8) + ' V' + (y0 + H) + ' H' + (x0 + W + 6) + '" fill="none" stroke="currentColor" stroke-width="2.5"/>' + tx(4, 16, o.yl, 'start', 15) + (o.xl ? tx(x0 + W, y0 + H + 40, o.xl, 'end', 15) : '');
  return '<svg viewBox="0 0 386 ' + (y0 + H + (o.xl ? 48 : 28)) + '" style="width:100%;max-width:' + (o.w || 440) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>' + (o.n ? '<div style="display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px">' + o.n.map((t, i) => '<span><span style="display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px"></span> ' + t + '</span>').join('') + '</div>' : '');
};
/* Stem-and-leaf display of two-digit numbers; h = [stem, leaves] */
exports.stem = function (A, h) {
  const S = A.map(v => Math.floor(v / 10)), lo = Math.min(...S), hi = Math.max(...S), R = []; for (let s = lo; s <= hi; s++) R.push([s, A.filter(v => Math.floor(v / 10) === s).sort((a, b) => a - b).map(v => v % 10).join('&nbsp;&nbsp;')]);
  return '<table style="border-collapse:collapse;margin:8px auto;font-size:18px"><tr><th style="padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor">' + h[0] + '</th><th style="padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor">' + h[1] + '</th></tr>' + R.map(r => '<tr><td style="padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor">' + r[0] + '</td><td style="padding:3px 12px">' + r[1] + '</td></tr>').join('') + '</table>';
};
/* Tally marks for n */
exports.tal = n => { let g = '', x = 4; for (let i = 1; i <= n; i++) { if (i % 5) { g += 'M' + x + ' 3 V25 '; x += 7; } else { g += 'M' + (x - 32) + ' 22 L' + (x - 2) + ' 6 '; x += 8; } } return '<svg viewBox="0 0 ' + (x + 2) + ' 28" style="height:26px;vertical-align:middle" role="img" aria-hidden="true"><path d="' + g + '" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'; };
/* 2001 Choose the population, a good sample and a good question (texts in L.S; the right one is always first there) */
exports.g2001 = rnd => { const i = rnd(0, 4), r = [rnd(0, 2), rnd(0, 2), rnd(0, 2)]; return { k: i, i, r, w: r.map(v => ((3 - v) % 3 + 1) * 100) }; };
/* 2002 Sort 14 marks into intervals of ten */
exports.g2002 = rnd => { const A = Array.from({ length: 14 }, () => rnd(10, 49)), c = [1, 2, 3, 4].map(s => A.filter(v => Math.floor(v / 10) === s).length); return { k: A + '', A, w: c.map(v => v * 100) }; };
/* 2003 Mean, median, mode and range of 5 or 7 numbers: whole mean, exactly one mode */
exports.g2003 = rnd => { for (;;) { const n = rnd(0, 1) ? 5 : 7, b = rnd(2, 30), A = Array.from({ length: n }, () => b + rnd(0, 12)), s = A.slice().sort((x, y) => x - y), t = A.reduce((x, y) => x + y, 0), f = {}; A.forEach(v => { f[v] = (f[v] || 0) + 1; }); const m = Math.max(...Object.values(f)), M = Object.keys(f).filter(v => f[v] === m); if (t % n || m < 2 || M.length > 1 || t / n === s[n >> 1]) continue; return { k: A + '', A, s, n, t, w: [t / n * 100, s[n >> 1] * 100, M[0] * 100, (s[n - 1] - s[0]) * 100] }; } };
/* 2004 Double bar graph */
exports.g2004 = rnd => { const st = [2, 10, 20][rnd(0, 2)], N = () => rnd(2, 10) * st / 2, A = [0, 1, 2, 3].map(N), B = A.map(a => { let v; do v = N(); while (v === a); return v; }), i = rnd(0, 3); let j; do j = rnd(0, 3); while (i === j); return { k: A + '', st, A, B, i, j, t: rnd(0, 1), w: [B[i] * 100, Math.abs(A[j] - B[j]) * 100, A.reduce((x, y) => x + y, 0) * 100] }; };
/* 2005 Histogram with five equal intervals */
exports.g2005 = rnd => { const u = [5, 10, 20][rnd(0, 2)], F = [0, 1, 2, 3, 4].map(() => rnd(1, 12)), i = rnd(0, 4), b = rnd(2, 4); return { k: F + '', u, F, i, b, c: [0, 1, 2, 3, 4, 5].map(v => v * u), w: [F[i] * 100, F.reduce((x, y) => x + y, 0) * 100, F.slice(b).reduce((x, y) => x + y, 0) * 100] }; };
/* 2006 Pie chart: the missing percentage, how many people it is, and two sectors together */
exports.g2006 = rnd => { let a, b, c; do { a = rnd(3, 9) * 5; b = rnd(2, 7) * 5; c = rnd(2, 6) * 5; } while (a + b + c > 90 || a === b || b === c || a === c); const N = rnd(2, 30) * 20, m = 100 - a - b - c; return { k: a + '-' + b, P: [a, b, c, m], N, t: rnd(0, 1), w: [m * 100, m * N, (a + b) * N] }; };
/* 2007 Two bars; the axis may start above zero */
exports.g2007 = rnd => { const st = [10, 20, 50][rnd(0, 2)], z = rnd(0, 2), lo = z ? rnd(3, 9) * st : 0; let a, b; do { a = rnd(1, 10); b = rnd(1, 10); } while (Math.abs(a - b) < 2); const A = lo + a * st / 2, B = lo + b * st / 2; return { k: A + '-' + B, st, lo, A, B, t: rnd(0, 1), w: [A * 100, B * 100, Math.abs(A - B) * 100, (z ? 2 : 1) * 100] }; };
