// Grade 5 Math Magician, Chapter 1: Whole numbers (one bilingual source).
// Run: node scripts/math-gr5/gen_ch1.js   (writes math-magician/gr5/ch1.js, ch1.af.js, ch1.help.js)
// CAPS 2011 Gr 5 (Terms 1-4, 1.1 Whole numbers): count forwards and backwards (to at least 10 000, later 6 digits),
// place value to 6 digits, order and compare, odd and even numbers, rounding off to the nearest 5, 10, 100 and 1 000.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch1.js');
const T = [];
const same = s => [[s], [s]];
const COLS = { en: ['HTh', 'TTh', 'Th', 'H', 'T', 'U'], af: ['HD', 'TD', 'D', 'H', 'T', 'E'] };
const NAMES = {
  en: ['hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'units'],
  af: ['honderdduisende', 'tienduisende', 'duisende', 'honderde', 'tiene', 'ene']
};
const chart = (lang, digits) => `<table class="g4-chart" style="border-spacing:3px"><tr>${COLS[lang].map(c => `<th>${c}</th>`).join('')}</tr><tr>${digits.split('').map(d => `<td style="min-width:0;padding:4px 8px;font-size:24px">${d}</td>`).join('')}</tr></table>`;

/* ───────────── 101 Counting forwards and backwards ───────────── */
T.push({
  id: 101, name: { en: 'Counting on and back', af: 'Aan- en terugtel' }, full: { en: 'Counting forwards and backwards', af: 'Vorentoe en agtertoe tel' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { inS: s => 'in ' + s + 's', fwd: 'Forwards', back: 'Backwards', box: 'missing number',
      ask: (s, d) => 'Count ' + (d > 0 ? 'forwards' : 'backwards') + ' in ' + s + 's. Type the two missing numbers, then tap Check.',
      good: (s, d) => 'Correct! Every jump ' + (d > 0 ? 'adds' : 'takes away') + ' ' + s + '. Pick another interval or tap New one.',
      bad: (s, d) => 'Not yet: the red box is wrong. Every jump ' + (d > 0 ? 'adds' : 'takes away') + ' ' + s + '. Work from the number just before the box.' }
      : { inS: s => 'in ' + s + 'e', fwd: 'Vorentoe', back: 'Agtertoe', box: 'ontbrekende getal',
      ask: (s, d) => 'Tel ' + (d > 0 ? 'vorentoe' : 'agtertoe') + ' in ' + s + 'e. Tik die twee ontbrekende getalle en tik dan op Toets.',
      good: (s, d) => 'Reg! Elke sprong ' + (d > 0 ? 'tel ' + s + ' by' : 'trek ' + s + ' af') + '. Kies nog \'n interval of tik op Nog een.',
      bad: (s, d) => 'Nog nie: die rooi blokkie is verkeerd. Elke sprong ' + (d > 0 ? 'tel ' + s + ' by' : 'trek ' + s + ' af') + '. Werk van die getal net voor die blokkie.' };
    const m = `<h4>🎮 ${en ? 'Skip-count Trail' : 'Spring-tel-roete'}</h4><p class="how">${en ? 'Choose an interval and a direction. Fill in the missing numbers on the trail.' : 'Kies \'n interval en \'n rigting. Vul die ontbrekende getalle op die roete in.'}</p><div class="g4-row" data-k="steps"></div><div class="g4-row" data-k="dir"></div><div class="g4-row" data-k="trail" style="gap:6px"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('child', 'Big numbers are small steps put together. In Grade 5 we count forwards and backwards in <strong>25s, 50s, 100s, 1 000s</strong> and more, and we can start on any number.') +
      def('Counting in intervals', 'The <strong>interval</strong> is the size of each jump. Counting forwards adds the interval every time. Counting backwards takes it away every time.') +
      ex('Worked examples', ['Count in 25s from 1 340: <span class="math">1 340; 1 365; 1 390; 1 415; 1 440</span>', 'Count back in 100s from 10 250: <span class="math">10 250; 10 150; 10 050; 9 950; 9 850</span>', 'Count in 1 000s from 97 380: <span class="math">97 380; 98 380; 99 380; 100 380</span>. The thousands digit goes up by 1 each time, and after 9 it carries over into the ten thousands.']) +
      sim('g5-s101', S.s101, L, m) + tip('When you count in 100s, only the hundreds digit changes (and sometimes the thousands). Watch that one place and the rest stays the same.')
      : hero('child', 'Groot getalle is klein treetjies wat bymekaargesit word. In Graad 5 tel ons vorentoe en agtertoe in <strong>25e, 50e, 100e, 1 000e</strong> en meer, en ons kan by enige getal begin.') +
      def('Tel in intervalle', 'Die <strong>interval</strong> is die grootte van elke sprong. As jy vorentoe tel, tel jy elke keer die interval by. As jy agtertoe tel, trek jy dit elke keer af.') +
      ex('Uitgewerkte voorbeelde', ['Tel in 25e vanaf 1 340: <span class="math">1 340; 1 365; 1 390; 1 415; 1 440</span>', 'Tel terug in 100e vanaf 10 250: <span class="math">10 250; 10 150; 10 050; 9 950; 9 850</span>', 'Tel in 1 000e vanaf 97 380: <span class="math">97 380; 98 380; 99 380; 100 380</span>. Die duisende-syfer word elke keer 1 meer, en ná 9 dra dit oor na die tienduisende.']) +
      sim('g5-s101', S.s101, L, m) + tip('As jy in 100e tel, verander net die honderde-syfer (en soms die duisende). Hou daardie plek dop; die res bly dieselfde.');
  },
  qs: [
    { en: 'Count in 25s: 2 450; 2 475; 2 500; … What number comes next?', af: 'Tel in 25e: 2 450; 2 475; 2 500; … Watter getal kom volgende?', a: '2 525', lv: 'R', h: ['Add 25 to 2 500.', 'Tel 25 by 2 500.'], s: same('2 500 + 25 = 2 525') },
    { en: 'Count back in 100s: 10 230; 10 130; 10 030; … What number comes next?', af: 'Tel terug in 100e: 10 230; 10 130; 10 030; … Watter getal kom volgende?', a: '9 930', lv: 'C', h: ['Take 100 away from 10 030. You go below 10 000.', 'Trek 100 af van 10 030. Jy gaan onder 10 000.'], s: same('10 030 − 100 = 9 930') },
    { en: 'Which interval is used? 48 600; 49 100; 49 600; 50 100', af: 'Watter interval word gebruik? 48 600; 49 100; 49 600; 50 100', o: [['50', '100', '500', '1 000'], ['50', '100', '500', '1 000']], a: 2, lv: 'K', h: ['Subtract two numbers next to each other.', 'Trek twee getalle langs mekaar van mekaar af.'], s: same('49 100 − 48 600 = 500') },
    { en: 'Count in 1 000s from 96 450. 96 450 is the 1st number. What is the 5th number?', af: 'Tel in 1 000e vanaf 96 450. 96 450 is die 1ste getal. Wat is die 5de getal?', a: '100 450', lv: 'C', h: ['There are 4 jumps from the 1st number to the 5th.', 'Daar is 4 spronge van die 1ste getal tot die 5de.'], s: same('96 450; 97 450; 98 450; 99 450; 100 450') },
    { en: 'Count back in 50s: 3 120; 3 070; 3 020; … What number comes next?', af: 'Tel terug in 50e: 3 120; 3 070; 3 020; … Watter getal kom volgende?', a: '2 970', lv: 'R', h: ['Take 50 away from 3 020.', 'Trek 50 af van 3 020.'], s: same('3 020 − 50 = 2 970') },
    { en: 'Lerato counts in 250s from 1 000. Which of these numbers will she say?', af: 'Lerato tel in 250e vanaf 1 000. Watter een van hierdie getalle sal sy sê?', o: [['2 350', '2 500', '2 650', '2 800'], ['2 350', '2 500', '2 650', '2 800']], a: 1, lv: 'C', h: ['Keep adding 250: 1 000; 1 250; 1 500; …', 'Hou aan om 250 by te tel: 1 000; 1 250; 1 500; …'], s: same('1 000; 1 250; 1 500; 1 750; 2 000; 2 250; 2 500') },
    { en: 'Fill in the missing number: 145 000; 155 000; …; 175 000', af: 'Vul die ontbrekende getal in: 145 000; 155 000; …; 175 000', a: '165 000', lv: 'R', h: ['The numbers go up in 10 000s.', 'Die getalle gaan op in 10 000e.'], s: same('155 000 + 10 000 = 165 000') },
    { en: 'A school collects 25 cans every day. On Monday morning it already has 1 480 cans. How many cans will it have after 4 days?', af: '\'n Skool samel elke dag 25 blikkies in. Maandagoggend het hy reeds 1 480 blikkies. Hoeveel blikkies sal hy ná 4 dae hê?', a: '1 580', lv: 'P', h: ['Count on in 25s four times from 1 480.', 'Tel vier keer in 25e aan vanaf 1 480.'], s: same('1 480; 1 505; 1 530; 1 555; 1 580') }
  ],
  wb: {
    en: [{ t: 'Count forwards. Write the next three numbers.', p: ['In 25s: 3 875; 3 900; …', 'In 50s: 12 960; 13 010; …', 'In 1 000s: 98 205; 99 205; …'], m: [2, 2, 2] },
      { t: 'Count backwards. Write the next three numbers.', p: ['In 100s: 10 420; 10 320; …', 'In 10 000s: 245 300; 235 300; …'], m: [2, 2] },
      { t: 'Fill in the missing numbers.', p: ['4 750; …; 5 250; …; 5 750', '600 000; 590 000; …; …; 560 000'], m: [2, 2] },
      { t: 'A farmer packs 250 oranges into each crate. Count in 250s to find how many oranges there are in 7 crates.', p: [''], m: [2] }],
    af: [{ t: 'Tel vorentoe. Skryf die volgende drie getalle.', p: ['In 25e: 3 875; 3 900; …', 'In 50e: 12 960; 13 010; …', 'In 1 000e: 98 205; 99 205; …'], m: [2, 2, 2] },
      { t: 'Tel agtertoe. Skryf die volgende drie getalle.', p: ['In 100e: 10 420; 10 320; …', 'In 10 000e: 245 300; 235 300; …'], m: [2, 2] },
      { t: 'Vul die ontbrekende getalle in.', p: ['4 750; …; 5 250; …; 5 750', '600 000; 590 000; …; …; 560 000'], m: [2, 2] },
      { t: '\'n Boer pak 250 lemoene in elke krat. Tel in 250e om uit te vind hoeveel lemoene daar in 7 kratte is.', p: [''], m: [2] }],
    ans: [['3 925; 3 950; 3 975', '+25 each time', '+25 elke keer'], ['13 060; 13 110; 13 160', '+50 each time', '+50 elke keer'], ['100 205; 101 205; 102 205', '+1 000; 99 205 + 1 000 = 100 205', '+1 000; 99 205 + 1 000 = 100 205'],
      ['10 220; 10 120; 10 020', '−100 each time', '−100 elke keer'], ['225 300; 215 300; 205 300', '−10 000 each time', '−10 000 elke keer'],
      ['5 000; 5 500', 'the interval is 250', 'die interval is 250'], ['580 000; 570 000', 'the interval is 10 000 (backwards)', 'die interval is 10 000 (agtertoe)'],
      ['1 750', 'oranges: 250; 500; 750; 1 000; 1 250; 1 500; 1 750', 'lemoene: 250; 500; 750; 1 000; 1 250; 1 500; 1 750']]
  }
});

/* ───────────── 102 Place value to 6 digits ───────────── */
T.push({
  id: 102, name: { en: 'Place value', af: 'Plekwaarde' }, full: { en: 'Place value of 6-digit numbers', af: 'Plekwaarde van 6-syfergetalle' },
  body: lang => {
    const en = lang === 'en';
    const L = { cols: COLS[lang], names: NAMES[lang], ...(en ? { up: 'one more', dn: 'one less', ask: 'Build this number in the chart with ▲ and ▼, then tap Check.',
      good: n => 'Yes! You built <b>' + n + '</b>. Every digit is in the right place.',
      bad: (p, have, need) => 'Look at the <b>' + p + '</b>: you have ' + have + ', but the number needs ' + need + '.' }
      : { up: 'een meer', dn: 'een minder', ask: 'Bou hierdie getal in die tabel met ▲ en ▼ en tik dan op Toets.',
      good: n => 'Ja! Jy het <b>' + n + '</b> gebou. Elke syfer is op die regte plek.',
      bad: (p, have, need) => 'Kyk na die <b>' + p + '</b>: jy het ' + have + ', maar die getal het ' + need + ' nodig.' }) };
    const m = `<h4>🎮 ${en ? 'Number Builder' : 'Getalbouer'}</h4><p class="how">${en ? 'Build the number below. The parts may be mixed up, so put each one in its own place.' : 'Bou die getal hieronder. Die dele kan deurmekaar wees, so sit elkeen op sy eie plek.'}</p><div class="g4-big" data-k="target" style="font-size:22px"></div><div data-k="grid" style="margin:10px 0;overflow-x:auto"></div><p data-k="live" style="font-size:18px;margin:6px 0"></p><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('elephant', 'A 6-digit number such as <strong>427 315</strong> is big enough to count every person in a big city. Each digit has a <strong>place</strong> and a <strong>value</strong>.') +
      def('Place and value', 'The places, from the right, are units (U), tens (T), hundreds (H), thousands (Th), ten thousands (TTh) and hundred thousands (HTh). In 427 315 the 4 is in the hundred thousands place, so its value is <strong>400 000</strong>.' + chart('en', '427315')) +
      ex('Expanded notation and number names', ['<span class="math">427 315 = 400 000 + 20 000 + 7 000 + 300 + 10 + 5</span>', 'In words: four hundred and twenty-seven thousand, three hundred and fifteen.', '<span class="math">305 060 = 300 000 + 5 000 + 60</span>. A 0 keeps an empty place, so the other digits stay in their places.']) +
      ex('The biggest and the smallest number with the digits 7, 0, 3, 8, 1 and 4', ['Biggest: put the biggest digit first, then the next biggest each time: <strong>874 310</strong>.', 'Smallest: a number may not start with 0, so start with the smallest digit that is not 0: 1.', 'Then write the 0, and the other digits from small to big: <strong>103 478</strong>.']) +
      sim('g5-s102', S.s102, L, m) + tip('Write big numbers with a space between groups of three digits, counting from the right: 427 315, not 427315.')
      : hero('elephant', '\'n 6-syfergetal soos <strong>427 315</strong> is groot genoeg om elke mens in \'n groot stad te tel. Elke syfer het \'n <strong>plek</strong> en \'n <strong>waarde</strong>.') +
      def('Plek en waarde', 'Die plekke, van regs af, is ene (E), tiene (T), honderde (H), duisende (D), tienduisende (TD) en honderdduisende (HD). In 427 315 is die 4 op die honderdduisende-plek, so sy waarde is <strong>400 000</strong>.' + chart('af', '427315')) +
      ex('Uitgebreide notasie en getalname', ['<span class="math">427 315 = 400 000 + 20 000 + 7 000 + 300 + 10 + 5</span>', 'In woorde: vierhonderd sewe-en-twintigduisend driehonderd en vyftien.', '<span class="math">305 060 = 300 000 + 5 000 + 60</span>. \'n 0 hou \'n leë plek oop, sodat die ander syfers op hulle plekke bly.']) +
      ex('Die grootste en die kleinste getal met die syfers 7, 0, 3, 8, 1 en 4', ['Grootste: sit die grootste syfer eerste, en dan elke keer die volgende grootste: <strong>874 310</strong>.', "Kleinste: 'n getal mag nie met 0 begin nie, so begin met die kleinste syfer wat nie 0 is nie: 1.", 'Skryf dan die 0, en die ander syfers van klein na groot: <strong>103 478</strong>.']) +
      sim('g5-s102', S.s102, L, m) + tip('Skryf groot getalle met \'n spasie tussen groepe van drie syfers, van regs af getel: 427 315, nie 427315 nie.');
  },
  qs: [
    { en: 'What is the value of the digit 6 in 263 418?', af: 'Wat is die waarde van die syfer 6 in 263 418?', o: [['6', '600', '6 000', '60 000'], ['6', '600', '6 000', '60 000']], a: 3, lv: 'K', h: ['The 6 is the second digit from the left.', 'Die 6 is die tweede syfer van links.'], s: [['The 6 is in the ten thousands place, so it is worth 60 000.'], ['Die 6 is op die tienduisende-plek, so dit is 60 000 werd.']] },
    { en: 'Write 504 236 in expanded notation.', af: 'Skryf 504 236 in uitgebreide notasie.', a: '500 000 + 4 000 + 200 + 30 + 6', lv: 'R', h: ['Write the value of each digit that is not 0, joined by +.', 'Skryf die waarde van elke syfer wat nie 0 is nie, met + tussenin.'], s: same('504 236 = 500 000 + 4 000 + 200 + 30 + 6') },
    { en: 'Write as a number: 300 000 + 70 000 + 900 + 4', af: 'Skryf as een getal: 300 000 + 70 000 + 900 + 4', a: '370 904', lv: 'R', h: ['There are no thousands and no tens: write 0 in those places.', 'Daar is geen duisende en geen tiene nie: skryf 0 op daardie plekke.'], s: [['3 HTh, 7 TTh, 0 Th, 9 H, 0 T, 4 U → 370 904'], ['3 HD, 7 TD, 0 D, 9 H, 0 T, 4 E → 370 904']] },
    { en: 'In which place is the 8 in 182 507?', af: 'Op watter plek is die 8 in 182 507?', o: [['hundred thousands', 'ten thousands', 'thousands', 'hundreds'], ['honderdduisende', 'tienduisende', 'duisende', 'honderde']], a: 1, lv: 'K', h: ['Count the places from the right: U, T, H, Th, TTh, HTh.', 'Tel die plekke van regs af: E, T, H, D, TD, HD.'], s: [['182 507: the 8 is the 5th digit from the right, the ten thousands place (80 000).'], ['182 507: die 8 is die 5de syfer van regs, die tienduisende-plek (80 000).']] },
    { en: 'What number is 10 000 more than 295 640?', af: 'Watter getal is 10 000 meer as 295 640?', a: '305 640', lv: 'C', h: ['The ten thousands digit goes up by 1. 9 + 1 = 10, so carry into the hundred thousands.', 'Die tienduisende-syfer word 1 meer. 9 + 1 = 10, so dra oor na die honderdduisende.'], s: same('295 640 + 10 000 = 305 640') },
    { en: 'Use each of the digits 3, 9, 0, 5, 1 and 7 once. Write the biggest 6-digit number you can make.', af: 'Gebruik elkeen van die syfers 3, 9, 0, 5, 1 en 7 een keer. Skryf die grootste 6-syfergetal wat jy kan maak.', a: '975 310', lv: 'C', h: ['Put the biggest digit in the biggest place.', 'Sit die grootste syfer op die grootste plek.'], s: [['Order the digits from biggest to smallest: 9, 7, 5, 3, 1, 0 → 975 310.'], ['Orden die syfers van grootste na kleinste: 9, 7, 5, 3, 1, 0 → 975 310.']] },
    { en: 'Which number has 2 hundred thousands, 6 thousands and 4 tens, and nothing else?', af: 'Watter getal het 2 honderdduisende, 6 duisende en 4 tiene, en niks anders nie?', o: [['260 040', '206 040', '206 400', '200 640'], ['260 040', '206 040', '206 400', '200 640']], a: 1, lv: 'R', h: ['Put a 0 in every empty place.', 'Sit \'n 0 op elke leë plek.'], s: same('200 000 + 6 000 + 40 = 206 040') },
    { en: 'A town has 145 380 people. Then 10 000 people move in and 100 people move away. How many people live in the town now?', af: '\'n Dorp het 145 380 mense. Dan trek 10 000 mense in en 100 mense trek weg. Hoeveel mense woon nou in die dorp?', a: '155 280', lv: 'P', h: ['Add 10 000 (ten thousands digit +1), then subtract 100 (hundreds digit −1).', 'Tel 10 000 by (tienduisende-syfer +1) en trek dan 100 af (honderde-syfer −1).'], s: same('145 380 + 10 000 = 155 380; 155 380 − 100 = 155 280') }
  ],
  wb: {
    en: [{ t: 'Write the value of the underlined digit.', p: ['<u>7</u>45 120', '3<u>8</u>2 004', '60<u>9</u> 315'], m: [1, 1, 1] },
      { t: 'Write in expanded notation.', p: ['436 205', '780 090'], m: [2, 2] },
      { t: 'Write as one number.', p: ['500 000 + 20 000 + 3 000 + 40 + 1', '900 000 + 6 000 + 7'], m: [1, 1] },
      { t: 'Use each of the digits 4, 0, 8, 2, 6 and 5 once.', p: ['Make the biggest possible number.', 'Make the smallest possible 6-digit number. (It may not start with 0.)'], m: [2, 2] }],
    af: [{ t: 'Skryf die waarde van die onderstreepte syfer.', p: ['<u>7</u>45 120', '3<u>8</u>2 004', '60<u>9</u> 315'], m: [1, 1, 1] },
      { t: 'Skryf in uitgebreide notasie.', p: ['436 205', '780 090'], m: [2, 2] },
      { t: 'Skryf as een getal.', p: ['500 000 + 20 000 + 3 000 + 40 + 1', '900 000 + 6 000 + 7'], m: [1, 1] },
      { t: 'Gebruik elkeen van die syfers 4, 0, 8, 2, 6 en 5 een keer.', p: ['Maak die grootste moontlike getal.', 'Maak die kleinste moontlike 6-syfergetal. (Dit mag nie met 0 begin nie.)'], m: [2, 2] }],
    ans: [['700 000', 'hundred thousands place', 'honderdduisende-plek'], ['80 000', 'ten thousands place', 'tienduisende-plek'], ['9 000', 'thousands place', 'duisende-plek'],
      ['400 000 + 30 000 + 6 000 + 200 + 5', 'no tens', 'geen tiene'], ['700 000 + 80 000 + 90', 'no thousands, hundreds or units', 'geen duisende, honderde of ene'],
      ['523 041', 'no hundreds: write 0', 'geen honderde: skryf 0'], ['906 007', 'zeros in the TTh, H and T places', 'nulle op die TD-, H- en T-plekke'],
      ['865 420', 'digits from biggest to smallest', 'syfers van grootste na kleinste'], ['204 568', 'smallest non-zero digit first, then 0, then the rest from small to big', 'kleinste syfer wat nie 0 is nie eerste, dan 0, dan die res van klein na groot']]
  }
});

/* ───────────── 103 Comparing and ordering ───────────── */
T.push({
  id: 103, name: { en: 'Compare and order', af: 'Vergelyk en orden' }, full: { en: 'Comparing and ordering numbers', af: 'Getalle vergelyk en orden' },
  body: lang => {
    const en = lang === 'en';
    const L = { names: NAMES[lang], ...(en ? { askSmall: 'Tap the numbers from <b>smallest</b> to <b>biggest</b>.', askBig: 'Tap the numbers from <b>biggest</b> to <b>smallest</b>.', next: 'Good. Which one comes next?', good: 'All in order. Well done!',
      why: (right, tapped, place, dr, dt, small) => 'Not yet. Compare ' + right + ' and ' + tapped + ': they first differ in the <b>' + place + '</b> place, where ' + dr + (small ? ' &lt; ' : ' &gt; ') + dt + '. So ' + right + ' comes first.' }
      : { askSmall: 'Tik die getalle van <b>kleinste</b> na <b>grootste</b>.', askBig: 'Tik die getalle van <b>grootste</b> na <b>kleinste</b>.', next: 'Goed. Watter een kom volgende?', good: 'Alles in volgorde. Mooi so!',
      why: (right, tapped, place, dr, dt, small) => 'Nog nie. Vergelyk ' + right + ' en ' + tapped + ': hulle verskil eerste op die <b>' + place + '</b>-plek, waar ' + dr + (small ? ' &lt; ' : ' &gt; ') + dt + '. Dus kom ' + right + ' eerste.' }) };
    const m = `<h4>🎮 ${en ? 'Line Them Up' : 'Sit Hulle in Volgorde'}</h4><p class="how">${en ? 'These numbers look alike! Compare them place by place, from the left.' : 'Hierdie getalle lyk amper dieselfde! Vergelyk hulle plek vir plek, van links af.'}</p><div class="g4-row" data-k="pool"></div><p class="g4-big" data-k="done" style="font-size:22px;min-height:34px;margin:6px 0"></p><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const line = `<svg viewBox="0 0 400 100" role="img" aria-label="${en ? 'number line' : 'getallelyn'} 1 340 – 1 350" style="width:100%;max-width:440px;display:block;margin:8px 0"><line x1="20" y1="40" x2="380" y2="40" stroke="currentColor" stroke-width="2.5"/>${[...Array(11)].map((_, k) => `<line x1="${40 + k * 32}" y1="${k % 5 ? 33 : 26}" x2="${40 + k * 32}" y2="${k % 5 ? 47 : 54}" stroke="currentColor" stroke-width="2"/>`).join('')}<text x="40" y="84" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">1 340</text><text x="200" y="84" text-anchor="middle" fill="#9ed43c" font-size="22" font-weight="800">1 345</text><text x="360" y="84" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">1 350</text><circle cx="200" cy="40" r="7" fill="#9ed43c"/></svg>`;
    return en ? hero('giraffe', 'Which is bigger: 345 210 or 354 120? Line up the digits and compare them place by place, starting on the <strong>left</strong>.') +
      def('Comparing numbers', 'Compare the digits from the biggest place. The first place where the digits differ decides which number is bigger. Write <strong>&gt;</strong> (is greater than), <strong>&lt;</strong> (is less than) or <strong>=</strong> (is equal to).') +
      ex('Worked examples', ['345 210 and 354 120: the hundred thousands are both 3. In the ten thousands, 4 &lt; 5, so <span class="math">345 210 &lt; 354 120</span>.', 'A whole number with more digits is bigger: <span class="math">99 999 &lt; 100 000</span>.', 'Halfway between 1 340 and 1 350 is <strong>1 345</strong>:' + line]) +
      sim('g5-s103', S.s103, L, m) + tip('The open side of &lt; and &gt; always faces the bigger number: 7 889 &lt; 7 898.')
      : hero('giraffe', 'Watter een is groter: 345 210 of 354 120? Sit die syfers onder mekaar en vergelyk hulle plek vir plek, van <strong>links</strong> af.') +
      def('Getalle vergelyk', 'Vergelyk die syfers van die grootste plek af. Die eerste plek waar die syfers verskil, besluit watter getal groter is. Skryf <strong>&gt;</strong> (is groter as), <strong>&lt;</strong> (is kleiner as) of <strong>=</strong> (is gelyk aan).') +
      ex('Uitgewerkte voorbeelde', ['345 210 en 354 120: die honderdduisende is albei 3. By die tienduisende is 4 &lt; 5, so <span class="math">345 210 &lt; 354 120</span>.', '\'n Heelgetal met meer syfers is groter: <span class="math">99 999 &lt; 100 000</span>.', 'Halfpad tussen 1 340 en 1 350 is <strong>1 345</strong>:' + line]) +
      sim('g5-s103', S.s103, L, m) + tip('Die oop kant van &lt; en &gt; wys altyd na die groter getal: 7 889 &lt; 7 898.');
  },
  qs: [
    { en: 'Choose the sign: 7 889 ☐ 7 898', af: 'Kies die teken: 7 889 ☐ 7 898', o: [['<', '>', '='], ['<', '>', '=']], a: 0, lv: 'K', h: ['Thousands and hundreds are the same. Compare the tens.', 'Duisende en honderde is dieselfde. Vergelyk die tiene.'], s: [['Tens: 8 < 9, so 7 889 < 7 898.'], ['Tiene: 8 < 9, so 7 889 < 7 898.']] },
    { en: 'Choose the sign: 41 090 ☐ 5 190', af: 'Kies die teken: 41 090 ☐ 5 190', o: [['<', '>', '='], ['<', '>', '=']], a: 1, lv: 'R', h: ['Count the digits first.', 'Tel eers die syfers.'], s: [['41 090 has 5 digits and 5 190 has only 4, so 41 090 > 5 190.'], ['41 090 het 5 syfers en 5 190 net 4, so 41 090 > 5 190.']] },
    { en: 'Which number is the biggest?', af: 'Watter getal is die grootste?', o: [['508 340', '580 034', '508 430', '580 304'], ['508 340', '580 034', '508 430', '580 304']], a: 3, lv: 'R', h: ['All start with 5. Compare the ten thousands, then the next places.', 'Almal begin met 5. Vergelyk die tienduisende en dan die volgende plekke.'], s: [['580 034 and 580 304 both have 8 ten thousands; then hundreds: 3 > 0 → 580 304'], ['580 034 en 580 304 het albei 8 tienduisende; dan honderde: 3 > 0 → 580 304']] },
    { en: 'Which list goes from smallest to biggest?', af: 'Watter lys gaan van kleinste na grootste?', o: [['23 450; 23 540; 24 350', '23 540; 23 450; 24 350', '24 350; 23 540; 23 450', '23 450; 24 350; 23 540'], ['23 450; 23 540; 24 350', '23 540; 23 450; 24 350', '24 350; 23 540; 23 450', '23 450; 24 350; 23 540']], a: 0, lv: 'R', h: ['24 350 has the most thousands, so it is the biggest.', '24 350 het die meeste duisende, so dit is die grootste.'], s: same('23 450 < 23 540 < 24 350') },
    { en: 'Which number is halfway between 2 780 and 2 790?', af: 'Watter getal is halfpad tussen 2 780 en 2 790?', a: '2 785', lv: 'K', h: ['The gap is 10. Half of 10 is 5.', 'Die gaping is 10. Die helfte van 10 is 5.'], s: same('2 780 + 5 = 2 785') },
    { en: 'Which number is halfway between 45 000 and 46 000?', af: 'Watter getal is halfpad tussen 45 000 en 46 000?', a: '45 500', lv: 'C', h: ['The gap is 1 000. Half of 1 000 is 500.', 'Die gaping is 1 000. Die helfte van 1 000 is 500.'], s: same('45 000 + 500 = 45 500') },
    { en: 'Write the smallest 6-digit number.', af: 'Skryf die kleinste 6-syfergetal.', a: '100 000', lv: 'C', h: ['It cannot start with 0. Make every other digit as small as possible.', 'Dit kan nie met 0 begin nie. Maak elke ander syfer so klein as moontlik.'], s: same('99 999 + 1 = 100 000') },
    { en: 'Three schools collected cans: Oak School 12 450, Pine School 12 405 and Elm School 12 540. Which school collected the most?', af: 'Drie skole het blikkies ingesamel: Eikskool 12 450, Denneskool 12 405 en Olmskool 12 540. Watter skool het die meeste ingesamel?', o: [['Oak School', 'Pine School', 'Elm School'], ['Eikskool', 'Denneskool', 'Olmskool']], a: 2, lv: 'P', h: ['Ten thousands and thousands are the same. Compare the hundreds.', 'Tienduisende en duisende is dieselfde. Vergelyk die honderde.'], s: [['Hundreds: 5 > 4, so 12 540 is the most: Elm School.'], ['Honderde: 5 > 4, so 12 540 is die meeste: Olmskool.']] }
  ],
  wb: {
    en: [{ t: 'Fill in &lt;, &gt; or =.', p: ['45 302 ☐ 45 320', '199 999 ☐ 200 000', '600 600 ☐ 600 060', '80 000 + 7 ☐ 80 007'], m: [1, 1, 1, 1] },
      { t: 'Arrange from smallest to biggest: 34 125; 31 425; 34 215; 32 145', p: [''], m: [2] },
      { t: 'Arrange from biggest to smallest: 708 900; 780 090; 709 800; 780 900', p: [''], m: [2] },
      { t: 'Which number is halfway between …', p: ['2 460 and 2 470?', '13 000 and 14 000?', '250 000 and 260 000?'], m: [1, 1, 1] }],
    af: [{ t: 'Vul &lt;, &gt; of = in.', p: ['45 302 ☐ 45 320', '199 999 ☐ 200 000', '600 600 ☐ 600 060', '80 000 + 7 ☐ 80 007'], m: [1, 1, 1, 1] },
      { t: 'Rangskik van kleinste na grootste: 34 125; 31 425; 34 215; 32 145', p: [''], m: [2] },
      { t: 'Rangskik van grootste na kleinste: 708 900; 780 090; 709 800; 780 900', p: [''], m: [2] },
      { t: 'Watter getal is halfpad tussen …', p: ['2 460 en 2 470?', '13 000 en 14 000?', '250 000 en 260 000?'], m: [1, 1, 1] }],
    ans: [['<', 'tens: 0 < 2', 'tiene: 0 < 2'], ['<', '6 digits each; 1 < 2 in the HTh', 'albei 6 syfers; 1 < 2 by die HD'], ['>', 'hundreds: 6 > 0', 'honderde: 6 > 0'], ['=', '80 000 + 7 = 80 007', '80 000 + 7 = 80 007'],
      ['31 425; 32 145; 34 125; 34 215', 'compare thousands, then hundreds', 'vergelyk duisende, dan honderde'],
      ['780 900; 780 090; 709 800; 708 900', 'compare TTh, then hundreds', 'vergelyk TD, dan honderde'],
      ['2 465', 'half of 10 is 5', 'die helfte van 10 is 5'], ['13 500', 'half of 1 000 is 500', 'die helfte van 1 000 is 500'], ['255 000', 'half of 10 000 is 5 000', 'die helfte van 10 000 is 5 000']]
  }
});

/* ───────────── 104 Rounding off ───────────── */
T.push({
  id: 104, name: { en: 'Rounding off', af: 'Afronding' }, full: { en: 'Rounding off to the nearest 5, 10, 100 and 1 000', af: 'Afrond tot die naaste 5, 10, 100 en 1 000' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { toB: b => 'nearest ' + b, half: 'halfway', ask: (n, b) => 'Round <b>' + n + '</b> to the nearest ' + b + '. Tap the number it rounds to.',
      res: (ok, n, b, r, half) => (ok ? 'Correct! ' : 'Not quite. ') + n + ' rounds to <b>' + r + '</b>' + (half ? ': it is exactly halfway, and halfway always rounds <b>up</b>.' : ': it is closer to ' + r + ' on the number line.') }
      : { toB: b => 'naaste ' + b, half: 'halfpad', ask: (n, b) => 'Rond <b>' + n + '</b> af tot die naaste ' + b + '. Tik die getal waarna dit afrond.',
      res: (ok, n, b, r, half) => (ok ? 'Reg! ' : 'Nie heeltemal nie. ') + n + ' rond af na <b>' + r + '</b>' + (half ? ': dit is presies halfpad, en halfpad rond altyd <b>op</b>.' : ': dit is nader aan ' + r + ' op die getallelyn.') };
    const m = `<h4>🎮 ${en ? 'Round It' : 'Rond Dit Af'}</h4><p class="how">${en ? 'The green dot shows the number. Which end of the line is it closer to?' : 'Die groen kolletjie wys die getal. Na watter kant van die lyn is dit nader?'}</p><div class="g4-row" data-k="bases"></div><div class="g4-stage"><svg viewBox="0 36 400 144" style="max-width:520px" data-k="svg" role="img" aria-label="${en ? 'number line' : 'getallelyn'}"></svg></div><div class="g4-row" data-k="pick"></div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('car', 'A newspaper says "about 2 000 cars" came to the show. The real number was 1 968. Rounding off gives a friendly number that is <strong>close enough</strong>.') +
      def('How to round off', 'Find the two multiples the number lies between. Choose the one that is <strong>closer</strong>. If the number is exactly halfway, round <strong>up</strong>.') +
      ex('Worked examples', ['Round 1 968 to the nearest 1 000: it lies between 1 000 and 2 000 and is closer to 2 000 → <strong>2 000</strong>.', 'Round 4 350 to the nearest 100: it is exactly halfway between 4 300 and 4 400, so round up → <strong>4 400</strong>.', 'Round 6 284 to the nearest 10: it lies between 6 280 and 6 290 and is closer to 6 280 → <strong>6 280</strong>.', 'Round 237 to the nearest 5: it lies between 235 and 240 and is closer to 235 → <strong>235</strong>.']) +
      ex('Rounding up past a 9: 49 970 to the nearest 100', ['The number lies between 49 900 and the next hundred. A hundred more than 49 900 is 50 000.', '49 970 is closer to 50 000, so the answer is <strong>50 000</strong>. The thousands and ten thousands digits change too!']) +
      sim('g5-s104', S.s104, L, m) + tip('Shortcut for 10, 100 and 1 000: look at the digit just to the right of the place you round to. 0 to 4 rounds down; 5 to 9 rounds up.')
      : hero('car', '\'n Koerant sê "omtrent 2 000 motors" het na die skou gekom. Die regte getal was 1 968. Afronding gee \'n maklike getal wat <strong>naby genoeg</strong> is.') +
      def('Hoe om af te rond', 'Vind die twee veelvoude waartussen die getal lê. Kies die een wat <strong>nader</strong> is. As die getal presies halfpad is, rond <strong>op</strong>.') +
      ex('Uitgewerkte voorbeelde', ['Rond 1 968 af tot die naaste 1 000: dit lê tussen 1 000 en 2 000 en is nader aan 2 000 → <strong>2 000</strong>.', 'Rond 4 350 af tot die naaste 100: dit is presies halfpad tussen 4 300 en 4 400, so rond op → <strong>4 400</strong>.', 'Rond 6 284 af tot die naaste 10: dit lê tussen 6 280 en 6 290 en is nader aan 6 280 → <strong>6 280</strong>.', 'Rond 237 af tot die naaste 5: dit lê tussen 235 en 240 en is nader aan 235 → <strong>235</strong>.']) +
      ex("Rond op verby 'n 9: 49 970 tot die naaste 100", ["Die getal lê tussen 49 900 en die volgende honderd. 'n Honderd meer as 49 900 is 50 000.", '49 970 is nader aan 50 000, so die antwoord is <strong>50 000</strong>. Die duisende- en tienduisende-syfers verander ook!']) +
      sim('g5-s104', S.s104, L, m) + tip('Kortpad vir 10, 100 en 1 000: kyk na die syfer net regs van die plek waartoe jy afrond. 0 tot 4 rond af; 5 tot 9 rond op.');
  },
  qs: [
    { en: 'Round 7 348 to the nearest 10.', af: 'Rond 7 348 af tot die naaste 10.', a: '7 350', lv: 'R', h: ['It lies between 7 340 and 7 350.', 'Dit lê tussen 7 340 en 7 350.'], s: [['Units digit 8 → round up: 7 350.'], ['Ene-syfer 8 → rond op: 7 350.']] },
    { en: 'Round 8 650 to the nearest 100.', af: 'Rond 8 650 af tot die naaste 100.', a: '8 700', lv: 'R', h: ['8 650 is exactly halfway between 8 600 and 8 700.', '8 650 is presies halfpad tussen 8 600 en 8 700.'], s: [['Halfway rounds up: 8 700.'], ['Halfpad rond op: 8 700.']] },
    { en: 'Round 17 499 to the nearest 1 000.', af: 'Rond 17 499 af tot die naaste 1 000.', a: '17 000', lv: 'C', h: ['Look only at the hundreds digit.', 'Kyk net na die honderde-syfer.'], s: [['Hundreds digit 4 → round down: 17 000. (17 499 is just below halfway, 17 500.)'], ['Honderde-syfer 4 → rond af: 17 000. (17 499 is net onder halfpad, 17 500.)']] },
    { en: 'Round 238 to the nearest 5.', af: 'Rond 238 af tot die naaste 5.', a: '240', lv: 'R', h: ['It lies between 235 and 240.', 'Dit lê tussen 235 en 240.'], s: [['238 is 3 more than 235 and 2 less than 240, so it is closer to 240.'], ['238 is 3 meer as 235 en 2 minder as 240, so dit is nader aan 240.']] },
    { en: 'Which number rounds to 3 500 when you round it to the nearest 100?', af: 'Watter getal rond af na 3 500 as jy dit tot die naaste 100 afrond?', o: [['3 449', '3 451', '3 550', '3 405'], ['3 449', '3 451', '3 550', '3 405']], a: 1, lv: 'C', h: ['Round each option and see which one gives 3 500.', 'Rond elke opsie af en kyk watter een 3 500 gee.'], s: same('3 449 → 3 400; 3 451 → 3 500; 3 550 → 3 600; 3 405 → 3 400') },
    { en: 'Round 99 960 to the nearest 100.', af: 'Rond 99 960 af tot die naaste 100.', a: '100 000', lv: 'C', h: ['It lies between 99 900 and 100 000.', 'Dit lê tussen 99 900 en 100 000.'], s: [['Tens digit 6 → round up: 99 900 + 100 = 100 000.'], ['Tiene-syfer 6 → rond op: 99 900 + 100 = 100 000.']] },
    { en: 'Round 1 247 to the nearest 5.', af: 'Rond 1 247 af tot die naaste 5.', o: [['1 240', '1 245', '1 250', '1 200'], ['1 240', '1 245', '1 250', '1 200']], a: 1, lv: 'K', h: ['Multiples of 5 end in 0 or 5. Which one is closest?', 'Veelvoude van 5 eindig op 0 of 5. Watter een is die naaste?'], s: same('1 245 ← 1 247 → 1 250: 2 < 3, so 1 245') },
    { en: 'A shop sold 2 678 loaves of bread in a month. The manager rounds the number to the nearest 100 for her report. What number does she write?', af: '\'n Winkel het in \'n maand 2 678 brode verkoop. Die bestuurder rond die getal af tot die naaste 100 vir haar verslag. Watter getal skryf sy?', a: '2 700', lv: 'P', h: ['It lies between 2 600 and 2 700.', 'Dit lê tussen 2 600 en 2 700.'], s: [['Tens digit 7 → round up: 2 700.'], ['Tiene-syfer 7 → rond op: 2 700.']] }
  ],
  wb: {
    en: [{ t: 'Round off to the nearest 10.', p: ['347', '5 625', '12 098'], m: [1, 1, 1] },
      { t: 'Round off to the nearest 100.', p: ['2 849', '46 950', '9 971'], m: [1, 1, 1] },
      { t: 'Round off to the nearest 1 000.', p: ['4 499', '23 500', '159 815'], m: [1, 1, 1] },
      { t: 'Round off to the nearest 5.', p: ['82', '139', '1 006'], m: [1, 1, 1] },
      { t: 'Estimate: round each number to the nearest 100, then add. 1 285 + 3 912', p: [''], m: [2] }],
    af: [{ t: 'Rond af tot die naaste 10.', p: ['347', '5 625', '12 098'], m: [1, 1, 1] },
      { t: 'Rond af tot die naaste 100.', p: ['2 849', '46 950', '9 971'], m: [1, 1, 1] },
      { t: 'Rond af tot die naaste 1 000.', p: ['4 499', '23 500', '159 815'], m: [1, 1, 1] },
      { t: 'Rond af tot die naaste 5.', p: ['82', '139', '1 006'], m: [1, 1, 1] },
      { t: 'Skat: rond elke getal af tot die naaste 100 en tel dan op. 1 285 + 3 912', p: [''], m: [2] }],
    ans: [['350', '7 → up', '7 → op'], ['5 630', 'halfway → up', 'halfpad → op'], ['12 100', '8 → up', '8 → op'],
      ['2 800', '4 → down', '4 → af'], ['47 000', 'halfway → up', 'halfpad → op'], ['10 000', '7 → up', '7 → op'],
      ['4 000', '4 → down', '4 → af'], ['24 000', 'halfway → up', 'halfpad → op'], ['160 000', '8 → up', '8 → op'],
      ['80', 'closer to 80 than to 85', 'nader aan 80 as aan 85'], ['140', 'closer to 140 than to 135', 'nader aan 140 as aan 135'], ['1 005', 'closer to 1 005 than to 1 010', 'nader aan 1 005 as aan 1 010'],
      ['5 200', '1 300 + 3 900 = 5 200 (exact answer 5 197)', '1 300 + 3 900 = 5 200 (presiese antwoord 5 197)']]
  }
});

/* ───────────── 105 Odd and even numbers ───────────── */
T.push({
  id: 105, name: { en: 'Odd and even', af: 'Onewe en ewe' }, full: { en: 'Odd and even numbers', af: 'Onewe en ewe getalle' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'Odd or even? Decide <b>before</b> you work it out.', score: (a, b) => 'Score: ' + a + ' out of ' + b,
      res: (ok, odd, ao, op, bo) => { const w = x => x ? 'odd' : 'even'; return (ok ? 'Correct! ' : 'Not this time. ') + 'The answer is <b>' + w(odd) + '</b>. Rule: ' + w(ao) + ' ' + op + ' ' + w(bo) + ' = ' + w(odd) + '.'; } }
      : { ask: 'Onewe of ewe? Besluit <b>voordat</b> jy dit uitwerk.', score: (a, b) => 'Telling: ' + a + ' uit ' + b,
      res: (ok, odd, ao, op, bo) => { const w = x => x ? 'onewe' : 'ewe'; return (ok ? 'Reg! ' : 'Nie hierdie keer nie. ') + 'Die antwoord is <b>' + w(odd) + '</b>. Reël: ' + w(ao) + ' ' + op + ' ' + w(bo) + ' = ' + w(odd) + '.'; } };
    const m = `<h4>🎮 ${en ? 'Odd or Even?' : 'Onewe of Ewe?'}</h4><p class="how">${en ? 'Look only at the last digits and use the rules. Then see if you were right.' : 'Kyk net na die laaste syfers en gebruik die reëls. Kyk dan of jy reg was.'}</p><div class="g4-big" data-k="expr" style="min-height:44px"></div><div class="g4-row"><button class="g4-btn" data-p="odd">${en ? 'Odd' : 'Onewe'}</button><button class="g4-btn" data-p="even">${en ? 'Even' : 'Ewe'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div><p data-k="score" style="font-size:16px;opacity:.75;margin:8px 0 0"></p>`;
    return en ? hero('chocolate', 'Can you share 1 000 sweets between two friends with none left over? Yes: 1 000 is <strong>even</strong>. With 999 sweets, one is left over, so 999 is <strong>odd</strong>.') +
      def('Odd or even?', 'An <strong>even</strong> number can be shared into two equal groups. It ends in 0, 2, 4, 6 or 8. An <strong>odd</strong> number always has 1 left over. It ends in 1, 3, 5, 7 or 9. Only the <strong>units digit</strong> matters.') +
      ex('Rules you can trust', ['even + even = even: <span class="math">456 + 222 = 678</span>', 'odd + odd = even: <span class="math">135 + 247 = 382</span>', 'odd + even = odd: <span class="math">351 + 120 = 471</span>', 'odd × odd = odd: <span class="math">15 × 7 = 105</span>. Even × any number = even: <span class="math">24 × 7 = 168</span>']) +
      ex('How many odd numbers are there from 1 to 20?', ['Make pairs: 1 and 2, 3 and 4, 5 and 6, … up to 19 and 20.', 'Every pair has one odd and one even number. There are <span class=\"math\">20 ÷ 2 = 10</span> pairs, so there are <strong>10 odd numbers</strong>.', 'If you stop at 19, you leave out only 20, and 20 is even. There are still 10 odd numbers.']) +
      sim('g5-s105', S.s105, L, m) + tip('To check a big number such as 738 251, look only at the last digit: 1 is odd, so 738 251 is odd.')
      : hero('chocolate', 'Kan jy 1 000 lekkers tussen twee maats deel sonder dat een oorbly? Ja: 1 000 is <strong>ewe</strong>. Met 999 lekkers bly een oor, so 999 is <strong>onewe</strong>.') +
      def('Onewe of ewe?', '\'n <strong>Ewe</strong> getal kan in twee gelyke groepe gedeel word. Dit eindig op 0, 2, 4, 6 of 8. \'n <strong>Onewe</strong> getal het altyd 1 oor. Dit eindig op 1, 3, 5, 7 of 9. Net die <strong>ene-syfer</strong> tel.') +
      ex('Reëls wat jy kan vertrou', ['ewe + ewe = ewe: <span class="math">456 + 222 = 678</span>', 'onewe + onewe = ewe: <span class="math">135 + 247 = 382</span>', 'onewe + ewe = onewe: <span class="math">351 + 120 = 471</span>', 'onewe × onewe = onewe: <span class="math">15 × 7 = 105</span>. Ewe × enige getal = ewe: <span class="math">24 × 7 = 168</span>']) +
      ex('Hoeveel onewe getalle is daar van 1 tot 20?', ['Maak pare: 1 en 2, 3 en 4, 5 en 6, … tot by 19 en 20.', 'Elke paar het een onewe en een ewe getal. Daar is <span class=\"math\">20 ÷ 2 = 10</span> pare, so daar is <strong>10 onewe getalle</strong>.', 'As jy by 19 ophou, laat jy net 20 uit, en 20 is ewe. Daar is steeds 10 onewe getalle.']) +
      sim('g5-s105', S.s105, L, m) + tip('Om \'n groot getal soos 738 251 te toets, kyk net na die laaste syfer: 1 is onewe, so 738 251 is onewe.');
  },
  qs: [
    { en: 'Is 4 738 odd or even?', af: 'Is 4 738 onewe of ewe?', o: [['odd', 'even'], ['onewe', 'ewe']], a: 1, lv: 'K', h: ['Look at the last digit.', 'Kyk na die laaste syfer.'], s: [['It ends in 8, so it is even.'], ['Dit eindig op 8, so dit is ewe.']] },
    { en: 'Which number is odd?', af: 'Watter getal is onewe?', o: [['3 456', '7 890', '1 235', '9 998'], ['3 456', '7 890', '1 235', '9 998']], a: 2, lv: 'K', h: ['Odd numbers end in 1, 3, 5, 7 or 9.', 'Onewe getalle eindig op 1, 3, 5, 7 of 9.'], s: [['1 235 ends in 5, so it is odd.'], ['1 235 eindig op 5, so dit is onewe.']] },
    { en: 'What do you get when you add two odd numbers?', af: 'Wat kry jy as jy twee onewe getalle bymekaartel?', o: [['always an odd number', 'always an even number', 'sometimes odd, sometimes even'], ['altyd \'n onewe getal', 'altyd \'n ewe getal', 'soms onewe, soms ewe']], a: 1, lv: 'R', h: ['Try a few: 3 + 5, 7 + 9, 11 + 1.', 'Probeer \'n paar: 3 + 5, 7 + 9, 11 + 1.'], s: [['The two "left-over ones" make a pair, so odd + odd = even.'], ['Die twee "oorblywende ene" maak \'n paar, so onewe + onewe = ewe.']] },
    { en: 'Without working it out: is 357 + 468 odd or even?', af: 'Sonder om dit uit te werk: is 357 + 468 onewe of ewe?', o: [['odd', 'even'], ['onewe', 'ewe']], a: 0, lv: 'R', h: ['357 is odd and 468 is even.', '357 is onewe en 468 is ewe.'], s: [['odd + even = odd (357 + 468 = 825).'], ['onewe + ewe = onewe (357 + 468 = 825).']] },
    { en: 'Without working it out: is 125 × 7 odd or even?', af: 'Sonder om dit uit te werk: is 125 × 7 onewe of ewe?', o: [['odd', 'even'], ['onewe', 'ewe']], a: 0, lv: 'C', h: ['Both numbers are odd.', 'Albei getalle is onewe.'], s: [['odd × odd = odd (125 × 7 = 875).'], ['onewe × onewe = onewe (125 × 7 = 875).']] },
    { en: 'What is the biggest even number smaller than 1 000?', af: 'Wat is die grootste ewe getal kleiner as 1 000?', a: '998', lv: 'R', h: ['999 is odd. Go one smaller.', '999 is onewe. Gaan een kleiner.'], s: same('999 − 1 = 998') },
    { en: 'How many odd numbers are there from 1 to 99?', af: 'Hoeveel onewe getalle is daar van 1 tot 99?', a: '50', lv: 'C', h: ['From 1 to 10 there are 5 odd numbers. How many tens are there up to 100?', 'Van 1 tot 10 is daar 5 onewe getalle. Hoeveel tiene is daar tot by 100?'], s: [['There are 5 odd numbers in every 10 numbers, and 10 tens up to 100: 10 × 5 = 50.'], ['Daar is 5 onewe getalle in elke 10 getalle, en 10 tiene tot by 100: 10 × 5 = 50.']] },
    { en: 'Sipho has an even number of marbles. He wins 37 more. Is the number of marbles he has now odd or even?', af: 'Sipho het \'n ewe getal albasters. Hy wen nog 37. Is die getal albasters wat hy nou het onewe of ewe?', o: [['odd', 'even', 'you cannot tell'], ['onewe', 'ewe', 'jy kan nie sê nie']], a: 0, lv: 'P', h: ['37 is odd.', '37 is onewe.'], s: [['even + odd = odd, whatever the even number is.'], ['ewe + onewe = onewe, maak nie saak wat die ewe getal is nie.']] }
  ],
  wb: {
    en: [{ t: 'Write down only the even numbers: 345; 1 002; 789; 5 556; 10 001; 998', p: [''], m: [2] },
      { t: 'Write the next three odd numbers after …', p: ['997', '4 995'], m: [2, 2] },
      { t: 'Write the next three even numbers after …', p: ['1 996', '29 998'], m: [2, 2] },
      { t: 'Say whether the answer is odd or even before you calculate. Then calculate to check.', p: ['245 + 362', '138 + 516', '77 × 9'], m: [2, 2, 2] }],
    af: [{ t: 'Skryf net die ewe getalle neer: 345; 1 002; 789; 5 556; 10 001; 998', p: [''], m: [2] },
      { t: 'Skryf die volgende drie onewe getalle ná …', p: ['997', '4 995'], m: [2, 2] },
      { t: 'Skryf die volgende drie ewe getalle ná …', p: ['1 996', '29 998'], m: [2, 2] },
      { t: 'Sê of die antwoord onewe of ewe is voordat jy bereken. Bereken dan om te toets.', p: ['245 + 362', '138 + 516', '77 × 9'], m: [2, 2, 2] }],
    ans: [['1 002; 5 556; 998', 'they end in 2, 6 and 8', 'hulle eindig op 2, 6 en 8'],
      ['999; 1 001; 1 003', '+2 each time', '+2 elke keer'], ['4 997; 4 999; 5 001', '+2 each time', '+2 elke keer'],
      ['1 998; 2 000; 2 002', '+2 each time', '+2 elke keer'], ['30 000; 30 002; 30 004', '+2 each time', '+2 elke keer'],
      ['607', 'odd: odd + even = odd', 'onewe: onewe + ewe = onewe'], ['654', 'even: even + even = even', 'ewe: ewe + ewe = ewe'], ['693', 'odd: odd × odd = odd', 'onewe: onewe × onewe = onewe']]
  }
});

writeChapter(1, { en: 'Whole Numbers', af: 'Heelgetalle' }, T, process.argv[2] || OUT_DEFAULT);
