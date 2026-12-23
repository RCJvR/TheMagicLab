// Mechanical assemblies (Gr 10): two nut-and-bolt exercises drawn from the standard proportions.
// Runs after mechanical-assemblies.data.js.
(function (global) {
  'use strict';
  const C = global.CONSTRUCTIONS, ORDER = global.CONSTRUCTION_ORDER;
  const L = (p1, p2, lt) => ({ kind: 'line', p1, p2, lineType: lt || 'A' });
  const lbl = (at, text, opts) => Object.assign({ kind: 'label', at, text, size: 2.8, anchor: 'middle', color: '#e8eaf2' }, opts || {});
  const YEL = { color: '#fde047' };
  const pl = (pts, lt) => ({ kind: 'polyline', points: pts, lineType: lt || 'A' });
  const poly = (pts, lt) => ({ kind: 'polygon', points: pts, lineType: lt || 'A' });
  const circ = (c, r, lt) => ({ kind: 'circle', center: c, r, lineType: lt || 'A' });
  const pt = (at, label) => ({ kind: 'point', at, label });
  const dim = (p1, p2, offset, text) => ({ kind: 'dimension', p1, p2, offset, text });
  const rad = d => d * Math.PI / 180, T60 = Math.tan(rad(60));

  // side view of a hexagon nut, top at yT, h high, n faces showing, chamfered on top (both: and below)
  function nutSide(D, cx, yT, h, n, both) {
    const AF = 1.5 * D, AC = AF / Math.cos(rad(30)), W = n === 3 ? AC : AF, yB = yT + h;
    const xs = n === 3 ? [-AC / 2, -AC / 4, AC / 4, AC / 2] : [-AF / 2, 0, AF / 2];
    const arcs = (y, s) => xs.slice(1).map((x1, i) => {
      const x0 = xs[i], w = x1 - x0, m = cx + (x0 + x1) / 2, sp = n === 3 && i === 1 ? AC / 2 : w / 2, R = sp * T60;
      const c = [m, y + s * R], half = Math.asin((w / 2) / R);
      const pts = Array.from({ length: 17 }, (_, k) => { const a = -half + 2 * half * k / 16; return [m + R * Math.sin(a), c[1] - s * R * Math.cos(a)]; });
      return { c, m, sp, pts, endY: pts[0][1] };
    });
    const top = arcs(yT, 1), bot = both ? arcs(yB, -1) : [];
    const edgeEnd = (set, i, y, pick) => (n === 2 && (i === 0 || i === 2)) || !set.length ? y : pick(...[set[i - 1], set[i]].filter(Boolean).map(a => a.endY));
    return {
      box: [poly([[cx - W / 2, yT], [cx + W / 2, yT], [cx + W / 2, yB], [cx - W / 2, yB]], 'construction'), ...xs.slice(1, -1).map(x => L([cx + x, yT], [cx + x, yB], 'construction'))],
      centres: [...top.map(a => [a, yT]), ...bot.map(a => [a, yB])].flatMap(([a, y]) => [L([a.m - a.sp, y], a.c, 'construction'), L([a.m + a.sp, y], a.c, 'construction'), pt(a.c)]),
      arcs: [...top, ...bot].map(a => pl(a.pts)),
      outline: [...xs.map((x, i) => L([cx + x, edgeEnd(top, i, yT, Math.max)], [cx + x, edgeEnd(bot, i, yB, Math.min)])),
        n === 3 ? L([top[0].m, yT], [top[2].m, yT]) : L([cx - W / 2, yT], [cx + W / 2, yT]),
        both && n === 3 ? L([bot[0].m, yB], [bot[2].m, yB]) : L([cx - W / 2, yB], [cx + W / 2, yB])],
    };
  }
  // 45° hatching inside any polygon; dir 1 rises to the right, -1 falls to the right
  function hatch(pts, sp, dir) {
    const f = p => p[0] * dir + p[1], ks = pts.map(f), out = [];
    for (let k = Math.ceil(Math.min(...ks) / sp) * sp + 0.37; k < Math.max(...ks); k += sp) {
      const xs = [];
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = f(p) - k, b = f(q) - k; if ((a < 0) !== (b < 0)) { const t = a / (a - b); xs.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } });
      xs.sort((a, b) => a[0] - b[0]);
      for (let i = 0; i + 1 < xs.length; i += 2) out.push(L(xs[i], xs[i + 1], 'B'));
    }
    return out;
  }
  const wavy = (x, y0, y1) => pl(Array.from({ length: 25 }, (_, i) => [x + 1.1 * Math.sin(i * 1.3), y0 + (y1 - y0) * i / 24]), 'B');
  function add(id, title, summary, prompt, steps) {
    C[id] = { id, title, projection: 'third', summary, workbookPrompt: prompt, printLayout: 'full', steps: steps.map((s, i) => Object.assign({ id: i + 1 }, s)) };
    ORDER.splice(ORDER.indexOf('bolted-joint-assembly') + 1, 0, id);          // straight after the bolted joint (last one added comes first)
  }

  // ═══ 1. Stud, washer and nut in section (M20) ═══
  (function () {
    const D = 20, cx = 100, yJ = 110, yE = 140, yTap = 145, yD = 152, yB = 176, yPl = 90, yW = 86, yN = 70, yT = 63, r = 10, m = 8, x0 = 40, x1 = 160, tip = yD + m * Math.tan(rad(30));
    const nut = nutSide(D, cx, yN, 16, 3, false), yTh = yT + 2 * D;
    const casting = [[x0, yJ], [cx - r, yJ], [cx - r, yE], [cx - m, yE], [cx - m, yD], [cx, tip], [cx + m, yD], [cx + m, yE], [cx + r, yE], [cx + r, yJ], [x1, yJ], [x1, yB], [x0, yB]];
    const plate = s => { const a = cx + s * 11, b = s < 0 ? x0 : x1; return [[a, yPl], [b, yPl], [b, yJ], [a, yJ]]; };
    add('stud-joint-section', 'Stud, Washer and Nut (M20): Sectional View',
      'A stud is used where a bolt cannot go right through. One end screws into a tapped hole in the casting, the cover plate fits over it, and a washer and nut hold the plate down.',
      'A 20 mm cover plate is held on a casting by an M20 stud, washer and nut. Draw a full-size sectional view on the centre line of the stud. The stud goes 1.5D into the casting; show the drilled and tapped hole, and three faces of the nut.', [
      { instruction: 'Work out the sizes from D = 20: depth of the stud in the casting 1.5D = 30, washer 2D = 40 by 0.2D = 4, nut 0.8D = 16, thread depth 0.1D = 2. Draw the centre line and the joint line between the plate and the casting.', calloutAt: [cx, yJ],
        reveals: [L([cx, yT - 6], [cx, yB + 5], 'centre'), L([x0, yJ], [cx - r, yJ]), L([cx + r, yJ], [x1, yJ])] },
      { instruction: 'Draw the casting under the joint line. It is broken off at the sides and at the bottom, so use thin freehand break lines there.', calloutAt: [x0, yB - 20],
        reveals: [wavy(x0, yJ, yB), wavy(x1, yJ, yB), pl(Array.from({ length: 41 }, (_, i) => [x0 + (x1 - x0) * i / 40, yB + 1.1 * Math.sin(i * 1.3)]), 'B')] },
      { instruction: 'The DRILLED hole: Ø16 (the root of the thread) and 42 deep. The drill leaves a cone of 120° at the bottom.', calloutAt: [cx - m, yD],
        reveals: [L([cx - m, yE], [cx - m, yD]), L([cx + m, yE], [cx + m, yD]), L([cx - m, yD], [cx + m, yD]), L([cx - m, yD], [cx, tip]), L([cx + m, yD], [cx, tip])] },
      { instruction: 'The TAPPED thread goes 35 deep, a little further than the stud. Below the stud it shows as thin lines 20 apart, with a thick line where the thread ends.', calloutAt: [cx + r, yTap],
        reveals: [L([cx - r, yE], [cx - r, yTap], 'B'), L([cx + r, yE], [cx + r, yTap], 'B'), L([cx - r, yTap], [cx + r, yTap])] },
      { instruction: 'The STUD in the casting: Ø20 and 30 deep. Where the stud fills the hole, only the thread of the stud is drawn: thick outside lines and thin root lines.', calloutAt: [cx - r, (yJ + yE) / 2],
        reveals: [L([cx - r, yJ], [cx - r, yE - 2]), L([cx + r, yJ], [cx + r, yE - 2]), L([cx - r, yE - 2], [cx - m, yE]), L([cx + r, yE - 2], [cx + m, yE]), L([cx - r, yE - 2], [cx + r, yE - 2]), L([cx - r, yE], [cx + r, yE]), L([cx - m, yJ], [cx - m, yE], 'B'), L([cx + m, yJ], [cx + m, yE], 'B'), L([cx - r, yJ], [cx + r, yJ])] },
      { instruction: 'The COVER PLATE: 20 thick, with a Ø22 clearance hole so that it slides over the stud easily.', calloutAt: [x0 + 10, yPl + 10],
        reveals: [L([x0, yPl], [x1, yPl]), L([cx - 11, yPl], [cx - 11, yJ]), L([cx + 11, yPl], [cx + 11, yJ]), L([cx - 11, yJ], [cx - r, yJ]), L([cx + r, yJ], [cx + 11, yJ]), wavy(x0, yPl, yJ), wavy(x1, yPl, yJ)] },
      { instruction: 'The stud inside the plate: draw its sides. The thread at the nut end is 2D = 40 long, so it ends inside the plate with a thick line across.', calloutAt: [cx + r, yPl + 8],
        reveals: [L([cx - r, yPl], [cx - r, yJ]), L([cx + r, yPl], [cx + r, yJ]), L([cx - m, yPl], [cx - m, yTh], 'B'), L([cx + m, yPl], [cx + m, yTh], 'B'), L([cx - r, yTh], [cx + r, yTh])] },
      { instruction: 'The WASHER on top of the plate: 40 by 4. A washer is not sectioned.', calloutAt: [cx + 20, yW + 2], reveals: [poly([[cx - 20, yW], [cx + 20, yW], [cx + 20, yPl], [cx - 20, yPl]])] },
      { instruction: 'The NUT on the washer: 16 high, three faces showing. Draw the thin box and find the arc centres with the 60° set square.', calloutAt: [cx - 17, yN + 8], reveals: [...nut.box, ...nut.centres] },
      { instruction: 'Draw the three arcs and line in the nut. A nut is not sectioned either.', calloutAt: [cx, yN], reveals: [...nut.arcs, ...nut.outline] },
      { instruction: 'The end of the stud shows 7 above the nut, with a 45° chamfer and thin root lines.', calloutAt: [cx, yT],
        reveals: [L([cx - r, yN], [cx - r, yT + 2]), L([cx + r, yN], [cx + r, yT + 2]), L([cx - r, yT + 2], [cx + r, yT + 2]), L([cx - r, yT + 2], [cx - m, yT]), L([cx + r, yT + 2], [cx + m, yT]), L([cx - m, yT], [cx + m, yT]), L([cx - m, yT], [cx - m, yN], 'B'), L([cx + m, yT], [cx + m, yN], 'B')] },
      { instruction: 'Hatch the casting at 45°. Stop at the stud and at the edge of the drilled hole. The stud is never sectioned along its length.', calloutAt: [x0 + 25, yJ + 35], reveals: hatch(casting, 5.2, 1) },
      { instruction: 'Hatch the cover plate at 45° in the opposite direction, because it touches the casting.', calloutAt: [x1 - 20, yPl + 10], reveals: [...hatch(plate(-1), 5.2, -1), ...hatch(plate(1), 5.2, -1)] },
      { instruction: 'Add the dimensions and the title.', calloutAt: [x1 + 8, yJ],
        reveals: [dim([x1, yPl], [x1, yJ], -10, '20'), dim([x1, yJ], [x1, yE], -10, '30'), dim([cx - 20, yN - 10], [cx + 20, yN - 10], -8, 'Ø40'), lbl([cx, yB + 14], 'SECTION A-A / SNIT A-A', YEL),
          lbl([x0 - 4, yPl + 11], 'COVER PLATE / DEKPLAAT', { anchor: 'end', size: 2.5 }), lbl([x0 - 4, yJ + 34], 'CASTING / GIETSTUK', { anchor: 'end', size: 2.5 })] },
    ]);
  })();
  // ═══ 2. Nut and locknut, two faces showing (M24) ═══
  (function () {
    const D = 24, AF = 36, AC = AF / Math.cos(rad(30)), cx = 70, ec = [cx, 44], yN = 92, hN = 19.2, yL = yN + hN, hL = 12, yP = yL + hL, yS = yN - 8, c = 2.4, r = D / 2;
    const hex = Array.from({ length: 6 }, (_, k) => [ec[0] + AC / 2 * Math.cos(rad(30 + 60 * k)), ec[1] - AC / 2 * Math.sin(rad(30 + 60 * k))]);
    const nut = nutSide(D, cx, yN, hN, 2, false), lock = nutSide(D, cx, yL, hL, 2, true);
    const root = pl(Array.from({ length: 28 }, (_, i) => { const a = rad(10 + 270 * i / 27); return [ec[0] + (r - c) * Math.cos(a), ec[1] - (r - c) * Math.sin(a)]; }), 'B');
    add('nut-locknut-two-faces', 'Nut and Locknut on a Stud (M24): Two Faces Showing',
      'A locknut is tightened under the main nut so that neither can work loose. Both are drawn from D, seen across the flats, so that two faces show.',
      'A nut and a locknut hold down a plate on an M24 stud. Draw, full size, the top view and the front view of the nut, locknut and stud end, with TWO faces of the nuts showing in the front view. Use the standard proportions and show the construction of the arcs.', [
      { instruction: 'Work out the sizes from D = 24: across flats 1.5D = 36, nut 0.8D = 19.2 high, locknut 0.5D = 12 high, thread depth 0.1D = 2.4. Draw the centre lines of the top view and the front view.', calloutAt: ec,
        reveals: [L([ec[0] - 27, ec[1]], [ec[0] + 27, ec[1]], 'centre'), L([cx, ec[1] - 27], [cx, yP + 7], 'centre')] },
      { instruction: 'TOP VIEW: draw a circle of 36 (across flats). With the 60° set square, draw the hexagon round it with corners at the top and bottom.', calloutAt: [ec[0] + 18, ec[1]],
        reveals: [circ(ec, AF / 2, 'B'), poly(hex), dim([cx - AF / 2, ec[1] - AC / 2 - 2], [cx + AF / 2, ec[1] - AC / 2 - 2], -8, '36')] },
      { instruction: 'Draw the end of the stud in the top view: the Ø24 circle, and the root of the thread as a thin circle with about a quarter left out.', calloutAt: [ec[0] + 8, ec[1] + 8], reveals: [circ(ec, r), root] },
      { instruction: 'FRONT VIEW: draw the top of the plate. Project the two flats and the centre line down from the top view, and draw the locknut and the nut on top of it as thin boxes.', calloutAt: [cx - 18, yN + 10],
        reveals: [L([cx - 42, yP], [cx + 42, yP]), L([cx - AF / 2, ec[1]], [cx - AF / 2, yP], 'construction'), L([cx + AF / 2, ec[1]], [cx + AF / 2, yP], 'construction'), ...lock.box, ...nut.box] },
      { instruction: 'NUT: from the two top corners of each face, draw lines at 60° with the set square. They cross at the centre of the arc for that face.', calloutAt: [cx - 9, yN + 9 * T60], reveals: nut.centres },
      { instruction: 'Put the compass on each centre, open it to the top line at the middle of the face, and draw the arc across the face.', calloutAt: [cx + 9, yN], reveals: nut.arcs },
      { instruction: 'LOCKNUT: it is chamfered on both sides, so find the centres from its top corners and from its bottom corners.', calloutAt: [cx + 18, yL + 6], reveals: lock.centres },
      { instruction: 'Draw the four arcs of the locknut.', calloutAt: [cx - 9, yP], reveals: lock.arcs },
      { instruction: 'Line in the nut and the locknut: the outer edges, the edge between the two faces and the top and bottom lines.', calloutAt: [cx - 18, yL], reveals: [...nut.outline, ...lock.outline] },
      { instruction: 'Draw the end of the stud, 8 above the nut, with a 45° chamfer of 0.1D and thin lines for the root of the thread.', calloutAt: [cx, yS],
        reveals: [L([cx - r, yN], [cx - r, yS + c]), L([cx + r, yN], [cx + r, yS + c]), L([cx - r, yS + c], [cx + r, yS + c]), L([cx - r, yS + c], [cx - r + c, yS]), L([cx + r, yS + c], [cx + r - c, yS]), L([cx - r + c, yS], [cx + r - c, yS]),
          L([cx - r + c, yS], [cx - r + c, yN], 'B'), L([cx + r - c, yS], [cx + r - c, yN], 'B')] },
      { instruction: 'Add the dimensions and label the parts.', calloutAt: [cx + 30, yL],
        reveals: [dim([cx + AF / 2, yN], [cx + AF / 2, yL], -12, '19.2'), dim([cx + AF / 2, yL], [cx + AF / 2, yP], -12, '12'),
          lbl([cx - 34, yN + 11], 'NUT / MOER', { anchor: 'end' }), L([cx - 33, yN + 10], [cx - AF / 2, yN + 10], 'B'), lbl([cx - 34, yL + 7], 'LOCKNUT / SLUITMOER', { anchor: 'end' }), L([cx - 33, yL + 6], [cx - AF / 2, yL + 6], 'B'),
          lbl([cx, yP + 14], 'FRONT VIEW / VOORAANSIG', YEL), lbl([cx + 32, ec[1] + 1], 'TOP VIEW / BOAANSIG', Object.assign({ anchor: 'start' }, YEL))] },
    ]);
  })();

})(window);
