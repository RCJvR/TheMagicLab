/* Math Magician Grade 8 — sims for chapters 8–13 (constructions, geometry of
   2D shapes, fractions, decimals, Pythagoras). See sims.js. */
(function () {
  'use strict';
  const S = window.MMSims8;
  if (!S) return;
  const rad = d => d * Math.PI / 180;

  // ── construction player ────────────────────────────────────────────
  // Geometry in screen pixels; angles in degrees, counter-clockwise, y up.
  const G = {
    at: (o, deg, r) => [o[0] + r * Math.cos(rad(deg)), o[1] - r * Math.sin(rad(deg))],
    dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]),
    ang: (o, p) => Math.atan2(o[1] - p[1], p[0] - o[0]) * 180 / Math.PI,
    // intersections of two circles; returns [upper, lower] (by screen y)
    cc(c1, r1, c2, r2) {
      const d = G.dist(c1, c2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
      const mx = c1[0] + a * (c2[0] - c1[0]) / d, my = c1[1] + a * (c2[1] - c1[1]) / d;
      const p1 = [mx + h * (c2[1] - c1[1]) / d, my - h * (c2[0] - c1[0]) / d], p2 = [mx - h * (c2[1] - c1[1]) / d, my + h * (c2[0] - c1[0]) / d];
      return p1[1] < p2[1] ? [p1, p2] : [p2, p1];
    },
    // where ray o→dir (deg) meets ray p→dir2
    // a short compass arc centred on c that passes through point p
    arcTo: (c, p, center, span) => ({ t: 'arc', c, r: G.dist(c, p), a0: G.ang(c, p) - (span || 16), a1: G.ang(c, p) + (span || 16), center }),
    rr(o, d1, p, d2) {
      const u = [Math.cos(rad(d1)), -Math.sin(rad(d1))], v = [Math.cos(rad(d2)), -Math.sin(rad(d2))];
      const den = u[0] * v[1] - u[1] * v[0], t = ((p[0] - o[0]) * v[1] - (p[1] - o[1]) * v[0]) / den;
      return [o[0] + t * u[0], o[1] + t * u[1]];
    }
  };
  function drawOp(U, op, col) {
    const f = n => n.toFixed(1);
    switch (op.t) {
      case 'seg': return U.line(f(op.a[0]), f(op.a[1]), f(op.b[0]), f(op.b[1]), col, op.w || 2.5);
      case 'ray': { const e = G.at(op.a, G.ang(op.a, op.b), op.len || 330); return U.line(f(op.a[0]), f(op.a[1]), f(e[0]), f(e[1]), col, 2) + U.arrow(e[0] - 0.01 * (e[0] - op.a[0]), e[1] - 0.01 * (e[1] - op.a[1]), e[0], e[1], col, 2); }
      case 'line': { const d = G.ang(op.a, op.b), e1 = G.at(op.a, d, op.len || 400), e2 = G.at(op.a, d + 180, op.back || 60); return U.line(f(e2[0]), f(e2[1]), f(e1[0]), f(e1[1]), col, 2, 'stroke-dasharray="7 5"'); }
      case 'arc': {
        const s = G.at(op.c, op.a0, op.r), e = G.at(op.c, op.a1, op.r), span = ((op.a1 - op.a0) % 360 + 360) % 360;
        return `<path d="M${f(s[0])} ${f(s[1])} A${op.r} ${op.r} 0 ${span > 180 ? 1 : 0} 0 ${f(e[0])} ${f(e[1])}" fill="none" stroke="${col}" stroke-width="1.6"/>` + (op.center ? U.circle(f(op.c[0]), f(op.c[1]), 3, col) : '');
      }
      case 'pt': { const off = op.off || [-14, -10]; return U.circle(f(op.p[0]), f(op.p[1]), 4, col) + (op.label ? U.text(f(op.p[0] + off[0]), f(op.p[1] + off[1]), op.label, col, 16, 'middle', 'font-weight="700"') : ''); }
      case 'right': { const a = G.at(op.v, op.d1, 14), b = G.at(op.v, op.d2, 14), c = [a[0] + b[0] - op.v[0], a[1] + b[1] - op.v[1]]; return `<path d="M${f(a[0])} ${f(a[1])} L${f(c[0])} ${f(c[1])} L${f(b[0])} ${f(b[1])}" fill="none" stroke="${col}" stroke-width="1.6"/>`; }
      case 'angle': { const r = op.r || 34, s = G.at(op.v, op.d1, r), e = G.at(op.v, op.d2, r), mid = G.at(op.v, (op.d1 + op.d2) / 2, r + 18); return `<path d="M${f(s[0])} ${f(s[1])} A${r} ${r} 0 0 0 ${f(e[0])} ${f(e[1])}" fill="none" stroke="${col}" stroke-width="1.6"/>` + (op.label ? U.text(f(mid[0]), f(mid[1] + 5), op.label, col, 14) : ''); }
      case 'txt': return U.text(f(op.p[0]), f(op.p[1]), op.s, col, op.size || 14, op.anchor || 'middle');
      case 'poly': return `<polygon points="${op.pts.map(p => p.map(f).join(',')).join(' ')}" fill="${op.fill || 'rgba(158,212,60,.12)'}" stroke="${col}" stroke-width="2.5"/>`;
    }
    return '';
  }
  function construction(root, L, U, sets) {
    root.innerHTML = `<div class="g8-row">${sets.map((s, i) => `<button class="g8-btn ghost" data-set="${i}" aria-pressed="${i === 0}">${s.name}</button>`).join('')}</div>
      <div class="g8-stage"><svg viewBox="0 0 640 340" data-k="svg"></svg></div>
      <div class="g8-out" data-k="cap"></div>
      <div class="g8-row"><button class="g8-btn ghost" data-k="prev">◀ ${U.af ? 'Terug' : 'Back'}</button><button class="g8-btn" data-k="next">${U.af ? 'Volgende stap' : 'Next step'} ▶</button><button class="g8-btn ghost" data-k="all">${U.af ? 'Wys alles' : 'Show all'}</button><span class="g8-val" data-k="n"></span></div>`;
    let set = 0, k = 1;
    function draw() {
      const st = sets[set].steps; k = Math.max(1, Math.min(st.length, k));
      let h = '';
      st.slice(0, k).forEach((s, i) => s.ops.forEach(op => { h += drawOp(U, op, i === k - 1 ? '#fcd34d' : (op.t === 'arc' ? 'rgba(148,163,184,.7)' : '#e2e8f0')); }));
      U.q(root, 'svg').innerHTML = h;
      U.q(root, 'cap').innerHTML = `<b>${U.af ? 'Stap' : 'Step'} ${k}:</b> ${st[k - 1].cap}`;
      U.q(root, 'n').textContent = `${k} / ${st.length}`;
      U.q(root, 'prev').disabled = k === 1; U.q(root, 'next').disabled = k === st.length;
    }
    root.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.set) { set = +t.dataset.set; k = 1; root.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b === t)); }
      if (t.dataset.k === 'prev') k--;
      if (t.dataset.k === 'next') k++;
      if (t.dataset.k === 'all') k = 99;
      draw();
    });
    draw();
  }

  /* 802 Perpendicular lines */
  S.add(802, {
    en: { title: 'Construction Player: Perpendiculars', how: 'Step through each construction. Yellow shows what is drawn in the current step; grey arcs are construction marks you must leave on your drawing.', s1: 'Bisect a line segment', s2: 'Perpendicular at a point on a line', s3: 'Perpendicular from a point to a line',
      c: ['Draw line segment AB.', 'Open the compass to more than half of AB. With the point on A, draw arcs above and below AB.', 'Keep the same compass width. With the point on B, draw arcs that cut the first arcs at P and Q.', 'Draw the straight line through P and Q. It cuts AB at M.', 'AM = MB and PQ ⊥ AB: PQ is the perpendicular bisector of AB.',
        'Draw line ℓ and mark point P on it.', 'With the compass on P, draw two arcs that cut ℓ at A and B (PA = PB).', 'Open the compass wider. Draw arcs from A and from B that cross at C.', 'Draw the line through P and C. It is perpendicular to ℓ.',
        'Draw line ℓ and point P above it.', 'With the compass on P, draw an arc that cuts ℓ at A and B.', 'From A and from B, draw arcs (same radius) that cross below ℓ at C.', 'Draw the line through P and C. It meets ℓ at right angles at F: PF is the shortest distance from P to ℓ.'] },
    af: { title: 'Konstruksiespeler: loodlyne', how: 'Stap deur elke konstruksie. Geel wys wat in die huidige stap geteken word; grys boë is konstruksiemerke wat jy op jou tekening moet los.', s1: 'Halveer ’n lynstuk', s2: 'Loodlyn by ’n punt op ’n lyn', s3: 'Loodlyn van ’n punt na ’n lyn',
      c: ['Teken lynstuk AB.', 'Maak die passer meer as die helfte van AB oop. Met die punt op A, teken boë bo en onder AB.', 'Hou dieselfde passerwydte. Met die punt op B, teken boë wat die eerste boë by P en Q sny.', 'Teken die reguit lyn deur P en Q. Dit sny AB by M.', 'AM = MB en PQ ⊥ AB: PQ is die middelloodlyn van AB.',
        'Teken lyn ℓ en merk punt P daarop.', 'Met die passer op P, teken twee boë wat ℓ by A en B sny (PA = PB).', 'Maak die passer wyer oop. Teken boë vanaf A en vanaf B wat by C kruis.', 'Teken die lyn deur P en C. Dit is loodreg op ℓ.',
        'Teken lyn ℓ en punt P daarbo.', 'Met die passer op P, teken ’n boog wat ℓ by A en B sny.', 'Vanaf A en vanaf B, teken boë (dieselfde radius) wat onder ℓ by C kruis.', 'Teken die lyn deur P en C. Dit ontmoet ℓ reghoekig by F: PF is die kortste afstand van P na ℓ.'] },
    build(root, L, U) {
      const A = [150, 190], B = [490, 190], r = 200, [P, Q] = G.cc(A, r, B, r), M = [320, 190];
      const s1 = [
        { cap: L.c[0], ops: [{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, label: 'A', off: [-16, 6] }, { t: 'pt', p: B, label: 'B', off: [16, 6] }] },
        { cap: L.c[1], ops: [G.arcTo(A, P, true), G.arcTo(A, Q)] },
        { cap: L.c[2], ops: [G.arcTo(B, P, true), G.arcTo(B, Q), { t: 'pt', p: P, label: 'P', off: [14, -6] }, { t: 'pt', p: Q, label: 'Q', off: [14, 16] }] },
        { cap: L.c[3], ops: [{ t: 'seg', a: [P[0], P[1] - 15], b: [Q[0], Q[1] + 15] }, { t: 'pt', p: M, label: 'M', off: [-16, -8] }] },
        { cap: L.c[4], ops: [{ t: 'right', v: M, d1: 0, d2: 90 }, { t: 'txt', p: [235, 196], s: '|', size: 16 }, { t: 'txt', p: [405, 196], s: '|', size: 16 }] }
      ];
      const p2 = [320, 250], a2 = [210, 250], b2 = [430, 250], [c2] = G.cc(a2, 170, b2, 170);
      const s2 = [
        { cap: L.c[5], ops: [{ t: 'seg', a: [60, 250], b: [580, 250] }, { t: 'txt', p: [590, 270], s: 'ℓ' }, { t: 'pt', p: p2, label: 'P', off: [12, 20] }] },
        { cap: L.c[6], ops: [G.arcTo(p2, b2, true), G.arcTo(p2, a2), { t: 'pt', p: a2, label: 'A', off: [0, 22] }, { t: 'pt', p: b2, label: 'B', off: [0, 22] }] },
        { cap: L.c[7], ops: [G.arcTo(a2, c2, true), G.arcTo(b2, c2, true), { t: 'pt', p: c2, label: 'C', off: [14, -6] }] },
        { cap: L.c[8], ops: [{ t: 'seg', a: p2, b: [c2[0], c2[1] - 30] }, { t: 'right', v: p2, d1: 0, d2: 90 }] }
      ];
      const p3 = [320, 60], [a3, b3] = [[200, 200], [440, 200]], r3 = G.dist(p3, a3), c3 = G.cc(a3, 150, b3, 150)[1], F = [320, 200];
      const s3 = [
        { cap: L.c[9], ops: [{ t: 'seg', a: [60, 200], b: [580, 200] }, { t: 'txt', p: [590, 220], s: 'ℓ' }, { t: 'pt', p: p3, label: 'P', off: [14, -6] }] },
        { cap: L.c[10], ops: [{ t: 'arc', c: p3, r: r3, a0: 200, a1: 340, center: true }, { t: 'pt', p: a3, label: 'A', off: [-12, -10] }, { t: 'pt', p: b3, label: 'B', off: [12, -10] }] },
        { cap: L.c[11], ops: [G.arcTo(a3, c3, true), G.arcTo(b3, c3, true), { t: 'pt', p: c3, label: 'C', off: [14, 10] }] },
        { cap: L.c[12], ops: [{ t: 'seg', a: p3, b: c3 }, { t: 'pt', p: F, label: 'F', off: [14, -8] }, { t: 'right', v: F, d1: 0, d2: 90 }] }
      ];
      construction(root, L, U, [{ name: L.s1, steps: s1 }, { name: L.s2, steps: s2 }, { name: L.s3, steps: s3 }]);
    }
  });

  /* 803 Constructing angles */
  S.add(803, {
    en: { title: 'Construction Player: Angles', how: 'Construct angles with only a compass and a ruler. Step through each one, then try it on paper.', s1: '60°', s2: '30°', s3: 'Bisect any angle', s4: '90° and 45°',
      c: ['Draw ray OA.', 'With the compass on O, draw a big arc that cuts OA at P.', 'Keep the same radius. Put the compass on P and draw an arc that cuts the first arc at Q.', 'Draw ray OQ. △OPQ is equilateral, so ∠QOA = 60°.',
        'Construct 60° first (arc from O, then the same radius from P gives Q).', 'From P and from Q draw two arcs with the same radius that cross at R.', 'Ray OR bisects the 60° angle: ∠ROA = 30°.',
        'Start with ∠AOB.', 'With the compass on O, draw an arc that cuts both arms at P and Q.', 'From P and from Q, draw arcs with the same radius that cross at R.', 'Draw ray OR. It bisects ∠AOB: the two halves are equal.',
        'Draw a line and mark O on it. Draw an arc from O that cuts the line at P and S.', 'Open the compass wider; from P and S draw arcs that cross at T. Ray OT ⊥ the line: ∠TOP = 90°.', 'Bisect the 90° angle: arcs from P and from the point on OT cross at R. ∠ROP = 45°.'] },
    af: { title: 'Konstruksiespeler: hoeke', how: 'Konstrueer hoeke met net ’n passer en ’n liniaal. Stap deur elkeen en probeer dit dan op papier.', s1: '60°', s2: '30°', s3: 'Halveer enige hoek', s4: '90° en 45°',
      c: ['Teken straal OA.', 'Met die passer op O, teken ’n groot boog wat OA by P sny.', 'Hou dieselfde radius. Sit die passer op P en teken ’n boog wat die eerste boog by Q sny.', 'Teken straal OQ. △OPQ is gelyksydig, dus is ∠QOA = 60°.',
        'Konstrueer eers 60° (boog vanaf O, dan gee dieselfde radius vanaf P die punt Q).', 'Vanaf P en vanaf Q, teken twee boë met dieselfde radius wat by R kruis.', 'Straal OR halveer die 60°-hoek: ∠ROA = 30°.',
        'Begin met ∠AOB.', 'Met die passer op O, teken ’n boog wat albei bene by P en Q sny.', 'Vanaf P en vanaf Q, teken boë met dieselfde radius wat by R kruis.', 'Teken straal OR. Dit halveer ∠AOB: die twee helftes is gelyk.',
        'Teken ’n lyn en merk O daarop. Teken ’n boog vanaf O wat die lyn by P en S sny.', 'Maak die passer wyer oop; teken boë vanaf P en S wat by T kruis. Straal OT ⊥ die lyn: ∠TOP = 90°.', 'Halveer die 90°-hoek: boë vanaf P en vanaf die punt op OT kruis by R. ∠ROP = 45°.'] },
    build(root, L, U) {
      const O = [120, 290], A = [580, 290], r = 230, P = G.at(O, 0, r), Q = G.at(O, 60, r), R = G.cc(P, 150, Q, 150)[0];
      const R30 = G.at(O, 30, 1) && G.cc(P, 150, Q, 150).sort((a, b) => G.dist(O, b) - G.dist(O, a))[0];
      const base = [{ cap: L.c[0], ops: [{ t: 'ray', a: O, b: A, len: 470 }, { t: 'pt', p: O, label: 'O', off: [-14, 6] }, { t: 'txt', p: [585, 312], s: 'A' }] },
        { cap: L.c[1], ops: [{ t: 'arc', c: O, r, a0: -5, a1: 75, center: true }, { t: 'pt', p: P, label: 'P', off: [10, 20] }] },
        { cap: L.c[2], ops: [{ t: 'arc', c: P, r, a0: 105, a1: 135, center: true }, { t: 'pt', p: Q, label: 'Q', off: [-14, -6] }] },
        { cap: L.c[3], ops: [{ t: 'ray', a: O, b: Q, len: 300 }, { t: 'angle', v: O, d1: 0, d2: 60, r: 50, label: '60°' }] }];
      const s30 = [{ cap: L.c[4], ops: base[0].ops.concat(base[1].ops, base[2].ops, [{ t: 'ray', a: O, b: Q, len: 300 }]) },
        { cap: L.c[5], ops: [G.arcTo(P, R30, true), G.arcTo(Q, R30, true), { t: 'pt', p: R30, label: 'R', off: [14, -4] }] },
        { cap: L.c[6], ops: [{ t: 'ray', a: O, b: R30, len: 440 }, { t: 'angle', v: O, d1: 0, d2: 30, r: 70, label: '30°' }] }];
      const O2 = [130, 280], arm = 70, Pb = G.at(O2, 0, 200), Qb = G.at(O2, arm, 200), Rb = G.cc(Pb, 160, Qb, 160).sort((a, b) => G.dist(O2, b) - G.dist(O2, a))[0];
      const sBis = [{ cap: L.c[7], ops: [{ t: 'ray', a: O2, b: [600, 280], len: 460 }, { t: 'ray', a: O2, b: G.at(O2, arm, 10), len: 270 }, { t: 'pt', p: O2, label: 'O', off: [-14, 6] }, { t: 'txt', p: [590, 302], s: 'A' }, { t: 'txt', p: G.at(O2, arm, 285), s: 'B' }] },
        { cap: L.c[8], ops: [{ t: 'arc', c: O2, r: 200, a0: -8, a1: arm + 8, center: true }, { t: 'pt', p: Pb, label: 'P', off: [8, 20] }, { t: 'pt', p: Qb, label: 'Q', off: [-16, 0] }] },
        { cap: L.c[9], ops: [G.arcTo(Pb, Rb, true), G.arcTo(Qb, Rb, true), { t: 'pt', p: Rb, label: 'R', off: [14, -4] }] },
        { cap: L.c[10], ops: [{ t: 'ray', a: O2, b: Rb, len: 450 }, { t: 'angle', v: O2, d1: 0, d2: arm / 2, r: 60, label: '35°' }, { t: 'angle', v: O2, d1: arm / 2, d2: arm, r: 80, label: '35°' }] }];
      const O3 = [320, 290], P3 = [450, 290], S3 = [190, 290], T3 = G.cc(P3, 190, S3, 190)[0], V3 = G.at(O3, 90, 130), R45 = G.cc(P3, 130, V3, 130).sort((a, b) => G.dist(O3, b) - G.dist(O3, a))[0];
      const s90 = [{ cap: L.c[11], ops: [{ t: 'seg', a: [60, 290], b: [590, 290] }, { t: 'pt', p: O3, label: 'O', off: [-12, 20] }, { t: 'arc', c: O3, r: 130, a0: -12, a1: 12, center: true }, { t: 'arc', c: O3, r: 130, a0: 168, a1: 192 }, { t: 'arc', c: O3, r: 130, a0: 80, a1: 100 }, { t: 'pt', p: P3, label: 'P', off: [0, 22] }, { t: 'pt', p: S3, label: 'S', off: [0, 22] }] },
        { cap: L.c[12], ops: [G.arcTo(P3, T3, true), G.arcTo(S3, T3, true), { t: 'pt', p: T3, label: 'T', off: [14, -2] }, { t: 'ray', a: O3, b: T3, len: 270 }, { t: 'right', v: O3, d1: 0, d2: 90 }] },
        { cap: L.c[13], ops: [G.arcTo(P3, R45, true), G.arcTo(V3, R45, true), { t: 'pt', p: R45, label: 'R', off: [14, -2] }, { t: 'ray', a: O3, b: R45, len: 290 }, { t: 'angle', v: O3, d1: 0, d2: 45, r: 46, label: '45°' }] }];
      construction(root, L, U, [{ name: L.s1, steps: base }, { name: L.s2, steps: s30 }, { name: L.s3, steps: sBis }, { name: L.s4, steps: s90 }]);
    }
  });

  /* 804 Constructing triangles */
  S.add(804, {
    en: { title: 'Construction Player: Triangles', how: 'Choose which information you are given. The construction always starts with the base, then uses the compass or protractor for the third vertex.',
      c: ['Draw base AB = 7 cm.', 'Compass 5 cm, point on A: draw an arc above AB.', 'Compass 6 cm, point on B: draw an arc that cuts the first arc at C.', 'Join AC and BC. △ABC has sides 5 cm, 6 cm and 7 cm.',
        'Draw base AB = 6 cm.', 'Use the protractor at A to draw a ray at 50°.', 'Compass 4 cm, point on A: mark C on the ray.', 'Join BC. The 50° angle is between the two given sides (SAS).',
        'Draw base AB = 6 cm.', 'Draw a ray at 45° from A.', 'Draw a ray at 60° from B, on the same side. The rays meet at C.', '△ABC is fixed by two angles and the side between them (ASA). ∠C = 180° − 45° − 60° = 75°.',
        'Draw AB = 4 cm and construct a 90° angle at B.', 'Compass 6 cm (the hypotenuse), point on A: draw an arc that cuts the perpendicular at C.', 'Join AC. Right angle, hypotenuse and a side (RHS) fix the triangle.'] },
    af: { title: 'Konstruksiespeler: driehoeke', how: 'Kies watter inligting jy gegee word. Die konstruksie begin altyd met die basis en gebruik dan die passer of gradeboog vir die derde hoekpunt.',
      c: ['Teken basis AB = 7 cm.', 'Passer 5 cm, punt op A: teken ’n boog bo AB.', 'Passer 6 cm, punt op B: teken ’n boog wat die eerste boog by C sny.', 'Verbind AC en BC. △ABC het sye van 5 cm, 6 cm en 7 cm.',
        'Teken basis AB = 6 cm.', 'Gebruik die gradeboog by A om ’n straal teen 50° te teken.', 'Passer 4 cm, punt op A: merk C op die straal.', 'Verbind BC. Die 50°-hoek is tussen die twee gegewe sye (SHS).',
        'Teken basis AB = 6 cm.', 'Teken ’n straal teen 45° vanaf A.', 'Teken ’n straal teen 60° vanaf B, aan dieselfde kant. Die strale ontmoet by C.', '△ABC word vasgestel deur twee hoeke en die sy tussen hulle (HSH). ∠C = 180° − 45° − 60° = 75°.',
        'Teken AB = 4 cm en konstrueer ’n hoek van 90° by B.', 'Passer 6 cm (die skuinssy), punt op A: teken ’n boog wat die loodlyn by C sny.', 'Verbind AC. Regte hoek, skuinssy en ’n sy (RSS) stel die driehoek vas.'] },
    build(root, L, U) {
      const k = 50;
      const A = [145, 280], B = [145 + 7 * k, 280], C = G.cc(A, 5 * k, B, 6 * k)[0];
      const sss = [{ cap: L.c[0], ops: [{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, label: 'A', off: [-14, 8] }, { t: 'pt', p: B, label: 'B', off: [14, 8] }, { t: 'txt', p: [(A[0] + B[0]) / 2, 305], s: '7 cm' }] },
        { cap: L.c[1], ops: [G.arcTo(A, C, true, 20)] },
        { cap: L.c[2], ops: [G.arcTo(B, C, true, 20), { t: 'pt', p: C, label: 'C', off: [0, -12] }] },
        { cap: L.c[3], ops: [{ t: 'seg', a: A, b: C }, { t: 'seg', a: B, b: C }, { t: 'txt', p: [(A[0] + C[0]) / 2 - 26, (A[1] + C[1]) / 2], s: '5 cm' }, { t: 'txt', p: [(B[0] + C[0]) / 2 + 28, (B[1] + C[1]) / 2], s: '6 cm' }] }];
      const A2 = [170, 280], B2 = [170 + 6 * k, 280], C2 = G.at(A2, 50, 4 * k);
      const sas = [{ cap: L.c[4], ops: [{ t: 'seg', a: A2, b: B2 }, { t: 'pt', p: A2, label: 'A', off: [-14, 8] }, { t: 'pt', p: B2, label: 'B', off: [14, 8] }, { t: 'txt', p: [(A2[0] + B2[0]) / 2, 305], s: '6 cm' }] },
        { cap: L.c[5], ops: [{ t: 'ray', a: A2, b: G.at(A2, 50, 5), len: 290 }, { t: 'angle', v: A2, d1: 0, d2: 50, r: 40, label: '50°' }] },
        { cap: L.c[6], ops: [G.arcTo(A2, C2, true), { t: 'pt', p: C2, label: 'C', off: [-12, -8] }] },
        { cap: L.c[7], ops: [{ t: 'seg', a: B2, b: C2 }, { t: 'txt', p: [(A2[0] + C2[0]) / 2 - 30, (A2[1] + C2[1]) / 2], s: '4 cm' }] }];
      const A3 = [170, 280], B3 = [170 + 6 * k, 280], C3 = G.rr(A3, 45, B3, 120);
      const asa = [{ cap: L.c[8], ops: [{ t: 'seg', a: A3, b: B3 }, { t: 'pt', p: A3, label: 'A', off: [-14, 8] }, { t: 'pt', p: B3, label: 'B', off: [14, 8] }, { t: 'txt', p: [(A3[0] + B3[0]) / 2, 305], s: '6 cm' }] },
        { cap: L.c[9], ops: [{ t: 'ray', a: A3, b: G.at(A3, 45, 5), len: 300 }, { t: 'angle', v: A3, d1: 0, d2: 45, r: 40, label: '45°' }] },
        { cap: L.c[10], ops: [{ t: 'ray', a: B3, b: G.at(B3, 120, 5), len: 280 }, { t: 'angle', v: B3, d1: 120, d2: 180, r: 36, label: '60°' }, { t: 'pt', p: C3, label: 'C', off: [0, -14] }] },
        { cap: L.c[11], ops: [{ t: 'poly', pts: [A3, B3, C3] }] }];
      const A4 = [170, 290], B4 = [170 + 4 * k, 290], C4 = [B4[0], 290 - Math.sqrt(36 - 16) * k];
      const rhs = [{ cap: L.c[12], ops: [{ t: 'seg', a: A4, b: B4 }, { t: 'pt', p: A4, label: 'A', off: [-14, 8] }, { t: 'pt', p: B4, label: 'B', off: [14, 8] }, { t: 'ray', a: B4, b: [B4[0], 0], len: 270 }, { t: 'right', v: B4, d1: 90, d2: 180 }, { t: 'txt', p: [(A4[0] + B4[0]) / 2, 315], s: '4 cm' }] },
        { cap: L.c[13], ops: [G.arcTo(A4, C4, true), { t: 'pt', p: C4, label: 'C', off: [16, 0] }] },
        { cap: L.c[14], ops: [{ t: 'seg', a: A4, b: C4 }, { t: 'txt', p: [(A4[0] + C4[0]) / 2 - 30, (A4[1] + C4[1]) / 2], s: '6 cm' }] }];
      construction(root, L, U, [{ name: U.af ? 'SSS (3 sye)' : 'SSS (3 sides)', steps: sss }, { name: U.af ? 'SHS' : 'SAS', steps: sas }, { name: U.af ? 'HSH' : 'ASA', steps: asa }, { name: U.af ? 'RSS' : 'RHS', steps: rhs }]);
    }
  });

  /* 805 Constructing quadrilaterals */
  S.add(805, {
    en: { title: 'Construction Player: Quadrilaterals', how: 'A quadrilateral is built from its properties. Watch how the right angles of a rectangle and the equal sides of a rhombus are constructed.', s1: 'Rectangle 6 cm × 3,5 cm', s2: 'Rhombus, side 5 cm, ∠Q = 70°', s3: 'Parallelogram',
      c: ['Draw AB = 6 cm.', 'Construct 90° angles at A and at B (perpendiculars).', 'Compass 3,5 cm: from A mark D, and from B mark C on the perpendiculars.', 'Join DC. Opposite sides are equal and all angles are 90°.',
        'Draw PQ = 5 cm.', 'At Q, draw a 70° angle.', 'Compass 5 cm, point on Q: mark R on the arm. All sides of a rhombus are equal.', 'Compass still 5 cm: arcs from P and from R cross at S. Join PS and RS.',
        'Draw AB = 6 cm and a 60° angle at A. Mark D with AD = 4 cm.', 'Compass 6 cm from D, and compass 4 cm from B: the arcs cross at C.', 'Join DC and BC. Both pairs of opposite sides are equal, so ABCD is a parallelogram.'] },
    af: { title: 'Konstruksiespeler: vierhoeke', how: '’n Vierhoek word uit sy eienskappe gebou. Kyk hoe die regte hoeke van ’n reghoek en die gelyke sye van ’n ruit gekonstrueer word.', s1: 'Reghoek 6 cm × 3,5 cm', s2: 'Ruit, sy 5 cm, ∠Q = 70°', s3: 'Parallelogram',
      c: ['Teken AB = 6 cm.', 'Konstrueer hoeke van 90° by A en by B (loodlyne).', 'Passer 3,5 cm: merk D vanaf A en C vanaf B op die loodlyne.', 'Verbind DC. Teenoorstaande sye is gelyk en al die hoeke is 90°.',
        'Teken PQ = 5 cm.', 'Teken ’n hoek van 70° by Q.', 'Passer 5 cm, punt op Q: merk R op die been. Al die sye van ’n ruit is gelyk.', 'Passer steeds 5 cm: boë vanaf P en vanaf R kruis by S. Verbind PS en RS.',
        'Teken AB = 6 cm en ’n hoek van 60° by A. Merk D met AD = 4 cm.', 'Passer 6 cm vanaf D, en passer 4 cm vanaf B: die boë kruis by C.', 'Verbind DC en BC. Albei pare teenoorstaande sye is gelyk, dus is ABCD ’n parallelogram.'] },
    build(root, L, U) {
      const k = 50, A = [170, 280], B = [170 + 6 * k, 280], D = [A[0], 280 - 3.5 * k], C = [B[0], D[1]];
      const rect = [{ cap: L.c[0], ops: [{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, label: 'A', off: [-14, 10] }, { t: 'pt', p: B, label: 'B', off: [14, 10] }] },
        { cap: L.c[1], ops: [{ t: 'ray', a: A, b: [A[0], 0], len: 250 }, { t: 'ray', a: B, b: [B[0], 0], len: 250 }, { t: 'right', v: A, d1: 0, d2: 90 }, { t: 'right', v: B, d1: 90, d2: 180 }] },
        { cap: L.c[2], ops: [{ t: 'arc', c: A, r: 3.5 * k, a0: 80, a1: 100, center: true }, { t: 'arc', c: B, r: 3.5 * k, a0: 80, a1: 100, center: true }, { t: 'pt', p: D, label: 'D', off: [-14, -6] }, { t: 'pt', p: C, label: 'C', off: [14, -6] }] },
        { cap: L.c[3], ops: [{ t: 'seg', a: D, b: C }, { t: 'poly', pts: [A, B, C, D] }] }];
      const Q = [430, 280], P = [Q[0] - 5 * k, 280], R = G.at(Q, 110, 5 * k), Sx = [P[0] + R[0] - Q[0], R[1]];
      const rh = [{ cap: L.c[4], ops: [{ t: 'seg', a: P, b: Q }, { t: 'pt', p: P, label: 'P', off: [-14, 10] }, { t: 'pt', p: Q, label: 'Q', off: [14, 10] }] },
        { cap: L.c[5], ops: [{ t: 'ray', a: Q, b: G.at(Q, 110, 5), len: 290 }, { t: 'angle', v: Q, d1: 110, d2: 180, r: 34, label: '70°' }] },
        { cap: L.c[6], ops: [G.arcTo(Q, R, true), { t: 'pt', p: R, label: 'R', off: [14, -4] }] },
        { cap: L.c[7], ops: [G.arcTo(P, Sx, true), G.arcTo(R, Sx, true), { t: 'pt', p: Sx, label: 'S', off: [-14, -4] }, { t: 'poly', pts: [P, Q, R, Sx] }] }];
      const A3 = [140, 280], B3 = [140 + 6 * k, 280], D3 = G.at(A3, 60, 4 * k), C3 = [D3[0] + 6 * k, D3[1]];
      const par = [{ cap: L.c[8], ops: [{ t: 'seg', a: A3, b: B3 }, { t: 'seg', a: A3, b: D3 }, { t: 'angle', v: A3, d1: 0, d2: 60, r: 34, label: '60°' }, { t: 'pt', p: A3, label: 'A', off: [-14, 10] }, { t: 'pt', p: B3, label: 'B', off: [14, 10] }, { t: 'pt', p: D3, label: 'D', off: [-14, -6] }] },
        { cap: L.c[9], ops: [{ t: 'arc', c: D3, r: 6 * k, a0: -10, a1: 10, center: true }, { t: 'arc', c: B3, r: 4 * k, a0: 50, a1: 70, center: true }, { t: 'pt', p: C3, label: 'C', off: [14, -6] }] },
        { cap: L.c[10], ops: [{ t: 'poly', pts: [A3, B3, C3, D3] }] }];
      construction(root, L, U, [{ name: L.s1, steps: rect }, { name: L.s2, steps: rh }, { name: L.s3, steps: par }]);
    }
  });

  /* 1002 Geometry of quadrilaterals: property explorer */
  S.add(1002, {
    en: { title: 'Quadrilateral Property Explorer', how: 'Pick a quadrilateral. The marks show equal sides (|), parallel sides (›) and right angles. Turn on the diagonals to see what they do.', diag: 'Show diagonals',
      names: ['Square', 'Rectangle', 'Rhombus', 'Parallelogram', 'Trapezium', 'Kite'],
      props: ['Both pairs of opposite sides parallel', 'All sides equal', 'Opposite sides equal', 'All angles 90°', 'Opposite angles equal', 'Diagonals bisect each other', 'Diagonals equal', 'Diagonals perpendicular'], yes: 'yes', no: 'no' },
    af: { title: 'Vierhoek-eienskapverkenner', how: 'Kies ’n vierhoek. Die merke wys gelyke sye (|), ewewydige sye (›) en regte hoeke. Skakel die hoeklyne aan om te sien wat hulle doen.', diag: 'Wys hoeklyne',
      names: ['Vierkant', 'Reghoek', 'Ruit', 'Parallelogram', 'Trapesium', 'Vlieër'],
      props: ['Albei pare teenoorstaande sye ewewydig', 'Alle sye gelyk', 'Teenoorstaande sye gelyk', 'Alle hoeke 90°', 'Teenoorstaande hoeke gelyk', 'Hoeklyne halveer mekaar', 'Hoeklyne gelyk', 'Hoeklyne loodreg'], yes: 'ja', no: 'nee' },
    build(root, L, U) {
      // vertices (screen), tick groups per side [AB,BC,CD,DA], parallel pairs, right angles, property flags
      const D = [
        { v: [[200, 280], [400, 280], [400, 80], [200, 80]], t: [1, 1, 1, 1], p: [1, 2, 1, 2], r: true, f: [1, 1, 1, 1, 1, 1, 1, 1] },
        { v: [[150, 270], [470, 270], [470, 100], [150, 100]], t: [1, 2, 1, 2], p: [1, 2, 1, 2], r: true, f: [1, 0, 1, 1, 1, 1, 1, 0] },
        { v: [[320, 290], [490, 175], [320, 60], [150, 175]], t: [1, 1, 1, 1], p: [1, 2, 1, 2], r: false, f: [1, 1, 1, 0, 1, 1, 0, 1] },
        { v: [[140, 270], [420, 270], [500, 100], [220, 100]], t: [1, 2, 1, 2], p: [1, 2, 1, 2], r: false, f: [1, 0, 1, 0, 1, 1, 0, 0] },
        { v: [[120, 270], [520, 270], [400, 110], [220, 110]], t: [0, 0, 0, 0], p: [1, 0, 1, 0], r: false, f: [0, 0, 0, 0, 0, 0, 0, 0] },
        { v: [[320, 300], [430, 140], [320, 60], [210, 140]], t: [1, 2, 2, 1], p: [0, 0, 0, 0], r: false, f: [0, 0, 0, 0, 0, 0, 0, 1] }
      ];
      root.innerHTML = `<div class="g8-row">${L.names.map((n, i) => `<button class="g8-btn ghost" data-s="${i}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div>
        <div class="g8-row"><label><input type="checkbox" data-k="dg"> ${L.diag}</label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 330" data-k="svg"></svg></div><div class="g8-scroll"><table class="g8-table" data-k="tab"></table></div>`;
      let s = 0;
      function ticks(a, b, n) { // n short marks across the middle of side ab
        let h = ''; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
        for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 7, cx = mx + ux * o, cy = my + uy * o; h += U.line(cx - uy * 8, cy + ux * 8, cx + uy * 8, cy - ux * 8, '#fcd34d', 2); }
        return h;
      }
      function chev(a, b, n) {
        let h = ''; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
        for (let i = 0; i < n; i++) { const cx = mx + ux * (20 + i * 9), cy = my + uy * (20 + i * 9); h += `<path d="M${cx - ux * 7 - uy * 6} ${cy - uy * 7 + ux * 6} L${cx} ${cy} L${cx - ux * 7 + uy * 6} ${cy - uy * 7 - ux * 6}" fill="none" stroke="#60a5fa" stroke-width="2"/>`; }
        return h;
      }
      function draw() {
        const d = D[s], v = d.v, dg = U.q(root, 'dg').checked;
        let h = `<polygon points="${v.map(p => p.join(',')).join(' ')}" fill="rgba(158,212,60,.12)" stroke="#9ed43c" stroke-width="3"/>`;
        // side i goes v[i] → v[i+1]; parallel pairs should point the same way, so draw CD and DA reversed
        for (let i = 0; i < 4; i++) { const a = v[i], b = v[(i + 1) % 4]; if (d.t[i]) h += ticks(a, b, d.t[i]); if (d.p[i]) h += i < 2 ? chev(a, b, d.p[i]) : chev(b, a, d.p[i]); }
        if (d.r) v.forEach((p, i) => { const a = v[(i + 1) % 4], b = v[(i + 3) % 4]; const ua = [(a[0] - p[0]) / Math.hypot(a[0] - p[0], a[1] - p[1]), (a[1] - p[1]) / Math.hypot(a[0] - p[0], a[1] - p[1])], ub = [(b[0] - p[0]) / Math.hypot(b[0] - p[0], b[1] - p[1]), (b[1] - p[1]) / Math.hypot(b[0] - p[0], b[1] - p[1])]; const q1 = [p[0] + ua[0] * 16, p[1] + ua[1] * 16], q2 = [p[0] + ub[0] * 16, p[1] + ub[1] * 16]; h += `<path d="M${q1[0]} ${q1[1]} L${q1[0] + ub[0] * 16} ${q1[1] + ub[1] * 16} L${q2[0]} ${q2[1]}" fill="none" stroke="#e2e8f0" stroke-width="1.6"/>`; });
        if (dg) {
          h += U.line(v[0][0], v[0][1], v[2][0], v[2][1], '#f472b6', 2, 'stroke-dasharray="6 4"') + U.line(v[1][0], v[1][1], v[3][0], v[3][1], '#f472b6', 2, 'stroke-dasharray="6 4"');
          const den = (v[0][0] - v[2][0]) * (v[1][1] - v[3][1]) - (v[0][1] - v[2][1]) * (v[1][0] - v[3][0]);
          const t = ((v[0][0] - v[1][0]) * (v[1][1] - v[3][1]) - (v[0][1] - v[1][1]) * (v[1][0] - v[3][0])) / den, X = [v[0][0] + t * (v[2][0] - v[0][0]), v[0][1] + t * (v[2][1] - v[0][1])];
          h += U.circle(X[0], X[1], 4, '#f472b6');
          if (d.f[7]) h += U.text(X[0] + 22, X[1] - 8, '90°', '#f472b6', 13);
        }
        'ABCD'.split('').forEach((c, i) => { const p = v[i], cx = v.reduce((s2, q) => s2 + q[0], 0) / 4, cy = v.reduce((s2, q) => s2 + q[1], 0) / 4, dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy); h += U.text(p[0] + dx / l * 18, p[1] + dy / l * 18 + 5, c, '#e2e8f0', 15, 'middle', 'font-weight="700"'); });
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'tab').innerHTML = L.props.map((p, i) => `<tr><th style="text-align:left">${p}</th><td class="${d.f[i] ? 'hi' : ''}">${d.f[i] ? '✓ ' + L.yes : '✗ ' + L.no}</td></tr>`).join('');
      }
      root.addEventListener('click', e => { const t = e.target.closest('[data-s]'); if (t) { s = +t.dataset.s; root.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b === t)); draw(); } });
      U.q(root, 'dg').addEventListener('change', draw);
      draw();
    }
  });

  /* 1003 Angle sums of triangles and quadrilaterals */
  S.add(1003, {
    en: { title: 'Angle Sum Explorer', how: 'Make a new shape and read the angles. However the shape changes, a triangle’s angles add up to 180°, and a quadrilateral splits into two triangles: 2 × 180° = 360°.', tri: 'Triangle', quad: 'Quadrilateral', newp: 'New shape', sum: 'Sum', find: 'Find the missing angle:' },
    af: { title: 'Hoeksom-verkenner', how: 'Maak ’n nuwe vorm en lees die hoeke af. Hoe die vorm ook al verander, die hoeke van ’n driehoek tel op tot 180°, en ’n vierhoek verdeel in twee driehoeke: 2 × 180° = 360°.', tri: 'Driehoek', quad: 'Vierhoek', newp: 'Nuwe vorm', sum: 'Som', find: 'Vind die ontbrekende hoek:' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><button class="g8-btn" data-k="t3" aria-pressed="true">${L.tri}</button><button class="g8-btn ghost" data-k="t4">${L.quad}</button><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-stage"><svg viewBox="0 0 640 300" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div><p class="g8-how" style="margin-top:12px">${L.find}</p><div data-k="prac"></div>`;
      let n = 3, pts;
      const angAt = (p, a, b) => { let d = Math.abs(G.ang(p, a) - G.ang(p, b)); if (d > 180) d = 360 - d; return d; };
      function make() {
        if (n === 3) pts = [[U.rnd(80, 200), U.rnd(240, 270)], [U.rnd(420, 560), U.rnd(220, 270)], [U.rnd(180, 460), U.rnd(40, 110)]];
        else pts = [[U.rnd(80, 200), U.rnd(230, 270)], [U.rnd(420, 560), U.rnd(220, 270)], [U.rnd(400, 540), U.rnd(40, 110)], [U.rnd(110, 260), U.rnd(40, 120)]];
        draw();
      }
      function draw() {
        const angs = pts.map((p, i) => angAt(p, pts[(i + 1) % n], pts[(i + n - 1) % n]));
        const tot = angs.reduce((a, b) => a + b, 0), shown = angs.map(a => Math.round(a));
        // make the shown whole numbers add up exactly
        shown[shown.length - 1] += Math.round(tot) - shown.reduce((a, b) => a + b, 0);
        let h = `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="rgba(158,212,60,.12)" stroke="#9ed43c" stroke-width="3"/>`;
        if (n === 4) h += `<polygon points="${[pts[0], pts[1], pts[2]].map(p => p.join(',')).join(' ')}" fill="rgba(96,165,250,.14)" stroke="none"/>` + U.line(pts[0][0], pts[0][1], pts[2][0], pts[2][1], '#60a5fa', 2, 'stroke-dasharray="6 4"');
        const cols = ['#fcd34d', '#f472b6', '#60a5fa', '#a78bfa'];
        pts.forEach((p, i) => {
          const a = pts[(i + 1) % n], b = pts[(i + n - 1) % n], d1 = G.ang(p, a), d2 = G.ang(p, b);
          let s0 = d1, s1 = d2; if (((s1 - s0) % 360 + 360) % 360 > 180) [s0, s1] = [s1, s0];
          h += drawOp(U, { t: 'angle', v: p, d1: s0, d2: s0 + (((s1 - s0) % 360 + 360) % 360), r: 28, label: '' }, cols[i]);
          const mid = s0 + (((s1 - s0) % 360 + 360) % 360) / 2, lp = G.at(p, mid, 52);
          h += U.text(lp[0], lp[1] + 5, shown[i] + '°', cols[i], 15, 'middle', 'font-weight="700"');
        });
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'out').innerHTML = `${L.sum}: ${shown.map((a, i) => `<span style="color:${cols[i]}">${a}°</span>`).join(' + ')} = <b>${shown.reduce((a, b) => a + b, 0)}°</b>`;
      }
      root.addEventListener('click', e => {
        const t = e.target.closest('button'); if (!t || !t.dataset.k) return;
        if (t.dataset.k === 't3' || t.dataset.k === 't4') { n = t.dataset.k === 't3' ? 3 : 4; ['t3', 't4'].forEach(k => { const b = U.q(root, k), on = (k === 't3') === (n === 3); b.className = 'g8-btn' + (on ? '' : ' ghost'); b.setAttribute('aria-pressed', on); }); make(); }
        if (t.dataset.k === 'new') make();
      });
      make();
      U.practice(U.q(root, 'prac'), L, () => {
        const q = U.pick([3, 4]);
        if (q === 3) { const a = U.rnd(25, 95), b = U.rnd(20, 150 - a); return { prompt: (U.af ? 'Driehoek: ' : 'Triangle: ') + `${a}°, ${b}°, x`, answer: 180 - a - b, explain: `x = 180° − ${a}° − ${b}° = <b>${180 - a - b}°</b>` }; }
        const a = U.rnd(60, 120), b = U.rnd(60, 120), c = U.rnd(50, 110); return { prompt: (U.af ? 'Vierhoek: ' : 'Quadrilateral: ') + `${a}°, ${b}°, ${c}°, x`, answer: 360 - a - b - c, explain: `x = 360° − ${a}° − ${b}° − ${c}° = <b>${360 - a - b - c}°</b>` };
      });
    }
  });

  // ── fractions ──────────────────────────────────────────────────────
  const lcm = (U, a, b) => a / U.gcd(a, b) * b;
  function fracBar(U, x, y, w, h, den, num, col, label) {
    let s = '';
    const cw = w / den;
    for (let i = 0; i < den; i++) s += `<rect x="${(x + i * cw).toFixed(1)}" y="${y}" width="${cw.toFixed(1)}" height="${h}" fill="${i < num ? col : 'rgba(255,255,255,.03)'}" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`;
    if (num > den) for (let i = den; i < num; i++) s += `<rect x="${(x + w + 12 + (i - den) * cw).toFixed(1)}" y="${y}" width="${cw.toFixed(1)}" height="${h}" fill="${col}" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`;
    if (label) s += U.text(x - 10, y + h / 2 + 5, label, '#e2e8f0', 15, 'end');
    return s;
  }
  const fsel = (k, max, val) => `<select class="g8-sel" data-k="${k}">${Array.from({ length: max }, (_, i) => `<option${i + 1 === val ? ' selected' : ''}>${i + 1}</option>`).join('')}</select>`;

  /* 1102 Adding and subtracting fractions */
  S.add(1102, {
    en: { title: 'Fraction Bars: Common Denominators', how: 'Choose two fractions. To add or subtract them, both bars are cut into the same number of equal parts (the LCD) first.', lcd: d => `LCD = ${d}`, res: 'Result' },
    af: { title: 'Breukstroke: gemene noemers', how: 'Kies twee breuke. Om hulle op te tel of af te trek, word albei stroke eers in dieselfde aantal gelyke dele (die KGN) gesny.', lcd: d => `KGN = ${d}`, res: 'Antwoord' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${fsel('a', 11, 2)} / ${fsel('b', 12, 3)} <select class="g8-sel" data-k="op"><option>+</option><option>−</option></select> ${fsel('c', 11, 1)} / ${fsel('d', 12, 4)}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 260" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw() {
        const g = k => +U.q(root, k).value, b = g('b'), d = g('d'), op = U.q(root, 'op').value;
        let a = g('a'), c = g('c');
        if (a > b) { a = b; U.q(root, 'a').value = a; }
        if (c > d) { c = d; U.q(root, 'c').value = c; }
        const D = lcm(U, b, d), A = a * D / b, C = c * D / d, R = op === '+' ? A + C : A - C;
        const W = Math.max(a / b, c / d, R / D) > 1 ? 250 : 420;
        let h = fracBar(U, 90, 15, W, 34, b, a, 'rgba(96,165,250,.55)', `${a}/${b}`) + fracBar(U, 90, 65, W, 34, d, c, 'rgba(250,204,21,.55)', `${c}/${d}`);
        h += U.text(320, 125, '↓ ' + L.lcd(D), '#9ed43c', 14);
        h += fracBar(U, 90, 140, W, 30, D, A, 'rgba(96,165,250,.55)', `${A}/${D}`) + fracBar(U, 90, 180, W, 30, D, C, 'rgba(250,204,21,.55)', `${C}/${D}`);
        if (R >= 0 && R <= 2 * D) h += fracBar(U, 90, 222, W, 30, D, R, 'rgba(158,212,60,.6)', `${R}/${D}`);
        U.q(root, 'svg').innerHTML = h;
        const whole = Math.floor(Math.abs(R) / D), rem = Math.abs(R) % D, simp = U.frac(R, D);
        U.q(root, 'steps').innerHTML = `<li>${a}/${b} ${op} ${c}/${d}<span class="why">${L.lcd(D)}</span></li><li>= ${A}/${D} ${op} ${C}/${D}</li><li>= ${R}/${D}${simp !== R + '/' + D ? ' = ' + simp : ''}${whole && rem && R > 0 ? ' = ' + whole + ' ' + U.frac(rem, D) : ''} → <b>${simp}</b></li>`;
      }
      root.addEventListener('change', draw); draw();
    }
  });

  /* 1103 Multiplying fractions: area model */
  S.add(1103, {
    en: { title: 'Multiply Fractions with an Area Model', how: 'a/b × c/d means "a/b of c/d". The columns show a/b, the rows show c/d; the overlap is the product.', of: 'of' },
    af: { title: 'Vermenigvuldig breuke met ’n oppervlakmodel', how: 'a/b × c/d beteken "a/b van c/d". Die kolomme wys a/b, die rye wys c/d; die oorvleueling is die produk.', of: 'van' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${fsel('a', 9, 2)} / ${fsel('b', 10, 3)} × ${fsel('c', 9, 3)} / ${fsel('d', 10, 4)}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 300" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw() {
        const g = k => +U.q(root, k).value; let a = g('a'), b = g('b'), c = g('c'), d = g('d');
        if (a > b) a = b; if (c > d) c = d;
        const X = 170, Y = 20, W = 300, H = 260; let h = '';
        for (let i = 0; i < b; i++) for (let j = 0; j < d; j++) {
          const inA = i < a, inC = j < c;
          h += `<rect x="${X + i * W / b}" y="${Y + j * H / d}" width="${W / b}" height="${H / d}" fill="${inA && inC ? 'rgba(158,212,60,.6)' : inA ? 'rgba(96,165,250,.3)' : inC ? 'rgba(250,204,21,.25)' : 'rgba(255,255,255,.03)'}" stroke="rgba(255,255,255,.3)"/>`;
        }
        h += `<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="none" stroke="#e2e8f0" stroke-width="2"/>` + U.text(X + (a / b) * W / 2, Y - 4 + H + 22, `${a}/${b}`, '#60a5fa', 15) + U.text(X - 12, Y + (c / d) * H / 2 + 5, `${c}/${d}`, '#fcd34d', 15, 'end');
        U.q(root, 'svg').setAttribute('viewBox', '0 0 640 310');
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'steps').innerHTML = `<li>${a}/${b} × ${c}/${d} = (${a} × ${c})/(${b} × ${d})</li><li>= ${a * c}/${b * d}<span class="why">${U.af ? `${a * c} groen blokkies uit ${b * d}` : `${a * c} green blocks out of ${b * d}`}</span></li><li>= <b>${U.frac(a * c, b * d)}</b></li>`;
      }
      root.addEventListener('change', draw); draw();
    }
  });

  /* 1104 Dividing fractions */
  S.add(1104, {
    en: { title: 'How Many Fit? Dividing Fractions', how: 'a/b ÷ c/d asks: how many pieces of size c/d fit into a/b? Count the jumps, then compare with "multiply by the reciprocal".', jumps: n => `${n} jump${n === 1 ? '' : 's'} of the divisor fit` },
    af: { title: 'Hoeveel pas in? Breuke deel', how: 'a/b ÷ c/d vra: hoeveel stukke van grootte c/d pas in a/b? Tel die spronge en vergelyk dan met "vermenigvuldig met die resiprook".', jumps: n => `${n} sprong${n === 1 ? '' : 'e'} van die deler pas in` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${fsel('a', 11, 3)} / ${fsel('b', 12, 4)} ÷ ${fsel('c', 11, 1)} / ${fsel('d', 12, 8)}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 170" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw() {
        const g = k => +U.q(root, k).value, a = g('a'), b = g('b'), c = g('c'), d = g('d');
        const v = a / b, w = c / d, q = v / w, max = Math.max(1, Math.ceil(v)), X = t => 40 + t / max * 560;
        let h = U.line(30, 120, 610, 120, '#94a3b8', 2);
        for (let t = 0; t <= max; t++) h += U.line(X(t), 110, X(t), 130, '#e2e8f0', 2) + U.text(X(t), 150, t, '#e2e8f0', 14);
        h += `<rect x="${X(0)}" y="95" width="${X(v) - X(0)}" height="14" fill="rgba(96,165,250,.45)"/>` + U.text(X(v), 88, `${a}/${b}`, '#60a5fa', 15);
        const full = Math.floor(q + 1e-9);
        for (let i = 0; i < Math.min(full, 40); i++) { const x1 = X(i * w), x2 = X((i + 1) * w); h += `<path d="M${x1} 118 Q${(x1 + x2) / 2} ${118 - Math.min(50, 10 + (x2 - x1) * 0.5)} ${x2} 118" fill="none" stroke="#9ed43c" stroke-width="2.5"/>`; }
        if (q - full > 1e-9) { const x1 = X(full * w), x2 = X(v); h += `<path d="M${x1} 118 Q${(x1 + x2) / 2} 90 ${x2} 118" fill="none" stroke="#fcd34d" stroke-width="2.5" stroke-dasharray="4 3"/>`; }
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'steps').innerHTML = `<li>${L.jumps(full)}${q - full > 1e-9 ? (U.af ? ', plus ’n deel van een' : ', plus part of one') : ''}</li><li>${a}/${b} ÷ ${c}/${d} = ${a}/${b} × ${d}/${c}<span class="why">${U.af ? 'Hou, verander, draai om' : 'Keep, change, flip'}</span></li><li>= ${a * d}/${b * c} = <b>${U.frac(a * d, b * c)}</b></li>`;
      }
      root.addEventListener('change', draw); draw();
    }
  });

  /* 1105 Squares, cubes and roots of fractions */
  S.add(1105, {
    en: { title: 'Squaring a Fraction', how: 'The side of the shaded square is a/b of the big square’s side, so its area is (a/b)² = a²/b². Reading it backwards gives the square root.', side: 'Side' },
    af: { title: '’n Breuk kwadreer', how: 'Die sy van die ingekleurde vierkant is a/b van die groot vierkant se sy, dus is die oppervlakte (a/b)² = a²/b². As jy dit agteruit lees, kry jy die vierkantswortel.', side: 'Sy' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${L.side}: ${fsel('a', 9, 2)} / ${fsel('b', 10, 3)}</div><div class="g8-stage"><svg viewBox="0 0 640 290" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw() {
        let a = +U.q(root, 'a').value; const b = +U.q(root, 'b').value; if (a > b) a = b;
        const X = 190, Y = 15, W = 260; let h = '';
        for (let i = 0; i < b; i++) for (let j = 0; j < b; j++) h += `<rect x="${X + i * W / b}" y="${Y + (b - 1 - j) * W / b}" width="${W / b}" height="${W / b}" fill="${i < a && j < a ? 'rgba(158,212,60,.55)' : 'rgba(255,255,255,.03)'}" stroke="rgba(255,255,255,.3)"/>`;
        h += `<rect x="${X}" y="${Y}" width="${W}" height="${W}" fill="none" stroke="#e2e8f0" stroke-width="2"/>` + U.text(X + a / b * W / 2, Y + W + 20, `${a}/${b}`, '#fcd34d', 15) + U.text(X - 10, Y + W - a / b * W / 2 + 5, `${a}/${b}`, '#fcd34d', 15, 'end');
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'steps').innerHTML = `<li>(${a}/${b})² = ${a}²/${b}² = <b>${a * a}/${b * b}</b><span class="why">${U.af ? `${a * a} van die ${b * b} blokkies is ingekleur` : `${a * a} of the ${b * b} small squares are shaded`}</span></li><li>√(${a * a}/${b * b}) = √${a * a}/√${b * b} = <b>${a}/${b}</b></li><li>(${a}/${b})³ = ${a}³/${b}³ = <b>${a ** 3}/${b ** 3}</b></li>`;
      }
      root.addEventListener('change', draw); draw();
    }
  });

  /* 1106 Mixed calculations with fractions */
  S.add(1106, {
    en: { title: 'Fractions with BODMAS — Step by Step', how: 'Choose a calculation and reveal one step at a time. The order of operations is the same as with whole numbers.', next: 'Next step', reset: 'Start again',
      ex: [
        ['1½ × 2/3 + ¼', [['3/2 × 2/3 + 1/4', 'Write the mixed number as an improper fraction'], ['1 + 1/4', 'Multiply first: 3/2 × 2/3 = 6/6 = 1'], ['<b>1 1/4</b>', 'Then add']]],
        ['(2/3)² + √(1/4)', [['4/9 + 1/2', 'Powers and roots: (2/3)² = 4/9, √(1/4) = 1/2'], ['8/18 + 9/18', 'LCD = 18'], ['<b>17/18</b>', 'Add the numerators']]],
        ['3/4 − 1/2 ÷ 2', [['3/4 − 1/2 × 1/2', 'Divide before subtracting: ÷ 2 means × 1/2'], ['3/4 − 1/4', '1/2 × 1/2 = 1/4'], ['<b>1/2</b>', '2/4 simplifies to 1/2']]],
        ['(5/6 − 1/3) × 4', [['(5/6 − 2/6) × 4', 'Brackets first: LCD = 6'], ['3/6 × 4 = 1/2 × 4', 'Simplify 3/6'], ['<b>2</b>', '1/2 × 4 = 4/2 = 2']]]
      ] },
    af: { title: 'Breuke met HMDVOA — stap vir stap', how: 'Kies ’n berekening en wys een stap op ’n slag. Die volgorde van bewerkings is dieselfde as met heelgetalle.', next: 'Volgende stap', reset: 'Begin weer',
      ex: [
        ['1½ × 2/3 + ¼', [['3/2 × 2/3 + 1/4', 'Skryf die gemengde getal as ’n onegte breuk'], ['1 + 1/4', 'Vermenigvuldig eers: 3/2 × 2/3 = 6/6 = 1'], ['<b>1 1/4</b>', 'Tel dan op']]],
        ['(2/3)² + √(1/4)', [['4/9 + 1/2', 'Magte en wortels: (2/3)² = 4/9, √(1/4) = 1/2'], ['8/18 + 9/18', 'KGN = 18'], ['<b>17/18</b>', 'Tel die tellers op']]],
        ['3/4 − 1/2 ÷ 2', [['3/4 − 1/2 × 1/2', 'Deel voor jy aftrek: ÷ 2 beteken × 1/2'], ['3/4 − 1/4', '1/2 × 1/2 = 1/4'], ['<b>1/2</b>', '2/4 vereenvoudig na 1/2']]],
        ['(5/6 − 1/3) × 4', [['(5/6 − 2/6) × 4', 'Hakies eerste: KGN = 6'], ['3/6 × 4 = 1/2 × 4', 'Vereenvoudig 3/6'], ['<b>2</b>', '1/2 × 4 = 4/2 = 2']]]
      ] },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${L.ex.map((e, i) => `<button class="g8-btn ghost g8-mono" data-e="${i}" aria-pressed="${i === 0}">${e[0]}</button>`).join('')}</div>
        <div class="g8-row"><span class="g8-val" style="font-size:21px" data-k="expr"></span></div><ul class="g8-steps" data-k="list"></ul>
        <div class="g8-row"><button class="g8-btn" data-k="next">${L.next}</button><button class="g8-btn ghost" data-k="reset">${L.reset}</button></div>`;
      const st = U.stepper(U.q(root, 'list'), [], U.q(root, 'next'), U.q(root, 'reset'));
      function pick(i) { U.q(root, 'expr').textContent = L.ex[i][0] + ' ='; st.set(L.ex[i][1].map(([h, w]) => ({ html: '= ' + h, why: w }))); root.querySelectorAll('[data-e]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.e === i)); }
      root.addEventListener('click', e => { const t = e.target.closest('[data-e]'); if (t) pick(+t.dataset.e); });
      pick(0);
    }
  });

  /* 1107 Numbers as fractions of other numbers */
  S.add(1107, {
    en: { title: 'Express as a Fraction', how: 'To write one quantity as a fraction of another, first make the units the same, then write part/whole and simplify.', newp: 'New example', same: 'Same units', write: 'Part over whole', simp: h => `Divide by the HCF (${h})` },
    af: { title: 'Skryf as ’n breuk', how: 'Om een hoeveelheid as ’n breuk van ’n ander te skryf, maak eers die eenhede dieselfde, skryf dan deel/geheel en vereenvoudig.', newp: 'Nuwe voorbeeld', same: 'Dieselfde eenhede', write: 'Deel oor geheel', simp: h => `Deel deur die GGF (${h})` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><span class="g8-val" style="font-size:19px" data-k="q"></span><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-stage"><svg viewBox="0 0 640 90" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul><div data-k="prac"></div>`;
      const sets = [
        () => { const w = U.pick([1, 2, 3, 4]), p = U.pick([100, 200, 250, 300, 400, 500, 600, 750]); return { pt: p, pu: 'm', wt: w, wu: 'km', f: 1000, ps: p + ' m', ws: w + ' km' }; },
        () => { const w = U.pick([1, 2, 5]), p = U.pick([125, 250, 300, 350, 400, 750]); return { pt: p, pu: 'g', wt: w, wu: 'kg', f: 1000, ps: p + ' g', ws: w + ' kg' }; },
        () => { const w = U.pick([1, 2, 3]), p = U.pick([15, 20, 25, 40, 45]); return { pt: p, pu: 'min', wt: w, wu: 'h', f: 60, ps: p + ' min', ws: w + (U.af ? ' uur' : ' h') }; },
        () => { const w = U.pick([1, 2]), p = U.pick([20, 25, 40, 50, 75]); return { pt: p, pu: 'cm', wt: w, wu: 'm', f: 100, ps: p + ' cm', ws: w + ' m' }; }
      ];
      function gen() { let e; do { e = U.pick(sets)(); } while (e.pt >= e.wt * e.f); return e; }
      const qtext = e => U.af ? `Skryf ${e.ps} as ’n breuk van ${e.ws}.` : `Express ${e.ps} as a fraction of ${e.ws}.`;
      function make() {
        const e = gen(), W = e.wt * e.f, h = U.gcd(e.pt, W);
        U.q(root, 'q').textContent = qtext(e);
        U.q(root, 'svg').innerHTML = `<rect x="40" y="25" width="560" height="34" fill="rgba(255,255,255,.04)" stroke="#e2e8f0"/><rect x="40" y="25" width="${560 * e.pt / W}" height="34" fill="rgba(158,212,60,.5)"/>` + U.text(40 + 280 * e.pt / W, 80, e.ps, '#9ed43c', 14) + U.text(600, 18, e.ws + ' = ' + W + ' ' + e.pu, '#e2e8f0', 13, 'end');
        U.q(root, 'steps').innerHTML = `<li>${e.ws} = ${U.fmt(W)} ${e.pu}<span class="why">${L.same}</span></li><li>${e.pt}/${W}<span class="why">${L.write}</span></li><li>= <b>${U.frac(e.pt, W)}</b><span class="why">${L.simp(h)}</span></li>`;
      }
      U.q(root, 'new').onclick = make; make();
      U.practice(U.q(root, 'prac'), L, () => {
        const e = gen(), W = e.wt * e.f, n = e.pt / U.gcd(e.pt, W), d = W / U.gcd(e.pt, W);
        return { prompt: qtext(e) + (U.af ? ' (a/b)' : ' (a/b)'), check: t => { const m = t.replace(/\s/g, '').match(/^(\d+)\/(\d+)$/); return !!m && +m[1] === n && +m[2] === d; }, explain: `${e.pt}/${W} = <b>${n}/${d}</b>` };
      });
    }
  });

  /* 1108 Fractions and percentages: hundred grid */
  S.add(1108, {
    en: { title: 'Hundred Grid: Fraction, Decimal, Percentage', how: 'Each small square is 1/100 = 1%. Drag the slider and see the same amount as a fraction, a decimal and a percentage.', pct: 'Percentage' },
    af: { title: 'Honderdrooster: breuk, desimaal, persentasie', how: 'Elke klein vierkantjie is 1/100 = 1%. Skuif die skuifbalkie en sien dieselfde hoeveelheid as ’n breuk, ’n desimale getal en ’n persentasie.', pct: 'Persentasie' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>${L.pct} <input type="range" class="g8-range" min="0" max="100" value="35" data-k="p"><span class="g8-val" data-k="pv"></span></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 260" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div>`;
      function draw() {
        const p = +U.q(root, 'p').value; U.q(root, 'pv').textContent = p + '%';
        let h = ''; const s = 23;
        for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10; h += `<rect x="${205 + c * s}" y="${15 + r * s}" width="${s - 2}" height="${s - 2}" rx="3" fill="${i < p ? 'rgba(158,212,60,.65)' : 'rgba(255,255,255,.05)'}"/>`; }
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'out').innerHTML = `<b>${p}%</b> = ${p}/100${U.frac(p, 100) !== p + '/100' ? ' = <b>' + U.frac(p, 100) + '</b>' : ''} = <b>${U.fmt(p / 100)}</b>`;
      }
      root.addEventListener('input', draw); draw();
    }
  });

  // ── decimals ───────────────────────────────────────────────────────
  /* 1201 The decimal system: place-value chart */
  S.add(1201, {
    en: { title: 'Place-Value Chart', how: 'Type a decimal number and see the value of every digit. Then multiply or divide by 10 and watch the digits move.', cols: ['H', 'T', 'U', 't', 'h', 'th'], names: ['hundreds', 'tens', 'units', 'tenths', 'hundredths', 'thousandths'], value: 'Value', num: 'Number' },
    af: { title: 'Plekwaardetabel', how: 'Tik ’n desimale getal en sien die waarde van elke syfer. Vermenigvuldig of deel dan met 10 en kyk hoe die syfers skuif.', cols: ['H', 'T', 'E', 't', 'h', 'd'], names: ['honderde', 'tiene', 'ene', 'tiendes', 'honderdstes', 'duisendstes'], value: 'Waarde', num: 'Getal' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>${L.num} <input class="g8-in wide" data-k="n" value="${U.af ? '34,075' : '34.075'}"></label><button class="g8-btn ghost" data-k="m">× 10</button><button class="g8-btn ghost" data-k="d">÷ 10</button></div>
        <div class="g8-scroll"><table class="g8-table" data-k="tab"></table></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw(v) {
        if (v == null) v = U.num(U.q(root, 'n').value);
        if (isNaN(v) || v < 0 || v >= 1000) { U.q(root, 'steps').innerHTML = `<li>${U.af ? 'Tik ’n getal tussen 0 en 999,999.' : 'Type a number from 0 to 999.999.'}</li>`; return; }
        v = Math.round(v * 1000) / 1000;
        const s = v.toFixed(3), [ip, dp] = s.split('.'), digits = ip.padStart(3, ' ').split('').concat(dp.split(''));
        U.q(root, 'tab').innerHTML = `<tr>${L.cols.map((c, i) => `<th>${c}</th>${i === 2 ? '<th></th>' : ''}`).join('')}</tr><tr>${digits.map((d, i) => `<td class="${d !== ' ' && d !== '0' ? 'hi' : ''}" style="font-size:24px">${d === ' ' ? '' : d}</td>${i === 2 ? '<td style="font-size:24px;border:none">' + (U.af ? ',' : '.') + '</td>' : ''}`).join('')}</tr>`;
        const vals = [100, 10, 1, 0.1, 0.01, 0.001];
        U.q(root, 'steps').innerHTML = digits.map((d, i) => d !== ' ' && d !== '0' ? `<li>${d} ${L.names[i]} = ${U.fmt(+(+d * vals[i]).toFixed(3))}</li>` : '').join('') + `<li>${L.value}: <b>${U.fmt(v)}</b></li>`;
        U.q(root, 'n').value = U.fmt(v).replace(/\s/g, '');
      }
      root.addEventListener('click', e => {
        const t = e.target.closest('button'); if (!t) return;
        const v = U.num(U.q(root, 'n').value); if (isNaN(v)) return;
        draw(t.dataset.k === 'm' ? v * 10 : v / 10);
      });
      U.q(root, 'n').addEventListener('change', () => draw());
      draw();
    }
  });

  /* 1202 Adding and subtracting decimals: line up the commas */
  S.add(1202, {
    en: { title: 'Line Up the Decimal Points', how: 'Write the numbers under each other with the decimal points in one column. Fill empty places with zeros, then add or subtract as with whole numbers.', newp: 'New sum', zeros: 'Fill the empty places with zeros', calc: 'Calculate column by column' },
    af: { title: 'Desimale kommas onder mekaar', how: 'Skryf die getalle onder mekaar met die desimale kommas in een kolom. Vul leë plekke met nulle en tel dan op of trek af soos met heelgetalle.', newp: 'Nuwe som', zeros: 'Vul die leë plekke met nulle', calc: 'Bereken kolom vir kolom' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><span class="g8-val" style="font-size:20px" data-k="q"></span><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <pre class="g8-out g8-mono" data-k="col" style="font-size:22px;line-height:1.5;white-space:pre;overflow-x:auto"></pre><div data-k="prac"></div>`;
      const gen = () => { const a = U.rnd(1, 999) / U.pick([10, 100, 1000]), b = U.rnd(1, 99) / U.pick([1, 10, 100]), op = U.pick(['+', '−']); return op === '−' && b > a ? { a: b, b: a, op } : { a, b, op }; };
      function make() {
        const { a, b, op } = gen(), r = Math.round((op === '+' ? a + b : a - b) * 1000) / 1000;
        U.q(root, 'q').textContent = `${U.fmt(a)} ${op} ${U.fmt(b)}`;
        const dp = Math.max(...[a, b].map(x => (String(x).split('.')[1] || '').length));
        const f = x => U.fmt(x, dp), w = Math.max(f(a).length, f(b).length, f(r).length) + 2;
        U.q(root, 'col').textContent = `  ${f(a).padStart(w)}\n${op} ${f(b).padStart(w)}\n  ${'─'.repeat(w)}\n  ${f(r).padStart(w)}`;
      }
      U.q(root, 'new').onclick = make; make();
      U.practice(U.q(root, 'prac'), L, () => { const { a, b, op } = gen(), r = Math.round((op === '+' ? a + b : a - b) * 1000) / 1000; return { prompt: `${U.fmt(a)} ${op} ${U.fmt(b)} = ?`, answer: r, explain: `= <b>${U.fmt(r)}</b>` }; });
    }
  });

  /* 1204 Squares, cubes and roots of decimals */
  S.add(1204, {
    en: { title: 'Why 0.3² = 0.09', how: 'Each tiny square is 0.01 of the big square. A square with side 0.3 covers 3 × 3 = 9 tiny squares, so 0.3² = 0.09. Count the decimal places: 1 + 1 = 2.', side: 'Side (tenths)' },
    af: { title: 'Waarom 0,3² = 0,09', how: 'Elke klein vierkantjie is 0,01 van die groot vierkant. ’n Vierkant met sy 0,3 bedek 3 × 3 = 9 klein vierkantjies, dus is 0,3² = 0,09. Tel die desimale plekke: 1 + 1 = 2.', side: 'Sy (tiendes)' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>${L.side} <input type="range" class="g8-range" min="1" max="9" value="3" data-k="d"><span class="g8-val" data-k="dv"></span></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 270" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw() {
        const d = +U.q(root, 'd').value, v = d / 10; U.q(root, 'dv').textContent = U.fmt(v);
        let h = ''; const s = 25, X = 195, Y = 10;
        for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) h += `<rect x="${X + i * s}" y="${Y + (9 - j) * s}" width="${s}" height="${s}" fill="${i < d && j < d ? 'rgba(158,212,60,.6)' : 'rgba(255,255,255,.03)'}" stroke="rgba(255,255,255,.2)"/>`;
        h += `<rect x="${X}" y="${Y}" width="250" height="250" fill="none" stroke="#e2e8f0" stroke-width="2"/>` + U.text(X - 10, Y + 255, '0', '#94a3b8', 12, 'end') + U.text(X + 250, Y + 268, '1', '#94a3b8', 12) + U.text(X + d * s / 2, Y + 268, U.fmt(v), '#fcd34d', 13);
        U.q(root, 'svg').setAttribute('viewBox', '0 0 640 285'); U.q(root, 'svg').innerHTML = h;
        U.q(root, 'steps').innerHTML = `<li>${U.fmt(v)}² = ${U.fmt(v)} × ${U.fmt(v)} = <b>${U.fmt(+(v * v).toFixed(2), 2)}</b><span class="why">${d * d} × 0${U.af ? ',' : '.'}01</span></li><li>√${U.fmt(+(v * v).toFixed(2), 2)} = <b>${U.fmt(v)}</b></li><li>${U.fmt(v)}³ = <b>${U.fmt(+(v ** 3).toFixed(3), 3)}</b><span class="why">${U.af ? '3 desimale plekke (1 + 1 + 1)' : '3 decimal places (1 + 1 + 1)'}</span></li>`;
      }
      root.addEventListener('input', draw); draw();
    }
  });

  /* 1205 Rounding decimals on a zoomed number line */
  S.add(1205, {
    en: { title: 'Rounding on a Zoomed Number Line', how: 'Pick how many decimal places to round to. The number line zooms in between the two possible answers; the number rounds to the closer one (halfway rounds up).', newp: 'New number', places: ['whole number', '1 decimal place', '2 decimal places'], closer: (x, r) => `${x} is closer to <b>${r}</b>.`, half: (x, r) => `${x} is exactly halfway, so it rounds <b>up</b> to <b>${r}</b>.` },
    af: { title: 'Afronding op ’n ingezoemde getallelyn', how: 'Kies tot hoeveel desimale plekke jy afrond. Die getallelyn zoem in tussen die twee moontlike antwoorde; die getal rond af na die naaste een (halfpad rond op).', newp: 'Nuwe getal', places: ['heelgetal', '1 desimale plek', '2 desimale plekke'], closer: (x, r) => `${x} is nader aan <b>${r}</b>.`, half: (x, r) => `${x} is presies halfpad, dus rond dit <b>op</b> na <b>${r}</b>.` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><span class="g8-val" style="font-size:22px" data-k="x"></span><button class="g8-btn ghost" data-k="new">${L.newp}</button></div>
        <div class="g8-row">${L.places.map((p, i) => `<button class="g8-btn ghost" data-p="${i}" aria-pressed="${i === 1}">${p}</button>`).join('')}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 140" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div>`;
      let x, p = 1;
      function make() { x = U.rnd(1000, 99999) / 1000; if (Math.random() < 0.2) x = Math.floor(x * 10) / 10 + 0.05; x = +x.toFixed(3); draw(); }
      function draw() {
        root.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.p === p));
        const step = Math.pow(10, -p), lo = Math.floor(x / step + 1e-9) * step, hi = lo + step, mid = lo + step / 2, r = x - lo >= step / 2 - 1e-9 ? hi : lo;
        const X = v => 60 + (v - lo) / step * 520;
        let h = U.line(40, 80, 600, 80, '#94a3b8', 2);
        for (let i = 0; i <= 10; i++) h += U.line(X(lo + i * step / 10), i % 5 ? 74 : 66, X(lo + i * step / 10), i % 5 ? 86 : 94, '#cbd5e1', i % 5 ? 1 : 2);
        h += U.text(X(lo), 115, U.fmt(+lo.toFixed(p), p), r === lo ? '#9ed43c' : '#e2e8f0', 16) + U.text(X(hi), 115, U.fmt(+hi.toFixed(p), p), r === hi ? '#9ed43c' : '#e2e8f0', 16) + U.text(X(mid), 115, U.fmt(+mid.toFixed(p + 1), p + 1), '#94a3b8', 12);
        h += U.circle(X(x), 80, 7, '#fcd34d') + U.text(X(x), 50, U.fmt(x), '#fcd34d', 16) + U.arrow(X(x), 62, X(r), 62, '#9ed43c', 2);
        U.q(root, 'svg').innerHTML = h;
        U.q(root, 'x').textContent = U.fmt(x);
        const rs = U.fmt(+r.toFixed(p), p);
        U.q(root, 'out').innerHTML = Math.abs(x - mid) < 1e-9 ? L.half(U.fmt(x), rs) : L.closer(U.fmt(x), rs);
      }
      root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.p) { p = +t.dataset.p; draw(); } if (t.dataset.k === 'new') make(); });
      x = 7.462; draw();
    }
  });

  // ── Pythagoras ────────────────────────────────────────────────────
  /* 1302 Is it right-angled? (converse of Pythagoras) */
  S.add(1302, {
    en: { title: 'Right, Acute or Obtuse?', how: 'Type three side lengths. Compare the square of the longest side with the sum of the squares of the other two.', sides: 'Sides', noTri: 'These lengths cannot make a triangle: the two shorter sides must add up to more than the longest side.',
      right: 'c² = a² + b², so the triangle is <b>right-angled</b> (the right angle is opposite the longest side).', acute: 'c² < a² + b², so the triangle is <b>acute-angled</b>.', obtuse: 'c² > a² + b², so the triangle is <b>obtuse-angled</b>.' },
    af: { title: 'Reghoekig, skerphoekig of stomphoekig?', how: 'Tik drie sylengtes. Vergelyk die kwadraat van die langste sy met die som van die kwadrate van die ander twee.', sides: 'Sye', noTri: 'Hierdie lengtes kan nie ’n driehoek vorm nie: die twee korter sye moet saam langer as die langste sy wees.',
      right: 'c² = a² + b², dus is die driehoek <b>reghoekig</b> (die regte hoek is teenoor die langste sy).', acute: 'c² < a² + b², dus is die driehoek <b>skerphoekig</b>.', obtuse: 'c² > a² + b², dus is die driehoek <b>stomphoekig</b>.' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${L.sides}: <input class="g8-in" data-k="a" value="6"> <input class="g8-in" data-k="b" value="8"> <input class="g8-in" data-k="c" value="10">
        ${[[5, 12, 13], [4, 5, 6], [3, 4, 6], [7, 24, 25]].map(t => `<button class="g8-btn ghost" data-t="${t}">${t.join(', ')}</button>`).join('')}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 260" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul><div class="g8-out" data-k="out"></div>`;
      function draw() {
        const s = ['a', 'b', 'c'].map(k => U.num(U.q(root, k).value));
        if (s.some(v => isNaN(v) || v <= 0)) return;
        const [a, b, c] = s.slice().sort((x, y) => x - y), o = U.q(root, 'out');
        if (a + b <= c) { U.q(root, 'svg').innerHTML = ''; U.q(root, 'steps').innerHTML = ''; o.className = 'g8-out bad'; o.innerHTML = L.noTri; return; }
        // place c along the bottom, apex from the other two sides
        const k = 420 / c, A = [110, 230], B = [110 + c * k, 230], C = G.cc(A, b * k, B, a * k)[0];
        const sc = Math.min(1, 200 / (230 - C[1]));
        const T = p => [A[0] + (p[0] - A[0]) * sc + (1 - sc) * 210, 230 - (230 - p[1]) * sc];
        const [A2, B2, C2] = [A, B, C].map(T);
        const ang = Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI;
        let h = `<polygon points="${[A2, B2, C2].map(p => p.join(',')).join(' ')}" fill="rgba(158,212,60,.14)" stroke="#9ed43c" stroke-width="3"/>`;
        h += U.text((A2[0] + B2[0]) / 2, 252, `c = ${U.fmt(c)}`, '#fcd34d', 15) + U.text((A2[0] + C2[0]) / 2 - 18, (A2[1] + C2[1]) / 2, U.fmt(b), '#e2e8f0', 15, 'end') + U.text((B2[0] + C2[0]) / 2 + 18, (B2[1] + C2[1]) / 2, U.fmt(a), '#e2e8f0', 15, 'start');
        h += U.text(C2[0], C2[1] - 10, Math.round(ang) + '°', '#f472b6', 14);
        U.q(root, 'svg').innerHTML = h;
        const lhs = c * c, rhs = a * a + b * b, same = Math.abs(lhs - rhs) < 1e-9;
        U.q(root, 'steps').innerHTML = `<li>c² = ${U.fmt(c)}² = ${U.fmt(+lhs.toFixed(4))}</li><li>a² + b² = ${U.fmt(a)}² + ${U.fmt(b)}² = ${U.fmt(+rhs.toFixed(4))}</li>`;
        o.className = 'g8-out' + (same ? ' good' : '');
        o.innerHTML = same ? L.right : lhs < rhs ? L.acute : L.obtuse;
      }
      root.addEventListener('click', e => { const t = e.target.closest('[data-t]'); if (!t) return; const v = t.dataset.t.split(','); ['a', 'b', 'c'].forEach((k, i) => { U.q(root, k).value = v[i]; }); draw(); });
      root.addEventListener('input', draw); draw();
    }
  });

  /* 1303 Applications of Pythagoras: the ladder */
  S.add(1303, {
    en: { title: 'Ladder Against a Wall', how: 'The ladder, the wall and the ground form a right-angled triangle; the ladder is the hypotenuse. Move the foot of the ladder and see how high it reaches.', len: 'Ladder (m)', foot: 'Foot from wall (m)', tryp: 'Try one:',
      hProb: (l, d) => `A ${l} m ladder stands ${d} m from a wall. How high up the wall does it reach (m)?`, dProb: (l, h) => `A ${l} m ladder reaches ${h} m up a wall. How far is its foot from the wall (m)?` },
    af: { title: 'Leer teen ’n muur', how: 'Die leer, die muur en die grond vorm ’n reghoekige driehoek; die leer is die skuinssy. Skuif die voet van die leer en kyk hoe hoog dit reik.', len: 'Leer (m)', foot: 'Voet van muur af (m)', tryp: 'Probeer een:',
      hProb: (l, d) => `’n Leer van ${l} m staan ${d} m van ’n muur af. Hoe hoog teen die muur reik dit (m)?`, dProb: (l, h) => `’n Leer van ${l} m reik ${h} m teen ’n muur op. Hoe ver is die voet van die muur af (m)?` },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><label>${L.len} <input type="range" class="g8-range" min="3" max="10" step="0.5" value="5" data-k="l"><span class="g8-val" data-k="lv"></span></label>
        <label>${L.foot} <input type="range" class="g8-range" min="0.5" max="9.5" step="0.5" value="3" data-k="d"><span class="g8-val" data-k="dv"></span></label></div>
        <div class="g8-stage"><svg viewBox="0 0 640 300" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul><p class="g8-how" style="margin-top:12px">${L.tryp}</p><div data-k="prac"></div>`;
      function draw() {
        const l = +U.q(root, 'l').value; let d = +U.q(root, 'd').value; if (d >= l) { d = l - 0.5; U.q(root, 'd').value = d; }
        const h = Math.sqrt(l * l - d * d), k = 26, W = [450, 280], F = [W[0] - d * k, 280], T = [W[0], 280 - h * k];
        U.q(root, 'lv').textContent = U.fmt(l); U.q(root, 'dv').textContent = U.fmt(d);
        let s = `<rect x="${W[0]}" y="20" width="40" height="260" fill="rgba(148,163,184,.25)" stroke="#94a3b8"/>` + U.line(60, 280, 600, 280, '#94a3b8', 3);
        s += U.line(F[0], F[1], T[0], T[1], '#fcd34d', 6) + U.text((F[0] + T[0]) / 2 - 16, (F[1] + T[1]) / 2, U.fmt(l) + ' m', '#fcd34d', 15, 'end');
        s += U.text((F[0] + W[0]) / 2, 298, U.fmt(d) + ' m', '#e2e8f0', 14) + U.text(W[0] + 50, (280 + T[1]) / 2, 'h = ' + U.fmt(h, 2) + ' m', '#9ed43c', 15, 'start') + drawOp(U, { t: 'right', v: [W[0], 280], d1: 90, d2: 180 }, '#e2e8f0');
        U.q(root, 'svg').innerHTML = s;
        U.q(root, 'steps').innerHTML = `<li>h² + ${U.fmt(d)}² = ${U.fmt(l)}²</li><li>h² = ${U.fmt(l * l)} − ${U.fmt(d * d)} = ${U.fmt(+(l * l - d * d).toFixed(2))}</li><li>h = √${U.fmt(+(l * l - d * d).toFixed(2))} ≈ <b>${U.fmt(h, 2)} m</b></li>`;
      }
      root.addEventListener('input', draw); draw();
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
      U.practice(U.q(root, 'prac'), L, () => {
        const [a, b, c] = U.pick(triples);
        return U.pick([0, 1]) ? { prompt: L.hProb(c, a), answer: b, explain: `h = √(${c}² − ${a}²) = √${c * c - a * a} = <b>${b} m</b>` } : { prompt: L.dProb(c, b), answer: a, explain: `d = √(${c}² − ${b}²) = √${c * c - b * b} = <b>${a} m</b>` };
      });
    }
  });
})();
