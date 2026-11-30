// Grade 5 Math Magician, Chapter 15: Perimeter, Area and Volume (one bilingual source).
// Run: node scripts/math-gr5/gen_ch15.js   (writes math-magician/gr5/ch15.js, ch15.af.js, ch15.help.js)
// CAPS 2011 Gr 5, 4.4 Perimeter, area and volume (T4): perimeter with rulers and tapes in mm, cm, m (adding given side
// lengths; counting grid sides, knowing a diagonal is longer); area by counting squares (regular, irregular and curved
// shapes; stated in grid squares); volume by packing or stacking cubes and boxes (stated in cubes). No formulas in the
// Intermediate Phase: areas and volumes are counted (rows × columns is used only as quick counting).
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch15.js');
const T = [];
const same = s => [[s], [s]];
const SH = { L: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], R32: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], A: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [1, 2]], B: [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]] };

/* ───────────── 1501 Perimeter ───────────── */
T.push({
  id: 1501, name: { en: 'Perimeter', af: 'Omtrek' }, full: { en: 'Perimeter: the distance around a shape', af: "Omtrek: die afstand om 'n vorm" },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { task: P => 'Find 3 different rectangles with a perimeter of ' + P + ' m.', info: (l, w, p, a) => 'Perimeter: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = <strong>' + p + ' m</strong> · Area: <strong>' + a + ' squares</strong>', item: (a, b, ar) => a + ' m by ' + b + ' m (area ' + ar + ' squares)', ask: 'Change the length and width, then tap "Keep it" when the perimeter is right.', notP: (p, P) => 'This perimeter is ' + p + ' m, not ' + P + ' m. Change the sides.', dup: 'You already have this rectangle (turned around it is the same).', more: (n, k) => 'Good! ' + n + ' found; find ' + (k - n) + ' more.', good: n => 'Well done! ' + n + ' rectangles with the same perimeter, but look: their areas are different.' }
      : { task: P => 'Vind 3 verskillende reghoeke met \'n omtrek van ' + P + ' m.', info: (l, w, p, a) => 'Omtrek: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = <strong>' + p + ' m</strong> · Oppervlakte: <strong>' + a + ' blokkies</strong>', item: (a, b, ar) => a + ' m by ' + b + ' m (oppervlakte ' + ar + ' blokkies)', ask: 'Verander die lengte en breedte, en tik op "Hou dit" as die omtrek reg is.', notP: (p, P) => 'Hierdie omtrek is ' + p + ' m, nie ' + P + ' m nie. Verander die sye.', dup: 'Jy het hierdie reghoek reeds (omgedraai is dit dieselfde).', more: (n, k) => 'Goed! ' + n + ' gevind; vind nog ' + (k - n) + '.', good: n => 'Mooi so! ' + n + ' reghoeke met dieselfde omtrek, maar kyk: hul oppervlaktes verskil.' };
    const bt = (k, d, lab) => `<button class="g4-btn ghost" data-${k}="${d}" style="min-width:48px">${lab}</button>`;
    const m = `<h4>🎮 ${en ? 'Rectangle Maker' : 'Reghoekmaker'}</h4><p class="how">${en ? 'Each grid space is 1 m.' : 'Elke roosterspasie is 1 m.'}</p><div class="g4-big" data-k="task" style="font-size:20px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 380 240" role="img" aria-label="${en ? 'rectangle on a grid' : "reghoek op 'n rooster"}"></svg></div><p data-k="info" style="text-align:center;font-size:17px;margin:4px 0"></p><div class="g4-row" style="align-items:center"><span style="white-space:nowrap">${en ? 'length' : 'lengte'} ${bt('l', -1, '−')}${bt('l', 1, '+')}</span> <span style="white-space:nowrap">${en ? 'width' : 'breedte'} ${bt('w', -1, '−')}${bt('w', 1, '+')}</span></div><div class="g4-row"><button class="g4-btn" data-k="add">${en ? 'Keep it' : 'Hou dit'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><ul data-k="found" style="font-size:17px;margin:4px 0 4px 18px"></ul><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('kraal', 'The <strong>perimeter</strong> of a shape is the total distance around its edge. To find it, measure every side and add the lengths, in mm, cm or m.') +
      def('Adding the sides', 'A rectangle 9 cm by 4 cm: 9 + 4 + 9 + 4 = <strong>26 cm</strong>.<br>Write all the sides in the same unit first: 1 m 20 cm + 80 cm + 1 m 20 cm + 80 cm = 120 + 80 + 120 + 80 = <strong>400 cm</strong>.') +
      ex('On grid paper', [S.gridFig(SH.L, [], 110) + 'Count the sides of the squares around the edge of the shape: <strong>12 units</strong>.', 'Only count along grid lines. A slanting line across a square is <strong>longer</strong> than 1 unit.']) +
      sim('g5-s1501', S.s1501, L, m) + tip('Shapes with the same perimeter can have different areas: a 5 × 1 rectangle and a 3 × 3 square both have a perimeter of 12.')
      : hero('kraal', "Die <strong>omtrek</strong> van 'n vorm is die totale afstand om sy rand. Om dit te vind, meet elke sy en tel die lengtes op, in mm, cm of m.") +
      def('Die sye optel', "'n Reghoek 9 cm by 4 cm: 9 + 4 + 9 + 4 = <strong>26 cm</strong>.<br>Skryf eers al die sye in dieselfde eenheid: 1 m 20 cm + 80 cm + 1 m 20 cm + 80 cm = 120 + 80 + 120 + 80 = <strong>400 cm</strong>.") +
      ex('Op roosterpapier', [S.gridFig(SH.L, [], 110) + 'Tel die sye van die blokkies om die rand van die vorm: <strong>12 eenhede</strong>.', "Tel net langs roosterlyne. 'n Skuins lyn oor 'n blokkie is <strong>langer</strong> as 1 eenheid."]) +
      sim('g5-s1501', S.s1501, L, m) + tip("Vorms met dieselfde omtrek kan verskillende oppervlaktes hê: 'n 5 × 1-reghoek en 'n 3 × 3-vierkant het albei 'n omtrek van 12.");
  },
  qs: [
    { en: 'A rectangle is 9 cm long and 4 cm wide. What is its perimeter, in cm?', af: "'n Reghoek is 9 cm lank en 4 cm breed. Wat is sy omtrek, in cm?", a: '26', lv: 'R', h: ['Add all four sides.', 'Tel al vier sye op.'], s: same('9 + 4 + 9 + 4 = 26') },
    { en: 'A triangle has sides of 7 cm, 8 cm and 10 cm. What is its perimeter, in cm?', af: "'n Driehoek het sye van 7 cm, 8 cm en 10 cm. Wat is sy omtrek, in cm?", a: '25', lv: 'R', h: ['Add the three sides.', 'Tel die drie sye op.'], s: same('7 + 8 + 10 = 25') },
    { en: 'A square park has sides of 120 m. How far is it all the way around, in m?', af: "'n Vierkantige park het sye van 120 m. Hoe ver is dit heeltemal om, in m?", a: '480', lv: 'R', h: ['A square has 4 equal sides.', "'n Vierkant het 4 ewe lang sye."], s: same('4 × 120 = 480') },
    { en: 'What is the perimeter of this shape, in units? (Count the sides of the squares.)' + S.gridFig(SH.L, [], 110), af: 'Wat is die omtrek van hierdie vorm, in eenhede? (Tel die sye van die blokkies.)' + S.gridFig(SH.L, [], 110), a: '12', lv: 'C', h: ['Go all the way around and count each square side once.', 'Gaan heeltemal om en tel elke blokkiesy een keer.'], s: same('3 + 3 + 1 + 2 + 2 + 1 = 12') },
    { en: 'Which rectangle has a perimeter of 20 cm?', af: "Watter reghoek het 'n omtrek van 20 cm?", o: [['7 cm by 3 cm', '10 cm by 2 cm', '6 cm by 5 cm', '4 cm by 4 cm'], ['7 cm by 3 cm', '10 cm by 2 cm', '6 cm by 5 cm', '4 cm by 4 cm']], a: 0, lv: 'C', h: ['Long side + short side must be 10.', 'Lang sy + kort sy moet 10 wees.'], s: same('7 + 3 + 7 + 3 = 20') },
    { en: 'A shape has sides of 1 m 20 cm, 80 cm, 1 m 20 cm and 80 cm. What is its perimeter, in cm?', af: "'n Vorm het sye van 1 m 20 cm, 80 cm, 1 m 20 cm en 80 cm. Wat is sy omtrek, in cm?", a: '400', lv: 'C', h: ['1 m 20 cm = 120 cm', '1 m 20 cm = 120 cm'], s: same('120 + 80 + 120 + 80 = 400') },
    { en: 'Why may you not count a slanting line across a grid square as 1 unit?', af: "Waarom mag jy nie 'n skuins lyn oor 'n roosterblokkie as 1 eenheid tel nie?", o: [['It is longer than the side of a square.', 'It is shorter than the side of a square.', 'It is exactly the same as a side.', 'It is curved.'], ["Dit is langer as die sy van 'n blokkie.", "Dit is korter as die sy van 'n blokkie.", "Dit is presies dieselfde as 'n sy.", 'Dit is geboë.']], a: 0, lv: 'K', h: ['Measure the diagonal of a square with a ruler.', "Meet die hoeklyn van 'n blokkie met 'n liniaal."], s: [['A diagonal is longer than a side of the square.'], ["'n Hoeklyn is langer as 'n sy van die blokkie."]] },
    { en: 'A garden is 12 m long and 8 m wide. Fencing costs R25 per metre. How many rand does it cost to fence the whole garden?', af: "'n Tuin is 12 m lank en 8 m breed. Heining kos R25 per meter. Hoeveel rand kos dit om die hele tuin te omhein?", a: '1 000', lv: 'P', h: ['Find the perimeter first.', 'Kry eers die omtrek.'], s: same('12 + 8 + 12 + 8 = 40; 40 × 25 = 1 000') }
  ],
  wb: {
    en: [{ t: 'Find the perimeter.', p: ['a rectangle 15 cm by 6 cm', 'a square with sides of 25 m', 'a triangle with sides of 9 cm, 12 cm and 15 cm'], m: [1, 1, 1] },
      { t: 'On grid paper, draw two different rectangles that each have a perimeter of 16 units. Write the area of each.', p: [''], m: [3] }],
    af: [{ t: 'Vind die omtrek.', p: ["'n reghoek 15 cm by 6 cm", "'n vierkant met sye van 25 m", "'n driehoek met sye van 9 cm, 12 cm en 15 cm"], m: [1, 1, 1] },
      { t: 'Teken op roosterpapier twee verskillende reghoeke wat elk \'n omtrek van 16 eenhede het. Skryf die oppervlakte van elkeen.', p: [''], m: [3] }],
    ans: [['42 cm', '', ''], ['100 m', '4 × 25', '4 × 25'], ['36 cm', '', ''],
      ['—', 'any two of 7 × 1 (area 7), 6 × 2 (12), 5 × 3 (15), 4 × 4 (16)', 'enige twee van 7 × 1 (oppervlakte 7), 6 × 2 (12), 5 × 3 (15), 4 × 4 (16)']]
  }
});

/* ───────────── 1502 Area ───────────── */
T.push({
  id: 1502, name: { en: 'Area', af: 'Oppervlakte' }, full: { en: 'Area: counting squares', af: 'Oppervlakte: blokkies tel' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'Count the whole squares (orange) and the half squares (blue). Type the area, like 9 or 9 1/2.', form: 'Type a whole number, or a whole number and 1/2, like 9 1/2.', good: (f, h) => 'Correct! ' + f + ' whole squares' + (h ? ' and ' + h + ' half square' + (h === 1 ? '' : 's') + ' (two halves make one whole)' : '') + '.', bad: (f, h) => 'Not quite. There are ' + f + ' whole squares (numbered) and ' + h + ' half square' + (h === 1 ? '' : 's') + '. Two halves make one whole.' }
      : { ask: 'Tel die hele blokkies (oranje) en die halwe blokkies (blou). Tik die oppervlakte, soos 9 of 9 1/2.', form: "Tik 'n heelgetal, of 'n heelgetal en 1/2, soos 9 1/2.", good: (f, h) => 'Reg! ' + f + ' hele blokkies' + (h ? ' en ' + h + ' halwe blok' + (h === 1 ? 'kie' : 'kies') + ' (twee helftes maak een heel)' : '') + '.', bad: (f, h) => 'Nie heeltemal nie. Daar is ' + f + ' hele blokkies (genommer) en ' + h + ' halwe blok' + (h === 1 ? 'kie' : 'kies') + '. Twee helftes maak een heel.' };
    const m = `<h4>🎮 ${en ? 'Count the Squares' : 'Tel die Blokkies'}</h4><p class="how">${en ? 'Each blue triangle is exactly half a square.' : "Elke blou driehoek is presies 'n halwe blokkie."}</p><div class="g4-stage"><svg data-k="svg" viewBox="0 0 380 260" role="img" aria-label="${en ? 'shape on squared paper' : 'vorm op blokkiespapier'}"></svg></div><div class="g4-row" style="font-size:20px;align-items:center"><input class="g4-input" data-k="ans" aria-label="${en ? 'area' : 'oppervlakte'}" style="width:90px"> ${en ? 'squares' : 'blokkies'}</div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('window', 'The <strong>area</strong> of a shape is the amount of flat surface it covers. In Grade 5 we measure area by <strong>counting the squares</strong> a shape covers on squared paper.') +
      def('Whole and half squares', S.gridFig(SH.A, [[3, 0, 0], [3, 1, 0]], 150) + '7 whole squares and 2 half squares. Two halves make one whole, so the area is 7 + 1 = <strong>8 squares</strong>.') +
      ex('Counting quickly', ['A rectangle 6 squares long and 4 squares wide has 4 rows of 6: <strong>24 squares</strong>.', 'For a shape with curved sides, count the whole squares, then count the parts that are about half a square or more as one each. Leave out tiny bits. This gives an <strong>estimate</strong>.']) +
      sim('g5-s1502', S.s1502, L, m) + tip('Tick each square as you count it, so you do not count any square twice.')
      : hero('window', "Die <strong>oppervlakte</strong> van 'n vorm is die hoeveelheid plat oppervlak wat dit bedek. In Graad 5 meet ons oppervlakte deur die <strong>blokkies te tel</strong> wat 'n vorm op blokkiespapier bedek.") +
      def('Hele en halwe blokkies', S.gridFig(SH.A, [[3, 0, 0], [3, 1, 0]], 150) + '7 hele blokkies en 2 halwe blokkies. Twee helftes maak een heel, so die oppervlakte is 7 + 1 = <strong>8 blokkies</strong>.') +
      ex('Vinnig tel', ["'n Reghoek 6 blokkies lank en 4 blokkies breed het 4 rye van 6: <strong>24 blokkies</strong>.", "Vir 'n vorm met geboë sye, tel die hele blokkies, en tel dan die dele wat omtrent 'n halwe blokkie of meer is, elkeen as een. Laat klein stukkies uit. Dit gee 'n <strong>skatting</strong>."]) +
      sim('g5-s1502', S.s1502, L, m) + tip('Merk elke blokkie terwyl jy tel, sodat jy nie een twee keer tel nie.');
  },
  qs: [
    { en: 'What is the area of this shape, in squares?' + S.gridFig(SH.R32, [], 120), af: 'Wat is die oppervlakte van hierdie vorm, in blokkies?' + S.gridFig(SH.R32, [], 120), a: '6', lv: 'K', h: ['Count the shaded squares.', 'Tel die ingekleurde blokkies.'], s: same('2 × 3 = 6') },
    { en: 'What is the area of this shape, in squares?' + S.gridFig(SH.A, [[3, 0, 0], [3, 1, 0]], 150), af: 'Wat is die oppervlakte van hierdie vorm, in blokkies?' + S.gridFig(SH.A, [[3, 0, 0], [3, 1, 0]], 150), a: '8', lv: 'R', h: ['Two halves make one whole square.', 'Twee helftes maak een hele blokkie.'], s: same('7 + 1 = 8') },
    { en: 'Two half squares make …', af: 'Twee halwe blokkies maak …', o: [['one whole square', 'two whole squares', 'a quarter of a square', 'four squares'], ['een hele blokkie', 'twee hele blokkies', "'n kwart van 'n blokkie", 'vier blokkies']], a: 0, lv: 'K', h: ['½ + ½', '½ + ½'], s: same('½ + ½ = 1') },
    { en: 'A rectangle on squared paper is 6 squares long and 4 squares wide. What is its area, in squares?', af: "'n Reghoek op blokkiespapier is 6 blokkies lank en 4 blokkies breed. Wat is sy oppervlakte, in blokkies?", a: '24', lv: 'R', h: ['4 rows of 6.', '4 rye van 6.'], s: same('4 × 6 = 24') },
    { en: 'What is the area of this shape, in squares? (Type it like 4 1/2.)' + S.gridFig(SH.B, [[2, 1, 0]], 120), af: 'Wat is die oppervlakte van hierdie vorm, in blokkies? (Tik dit soos 4 1/2.)' + S.gridFig(SH.B, [[2, 1, 0]], 120), a: '5 1/2', alt: ['5,5', '5.5', '11/2'], lv: 'C', h: ['Count the whole squares, then the half.', 'Tel die hele blokkies, dan die helfte.'], s: same('5 + ½ = 5 ½') },
    { en: 'Two shapes each have a perimeter of 12 units. Do they have the same area?', af: "Twee vorms het elk 'n omtrek van 12 eenhede. Het hulle dieselfde oppervlakte?", o: [['Not always: a 5 × 1 rectangle has area 5 and a 3 × 3 square has area 9.', 'Yes, always.', 'No, never.', 'Only if they are both triangles.'], ["Nie altyd nie: 'n 5 × 1-reghoek het oppervlakte 5 en 'n 3 × 3-vierkant het oppervlakte 9.", 'Ja, altyd.', 'Nee, nooit nie.', 'Net as hulle albei driehoeke is.']], a: 0, lv: 'C', h: ['Draw two different rectangles with perimeter 12.', 'Teken twee verskillende reghoeke met omtrek 12.'], s: same('5 × 1 = 5; 3 × 3 = 9') },
    { en: 'How can you find the area of a leaf on squared paper?', af: "Hoe kan jy die oppervlakte van 'n blaar op blokkiespapier vind?", o: [['Count the whole squares, and the parts that are about half a square or more.', 'Measure around it with a ruler.', 'Count only the squares on the edge.', 'Weigh the leaf.'], ["Tel die hele blokkies, en die dele wat omtrent 'n halwe blokkie of meer is.", "Meet daarom met 'n liniaal.", 'Tel net die blokkies op die rand.', 'Weeg die blaar.']], a: 0, lv: 'R', h: ['A leaf has curved sides.', "'n Blaar het geboë sye."], s: [['Count whole squares, then estimate the parts.'], ['Tel hele blokkies, en skat dan die dele.']] },
    { en: 'A floor is covered with 9 rows of 12 tiles. 15 tiles are broken. How many tiles are not broken?', af: "'n Vloer is bedek met 9 rye van 12 teëls. 15 teëls is gebreek. Hoeveel teëls is nie gebreek nie?", a: '93', lv: 'P', h: ['Find all the tiles first.', 'Kry eers al die teëls.'], s: same('9 × 12 = 108; 108 − 15 = 93') }
  ],
  wb: {
    en: [{ t: 'Find the area in squares.', p: ['a rectangle 5 squares long and 3 squares wide', 'a rectangle 7 squares long and 2 squares wide', 'a shape made of 9 whole squares and 4 half squares'], m: [1, 1, 2] },
      { t: 'On squared paper, draw a shape with an area of 6 ½ squares.', p: [''], m: [2] }],
    af: [{ t: 'Vind die oppervlakte in blokkies.', p: ["'n reghoek 5 blokkies lank en 3 blokkies breed", "'n reghoek 7 blokkies lank en 2 blokkies breed", "'n vorm wat uit 9 hele blokkies en 4 halwe blokkies bestaan"], m: [1, 1, 2] },
      { t: "Teken op blokkiespapier 'n vorm met 'n oppervlakte van 6 ½ blokkies.", p: [''], m: [2] }],
    ans: [['15', '3 × 5', '3 × 5'], ['14', '2 × 7', '2 × 7'], ['11', '9 + 2', '9 + 2'],
      ['—', 'e.g. 6 whole squares and 1 half square', "bv. 6 hele blokkies en 1 halwe blokkie"]]
  }
});

/* ───────────── 1503 Volume ───────────── */
T.push({
  id: 1503, name: { en: 'Volume', af: 'Volume' }, full: { en: 'Volume: counting cubes', af: 'Volume: blokkies tel' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { stack: S.stack, topLab: 'Seen from above, with the number of cubes in each stack:', ask: 'How many cubes are in the stack? There are no gaps under any cube.', good: n => 'Correct! The volume is ' + n + ' cubes.', bad: n => 'Not quite: the stack has ' + n + ' cubes. Add up the stacks in the top view.' }
      : { stack: S.stack, topLab: 'Van bo gesien, met die getal blokkies in elke stapel:', ask: 'Hoeveel blokkies is in die stapel? Daar is geen gapings onder enige blokkie nie.', good: n => 'Reg! Die volume is ' + n + ' blokkies.', bad: n => 'Nie heeltemal nie: die stapel het ' + n + ' blokkies. Tel die stapels in die boaansig op.' };
    const m = `<h4>🎮 ${en ? 'Count the Cubes' : 'Tel die Blokkies'}</h4><p class="how">${en ? 'Some cubes are hidden behind others. Think about how tall each stack is.' : 'Party blokkies is agter ander weggesteek. Dink na oor hoe hoog elke stapel is.'}</p><div class="g4-stage" data-k="pic"></div><div class="g4-row" style="font-size:20px;align-items:center"><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${en ? 'number of cubes' : 'getal blokkies'}" style="width:80px"> ${en ? 'cubes' : 'blokkies'}</div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div data-k="top"></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('oil-drum', 'The <strong>volume</strong> of an object is the amount of space it takes up. In Grade 5 we measure volume by counting how many <strong>cubes</strong> (or boxes) fill it or build it.') +
      def('Layers of cubes', S.stack([[2, 2, 2], [2, 2, 2]], 180) + 'This stack has 2 layers. Each layer has 2 rows of 3 = 6 cubes, so the volume is 6 + 6 = <strong>12 cubes</strong>.') +
      ex('Capacity and volume', ['A box packed with 3 layers of 12 cubes holds 3 × 12 = <strong>36 cubes</strong>.', 'A 1 ℓ bottle has a <strong>capacity</strong> of 1 ℓ (what it can hold). If it holds 250 ml of juice, the <strong>volume</strong> of juice is 250 ml.']) +
      sim('g5-s1503', S.s1503, L, m) + tip('Count layer by layer, from the bottom up, so you do not forget the hidden cubes.')
      : hero('oil-drum', "Die <strong>volume</strong> van 'n voorwerp is die hoeveelheid ruimte wat dit inneem. In Graad 5 meet ons volume deur te tel hoeveel <strong>blokkies</strong> (of dosies) dit vul of bou.") +
      def('Lae blokkies', S.stack([[2, 2, 2], [2, 2, 2]], 180) + 'Hierdie stapel het 2 lae. Elke laag het 2 rye van 3 = 6 blokkies, so die volume is 6 + 6 = <strong>12 blokkies</strong>.') +
      ex('Inhoudsmaat en volume', ["'n Doos wat met 3 lae van 12 blokkies gepak is, hou 3 × 12 = <strong>36 blokkies</strong>.", "'n 1 ℓ-bottel het 'n <strong>inhoudsmaat</strong> van 1 ℓ (wat dit kan hou). As dit 250 ml sap hou, is die <strong>volume</strong> sap 250 ml."]) +
      sim('g5-s1503', S.s1503, L, m) + tip('Tel laag vir laag, van onder af op, sodat jy nie die weggesteekte blokkies vergeet nie.');
  },
  qs: [
    { en: 'How many cubes are in this stack?' + S.stack([[2, 2], [2, 2]], 150), af: 'Hoeveel blokkies is in hierdie stapel?' + S.stack([[2, 2], [2, 2]], 150), a: '8', lv: 'R', h: ['2 layers of 4.', '2 lae van 4.'], s: same('4 + 4 = 8') },
    { en: 'A box is packed with 3 layers of 12 cubes. How many cubes are in the box?', af: "'n Doos is met 3 lae van 12 blokkies gepak. Hoeveel blokkies is in die doos?", a: '36', lv: 'R', h: ['3 × 12', '3 × 12'], s: same('3 × 12 = 36') },
    { en: 'How many cubes are in this staircase?' + S.stack([[3, 2, 1]], 150), af: 'Hoeveel blokkies is in hierdie trap?' + S.stack([[3, 2, 1]], 150), a: '6', lv: 'R', h: ['Add the three stacks.', 'Tel die drie stapels op.'], s: same('3 + 2 + 1 = 6') },
    { en: 'What is volume?', af: 'Wat is volume?', o: [['the amount of space an object takes up', 'the distance around a shape', 'the flat surface inside a shape', 'how heavy something is'], ["die hoeveelheid ruimte wat 'n voorwerp inneem", "die afstand om 'n vorm", "die plat oppervlak binne 'n vorm", 'hoe swaar iets is']], a: 0, lv: 'K', h: ['Volume is about 3-D space.', 'Volume gaan oor 3D-ruimte.'], s: [['Volume measures space; perimeter measures distance around; area measures flat surface.'], ['Volume meet ruimte; omtrek meet die afstand om; oppervlakte meet plat oppervlak.']] },
    { en: 'Each layer of a box holds 4 rows of 5 cubes. The box has 3 layers. What is its volume, in cubes?', af: "Elke laag van 'n doos hou 4 rye van 5 blokkies. Die doos het 3 lae. Wat is sy volume, in blokkies?", a: '60', lv: 'C', h: ['One layer first: 4 × 5.', 'Eers een laag: 4 × 5.'], s: same('4 × 5 = 20; 20 × 3 = 60') },
    { en: 'How many cubes are in this stack? There are no gaps underneath.' + S.stack([[3, 2], [2, 1]], 150), af: 'Hoeveel blokkies is in hierdie stapel? Daar is geen gapings onder nie.' + S.stack([[3, 2], [2, 1]], 150), a: '8', lv: 'C', h: ['Count each stack, including the ones at the back.', 'Tel elke stapel, ook dié agter.'], s: same('3 + 2 + 2 + 1 = 8') },
    { en: 'A 1 ℓ bottle has 250 ml of juice in it. What is the capacity of the bottle?', af: "'n 1 ℓ-bottel het 250 ml sap in. Wat is die inhoudsmaat van die bottel?", o: [['1 ℓ', '250 ml', '750 ml', '1 250 ml'], ['1 ℓ', '250 ml', '750 ml', '1 250 ml']], a: 0, lv: 'C', h: ['Capacity is how much it CAN hold.', 'Inhoudsmaat is hoeveel dit KAN hou.'], s: [['The bottle can hold 1 ℓ; the juice in it has a volume of 250 ml.'], ['Die bottel kan 1 ℓ hou; die sap daarin het \'n volume van 250 ml.']] },
    { en: 'A box has 2 layers of cubes, each 6 cubes by 4 cubes. How many more cubes are needed to make it 3 layers high?', af: "'n Doos het 2 lae blokkies, elk 6 blokkies by 4 blokkies. Hoeveel meer blokkies is nodig om dit 3 lae hoog te maak?", a: '24', lv: 'P', h: ['One more layer is needed.', 'Nog een laag is nodig.'], s: same('6 × 4 = 24') }
  ],
  wb: {
    en: [{ t: 'How many cubes fill each box?', p: ['3 layers of 8 cubes', '2 cubes long, 2 cubes wide and 2 cubes high', '5 cubes long, 3 cubes wide and 2 cubes high'], m: [1, 1, 2] },
      { t: 'Explain the difference between the capacity of a cup and the volume of tea in it.', p: [''], m: [2] }],
    af: [{ t: 'Hoeveel blokkies vul elke doos?', p: ['3 lae van 8 blokkies', '2 blokkies lank, 2 blokkies breed en 2 blokkies hoog', '5 blokkies lank, 3 blokkies breed en 2 blokkies hoog'], m: [1, 1, 2] },
      { t: "Verduidelik die verskil tussen die inhoudsmaat van 'n koppie en die volume tee daarin.", p: [''], m: [2] }],
    ans: [['24', '', ''], ['8', '', ''], ['30', '5 × 3 = 15 per layer; × 2', '5 × 3 = 15 per laag; × 2'],
      ['—', 'capacity: how much the cup can hold; volume: how much tea is actually in it', 'inhoudsmaat: hoeveel die koppie kan hou; volume: hoeveel tee werklik daarin is']]
  }
});

/* ───────────── 1504 Which measure? ───────────── */
const MOPT = [['perimeter', 'area', 'volume', 'mass'], ['omtrek', 'oppervlakte', 'volume', 'massa']];
T.push({
  id: 1504, name: { en: 'Which measure?', af: 'Watter meting?' }, full: { en: 'Perimeter, area or volume? Solving problems', af: 'Omtrek, oppervlakte of volume? Probleme oplos' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'Do you need the perimeter, the area or the volume?', yes: 'Correct!', no: 'Not quite.', score: (a, b) => 'Score: ' + a + ' out of ' + b + '.',
      jobs: [['How much fence goes around a garden?', 'p', 'A fence goes around the edge: perimeter.'], ['How much carpet covers a floor?', 'a', 'Carpet covers a flat surface: area.'], ['How much sand fills a sandpit box?', 'v', 'Sand fills space: volume.'], ['How much ribbon goes around the edge of a card?', 'p', 'Around the edge: perimeter.'], ['How many tiles cover a wall?', 'a', 'Tiles cover a flat surface: area.'], ['How many blocks fit in a toy box?', 'v', 'Blocks fill space: volume.'], ['How much paint is needed for a door?', 'a', 'Paint covers a flat surface: area.'], ['How far does an athlete run around a field?', 'p', 'Around the field: perimeter.'], ['How much water does a fish tank hold?', 'v', 'Water fills space: volume (capacity).'], ['How much wood is needed for a picture frame?', 'p', 'The frame goes around the edge: perimeter.']] }
      : { ask: 'Het jy die omtrek, die oppervlakte of die volume nodig?', yes: 'Reg!', no: 'Nie heeltemal nie.', score: (a, b) => 'Telling: ' + a + ' uit ' + b + '.',
      jobs: [["Hoeveel heining gaan om 'n tuin?", 'p', "'n Heining gaan om die rand: omtrek."], ["Hoeveel mat bedek 'n vloer?", 'a', "'n Mat bedek 'n plat oppervlak: oppervlakte."], ["Hoeveel sand vul 'n sandbak?", 'v', 'Sand vul ruimte: volume.'], ["Hoeveel lint gaan om die rand van 'n kaartjie?", 'p', 'Om die rand: omtrek.'], ["Hoeveel teëls bedek 'n muur?", 'a', "Teëls bedek 'n plat oppervlak: oppervlakte."], ["Hoeveel blokke pas in 'n speelgoedkis?", 'v', 'Blokke vul ruimte: volume.'], ["Hoeveel verf is nodig vir 'n deur?", 'a', "Verf bedek 'n plat oppervlak: oppervlakte."], ["Hoe ver hardloop 'n atleet om 'n veld?", 'p', 'Om die veld: omtrek.'], ["Hoeveel water hou 'n vistenk?", 'v', 'Water vul ruimte: volume (inhoudsmaat).'], ["Hoeveel hout is nodig vir 'n prentraam?", 'p', 'Die raam gaan om die rand: omtrek.']] };
    const mb = (k, lab) => `<button class="g4-btn ghost" data-m="${k}">${lab}</button>`;
    const m = `<h4>🎮 ${en ? 'Which Measure?' : 'Watter Meting?'}</h4><p class="how">${en ? 'Around the edge, covering a surface, or filling a space?' : "Om die rand, 'n oppervlak bedek, of 'n ruimte vul?"}</p><div class="g4-big" data-k="card" style="font-size:21px;min-height:60px"></div><div class="g4-row">${mb('p', en ? 'Perimeter' : 'Omtrek')}${mb('a', en ? 'Area' : 'Oppervlakte')}${mb('v', en ? 'Volume' : 'Volume')}</div><div class="g4-row"><button class="g4-btn ghost" data-k="next">${W[lang].next}</button><button class="g4-btn ghost" data-k="new">${W[lang].again}</button></div><p data-k="score" style="text-align:center;font-weight:700"></p><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('tractor', 'Before you measure, decide <strong>what</strong> you are measuring: the distance <strong>around</strong> (perimeter), the flat surface <strong>covered</strong> (area) or the space <strong>filled</strong> (volume).') +
      def('Three measures', '<strong>Perimeter</strong>: in mm, cm, m or km.<br><strong>Area</strong>: in squares (on grid paper).<br><strong>Volume</strong>: in cubes, or in ml and ℓ for liquids.') +
      ex('Problems', ['A picture frame for a picture 30 cm by 20 cm needs 30 + 20 + 30 + 20 = <strong>100 cm</strong> of wood (perimeter).', 'A wall 5 tiles long and 3 tiles high needs 3 × 5 = <strong>15 tiles</strong> (area).']) +
      sim('g5-s1504', S.s1504, L, m) + tip('Fence, frame, ribbon, border → perimeter. Carpet, paint, tiles → area. Sand, water, blocks → volume.')
      : hero('tractor', 'Voordat jy meet, besluit <strong>wat</strong> jy meet: die afstand <strong>om</strong> (omtrek), die plat oppervlak wat <strong>bedek</strong> word (oppervlakte) of die ruimte wat <strong>gevul</strong> word (volume).') +
      def('Drie metings', '<strong>Omtrek</strong>: in mm, cm, m of km.<br><strong>Oppervlakte</strong>: in blokkies (op roosterpapier).<br><strong>Volume</strong>: in blokkies, of in ml en ℓ vir vloeistowwe.') +
      ex('Probleme', ["'n Prentraam vir 'n prent van 30 cm by 20 cm het 30 + 20 + 30 + 20 = <strong>100 cm</strong> hout nodig (omtrek).", "'n Muur 5 teëls lank en 3 teëls hoog het 3 × 5 = <strong>15 teëls</strong> nodig (oppervlakte)."]) +
      sim('g5-s1504', S.s1504, L, m) + tip('Heining, raam, lint, rand → omtrek. Mat, verf, teëls → oppervlakte. Sand, water, blokke → volume.');
  },
  qs: [
    { en: 'Which measure tells you how much fence goes around a field?', af: "Watter meting sê vir jou hoeveel heining om 'n veld gaan?", o: MOPT, a: 0, lv: 'K', h: ['Around the edge.', 'Om die rand.'], s: [['Around the edge: perimeter.'], ['Om die rand: omtrek.']] },
    { en: 'Which measure tells you how much carpet covers a floor?', af: "Watter meting sê vir jou hoeveel mat 'n vloer bedek?", o: MOPT, a: 1, lv: 'R', h: ['Covering a flat surface.', "'n Plat oppervlak bedek."], s: [['Covering a surface: area.'], ["'n Oppervlak bedek: oppervlakte."]] },
    { en: 'Which measure tells you how much sand fills a sandpit box?', af: "Watter meting sê vir jou hoeveel sand 'n sandbak vul?", o: MOPT, a: 2, lv: 'R', h: ['Filling a space.', "'n Ruimte vul."], s: [['Filling space: volume.'], ['Ruimte vul: volume.']] },
    { en: 'A picture is 30 cm by 20 cm. How many cm of wood are needed for a frame around it?', af: "'n Prent is 30 cm by 20 cm. Hoeveel cm hout is nodig vir 'n raam daarom?", a: '100', lv: 'R', h: ['Add all four sides.', 'Tel al vier sye op.'], s: same('30 + 20 + 30 + 20 = 100') },
    { en: 'A wall is 5 tiles long and 3 tiles high. How many tiles cover it?', af: "'n Muur is 5 teëls lank en 3 teëls hoog. Hoeveel teëls bedek dit?", a: '15', lv: 'R', h: ['3 rows of 5.', '3 rye van 5.'], s: same('3 × 5 = 15') },
    { en: 'In Grade 5, in which unit do we give the area of a shape drawn on grid paper?', af: "In watter eenheid gee ons in Graad 5 die oppervlakte van 'n vorm wat op roosterpapier geteken is?", o: [['squares', 'cm', 'ml', 'kg'], ['blokkies', 'cm', 'ml', 'kg']], a: 0, lv: 'K', h: ['We count …', 'Ons tel …'], s: [['We count the squares the shape covers.'], ['Ons tel die blokkies wat die vorm bedek.']] },
    { en: 'A square garden has a perimeter of 36 m. How long is one side, in m?', af: "'n Vierkantige tuin het 'n omtrek van 36 m. Hoe lank is een sy, in m?", a: '9', lv: 'C', h: ['A square has 4 equal sides.', "'n Vierkant het 4 ewe lang sye."], s: same('36 ÷ 4 = 9') },
    { en: 'A pool is 10 m long and 6 m wide. Paving 1 m wide goes all around the outside of the pool. What is the perimeter of the outside edge of the paving, in m?', af: "'n Swembad is 10 m lank en 6 m breed. Plaveisel 1 m breed gaan heeltemal om die buitekant van die swembad. Wat is die omtrek van die buitenste rand van die plaveisel, in m?", a: '40', lv: 'P', h: ['The outside edge is 1 m further out on every side.', 'Die buitenste rand is aan elke kant 1 m verder uit.'], s: same('12 + 8 + 12 + 8 = 40') }
  ],
  wb: {
    en: [{ t: 'Which do you need: perimeter, area or volume?', p: ['a fence around a soccer field', 'tiles for a bathroom floor', 'soil to fill a flower box'], m: [1, 1, 1] },
      { t: 'A picture frame is for a picture 40 cm by 25 cm. How much wood is needed?', p: [''], m: [2] }],
    af: [{ t: 'Wat het jy nodig: omtrek, oppervlakte of volume?', p: ["'n heining om 'n sokkerveld", "teëls vir 'n badkamervloer", "grond om 'n blombak te vul"], m: [1, 1, 1] },
      { t: "'n Prentraam is vir 'n prent van 40 cm by 25 cm. Hoeveel hout is nodig?", p: [''], m: [2] }],
    ans: [['—', 'perimeter', 'omtrek'], ['—', 'area', 'oppervlakte'], ['—', 'volume', 'volume'], ['130 cm', '40 + 25 + 40 + 25', '40 + 25 + 40 + 25']]
  }
});

writeChapter(15, { en: 'Perimeter, Area and Volume', af: 'Omtrek, Oppervlakte en Volume' }, T, process.argv[2] || OUT_DEFAULT);
