// Grade 6 Math Magician, Chapter 12: Decimal fractions (one bilingual source). Run: node scripts/math-gr6/gen_ch12.js
// CAPS 2011 Gr 6 (1.3, Term 2): place value, compare and order, count, add and subtract to 2 decimal places, × 10 and × 100, common fraction ↔ decimal.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch12.js');
const { F, grid100 } = require('./sims_ch4.js');
const { d, rd, dline } = S;
const T = [];
const inp = (k, t, w) => `<input class="g4-input" data-k="${k}" inputmode="decimal" aria-label="${t}" style="width:${w || 100}px;padding:8px 6px;text-align:center">`;
const PV = { en: ['Th', 'H', 'T', 'U', 't', 'h'], af: ['D', 'H', 'T', 'E', 't', 'h'] };
const NM = { en: ['tens', 'units', 'tenths', 'hundredths'], af: ['tiene', 'ene', 'tiendes', 'honderdstes'] };
/* Place value table: digits from tens to hundredths. */
const pv = (l, digits) => { const H = l === 'en' ? ['tens', 'units', 'tenths', 'hundredths'] : ['tiene', 'ene', 'tiendes', 'honderdstes'], e = i => i === 1 ? ';border-right:4px solid #f59e0b' : ''; return `<table style="border-collapse:collapse;margin:8px 0;text-align:center"><tr>${H.map((h, i) => `<th style="border:1px solid currentColor;padding:4px 7px;font-size:14px${e(i)}">${h}</th>`).join('')}</tr><tr>${digits.map((c, i) => `<td style="border:1px solid currentColor;padding:4px 7px;font-size:24px;font-weight:800${e(i)}">${c}</td>`).join('')}</tr></table>`; };
/* Column sum with the commas under each other. */
const col = (a, b, op, ans) => `<span class="g4-col" style="display:block;max-width:210px;box-sizing:border-box;margin:8px 0" role="img" aria-label="${a} ${op} ${b} = ${ans}">${a.padStart(8)}\n${op}${b.padStart(7)}<span style="display:block;border-top:2px solid currentColor">${ans.padStart(8)}</span></span>`;

/* ───────────── 1201 Tenths and hundredths as decimals ───────────── */
T.push(topic({
  id: 1201, name: ['Reading decimals', 'Desimale lees'], full: ['Tenths and hundredths as decimal fractions', 'Tiendes en honderdstes as desimale breuke'],
  sticker: 'coins',
  intro: ['A bread costs R18,99. A learner is 1,52 m tall. The <strong>decimal comma</strong> separates the whole numbers from the parts that are smaller than 1.',
    '\'n Brood kos R18,99. \'n Leerder is 1,52 m lank. Die <strong>desimale komma</strong> skei die heelgetalle van die dele wat kleiner as 1 is.'],
  def: [[['Places after the comma', pv('en', ['', 3, 4, 7]) + 'The first place after the comma shows <strong>tenths</strong>. The second place shows <strong>hundredths</strong>.<br>' + `3,47 = 3 + ${F(4, 10)} + ${F(7, 100)}<br>We say “three comma four seven”.`],
    ['Plekke ná die komma', pv('af', ['', 3, 4, 7]) + 'Die eerste plek ná die komma wys <strong>tiendes</strong>. Die tweede plek wys <strong>honderdstes</strong>.<br>' + `3,47 = 3 + ${F(4, 10)} + ${F(7, 100)}<br>Ons sê “drie komma vier sewe”.`]],
  [['Fractions and decimals', grid100(37) + `${F(37, 100)} = 0,37 &nbsp; ${F(3, 10)} = 0,3 &nbsp; ${F(7, 100)} = 0,07<br>Write 0 to show that there are no wholes or no tenths.<br>0,3 and 0,30 are equal, because ${F(3, 10)} = ${F(30, 100)}.`],
    ['Breuke en desimale', grid100(37) + `${F(37, 100)} = 0,37 &nbsp; ${F(3, 10)} = 0,3 &nbsp; ${F(7, 100)} = 0,07<br>Skryf 0 om te wys dat daar geen heles of geen tiendes is nie.<br>0,3 en 0,30 is gelyk, want ${F(3, 10)} = ${F(30, 100)}.`]]],
  ex: [[['Change a fraction to a decimal', [`First change it to tenths or hundredths: ${F(2, 5)} = ${F(4, 10)} = 0,4`, `${F(3, 4)} = ${F(75, 100)} = 0,75`, `${F(1, 20)} = ${F(5, 100)} = 0,05 (and not 0,5)`]], ['Verander \'n breuk na \'n desimaal', [`Verander dit eers na tiendes of honderdstes: ${F(2, 5)} = ${F(4, 10)} = 0,4`, `${F(3, 4)} = ${F(75, 100)} = 0,75`, `${F(1, 20)} = ${F(5, 100)} = 0,05 (en nie 0,5 nie)`]]],
    [['Change a decimal to a fraction', [`0,45 is 45 hundredths: ${F(45, 100)}. Divide both numbers by 5: ${F(9, 20)}.`, `0,06 is 6 hundredths: ${F(6, 100)}. Divide both numbers by 2: ${F(3, 50)}.`, 'A fraction is in its simplest form when no whole number bigger than 1 divides into both numbers.']],
    ['Verander \'n desimaal na \'n breuk', [`0,45 is 45 honderdstes: ${F(45, 100)}. Deel albei getalle deur 5: ${F(9, 20)}.`, `0,06 is 6 honderdstes: ${F(6, 100)}. Deel albei getalle deur 2: ${F(3, 50)}.`, '\'n Breuk is in sy eenvoudigste vorm wanneer geen heelgetal groter as 1 in albei getalle deel nie.']]]],
  title: ['Shade the Decimal', 'Kleur die desimaal in'],
  how: ['The big square is 1. A column is one tenth. A small square is one hundredth.', 'Die groot vierkant is 1. \'n Kolom is een tiende. \'n Klein vierkantjie is een honderdste.'],
  mk: l => { const t = l === 'en' ? 'tenth' : 'tiende', h = l === 'en' ? 'hundredth' : 'honderdste'; return `<div class="g4-big" data-k="goal" style="margin:8px 0"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 244 244" style="max-width:290px;margin:0 auto" aria-hidden="true"></svg></div><p data-k="live" style="font-size:18px;text-align:center;margin:6px 0"></p><div class="g4-row"><button class="g4-btn ghost" data-d="-10">− 1 ${t}</button><button class="g4-btn" data-d="10">+ 1 ${t}</button><button class="g4-btn ghost" data-d="-1">− 1 ${h}</button><button class="g4-btn" data-d="1">+ 1 ${h}</button></div>`; },
  L: {
    en: { d, goal: s => 'Shade ' + s, live: (t, h) => `${t} tenth${t === 1 ? '' : 's'} and ${h} hundredth${h === 1 ? '' : 's'}`, ask: 'Look at the first place after the comma, and then at the second place.', good: (s, t, h, n) => `Correct! ${s} = ${t} tenth${t === 1 ? '' : 's'} + ${h} hundredth${h === 1 ? '' : 's'} = ${n}/100`, swap: 'You changed the places around. The tenths come first, right after the comma.', bad: (t, h) => `Look again: this number has ${t} tenth${t === 1 ? '' : 's'} and ${h} hundredth${h === 1 ? '' : 's'}.` },
    af: { d, goal: s => 'Kleur ' + s + ' in', live: (t, h) => `${t} tiende${t === 1 ? '' : 's'} en ${h} honderdste${h === 1 ? '' : 's'}`, ask: 'Kyk na die eerste plek ná die komma, en dan na die tweede plek.', good: (s, t, h, n) => `Reg! ${s} = ${t} tiende${t === 1 ? '' : 's'} + ${h} honderdste${h === 1 ? '' : 's'} = ${n}/100`, swap: 'Jy het die plekke omgeruil. Die tiendes kom eerste, reg ná die komma.', bad: (t, h) => `Kyk weer: hierdie getal het ${t} tiende${t === 1 ? '' : 's'} en ${h} honderdste${h === 1 ? '' : 's'}.` }
  },
  fn: S.s1201,
  tip: ['Do not say “zero comma thirty-seven”. Say each digit: “zero comma three seven”. Then you will not think that 0,37 is bigger than 0,4.', 'Moenie “nul komma sewe-en-dertig” sê nie. Sê elke syfer: “nul komma drie sewe”. Dan sal jy nie dink dat 0,37 groter as 0,4 is nie.'],
  qs: [
    Q('Which decimal shows the part that is shaded?' + grid100(62), 'Watter desimaal wys die deel wat ingekleur is?' + grid100(62), 1, 'K', ['There are 6 full columns (tenths) and 2 small squares.', 'Daar is 6 vol kolomme (tiendes) en 2 klein vierkantjies.'], ['6 tenths and 2 hundredths → 0,62', '6 tiendes en 2 honderdstes → 0,62'], ['6,2', '0,62', '0,26', '0,062']),
    Q(`Write ${F(7, 10)} as a decimal.`, `Skryf ${F(7, 10)} as \'n desimaal.`, '0,7', 'K', ['Tenths are in the first place after the comma.', 'Tiendes is in die eerste plek ná die komma.'], '7/10 = 0,7'),
    Q(`Write ${F(9, 100)} as a decimal.`, `Skryf ${F(9, 100)} as \'n desimaal.`, '0,09', 'R', ['There are no tenths. Write a 0 in that place.', 'Daar is geen tiendes nie. Skryf \'n 0 in daardie plek.'], '9/100 = 0,09'),
    Q('What is the value of the 6 in 4,86?', 'Wat is die waarde van die 6 in 4,86?', 3, 'R', ['The 6 is in the second place after the comma.', 'Die 6 is in die tweede plek ná die komma.'], ['4,86 = 4 units + 8 tenths + 6 hundredths', '4,86 = 4 ene + 8 tiendes + 6 honderdstes'], [['6 tens', '6 units', '6 tenths', '6 hundredths'], ['6 tiene', '6 ene', '6 tiendes', '6 honderdstes']]),
    Q(`Write ${F(3, 5)} as a decimal.`, `Skryf ${F(3, 5)} as \'n desimaal.`, '0,6', 'R', ['Change the fifths to tenths first.', 'Verander die vyfdes eers na tiendes.'], '3/5 = 6/10 = 0,6'),
    Q('Write as a decimal: 2 units and 4 hundredths', 'Skryf as \'n desimaal: 2 ene en 4 honderdstes', '2,04', 'C', ['How many tenths are there?', 'Hoeveel tiendes is daar?'], ['2 units, 0 tenths and 4 hundredths → 2,04', '2 ene, 0 tiendes en 4 honderdstes → 2,04']),
    Q('Which number is equal to 0,4?', 'Watter getal is gelyk aan 0,4?', 2, 'C', ['0,4 = 4/10', '0,4 = 4/10'], '0,4 = 4/10 = 40/100', ['4/100', '1/4', '40/100', '14/10']),
    Q('A rope of 1 m is cut into 20 equal pieces. Musa uses 7 pieces. What part of the rope is that? Give the answer as a decimal.', '\'n Tou van 1 m word in 20 gelyke stukke gesny. Musa gebruik 7 stukke. Watter deel van die tou is dit? Gee die antwoord as \'n desimaal.', '0,35', 'P', ['7/20 = □/100', '7/20 = □/100'], '7/20 = 35/100 = 0,35')
  ],
  wb: [
    ['Write as a decimal.', 'Skryf as \'n desimaal.', [['3/10', null, 1, '0,3'], ['81/100', null, 1, '0,81'], ['6/100', null, 1, '0,06'], ['1/2', null, 1, '0,5', '1/2 = 5/10'], ['1/4', null, 1, '0,25', '1/4 = 25/100'], ['5 9/10', null, 1, '5,9']]],
    ['Write the value of the 5 in each number.', 'Skryf die waarde van die 5 in elke getal.', [['5,38', null, 1, ['5 units', '5 ene']], ['2,56', null, 1, ['5 tenths', '5 tiendes']], ['10,05', null, 1, ['5 hundredths', '5 honderdstes']]]],
    ['Write as a common fraction in its simplest form.', 'Skryf as \'n gewone breuk in sy eenvoudigste vorm.', [['0,9', null, 1, '9/10'], ['0,75', null, 1, '3/4', '75/100 = 3/4'], ['0,08', null, 2, '2/25', '8/100 = 2/25']]]
  ]
}));

/* ───────────── 1202 Compare and order decimals ───────────── */
T.push(topic({
  id: 1202, name: ['Compare and order decimals', 'Vergelyk en orden desimale'], full: ['Comparing and ordering decimal fractions', 'Desimale breuke vergelyk en orden'],
  sticker: 'cheetah',
  intro: ['In long jump, Lebo jumps 3,5 m and Chris jumps 3,38 m. Who jumps further? 38 is bigger than 5, but be careful: the <strong>place</strong> of a digit is important.',
    'In verspring spring Lebo 3,5 m en Chris spring 3,38 m. Wie spring verder? 38 is groter as 5, maar wees versigtig: die <strong>plek</strong> van \'n syfer is belangrik.'],
  def: [[['Compare place by place', '1. Compare the units.<br>2. If they are equal, compare the tenths.<br>3. If they are equal too, compare the hundredths.<br>It helps to write the same number of places: <span class="math">3,5 = 3,50</span>. Now you can see that <span class="math">3,50 > 3,38</span>.' + dline(300, 400, 50, 10, [[338, '3,38'], [350, '3,5']])],
    ['Vergelyk plek vir plek', '1. Vergelyk die ene.<br>2. As hulle gelyk is, vergelyk die tiendes.<br>3. As hulle ook gelyk is, vergelyk die honderdstes.<br>Dit help om ewe veel plekke te skryf: <span class="math">3,5 = 3,50</span>. Nou kan jy sien dat <span class="math">3,50 > 3,38</span>.' + dline(300, 400, 50, 10, [[338, '3,38'], [350, '3,5']])]]],
  ex: [[['Arrange from smallest to biggest: 0,6; 0,06; 0,56; 0,65', ['Write two places: 0,60; 0,06; 0,56; 0,65', 'Think of hundredths: 60; 6; 56; 65', '0,06 &lt; 0,56 &lt; 0,6 &lt; 0,65']], ['Rangskik van kleinste na grootste: 0,6; 0,06; 0,56; 0,65', ['Skryf twee plekke: 0,60; 0,06; 0,56; 0,65', 'Dink aan honderdstes: 60; 6; 56; 65', '0,06 &lt; 0,56 &lt; 0,6 &lt; 0,65']]],
  [['Zoom in on a number line', [dline(120, 130, 10, 1, [[127, '?']]), 'From 1,2 to 1,3 is one tenth. It is cut into 10 parts, so each small step is one hundredth.', 'The arrow is 7 steps after 1,2: the number is 1,27.']], ['Zoem in op \'n getallelyn', [dline(120, 130, 10, 1, [[127, '?']]), 'Van 1,2 tot 1,3 is een tiende. Dit is in 10 dele gesny, so elke klein stap is een honderdste.', 'Die pyl is 7 stappe ná 1,2: die getal is 1,27.']]]],
  title: ['Smallest First', 'Kleinste eerste'],
  how: ['Tap the numbers in order, from the smallest to the biggest.', 'Tik op die getalle in volgorde, van die kleinste na die grootste.'],
  btn: 'new',
  mk: () => '<div class="g4-row" data-k="cards" style="margin:14px 0"></div><div data-k="line"></div>',
  L: {
    en: { d, dline, ask: 'Which number is the smallest?', next: 'Good. Which one comes next?', bad: (a, b) => `Not yet. Write two places after the comma: ${b} is smaller than ${a}.`, good: s => `Correct! ${s}` },
    af: { d, dline, ask: 'Watter getal is die kleinste?', next: 'Goed. Watter een kom volgende?', bad: (a, b) => `Nog nie. Skryf twee plekke ná die komma: ${b} is kleiner as ${a}.`, good: s => `Reg! ${s}` }
  },
  fn: S.s1202,
  tip: ['More digits does not mean a bigger number. 0,09 has more digits than 0,5, but it is much smaller.', 'Meer syfers beteken nie \'n groter getal nie. 0,09 het meer syfers as 0,5, maar dit is baie kleiner.'],
  qs: [
    Q('Which number is the biggest?', 'Watter getal is die grootste?', 3, 'K', ['Compare the tenths.', 'Vergelyk die tiendes.'], '0,5 = 0,50; 0,50 > 0,45; 0,45 > 0,39; 0,39 > 0,09', ['0,45', '0,09', '0,39', '0,5']),
    Q('Which sign is right? 0,7 □ 0,70', 'Watter teken is reg? 0,7 □ 0,70', 2, 'K', ['7 tenths = 70 hundredths', '7 tiendes = 70 honderdstes'], '7/10 = 70/100, so 0,7 = 0,70', ['&lt;', '&gt;', '=']),
    Q('Which number is at the arrow?' + dline(0, 100, 50, 10, [[60, '?']]), 'Watter getal is by die pyl?' + dline(0, 100, 50, 10, [[60, '?']]), '0,6', 'R', ['Each small step is one tenth.', 'Elke klein stap is een tiende.'], ['0,5 and one more tenth: 0,5 + 0,1 = 0,6', '0,5 en nog een tiende: 0,5 + 0,1 = 0,6']),
    Q('Which number is at the arrow?' + dline(240, 250, 10, 1, [[244, '?']]), 'Watter getal is by die pyl?' + dline(240, 250, 10, 1, [[244, '?']]), '2,44', 'R', ['Each small step is one hundredth.', 'Elke klein stap is een honderdste.'], ['2,4 and 4 hundredths: 2,4 + 0,04 = 2,44', '2,4 en 4 honderdstes: 2,4 + 0,04 = 2,44']),
    Q('Which list goes from the smallest to the biggest?', 'Watter lys gaan van die kleinste na die grootste?', 0, 'R', ['Write each number with two places after the comma.', 'Skryf elke getal met twee plekke ná die komma.'], '1,03 &lt; 1,13 &lt; 1,30 &lt; 1,31 → 1,03; 1,13; 1,3; 1,31', ['1,03; 1,13; 1,3; 1,31', '1,3; 1,03; 1,13; 1,31', '1,03; 1,3; 1,13; 1,31', '1,31; 1,3; 1,13; 1,03']),
    Q('Which decimal is exactly halfway between 0,3 and 0,4?', 'Watter desimaal is presies in die middel tussen 0,3 en 0,4?', '0,35', 'C', ['Write 0,30 and 0,40.', 'Skryf 0,30 en 0,40.'], ['35 hundredths is halfway between 30 and 40 hundredths → 0,35', '35 honderdstes is in die middel tussen 30 en 40 honderdstes → 0,35']),
    Q('Sam says: “0,12 is bigger than 0,3, because 12 is bigger than 3.” What is the mistake?', 'Sam sê: “0,12 is groter as 0,3, want 12 is groter as 3.” Wat is die fout?', 1, 'C', ['0,3 = 30 hundredths', '0,3 = 30 honderdstes'], ['0,3 has 3 tenths and 0,12 has only 1 tenth. 0,30 > 0,12', '0,3 het 3 tiendes en 0,12 het net 1 tiende. 0,30 > 0,12'], [['12 is not bigger than 3.', 'Sam did not compare the tenths first.', 'The numbers are equal.', 'There is no mistake.'], ['12 is nie groter as 3 nie.', 'Sam het nie eers die tiendes vergelyk nie.', 'Die getalle is gelyk.', 'Daar is geen fout nie.']]),
    Q('Four learners run 100 m. Their times are: Ann 14,8 s; Ben 14,09 s; Cara 14,75 s; Dan 14,1 s. Who wins the race?', 'Vier leerders hardloop 100 m. Hulle tye is: Ann 14,8 s; Ben 14,09 s; Cara 14,75 s; Dan 14,1 s. Wie wen die wedloop?', 1, 'P', ['The winner has the shortest time.', 'Die wenner het die kortste tyd.'], ['14,09 &lt; 14,10 &lt; 14,75 &lt; 14,80. Ben has the shortest time.', '14,09 &lt; 14,10 &lt; 14,75 &lt; 14,80. Ben het die kortste tyd.'], ['Ann', 'Ben', 'Cara', 'Dan'])
  ],
  wb: [
    ['Fill in <, > or =.', 'Vul <, > of = in.', [['0,8 □ 0,08', null, 1, '>'], ['2,5 □ 2,50', null, 1, '='], ['6,19 □ 6,2', null, 1, '<'], ['0,99 □ 1', null, 1, '<']]],
    ['Arrange from biggest to smallest: 4,4; 4,04; 4,44; 4,14; 4', 'Rangskik van grootste na kleinste: 4,4; 4,04; 4,44; 4,14; 4', [['', '', 3, '4,44; 4,4; 4,14; 4,04; 4']]],
    ['Write two decimals between 1,7 and 1,8.', 'Skryf twee desimale tussen 1,7 en 1,8.', [['', '', 2, '—', 'For example 1,72 and 1,79 (any of 1,71 to 1,79)', 'Byvoorbeeld 1,72 en 1,79 (enige van 1,71 tot 1,79)']]]
  ]
}));

/* ───────────── 1203 Counting in decimals ───────────── */
T.push(topic({
  id: 1203, name: ['Counting in decimals', 'In desimale tel'], full: ['Counting forwards and backwards in decimals', 'Vorentoe en agtertoe in desimale tel'],
  sticker: 'water',
  intro: ['A tap drips. After every hour there is 0,03 ℓ more water in the jug: 0,03; 0,06; 0,09; … What comes next? Many people get this wrong!',
    '\'n Kraan drup. Ná elke uur is daar 0,03 ℓ meer water in die beker: 0,03; 0,06; 0,09; … Wat kom volgende? Baie mense kry dit verkeerd!'],
  def: [[['When a place is full', '10 hundredths make 1 tenth. 10 tenths make 1 unit.<br><span class="math">0,09 + 0,01 = 0,10 = 0,1</span><br><span class="math">0,9 + 0,1 = 1,0 = 1</span><br>So after 0,09 comes: <span class="math">0,09 + 0,03 = 0,12</span>. That is 12 hundredths, and not 0,012.'],
    ['As \'n plek vol is', '10 honderdstes maak 1 tiende. 10 tiendes maak 1 eenheid.<br><span class="math">0,09 + 0,01 = 0,10 = 0,1</span><br><span class="math">0,9 + 0,1 = 1,0 = 1</span><br>So ná 0,09 kom: <span class="math">0,09 + 0,03 = 0,12</span>. Dit is 12 honderdstes, en nie 0,012 nie.']]],
  ex: [[['Count in 0,4s from 0,8', ['8 tenths + 4 tenths = 12 tenths. 12 tenths = 1 unit and 2 tenths.', '0,8 + 0,4 = 1,2; 1,2 + 0,4 = 1,6; 1,6 + 0,4 = 2', 'The chain is 0,8; 1,2; 1,6; 2; 2,4']], ['Tel in 0,4\'e van 0,8 af', ['8 tiendes + 4 tiendes = 12 tiendes. 12 tiendes = 1 eenheid en 2 tiendes.', '0,8 + 0,4 = 1,2; 1,2 + 0,4 = 1,6; 1,6 + 0,4 = 2', 'Die ketting is 0,8; 1,2; 1,6; 2; 2,4']]],
  [['Count backwards in 0,02s from 1,04', ['1,04 − 0,02 = 1,02; 1,02 − 0,02 = 1', '1 = 1,00 = 100 hundredths, so the next number is 98 hundredths: 1 − 0,02 = 0,98', 'The chain is 1,04; 1,02; 1; 0,98; 0,96']], ['Tel agteruit in 0,02\'s van 1,04 af', ['1,04 − 0,02 = 1,02; 1,02 − 0,02 = 1', '1 = 1,00 = 100 honderdstes, so die volgende getal is 98 honderdstes: 1 − 0,02 = 0,98', 'Die ketting is 1,04; 1,02; 1; 0,98; 0,96']]]],
  title: ['Decimal Chain', 'Desimale ketting'],
  how: ['Fill in the rest of the chain.', 'Vul die res van die ketting in.'],
  mk: () => '<div class="g4-row" data-k="row" style="gap:7px;margin:14px 0"></div>',
  L: {
    en: { d, rd, box: 'next number', ask: 'Think of hundredths or tenths. Watch out when a place is full.', good: 'Correct! The whole chain is right.', bad: (p, s, g, P, S) => s % 10 ? `Think of hundredths: ${P} is ${p} hundredths. ${p} ${g > 0 ? '+' : '−'} ${s} = ${p + g * s} hundredths.` : p % 10 ? `Write two places after the comma: work out ${P} ${g > 0 ? '+' : '−'} ${S}.` : `Think of tenths: ${P} is ${p / 10} tenths. ${p / 10} ${g > 0 ? '+' : '−'} ${s / 10} = ${(p + g * s) / 10} tenths.` },
    af: { d, rd, box: 'volgende getal', ask: 'Dink aan honderdstes of tiendes. Pas op as \'n plek vol is.', good: 'Reg! Die hele ketting is reg.', bad: (p, s, g, P, S) => s % 10 ? `Dink aan honderdstes: ${P} is ${p} honderdstes. ${p} ${g > 0 ? '+' : '−'} ${s} = ${p + g * s} honderdstes.` : p % 10 ? `Skryf twee plekke ná die komma: werk ${P} ${g > 0 ? '+' : '−'} ${S} uit.` : `Dink aan tiendes: ${P} is ${p / 10} tiendes. ${p / 10} ${g > 0 ? '+' : '−'} ${s / 10} = ${(p + g * s) / 10} tiendes.` }
  },
  fn: S.s1203,
  tip: ['Test your chain on a calculator: press 0,03 + 0,03 and then = again and again. Many calculators keep adding 0,03.', 'Toets jou ketting op \'n sakrekenaar: druk 0,03 + 0,03 en dan = oor en oor. Baie sakrekenaars hou aan om 0,03 by te tel.'],
  qs: [
    Q('What is the next number? 0,3; 0,6; 0,9; …', 'Wat is die volgende getal? 0,3; 0,6; 0,9; …', '1,2', 'K', ['9 tenths + 3 tenths = 12 tenths', '9 tiendes + 3 tiendes = 12 tiendes'], '0,9 + 0,3 = 1,2'),
    Q('What is the next number? 0,27; 0,28; 0,29; …', 'Wat is die volgende getal? 0,27; 0,28; 0,29; …', 2, 'K', ['29 hundredths + 1 hundredth = 30 hundredths', '29 honderdstes + 1 honderdste = 30 honderdstes'], '0,29 + 0,01 = 0,30 = 0,3', ['0,210', '0,31', '0,3', '3']),
    Q('What is the next number? 2,5; 2,25; 2; …', 'Wat is die volgende getal? 2,5; 2,25; 2; …', '1,75', 'R', ['The step is − 0,25.', 'Die stap is − 0,25.'], '2 − 0,25 = 1,75'),
    Q('What is the next number? 4,94; 4,97; 5; …', 'Wat is die volgende getal? 4,94; 4,97; 5; …', '5,03', 'R', ['The step is 3 hundredths.', 'Die stap is 3 honderdstes.'], '5 + 0,03 = 5,03'),
    Q('You start at 0 and add 0,03 five times. Where are you now?', 'Jy begin by 0 en tel vyf keer 0,03 by. Waar is jy nou?', '0,15', 'R', ['5 × 3 hundredths', '5 × 3 honderdstes'], '0,03; 0,06; 0,09; 0,12; 0,15'),
    Q('Thabo counts: 0,04; 0,06; 0,08; 0,010. What is the mistake?', 'Thabo tel: 0,04; 0,06; 0,08; 0,010. Wat is die fout?', 0, 'C', ['8 hundredths + 2 hundredths = 10 hundredths', '8 honderdstes + 2 honderdstes = 10 honderdstes'], '0,08 + 0,02 = 0,10 = 0,1', [['The last number must be 0,10.', 'The last number must be 0,09.', 'The last number must be 1,0.', 'The step is not 0,02.'], ['Die laaste getal moet 0,10 wees.', 'Die laaste getal moet 0,09 wees.', 'Die laaste getal moet 1,0 wees.', 'Die stap is nie 0,02 nie.']]),
    Q('How many steps of 0,05 do you need to count from 0 to 1?', 'Hoeveel stappe van 0,05 het jy nodig om van 0 tot 1 te tel?', '20', 'C', ['1 = 100 hundredths, and each step is 5 hundredths.', '1 = 100 honderdstes, en elke stap is 5 honderdstes.'], '100 ÷ 5 = 20'),
    Q('A bucket has 1,5 ℓ of water. A tap adds 0,25 ℓ every minute. How many litres are in the bucket after 6 minutes?', '\'n Emmer het 1,5 ℓ water. \'n Kraan voeg elke minuut 0,25 ℓ by. Hoeveel liter is ná 6 minute in die emmer?', '3', 'P', ['Count on in 0,25s, six times.', 'Tel ses keer in 0,25\'s verder.'], '1,5; 1,75; 2; 2,25; 2,5; 2,75; 3', undefined, ['3 ℓ', '3 l'])
  ],
  wb: [
    ['Write the next four numbers.', 'Skryf die volgende vier getalle.', [['0,5; 0,7; 0,9; …', null, 2, '1,1; 1,3; 1,5; 1,7'], ['0,85; 0,9; 0,95; …', null, 2, '1; 1,05; 1,1; 1,15'], ['3,03; 3,02; 3,01; …', null, 2, '3; 2,99; 2,98; 2,97']]],
    ['Count in 0,25s from 0 to 2. Write all the numbers.', 'Tel in 0,25\'s van 0 tot 2. Skryf al die getalle.', [['', '', 3, '0; 0,25; 0,5; 0,75; 1; 1,25; 1,5; 1,75; 2']]],
    ['You press 0,08 on a calculator. What must you add to see 0,2 on the screen?', 'Jy druk 0,08 op \'n sakrekenaar. Wat moet jy bytel om 0,2 op die skerm te sien?', [['', '', 2, '0,12', '0,20 − 0,08 = 0,12']]]
  ]
}));

/* ───────────── 1204 Adding and subtracting decimals ───────────── */
T.push(topic({
  id: 1204, name: ['Adding and subtracting decimals', 'Desimale optel en aftrek'], full: ['Adding and subtracting decimal fractions', 'Desimale breuke optel en aftrek'],
  sticker: 'milk',
  intro: ['Bread costs R18,99 and milk costs R21,50. How much is that altogether, and what change do you get from R50? You already know how to add in columns. Now just <strong>watch the comma</strong>.',
    'Brood kos R18,99 en melk kos R21,50. Hoeveel is dit altesaam, en watter kleingeld kry jy van R50? Jy weet al hoe om in kolomme op te tel. <strong>Let nou net op die komma</strong>.'],
  def: [[['Comma under comma', 'Write the numbers so that the commas are under each other. Then tenths are under tenths and hundredths are under hundredths.' + col('24,75', '8,60', '+', '33,35') + '8,6 has no hundredths. Write it as <strong>8,60</strong>, so that each place has a digit.' + '<br>For a missing number, do the opposite: □ + 1,4 = 6,25, so □ = 6,25 − 1,40 = 4,85.'],
    ['Komma onder komma', 'Skryf die getalle sodat die kommas onder mekaar is. Dan is tiendes onder tiendes en honderdstes onder honderdstes.' + col('24,75', '8,60', '+', '33,35') + '8,6 het geen honderdstes nie. Skryf dit as <strong>8,60</strong>, sodat elke plek \'n syfer het.' + '<br>Vir \'n ontbrekende getal doen jy die teenoorgestelde: □ + 1,4 = 6,25, so □ = 6,25 − 1,40 = 4,85.']]],
  ex: [[['15,2 − 6,85', ['Estimate: 15 − 7 = 8', 'Write 15,2 as 15,20.' + col('15,20', '6,85', '−', '8,35'), 'Hundredths: 0 is smaller than 5, so exchange 1 tenth for 10 hundredths: 10 − 5 = 5', 'Check: 8,35 + 6,85 = 15,2, and 8,35 is close to the estimate.']], ['15,2 − 6,85', ['Skat: 15 − 7 = 8', 'Skryf 15,2 as 15,20.' + col('15,20', '6,85', '−', '8,35'), 'Honderdstes: 0 is kleiner as 5, so ruil 1 tiende vir 10 honderdstes om: 10 − 5 = 5', 'Toets: 8,35 + 6,85 = 15,2, en 8,35 is naby die skatting.']]],
    [['Exchange across zeros: 8 − 2,36', ['Write 8 as 8,00. There are no hundredths and no tenths, so start at the units.', 'Exchange 1 unit for 10 tenths. Then exchange 1 of those tenths for 10 hundredths. Now you have 7 units, 9 tenths and 10 hundredths.', 'Hundredths: <span class="math">10 − 6 = 4</span>. Tenths: <span class="math">9 − 3 = 6</span>. Units: <span class="math">7 − 2 = 5</span>.', '<span class="math">8,00 − 2,36 = 5,64</span>. Check: <span class="math">5,64 + 2,36 = 8</span>']],
    ['Ruil oor nulle heen om: 8 − 2,36', ['Skryf 8 as 8,00. Daar is geen honderdstes en geen tiendes nie, so begin by die ene.', 'Ruil 1 een om vir 10 tiendes. Ruil dan 1 van daardie tiendes om vir 10 honderdstes. Nou het jy 7 ene, 9 tiendes en 10 honderdstes.', 'Honderdstes: <span class="math">10 − 6 = 4</span>. Tiendes: <span class="math">9 − 3 = 6</span>. Ene: <span class="math">7 − 2 = 5</span>.', '<span class="math">8,00 − 2,36 = 5,64</span>. Toets: <span class="math">5,64 + 2,36 = 8</span>']]]],
  title: ['Comma under Comma', 'Komma onder komma'],
  how: ['Type one digit in each box. Begin on the right.', 'Tik een syfer in elke blokkie. Begin aan die regterkant.'],
  mk: () => '<div class="g4-big" data-k="task"></div><div data-k="grid" style="margin:10px 0"></div>',
  L: {
    en: { d, cols: ['T', 'U', 't', 'h'], names: NM.en, ask: 'If a place is empty, think of a 0 there.', good: s => `Correct! ${s}`, why: (p, add, a, b, c, r, ex) => `Look at the ${p}: ` + (add ? `${a} + ${b}${c ? ' + 1 (carried)' : ''} = ${r}${r > 9 ? '. Write ' + r % 10 + ' and carry 1.' : ''}` : `${c ? a + ' gave 1 away. ' : ''}${ex ? 'There is not enough to subtract ' + b + ', so exchange 1 from the next place. ' : ''}${ex ? a - c + 10 : a - c} − ${b} = ${r}`) },
    af: { d, cols: ['T', 'E', 't', 'h'], names: NM.af, ask: 'As \'n plek leeg is, dink aan \'n 0 daar.', good: s => `Reg! ${s}`, why: (p, add, a, b, c, r, ex) => `Kyk na die ${p}: ` + (add ? `${a} + ${b}${c ? ' + 1 (oorgedra)' : ''} = ${r}${r > 9 ? '. Skryf ' + r % 10 + ' en dra 1 oor.' : ''}` : `${c ? a + ' het 1 weggegee. ' : ''}${ex ? 'Daar is nie genoeg om ' + b + ' af te trek nie, so ruil 1 van die volgende plek om. ' : ''}${ex ? a - c + 10 : a - c} − ${b} = ${r}`) }
  },
  fn: S.s1204,
  tip: ['Subtract from a whole number? 10 is the same as 10,00. So 10 − 3,47 = 10,00 − 3,47.', 'Trek jy van \'n heelgetal af? 10 is dieselfde as 10,00. So 10 − 3,47 = 10,00 − 3,47.'],
  qs: [
    Q('Calculate: 0,4 + 0,5', 'Bereken: 0,4 + 0,5', '0,9', 'K', ['4 tenths + 5 tenths', '4 tiendes + 5 tiendes'], '0,4 + 0,5 = 0,9'),
    Q('Calculate: 3,6 + 0,27', 'Bereken: 3,6 + 0,27', 3, 'K', ['Write 3,6 as 3,60.', 'Skryf 3,6 as 3,60.'], '3,60 + 0,27 = 3,87', ['3,33', '0,63', '6,3', '3,87']),
    Q('Calculate: 24,75 + 8,48', 'Bereken: 24,75 + 8,48', '33,23', 'R', ['Hundredths: 5 + 8 = 13. Carry 1.', 'Honderdstes: 5 + 8 = 13. Dra 1 oor.'], '24,75 + 8,48 = 33,23'),
    Q('Calculate: 17,3 − 9,65', 'Bereken: 17,3 − 9,65', '7,65', 'R', ['Write 17,3 as 17,30.', 'Skryf 17,3 as 17,30.'], '17,30 − 9,65 = 7,65'),
    Q('Calculate: 12 − 5,73', 'Bereken: 12 − 5,73', '6,27', 'R', ['12 = 12,00', '12 = 12,00'], '12,00 − 5,73 = 6,27'),
    Q('Find the missing number: □ + 2,68 = 5,1', 'Vind die ontbrekende getal: □ + 2,68 = 5,1', '2,42', 'C', ['Use subtraction, the inverse of addition.', 'Gebruik aftrekking, die omgekeerde van optelling.'], '5,10 − 2,68 = 2,42'),
    Q('Nomsa says 6,4 − 2,15 = 4,35. What did Nomsa do wrong?', 'Nomsa sê 6,4 − 2,15 = 4,35. Wat het Nomsa verkeerd gedoen?', 1, 'C', ['Write 6,40 and look at the hundredths.', 'Skryf 6,40 en kyk na die honderdstes.'], ['6,40 − 2,15 = 4,25. From 0 hundredths you cannot subtract 5, so you must exchange 1 tenth.', '6,40 − 2,15 = 4,25. Van 0 honderdstes kan jy nie 5 aftrek nie, so jy moet 1 tiende omruil.'], [['Nomsa added the numbers.', 'Nomsa did not exchange a tenth.', 'Nomsa put the comma in the wrong place.', 'Nomsa did nothing wrong.'], ['Nomsa het die getalle opgetel.', 'Nomsa het nie \'n tiende omgeruil nie.', 'Nomsa het die komma op die verkeerde plek gesit.', 'Nomsa het niks verkeerd gedoen nie.']]),
    Q('Palesa buys bread for R17,49 and milk for R23,95. Palesa pays with a R50 note. How much change does Palesa get?', 'Palesa koop brood vir R17,49 en melk vir R23,95. Palesa betaal met \'n R50-noot. Hoeveel kleingeld kry Palesa?', 'R8,56', 'P', ['First add the two prices.', 'Tel eers die twee pryse op.'], 'R17,49 + R23,95 = R41,44; R50 − R41,44 = R8,56', undefined, ['8,56'])
  ],
  wb: [
    ['Write the commas under each other and calculate.', 'Skryf die kommas onder mekaar en bereken.', [['13,58 + 7,6', null, 2, '21,18', '13,58 + 7,60 = 21,18'], ['42,05 − 18,27', null, 2, '23,78'], ['6 + 0,75 + 12,4', null, 2, '19,15', '6,00 + 0,75 + 12,40 = 19,15'], ['20 − 8,36', null, 2, '11,64', '20,00 − 8,36 = 11,64']]],
    ['A plank is 3,5 m long. You cut off 1,25 m and then 0,8 m. How much is left?', '\'n Plank is 3,5 m lank. Jy sny 1,25 m af en dan 0,8 m. Hoeveel bly oor?', [['', '', 3, '1,45 m', '1,25 + 0,8 = 2,05; 3,5 − 2,05 = 1,45']]],
    ['A baby had a mass of 3,4 kg at birth. Now the mass is 5,15 kg. How much did it increase?', '\'n Baba se massa was 3,4 kg by geboorte. Nou is die massa 5,15 kg. Hoeveel het dit toegeneem?', [['', '', 2, '1,75 kg', '5,15 − 3,40 = 1,75']]]
  ]
}));

/* ───────────── 1205 Multiplying by 10 and 100 ───────────── */
T.push(topic({
  id: 1205, name: ['Multiplying by 10 and 100', 'Vermenigvuldig met 10 en 100'], full: ['Multiplying decimals by 10 and 100', 'Desimale met 10 en 100 vermenigvuldig'],
  sticker: 'sweets',
  intro: ['One sweet costs R0,75. What do 10 sweets cost? And 100? You do not need a calculator if you know how the <strong>digits move</strong>.',
    'Een lekker kos R0,75. Wat kos 10 lekkers? En 100? Jy het nie \'n sakrekenaar nodig as jy weet hoe die <strong>syfers skuif</strong> nie.'],
  def: [[['The digits move', 'When you multiply by 10, each digit becomes 10 times bigger, so it moves <strong>1 place to the left</strong>. × 100 moves the digits <strong>2 places to the left</strong>.<br><span class="math">3,47 × 10 = 34,7</span><br><span class="math">3,47 × 100 = 347</span><br>When you divide, the digits move to the <strong>right</strong>.<br><span class="math">52 ÷ 10 = 5,2</span><br><span class="math">52 ÷ 100 = 0,52</span>' + '<br>For a missing number, do the opposite: □ × 10 = 3, so □ = 3 ÷ 10 = 0,3.'],
    ['Die syfers skuif', 'As jy met 10 vermenigvuldig, word elke syfer 10 keer groter, so dit skuif <strong>1 plek na links</strong>. × 100 skuif die syfers <strong>2 plekke na links</strong>.<br><span class="math">3,47 × 10 = 34,7</span><br><span class="math">3,47 × 100 = 347</span><br>As jy deel, skuif die syfers na <strong>regs</strong>.<br><span class="math">52 ÷ 10 = 5,2</span><br><span class="math">52 ÷ 100 = 0,52</span>' + '<br>Vir \'n ontbrekende getal doen jy die teenoorgestelde: □ × 10 = 3, so □ = 3 ÷ 10 = 0,3.']]],
  ex: [[['2,5 × 100', ['Move the digits 2 places to the left: the 2 units become 2 hundreds, and the 5 tenths become 5 tens.', 'There are no units, so write a 0: 2,5 × 100 = 250']], ['2,5 × 100', ['Skuif die syfers 2 plekke na links: die 2 ene word 2 honderde, en die 5 tiendes word 5 tiene.', 'Daar is geen ene nie, so skryf \'n 0: 2,5 × 100 = 250']]],
  [['6 ÷ 100', ['Move the 6 two places to the right: 6 units become 6 hundredths.', 'Write zeros in the empty places: 6 ÷ 100 = 0,06']], ['6 ÷ 100', ['Skuif die 6 twee plekke na regs: 6 ene word 6 honderdstes.', 'Skryf nulle in die leë plekke: 6 ÷ 100 = 0,06']]]],
  title: ['Slide the Digits', 'Skuif die syfers'],
  how: ['Move the digits with the arrows. Then type the answer.', 'Skuif die syfers met die pyle. Tik dan die antwoord.'],
  mk: l => { const e = l === 'en'; return `<div class="g4-big" data-k="task"></div><div data-k="tb"></div><div class="g4-row" style="justify-content:center"><button class="g4-btn ghost" data-s="1" aria-label="${e ? 'move left' : 'skuif links'}">◀ ${e ? 'left' : 'links'}</button><button class="g4-btn ghost" data-s="-1" aria-label="${e ? 'move right' : 'skuif regs'}">${e ? 'right' : 'regs'} ▶</button></div><div class="g4-row" style="font-size:18px">${e ? 'Answer' : 'Antwoord'} ${inp('a', e ? 'answer' : 'antwoord', 120)}</div>`; },
  L: {
    en: { d, rd, cols: PV.en, ask: 'Does the number become bigger or smaller?', good: (a, b, k) => `Correct! ${a} ${k > 0 ? '×' : '÷'} ${10 ** Math.abs(k)} = ${b}. The digits moved ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} to the ${k > 0 ? 'left' : 'right'}.`, bad: k => `Start from the first number. Move the digits ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} to the ${k > 0 ? 'left, because the number becomes bigger' : 'right, because the number becomes smaller'}.` },
    af: { d, rd, cols: PV.af, ask: 'Word die getal groter of kleiner?', good: (a, b, k) => `Reg! ${a} ${k > 0 ? '×' : '÷'} ${10 ** Math.abs(k)} = ${b}. Die syfers het ${Math.abs(k)} ${Math.abs(k) > 1 ? 'plekke' : 'plek'} na ${k > 0 ? 'links' : 'regs'} geskuif.`, bad: k => `Begin by die eerste getal. Skuif die syfers ${Math.abs(k)} ${Math.abs(k) > 1 ? 'plekke' : 'plek'} na ${k > 0 ? 'links, want die getal word groter' : 'regs, want die getal word kleiner'}.` }
  },
  fn: S.s1205,
  tip: ['“Just write a 0 at the end” works only for whole numbers. 2,3 × 10 is not 2,30, because 2,30 is still equal to 2,3.', '“Skryf net \'n 0 aan die einde” werk net vir heelgetalle. 2,3 × 10 is nie 2,30 nie, want 2,30 is steeds gelyk aan 2,3.'],
  qs: [
    Q('Calculate: 3,7 × 10', 'Bereken: 3,7 × 10', '37', 'K', ['The digits move 1 place to the left.', 'Die syfers skuif 1 plek na links.'], '3,7 × 10 = 37'),
    Q('Calculate: 0,45 × 100', 'Bereken: 0,45 × 100', '45', 'K', ['0,45 is 45 hundredths.', '0,45 is 45 honderdstes.'], '0,45 × 100 = 45'),
    Q('Calculate: 6,08 × 10', 'Bereken: 6,08 × 10', 0, 'R', ['The 6 units become 6 tens.', 'Die 6 ene word 6 tiene.'], '6,08 × 10 = 60,8', ['60,8', '6,080', '608', '6,8']),
    Q('Calculate: 12,5 × 100', 'Bereken: 12,5 × 100', '1 250', 'R', ['12,5 × 10 = 125', '12,5 × 10 = 125'], '12,5 × 100 = 1 250'),
    Q('Calculate: 47 ÷ 10', 'Bereken: 47 ÷ 10', '4,7', 'R', ['The digits move 1 place to the right.', 'Die syfers skuif 1 plek na regs.'], '47 ÷ 10 = 4,7'),
    Q('Find the missing number: □ × 100 = 8', 'Vind die ontbrekende getal: □ × 100 = 8', '0,08', 'C', ['Use the inverse: 8 ÷ 100', 'Gebruik die omgekeerde: 8 ÷ 100'], '8 ÷ 100 = 0,08'),
    Q('Johan says 4,6 × 10 = 4,60. Why is Johan wrong?', 'Johan sê 4,6 × 10 = 4,60. Hoekom is Johan verkeerd?', 3, 'C', ['Is 4,60 ten times bigger than 4,6?', 'Is 4,60 tien keer groter as 4,6?'], ['4,60 = 4,6, so nothing has changed. The right answer is 46.', '4,60 = 4,6, so niks het verander nie. Die regte antwoord is 46.'], [['The answer must be 4,06.', 'The answer must be 0,46.', 'You cannot multiply decimals by 10.', '4,60 is equal to 4,6.'], ['Die antwoord moet 4,06 wees.', 'Die antwoord moet 0,46 wees.', 'Jy kan nie desimale met 10 vermenigvuldig nie.', '4,60 is gelyk aan 4,6.']]),
    Q('One pencil costs R4,75. A school buys 100 pencils and 10 sharpeners of R8,50 each. How much does the school pay?', 'Een potlood kos R4,75. \'n Skool koop 100 potlode en 10 skerpmakers van R8,50 elk. Hoeveel betaal die skool?', 'R560', 'P', ['Work out the pencils and the sharpeners first.', 'Werk eers die potlode en die skerpmakers uit.'], 'R4,75 × 100 = R475; R8,50 × 10 = R85; R475 + R85 = R560', undefined, ['560'])
  ],
  wb: [
    ['Calculate.', 'Bereken.', [['0,9 × 10', null, 1, '9'], ['7,03 × 100', null, 1, '703'], ['0,06 × 10', null, 1, '0,6'], ['81 ÷ 100', null, 1, '0,81'], ['305 ÷ 10', null, 1, '30,5']]],
    ['Multiply by 10 or by 100?', 'Vermenigvuldig met 10 of met 100?', [['0,58 × □ = 5,8', null, 1, '10'], ['1,4 × □ = 140', null, 1, '100'], ['3,09 × □ = 309', null, 1, '100']]],
    ['One sheet of cardboard is 0,15 cm thick. How high is a pile of 100 sheets?', 'Een vel karton is 0,15 cm dik. Hoe hoog is \'n stapel van 100 velle?', [['', '', 2, '15 cm', '0,15 × 100 = 15']]]
  ]
}));

writeChapter(12, { en: 'Decimal Fractions', af: 'Desimale Breuke' }, T, process.argv[2]);
