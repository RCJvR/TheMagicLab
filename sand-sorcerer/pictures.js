/* Sand Sorcerer: the sand colours and the twelve pictures.
   Each picture paints a 120 x 120 grid with the numbers 1, 2, 3... which stand
   for its own colours list. After a change, run
   node scripts/sand-sorcerer/build-levels.js to deal the buckets again. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SandPictures = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const COLOURS = {
    red: '#d8433f', coral: '#f47b52', yellow: '#f9c440', cream: '#fbeed3', pink: '#f49bbb',
    purple: '#8d5bb0', navy: '#3f5aa6', blue: '#3a9fd0', sky: '#a6dcea', lime: '#9ccb4b',
    green: '#3f9a5a', brown: '#9a6240', grey: '#75829a'
  };

  // cap: about how many grains one bucket holds. cols: how many queues of buckets.
  // slots: places on the belt (5 if not given).
  // mix: how far a bucket may be dealt from its easy place. hide: share of buckets marked "?".
  const PICTURES = [
    { name: 'Sunset', colours: ['coral', 'yellow', 'navy'], cap: 800, cols: 3, mix: 2, hide: 0,
      paint(p) {
        p.fill(1); p.circ(2, 60, 62, 30); p.rect(3, 0, 74, 120, 46);
        p.rect(2, 38, 80, 44, 4); p.rect(2, 46, 90, 30, 4); p.rect(2, 52, 100, 18, 4);
      } },
    { name: 'Watermelon', colours: ['sky', 'red', 'green', 'cream'], cap: 700, cols: 3, mix: 4, hide: 0,
      paint(p) {
        const half = r => (x, y) => y > 38 && Math.hypot(x - 60, y - 38) < r;
        p.fill(1); p.fn(3, half(56)); p.fn(4, half(48)); p.fn(2, half(43));
        [[40, 50], [60, 48], [80, 50], [49, 62], [71, 62], [60, 72]].forEach(([x, y]) => p.ell(3, x, y, 2.4, 3.8));
      } },
    { name: 'Cactus', colours: ['yellow', 'coral', 'green', 'brown'], cap: 640, slots: 4, cols: 3, mix: 6, hide: 0,
      paint(p) {
        p.fill(1); p.circ(2, 92, 28, 16);
        p.fn(4, (x, y) => y > 92 + 5 * Math.sin(x / 19));
        p.line(3, [[58, 104], [58, 28]], 20); p.line(3, [[58, 74], [32, 74], [32, 50]], 12); p.line(3, [[58, 62], [84, 62], [84, 44]], 12);
        p.circ(2, 58, 17, 6);
      } },
    { name: 'Mushroom', colours: ['sky', 'red', 'cream', 'lime'], cap: 560, slots: 4, cols: 3, mix: 8, hide: 0,
      paint(p) {
        p.fill(1); p.fn(4, (x, y) => y > 98 - 6 * Math.sin((x + 10) / 26));
        p.poly(3, [[47, 58], [73, 58], [79, 106], [41, 106]]);
        p.fn(2, (x, y) => y < 66 && ((x - 60) / 48) ** 2 + ((y - 66) / 52) ** 2 < 1);
        p.circ(3, 60, 32, 9); p.circ(3, 34, 50, 7); p.circ(3, 87, 50, 7); p.circ(3, 60, 57, 4);
      } },
    { name: 'Clownfish', colours: ['blue', 'coral', 'cream', 'yellow', 'green'], cap: 520, cols: 4, mix: 8, hide: 0.15,
      paint(p) {
        p.fill(1); p.fn(4, (x, y) => y > 102 + 4 * Math.sin(x / 13));
        p.line(5, [[16, 112], [12, 96], [18, 82], [13, 66]], 6); p.line(5, [[104, 112], [108, 98], [102, 86]], 6);
        p.poly(2, [[34, 56], [10, 36], [10, 78]]); p.poly(2, [[50, 38], [66, 18], [82, 40]]); p.poly(2, [[54, 74], [64, 92], [78, 72]]);
        p.ell(2, 66, 56, 40, 25);
        const body = (x, y) => ((x - 66) / 40) ** 2 + ((y - 56) / 25) ** 2 < 1;
        p.fn(3, (x, y) => body(x, y) && ((x > 40 && x < 50) || (x > 72 && x < 83)));
        p.circ(3, 93, 51, 4.5); p.circ(5, 94, 51, 2.4);
        p.circ(3, 108, 30, 3.5); p.circ(3, 102, 17, 2.6);
      } },
    { name: 'Rainbow', colours: ['sky', 'red', 'yellow', 'green', 'purple', 'cream'], cap: 480, cols: 4, mix: 10, hide: 0.15,
      paint(p) {
        p.fill(1);
        [[2, 56], [3, 46], [4, 36], [5, 26], [1, 16]].forEach(([c, r]) => p.circ(c, 60, 84, r));
        p.rect(4, 0, 100, 120, 20);
        p.cloud(6, 16, 98, 1.25); p.cloud(6, 103, 98, 1.25);
        p.circ(3, 14, 15, 9);
      } },
    { name: 'Hot-air balloon', colours: ['sky', 'red', 'yellow', 'cream', 'green', 'brown'], cap: 460, cols: 4, mix: 10, hide: 0.2,
      paint(p) {
        p.fill(1); p.cloud(4, 20, 30, 1); p.cloud(4, 101, 62, 1.1);
        p.fn(5, (x, y) => y > 104 - 9 * Math.sin((x + 4) / 24));
        const ball = (x, y) => y < 46 ? Math.hypot(x - 60, y - 46) < 37 : Math.abs(x - 60) < 37 * Math.cos((y - 46) / 27) && y < 78;
        p.line(6, [[52, 74], [54, 92]], 2); p.line(6, [[68, 74], [66, 92]], 2);
        p.fn(2, ball);
        p.fn(3, (x, y) => ball(x, y) && Math.abs(((x - 60) / Math.max(1, y < 46 ? Math.sqrt(1369 - (y - 46) ** 2) : 37 * Math.cos((y - 46) / 27)))) < 0.72 && Math.abs(((x - 60) / Math.max(1, y < 46 ? Math.sqrt(1369 - (y - 46) ** 2) : 37 * Math.cos((y - 46) / 27)))) > 0.27);
        p.rect(6, 51, 88, 18, 13);
      } },
    { name: 'Rocket', colours: ['navy', 'cream', 'red', 'sky', 'yellow', 'coral'], cap: 440, slots: 4, cols: 4, mix: 10, hide: 0.2,
      paint(p) {
        p.fill(1); p.circ(5, 99, 21, 12); p.circ(1, 93, 17, 10);
        [[16, 18], [28, 44], [12, 70], [104, 56], [95, 82], [20, 98], [106, 104]].forEach(([x, y]) => p.circ(2, x, y, 1.9));
        p.poly(5, [[46, 84], [74, 84], [60, 118]]); p.poly(6, [[52, 84], [68, 84], [60, 104]]);
        p.poly(3, [[44, 56], [26, 88], [46, 84]]); p.poly(3, [[76, 56], [94, 88], [74, 84]]);
        p.fn(2, (x, y) => y > 10 && y < 86 && Math.abs(x - 60) < 19 * Math.sin(Math.min(1, (y - 10) / 50) * Math.PI / 2));
        p.fn(3, (x, y) => y > 10 && y < 30 && Math.abs(x - 60) < 19 * Math.sin((y - 10) / 50 * Math.PI / 2));
        p.circ(3, 60, 50, 10.5); p.circ(4, 60, 50, 7.5);
      } },
    { name: 'Penguin', colours: ['sky', 'grey', 'cream', 'yellow', 'red', 'blue'], cap: 420, cols: 4, mix: 9, hide: 0.25,
      paint(p) {
        p.fill(1); p.fn(3, (x, y) => y > 96 + 3 * Math.sin(x / 15)); p.rect(6, 0, 111, 120, 9);
        p.ell(2, 28, 72, 8, 24, 0.35); p.ell(2, 92, 72, 8, 24, -0.35);
        p.ell(2, 60, 66, 31, 42); p.circ(2, 60, 32, 23);
        p.ell(3, 60, 78, 21, 27); p.circ(3, 51, 33, 9); p.circ(3, 69, 33, 9);
        p.circ(2, 53, 33, 3); p.circ(2, 67, 33, 3); p.poly(4, [[53, 40], [67, 40], [60, 49]]);
        p.line(5, [[38, 53], [60, 57], [82, 53]], 8); p.line(5, [[74, 56], [77, 74]], 8);
        p.ell(4, 46, 107, 11, 4.5); p.ell(4, 74, 107, 11, 4.5);
      } },
    { name: 'Lighthouse', colours: ['blue', 'red', 'cream', 'yellow', 'navy', 'brown'], cap: 400, cols: 4, mix: 11, hide: 0.25,
      paint(p) {
        p.fill(1); p.poly(4, [[60, 25], [0, 6], [0, 44]]); p.poly(4, [[60, 25], [120, 6], [120, 44]]);
        p.fn(5, (x, y) => y > 98 + 2.5 * Math.sin(x / 5));
        p.fn(6, (x, y) => ((x - 60) / 40) ** 2 + ((y - 108) / 18) ** 2 < 1);
        const w = y => 11 + (y - 34) * 0.115;
        p.fn(3, (x, y) => y > 34 && y < 97 && Math.abs(x - 60) < w(y));
        p.fn(2, (x, y) => y > 34 && y < 97 && Math.abs(x - 60) < w(y) && Math.floor((y - 34) / 10.5) % 2 === 1);
        p.rect(4, 51, 18, 18, 14); p.rect(2, 45, 31, 30, 4); p.poly(2, [[47, 19], [73, 19], [60, 6]]);
        p.rect(6, 56, 86, 8, 11);
      } },
    { name: 'Toucan', colours: ['green', 'grey', 'cream', 'yellow', 'coral', 'brown', 'lime'], cap: 380, cols: 5, mix: 8, hide: 0.3,
      paint(p) {
        p.fill(1); p.ell(7, 14, 22, 26, 9, 0.6); p.ell(7, 100, 100, 26, 9, -0.5); p.ell(7, 12, 104, 22, 8, -0.7); p.ell(7, 106, 14, 20, 7, 0.4);
        p.line(2, [[40, 78], [24, 112]], 14); p.line(6, [[0, 96], [120, 88]], 8);
        p.ell(2, 48, 62, 23, 34, 0.25); p.circ(2, 58, 34, 21);
        p.ell(3, 64, 46, 13, 16); p.circ(3, 63, 28, 7); p.circ(1, 64, 28, 3.6);
        p.fn(4, (x, y) => x > 73 && ((x - 73) / 41) ** 2 + ((y - 40) / 17) ** 2 < 1 && y < 46);
        p.fn(5, (x, y) => x > 73 && ((x - 73) / 41) ** 2 + ((y - 40) / 17) ** 2 < 1 && (y >= 42 || x > 101));
        p.line(5, [[50, 92], [50, 98]], 6); p.line(5, [[60, 91], [60, 97]], 6);
      } },
    { name: 'Cauldron', colours: ['purple', 'grey', 'lime', 'yellow', 'coral', 'cream', 'pink'], cap: 360, cols: 5, mix: 9, hide: 0.35,
      paint(p) {
        p.fill(1); p.circ(6, 98, 22, 13); p.circ(1, 91, 18, 11);
        [[14, 40], [106, 56], [40, 10], [10, 78], [108, 88]].forEach(([x, y]) => p.circ(6, x, y, 2));
        p.poly(5, [[24, 118], [30, 92], [40, 104], [48, 88], [60, 102], [72, 88], [80, 104], [90, 92], [96, 118]]);
        p.poly(4, [[36, 120], [42, 104], [52, 112], [60, 100], [68, 112], [78, 104], [84, 120]]);
        p.ell(2, 60, 74, 39, 28); p.rect(2, 20, 48, 80, 10); p.ell(3, 60, 48, 36, 7);
        p.circ(3, 44, 36, 7); p.circ(3, 62, 25, 9); p.circ(3, 76, 39, 5); p.circ(7, 50, 14, 5); p.circ(7, 24, 26, 6); p.circ(3, 34, 16, 3.5);
        p.line(3, [[36, 50], [36, 66]], 6); p.line(3, [[80, 50], [80, 60]], 5);
        p.ell(7, 60, 78, 9, 9);
      } }
  ];

  return { COLOURS, PICTURES };
});
