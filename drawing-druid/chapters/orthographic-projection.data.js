// Orthographic Projection — Chapter 3 data. Requires engine-geometry.js loaded first (window.ConstructionGeometry).
(function (global) {
  'use strict';
  const G = global.ConstructionGeometry;
  const CONSTRUCTIONS = {};

  // Generates 45°-hatching line segments clipped to a rectangle [x0,x0+w] x [y0,y0+h].
  // Hatching is B-weight (medium) per the CAPS/SANS line-type spec, not C.
  // reverse = true hatches the other way (\\ instead of //), for the second of two adjacent parts.
  function hatchRect(x0, y0, w, h, spacing, reverse) {
    const lines = [];
    const X = u => reverse ? x0 + w - u : x0 + u;
    for (let k = -h; k <= w + 0.01; k += spacing) {
      const vLo = Math.max(0, -k), vHi = Math.min(h, w - k);
      if (vHi <= vLo) continue;
      const u1 = vLo + k, v1 = vLo, u2 = vHi + k, v2 = vHi;
      lines.push({ kind: 'line', p1: [X(u1), y0 + v1], p2: [X(u2), y0 + v2], lineType: 'B' });
    }
    return lines;
  }

  // 45° hatching inside a circle, keeping only the part below y = cutY (a round bar with a flat on top).
  function hatchCircleBelow(cx, cy, r, cutY, spacing) {
    const lines = [], s2 = Math.SQRT1_2;
    for (let o = -r + spacing / 2; o < r; o += spacing) {
      const c = [cx + o * s2, cy - o * s2];          // point on the line nearest the centre
      const half = Math.sqrt(r * r - o * o);
      let t0 = -half, t1 = half;                     // direction (1, 1) / sqrt 2
      t0 = Math.max(t0, (cutY - c[1]) / s2);
      if (t1 <= t0) continue;
      lines.push({ kind: 'line', p1: [c[0] + t0 * s2, c[1] + t0 * s2], p2: [c[0] + t1 * s2, c[1] + t1 * s2], lineType: 'B' });
    }
    return lines;
  }

  // ── 1. L-Bracket: Three Views (3rd angle) ──
  (function () {
    // Front view: L-shaped outline
    const fv = [[60, 110], [60, 70], [75, 70], [75, 95], [120, 95], [120, 110]];
    // Top view: plan rectangle, aligned above (same X range as front view)
    const tv = { x: 60, y: 40, w: 60, h: 15 };
    const holeX = 100, holeTopY = tv.y + tv.h / 2, holeR = 4;
    // Side view: aligned to the right of front view (same Y range as front view)
    const sv = { x: 135, y: 70, w: 15, h: 40 };
    // In 3rd angle the edge of the side view nearest the front view is the FRONT of the
    // part, so the hole (half-way back in the top view) sits half-way across the side view.
    const holeSideX = sv.x + (tv.y + tv.h - holeTopY);

    CONSTRUCTIONS['l-bracket-views'] = {
      id: 'l-bracket-views', projection: 'third', title: 'L-Bracket: Three Views',
      summary: 'Project the top and side views from a front view using 3rd-angle projection, then add hidden detail, centre lines and dimensions.',
      bounds: { w: 190, h: 140 },
      workbookPrompt: 'Draw the front, top and side views of the L-bracket in 3rd-angle projection. Include the hidden hole, centre lines and overall dimensions.',
      steps: [
        {
          id: 1,
          instruction: 'Start with the FRONT view — the view that shows the most shape detail. This bracket has an L-shaped profile: a tall narrow back (15 mm wide) and a wide base (60 mm wide, 15 mm tall).',
          calloutAt: [67, 90],
          reveals: [{ kind: 'polygon', points: fv, lineType: 'A' }],
        },
        {
          id: 2,
          instruction: 'Project the TOP view directly ABOVE the front view — this is the rule for 3rd-angle projection. Align it using thin projection lines from the front view\'s left and right edges. From above you see the top of the upright and, lower down, the top of the base, so draw the line where they meet (x = 75).',
          calloutAt: [60, 55],
          reveals: [
            { kind: 'polygon', points: [[tv.x, tv.y], [tv.x + tv.w, tv.y], [tv.x + tv.w, tv.y + tv.h], [tv.x, tv.y + tv.h]], lineType: 'A' },
            { kind: 'line', p1: [75, tv.y], p2: [75, tv.y + tv.h], lineType: 'A' },
            { kind: 'line', p1: [75, 70], p2: [75, 55], lineType: 'construction' },
            { kind: 'line', p1: [60, 70], p2: [60, 55], lineType: 'construction' },
            { kind: 'line', p1: [120, 70], p2: [120, 55], lineType: 'construction' },
          ],
        },
        {
          id: 3,
          instruction: 'Project the (right) SIDE view to the RIGHT of the front view, aligned by height using thin projection lines from the front view\'s top and bottom edges. From the right you see the end of the base with the upright standing behind it, so the top edge of the base shows as a line across the view.',
          calloutAt: [142, 90],
          reveals: [
            { kind: 'polygon', points: [[sv.x, sv.y], [sv.x + sv.w, sv.y], [sv.x + sv.w, sv.y + sv.h], [sv.x, sv.y + sv.h]], lineType: 'A' },
            { kind: 'line', p1: [sv.x, 95], p2: [sv.x + sv.w, 95], lineType: 'A' },
            { kind: 'line', p1: [120, 95], p2: [135, 95], lineType: 'construction' },
            { kind: 'line', p1: [120, 70], p2: [135, 70], lineType: 'construction' },
            { kind: 'line', p1: [120, 110], p2: [135, 110], lineType: 'construction' },
          ],
        },
        {
          id: 4,
          instruction: 'The bracket has a vertical hole drilled through the base. Looking DOWN the hole (top view) it is fully visible — draw it as a solid circle. Looking ACROSS the hole (front and side views), it is HIDDEN — draw it as two dashed lines.',
          calloutAt: [holeX, holeTopY],
          reveals: [
            { kind: 'circle', center: [holeX, holeTopY], r: holeR, lineType: 'A' },
            { kind: 'line', p1: [holeX - holeR, 95], p2: [holeX - holeR, 110], lineType: 'hidden' },
            { kind: 'line', p1: [holeX + holeR, 95], p2: [holeX + holeR, 110], lineType: 'hidden' },
            { kind: 'line', p1: [holeSideX - holeR, 95], p2: [holeSideX - holeR, 110], lineType: 'hidden' },
            { kind: 'line', p1: [holeSideX + holeR, 95], p2: [holeSideX + holeR, 110], lineType: 'hidden' },
          ],
        },
        {
          id: 5,
          instruction: 'Add centre lines (chain lines): two crossing lines through the circle in the top view, and the hole\'s vertical axis in the front and side views. Then dimension the bracket\'s overall width and height.',
          calloutAt: [90, 130],
          reveals: [
            { kind: 'line', p1: [holeX, tv.y - 4], p2: [holeX, tv.y + tv.h + 4], lineType: 'centre' },
            { kind: 'line', p1: [holeX - holeR - 4, holeTopY], p2: [holeX + holeR + 4, holeTopY], lineType: 'centre' },
            { kind: 'line', p1: [holeX, 91], p2: [holeX, 114], lineType: 'centre' },
            { kind: 'line', p1: [holeSideX, 91], p2: [holeSideX, 114], lineType: 'centre' },
            { kind: 'dimension', p1: [60, 116], p2: [120, 116], offset: 8, text: '60' },
            { kind: 'dimension', p1: [46, 70], p2: [46, 110], offset: -8, text: '40' },
            { kind: 'label', at: [60, 136], text: 'THIRD-ANGLE PROJECTION', size: 4, anchor: 'start', color: '#94a3b8' },
          ],
        },
      ],
    };
  })();

  // ── 2. Stepped Block: Sectional View & Hatching ──
  (function () {
    const block = { x: 60, y: 70, w: 80, h: 40 };
    const pocket = { x: 85, y: 70, w: 30, h: 20 };
    const tv = { x: 60, y: 42, w: 80, h: 14 };
    // The pocket stops 3 mm short of the front and back faces, so from the front it is hidden.
    const tvPocket = { y: tv.y + 3, h: tv.h - 6 };
    const planeY = tv.y + tv.h / 2;

    CONSTRUCTIONS['sectional-view'] = {
      id: 'sectional-view', title: 'Stepped Block: Sectional View', projection: 'third',
      summary: 'Mark a cutting plane, convert hidden detail into a sectional view, and add 45° hatching to the solid material that the cutting plane passes through.',
      bounds: { w: 150, h: 130 },
      workbookPrompt: 'Draw the front view of the block as a full section on cutting plane A-A, showing the pocket and correctly hatching all solid material.',
      steps: [
        {
          id: 1,
          instruction: 'This block has a rectangular pocket cut into its top face. Draw the front view outline, and the top view showing the pocket opening (visible from above, so it is drawn solid).',
          calloutAt: [70, 90],
          reveals: [
            { kind: 'polygon', points: [[block.x, block.y], [block.x + block.w, block.y], [block.x + block.w, block.y + block.h], [block.x, block.y + block.h]], lineType: 'A' },
            { kind: 'polygon', points: [[tv.x, tv.y], [tv.x + tv.w, tv.y], [tv.x + tv.w, tv.y + tv.h], [tv.x, tv.y + tv.h]], lineType: 'A' },
            { kind: 'polygon', points: [[pocket.x, tvPocket.y], [pocket.x + pocket.w, tvPocket.y], [pocket.x + pocket.w, tvPocket.y + tvPocket.h], [pocket.x, tvPocket.y + tvPocket.h]], lineType: 'A' },
          ],
        },
        {
          id: 2,
          instruction: 'Without a section, the pocket is hidden inside the block when viewed from the front — draw it dashed. This is exactly what a section will let us avoid.',
          calloutAt: [100, 80],
          reveals: [
            { kind: 'line', p1: [pocket.x, pocket.y], p2: [pocket.x, pocket.y + pocket.h], lineType: 'hidden' },
            { kind: 'line', p1: [pocket.x + pocket.w, pocket.y], p2: [pocket.x + pocket.w, pocket.y + pocket.h], lineType: 'hidden' },
            { kind: 'line', p1: [pocket.x, pocket.y + pocket.h], p2: [pocket.x + pocket.w, pocket.y + pocket.h], lineType: 'hidden' },
          ],
        },
        {
          id: 3,
          instruction: 'Mark the cutting plane A-A across the top view, through the pocket: a chain line, thickened at each end, with arrows showing the direction you look in. We look from the front towards the back, so in this 3rd-angle layout the arrows point up, away from the front view.',
          calloutAt: [100, planeY],
          reveals: [
            { kind: 'line', p1: [52, planeY], p2: [148, planeY], lineType: 'centre' },
            { kind: 'line', p1: [52, planeY], p2: [58, planeY], lineType: 'A' },
            { kind: 'line', p1: [142, planeY], p2: [148, planeY], lineType: 'A' },
            { kind: 'line', p1: [52, planeY], p2: [52, planeY - 9], lineType: 'B' },
            { kind: 'line', p1: [148, planeY], p2: [148, planeY - 9], lineType: 'B' },
            { kind: 'polyline', points: [[50.2, planeY - 6], [52, planeY - 9], [53.8, planeY - 6]], lineType: 'B' },
            { kind: 'polyline', points: [[146.2, planeY - 6], [148, planeY - 9], [149.8, planeY - 6]], lineType: 'B' },
            { kind: 'label', at: [48, planeY - 6], text: 'A', size: 5, anchor: 'end', color: '#fde047' },
            { kind: 'label', at: [152, planeY - 6], text: 'A', size: 5, anchor: 'start', color: '#fde047' },
          ],
        },
        {
          id: 4,
          instruction: 'Redraw the front view AS the section on A-A: the previously hidden pocket edges are now exposed by the cut, so they become solid Type A lines instead of dashed.',
          calloutAt: [100, 80],
          reveals: [
            { kind: 'polygon', points: [[pocket.x, pocket.y], [pocket.x + pocket.w, pocket.y], [pocket.x + pocket.w, pocket.y + pocket.h], [pocket.x, pocket.y + pocket.h]], lineType: 'A' },
          ],
        },
        {
          id: 5,
          instruction: 'Add 45° hatching to every area of SOLID material the cutting plane passes through — never hatch the pocket itself, since that space is empty.',
          calloutAt: [70, 100],
          reveals: [
            ...hatchRect(block.x, block.y, pocket.x - block.x, block.h, 5),
            ...hatchRect(pocket.x + pocket.w, block.y, (block.x + block.w) - (pocket.x + pocket.w), block.h, 5),
            ...hatchRect(pocket.x, pocket.y + pocket.h, pocket.w, (block.y + block.h) - (pocket.y + pocket.h), 5),
          ],
        },
        {
          id: 6,
          instruction: 'Label the section and dimension the pocket\'s width and depth.',
          calloutAt: [100, 120],
          reveals: [
            { kind: 'label', at: [100, 140], text: 'SECTION A-A', size: 5, anchor: 'middle', color: '#fde047' },
            { kind: 'dimension', p1: [85, 116], p2: [115, 116], offset: 8, text: '30' },
            { kind: 'dimension', p1: [122, 70], p2: [122, 90], offset: 8, text: '20' },
          ],
        },
      ],
    };
  })();

  // ── 3. Half-Sectional View — Symmetric Plate ──
  (function () {
    const PLATE = { x: 40, y: 60, w: 120, h: 50 }, CX = 100;
    const holeR = 6, leftHole = [70, 85], rightHole = [130, 85];

    CONSTRUCTIONS['half-sectional-view'] = {
      id: 'half-sectional-view', title: 'Half-Sectional View — Symmetric Plate',
      summary: 'For a symmetric part, only HALF needs to be sectioned — the other half stays a plain exterior view, since the reader already knows it mirrors the sectioned side.',
      bounds: { w: 200, h: 130 },
      workbookPrompt: 'Draw the plate as a half-sectional front view: hatch and section the right half only (showing the true hole edge), leave the left half as a plain exterior view.',
      steps: [
        {
          id: 1,
          instruction: 'This is the front view of a block with two holes drilled straight down through it. Draw the outline, the vertical centre line (axis) of BOTH holes (the pattern is symmetric), and the block\'s own vertical centre line: the line the half section is built around.',
          calloutAt: [CX, PLATE.y + PLATE.h / 2],
          reveals: [
            { kind: 'polygon', points: [[PLATE.x, PLATE.y], [PLATE.x + PLATE.w, PLATE.y], [PLATE.x + PLATE.w, PLATE.y + PLATE.h], [PLATE.x, PLATE.y + PLATE.h]], lineType: 'A' },
            { kind: 'line', p1: [leftHole[0], PLATE.y - 4], p2: [leftHole[0], PLATE.y + PLATE.h + 4], lineType: 'centre' },
            { kind: 'line', p1: [rightHole[0], PLATE.y - 4], p2: [rightHole[0], PLATE.y + PLATE.h + 4], lineType: 'centre' },
            { kind: 'line', p1: [CX, PLATE.y - 6], p2: [CX, PLATE.y + PLATE.h + 6], lineType: 'centre' },
          ],
        },
        {
          id: 2,
          instruction: 'Section the RIGHT half only: hatch the solid material, leaving the hole unhatched (it is empty space). The cut exposes the two sides of the hole, so draw them as solid Type A lines from top to bottom.',
          calloutAt: [rightHole[0] + 20, rightHole[1]],
          reveals: [
            ...hatchRect(CX, PLATE.y, rightHole[0] - holeR - CX, PLATE.h, 4),
            ...hatchRect(rightHole[0] + holeR, PLATE.y, (PLATE.x + PLATE.w) - (rightHole[0] + holeR), PLATE.h, 4),
            { kind: 'line', p1: [rightHole[0] - holeR, PLATE.y], p2: [rightHole[0] - holeR, PLATE.y + PLATE.h], lineType: 'A' },
            { kind: 'line', p1: [rightHole[0] + holeR, PLATE.y], p2: [rightHole[0] + holeR, PLATE.y + PLATE.h], lineType: 'A' },
          ],
        },
        {
          id: 3,
          instruction: 'Leave the LEFT half as a plain outside view: no hatching, and no hidden lines for the left hole, only its centre line. Hidden detail is left out of a half section because the sectioned half already shows it.',
          calloutAt: [leftHole[0] - 15, leftHole[1] + 20],
          reveals: [
            { kind: 'label', at: [(PLATE.x + CX) / 2, PLATE.y + PLATE.h + 9], text: 'OUTSIDE VIEW', size: 3.6, anchor: 'middle', color: '#94a3b8' },
            { kind: 'label', at: [(CX + PLATE.x + PLATE.w) / 2, PLATE.y + PLATE.h + 9], text: 'SECTIONED', size: 3.6, anchor: 'middle', color: '#94a3b8' },
          ],
        },
        {
          id: 4,
          instruction: 'Label the view HALF SECTION and dimension the overall width and hole spacing.',
          calloutAt: [CX, PLATE.y + PLATE.h + 20],
          reveals: [
            { kind: 'label', at: [CX, PLATE.y + PLATE.h + 22], text: 'HALF SECTION', size: 5, anchor: 'middle', color: '#fde047' },
            { kind: 'dimension', p1: [PLATE.x, PLATE.y], p2: [PLATE.x + PLATE.w, PLATE.y], offset: -20, text: PLATE.w.toFixed(0) },
            { kind: 'dimension', p1: [leftHole[0], PLATE.y - 4], p2: [rightHole[0], PLATE.y - 4], offset: -6, text: (rightHole[0] - leftHole[0]).toFixed(0) },
          ],
        },
      ],
    };
  })();

  // ── 4. Auxiliary View — True Shape of an Inclined Face ──
  (function () {
    const P1 = [60, 90], P2 = [85, 60]; // inclined edge, front view (already true length)
    const FV = [[60, 110], P1, P2, [140, 60], [140, 110]];
    const TV = { x: 60, y: 5, w: 80, h: 30 }; // top view (above the front view: 3rd angle), depth = 30
    const DEPTH = 30, GAP = 12;
    const d = [P2[0] - P1[0], P2[1] - P1[1]];
    const len = Math.hypot(d[0], d[1]);
    const perp = [d[1] / len, -d[0] / len]; // outward: up and to the left, away from the block
    const F1 = [P1[0] + perp[0] * GAP, P1[1] + perp[1] * GAP];
    const F2 = [P2[0] + perp[0] * GAP, P2[1] + perp[1] * GAP];
    const A1 = [P1[0] + perp[0] * (GAP + DEPTH), P1[1] + perp[1] * (GAP + DEPTH)];
    const A2 = [P2[0] + perp[0] * (GAP + DEPTH), P2[1] + perp[1] * (GAP + DEPTH)];

    CONSTRUCTIONS['auxiliary-view'] = {
      id: 'auxiliary-view', projection: 'third', title: 'Auxiliary View — True Shape of an Inclined Face',
      summary: 'Neither the front nor top view shows an inclined face true size — an auxiliary view, projected perpendicular to it via a fold line, does.',
      bounds: { w: 190, h: 140 },
      workbookPrompt: 'Given the front and top views of the wedge block, construct the auxiliary view of the inclined face: draw a fold line parallel to the incline, project perpendicular to it, and transfer the true depth (30 mm) from the top view.',
      steps: [
        {
          id: 1,
          instruction: 'Draw the front view (the inclined edge is already TRUE LENGTH here, since it lies in a plane parallel to the front view) and the top view above it, showing the block\'s depth. Seen from above, the sloping face is a strip, so the top view needs a line where the slope meets the flat top.',
          measurement: { label: 'depth = 30 mm' },
          calloutAt: [100, 90],
          reveals: [
            { kind: 'polygon', points: FV, lineType: 'A' },
            { kind: 'polygon', points: [[TV.x, TV.y], [TV.x + TV.w, TV.y], [TV.x + TV.w, TV.y + TV.h], [TV.x, TV.y + TV.h]], lineType: 'A' },
            { kind: 'line', p1: [P2[0], TV.y], p2: [P2[0], TV.y + TV.h], lineType: 'A' },
            { kind: 'line', p1: [P2[0], P2[1]], p2: [P2[0], TV.y + TV.h], lineType: 'construction' },
            { kind: 'dimension', p1: [TV.x + TV.w, TV.y], p2: [TV.x + TV.w, TV.y + TV.h], offset: -8, text: DEPTH.toFixed(0) },
          ],
        },
        {
          id: 2,
          instruction: 'Draw a fold (reference) line parallel to the inclined edge, offset clear of the block. Project construction lines from P1 and P2 perpendicular to the incline, through the fold line and beyond.',
          calloutAt: G.midpoint(F1, F2),
          reveals: [
            { kind: 'line', p1: F1, p2: F2, lineType: 'centre' },
            { kind: 'line', p1: P1, p2: A1, lineType: 'construction' },
            { kind: 'line', p1: P2, p2: A2, lineType: 'construction' },
          ],
        },
        {
          id: 3,
          instruction: 'Using dividers, transfer the TRUE DEPTH (30 mm, measured on the top view) along each projector, starting from the fold line — this marks the two far points of the auxiliary view.',
          calloutAt: G.midpoint(A1, A2),
          reveals: [
            { kind: 'point', at: F1, size: 1.2, color: '#38bdf8' },
            { kind: 'point', at: F2, size: 1.2, color: '#38bdf8' },
            { kind: 'point', at: A1, size: 1.2, color: '#f472b6' },
            { kind: 'point', at: A2, size: 1.2, color: '#f472b6' },
          ],
        },
        {
          id: 4,
          instruction: 'Join the four points to complete the auxiliary view — the true shape and true size of the inclined face, which neither the front nor top view could show directly.',
          calloutAt: G.midpoint(G.midpoint(F1, F2), G.midpoint(A1, A2)),
          reveals: [
            { kind: 'polygon', points: [F1, F2, A2, A1], lineType: 'A' },
            { kind: 'label', at: [A1[0] - 2, A1[1] + 9], text: 'TRUE SHAPE', size: 4, anchor: 'middle', color: '#fde047' },
          ],
        },
      ],
    };
  })();

  // ── 5. Break-Line Convention — Shortening a Long Shaft ──
  (function () {
    const Y_TOP = 80, Y_BOT = 100, CY = 90;
    const LEFT_END = 30, BREAK1 = 85, BREAK2 = 115, RIGHT_END = 190;
    // Conventional break for a solid round bar: an S-curve across the end, plus a second
    // curve on one half that makes the small "loop" (the bar's curved surface turning away).
    function bulge(x, y0, y1, amount) {
      const pts = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        pts.push([x + amount * Math.sin(Math.PI * t), y0 + (y1 - y0) * t]);
      }
      return pts;
    }
    function roundBreak(x, dir) {
      const a = 3.5 * dir;
      return [
        { kind: 'polyline', points: bulge(x, Y_TOP, CY, a).concat(bulge(x, CY, Y_BOT, -a).slice(1)), lineType: 'B' },
        { kind: 'polyline', points: dir > 0 ? bulge(x, Y_TOP, CY, a * 2.4) : bulge(x, CY, Y_BOT, a * 2.4), lineType: 'B' },
      ];
    }
    CONSTRUCTIONS['break-line-shaft'] = {
      id: 'break-line-shaft', title: 'Break-Line Convention — Shortening a Long Shaft',
      summary: 'A shaft much longer than it is wide doesn\'t need to be drawn full length — a break-line convention removes the uninteresting middle section, while the dimension still states the true length.',
      bounds: { w: 220, h: 130 },
      workbookPrompt: 'Draw a shaft using the break-line convention: draw both ends in full detail, break out the uniform middle section, and dimension the TRUE overall length (450 mm) even though the drawing is shortened.',
      steps: [
        {
          id: 1,
          instruction: 'Draw the shaft\'s LEFT (near) end in full detail, stopping at the first break point.',
          calloutAt: [(LEFT_END + BREAK1) / 2, CY],
          reveals: [
            { kind: 'line', p1: [LEFT_END, Y_TOP], p2: [BREAK1, Y_TOP], lineType: 'A' },
            { kind: 'line', p1: [LEFT_END, Y_BOT], p2: [BREAK1, Y_BOT], lineType: 'A' },
            { kind: 'line', p1: [LEFT_END, Y_TOP], p2: [LEFT_END, Y_BOT], lineType: 'A' },
            { kind: 'line', p1: [LEFT_END - 10, CY], p2: [BREAK1, CY], lineType: 'centre' },
          ],
        },
        {
          id: 2,
          instruction: 'Draw the shaft\'s RIGHT (far) end, starting at the second break point — the material in between is identical, uniform-diameter shaft, so there is no need to draw it at all.',
          calloutAt: [(BREAK2 + RIGHT_END) / 2, CY],
          reveals: [
            { kind: 'line', p1: [BREAK2, Y_TOP], p2: [RIGHT_END, Y_TOP], lineType: 'A' },
            { kind: 'line', p1: [BREAK2, Y_BOT], p2: [RIGHT_END, Y_BOT], lineType: 'A' },
            { kind: 'line', p1: [RIGHT_END, Y_TOP], p2: [RIGHT_END, Y_BOT], lineType: 'A' },
            { kind: 'line', p1: [BREAK2, CY], p2: [RIGHT_END + 10, CY], lineType: 'centre' },
          ],
        },
        {
          id: 3,
          instruction: 'Add the break symbol at each cut. For a solid ROUND bar the convention is an S-shaped curve with a small loop on one half (zigzag break lines are for flat parts and long breaks). It tells the reader that material has been left out of the DRAWING, not the real part.',
          calloutAt: [(BREAK1 + BREAK2) / 2, CY],
          reveals: [
            ...roundBreak(BREAK1, 1),
            ...roundBreak(BREAK2, -1),
          ],
        },
        {
          id: 4,
          instruction: 'Dimension the shaft\'s TRUE overall length. Even though the drawing is physically shortened, the dimension always states the real, full length of the part.',
          calloutAt: [(LEFT_END + RIGHT_END) / 2, Y_BOT + 20],
          reveals: [
            { kind: 'dimension', p1: [LEFT_END, Y_BOT + 14], p2: [RIGHT_END, Y_BOT + 14], offset: 6, text: '450 (TRUE LENGTH)' },
          ],
        },
      ],
    };
  })();

  // ── 6. Basic Bolted Joint — Two Plates (Introductory) ──
  (function () {
    const CX = 100, PLATE_L = 60, PLATE_R = 140;
    const P1_TOP = 60, P1_BOT = 72, P2_TOP = 72, P2_BOT = 88;
    const HOLE_R = 6; // clearance hole: a little larger than the 10 mm shank
    const HEAD_TOP = 48, HEAD_BOT = 60, HEAD_AF = 18, HEAD_R = HEAD_AF / Math.sqrt(3);
    const SHANK_R = 5, SHANK_BOT = 98;
    const NUT_TOP = 98, NUT_BOT = 110, NUT_R = HEAD_R;   // the nut has the same size across the flats as the head
    const TV_CY = 24;                                    // top view of the head, above the front view (3rd angle)
    const hexTV = [0, 60, 120, 180, 240, 300].map(a => [CX + HEAD_R * Math.cos(a * Math.PI / 180), TV_CY - HEAD_R * Math.sin(a * Math.PI / 180)]);
    // Head and nut drawn across corners, as they are conventionally shown in a front view:
    // a rectangle 2R wide with the two vertical edges between the three visible faces.
    function hexSide(top, bot, R) {
      return [
        { kind: 'polygon', points: [[CX - R, top], [CX + R, top], [CX + R, bot], [CX - R, bot]], lineType: 'A' },
        { kind: 'line', p1: [CX - R / 2, top], p2: [CX - R / 2, bot], lineType: 'A' },
        { kind: 'line', p1: [CX + R / 2, top], p2: [CX + R / 2, bot], lineType: 'A' },
      ];
    }

    CONSTRUCTIONS['basic-bolted-joint'] = {
      id: 'basic-bolted-joint', projection: 'third', title: 'Basic Bolted Joint — Two Plates',
      summary: 'An introduction to drawing a bolted assembly in section: two plates joined by a single bolt and nut, hatched correctly, with the fastener itself left unsectioned.',
      bounds: { w: 200, h: 150 },
      workbookPrompt: 'Draw the sectional front view of two plates joined by a bolt and nut. Hatch both plates but leave the bolt and nut unsectioned, and add a centre line through the assembly.',
      steps: [
        {
          id: 1,
          instruction: 'The head and the nut are hexagons, and the front view can only show their faces once you have the hexagon. Start with the TOP VIEW of the head, above the front view (3rd angle): its centre lines and the hexagon, 18 across the flats, with corners to the left and right. Project the corners straight down: the outer corners give the width of the head and the nut, the other corners the edges between their three faces.',
          calloutAt: [CX, TV_CY - HEAD_AF / 2],
          reveals: [
            { kind: 'line', p1: [CX - HEAD_R - 5, TV_CY], p2: [CX + HEAD_R + 5, TV_CY], lineType: 'centre' },
            { kind: 'line', p1: [CX, TV_CY - HEAD_AF / 2 - 5], p2: [CX, TV_CY + HEAD_AF / 2 + 5], lineType: 'centre' },
            { kind: 'polygon', points: hexTV, lineType: 'A' },
            ...[[CX - HEAD_R, TV_CY], [CX - HEAD_R / 2, TV_CY + HEAD_AF / 2], [CX + HEAD_R / 2, TV_CY + HEAD_AF / 2], [CX + HEAD_R, TV_CY]].map(c => ({ kind: 'line', p1: c, p2: [c[0], NUT_BOT], lineType: 'construction' })),
          ],
        },
        {
          id: 2,
          instruction: 'Draw the two plates with a clearance gap for the bolt hole, and the bolt (hex head and shank) passing through — drawn as a plain outline only. Fasteners are never hatched, even when the cutting plane runs straight through them. Draw the hexagon head across its corners, between the lines projected from the top view, so three faces show.',
          calloutAt: [CX, HEAD_TOP + 4],
          reveals: [
            // each plate is cut through its hole, so it shows as two pieces either side of the bolt
            ...[[P1_TOP, P1_BOT], [P2_TOP, P2_BOT]].flatMap(([t, b]) => [
              { kind: 'polygon', points: [[PLATE_L, t], [CX - HOLE_R, t], [CX - HOLE_R, b], [PLATE_L, b]], lineType: 'A' },
              { kind: 'polygon', points: [[CX + HOLE_R, t], [PLATE_R, t], [PLATE_R, b], [CX + HOLE_R, b]], lineType: 'A' },
            ]),
            ...hexSide(HEAD_TOP, HEAD_BOT, HEAD_R),
            { kind: 'line', p1: [CX - SHANK_R, HEAD_BOT], p2: [CX - SHANK_R, NUT_TOP], lineType: 'A' },
            { kind: 'line', p1: [CX + SHANK_R, HEAD_BOT], p2: [CX + SHANK_R, NUT_TOP], lineType: 'A' },
          ],
        },
        {
          id: 3,
          instruction: 'Hatch both plates, since the section cuts through solid material in each, and leave the bolt hole clear. The two plates touch, so hatch them in OPPOSITE directions; that is how the reader sees they are separate parts.',
          calloutAt: [PLATE_L + 15, (P1_TOP + P2_BOT) / 2],
          reveals: [
            ...hatchRect(PLATE_L, P1_TOP, (CX - HOLE_R) - PLATE_L, P1_BOT - P1_TOP, 4),
            ...hatchRect(CX + HOLE_R, P1_TOP, PLATE_R - (CX + HOLE_R), P1_BOT - P1_TOP, 4),
            ...hatchRect(PLATE_L, P2_TOP, (CX - HOLE_R) - PLATE_L, P2_BOT - P2_TOP, 4, true),
            ...hatchRect(CX + HOLE_R, P2_TOP, PLATE_R - (CX + HOLE_R), P2_BOT - P2_TOP, 4, true),
          ],
        },
        {
          id: 4,
          instruction: 'Add the nut at the bottom, also unsectioned and drawn across corners between the same projection lines, with the end of the bolt standing a little past it. Finish with a centre line through the whole assembly.',
          calloutAt: [CX, (NUT_TOP + NUT_BOT) / 2],
          reveals: [
            ...hexSide(NUT_TOP, NUT_BOT, NUT_R),
            { kind: 'polyline', points: [[CX - SHANK_R, NUT_BOT], [CX - SHANK_R, NUT_BOT + 3], [CX + SHANK_R, NUT_BOT + 3], [CX + SHANK_R, NUT_BOT]], lineType: 'A' },
            { kind: 'line', p1: [CX, HEAD_TOP - 6], p2: [CX, NUT_BOT + 8], lineType: 'centre' },
          ],
        },
        {
          id: 5,
          instruction: 'Dimension the plate thicknesses and label the views.',
          calloutAt: [PLATE_R + 25, (P1_TOP + P2_BOT) / 2],
          reveals: [
            { kind: 'label', at: [CX + HEAD_R + 8, TV_CY], text: 'TOP VIEW', size: 4.4, anchor: 'start', color: '#fde047' },
            { kind: 'dimension', p1: [PLATE_R + 10, P1_TOP], p2: [PLATE_R + 10, P1_BOT], offset: 0, text: (P1_BOT - P1_TOP).toFixed(0) },
            { kind: 'dimension', p1: [PLATE_R + 10, P2_TOP], p2: [PLATE_R + 10, P2_BOT], offset: 0, text: (P2_BOT - P2_TOP).toFixed(0) },
            { kind: 'label', at: [CX, NUT_BOT + 18], text: 'SECTIONAL FRONT VIEW', size: 4.4, anchor: 'middle', color: '#fde047' },
          ],
        },
      ],
    };
  })();

  // ── 7. Removed Section — Shaft with a Flat ──
  (function () {
    const CY = 90, R = 12, X0 = 40, X1 = 160, FLAT_X0 = 90, FLAT_X1 = 115, FLAT_DEPTH = 5;
    const SEC_CX = 140, SEC_CY = 45;
    // angle (below the horizontal) at which the flat meets the circle
    const FLAT_ANG = Math.asin((R - FLAT_DEPTH) / R) * 180 / Math.PI;
    CONSTRUCTIONS['removed-section-flat'] = {
      id: 'removed-section-flat', title: 'Removed Section — Shaft with a Flat',
      summary: 'A feature that\'s hard to read in the main view (a milled flat on a round shaft) can be shown clearly as a removed section — a true cross-section, drawn separately and labelled.',
      bounds: { w: 190, h: 120 },
      workbookPrompt: 'Draw the shaft with a flat milled into it, mark the section plane B-B, and draw the removed section showing the true cross-sectional shape (a circle with one flat side).',
      steps: [
        {
          id: 1,
          instruction: 'Draw the shaft with the flat visible as a shallow step in the top edge — hard to read fully from this view alone.',
          calloutAt: [(FLAT_X0 + FLAT_X1) / 2, CY - R],
          reveals: [
            { kind: 'line', p1: [X0, CY - R], p2: [FLAT_X0, CY - R], lineType: 'A' },
            { kind: 'line', p1: [FLAT_X0, CY - R], p2: [FLAT_X0, CY - R + FLAT_DEPTH], lineType: 'A' },
            { kind: 'line', p1: [FLAT_X0, CY - R + FLAT_DEPTH], p2: [FLAT_X1, CY - R + FLAT_DEPTH], lineType: 'A' },
            { kind: 'line', p1: [FLAT_X1, CY - R + FLAT_DEPTH], p2: [FLAT_X1, CY - R], lineType: 'A' },
            { kind: 'line', p1: [FLAT_X1, CY - R], p2: [X1, CY - R], lineType: 'A' },
            { kind: 'line', p1: [X0, CY + R], p2: [X1, CY + R], lineType: 'A' },
            { kind: 'line', p1: [X0, CY - R], p2: [X0, CY + R], lineType: 'A' },
            { kind: 'line', p1: [X1, CY - R], p2: [X1, CY + R], lineType: 'A' },
            { kind: 'line', p1: [X0 - 6, CY], p2: [X1 + 6, CY], lineType: 'centre' },
          ],
        },
        {
          id: 2,
          instruction: 'Mark the section plane B-B straight through the flat: a chain line, thick at the ends, with arrows showing which way to look.',
          calloutAt: [(FLAT_X0 + FLAT_X1) / 2, CY],
          reveals: [
            { kind: 'line', p1: [(FLAT_X0 + FLAT_X1) / 2, CY - R - 10], p2: [(FLAT_X0 + FLAT_X1) / 2, CY + R + 10], lineType: 'centre' },
            { kind: 'line', p1: [(FLAT_X0 + FLAT_X1) / 2, CY - R - 10], p2: [(FLAT_X0 + FLAT_X1) / 2, CY - R - 5], lineType: 'A' },
            { kind: 'line', p1: [(FLAT_X0 + FLAT_X1) / 2, CY + R + 5], p2: [(FLAT_X0 + FLAT_X1) / 2, CY + R + 10], lineType: 'A' },
            { kind: 'line', p1: [(FLAT_X0 + FLAT_X1) / 2, CY - R - 10], p2: [(FLAT_X0 + FLAT_X1) / 2 + 8, CY - R - 10], lineType: 'B' },
            { kind: 'line', p1: [(FLAT_X0 + FLAT_X1) / 2, CY + R + 10], p2: [(FLAT_X0 + FLAT_X1) / 2 + 8, CY + R + 10], lineType: 'B' },
            { kind: 'polyline', points: [[(FLAT_X0 + FLAT_X1) / 2 + 5, CY - R - 11.8], [(FLAT_X0 + FLAT_X1) / 2 + 8, CY - R - 10], [(FLAT_X0 + FLAT_X1) / 2 + 5, CY - R - 8.2]], lineType: 'B' },
            { kind: 'polyline', points: [[(FLAT_X0 + FLAT_X1) / 2 + 5, CY + R + 8.2], [(FLAT_X0 + FLAT_X1) / 2 + 8, CY + R + 10], [(FLAT_X0 + FLAT_X1) / 2 + 5, CY + R + 11.8]], lineType: 'B' },
            { kind: 'label', at: [(FLAT_X0 + FLAT_X1) / 2 - 12, CY - R - 12], text: 'B', size: 5, anchor: 'middle', color: '#fde047' },
            { kind: 'label', at: [(FLAT_X0 + FLAT_X1) / 2 - 12, CY + R + 16], text: 'B', size: 5, anchor: 'middle', color: '#fde047' },
          ],
        },
        {
          id: 3,
          instruction: 'Away from the main view, draw the full round guide circle for the removed section — the shaft\'s true diameter at that point.',
          calloutAt: [SEC_CX, SEC_CY],
          reveals: [
            { kind: 'circle', center: [SEC_CX, SEC_CY], r: R, lineType: 'construction' },
            { kind: 'line', p1: [SEC_CX - R - 5, SEC_CY], p2: [SEC_CX + R + 5, SEC_CY], lineType: 'centre' },
            { kind: 'line', p1: [SEC_CX, SEC_CY - R - 5], p2: [SEC_CX, SEC_CY + R + 5], lineType: 'centre' },
          ],
        },
        {
          id: 4,
          instruction: 'Cut the flat into the circle at the SAME depth as the main view, hatch the solid material, and label it SECTION B-B.',
          calloutAt: [SEC_CX, SEC_CY - R + FLAT_DEPTH / 2],
          reveals: [
            { kind: 'line', p1: [SEC_CX - Math.sqrt(R * R - (R - FLAT_DEPTH) * (R - FLAT_DEPTH)), SEC_CY - R + FLAT_DEPTH], p2: [SEC_CX + Math.sqrt(R * R - (R - FLAT_DEPTH) * (R - FLAT_DEPTH)), SEC_CY - R + FLAT_DEPTH], lineType: 'A' },
            { kind: 'arc-construction', center: [SEC_CX, SEC_CY], r: R, startDeg: -FLAT_ANG, endDeg: 180 + FLAT_ANG, lineType: 'A' },
            ...hatchCircleBelow(SEC_CX, SEC_CY, R, SEC_CY - R + FLAT_DEPTH, 3),
            { kind: 'label', at: [SEC_CX - R, SEC_CY + R + 12], text: 'SECTION B-B', size: 4.4, anchor: 'start', color: '#fde047' },
          ],
        },
      ],
    };
  })();

  // ── 8. Assembling Two Given Components (Reading Exercise) ──
  (function () {
    const R = 7;
    const BASE_G = { x: 30, y: 105, w: 55, h: 30 }; // given base
    const PIN_G = { x: 100, y: 111, w: 55, h: R * 2 }; // given pin, y matches hole centre
    const holeCY = BASE_G.y + BASE_G.h / 2;
    const BASE_A = { x: 30, y: 40, w: 55, h: 30 }; // assembled position
    const pinCY = BASE_A.y + BASE_A.h / 2;

    CONSTRUCTIONS['assembling-given-parts'] = {
      id: 'assembling-given-parts', title: 'Assembling Two Given Components',
      summary: 'Given two separate component drawings — a base and a pin — redraw them assembled and sectioned, applying every convention from this chapter in one exercise.',
      bounds: { w: 175, h: 150 },
      workbookPrompt: 'Given the base (with its through-hole) and the pin, redraw them assembled: the pin through the base, hole and shaft on a shared centre line, base hatched, pin left unsectioned.',
      steps: [
        {
          id: 1,
          instruction: 'GIVEN: the base, with a through-hole shown hidden (its axis runs left-right, so it\'s concealed from this view) — and separately, the pin that fits it. Study both before assembling.',
          calloutAt: [BASE_G.x + BASE_G.w / 2, BASE_G.y + BASE_G.h / 2],
          reveals: [
            { kind: 'polygon', points: [[BASE_G.x, BASE_G.y], [BASE_G.x + BASE_G.w, BASE_G.y], [BASE_G.x + BASE_G.w, BASE_G.y + BASE_G.h], [BASE_G.x, BASE_G.y + BASE_G.h]], lineType: 'A' },
            { kind: 'line', p1: [BASE_G.x, holeCY - R], p2: [BASE_G.x + BASE_G.w, holeCY - R], lineType: 'hidden' },
            { kind: 'line', p1: [BASE_G.x, holeCY + R], p2: [BASE_G.x + BASE_G.w, holeCY + R], lineType: 'hidden' },
            { kind: 'line', p1: [BASE_G.x - 6, holeCY], p2: [BASE_G.x + BASE_G.w + 6, holeCY], lineType: 'centre' },
            { kind: 'label', at: [BASE_G.x, BASE_G.y - 5], text: 'GIVEN: BASE', size: 4, anchor: 'start', color: '#94a3b8' },
            { kind: 'polygon', points: [[PIN_G.x, PIN_G.y], [PIN_G.x + PIN_G.w, PIN_G.y], [PIN_G.x + PIN_G.w, PIN_G.y + PIN_G.h], [PIN_G.x, PIN_G.y + PIN_G.h]], lineType: 'A' },
            { kind: 'line', p1: [PIN_G.x - 6, PIN_G.y + R], p2: [PIN_G.x + PIN_G.w + 6, PIN_G.y + R], lineType: 'centre' },
            { kind: 'label', at: [PIN_G.x, PIN_G.y - 5], text: 'GIVEN: PIN', size: 4, anchor: 'start', color: '#94a3b8' },
          ],
        },
        {
          id: 2,
          instruction: 'Redraw the base in its assembled position, then slide the pin through the hole — the pin now runs the full width, on the shared centre line.',
          calloutAt: [BASE_A.x + BASE_A.w / 2, pinCY],
          reveals: [
            { kind: 'polygon', points: [[BASE_A.x, BASE_A.y], [BASE_A.x + BASE_A.w, BASE_A.y], [BASE_A.x + BASE_A.w, BASE_A.y + BASE_A.h], [BASE_A.x, BASE_A.y + BASE_A.h]], lineType: 'A' },
            { kind: 'line', p1: [BASE_A.x - 15, pinCY - R], p2: [BASE_A.x + BASE_A.w + 15, pinCY - R], lineType: 'A' },
            { kind: 'line', p1: [BASE_A.x - 15, pinCY + R], p2: [BASE_A.x + BASE_A.w + 15, pinCY + R], lineType: 'A' },
            { kind: 'line', p1: [BASE_A.x - 21, pinCY], p2: [BASE_A.x + BASE_A.w + 21, pinCY], lineType: 'centre' },
          ],
        },
        {
          id: 3,
          instruction: 'Section the assembly: hatch the base, since the cutting plane slices through its solid material — but leave the pin itself unhatched, the same fastener/shaft convention used throughout this chapter.',
          calloutAt: [BASE_A.x + 12, BASE_A.y + 8],
          reveals: [
            ...hatchRect(BASE_A.x, BASE_A.y, BASE_A.w, pinCY - R - BASE_A.y, 4),
            ...hatchRect(BASE_A.x, pinCY + R, BASE_A.w, (BASE_A.y + BASE_A.h) - (pinCY + R), 4),
          ],
        },
        {
          id: 4,
          instruction: 'Dimension the pin diameter and label the completed assembly.',
          calloutAt: [BASE_A.x + BASE_A.w + 30, pinCY],
          reveals: [
            { kind: 'dimension', p1: [BASE_A.x + BASE_A.w + 30, pinCY - R], p2: [BASE_A.x + BASE_A.w + 30, pinCY + R], offset: 0, text: '⌀' + (R * 2) },
            { kind: 'label', at: [BASE_A.x, BASE_A.y - 6], text: 'ASSEMBLED & SECTIONED', size: 4.4, anchor: 'start', color: '#fde047' },
          ],
        },
      ],
    };
  })();

  // ── Exercises: a dimensioned isometric is GIVEN, draw three views in 3rd angle ──
  // Shared layout: the isometric on the left, the answer views on the right — front view,
  // top view ABOVE it, right view to its RIGHT, depth carried across by a 45° mitre line.
  function threeViews(o, L, D, H, gap) {
    const fx = o[0], fy = o[1];                       // front view: bottom-left corner
    const tyFront = fy - H - gap;                     // top view: screen y of its FRONT edge (nearest the FV)
    const sx = fx + L + gap;                          // right view: screen x of its FRONT edge (nearest the FV)
    return {
      fv: (x, z) => [fx + x, fy - z],
      tv: (x, y) => [fx + x, tyFront - y],
      sv: (y, z) => [sx + y, fy - z],
      mitre: [[sx, tyFront], [sx + D + 8, tyFront - D - 8]],
      // depth projector: from the top view across to the mitre, then down to the right view
      depth: y => [
        { kind: 'line', p1: [fx + L, tyFront - y], p2: [sx + y, tyFront - y], lineType: 'construction' },
        { kind: 'line', p1: [sx + y, tyFront - y], p2: [sx + y, fy - H], lineType: 'construction' },
      ],
    };
  }

  // ── 9. Guide block: given isometric → three views ──
  (function () {
    const IK = global.IsoKit;
    const L = 70, D = 40, H = 45, T = 15, UP = 20, HX = 20, HY = 20, HR = 6;
    const prof = [[0, 0], [L, 0], [L, H], [L - UP, H], [L - UP, T], [0, T]];
    const O = [40, 128];
    const iso = IK.lines3(O, IK.visibleEdges(IK.extrude(prof, 'xz', 0, D)), 'A');
    const V = threeViews([128, 128], L, D, H, 14);

    CONSTRUCTIONS['ortho-from-iso-guide-block'] = {
      id: 'ortho-from-iso-guide-block', title: 'From an Isometric: Guide Block', projection: 'third',
      summary: 'Read a dimensioned isometric and draw the front, top and right views in 3rd-angle projection, with hidden detail and centre lines.',
      bounds: { w: 280, h: 140 },
      workbookPrompt: 'The isometric drawing of a guide block is given. Draw, full size in 3rd-angle projection: the front view (in the direction of the arrow), the top view and the right view. Show hidden detail and centre lines.',
      steps: [
        {
          id: 1,
          instruction: 'GIVEN: the dimensioned isometric. Find the overall sizes (70 long, 40 deep, 45 high), the 15 mm base, the 20 mm upright at the right-hand end, and the Ø12 hole through the base, 20 from the left end and centred in the depth. The arrow shows the front-view direction.',
          calloutAt: IK.P(O, L / 2, D / 2, H),
          reveals: [
            ...iso,
            { kind: 'polyline', points: IK.circle(O, [HX, HY, T], HR, 'xy'), lineType: 'A' },
            { kind: 'line', p1: IK.P(O, HX - 10, HY, T), p2: IK.P(O, HX + 10, HY, T), lineType: 'centre' },
            { kind: 'line', p1: IK.P(O, HX, HY - 10, T), p2: IK.P(O, HX, HY + 10, T), lineType: 'centre' },
            IK.dim(O, [0, 0, 0], [L, 0, 0], IK.DIR.negY, 10, L),
            IK.dim(O, [0, 0, 0], [0, D, 0], IK.DIR.negX, 10, D),
            IK.dim(O, [L, 0, 0], [L, 0, H], IK.DIR.negY, 10, H),
            IK.dim(O, [0, D, 0], [0, D, T], IK.DIR.negX, 8, T),
            IK.dim(O, [L - UP, D, H], [L, D, H], IK.DIR.y, 8, UP),
            { kind: 'line', p1: IK.P(O, HX - HR * 0.7, HY - HR * 0.7, T), p2: [IK.P(O, 0, D, H)[0] - 6, IK.P(O, 0, D, H)[1] - 6], lineType: 'B' },
            { kind: 'label', at: [IK.P(O, 0, D, H)[0] - 8, IK.P(O, 0, D, H)[1] - 8], text: 'Ø12 THROUGH, 20 FROM LEFT END', size: 3.2, anchor: 'middle', color: '#e8eaf2' },
            { kind: 'polyline', points: [IK.P(O, 8, -34, 7), IK.P(O, 8, -18, 7)], lineType: 'B' },
            { kind: 'polyline', points: [IK.P(O, 7, -21, 8.2), IK.P(O, 8, -18, 7), IK.P(O, 9.2, -21, 6)], lineType: 'B' },
            { kind: 'label', at: IK.P(O, 8, -40, 7), text: 'FRONT', size: 3.2, anchor: 'middle', color: '#e8eaf2' },
          ],
        },
        {
          id: 2,
          instruction: 'FRONT VIEW: looking in the arrow\'s direction you see the L-shaped end profile: 70 long, the 15 mm base and the 20 mm upright, 45 high. The hole runs vertically through the base, so here it is HIDDEN: two short broken lines 12 apart, with its centre line.',
          calloutAt: V.fv(L / 2, T / 2),
          reveals: [
            { kind: 'polygon', points: prof.map(([x, z]) => V.fv(x, z)), lineType: 'A' },
            { kind: 'line', p1: V.fv(HX - HR, 0), p2: V.fv(HX - HR, T), lineType: 'hidden' },
            { kind: 'line', p1: V.fv(HX + HR, 0), p2: V.fv(HX + HR, T), lineType: 'hidden' },
            { kind: 'line', p1: V.fv(HX, -4), p2: V.fv(HX, T + 4), lineType: 'centre' },
          ],
        },
        {
          id: 3,
          instruction: 'TOP VIEW, directly ABOVE the front view (3rd angle): project the widths up. From above you see a 70 x 40 rectangle, the line where the upright meets the base, and the hole as a full circle (it is visible from above), with two centre lines.',
          calloutAt: V.tv(L / 2, D / 2),
          reveals: [
            ...[0, HX, L - UP, L].map(x => ({ kind: 'line', p1: V.fv(x, x === HX ? T : (x === 0 ? T : H)), p2: V.tv(x, 0), lineType: 'construction' })),
            { kind: 'polygon', points: [V.tv(0, 0), V.tv(L, 0), V.tv(L, D), V.tv(0, D)], lineType: 'A' },
            { kind: 'line', p1: V.tv(L - UP, 0), p2: V.tv(L - UP, D), lineType: 'A' },
            { kind: 'circle', center: V.tv(HX, HY), r: HR, lineType: 'A' },
            { kind: 'line', p1: V.tv(HX - HR - 4, HY), p2: V.tv(HX + HR + 4, HY), lineType: 'centre' },
            { kind: 'line', p1: V.tv(HX, HY - HR - 4), p2: V.tv(HX, HY + HR + 4), lineType: 'centre' },
          ],
        },
        {
          id: 4,
          instruction: 'RIGHT VIEW, to the RIGHT of the front view. Heights come straight across from the front view; depths come from the top view, across to a 45° mitre line and down. From the right you see only the end of the upright, so the step (at 15 mm) and the hole are hidden.',
          calloutAt: V.sv(D / 2, H / 2),
          reveals: [
            { kind: 'line', p1: V.mitre[0], p2: V.mitre[1], lineType: 'construction' },
            ...V.depth(0), ...V.depth(D), ...V.depth(HY - HR), ...V.depth(HY + HR),
            ...[0, T, H].map(z => ({ kind: 'line', p1: V.fv(L, z), p2: V.sv(0, z), lineType: 'construction' })),
            { kind: 'polygon', points: [V.sv(0, 0), V.sv(D, 0), V.sv(D, H), V.sv(0, H)], lineType: 'A' },
            { kind: 'line', p1: V.sv(0, T), p2: V.sv(D, T), lineType: 'hidden' },
            { kind: 'line', p1: V.sv(HY - HR, 0), p2: V.sv(HY - HR, T), lineType: 'hidden' },
            { kind: 'line', p1: V.sv(HY + HR, 0), p2: V.sv(HY + HR, T), lineType: 'hidden' },
            { kind: 'line', p1: V.sv(HY, -4), p2: V.sv(HY, T + 4), lineType: 'centre' },
          ],
        },
      ],
    };
  })();

  // ── 10. Lug base: given isometric → three views ──
  (function () {
    const IK = global.IsoKit;
    const L = 80, D = 50, T = 12;                       // base plate
    const LX0 = 50, LX1 = 80, LY0 = 38, LY1 = 50;       // upright lug at the back right
    const CZ = 37, R = 15, HR = 7, CX = (LX0 + LX1) / 2;
    const O = [52, 132];
    const p = (x, y, z) => IK.P(O, x, y, z);
    const ln = (a, b, t) => ({ kind: 'line', p1: p(...a), p2: p(...b), lineType: t || 'A' });
    // visible edges, worked out for this view direction (front-left, from above)
    const isoEdges = [
      ln([0, 0, 0], [L, 0, 0]), ln([0, 0, 0], [0, D, 0]), ln([0, 0, 0], [0, 0, T]), ln([L, 0, 0], [L, 0, T]), ln([0, D, 0], [0, D, T]),
      ln([0, 0, T], [L, 0, T]), ln([0, 0, T], [0, D, T]), ln([0, D, T], [LX0, D, T]), ln([L, 0, T], [L, LY0, T]),
      ln([LX0, LY0, T], [LX1, LY0, T]), ln([LX0, LY0, T], [LX0, LY0, CZ]), ln([LX1, LY0, T], [LX1, LY0, CZ]),
      ln([LX0, LY0, T], [LX0, LY1, T]), ln([LX0, LY1, T], [LX0, LY1, CZ]), ln([LX0, LY0, CZ], [LX0, LY1, CZ]),
      // the curved top shows from 45° (where it turns away) round to the left side
      ln([CX + R * Math.cos(Math.PI / 4), LY0, CZ + R * Math.sin(Math.PI / 4)], [CX + R * Math.cos(Math.PI / 4), LY1, CZ + R * Math.sin(Math.PI / 4)]),
    ];
    const V = threeViews([150, 132], L, D, CZ + R, 14);

    CONSTRUCTIONS['ortho-from-iso-lug-base'] = {
      id: 'ortho-from-iso-lug-base', title: 'From an Isometric: Lug Base', projection: 'third',
      summary: 'A base plate with an upright lug that has a rounded top and a hole: the hole is a circle in one view and hidden lines in the other two.',
      bounds: { w: 300, h: 140 },
      workbookPrompt: 'The isometric drawing of a lug base is given. Draw, full size in 3rd-angle projection: the front view (in the direction of the arrow), the top view and the right view. Show hidden detail and centre lines.',
      steps: [
        {
          id: 1,
          instruction: 'GIVEN: the dimensioned isometric. The plate is 80 x 50 x 12. The lug stands at the back right: 30 wide, 12 thick, with a semicircular top (R15) whose centre is 37 above the bottom, and a Ø14 hole through it on that centre.',
          calloutAt: p(L / 2, D / 2, T),
          reveals: [
            ...isoEdges,
            { kind: 'polyline', points: IK.circle(O, [CX, LY0, CZ], R, 'xz', 0, 180), lineType: 'A' },
            { kind: 'polyline', points: IK.circle(O, [CX, LY1, CZ], R, 'xz', 45, 180), lineType: 'A' },
            { kind: 'polyline', points: IK.circle(O, [CX, LY0, CZ], HR, 'xz'), lineType: 'A' },
            { kind: 'line', p1: p(CX - R - 4, LY0, CZ), p2: p(CX + R + 4, LY0, CZ), lineType: 'centre' },
            { kind: 'line', p1: p(CX, LY0, CZ - R - 4), p2: p(CX, LY0, CZ + R + 4), lineType: 'centre' },
            IK.dim(O, [0, 0, 0], [L, 0, 0], IK.DIR.negY, 10, L),
            IK.dim(O, [0, 0, 0], [0, D, 0], IK.DIR.negX, 10, D),
            IK.dim(O, [0, D, 0], [0, D, T], IK.DIR.negX, 8, T),
            IK.dim(O, [LX0, LY1, T], [LX1, LY1, T], IK.DIR.y, 26, LX1 - LX0),
            { kind: 'label', at: [p(CX, LY0, CZ + R)[0] + 12, p(CX, LY0, CZ + R)[1] - 6], text: 'R15, Ø14 HOLE', size: 3.2, anchor: 'start', color: '#e8eaf2' },
            { kind: 'label', at: [p(CX, LY0, CZ + R)[0] + 12, p(CX, LY0, CZ + R)[1] - 1.5], text: 'CENTRE 37 HIGH, LUG 12 THICK', size: 3.2, anchor: 'start', color: '#e8eaf2' },
            { kind: 'polyline', points: [p(30, -22, 8), p(30, -6, 8)], lineType: 'B' },
            { kind: 'polyline', points: [p(29, -9, 9.2), p(30, -6, 8), p(31.2, -9, 7)], lineType: 'B' },
            { kind: 'label', at: p(30, -26, 8), text: 'FRONT', size: 3.2, anchor: 'middle', color: '#e8eaf2' },
          ],
        },
        {
          id: 2,
          instruction: 'FRONT VIEW: the plate is an 80 x 12 rectangle. The lug stands on it at the right: vertical sides up to the centre height, then a semicircle. Its hole runs from front to back, so here you look straight into it: a full circle, with two centre lines.',
          calloutAt: V.fv(CX, CZ),
          reveals: [
            { kind: 'polygon', points: [V.fv(0, 0), V.fv(L, 0), V.fv(L, T), V.fv(0, T)], lineType: 'A' },
            { kind: 'line', p1: V.fv(LX0, T), p2: V.fv(LX0, CZ), lineType: 'A' },
            { kind: 'line', p1: V.fv(LX1, T), p2: V.fv(LX1, CZ), lineType: 'A' },
            { kind: 'arc-construction', center: V.fv(CX, CZ), r: R, startDeg: 180, endDeg: 360, lineType: 'A' },
            { kind: 'circle', center: V.fv(CX, CZ), r: HR, lineType: 'A' },
            { kind: 'line', p1: V.fv(CX - R - 4, CZ), p2: V.fv(CX + R + 4, CZ), lineType: 'centre' },
            { kind: 'line', p1: V.fv(CX, T - 3), p2: V.fv(CX, CZ + R + 4), lineType: 'centre' },
          ],
        },
        {
          id: 3,
          instruction: 'TOP VIEW above it: the 80 x 50 plate, with the top of the lug at the back right (its front edge and left side are visible lines). The hole runs front to back inside the lug, so from above it is HIDDEN: two broken lines 14 apart, with a centre line.',
          calloutAt: V.tv(CX, (LY0 + LY1) / 2),
          reveals: [
            ...[0, LX0, LX1].map(x => ({ kind: 'line', p1: V.fv(x, x === 0 ? T : CZ), p2: V.tv(x, 0), lineType: 'construction' })),
            { kind: 'polygon', points: [V.tv(0, 0), V.tv(L, 0), V.tv(L, D), V.tv(0, D)], lineType: 'A' },
            { kind: 'line', p1: V.tv(LX0, LY0), p2: V.tv(LX1, LY0), lineType: 'A' },
            { kind: 'line', p1: V.tv(LX0, LY0), p2: V.tv(LX0, LY1), lineType: 'A' },
            { kind: 'line', p1: V.tv(CX - HR, LY0), p2: V.tv(CX - HR, LY1), lineType: 'hidden' },
            { kind: 'line', p1: V.tv(CX + HR, LY0), p2: V.tv(CX + HR, LY1), lineType: 'hidden' },
            { kind: 'line', p1: V.tv(CX, LY0 - 4), p2: V.tv(CX, LY1 + 4), lineType: 'centre' },
          ],
        },
        {
          id: 4,
          instruction: 'RIGHT VIEW: heights across from the front view, depths via the mitre line. You see the plate end (50 x 12) and the end of the lug at the back, up to 52 high (the round top is seen edge-on as a straight line). The hole is hidden: two broken lines, with a centre line.',
          calloutAt: V.sv((LY0 + LY1) / 2, CZ),
          reveals: [
            { kind: 'line', p1: V.mitre[0], p2: V.mitre[1], lineType: 'construction' },
            ...V.depth(0), ...V.depth(D), ...V.depth(LY0),
            ...[T, CZ + R, CZ - HR, CZ + HR].map(z => ({ kind: 'line', p1: V.fv(L, z), p2: V.sv(0, z), lineType: 'construction' })),
            { kind: 'polygon', points: [V.sv(0, 0), V.sv(D, 0), V.sv(D, T), V.sv(0, T)], lineType: 'A' },
            { kind: 'polygon', points: [V.sv(LY0, T), V.sv(LY1, T), V.sv(LY1, CZ + R), V.sv(LY0, CZ + R)], lineType: 'A' },
            { kind: 'line', p1: V.sv(LY0, CZ - HR), p2: V.sv(LY1, CZ - HR), lineType: 'hidden' },
            { kind: 'line', p1: V.sv(LY0, CZ + HR), p2: V.sv(LY1, CZ + HR), lineType: 'hidden' },
            { kind: 'line', p1: V.sv(LY0 - 4, CZ), p2: V.sv(LY1 + 4, CZ), lineType: 'centre' },
          ],
        },
      ],
    };
  })();

  // ── Practice questions ──
  const PRACTICE_QUESTIONS = [
    {
      text: 'CAPS Grade 10 mechanical drawings use which projection angle?',
      options: ['3rd-angle projection', '1st-angle projection', '2nd-angle projection', 'Isometric projection'],
      answer: 0,
      explanation: 'Grade 10 mechanical/working drawings use 3rd-angle projection. (Solid geometry and civil drawing later in the year use 1st-angle projection instead — the two are not interchangeable.)',
    },
    {
      text: 'In 3rd-angle projection, where is the top view placed relative to the front view?',
      options: ['Directly above the front view', 'Directly below the front view', 'To the left of the front view', 'It can be placed anywhere'],
      answer: 0,
      explanation: 'In 3rd-angle projection, each view is placed on the same side as the direction you\'re viewing from — so the top view sits directly above the front view.',
    },
    {
      text: 'Where is the right side view placed relative to the front view in 3rd-angle projection?',
      options: ['To the right of the front view', 'To the left of the front view', 'Above the front view', 'Below the top view'],
      answer: 0,
      explanation: 'The right side view is placed to the right of the front view, aligned by height using projection lines.',
    },
    {
      text: 'An edge or hole that cannot be seen directly in a particular view is drawn using:',
      options: ['A dashed hidden-detail line', 'A thick continuous Type A line', 'A centre (chain) line', 'No line at all — it is left out'],
      answer: 0,
      explanation: 'Features that exist but are hidden behind other material in a specific view are drawn as dashed hidden-detail lines, so the reader knows they are there without seeing them directly.',
    },
    {
      text: 'What is the purpose of a cutting-plane line on a drawing?',
      options: [
        'It shows exactly where an imaginary cut is made through the object to reveal a sectional view',
        'It marks the centre of every hole',
        'It shows where to physically cut the real material with a saw',
        'It replaces the need for a title block',
      ],
      answer: 0,
      explanation: 'A cutting-plane line (a chain line with direction arrows, usually labelled e.g. A-A) marks exactly where an imaginary slice is made through the object so its hidden internal detail can be drawn as a visible sectional view.',
    },
    {
      text: 'In a sectional view, a hole or edge that was previously hidden and is now exposed by the cut is drawn as:',
      options: ['A solid Type A line, since the cutting plane exposes it directly', 'Still a dashed hidden line', 'A centre line only', 'It is left blank'],
      answer: 0,
      explanation: 'Once the cutting plane exposes a feature, it is no longer hidden in that view — it becomes a solid, visible Type A line.',
    },
    {
      text: 'What convention shows solid material that the cutting plane has sliced through?',
      options: ['Thin, evenly-spaced 45° hatching lines', 'Filling the area solid black', 'Thick dashed lines', 'A centre line grid'],
      answer: 0,
      explanation: 'Solid material cut through by the section is shown using thin, evenly-spaced hatching lines, conventionally drawn at 45°. Empty space (like a pocket or hole) is never hatched.',
    },
    {
      text: 'Why is a centre line added through a hole in every view it appears in?',
      options: [
        'It marks the true centre/axis of the hole, which is needed for accurate dimensioning',
        'It is purely decorative',
        'It replaces the need to draw the hole itself',
        'It only appears in the top view, never in other views',
      ],
      answer: 0,
      explanation: 'A centre line marks the true axis of symmetry of a round feature, and dimensions to a hole are always measured to its centre line — so it needs to appear in every view that shows the hole.',
    },
    {
      text: 'For a symmetric part, why is only HALF of it sectioned in a half-sectional view?',
      options: [
        'The unsectioned half is a mirror image of the sectioned half, so drawing it again (even as hidden detail) would only clutter the view',
        'Half sections are only used on parts with no internal features at all',
        'It saves the draughtsman time and is otherwise meaningless',
        'The unsectioned half must still be hatched, just at a different angle',
      ],
      answer: 0,
      explanation: 'A half-sectional view relies on the part\'s symmetry: the sectioned half reveals the internal detail, and since the other half is identical, it is left as a plain exterior view with no extra lines.',
    },
    {
      text: 'Why is an auxiliary view needed to show the true shape of an inclined surface, when the front and top views are already given?',
      options: [
        'An inclined surface is foreshortened (distorted) in every standard view — only a view projected perpendicular to it shows its true size and shape',
        'Auxiliary views are only decorative and are not actually required',
        'The front view always already shows every surface true size',
        'Auxiliary views replace the front and top views entirely',
      ],
      answer: 0,
      explanation: 'Because an inclined surface is not parallel to any of the three standard viewing directions, all three standard views foreshorten it — an auxiliary view, projected perpendicular to the surface itself via a fold line, is the only view that shows it undistorted.',
    },
    {
      text: 'What is the purpose of the break-line convention on a long, uniform shaft?',
      options: [
        'It lets the middle (uninteresting, uniform) section be left out of the drawing to save space, while the part is still dimensioned at its true, full length',
        'It indicates the exact point where the real part must be physically cut',
        'It means the shaft\'s length is unknown and cannot be dimensioned',
        'It is only used for shafts, never for pipes or bars',
      ],
      answer: 0,
      explanation: 'A break line removes a uniform, uninteresting middle section from the DRAWING (never from the real part), keeping the drawing compact while the true overall length is still stated in the dimension.',
    },
  ];

  global.CONSTRUCTIONS = CONSTRUCTIONS;
  global.CONSTRUCTION_ORDER = [
    'l-bracket-views', 'sectional-view', 'half-sectional-view', 'auxiliary-view',
    'break-line-shaft', 'basic-bolted-joint', 'removed-section-flat', 'assembling-given-parts',
    'ortho-from-iso-guide-block', 'ortho-from-iso-lug-base',
  ];
  global.PRACTICE_QUESTIONS = PRACTICE_QUESTIONS;
})(window);
