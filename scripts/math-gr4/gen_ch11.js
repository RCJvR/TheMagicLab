// Grade 4 Math Magician, Chapter 11: Symmetry and views of 3-D objects (one bilingual source).
// Run: node scripts/math-gr4/gen_ch11.js   (writes math-magician/gr4/ch11.js, ch11.af.js, ch11.help.js)
// CAPS 2.2 Transformation geometry (Term 4): lines of symmetry, tessellations, views of simple 3-D objects, position on a grid.
// Notes on the CAPS draft:
//   - The draft groups five skills into one week under "Transformation Geometry". They are taught as four lessons:
//     lines of symmetry (recognise AND draw), tessellations, views of 3-D objects, and position on a grid or map.
//   - "Views of simple 3-D objects" sits under Transformation Geometry in the draft but is really Space and Shape (3-D);
//     it is kept here as the draft orders it. Views are front, side and top only (no plans/elevations vocabulary).
//   - Grid convention (not stated in the draft): columns are lettered along the bottom, rows numbered up the side, and a
//     square is named column first (C4), the way South African street maps and atlases do it.
//   - Side views are always drawn "from the right", with the front of the object on the left of the view, and every
//     building figure marks its front, so each view has exactly one right answer.
//   - Typed grid answers are letter + number ("C4"); the answer checker ignores case and spaces.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch11.js');
const T = [];
const same = s => [[s], [s]];

/* ───────────── Figures (inline SVG; text uses currentColor so it reads on screen and in print) ───────────── */
const BLUE = '#3b82f6', FILL = 'rgba(59,130,246,.16)';
const svgw = (vb, body, mw) => `<svg viewBox="${vb}" style="display:block;width:100%;max-width:${mw || 300}px;margin:12px auto" role="img" aria-hidden="true">${body}</svg>`;
const reg = (n, R, a0) => Array.from({ length: n }, (_, k) => [R * Math.cos(a0 + k * 2 * Math.PI / n), R * Math.sin(a0 + k * 2 * Math.PI / n)]);
// 2-D shapes centred on (0, 0) in units, with their lines of symmetry (angles in degrees).
const SH = {
  square: [[[-1, -1], [1, -1], [1, 1], [-1, 1]], [0, 90, 45, 135]],
  rect: [[[-1.5, -0.85], [1.5, -0.85], [1.5, 0.85], [-1.5, 0.85]], [0, 90]],
  eqtri: [reg(3, 1.3, -Math.PI / 2), [90, 30, 150]],
  isotri: [[[0, -1.25], [0.8, 1], [-0.8, 1]], [90]],
  kite: [[[0, -1.25], [0.75, -0.4], [0, 1.3], [-0.75, -0.4]], [90]],
  rhombus: [[[0, -1.3], [0.8, 0], [0, 1.3], [-0.8, 0]], [0, 90]],
  para: [[[-1.25, -0.7], [0.55, -0.7], [1.25, 0.7], [-0.55, 0.7]], []],
  hex: [reg(6, 1.3, 0), [0, 30, 60, 90, 120, 150]],
  pent: [reg(5, 1.3, -Math.PI / 2), [90, 18, 54, 126, 162]]
};
// lines: true = all its lines of symmetry; an array = those lines only (to ask "is this a line of symmetry?").
function shp(n, lines, mw) {
  const U = 60; let g = n === 'circle' ? `<circle cx="0" cy="0" r="${1.25 * U}" fill="${FILL}" stroke="${BLUE}" stroke-width="3"/>`
    : `<polygon points="${SH[n][0].map(p => (p[0] * U).toFixed(1) + ',' + (p[1] * U).toFixed(1)).join(' ')}" fill="${FILL}" stroke="${BLUE}" stroke-width="3" stroke-linejoin="round"/>`;
  (lines === true ? SH[n][1] : lines || []).forEach(a => {
    const r = a * Math.PI / 180, L = 1.6 * U, c = Math.cos(r) * L, s = Math.sin(r) * L;
    g += `<line x1="${(-c).toFixed(1)}" y1="${s.toFixed(1)}" x2="${c.toFixed(1)}" y2="${(-s).toFixed(1)}" stroke="#f43f5e" stroke-width="3.5" stroke-dasharray="9 6"/>`;
  });
  return svgw(`${-1.75 * U} ${-1.65 * U} ${3.5 * U} ${3.3 * U}`, g, mw || 170);
}
// Figures in a row, labelled A, B, C, D underneath.
const abcd = figs => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:flex-end">${figs.map((f, i) => `<div style="text-align:center;font-weight:900;width:116px">${f}${'ABCDEF'[i]}</div>`).join('')}</div>`;
// Big letters, drawn as plain sans-serif capitals.
const letters = s => svgw(`0 0 ${s.length * 70 + 10} 92`, [...s].map((c, i) => `<text x="${40 + i * 70}" y="78" text-anchor="middle" font-size="80" font-weight="900" fill="currentColor" font-family="Arial, Helvetica, sans-serif">${c}</text>`).join(''), Math.min(340, s.length * 70));
// A square grid: rows are strings, X = blue square, O = green square; mirror: 'v' adds a red dashed line down the middle.
function grid(rows, mw, mirror) {
  const U = 30, C = Math.max(...rows.map(r => r.length)), R = rows.length;
  let g = '';
  rows.forEach((r, y) => { for (let x = 0; x < C; x++) g += `<rect x="${3 + x * U}" y="${3 + y * U}" width="${U}" height="${U}" fill="${r[x] === 'X' ? 'rgba(59,130,246,.6)' : r[x] === 'O' ? 'rgba(34,197,94,.6)' : 'none'}" stroke="#94a3b8" stroke-width="1.2"/>`; });
  if (mirror === 'v') g += `<line x1="${3 + C / 2 * U}" y1="0" x2="${3 + C / 2 * U}" y2="${R * U + 6}" stroke="#f43f5e" stroke-width="4" stroke-dasharray="9 6"/>`;
  return svgw(`0 0 ${C * U + 6} ${R * U + 6}`, g, mw || Math.min(300, C * 34));
}
// A front or side view with column heights (max 3), drawn on a 3-high grid.
const view = hs => grid([3, 2, 1].map(l => hs.map(h => h >= l ? 'X' : '.').join('')), 110);
let FID = 0;
const tess = (kind, w, h, s, mw) => svgw(`0 0 ${w} ${h}`, S.tileSVG(kind, w, h, s, 'g4f11t' + (++FID)), mw || Math.min(320, w));
const tile1 = kind => svgw('0 0 140 120', S.tileSVG(kind, 140, 120, 84, '', true), 105);
const stack = (H, lang, mw) => S.stackSVG(H, 40, lang === 'en' ? 'front' : 'voor', `style="display:block;width:100%;max-width:${mw || 220}px;margin:12px auto"`);
const MAP = [{ at: 'A1', img: 'zebra' }, { at: 'B2', img: 'tree' }, { at: 'E2', img: 'rock' }, { at: 'C4', img: 'lion' }, { at: 'F5', img: 'elephant' }, { at: 'E4', img: 'kraal' }];
const map = o => S.mapSVG(6, 5, MAP, 48, o || {}, 'style="display:block;width:100%;max-width:330px;margin:12px auto"');
// Simple solids and flat views (for "views of objects").
const SOL = {
  cyl: '<path d="M20 24 V96 A40 12 0 0 0 100 96 V24 Z" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.5"/><ellipse cx="60" cy="24" rx="40" ry="12" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="2.5"/>',
  cone: '<path d="M20 96 A40 12 0 0 0 100 96 L60 12 Z" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 96 A40 12 0 0 1 100 96" fill="none" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="5 4"/>',
  ball: '<circle cx="60" cy="58" r="44" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.5"/><ellipse cx="60" cy="58" rx="44" ry="12" fill="none" stroke="#1e3a8a" stroke-width="1.5" stroke-dasharray="5 4"/><ellipse cx="44" cy="40" rx="10" ry="7" fill="#dbeafe" opacity=".7"/>',
  cube: '<polygon points="22,40 82,40 82,100 22,100" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><polygon points="22,40 44,18 104,18 82,40" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><polygon points="82,40 104,18 104,78 82,100" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/>',
  pyr: '<path d="M15 96 L37 76 L105 76" fill="none" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="5 4"/><line x1="37" y1="76" x2="60" y2="12" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="5 4"/><polygon points="15,96 83,96 60,12" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><polygon points="83,96 105,76 60,12" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/>',
  box: '<polygon points="8,52 92,52 92,100 8,100" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><polygon points="8,52 28,32 112,32 92,52" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><polygon points="92,52 112,32 112,80 92,100" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/>'
};
const solid = (k, mw) => svgw('0 0 120 112', SOL[k], mw || 110);
const FLAT = {
  circle: '<circle cx="50" cy="45" r="38"/>', circdot: '<circle cx="50" cy="45" r="38"/><circle cx="50" cy="45" r="4" fill="currentColor"/>',
  rect: '<rect x="18" y="8" width="64" height="74"/>', tri: '<polygon points="12,82 88,82 50,8"/>', square: '<rect x="13" y="8" width="74" height="74"/>',
  sqx: '<rect x="13" y="8" width="74" height="74"/><line x1="13" y1="8" x2="87" y2="82"/><line x1="87" y1="8" x2="13" y2="82"/>', wide: '<rect x="4" y="22" width="92" height="46"/>'
};
const flat = (k, mw) => svgw('0 0 100 90', `<g fill="${FILL}" stroke="${BLUE}" stroke-width="3" stroke-linejoin="round">${FLAT[k]}</g>`, mw || 80);
const vtbl = (head, rows) => `<table style="border-collapse:collapse;margin:12px auto;font-size:16px;text-align:center">${'<tr>' + head.map(h => `<th style="padding:4px 8px;font-weight:800">${h}</th>`).join('') + '</tr>'}${rows.map(r => '<tr>' + r.map(c => `<td style="padding:2px 6px;border:1px solid rgba(148,163,184,.3);width:96px">${c}</td>`).join('') + '</tr>').join('')}</table>`;

/* ───────────── 1101 Lines of symmetry ───────────── */
T.push({
  id: 1101, name: { en: 'Lines of symmetry', af: 'Simmetrielyne' }, full: { en: 'Lines of symmetry: recognise and draw them', af: 'Simmetrielyne: herken en teken hulle' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { aria: 'A grid with a mirror line', goalV: 'The red dashed line is a <b>mirror line</b> going down. Make the picture symmetrical.', goalH: 'The red dashed line is a <b>mirror line</b> going across. Make the picture symmetrical.', ask: 'Tap squares on the empty side of the red line to shade them. Tap again to clear one.', given: 'That half is given. Shade squares on the other side of the red line.',
      yes: (n, v) => 'Symmetrical! Each of the ' + n + ' blue squares has a green partner the same distance from the mirror line on the other side.',
      wrong: (m, x, v) => 'Not yet. ' + (m ? m + (m === 1 ? ' square is' : ' squares are') + ' still missing. ' : '') + (x ? x + (x === 1 ? ' square outlined in red does' : ' squares outlined in red do') + ' not belong. ' : '') + 'Count how far each blue square is from the red line: its partner is the same distance away on the other side.' }
      : { aria: "'n Rooster met 'n spieëllyn", goalV: "Die rooi stippellyn is 'n <b>spieëllyn</b> wat af loop. Maak die prent simmetries.", goalH: "Die rooi stippellyn is 'n <b>spieëllyn</b> wat dwars loop. Maak die prent simmetries.", ask: 'Tik op blokkies aan die leë kant van die rooi lyn om hulle in te kleur. Tik weer om een skoon te maak.', given: 'Daardie helfte is gegee. Kleur blokkies aan die ander kant van die rooi lyn in.',
        yes: (n, v) => 'Simmetries! Elkeen van die ' + n + ' blou blokkies het \'n groen maat ewe ver van die spieëllyn aan die ander kant.',
        wrong: (m, x, v) => 'Nog nie. ' + (m ? m + (m === 1 ? ' blokkie ontbreek' : ' blokkies ontbreek') + ' nog. ' : '') + (x ? x + (x === 1 ? ' blokkie met \'n rooi rand hoort' : ' blokkies met \'n rooi rand hoort') + ' nie daar nie. ' : '') + 'Tel hoe ver elke blou blokkie van die rooi lyn af is: sy maat is ewe ver aan die ander kant.' };
    const m = `<h4>🎮 ${en ? 'Mirror Maker' : 'Spieëlmaker'}</h4><p class="how">${en ? 'Finish the picture so that the red line is a line of symmetry.' : 'Voltooi die prent sodat die rooi lyn \'n simmetrielyn is.'}</p><div data-k="goal" style="font-size:19px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="clear">${en ? 'Clear' : 'Maak skoon'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const row = abcd([shp('square', true, 105), shp('rect', true, 105), shp('eqtri', true, 105), shp('para', [], 105)]);
    return en ? hero('owl', 'A shape is <strong>symmetrical</strong> when you can fold it so that the two halves fit exactly on top of each other.') +
      def('Line of symmetry', 'The fold line is a <strong>line of symmetry</strong> (a mirror line). Each half is the <strong>mirror image</strong> of the other: every point on one side is the same distance from the line as its partner on the other side.') + row +
      ex('Count the lines of symmetry', ['A: a square has <strong>4</strong> lines of symmetry: one down, one across and two along the diagonals.', 'B: a rectangle has only <strong>2</strong>. Fold it along a diagonal and the corners do not meet. C: an equilateral triangle has <strong>3</strong>.', 'D: this parallelogram has <strong>no</strong> line of symmetry. A circle has more lines than we can count: every line through its centre is a line of symmetry.']) +
      ex('Draw the other half', ['Count how many squares each shaded square is from the mirror line.', 'Shade the square the same number of squares away on the other side.' + grid(['..XX....', '.XXX....', '...X....', '..XX....'], 240, 'v'), 'Check: fold the paper along the line in your mind. Do the two halves match?']) +
      ex('Three more shapes', ['A regular hexagon has 6 equal sides. It has <strong>6</strong> lines of symmetry.' + shp('hex', true, 130), 'A kite has only <strong>1</strong> line of symmetry, from top to bottom.' + shp('kite', true, 130), 'A rhombus has 4 equal sides, like a square that has been pushed over. It has <strong>2</strong> lines of symmetry, along its diagonals.' + shp('rhombus', true, 130)]) +
      sim('g4-s1101', S.s1101, L, m) + tip('Test a line with a small mirror or by folding paper. If the two halves fit exactly, it is a line of symmetry.')
      : hero('owl', "'n Vorm is <strong>simmetries</strong> as jy dit so kan vou dat die twee helftes presies bo-op mekaar pas.") +
      def('Simmetrielyn', "Die voulyn is 'n <strong>simmetrielyn</strong> ('n spieëllyn). Elke helfte is die <strong>spieëlbeeld</strong> van die ander: elke punt aan die een kant is ewe ver van die lyn as sy maat aan die ander kant.") + row +
      ex('Tel die simmetrielyne', ["A: 'n vierkant het <strong>4</strong> simmetrielyne: een af, een dwars en twee langs die hoeklyne.", "B: 'n reghoek het net <strong>2</strong>. Vou dit langs 'n hoeklyn en die hoeke pas nie. C: 'n gelyksydige driehoek het <strong>3</strong>.", "D: hierdie parallelogram het <strong>geen</strong> simmetrielyn nie. 'n Sirkel het meer lyne as wat ons kan tel: elke lyn deur sy middelpunt is 'n simmetrielyn."]) +
      ex('Teken die ander helfte', ['Tel hoeveel blokkies elke ingekleurde blokkie van die spieëllyn af is.', 'Kleur die blokkie ewe veel blokkies ver aan die ander kant in.' + grid(['..XX....', '.XXX....', '...X....', '..XX....'], 240, 'v'), 'Kyk: vou die papier in jou gedagtes langs die lyn. Pas die twee helftes?']) +
      ex('Nog drie vorms', ['\'n Reëlmatige seshoek het 6 gelyke sye. Dit het <strong>6</strong> simmetrielyne.' + shp('hex', true, 130), '\'n Vlieër het net <strong>1</strong> simmetrielyn, van bo na onder.' + shp('kite', true, 130), '\'n Ruit het 4 gelyke sye, soos \'n vierkant wat skeefgedruk is. Dit het <strong>2</strong> simmetrielyne, langs sy hoeklyne.' + shp('rhombus', true, 130)]) +
      sim('g4-s1101', S.s1101, L, m) + tip("Toets 'n lyn met 'n klein spieël of deur papier te vou. As die twee helftes presies pas, is dit 'n simmetrielyn.");
  },
  qs: [
    { en: 'How many lines of symmetry does a square have?' + shp('square'), af: "Hoeveel simmetrielyne het 'n vierkant?" + shp('square'), a: '4', lv: 'K', h: ['Count the lines down, across and along the diagonals.', 'Tel die lyne af, dwars en langs die hoeklyne.'], s: [['1 down + 1 across + 2 diagonals = 4'], ['1 af + 1 dwars + 2 hoeklyne = 4']] },
    { en: 'How many lines of symmetry does an equilateral triangle have?' + shp('eqtri'), af: "Hoeveel simmetrielyne het 'n gelyksydige driehoek?" + shp('eqtri'), o: [['3', '1', '2', '0'], ['3', '1', '2', '0']], a: 0, lv: 'R', h: ['Each line goes from a corner to the middle of the opposite side.', 'Elke lyn gaan van \'n hoekpunt na die middel van die oorkantste sy.'], s: [['One line from each of the 3 corners: 3 lines.'], ['Een lyn van elk van die 3 hoekpunte af: 3 lyne.']] },
    { en: 'Is the red dashed line a line of symmetry of the rectangle?' + shp('rect', [Math.atan2(0.85, 1.5) * 180 / Math.PI]), af: 'Is die rooi stippellyn \'n simmetrielyn van die reghoek?' + shp('rect', [Math.atan2(0.85, 1.5) * 180 / Math.PI]), o: [['No', 'Yes'], ['Nee', 'Ja']], a: 0, lv: 'C', h: ['Fold a rectangle of paper along its diagonal. Do the corners meet?', "Vou 'n reghoek papier langs sy hoeklyn. Pas die hoeke?"], s: [['Folded along the diagonal, the two halves do not fit on top of each other.', 'So the diagonal is NOT a line of symmetry.'], ['Gevou langs die hoeklyn pas die twee helftes nie bo-op mekaar nie.', 'Die hoeklyn is dus NIE \'n simmetrielyn nie.']] },
    { en: 'Which shape has NO line of symmetry?' + abcd([shp('kite', [], 100), shp('rect', [], 100), shp('para', [], 100), shp('isotri', [], 100)]), af: 'Watter vorm het GEEN simmetrielyn nie?' + abcd([shp('kite', [], 100), shp('rect', [], 100), shp('para', [], 100), shp('isotri', [], 100)]), o: [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D']], a: 2, lv: 'R', h: ['Try to fold each shape in half in your mind.', 'Probeer elke vorm in jou gedagtes middeldeur vou.'], s: [['The kite (A) and the triangle (D) fold down the middle; the rectangle (B) folds two ways.', 'The parallelogram (C) never folds onto itself: C.'], ['Die vlieër (A) en die driehoek (D) vou in die middel af; die reghoek (B) vou op twee maniere.', 'Die parallelogram (C) vou nooit op homself nie: C.']] },
    { en: 'Which letter has a line of symmetry going ACROSS (horizontal)?' + letters('BNSZ'), af: "Watter letter het 'n simmetrielyn wat DWARS (horisontaal) loop?" + letters('BNSZ'), o: [['B', 'N', 'S', 'Z'], ['B', 'N', 'S', 'Z']], a: 0, lv: 'C', h: ['Fold each letter top to bottom in your mind.', 'Vou elke letter in jou gedagtes van bo na onder.'], s: [['The top half of B matches its bottom half.', 'N, S and Z have no line of symmetry at all.'], ['Die boonste helfte van B pas op sy onderste helfte.', 'N, S en Z het glad nie \'n simmetrielyn nie.']] },
    { en: 'The red line is a line of symmetry. How many squares must you shade on the right to finish the picture?' + grid(['..XX....', '.XXX....', '...X....', '..XX....'], 240, 'v'), af: 'Die rooi lyn is \'n simmetrielyn. Hoeveel blokkies moet jy regs inkleur om die prent klaar te maak?' + grid(['..XX....', '.XXX....', '...X....', '..XX....'], 240, 'v'), a: '8', lv: 'R', h: ['Every shaded square needs a partner on the other side.', 'Elke ingekleurde blokkie het \'n maat aan die ander kant nodig.'], s: same('2 + 3 + 1 + 2 = 8') },
    { en: 'How many lines of symmetry does a regular hexagon have?' + shp('hex'), af: "Hoeveel simmetrielyne het 'n reëlmatige seshoek?" + shp('hex'), a: '6', lv: 'C', h: ['Lines go through opposite corners AND through the middles of opposite sides.', 'Lyne gaan deur oorkantste hoekpunte EN deur die middel van oorkantste sye.'], s: [['3 lines through opposite corners', '3 lines through the middles of opposite sides', '3 + 3 = 6'], ['3 lyne deur oorkantste hoekpunte', '3 lyne deur die middel van oorkantste sye', '3 + 3 = 6']] },
    { en: 'Thandi folds a paper square so that the two halves fit exactly on top of each other. In how many different ways can she fold it?' + shp('square'), af: "Thandi vou 'n vierkantige stuk papier sodat die twee helftes presies bo-op mekaar pas. Op hoeveel verskillende maniere kan sy dit vou?" + shp('square'), a: '4', lv: 'P', h: ['Each fold line is a line of symmetry.', "Elke voulyn is 'n simmetrielyn."], s: [['A square has 4 lines of symmetry, so 4 ways.'], ["'n Vierkant het 4 simmetrielyne, dus 4 maniere."]] }
  ],
  wb: {
    en: [{ t: 'Trace each shape and draw ALL its lines of symmetry. Write how many lines each shape has.' + abcd([shp('square', [], 100), shp('rect', [], 100), shp('eqtri', [], 100), shp('kite', [], 100)]), p: ['A', 'B', 'C', 'D'], m: [1, 1, 1, 1] },
      { t: 'Copy the grid. The red line is a line of symmetry. Shade squares to finish the picture.' + grid(['...X....', '..XX....', '.XXX....', '...X....', '..XX....'], 240, 'v'), p: ['Finish the picture.'], m: [3] },
      { t: 'Look at the letters.' + letters('AFHJT'), p: ['Which letters have at least one line of symmetry?'], m: [3] },
      { t: 'A is a regular hexagon and B is a rhombus.' + abcd([shp('hex', [], 100), shp('rhombus', [], 100)]), p: ['How many lines of symmetry does the hexagon have?', 'How many lines of symmetry does the rhombus have?'], m: [1, 1] }],
    af: [{ t: 'Trek elke vorm na en teken AL sy simmetrielyne. Skryf hoeveel lyne elke vorm het.' + abcd([shp('square', [], 100), shp('rect', [], 100), shp('eqtri', [], 100), shp('kite', [], 100)]), p: ['A', 'B', 'C', 'D'], m: [1, 1, 1, 1] },
      { t: 'Teken die rooster oor. Die rooi lyn is \'n simmetrielyn. Kleur blokkies in om die prent klaar te maak.' + grid(['...X....', '..XX....', '.XXX....', '...X....', '..XX....'], 240, 'v'), p: ['Maak die prent klaar.'], m: [3] },
      { t: 'Kyk na die letters.' + letters('AFHJT'), p: ['Watter letters het minstens een simmetrielyn?'], m: [3] },
      { t: "A is 'n reëlmatige seshoek en B is 'n ruit." + abcd([shp('hex', [], 100), shp('rhombus', [], 100)]), p: ['Hoeveel simmetrielyne het die seshoek?', 'Hoeveel simmetrielyne het die ruit?'], m: [1, 1] }],
    ans: [['4', 'square', 'vierkant'], ['2', 'rectangle', 'reghoek'], ['3', 'equilateral triangle', 'gelyksydige driehoek'], ['1', 'kite', 'vlieër'],
      ['—', 'the right half mirrors the left: 1, 2, 3, 1, 2 squares in the rows', 'die regterhelfte is die spieëlbeeld van die linkerhelfte: 1, 2, 3, 1, 2 blokkies in die rye'],
      ['A; H; T', 'F and J have no line of symmetry; H has two', 'F en J het geen simmetrielyn nie; H het twee'],
      ['6', '', ''], ['2', 'along its two diagonals', 'langs sy twee hoeklyne']]
  }
});

/* ───────────── 1102 Tessellations ───────────── */
T.push({
  id: 1102, name: { en: 'Tessellations', af: 'Teëlpatrone' }, full: { en: 'Tessellations: tiling a surface with no gaps', af: "Teëlpatrone: 'n oppervlak sonder gapings bedek" },
  body: lang => {
    const en = lang === 'en';
    const names = en ? { square: 'square', brick: 'rectangle', tri: 'equilateral triangle', hex: 'regular hexagon', para: 'parallelogram', circle: 'circle', oct: 'regular octagon', pent: 'regular pentagon' }
      : { square: 'vierkant', brick: 'reghoek', tri: 'gelyksydige driehoek', hex: 'reëlmatige seshoek', para: 'parallelogram', circle: 'sirkel', oct: 'reëlmatige agthoek', pent: 'reëlmatige vyfhoek' };
    const L = en ? { tile: S.tileSVG, names: names, ask: n => 'Shape: <b>' + n + '</b>. Will it tile the floor with no gaps?', predict: 'Predict first: tap Yes or No.', right: 'You predicted correctly!', notRight: 'Not quite.',
      why: { square: 'Squares tessellate: 4 square corners meet at every point and fill it.', brick: 'Rectangles tessellate: they fit edge to edge in rows, like bricks in a wall.', tri: 'Equilateral triangles tessellate: 6 corners meet at every point, pointing up and down.', hex: 'Regular hexagons tessellate: 3 corners meet at every point, like the cells of a wasp nest.', para: 'Parallelograms tessellate: the slanted sides fit into each other in every row.', circle: 'Circles do not tessellate: their round edges always leave red gaps between them.', oct: 'Regular octagons do not tessellate: they leave small square red gaps between them.', pent: 'Regular pentagons do not tessellate: their corners cannot fill a point, so red gaps are left.' } }
      : { tile: S.tileSVG, names: names, ask: n => 'Vorm: <b>' + n + '</b>. Sal dit die vloer sonder gapings teël?', predict: 'Voorspel eers: tik Ja of Nee.', right: 'Jy het reg voorspel!', notRight: 'Nie heeltemal nie.',
        why: { square: 'Vierkante vorm \'n teëlpatroon: 4 vierkantige hoeke kom by elke punt bymekaar en vul dit.', brick: 'Reghoeke vorm \'n teëlpatroon: hulle pas sy aan sy in rye, soos bakstene in \'n muur.', tri: 'Gelyksydige driehoeke vorm \'n teëlpatroon: 6 hoeke kom by elke punt bymekaar, op en af.', hex: 'Reëlmatige seshoeke vorm \'n teëlpatroon: 3 hoeke kom by elke punt bymekaar, soos die selle van \'n perdebynes.', para: 'Parallelogramme vorm \'n teëlpatroon: die skuins sye pas in mekaar in elke ry.', circle: 'Sirkels vorm nie \'n teëlpatroon nie: hulle ronde rande laat altyd rooi gapings tussen hulle.', oct: 'Reëlmatige agthoeke vorm nie \'n teëlpatroon nie: hulle laat klein vierkantige rooi gapings tussen hulle.', pent: 'Reëlmatige vyfhoeke vorm nie \'n teëlpatroon nie: hulle hoeke kan nie \'n punt vul nie, so rooi gapings bly oor.' } };
    const m = `<h4>🎮 ${en ? 'Tile or Gap?' : 'Teël of Gaping?'}</h4><p class="how">${en ? 'Look at the shape. Predict whether it will cover a floor with no gaps, then see the floor tiled.' : 'Kyk na die vorm. Voorspel of dit \'n vloer sonder gapings sal bedek, en sien dan die geteëlde vloer.'}</p><div data-k="goal" style="font-size:19px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div class="g4-row"><button class="g4-btn" data-k="yes">${en ? 'Yes' : 'Ja'}</button><button class="g4-btn" data-k="no">${en ? 'No' : 'Nee'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const three = `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${tess('square', 200, 140, 46, 150)}${tess('tri', 200, 140, 52, 150)}${tess('hex', 200, 140, 50, 150)}</div>`;
    return en ? hero('wasp-nest', 'Paper wasps build their nests from six-sided cells that fit together with <strong>no gaps</strong>.') +
      def('Tessellation', 'A <strong>tessellation</strong> is a pattern of shapes that covers a surface with <strong>no gaps and no overlaps</strong>, like the tiles on a floor. We say the shape <strong>tessellates</strong>.') + three +
      ex('Does it tessellate?', ['Squares: 4 corners meet at each point and fill it. ✓', 'Equilateral triangles: 6 corners meet at each point. ✓ Regular hexagons: 3 meet at each point. ✓', 'Circles always leave gaps (red) between them. ✗ Regular pentagons and octagons also leave gaps.' + tess('circle', 260, 130, 52, 220)]) +
      ex('Make your own tessellation', ['Choose a shape that tessellates, such as a rectangle.', 'Trace it again and again, edge against edge, with no gaps and no overlaps.', 'Colour the tiles to make a pattern. Bricks in a wall are a tessellation of rectangles.' + tess('brick', 260, 130, 60, 220)]) +
      sim('g4-s1102', S.s1102, L, m) + tip('Look at a point where corners meet. If the corners fill the space all the way round, the shape tessellates.')
      : hero('wasp-nest', 'Papierperdebye bou hulle neste van seskantige selle wat <strong>sonder gapings</strong> inmekaar pas.') +
      def('Teëlpatroon', "'n <strong>Teëlpatroon</strong> (teselasie) is 'n patroon van vorms wat 'n oppervlak <strong>sonder gapings en sonder oorvleueling</strong> bedek, soos die teëls op 'n vloer. Ons sê die vorm <strong>teël</strong>.") + three +
      ex('Teël dit?', ['Vierkante: 4 hoeke kom by elke punt bymekaar en vul dit. ✓', 'Gelyksydige driehoeke: 6 hoeke kom by elke punt bymekaar. ✓ Reëlmatige seshoeke: 3 kom by elke punt bymekaar. ✓', 'Sirkels laat altyd gapings (rooi) tussen hulle. ✗ Reëlmatige vyfhoeke en agthoeke laat ook gapings.' + tess('circle', 260, 130, 52, 220)]) +
      ex('Maak jou eie teëlpatroon', ["Kies 'n vorm wat teël, soos 'n reghoek.", 'Trek dit oor en oor, sy teen sy, sonder gapings en sonder oorvleueling.', "Kleur die teëls in om 'n patroon te maak. Bakstene in 'n muur is 'n teëlpatroon van reghoeke." + tess('brick', 260, 130, 60, 220)]) +
      sim('g4-s1102', S.s1102, L, m) + tip("Kyk na 'n punt waar hoeke bymekaarkom. As die hoeke die ruimte heeltemal rondom vul, teël die vorm.");
  },
  qs: [
    { en: 'Do squares tessellate (cover a surface with no gaps)?' + tess('square', 280, 150, 50), af: 'Teël vierkante (bedek hulle \'n oppervlak sonder gapings)?' + tess('square', 280, 150, 50), o: [['Yes', 'No'], ['Ja', 'Nee']], a: 0, lv: 'K', h: ['Look for gaps between the tiles.', 'Soek gapings tussen die teëls.'], s: [['The squares fit edge to edge with no gaps: yes.'], ['Die vierkante pas sy aan sy sonder gapings: ja.']] },
    { en: 'Do circles tessellate?' + tess('circle', 280, 150, 50), af: 'Teël sirkels?' + tess('circle', 280, 150, 50), o: [['No', 'Yes'], ['Nee', 'Ja']], a: 0, lv: 'K', h: ['What are the red parts?', 'Wat is die rooi dele?'], s: [['The red parts are gaps, so circles do not tessellate.'], ['Die rooi dele is gapings, dus teël sirkels nie.']] },
    { en: 'Which shape does NOT tessellate?' + abcd([tile1('square'), tile1('tri'), tile1('hex'), tile1('pent')]), af: 'Watter vorm teël NIE?' + abcd([tile1('square'), tile1('tri'), tile1('hex'), tile1('pent')]), o: [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D']], a: 3, lv: 'R', h: ['Squares, equilateral triangles and regular hexagons all tessellate.', 'Vierkante, gelyksydige driehoeke en reëlmatige seshoeke teël almal.'], s: [['A regular pentagon (D) leaves gaps: D.'], ["'n Reëlmatige vyfhoek (D) laat gapings: D."]] },
    { en: 'How many hexagons meet at each corner point in this tessellation?' + tess('hex', 280, 160, 60), af: 'Hoeveel seshoeke kom by elke hoekpunt in hierdie teëlpatroon bymekaar?' + tess('hex', 280, 160, 60), a: '3', lv: 'R', h: ['Choose one point where corners meet and count the tiles around it.', 'Kies een punt waar hoeke bymekaarkom en tel die teëls rondom dit.'], s: [['3 hexagons meet at every point.'], ['3 seshoeke kom by elke punt bymekaar.']] },
    { en: 'How many squares meet at each corner point in this tessellation?' + tess('square', 280, 150, 50), af: 'Hoeveel vierkante kom by elke hoekpunt in hierdie teëlpatroon bymekaar?' + tess('square', 280, 150, 50), a: '4', lv: 'R', h: ['Count the tiles around one corner point.', 'Tel die teëls rondom een hoekpunt.'], s: [['4 squares meet at every point.'], ['4 vierkante kom by elke punt bymekaar.']] },
    { en: 'How many triangles meet at each corner point in this tessellation?' + tess('tri', 280, 160, 70), af: 'Hoeveel driehoeke kom by elke hoekpunt in hierdie teëlpatroon bymekaar?' + tess('tri', 280, 160, 70), a: '6', lv: 'C', h: ['Count the triangles pointing up and the triangles pointing down around one point.', 'Tel die driehoeke wat op wys en die driehoeke wat af wys rondom een punt.'], s: [['3 up + 3 down = 6'], ['3 op + 3 af = 6']] },
    { en: 'A floor is tiled with square tiles: 6 tiles along and 4 tiles across. How many tiles are on the floor?' + grid(['......', '......', '......', '......'], 220), af: "'n Vloer is met vierkantige teëls geteël: 6 teëls lank en 4 teëls breed. Hoeveel teëls is op die vloer?" + grid(['......', '......', '......', '......'], 220), a: '24', lv: 'R', h: ['4 rows of 6 tiles.', '4 rye van 6 teëls.'], s: same('4 × 6 = 24') },
    { en: 'Regular octagons leave gaps when you tile with them. What shape are the gaps?' + tess('oct', 280, 160, 64), af: 'Reëlmatige agthoeke laat gapings as jy daarmee teël. Watter vorm het die gapings?' + tess('oct', 280, 160, 64), o: [['square', 'triangle', 'circle', 'hexagon'], ['vierkant', 'driehoek', 'sirkel', 'seshoek']], a: 0, lv: 'P', h: ['Look at the red shapes between four octagons.', 'Kyk na die rooi vorms tussen vier agthoeke.'], s: [['Each gap has 4 equal sides and 4 square corners: a square.', 'Octagons and small squares together DO tessellate.'], ['Elke gaping het 4 gelyke sye en 4 regte hoeke: \'n vierkant.', 'Agthoeke en klein vierkante saam teël WEL.']] }
  ],
  wb: {
    en: [{ t: 'Does the shape tessellate? Write ✓ (yes) or ✗ (no).' + abcd([tile1('brick'), tile1('circle'), tile1('hex'), tile1('pent')]), p: ['A rectangle', 'B circle', 'C regular hexagon', 'D regular pentagon'], m: [1, 1, 1, 1] },
      { t: 'Draw a tessellation of at least 10 triangles on grid paper. Colour it in two colours.', p: ['Draw the tessellation.'], m: [3] },
      { t: 'A bathroom wall is tiled with square tiles: 8 tiles wide and 5 tiles high.', p: ['How many tiles are on the wall?', 'Half of the tiles are blue. How many tiles are blue?'], m: [2, 1] },
      { t: 'Look at the tessellation.' + tess('hex', 260, 150, 56), p: ['How many hexagons meet at each corner point?'], m: [1] }],
    af: [{ t: 'Teël die vorm? Skryf ✓ (ja) of ✗ (nee).' + abcd([tile1('brick'), tile1('circle'), tile1('hex'), tile1('pent')]), p: ['A reghoek', 'B sirkel', 'C reëlmatige seshoek', 'D reëlmatige vyfhoek'], m: [1, 1, 1, 1] },
      { t: "Teken 'n teëlpatroon van minstens 10 driehoeke op roosterpapier. Kleur dit in twee kleure in.", p: ['Teken die teëlpatroon.'], m: [3] },
      { t: "'n Badkamermuur is met vierkantige teëls geteël: 8 teëls breed en 5 teëls hoog.", p: ['Hoeveel teëls is op die muur?', 'Die helfte van die teëls is blou. Hoeveel teëls is blou?'], m: [2, 1] },
      { t: 'Kyk na die teëlpatroon.' + tess('hex', 260, 150, 56), p: ['Hoeveel seshoeke kom by elke hoekpunt bymekaar?'], m: [1] }],
    ans: [['✓', 'rectangles fit in rows', 'reghoeke pas in rye'], ['✗', 'circles leave gaps', 'sirkels laat gapings'], ['✓', '3 meet at each point', '3 kom by elke punt bymekaar'], ['✗', 'pentagons leave gaps', 'vyfhoeke laat gapings'],
      ['—', 'triangles edge to edge, pointing up and down, no gaps', 'driehoeke sy aan sy, op en af, sonder gapings'],
      ['40', '5 × 8', '5 × 8'], ['20', '40 ÷ 2', '40 ÷ 2'], ['3', '', '']]
  }
});

/* ───────────── 1103 Views of 3-D objects ───────────── */
T.push({
  id: 1103, name: { en: 'Views of objects', af: 'Aansigte van voorwerpe' }, full: { en: 'Views of 3-D objects: front, side and top', af: '3D-voorwerpe: voor-, sy- en bo-aansig' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { stack: S.stackSVG, frontW: 'front', backW: 'back', groundW: 'ground',
      title: { front: 'Front view', top: 'Top view', side: 'Side view (from the right)' }, look: { front: 'Look from the front ▲', top: 'Look down from above', side: 'Look from the right side ◀' },
      goal: { front: 'Shade squares to draw the <b>front view</b>.', top: 'Shade squares to draw the <b>top view</b>.', side: 'Shade squares to draw the <b>side view</b> from the right.' },
      ask: 'Tap squares on the grid to shade them, then tap Check.',
      yes: { front: 'Correct! From the front you see the tallest stack in each column.', top: 'Correct! From the top you see one square for every place with a cube, however tall the stack is.', side: 'Correct! From the right, the front row is on the left of the view and you see the tallest stack in each row.' },
      wrong: (m, x) => 'Not yet. ' + (m ? m + (m === 1 ? ' square is' : ' squares are') + ' missing. ' : '') + (x ? x + (x === 1 ? ' square outlined in red does' : ' squares outlined in red do') + ' not belong. ' : ''),
      hint: { front: 'From the front, each column is as tall as its tallest stack, standing on the ground (bottom row).', top: 'From the top, height does not matter: shade a square for every place that has a cube. The front row is at the bottom of the grid.', side: 'From the right, the front row is on the left of the grid. Each row is as tall as its tallest stack.' } }
      : { stack: S.stackSVG, frontW: 'voor', backW: 'agter', groundW: 'grond',
        title: { front: 'Vooraansig', top: 'Bo-aansig', side: 'Syaansig (van regs)' }, look: { front: 'Kyk van voor ▲', top: 'Kyk van bo af', side: 'Kyk van die regterkant ◀' },
        goal: { front: 'Kleur blokkies in om die <b>vooraansig</b> te teken.', top: 'Kleur blokkies in om die <b>bo-aansig</b> te teken.', side: 'Kleur blokkies in om die <b>syaansig</b> van regs te teken.' },
        ask: 'Tik op blokkies op die rooster om hulle in te kleur, en tik dan Toets.',
        yes: { front: 'Reg! Van voor sien jy die hoogste stapel in elke kolom.', top: 'Reg! Van bo sien jy een blokkie vir elke plek met \'n blok, maak nie saak hoe hoog die stapel is nie.', side: 'Reg! Van regs is die voorste ry aan die linkerkant van die aansig en jy sien die hoogste stapel in elke ry.' },
        wrong: (m, x) => 'Nog nie. ' + (m ? m + (m === 1 ? ' blokkie ontbreek. ' : ' blokkies ontbreek. ') : '') + (x ? x + (x === 1 ? ' blokkie met \'n rooi rand hoort' : ' blokkies met \'n rooi rand hoort') + ' nie daar nie. ' : ''),
        hint: { front: 'Van voor is elke kolom so hoog soos sy hoogste stapel, en dit staan op die grond (onderste ry).', top: 'Van bo maak die hoogte nie saak nie: kleur \'n blokkie in vir elke plek wat \'n blok het. Die voorste ry is onder in die rooster.', side: 'Van regs is die voorste ry aan die linkerkant van die rooster. Elke ry is so hoog soos sy hoogste stapel.' } };
    const m = `<h4>🎮 ${en ? 'View Builder' : 'Aansigbouer'}</h4><p class="how">${en ? 'Look at the cube building, then draw the view it asks for on the grid.' : 'Kyk na die blokgebou en teken dan die aansig wat gevra word op die rooster.'}</p><div data-k="goal" style="font-size:19px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="clear">${en ? 'Clear' : 'Maak skoon'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const tb = en ? vtbl(['Object', 'Top view', 'Front view'], [[solid('cyl', 80) + 'tin (cylinder)', flat('circle'), flat('rect')], [solid('cone', 80) + 'cone', flat('circdot'), flat('tri')], [solid('ball', 80) + 'ball (sphere)', flat('circle'), flat('circle')], [solid('box', 80) + 'box', flat('wide'), flat('wide')], [solid('pyr', 80) + 'square pyramid', flat('sqx'), flat('tri')]])
      : vtbl(['Voorwerp', 'Bo-aansig', 'Vooraansig'], [[solid('cyl', 80) + 'blik (silinder)', flat('circle'), flat('rect')], [solid('cone', 80) + 'keël', flat('circdot'), flat('tri')], [solid('ball', 80) + 'bal (sfeer)', flat('circle'), flat('circle')], [solid('box', 80) + 'doos', flat('wide'), flat('wide')], [solid('pyr', 80) + 'vierkantige piramide', flat('sqx'), flat('tri')]]);
    const H = [[3, 2, 1], [2, 1, 0]];
    const views = `<div style="display:flex;gap:16px;flex-wrap:wrap;justify-content:center;align-items:flex-end;text-align:center;font-weight:800">${stack(H, lang, 200)}<div>${view([3, 2, 1])}${en ? 'front view' : 'vooraansig'}</div><div>${grid(['XXX', 'XX.'], 110)}${en ? 'top view' : 'bo-aansig'}</div></div>`;
    return en ? hero('oil-drum', 'An object looks different from the <strong>front</strong>, from the <strong>side</strong> and from the <strong>top</strong>. Each of these is a <strong>view</strong>.') +
      def('Views', 'The <strong>front view</strong> is what you see when you look straight at the front. The <strong>side view</strong> is what you see from the side. The <strong>top view</strong> is what a bird sees from above. A view is a flat (2-D) drawing.') + tb +
      ex('Views of a cube building', ['Front view: look at each column from the front. Draw one square for every cube in the tallest stack of that column. So a building needs at least one cube for every square of its front view.', 'Top view: look down from above. Draw one square for every place that has a cube, however tall the stack is. The front row is at the bottom.', 'Side view: look from the right side. The front row is on the left; draw the tallest stack in each row.' + views]) +
      sim('g4-s1103', S.s1103, L, m) + tip('Build the object with blocks or boxes and walk around it. Crouch down to see the front view, and stand on a chair to see the top view.')
      : hero('oil-drum', "'n Voorwerp lyk anders van <strong>voor</strong>, van die <strong>kant</strong> en van <strong>bo</strong>. Elkeen hiervan is 'n <strong>aansig</strong>.") +
      def('Aansigte', "Die <strong>vooraansig</strong> is wat jy sien as jy reguit na die voorkant kyk. Die <strong>syaansig</strong> is wat jy van die kant af sien. Die <strong>bo-aansig</strong> is wat 'n voël van bo af sien. 'n Aansig is 'n plat (2D) tekening.") + tb +
      ex("Aansigte van 'n blokgebou", ['Vooraansig: kyk van voor na elke kolom. Teken een blokkie vir elke blok in die hoogste stapel van daardie kolom. So &#39;n gebou het minstens een blok nodig vir elke blokkie van sy vooraansig.', "Bo-aansig: kyk van bo af. Teken een blokkie vir elke plek wat 'n blok het, maak nie saak hoe hoog die stapel is nie. Die voorste ry is onder.", 'Syaansig: kyk van die regterkant af. Die voorste ry is links; teken die hoogste stapel in elke ry.' + views]) +
      sim('g4-s1103', S.s1103, L, m) + tip("Bou die voorwerp met blokke of dosies en loop om dit. Buk af om die vooraansig te sien, en staan op 'n stoel om die bo-aansig te sien.");
  },
  qs: [
    { en: 'What do you see when you look at this tin from the TOP?' + solid('cyl'), af: 'Wat sien jy as jy van BO na hierdie blik kyk?' + solid('cyl'), o: [['a circle', 'a rectangle', 'a triangle', 'a square'], ["'n sirkel", "'n reghoek", "'n driehoek", "'n vierkant"]], a: 0, lv: 'K', h: ['Think of looking down into the tin.', 'Dink daaraan om van bo in die blik af te kyk.'], s: [['From the top, the round lid shows: a circle.'], ["Van bo sien jy die ronde deksel: 'n sirkel."]] },
    { en: 'What do you see when you look at this cone from the FRONT?' + solid('cone'), af: 'Wat sien jy as jy van VOOR na hierdie keël kyk?' + solid('cone'), o: [['a circle', 'a triangle', 'a rectangle', 'a square'], ["'n sirkel", "'n driehoek", "'n reghoek", "'n vierkant"]], a: 1, lv: 'K', h: ['From the side the cone comes to a point at the top.', 'Van die kant af kom die keël bo by \'n punt uit.'], s: [['From the front: a flat base and two sides meeting at the tip: a triangle.'], ["Van voor: 'n plat basis en twee sye wat by die punt bymekaarkom: 'n driehoek."]] },
    { en: 'How many cubes are in this building? (No cubes are hidden behind others.)', af: 'Hoeveel blokke is in hierdie gebou? (Geen blokke is agter ander versteek nie.)', a: '6', lv: 'R', h: ['Count the cubes stack by stack.', 'Tel die blokke stapel vir stapel.'], s: [['Back row: 2 + 1 + 1 = 4', 'Front row: 1 + 1 = 2', '4 + 2 = 6'], ['Agterste ry: 2 + 1 + 1 = 4', 'Voorste ry: 1 + 1 = 2', '4 + 2 = 6']] },
    { en: 'Which drawing is the FRONT view of this building?', af: 'Watter tekening is die VOORAANSIG van hierdie gebou?', o: [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D']], a: 1, lv: 'C', h: ['From the front, each column is as tall as its tallest stack.', 'Van voor is elke kolom so hoog soos sy hoogste stapel.'], s: [['Tallest stacks from left to right: 3, 1, 2.', 'That is drawing B.'], ['Hoogste stapels van links na regs: 3, 1, 2.', 'Dit is tekening B.']] },
    { en: 'Which drawing is the TOP view of this building? (The front is at the bottom of each drawing.)', af: 'Watter tekening is die BO-AANSIG van hierdie gebou? (Die voorkant is onder in elke tekening.)', o: [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D']], a: 2, lv: 'C', h: ['From the top, every place that has a cube shows as one square.', 'Van bo wys elke plek met \'n blok as een blokkie.'], s: [['Back row: 3 places with cubes. Front row: only the left place.', 'That is drawing C.'], ['Agterste ry: 3 plekke met blokke. Voorste ry: net die linkerplek.', 'Dit is tekening C.']] },
    { en: 'Which object looks like a circle from the front, from the side AND from the top?' + abcd([solid('cyl', 90), solid('cone', 90), solid('ball', 90), solid('cube', 90)]), af: 'Watter voorwerp lyk soos \'n sirkel van voor, van die kant EN van bo?' + abcd([solid('cyl', 90), solid('cone', 90), solid('ball', 90), solid('cube', 90)]), o: [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D']], a: 2, lv: 'R', h: ['Which object is round from every direction?', 'Watter voorwerp is van elke kant af rond?'], s: [['A ball (sphere) is round from every direction: C.'], ["'n Bal (sfeer) is van elke kant af rond: C."]] },
    { en: 'What is the TOP view of this square pyramid?' + solid('pyr') + abcd([flat('sqx', 90), flat('tri', 90), flat('circdot', 90), flat('rect', 90)]), af: 'Wat is die BO-AANSIG van hierdie vierkantige piramide?' + solid('pyr') + abcd([flat('sqx', 90), flat('tri', 90), flat('circdot', 90), flat('rect', 90)]), o: [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D']], a: 0, lv: 'C', h: ['The base is a square, and the top point is in the middle.', 'Die basis is \'n vierkant, en die punt is in die middel.'], s: [['From above: the square base with 4 edges running to the point in the middle: A.'], ['Van bo: die vierkantige basis met 4 rande wat na die punt in die middel loop: A.']] },
    { en: 'This is the FRONT view of a cube building. What is the SMALLEST number of cubes the building can have?' + view([3, 1, 2]), af: "Dit is die VOORAANSIG van 'n blokgebou. Wat is die KLEINSTE aantal blokke wat die gebou kan hê?" + view([3, 1, 2]), a: '6', lv: 'P', h: ['Cubes could hide behind the front ones, but the smallest building has just one stack per column.', 'Blokke kan agter die voorstes wegkruip, maar die kleinste gebou het net een stapel per kolom.'], s: [['One stack per column: 3 + 1 + 2 = 6'], ['Een stapel per kolom: 3 + 1 + 2 = 6']] }
  ],
  wb: {
    en: [{ t: 'Sketch the views of the tin.' + solid('cyl'), p: ['Top view', 'Front view'], m: [1, 1] },
      { t: 'Sketch the views of the cone.' + solid('cone'), p: ['Top view', 'Front view'], m: [1, 1] },
      { t: 'Look at the cube building. No cubes are hidden.', p: ['How many cubes are in the building?', 'Draw the front view on grid paper.', 'Draw the top view on grid paper (front at the bottom).', 'Draw the side view from the right (front on the left).'], m: [1, 2, 2, 2] }],
    af: [{ t: 'Skets die aansigte van die blik.' + solid('cyl'), p: ['Bo-aansig', 'Vooraansig'], m: [1, 1] },
      { t: 'Skets die aansigte van die keël.' + solid('cone'), p: ['Bo-aansig', 'Vooraansig'], m: [1, 1] },
      { t: 'Kyk na die blokgebou. Geen blokke is versteek nie.', p: ['Hoeveel blokke is in die gebou?', 'Teken die vooraansig op roosterpapier.', 'Teken die bo-aansig op roosterpapier (voorkant onder).', 'Teken die syaansig van regs (voorkant links).'], m: [1, 2, 2, 2] }],
    ans: [['—', 'a circle', "'n sirkel"], ['—', 'a rectangle', "'n reghoek"], ['—', 'a circle with a dot (the tip) in the middle', "'n sirkel met 'n kolletjie (die punt) in die middel"], ['—', 'a triangle', "'n driehoek"],
      ['9', '2 + 3 + 1 + 1 + 2', '2 + 3 + 1 + 1 + 2'], ['—', 'columns 2, 3 and 1 squares high', 'kolomme 2, 3 en 1 blokkie hoog'], ['—', 'back row 3 squares, front row the left 2 squares', 'agterste ry 3 blokkies, voorste ry die linker 2 blokkies'], ['—', 'front row 2 high on the left, back row 3 high on the right', 'voorste ry 2 hoog links, agterste ry 3 hoog regs']]
  }
});
// Figures that depend on the language (the building's "front" label) are added here.
(function () {
  const t = T[2], H3 = [[2, 1, 1], [1, 1, 0]], H4 = [[3, 1, 2], [1, 1, 0]], H5 = [[2, 2, 1], [1, 0, 0]], HW = [[2, 3, 1], [1, 2, 0]];
  const o4 = abcd([view([1, 1, 0]), view([3, 1, 2]), view([2, 1, 3]), view([3, 2, 2])]);
  const o5 = abcd([grid(['X..', 'XXX'], 100), grid(['XXX', 'XXX'], 100), grid(['XXX', 'X..'], 100), grid(['XXX', '..X'], 100)]);
  const add = (q, H, extra) => { q.en += stack(H, 'en') + (extra || ''); q.af += stack(H, 'af') + (extra || ''); };
  add(t.qs[2], H3); add(t.qs[3], H4, o4); add(t.qs[4], H5, o5);
  t.wb.en[2].t += stack(HW, 'en'); t.wb.af[2].t += stack(HW, 'af');
})();

/* ───────────── 1104 Position on a grid ───────────── */
T.push({
  id: 1104, name: { en: 'Position on a grid', af: "Posisie op 'n rooster" }, full: { en: 'Position on a grid or map: find, follow and describe moves', af: "Posisie op 'n rooster of kaart: vind, volg en beskryf skuiwe" },
  body: lang => {
    const en = lang === 'en';
    const names = en ? { lion: 'lion', tree: 'tree', zebra: 'zebra', kraal: 'kraal', elephant: 'elephant', rock: 'rock', giraffe: 'giraffe', hippo: 'hippo' }
      : { lion: 'leeu', tree: 'boom', zebra: 'sebra', kraal: 'kraal', elephant: 'olifant', rock: 'rots', giraffe: 'kameelperd', hippo: 'seekoei' };
    const L = en ? { map: S.mapSVG, aria: 'A grid map', names: names, find: a => 'Tap square <b>' + a + '</b>.',
      moves: (n, dx, dy) => 'Start at the <b>' + n + '</b>. Move ' + [dx ? Math.abs(dx) + (Math.abs(dx) === 1 ? ' square ' : ' squares ') + (dx > 0 ? 'right' : 'left') : '', dy ? Math.abs(dy) + (Math.abs(dy) === 1 ? ' square ' : ' squares ') + (dy > 0 ? 'up' : 'down') : ''].filter(Boolean).join(' and then ') + '. Tap the square where you land.',
      walk: (a, b) => 'Move the orange ring from the <b>' + a + '</b> to the <b>' + b + '</b>.', askTap: 'Tap a square on the grid.', askWalk: 'Use the arrows to move the ring, then tap Check.',
      yesTap: a => 'Correct! Square ' + a + ' is in column ' + a[0] + ' and row ' + a.slice(1) + '.', noTap: (a, g) => 'You tapped ' + a + ' (red). The answer is ' + g + ' (yellow). Find the column letter along the bottom first, then the row number up the side.',
      at: a => 'The ring is in ' + a + '.', noWalk: (a, g) => 'The ring is in ' + a + ', but you need to get to ' + g + '. Keep moving.',
      yesWalk: (f, g, dx, dy) => 'You made it! From ' + f + ' to ' + g + ' is ' + [dx ? Math.abs(dx) + (Math.abs(dx) === 1 ? ' square ' : ' squares ') + (dx > 0 ? 'right' : 'left') : '', dy ? Math.abs(dy) + (Math.abs(dy) === 1 ? ' square ' : ' squares ') + (dy > 0 ? 'up' : 'down') : ''].filter(Boolean).join(' and ') + '.' }
      : { map: S.mapSVG, aria: "'n Roosterkaart", names: names, find: a => 'Tik op blokkie <b>' + a + '</b>.',
        moves: (n, dx, dy) => 'Begin by die <b>' + n + '</b>. Skuif ' + [dx ? Math.abs(dx) + (Math.abs(dx) === 1 ? ' blokkie ' : ' blokkies ') + (dx > 0 ? 'regs' : 'links') : '', dy ? Math.abs(dy) + (Math.abs(dy) === 1 ? ' blokkie ' : ' blokkies ') + (dy > 0 ? 'op' : 'af') : ''].filter(Boolean).join(' en dan ') + '. Tik op die blokkie waar jy uitkom.',
        walk: (a, b) => 'Skuif die oranje ring van die <b>' + a + '</b> na die <b>' + b + '</b>.', askTap: "Tik op 'n blokkie op die rooster.", askWalk: 'Gebruik die pyle om die ring te skuif, en tik dan Toets.',
        yesTap: a => 'Reg! Blokkie ' + a + ' is in kolom ' + a[0] + ' en ry ' + a.slice(1) + '.', noTap: (a, g) => 'Jy het op ' + a + ' getik (rooi). Die antwoord is ' + g + ' (geel). Vind eers die kolomletter onderaan en dan die rygetal langs die kant.',
        at: a => 'Die ring is in ' + a + '.', noWalk: (a, g) => 'Die ring is in ' + a + ', maar jy moet by ' + g + ' uitkom. Skuif verder.',
        yesWalk: (f, g, dx, dy) => 'Jy is daar! Van ' + f + ' na ' + g + ' is ' + [dx ? Math.abs(dx) + (Math.abs(dx) === 1 ? ' blokkie ' : ' blokkies ') + (dx > 0 ? 'regs' : 'links') : '', dy ? Math.abs(dy) + (Math.abs(dy) === 1 ? ' blokkie ' : ' blokkies ') + (dy > 0 ? 'op' : 'af') : ''].filter(Boolean).join(' en ') + '.' };
    const m = `<h4>🎮 ${en ? 'Grid Explorer' : 'Roosterverkenner'}</h4><p class="how">${en ? 'Find squares, follow moves and walk the ring across the map.' : 'Vind blokkies, volg skuiwe en stap die ring oor die kaart.'}</p><div data-k="goal" style="font-size:19px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div class="g4-row" data-k="pad"><button class="g4-btn ghost" data-k="L" aria-label="${en ? 'left' : 'links'}">◀</button><button class="g4-btn ghost" data-k="U" aria-label="${en ? 'up' : 'op'}">▲</button><button class="g4-btn ghost" data-k="D" aria-label="${en ? 'down' : 'af'}">▼</button><button class="g4-btn ghost" data-k="R" aria-label="${en ? 'right' : 'regs'}">▶</button><button class="g4-btn" data-k="check">${W[lang].check}</button></div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('car', 'On a map, a grid helps you find places quickly and give clear directions.') +
      def('Grid positions', 'A grid has <strong>columns</strong> (the strips going up, with letters A, B, C … along the bottom) and <strong>rows</strong> (the strips going across, with numbers 1, 2, 3 … up the side). We name a square by its column first and then its row: <strong>C4</strong> means column C, row 4.') + map() +
      ex('Find a square', ['Where is the lion? Go along the bottom to its column: <strong>C</strong>.', 'Go up the side to its row: <strong>4</strong>.', 'The lion is in square <strong>C4</strong>.']) +
      ex('Describe a move', ['Start at the zebra in A1.', 'Move <strong>4 squares right</strong> to E1, then <strong>3 squares up</strong> to E4.', 'You are at the kraal in E4. Always say how many squares and which way: right, left, up or down.']) +
      sim('g4-s1104', S.s1104, L, m) + tip('Along the corridor, then up the stairs: the column letter comes first and the row number second.')
      : hero('car', "Op 'n kaart help 'n rooster jou om plekke vinnig te vind en duidelike aanwysings te gee.") +
      def('Roosterposisies', "'n Rooster het <strong>kolomme</strong> (die stroke wat op loop, met letters A, B, C … onderaan) en <strong>rye</strong> (die stroke wat dwars loop, met getalle 1, 2, 3 … langs die kant op). Ons noem 'n blokkie eers by sy kolom en dan by sy ry: <strong>C4</strong> beteken kolom C, ry 4.") + map() +
      ex("Vind 'n blokkie", ['Waar is die leeu? Gaan onderaan na sy kolom: <strong>C</strong>.', 'Gaan langs die kant op na sy ry: <strong>4</strong>.', 'Die leeu is in blokkie <strong>C4</strong>.']) +
      ex("Beskryf 'n skuif", ['Begin by die sebra in A1.', 'Skuif <strong>4 blokkies regs</strong> na E1, en dan <strong>3 blokkies op</strong> na E4.', 'Jy is by die kraal in E4. Sê altyd hoeveel blokkies en watter kant toe: regs, links, op of af.']) +
      sim('g4-s1104', S.s1104, L, m) + tip('Eers langs die gang, dan op met die trappe: die kolomletter kom eerste en die rygetal tweede.');
  },
  qs: [
    { en: 'In which square is the tree? (Type it like D3.)' + map(), af: 'In watter blokkie is die boom? (Tik dit soos D3.)' + map(), a: 'B2', lv: 'K', h: ['Column letter first, then row number.', 'Kolomletter eerste, dan rygetal.'], s: [['Column B, row 2: B2'], ['Kolom B, ry 2: B2']] },
    { en: 'What is in square E2?' + map(), af: 'Wat is in blokkie E2?' + map(), o: [['the tree', 'the rock', 'the lion', 'the kraal'], ['die boom', 'die rots', 'die leeu', 'die kraal']], a: 1, lv: 'K', h: ['Find column E, then go up to row 2.', 'Vind kolom E en gaan dan op na ry 2.'], s: [['Column E, row 2: the rock.'], ['Kolom E, ry 2: die rots.']] },
    { en: 'Start at the tree. Move 3 squares right and then 1 square up. In which square are you?' + map(), af: 'Begin by die boom. Skuif 3 blokkies regs en dan 1 blokkie op. In watter blokkie is jy?' + map(), a: 'E3', lv: 'R', h: ['The tree is in B2. Count the moves one at a time.', 'Die boom is in B2. Tel die skuiwe een vir een.'], s: [['B2 → 3 right → E2', 'E2 → 1 up → E3'], ['B2 → 3 regs → E2', 'E2 → 1 op → E3']] },
    { en: 'How do you move from the rock to the elephant?' + map(), af: 'Hoe skuif jy van die rots na die olifant?' + map(), o: [['1 right, 3 up', '3 right, 1 up', '1 left, 3 down', '2 right, 3 up'], ['1 regs, 3 op', '3 regs, 1 op', '1 links, 3 af', '2 regs, 3 op']], a: 0, lv: 'R', h: ['The rock is in E2 and the elephant is in F5.', 'Die rots is in E2 en die olifant is in F5.'], s: [['E to F is 1 column right.', '2 to 5 is 3 rows up.'], ['E na F is 1 kolom regs.', '2 na 5 is 3 rye op.']] },
    { en: 'Which square is in column B and row 5? (Type it like B3.)' + map(), af: 'Watter blokkie is in kolom B en ry 5? (Tik dit soos B3.)' + map(), a: 'B5', lv: 'K', h: ['Write the column letter first.', 'Skryf die kolomletter eerste.'], s: same('B5') },
    { en: 'How many squares are in this grid?' + map(), af: 'Hoeveel blokkies is in hierdie rooster?' + map(), a: '30', lv: 'R', h: ['How many columns? How many rows?', 'Hoeveel kolomme? Hoeveel rye?'], s: [['6 columns (A to F) and 5 rows', '6 × 5 = 30'], ['6 kolomme (A tot F) en 5 rye', '6 × 5 = 30']] },
    { en: 'Sipho starts in A1. He moves 4 squares right, then 4 squares up, then 1 square left. In which square is he? (Type it like B3.)' + map(), af: 'Sipho begin in A1. Hy skuif 4 blokkies regs, dan 4 blokkies op, dan 1 blokkie links. In watter blokkie is hy? (Tik dit soos B3.)' + map(), a: 'D5', lv: 'C', h: ['Do one move at a time.', 'Doen een skuif op \'n slag.'], s: [['A1 → 4 right → E1', 'E1 → 4 up → E5', 'E5 → 1 left → D5'], ['A1 → 4 regs → E1', 'E1 → 4 op → E5', 'E5 → 1 links → D5']] },
    { en: 'A treasure is buried 2 squares right and 2 squares down from the lion. What is in that square?' + map(), af: "'n Skat is 2 blokkies regs en 2 blokkies af van die leeu begrawe. Wat is in daardie blokkie?" + map(), o: [['the kraal', 'the tree', 'the rock', 'the zebra'], ['die kraal', 'die boom', 'die rots', 'die sebra']], a: 2, lv: 'P', h: ['The lion is in C4.', 'Die leeu is in C4.'], s: [['C4 → 2 right → E4 (the kraal)', 'E4 → 2 down → E2: the rock'], ['C4 → 2 regs → E4 (die kraal)', 'E4 → 2 af → E2: die rots']] }
  ],
  wb: {
    en: [{ t: 'Use the map. Write the square of each thing.' + map(), p: ['the elephant', 'the zebra', 'the kraal'], m: [1, 1, 1] },
      { t: 'Describe each move on the map. Say how many squares and which way.', p: ['from the zebra to the tree', 'from the lion to the rock'], m: [2, 2] },
      { t: 'Copy the empty grid (columns A to F, rows 1 to 5).', p: ['Draw a cross in B3 and a circle in F1.', 'Start at B3. Move 2 squares right and 2 squares up. Draw a star where you land and write its square.'], m: [2, 2] }],
    af: [{ t: 'Gebruik die kaart. Skryf die blokkie van elke ding.' + map(), p: ['die olifant', 'die sebra', 'die kraal'], m: [1, 1, 1] },
      { t: 'Beskryf elke skuif op die kaart. Sê hoeveel blokkies en watter kant toe.', p: ['van die sebra na die boom', 'van die leeu na die rots'], m: [2, 2] },
      { t: 'Teken die leë rooster oor (kolomme A tot F, rye 1 tot 5).', p: ["Teken 'n kruisie in B3 en 'n sirkel in F1.", "Begin by B3. Skuif 2 blokkies regs en 2 blokkies op. Teken 'n ster waar jy uitkom en skryf sy blokkie."], m: [2, 2] }],
    ans: [['F5', '', ''], ['A1', '', ''], ['E4', '', ''],
      ['1 →, 1 ↑', '1 square right, 1 square up', '1 blokkie regs, 1 blokkie op'], ['2 →, 2 ↓', '2 squares right, 2 squares down', '2 blokkies regs, 2 blokkies af'],
      ['—', 'cross in column B, row 3; circle in column F, row 1', 'kruisie in kolom B, ry 3; sirkel in kolom F, ry 1'], ['D5', 'B3 → D3 → D5', 'B3 → D3 → D5']]
  }
});

writeChapter(11, { en: 'Symmetry and Views of Objects', af: 'Simmetrie en Aansigte van Voorwerpe' }, T, process.argv[2] || OUT_DEFAULT);
