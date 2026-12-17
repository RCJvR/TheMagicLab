// Grade 6 Math Magician, Chapter 18 (perimeter, area, volume, probability): figures and data makers for the shared sim engine in sims_ch15.js.
const g5 = require('../math-gr5/sims_ch15.js'), p5 = require('../math-gr5/sims_ch16.js');
const adapt = (fn, pairs) => { let s = fn.toString(); pairs.forEach(([a, b]) => { if (!s.includes(a)) throw new Error('Grade 5 sim changed: ' + a); s = s.split(a).join(b); }); return eval('(' + s + ')'); };
exports.gridFig = g5.gridFig;
exports.stack = adapt(g5.stack, [['stroke="#1e3a8a"', 'stroke="currentColor"']]);

/* Polygon with a label outside every side (at = where along each side, normally 0.5; an L-shape moves the two labels in the corner apart). pts go clockwise (y down), in length units; labels[i] belongs to the side from point i to point i + 1. */
exports.pfig = function (pts, labels, w, at) {
  const X = pts.map(p => p[0]), Y = pts.map(p => p[1]), W = Math.max(...X), H = Math.max(...Y), s = Math.min(250 / W, 150 / H), q = pts.map(p => [74 + p[0] * s, 28 + p[1] * s]); let g = '<polygon points="' + q.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '" fill="#f59e0b" fill-opacity=".35" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>';
  q.forEach((p, i) => { if (!labels[i]) return; const r = q[(i + 1) % q.length], dx = r[0] - p[0], dy = r[1] - p[1], L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L, f = at ? at[i] : 0.5; g += '<text x="' + (p[0] + dx * f + nx * 8).toFixed(1) + '" y="' + (p[1] + dy * f + ny * 8 + (ny > 0.3 ? 14 : ny < -0.3 ? 0 : 6)).toFixed(1) + '" font-size="19" font-weight="700" text-anchor="' + (nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : 'middle') + '" fill="currentColor">' + labels[i] + '</text>'; });
  return '<svg viewBox="0 0 ' + (148 + W * s).toFixed(0) + ' ' + (58 + H * s).toFixed(0) + '" style="width:100%;max-width:' + (w || 360) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Round shape (ellipse) on a grid; n = squares that are more than half covered, worked out numerically. Throws when a square is too close to a half. */
exports.oval = function (cx, cy, rx, ry, C, R, w) {
  let n = 0, full = 0, g = ''; const s = 28;
  for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) { let k = 0; for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) if (((x + (i + 0.5) / 40 - cx) / rx) ** 2 + ((y + (j + 0.5) / 40 - cy) / ry) ** 2 <= 1) k++; const f = k / 1600; if (Math.abs(f - 0.5) < 0.1) throw new Error('oval: square ' + x + ',' + y + ' is ' + f); if (f > 0.5) n++; if (f === 1) full++; g += '<rect x="' + (4 + x * s) + '" y="' + (4 + y * s) + '" width="28" height="28" fill="none" stroke="currentColor" opacity=".5"/>'; }
  return { n, full, svg: '<svg viewBox="0 0 ' + (C * s + 8) + ' ' + (R * s + 8) + '" style="width:' + (w || 230) + 'px;max-width:100%;display:block;margin:8px 0" role="img" aria-hidden="true"><ellipse cx="' + (4 + cx * s) + '" cy="' + (4 + cy * s) + '" rx="' + rx * s + '" ry="' + ry * s + '" fill="#f59e0b" fill-opacity=".55" stroke="currentColor" stroke-width="2.5"/>' + g + '</svg>' };
};
/* Box built of cubes: l long, b deep, h high */
exports.box = function (l, b, h, w) {
  const u = 34, kx = 17, ky = 13, P = (x, d, z) => (6 + x * u + d * kx).toFixed(1) + ',' + (8 + b * ky + (h - z) * u - d * ky).toFixed(1), pg = (a, f) => '<polygon points="' + a.join(' ') + '" fill="' + f + '" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'; let g = '';
  for (let x = 0; x < l; x++) for (let z = 0; z < h; z++) g += pg([P(x, 0, z), P(x + 1, 0, z), P(x + 1, 0, z + 1), P(x, 0, z + 1)], '#f59e0b');
  for (let x = 0; x < l; x++) for (let d = 0; d < b; d++) g += pg([P(x, d, h), P(x + 1, d, h), P(x + 1, d + 1, h), P(x, d + 1, h)], '#a3d94a');
  for (let d = 0; d < b; d++) for (let z = 0; z < h; z++) g += pg([P(l, d, z), P(l, d + 1, z), P(l, d + 1, z + 1), P(l, d, z + 1)], '#0ea5e9');
  const W = 12 + l * u + b * kx, H = 16 + b * ky + h * u;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:' + (w || Math.round(W * 1.05)) + 'px;max-width:100%;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Spinner with equal parts: seq = colour number of every part; names = the key */
exports.spin = function (seq, names, w) {
  const C = ['#f59e0b', '#38bdf8', '#9ed43c', '#f472b6'], n = seq.length, P = i => (80 + 72 * Math.cos((i / n * 360 - 90) * Math.PI / 180)).toFixed(1) + ' ' + (80 + 72 * Math.sin((i / n * 360 - 90) * Math.PI / 180)).toFixed(1);
  return '<svg viewBox="0 0 160 160" style="width:' + (w || 150) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + seq.map((c, i) => '<path d="M80 80 L' + P(i) + ' A72 72 0 ' + (n < 2 ? 1 : 0) + ' 1 ' + P(i + 1) + ' Z" fill="' + C[c] + '" stroke="currentColor" stroke-width="2"/>').join('') + '<path d="M80 86 L74 80 L80 34 L86 80 Z" fill="#111"/><circle cx="80" cy="80" r="7" fill="#111"/></svg><div style="display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px">' + names.map((t, i) => '<span><span style="display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px"></span> ' + t + '</span>').join('') + '</div>';
};

/* 1801 L-shape with two missing sides (lengths in hundredths of a metre) */
exports.g1801 = rnd => { const W = rnd(8, 12) * 100 + rnd(0, 1) * 50, H = rnd(7, 10) * 100 + rnd(0, 1) * 50, a = rnd(4, Math.floor(W / 100) - 3) * 100, b = rnd(4, Math.floor(H / 100) - 3) * 100; return { k: W + '-' + H, W, H, a, b, w: [W - a, H - b, 2 * (W + H)] }; };
/* 1802 Full squares and half squares on a grid */
exports.g1802 = rnd => {
  const n = rnd(7, 14), D = [[1, 0], [-1, 0], [0, 1], [0, -1]], cells = [[rnd(2, 5), rnd(1, 3)]], halves = [], has = (A, x, y) => A.some(c => c[0] === x && c[1] === y), want = rnd(1, 5);
  while (cells.length < n) { const c = cells[rnd(0, cells.length - 1)], e = D[rnd(0, 3)], x = c[0] + e[0], y = c[1] + e[1]; if (x >= 1 && y >= 1 && x < 8 && y < 5 && !has(cells, x, y)) cells.push([x, y]); }
  for (let t = 0; t < 80 && (halves.length < want || !halves.length); t++) { const c = cells[rnd(0, n - 1)], e = D[rnd(0, 3)], x = c[0] + e[0], y = c[1] + e[1]; if (x < 0 || y < 0 || x > 8 || y > 5 || has(cells, x, y) || has(halves, x, y)) continue; halves.push([x, y, e[0] === 1 ? [0, 3][rnd(0, 1)] : e[0] === -1 ? [1, 2][rnd(0, 1)] : e[1] === 1 ? rnd(0, 1) : rnd(2, 3)]); }
  return { cells, halves, w: [n * 100, halves.length * 100, n * 100 + halves.length * 50] };
};
/* 1803 Rectangle on a grid: rows, area and perimeter */
exports.g1803 = rnd => { const l = rnd(3, 9), b = rnd(2, 6); return { k: l + '-' + b, l, b, w: [l * 100, b * 100, l * b * 100, 2 * (l + b) * 100] }; };
/* 1804 Box of cubes: one layer, layers, volume */
exports.g1804 = rnd => { const l = rnd(2, 6), b = rnd(2, 4), h = rnd(2, 5); return { k: l + '-' + b + '-' + h, l, b, h, w: [l * b * 100, h * 100, l * b * h * 100] }; };
/* 1805 The Grade 5 chance experiment, with 50 trials at a time */
exports.s1805 = adapt(p5.s1604, [['i < 20', 'i < 50'], ['trials += 20', 'trials += 50'], ['width="90"', 'width="110" stroke="currentColor"']]);
