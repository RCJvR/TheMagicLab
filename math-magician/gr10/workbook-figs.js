/* Figures for the Grade 10 workbook. See ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner, sides3, tall, tiles, cubes, under, shape3, clock, ngon, at } = WBFigs;
/* Chapter 3: Number patterns. Matchsticks in a row; a shape shares one side with the one before it. */
{
  const chain = (v, w, n) => { const s = { pts: {}, scale: true, seg: [], also: [] }; for (let i = 0; i < n; i++) v.forEach((p, k) => { const q = v[(k + 1) % v.length], a = [p[0] + i * w, p[1]], b = [q[0] + i * w, q[1]]; s.seg.push([a, b, 'or']); s.also.push(a); }); return under(draw(s, { px: 5, py: 5 }), String(n)); };
  const pent = [[0, 0], [0.75, 0], [0.75, 0.75], [0.375, 1.25], [0, 0.75]], a = 0.45, d = a * Math.SQRT1_2, oct = [[0, d], [d, 0], [d + a, 0], [2 * d + a, d], [2 * d + a, d + a], [d + a, 2 * d + a], [d, 2 * d + a], [0, d + a]];
  add(3, { '3': row([1, 2, 3].map(n => chain(pent, 0.75, n)), 0.5), '4d': row([1, 2, 3].map(n => chain(oct, 2 * d + a, n)), 0.5) });
}
/* Chapter 5: Trigonometry */
{
  const see = [[10, '71,6°'], [20, '56,3°'], [30, '45,0°']], b = { pts: {}, seg: [[[-0.3, 0], [5.4, 0]], [[0, 0], [0, 5]]], also: [[0, 5], [5.4, -0.95]], poly: [[[0, 0], [0, 5], [-0.6, 5], [-0.6, 0], 'fl ln']], txt: [], dots: [] };
  const X = [1.7, 3.35, 5]; see.forEach(([m, t], i) => { b.seg.push([[X[i], 0], [0, 5], 'ac'], [[0, -0.32 - i * 0.3], [X[i], -0.32 - i * 0.3], 'mu']); b.txt.push([X[i] - [0.16, 0.28, 0.4][i], 0.14, t, 'or', 'end'], [X[i] + 0.08, -0.4 - i * 0.3, m + ' m', 'len', 'start']); });
  add(5, {
    '1': poly([[0, 0], [3.6, 0], [0, 2.7]], { names: 'CAB', ra: [0], sides: { 1: '10', 2: '6' } }),
    '3': draw({ pts: { P: [-1.25, 3], O: [0, 0], x: [1, 0] }, scale: true, nolab: ['O', 'x'], names: { P: 'P(−5; 12)' }, lab: { P: 'w' }, dots: ['P'], also: [[2.2, -0.5], [-3, 3.5]], seg: [[[-3, 0], [2.2, 0], null, '>'], [[0, -0.5], [0, 3.6], null, '>'], ['O', 'P', 'ac'], ['P', [-1.25, 0], 'mu dash']], ang: [['x', 'O', 'P', '', 'gn', 24]], txt: [[0.5, 0.52, 'θ', 'gn'], [-0.42, 1.75, 'r', 'ac'], [2.2, -0.3, 'x'], [0.2, 3.5, 'y']] }, { px: 14, py: 14 }),
    '5': draw(b, { px: 40, py: 12 }),
    '6e': draw({ pts: { a: [0, 0], b: [1.45, 0], t: [1.45, 3.1] }, nolab: ['a', 'b', 't'], also: [[-0.9, 0]], seg: [[[-0.9, 0], [2, 0]], [[1.45, 0], [1.45, 3.6]], ['a', 't', 'or']], ra: [['a', 'b', 't']], ang: [['b', 'a', 't', '', 'gn', 18]], txt: [[0.42, 1.7, '6 m', 'len', 'end'], [0.66, 0.2, '65°', 'gn']] }, { px: 14 })
  });
}
/* Chapter 6: the graph through the two points, with its asymptote */
add(6, { '4': { t: 'geo', scale: true, free: true, w: 280, h: 270, pad: 16, view: [-3.2, -1.2, 2.4, 14], axes: { tx: 1, ty: 2, o: false }, pts: { a: [0, 5], b: [1, 11] }, names: { a: '(0; 5)', b: '(1; 11)' }, lab: { a: 'e', b: 'e' }, dots: ['a', 'b'], asym: [['y', 3]], fn: [{ f: '2*pow(4,x)+3', c: 'ac' }], txt: [[-2.1, 2, 'y = 3']] } });
/* Chapter 7: Euclidean geometry */
add(7, {
  '1': poly([[0, 0], [4.8, 0], [1.7, 3.4]], { names: 'BCA', sides: { 0: '15' }, pts: { D: [1.02, 2.04], E: [2.94, 2.04] }, lab: { D: 'w', E: 'e' }, seg: [['D', 'E']], par: [], txt: [[1.2, 2.72, '4', 'len', 'end'], [0.33, 1.1, '6', 'len', 'end']] }),
  '2': poly([[0, 0], [3.9, 0], [4.9, 2.4], [1, 2.4]], { names: 'SRQP', sides: { 0: 'x + 4', 2: '2x − 3' }, pts: { T: [2.45, 1.2] }, lab: { T: 's' }, seg: [['P', 'R', 'ac'], ['S', 'Q', 'mu']], par: [[0, 1], [2, 1, 1], [1, 2], [3, 2, 1]] }),
  '3': poly([[0, 0], [4.8, 0], [1.7, 3.4]], { names: 'BCA', sides: { 0: '4x + 6' }, pts: { M: [0.85, 1.7], N: [3.25, 1.7] }, lab: { M: 'w', N: 'e' }, seg: [['M', 'N', 'ac'], ['A', 'M'], ['M', 'B'], ['A', 'N'], ['N', 'C']], txt: [[2.05, 1.82, '3x − 2', 'ac']] })
});
{ const F = WBFigs.all[7]; F['1'].par = [['D', 'E', 1], ['B', 'C', 1]]; F['3'].tick = [['A', 'M', 1], ['M', 'B', 1], ['A', 'N', 2], ['N', 'C', 2]]; }
/* Chapter 8: Analytical geometry */
add(8, {
  '1': grid({ A: [-2, 3], B: [4, 11], C: [1, 0] }, [-4, -2, 7, 12], { u: 22, seg: [['A', 'B', 'ac']], lab: { A: 'w', B: 'e', C: 'ne' } }),
  '2': grid({ A: [1, 4], B: [7, -2] }, [-2, -4, 9, 6], { u: 26, seg: [['A', 'B', 'ac']], lab: { A: 'n', B: 'e' } }),
  '3': grid({ A: [0, 0], B: [4, 2], C: [6, -2], D: [2, -4] }, [-2, -5, 8, 4], { u: 28, join: 'ABCD', lab: { A: 'nw', B: 'n', C: 'e', D: 's' } })
});
/* Chapter 11: Heights and distances */
add(11, {
  '2': draw({ pts: { A: [0, 0], B: [3.2, 0], D: [4.6, 0], C: [3.2, 3.4] }, lab: { A: 'w', B: 's', D: 'e', C: 'n' }, seg: [['A', 'D'], ['B', 'C', 'or'], ['A', 'C', 'ac'], ['D', 'C', 'ac']], ra: [['A', 'B', 'C']], ang: [['B', 'A', 'C', '', 'gn', 20]], txt: [[0.72, 0.2, '48°', 'gn'], [1.6, -0.36, '25 m', 'len'], [3.95, -0.36, '10 m', 'len']] }),
  '3': draw({ pts: { F: [0, 0], T: [0, 2.8], A: [3, 0], B: [5, 0], H: [5.2, 2.8] }, nolab: ['F', 'T', 'H'], lab: { A: 's', B: 's' }, dots: ['A', 'B'], seg: [['F', [5.4, 0]], ['F', 'T', 'or'], ['T', 'H', 'mu dash'], ['T', 'A', 'ac'], ['T', 'B', 'ac']], ra: [['T', 'F', 'A']], ang: [['H', 'T', 'A', '', 'gn', 44], ['H', 'T', 'B', '', 'hl', 72]], txt: [[-0.12, 1.3, '60 m', 'len', 'end'], [1.19, 2.47, '42°', 'gn'], [1.95, 2.32, '28°', 'hl']] })
});
/* Chapter 12: Euclidean geometry */
{ const v = [[0, 0], [4, 0], [5, 2.4], [1, 2.4]];
  add(12, {
    '1': parallel(68, { top: ['A', 'G', 'B'], bottom: ['C', 'H', 'D'], ends: ['E', 'F'], marks: [['t', 'nw', '115°']] }),
    '2': poly(v, { names: 'ABCD', pts: { O: [2.5, 1.2] }, lab: { O: 's' }, seg: [['A', 'C', 'ac'], ['B', 'D', 'ac']] }),
    '3': poly(v, { names: 'SRQP', pts: { T: [3, 2.4], U: [2, 0] }, lab: { T: 'n', U: 's' }, seg: [['P', 'U', 'mu dash'], ['T', 'U', 'ac'], ['S', 'T', 'mu dash']], par: [[1, 2], [3, 2, 1]] })
  });
  const F = WBFigs.all[12]; F['2'].tick = [['A', 'O', 1], ['O', 'C', 1], ['B', 'O', 2], ['O', 'D', 2]]; F['3'].tick = [['P', 'T', 1], ['T', 'Q', 1], ['S', 'U', 1], ['U', 'R', 1]]; F['3'].seg = F['3'].seg.filter(q => !/dash/.test(q[2] || '')); }
/* Chapter 13: Measurement */
add(13, {
  '1': draw({ pts: {}, nolab: [], also: [[0, 0], [4.7, 2.2]], seg: [[[0, 0], [3.6, 0]], [[3.6, 2.2], [0, 2.2]], [[0, 2.2], [0, 0]], [[3.6, 0], [3.6, 2.2], 'mu dash']], arc: [[[3.6, 1.1], 1.1, -90, 90]], txt: [[1.8, -0.36, '10 cm', 'len'], [-0.12, 1, '6 cm', 'len', 'end']] }),
  '2': solid('cone', { h: '8 cm', d: '12 cm' }, { h: 200, hy: 0.76, w: 200 }),
  '3': solid('cuboid', { l: '6 cm', b: '4 cm', h: '3 cm', k: '2 cm' }, { bw: 120, hh: 60, ox: 54, oy: 36, roof: 56, kOut: true, w: 300, h: 220 })
});
})();
