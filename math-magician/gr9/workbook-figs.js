/* Figures for the Grade 9 maths workbook. The helpers are in ../workbook-figs.js. */
(function () {
'use strict';
const { add, rays, cross, parallel } = WBFigs;

/* Chapter 12: Geometry of straight lines */
add(12, {
  '1a': rays([[46, '40°'], [62, '(x + 20)°'], [72, '(2x)°']]),
  '1b': rays([[90, '90°', true], [112, '(3y)°'], [84, '(2y + 20)°'], [74, '(y + 40)°']]),
  '1c': cross(62, ['(4a − 5)°', null, '(2a + 35)°']),
  '2': parallel(64, { top: ['A', 'E', 'B'], bottom: ['D', 'F', 'C'], marks: [['t', 'sw', '(3x + 20)°'], ['b', 'ne', '(x + 60)°']] }),
  '3': parallel(60, { top: ['A', 'E', 'B'], bottom: ['C', 'F', 'D'], marks: [['t', 'sw', '3x + 15°'], ['b', 'ne', '5x − 25°']] })
});
})();
