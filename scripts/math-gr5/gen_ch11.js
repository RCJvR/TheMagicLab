// Grade 5 Math Magician, Chapter 11: Financial Mathematics (one bilingual source).
// Run: node scripts/math-gr5/gen_ch11.js   (writes math-magician/gr5/ch11.js, ch11.af.js, ch11.help.js)
// Added at the user's request to match Grade 4. CAPS 2011 Gr 5 has no separate financial topic: every term asks learners to
// "solve problems involving whole numbers, including financial contexts" (profit, loss, budgets, rates such as rand per
// kilogram). Grade 5 does not calculate with decimals, so amounts with cents are read, converted to cents or rounded,
// and calculations stay with whole rand or whole cents. Rand amounts are written with a decimal comma: R12,50.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch11.js');
const T = [];
const same = s => [[s], [s]];

/* ───────────── 1101 Rand and cents ───────────── */
T.push({
  id: 1101, name: { en: 'Rand and cents', af: 'Rand en sent' }, full: { en: 'Rand and cents: notes, coins and converting', af: 'Rand en sent: note, munte en omskakeling' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { empty: 'Nothing yet', total: (m, n) => 'You have paid ' + m + ' with ' + n + ' piece' + (n === 1 ? '' : 's') + '.', ask: 'Pay the exact amount with as few notes and coins as you can.',
      over: d => 'Too much: you paid ' + d + ' extra. Take something off.', under: d => 'Not enough yet: ' + d + ' still to pay.', good: m => 'Correct! ' + m + ' pieces is the fewest possible: start with the biggest note that fits.', more: (n, m) => 'The amount is right, but you used ' + n + ' pieces. It can be done with ' + m + '. Use bigger notes and coins first.' }
      : { empty: 'Nog niks nie', total: (m, n) => 'Jy het ' + m + ' betaal met ' + n + (n === 1 ? ' stuk.' : ' stukke.'), ask: 'Betaal die presiese bedrag met so min note en munte as wat jy kan.',
      over: d => 'Te veel: jy het ' + d + ' ekstra betaal. Haal iets af.', under: d => 'Nog nie genoeg nie: ' + d + ' moet nog betaal word.', good: m => 'Reg! ' + m + ' stukke is die minste moontlik: begin met die grootste noot wat pas.', more: (n, m) => 'Die bedrag is reg, maar jy het ' + n + ' stukke gebruik. Dit kan met ' + m + ' gedoen word. Gebruik eers groter note en munte.' };
    const m = `<h4>🎮 ${en ? 'Fewest Notes and Coins' : 'Minste Note en Munte'}</h4><p class="how">${en ? 'South African notes: R200, R100, R50, R20, R10. Coins: R5, R2, R1, 50c, 20c, 10c.' : 'Suid-Afrikaanse note: R200, R100, R50, R20, R10. Munte: R5, R2, R1, 50c, 20c, 10c.'}</p><div class="g4-big" data-k="goal" style="font-size:30px"></div><div class="g4-row" data-k="pieces" style="flex-wrap:wrap"></div><div data-k="tray" style="min-height:40px;text-align:center;margin:6px 0"></div><p data-k="tot" style="text-align:center;font-size:17px;margin:4px 0"></p><div class="g4-row"><button class="g4-btn ghost" data-k="undo">↶ ${en ? 'Take back' : 'Neem terug'}</button><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('sa-flag', 'South African money is counted in <strong>rand (R)</strong> and <strong>cents (c)</strong>. <strong>R1 = 100c</strong>. We write R12,50 for 12 rand and 50 cents.') +
      def('Converting', 'Rand to cents: × 100. R12,50 = 1 200c + 50c = <strong>1 250c</strong>.<br>Cents to rand: every 100c is R1. 375c = <strong>R3,75</strong>; 1 205c = <strong>R12,05</strong> (5 cents is written ,05).') +
      ex('Comparing and rounding', ['Which is more, R4,05 or 450c? R4,05 = 405c, so <strong>450c</strong> is more.', 'R47,60 rounded to the nearest rand is <strong>R48</strong>, because 60c is more than half a rand.']) +
      ex('The fewest notes and coins for R137', ['Take the biggest note that fits: R100. R37 is left.', 'Then R20 (R17 left), R10 (R7 left), R5 (R2 left) and R2.', 'That is R100 + R20 + R10 + R5 + R2: <strong>5 notes and coins</strong>.']) +
      sim('g5-s1101', S.s1101, L, m) + tip('When you work with rand and cents together, change everything to cents first.')
      : hero('sa-flag', 'Suid-Afrikaanse geld word in <strong>rand (R)</strong> en <strong>sent (c)</strong> getel. <strong>R1 = 100c</strong>. Ons skryf R12,50 vir 12 rand en 50 sent.') +
      def('Omskakel', 'Rand na sent: × 100. R12,50 = 1 200c + 50c = <strong>1 250c</strong>.<br>Sent na rand: elke 100c is R1. 375c = <strong>R3,75</strong>; 1 205c = <strong>R12,05</strong> (5 sent word as ,05 geskryf).') +
      ex('Vergelyk en afrond', ['Wat is meer, R4,05 of 450c? R4,05 = 405c, so <strong>450c</strong> is meer.', 'R47,60 afgerond tot die naaste rand is <strong>R48</strong>, want 60c is meer as \'n halwe rand.']) +
      ex('Die minste note en munte vir R137', ['Neem die grootste noot wat pas: R100. R37 bly oor.', 'Dan R20 (R17 bly oor), R10 (R7 bly oor), R5 (R2 bly oor) en R2.', 'Dit is R100 + R20 + R10 + R5 + R2: <strong>5 note en munte</strong>.']) +
      sim('g5-s1101', S.s1101, L, m) + tip('As jy met rand en sent saam werk, skakel eers alles na sent om.');
  },
  qs: [
    { en: 'R18,75 = ? cents', af: 'R18,75 = ? sent', a: '1 875', lv: 'R', h: ['R1 = 100c', 'R1 = 100c'], s: same('18 × 100 + 75 = 1 875') },
    { en: '640c is the same as …', af: '640c is dieselfde as …', o: [['R6,40', 'R64,00', 'R0,64', 'R640'], ['R6,40', 'R64,00', 'R0,64', 'R640']], a: 0, lv: 'K', h: ['Every 100c makes R1.', 'Elke 100c maak R1.'], s: same('640c = 600c + 40c = R6,40') },
    { en: 'What is the fewest number of notes and coins you need to pay exactly R85?', af: 'Wat is die minste note en munte wat jy nodig het om presies R85 te betaal?', a: '4', lv: 'R', h: ['Start with the biggest note that fits.', 'Begin met die grootste noot wat pas.'], s: same('R50 + R20 + R10 + R5 = R85') },
    { en: 'Which is more: R6,07 or 670c?', af: 'Watter een is meer: R6,07 of 670c?', o: [['670c', 'R6,07', 'They are the same.', 'You cannot tell.'], ['670c', 'R6,07', 'Hulle is dieselfde.', 'Jy kan nie sê nie.']], a: 0, lv: 'C', h: ['Change R6,07 to cents.', 'Skakel R6,07 na sent om.'], s: same('R6,07 = 607c < 670c') },
    { en: 'R7,30 + R2,90 = ? cents', af: 'R7,30 + R2,90 = ? sent', a: '1 020', lv: 'C', h: ['Change both amounts to cents first.', 'Skakel eers albei bedrae na sent om.'], s: same('730c + 290c = 1 020c') },
    { en: 'Round R83,20 to the nearest rand. (Type the number of rand.)', af: 'Rond R83,20 af tot die naaste rand. (Tik die getal rand.)', a: '83', lv: 'R', h: ['Is 20c more or less than half a rand?', "Is 20c meer of minder as 'n halwe rand?"], s: same('20c < 50c → R83') },
    { en: 'How many R5 coins make R100?', af: 'Hoeveel R5-munte maak R100?', a: '20', lv: 'K', h: ['100 ÷ 5', '100 ÷ 5'], s: same('100 ÷ 5 = 20') },
    { en: 'Zanele has three R20 notes, four R5 coins and seven 50c coins. How much money does she have? (Type it like R12,50.)', af: 'Zanele het drie R20-note, vier R5-munte en sewe 50c-munte. Hoeveel geld het sy? (Tik dit soos R12,50.)', a: 'R83,50', lv: 'P', h: ['Two 50c coins make R1.', 'Twee 50c-munte maak R1.'], s: same('R60 + R20 + 350c = R80 + R3,50 = R83,50') }
  ],
  wb: {
    en: [{ t: 'Convert.', p: ['R8,40 = ? c', '1 205c = R?', 'R30 = ? c'], m: [1, 1, 1] },
      { t: 'What is the fewest number of notes and coins that make R268,50? Name them.', p: [''], m: [3] },
      { t: 'Write from the least to the most: R3,10; 299c; R3; 315c', p: [''], m: [2] }],
    af: [{ t: 'Skakel om.', p: ['R8,40 = ? c', '1 205c = R?', 'R30 = ? c'], m: [1, 1, 1] },
      { t: 'Wat is die minste note en munte wat R268,50 maak? Noem hulle.', p: [''], m: [3] },
      { t: 'Skryf van die minste tot die meeste: R3,10; 299c; R3; 315c', p: [''], m: [2] }],
    ans: [['840c', '', ''], ['R12,05', '', ''], ['3 000c', '', ''],
      ['7', 'R200 + R50 + R10 + R5 + R2 + R1 + 50c', 'R200 + R50 + R10 + R5 + R2 + R1 + 50c'],
      ['299c; R3; R3,10; 315c', '299c; 300c; 310c; 315c', '299c; 300c; 310c; 315c']]
  }
});

/* ───────────── 1102 Profit and loss ───────────── */
T.push({
  id: 1102, name: { en: 'Profit and loss', af: 'Wins en verlies' }, full: { en: 'Buying and selling: profit and loss', af: 'Koop en verkoop: wins en verlies' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { task: (n, c, g) => 'A pack of ' + n + ' items costs R' + c + '. Find the lowest price per item that makes a profit of at least R' + g + '.', even: (n, c) => 'A pack of ' + n + ' items costs R' + c + '. Find the lowest price per item so that you do not make a loss.',
      sum: (n, p, inc, c, pr) => n + ' × R' + p + ' = R' + inc + ' income. Cost R' + c + '. ' + (pr > 0 ? '<strong style="color:#22c55e">Profit R' + pr + '</strong>' : pr < 0 ? '<strong style="color:#f43f5e">Loss R' + (-pr) + '</strong>' : '<strong>No profit, no loss</strong>'),
      ask: 'Change the price with the buttons, then tap Check.', good: (p, pr) => 'Correct! R' + p + ' each is the lowest price that works' + (pr ? ' (profit R' + pr + ').' : '.'), low: 'Too low: you do not make enough. Raise the price.', high: (p, pr) => 'That works, but you could charge less: R' + p + ' each gives ' + (pr >= 0 ? 'R' + pr : 'a loss of R' + (-pr)) + '. Find the lowest price.' }
      : { task: (n, c, g) => "'n Pak van " + n + ' items kos R' + c + '. Vind die laagste prys per item wat \'n wins van minstens R' + g + ' maak.', even: (n, c) => "'n Pak van " + n + ' items kos R' + c + '. Vind die laagste prys per item sodat jy nie \'n verlies ly nie.',
      sum: (n, p, inc, c, pr) => n + ' × R' + p + ' = R' + inc + ' inkomste. Koste R' + c + '. ' + (pr > 0 ? '<strong style="color:#22c55e">Wins R' + pr + '</strong>' : pr < 0 ? '<strong style="color:#f43f5e">Verlies R' + (-pr) + '</strong>' : '<strong>Geen wins, geen verlies</strong>'),
      ask: 'Verander die prys met die knoppies, en tik dan op Toets.', good: (p, pr) => 'Reg! R' + p + ' elk is die laagste prys wat werk' + (pr ? ' (wins R' + pr + ').' : '.'), low: 'Te laag: jy maak nie genoeg nie. Verhoog die prys.', high: (p, pr) => 'Dit werk, maar jy kan minder vra: R' + p + ' elk gee ' + (pr >= 0 ? 'R' + pr : "'n verlies van R" + (-pr)) + '. Vind die laagste prys.' };
    const m = `<h4>🎮 ${en ? 'Tuck Shop Price' : 'Snoepiewinkelprys'}</h4><p class="how">${en ? 'You sell every item in the pack at the same price.' : 'Jy verkoop elke item in die pak teen dieselfde prys.'}</p><div class="g4-big" data-k="task" style="font-size:20px"></div><div class="g4-row" style="align-items:center"><button class="g4-btn ghost" data-d="-5">−5</button><button class="g4-btn ghost" data-d="-1">−1</button><span data-k="price" style="font-size:30px;font-weight:900;min-width:70px;text-align:center"></span><button class="g4-btn ghost" data-d="1">+1</button><button class="g4-btn ghost" data-d="5">+5</button></div><p data-k="sum" style="text-align:center;font-size:18px;margin:6px 0"></p><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('ice-cream', 'Shops buy things at a <strong>cost price</strong> and sell them at a <strong>selling price</strong>. If you sell for more than it cost, you make a <strong>profit</strong>. If you sell for less, you make a <strong>loss</strong>.') +
      def('Profit and loss', 'profit = selling price − cost price (when you sell for more)<br>loss = cost price − selling price (when you sell for less)') +
      ex('A tuck shop', ['Thabo buys 12 apples for R36 and sells each one for R5. He gets 12 × R5 = R60, so his profit is R60 − R36 = <strong>R24</strong>.', 'A pack of 24 juices costs R180. R7 each gives R168 (a loss). R8 each gives R192, so <strong>R8</strong> is the lowest price with no loss.']) +
      ex('Working back from the profit', ['It costs R60 to bake 20 muffins and you want a profit of R40. You must get <span class=\"math\">60 + 40 = 100</span> rand, so each muffin must sell for <span class=\"math\">100 ÷ 20 = 5</span>: <strong>R5</strong>.', 'You sell 30 pens at R5 each and make a profit of R45. You get <span class=\"math\">30 × 5 = 150</span> rand. Take away the profit to find the cost: <span class=\"math\">150 − 45 = 105</span>. The pens cost you <strong>R105</strong>.']) +
      sim('g5-s1102', S.s1102, L, m) + tip('Work out the total money you get (income) first, then compare it with what you paid.')
      : hero('ice-cream', 'Winkels koop goed teen \'n <strong>kosprys</strong> en verkoop dit teen \'n <strong>verkoopprys</strong>. As jy vir meer verkoop as wat dit gekos het, maak jy \'n <strong>wins</strong>. As jy vir minder verkoop, ly jy \'n <strong>verlies</strong>.') +
      def('Wins en verlies', 'wins = verkoopprys − kosprys (as jy vir meer verkoop)<br>verlies = kosprys − verkoopprys (as jy vir minder verkoop)') +
      ex("'n Snoepiewinkel", ['Thabo koop 12 appels vir R36 en verkoop elkeen vir R5. Hy kry 12 × R5 = R60, so sy wins is R60 − R36 = <strong>R24</strong>.', "'n Pak van 24 sappies kos R180. R7 elk gee R168 ('n verlies). R8 elk gee R192, so <strong>R8</strong> is die laagste prys sonder 'n verlies."]) +
      ex('Werk terug van die wins af', ["Dit kos R60 om 20 muffins te bak en jy wil 'n wins van R40 maak. Jy moet <span class=\"math\">60 + 40 = 100</span> rand kry, so elke muffin moet vir <span class=\"math\">100 ÷ 20 = 5</span> verkoop: <strong>R5</strong>.", "Jy verkoop 30 penne teen R5 elk en maak 'n wins van R45. Jy kry <span class=\"math\">30 × 5 = 150</span> rand. Trek die wins af om die koste te kry: <span class=\"math\">150 − 45 = 105</span>. Die penne het jou <strong>R105</strong> gekos."]) +
      sim('g5-s1102', S.s1102, L, m) + tip('Werk eers die totale geld uit wat jy kry (inkomste), en vergelyk dit dan met wat jy betaal het.');
  },
  qs: [
    { en: 'A toy costs a shop R30. The shop sells it for R45. What is the profit, in rand?', af: "'n Speelding kos 'n winkel R30. Die winkel verkoop dit vir R45. Wat is die wins, in rand?", a: '15', lv: 'R', h: ['Selling price − cost price', 'Verkoopprys − kosprys'], s: same('45 − 30 = 15') },
    { en: 'Ayanda bought a bag for R80 and sold it for R65. What happened?', af: "Ayanda het 'n sak vir R80 gekoop en dit vir R65 verkoop. Wat het gebeur?", o: [['a loss of R15', 'a profit of R15', 'a loss of R145', 'a profit of R145'], ["'n verlies van R15", "'n wins van R15", "'n verlies van R145", "'n wins van R145"]], a: 0, lv: 'R', h: ['She sold it for less than she paid.', 'Sy het dit vir minder verkoop as wat sy betaal het.'], s: [['80 − 65 = 15 → a loss of R15'], ["80 − 65 = 15 → 'n verlies van R15"]] },
    { en: 'Thabo buys 14 oranges for R40 and sells each orange for R4. What is his profit, in rand?', af: 'Thabo koop 14 lemoene vir R40 en verkoop elke lemoen vir R4. Wat is sy wins, in rand?', a: '16', lv: 'C', h: ['Find the money he gets for 14 oranges first.', 'Kry eers die geld wat hy vir 14 lemoene kry.'], s: same('14 × 4 = 56; 56 − 40 = 16') },
    { en: 'What does profit mean?', af: 'Wat beteken wins?', o: [['Selling for more than it cost', 'Selling for less than it cost', 'The price you paid', 'The money you spent'], ['Vir meer verkoop as wat dit gekos het', 'Vir minder verkoop as wat dit gekos het', 'Die prys wat jy betaal het', 'Die geld wat jy uitgegee het']], a: 0, lv: 'K', h: ['Profit is money you gain.', 'Wins is geld wat jy bykry.'], s: [['Profit = selling price − cost price, when the selling price is bigger.'], ['Wins = verkoopprys − kosprys, as die verkoopprys groter is.']] },
    { en: 'A packet of 20 sweets costs R30. Lerato sells each sweet for R2. What is her profit, in rand?', af: "'n Pakkie van 20 lekkers kos R30. Lerato verkoop elke lekker vir R2. Wat is haar wins, in rand?", a: '10', lv: 'R', h: ['20 × R2', '20 × R2'], s: same('20 × 2 = 40; 40 − 30 = 10') },
    { en: 'It costs R70 to bake 10 cupcakes. What price must each cupcake sell for to make a profit of R50? (in rand)', af: 'Dit kos R70 om 10 kolwyntjies te bak. Teen watter prys moet elke kolwyntjie verkoop om \'n wins van R50 te maak? (in rand)', a: '12', lv: 'C', h: ['The income must be R70 + R50.', 'Die inkomste moet R70 + R50 wees.'], s: same('70 + 50 = 120; 120 ÷ 10 = 12') },
    { en: 'Sipho sold 25 lollipops at R4 each and made a profit of R35. How much did the lollipops cost him, in rand?', af: 'Sipho het 25 suigstokkies teen R4 elk verkoop en \'n wins van R35 gemaak. Hoeveel het die suigstokkies hom gekos, in rand?', a: '65', lv: 'C', h: ['Income − profit = cost', 'Inkomste − wins = koste'], s: same('25 × 4 = 100; 100 − 35 = 65') },
    { en: 'A pack of 18 juices costs R120. What is the lowest whole-rand price for each juice so that there is no loss?', af: "'n Pak van 18 sappies kos R120. Wat is die laagste prys in hele rand vir elke sappie sodat daar geen verlies is nie?", a: '7', lv: 'P', h: ['Try R6 and R7 per juice.', 'Probeer R6 en R7 per sappie.'], s: same('18 × 6 = 108 < 120; 18 × 7 = 126 ≥ 120 → R7') }
  ],
  wb: {
    en: [{ t: 'Write the profit or loss.', p: ['bought for R45, sold for R60', 'bought for R90, sold for R72'], m: [1, 1] },
      { t: 'Mbali buys 30 bananas for R60 and sells them for R3 each.', p: ['How much money does she get?', 'What is her profit?'], m: [1, 1] },
      { t: 'It costs R80 to bake 15 muffins. What is the lowest whole-rand price per muffin so that there is no loss?', p: [''], m: [2] }],
    af: [{ t: 'Skryf die wins of verlies.', p: ['gekoop vir R45, verkoop vir R60', 'gekoop vir R90, verkoop vir R72'], m: [1, 1] },
      { t: 'Mbali koop 30 piesangs vir R60 en verkoop hulle vir R3 elk.', p: ['Hoeveel geld kry sy?', 'Wat is haar wins?'], m: [1, 1] },
      { t: 'Dit kos R80 om 15 muffins te bak. Wat is die laagste prys in hele rand per muffin sodat daar geen verlies is nie?', p: [''], m: [2] }],
    ans: [['+ R15', 'profit', 'wins'], ['− R18', 'loss', 'verlies'],
      ['R90', '30 × R3', '30 × R3'], ['R30', 'R90 − R60', 'R90 − R60'],
      ['R6', '15 × R5 = R75 (too little); 15 × R6 = R90', '15 × R5 = R75 (te min); 15 × R6 = R90']]
  }
});

/* ───────────── 1103 Budgets and saving ───────────── */
T.push({
  id: 1103, name: { en: 'Budgets and saving', af: 'Begrotings en spaar' }, full: { en: 'Budgets: income, spending and saving', af: 'Begrotings: inkomste, uitgawes en spaar' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { task: (G, w) => 'You want something that costs R' + G + '. You save R' + w + ' every week. How many weeks until you can buy it?', taskS: (G, S, w) => 'You want something that costs R' + G + '. You already have R' + S + ' and save R' + w + ' every week. How many weeks until you can buy it?',
      ask: 'Type the number of weeks, then tap Check to watch the jar fill.', good: (n, have, extra) => 'Correct! After ' + n + ' weeks you have R' + have + (extra !== '0' ? ', with R' + extra + ' to spare.' : ', exactly enough.'), bad: (n, short, G) => 'Not quite. It takes ' + n + ' weeks: one week earlier you would only have R' + short + ', less than R' + G + '.' }
      : { task: (G, w) => 'Jy wil iets hê wat R' + G + ' kos. Jy spaar elke week R' + w + '. Hoeveel weke duur dit voordat jy dit kan koop?', taskS: (G, S, w) => 'Jy wil iets hê wat R' + G + ' kos. Jy het reeds R' + S + ' en spaar elke week R' + w + '. Hoeveel weke duur dit voordat jy dit kan koop?',
      ask: 'Tik die getal weke, en tik dan op Toets om die fles te sien vol word.', good: (n, have, extra) => 'Reg! Ná ' + n + ' weke het jy R' + have + (extra !== '0' ? ', met R' + extra + ' oor.' : ', presies genoeg.'), bad: (n, short, G) => 'Nie heeltemal nie. Dit duur ' + n + ' weke: een week vroeër sou jy net R' + short + ' hê, minder as R' + G + '.' };
    const m = `<h4>🎮 ${en ? 'Savings Jar' : 'Spaarfles'}</h4><p class="how">${en ? 'The green line shows the price. Each week the same amount goes into the jar.' : 'Die groen lyn wys die prys. Elke week gaan dieselfde bedrag in die fles.'}</p><div class="g4-big" data-k="task" style="font-size:19px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 260" style="max-width:300px" role="img" aria-label="${en ? 'savings jar' : 'spaarfles'}"></svg></div><div class="g4-row" style="font-size:20px;align-items:center"><input class="g4-input" data-k="weeks" inputmode="numeric" aria-label="${en ? 'weeks' : 'weke'}" style="width:70px"> ${en ? 'weeks' : 'weke'}</div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('kraal', 'A <strong>budget</strong> is a plan for your money: how much comes in (<strong>income</strong>), how much goes out (<strong>expenses</strong>) and how much you <strong>save</strong>.') +
      def('Planning', 'income − expenses = money left over (to save or spend)<br>To find how long it takes to save: divide what you still need by what you save each time, and <strong>round up</strong> if there is a remainder.') +
      ex('A monthly budget', ['Income R1 200. Food R450, transport R280, airtime R150. Expenses: 450 + 280 + 150 = R880. Saved: 1 200 − 880 = <strong>R320</strong>.', 'Saving R45 a week for a R400 phone: 400 ÷ 45 = 8 r 40. After 8 weeks she has only R360, so she needs <strong>9 weeks</strong>.']) +
      sim('g5-s1103', S.s1103, L, m) + tip('Things you must pay for (needs) come first in a budget; things you would like (wants) come after.')
      : hero('kraal', "'n <strong>Begroting</strong> is 'n plan vir jou geld: hoeveel inkom (<strong>inkomste</strong>), hoeveel uitgaan (<strong>uitgawes</strong>) en hoeveel jy <strong>spaar</strong>.") +
      def('Beplanning', 'inkomste − uitgawes = geld wat oorbly (om te spaar of te spandeer)<br>Om uit te vind hoe lank dit neem om te spaar: deel wat jy nog nodig het deur wat jy elke keer spaar, en <strong>rond op</strong> as daar \'n res is.') +
      ex("'n Maandelikse begroting", ['Inkomste R1 200. Kos R450, vervoer R280, lugtyd R150. Uitgawes: 450 + 280 + 150 = R880. Gespaar: 1 200 − 880 = <strong>R320</strong>.', "Om R45 per week te spaar vir 'n R400-foon: 400 ÷ 45 = 8 res 40. Ná 8 weke het sy net R360, so sy het <strong>9 weke</strong> nodig."]) +
      sim('g5-s1103', S.s1103, L, m) + tip("Dinge wat jy móét betaal (behoeftes) kom eerste in 'n begroting; dinge wat jy graag wil hê (begeertes) kom daarna.");
  },
  qs: [
    { en: 'Lebo earns R250 and spends R185. How much does she have left, in rand?', af: 'Lebo verdien R250 en spandeer R185. Hoeveel het sy oor, in rand?', a: '65', lv: 'R', h: ['Income − expenses', 'Inkomste − uitgawes'], s: same('250 − 185 = 65') },
    { en: 'Kabelo saves R35 every week. How much has he saved after 8 weeks, in rand?', af: 'Kabelo spaar elke week R35. Hoeveel het hy ná 8 weke gespaar, in rand?', a: '280', lv: 'R', h: ['8 × R35', '8 × R35'], s: same('8 × 35 = 280') },
    { en: 'A bicycle costs R960. Nomsa saves R80 every month. How many months does she need?', af: "'n Fiets kos R960. Nomsa spaar elke maand R80. Hoeveel maande het sy nodig?", a: '12', lv: 'R', h: ['960 ÷ 80', '960 ÷ 80'], s: same('960 ÷ 80 = 12') },
    { en: 'Thandi saves R65 every week for a phone that costs R500. How many weeks does she need?', af: "Thandi spaar elke week R65 vir 'n foon wat R500 kos. Hoeveel weke het sy nodig?", a: '8', lv: 'C', h: ['500 ÷ 65 has a remainder. Is 7 weeks enough?', '500 ÷ 65 het \'n res. Is 7 weke genoeg?'], s: same('500 ÷ 65 = 7 r 45; 7 × 65 = 455 < 500 → 8') },
    { en: 'What is a budget?', af: "Wat is 'n begroting?", o: [['A plan for how to spend and save money', 'A kind of bank', 'A till slip from a shop', 'A price tag'], ["'n Plan vir hoe om geld te spandeer en te spaar", "'n Soort bank", "'n Kasregisterstrokie van 'n winkel", "'n Pryskaartjie"]], a: 0, lv: 'K', h: ['It is made before you spend.', 'Dit word gemaak voordat jy spandeer.'], s: [['A budget plans income, expenses and saving.'], ["'n Begroting beplan inkomste, uitgawes en spaar."]] },
    { en: 'A family has R1 500 a month. They spend R520 on food, R340 on transport and R160 on airtime, and save the rest. How much do they save, in rand?', af: "'n Gesin het R1 500 per maand. Hulle spandeer R520 aan kos, R340 aan vervoer en R160 aan lugtyd, en spaar die res. Hoeveel spaar hulle, in rand?", a: '480', lv: 'C', h: ['Add the expenses first.', 'Tel eers die uitgawes op.'], s: same('520 + 340 + 160 = 1 020; 1 500 − 1 020 = 480') },
    { en: 'Ma budgets R600 for groceries. She spends R148, R96 and R215. How much of her budget is left, in rand?', af: 'Ma begroot R600 vir kruideniersware. Sy spandeer R148, R96 en R215. Hoeveel van haar begroting bly oor, in rand?', a: '141', lv: 'R', h: ['Add what she spent, then subtract from R600.', 'Tel op wat sy spandeer het, en trek dit dan van R600 af.'], s: same('148 + 96 + 215 = 459; 600 − 459 = 141') },
    { en: 'Lindiwe has R120 and saves R25 every week. How many weeks until she can buy a radio that costs R330?', af: "Lindiwe het R120 en spaar elke week R25. Hoeveel weke duur dit voordat sy 'n radio kan koop wat R330 kos?", a: '9', lv: 'P', h: ['How much more does she need?', 'Hoeveel meer het sy nodig?'], s: same('330 − 120 = 210; 210 ÷ 25 = 8 r 10 → 9') }
  ],
  wb: {
    en: [{ t: 'Sam gets R300 pocket money a month. He spends R120 on airtime and R85 on snacks, and saves the rest. How much does he save?', p: [''], m: [2] },
      { t: 'Zinhle saves R40 a week for shoes that cost R500.', p: ['How many weeks does she need?', 'How much will she have saved by then?'], m: [2, 1] },
      { t: 'Make your own budget for R500. List at least four things, and show how much you save.', p: [''], m: [4] }],
    af: [{ t: 'Sam kry R300 sakgeld per maand. Hy spandeer R120 aan lugtyd en R85 aan peuselgoed, en spaar die res. Hoeveel spaar hy?', p: [''], m: [2] },
      { t: 'Zinhle spaar R40 per week vir skoene wat R500 kos.', p: ['Hoeveel weke het sy nodig?', 'Hoeveel sal sy teen daardie tyd gespaar het?'], m: [2, 1] },
      { t: "Maak jou eie begroting vir R500. Lys minstens vier dinge, en wys hoeveel jy spaar.", p: [''], m: [4] }],
    ans: [['R95', '300 − 120 − 85', '300 − 120 − 85'],
      ['13', '500 ÷ 40 = 12 r 20: round up', '500 ÷ 40 = 12 res 20: rond op'], ['R520', '13 × R40', '13 × R40'],
      ['—', 'the items and the savings must add up to R500', 'die items en die spaargeld moet tot R500 optel']]
  }
});

/* ───────────── 1104 Best buys and discounts ───────────── */
T.push({
  id: 1104, name: { en: 'Best buys', af: 'Beste kopie' }, full: { en: 'Best buys, discounts and special offers', af: 'Beste kopie, afslag en spesiale aanbiedinge' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { pack: ['Pack A', 'Pack B'], offer: (n, p) => n + ' for R' + p, each: 'each', choose: 'Better buy', ask: 'Work out the price of one item in each pack, then choose the better buy.', unit: i => 'Check the price of one item in ' + ['pack A', 'pack B'][i] + ': divide the price by the number of items.', good: (i, d) => 'Correct! ' + ['Pack A', 'Pack B'][i] + ' is cheaper by R' + d + ' per item.', bad: 'Not quite. The better buy has the lower price for one item.' }
      : { pack: ['Pak A', 'Pak B'], offer: (n, p) => n + ' vir R' + p, each: 'elk', choose: 'Beter koop', ask: 'Werk die prys van een item in elke pak uit, en kies dan die beter koop.', unit: i => 'Kyk weer na die prys van een item in ' + ['pak A', 'pak B'][i] + ': deel die prys deur die getal items.', good: (i, d) => 'Reg! ' + ['Pak A', 'Pak B'][i] + ' is R' + d + ' per item goedkoper.', bad: 'Nie heeltemal nie. Die beter koop het die laer prys vir een item.' };
    const m = `<h4>🎮 ${en ? 'Best Buy' : 'Beste Koop'}</h4><p class="how">${en ? 'A bigger pack is not always cheaper. Compare the price of one item.' : "'n Groter pak is nie altyd goedkoper nie. Vergelyk die prys van een item."}</p><div class="g4-row" data-k="cards" style="flex-wrap:wrap;justify-content:center;gap:10px"></div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('banana', 'To find the <strong>best buy</strong>, compare the price of <strong>one item</strong> (or one kilogram, or one litre). Shops also give <strong>discounts</strong> (money off) and special offers.') +
      def('Price for one', '4 for R24 → R24 ÷ 4 = <strong>R6 each</strong>. 6 for R30 → R30 ÷ 6 = <strong>R5 each</strong>. The 6-pack is the better buy.') +
      ex('Discounts and offers', ['A shirt costs R180 with R45 off: you pay 180 − 45 = <strong>R135</strong>.', '"Buy 2, get 1 free": three juices at R12 each cost only 2 × R12 = <strong>R24</strong>.']) +
      sim('g5-s1104', S.s1104, L, m) + tip('A special is only a good buy if you need that many. Buying 10 of something you will throw away is not saving.')
      : hero('banana', "Om die <strong>beste koop</strong> te vind, vergelyk die prys van <strong>een item</strong> (of een kilogram, of een liter). Winkels gee ook <strong>afslag</strong> (geld af) en spesiale aanbiedinge.") +
      def('Prys vir een', '4 vir R24 → R24 ÷ 4 = <strong>R6 elk</strong>. 6 vir R30 → R30 ÷ 6 = <strong>R5 elk</strong>. Die 6-pak is die beter koop.') +
      ex('Afslag en aanbiedinge', ["'n Hemp kos R180 met R45 af: jy betaal 180 − 45 = <strong>R135</strong>.", '"Koop 2, kry 1 gratis": drie sappies teen R12 elk kos net 2 × R12 = <strong>R24</strong>.']) +
      sim('g5-s1104', S.s1104, L, m) + tip("'n Spesiale aanbieding is net 'n goeie koop as jy soveel nodig het. Om 10 van iets te koop wat jy gaan weggooi, is nie spaar nie.");
  },
  qs: [
    { en: '5 pens cost R40. What is the price of one pen, in rand?', af: '5 penne kos R40. Wat is die prys van een pen, in rand?', a: '8', lv: 'R', h: ['40 ÷ 5', '40 ÷ 5'], s: same('40 ÷ 5 = 8') },
    { en: 'Which is the better buy? Pack A: 4 for R36. Pack B: 7 for R56.', af: 'Watter een is die beter koop? Pak A: 4 vir R36. Pak B: 7 vir R56.', o: [['Pack B (R8 each)', 'Pack A (R9 each)', 'They cost the same each.', 'You cannot tell.'], ['Pak B (R8 elk)', 'Pak A (R9 elk)', 'Hulle kos elk dieselfde.', 'Jy kan nie sê nie.']], a: 0, lv: 'R', h: ['Find the price of one in each pack.', 'Kry die prys van een in elke pak.'], s: same('36 ÷ 4 = 9; 56 ÷ 7 = 8') },
    { en: 'A jacket costs R260. There is R75 off. How much do you pay, in rand?', af: "'n Baadjie kos R260. Daar is R75 afslag. Hoeveel betaal jy, in rand?", a: '185', lv: 'R', h: ['Money off is subtracted.', 'Afslag word afgetrek.'], s: same('260 − 75 = 185') },
    { en: '"Buy 3, get 1 free." A juice costs R14. You take 4 juices. How much do you pay, in rand?', af: '"Koop 3, kry 1 gratis." \'n Sappie kos R14. Jy neem 4 sappies. Hoeveel betaal jy, in rand?', a: '42', lv: 'C', h: ['You pay for only 3 of the 4.', 'Jy betaal net vir 3 van die 4.'], s: same('3 × 14 = 42') },
    { en: '3 kg of tomatoes cost R54. What is the price per kilogram, in rand?', af: '3 kg tamaties kos R54. Wat is die prys per kilogram, in rand?', a: '18', lv: 'R', h: ['54 ÷ 3', '54 ÷ 3'], s: same('54 ÷ 3 = 18') },
    { en: 'Which offer is cheapest for each item?', af: 'Watter aanbieding is die goedkoopste vir elke item?', o: [['3 for R15', '4 for R24', '5 for R35', '2 for R14'], ['3 vir R15', '4 vir R24', '5 vir R35', '2 vir R14']], a: 0, lv: 'C', h: ['Work out the price of one for each offer.', 'Werk die prys van een vir elke aanbieding uit.'], s: [['R5; R6; R7; R7 → 3 for R15'], ['R5; R6; R7; R7 → 3 vir R15']] },
    { en: 'A shop gives R1 off for every R10 you spend. You spend R80. How much do you save, in rand?', af: "'n Winkel gee R1 afslag vir elke R10 wat jy spandeer. Jy spandeer R80. Hoeveel spaar jy, in rand?", a: '8', lv: 'C', h: ['How many R10s are in R80?', "Hoeveel R10's is in R80?"], s: same('80 ÷ 10 = 8 → R8') },
    { en: 'Shop A sells 6 rolls for R18. Shop B sells 10 rolls for R25. Thandi needs 30 rolls. How much does she save by buying at the cheaper shop, in rand?', af: 'Winkel A verkoop 6 rolletjies vir R18. Winkel B verkoop 10 rolletjies vir R25. Thandi het 30 rolletjies nodig. Hoeveel spaar sy deur by die goedkoper winkel te koop, in rand?', a: '15', lv: 'P', h: ['Work out the cost of 30 rolls at each shop.', 'Werk die koste van 30 rolletjies by elke winkel uit.'], s: same('A: 5 × 18 = 90; B: 3 × 25 = 75; 90 − 75 = 15') }
  ],
  wb: {
    en: [{ t: 'Pack A has 6 yoghurts for R42. Pack B has 8 yoghurts for R48.', p: ['What is the price of one yoghurt in pack A?', 'What is the price of one yoghurt in pack B?', 'How much do you save on each yoghurt if you buy the better pack?'], m: [1, 1, 1] },
      { t: 'Shoes cost R250. There is R60 off. How much do you pay?', p: [''], m: [1] },
      { t: '"Buy 3, pay for 2." A packet of chips costs R9. How much do you pay for 6 packets?', p: [''], m: [2] }],
    af: [{ t: 'Pak A het 6 joghurts vir R42. Pak B het 8 joghurts vir R48.', p: ['Wat is die prys van een joghurt in pak A?', 'Wat is die prys van een joghurt in pak B?', 'Hoeveel spaar jy op elke joghurt as jy die beter pak koop?'], m: [1, 1, 1] },
      { t: 'Skoene kos R250. Daar is R60 afslag. Hoeveel betaal jy?', p: [''], m: [1] },
      { t: '"Koop 3, betaal vir 2." \'n Pakkie skyfies kos R9. Hoeveel betaal jy vir 6 pakkies?', p: [''], m: [2] }],
    ans: [['R7', '42 ÷ 6', '42 ÷ 6'], ['R6', '48 ÷ 8', '48 ÷ 8'], ['R1', 'pack B is the better buy', 'pak B is die beter koop'],
      ['R190', '250 − 60', '250 − 60'],
      ['R36', 'pay for 4 of the 6: 4 × R9', 'betaal vir 4 van die 6: 4 × R9']]
  }
});

writeChapter(11, { en: 'Financial Mathematics', af: 'Finansiële Wiskunde' }, T, process.argv[2] || OUT_DEFAULT);
