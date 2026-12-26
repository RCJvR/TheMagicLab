// Grade 6 Math Magician, Chapter 15: Length, mass, capacity and temperature (one bilingual source). Run: node scripts/math-gr6/gen_ch15.js
// CAPS 2011 Gr 6 (4.1 to 4.5): mm/cm/m/km, g/kg, mℓ/ℓ/kℓ (new), conversions to 2 decimal places, scales with unnumbered marks, °C with a decimal.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch15.js');
const { d } = require('./sims_ch12.js');
const { ruler, dial, jug, therm, inp } = S;
const T = [];
const st = () => '<div data-k="st"></div>';
const tbl = rows => `<table style="border-collapse:collapse;margin:8px 0">${rows.map(r => `<tr>${r.map(c => `<td style="border:1px solid currentColor;padding:5px 10px;font-weight:700">${c}</td>`).join('')}</tr>`).join('')}</table>`;

/* ───────────── 1501 Length ───────────── */
T.push(topic({
  id: 1501, name: ['Length', 'Lengte'], full: ['Measuring length in mm, cm, m and km', 'Lengte meet in mm, cm, m en km'],
  sticker: 'caterpillar',
  intro: ['How long is this caterpillar? It is between 4 cm and 5 cm. To be exact, you must read the <strong>millimetres</strong> too.',
    'Hoe lank is hierdie ruspe? Dit is tussen 4 cm en 5 cm. Om presies te wees, moet jy ook die <strong>millimeters</strong> lees.'],
  def: [[['Units of length', tbl([['1 cm = 10 mm'], ['1 m = 100 cm'], ['1 m = 1 000 mm'], ['1 km = 1 000 m']]) + 'Choose a unit that fits: the thickness of a coin in <strong>mm</strong>, a pencil in <strong>cm</strong>, a classroom in <strong>m</strong> and the road to the next town in <strong>km</strong>.' + '<br>Part of a kilometre: 1 1/4 km = 1 000 m + 250 m = 1 250 m, because a quarter of 1 000 m is 250 m.'],
    ['Eenhede van lengte', tbl([['1 cm = 10 mm'], ['1 m = 100 cm'], ['1 m = 1 000 mm'], ['1 km = 1 000 m']]) + 'Kies \'n eenheid wat pas: die dikte van \'n muntstuk in <strong>mm</strong>, \'n potlood in <strong>cm</strong>, \'n klaskamer in <strong>m</strong> en die pad na die volgende dorp in <strong>km</strong>.' + '<br>Deel van \'n kilometer: 1 1/4 km = 1 000 m + 250 m = 1 250 m, want \'n kwart van 1 000 m is 250 m.']],
  [['Read a ruler', ruler(0, 47) + 'The strip ends at the 7th small mark after 4 cm. Every small mark is 1 mm.<br>The length is 4 cm 7 mm = <strong>47 mm = 4,7 cm</strong>.'],
    ['Lees \'n liniaal', ruler(0, 47) + 'Die strook eindig by die 7de klein merkie ná 4 cm. Elke klein merkie is 1 mm.<br>Die lengte is 4 cm 7 mm = <strong>47 mm = 4,7 cm</strong>.']]],
  ex: [[['The strip does not start at 0', [ruler(20, 63), 'It starts at 20 mm and ends at 63 mm.', 'Subtract: 63 − 20 = 43. The length is 43 mm or 4,3 cm.']], ['Die strook begin nie by 0 nie', [ruler(20, 63), 'Dit begin by 20 mm en eindig by 63 mm.', 'Trek af: 63 − 20 = 43. Die lengte is 43 mm of 4,3 cm.']]],
  [['Add lengths', ['A plank is 2,4 m long. You need another piece of 85 cm. How long are they together?', 'Use the same unit: 85 cm = 0,85 m', '2,40 + 0,85 = 3,25 m']], ['Tel lengtes op', ['\'n Plank is 2,4 m lank. Jy het nog \'n stuk van 85 cm nodig. Hoe lank is hulle saam?', 'Gebruik dieselfde eenheid: 85 cm = 0,85 m', '2,40 + 0,85 = 3,25 m']]]],
  title: ['Read the Ruler', 'Lees die liniaal'],
  how: ['How long is the orange strip? Look where it starts and where it ends.', 'Hoe lank is die oranje strook? Kyk waar dit begin en waar dit eindig.'],
  mk: st,
  L: {
    en: { gen: S.g1501, ruler, inp, d, show: (x, L) => L.ruler(x.s, x.e) + L.inp(0, 'Length in millimetres', 'mm') + L.inp(1, 'Length in centimetres', 'cm'), ask: 'Every small mark is 1 mm.', err: (i, x) => i ? 'The millimetres are right. 10 mm = 1 cm, so divide by 10.' : x.s ? `The strip starts at ${x.s} mm. Subtract that from the number where it ends.` : 'Read the last centimetre before the end. Then count the small marks after it.', ok: (x, L) => `Correct! ${x.e - x.s} mm = ${L.d(x.w[1])} cm` },
    af: { gen: S.g1501, ruler, inp, d, show: (x, L) => L.ruler(x.s, x.e) + L.inp(0, 'Lengte in millimeter', 'mm') + L.inp(1, 'Lengte in sentimeter', 'cm'), ask: 'Elke klein merkie is 1 mm.', err: (i, x) => i ? 'Die millimeters is reg. 10 mm = 1 cm, so deel deur 10.' : x.s ? `Die strook begin by ${x.s} mm. Trek dit af van die getal waar dit eindig.` : 'Lees die laaste sentimeter voor die einde. Tel dan die klein merkies daarna.', ok: (x, L) => `Reg! ${x.e - x.s} mm = ${L.d(x.w[1])} cm` }
  },
  fn: S.multi,
  tip: ['Remember sizes from your own body: a fingernail is about 1 cm wide, and a big step is about 1 m.', 'Onthou groottes van jou eie lyf: \'n vingernael is omtrent 1 cm breed, en \'n groot tree is omtrent 1 m.'],
  qs: [
    Q('Which unit is best for the thickness of a coin?', 'Watter eenheid is die beste vir die dikte van \'n muntstuk?', 0, 'K', ['A coin is thinner than 1 cm.', '\'n Muntstuk is dunner as 1 cm.'], ['A coin is about 2 mm thick.', '\'n Muntstuk is omtrent 2 mm dik.'], ['mm', 'cm', 'm', 'km']),
    Q('How long is the strip in millimetres?' + ruler(0, 58), 'Hoe lank is die strook in millimeter?' + ruler(0, 58), '58', 'K', ['5 cm and 8 small marks', '5 cm en 8 klein merkies'], '50 + 8 = 58', undefined, ['58 mm']),
    Q('How long is the strip in centimetres?' + ruler(10, 45), 'Hoe lank is die strook in sentimeter?' + ruler(10, 45), '3,5', 'R', ['It does not start at 0.', 'Dit begin nie by 0 nie.'], '4,5 − 1 = 3,5', undefined, ['3,5 cm']),
    Q('Which length is equal to 2 3/4 km?', 'Watter lengte is gelyk aan 2 3/4 km?', 3, 'R', ['3/4 of 1 000 m is 750 m.', '3/4 van 1 000 m is 750 m.'], '2 000 + 750 = 2 750 m', ['234 m', '2 340 m', '2 075 m', '2 750 m']),
    Q('A table is 1,6 m long. How many centimetres is that?', '\'n Tafel is 1,6 m lank. Hoeveel sentimeter is dit?', '160', 'R', ['1 m = 100 cm', '1 m = 100 cm'], '1,6 × 100 = 160', undefined, ['160 cm']),
    Q('Which list goes from the shortest to the longest?', 'Watter lys gaan van die kortste na die langste?', 1, 'C', ['Change everything to centimetres.', 'Verander alles na sentimeter.'], ['85 mm = 8,5 cm; 0,8 m = 80 cm; 0,09 km = 90 m', '85 mm = 8,5 cm; 0,8 m = 80 cm; 0,09 km = 90 m'], ['0,09 km; 0,8 m; 85 mm', '85 mm; 0,8 m; 0,09 km', '0,8 m; 85 mm; 0,09 km', '0,8 m; 0,09 km; 85 mm']),
    Q('You cut 45 cm from a rope of 2 m. How many metres are left?', 'Jy sny 45 cm van \'n tou van 2 m af. Hoeveel meter bly oor?', '1,55', 'C', ['45 cm = 0,45 m', '45 cm = 0,45 m'], '2,00 − 0,45 = 1,55', undefined, ['1,55 m']),
    Q('Kabelo walks 850 m to school and the same way back, 5 days a week. How many kilometres does Kabelo walk in a week?', 'Kabelo stap 850 m skool toe en dieselfde pad terug, 5 dae per week. Hoeveel kilometer stap Kabelo in \'n week?', '8,5', 'P', ['There are 10 trips of 850 m.', 'Daar is 10 ritte van 850 m.'], '850 × 10 = 8 500; 8 500 ÷ 1 000 = 8,5', undefined, ['8,5 km'])
  ],
  wb: [
    ['Write the length of each strip in mm and in cm.', 'Skryf die lengte van elke strook in mm en in cm.', [[ruler(0, 36, 320), null, 2, '36 mm; 3,6 cm'], [ruler(30, 72, 320), null, 2, '42 mm; 4,2 cm', '72 − 30 = 42']]],
    ['Which unit would you use?', 'Watter eenheid sal jy gebruik?', [['the height of a door', 'die hoogte van \'n deur', 1, 'm (or cm)', undefined], ['the distance from Durban to Johannesburg', 'die afstand van Durban na Johannesburg', 1, 'km'], ['the length of an ant', 'die lengte van \'n mier', 1, 'mm']].map(r => r[3] === 'm (or cm)' ? [r[0], r[1], r[2], ['m (or cm)', 'm (of cm)']] : r)],
    ['Three pieces of wire are 1,25 m, 80 cm and 2 m long. What is the total length in metres?', 'Drie stukke draad is 1,25 m, 80 cm en 2 m lank. Wat is die totale lengte in meter?', [['', '', 3, '4,05 m', '1,25 + 0,80 + 2 = 4,05']]]
  ]
}));

/* ───────────── 1502 Mass ───────────── */
const rL = (en, fig, small, big, o) => ({ gen: S.gRead, fig, inp, d, show: new Function('x', 'L', `return L.fig(x.v, x.max, x.big, x.parts) + L.inp(0, ${JSON.stringify(o.space)}, '${small}') + L.inp(1, ${JSON.stringify(o.read(small))}, '${small}') + L.inp(2, ${JSON.stringify(o.read(big))}, '${big}')`), ask: o.ask, err: new Function('i', 'x', 'L', `return [${o.e0}, ${o.e1}, ${o.e2}][i]`), ok: new Function('x', 'L', `return ${JSON.stringify(en ? 'Correct! ' : 'Reg! ')} + L.d(x.v * 100) + ' ${small} = ' + L.d(x.w[2]) + ' ${big}'`) });
const RE = (s, b) => ({ space: 'One small space is', read: u => 'Reading in ' + u, ask: 'First find out how much one small space is.', e0: `'From one number to the next is ' + L.d(x.big * 100) + ' ${s}. Count the small spaces between them and divide.'`, e1: `'Start at the last number before the ${s === 'g' ? 'pointer' : 'top of the water'}. Count on in steps of ' + x.st + ' ${s}.'`, e2: `'1 000 ${s} = 1 ${b}. Divide the number of ${s} by 1 000.'` });
const RA = (s, b) => ({ space: 'Een klein spasie is', read: u => 'Lesing in ' + u, ask: 'Vind eers uit hoeveel een klein spasie is.', e0: `'Van een getal na die volgende is ' + L.d(x.big * 100) + ' ${s}. Tel die klein spasies tussen hulle en deel.'`, e1: `'Begin by die laaste getal voor die ${s === 'g' ? 'wyser' : 'boonste lyn van die water'}. Tel verder in stappe van ' + x.st + ' ${s}.'`, e2: `'1 000 ${s} = 1 ${b}. Deel die aantal ${s} deur 1 000.'` });
T.push(topic({
  id: 1502, name: ['Mass', 'Massa'], full: ['Measuring mass in grams and kilograms', 'Massa meet in gram en kilogram'],
  sticker: 'potato',
  intro: ['A bag of potatoes in the shop says 2,25 kg. The scale at the market shows 2 250 g. Is that the same? Let us find out.',
    '\'n Sak aartappels in die winkel sê 2,25 kg. Die skaal by die mark wys 2 250 g. Is dit dieselfde? Kom ons vind uit.'],
  def: [[['Grams and kilograms', tbl([['1 kg = 1 000 g'], ['½ kg = 0,5 kg = 500 g'], ['¼ kg = 0,25 kg = 250 g']]) + '2,25 kg = 2 kg + 0,25 kg = 2 000 g + 250 g = <strong>2 250 g</strong>'],
    ['Gram en kilogram', tbl([['1 kg = 1 000 g'], ['½ kg = 0,5 kg = 500 g'], ['¼ kg = 0,25 kg = 250 g']]) + '2,25 kg = 2 kg + 0,25 kg = 2 000 g + 250 g = <strong>2 250 g</strong>']],
  [['Read a scale', dial(2600, 4000, 1000, 5) + '1. From 2 kg to 3 kg is 1 000 g.<br>2. There are 5 small spaces, so one space is 1 000 ÷ 5 = 200 g.<br>3. The pointer is 3 spaces after 2 kg: 2 000 + 600 = <strong>2 600 g = 2,6 kg</strong>.'],
    ['Lees \'n skaal', dial(2600, 4000, 1000, 5) + '1. Van 2 kg tot 3 kg is 1 000 g.<br>2. Daar is 5 klein spasies, so een spasie is 1 000 ÷ 5 = 200 g.<br>3. Die wyser is 3 spasies ná 2 kg: 2 000 + 600 = <strong>2 600 g = 2,6 kg</strong>.']]],
  ex: [[['What is the mass of one tin?', ['A box with 12 equal tins has a mass of 5,4 kg. The empty box is 600 g.', 'Use grams: 5,4 kg = 5 400 g', 'The tins: 5 400 − 600 = 4 800 g', 'One tin: 4 800 ÷ 12 = 400 g']], ['Wat is die massa van een blikkie?', ['\'n Boks met 12 gelyke blikkies se massa is 5,4 kg. Die leë boks is 600 g.', 'Gebruik gram: 5,4 kg = 5 400 g', 'Die blikkies: 5 400 − 600 = 4 800 g', 'Een blikkie: 4 800 ÷ 12 = 400 g']]]],
  title: ['Read the Scale', 'Lees die skaal'],
  how: ['What is the mass? The small marks have no numbers.', 'Wat is die massa? Die klein merkies het nie getalle nie.'],
  mk: st,
  L: { en: rL(1, dial, 'g', 'kg', RE('g', 'kg')), af: rL(0, dial, 'g', 'kg', RA('g', 'kg')) },
  fn: S.multi,
  tip: ['Count the spaces, not the marks. If there are 4 marks between two numbers, there are 5 spaces.', 'Tel die spasies, nie die merkies nie. As daar 4 merkies tussen twee getalle is, is daar 5 spasies.'],
  qs: [
    Q('What mass can a loaf of bread have?', 'Watter massa kan \'n brood hê?', 2, 'K', ['1 kg is the mass of 1 litre of water.', '1 kg is die massa van 1 liter water.'], ['A loaf is a little lighter than 1 kg: 700 g.', '\'n Brood is \'n bietjie ligter as 1 kg: 700 g.'], ['7 g', '70 g', '700 g', '70 kg']),
    Q('How many grams are in 3,5 kg?', 'Hoeveel gram is in 3,5 kg?', '3 500', 'K', ['1 kg = 1 000 g', '1 kg = 1 000 g'], '3,5 × 1 000 = 3 500', undefined, ['3 500 g']),
    Q('What is the mass in grams?' + dial(650, 1000, 100, 2, 220), 'Wat is die massa in gram?' + dial(650, 1000, 100, 2, 220), '650', 'R', ['There are 2 spaces from 600 to 700.', 'Daar is 2 spasies van 600 tot 700.'], '100 ÷ 2 = 50; 600 + 50 = 650', undefined, ['650 g']),
    Q('What is the mass in kilograms?' + dial(3250, 4000, 1000, 4, 220), 'Wat is die massa in kilogram?' + dial(3250, 4000, 1000, 4, 220), 1, 'R', ['One small space is 1 000 ÷ 4.', 'Een klein spasie is 1 000 ÷ 4.'], '1 000 ÷ 4 = 250; 3 000 + 250 = 3 250 g = 3,25 kg', ['3,1 kg', '3,25 kg', '3,5 kg', '4,25 kg']),
    Q('Write 480 g in kilograms.', 'Skryf 480 g in kilogram.', '0,48', 'R', ['Divide by 1 000. It is less than 1 kg.', 'Deel deur 1 000. Dit is minder as 1 kg.'], '480 ÷ 1 000 = 0,48', undefined, ['0,48 kg', '0,480']),
    Q('Which is the heaviest?', 'Watter een is die swaarste?', 3, 'C', ['Change everything to grams.', 'Verander alles na gram.'], '1,05 kg = 1 050 g; 1,2 kg = 1 200 g; 1 1/4 kg = 1 250 g; 1 250 > 1 200', ['1,05 kg', '1 100 g', '1,2 kg', '1 1/4 kg']),
    Q('12 equal bags of sugar have a mass of 30 kg. What is the mass of one bag in kilograms?', '12 gelyke sakke suiker se massa is 30 kg. Wat is die massa van een sak in kilogram?', '2,5', 'C', ['30 kg = 30 000 g', '30 kg = 30 000 g'], '30 000 ÷ 12 = 2 500 g = 2,5 kg', undefined, ['2,5 kg', '2 1/2']),
    Q('A lift can carry 600 kg. Eight people with a mass of 68 kg each get in. How many more kilograms can the lift carry?', '\'n Hysbak kan 600 kg dra. Agt mense met \'n massa van 68 kg elk klim in. Hoeveel kilogram kan die hysbak nog dra?', '56', 'P', ['First work out the mass of the people.', 'Werk eers die massa van die mense uit.'], '8 × 68 = 544; 600 − 544 = 56', undefined, ['56 kg'])
  ],
  wb: [
    ['Write the mass in g and in kg.', 'Skryf die massa in g en in kg.', [[dial(350, 1000, 200, 4, 190), null, 2, '350 g; 0,35 kg', '200 ÷ 4 = 50'], [dial(1700, 2000, 500, 5, 190), null, 2, '1 700 g; 1,7 kg', '500 ÷ 5 = 100']]],
    ['Fill in the missing number.', 'Vul die ontbrekende getal in.', [['4,75 kg = □ g', null, 1, '4 750'], ['90 g = □ kg', null, 1, '0,09'], ['6 1/2 kg = □ g', null, 1, '6 500']]],
    ['A recipe for 6 people needs 750 g of flour. How many kilograms of flour do you need for 24 people?', '\'n Resep vir 6 mense het 750 g meel nodig. Hoeveel kilogram meel het jy vir 24 mense nodig?', [['', '', 3, '3 kg', '24 ÷ 6 = 4; 4 × 750 = 3 000 g']]]
  ]
}));

/* ───────────── 1503 Capacity and volume ───────────── */
T.push(topic({
  id: 1503, name: ['Capacity', 'Inhoudsmaat'], full: ['Capacity in millilitres, litres and kilolitres', 'Inhoudsmaat in milliliter, liter en kiloliter'],
  sticker: 'water',
  intro: ['A teaspoon holds 5 mℓ and a bath holds about 150 ℓ. But how do you write the water in a swimming pool? For such big amounts we use a new unit: the <strong>kilolitre</strong>.',
    '\'n Teelepel hou 5 mℓ en \'n bad hou omtrent 150 ℓ. Maar hoe skryf jy die water in \'n swembad? Vir sulke groot hoeveelhede gebruik ons \'n nuwe eenheid: die <strong>kiloliter</strong>.'],
  def: [[['Units of capacity', tbl([['1 ℓ = 1 000 mℓ'], ['1 kℓ = 1 000 ℓ']]) + '<strong>Capacity</strong> is how much a container can hold when it is full.<br><strong>Volume</strong> is how much is really in it now.<br>A 2 ℓ bottle can have a volume of only 500 mℓ of juice in it.'],
    ['Eenhede van inhoudsmaat', tbl([['1 ℓ = 1 000 mℓ'], ['1 kℓ = 1 000 ℓ']]) + '<strong>Inhoudsmaat</strong> is hoeveel \'n houer kan hou as dit vol is.<br><strong>Volume</strong> is hoeveel nou regtig daarin is.<br>\'n 2 ℓ-bottel kan \'n volume van net 500 mℓ sap in hê.']],
  [['Read a measuring jug', jug(1250, 2000, 1000, 4) + 'From 1 ℓ to 2 ℓ is 1 000 mℓ. There are 4 spaces: 1 000 ÷ 4 = 250 mℓ for each space.<br>The water is 1 space above 1 ℓ: 1 000 + 250 = <strong>1 250 mℓ = 1,25 ℓ</strong>.<br>Put the jug on a flat table and look at it from the side, with your eyes at the height of the water.'],
    ['Lees \'n maatbeker', jug(1250, 2000, 1000, 4) + 'Van 1 ℓ tot 2 ℓ is 1 000 mℓ. Daar is 4 spasies: 1 000 ÷ 4 = 250 mℓ vir elke spasie.<br>Die water is 1 spasie bo 1 ℓ: 1 000 + 250 = <strong>1 250 mℓ = 1,25 ℓ</strong>.<br>Sit die beker op \'n plat tafel en kyk van die kant af daarna, met jou oë op die hoogte van die water.']]],
  ex: [[['How long does the water last?', ['A tank holds 2,5 kℓ. A family uses 125 ℓ a day.', '2,5 kℓ = 2 500 ℓ', '2 500 ÷ 125 = 20 days']], ['Hoe lank hou die water?', ['\'n Tenk hou 2,5 kℓ. \'n Gesin gebruik 125 ℓ per dag.', '2,5 kℓ = 2 500 ℓ', '2 500 ÷ 125 = 20 dae']]]],
  title: ['Read the Jug', 'Lees die beker'],
  how: ['How much water is in the jug? Every jug has different marks.', 'Hoeveel water is in die beker? Elke beker het ander merkies.'],
  mk: st,
  L: { en: rL(1, jug, 'mℓ', 'ℓ', RE('mℓ', 'ℓ')), af: rL(0, jug, 'mℓ', 'ℓ', RA('mℓ', 'ℓ')) },
  fn: S.multi,
  tip: ['A tall container does not always hold the most. A low, wide bowl can hold more than a tall, thin glass.', '\'n Hoë houer hou nie altyd die meeste nie. \'n Lae, wye bak kan meer hou as \'n hoë, dun glas.'],
  qs: [
    Q('Which unit is best for the water that a family uses in a month?', 'Watter eenheid is die beste vir die water wat \'n gesin in \'n maand gebruik?', 2, 'K', ['It is thousands of litres.', 'Dit is duisende liters.'], ['A family uses thousands of litres, so use kilolitres.', '\'n Gesin gebruik duisende liters, so gebruik kiloliter.'], ['mℓ', 'ℓ', 'kℓ', 'kg']),
    Q('How many litres are in 4 kℓ?', 'Hoeveel liter is in 4 kℓ?', '4 000', 'K', ['1 kℓ = 1 000 ℓ', '1 kℓ = 1 000 ℓ'], '4 × 1 000 = 4 000', undefined, ['4 000 ℓ']),
    Q('How many millilitres are in the jug?' + jug(700, 1000, 200, 4, 150), 'Hoeveel milliliter is in die beker?' + jug(700, 1000, 200, 4, 150), '700', 'R', ['One small space is 200 ÷ 4.', 'Een klein spasie is 200 ÷ 4.'], '200 ÷ 4 = 50; 600 + 2 × 50 = 700', undefined, ['700 mℓ']),
    Q('How many litres are in the jug?' + jug(1600, 2000, 500, 5, 150), 'Hoeveel liter is in die beker?' + jug(1600, 2000, 500, 5, 150), 1, 'R', ['One small space is 500 ÷ 5 = 100 mℓ.', 'Een klein spasie is 500 ÷ 5 = 100 mℓ.'], '1 500 + 100 = 1 600 mℓ = 1,6 ℓ', ['1,1 ℓ', '1,6 ℓ', '1,51 ℓ', '16 ℓ']),
    Q('Write 2,75 ℓ in millilitres.', 'Skryf 2,75 ℓ in milliliter.', '2 750', 'R', ['2 000 mℓ and 750 mℓ', '2 000 mℓ en 750 mℓ'], '2,75 × 1 000 = 2 750', undefined, ['2 750 mℓ']),
    Q('A 2 ℓ bottle is three quarters full. What is true?', '\'n 2 ℓ-bottel is drie kwart vol. Wat is waar?', 0, 'C', ['Capacity: how much it can hold. Volume: how much is in it.', 'Inhoudsmaat: hoeveel dit kan hou. Volume: hoeveel daarin is.'], ['It can hold 2 ℓ. In it there is 3/4 of 2 000 mℓ = 1 500 mℓ = 1,5 ℓ.', 'Dit kan 2 ℓ hou. Daarin is 3/4 van 2 000 mℓ = 1 500 mℓ = 1,5 ℓ.'], [['Capacity 2 ℓ, volume 1,5 ℓ', 'Capacity 1,5 ℓ, volume 2 ℓ', 'Capacity 2 ℓ, volume 2 ℓ', 'Capacity 1,5 ℓ, volume 1,5 ℓ'], ['Inhoudsmaat 2 ℓ, volume 1,5 ℓ', 'Inhoudsmaat 1,5 ℓ, volume 2 ℓ', 'Inhoudsmaat 2 ℓ, volume 2 ℓ', 'Inhoudsmaat 1,5 ℓ, volume 1,5 ℓ']]),
    Q('How many glasses of 250 mℓ can you fill from a 5 ℓ bottle?', 'Hoeveel glase van 250 mℓ kan jy uit \'n 5 ℓ-bottel vul?', '20', 'C', ['5 ℓ = 5 000 mℓ', '5 ℓ = 5 000 mℓ'], '5 000 ÷ 250 = 20'),
    Q('A tap leaks 15 mℓ every minute. How many litres of water are lost in one day?', '\'n Kraan lek 15 mℓ elke minuut. Hoeveel liter water gaan in een dag verlore?', '21,6', 'P', ['There are 24 × 60 minutes in a day.', 'Daar is 24 × 60 minute in \'n dag.'], '24 × 60 = 1 440; 1 440 × 15 = 21 600 mℓ = 21,6 ℓ', undefined, ['21,6 ℓ', '21,6 l'])
  ],
  wb: [
    ['Write the volume in mℓ and in ℓ.', 'Skryf die volume in mℓ en in ℓ.', [[jug(850, 1000, 100, 2, 130), null, 2, '850 mℓ; 0,85 ℓ', '100 ÷ 2 = 50'], [jug(2300, 4000, 1000, 10, 130), null, 2, '2 300 mℓ; 2,3 ℓ', '1 000 ÷ 10 = 100']]],
    ['Fill in the missing number.', 'Vul die ontbrekende getal in.', [['3 1/4 ℓ = □ mℓ', null, 1, '3 250'], ['1,5 kℓ = □ ℓ', null, 1, '1 500'], ['7 200 ℓ = □ kℓ', null, 1, '7,2']]],
    ['A swimming pool holds 48 kℓ. A pipe adds 1 200 ℓ every hour. How many hours does it take to fill the empty pool?', '\'n Swembad hou 48 kℓ. \'n Pyp voeg elke uur 1 200 ℓ by. Hoeveel uur neem dit om die leë swembad te vul?', [['', '', 3, '40', '48 kℓ = 48 000 ℓ; 48 000 ÷ 1 200 = 40']]]
  ]
}));

/* ───────────── 1504 Converting units ───────────── */
const cL = en => ({ gen: S.g1504, inp, d,
  show: en ? (x, L) => '<div class="g4-big">' + L.d(x.a) + ' ' + x.u + ' = ? ' + x.v + '</div><label class="g4-row" style="font-size:18px">Calculation <select class="g4-input" data-i="0" style="width:auto;padding:8px"><option value="">?</option>' + [10, 100, 1000].map(f => '<option value="' + (1000 + f) + '">× ' + (f === 1000 ? '1 000' : f) + '</option><option value="' + (2000 + f) + '">÷ ' + (f === 1000 ? '1 000' : f) + '</option>').join('') + '</select></label>' + L.inp(1, 'Answer', x.v, 110) : (x, L) => '<div class="g4-big">' + L.d(x.a) + ' ' + x.u + ' = ? ' + x.v + '</div><label class="g4-row" style="font-size:18px">Berekening <select class="g4-input" data-i="0" style="width:auto;padding:8px"><option value="">?</option>' + [10, 100, 1000].map(f => '<option value="' + (1000 + f) + '">× ' + (f === 1000 ? '1 000' : f) + '</option><option value="' + (2000 + f) + '">÷ ' + (f === 1000 ? '1 000' : f) + '</option>').join('') + '</select></label>' + L.inp(1, 'Antwoord', x.v, 110),
  ask: en ? 'Will there be more of the new unit, or fewer?' : 'Gaan daar meer van die nuwe eenheid wees, of minder?',
  err: en ? (i, x, L) => i ? 'The calculation is right. Move the digits ' + String(x.f).replace('1', '').length + ' place' + (x.f > 10 ? 's' : '') + ' to the ' + (x.dn ? 'left' : 'right') + '.' : '1 ' + (x.dn ? x.u : x.v) + ' = ' + L.d(x.f * 100) + ' ' + (x.dn ? x.v : x.u) + '. ' + (x.dn ? 'The new unit is smaller, so you need more of them: multiply.' : 'The new unit is bigger, so you need fewer of them: divide.') : (i, x, L) => i ? 'Die berekening is reg. Skuif die syfers ' + String(x.f).replace('1', '').length + ' plek' + (x.f > 10 ? 'ke' : '') + ' na ' + (x.dn ? 'links' : 'regs') + '.' : '1 ' + (x.dn ? x.u : x.v) + ' = ' + L.d(x.f * 100) + ' ' + (x.dn ? x.v : x.u) + '. ' + (x.dn ? 'Die nuwe eenheid is kleiner, so jy het meer daarvan nodig: vermenigvuldig.' : 'Die nuwe eenheid is groter, so jy het minder daarvan nodig: deel.'),
  ok: en ? (x, L) => 'Correct! ' + L.d(x.a) + ' ' + x.u + ' = ' + L.d(x.w[1]) + ' ' + x.v : (x, L) => 'Reg! ' + L.d(x.a) + ' ' + x.u + ' = ' + L.d(x.w[1]) + ' ' + x.v });
T.push(topic({
  id: 1504, name: ['Converting units', 'Eenhede omskakel'], full: ['Converting between units', 'Tussen eenhede omskakel'],
  sticker: 'flour',
  intro: ['One bag of flour says 1,2 kg and another bag says 950 g. Which one is heavier? You can compare them only when both are in the <strong>same unit</strong>.',
    'Een sak meel sê 1,2 kg en \'n ander sak sê 950 g. Watter een is swaarder? Jy kan hulle net vergelyk as albei in <strong>dieselfde eenheid</strong> is.'],
  def: [[['Multiply or divide?', '<strong>Big unit → small unit: multiply.</strong> You need more small units.<br><span class="math">1,2 kg = 1,2 × 1 000 = 1 200 g</span><br><strong>Small unit → big unit: divide.</strong> You need fewer big units.<br><span class="math">950 g = 950 ÷ 1 000 = 0,95 kg</span>' + tbl([['km → m', '× 1 000'], ['m → cm', '× 100'], ['cm → mm', '× 10'], ['kg → g', '× 1 000'], ['ℓ → mℓ', '× 1 000'], ['kℓ → ℓ', '× 1 000']])],
    ['Vermenigvuldig of deel?', '<strong>Groot eenheid → klein eenheid: vermenigvuldig.</strong> Jy het meer klein eenhede nodig.<br><span class="math">1,2 kg = 1,2 × 1 000 = 1 200 g</span><br><strong>Klein eenheid → groot eenheid: deel.</strong> Jy het minder groot eenhede nodig.<br><span class="math">950 g = 950 ÷ 1 000 = 0,95 kg</span>' + tbl([['km → m', '× 1 000'], ['m → cm', '× 100'], ['cm → mm', '× 10'], ['kg → g', '× 1 000'], ['ℓ → mℓ', '× 1 000'], ['kℓ → ℓ', '× 1 000']])]]],
  ex: [[['0,35 km to metres', ['Metres are smaller than kilometres, so multiply by 1 000.', 'The digits move 3 places to the left: 0,35 × 1 000 = 350', '0,35 km = 350 m']], ['0,35 km na meter', ['Meters is kleiner as kilometers, so vermenigvuldig met 1 000.', 'Die syfers skuif 3 plekke na links: 0,35 × 1 000 = 350', '0,35 km = 350 m']]],
  [['Fractions too: 3/4 ℓ to millilitres', ['1/4 of 1 000 mℓ is 1 000 ÷ 4 = 250 mℓ', '3/4 of 1 000 mℓ is 3 × 250 = 750 mℓ']], ['Breuke ook: 3/4 ℓ na milliliter', ['1/4 van 1 000 mℓ is 1 000 ÷ 4 = 250 mℓ', '3/4 van 1 000 mℓ is 3 × 250 = 750 mℓ']]]],
  title: ['Unit Switch', 'Eenheidruiler'],
  how: ['Choose the calculation. Then type the answer.', 'Kies die berekening. Tik dan die antwoord.'],
  mk: st, L: { en: cL(1), af: cL(0) }, fn: S.multi,
  tip: ['“Kilo” means 1 000: kilometre, kilogram, kilolitre. “Centi” means a hundredth and “milli” means a thousandth.', '“Kilo” beteken 1 000: kilometer, kilogram, kiloliter. “Senti” beteken \'n honderdste en “milli” beteken \'n duisendste.'],
  qs: [
    Q('How do you change centimetres to millimetres?', 'Hoe verander jy sentimeter na millimeter?', 0, 'K', ['1 cm = 10 mm', '1 cm = 10 mm'], ['Millimetres are smaller, so you need more of them: × 10', 'Millimeters is kleiner, so jy het meer daarvan nodig: × 10'], ['× 10', '÷ 10', '× 100', '÷ 100']),
    Q('Write 8 m in centimetres.', 'Skryf 8 m in sentimeter.', '800', 'K', ['× 100', '× 100'], '8 × 100 = 800', undefined, ['800 cm']),
    Q('Write 6,25 km in metres.', 'Skryf 6,25 km in meter.', '6 250', 'R', ['× 1 000', '× 1 000'], '6,25 × 1 000 = 6 250', undefined, ['6 250 m']),
    Q('Write 340 mℓ in litres.', 'Skryf 340 mℓ in liter.', '0,34', 'R', ['÷ 1 000', '÷ 1 000'], '340 ÷ 1 000 = 0,34', undefined, ['0,34 ℓ', '0,34 l', '0,340']),
    Q('Which one is equal to 45 cm?', 'Watter een is gelyk aan 45 cm?', 3, 'R', ['÷ 100 for metres, × 10 for millimetres', '÷ 100 vir meter, × 10 vir millimeter'], '45 ÷ 100 = 0,45 m', ['4,5 m', '4 500 mm', '0,045 m', '0,45 m']),
    Q('Ayesha writes 2,5 kg = 250 g. What is the mistake?', 'Ayesha skryf 2,5 kg = 250 g. Wat is die fout?', 1, 'C', ['How many grams are in 1 kg?', 'Hoeveel gram is in 1 kg?'], '2,5 × 1 000 = 2 500', [['It must be 25 g.', 'Ayesha multiplied by 100, not by 1 000.', 'Ayesha divided.', 'There is no mistake.'], ['Dit moet 25 g wees.', 'Ayesha het met 100 vermenigvuldig, nie met 1 000 nie.', 'Ayesha het gedeel.', 'Daar is geen fout nie.']]),
    Q('Add, and give the answer in litres: 1,5 ℓ + 750 mℓ + 1/4 ℓ', 'Tel op en gee die antwoord in liter: 1,5 ℓ + 750 mℓ + 1/4 ℓ', '2,5', 'C', ['Change everything to millilitres first.', 'Verander alles eers na milliliter.'], '1 500 + 750 + 250 = 2 500 mℓ = 2,5 ℓ', undefined, ['2,5 ℓ', '2,5 l', '2 1/2']),
    Q('A truck can carry 4,5 t of sand, and 1 t = 1 000 kg. How many bags of 25 kg can it carry?', '\'n Vragmotor kan 4,5 t sand dra, en 1 t = 1 000 kg. Hoeveel sakke van 25 kg kan dit dra?', '180', 'P', ['First change tonnes to kilograms.', 'Verander eers ton na kilogram.'], '4,5 × 1 000 = 4 500; 4 500 ÷ 25 = 180')
  ],
  wb: [
    ['Convert.', 'Skakel om.', [['0,6 m = □ cm', null, 1, '60'], ['72 mm = □ cm', null, 1, '7,2'], ['3 080 g = □ kg', null, 1, '3,08'], ['0,05 kℓ = □ ℓ', null, 1, '50'], ['1 1/2 km = □ m', null, 1, '1 500'], ['1 900 mℓ = □ ℓ', null, 1, '1,9']]],
    ['Fill in <, > or =.', 'Vul <, > of = in.', [['0,7 kg □ 70 g', null, 1, '>'], ['2,05 ℓ □ 2 050 mℓ', null, 1, '='], ['900 cm □ 90 m', null, 1, '<']]],
    ['Nine books, each 18 mm thick, stand next to each other on a shelf of 20 cm. How many centimetres are still open?', 'Nege boeke, elk 18 mm dik, staan langs mekaar op \'n rak van 20 cm. Hoeveel sentimeter is nog oop?', [['', '', 3, '3,8 cm', '9 × 18 = 162 mm = 16,2 cm; 20 − 16,2 = 3,8']]]
  ]
}));

/* ───────────── 1505 Temperature ───────────── */
const tL = en => ({ gen: S.g1505, therm, inp, d, lab: undefined,
  show: en ? (x, L) => { const t = x.b ? ['Healthy child', 'Sick child'] : ['Morning', 'Afternoon'], f = n => x.b ? L.therm(n, 36, 1) : L.therm(n, 0, 10); return '<b>' + t[0] + '</b>' + f(x.n) + '<b>' + t[1] + '</b>' + f(x.m) + L.inp(0, t[0], '°C') + L.inp(1, t[1], '°C') + L.inp(2, 'Difference', '°C'); } : (x, L) => { const t = x.b ? ['Gesonde kind', 'Siek kind'] : ['Oggend', 'Middag'], f = n => x.b ? L.therm(n, 36, 1) : L.therm(n, 0, 10); return '<b>' + t[0] + '</b>' + f(x.n) + '<b>' + t[1] + '</b>' + f(x.m) + L.inp(0, t[0], '°C') + L.inp(1, t[1], '°C') + L.inp(2, 'Verskil', '°C'); },
  ask: en ? 'There are 10 small spaces from one number to the next.' : 'Daar is 10 klein spasies van een getal na die volgende.',
  err: en ? (i, x) => i === 2 ? 'The readings are right. Subtract the lower temperature from the higher one.' : x.b ? 'From 37 to 38 is 1 °C, so one small space is 0,1 °C.' : 'From 10 to 20 is 10 °C, so one small space is 1 °C.' : (i, x) => i === 2 ? 'Die lesings is reg. Trek die laer temperatuur van die hoër een af.' : x.b ? 'Van 37 tot 38 is 1 °C, so een klein spasie is 0,1 °C.' : 'Van 10 tot 20 is 10 °C, so een klein spasie is 1 °C.',
  ok: en ? (x, L) => 'Correct! ' + L.d(x.w[1]) + ' − ' + L.d(x.w[0]) + ' = ' + L.d(x.w[2]) + ' °C' : (x, L) => 'Reg! ' + L.d(x.w[1]) + ' − ' + L.d(x.w[0]) + ' = ' + L.d(x.w[2]) + ' °C' });
T.push(topic({
  id: 1505, name: ['Temperature', 'Temperatuur'], full: ['Temperature in degrees Celsius', 'Temperatuur in grade Celsius'],
  sticker: 'sun',
  intro: ['The nurse says: “Your temperature is 38,4 °C. You have a fever.” For the weather we use whole degrees, but for our bodies every <strong>tenth of a degree</strong> is important.',
    'Die verpleegkundige sê: “Jou temperatuur is 38,4 °C. Jy het koors.” Vir die weer gebruik ons heel grade, maar vir ons liggame is elke <strong>tiende van \'n graad</strong> belangrik.'],
  def: [[['Thermometers', 'A thermometer measures how hot or cold something is, in <strong>degrees Celsius (°C)</strong>.<br>A weather thermometer: each small space is 1 °C. This one shows 27 °C.' + therm(27, 0, 10) + 'A body thermometer: each small space is 0,1 °C. This one shows 38,4 °C.' + therm(24, 36, 1) + 'A digital thermometer shows the number itself.' + '<br>To round off to a whole degree, look at the tenths: 36,7 °C is about 37 °C, and 21,3 °C is about 21 °C. From 5 tenths you round up.'],
    ['Termometers', '\'n Termometer meet hoe warm of koud iets is, in <strong>grade Celsius (°C)</strong>.<br>\'n Weertermometer: elke klein spasie is 1 °C. Hierdie een wys 27 °C.' + therm(27, 0, 10) + '\'n Koorstermometer: elke klein spasie is 0,1 °C. Hierdie een wys 38,4 °C.' + therm(24, 36, 1) + '\'n Digitale termometer wys die getal self.' + '<br>Om tot \'n heel graad af te rond, kyk na die tiendes: 36,7 °C is omtrent 37 °C, en 21,3 °C is omtrent 21 °C. Van 5 tiendes af rond jy op.']],
  [['Temperatures to remember', tbl([['0 °C', 'water freezes'], ['about 20 °C', 'a cool room'], ['about 37 °C', 'a healthy body'], ['100 °C', 'water boils (at the sea)']])],
    ['Temperature om te onthou', tbl([['0 °C', 'water vries'], ['omtrent 20 °C', '\'n koel kamer'], ['omtrent 37 °C', '\'n gesonde liggaam'], ['100 °C', 'water kook (by die see)']])]]],
  ex: [[['How much did the fever come down?', ['In the morning Zola\'s temperature was 39,2 °C. In the evening it was 37,5 °C.', 'Subtract: 39,2 − 37,5 = 1,7', 'It came down by 1,7 °C.']], ['Hoeveel het die koors gedaal?', ['Die oggend was Zola se temperatuur 39,2 °C. Die aand was dit 37,5 °C.', 'Trek af: 39,2 − 37,5 = 1,7', 'Dit het met 1,7 °C gedaal.']]]],
  title: ['Two Thermometers', 'Twee termometers'],
  how: ['Read both thermometers. Then work out the difference.', 'Lees albei termometers. Werk dan die verskil uit.'],
  mk: st, L: { en: (({ lab, ...r }) => r)(tL(1)), af: (({ lab, ...r }) => r)(tL(0)) }, fn: S.multi,
  tip: ['Always look at the numbers first. The same small space can be 1 °C on one thermometer and 0,1 °C on another.', 'Kyk altyd eers na die getalle. Dieselfde klein spasie kan 1 °C op een termometer en 0,1 °C op \'n ander wees.'],
  qs: [
    Q('What is the temperature?' + therm(34, 0, 10), 'Wat is die temperatuur?' + therm(34, 0, 10), '34', 'K', ['4 small spaces after 30', '4 klein spasies ná 30'], '30 + 4 = 34', undefined, ['34 °C']),
    Q('What is the normal temperature of a healthy body?', 'Wat is die normale temperatuur van \'n gesonde liggaam?', 2, 'K', ['At 39 °C you have a high fever.', 'By 39 °C het jy hoë koors.'], ['A healthy body is about 37 °C.', '\'n Gesonde liggaam is omtrent 37 °C.'], ['27 °C', '33 °C', '37 °C', '40 °C']),
    Q('What is the temperature?' + therm(17, 36, 1), 'Wat is die temperatuur?' + therm(17, 36, 1), '37,7', 'R', ['One small space is 0,1 °C.', 'Een klein spasie is 0,1 °C.'], '37 + 0,7 = 37,7', undefined, ['37,7 °C']),
    Q('The lowest temperature in Sutherland was 3 °C and the highest was 19 °C. What is the difference?', 'Die laagste temperatuur in Sutherland was 3 °C en die hoogste was 19 °C. Wat is die verskil?', '16', 'R', ['Subtract.', 'Trek af.'], '19 − 3 = 16', undefined, ['16 °C']),
    Q('A digital thermometer shows 24,6 °C. Round it off to the nearest whole degree.', '\'n Digitale termometer wys 24,6 °C. Rond dit af tot die naaste heel graad.', 3, 'R', ['Look at the tenths: 5 or more rounds up.', 'Kyk na die tiendes: 5 of meer rond op.'], ['24,6 is closer to 25 than to 24.', '24,6 is nader aan 25 as aan 24.'], ['20 °C', '24 °C', '24,5 °C', '25 °C']),
    Q('A child\'s temperature is 38,1 °C. It rises by 0,9 °C and then falls by 1,6 °C. What is it now?', '\'n Kind se temperatuur is 38,1 °C. Dit styg met 0,9 °C en daal dan met 1,6 °C. Wat is dit nou?', '37,4', 'C', ['First add, then subtract.', 'Tel eers by, trek dan af.'], '38,1 + 0,9 = 39; 39 − 1,6 = 37,4', undefined, ['37,4 °C']),
    Q('Which temperature is possible for hot tea that you can just drink?', 'Watter temperatuur is moontlik vir warm tee wat jy net-net kan drink?', 1, 'C', ['Your body is 37 °C, and boiling water is 100 °C.', 'Jou liggaam is 37 °C, en kookwater is 100 °C.'], ['Tea is warmer than your body but much cooler than boiling water: 60 °C.', 'Tee is warmer as jou liggaam, maar baie koeler as kookwater: 60 °C.'], ['20 °C', '60 °C', '100 °C', '160 °C']),
    Q('At 06:00 it was 11 °C. Every hour it became 2,5 °C warmer. How warm was it at 12:00?', 'Om 06:00 was dit 11 °C. Elke uur het dit 2,5 °C warmer geword. Hoe warm was dit om 12:00?', '26', 'P', ['There are 6 hours. Count on in 2,5s.', 'Daar is 6 uur. Tel verder in 2,5\'s.'], '2,5 + 2,5 + 2,5 + 2,5 + 2,5 + 2,5 = 15; 11 + 15 = 26', undefined, ['26 °C'])
  ],
  wb: [
    ['Write each temperature.', 'Skryf elke temperatuur.', [[therm(8, 0, 10, 340), null, 1, '8 °C'], [therm(33, 36, 1, 340), null, 1, '39,3 °C']]],
    ['The temperatures at noon for a week were 22; 25; 19; 28; 31; 30; 24 °C.', 'Die temperature om 12:00 vir \'n week was 22; 25; 19; 28; 31; 30; 24 °C.', [['What is the difference between the warmest and the coolest day?', 'Wat is die verskil tussen die warmste en die koelste dag?', 2, '12 °C', '31 − 19 = 12'], ['What is the median temperature?', 'Wat is die mediaantemperatuur?', 2, '25 °C', 'In order: 19; 22; 24; 25; 28; 30; 31', 'In volgorde: 19; 22; 24; 25; 28; 30; 31']]],
    ['A fridge must be 4 °C. The kitchen is 23,5 °C. How much colder is the fridge?', '\'n Yskas moet 4 °C wees. Die kombuis is 23,5 °C. Hoeveel kouer is die yskas?', [['', '', 2, '19,5 °C', '23,5 − 4 = 19,5']]]
  ]
}));

writeChapter(15, { en: 'Length, Mass, Capacity and Temperature', af: 'Lengte, Massa, Inhoudsmaat en Temperatuur' }, T, process.argv[2]);
