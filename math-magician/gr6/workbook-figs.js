/* Figures for the Grade 6 workbook. See ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner, sides3, tall, tiles, cubes, under, shape3, clock, ngon, at } = WBFigs;
const PICT = { A: 90, B: 60, C: 120, D: 45 };
/* Chapter 8: Data. The pictograph is the one in the lesson. */
add(8, {
  '9': af => { const R = [['A', PICT.A], ['B', PICT.B], ['C', PICT.C], ['D', PICT.D]], s = { pts: {}, scale: true, seg: [], circ: [], arc: [], txt: [], also: [[0, -0.75], [5.4, 2.7]] };
    const piece = (x, y, q) => { if (q === 4) return s.circ.push([[x, y], 0.24, 'gn']); s.arc.push([[x, y], 0.24, 90, 90 + 90 * q, 'gn']); s.seg.push([[x, y], [x, y + 0.24], 'gn'], [[x, y], q === 2 ? [x, y - 0.24] : [x - 0.24, y], 'gn']); };
    R.forEach(([n, trees], i) => { const y = 2.4 - i * 0.72; s.txt.push([0, y - 0.09, (af ? 'Skool ' : 'School ') + n, null, 'start']); for (let k = 0, left = trees; left > 0; k++, left -= 20) piece(1.85 + k * 0.62, y, Math.min(left, 20) / 5); s.seg.push([[0, y - 0.36], [5.4, y - 0.36], 'mu']); });
    piece(0.24, -0.45, 4); s.txt.push([0.62, -0.54, af ? '= 20 bome' : '= 20 trees', null, 'start']); return draw(s, { px: 8, py: 8 }); },
  '10': af => ({ t: 'pie', scale: true, w: 320, h: 170, values: false, parts: [[af ? 'ja: 5/8' : 'yes: 5/8', 5], [af ? 'nee: 1/4' : 'no: 1/4', 2], [af ? 'weet nie: ?' : 'do not know: ?', 1]] })
});
/* Chapter 9: Patterns */
{ const plus = n => { const u = 0.32, s = { pts: {}, scale: true, poly: [], seg: [], also: [[-n * u, -n * u], [(n + 1) * u, (n + 1) * u]] }, sq = (x, y) => { s.poly.push([[x * u, y * u], [x * u + u, y * u], [x * u + u, y * u + u], [x * u, y * u + u], 'fl ln']); }; sq(0, 0); for (let i = 1; i <= n; i++) { sq(i, 0); sq(-i, 0); sq(0, i); sq(0, -i); } return under(draw(s, { px: 4, py: 4 }), String(n)); };
  add(9, { '10': row([plus(1), plus(2), plus(3)], 0.5) }); }
/* Chapter 13: Solids */
{ const six = [...Array(6)].map((_, i) => [[i * 0.6, 0], [i * 0.6 + 0.6, 0], [i * 0.6 + 0.6, 0.6], [i * 0.6, 0.6], 'fl ln']);
  add(13, { '3': row([solidN(6), solidN(6, { pyramid: true })]), '4a': solidN(5, { turn: 20 }), '4b': solidN(6, { pyramid: true }), '4c': shape3('tripyramid'), '5': row([solidN(5, { turn: 20, pyramid: true }), solidN(5, { turn: 20 })]), '9': draw({ pts: {}, scale: true, also: [[0, 0], [3.6, 0.6]], poly: six, seg: [] }, { px: 8, py: 8 }) }); }
/* Chapter 14: Symmetry and moves */
{ const r = 0.62, H = [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [0, 2], [1, 2], [2, 2]].map(([x, y]) => [...Array(6)].map((_, i) => at([x * r * Math.sqrt(3), y * r * 1.5], r, 30 + i * 60)));
  add(14, { '3': rect(4, 2.3, [], { seg: [['v0', 'v2', 'ac dash']], scale: true }), '6': draw({ pts: {}, scale: true, also: H.flat(), poly: H.map(h => [...h, 'fl ln']), seg: [] }, { px: 8, py: 8 }), '8': row([rect(0.9, 0.9, ['2 cm'], { txt: [[0.45, 0.35, 'A']], ra: [] }), rect(2.7, 2.7, ['6 cm'], { txt: [[1.35, 1.25, 'B']], ra: [] })], 0.3) }); }
/* Chapter 18: Perimeter, area and volume */
add(18, { '2': rect(4.6, 2.7, ['95 m', '55 m']) });
})();
