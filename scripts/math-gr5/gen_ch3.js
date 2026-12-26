// Grade 5 Math Magician, Chapter 3: Multiplication and division (one bilingual source).
// Run: node scripts/math-gr5/gen_ch3.js   (writes math-magician/gr5/ch3.js, ch3.af.js, ch3.help.js)
// CAPS 2011 Gr 5 Term 1, 1.1 Whole numbers: multiplication (2-digit by 2-digit) and division (3-digit by 1-digit);
// mental: units by multiples of 10, 100, 1 000 and 10 000; multiples and factors of 2-digit numbers to 100;
// commutative, associative and distributive properties; problem types: sharing, grouping, rate, ratio, remainders.
// Long multiplication (3-digit by 2-digit) and long division by 2-digit numbers are Chapter 10.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch3.js');
const T = [];
const same = s => [[s], [s]];

/* ───────────── 301 Multiplying by multiples of 10, 100 and 1 000 ───────────── */
T.push({
  id: 301, name: { en: 'Multiplying with zeros', af: 'Vermenigvuldig met nulle' }, full: { en: 'Multiplying by multiples of 10, 100 and 1 000', af: 'Vermenigvuldig met veelvoude van 10, 100 en 1 000' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'Type the answer and tap Check.', res: (ok, core, z, ans) => (ok ? 'Correct! ' : 'Not quite. ') + 'First ' + core + ', then put back the ' + z + (z === 1 ? ' zero' : ' zeros') + ': <b>' + ans + '</b>.' }
      : { ask: 'Tik die antwoord en tik op Toets.', res: (ok, core, z, ans) => (ok ? 'Reg! ' : 'Nie heeltemal nie. ') + 'Eers ' + core + ', sit dan die ' + z + (z === 1 ? ' nul' : ' nulle') + ' terug: <b>' + ans + '</b>.' };
    const m = `<h4>🎮 ${en ? 'Zero Machine' : 'Nulmasjien'}</h4><p class="how">${en ? 'Multiply the digits that are not zero, then count the zeros and put them all back.' : 'Vermenigvuldig die syfers wat nie nul is nie, tel dan die nulle en sit hulle almal terug.'}</p><div class="g4-big" data-k="task" style="font-size:28px"></div><div class="g4-row"><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${en ? 'answer' : 'antwoord'}" style="width:160px"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('bee', 'A hive has 7 000 bees. Six hives have <strong>6 × 7 000</strong> bees. You can work that out in your head: <strong>42 000</strong>.') +
      def('Multiplying by 10, 100, 1 000 and 10 000', 'Multiplying by 10 moves every digit one place to the left, so a 0 fills the units place. By 100 the digits move two places, by 1 000 three places and by 10 000 four places: <span class="math">7 × 10 = 70</span>, <span class="math">7 × 100 = 700</span>, <span class="math">7 × 1 000 = 7 000</span>, <span class="math">7 × 10 000 = 70 000</span>.') +
      ex('Multiples of 10, 100 and 1 000', ['<span class="math">6 × 4 000</span>: <span class="math">6 × 4 = 24</span>, and 4 000 has 3 zeros → <strong>24 000</strong>', '<span class="math">30 × 40</span>: <span class="math">3 × 4 = 12</span>, and there are 2 zeros altogether → <strong>1 200</strong>', 'Double and halve: <span class="math">25 × 16 = 50 × 8 = 100 × 4 = 400</span>']) +
      sim('g5-s301', S.s301, L, m) + tip('Careful when the digits make a 0 themselves: <span class="math">50 × 600</span> → <span class="math">5 × 6 = 30</span>, plus 3 zeros → 30 000 (four zeros in the answer).')
      : hero('bee', '\'n Korf het 7 000 bye. Ses korwe het <strong>6 × 7 000</strong> bye. Jy kan dit in jou kop uitwerk: <strong>42 000</strong>.') +
      def('Vermenigvuldig met 10, 100, 1 000 en 10 000', 'As jy met 10 vermenigvuldig, skuif elke syfer een plek na links, en \'n 0 vul die ene-plek. Met 100 skuif die syfers twee plekke, met 1 000 drie plekke en met 10 000 vier plekke: <span class="math">7 × 10 = 70</span>, <span class="math">7 × 100 = 700</span>, <span class="math">7 × 1 000 = 7 000</span>, <span class="math">7 × 10 000 = 70 000</span>.') +
      ex('Veelvoude van 10, 100 en 1 000', ['<span class="math">6 × 4 000</span>: <span class="math">6 × 4 = 24</span>, en 4 000 het 3 nulle → <strong>24 000</strong>', '<span class="math">30 × 40</span>: <span class="math">3 × 4 = 12</span>, en daar is altesaam 2 nulle → <strong>1 200</strong>', 'Verdubbel en halveer: <span class="math">25 × 16 = 50 × 8 = 100 × 4 = 400</span>']) +
      sim('g5-s301', S.s301, L, m) + tip('Pas op as die syfers self \'n 0 maak: <span class="math">50 × 600</span> → <span class="math">5 × 6 = 30</span>, plus 3 nulle → 30 000 (vier nulle in die antwoord).');
  },
  qs: [
    { en: '8 × 1 000 = ?', af: '8 × 1 000 = ?', a: '8 000', lv: 'K', h: ['Write 8 and add three zeros.', 'Skryf 8 en sit drie nulle by.'], s: same('8 × 1 000 = 8 000') },
    { en: '9 × 3 000 = ?', af: '9 × 3 000 = ?', a: '27 000', lv: 'R', h: ['9 × 3 = 27', '9 × 3 = 27'], s: same('9 × 3 = 27 → 27 000') },
    { en: '20 × 70 = ?', af: '20 × 70 = ?', a: '1 400', lv: 'R', h: ['2 × 7 = 14, then count the zeros.', '2 × 7 = 14, tel dan die nulle.'], s: same('2 × 7 = 14 → 1 400') },
    { en: '9 × 70 000 = ?', af: '9 × 70 000 = ?', a: '630 000', lv: 'C', h: ['9 × 7 = 63, then add four zeros.', '9 × 7 = 63, sit dan vier nulle by.'], s: same('9 × 7 = 63 → 630 000') },
    { en: 'Which is equal to 40 × 500?', af: 'Watter een is gelyk aan 40 × 500?', o: [['2 000', '20 000', '200 000', '4 500'], ['2 000', '20 000', '200 000', '4 500']], a: 1, lv: 'C', h: ['4 × 5 = 20, and there are three more zeros.', '4 × 5 = 20, en daar is nog drie nulle.'], s: same('4 × 5 = 20 → 20 000') },
    { en: '450 × 10 = ?', af: '450 × 10 = ?', a: '4 500', lv: 'R', h: ['Every digit moves one place to the left.', 'Elke syfer skuif een plek na links.'], s: same('450 × 10 = 4 500') },
    { en: 'Double and halve to work out 45 × 16.', af: 'Verdubbel en halveer om 45 × 16 uit te werk.', a: '720', lv: 'C', h: ['Double 45 and halve 16, then do it again.', 'Verdubbel 45 en halveer 16, en doen dit dan weer.'], s: same('45 × 16 = 90 × 8 = 180 × 4 = 720') },
    { en: 'A box holds 200 pencils. How many pencils are there in 30 boxes?', af: '\'n Doos hou 200 potlode. Hoeveel potlode is daar in 30 dose?', a: '6 000', lv: 'P', h: ['30 × 200', '30 × 200'], s: same('3 × 2 = 6 → 30 × 200 = 6 000') }
  ],
  wb: {
    en: [{ t: 'Calculate.', p: ['7 × 100', '12 × 1 000', '5 × 30 000'], m: [1, 1, 1] },
      { t: 'Calculate.', p: ['40 × 60', '80 × 700', '300 × 300'], m: [1, 1, 1] },
      { t: 'Double and halve to calculate.', p: ['35 × 4', '15 × 18'], m: [2, 2] },
      { t: 'A packet of seeds costs R30. How much do 400 packets cost?', p: [''], m: [2] }],
    af: [{ t: 'Bereken.', p: ['7 × 100', '12 × 1 000', '5 × 30 000'], m: [1, 1, 1] },
      { t: 'Bereken.', p: ['40 × 60', '80 × 700', '300 × 300'], m: [1, 1, 1] },
      { t: 'Verdubbel en halveer om te bereken.', p: ['35 × 4', '15 × 18'], m: [2, 2] },
      { t: '\'n Pakkie saad kos R30. Hoeveel kos 400 pakkies?', p: [''], m: [2] }],
    ans: [['700', '', ''], ['12 000', '', ''], ['150 000', '5 × 3 = 15, then 4 zeros', '5 × 3 = 15, dan 4 nulle'],
      ['2 400', '4 × 6 = 24', '4 × 6 = 24'], ['56 000', '8 × 7 = 56', '8 × 7 = 56'], ['90 000', '3 × 3 = 9, then 4 zeros', '3 × 3 = 9, dan 4 nulle'],
      ['140', '70 × 2', '70 × 2'], ['270', '30 × 9', '30 × 9'],
      ['R12 000', '400 × R30: 4 × 3 = 12', '400 × R30: 4 × 3 = 12']]
  }
});

/* ───────────── 302 Multiples and factors ───────────── */
T.push({
  id: 302, name: { en: 'Multiples and factors', af: 'Veelvoude en faktore' }, full: { en: 'Multiples and factors of 2-digit numbers', af: 'Veelvoude en faktore van 2-syfergetalle' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { task: n => 'Find all the factor pairs of ' + n + '.', ask: c => 'Type a row length and tap Try. ' + c + ' factor pairs are hiding.', range: n => 'Choose a number from 1 to ' + n + '.',
      no: (w, r, left) => 'Rows of ' + w + ' leave ' + left + ' dot' + (left === 1 ? '' : 's') + ' over (red). ' + w + ' is not a factor.',
      yes: (w, h, k) => 'A full rectangle: ' + w + ' × ' + h + '. ' + (k ? k + ' more pair' + (k === 1 ? '' : 's') + ' to find.' : ''),
      all: (n, list) => 'You found them all! The factors of ' + n + ' are <b>' + list + '</b>.' }
      : { task: n => 'Vind al die faktorpare van ' + n + '.', ask: c => 'Tik \'n rylengte en tik op Probeer. ' + c + ' faktorpare is weggesteek.', range: n => 'Kies \'n getal van 1 tot ' + n + '.',
      no: (w, r, left) => 'Rye van ' + w + ' laat ' + left + ' kolletjie' + (left === 1 ? '' : 's') + ' oor (rooi). ' + w + ' is nie \'n faktor nie.',
      yes: (w, h, k) => '\'n Volle reghoek: ' + w + ' × ' + h + '. ' + (k ? 'Nog ' + k + ' paar' + (k === 1 ? '' : 'e') + ' om te vind.' : ''),
      all: (n, list) => 'Jy het hulle almal gevind! Die faktore van ' + n + ' is <b>' + list + '</b>.' };
    const m = `<h4>🎮 ${en ? 'Factor Rectangles' : 'Faktorreghoeke'}</h4><p class="how">${en ? 'Put the dots in rows of the same length. If they make a full rectangle with none left over, the row length is a factor.' : 'Pak die kolletjies in rye van dieselfde lengte. As hulle \'n volle reghoek maak sonder dat een oorbly, is die rylengte \'n faktor.'}</p><p class="g4-big" data-k="task" style="font-size:22px;margin:4px 0"></p><div class="g4-row"><input class="g4-input" data-k="w" inputmode="numeric" aria-label="${en ? 'row length' : 'rylengte'}" style="width:90px"><button class="g4-btn" data-k="try">${en ? 'Try' : 'Probeer'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 60" role="img" aria-label="${en ? 'dots' : 'kolletjies'}"></svg></div><p data-k="found" style="font-size:19px;margin:6px 0;min-height:26px"></p><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('nest-eggs', 'Can 24 eggs be packed in equal rows? In rows of 6, yes: 4 rows. In rows of 5, no: 4 eggs are left over. So 6 is a <strong>factor</strong> of 24, and 5 is not.') +
      def('Multiples and factors', 'The <strong>multiples</strong> of 12 are the answers in the 12 times table: 12, 24, 36, 48, 60, … A <strong>factor</strong> divides into a number with nothing left over. 6 is a factor of 24 because <span class="math">24 ÷ 6 = 4</span>.') +
      ex('Find all the factors of 24 in pairs', ['<span class="math">1 × 24</span>, <span class="math">2 × 12</span>, <span class="math">3 × 8</span>, <span class="math">4 × 6</span>. 5 does not work, and after 4 × 6 the pairs repeat.', 'So the factors of 24 are <strong>1, 2, 3, 4, 6, 8, 12 and 24</strong>.', 'Common multiple: 24 is a multiple of both 6 and 8 (and the smallest one).']) +
      ex('Factors of 16, and common factors of 16 and 24', ['The pairs for 16 are <span class=\"math\">1 × 16</span>, <span class=\"math\">2 × 8</span> and <span class=\"math\">4 × 4</span>. In 4 × 4 the 4 is used twice, but we count it <strong>once</strong>.', 'So 16 has 5 factors: <strong>1, 2, 4, 8 and 16</strong>.', 'A <strong>common factor</strong> is in both lists. The factors of 24 are 1, 2, 3, 4, 6, 8, 12 and 24, so the common factors of 16 and 24 are <strong>1, 2, 4 and 8</strong>.']) +
      sim('g5-s302', S.s302, L, m) + tip('1 is a factor of every number, and every number is a factor (and a multiple) of itself.')
      : hero('nest-eggs', 'Kan 24 eiers in gelyke rye gepak word? In rye van 6, ja: 4 rye. In rye van 5, nee: 4 eiers bly oor. Dus is 6 \'n <strong>faktor</strong> van 24, en 5 nie.') +
      def('Veelvoude en faktore', 'Die <strong>veelvoude</strong> van 12 is die antwoorde in die 12-maaltafel: 12, 24, 36, 48, 60, … \'n <strong>Faktor</strong> deel in \'n getal sonder dat iets oorbly. 6 is \'n faktor van 24, want <span class="math">24 ÷ 6 = 4</span>.') +
      ex('Vind al die faktore van 24 in pare', ['<span class="math">1 × 24</span>, <span class="math">2 × 12</span>, <span class="math">3 × 8</span>, <span class="math">4 × 6</span>. 5 werk nie, en ná 4 × 6 herhaal die pare.', 'Dus is die faktore van 24 <strong>1, 2, 3, 4, 6, 8, 12 en 24</strong>.', 'Gemeenskaplike veelvoud: 24 is \'n veelvoud van sowel 6 as 8 (en die kleinste een).']) +
      ex('Faktore van 16, en gemeenskaplike faktore van 16 en 24', ['Die pare vir 16 is <span class=\"math\">1 × 16</span>, <span class=\"math\">2 × 8</span> en <span class=\"math\">4 × 4</span>. In 4 × 4 word die 4 twee keer gebruik, maar ons tel dit <strong>een keer</strong>.', 'So 16 het 5 faktore: <strong>1, 2, 4, 8 en 16</strong>.', "'n <strong>Gemeenskaplike faktor</strong> is in albei lyste. Die faktore van 24 is 1, 2, 3, 4, 6, 8, 12 en 24, so die gemeenskaplike faktore van 16 en 24 is <strong>1, 2, 4 en 8</strong>."]) +
      sim('g5-s302', S.s302, L, m) + tip('1 is \'n faktor van elke getal, en elke getal is \'n faktor (en \'n veelvoud) van homself.');
  },
  qs: [
    { en: 'Which number is a multiple of 7?', af: 'Watter getal is \'n veelvoud van 7?', o: [['54', '63', '72', '36'], ['54', '63', '72', '36']], a: 1, lv: 'K', h: ['Which one is in the 7 times table?', 'Watter een is in die 7-maaltafel?'], s: same('7 × 9 = 63') },
    { en: 'Write the 4th multiple of 15.', af: 'Skryf die 4de veelvoud van 15.', a: '60', lv: 'R', h: ['15, 30, 45, …', '15, 30, 45, …'], s: same('15 × 4 = 60') },
    { en: 'Which list shows all the factors of 18?', af: 'Watter lys wys al die faktore van 18?', o: [['1, 2, 3, 6, 9, 18', '1, 2, 3, 9, 18', '2, 3, 6, 9', '1, 18'], ['1, 2, 3, 6, 9, 18', '1, 2, 3, 9, 18', '2, 3, 6, 9', '1, 18']], a: 0, lv: 'R', h: ['Find the pairs: 1 × 18, 2 × 9, …', 'Vind die pare: 1 × 18, 2 × 9, …'], s: same('1 × 18; 2 × 9; 3 × 6 → 1, 2, 3, 6, 9, 18') },
    { en: 'How many factors does 36 have?', af: 'Hoeveel faktore het 36?', a: '9', lv: 'C', h: ['6 × 6 = 36: that pair gives only one factor.', '6 × 6 = 36: daardie paar gee net een faktor.'], s: same('1 × 36; 2 × 18; 3 × 12; 4 × 9; 6 × 6 → 1, 2, 3, 4, 6, 9, 12, 18, 36') },
    { en: 'Which number is a factor of 56?', af: 'Watter getal is \'n faktor van 56?', o: [['5', '6', '7', '9'], ['5', '6', '7', '9']], a: 2, lv: 'R', h: ['Which one divides into 56 with nothing left over?', 'Watter een deel in 56 sonder dat iets oorbly?'], s: same('56 ÷ 7 = 8') },
    { en: 'What is the biggest multiple of 9 that is smaller than 100?', af: 'Wat is die grootste veelvoud van 9 wat kleiner as 100 is?', a: '99', lv: 'R', h: ['9 × 11 = ?', '9 × 11 = ?'], s: same('9 × 11 = 99; 9 × 12 = 108 > 100') },
    { en: 'What is the smallest number that is a multiple of both 6 and 9?', af: 'Wat is die kleinste getal wat \'n veelvoud van sowel 6 as 9 is?', a: '18', lv: 'C', h: ['List the multiples of 9 and check which is also in the 6 times table.', 'Lys die veelvoude van 9 en kyk watter een ook in die 6-maaltafel is.'], s: same('9, 18 → 18 = 6 × 3') },
    { en: 'Thabo has 48 sweets. He wants to put the same number of sweets in each bag, with none left over. Which bag size works?', af: 'Thabo het 48 lekkers. Hy wil dieselfde getal lekkers in elke sakkie sit, sonder dat een oorbly. Watter sakkiegrootte werk?', o: [['5 sweets', '7 sweets', '9 sweets', '12 sweets'], ['5 lekkers', '7 lekkers', '9 lekkers', '12 lekkers']], a: 3, lv: 'P', h: ['The bag size must be a factor of 48.', 'Die sakkiegrootte moet \'n faktor van 48 wees.'], s: same('48 ÷ 12 = 4') }
  ],
  wb: {
    en: [{ t: 'Write the first five multiples of …', p: ['13', '25'], m: [2, 2] },
      { t: 'Write all the factors of …', p: ['30', '45', '64'], m: [2, 2, 2] },
      { t: 'Write all the common factors of 24 and 36.', p: [''], m: [3] },
      { t: 'Is 91 a multiple of 7? Show how you know.', p: [''], m: [2] }],
    af: [{ t: 'Skryf die eerste vyf veelvoude van …', p: ['13', '25'], m: [2, 2] },
      { t: 'Skryf al die faktore van …', p: ['30', '45', '64'], m: [2, 2, 2] },
      { t: 'Skryf al die gemeenskaplike faktore van 24 en 36.', p: [''], m: [3] },
      { t: 'Is 91 \'n veelvoud van 7? Wys hoe jy weet.', p: [''], m: [2] }],
    ans: [['13; 26; 39; 52; 65', '', ''], ['25; 50; 75; 100; 125', '', ''],
      ['1; 2; 3; 5; 6; 10; 15; 30', 'pairs 1 × 30, 2 × 15, 3 × 10, 5 × 6', 'pare 1 × 30, 2 × 15, 3 × 10, 5 × 6'], ['1; 3; 5; 9; 15; 45', 'pairs 1 × 45, 3 × 15, 5 × 9', 'pare 1 × 45, 3 × 15, 5 × 9'], ['1; 2; 4; 8; 16; 32; 64', 'pairs 1 × 64, 2 × 32, 4 × 16, 8 × 8', 'pare 1 × 64, 2 × 32, 4 × 16, 8 × 8'],
      ['1; 2; 3; 4; 6; 12', 'factors in both lists', 'faktore in albei lyste'],
      ['91 = 7 × 13', 'yes: 91 ÷ 7 = 13 with nothing left over', 'ja: 91 ÷ 7 = 13 sonder dat iets oorbly']]
  }
});

/* ───────────── 303 Multiplying 2-digit by 2-digit numbers ───────────── */
T.push({
  id: 303, name: { en: '2-digit × 2-digit', af: '2-syfer × 2-syfer' }, full: { en: 'Multiplying 2-digit by 2-digit numbers', af: 'Vermenigvuldig 2-syfer- met 2-syfergetalle' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { part: 'part', ask: 'Fill in all four parts, then the total, and tap Check.', part1: (x, y, v) => 'Check that part: ' + x + ' × ' + y + ' = ' + v + '.', tot: (sum, v) => 'The parts are right. Now add them: ' + sum + ' = ' + v + '.', good: (a, b, sum, v) => 'Correct! ' + a + ' × ' + b + ' = ' + sum + ' = <b>' + v + '</b>.' }
      : { part: 'deel', ask: 'Vul al vier dele in, dan die totaal, en tik op Toets.', part1: (x, y, v) => 'Kyk weer na daardie deel: ' + x + ' × ' + y + ' = ' + v + '.', tot: (sum, v) => 'Die dele is reg. Tel hulle nou op: ' + sum + ' = ' + v + '.', good: (a, b, sum, v) => 'Reg! ' + a + ' × ' + b + ' = ' + sum + ' = <b>' + v + '</b>.' };
    const m = `<h4>🎮 ${en ? 'Area Model' : 'Oppervlakmodel'}</h4><p class="how">${en ? 'Each number is split into tens and units. Multiply to fill each part of the rectangle, then add the four parts.' : 'Elke getal is opgebreek in tiene en ene. Vermenigvuldig om elke deel van die reghoek in te vul en tel dan die vier dele op.'}</p><div class="g4-big" data-k="task" style="font-size:28px"></div><div class="g4-stage" data-k="svg" style="padding:10px 6px"></div><div class="g4-row"><span style="font-size:20px">${en ? 'Total' : 'Totaal'} =</span><input class="g4-input" data-k="total" inputmode="numeric" aria-label="${en ? 'total' : 'totaal'}"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const box = `<table style="border-collapse:collapse;margin:8px 0;font-size:18px;text-align:center" aria-label="34 × 26"><tr><th></th><th style="padding:4px 10px">30</th><th style="padding:4px 10px">4</th></tr><tr><th style="padding:4px 8px">20</th><td style="border:2px solid #9ed43c;padding:12px 18px">600</td><td style="border:2px solid #9ed43c;padding:12px 14px">80</td></tr><tr><th style="padding:4px 8px">6</th><td style="border:2px solid #9ed43c;padding:8px 18px">180</td><td style="border:2px solid #9ed43c;padding:8px 14px">24</td></tr></table>`;
    return en ? hero('sa-flag', 'A school hall has 34 rows with 26 chairs in each row. How many chairs? Split the numbers into <strong>tens and units</strong> and multiply the parts.') +
      ex('The area model: 34 × 26', [box, '<span class="math">600 + 180 + 80 + 24 = 884</span>']) +
      ex('Breaking down one number (the distributive property)', ['<span class="math">34 × 26 = 34 × 20 + 34 × 6 = 680 + 204 = 884</span>']) +
      def('Properties that help', 'Order does not matter: <span class="math">26 × 34 = 34 × 26</span>. Group cleverly: <span class="math">2 × 37 × 5 = 37 × (2 × 5) = 37 × 10 = 370</span>. Multiplying by 1 changes nothing: <span class="math">1 × 58 = 58</span>.') +
      sim('g5-s303', S.s303, L, m) + tip('Estimate first: 34 × 26 is about 30 × 30 = 900, so 884 makes sense.')
      : hero('sa-flag', '\'n Skoolsaal het 34 rye met 26 stoele in elke ry. Hoeveel stoele? Breek die getalle op in <strong>tiene en ene</strong> en vermenigvuldig die dele.') +
      ex('Die oppervlakmodel: 34 × 26', [box, '<span class="math">600 + 180 + 80 + 24 = 884</span>']) +
      ex('Breek een getal op (die distributiewe eienskap)', ['<span class="math">34 × 26 = 34 × 20 + 34 × 6 = 680 + 204 = 884</span>']) +
      def('Eienskappe wat help', 'Die volgorde maak nie saak nie: <span class="math">26 × 34 = 34 × 26</span>. Groepeer slim: <span class="math">2 × 37 × 5 = 37 × (2 × 5) = 37 × 10 = 370</span>. As jy met 1 vermenigvuldig, verander niks: <span class="math">1 × 58 = 58</span>.') +
      sim('g5-s303', S.s303, L, m) + tip('Skat eers: 34 × 26 is omtrent 30 × 30 = 900, so 884 maak sin.');
  },
  qs: [
    { en: '23 × 12 = ?', af: '23 × 12 = ?', a: '276', lv: 'R', h: ['23 × 10 + 23 × 2', '23 × 10 + 23 × 2'], s: same('230 + 46 = 276') },
    { en: '43 × 27 = ?', af: '43 × 27 = ?', a: '1 161', lv: 'R', h: ['Split into 40 + 3 and 20 + 7.', 'Breek op in 40 + 3 en 20 + 7.'], s: same('800 + 280 + 60 + 21 = 1 161') },
    { en: '45 × 30 = ?', af: '45 × 30 = ?', a: '1 350', lv: 'R', h: ['45 × 3, then × 10.', '45 × 3, dan × 10.'], s: same('45 × 3 = 135; 135 × 10 = 1 350') },
    { en: 'Which shows 47 × 23 broken down correctly?', af: 'Watter een wys 47 × 23 korrek opgebreek?', o: [['47 × 20 + 47 × 3', '47 × 20 + 3', '40 × 20 + 7 × 3', '47 + 20 × 3'], ['47 × 20 + 47 × 3', '47 × 20 + 3', '40 × 20 + 7 × 3', '47 + 20 × 3']], a: 0, lv: 'K', h: ['Both parts of 23 must be multiplied by 47.', 'Albei dele van 23 moet met 47 vermenigvuldig word.'], s: same('47 × 23 = 47 × 20 + 47 × 3 = 940 + 141 = 1 081') },
    { en: '68 × 54 = ?', af: '68 × 54 = ?', a: '3 672', lv: 'C', h: ['Use four parts: 60 × 50, 8 × 50, 60 × 4, 8 × 4.', 'Gebruik vier dele: 60 × 50, 8 × 50, 60 × 4, 8 × 4.'], s: same('3 000 + 400 + 240 + 32 = 3 672') },
    { en: '5 × 64 × 2 = ?', af: '5 × 64 × 2 = ?', a: '640', lv: 'C', h: ['Multiply 5 × 2 first.', 'Vermenigvuldig eers 5 × 2.'], s: same('5 × 2 = 10; 64 × 10 = 640') },
    { en: 'Which is the best estimate for 49 × 31?', af: 'Watter een is die beste skatting vir 49 × 31?', o: [['about 150', 'about 1 500', 'about 15 000', 'about 800'], ['omtrent 150', 'omtrent 1 500', 'omtrent 15 000', 'omtrent 800']], a: 1, lv: 'R', h: ['Round both numbers to the nearest 10.', 'Rond albei getalle af tot die naaste 10.'], s: same('50 × 30 = 1 500 (49 × 31 = 1 519)') },
    { en: 'A bus has 52 seats. How many people can 24 of these buses carry?', af: '\'n Bus het 52 sitplekke. Hoeveel mense kan 24 van hierdie busse vervoer?', a: '1 248', lv: 'P', h: ['52 × 24', '52 × 24'], s: same('52 × 20 = 1 040; 52 × 4 = 208; 1 040 + 208 = 1 248') }
  ],
  wb: {
    en: [{ t: 'Calculate. Use the area model or break down one number.', p: ['24 × 13', '56 × 32', '79 × 45'], m: [2, 3, 3] },
      { t: 'Multiply in a clever order.', p: ['5 × 43 × 2', '25 × 17 × 4'], m: [2, 2] },
      { t: 'A theatre has 36 rows with 28 seats in each row. How many seats are there?', p: [''], m: [3] }],
    af: [{ t: 'Bereken. Gebruik die oppervlakmodel of breek een getal op.', p: ['24 × 13', '56 × 32', '79 × 45'], m: [2, 3, 3] },
      { t: 'Vermenigvuldig in \'n slim volgorde.', p: ['5 × 43 × 2', '25 × 17 × 4'], m: [2, 2] },
      { t: '\'n Teater het 36 rye met 28 sitplekke in elke ry. Hoeveel sitplekke is daar?', p: [''], m: [3] }],
    ans: [['312', '240 + 72', '240 + 72'], ['1 792', '1 500 + 180 + 100 + 12', '1 500 + 180 + 100 + 12'], ['3 555', '2 800 + 360 + 350 + 45', '2 800 + 360 + 350 + 45'],
      ['430', '43 × (5 × 2) = 43 × 10', '43 × (5 × 2) = 43 × 10'], ['1 700', '17 × (25 × 4) = 17 × 100', '17 × (25 × 4) = 17 × 100'],
      ['1 008', '36 × 28 = 600 + 120 + 240 + 48', '36 × 28 = 600 + 120 + 240 + 48']]
  }
});

/* ───────────── 304 Dividing 3-digit by 1-digit numbers ───────────── */
T.push({
  id: 304, name: { en: 'Division with remainders', af: 'Deling met res' }, full: { en: 'Dividing 3-digit by 1-digit numbers', af: 'Deel 3-syfer- deur 1-syfergetalle' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: d => 'Take away chunks of ' + d + ' until less than ' + d + ' is left. Big chunks are quicker!', big: (c, r) => 'You cannot take away ' + c + ': only ' + r + ' is left. Try a smaller chunk.',
      more: (r, qu) => r + ' left. You have taken away ' + qu + ' groups so far.', done: (n, d, qu, r) => 'Done! ' + n + ' ÷ ' + d + ' = <b>' + qu + (r ? ' remainder ' + r : '') + '</b>. Check: ' + qu + ' × ' + d + (r ? ' + ' + r : '') + ' = ' + n + ' ✓' }
      : { ask: d => 'Trek stukke van ' + d + ' af totdat minder as ' + d + ' oorbly. Groot stukke is vinniger!', big: (c, r) => 'Jy kan nie ' + c + ' aftrek nie: net ' + r + ' is oor. Probeer \'n kleiner stuk.',
      more: (r, qu) => r + ' oor. Jy het tot dusver ' + qu + ' groepe afgetrek.', done: (n, d, qu, r) => 'Klaar! ' + n + ' ÷ ' + d + ' = <b>' + qu + (r ? ' res ' + r : '') + '</b>. Kontroleer: ' + qu + ' × ' + d + (r ? ' + ' + r : '') + ' = ' + n + ' ✓' };
    const m = `<h4>🎮 ${en ? 'Chunk It' : 'Kap Dit Op'}</h4><p class="how">${en ? 'Division is taking away equal groups. Take away big chunks first (100 groups, 10 groups, …).' : 'Deling is om gelyke groepe weg te neem. Trek eers groot stukke af (100 groepe, 10 groepe, …).'}</p><div class="g4-big" data-k="task" style="font-size:28px"></div><p style="font-size:18px;margin:6px 0">${en ? 'Left' : 'Oor'}: <span class="g4-big" data-k="left" style="font-size:26px;color:#d9f99d"></span></p><div class="g4-row" data-k="pad"></div><ul class="g4-steps" data-k="hist"></ul><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('pap-bowl', 'A cook has 157 rolls to pack into bags of 4. How many full bags, and how many rolls are left? Divide: <strong>157 ÷ 4</strong>.') +
      ex('Divide by taking away chunks: 157 ÷ 4', ['<span class="math">4 × 30 = 120</span>, and <span class="math">157 − 120 = 37</span>', '<span class="math">4 × 9 = 36</span>, and <span class="math">37 − 36 = 1</span>', '<span class="math">30 + 9 = 39</span>, so <span class="math">157 ÷ 4 = 39</span> remainder <strong>1</strong>']) +
      ex('Break down the number: 648 ÷ 6', ['<span class="math">600 ÷ 6 = 100</span> and <span class="math">48 ÷ 6 = 8</span>', '<span class="math">100 + 8 = 108</span>']) +
      def('Check with multiplication', 'Multiply the answer by the number you divided by, then add the remainder: <span class="math">39 × 4 + 1 = 156 + 1 = 157</span> ✓. The remainder must always be <strong>smaller</strong> than the number you divide by.') +
      sim('g5-s304', S.s304, L, m) + tip('Multiplication and division undo each other: if 23 × 3 = 69, then 69 ÷ 3 = 23.')
      : hero('pap-bowl', '\'n Kok het 157 rolletjies om in sakkies van 4 te pak. Hoeveel vol sakkies, en hoeveel rolletjies bly oor? Deel: <strong>157 ÷ 4</strong>.') +
      ex('Deel deur stukke af te trek: 157 ÷ 4', ['<span class="math">4 × 30 = 120</span>, en <span class="math">157 − 120 = 37</span>', '<span class="math">4 × 9 = 36</span>, en <span class="math">37 − 36 = 1</span>', '<span class="math">30 + 9 = 39</span>, dus <span class="math">157 ÷ 4 = 39</span> res <strong>1</strong>']) +
      ex('Breek die getal op: 648 ÷ 6', ['<span class="math">600 ÷ 6 = 100</span> en <span class="math">48 ÷ 6 = 8</span>', '<span class="math">100 + 8 = 108</span>']) +
      def('Kontroleer met vermenigvuldiging', 'Vermenigvuldig die antwoord met die getal waardeur jy gedeel het en tel dan die res by: <span class="math">39 × 4 + 1 = 156 + 1 = 157</span> ✓. Die res moet altyd <strong>kleiner</strong> wees as die getal waardeur jy deel.') +
      sim('g5-s304', S.s304, L, m) + tip('Vermenigvuldiging en deling maak mekaar ongedaan: as 23 × 3 = 69, dan is 69 ÷ 3 = 23.');
  },
  qs: [
    { en: '856 ÷ 8 = ?', af: '856 ÷ 8 = ?', a: '107', lv: 'R', h: ['800 ÷ 8 and 56 ÷ 8', '800 ÷ 8 en 56 ÷ 8'], s: same('100 + 7 = 107') },
    { en: '96 ÷ 4 = ?', af: '96 ÷ 4 = ?', a: '24', lv: 'K', h: ['80 ÷ 4 and 16 ÷ 4', '80 ÷ 4 en 16 ÷ 4'], s: same('20 + 4 = 24') },
    { en: '193 ÷ 5 = ?', af: '193 ÷ 5 = ?', o: [['38 remainder 3', '37 remainder 8', '38', '39 remainder 2'], ['38 res 3', '37 res 8', '38', '39 res 2']], a: 0, lv: 'R', h: ['5 × 38 = 190', '5 × 38 = 190'], s: [['5 × 38 = 190 and 193 − 190 = 3. (A remainder of 8 is too big: it is more than 5.)'], ['5 × 38 = 190 en 193 − 190 = 3. (\'n Res van 8 is te groot: dit is meer as 5.)']] },
    { en: '735 ÷ 5 = ?', af: '735 ÷ 5 = ?', a: '147', lv: 'R', h: ['700 ÷ 5 and 35 ÷ 5', '700 ÷ 5 en 35 ÷ 5'], s: same('140 + 7 = 147') },
    { en: 'What is the remainder when 500 is divided by 7?', af: 'Wat is die res as 500 deur 7 gedeel word?', a: '3', lv: 'C', h: ['7 × 70 = 490. How much is left?', '7 × 70 = 490. Hoeveel bly oor?'], s: same('7 × 71 = 497; 500 − 497 = 3') },
    { en: 'Which calculation checks that 253 ÷ 8 = 31 remainder 5?', af: 'Watter berekening kontroleer dat 253 ÷ 8 = 31 res 5?', o: [['31 × 8 + 5', '31 × 5 + 8', '253 × 8 + 5', '31 + 8 + 5'], ['31 × 8 + 5', '31 × 5 + 8', '253 × 8 + 5', '31 + 8 + 5']], a: 0, lv: 'C', h: ['Multiply the answer by the divisor, then add the remainder.', 'Vermenigvuldig die antwoord met die deler en tel dan die res by.'], s: same('31 × 8 = 248; 248 + 5 = 253 ✓') },
    { en: '□ ÷ 9 = 64. What is □?', af: '□ ÷ 9 = 64. Wat is □?', a: '576', lv: 'C', h: ['Undo the division: multiply.', 'Maak die deling ongedaan: vermenigvuldig.'], s: same('64 × 9 = 576') },
    { en: '345 learners are shared equally among 3 buses. How many learners are in each bus?', af: '345 leerders word gelykop tussen 3 busse verdeel. Hoeveel leerders is in elke bus?', a: '115', lv: 'P', h: ['345 ÷ 3', '345 ÷ 3'], s: same('300 ÷ 3 = 100; 45 ÷ 3 = 15; 100 + 15 = 115') }
  ],
  wb: {
    en: [{ t: 'Calculate.', p: ['84 ÷ 7', '456 ÷ 3', '924 ÷ 4'], m: [1, 2, 2] },
      { t: 'Calculate. Write the answer and the remainder, and check by multiplying.', p: ['179 ÷ 5', '638 ÷ 9'], m: [3, 3] },
      { t: 'Ayanda says 412 ÷ 6 = 68 remainder 4. Check her answer by multiplying.', p: [''], m: [2] }],
    af: [{ t: 'Bereken.', p: ['84 ÷ 7', '456 ÷ 3', '924 ÷ 4'], m: [1, 2, 2] },
      { t: 'Bereken. Skryf die antwoord en die res, en kontroleer deur te vermenigvuldig.', p: ['179 ÷ 5', '638 ÷ 9'], m: [3, 3] },
      { t: 'Ayanda sê 412 ÷ 6 = 68 res 4. Kontroleer haar antwoord deur te vermenigvuldig.', p: [''], m: [2] }],
    ans: [['12', '', ''], ['152', '300 ÷ 3 + 150 ÷ 3 + 6 ÷ 3', '300 ÷ 3 + 150 ÷ 3 + 6 ÷ 3'], ['231', '800 ÷ 4 + 120 ÷ 4 + 4 ÷ 4', '800 ÷ 4 + 120 ÷ 4 + 4 ÷ 4'],
      ['5 × 35 + 4 = 179', '35 remainder 4', '35 res 4'], ['9 × 70 + 8 = 638', '70 remainder 8', '70 res 8'],
      ['6 × 68 + 4 = 412', 'she is right', 'sy is reg']]
  }
});

/* ───────────── 305 Solving multiplication and division problems ───────────── */
T.push({
  id: 305, name: { en: 'Word problems', af: 'Woordprobleme' }, full: { en: 'Solving multiplication and division problems', af: 'Vermenigvuldiging- en delingsprobleme oplos' },
  body: lang => {
    const en = lang === 'en';
    const items = en ? [
      { kind: 'up', t: '{n} learners go on an outing. Each minibus takes {k} learners. How many minibuses are needed?', n: [40, 130], k: [8, 15] },
      { kind: 'up', t: 'A class needs {n} pencils. Pencils come in packets of {k}. How many packets must the class buy?', n: [30, 99], k: [6, 12] },
      { kind: 'down', t: 'A baker has {n} eggs and packs them in boxes of {k}. How many boxes can she fill?', n: [40, 150], k: [6, 12] },
      { kind: 'down', t: 'A ribbon is {n} cm long. How many pieces of {k} cm can be cut from it?', n: [50, 200], k: [6, 15] },
      { kind: 'left', t: '{n} sweets are shared equally among {k} children. How many sweets are left over?', n: [40, 150], k: [3, 9] }]
      : [
      { kind: 'up', t: '{n} leerders gaan op \'n uitstappie. Elke minibus neem {k} leerders. Hoeveel minibusse is nodig?', n: [40, 130], k: [8, 15] },
      { kind: 'up', t: '\'n Klas het {n} potlode nodig. Potlode kom in pakkies van {k}. Hoeveel pakkies moet die klas koop?', n: [30, 99], k: [6, 12] },
      { kind: 'down', t: '\'n Bakker het {n} eiers en pak hulle in houers van {k}. Hoeveel houers kan sy volmaak?', n: [40, 150], k: [6, 12] },
      { kind: 'down', t: '\'n Lint is {n} cm lank. Hoeveel stukke van {k} cm kan daaruit gesny word?', n: [50, 200], k: [6, 15] },
      { kind: 'left', t: '{n} lekkers word gelykop tussen {k} kinders verdeel. Hoeveel lekkers bly oor?', n: [40, 150], k: [3, 9] }];
    const L = en ? { items, ask: 'Type your answer and tap Check. Think: what does the remainder mean here?',
      res: (ok, kind, n, k, qu, r, ans) => (ok ? 'Correct! ' : 'Not quite. ') + n + ' ÷ ' + k + ' = ' + qu + ' remainder ' + r + '. ' + (kind === 'up' ? 'The ' + r + ' left over still count, so you need one more: round <b>up</b> to ' + ans + '.' : kind === 'down' ? 'The ' + r + ' left over are not enough for another one, so the answer is <b>' + ans + '</b>.' : 'The question asks for the remainder: <b>' + ans + '</b>.') }
      : { items, ask: 'Tik jou antwoord en tik op Toets. Dink: wat beteken die res hier?',
      res: (ok, kind, n, k, qu, r, ans) => (ok ? 'Reg! ' : 'Nie heeltemal nie. ') + n + ' ÷ ' + k + ' = ' + qu + ' res ' + r + '. ' + (kind === 'up' ? 'Die ' + r + ' wat oorbly, tel ook, so jy het nog een nodig: rond <b>op</b> na ' + ans + '.' : kind === 'down' ? 'Die ' + r + ' wat oorbly, is nie genoeg vir nog een nie, so die antwoord is <b>' + ans + '</b>.' : 'Die vraag vra vir die res: <b>' + ans + '</b>.') };
    const m = `<h4>🎮 ${en ? 'What About the Remainder?' : 'Wat van die Res?'}</h4><p class="how">${en ? 'In real life a remainder can mean "one more", "ignore it" or "that is the answer". Read carefully!' : 'In die werklike lewe kan \'n res beteken "nog een", "ignoreer dit" of "dit is die antwoord". Lees mooi!'}</p><p data-k="task" style="font-size:20px;line-height:1.5;margin:6px 0"></p><div class="g4-row"><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${en ? 'answer' : 'antwoord'}"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('car', 'Word problems ask you to choose the operation. Are you <strong>sharing</strong>, making <strong>groups</strong>, working with a <strong>rate</strong> (price per item) or a <strong>ratio</strong>?') +
      ex('Problem types', ['Sharing: 6 learners share 96 sweets equally → <span class="math">96 ÷ 6 = 16</span> each.', 'Grouping: 32 sweets go into bags of 4 → <span class="math">32 ÷ 4 = 8</span> bags.', 'Rate: apples cost R4 each, so 75 apples cost <span class="math">75 × R4 = R300</span>.', 'Ratio: for every 2 boys there are 3 girls. With 12 boys (6 groups of 2) there are <span class="math">6 × 3 = 18</span> girls.']) +
      def('What does the remainder mean?', '50 learners, 12 per minibus: <span class="math">50 ÷ 12 = 4</span> remainder 2. The 2 learners also need a seat, so you need <strong>5</strong> minibuses. But 50 eggs in boxes of 12 fill only <strong>4</strong> boxes.') +
      sim('g5-s305', S.s305, L, m) + tip('After you calculate, read the question again and ask: does my answer make sense in real life?')
      : hero('car', 'Woordprobleme vra dat jy die bewerking kies. <strong>Deel</strong> jy, maak jy <strong>groepe</strong>, werk jy met \'n <strong>koers</strong> (prys per item) of \'n <strong>verhouding</strong>?') +
      ex('Soorte probleme', ['Deel: 6 leerders deel 96 lekkers gelykop → <span class="math">96 ÷ 6 = 16</span> elk.', 'Groepeer: 32 lekkers gaan in sakkies van 4 → <span class="math">32 ÷ 4 = 8</span> sakkies.', 'Koers: appels kos R4 elk, so 75 appels kos <span class="math">75 × R4 = R300</span>.', 'Verhouding: vir elke 2 seuns is daar 3 dogters. Met 12 seuns (6 groepe van 2) is daar <span class="math">6 × 3 = 18</span> dogters.']) +
      def('Wat beteken die res?', '50 leerders, 12 per minibus: <span class="math">50 ÷ 12 = 4</span> res 2. Die 2 leerders het ook \'n sitplek nodig, so jy het <strong>5</strong> minibusse nodig. Maar 50 eiers in houers van 12 maak net <strong>4</strong> houers vol.') +
      sim('g5-s305', S.s305, L, m) + tip('Nadat jy bereken het, lees die vraag weer en vra: maak my antwoord in die werklike lewe sin?');
  },
  qs: [
    { en: '7 learners share 98 sweets equally. How many sweets does each learner get?', af: '7 leerders deel 98 lekkers gelykop. Hoeveel lekkers kry elke leerder?', a: '14', lv: 'R', h: ['Sharing means divide.', 'Deel beteken deel (÷).'], s: same('98 ÷ 7 = 14') },
    { en: 'Oranges cost R6 each. How much do 45 oranges cost?', af: 'Lemoene kos R6 elk. Hoeveel kos 45 lemoene?', a: 'R270', lv: 'R', h: ['45 × R6', '45 × R6'], s: same('45 × 6 = 270 → R270') },
    { en: '80 learners go on a trip. A minibus takes 15 learners. How many minibuses are needed?', af: '80 leerders gaan op \'n uitstappie. \'n Minibus neem 15 leerders. Hoeveel minibusse is nodig?', o: [['5', '6', '7', '2'], ['5', '6', '7', '2']], a: 1, lv: 'C', h: ['80 ÷ 15 has a remainder. Do those learners stay at home?', '80 ÷ 15 het \'n res. Bly daardie leerders by die huis?'], s: [['80 ÷ 15 = 5 remainder 5. The 5 learners need another minibus: 6.'], ['80 ÷ 15 = 5 res 5. Die 5 leerders het nog \'n minibus nodig: 6.']] },
    { en: 'A farmer packs 250 eggs into trays of 30. How many full trays can he pack?', af: '\'n Boer pak 250 eiers in kartonne van 30. Hoeveel vol kartonne kan hy pak?', a: '8', lv: 'C', h: ['30 × 8 = 240', '30 × 8 = 240'], s: [['250 ÷ 30 = 8 remainder 10. The 10 eggs left over do not fill a tray: 8 full trays.'], ['250 ÷ 30 = 8 res 10. Die 10 eiers wat oorbly, maak nie \'n karton vol nie: 8 vol kartonne.']] },
    { en: 'A car uses 1 litre of petrol for every 12 km. How many kilometres can it travel on 35 litres?', af: '\'n Motor gebruik 1 liter petrol vir elke 12 km. Hoeveel kilometer kan dit met 35 liter ry?', a: '420', lv: 'R', h: ['Each litre gives 12 km: 35 × 12.', 'Elke liter gee 12 km: 35 × 12.'], s: same('35 × 12 = 350 + 70 = 420 km') },
    { en: 'In a class there are 4 girls for every 3 boys. There are 15 boys. How many girls are there?', af: 'In \'n klas is daar 4 dogters vir elke 3 seuns. Daar is 15 seuns. Hoeveel dogters is daar?', a: '20', lv: 'C', h: ['How many groups of 3 boys are there?', 'Hoeveel groepe van 3 seuns is daar?'], s: same('15 ÷ 3 = 5; 5 × 4 = 20') },
    { en: 'A rope 156 m long is cut into 4 equal pieces. How many metres long is each piece?', af: '\'n Tou van 156 m word in 4 gelyke stukke gesny. Hoeveel meter lank is elke stuk?', a: '39', lv: 'R', h: ['156 ÷ 4', '156 ÷ 4'], s: same('120 ÷ 4 = 30; 36 ÷ 4 = 9; 30 + 9 = 39 m') },
    { en: 'Lebo saves R35 every week. How many weeks will it take her to save R420?', af: 'Lebo spaar elke week R35. Hoeveel weke sal dit haar neem om R420 te spaar?', a: '12', lv: 'P', h: ['How many R35s make R420?', 'Hoeveel keer R35 maak R420?'], s: same('R35 × 10 = R350; R35 × 2 = R70; 10 + 2 = 12') }
  ],
  wb: {
    en: [{ t: 'A baker bakes 144 rolls and packs them in bags of 6. How many bags does she fill?', p: [''], m: [2] },
      { t: 'Concert tickets cost R45 each. How much do 23 tickets cost?', p: [''], m: [3] },
      { t: '230 learners must sit at tables of 8. How many tables are needed? Explain what you did with the remainder.', p: [''], m: [3] },
      { t: 'A recipe uses 3 cups of flour for every 1 cup of sugar. How many cups of flour are needed with 7 cups of sugar?', p: [''], m: [2] }],
    af: [{ t: '\'n Bakker bak 144 rolletjies en pak hulle in sakkies van 6. Hoeveel sakkies maak sy vol?', p: [''], m: [2] },
      { t: 'Konsertkaartjies kos R45 elk. Hoeveel kos 23 kaartjies?', p: [''], m: [3] },
      { t: '230 leerders moet by tafels van 8 sit. Hoeveel tafels is nodig? Verduidelik wat jy met die res gedoen het.', p: [''], m: [3] },
      { t: '\'n Resep gebruik 3 koppies meel vir elke 1 koppie suiker. Hoeveel koppies meel is nodig by 7 koppies suiker?', p: [''], m: [2] }],
    ans: [['24', '144 ÷ 6', '144 ÷ 6'], ['R1 035', '23 × R45 = R900 + R135', '23 × R45 = R900 + R135'],
      ['29', '230 ÷ 8 = 28 remainder 6; the 6 learners need one more table', '230 ÷ 8 = 28 res 6; die 6 leerders het nog een tafel nodig'],
      ['21', 'cups of flour: 7 × 3', 'koppies meel: 7 × 3']]
  }
});

writeChapter(3, { en: 'Multiplication and Division', af: 'Vermenigvuldiging en Deling' }, T, process.argv[2] || OUT_DEFAULT);
