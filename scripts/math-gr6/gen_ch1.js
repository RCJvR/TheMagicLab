// Grade 6 Math Magician, Chapter 1: Whole numbers (one bilingual source).
// Run: node scripts/math-gr6/gen_ch1.js   (writes math-magician/gr6/ch1.js, ch1.af.js, ch1.help.js)
// CAPS 2011 Gr 6 (1.1 Whole numbers): place value, order and compare to 9 digits; round to 5, 10, 100 and 1 000;
// multiples and factors; prime numbers and prime factors to 100.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch1.js');
const T = [];
const N9 = {
  en: ['hundred millions', 'ten millions', 'millions', 'hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'units'],
  af: ['honderdmiljoene', 'tienmiljoene', 'miljoene', 'honderdduisende', 'tienduisende', 'duisende', 'honderde', 'tiene', 'ene']
};
const C9 = { en: ['HM', 'TM', 'M', 'HTh', 'TTh', 'Th', 'H', 'T', 'U'], af: ['HM', 'TM', 'M', 'HD', 'TD', 'D', 'H', 'T', 'E'] };
const chart = (lang, ds) => `<table class="g4-chart" style="border-spacing:2px"><tr>${C9[lang].map(c => `<th style="font-size:12px;padding:2px 1px">${c}</th>`).join('')}</tr><tr>${ds.split('').map(d => `<td style="min-width:0;padding:4px 5px;font-size:20px">${d}</td>`).join('')}</tr></table>`;

/* ───────────── 101 Place value to 9 digits ───────────── */
T.push(topic({
  id: 101, name: ['Place value to 9 digits', 'Plekwaarde tot 9 syfers'], full: ['Place value of numbers up to 9 digits', 'Plekwaarde van getalle tot 9 syfers'],
  sticker: 'earth',
  intro: ['More than <strong>60 000 000</strong> people live in South Africa. In Grade 6 we read, write and build numbers with up to <strong>nine digits</strong>.',
    'Meer as <strong>60 000 000</strong> mense woon in Suid-Afrika. In Graad 6 lees, skryf en bou ons getalle met tot <strong>nege syfers</strong>.'],
  def: [[['Three groups of three', 'We read a big number in groups of three digits: <strong>millions</strong>, <strong>thousands</strong> and <strong>units</strong>. The number 345 627 108 is 345 million, 627 thousand and 108. A thousand thousands make one million.' + chart('en', '345627108')],
    ['Drie groepe van drie', 'Ons lees \'n groot getal in groepe van drie syfers: <strong>miljoene</strong>, <strong>duisende</strong> en <strong>ene</strong>. Die getal 345 627 108 is 345 miljoen, 627 duisend en 108. \'n Duisend duisende maak een miljoen.' + chart('af', '345627108')]]],
  ex: [[['Worked examples', ['The 4 in 345 627 108 is in the ten millions place. Its value is <strong>40 000 000</strong>.', 'Expanded notation: <span class="math">20 700 045 = 20 000 000 + 700 000 + 40 + 5</span>', 'Write 8 million, 16 thousand and 3. The thousands group needs three digits (016) and so does the units group (003): <strong>8 016 003</strong>.']],
    ['Uitgewerkte voorbeelde', ['Die 4 in 345 627 108 is op die tienmiljoene-plek. Sy waarde is <strong>40 000 000</strong>.', 'Uitgebreide notasie: <span class="math">20 700 045 = 20 000 000 + 700 000 + 40 + 5</span>', 'Skryf 8 miljoen, 16 duisend en 3. Die duisende-groep het drie syfers nodig (016) en die ene-groep ook (003): <strong>8 016 003</strong>.']]]],
  title: ['Nine-digit Builder', 'Negesyfer-bouer'],
  how: ['Read the number in words. Build it with ▲ and ▼. Remember the zeros.', 'Lees die getal in woorde. Bou dit met ▲ en ▼. Onthou die nulle.'],
  mk: () => '<div class="g4-big" data-k="target" style="font-size:21px"></div><div data-k="grid"></div><p data-k="live" style="font-size:22px;text-align:center;margin:6px 0"></p>',
  L: {
    en: { names: N9.en, groups: ['Millions', 'Thousands', 'Units'], up: 'one more', dn: 'one less', ask: 'Build this number, then tap Check.',
      say: (m, t, u) => m + ' million' + (t ? ', ' + t + ' thousand' : '') + ' and ' + u,
      good: n => 'Yes! You built <b>' + n + '</b>. Every digit is in the right place.',
      bad: (p, have, need) => 'Look at the <b>' + p + '</b>: you have ' + have + ', but the number needs ' + need + '. Each group has three digits, so fill empty places with 0.' },
    af: { names: N9.af, groups: ['Miljoene', 'Duisende', 'Ene'], up: 'een meer', dn: 'een minder', ask: 'Bou hierdie getal en tik dan op Toets.',
      say: (m, t, u) => m + ' miljoen' + (t ? ', ' + t + ' duisend' : '') + ' en ' + u,
      good: n => 'Ja! Jy het <b>' + n + '</b> gebou. Elke syfer is op die regte plek.',
      bad: (p, have, need) => 'Kyk na die <b>' + p + '</b>: jy het ' + have + ', maar die getal het ' + need + ' nodig. Elke groep het drie syfers, so vul leë plekke met 0.' }
  },
  fn: S.s101,
  tip: ['Start at the right and leave a space after every three digits: 45006080 is easier to read as 45 006 080.', 'Begin regs en laat \'n spasie ná elke drie syfers: 45006080 is makliker om te lees as 45 006 080.'],
  qs: [
    Q('What is the value of the digit 7 in 372 604 915?', 'Wat is die waarde van die syfer 7 in 372 604 915?', 1, 'K', ['The 7 is in the millions group: 372 million.', 'Die 7 is in die miljoene-groep: 372 miljoen.'], ['372 million = 300 million + 70 million + 2 million, so the 7 is worth 70 000 000.', '372 miljoen = 300 miljoen + 70 miljoen + 2 miljoen, so die 7 is 70 000 000 werd.'], ['7 000 000', '70 000 000', '700 000', '700 000 000']),
    Q('Write as a number: 45 million, 6 thousand and 80.', 'Skryf as \'n getal: 45 miljoen, 6 duisend en 80.', '45 006 080', 'R', ['Use three digits for the thousands (006) and three digits for the units (080).', 'Gebruik drie syfers vir die duisende (006) en drie syfers vir die ene (080).'], ['45 million → 45; 6 thousand → 006; 80 → 080. The number is 45 006 080.', '45 miljoen → 45; 6 duisend → 006; 80 → 080. Die getal is 45 006 080.']),
    Q('Write 8 040 305 in expanded notation.', 'Skryf 8 040 305 in uitgebreide notasie.', '8 000 000 + 40 000 + 300 + 5', 'R', ['Write the value of each digit that is not 0, with + between them.', 'Skryf die waarde van elke syfer wat nie 0 is nie, met + tussenin.'], '8 040 305 = 8 000 000 + 40 000 + 300 + 5'),
    Q('Write as one number: 200 000 000 + 30 000 000 + 500 000 + 9 000 + 70', 'Skryf as een getal: 200 000 000 + 30 000 000 + 500 000 + 9 000 + 70', '230 509 070', 'R', ['Find the millions first: 200 million + 30 million.', 'Vind eers die miljoene: 200 miljoen + 30 miljoen.'], '200 000 000 + 30 000 000 + 500 000 + 9 000 + 70 = 230 509 070'),
    Q('Which digit is in the hundred thousands place of 618 294 057?', 'Watter syfer is op die honderdduisende-plek van 618 294 057?', 2, 'K', ['Look at the first digit of the thousands group.', 'Kyk na die eerste syfer van die duisende-groep.'], ['The thousands group is 294. Its first digit, 2, is the hundred thousands digit.', 'Die duisende-groep is 294. Die eerste syfer daarvan, 2, is die honderdduisende-syfer.'], ['6', '9', '2', '4']),
    Q('What number is 1 000 000 more than 39 750 200?', 'Watter getal is 1 000 000 meer as 39 750 200?', '40 750 200', 'C', ['Only the millions group changes: 39 million + 1 million.', 'Net die miljoene-groep verander: 39 miljoen + 1 miljoen.'], '39 750 200 + 1 000 000 = 40 750 200'),
    Q('In 4 540 000 there are two 4s. How many times bigger is the value of the first 4 than the value of the second 4?', 'In 4 540 000 is daar twee 4\'s. Hoeveel keer groter is die waarde van die eerste 4 as die waarde van die tweede 4?', 1, 'C', ['Write down both values: 4 000 000 and 40 000.', 'Skryf albei waardes neer: 4 000 000 en 40 000.'], '4 000 000 ÷ 40 000 = 100', ['10', '100', '1 000', '10 000']),
    Q('A city has 4 860 500 people. In one year 300 000 people move in and 50 000 people move away. How many people live there now?', '\'n Stad het 4 860 500 mense. In een jaar trek 300 000 mense in en 50 000 mense trek weg. Hoeveel mense woon nou daar?', '5 110 500', 'P', ['Add 300 000 first. Then subtract 50 000.', 'Tel eers 300 000 by. Trek dan 50 000 af.'], '4 860 500 + 300 000 = 5 160 500; 5 160 500 − 50 000 = 5 110 500')
  ],
  wb: [
    ['Write the value of the underlined digit.', 'Skryf die waarde van die onderstreepte syfer.', [['<u>5</u>6 203 418', null, 1, '50 000 000', 'ten millions place', 'tienmiljoene-plek'], ['9<u>4</u>1 800 006', null, 1, '40 000 000', 'ten millions place', 'tienmiljoene-plek'], ['7 <u>3</u>25 190', null, 1, '300 000', 'hundred thousands place', 'honderdduisende-plek']]],
    ['Write in expanded notation.', 'Skryf in uitgebreide notasie.', [['6 203 090', null, 2, '6 000 000 + 200 000 + 3 000 + 90'], ['410 050 700', null, 2, '400 000 000 + 10 000 000 + 50 000 + 700']]],
    ['Write as a number.', 'Skryf as \'n getal.', [['72 million, 5 thousand and 9', '72 miljoen, 5 duisend en 9', 1, '72 005 009'], ['three hundred and six million, forty thousand', 'driehonderd en ses miljoen, veertigduisend', 2, '306 040 000']]],
    ['Use each of the digits 5, 0, 3, 8, 1, 6 and 2 once.', 'Gebruik elkeen van die syfers 5, 0, 3, 8, 1, 6 en 2 een keer.', [['Make the biggest possible number.', 'Maak die grootste moontlike getal.', 1, '8 653 210', 'digits from biggest to smallest', 'syfers van grootste na kleinste'], ['Make the smallest possible 7-digit number. It may not start with 0.', 'Maak die kleinste moontlike 7-syfergetal. Dit mag nie met 0 begin nie.', 2, '1 023 568', 'start with 1, then 0', 'begin met 1, dan 0']]]
  ]
}));

/* ───────────── 102 Compare and order ───────────── */
T.push(topic({
  id: 102, name: ['Compare and order', 'Vergelyk en orden'], full: ['Comparing and ordering big numbers', 'Groot getalle vergelyk en orden'],
  sticker: 'sa-flag',
  intro: ['Which province has more people? Which planet is farther away? To answer, we compare big numbers <strong>digit by digit, from the left</strong>.',
    'Watter provinsie het meer mense? Watter planeet is verder weg? Om te antwoord, vergelyk ons groot getalle <strong>syfer vir syfer, van links af</strong>.'],
  def: [[['How to compare', 'First count the digits: the number with more digits is bigger. If they have the same number of digits, start at the left and find the <strong>first place where the digits differ</strong>. That place decides.<br>&lt; means “is smaller than” and &gt; means “is bigger than”.'],
    ['Hoe om te vergelyk', 'Tel eers die syfers: die getal met meer syfers is groter. As hulle ewe veel syfers het, begin links en vind die <strong>eerste plek waar die syfers verskil</strong>. Daardie plek besluit.<br>&lt; beteken “is kleiner as” en &gt; beteken “is groter as”.']]],
  ex: [[['Worked examples', ['<span class="math">9 876 543 &lt; 12 000 000</span> because 7 digits are fewer than 8 digits.', '<span class="math">247 889 &lt; 247 898</span>. The first difference is in the tens: 8 tens are fewer than 9 tens.', 'Halfway between 471 340 and 471 350 is <strong>471 345</strong>. The gap is 10, so halfway is 5 more than 471 340.']],
    ['Uitgewerkte voorbeelde', ['<span class="math">9 876 543 &lt; 12 000 000</span> want 7 syfers is minder as 8 syfers.', '<span class="math">247 889 &lt; 247 898</span>. Die eerste verskil is by die tiene: 8 tiene is minder as 9 tiene.', 'Halfpad tussen 471 340 en 471 350 is <strong>471 345</strong>. Die gaping is 10, so halfpad is 5 meer as 471 340.']]]],
  title: ['Digit Dash', 'Syferjaag'],
  how: ['You and the robot get the same seven digits, one at a time. Put each digit in an empty place. Make the bigger number!', 'Jy en die robot kry dieselfde sewe syfers, een op \'n slag. Sit elke syfer op \'n leë plek. Maak die groter getal!'],
  mk: lang => `<div class="g4-row" style="align-items:center"><span>${lang === 'en' ? 'Next digit:' : 'Volgende syfer:'}</span><span class="g4-big" data-k="card" style="font-size:34px;min-height:44px"></span></div><div style="font-weight:800">${lang === 'en' ? 'You' : 'Jy'}</div><div data-k="me" style="display:flex;gap:3px;max-width:420px;margin:4px 0 10px"></div><div style="font-weight:800">Robot</div><div data-k="bot" style="display:flex;gap:3px;max-width:420px;margin:4px 0 10px"></div>`,
  btn: 'new',
  L: {
    en: { names: N9.en.slice(2), ask: 'Tap an empty place for the digit. You cannot move it later, so think first.', tie: 'It is a tie: you made the same number.',
      res: (win, p, a, b) => (win ? 'You win!' : 'The robot wins.') + ' The first difference is in the <b>' + p + '</b>: ' + a + ' against ' + b + '.',
      perfect: 'You made the biggest number possible!', best: n => 'The biggest possible number was <b>' + n + '</b>.' },
    af: { names: N9.af.slice(2), ask: 'Tik op \'n leë plek vir die syfer. Jy kan dit nie later skuif nie, so dink eers.', tie: 'Dit is gelykop: julle het dieselfde getal gemaak.',
      res: (win, p, a, b) => (win ? 'Jy wen!' : 'Die robot wen.') + ' Die eerste verskil is by die <b>' + p + '</b>: ' + a + ' teen ' + b + '.',
      perfect: 'Jy het die grootste moontlike getal gemaak!', best: n => 'Die grootste moontlike getal was <b>' + n + '</b>.' }
  },
  fn: S.s102,
  tip: ['Write the numbers under each other with the units in line. Then it is easy to see the first place where they differ.', 'Skryf die getalle onder mekaar met die ene in lyn. Dan sien jy maklik die eerste plek waar hulle verskil.'],
  qs: [
    Q('Which sign makes this true? 395 431 □ 395 413', 'Watter teken maak dit waar? 395 431 □ 395 413', 1, 'K', ['The first difference is in the tens place.', 'Die eerste verskil is op die tiene-plek.'], ['3 tens are more than 1 ten, so 395 431 &gt; 395 413.', '3 tiene is meer as 1 tien, so 395 431 &gt; 395 413.'], ['&lt;', '&gt;', '=']),
    Q('Which number is the biggest?', 'Watter getal is die grootste?', 2, 'K', ['Count the digits first.', 'Tel eers die syfers.'], ['10 020 000 has 8 digits. The others have 7 digits.', '10 020 000 het 8 syfers. Die ander het 7 syfers.'], ['9 989 999', '9 899 999', '10 020 000', '9 998 999']),
    Q('Which list is in order from smallest to biggest?', 'Watter lys is van kleinste na grootste gerangskik?', 0, 'R', ['Compare the hundred thousands digits: 0, 5 and 8.', 'Vergelyk die honderdduisende-syfers: 0, 5 en 8.'], '6 085 000 &lt; 6 508 000 &lt; 6 850 000', ['6 085 000; 6 508 000; 6 850 000', '6 508 000; 6 085 000; 6 850 000', '6 850 000; 6 508 000; 6 085 000', '6 085 000; 6 850 000; 6 508 000']),
    Q('What number is halfway between 2 600 000 and 2 700 000?', 'Watter getal is halfpad tussen 2 600 000 en 2 700 000?', '2 650 000', 'R', ['The gap is 100 000. Half of 100 000 is 50 000.', 'Die gaping is 100 000. Die helfte van 100 000 is 50 000.'], '2 600 000 + 50 000 = 2 650 000'),
    Q('What is the biggest whole number smaller than 7 000 000?', 'Wat is die grootste heelgetal kleiner as 7 000 000?', '6 999 999', 'C', ['Count one back from 7 000 000.', 'Tel een terug van 7 000 000.'], '7 000 000 − 1 = 6 999 999'),
    Q('What is the smallest digit that makes this true? 48 □17 306 &gt; 48 517 306', 'Wat is die kleinste syfer wat dit waar maak? 48 □17 306 &gt; 48 517 306', '6', 'C', ['All the other digits are the same, so the missing digit must be bigger than 5.', 'Al die ander syfers is dieselfde, so die ontbrekende syfer moet groter as 5 wees.'], ['The digit must be bigger than 5. The smallest such digit is 6.', 'Die syfer moet groter as 5 wees. Die kleinste so \'n syfer is 6.']),
    Q('A number line goes from 500 000 to 600 000 in 10 equal jumps. What number is at the end of the 7th jump?', '\'n Getallelyn gaan van 500 000 tot 600 000 in 10 gelyke spronge. Watter getal is aan die einde van die 7de sprong?', '570 000', 'C', ['100 000 ÷ 10 gives the size of one jump.', '100 000 ÷ 10 gee die grootte van een sprong.'], '100 000 ÷ 10 = 10 000; 500 000 + 7 × 10 000 = 570 000'),
    Q('Four towns have these numbers of people: Kloof 1 204 300; Rivier 1 240 030; Duine 1 042 900; Berg 1 240 300. Which town has the second most people?', 'Vier dorpe het hierdie getalle mense: Kloof 1 204 300; Rivier 1 240 030; Duine 1 042 900; Berg 1 240 300. Watter dorp het die tweede meeste mense?', 1, 'P', ['Two towns start with 1 240 … Compare their hundreds.', 'Twee dorpe begin met 1 240 … Vergelyk hulle honderde.'], '1 240 300 &gt; 1 240 030 &gt; 1 204 300 &gt; 1 042 900', ['Kloof', 'Rivier', 'Duine', 'Berg'])
  ],
  wb: [
    ['Fill in &lt;, &gt; or =.', 'Vul &lt;, &gt; of = in.', [['784 109 □ 785 190', null, 1, '&lt;', 'thousands: 4 and 5', 'duisende: 4 en 5'], ['12 050 600 □ 12 005 600', null, 1, '&gt;', 'ten thousands: 5 and 0', 'tienduisende: 5 en 0'], ['3 000 000 + 40 000 □ 3 040 000', null, 1, '=']]],
    ['Arrange from biggest to smallest.', 'Rangskik van grootste na kleinste.', [['705 082; 750 802; 705 820; 750 208', null, 2, '750 802; 750 208; 705 820; 705 082'], ['23 410 000; 2 341 000; 23 140 000; 24 310 000', null, 2, '24 310 000; 23 410 000; 23 140 000; 2 341 000']]],
    ['Write the number that is halfway between the two numbers.', 'Skryf die getal wat halfpad tussen die twee getalle is.', [['640 000 and 650 000', '640 000 en 650 000', 1, '645 000'], ['3 200 000 and 3 400 000', '3 200 000 en 3 400 000', 1, '3 300 000']]],
    ['Fill in the missing numbers.', 'Vul die ontbrekende getalle in.', [['8 700 000; 8 800 000; …; …; 9 100 000', null, 2, '8 900 000; 9 000 000', '+100 000 each time', '+100 000 elke keer']]]
  ]
}));

/* ───────────── 103 Rounding off ───────────── */
T.push(topic({
  id: 103, name: ['Rounding off', 'Afronding'], full: ['Rounding off to the nearest 5, 10, 100 and 1 000', 'Afronding tot die naaste 5, 10, 100 en 1 000'],
  sticker: 'robot',
  intro: ['A newspaper writes “about 48 000 fans” when 47 862 people were at the match. A <strong>rounded</strong> number is easy to read and to work with.',
    '\'n Koerant skryf “omtrent 48 000 ondersteuners” as 47 862 mense by die wedstryd was. \'n <strong>Afgeronde</strong> getal is maklik om te lees en mee te werk.'],
  def: [[['The rule', 'Find the two round numbers on each side of your number. Choose the <strong>nearest</strong> one. A number that is exactly halfway goes <strong>up</strong>.<br>A quick way for 10, 100 and 1 000: look at the digit to the right of the place you round to. If it is 0, 1, 2, 3 or 4, round down. If it is 5, 6, 7, 8 or 9, round up.'],
    ['Die reël', 'Vind die twee ronde getalle aan weerskante van jou getal. Kies die <strong>naaste</strong> een. \'n Getal wat presies halfpad is, gaan <strong>op</strong>.<br>\'n Vinnige manier vir 10, 100 en 1 000: kyk na die syfer regs van die plek waarheen jy afrond. Is dit 0, 1, 2, 3 of 4, rond af na onder. Is dit 5, 6, 7, 8 of 9, rond op.']]],
  ex: [[['Worked examples: 3 268 547', ['To the nearest 10: the units digit is 7, so round up: <strong>3 268 550</strong>', 'To the nearest 100: the tens digit is 4, so round down: <strong>3 268 500</strong>', 'To the nearest 1 000: the hundreds digit is 5, so round up: <strong>3 269 000</strong>', 'To the nearest 5: 547 lies between 545 and 550. It is 2 from 545 and 3 from 550: <strong>3 268 545</strong>']],
    ['Uitgewerkte voorbeelde: 3 268 547', ['Tot die naaste 10: die ene-syfer is 7, so rond op: <strong>3 268 550</strong>', 'Tot die naaste 100: die tiene-syfer is 4, so rond af na onder: <strong>3 268 500</strong>', 'Tot die naaste 1 000: die honderde-syfer is 5, so rond op: <strong>3 269 000</strong>', 'Tot die naaste 5: 547 lê tussen 545 en 550. Dit is 2 van 545 en 3 van 550: <strong>3 268 545</strong>']]]],
  title: ['Round Catcher', 'Ronde-getal-vanger'],
  how: ['Tap <b>every</b> number that rounds off to the target. Look out for numbers that are exactly halfway.', 'Tik op <b>elke</b> getal wat tot die teiken afrond. Pasop vir getalle wat presies halfpad is.'],
  mk: () => '<div class="g4-row" data-k="bases"></div><p data-k="goal" style="font-size:19px;margin:8px 0"></p><div class="g4-row" data-k="pool"></div>',
  L: {
    en: { toB: b => 'to ' + b, goal: (t, b) => 'Which numbers round off to <b class="g4-big" style="font-size:26px">' + t + '</b> (nearest ' + b + ')?', ask: 'Tap all the right numbers, then tap Check.',
      good: (a, b) => 'All correct! Every whole number from <b>' + a + '</b> up to <b>' + b + '</b> rounds off to the target.', good5: (a, b) => 'All correct! Only the whole numbers from <b>' + a + '</b> to <b>' + b + '</b> round off to the target.',
      bad: (n, lo, hi, r, half) => 'Look again at <b>' + n + '</b>. It lies between ' + lo + ' and ' + hi + '. ' + (half ? 'It is exactly halfway, so it goes up to ' : 'It is nearest to ') + r + '.' },
    af: { toB: b => 'tot ' + b, goal: (t, b) => 'Watter getalle rond af tot <b class="g4-big" style="font-size:26px">' + t + '</b> (naaste ' + b + ')?', ask: 'Tik op al die regte getalle en tik dan op Toets.',
      good: (a, b) => 'Alles reg! Elke heelgetal van <b>' + a + '</b> tot <b>' + b + '</b> rond af tot die teiken.', good5: (a, b) => 'Alles reg! Net die heelgetalle van <b>' + a + '</b> tot <b>' + b + '</b> rond af tot die teiken.',
      bad: (n, lo, hi, r, half) => 'Kyk weer na <b>' + n + '</b>. Dit lê tussen ' + lo + ' en ' + hi + '. ' + (half ? 'Dit is presies halfpad, so dit gaan op na ' : 'Dit is die naaste aan ') + r + '.' }
  },
  fn: S.s103,
  tip: ['Rounding up can change more than one digit: 59 996 to the nearest 10 is 60 000.', 'Afronding na bo kan meer as een syfer verander: 59 996 tot die naaste 10 is 60 000.'],
  qs: [
    Q('Round 6 482 739 off to the nearest 1 000.', 'Rond 6 482 739 af tot die naaste 1 000.', '6 483 000', 'R', ['Look at the hundreds digit: 7.', 'Kyk na die honderde-syfer: 7.'], ['6 482 739 lies between 6 482 000 and 6 483 000. The hundreds digit is 7, so round up to 6 483 000.', '6 482 739 lê tussen 6 482 000 en 6 483 000. Die honderde-syfer is 7, so rond op na 6 483 000.']),
    Q('Round 915 648 off to the nearest 100.', 'Rond 915 648 af tot die naaste 100.', '915 600', 'R', ['Look at the tens digit: 4.', 'Kyk na die tiene-syfer: 4.'], ['The tens digit is 4, so round down: 915 600.', 'Die tiene-syfer is 4, so rond af na onder: 915 600.']),
    Q('Round 70 385 off to the nearest 10.', 'Rond 70 385 af tot die naaste 10.', 2, 'K', ['The number is exactly halfway.', 'Die getal is presies halfpad.'], ['70 385 is halfway between 70 380 and 70 390. Halfway goes up: 70 390.', '70 385 is halfpad tussen 70 380 en 70 390. Halfpad gaan op: 70 390.'], ['70 300', '70 380', '70 390', '70 400']),
    Q('Round 248 713 off to the nearest 5.', 'Rond 248 713 af tot die naaste 5.', '248 715', 'R', ['248 713 lies between 248 710 and 248 715.', '248 713 lê tussen 248 710 en 248 715.'], ['248 713 is 3 from 248 710 and 2 from 248 715, so it rounds to 248 715.', '248 713 is 3 van 248 710 en 2 van 248 715, so dit rond af tot 248 715.']),
    Q('Round 3 499 960 off to the nearest 100.', 'Rond 3 499 960 af tot die naaste 100.', '3 500 000', 'C', ['Round up: the 9 hundreds become 10 hundreds. The change carries to the left.', 'Rond op: die 9 honderde word 10 honderde. Die verandering dra oor na links.'], ['The tens digit is 6, so round up: 3 499 900 + 100 = 3 500 000.', 'Die tiene-syfer is 6, so rond op: 3 499 900 + 100 = 3 500 000.']),
    Q('What is the smallest whole number that rounds off to 25 000 when you round to the nearest 1 000?', 'Wat is die kleinste heelgetal wat tot 25 000 afrond as jy tot die naaste 1 000 afrond?', '24 500', 'C', ['Halfway numbers go up. What is halfway between 24 000 and 25 000?', 'Halfpad-getalle gaan op. Wat is halfpad tussen 24 000 en 25 000?'], ['Halfway between 24 000 and 25 000 is 24 500, and it rounds up to 25 000.', 'Halfpad tussen 24 000 en 25 000 is 24 500, en dit rond op tot 25 000.']),
    Q('Which number does NOT round off to 8 430 000 (nearest 1 000)?', 'Watter getal rond NIE af tot 8 430 000 nie (naaste 1 000)?', 3, 'C', ['Check the hundreds digit of each number.', 'Kyk na die honderde-syfer van elke getal.'], ['8 430 500 is halfway, so it rounds up to 8 431 000.', '8 430 500 is halfpad, so dit rond op tot 8 431 000.'], ['8 429 500', '8 429 999', '8 430 499', '8 430 500']),
    Q('A stadium sold 47 862 tickets on Saturday and 31 245 tickets on Sunday. Round each number to the nearest 1 000. Then add to find about how many tickets were sold.', '\'n Stadion het Saterdag 47 862 kaartjies en Sondag 31 245 kaartjies verkoop. Rond elke getal af tot die naaste 1 000. Tel dan op om uit te vind omtrent hoeveel kaartjies verkoop is.', '79 000', 'P', ['47 862 → 48 000 and 31 245 → 31 000', '47 862 → 48 000 en 31 245 → 31 000'], '48 000 + 31 000 = 79 000')
  ],
  wb: [
    ['Round 5 637 284 off to the nearest', 'Rond 5 637 284 af tot die naaste', [['5', null, 1, '5 637 285'], ['10', null, 1, '5 637 280'], ['100', null, 1, '5 637 300'], ['1 000', null, 1, '5 637 000']]],
    ['Round 899 996 off to the nearest', 'Rond 899 996 af tot die naaste', [['10', null, 1, '900 000'], ['5', null, 1, '899 995', '899 996 is 1 from 899 995', '899 996 is 1 van 899 995']]],
    ['A number rounds off to 60 000 (nearest 1 000).', '\'n Getal rond af tot 60 000 (naaste 1 000).', [['What is the smallest whole number it can be?', 'Wat is die kleinste heelgetal wat dit kan wees?', 1, '59 500'], ['What is the biggest whole number it can be?', 'Wat is die grootste heelgetal wat dit kan wees?', 1, '60 499']]],
    ['A farm picks 128 460 apples in March and 94 730 apples in April. Round both numbers to the nearest 1 000 and estimate the total.', '\'n Plaas pluk 128 460 appels in Maart en 94 730 appels in April. Rond albei getalle af tot die naaste 1 000 en skat die totaal.', [['', '', 3, '223 000', 'apples: 128 000 + 95 000 = 223 000', 'appels: 128 000 + 95 000 = 223 000']]]
  ]
}));

/* ───────────── 104 Multiples and factors ───────────── */
const arr = (r, c) => { let g = ''; for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) g += `<rect x="${4 + x * 24}" y="${4 + y * 24}" width="21" height="21" rx="3" fill="#f59e0b" stroke="currentColor" stroke-width="1.5"/>`; return `<svg viewBox="0 0 ${c * 24 + 6} ${r * 24 + 6}" style="display:block;width:100%;max-width:${c * 26}px;margin:10px 0" role="img" aria-hidden="true">${g}</svg>`; };
T.push(topic({
  id: 104, name: ['Multiples and factors', 'Veelvoude en faktore'], full: ['Multiples and factors', 'Veelvoude en faktore'],
  sticker: 'chocolate',
  intro: ['A slab of chocolate with 24 blocks can have 4 rows of 6 or 3 rows of 8. The numbers 4, 6, 3 and 8 are all <strong>factors</strong> of 24.',
    '\'n Sjokoladeblok met 24 blokkies kan 4 rye van 6 of 3 rye van 8 hê. Die getalle 4, 6, 3 en 8 is almal <strong>faktore</strong> van 24.'],
  def: [[['Two important words', 'A <strong>factor</strong> of a number divides into it with no remainder. The factors of 12 are 1; 2; 3; 4; 6 and 12.<br>A <strong>multiple</strong> of a number is what you get when you multiply it by a whole number. Multiples of 12 are 12; 24; 36; 48; …'],
    ['Twee belangrike woorde', '\'n <strong>Faktor</strong> van \'n getal deel daarin sonder \'n res. Die faktore van 12 is 1; 2; 3; 4; 6 en 12.<br>\'n <strong>Veelvoud</strong> van \'n getal kry jy as jy dit met \'n heelgetal vermenigvuldig. Veelvoude van 12 is 12; 24; 36; 48; …']]],
  ex: [[['Find all the factors of 40', ['Work in pairs, starting with 1: <span class="math">1 × 40; 2 × 20; 4 × 10; 5 × 8</span>', '3, 6 and 7 do not work: they leave a remainder.', 'The next number is 8, which we already have. So we can stop.', 'The factors of 40 are <strong>1; 2; 4; 5; 8; 10; 20; 40</strong>.']],
    ['Vind al die faktore van 40', ['Werk in pare en begin by 1: <span class="math">1 × 40; 2 × 20; 4 × 10; 5 × 8</span>', '3, 6 en 7 werk nie: hulle laat \'n res.', 'Die volgende getal is 8, en dié het ons klaar. Ons kan dus ophou.', 'Die faktore van 40 is <strong>1; 2; 4; 5; 8; 10; 20; 40</strong>.']]]],
  title: ['Factor Rectangles', 'Faktor-reghoeke'],
  how: ['Change the number of rows. When all the rows are equal (green), save the pair. Find them all!', 'Verander die aantal rye. As al die rye gelyk is (groen), stoor die paar. Vind almal!'],
  mk: lang => `<p data-k="goal" style="font-size:19px;margin:8px 0"></p><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 60" aria-hidden="true"></svg></div><div class="g4-row" style="align-items:center"><button class="g4-btn ghost" data-k="less" aria-label="${lang === 'en' ? 'fewer rows' : 'minder rye'}">−</button><span><b class="g4-big" data-k="rows" style="font-size:26px"></b> ${lang === 'en' ? 'row(s)' : 'ry(e)'}</span><button class="g4-btn ghost" data-k="more" aria-label="${lang === 'en' ? 'more rows' : 'meer rye'}">+</button><button class="g4-btn" data-k="save">${lang === 'en' ? 'Save this pair' : 'Stoor hierdie paar'}</button></div><p style="font-size:18px">${lang === 'en' ? 'Pairs found:' : 'Pare gevind:'} <span data-k="list"></span></p>`,
  L: {
    en: { goal: n => 'Arrange <b class="g4-big" style="font-size:26px">' + n + '</b> tiles in equal rows.', ask: 'Start with 1 row and save it. Then try 2 rows, 3 rows, … When you have every pair, tap Check.',
      left: (n, r, k, m) => n + ' ÷ ' + r + ' = ' + k + ' remainder ' + m + '. The rows are not equal, so ' + r + ' is not a factor of ' + n + '.',
      again: 'You already have this pair. Change the number of rows.', turned: (r, c) => r + ' × ' + c + ' is the same pair as ' + c + ' × ' + r + ', only turned around.',
      saved: (r, c, n) => 'Yes: ' + r + ' × ' + c + ' = ' + n + ', so ' + r + ' and ' + c + ' are factors of ' + n + '.',
      miss: k => k === 1 ? 'One pair is still missing.' : k + ' pairs are still missing.', all: (n, f, c) => 'You found them all! The ' + c + ' factors of ' + n + ' are <b>' + f + '</b>.' },
    af: { goal: n => 'Pak <b class="g4-big" style="font-size:26px">' + n + '</b> teëls in gelyke rye.', ask: 'Begin met 1 ry en stoor dit. Probeer dan 2 rye, 3 rye, … As jy elke paar het, tik op Toets.',
      left: (n, r, k, m) => n + ' ÷ ' + r + ' = ' + k + ' res ' + m + '. Die rye is nie gelyk nie, so ' + r + ' is nie \'n faktor van ' + n + ' nie.',
      again: 'Jy het reeds hierdie paar. Verander die aantal rye.', turned: (r, c) => r + ' × ' + c + ' is dieselfde paar as ' + c + ' × ' + r + ', net omgedraai.',
      saved: (r, c, n) => 'Ja: ' + r + ' × ' + c + ' = ' + n + ', so ' + r + ' en ' + c + ' is faktore van ' + n + '.',
      miss: k => k === 1 ? 'Een paar kort nog.' : k + ' pare kort nog.', all: (n, f, c) => 'Jy het almal gevind! Die ' + c + ' faktore van ' + n + ' is <b>' + f + '</b>.' }
  },
  fn: S.s104,
  tip: ['A number has a fixed list of factors, and the biggest factor is the number itself. The list of multiples never ends.', '\'n Getal het \'n vaste lys faktore, en die grootste faktor is die getal self. Die lys veelvoude hou nooit op nie.'],
  qs: [
    Q('This picture shows one factor pair of 24. Which numbers are in the pair?' + arr(4, 6), 'Hierdie prent wys een faktorpaar van 24. Watter getalle is in die paar?' + arr(4, 6), 2, 'K', ['Count the rows. Then count the tiles in one row.', 'Tel die rye. Tel dan die teëls in een ry.'], ['4 rows of 6: 4 × 6 = 24', '4 rye van 6: 4 × 6 = 24'], [['2 and 12', '3 and 8', '4 and 6', '1 and 24'], ['2 en 12', '3 en 8', '4 en 6', '1 en 24']]),
    Q('Which number is a multiple of 15?', 'Watter getal is \'n veelvoud van 15?', 3, 'K', ['Count in 15s: 15; 30; 45; …', 'Tel in 15e: 15; 30; 45; …'], '15 × 7 = 105', ['5', '55', '85', '105']),
    Q('Write all the factors of 18 from smallest to biggest, with ; between them.', 'Skryf al die faktore van 18 van kleinste na grootste, met ; tussenin.', '1; 2; 3; 6; 9; 18', 'R', ['Find the pairs: 1 × …, 2 × …, 3 × …', 'Vind die pare: 1 × …, 2 × …, 3 × …'], '1 × 18 = 18; 2 × 9 = 18; 3 × 6 = 18'),
    Q('How many factors does 36 have?', 'Hoeveel faktore het 36?', '9', 'C', ['Write the pairs. 6 × 6 gives only one new factor.', 'Skryf die pare. 6 × 6 gee net een nuwe faktor.'], ['1; 2; 3; 4; 6; 9; 12; 18; 36. That is 9 factors.', '1; 2; 3; 4; 6; 9; 12; 18; 36. Dit is 9 faktore.']),
    Q('What is the smallest number that is a multiple of 6 and also a multiple of 8?', 'Wat is die kleinste getal wat \'n veelvoud van 6 en ook \'n veelvoud van 8 is?', '24', 'C', ['Write the multiples of 8: 8; 16; 24; … Which is the first one that 6 divides into?', 'Skryf die veelvoude van 8: 8; 16; 24; … Wat is die eerste een waarin 6 deel?'], ['Multiples of 6: 6; 12; 18; 24. Multiples of 8: 8; 16; 24. The first number in both lists is 24.', 'Veelvoude van 6: 6; 12; 18; 24. Veelvoude van 8: 8; 16; 24. Die eerste getal in albei lyste is 24.']),
    Q('What is the biggest number that is a factor of 24 and also a factor of 36?', 'Wat is die grootste getal wat \'n faktor van 24 en ook \'n faktor van 36 is?', '12', 'C', ['Write the factors of 24. Start at the biggest and test each one on 36.', 'Skryf die faktore van 24. Begin by die grootste en toets elkeen op 36.'], ['24 does not divide into 36, but 12 does: 24 ÷ 12 = 2 and 36 ÷ 12 = 3.', '24 deel nie in 36 nie, maar 12 wel: 24 ÷ 12 = 2 en 36 ÷ 12 = 3.']),
    Q('Which number is NOT a factor of 120?', 'Watter getal is NIE \'n faktor van 120 nie?', 1, 'R', ['Divide 120 by each number. Which one leaves a remainder?', 'Deel 120 deur elke getal. Watter een laat \'n res?'], ['120 ÷ 9 = 13 remainder 3, so 9 is not a factor.', '120 ÷ 9 = 13 res 3, so 9 is nie \'n faktor nie.'], ['8', '9', '15', '24']),
    Q('A red light flashes every 4 seconds and a blue light flashes every 10 seconds. They flash together now. After how many seconds will they flash together again?', '\'n Rooi lig flits elke 4 sekondes en \'n blou lig flits elke 10 sekondes. Hulle flits nou saam. Ná hoeveel sekondes sal hulle weer saam flits?', '20', 'P', ['Find the first number that is in the 4 times table and in the 10 times table.', 'Vind die eerste getal wat in die 4-maaltafel en in die 10-maaltafel is.'], ['Red: 4; 8; 12; 16; 20. Blue: 10; 20. They flash together after 20 seconds.', 'Rooi: 4; 8; 12; 16; 20. Blou: 10; 20. Hulle flits saam ná 20 sekondes.'])
  ],
  wb: [
    ['Write all the factors of each number.', 'Skryf al die faktore van elke getal.', [['28', null, 2, '1; 2; 4; 7; 14; 28'], ['45', null, 2, '1; 3; 5; 9; 15; 45'], ['100', null, 3, '1; 2; 4; 5; 10; 20; 25; 50; 100']]],
    ['Write the first five multiples of each number.', 'Skryf die eerste vyf veelvoude van elke getal.', [['9', null, 1, '9; 18; 27; 36; 45'], ['25', null, 1, '25; 50; 75; 100; 125'], ['125', null, 1, '125; 250; 375; 500; 625']]],
    ['Find the number.', 'Vind die getal.', [['the smallest number that is a multiple of 4 and of 6', 'die kleinste getal wat \'n veelvoud van 4 en van 6 is', 2, '12'], ['the biggest number that is a factor of 30 and of 45', 'die grootste getal wat \'n faktor van 30 en van 45 is', 2, '15']]],
    ['A teacher puts 48 learners in equal groups. Each group must have more than 5 and fewer than 13 learners. Write all the possible group sizes.', '\'n Onderwyser verdeel 48 leerders in gelyke groepe. Elke groep moet meer as 5 en minder as 13 leerders hê. Skryf al die moontlike groepgroottes.', [['', '', 3, '6; 8; 12', 'factors of 48 between 5 and 13', 'faktore van 48 tussen 5 en 13']]]
  ]
}));

/* ───────────── 105 Prime numbers and prime factors ───────────── */
const tree = `<svg viewBox="0 0 220 150" style="display:block;width:100%;max-width:240px;margin:10px 0" role="img" aria-hidden="true"><g stroke="currentColor" stroke-width="2"><path d="M110 30 70 58M110 30 150 58M150 82 115 112M150 82 185 112" fill="none"/></g><g font-size="22" font-weight="800" text-anchor="middle" fill="currentColor"><text x="110" y="24">30</text><text x="66" y="78">2</text><text x="152" y="78">15</text><text x="110" y="134">3</text><text x="190" y="134">?</text></g></svg>`;
T.push(topic({
  id: 105, name: ['Prime numbers', 'Priemgetalle'], full: ['Prime numbers and prime factors', 'Priemgetalle en priemfaktore'],
  sticker: 'rocket',
  intro: ['You can pack 7 tiles in only one kind of rectangle: 1 row of 7. Numbers like this are called <strong>prime numbers</strong>. They are the building blocks of all whole numbers.',
    'Jy kan 7 teëls in net een soort reghoek pak: 1 ry van 7. Getalle soos dié word <strong>priemgetalle</strong> genoem. Hulle is die boustene van alle heelgetalle.'],
  def: [[['Prime or composite?', 'A <strong>prime number</strong> has exactly <strong>two</strong> factors: 1 and itself. 2; 3; 5 and 7 are prime.<br>A <strong>composite number</strong> has more than two factors. 4; 6; 8 and 9 are composite.<br>The number <strong>1</strong> has only one factor, so it is not prime and not composite.'],
    ['Priem of saamgestel?', '\'n <strong>Priemgetal</strong> het presies <strong>twee</strong> faktore: 1 en die getal self. 2; 3; 5 en 7 is priemgetalle.<br>\'n <strong>Saamgestelde getal</strong> het meer as twee faktore. 4; 6; 8 en 9 is saamgestel.<br>Die getal <strong>1</strong> het net een faktor, so dit is nie priem nie en ook nie saamgestel nie.']]],
  ex: [[['Write 60 as a product of prime factors', ['Split 60 into any two factors: <span class="math">60 = 6 × 10</span>', 'Split again until every factor is prime: <span class="math">6 = 2 × 3</span> and <span class="math">10 = 2 × 5</span>', 'So <span class="math">60 = 2 × 2 × 3 × 5</span>', 'The prime factors of 60 are 2, 3 and 5.']],
    ['Skryf 60 as \'n produk van priemfaktore', ['Verdeel 60 in enige twee faktore: <span class="math">60 = 6 × 10</span>', 'Verdeel weer totdat elke faktor \'n priemgetal is: <span class="math">6 = 2 × 3</span> en <span class="math">10 = 2 × 5</span>', 'Dus is <span class="math">60 = 2 × 2 × 3 × 5</span>', 'Die priemfaktore van 60 is 2, 3 en 5.']]]],
  title: ['Prime Sieve', 'Priemgetal-sif'],
  how: ['Tap the smallest number that is not crossed out yet. Its multiples are then crossed out. Four taps will show you all the primes to 100!', 'Tik op die kleinste getal wat nog nie deurgehaal is nie. Sy veelvoude word dan deurgehaal. Vier tikke wys jou al die priemgetalle tot 100!'],
  mk: lang => `<div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 400" style="max-width:440px" role="group" aria-label="1–100"></svg></div><div data-k="quiz" style="margin:8px 0"><div class="g4-row" style="align-items:center"><span class="g4-big" data-k="qn" style="font-size:34px"></span><button class="g4-btn" data-v="p">${lang === 'en' ? 'Prime' : 'Priem'}</button><button class="g4-btn" data-v="c">${lang === 'en' ? 'Composite' : 'Saamgestel'}</button><button class="g4-btn ghost" data-k="again">${lang === 'en' ? 'Next number' : 'Volgende getal'}</button></div></div>`,
  btn: 'new',
  L: {
    en: { ask: '1 is already crossed out: it has only one factor. Now tap the first prime number.', one: '1 is not a prime number. It has only one factor.', had: n => n + ' is already marked as prime.',
      crossed: (n, p) => n + ' is crossed out, because it is a multiple of ' + p + '.', smaller: n => 'Not ' + n + ' yet. Find the <b>smallest</b> number that is not crossed out and not green.',
      hit: (n, c) => '<b>' + n + '</b> is prime. ' + c + ' new multiples of ' + n + ' are crossed out.', done: c => 'The numbers that are left are all prime: there are <b>' + c + '</b> primes up to 100. Now try the quiz under the grid.',
      quiz: 'Prime or composite?', yes: 'Correct!', no: 'Not quite.', isPrime: n => n + ' is prime: its only factors are 1 and ' + n + '.', isComp: (n, a, b) => n + ' is composite: ' + a + ' × ' + b + ' = ' + n + '.' },
    af: { ask: '1 is reeds deurgehaal: dit het net een faktor. Tik nou op die eerste priemgetal.', one: '1 is nie \'n priemgetal nie. Dit het net een faktor.', had: n => n + ' is reeds as \'n priemgetal gemerk.',
      crossed: (n, p) => n + ' is deurgehaal, want dit is \'n veelvoud van ' + p + '.', smaller: n => 'Nog nie ' + n + ' nie. Vind die <b>kleinste</b> getal wat nie deurgehaal en nie groen is nie.',
      hit: (n, c) => '<b>' + n + '</b> is \'n priemgetal. ' + c + ' nuwe veelvoude van ' + n + ' is deurgehaal.', done: c => 'Die getalle wat oorbly, is almal priemgetalle: daar is <b>' + c + '</b> priemgetalle tot 100. Probeer nou die vasvra onder die rooster.',
      quiz: 'Priem of saamgestel?', yes: 'Reg!', no: 'Nie heeltemal nie.', isPrime: n => n + ' is \'n priemgetal: sy enigste faktore is 1 en ' + n + '.', isComp: (n, a, b) => n + ' is saamgestel: ' + a + ' × ' + b + ' = ' + n + '.' }
  },
  fn: S.s105,
  tip: ['2 is the only even prime number. Every other even number also has 2 as a factor.', '2 is die enigste ewe priemgetal. Elke ander ewe getal het ook 2 as \'n faktor.'],
  qs: [
    Q('How many factors does a prime number have?', 'Hoeveel faktore het \'n priemgetal?', 1, 'K', ['Think of 7. Which numbers divide into it?', 'Dink aan 7. Watter getalle deel daarin?'], ['A prime number has exactly two factors: 1 and itself.', '\'n Priemgetal het presies twee faktore: 1 en die getal self.'], [['exactly one', 'exactly two', 'exactly three', 'more than three'], ['presies een', 'presies twee', 'presies drie', 'meer as drie']]),
    Q('Which of these is a prime number?', 'Watter een van hierdie is \'n priemgetal?', 2, 'R', ['Test each number with 3 and 7.', 'Toets elke getal met 3 en 7.'], ['51 = 3 × 17, 57 = 3 × 19 and 91 = 7 × 13. Only 53 is prime.', '51 = 3 × 17, 57 = 3 × 19 en 91 = 7 × 13. Net 53 is \'n priemgetal.'], ['51', '57', '53', '91']),
    Q('Write the prime numbers between 20 and 30, from smallest to biggest, with ; between them.', 'Skryf die priemgetalle tussen 20 en 30, van kleinste na grootste, met ; tussenin.', '23; 29', 'R', ['Leave out the even numbers and the multiples of 3 and 5.', 'Los die ewe getalle en die veelvoude van 3 en 5 uit.'], ['21 and 27 are multiples of 3, and 25 is a multiple of 5. Only 23 and 29 are left.', '21 en 27 is veelvoude van 3, en 25 is \'n veelvoud van 5. Net 23 en 29 bly oor.']),
    Q('The factor tree splits 30 into prime factors. Which number must replace the question mark?' + tree, 'Die faktorboom verdeel 30 in priemfaktore. Watter getal moet in die plek van die vraagteken kom?' + tree, '5', 'R', ['3 × ? = 15', '3 × ? = 15'], '15 ÷ 3 = 5; 30 = 2 × 3 × 5'),
    Q('Write 42 as a product of prime factors, from smallest to biggest. Use ×.', 'Skryf 42 as \'n produk van priemfaktore, van kleinste na grootste. Gebruik ×.', '2 × 3 × 7', 'C', ['42 = 6 × 7. Is 6 prime?', '42 = 6 × 7. Is 6 \'n priemgetal?'], '42 = 6 × 7 = 2 × 3 × 7'),
    Q('Which product shows 72 in prime factors?', 'Watter produk wys 72 in priemfaktore?', 3, 'C', ['Every factor must be prime, and the product must be 72.', 'Elke faktor moet \'n priemgetal wees, en die produk moet 72 wees.'], ['72 = 8 × 9 = 2 × 2 × 2 × 3 × 3. The others have factors that are not prime, or do not make 72.', '72 = 8 × 9 = 2 × 2 × 2 × 3 × 3. Die ander het faktore wat nie priem is nie, of maak nie 72 nie.'], ['8 × 9', '2 × 4 × 9', '2 × 2 × 3 × 3', '2 × 2 × 2 × 3 × 3']),
    Q('What is the biggest prime number smaller than 100?', 'Wat is die grootste priemgetal kleiner as 100?', '97', 'C', ['Count back from 99 and test each odd number with 3, 5 and 7.', 'Tel terug van 99 en toets elke onewe getal met 3, 5 en 7.'], ['99 = 9 × 11, and 98 is even. 97 cannot be divided by 2, 3, 5 or 7, so it is prime.', '99 = 9 × 11, en 98 is ewe. 97 kan nie deur 2, 3, 5 of 7 gedeel word nie, so dit is \'n priemgetal.']),
    Q('Two prime numbers add up to 30. Their product is 221. What is the smaller prime number?', 'Twee priemgetalle se som is 30. Hulle produk is 221. Wat is die kleiner priemgetal?', '13', 'P', ['Pairs of primes that make 30: 7 + 23, 11 + 19, 13 + 17. Test the products.', 'Pare priemgetalle wat 30 maak: 7 + 23, 11 + 19, 13 + 17. Toets die produkte.'], '7 × 23 = 161; 11 × 19 = 209; 13 × 17 = 221')
  ],
  wb: [
    ['Write all the prime numbers', 'Skryf al die priemgetalle', [['smaller than 20', 'kleiner as 20', 2, '2; 3; 5; 7; 11; 13; 17; 19'], ['between 40 and 60', 'tussen 40 en 60', 2, '41; 43; 47; 53; 59']]],
    ['Write each number as a product of prime factors.', 'Skryf elke getal as \'n produk van priemfaktore.', [['20', null, 2, '2 × 2 × 5'], ['54', null, 2, '2 × 3 × 3 × 3'], ['98', null, 2, '2 × 7 × 7']]],
    ['Explain why', 'Verduidelik waarom', [['1 is not a prime number.', '1 nie \'n priemgetal is nie.', 1, '—', '1 has only one factor. A prime number has exactly two.', '1 het net een faktor. \'n Priemgetal het presies twee.'], ['87 is not a prime number.', '87 nie \'n priemgetal is nie.', 1, '3 × 29 = 87', '87 has more than two factors.', '87 het meer as twee faktore.']]],
    ['Write each number as the sum of two prime numbers.', 'Skryf elke getal as die som van twee priemgetalle.', [['12', null, 1, '5 + 7'], ['18', null, 1, '5 + 13', 'or 7 + 11', 'of 7 + 11'], ['24', null, 1, '5 + 19', 'or 7 + 17 or 11 + 13', 'of 7 + 17 of 11 + 13']]]
  ]
}));

writeChapter(1, { en: 'Whole Numbers', af: 'Heelgetalle' }, T, process.argv[2]);
