/* Figures for the Grade 5 workbook. See ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner, sides3, tall, tiles, cubes, under, shape3, clock, ngon, at } = WBFigs;
/* Chapter 6: Shapes */
{
  const P = [], c = (x, r, a, b, k) => [...Array(37)].map((_, i) => { const t = (a + (b - a) * i / 36) * Math.PI / 180; return [+(x + r * Math.cos(t)).toFixed(3), +(0.7 + (k || 1) * r * Math.sin(t)).toFixed(3)]; }), g = (x, n) => [...Array(n)].map((_, i) => { const p = at([x, 0.7], 0.72, -90 - 180 / n + i * 360 / n); return p; });
  P.push(c(0.7, 0.7, 0, 360), [[1.9, 0.05], [3.2, 0.05], [3.2, 1.35], [1.9, 1.35]], c(4.4, 0.75, 0, 180), g(6.1, 6), c(7.9, 0.85, 0, 360, 0.6));
  P.push([[1.2, -2], [2.7, -2], [1.95, -0.7]], g(4.1, 7).map(([x, y]) => [x, y - 2]));
  add(6, {
    '2': draw({ pts: {}, scale: true, also: P.flat(), poly: P.map(q => [...q, 'fl ln']), seg: [] }, { px: 8, py: 8 }),
    '6': rect(4.2, 2.4, ['12 cm', '7 cm']), '9c': clock(2), '9d': clock(5), '9e': clock(9)
  });
}
/* Chapter 8: Fractions */
{ const cut = (n, k) => { const p = i => at([0, 0], 1.4, 90 - i * 360 / n); return draw({ pts: { O: [0, 0] }, scale: true, nolab: ['O'], circ: [['O', 1.4]], poly: [...Array(k)].map((_, i) => [[0, 0], ...[...Array(9)].map((_, j) => at([0, 0], 1.4, 90 - (i + j / 8) * 360 / n)), 'fl2']), seg: [...Array(n)].map((_, i) => ['O', p(i)]) }, { px: 8, py: 8 }); };
  add(8, { '1': cut(9, 4) }); }
/* Chapter 12: Solids */
{ const cube = { w: 1.2, h: 1.2, k: [0.55, 0.4] };
  add(12, { '2a': shape3('cuboid', cube), '2b': shape3('cone'), '2c': shape3('sphere'), '2d': shape3('cylinder'), '3a': shape3('cuboid'), '3b': shape3('triprism'), '3c': shape3('pyramid'), '3d': shape3('tripyramid'), '4': shape3('pyramid'), '8': shape3('cuboid', cube), '9': shape3('cylinder') }); }
/* Chapter 13: Symmetry and maps */
{ const s = tiles(6, 5, 0.62), u = 0.62; 'ABCDEF'.split('').forEach((c, i) => s.txt.push([(i + 0.5) * u, -0.34, c])); [1, 2, 3, 4, 5].forEach(n => s.txt.push([-0.22, (n - 0.5) * u - 0.09, String(n)])); s.poly = []; s.view = [-0.55, -0.6, 4.6, 3.6]; s.w = 247; s.h = 202;
  add(13, { '1a': rect(1.8, 1.8, [], { scale: true }), '1b': rect(2.9, 1.6, [], { scale: true }), '1c': poly([[1.1, 0], [2.2, 1.7], [1.1, 2.6], [0, 1.7]], { scale: true, tick: [[0, 2], [3, 2], [1, 1], [2, 1]] }), '7': rect(4.2, 2.8, ['3 m', '2 m']),
    '8': af => Object.assign({}, s, { txt: s.txt.concat([[2.5 * u, 2.5 * u - 0.09, 'S', 'or'], [6 * u + 0.45, 3.02, 'N'], [3 * u, 3.28, af ? 'S = skool' : 'S = school', 'or']]), seg: s.seg.concat([[[6 * u + 0.45, 2.2], [6 * u + 0.45, 2.92], 'ac', '>']]) }) }); }
/* Chapter 14: Patterns made with matchsticks */
{ const sq = n => { const s = { pts: {}, scale: true, seg: [[[0, 0], [0, 0.7], 'or']], also: [[0, 0], [n * 0.7, 0.7]] }; for (let i = 0; i < n; i++) s.seg.push([[i * 0.7, 0], [i * 0.7 + 0.7, 0], 'or'], [[i * 0.7, 0.7], [i * 0.7 + 0.7, 0.7], 'or'], [[i * 0.7 + 0.7, 0], [i * 0.7 + 0.7, 0.7], 'or']); return s; };
  const house = n => { const s = sq(n); s.seg = s.seg.filter(q => !(q[0][1] === 0.7 && q[1][1] === 0.7)); for (let i = 0; i < n; i++) s.seg.push([[i * 0.7, 0.7], [i * 0.7 + 0.35, 1.2], 'or'], [[i * 0.7 + 0.35, 1.2], [i * 0.7 + 0.7, 0.7], 'or']); s.also.push([0, 1.2]); return s; }, three = f => row([1, 2, 3].map(n => under(draw(f(n), { px: 5, py: 5 }), String(n))), 0.5);
  add(14, { '6': three(sq), '8': three(house) }); }
/* Chapter 15: Perimeter, area and volume */
add(15, { '1a': rect(4.4, 1.8, ['15 cm', '6 cm']), '1b': rect(2.4, 2.4, ['25 m'], { tick: [[0], [1], [2], [3]] }), '1c': sides3(15, 12, 9, ['15 cm', '12 cm', '9 cm'], { w: 4.2 }), '3a': tiles(5, 3), '3b': tiles(7, 2), '5a': cubes(4, 2, 3), '5b': cubes(2, 2, 2, 0.7), '5c': cubes(5, 3, 2), '8': rect(3.8, 2.4, ['40 cm', '25 cm']) });
/* Chapter 16: Chance */
add(16, { '7': af => spinner(af ? ['rooi', 'blou', 'groen', 'geel'] : ['red', 'blue', 'green', 'yellow']) });
})();
