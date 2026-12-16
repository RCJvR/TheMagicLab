// Memory Mirror flashcards for Grade 5 Mathematics (one deck per Math Magician chapter, EN + AF).
// Run: node scripts/math-gr5/flashcards.js   (writes assets/memory-mirror/math-magician-gr5.json and its manifest entry)
// Card: [question EN, answer EN, question AF, answer AF]. Plain text only (Memory Mirror uses textContent).
// Many chapters run over several terms in CAPS; `term` is the term where most of the chapter is taught.
// Grade 5 limits: no calculating with decimals, and fractions are only added with the same denominator.
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'memory-mirror');

const D = [];
// "427 315" keeps its no-break space, so numbers do not wrap
const nb = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ');
const deck = (n, en, af, term, cards) => {
  cards.forEach((c, i) => { if (c.length !== 4 || c.some(x => !x)) throw new Error('ch' + n + ' card ' + (i + 1)); });
  D.push({ lesson: 'ch' + n, title: { en, af }, term, papers: [], cards: cards.map((c, i) => ({ id: 'g5c' + n + '-' + String(i + 1).padStart(2, '0'), q: nb(c[0]), a: nb(c[1]), qAf: nb(c[2]), aAf: nb(c[3]) })) });
};

deck(1, 'Whole Numbers', 'Heelgetalle', 1, [
  ['What is the value of the 4 in 427 315?', '400 000 (4 hundred thousands)', 'Wat is die waarde van die 4 in 427 315?', '400 000 (4 honderdduisende)'],
  ['Name the six places of a 6-digit number, from the right.', 'Units, tens, hundreds, thousands, ten thousands, hundred thousands.', 'Noem die ses plekke van ’n 6-syfergetal, van regs af.', 'Ene, tiene, honderde, duisende, tienduisende, honderdduisende.'],
  ['Write 305 060 in expanded notation.', '300 000 + 5 000 + 60', 'Skryf 305 060 in uitgebreide notasie.', '300 000 + 5 000 + 60'],
  ['How do you compare two numbers with the same number of digits?', 'Compare digit by digit from the left. The first place where they differ decides.', 'Hoe vergelyk jy twee getalle met ewe veel syfers?', 'Vergelyk syfer vir syfer van links af. Die eerste plek waar hulle verskil, besluit.'],
  ['Which is bigger: 345 210 or 354 120?', '354 120: in the ten thousands, 5 is more than 4.', 'Watter een is groter: 345 210 of 354 120?', '354 120: by die tienduisende is 5 meer as 4.'],
  ['What do you do when a number is exactly halfway and you must round it off?', 'Round up.', 'Wat doen jy as ’n getal presies halfpad is en jy dit moet afrond?', 'Rond op.'],
  ['Round 4 350 off to the nearest 100.', '4 400 (exactly halfway, so round up)', 'Rond 4 350 af tot die naaste 100.', '4 400 (presies halfpad, so rond op)'],
  ['Round 237 off to the nearest 5.', '235 (it is closer to 235 than to 240)', 'Rond 237 af tot die naaste 5.', '235 (dit is nader aan 235 as aan 240)'],
  ['Count on in 25s from 1 340: give the next three numbers.', '1 365; 1 390; 1 415', 'Tel aan in 25e van 1 340 af: gee die volgende drie getalle.', '1 365; 1 390; 1 415'],
  ['How can you see that a number is even?', 'It ends in 0, 2, 4, 6 or 8.', 'Hoe kan jy sien dat ’n getal ewe is?', 'Dit eindig op 0, 2, 4, 6 of 8.'],
  ['Is odd + odd an even or an odd number?', 'Even, for example 135 + 247 = 382.', 'Is onewe + onewe ’n ewe of ’n onewe getal?', 'Ewe, byvoorbeeld 135 + 247 = 382.']
]);
deck(2, 'Addition and Subtraction', 'Optel en Aftrek', 1, [
  ['What does "round off and compensate" mean?', 'Use a friendly number close by, then fix the difference.', 'Wat beteken "rond af en kompenseer"?', 'Gebruik ’n maklike getal naby, en maak dan die verskil reg.'],
  ['Calculate 5 386 + 1 998 in your head.', '5 386 + 2 000 = 7 386, then 7 386 − 2 = 7 384.', 'Bereken 5 386 + 1 998 in jou kop.', '5 386 + 2 000 = 7 386, dan 7 386 − 2 = 7 384.'],
  ['Calculate 8 245 − 2 999 in your head.', '8 245 − 3 000 = 5 245, then 5 245 + 1 = 5 246.', 'Bereken 8 245 − 2 999 in jou kop.', '8 245 − 3 000 = 5 245, dan 5 245 + 1 = 5 246.'],
  ['On which side do you start column addition and column subtraction?', 'On the right, with the units.', 'Aan watter kant begin jy met kolomoptelling en kolomaftrekking?', 'Regs, by die ene.'],
  ['In column addition a column adds up to 14. What do you write?', 'Write the 4 and carry the 1 to the next column on the left.', 'By kolomoptelling is ’n kolom se som 14. Wat skryf jy?', 'Skryf die 4 en dra die 1 oor na die volgende kolom links.'],
  ['In column subtraction the top digit is smaller. What do you do?', 'Exchange: take 1 from the column on the left to get 10 more.', 'By kolomaftrekking is die boonste syfer kleiner. Wat doen jy?', 'Ruil om: neem 1 van die kolom links om 10 meer te kry.'],
  ['Does the order matter when you add? And when you subtract?', 'Adding: no. Subtracting: yes, 50 − 20 is not 20 − 50.', 'Maak die volgorde saak as jy optel? En as jy aftrek?', 'Optel: nee. Aftrek: ja, 50 − 20 is nie 20 − 50 nie.'],
  ['What is the quickest way to add 348 + 975 + 52?', '(348 + 52) + 975 = 400 + 975 = 1 375', 'Wat is die vinnigste manier om 348 + 975 + 52 op te tel?', '(348 + 52) + 975 = 400 + 975 = 1 375'],
  ['Estimate 48 795 + 7 386 to the nearest thousand.', '49 000 + 7 000 = 56 000', 'Skat 48 795 + 7 386 tot die naaste duisend.', '49 000 + 7 000 = 56 000'],
  ['How do you check a subtraction answer?', 'Add: the answer plus the number you took away must give the first number.', 'Hoe kontroleer jy ’n aftrekantwoord?', 'Tel op: die antwoord plus die getal wat jy afgetrek het, moet die eerste getal gee.']
]);
deck(3, 'Multiplication and Division', 'Vermenigvuldiging en Deling', 1, [
  ['What happens to the digits when you multiply by 100?', 'Every digit moves two places to the left.', 'Wat gebeur met die syfers as jy met 100 vermenigvuldig?', 'Elke syfer skuif twee plekke na links.'],
  ['6 × 4 000 = ?', '24 000', '6 × 4 000 = ?', '24 000'],
  ['30 × 40 = ?', '1 200 (3 × 4 = 12, and two zeros)', '30 × 40 = ?', '1 200 (3 × 4 = 12, en twee nulle)'],
  ['What is a factor of a number?', 'A number that divides into it with nothing left over.', 'Wat is ’n faktor van ’n getal?', '’n Getal wat daarin deel sonder dat iets oorbly.'],
  ['What is a multiple of 12? Give the first four.', 'An answer in the 12 times table: 12, 24, 36, 48.', 'Wat is ’n veelvoud van 12? Gee die eerste vier.', '’n Antwoord in die 12-maaltafel: 12, 24, 36, 48.'],
  ['Name all the factors of 24.', '1, 2, 3, 4, 6, 8, 12 and 24', 'Noem al die faktore van 24.', '1, 2, 3, 4, 6, 8, 12 en 24'],
  ['How do you work out 34 × 26 by breaking down one number?', '34 × 20 + 34 × 6 = 680 + 204 = 884', 'Hoe werk jy 34 × 26 uit deur een getal op te breek?', '34 × 20 + 34 × 6 = 680 + 204 = 884'],
  ['157 ÷ 4 = ?', '39 remainder 1', '157 ÷ 4 = ?', '39 res 1'],
  ['How do you check a division that has a remainder?', 'Answer × the number you divided by, plus the remainder: 39 × 4 + 1 = 157.', 'Hoe kontroleer jy ’n deling met ’n res?', 'Antwoord × die getal waardeur jy gedeel het, plus die res: 39 × 4 + 1 = 157.'],
  ['What do you know about the size of a remainder?', 'It is always smaller than the number you divide by.', 'Wat weet jy van die grootte van ’n res?', 'Dit is altyd kleiner as die getal waardeur jy deel.'],
  ['For every 2 boys there are 3 girls. There are 12 boys. How many girls?', '18 (6 groups of 2 boys, so 6 × 3 girls)', 'Vir elke 2 seuns is daar 3 dogters. Daar is 12 seuns. Hoeveel dogters?', '18 (6 groepe van 2 seuns, dus 6 × 3 dogters)']
]);
deck(4, 'Number Sentences', 'Getallesinne', 1, [
  ['What does the box □ in a number sentence stand for?', 'The number we are looking for.', 'Waarvoor staan die blokkie □ in ’n getallesin?', 'Die getal waarna ons soek.'],
  ['What does the = sign mean?', 'The two sides are worth the same.', 'Wat beteken die =-teken?', 'Die twee kante is ewe veel werd.'],
  ['Sipho has 245 stickers, gets some more and now has 400. Write a number sentence.', '245 + □ = 400', 'Sipho het 245 plakkers, kry nog en het nou 400. Skryf ’n getallesin.', '245 + □ = 400'],
  ['25 + 17 = □ + 20. What is □?', '22, because both sides must be 42.', '25 + 17 = □ + 20. Wat is □?', '22, want albei kante moet 42 wees.'],
  ['How do you check the answer to a number sentence?', 'Substitute: put your answer in place of the box and see if both sides are equal.', 'Hoe kontroleer jy die antwoord van ’n getallesin?', 'Vervang: sit jou antwoord in die plek van die blokkie en kyk of albei kante gelyk is.'],
  ['What is "trial and improvement"?', 'Try a number, see if it is too big or too small, and try a better one.', 'Wat is "probeer en verbeter"?', 'Probeer ’n getal, kyk of dit te groot of te klein is, en probeer ’n beter een.'],
  ['Give an example of the commutative property.', '38 × 25 = 25 × 38 (it also works for +, but not for − or ÷)', 'Gee ’n voorbeeld van die kommutatiewe eienskap.', '38 × 25 = 25 × 38 (dit werk ook vir +, maar nie vir − of ÷ nie)'],
  ['Give an example of the distributive property.', '7 × 43 = 7 × 40 + 7 × 3', 'Gee ’n voorbeeld van die distributiewe eienskap.', '7 × 43 = 7 × 40 + 7 × 3'],
  ['Work out 6 × 99 in a clever way.', '6 × 100 − 6 × 1 = 600 − 6 = 594', 'Werk 6 × 99 op ’n slim manier uit.', '6 × 100 − 6 × 1 = 600 − 6 = 594'],
  ['Why is 46 + 28 = 74 + 10 = 84 wrong?', '46 + 28 is not equal to 74 + 10. Write each step on its own.', 'Hoekom is 46 + 28 = 74 + 10 = 84 verkeerd?', '46 + 28 is nie gelyk aan 74 + 10 nie. Skryf elke stap op sy eie.']
]);
deck(5, 'Time', 'Tyd', 1, [
  ['Write 3:40 p.m. as 24-hour time.', '15:40 (add 12 to the hours)', 'Skryf 3:40 nm. as 24-uurtyd.', '15:40 (tel 12 by die ure)'],
  ['Write 7:05 a.m. as 24-hour time.', '07:05', 'Skryf 7:05 vm. as 24-uurtyd.', '07:05'],
  ['What are midnight and noon in 24-hour time?', 'Midnight is 00:00; noon is 12:00.', 'Wat is middernag en middag in 24-uurtyd?', 'Middernag is 00:00; middag is 12:00.'],
  ['How many days are there in a year, and in a leap year?', '365 days; 366 in a leap year (every 4 years).', 'Hoeveel dae is daar in ’n jaar, en in ’n skrikkeljaar?', '365 dae; 366 in ’n skrikkeljaar (elke 4 jaar).'],
  ['Which months have 30 days?', 'April, June, September and November.', 'Watter maande het 30 dae?', 'April, Junie, September en November.'],
  ['How many years are there in a decade?', '10 years', 'Hoeveel jaar is daar in ’n dekade?', '10 jaar'],
  ['How long is it from 08:45 to 11:20?', '2 h 35 min (15 min, then 2 h, then 20 min)', 'Hoe lank is dit van 08:45 tot 11:20?', '2 h 35 min (15 min, dan 2 h, dan 20 min)'],
  ['Change 3 h 25 min to minutes.', '3 × 60 + 25 = 205 minutes', 'Skakel 3 h 25 min na minute om.', '3 × 60 + 25 = 205 minute'],
  ['A stopwatch shows 2:35. How many seconds is that?', '2 × 60 + 35 = 155 seconds', '’n Stophorlosie wys 2:35. Hoeveel sekondes is dit?', '2 × 60 + 35 = 155 sekondes'],
  ['1 March is a Monday. Which other dates in March are Mondays?', '8, 15, 22 and 29 March', '1 Maart is ’n Maandag. Watter ander datums in Maart is Maandae?', '8, 15, 22 en 29 Maart'],
  ['How does a sundial show the time?', 'The shadow of a stick moves as the sun crosses the sky.', 'Hoe wys ’n sonwyser die tyd?', 'Die skaduwee van ’n stok beweeg soos die son oor die lug gaan.']
]);
deck(6, '2-D Shapes and Angles', '2D-vorms en Hoeke', 1, [
  ['What do we call the corners of a shape?', 'Vertices', 'Wat noem ons die hoeke van ’n vorm?', 'Hoekpunte'],
  ['What is a shape with 5 sides called? With 6? With 7?', 'Pentagon, hexagon, heptagon.', 'Wat word ’n vorm met 5 sye genoem? Met 6? Met 7?', 'Vyfhoek, seshoek, sewehoek.'],
  ['Must all the sides of a heptagon be the same length?', 'No. It only needs 7 straight sides.', 'Moet al die sye van ’n sewehoek ewe lank wees?', 'Nee. Dit moet net 7 reguit sye hê.'],
  ['What is a quadrilateral?', 'Any closed shape with 4 straight sides.', 'Wat is ’n vierhoek?', 'Enige geslote vorm met 4 reguit sye.'],
  ['What is the same about a square and a rectangle, and what is different?', 'Both have 4 right angles. In a square all 4 sides are equal; in a rectangle opposite sides are equal.', 'Wat is dieselfde aan ’n vierkant en ’n reghoek, en wat verskil?', 'Albei het 4 regte hoeke. By ’n vierkant is al 4 sye ewe lank; by ’n reghoek is oorstaande sye ewe lank.'],
  ['What is a right angle?', 'A quarter turn, like the corner of a page.', 'Wat is ’n regte hoek?', '’n Kwartdraai, soos die hoek van ’n bladsy.'],
  ['With which three groups do we describe angles in Grade 5?', 'Smaller than a right angle, a right angle, bigger than a right angle.', 'In watter drie groepe deel ons hoeke in Graad 5 in?', 'Kleiner as ’n regte hoek, ’n regte hoek, groter as ’n regte hoek.'],
  ['How can you make a right-angle tester from paper?', 'Fold the paper in half and then in half again. The folded corner is a right angle.', 'Hoe maak jy ’n toetser vir regte hoeke van papier?', 'Vou die papier middeldeur en dan weer middeldeur. Die gevoude hoek is ’n regte hoek.'],
  ['What kind of angle do the hands of a clock make at 3 o’clock?', 'A right angle', 'Watter soort hoek maak die wysers van ’n horlosie om 3-uur?', '’n Regte hoek'],
  ['Is a circle a shape with straight sides?', 'No. It has one curved side and no corners.', 'Is ’n sirkel ’n vorm met reguit sye?', 'Nee. Dit het een geboë sy en geen hoeke nie.']
]);
deck(7, 'Length, Mass, Capacity and Temperature', 'Lengte, Massa, Inhoudsmaat en Temperatuur', 2, [
  ['Complete: 1 cm = … mm, 1 m = … cm, 1 km = … m', '10 mm, 100 cm, 1 000 m', 'Voltooi: 1 cm = … mm, 1 m = … cm, 1 km = … m', '10 mm, 100 cm, 1 000 m'],
  ['1 kg = ? g', '1 000 g', '1 kg = ? g', '1 000 g'],
  ['1 ℓ = ? ml', '1 000 ml', '1 ℓ = ? ml', '1 000 ml'],
  ['Write 526 cm in metres and centimetres.', '5 m 26 cm', 'Skryf 526 cm in meter en sentimeter.', '5 m 26 cm'],
  ['Write 4 ½ km in metres.', '4 500 m', 'Skryf 4 ½ km in meter.', '4 500 m'],
  ['Write 2 ¾ kg in grams.', '2 750 g', 'Skryf 2 ¾ kg in gram.', '2 750 g'],
  ['A bottle is marked 1,5 ℓ. How many millilitres is that?', '1 500 ml (1 ½ ℓ)', '’n Bottel is 1,5 ℓ gemerk. Hoeveel milliliter is dit?', '1 500 ml (1 ½ ℓ)'],
  ['What is capacity?', 'How much a container can hold.', 'Wat is inhoudsmaat?', 'Hoeveel ’n houer kan hou.'],
  ['Which instrument would you use to measure a rugby field?', 'A trundle wheel', 'Watter instrument sal jy gebruik om ’n rugbyveld te meet?', '’n Meetwiel'],
  ['At what temperatures does pure water freeze and boil?', 'It freezes at 0 °C and boils at 100 °C.', 'By watter temperature vries en kook suiwer water?', 'Dit vries by 0 °C en kook by 100 °C.'],
  ['What is the body temperature of a healthy person?', 'About 37 °C', 'Wat is die liggaamstemperatuur van ’n gesonde mens?', 'Omtrent 37 °C']
]);
deck(8, 'Common Fractions', 'Gewone Breuke', 2, [
  ['What does the denominator of a fraction tell you?', 'How many equal parts the whole is cut into.', 'Wat sê die noemer van ’n breuk vir jou?', 'In hoeveel gelyke dele die heel verdeel is.'],
  ['What does the numerator of a fraction tell you?', 'How many of the parts we count.', 'Wat sê die teller van ’n breuk vir jou?', 'Hoeveel van die dele ons tel.'],
  ['Which is bigger: 1/9 or 1/12?', '1/9: the more parts a whole has, the smaller each part is.', 'Watter een is groter: 1/9 of 1/12?', '1/9: hoe meer dele ’n heel het, hoe kleiner is elke deel.'],
  ['What is a mixed number?', 'A whole number and a fraction, like 1 ¼.', 'Wat is ’n gemengde getal?', '’n Heelgetal en ’n breuk, soos 1 ¼.'],
  ['Write 7/5 as a mixed number.', '1 2/5', 'Skryf 7/5 as ’n gemengde getal.', '1 2/5'],
  ['What are equivalent fractions?', 'Fractions that name the same amount, like 1/2 = 2/4 = 4/8.', 'Wat is gelykwaardige breuke?', 'Breuke wat dieselfde hoeveelheid benoem, soos 1/2 = 2/4 = 4/8.'],
  ['Which is bigger: 3/4 or 5/8?', '3/4, because 3/4 = 6/8.', 'Watter een is groter: 3/4 of 5/8?', '3/4, want 3/4 = 6/8.'],
  ['2/3 = ?/12', '8/12', '2/3 = ?/12', '8/12'],
  ['How do you find 3/4 of 24?', '24 ÷ 4 = 6, then 3 × 6 = 18.', 'Hoe bereken jy 3/4 van 24?', '24 ÷ 4 = 6, dan 3 × 6 = 18.'],
  ['4 friends share 3 pizzas equally. How much does each get?', '3/4 of a pizza (3 ÷ 4)', '4 vriende deel 3 pizza’s gelykop. Hoeveel kry elkeen?', '3/4 van ’n pizza (3 ÷ 4)']
]);
deck(9, 'Adding and Subtracting Fractions', 'Breuke Optel en Aftrek', 3, [
  ['How do you add fractions with the same denominator?', 'Add the numerators and keep the denominator.', 'Hoe tel jy breuke met dieselfde noemer op?', 'Tel die tellers op en hou die noemer.'],
  ['3/8 + 4/8 = ?', '7/8', '3/8 + 4/8 = ?', '7/8'],
  ['2/5 + 4/5 = ?', '6/5 = 1 1/5', '2/5 + 4/5 = ?', '6/5 = 1 1/5'],
  ['9/10 − 4/10 = ?', '5/10, which is one half.', '9/10 − 4/10 = ?', '5/10, wat ’n helfte is.'],
  ['1 − 3/8 = ?', '5/8 (think of 1 as 8/8)', '1 − 3/8 = ?', '5/8 (dink aan 1 as 8/8)'],
  ['Why does the denominator stay the same when you add eighths?', 'The parts are still eighths; you only count more of them.', 'Hoekom bly die noemer dieselfde as jy agstes optel?', 'Die dele is steeds agstes; jy tel net meer van hulle.'],
  ['How do you add mixed numbers?', 'Add the whole numbers, then the fractions. If the fractions make a whole or more, change that part into a whole.', 'Hoe tel jy gemengde getalle op?', 'Tel die heelgetalle op, en dan die breuke. As die breuke ’n heel of meer maak, verander daardie deel in ’n heel.'],
  ['2 3/5 + 3 4/5 = ?', '5 7/5 = 6 2/5', '2 3/5 + 3 4/5 = ?', '5 7/5 = 6 2/5'],
  ['In 6 3/5 − 2 4/5 there are not enough fifths. What do you do?', 'Break one whole into 5/5. Then there are 8 fifths, and the answer is 3 4/5.', 'In 6 3/5 − 2 4/5 is daar nie genoeg vyfdes nie. Wat doen jy?', 'Breek een heel in 5/5. Dan is daar 8 vyfdes, en die antwoord is 3 4/5.'],
  ['5 − 1 3/8 = ?', '3 5/8 (write 5 as 4 8/8)', '5 − 1 3/8 = ?', '3 5/8 (skryf 5 as 4 8/8)']
]);
deck(10, 'Long Multiplication and Division', 'Lang Vermenigvuldiging en Deling', 3, [
  ['How do you split 547 × 45 to work it out?', '547 × 40 + 547 × 5', 'Hoe breek jy 547 × 45 op om dit uit te werk?', '547 × 40 + 547 × 5'],
  ['418 × 36 = ?', '418 × 6 + 418 × 30 = 2 508 + 12 540 = 15 048', '418 × 36 = ?', '418 × 6 + 418 × 30 = 2 508 + 12 540 = 15 048'],
  ['Estimate 547 × 45.', '500 × 50 = 25 000', 'Skat 547 × 45.', '500 × 50 = 25 000'],
  ['Calculate 399 × 21 in a clever way.', '400 × 21 = 8 400, then 8 400 − 21 = 8 379.', 'Bereken 399 × 21 op ’n slim manier.', '400 × 21 = 8 400, dan 8 400 − 21 = 8 379.'],
  ['Calculate 25 × 36 by doubling and halving.', '50 × 18 = 100 × 9 = 900', 'Bereken 25 × 36 deur te verdubbel en te halveer.', '50 × 18 = 100 × 9 = 900'],
  ['What is a clue board?', 'A list of easy multiples of the number you divide by, such as 2 ×, 5 ×, 10 × and 20 ×.', 'Wat is ’n leidraadbord?', '’n Lys maklike veelvoude van die getal waardeur jy deel, soos 2 ×, 5 ×, 10 × en 20 ×.'],
  ['442 ÷ 17 = ?', '26 (20 × 17 = 340 and 6 × 17 = 102)', '442 ÷ 17 = ?', '26 (20 × 17 = 340 en 6 × 17 = 102)'],
  ['312 learners travel in buses of 45. How many buses are needed?', '7: 312 ÷ 45 = 6 remainder 42, and the 42 also need a bus.', '312 leerders ry in busse van 45. Hoeveel busse is nodig?', '7: 312 ÷ 45 = 6 res 42, en die 42 het ook ’n bus nodig.'],
  ['500 eggs are packed in boxes of 12. How many boxes are full?', '41: 500 ÷ 12 = 41 remainder 8.', '500 eiers word in houers van 12 gepak. Hoeveel houers is vol?', '41: 500 ÷ 12 = 41 res 8.'],
  ['How do you check that 588 ÷ 14 = 42?', 'Multiply: 42 × 14 = 588.', 'Hoe kontroleer jy dat 588 ÷ 14 = 42?', 'Vermenigvuldig: 42 × 14 = 588.']
]);
deck(11, 'Financial Mathematics', 'Finansiële Wiskunde', 4, [
  ['R1 = ? cents', '100c', 'R1 = ? sent', '100c'],
  ['Write R12,50 in cents.', '1 250c', 'Skryf R12,50 in sent.', '1 250c'],
  ['Write 1 205c in rand.', 'R12,05', 'Skryf 1 205c in rand.', 'R12,05'],
  ['When do you make a profit?', 'When you sell for more than the cost price.', 'Wanneer maak jy ’n wins?', 'As jy vir meer as die kosprys verkoop.'],
  ['When do you make a loss?', 'When you sell for less than the cost price.', 'Wanneer ly jy ’n verlies?', 'As jy vir minder as die kosprys verkoop.'],
  ['12 apples cost R36. They are sold for R5 each. What is the profit?', '12 × R5 = R60; R60 − R36 = R24', '12 appels kos R36. Hulle word vir R5 elk verkoop. Wat is die wins?', '12 × R5 = R60; R60 − R36 = R24'],
  ['What is a budget?', 'A plan for your money: income, expenses and saving.', 'Wat is ’n begroting?', '’n Plan vir jou geld: inkomste, uitgawes en spaar.'],
  ['How do you work out how much money is left over in a budget?', 'Income − expenses', 'Hoe bereken jy hoeveel geld in ’n begroting oorbly?', 'Inkomste − uitgawes'],
  ['Which is the better buy: 4 for R24 or 6 for R30?', '6 for R30: R5 each instead of R6 each.', 'Wat is die beter koop: 4 vir R24 of 6 vir R30?', '6 vir R30: R5 elk in plaas van R6 elk.'],
  ['A shirt of R180 has a discount of R45. What do you pay?', 'R180 − R45 = R135', '’n Hemp van R180 het R45 afslag. Wat betaal jy?', 'R180 − R45 = R135']
]);
deck(12, '3-D Objects and Views', '3D-voorwerpe en Aansigte', 2, [
  ['Which 3-D objects have only flat surfaces?', 'Prisms, cubes and pyramids.', 'Watter 3D-voorwerpe het net plat oppervlakke?', 'Prismas, kubusse en piramides.'],
  ['Which 3-D objects have flat and curved surfaces?', 'Cylinders and cones.', 'Watter 3D-voorwerpe het plat en geboë oppervlakke?', 'Silinders en keëls.'],
  ['Which 3-D object has only a curved surface?', 'A sphere', 'Watter 3D-voorwerp het net ’n geboë oppervlak?', '’n Sfeer'],
  ['What is a face of a 3-D object?', 'One of its flat surfaces.', 'Wat is ’n vlak van ’n 3D-voorwerp?', 'Een van sy plat oppervlakke.'],
  ['What is the difference between a cube and a rectangular prism?', 'Both have 6 faces. All 6 faces of a cube are squares.', 'Wat is die verskil tussen ’n kubus en ’n reghoekige prisma?', 'Albei het 6 vlakke. Al 6 vlakke van ’n kubus is vierkante.'],
  ['How many faces does a square-based pyramid have, and what shapes are they?', '5: 1 square and 4 triangles', 'Hoeveel vlakke het ’n vierkantige piramide, en watter vorms is hulle?', '5: 1 vierkant en 4 driehoeke'],
  ['How many faces does a triangular prism have, and what shapes are they?', '5: 2 triangles and 3 rectangles', 'Hoeveel vlakke het ’n driehoekige prisma, en watter vorms is hulle?', '5: 2 driehoeke en 3 reghoeke'],
  ['What is a net?', 'The flat shape you get when you cut a box open and lay it flat.', 'Wat is ’n net?', 'Die plat vorm wat jy kry as jy ’n doos oopsny en plat neerlê.'],
  ['Does a 2 × 3 block of 6 squares fold into a cube?', 'No. Squares overlap and one face is missing.', 'Vou ’n 2 × 3-blok van 6 vierkante in ’n kubus?', 'Nee. Vierkante oorvleuel en een vlak ontbreek.'],
  ['What does a standing cylinder look like from the front and from the top?', 'A rectangle from the front and a circle from the top.', 'Hoe lyk ’n regop silinder van voor en van bo?', '’n Reghoek van voor en ’n sirkel van bo.']
]);
deck(13, 'Symmetry, Transformations and Position', 'Simmetrie, Transformasies en Posisie', 3, [
  ['What is a line of symmetry?', 'A line that cuts a shape into two halves that are mirror images.', 'Wat is ’n simmetrielyn?', '’n Lyn wat ’n vorm in twee helftes sny wat spieëlbeelde is.'],
  ['How many lines of symmetry does a square have?', '4', 'Hoeveel simmetrielyne het ’n vierkant?', '4'],
  ['How many lines of symmetry does a rectangle that is not a square have?', '2 (its diagonals do not count)', 'Hoeveel simmetrielyne het ’n reghoek wat nie ’n vierkant is nie?', '2 (sy hoeklyne tel nie)'],
  ['What is a translation?', 'A slide: every point moves the same distance in the same direction.', 'Wat is ’n translasie?', '’n Skuif: elke punt beweeg ewe ver in dieselfde rigting.'],
  ['What is a reflection?', 'A flip over a mirror line.', 'Wat is ’n refleksie?', '’n Vorm word oor ’n spieëllyn omgekeer en word sy spieëlbeeld.'],
  ['What is a rotation?', 'A turn about a point.', 'Wat is ’n rotasie?', '’n Draai om ’n punt.'],
  ['What stays the same when you slide, flip or turn a shape?', 'Its size and its shape.', 'Wat bly dieselfde as jy ’n vorm skuif, spieël of draai?', 'Sy grootte en sy vorm.'],
  ['What is a tessellation?', 'Copies of shapes that cover a surface with no gaps and no overlaps.', 'Wat is ’n teëlpatroon?', 'Kopieë van vorms wat ’n oppervlak bedek sonder gapings en sonder oorvleueling.'],
  ['Do circles tessellate on their own?', 'No. There are gaps between them.', 'Vorm sirkels op hul eie ’n teëlpatroon?', 'Nee. Daar is gapings tussen hulle.'],
  ['How do you find D4 on a map with a grid?', 'Go along to column D, then up to row 4.', 'Hoe vind jy D4 op ’n kaart met ’n rooster?', 'Gaan langs na kolom D, en dan op na ry 4.'],
  ['You are in B2 on a map. You go 3 squares east and 2 north. Where are you?', 'E4', 'Jy is in B2 op ’n kaart. Jy gaan 3 blokkies oos en 2 noord. Waar is jy?', 'E4']
]);
deck(14, 'Numeric and Geometric Patterns', 'Getal- en Meetkundige Patrone', 3, [
  ['What is a constant difference in a number sequence?', 'The same number is added or subtracted each time.', 'Wat is ’n konstante verskil in ’n getalry?', 'Dieselfde getal word elke keer bygetel of afgetrek.'],
  ['What is a constant ratio in a number sequence?', 'Each number is multiplied or divided by the same number.', 'Wat is ’n konstante verhouding in ’n getalry?', 'Elke getal word met dieselfde getal vermenigvuldig of gedeel.'],
  ['What is the rule for 7; 15; 23; 31?', 'Add 8', 'Wat is die reël vir 7; 15; 23; 31?', 'Tel 8 by'],
  ['What is the rule for 4; 12; 36; 108?', 'Multiply by 3', 'Wat is die reël vir 4; 12; 36; 108?', 'Vermenigvuldig met 3'],
  ['A pattern starts at 8 and adds 15 each time. What is the 10th number?', '143: 8 plus nine jumps of 15 (135).', '’n Patroon begin by 8 en tel elke keer 15 by. Wat is die 10de getal?', '143: 8 plus nege spronge van 15 (135).'],
  ['Rule: × 4, then + 1. The input is 5. What is the output?', '21', 'Reël: × 4, dan + 1. Die invoer is 5. Wat is die uitvoer?', '21'],
  ['Rule: × 4, then + 1. The output is 45. What was the input?', '11: work backwards, 45 − 1 = 44 and 44 ÷ 4 = 11.', 'Reël: × 4, dan + 1. Die uitvoer is 45. Wat was die invoer?', '11: werk terugwaarts, 45 − 1 = 44 en 44 ÷ 4 = 11.'],
  ['Inputs 1, 2, 3, 4 give outputs 5, 8, 11, 14. What is the rule?', '× 3, then + 2', 'Invoere 1, 2, 3, 4 gee uitvoere 5, 8, 11, 14. Wat is die reël?', '× 3, dan + 2'],
  ['A row of matchstick squares starts with 4 sticks and adds 3 each time. How many sticks are in stage 10?', '10 × 3 + 1 = 31', '’n Ry vuurhoutjievierkante begin met 4 vuurhoutjies en kry elke keer 3 by. Hoeveel is daar in stadium 10?', '10 × 3 + 1 = 31'],
  ['Name three ways to write the same rule.', 'In words, as a flow diagram and as a number sentence.', 'Noem drie maniere om dieselfde reël te skryf.', 'In woorde, as ’n vloeidiagram en as ’n getallesin.']
]);
deck(15, 'Perimeter, Area and Volume', 'Omtrek, Oppervlakte en Volume', 4, [
  ['What is perimeter?', 'The total distance around the edge of a shape.', 'Wat is omtrek?', 'Die totale afstand om die rand van ’n vorm.'],
  ['What is area?', 'The amount of flat surface a shape covers.', 'Wat is oppervlakte?', 'Die hoeveelheid plat oppervlak wat ’n vorm bedek.'],
  ['What is volume?', 'The amount of space an object takes up.', 'Wat is volume?', 'Die hoeveelheid ruimte wat ’n voorwerp inneem.'],
  ['What is the perimeter of a rectangle of 9 cm by 4 cm?', '9 + 4 + 9 + 4 = 26 cm', 'Wat is die omtrek van ’n reghoek van 9 cm by 4 cm?', '9 + 4 + 9 + 4 = 26 cm'],
  ['What must you do before you add sides in different units?', 'Write all the lengths in the same unit.', 'Wat moet jy doen voordat jy sye in verskillende eenhede optel?', 'Skryf al die lengtes in dieselfde eenheid.'],
  ['A shape covers 7 whole squares and 2 half squares. What is its area?', '8 squares', '’n Vorm bedek 7 hele blokkies en 2 halwe blokkies. Wat is sy oppervlakte?', '8 blokkies'],
  ['A rectangle is 6 squares long and 4 squares wide. What is its area?', '4 rows of 6 = 24 squares', '’n Reghoek is 6 blokkies lank en 4 blokkies breed. Wat is sy oppervlakte?', '4 rye van 6 = 24 blokkies'],
  ['A box is packed with 3 layers of 12 cubes. What is the volume?', '36 cubes', '’n Doos is met 3 lae van 12 blokkies gepak. Wat is die volume?', '36 blokkies'],
  ['What is the difference between capacity and volume?', 'Capacity is what a container can hold; volume is the space taken up.', 'Wat is die verskil tussen inhoudsmaat en volume?', 'Inhoudsmaat is wat ’n houer kan hou; volume is die ruimte wat ingeneem word.'],
  ['Perimeter or area: wood for a picture frame, and tiles for a wall?', 'Frame: perimeter. Tiles: area.', 'Omtrek of oppervlakte: hout vir ’n prentraam, en teëls vir ’n muur?', 'Raam: omtrek. Teëls: oppervlakte.']
]);
deck(16, 'Data Handling and Probability', 'Datahantering en Waarskynlikheid', 4, [
  ['What is the mode of a set of data?', 'The value that appears most often.', 'Wat is die modus van ’n stel data?', 'Die waarde wat die meeste voorkom.'],
  ['What is the mode of 4, 5, 5, 6, 5, 7, 4, 5?', '5', 'Wat is die modus van 4, 5, 5, 6, 5, 7, 4, 5?', '5'],
  ['2 groups of five tally marks and 3 more show which number?', '13', '2 groepe van vyf telmerke en nog 3 wys watter getal?', '13'],
  ['What does the key of a pictograph tell you?', 'How many items one picture stands for.', 'Wat sê die sleutel van ’n piktogram vir jou?', 'Vir hoeveel items een prentjie staan.'],
  ['One picture stands for 10 apples. What does half a picture mean?', '5 apples', 'Een prentjie staan vir 10 appels. Wat beteken ’n halwe prentjie?', '5 appels'],
  ['What does each slice of a pie chart show?', 'What fraction of the whole group is in that category.', 'Wat wys elke sny van ’n sirkelgrafiek?', 'Watter breuk van die hele groep in daardie kategorie is.'],
  ['40 learners are asked, and 1/4 take a taxi. How many is that?', '40 ÷ 4 = 10', '40 leerders word gevra, en 1/4 neem ’n taxi. Hoeveel is dit?', '40 ÷ 4 = 10'],
  ['What are the possible outcomes when you roll a die?', '1, 2, 3, 4, 5 or 6', 'Wat is die moontlike uitkomste as jy ’n dobbelsteen gooi?', '1, 2, 3, 4, 5 of 6'],
  ['When are outcomes equally likely?', 'When each one has the same chance, like the two sides of a coin.', 'Wanneer is uitkomste ewe waarskynlik?', 'As elkeen dieselfde kans het, soos die twee kante van ’n muntstuk.'],
  ['You toss a coin 20 times. About how many heads do you expect?', 'About 10, but it will not always be exactly 10.', 'Jy gooi ’n muntstuk 20 keer. Omtrent hoeveel keer verwag jy kop?', 'Omtrent 10, maar dit sal nie altyd presies 10 wees nie.']
]);

const id = 'math-magician-gr5', file = id + '.json';
fs.writeFileSync(path.join(OUT, file), JSON.stringify({ id, decks: D }, null, 1) + '\n');
const mf = path.join(OUT, 'manifest.json'), man = JSON.parse(fs.readFileSync(mf, 'utf8')), maths = { en: 'Mathematics', af: 'Wiskunde' };
const entry = { id, file, path: 'math-magician/gr5', grade: 5, subject: maths, part: maths };
const i = man.groups.findIndex(g => g.id === id);
// Grade 5 Maths sits just before Grade 5 Natural Sciences in the subject list
if (i >= 0) man.groups[i] = entry; else man.groups.splice(man.groups.findIndex(g => g.grade === 5), 0, entry);
fs.writeFileSync(mf, JSON.stringify(man, null, 2) + '\n');
console.log('wrote', file + ':', D.length, 'decks,', D.reduce((a, d) => a + d.cards.length, 0), 'cards');
