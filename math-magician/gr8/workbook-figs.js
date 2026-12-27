/* Figures for the Grade 8 maths workbook. The helpers are in ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel } = WBFigs;

/* Chapter 9: Geometry of straight lines */
add(9, {
  '1': rays([[42, '40°'], [84, '3x°'], [54, '(2x + 10)°']]),
  '2': cross(64, ['a = 74°', 'b', 'c', 'd']),
  '3': rays([[90, '90°', true], [80, '2x'], [52, 'x'], [138, '3x − 6°']]),
  '4': parallel(124, { top: ['A', 'P', 'B'], bottom: ['C', 'Q', 'D'], marks: [['t', 'sw', '118°']] }),
  '5': parallel(64, { top: ['l1', 'k1', 'r1'], bottom: ['l2', 'k2', 'r2'], plain: true, marks: [['t', 'ne', '(4x − 5)°'], ['b', 'ne', '(2x + 35)°']] }),
  '6': parallel(72, { top: ['E', 'M', 'F'], bottom: ['G', 'N', 'H'], marks: [['t', 'sw', '(3x + 20)°'], ['b', 'nw', '(2x + 50)°']] })
});
})();
