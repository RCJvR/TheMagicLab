// Memory Mirror flashcards for Grade 6 Mathematics (one deck per Math Magician chapter, EN + AF).
// Run: node scripts/math-gr6/flashcards.js   (writes assets/memory-mirror/math-magician-gr6.json and its manifest entry)
// Card: [question EN, answer EN, question AF, answer AF]. Plain text only (Memory Mirror uses textContent).
// Many chapters run over several terms in CAPS; `term` is the term where most of the chapter is taught.
// Every "sum = number" on a card is recalculated below; a wrong one stops the build.
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'memory-mirror');

const D = [];
// "427 315" keeps its no-break space, so numbers do not wrap
const nb = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ');
let sums = 0;
// Finds every chain like "3 × 4 = 12" or "8/12 = 2/3" (mixed numbers and % too) and checks that all its sides are equal
const val = e => Function('return ' + e.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.')
  .replace(/(\d+) (\d+)\/(\d+)/g, '($1+$2/$3)').replace(/(\d+)\/(\d+)/g, '($1/$2)').replace(/%/g, '/100').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))();
const check = (s, at) => {
  // 3 447 ÷ 17 = 202 remainder 13 is checked as 202 × 17 + 13
  s = s.replace(/([\d ]+) ÷ (\d+) (?:=|is) (\d+) (?:remainder|res) (\d+)/g, (m, a, b, q, r) => '; ' + q + ' × ' + b + ' + ' + r + ' = ' + a.trim() + ';');
  for (const run of s.replace(/R(?=\d)/g, '').split(/[^\d ,+−×÷()\/=%]|, |,$/)) {
    const sides = run.split('=').map(x => (x.split('(').length === x.split(')').length ? x : x.replace(/[()]/g, '')).trim());
    if (sides.length < 2 || sides.some(x => !/\d/.test(x) || /^[+−×÷]|[+−×÷]$/.test(x))) continue;
    let v; try { v = sides.map(val); } catch (e) { console.log('not checked:', at, run); continue; }
    sums++;
    if (v.some(x => Math.abs(x - v[0]) > 1e-9)) throw new Error(at + ': ' + run);
  }
};
const deck = (n, en, af, term, cards) => {
  cards.forEach((c, i) => {
    const at = 'ch' + n + ' card ' + (i + 1);
    if (c.length !== 4 || c.some(x => !x)) throw new Error(at);
    c.forEach(x => check(x, at));
    // both languages must show the same numbers
    for (const [a, b] of [[0, 2], [1, 3]]) { const f = s => (s.match(/\d+/g) || []).join(' '); if (f(c[a]) !== f(c[b])) console.log('numbers differ, check:', at, '|', c[a], '|', c[b]); }
  });
  D.push({ lesson: 'ch' + n, title: { en, af }, term, papers: [], cards: cards.map((c, i) => ({ id: 'g6c' + n + '-' + String(i + 1).padStart(2, '0'), q: nb(c[0]), a: nb(c[1]), qAf: nb(c[2]), aAf: nb(c[3]) })) });
};

deck(1, 'Whole Numbers', 'Heelgetalle', 1, [
  ['How do you read a big number like 345 627 108?', 'In groups of three digits: 345 million, 627 thousand and 108.', 'Hoe lees jy ’n groot getal soos 345 627 108?', 'In groepe van drie syfers: 345 miljoen, 627 duisend en 108.'],
  ['What is the value of the 6 in 264 815 307?', '60 000 000 (6 ten millions)', 'Wat is die waarde van die 6 in 264 815 307?', '60 000 000 (6 tienmiljoene)'],
  ['How many thousands make one million?', 'A thousand thousands: 1 000 × 1 000 = 1 000 000.', 'Hoeveel duisende maak een miljoen?', '’n Duisend duisende: 1 000 × 1 000 = 1 000 000.'],
  ['Write in digits: forty million, six thousand and fifty.', '40 006 050', 'Skryf in syfers: veertig miljoen, ses duisend en vyftig.', '40 006 050'],
  ['What do you look at first when you compare two whole numbers?', 'The number of digits. More digits means a bigger number.', 'Waarna kyk jy eerste as jy twee heelgetalle vergelyk?', 'Die aantal syfers. Meer syfers beteken ’n groter getal.'],
  ['Use < or >: 7 385 210 … 7 358 999', '7 385 210 > 7 358 999 (8 ten thousands is more than 5 ten thousands)', 'Gebruik < of >: 7 385 210 … 7 358 999', '7 385 210 > 7 358 999 (8 tienduisende is meer as 5 tienduisende)'],
  ['Round 48 276 off to the nearest 1 000.', '48 000 (the next digit is 2, so round down)', 'Rond 48 276 af tot die naaste 1 000.', '48 000 (die volgende syfer is 2, so rond af na onder)'],
  ['Round 3 463 off to the nearest 5.', '3 465 (it is closer to 3 465 than to 3 460)', 'Rond 3 463 af tot die naaste 5.', '3 465 (dit is nader aan 3 465 as aan 3 460)'],
  ['What is a prime number?', 'A number with exactly two factors: 1 and itself.', 'Wat is ’n priemgetal?', '’n Getal met presies twee faktore: 1 en homself.'],
  ['Name all the prime numbers smaller than 20.', '2, 3, 5, 7, 11, 13, 17 and 19', 'Noem al die priemgetalle kleiner as 20.', '2, 3, 5, 7, 11, 13, 17 en 19'],
  ['Is 1 a prime number?', 'No. It has only one factor.', 'Is 1 ’n priemgetal?', 'Nee. Dit het net een faktor.'],
  ['What is the difference between a factor and a multiple of 12?', 'A factor divides into 12 exactly, like 4. A multiple is in the 12 times table, like 36.', 'Wat is die verskil tussen ’n faktor en ’n veelvoud van 12?', '’n Faktor deel presies in 12 in, soos 4. ’n Veelvoud is in die 12-maaltafel, soos 36.']
]);
deck(2, 'Number Sentences', 'Getallesinne', 1, [
  ['What does the = sign mean?', 'The left side and the right side have the same value.', 'Wat beteken die =-teken?', 'Die linkerkant en die regterkant het dieselfde waarde.'],
  ['What do you always do first in a number sentence?', 'What is inside the brackets.', 'Wat doen jy altyd eerste in ’n getallesin?', 'Dit wat binne die hakies is.'],
  ['There are no brackets. What comes first: × and ÷, or + and −?', '× and ÷ first, from left to right. Then + and −, from left to right.', 'Daar is geen hakies nie. Wat kom eerste: × en ÷, of + en −?', 'Eers × en ÷, van links na regs. Dan + en −, van links na regs.'],
  ['2 + 3 × 4 = ?', '14 (first 3 × 4 = 12, then add 2)', '2 + 3 × 4 = ?', '14 (eers 3 × 4 = 12, tel dan 2 by)'],
  ['(2 + 3) × 4 = ?', '20 (first the brackets: 2 + 3 = 5)', '(2 + 3) × 4 = ?', '20 (eers die hakies: 2 + 3 = 5)'],
  ['With which operations may you swap the numbers?', 'Only with + and ×. 8 − 5 is not the same as 5 − 8.', 'By watter bewerkings mag jy die getalle omruil?', 'Net by + en ×. 8 − 5 is nie dieselfde as 5 − 8 nie.'],
  ['Work out 18 × 4 × 5 the easy way.', 'Regroup: 4 × 5 = 20, then 18 × 20 = 360.', 'Bereken 18 × 4 × 5 op die maklike manier.', 'Hergroepeer: 4 × 5 = 20, dan 18 × 20 = 360.'],
  ['Break up 6 × 43 to work it out.', '6 × 40 + 6 × 3 = 240 + 18 = 258', 'Breek 6 × 43 op om dit uit te werk.', '6 × 40 + 6 × 3 = 240 + 18 = 258'],
  ['What happens when you multiply a number by 0? And by 1?', '× 0: the answer is 0. × 1: the number stays the same.', 'Wat gebeur as jy ’n getal met 0 vermenigvuldig? En met 1?', '× 0: die antwoord is 0. × 1: die getal bly dieselfde.'],
  ['What is the inverse of +? And of ×?', 'The inverse of + is −. The inverse of × is ÷.', 'Wat is die omgekeerde van +? En van ×?', 'Die omgekeerde van + is −. Die omgekeerde van × is ÷.'],
  ['□ × 3 + 5 = 26. How do you find □?', 'Undo the last step first: 26 − 5 = 21, then 21 ÷ 3 = 7.', '□ × 3 + 5 = 26. Hoe vind jy □?', 'Maak die laaste stap eerste ongedaan: 26 − 5 = 21, dan 21 ÷ 3 = 7.']
]);
deck(3, 'Addition and Subtraction', 'Optel en Aftrek', 1, [
  ['How do you write numbers under each other for column addition?', 'With the units in line. Then add from right to left.', 'Hoe skryf jy getalle onder mekaar vir kolomoptelling?', 'Met die ene in lyn. Tel dan van regs na links op.'],
  ['A column adds up to 15. What do you do?', 'Write the 5 and carry the 1 to the next column on the left.', '’n Kolom se som is 15. Wat doen jy?', 'Skryf die 5 en dra die 1 oor na die volgende kolom links.'],
  ['You subtract and the top digit is too small. What do you do?', 'Exchange 1 from the column on its left for 10.', 'Jy trek af en die boonste syfer is te klein. Wat doen jy?', 'Ruil 1 van die kolom links daarvan om vir 10.'],
  ['Why do you estimate first?', 'To see if your answer makes sense. It must be close to the estimate.', 'Hoekom skat jy eers?', 'Om te sien of jou antwoord sin maak. Dit moet naby die skatting wees.'],
  ['Estimate 347 586 + 285 279 to the nearest 10 000.', '350 000 + 290 000 = 640 000', 'Skat 347 586 + 285 279 tot die naaste 10 000.', '350 000 + 290 000 = 640 000'],
  ['Calculate 46 350 + 9 998 in your head.', '46 350 + 10 000 = 56 350, then 56 350 − 2 = 56 348.', 'Bereken 46 350 + 9 998 in jou kop.', '46 350 + 10 000 = 56 350, dan 56 350 − 2 = 56 348.'],
  ['Calculate 72 400 − 3 999 in your head.', '72 400 − 4 000 = 68 400, then 68 400 + 1 = 68 401.', 'Bereken 72 400 − 3 999 in jou kop.', '72 400 − 4 000 = 68 400, dan 68 400 + 1 = 68 401.'],
  ['How do you check a subtraction?', 'With the inverse: add your answer to the number you subtracted.', 'Hoe kontroleer jy ’n aftreksom?', 'Met die omgekeerde: tel jou antwoord by die getal wat jy afgetrek het.'],
  ['500 000 − 1 = ?', '499 999', '500 000 − 1 = ?', '499 999'],
  ['In a bar drawing you know the total and one part. How do you find the other part?', 'Subtract: total − part.', 'In ’n balktekening weet jy die totaal en een deel. Hoe vind jy die ander deel?', 'Trek af: totaal − deel.']
]);
deck(4, 'Common Fractions', 'Gewone Breuke', 1, [
  ['What does the denominator of a fraction tell you?', 'Into how many equal parts the whole is divided.', 'Wat sê die noemer van ’n breuk vir jou?', 'In hoeveel gelyke dele die geheel verdeel is.'],
  ['What does the numerator of a fraction tell you?', 'How many of the equal parts we take.', 'Wat sê die teller van ’n breuk vir jou?', 'Hoeveel van die gelyke dele ons neem.'],
  ['What are equivalent fractions?', 'Fractions with different numbers but the same value, like 2/3 and 8/12.', 'Wat is ekwivalente breuke?', 'Breuke met verskillende getalle maar dieselfde waarde, soos 2/3 en 8/12.'],
  ['How do you make an equivalent fraction?', 'Multiply or divide the numerator and the denominator by the same number.', 'Hoe maak jy ’n ekwivalente breuk?', 'Vermenigvuldig of deel die teller en die noemer met dieselfde getal.'],
  ['Simplify 8/12.', '2/3 (divide both numbers by 4)', 'Vereenvoudig 8/12.', '2/3 (deel albei getalle deur 4)'],
  ['Which is bigger: 3/8 or 3/5? Why?', '3/5. The numerators are the same, and fifths are bigger parts than eighths.', 'Watter een is groter: 3/8 of 3/5? Hoekom?', '3/5. Die tellers is dieselfde, en vyfdes is groter dele as agtstes.'],
  ['Which is bigger: 3/4 or 5/8?', '3/4, because 3/4 = 6/8 and 6/8 is more than 5/8.', 'Watter een is groter: 3/4 of 5/8?', '3/4, want 3/4 = 6/8 en 6/8 is meer as 5/8.'],
  ['How many hundredths are the same as one tenth?', '10 hundredths: 1/10 = 10/100.', 'Hoeveel honderdstes is dieselfde as een tiende?', '10 honderdstes: 1/10 = 10/100.'],
  ['What is 3/4 of 20?', '20 ÷ 4 = 5, then 3 × 5 = 15.', 'Wat is 3/4 van 20?', '20 ÷ 4 = 5, dan 3 × 5 = 15.'],
  ['How do you find a fraction of a number?', 'Divide by the denominator, then multiply by the numerator.', 'Hoe vind jy ’n breuk van ’n getal?', 'Deel deur die noemer en vermenigvuldig dan met die teller.']
]);
deck(5, 'Adding and Subtracting Fractions', 'Breuke Optel en Aftrek', 1, [
  ['What must be the same before you can add or subtract fractions?', 'The denominators, so that all the parts are the same size.', 'Wat moet dieselfde wees voordat jy breuke kan optel of aftrek?', 'Die noemers, sodat al die dele ewe groot is.'],
  ['Why does the denominator stay the same when you add fractions?', 'It only tells how big the parts are. You add only the numerators.', 'Hoekom bly die noemer dieselfde as jy breuke optel?', 'Dit sê net hoe groot die dele is. Jy tel net die tellers op.'],
  ['1/2 + 1/8 = ?', '4/8 + 1/8 = 5/8', '1/2 + 1/8 = ?', '4/8 + 1/8 = 5/8'],
  ['2/3 + 1/6 = ?', '4/6 + 1/6 = 5/6', '2/3 + 1/6 = ?', '4/6 + 1/6 = 5/6'],
  ['7/10 − 2/5 = ?', '7/10 − 4/10 = 3/10', '7/10 − 2/5 = ?', '7/10 − 4/10 = 3/10'],
  ['What is a mixed number?', 'A whole number and a fraction together, like 2 3/4.', 'Wat is ’n gemengde getal?', '’n Heelgetal en ’n breuk saam, soos 2 3/4.'],
  ['Write 7/4 as a mixed number.', '1 3/4 (4/4 makes one whole and 3/4 is left)', 'Skryf 7/4 as ’n gemengde getal.', '1 3/4 (4/4 maak een hele en 3/4 bly oor)'],
  ['What are the steps to add mixed numbers?', '1. Same denominator. 2. Add the whole numbers and add the fractions. 3. Make a new whole if you can.', 'Wat is die stappe om gemengde getalle op te tel?', '1. Dieselfde noemer. 2. Tel die heelgetalle op en tel die breuke op. 3. Maak ’n nuwe hele as jy kan.'],
  ['1 3/4 + 1 1/2 = ?', '1 3/4 + 1 2/4 = 2 5/4 = 3 1/4', '1 3/4 + 1 1/2 = ?', '1 3/4 + 1 2/4 = 2 5/4 = 3 1/4'],
  ['3 1/4 − 1 3/4: the 1/4 is too small. What do you do?', 'Break up 1 whole: 3 1/4 = 2 5/4. Then 2 5/4 − 1 3/4 = 1 2/4 = 1 1/2.', '3 1/4 − 1 3/4: die 1/4 is te klein. Wat doen jy?', 'Breek 1 hele op: 3 1/4 = 2 5/4. Dan is 2 5/4 − 1 3/4 = 1 2/4 = 1 1/2.']
]);
deck(6, 'Time', 'Tyd', 1, [
  ['What do a.m. and p.m. mean?', 'a.m.: from midnight to noon. p.m.: from noon to midnight.', 'Wat beteken vm. en nm.?', 'vm.: van middernag tot middag. nm.: van middag tot middernag.'],
  ['How do you change 5:25 p.m. to 24-hour time?', 'Add 12 to the hours: 17:25.', 'Hoe verander jy 5:25 nm. na 24-uurtyd?', 'Tel 12 by die ure: 17:25.'],
  ['What are midnight and noon in 24-hour time?', 'Midnight is 00:00 and noon is 12:00.', 'Wat is middernag en twaalfuur in die middag in 24-uurtyd?', 'Middernag is 00:00 en twaalfuur in die middag is 12:00.'],
  ['A stopwatch shows 03:25. How many seconds is that?', '3 × 60 + 25 = 205 seconds', '’n Stophorlosie wys 03:25. Hoeveel sekondes is dit?', '3 × 60 + 25 = 205 sekondes'],
  ['How many days are in a year, and in a leap year?', '365 days, and 366 in a leap year.', 'Hoeveel dae is daar in ’n jaar, en in ’n skrikkeljaar?', '365 dae, en 366 in ’n skrikkeljaar.'],
  ['How long is a decade? And a century?', 'A decade is 10 years. A century is 100 years.', 'Hoe lank is ’n dekade? En ’n eeu?', '’n Dekade is 10 jaar. ’n Eeu is 100 jaar.'],
  ['Which years are in the 20th century?', '1901 to 2000', 'Watter jare is in die 20ste eeu?', '1901 tot 2000'],
  ['A film starts at 14:45 and ends at 17:10. How long is it?', '15 minutes to 15:00, 2 hours to 17:00 and 10 minutes: 2 h 25 min.', '’n Fliek begin om 14:45 en eindig om 17:10. Hoe lank is dit?', '15 minute tot 15:00, 2 uur tot 17:00 en 10 minute: 2 h 25 min.'],
  ['Why are there time zones?', 'The Earth turns once in 24 hours, so the sun does not rise at the same time everywhere.', 'Hoekom is daar tydsones?', 'Die Aarde draai een keer in 24 uur, so die son kom nie oral op dieselfde tyd op nie.'],
  ['Is a place to the east of South Africa ahead of us or behind us?', 'Ahead: add hours. A place to the west is behind: subtract hours.', 'Is ’n plek oos van Suid-Afrika voor ons of agter ons?', 'Voor: tel ure by. ’n Plek wes van ons is agter: trek ure af.'],
  ['London is 2 hours behind South Africa. It is 13:00 here. What time is it in London?', '11:00', 'Londen is 2 uur agter Suid-Afrika. Dit is 13:00 hier. Hoe laat is dit in Londen?', '11:00'],
  ['How does a sundial show the time?', 'A shadow moves as the sun moves across the sky.', 'Hoe wys ’n sonwyser die tyd?', '’n Skaduwee skuif soos die son deur die lug beweeg.']
]);
deck(7, '2-D Shapes and Angles', '2D-vorms en Hoeke', 1, [
  ['How many sides do a pentagon, a hexagon, a heptagon and an octagon have?', '5, 6, 7 and 8', 'Hoeveel sye het ’n vyfhoek, ’n seshoek, ’n sewehoek en ’n agthoek?', '5, 6, 7 en 8'],
  ['What is a quadrilateral?', 'A closed shape with 4 straight sides.', 'Wat is ’n vierhoek?', '’n Geslote vorm met 4 reguit sye.'],
  ['What makes a parallelogram different from a rectangle?', 'Its angles do not have to be right angles. The opposite sides are equal in both.', 'Wat maak ’n parallelogram anders as ’n reghoek?', 'Sy hoeke hoef nie regte hoeke te wees nie. Die teenoorstaande sye is by albei gelyk.'],
  ['What do you know about a square?', 'All 4 sides are equal and all 4 angles are right angles.', 'Wat weet jy van ’n vierkant?', 'Al 4 sye is gelyk en al 4 hoeke is regte hoeke.'],
  ['What is an acute angle?', 'An angle smaller than a right angle.', 'Wat is ’n skerphoek?', '’n Hoek kleiner as ’n regte hoek.'],
  ['What is an obtuse angle?', 'Bigger than a right angle but smaller than a straight angle.', 'Wat is ’n stomphoek?', 'Groter as ’n regte hoek maar kleiner as ’n gestrekte hoek.'],
  ['What is a reflex angle?', 'Bigger than a straight angle but smaller than a full turn.', 'Wat is ’n inspringende hoek?', 'Groter as ’n gestrekte hoek maar kleiner as ’n volle draai.'],
  ['A quarter turn, a half turn and a full turn: what are these angles called?', 'Right angle, straight angle and revolution.', '’n Kwartdraai, ’n halwe draai en ’n volle draai: wat noem ons hierdie hoeke?', 'Regte hoek, gestrekte hoek en omwenteling.'],
  ['A shape has 7 sides. How many angles does it have inside?', '7. A shape has as many angles as sides.', '’n Vorm het 7 sye. Hoeveel hoeke het dit aan die binnekant?', '7. ’n Vorm het ewe veel hoeke as sye.'],
  ['What is true of every point on a circle?', 'It is the same distance from the centre.', 'Wat is waar van elke punt op ’n sirkel?', 'Dit is ewe ver van die middelpunt af.'],
  ['You open your compasses 4 cm. How wide is the circle through the centre?', '2 × 4 = 8 cm', 'Jy maak jou passer 4 cm oop. Hoe breed is die sirkel deur die middelpunt?', '2 × 4 = 8 cm']
]);
deck(8, 'Data Handling', 'Datahantering', 1, [
  ['What is a questionnaire?', 'A list of questions that you use to collect data.', 'Wat is ’n vraelys?', '’n Lys vrae wat jy gebruik om data te versamel.'],
  ['How do you show 7 with tally marks?', 'One group of five (the fifth mark goes across) and 2 more marks.', 'Hoe wys jy 7 met telmerke?', 'Een groep van vyf (die vyfde merk gaan oordwars) en nog 2 merke.'],
  ['Why do we sort data into intervals?', 'When there are many different numbers, groups of the same size are easier to read.', 'Hoekom sorteer ons data in intervalle?', 'As daar baie verskillende getalle is, is groepe wat ewe groot is makliker om te lees.'],
  ['The intervals are 10–19 and 20–29. Where does 20 go?', 'In 20–29.', 'Die intervalle is 10–19 en 20–29. Waar pas 20 in?', 'In 20–29.'],
  ['What is the mode?', 'The value that comes up the most often.', 'Wat is die modus?', 'Die waarde wat die meeste voorkom.'],
  ['What is the median?', 'The middle value when all the values are in order.', 'Wat is die mediaan?', 'Die waarde in die middel as al die waardes in volgorde is.'],
  ['Find the median of 9, 4, 7, 2, 6.', 'In order: 2, 4, 6, 7, 9. The median is 6.', 'Vind die mediaan van 9, 4, 7, 2, 6.', 'In volgorde: 2, 4, 6, 7, 9. Die mediaan is 6.'],
  ['Why do we use a double bar graph?', 'To compare two groups on the same graph.', 'Hoekom gebruik ons ’n dubbelstaafgrafiek?', 'Om twee groepe op dieselfde grafiek te vergelyk.'],
  ['What does the key of a double bar graph tell you?', 'Which colour belongs to which group.', 'Wat sê die sleutel van ’n dubbelstaafgrafiek vir jou?', 'Watter kleur by watter groep hoort.'],
  ['In a pictograph one circle stands for 20 trees. What does a quarter of a circle show?', '20 ÷ 4 = 5 trees', 'In ’n piktogram staan een sirkel vir 20 bome. Wat wys ’n kwart van ’n sirkel?', '20 ÷ 4 = 5 bome'],
  ['What does the whole circle of a pie chart stand for?', 'The whole group.', 'Waarvoor staan die hele sirkel van ’n sirkelgrafiek?', 'Die hele groep.'],
  ['1/8 of 40 learners come by bus. How many is that?', '40 ÷ 8 = 5 learners', '1/8 van 40 leerders kom met die bus. Hoeveel is dit?', '40 ÷ 8 = 5 leerders']
]);
deck(9, 'Patterns', 'Patrone', 1, [
  ['What is a constant difference in a number sequence?', 'You add or subtract the same number each time.', 'Wat is ’n konstante verskil in ’n getalry?', 'Jy tel elke keer dieselfde getal by of trek dit af.'],
  ['What is a constant ratio in a number sequence?', 'You multiply or divide by the same number each time.', 'Wat is ’n konstante verhouding in ’n getalry?', 'Jy vermenigvuldig of deel elke keer met dieselfde getal.'],
  ['What comes next: 5; 15; 45; …?', '135 (× 3 each time)', 'Wat kom volgende: 5; 15; 45; …?', '135 (elke keer × 3)'],
  ['What comes next: 4; 6; 9; 13; …?', '18 (+ 2, + 3, + 4, then + 5)', 'Wat kom volgende: 4; 6; 9; 13; …?', '18 (+ 2, + 3, + 4, dan + 5)'],
  ['In a flow diagram, what are the input and the output?', 'The input goes in. The output comes out after the rule.', 'Wat is die invoer en die uitvoer in ’n vloeidiagram?', 'Die invoer gaan in. Die uitvoer kom uit ná die reël.'],
  ['The rule is × 12, then + 20. The input is 5. What is the output?', '5 × 12 = 60, then 60 + 20 = 80.', 'Die reël is × 12, dan + 20. Die invoer is 5. Wat is die uitvoer?', '5 × 12 = 60, dan 60 + 20 = 80.'],
  ['You know the output. How do you find the input?', 'Work backwards with the inverse operations.', 'Jy weet wat die uitvoer is. Hoe vind jy die invoer?', 'Werk agteruit met die omgekeerde bewerkings.'],
  ['Inputs 1, 2, 3 give outputs 7, 11, 15. What is the rule?', '× 4, then + 3 (the output goes up by 4 each time, and 1 × 4 + 3 = 7)', 'Invoere 1, 2, 3 gee uitvoere 7, 11, 15. Wat is die reël?', '× 4, dan + 3 (die uitvoer gaan elke keer met 4 op, en 1 × 4 + 3 = 7)'],
  ['A row of matchstick squares needs 4, 7, 10 sticks. How many sticks for 10 squares?', '10 × 3 + 1 = 31 sticks', '’n Ry vierkante van vuurhoutjies gebruik 4, 7, 10 houtjies. Hoeveel houtjies vir 10 vierkante?', '10 × 3 + 1 = 31 houtjies'],
  ['How do you test a rule that you found?', 'Try it on another input in the table. The output must be right too.', 'Hoe toets jy ’n reël wat jy gevind het?', 'Probeer dit met ’n ander invoer in die tabel. Die uitvoer moet ook reg wees.']
]);
deck(10, 'Multiplication, Ratio and Rate', 'Vermenigvuldiging, Verhouding en Koers', 2, [
  ['In long multiplication by 122, which three part products do you add?', 'The products with 2, with 20 and with 100.', 'By lang vermenigvuldiging met 122, watter drie deelprodukte tel jy op?', 'Die produkte met 2, met 20 en met 100.'],
  ['Why does the row for the tens end in 0?', 'Because you multiply by tens, like 20, and not by 2.', 'Hoekom eindig die ry vir die tiene op 0?', 'Want jy vermenigvuldig met tiene, soos 20, en nie met 2 nie.'],
  ['312 × 23 = ?', '936 + 6 240 = 7 176', '312 × 23 = ?', '936 + 6 240 = 7 176'],
  ['Work out 16 × 25 by doubling and halving.', '16 × 25 = 8 × 50 = 4 × 100 = 400', 'Bereken 16 × 25 deur te verdubbel en te halveer.', '16 × 25 = 8 × 50 = 4 × 100 = 400'],
  ['Work out 35 × 99 the easy way.', '35 × 100 = 3 500, then 3 500 − 35 = 3 465.', 'Bereken 35 × 99 op die maklike manier.', '35 × 100 = 3 500, dan 3 500 − 35 = 3 465.'],
  ['What is a ratio?', 'It compares two amounts of the same kind: for every 2 there are 3.', 'Wat is ’n verhouding?', 'Dit vergelyk twee hoeveelhede van dieselfde soort: vir elke 2 is daar 3.'],
  ['Simplify the ratio 6 : 9.', '2 : 3 (divide both numbers by 3)', 'Vereenvoudig die verhouding 6 : 9.', '2 : 3 (deel albei getalle deur 3)'],
  ['Is 2 : 3 the same as 3 : 2?', 'No. The order is important.', 'Is 2 : 3 dieselfde as 3 : 2?', 'Nee. Die volgorde is belangrik.'],
  ['Share R50 in the ratio 2 : 3.', '2 + 3 = 5 parts and 50 ÷ 5 = 10. The shares are R20 and R30.', 'Verdeel R50 in die verhouding 2 : 3.', '2 + 3 = 5 dele en 50 ÷ 5 = 10. Die dele is R20 en R30.'],
  ['What is a rate?', 'It compares two amounts of different kinds, like rand for each kilogram.', 'Wat is ’n koers?', 'Dit vergelyk twee hoeveelhede van verskillende soorte, soos rand vir elke kilogram.'],
  ['5 kg of rice costs R90. What do 3 kg cost?', 'Find 1 kg first: 90 ÷ 5 = 18. Then 3 × 18 = R54.', '5 kg rys kos R90. Wat kos 3 kg?', 'Vind eers 1 kg: 90 ÷ 5 = 18. Dan 3 × 18 = R54.']
]);
deck(11, 'Long Division', 'Langdeling', 2, [
  ['In 3 447 ÷ 17 = 202 remainder 13, what is each number called?', '3 447 is the dividend, 17 the divisor, 202 the quotient and 13 the remainder.', 'In 3 447 ÷ 17 = 202 res 13, wat word elke getal genoem?', '3 447 is die deeltal, 17 die deler, 202 die kwosiënt en 13 die res.'],
  ['How do you check a division?', 'quotient × divisor + remainder = dividend', 'Hoe kontroleer jy ’n deling?', 'kwosiënt × deler + res = deeltal'],
  ['What is a clue board?', 'A list of easy multiples of the divisor, such as × 2, × 5, × 10 and × 20.', 'Wat is ’n leidraadbord?', '’n Lys maklike veelvoude van die deler, soos × 2, × 5, × 10 en × 20.'],
  ['You know 10 × 132 = 1 320. How do you find 5 × 132 quickly?', 'Take half: 660.', 'Jy weet 10 × 132 = 1 320. Hoe vind jy 5 × 132 vinnig?', 'Neem die helfte: 660.'],
  ['2 976 ÷ 24 = ?', '124 (100 groups + 20 groups + 4 groups)', '2 976 ÷ 24 = ?', '124 (100 groepe + 20 groepe + 4 groepe)'],
  ['Your remainder is bigger than the divisor. What does that mean?', 'You can take away at least one more group.', 'Jou res is groter as die deler. Wat beteken dit?', 'Jy kan nog minstens een groep wegneem.'],
  ['A taxi takes 15 people. How many taxis do 100 people need?', '7 taxis: 100 ÷ 15 is 6 remainder 10, and those 10 people also need a seat.', '’n Taxi neem 15 mense. Hoeveel taxi’s het 100 mense nodig?', '7 taxi’s: 100 ÷ 15 is 6 res 10, en daardie 10 mense het ook ’n sitplek nodig.'],
  ['When do you leave the remainder out?', 'When you want only full groups, like full boxes.', 'Wanneer laat jy die res uit?', 'As jy net vol groepe wil hê, soos vol bokse.'],
  ['Estimate 4 182 ÷ 21.', 'About 200, because 4 200 ÷ 21 = 200.', 'Skat 4 182 ÷ 21.', 'Omtrent 200, want 4 200 ÷ 21 = 200.']
]);
deck(12, 'Decimal Fractions', 'Desimale Breuke', 2, [
  ['What do the first and the second place after the comma show?', 'The first shows tenths, the second shows hundredths.', 'Wat wys die eerste en die tweede plek ná die komma?', 'Die eerste wys tiendes, die tweede wys honderdstes.'],
  ['What is the value of the 7 in 3,47?', '7 hundredths, or 0,07', 'Wat is die waarde van die 7 in 3,47?', '7 honderdstes, of 0,07'],
  ['Write 37/100 and 7/100 as decimals.', '0,37 and 0,07', 'Skryf 37/100 en 7/100 as desimale.', '0,37 en 0,07'],
  ['Are 0,3 and 0,30 equal?', 'Yes: 3 tenths is the same as 30 hundredths.', 'Is 0,3 en 0,30 gelyk?', 'Ja: 3 tiendes is dieselfde as 30 honderdstes.'],
  ['Which is bigger: 3,5 or 3,38?', '3,5, because 3,50 is more than 3,38.', 'Watter een is groter: 3,5 of 3,38?', '3,5, want 3,50 is meer as 3,38.'],
  ['Count on in hundredths from 0,09. What comes next?', '0,10 (that is 0,1)', 'Tel aan in honderdstes van 0,09 af. Wat kom volgende?', '0,10 (dit is 0,1)'],
  ['What must you do with the commas when you add or subtract decimals?', 'Write them under each other.', 'Wat moet jy met die kommas doen as jy desimale optel of aftrek?', 'Skryf hulle onder mekaar.'],
  ['8,6 − 3,25 = ?', '8,60 − 3,25 = 5,35', '8,6 − 3,25 = ?', '8,60 − 3,25 = 5,35'],
  ['What happens to the digits when you multiply by 10? And by 100?', 'They move 1 place to the left. With 100 they move 2 places to the left.', 'Wat gebeur met die syfers as jy met 10 vermenigvuldig? En met 100?', 'Hulle skuif 1 plek na links. Met 100 skuif hulle 2 plekke na links.'],
  ['3,47 × 100 = ?', '347', '3,47 × 100 = ?', '347'],
  ['52 ÷ 100 = ?', '0,52 (the digits move 2 places to the right)', '52 ÷ 100 = ?', '0,52 (die syfers skuif 2 plekke na regs)']
]);
deck(13, '3-D Objects and Views', '3D-voorwerpe en Aansigte', 2, [
  ['What do you know about a prism?', 'It has two equal bases. The other faces are rectangles.', 'Wat weet jy van ’n prisma?', 'Dit het twee gelyke basisse. Die ander vlakke is reghoeke.'],
  ['What do you know about a pyramid?', 'It has one base. The other faces are triangles that meet in one point.', 'Wat weet jy van ’n piramide?', 'Dit het een basis. Die ander vlakke is driehoeke wat in een punt bymekaarkom.'],
  ['How does a prism or a pyramid get its name?', 'From the shape of its base, like a hexagonal prism.', 'Hoe kry ’n prisma of ’n piramide sy naam?', 'Van die vorm van sy basis, soos ’n seshoekige prisma.'],
  ['What is a tetrahedron?', 'A pyramid with a triangle as base: all 4 faces are triangles.', 'Wat is ’n tetraëder?', '’n Piramide met ’n driehoek as basis: al 4 vlakke is driehoeke.'],
  ['What are a face, an edge and a vertex?', 'Face: a flat surface. Edge: where two faces meet. Vertex: a corner where edges meet.', 'Wat is ’n vlak, ’n rand en ’n hoekpunt?', 'Vlak: ’n plat oppervlak. Rand: waar twee vlakke bymekaarkom. Hoekpunt: ’n hoek waar rande bymekaarkom.'],
  ['How many faces, edges and vertices does a rectangular prism have?', '6 faces, 12 edges and 8 vertices', 'Hoeveel vlakke, rande en hoekpunte het ’n reghoekige prisma?', '6 vlakke, 12 rande en 8 hoekpunte'],
  ['How many faces, edges and vertices does a square pyramid have?', '5 faces, 8 edges and 5 vertices', 'Hoeveel vlakke, rande en hoekpunte het ’n vierkantige piramide?', '5 vlakke, 8 rande en 5 hoekpunte'],
  ['Which object has only a curved surface?', 'A sphere.', 'Watter voorwerp het net ’n geboë oppervlak?', '’n Sfeer.'],
  ['What does a net of 2 hexagons and 6 rectangles fold into?', 'A hexagonal prism.', 'Waarin vou ’n net van 2 seshoeke en 6 reghoeke?', '’n Seshoekige prisma.'],
  ['A net has 1 square and 4 triangles. Which object is it?', 'A square pyramid.', '’n Net het 1 vierkant en 4 driehoeke. Watter voorwerp is dit?', '’n Vierkantige piramide.'],
  ['What can you NOT see in the top view of piles of cubes?', 'How high each pile is. You see only where the piles stand.', 'Wat kan jy NIE in die boaansig van stapels kubusse sien nie?', 'Hoe hoog elke stapel is. Jy sien net waar die stapels staan.']
]);
deck(14, 'Symmetry, Transformations and Position', 'Simmetrie, Transformasies en Posisie', 2, [
  ['What is a line of symmetry?', 'A fold line: the two halves fit exactly on each other.', 'Wat is ’n simmetrielyn?', '’n Voulyn: die twee helftes pas presies op mekaar.'],
  ['How many lines of symmetry do a square, a rectangle and a kite have?', '4, 2 and 1', 'Hoeveel simmetrielyne het ’n vierkant, ’n reghoek en ’n vlieër?', '4, 2 en 1'],
  ['How many lines of symmetry does a regular hexagon have?', '6. A regular polygon has as many lines of symmetry as sides.', 'Hoeveel simmetrielyne het ’n reëlmatige seshoek?', '6. ’n Reëlmatige veelhoek het ewe veel simmetrielyne as sye.'],
  ['What is a translation?', 'The shape slides. It does not turn or flip.', 'Wat is ’n translasie?', 'Die vorm skuif. Dit draai nie en klap nie om nie.'],
  ['What is a reflection?', 'The shape is flipped over a line, like in a mirror.', 'Wat is ’n refleksie?', 'Die vorm word oor ’n lyn omgeklap, soos in ’n spieël.'],
  ['What is a rotation?', 'The shape turns around a point.', 'Wat is ’n rotasie?', 'Die vorm draai om ’n punt.'],
  ['What stays the same when you enlarge or reduce a shape?', 'The shape and its angles. Only the size changes.', 'Wat bly dieselfde as jy ’n vorm vergroot of verklein?', 'Die vorm en sy hoeke. Net die grootte verander.'],
  ['A rectangle is 3 cm by 5 cm. You make every side 2 times as long. What is the new size?', '6 cm by 10 cm', '’n Reghoek is 3 cm by 5 cm. Jy maak elke sy 2 keer so lank. Wat is die nuwe grootte?', '6 cm by 10 cm'],
  ['What does the grid reference C4 tell you on a map?', 'The block where column C and row 4 meet.', 'Wat sê die roosterverwysing C4 op ’n kaart vir jou?', 'Die blokkie waar kolom C en ry 4 ontmoet.'],
  ['You walk north and turn right. In which direction are you walking now?', 'East.', 'Jy stap noord en draai regs. In watter rigting stap jy nou?', 'Oos.']
]);
deck(15, 'Length, Mass, Capacity and Temperature', 'Lengte, Massa, Inhoudsmaat en Temperatuur', 3, [
  ['Complete: 1 km = … m, 1 m = … cm and 1 cm = … mm', '1 000 m, 100 cm and 10 mm', 'Voltooi: 1 km = … m, 1 m = … cm en 1 cm = … mm', '1 000 m, 100 cm en 10 mm'],
  ['A strip starts at 20 mm and ends at 63 mm on the ruler. How long is it?', '63 − 20 = 43 mm, or 4,3 cm', '’n Strook begin by 20 mm en eindig by 63 mm op die liniaal. Hoe lank is dit?', '63 − 20 = 43 mm, of 4,3 cm'],
  ['How many grams are in 2,25 kg?', '2 250 g, because 1 kg = 1 000 g.', 'Hoeveel gram is daar in 2,25 kg?', '2 250 g, want 1 kg = 1 000 g.'],
  ['How do you find the value of one small space on a scale or a jug?', 'Divide the difference between two numbers by the number of spaces.', 'Hoe vind jy die waarde van een klein spasie op ’n skaal of ’n beker?', 'Deel die verskil tussen twee getalle deur die aantal spasies.'],
  ['A scale has 5 small spaces from 2 kg to 3 kg. What is one space?', '1 000 ÷ 5 = 200 g', '’n Skaal het 5 klein spasies van 2 kg tot 3 kg. Wat is een spasie?', '1 000 ÷ 5 = 200 g'],
  ['What is a kilolitre (kℓ)?', '1 000 litres', 'Wat is ’n kiloliter (kℓ)?', '1 000 liter'],
  ['What is the difference between capacity and volume?', 'Capacity is how much a container can hold. Volume is how much is in it now.', 'Wat is die verskil tussen inhoudsmaat en volume?', 'Inhoudsmaat is hoeveel ’n houer kan hou. Volume is hoeveel nou daarin is.'],
  ['You change a big unit to a small unit. Do you multiply or divide?', 'Multiply, because you need more of the small units.', 'Jy verander ’n groot eenheid na ’n klein eenheid. Vermenigvuldig of deel jy?', 'Vermenigvuldig, want jy het meer van die klein eenhede nodig.'],
  ['How many millilitres are in 3/4 ℓ?', '750 ml (1 000 ÷ 4 = 250 and 3 × 250 = 750)', 'Hoeveel milliliter is daar in 3/4 ℓ?', '750 ml (1 000 ÷ 4 = 250 en 3 × 250 = 750)'],
  ['Change 950 g to kilograms.', '950 ÷ 1 000 = 0,95 kg', 'Verander 950 g na kilogram.', '950 ÷ 1 000 = 0,95 kg'],
  ['At what temperature does water freeze, and at what temperature does it boil at the sea?', 'It freezes at 0 °C and boils at 100 °C.', 'By watter temperatuur vries water, en by watter temperatuur kook dit by die see?', 'Dit vries by 0 °C en kook by 100 °C.'],
  ['A fever goes down from 39,2 °C to 37,5 °C. By how much?', '39,2 − 37,5 = 1,7 °C', '’n Koors daal van 39,2 °C tot 37,5 °C. Met hoeveel?', '39,2 − 37,5 = 1,7 °C']
]);
deck(16, 'Percentages', 'Persentasies', 3, [
  ['What does "per cent" (%) mean?', 'Out of 100. So 35% = 35/100 = 0,35.', 'Wat beteken "persent" (%)?', 'Uit 100. So 35% = 35/100 = 0,35.'],
  ['Give 1/2, 1/4 and 3/4 as percentages.', '50%, 25% and 75%', 'Gee 1/2, 1/4 en 3/4 as persentasies.', '50%, 25% en 75%'],
  ['Give 1/5 and 1/10 as percentages.', '20% and 10%', 'Gee 1/5 en 1/10 as persentasies.', '20% en 10%'],
  ['Write 0,7 as a percentage.', '70%, because 0,7 is 70 hundredths. It is not 7%.', 'Skryf 0,7 as ’n persentasie.', '70%, want 0,7 is 70 honderdstes. Dit is nie 7% nie.'],
  ['Thandi gets 18 out of 25. What percentage is that?', '18/25 = 72/100 = 72% (multiply both numbers by 4)', 'Thandi kry 18 uit 25. Watter persentasie is dit?', '18/25 = 72/100 = 72% (vermenigvuldig albei getalle met 4)'],
  ['Write 45% as a fraction in its simplest form.', '45/100 = 9/20', 'Skryf 45% as ’n breuk in sy eenvoudigste vorm.', '45/100 = 9/20'],
  ['A battery is at 38%. How much of it is empty?', '100 − 38 = 62, so 62%.', '’n Battery is op 38%. Hoeveel daarvan is leeg?', '100 − 38 = 62, so 62%.'],
  ['How do you find 10% of an amount quickly?', 'Divide by 10. For example, 10% of R450 is R45.', 'Hoe vind jy 10% van ’n bedrag vinnig?', 'Deel deur 10. Byvoorbeeld, 10% van R450 is R45.'],
  ['What is 35% of 240?', '30% is 3 × 24 = 72 and 5% is 12. Together: 72 + 12 = 84.', 'Wat is 35% van 240?', '30% is 3 × 24 = 72 en 5% is 12. Saam: 72 + 12 = 84.'],
  ['What must all the percentages in a pie chart add up to?', '100%', 'Wat moet al die persentasies in ’n sirkelgrafiek saam maak?', '100%'],
  ['A village has 800 people. The number goes up by 15%. How many people are there now?', '15% of 800 is 80 + 40 = 120, so 800 + 120 = 920 people.', '’n Dorpie het 800 mense. Die getal styg met 15%. Hoeveel mense is daar nou?', '15% van 800 is 80 + 40 = 120, so 800 + 120 = 920 mense.']
]);
deck(17, 'Financial Mathematics', 'Finansiële Wiskunde', 3, [
  ['Write 7 rand and 5 cents.', 'R7,05 (not R7,5)', 'Skryf 7 rand en 5 sent.', 'R7,05 (nie R7,5 nie)'],
  ['How do you work out your change?', 'Money you paid − total of the till slip.', 'Hoe bereken jy jou kleingeld?', 'Geld wat jy betaal het − totaal van die kasstrokie.'],
  ['Work out 4 × R16,99 the easy way.', '4 × 17 = 68, then take away 4c: R67,96.', 'Bereken 4 × R16,99 op die maklike manier.', '4 × 17 = 68, trek dan 4c af: R67,96.'],
  ['When do you make a profit? And a loss?', 'Profit: the income is more than the cost. Loss: the income is less than the cost.', 'Wanneer maak jy ’n wins? En ’n verlies?', 'Wins: die inkomste is meer as die koste. Verlies: die inkomste is minder as die koste.'],
  ['What does "break even" mean?', 'The income is equal to the cost: no profit and no loss.', 'Wat beteken "breek gelyk"?', 'Die inkomste is gelyk aan die koste: geen wins en geen verlies nie.'],
  ['What are income and expenses in a budget?', 'Income is money that comes in. Expenses are what you spend.', 'Wat is inkomste en uitgawes in ’n begroting?', 'Inkomste is geld wat inkom. Uitgawes is wat jy uitgee.'],
  ['What is interest?', 'Extra money for using someone’s money. The bank pays you when you save; you pay when you borrow.', 'Wat is rente?', 'Ekstra geld omdat iemand se geld gebruik word. Die bank betaal jou as jy spaar; jy betaal as jy leen.'],
  ['You save R600 for a year at 5% interest. How much interest do you get?', '10% is R60, so 5% is R30.', 'Jy spaar R600 vir ’n jaar teen 5% rente. Hoeveel rente kry jy?', '10% is R60, so 5% is R30.'],
  ['Shoes cost R400 with 25% discount. What do you pay?', 'The discount is 400 ÷ 4 = 100. You pay 400 − 100 = R300.', 'Skoene kos R400 met 25% afslag. Wat betaal jy?', 'Die afslag is 400 ÷ 4 = 100. Jy betaal 400 − 100 = R300.'],
  ['What is VAT?', 'A tax of 15% on most things you buy in South Africa.', 'Wat is BTW?', '’n Belasting van 15% op die meeste dinge wat jy in Suid-Afrika koop.'],
  ['The price is R200 without VAT (15%). What is it with VAT?', 'VAT is 20 + 10 = 30, so the price is R230.', 'Die prys is R200 sonder BTW (15%). Wat is dit met BTW?', 'BTW is 20 + 10 = 30, so die prys is R230.'],
  ['How do you find the best buy?', 'Work out the price of the same amount for each one, for example 1 kg.', 'Hoe vind jy die beste koop?', 'Bereken vir elkeen die prys van dieselfde hoeveelheid, byvoorbeeld 1 kg.']
]);
deck(18, 'Perimeter, Area, Volume and Probability', 'Omtrek, Oppervlakte, Volume en Waarskynlikheid', 4, [
  ['What is perimeter?', 'The distance all the way around a shape. Add all the sides.', 'Wat is omtrek?', 'Die afstand reg rondom ’n vorm. Tel al die sye op.'],
  ['The perimeter of a square is 34 cm. How long is one side?', '34 ÷ 4 = 8,5 cm', 'Die omtrek van ’n vierkant is 34 cm. Hoe lank is een sy?', '34 ÷ 4 = 8,5 cm'],
  ['What is area?', 'How much flat space a shape covers. We count it in squares.', 'Wat is oppervlakte?', 'Hoeveel plat ruimte ’n vorm bedek. Ons tel dit in blokkies.'],
  ['A shape covers 9 full squares and 2 half squares. What is its area?', '10 squares, because two halves make one whole.', '’n Vorm bedek 9 vol blokkies en 2 halwe blokkies. Wat is sy oppervlakte?', '10 blokkies, want twee halwes maak een hele.'],
  ['How do you count the squares of a round shape?', 'More than half covered counts as 1. Less than half covered counts as 0.', 'Hoe tel jy die blokkies van ’n ronde vorm?', 'Meer as die helfte bedek tel as 1. Minder as die helfte bedek tel as 0.'],
  ['A rectangle has 4 rows of 6 squares. What is its area?', '4 × 6 = 24 squares', '’n Reghoek het 4 rye van 6 blokkies. Wat is sy oppervlakte?', '4 × 6 = 24 blokkies'],
  ['Do two rectangles with the same area always have the same perimeter?', 'No. 6 by 2 and 4 by 3 both have 12 squares, but the perimeters are 16 and 14.', 'Het twee reghoeke met dieselfde oppervlakte altyd dieselfde omtrek?', 'Nee. 6 by 2 en 4 by 3 het albei 12 blokkies, maar die omtrekke is 16 en 14.'],
  ['You double all the sides of a rectangle. What happens to the perimeter and the area?', 'The perimeter is 2 times as big. The area is 4 times as big.', 'Jy verdubbel al die sye van ’n reghoek. Wat gebeur met die omtrek en die oppervlakte?', 'Die omtrek is 2 keer so groot. Die oppervlakte is 4 keer so groot.'],
  ['A box has 2 layers. Each layer has 3 rows of 4 cubes. What is the volume?', 'One layer: 3 × 4 = 12. Two layers: 2 × 12 = 24 cubes.', '’n Doos het 2 lae. Elke laag het 3 rye van 4 kubusse. Wat is die volume?', 'Een laag: 3 × 4 = 12. Twee lae: 2 × 12 = 24 kubusse.'],
  ['What is an outcome?', 'A result that can happen, like heads when you toss a coin.', 'Wat is ’n uitkoms?', '’n Resultaat wat kan gebeur, soos kop as jy ’n muntstuk gooi.'],
  ['What is the frequency of an outcome?', 'How many times it happened.', 'Wat is die frekwensie van ’n uitkoms?', 'Hoeveel keer dit gebeur het.'],
  ['You toss a coin 50 times. About how many heads do you expect?', 'About 25, but it will not always be exactly 25.', 'Jy gooi ’n muntstuk 50 keer. Omtrent hoeveel keer verwag jy kop?', 'Omtrent 25, maar dit sal nie altyd presies 25 wees nie.']
]);

const id = 'math-magician-gr6', file = id + '.json';
fs.writeFileSync(path.join(OUT, file), JSON.stringify({ id, decks: D }, null, 1) + '\n');
const mf = path.join(OUT, 'manifest.json'), man = JSON.parse(fs.readFileSync(mf, 'utf8')), maths = { en: 'Mathematics', af: 'Wiskunde' };
const entry = { id, file, path: 'math-magician/gr6', grade: 6, subject: maths, part: maths };
const i = man.groups.findIndex(g => g.id === id);
// Grade 6 Maths sits just before Grade 6 Natural Sciences in the subject list
if (i >= 0) man.groups[i] = entry; else man.groups.splice(man.groups.findIndex(g => g.grade === 6), 0, entry);
fs.writeFileSync(mf, JSON.stringify(man, null, 2) + '\n');
console.log('wrote', file + ':', D.length, 'decks,', D.reduce((a, d) => a + d.cards.length, 0), 'cards,', sums, 'sums checked');
