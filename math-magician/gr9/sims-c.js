/* Math Magician Grade 9 — sims for chapters 10–13 (constructions, 2-D shapes,
   straight lines, Pythagoras). See sims.js. */
(function () {
  'use strict';
  const K = window.MMSims9;
  if (!K) return;
  const sin = d => Math.sin(K.rad(d)), cos = d => Math.cos(K.rad(d));

  /* 1001 Constructing special angles */
  K.add(1001,
    ['Compass and Ruler', 'Choose the next step of the construction and see it drawn. You may not measure an angle.'],
    ['Passer en liniaal', 'Kies die volgende stap van die konstruksie en sien hoe dit geteken word. Jy mag nie ’n hoek meet nie.'],
    (root, U) => {
      root.innerHTML = K.stage('90 5 420 262', 0, 'svg', 560); const svg = U.q(root, 'svg'), A = [220, 235], R = 130, at = (r, d) => [A[0] + r * cos(d), A[1] - r * sin(d)], W = '#e2e8f0', Y = '#fcd34d', G = '#9ed43c';
      const lab = (p, s, dx, dy) => U.circle(p[0], p[1], 4, Y) + U.text(p[0] + (dx || 0), p[1] + (dy || 0), s, Y, 16), ray = (d, l, c) => U.line(A[0], A[1], ...at(l, d), c || W, 3);
      const base = U.line(A[0], A[1], 495, A[1], W, 3) + lab(A, 'A', -4, 24) + lab([470, 235], 'B', 0, 24);
      const bis = (full, k) => { const D = at(110, 0), E = at(110, full), r = 85, h = 110 * cos(full / 2) + Math.sqrt(r * r - (110 * sin(full / 2)) ** 2), F = at(h, full / 2); return base + ray(full, 185) + U.text(at(200, full)[0], at(200, full)[1] + 1, full + '°', '#94a3b8', 14) + (k > 0 ? K.arc(...A, 110, -8, full + 8, '#38bdf8') + lab(D, 'D', 4, 24) + lab(E, 'E', -14, -6) : '') + (k > 1 ? K.arc(...D, r, full === 60 ? 50 : 75, full === 60 ? 110 : 125, '#fb923c') + K.arc(...E, r, full === 60 ? -50 : -35, full === 60 ? 10 : 15, '#fb923c') + lab(F, 'F', 24, 28) : '') + (k > 2 ? ray(full / 2, 300, G) + K.arc(...A, 46, 0, full / 2, G, 3) + U.text(...at(66, full / 4).map((v, i) => i ? v + 5 : v), full / 2 + '°', G, 15) : ''); };
      const dr = [
        k => base + (k > 0 ? K.arc(...A, R, -8, 80, '#38bdf8') + lab(at(R, 0), 'D', 4, 24) : '') + (k > 1 ? K.arc(...at(R, 0), R, 105, 135, '#fb923c') + lab(at(R, 60), 'E', 32, 6) : '') + (k > 2 ? ray(60, 230, G) + K.arc(...A, 40, 0, 60, G, 3) + U.text(...at(62, 26), '60°', G, 16) : ''),
        k => { const P = [A[0] - 80, A[1]], Q = [A[0] + 80, A[1]], T = [A[0], A[1] - Math.sqrt(R * R - 6400)]; return U.line(105, A[1], A[0], A[1], W, 3) + base + (k > 0 ? K.arc(...A, 80, -10, 12, '#38bdf8') + K.arc(...A, 80, 168, 190, '#38bdf8') + lab(P, 'P', 0, 24) + lab(Q, 'Q', 0, 24) : '') + (k > 1 ? K.arc(...P, R, 40, 65, '#fb923c') + K.arc(...Q, R, 115, 140, '#fb923c') + lab(T, 'T', 27, 6) : '') + (k > 2 ? ray(90, 205, G) + `<path d="M${A[0] + 18} ${A[1]} v-18 h-18" fill="none" stroke="${G}" stroke-width="3"/>` + U.text(A[0] + 38, A[1] - 24, '90°', G, 16) : ''); },
        k => bis(60, k), k => bis(90, k)];
      const bs = f => [
        { ask: U.t(`You already have ${f}°. What is the first step?`, `Jy het reeds ${f}°. Wat is die eerste stap?`), opts: [U.t('Compass on A: an arc that cuts both arms, at D and E', 'Passer op A: ’n boog wat albei bene sny, by D en E'), U.t('Compass on B: an arc through A', 'Passer op B: ’n boog deur A'), U.t(`Measure ${f / 2}° with a protractor`, `Meet ${f / 2}° met ’n gradeboog`)], why: U.t('Now AD = AE.', 'Nou is AD = AE.'), hint: U.t('You need two points that are equally far from A.', 'Jy het twee punte nodig wat ewe ver van A is.') },
        { ask: U.t('And now?', 'En nou?'), opts: [U.t('Same radius, compass on D and then on E: arcs that cross at F', 'Dieselfde radius, passer op D en dan op E: boë wat by F kruis'), U.t('Two different radii, compass on D and then on E', 'Twee verskillende radiusse, passer op D en dan op E'), U.t('Join D and E with a line', 'Verbind D en E met ’n lyn')], why: U.t('F is equally far from D and from E.', 'F is ewe ver van D en van E.'), hint: U.t('F must be equally far from D and from E.', 'F moet ewe ver van D en van E wees.') },
        { ask: U.t('The last step?', 'Die laaste stap?'), opts: [U.t('Draw a line from A through F', 'Trek ’n lyn van A deur F'), U.t('Draw a line from D through F', 'Trek ’n lyn van D deur F'), U.t('Draw a line from B through F', 'Trek ’n lyn van B deur F')], why: U.t(`AF bisects the angle: ${f}° ÷ 2 = ${f / 2}°.`, `AF halveer die hoek: ${f}° ÷ 2 = ${f / 2}°.`), hint: U.t('The new arm must start at the vertex.', 'Die nuwe been moet by die hoekpunt begin.') }];
      K.guide(root, U, [
        { q: U.t('Construct 60° at A', 'Konstrueer 60° by A'), end: U.t('∠EAB = 60°, because AD = AE = DE: triangle ADE is equilateral.', '∠EAB = 60°, want AD = AE = DE: driehoek ADE is gelyksydig.'), steps: [
          { ask: U.t('You have the line AB. What is the first step?', 'Jy het die lyn AB. Wat is die eerste stap?'), opts: [U.t('Compass on A: an arc that cuts AB at D', 'Passer op A: ’n boog wat AB by D sny'), U.t('Compass on B: an arc through A', 'Passer op B: ’n boog deur A'), U.t('Measure 60° with a protractor', 'Meet 60° met ’n gradeboog')], why: U.t('AD is one side of the equilateral triangle.', 'AD is een sy van die gelyksydige driehoek.'), hint: U.t('The angle must be at A, and you may not measure.', 'Die hoek moet by A wees, en jy mag nie meet nie.') },
          { ask: U.t('And now?', 'En nou?'), opts: [U.t('Same radius, compass on D: cut the first arc at E', 'Dieselfde radius, passer op D: sny die eerste boog by E'), U.t('Bigger radius, compass on D: cut the first arc at E', 'Groter radius, passer op D: sny die eerste boog by E'), U.t('Same radius, compass on A: draw the arc again', 'Dieselfde radius, passer op A: trek weer die boog')], why: U.t('DE is equal to AD.', 'DE is gelyk aan AD.'), hint: U.t('All three sides of the triangle must be equal.', 'Al drie sye van die driehoek moet gelyk wees.') },
          { ask: U.t('The last step?', 'Die laaste stap?'), opts: [U.t('Draw a line from A through E', 'Trek ’n lyn van A deur E'), U.t('Draw a line from D through E', 'Trek ’n lyn van D deur E'), U.t('Draw a line from B through E', 'Trek ’n lyn van B deur E')], why: U.t('The angle is at A.', 'Die hoek is by A.'), hint: U.t('The angle must be at A.', 'Die hoek moet by A wees.') }] },
        { q: U.t('Construct 90° at A', 'Konstrueer 90° by A'), end: U.t('TA is perpendicular to AB. Leave your arcs: they are your proof.', 'TA is loodreg op AB. Los jou boë: hulle is jou bewys.'), steps: [
          { ask: U.t('A lies on a line. What is the first step?', 'A lê op ’n lyn. Wat is die eerste stap?'), opts: [U.t('Compass on A: cut the line at P and Q', 'Passer op A: sny die lyn by P en Q'), U.t('Mark any two points P and Q on the line', 'Merk enige twee punte P en Q op die lyn'), U.t('Compass on B: an arc through A', 'Passer op B: ’n boog deur A')], why: U.t('Now AP = AQ.', 'Nou is AP = AQ.'), hint: U.t('A must be exactly in the middle of P and Q.', 'A moet presies in die middel van P en Q wees.') },
          { ask: U.t('And now?', 'En nou?'), opts: [U.t('Bigger radius, compass on P and then on Q: arcs that cross at T', 'Groter radius, passer op P en dan op Q: boë wat by T kruis'), U.t('Radius smaller than AP, compass on P and then on Q', 'Radius kleiner as AP, passer op P en dan op Q'), U.t('Compass on A: a bigger arc', 'Passer op A: ’n groter boog')], why: U.t('T is equally far from P and from Q.', 'T is ewe ver van P en van Q.'), hint: U.t('The two arcs must cross above A.', 'Die twee boë moet bo A kruis.') },
          { ask: U.t('The last step?', 'Die laaste stap?'), opts: [U.t('Draw a line from A through T', 'Trek ’n lyn van A deur T'), U.t('Draw a line from P through T', 'Trek ’n lyn van P deur T'), U.t('Draw a line from Q through T', 'Trek ’n lyn van Q deur T')], why: U.t('AT is perpendicular to the line.', 'AT is loodreg op die lyn.'), hint: U.t('The angle must be at A.', 'Die hoek moet by A wees.') }] },
        { q: U.t('Construct 30° from 60°', 'Konstrueer 30° uit 60°'), end: '60° ÷ 2 = 30°', steps: bs(60) }, { q: U.t('Construct 45° from 90°', 'Konstrueer 45° uit 90°'), end: '90° ÷ 2 = 45°', steps: bs(90) }],
        (p, k) => { svg.innerHTML = dr[p](k); });
    });

  /* 1002 Constructing triangles */
  K.add(1002,
    ['Will the Arcs Meet?', 'Set the three sides. The compass draws an arc from A and an arc from B. Where they cross is C.'],
    ['Sal die boë ontmoet?', 'Stel die drie sye. Die passer trek ’n boog van A af en ’n boog van B af. Waar hulle kruis, is C.'],
    (root, U) => {
      root.innerHTML = K.row(K.slider('c', 'AB', 2, 10, 8) + K.slider('b', 'AC', 2, 10, 6) + K.slider('a', 'BC', 2, 10, 5)) + K.stage(640, 290) + K.out();
      const s = 25, draw = () => {
        const [c, b, a] = ['c', 'b', 'a'].map(k => K.val(root, U, k, v => v + ' cm')), y = 255, A = 320 - c * s / 2, B = 320 + c * s / 2, x = (b * b - a * a + c * c) / (2 * c), h2 = b * b - x * x, ok = h2 > 1e-9, arc = (cx, r, col) => K.arc(cx, y, r * s, 0, 180, col, 2, 'stroke-dasharray="6 5"');
        let h = arc(A, b, '#38bdf8') + arc(B, a, '#fb923c') + U.line(A, y, B, y, '#e2e8f0', 3) + U.text(A - 10, y + 20, 'A', '#fcd34d', 16) + U.text(B + 10, y + 20, 'B', '#fcd34d', 16) + U.text(320, y + 22, c + ' cm', '#e2e8f0', 14);
        if (ok) { const C = [A + x * s, y - Math.sqrt(h2) * s]; h += U.poly([[A, y], [B, y], C], 'rgba(158,212,60,.18)', '#9ed43c') + U.text(C[0], C[1] - 9, 'C', '#fcd34d', 16); }
        U.q(root, 'svg').innerHTML = h; const S = [a, b, c].sort((p, q) => p - q);
        U.say(U.q(root, 'out'), ok ? 'good' : 'bad', `${S[0]} + ${S[1]} = ${S[0] + S[1]} ${S[0] + S[1] > S[2] ? '>' : S[0] + S[1] === S[2] ? '=' : '<'} ${S[2]}. ` + (ok ? U.t('The arcs cross, so the triangle exists.', 'Die boë kruis, so die driehoek bestaan.') : S[0] + S[1] === S[2] ? U.t('The arcs only touch on the line AB, so there is no triangle.', 'Die boë raak net op die lyn AB, so daar is geen driehoek nie.') : U.t('The arcs never meet, so there is no triangle.', 'Die boë ontmoet nooit, so daar is geen driehoek nie.')));
      };
      root.querySelector('.g8-row').oninput = draw; draw();
      K.choice(root, U, () => {
        const want = U.rnd(0, 1); let S; do { S = [U.rnd(2, 12), U.rnd(2, 12), U.rnd(3, 15)].sort((p, q) => p - q); } while ((S[0] + S[1] > S[2]) !== !want || Math.abs(S[0] + S[1] - S[2]) > 3);
        return { q: U.t(`Can you construct a triangle with sides of ${S[0]} cm, ${S[1]} cm and ${S[2]} cm?`, `Kan jy ’n driehoek met sye van ${S[0]} cm, ${S[1]} cm en ${S[2]} cm konstrueer?`), opts: [U.t('Yes', 'Ja'), U.t('No', 'Nee')], a: want, ex: `${S[0]} + ${S[1]} = ${S[0] + S[1]}. ` + (want ? U.t(`That is not more than ${S[2]}.`, `Dit is nie meer as ${S[2]} nie.`) : U.t(`That is more than ${S[2]}.`, `Dit is meer as ${S[2]}.`)) };
      });
    });

  /* 1003 Quadrilaterals and their diagonals */
  K.add(1003,
    ['Diagonal Designer', 'Start with the diagonals and see which quadrilateral you get. Can you make the target shape?'],
    ['Hoeklyn-ontwerper', 'Begin met die hoeklyne en kyk watter vierhoek jy kry. Kan jy die teikenvorm maak?'],
    (root, U) => {
      const N = { par: U.t('parallelogram', 'parallelogram'), rec: U.t('rectangle', 'reghoek'), rho: U.t('rhombus', 'ruit'), squ: U.t('square', 'vierkant'), kit: U.t('kite', 'vlieër'), tra: U.t('trapezium', 'trapesium'), qua: U.t('quadrilateral with no special name', 'vierhoek sonder ’n spesiale naam') };
      const W = { par: U.t('the diagonals bisect each other', 'die hoeklyne halveer mekaar'), rec: U.t('the diagonals bisect each other and are equal', 'die hoeklyne halveer mekaar en is ewe lank'), rho: U.t('the diagonals bisect each other at 90°', 'die hoeklyne halveer mekaar teen 90°'), squ: U.t('the diagonals are equal and bisect each other at 90°', 'die hoeklyne is ewe lank en halveer mekaar teen 90°'), kit: U.t('the diagonals meet at 90° and only one of them is bisected', 'die hoeklyne ontmoet teen 90° en net een van hulle word gehalveer'), tra: U.t('the diagonals cut each other in the same ratio, but not in half', 'die hoeklyne sny mekaar in dieselfde verhouding, maar nie in die helfte nie'), qua: U.t('the diagonals have no special property', 'die hoeklyne het geen spesiale eienskap nie') };
      const G = ['par', 'rec', 'rho', 'squ', 'kit']; let g = 0;
      root.innerHTML = K.row(K.slider('d', 'AC', 4, 10, 9) + K.slider('e', 'BD', 4, 10, 6) + K.slider('t', U.t('Angle', 'Hoek'), 30, 90, 70, 10)) + K.row(K.slider('p', U.t('O on AC at', 'O op AC by'), 20, 50, 30, 10) + K.slider('r', U.t('O on BD at', 'O op BD by'), 20, 50, 50, 10)) + K.stage('120 -14 440 322', 0, 'svg', 480) + K.out('now') + `<div class="g8-row"><span data-k="goal" style="color:#fcd34d;font-weight:700"></span>${K.btn('chk', U.t('Check', 'Kontroleer'))}${K.btn('new', U.t('Next target', 'Volgende teiken'), 1)}</div>` + K.out();
      const q = k => U.q(root, k), kind = () => { const [d, e, t, p, r] = ['d', 'e', 't', 'p', 'r'].map(k => +q(k).value); if (p === 50 && r === 50) return t === 90 ? d === e ? 'squ' : 'rho' : d === e ? 'rec' : 'par'; if (t === 90 && (p === 50 || r === 50)) return 'kit'; return p === r ? 'tra' : 'qua'; };
      const draw = () => {
        const d = K.val(root, U, 'd', v => v + ' cm'), e = K.val(root, U, 'e', v => v + ' cm'), t = K.val(root, U, 't', v => v + '°'), p = K.val(root, U, 'p', v => v + '%') / 100, r = K.val(root, U, 'r', v => v + '%') / 100, s = 25, O = [320, 20 + r * 250], at = (l, a) => [O[0] + l * s * cos(a), O[1] - l * s * sin(a)], A = at(p * d, 180), C = at((1 - p) * d, 0), B = at(r * e, t), D = at((1 - r) * e, t + 180), k = kind();
        q('svg').innerHTML = U.poly([A, B, C, D], 'rgba(158,212,60,.16)', '#9ed43c') + U.line(...A, ...C, '#38bdf8', 2.5) + U.line(...B, ...D, '#fb923c', 2.5) + U.circle(...O, 4) + U.text(A[0] - 12, A[1] + 5, 'A', '#fcd34d', 16) + U.text(C[0] + 12, C[1] + 5, 'C', '#fcd34d', 16) + U.text(B[0], B[1] - 8, 'B', '#fcd34d', 16) + U.text(D[0], D[1] + 20, 'D', '#fcd34d', 16) + (t === 90 ? `<path d="M${O[0] + 12} ${O[1]} v-12 h-12" fill="none" stroke="#e2e8f0" stroke-width="2"/>` : U.text(O[0] + 30, O[1] - 8, t + '°', '#e2e8f0', 14));
        U.say(q('now'), '', `<b>${N[k][0].toUpperCase() + N[k].slice(1)}</b>: ${W[k]}.`);
      };
      const goal = () => { q('goal').textContent = `${U.t('Target', 'Teiken')}: ${N[G[g]]}`; U.say(q('out'), '', U.t('Change the diagonals, then check.', 'Verander die hoeklyne, en kontroleer dan.')); };
      q('chk').onclick = () => { const k = kind(), ok = k === G[g]; U.say(q('out'), ok ? 'good' : 'bad', ok ? `${U.ok}${N[k][0].toUpperCase() + N[k].slice(1)}: ${W[k]}.` : `${U.no}${U.t('You need this', 'Jy het dit nodig')}: ${W[G[g]]}${G[g] === 'par' ? U.t(', but they are not equal and do not meet at 90°', ', maar hulle is nie ewe lank nie en ontmoet nie teen 90° nie') : G[g] === 'rec' ? U.t(', but not at 90°', ', maar nie teen 90° nie') : G[g] === 'rho' ? U.t(', but they are not equal', ', maar hulle is nie ewe lank nie') : ''}.`); };
      q('new').onclick = () => { g = (g + 1) % G.length; goal(); }; root.querySelectorAll('.g8-row').forEach((x, i) => { if (i < 2) x.oninput = draw; }); draw(); goal();
      const V = { par: [9, 6, 60, 50, 50], rec: [8, 8, 60, 50, 50], rho: [9, 6, 90, 50, 50], squ: [8, 8, 90, 50, 50], kit: [9, 6, 90, 30, 50] }, go = v => { ['d', 'e', 't', 'p', 'r'].forEach((k, i) => K.set(root, U, k, v[i])); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'diag', count: 5, next: () => q('new').click(), right: () => go(V[G[g]]), wrong: () => go(V[G[(g + 1) % 5]]) });
    });

  /* 1101 Angles of polygons */
  K.add(1101,
    ['Cut It into Triangles', 'Add sides to the polygon. All the diagonals from one corner cut it into triangles of 180° each.'],
    ['Sny dit in driehoeke', 'Voeg sye by die veelhoek. Al die hoeklyne uit een hoekpunt sny dit in driehoeke van 180° elk.'],
    (root, U) => {
      const C = ['#38bdf8', '#9ed43c', '#fb923c', '#a78bfa', '#fcd34d', '#fb7185'];
      root.innerHTML = K.row(K.slider('n', 'n', 3, 12, 5)) + K.stage('65 5 470 262', 0, 'svg', 600) + '<ul class="g8-steps" data-k="l"></ul>';
      const draw = () => {
        const n = K.val(root, U, 'n'), P = Array.from({ length: n }, (_, i) => [200 + 115 * cos(90 + i * 360 / n), 138 - 115 * sin(90 + i * 360 / n)]); let h = '';
        for (let i = 1; i < n - 1; i++) h += `<polygon points="${[P[0], P[i], P[i + 1]].map(p => p.join(',')).join(' ')}" fill="${C[(i - 1) % 6]}" fill-opacity=".28" stroke="#94a3b8" stroke-width="1"/>` + U.text((P[0][0] + P[i][0] + P[i + 1][0]) / 3, (P[0][1] + P[i][1] + P[i + 1][1]) / 3 + 5, i, '#e2e8f0', n > 9 ? 11 : 14);
        U.q(root, 'svg').innerHTML = h + U.poly(P, 'none', '#e2e8f0') + U.circle(...P[0], 5) + U.text(360, 90, U.t(`${n} sides`, `${n} sye`), '#e2e8f0', 20, 'start') + U.text(360, 125, U.t(`${n - 2} triangle${n > 3 ? 's' : ''}`, `${n - 2} driehoek${n > 3 ? 'e' : ''}`), '#9ed43c', 20, 'start');
        const S = (n - 2) * 180, e = S / n, x = Math.abs(e * 100 - Math.round(e * 100)) < 1e-9;
        U.q(root, 'l').innerHTML = `<li>${U.t('Sum of the angles', 'Som van die hoeke')} = (${n} − 2) × 180° = ${U.fmt(S)}°</li><li>${U.t('Each angle if it is regular', 'Elke hoek as dit reëlmatig is')} = ${U.fmt(S)}° ÷ ${n} ${x ? '=' : '≈'} ${U.fmt(+e.toFixed(2))}°</li>`;
      };
      U.q(root, 'n').oninput = draw; draw(); let k = -1;
      K.ask(root, U, () => {
        k = (k + 1) % 4; const n = U.rnd(5, 15), r = U.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]), S = (n - 2) * 180, e = (r - 2) * 180 / r;
        if (k === 0) return { q: U.t(`What is the sum of the interior angles of a polygon with ${n} sides?`, `Wat is die som van die binnehoeke van ’n veelhoek met ${n} sye?`), a: S, unit: '°', ex: `(${n} − 2) × 180° = ${U.fmt(S)}°` };
        if (k === 1) return { q: U.t(`How big is each angle of a regular polygon with ${r} sides?`, `Hoe groot is elke hoek van ’n reëlmatige veelhoek met ${r} sye?`), a: e, unit: '°', ex: `(${r} − 2) × 180° ÷ ${r} = ${e}°` };
        if (k === 2) return { q: U.t(`The angles of a polygon add up to ${U.fmt(S)}°. How many sides does it have?`, `Die hoeke van ’n veelhoek tel op tot ${U.fmt(S)}°. Hoeveel sye het dit?`), a: n, ex: `${U.fmt(S)} ÷ 180 = ${n - 2}; ${n - 2} + 2 = ${n}` };
        return { q: U.t(`Each exterior angle of a regular polygon is ${360 / r}°. How many sides does it have?`, `Elke buitehoek van ’n reëlmatige veelhoek is ${360 / r}°. Hoeveel sye het dit?`), a: r, ex: U.t(`The exterior angles add up to 360°: 360 ÷ ${360 / r} = ${r}`, `Die buitehoeke tel op tot 360°: 360 ÷ ${360 / r} = ${r}`) };
      });
    });

  // a triangle ABC on a line A–B–D with the exterior angle at B
  function extTri(U, a, c, o) {
    const AB = sin(c), AC = sin(a + c), Cx = AC * cos(a), Cy = AC * sin(a), x0 = Math.min(0, Cx), x1 = Math.max(AB, Cx), s = Math.min(300 / (x1 - x0), 185 / Cy), X = x => 70 + (x - x0) * s, Y = y => 235 - y * s, A = [X(0), 235], B = [X(AB), 235], C = [X(Cx), Y(Cy)], D = [B[0] + 170, 235], t = o || {};
    const lbl = (p, r, d, s2, col) => U.text(p[0] + r * cos(d), p[1] - r * sin(d) + 5, s2, col, 15), dirC = 180 + a;
    return K.wedge(...A, 34, 0, a, 'rgba(56,189,248,.55)') + K.wedge(...C, 34, dirC, dirC + c, 'rgba(251,146,60,.55)') + (t.why ? K.wedge(...B, 44, 0, a, 'rgba(56,189,248,.55)') + K.wedge(...B, 44, a, a + c, 'rgba(251,146,60,.55)') + U.line(B[0], B[1], B[0] + 175 * cos(a), B[1] - 175 * sin(a), '#94a3b8', 2, 'stroke-dasharray="7 5"') : K.arc(...B, 30, 0, a + c, '#fcd34d', 3)) +
      U.line(...A, ...D, '#e2e8f0', 3) + U.line(...A, ...C, '#e2e8f0', 3) + U.line(...C, ...B, '#e2e8f0', 3) + U.text(A[0] - 14, A[1] + 18, 'A', '#94a3b8', 15) + U.text(B[0], B[1] + 22, 'B', '#94a3b8', 15) + U.text(C[0], C[1] - 9, 'C', '#94a3b8', 15) + U.text(D[0] + 4, D[1] + 22, 'D', '#94a3b8', 15) +
      lbl(A, 54, a / 2, t.a || a + '°', '#7dd3fc') + lbl(C, 54, dirC + c / 2, t.c || c + '°', '#fdba74') + (t.why ? lbl(B, 66, a / 2, a + '°', '#7dd3fc') + lbl(B, 66, a + c / 2, c + '°', '#fdba74') : lbl(B, 52, (a + c) / 2, t.x || 'x', '#fcd34d'));
  }
  /* 1102 Exterior angles of triangles */
  K.add(1102,
    ['Move the Angles Outside', 'Set the angles at A and C. Press the button to see how they fit exactly into the exterior angle at B.'],
    ['Skuif die hoeke na buite', 'Stel die hoeke by A en C. Druk die knoppie om te sien hoe hulle presies in die buitehoek by B pas.'],
    (root, U) => {
      let why = false;
      root.innerHTML = K.row(K.slider('a', 'A', 25, 90, 52) + K.slider('c', 'C', 25, 80, 71)) + K.stage(640, 270) + K.row(K.btn('why', U.t('Show why', 'Wys hoekom'), 1)) + K.out();
      const draw = () => { const a = K.val(root, U, 'a', v => v + '°'), c = K.val(root, U, 'c', v => v + '°'); U.q(root, 'svg').innerHTML = extTri(U, a, c, { why, x: a + c + '°' }); U.q(root, 'why').setAttribute('aria-pressed', why); U.say(U.q(root, 'out'), '', why ? U.t(`The dashed line is parallel to AC. The blue angles are equal (corresp ∠s) and the orange angles are equal (alt ∠s). So the exterior angle is ${a}° + ${c}° = <b>${a + c}°</b>.`, `Die stippellyn is ewewydig aan AC. Die blou hoeke is gelyk (ooreenk ∠e) en die oranje hoeke is gelyk (verwiss ∠e). So die buitehoek is ${a}° + ${c}° = <b>${a + c}°</b>.`) : U.t(`Exterior angle at B = ${a}° + ${c}° = <b>${a + c}°</b> (ext ∠ of △)`, `Buitehoek by B = ${a}° + ${c}° = <b>${a + c}°</b> (buite∠ van △)`)); };
      U.q(root, 'why').onclick = () => { why = !why; draw(); }; root.querySelector('.g8-row').oninput = draw; draw(); let k = -1;
      K.ask(root, U, () => {
        k = (k + 1) % 3; const a = U.rnd(30, 75), c = U.rnd(35, 75), fig = o => `<div class="g8-stage"><svg viewBox="0 0 640 270">${extTri(U, a, c, o)}</svg></div>`;
        if (k === 0) return { q: fig({}) + U.t('How big is x?', 'Hoe groot is x?'), a: a + c, unit: '°', ex: `${a}° + ${c}° = ${a + c}° ` + U.t('(ext ∠ of △)', '(buite∠ van △)') };
        if (k === 1) return { q: fig({ c: 'x', x: a + c + '°' }) + U.t('How big is x?', 'Hoe groot is x?'), a: c, unit: '°', ex: `${a + c}° − ${a}° = ${c}° ` + U.t('(ext ∠ of △)', '(buite∠ van △)') };
        return { q: fig({}) + U.t('How big is ∠ABC, the angle inside the triangle?', 'Hoe groot is ∠ABC, die hoek binne die driehoek?'), a: 180 - a - c, unit: '°', ex: `x = ${a}° + ${c}° = ${a + c}°; 180° − ${a + c}° = ${180 - a - c}° ` + U.t('(∠s on a str line)', '(∠e op ’n reguit lyn)') };
      });
    });

  /* 1103 Problems with similar triangles */
  K.add(1103,
    ['Shadow Measurer', 'Move the sun. The pole and the tree make similar triangles with their shadows, so you can find the height of the tree without climbing it.'],
    ['Skaduweemeter', 'Skuif die son. Die paal en die boom maak gelykvormige driehoeke met hul skaduwees, so jy kan die boom se hoogte vind sonder om dit te klim.'],
    (root, U) => {
      let H, last = 0; const q = k => U.q(root, k), m = v => U.fmt(v) + ' m';
      root.innerHTML = K.row(K.slider('p', U.t('Shadow of the pole', 'Skaduwee van die paal'), 1, 3, 2, .5)) + K.stage(640, 270) + '<ul class="g8-steps" data-k="l"></ul>' + K.row(`<label>${U.t('Height of the tree', 'Hoogte van die boom')} <input class="g8-in" data-k="h" autocomplete="off"> m</label>${K.btn('chk', U.t('Check', 'Kontroleer'))}${K.btn('new', U.t('New tree', 'Nuwe boom'), 1)}`) + K.out();
      const draw = () => {
        const p = K.val(root, U, 'p', m), t = H * p / 1.5, s = 25.5, y = 240, x0 = 20, x1 = 160, tri = (x, h, w) => `<polygon points="${x},${y} ${x},${y - h * s} ${x + w * s},${y}" fill="rgba(252,211,77,.12)" stroke="#fcd34d" stroke-width="2" stroke-dasharray="7 5"/>` + U.line(x, y, x + w * s, y, '#64748b', 7);
        q('svg').innerHTML = U.line(0, y + 3, 640, y + 3, '#94a3b8', 2) + tri(x0, 1.5, p) + U.line(x0, y, x0, y - 1.5 * s, '#38bdf8', 5) + U.text(x0 + 6, y - 1.5 * s - 8, '1,5 m', '#7dd3fc', 14, 'start') + tri(x1, H, t) + U.line(x1, y, x1, y - H * s, '#a16207', 7) + U.circle(x1, y - H * s + 14, 20, '#4d9a3b') + U.circle(x1 - 13, y - H * s + 30, 15, '#4d9a3b') + U.circle(x1 + 13, y - H * s + 30, 15, '#4d9a3b') + U.line(x1 - 38, y, x1 - 38, y - H * s, '#fcd34d', 1.5) + U.line(x1 - 44, y - H * s, x1 - 32, y - H * s, '#fcd34d', 1.5) + U.text(x1 - 52, y - H * s / 2 + 2, '?', '#fcd34d', 20) + U.text(x0 + p * s / 2, y + 22, m(p), '#e2e8f0', 14) + U.text(x1 + t * s / 2, y + 22, m(t), '#e2e8f0', 14);
        q('l').innerHTML = `<li>${U.t('pole: height ÷ shadow', 'paal: hoogte ÷ skaduwee')} = 1,5 ÷ ${U.fmt(p)}</li><li>${U.t('tree: height ÷ shadow', 'boom: hoogte ÷ skaduwee')} = ? ÷ ${U.fmt(t)}<span class="why">${U.t('The two are equal, because the triangles are similar.', 'Die twee is gelyk, want die driehoeke is gelykvormig.')}</span></li>`;
      };
      const start = () => { do { H = U.rnd(2, 6) * 1.5; } while (H === last); last = H; q('h').value = ''; U.say(q('out'), '', U.t('How many times longer is the shadow of the tree? The tree is that many times taller.', 'Hoeveel keer langer is die boom se skaduwee? Die boom is soveel keer hoër.')); draw(); };
      q('chk').onclick = () => { const v = U.num(q('h').value), p = +q('p').value, t = H * p / 1.5, ok = Math.abs(v - H) < 1e-6; U.say(q('out'), ok ? 'good' : 'bad', ok ? `${U.ok}${U.t('Scale factor', 'Skaalfaktor')} = ${U.fmt(t)} ÷ ${U.fmt(p)} = ${U.fmt(H / 1.5)}; ${U.t('height', 'hoogte')} = 1,5 × ${U.fmt(H / 1.5)} = ${m(H)}` : `${U.no}${U.t('Scale factor', 'Skaalfaktor')} = ${U.fmt(t)} ÷ ${U.fmt(p)}. ${U.t('Multiply 1,5 m by it.', 'Vermenigvuldig 1,5 m daarmee.')}`); };
      q('p').oninput = draw; q('new').onclick = start; start();
      const go = v => { q('h').value = U.fmt(v); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'tree', next: start, right: () => go(H), wrong: () => go(H + 1) });
      K.ask(root, U, () => { const k = U.pick([1.5, 2, 2.5, 3]), a = U.rnd(2, 8), b = U.rnd(3, 9), c = U.rnd(3, 9); return { q: U.t(`△ABC ||| △DEF. AB = ${a}, DE = ${U.fmt(a * k)} and BC = ${b}. How long is EF?`, `△ABC ||| △DEF. AB = ${a}, DE = ${U.fmt(a * k)} en BC = ${b}. Hoe lank is EF?`), a: b * k, ex: U.t('scale factor', 'skaalfaktor') + ` = ${U.fmt(a * k)} ÷ ${a} = ${U.fmt(k)}; EF = ${U.fmt(k)} × ${b} = ${U.fmt(b * k)}` }; });
    });

  /* 1201 Solving angle problems with reasons */
  K.add(1201,
    ['Angle Detective', 'AB is parallel to CD. Use the blue angle to find the yellow one. You need the right size and the right reason.'],
    ['Hoekspeurder', 'AB is ewewydig aan CD. Gebruik die blou hoek om die geel een te vind. Jy het die regte grootte én die regte rede nodig.'],
    (root, U) => {
      const RS = { str: U.t('∠s on a str line', '∠e op ’n reguit lyn'), vert: U.t('vert opp ∠s', 'regoorst ∠e'), cor: U.t('corresp ∠s; AB ∥ CD', 'ooreenk ∠e; AB ∥ CD'), alt: U.t('alt ∠s; AB ∥ CD', 'verwiss ∠e; AB ∥ CD'), co: U.t('co-int ∠s; AB ∥ CD', 'ko-binne ∠e; AB ∥ CD') }, ks = Object.keys(RS); let g, giv, tgt, why, pick, n = -1; const q = k => U.q(root, k);
      root.innerHTML = K.stage(640, 290) + K.row(`<label>x = <input class="g8-in" data-k="v" autocomplete="off" aria-label="x">°</label>`) + `<div class="g8-row" data-k="rs">${ks.map(k => `<button type="button" class="g8-btn ghost" data-r="${k}" aria-pressed="false">${RS[k]}</button>`).join('')}</div>` + K.row(K.btn('chk', U.t('Check', 'Kontroleer')) + K.btn('new', U.t('New angles', 'Nuwe hoeke'), 1)) + K.out();
      const size = i => i % 2 ? 180 - g : g, span = i => [[0, g], [g, 180], [180, 180 + g], [180 + g, 360]][i];
      const make = () => {
        n = (n + 1) % 5; why = ks[n]; g = U.pick([1, 0]) ? U.rnd(42, 75) : U.rnd(105, 138); const u = U.rnd(0, 1), i = U.rnd(0, 3);
        if (why === 'str') { giv = [u, i]; tgt = [u, (i + U.pick([1, 3])) % 4]; } else if (why === 'vert') { giv = [u, i]; tgt = [u, (i + 2) % 4]; } else if (why === 'cor') { giv = [u, i]; tgt = [1 - u, i]; } else { const p = why === 'alt' ? U.pick([[2, 0], [3, 1]]) : U.pick([[2, 1], [3, 0]]); giv = [0, p[0]]; tgt = [1, p[1]]; if (u) [giv, tgt] = [tgt, giv]; }
        pick = null; q('v').value = ''; root.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', false));
        const cx = [320 + 60 / Math.tan(K.rad(g)), 320 - 60 / Math.tan(K.rad(g))], cy = [85, 205], L = 130, W = (p, col, tcol, t) => { const [a, b] = span(p[1]), m = (a + b) / 2, r = 58; return K.wedge(cx[p[0]], cy[p[0]], 36, a, b, col) + U.text(cx[p[0]] + r * cos(m), cy[p[0]] - r * sin(m) + 5, t, tcol, 17); }, ar = (x, y) => `<path d="M${x} ${y - 7} l10 7 l-10 7" fill="none" stroke="#e2e8f0" stroke-width="2"/>`;
        q('svg').innerHTML = W(giv, 'rgba(56,189,248,.6)', '#7dd3fc', size(giv[1]) + '°') + W(tgt, 'rgba(252,211,77,.6)', '#fcd34d', 'x') + cy.map((y, j) => U.line(60, y, 580, y, '#e2e8f0', 3) + ar(500, y) + U.text(46, y + 5, 'AC'[j], '#94a3b8', 16) + U.text(596, y + 5, 'BD'[j], '#94a3b8', 16)).join('') + U.line(320 - L * cos(g) , 145 + L * sin(g), 320 + L * cos(g), 145 - L * sin(g), '#e2e8f0', 3);
        U.say(q('out'), '', U.t('Type the size of x and choose the reason.', 'Tik die grootte van x en kies die rede.'));
      };
      q('rs').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; pick = b.dataset.r; root.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b)); };
      q('chk').onclick = () => {
        const v = U.num(q('v').value.replace('°', '')) === size(tgt[1]), r = pick === why, add = why === 'str' || why === 'co';
        U.say(q('out'), v && r ? 'good' : 'bad', v && r ? `${U.ok}x = ${add ? `180° − ${size(giv[1])}° = ` : ''}${size(tgt[1])}° (${RS[why]})` : U.no + (v ? U.t('The size is right, but look at the reason again.', 'Die grootte is reg, maar kyk weer na die rede.') : r ? U.t(add ? 'The reason is right. These two angles add up to 180°.' : 'The reason is right. These two angles are equal.', add ? 'Die rede is reg. Hierdie twee hoeke tel op tot 180°.' : 'Die rede is reg. Hierdie twee hoeke is gelyk.') : U.t('Are the two angles at the same crossing or at different crossings? Between the parallel lines or not?', 'Is die twee hoeke by dieselfde snypunt of by verskillende snypunte? Tussen die ewewydige lyne of nie?')));
      };
      q('new').onclick = make; make();
      const go = (v, r) => { q('v').value = v; root.querySelector(`[data-r="${r}"]`).click(); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'angles', count: 5, next: make, right: () => go(size(tgt[1]), why), wrong: () => go(size(tgt[1]), ks[(n + 1) % 5]) });
    });

  /* 1301 Pythagoras in shapes */
  K.add(1301,
    ['Find the Hidden Triangle', 'Choose a shape and change its size. The coloured triangle is right-angled, so Pythagoras works in it.'],
    ['Vind die versteekte driehoek', 'Kies ’n vorm en verander sy grootte. Die gekleurde driehoek is reghoekig, so Pythagoras werk daarin.'],
    (root, U) => {
      let t = 'r'; const q = k => U.q(root, k), nr = v => Math.abs(v - Math.round(v)) < 1e-9 ? '= ' + Math.round(v) : '≈ ' + U.fmt(v, 2);
      root.innerHTML = K.tabs([['r', U.t('Rectangle', 'Reghoek')], ['i', U.t('Isosceles triangle', 'Gelykbenige driehoek')], ['d', U.t('Rhombus', 'Ruit')]]) + '<div class="g8-row" data-k="s"></div>' + K.stage('105 0 435 264', 0, 'svg', 520) + '<ul class="g8-steps" data-k="l"></ul>';
      const SQ = (x, y, dx) => `<path d="M${x + dx} ${y} v-13 h${-dx}" fill="none" stroke="#fcd34d" stroke-width="2"/>`;
      const D = {
        r: { s: [['x', 'AB', 4, 16, 12], ['y', 'BC', 3, 10, 5]], f: (x, y) => { const s = 21, X = 320 - x * s / 2, Y = 230; return [U.poly([[X, Y], [X + x * s, Y], [X + x * s, Y - y * s]], 'rgba(158,212,60,.3)', '#9ed43c') + `<rect x="${X}" y="${Y - y * s}" width="${x * s}" height="${y * s}" fill="none" stroke="#e2e8f0" stroke-width="2.5"/>` + SQ(X + x * s, Y, -13) + U.text(X - 12, Y + 5, 'A', '#fcd34d', 15) + U.text(X + x * s + 12, Y + 5, 'B', '#fcd34d', 15) + U.text(X + x * s + 12, Y - y * s + 5, 'C', '#fcd34d', 15) + U.text(320, Y + 22, x, '#e2e8f0', 15) + U.text(X + x * s + 24, Y - y * s / 2 + 5, y, '#e2e8f0', 15), [`AC² = ${x}² + ${y}² = ${x * x} + ${y * y} = ${x * x + y * y}`, `AC = √${x * x + y * y} ${nr(Math.hypot(x, y))}`, U.t('The diagonal is the hypotenuse.', 'Die hoeklyn is die skuinssy.')]]; } },
        i: { s: [['x', U.t('Equal sides', 'Gelyke sye'), 8, 15, 13], ['y', U.t('Base', 'Basis'), 4, 14, 10, 2]], f: (x, y) => { const s = 15, h = Math.sqrt(x * x - y * y / 4), Y = 232, a = y / 2 * s; return [U.poly([[320, Y], [320 + a, Y], [320, Y - h * s]], 'rgba(158,212,60,.3)', '#9ed43c') + U.poly([[320 - a, Y], [320 + a, Y], [320, Y - h * s]], 'none', '#e2e8f0') + SQ(320, Y, 13) + U.text(320 + a / 2, Y + 22, y / 2, '#9ed43c', 15) + U.text(320 - a / 2 - 14, Y - h * s / 2, x, '#e2e8f0', 15) + U.text(320 + a / 2 + 16, Y - h * s / 2, x, '#e2e8f0', 15) + U.text(310, Y - h * s / 2 + 20, 'h', '#fcd34d', 16, 'end'), [U.t(`The height cuts the base in half: ${y} ÷ 2 = ${y / 2}`, `Die hoogte halveer die basis: ${y} ÷ 2 = ${y / 2}`), `h² = ${x}² − ${y / 2}² = ${x * x} − ${y * y / 4} = ${x * x - y * y / 4}`, `h = √${x * x - y * y / 4} ${nr(h)}`]]; } },
        d: { s: [['x', 'PR', 6, 24, 16, 2], ['y', 'SQ', 4, 18, 12, 2]], f: (x, y) => { const s = 12.5, a = x / 2 * s, b = y / 2 * s, Y = 130; return [U.poly([[320, Y], [320 + a, Y], [320, Y - b]], 'rgba(158,212,60,.3)', '#9ed43c') + U.poly([[320 - a, Y], [320, Y - b], [320 + a, Y], [320, Y + b]], 'none', '#e2e8f0') + U.line(320 - a, Y, 320 + a, Y, '#38bdf8') + U.line(320, Y - b, 320, Y + b, '#fb923c') + SQ(320, Y, 13) + U.text(320 - a - 12, Y + 5, 'P', '#fcd34d', 15) + U.text(320 + a + 12, Y + 5, 'R', '#fcd34d', 15) + U.text(341, Y - b + 2, 'Q', '#fcd34d', 15) + U.text(341, Y + b + 8, 'S', '#fcd34d', 15) + U.text(320 + a / 2, Y + 23, x / 2, '#7dd3fc', 15) + U.text(310, Y - b / 2 + 5, y / 2, '#fdba74', 15, 'end'), [U.t(`The diagonals bisect each other at 90°: ${x / 2} and ${y / 2}`, `Die hoeklyne halveer mekaar teen 90°: ${x / 2} en ${y / 2}`), `QR² = ${x / 2}² + ${y / 2}² = ${x * x / 4 + y * y / 4}`, `QR = √${x * x / 4 + y * y / 4} ${nr(Math.hypot(x / 2, y / 2))}`]]; } }
      };
      const draw = () => { const r = D[t].f(K.val(root, U, 'x'), K.val(root, U, 'y')); q('svg').innerHTML = r[0]; q('l').innerHTML = r[1].map(x => `<li>${x}</li>`).join(''); }, tab = k => { t = k; q('s').innerHTML = D[t].s.map(a => K.slider(...a)).join(''); draw(); };
      q('s').oninput = draw; K.onTabs(root, tab); tab('r'); let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 4; const [a, b, c] = U.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [7, 24, 25]]);
        if (n === 0) return { q: U.t(`A rectangle is ${b} cm long and ${a} cm wide. How long is its diagonal?`, `’n Reghoek is ${b} cm lank en ${a} cm breed. Hoe lank is sy hoeklyn?`), a: c, unit: 'cm', ex: `√(${b}² + ${a}²) = √${c * c} = ${c}` };
        if (n === 1) return { q: U.t(`An isosceles triangle has a base of ${2 * a} cm and two equal sides of ${c} cm. How high is it?`, `’n Gelykbenige driehoek het ’n basis van ${2 * a} cm en twee gelyke sye van ${c} cm. Hoe hoog is dit?`), a: b, unit: 'cm', ex: `${2 * a} ÷ 2 = ${a}; √(${c}² − ${a}²) = √${b * b} = ${b}` };
        if (n === 2) return { q: U.t(`A rhombus has diagonals of ${2 * a} cm and ${2 * b} cm. How long is each side?`, `’n Ruit het hoeklyne van ${2 * a} cm en ${2 * b} cm. Hoe lank is elke sy?`), a: c, unit: 'cm', ex: `√(${a}² + ${b}²) = √${c * c} = ${c}` };
        return { q: U.t(`A rectangle is ${b} cm long and its diagonal is ${c} cm. How wide is it?`, `’n Reghoek is ${b} cm lank en sy hoeklyn is ${c} cm. Hoe breed is dit?`), a, unit: 'cm', ex: `√(${c}² − ${b}²) = √${a * a} = ${a}` };
      });
    });
})();
