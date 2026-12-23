// Civil analytical (Gr 10-12): three more exam-style drawings with questions answered one at a time:
// a floor plan, a foundation detail and a sloping site with contours and drainage.
// Runs after civil-analytical-more.data.js. Labels on the drawings are bilingual, as in the exam.
(function (global) {
  'use strict';
  const C = global.CONSTRUCTIONS, ORDER = global.CONSTRUCTION_ORDER;
  const L = (p1, p2, lt) => ({ kind: 'line', p1, p2, lineType: lt || 'A' });
  const lbl = (at, text, opts) => Object.assign({ kind: 'label', at, text, size: 2.5, anchor: 'middle', color: '#e8eaf2' }, opts || {});
  const YEL = { color: '#fde047' }, GREY = { color: '#94a3b8' };
  const circ = (c, r, lt) => ({ kind: 'circle', center: c, r, lineType: lt || 'A' });
  const pl = (pts, lt) => ({ kind: 'polyline', points: pts, lineType: lt || 'A' });
  const poly = (pts, lt) => ({ kind: 'polygon', points: pts, lineType: lt || 'A' });
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const dim = (p1, p2, offset, text) => ({ kind: 'dimension', p1, p2, offset, text });
  const rad = d => d * Math.PI / 180;
  function hatch(pts, sp, dir) {
    const f = p => p[0] * dir + p[1], ks = pts.map(f), out = [];
    for (let k = Math.ceil(Math.min(...ks) / sp) * sp + 0.37; k < Math.max(...ks); k += sp) {
      const xs = [];
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = f(p) - k, b = f(q) - k; if ((a < 0) !== (b < 0)) { const t = a / (a - b); xs.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } });
      xs.sort((a, b) => a[0] - b[0]);
      for (let i = 0; i + 1 < xs.length; i += 2) out.push(L(xs[i], xs[i + 1], 'C'));
    }
    return out;
  }
  const north = c => [circ(c, 6, 'B'), poly([[c[0], c[1] - 9], [c[0] + 2.2, c[1] + 2], c, [c[0] - 2.2, c[1] + 2]]), lbl([c[0], c[1] - 11], 'N', { size: 3.4 })];
  // the drawing first, then one question per step, each with a numbered ring on the feature
  function paper(id, title, scale, summary, prompt, given, mid, drawing, Q) {
    const steps = [{ instruction: given, calloutAt: mid, reveals: drawing },
      ...Q.map(([q, a, at], i) => ({ instruction: 'QUESTION ' + (i + 1) + ': ' + q + '  ANSWER: ' + a, calloutAt: at, reveals: [circ(at, 4, 'B'), lbl([at[0] + 5.5, at[1] - 3.5], String(i + 1), Object.assign({}, YEL, { size: 3.2 }))] }))];
    C[id] = { id, title, scale, summary, workbookPrompt: prompt, printLayout: 'full', steps: steps.map((s, i) => Object.assign({ id: i + 1 }, s)) };
    ORDER.push(id);
  }

  // ═══ 1. Floor plan of a garden cottage, 1:100 (1 m = 10 mm) ═══
  (function () {
    const P = (x, y) => [50 + 10 * x, 40 + 10 * y];
    const wall = (x0, y0, x1, y1) => { const r = rect(...P(x0, y0), ...P(x1, y1)); return [poly(r), ...hatch(r, 1.5, 1)]; };
    const winH = (x0, x1, y0, y1) => [L(P(x0, y0), P(x1, y0), 'B'), L(P(x0, y1), P(x1, y1), 'B'), L(P(x0, (y0 + y1) / 2), P(x1, (y0 + y1) / 2), 'B')];
    const winV = (y0, y1, x0, x1) => [L(P(x0, y0), P(x0, y1), 'B'), L(P(x1, y0), P(x1, y1), 'B'), L(P((x0 + x1) / 2, y0), P((x0 + x1) / 2, y1), 'B')];
    const door = (hinge, w, a0, a1) => { const e = a => [hinge[0] + w * Math.cos(rad(a)), hinge[1] - w * Math.sin(rad(a))]; return [L(P(...hinge), P(...e(a1))), pl(Array.from({ length: 13 }, (_, i) => P(...e(a0 + (a1 - a0) * i / 12))), 'B')]; };
    const W = 0.23, I0 = 5.4, I1 = 5.51;
    const tag = (x, y, t) => lbl(P(x, y), t, { size: 2.2 });
    const drawing = [
      // outer walls (openings left out), then the inner walls
      ...wall(0, 0, 1.5, W), ...wall(3, 0, 7.2, W), ...wall(7.8, 0, 10, W), ...wall(0, 7 - W, 2, 7), ...wall(2.9, 7 - W, 10, 7),
      ...wall(0, W, W, 2.4), ...wall(0, 4.2, W, 7 - W), ...wall(10 - W, W, 10, 4), ...wall(10 - W, 5.8, 10, 7 - W),
      ...wall(I0, W, I1, 1.4), ...wall(I0, 2.2, I1, 3.2), ...wall(I0, 4, I1, 7 - W), ...wall(I1, 2.6, 10 - W, 2.71),
      ...winH(1.5, 3, 0, W), ...winH(7.2, 7.8, 0, W), ...winV(2.4, 4.2, 0, W), ...winV(4, 5.8, 10 - W, 10),
      ...door([2, 7 - W], 0.9, 0, 90), ...door([I1, 1.4], 0.8, 270, 360), ...door([I1, 4], 0.8, 90, 0),
      // fittings
      poly(rect(...P(0.4, 0.3), ...P(3.6, 0.9)), 'B'), poly(rect(...P(1.8, 0.4), ...P(2.4, 0.8)), 'B'),
      poly(rect(...P(8.95, 0.35), ...P(9.65, 2.1)), 'B'), circ(P(9.3, 0.6), 0.5, 'B'), poly(rect(...P(7.9, 0.28), ...P(8.35, 0.48)), 'B'), circ(P(8.12, 0.75), 2.2, 'B'), poly(rect(...P(6.3, 0.28), ...P(6.85, 0.68)), 'B'), circ(P(6.57, 0.48), 1.2, 'B'),
      lbl(P(2.8, 4.6), 'OPEN-PLAN LIVING / OOPPLANLEEFAREA', { size: 2.2 }), lbl(P(2.6, 1.7), 'KITCHEN / KOMBUIS', { size: 2.2 }), lbl(P(7.6, 1.75), 'BATHROOM / BADKAMER', { size: 1.9 }), lbl(P(7.7, 5.2), 'BEDROOM / SLAAPKAMER', { size: 2.2 }),
      tag(2.25, -0.35, 'W1'), tag(7.5, -0.35, 'W3'), tag(-0.45, 3.4, 'W2'), tag(10.45, 5, 'W4'), tag(3.2, 6.5, 'D1'), tag(6.75, 2.3, 'D2'), tag(6.7, 3.5, 'D3'),
      // section plane, dimensions, north point and title
      L(P(4.2, -1.1), P(4.2, 8.1), 'centre'), ...[[-1.1, 'A'], [8.1, 'A']].flatMap(([y, t]) => [L(P(4.2, y), P(4.7, y), 'B'), pl([P(4.55, y - 0.1), P(4.7, y), P(4.55, y + 0.1)], 'B'), lbl(P(4.95, y + 0.1), t, Object.assign({}, YEL, { size: 3 }))]),
      dim(P(0, 7), P(10, 7), 18, '10 000'), dim(P(10, 7), P(10, 0), 16, '7 000'), dim(P(I1, 6.4), P(10 - W, 6.4), 0, '4 260'), dim(P(9.2, 6.77), P(9.2, 2.71), 0, '4 060'),
      ...north([176, 44]), lbl(P(5, 9.9), 'FLOOR PLAN / VLOERPLAN · SCALE / SKAAL 1:100', Object.assign({}, YEL, { size: 3 })),
    ];
    paper('analytical-cottage-plan', 'Analytical: Floor Plan of a Garden Cottage', '1:100',
      'An exam-style floor plan with a kitchen, bathroom and bedroom: read the walls, doors, windows, fittings and section plane, and calculate areas.',
      'Study the floor plan of the garden cottage and answer the questions on the scale, the areas, the walls, the doors and windows, the fittings, the orientation and the section plane.',
      'GIVEN: the floor plan of a garden cottage at 1:100. Study it, then answer the questions one at a time. (Each answer is shown with the feature it refers to.)', P(3, 5.5), drawing, [
      ['How many external doors are there, and in which wall?', 'One: door D1, in the south wall.', P(2.45, 6.7)],
      ['What is the total floor area of the cottage, measured over the outside walls?', '10 m × 7 m = 70 m².', P(5, 8.8)],
      ['How thick are the outside walls and the inside walls?', 'Outside walls 230 mm (they measure 2.3 mm on the plan); inside walls 110 mm.', P(0.1, 6)],
      ['Calculate the floor area of the bedroom, to one decimal place.', '4.26 m × 4.06 m = 17.3 m².', P(7.7, 4.6)],
      ['Which window faces west, and what is its real width? Measure it.', 'Window W2. It measures 18 mm on the plan: 18 × 100 = 1 800 mm.', P(0.1, 2.8)],
      ['Which window is the smallest, and why is that suitable for the room?', 'Window W3 in the bathroom, 600 mm wide: a small window gives light and fresh air but keeps the room private.', P(7.5, 0.1)],
      ['Name the three sanitary fittings in the bathroom.', 'A wash basin, a water closet (toilet) and a bath.', P(8.12, 0.7)],
      ['Which fitting is under window W1?', 'The kitchen sink, in the worktop.', P(2.1, 0.6)],
      ['Into which room does door D3 open?', 'Into the bedroom: the arc shows the path of the door.', P(6, 3.6)],
      ['What does the chain line A-A show, and in which direction do you look?', 'The cutting plane for section A-A. The arrows point to the right, so you look east.', P(4.2, 7.7)],
      ['Which rooms are cut by section A-A?', 'The open-plan living area and the kitchen.', P(4.2, 2.6)],
      ['On which side of the house does the kitchen window face, and does it get winter sun?', 'North. In South Africa the winter sun shines from the north, so it does.', P(2.25, 0.1)],
    ]);
  })();

  // ═══ 2. Foundation and wall detail, 1:20 (100 mm = 5 mm) ═══
  (function () {
    const wx = 70, wi = 81.5, half = 75.75, xr = 150, FFL = 91.5, NGL = 100, sl = 92.75, sb = 97.75, sand = 100.25, fill = 124, fT = 140, fB = 151.5, sill = 46.5;
    const conc = r => { const out = []; const [x0, y0] = r[0], [x1, y1] = r[2]; for (let i = 0; i * 5 < (x1 - x0) * (y1 - y0) / 5; i++) { const x = x0 + 1.5 + ((i * 7.3) % (x1 - x0 - 3)), y = y0 + 1 + ((i * 3.7) % Math.max(0.5, y1 - y0 - 2)); out.push(i % 3 ? circ([x, y], 0.25, 'C') : poly([[x, y], [x + 1.2, y + 0.2], [x + 0.6, y + 1]], 'C')); } return out; };
    const brick = r => { const out = []; for (let y = r[2][1] - 4.25; y > r[0][1] + 0.5; y -= 4.25) out.push(L([r[0][0], y], [r[2][0], y], 'C')); return [...out, ...hatch(r, 2.4, 1)]; };
    const found = rect(wx - 11.5, fT, wi + 11.5, fB), low = [[wx, FFL], [half, FFL], [half, sb], [wi, sb], [wi, fT], [wx, fT]], up = rect(wx, sill, wi, FFL), slab = rect(half, sl, xr, sb);
    const wave = (x, y0, y1) => pl(Array.from({ length: 21 }, (_, i) => [x + Math.sin(i * 1.3), y0 + (y1 - y0) * i / 20]), 'B');
    const fillStones = [0, 1, 2, 3].flatMap(r => Array.from({ length: 10 }, (_, i) => {
      const x = wi + 3 + 6 * i + (r % 2) * 2 + ((i * 7 + r * 5) % 4) * 0.4, y = sand + 3.4 + 5.6 * r + ((i * 3 + r) % 3) * 0.5;
      return poly([[x, y], [x + 1.6, y - 1.2], [x + 3.2, y - 0.3], [x + 2.8, y + 1.5], [x + 0.9, y + 1.9]], 'C');
    }));
    const lead = (at, to, t) => [L(at, to, 'B'), circ(to, 0.5, 'B'), lbl([at[0] + (at[0] > to[0] ? 1.5 : -1.5), at[1] + 0.9], t, { size: 3, anchor: at[0] > to[0] ? 'start' : 'end', color: '#fde047' })];
    const drawing = [
      poly(found), ...conc(found), poly(low), ...brick(rect(wx, sb, wi, fT)), ...hatch(rect(wx, FFL, half, sb), 2.4, 1), poly(up), ...brick(up),
      poly(slab), ...conc(slab), L([wi, FFL], [xr, FFL]), L([wi, sl], [xr, sl], 'B'), L([wi, sand], [xr, sand], 'B'), ...fillStones, L([wi, fill], [xr, fill], 'B'), wave(xr, FFL, fill),
      { kind: 'line', p1: [wx, FFL], p2: [wi, FFL], lineType: 'A' }, L([wx, FFL + 0.7], [half, FFL + 0.7]), pl([[half - 0.6, FFL + 0.7], [half - 0.6, sb + 0.7], [xr, sb + 0.7]]),
      // ground outside, plaster outside, window sill
      L([25, NGL], [wx, NGL]), ...Array.from({ length: 11 }, (_, i) => L([27 + 4 * i, NGL], [24.5 + 4 * i, NGL + 3], 'C')), L([wx - 0.9, sill + 3], [wx - 0.9, NGL], 'B'),
      poly([[wx - 2.5, sill + 2.4], [half + 1.5, sill], [half + 1.5, sill - 2.6], [wx - 2.5, sill - 0.2]]), poly(rect(half + 1.5, sill - 1.6, wi + 2, sill)), poly(rect(half - 1, sill - 12, half + 1.5, sill - 1.6), 'B'), L([half, sill - 12], [half, sill - 26], 'B'), L([half + 0.6, sill - 12], [half + 0.6, sill - 26], 'B'),
      // dimensions and levels
      dim([wx - 11.5, fB], [wi + 11.5, fB], 9, '690'), dim([wi + 11.5, fT], [wi + 11.5, fB], -9, '230'), dim([wx, sill + 20], [wi, sill + 20], 0, '230'), dim([wi + 14, FFL], [wi + 14, sill], 0, '900'),
      dim([42, FFL], [42, NGL], 6, '170'), L([38, FFL], [wx - 2, FFL], 'C'), lbl([24, NGL - 1.5], 'NGL / NGV', { size: 2.4 }), lbl([wi + 8, FFL - 1.8], 'FFL / AVV', { size: 2.4 }),
      ...lead([112, 158], [wi + 6, 146], '1'), ...lead([50, 122], [wx + 3, 122], '2'), ...lead([125, 132], [120, 114], '3'), ...lead([160, 105], [142, sb + 0.7], '4'), ...lead([160, 88], [138, 95.3], '5'), ...lead([160, 78], [130, 92.1], '6'), ...lead([50, 80], [wx + 2, FFL + 0.7], '7'), ...lead([50, 38], [wx + 1, sill], '8'), ...lead([100, 30], [half + 0.3, sill - 7], '9'),
      lbl([95, 172], 'FOUNDATION DETAIL / FONDAMENTDETAIL · SCALE / SKAAL 1:20', Object.assign({}, YEL, { size: 3 })),
    ];
    paper('analytical-foundation-detail', 'Analytical: Foundation and Floor Detail', '1:20',
      'A vertical section through a strip foundation, the foundation wall, the floor and a window sill: name every numbered part and read the levels and sizes.',
      'Study the foundation detail and answer the questions: name parts 1 to 9 and their purpose, explain NGL and FFL, and work out sizes from the drawing.',
      'GIVEN: a vertical section through an outside wall at 1:20, from the foundation to the window sill. Study it, then answer the questions one at a time. (Each answer is shown with the feature it refers to.)', [110, 70], drawing, [
      ['Name part 1. What are its width and thickness?', 'The concrete strip foundation: 690 mm wide and 230 mm thick.', [wx, 146]],
      ['Name part 2. How thick is it?', 'The foundation wall, one brick (230 mm) thick.', [wx + 6, 122]],
      ['Name part 3. What must be done to it before the floor is cast?', 'The hardcore filling. It must be compacted in layers, or the floor will sink and crack.', [120, 114]],
      ['Name part 4. What is it for?', 'The damp-proof membrane (DPM): a plastic sheet that keeps ground water out of the floor.', [142, sb]],
      ['Name part 5. How thick is it?', 'The concrete floor slab: it measures 5 mm, so 5 × 20 = 100 mm.', [130, 95.3]],
      ['Name part 6. What is it for?', 'The screed: a thin, smooth layer of cement mortar that makes the floor level for tiles or carpets.', [122, 92]],
      ['Name part 7. What is it for?', 'The damp-proof course (DPC): it stops damp from rising up the wall.', [wx + 3, FFL + 0.7]],
      ['Name part 8. Why does it slope?', 'The outside window sill. It slopes so that rain water runs away from the window and the wall.', [wx, sill]],
      ['Name part 9.', 'The window frame.', [half, sill - 7]],
      ['What do NGL and FFL stand for?', 'NGL: natural ground level. FFL: finished floor level.', [60, NGL]],
      ['How high is the finished floor above the ground, and why?', '170 mm, so that rain water cannot run into the house.', [48, 96]],
      ['How high is the window sill above the finished floor?', '900 mm.', [wi + 14, 69]],
    ]);
  })();

  // ═══ 3. Sloping site with contours and drainage, 1:200 (1 m = 5 mm) ═══
  (function () {
    const P = (x, y) => [55 + 5 * x, 35 + 5 * y], B = (x0, y0, x1, y1) => rect(...P(x0, y0), ...P(x1, y1));
    // contours fall from north to south; each is a gentle curve right across the site
    const cont = [[103, 3], [102.5, 7.6], [102, 12.4], [101.5, 17.6], [101, 22.6], [100.5, 27.4]];
    const cy = (y, x) => y + 1.1 * Math.sin(x / 7 + y / 9) - 0.04 * x;
    // (a contour stops at the walls of the house)
    const part = (y, x0, x1) => pl(Array.from({ length: 25 }, (_, i) => { const x = x0 + (x1 - x0) * i / 24; return P(x, cy(y, x)); }), 'contour');
    const curve = y => cy(y, 12) > 9 && cy(y, 12) < 17 ? [part(y, -2.5, 6), part(y, 18, 27.5)] : [part(y, -2.5, 27.5)];
    const drawing = [
      poly(B(0, 0, 25, 30)), ...cont.flatMap(([h, y]) => [...curve(y), lbl([P(28.2, 0)[0], P(0, cy(y, 27.5))[1] + 0.9], h.toFixed(1), { size: 2.3, anchor: 'start', color: '#94a3b8' })]),
      lbl(P(3.2, 1.4), 'ERF 87', Object.assign({}, YEL, { size: 3.2 })), lbl(P(-6.4, 11), 'ERF 86', GREY), lbl(P(33, 10), 'ERF 88', GREY),
      L(P(-6, 31.6), P(31, 31.6), 'B'), L(P(-6, 38), P(31, 38), 'B'), lbl(P(12.5, 35.2), 'KIEWIET ROAD / KIEWIETWEG', { size: 2.8 }),
      poly(B(6, 9, 18, 17)), poly(B(5.4, 8.4, 18.6, 17.6), 'hidden'), L(P(6, 13), P(18, 13), 'B'), lbl(P(12, 12.2), 'PROPOSED HOUSE', { size: 2.4 }), lbl(P(12, 14.7), 'VOORGESTELDE HUIS', { size: 2.3 }), lbl(P(12, 16.4), 'FFL / AVV 102.20', { size: 2.2 }),
      // drainage: from the house along the east side to the municipal connection in the street
      pl([P(18, 11), P(21, 11), P(21, 29), P(21, 34)], 'centre'), circ(P(18.9, 11), 1.1, 'B'), lbl(P(19.4, 10.1), 'G', { size: 2.2 }), ...[11, 20, 29].flatMap((y, i) => [poly(B(20.55, y - 0.45, 21.45, y + 0.45)), lbl(P(22, y + (i === 0 ? -0.2 : 0.3)), i === 2 ? 'IC / IK' : 'IE / IO', { size: 2, anchor: 'start' })]),
      L(P(-6, 34), P(31, 34), 'centre'), lbl(P(1, 33.4), 'MUNICIPAL SEWER / MUNISIPALE RIOOL', { size: 2, color: '#94a3b8' }), lbl(P(20.3, 25), 'Ø110  1:60', { size: 2.2, anchor: 'end' }),
      // stormwater and driveway
      L(P(2, 30), P(2, 22)), L(P(5, 30), P(5, 22)), L(P(2, 22), P(5, 22)), lbl(P(3.5, 26.4), 'PAVING', { size: 1.9 }), lbl(P(3.5, 27.4), 'PLAVEISEL', { size: 1.9 }), circ(P(22.4, 5), 5.5, 'B'), circ(P(22.4, 5), 0.6, 'B'), circ(P(3.4, 6.2), 4.5, 'B'), circ(P(3.4, 6.2), 0.6, 'B'),
      L(P(0, 25), P(2, 25), 'hidden'), L(P(5, 25), P(25, 25), 'hidden'), lbl(P(12, 24.6), 'BUILDING LINE / BOULYN', { size: 1.9, color: '#94a3b8' }),
      dim(P(0, 0), P(25, 0), -8, '25 000'), dim(P(0, 30), P(0, 0), -14, '30 000'), dim(P(8, 25), P(8, 30), 0, '5 000'),
      ...north([222, 50]), lbl(P(12.5, 41), 'SITE PLAN / TERREINPLAN · SCALE / SKAAL 1:200', Object.assign({}, YEL, { size: 3 })),
    ];
    paper('analytical-contour-site', 'Analytical: Sloping Site with Contours and Drainage', '1:200',
      'A site plan with contour lines and a drainage run to the municipal sewer: read the heights, decide which way the ground slopes and calculate the fall of the drain.',
      'Study the site plan of Erf 87 and answer the questions on the contours, the slope, the levels, the building line, the drainage and the fall of the sewer pipe.',
      'GIVEN: the site plan of Erf 87 at 1:200, with contours and drainage. Study it, then answer the questions one at a time. (Each answer is shown with the feature it refers to.)', P(12, 20), drawing, [
      ['What are the curved broken lines, and what do all the points on one line have in common?', 'Contour lines: all the points on one line are at the same height.', P(10, cy(3, 10))],
      ['What is the contour interval?', '0.5 m: the difference in height between two lines next to each other.', P(29, 9.4)],
      ['In which direction does the ground slope down?', 'From north to south, down to Kiewiet Road: the heights drop from 103.0 to 100.5.', P(12, 20.5)],
      ['The lines are fairly evenly spaced. What does that tell you, and what would lines close together show?', 'The slope is even. Lines close together show steep ground.', P(8, cy(22.6, 8))],
      ['What is the finished floor level of the house?', '102.20 m.', P(12, 16.2)],
      ['What does the broken line round the house show?', 'The edge of the roof (the eaves) above the walls.', P(18.6, 15)],
      ['How far is the building line from the street boundary?', '5 000 mm (5 m).', P(15, 25)],
      ['What do IE and IC mean, and what are they for?', 'IE: inspection eye. IC: inspection chamber. Both give access to the drain to clear a blockage.', P(21, 20)],
      ['What does the letter G on the drain next to the house show?', 'A gully: waste water from baths, basins and sinks runs into it.', P(18.9, 11)],
      ['What are the diameter and the fall of the sewer pipe?', 'Ø110 mm, with a fall of 1:60: it drops 1 m in every 60 m.', P(21, 24.8)],
      ['The drain is 18 m long between the first inspection eye and the inspection chamber. How much does it drop?', '18 000 ÷ 60 = 300 mm.', P(21, 15.5)],
      ['Why is it an advantage that the house stands higher than the street?', 'The sewage flows to the municipal sewer by gravity, and rain water runs away from the house to the street.', P(21, 32.6)],
    ]);
  })();
})(window);
