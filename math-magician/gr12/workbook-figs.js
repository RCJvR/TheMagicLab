/* Figures for the Grade 12 workbook. See ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner, sides3, tall, tiles, cubes, under, shape3, clock, ngon, at } = WBFigs;
/* Chapter 1: the ball that bounces */
{ const s = { pts: {}, also: [[-0.6, 0], [5.6, 3.4]], seg: [[[-0.2, 0], [5.8, 0]], [[-0.35, 0], [-0.35, 3.3], 'mu']], circ: [[[0, 3.3], 0.1, 'or']], txt: [[-0.45, 1.6, '10 m', 'len', 'end']] };
  const arc = (x0, x1, h) => { for (let i = 0; i < 24; i++) { const f = u => [+(x0 + (x1 - x0) * u).toFixed(3), +(4 * h * u * (1 - u)).toFixed(3)]; s.seg.push([f(i / 24), f((i + 1) / 24), 'ac']); } };
  s.seg.push([[0, 3.2], [0, 0], 'ac']); let x = 0, h = 3.3; [1.7, 1.35, 1.05, 0.8].forEach(w => { h *= 0.6; arc(x, x + w, h); x += w; }); add(1, { '4': draw(s, { px: 40, py: 12 }) }); }
/* Chapter 9: Statistics */
add(9, {
  '3': { t: 'box', scale: true, min: 30, max: 70, step: 5, five: [32, 45, 58, 62, 65], w: 360 },
  '4': af => { const q = [[2, 45], [3, 50], [5, 58], [6, 63], [8, 70], [9, 72], [11, 82]]; return { t: 'geo', scale: true, free: true, w: 350, h: 270, pad: 24, view: [-0.9, -9, 12.6, 96], axes: { tx: 1, ty: 10, x: ' ', y: af ? 'Punt (%)' : 'Mark (%)', o: false }, pts: Object.fromEntries(q.map((p, i) => ['p' + i, p])), nolab: q.map((_, i) => 'p' + i), dots: true, txt: [[6, -17, af ? 'Ure gestudeer' : 'Hours studied']] }; }
});
})();
