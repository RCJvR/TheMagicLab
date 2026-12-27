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

/* The letter that shows which two angles belong together, traced over two parallel lines: Z and N alternate, F corresponding, C co-interior. */
const LETTERS = { // the two parallel lines, the line that cuts them, the letter, and its two angles as [corner, from, to]
  Z: { a: [[30, 80], [310, 80]], b: [[30, 200], [310, 200]], P: [224, 80], Q: [116, 200], d: () => `M80 80H224L116 200H260`, w: [[180, 228], [0, 48]] },
  N: { a: [[110, 250], [110, 30]], b: [[230, 250], [230, 30]], P: [110, 90], Q: [230, 190], d: () => `M110 235V90L230 190V45`, w: [[270, 320.2], [90, 140.2]] },
  F: { a: [[30, 80], [310, 80]], b: [[30, 160], [310, 160]], P: [160, 80], Q: [130.9, 160], d: () => `M270 80H160L105.4 230M130.9 160H240`, w: [[250, 360], [250, 360]] },
  C: { a: [[30, 80], [310, 80]], b: [[30, 200], [310, 200]], P: [105, 80], Q: [137.2, 200], d: () => `M265 80H105L137.2 200H265`, w: [[285, 360], [0, 105]] }
};
function letter(n, L) {
  const q = LETTERS[n], [P, Q] = [q.P, q.Q], k = Math.hypot(Q[0] - P[0], Q[1] - P[1]), u = [(Q[0] - P[0]) / k, (Q[1] - P[1]) / k], e = n === 'F' ? [40, 95] : [46, 46], hue = n === 'C' ? K.GREEN : BLUE, tip = q.a[1][0] === q.a[0][0] ? z => `M${z[0] - 9} ${z[1] + 12}L${z[0]} ${z[1] + 2}L${z[0] + 9} ${z[1] + 12}` : z => `M${z[0] - 12} ${z[1] - 9}L${z[0] - 2} ${z[1]}L${z[0] - 12} ${z[1] + 9}`;
  return [P, Q].map((z, i) => { const w = q.w[i], m = at(...z, (w[0] + w[1]) / 2, w[1] - w[0] < 60 ? 78 : 62); return ang(...z, 40, ...w, i ? hue : BLUE) + (L ? t(m[0], m[1] + 8, L[i], 23, i ? hue : BLUE) : ''); }).join('')
    + l(...q.a[0], ...q.a[1], 3, CREAM) + l(...q.b[0], ...q.b[1], 3, CREAM) + l(P[0] - u[0] * e[0], P[1] - u[1] * e[0], Q[0] + u[0] * e[1], Q[1] + u[1] * e[1], 3, CREAM) + p(tip(q.a[1]) + tip(q.b[1]), 'none', CREAM, 3)
    + `<path d="${q.d()}" fill="none" stroke="${SUN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/* 12.2 Proving lines are parallel */
X['m9-24'] = [
  // One example for each letter
  s => [
    [letter('Z', ['48°', '48°']) + under('∠1 = ∠2'), 'The letter is a Z: alternate angles, and they are equal.', "Die letter is 'n Z: verwisselende hoeke, en hulle is gelyk."],
    [letter('N', ['50°', '50°']) + under('∠1 = ∠2'), 'The letter is an N: alternate angles again, and they are equal.', "Die letter is 'n N: weer verwisselende hoeke, en hulle is gelyk."],
    [letter('F', ['110°', '110°']) + under('∠1 = ∠2'), 'The letter is an F: corresponding angles, and they are equal.', "Die letter is 'n F: ooreenkomstige hoeke, en hulle is gelyk."],
    [letter('C', ['75°', '105°']) + under('75° + 105° = 180°'), 'The letter is a C: co-interior angles, and they add up to 180°.', "Die letter is 'n C: mede-binnehoeke, en hulle tel op tot 180°."]
  ][s],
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
/* The part that explains the four letters: all of them at once. */
X['m9-24'].letters = () => [['Z', 'N', 'F', 'C'].map((n, i) => `<g transform="translate(${i % 2 * 160 + 12} ${(i / 2 | 0) * 142 + 12}) scale(.46)">${letter(n)}</g>`).join('') + [[162, 40, 'Z'], [322, 40, 'N'], [162, 182, 'F'], [322, 182, 'C']].map(q => t(q[0] - 4, q[1] - 8, q[2], 24, SUN)).join(''), 'The yellow letter joins two angles that belong together.', 'Die geel letter verbind twee hoeke wat bymekaar hoort.'];
MLRooms.kit.maths.letter = letter;

/* ── The other geometry and measurement lessons ── */
const M = K.maths, { c, GREEN, RED, INK } = K, { pol, sq, same, side, ngon, arc, eq, fit, arrow, drum, cone, ball, prism, box, plane, shape } = M;
const WASH = '#3aa0e844', LIT = '#ffcb4555', LEAF = '#4fb06a66', S = L => s => L[Math.min(s, L.length - 1)];
const seg = (a, b, w = 4, f = CREAM) => l(a[0], a[1], b[0], b[1], w, f), dash = (a, b, f = CREAM) => `<path d="M${a.join(' ')}L${b.join(' ')}" fill="none" stroke="${f}" stroke-width="3" stroke-dasharray="7 7"/>`;
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dot = (q, f = SUN, z = 6) => c(q[0], q[1], z, f, INK, 2), sum = q => q.reduce((a, v) => [a[0] + v[0] / q.length, a[1] + v[1] / q.length], [0, 0]);
/* Names of corners, just outside the shape. */
const names = (q, s, d = 17, o = sum(q)) => q.map((v, i) => { const k = Math.hypot(v[0] - o[0], v[1] - o[1]) || 1; return t(v[0] + (v[0] - o[0]) / k * d, v[1] + (v[1] - o[1]) / k * d + 7, [...s.matchAll(/[A-Z]'?/g)][i][0], 20); }).join('');
/* The angle inside a shape at corner i, whatever way round the shape is drawn. */
const corner = (q, i, f, lab, d = 26, far) => {
  const n = q.length, v = q[i], dir = w => Math.atan2(v[1] - w[1], w[0] - v[0]) / RAD, a = dir(q[(i + 1) % n]), b = dir(q[(i + n - 1) % n]), w = ((b - a) % 360 + 360) % 360, from = w <= 180 ? a : b, size = w <= 180 ? w : 360 - w;
  const m = at(...v, from + size / 2, far || d + 20); return ang(...v, d, from, from + size, f) + (lab ? t(m[0], m[1] + 7, lab, 18, f) : '');
};
const rect = (x, y, w, h, f = WASH, s = CREAM) => pol([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], f, s);
/* A right-angled triangle, legs a (up) and b (along), with the right angle at the bottom left. */
const right = (a, b, la, lb, lc, o = {}) => { const k = o.k || Math.min(150 / a, 210 / b), x = o.x || 170 - b * k / 2, y = o.y || 222, A = [x, y - a * k], C = [x, y], B = [x + b * k, y]; return pol([A, B, C], o.f || WASH) + sq(C, A, B) + side(C, A, la, 21, o.ca || SUN, 14 + String(la).length * 4) + side(B, C, lb, 21, o.cb || SUN) + side(A, B, lc, 21, o.cc || BLUE, 18 + String(lc).length * 3); };
/* Half a circle on the right of the line x, from y − r to y + r. */
const half = (x, y, r, f, s = CREAM) => p(`M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z`, f, s, 4);

/* 10.1 Bisectors and perpendicular lines */
{
  const T = [[70, 226], [284, 226], [128, 62]], cc = (() => { const [[a, b], [d, e], [f, g]] = T, D = 2 * (a * (e - g) + d * (g - b) + f * (b - e)), A = a * a + b * b, B = d * d + e * e, C = f * f + g * g; return [(A * (e - g) + B * (g - b) + C * (b - e)) / D, (A * (f - d) + B * (a - f) + C * (d - a)) / D]; })(), len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const s = [len(T[1], T[2]), len(T[0], T[2]), len(T[0], T[1])], pr = s[0] + s[1] + s[2], ic = [0, 1].map(i => T.reduce((a, v, k) => a + v[i] * s[k], 0) / pr), ir = T[0][1] - ic[1], small = .72, U = T.map(v => [(v[0] - cc[0]) * small + 170, (v[1] - cc[1]) * small + 148]), O = [170, 148];
  const mini = (x, f) => { const q = [[x - 42, 178], [x + 42, 178], [x - 10, 112]]; return pol(q, WASH, CREAM, 3) + f(q); }, bold = (a, b) => seg(a, b, 6, SUN);
  const P5 = ngon(5, 170, 146, 98), P9 = ngon(9, 170, 146, 98), D4 = ngon(4, 170, 150, 100, 45);
  X['m9-19'] = [
    S([
      [seg([50, 160], [290, 160], 5) + seg([170, 60], [170, 250], 5, SUN) + sq([170, 160], [170, 60], [290, 160], 18) + same([50, 160], [170, 160]) + same([170, 160], [290, 160]) + dot([170, 160], BLUE), 'The yellow line cuts the line segment in half, at 90°.', 'Die geel lyn sny die lynstuk in die helfte, teen 90°.'],
      [ang(60, 230, 60, 0, 28, SUN) + ang(60, 230, 60, 28, 56, BLUE) + seg([60, 230], [300, 230], 5) + seg([60, 230], at(60, 230, 56, 215), 5) + seg([60, 230], at(60, 230, 28, 255), 5, SUN) + (() => { const q = at(60, 230, 28, 180); return dash(q, [q[0], 230], BLUE) + dash(q, at(60, 230, 56, 180 * Math.cos(28 * RAD)), BLUE) + dot(q); })(), 'The two angles are equal. The point on the bisector is equally far from both arms.', 'Die twee hoeke is gelyk. Die punt op die halveerder is ewe ver van albei bene.'],
      [c(...O, len(U[0], O), 'none', BLUE, 4) + pol(U, WASH) + [0, 1, 2].map(i => { const m = mid(U[i], U[(i + 1) % 3]); return dash(m, O, SUN) + sq(m, U[i], O, 11, SUN); }).join('') + dot(O), 'The circumcentre is equally far from the three corners, so a circle fits through them.', "Die omsentrum is ewe ver van die drie hoekpunte, so 'n sirkel pas deur hulle."],
      [pol(T, WASH) + c(...ic, ir, '#ffcb4533', SUN, 4) + T.map(v => dash(v, ic.map(Math.round), BLUE)).join('') + dot(ic), 'The incentre is equally far from the three sides, so a circle fits inside them.', "Die insentrum is ewe ver van die drie sye, so 'n sirkel pas binne-in."],
      [mini(60, q => bold(q[0], q[1]) + bold(q[1], q[2]) + bold(q[2], q[0])) + mini(170, q => corner(q, 0, BLUE, '', 22) + bold(q[0], q[1]) + bold(q[2], q[0])) + mini(280, q => corner(q, 0, BLUE, '', 22) + corner(q, 1, BLUE, '', 22) + bold(q[0], q[1])), 'Yellow sides and blue angles are what you need: three sides, two sides and the angle between them, or two angles and the side between them.', 'Geel sye en blou hoeke is wat jy nodig het: drie sye, twee sye en die hoek tussen hulle, of twee hoeke en die sy tussen hulle.'],
      [c(170, 150, 100, 'none', CREAM, 4) + pol(D4, WASH, SUN, 5) + seg(D4[0], D4[2], 3, BLUE) + seg(D4[1], D4[3], 3, BLUE) + sq([170, 150], D4[0], D4[3], 16), 'The ends of the two diameters are the corners of the square.', 'Die eindpunte van die twee middellyne is die hoekpunte van die vierkant.']
    ]),
    S([
      [c(170, 146, 98, 'none', CREAM, 3) + P5.map((q, i) => ang(170, 146, 34, 90 + i * 72, 162 + i * 72, i % 2 ? BLUE : SUN) + dash([170, 146], q.map(Math.round))).join('') + pol(P5, 'none') + names(P5, 'ABCDE') + under('360° ÷ 5 = 72°'), 'Five equal angles share the full turn at the centre.', 'Vyf gelyke hoeke deel die volle draai by die middelpunt.'],
      [c(170, 146, 98, 'none', CREAM, 3) + P5.map((q, i) => corner(P5, i, SUN, '108°', 22, 40)).join('') + pol(P5, 'none') + names(P5, 'ABCDE') + under('540° ÷ 5 = 108°'), 'The five interior angles are equal: 108° each.', 'Die vyf binnehoeke is gelyk: elkeen 108°.'],
      [ang(170, 190, 48, 0, 40, BLUE, '40°', 24, 1.95) + ang(170, 190, 48, 40, 180, SUN, '140°', 24, 1.6) + seg([30, 190], [170, 190], 5) + dash([170, 190], [312, 190]) + seg([170, 190], at(170, 190, 40, 150), 5) + under('180° − 140° = 40°'), 'The interior angle and the exterior angle lie on a straight line.', "Die binnehoek en die buitehoek lê op 'n reguit lyn."],
      [pol(P9, WASH) + P9.map((q, i) => dot(q)).join('') + t(170, 156, '9', 40) + under('360° ÷ 40° = 9'), 'Nine corners, nine sides.', 'Nege hoekpunte, nege sye.']
    ])
  ];
}
/* 10.2 Constructing triangles */
{
  const A = [51, 238], B = [289, 238], C = [123, 92], arcA = () => arc(...A, 163.2, 48, 80, BLUE, 4), arcB = () => arc(...B, 221, 128, 154, SUN, 4), base = seg(A, B, 5) + t(170, 266, '7 cm', 21) + t(33, 245, 'A', 20) + t(307, 245, 'B', 20);
  X['m9-1002'] = [S([
    [base, 'Draw the longest side first.', 'Trek eers die langste sy.'],
    [arcA() + dash(A, C, BLUE) + base + t(52, 160, '4,8 cm', 19, BLUE), 'Every point on the blue arc is 4,8 cm from A.', 'Elke punt op die blou boog is 4,8 cm van A.'],
    [arcA() + arcB() + dash(B, C, SUN) + base + dot(C) + t(C[0], 74, 'C', 20) + t(262, 150, '6,5 cm', 19, SUN), 'C is 4,8 cm from A and 6,5 cm from B.', 'C is 4,8 cm van A en 6,5 cm van B.'],
    [arcA() + arcB() + pol([A, C, B], WASH) + base + t(C[0], 74, 'C', 20) + t(56, 160, '4,8 cm', 19, BLUE) + t(248, 150, '6,5 cm', 19, SUN), 'The three sides have the right lengths.', 'Die drie sye het die regte lengtes.']
  ])];
}
/* 10.3 Constructing quadrilaterals */
{
  const A = [36, 226], B = [240, 226], D = [104, 108], C = [308, 108], ab = seg(A, B, 5) + t(138, 253, '6 cm', 20) + t(22, 236, 'A', 20) + t(254, 240, 'B', 20), ad = seg(A, D, 5) + t(38, 160, '4 cm', 20) + t(92, 96, 'D', 20), v = [[26, 140], [170, 80], [314, 140], [170, 200]], O = [170, 140];
  X['m9-1003'] = [S([
    [ang(...A, 40, 0, 60, SUN, '60°', 19, 1.55) + seg(D, at(...A, 60, 172), 3, M.DIM) + ab + ad, 'A, B and D are three corners of the parallelogram.', 'A, B en D is drie hoekpunte van die parallelogram.'],
    [arc(...D, 204, -14, 12, SUN) + arc(...B, 136, 44, 78, BLUE) + ab + ad + dot(C) + t(318, 90, 'C', 20) + t(200, 92, '6 cm', 19, SUN) + t(302, 178, '4 cm', 19, BLUE), 'C is 6 cm from D and 4 cm from B.', 'C is 6 cm van D en 4 cm van B.'],
    [pol([A, B, C, D], WASH) + same(A, B, 1) + same(D, C, 1) + same(A, D, 2) + same(B, C, 2) + names([A, B, C, D], 'ABCD') + t(138, 253, '6 cm', 20) + t(200, 92, '6 cm', 20), 'Opposite sides have the same marks: they are equal.', 'Oorstaande sye het dieselfde merkies: hulle is gelyk.']
  ]), S([
    [pol(v, WASH) + seg(v[0], v[2], 4, BLUE) + seg(v[1], v[3], 4, SUN) + t(120, 162, '24 cm', 20, BLUE) + t(204, 128, '10 cm', 20, SUN) + t(262, 94, '?', 24) + under('? cm', CREAM), 'The two diagonals are known. The side is not.', 'Die twee hoeklyne is bekend. Die sy is nie.'],
    [pol([v[1], v[2], O], LIT, SUN) + pol(v, 'none') + seg(v[0], v[2], 4, BLUE) + seg(v[1], v[3], 4, SUN) + sq(O, v[1], v[2]) + same(v[0], O) + same(O, v[2]) + same(v[1], O, 2) + same(O, v[3], 2), 'One of the four right-angled triangles is lit.', 'Een van die vier reghoekige driehoeke is verlig.'],
    [pol([v[1], v[2], O], LIT, SUN) + pol(v, 'none') + sq(O, v[1], v[2]) + t(138, 131, '5 cm', 20, SUN) + t(220, 161, '12 cm', 19, BLUE) + t(262, 94, '?', 24), 'The two short sides are half of each diagonal.', 'Die twee kort sye is die helfte van elke hoeklyn.'],
    [pol([v[1], v[2], O], LIT, SUN) + pol(v, 'none') + sq(O, v[1], v[2]) + t(138, 131, '5 cm', 20, SUN) + t(220, 161, '12 cm', 19, BLUE) + t(268, 94, '13 cm', 21) + under('5² + 12² = 13²'), 'The side of the rhombus is the hypotenuse.', 'Die sy van die ruit is die skuinssy.']
  ])];
}
/* 11.1 Properties of triangles and quadrilaterals */
{
  const hue = [SUN, BLUE, GREEN, RED], y = 235, A = [45, y], B = [295, y], R4 = [A, B, [267.2, y - 85.6], [215, y - 123.5]];
  const quad = L => R4.map((v, i) => corner(R4, i, hue[i], i < 2 ? L[i] : '', 30, [66, 52][i])).join('') + pol(R4, 'none') + t(306, 142, L[2], 18, GREEN) + t(212, 98, L[3], 18, RED), T = [[40, 226], [300, 226], [192.6, 98]], tri = (L) => corner(T, 0, SUN, L[0], 32, 66) + corner(T, 1, BLUE, L[1], 32, 58) + corner(T, 2, GREEN, L[2], 28, 58) + pol(T, 'none');
  X['m9-21'] = [S([
    [pol([R4[0], R4[1], R4[3]], WASH) + pol([R4[1], R4[2], R4[3]], LIT) + dash(R4[1], R4[3].map(Math.round), SUN) + t(188, 206, '180°', 23) + t(298, 122, '180°', 21, SUN) + under('2 × 180° = 360°'), 'Two triangles, each with 180°.', 'Twee driehoeke, elk met 180°.'],
    [quad(['1', '2', '4', '3']) + under('1 + 2 + 3 + 4 = 10'), 'The numbers show how many parts each angle has.', 'Die getalle wys hoeveel dele elke hoek het.'],
    [quad(['36°', '72°', '144°', '108°']) + under('360° ÷ 10 = 36°'), 'Each part is 36°. The four angles add up to 360°.', 'Elke deel is 36°. Die vier hoeke tel op tot 360°.'],
    [tri(['x', '50°', '2x + 10°']) + under('x + 2x + 10 + 50 = 180'), 'Now a triangle: its three angles add up to 180°.', "Nou 'n driehoek: sy drie hoeke tel op tot 180°."],
    [tri(['40°', '50°', '90°']) + under('3x = 120 → x = 40'), 'With x = 40 the angles are 40°, 90° and 50°. Together that is 180°.', 'Met x = 40 is die hoeke 40°, 90° en 50°. Saam is dit 180°.']
  ])];
}
/* 11.2 Congruent and similar triangles */
{
  const s1 = [[24, 220], [124, 220], [54, 150]], s2 = s1.map(v => [160 + (v[0] - 24) * 1.5, 220 + (v[1] - 220) * 1.5]), two = (a, b, m, n) => pol(s1, WASH) + pol(s2, LIT) + t(64, 138, a, 19) + t(206, 103, b, 21) + t(74, 247, m, 20, SUN) + t(235, 247, n, 20, SUN);
  const A = [50, 72], C = [50, 212], D = [290, 72], B = [290, 212], O = [170, 142], cross = (o = {}) => (o.f ? pol([A, O, C], o.f) + pol([B, O, D], o.f) : pol([A, O, C], 'none') + pol([B, O, D], 'none')) + (o.a ? ang(...O, 34, 149.7, 210.3, SUN) + ang(...O, 34, -30.3, 30.3, SUN) : '') + seg(A, B, 4, o.i === 1 ? SUN : CREAM) + seg(C, D, 4, o.i === 2 ? SUN : CREAM) + (o.s ? seg(A, C, 6, SUN) + seg(B, D, 6, SUN) : '') + same(A, O, 1) + same(O, B, 1) + same(C, O, 2) + same(O, D, 2) + t(33, 74, 'A', 20) + t(33, 224, 'C', 20) + t(307, 74, 'D', 20) + t(307, 224, 'B', 20) + t(170, 118, 'M', 20);
  X['m9-22'] = [S([
    [two('16 cm²', '36 cm²', '10 cm', '?'), 'The two triangles have the same shape. Find the side with the question mark.', 'Die twee driehoeke het dieselfde vorm. Vind die sy met die vraagteken.'],
    [two('16 cm²', '36 cm²', '10 cm', '?') + under('k = 6/4 = 3/2'), 'The bigger area is k² times the smaller one. Take the square root to get k.', 'Die groter oppervlakte is k² keer die kleiner een. Neem die vierkantswortel om k te kry.'],
    [two('16 cm²', '36 cm²', '10 cm', '15 cm') + under('10 × 3/2 = 15'), 'Every side of the bigger triangle is 3/2 times as long.', 'Elke sy van die groter driehoek is 3/2 keer so lank.'],
    [two('', '', '', '') + pol(s1, 'none', SUN, 6) + pol(s2, 'none', SUN, 6) + t(66, 208, '28 cm', 18) + t(222, 200, '42 cm', 22) + under('28 × 3/2 = 42'), 'The perimeter is the length all the way around.', 'Die omtrek is die lengte reg rondom.']
  ]), S([
    [cross() + under('△AMC ≡ △BMD ?', CREAM), 'Sides with the same marks are equal.', 'Sye met dieselfde merkies is gelyk.'],
    [cross({ i: 1 }) + under('AM = BM'), 'The first pair of equal sides.', 'Die eerste paar gelyke sye.'],
    [cross({ i: 2 }) + under('CM = DM'), 'The second pair of equal sides.', 'Die tweede paar gelyke sye.'],
    [cross({ a: 1 }) + under('∠AMC = ∠BMD'), 'The two angles at M are straight across from each other.', 'Die twee hoeke by M is reg oorkant mekaar.'],
    [cross({ a: 1, f: WASH }) + under('△AMC ≡ △BMD'), 'Two sides and the angle between them are equal, so the triangles are congruent.', 'Twee sye en die hoek tussen hulle is gelyk, so die driehoeke is kongruent.'],
    [cross({ f: WASH, s: 1 }) + under('AC = BD'), 'The third sides match too.', 'Die derde sye pas ook by mekaar.']
  ])];
}
/* 11.3 Angles of polygons */
{
  const P8 = ngon(8, 170, 146, 100, 112.5), P10 = ngon(10, 170, 146, 100, 90), E = (a, b) => ang(170, 196, 50, 0, 45, BLUE, a, 26, 1.85) + ang(170, 196, 50, 45, 180, SUN, b, 26, 1.6) + seg([30, 196], [170, 196], 5) + dash([170, 196], [312, 196]) + seg([170, 196], at(170, 196, 45, 150), 5);
  X['m9-1101'] = [S([
    [pol(P8, WASH) + [2, 3, 4, 5, 6].map(i => dash(P8[0].map(Math.round), P8[i].map(Math.round), SUN)).join('') + under('6 × 180° = 1 080°'), 'The octagon is cut into 6 triangles of 180° each.', 'Die agthoek is in 6 driehoeke van 180° elk verdeel.'],
    [P8.map((q, i) => corner(P8, i, SUN, '', 24)).join('') + pol(P8, 'none') + t(170, 156, '8 × 135°', 28) + under('1 080° ÷ 8 = 135°'), 'Eight equal angles share the 1 080°.', 'Agt gelyke hoeke deel die 1 080°.']
  ]), S([
    [arc(170, 146, 96, 200, 520, M.DIM, 4, '10 12') + t(170, 162, 'n = ?', 42) + under('1 440°'), 'The number of sides is what you must find.', 'Die aantal sye is wat jy moet vind.'],
    [pol(P10, WASH) + P10.slice(2, 9).map(q => dash(P10[0].map(Math.round), q.map(Math.round), SUN)).join('') + under('n − 2 = 8 → n = 10'), 'Ten sides, and 8 triangles of 180° inside: 8 × 180° = 1 440°.', 'Tien sye, en 8 driehoeke van 180° binne-in: 8 × 180° = 1 440°.']
  ]), S([
    [E('e', '3e') + under('n = ?', CREAM), 'The interior angle (yellow) is three times the exterior angle (blue).', 'Die binnehoek (geel) is drie keer die buitehoek (blou).'],
    [E('e', '3e') + under('e + 3e = 180°'), 'The two angles lie on a straight line.', "Die twee hoeke lê op 'n reguit lyn."],
    [E('45°', '135°') + under('4e = 180° → e = 45°'), 'Now the drawing shows both sizes.', 'Nou wys die tekening albei groottes.'],
    [pol(P8, WASH) + P8.map(q => dot(q)).join('') + t(170, 160, '8', 40) + under('360° ÷ 45° = 8'), 'Eight corners, eight sides.', 'Agt hoekpunte, agt sye.']
  ])];
}
/* 11.4 The exterior angle of a triangle */
{
  const A = [38, 222], B = [222, 222], C = [138.5, 93.5], D = (x, b, f = SUN) => ang(...A, 34, 0, 52, SUN, '52°', 19, 1.85) + ang(...C, 32, 232, 303, BLUE, '71°', 19, 1.6) + ang(...B, 36, 0, 123, GREEN, x, 21, 1.6) + (b ? ang(...B, 26, 123, 180, f, b, 18, 2.1) : '') + pol([A, B, C], 'none') + dash(B, [318, 222]) + t(22, 236, 'A', 20) + t(222, 248, 'B', 20) + t(138, 80, 'C', 20) + t(318, 248, 'D', 20);
  X['m9-1102'] = [S([
    [D('x') + under('x = ?', CREAM), 'x is the exterior angle at B.', 'x is die buitehoek by B.'],
    [D('123°') + under('x = 52° + 71° = 123°'), 'The exterior angle is the sum of the two angles far away from it.', 'Die buitehoek is die som van die twee hoeke wat ver van hom af is.'],
    [D('123°', '57°', RED) + under('180° − 123° = 57°'), '∠ABC and x lie on a straight line.', "∠ABC en x lê op 'n reguit lyn."]
  ])];
}
/* 11.5 Similar triangles */
{
  const z = 24, T = (x, k) => [[x, 214], [x + 4 * z * k, 214], [x + 1.216 * z * k, 214 - 1.952 * z * k]], D = (x, y, i) => { const a = T(26, 1), b = T(178, 1.45), h = j => i === j ? SUN : CREAM; return pol(a, WASH) + pol(b, LEAF) + side(a[1], a[0], '4', 20, h(0)) + side(a[0], a[2], '2,3', 18, h(1), 20) + side(a[2], a[1], '3,4', 18, h(2), 18) + side(b[1], b[0], '6', 20, h(0)) + side(b[0], b[2], x, 20, h(1), x === 'x' ? 15 : 24) + side(b[2], b[1], y, 20, h(2), 20) + names(a, 'ABC', 14) + names(b, 'DEF', 14); };
  const tri = (x, w, h, a, b, tree) => pol([[x, 224], [x + w, 224], [x + w, 224 - h]], LIT, 'none', 0) + dash([x, 224], [x + w, 224 - h], SUN) + (tree ? seg([x + w, 224], [x + w, 224 - h * .5], 9, '#b9813f') + c(x + w, 224 - h * .72, h * .28, GREEN, INK, 2) : seg([x + w, 224], [x + w, 224 - h], 7)) + t(x + w / 2, 250, a, 19) + t(x + w - (tree ? 52 : 2), 224 - h * (tree ? .32 : 1.2), b, 19), sun = (b) => tri(24, 74, 55.5, '2 m', '1,5 m') + tri(126, 172, 129, '12 m', b, 1) + l(12, 224, 330, 224, 4, CREAM);
  X['m9-1103'] = [S([
    [D('x', 'y', 0) + under('6 ÷ 4 = 1,5'), 'AB and DE are matching sides. Every side becomes 1,5 times as long.', 'AB en DE is ooreenstemmende sye. Elke sy word 1,5 keer so lank.'],
    [D('3,45', 'y', 1) + under('x = 1,5 × 2,3 = 3,45'), 'AC and DF are matching sides.', 'AC en DF is ooreenstemmende sye.'],
    [D('3,45', '5,1', 2) + under('y = 1,5 × 3,4 = 5,1'), 'BC and EF are matching sides.', 'BC en EF is ooreenstemmende sye.']
  ]), S([
    [sun('?'), 'The sun shines at the same angle on both. The pole is drawn bigger than it really is, so that you can see it.', 'Die son skyn teen dieselfde hoek op albei. Die paal is groter geteken as wat dit regtig is, sodat jy dit kan sien.'],
    [sun('9 m') + under('12 × 0,75 = 9'), 'The height is 0,75 of the shadow, for the pole and for the tree.', 'Die hoogte is 0,75 van die skaduwee, vir die paal en vir die boom.']
  ])];
}
/* 12.1 Angles on a line and around a point */
{
  const O = [170, 142], pt = L => [[0, 50, GREEN], [50, 150, SUN], [150, 240, BLUE], [240, 360, RED]].map((a, i) => ang(...O, 40, ...a, L[i], 22, [1.85, 1.6, 2.25, 1.7][i])).join('') + [0, 50, 150, 240].map(a => seg(O, at(...O, a, a % 180 ? 96 : 120), 4)).join('') + dot(O, CREAM), st = (a, b) => ang(170, 206, 56, 0, 80, SUN, a, 25, 1.65) + ang(170, 206, 56, 80, 180, BLUE, b, 25, 1.65) + seg([28, 206], [312, 206], 5) + seg([170, 206], at(170, 206, 80, 145), 5);
  X['m9-23'] = [S([
    [pt(['x', '2x', 'x + 40°', '120°']) + under('x = ?', CREAM), 'Four angles go all the way around one point.', 'Vier hoeke gaan reg rondom een punt.'],
    [pt(['x', '2x', 'x + 40°', '120°']) + under('4x + 160° = 360°'), 'A full turn is 360°.', "'n Volle draai is 360°."],
    [pt(['50°', '100°', '90°', '120°']) + under('4x = 200° → x = 50°'), 'With x = 50° the four angles add up to 360°.', 'Met x = 50° tel die vier hoeke op tot 360°.'],
    [st('4', '5') + under('180° ÷ 9 = 20°'), 'Now two angles on a straight line: 4 parts and 5 parts.', "Nou twee hoeke op 'n reguit lyn: 4 dele en 5 dele."],
    [st('80°', '100°') + under('80° + 100° = 180°'), '4 parts are 80° and 5 parts are 100°.', '4 dele is 80° en 5 dele is 100°.']
  ])];
}
/* 12.3 Find angles and give reasons */
{
  const nm = [['A', 12, 89], ['B', 328, 89], ['C', 12, 183], ['D', 328, 183], ['P', 249, 38], ['E', 218, 105], ['F', 157, 200], ['Q', 92, 236]].map(n => t(n[1], n[2], n[0], 20)).join('');
  const BEP = [0, 0, 57, SUN, '57°'], EFD = [1, 0, 57, SUN, '57°'], CFE = [1, 57, 180, BLUE, '123°'], AEF = [0, 180, 237, SUN, '57°'], G = (F, s) => lines(57, F, { par: 1 }) + nm + under(s), co = (a, b) => lines(80, [[1, 0, 80, SUN, a, 82, 22], [0, 260, 360, BLUE, b, 82, 338]], { par: 1 });
  const A = [88, 72], C = [88, 232], E = [165.8, 162.8], Z = (o = {}) => (o.a ? ang(...E, 36, 130.6, 180, SUN, '50°', 18, 1.7) : '') + (o.b ? ang(...E, 36, 180, 221.6, BLUE, '30°', 18, 1.75) : '') + ang(...A, 34, 310.6, 360, SUN, '50°', 19, 1.7) + ang(...C, 40, 0, 41.6, BLUE, '30°', 19, 1.6) + seg(A, [306, 72], 5) + seg(C, [306, 232], 5) + p('M206 63L215 72L206 81M206 223L215 232L206 241', 'none', CREAM, 4) + (o.f ? dash([40, 162.8], [306, 162.8], GREEN) + t(24, 170, 'F', 20) + t(322, 170, 'G', 20) : '') + seg(A, E, 5) + seg(C, E, 5) + t(70, 79, 'A', 20) + t(322, 79, 'B', 20) + t(70, 240, 'C', 20) + t(322, 240, 'D', 20) + t(182, 184, 'E', 20);
  X['m9-1201'] = [S([
    [G([BEP, [1, 0, 57, SUN, 'x']], 'x = 57°'), 'x and ∠BEP are in the same place at each crossing: corresponding angles.', 'x en ∠BEP is op dieselfde plek by elke kruising: ooreenstemmende hoeke.'],
    [G([BEP, EFD, [1, 57, 180, BLUE, 'y']], 'y = 180° − 57° = 123°'), 'x and y lie on the straight line CD.', 'x en y lê op die reguit lyn CD.'],
    [G([BEP, AEF, CFE], '57° + 123° = 180°'), 'The check: ∠AEF and y are co-interior angles, so together they must be 180°.', 'Die toets: ∠AEF en y is mede-binnehoeke, so saam moet hulle 180° wees.']
  ]), S([
    [co('(2x + 10)°', '(3x − 5)°') + under('x = ?', CREAM), 'The two angles lie between the lines, on the same side.', 'Die twee hoeke lê tussen die lyne, aan dieselfde kant.'],
    [co('(2x + 10)°', '(3x − 5)°') + under('2x + 10 + 3x − 5 = 180'), 'Together the two angles make 180°.', 'Saam maak die twee hoeke 180°.'],
    [co('80°', '100°') + under('80° + 100° = 180°'), 'With x = 35 the angles are 80° and 100°.', 'Met x = 35 is die hoeke 80° en 100°.']
  ]), S([
    [Z() + under('∠AEC = ?', CREAM), 'E lies between the two parallel lines.', 'E lê tussen die twee ewewydige lyne.'],
    [Z({ f: 1 }), 'The new line cuts ∠AEC into two parts.', 'Die nuwe lyn verdeel ∠AEC in twee dele.'],
    [Z({ f: 1, a: 1 }) + under('∠AEF = 50°'), 'The two yellow angles are alternate angles.', 'Die twee geel hoeke is verwisselende hoeke.'],
    [Z({ f: 1, a: 1, b: 1 }) + under('∠CEF = 30°', BLUE), 'The two blue angles are alternate angles.', 'Die twee blou hoeke is verwisselende hoeke.'],
    [Z({ f: 1, a: 1, b: 1 }) + under('50° + 30° = 80°'), 'The two parts together are ∠AEC.', 'Die twee dele saam is ∠AEC.']
  ])];
}
/* 13.1 Pythagoras */
X['m9-25'] = [S([
  [right(6, 8, '6', '8', '10') + under('6² + 8² = 10²'), 'The hypotenuse c lies opposite the right angle.', 'Die skuinssy c lê oorkant die regte hoek.'],
  [right(12, 5, '12', '5', '13') + under('13² − 5² = 12²'), 'Here a short side is asked, so subtract.', "Hier word 'n kort sy gevra, so trek af."],
  [right(7, 11, '7', '11', '13,04') + under('7² + 11² = 170'), '170 is not a perfect square, so the answer is rounded.', "170 is nie 'n volkome vierkant nie, so die antwoord is afgerond."],
  [right(3, 4, '3', '4', '5', { k: 21, x: 46, y: 132 }) + right(5, 12, '5', '12', '13', { k: 10.5, x: 190, y: 132 }) + right(8, 15, '8', '15', '17', { k: 7.6, x: 46, y: 242 }) + right(7, 24, '7', '24', '25', { k: 5.2, x: 196, y: 242 }), 'Four right-angled triangles with whole-number sides.', 'Vier reghoekige driehoeke met heelgetalsye.']
]), S([
  [right(3, 4, '3k', '4k', '20 cm') + under('k = ?', CREAM), '3 : 4 means 3 parts and 4 parts. Call one part k.', '3 : 4 beteken 3 dele en 4 dele. Noem een deel k.'],
  [right(3, 4, '3k', '4k', '20 cm') + under('(3k)² + (4k)² = 20²'), 'Pythagoras for this triangle.', 'Pythagoras vir hierdie driehoek.'],
  [right(3, 4, '3k', '4k', '20 cm') + under('25k² = 400 → k² = 16'), 'Square the 3 and the 4 as well as the k.', 'Kwadreer die 3 en die 4 sowel as die k.'],
  [right(3, 4, '12 cm', '16 cm', '20 cm') + under('k = 4'), 'Check: 12² + 16² = 144 + 256 = 400 = 20².', 'Toets: 12² + 16² = 144 + 256 = 400 = 20².'],
  [right(3, 4, '3k', '4k', '12 cm') + under('25k² = 144 → k = 2,4'), 'The same shape, with a shorter hypotenuse.', "Dieselfde vorm, met 'n korter skuinssy."]
])];
/* 13.2 Using Pythagoras */
{
  const I = [[42, 220], [298, 220], [170, 124]], G = M.axes({ x: [0, 6, 1], y: [0, 7, 1], box: [62, 24, 204, 226], z: 14 }), Q = (a, b, u, f) => rect(100, 66, 150, 150) + seg([100, 216], [250, 66], 5, BLUE) + sq([250, 216], [100, 216], [250, 66]) + t(175, 242, a, 21, SUN) + t(268 + a.length * 4, 148, a, 21, SUN) + t(138, 130, b, 21, BLUE) + under(u, f);
  X['m9-26'] = [S([
    [rect(50, 90, 240, 100) + pol([[50, 90], [50, 190], [290, 190]], LIT, SUN) + sq([50, 190], [50, 90], [290, 190]) + t(26, 148, '5', 21) + t(170, 215, '12', 21) + t(188, 130, '13', 22, SUN) + under('5² + 12² = 13²'), 'The diagonal is the hypotenuse of the yellow triangle.', 'Die diagonaal is die skuinssy van die geel driehoek.'],
    [pol(I, WASH) + pol([I[0], [170, 220], I[2]], LIT, SUN) + sq([170, 220], I[0], I[2]) + same(I[0], I[2]) + same(I[2], I[1]) + t(94, 160, '10', 21) + t(246, 160, '10', 21) + t(106, 245, '8', 21) + t(234, 245, '8', 21) + t(188, 188, '6', 22, SUN) + under('10² − 8² = 6²'), 'The height cuts the base in half: 16 ÷ 2 = 8.', 'Die hoogte halveer die basis: 16 ÷ 2 = 8.'],
    [G.g + shape(G, [[1, 2], [4, 2], [4, 6]], LIT, SUN) + G.dot(1, 2) + G.dot(4, 6) + t(G.X(1) + 2, G.Y(2) + 24, 'A(1 ; 2)', 17) + t(G.X(4) + 4, G.Y(6) - 13, 'B(4 ; 6)', 17) + t(G.X(2.5), G.Y(2) + 19, '3', 18, SUN) + t(G.X(4) + 13, G.Y(4) + 6, '4', 18, SUN) + t(G.X(2.2), G.Y(4.2), '5', 20, SUN), '3 to the right and 4 up: a right-angled triangle.', "3 na regs en 4 op: 'n reghoekige driehoek."]
  ]), S([
    [Q('s', '6√2', 's = ?', CREAM), 'The diagonal is known. The side s is not.', 'Die hoeklyn is bekend. Die sy s is nie.'],
    [Q('s', '6√2', 's² + s² = (6√2)²'), 'Half of the square is a right-angled triangle.', "Die helfte van die vierkant is 'n reghoekige driehoek."],
    [Q('s', '6√2', '2s² = 72'), 'Square the 6 and the √2.', 'Kwadreer die 6 en die √2.'],
    [Q('6', '6√2', 's² = 36 → s = 6'), 'Every side of the square is 6 cm.', 'Elke sy van die vierkant is 6 cm.'],
    [rect(100, 66, 150, 150, LIT, SUN) + t(175, 152, '36 cm²', 30) + t(175, 242, '6', 21) + t(272, 148, '6', 21) + under('6 × 6 = 36'), 's² is the area of the whole square.', 's² is die oppervlakte van die hele vierkant.']
  ])];
}
/* 13.3 Pythagoras in shapes */
{
  const A = [50, 200], B = [290, 200], C = [290, 100], D = [50, 100], rc = (e, u) => pol([A, B, C, D], 'none') + pol([A, B, C], LIT, SUN) + sq(B, A, C) + names([A, B, C, D], 'ABCD') + t(170, 226, '12', 21) + t(310, 158, '5', 21) + t(150, 142, e, 23, BLUE) + under(u), O = [170, 142], v = { P: [170, 225], Q: [232, 142], R: [170, 59], S: [108, 142] }, L = [v.P, v.Q, v.R, v.S];
  const rh = b => (b ? pol([O, v.Q, v.R], LIT, 'none', 0) : '') + pol(L, b ? 'none' : WASH) + seg(v.P, v.R, 4, BLUE) + seg(v.S, v.Q, 4, SUN) + sq(O, v.R, v.Q) + names(L, 'PQRS', 16) + (b ? t(159, 110, '8', 20, BLUE) + t(202, 162, '6', 20, SUN) + t(220, 98, '10', 22) : t(155, 188, '16', 19, BLUE) + t(136, 135, '12', 19, SUN)) + t(182, 160, 'O', 17);
  const obt = [[60, 220], [285, 220], [166.7, 80]], bx = (o = {}) => { const a = [40, 226], b = [226, 226], cc = [292, 182], d = [106, 182], up = q => [q[0], q[1] - 70]; return (o.b ? pol([a, b, cc, d], WASH, 'none', 0) : '') + (o.r ? pol([a, cc, up(cc)], LIT, 'none', 0) : '') + dash(a, d) + dash(d, cc) + dash(d, up(d)) + pol([a, b, up(b), up(a)], 'none', CREAM, 3) + pol([up(a), up(b), up(cc), up(d)], 'none', CREAM, 3) + pol([b, cc, up(cc), up(b)], 'none', CREAM, 3) + (o.d ? seg(a, cc, 4, BLUE) + t(178, 184, o.d, 20, BLUE) : '') + (o.r ? sq(cc, a, up(cc), 12) : '') + seg(a, up(cc), 5, SUN) + t(130, 250, '6', 20) + t(272, 214, '3', 20) + t(308, 152, '2', 20) + (o.t ? t(150, 134, o.t, 21, SUN) : ''); };
  X['m9-1301'] = [S([
    [rc('?', 'AC = ?'), '△ABC is half of the rectangle.', '△ABC is die helfte van die reghoek.'],
    [rc('13', '12² + 5² = 13²'), 'AC is the hypotenuse of △ABC.', 'AC is die skuinssy van △ABC.']
  ]), S([
    [rh(0), 'The diagonals cross in the middle, at 90°.', 'Die hoeklyne kruis in die middel, teen 90°.'],
    [rh(1) + under('8² + 6² = 10²'), 'Half of each diagonal is a short side of the yellow triangle.', "Die helfte van elke hoeklyn is 'n kort sy van die geel driehoek."]
  ]), S([
    [right(9, 12, '9', '12', '15') + under('9² + 12² = 15²'), 'The two sums are equal, so the triangle has a right angle.', "Die twee antwoorde is gelyk, so die driehoek het 'n regte hoek."],
    [corner(obt, 2, RED, '', 24) + pol(obt, WASH) + t(172, 246, '9', 21) + side(obt[0], obt[2], '6', 21) + side(obt[2], obt[1], '7', 21) + under('36 + 49 ≠ 81'), 'The two sums are not equal, so the angle at the top is not 90°.', 'Die twee antwoorde is nie gelyk nie, so die hoek bo is nie 90° nie.']
  ]), S([
    [bx(), 'The yellow rod goes from the front bottom corner to the back top corner.', 'Die geel stok gaan van die voorste onderste hoek na die agterste boonste hoek.'],
    [bx({ b: 1, d: 'd' }) + under('d² = 6² + 3² = 45', BLUE), 'd lies flat on the bottom of the box.', 'd lê plat op die onderkant van die boks.'],
    [bx({ r: 1, d: 'd' }) + under('45 + 2² = 49'), 'The yellow triangle stands up straight inside the box.', 'Die geel driehoek staan regop binne-in die boks.'],
    [bx({ r: 1, d: 'd', t: '7' }) + under('√49 = 7'), 'The rod is longer than any side of the box.', 'Die stok is langer as enige sy van die boks.']
  ])];
}
/* 14.1 Perimeter */
{
  const fl = (y, h, w = 5) => pol([[170 - 104, y], [170 + 104, y]], 'none', SUN, w);
  X['m9-27'] = [S([
    [rect(66, 82, 208, 130, WASH, SUN) + t(170, 238, '8 cm', 21) + t(308, 153, '5 cm', 21) + under('2(8 + 5) = 26'), 'The perimeter goes all the way around.', 'Die omtrek gaan reg rondom.'],
    [c(170, 146, 92, WASH, SUN, 5) + seg([170, 146], [262, 146], 4, BLUE) + dot([170, 146], CREAM) + t(216, 136, '7 cm', 21) + under('2 × π × 7 ≈ 43,98'), 'The circumference is a bit more than 6 times the radius.', 'Die omtrek is bietjie meer as 6 keer die radius.'],
    [p('M50 206A120 120 0 0 1 290 206Z', WASH, SUN, 5) + seg([170, 206], [290, 206], 5, BLUE) + dot([170, 206], CREAM) + t(230, 196, '6 cm', 21) + under('6π + 12 ≈ 30,85'), 'Half a circle, and the straight side of 12 cm.', "'n Halwe sirkel, en die reguit sy van 12 cm."]
  ])];
}
/* 14.2 Area */
{
  const T = [[60, 220], [280, 220], [190, 88]], Z = [[50, 206], [290, 206], [240, 106], [80, 106]], hole = (a, b, o = {}) => rect(60, 58, 220, 176, o.i === 1 ? LIT : WASH, o.i === 1 ? SUN : CREAM) + c(170, 146, 44, o.i === 2 ? SUN : '#173f3a', o.i === 2 ? SUN : CREAM, 4) + seg([170, 146], [214, 146], 4, o.i === 2 ? INK : BLUE) + t(192, 138, '2', 19, o.i === 2 ? INK : CREAM) + t(170, 254, '10', 20) + t(42, 153, '8', 20), ci = (a, u, f) => c(170, 146, 94, LIT, SUN, 5) + seg([170, 146], [264, 146], 4) + dot([170, 146], CREAM) + t(217, 136, a, 22) + t(170, 200, '113,04', 22) + under(u, f);
  X['m9-28'] = [S([
    [pol(T, WASH) + dash([190, 88], [190, 220], SUN) + sq([190, 220], [190, 88], [280, 220]) + t(206, 168, '6', 21, SUN) + t(170, 246, '10', 21) + under('½ × 10 × 6 = 30'), 'The height is at 90° to the base.', 'Die hoogte is teen 90° met die basis.'],
    [pol(Z, WASH) + dash([110, 106], [110, 206], SUN) + sq([110, 206], [110, 106], [290, 206]) + t(126, 164, '5', 21, SUN) + t(160, 96, '8', 21) + t(170, 232, '12', 21) + under('½ × (8 + 12) × 5 = 50'), '8 and 12 are the two parallel sides.', '8 en 12 is die twee ewewydige sye.'],
    [c(170, 146, 94, LIT, SUN, 5) + seg([170, 146], [264, 146], 4) + dot([170, 146], CREAM) + t(217, 136, '9', 22) + under('π × 9² ≈ 254,47'), 'Square the radius first, then multiply by π.', 'Kwadreer eers die radius, en vermenigvuldig dan met π.'],
    [half(210, 146, 66, LIT) + rect(50, 80, 160, 132) + seg([210, 146], [276, 146], 4, SUN) + t(243, 137, 'r', 21, SUN) + t(130, 238, 'l', 22) + t(34, 153, 'w', 21), 'Find each area on its own, then add them.', 'Vind elke oppervlakte op sy eie, en tel hulle dan bymekaar.']
  ]), S([
    [hole(), 'The circle in the middle is a hole.', "Die sirkel in die middel is 'n gat."],
    [hole(0, 0, { i: 1 }) + under('10 × 8 = 80'), 'First the whole rectangle, as if there is no hole.', "Eers die hele reghoek, asof daar nie 'n gat is nie."],
    [hole(0, 0, { i: 2 }) + under('3,14 × 2² = 12,56'), 'Then the circle that is cut out.', 'Dan die sirkel wat uitgesny is.'],
    [hole(0, 0, { i: 1 }) + under('80 − 12,56 = 67,44'), 'The yellow part is what is left.', 'Die geel deel is wat oorbly.'],
    [rect(50, 60, 240, 180, '#c9b697', CREAM) + rect(80, 90, 180, 120, GREEN, CREAM) + t(65, 157, '1', 20, INK) + t(275, 157, '1', 20, INK) + t(170, 82, '1', 20, INK) + t(170, 233, '1', 20, INK), 'A path of 1 m: count it on the left and on the right.', "'n Paadjie van 1 m: tel dit links en regs."]
  ]), S([
    [ci('?', 'r = ?', CREAM), 'The area is known. The radius is not.', 'Die oppervlakte is bekend. Die radius is nie.'],
    [ci('r', '113,04 = 3,14 × r²'), 'The formula for the area of a circle.', "Die formule vir die oppervlakte van 'n sirkel."],
    [ci('r', 'r² = 113,04 ÷ 3,14 = 36'), 'This is r², not r yet.', 'Dit is r², nog nie r nie.'],
    [ci('6', 'r = √36 = 6'), 'Check: 3,14 × 6² = 113,04.', 'Toets: 3,14 × 6² = 113,04.']
  ])];
}
/* 14.3 Composite shapes */
{
  const k = 25, sh = (a, b, e) => half(230, 142, 3 * k, b, e || CREAM) + rect(30, 142 - 3 * k, 200, 6 * k, a, e || CREAM), lab = t(130, 242, '8 m', 20) + t(56, 149, '6 m', 20) + seg([230, 142], [305, 142], 3, CREAM) + t(266, 133, '3 m', 19), lawn = (a, b) => rect(50, 60, 240, 160, a) + rect(70, 80, 200, 120, b), pond = (R1, R2) => c(170, 144, 99, R1, CREAM, 3) + c(170, 144, 66, R2, CREAM, 3) + seg([170, 144], [236, 144], 4, INK) + seg([236, 144], [269, 144], 4, SUN) + t(203, 135, '4', 21, INK) + t(253, 135, '2', 21);
  X['m9-1401'] = [S([
    [sh(WASH, LIT) + lab + under('48 + 14,14 = 62,14'), 'The rectangle and the semicircle, added together.', 'Die reghoek en die halfsirkel, saamgetel.'],
    [sh(WASH, WASH) + `<path d="M230 67H30V217H230A75 75 0 0 0 230 67" fill="none" stroke="${SUN}" stroke-width="7" stroke-linejoin="round"/>` + lab + under('22 + 9,42 = 31,42'), 'The perimeter is the yellow line: three straight sides and half a circle.', "Die omtrek is die geel lyn: drie reguit sye en 'n halwe sirkel."],
    [p('M230 67H30V217H230A75 75 0 0 0 230 67Z', WASH, SUN, 6) + `<path d="M230 70V214" stroke="${RED}" stroke-width="5" stroke-dasharray="10 9"/>` + t(130, 242, '8 m', 20) + t(56, 149, '6 m', 20), 'The red side is inside the shape. Do not count it.', 'Die rooi sy is binne die vorm. Moenie dit tel nie.']
  ]), S([
    [lawn('#c9b697', GREEN) + t(170, 148, '10 m × 6 m', 21, INK) + t(60, 146, '1', 17, INK) + t(280, 146, '1', 17, INK) + t(170, 76, '1', 17, INK) + t(170, 217, '1', 17, INK), 'The path is 1 m wide on every side of the lawn.', 'Die paadjie is 1 m breed aan elke kant van die grasperk.'],
    [lawn(SUN, GREEN) + t(170, 146, '60', 26, INK) + t(170, 246, '12 m × 8 m', 20) + under('96 − 60 = 36'), 'The big rectangle minus the lawn is the yellow path.', 'Die groot reghoek minus die grasperk is die geel paadjie.']
  ]), S([
    [pond('#c9b697', BLUE), 'The pond is blue. The path goes all the way around it.', 'Die dam is blou. Die paadjie gaan reg rondom.'],
    [pond(SUN, SUN) + under('3,14 × 6² = 113,04'), 'The big circle: the pond and the path together.', 'Die groot sirkel: die dam en die paadjie saam.'],
    [pond('#c9b69766', BLUE) + under('3,14 × 4² = 50,24', BLUE), 'The small circle: only the pond.', 'Die klein sirkel: net die dam.'],
    [pond(SUN, '#3aa0e855') + under('113,04 − 50,24 = 62,8'), 'The yellow ring is the path.', 'Die geel ring is die paadjie.'],
    [pond(SUN, '#3aa0e855') + under('6² − 4² = 20, 2² = 4', RED), 'The path is a ring, not a circle with a radius of 2 m.', "Die paadjie is 'n ring, nie 'n sirkel met 'n radius van 2 m nie."]
  ])];
}
/* 14.4 When lengths change */
{
  const R0 = (x, w, h, a, b, f, e) => rect(x, 150 - h / 2, w, h, f, e) + t(x + w / 2, 150 + h / 2 + 24, a, 18) + t(x + w / 2, 157, b, 18);
  X['m9-1402'] = [S([
    [c(56, 146, 32, LIT, SUN, 4) + seg([56, 146], [88, 146], 3) + t(56, 204, 'r', 21) + c(222, 146, 96, WASH, BLUE, 4) + seg([222, 146], [318, 146], 3) + t(270, 137, '3r', 21) + under('3² = 9'), 'Three times the radius: 9 small circles together have the same area.', 'Drie keer die radius: 9 klein sirkels het saam dieselfde oppervlakte.'],
    [rect(94, 62, 152, 152, LIT, SUN) + t(170, 146, '1 m²', 30) + t(170, 238, '100 cm', 20) + t(290, 146, '100 cm', 20) + under('100 × 100 = 10 000'), '1 m² is 100 rows of 100 square centimetres.', '1 m² is 100 rye van 100 vierkante sentimeter.']
  ]), S([
    [R0(24, 112, 110, '+ 50%', '− 20%', WASH) + arrow(144, 150, 172, 150) + t(246, 164, '?', 44), 'The length and the width each change in their own way.', 'Die lengte en die breedte verander elk op sy eie manier.'],
    [R0(20, 104, 110, '1', '1', WASH) + arrow(130, 150, 156, 150) + R0(166, 156, 88, '1,5', '0,8', LIT, SUN), 'One and a half times as long, and 0,8 as wide.', "Een en 'n half keer so lank, en 0,8 so breed."],
    [R0(20, 104, 110, '1', '', WASH) + arrow(130, 150, 156, 150) + R0(166, 156, 88, '1,5', '0,8', LIT, SUN) + under('1,5 × 0,8 = 1,2'), '1,2 is the whole area and 20% more.', '1,2 is die hele oppervlakte en nog 20%.'],
    [R0(20, 104, 110, '1', '', WASH) + arrow(130, 150, 156, 150) + R0(166, 156, 66, '1,5', '0,6', LIT, SUN) + under('1,5 × 0,6 = 0,9'), '0,9 is less than the whole area: 10% smaller.', '0,9 is minder as die hele oppervlakte: 10% kleiner.']
  ])];
}
/* Solids with their sizes. */
const can = (r, h, x = 150, a = 72, H = 140, y = 220) => drum(x, y, a, H) + seg([x, y - H], [x + a, y - H], 4, INK) + (r ? t(x, y - H - a * .3 - 10, r, 21) : '') + (h ? seg([x + a + 14, y], [x + a + 14, y - H], 3, SUN) + M.tx(x + a + 23, y - H / 2 + 7, h, 21, SUN) : '');
/* 15.1 Surface area */
{
  const net = i => c(170, 78, 30, i === 2 ? WASH : SUN, INK, 2) + c(170, 222, 30, i === 2 ? WASH : SUN, INK, 2) + rect(66, 110, 208, 80, i === 1 ? WASH : BLUE, INK);
  X['m9-29'] = [S([
    [can('4 cm', '10 cm', 150, 58, 145), 'The radius goes from the middle to the edge of the circle.', 'Die radius gaan van die middel na die rand van die sirkel.'],
    [net() + t(170, 85, '16π', 18, INK) + t(170, 229, '16π', 18, INK) + t(170, 158, '80π', 24, INK) + under('32π + 80π = 112π'), 'Unrolled: two circles and one rectangle.', 'Oopgevou: twee sirkels en een reghoek.']
  ]), S([
    [can('3 cm', 'h = ?', 140, 52, 139) + under('207,24', CREAM), 'The surface area is known. The height is not.', 'Die buite-oppervlakte is bekend. Die hoogte is nie.'],
    [net(1) + under('2 × 3,14 × 3² = 56,52'), 'The two circles, lit.', 'Die twee sirkels, verlig.'],
    [net(2) + t(170, 158, '18,84h', 24, INK) + under('2 × 3,14 × 3 × h', BLUE), 'The curved part unrolls into a rectangle with height h.', "Die geboë deel vou oop in 'n reghoek met hoogte h."],
    [net() + t(170, 158, '150,72', 24, INK) + under('18,84h = 150,72'), 'Take the two circles away from the whole surface.', 'Trek die twee sirkels van die hele oppervlak af.'],
    [can('3 cm', '8 cm', 140, 52, 139) + under('150,72 ÷ 18,84 = 8'), 'Now the height is known too.', 'Nou is die hoogte ook bekend.']
  ])];
}
/* 15.2 Volume */
{
  const cn = (r, h) => cone(150, 218, 84, 150) + dash([150, 218], [150, 68]) + seg([150, 218], [234, 218], 4, INK) + t(196, 212, r, 20, INK) + t(134, 176, h, 20, INK), bl = r => ball(170, 142, 92) + seg([170, 142], [262, 142], 4, INK) + t(218, 134, r, 22, INK), pris = box(76, 226, 130, 78, 78);
  const one = (g, en, af) => S([[g, en, af]]);
  X['m9-30'] = [S([
    [can('5', '12', 150, 60, 144) + under('300π ≈ 942,48'), 'The area of the circle times the height.', 'Die oppervlakte van die sirkel keer die hoogte.'],
    [cn('6', '8') + under('96π ≈ 301,59'), 'A cone holds a third of the cylinder around it.', "'n Keël hou 'n derde van die silinder om hom."],
    [bl('3') + under('36π ≈ 113,10'), 'A sphere needs only its radius.', "'n Sfeer het net sy radius nodig."]
  ]), S([
    [can('r = ?', '10', 150, 56, 140) + under('502,4', CREAM), 'The volume and the height are known. The radius is not.', 'Die volume en die hoogte is bekend. Die radius is nie.'],
    [can('r', '10', 150, 56, 140) + under('502,4 = 31,4 × r²'), 'Put in the numbers and multiply 3,14 by 10.', 'Sit die getalle in en vermenigvuldig 3,14 met 10.'],
    [can('4', '10', 150, 56, 140) + under('r² = 16 → r = 4'), 'Check: 3,14 × 4² × 10 = 502,4.', 'Toets: 3,14 × 4² × 10 = 502,4.'],
    [box(90, 226, 110, 132, 66) + t(145, 250, '5', 20) + t(228, 224, '3', 20) + t(72, 166, '6', 21, SUN) + under('90 ÷ 15 = 6'), 'A prism: the volume divided by the area of the base.', "'n Prisma: die volume gedeel deur die oppervlakte van die basis."]
  ]),
  one(box(94, 222, 118, 118, 118) + t(153, 247, '4', 21) + t(80, 170, '4', 21) + t(258, 212, '4', 21), 'A cube: every edge is 4 cm.', "'n Kubus: elke rand is 4 cm."),
  one(box(62, 214, 176, 66, 110) + t(150, 239, '8', 21) + t(48, 188, '3', 21) + t(284, 206, '5', 21), 'A box of 8 cm by 5 cm by 3 cm.', "'n Boks van 8 cm by 5 cm by 3 cm."),
  one(prism([[62, 218], [150, 218], [62, 152]], 128, -72, 'sun') + sq([62, 218], [150, 218], [62, 152], 13, INK) + t(106, 242, '4', 21) + t(48, 192, '3', 21) + t(122, 180, '5', 20, INK) + t(232, 206, '10', 21), 'The front is a 3-4-5 triangle. The prism is 10 cm long.', "Die voorkant is 'n 3-4-5-driehoek. Die prisma is 10 cm lank."),
  one(can('4', '10', 70, 40, 100, 210) + can('5', '12', 218, 50, 120, 210), 'Two cylinders, each with its own radius and height.', 'Twee silinders, elk met sy eie radius en hoogte.'),
  one(cn('6', '8'), 'The height goes straight up from the middle of the circle.', 'Die hoogte gaan reguit op vanaf die middel van die sirkel.'),
  one(bl('3 cm'), 'The radius goes from the centre to the outside.', 'Die radius gaan van die middelpunt na die buitekant.')];
}
/* 15.3 Volume and capacity */
{
  const tank = box(66, 222, 162, 108, 81) + t(147, 247, '60', 20) + t(268, 218, '30', 20) + t(48, 174, '40', 20), pour = (i) => { const w = 128, d = 80, h = 118, k = i === 3 ? 80 : 30; return drum(62, 216, 46, 58, i > 1 ? 'cream' : 'blue') + t(62, 140, '4', 18) + t(124, 194, '5', 18) + (i > 1 ? arrow(128, 118, 158, 118) : '') + (i > 1 ? box(170, 226, 100, 78.5, 62) : '') + pol([[170, 226], [270, 226], [270, 118], [170, 118]], 'none', CREAM, 3) + pol([[170, 118], [270, 118], [301, 92], [201, 92]], 'none', CREAM, 3) + pol([[270, 226], [301, 200], [301, 92], [270, 118]], 'none', CREAM, 3) + t(220, 249, '8', 18) + t(296, 230, '5', 18) + (i > 1 ? t(220, 194, i > 2 ? '6,28' : '?', 22, INK) : ''); };
  X['m9-1501'] = [S([
    [tank + under('60 × 30 × 40 = 72 000'), 'Length times breadth times height, in centimetres.', 'Lengte keer breedte keer hoogte, in sentimeter.'],
    [tank + t(147, 178, '72 ℓ', 34, INK) + under('72 000 ÷ 1 000 = 72'), '1 cm³ holds 1 ml, and 1 000 ml is a litre.', "1 cm³ hou 1 ml, en 1 000 ml is 'n liter."]
  ]), S([
    [can('0,5 m', '1,2 m', 140, 60, 144) + under('π × 0,25 × 1,2 = 0,942'), 'Square the radius: 0,5² = 0,25.', 'Kwadreer die radius: 0,5² = 0,25.'],
    [can('0,5 m', '1,2 m', 140, 60, 144) + t(140, 176, '942 ℓ', 28, INK) + under('0,942 × 1 000 = 942'), 'One cubic metre holds 1 000 litres.', 'Een kubieke meter hou 1 000 liter.']
  ]), S([
    [pour(0), 'The cylinder is full. The box is empty.', 'Die silinder is vol. Die boks is leeg.'],
    [pour(1) + under('3,14 × 4² × 5 = 251,2'), 'This is all the water there is.', 'Dit is al die water wat daar is.'],
    [pour(2) + under('40 × ? = 251,2'), 'The same water, now in the box.', 'Dieselfde water, nou in die boks.'],
    [pour(3) + under('251,2 ÷ 40 = 6,28'), 'The box is wider, but the water is still 251,2 cm³.', 'Die boks is wyer, maar die water is steeds 251,2 cm³.']
  ])];
  const pair = drum(66, 214, 40, 112, 'sun') + drum(224, 214, 80, 112) + t(66, 78, 'r', 21) + t(224, 66, '2r', 21) + seg([66, 102], [106, 102], 3, INK) + seg([224, 102], [304, 102], 3, INK);
  X['m9-1502'] = [S([
    [pair, 'The height is the same. Only the radius is doubled.', 'Die hoogte is dieselfde. Net die radius is verdubbel.'],
    [pair + t(66, 172, '1', 26, INK) + t(224, 182, '4', 34, INK) + under('(2r)² = 4r²'), 'The circle at the bottom is 4 times as big, so the volume is too.', 'Die sirkel onder is 4 keer so groot, so die volume ook.']
  ])];
}
/* 16.1 to 16.4 Transformations */
{
  const P = () => plane(6), q = (A, x, y, n, f = RED, dx = 0, dy = -13) => A.dot(x, y, f) + t(A.X(x) + dx, A.Y(y) + dy, n, 17), go = (A, a, b, f) => { const u = [A.X(a[0]), A.Y(a[1])], v = [A.X(b[0]), A.Y(b[1])], d = Math.hypot(v[0] - u[0], v[1] - u[1]), k = 9 / d; return arrow(u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k, v[0] - (v[0] - u[0]) * k, v[1] - (v[1] - u[1]) * k, 4, f); };
  const move = f => { const A = P(); return A.g + f(A); }, tri = (z, x, n) => { const s = Math.sqrt(1) * z; return pol([[x, 216], [x + s, 216], [x + s * .3, 216 - s * .8]], n ? LIT : WASH, n ? SUN : CREAM); };
  X['m9-31'] = [S([
    [move(A => go(A, [2, 4], [5, 4], SUN) + go(A, [5, 4], [5, -4], BLUE) + q(A, 2, 4, 'P') + q(A, 5, 4, "P'") + q(A, 5, -4, "P''", RED, 0, 24)), 'First the yellow move to the right, then the blue reflection.', 'Eers die geel skuif na regs, dan die blou spieëling.'],
    [move(A => q(A, 5, 4, "P'", M.DIM) + q(A, 2, 4, 'P', M.DIM) + q(A, 5, -4, "P''", SUN, 0, 24)), 'Start at the final image. The reflection came last, so it goes back first.', 'Begin by die finale beeld. Die spieëling was laaste, so dit gaan eerste terug.'],
    [move(A => go(A, [5, -4], [5, 4], BLUE) + q(A, 2, 4, 'P', M.DIM) + q(A, 5, -4, "P''", RED, 0, 24) + q(A, 5, 4, "P'", SUN)), 'The same mirror, the x-axis, takes the point back up.', 'Dieselfde spieël, die x-as, vat die punt weer op.'],
    [move(A => go(A, [5, 4], [2, 4], SUN) + q(A, 5, -4, "P''", M.DIM, 0, 24) + q(A, 5, 4, "P'") + q(A, 2, 4, 'P', SUN)), '3 to the left, and the point is back at P.', '3 na links, en die punt is terug by P.']
  ])];
  const sc = (a, b, u, w = 50, k = 3) => { const r0 = w * .55; return rect(30, 214 - r0, w, r0, WASH) + rect(140, 214 - r0 * k, w * k, r0 * k, LIT, SUN) + t(30 + w / 2, 240, a, 19) + t(140 + w * k / 2, 202 - r0 * k, b, 24) + arrow(90, 190, 130, 190) + under(u, u === 'k = ?' ? CREAM : SUN); };
  X['m9-32'] = [S([
    [sc('5 cm²', '45 cm²', 'k = ?'), 'The image is bigger, but how much longer is each side?', 'Die beeld is groter, maar hoeveel langer is elke sy?'],
    [sc('5 cm²', '45 cm²', 'k² = 45 ÷ 5 = 9') + [1, 2].map(i => dash([140 + 50 * i, 131.5], [140 + 50 * i, 214], SUN) + dash([140, 131.5 + 27.5 * i], [290, 131.5 + 27.5 * i], SUN)).join(''), 'The small shape fits 9 times into the image.', 'Die klein vorm pas 9 keer in die beeld.'],
    [sc('5 cm²', '45 cm²', 'k = √9 = 3') + [1, 2].map(i => dash([140 + 50 * i, 131.5], [140 + 50 * i, 214], SUN)).join(''), 'Each side of the image is 3 times as long.', 'Elke sy van die beeld is 3 keer so lank.'],
    [sc('?', '100 cm²', '100 ÷ 5² = 4', 34, 5), 'Going back to the original, divide by k².', 'Terug na die oorspronklike: deel deur k².']
  ])];
  const ax = () => M.axes({ x: [0, 6, 1], y: [0, 6, 1], box: [54, 24, 232, 232], z: 14 }), tr = i => { const A = ax(), a = [[1, 3], [2, 5], [3, 3]], b = a.map(v => [v[1], v[0]]); return A.g + `<path d="M${A.X(0)} ${A.Y(0)}L${A.X(6)} ${A.Y(6)}" stroke="${CREAM}" stroke-width="3" stroke-dasharray="7 7"/>` + shape(A, a, WASH, BLUE) + shape(A, b, LIT, SUN) + t(A.X(4.4), A.Y(5.4), 'y = x', 17) + t(A.X(1) - 12, A.Y(3) - 6, 'A', 18) + t(A.X(2), A.Y(5) - 9, 'B', 18) + t(A.X(3) + (i ? 54 : 27), A.Y(3) + 2, i ? "C = C'" : 'C', 18) + t(A.X(3) - 14, A.Y(1) + 6, "A'", 18) + t(A.X(5) + 14, A.Y(2) + 6, "B'", 18) + (i ? A.dot(3, 3) : ''); };
  X['m9-1601'] = [S([
    [tr(0), 'The line y = x is the mirror. The x and the y of each corner change places.', 'Die lyn y = x is die spieël. Die x en die y van elke hoekpunt ruil plekke.'],
    [tr(1), 'C is on the mirror, so it stays where it is.', 'C is op die spieël, so dit bly waar dit is.']
  ]), S([
    [move(A => `<path d="M${A.X(0)} 15V285" stroke="${SUN}" stroke-width="5"/>` + go(A, [4, -2], [-4, -2], BLUE) + q(A, 4, -2, 'P', RED, 0, 24) + q(A, -4, -2, "P'", RED, 0, 24)), 'The y-axis is the mirror: both points are 4 away from it.', 'Die y-as is die spieël: albei punte is 4 daarvandaan.'],
    [move(A => { const O = [A.X(0), A.Y(0)], d = Math.sqrt(29) * 22.5, a = Math.atan2(5, 2) / RAD; return seg(O, [A.X(2), A.Y(5)], 3, BLUE) + seg(O, [A.X(-5), A.Y(2)], 3, BLUE) + arc(...O, 46, a, a + 90, SUN, 4) + sq(O, [A.X(2), A.Y(5)], [A.X(-5), A.Y(2)], 17, SUN) + q(A, 2, 5, 'Q', RED, 14, 0) + q(A, -5, 2, "Q'"); }), 'A quarter turn to the left around the origin.', "'n Kwartdraai na links om die oorsprong."]
  ])];
  const en = i => { const A = M.axes({ x: [0, 7, 1], y: [0, 7, 1], box: [54, 20, 236, 236], z: 14 }), a = [[1, 1], [3, 1], [1, 3]], b = a.map(v => [v[0] * 2, v[1] * 2]); return A.g + (i ? '' : b.map(v => dash([A.X(0), A.Y(0)].map(Math.round), [A.X(v[0]), A.Y(v[1])].map(Math.round), M.DIM)).join('')) + shape(A, b, LIT, SUN) + shape(A, a, WASH, BLUE) + (i ? t(A.X(1.6), A.Y(1.4), '2', 20) + t(A.X(3.5), A.Y(3.2), '8', 30) : t(A.X(1) - 12, A.Y(1) + 5, 'P', 17) + t(A.X(3) + 12, A.Y(1) + 6, 'Q', 17) + t(A.X(1) - 12, A.Y(3), 'R', 17) + t(A.X(2.55), A.Y(2.25), "P'", 17) + t(A.X(6) + 13, A.Y(2) + 5, "Q'", 17) + t(A.X(2) - 2, A.Y(6) - 9, "R'", 17)); };
  X['m9-1602'] = [S([
    [en(0), 'Every corner moves twice as far from the origin.', 'Elke hoekpunt skuif twee keer so ver van die oorsprong af.'],
    [en(1), 'The sides are 2 times as long. The area is 4 times as big.', 'Die sye is 2 keer so lank. Die oppervlakte is 4 keer so groot.']
  ])];
}
/* 17.1 Euler's formula */
{
  const a = [[84, 224], [204, 224], [204, 104], [84, 104]], b = a.map(v => [v[0] + 58, v[1] - 48]), cube = (f, e, v) => (f ? pol(b, '#3aa0e833', 'none', 0) + pol(a, '#ffcb4566', 'none', 0) + pol([a[1], b[1], b[2], a[2]], '#e2563f88', 'none', 0) + pol([a[3], a[2], b[2], b[3]], '#4fb06a88', 'none', 0) : '') + dash(b[3], b[0], e ? SUN : CREAM) + dash(b[0], b[1], e ? SUN : CREAM) + dash(b[0], a[0], e ? SUN : CREAM) + [[a[0], a[1]], [a[1], a[2]], [a[2], a[3]], [a[3], a[0]], [b[1], b[2]], [b[2], b[3]], [a[1], b[1]], [a[2], b[2]], [a[3], b[3]]].map(q => seg(...q, e ? 6 : 4, e ? SUN : CREAM)).join('') + (v ? a.concat(b).map(q => dot(q, SUN, 9)).join('') : '');
  X['m9-33'] = [S([
    [cube(1) + under('6'), 'Six flat faces. You see three of them; three are behind.', 'Ses plat vlakke. Jy sien drie van hulle; drie is agter.'],
    [cube(0, 0, 1) + under('8'), 'Four corners in front and four at the back.', 'Vier hoeke voor en vier agter.'],
    [cube(0, 1) + under('12'), 'Four edges in front, four at the back and four between them.', 'Vier rande voor, vier agter en vier tussen hulle.'],
    [cube(1, 1, 1) + under('6 + 8 − 12 = 2'), 'Faces plus corners minus edges is 2.', 'Vlakke plus hoeke minus rande is 2.']
  ])];
}
})();
