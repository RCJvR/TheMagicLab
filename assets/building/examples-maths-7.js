/* The Magic Lab — the board beside a worked example in the Grade 7 maths rooms. MLRooms.examples['m7-<topic>'] has one entry for each worked example of the lesson, in order.
   An entry gives [drawing, English, Afrikaans] for the step that is open (0 is the first one). The helpers are in maths-kit.js. */
(function () {
'use strict';
const K = MLRooms.kit, M = K.maths, { c, p, CREAM, SUN, BLUE, GREEN, RED, INK } = K, { r, rr } = K.code, X = MLRooms.examples = MLRooms.examples || {};
const { ang, at, pol, sq, same, arc, arrow, prism, pyr, box, ngon } = M, { t, RAD, under, WASH, LIT, S, seg, dash, dot, names, corner, rect, right } = K.ex;
const line = (a, b, f = SUN, w = 6) => seg(a, b, w, f), dots = q => q.map(v => dot(v)).join(''), up = s => `<g transform="translate(0 -10)">${s}</g>`;
/* A box with its length, height and depth written at the edges. */
const bx = (x, w, h, d, W, H, D, y = 222, hue) => box(x, y, w, h, d, hue) + t(x + w / 2, y + 25, W, 20) + t(x - 10 - H.length * 5, y - h / 2 + 7, H, 20) + t(x + w + d * .25 + 14 + D.length * 5, y - d * .1 + 10, D, 20);

/* 5.1 and 5.2 Reflex angles */
{
  const O = [170, 140], arms = a => seg(O, at(...O, 0, 128), 5) + seg(O, at(...O, a, 118), 5) + dot(O), L = (a, d, s, f) => { const q = at(...O, a, d); return t(q[0], q[1] + 7, s, 23, f); };
  const big = (a, s) => ang(...O, 46, a, 360, SUN) + L((a + 360) / 2, 86, s, SUN), small = (a, s) => ang(...O, 46, 0, a, BLUE) + L(a / 2, 86, s, BLUE);
  X['m7-501'] = [S([
    [big(110, '?') + small(110, '?') + arms(110), 'Yellow is the reflex angle. Blue is the small angle on the other side.', 'Geel is die inspringende hoek. Blou is die klein hoek aan die ander kant.'],
    [big(110, '?') + small(110, '110°') + arms(110), 'The protractor can measure the blue angle.', 'Die gradeboog kan die blou hoek meet.'],
    [big(110, '250°') + small(110, '110°') + arms(110) + under('360° − 110° = 250°'), 'Blue and yellow together are a full turn.', "Blou en geel saam is 'n volle draai."]
  ])];
  X['m7-502'] = [S([
    [big(130, '230°') + small(130, '?') + arms(130) + under('360° − 230° = 130°'), 'What is left of the full turn is the small angle.', 'Wat van die volle draai oorbly, is die klein hoek.'],
    [small(130, '130°') + arms(130), 'Draw the small angle with the protractor.', 'Teken die klein hoek met die gradeboog.'],
    [big(130, '230°') + arms(130), 'The angle on the outside is 230°.', 'Die hoek aan die buitekant is 230°.']
  ]), S([
    [ang(...O, 46, 180, 360, BLUE) + ang(...O, 46, 130, 180, SUN) + L(270, 80, '180°', BLUE) + L(155, 84, '50°', SUN) + dash(O, [48, 140]) + arms(130) + under('180° + 50° = 230°'), 'Half a turn, and then 50° more.', "'n Halwe draai, en dan nog 50°."],
    [ang(...O, 46, 180, 360, BLUE) + ang(...O, 46, 130, 180, SUN) + L(270, 80, '180°', BLUE) + L(155, 84, '50°', SUN) + line([48, 140], [298, 140], CREAM) + line(O, at(...O, 130, 118)) + dot(O), 'The straight line is 180°. The yellow arm goes 50° past it.', 'Die reguit lyn is 180°. Die geel been gaan 50° verder.']
  ])];
}
/* 5.3 Circles */
{
  const o = [170, 138], cr = f => c(...o, 104, WASH, f, 5) + dot(o);
  const rule = r(40, 176, 260, 44, '#e8c88a', `stroke="${INK}" stroke-width="2"`) + Array.from({ length: 13 }, (_, i) => seg([60 + i * 18.33, 176], [60 + i * 18.33, i % 2 ? 184 : 191], 2, INK) + (i % 2 ? '' : t(60 + i * 18.33, 211, i / 2, 15, INK))).join('');
  X['m7-503'] = [S([
    [cr(CREAM) + dash([66, 138], [274, 138]) + line(o, [274, 138]) + t(222, 126, '4,5 cm', 21, SUN) + under('9 ÷ 2 = 4,5'), 'The radius is half of the diameter.', 'Die radius is die helfte van die middellyn.'],
    [rule + seg([60, 176], [142.5, 56], 6, CREAM) + seg([225, 176], [142.5, 56], 6, CREAM) + dot([142.5, 56], SUN, 9) + t(142.5, 160, '4,5 cm', 22, SUN), 'One point at 0, the other at 4,5.', 'Een punt by 0, die ander by 4,5.'],
    [cr(SUN) + line([66, 138], [274, 138], CREAM, 4) + dot(o) + t(170, 124, '9 cm', 23) + under('4,5 + 4,5 = 9'), 'Right across the middle there are two radii.', 'Reg deur die middel is daar twee radiusse.']
  ])];
}
/* 5.4 A perpendicular line with a compass */
{
  const A = [70, 150], B = [270, 150], P = [170, 66], Q = [170, 234], O = [170, 150], R = Math.hypot(100, 84), g = Math.atan2(84, 100) / RAD, AB = seg(A, B, 5) + dots([A, B]) + t(52, 157, 'A', 20) + t(288, 157, 'B', 20), fa = f => arc(...A, R, g - 16, g + 14, f) + arc(...A, R, -g - 14, -g + 16, f), fb = f => arc(...B, R, 180 - g - 14, 180 - g + 16, f) + arc(...B, R, 180 + g - 16, 180 + g + 14, f);
  X['m7-504'] = [S([
    [AB + t(170, 184, '8 cm', 22), 'Start with the line AB.', 'Begin by die lyn AB.'],
    [AB + fa(SUN), 'Two arcs from A: one above the line, one below it.', 'Twee boë van A af: een bo die lyn, een onder dit.'],
    [AB + fa(BLUE) + fb(SUN) + dots([P, Q]), 'The arcs from B cross the first ones in two places.', 'Die boë van B af sny die eerstes op twee plekke.'],
    [AB + fa(BLUE) + fb(BLUE) + line([170, 40], [170, 256]) + sq(O, P, B, 17) + dots([P, Q]) + same(A, O) + same(O, B) + t(120, 184, '4 cm', 20) + t(220, 184, '4 cm', 20), 'The yellow line makes 90° with AB and goes through its middle.', 'Die geel lyn maak 90° met AB en gaan deur die middel daarvan.']
  ])];
}
/* 5.5 A square and an equilateral triangle */
{
  const A = [90, 226], B = [250, 226], C = [250, 66], D = [90, 66], ab = seg(A, B, 5) + dots([A, B]) + t(72, 244, 'A', 20) + t(268, 244, 'B', 20) + t(170, 253, '5 cm', 20), ra = sq(A, B, D, 16) + sq(B, A, C, 16), cd = dots([C, D]) + t(268, 66, 'C', 20) + t(72, 66, 'D', 20);
  const a = [80, 226], b = [260, 226], T = [170, 226 - 90 * Math.sqrt(3)], base = seg(a, b, 5) + dots([a, b]) + t(62, 244, 'A', 20) + t(278, 244, 'B', 20) + t(170, 253, '6 cm', 20);
  X['m7-505'] = [S([
    [ab, 'Start with the side AB.', 'Begin by die sy AB.'],
    [ab + dash(A, [90, 40]) + dash(B, [250, 40]) + ra, 'A right angle at A and one at B.', "'n Regte hoek by A en een by B."],
    [ab + dash(A, [90, 40]) + dash(B, [250, 40]) + ra + line(A, D) + line(B, C) + cd + t(121, 152, '5 cm', 20, SUN) + t(219, 152, '5 cm', 20, SUN), 'Measure 5 cm along both new arms.', 'Meet 5 cm langs albei nuwe bene.'],
    [pol([A, B, C, D], LIT, SUN) + ab + ra + cd + t(170, 54, '5 cm', 20), 'DC closes the square. It must also be 5 cm.', 'DC maak die vierkant toe. Dit moet ook 5 cm wees.']
  ]), S([
    [pol([a, b, T], WASH) + same(a, b) + same(b, T) + same(T, a), 'The same mark on every side: the sides are equal.', 'Dieselfde merkie op elke sy: die sye is gelyk.'],
    [base, 'Start with the side AB.', 'Begin by die sy AB.'],
    [base + arc(...a, 180, 44, 76, BLUE) + arc(...b, 180, 104, 136, SUN), 'Blue comes from A and yellow from B, both with 6 cm.', 'Blou kom van A af en geel van B af, albei met 6 cm.'],
    [pol([a, b, T], LIT, SUN) + corner([a, b, T], 0, BLUE, '60°', 28) + corner([a, b, T], 1, BLUE, '60°', 28) + corner([a, b, T], 2, BLUE, '60°', 28) + base + dot(T) + t(170, 52, 'C', 20) + t(98, 142, '6 cm', 20) + t(242, 142, '6 cm', 20), 'Three sides of 6 cm and three angles of 60°.', 'Drie sye van 6 cm en drie hoeke van 60°.']
  ])];
}
/* 6 Lines, triangles, quadrilaterals and circles */
{
  const A = [60, 74], B = [280, 74], C = [280, 214], D = [60, 214], q = [A, B, C, D], sg = q.map((v, i) => sq(v, q[(i + 1) % 4], q[(i + 3) % 4], 16)).join(''), nm = names(q, 'ABCD');
  X['m7-601'] = [S([
    [pol(q, WASH) + sg + nm, 'A rectangle has four right angles.', "'n Reghoek het vier regte hoeke."],
    [pol(q, WASH) + line(A, B) + line(D, C) + line(A, D, BLUE) + line(B, C, BLUE) + nm + under('AB ∥ DC, AD ∥ BC'), 'The two yellow sides are parallel, and so are the two blue ones.', 'Die twee geel sye is ewewydig, en die twee bloues ook.'],
    [pol(q, WASH) + q.map((v, i) => sq(v, q[(i + 1) % 4], q[(i + 3) % 4], 24, SUN)).join('') + nm + under('AB ⊥ BC'), 'Sides that meet are perpendicular, at every corner.', 'Sye wat ontmoet, is loodreg, by elke hoek.']
  ])];
  const T = [[90, 66], [250, 226], [90, 226]], tr = (a, b) => pol(T, WASH) + (a ? line(T[0], T[2]) + line(T[1], T[2]) : '') + sq(T[2], T[0], T[1], b ? 26 : 18, b ? SUN : CREAM) + same(T[0], T[2]) + same(T[1], T[2]) + names(T, 'ABC');
  X['m7-602'] = [S([
    [tr(), 'Look at the marks on the sides, and at the corners.', 'Kyk na die merkies op die sye, en na die hoeke.'],
    [tr(1) + under('BC = AC'), 'Two equal sides: isosceles.', 'Twee gelyke sye: gelykbenig.'],
    [tr(0, 1) + under('Ĉ = 90°'), 'The little square shows a right angle.', "Die klein vierkantjie wys 'n regte hoek."],
    [tr(1, 1), 'Both together: two equal sides and a right angle.', "Albei saam: twee gelyke sye en 'n regte hoek."]
  ])];
  const shp = [[[22, 100], [122, 100], [148, 40], [48, 40]], [[196, 100], [318, 100], [318, 40], [196, 40]], [[30, 230], [110, 230], [140, 155.8], [60, 155.8]], [[212, 232], [292, 232], [292, 152], [212, 152]]], card = (on) => shp.map((s, i) => { const f = on.includes(i); return `<g opacity="${f ? 1 : .28}">${pol(s, f ? LIT : WASH, f ? SUN : CREAM) + (i % 2 ? sq(s[0], s[1], s[3], 12) + sq(s[2], s[1], s[3], 12) : '') + (i > 1 ? s.map((v, k) => same(v, s[(k + 1) % 4])).join('') : same(s[0], s[1]) + same(s[2], s[3]) + same(s[1], s[2], 2) + same(s[3], s[0], 2))}</g>`; }).join('');
  X['m7-603'] = [S([
    [card([0, 1, 2, 3]), 'All four have two pairs of parallel sides.', 'Al vier het twee pare ewewydige sye.'],
    [card([2, 3]), 'Only the two at the bottom have four equal sides.', 'Net die twee onderstes het vier gelyke sye.'],
    [card([2]), 'Without right angles only the rhombus is left.', 'Sonder regte hoeke bly net die ruit oor.']
  ])];
  const bk = rect(50, 80, 240, 120, WASH), c2 = f => c(110, 140, 58, f, CREAM, 3) + c(230, 140, 58, f, CREAM, 3) + dots([[110, 140], [230, 140]]), l18 = t(170, 232, '18 cm', 22);
  X['m7-604'] = [S([
    [bk + c2('#ffcb4533') + l18, 'Two equal circles fill the length of the box.', 'Twee gelyke sirkels vul die lengte van die boks.'],
    [bk + c2('#ffcb4533') + line([52, 140], [168, 140]) + line([172, 140], [288, 140], BLUE) + dots([[110, 140], [230, 140]]) + t(110, 126, '9 cm', 20, SUN) + t(230, 126, '9 cm', 20, BLUE) + l18 + under('18 ÷ 2 = 9'), 'Each circle takes half of the length.', 'Elke sirkel vat die helfte van die lengte.'],
    [bk + c2('#ffcb4533') + line([110, 140], [168, 140]) + dot([110, 140]) + t(139, 126, '4,5', 20, SUN) + l18 + under('9 ÷ 2 = 4,5'), 'From the middle to the edge is half of a diameter.', "Van die middel na die rand is die helfte van 'n middellyn."]
  ])];
  const R = (x, w, h, a, b, on, f, e) => rect(x, 222 - h, w, h, f, e) + (on & 1 ? line([x, 222], [x, 222 - h]) : '') + (on & 2 ? line([x, 222], [x + w, 222]) : '') + t(x + w / 2, 247, b, 20) + t(x - 8 - a.length * 5, 229 - h / 2, a, 20), sim = (on, u) => R(34, 72, 48, '4', '6', on) + R(148, 180, 120, '10', '15', on, LIT, CREAM) + (u ? under(u) : '');
  const trap = (on, u) => R(40, 108, 72, '4', '6', on) + R(182, 144, 108, '6', '8', on, LIT, CREAM) + (u ? under(u) : '');
  X['m7-605'] = [S([
    [sim(1, '10 ÷ 4 = 2,5'), 'Compare the two short sides.', 'Vergelyk die twee kort sye.'],
    [sim(2, '15 ÷ 6 = 2,5'), 'Compare the two long sides.', 'Vergelyk die twee lang sye.'],
    [sim(0, '2,5 = 2,5'), 'Both sides are 2,5 times as long: the same shape, only bigger.', 'Albei sye is 2,5 keer so lank: dieselfde vorm, net groter.']
  ]), S([
    [trap(0, '4 + 2 = 6, 6 + 2 = 8'), 'Both sides are 2 cm longer.', 'Albei sye is 2 cm langer.'],
    [trap(3, '1,5 ≠ 1,33…'), 'The short side became 1,5 times as long. The long side did not.', 'Die kort sy het 1,5 keer so lank geword. Die lang sy nie.'],
    [trap(0, '4 : 6 ≠ 6 : 8'), 'The right one is closer to a square than the left one.', "Die regterkantste een is nader aan 'n vierkant as die linkerkantste een."]
  ])];
  const k = [[170, 46], [238, 119], [170, 252], [102, 119]], kt = (i, L) => pol(k, WASH) + (i === 1 || i === 3 ? line(k[0], k[1]) + line(k[0], k[3]) : '') + (i === 2 || i === 3 ? line(k[1], k[2], BLUE) + line(k[2], k[3], BLUE) : '') + same(k[0], k[1]) + same(k[3], k[0]) + same(k[1], k[2], 2) + same(k[2], k[3], 2) + t(170, 34, 'A', 20) + t(256, 125, 'B', 20) + t(188, 268, 'C', 20) + t(84, 125, 'D', 20) + t(232, 74, '2,5', 20) + t(108, 74, L[0], 20, SUN) + t(238, 194, '4,5', 20) + t(100, 194, L[1], 20, BLUE);
  X['m7-606'] = [S([
    [kt(0, ['?', '?']), 'Two sides are known. The marks show which sides are equal.', 'Twee sye is bekend. Die merkies wys watter sye gelyk is.'],
    [kt(1, ['2,5', '?']), 'The two yellow sides meet at A.', 'Die twee geel sye ontmoet by A.'],
    [kt(2, ['2,5', '4,5']), 'The two blue sides meet at C.', 'Die twee blou sye ontmoet by C.'],
    [kt(3, ['2,5', '4,5']) + t(278, 270, '14 cm', 23, SUN), 'All the way around: two yellow and two blue sides.', 'Reg rondom: twee geel en twee blou sye.']
  ])];
}
/* 11.1 to 11.3 Perimeter and area */
{
  const oc = ngon(8, 170, 132, 108, 22.5), og = (on, u) => pol(oc, WASH) + (on ? oc.map((v, i) => line(v, oc[(i + 1) % 8])).join('') : '') + oc.map((v, i) => same(v, oc[(i + 1) % 8])).join('') + t(170, 210, '17 cm', 20) + (u ? under(u) : '');
  const a = (L, u, on) => rect(56, 82, 228, 120, WASH) + (on & 1 ? line([56, 202], [284, 202]) : '') + (on & 2 ? line([284, 82], [284, 202], BLUE) : '') + t(170, 230, '16 cm', 21) + t(304, 150, L, 22, BLUE) + t(170, 150, 'P = 54 cm', 23) + (u ? under(u) : '');
  X['m7-1101'] = [S([
    [og(), 'One side is known: 17 cm.', 'Een sy is bekend: 17 cm.'],
    [og(1), 'The eight marks are the same, so the eight sides are equal.', 'Die agt merkies is dieselfde, so die agt sye is gelyk.'],
    [og(1, '8 × 17 = 136'), 'Eight times one side is all the way around.', 'Agt keer een sy is reg rondom.']
  ]), S([
    [a('b'), 'The perimeter and the length are known. The width b is not.', 'Die omtrek en die lengte is bekend. Die breedte b is nie.'],
    [a('b', '16 + b = 27', 3), 'One length and one width are half of the perimeter.', 'Een lengte en een breedte is die helfte van die omtrek.'],
    [a('11', '27 − 16 = 11', 2), 'Take the length away. What is left is the width.', 'Trek die lengte af. Wat oorbly, is die breedte.']
  ])];
  const s = (l, u, e) => rect(90, 56, 160, 160, LIT, e || CREAM) + t(170, 144, '225 cm²', 25) + t(170, 243, l, 21) + t(l.length > 1 ? 291 : 272, 143, l, 21) + (u ? under(u) : '');
  const two = (n, u) => `<g opacity="${n === 1 ? .35 : 1}">` + rect(26, 56, 288, 32, LIT, n === 0 ? SUN : CREAM) + t(170, 80, '9 m²', 20) + t(170, 112, '9 m', 19) + t(320, 46, '1 m', 18, CREAM, 'end') + `</g><g opacity="${n === 0 ? .35 : 1}">` + rect(106, 124, 128, 128, WASH, n === 1 ? SUN : CREAM) + t(170, 196, '25 m²', 24) + t(262, 194, '5 m', 19) + t(78, 194, '5 m', 19) + '</g>' + under(u);
  X['m7-1102'] = [S([
    [s('l'), 'Only the area inside the square is known.', 'Net die oppervlakte binne die vierkant is bekend.'],
    [s('15 cm', '15 × 15 = 225'), 'The two sides are equal, and their product is 225.', 'Die twee sye is gelyk, en hulle produk is 225.'],
    [s('15 cm', '4 × 15 = 60', SUN), 'Now the way around: four sides of 15 cm.', 'Nou die pad rondom: vier sye van 15 cm.']
  ]), S([
    [two(0, '9 + 1 + 9 + 1 = 20'), 'Long and narrow: 20 m around, but little space inside.', 'Lank en smal: 20 m rondom, maar min plek binne.'],
    [two(1, '4 × 5 = 20'), 'The square is also 20 m around, with much more space inside.', 'Die vierkant is ook 20 m rondom, met baie meer plek binne.'],
    [two(2, '20 = 20, 9 ≠ 25'), 'The same way around, but not the same space inside.', 'Dieselfde pad rondom, maar nie dieselfde plek binne nie.']
  ])];
  const T = [[60, 214], [280, 214], [120, 82]], h = (s, u) => pol(T, WASH) + dash(T[2], [120, 214], SUN) + sq([120, 214], T[2], T[1], 15) + t(170, 241, '10 cm', 20) + t(126 + s.length * 6, 164, s, 21, SUN) + t(206, 202, '30 cm²', 19) + (u ? under(u) : '');
  X['m7-1103'] = [S([
    [h('h'), 'The area is written inside. The height h is not known.', 'Die oppervlakte staan binne. Die hoogte h is nie bekend nie.'],
    [h('h', '5 × h = 30'), 'Half of 10 is 5, so 5 times the height is 30.', 'Die helfte van 10 is 5, so 5 keer die hoogte is 30.'],
    [h('6 cm', '5 × 6 = 30'), 'The height is 6 cm.', 'Die hoogte is 6 cm.']
  ]), S([
    [right(6, 8, '6', '8', '10', { ca: CREAM, cb: CREAM, cc: CREAM }), 'Three sides, but you need only two of them.', 'Drie sye, maar jy het net twee van hulle nodig.'],
    [right(6, 8, '6', '8', '10', { cc: CREAM }) + line([70, 72], [70, 222]) + line([70, 222], [270, 222]), 'The yellow sides meet at the right angle.', 'Die geel sye ontmoet by die regte hoek.'],
    [right(6, 8, '6', '8', '10', { f: LIT, cc: M.DIM }) + under('½ × 6 × 8 = 24'), 'The yellow sides are the base and the height.', 'Die geel sye is die basis en die hoogte.']
  ])];
}
/* 11.4 The L-shape, 11.5 Units of area */
{
  const L = [[60, 232], [280, 232], [280, 144], [192, 144], [192, 78], [60, 78]], el = (m, o) => up(pol(L, WASH, o ? SUN : CREAM, o ? 7 : 4) + dash([60, 144], [192, 144]) + t(126, 202, 'A', 22) + t(126, 118, 'B', 22) + t(170, 258, '10 m', 20) + t(306, 195, '4 m', 20) + t(126, 66, '6 m', 20) + t(34, 162, '7 m', 20) + (m ? t(236, 170, m[0], 20, SUN) + t(216, 116, m[1], 20, SUN) : ''));
  X['m7-1104'] = [S([
    [el(0, 1), 'The yellow line is the perimeter. The dashed line is inside.', 'Die geel lyn is die omtrek. Die stippellyn is binne.'],
    [el(['4 m', '3 m']) + under('10 − 6 = 4, 7 − 4 = 3'), 'Compare with the full length and the full height.', 'Vergelyk met die volle lengte en die volle hoogte.'],
    [el(['4 m', '3 m'], 1) + under('34 m'), 'All six outside sides, added together.', 'Al ses buitesye, saamgetel.']
  ])];
  const un = (a, b, u, g) => rect(80, 38, 180, 180, WASH, SUN) + (g ? Array.from({ length: 9 }, (_, i) => seg([98 + i * 18, 38], [98 + i * 18, 218], 1.5, '#ffffff66') + seg([80, 56 + i * 18], [260, 56 + i * 18], 1.5, '#ffffff66')).join('') : '') + rr(128, 106, 84, 44, SUN, 8) + t(170, 136, a, 25, INK) + t(170, 245, b, 20) + under(u);
  const tile = (x, y, z) => rect(x, y, z, z, '#ffcb45', INK), fl = (n, u) => rect(54, 34, 232, 202, WASH) + Array.from({ length: n }, (_, i) => r(55.7 + i % 23 * 10, 35.7 + (i / 23 | 0) * 10, 8.6, 8.6, SUN)).join('') + under(u);
  X['m7-1105'] = [S([
    [un('1 cm²', '1 cm = 10 mm', '10 × 10 = 100', 1), 'One square centimetre holds 100 square millimetres.', 'Een vierkante sentimeter hou 100 vierkante millimeter.'],
    [un('1 m²', '1 m = 100 cm', '100 × 100 = 10 000'), 'One square metre holds 10 000 square centimetres, so multiply.', 'Een vierkante meter hou 10 000 vierkante sentimeter, so vermenigvuldig.'],
    [un('1 m²', '100 cm = 1 m', '10 000 cm² = 1 m²'), 'Every 10 000 square centimetres make one square metre, so divide.', 'Elke 10 000 vierkante sentimeter maak een vierkante meter, so deel.']
  ]), S([
    [rect(24, 56, 196, 150, WASH) + t(122, 139, '18,4 m²', 25) + tile(256, 146, 60) + t(286, 230, '20 cm', 18), 'The floor is in square metres and the tile in centimetres.', 'Die vloer is in vierkante meter en die teël in sentimeter.'],
    [rect(24, 56, 196, 150, LIT, SUN) + t(122, 128, '184 000', 25) + t(122, 156, 'cm²', 22) + tile(256, 146, 60) + t(286, 230, '20 cm', 18) + under('18,4 × 10 000 = 184 000'), 'First write the floor in square centimetres.', 'Skryf eers die vloer in vierkante sentimeter.'],
    [tile(100, 56, 140) + t(170, 136, '400 cm²', 24, INK) + t(170, 226, '20 cm', 21) + t(276, 133, '20 cm', 21) + under('20 × 20 = 400'), 'Now one tile, also in square centimetres.', 'Nou een teël, ook in vierkante sentimeter.'],
    [fl(460, '184 000 ÷ 400 = 460'), 'How many times does one tile fit into the floor?', 'Hoeveel keer pas een teël in die vloer?']
  ])];
}
/* 12 Surface area and volume */
{
  const cube = (n, s = 118, f = '') => box(120 - s / 2, 226, s, s, s) + t(120, 251, n, 21) + t(120 - s / 2 - 12 - n.length * 5, 233 - s / 2, n, 21) + t(120 + s * .75 + 17 + n.length * 4, 236 - s * .2, n, 21) + f;
  const open = (() => { const a = [[90, 230], [212, 230], [212, 108], [90, 108]], b = a.map(v => [v[0] + 60, v[1] - 50]); return pol([a[3], b[3], b[2], a[2]], '#1f6fa8', INK, 2) + pol([b[3], b[2], [212, 108], [150, 108]], '#164f79', INK, 2) + pol(a, BLUE, INK, 2) + pol([a[1], b[1], b[2], a[2]], '#1f6fa8', INK, 2) + pol([a[3], b[3], b[2], a[2]], 'none', CREAM, 4); })();
  X['m7-1201'] = [S([
    [cube('?') + under('294 cm²'), 'All six faces together are 294 cm². The edge is not known.', 'Al ses vlakke saam is 294 cm². Die rand is nie bekend nie.'],
    [cube('?') + t(120, 175, '49 cm²', 23, INK) + under('294 ÷ 6 = 49'), 'Six equal faces share the 294 cm².', 'Ses gelyke vlakke deel die 294 cm².'],
    [cube('7 cm') + t(120, 175, '49 cm²', 23, INK) + under('7 × 7 = 49'), 'A square of 49 cm² has sides of 7 cm.', "'n Vierkant van 49 cm² het sye van 7 cm."]
  ]), S([
    [open + t(151, 255, '20 cm', 20) + t(56, 176, '20 cm', 20) + t(280, 218, '20 cm', 20), 'The top is open.', 'Die bokant is oop.'],
    [open + under('5 × 400 = 2 000'), 'The bottom and four sides: five squares of 400 cm².', 'Die bodem en vier kante: vyf vierkante van 400 cm².']
  ])];
  /* The room, seen from inside: the back wall, a side wall and the floor. */
  const room = (a, b) => { const F = [[40, 72], [230, 72], [230, 186], [40, 186]], G = [[230, 72], [300, 110], [300, 246], [230, 186]]; return pol([F[3], F[2], G[2], [110, 246]], '#b9813f', INK, 2) + pol(F, a, CREAM, 3) + pol(G, b, CREAM, 3) + t(135, 60, '5 m', 20) + t(282, 86, '4 m', 20) + t(20, 136, '3 m', 17); };
  X['m7-1202'] = [S([
    [room(WASH, WASH) , 'Two of the four walls. The other two are the same size.', 'Twee van die vier mure. Die ander twee is ewe groot.'],
    [room('#ffcb45aa', '#3aa0e8aa') + t(135, 137, '15 m²', 23) + t(265, 160, '12 m²', 18) + under('2 × 15 = 30, 2 × 12 = 24'), 'Two walls of 5 by 3 and two walls of 4 by 3.', 'Twee mure van 5 by 3 en twee mure van 4 by 3.'],
    [room('#ffcb45aa', '#ffcb45aa') + under('30 + 24 = 54'), 'The brown floor is not painted, and neither is the ceiling.', 'Die bruin vloer word nie geverf nie, en die plafon ook nie.']
  ])];
  const hb = (H, u, y) => bx(56, 180, 72, 90, '12', H, '5') + (u ? under(u) : '');
  X['m7-1203'] = [S([
    [cube('6 cm'), 'Every edge is 6 cm.', 'Elke rand is 6 cm.'],
    [cube('6 cm') + under('6 × 6 × 6 = 216'), 'Length times width times height.', 'Lengte keer breedte keer hoogte.']
  ]), S([
    [hb('h'), 'The box holds 360 cm³. The height h is not known.', 'Die boks hou 360 cm³. Die hoogte h is nie bekend nie.'],
    [pol([[56, 222], [236, 222], [281, 184], [101, 184]], LIT, SUN) + dash([56, 222], [56, 150]) + dash([236, 222], [236, 150]) + dash([281, 184], [281, 112]) + dash([101, 184], [101, 112]) + t(168, 210, '60 cm²', 21) + t(146, 247, '12', 20) + t(272, 218, '5', 20) + under('12 × 5 = 60'), 'The base of the box.', 'Die basis van die boks.'],
    [hb('6', '360 ÷ 60 = 6'), 'Divide the volume by the base.', 'Deel die volume deur die basis.']
  ])];
  const uc = (a, b, u) => box(78, 222, 130, 130, 116) + rr(98, 134, 90, 44, SUN, 8) + t(143, 164, a, 24, INK) + t(143, 248, b, 20) + under(u);
  const tank = (h, u) => { const x = 60, w = 170, d = 100, y = 232, H = 164, k = d * .5, m = d * .42, wall = pol([[x, y], [x + w, y], [x + w, y - H], [x, y - H]], 'none', CREAM, 3) + pol([[x, y - H], [x + w, y - H], [x + w + k, y - H - m], [x + k, y - H - m]], 'none', CREAM, 3) + pol([[x + w, y], [x + w + k, y - m], [x + w + k, y - H - m], [x + w, y - H]], 'none', CREAM, 3); return box(x, y, w, 76, d) + (h ? box(x, y - 76, w, 26, d, 'sun') + p('M118 230L130 206L158 200L178 212L184 230Z', '#8f9aa3', INK, 2) + tx2(x - 8, y - 82, '2') : '') + wall + t(x + w / 2, 254, '30', 19) + t(272, 232, '20', 19) + (u ? under(u) : ''); }, tx2 = (x, y, s) => t(x, y, s, 20, SUN, 'end');
  X['m7-1204'] = [S([
    [uc('1 cm³', '1 cm = 10 mm', '10 × 10 × 10 = 1 000'), 'One cubic centimetre holds 1 000 cubic millimetres, so multiply.', 'Een kubieke sentimeter hou 1 000 kubieke millimeter, so vermenigvuldig.'],
    [uc('1 m³', '1 m = 100 cm', '1 000 000 cm³ = 1 m³'), 'Every million cubic centimetres make one cubic metre, so divide.', 'Elke miljoen kubieke sentimeter maak een kubieke meter, so deel.'],
    [uc('1 cm³', '1 cm', '1 cm³ = 1 ml'), 'One cubic centimetre holds one millilitre.', 'Een kubieke sentimeter hou een milliliter.']
  ]), S([
    [tank(1), 'The yellow layer is how much the water rose: 2 cm.', 'Die geel laag is hoeveel die water gestyg het: 2 cm.'],
    [tank(1, '30 × 20 × 2 = 1 200'), 'The layer is a flat box of 30 by 20 by 2.', "Die laag is 'n plat boks van 30 by 20 by 2."],
    [p('M96 214L122 130L190 104L240 146L256 214Z', '#8f9aa3', INK, 3) + t(176, 178, '1 200 cm³', 25, INK), 'The stone pushed exactly as much water away as it is big.', 'Die klip het presies soveel water weggestoot as wat dit groot is.']
  ])];
  const tin = p('M104 96V220A66 18 0 0 0 236 220V96Z', '#c9d3dc', INK, 3) + `<ellipse cx="170" cy="96" rx="66" ry="18" fill="${RED}" stroke="${INK}" stroke-width="3"/>` + p('M106 104A66 18 0 0 0 234 104V138Q224 172 214 138Q196 150 186 130Q170 188 154 136Q138 148 130 130Q116 160 106 130Z', RED, INK, 2) + p('M104 92A66 60 0 0 1 236 92', 'none', '#c9d3dc', 5);
  const open2 = (f, hue) => { const x = 60, y = 226, w = 180, H = 112, k = 55, m = 46; return pol([[x + k, y - H - m], [x + k + w, y - H - m], [x + k + w, y - m], [x + k, y - m]], 'none', CREAM, 3) + box(x, y, w, f, 110, hue) + pol([[x, y], [x + w, y], [x + w, y - H], [x, y - H]], 'none', CREAM, 4) + pol([[x + w, y], [x + w + k, y - m], [x + w + k, y - H - m], [x + w, y - H]], 'none', CREAM, 4) + pol([[x, y - H], [x + k, y - H - m], [x + w + k, y - H - m], [x + w, y - H]], 'none', CREAM, 4); };
  const net = (() => { const f = '#d9a55f', q = (x, y, w, h) => rect(x, y, w, h, f, INK); return q(98, 46, 90, 54) + q(98, 100, 90, 70) + q(98, 170, 90, 54) + q(98, 224, 90, 70) + q(44, 100, 54, 70) + q(188, 100, 54, 70); })();
  X['m7-1205'] = [S([
    [tin + under('cm²'), 'The paint covers the outside of the box.', 'Die verf bedek die buitekant van die boks.'],
    [open2(78) + under('cm³'), 'The water fills the inside.', 'Die water vul die binnekant.'],
    ['<g transform="translate(0 -14)">' + net + '</g>' + t(290, 150, 'cm²', 27, SUN), 'The carton opened up: the cardboard is its surface.', 'Die karton oopgevou: die karton is sy oppervlak.'],
    [open2(50, 'sun') + under('m³'), 'The sand fills the inside.', 'Die sand vul die binnekant.']
  ])];
}
/* 16.1 to 16.3 Slide, reflect, turn */
{
  const Z = 23, ox = 32, oy = 262, P = v => [ox + v[0] * Z, oy - v[1] * Z], grid = Array.from({ length: 13 }, (_, i) => seg([ox + i * Z, oy - 10 * Z], [ox + i * Z, oy], 1.5, '#ffffff38')).join('') + Array.from({ length: 11 }, (_, i) => seg([ox, oy - i * Z], [ox + 12 * Z, oy - i * Z], 1.5, '#ffffff38')).join('');
  const sh = (q, n, f = WASH, s = CREAM) => pol(q.map(P), f, s) + (n ? names(q.map(P), n, 15) : ''), dt = q => q.map(v => dot(P(v))).join(''), L = (v, s, dx = 0, dy = -12, f) => { const a = P(v); return t(a[0] + dx, a[1] + dy, s, 19, f); };
  const A = [[1, 6], [4, 6], [1, 9]], mv = (v, x, y) => [v[0] + x, v[1] + y], B = A.map(v => mv(v, 6, -4)), go = (u, v, f = SUN) => arrow(...P(u), ...P(v), 5, f), AB = L(A[0], 'A', -13, 16) + L(A[1], 'B', 13, 22) + L(A[2], 'C', -13, 0), IM = [["A′", -15, 16], ["B′", 15, 16], ["C′", 16, 0]], im = n => IM.slice(0, n).map((q, i) => L(B[i], q[0], q[1], q[2], SUN)).join('');
  const base = grid + sh(A) + AB, mark = same(P(A[0]), P(A[1])) + same(P(B[0]), P(B[1])) + same(P(A[0]), P(A[2]), 2) + same(P(B[0]), P(B[2]), 2);
  X['m7-1601'] = [S([
    [base + go(A[0], [7, 6]) + go([7, 6], [7, 2]) + dt([B[0]]) + im(1) + t(136, 288, '6 →', 20, SUN) + t(232, 288, '4 ↓', 20, SUN), 'Corner A goes 6 blocks to the right and 4 down.', 'Hoek A gaan 6 blokkies na regs en 4 af.'],
    [base + go(A[1], [10, 6], BLUE) + go([10, 6], [10, 2], BLUE) + dt(B) + im(3), 'B and C move just as far, in the same directions.', 'B en C skuif net so ver, in dieselfde rigtings.'],
    [base + sh(B, 0, LIT, SUN) + dt(B) + im(3), 'Join the three marks: that is the image.', 'Verbind die drie merke: dit is die beeld.'],
    [base + sh(B, 0, LIT, SUN) + mark + im(3), 'The sides are still equally long. The shape only moved.', 'Die sye is steeds ewe lank. Die vorm het net geskuif.']
  ]), S([
    [base + sh(B, 0, LIT, SUN) + im(3) + go(A[0], [7, 6]) + go([7, 6], [7, 2]) + t(136, 288, '6 →', 20, SUN) + t(232, 288, '4 ↓', 20, SUN), 'Count from A to A′: 6 to the right and 4 down.', 'Tel van A na A′: 6 na regs en 4 af.'],
    [base + sh(B, 0, LIT, SUN) + im(3) + seg(P(A[1]), P([7, 6]), 7, RED) + t(P([5.5, 6])[0], P([5.5, 6])[1] - 12, '3', 20, RED), 'The red gap is only 3 blocks. The shape moved 6.', 'Die rooi gaping is net 3 blokkies. Die vorm het 6 geskuif.']
  ])];
  const T = [[6, 8], [2, 7], [3, 3]], R = T.map(v => [12 - v[0], v[1]]), mir = seg(P([6, 0]), P([6, 10]), 6, RED), fold = (x) => T.map(v => [6 - (v[0] - 6) * x, v[1]]);
  X['m7-1602'] = [S([
    [grid + sh(T) + sh(R, 0, LIT, SUN) + mir + dt([T[0]]) + L(T[0], 'A = A′', 42, -10) + L(T[1], 'B', -12, 6) + L(R[1], 'B′', 14, 6) + L(T[2], 'C', -6, 24) + L(R[2], 'C′', 6, 24), 'A is on the red mirror line. Its image is A itself.', 'A is op die rooi spieëllyn. Sy beeld is A self.'],
    [grid + sh(T) + sh(R, 0, LIT, SUN) + mir + dash(P(T[1]), P(R[1])) + dash(P(T[2]), P(R[2])) + dt([T[0]]) + L(T[0], '0', 14, -10) + L([3.6, 7], '4', 0, 20) + L([8.4, 7], '4', 0, 20) + L([4.5, 3], '3', 0, -8) + L([7.5, 3], '3', 0, -8), 'B and C are as far from the line as their images. For A it is 0.', 'B en C is ewe ver van die lyn as hulle beelde. Vir A is dit 0.']
  ]), S([
    [grid + sh(T) + sh(fold(.45), 0, '#ffcb4588', SUN) + mir + p('M196 70Q170 40 128 56', 'none', SUN, 5) + p('M128 56l15 -11l1 18Z', SUN), 'The right side turns over the red line, onto the left side.', 'Die regterkant draai oor die rooi lyn, bo-op die linkerkant.'],
    [grid + sh(T, 0, '#ffcb4566', SUN) + pol(T.map(P), 'none', CREAM, 3, '8 8') + mir, 'Exactly on each other, with nothing sticking out.', 'Presies op mekaar, met niks wat uitsteek nie.']
  ])];
  const O = [6, 5], U = [[7, 6], [10, 6], [9, 9]], turn = (d, q = U) => q.map(v => { const a = -d * RAD, x = v[0] - O[0], y = v[1] - O[1]; return [O[0] + x * Math.cos(a) - y * Math.sin(a), O[1] + x * Math.sin(a) + y * Math.cos(a)]; }), o = dt([O]) + L(O, 'O', -13, 6), V = turn(90);
  const C = [9, 7], D = [8, 2];
  X['m7-1603'] = [S([
    [grid + sh(U, 0, WASH, CREAM) + pol(U.map(P), 'none', SUN, 3, '8 6') + o, 'The dashed line is the copy on the tracing paper.', 'Die stippellyn is die afdruk op die natrekpapier.'],
    [grid + sh(U) + pol(turn(45).map(P), '#ffcb4533', SUN, 3, '8 6') + arc(...P(O), 24, -40, 70, SUN, 4) + arrow(...at(...P(O), -36, 24), ...at(...P(O), -78, 25), 4) + o, 'O stays where it is. Everything else turns around it.', 'O bly waar dit is. Al die ander draai daarom.'],
    [grid + sh(U) + sh(V, 0, LIT, SUN) + dt(V) + o, 'A quarter turn clockwise. Mark the new corners and join them.', "'n Kwartdraai kloksgewys. Merk die nuwe hoeke en verbind hulle."]
  ]), S([
    [grid + go(O, [9, 5], BLUE) + go([9, 5], C, BLUE) + dt([C]) + o + L(C, 'C', 14, -4) + L([7.5, 5], '3', 0, 23, BLUE) + L([9, 6], '2', 13, 7, BLUE), '3 to the right, then 2 up.', '3 na regs, dan 2 op.'],
    [grid + `<g opacity=".45">${go(O, [9, 5], BLUE) + go([9, 5], C, BLUE)}</g>` + go(O, [6, 2]) + dt([C]) + o + L(C, 'C', 14, -4) + L([6, 3.5], '3', -13, 7, SUN), 'The 3 to the right turns into 3 down.', 'Die 3 na regs word 3 af.'],
    [grid + `<g opacity=".45">${go(O, [9, 5], BLUE) + go([9, 5], C, BLUE)}</g>` + go(O, [6, 2]) + go([6, 2], D) + dt([C, D]) + o + L(C, 'C', 14, -4) + L(D, 'C′', 16, 5, SUN) + L([6, 3.5], '3', -13, 7, SUN) + L([7, 2], '2', 0, 23, SUN), 'The 2 up turns into 2 to the right. That is C′.', 'Die 2 op word 2 na regs. Dit is C′.']
  ])];
}
/* 16.4 Symmetry, 16.5 Enlarging */
{
  const A = [60, 78], B = [280, 78], C = [280, 208], D = [60, 208], q = [A, B, C, D], nm = names(q, 'ABCD'), dx = D[0] - B[0], dy = D[1] - B[1], k = ((A[0] - B[0]) * dx + (A[1] - B[1]) * dy) / (dx * dx + dy * dy), E = [2 * (B[0] + k * dx) - A[0], 2 * (B[1] + k * dy) - A[1]], cut = dash(D, B, RED);
  X['m7-1604'] = [S([
    [pol(q, WASH) + cut + nm, 'Is the red line a line of symmetry?', "Is die rooi lyn 'n simmetrielyn?"],
    [pol([A, B, D], LIT, SUN) + pol([B, C, D], WASH) + cut + nm, 'The yellow and the blue triangle are equally big.', 'Die geel en die blou driehoek is ewe groot.'],
    [pol([B, C, D], WASH) + pol([B, D, E], '#ffcb4577', SUN) + cut + dots([C, E]) + t(C[0] + 18, C[1] + 8, 'C', 20) + t(E[0] - 20, E[1] + 8, 'A', 20), 'Folded over: A does not land on C.', 'Omgevou: A val nie op C nie.'],
    [pol(q, WASH) + seg([170, 58], [170, 228], 5, SUN) + seg([40, 143], [300, 143], 5, SUN) + `<g opacity=".5">${cut}</g>` + nm, 'The yellow lines are the lines of symmetry. The red one is not.', 'Die geel lyne is die simmetrielyne. Die rooi een is nie.']
  ])];
  const Z = 17, gr = (x, y, w, h, f, s) => rect(x, y - h * Z, w * Z, h * Z, f, s) + Array.from({ length: w - 1 }, (_, i) => seg([x + (i + 1) * Z, y - h * Z], [x + (i + 1) * Z, y], 1, '#ffffff66')).join('') + Array.from({ length: h - 1 }, (_, i) => seg([x, y - (i + 1) * Z], [x + w * Z, y - (i + 1) * Z], 1, '#ffffff66')).join('');
  const sm = gr(44, 90, 5, 2, WASH) + t(86, 112, '5', 19) + t(30, 80, '2', 19), bg = gr(50, 226, 15, 6, LIT, SUN) + t(177, 250, '15', 20) + t(32, 182, '6', 20);
  const sqs = (a, b, u, n = 1) => { const z = 24; return rect(40, 216 - 2 * z, 2 * z, 2 * z, WASH) + t(40 + z, 242, '2 cm', 19) + (n ? rect(148, 216 - 6 * z, 6 * z, 6 * z, LIT, SUN) + t(148 + 3 * z, 242, '6 cm', 20) : '') + t(40 + z, 223 - z, a, 22) + t(148 + 3 * z, 226 - 3 * z, b, 30) + (n > 1 ? [1, 2].map(i => dash([148 + 2 * z * i, 72], [148 + 2 * z * i, 216], SUN) + dash([148, 72 + 2 * z * i], [292, 72 + 2 * z * i], SUN)).join('') : '') + under(u); };
  X['m7-1605'] = [S([
    [sm + t(230, 80, '× 3', 30, SUN), 'A rectangle of 2 by 5. Each side must become 3 times as long.', "'n Reghoek van 2 by 5. Elke sy moet 3 keer so lank word."],
    [sm + bg + under('2 × 3 = 6, 5 × 3 = 15'), 'The same shape, only bigger.', 'Dieselfde vorm, net groter.'],
    [sm + gr(104, 226, 8, 5, '#e2563f55', RED) + t(172, 250, '8', 20) + t(88, 190, '5', 20) + under('5 : 8 ≠ 2 : 5', RED), 'Adding 3 makes the shape too high for its length.', 'As jy 3 bytel, word die vorm te hoog vir sy lengte.']
  ]), S([
    [sqs('4', '', 'P = 8, A = 4', 0), 'The small square: 8 cm around and 4 cm² inside.', 'Die klein vierkant: 8 cm rondom en 4 cm² binne.'],
    [sqs('4', '36', 'P = 24, A = 36'), 'The big square: 24 cm around and 36 cm² inside.', 'Die groot vierkant: 24 cm rondom en 36 cm² binne.'],
    [sqs('', '', '3 × 3 = 9', 2), 'The small square fits 9 times into the big one.', 'Die klein vierkant pas 9 keer in die groot een.']
  ])];
}
/* 17 Solids */
{
  const pent = ngon(5, 118, 178, 62), hex = ngon(6, 110, 172, 66, 0), P5 = prism(pent, 100, -64, 'green'), sp = pyr(170, 214, 100, 164);
  X['m7-1701'] = [S([
    [P5, 'A pentagon in front and an equal one at the back.', "'n Vyfhoek voor en 'n gelyke een agter."],
    [sp, 'All the triangles meet in one point at the top.', 'Al die driehoeke ontmoet in een punt bo.'],
    [prism(ngon(5, 62, 196, 40), 62, -40, 'green') + pyr(248, 214, 62, 126) + pol(ngon(5, 90, 262, 15), SUN, INK, 2) + rect(236, 250, 25, 25, SUN, INK), 'The base in yellow under each solid gives the first name.', 'Die basis in geel onder elke vorm gee die eerste naam.']
  ]), S([
    [box(82, 226, 120, 120, 120), 'Six equal squares. You see three of them.', 'Ses gelyke vierkante. Jy sien drie van hulle.'],
    [box(24, 218, 80, 80, 80) + box(160, 218, 104, 66, 80, 'sun'), 'Both have six faces with right angles. In the cube they are all equal.', 'Albei het ses vlakke met regte hoeke. In die kubus is hulle almal gelyk.']
  ])];
  const back = hex.map(v => [v[0] + 120, v[1] - 50]), H = prism(hex, 120, -50, 'green'), wire = (e) => hex.map((v, i) => seg(v, hex[(i + 1) % 6], e ? 6 : 4, e ? SUN : CREAM) + seg(back[i], back[(i + 1) % 6], e ? 6 : 4, e ? BLUE : CREAM) + seg(v, back[i], e ? 6 : 4, e ? RED : CREAM)).join('');
  X['m7-1702'] = [S([
    [H + hex.map((v, i) => { const m = [(v[0] + hex[(i + 1) % 6][0]) / 2, (v[1] + hex[(i + 1) % 6][1]) / 2]; return t(110 + (m[0] - 110) * .74, 179 + (m[1] - 172) * .74, i + 1, 18, INK); }).join('') + under('n = 6'), 'The base is a hexagon: six sides.', "Die basis is 'n seshoek: ses sye."],
    [H + under('6 + 2 = 8'), 'Six rectangles around, and a hexagon at each end.', "Ses reghoeke rondom, en 'n seshoek aan elke kant."],
    [wire() + hex.concat(back).map(v => dot(v, SUN, 8)).join('') + under('2 × 6 = 12'), 'Six corners in front and six at the back.', 'Ses hoekpunte voor en ses agter.'],
    [wire(1) + under('3 × 6 = 18'), 'Six yellow, six blue and six red edges.', 'Ses geel, ses blou en ses rooi rande.']
  ]), S([
    [box(24, 206, 84, 84, 84) + pyr(248, 206, 66, 120), 'A cube and a square pyramid. Count, then calculate.', "'n Kubus en 'n vierkantige piramide. Tel, en bereken dan."],
    [box(82, 222, 116, 116, 116) + under('6 + 8 − 12 = 2'), '6 faces, 8 vertices and 12 edges.', '6 vlakke, 8 hoekpunte en 12 rande.'],
    [pyr(170, 208, 96, 156) + under('5 + 5 − 8 = 2'), '5 faces, 5 vertices and 8 edges.', '5 vlakke, 5 hoekpunte en 8 rande.'],
    [H + under('8 + 12 − 18 = 2'), 'It works for the hexagonal prism too.', 'Dit werk ook vir die seshoekige prisma.']
  ])];
  const u = 20, X0 = 78, Y0 = 108, n = (k, lab) => { const f = [SUN, BLUE, '#f39a72'], q = [[0, 0, 5, 3, 0, 1], [0, -2, 5, 2, 1, 2], [0, 3, 5, 2, 1, 2], [-2, 0, 2, 3, 2, 2], [5, 0, 2, 3, 2, 2], [0, 5, 5, 3, 0, 3]]; return q.filter(v => v[5] <= k).map(v => rect(X0 + v[0] * u, Y0 + v[1] * u, v[2] * u, v[3] * u, f[v[4]], INK) + (lab ? t(X0 + (v[0] + v[2] / 2) * u, Y0 + (v[1] + v[3] / 2) * u + 7, [15, 10, 6][v[4]], 19, INK) : '')).join(''); };
  const big = s => `<g transform="translate(-6 -14) scale(1.08)">${s}</g>`;
  X['m7-1703'] = [S([
    [bx(62, 170, 68, 102, '5', '2', '3'), 'Every face has an equal one opposite it.', 'Elke vlak het \'n gelyke een oorkant hom.'],
    [big(n(1) + t(128, 145, '5 × 3', 20, INK)), 'This is the bottom of the box.', 'Dit is die onderkant van die boks.'],
    [big(n(3)), 'Four sides around the base, and the top on one of them.', 'Vier kante om die basis, en die bokant aan een van hulle.'],
    [big(n(3, 1)) + t(286, 226, '62 cm²', 24, SUN), 'The three sizes are 15, 10 and 6. Each comes twice.', 'Die drie groottes is 15, 10 en 6. Elkeen kom twee keer voor.']
  ]), S([
    [rect(130, 104, 80, 80, SUN, INK) + pol([[130, 104], [210, 104], [170, 24]], BLUE, INK) + pol([[210, 104], [210, 184], [290, 144]], BLUE, INK) + pol([[210, 184], [130, 184], [170, 264]], BLUE, INK) + pol([[130, 184], [130, 104], [50, 144]], BLUE, INK), 'The four points come together at the top.', 'Die vier punte kom bo bymekaar.'],
    [rect(50, 98, 80, 100, BLUE, INK) + rect(130, 98, 80, 100, BLUE, INK) + rect(210, 98, 80, 100, BLUE, INK) + pol([[130, 98], [210, 98], [170, 28.7]], SUN, INK) + pol([[130, 198], [210, 198], [170, 267.3]], SUN, INK), 'A row of three rectangles with a triangle at each end.', "'n Ry van drie reghoeke met 'n driehoek aan elke kant."],
    [prism([[50, 224], [170, 224], [110, 120]], 120, -68, 'sun'), 'Folded up: a triangular prism.', "Toegevou: 'n driehoekige prisma."]
  ])];
}
})();
