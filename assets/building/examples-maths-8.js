/* The Magic Lab — the board beside a worked example in the Grade 8 maths rooms. MLRooms.examples['m8-<topic>'] has one entry for each worked example of the lesson, in order.
   An entry gives [drawing, English, Afrikaans] for the step that is open (0 is the first one). The helpers are in maths-kit.js. */
(function () {
'use strict';
const K = MLRooms.kit, { CREAM, SUN, BLUE, GREEN } = K, X = MLRooms.examples = MLRooms.examples || {};
const { t, at } = K.maths, { lines, under, letter, letters } = K.ex;

/* 9.3 Parallel lines and angles */
X['m8-903'] = [
  // One example for each letter
  s => [
    [letter('Z', ['60°', '60°'], 60) + under('∠1 = ∠2'), 'The letter is a Z: alternate angles, and they are equal.', "Die letter is 'n Z: verwisselende hoeke, en hulle is gelyk."],
    [letter('N', ['55°', '55°'], 55) + under('∠1 = ∠2'), 'The letter is an N: alternate angles again, and they are equal.', "Die letter is 'n N: weer verwisselende hoeke, en hulle is gelyk."],
    [letter('F', ['120°', '120°'], 120) + under('∠1 = ∠2'), 'The letter is an F: corresponding angles, and they are equal.', "Die letter is 'n F: ooreenkomstige hoeke, en hulle is gelyk."],
    [letter('C', ['70°', '110°'], 70) + under('70° + 110° = 180°'), 'The letter is a C: co-interior angles, and they add up to 180°.', "Die letter is 'n C: mede-binnehoeke, en hulle tel op tot 180°."]
  ][s],
  // The eight angles, numbered as in the lesson's own figure
  s => {
    const a = 120, turn = [[a, 180], [0, a], [180, 180 + a], [180 + a, 360]], d = 47 / Math.tan(a * Math.PI / 180), O = [[170 + d, 82], [170 - d, 176]];
    const D = (lit, hue = []) => lines(a, lit.map((n, i) => [n > 4 ? 1 : 0, ...turn[(n - 1) % 4], hue[i] || BLUE, '' + n, 46]), { par: 1 })
      + [1, 2, 3, 4, 5, 6, 7, 8].filter(n => !lit.includes(n)).map(n => { const [f, g] = turn[(n - 1) % 4], m = at(...O[n > 4 ? 1 : 0], (f + g) / 2, 40); return t(m[0], m[1] + 7, n, 19, CREAM); }).join('') + [['A', 12, 89], ['B', 328, 89], ['C', 12, 183], ['D', 328, 183]].map(q => t(q[1], q[2], q[0], 20)).join('');
    return [
      [D([]), 'Eight angles: 1 to 4 at the top line, 5 to 8 at the bottom line.', 'Agt hoeke: 1 tot 4 by die boonste lyn, 5 tot 8 by die onderste lyn.'],
      [D([1, 5]) + under('∠1 = ∠5'), '∠1 and ∠5 are in the same position: corresponding angles.', '∠1 en ∠5 is in dieselfde posisie: ooreenkomstige hoeke.'],
      [D([4, 5]) + under('∠4 = ∠5'), '∠4 and ∠5 are between the lines, on opposite sides: alternate angles.', '∠4 en ∠5 is tussen die lyne, aan teenoorgestelde kante: verwisselende hoeke.'],
      [D([3, 5], [BLUE, GREEN]) + under('∠3 + ∠5 = 180°'), '∠3 and ∠5 are between the lines, on the same side: co-interior angles.', '∠3 en ∠5 is tussen die lyne, aan dieselfde kant: mede-binnehoeke.']
    ][s];
  },
  // 115° at AB: the corresponding angle, then the co-interior one
  s => {
    const T = [0, 245, 360, BLUE, '115°', 58], D = (...F) => lines(65, [T, ...F], { par: 1 });
    return [
      [D([1, 245, 360, SUN, 'x', 48]) + under('x = ?'), 'The two marked angles are in the same position: corresponding angles.', 'Die twee gemerkte hoeke is in dieselfde posisie: ooreenkomstige hoeke.'],
      [D([1, 245, 360, SUN, '115°', 58]) + under('x = 115°'), 'Corresponding angles are equal.', 'Ooreenkomstige hoeke is gelyk.'],
      [D([1, 0, 65, GREEN, 'y', 50]) + under('y + 115° = 180°'), 'y and 115° are between the lines, on the same side: co-interior angles.', 'y en 115° is tussen die lyne, aan dieselfde kant: mede-binnehoeke.'],
      [D([1, 0, 65, GREEN, '65°', 58]) + under('115° + 65° = 180°'), 'Together the two angles make 180°.', 'Saam maak die twee hoeke 180°.']
    ][s];
  }
];
X['m8-903'].letters = letters;
})();
