// Grade 5 Math Magician, Chapter 4: Number sentences (one bilingual source).
// Run: node scripts/math-gr5/gen_ch4.js   (writes math-magician/gr5/ch4.js, ch4.af.js, ch4.help.js)
// CAPS 2011 Gr 5, 2.1 Number sentences (Terms 1 and 4): write number sentences for problem situations; solve by
// inspection and by trial and improvement; check by substitution; equivalence; properties of operations
// (the Term 4 multiple-choice examples, e.g. "(26 × 39) + (26 × 1) = 26 × 40", are used as practice questions).
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch4.js');
const T = [];
const same = s => [[s], [s]];

/* ───────────── 401 Writing number sentences ───────────── */
T.push({
  id: 401, name: { en: 'Write a number sentence', af: 'Skryf \'n getallesin' }, full: { en: 'Writing number sentences for problems', af: 'Getallesinne vir probleme skryf' },
  body: lang => {
    const en = lang === 'en';
    const items = en ? [
      { t: 'Thabo has {a} marbles. He wins {b} more. How many marbles does he have now?', ok: '{a} + {b} = □', no1: '{a} − {b} = □', no2: '{a} × {b} = □', why: '"Wins more" makes the number bigger, so add.', a: [120, 480], b: [25, 95] },
      { t: 'A tank holds {a} litres of water. {b} litres are used. How much water is left?', ok: '{a} − {b} = □', no1: '{a} + {b} = □', no2: '{b} − {a} = □', why: 'Water is used up, so take the used part away from the full tank.', a: [500, 900], b: [120, 450] },
      { t: 'There are {a} classes with {b} learners in each class. How many learners are there altogether?', ok: '{a} × {b} = □', no1: '{a} + {b} = □', no2: '{b} ÷ {a} = □', why: 'Equal groups: multiply the number of groups by the number in each group.', a: [3, 9], b: [24, 38] },
      { t: '{a} sweets are shared equally among {b} children. How many sweets does each child get?', ok: '{a} ÷ {b} = □', no1: '{b} ÷ {a} = □', no2: '{a} × {b} = □', why: 'Sharing equally: divide the total by the number of children.', a: [120, 240], b: [3, 6], div: true },
      { t: 'Lerato had some money. She spent R{b} and now has R{a} left. How much money did she have at first?', ok: '□ − {b} = {a}', no1: '{a} − {b} = □', no2: '□ + {a} = {b}', why: 'The unknown is the money at the start: start − spent = left.', a: [40, 99], b: [15, 60] }]
      : [
      { t: 'Thabo het {a} albasters. Hy wen nog {b}. Hoeveel albasters het hy nou?', ok: '{a} + {b} = □', no1: '{a} − {b} = □', no2: '{a} × {b} = □', why: '"Wen nog" maak die getal groter, so tel op.', a: [120, 480], b: [25, 95] },
      { t: '\'n Tenk hou {a} liter water. {b} liter word gebruik. Hoeveel water is oor?', ok: '{a} − {b} = □', no1: '{a} + {b} = □', no2: '{b} − {a} = □', why: 'Water word opgebruik, so trek die gebruikte deel van die vol tenk af.', a: [500, 900], b: [120, 450] },
      { t: 'Daar is {a} klasse met {b} leerders in elke klas. Hoeveel leerders is daar altesaam?', ok: '{a} × {b} = □', no1: '{a} + {b} = □', no2: '{b} ÷ {a} = □', why: 'Gelyke groepe: vermenigvuldig die getal groepe met die getal in elke groep.', a: [3, 9], b: [24, 38] },
      { t: '{a} lekkers word gelykop tussen {b} kinders verdeel. Hoeveel lekkers kry elke kind?', ok: '{a} ÷ {b} = □', no1: '{b} ÷ {a} = □', no2: '{a} × {b} = □', why: 'Gelykop deel: deel die totaal deur die getal kinders.', a: [120, 240], b: [3, 6], div: true },
      { t: 'Lerato het \'n bietjie geld gehad. Sy het R{b} spandeer en het nou R{a} oor. Hoeveel geld het sy aan die begin gehad?', ok: '□ − {b} = {a}', no1: '{a} − {b} = □', no2: '□ + {a} = {b}', why: 'Die onbekende is die geld aan die begin: begin − spandeer = oor.', a: [40, 99], b: [15, 60] }];
    const L = en ? { items, ask: 'Read the story. Tap the number sentence that matches it.', good: (s, why) => 'Yes! <b>' + s + '</b>. ' + why, bad: why => 'Not this one. ' + why }
      : { items, ask: 'Lees die storie. Tik die getallesin wat daarby pas.', good: (s, why) => 'Ja! <b>' + s + '</b>. ' + why, bad: why => 'Nie hierdie een nie. ' + why };
    const m = `<h4>🎮 ${en ? 'Story to Sentence' : 'Storie na Sin'}</h4><p class="how">${en ? 'The box □ stands for the number you do not know yet.' : 'Die blokkie □ staan vir die getal wat jy nog nie ken nie.'}</p><p data-k="story" style="font-size:20px;line-height:1.5;margin:6px 0"></p><div class="g4-row" data-k="opts"></div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('child', 'A <strong>number sentence</strong> tells a story with numbers and signs. A box <strong>□</strong> stands for the number we are looking for.') +
      ex('From story to number sentence', ['Sipho has 245 stickers. He gets some more and now has 400. → <span class="math">245 + □ = 400</span>', '4 boxes each hold 36 eggs. How many eggs? → <span class="math">4 × 36 = □</span>', 'R480 is shared equally among 6 friends. → <span class="math">480 ÷ 6 = □</span>']) +
      def('Words that help', '"more", "altogether", "total" → +. "left", "spent", "difference" → −. "each", "groups of", "times" → ×. "share equally", "how many groups" → ÷. But always think about the story, not only the words.') +
      sim('g5-s401', S.s401, L, m) + tip('A story can need two steps: "52 passengers; 17 get off and 9 get on" → <span class="math">52 − 17 + 9 = □</span>.')
      : hero('child', '\'n <strong>Getallesin</strong> vertel \'n storie met getalle en tekens. \'n Blokkie <strong>□</strong> staan vir die getal waarna ons soek.') +
      ex('Van storie na getallesin', ['Sipho het 245 plakkers. Hy kry nog en het nou 400. → <span class="math">245 + □ = 400</span>', '4 houers hou elk 36 eiers. Hoeveel eiers? → <span class="math">4 × 36 = □</span>', 'R480 word gelykop tussen 6 maats verdeel. → <span class="math">480 ÷ 6 = □</span>']) +
      def('Woorde wat help', '"meer", "altesaam", "totaal" → +. "oor", "spandeer", "verskil" → −. "elk", "groepe van", "keer" → ×. "gelykop deel", "hoeveel groepe" → ÷. Maar dink altyd aan die storie, nie net aan die woorde nie.') +
      sim('g5-s401', S.s401, L, m) + tip('\'n Storie kan twee stappe nodig hê: "52 passasiers; 17 klim af en 9 klim op" → <span class="math">52 − 17 + 9 = □</span>.');
  },
  qs: [
    { en: 'Naledi has 385 beads. She gets some more and now has 620. Which number sentence fits?', af: 'Naledi het 385 krale. Sy kry nog en het nou 620. Watter getallesin pas?', o: [['385 + □ = 620', '385 − □ = 620', '620 + 385 = □', '385 × □ = 620'], ['385 + □ = 620', '385 − □ = 620', '620 + 385 = □', '385 × □ = 620']], a: 0, lv: 'R', h: ['She starts with 385 and something is added.', 'Sy begin met 385 en iets word bygetel.'], s: same('385 + □ = 620 → □ = 235') },
    { en: '7 trays each hold 24 seedlings. Which number sentence gives the total number of seedlings?', af: '7 laaie hou elk 24 saailinge. Watter getallesin gee die totale getal saailinge?', o: [['7 + 24 = □', '7 × 24 = □', '24 ÷ 7 = □', '24 − 7 = □'], ['7 + 24 = □', '7 × 24 = □', '24 ÷ 7 = □', '24 − 7 = □']], a: 1, lv: 'K', h: ['Equal groups: multiply.', 'Gelyke groepe: vermenigvuldig.'], s: same('7 × 24 = 168') },
    { en: 'R350 is shared equally among 5 friends. Which number sentence fits?', af: 'R350 word gelykop tussen 5 maats verdeel. Watter getallesin pas?', o: [['350 × 5 = □', '5 ÷ 350 = □', '350 ÷ 5 = □', '350 − 5 = □'], ['350 × 5 = □', '5 ÷ 350 = □', '350 ÷ 5 = □', '350 − 5 = □']], a: 2, lv: 'K', h: ['Sharing equally means divide the total.', 'Gelykop deel beteken: deel die totaal.'], s: same('350 ÷ 5 = 70 → R70') },
    { en: 'A bus has 52 passengers. At a stop, 17 get off and 9 get on: 52 − 17 + 9 = □. How many passengers are on the bus now?', af: '\'n Bus het 52 passasiers. By \'n halte klim 17 af en 9 klim op: 52 − 17 + 9 = □. Hoeveel passasiers is nou op die bus?', a: '44', lv: 'R', h: ['Work from left to right.', 'Werk van links na regs.'], s: same('52 − 17 = 35; 35 + 9 = 44') },
    { en: 'Which story fits 150 − □ = 85?', af: 'Watter storie pas by 150 − □ = 85?', o: [['A rope was 150 cm long. A piece was cut off and 85 cm is left.', 'One rope is 150 cm and another is 85 cm. How long are they together?', '150 ropes are tied into bundles of 85.'], ['\'n Tou was 150 cm lank. \'n Stuk is afgesny en 85 cm is oor.', 'Een tou is 150 cm en \'n ander is 85 cm. Hoe lank is hulle saam?', '150 toue word in bondels van 85 vasgebind.']], a: 0, lv: 'C', h: ['Something unknown is taken away from 150 and 85 is left.', 'Iets onbekends word van 150 afgetrek en 85 bly oor.'], s: [['The cut-off piece is the box: 150 − □ = 85, so □ = 65 cm.'], ['Die afgesnyde stuk is die blokkie: 150 − □ = 85, dus □ = 65 cm.']] },
    { en: 'Mpho thinks of a number and multiplies it by 6. The answer is 84. What is the number?', af: 'Mpho dink aan \'n getal en vermenigvuldig dit met 6. Die antwoord is 84. Wat is die getal?', a: '14', lv: 'C', h: ['□ × 6 = 84', '□ × 6 = 84'], s: same('□ × 6 = 84 → □ = 84 ÷ 6 = 14') },
    { en: 'A shop sells 3 loaves of bread for R45. Write a number sentence on paper. Then type only the price of one loaf.', af: '\'n Winkel verkoop 3 brode vir R45. Skryf \'n getallesin op papier. Tik dan net die prys van een brood.', a: 'R15', lv: 'R', h: ['3 × □ = 45', '3 × □ = 45'], s: same('3 × □ = 45 → □ = 45 ÷ 3 = R15') },
    { en: 'Ayesha has R250. She buys 3 books at R65 each. How much money does she have left?', af: 'Ayesha het R250. Sy koop 3 boeke teen R65 elk. Hoeveel geld het sy oor?', a: 'R55', lv: 'P', h: ['250 − 3 × 65 = □. Multiply first.', '250 − 3 × 65 = □. Vermenigvuldig eers.'], s: same('3 × 65 = 195; 250 − 195 = R55') }
  ],
  wb: {
    en: [{ t: 'Write a number sentence with □ for each story. Do not solve it.', p: ['A farmer had 1 250 sheep. He sold some and has 875 left.', '8 tables have 6 chairs each. How many chairs?', 'A ribbon of 96 cm is cut into 4 equal pieces. How long is each piece?'], m: [1, 1, 1] },
      { t: 'Write a short story for each number sentence. Then solve it.', p: ['35 × 4 = □', '500 − 175 = □'], m: [2, 2] },
      { t: 'Write one number sentence and solve it: a hall has 24 rows of 30 chairs. 85 chairs are empty. How many people are sitting?', p: [''], m: [3] }],
    af: [{ t: 'Skryf \'n getallesin met □ vir elke storie. Moenie dit oplos nie.', p: ['\'n Boer het 1 250 skape gehad. Hy het \'n paar verkoop en het 875 oor.', '8 tafels het elk 6 stoele. Hoeveel stoele?', '\'n Lint van 96 cm word in 4 gelyke stukke gesny. Hoe lank is elke stuk?'], m: [1, 1, 1] },
      { t: 'Skryf \'n kort storie vir elke getallesin. Los dit dan op.', p: ['35 × 4 = □', '500 − 175 = □'], m: [2, 2] },
      { t: 'Skryf een getallesin en los dit op: \'n saal het 24 rye van 30 stoele. 85 stoele is leeg. Hoeveel mense sit?', p: [''], m: [3] }],
    ans: [['1 250 − □ = 875', 'also accept 875 + □ = 1 250', 'aanvaar ook 875 + □ = 1 250'], ['8 × 6 = □', '', ''], ['96 ÷ 4 = □', '', ''],
      ['35 × 4 = 140', 'any story with 4 equal groups of 35 (or 35 groups of 4)', 'enige storie met 4 gelyke groepe van 35 (of 35 groepe van 4)'], ['500 − 175 = 325', 'any take-away or difference story', 'enige wegneem- of verskilstorie'],
      ['24 × 30 − 85 = 635', '720 chairs, 85 empty', '720 stoele, 85 leeg']]
  }
});

/* ───────────── 402 Solving: inspection, trial and improvement, substitution ───────────── */
T.push({
  id: 402, name: { en: 'Find the missing number', af: 'Vind die ontbrekende getal' }, full: { en: 'Solving number sentences and checking by substitution', af: 'Getallesinne oplos en deur vervanging kontroleer' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { left: 'Left', right: 'Right', big: 'too big', small: 'too small', ask: 'Guess the number in the box and tap Try. The bars compare both sides.',
      tooBig: 'The left side is too big. Try a smaller number.', tooSmall: 'The left side is too small. Try a bigger number.', good: (g, n) => 'Both sides are equal: □ = <b>' + g + '</b>. You needed ' + n + (n === 1 ? ' try.' : ' tries.') }
      : { left: 'Links', right: 'Regs', big: 'te groot', small: 'te klein', ask: 'Raai die getal in die blokkie en tik op Probeer. Die stawe vergelyk albei kante.',
      tooBig: 'Die linkerkant is te groot. Probeer \'n kleiner getal.', tooSmall: 'Die linkerkant is te klein. Probeer \'n groter getal.', good: (g, n) => 'Albei kante is gelyk: □ = <b>' + g + '</b>. Jy het ' + n + (n === 1 ? ' poging' : ' pogings') + ' nodig gehad.' };
    const m = `<h4>🎮 ${en ? 'Guess, Check, Improve' : 'Raai, Toets, Verbeter'}</h4><p class="how">${en ? 'Substitute your guess for □, work out the left side, and use the result to make a better guess.' : 'Vervang □ met jou raaiskoot, werk die linkerkant uit en gebruik die resultaat om beter te raai.'}</p><div class="g4-big" data-k="sent" style="font-size:26px"></div><div class="g4-row"><span style="font-size:20px">□ =</span><input class="g4-input" data-k="box" inputmode="numeric" aria-label="${en ? 'box' : 'blokkie'}"><button class="g4-btn" data-k="try">${en ? 'Try' : 'Probeer'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 104" role="img" aria-label="${en ? 'both sides compared' : 'albei kante vergelyk'}"></svg></div><ul class="g4-steps" data-k="log"></ul><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('scales', 'To solve a number sentence, find the number that makes <strong>both sides equal</strong>. Sometimes you can see it at once; sometimes you guess and improve.') +
      ex('By inspection (just look)', ['<span class="math">63 − 63 = □</span> → □ = 0', '<span class="math">7 654 − □ = 7 654</span> → □ = 0: taking away 0 changes nothing.', '<span class="math">□ × 1 = 345</span> → □ = 345: multiplying by 1 changes nothing.']) +
      ex('By trial and improvement: 7 × □ + 15 = 113', ['Try 10: <span class="math">7 × 10 + 15 = 85</span>. Too small.', 'Try 15: <span class="math">7 × 15 + 15 = 120</span>. Too big.', 'Try 14: <span class="math">7 × 14 + 15 = 98 + 15 = 113</span> ✓']) +
      def('Check by substitution', '<strong>Substitute</strong> means put your answer in place of the box and calculate. If both sides are equal, your answer is right.') +
      ex('Undo the steps, the last step first', ['I think of a number. I multiply it by 3 and then add 10. The answer is 52. So <span class=\"math\">3 × □ + 10 = 52</span>.', 'The last step was + 10, so undo it first: <span class=\"math\">52 − 10 = 42</span>.', 'Then undo × 3: <span class=\"math\">42 ÷ 3 = 14</span>. My number is <strong>14</strong>.', 'Check: <span class=\"math\">3 × 14 + 10 = 42 + 10 = 52</span> ✓']) +
      sim('g5-s402', S.s402, L, m) + tip('Use your last try: if 10 gave 85 and you need 113, you are 28 short. Each extra 1 in the box adds 7, and 28 ÷ 7 = 4, so try 14.')
      : hero('scales', 'Om \'n getallesin op te los, vind die getal wat <strong>albei kante gelyk</strong> maak. Soms sien jy dit dadelik; soms raai jy en verbeter.') +
      ex('Deur inspeksie (kyk net)', ['<span class="math">63 − 63 = □</span> → □ = 0', '<span class="math">7 654 − □ = 7 654</span> → □ = 0: as jy 0 aftrek, verander niks.', '<span class="math">□ × 1 = 345</span> → □ = 345: as jy met 1 vermenigvuldig, verander niks.']) +
      ex('Deur probeer en verbeter: 7 × □ + 15 = 113', ['Probeer 10: <span class="math">7 × 10 + 15 = 85</span>. Te klein.', 'Probeer 15: <span class="math">7 × 15 + 15 = 120</span>. Te groot.', 'Probeer 14: <span class="math">7 × 14 + 15 = 98 + 15 = 113</span> ✓']) +
      def('Kontroleer deur vervanging', '<strong>Vervang</strong> beteken: sit jou antwoord in die plek van die blokkie en bereken. As albei kante gelyk is, is jou antwoord reg.') +
      ex('Maak die stappe ongedaan, die laaste stap eerste', ["Ek dink aan 'n getal. Ek vermenigvuldig dit met 3 en tel dan 10 by. Die antwoord is 52. So <span class=\"math\">3 × □ + 10 = 52</span>.", 'Die laaste stap was + 10, so maak dit eerste ongedaan: <span class=\"math\">52 − 10 = 42</span>.', 'Maak dan × 3 ongedaan: <span class=\"math\">42 ÷ 3 = 14</span>. My getal is <strong>14</strong>.', 'Toets: <span class=\"math\">3 × 14 + 10 = 42 + 10 = 52</span> ✓']) +
      sim('g5-s402', S.s402, L, m) + tip('Gebruik jou laaste poging: as 10 vir jou 85 gegee het en jy het 113 nodig, is jy 28 kort. Elke ekstra 1 in die blokkie tel 7 by, en 28 ÷ 7 = 4, so probeer 14.');
  },
  qs: [
    { en: '□ − 48 = 0. What is □?', af: '□ − 48 = 0. Wat is □?', a: '48', lv: 'K', h: ['A number minus itself is 0.', '\'n Getal minus homself is 0.'], s: same('48 − 48 = 0') },
    { en: '5 093 − □ = 5 093. What is □?', af: '5 093 − □ = 5 093. Wat is □?', a: '0', lv: 'K', h: ['Nothing changed.', 'Niks het verander nie.'], s: same('5 093 − 0 = 5 093') },
    { en: '□ + 368 = 1 000. What is □?', af: '□ + 368 = 1 000. Wat is □?', a: '632', lv: 'R', h: ['1 000 − 368', '1 000 − 368'], s: same('1 000 − 368 = 632') },
    { en: '8 × □ = 96. What is □?', af: '8 × □ = 96. Wat is □?', a: '12', lv: 'R', h: ['96 ÷ 8', '96 ÷ 8'], s: same('96 ÷ 8 = 12') },
    { en: '8 × □ + 12 = 116. What is □?', af: '8 × □ + 12 = 116. Wat is □?', a: '13', lv: 'C', h: ['Try 10, then improve.', 'Probeer 10 en verbeter dan.'], s: same('8 × 10 + 12 = 92; 8 × 15 + 12 = 132; 8 × 13 + 12 = 116 ✓') },
    { en: '□ ÷ 6 = 45. What is □?', af: '□ ÷ 6 = 45. Wat is □?', a: '270', lv: 'R', h: ['Undo the division: multiply.', 'Maak die deling ongedaan: vermenigvuldig.'], s: same('45 × 6 = 270') },
    { en: 'Lindiwe tries □ = 20 in 9 × □ − 30 = 186 and gets 150. What should she try next?', af: 'Lindiwe probeer □ = 20 in 9 × □ − 30 = 186 en kry 150. Wat moet sy volgende probeer?', o: [['a bigger number', 'a smaller number', 'nothing: 20 is right'], ['\'n groter getal', '\'n kleiner getal', 'niks: 20 is reg']], a: 0, lv: 'C', h: ['Is 150 more or less than 186?', 'Is 150 meer of minder as 186?'], s: [['150 is too small, so try bigger. □ = 24: 9 × 24 − 30 = 216 − 30 = 186 ✓'], ['150 is te klein, so probeer groter. □ = 24: 9 × 24 − 30 = 216 − 30 = 186 ✓']] },
    { en: 'I think of a number. I double it and add 25. The answer is 145. What is my number?', af: 'Ek dink aan \'n getal. Ek verdubbel dit en tel 25 by. Die antwoord is 145. Wat is my getal?', a: '60', lv: 'P', h: ['2 × □ + 25 = 145', '2 × □ + 25 = 145'], s: same('145 − 25 = 120; 120 ÷ 2 = 60; 2 × 60 + 25 = 145 ✓') }
  ],
  wb: {
    en: [{ t: 'Solve by inspection.', p: ['453 + □ = 453', '□ × 1 = 2 806', '48 ÷ □ = 1'], m: [1, 1, 1] },
      { t: 'Solve by trial and improvement. Show your tries.', p: ['6 × □ + 18 = 120', '□ × □ = 144'], m: [3, 2] },
      { t: 'Check by substitution: is □ = 25 the solution of 4 × □ − 12 = 88?', p: [''], m: [2] }],
    af: [{ t: 'Los op deur inspeksie.', p: ['453 + □ = 453', '□ × 1 = 2 806', '48 ÷ □ = 1'], m: [1, 1, 1] },
      { t: 'Los op deur probeer en verbeter. Wys jou pogings.', p: ['6 × □ + 18 = 120', '□ × □ = 144'], m: [3, 2] },
      { t: 'Kontroleer deur vervanging: is □ = 25 die oplossing van 4 × □ − 12 = 88?', p: [''], m: [2] }],
    ans: [['0', 'adding 0 changes nothing', 'om 0 by te tel, verander niks'], ['2 806', 'multiplying by 1 changes nothing', 'om met 1 te vermenigvuldig, verander niks'], ['48', 'a number divided by itself is 1', '\'n getal gedeel deur homself is 1'],
      ['17', '6 × 17 + 18 = 102 + 18 = 120', '6 × 17 + 18 = 102 + 18 = 120'], ['12', '12 × 12 = 144', '12 × 12 = 144'],
      ['4 × 25 − 12 = 88', 'yes: 100 − 12 = 88', 'ja: 100 − 12 = 88']]
  }
});

/* ───────────── 403 Equivalence ───────────── */
T.push({
  id: 403, name: { en: 'Equal on both sides', af: 'Gelyk aan albei kante' }, full: { en: 'Equivalent number sentences', af: 'Gelykwaardige getallesinne' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'Type the number for □. Watch the seesaw: it is level when both sides are equal.', good: v => 'Level! Both sides are worth <b>' + v + '</b>.', bad: (r, l, big) => 'Your right side is ' + r + ', but the left side is ' + l + '. Try a ' + (big ? 'smaller' : 'bigger') + ' number.' }
      : { ask: 'Tik die getal vir □. Kyk na die wipplank: dit is gelyk as albei kante ewe veel werd is.', good: v => 'Gelyk! Albei kante is <b>' + v + '</b> werd.', bad: (r, l, big) => 'Jou regterkant is ' + r + ', maar die linkerkant is ' + l + '. Probeer \'n ' + (big ? 'kleiner' : 'groter') + ' getal.' };
    const m = `<h4>🎮 ${en ? 'Keep It Level' : 'Hou Dit Gelyk'}</h4><p class="how">${en ? 'The = sign is the middle of a seesaw. Make the right side weigh the same as the left side.' : 'Die =-teken is die middel van \'n wipplank. Maak die regterkant ewe swaar as die linkerkant.'}</p><div class="g4-big" data-k="sent" style="font-size:26px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 70 400 125" role="img" aria-label="${en ? 'seesaw' : 'wipplank'}"></svg></div><div class="g4-row"><span style="font-size:20px">□ =</span><input class="g4-input" data-k="box" inputmode="numeric" aria-label="${en ? 'box' : 'blokkie'}"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('scales', 'The <strong>=</strong> sign does not mean "the answer comes next". It means the two sides are <strong>worth the same</strong>, like a balance that is level.') +
      ex('Make both sides equal', ['<span class="math">25 + 17 = □ + 20</span>: the left side is 42, so □ + 20 must also be 42 → □ = <strong>22</strong> (not 42!)', '<span class="math">9 + 8 = 10 + 7</span> is true: both sides are 17.', '<span class="math">36 × 5 = 18 × □</span>: 18 is half of 36, so the box must be double 5 → □ = <strong>10</strong>.']) +
      def('A common mistake', '<span class="math">46 + 28 = 74 + 10 = 84</span> is wrong, because 46 + 28 is not equal to 74 + 10. Write each step as its own sentence: <span class="math">46 + 28 = 74</span> and <span class="math">74 + 10 = 84</span>.') +
      ex('When the box is in a − or a ÷', ['<span class=\"math\">320 − 98 = □ − 100</span>: the left side is 222. Which number minus 100 is 222? Add the 100 back: <span class=\"math\">222 + 100 = 322</span>, so □ = <strong>322</strong>.', '<span class=\"math\">60 ÷ 5 = □ ÷ 3</span>: the left side is 12. Which number divided by 3 is 12? Multiply back: <span class=\"math\">12 × 3 = 36</span>, so □ = <strong>36</strong>.']) +
      sim('g5-s403', S.s403, L, m) + tip('Look for a shortcut before you calculate: in 125 + 250 = 250 + □ the numbers just swapped places, so □ = 125.')
      : hero('scales', 'Die <strong>=</strong>-teken beteken nie "die antwoord kom volgende" nie. Dit beteken die twee kante is <strong>ewe veel werd</strong>, soos \'n weegskaal wat gelyk is.') +
      ex('Maak albei kante gelyk', ['<span class="math">25 + 17 = □ + 20</span>: die linkerkant is 42, so □ + 20 moet ook 42 wees → □ = <strong>22</strong> (nie 42 nie!)', '<span class="math">9 + 8 = 10 + 7</span> is waar: albei kante is 17.', '<span class="math">36 × 5 = 18 × □</span>: 18 is die helfte van 36, so die blokkie moet die dubbel van 5 wees → □ = <strong>10</strong>.']) +
      def('\'n Algemene fout', '<span class="math">46 + 28 = 74 + 10 = 84</span> is verkeerd, want 46 + 28 is nie gelyk aan 74 + 10 nie. Skryf elke stap as sy eie sin: <span class="math">46 + 28 = 74</span> en <span class="math">74 + 10 = 84</span>.') +
      ex("As die blokkie in 'n − of 'n ÷ is", ['<span class=\"math\">320 − 98 = □ − 100</span>: die linkerkant is 222. Watter getal minus 100 is 222? Tel die 100 terug by: <span class=\"math\">222 + 100 = 322</span>, so □ = <strong>322</strong>.', '<span class=\"math\">60 ÷ 5 = □ ÷ 3</span>: die linkerkant is 12. Watter getal gedeel deur 3 is 12? Vermenigvuldig terug: <span class=\"math\">12 × 3 = 36</span>, so □ = <strong>36</strong>.']) +
      sim('g5-s403', S.s403, L, m) + tip('Soek \'n kortpad voordat jy bereken: in 125 + 250 = 250 + □ het die getalle net plekke omgeruil, so □ = 125.');
  },
  qs: [
    { en: '36 + 27 = □ + 30. What is □?', af: '36 + 27 = □ + 30. Wat is □?', a: '33', lv: 'R', h: ['The left side is 63.', 'Die linkerkant is 63.'], s: same('36 + 27 = 63; 63 − 30 = 33') },
    { en: 'Which number sentence is true?', af: 'Watter getallesin is waar?', o: [['7 + 6 = 8 + 5', '7 + 6 = 8 + 6', '7 + 6 = 13 + 1', '7 + 6 = 6 − 7'], ['7 + 6 = 8 + 5', '7 + 6 = 8 + 6', '7 + 6 = 13 + 1', '7 + 6 = 6 − 7']], a: 0, lv: 'K', h: ['Work out both sides of each one.', 'Werk albei kante van elkeen uit.'], s: same('7 + 6 = 13; 8 + 5 = 13') },
    { en: '450 − 99 = □ − 100. What is □?', af: '450 − 99 = □ − 100. Wat is □?', a: '451', lv: 'C', h: ['You take away 1 more on the right, so start with 1 more.', 'Jy trek regs 1 meer af, so begin met 1 meer.'], s: same('450 − 99 = 351; 451 − 100 = 351') },
    { en: '44 × 4 = 22 × □. What is □?', af: '44 × 4 = 22 × □. Wat is □?', a: '8', lv: 'R', h: ['22 is half of 44.', '22 is die helfte van 44.'], s: same('44 × 4 = 176; 22 × 8 = 176') },
    { en: 'Thandi writes 35 + 27 = 62 + 20 = 82. What is wrong?', af: 'Thandi skryf 35 + 27 = 62 + 20 = 82. Wat is verkeerd?', o: [['35 + 27 is not equal to 62 + 20.', '35 + 27 is not 62.', 'Nothing is wrong.'], ['35 + 27 is nie gelyk aan 62 + 20 nie.', '35 + 27 is nie 62 nie.', 'Niks is verkeerd nie.']], a: 0, lv: 'C', h: ['Every = must join two things that are worth the same.', 'Elke = moet twee dinge verbind wat ewe veel werd is.'], s: [['35 + 27 = 62, but 62 + 20 = 82, so the first = is false. Write two sentences.'], ['35 + 27 = 62, maar 62 + 20 = 82, so die eerste = is vals. Skryf twee sinne.']] },
    { en: '340 + 175 = 175 + □. What is □?', af: '340 + 175 = 175 + □. Wat is □?', a: '340', lv: 'K', h: ['The numbers swapped places.', 'Die getalle het plekke omgeruil.'], s: same('340 + 175 = 175 + 340') },
    { en: '6 × 14 = 3 × □. What is □?', af: '6 × 14 = 3 × □. Wat is □?', a: '28', lv: 'R', h: ['3 is half of 6, so □ is double 14.', '3 is die helfte van 6, so □ is die dubbel van 14.'], s: same('6 × 14 = 84; 3 × 28 = 84') },
    { en: 'Zola and Mia have the same amount of money. Zola has three R20 notes and two R5 coins. Mia has only R10 notes. How many R10 notes does Mia have?', af: 'Zola en Mia het ewe veel geld. Zola het drie R20-note en twee R5-munte. Mia het net R10-note. Hoeveel R10-note het Mia?', a: '7', lv: 'P', h: ['3 × 20 + 2 × 5 = □ × 10', '3 × 20 + 2 × 5 = □ × 10'], s: same('3 × 20 + 2 × 5 = 70; 70 = 7 × 10') }
  ],
  wb: {
    en: [{ t: 'Find □ to make each number sentence true.', p: ['148 + 36 = □ + 40', '500 − 199 = □ − 200', '24 × 5 = 12 × □', '72 ÷ 8 = □ ÷ 4'], m: [1, 1, 1, 1] },
      { t: 'Write ✓ if the number sentence is true and ✗ if it is false.', p: ['15 + 26 = 26 + 15', '40 − 15 = 15 − 40', '7 × 8 = 8 × 7'], m: [1, 1, 1] }],
    af: [{ t: 'Vind □ om elke getallesin waar te maak.', p: ['148 + 36 = □ + 40', '500 − 199 = □ − 200', '24 × 5 = 12 × □', '72 ÷ 8 = □ ÷ 4'], m: [1, 1, 1, 1] },
      { t: 'Skryf ✓ as die getallesin waar is en ✗ as dit vals is.', p: ['15 + 26 = 26 + 15', '40 − 15 = 15 − 40', '7 × 8 = 8 × 7'], m: [1, 1, 1] }],
    ans: [['144', 'both sides 184', 'albei kante 184'], ['501', 'both sides 301', 'albei kante 301'], ['10', 'both sides 120', 'albei kante 120'], ['36', 'both sides 9', 'albei kante 9'],
      ['✓', 'true: order does not matter in addition', 'waar: die volgorde maak nie saak by optel nie'], ['✗', 'false: 25 is not equal to 15 − 40', 'vals: 25 is nie gelyk aan 15 − 40 nie'], ['✓', 'true: both sides are 56', 'waar: albei kante is 56']]
  }
});

/* ───────────── 404 Properties in number sentences ───────────── */
T.push({
  id: 404, name: { en: 'Properties', af: 'Eienskappe' }, full: { en: 'Using properties in number sentences', af: 'Eienskappe in getallesinne gebruik' },
  body: lang => {
    const en = lang === 'en';
    const r = en ? { comm: 'You may multiply (or add) in any order.', subOrder: 'Order matters in subtraction: swapping the numbers changes the answer.', dist: 'Distributive: the same number is multiplied in both parts, so you can add the other two numbers first and multiply only once.', distBoth: 'Both parts in the bracket must be multiplied, for example 7 × (20 + 3) = 7 × 20 + 7 × 3.', zero: 'Adding 0 leaves a number unchanged.', one: 'Dividing by 1 leaves a number unchanged, so the answer is the number itself, not 1.', assoc: 'Associative: you may group numbers in any way when you add.', divGroup: 'Grouping matters in division. For example (48 ÷ 4) ÷ 2 = 6, but 48 ÷ (4 ÷ 2) = 24.', oneMore: 'One more group of the same number: the difference is exactly that number.', timesZero: 'Any number times 0 is 0.' }
      : { comm: 'Jy mag in enige volgorde vermenigvuldig (of optel).', subOrder: 'By aftrek maak die volgorde saak: as jy die getalle omruil, verander die antwoord.', dist: 'Distributief: dieselfde getal word in albei dele vermenigvuldig, so jy kan die ander twee getalle eers optel en dan net een keer vermenigvuldig.', distBoth: 'Albei dele in die hakie moet vermenigvuldig word, byvoorbeeld 7 × (20 + 3) = 7 × 20 + 7 × 3.', zero: 'As jy 0 bytel, bly die getal dieselfde.', one: 'As jy deur 1 deel, bly die getal dieselfde, so die antwoord is die getal self, nie 1 nie.', assoc: 'Assosiatief: jy mag getalle op enige manier groepeer as jy optel.', divGroup: 'By deling maak die groepering saak. Byvoorbeeld (48 ÷ 4) ÷ 2 = 6, maar 48 ÷ (4 ÷ 2) = 24.', oneMore: 'Een groep meer van dieselfde getal: die verskil is presies daardie getal.', timesZero: 'Enige getal keer 0 is 0.' };
    const L = en ? { r, ask: 'Is the number sentence true or false? Try not to calculate: use the properties.', yes: 'Well spotted!', no: 'Look again.', isTrue: 'It is <b>true</b>.', isFalse: 'It is <b>false</b>.', score: (a, b) => 'Score: ' + a + ' out of ' + b }
      : { r, ask: 'Is die getallesin waar of vals? Probeer om nie te bereken nie: gebruik die eienskappe.', yes: 'Goed raakgesien!', no: 'Kyk weer.', isTrue: 'Dit is <b>waar</b>.', isFalse: 'Dit is <b>vals</b>.', score: (a, b) => 'Telling: ' + a + ' uit ' + b };
    const m = `<h4>🎮 ${en ? 'True or False?' : 'Waar of Vals?'}</h4><p class="how">${en ? 'Each statement tests a property of the operations.' : 'Elke stelling toets \'n eienskap van die bewerkings.'}</p><div class="g4-big" data-k="st" style="font-size:22px;min-height:40px;word-break:break-word"></div><div class="g4-row"><button class="g4-btn" data-v="true">${en ? 'True' : 'Waar'}</button><button class="g4-btn" data-v="false">${en ? 'False' : 'Vals'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div><p data-k="score" style="font-size:16px;opacity:.75;margin:8px 0 0"></p>`;
    return en ? hero('robot', 'The properties of the operations are rules that are <strong>always true</strong>. They let you check number sentences and calculate quickly.') +
      def('The properties', '<strong>Commutative:</strong> <span class="math">38 × 25 = 25 × 38</span> (also for +, but not for − or ÷). <strong>Associative:</strong> <span class="math">15 × (4 × 9) = (15 × 4) × 9</span>. <strong>Distributive:</strong> <span class="math">7 × 43 = 7 × 40 + 7 × 3</span>. <strong>0 and 1:</strong> <span class="math">n + 0 = n</span> and <span class="math">n × 1 = n</span>.') +
      ex('Use them instead of long sums', ['<span class="math">(26 × 39) + (26 × 1) = 26 × 40 = 1 040</span>', '24 × 17 is one group of 17 less than 25 × 17, so the difference is <strong>17</strong>.', '<span class="math">4 × 37 × 25 = 37 × (4 × 25) = 37 × 100 = 3 700</span>', '<span class="math">6 × 99 = 6 × 100 − 6 × 1 = 600 − 6 = 594</span>']) +
      sim('g5-s404', S.s404, L, m) + tip('If a statement looks hard to calculate, it is probably testing a property. Look for the pattern first.')
      : hero('robot', 'Die eienskappe van die bewerkings is reëls wat <strong>altyd waar</strong> is. Hulle help jou om getallesinne te kontroleer en vinnig te bereken.') +
      def('Die eienskappe', '<strong>Kommutatief:</strong> <span class="math">38 × 25 = 25 × 38</span> (ook vir +, maar nie vir − of ÷ nie). <strong>Assosiatief:</strong> <span class="math">15 × (4 × 9) = (15 × 4) × 9</span>. <strong>Distributief:</strong> <span class="math">7 × 43 = 7 × 40 + 7 × 3</span>. <strong>0 en 1:</strong> <span class="math">n + 0 = n</span> en <span class="math">n × 1 = n</span>.') +
      ex('Gebruik hulle in plaas van lang somme', ['<span class="math">(26 × 39) + (26 × 1) = 26 × 40 = 1 040</span>', '24 × 17 is een groep van 17 minder as 25 × 17, so die verskil is <strong>17</strong>.', '<span class="math">4 × 37 × 25 = 37 × (4 × 25) = 37 × 100 = 3 700</span>', '<span class="math">6 × 99 = 6 × 100 − 6 × 1 = 600 − 6 = 594</span>']) +
      sim('g5-s404', S.s404, L, m) + tip('As \'n stelling moeilik lyk om te bereken, toets dit waarskynlik \'n eienskap. Soek eers die patroon.');
  },
  qs: [
    { en: 'Which statement is true?', af: 'Watter stelling is waar?', o: [['9 × □ = □ + 9', '9 × □ = □ × 9', '9 × □ = 9 + □', '9 × □ = 9 − □'], ['9 × □ = □ + 9', '9 × □ = □ × 9', '9 × □ = 9 + □', '9 × □ = 9 − □']], a: 1, lv: 'K', h: ['Which one only swaps the order of a multiplication?', 'Watter een ruil net die volgorde van \'n vermenigvuldiging om?'], s: [['Multiplication is commutative: 9 × □ = □ × 9.'], ['Vermenigvuldiging is kommutatief: 9 × □ = □ × 9.']] },
    { en: 'How much is 36 × 14 less than 37 × 14?', af: 'Hoeveel is 36 × 14 minder as 37 × 14?', o: [['1', '14', '37', '50'], ['1', '14', '37', '50']], a: 1, lv: 'C', h: ['37 × 14 has one more group of 14.', '37 × 14 het een groep van 14 meer.'], s: same('37 × 14 − 36 × 14 = 1 × 14 = 14') },
    { en: '(43 × 28) + (43 × 2) = ?', af: '(43 × 28) + (43 × 2) = ?', o: [['43 × 56', '430', '43 × 3', '43 × 30'], ['43 × 56', '430', '43 × 3', '43 × 30']], a: 3, lv: 'C', h: ['28 groups of 43 and 2 more groups of 43 …', '28 groepe van 43 en nog 2 groepe van 43 …'], s: same('43 × 28 + 43 × 2 = 43 × (28 + 2) = 43 × 30 = 1 290') },
    { en: 'Which is equivalent to 12 × (5 × 8)?', af: 'Watter een is gelykwaardig aan 12 × (5 × 8)?', o: [['(12 × 5) × 8', '(12 × 5) + (12 × 8)', '12 + 5 + 8', '12 × 5 + 8'], ['(12 × 5) × 8', '(12 × 5) + (12 × 8)', '12 + 5 + 8', '12 × 5 + 8']], a: 0, lv: 'R', h: ['You may move the brackets in a multiplication.', 'Jy mag die hakies in \'n vermenigvuldiging skuif.'], s: same('12 × (5 × 8) = (12 × 5) × 8 = 480') },
    { en: '6 × 58 = 6 × 50 + 6 × □. What is □?', af: '6 × 58 = 6 × 50 + 6 × □. Wat is □?', a: '8', lv: 'R', h: ['58 = 50 + ?', '58 = 50 + ?'], s: same('58 = 50 + 8, so □ = 8 (300 + 48 = 348)') },
    { en: '2 806 × 1 = ?', af: '2 806 × 1 = ?', a: '2 806', lv: 'K', h: ['Multiplying by 1 changes nothing.', 'Om met 1 te vermenigvuldig, verander niks.'], s: same('2 806 × 1 = 2 806') },
    { en: 'Use a property to work out 4 × 63 × 25 quickly.', af: 'Gebruik \'n eienskap om 4 × 63 × 25 vinnig uit te werk.', a: '6 300', lv: 'C', h: ['Multiply 4 × 25 first.', 'Vermenigvuldig eers 4 × 25.'], s: same('4 × 25 = 100; 63 × 100 = 6 300') },
    { en: 'A box holds 98 crayons. How many crayons are there in 7 boxes? Use 7 × 100 − 7 × 2.', af: '\'n Doos hou 98 vetkryte. Hoeveel vetkryte is daar in 7 dose? Gebruik 7 × 100 − 7 × 2.', a: '686', lv: 'P', h: ['700 − 14', '700 − 14'], s: same('7 × 98 = 700 − 14 = 686') }
  ],
  wb: {
    en: [{ t: 'Fill in the missing number.', p: ['38 × 25 = 25 × □', '(17 + 28) + 12 = 17 + (□ + 12)', '9 × 56 = 9 × 50 + 9 × □', '4 506 + □ = 4 506'], m: [1, 1, 1, 1] },
      { t: 'Use the distributive property to calculate.', p: ['8 × 49', '12 × 101'], m: [2, 2] },
      { t: 'How much more is 31 × 24 than 30 × 24? Explain how you know without calculating both.', p: [''], m: [2] }],
    af: [{ t: 'Vul die ontbrekende getal in.', p: ['38 × 25 = 25 × □', '(17 + 28) + 12 = 17 + (□ + 12)', '9 × 56 = 9 × 50 + 9 × □', '4 506 + □ = 4 506'], m: [1, 1, 1, 1] },
      { t: 'Gebruik die distributiewe eienskap om te bereken.', p: ['8 × 49', '12 × 101'], m: [2, 2] },
      { t: 'Hoeveel meer is 31 × 24 as 30 × 24? Verduidelik hoe jy weet sonder om albei te bereken.', p: [''], m: [2] }],
    ans: [['38', 'commutative', 'kommutatief'], ['28', 'associative', 'assosiatief'], ['6', 'distributive: 56 = 50 + 6', 'distributief: 56 = 50 + 6'], ['0', 'adding 0', 'om 0 by te tel'],
      ['392', '8 × 50 − 8 × 1 = 400 − 8', '8 × 50 − 8 × 1 = 400 − 8'], ['1 212', '12 × 100 + 12 × 1 = 1 200 + 12', '12 × 100 + 12 × 1 = 1 200 + 12'],
      ['24', 'one more group of 24', 'een groep van 24 meer']]
  }
});

writeChapter(4, { en: 'Number Sentences', af: 'Getallesinne' }, T, process.argv[2] || OUT_DEFAULT);
