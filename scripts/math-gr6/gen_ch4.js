// Grade 6 Math Magician, Chapter 4: Common fractions (one bilingual source).
// Run: node scripts/math-gr6/gen_ch4.js
// CAPS 2011 Gr 6 (1.2 Common fractions): equivalent fractions (denominators that are multiples of each other), compare and
// order, special focus on tenths and hundredths, fractions of whole numbers with whole, fraction or mixed-number answers.
// Adding and subtracting fractions is Chapter 5. CAPS does not expect a rule for simplifying.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch4.js');
const { F, bar, dots, grid100 } = S;
const T = [];

/* ───────────── 401 Equivalent fractions ───────────── */
T.push(topic({
  id: 401, name: ['Equivalent fractions', 'Ekwivalente breuke'], full: ['Equivalent fractions', 'Ekwivalente breuke'],
  sticker: 'bread-loaf',
  intro: ['Half a loaf of bread is the same amount if you cut it into 2 thick slices or 4 thin slices. Fractions can also look different and have <strong>the same value</strong>.',
    '\'n Halwe brood is ewe veel, of jy dit nou in 2 dik snye of 4 dun snye sny. Breuke kan ook anders lyk en <strong>dieselfde waarde</strong> hê.'],
  def: [[['What is an equivalent fraction?', `In ${F(2, 3)} the bottom number (<strong>denominator</strong>) says the whole is cut into 3 equal parts. The top number (<strong>numerator</strong>) says we take 2 parts.<br><strong>Equivalent fractions</strong> have different numbers but the same value: ${F(2, 3)} = ${F(8, 12)}.` + bar(3, 2) + bar(12, 8)],
    ['Wat is \'n ekwivalente breuk?', `In ${F(2, 3)} sê die onderste getal (<strong>noemer</strong>) dat die geheel in 3 gelyke dele gesny is. Die boonste getal (<strong>teller</strong>) sê dat ons 2 dele neem.<br><strong>Ekwivalente breuke</strong> het verskillende getalle, maar dieselfde waarde: ${F(2, 3)} = ${F(8, 12)}.` + bar(3, 2) + bar(12, 8)]]],
  ex: [[['How to find equivalent fractions', ['Multiply the numerator and the denominator by the <strong>same number</strong>.', `${F(3, 5)} = ${F('3 × 4', '5 × 4')} = ${F(12, 20)}`, 'You may also divide both by the same number.', `${F(18, 24)} = ${F('18 ÷ 6', '24 ÷ 6')} = ${F(3, 4)}`]],
    ['Hoe om ekwivalente breuke te vind', ['Vermenigvuldig die teller en die noemer met <strong>dieselfde getal</strong>.', `${F(3, 5)} = ${F('3 × 4', '5 × 4')} = ${F(12, 20)}`, 'Jy mag ook albei deur dieselfde getal deel.', `${F(18, 24)} = ${F('18 ÷ 6', '24 ÷ 6')} = ${F(3, 4)}`]]]],
  title: ['Cut It Again', 'Sny dit weer'],
  how: ['The two bars are the same length. Cut each part of the blue bar until it has the right number of parts. Then count the blue parts.', 'Die twee balke is ewe lank. Sny elke deel van die blou balk totdat dit die regte aantal dele het. Tel dan die blou dele.'],
  mk: lang => `<div class="g4-big" data-k="goal" style="font-size:26px;margin:8px 0"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 132" aria-hidden="true"></svg></div><div class="g4-row" style="align-items:center"><button class="g4-btn ghost" data-k="less" aria-label="${lang === 'en' ? 'fewer cuts' : 'minder snitte'}">−</button><span data-k="cut" style="font-size:17px"></span><button class="g4-btn ghost" data-k="more" aria-label="${lang === 'en' ? 'more cuts' : 'meer snitte'}">+</button></div><div class="g4-row" style="align-items:center"><span style="font-size:20px">? =</span><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${lang === 'en' ? 'missing numerator' : 'ontbrekende teller'}" style="width:90px"></div>`,
  L: {
    en: { F, cuts: (k, n) => 'Each part is cut into ' + k + ': ' + n + ' parts', ask: n => 'Make ' + n + ' parts with the + button. Then type the missing number.',
      good: (a, b, k) => 'Correct! ' + a + ' × ' + k + ' = ' + a * k + ' and ' + b + ' × ' + k + ' = ' + b * k + '. The coloured parts are equally long.',
      cutFirst: (b, n) => 'Use the + button first. How many times must you cut each part so that ' + b + ' parts become ' + n + ' parts?', count: (a, k) => 'Count the blue parts: there are ' + a + ' groups of ' + k + '.' },
    af: { F, cuts: (k, n) => 'Elke deel is in ' + k + ' gesny: ' + n + ' dele', ask: n => 'Maak ' + n + ' dele met die +-knoppie. Tik dan die ontbrekende getal.',
      good: (a, b, k) => 'Reg! ' + a + ' × ' + k + ' = ' + a * k + ' en ' + b + ' × ' + k + ' = ' + b * k + '. Die gekleurde dele is ewe lank.',
      cutFirst: (b, n) => 'Gebruik eers die +-knoppie. In hoeveel stukke moet jy elke deel sny sodat ' + b + ' dele ' + n + ' dele word?', count: (a, k) => 'Tel die blou dele: daar is ' + a + ' groepe van ' + k + '.' }
  },
  fn: S.s401,
  tip: ['Never add the same number to the top and the bottom. Only × or ÷ by the same number keeps the value the same.', 'Moet nooit dieselfde getal bo en onder bytel nie. Net × of ÷ met dieselfde getal hou die waarde dieselfde.'],
  qs: [
    Q(`The two bars show equal amounts. Fill in the missing number: ${F(3, 4)} = ${F('□', 8)}` + bar(4, 3) + bar(8, 6), `Die twee balke wys gelyke hoeveelhede. Vul die ontbrekende getal in: ${F(3, 4)} = ${F('□', 8)}` + bar(4, 3) + bar(8, 6), '6', 'K', ['Count the coloured parts in the second bar.', 'Tel die gekleurde dele in die tweede balk.'], '4 × 2 = 8; 3 × 2 = 6'),
    Q(`Fill in the missing number: ${F(2, 5)} = ${F('□', 20)}`, `Vul die ontbrekende getal in: ${F(2, 5)} = ${F('□', 20)}`, '8', 'R', ['5 × 4 = 20, so also multiply the top by 4.', '5 × 4 = 20, so vermenigvuldig ook die boonste getal met 4.'], '5 × 4 = 20; 2 × 4 = 8'),
    Q('Which fraction is equivalent to 3/4?', 'Watter breuk is ekwivalent aan 3/4?', 1, 'K', ['Multiply the top and the bottom of 3/4 by 3.', 'Vermenigvuldig bo en onder in 3/4 met 3.'], '3 × 3 = 9; 4 × 3 = 12; 3/4 = 9/12', ['6/12', '9/12', '13/14', '4/3']),
    Q(`Fill in the missing number: ${F(5, 6)} = ${F(20, '□')}`, `Vul die ontbrekende getal in: ${F(5, 6)} = ${F(20, '□')}`, '24', 'R', ['5 × ? = 20. Do the same to the 6.', '5 × ? = 20. Doen dieselfde met die 6.'], '5 × 4 = 20; 6 × 4 = 24'),
    Q(`Fill in the missing number: ${F(20, 28)} = ${F(5, '□')}`, `Vul die ontbrekende getal in: ${F(20, 28)} = ${F(5, '□')}`, '7', 'C', ['20 ÷ ? = 5. Divide the 28 by the same number.', '20 ÷ ? = 5. Deel die 28 deur dieselfde getal.'], '20 ÷ 4 = 5; 28 ÷ 4 = 7'),
    Q('Which fraction is NOT equivalent to 2/3?', 'Watter breuk is NIE ekwivalent aan 2/3 nie?', 3, 'C', ['Multiply 2 and 3 by 2, by 4 and by 5.', 'Vermenigvuldig 2 en 3 met 2, met 4 en met 5.'], ['2/3 = 4/6 = 8/12 = 10/15. But 12/20 = 3/5.', '2/3 = 4/6 = 8/12 = 10/15. Maar 12/20 = 3/5.'], ['4/6', '8/12', '10/15', '12/20']),
    Q('Musa says 1/2 = 5/6, because he added 4 to the top and 4 to the bottom. What is right?', 'Musa sê 1/2 = 5/6, want hy het 4 bo en 4 onder bygetel. Wat is reg?', 2, 'C', ['Is 5/6 of a bar the same as half of the bar?', 'Is 5/6 van \'n balk dieselfde as die helfte van die balk?'], ['You must multiply, not add: 1 × 3 = 3 and 2 × 3 = 6, so 1/2 = 3/6.', 'Jy moet vermenigvuldig, nie optel nie: 1 × 3 = 3 en 2 × 3 = 6, so 1/2 = 3/6.'], [['Musa is right.', '1/2 = 4/6', '1/2 = 3/6', '1/2 = 2/6'], ['Musa is reg.', '1/2 = 4/6', '1/2 = 3/6', '1/2 = 2/6']]),
    Q('A cake is cut into 24 equal pieces. A class eats 5/8 of the cake. How many pieces do they eat?', '\'n Koek word in 24 gelyke stukke gesny. \'n Klas eet 5/8 van die koek. Hoeveel stukke eet hulle?', '15', 'P', ['Change 5/8 to twenty-fourths: 8 × 3 = 24.', 'Verander 5/8 na vier-en-twintigstes: 8 × 3 = 24.'], '8 × 3 = 24; 5 × 3 = 15; 5/8 = 15/24')
  ],
  wb: [
    ['Fill in the missing numbers.', 'Vul die ontbrekende getalle in.', [['1/3 = □/12', null, 1, '4', '3 × 4 = 12'], ['4/5 = 20/□', null, 1, '25', '4 × 5 = 20; 5 × 5 = 25'], ['15/20 = □/4', null, 1, '3', '20 ÷ 5 = 4; 15 ÷ 5 = 3'], ['7/8 = □/24', null, 1, '21', '8 × 3 = 24; 7 × 3 = 21']]],
    ['Write two fractions that are equivalent to', 'Skryf twee breuke wat ekwivalent is aan', [['2/5', null, 2, '4/10; 6/15', 'other right answers are possible, such as 8/20', 'ander regte antwoorde is moontlik, soos 8/20'], ['10/12', null, 2, '5/6; 20/24', 'other right answers are possible', 'ander regte antwoorde is moontlik']]],
    ['Draw two bars of the same length to show that 1/4 = 3/12.', 'Teken twee balke wat ewe lank is om te wys dat 1/4 = 3/12.', [['', '', 3, '1/4 = 3/12', 'Bar 1: 4 equal parts, 1 shaded. Bar 2: 12 equal parts, 3 shaded. The shaded lengths are equal.' , 'Balk 1: 4 gelyke dele, 1 ingekleur. Balk 2: 12 gelyke dele, 3 ingekleur. Die ingekleurde lengtes is gelyk.']]],
    ['A netball team wins 3/5 of its 20 matches. How many matches does it win?', '\'n Netbalspan wen 3/5 van sy 20 wedstryde. Hoeveel wedstryde wen hulle?', [['', '', 2, '12', '3/5 = 12/20']]]
  ]
}));

/* ───────────── 402 Compare and order fractions ───────────── */
T.push(topic({
  id: 402, name: ['Compare and order fractions', 'Vergelyk en orden breuke'], full: ['Comparing and ordering fractions', 'Breuke vergelyk en orden'],
  sticker: 'chocolate',
  intro: ['Would you rather have 2/3 or 7/12 of a chocolate bar? To compare, cut both bars into <strong>parts of the same size</strong>.',
    'Wil jy liewer 2/3 of 7/12 van \'n sjokolade hê? Om te vergelyk, sny ons albei in <strong>dele van dieselfde grootte</strong>.'],
  def: [[['Three ways to compare', `<strong>Same denominator:</strong> the bigger numerator wins. ${F(7, 8)} &gt; ${F(5, 8)}<br><strong>Same numerator:</strong> the smaller denominator wins, because the parts are bigger. ${F(3, 4)} &gt; ${F(3, 10)}<br><strong>Different denominators:</strong> first change them to the <strong>same denominator</strong>. Then compare.`],
    ['Drie maniere om te vergelyk', `<strong>Dieselfde noemer:</strong> die groter teller wen. ${F(7, 8)} &gt; ${F(5, 8)}<br><strong>Dieselfde teller:</strong> die kleiner noemer wen, want die dele is groter. ${F(3, 4)} &gt; ${F(3, 10)}<br><strong>Verskillende noemers:</strong> verander eers na <strong>dieselfde noemer</strong>. Vergelyk dan.`]]],
  ex: [[[`Which is bigger: 2/3 or 7/12?`, ['12 is a multiple of 3, so use twelfths.', `${F(2, 3)} = ${F(8, 12)}`, `${F(8, 12)} &gt; ${F(7, 12)}, so ${F(2, 3)} &gt; ${F(7, 12)}` + bar(12, 8) + bar(12, 7)]],
    [`Watter een is groter: 2/3 of 7/12?`, ['12 is \'n veelvoud van 3, so gebruik twaalfdes.', `${F(2, 3)} = ${F(8, 12)}`, `${F(8, 12)} &gt; ${F(7, 12)}, so ${F(2, 3)} &gt; ${F(7, 12)}` + bar(12, 8) + bar(12, 7)]]],
    [['Which is bigger: 2/3 or 3/5?', ['5 is not a multiple of 3. Look for a number that is a multiple of <strong>both</strong>: 5; 10; <strong>15</strong>.', `${F(2, 3)} = ${F(10, 15)} and ${F(3, 5)} = ${F(9, 15)}`, `10 fifteenths are more than 9 fifteenths, so ${F(2, 3)} &gt; ${F(3, 5)}.`]],
    ['Watter een is groter: 2/3 of 3/5?', ['5 is nie \'n veelvoud van 3 nie. Soek \'n getal wat \'n veelvoud van <strong>albei</strong> is: 5; 10; <strong>15</strong>.', `${F(2, 3)} = ${F(10, 15)} en ${F(3, 5)} = ${F(9, 15)}`, `10 vyftiendes is meer as 9 vyftiendes, so ${F(2, 3)} &gt; ${F(3, 5)}.`]]]],
  title: ['Smallest First', 'Kleinste eerste'],
  how: ['Tap the four fractions in order, from the smallest to the biggest.', 'Tik in volgorde op die vier breuke, van die kleinste na die grootste.'],
  mk: () => '<div class="g4-row" data-k="pool"></div><div data-k="done" style="min-height:48px;font-size:22px;margin:6px 0"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 104" style="display:none" aria-hidden="true"></svg></div>',
  btn: 'new',
  L: {
    en: { F, ask: d => 'Tip: you can change all of them to a denominator of ' + d + '. Which one is the smallest?', next: 'Right. Which one is the next smallest?', good: s => 'Perfect order! With the same denominator: ' + s,
      bad: (a, a2, b, b2) => 'Not yet. ' + (b === b2 ? 'You tapped ' + b : b + ' = ' + b2) + ', but ' + (a === a2 ? a : a + ' = ' + a2) + ' is smaller. Compare the bars.' },
    af: { F, ask: d => 'Wenk: jy kan almal na \'n noemer van ' + d + ' verander. Watter een is die kleinste?', next: 'Reg. Watter een is die volgende kleinste?', good: s => 'Perfekte volgorde! Met dieselfde noemer: ' + s,
      bad: (a, a2, b, b2) => 'Nog nie. ' + (b === b2 ? 'Jy het op ' + b + ' getik' : b + ' = ' + b2) + ', maar ' + (a === a2 ? a : a + ' = ' + a2) + ' is kleiner. Vergelyk die balke.' }
  },
  fn: S.s402,
  tip: ['Use 1/2 as a quick check: 5/12 is a little less than a half and 5/8 is a little more. So 5/12 is smaller than 5/8.', 'Gebruik 1/2 as \'n vinnige toets: 5/12 is effens minder as \'n half en 5/8 is effens meer. So 5/12 is kleiner as 5/8.'],
  qs: [
    Q('Which sign makes this true? 4/9 □ 7/9', 'Watter teken maak dit waar? 4/9 □ 7/9', 0, 'K', ['The parts have the same size. Compare 4 parts and 7 parts.', 'Die dele is ewe groot. Vergelyk 4 dele en 7 dele.'], '4/9 &lt; 7/9', ['&lt;', '&gt;', '=']),
    Q('Which sign makes this true? 5/6 □ 7/12' + bar(6, 5) + bar(12, 7), 'Watter teken maak dit waar? 5/6 □ 7/12' + bar(6, 5) + bar(12, 7), 1, 'R', ['Change 5/6 to twelfths.', 'Verander 5/6 na twaalfdes.'], '5/6 = 10/12; 10/12 &gt; 7/12', ['&lt;', '&gt;', '=']),
    Q('Which sign makes this true? 3/5 □ 60/100', 'Watter teken maak dit waar? 3/5 □ 60/100', 2, 'R', ['Change 3/5 to hundredths: 5 × 20 = 100.', 'Verander 3/5 na honderdstes: 5 × 20 = 100.'], '3/5 = 60/100', ['&lt;', '&gt;', '=']),
    Q('Which of these fractions is the smallest?', 'Watter een van hierdie breuke is die kleinste?', 3, 'R', ['All the numerators are 3. Which fraction has the smallest parts?', 'Al die tellers is 3. Watter breuk het die kleinste dele?'], '3/10 &lt; 3/8 &lt; 3/5 &lt; 3/4', ['3/4', '3/5', '3/8', '3/10']),
    Q('Which list goes from smallest to biggest?', 'Watter lys gaan van kleinste na grootste?', 2, 'C', ['Change them all to twelfths.', 'Verander almal na twaalfdes.'], '1/2 = 6/12; 2/3 = 8/12; 3/4 = 9/12; 5/12 &lt; 6/12 &lt; 8/12 &lt; 9/12', ['1/2; 5/12; 2/3; 3/4', '5/12; 2/3; 1/2; 3/4', '5/12; 1/2; 2/3; 3/4', '3/4; 2/3; 1/2; 5/12']),
    Q('Which is the biggest: 7/10, 3/5, 71/100 or 1/2? Type it like 3/4.', 'Watter een is die grootste: 7/10, 3/5, 71/100 of 1/2? Tik dit soos 3/4.', '71/100', 'C', ['Change them all to hundredths.', 'Verander almal na honderdstes.'], '7/10 = 70/100; 3/5 = 60/100; 1/2 = 50/100; 71/100 &gt; 70/100'),
    Q('Which fraction lies between 1/2 and 3/4?', 'Watter breuk lê tussen 1/2 en 3/4?', 1, 'C', ['Change 1/2 and 3/4 to eighths.', 'Verander 1/2 en 3/4 na agtstes.'], '1/2 = 4/8; 3/4 = 6/8; 4/8 &lt; 5/8 &lt; 6/8', ['3/8', '5/8', '7/8', '1/4']),
    Q('Four friends read the same book. Lindi has read 7/12 of it, Thabo 2/3, Sara 5/6 and Jan 3/4. Who has read the second most?', 'Vier vriende lees dieselfde boek. Lindi het 7/12 daarvan gelees, Thabo 2/3, Sara 5/6 en Jan 3/4. Wie het die tweede meeste gelees?', 3, 'P', ['Change all the fractions to twelfths.', 'Verander al die breuke na twaalfdes.'], '2/3 = 8/12; 5/6 = 10/12; 3/4 = 9/12; 10/12 &gt; 9/12 &gt; 8/12 &gt; 7/12', ['Lindi', 'Thabo', 'Sara', 'Jan'])
  ],
  wb: [
    ['Fill in &lt;, &gt; or =.', 'Vul &lt;, &gt; of = in.', [['3/4 □ 5/8', null, 1, '&gt;', '3/4 = 6/8'], ['7/10 □ 3/4', null, 1, '&lt;', '7/10 = 14/20; 3/4 = 15/20'], ['4/6 □ 2/3', null, 1, '=', '2/3 = 4/6'], ['9/20 □ 1/2', null, 1, '&lt;', '1/2 = 10/20']]],
    ['Arrange from smallest to biggest.', 'Rangskik van kleinste na grootste.', [['5/6; 1/2; 7/12; 2/3', null, 3, '1/2; 7/12; 2/3; 5/6', '6/12; 7/12; 8/12; 10/12'], ['3/10; 1/4; 2/5; 7/20', null, 3, '1/4; 3/10; 7/20; 2/5', '5/20; 6/20; 7/20; 8/20']]],
    ['Two bottles are the same size. Bottle A is 5/8 full and Bottle B is 11/16 full. Which bottle has more water? Show how you know.', 'Twee bottels is ewe groot. Bottel A is 5/8 vol en Bottel B is 11/16 vol. Watter bottel het meer water? Wys hoe jy weet.', [['', '', 3, 'B', '5/8 = 10/16, and 10/16 &lt; 11/16', '5/8 = 10/16, en 10/16 &lt; 11/16']]]
  ]
}));

/* ───────────── 403 Tenths and hundredths ───────────── */
T.push(topic({
  id: 403, name: ['Tenths and hundredths', 'Tiendes en honderdstes'], full: ['Tenths and hundredths', 'Tiendes en honderdstes'],
  sticker: 'coins',
  intro: ['There are 100 cents in R1, so one cent is <strong>one hundredth</strong> of a rand. A 10c coin is <strong>one tenth</strong>. Tenths and hundredths will lead us to decimals and percentages.',
    'Daar is 100 sent in R1, so een sent is <strong>een honderdste</strong> van \'n rand. \'n 10c-munt is <strong>een tiende</strong>. Tiendes en honderdstes lei ons na desimale en persentasies.'],
  def: [[['The hundred square', `This square is one whole. Each column is one tenth, ${F(1, 10)}. Each small square is one hundredth, ${F(1, 100)}. One tenth is the same as ten hundredths: ${F(1, 10)} = ${F(10, 100)}.<br>Here 3 columns and 7 small squares are shaded: ${F(3, 10)} and ${F(7, 100)} make ${F(37, 100)}.` + grid100(37)],
    ['Die honderd-vierkant', `Hierdie vierkant is een geheel. Elke kolom is een tiende, ${F(1, 10)}. Elke klein vierkantjie is een honderdste, ${F(1, 100)}. Een tiende is dieselfde as tien honderdstes: ${F(1, 10)} = ${F(10, 100)}.<br>Hier is 3 kolomme en 7 klein vierkantjies ingekleur: ${F(3, 10)} en ${F(7, 100)} maak ${F(37, 100)}.` + grid100(37)]]],
  ex: [[['Change fractions to hundredths', [`${F(6, 10)} = ${F('6 × 10', '10 × 10')} = ${F(60, 100)}`, `${F(3, 4)} = ${F('3 × 25', '4 × 25')} = ${F(75, 100)}`, `${F(9, 20)} = ${F('9 × 5', '20 × 5')} = ${F(45, 100)}`, 'This works when the denominator divides into 100: 2; 4; 5; 10; 20; 25 and 50.']],
    ['Verander breuke na honderdstes', [`${F(6, 10)} = ${F('6 × 10', '10 × 10')} = ${F(60, 100)}`, `${F(3, 4)} = ${F('3 × 25', '4 × 25')} = ${F(75, 100)}`, `${F(9, 20)} = ${F('9 × 5', '20 × 5')} = ${F(45, 100)}`, 'Dit werk as die noemer in 100 deel: 2; 4; 5; 10; 20; 25 en 50.']]]],
  title: ['Shade the Hundred Square', 'Kleur die honderd-vierkant in'],
  how: ['Shade the fraction. Use the buttons for tenths (columns) and hundredths (small squares).', 'Kleur die breuk in. Gebruik die knoppies vir tiendes (kolomme) en honderdstes (klein vierkantjies).'],
  mk: lang => { const t = lang === 'en' ? 'tenth' : 'tiende', h = lang === 'en' ? 'hundredth' : 'honderdste'; return `<div class="g4-big" data-k="goal" style="font-size:22px;margin:8px 0"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 244 244" style="max-width:290px;margin:0 auto" aria-hidden="true"></svg></div><p data-k="live" style="font-size:18px;text-align:center;margin:6px 0"></p><div class="g4-row"><button class="g4-btn ghost" data-d="-10">− 1 ${t}</button><button class="g4-btn" data-d="10">+ 1 ${t}</button><button class="g4-btn ghost" data-d="-1">− 1 ${h}</button><button class="g4-btn" data-d="1">+ 1 ${h}</button></div>`; },
  L: {
    en: { F, goal: f => 'Shade ' + f + ' of the square', live: (t, h, f) => t + ' tenths and ' + h + ' hundredths = ' + f, ask: 'Shade the square, then tap Check.', conv: d => 'First change it to hundredths: how many times does ' + d + ' go into 100?',
      good: (f, h, t) => 'Correct! ' + f + (t && t !== f ? ' = ' + t : '') + (f !== h ? ' = ' + h : ' is shaded') + '.', many: 'Too much is shaded.', few: 'Not enough is shaded.', how: (a, d, k) => 'Think: ' + d + ' × ' + k + ' = 100, so also work out ' + a + ' × ' + k + '.' },
    af: { F, goal: f => 'Kleur ' + f + ' van die vierkant in', live: (t, h, f) => t + ' tiendes en ' + h + ' honderdstes = ' + f, ask: 'Kleur die vierkant in en tik dan op Toets.', conv: d => 'Verander dit eers na honderdstes: hoeveel keer gaan ' + d + ' in 100?',
      good: (f, h, t) => 'Reg! ' + f + (t && t !== f ? ' = ' + t : '') + (f !== h ? ' = ' + h : ' is ingekleur') + '.', many: 'Te veel is ingekleur.', few: 'Te min is ingekleur.', how: (a, d, k) => 'Dink: ' + d + ' × ' + k + ' = 100, so werk ook ' + a + ' × ' + k + ' uit.' }
  },
  fn: S.s403,
  tip: ['8/10 is bigger than 79/100, although 79 is bigger than 8. Change 8/10 to 80/100 before you compare.', '8/10 is groter as 79/100, al is 79 groter as 8. Verander 8/10 na 80/100 voordat jy vergelyk.'],
  qs: [
    Q('What fraction of the square is shaded?' + grid100(43), 'Watter breuk van die vierkant is ingekleur?' + grid100(43), 1, 'K', ['Count full columns (tenths) and then the extra small squares.', 'Tel vol kolomme (tiendes) en dan die ekstra klein vierkantjies.'], ['4 tenths and 3 hundredths = 40/100 + 3/100 = 43/100', '4 tiendes en 3 honderdstes = 40/100 + 3/100 = 43/100'], ['43/10', '43/100', '34/100', '4/3']),
    Q(`Fill in the missing number: ${F(4, 10)} = ${F('□', 100)}`, `Vul die ontbrekende getal in: ${F(4, 10)} = ${F('□', 100)}`, '40', 'K', ['10 × 10 = 100', '10 × 10 = 100'], '10 × 10 = 100; 4 × 10 = 40'),
    Q(`6 tenths and 9 hundredths are shaded. Fill in the missing number: ${F('□', 100)}`, `6 tiendes en 9 honderdstes is ingekleur. Vul die ontbrekende getal in: ${F('□', 100)}`, '69', 'R', ['6 tenths = 60 hundredths', '6 tiendes = 60 honderdstes'], '60 + 9 = 69'),
    Q(`Fill in the missing number: ${F(4, 5)} = ${F('□', 10)}`, `Vul die ontbrekende getal in: ${F(4, 5)} = ${F('□', 10)}`, '8', 'R', ['5 × 2 = 10', '5 × 2 = 10'], '5 × 2 = 10; 4 × 2 = 8'),
    Q(`Fill in the missing number: ${F(1, 4)} = ${F('□', 100)}`, `Vul die ontbrekende getal in: ${F(1, 4)} = ${F('□', 100)}`, '25', 'R', ['4 × 25 = 100', '4 × 25 = 100'], '4 × 25 = 100; 1 × 25 = 25'),
    Q(`Fill in the missing number: ${F(13, 20)} = ${F('□', 100)}`, `Vul die ontbrekende getal in: ${F(13, 20)} = ${F('□', 100)}`, '65', 'C', ['20 × 5 = 100', '20 × 5 = 100'], '20 × 5 = 100; 13 × 5 = 65'),
    Q('Which fraction is the biggest?', 'Watter breuk is die grootste?', 0, 'C', ['Change them all to hundredths.', 'Verander almal na honderdstes.'], '7/10 = 70/100; 3/5 = 60/100; 70/100 &gt; 69/100 &gt; 68/100 &gt; 60/100', ['7/10', '68/100', '3/5', '69/100']),
    Q('A school has 100 teachers and helpers. 3/10 of them walk to school and 45/100 come by taxi. The rest come by car. How many come by car?', '\'n Skool het 100 onderwysers en helpers. 3/10 van hulle stap skool toe en 45/100 kom met \'n taxi. Die res kom met \'n motor. Hoeveel kom met \'n motor?', '25', 'P', ['3/10 = 30/100, so 30 people walk.', '3/10 = 30/100, so 30 mense stap.'], '30 + 45 = 75; 100 − 75 = 25')
  ],
  wb: [
    ['Write as hundredths.', 'Skryf as honderdstes.', [['7/10', null, 1, '70/100'], ['2/5', null, 1, '40/100', '2 × 20 = 40'], ['11/50', null, 1, '22/100', '11 × 2 = 22'], ['6/25', null, 1, '24/100', '6 × 4 = 24']]],
    ['Complete: 85/100 = □ tenths and □ hundredths', 'Voltooi: 85/100 = □ tiendes en □ honderdstes', [['', '', 2, '8; 5']]],
    ['What fraction of R1 is each amount? Write it in hundredths.', 'Watter breuk van R1 is elke bedrag? Skryf dit in honderdstes.', [['20c', null, 1, '20/100', 'or 2/10', 'of 2/10'], ['75c', null, 1, '75/100', 'or 3/4', 'of 3/4']]],
    ['Arrange from smallest to biggest: 3/5; 57/100; 1/2; 6/10; 63/100. (Two are equal.)', 'Rangskik van kleinste na grootste: 3/5; 57/100; 1/2; 6/10; 63/100. (Twee is gelyk.)', [['', '', 3, '1/2; 57/100; 3/5 = 6/10; 63/100', '50; 57; 60; 60; 63 hundredths', '50; 57; 60; 60; 63 honderdstes']]]
  ]
}));

/* ───────────── 404 Fractions of whole numbers ───────────── */
T.push(topic({
  id: 404, name: ['Fractions of whole numbers', 'Breuke van heelgetalle'], full: ['Finding fractions of whole numbers', 'Breuke van heelgetalle vind'],
  sticker: 'orange',
  intro: ['Grandmother has 18 oranges for 4 children. Can she share them equally? Yes, if she cuts some of them! Answers are not always whole numbers.',
    'Ouma het 18 lemoene vir 4 kinders. Kan sy hulle gelykop verdeel? Ja, as sy van hulle sny! Antwoorde is nie altyd heelgetalle nie.'],
  def: [[['Divide, then multiply', `To find ${F(1, 4)} of a number, divide it by 4. To find ${F(3, 4)} of the number, find one quarter and then take <strong>3 of them</strong>.<br>${F(3, 4)} of 20: <span class="math">20 ÷ 4 = 5</span> and <span class="math">3 × 5 = 15</span>.` + dots(20, 15, 5)],
    ['Deel en vermenigvuldig dan', `Om ${F(1, 4)} van \'n getal te vind, deel dit deur 4. Om ${F(3, 4)} van die getal te vind, vind een kwart en neem dan <strong>3 daarvan</strong>.<br>${F(3, 4)} van 20: <span class="math">20 ÷ 4 = 5</span> en <span class="math">3 × 5 = 15</span>.` + dots(20, 15, 5)]]],
  ex: [[['When the answer is not a whole number', [`Find ${F(1, 4)} of 18. <span class="math">18 ÷ 4 = 4</span> remainder 2.`, `Share the last 2 wholes by 4. Each child gets ${F(2, 4)} more.`, `So ${F(1, 4)} of 18 is ${F(4, 2, 4)} = ${F(4, 1, 2)}.`, `${F(3, 4)} of 18 is three times as much: ${F(4, 1, 2)} + ${F(4, 1, 2)} + ${F(4, 1, 2)} = ${F(13, 1, 2)}.`]],
    ['As die antwoord nie \'n heelgetal is nie', [`Vind ${F(1, 4)} van 18. <span class="math">18 ÷ 4 = 4</span> res 2.`, `Verdeel die laaste 2 heles deur 4. Elke kind kry nog ${F(2, 4)}.`, `So ${F(1, 4)} van 18 is ${F(4, 2, 4)} = ${F(4, 1, 2)}.`, `${F(3, 4)} van 18 is drie keer soveel: ${F(4, 1, 2)} + ${F(4, 1, 2)} + ${F(4, 1, 2)} = ${F(13, 1, 2)}.`]]],
    [['Find the whole number: 3/4 of a number is 24', [`${bar(4, 3)}The 3 orange parts together are 24.`, 'One part is <span class="math">24 ÷ 3 = 8</span>.', 'The whole number has 4 parts: <span class="math">4 × 8 = 32</span>.', 'Check: 3/4 of 32 is <span class="math">3 × 8 = 24</span> ✓']],
    ['Vind die hele getal: 3/4 van \'n getal is 24', [`${bar(4, 3)}Die 3 oranje dele saam is 24.`, 'Een deel is <span class="math">24 ÷ 3 = 8</span>.', 'Die hele getal het 4 dele: <span class="math">4 × 8 = 32</span>.', 'Toets: 3/4 van 32 is <span class="math">3 × 8 = 24</span> ✓']]]],
  title: ['Share the Bar', 'Verdeel die balk'],
  how: ['The whole bar is the number above it. Find one part first. Type an answer that is not whole like this: 4 1/2', 'Die hele balk is die getal daarbo. Vind eers een deel. Tik \'n antwoord wat nie heel is nie só: 4 1/2'],
  mk: lang => { const f = (k, l, t) => `<div class="g4-row" style="align-items:center"><span data-k="${l}" style="font-size:20px;min-width:110px"></span><input class="g4-input" data-k="${k}" aria-label="${t}" autocomplete="off" style="width:110px"></div>`; return `<div class="g4-big" data-k="goal" style="font-size:24px;margin:8px 0"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 94" aria-hidden="true"></svg></div>` + f('one', 'l1', lang === 'en' ? 'one part' : 'een deel') + f('all', 'l2', lang === 'en' ? 'all the coloured parts' : 'al die gekleurde dele'); },
  L: {
    en: { F, of: (f, n) => f + ' of ' + n, ask: (n, b) => 'Share ' + n + ' into ' + b + ' equal parts. How big is one part?', form: 'Type a whole number, or a number like 4 1/2 (with a space after the 4).',
      badOne: (n, b, w, r) => 'One part is ' + n + ' ÷ ' + b + '. ' + (r ? b + ' goes into ' + n + ' ' + w + ' times with ' + r + ' left over. Share the ' + r + ' by ' + b + ' too: ' + r + '/' + b + '.' : 'Think: ' + b + ' × ? = ' + n + '.'),
      badAll: (a, m) => 'One part is right: ' + m + '. Now take ' + a + ' of these parts.', good: (n, b, m, a, t) => 'Correct! ' + n + ' ÷ ' + b + ' = ' + m + (a > 1 ? ', and ' + a + ' of these parts make <b>' + t + '</b>.' : '.') },
    af: { F, of: (f, n) => f + ' van ' + n, ask: (n, b) => 'Verdeel ' + n + ' in ' + b + ' gelyke dele. Hoe groot is een deel?', form: 'Tik \'n heelgetal, of \'n getal soos 4 1/2 (met \'n spasie ná die 4).',
      badOne: (n, b, w, r) => 'Een deel is ' + n + ' ÷ ' + b + '. ' + (r ? b + ' gaan ' + w + ' keer in ' + n + ' met ' + r + ' oor. Verdeel die ' + r + ' ook deur ' + b + ': ' + r + '/' + b + '.' : 'Dink: ' + b + ' × ? = ' + n + '.'),
      badAll: (a, m) => 'Een deel is reg: ' + m + '. Neem nou ' + a + ' van hierdie dele.', good: (n, b, m, a, t) => 'Reg! ' + n + ' ÷ ' + b + ' = ' + m + (a > 1 ? ', en ' + a + ' van hierdie dele maak <b>' + t + '</b>.' : '.') }
  },
  fn: S.s404,
  tip: ['The word “of” tells you to share a number. 2/5 of 30 means: cut 30 into 5 equal parts and take 2 of them.', 'Die woord “van” sê jy moet \'n getal verdeel. 2/5 van 30 beteken: sny 30 in 5 gelyke dele en neem 2 daarvan.'],
  qs: [
    Q('There are 24 counters. What is 1/4 of 24?' + dots(24, 6, 6), 'Daar is 24 tellers. Wat is 1/4 van 24?' + dots(24, 6, 6), '6', 'K', ['Divide 24 into 4 equal rows.', 'Verdeel 24 in 4 gelyke rye.'], '24 ÷ 4 = 6'),
    Q('What is 3/8 of 72?', 'Wat is 3/8 van 72?', '27', 'R', ['First find 1/8 of 72.', 'Vind eers 1/8 van 72.'], '72 ÷ 8 = 9; 3 × 9 = 27'),
    Q('What is 7/10 of 350?', 'Wat is 7/10 van 350?', '245', 'R', ['350 ÷ 10 = 35', '350 ÷ 10 = 35'], '350 ÷ 10 = 35; 7 × 35 = 245'),
    Q('What is 1/5 of 22? Type it like 2 1/3.', 'Wat is 1/5 van 22? Tik dit soos 2 1/3.', '4 2/5', 'R', ['22 ÷ 5 = 4 remainder 2. Share the 2 as well.', '22 ÷ 5 = 4 res 2. Verdeel die 2 ook.'], ['22 ÷ 5 = 4 remainder 2. The 2 wholes shared by 5 give 2/5 each: 4 2/5.', '22 ÷ 5 = 4 res 2. Die 2 heles verdeel deur 5 gee 2/5 elk: 4 2/5.'], undefined, ['22/5']),
    Q('What is 3/4 of 22? Type it like 2 1/3.', 'Wat is 3/4 van 22? Tik dit soos 2 1/3.', '16 1/2', 'C', ['1/4 of 22 is 5 1/2. Take three of these.', '1/4 van 22 is 5 1/2. Neem drie hiervan.'], '3 × 22 = 66; 66 ÷ 4 = 16 2/4 = 16 1/2', undefined, ['16 2/4', '66/4', '33/2']),
    Q('What is 2/3 of 10? Type it like 2 1/3.', 'Wat is 2/3 van 10? Tik dit soos 2 1/3.', '6 2/3', 'C', ['1/3 of 10 is 3 1/3. Take two of these.', '1/3 van 10 is 3 1/3. Neem twee hiervan.'], '2 × 10 = 20; 20 ÷ 3 = 6 2/3', undefined, ['20/3']),
    Q('2/5 of a number is 30. What is the number?', '2/5 van \'n getal is 30. Wat is die getal?', 2, 'C', ['If 2 parts are 30, how big is one part? There are 5 parts.', 'As 2 dele 30 is, hoe groot is een deel? Daar is 5 dele.'], '30 ÷ 2 = 15; 5 × 15 = 75', ['12', '60', '75', '150']),
    Q('Nandi has R480. She spends 1/4 of it on food and 3/8 of it on clothes. How much money is left?', 'Nandi het R480. Sy bestee 1/4 daarvan aan kos en 3/8 daarvan aan klere. Hoeveel geld bly oor?', 'R180', 'P', ['Work out each amount. Then subtract both from R480.', 'Werk elke bedrag uit. Trek dan albei van R480 af.'], '480 ÷ 4 = 120; 480 ÷ 8 = 60; 3 × 60 = 180; 480 − 120 − 180 = 180')
  ],
  wb: [
    ['Work out.', 'Werk uit.', [['2/3 of 48', '2/3 van 48', 2, '32', '48 ÷ 3 = 16; 2 × 16 = 32'], ['5/6 of 90', '5/6 van 90', 2, '75', '90 ÷ 6 = 15; 5 × 15 = 75'], ['1/8 of 20', '1/8 van 20', 2, '2 1/2', '20 ÷ 8 = 2 4/8 = 2 1/2'], ['3/5 of 12', '3/5 van 12', 3, '7 1/5', '3 × 12 = 36; 36 ÷ 5 = 7 1/5']]],
    ['Find the fraction of each amount. Use the smaller unit.', 'Vind die breuk van elke hoeveelheid. Gebruik die kleiner eenheid.', [['3/4 of 1 m, in cm', '3/4 van 1 m, in cm', 2, '75 cm', '100 ÷ 4 = 25; 3 × 25 = 75'], ['2/5 of 1 kg, in g', '2/5 van 1 kg, in g', 2, '400 g', '1 000 ÷ 5 = 200; 2 × 200 = 400'], ['5/6 of 1 hour, in minutes', '5/6 van 1 uur, in minute', 2, '50 min', '60 ÷ 6 = 10; 5 × 10 = 50']]],
    ['A farmer plants 3/8 of 240 hectares with maize and 1/3 with beans. How many hectares are left?', '\'n Boer plant mielies op 3/8 van 240 hektaar en bone op 1/3 daarvan. Hoeveel hektaar bly oor?', [['', '', 4, '70', '240 ÷ 8 = 30; 3 × 30 = 90; 240 ÷ 3 = 80; 240 − 90 − 80 = 70']]]
  ]
}));

writeChapter(4, { en: 'Common Fractions', af: 'Gewone Breuke' }, T, process.argv[2]);
