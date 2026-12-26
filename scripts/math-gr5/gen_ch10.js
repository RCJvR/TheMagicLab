// Grade 5 Math Magician, Chapter 10: Long Multiplication and Division (one bilingual source).
// Run: node scripts/math-gr5/gen_ch10.js   (writes math-magician/gr5/ch10.js, ch10.af.js, ch10.help.js)
// CAPS 2011 Gr 5, 1.1 Whole numbers: multiplication of 3-digit by 2-digit numbers (T2–T3) and division of 3-digit by
// 2-digit (T3) and 4-digit by 2-digit numbers (T4). Techniques: estimating by rounding, building up and breaking down,
// the distributive property (547 × 45 = 547 × 40 + 547 × 5 or 547 × 50 − 547 × 5), factors (547 × 42 = 547 × 6 × 7),
// doubling and halving, a "clue board" of multiples for division (442 ÷ 17), checking by multiplying, remainders in context.
// Note: the CAPS check "26 × 17 = 260 + 182 = 422" is a misprint for 442; it is written correctly here.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch10.js');
const T = [];
const same = s => [[s], [s]];

/* ───────────── 1001 Long multiplication ───────────── */
T.push({
  id: 1001, name: { en: 'Long multiplication', af: 'Lang vermenigvuldiging' }, full: { en: 'Multiplying 3-digit by 2-digit numbers', af: '3-syfer- met 2-syfergetalle vermenigvuldig' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { lab: { est: 'estimate', p1: 'first part product', p2: 'second part product', tot: 'total' }, est: (a, b) => 'Estimate: ' + a + ' × ' + b, row1: (a, u) => a + ' × ' + u, row2: (a, t) => a + ' × ' + t, totLab: 'total',
      ask: 'Estimate first. Then fill in the two part products and add them.', good: (t, e) => 'Correct! The answer is ' + t + ', close to your estimate of ' + e + '.',
      bad: (k, a, u, t) => k === 'est' ? 'Check the estimate: round the first number to the nearest 100 and the second to the nearest 10, then multiply.' : k === 'p1' ? 'Check the first row: ' + a + ' × ' + u + '.' : k === 'p2' ? 'Check the second row: ' + a + ' × ' + t + '. It ends in 0, because ' + t + ' is tens.' : 'Your part products are right. Now add them carefully.' }
      : { lab: { est: 'skatting', p1: 'eerste deelproduk', p2: 'tweede deelproduk', tot: 'totaal' }, est: (a, b) => 'Skatting: ' + a + ' × ' + b, row1: (a, u) => a + ' × ' + u, row2: (a, t) => a + ' × ' + t, totLab: 'totaal',
      ask: 'Skat eers. Vul dan die twee deelprodukte in en tel hulle op.', good: (t, e) => 'Reg! Die antwoord is ' + t + ', naby aan jou skatting van ' + e + '.',
      bad: (k, a, u, t) => k === 'est' ? 'Kyk weer na die skatting: rond die eerste getal af tot die naaste 100 en die tweede tot die naaste 10, en vermenigvuldig dan.' : k === 'p1' ? 'Kyk weer na die eerste ry: ' + a + ' × ' + u + '.' : k === 'p2' ? 'Kyk weer na die tweede ry: ' + a + ' × ' + t + '. Dit eindig op 0, want ' + t + ' is tiene.' : 'Jou deelprodukte is reg. Tel hulle nou versigtig op.' };
    const m = `<h4>🎮 ${en ? 'Long Multiplication Frame' : 'Lang Vermenigvuldigingsraam'}</h4><p class="how">${en ? 'Split the 2-digit number into tens and units, and multiply by each part.' : 'Verdeel die 2-syfergetal in tiene en ene, en vermenigvuldig met elke deel.'}</p><div data-k="frame"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('tractor', 'To multiply a 3-digit number by a 2-digit number, split the 2-digit number into <strong>tens and units</strong>. Multiply by each part, then add the two answers. Always <strong>estimate</strong> first so you can tell if your answer makes sense.') +
      def('Using the distributive property', '547 × 45 = 547 × (40 + 5) = 547 × 40 + 547 × 5 = 21 880 + 2 735 = <strong>24 615</strong>.<br>Estimate: 500 × 50 = 25 000, so 24 615 is reasonable.') +
      ex('In columns', ['<span class="math">418 × 36</span>: first <span class="math">418 × 6 = 2 508</span>.', 'Then <span class="math">418 × 30 = 12 540</span> (418 × 3 = 1 254, and × 10 puts a 0 at the end).', 'Add: <span class="math">2 508 + 12 540 = 15 048</span>. Estimate 400 × 40 = 16 000 ✓.']) +
      sim('g5-s1001', S.s1001, L, m) + tip('The second row is always a multiple of 10. If it does not end in 0, you forgot that the digit stands for tens.')
      : hero('tractor', "Om 'n 3-syfergetal met 'n 2-syfergetal te vermenigvuldig, verdeel die 2-syfergetal in <strong>tiene en ene</strong>. Vermenigvuldig met elke deel, en tel dan die twee antwoorde op. <strong>Skat</strong> altyd eers sodat jy kan sien of jou antwoord sin maak.") +
      def('Die verspreidingseienskap gebruik', '547 × 45 = 547 × (40 + 5) = 547 × 40 + 547 × 5 = 21 880 + 2 735 = <strong>24 615</strong>.<br>Skatting: 500 × 50 = 25 000, so 24 615 is redelik.') +
      ex('In kolomme', ['<span class="math">418 × 36</span>: eers <span class="math">418 × 6 = 2 508</span>.', 'Dan <span class="math">418 × 30 = 12 540</span> (418 × 3 = 1 254, en × 10 sit \'n 0 aan die einde).', 'Tel op: <span class="math">2 508 + 12 540 = 15 048</span>. Skatting 400 × 40 = 16 000 ✓.']) +
      sim('g5-s1001', S.s1001, L, m) + tip("Die tweede ry is altyd 'n veelvoud van 10. As dit nie op 0 eindig nie, het jy vergeet dat die syfer tiene voorstel.");
  },
  qs: [
    { en: 'Which is the best estimate for 682 × 38?', af: 'Watter een is die beste skatting vir 682 × 38?', o: [['28 000', '2 800', '280 000', '21 000'], ['28 000', '2 800', '280 000', '21 000']], a: 0, lv: 'R', h: ['Round to 700 × 40.', 'Rond af tot 700 × 40.'], s: same('700 × 40 = 28 000') },
    { en: '324 × 23 = ?', af: '324 × 23 = ?', a: '7 452', lv: 'R', h: ['324 × 3, then 324 × 20.', '324 × 3, dan 324 × 20.'], s: same('972 + 6 480 = 7 452') },
    { en: '527 × 43 = ?', af: '527 × 43 = ?', a: '22 661', lv: 'R', h: ['527 × 3, then 527 × 40.', '527 × 3, dan 527 × 40.'], s: same('1 581 + 21 080 = 22 661') },
    { en: 'In 263 × 47, what is the part product 263 × 40?', af: 'Wat is die deelproduk 263 × 40 in 263 × 47?', a: '10 520', lv: 'R', h: ['263 × 4, then × 10.', '263 × 4, dan × 10.'], s: same('263 × 4 = 1 052; × 10 = 10 520') },
    { en: '605 × 18 = ?', af: '605 × 18 = ?', a: '10 890', lv: 'C', h: ['Watch the 0 in the tens place of 605.', 'Pas op vir die 0 in die tieneplek van 605.'], s: same('605 × 8 = 4 840; 605 × 10 = 6 050; 4 840 + 6 050 = 10 890') },
    { en: 'Thabo worked out 312 × 24 as 1 248 + 624 = 1 872. What went wrong?', af: 'Thabo het 312 × 24 uitgewerk as 1 248 + 624 = 1 872. Wat het verkeerd geloop?', o: [['He forgot that the 2 stands for 20: it should be 6 240.', 'He should have subtracted.', '312 × 4 is not 1 248.', 'Nothing: he is right.'], ['Hy het vergeet dat die 2 vir 20 staan: dit moet 6 240 wees.', 'Hy moes afgetrek het.', '312 × 4 is nie 1 248 nie.', 'Niks: hy is reg.']], a: 0, lv: 'C', h: ['What is 312 × 20?', 'Wat is 312 × 20?'], s: same('312 × 20 = 6 240; 1 248 + 6 240 = 7 488') },
    { en: 'A school buys 36 boxes of pencils. Each box has 144 pencils. How many pencils is that?', af: "'n Skool koop 36 dosies potlode. Elke dosie het 144 potlode. Hoeveel potlode is dit?", a: '5 184', lv: 'R', h: ['144 × 36', '144 × 36'], s: same('144 × 6 = 864; 144 × 30 = 4 320; 864 + 4 320 = 5 184') },
    { en: 'A hall has 28 rows of 175 seats. 3 650 people sit down. How many seats are still empty?', af: "'n Saal het 28 rye van 175 sitplekke. 3 650 mense gaan sit. Hoeveel sitplekke is nog leeg?", a: '1 250', lv: 'P', h: ['Find all the seats first.', 'Kry eers al die sitplekke.'], s: same('175 × 28 = 4 900; 4 900 − 3 650 = 1 250') }
  ],
  wb: {
    en: [{ t: 'Calculate.', p: ['234 × 16', '509 × 27', '873 × 45'], m: [2, 2, 2] },
      { t: 'Look at 678 × 32.', p: ['Estimate the answer by rounding.', 'Calculate the exact answer.'], m: [1, 3] },
      { t: 'A farmer plants 48 rows of cabbages with 125 cabbages in each row. How many cabbages does he plant?', p: [''], m: [3] }],
    af: [{ t: 'Bereken.', p: ['234 × 16', '509 × 27', '873 × 45'], m: [2, 2, 2] },
      { t: 'Kyk na 678 × 32.', p: ['Skat die antwoord deur af te rond.', 'Bereken die presiese antwoord.'], m: [1, 3] },
      { t: "'n Boer plant 48 rye kool met 125 koolkoppe in elke ry. Hoeveel koolkoppe plant hy?", p: [''], m: [3] }],
    ans: [['3 744', '1 404 + 2 340', '1 404 + 2 340'], ['13 743', '3 563 + 10 180', '3 563 + 10 180'], ['39 285', '4 365 + 34 920', '4 365 + 34 920'],
      ['21 000', '700 × 30', '700 × 30'], ['21 696', '1 356 + 20 340', '1 356 + 20 340'],
      ['6 000', '125 × 48 = 1 000 + 5 000', '125 × 48 = 1 000 + 5 000']]
  }
});

/* ───────────── 1002 Strategies ───────────── */
T.push({
  id: 1002, name: { en: 'Clever multiplying', af: 'Slim vermenigvuldig' }, full: { en: 'Multiplication strategies: rounding and compensating, factors, doubling and halving', af: 'Vermenigvuldigingstrategieë: afronding en kompensasie, faktore, verdubbel en halveer' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'Halve one number and double the other until the multiplication is easy. Then type the answer.', good: p => 'Correct! The answer is ' + p + '. The product stayed the same at every step.', bad: 'Not yet. Keep halving and doubling until one number is 10, 100 or 1 000.' }
      : { ask: 'Halveer een getal en verdubbel die ander totdat die vermenigvuldiging maklik is. Tik dan die antwoord.', good: p => 'Reg! Die antwoord is ' + p + '. Die produk het by elke stap dieselfde gebly.', bad: 'Nog nie. Hou aan halveer en verdubbel totdat een getal 10, 100 of 1 000 is.' };
    const m = `<h4>🎮 ${en ? 'Double and Halve' : 'Verdubbel en Halveer'}</h4><p class="how">${en ? 'Each button halves one number and doubles the other.' : 'Elke knoppie halveer een getal en verdubbel die ander.'}</p><div class="g4-big" data-k="pair"></div><div class="g4-row"><button class="g4-btn ghost" data-k="hl">${en ? '½ left · ×2 right' : '½ links · ×2 regs'}</button><button class="g4-btn ghost" data-k="hr">${en ? '×2 left · ½ right' : '×2 links · ½ regs'}</button></div><ol data-k="log" style="font-size:17px;margin:6px 0 6px 18px"></ol><div class="g4-row"><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${en ? 'answer' : 'antwoord'}" style="width:120px"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('mealie', 'There is more than one way to multiply. Choose the way that makes the numbers easy.') +
      def('Three clever ways', '<strong>Round and compensate:</strong> 547 × 45 = 547 × 50 − 547 × 5 = 27 350 − 2 735 = 24 615.<br><strong>Factors:</strong> 214 × 6 = 214 × 2 × 3 = 428 × 3 = 1 284.<br><strong>Double and halve:</strong> 125 × 48 = 250 × 24 = 500 × 12 = 1 000 × 6 = 6 000.') +
      ex('Choosing a way', ['399 × 21 is close to 400 × 21 = 8 400. Take one 21 away: <strong>8 379</strong>.', '25 × 36: halve 36 and double 25 → 50 × 18 → 100 × 9 = <strong>900</strong>.']) +
      sim('g5-s1002', S.s1002, L, m) + tip('Doubling one number and halving the other keeps the answer the same: 2 × 3 × 4 = 24 and 4 × 3 × 2 = 24.')
      : hero('mealie', 'Daar is meer as een manier om te vermenigvuldig. Kies die manier wat die getalle maklik maak.') +
      def('Drie slim maniere', '<strong>Rond af en kompenseer:</strong> 547 × 45 = 547 × 50 − 547 × 5 = 27 350 − 2 735 = 24 615.<br><strong>Faktore:</strong> 214 × 6 = 214 × 2 × 3 = 428 × 3 = 1 284.<br><strong>Verdubbel en halveer:</strong> 125 × 48 = 250 × 24 = 500 × 12 = 1 000 × 6 = 6 000.') +
      ex("'n Manier kies", ['399 × 21 is naby aan 400 × 21 = 8 400. Neem een 21 weg: <strong>8 379</strong>.', '25 × 36: halveer 36 en verdubbel 25 → 50 × 18 → 100 × 9 = <strong>900</strong>.']) +
      sim('g5-s1002', S.s1002, L, m) + tip('As jy een getal verdubbel en die ander halveer, bly die antwoord dieselfde: 2 × 3 × 4 = 24 en 4 × 3 × 2 = 24.');
  },
  qs: [
    { en: '638 × 27 = 638 × 20 + 638 × ?', af: '638 × 27 = 638 × 20 + 638 × ?', a: '7', lv: 'K', h: ['27 = 20 + ?', '27 = 20 + ?'], s: same('27 = 20 + 7') },
    { en: 'Which is the same as 423 × 38?', af: 'Watter een is dieselfde as 423 × 38?', o: [['423 × 40 − 423 × 2', '423 × 40 + 423 × 2', '423 × 30 × 8', '400 × 38 + 23'], ['423 × 40 − 423 × 2', '423 × 40 + 423 × 2', '423 × 30 × 8', '400 × 38 + 23']], a: 0, lv: 'C', h: ['38 = 40 − 2', '38 = 40 − 2'], s: same('423 × (40 − 2) = 423 × 40 − 423 × 2') },
    { en: '25 × 28: halve 28 and double 25. What is the answer?', af: '25 × 28: halveer 28 en verdubbel 25. Wat is die antwoord?', a: '700', lv: 'R', h: ['50 × 14, then again: 100 × 7.', '50 × 14, dan weer: 100 × 7.'], s: same('25 × 28 = 50 × 14 = 100 × 7 = 700') },
    { en: '125 × 56 = ?', af: '125 × 56 = ?', a: '7 000', lv: 'C', h: ['Double 125 and halve 56, three times.', 'Verdubbel 125 en halveer 56, drie keer.'], s: same('250 × 28 = 500 × 14 = 1 000 × 7 = 7 000') },
    { en: '317 × 6 = 317 × 2 × 3. What is 317 × 2?', af: '317 × 6 = 317 × 2 × 3. Wat is 317 × 2?', a: '634', lv: 'K', h: ['Double 317.', 'Verdubbel 317.'], s: same('317 + 317 = 634') },
    { en: 'Use factors to work out 317 × 6.', af: 'Gebruik faktore om 317 × 6 uit te werk.', a: '1 902', lv: 'R', h: ['634 × 3', '634 × 3'], s: same('317 × 2 = 634; 634 × 3 = 1 902') },
    { en: 'Work out 299 × 34. (Hint: 300 × 34 − 34)', af: 'Werk 299 × 34 uit. (Wenk: 300 × 34 − 34)', a: '10 166', lv: 'C', h: ['300 × 34 = 10 200', '300 × 34 = 10 200'], s: same('10 200 − 34 = 10 166') },
    { en: 'A minibus taxi carries 15 passengers. It makes 48 full trips. How many passengers is that?', af: "'n Minibustaxi vervoer 15 passasiers. Dit maak 48 vol ritte. Hoeveel passasiers is dit?", a: '720', lv: 'P', h: ['Double 15 and halve 48.', 'Verdubbel 15 en halveer 48.'], s: same('15 × 48 = 30 × 24 = 60 × 12 = 720') }
  ],
  wb: {
    en: [{ t: 'Round and compensate.', p: ['356 × 19 (use 356 × 20)', '247 × 51 (use 247 × 50)'], m: [2, 2] },
      { t: 'Double and halve.', p: ['35 × 16', '125 × 24'], m: [2, 2] },
      { t: 'Use factors: 163 × 12 = 163 × 3 × 4.', p: [''], m: [2] }],
    af: [{ t: 'Rond af en kompenseer.', p: ['356 × 19 (gebruik 356 × 20)', '247 × 51 (gebruik 247 × 50)'], m: [2, 2] },
      { t: 'Verdubbel en halveer.', p: ['35 × 16', '125 × 24'], m: [2, 2] },
      { t: 'Gebruik faktore: 163 × 12 = 163 × 3 × 4.', p: [''], m: [2] }],
    ans: [['6 764', '7 120 − 356', '7 120 − 356'], ['12 597', '12 350 + 247', '12 350 + 247'],
      ['560', '70 × 8 = 140 × 4 = 280 × 2', '70 × 8 = 140 × 4 = 280 × 2'], ['3 000', '250 × 12 = 500 × 6 = 1 000 × 3', '250 × 12 = 500 × 6 = 1 000 × 3'],
      ['1 956', '163 × 3 = 489; 489 × 4', '163 × 3 = 489; 489 × 4']]
  }
});

/* ───────────── 1003 Division by 2-digit numbers ───────────── */
T.push({
  id: 1003, name: { en: 'Dividing by 2-digit numbers', af: 'Deel deur 2-syfergetalle' }, full: { en: 'Dividing by 2-digit numbers with a clue board', af: "Deel deur 2-syfergetalle met 'n leidraadbord" },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { left: (r, g) => 'Left: ' + r + ' · groups so far: ' + g, ask: d => 'Tap a clue to take that many groups of ' + d + ' away. Use big clues first.', more: 'Good. Take away more groups.', done: 'Less than the divisor is left. Add up the groups, then type the answer and the remainder.', notDone: d => 'You can still take away groups of ' + d + '. Keep going first.',
      good: (N, d, Q, R, p) => 'Correct! ' + N + ' ÷ ' + d + ' = ' + Q + (R ? ' remainder ' + R : '') + '. Check: ' + Q + ' × ' + d + ' = ' + p + (R ? ', + ' + R + ' = ' + N : '') + '.', bad: 'Not quite. Add up all the groups you took away; what is left is the remainder.' }
      : { left: (r, g) => 'Oor: ' + r + ' · groepe tot dusver: ' + g, ask: d => 'Tik op \'n leidraad om soveel groepe van ' + d + ' weg te neem. Gebruik eers groot leidrade.', more: 'Goed. Neem meer groepe weg.', done: 'Minder as die deler bly oor. Tel die groepe bymekaar, en tik dan die antwoord en die res.', notDone: d => 'Jy kan nog groepe van ' + d + ' wegneem. Gaan eers aan.',
      good: (N, d, Q, R, p) => 'Reg! ' + N + ' ÷ ' + d + ' = ' + Q + (R ? ' res ' + R : '') + '. Kontroleer: ' + Q + ' × ' + d + ' = ' + p + (R ? ', + ' + R + ' = ' + N : '') + '.', bad: 'Nie heeltemal nie. Tel al die groepe wat jy weggeneem het; wat oorbly, is die res.' };
    const m = `<h4>🎮 ${en ? 'Clue Board' : 'Leidraadbord'}</h4><p class="how">${en ? 'The clue board lists easy multiples of the divisor.' : 'Die leidraadbord lys maklike veelvoude van die deler.'}</p><div class="g4-big" data-k="task" style="font-size:28px"></div><div class="g4-row" data-k="board" style="flex-wrap:wrap"></div><p data-k="left" style="font-size:18px;font-weight:700;text-align:center;margin:6px 0"></p><ol data-k="log" style="font-size:17px;margin:4px 0 6px 18px"></ol><div class="g4-row" style="font-size:20px;align-items:center"><input class="g4-input" data-k="q" inputmode="numeric" aria-label="${en ? 'answer' : 'antwoord'}" style="width:80px"> ${en ? 'remainder' : 'res'} <input class="g4-input" data-k="r" inputmode="numeric" aria-label="${en ? 'remainder' : 'res'}" style="width:64px"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="undo">${en ? 'Start again' : 'Begin weer'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('nest-eggs', 'You do not need to know the 17 times table to divide by 17. Make a <strong>clue board</strong> of easy multiples, then take away big groups until less than 17 is left.') +
      def('Building a clue board for 17', '10 × 17 = 170 · 20 × 17 = 340 (double) · 5 × 17 = 85 (half of 170) · 2 × 17 = 34 · 6 × 17 = 102') +
      ex('442 ÷ 17', ['Take away 20 × 17: <span class="math">442 − 340 = 102</span>.', 'Take away 6 × 17: <span class="math">102 − 102 = 0</span>.', '20 + 6 = <strong>26</strong>. Check: 26 × 17 = 260 + 182 = 442 ✓.']) +
      ex('When something is left over: 500 ÷ 23', ['Take away 20 × 23: <span class=\"math\">500 − 460 = 40</span>.', 'Take away 1 × 23: <span class=\"math\">40 − 23 = 17</span>. 17 is less than 23, so stop.', '500 ÷ 23 = <strong>21 remainder 17</strong>.']) +
      ex('Take away 100 groups first: 2 756 ÷ 26', ['100 × 26 = 2 600, and <span class=\"math\">2 756 − 2 600 = 156</span>.', '6 × 26 = 156, and <span class=\"math\">156 − 156 = 0</span>.', '<span class=\"math\">100 + 6 = 106</span>, so 2 756 ÷ 26 = <strong>106</strong>.']) +
      sim('g5-s1003', S.s1003, L, m) + tip('Estimate first: 442 ÷ 17 is about 400 ÷ 20 = 20, so the answer is a bit more than 20.')
      : hero('nest-eggs', "Jy hoef nie die 17-tafel te ken om deur 17 te deel nie. Maak 'n <strong>leidraadbord</strong> van maklike veelvoude, en neem dan groot groepe weg totdat minder as 17 oorbly.") +
      def("'n Leidraadbord vir 17", '10 × 17 = 170 · 20 × 17 = 340 (verdubbel) · 5 × 17 = 85 (helfte van 170) · 2 × 17 = 34 · 6 × 17 = 102') +
      ex('442 ÷ 17', ['Neem 20 × 17 weg: <span class="math">442 − 340 = 102</span>.', 'Neem 6 × 17 weg: <span class="math">102 − 102 = 0</span>.', '20 + 6 = <strong>26</strong>. Kontroleer: 26 × 17 = 260 + 182 = 442 ✓.']) +
      ex('As daar iets oorbly: 500 ÷ 23', ['Neem 20 × 23 weg: <span class=\"math\">500 − 460 = 40</span>.', 'Neem 1 × 23 weg: <span class=\"math\">40 − 23 = 17</span>. 17 is minder as 23, so hou op.', '500 ÷ 23 = <strong>21 res 17</strong>.']) +
      ex('Neem eers 100 groepe weg: 2 756 ÷ 26', ['100 × 26 = 2 600, en <span class=\"math\">2 756 − 2 600 = 156</span>.', '6 × 26 = 156, en <span class=\"math\">156 − 156 = 0</span>.', '<span class=\"math\">100 + 6 = 106</span>, so 2 756 ÷ 26 = <strong>106</strong>.']) +
      sim('g5-s1003', S.s1003, L, m) + tip("Skat eers: 442 ÷ 17 is omtrent 400 ÷ 20 = 20, so die antwoord is 'n bietjie meer as 20.");
  },
  qs: [
    { en: '322 ÷ 14 = ?', af: '322 ÷ 14 = ?', a: '23', lv: 'R', h: ['20 × 14 = 280. How much is left?', '20 × 14 = 280. Hoeveel bly oor?'], s: same('322 − 280 = 42; 42 = 3 × 14; 20 + 3 = 23') },
    { en: '10 × 23 = 230. What is 20 × 23?', af: '10 × 23 = 230. Wat is 20 × 23?', a: '460', lv: 'K', h: ['Double 230.', 'Verdubbel 230.'], s: same('2 × 230 = 460') },
    { en: '10 × 28 = 280. What is 5 × 28?', af: '10 × 28 = 280. Wat is 5 × 28?', a: '140', lv: 'K', h: ['5 is half of 10.', '5 is die helfte van 10.'], s: same('280 ÷ 2 = 140') },
    { en: '504 ÷ 24 = ?', af: '504 ÷ 24 = ?', a: '21', lv: 'R', h: ['20 × 24 = 480', '20 × 24 = 480'], s: same('504 − 480 = 24; 20 + 1 = 21') },
    { en: '875 ÷ 25 = ?', af: '875 ÷ 25 = ?', a: '35', lv: 'R', h: ['There are 4 groups of 25 in every 100.', 'Daar is 4 groepe van 25 in elke 100.'], s: same('800 ÷ 25 = 32; 75 ÷ 25 = 3; 32 + 3 = 35') },
    { en: 'What is the remainder when 739 is divided by 32?', af: 'Wat is die res as 739 deur 32 gedeel word?', a: '3', lv: 'C', h: ['20 × 32 = 640; how many more 32s fit?', '20 × 32 = 640; hoeveel meer 32\'s pas in?'], s: same('739 − 640 = 99; 99 − 96 = 3 (23 × 32 = 736)') },
    { en: '2 592 ÷ 18 = ?', af: '2 592 ÷ 18 = ?', a: '144', lv: 'C', h: ['100 × 18 = 1 800', '100 × 18 = 1 800'], s: same('2 592 − 1 800 = 792; 792 − 720 = 72; 72 = 4 × 18; 100 + 40 + 4 = 144') },
    { en: 'What is the best first step for 682 ÷ 31?', af: 'Wat is die beste eerste stap vir 682 ÷ 31?', o: [['Take away 20 × 31 = 620.', 'Take away 31 one at a time.', 'Take away 100 × 31.', 'Divide 682 by 3, then by 1.'], ['Neem 20 × 31 = 620 weg.', 'Neem 31 een op \'n slag weg.', 'Neem 100 × 31 weg.', 'Deel 682 deur 3, dan deur 1.']], a: 0, lv: 'C', h: ['Which big multiple of 31 fits into 682?', 'Watter groot veelvoud van 31 pas in 682?'], s: same('20 × 31 = 620 ≤ 682; 682 − 620 = 62 = 2 × 31 → 22') }
  ],
  wb: {
    en: [{ t: 'Divide. Use a clue board.', p: ['672 ÷ 16', '945 ÷ 21', '860 ÷ 27', '3 456 ÷ 32'], m: [2, 2, 2, 3] },
      { t: 'Write a clue board for 19.', p: ['10 × 19', '20 × 19', '5 × 19', '2 × 19'], m: [1, 1, 1, 1] }],
    af: [{ t: "Deel. Gebruik 'n leidraadbord.", p: ['672 ÷ 16', '945 ÷ 21', '860 ÷ 27', '3 456 ÷ 32'], m: [2, 2, 2, 3] },
      { t: "Skryf 'n leidraadbord vir 19.", p: ['10 × 19', '20 × 19', '5 × 19', '2 × 19'], m: [1, 1, 1, 1] }],
    ans: [['42', '40 × 16 = 640; 2 × 16 = 32', '40 × 16 = 640; 2 × 16 = 32'], ['45', '40 × 21 = 840; 5 × 21 = 105', '40 × 21 = 840; 5 × 21 = 105'], ['31 (23)', 'remainder 23: 31 × 27 = 837; 860 − 837 = 23', 'res 23: 31 × 27 = 837; 860 − 837 = 23'], ['108', '100 × 32 = 3 200; 8 × 32 = 256', '100 × 32 = 3 200; 8 × 32 = 256'],
      ['190', '', ''], ['380', '', ''], ['95', 'half of 190', 'helfte van 190'], ['38', '', '']]
  }
});

/* ───────────── 1004 Division problems ───────────── */
T.push({
  id: 1004, name: { en: 'Division problems', af: 'Deelprobleme' }, full: { en: 'Division problems: remainders, rates and checking', af: 'Deelprobleme: reste, koerse en kontroleer' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { remWord: 'r', ask: (q, d, r) => 'Work out ' + q + ' × ' + d + (r ? ' + ' + r : '') + ' and type it. Then say if the division is right.', badProd: (q, d, r) => 'Check your multiplication: ' + q + ' × ' + d + (r ? ' + ' + r : '') + '.', yes: 'Correct!', no: 'Not quite.', isRight: p => 'It gives ' + p + ', the number we started with, so the division is right.', isWrong: (p, N, Q, R) => 'It gives ' + p + ', not ' + N + ', so the division is wrong. The right answer is ' + Q + (R ? ' r ' + R : '') + '.', score: (a, b) => 'Score: ' + a + ' out of ' + b + '.' }
      : { remWord: 'res', ask: (q, d, r) => 'Werk ' + q + ' × ' + d + (r ? ' + ' + r : '') + ' uit en tik dit. Sê dan of die deling reg is.', badProd: (q, d, r) => 'Kyk weer na jou vermenigvuldiging: ' + q + ' × ' + d + (r ? ' + ' + r : '') + '.', yes: 'Reg!', no: 'Nie heeltemal nie.', isRight: p => 'Dit gee ' + p + ', die getal waarmee ons begin het, so die deling is reg.', isWrong: (p, N, Q, R) => 'Dit gee ' + p + ', nie ' + N + ' nie, so die deling is verkeerd. Die regte antwoord is ' + Q + (R ? ' res ' + R : '') + '.', score: (a, b) => 'Telling: ' + a + ' uit ' + b + '.' };
    const m = `<h4>🎮 ${en ? 'Check It' : 'Kontroleer Dit'}</h4><p class="how">${en ? 'Multiplying undoes dividing: quotient × divisor + remainder must give the number you started with.' : 'Vermenigvuldig maak deel ongedaan: kwosiënt × deler + res moet die getal gee waarmee jy begin het.'}</p><div class="g4-big" data-k="st"></div><div class="g4-row"><input class="g4-input" data-k="prod" inputmode="numeric" aria-label="${en ? 'your check' : 'jou kontrole'}" style="width:120px"></div><div class="g4-row"><button class="g4-btn" data-v="yes">✓ ${en ? 'It is right' : 'Dit is reg'}</button><button class="g4-btn ghost" data-v="no">✗ ${en ? 'It is wrong' : 'Dit is verkeerd'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><p data-k="score" style="text-align:center;font-weight:700"></p><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('car', 'In real problems you must decide what to do with a <strong>remainder</strong>, and you can always <strong>check</strong> a division by multiplying.') +
      def('What happens to the remainder?', '312 learners and buses of 45: 312 ÷ 45 = 6 r 42. The 42 learners still need a bus, so <strong>round up: 7 buses</strong>.<br>500 eggs in boxes of 12: 500 ÷ 12 = 41 r 8. Only <strong>41 boxes are full</strong>; 8 eggs are left over.') +
      ex('Rate and checking', ['A car travels 14 km on 1 litre of petrol. For 588 km it needs 588 ÷ 14 = <strong>42 litres</strong>.', 'Check 588 ÷ 14 = 42: 42 × 14 = 420 + 168 = 588 ✓.']) +
      sim('g5-s1004', S.s1004, L, m) + tip('Read the question again after you divide: does it ask for full groups, for groups needed, or for what is left over?')
      : hero('car', "In regte probleme moet jy besluit wat om met 'n <strong>res</strong> te doen, en jy kan altyd 'n deling <strong>kontroleer</strong> deur te vermenigvuldig.") +
      def('Wat gebeur met die res?', '312 leerders en busse van 45: 312 ÷ 45 = 6 res 42. Die 42 leerders het nog \'n bus nodig, so <strong>rond op: 7 busse</strong>.<br>500 eiers in houers van 12: 500 ÷ 12 = 41 res 8. Net <strong>41 houers is vol</strong>; 8 eiers bly oor.') +
      ex('Koers en kontroleer', ["'n Motor ry 14 km op 1 liter petrol. Vir 588 km het dit 588 ÷ 14 = <strong>42 liter</strong> nodig.", 'Kontroleer 588 ÷ 14 = 42: 42 × 14 = 420 + 168 = 588 ✓.']) +
      sim('g5-s1004', S.s1004, L, m) + tip('Lees die vraag weer nadat jy gedeel het: vra dit vir vol groepe, vir groepe wat nodig is, of vir wat oorbly?');
  },
  qs: [
    { en: 'A bus holds 52 people. 380 learners go on a trip. How many buses are needed?', af: "'n Bus hou 52 mense. 380 leerders gaan op 'n uitstappie. Hoeveel busse is nodig?", a: '8', lv: 'C', h: ['380 ÷ 52 has a remainder. Do those learners stay home?', '380 ÷ 52 het \'n res. Bly daardie leerders by die huis?'], s: same('380 ÷ 52 = 7 r 16 → 8') },
    { en: 'Bread rolls are packed in bags of 15. How many full bags can be packed with 400 rolls?', af: 'Broodrolletjies word in sakke van 15 verpak. Hoeveel vol sakke kan met 400 rolletjies verpak word?', a: '26', lv: 'C', h: ['Only full bags count.', 'Net vol sakke tel.'], s: same('400 ÷ 15 = 26 r 10 → 26') },
    { en: 'How do you check that 468 ÷ 13 = 36?', af: 'Hoe kontroleer jy dat 468 ÷ 13 = 36?', o: [['36 × 13', '468 × 13', '468 − 36', '13 ÷ 36'], ['36 × 13', '468 × 13', '468 − 36', '13 ÷ 36']], a: 0, lv: 'K', h: ['Multiplying undoes dividing.', 'Vermenigvuldig maak deel ongedaan.'], s: same('36 × 13 = 468 ✓') },
    { en: '1 248 ÷ 24 = ?', af: '1 248 ÷ 24 = ?', a: '52', lv: 'R', h: ['50 × 24 = 1 200', '50 × 24 = 1 200'], s: same('1 248 − 1 200 = 48 = 2 × 24; 50 + 2 = 52') },
    { en: 'A car travels 16 km on 1 litre of petrol. How many litres does it need for 592 km?', af: "'n Motor ry 16 km op 1 liter petrol. Hoeveel liter het dit vir 592 km nodig?", a: '37', lv: 'R', h: ['How many 16s in 592?', "Hoeveel 16's is in 592?"], s: same('30 × 16 = 480; 592 − 480 = 112 = 7 × 16; 30 + 7 = 37') },
    { en: 'R936 is shared equally among 18 learners. How many rand does each learner get?', af: 'R936 word gelykop tussen 18 leerders gedeel. Hoeveel rand kry elke leerder?', a: '52', lv: 'R', h: ['50 × 18 = 900', '50 × 18 = 900'], s: same('936 − 900 = 36 = 2 × 18; 52') },
    { en: '3 125 ÷ 25 = ?', af: '3 125 ÷ 25 = ?', a: '125', lv: 'R', h: ['100 × 25 = 2 500', '100 × 25 = 2 500'], s: same('3 125 − 2 500 = 625 = 25 × 25; 100 + 25 = 125') },
    { en: 'A farmer packs 1 000 oranges into bags of 24. He sells each full bag for R30. How much money does he get for the full bags?', af: "'n Boer pak 1 000 lemoene in sakke van 24. Hy verkoop elke vol sak vir R30. Hoeveel geld kry hy vir die vol sakke?", a: '1 230', lv: 'P', h: ['First find the number of full bags.', 'Kry eers die getal vol sakke.'], s: same('1 000 ÷ 24 = 41 r 16; 41 × R30 = R1 230') }
  ],
  wb: {
    en: [{ t: 'Solve. Say what you did with the remainder.', p: ['400 learners go on a trip in buses with 48 seats. How many buses are needed?', '1 000 sweets are packed in packets of 32. How many full packets are there?', 'How many sweets are left over?'], m: [2, 2, 1] },
      { t: 'Check by multiplying: is 856 ÷ 37 = 23 remainder 5 right? Write ✓ or ✗.', p: [''], m: [2] },
      { t: 'A truck drives 85 km every hour. How many hours does it take to drive 2 040 km?', p: [''], m: [2] }],
    af: [{ t: 'Los op. Sê wat jy met die res gedoen het.', p: ['400 leerders gaan op \'n uitstappie in busse met 48 sitplekke. Hoeveel busse is nodig?', '1 000 lekkers word in pakkies van 32 verpak. Hoeveel vol pakkies is daar?', 'Hoeveel lekkers bly oor?'], m: [2, 2, 1] },
      { t: 'Kontroleer deur te vermenigvuldig: is 856 ÷ 37 = 23 res 5 reg? Skryf ✓ of ✗.', p: [''], m: [2] },
      { t: "'n Vragmotor ry elke uur 85 km. Hoeveel uur neem dit om 2 040 km te ry?", p: [''], m: [2] }],
    ans: [['9', '400 ÷ 48 = 8 r 16: round up', '400 ÷ 48 = 8 res 16: rond op'], ['31', '1 000 ÷ 32 = 31 r 8', '1 000 ÷ 32 = 31 res 8'], ['8', '', ''],
      ['✓', '23 × 37 = 851; 851 + 5 = 856', '23 × 37 = 851; 851 + 5 = 856'],
      ['24', '2 040 ÷ 85; 24 × 85 = 2 040', '2 040 ÷ 85; 24 × 85 = 2 040']]
  }
});

writeChapter(10, { en: 'Long Multiplication and Division', af: 'Lang Vermenigvuldiging en Deling' }, T, process.argv[2] || OUT_DEFAULT);
