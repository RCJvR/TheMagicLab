/* Figures for the Grade 9 maths workbook. The helpers are in ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner } = WBFigs;

/* Chapter 12: Geometry of straight lines */
add(12, {
  '1a': rays([[46, '40°'], [62, '(x + 20)°'], [72, '(2x)°']]),
  '1b': rays([[90, '90°', true], [112, '(3y)°'], [84, '(2y + 20)°'], [74, '(y + 40)°']]),
  '1c': cross(62, ['(4a − 5)°', null, '(2a + 35)°']),
  '2': parallel(64, { top: ['A', 'E', 'B'], bottom: ['D', 'F', 'C'], marks: [['t', 'sw', '(3x + 20)°'], ['b', 'ne', '(x + 60)°']] }),
  '3': parallel(60, { top: ['A', 'E', 'B'], bottom: ['C', 'F', 'D'], marks: [['t', 'sw', '3x + 15°'], ['b', 'ne', '5x − 25°']] })
});
/* Chapter 5: patterns */
{
  const pent = (n, x) => { const s = [[[x, 0], [x, 0.7], 'or']]; for (let i = 0; i < n; i++) { const a = x + i * 0.9; s.push([[a, 0], [a + 0.9, 0], 'or'], [[a + 0.9, 0], [a + 0.9, 0.7], 'or'], [[a, 0.7], [a + 0.45, 1.15], 'or'], [[a + 0.45, 1.15], [a + 0.9, 0.7], 'or']); } return s; };
  const seat = (n, x) => ({ p: [], c: [...Array.from({ length: n }, (_, i) => [[x + i * 0.8 + 0.4, 1.12], [x + i * 0.8 + 0.4, -0.32]]).flat(), [x - 0.32, 0.4], [x + n * 0.8 + 0.32, 0.4]] }), S = [[1, 0.5], [2, 2.6], [3, 5.5]].map(([n, x]) => [n, x, seat(n, x)]);
  add(5, {
    '3': draw({ pts: {}, scale: true, also: [[0, -0.5], [6.6, 1.15]], seg: [...pent(1, 0), ...pent(2, 1.5), ...pent(3, 3.9)], txt: [[0.45, -0.5, '1'], [2.4, -0.5, '2'], [5.25, -0.5, '3']] }, { px: 12, py: 12 }),
    '4': draw({ pts: {}, scale: true, also: [[0, -0.95], [8.3, 1.3]], poly: S.flatMap(([n, x]) => Array.from({ length: n }, (_, i) => [[x + i * 0.8, 0], [x + i * 0.8 + 0.8, 0], [x + i * 0.8 + 0.8, 0.8], [x + i * 0.8, 0.8], 'fl ln'])), circ: S.flatMap(q => q[2].c.map(c => [c, 0.17, 'or'])), txt: S.map(([n, x]) => [x + n * 0.4, -0.95, String(n)]) }, { px: 12, py: 12 })
  });
}
/* Chapter 6: the graph the values are read from */
add(6, { '4': { t: 'geo', scale: true, free: true, w: 300, h: 260, pad: 14, view: [-1.2, -1.5, 7.2, 19], grid: 0, axes: { tx: 1, ty: 2, o: false }, pts: { a: [0, 5], b: [2, 9], c: [4, 13], d: [6, 17] }, nolab: ['a', 'b', 'c', 'd'], dots: ['a', 'b', 'c', 'd'], seg: [[[-1, 3], [6.8, 18.6], 'ac'], ...[[2, 9], [4, 13], [6, 17]].flatMap(([x, y]) => [[[x, y], [x, 0], 'mu dash'], [[x, y], [0, y], 'mu dash']])] } });
/* Chapter 9: an equation from a triangle */
add(9, { '3a': tri(44, 36, { w: 4.4, sides: { 0: '2x', 1: 'x + 4', 2: 'x' } }) });
/* Chapter 11: Triangles and quadrilaterals */
{
  const ngon = (n, r) => Array.from({ length: n }, (_, i) => at0(r, -90 - 180 / n + i * 360 / n)), at0 = (r, a) => [+(r * Math.cos(a * Math.PI / 180)).toFixed(3), +(r * Math.sin(a * Math.PI / 180)).toFixed(3)];
  add(11, {
    '1': tri(64, 54, { names: 'ABC', w: 6.2, ang: { 0: '(2x + 10)°', 1: '(3x − 5)°', 2: '(x + 25)°' } }),
    '2': poly([[0, 0], [4.8, 0], [4, 2.4], [-0.8, 2.4]], { names: 'ABCD', ang: { 0: '(4y − 10)°', 1: '(2y + 10)°' }, par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]] }),
    '4a': poly(ngon(12, 1.9), { ang: { 0: '?' } }),
    '4b': tri(60, 62, { names: 'QRP', w: 3.6, ang: { 2: '48°' }, pts: { S: [5.8, 0] }, seg: [['R', 'S']], txt: [[4.3, 0.4, '115°', 'or', 'start']], arc: [['R', 0.38, 0, 118, 'or']] }),
    '4c': row([right(1, 1.5, ['1,2 m', '1,8 m']), right(2.4, 3.6, ['6 m', '?'])], 1.1)
  });
}
/* Chapter 13: Pythagoras */
add(13, {
  '1a': right(3.6, 2.7, ['20 cm', '15 cm', '?']), '1b': right(4, 1.7, ['?', '10 cm', '26 cm']), '1c': right(3.3, 2.6, ['9 cm', '7 cm', '?']),
  '2': rect(4.8, 2.6, ['30 m', '16 m'], { seg: [['v0', 'v2', 'ac dash']] }),
  '3': tri(60, 60, { w: 3.4, sides: { 0: '12 cm', 1: '12 cm', 2: '12 cm' }, tick: [], seg: [['v2', [1.7, 0], 'ac dash']], txt: [[1.8, 1.1, 'h', 'ac', 'start']] }),
  '4a': poly([[-1.5, 0], [0, -1.9], [3.6, 0], [0, 1.9]], { names: 'ABCD', pts: { O: [0, 0] }, lab: { O: 'ne' }, seg: [['A', 'O', 'mu'], ['O', 'C', 'mu'], ['B', 'O', 'mu'], ['O', 'D', 'mu']], txt: [[-0.72, 0.14, '6', 'len'], [1.8, 0.14, '16', 'len'], [0.12, -0.95, '8', 'len', 'start'], [0.12, 1, '8', 'len', 'start']] })
});
{ const f = WBFigs.all[13]['4a']; f.ra = [['B', 'O', 'C']]; }
/* Chapter 14: Perimeter and area */
{
  const hex = Array.from({ length: 6 }, (_, i) => [+(1.6 * Math.cos((240 + i * 60) * Math.PI / 180)).toFixed(3), +(1.6 * Math.sin((240 + i * 60) * Math.PI / 180)).toFixed(3)]);
  const open = (o) => draw(Object.assign({ nolab: Object.keys(o.pts) }, o));
  add(14, {
    '1a': poly(hex, { sides: { 0: '8 cm' }, tick: [[0], [1], [2], [3], [4], [5]] }), '1b': circle('9 cm'),
    '1c': open({ pts: { a: [0, 0], b: [3.6, 0], c: [3.6, 2.2], d: [0, 2.2] }, also: [[4.7, 0]], seg: [['a', 'b'], ['c', 'd'], ['d', 'a'], ['b', 'c', 'mu dash']], arc: [[[3.6, 1.1], 1.1, -90, 90]], txt: [[1.8, -0.36, '10 cm', 'len'], [-0.12, 1, '6 cm', 'len', 'end']] }),
    '2a': poly([[0, 0], [4, 0], [5, 2.2], [1, 2.2]], { sides: { 0: '15 cm' }, seg: [['v3', [1, 0], 'ac dash']], txt: [[1.12, 0.95, '8 cm', 'len', 'start']], par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]] }),
    '2b': poly([[0, 0], [4.6, 0], [3.7, 2.2], [0.9, 2.2]], { sides: { 0: '15 cm', 2: '9 cm' }, par: [[0, 1], [2, 1, 1]], seg: [['v3', [0.9, 0], 'ac dash']], txt: [[1.02, 0.95, '7 cm', 'len', 'start']] }),
    '2c': rect(3, 3, ['12 cm'], { circ: [[[1.5, 1.5], 0.75]], seg: [[[0.75, 1.5], [2.25, 1.5], 'ac']], txt: [[1.5, 1.62, '6 cm', 'len']] }),
    '3': open({ pts: { a: [0, 0], b: [4.6, 0], c: [4.6, 2.76], d: [0, 2.76] }, seg: [['a', 'b'], ['b', [4.6, 0.46]], [[4.6, 2.3], 'c'], ['c', 'd'], ['d', 'a'], [[4.6, 0.46], [4.6, 2.3], 'mu dash']], arc: [[[4.6, 1.38], 0.92, 90, 270]], txt: [[2.3, -0.36, '20 m', 'len'], [-0.12, 1.28, '12 m', 'len', 'end'], [4.72, 1.28, '8 m', 'len', 'start']] }),
    '4': open({ pts: { a: [0, 0], b: [4, 0], c: [4, 2.4], d: [0, 2.4] }, also: [[-1.2, 0], [5.2, 0]], seg: [['a', 'b'], ['c', 'd'], ['a', 'd', 'mu dash'], ['b', 'c', 'mu dash']], arc: [[[4, 1.2], 1.2, -90, 90], [[0, 1.2], 1.2, 90, 270]], txt: [[2, -0.36, '100 m', 'len'], [0.12, 1.1, '60 m', 'len', 'start']] })
  });
}
/* Chapter 15: Surface area and volume */
add(15, {
  '1a': solid('cuboid', { l: '12 cm', b: '8 cm', h: '5 cm' }, { bw: 116, hh: 52, ox: 48, oy: 36, w: 280, h: 150 }), '1b': solid('cylinder', { r: '6 cm', h: '10 cm' }, { w: 250 }), '1c': solid('sphere', { r: '5 cm' }, { w: 160, h: 150 }),
  '2a': solid('cylinder', { r: '7 cm', h: '15 cm' }, { w: 250, h: 190 }), '2b': solid('cone', { r: '9 cm', h: '12 cm' }, { h: 190, hy: 0.74, rx: 82 }), '2c': solid('sphere', { d: '10 cm' }, { w: 160, h: 150 }),
  '3': solid('cylinder', { r: '1,2 m', h: '2,5 m' }, { w: 250 }), '4': solid('cylinder', { r: '0,7 m', h: '1,5 m' }, { w: 250 })
});
/* Chapter 16: Transformations */
{ const T = grid({ A: [1, 2], B: [4, 2], C: [4, 5] }, [-6, -6, 9, 11], { join: 'ABC', u: 23, lab: { A: 'w', B: 'e', C: 'ne' } }); add(16, { '1': T, '2': T, '3': grid({ A: [1, 1], B: [4, 1], C: [1, 3] }, [-1, -1, 9, 7], { join: 'ABC', u: 28, lab: { A: 'sw', B: 'e', C: 'ne' } }) }); }
/* Chapter 17: Solids */
add(17, { '1a': solidN(3, { turn: 30, h: 1.9 }), '1b': solidN(6), '2': solid('triprism', { l: '6 cm', b: '10 cm' }, { bw: 80, hh: 69, ox: 86, oy: 50, w: 260, h: 160 }) });
/* Chapter 19: Probability */
add(19, { '1': spinner(['1', '2', '3', '4', '5']), '4': af => spinner(af ? ['groen', 'groen', 'groen', 'geel'] : ['green', 'green', 'green', 'yellow']) });
/* Chapter 20: Straight-line graphs */
add(20, { '2': Object.assign(grid({ A: [-1, -1], B: [2, 5] }, [-5, -5.5, 6, 7.5], { u: 24, seg: [[[-3, -5], [2.9, 6.8], 'ac']], lab: { A: 'se', B: 'e' } }), { axes: { ticks: 2, o: false } }) });
})();
