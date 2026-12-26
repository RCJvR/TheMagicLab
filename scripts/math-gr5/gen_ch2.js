// Grade 5 Math Magician, Chapter 2: Addition and subtraction (one bilingual source).
// Run: node scripts/math-gr5/gen_ch2.js   (writes math-magician/gr5/ch2.js, ch2.af.js, ch2.help.js)
// CAPS 2011 Gr 5, 1.1 Whole numbers: addition and subtraction with at least 5-digit numbers (Terms 1-4): techniques
// (building up and breaking down, rounding off and compensating, columns), properties, estimation, inverse checks, problems.
// Fixes to the CAPS text: its checking examples "5 362 + 2 488 = 7 848" and "4 687 − 2 134 = 2 544" are wrong
// (7 850 and 2 553); the corrected sums are used here.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch2.js');
const T = [];
const same = s => [[s], [s]];
const COLS = { en: ['HTh', 'TTh', 'Th', 'H', 'T', 'U'], af: ['HD', 'TD', 'D', 'H', 'T', 'E'] };
const NAMES = { en: ['hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'units'], af: ['honderdduisende', 'tienduisende', 'duisende', 'honderde', 'tiene', 'ene'] };
// a column sum as it is written in a book: carries on top, a line, the answer
const colSum = (carry, a, b, op, ans) => `<div class="g4-col" role="img" aria-label="${a} ${op} ${b} = ${ans}">${carry ? `<span class="carry">${carry}</span>\n` : ''}  ${a}\n${op} ${b}\n${'─'.repeat(Math.max(a.length, b.length) + 2)}\n  ${ans}</div>`;

/* ───────────── 201 Breaking down, rounding and compensating ───────────── */
T.push({
  id: 201, name: { en: 'Clever calculating', af: 'Slim bereken' }, full: { en: 'Breaking down, rounding off and compensating', af: 'Afbreek, afrond en kompenseer' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { undo: 'Undo', ask: 'Tap the jumps to get from the first number to the answer. Use the place values of the second number.',
      left: x => 'Still ' + x + ' to go.', over: x => 'Too far by ' + x + '. Tap Undo.',
      done: (g, n, best) => 'You got there: <b>' + g + '</b> in ' + n + ' jumps.' + (n > best ? ' The fewest jumps possible is ' + best + ': use one jump for each unit of each digit, starting with the biggest place.' : ' That is the fewest possible. Breaking down the number made it easy!') }
      : { undo: 'Ontdoen', ask: 'Tik die spronge om van die eerste getal na die antwoord te kom. Gebruik die plekwaardes van die tweede getal.',
      left: x => 'Nog ' + x + ' oor.', over: x => 'Te ver met ' + x + '. Tik op Ontdoen.',
      done: (g, n, best) => 'Jy is daar: <b>' + g + '</b> in ' + n + ' spronge.' + (n > best ? ' Die minste spronge moontlik is ' + best + ': gebruik een sprong vir elke eenheid van elke syfer en begin by die grootste plek.' : ' Dit is die minste moontlik. Om die getal af te breek, het dit maklik gemaak!') };
    const m = `<h4>🎮 ${en ? 'Jump There' : 'Spring Daarheen'}</h4><p class="how">${en ? 'Break the second number into ten thousands, thousands, hundreds, tens and units, and jump.' : 'Breek die tweede getal op in tienduisende, duisende, honderde, tiene en ene, en spring.'}</p><div class="g4-big" data-k="task" style="font-size:26px"></div><p style="font-size:18px;margin:6px 0">${en ? 'You are at' : 'Jy is by'} <span class="g4-big" data-k="cur" style="font-size:24px;color:#d9f99d"></span></p><div class="g4-row" data-k="pad"></div><p data-k="hist" style="font-size:17px;margin:6px 0;word-break:break-word"></p><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('robot', 'You do not always need a long sum. Big numbers can be <strong>broken down</strong> or <strong>rounded</strong> so that you can add and subtract in your head.') +
      ex('Break down the second number', ['<span class="math">34 562 + 4 315 = 34 562 + 4 000 + 300 + 10 + 5 = 38 877</span>', '<span class="math">46 300 − 26 000 = 46 300 − 20 000 − 6 000 = 20 300</span>']) +
      ex('Round off and compensate', ['<span class="math">5 386 + 1 998</span>: 1 998 is 2 less than 2 000. <span class="math">5 386 + 2 000 = 7 386</span>, then take the 2 away: <strong>7 384</strong>.', '<span class="math">8 245 − 2 999</span>: take away 3 000 (1 too many), then give 1 back: <span class="math">5 245 + 1 = 5 246</span>.']) +
      def('Properties that help', 'You may add in any order and group numbers in any way: <span class="math">348 + 975 + 52 = (348 + 52) + 975 = 400 + 975 = 1 375</span>. Adding 0 changes nothing: <span class="math">45 678 + 0 = 45 678</span>. But order matters in subtraction: <span class="math">50 − 20</span> is not <span class="math">20 − 50</span>.') +
      sim('g5-s201', S.s201, L, m) + tip('Look for numbers that are close to a round number (1 998, 2 999, 9 990). Round them, calculate, then fix the difference.')
      : hero('robot', 'Jy het nie altyd \'n lang som nodig nie. Groot getalle kan <strong>afgebreek</strong> of <strong>afgerond</strong> word sodat jy in jou kop kan optel en aftrek.') +
      ex('Breek die tweede getal af', ['<span class="math">34 562 + 4 315 = 34 562 + 4 000 + 300 + 10 + 5 = 38 877</span>', '<span class="math">46 300 − 26 000 = 46 300 − 20 000 − 6 000 = 20 300</span>']) +
      ex('Rond af en kompenseer', ['<span class="math">5 386 + 1 998</span>: 1 998 is 2 minder as 2 000. <span class="math">5 386 + 2 000 = 7 386</span>, trek dan die 2 af: <strong>7 384</strong>.', '<span class="math">8 245 − 2 999</span>: trek 3 000 af (1 te veel) en gee dan 1 terug: <span class="math">5 245 + 1 = 5 246</span>.']) +
      def('Eienskappe wat help', 'Jy mag in enige volgorde optel en getalle op enige manier groepeer: <span class="math">348 + 975 + 52 = (348 + 52) + 975 = 400 + 975 = 1 375</span>. As jy 0 bytel, verander niks: <span class="math">45 678 + 0 = 45 678</span>. Maar by aftrek maak die volgorde saak: <span class="math">50 − 20</span> is nie <span class="math">20 − 50</span> nie.') +
      sim('g5-s201', S.s201, L, m) + tip('Soek getalle wat naby aan \'n ronde getal is (1 998, 2 999, 9 990). Rond hulle af, bereken en maak dan die verskil reg.');
  },
  qs: [
    { en: '4 638 + 1 997 = ?', af: '4 638 + 1 997 = ?', a: '6 635', lv: 'R', h: ['Add 2 000, then take away 3.', 'Tel 2 000 by en trek dan 3 af.'], s: same('4 638 + 2 000 = 6 638; 6 638 − 3 = 6 635') },
    { en: '7 250 − 2 998 = ?', af: '7 250 − 2 998 = ?', a: '4 252', lv: 'R', h: ['Take away 3 000, then give back 2.', 'Trek 3 000 af en gee dan 2 terug.'], s: same('7 250 − 3 000 = 4 250; 4 250 + 2 = 4 252') },
    { en: '23 456 + 5 000 + 300 = ?', af: '23 456 + 5 000 + 300 = ?', a: '28 756', lv: 'K', h: ['Only the thousands and hundreds digits change.', 'Net die duisende- en honderde-syfers verander.'], s: same('23 456 + 5 000 = 28 456; 28 456 + 300 = 28 756') },
    { en: 'What is the cleverest way to work out 357 + 489 + 43?', af: 'Wat is die slimste manier om 357 + 489 + 43 uit te werk?', o: [['(357 + 43) + 489', '357 + (489 + 43)', '(489 − 43) + 357', '357 + 489 − 43'], ['(357 + 43) + 489', '357 + (489 + 43)', '(489 − 43) + 357', '357 + 489 − 43']], a: 0, lv: 'C', h: ['Which two numbers make a round number?', 'Watter twee getalle maak \'n ronde getal?'], s: same('357 + 43 = 400; 400 + 489 = 889') },
    { en: 'Which number sentence is true?', af: 'Watter getallesin is waar?', o: [['5 280 − 1 340 = 1 340 − 5 280', '5 280 + 1 340 = 1 340 + 5 280', '5 280 + 0 = 0', '5 280 − 0 = 0'], ['5 280 − 1 340 = 1 340 − 5 280', '5 280 + 1 340 = 1 340 + 5 280', '5 280 + 0 = 0', '5 280 − 0 = 0']], a: 1, lv: 'K', h: ['Which operation lets you swap the numbers?', 'By watter bewerking mag jy die getalle omruil?'], s: [['You may add in any order. Adding or subtracting 0 leaves 5 280 unchanged.'], ['Jy mag in enige volgorde optel. As jy 0 bytel of aftrek, bly 5 280 dieselfde.']] },
    { en: '58 400 − 30 000 − 5 000 = ?', af: '58 400 − 30 000 − 5 000 = ?', a: '23 400', lv: 'R', h: ['Work from left to right.', 'Werk van links na regs.'], s: same('58 400 − 30 000 = 28 400; 28 400 − 5 000 = 23 400') },
    { en: '267 + 845 + 33 = ?', af: '267 + 845 + 33 = ?', a: '1 145', lv: 'C', h: ['Group 267 and 33 first.', 'Groepeer eers 267 en 33.'], s: same('267 + 33 = 300; 300 + 845 = 1 145') },
    { en: 'Thandi has R3 450. She earns R1 999 more. How much money does she have now?', af: 'Thandi het R3 450. Sy verdien nog R1 999. Hoeveel geld het sy nou?', a: 'R5 449', lv: 'P', h: ['Add R2 000, then take away R1.', 'Tel R2 000 by en trek dan R1 af.'], s: same('R3 450 + R2 000 = R5 450; R5 450 − R1 = R5 449') }
  ],
  wb: {
    en: [{ t: 'Break down the second number to calculate.', p: ['53 246 + 4 132', '68 579 − 5 324'], m: [2, 2] },
      { t: 'Round off and compensate.', p: ['6 487 + 2 998', '9 364 − 4 997', '24 150 + 9 990'], m: [2, 2, 2] },
      { t: 'Group the numbers cleverly, then calculate.', p: ['275 + 680 + 25', '1 450 + 3 670 + 550'], m: [2, 2] }],
    af: [{ t: 'Breek die tweede getal af om te bereken.', p: ['53 246 + 4 132', '68 579 − 5 324'], m: [2, 2] },
      { t: 'Rond af en kompenseer.', p: ['6 487 + 2 998', '9 364 − 4 997', '24 150 + 9 990'], m: [2, 2, 2] },
      { t: 'Groepeer die getalle slim en bereken dan.', p: ['275 + 680 + 25', '1 450 + 3 670 + 550'], m: [2, 2] }],
    ans: [['57 378', '+ 4 000 + 100 + 30 + 2', '+ 4 000 + 100 + 30 + 2'], ['63 255', '− 5 000 − 300 − 20 − 4', '− 5 000 − 300 − 20 − 4'],
      ['9 485', '+ 3 000, then − 2', '+ 3 000, dan − 2'], ['4 367', '− 5 000, then + 3', '− 5 000, dan + 3'], ['34 140', '+ 10 000, then − 10', '+ 10 000, dan − 10'],
      ['980', '(275 + 25) + 680 = 300 + 680', '(275 + 25) + 680 = 300 + 680'], ['5 670', '(1 450 + 550) + 3 670 = 2 000 + 3 670', '(1 450 + 550) + 3 670 = 2 000 + 3 670']]
  }
});

/* ───────────── 202 Column addition ───────────── */
T.push({
  id: 202, name: { en: 'Adding in columns', af: 'Optel in kolomme' }, full: { en: 'Column addition with 5-digit numbers', af: 'Kolomoptelling met 5-syfergetalle' },
  body: lang => {
    const en = lang === 'en';
    const L = { op: '+', cols: COLS[lang], names: NAMES[lang], ...(en ? { digit: 'answer digit', ask: 'Type the answer one digit at a time, starting with the units on the right. Then tap Check.',
      good: () => 'Correct! You added every column and carried where you needed to.',
      why: (p, a, b, c, s) => 'Look at the <b>' + p + '</b> column: ' + a + ' + ' + b + (c ? ' + 1 (carried)' : '') + ' = ' + s + '. Write ' + (s % 10) + (s >= 10 ? ' and carry 1 to the next column.' : '.'), zero: () => '' }
      : { digit: 'antwoordsyfer', ask: 'Tik die antwoord een syfer op \'n slag, en begin by die ene aan die regterkant. Tik dan op Toets.',
      good: () => 'Reg! Jy het elke kolom bygetel en oorgedra waar nodig.',
      why: (p, a, b, c, s) => 'Kyk na die <b>' + p + '</b>-kolom: ' + a + ' + ' + b + (c ? ' + 1 (oorgedra)' : '') + ' = ' + s + '. Skryf ' + (s % 10) + (s >= 10 ? ' en dra 1 oor na die volgende kolom.' : '.'), zero: () => '' }) };
    const m = `<h4>🎮 ${en ? 'Column Calculator' : 'Kolomsakrekenaar'}</h4><p class="how">${en ? 'Add each column from right to left. If a column adds up to 10 or more, carry the 1.' : 'Tel elke kolom van regs na links bymekaar. As \'n kolom 10 of meer is, dra die 1 oor.'}</p><div class="g4-stage" data-k="grid" style="padding:12px 4px;overflow-x:auto"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const steps = en ? ['Units: 8 + 9 = 17. Write 7, carry 1.', 'Tens: 7 + 6 + 1 = 14. Write 4, carry 1.', 'Hundreds: 4 + 8 + 1 = 13. Write 3, carry 1.', 'Thousands: 6 + 5 + 1 = 12. Write 2, carry 1.', 'Ten thousands: 3 + 2 + 1 = 6. The answer is <strong>62 347</strong>.']
      : ['Ene: 8 + 9 = 17. Skryf 7, dra 1 oor.', 'Tiene: 7 + 6 + 1 = 14. Skryf 4, dra 1 oor.', 'Honderde: 4 + 8 + 1 = 13. Skryf 3, dra 1 oor.', 'Duisende: 6 + 5 + 1 = 12. Skryf 2, dra 1 oor.', 'Tienduisende: 3 + 2 + 1 = 6. Die antwoord is <strong>62 347</strong>.'];
    return (en ? hero('tractor', 'When the numbers are too big to add in your head, write them in <strong>columns</strong>: units under units, tens under tens, and so on.') +
      def('Column addition', 'Start on the <strong>right</strong>, with the units. If a column adds up to 10 or more, write the units digit and <strong>carry</strong> the 1 to the next column on the left. When you add three numbers, a column can add up to 20 or more. Then you carry a <strong>2</strong>.')
      : hero('tractor', 'As die getalle te groot is om in jou kop op te tel, skryf hulle in <strong>kolomme</strong>: ene onder ene, tiene onder tiene, ensovoorts.') +
      def('Kolomoptelling', 'Begin <strong>regs</strong>, by die ene. As \'n kolom 10 of meer is, skryf die ene-syfer en <strong>dra</strong> die 1 oor na die volgende kolom links. As jy drie getalle optel, kan \'n kolom 20 of meer wees. Dan dra jy \'n <strong>2</strong> oor.')) +
      colSum('  11 11', '36 478', '25 869', '+', '62 347') +
      ex(en ? 'Worked example: 36 478 + 25 869' : 'Uitgewerkte voorbeeld: 36 478 + 25 869', steps) +
      ex(en ? 'Three numbers: 28 476 + 19 587 + 35 968' : 'Drie getalle: 28 476 + 19 587 + 35 968', en ? ['Units: 6 + 7 + 8 = 21. Write 1, carry <strong>2</strong>.', 'Tens: 7 + 8 + 6 + 2 = 23. Write 3, carry 2.', 'Hundreds: 4 + 5 + 9 + 2 = 20. Write 0, carry 2.', 'Thousands: 8 + 9 + 5 + 2 = 24. Write 4, carry 2.', 'Ten thousands: 2 + 1 + 3 + 2 = 8. The answer is <strong>84 031</strong>.', 'You can also add the first two numbers, and then add the third number to that answer.'] : ['Ene: 6 + 7 + 8 = 21. Skryf 1, dra <strong>2</strong> oor.', 'Tiene: 7 + 8 + 6 + 2 = 23. Skryf 3, dra 2 oor.', 'Honderde: 4 + 5 + 9 + 2 = 20. Skryf 0, dra 2 oor.', 'Duisende: 8 + 9 + 5 + 2 = 24. Skryf 4, dra 2 oor.', 'Tienduisende: 2 + 1 + 3 + 2 = 8. Die antwoord is <strong>84 031</strong>.', 'Jy kan ook die eerste twee getalle optel, en dan die derde getal by daardie antwoord tel.']) +
      sim('g5-s202', S.col, L, m) + tip(en ? 'Write the carried 1 small, at the top of the next column, so you do not forget it.' : 'Skryf die oorgedraagde 1 klein bo-aan die volgende kolom, sodat jy dit nie vergeet nie.');
  },
  qs: [
    { en: '24 563 + 13 214 = ?', af: '24 563 + 13 214 = ?', a: '37 777', lv: 'R', h: ['No column adds up to 10 or more.', 'Geen kolom is 10 of meer nie.'], s: same('3 + 4 = 7; 6 + 1 = 7; 5 + 2 = 7; 4 + 3 = 7; 2 + 1 = 3 → 37 777') },
    { en: '47 586 + 36 847 = ?', af: '47 586 + 36 847 = ?', a: '84 433', lv: 'R', h: ['Every column needs a carry.', 'Elke kolom het \'n oordrag nodig.'], s: same('13 → 3 (1); 13 → 3 (1); 14 → 4 (1); 14 → 4 (1); 8 → 84 433') },
    { en: '48 795 + 7 386 = ?', af: '48 795 + 7 386 = ?', a: '56 181', lv: 'R', h: ['Line up the units: 7 386 has no ten thousands.', 'Sit die ene onder mekaar: 7 386 het geen tienduisende nie.'], s: same('11 → 1 (1); 18 → 8 (1); 11 → 1 (1); 16 → 6 (1); 5 → 56 181') },
    { en: 'In 4 586 + 3 727, what do you do in the units column?', af: 'Wat doen jy in die ene-kolom van 4 586 + 3 727?', o: [['write 3, carry 1', 'write 13, carry 0', 'write 1, carry 3', 'write 3, carry 0'], ['skryf 3, dra 1 oor', 'skryf 13, dra 0 oor', 'skryf 1, dra 3 oor', 'skryf 3, dra 0 oor']], a: 0, lv: 'K', h: ['6 + 7 = 13', '6 + 7 = 13'], s: [['6 + 7 = 13: write the 3 units and carry the 1 ten.'], ['6 + 7 = 13: skryf die 3 ene en dra die 1 tien oor.']] },
    { en: '59 999 + 1 = ?', af: '59 999 + 1 = ?', a: '60 000', lv: 'R', h: ['Every 9 becomes 0 and carries 1.', 'Elke 9 word 0 en dra 1 oor.'], s: same('59 999 + 1 = 60 000') },
    { en: '27 345 + 18 906 + 4 750 = ?', af: '27 345 + 18 906 + 4 750 = ?', a: '51 001', lv: 'C', h: ['Add the first two, then add the third.', 'Tel die eerste twee op en tel dan die derde by.'], s: same('27 345 + 18 906 = 46 251; 46 251 + 4 750 = 51 001') },
    { en: 'Sipho worked out 45 607 + 28 495 and got 63 092. What went wrong?', af: 'Sipho het 45 607 + 28 495 uitgewerk en 63 092 gekry. Wat het verkeerd geloop?', o: [['He forgot to carry.', 'He added the wrong columns.', 'He subtracted instead.', 'Nothing: it is right.'], ['Hy het vergeet om oor te dra.', 'Hy het die verkeerde kolomme bygetel.', 'Hy het eerder afgetrek.', 'Niks: dit is reg.']], a: 0, lv: 'C', h: ['Work it out yourself and compare each column.', 'Werk dit self uit en vergelyk elke kolom.'], s: [['45 607 + 28 495 = 74 102. In 63 092 every carried 1 is missing.'], ['45 607 + 28 495 = 74 102. In 63 092 ontbreek elke oorgedraagde 1.']] },
    { en: 'A farm picked 34 765 apples in March and 28 948 apples in April. How many apples is that altogether?', af: '\'n Plaas het 34 765 appels in Maart en 28 948 appels in April gepluk. Hoeveel appels is dit altesaam?', a: '63 713', lv: 'P', h: ['"Altogether" means add.', '"Altesaam" beteken optel.'], s: same('34 765 + 28 948 = 63 713') }
  ],
  wb: {
    en: [{ t: 'Add in columns.', p: ['42 315 + 35 472', '28 647 + 14 586', '56 078 + 9 965'], m: [2, 3, 3] },
      { t: 'Add the three numbers: 12 405 + 8 976 + 30 019', p: [''], m: [3] },
      { t: 'A school raised R18 750 at a fun day and R9 485 at a market day. How much did it raise altogether?', p: [''], m: [3] }],
    af: [{ t: 'Tel op in kolomme.', p: ['42 315 + 35 472', '28 647 + 14 586', '56 078 + 9 965'], m: [2, 3, 3] },
      { t: 'Tel die drie getalle op: 12 405 + 8 976 + 30 019', p: [''], m: [3] },
      { t: '\'n Skool het R18 750 by \'n prettige dag en R9 485 by \'n markdag ingesamel. Hoeveel het hy altesaam ingesamel?', p: [''], m: [3] }],
    ans: [['77 787', 'no carrying', 'geen oordrag'], ['43 233', 'carry in the units, tens and hundreds', 'dra oor by die ene, tiene en honderde'], ['66 043', 'carry in every column from the units to the thousands', 'dra oor in elke kolom van die ene tot die duisende'],
      ['51 400', '12 405 + 8 976 = 21 381; 21 381 + 30 019 = 51 400', '12 405 + 8 976 = 21 381; 21 381 + 30 019 = 51 400'],
      ['R28 235', 'R18 750 + R9 485', 'R18 750 + R9 485']]
  }
});

/* ───────────── 203 Column subtraction ───────────── */
T.push({
  id: 203, name: { en: 'Subtracting in columns', af: 'Aftrek in kolomme' }, full: { en: 'Column subtraction with 5-digit numbers', af: 'Kolomaftrekking met 5-syfergetalle' },
  body: lang => {
    const en = lang === 'en';
    const L = { op: '−', cols: COLS[lang], names: NAMES[lang], ...(en ? { digit: 'answer digit', ask: 'Type the answer one digit at a time, starting with the units on the right. Then tap Check.',
      good: () => 'Correct! You exchanged wherever the top digit was too small.',
      why: (p, t, b, ex, r) => 'Look at the <b>' + p + '</b> column: ' + (ex ? t + ' is smaller than ' + b + ', so exchange 1 from the next column: ' + (t + 10) + ' − ' + b + ' = ' + r : t + ' − ' + b + ' = ' + r) + '.',
      zero: (p, b, r) => 'Look at the <b>' + p + '</b> column: this 0 had to give 1 to its right, so it first exchanges from its left and becomes 9. 9 − ' + b + ' = ' + r + '.' }
      : { digit: 'antwoordsyfer', ask: 'Tik die antwoord een syfer op \'n slag, en begin by die ene aan die regterkant. Tik dan op Toets.',
      good: () => 'Reg! Jy het omgeruil oral waar die boonste syfer te klein was.',
      why: (p, t, b, ex, r) => 'Kyk na die <b>' + p + '</b>-kolom: ' + (ex ? t + ' is kleiner as ' + b + ', so ruil 1 van die volgende kolom om: ' + (t + 10) + ' − ' + b + ' = ' + r : t + ' − ' + b + ' = ' + r) + '.',
      zero: (p, b, r) => 'Kyk na die <b>' + p + '</b>-kolom: hierdie 0 moes 1 na regs gee, so dit ruil eers van links om en word 9. 9 − ' + b + ' = ' + r + '.' }) };
    const m = `<h4>🎮 ${en ? 'Column Calculator' : 'Kolomsakrekenaar'}</h4><p class="how">${en ? 'Subtract each column from right to left. If the top digit is too small, exchange 1 from the column on its left.' : 'Trek elke kolom van regs na links af. As die boonste syfer te klein is, ruil 1 van die kolom links daarvan om.'}</p><div class="g4-stage" data-k="grid" style="padding:12px 4px;overflow-x:auto"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const steps = en ? ['Units: 4 is smaller than 8. Exchange 1 ten: 14 − 8 = 6.', 'Tens: 1 − 1 = 0 is left, and 0 is smaller than 5. Exchange 1 hundred: 10 − 5 = 5.', 'Hundreds: 3 − 1 = 2 is left. Exchange 1 thousand: 12 − 6 = 6.', 'Thousands: 2 − 1 = 1 is left. Exchange 1 ten thousand: 11 − 7 = 4.', 'Ten thousands: 5 − 1 = 4; 4 − 2 = 2. The answer is <strong>24 656</strong>.']
      : ['Ene: 4 is kleiner as 8. Ruil 1 tien om: 14 − 8 = 6.', 'Tiene: 1 − 1 = 0 bly oor, en 0 is kleiner as 5. Ruil 1 honderd om: 10 − 5 = 5.', 'Honderde: 3 − 1 = 2 bly oor. Ruil 1 duisend om: 12 − 6 = 6.', 'Duisende: 2 − 1 = 1 bly oor. Ruil 1 tienduisend om: 11 − 7 = 4.', 'Tienduisende: 5 − 1 = 4; 4 − 2 = 2. Die antwoord is <strong>24 656</strong>.'];
    return (en ? hero('kraal', 'A farmer has 52 314 sheep and sells 27 658. To find how many are left, subtract in <strong>columns</strong>.') +
      def('Column subtraction', 'Start on the <strong>right</strong>. If the top digit is smaller than the bottom digit, <strong>exchange</strong>: take 1 from the column on the left, which gives this column 10 more.')
      : hero('kraal', '\'n Boer het 52 314 skape en verkoop 27 658. Om uit te vind hoeveel oorbly, trek af in <strong>kolomme</strong>.') +
      def('Kolomaftrekking', 'Begin <strong>regs</strong>. As die boonste syfer kleiner as die onderste syfer is, <strong>ruil om</strong>: neem 1 van die kolom links, wat hierdie kolom 10 meer gee.')) +
      colSum('', '52 314', '27 658', '−', '24 656') +
      ex(en ? 'Worked example: 52 314 − 27 658' : 'Uitgewerkte voorbeeld: 52 314 − 27 658', steps) +
      ex(en ? 'Finding a missing number' : "Vind 'n ontbrekende getal", en ? ['The box is <strong>first</strong>: <span class=\"math\">□ − 14 250 = 23 600</span>. Put back what was taken away: <span class=\"math\">23 600 + 14 250 = 37 850</span>, so □ = <strong>37 850</strong>.', 'The box comes <strong>after the −</strong>: <span class=\"math\">45 000 − □ = 18 300</span>. Subtract what is left: <span class=\"math\">45 000 − 18 300 = 26 700</span>, so □ = <strong>26 700</strong>.'] : ['Die blokkie is <strong>eerste</strong>: <span class=\"math\">□ − 14 250 = 23 600</span>. Sit terug wat weggeneem is: <span class=\"math\">23 600 + 14 250 = 37 850</span>, so □ = <strong>37 850</strong>.', 'Die blokkie kom <strong>ná die −</strong>: <span class=\"math\">45 000 − □ = 18 300</span>. Trek af wat oorbly: <span class=\"math\">45 000 − 18 300 = 26 700</span>, so □ = <strong>26 700</strong>.']) +
      sim('g5-s203', S.col, L, m) + tip(en ? 'Across zeros: in 40 003 − 1 256 the zeros cannot lend, so exchange from the 4: 40 003 becomes 3 ten thousands, 9 thousands, 9 hundreds, 9 tens and 13 units. The answer is 38 747.' : 'Oor nulle heen: in 40 003 − 1 256 kan die nulle nie leen nie, so ruil om van die 4: 40 003 word 3 tienduisende, 9 duisende, 9 honderde, 9 tiene en 13 ene. Die antwoord is 38 747.');
  },
  qs: [
    { en: '48 765 − 23 412 = ?', af: '48 765 − 23 412 = ?', a: '25 353', lv: 'R', h: ['No exchanging is needed.', 'Geen omruiling is nodig nie.'], s: same('5 − 2 = 3; 6 − 1 = 5; 7 − 4 = 3; 8 − 3 = 5; 4 − 2 = 2 → 25 353') },
    { en: '63 425 − 38 967 = ?', af: '63 425 − 38 967 = ?', a: '24 458', lv: 'R', h: ['You must exchange in every column except the ten thousands.', 'Jy moet in elke kolom omruil behalwe die tienduisende.'], s: same('15 − 7 = 8; 11 − 6 = 5; 13 − 9 = 4; 12 − 8 = 4; 5 − 3 = 2 → 24 458') },
    { en: '60 000 − 1 = ?', af: '60 000 − 1 = ?', a: '59 999', lv: 'K', h: ['Count back one from 60 000.', 'Tel een terug van 60 000.'], s: same('60 000 − 1 = 59 999') },
    { en: '50 002 − 2 475 = ?', af: '50 002 − 2 475 = ?', a: '47 527', lv: 'C', h: ['Exchange across the zeros, from the 5.', 'Ruil oor die nulle heen om, van die 5 af.'], s: same('12 − 5 = 7; 9 − 7 = 2; 9 − 4 = 5; 9 − 2 = 7; 4 − 0 = 4 → 47 527') },
    { en: 'In 7 352 − 2 819, why must you exchange in the units column?', af: 'Waarom moet jy in die ene-kolom van 7 352 − 2 819 omruil?', o: [['Because 2 is smaller than 9.', 'Because 9 is an odd number.', 'Because the answer must be even.', 'You never exchange in the units.'], ['Omdat 2 kleiner as 9 is.', 'Omdat 9 \'n onewe getal is.', 'Omdat die antwoord ewe moet wees.', 'Jy ruil nooit by die ene om nie.']], a: 0, lv: 'K', h: ['Compare the top and bottom units digits.', 'Vergelyk die boonste en onderste ene-syfers.'], s: [['2 − 9 is not possible with whole numbers, so exchange 1 ten: 12 − 9 = 3.'], ['2 − 9 kan nie met heelgetalle nie, so ruil 1 tien om: 12 − 9 = 3.']] },
    { en: '91 205 − 47 368 = ?', af: '91 205 − 47 368 = ?', a: '43 837', lv: 'C', h: ['Exchange in the units, tens, hundreds and thousands.', 'Ruil om by die ene, tiene, honderde en duisende.'], s: same('15 − 8 = 7; 9 − 6 = 3; 11 − 3 = 8; 10 − 7 = 3; 8 − 4 = 4 → 43 837') },
    { en: '□ − 23 456 = 41 389. What is □?', af: '□ − 23 456 = 41 389. Wat is □?', a: '64 845', lv: 'C', h: ['Undo the subtraction: add.', 'Maak die aftrekking ongedaan: tel op.'], s: same('41 389 + 23 456 = 64 845') },
    { en: 'A stadium holds 55 000 people. 38 762 tickets have been sold. How many tickets are left?', af: '\'n Stadion hou 55 000 mense. 38 762 kaartjies is verkoop. Hoeveel kaartjies is oor?', a: '16 238', lv: 'P', h: ['Subtract the tickets sold from 55 000.', 'Trek die verkoopte kaartjies van 55 000 af.'], s: same('55 000 − 38 762 = 16 238') }
  ],
  wb: {
    en: [{ t: 'Subtract in columns.', p: ['68 459 − 32 136', '74 306 − 28 549', '90 000 − 45 678'], m: [2, 3, 3] },
      { t: 'Find the missing number.', p: ['□ + 15 678 = 42 300', '56 000 − □ = 27 455'], m: [2, 2] },
      { t: 'A car costs R85 450. Dad pays R39 875 now. How much does he still owe?', p: [''], m: [3] }],
    af: [{ t: 'Trek af in kolomme.', p: ['68 459 − 32 136', '74 306 − 28 549', '90 000 − 45 678'], m: [2, 3, 3] },
      { t: 'Vind die ontbrekende getal.', p: ['□ + 15 678 = 42 300', '56 000 − □ = 27 455'], m: [2, 2] },
      { t: '\'n Motor kos R85 450. Pa betaal nou R39 875. Hoeveel skuld hy nog?', p: [''], m: [3] }],
    ans: [['36 323', 'no exchanging', 'geen omruiling'], ['45 757', 'exchange in the units, tens, hundreds and thousands', 'ruil om by die ene, tiene, honderde en duisende'], ['44 322', 'exchange across all the zeros', 'ruil oor al die nulle heen om'],
      ['26 622', '42 300 − 15 678', '42 300 − 15 678'], ['28 545', '56 000 − 27 455', '56 000 − 27 455'],
      ['R45 575', 'R85 450 − R39 875', 'R85 450 − R39 875']]
  }
});

/* ───────────── 204 Estimating, checking and problem solving ───────────── */
T.push({
  id: 204, name: { en: 'Estimate and check', af: 'Skat en kontroleer' }, full: { en: 'Estimating, checking and solving problems', af: 'Skat, kontroleer en probleme oplos' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'Estimate by rounding to the nearest 1 000. Is the answer shown reasonable?', score: (a, b) => 'Score: ' + a + ' out of ' + b,
      res: (good, ok, est, real, chk) => (good ? 'Well judged! ' : 'Look again. ') + 'Estimate: ' + est + '. ' + (ok ? 'The answer shown is right.' : 'The answer shown is wrong: it should be ' + real + '.') + ' Check with the inverse: ' + chk + '.' }
      : { ask: 'Skat deur tot die naaste 1 000 af te rond. Is die antwoord wat gewys word redelik?', score: (a, b) => 'Telling: ' + a + ' uit ' + b,
      res: (good, ok, est, real, chk) => (good ? 'Goed geoordeel! ' : 'Kyk weer. ') + 'Skatting: ' + est + '. ' + (ok ? 'Die antwoord wat gewys word, is reg.' : 'Die antwoord wat gewys word, is verkeerd: dit moet ' + real + ' wees.') + ' Kontroleer met die omgekeerde bewerking: ' + chk + '.' };
    const m = `<h4>🎮 ${en ? 'Does It Make Sense?' : 'Maak Dit Sin?'}</h4><p class="how">${en ? 'Someone has done these sums. Use an estimate to decide if each answer is reasonable.' : 'Iemand het hierdie somme gedoen. Gebruik \'n skatting om te besluit of elke antwoord redelik is.'}</p><div class="g4-big" data-k="task" style="font-size:24px;min-height:40px"></div><div class="g4-row"><button class="g4-btn" data-v="yes">${en ? 'Reasonable' : 'Redelik'}</button><button class="g4-btn" data-v="no">${en ? 'Not reasonable' : 'Nie redelik nie'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div><p data-k="score" style="font-size:16px;opacity:.75;margin:8px 0 0"></p>`;
    return en ? hero('scales', 'Good mathematicians check their work. <strong>Estimate</strong> before you calculate, and <strong>check</strong> afterwards with the opposite operation.') +
      ex('Estimate first', ['<span class="math">48 795 + 7 386 ≈ 49 000 + 7 000 = 56 000</span>. The exact answer, 56 181, is close, so it is reasonable.', 'An answer of 46 181 or 156 181 would be far from 56 000, so you would know something went wrong.']) +
      ex('Check with the inverse operation', ['Addition is checked by subtraction: if <span class="math">5 362 + 2 488 = 7 850</span>, then <span class="math">7 850 − 2 488 = 5 362</span> ✓', 'Subtraction is checked by addition: if <span class="math">4 687 − 2 134 = 2 553</span>, then <span class="math">2 553 + 2 134 = 4 687</span> ✓']) +
      def('Add or subtract?', 'Some problems can be solved either way. Veli\'s shopping costs R163 and he pays with a R200 note. His change: <span class="math">R200 − R163 = R37</span>, or count on: <span class="math">R163 + R37 = R200</span>.') +
      sim('g5-s204', S.s204, L, m) + tip('Words such as "altogether" and "total" usually mean add; "how many more", "difference" and "left" usually mean subtract. Always read the whole problem.')
      : hero('scales', 'Goeie wiskundiges kontroleer hulle werk. <strong>Skat</strong> voordat jy bereken, en <strong>kontroleer</strong> daarna met die teenoorgestelde bewerking.') +
      ex('Skat eers', ['<span class="math">48 795 + 7 386 ≈ 49 000 + 7 000 = 56 000</span>. Die presiese antwoord, 56 181, is naby, so dit is redelik.', '\'n Antwoord van 46 181 of 156 181 sou ver van 56 000 wees, so jy sou weet iets het verkeerd geloop.']) +
      ex('Kontroleer met die omgekeerde bewerking', ['Optelling word met aftrekking gekontroleer: as <span class="math">5 362 + 2 488 = 7 850</span>, dan is <span class="math">7 850 − 2 488 = 5 362</span> ✓', 'Aftrekking word met optelling gekontroleer: as <span class="math">4 687 − 2 134 = 2 553</span>, dan is <span class="math">2 553 + 2 134 = 4 687</span> ✓']) +
      def('Optel of aftrek?', 'Party probleme kan op albei maniere opgelos word. Veli se inkopies kos R163 en hy betaal met \'n R200-noot. Sy kleingeld: <span class="math">R200 − R163 = R37</span>, of tel aan: <span class="math">R163 + R37 = R200</span>.') +
      sim('g5-s204', S.s204, L, m) + tip('Woorde soos "altesaam" en "totaal" beteken gewoonlik optel; "hoeveel meer", "verskil" en "oor" beteken gewoonlik aftrek. Lees altyd die hele probleem.');
  },
  qs: [
    { en: 'Which is the best estimate for 38 912 + 21 105?', af: 'Watter een is die beste skatting vir 38 912 + 21 105?', o: [['50 000', '60 000', '70 000', '6 000'], ['50 000', '60 000', '70 000', '6 000']], a: 1, lv: 'R', h: ['Round each number to the nearest 1 000.', 'Rond elke getal af tot die naaste 1 000.'], s: same('39 000 + 21 000 = 60 000') },
    { en: 'Which calculation checks that 6 930 − 3 745 = 3 185?', af: 'Watter berekening kontroleer dat 6 930 − 3 745 = 3 185?', o: [['3 185 + 3 745', '6 930 + 3 745', '3 185 − 3 745', '6 930 + 3 185'], ['3 185 + 3 745', '6 930 + 3 745', '3 185 − 3 745', '6 930 + 3 185']], a: 0, lv: 'K', h: ['Subtraction is checked by addition.', 'Aftrekking word met optelling gekontroleer.'], s: same('3 185 + 3 745 = 6 930 ✓') },
    { en: 'Lindiwe says 63 450 − 18 970 = 54 480. Estimate. Is she right?', af: 'Lindiwe sê 63 450 − 18 970 = 54 480. Skat. Is sy reg?', o: [['No: it should be about 44 000.', 'Yes: it is about 54 000.', 'No: it should be about 82 000.'], ['Nee: dit moet omtrent 44 000 wees.', 'Ja: dit is omtrent 54 000.', 'Nee: dit moet omtrent 82 000 wees.']], a: 0, lv: 'C', h: ['Round both numbers to the nearest 1 000 and subtract.', 'Rond albei getalle af tot die naaste 1 000 en trek af.'], s: [['63 000 − 19 000 = 44 000. The exact answer is 44 480, so she made a mistake in the ten thousands.'], ['63 000 − 19 000 = 44 000. Die presiese antwoord is 44 480, so sy het \'n fout by die tienduisende gemaak.']] },
    { en: 'Veli\'s shopping costs R138. He pays with a R200 note. How much change does he get?', af: 'Veli se inkopies kos R138. Hy betaal met \'n R200-noot. Hoeveel kleingeld kry hy?', a: 'R62', lv: 'R', h: ['Count on from R138 to R200.', 'Tel aan van R138 tot R200.'], s: same('R138 + R2 = R140; R140 + R60 = R200; R2 + R60 = R62') },
    { en: 'Estimate 4 815 + 3 290 by rounding each number to the nearest 1 000.', af: 'Skat 4 815 + 3 290 deur elke getal tot die naaste 1 000 af te rond.', a: '8 000', lv: 'R', h: ['4 815 rounds to 5 000.', '4 815 rond af na 5 000.'], s: same('5 000 + 3 000 = 8 000') },
    { en: 'The sum of two numbers is 50 000. One of the numbers is 23 456. What is the other number?', af: 'Die som van twee getalle is 50 000. Een van die getalle is 23 456. Wat is die ander getal?', a: '26 544', lv: 'C', h: ['Sum − one number = the other number.', 'Som − een getal = die ander getal.'], s: same('50 000 − 23 456 = 26 544') },
    { en: 'A library has 12 450 books. It gives away 1 375 books and buys 2 600 new ones. How many books does it have now?', af: '\'n Biblioteek het 12 450 boeke. Dit gee 1 375 boeke weg en koop 2 600 nuwes. Hoeveel boeke het dit nou?', a: '13 675', lv: 'P', h: ['First subtract, then add.', 'Trek eers af en tel dan op.'], s: same('12 450 − 1 375 = 11 075; 11 075 + 2 600 = 13 675') },
    { en: 'A car travelled 35 680 km last year and 28 945 km this year. How many more kilometres did it travel last year?', af: '\'n Motor het verlede jaar 35 680 km en vanjaar 28 945 km gery. Hoeveel kilometer meer het dit verlede jaar gery?', a: '6 735', lv: 'P', h: ['"How many more" means find the difference.', '"Hoeveel meer" beteken: vind die verskil.'], s: same('35 680 − 28 945 = 6 735 km') }
  ],
  wb: {
    en: [{ t: 'Estimate first by rounding to the nearest 1 000. Then calculate the exact answer.', p: ['27 815 + 14 290', '61 204 − 38 795'], m: [3, 3] },
      { t: 'Calculate. Then check your answer with the inverse operation.', p: ['45 678 + 23 945', '80 512 − 36 788'], m: [3, 3] },
      { t: 'A shop had R25 000 in the bank. It paid R8 760 for stock and then received R12 345 from sales. How much is in the bank now?', p: [''], m: [3] },
      { t: 'Mrs Dlamini drove 1 245 km in January, 986 km in February and 1 530 km in March.', p: ['How far did she drive altogether?', 'How much further did she drive in March than in February?'], m: [2, 2] }],
    af: [{ t: 'Skat eers deur tot die naaste 1 000 af te rond. Bereken dan die presiese antwoord.', p: ['27 815 + 14 290', '61 204 − 38 795'], m: [3, 3] },
      { t: 'Bereken. Kontroleer dan jou antwoord met die omgekeerde bewerking.', p: ['45 678 + 23 945', '80 512 − 36 788'], m: [3, 3] },
      { t: '\'n Winkel het R25 000 in die bank gehad. Hy het R8 760 vir voorraad betaal en toe R12 345 uit verkope ontvang. Hoeveel is nou in die bank?', p: [''], m: [3] },
      { t: 'Mev. Dlamini het 1 245 km in Januarie, 986 km in Februarie en 1 530 km in Maart gery.', p: ['Hoe ver het sy altesaam gery?', 'Hoeveel verder het sy in Maart as in Februarie gery?'], m: [2, 2] }],
    ans: [['28 000 + 14 000 = 42 000; 42 105', 'estimate, then the exact answer', 'skatting, dan die presiese antwoord'], ['61 000 − 39 000 = 22 000; 22 409', 'estimate, then the exact answer', 'skatting, dan die presiese antwoord'],
      ['69 623', 'check: 69 623 − 23 945 = 45 678', 'kontroleer: 69 623 − 23 945 = 45 678'], ['43 724', 'check: 43 724 + 36 788 = 80 512', 'kontroleer: 43 724 + 36 788 = 80 512'],
      ['R28 585', 'R25 000 − R8 760 = R16 240; R16 240 + R12 345 = R28 585', 'R25 000 − R8 760 = R16 240; R16 240 + R12 345 = R28 585'],
      ['3 761 km', '1 245 + 986 + 1 530', '1 245 + 986 + 1 530'], ['544 km', '1 530 − 986', '1 530 − 986']]
  }
});

writeChapter(2, { en: 'Addition and Subtraction', af: 'Optel en Aftrek' }, T, process.argv[2] || OUT_DEFAULT);
