/* Figures for the Grade 8 maths workbook. The helpers are in ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner } = WBFigs;

/* Chapter 9: Geometry of straight lines */
add(9, {
  '1': rays([[42, '40°'], [84, '3x°'], [54, '(2x + 10)°']]),
  '2': cross(64, ['a = 74°', 'b', 'c', 'd']),
  '3': rays([[90, '90°', true], [80, '2x'], [52, 'x'], [138, '3x − 6°']]),
  '4': parallel(124, { top: ['A', 'P', 'B'], bottom: ['C', 'Q', 'D'], marks: [['t', 'sw', '118°']] }),
  '5': parallel(64, { top: ['l1', 'k1', 'r1'], bottom: ['l2', 'k2', 'r2'], plain: true, marks: [['t', 'ne', '(4x − 5)°'], ['b', 'ne', '(2x + 35)°']] }),
  '6': parallel(72, { top: ['E', 'M', 'F'], bottom: ['G', 'N', 'H'], marks: [['t', 'sw', '(3x + 20)°'], ['b', 'nw', '(2x + 50)°']] })
});
/* Chapter 4: triangles made of toothpicks */
{
  const h = 0.87, strip = (n, x) => { const s = []; for (let i = 0; i < n; i++) { const u = i % 2, a = [x + i / 2, u ? h : 0], b = [x + i / 2 + 1, u ? h : 0], c = [x + i / 2 + 0.5, u ? 0 : h]; s.push([a, b, 'or'], [b, c, 'or']); if (!i) s.push([a, c, 'or']); } return s; };
  add(4, { '4': draw({ pts: {}, scale: true, also: [[0, -0.5], [6, h]], seg: [...strip(1, 0), ...strip(2, 1.9), ...strip(3, 4)], txt: [[0.5, -0.5, '1'], [2.65, -0.5, '2'], [5, -0.5, '3']] }, { px: 12, py: 12 }) });
}
/* Chapter 8: Constructions. The learner makes the other drawings. */
add(8, {
  '1a': tri(52, 64, { names: 'KLM', w: 3.8 }),
  '1d': rays([[72, '(2x + 10)°'], [108, '(3x − 5)°']])
});
/* Chapter 10: Triangles and quadrilaterals */
add(10, {
  '1': tri(54, 64, { names: 'PQR', w: 6.2, ang: { 0: '(3x − 5)°', 1: '(2x + 10)°', 2: '(x + 25)°' } }),
  '2': tri(60, 56, { names: 'ACB', w: 3.8, ang: { 0: '65°' }, pts: { D: [6, 0] }, seg: [['C', 'D']], nolab: ['D'], txt: [[4.55, 0.42, '128°', 'or', 'start']], arc: [['C', 0.38, 0, 124, 'or']] }),
  '3': poly([[0, 0], [4.6, 0], [3.8, 2.4], [-0.8, 2.4]], { names: 'ABCD', ang: { 0: '(4x + 5)°', 1: '(2x + 25)°' }, par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]] }),
  '4': poly([[0, 0], [2.9, 0], [4, 2.68], [1.1, 2.68]], { names: 'PQRS', ang: { 0: '68°' }, tick: [[0], [1], [2], [3]] }),
  '4c': poly([[0, 0], [2.9, 0], [4, 2.68], [1.1, 2.68]], { names: 'PQRS', tick: [[0], [1], [2], [3]], pts: { A: [2, 1.34] }, seg: [['P', 'R', 'ac'], ['Q', 'S', 'mu']], lab: { A: 'e' } }),
  '5a': row([0, 1].map(() => tri(62, 48, { w: 2.6, tick: [[0, 1], [1, 2], [2, 3]] }))),
  '5b': row([0, 1].map(() => right(2.5, 1.7, [], { tick: [[1, 1], [2, 2]] }))),
  '5c': row([0, 1].map(() => tri(56, 60, { w: 2.5, tick: [[0, 1], [2, 2]], ang: { 0: '' } }))),
  '6': row([tri(29, 47, { names: 'BCA', w: 2.6, sides: { 0: '9 cm', 1: '12 cm', 2: '6 cm' } }), tri(29, 47, { names: 'QRP', w: 3.9, sides: { 2: '10 cm' } })])
});
/* Chapter 13: Pythagoras */
add(13, {
  '1a': right(3.6, 2, ['b = 15', 'a = 8', 'c']),
  '1b': right(3.4, 2.5, ['b = 16', 'a', 'c = 20']),
  '1c': right(2.6, 2.6, ['b = 7', 'a = 7', 'c']),
  '2a': rect(4, 3, ['48 cm', '36 cm'], { seg: [['v0', 'v2', 'ac dash']] }),
  '2b': tri(66, 66, { w: 2.6, sides: { 0: '20 cm', 1: '26 cm', 2: '26 cm' }, tick: [] }),
  '2c': grid({ P: [-1, 2], Q: [5, 10] }, [-3, -1, 7, 11.5], { u: 22, seg: [['P', 'Q', 'ac']], lab: { P: 'w', Q: 'e' } }),
  '3': draw({ pts: { a: [0, 0], b: [1.7, 0], t: [1.7, 2.9] }, nolab: ['a', 'b', 't'], seg: [[[-0.8, 0], [2.4, 0]], [[1.7, 0], [1.7, 3.4]], ['a', 't', 'or']], ra: [['a', 'b', 't']], txt: [[0.5, 1.6, '5 m', 'len', 'end'], [0.85, -0.38, '2 m', 'len'], [1.86, 1.4, 'h', null, 'start']] })
});
/* Chapter 14: Perimeter and area */
{
  const trap = (o) => poly([[0, 0], [4.4, 0], [3.4, 2.7], [1, 2.7]], o);
  add(14, {
    '1a': rect(4.4, 2.4, ['15 cm', '8 cm']), '1b': circle('9 cm'),
    '1c': trap({ sides: { 0: '13 cm', 1: '10 cm', 2: '7 cm', 3: '10 cm' }, par: [[0, 1], [2, 1, 1]] }),
    '2a': circle('9 cm'),
    '2b': trap({ sides: { 0: '13 cm', 2: '7 cm' }, par: [[0, 1], [2, 1, 1]], seg: [['v3', [1, 0], 'ac dash']], ra: [], txt: [[1.12, 1.2, '8 cm', 'len', 'start']] }),
    '2c': ring('7 m', '2 m'), '3c': rect(4.2, 2.9, ['6.4 m', '4.5 m'])
  });
}
/* Chapter 15: Surface area and volume */
{
  const cube = n => solid('cuboid', { l: n, b: n, h: n }, { bw: 80, hh: 80, ox: 36, oy: 28 }), bx = solid('cuboid', { l: '15 cm', b: '8 cm', h: '6 cm' }, { bw: 124, hh: 54, ox: 42, oy: 32, w: 280, h: 150 }), pr = solid('triprism', { l: '12 cm', h: '5 cm', b: '10 cm' }, { bw: 110, hh: 52, apex: 0, ox: 56, oy: 40, w: 290, h: 150 });
  add(15, { '1a': cube('7 cm'), '1b': bx, '1c': pr, '2a': cube('7 cm'), '2b': bx, '2c': pr, '3b': solid('cuboid', { l: '?', b: '8 cm', h: '6 cm' }, { bw: 150, hh: 46, ox: 42, oy: 32, w: 290, h: 140 }) });
}
/* Chapter 16: Data */
add(16, { '5': af => ({ t: 'bar', scale: true, w: 360, h: 220, xlab: af ? 'Punte' : 'Marks', ylab: af ? 'Leerders' : 'Learners', xs: ['50–59', '60–69', '70–79', '80–89', '90–99'], ystep: 2, ymax: 12, series: [['8A', [3, 8, 10, 6, 3]], ['8B', [5, 6, 9, 7, 3]]] }) });
/* Chapter 17: Probability */
add(17, { '4': af => spinner(af ? ['rooi', 'blou', 'groen', 'geel'] : ['red', 'blue', 'green', 'yellow']) });
/* Chapter 18: Transformations */
{ const T = grid({ A: [1, 1], B: [4, 1], C: [4, 3] }, [-4, -4, 9, 7], { join: 'ABC', u: 26, lab: { A: 'w', B: 'e', C: 'ne' } }); add(18, { '1': T, '2': T }); }
/* Chapter 19: Solids */
add(19, {
  '1a': solidN(6), '1b': solidN(4, { pyramid: true, turn: 30 }),
  '2': solid('triprism', {}, { bw: 80, hh: 69, ox: 80, oy: 44, w: 220, h: 150 }),
  '3': draw({ pts: {}, scale: true, also: [[-1.3, -1.3], [2.5, 2.5]], poly: [[[0, 0], [1.2, 0], [1.2, 1.2], [0, 1.2]], [[0, 0], [1.2, 0], [0.6, -1.3]], [[1.2, 0], [1.2, 1.2], [2.5, 0.6]], [[1.2, 1.2], [0, 1.2], [0.6, 2.5]], [[0, 1.2], [0, 0], [-1.3, 0.6]]].map(q => [...q, 'fl ln']), seg: [] }, { px: 10, py: 10 })
});
/* Chapter 20: Graphs */
add(20, { '1': af => ({ t: 'geo', scale: true, free: true, w: 380, h: 220, pad: 20, view: [-1.9, -0.75, 33, 2.6], grid: 0, axes: { tx: 2, ty: 1, x: ' ', y: af ? 'Afstand van die huis af (km)' : 'Distance from home (km)', o: false }, pts: { a: [0, 0], b: [8, 2], c: [20, 2], d: [30, 0] }, nolab: ['a', 'b', 'c', 'd'], dots: ['b', 'c', 'd'], txt: [[16, -0.75, af ? 'Tyd (min)' : 'Time (min)']], seg: [['a', 'b', 'ac'], ['b', 'c', 'ac'], ['c', 'd', 'ac'], ['b', [8, 0], 'mu dash'], ['c', [20, 0], 'mu dash'], ['b', [0, 2], 'mu dash']] }) });
})();
