/* The Magic Lab — the board beside a worked example in the Grade 8 maths rooms. MLRooms.examples['m8-<topic>'] has one entry for each worked example of the lesson, in order.
   An entry gives [drawing, English, Afrikaans] for the step that is open (0 is the first one). The helpers are in maths-kit.js. */
(function () {
'use strict';
const K = MLRooms.kit, M = K.maths, { c, p, CREAM, SUN, BLUE, GREEN, RED, INK } = K, { r, rr } = K.code, X = MLRooms.examples = MLRooms.examples || {};
const { ang, at, pol, sq, same, arc, arrow, cone, prism, box, plane, label } = M, { t, RAD, lines, under, WASH, LIT, S, seg, dash, dot, names, corner, rect, right, letter, letters } = K.ex;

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

/* ── The other geometry and measurement lessons ── */
const tri = (q, f = WASH, s = CREAM) => pol(q, f, s), line = (a, b, f = SUN, w = 6) => seg(a, b, w, f), dots = q => q.map(v => dot(v)).join('');
/* A triangle on a level base, from the angles at its left and right ends. */
const base = (a, b, x = 60, w = 220, y = 214) => { const h = w / (1 / Math.tan(a * RAD) + 1 / Math.tan(b * RAD)); return [[x, y], [x + w, y], [x + h / Math.tan(a * RAD), y - h]]; };
/* Two angles next to each other: from 0 to a, and from a to b. */
const pair = (a, b, A, B, o = {}) => { const O = [o.x || 90, 226], ray = d => seg(O, at(...O, d, o.r || 170), 5); return (A ? ang(...O, 58, 0, a, SUN) : '') + (B ? ang(...O, 58, a, b, BLUE) : '') + ray(0) + ray(a) + ray(b) + (A ? (q => t(q[0], q[1] + 7, A, 21, SUN))(at(...O, a / 2, o.fa || 98)) : '') + (B ? (q => t(q[0], q[1] + 7, B, 21, BLUE))(at(...O, (a + b) / 2, o.fb || 98)) : '') + (b === 90 ? sq(O, at(...O, 0, 9), at(...O, 90, 9), 18, CREAM) : ''); };
/* 8.1 Notation */
{
  const Q = [60, 214], P = at(...Q, 35, 220), R = [290, 214], T = [P, Q, R], D = (o = '') => tri(T) + o + names(T, 'PQR');
  X['m8-801'] = [S([
    [D(corner(T, 1, SUN, '', 50) + tri(T, 'none')) + under('∠PQR = Q̂'), 'The letter in the middle, Q, is where the angle is.', 'Die letter in die middel, Q, is waar die hoek is.'],
    [D(line(Q, R)) + t(175, 246, 'p', 24, SUN) + under('QR = p'), 'The yellow side is opposite P, so it gets the small letter p.', 'Die geel sy is teenoor P, so dit kry die klein letter p.'],
    [pair(35, 90, '35°', '55°') + under('35° + 55° = 90°'), 'Two complementary angles fill a right angle.', "Twee komplementêre hoeke vul 'n regte hoek."],
    [pair(35, 180, '35°', '145°', { x: 170, r: 135 }) + under('35° + 145° = 180°'), 'Two supplementary angles fill a straight line.', "Twee supplementêre hoeke vul 'n reguit lyn."]
  ]), S([
    [pair(75, 90, '?', '?', { fb: 150 }), 'Two complementary angles. The yellow one is 5 times the blue one.', 'Twee komplementêre hoeke. Die geel een is 5 keer die blou een.'],
    [pair(75, 90, 'x', '90° − x', { fb: 192 }), 'What is left of the right angle is 90° − x.', 'Wat van die regte hoek oorbly, is 90° − x.'],
    [pair(75, 90, 'x', '90° − x', { fb: 192 }) + under('x = 5(90° − x)'), 'Yellow is 5 times blue.', 'Geel is 5 keer blou.'],
    [pair(75, 90, '75°', '90° − x', { fb: 192 }) + under('6x = 450° → x = 75°'), 'Now the yellow angle is known.', 'Nou is die geel hoek bekend.'],
    [pair(75, 90, '75°', '15°', { fb: 150 }) + under('5 × 15° = 75°'), 'Together they are 90°, and yellow is 5 times blue.', 'Saam is hulle 90°, en geel is 5 keer blou.']
  ])];
}
/* 8.2 Perpendicular lines */
{
  const A = [80, 150], B = [260, 150], P = [170, 70.6], Q = [170, 229.4], M = [170, 150], AB = seg(A, B, 5) + dots([A, B]) + t(62, 157, 'A', 20) + t(278, 157, 'B', 20);
  const a1 = f => arc(...A, 120, 24, 58, f) + arc(...A, 120, -58, -24, f), b1 = f => arc(...B, 120, 122, 156, f) + arc(...B, 120, 204, 238, f), PQ = dots([P, Q]) + t(206, 76, 'P', 20) + t(206, 238, 'Q', 20);
  const L = [[30, 196], [310, 196]], p1 = [170, 56], a = [73.5, 196], b = [266.5, 196], q1 = [170, 267.5], lp = seg(...L, 5) + t(318, 188, 'l', 21) + dot(p1) + t(192, 54, 'P', 20), cut = arc(...p1, 170, 222, 318, BLUE), ab = dots([a, b]) + t(66, 222, 'A', 20) + t(276, 222, 'B', 20), low = arc(...a, 120, -52, -20, SUN) + arc(...b, 120, 200, 232, SUN);
  X['m8-802'] = [S([
    [AB + arc(...A, 120, -12, 12, SUN) + dash(A, [200, 150], SUN) + t(170, 200, '> ½ AB', 23, SUN), 'The compass reaches past the middle of AB.', 'Die passer reik verby die middel van AB.'],
    [AB + a1(SUN), 'Two arcs from A: one above the line, one below it.', 'Twee boë van A af: een bo die lyn, een onder dit.'],
    [AB + a1(BLUE) + b1(SUN) + PQ, 'The arcs from B cross the first ones at P and Q.', 'Die boë van B af sny die eerstes by P en Q.'],
    [AB + a1(BLUE) + b1(BLUE) + line([170, 40], [170, 262]) + PQ, 'The yellow line goes through both crossings.', 'Die geel lyn gaan deur albei snypunte.'],
    [AB + line([170, 40], [170, 246]) + sq(M, P, B, 17) + same(A, M) + same(M, B) + dot(M) + t(152, 176, 'M', 20) + PQ + under('AM = MB'), 'M is the middle, and the angle there is 90°.', 'M is die middel, en die hoek daar is 90°.']
  ]), S([
    [lp, 'The point P is not on the line.', 'Die punt P is nie op die lyn nie.'],
    [lp + cut + ab, 'One arc from P cuts the line twice: at A and at B.', 'Een boog van P af sny die lyn twee keer: by A en by B.'],
    [lp + cut + ab + low + dash([170, 40], [170, 284], SUN), 'Arcs from A and B cross below the line. P and that crossing lie on one line.', 'Boë van A en B af sny onder die lyn. P en daardie snypunt lê op een lyn.'],
    [lp + ab + line(p1, [170, 196]) + sq([170, 196], p1, b, 17) + same(a, [170, 196]) + same([170, 196], b), 'The yellow line makes 90° with l.', 'Die geel lyn maak 90° met l.']
  ]), S([
    [right(3, 4, '', '', '') + line([70, 72], [270, 222], SUN, 8), 'The yellow side is opposite the right angle, so it is the longest side.', 'Die geel sy is oorkant die regte hoek, so dit is die langste sy.'],
    [pol([[150, 112], [150, 190], [72, 190], [72, 112]], WASH, BLUE, 3) + pol([[150, 190], [254, 190], [254, 294], [150, 294]], WASH, BLUE, 3) + pol([[150, 112], [254, 190], [332, 86], [228, 8]], LIT, SUN, 3) + tri([[150, 112], [150, 190], [254, 190]], '#0003') + sq([150, 190], [150, 112], [254, 190], 13), 'The square on the longest side is as big as the two blue squares together.', 'Die vierkant op die langste sy is so groot soos die twee blou vierkante saam.'],
    [right(3, 4, '3', '4', '5') + under('9 + 16 = 25'), '25 is the square of the longest side, so take the root.', '25 is die kwadraat van die langste sy, so trek die wortel.'],
    [right(8, 15, '8', '15', '17') + under('289 − 64 = 225'), 'The longest side is known, so subtract.', 'Die langste sy is bekend, so trek af.']
  ])];
}
/* 8.3 Angles */
{
  const A = [80, 220], P = [210, 220], Q = at(...A, 60, 130), AB = seg(A, [310, 220], 5) + dot(A) + t(64, 240, 'A', 20) + t(306, 246, 'B', 20), pp = dot(P) + t(230, 246, 'P', 20);
  const V = [56, 226], e = 56, p1 = [166, 226], q1 = at(...V, e, 110), r1 = at(...V, e / 2, 171), arms = seg(V, [310, 226], 5) + seg(V, at(...V, e, 232), 5) + dot(V) + t(38, 240, 'A', 20) + t(306, 252, 'B', 20) + t(204, 34, 'C', 20), pq = dots([p1, q1]) + t(188, 252, 'P', 20) + t(q1[0] - 24, q1[1] - 6, 'Q', 20);
  X['m8-803'] = [S([
    [AB + arc(...A, 130, -6, 80, SUN) + pp, 'The arc from A cuts the line at P.', 'Die boog van A af sny die lyn by P.'],
    [AB + arc(...A, 130, -6, 80, BLUE) + arc(...P, 130, 104, 138, SUN) + pp + dot(Q) + t(Q[0] - 4, Q[1] - 18, 'Q', 20), 'The same opening from P gives Q. A, P and Q are equally far apart.', 'Dieselfde opening van P af gee Q. A, P en Q is ewe ver van mekaar.'],
    [ang(...A, 46, 0, 60, SUN, '60°', 22, 1.7) + AB + line(A, at(...A, 60, 210)) + pp + dot(Q) + t(Q[0] - 20, Q[1] + 2, 'Q', 20) + under('∠QAB = 60°'), 'The three points make an equilateral triangle, so the angle is 60°.', "Die drie punte maak 'n gelyksydige driehoek, so die hoek is 60°."]
  ]), S([
    [arms + arc(...V, 110, -6, 64, SUN) + pq, 'P and Q are equally far from A.', 'P en Q is ewe ver van A af.'],
    [arms + arc(...V, 110, -6, 64, BLUE) + arc(...p1, 90, 44, 82, SUN) + arc(...q1, 90, -26, 12, SUN) + pq + dot(r1) + t(r1[0] + 22, r1[1] - 4, 'R', 20), 'The arcs from P and Q cross at R.', 'Die boë van P en Q af sny by R.'],
    [ang(...V, 70, 0, 28, SUN) + ang(...V, 70, 28, 56, BLUE) + arms + line(V, at(...V, 28, 262)) + dot(r1) + t(r1[0] - 4, r1[1] - 18, 'R', 20) + under('∠BAR = ∠RAC'), 'The yellow ray cuts the angle into two equal parts.', 'Die geel straal sny die hoek in twee gelyke dele.']
  ])];
}
/* 8.4 Triangles */
{
  const A = [68, 226], B = [272, 226], C = [144.5, 113.6], ab = seg(A, B, 5) + dots([A, B]) + t(50, 244, 'A', 20) + t(290, 244, 'B', 20) + t(170, 252, '6 cm', 20), fb = f => arc(...B, 170, 122, 156, f), fa = f => arc(...A, 136, 38, 74, f), cc = dot(C) + t(144, 90, 'C', 20);
  const P = [60, 220], Q = [270, 220], R = at(...Q, 130, 150), pq = seg(P, Q, 5) + dots([P, Q]) + t(42, 238, 'P', 20) + t(288, 238, 'Q', 20) + t(165, 246, '7 cm', 20), ray = seg(Q, at(...Q, 130, 215), 3, BLUE), qq = ang(...Q, 40, 130, 180, SUN, '50°', 20, 1.75), rr = dot(R) + t(R[0] + 16, R[1] - 12, 'R', 20);
  const a = [42, 214], b = [298, 214], u = [38, 200], w = [302, 200], top = [158, 145];
  X['m8-804'] = [S([
    [ab, 'Start with the side you know: AB.', 'Begin by die sy wat jy ken: AB.'],
    [ab + dash(B, C, SUN) + fb(SUN) + t(228, 150, '5 cm', 20, SUN), 'Every point on this arc is 5 cm from B.', 'Elke punt op hierdie boog is 5 cm van B af.'],
    [ab + dash(A, C, SUN) + fb(BLUE) + fa(SUN) + t(76, 154, '4 cm', 20, SUN) + cc, 'C is 4 cm from A and 5 cm from B.', 'C is 4 cm van A af en 5 cm van B af.'],
    [tri([A, B, C], LIT, SUN) + ab + fb(M.DIM) + fa(M.DIM) + t(76, 154, '4 cm', 20) + t(238, 150, '5 cm', 20) + cc, 'The three given sides make the triangle.', 'Die drie gegewe sye maak die driehoek.']
  ]), S([
    [pq, 'Start with the side PQ.', 'Begin by die sy PQ.'],
    [qq + pq + ray, 'The angle is at Q, between the two known sides.', 'Die hoek is by Q, tussen die twee bekende sye.'],
    [qq + pq + ray + line(Q, R) + rr + t(248, 148, '5 cm', 20, SUN), 'Measure 5 cm along the ray. That is R.', 'Meet 5 cm langs die straal. Dit is R.'],
    [tri([P, Q, R], LIT, SUN) + qq + pq + rr + t(252, 148, '5 cm', 20), 'The last side, PR, closes the triangle.', 'Die laaste sy, PR, maak die driehoek toe.']
  ]), S([
    [seg(a, b, 5) + arc(...a, 150, 20, 75, BLUE) + arc(...b, 170, 105, 160, SUN), 'These two arcs meet, because the two sides together are longer than the base.', 'Hierdie twee boë ontmoet, want die twee sye is saam langer as die basis.'],
    [seg(a, b, 5) + arc(...a, 96, -4, 75, BLUE) + arc(...b, 128, 105, 183, SUN) + dash(a, at(...a, 42, 96), BLUE) + dash(b, at(...b, 138, 128), SUN) + t(64, 168, '3', 21, BLUE) + t(262, 160, '4', 21, SUN) + t(170, 246, '8', 21) + under('3 + 4 < 8'), 'The arcs never meet: there is a gap between them.', 'Die boë ontmoet nooit: daar is \'n gaping tussen hulle.'],
    [seg([27, 170], [159, 170], 7, BLUE) + seg([159, 170], [313, 170], 7, SUN) + dots([[27, 170], [159, 170], [313, 170]]) + t(93, 150, '6', 22, BLUE) + t(236, 150, '7', 22, SUN) + under('6 + 7 = 13'), 'With a side of 13 cm the two others lie flat on it: no triangle.', "By 'n sy van 13 cm lê die ander twee plat daarop: geen driehoek nie."],
    [tri([u, w, top]) + line(u, top, BLUE) + line(w, top) + t(88, 158, '6', 21, BLUE) + t(240, 158, '7', 21, SUN) + t(170, 228, '12', 21) + under('12 < 13'), 'At 12 cm there is still a triangle, but a very flat one.', "By 12 cm is daar nog 'n driehoek, maar 'n baie plat een."]
  ])];
}
/* 8.5 Quadrilaterals */
{
  const A = [62, 222], B = [278, 222], C = [278, 78], D = [62, 78], lab = t(44, 240, 'A', 20) + t(296, 240, 'B', 20), ab = seg(A, B, 5) + dots([A, B]) + t(170, 248, '6 cm', 20) + lab, up = dash(A, [62, 52], CREAM) + dash(B, [278, 52], CREAM) + sq(A, B, D, 16) + sq(B, A, C, 16), cd = dots([C, D]) + t(296, 78, 'C', 20) + t(44, 78, 'D', 20);
  const a = [54, 196], c1 = [292, 140], b1 = [196, 252], d1 = [140, 52], nm = t(36, 202, 'A', 20) + t(310, 146, 'C', 20);
  X['m8-805'] = [S([
    [ab, 'Start with the side AB.', 'Begin by die sy AB.'],
    [ab + up, 'A right angle at each end.', "'n Regte hoek by elke punt."],
    [ab + up + line(A, D) + line(B, C) + cd + t(94, 156, '4 cm', 20, SUN) + t(246, 156, '4 cm', 20, SUN), 'Measure 4 cm along both new lines.', 'Meet 4 cm langs albei nuwe lyne.'],
    [pol([A, B, C, D], LIT, SUN) + ab + cd + sq(A, B, D, 16) + sq(B, A, C, 16) + t(170, 66, '6 cm', 20), 'DC closes the rectangle. It must also be 6 cm.', 'DC maak die reghoek toe. Dit moet ook 6 cm wees.']
  ]), S([
    [line(a, c1) + dots([a, c1]) + nm, 'The diagonal AC belongs to both triangles.', 'Die diagonaal AC hoort by albei driehoeke.'],
    [tri([a, b1, c1], LIT, SUN) + dots([a, c1, b1]) + nm + t(196, 280, 'B', 20), 'The first triangle, on one side of AC.', 'Die eerste driehoek, aan die een kant van AC.'],
    [tri([a, b1, c1]) + tri([a, c1, d1], LIT, SUN) + dots([a, c1, b1, d1]) + nm + t(196, 280, 'B', 20) + t(140, 36, 'D', 20), 'The second triangle, on the other side of AC.', 'Die tweede driehoek, aan die ander kant van AC.'],
    [pol([a, b1, c1, d1], LIT, SUN, 6) + dash(a, c1, CREAM) + dots([a, c1, b1, d1]) + nm + t(196, 280, 'B', 20) + t(140, 36, 'D', 20), 'Two triangles make one quadrilateral: ABCD.', 'Twee driehoeke maak een vierhoek: ABCD.']
  ])];
}
/* 9.1 Kinds of angles, 9.2 angles on straight lines */
{
  const one = (a, lab) => { const O = [a > 90 ? 180 : 110, a > 180 ? 130 : 210], u = at(...O, a, 126); return ang(...O, 46, 0, a, SUN) + seg(O, [O[0] + 140, O[1]], 5) + seg(O, u, 5) + dot(O) + (lab ? (q => t(q[0], q[1] + 7, lab, 23, SUN))(at(...O, a / 2, 82)) : '') + t(O[0] + 146, O[1] + 26, 'A', 20) + t(O[0] + (a > 180 ? 12 : -14), O[1] + 26, 'B', 20) + t(u[0] + (a > 90 ? -16 : 18), u[1] + 4, 'C', 20); };
  X['m8-901'] = [S([
    [one(65) + under('∠ABC = B̂'), 'B, the letter in the middle, is the corner of the angle.', 'B, die letter in die middel, is die hoekpunt.'],
    [one(65, '65°') + under('0° < 65° < 90°'), 'Smaller than a right angle.', "Kleiner as 'n regte hoek."],
    [one(130, '130°') + under('90° < 130° < 180°'), 'Bigger than a right angle, smaller than a straight line.', "Groter as 'n regte hoek, kleiner as 'n reguit lyn."],
    [one(220, '220°') + under('180° < 220° < 360°'), 'More than a straight line, less than a full turn.', "Meer as 'n reguit lyn, minder as 'n volle draai."]
  ])];
  const O = [170, 142], cr = (L, f = []) => L.map((s, i) => { const [a, b] = [[0, 65], [65, 180], [180, 245], [245, 360]][i], m = at(...O, (a + b) / 2, 78), h = f[i] || (i % 2 ? BLUE : SUN); return s ? ang(...O, 40, a, b, h) + t(m[0], m[1] + 7, s, 21, h) : ''; }).join('') + seg([30, 142], [310, 142], 5) + seg(at(...O, 65, 122), at(...O, 245, 122), 5);
  const turn = (x) => { const o = [170, 140], r = d => seg(o, at(...o, d, 118), 5); return ang(...o, 42, 0, 110, BLUE, '110°', 21, 1.8) + ang(...o, 42, 110, 195, GREEN, '85°', 21, 1.8) + ang(...o, 42, 195, 360, SUN, x, 21, 1.8) + r(0) + r(110) + r(195) + dot(o); };
  const st = (a, b) => { const o = [160, 210], r = d => seg(o, at(...o, d, d ? 140 : 150), 5); return ang(...o, 46, 0, 85, SUN) + ang(...o, 46, 85, 180, BLUE) + r(0) + r(85) + r(180) + t(236, 158, a, 20, SUN) + t(84, 158, b, 20, BLUE); };
  X['m8-902'] = [S([
    [cr(['65°']), 'One angle of the four is known.', 'Een van die vier hoeke is bekend.'],
    [cr(['65°', '', '65°']) + under('x = 65°'), 'The two yellow angles are opposite each other.', 'Die twee geel hoeke is oorkant mekaar.'],
    [cr(['65°', '115°']) + under('65° + 115° = 180°'), 'Yellow and blue together make a straight line.', "Geel en blou maak saam 'n reguit lyn."],
    [cr(['65°', '115°', '65°', '115°']), 'The two blue angles are opposite each other, so they are equal too.', 'Die twee blou hoeke is oorkant mekaar, so hulle is ook gelyk.']
  ]), S([
    [turn('x'), 'The three angles go all the way around the point.', 'Die drie hoeke gaan reg rondom die punt.'],
    [turn('x') + under('110° + 85° + x = 360°'), 'A full turn is 360°.', "'n Volle draai is 360°."],
    [turn('165°') + under('360° − 195° = 165°'), 'What is left of the full turn is x.', 'Wat van die volle draai oorbly, is x.']
  ]), S([
    [st('(2x + 25)°', '(3x + 5)°'), 'Two angles on a straight line, both written with x.', "Twee hoeke op 'n reguit lyn, albei met x geskryf."],
    [st('(2x + 25)°', '(3x + 5)°') + under('3x + 5 + 2x + 25 = 180'), 'Blue plus yellow is a straight line.', "Blou plus geel is 'n reguit lyn."],
    [st('(2x + 25)°', '(3x + 5)°') + under('5x + 30 = 180'), 'Add the x terms and the numbers.', 'Tel die x-terme en die getalle bymekaar.'],
    [st('85°', '95°') + under('x = 30'), 'Put 30 in the place of x in each angle.', 'Sit 30 in die plek van x in elke hoek.'],
    [st('85°', '95°') + under('95° + 85° = 180°'), 'The check: a straight line again.', "Die toets: weer 'n reguit lyn."]
  ])];
}
/* 10.1 Triangles, 10.2 and 10.3 quadrilaterals */
{
  const T = base(55, 70, 74, 192, 222), E = base(62, 70, 50, 164, 222), I = base(70, 70, 100, 140, 232), C = i => corner(T, i, [BLUE, BLUE, SUN][i], ['55°', '70°', '55°'][i], 28);
  X['m8-1001'] = [S([
    [tri(T) + C(0) + C(1) + C(2) + under('180° − 55° − 70° = 55°'), 'The yellow angle is what is left of 180°.', 'Die geel hoek is wat van 180° oorbly.'],
    [ang(...E[1], 32, 0, 110, SUN, '110°', 20, 1.7) + tri(E) + seg(E[1], [320, 222], 5) + corner(E, 0, GREEN, '62°', 28) + corner(E, 2, BLUE, '48°', 28) + under('110° − 48° = 62°'), 'The yellow outside angle is as big as blue and green together.', 'Die geel buitehoek is so groot soos blou en groen saam.'],
    [tri(I) + same(I[0], I[2]) + same(I[1], I[2]) + corner(I, 2, BLUE, '40°', 34) + corner(I, 0, SUN, '70°', 26) + corner(I, 1, SUN, '70°', 26) + under('(180° − 40°) ÷ 2 = 70°'), 'Equal sides, so the two yellow angles are equal.', 'Gelyke sye, so die twee geel hoeke is gelyk.']
  ])];
  const G = [[50, 216], [230, 216], [288.3, 91], [108.3, 91]], Z = [[70, 216], [270, 216], [227.8, 86], [70, 86]];
  X['m8-1002'] = [S([
    [pol(G, WASH) + corner(G, 0, SUN, '65°', 28) + corner(G, 2, SUN, '65°', 28) + corner(G, 1, BLUE, '115°', 24, 46) + corner(G, 3, BLUE, '115°', 24, 46) + under('65° + 115° = 180°'), 'Next to each other: 180° together. Opposite each other: equal.', 'Langs mekaar: saam 180°. Oorkant mekaar: gelyk.'],
    [pol(Z, WASH) + sq(Z[0], Z[1], Z[3], 17) + sq(Z[3], Z[0], Z[2], 17) + corner(Z, 1, BLUE, '2x', 28) + corner(Z, 2, SUN, '3x', 24) + under('5x = 180° → x = 36°'), 'The two right angles take 180°. The rest is 5x.', 'Die twee regte hoeke vat 180°. Die res is 5x.']
  ])];
  const A = [70, 226], D = [263, 226], Cc = [250.7, 85], B = [57.7, 85], q = [A, B, Cc, D], u = [A, Cc, D], v = [A, B, Cc], pg = (o, lit) => (lit || '') + pol(q, lit ? 'none' : WASH) + seg(A, Cc, 4) + o + names(q, 'ABCD'), g = corner(u, 0, BLUE, '38°', 40) + corner(u, 1, GREEN, '57°', 34);
  const P = [[90, 222], [240, 222], [286.6, 94], [67.4, 94]], qd = L => pol(P, WASH) + L.map((s, i) => corner(P, i, [SUN, BLUE, SUN, BLUE][i], s, 24, s.length > 4 ? 62 : 46)).join('') + names(P, 'PQRS');
  X['m8-1003'] = [S([
    [pg(g), 'The diagonal cuts the parallelogram into two triangles.', 'Die diagonaal sny die parallelogram in twee driehoeke.'],
    [pg(g + corner(v, 2, SUN, '38°', 40)), 'AD ∥ BC, and the diagonal cuts them: blue and yellow are alternate angles.', 'AD ∥ BC, en die diagonaal sny hulle: blou en geel is verwisselende hoeke.'],
    [pg(g + corner(u, 2, SUN, '85°', 26), tri(u, LIT, SUN)) + under('38° + 57° + 85° = 180°'), 'The three angles of the lit triangle add up to 180°.', 'Die drie hoeke van die verligte driehoek tel op tot 180°.'],
    [pg(corner(q, 3, SUN, '85°', 26) + corner(q, 1, SUN, '85°', 26)), 'Opposite angles of a parallelogram are equal.', "Teenoorstaande hoeke van 'n parallelogram is gelyk."]
  ]), S([
    [qd(['2x', '110°', 'x + 20°', '80°']), 'Two angles are known and two have x.', 'Twee hoeke is bekend en twee het x.'],
    [qd(['2x', '110°', 'x + 20°', '80°']) + label('2x + 110 + x + 20 + 80 = 360', 280, SUN, 22), 'The four angles of a quadrilateral add up to 360°.', "Die vier hoeke van 'n vierhoek tel op tot 360°."],
    [qd(['2x', '110°', 'x + 20°', '80°']) + label('3x = 150°', 280, SUN, 25), 'Take 210° away from both sides.', 'Trek 210° van albei kante af.'],
    [qd(['100°', '110°', '70°', '80°']) + label('x = 50°', 280, SUN, 25), 'Now all four angles are known. Together they are 360°.', 'Nou is al vier hoeke bekend. Saam is hulle 360°.']
  ])];
}
/* 10.4 Congruent and 10.5 similar triangles */
{
  const s3 = (x, n, hue) => { const q = [[x + 43, 143.5], [x, 210], [x + 111, 210]]; return tri(q, hue) + same(q[0], q[1]) + same(q[1], q[2], 2) + same(q[2], q[0], 3) + names(q, n, 15) + t(x + 5, 168, '5', 19) + t(x + 55, 240, '7', 19) + t(x + 98, 166, '6', 19); };
  const sas = (x, n, hue) => { const q = [[x + 92.6, 99.7], [x, 210], [x + 108, 210]]; return tri(q, hue) + corner(q, 1, SUN, '50°', 26) + names(q, n, 15) + t(x + 32, 148, '8', 19) + t(x + 54, 240, '6', 19); };
  X['m8-1004'] = [S([
    [s3(28, 'ABC', WASH) + s3(198, 'DEF', LIT) + under('5, 6, 7 = 5, 6, 7'), 'All three pairs of sides are equal.', 'Al drie pare sye is gelyk.'],
    [sas(28, 'PQR', WASH) + sas(198, 'XYZ', LIT) + under('8, 50°, 6 = 8, 50°, 6'), 'Two sides and the angle between them are equal.', 'Twee sye en die hoek tussen hulle is gelyk.']
  ])];
  const sim = (x, k, n, a, b, f, e) => { const q = [[x + 22.6 * k, 214 - 62 * k], [x, 214], [x + 88 * k, 214]]; return tri(q, f, e) + names(q, n, 15) + t(x + 11.3 * k - 14, 214 - 31 * k + 2, a, 20) + t(x + 44 * k, 244, b, 20, b === '?' || b === '12' ? SUN : CREAM); };
  X['m8-1005'] = [S([
    [sim(36, 1, 'ABC', '6', '8') + sim(182, 1.5, 'DEF', '9', '?', LIT, SUN), 'The same shape, but bigger.', 'Dieselfde vorm, maar groter.'],
    [sim(36, 1, 'ABC', '6', '8') + sim(182, 1.5, 'DEF', '9', '?', LIT, SUN) + under('k = 9 ÷ 6'), 'AB and DE match, so they give the scale factor.', 'AB en DE pas bymekaar, so hulle gee die skaalfaktor.'],
    [sim(36, 1, 'ABC', '6', '8') + sim(182, 1.5, 'DEF', '9', '12', LIT, SUN) + under('8 × k = 12'), 'Every side grows by the same factor.', 'Elke sy groei met dieselfde faktor.']
  ]), (() => { const two = (a, b, n, m) => { const p1 = [[62, 158], [34, 214], [106, 214]], p2 = [[217, 116], [168, 214], [294, 214]]; return tri(p1) + tri(p2, LIT, SUN) + t(66, 204, n, 19) + t(222, 194, m, 28) + t(70, 242, a, 20) + t(231, 242, b, 20, SUN); }; return S([
    [two('8 cm', '?', '16', '49'), 'The numbers inside are the areas. One side is known.', 'Die getalle binne is die oppervlaktes. Een sy is bekend.'],
    [two('4', '7', '16', '49') + under('4² = 16, 7² = 49'), 'The square roots give the ratio of the sides.', 'Die vierkantswortels gee die verhouding van die sye.'],
    [two('4 × 2', '7 × ?', '16', '49') + under('8 ÷ 4 = 2'), '4 parts are 8 cm long, so 1 part is 2 cm.', '4 dele is 8 cm lank, so 1 deel is 2 cm.'],
    [two('8 cm', '14 cm', '16', '49') + under('7 × 2 = 14'), 'The bigger side has 7 parts of 2 cm.', 'Die groter sy het 7 dele van 2 cm.']
  ]); })()];
}
/* 13 Pythagoras */
{
  X['m8-1301'] = [S([
    [right(3, 4, 'a = 3', 'b = 4', 'c = 5') + under('9 + 16 = 25'), 'c is opposite the right angle, so add the squares.', 'c is oorkant die regte hoek, so tel die kwadrate bymekaar.'],
    [right(12, 5, 'a = 12', 'b = 5', 'c = 13', { x: 134 }) + under('169 − 25 = 144'), 'The longest side is known, so subtract the squares.', 'Die langste sy is bekend, so trek die kwadrate af.'],
    [right(7, 24, '7', '24', '25') + under('49 + 576 = 625'), 'Another right-angled triangle with whole numbers.', "Nog 'n reghoekige driehoek met heelgetalle."]
  ])];
  const E = [[70, 222], [270, 222], [170, 48.8]], F = [170, 222], h = s => dash(E[2], F, SUN) + sq(F, E[2], E[1], 16) + t(192, 172, s, 21, SUN), sd = t(100, 142, '10', 21) + t(240, 142, '10', 21);
  X['m8-1302'] = [S([
    [tri(E) + h('h') + sd + t(170, 250, '10', 21), 'All sides are 10. The height goes straight down.', 'Al die sye is 10. Die hoogte gaan reguit af.'],
    [tri(E) + h('h') + sd + same(E[0], F) + same(F, E[1]) + t(120, 250, '5', 21, BLUE) + t(220, 250, '5', 21, BLUE), 'The height cuts the base into two parts of 5.', 'Die hoogte sny die basis in twee dele van 5.'],
    [tri(E) + tri([F, E[1], E[2]], LIT, SUN) + sq(F, E[2], E[1], 16) + t(186, 178, 'h', 21, SUN) + t(240, 142, '10', 21) + t(220, 246, '5', 21) + under('100 − 25 = 75 → h = √75'), 'The lit half is a right-angled triangle with 10 as the longest side.', "Die verligte helfte is 'n reghoekige driehoek met 10 as die langste sy."]
  ])];
  const ax = () => { const A = M.axes({ x: [0, 6, 1], y: [0, 6, 1], box: [60, 14, 214, 214], z: 14 }), a = [A.X(1), A.Y(2)], b = [A.X(5), A.Y(5)], c1 = [A.X(5), A.Y(2)]; return A.g + tri([a, c1, b], LIT, 'none') + dash(a, c1) + dash(c1, b) + sq(c1, a, b, 12) + line(a, b) + dots([a, b]) + t(a[0] - 6, a[1] - 12, 'A', 18) + t(b[0] + 4, b[1] - 12, 'B', 18) + t(A.X(3), A.Y(2) + 20, '4', 19, BLUE) + t(A.X(5) + 14, A.Y(3.5) + 6, '3', 19, BLUE) + t(A.X(3) - 14, A.Y(3.5) - 8, '5', 21, SUN); };
  const R0 = [[50, 218], [290, 218], [290, 58], [50, 58]], s4 = [[85, 220], [255, 220], [255, 50], [85, 50]], sqr = (d, s) => pol(s4, WASH) + tri([s4[0], s4[1], s4[2]], LIT, 'none') + sq(s4[1], s4[0], s4[2], 17) + line(s4[0], s4[2]) + t(156, 130, d, 21, SUN) + t(170, 246, s, 21) + t(285, 142, s, 21);
  X['m8-1303'] = [S([
    [r(240, 46, 26, 180, '#c9b697') + seg([40, 226], [300, 226], 5) + line([120, 226], [240, 66], SUN, 7) + sq([240, 226], [120, 226], [240, 66], 15) + t(154, 138, '5 m', 21, SUN) + t(180, 250, '3 m', 21) + t(286, 154, 'h', 22) + under('25 − 9 = 16 → h = 4'), 'The ladder is the longest side. The wall and the floor make the right angle.', 'Die leer is die langste sy. Die muur en die vloer maak die regte hoek.'],
    [pol(R0, WASH) + tri([R0[0], R0[1], R0[2]], LIT, 'none') + sq(R0[1], R0[0], R0[2], 17) + line(R0[0], R0[2]) + t(160, 132, '10', 22, SUN) + t(170, 244, '8', 21) + t(308, 146, '6', 21) + under('64 + 36 = 100'), 'The diagonal is the longest side of the lit triangle.', 'Die diagonaal is die langste sy van die verligte driehoek.'],
    [ax() + under('16 + 9 = 25'), '4 to the right and 3 up. The distance AB is the longest side.', '4 na regs en 3 op. Die afstand AB is die langste sy.']
  ]), S([
    [sqr('6', 's'), 'The diagonal is known. The sides are not.', 'Die diagonaal is bekend. Die sye is nie.'],
    [sqr('6', 's') + under('s² + s² = 6²'), 'The lit half has two equal sides and a right angle.', "Die verligte helfte het twee gelyke sye en 'n regte hoek."],
    [sqr('6', '√18') + under('2s² = 36 → s = √18'), 'Divide by 2, then take the root.', 'Deel deur 2 en trek dan die wortel.'],
    [sqr('6', '√18') + under('4 < √18 < 5'), '√18 lies between 4 and 5, because 18 lies between 16 and 25.', '√18 lê tussen 4 en 5, want 18 lê tussen 16 en 25.']
  ])];
}
/* 14 Perimeter and area */
{
  const L = [[70, 230], [270, 230], [270, 170], [170, 170], [170, 90], [70, 90]], el = (f, s, m, w = 5) => '<g transform="translate(0 -10)">' + pol(L, f, s, w) + t(170, 256, '10', 20) + t(52, 166, '7', 20) + t(120, 78, '5', 20) + t(288, 206, '3', 20) + (m ? t(220, 160, m[0], 20, SUN) + t(188, 136, m[1], 20, SUN) : '') + '</g>';
  X['m8-1401'] = [S([
    [rect(66, 78, 208, 130, WASH, SUN) + t(170, 236, '8 cm', 21) + t(36, 150, '5 cm', 19) + under('2 × (8 + 5) = 26'), 'All the way around: two lengths and two breadths.', 'Reg rondom: twee lengtes en twee breedtes.'],
    [c(170, 142, 96, WASH, SUN, 6) + seg([170, 142], [266, 142], 4) + dot([170, 142]) + t(218, 132, '7 cm', 21) + under('2 × π × 7'), 'The circumference is the yellow line around the circle.', 'Die omtrek is die geel lyn om die sirkel.'],
    [p('M60 196A110 110 0 0 1 280 196Z', WASH, SUN, 6) + dot([170, 196]) + t(225, 186, '10 cm', 20) + t(115, 186, '10 cm', 20) + under('π × 10 + 2 × 10'), 'Half a circle and the straight side below it.', "'n Halwe sirkel en die reguit sy onder dit."]
  ]), S([
    [el(WASH, CREAM, ['?', '?']), 'Two of the six sides have no length yet.', 'Twee van die ses sye het nog nie \'n lengte nie.'],
    [el(WASH, CREAM, ['5', '4']) + under('10 − 5 = 5, 7 − 3 = 4'), 'Compare with the full width and the full height.', 'Vergelyk met die volle breedte en die volle hoogte.'],
    [el(WASH, SUN, ['5', '4'], 7) + under('34 cm'), 'The perimeter is the yellow line: all six sides.', 'Die omtrek is die geel lyn: al ses sye.'],
    [el(WASH, CREAM, ['5', '4']) + pol([[70, 220], [270, 220], [270, 80], [70, 80]], 'none', SUN, 5, '10 9') + under('2 × (10 + 7) = 34'), 'The missing corner does not change the distance around the outside.', 'Die ontbrekende hoek verander nie die afstand om die buitekant nie.']
  ])];
  const hs = (a, b, u) => '<g transform="translate(0 -10)">' + rect(70, 120, 200, 112, a) + pol([[70, 120], [270, 120], [170, 45]], b) + dash([170, 45], [170, 120]) + t(170, 256, '8 cm', 20) + t(50, 182, '5', 20) + t(186, 98, '3', 20) + '</g>' + (u ? under(u) : '');
  const ho = (a, b, u) => rect(50, 60, 240, 140, a) + c(170, 130, 60, b, CREAM, 3) + seg([170, 130], [230, 130], 4, INK) + t(200, 122, '3', 20, INK) + t(170, 226, '12 cm', 20) + t(30, 137, '7', 20) + (u ? under(u) : '');
  X['m8-1402'] = [S([
    [hs(WASH, WASH), 'A rectangle with a triangle on top.', "'n Reghoek met 'n driehoek bo-op."],
    [hs(LIT, WASH, '8 × 5 = 40'), 'First the rectangle.', 'Eers die reghoek.'],
    [hs(WASH, LIT, '½ × 8 × 3 = 12'), 'Then the triangle: base 8 cm, height 3 cm.', 'Dan die driehoek: basis 8 cm, hoogte 3 cm.'],
    [hs(LIT, LIT, '40 + 12 = 52'), 'Both parts together are the whole shape.', 'Albei dele saam is die hele vorm.']
  ]), S([
    [ho(WASH, '#c9b697'), 'The circle is a hole in the rectangle.', "Die sirkel is 'n gat in die reghoek."],
    [ho(LIT, '#ffcb45aa', '12 × 7 = 84'), 'First the whole rectangle, with the hole counted in.', 'Eers die hele reghoek, met die gat ingereken.'],
    [ho(WASH, SUN, 'π × 3²'), 'Then only the hole.', 'Dan net die gat.'],
    [ho('#ffcb4588', '#c9b697', '84 − π × 3²'), 'What is left is the yellow part.', 'Wat oorbly, is die geel deel.']
  ])];
  const T = [[60, 226], [280, 226], [130, 70]], th = (s, u) => tri(T) + dash(T[2], [130, 226], SUN) + sq([130, 226], T[2], T[1], 15) + t(170, 252, '8 cm', 20) + t(152 + s.length * 3, 168, s, 21, SUN) + t(214, 214, '36 cm²', 19) + (u ? under(u) : '');
  const pond = (a, b, L2, u) => c(170, 136, 114, a, CREAM, 3) + c(170, 136, 76, b, CREAM, 3) + (L2 === 6 ? seg([170, 136], [284, 136], 4, INK) + t(227, 128, '6 m', 21, INK) : seg([170, 136], [246, 136], 4, INK) + t(208, 128, '4 m', 20, INK) + seg([246, 136], [284, 136], 4, RED) + t(265, 160, '2', 19, INK)) + (u ? under(u) : '');
  X['m8-1403'] = [S([
    [rect(62, 86, 216, 118, WASH) + t(170, 153, '72 cm²', 26) + t(170, 230, '9 cm', 20) + t(300, 152, 'b', 22, SUN) + under('72 ÷ 9 = 8'), 'The area and one side are known.', 'Die oppervlakte en een sy is bekend.'],
    [rect(58, 78, 224, 134, 'none', SUN) + t(170, 238, '16 cm', 20) + t(304, 152, 'b', 22, SUN) + t(170, 152, 'P = 54 cm', 22) + under('27 − 16 = 11'), 'Half the perimeter is one length and one breadth.', 'Die helfte van die omtrek is een lengte en een breedte.'],
    [c(170, 142, 96, WASH, CREAM, 4) + seg([170, 142], [266, 142], 5, SUN) + dot([170, 142]) + t(218, 130, 'r', 23, SUN) + under('r² = 25 → r = 5'), 'Divide the area by π. Then take the root.', 'Deel die oppervlakte deur π. Trek dan die wortel.']
  ]), S([
    [th('h'), 'The area is written inside. The height is not known.', 'Die oppervlakte staan binne. Die hoogte is nie bekend nie.'],
    [th('h', '36 = ½ × 8 × h'), 'Put the known numbers into the formula.', 'Sit die bekende getalle in die formule.'],
    [th('9 cm', '36 ÷ 4 = 9'), 'Half of 8 is 4, so 4 times h is 36.', 'Die helfte van 8 is 4, so 4 keer h is 36.'],
    [th('9 cm', '½ × 8 × 9 = 36'), 'The check gives the same area.', 'Die toets gee dieselfde oppervlakte.']
  ]), S([
    [pond('#c9b697', BLUE, 4), 'The pond is blue. The path goes all the way around it.', 'Die dam is blou. Die paadjie loop reg rondom.'],
    [pond('#ffcb45', '#ffcb45', 6, '4 + 2 = 6'), 'From the middle to the outside edge is 6 m.', 'Van die middel tot by die buitekant is 6 m.'],
    [pond('#ffcb45', '#ffcb45', 6, 'π × 6²'), 'The big circle: the pond and the path together.', 'Die groot sirkel: die dam en die paadjie saam.'],
    [pond('#c9b69766', BLUE, 4, 'π × 4²'), 'The small circle: only the pond.', 'Die klein sirkel: net die dam.'],
    [pond('#ffcb45', '#3aa0e8aa', 4, 'π × 6² − π × 4²'), 'The yellow ring is the path.', 'Die geel ring is die paadjie.']
  ])];
  const un = (a, b, u, g, f = WASH) => rect(80, 40, 180, 180, f, SUN) + (g ? Array.from({ length: 9 }, (_, i) => seg([98 + i * 18, 40], [98 + i * 18, 220], 1.5, '#ffffff66') + seg([80, 58 + i * 18], [260, 58 + i * 18], 1.5, '#ffffff66')).join('') : '') + rr(128, 108, 84, 44, SUN, 8) + t(170, 138, a, 25, INK) + t(170, 246, b, 20) + under(u);
  X['m8-1404'] = [S([
    [un('1 m²', '1 m = 100 cm', '100 × 100 = 10 000'), 'One square metre is 10 000 square centimetres, so multiply.', 'Een vierkante meter is 10 000 vierkante sentimeter, so vermenigvuldig.'],
    [un('1 m²', '100 cm = 1 m', '10 000 cm² = 1 m²'), 'Every 10 000 square centimetres make one square metre, so divide.', 'Elke 10 000 vierkante sentimeter maak een vierkante meter, so deel.'],
    [un('1 ha', '100 m', '100 × 100 = 10 000', 0, '#4fb06a66'), 'A hectare is a square of 100 m by 100 m.', "'n Hektaar is 'n vierkant van 100 m by 100 m."],
    [un('1 cm²', '1 cm = 10 mm', '10 × 10 = 100', 1), 'One square centimetre holds 100 square millimetres.', 'Een vierkante sentimeter hou 100 vierkante millimeter.']
  ])];
}
/* 15 Surface area and volume */
{
  const cube = (n, s = 118) => box(150 - s * .75, 226, s, s, s) + t(150 - s * .25, 251, n, 21) + t(150 - s * .75 - 14 - n.length * 4, 226 - s / 2 + 7, n, 21) + t(150 + s * .5 + n.length * 4 + 17, 226 - s * .2 + 10, n, 21);
  const bx = (x, w, h, d, W, H, D) => box(x, 222, w, h, d) + t(x + w / 2, 247, W, 20) + t(x - 10 - H.length * 5, 222 - h / 2 + 7, H, 20) + t(x + w + d * .25 + 12 + D.length * 5, 222 - d * .1 + 10, D, 20);
  const tp = (x, b, h, q, dx, dy, L) => prism([[x, 218], [x + b, 218], [x + q, 218 - h]], dx, dy, 'sun') + L;
  X['m8-1501'] = [S([
    [cube('4 cm') + under('6 × 16 = 96'), 'Six equal faces of 4 cm by 4 cm.', 'Ses gelyke vlakke van 4 cm by 4 cm.'],
    [bx(66, 170, 68, 102, '5', '2', '3') + under('2 × (15 + 10 + 6) = 62'), 'Three pairs of equal faces: 15, 10 and 6.', 'Drie pare gelyke vlakke: 15, 10 en 6.']
  ]), (() => { const b = (h, u) => bx(84, 132, 110, 88, '6', h, '4') + (u ? under(u) : ''); return S([
    [b('h'), 'The surface area is 148 cm². The height is not known.', 'Die buite-oppervlakte is 148 cm². Die hoogte is nie bekend nie.'],
    [b('h', '148 = 2 × (24 + 6h + 4h)'), 'One pair of faces is 24. The two others have h in them.', 'Een paar vlakke is 24. Die ander twee het h in.'],
    [b('h', '74 = 24 + 10h'), 'Half of the surface: one face of each pair.', 'Die helfte van die oppervlak: een vlak van elke paar.'],
    [b('5', '50 = 10h → h = 5'), 'Take 24 away and divide by 10.', 'Trek 24 af en deel deur 10.'],
    [b('5', '2 × (24 + 30 + 20) = 148'), 'With 5 in the place of h the surface area is right.', 'Met 5 in die plek van h is die buite-oppervlakte reg.']
  ]); })()];
  const p3 = tp(62, 88, 66, 0, 128, -72, sq([62, 218], [150, 218], [62, 152], 13, INK) + t(106, 242, '4', 21) + t(48, 192, '3', 21) + t(122, 180, '5', 20, INK) + t(232, 206, '10', 21));
  const net3 = (a, b) => { const x = [52, 118, 206], w = [66, 88, 110], y = 100; return rect(x[0], y, w[0], 100, b, INK) + rect(x[1], y, w[1], 100, b, INK) + rect(x[2], y, w[2], 100, b, INK) + pol([[118, 100], [206, 100], [118, 34]], a, INK) + pol([[118, 200], [206, 200], [118, 266]], a, INK) + t(85, 158, '30', 21, INK) + t(162, 158, '40', 21, INK) + t(261, 158, '50', 21, INK) + t(144, 90, '6', 20, INK) + t(144, 226, '6', 20, INK); };
  X['m8-1502'] = [S([
    [p3, 'The front is a 3-4-5 triangle. The prism is 10 long.', "Die voorkant is 'n 3-4-5-driehoek. Die prisma is 10 lank."],
    [right(3, 4, '3', '4', '5', { f: LIT }) + under('½ × 3 × 4 = 6'), 'The right angle is between 3 and 4, so they are base and height.', 'Die regte hoek is tussen 3 en 4, so hulle is basis en hoogte.'],
    [right(3, 4, '3', '4', '5', { cc: SUN }) + pol([[70, 72], [70, 222], [270, 222]], 'none', SUN, 7) + under('3 + 4 + 5 = 12'), 'All the way around the triangle.', 'Reg rondom die driehoek.'],
    [net3('#f39a72', SUN) + t(272, 250, '12 + 120', 19) + t(272, 274, '= 132', 21, SUN), 'Unfolded: two triangles and three rectangles, which are 12 × 10 together.', 'Oopgevou: twee driehoeke en drie reghoeke, wat saam 12 × 10 is.']
  ])];
  const tank = bx(74, 150, 120, 90, '50', '40', '30');
  X['m8-1503'] = [S([
    [cube('3 cm') + under('3 × 3 × 3 = 27'), '1 cm³ holds 1 ml.', '1 cm³ hou 1 ml.'],
    [bx(66, 160, 80, 128, '10', '5', '8') + under('10 × 8 × 5 = 400'), '400 cm³ is 400 ml, less than half a litre.', "400 cm³ is 400 ml, minder as 'n halwe liter."],
    [bx(40, 210, 40, 84, '25 m', '2', '10 m') + under('25 × 10 × 2 = 500'), 'One cubic metre holds 1 000 litres.', 'Een kubieke meter hou 1 000 liter.']
  ]), S([
    [tank, 'A tank is a box. All the sizes are in centimetres.', "'n Tenk is 'n boks. Al die mates is in sentimeter."],
    [tank + under('50 × 30 × 40 = 60 000'), 'Length times breadth times height.', 'Lengte keer breedte keer hoogte.'],
    [tank + t(149, 172, '60 ℓ', 34, INK) + under('60 000 ÷ 1 000 = 60'), '1 000 cm³ is one litre.', '1 000 cm³ is een liter.']
  ])];
  const p8 = L => tp(56, 112, 70, 56, 126, -72, dash([112, 148], [112, 218], INK) + t(112, 243, '8', 21) + t(126, 196, '5', 20, INK) + t(244, 204, '12', 21) + L);
  X['m8-1504'] = [S([
    [p8(''), 'The front is a triangle. The prism is 12 cm long.', "Die voorkant is 'n driehoek. Die prisma is 12 cm lank."],
    [pol([[58, 218], [282, 218], [170, 78]], LIT, SUN) + dash([170, 78], [170, 218]) + sq([170, 218], [170, 78], [282, 218], 15) + t(170, 245, '8', 21) + t(188, 164, '5', 21) + under('½ × 8 × 5 = 20'), 'Half of base times height.', 'Die helfte van basis keer hoogte.'],
    [p8('') + under('20 × 12 = 240'), 'The area of the triangle goes on for the whole length.', 'Die oppervlakte van die driehoek loop deur die hele lengte.']
  ]),
  S([[cube('4 cm'), 'A cube: every edge is 4 cm.', "'n Kubus: elke rand is 4 cm."]]),
  S([[bx(66, 160, 60, 100, '8', '3', '5'), 'A box of 8 cm by 5 cm by 3 cm.', "'n Boks van 8 cm by 5 cm by 3 cm."]]),
  S([[p3, 'The front is a 3-4-5 triangle. The prism is 10 cm long.', "Die voorkant is 'n 3-4-5-driehoek. Die prisma is 10 cm lank."]])];
}
/* 18 Transformations */
{
  const P = f => { const A = plane(6); return A.g + f(A); }, q = (A, x, y, n, f = RED, dx = 0, dy = -13) => A.dot(x, y, f) + t(A.X(x) + dx, A.Y(y) + dy, n, 18), go = (A, a, b, f = SUN) => { const u = [A.X(a[0]), A.Y(a[1])], v = [A.X(b[0]), A.Y(b[1])], d = Math.hypot(v[0] - u[0], v[1] - u[1]), k = 8 / d, j = d < 30 ? 0 : k; return arrow(u[0] + (v[0] - u[0]) * j, u[1] + (v[1] - u[1]) * j, v[0] - (v[0] - u[0]) * k, v[1] - (v[1] - u[1]) * k, 4, f); };
  const mir = (A, a, b) => seg([A.X(a[0]), A.Y(a[1])], [A.X(b[0]), A.Y(b[1])], 5, SUN);
  X['m8-1801'] = [S([
    [P(A => go(A, [2, 3], [-2, 3]) + go(A, [-2, 3], [-2, 2], BLUE) + q(A, 2, 3, 'A') + q(A, -2, 2, "A'", RED, -15, 5)), '4 to the left (yellow), then 1 down (blue).', '4 na links (geel), dan 1 af (blou).'],
    [P(A => mir(A, [-6, 0], [6, 0]) + dash([A.X(5), A.Y(1)], [A.X(5), A.Y(-1)]) + q(A, 5, 1, 'B') + q(A, 5, -1, "B'", RED, 0, 24)), 'The x-axis is the mirror. Only the y changes its sign.', 'Die x-as is die spieël. Net die y verander sy teken.'],
    [P(A => mir(A, [0, -6], [0, 6]) + dash([A.X(-3), A.Y(4)], [A.X(3), A.Y(4)]) + q(A, -3, 4, 'C') + q(A, 3, 4, "C'")), 'The y-axis is the mirror. Only the x changes its sign.', 'Die y-as is die spieël. Net die x verander sy teken.'],
    [P(A => mir(A, [-6, -6], [6, 6]) + dash([A.X(4), A.Y(-1)], [A.X(-1), A.Y(4)]) + q(A, 4, -1, 'D', RED, 0, 24) + q(A, -1, 4, "D'") + t(A.X(4.2), A.Y(5.2), 'y = x', 17, SUN)), 'The line y = x is the mirror. The x and the y change places.', 'Die lyn y = x is die spieël. Die x en die y ruil plekke.']
  ])];
  X['m8-1802'] = [S([
    [P(A => { const O = [A.X(0), A.Y(0)], a = Math.atan2(1, 3) / RAD, u = [A.X(3), A.Y(1)], v = [A.X(-1), A.Y(3)]; return seg(O, u, 4, BLUE) + seg(O, v, 4, BLUE) + arc(...O, 42, a, a + 90, SUN, 5) + q(A, 3, 1, '(3 ; 1)', RED, 22, -14) + q(A, -1, 3, '(−1 ; 3)', RED, -36, -10); }), 'A quarter turn to the left around the origin.', "'n Kwartdraai na links om die oorsprong."],
    [rect(22, 180, 72, 36, WASH) + rect(110, 108, 216, 108, LIT, SUN) + [1, 2].map(i => dash([110 + 72 * i, 108], [110 + 72 * i, 216], SUN) + dash([110, 108 + 36 * i], [326, 108 + 36 * i], SUN)).join('') + t(58, 240, '4', 20) + t(58, 172, '2', 20) + t(218, 240, '12', 21) + t(218, 98, '6', 21) + under('4 × 3 = 12, 2 × 3 = 6'), 'Both sides are 3 times as long. The small shape fits in 9 times.', 'Albei sye is 3 keer so lank. Die klein vorm pas 9 keer in.']
  ])];
}
/* 19 Solids and nets */
{
  const U = 52, sqs = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], net = (f, n) => sqs.map(([i, j], k) => rect(66 + i * U, 66 + j * U, U, U, f(k), INK) + (n ? t(92 + i * U, 100 + j * U, k + 1, 22, INK) : '')).join('');
  X['m8-1901'] = [S([
    [box(104, 240, 96, 176, 60, 'sun') + rr(118, 96, 68, 34, CREAM, 6), 'Six rectangles. Opposite faces are equal.', 'Ses reghoeke. Teenoorstaande vlakke is gelyk.'],
    [cone(170, 226, 92, 180), 'One circle at the bottom, and a point at the top.', "Een sirkel onder, en 'n punt bo."],
    [prism([[52, 224], [180, 224], [116, 110]], 108, -62, 'green'), 'Two equal triangles, joined by rectangles.', 'Twee gelyke driehoeke, met reghoeke tussenin.']
  ])];
  X['m8-1902'] = [S([
    [box(24, 206, 84, 84, 84) + arrow(156, 150, 182, 150) + `<g transform="translate(150 58) scale(.62)">${net(() => BLUE)}</g>`, 'The solid folds open until every face lies flat.', 'Die vorm vou oop totdat elke vlak plat lê.'],
    [net(() => SUN, 1) + under('6'), 'A cube has six faces, so its net has six squares.', "'n Kubus het ses vlakke, so sy uitslaanpatroon het ses vierkante."],
    [net(k => k === 0 || k === 3 ? SUN : BLUE) + seg([170, 66], [170, 118], 8, RED) + seg([170, 118], [222, 118], 8, RED), 'The two red sides meet when the net folds up, so they are equally long.', 'Die twee rooi sye ontmoet as die patroon toevou, so hulle is ewe lank.']
  ])];
}
})();
