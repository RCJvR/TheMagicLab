// Test Tome term tests for Grade 7 Mathematics (one per term, 30 marks, every question marks itself).
// Run: node scripts/math-gr7/tests.js   (writes assets/test-tome/gr7-maths-term{1..4}.json and their manifest entries)
// Written only from the Math Magician Grade 7 chapters, EN and AF together.
// Blueprint per test: 8 multiple choice, 10 number answers (14 marks), one match (4), one put-in-order (4) = 30 marks.
// Topics are the term's chapters (m1..m21); test-tome.html NS_LESSONS[7] links each one to its chapter for revision.
// Every "sum = number" is recalculated (sums.js), and a number answer must be the last number of its working.
const fs = require('fs'), path = require('path');
const S = require('./sums.js'), { nb, check } = S;
const DIR = path.join(__dirname, '..', '..', 'assets', 'test-tome');
const APP = 'application';

const deep = x => typeof x === 'string' ? nb(x) : Array.isArray(x) ? x.map(deep) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'svg' ? v : deep(v)])) : x;
// The first option is the correct one; Test Tome shuffles the options.
const mcq = (topic, q, qAf, options, optionsAf, explain, explainAf, skill, svg) => {
  optionsAf = optionsAf || options;
  if (options.length !== 4 || optionsAf.length !== 4 || new Set(options).size !== 4 || new Set(optionsAf).size !== 4 || !explainAf) throw new Error('bad mcq: ' + q);
  return { type: 'mcq', topic, ...(skill ? { skill } : {}), q, qAf, ...(svg ? { svg } : {}), options, optionsAf, answer: 0, explain, explainAf };
};
// A number answer. unit: [en, af] or ''. working: steps; the last number in the last step is the answer. Exact (tol 0).
const num = (topic, marks, q, qAf, answer, unit, working, workingAf, skill, svg) => {
  for (const w of [working, workingAf]) {
    const last = (w[w.length - 1].replace(/(\d) (?=\d{3}(?!\d))/g, '$1').match(/−?\d+(?:,\d+)?/g) || []).pop();
    if (Number(String(last).replace('−', '-').replace(',', '.')) !== answer) throw new Error('working does not end in ' + answer + ': ' + q);
  }
  const u = unit ? (Array.isArray(unit) ? unit : [unit, unit]) : null;
  return { type: 'num', topic, marks, ...(skill ? { skill } : {}), q, qAf, ...(svg ? { svg } : {}), answer, tol: 0, ...(u ? { unit: u[0], unitAf: u[1] } : {}), working, workingAf };
};
function test(n, topics, topicsAf, s) {
  const id = 'gr7-maths-term' + n;
  const quiz = deep({
    id, rev: 1, title: 'Grade 7 Mathematics: Term ' + n + ' Test', titleAf: 'Graad 7 Wiskunde: Kwartaal ' + n + '-toets',
    grade: 7, subject: 'Mathematics', subjectAf: 'Wiskunde', minutes: 40, topics, topicsAf,
    sections: [
      { title: 'Multiple choice', titleAf: 'Meervoudige keuse', intro: 'Choose the best answer.', introAf: 'Kies die beste antwoord.', questions: s.mcq },
      { title: 'Work it out', titleAf: 'Bereken dit', intro: 'Do your working on paper, without a calculator. Type only the number.', introAf: 'Doen jou bewerkings op papier, sonder ’n sakrekenaar. Tik net die getal.', questions: s.num },
      { title: 'Match and order', titleAf: 'Pas en orden', intro: 'Every correct link or step earns a mark.', introAf: 'Elke regte skakel of stap kry ’n punt.', questions: [s.match, s.order] }
    ]
  });
  let marks = 0; const used = new Set();
  quiz.sections.forEach(sec => sec.questions.forEach(q => {
    marks += q.type === 'mcq' ? 1 : q.type === 'num' ? q.marks : (q.pairs || q.steps).length; used.add(q.topic);
    if (!topics[q.topic] || !topicsAf[q.topic]) throw new Error(id + ' topic ' + q.topic);
    for (const k in q) for (const x of [].concat(q[k]).flat()) if (typeof x === 'string' && k !== 'svg') check(x, id + ' ' + q.topic + ' ' + k);
    const f = x => (JSON.stringify(x).match(/\d+/g) || []).join(' ');
    for (const k in q) if (q[k + 'Af'] && f(q[k]) !== f(q[k + 'Af'])) console.log('numbers differ, check:', id, k, q[k], '|', q[k + 'Af']);
  }));
  if (marks !== 30 || s.mcq.length !== 8 || s.num.length !== 10) throw new Error(id + ' has ' + marks + ' marks');
  if (used.size !== Object.keys(topics).length) throw new Error(id + ' leaves a topic out');
  fs.writeFileSync(path.join(DIR, id + '.json'), JSON.stringify(quiz, null, 1) + '\n');
  return { id, file: id + '.json', set: 'gr7-maths-t' + n, version: 'A', grade: 7, subject: quiz.subject, subjectAf: quiz.subjectAf, title: quiz.title, titleAf: quiz.titleAf };
}

/* ───────── Diagrams: only letters and numbers, so both languages share them ───────── */
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" fill="none" stroke="currentColor" stroke-width="2" font-family="inherit" font-size="15">${body}</svg>`;
const t = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="currentColor" stroke="none">${s}</text>`;
const isosceles = svg(240, 190, '<path d="M120 25 L50 160 L190 160 Z"/><path d="M78 88 l12 7 M162 88 l-12 7"/><path d="M72 160 A22 22 0 0 0 60 140"/>' + t(120, 18, 'A') + t(38, 172, 'B') + t(202, 172, 'C') + t(88, 150, '65°'));
const lshape = svg(280, 210, '<path d="M50 20 H130 V100 H230 V180 H50 Z"/>' + t(90, 14, '4 cm') + t(24, 105, '8 cm') + t(140, 200, '9 cm') + t(256, 145, '4 cm'));
const triangle = svg(260, 180, '<path d="M30 140 L230 140 L90 30 Z"/><path d="M90 30 V140" stroke-dasharray="5 4"/><path d="M90 128 h12 v12"/>' + t(130, 162, '14 cm') + t(118, 95, '9 cm'));
const trip = (() => { // distance (km) against time (h): out 0–2 h to 120 km, level to 3 h, back at 5 h
  const X = x => 50 + x * 44, Y = y => 190 - y * 1.25; let b = '';
  for (let i = 0; i <= 5; i++) b += `<path d="M${X(i)} 190 V${Y(120)}" stroke-width=".6" opacity=".5"/>` + t(X(i), 208, i);
  for (let y = 0; y <= 120; y += 20) b += `<path d="M50 ${Y(y)} H${X(5)}" stroke-width=".6" opacity=".5"/>` + t(43, Y(y) + 5, y, 'end');
  return svg(310, 236, b + `<path d="M50 34 V190 H${X(5) + 12}"/><path d="M${X(0)} ${Y(0)} L${X(2)} ${Y(120)} L${X(3)} ${Y(120)} L${X(5)} ${Y(0)}" stroke-width="3"/>` + t(50, 24, 'km') + t(X(5) + 22, 194, 'h'));
})();
const mirror = (() => { // a point P, 3 blocks left of the line of reflection m
  let b = ''; for (let i = 0; i <= 10; i++) b += `<path d="M${20 + i * 24} 30 V174" stroke-width=".6" opacity=".5"/>`; for (let i = 0; i <= 6; i++) b += `<path d="M20 ${30 + i * 24} H260" stroke-width=".6" opacity=".5"/>`;
  const dot = (c, r, l) => `<circle cx="${20 + c * 24}" cy="${30 + r * 24}" r="4" fill="currentColor"/>` + t(20 + c * 24 + 10, 30 + r * 24 - 7, l);
  return svg(280, 200, b + '<path d="M140 18 V186" stroke-dasharray="7 5"/>' + t(152, 24, 'm') + dot(2, 2, 'P') + dot(8, 2, 'A') + dot(7, 2, 'B') + dot(8, 4, 'C') + dot(2, 4, 'D'));
})();
const spinner = (() => { // eight equal sectors: 1 2 3 1 4 1 2 5
  const L = [1, 2, 3, 1, 4, 1, 2, 5]; let b = '<circle cx="100" cy="100" r="80"/>';
  L.forEach((n, i) => { const a = i * Math.PI / 4, m = a + Math.PI / 8; b += `<path d="M100 100 L${(100 + 80 * Math.sin(a)).toFixed(1)} ${(100 - 80 * Math.cos(a)).toFixed(1)}"/>` + t((100 + 54 * Math.sin(m)).toFixed(1), (105 - 54 * Math.cos(m)).toFixed(1), n); });
  return svg(200, 200, b);
})();
const stem = '<table class="mx-data"><tr><td>1</td><td>4 &nbsp; 8 &nbsp; 9</td></tr><tr><td>2</td><td>0 &nbsp; 3 &nbsp; 3 &nbsp; 7</td></tr><tr><td>3</td><td>1 &nbsp; 5</td></tr></table>';

const E = [];
/* ───────── Term 1 ───────── */
E.push(test(1,
  { m1: 'Whole Numbers', m2: 'Multiples, Factors and Primes', m3: 'Ratio, Rate and Financial Maths', m4: 'Exponents', m5: 'Angles and Constructions', m6: '2-D Shapes and Straight Lines' },
  { m1: 'Heelgetalle', m2: 'Veelvoude, Faktore en Priemgetalle', m3: 'Verhouding, Koers en Finansiële Wiskunde', m4: 'Eksponente', m5: 'Hoeke en Konstruksies', m6: '2D-vorms en Reguit Lyne' }, {
  mcq: [
    mcq('m1', 'Which number is 268 497 rounded off to the nearest 1 000?', 'Watter getal is 268 497 afgerond tot die naaste 1 000?', ['268 000', '269 000', '268 500', '270 000'], null, 'The digit to the right of the thousands is 4, so round down.', 'Die syfer regs van die duisende is 4, so rond na onder af.'),
    mcq('m1', 'Which number sentence shows the distributive property?', 'Watter getallesin wys die distributiewe eienskap?', ['6 × (20 + 3) = 6 × 20 + 6 × 3', '6 × 23 = 23 × 6', '(6 × 20) × 3 = 6 × (20 × 3)', '6 + 23 = 23 + 6'], null, 'The 6 multiplies each part inside the brackets.', 'Die 6 vermenigvuldig elke deel binne die hakies.'),
    mcq('m2', 'Which of these numbers is a prime number?', 'Watter van hierdie getalle is ’n priemgetal?', ['47', '49', '51', '57'], null, '49 = 7 × 7, 51 = 3 × 17 and 57 = 3 × 19. Only 47 has exactly two factors.', '49 = 7 × 7, 51 = 3 × 17 en 57 = 3 × 19. Net 47 het presies twee faktore.'),
    mcq('m3', 'A recipe uses 250 g of sugar for 1 kg of flour. What is the ratio of sugar to flour in simplest form?', '’n Resep gebruik 250 g suiker vir 1 kg meel. Wat is die verhouding van suiker tot meel in eenvoudigste vorm?', ['1 : 4', '4 : 1', '250 : 1', '1 : 25'], null, 'Make the units the same first: 250 g to 1 000 g. 250 : 1 000 = 1 : 4.', 'Maak eers die eenhede dieselfde: 250 g tot 1 000 g. 250 : 1 000 = 1 : 4.', APP),
    mcq('m4', 'What is the value of 2⁴ + √36?', 'Wat is die waarde van 2⁴ + √36?', ['22', '14', '26', '34'], null, '2⁴ = 16 and √36 = 6. 16 + 6 = 22.', '2⁴ = 16 en √36 = 6. 16 + 6 = 22.'),
    mcq('m5', 'An angle measures 215°. What kind of angle is it?', '’n Hoek is 215° groot. Watter soort hoek is dit?', ['Reflex', 'Obtuse', 'Straight', 'Acute'], ['Inspringend', 'Stomp', 'Gestrek', 'Skerp'], 'It is bigger than 180° but smaller than 360°.', 'Dit is groter as 180° maar kleiner as 360°.'),
    mcq('m5', 'Which three sides can make a triangle?', 'Watter drie sye kan ’n driehoek maak?', ['5 cm, 6 cm and 9 cm', '2 cm, 3 cm and 7 cm', '4 cm, 4 cm and 9 cm', '3 cm, 5 cm and 8 cm'], ['5 cm, 6 cm en 9 cm', '2 cm, 3 cm en 7 cm', '4 cm, 4 cm en 9 cm', '3 cm, 5 cm en 8 cm'], 'The two short sides must be longer than the longest side together. 5 + 6 = 11, and that is more than 9.', 'Die twee kort sye moet saam langer as die langste sy wees. 5 + 6 = 11, en dit is meer as 9.', APP),
    mcq('m6', 'A quadrilateral has four equal sides, but no right angles. What is it?', '’n Vierhoek het vier gelyke sye, maar geen regte hoeke nie. Wat is dit?', ['A rhombus', 'A square', 'A rectangle', 'A kite with only two equal sides'], ['’n Ruit', '’n Vierkant', '’n Reghoek', '’n Vlieër met net twee gelyke sye'], 'A square also has four equal sides, but all its angles are 90°.', '’n Vierkant het ook vier gelyke sye, maar al sy hoeke is 90°.')
  ],
  num: [
    num('m1', 1, 'Work out 304 215 − 87 648.', 'Bereken 304 215 − 87 648.', 216567, '', ['304 215 − 87 648 = 216 567'], ['304 215 − 87 648 = 216 567']),
    num('m1', 2, 'A school orders 2 184 books. One box holds 24 books. How many boxes are needed?', '’n Skool bestel 2 184 boeke. Een boks hou 24 boeke. Hoeveel bokse is nodig?', 91, ['boxes', 'bokse'], ['Divide the books by the number in one box.', '2 184 ÷ 24 = 91'], ['Deel die boeke deur die getal in een boks.', '2 184 ÷ 24 = 91'], APP),
    num('m2', 1, 'What is the lowest common multiple (LCM) of 8 and 12?', 'Wat is die kleinste gemene veelvoud (KGV) van 8 en 12?', 24, '', ['Multiples of 12: 12, 24 …', 'The first one that is also a multiple of 8 is 24'], ['Veelvoude van 12: 12, 24 …', 'Die eerste een wat ook ’n veelvoud van 8 is, is 24']),
    num('m2', 2, 'You have 48 pens and 60 pencils. You make equal gift packs and use everything. What is the greatest number of packs you can make?', 'Jy het 48 penne en 60 potlode. Jy maak gelyke geskenkpakkies en gebruik alles. Wat is die grootste getal pakkies wat jy kan maak?', 12, ['packs', 'pakkies'], ['Find the HCF: 48 = 2 × 2 × 2 × 2 × 3 and 60 = 2 × 2 × 3 × 5', 'They share 2 × 2 × 3 = 12'], ['Vind die GGF: 48 = 2 × 2 × 2 × 2 × 3 en 60 = 2 × 2 × 3 × 5', 'Hulle deel 2 × 2 × 3 = 12'], APP),
    num('m3', 2, 'Zanele and Pieter share R560 in the ratio 5 : 3. How many rand does Zanele get?', 'Zanele en Pieter deel R560 in die verhouding 5 : 3. Hoeveel rand kry Zanele?', 350, ['rand', 'rand'], ['5 + 3 = 8 parts', 'One part: 560 ÷ 8 = 70', 'Zanele: 5 × 70 = 350'], ['5 + 3 = 8 dele', 'Een deel: 560 ÷ 8 = 70', 'Zanele: 5 × 70 = 350'], APP),
    num('m3', 1, 'A bus travels 270 km in 3 hours. What is its average speed?', '’n Bus ry 270 km in 3 uur. Wat is sy gemiddelde spoed?', 90, 'km/h', ['speed = distance ÷ time', '270 ÷ 3 = 90'], ['spoed = afstand ÷ tyd', '270 ÷ 3 = 90']),
    num('m3', 2, 'You invest R4 000 at 6% simple interest per year. How many rand of interest do you earn in 3 years?', 'Jy belê R4 000 teen 6% enkelvoudige rente per jaar. Hoeveel rand rente verdien jy in 3 jaar?', 720, ['rand', 'rand'], ['One year: 6/100 × 4 000 = 240', 'Three years: 3 × 240 = 720'], ['Een jaar: 6/100 × 4 000 = 240', 'Drie jaar: 3 × 240 = 720'], APP),
    num('m4', 1, 'Work out 5 + 2 × 3².', 'Bereken 5 + 2 × 3².', 23, '', ['Powers first: 3² = 9', 'Then × before +: 5 + 2 × 9 = 5 + 18 = 23'], ['Magte eerste: 3² = 9', 'Dan × voor +: 5 + 2 × 9 = 5 + 18 = 23']),
    num('m4', 1, 'The volume of a cube is 125 cm³. How long is one edge?', 'Die volume van ’n kubus is 125 cm³. Hoe lank is een rib?', 5, 'cm', ['∛125 = 5'], ['∛125 = 5'], APP),
    num('m6', 1, 'In the triangle, AB = AC. How big is angle C?', 'In die driehoek is AB = AC. Hoe groot is hoek C?', 65, '°', ['The angles opposite the equal sides are equal, so angle C is 65'], ['Die hoeke oorkant die gelyke sye is gelyk, so hoek C is 65'], APP, isosceles)
  ],
  match: { type: 'match', topic: 'm6', q: 'Match each part of a circle to its description.', qAf: 'Pas elke deel van ’n sirkel by sy beskrywing.',
    pairs: [['Radius', 'From the centre to the circle'], ['Diameter', 'Right across, through the centre'], ['Sector', 'Between two radii and the circle'], ['Segment', 'Between a chord and the circle']],
    pairsAf: [['Radius', 'Van die middelpunt tot by die sirkel'], ['Middellyn', 'Reg oor, deur die middelpunt'], ['Sektor', 'Tussen twee radiusse en die sirkel'], ['Segment', 'Tussen ’n koord en die sirkel']],
    explain: 'A sector looks like a slice of pizza. A segment is cut off by one straight line.', explainAf: '’n Sektor lyk soos ’n sny pizza. ’n Segment word deur een reguit lyn afgesny.' },
  order: { type: 'order', topic: 'm5', q: 'You draw an angle of 65°. Put the steps in order.', qAf: 'Jy teken ’n hoek van 65°. Sit die stappe in volgorde.',
    steps: ['Draw one arm with a ruler', 'Put the centre of the protractor on the vertex and the zero line on the arm', 'Count from 0 on the arm to 65° and make a dot', 'Take the protractor away and join the vertex to the dot'],
    stepsAf: ['Teken een been met ’n liniaal', 'Sit die middelpunt van die gradeboog op die hoekpunt en die nullyn op die been', 'Tel van 0 op die been tot 65° en maak ’n kolletjie', 'Haal die gradeboog weg en verbind die hoekpunt met die kolletjie'],
    explain: 'The protractor can only measure from an arm that is already there.', explainAf: 'Die gradeboog kan net meet van ’n been af wat reeds daar is.' }
}));

/* ───────── Term 2 ───────── */
E.push(test(2,
  { m7: 'Common Fractions', m8: 'Percentages', m9: 'Decimal Fractions', m10: 'Functions and Relationships', m11: 'Perimeter and Area', m12: 'Surface Area and Volume' },
  { m7: 'Gewone Breuke', m8: 'Persentasies', m9: 'Desimale Breuke', m10: 'Funksies en Verwantskappe', m11: 'Omtrek en Oppervlakte', m12: 'Buiteoppervlakte en Volume' }, {
  mcq: [
    mcq('m7', 'What is 2/3 + 1/4?', 'Wat is 2/3 + 1/4?', ['11/12', '3/7', '3/12', '1/2'], null, '8/12 + 3/12 = 11/12. You need a common denominator first.', '8/12 + 3/12 = 11/12. Jy het eers ’n gemene noemer nodig.'),
    mcq('m7', 'What is 5/6 × 3/10 in simplest form?', 'Wat is 5/6 × 3/10 in eenvoudigste vorm?', ['1/4', '8/16', '3/5', '15/16'], null, '5/6 × 3/10 = 15/60 = 1/4', '5/6 × 3/10 = 15/60 = 1/4'),
    mcq('m7', 'Which mixed number is equal to 23/5?', 'Watter gemengde getal is gelyk aan 23/5?', ['4 3/5', '3 4/5', '5 3/5', '4 1/5'], null, '23 ÷ 5 = 4 remainder 3, so 23/5 = 4 3/5.', '23 ÷ 5 = 4 res 3, so 23/5 = 4 3/5.'),
    mcq('m8', 'Which is equal to 45%?', 'Watter een is gelyk aan 45%?', ['9/20', '4/5', '45/10', '4,5'], null, '45% = 45/100 = 9/20', '45% = 45/100 = 9/20'),
    mcq('m9', 'What is 0,06 × 0,4?', 'Wat is 0,06 × 0,4?', ['0,024', '0,24', '2,4', '0,0024'], null, '6 × 4 = 24, and there must be three decimal places: 0,06 × 0,4 = 0,024.', '6 × 4 = 24, en daar moet drie desimale plekke wees: 0,06 × 0,4 = 0,024.'),
    mcq('m9', 'What is the value of the 8 in 5,308?', 'Wat is die waarde van die 8 in 5,308?', ['8 thousandths', '8 hundredths', '8 tenths', '8 units'], ['8 duisendstes', '8 honderdstes', '8 tiendes', '8 ene'], 'The third place after the comma shows thousandths.', 'Die derde plek ná die komma wys duisendstes.'),
    mcq('m10', 'In a table, x = 1, 2, 3, 4 gives y = 7, 10, 13, 16. What is the rule?', 'In ’n tabel gee x = 1, 2, 3, 4 die waardes y = 7, 10, 13, 16. Wat is die reël?', ['y = 3x + 4', 'y = x + 6', 'y = 4x + 3', 'y = 7x'], null, 'y grows by 3, so start with 3x. For x = 1 you must add 4 to get 7.', 'y groei met 3, so begin met 3x. Vir x = 1 moet jy 4 bytel om 7 te kry.', APP),
    mcq('m11', 'How many cm² are in 3 m²?', 'Hoeveel cm² is in 3 m²?', ['30 000', '300', '3 000', '300 000'], null, '1 m² is 100 × 100 = 10 000 cm², and 3 × 10 000 = 30 000.', '1 m² is 100 × 100 = 10 000 cm², en 3 × 10 000 = 30 000.')
  ],
  num: [
    num('m7', 1, 'What is 3/8 of 56?', 'Wat is 3/8 van 56?', 21, '', ['One eighth: 56 ÷ 8 = 7', '3 × 7 = 21'], ['Een agtste: 56 ÷ 8 = 7', '3 × 7 = 21']),
    num('m8', 1, 'What is 15% of 240?', 'Wat is 15% van 240?', 36, '', ['10% is 24 and 5% is 12', '24 + 12 = 36'], ['10% is 24 en 5% is 12', '24 + 12 = 36']),
    num('m8', 2, 'The price of a bag increases from R250 to R290. What is the percentage increase?', 'Die prys van ’n tas styg van R250 na R290. Wat is die persentasie toename?', 16, '%', ['Change: 290 − 250 = 40', 'Over the old price: 40 ÷ 250 × 100 = 16'], ['Verandering: 290 − 250 = 40', 'Oor die ou prys: 40 ÷ 250 × 100 = 16'], APP),
    num('m9', 1, 'Work out 6,3 − 2,475.', 'Bereken 6,3 − 2,475.', 3.825, '', ['6,300 − 2,475 = 3,825'], ['6,300 − 2,475 = 3,825']),
    num('m9', 1, 'Work out 17,4 ÷ 4.', 'Bereken 17,4 ÷ 4.', 4.35, '', ['17,4 ÷ 4 = 4,35'], ['17,4 ÷ 4 = 4,35']),
    num('m10', 1, 'y = 4x − 3. What is the value of x when y = 45?', 'y = 4x − 3. Wat is die waarde van x as y = 45?', 12, '', ['Work backwards: 45 + 3 = 48', '48 ÷ 4 = 12'], ['Werk terug: 45 + 3 = 48', '48 ÷ 4 = 12'], APP),
    num('m11', 2, 'What is the area of this shape?', 'Wat is die oppervlakte van hierdie vorm?', 52, 'cm²', ['Cut it into two rectangles.', 'Left: 4 × 8 = 32. Right: (9 − 4) × 4 = 20', '32 + 20 = 52'], ['Sny dit in twee reghoeke.', 'Links: 4 × 8 = 32. Regs: (9 − 4) × 4 = 20', '32 + 20 = 52'], APP, lshape),
    num('m11', 1, 'What is the area of this triangle?', 'Wat is die oppervlakte van hierdie driehoek?', 63, 'cm²', ['1/2 × 14 × 9 = 63'], ['1/2 × 14 × 9 = 63'], null, triangle),
    num('m12', 2, 'A closed box is 6 cm long, 4 cm wide and 5 cm high. What is its surface area?', '’n Toe boks is 6 cm lank, 4 cm breed en 5 cm hoog. Wat is sy buiteoppervlakte?', 148, 'cm²', ['The three different faces: 6 × 4 = 24, 6 × 5 = 30 and 4 × 5 = 20', 'Each one comes twice: 2 × (24 + 30 + 20) = 148'], ['Die drie verskillende vlakke: 6 × 4 = 24, 6 × 5 = 30 en 4 × 5 = 20', 'Elkeen kom twee keer voor: 2 × (24 + 30 + 20) = 148'], APP),
    num('m12', 2, 'A fish tank is 50 cm long, 30 cm wide and 40 cm high inside. How many litres of water can it hold?', '’n Vistenk is binne 50 cm lank, 30 cm breed en 40 cm hoog. Hoeveel liter water kan dit hou?', 60, ['litres', 'liter'], ['Volume: 50 × 30 × 40 = 60 000 cm³', '1 000 cm³ holds 1 litre: 60 000 ÷ 1 000 = 60'], ['Volume: 50 × 30 × 40 = 60 000 cm³', '1 000 cm³ hou 1 liter: 60 000 ÷ 1 000 = 60'], APP)
  ],
  match: { type: 'match', topic: 'm12', q: 'Match each formula to what it works out.', qAf: 'Pas elke formule by wat dit bereken.',
    pairs: [['2 × (l + b)', 'Perimeter of a rectangle'], ['1/2 × b × h', 'Area of a triangle'], ['6 × l²', 'Surface area of a cube'], ['l × b × h', 'Volume of a rectangular prism']],
    pairsAf: [['2 × (l + b)', 'Omtrek van ’n reghoek'], ['1/2 × b × h', 'Oppervlakte van ’n driehoek'], ['6 × l²', 'Buiteoppervlakte van ’n kubus'], ['l × b × h', 'Volume van ’n reghoekige prisma']],
    explain: 'A length uses one measurement at a time, an area multiplies two and a volume multiplies three.', explainAf: '’n Lengte gebruik een afmeting op ’n slag, ’n oppervlakte vermenigvuldig twee en ’n volume vermenigvuldig drie.' },
  order: { type: 'order', topic: 'm8', q: 'Put these in order from smallest to biggest.', qAf: 'Sit hierdie in volgorde van kleinste na grootste.',
    steps: ['0,08', '1/5', '35%', '0,4'], stepsAf: ['0,08', '1/5', '35%', '0,4'],
    explain: 'As percentages they are 8%, 20%, 35% and 40%.', explainAf: 'As persentasies is hulle 8%, 20%, 35% en 40%.', skill: APP }
}));

/* ───────── Term 3 ───────── */
E.push(test(3,
  { m13: 'Numeric and Geometric Patterns', m14: 'Algebraic Expressions and Number Sentences', m15: 'Graphs', m16: 'Transformation Geometry', m17: '3-D Objects' },
  { m13: 'Numeriese en Meetkundige Patrone', m14: 'Algebraïese Uitdrukkings en Getallesinne', m15: 'Grafieke', m16: 'Transformasiemeetkunde', m17: '3D-voorwerpe' }, {
  mcq: [
    mcq('m13', 'Which sequence has a constant ratio?', 'Watter ry het ’n konstante verhouding?', ['5; 15; 45; 135', '5; 10; 15; 20', '1; 4; 9; 16', '50; 45; 40; 35'], null, 'Every term is 3 times the one before it.', 'Elke term is 3 keer die een voor dit.'),
    mcq('m13', 'What is the rule for the sequence 9; 14; 19; 24; …?', 'Wat is die reël vir die ry 9; 14; 19; 24; …?', ['5 × n + 4', '4 × n + 5', '9 × n', 'n + 5'], null, 'The terms go up by 5, so start with 5 × n. For n = 1 you must add 4 to get 9.', 'Die terme gaan met 5 op, so begin met 5 × n. Vir n = 1 moet jy 4 bytel om 9 te kry.', APP),
    mcq('m14', 'Which expression means “5 less than 3 times x”?', 'Watter uitdrukking beteken “5 minder as 3 keer x”?', ['3x − 5', '5 − 3x', '3 × (x − 5)', 'x − 15'], null, 'Start with 3 times x and take 5 away.', 'Begin met 3 keer x en trek 5 af.'),
    mcq('m15', 'You ride your bicycle at the same speed all the way. What does the graph of distance against time look like?', 'Jy ry die hele pad ewe vinnig met jou fiets. Hoe lyk die grafiek van afstand teen tyd?', ['A straight line that goes up', 'A level line', 'A curve that gets steeper', 'A straight line that goes down'], ['’n Reguit lyn wat styg', '’n Gelyk lyn', '’n Kurwe wat steiler word', '’n Reguit lyn wat daal'], 'The distance grows by the same amount every minute, so the graph is linear and increasing.', 'Die afstand groei elke minuut ewe veel, so die grafiek is lineêr en stygend.', APP),
    mcq('m16', 'Point P is reflected in the line m. Which point is the image of P?', 'Punt P word in die lyn m gereflekteer. Watter punt is die beeld van P?', ['A', 'B', 'C', 'D'], null, 'P is 3 blocks from the line. The image is straight across, also 3 blocks from the line.', 'P is 3 blokkies van die lyn af. Die beeld is reguit oorkant, ook 3 blokkies van die lyn af.', APP, mirror),
    mcq('m16', 'How many lines of symmetry does a rectangle have if it is not a square?', 'Hoeveel simmetrielyne het ’n reghoek wat nie ’n vierkant is nie?', ['2', '4', '1', '0'], null, 'The two diagonals are not lines of symmetry: the halves do not fold onto each other.', 'Die twee hoeklyne is nie simmetrielyne nie: die helftes vou nie op mekaar nie.'),
    mcq('m17', 'Which object is a polyhedron?', 'Watter voorwerp is ’n veelvlak?', ['Square pyramid', 'Cylinder', 'Cone', 'Sphere'], ['Vierkantige piramide', 'Silinder', 'Keël', 'Sfeer'], 'A polyhedron has only flat faces. The other three have a curved surface.', '’n Veelvlak het net plat vlakke. Die ander drie het ’n geboë oppervlak.'),
    mcq('m17', 'A net has two triangles and three rectangles. Which object does it make?', '’n Net het twee driehoeke en drie reghoeke. Watter voorwerp maak dit?', ['A triangular prism', 'A triangular pyramid', 'A square pyramid', 'A rectangular prism'], ['’n Driehoekige prisma', '’n Driehoekige piramide', '’n Vierkantige piramide', '’n Reghoekige prisma'], 'The two triangles are the bases and the three rectangles go around them.', 'Die twee driehoeke is die basisse en die drie reghoeke gaan om hulle.')
  ],
  num: [
    num('m13', 1, 'What is the next term? 3; 4; 6; 9; 13; …', 'Wat is die volgende term? 3; 4; 6; 9; 13; …', 18, '', ['Add 1, 2, 3, 4 and then 5: 13 + 5 = 18'], ['Tel 1, 2, 3, 4 en dan 5 by: 13 + 5 = 18']),
    num('m13', 1, 'The rule of a sequence is 6 × n − 2. What is the 20th term?', 'Die reël van ’n ry is 6 × n − 2. Wat is die 20ste term?', 118, '', ['6 × 20 − 2 = 118'], ['6 × 20 − 2 = 118']),
    num('m13', 2, 'Squares are made in a row with matchsticks: 1 square needs 4 matchsticks, 2 squares need 7 and 3 squares need 10. How many matchsticks do 15 squares need?', 'Vierkante word met vuurhoutjies in ’n ry gemaak: 1 vierkant het 4 vuurhoutjies nodig, 2 vierkante het 7 nodig en 3 vierkante het 10 nodig. Hoeveel vuurhoutjies het 15 vierkante nodig?', 46, ['matchsticks', 'vuurhoutjies'], ['Every square adds 3, so the rule is 3 × n + 1', '3 × 15 + 1 = 46'], ['Elke vierkant voeg 3 by, so die reël is 3 × n + 1', '3 × 15 + 1 = 46'], APP),
    num('m14', 1, 'What is the value of 4a + 3b if a = 6 and b = 5?', 'Wat is die waarde van 4a + 3b as a = 6 en b = 5?', 39, '', ['4 × 6 + 3 × 5 = 24 + 15 = 39'], ['4 × 6 + 3 × 5 = 24 + 15 = 39']),
    num('m14', 1, 'Find x: 5x + 8 = 43', 'Vind x: 5x + 8 = 43', 7, '', ['What plus 8 is 43? 43 − 8 = 35', '5 times what is 35? 35 ÷ 5 = 7'], ['Wat plus 8 is 43? 43 − 8 = 35', '5 keer wat is 35? 35 ÷ 5 = 7']),
    num('m14', 2, 'Four tickets and a popcorn of R35 cost R255 together. How many rand does one ticket cost?', 'Vier kaartjies en springmielies van R35 kos saam R255. Hoeveel rand kos een kaartjie?', 55, ['rand', 'rand'], ['Number sentence: 4x + 35 is 255', '255 − 35 = 220', '220 ÷ 4 = 55'], ['Getallesin: 4x + 35 is 255', '255 − 35 = 220', '220 ÷ 4 = 55'], APP),
    num('m15', 1, 'The graph shows a trip by car: the distance from home (km) against the time (h). For how many hours does the car stand still?', 'Die grafiek wys ’n rit met ’n motor: die afstand van die huis af (km) teen die tyd (h). Vir hoeveel uur staan die motor stil?', 1, ['h', 'h'], ['The line is level from 2 h to 3 h: 3 − 2 = 1'], ['Die lyn is gelyk van 2 h tot 3 h: 3 − 2 = 1'], APP, trip),
    num('m15', 2, 'The graph shows the same trip. What is the speed of the car in the first 2 hours?', 'Die grafiek wys dieselfde rit. Wat is die motor se spoed in die eerste 2 uur?', 60, 'km/h', ['After 2 hours the car is 120 km from home.', '120 ÷ 2 = 60'], ['Ná 2 uur is die motor 120 km van die huis af.', '120 ÷ 2 = 60'], APP, trip),
    num('m16', 2, 'A photo of 6 cm by 9 cm is enlarged. The side of 6 cm becomes 15 cm. How long does the side of 9 cm become?', '’n Foto van 6 cm by 9 cm word vergroot. Die sy van 6 cm word 15 cm. Hoe lank word die sy van 9 cm?', 22.5, 'cm', ['Scale factor: 15 ÷ 6 = 2,5', '9 × 2,5 = 22,5'], ['Skaalfaktor: 15 ÷ 6 = 2,5', '9 × 2,5 = 22,5'], APP),
    num('m17', 1, 'How many edges does a hexagonal prism have? (Its base has 6 sides.)', 'Hoeveel ribbes het ’n seshoekige prisma? (Sy basis het 6 sye.)', 18, ['edges', 'ribbes'], ['6 at the top, 6 at the bottom and 6 that join them: 3 × 6 = 18'], ['6 bo, 6 onder en 6 wat hulle verbind: 3 × 6 = 18'])
  ],
  match: { type: 'match', topic: 'm16', q: 'Match each transformation to what happens to the shape.', qAf: 'Pas elke transformasie by wat met die vorm gebeur.',
    pairs: [['Translation', 'It slides without turning'], ['Reflection', 'It is flipped over a line'], ['Rotation', 'It turns about a point'], ['Enlargement', 'It gets bigger but keeps its shape']],
    pairsAf: [['Translasie', 'Dit skuif sonder om te draai'], ['Refleksie', 'Dit word oor ’n lyn omgedop'], ['Rotasie', 'Dit draai om ’n punt'], ['Vergroting', 'Dit word groter maar behou sy vorm']],
    explain: 'After the first three the image is congruent. After an enlargement it is similar.', explainAf: 'Ná die eerste drie is die beeld kongruent. Ná ’n vergroting is dit gelykvormig.' },
  order: { type: 'order', topic: 'm17', q: 'Put the objects in order from the fewest faces to the most faces.', qAf: 'Sit die voorwerpe in volgorde van die minste vlakke na die meeste vlakke.',
    steps: ['Triangular pyramid', 'Square pyramid', 'Cube', 'Hexagonal prism'], stepsAf: ['Driehoekige piramide', 'Vierkantige piramide', 'Kubus', 'Seshoekige prisma'],
    explain: 'They have 4, 5, 6 and 8 faces.', explainAf: 'Hulle het 4, 5, 6 en 8 vlakke.', skill: APP }
}));

/* ───────── Term 4 ───────── */
E.push(test(4,
  { m18: 'Integers', m19: 'Patterns and Algebra with Integers', m20: 'Data Handling', m21: 'Probability' },
  { m18: 'Heelgetalle (Positief en Negatief)', m19: 'Patrone en Algebra met Negatiewe Getalle', m20: 'Datahantering', m21: 'Waarskynlikheid' }, {
  mcq: [
    mcq('m18', 'What is −15 + 9?', 'Wat is −15 + 9?', ['−6', '6', '−24', '24'], null, 'The difference is 6. −15 is further from 0, so the answer is negative.', 'Die verskil is 6. −15 is verder van 0 af, so die antwoord is negatief.'),
    mcq('m18', 'Which sum has the same answer as 4 − (−7)?', 'Watter som het dieselfde antwoord as 4 − (−7)?', ['4 + 7', '4 − 7', '−4 + 7', '−4 − 7'], null, 'Subtracting −7 is the same as adding its opposite, 7.', 'Om −7 af te trek, is dieselfde as om sy teenoorgestelde, 7, by te tel.'),
    mcq('m19', 'What is the next term? 11; 5; −1; −7; …', 'Wat is die volgende term? 11; 5; −1; −7; …', ['−13', '−1', '−14', '13'], null, 'Subtract 6 every time: −7 − 6 = −13.', 'Trek elke keer 6 af: −7 − 6 = −13.'),
    mcq('m20', 'You want to know what sport the learners of your school like. Which sample is the best?', 'Jy wil weet van watter sport die leerders van jou skool hou. Watter steekproef is die beste?', ['10 learners from every grade, drawn from a hat', 'The first rugby team', 'Your five best friends', 'All the learners at the swimming pool'], ['10 leerders uit elke graad, uit ’n hoed getrek', 'Die eerste rugbyspan', 'Jou vyf beste vriende', 'Al die leerders by die swembad'], 'Everybody must have the same chance to be chosen. The other samples are biased.', 'Almal moet dieselfde kans hê om gekies te word. Die ander steekproewe is bevooroordeeld.', APP),
    mcq('m20', 'Five players earn R200, R210, R220, R230 and R2 000. Which one best describes what a player usually earns?', 'Vyf spelers verdien R200, R210, R220, R230 en R2 000. Watter een beskryf die beste wat ’n speler gewoonlik verdien?', ['The median', 'The mean', 'The range', 'The biggest number'], ['Die mediaan', 'Die gemiddelde', 'Die variasiewydte', 'Die grootste getal'], 'The R2 000 pulls the mean up to R572. The median is R220.', 'Die R2 000 trek die gemiddelde op tot R572. Die mediaan is R220.', APP),
    mcq('m20', 'Which graph is best for the masses of 60 learners in the intervals 30–40 kg, 40–50 kg and 50–60 kg?', 'Watter grafiek is die beste vir die massas van 60 leerders in die intervalle 30–40 kg, 40–50 kg en 50–60 kg?', ['A histogram', 'A pie chart', 'A double bar graph', 'A stem-and-leaf display'], ['’n Histogram', '’n Sirkelgrafiek', '’n Dubbelstaafgrafiek', '’n Stam-en-blaar-diagram'], 'The data are numbers in intervals that follow each other, so the bars touch.', 'Die data is getalle in intervalle wat op mekaar volg, so die stawe raak.'),
    mcq('m21', 'You spin the spinner once. All the sectors are equal. What is the probability of a 1?', 'Jy draai die tolletjie een keer. Al die sektore is ewe groot. Wat is die waarskynlikheid van ’n 1?', ['3/8', '1/8', '1/5', '3/5'], null, 'Three of the 8 equal sectors have a 1.', 'Drie van die 8 gelyke sektore het ’n 1.', APP, spinner),
    mcq('m21', 'A coin lands on heads four times in a row. What is the probability of heads on the next throw?', '’n Munt val vier keer na mekaar op kop. Wat is die waarskynlikheid van kop by die volgende gooi?', ['1/2', '1/5', '4/5', '1'], null, 'The coin does not remember the earlier throws.', 'Die munt onthou nie die vorige gooie nie.', APP)
  ],
  num: [
    num('m18', 1, 'Work out −8 − 13.', 'Bereken −8 − 13.', -21, '', ['−8 − 13 = −8 + (−13) = −21'], ['−8 − 13 = −8 + (−13) = −21']),
    num('m18', 1, 'Work out −12 − (−20).', 'Bereken −12 − (−20).', 8, '', ['−12 − (−20) = −12 + 20 = 8'], ['−12 − (−20) = −12 + 20 = 8']),
    num('m18', 2, 'At 05:00 it is −6 °C in Sutherland. By 12:00 it is 17 degrees warmer, and by 22:00 it is 14 degrees colder than at 12:00. What is the temperature at 22:00?', 'Om 05:00 is dit −6 °C op Sutherland. Teen 12:00 is dit 17 grade warmer, en teen 22:00 is dit 14 grade kouer as om 12:00. Wat is die temperatuur om 22:00?', -3, '°C', ['At 12:00: −6 + 17 = 11', 'At 22:00: 11 − 14 = −3'], ['Om 12:00: −6 + 17 = 11', 'Om 22:00: 11 − 14 = −3'], APP),
    num('m19', 1, 'What is the value of p − q if p = −4 and q = 9?', 'Wat is die waarde van p − q as p = −4 en q = 9?', -13, '', ['−4 − 9 = −13'], ['−4 − 9 = −13']),
    num('m19', 1, 'Find x: x + 15 = 6', 'Vind x: x + 15 = 6', -9, '', ['What plus 15 is 6? 6 − 15 = −9'], ['Wat plus 15 is 6? 6 − 15 = −9']),
    num('m19', 2, 'The rule of a sequence is 12 − 5 × n. What is the 10th term?', 'Die reël van ’n ry is 12 − 5 × n. Wat is die 10de term?', -38, '', ['12 − 5 × 10 = 12 − 50 = −38'], ['12 − 5 × 10 = 12 − 50 = −38'], APP),
    num('m20', 1, 'The stem-and-leaf display shows the ages of nine players. 1 | 4 means 14. What is the median age?', 'Die stam-en-blaar-diagram wys die ouderdomme van nege spelers. 1 | 4 beteken 14. Wat is die mediaan?', 23, ['years', 'jaar'], ['In order: 14, 18, 19, 20, 23, 23, 27, 31, 35', 'The fifth of the nine numbers is in the middle: 23'], ['In volgorde: 14, 18, 19, 20, 23, 23, 27, 31, 35', 'Die vyfde van die nege getalle is in die middel: 23'], null, stem),
    num('m20', 2, 'Five learners score 6, 9, 4, 8 and 8. What is the mean?', 'Vyf leerders behaal 6, 9, 4, 8 en 8. Wat is die gemiddelde?', 7, '', ['6 + 9 + 4 + 8 + 8 = 35', '35 ÷ 5 = 7'], ['6 + 9 + 4 + 8 + 8 = 35', '35 ÷ 5 = 7']),
    num('m20', 1, 'In a pie chart, 35% of 80 learners walk to school. How many learners is that?', 'In ’n sirkelgrafiek stap 35% van 80 leerders skool toe. Hoeveel leerders is dit?', 28, ['learners', 'leerders'], ['35/100 × 80 = 28'], ['35/100 × 80 = 28'], APP),
    num('m21', 2, 'You throw a die 90 times. How many times do you expect a number bigger than 4?', 'Jy gooi ’n dobbelsteen 90 keer. Hoeveel keer verwag jy ’n getal groter as 4?', 30, ['times', 'keer'], ['5 and 6 are bigger than 4, so the probability is 2/6 = 1/3', '90 ÷ 3 = 30'], ['5 en 6 is groter as 4, so die waarskynlikheid is 2/6 = 1/3', '90 ÷ 3 = 30'], APP)
  ],
  match: { type: 'match', topic: 'm20', q: 'The data is 3; 5; 5; 8; 14. Match each word to its value.', qAf: 'Die data is 3; 5; 5; 8; 14. Pas elke woord by sy waarde.',
    pairs: [['Mean', '7'], ['Mode', '5, because it comes most often'], ['Range', '11'], ['Highest value', '14']], pairsAf: [['Gemiddelde', '7'], ['Modus', '5, want dit kom die meeste voor'], ['Variasiewydte', '11'], ['Hoogste waarde', '14']],
    explain: 'Mean: 3 + 5 + 5 + 8 + 14 = 35 and 35 ÷ 5 = 7. Range: 14 − 3 = 11.', explainAf: 'Gemiddelde: 3 + 5 + 5 + 8 + 14 = 35 en 35 ÷ 5 = 7. Variasiewydte: 14 − 3 = 11.', skill: APP },
  order: { type: 'order', topic: 'm21', q: 'You throw a normal die. Put the events in order from least likely to most likely.', qAf: 'Jy gooi ’n gewone dobbelsteen. Sit die gebeurtenisse in volgorde van die minste waarskynlik na die mees waarskynlik.',
    steps: ['A 7', 'A 6', 'An even number', 'A number smaller than 6'], stepsAf: ['’n 7', '’n 6', '’n Ewe getal', '’n Getal kleiner as 6'],
    explain: 'The probabilities are 0, 1/6, 3/6 and 5/6.', explainAf: 'Die waarskynlikhede is 0, 1/6, 3/6 en 5/6.', skill: APP }
}));

const mf = path.join(DIR, 'manifest.json'), man = JSON.parse(fs.readFileSync(mf, 'utf8'));
E.forEach(e => { const i = man.quizzes.findIndex(q => q.id === e.id); if (i >= 0) man.quizzes[i] = e; else man.quizzes.push(e); });
// Keep the manifest's one-entry-per-line style.
fs.writeFileSync(mf, '{\n  "version": ' + man.version + ',\n  "quizzes": [\n' + man.quizzes.map(q => '    ' + JSON.stringify(q).replace(/":/g, '": ').replace(/,"/g, ', "').replace(/^\{/, '{ ').replace(/\}$/, ' }')).join(',\n') + '\n  ]' + Object.keys(man).filter(k => k !== 'version' && k !== 'quizzes').map(k => ',\n  "' + k + '": ' + JSON.stringify(man[k])).join('') + '\n}\n');
console.log('wrote', E.map(e => e.id).join(', ') + ';', S.sums, 'sums checked');
