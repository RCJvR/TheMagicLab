// Grade 6 Math Magician, Chapter 2: Number sentences (one bilingual source).
// Run: node scripts/math-gr6/gen_ch2.js
// CAPS 2011 Gr 6 (2.1 Number sentences): write number sentences for problems; solve by inspection and trial and improvement;
// check by substitution; multiple operations with and without brackets; properties of operations; inverse operations.
// CAPS does not ask learners to know the names of the properties, so the lessons say "swap", "regroup" and "break up".
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch2.js');
const T = [];

/* ───────────── 201 Writing number sentences ───────────── */
T.push(topic({
  id: 201, name: ['Writing number sentences', 'Getallesinne skryf'], full: ['Writing number sentences for problems', 'Getallesinne vir probleme skryf'],
  sticker: 'coins',
  intro: ['A <strong>number sentence</strong> tells a story with numbers and signs. A box □ stands for the number we do not know yet.',
    '\'n <strong>Getallesin</strong> vertel \'n storie met getalle en tekens. \'n Blokkie □ staan vir die getal wat ons nog nie weet nie.'],
  def: [[['What the equal sign means', 'The sign = means that the left side and the right side have <strong>the same value</strong>. So <span class="math">30 + 12 = 6 × 7</span> is true, because both sides are 42. If a problem has two steps, use <strong>brackets ( )</strong> to show which step to do first.'],
    ['Wat die gelykaanteken beteken', 'Die teken = beteken dat die linkerkant en die regterkant <strong>dieselfde waarde</strong> het. So <span class="math">30 + 12 = 6 × 7</span> is waar, want albei kante is 42. As \'n probleem twee stappe het, gebruik <strong>hakies ( )</strong> om te wys watter stap eerste kom.']]],
  ex: [[['From words to a number sentence', ['Sipho has R200. He buys 4 pens for R15 each. How much money is left?', 'The pens cost 4 × 15. We take that away from 200.', 'Number sentence: <span class="math">200 − (4 × 15) = □</span>', 'Solve: <span class="math">200 − 60 = 140</span>. He has R140 left.']],
    ['Van woorde na \'n getallesin', ['Sipho het R200. Hy koop 4 penne teen R15 elk. Hoeveel geld bly oor?', 'Die penne kos 4 × 15. Ons trek dit van 200 af.', 'Getallesin: <span class="math">200 − (4 × 15) = □</span>', 'Los op: <span class="math">200 − 60 = 140</span>. Hy het R140 oor.']]]],
  title: ['Story to Sentence', 'Storie na getallesin'],
  how: ['Read the story. Tap the number sentence that tells the same story.', 'Lees die storie. Tik op die getallesin wat dieselfde storie vertel.'],
  mk: () => '<p data-k="story" style="font-size:19px;margin:10px 0"></p><div class="g4-row" data-k="opts"></div>',
  btn: 'new',
  L: {
    en: { ask: 'Which number sentence fits the story?', good: (s, w) => 'Correct! <b>' + s + '</b><br>' + w, bad: w => 'Not this one. ' + w + ' Try again.',
      items: [
        { t: 'Thabo has R{a}. He buys 3 books that cost R{b} each. How much money is left?', a: [300, 500], b: [40, 90], ok: '{a} − (3 × {b}) = □', no1: '({a} − 3) × {b} = □', no2: '{a} + (3 × {b}) = □', why: 'First find the cost of all 3 books. Then take it away from the money he has.' },
        { t: 'A class has {a} girls and {b} boys. Each learner gets 4 pencils. How many pencils are needed?', a: [12, 22], b: [11, 21], ok: '({a} + {b}) × 4 = □', no1: '{a} + ({b} × 4) = □', no2: '({a} + {b}) ÷ 4 = □', why: 'First find how many learners there are. Every learner gets 4 pencils.' },
        { t: '{a} apples are packed equally into {b} boxes. Then 6 apples are taken out of one box. How many apples are left in that box?', a: [120, 240], b: [6, 12], div: 1, ok: '({a} ÷ {b}) − 6 = □', no1: '({a} − 6) ÷ {b} = □', no2: '({a} × {b}) − 6 = □', why: 'First share to find how many apples are in one box. Then 6 are taken out of that box.' },
        { t: 'Zanele thinks of a number. She multiplies it by {b}. Her answer is {a}. What was her number?', a: [60, 140], b: [4, 9], div: 1, ok: '□ × {b} = {a}', no1: '{a} × {b} = □', no2: '□ ÷ {b} = {a}', why: 'We do not know the starting number, so the box comes first. The answer is given.' },
        { t: 'A bus has {a} passengers. At a stop 14 get off and {b} get on. How many passengers are on the bus now?', a: [30, 60], b: [5, 25], ok: '{a} − 14 + {b} = □', no1: '{a} + 14 − {b} = □', no2: '{a} − 14 − {b} = □', why: 'Getting off makes the number smaller. Getting on makes it bigger.' },
        { t: 'A farmer has 5 rows with {a} trees each and 2 rows with {b} trees each. How many trees are there?', a: [12, 30], b: [31, 45], ok: '(5 × {a}) + (2 × {b}) = □', no1: '7 × ({a} + {b}) = □', no2: '(5 + {a}) × (2 + {b}) = □', why: 'Find the trees in each group of rows. Then add the two answers.' }
      ] },
    af: { ask: 'Watter getallesin pas by die storie?', good: (s, w) => 'Reg! <b>' + s + '</b><br>' + w, bad: w => 'Nie hierdie een nie. ' + w + ' Probeer weer.',
      items: [
        { t: 'Thabo het R{a}. Hy koop 3 boeke wat R{b} elk kos. Hoeveel geld bly oor?', a: [300, 500], b: [40, 90], ok: '{a} − (3 × {b}) = □', no1: '({a} − 3) × {b} = □', no2: '{a} + (3 × {b}) = □', why: 'Vind eers wat al 3 boeke kos. Trek dit dan af van die geld wat hy het.' },
        { t: '\'n Klas het {a} meisies en {b} seuns. Elke leerder kry 4 potlode. Hoeveel potlode is nodig?', a: [12, 22], b: [11, 21], ok: '({a} + {b}) × 4 = □', no1: '{a} + ({b} × 4) = □', no2: '({a} + {b}) ÷ 4 = □', why: 'Vind eers hoeveel leerders daar is. Elke leerder kry 4 potlode.' },
        { t: '{a} appels word gelykop in {b} bokse gepak. Dan word 6 appels uit een boks gehaal. Hoeveel appels is nog in daardie boks?', a: [120, 240], b: [6, 12], div: 1, ok: '({a} ÷ {b}) − 6 = □', no1: '({a} − 6) ÷ {b} = □', no2: '({a} × {b}) − 6 = □', why: 'Deel eers om te vind hoeveel appels in een boks is. Dan word 6 uit daardie boks gehaal.' },
        { t: 'Zanele dink aan \'n getal. Sy vermenigvuldig dit met {b}. Haar antwoord is {a}. Wat was haar getal?', a: [60, 140], b: [4, 9], div: 1, ok: '□ × {b} = {a}', no1: '{a} × {b} = □', no2: '□ ÷ {b} = {a}', why: 'Ons weet nie wat die begingetal is nie, so die blokkie kom eerste. Die antwoord word gegee.' },
        { t: '\'n Bus het {a} passasiers. By \'n halte klim 14 af en {b} klim op. Hoeveel passasiers is nou op die bus?', a: [30, 60], b: [5, 25], ok: '{a} − 14 + {b} = □', no1: '{a} + 14 − {b} = □', no2: '{a} − 14 − {b} = □', why: 'As mense afklim, word die getal kleiner. As mense opklim, word dit groter.' },
        { t: '\'n Boer het 5 rye met {a} bome elk en 2 rye met {b} bome elk. Hoeveel bome is daar?', a: [12, 30], b: [31, 45], ok: '(5 × {a}) + (2 × {b}) = □', no1: '7 × ({a} + {b}) = □', no2: '(5 + {a}) × (2 + {b}) = □', why: 'Vind die bome in elke groep rye. Tel dan die twee antwoorde op.' }
      ] }
  },
  fn: S.s201,
  tip: ['First ask: “What do I not know?” That is the box. Then ask: “What happens first?” Put that step in brackets.', 'Vra eers: “Wat weet ek nie?” Dit is die blokkie. Vra dan: “Wat gebeur eerste?” Sit daardie stap in hakies.'],
  qs: [
    Q('Which number sentence fits? “Ayanda buys 6 packs of 12 eggs and 5 eggs break.”', 'Watter getallesin pas? “Ayanda koop 6 pakke van 12 eiers en 5 eiers breek.”', 2, 'K', ['First find all the eggs, then take away the broken ones.', 'Vind eers al die eiers en trek dan die stukkendes af.'], '(6 × 12) − 5 = 67', ['6 × (12 − 5) = □', '(6 + 12) − 5 = □', '(6 × 12) − 5 = □', '(6 × 12) + 5 = □']),
    Q('Which number sentence fits? “A number divided by 8 gives 15.”', 'Watter getallesin pas? “\'n Getal gedeel deur 8 gee 15.”', 0, 'K', ['The unknown number comes first.', 'Die onbekende getal kom eerste.'], ['□ ÷ 8 = 15. The number is 15 × 8 = 120.', '□ ÷ 8 = 15. Die getal is 15 × 8 = 120.'], ['□ ÷ 8 = 15', '8 ÷ □ = 15', '15 ÷ 8 = □', '□ × 8 = 15']),
    Q('There are 250 chairs in the hall. 3 classes of 42 learners each sit down. How many chairs are empty?', 'Daar is 250 stoele in die saal. 3 klasse van 42 leerders elk gaan sit. Hoeveel stoele is leeg?', '124', 'R', ['250 − (3 × 42) = □', '250 − (3 × 42) = □'], '3 × 42 = 126; 250 − 126 = 124'),
    Q('Write the number that makes both sides equal: 48 + 16 = 8 × □', 'Skryf die getal wat albei kante gelyk maak: 48 + 16 = 8 × □', '8', 'R', ['Work out the left side first.', 'Werk eers die linkerkant uit.'], '48 + 16 = 64; 64 = 8 × 8'),
    Q('Which story fits (90 − 30) ÷ 4 = □?', 'Watter storie pas by (90 − 30) ÷ 4 = □?', 1, 'C', ['30 is taken away first. Then the rest is shared by 4.', '30 word eerste weggeneem. Dan word die res deur 4 gedeel.'], '(90 − 30) ÷ 4 = 15', [['Lindi has R90. She shares it between 4 friends and then spends R30.', 'Lindi has R90. She spends R30 and shares the rest equally between 4 friends.', 'Lindi has R90. She gives R30 to each of 4 friends.', 'Lindi has R90. She earns R30 and shares it between 4 friends.'], ['Lindi het R90. Sy verdeel dit tussen 4 vriende en gee dan R30 uit.', 'Lindi het R90. Sy gee R30 uit en verdeel die res gelykop tussen 4 vriende.', 'Lindi het R90. Sy gee R30 vir elk van 4 vriende.', 'Lindi het R90. Sy verdien R30 en verdeel dit tussen 4 vriende.']]),
    Q('A taxi trip costs R18 for each person. A group pays R144. Solve □ × 18 = 144 to find how many people there are.', '\'n Taxirit kos R18 per persoon. \'n Groep betaal R144. Los □ × 18 = 144 op om te vind hoeveel mense daar is.', '8', 'R', ['Try □ = 5, then a bigger number.', 'Probeer □ = 5, dan \'n groter getal.'], '8 × 18 = 144'),
    Q('Musa saves R35 every week. He already has R90. Which number sentence shows when he will have R300?', 'Musa spaar R35 elke week. Hy het reeds R90. Watter getallesin wys wanneer hy R300 sal hê?', 3, 'C', ['The number of weeks is unknown. Each week adds R35.', 'Die aantal weke is onbekend. Elke week tel R35 by.'], '90 + (6 × 35) = 300', ['(90 + 35) × □ = 300', '90 × □ + 35 = 300', '300 + 90 = □ × 35', '90 + (□ × 35) = 300']),
    Q('A school orders 8 boxes with 24 books each. It shares the books equally between 6 classes. How many books does each class get?', '\'n Skool bestel 8 bokse met 24 boeke elk. Die boeke word gelykop tussen 6 klasse verdeel. Hoeveel boeke kry elke klas?', '32', 'P', ['(8 × 24) ÷ 6 = □', '(8 × 24) ÷ 6 = □'], '8 × 24 = 192; 192 ÷ 6 = 32')
  ],
  wb: [
    ['Write a number sentence with □ for each problem. Then solve it.', 'Skryf \'n getallesin met □ vir elke probleem. Los dit dan op.', [['A shop has 480 cool drinks. It sells 7 boxes of 24. How many are left?', '\'n Winkel het 480 koeldranke. Hy verkoop 7 bokse van 24. Hoeveel bly oor?', 3, '480 − (7 × 24) = 312'], ['A rope of 96 m is cut into 8 equal pieces. 3 m is then cut off one piece. How long is that piece now?', '\'n Tou van 96 m word in 8 gelyke stukke gesny. Dan word 3 m van een stuk afgesny. Hoe lank is daardie stuk nou?', 3, '(96 ÷ 8) − 3 = 9', 'The piece is 9 m long.', 'Die stuk is 9 m lank.'], ['I multiply a number by 9 and get 135.', 'Ek vermenigvuldig \'n getal met 9 en kry 135.', 2, '□ × 9 = 135; □ = 15']]],
    ['Write a story for this number sentence and solve it: (15 + 25) × 3 = □', 'Skryf \'n storie vir hierdie getallesin en los dit op: (15 + 25) × 3 = □', [['', '', 3, '120', 'Any story where 15 and 25 are added first and the total is taken 3 times.', 'Enige storie waar 15 en 25 eers opgetel word en die totaal 3 keer geneem word.']]],
    ['Fill in the missing number so that both sides are equal.', 'Vul die ontbrekende getal in sodat albei kante gelyk is.', [['120 − 45 = 5 × □', null, 2, '15', '75 = 5 × 15', '75 = 5 × 15'], ['□ + 36 = 9 × 11', null, 2, '63', '99 − 36 = 63', '99 − 36 = 63']]]
  ]
}));

/* ───────────── 202 Brackets and the order of operations ───────────── */
T.push(topic({
  id: 202, name: ['Order of operations', 'Volgorde van bewerkings'], full: ['Brackets and the order of operations', 'Hakies en die volgorde van bewerkings'],
  sticker: 'traffic-light',
  intro: ['What is 2 + 3 × 4? One friend says 20 and another says 14. Everyone must follow <strong>the same order</strong>, or the answers will be different.',
    'Wat is 2 + 3 × 4? Een maat sê 20 en \'n ander sê 14. Almal moet <strong>dieselfde volgorde</strong> volg, anders verskil die antwoorde.'],
  def: [[['The order', '<strong>1.</strong> Do what is inside <strong>brackets</strong> first.<br><strong>2.</strong> Then do <strong>× and ÷</strong>, from left to right.<br><strong>3.</strong> Then do <strong>+ and −</strong>, from left to right.<br>So <span class="math">2 + 3 × 4 = 2 + 12 = 14</span>.'],
    ['Die volgorde', '<strong>1.</strong> Doen eers wat binne <strong>hakies</strong> is.<br><strong>2.</strong> Doen dan <strong>× en ÷</strong>, van links na regs.<br><strong>3.</strong> Doen dan <strong>+ en −</strong>, van links na regs.<br>So <span class="math">2 + 3 × 4 = 2 + 12 = 14</span>.']]],
  ex: [[['Worked examples', ['<span class="math">(12 + 8) × 5 = 20 × 5 = 100</span>', '<span class="math">12 + 8 × 5 = 12 + 40 = 52</span>. Without brackets, × comes first.', '<span class="math">60 − 24 ÷ 6 + 3 = 60 − 4 + 3 = 59</span>. The last two steps go from left to right.', '<span class="math">(23 − 7) × (8 ÷ 4) = 16 × 2 = 32</span>']],
    ['Uitgewerkte voorbeelde', ['<span class="math">(12 + 8) × 5 = 20 × 5 = 100</span>', '<span class="math">12 + 8 × 5 = 12 + 40 = 52</span>. Sonder hakies kom × eerste.', '<span class="math">60 − 24 ÷ 6 + 3 = 60 − 4 + 3 = 59</span>. Die laaste twee stappe gaan van links na regs.', '<span class="math">(23 − 7) × (8 ÷ 4) = 16 × 2 = 32</span>']]],
    [['Where must the brackets go? 5 + 3 × 4 − 2 = 30', ['Without brackets: <span class="math">5 + 12 − 2 = 15</span>. That is not 30.', 'Try brackets in one place at a time. <span class="math">5 + 3 × (4 − 2) = 5 + 6 = 11</span>. Not 30.', '<span class="math">(5 + 3) × 4 − 2 = 32 − 2 = 30</span> ✓ So the brackets go around 5 + 3.']],
    ['Waar moet die hakies kom? 5 + 3 × 4 − 2 = 30', ['Sonder hakies: <span class="math">5 + 12 − 2 = 15</span>. Dit is nie 30 nie.', 'Probeer hakies op een plek op \'n slag. <span class="math">5 + 3 × (4 − 2) = 5 + 6 = 11</span>. Nie 30 nie.', '<span class="math">(5 + 3) × 4 − 2 = 32 − 2 = 30</span> ✓ So die hakies kom om 5 + 3.']]]],
  title: ['Which Step First?', 'Watter stap eerste?'],
  how: ['Tap the sign (+, −, × or ÷) that must be done next. Go on until one number is left.', 'Tik op die teken (+, −, × of ÷) wat volgende gedoen moet word. Gaan aan totdat een getal oorbly.'],
  mk: () => '<div class="g4-row" data-k="line" style="align-items:center;gap:6px;min-height:52px"></div><ul class="g4-steps" data-k="log" style="list-style:none;padding-left:0;font-size:18px"></ul>',
  btn: 'new',
  L: {
    en: { op: { '+': 'add', '−': 'subtract', '×': 'multiply', '÷': 'divide' }, ask: 'Which sign do you do first? Tap it.', bracket: 'Look at the brackets. Do the step inside the brackets first.', times: 'There is still a × or a ÷. Do that before + and −.', left: 'These steps are equally strong, so work from <b>left to right</b>.',
      step: s => 'Yes: ' + s + '. What comes next?', done: (v, n) => 'The answer is <b>' + v + '</b>. ' + (n ? 'Try another one and see if you can do it with no wrong taps.' : 'Every step was in the right order!') },
    af: { op: { '+': 'tel op', '−': 'trek af', '×': 'vermenigvuldig', '÷': 'deel' }, ask: 'Watter teken doen jy eerste? Tik daarop.', bracket: 'Kyk na die hakies. Doen eers die stap binne die hakies.', times: 'Daar is nog \'n × of \'n ÷. Doen dit voor + en −.', left: 'Hierdie stappe is ewe sterk, so werk van <b>links na regs</b>.',
      step: s => 'Ja: ' + s + '. Wat kom volgende?', done: (v, n) => 'Die antwoord is <b>' + v + '</b>. ' + (n ? 'Probeer nog een en kyk of jy dit sonder verkeerde tikke kan doen.' : 'Elke stap was in die regte volgorde!') }
  },
  fn: S.s202,
  tip: ['Write one step on each line. Copy the parts you have not done yet, so nothing gets lost.', 'Skryf een stap op elke reël. Skryf die dele oor wat jy nog nie gedoen het nie, sodat niks wegraak nie.'],
  qs: [
    Q('What is the first step in 50 − 6 × 7?', 'Wat is die eerste stap in 50 − 6 × 7?', 1, 'K', ['There are no brackets. × comes before −.', 'Daar is geen hakies nie. × kom voor −.'], '50 − 6 × 7 = 50 − 42 = 8', ['50 − 6', '6 × 7', '50 × 7', '50 − 7']),
    Q('Work out: 18 + 6 × 5', 'Werk uit: 18 + 6 × 5', '48', 'R', ['Do 6 × 5 first.', 'Doen eers 6 × 5.'], '18 + 6 × 5 = 18 + 30 = 48'),
    Q('Work out: (18 + 6) × 5', 'Werk uit: (18 + 6) × 5', '120', 'R', ['Do the brackets first.', 'Doen eers die hakies.'], '(18 + 6) × 5 = 24 × 5 = 120'),
    Q('Work out: (88 ÷ 4) − (88 ÷ 11)', 'Werk uit: (88 ÷ 4) − (88 ÷ 11)', '14', 'R', ['Work out each bracket, then subtract.', 'Werk elke hakie uit en trek dan af.'], '(88 ÷ 4) − (88 ÷ 11) = 22 − 8 = 14'),
    Q('Work out: 100 − 45 ÷ 9 + 7', 'Werk uit: 100 − 45 ÷ 9 + 7', '102', 'C', ['Do 45 ÷ 9 first. Then go from left to right.', 'Doen eers 45 ÷ 9. Gaan dan van links na regs.'], '100 − 45 ÷ 9 + 7 = 100 − 5 + 7 = 102'),
    Q('Which number sentence is true?', 'Watter getallesin is waar?', 2, 'C', ['Work out each left side in the right order.', 'Werk elke linkerkant in die regte volgorde uit.'], ['20 − 8 ÷ 4 = 20 − 2 = 18. The others are 18, 10 and 26.', '20 − 8 ÷ 4 = 20 − 2 = 18. Die ander is 18, 10 en 26.'], ['4 + 2 × 7 = 42', '30 − 12 − 8 = 26', '20 − 8 ÷ 4 = 18', '5 × 4 + 6 = 50']),
    Q('Where must the brackets go to make this true? 9 + 3 × 6 − 4 = 15', 'Waar moet die hakies kom om dit waar te maak? 9 + 3 × 6 − 4 = 15', 3, 'C', ['Try each choice. Do the brackets first.', 'Probeer elke keuse. Doen die hakies eerste.'], '9 + 3 × (6 − 4) = 9 + 3 × 2 = 15', ['(9 + 3) × 6 − 4', '9 + (3 × 6) − 4', '(9 + 3) × (6 − 4)', '9 + 3 × (6 − 4)']),
    Q('A ticket costs R65 for an adult and R40 for a child. Find the cost for 2 adults and 3 children: 2 × 65 + 3 × 40', '\'n Kaartjie kos R65 vir \'n grootmens en R40 vir \'n kind. Vind die koste vir 2 grootmense en 3 kinders: 2 × 65 + 3 × 40', 'R250', 'P', ['Do both multiplications first. Then add.', 'Doen eers albei vermenigvuldigings. Tel dan op.'], '2 × 65 + 3 × 40 = 130 + 120 = 250')
  ],
  wb: [
    ['Work out. Show every step.', 'Werk uit. Wys elke stap.', [['12 − (4 + 2) + 5', null, 2, '11', '12 − 6 + 5 = 11'], ['(79 + 21) ÷ 2', null, 2, '50', '100 ÷ 2 = 50'], ['7 × 8 − 36 ÷ 4', null, 2, '47', '56 − 9 = 47'], ['(45 − 17) × (30 ÷ 6)', null, 2, '140', '28 × 5 = 140']]],
    ['Write brackets in the right place to make each number sentence true.', 'Skryf hakies op die regte plek om elke getallesin waar te maak.', [['8 × 5 + 4 = 72', null, 1, '8 × (5 + 4) = 72'], ['60 ÷ 3 + 7 = 6', null, 1, '60 ÷ (3 + 7) = 6'], ['25 − 10 + 5 × 2 = 40', null, 2, '(25 − 10 + 5) × 2 = 40']]],
    ['Naledi says 40 − 10 × 3 = 90. What mistake did she make? Write the right answer.', 'Naledi sê 40 − 10 × 3 = 90. Watter fout het sy gemaak? Skryf die regte antwoord.', [['', '', 2, '10', 'She subtracted first. × comes first: 40 − 30 = 10.', 'Sy het eerste afgetrek. × kom eerste: 40 − 30 = 10.']]]
  ]
}));

/* ───────────── 203 Swap, regroup, break up ───────────── */
const area = `<svg viewBox="0 0 320 190" style="display:block;width:100%;max-width:320px;margin:10px 0" role="img" aria-hidden="true"><g stroke="currentColor" stroke-width="2"><rect x="50" y="34" width="180" height="100" fill="#f59e0b" fill-opacity=".35"/><rect x="230" y="34" width="70" height="100" fill="#38bdf8" fill-opacity=".35"/><rect x="50" y="134" width="180" height="46" fill="#84cc16" fill-opacity=".35"/><rect x="230" y="134" width="70" height="46" fill="#f472b6" fill-opacity=".35"/></g><g font-size="20" font-weight="800" text-anchor="middle" fill="currentColor"><text x="140" y="26">20</text><text x="265" y="26">7</text><text x="26" y="92">20</text><text x="26" y="164">5</text><text x="140" y="92">400</text><text x="265" y="92">140</text><text x="140" y="164">100</text><text x="265" y="164">?</text></g></svg>`;
const area2 = (A => area.replace(/>[\d?]+<\/text>/g, () => '>' + A.shift() + '</text>'))(['20', '6', '40', '3', '800', '240', '60', '?']); // for the practice question: 43 × 26
T.push(topic({
  id: 203, name: ['Clever calculating', 'Slim bereken'], full: ['Swap, regroup and break up numbers', 'Ruil, hergroepeer en breek getalle op'],
  sticker: 'bulb',
  intro: ['25 × 17 × 4 looks hard. But 25 × 4 = 100, so the answer is 1 700. Good calculators look for an <strong>easier way</strong> first.',
    '25 × 17 × 4 lyk moeilik. Maar 25 × 4 = 100, so die antwoord is 1 700. Mense wat goed kan reken, soek eers \'n <strong>makliker manier</strong>.'],
  def: [[['Three things you may do', '<strong>Swap</strong> (+ and ×): <span class="math">37 × 9 = 9 × 37</span><br><strong>Regroup</strong> (+ and ×): <span class="math">(18 × 4) × 5 = 18 × (4 × 5)</span><br><strong>Break up</strong>: <span class="math">6 × 43 = (6 × 40) + (6 × 3)</span><br>You may <strong>not</strong> swap or regroup with − and ÷: 8 − 5 is not the same as 5 − 8.'],
    ['Drie dinge wat jy mag doen', '<strong>Ruil</strong> (+ en ×): <span class="math">37 × 9 = 9 × 37</span><br><strong>Hergroepeer</strong> (+ en ×): <span class="math">(18 × 4) × 5 = 18 × (4 × 5)</span><br><strong>Breek op</strong>: <span class="math">6 × 43 = (6 × 40) + (6 × 3)</span><br>Jy mag <strong>nie</strong> met − en ÷ ruil of hergroepeer nie: 8 − 5 is nie dieselfde as 5 − 8 nie.']],
    [['0 and 1', 'Add or subtract 0: the number stays the same. Multiply or divide by 1: the number stays the same. Multiply by 0: the answer is 0. A number divided by itself is 1.'],
      ['0 en 1', 'Tel 0 by of trek 0 af: die getal bly dieselfde. Vermenigvuldig of deel met 1: die getal bly dieselfde. Vermenigvuldig met 0: die antwoord is 0. \'n Getal gedeel deur homself is 1.']]],
  ex: [[['Break up 25 × 27' + area, ['25 = 20 + 5 and 27 = 20 + 7, so the rectangle has four parts.', '<span class="math">20 × 20 = 400; 20 × 7 = 140; 5 × 20 = 100; 5 × 7 = 35</span>', '<span class="math">400 + 140 + 100 + 35 = 675</span>', 'So <span class="math">25 × 27 = 675</span>.']],
    ['Breek 25 × 27 op' + area, ['25 = 20 + 5 en 27 = 20 + 7, so die reghoek het vier dele.', '<span class="math">20 × 20 = 400; 20 × 7 = 140; 5 × 20 = 100; 5 × 7 = 35</span>', '<span class="math">400 + 140 + 100 + 35 = 675</span>', 'So <span class="math">25 × 27 = 675</span>.']]],
    [['A number that is almost round', ['7 × 98: 98 is 2 less than 100. Work out <span class="math">7 × 100 = 700</span>.', 'That is 2 groups of 7 too many, so take them away: <span class="math">700 − 7 × 2 = 700 − 14 = 686</span>.', '29 × 16: 29 is 1 less than 30. <span class="math">30 × 16 = 480</span>. That is one group of 16 too many: <span class="math">480 − 16 = 464</span>.']],
    ['\'n Getal wat amper rond is', ['7 × 98: 98 is 2 minder as 100. Werk uit <span class="math">7 × 100 = 700</span>.', 'Dit is 2 groepe van 7 te veel, so trek hulle af: <span class="math">700 − 7 × 2 = 700 − 14 = 686</span>.', '29 × 16: 29 is 1 minder as 30. <span class="math">30 × 16 = 480</span>. Dit is een groep van 16 te veel: <span class="math">480 − 16 = 464</span>.']]]],
  title: ['Break-up Rectangle', 'Opbreek-reghoek'],
  how: ['Each number is broken up into tens and units. Fill in the four parts. Then add them.', 'Elke getal is in tiene en ene opgebreek. Vul die vier dele in. Tel hulle dan op.'],
  mk: () => '<div class="g4-big" data-k="task" style="font-size:21px"></div><div data-k="box"></div>',
  L: {
    en: { total: 'Total', ask: 'Fill in all five answers, then tap Check.', good: (p, t) => 'Correct! ' + p + ' = <b>' + t + '</b>', badSum: 'The four parts are right. Add them again to find the total.', bad: (a, b) => 'Look at ' + a + ' × ' + b + '. Think of the times table first, then count the zeros.' },
    af: { total: 'Totaal', ask: 'Vul al vyf antwoorde in en tik dan op Toets.', good: (p, t) => 'Reg! ' + p + ' = <b>' + t + '</b>', badSum: 'Die vier dele is reg. Tel hulle weer op om die totaal te vind.', bad: (a, b) => 'Kyk na ' + a + ' × ' + b + '. Dink eers aan die maaltafel en tel dan die nulle.' }
  },
  fn: S.s203,
  tip: ['Look for friendly pairs: 25 × 4 = 100, 5 × 20 = 100, 2 × 50 = 100 and 125 × 8 = 1 000.', 'Soek maklike pare: 25 × 4 = 100, 5 × 20 = 100, 2 × 50 = 100 en 125 × 8 = 1 000.'],
  qs: [
    Q('Which one is equal to 46 × 19?', 'Watter een is gelyk aan 46 × 19?', 0, 'K', ['You may swap the numbers when you multiply.', 'Jy mag die getalle omruil as jy vermenigvuldig.'], '46 × 19 = 19 × 46', ['19 × 46', '46 + 19', '(40 × 19) + 6', '46 × 10 + 9']),
    Q('Use an easy pair to work out 25 × 13 × 4.', 'Gebruik \'n maklike paar om 25 × 13 × 4 uit te werk.', '1 300', 'R', ['25 × 4 = 100', '25 × 4 = 100'], '25 × 4 × 13 = 100 × 13 = 1 300'),
    Q('Fill in the missing number: 7 × 58 = (7 × 50) + (7 × □)', 'Vul die ontbrekende getal in: 7 × 58 = (7 × 50) + (7 × □)', '8', 'K', ['58 = 50 + □', '58 = 50 + □'], '7 × 58 = (7 × 50) + (7 × 8)'),
    Q('The rectangle shows 43 × 26. What number must replace the question mark?' + area2, 'Die reghoek wys 43 × 26. Watter getal moet in die plek van die vraagteken kom?' + area2, '18', 'R', ['Multiply the 3 next to the part by the 6 above it.', 'Vermenigvuldig die 3 langs die deel met die 6 daarbo.'], '3 × 6 = 18'),
    Q('Which one is equal to 39 × 14?', 'Watter een is gelyk aan 39 × 14?', 2, 'C', ['39 is 1 less than 40.', '39 is 1 minder as 40.'], '39 × 14 = (40 × 14) − (1 × 14) = 560 − 14 = 546', ['39 × (10 × 4)', '(30 × 10) + (9 × 4)', '(40 × 14) − 14', '(40 × 14) − 1']),
    Q('Which number sentence is NOT true?', 'Watter getallesin is NIE waar nie?', 3, 'C', ['Which operation may you not swap or regroup?', 'Watter bewerking mag jy nie omruil of hergroepeer nie?'], ['(40 ÷ 8) ÷ 2 = 5 ÷ 2, but 40 ÷ (8 ÷ 2) = 40 ÷ 4 = 10. They are not equal.', '(40 ÷ 8) ÷ 2 = 5 ÷ 2, maar 40 ÷ (8 ÷ 2) = 40 ÷ 4 = 10. Hulle is nie gelyk nie.'], ['(17 + 28) + 12 = 17 + (28 + 12)', '(6 × 5) × 8 = 6 × (5 × 8)', '9 × 32 = (9 × 30) + (9 × 2)', '(40 ÷ 8) ÷ 2 = 40 ÷ (8 ÷ 2)']),
    Q('Work out 8 × 99 in a clever way.', 'Werk 8 × 99 op \'n slim manier uit.', '792', 'C', ['99 = 100 − 1', '99 = 100 − 1'], '8 × 99 = (8 × 100) − (8 × 1) = 800 − 8 = 792'),
    Q('Busi packs 12 rows of 35 tiles in the morning and 8 rows of 35 tiles in the afternoon. How many tiles does she pack altogether?', 'Busi pak in die oggend 12 rye van 35 teëls en in die middag 8 rye van 35 teëls. Hoeveel teëls pak sy altesaam?', '700', 'P', ['All the rows have 35 tiles. How many rows are there?', 'Al die rye het 35 teëls. Hoeveel rye is daar?'], '(12 × 35) + (8 × 35) = 20 × 35 = 700')
  ],
  wb: [
    ['Work out in the easiest way. Show what you did.', 'Werk op die maklikste manier uit. Wys wat jy gedoen het.', [['5 × 37 × 20', null, 2, '3 700', '5 × 20 = 100; 100 × 37 = 3 700'], ['68 + 47 + 32', null, 2, '147', '68 + 32 = 100; 100 + 47 = 147'], ['125 × 9 × 8', null, 2, '9 000', '125 × 8 = 1 000; 1 000 × 9 = 9 000'], ['6 × 98', null, 2, '588', '(6 × 100) − (6 × 2) = 588']]],
    ['Draw a rectangle with four parts to work out each product.', 'Teken \'n reghoek met vier dele om elke produk uit te werk.', [['34 × 26', null, 3, '884', '600 + 180 + 80 + 24 = 884'], ['43 × 18', null, 3, '774', '400 + 320 + 30 + 24 = 774']]],
    ['Write only the answer.', 'Skryf net die antwoord.', [['67 154 ÷ 67 154', null, 1, '1'], ['8 906 × 0', null, 1, '0'], ['92 × 1', null, 1, '92'], ['6 997 + 6 − 6', null, 1, '6 997']]]
  ]
}));

/* ───────────── 204 Inverse operations and solving ───────────── */
T.push(topic({
  id: 204, name: ['Solving number sentences', 'Getallesinne oplos'], full: ['Solving number sentences with inverse operations', 'Getallesinne met omgekeerde bewerkings oplos'],
  sticker: 'magnet',
  intro: ['You tie your shoe, then you untie it. In Mathematics we can also <strong>undo</strong> a step. Undoing helps us to find the number in the box.',
    'Jy maak jou skoen vas en dan maak jy dit weer los. In Wiskunde kan ons ook \'n stap <strong>ongedaan maak</strong>. So vind ons die getal in die blokkie.'],
  def: [[['Inverse operations', 'Inverse operations undo each other. <strong>+ undoes −</strong> and <strong>× undoes ÷</strong>.<br>So 38 ÷ 2 × 2 = 38, and 79 − 4 + 4 = 79.<br>If there are two steps, undo the <strong>last step first</strong>.'],
    ['Omgekeerde bewerkings', 'Omgekeerde bewerkings maak mekaar ongedaan. <strong>+ maak − ongedaan</strong> en <strong>× maak ÷ ongedaan</strong>.<br>So 38 ÷ 2 × 2 = 38, en 79 − 4 + 4 = 79.<br>As daar twee stappe is, maak die <strong>laaste stap eerste</strong> ongedaan.']]],
  ex: [[['Solve (□ × 6) + 18 = 102', ['The last step was + 18. Undo it: <span class="math">102 − 18 = 84</span>', 'The step before was × 6. Undo it: <span class="math">84 ÷ 6 = 14</span>', 'So □ = 14.', 'Check by putting 14 in the box: <span class="math">(14 × 6) + 18 = 84 + 18 = 102</span> ✓']],
    ['Los (□ × 6) + 18 = 102 op', ['Die laaste stap was + 18. Maak dit ongedaan: <span class="math">102 − 18 = 84</span>', 'Die stap voor dit was × 6. Maak dit ongedaan: <span class="math">84 ÷ 6 = 14</span>', 'So □ = 14.', 'Toets deur 14 in die blokkie te sit: <span class="math">(14 × 6) + 18 = 84 + 18 = 102</span> ✓']]],
    [['Try and improve', ['You can also guess a number, test it, and then make a better guess.', 'Solve 7 × □ − 5 = 100. Try 10: <span class="math">7 × 10 − 5 = 65</span>. Too small.', 'Try 16: <span class="math">7 × 16 − 5 = 107</span>. A little too big.', 'Try 15: <span class="math">7 × 15 − 5 = 100</span> ✓ So □ = 15.']],
      ['Probeer en verbeter', ['Jy kan ook \'n getal raai, dit toets en dan \'n beter raaiskoot maak.', 'Los 7 × □ − 5 = 100 op. Probeer 10: <span class="math">7 × 10 − 5 = 65</span>. Te klein.', 'Probeer 16: <span class="math">7 × 16 − 5 = 107</span>. Effens te groot.', 'Probeer 15: <span class="math">7 × 15 − 5 = 100</span> ✓ So □ = 15.']]]],
  title: ['Undo Machine', 'Ongedaan-masjien'],
  how: ['A number went into the machine on the left. You see only what came out. Undo the steps, one by one, to find the number.', '\'n Getal het links by die masjien ingegaan. Jy sien net wat uitgekom het. Maak die stappe een vir een ongedaan om die getal te vind.'],
  mk: () => '<div class="g4-row" data-k="chain" style="align-items:center;gap:6px"></div><div class="g4-row" data-k="pad"></div><ul class="g4-steps" data-k="log" style="list-style:none;padding-left:0;font-size:18px"></ul>',
  btn: 'new',
  L: {
    en: { ask: n => 'Start at <b>' + n + '</b>. Which button undoes the <b>last</b> step of the machine?', same: s => 'That does not undo the step <b>' + s + '</b>. Use the inverse operation: + and −, or × and ÷.', order: s => 'That is an inverse, but not yet! The last step was <b>' + s + '</b>. Undo it first.',
      step: (s, v) => 'Good. You undid ' + s + ' and you are at ' + v + '. Now undo the step before it.', done: (x, c) => 'The number was <b>' + x + '</b>.<br>Check: ' + c + ' ✓' },
    af: { ask: n => 'Begin by <b>' + n + '</b>. Watter knoppie maak die <b>laaste</b> stap van die masjien ongedaan?', same: s => 'Dit maak nie die stap <b>' + s + '</b> ongedaan nie. Gebruik die omgekeerde bewerking: + en −, of × en ÷.', order: s => 'Dit is \'n omgekeerde bewerking, maar nog nie nou nie! Die laaste stap was <b>' + s + '</b>. Maak dit eerste ongedaan.',
      step: (s, v) => 'Goed. Jy het ' + s + ' ongedaan gemaak en is nou by ' + v + '. Maak nou die stap voor dit ongedaan.', done: (x, c) => 'Die getal was <b>' + x + '</b>.<br>Toets: ' + c + ' ✓' }
  },
  fn: S.s204,
  tip: ['Always put your answer back in the box and work it out. If both sides are equal, your answer is right.', 'Sit altyd jou antwoord terug in die blokkie en werk dit uit. As albei kante gelyk is, is jou antwoord reg.'],
  qs: [
    Q('Which step undoes × 12?', 'Watter stap maak × 12 ongedaan?', 3, 'K', ['× and ÷ are inverse operations.', '× en ÷ is omgekeerde bewerkings.'], '7 × 12 = 84; 84 ÷ 12 = 7', ['− 12', '+ 12', '× 12', '÷ 12']),
    Q('Solve: □ − 260 = 415', 'Los op: □ − 260 = 415', '675', 'R', ['Undo − 260 by adding 260.', 'Maak − 260 ongedaan deur 260 by te tel.'], '415 + 260 = 675; 675 − 260 = 415'),
    Q('Solve: □ ÷ 7 = 25', 'Los op: □ ÷ 7 = 25', '175', 'R', ['Undo ÷ 7 by multiplying.', 'Maak ÷ 7 ongedaan deur te vermenigvuldig.'], '25 × 7 = 175; 175 ÷ 7 = 25'),
    Q('What is 7 997 ÷ 6 × 6? Do not use long division.', 'Wat is 7 997 ÷ 6 × 6? Moenie langdeling gebruik nie.', '7 997', 'C', ['What does × 6 do to ÷ 6?', 'Wat doen × 6 aan ÷ 6?'], ['× 6 undoes ÷ 6, so the number does not change: 7 997.', '× 6 maak ÷ 6 ongedaan, so die getal verander nie: 7 997.']),
    Q('Solve: (□ × 5) − 20 = 80', 'Los op: (□ × 5) − 20 = 80', '20', 'R', ['Undo − 20 first. Then undo × 5.', 'Maak − 20 eerste ongedaan. Maak dan × 5 ongedaan.'], '80 + 20 = 100; 100 ÷ 5 = 20'),
    Q('Solve: (□ + 9) × 4 = 100', 'Los op: (□ + 9) × 4 = 100', '16', 'C', ['The last step is × 4. Undo it first.', 'Die laaste stap is × 4. Maak dit eerste ongedaan.'], '100 ÷ 4 = 25; 25 − 9 = 16'),
    Q('Palesa tries □ = 12 in 9 × □ + 4 = 130. What must she do next?', 'Palesa probeer □ = 12 in 9 × □ + 4 = 130. Wat moet sy volgende doen?', 1, 'C', ['Work out 9 × 12 + 4 and compare it with 130.', 'Werk 9 × 12 + 4 uit en vergelyk dit met 130.'], ['9 × 12 + 4 = 112. That is smaller than 130, so she must try a bigger number. (□ = 14)', '9 × 12 + 4 = 112. Dit is kleiner as 130, so sy moet \'n groter getal probeer. (□ = 14)'], [['Try a smaller number.', 'Try a bigger number.', 'Stop, because 12 is right.', 'Change the 9.'], ['Probeer \'n kleiner getal.', 'Probeer \'n groter getal.', 'Stop, want 12 is reg.', 'Verander die 9.']]),
    Q('I think of a number. I multiply it by 8, and then I add 14. The answer is 206. What is my number?', 'Ek dink aan \'n getal. Ek vermenigvuldig dit met 8 en tel dan 14 by. Die antwoord is 206. Wat is my getal?', '24', 'P', ['Undo + 14 first. Then undo × 8.', 'Maak + 14 eerste ongedaan. Maak dan × 8 ongedaan.'], '206 − 14 = 192; 192 ÷ 8 = 24')
  ],
  wb: [
    ['Solve. Check your answer by putting it in the box.', 'Los op. Toets jou antwoord deur dit in die blokkie te sit.', [['□ + 1 250 = 3 000', null, 2, '1 750', '1 750 + 1 250 = 3 000'], ['□ ÷ 12 = 30', null, 2, '360', '360 ÷ 12 = 30'], ['(□ × 9) + 10 = 100', null, 2, '10', '10 × 9 + 10 = 100'], ['(□ − 5) × 6 = 72', null, 2, '17', '(17 − 5) × 6 = 72']]],
    ['Use × to find each ÷ answer.', 'Gebruik × om elke ÷-antwoord te vind.', [['175 ÷ 7 = □ because 7 × □ = 175', '175 ÷ 7 = □ want 7 × □ = 175', 1, '25'], ['216 ÷ 9 = □ because 9 × □ = 216', '216 ÷ 9 = □ want 9 × □ = 216', 1, '24']]],
    ['Four friends share the cost of a gift equally. Each one also pays R15 for a card. Each friend pays R70 altogether. Write a number sentence and find the price of the gift.', 'Vier vriende deel die koste van \'n geskenk gelykop. Elkeen betaal ook R15 vir \'n kaartjie. Elke vriend betaal altesaam R70. Skryf \'n getallesin en vind die prys van die geskenk.', [['', '', 4, 'R220', '(□ ÷ 4) + 15 = 70; 70 − 15 = 55; 55 × 4 = 220']]]
  ]
}));

writeChapter(2, { en: 'Number Sentences', af: 'Getallesinne' }, T, process.argv[2]);
