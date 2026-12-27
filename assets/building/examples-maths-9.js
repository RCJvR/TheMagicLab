/* The Magic Lab — the board beside a worked example in the Grade 9 maths rooms. MLRooms.examples['m9-<topic>'] has one entry for each worked example of the lesson, in order.
   An entry is step → [drawing, sentence, sentence in Afrikaans], with step counting from 0, drawn in a 340 × 300 box with the example's own letters and numbers.
   An example without an entry gets a clear board with its title (see lesson.js), never the lesson's slider drawing: those numbers belong to something else. Helpers are in maths-kit.js. */
(function () {
'use strict';
const K = MLRooms.kit, { p, l, CREAM, SUN, BLUE } = K, { t, ang, at, label } = K.maths, RAD = Math.PI / 180, X = MLRooms.examples = MLRooms.examples || {};

/* Two lines cut by a third at an angle of a degrees. F: [0 top or 1 bottom crossing, from, to, colour, label, how far away the label is, in which direction].
   par: the arrows that say the lines are parallel; lit: the lines light up, because that is what was found; names: AB, CD, EF, G and H. */
function lines(a, F, o = {}) {
  const y1 = 82, y2 = 176, d = 47 / Math.tan(a * RAD), P = [170 + d, y1], Q = [170 - d, y2], hue = o.lit ? SUN : CREAM;
  const angles = F.map(f => { const w = f[0] ? Q : P, m = at(...w, f[6] || (f[1] + f[2]) / 2, f[5] || 52); return ang(...w, 30, f[1], f[2], f[3]) + t(m[0], m[1] + 7, f[4], 21, f[3]); }).join('');
  const names = o.names ? [['A', 12, y1 + 7], ['B', 328, y1 + 7], ['C', 12, y2 + 7], ['D', 328, y2 + 7], ['E', at(...P, a, 76)[0], at(...P, a, 76)[1] + 7], ['F', at(...Q, a + 180, 78)[0], at(...Q, a + 180, 78)[1] + 7], ['G', P[0] - 14, P[1] - 9], ['H', Q[0] + 15, Q[1] + 23]].map(n => t(n[1], n[2], n[0], 20)).join('') : '';
  return angles + l(24, y1, 316, y1, 5, hue) + l(24, y2, 316, y2, 5, hue) + l(...at(...P, a, 62), ...at(...Q, a + 180, 62), 5, CREAM) + (o.par ? p('M294 73L306 82L294 91M294 167L306 176L294 185', 'none', hue, 4) : '') + names;
}
const under = (s, f = SUN) => label(s, 284, f, 27);

/* 12.2 Proving lines are parallel */
X['m9-24'] = [
  // Are the lines parallel?
  s => {
    const F = [[1, 0, 70, SUN, '∠1 = 70°', 90, 13], [0, 250, 360, BLUE, '∠2 = 110°', 88, 336]];
    return [
      [lines(70, F) + under('∠1 + ∠2 = ?'), '∠1 and ∠2 lie between the lines, on the same side: co-interior angles.', '∠1 en ∠2 lê tussen die lyne, aan dieselfde kant: mede-binnehoeke.'],
      [lines(70, F) + under('70° + 110° = 180°'), 'Together the two angles make 180°.', 'Saam maak die twee hoeke 180°.'],
      [lines(70, F, { par: 1, lit: 1 }) + under('70° + 110° = 180°'), 'The lines are parallel. The arrows show it.', 'Die lyne is ewewydig. Die pyle wys dit.']
    ][s];
  },
  // Find an unknown angle
  s => {
    const D = x => lines(55, [[1, 0, 55, SUN, '55°', 54], [0, 235, 360, BLUE, x]], { par: 1 });
    return [
      [D('x') + under('x = ?'), 'The arrows say that the lines are parallel.', 'Die pyle sê dat die lyne ewewydig is.'],
      [D('x') + under('x + 55° = 180°'), 'x and 55° are co-interior angles, so together they are 180°.', 'x en 55° is mede-binnehoeke, dus is hulle saam 180°.'],
      [D('125°') + under('x = 180° − 55° = 125°'), 'Now the drawing shows both sizes.', 'Nou wys die tekening albei groottes.']
    ][s];
  },
  // Solve for x with alternate angles
  s => {
    const D = (a, b, far = 96) => lines(70, [[1, 0, 70, SUN, a, far - 8, 14], [0, 180, 250, SUN, b, far, 196]], { par: 1 });
    return [
      [D('(x + 50)°', '(3x + 10)°') + under('x = ?'), 'The two angles lie between the lines, on opposite sides: alternate angles.', 'Die twee hoeke lê tussen die lyne, aan teenoorgestelde kante: verwisselende hoeke.'],
      [D('(x + 50)°', '(3x + 10)°') + under('3x + 10 = x + 50'), 'The lines are parallel, so the alternate angles are equal.', 'Die lyne is ewewydig, dus is die verwisselende hoeke gelyk.'],
      [D('(x + 50)°', '(3x + 10)°') + under('2x = 40;  x = 20'), 'Solve it like any other equation.', 'Los dit op soos enige ander vergelyking.'],
      [D('70°', '70°', 62) + under('70° = 70°'), 'With x = 20 both angles are 70°. They are equal, as they must be.', 'Met x = 20 is albei hoeke 70°. Hulle is gelyk, soos dit moet wees.']
    ][s];
  },
  // Prove that two lines are parallel
  s => {
    const EGB = [0, 0, 63, SUN, '1'], DHF = [1, 243, 360, BLUE, '2'], AGH = [0, 180, 243, SUN, '1'], CHG = [1, 63, 180, BLUE, '2'];
    return [
      [lines(63, [EGB, DHF], { names: 1 }) + under('1 + 2 = 180°'), 'Given: ∠EGB (1, yellow) and ∠DHF (2, blue) add up to 180°.', 'Gegee: ∠EGB (1, geel) en ∠DHF (2, blou) tel op tot 180°.'],
      [lines(63, [EGB, DHF, AGH], { names: 1 }) + under('∠AGH = ∠EGB'), '∠AGH is straight across from ∠EGB, so it is the same size.', '∠AGH is reg oorkant ∠EGB, dus is dit ewe groot.'],
      [lines(63, [EGB, DHF, AGH, CHG], { names: 1 }) + under('∠CHG = ∠DHF', BLUE), '∠CHG is straight across from ∠DHF, so it is the same size.', '∠CHG is reg oorkant ∠DHF, dus is dit ewe groot.'],
      [lines(63, [AGH, CHG], { names: 1 }) + under('∠AGH + ∠CHG = 180°'), 'These two lie between the lines, on the same side: co-interior angles.', 'Hierdie twee lê tussen die lyne, aan dieselfde kant: mede-binnehoeke.'],
      [lines(63, [AGH, CHG], { names: 1, par: 1, lit: 1 }) + under('AB ∥ CD'), 'Co-interior angles that add up to 180° prove that AB ∥ CD.', 'Mede-binnehoeke wat optel tot 180° bewys dat AB ∥ CD.']
    ][s];
  },
  // One angle described by the other
  s => {
    const D = (a, b, far) => lines(35, [[0, 215, 360, BLUE, a, far], [1, 0, 35, SUN, b, 60]], { par: 1 });
    return [
      [D('a', 'b') + under('a + b = 180°'), 'a and b are co-interior angles between parallel lines.', 'a en b is mede-binnehoeke tussen ewewydige lyne.'],
      [D('3b + 40°', 'b') + under('a = 3b + 40°', BLUE), 'a is three times b, and 40° more.', 'a is drie keer b, en nog 40°.'],
      [D('3b + 40°', 'b') + under('3b + 40° + b = 180°'), 'Together the two angles make 180°.', 'Saam maak die twee hoeke 180°.'],
      [D('145°', '35°') + under('b = 35°, a = 145°'), 'Now the drawing shows both sizes.', 'Nou wys die tekening albei groottes.'],
      [D('145°', '35°') + under('145° + 35° = 180°'), 'The check: together they are 180°.', 'Die toets: saam is hulle 180°.']
    ][s];
  }
];
})();
