// Grade 5 Math Magician, Chapter 7: Length, Mass, Capacity and Temperature (one bilingual source).
// Run: node scripts/math-gr5/gen_ch7.js   (writes math-magician/gr5/ch7.js, ch7.af.js, ch7.help.js)
// CAPS 2011 Gr 5: 4.3 Capacity/volume (T1), 4.1 Length (T2), 4.2 Mass (T3), 4.5 Temperature (T3, new in Gr 5).
// Units mm, cm, m, km; g, kg; mℓ, ℓ; °C. Conversions with whole numbers and fractions only (halves … eighths); no calculating
// with decimals, but 1,5 ℓ / 2,5 kg may be read off packaging. Answers may mix units (526 cm = 5 m 26 cm). Rate (R per kg,
// R per litre) and ratio (recipes, 1 part to 4 parts) problems. Temperature: thermometers, 0 °C, 100 °C, 37 °C, differences.
// Note: the CAPS examples "35cm = 3cm and 5mm" and "2 500m = 2m and 500cm" are misprints (35 mm; 2 500 cm); not used here.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch7.js');
const T = [];
const same = s => [[s], [s]];
const inp = (k, w, aria) => `<input class="g4-input" data-k="${k}" inputmode="numeric" aria-label="${aria}" style="width:${w}px">`;

/* ───────────── 701 Length ───────────── */
T.push({
  id: 701, name: { en: 'Length', af: 'Lengte' }, full: { en: 'Length: mm, cm, m and km', af: 'Lengte: mm, cm, m en km' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { end: 'end', ask: 'The tape is pulled out to the green line. Read the metres (the red labels) and the centimetres. Then write the whole length in centimetres.',
      good: (m, c, R) => 'Correct! ' + m + ' m ' + c + ' cm = ' + m + ' × 100 + ' + c + ' = ' + R + ' cm.', badM: 'Check the metres: look at the small red labels, or the big red metre mark.', badC: 'Check the centimetres: count on from the nearest number before the green line.', badT: m => 'Your metres and centimetres are right. Now: ' + m + ' m = ' + m + ' × 100 cm, then add the centimetres.' }
      : { end: 'einde', ask: 'Die maatband is tot by die groen lyn uitgetrek. Lees die meter (die rooi etikette) en die sentimeter. Skryf dan die hele lengte in sentimeter.',
      good: (m, c, R) => 'Reg! ' + m + ' m ' + c + ' cm = ' + m + ' × 100 + ' + c + ' = ' + R + ' cm.', badM: 'Kyk weer na die meter: kyk na die klein rooi etikette, of die groot rooi metermerk.', badC: 'Kyk weer na die sentimeter: tel aan van die naaste getal voor die groen lyn.', badT: m => 'Jou meter en sentimeter is reg. Nou: ' + m + ' m = ' + m + ' × 100 cm, en tel dan die sentimeter by.' };
    const m = `<h4>🎮 ${en ? "Builder's Tape" : 'Bouersmaatband'}</h4><p class="how">${en ? 'A long tape shows only the centimetres in big numbers. You must also know how many metres have been pulled out.' : "'n Lang maatband wys net die sentimeter in groot getalle. Jy moet ook weet hoeveel meter uitgetrek is."}</p><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 160" role="img" aria-label="${en ? 'part of a tape measure' : "deel van 'n maatband"}"></svg></div><div class="g4-row" style="font-size:20px;align-items:center"><span style="white-space:nowrap">${inp('m', 52, en ? 'metres' : 'meter')} m ${inp('c', 60, en ? 'centimetres' : 'sentimeter')} cm</span> <span style="white-space:nowrap">= ${inp('t', 80, en ? 'length in centimetres' : 'lengte in sentimeter')} cm</span></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const conv = en ? '×10: cm → mm · ×100: m → cm · ×1 000: km → m. Go back with ÷.' : '×10: cm → mm · ×100: m → cm · ×1 000: km → m. Gaan terug met ÷.';
    return en ? hero('giraffe', 'We measure short lengths in <strong>millimetres (mm)</strong> and <strong>centimetres (cm)</strong>, longer lengths in <strong>metres (m)</strong> and distances in <strong>kilometres (km)</strong>. Use a ruler, a metre stick, a tape measure or a trundle wheel.') +
      def('Converting', '10 mm = 1 cm · 100 cm = 1 m · 1 000 m = 1 km<br>' + conv + '<br>We do not use decimals yet, so we write mixed units: 526 cm = <strong>5 m 26 cm</strong>, or fractions: 35 mm = 3 cm 5 mm = <strong>3 ½ cm</strong>; 4 ½ km = <strong>4 500 m</strong>.') +
      ex('Choose the unit and the instrument', ['A nail: <strong>mm</strong>, with a ruler.', 'A desk: <strong>cm</strong>, with a ruler or tape measure. A classroom: <strong>m</strong>, with a tape measure. A rugby field: <strong>m</strong>, with a trundle wheel.', 'The distance to the next town: <strong>km</strong>.']) +
      sim('g5-s701', S.s701, L, m) + tip('To compare lengths in different units, first change them to the same unit: 1 km 50 m = 1 050 m, which is less than 1 200 m.')
      : hero('giraffe', "Ons meet kort lengtes in <strong>millimeter (mm)</strong> en <strong>sentimeter (cm)</strong>, langer lengtes in <strong>meter (m)</strong> en afstande in <strong>kilometer (km)</strong>. Gebruik 'n liniaal, 'n meterstok, 'n maatband of 'n meetwiel.") +
      def('Omskakel', '10 mm = 1 cm · 100 cm = 1 m · 1 000 m = 1 km<br>' + conv + '<br>Ons gebruik nog nie desimale nie, so ons skryf gemengde eenhede: 526 cm = <strong>5 m 26 cm</strong>, of breuke: 35 mm = 3 cm 5 mm = <strong>3 ½ cm</strong>; 4 ½ km = <strong>4 500 m</strong>.') +
      ex('Kies die eenheid en die instrument', ["'n Spyker: <strong>mm</strong>, met 'n liniaal.", "'n Lessenaar: <strong>cm</strong>, met 'n liniaal of maatband. 'n Klaskamer: <strong>m</strong>, met 'n maatband. 'n Rugbyveld: <strong>m</strong>, met 'n meetwiel.", 'Die afstand na die volgende dorp: <strong>km</strong>.']) +
      sim('g5-s701', S.s701, L, m) + tip('Om lengtes in verskillende eenhede te vergelyk, skakel hulle eers na dieselfde eenheid om: 1 km 50 m = 1 050 m, wat minder as 1 200 m is.');
  },
  qs: [
    { en: 'Which unit would you use for the distance to the next town?', af: 'Watter eenheid sal jy vir die afstand na die volgende dorp gebruik?', o: [['mm', 'cm', 'm', 'km'], ['mm', 'cm', 'm', 'km']], a: 3, lv: 'K', h: ['It is a long distance.', "Dit is 'n lang afstand."], s: [['Long distances are measured in kilometres.'], ['Lang afstande word in kilometer gemeet.']] },
    { en: 'Which instrument is best for measuring the length of a rugby field?', af: "Watter instrument is die beste om die lengte van 'n rugbyveld te meet?", o: [['a ruler', 'a trundle wheel', 'a kitchen scale', 'a thermometer'], ["'n liniaal", "'n meetwiel", "'n kombuisskaal", "'n termometer"]], a: 1, lv: 'K', h: ['You walk it along the field.', 'Jy stoot dit langs die veld.'], s: [['A trundle wheel clicks every metre as you push it along.'], ["'n Meetwiel klik elke meter as jy dit vorentoe stoot."]] },
    { en: '4 m 78 cm = ? cm', af: '4 m 78 cm = ? cm', a: '478', lv: 'R', h: ['1 m = 100 cm', '1 m = 100 cm'], s: same('4 × 100 + 78 = 478') },
    { en: '3 ½ km = ? m', af: '3 ½ km = ? m', a: '3 500', lv: 'R', h: ['1 km = 1 000 m, so ½ km = 500 m.', '1 km = 1 000 m, so ½ km = 500 m.'], s: same('3 000 + 500 = 3 500') },
    { en: '62 mm is the same as …', af: '62 mm is dieselfde as …', o: [['6 cm 2 mm', '62 cm', '6 m 2 cm', '60 cm 2 mm'], ['6 cm 2 mm', '62 cm', '6 m 2 cm', '60 cm 2 mm']], a: 0, lv: 'R', h: ['10 mm = 1 cm', '10 mm = 1 cm'], s: same('62 ÷ 10 = 6 r 2 → 6 cm 2 mm') },
    { en: 'Which is the longest?', af: 'Watter een is die langste?', o: [['2 km', '1 950 m', '205 000 cm', '2 100 m'], ['2 km', '1 950 m', '205 000 cm', '2 100 m']], a: 3, lv: 'C', h: ['Change them all to metres.', 'Skakel hulle almal na meter om.'], s: same('2 000 m; 1 950 m; 2 050 m; 2 100 m → 2 100 m') },
    { en: 'A pencil is 11 cm 3 mm long. How long is it in millimetres?', af: "'n Potlood is 11 cm 3 mm lank. Hoe lank is dit in millimeter?", a: '113', lv: 'R', h: ['1 cm = 10 mm', '1 cm = 10 mm'], s: same('11 × 10 + 3 = 113') },
    { en: 'A ribbon is 5 m long. Nomvula cuts it into pieces of 25 cm each. How many pieces does she get?', af: "'n Lint is 5 m lank. Nomvula knip dit in stukke van 25 cm elk. Hoeveel stukke kry sy?", a: '20', lv: 'P', h: ['Change 5 m to centimetres first.', 'Skakel eers 5 m na sentimeter om.'], s: same('5 m = 500 cm; 500 ÷ 25 = 20') }
  ],
  wb: {
    en: [{ t: 'Convert.', p: ['6 m = ? cm', '2 km = ? m', '85 mm = ? cm ? mm', '526 cm = ? m ? cm', '3 ½ cm = ? mm', '4 ½ km = ? m'], m: [1, 1, 1, 1, 1, 1] },
      { t: 'Write from the shortest to the longest: 1 km 50 m; 1 200 m; ¾ km; 1 ½ km', p: [''], m: [2] },
      { t: 'Which unit would you use: mm, cm, m or km?', p: ['the length of a nail', 'the height of a door', 'the distance from Durban to Johannesburg'], m: [1, 1, 1] },
      { t: 'A builder needs 8 planks, each 1 m 25 cm long. What is their total length in metres?', p: [''], m: [3] }],
    af: [{ t: 'Skakel om.', p: ['6 m = ? cm', '2 km = ? m', '85 mm = ? cm ? mm', '526 cm = ? m ? cm', '3 ½ cm = ? mm', '4 ½ km = ? m'], m: [1, 1, 1, 1, 1, 1] },
      { t: 'Skryf van die kortste tot die langste: 1 km 50 m; 1 200 m; ¾ km; 1 ½ km', p: [''], m: [2] },
      { t: 'Watter eenheid sal jy gebruik: mm, cm, m of km?', p: ["die lengte van 'n spyker", "die hoogte van 'n deur", 'die afstand van Durban na Johannesburg'], m: [1, 1, 1] },
      { t: "'n Bouer het 8 planke nodig, elk 1 m 25 cm lank. Wat is hulle totale lengte in meter?", p: [''], m: [3] }],
    ans: [['600 cm', '6 × 100', '6 × 100'], ['2 000 m', '2 × 1 000', '2 × 1 000'], ['8 cm 5 mm', '85 ÷ 10 = 8 r 5', '85 ÷ 10 = 8 res 5'], ['5 m 26 cm', '526 ÷ 100 = 5 r 26', '526 ÷ 100 = 5 res 26'], ['35 mm', '3 × 10 + 5', '3 × 10 + 5'], ['4 500 m', '4 000 + 500', '4 000 + 500'],
      ['¾ km; 1 km 50 m; 1 200 m; 1 ½ km', '750 m; 1 050 m; 1 200 m; 1 500 m', '750 m; 1 050 m; 1 200 m; 1 500 m'],
      ['mm', '', ''], ['m', 'about 2 m (cm is also fine)', 'omtrent 2 m (cm is ook reg)'], ['km', '', ''],
      ['10 m', '8 × 125 cm = 1 000 cm = 10 m', '8 × 125 cm = 1 000 cm = 10 m']]
  }
});

/* ───────────── 702 Mass ───────────── */
T.push({
  id: 702, name: { en: 'Mass', af: 'Massa' }, full: { en: 'Mass: grams and kilograms', af: 'Massa: gram en kilogram' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { onPan: w => 'On the right pan: ' + w, ask: 'Add mass pieces to the right pan until the scale is level.', balanced: 'Level! The pieces balance the parcel. Now write its mass in kilograms and grams.', heavy: 'The right pan goes down: too heavy. Take a piece off.', light: 'The parcel side is still lower: add more.', notYet: 'Balance the scale first: it is not level yet.',
      good: (kg, g, X) => 'Correct! The parcel is ' + kg + ' kg ' + g + ' g = ' + X + ' g.', bad: X => 'Not quite. The pieces add up to ' + X + ' g. How many whole kilograms is that, and how many grams are left?' }
      : { onPan: w => 'Op die regterskaal: ' + w, ask: 'Sit massastukke op die regterskaal totdat die skaal gelyk is.', balanced: 'Gelyk! Die stukke balanseer die pakkie. Skryf nou sy massa in kilogram en gram.', heavy: 'Die regterskaal sak: te swaar. Haal \'n stuk af.', light: 'Die pakkie se kant is steeds laer: sit meer by.', notYet: 'Balanseer eers die skaal: dit is nog nie gelyk nie.',
      good: (kg, g, X) => 'Reg! Die pakkie is ' + kg + ' kg ' + g + ' g = ' + X + ' g.', bad: X => 'Nie heeltemal nie. Die stukke tel op tot ' + X + ' g. Hoeveel hele kilogram is dit, en hoeveel gram bly oor?' };
    const m = `<h4>🎮 ${en ? 'Balance the Parcel' : 'Balanseer die Pakkie'}</h4><p class="how">${en ? 'A balance scale is level when both sides have the same mass.' : "'n Balansskaal is gelyk as albei kante dieselfde massa het."}</p><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 220" role="img" aria-label="${en ? 'balance scale' : 'balansskaal'}"></svg></div><p data-k="pan" style="font-size:17px;margin:2px 0;text-align:center"></p><div class="g4-row" data-k="pieces"></div><div class="g4-row"><button class="g4-btn ghost" data-k="undo">↶ ${en ? 'Take off' : 'Haal af'}</button></div><div class="g4-row" style="font-size:20px;align-items:center">${inp('kg', 56, 'kg')} kg ${inp('g', 72, en ? 'grams' : 'gram')} g</div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('scales', 'Mass tells us how heavy something is. Light things are measured in <strong>grams (g)</strong>; heavier things in <strong>kilograms (kg)</strong>. <strong>1 kg = 1 000 g</strong>.') +
      def('Writing masses', 'We can write a mass in kilograms (5 kg), in grams (250 g), in both (3 kg 45 g) or with a fraction (2 ¾ kg = 2 750 g). A bag that says <strong>2,5 kg</strong> holds 2 ½ kg = 2 500 g.') +
      ex('Converting and solving', ['4 250 g = 4 000 g + 250 g = <strong>4 kg 250 g</strong>.', '1 ¼ kg = 1 000 g + 250 g = <strong>1 250 g</strong>.', 'Potatoes cost R15 per kilogram. 4 kg cost 4 × R15 = <strong>R60</strong>.']) +
      ex('Making a recipe bigger or smaller', ['A recipe for 5 people uses 200 g of pasta. For 20 people: <span class=\"math\">20 ÷ 5 = 4</span>, so you need 4 times as much: <span class=\"math\">4 × 200 = 800</span> <strong>g</strong>.', 'For 1 person you need 5 times less: <span class=\"math\">200 ÷ 5 = 40</span> <strong>g</strong>.']) +
      sim('g5-s702', S.s702, L, m) + tip('Kitchen scales show grams; bathroom scales show kilograms. Read the marks between the numbers carefully.')
      : hero('scales', 'Massa sê vir ons hoe swaar iets is. Ligte goed word in <strong>gram (g)</strong> gemeet; swaarder goed in <strong>kilogram (kg)</strong>. <strong>1 kg = 1 000 g</strong>.') +
      def('Massa skryf', "Ons kan 'n massa in kilogram (5 kg), in gram (250 g), in albei (3 kg 45 g) of met 'n breuk (2 ¾ kg = 2 750 g) skryf. 'n Sak waarop <strong>2,5 kg</strong> staan, hou 2 ½ kg = 2 500 g.") +
      ex('Omskakel en oplos', ['4 250 g = 4 000 g + 250 g = <strong>4 kg 250 g</strong>.', '1 ¼ kg = 1 000 g + 250 g = <strong>1 250 g</strong>.', 'Aartappels kos R15 per kilogram. 4 kg kos 4 × R15 = <strong>R60</strong>.']) +
      ex("Maak 'n resep groter of kleiner", ["'n Resep vir 5 mense gebruik 200 g pasta. Vir 20 mense: <span class=\"math\">20 ÷ 5 = 4</span>, so jy het 4 keer soveel nodig: <span class=\"math\">4 × 200 = 800</span> <strong>g</strong>.", 'Vir 1 mens het jy 5 keer minder nodig: <span class=\"math\">200 ÷ 5 = 40</span> <strong>g</strong>.']) +
      sim('g5-s702', S.s702, L, m) + tip('Kombuisskale wys gram; badkamerskale wys kilogram. Lees die merke tussen die getalle mooi.');
  },
  qs: [
    { en: '1 kg = ? g', af: '1 kg = ? g', a: '1 000', lv: 'K', h: ['Kilo means a thousand.', 'Kilo beteken duisend.'], s: same('1 kg = 1 000 g') },
    { en: '6 380 g is the same as …', af: '6 380 g is dieselfde as …', o: [['6 kg 380 g', '63 kg 80 g', '638 kg', '6 kg 38 g'], ['6 kg 380 g', '63 kg 80 g', '638 kg', '6 kg 38 g']], a: 0, lv: 'R', h: ['Every 1 000 g makes 1 kg.', 'Elke 1 000 g maak 1 kg.'], s: same('6 380 = 6 000 + 380 → 6 kg 380 g') },
    { en: '3 ¾ kg = ? g', af: '3 ¾ kg = ? g', a: '3 750', lv: 'R', h: ['¼ kg = 250 g, so ¾ kg = 750 g.', '¼ kg = 250 g, so ¾ kg = 750 g.'], s: same('3 000 + 750 = 3 750') },
    { en: 'Which unit would you use for the mass of a bag of potatoes?', af: "Watter eenheid sal jy vir die massa van 'n sak aartappels gebruik?", o: [['g', 'kg', 'mℓ', 'km'], ['g', 'kg', 'mℓ', 'km']], a: 1, lv: 'K', h: ['A bag of potatoes is quite heavy.', "'n Sak aartappels is taamlik swaar."], s: [['Heavy things are measured in kilograms (e.g. 7 kg).'], ['Swaar goed word in kilogram gemeet (bv. 7 kg).']] },
    { en: 'Which is the heaviest?', af: 'Watter een is die swaarste?', o: [['1 ½ kg', '1 450 g', '1 kg 600 g', '1 050 g'], ['1 ½ kg', '1 450 g', '1 kg 600 g', '1 050 g']], a: 2, lv: 'C', h: ['Write them all in grams.', 'Skryf hulle almal in gram.'], s: same('1 500 g; 1 450 g; 1 600 g; 1 050 g → 1 kg 600 g') },
    { en: 'A bag of flour has "3,5 kg" printed on it. How many grams of flour is that?', af: "'n Sak meel het \"3,5 kg\" daarop gedruk. Hoeveel gram meel is dit?", a: '3 500', lv: 'C', h: ['3,5 kg means 3 ½ kg.', '3,5 kg beteken 3 ½ kg.'], s: same('3 ½ kg = 3 000 g + 500 g = 3 500 g') },
    { en: 'Tomatoes cost R18 per kilogram. How much do 3 kg cost, in rand?', af: 'Tamaties kos R18 per kilogram. Hoeveel kos 3 kg, in rand?', a: '54', lv: 'R', h: ['3 kilograms, each R18.', '3 kilogram, elk R18.'], s: same('3 × R18 = R54') },
    { en: 'A recipe for 4 people uses 250 g of rice. How many grams of rice are needed for 12 people?', af: "'n Resep vir 4 mense gebruik 250 g rys. Hoeveel gram rys is nodig vir 12 mense?", a: '750', lv: 'P', h: ['12 people is 3 times as many as 4.', '12 mense is 3 keer soveel as 4.'], s: same('12 ÷ 4 = 3; 3 × 250 g = 750 g') }
  ],
  wb: {
    en: [{ t: 'Convert.', p: ['3 kg = ? g', '6 500 g = ? kg ? g', '1 ¼ kg = ? g', '2,5 kg = ? g'], m: [1, 1, 1, 1] },
      { t: 'Write from the heaviest to the lightest: 2 kg 50 g; 2 ½ kg; 2 300 g; 1 950 g', p: [''], m: [2] },
      { t: 'Apples cost R24 per kilogram. What do these cost?', p: ['3 kg', '½ kg'], m: [1, 1] },
      { t: 'A recipe for 6 muffins uses 150 g of flour. How much flour is needed for:', p: ['18 muffins?', '2 muffins?'], m: [2, 2] }],
    af: [{ t: 'Skakel om.', p: ['3 kg = ? g', '6 500 g = ? kg ? g', '1 ¼ kg = ? g', '2,5 kg = ? g'], m: [1, 1, 1, 1] },
      { t: 'Skryf van die swaarste tot die ligste: 2 kg 50 g; 2 ½ kg; 2 300 g; 1 950 g', p: [''], m: [2] },
      { t: 'Appels kos R24 per kilogram. Wat kos hierdie?', p: ['3 kg', '½ kg'], m: [1, 1] },
      { t: "'n Resep vir 6 muffins gebruik 150 g meel. Hoeveel meel is nodig vir:", p: ['18 muffins?', '2 muffins?'], m: [2, 2] }],
    ans: [['3 000 g', '', ''], ['6 kg 500 g', '', ''], ['1 250 g', '1 000 + 250', '1 000 + 250'], ['2 500 g', '2,5 kg = 2 ½ kg', '2,5 kg = 2 ½ kg'],
      ['2 ½ kg; 2 300 g; 2 kg 50 g; 1 950 g', '2 500 g; 2 300 g; 2 050 g; 1 950 g', '2 500 g; 2 300 g; 2 050 g; 1 950 g'],
      ['R72', '3 × R24', '3 × R24'], ['R12', 'half of R24', 'helfte van R24'],
      ['450 g', '18 ÷ 6 = 3; 3 × 150 g', '18 ÷ 6 = 3; 3 × 150 g'], ['50 g', '6 ÷ 2 = 3; 150 g ÷ 3', '6 ÷ 2 = 3; 150 g ÷ 3']]
  }
});

/* ───────────── 703 Capacity ───────────── */
T.push({
  id: 703, name: { en: 'Capacity', af: 'Inhoudsmaat' }, full: { en: 'Capacity: millilitres and litres', af: 'Inhoudsmaat: milliliter en liter' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { dec: ',', ask: 'Tap the containers in order: the one that holds the least first.', good: 'Correct order!', bad: 'Not quite. Change them all to millilitres to compare:' }
      : { dec: ',', ask: 'Tik op die houers in volgorde: die een wat die minste hou, eerste.', good: 'Korrekte volgorde!', bad: 'Nie heeltemal nie. Skakel hulle almal na milliliter om om te vergelyk:' };
    const m = `<h4>🎮 ${en ? 'Least to Most' : 'Minste tot Meeste'}</h4><p class="how">${en ? 'The labels use different units. The pictures do not show the size: read the labels.' : 'Die etikette gebruik verskillende eenhede. Die prente wys nie die grootte nie: lees die etikette.'}</p><div class="g4-row" data-k="cards" style="flex-wrap:wrap;justify-content:center"></div><div class="g4-row"><button class="g4-btn ghost" data-k="clear">${en ? 'Start again' : 'Begin weer'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('kettle', '<strong>Capacity</strong> is how much a container can hold. Small amounts are measured in <strong>millilitres (mℓ)</strong>; bigger amounts in <strong>litres (ℓ)</strong>. <strong>1 ℓ = 1 000 mℓ</strong>.') +
      def('Writing capacities', 'We write 5 ℓ, 250 mℓ, 2 ℓ 80 mℓ or 2 ¾ ℓ. A bottle marked <strong>1,5 ℓ</strong> holds 1 ½ ℓ = 1 500 mℓ. A tall container does not always hold more than a short, wide one.') +
      ex('Reading a jug and converting', [S.jug(700, 1000, 'jug') + 'Each small mark is 100 mℓ. The water is 2 marks above 500 mℓ: <strong>700 mℓ</strong>.', '3 750 mℓ = <strong>3 ℓ 750 mℓ</strong>; 4 ½ ℓ = <strong>4 500 mℓ</strong>.', 'Mix juice 1 part to 4 parts water: 200 mℓ juice needs 4 × 200 = <strong>800 mℓ</strong> water.']) +
      ex('How many glasses can you fill?', ['You pour 3 ℓ of water into glasses of 500 mℓ. Use the same unit first: 3 ℓ = 3 000 mℓ.', 'Then divide: <span class=\"math\">3 000 ÷ 500 = 6</span>. You can fill <strong>6 glasses</strong>.']) +
      sim('g5-s703', S.s703, L, m) + tip('To compare, change everything to millilitres: ¾ ℓ = 750 mℓ, 1 ℓ 80 mℓ = 1 080 mℓ.')
      : hero('kettle', "<strong>Inhoudsmaat</strong> is hoeveel 'n houer kan hou. Klein hoeveelhede word in <strong>milliliter (mℓ)</strong> gemeet; groter hoeveelhede in <strong>liter (ℓ)</strong>. <strong>1 ℓ = 1 000 mℓ</strong>.") +
      def('Inhoudsmaat skryf', "Ons skryf 5 ℓ, 250 mℓ, 2 ℓ 80 mℓ of 2 ¾ ℓ. 'n Bottel gemerk <strong>1,5 ℓ</strong> hou 1 ½ ℓ = 1 500 mℓ. 'n Hoë houer hou nie altyd meer as 'n kort, wye een nie.") +
      ex("'n Maatbeker lees en omskakel", [S.jug(700, 1000, 'maatbeker') + 'Elke klein merk is 100 mℓ. Die water is 2 merke bo 500 mℓ: <strong>700 mℓ</strong>.', '3 750 mℓ = <strong>3 ℓ 750 mℓ</strong>; 4 ½ ℓ = <strong>4 500 mℓ</strong>.', 'Meng sap 1 deel tot 4 dele water: 200 mℓ sap het 4 × 200 = <strong>800 mℓ</strong> water nodig.']) +
      ex('Hoeveel glase kan jy vol maak?', ['Jy gooi 3 ℓ water in glase van 500 mℓ. Gebruik eers dieselfde eenheid: 3 ℓ = 3 000 mℓ.', 'Deel dan: <span class=\"math\">3 000 ÷ 500 = 6</span>. Jy kan <strong>6 glase</strong> vol maak.']) +
      sim('g5-s703', S.s703, L, m) + tip('Om te vergelyk, skakel alles na milliliter om: ¾ ℓ = 750 mℓ, 1 ℓ 80 mℓ = 1 080 mℓ.');
  },
  qs: [
    { en: '1 ℓ = ? mℓ', af: '1 ℓ = ? mℓ', a: '1 000', lv: 'K', h: ['Milli means a thousandth.', 'Milli beteken \'n duisendste.'], s: same('1 ℓ = 1 000 mℓ') },
    { en: '2 640 mℓ is the same as …', af: '2 640 mℓ is dieselfde as …', o: [['2 ℓ 640 mℓ', '26 ℓ 40 mℓ', '264 ℓ', '2 ℓ 64 mℓ'], ['2 ℓ 640 mℓ', '26 ℓ 40 mℓ', '264 ℓ', '2 ℓ 64 mℓ']], a: 0, lv: 'R', h: ['Every 1 000 mℓ makes 1 ℓ.', 'Elke 1 000 mℓ maak 1 ℓ.'], s: same('2 640 = 2 000 + 640 → 2 ℓ 640 mℓ') },
    { en: '6 ½ ℓ = ? mℓ', af: '6 ½ ℓ = ? mℓ', a: '6 500', lv: 'R', h: ['½ ℓ = 500 mℓ', '½ ℓ = 500 mℓ'], s: same('6 000 + 500 = 6 500') },
    { en: 'How much water is in the jug, in mℓ?' + S.jug(600, 1000, 'jug'), af: 'Hoeveel water is in die maatbeker, in mℓ?' + S.jug(600, 1000, 'maatbeker'), a: '600', lv: 'R', h: ['Each small mark is 100 mℓ.', 'Elke klein merk is 100 mℓ.'], s: same('500 + 100 = 600') },
    { en: 'Which bottle holds the most?', af: 'Watter bottel hou die meeste?', o: [['1,5 ℓ', '1 450 mℓ', '1 ℓ 80 mℓ', '1 ¼ ℓ'], ['1,5 ℓ', '1 450 mℓ', '1 ℓ 80 mℓ', '1 ¼ ℓ']], a: 0, lv: 'C', h: ['Write them all in millilitres. 1,5 ℓ = 1 ½ ℓ.', 'Skryf hulle almal in milliliter. 1,5 ℓ = 1 ½ ℓ.'], s: same('1 500 mℓ; 1 450 mℓ; 1 080 mℓ; 1 250 mℓ → 1,5 ℓ') },
    { en: 'Which unit would you use for a dose of cough medicine?', af: "Watter eenheid sal jy vir 'n dosis hoesmedisyne gebruik?", o: [['mℓ', 'ℓ', 'kg', 'km'], ['mℓ', 'ℓ', 'kg', 'km']], a: 0, lv: 'K', h: ['It fits in a teaspoon.', "Dit pas in 'n teelepel."], s: [['A teaspoon holds about 5 mℓ.'], ["'n Teelepel hou omtrent 5 mℓ."]] },
    { en: 'A 2 ℓ bottle of juice is poured into glasses that hold 250 mℓ each. How many glasses can be filled?', af: "'n 2 ℓ-bottel sap word in glase gegooi wat elk 250 mℓ hou. Hoeveel glase kan vol gemaak word?", a: '8', lv: 'C', h: ['Change 2 ℓ to millilitres first.', 'Skakel eers 2 ℓ na milliliter om.'], s: same('2 ℓ = 2 000 mℓ; 2 000 ÷ 250 = 8') },
    { en: 'Cool-drink syrup is mixed 1 part syrup to 4 parts water. How many mℓ of water are needed for 300 mℓ of syrup?', af: 'Koeldrankstroop word 1 deel stroop tot 4 dele water gemeng. Hoeveel mℓ water is nodig vir 300 mℓ stroop?', a: '1 200', lv: 'P', h: ['For every 1 part syrup, use 4 parts water.', 'Vir elke 1 deel stroop, gebruik 4 dele water.'], s: same('4 × 300 = 1 200') }
  ],
  wb: {
    en: [{ t: 'Convert.', p: ['5 ℓ = ? mℓ', '2 080 mℓ = ? ℓ ? mℓ', '¾ ℓ = ? mℓ', '1,5 ℓ = ? mℓ'], m: [1, 1, 1, 1] },
      { t: 'A 1 ℓ bottle of milk is poured into cups of 200 mℓ. How many cups can be filled?', p: [''], m: [2] },
      { t: 'Juice is mixed 1 part concentrate to 4 parts water.', p: ['How much water is needed for 250 mℓ concentrate?', 'How much juice is that altogether? Write it in ℓ and mℓ.'], m: [1, 2] },
      { t: 'Thabo says a tall glass always holds more than a short glass. Is he right? Explain.', p: [''], m: [2] }],
    af: [{ t: 'Skakel om.', p: ['5 ℓ = ? mℓ', '2 080 mℓ = ? ℓ ? mℓ', '¾ ℓ = ? mℓ', '1,5 ℓ = ? mℓ'], m: [1, 1, 1, 1] },
      { t: "'n 1 ℓ-bottel melk word in koppies van 200 mℓ gegooi. Hoeveel koppies kan vol gemaak word?", p: [''], m: [2] },
      { t: 'Sap word 1 deel konsentraat tot 4 dele water gemeng.', p: ['Hoeveel water is nodig vir 250 mℓ konsentraat?', 'Hoeveel sap is dit altesaam? Skryf dit in ℓ en mℓ.'], m: [1, 2] },
      { t: "Thabo sê 'n hoë glas hou altyd meer as 'n kort glas. Is hy reg? Verduidelik.", p: [''], m: [2] }],
    ans: [['5 000 mℓ', '', ''], ['2 ℓ 80 mℓ', '', ''], ['750 mℓ', '', ''], ['1 500 mℓ', '1,5 ℓ = 1 ½ ℓ', '1,5 ℓ = 1 ½ ℓ'],
      ['5', '1 000 ÷ 200', '1 000 ÷ 200'],
      ['1 000 mℓ', '4 × 250', '4 × 250'], ['1 ℓ 250 mℓ', '250 + 1 000 = 1 250 mℓ', '250 + 1 000 = 1 250 mℓ'],
      ['✗', 'no: a short, wide glass can hold more than a tall, thin one; the width matters too', "nee: 'n kort, wye glas kan meer hou as 'n hoë, smal een; die wydte tel ook"]]
  }
});

/* ───────────── 704 Temperature ───────────── */
T.push({
  id: 704, name: { en: 'Temperature', af: 'Temperatuur' }, full: { en: 'Temperature in degrees Celsius', af: 'Temperatuur in grade Celsius' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { morning: '08:00', afternoon: '14:00', ask: 'Read both thermometers, then work out how much warmer it got.', good: (a, b, d) => 'Correct! ' + b + ' − ' + a + ' = ' + d + ' °C warmer.', badRead: 'Check your readings: each small mark is 1 °C. Count up from the nearest number.', badDiff: (a, b) => 'Your readings are right. The difference is the bigger temperature minus the smaller one.' }
      : { morning: '08:00', afternoon: '14:00', ask: 'Lees albei termometers, en bereken dan hoeveel warmer dit geword het.', good: (a, b, d) => 'Reg! ' + b + ' − ' + a + ' = ' + d + ' °C warmer.', badRead: 'Kyk weer na jou lesings: elke klein merk is 1 °C. Tel op van die naaste getal.', badDiff: (a, b) => 'Jou lesings is reg. Die verskil is die groter temperatuur min die kleiner een.' };
    const m = `<h4>🎮 ${en ? 'Morning and Afternoon' : 'Oggend en Middag'}</h4><p class="how">${en ? 'Two thermometers in the same place, at 08:00 and at 14:00.' : 'Twee termometers op dieselfde plek, om 08:00 en om 14:00.'}</p><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 370" style="max-width:320px" role="img" aria-label="${en ? 'two thermometers' : 'twee termometers'}"></svg></div><div class="g4-row" style="font-size:19px;align-items:center"><span style="white-space:nowrap">08:00: ${inp('a', 56, en ? 'morning temperature' : 'oggendtemperatuur')} °C</span> <span style="white-space:nowrap">14:00: ${inp('b', 56, en ? 'afternoon temperature' : 'middagtemperatuur')} °C</span></div><div class="g4-row" style="font-size:19px;align-items:center">${en ? 'Difference' : 'Verskil'}: ${inp('d', 60, en ? 'difference' : 'verskil')} °C</div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('ice-cubes', 'A <strong>thermometer</strong> measures how hot or cold something is, in <strong>degrees Celsius (°C)</strong>. The liquid in the tube rises when it gets warmer.') +
      def('Temperatures to remember', 'Pure water freezes at <strong>0 °C</strong> and boils at <strong>100 °C</strong>. A healthy person\'s body is about <strong>37 °C</strong>. A warm summer day is about 30 °C; a cold winter morning about 5 °C.') +
      ex('Reading a thermometer', [S.thermo(23, 'thermometer') + 'The numbers go up in tens. Each small mark is 1 °C. The red line is 3 marks above 20: <strong>23 °C</strong>.', 'At 08:00 it was 9 °C; at 14:00 it was 26 °C. It got 26 − 9 = <strong>17 °C</strong> warmer.']) +
      sim('g5-s704', S.s704, L, m) + tip('Read with your eye level with the top of the red line, and check what one small mark stands for.')
      : hero('ice-cubes', "'n <strong>Termometer</strong> meet hoe warm of koud iets is, in <strong>grade Celsius (°C)</strong>. Die vloeistof in die buis styg as dit warmer word.") +
      def('Temperature om te onthou', "Suiwer water vries by <strong>0 °C</strong> en kook by <strong>100 °C</strong>. 'n Gesonde mens se liggaam is omtrent <strong>37 °C</strong>. 'n Warm somersdag is omtrent 30 °C; 'n koue wintersoggend omtrent 5 °C.") +
      ex("'n Termometer lees", [S.thermo(23, 'termometer') + 'Die getalle gaan op in tiene. Elke klein merk is 1 °C. Die rooi lyn is 3 merke bo 20: <strong>23 °C</strong>.', 'Om 08:00 was dit 9 °C; om 14:00 was dit 26 °C. Dit het 26 − 9 = <strong>17 °C</strong> warmer geword.']) +
      sim('g5-s704', S.s704, L, m) + tip('Lees met jou oog gelyk met die bopunt van die rooi lyn, en kyk wat een klein merk beteken.');
  },
  qs: [
    { en: 'What temperature does the thermometer show, in °C?' + S.thermo(18, 'thermometer'), af: 'Watter temperatuur wys die termometer, in °C?' + S.thermo(18, 'termometer'), a: '18', lv: 'R', h: ['Each small mark is 1 °C.', 'Elke klein merk is 1 °C.'], s: [['The red line is 8 small marks above 10.', '10 + 8 = 18 °C'], ['Die rooi lyn is 8 klein merke bo 10.', '10 + 8 = 18 °C']] },
    { en: 'At what temperature does pure water boil?', af: 'By watter temperatuur kook suiwer water?', o: [['0 °C', '37 °C', '50 °C', '100 °C'], ['0 °C', '37 °C', '50 °C', '100 °C']], a: 3, lv: 'K', h: ['It is the hottest of these.', 'Dit is die warmste van hierdie.'], s: [['Pure water boils at 100 °C.'], ['Suiwer water kook by 100 °C.']] },
    { en: 'At what temperature does pure water freeze?', af: 'By watter temperatuur vries suiwer water?', o: [['0 °C', '10 °C', '37 °C', '100 °C'], ['0 °C', '10 °C', '37 °C', '100 °C']], a: 0, lv: 'K', h: ['Ice forms.', 'Ys vorm.'], s: [['Pure water freezes at 0 °C.'], ['Suiwer water vries by 0 °C.']] },
    { en: 'What is the normal body temperature of a healthy person?', af: "Wat is die normale liggaamstemperatuur van 'n gesonde mens?", o: [['25 °C', '37 °C', '47 °C', '100 °C'], ['25 °C', '37 °C', '47 °C', '100 °C']], a: 1, lv: 'K', h: ['A little warmer than a hot summer day.', "'n Bietjie warmer as 'n warm somersdag."], s: [['About 37 °C. Above that, you may have a fever.'], ['Omtrent 37 °C. Bo dit het jy dalk koors.']] },
    { en: 'In the morning it was 7 °C. In the afternoon it was 23 °C. How many degrees warmer was the afternoon?', af: 'In die oggend was dit 7 °C. In die middag was dit 23 °C. Hoeveel grade warmer was die middag?', a: '16', lv: 'R', h: ['Subtract the smaller temperature from the bigger one.', 'Trek die kleiner temperatuur van die groter een af.'], s: same('23 − 7 = 16') },
    { en: 'What is the most likely temperature of a cup of hot tea?', af: "Wat is die waarskynlikste temperatuur van 'n koppie warm tee?", o: [['7 °C', '20 °C', '70 °C', '170 °C'], ['7 °C', '20 °C', '70 °C', '170 °C']], a: 2, lv: 'C', h: ['It is hot, but not boiling.', 'Dit is warm, maar kook nie.'], s: [['Hotter than body temperature (37 °C) but cooler than boiling water (100 °C): about 70 °C.'], ['Warmer as liggaamstemperatuur (37 °C) maar koeler as kookwater (100 °C): omtrent 70 °C.']] },
    { en: 'The temperature rises by 8 °C from what this thermometer shows. What is the temperature then, in °C?' + S.thermo(27, 'thermometer'), af: 'Die temperatuur styg met 8 °C van wat hierdie termometer wys. Wat is die temperatuur dan, in °C?' + S.thermo(27, 'termometer'), a: '35', lv: 'C', h: ['Read the thermometer first, then add 8.', 'Lees eers die termometer, en tel dan 8 by.'], s: same('27 + 8 = 35') },
    { en: 'One day it was 19 °C in Cape Town, 34 °C in Upington and 27 °C in Bloemfontein. How many degrees warmer was the warmest town than the coolest town?', af: 'Op een dag was dit 19 °C in Kaapstad, 34 °C in Upington en 27 °C in Bloemfontein. Hoeveel grade warmer was die warmste dorp as die koelste dorp?', a: '15', lv: 'P', h: ['Find the highest and the lowest temperature first.', 'Kry eers die hoogste en die laagste temperatuur.'], s: same('34 − 19 = 15') }
  ],
  wb: {
    en: [{ t: 'Write the temperature in °C.', p: ['Pure water freezes at …', 'Pure water boils at …', 'A healthy body is about …'], m: [1, 1, 1] },
      { t: 'The table shows the lowest and highest temperatures on three days: Monday 8 °C and 21 °C; Tuesday 11 °C and 26 °C; Wednesday 6 °C and 19 °C.', p: ['What was the difference on Monday?', 'What was the difference on Tuesday?', 'What was the difference on Wednesday?', 'What was the highest temperature of the three days?'], m: [1, 1, 1, 1] },
      { t: 'Estimate the temperature of each in °C.', p: ['a cold drink straight from the fridge', 'warm bath water'], m: [1, 1] }],
    af: [{ t: 'Skryf die temperatuur in °C.', p: ['Suiwer water vries by …', 'Suiwer water kook by …', "'n Gesonde liggaam is omtrent …"], m: [1, 1, 1] },
      { t: 'Die tabel wys die laagste en hoogste temperature op drie dae: Maandag 8 °C en 21 °C; Dinsdag 11 °C en 26 °C; Woensdag 6 °C en 19 °C.', p: ['Wat was die verskil op Maandag?', 'Wat was die verskil op Dinsdag?', 'Wat was die verskil op Woensdag?', 'Wat was die hoogste temperatuur van die drie dae?'], m: [1, 1, 1, 1] },
      { t: 'Skat die temperatuur van elkeen in °C.', p: ["'n koue koeldrank reg uit die yskas", 'warm badwater'], m: [1, 1] }],
    ans: [['0 °C', '', ''], ['100 °C', '', ''], ['37 °C', '', ''],
      ['13 °C', '21 − 8', '21 − 8'], ['15 °C', '26 − 11', '26 − 11'], ['13 °C', '19 − 6', '19 − 6'], ['26 °C', 'Tuesday', 'Dinsdag'],
      ['± 5 °C', 'anything from about 2 °C to 8 °C', 'enigiets van omtrent 2 °C tot 8 °C'], ['± 40 °C', 'anything from about 35 °C to 45 °C', 'enigiets van omtrent 35 °C tot 45 °C']]
  }
});

writeChapter(7, { en: 'Length, Mass, Capacity and Temperature', af: 'Lengte, Massa, Inhoudsmaat en Temperatuur' }, T, process.argv[2] || OUT_DEFAULT);
