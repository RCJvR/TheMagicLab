// Grade 6 Math Magician, Chapter 16 (percentages): figures and data makers for the shared sim engine in sims_ch15.js.

/* Percentage bar: 10 parts for a whole amount; p% is coloured. ends = [start text, end text] under the bar, top = text above the coloured part. */
exports.pbar = function (p, ends, top, w) {
  const X = v => 14 + v * 3.72; let g = '<rect x="14" y="30" width="' + p * 3.72 + '" height="42" fill="#f59e0b"/>';
  for (let i = 0; i <= 10; i++) g += '<line x1="' + X(i * 10) + '" y1="30" x2="' + X(i * 10) + '" y2="72" stroke="currentColor" stroke-width="' + (i % 10 ? 1.5 : 3) + '"/>';
  g += '<path d="M14 30 H386 M14 72 H386" stroke="currentColor" stroke-width="3"/><text x="' + Math.max(40, X(p / 2)) + '" y="22" font-size="20" font-weight="800" text-anchor="middle" fill="currentColor">' + (top === undefined ? p + '%' : top) + '</text>';
  g += '<text x="14" y="94" font-size="18" font-weight="700" fill="currentColor">' + ends[0] + '</text><text x="386" y="94" font-size="18" font-weight="700" text-anchor="end" fill="currentColor">' + ends[1] + '</text>';
  return '<svg viewBox="0 0 400 100" style="width:100%;max-width:' + (w || 440) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Pie chart with percentages: parts = [[percent, text on the slice]]; the key under it names them. names = [name, …] */
exports.ppie = function (parts, names, w) {
  const C = ['#f59e0b', '#38bdf8', '#9ed43c', '#f472b6', '#c4b5fd']; let a = -90, g = '';
  parts.forEach(([p, t], i) => { const b = a + p * 3.6, P = (x, r) => (110 + r * Math.cos(x * Math.PI / 180)).toFixed(1) + ' ' + (110 + r * Math.sin(x * Math.PI / 180)).toFixed(1), m = P((a + b) / 2, p < 15 ? 78 : 66).split(' '); g += '<path d="M110 110 L' + P(a, 102) + ' A102 102 0 ' + (p > 50 ? 1 : 0) + ' 1 ' + P(b, 102) + ' Z" fill="' + C[i] + '" stroke="currentColor" stroke-width="2"/><text x="' + m[0] + '" y="' + (+m[1] + 7) + '" font-size="20" font-weight="800" text-anchor="middle" fill="#111">' + t + '</text>'; a = b; });
  return '<svg viewBox="0 0 220 220" style="width:' + (w || 210) + 'px;max-width:100%;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg><div style="display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px">' + names.map((n, i) => '<span><span style="display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px"></span> ' + n + '</span>').join('') + '</div>';
};

/* 1601 Hundred square: coloured, not coloured, and the decimal */
exports.g1601 = rnd => { const p = rnd(3, 97); return { k: p, p, w: [p * 100, (100 - p) * 100, p] }; };
/* 1602 One number, three names */
exports.g1602 = rnd => { const b = [2, 4, 5, 10, 20, 25, 50][rnd(0, 6)], g = (x, y) => y ? g(y, x % y) : x; let a; do a = rnd(1, b - 1); while (g(a, b) > 1); const p = a * 100 / b, back = !!rnd(0, 1); return { k: p + '' + back, a, b, p, back, w: back ? [p, a * 100, b * 100] : [p * 100, p, p * 100] }; };
/* 1603 Percentage of an amount, built from 10% and 5%, or from 25% */
exports.g1603 = rnd => { const p = [15, 20, 25, 30, 35, 40, 45, 60, 65, 70, 75, 80, 90][rnd(0, 12)], N = rnd(2, 40) * 20, q = p === 25 || p === 75; return { k: p, p, N, q, w: q ? [N * 25, N * p] : [N * 10, N * 5, N * p] }; };
/* 1604 Pie chart survey: one slice has no percentage */
exports.g1604 = rnd => { let a, b, c; do { a = rnd(3, 9) * 5; b = rnd(2, 7) * 5; c = rnd(2, 6) * 5; } while (a + b + c > 90 || a === b || b === c || a === c); const N = rnd(2, 25) * 20, m = 100 - a - b - c; return { k: a + '-' + b, P: [a, b, c, m], N, w: [m * 100, m * N, a * N] }; };
