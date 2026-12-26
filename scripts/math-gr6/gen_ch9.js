// Grade 6 Math Magician, Chapter 9: Patterns (one bilingual source). Run: node scripts/math-gr6/gen_ch9.js
// CAPS 2011 Gr 6 (2.1-2.2): constant difference, constant ratio or neither; own words; input and output values; rules from tables and pictures.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch9.js');
const { flow, sticks } = S;
const T = [];
const inp = (k, t) => `<input class="g4-input" data-k="${k}" inputmode="numeric" aria-label="${t}" style="width:64px">`;
const tb = (a, b) => `<table style="border-collapse:collapse;margin:8px 0;font-size:17px">${[a, b].map(r => `<tr>${r.map((c, j) => `<${j ? 'td' : 'th'} style="border:1px solid currentColor;padding:5px 9px;text-align:${j ? 'center' : 'left'}">${c}</${j ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</table>`;
const io = (l, a, b) => tb([l === 'en' ? 'Input' : 'Invoer', ...a], [l === 'en' ? 'Output' : 'Uitvoer', ...b]);
const both = f => [f('en'), f('af')];

/* ───────────── 901 Number sequences ───────────── */
T.push(topic({
  id: 901, name: ['Number sequences', 'Getalrye'], full: ['Number sequences and their rules', 'Getalrye en hul reëls'],
  sticker: 'snail-shell',
  intro: ['A bacterium splits into 2, then 4, then 8, then 16. A taxi meter goes up by the same amount every kilometre. Both make a <strong>pattern</strong>, but the rules are different.',
    '\'n Bakterie verdeel in 2, dan 4, dan 8, dan 16. \'n Taxi se meter gaan elke kilometer met dieselfde bedrag op. Albei maak \'n <strong>patroon</strong>, maar die reëls verskil.'],
  def: [[['Three kinds of sequences', '<strong>Constant difference:</strong> add or subtract the same number each time.<br><span class="math">23; 38; 53; 68; …</span> (+ 15)<br><strong>Constant ratio:</strong> multiply or divide by the same number each time.<br><span class="math">5; 15; 45; 135; …</span> (× 3)<br><strong>Neither:</strong> the step changes, but in a regular way.<br><span class="math">4; 6; 9; 13; 18; …</span> (+ 2, + 3, + 4, + 5)'],
    ['Drie soorte getalrye', '<strong>Konstante verskil:</strong> tel elke keer dieselfde getal by of trek dit af.<br><span class="math">23; 38; 53; 68; …</span> (+ 15)<br><strong>Konstante verhouding:</strong> vermenigvuldig of deel elke keer met dieselfde getal.<br><span class="math">5; 15; 45; 135; …</span> (× 3)<br><strong>Nie een van die twee nie:</strong> die stap verander, maar op \'n reëlmatige manier.<br><span class="math">4; 6; 9; 13; 18; …</span> (+ 2, + 3, + 4, + 5)']]],
  ex: [[['Find the next two numbers: 7; 10; 15; 22; 31; …', ['Find the differences: 10 − 7 = 3; 15 − 10 = 5; 22 − 15 = 7; 31 − 22 = 9', 'The differences are 3; 5; 7; 9. They grow by 2 each time.', 'The next differences are 11 and 13: 31 + 11 = 42; 42 + 13 = 55']],
    ['Vind die volgende twee getalle: 7; 10; 15; 22; 31; …', ['Vind die verskille: 10 − 7 = 3; 15 − 10 = 5; 22 − 15 = 7; 31 − 22 = 9', 'Die verskille is 3; 5; 7; 9. Hulle word elke keer 2 groter.', 'Die volgende verskille is 11 en 13: 31 + 11 = 42; 42 + 13 = 55']]],
  [['What is the 20th number in 6; 13; 20; 27; …?', ['The rule is + 7.', 'From the 1st to the 20th number there are 19 steps.', '6 + 19 × 7 = 6 + 133 = 139']],
    ['Wat is die 20ste getal in 6; 13; 20; 27; …?', ['Die reël is + 7.', 'Van die 1ste tot die 20ste getal is daar 19 stappe.', '6 + 19 × 7 = 6 + 133 = 139']]]],
  title: ['Fill the Gaps', 'Vul die gapings'],
  how: ['Find the rule and fill in the missing numbers.', 'Vind die reël en vul die getalle in wat kort.'],
  mk: () => '<div class="g4-row" data-k="row" style="align-items:center;margin:12px 0"></div>',
  L: {
    en: { box: 'missing number', ask: 'Look at the steps between numbers that are next to each other.', bad: 'Not yet. Test three ideas: is the same number added, is each number multiplied, or does the step grow?', good: (k, s) => 'Correct! ' + (k === 'add' ? `Add ${s} each time: a constant difference.` : k === 'sub' ? `Subtract ${s} each time: a constant difference.` : k === 'mul' ? `Multiply by ${s} each time: a constant ratio.` : k === 'div' ? `Divide by ${s} each time: a constant ratio.` : `The difference grows by ${s} each time. This sequence has no constant difference and no constant ratio.`) },
    af: { box: 'getal wat kort', ask: 'Kyk na die stappe tussen getalle wat langs mekaar staan.', bad: 'Nog nie. Toets drie idees: word dieselfde getal bygetel, word elke getal vermenigvuldig, of word die stap groter?', good: (k, s) => 'Reg! ' + (k === 'add' ? `Tel elke keer ${s} by: 'n konstante verskil.` : k === 'sub' ? `Trek elke keer ${s} af: 'n konstante verskil.` : k === 'mul' ? `Vermenigvuldig elke keer met ${s}: 'n konstante verhouding.` : k === 'div' ? `Deel elke keer deur ${s}: 'n konstante verhouding.` : `Die verskil word elke keer ${s} groter. Hierdie getalry het nie 'n konstante verskil of 'n konstante verhouding nie.`) }
  },
  fn: S.s901,
  tip: ['Test your rule on at least three steps. 2; 4; … can go on as 6 (+ 2) or as 8 (× 2).', 'Toets jou reël op ten minste drie stappe. 2; 4; … kan verder gaan as 6 (+ 2) of as 8 (× 2).'],
  qs: [
    Q('What is the next number? 36; 45; 54; 63; …', 'Wat is die volgende getal? 36; 45; 54; 63; …', '72', 'K', ['The step is + 9.', 'Die stap is + 9.'], '63 + 9 = 72'),
    Q('What is the rule? 5; 20; 80; 320; …', 'Wat is die reël? 5; 20; 80; 320; …', 1, 'K', ['Does the same number get added each time?', 'Word dieselfde getal elke keer bygetel?'], '5 × 4 = 20; 20 × 4 = 80; 80 × 4 = 320', ['+ 15', '× 4', '+ 60', '× 5']),
    Q('What is the next number? 1 000; 925; 850; 775; …', 'Wat is die volgende getal? 1 000; 925; 850; 775; …', '700', 'R', ['1 000 − 925 = 75', '1 000 − 925 = 75'], '775 − 75 = 700'),
    Q('What is the next number? 3; 5; 8; 12; 17; …', 'Wat is die volgende getal? 3; 5; 8; 12; 17; …', '23', 'R', ['The differences are 2; 3; 4; 5.', 'Die verskille is 2; 3; 4; 5.'], ['The next difference is 6: 17 + 6 = 23', 'Die volgende verskil is 6: 17 + 6 = 23']),
    Q('What is the next number? 4 800; 2 400; 1 200; …', 'Wat is die volgende getal? 4 800; 2 400; 1 200; …', '600', 'R', ['Each number is half of the one before.', 'Elke getal is die helfte van die vorige een.'], '1 200 ÷ 2 = 600'),
    Q('Which sequence has no constant difference and no constant ratio?', 'Watter getalry het nie \'n konstante verskil of \'n konstante verhouding nie?', 1, 'C', ['Find the differences in each sequence.', 'Vind die verskille in elke getalry.'], ['2; 5; 10; 17 has the differences 3; 5; 7. They change.', '2; 5; 10; 17 het die verskille 3; 5; 7. Hulle verander.'], ['7; 14; 28; 56', '2; 5; 10; 17', '90; 80; 70; 60', '5; 9; 13; 17']),
    Q('What is the 10th number in 4; 11; 18; 25; …?', 'Wat is die 10de getal in 4; 11; 18; 25; …?', '67', 'C', ['There are 9 steps from the 1st to the 10th number.', 'Daar is 9 stappe van die 1ste tot die 10de getal.'], '9 × 7 = 63; 4 + 63 = 67'),
    Q('Sipho saves R5 in week 1. Each week Sipho saves double the amount of the week before. How much does Sipho have altogether after 6 weeks?', 'Sipho spaar R5 in week 1. Elke week spaar Sipho dubbel soveel as die vorige week. Hoeveel het Sipho altesaam ná 6 weke?', 'R315', 'P', ['Write down the amount for each week.', 'Skryf die bedrag vir elke week neer.'], '5 + 10 + 20 + 40 + 80 + 160 = 315', undefined, ['315'])
  ],
  wb: [
    ['Write the next three numbers.', 'Skryf die volgende drie getalle.', [['125; 250; 375; …', null, 2, '500; 625; 750', '(+ 125)'], ['2; 6; 18; …', null, 2, '54; 162; 486', '(× 3)'], ['50; 49; 47; 44; …', null, 3, '40; 35; 29', '(− 4; − 5; − 6)']]],
    ['Does the sequence have a constant difference, a constant ratio or neither? Write the rule in your own words.', 'Het die getalry \'n konstante verskil, \'n konstante verhouding of nie een van die twee nie? Skryf die reël in jou eie woorde.', [['640; 320; 160; 80', null, 2, '—', 'Constant ratio: divide by 2 each time.', 'Konstante verhouding: deel elke keer deur 2.'], ['1; 4; 9; 16; 25', null, 2, '—', 'Neither: the differences 3; 5; 7; 9 grow by 2 (or: 1 × 1, 2 × 2, 3 × 3 …).', 'Nie een nie: die verskille 3; 5; 7; 9 word 2 groter (of: 1 × 1, 2 × 2, 3 × 3 …).'], ['9; 21; 33; 45', null, 2, '—', 'Constant difference: add 12 each time.', 'Konstante verskil: tel elke keer 12 by.']]],
    ['What is the 15th number in 8; 14; 20; 26; …?', 'Wat is die 15de getal in 8; 14; 20; 26; …?', [['', '', 3, '92', '8 + 14 × 6 = 92']]]
  ]
}));

/* ───────────── 902 Flow diagrams ───────────── */
T.push(topic({
  id: 902, name: ['Flow diagrams', 'Vloeidiagramme'], full: ['Input and output values in flow diagrams', 'Invoer- en uitvoerwaardes in vloeidiagramme'],
  sticker: 'car',
  intro: ['A trip costs R20 to start and then R12 for every kilometre. The computer in the taxi uses the same <strong>rule</strong> for every trip. A flow diagram shows such a rule.',
    '\'n Rit kos R20 om te begin en dan R12 vir elke kilometer. Die rekenaar in die taxi gebruik dieselfde <strong>reël</strong> vir elke rit. \'n Vloeidiagram wys so \'n reël.'],
  def: [[['Input → rule → output', flow([2, 5, 10], ['× 12', '+ 20'], [44, 80, 140]) + 'The number that goes in is the <strong>input</strong>. The number that comes out is the <strong>output</strong>.<br>To find the <strong>input</strong>, work backwards and use the <strong>inverse</strong> (opposite) operations: + becomes −, and × becomes ÷.' + '<br>It also works the other way: − becomes +, and ÷ becomes ×.'],
    ['Invoer → reël → uitvoer', flow([2, 5, 10], ['× 12', '+ 20'], [44, 80, 140]) + 'Die getal wat ingaan, is die <strong>invoer</strong>. Die getal wat uitkom, is die <strong>uitvoer</strong>.<br>Om die <strong>invoer</strong> te vind, werk jy agteruit en gebruik jy die <strong>omgekeerde</strong> bewerkings: + word −, en × word ÷.' + '<br>Dit werk ook andersom: − word +, en ÷ word ×.']]],
  ex: [[['The rule is × 12, then + 20. The output is 116. What is the input?', ['Go backwards. Undo + 20 first: 116 − 20 = 96', 'Then undo × 12: 96 ÷ 12 = 8', 'The input is 8. Check: 8 × 12 + 20 = 116']],
    ['Die reël is × 12, dan + 20. Die uitvoer is 116. Wat is die invoer?', ['Gaan agteruit. Maak eers + 20 ongedaan: 116 − 20 = 96', 'Maak dan × 12 ongedaan: 96 ÷ 12 = 8', 'Die invoer is 8. Toets: 8 × 12 + 20 = 116']]],
  [['Join two rules', [flow([3, 7], ['× 10', '× 5'], [150, 350]), '× 10 and then × 5 is the same as × 50, because 10 × 5 = 50.', 'Check: 3 × 50 = 150; 7 × 50 = 350']],
    ['Voeg twee reëls saam', [flow([3, 7], ['× 10', '× 5'], [150, 350]), '× 10 en dan × 5 is dieselfde as × 50, want 10 × 5 = 50.', 'Toets: 3 × 50 = 150; 7 × 50 = 350']]]],
  title: ['Flow Machine', 'Vloeimasjien'],
  how: ['Put each input through the rule. For the missing input, work backwards.', 'Sit elke invoer deur die reël. Vir die invoer wat kort, werk agteruit.'],
  mk: () => '<div data-k="flow"></div>',
  L: {
    en: { input: 'Input', output: 'Output', ask: 'Do the operations in the order of the arrows.', good: 'Correct! The rule works in both directions.', badOut: (a, b) => `Check the outputs: first × ${a}, then ${b < 0 ? '− ' + -b : '+ ' + b}.`, badIn: (o, b, a) => `The outputs are right. For the input, work backwards: ${o} ${b < 0 ? '+ ' + -b : '− ' + b}, then ÷ ${a}.` },
    af: { input: 'Invoer', output: 'Uitvoer', ask: 'Doen die bewerkings in die volgorde van die pyle.', good: 'Reg! Die reël werk in albei rigtings.', badOut: (a, b) => `Kyk weer na die uitvoere: eers × ${a}, dan ${b < 0 ? '− ' + -b : '+ ' + b}.`, badIn: (o, b, a) => `Die uitvoere is reg. Vir die invoer werk jy agteruit: ${o} ${b < 0 ? '+ ' + -b : '− ' + b}, dan ÷ ${a}.` }
  },
  fn: S.s902,
  tip: ['When you go backwards, undo the last operation first. You take your shoes off before your socks!', 'As jy agteruit gaan, maak jy eers die laaste bewerking ongedaan. Jy trek jou skoene voor jou sokkies uit!'],
  qs: [
    Q('What is the output for the input 6?' + flow([6], ['× 8', '+ 5'], ['?']), 'Wat is die uitvoer vir die invoer 6?' + flow([6], ['× 8', '+ 5'], ['?']), '53', 'K', ['First multiply, then add.', 'Vermenigvuldig eers en tel dan by.'], '6 × 8 + 5 = 53'),
    Q('What is the rule?' + flow([3, 7, 12], ['?'], [30, 70, 120]), 'Wat is die reël?' + flow([3, 7, 12], ['?'], [30, 70, 120]), 3, 'K', ['The rule must work for all three inputs.', 'Die reël moet vir al drie invoere werk.'], '3 × 10 = 30; 7 × 10 = 70; 12 × 10 = 120', ['+ 27', '+ 63', '× 9', '× 10']),
    Q('What is the output for the input 9?' + flow([9], ['× 12', '− 7'], ['?']), 'Wat is die uitvoer vir die invoer 9?' + flow([9], ['× 12', '− 7'], ['?']), '101', 'R', ['9 × 12 = 108', '9 × 12 = 108'], '9 × 12 − 7 = 101'),
    Q('What is the input?' + flow(['?'], ['× 6', '+ 4'], [58]), 'Wat is die invoer?' + flow(['?'], ['× 6', '+ 4'], [58]), '9', 'R', ['Work backwards: first subtract 4.', 'Werk agteruit: trek eers 4 af.'], '58 − 4 = 54; 54 ÷ 6 = 9'),
    Q('Which one rule does the same as × 4 and then × 25?', 'Watter een reël doen dieselfde as × 4 en dan × 25?', 0, 'R', ['Try it with the input 1.', 'Probeer dit met die invoer 1.'], '4 × 25 = 100', ['× 100', '× 29', '+ 100', '× 425']),
    Q('What is the input?' + flow(['?'], ['÷ 4', '+ 5'], [17]), 'Wat is die invoer?' + flow(['?'], ['÷ 4', '+ 5'], [17]), '48', 'C', ['The opposite of ÷ 4 is × 4.', 'Die omgekeerde van ÷ 4 is × 4.'], '17 − 5 = 12; 12 × 4 = 48'),
    Q('Rule A is × 4, then + 8. Rule B is + 2, then × 4. Try the inputs 1; 5 and 10. What do you find?', 'Reël A is × 4, dan + 8. Reël B is + 2, dan × 4. Probeer die invoere 1; 5 en 10. Wat vind jy?', 2, 'C', ['Work out both outputs for each input.', 'Werk albei uitvoere vir elke invoer uit.'], ['Rule A gives 12; 28; 48 and Rule B gives 12; 28; 48. The outputs are always the same, because 2 × 4 = 8.', 'Reël A gee 12; 28; 48 en Reël B gee 12; 28; 48. Die uitvoere is altyd dieselfde, want 2 × 4 = 8.'], [['Rule A always gives more.', 'Rule B always gives more.', 'The outputs are always the same.', 'The outputs are the same only for 5.'], ['Reël A gee altyd meer.', 'Reël B gee altyd meer.', 'Die uitvoere is altyd dieselfde.', 'Die uitvoere is net vir 5 dieselfde.']]),
    Q('A taxi trip costs R35 to start and then R12 for each kilometre. Lindiwe pays R227. How many kilometres long is the trip?', '\'n Taxirit kos R35 om te begin en dan R12 vir elke kilometer. Lindiwe betaal R227. Hoeveel kilometer lank is die rit?', '16', 'P', ['Take the starting cost away first.', 'Trek eers die beginkoste af.'], '227 − 35 = 192; 192 ÷ 12 = 16', undefined, ['16 km'])
  ],
  wb: [
    ['The rule is × 15, then − 6. Find the output for each input.', 'Die reël is × 15, dan − 6. Vind die uitvoer vir elke invoer.', [['4', null, 1, '54'], ['10', null, 1, '144'], ['12', null, 1, '174'], ['20', null, 1, '294']]],
    ['The rule is × 9, then + 11. Find the input for each output.', 'Die reël is × 9, dan + 11. Vind die invoer vir elke uitvoer.', [['38', null, 2, '3', '(38 − 11) ÷ 9 = 3'], ['101', null, 2, '10', '(101 − 11) ÷ 9 = 10'], ['191', null, 2, '20', '(191 − 11) ÷ 9 = 20']]],
    ['Draw a flow diagram for this rule: “A baker sells muffins for R8 each and adds R5 for the box.” Use the inputs 6, 12 and 24.', 'Teken \'n vloeidiagram vir hierdie reël: “\'n Bakker verkoop muffins teen R8 elk en tel R5 vir die boks by.” Gebruik die invoere 6, 12 en 24.', [['', '', 4, '53; 101; 197', '× 8, then + 5', '× 8, dan + 5']]]
  ]
}));

/* ───────────── 903 Rules from tables ───────────── */
T.push(topic({
  id: 903, name: ['Finding the rule', 'Vind die reël'], full: ['Finding and using the rule of a table', 'Vind en gebruik die reël van \'n tabel'],
  sticker: 'radio',
  intro: ['You see only the numbers that go in and come out of a machine. Can you discover the <strong>secret rule</strong> inside?',
    'Jy sien net die getalle wat in \'n masjien ingaan en uitkom. Kan jy die <strong>geheime reël</strong> binne-in ontdek?'],
  def: [[['Two clues', io('en', [1, 2, 3, 4], [7, 11, 15, 19]) + '<strong>Clue 1:</strong> when the input goes up by 1, the output goes up by 4. So the rule starts with <span class="math">× 4</span>.<br><strong>Clue 2:</strong> <span class="math">1 × 4 = 4</span>, but the output is 7. So you must still add 3.<br>The rule is <span class="math">× 4, then + 3</span>. Test it: <span class="math">4 × 4 + 3 = 19</span>.'],
    ['Twee leidrade', io('af', [1, 2, 3, 4], [7, 11, 15, 19]) + '<strong>Leidraad 1:</strong> as die invoer met 1 opgaan, gaan die uitvoer met 4 op. So die reël begin met <span class="math">× 4</span>.<br><strong>Leidraad 2:</strong> <span class="math">1 × 4 = 4</span>, maar die uitvoer is 7. So jy moet nog 3 bytel.<br>Die reël is <span class="math">× 4, dan + 3</span>. Toets dit: <span class="math">4 × 4 + 3 = 19</span>.']]],
  ex: [[['Find the output for 50', [io('en', [1, 2, 3, 50], [4, 10, 16, '?']), 'The outputs go up by 6, so start with × 6.', '1 × 6 = 6, but the output is 4, so subtract 2. The rule is × 6, then − 2.', '50 × 6 − 2 = 298. We did not have to fill in all the inputs from 4 to 49!']],
    ['Vind die uitvoer vir 50', [io('af', [1, 2, 3, 50], [4, 10, 16, '?']), 'Die uitvoere gaan met 6 op, so begin met × 6.', '1 × 6 = 6, maar die uitvoer is 4, so trek 2 af. Die reël is × 6, dan − 2.', '50 × 6 − 2 = 298. Ons hoef nie al die invoere van 4 tot 49 in te vul nie!']]]],
  title: ['Rule Detective', 'Reëlspeurder'],
  how: ['Find the secret rule. Tap + to change it to −. Check puts all the inputs through your rule.', 'Vind die geheime reël. Tik op + om dit na − te verander. Toets sit al die invoere deur jou reël.'],
  mk: l => { const e = l === 'en'; return `<div data-k="tb"></div><div class="g4-row" style="align-items:center;font-size:24px;font-weight:800"><span>×</span>${inp('a', e ? 'multiply by' : 'vermenigvuldig met')}<button class="g4-btn ghost" data-k="op" aria-label="${e ? 'plus or minus' : 'plus of minus'}" style="min-width:48px;font-size:24px">+</button>${inp('b', e ? 'add or subtract' : 'tel by of trek af')}</div>`; },
  L: {
    en: { input: 'Input', output: 'Output', yours: 'Your rule', ask: 'How much do the outputs go up from input 1 to 2 to 3?', both: 'Fill in both numbers of the rule.', good: (a, b) => `Correct! The rule is × ${a}, then ${b}. It works for every input.`, badA: (x, y, z) => `Look at the outputs ${x}; ${y}; ${z}. The step between them is the number you multiply by.`, badB: (a, o) => `× ${a} is right. Now use input 1: 1 × ${a} = ${a}, but the output is ${o}. What must you still do?` },
    af: { input: 'Invoer', output: 'Uitvoer', yours: 'Jou reël', ask: 'Hoeveel gaan die uitvoere op van invoer 1 na 2 na 3?', both: 'Vul albei getalle van die reël in.', good: (a, b) => `Reg! Die reël is × ${a}, dan ${b}. Dit werk vir elke invoer.`, badA: (x, y, z) => `Kyk na die uitvoere ${x}; ${y}; ${z}. Die stap tussen hulle is die getal waarmee jy vermenigvuldig.`, badB: (a, o) => `× ${a} is reg. Gebruik nou invoer 1: 1 × ${a} = ${a}, maar die uitvoer is ${o}. Wat moet jy nog doen?` }
  },
  fn: S.s903,
  tip: ['A rule is only right if it works for every column. Test it on at least two columns.', '\'n Reël is net reg as dit vir elke kolom werk. Toets dit op ten minste twee kolomme.'],
  qs: [
    Q(...both(l => (l === 'en' ? 'Use the table. What is the output for the input 9?' : 'Gebruik die tabel. Wat is die uitvoer vir die invoer 9?') + io(l, [1, 2, 3, 4, 9], [5, 10, 15, 20, '?'])), '45', 'K', ['The rule is × 5.', 'Die reël is × 5.'], '9 × 5 = 45'),
    Q(...both(l => (l === 'en' ? 'What is the rule?' : 'Wat is die reël?') + io(l, [1, 2, 3, 4], [5, 8, 11, 14])), 1, 'K', ['The outputs go up by 3.', 'Die uitvoere gaan met 3 op.'], ['The step is 3, so × 3. 1 × 3 + 2 = 5 and 4 × 3 + 2 = 14, so the rule is: × 3, then + 2', 'Die stap is 3, so × 3. 1 × 3 + 2 = 5 en 4 × 3 + 2 = 14, so die reël is: × 3, dan + 2'], [['+ 4', '× 3, then + 2', '× 5', '× 2, then + 3'], ['+ 4', '× 3, dan + 2', '× 5', '× 2, dan + 3']]),
    Q(...both(l => (l === 'en' ? 'What is the output for the input 10?' : 'Wat is die uitvoer vir die invoer 10?') + io(l, [1, 2, 3, 10], [8, 12, 16, '?'])), '44', 'R', ['The step is 4. What must you still add?', 'Die stap is 4. Wat moet jy nog bytel?'], ['The rule is × 4, then + 4: 10 × 4 + 4 = 44', 'Die reël is × 4, dan + 4: 10 × 4 + 4 = 44']),
    Q(...both(l => (l === 'en' ? 'What is the output for the input 20?' : 'Wat is die uitvoer vir die invoer 20?') + io(l, [1, 2, 3, 20], [5, 11, 17, '?'])), '119', 'R', ['The step is 6, but 1 × 6 is bigger than 5.', 'Die stap is 6, maar 1 × 6 is groter as 5.'], ['The rule is × 6, then − 1: 20 × 6 − 1 = 119', 'Die reël is × 6, dan − 1: 20 × 6 − 1 = 119']),
    Q(...both(l => (l === 'en' ? 'Which input gives the output 64?' : 'Watter invoer gee die uitvoer 64?') + io(l, [1, 2, 3, '?'], [9, 14, 19, 64])), '12', 'R', ['Find the rule. Then work backwards.', 'Vind die reël. Werk dan agteruit.'], ['The rule is × 5, then + 4. Backwards: 64 − 4 = 60; 60 ÷ 5 = 12', 'Die reël is × 5, dan + 4. Agteruit: 64 − 4 = 60; 60 ÷ 5 = 12']),
    Q(...both(l => (l === 'en' ? 'Zinhle says: “The rule is + 6, because 2 + 6 = 8.” Why is Zinhle wrong?' : 'Zinhle sê: “Die reël is + 6, want 2 + 6 = 8.” Hoekom is Zinhle verkeerd?') + io(l, [2, 3, 4, 5], [8, 12, 16, 20])), 0, 'C', ['Test + 6 on the other columns.', 'Toets + 6 op die ander kolomme.'], ['3 + 6 = 9, not 12. The rule + 6 works only for the first column. The right rule is × 4.', '3 + 6 = 9, nie 12 nie. Die reël + 6 werk net vir die eerste kolom. Die regte reël is × 4.'], [['The rule works only for the first column.', '2 + 6 is not 8.', 'A rule may never use +.', 'The table has a mistake.'], ['Die reël werk net vir die eerste kolom.', '2 + 6 is nie 8 nie.', '\'n Reël mag nooit + gebruik nie.', 'Die tabel het \'n fout.']]),
    Q('Tables are pushed together in a row. 1 table has 6 chairs, 2 tables have 10 chairs and 3 tables have 14 chairs. How many tables do you need for 50 people?', 'Tafels word in \'n ry teen mekaar gestoot. 1 tafel het 6 stoele, 2 tafels het 10 stoele en 3 tafels het 14 stoele. Hoeveel tafels het jy vir 50 mense nodig?', '12', 'C', ['Each new table adds 4 chairs.', 'Elke nuwe tafel voeg 4 stoele by.'], ['The rule is × 4, then + 2. Backwards: 50 − 2 = 48; 48 ÷ 4 = 12', 'Die reël is × 4, dan + 2. Agteruit: 50 − 2 = 48; 48 ÷ 4 = 12']),
    Q('The table shows what a plumber asks. What does the plumber ask for 8 hours?' + tb(['Hours', 1, 2, 3], ['Cost', 'R450', 'R700', 'R950']), 'Die tabel wys wat \'n loodgieter vra. Wat vra die loodgieter vir 8 uur?' + tb(['Ure', 1, 2, 3], ['Koste', 'R450', 'R700', 'R950']), 'R2 200', 'P', ['How much does one more hour cost? What is the extra amount?', 'Hoeveel kos nog een uur? Wat is die ekstra bedrag?'], ['700 − 450 = 250 for each hour. 450 − 250 = 200 extra. 8 × 250 + 200 = 2 200, so R2 200', '700 − 450 = 250 vir elke uur. 450 − 250 = 200 ekstra. 8 × 250 + 200 = 2 200, so R2 200'], undefined, ['2 200'])
  ],
  wb: [
    ['Find the rule and the missing numbers.', 'Vind die reël en die getalle wat kort.', [[io('en', [1, 2, 3, 4, 15], [9, 16, 23, '?', '?']), io('af', [1, 2, 3, 4, 15], [9, 16, 23, '?', '?']), 4, '30; 107', '× 7, then + 2', '× 7, dan + 2'], [io('en', [1, 2, 3, 12, '?'], [7, 15, 23, '?', 159]), io('af', [1, 2, 3, 12, '?'], [7, 15, 23, '?', 159]), 5, '95; 20', '× 8, then − 1', '× 8, dan − 1']]],
    ['Make your own table with the rule × 3, then + 10. Use the inputs 1; 2; 3; 10 and 100.', 'Maak jou eie tabel met die reël × 3, dan + 10. Gebruik die invoere 1; 2; 3; 10 en 100.', [['', '', 5, '13; 16; 19; 40; 310']]]
  ]
}));

/* ───────────── 904 Geometric patterns ───────────── */
const fig = (k, n = 3, w = 380) => l => sticks(k, n, w, l === 'en' ? 'stage' : 'stadium');
const SQ = fig('sq'), TR = fig('tri'), GS = fig('gsq'), HX = fig('hex');
T.push(topic({
  id: 904, name: ['Patterns in pictures', 'Patrone in prente'], full: ['Geometric patterns and their rules', 'Meetkundige patrone en hul reëls'],
  sticker: 'sunflower',
  intro: ['Look at how a row of squares grows when we build it with matchsticks. If we understand <strong>how the picture grows</strong>, we can work out stage 100 without drawing it.',
    'Kyk hoe \'n ry vierkante groei as ons dit met vuurhoutjies bou. As ons verstaan <strong>hoe die prent groei</strong>, kan ons stadium 100 uitwerk sonder om dit te teken.'],
  def: [[['From picture to rule', SQ('en') + tb(['Stage', 1, 2, 3, 4], ['Sticks', 4, 7, 10, 13]) + 'Each new square needs only <strong>3 more sticks</strong>, because it shares one side with the square before it. There is also 1 stick at the start.<br>The rule is <span class="math">× 3, then + 1</span>.'],
    ['Van prent na reël', SQ('af') + tb(['Stadium', 1, 2, 3, 4], ['Houtjies', 4, 7, 10, 13]) + 'Elke nuwe vierkant het net <strong>3 houtjies meer</strong> nodig, want dit deel een sy met die vorige vierkant. Daar is ook 1 houtjie aan die begin.<br>Die reël is <span class="math">× 3, dan + 1</span>.']]],
  ex: [[['How many sticks are in stage 25 of this pattern?', [HX('en'), 'Stage 1 has 6 sticks, stage 2 has 12 and stage 3 has 18.', 'The hexagon has 6 sides. In stage 2 each side is 2 sticks long and in stage 3 it is 3 sticks long. So the rule is × 6.', '25 × 6 = 150 sticks']],
    ['Hoeveel houtjies is in stadium 25 van hierdie patroon?', [HX('af'), 'Stadium 1 het 6 houtjies, stadium 2 het 12 en stadium 3 het 18.', 'Die seshoek het 6 sye. In stadium 2 is elke sy 2 houtjies lank en in stadium 3 is dit 3 houtjies lank. So die reël is × 6.', '25 × 6 = 150 houtjies']]],
    [['Work backwards: which stage?', ['In the row of squares the rule is × 3, then + 1. Which stage has 64 sticks?', 'Undo the last step first: <span class="math">64 − 1 = 63</span> and <span class="math">63 ÷ 3 = 21</span>. It is <strong>stage 21</strong>.', 'You have 72 sticks. How many squares can you build? <span class="math">72 − 1 = 71</span> and <span class="math">71 ÷ 3 = 23 remainder 2</span>. You can build <strong>23 squares</strong>, and 2 sticks are left.']],
    ['Werk agteruit: watter stadium?', ['In die ry vierkante is die reël × 3, dan + 1. Watter stadium het 64 houtjies?', 'Maak eers die laaste stap ongedaan: <span class="math">64 − 1 = 63</span> en <span class="math">63 ÷ 3 = 21</span>. Dit is <strong>stadium 21</strong>.', 'Jy het 72 houtjies. Hoeveel vierkante kan jy bou? <span class="math">72 − 1 = 71</span> en <span class="math">71 ÷ 3 = 23 res 2</span>. Jy kan <strong>23 vierkante</strong> bou, en 2 houtjies bly oor.']]]],
  title: ['Matchstick Builder', 'Vuurhoutjiebouer'],
  how: ['Find the rule of the pattern and complete the table.', 'Vind die reël van die patroon en voltooi die tabel.'],
  mk: () => '<div class="g4-stage" data-k="pic"></div><div data-k="tb"></div>',
  L: {
    en: { sticks, stage: 'stage', sticksW: 'sticks', which: N => `Which stage has ${N} sticks?`, ask: () => 'How many sticks are added from one stage to the next?', good: (m, c) => `Correct! The rule is × ${m}${c ? ', then + ' + c : ''}.`, bad: m => `Each stage has ${m} sticks more than the one before it.`, badBig: (b, m, c) => `Do not count one by one. Use the rule: ${b} × ${m}${c ? ' + ' + c : ''}.`, badN: (N, c, m) => `Work backwards: ${c ? `${N} − ${c}, then ÷ ${m}` : `${N} ÷ ${m}`}.` },
    af: { sticks, stage: 'stadium', sticksW: 'houtjies', which: N => `Watter stadium het ${N} houtjies?`, ask: () => 'Hoeveel houtjies kom by van een stadium na die volgende?', good: (m, c) => `Reg! Die reël is × ${m}${c ? ', dan + ' + c : ''}.`, bad: m => `Elke stadium het ${m} houtjies meer as die vorige een.`, badBig: (b, m, c) => `Moenie een vir een tel nie. Gebruik die reël: ${b} × ${m}${c ? ' + ' + c : ''}.`, badN: (N, c, m) => `Werk agteruit: ${c ? `${N} − ${c}, dan ÷ ${m}` : `${N} ÷ ${m}`}.` }
  },
  fn: S.s904,
  tip: ['Look at the picture first and then at the numbers. Ask: what stays the same, and what gets added?', 'Kyk eers na die prent en dan na die getalle. Vra: wat bly dieselfde, en wat kom by?'],
  qs: [
    Q(...both(l => (l === 'en' ? 'Stage 4 has 13 sticks. How many sticks are in stage 6?' : 'Stadium 4 het 13 houtjies. Hoeveel houtjies is in stadium 6?') + SQ(l)), '19', 'K', ['From stage 4 to stage 6 you add 2 squares.', 'Van stadium 4 tot stadium 6 voeg jy 2 vierkante by.'], '13 + 3 + 3 = 19'),
    Q(...both(l => (l === 'en' ? 'How many sticks are added from one stage to the next?' : 'Hoeveel houtjies kom by van een stadium na die volgende?') + TR(l)), '2', 'K', ['Count the sticks in stages 1 and 2.', 'Tel die houtjies in stadiums 1 en 2.'], '5 − 3 = 2; 7 − 5 = 2'),
    Q(...both(l => (l === 'en' ? 'How many sticks are in stage 10?' : 'Hoeveel houtjies is in stadium 10?') + SQ(l)), '31', 'R', ['The rule is × 3, then + 1.', 'Die reël is × 3, dan + 1.'], '10 × 3 + 1 = 31'),
    Q(...both(l => (l === 'en' ? 'What is the rule for the number of sticks?' : 'Wat is die reël vir die aantal houtjies?') + GS(l)), 2, 'R', ['Count the sticks on one side.', 'Tel die houtjies aan een kant.'], ['4; 8; 12: a square has 4 sides and each side is as long as the stage number. The rule is × 4', '4; 8; 12: \'n vierkant het 4 sye en elke sy is so lank soos die stadiumnommer. Die reël is × 4'], [['× 3, then + 1', '× 2, then + 2', '× 4', '+ 4'], ['× 3, dan + 1', '× 2, dan + 2', '× 4', '+ 4']]),
    Q(...both(l => (l === 'en' ? 'How many sticks are in stage 12?' : 'Hoeveel houtjies is in stadium 12?') + HX(l)), '72', 'R', ['Each of the 6 sides is 12 sticks long.', 'Elkeen van die 6 sye is 12 houtjies lank.'], '12 × 6 = 72'),
    Q(...both(l => (l === 'en' ? 'Which stage has 41 sticks? Type only the number.' : 'Watter stadium het 41 houtjies? Tik net die getal.') + TR(l)), '20', 'C', ['The rule is × 2, then + 1. Work backwards.', 'Die reël is × 2, dan + 1. Werk agteruit.'], '41 − 1 = 40; 40 ÷ 2 = 20'),
    Q(...both(l => (l === 'en' ? 'Stage 5 has 16 sticks. Kabelo says stage 10 must have 32 sticks. Why is Kabelo wrong?' : 'Stadium 5 het 16 houtjies. Kabelo sê stadium 10 moet 32 houtjies hê. Hoekom is Kabelo verkeerd?') + SQ(l)), 3, 'C', ['Work out stage 10 with the rule.', 'Werk stadium 10 met die reël uit.'], ['10 × 3 + 1 = 31. If you double stage 5, you count the 1 stick at the start twice.', '10 × 3 + 1 = 31. As jy stadium 5 verdubbel, tel jy die 1 houtjie aan die begin twee keer.'], [['16 × 2 is not 32.', 'Stage 10 has 30 sticks.', 'The pattern stops at stage 5.', 'Kabelo counts the stick at the start twice.'], ['16 × 2 is nie 32 nie.', 'Stadium 10 het 30 houtjies.', 'Die patroon stop by stadium 5.', 'Kabelo tel die houtjie aan die begin twee keer.']]),
    Q(...both(l => (l === 'en' ? 'You have 120 matchsticks. What is the biggest number of squares that you can build in one row?' : 'Jy het 120 vuurhoutjies. Wat is die grootste aantal vierkante wat jy in een ry kan bou?') + SQ(l)), '39', 'P', ['Put 1 stick down first. Each square then needs 3 more.', 'Sit eers 1 houtjie neer. Elke vierkant het dan nog 3 nodig.'], ['120 − 1 = 119. 39 × 3 = 117, so you can build 39 squares and 2 sticks are left.', '120 − 1 = 119. 39 × 3 = 117, so jy kan 39 vierkante bou en 2 houtjies bly oor.'])
  ],
  wb: [
    ['Use the row of triangles.' + TR('en'), 'Gebruik die ry driehoeke.' + TR('af'), [['Draw stage 4.', 'Teken stadium 4.', 2, ['4 triangles in a row', '4 driehoeke in \'n ry'], '9 sticks', '9 houtjies'], ['Write the rule.', 'Skryf die reël.', 2, '—', '× 2, then + 1', '× 2, dan + 1'], ['How many sticks are in stage 50?', 'Hoeveel houtjies is in stadium 50?', 2, '101', '50 × 2 + 1 = 101']]],
    ['A pattern of tiles has 5 tiles in stage 1, 9 tiles in stage 2 and 13 tiles in stage 3.', '\'n Teëlpatroon het 5 teëls in stadium 1, 9 teëls in stadium 2 en 13 teëls in stadium 3.', [['How many tiles are in stage 20?', 'Hoeveel teëls is in stadium 20?', 3, '81', '20 × 4 + 1 = 81'], ['Which stage has 101 tiles?', 'Watter stadium het 101 teëls?', 3, '25', '(101 − 1) ÷ 4 = 25']]],
    ['Make your own matchstick pattern. Draw three stages and write the rule.', 'Maak jou eie vuurhoutjiepatroon. Teken drie stadiums en skryf die reël.', [['', '', 4, '—', 'The rule must work for all three stages.', 'Die reël moet vir al drie stadiums werk.']]]
  ]
}));

writeChapter(9, { en: 'Patterns', af: 'Patrone' }, T, process.argv[2]);
