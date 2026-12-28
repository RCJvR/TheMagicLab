/* Figures for the Grade 4 workbook. See ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner, sides3, tall, tiles, cubes, under, shape3, clock, ngon, at } = WBFigs;
/* Chapter 2: Shapes and objects */
{ const flat = (v, n) => under(poly(v, { scale: true, px: 6, py: 6 }), n), N = (n, m) => under(ngon(n, 0.85, { scale: true, px: 6, py: 6 }), m);
  add(2, {
    '3': af => [flat([[0, 0], [1.6, 0], [0.6, 1.4]], af ? 'driehoek' : 'triangle'), flat([[0, 0], [1.7, 0.1], [1.4, 1.3], [0.2, 1.1]], af ? 'vierhoek' : 'quadrilateral'), N(5, af ? 'vyfhoek' : 'pentagon'), N(6, af ? 'seshoek' : 'hexagon')],
    '7': af => [shape3('cuboid', { w: 1.2, h: 1.2, k: [0.5, 0.36], name: af ? 'kubus' : 'cube' }), shape3('cuboid', { name: af ? 'reghoekige prisma' : 'rectangular prism' }), shape3('triprism', { name: af ? 'driehoekige prisma' : 'triangular prism' }), shape3('pyramid', { name: af ? 'vierkantige piramide' : 'square pyramid' })]
  }); }
/* Chapter 3: Multiplication */
add(3, { '1c': draw({ pts: {}, scale: true, also: [[0, 0], [8 * 0.42 + 0.26, 5 * 0.36 + 0.2]], poly: [...Array(54)].map((_, i) => { const x = (i % 9) * 0.42, y = Math.floor(i / 9) * 0.36; return [[x, y], [x + 0.26, y], [x + 0.26, y + 0.2], [x, y + 0.2], 'fl ln']; }), seg: [] }, { px: 8, py: 8 }) });
/* Chapter 7: Length, area and volume */
add(7, { '1a': rect(4, 2, ['10 cm', '5 cm']), '1b': rect(2.3, 2.3, ['7 cm'], { tick: [[0], [1], [2], [3]] }), '1c': sides3(9, 6, 4, ['9 cm', '6 cm', '4 cm'], { w: 4.2 }), '4': rect(2.4, 2.4, ['?'], { tick: [[0], [1], [2], [3]] }), '6': tiles(8, 5), '13': cubes(5, 4, 3, 0.6) });
/* Chapter 11: Symmetry and patterns */
add(11, { '7': tiles(8, 5) });
/* Chapter 14: Chance */
add(14, { '11a': af => spinner(af ? ['rooi', 'blou', 'groen'] : ['red', 'blue', 'green']) });
})();
