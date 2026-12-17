// Grade 6 Math Magician, Chapter 3: Addition and subtraction (one bilingual source).
// Run: node scripts/math-gr6/gen_ch3.js
// CAPS 2011 Gr 6 (1.1 Whole numbers: addition and subtraction): 5-digit (T1) and 6-digit numbers (T3) in columns, estimating,
// rounding off and compensating, checking with the inverse operation, problems with more than one step.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch3.js');
const T = [];
const COLS = { en: ['HTh', 'TTh', 'Th', 'H', 'T', 'U'], af: ['HD', 'TD', 'D', 'H', 'T', 'E'] };
const NAMES = {
  en: ['hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'units'],
  af: ['honderdduisende', 'tienduisende', 'duisende', 'honderde', 'tiene', 'ene']
};
const colSum = (carry, a, b, op, ans) => `<span class="g4-col" style="display:block" role="img" aria-label="${a} ${op} ${b} = ${ans}">${carry ? `<span class="carry" style="font-size:inherit">${carry}</span>\n` : ''}  ${a}\n${op} ${b.padStart(a.length)}\n${'─'.repeat(a.length + 2)}\n  ${ans}</span>`;
const grid = () => '<div class="g4-stage" data-k="grid" style="padding:12px 4px;overflow-x:auto"></div>';
/* Bar model figure: parts = [[width share, label, colour index]], whole = label above the bar (or null), name in front. */
const barFig = (rows, whole) => {
  const C = ['#f59e0b', '#38bdf8', '#84cc16', '#94a3b8']; let g = '', y = whole ? 40 : 4;
  if (whole) g += `<path d="M4 38 V28 H396 V38" fill="none" stroke="currentColor" stroke-width="2"/><text x="200" y="20" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">${whole}</text>`;
  rows.forEach(([name, parts]) => {
    if (name) { g += `<text x="4" y="${y + 16}" font-size="18" fill="currentColor">${name}</text>`; y += 24; }
    let x = 4; parts.forEach(([w, t, c]) => { g += `<rect x="${x}" y="${y}" width="${w}" height="42" fill="${C[c]}" fill-opacity="${c === 3 ? 0.12 : 0.35}" stroke="currentColor" stroke-width="2"/><text x="${x + w / 2}" y="${y + 28}" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">${t}</text>`; x += w; }); y += 50;
  });
  return `<svg viewBox="0 0 400 ${y}" style="display:block;width:100%;max-width:400px;margin:10px 0" role="img" aria-hidden="true">${g}</svg>`;
};

/* ───────────── 301 Adding in columns ───────────── */
T.push(topic({
  id: 301, name: ['Adding big numbers', 'Groot getalle optel'], full: ['Adding 5-digit and 6-digit numbers in columns', '5- en 6-syfergetalle in kolomme optel'],
  sticker: 'light-switch',
  intro: ['A wind farm made 347 586 units of electricity in one month and 285 279 in the next. To add numbers this big, we work <strong>column by column</strong>.',
    '\'n Windplaas het in een maand 347 586 eenhede elektrisiteit gemaak en in die volgende maand 285 279. Om sulke groot getalle op te tel, werk ons <strong>kolom vir kolom</strong>.'],
  def: [[['Column addition', 'Write the numbers under each other with the <strong>units in line</strong>. Add from right to left. If a column makes 10 or more, write the units digit and <strong>carry</strong> the 1 to the next column.' + colSum('11  11', '347 586', '285 279', '+', '632 865').replace('<span class="carry" style="font-size:inherit">', '<span class="carry" style="font-size:inherit">  ')],
    ['Kolomoptelling', 'Skryf die getalle onder mekaar met die <strong>ene in lyn</strong>. Tel van regs na links op. As \'n kolom 10 of meer maak, skryf die ene-syfer en <strong>dra</strong> die 1 <strong>oor</strong> na die volgende kolom.' + colSum('11  11', '347 586', '285 279', '+', '632 865').replace('<span class="carry" style="font-size:inherit">', '<span class="carry" style="font-size:inherit">  ')]]],
  ex: [[['Worked example: 347 586 + 285 279', ['Units: 6 + 9 = 15. Write 5, carry 1.', 'Tens: 8 + 7 + 1 = 16. Write 6, carry 1.', 'Hundreds: 5 + 2 + 1 = 8. Write 8.', 'Thousands: 7 + 5 = 12. Write 2, carry 1.', 'Ten thousands: 4 + 8 + 1 = 13. Write 3, carry 1.', 'Hundred thousands: 3 + 2 + 1 = 6. The answer is <strong>632 865</strong>.']],
    ['Uitgewerkte voorbeeld: 347 586 + 285 279', ['Ene: 6 + 9 = 15. Skryf 5, dra 1 oor.', 'Tiene: 8 + 7 + 1 = 16. Skryf 6, dra 1 oor.', 'Honderde: 5 + 2 + 1 = 8. Skryf 8.', 'Duisende: 7 + 5 = 12. Skryf 2, dra 1 oor.', 'Tienduisende: 4 + 8 + 1 = 13. Skryf 3, dra 1 oor.', 'Honderdduisende: 3 + 2 + 1 = 6. Die antwoord is <strong>632 865</strong>.']]]],
  title: ['Column Calculator', 'Kolomsakrekenaar'],
  how: ['Add each column from right to left. If a column adds up to 10 or more, carry the 1.', 'Tel elke kolom van regs na links op. As \'n kolom 10 of meer is, dra die 1 oor.'],
  mk: grid,
  L: {
    en: { op: '+', cols: COLS.en, names: NAMES.en, digit: 'answer digit', ask: 'Type the answer one digit at a time, starting with the units on the right. Then tap Check.', good: () => 'Correct! You added every column and carried where you needed to.',
      why: (p, a, b, c, s) => 'Look at the <b>' + p + '</b> column: ' + a + ' + ' + b + (c ? ' + 1 (carried)' : '') + ' = ' + s + '. Write ' + (s % 10) + (s >= 10 ? ' and carry 1 to the next column.' : '.'), zero: () => '' },
    af: { op: '+', cols: COLS.af, names: NAMES.af, digit: 'antwoordsyfer', ask: 'Tik die antwoord een syfer op \'n slag, en begin by die ene aan die regterkant. Tik dan op Toets.', good: () => 'Reg! Jy het elke kolom opgetel en oorgedra waar nodig.',
      why: (p, a, b, c, s) => 'Kyk na die <b>' + p + '</b>-kolom: ' + a + ' + ' + b + (c ? ' + 1 (oorgedra)' : '') + ' = ' + s + '. Skryf ' + (s % 10) + (s >= 10 ? ' en dra 1 oor na die volgende kolom.' : '.'), zero: () => '' }
  },
  fn: S.col,
  tip: ['To add three numbers, use one long sum. A column can then make 20 or more, so you may have to carry a 2.', 'Om drie getalle op te tel, gebruik een lang som. \'n Kolom kan dan 20 of meer maak, so jy moet dalk \'n 2 oordra.'],
  qs: [
    Q('Add: 45 268 + 23 517', 'Tel op: 45 268 + 23 517', 0, 'K', ['Units: 8 + 7 = 15. Write 5 and carry 1.', 'Ene: 8 + 7 = 15. Skryf 5 en dra 1 oor.'], '45 268 + 23 517 = 68 785', ['68 785', '68 775', '69 785', '68 885']),
    Q('Add: 236 458 + 152 379', 'Tel op: 236 458 + 152 379', '388 837', 'R', ['Units: 8 + 9 = 17. Tens: 5 + 7 + 1 = 13.', 'Ene: 8 + 9 = 17. Tiene: 5 + 7 + 1 = 13.'], '236 458 + 152 379 = 388 837'),
    Q('Add: 478 695 + 386 748', 'Tel op: 478 695 + 386 748', '865 443', 'R', ['Every column makes 10 or more, except the last one. Carry carefully.', 'Elke kolom maak 10 of meer, behalwe die laaste een. Dra versigtig oor.'], '478 695 + 386 748 = 865 443'),
    Q('Add: 305 060 + 48 975', 'Tel op: 305 060 + 48 975', '354 035', 'R', ['Write 48 975 so that its 5 is under the last 0 of 305 060.', 'Skryf 48 975 sodat sy 5 onder die laaste 0 van 305 060 is.'], '305 060 + 48 975 = 354 035'),
    Q('Add: 125 400 + 89 650 + 304 075', 'Tel op: 125 400 + 89 650 + 304 075', '519 125', 'C', ['Add the first two numbers. Then add the third.', 'Tel die eerste twee getalle op. Tel dan die derde by.'], '125 400 + 89 650 = 215 050; 215 050 + 304 075 = 519 125'),
    Q('Sam adds 57 386 + 28 475 and gets 75 861. What did Sam do wrong?', 'Sam tel 57 386 + 28 475 op en kry 75 861. Wat het Sam verkeerd gedoen?', 2, 'C', ['Do the sum yourself. Which digit is different?', 'Doen self die som. Watter syfer is anders?'], ['57 386 + 28 475 = 85 861. In the thousands 7 + 8 = 15, so 1 must be carried to the ten thousands.', '57 386 + 28 475 = 85 861. By die duisende is 7 + 8 = 15, so 1 moet na die tienduisende oorgedra word.'], [['Sam added the units wrongly.', 'Sam forgot to carry from the tens.', 'Sam forgot to carry from the thousands.', 'Sam did not line up the units.'], ['Sam het die ene verkeerd opgetel.', 'Sam het vergeet om van die tiene af oor te dra.', 'Sam het vergeet om van die duisende af oor te dra.', 'Sam het nie die ene in lyn geskryf nie.']]),
    Q('Find the missing digit: 3□7 245 + 268 930 = 636 175', 'Vind die ontbrekende syfer: 3□7 245 + 268 930 = 636 175', '6', 'C', ['Subtract 268 930 from 636 175.', 'Trek 268 930 van 636 175 af.'], ['636 175 − 268 930 = 367 245, so the missing digit is 6.', '636 175 − 268 930 = 367 245, so die ontbrekende syfer is 6.']),
    Q('A library has 164 870 English books, 97 385 Afrikaans books and 58 600 books in other languages. How many books is that altogether?', '\'n Biblioteek het 164 870 Engelse boeke, 97 385 Afrikaanse boeke en 58 600 boeke in ander tale. Hoeveel boeke is dit altesaam?', '320 855', 'P', ['Add all three numbers.', 'Tel al drie getalle op.'], '164 870 + 97 385 = 262 255; 262 255 + 58 600 = 320 855')
  ],
  wb: [
    ['Add. Write the numbers in columns.', 'Tel op. Skryf die getalle in kolomme.', [['38 467 + 45 289', null, 2, '83 756'], ['254 803 + 167 498', null, 2, '422 301'], ['609 075 + 93 986', null, 2, '703 061'], ['184 260 + 75 900 + 312 845', null, 3, '573 005', '184 260 + 75 900 = 260 160']]],
    ['Find the missing digits.', 'Vind die ontbrekende syfers.', [['52□ 318 + 246 590 = 770 908', null, 2, '4', '770 908 − 246 590 = 524 318'], ['1□5 607 + 350 4□5 = 516 032', null, 3, '6; 2', '165 607 + 350 425 = 516 032']]],
    ['In one year a nursery sells 86 450 tomato plants, 124 700 cabbage plants and 98 375 onion plants. How many plants is that altogether?', 'In een jaar verkoop \'n kwekery 86 450 tamatieplante, 124 700 koolplante en 98 375 uieplante. Hoeveel plante is dit altesaam?', [['', '', 3, '309 525', 'plants: 86 450 + 124 700 = 211 150; 211 150 + 98 375 = 309 525', 'plante: 86 450 + 124 700 = 211 150; 211 150 + 98 375 = 309 525']]]
  ]
}));

/* ───────────── 302 Subtracting in columns ───────────── */
T.push(topic({
  id: 302, name: ['Subtracting big numbers', 'Groot getalle aftrek'], full: ['Subtracting 5-digit and 6-digit numbers in columns', '5- en 6-syfergetalle in kolomme aftrek'],
  sticker: 'water',
  intro: ['A dam held 602 415 litres of water. The farm used 248 367 litres. How much is left? We subtract <strong>column by column</strong> and exchange when a digit is too small.',
    '\'n Dam het 602 415 liter water gehad. Die plaas het 248 367 liter gebruik. Hoeveel is oor? Ons trek <strong>kolom vir kolom</strong> af en ruil om as \'n syfer te klein is.'],
  def: [[['Column subtraction', 'Write the bigger number on top, with the units in line. Subtract from right to left. If the top digit is too small, <strong>exchange</strong> 1 from the column on its left for 10.' + colSum('', '602 415', '248 367', '−', '354 048')],
    ['Kolomaftrekking', 'Skryf die groter getal bo, met die ene in lyn. Trek van regs na links af. As die boonste syfer te klein is, <strong>ruil</strong> 1 van die kolom links daarvan <strong>om</strong> vir 10.' + colSum('', '602 415', '248 367', '−', '354 048')]]],
  ex: [[['Worked example: 602 415 − 248 367', ['Units: 5 is too small. Exchange 1 ten: <span class="math">15 − 7 = 8</span>', 'Tens: 1 became 0. Exchange 1 hundred: <span class="math">10 − 6 = 4</span>', 'Hundreds: 4 became 3: <span class="math">3 − 3 = 0</span>', 'Thousands: 2 is too small. The next digit is 0, so exchange from the 6 first. Then 60 ten thousands become 59, and <span class="math">12 − 8 = 4</span>', 'Ten thousands: <span class="math">9 − 4 = 5</span>. Hundred thousands: <span class="math">5 − 2 = 3</span>. The answer is <strong>354 048</strong>.']],
    ['Uitgewerkte voorbeeld: 602 415 − 248 367', ['Ene: 5 is te klein. Ruil 1 tien om: <span class="math">15 − 7 = 8</span>', 'Tiene: 1 het 0 geword. Ruil 1 honderd om: <span class="math">10 − 6 = 4</span>', 'Honderde: 4 het 3 geword: <span class="math">3 − 3 = 0</span>', 'Duisende: 2 is te klein. Die volgende syfer is 0, so ruil eers van die 6 af om. Dan word 60 tienduisende 59, en <span class="math">12 − 8 = 4</span>', 'Tienduisende: <span class="math">9 − 4 = 5</span>. Honderdduisende: <span class="math">5 − 2 = 3</span>. Die antwoord is <strong>354 048</strong>.']]]],
  title: ['Column Calculator', 'Kolomsakrekenaar'],
  how: ['Subtract each column from right to left. If the top digit is too small, exchange 1 from the column on its left.', 'Trek elke kolom van regs na links af. As die boonste syfer te klein is, ruil 1 van die kolom links daarvan om.'],
  mk: grid,
  L: {
    en: { op: '−', cols: COLS.en, names: NAMES.en, digit: 'answer digit', ask: 'Type the answer one digit at a time, starting with the units on the right. Then tap Check.', good: () => 'Correct! You exchanged wherever the top digit was too small.',
      why: (p, t, b, ex, r) => 'Look at the <b>' + p + '</b> column: ' + (ex ? t + ' is smaller than ' + b + ', so exchange 1 from the next column: ' + (t + 10) + ' − ' + b + ' = ' + r : t + ' − ' + b + ' = ' + r) + '.',
      zero: (p, b, r) => 'Look at the <b>' + p + '</b> column: this 0 had to give 1 to its right, so it first exchanges from its left and becomes 9. 9 − ' + b + ' = ' + r + '.' },
    af: { op: '−', cols: COLS.af, names: NAMES.af, digit: 'antwoordsyfer', ask: 'Tik die antwoord een syfer op \'n slag, en begin by die ene aan die regterkant. Tik dan op Toets.', good: () => 'Reg! Jy het omgeruil oral waar die boonste syfer te klein was.',
      why: (p, t, b, ex, r) => 'Kyk na die <b>' + p + '</b>-kolom: ' + (ex ? t + ' is kleiner as ' + b + ', so ruil 1 van die volgende kolom om: ' + (t + 10) + ' − ' + b + ' = ' + r : t + ' − ' + b + ' = ' + r) + '.',
      zero: (p, b, r) => 'Kyk na die <b>' + p + '</b>-kolom: hierdie 0 moes 1 na regs gee, so dit ruil eers van links om en word 9. 9 − ' + b + ' = ' + r + '.' }
  },
  fn: S.col,
  tip: ['Many zeros on top? Take 1 from both numbers first: 400 000 − 187 634 = 399 999 − 187 633. The answer is the same, and there is nothing to exchange.', 'Baie nulle bo? Trek eers 1 van albei getalle af: 400 000 − 187 634 = 399 999 − 187 633. Die antwoord is dieselfde, en daar is niks om om te ruil nie.'],
  qs: [
    Q('Subtract: 78 946 − 35 624', 'Trek af: 78 946 − 35 624', 2, 'K', ['No column needs an exchange.', 'Geen kolom het \'n omruiling nodig nie.'], '78 946 − 35 624 = 43 322', ['43 222', '42 322', '43 322', '43 332']),
    Q('Subtract: 684 572 − 259 348', 'Trek af: 684 572 − 259 348', '425 224', 'R', ['Units: 2 is smaller than 8, so exchange 1 ten.', 'Ene: 2 is kleiner as 8, so ruil 1 tien om.'], '684 572 − 259 348 = 425 224'),
    Q('Subtract: 531 206 − 178 459', 'Trek af: 531 206 − 178 459', '352 747', 'R', ['The tens digit is 0, so exchange from the hundreds first.', 'Die tiene-syfer is 0, so ruil eers van die honderde af om.'], '531 206 − 178 459 = 352 747'),
    Q('Subtract: 700 000 − 246 815', 'Trek af: 700 000 − 246 815', '453 185', 'C', ['Try 699 999 − 246 814. It has the same answer.', 'Probeer 699 999 − 246 814. Dit het dieselfde antwoord.'], '700 000 − 246 815 = 699 999 − 246 814 = 453 185'),
    Q('What must you add to 368 450 to get 500 000?', 'Wat moet jy by 368 450 tel om 500 000 te kry?', '131 550', 'C', ['500 000 − 368 450', '500 000 − 368 450'], '500 000 − 368 450 = 131 550'),
    Q('Find the missing digit: 8□4 316 − 257 108 = 587 208', 'Vind die ontbrekende syfer: 8□4 316 − 257 108 = 587 208', '4', 'C', ['Add 587 208 and 257 108.', 'Tel 587 208 en 257 108 op.'], ['587 208 + 257 108 = 844 316, so the missing digit is 4.', '587 208 + 257 108 = 844 316, so die ontbrekende syfer is 4.']),
    Q('Which sum has the same answer as 600 000 − 345 678?', 'Watter som het dieselfde antwoord as 600 000 − 345 678?', 3, 'C', ['If you take 1 from both numbers, the difference stays the same.', 'As jy 1 van albei getalle aftrek, bly die verskil dieselfde.'], '600 000 − 345 678 = 599 999 − 345 677 = 254 322', ['599 999 − 345 678', '599 999 − 345 679', '600 001 − 345 677', '599 999 − 345 677']),
    Q('A truck\'s distance meter shows 183 675 km in January and 210 050 km in December. How many kilometres did the truck drive?', '\'n Vragmotor se afstandmeter wys 183 675 km in Januarie en 210 050 km in Desember. Hoeveel kilometer het die vragmotor gery?', '26 375', 'P', ['Subtract the smaller number from the bigger one.', 'Trek die kleiner getal van die groter getal af.'], '210 050 − 183 675 = 26 375')
  ],
  wb: [
    ['Subtract. Write the numbers in columns.', 'Trek af. Skryf die getalle in kolomme.', [['84 213 − 36 547', null, 2, '47 666'], ['450 862 − 218 395', null, 2, '232 467'], ['800 000 − 423 156', null, 2, '376 844'], ['305 040 − 97 264', null, 2, '207 776']]],
    ['By how much is 642 180 bigger than 388 905?', 'Hoeveel groter is 642 180 as 388 905?', [['', '', 2, '253 275']]],
    ['Find the missing number.', 'Vind die ontbrekende getal.', [['□ − 145 320 = 268 790', null, 2, '414 110', '268 790 + 145 320 = 414 110'], ['520 000 − □ = 375 500', null, 2, '144 500', '520 000 − 375 500 = 144 500']]],
    ['A website had 925 400 visitors in 2025 and 1 000 000 visitors in 2026. How many more visitors did it have in 2026?', '\'n Webwerf het 925 400 besoekers in 2025 en 1 000 000 besoekers in 2026 gehad. Hoeveel meer besoekers was daar in 2026?', [['', '', 2, '74 600', 'visitors', 'besoekers']]]
  ]
}));

/* ───────────── 303 Estimate and check ───────────── */
T.push(topic({
  id: 303, name: ['Estimate and check', 'Skat en kontroleer'], full: ['Estimating, compensating and checking answers', 'Skat, kompenseer en antwoorde kontroleer'],
  sticker: 'eyes-front',
  intro: ['A calculator is only as clever as the person who uses it. If you press one wrong key, an <strong>estimate</strong> tells you that something is wrong.',
    '\'n Sakrekenaar is net so slim soos die mens wat dit gebruik. As jy een verkeerde knoppie druk, wys \'n <strong>skatting</strong> dat iets nie reg is nie.'],
  def: [[['Three useful tools', '<strong>Estimate:</strong> round the numbers off first. The answer must be close to your estimate.<br><strong>Round off and compensate:</strong> work with an easy number, then repair the difference.<br><strong>Check with the inverse:</strong> check + with −, and check − with +.'],
    ['Drie nuttige hulpmiddels', '<strong>Skat:</strong> rond eers die getalle af. Die antwoord moet naby jou skatting wees.<br><strong>Rond af en kompenseer:</strong> werk met \'n maklike getal en maak dan die verskil reg.<br><strong>Kontroleer met die omgekeerde:</strong> kontroleer + met −, en − met +.']]],
  ex: [[['Worked examples', ['Estimate 412 875 + 186 240 to the nearest 1 000: <span class="math">413 000 + 186 000 = 599 000</span>', 'Exact answer: <span class="math">412 875 + 186 240 = 599 115</span>. This is close to 599 000, so it is reasonable.', 'Check: <span class="math">599 115 − 186 240 = 412 875</span> ✓', 'Compensate: <span class="math">456 800 + 99 900 = 456 800 + 100 000 − 100 = 556 700</span>']],
    ['Uitgewerkte voorbeelde', ['Skat 412 875 + 186 240 tot die naaste 1 000: <span class="math">413 000 + 186 000 = 599 000</span>', 'Presiese antwoord: <span class="math">412 875 + 186 240 = 599 115</span>. Dit is naby 599 000, so dit is redelik.', 'Kontroleer: <span class="math">599 115 − 186 240 = 412 875</span> ✓', 'Kompenseer: <span class="math">456 800 + 99 900 = 456 800 + 100 000 − 100 = 556 700</span>']]]],
  title: ['Does It Make Sense?', 'Maak dit sin?'],
  how: ['Someone has done these sums. Use an estimate to decide if each answer is reasonable.', 'Iemand het hierdie somme gedoen. Gebruik \'n skatting om te besluit of elke antwoord redelik is.'],
  mk: lang => `<div class="g4-big" data-k="task" style="font-size:22px;min-height:40px"></div><div class="g4-row"><button class="g4-btn" data-v="yes">${lang === 'en' ? 'Reasonable' : 'Redelik'}</button><button class="g4-btn" data-v="no">${lang === 'en' ? 'Not reasonable' : 'Nie redelik nie'}</button></div><p data-k="score" style="font-size:16px;margin:8px 0 0"></p>`,
  btn: 'new',
  L: {
    en: { ask: 'Estimate by rounding to the nearest 1 000. Is the answer shown reasonable?', score: (a, b) => 'Score: ' + a + ' out of ' + b,
      res: (good, ok, est, real, chk) => (good ? 'Well judged! ' : 'Look again. ') + 'Estimate: ' + est + '. ' + (ok ? 'The answer shown is right.' : 'The answer shown is wrong: it should be ' + real + '.') + ' Check with the inverse: ' + chk + '.' },
    af: { ask: 'Skat deur tot die naaste 1 000 af te rond. Is die antwoord wat gewys word redelik?', score: (a, b) => 'Telling: ' + a + ' uit ' + b,
      res: (good, ok, est, real, chk) => (good ? 'Goed geoordeel! ' : 'Kyk weer. ') + 'Skatting: ' + est + '. ' + (ok ? 'Die antwoord wat gewys word, is reg.' : 'Die antwoord wat gewys word, is verkeerd: dit moet ' + real + ' wees.') + ' Kontroleer met die omgekeerde bewerking: ' + chk + '.' }
  },
  fn: S.s303,
  tip: ['Estimate <strong>before</strong> you calculate. If you estimate afterwards, it is easy to trust a wrong answer.', 'Skat <strong>voordat</strong> jy bereken. As jy eers agterna skat, is dit maklik om \'n verkeerde antwoord te glo.'],
  qs: [
    Q('Which sum checks 652 300 − 248 700 = 403 600?', 'Watter som kontroleer 652 300 − 248 700 = 403 600?', 0, 'K', ['Use the inverse operation. + undoes −.', 'Gebruik die omgekeerde bewerking. + maak − ongedaan.'], '403 600 + 248 700 = 652 300', ['403 600 + 248 700', '403 600 − 248 700', '652 300 + 248 700', '652 300 + 403 600']),
    Q('Round each number to the nearest 1 000 and estimate: 348 720 + 151 480', 'Rond elke getal af tot die naaste 1 000 en skat: 348 720 + 151 480', '500 000', 'R', ['348 720 → 349 000', '348 720 → 349 000'], '349 000 + 151 000 = 500 000'),
    Q('Round each number to the nearest 1 000 and estimate: 806 215 − 394 870', 'Rond elke getal af tot die naaste 1 000 en skat: 806 215 − 394 870', '411 000', 'R', ['394 870 → 395 000', '394 870 → 395 000'], '806 000 − 395 000 = 411 000'),
    Q('Use an estimate to choose the right answer: 298 764 + 401 350', 'Gebruik \'n skatting om die regte antwoord te kies: 298 764 + 401 350', 2, 'R', ['299 000 + 401 000 = ?', '299 000 + 401 000 = ?'], ['299 000 + 401 000 = 700 000, so the answer is 700 114.', '299 000 + 401 000 = 700 000, so die antwoord is 700 114.'], ['70 114', '600 114', '700 114', '800 114']),
    Q('Round off and compensate: 725 300 − 198 000', 'Rond af en kompenseer: 725 300 − 198 000', '527 300', 'C', ['Subtract 200 000. You took away 2 000 too much, so add it back.', 'Trek 200 000 af. Jy het 2 000 te veel afgetrek, so tel dit weer by.'], '725 300 − 200 000 = 525 300; 525 300 + 2 000 = 527 300'),
    Q('To work out 364 500 + 49 800, Anele adds 50 000. What must Anele do next?', 'Om 364 500 + 49 800 uit te werk, tel Anele 50 000 by. Wat moet Anele volgende doen?', 1, 'C', ['50 000 is more than 49 800. How much more?', '50 000 is meer as 49 800. Hoeveel meer?'], '364 500 + 50 000 − 200 = 414 300', [['Add 200', 'Subtract 200', 'Subtract 800', 'Add 800'], ['Tel 200 by', 'Trek 200 af', 'Trek 800 af', 'Tel 800 by']]),
    Q('Round 64 380 and 27 540 to the nearest 1 000 and add. What is the difference between this estimate and the exact answer?', 'Rond 64 380 en 27 540 af tot die naaste 1 000 en tel op. Wat is die verskil tussen hierdie skatting en die presiese antwoord?', '80', 'C', ['Find the estimate and the exact answer. Then subtract.', 'Vind die skatting en die presiese antwoord. Trek dan af.'], '64 000 + 28 000 = 92 000; 64 380 + 27 540 = 91 920; 92 000 − 91 920 = 80'),
    Q('A school has R250 000. It pays R128 750 for desks and R96 480 for computers. Round the prices to the nearest R1 000. About how much money is left?', '\'n Skool het R250 000. Hy betaal R128 750 vir lessenaars en R96 480 vir rekenaars. Rond die pryse af tot die naaste R1 000. Omtrent hoeveel geld bly oor?', 'R25 000', 'P', ['129 000 and 96 000 are the rounded prices.', '129 000 en 96 000 is die afgeronde pryse.'], '250 000 − 129 000 − 96 000 = 25 000')
  ],
  wb: [
    ['Estimate to the nearest 1 000. Then work out the exact answer.', 'Skat tot die naaste 1 000. Werk dan die presiese antwoord uit.', [['214 685 + 362 190', null, 3, '577 000; 576 875', '215 000 + 362 000 = 577 000'], ['908 340 − 475 620', null, 3, '432 000; 432 720', '908 000 − 476 000 = 432 000']]],
    ['Round off and compensate. Show your steps.', 'Rond af en kompenseer. Wys jou stappe.', [['537 400 + 29 900', null, 2, '567 300', '537 400 + 30 000 − 100 = 567 300'], ['645 000 − 99 500', null, 2, '545 500', '645 000 − 100 000 + 500 = 545 500']]],
    ['Check each answer with the inverse operation. Write “right” or the correct answer.', 'Kontroleer elke antwoord met die omgekeerde bewerking. Skryf “reg” of die korrekte antwoord.', [['386 250 + 147 900 = 534 150', null, 2, '✓', 'right: 534 150 − 147 900 = 386 250', 'reg: 534 150 − 147 900 = 386 250'], ['720 500 − 264 300 = 466 200', null, 2, '456 200', '466 200 + 264 300 = 730 500, not 720 500', '466 200 + 264 300 = 730 500, nie 720 500 nie']]]
  ]
}));

/* ───────────── 304 Word problems ───────────── */
T.push(topic({
  id: 304, name: ['Word problems', 'Woordprobleme'], full: ['Solving addition and subtraction problems', 'Optel- en aftrekprobleme oplos'],
  sticker: 'truck',
  intro: ['The hardest part of a word problem is often to decide <strong>what to do</strong>. A quick <strong>bar drawing</strong> shows you what you know and what you must find.',
    'Die moeilikste deel van \'n woordprobleem is dikwels om te besluit <strong>wat om te doen</strong>. \'n Vinnige <strong>balktekening</strong> wys wat jy weet en wat jy moet vind.'],
  def: [[['Draw a bar', 'The whole bar is the total. The pieces are the parts.<br>If you know the parts, <strong>add</strong> to find the total. If you know the total and one part, <strong>subtract</strong> to find the other part.' + barFig([['', [[220, '287 250', 0], [172, '?', 3]]]], '463 500')],
    ['Teken \'n balk', 'Die hele balk is die totaal. Die stukke is die dele.<br>As jy die dele weet, <strong>tel op</strong> om die totaal te vind. As jy die totaal en een deel weet, <strong>trek af</strong> om die ander deel te vind.' + barFig([['', [[220, '287 250', 0], [172, '?', 3]]]], '463 500')]]],
  ex: [[['Two steps', ['A school fund has R750 000. It spends R284 600 on a roof and R196 750 on a playground. How much is left?', 'Step 1, add what was spent: <span class="math">284 600 + 196 750 = 481 350</span>', 'Step 2, subtract from the total: <span class="math">750 000 − 481 350 = 268 650</span>', 'R268 650 is left. Check: <span class="math">268 650 + 481 350 = 750 000</span> ✓']],
    ['Twee stappe', ['\'n Skoolfonds het R750 000. Dit bestee R284 600 aan \'n dak en R196 750 aan \'n speelgrond. Hoeveel bly oor?', 'Stap 1, tel op wat bestee is: <span class="math">284 600 + 196 750 = 481 350</span>', 'Stap 2, trek van die totaal af: <span class="math">750 000 − 481 350 = 268 650</span>', 'R268 650 bly oor. Kontroleer: <span class="math">268 650 + 481 350 = 750 000</span> ✓']]]],
  title: ['Bar Stories', 'Balkstories'],
  how: ['Read the story and look at the bars. Work on paper, then type the number that belongs at the question mark.', 'Lees die storie en kyk na die balke. Werk op papier en tik dan die getal wat by die vraagteken hoort.'],
  mk: lang => `<p data-k="story" style="font-size:19px;margin:10px 0"></p><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 96" aria-hidden="true"></svg></div><div class="g4-row"><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${lang === 'en' ? 'your answer' : 'jou antwoord'}" style="width:170px"></div>`,
  L: {
    en: { a: 'Town A', b: 'Town B', ask: n => n === 1 ? 'This story has one step.' : 'This story has two steps.', good: 'Correct!', half: 'You have done the first step. Now do the second step.',
      st: ['A dam holds {0} litres. Then {1} more litres flow in. How many litres are in the dam now?', 'A warehouse has {0} boxes. {1} boxes are sent to shops. How many boxes are left?', 'Town A has {0} people. Town B has {1} more people than Town A. How many people live in Town B?', '{0} people vote. The Red team gets {1} votes and the Blue team gets {2} votes. The Green team gets the rest. How many votes does the Green team get?', 'A bakery bakes {0} loaves in May. In June it bakes {1} fewer loaves than in May. How many loaves does it bake in May and June together?'],
      hint: ['You know both parts and must find the total. Add.', 'You know the total and one part. Subtract.', 'Town B has the same as Town A and then some more. Add.', 'First add the votes of Red and Blue. Then subtract from the total.', 'First find the loaves for June. Then add May and June.'] },
    af: { a: 'Dorp A', b: 'Dorp B', ask: n => n === 1 ? 'Hierdie storie het een stap.' : 'Hierdie storie het twee stappe.', good: 'Reg!', half: 'Jy het die eerste stap gedoen. Doen nou die tweede stap.',
      st: ['\'n Dam bevat {0} liter. Dan vloei nog {1} liter in. Hoeveel liter is nou in die dam?', '\'n Pakhuis het {0} bokse. {1} bokse word na winkels gestuur. Hoeveel bokse bly oor?', 'Dorp A het {0} mense. Dorp B het {1} meer mense as Dorp A. Hoeveel mense woon in Dorp B?', '{0} mense stem. Die Rooi span kry {1} stemme en die Blou span kry {2} stemme. Die Groen span kry die res. Hoeveel stemme kry die Groen span?', '\'n Bakkery bak {0} brode in Mei. In Junie bak hy {1} minder brode as in Mei. Hoeveel brode bak hy in Mei en Junie saam?'],
      hint: ['Jy weet albei dele en moet die totaal vind. Tel op.', 'Jy weet die totaal en een deel. Trek af.', 'Dorp B het net soveel soos Dorp A en dan nog meer. Tel op.', 'Tel eers die stemme van Rooi en Blou op. Trek dit dan van die totaal af.', 'Vind eers die brode vir Junie. Tel dan Mei en Junie op.'] }
  },
  fn: S.s304,
  tip: ['Write your answer in a full sentence with the unit: “There are 176 250 boxes left.” Then ask: does this make sense?', 'Skryf jou antwoord in \'n volsin met die eenheid: “Daar is 176 250 bokse oor.” Vra dan: maak dit sin?'],
  qs: [
    Q('Which calculation finds the question mark?' + barFig([['', [[220, '287 250', 0], [172, '?', 3]]]], '463 500'), 'Watter berekening vind die vraagteken?' + barFig([['', [[220, '287 250', 0], [172, '?', 3]]]], '463 500'), 1, 'K', ['You know the total and one part.', 'Jy weet die totaal en een deel.'], '463 500 − 287 250 = 176 250', ['463 500 + 287 250', '463 500 − 287 250', '287 250 − 463 500', '287 250 + 287 250']),
    Q('Town A has 312 640 people. Town B has 85 900 fewer people. How many people live in Town B?' + barFig([['Town A', [[300, '312 640', 0]]], ['Town B', [[200, '?', 3], [100, '85 900', 1]]]]), 'Dorp A het 312 640 mense. Dorp B het 85 900 minder mense. Hoeveel mense woon in Dorp B?' + barFig([['Dorp A', [[300, '312 640', 0]]], ['Dorp B', [[200, '?', 3], [100, '85 900', 1]]]]), '226 740', 'R', ['Fewer means that Town B is smaller. Subtract.', 'Minder beteken dat Dorp B kleiner is. Trek af.'], '312 640 − 85 900 = 226 740'),
    Q('After a shop sold 48 600 bottles, 276 900 bottles were left. How many bottles were there at the start?', 'Nadat \'n winkel 48 600 bottels verkoop het, was daar 276 900 bottels oor. Hoeveel bottels was daar aan die begin?', '325 500', 'C', ['□ − 48 600 = 276 900. Undo the subtraction.', '□ − 48 600 = 276 900. Maak die aftrekking ongedaan.'], '276 900 + 48 600 = 325 500'),
    Q('A farm picks 145 800 oranges in June. In July it picks 23 450 more oranges than in June. How many oranges does it pick in the two months together?', '\'n Plaas pluk 145 800 lemoene in Junie. In Julie word 23 450 meer lemoene as in Junie gepluk. Hoeveel lemoene word in die twee maande saam gepluk?', '315 050', 'C', ['First find the oranges for July. Then add June and July.', 'Vind eers die lemoene vir Julie. Tel dan Junie en Julie op.'], '145 800 + 23 450 = 169 250; 145 800 + 169 250 = 315 050'),
    Q('The bar shows 600 000 votes. How many votes are at the question mark?' + barFig([['', [[140, '215 300', 0], [130, '198 450', 1], [122, '?', 3]]]], '600 000'), 'Die balk wys 600 000 stemme. Hoeveel stemme is by die vraagteken?' + barFig([['', [[140, '215 300', 0], [130, '198 450', 1], [122, '?', 3]]]], '600 000'), '186 250', 'R', ['Add the two parts you know. Subtract from 600 000.', 'Tel die twee dele op wat jy weet. Trek van 600 000 af.'], '215 300 + 198 450 = 413 750; 600 000 − 413 750 = 186 250'),
    Q('A club needs R400 000 for a new hall. It saves R125 500 in the first year and R138 750 in the second year. How much does it still need?', '\'n Klub het R400 000 vir \'n nuwe saal nodig. Hy spaar R125 500 in die eerste jaar en R138 750 in die tweede jaar. Hoeveel kort nog?', 'R135 750', 'C', ['First add the money that was saved.', 'Tel eers die geld op wat gespaar is.'], '125 500 + 138 750 = 264 250; 400 000 − 264 250 = 135 750'),
    Q('Which story fits 520 000 − 175 400?', 'Watter storie pas by 520 000 − 175 400?', 3, 'R', ['Subtract when you take away or look for the difference.', 'Trek af as jy wegneem of die verskil soek.'], '520 000 − 175 400 = 344 600', [['A dam has 520 000 litres and 175 400 litres flow in. How much is there now?', 'One school has R520 000 and another has R175 400. How much do they have together?', 'A farm has 520 000 trees and plants 175 400 more. How many trees are there?', 'A tank has 520 000 litres and 175 400 litres are used. How much is left?'], ['\'n Dam het 520 000 liter en 175 400 liter vloei in. Hoeveel is nou daar?', 'Een skool het R520 000 en \'n ander het R175 400. Hoeveel het hulle saam?', '\'n Plaas het 520 000 bome en plant nog 175 400. Hoeveel bome is daar?', '\'n Tenk het 520 000 liter en 175 400 liter word gebruik. Hoeveel bly oor?']]),
    Q('A factory makes 24 500 loaves of bread every day for 5 days. It sells 118 750 loaves. How many loaves are left?', '\'n Fabriek maak 5 dae lank elke dag 24 500 brode. Dit verkoop 118 750 brode. Hoeveel brode bly oor?', '3 750', 'P', ['First find all the loaves: 5 × 24 500.', 'Vind eers al die brode: 5 × 24 500.'], '5 × 24 500 = 122 500; 122 500 − 118 750 = 3 750')
  ],
  wb: [
    ['Draw a bar for each problem. Then solve it.', 'Teken \'n balk vir elke probleem. Los dit dan op.', [['A park has 85 600 trees. 28 750 are thorn trees. How many are other trees?', '\'n Park het 85 600 bome. 28 750 is doringbome. Hoeveel is ander bome?', 3, '56 850', 'other trees', 'ander bome'], ['City A has 462 300 people. City B has 137 950 more people than City A. How many people live in City B?', 'Stad A het 462 300 mense. Stad B het 137 950 meer mense as Stad A. Hoeveel mense woon in Stad B?', 3, '600 250', 'people', 'mense']]],
    ['A museum had 98 450 visitors in January, 76 380 in February and 105 900 in March.', '\'n Museum het in Januarie 98 450 besoekers gehad, in Februarie 76 380 en in Maart 105 900.', [['How many visitors came in the three months?', 'Hoeveel besoekers het in die drie maande gekom?', 2, '280 730'], ['The museum wants 400 000 visitors by June. How many more visitors must come?', 'Die museum wil teen Junie 400 000 besoekers hê. Hoeveel besoekers moet nog kom?', 2, '119 270']]],
    ['Write your own story for 350 000 − (120 000 + 85 000) and solve it.', 'Skryf jou eie storie vir 350 000 − (120 000 + 85 000) en los dit op.', [['', '', 4, '145 000', 'Any story where two amounts are taken from 350 000: 350 000 − 205 000 = 145 000', 'Enige storie waar twee bedrae van 350 000 afgaan: 350 000 − 205 000 = 145 000']]]
  ]
}));

writeChapter(3, { en: 'Addition and Subtraction', af: 'Optel en Aftrek' }, T, process.argv[2]);
