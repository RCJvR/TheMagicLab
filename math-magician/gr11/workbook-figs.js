/* Figures for the Grade 11 workbook. See ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner, sides3, tall, tiles, cubes, under, shape3, clock, ngon, at } = WBFigs;
/* Chapter 5: the hyperbola with its asymptotes */
add(5, { '3': { t: 'geo', scale: true, w: 290, h: 260, pad: 14, view: [-3.4, -5.4, 7.4, 4.2], grid: 1, axes: { ticks: 1, o: false }, pts: { a: [4, 0] }, names: { a: '(4; 0)' }, lab: { a: 'ne' }, dots: ['a'], asym: [['x', 2], ['y', -1]], fn: [{ f: '2/(x-2)-1', c: 'ac', breaks: [2] }] } });
/* Chapter 6: the tree across the river. Not to scale. */
add(6, { '4': draw({ pts: { A: [0, 0], B: [4.6, 0], T: [2.6, 3.1] }, seg: [['A', 'B'], ['A', 'T', 'ac'], ['B', 'T', 'ac'], [[-0.4, 3.1], [5, 3.1], 'mu'], ['T', [2.6, 0], 'mu dash']], ra: [['B', [2.6, 0], 'T']], ang: [['B', 'A', 'T', '', 'gn', 20], ['T', 'B', 'A', '', 'or', 20]], lab: { A: 'sw', B: 'se', T: 'n' }, txt: [[0.78, 0.24, '52°', 'gn'], [3.88, 0.24, '61°', 'or'], [2.3, -0.4, '120 m', 'len']] }) });
/* Chapter 11: the ogive */
add(11, { '3': af => { const q = [[10, 0], [20, 4], [30, 14], [40, 32], [50, 48], [60, 56], [70, 60]]; return { t: 'geo', scale: true, free: true, w: 370, h: 290, pad: 24, view: [-5, -9, 76, 66], axes: { tx: 10, ty: 10, x: ' ', y: af ? 'Kumulatiewe frekwensie' : 'Cumulative frequency', o: false }, pts: Object.fromEntries(q.map((p, i) => ['p' + i, p])), nolab: q.map((_, i) => 'p' + i), dots: q.map((_, i) => 'p' + i), seg: q.slice(1).map((_, i) => ['p' + i, 'p' + (i + 1), 'ac']), txt: [[38, -10, af ? 'Ouderdom (jaar)' : 'Age (years)']] }; } });
/* Chapter 12: the feasible region */
add(12, { '2': grid({ A: [0, 8], B: [4, 6], C: [7, 0], D: [0, 0] }, [-1.4, -1.4, 9, 10], { u: 27, join: 'ABCD', lab: { A: 'ne', B: 'ne', C: 'ne', D: 'sw' } }) });
})();
