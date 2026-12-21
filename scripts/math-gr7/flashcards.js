// Memory Mirror flashcards for Grade 7 Mathematics (one deck per Math Magician chapter, EN + AF).
// Run: node scripts/math-gr7/flashcards.js   (writes assets/memory-mirror/math-magician-gr7.json and its manifest entry)
// Card: [question EN, answer EN, question AF, answer AF]. Plain text only (Memory Mirror uses textContent).
// Every "sum = number" on a card is recalculated below; a wrong one stops the build. Negative numbers: −7 has no space after its sign, 8 − 7 has spaces.
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'memory-mirror');

const D = [];
const S = require('./sums.js'), { nb, check } = S;
const deck = (n, en, af, term, cards) => {
  cards.forEach((c, i) => {
    const at = 'ch' + n + ' card ' + (i + 1);
    if (c.length !== 4 || c.some(x => !x)) throw new Error(at);
    c.forEach(x => check(x, at));
    // both languages must show the same numbers
    for (const [a, b] of [[0, 2], [1, 3]]) { const f = s => (s.match(/\d+/g) || []).join(' '); if (f(c[a]) !== f(c[b])) console.log('numbers differ, check:', at, '|', c[a], '|', c[b]); }
  });
  D.push({ lesson: 'ch' + n, title: { en, af }, term, papers: [], cards: cards.map((c, i) => ({ id: 'g7c' + n + '-' + String(i + 1).padStart(2, '0'), q: nb(c[0]), a: nb(c[1]), qAf: nb(c[2]), aAf: nb(c[3]) })) });
};

/* ───────── Term 1 ───────── */
deck(1, 'Whole Numbers', 'Heelgetalle', 1, [
  ['How do you compare two whole numbers with the same number of digits?', 'Start at the left. The first digit that is different decides.', 'Hoe vergelyk jy twee heelgetalle met ewe veel syfers?', 'Begin links. Die eerste syfer wat verskil, besluit.'],
  ['What is the value of the 4 in 304 152 678?', '4 000 000 (4 millions)', 'Wat is die waarde van die 4 in 304 152 678?', '4 000 000 (4 miljoene)'],
  ['Round 47 862 off to the nearest 1 000.', '48 000 (the next digit is 8, so round up)', 'Rond 47 862 tot die naaste 1 000 af.', '48 000 (die volgende syfer is 8, so rond op)'],
  ['Round 1 237 off to the nearest 5.', '1 235 (it is 2 away from 1 235 and 3 away from 1 240)', 'Rond 1 237 tot die naaste 5 af.', '1 235 (dit is 2 van 1 235 en 3 van 1 240 af)'],
  ['What does commutative mean?', 'You may change the order: a + b = b + a and a × b = b × a.', 'Wat beteken kommutatief?', 'Jy mag die volgorde verander: a + b = b + a en a × b = b × a.'],
  ['What does associative mean?', 'You may change the grouping: (a + b) + c = a + (b + c).', 'Wat beteken assosiatief?', 'Jy mag die groepering verander: (a + b) + c = a + (b + c).'],
  ['Use the distributive property to work out 7 × 104.', '7 × 100 + 7 × 4 = 700 + 28 = 728', 'Gebruik die distributiewe eienskap om 7 × 104 te bereken.', '7 × 100 + 7 × 4 = 700 + 28 = 728'],
  ['What happens when you divide by 0?', 'You cannot divide by 0. It has no answer.', 'Wat gebeur as jy deur 0 deel?', 'Jy kan nie deur 0 deel nie. Dit het geen antwoord nie.'],
  ['How do you check a subtraction?', 'Add the answer to the number you subtracted. You must get the first number back.', 'Hoe toets jy ’n aftreksom?', 'Tel die antwoord by die getal wat jy afgetrek het. Jy moet die eerste getal terugkry.'],
  ['36 fridges fit on a truck. How many trips do you need for 1 000 fridges?', '28 trips. 1 000 ÷ 36 = 27 remainder 28, so one extra trip is needed.', '36 yskaste pas op ’n trok. Hoeveel ritte het jy vir 1 000 yskaste nodig?', '28 ritte. 1 000 ÷ 36 = 27 res 28, so een ekstra rit is nodig.']
]);
deck(2, 'Multiples, Factors and Primes', 'Veelvoude, Faktore en Priemgetalle', 1, [
  ['What is a multiple of a number?', 'What you get when you multiply it by 1, 2, 3, 4 … Multiples of 12: 12, 24, 36 …', 'Wat is ’n veelvoud van ’n getal?', 'Wat jy kry as jy dit met 1, 2, 3, 4 … vermenigvuldig. Veelvoude van 12: 12, 24, 36 …'],
  ['What is a factor of a number?', 'A number that goes into it with no remainder.', 'Wat is ’n faktor van ’n getal?', '’n Getal wat sonder ’n res daarin ingaan.'],
  ['What is a prime number?', 'A number with exactly two factors: 1 and itself.', 'Wat is ’n priemgetal?', '’n Getal met presies twee faktore: 1 en homself.'],
  ['Why is 1 not a prime number?', 'It has only one factor. It is not composite either.', 'Hoekom is 1 nie ’n priemgetal nie?', 'Dit het net een faktor. Dit is ook nie saamgesteld nie.'],
  ['Which even number is a prime number?', 'Only 2', 'Watter ewe getal is ’n priemgetal?', 'Net 2'],
  ['Write 140 as a product of prime factors.', '140 = 2 × 2 × 5 × 7', 'Skryf 140 as ’n produk van priemfaktore.', '140 = 2 × 2 × 5 × 7'],
  ['What does LCM mean?', 'Lowest common multiple: the smallest number that both numbers go into.', 'Wat beteken KGV?', 'Kleinste gemene veelvoud: die kleinste getal waarin albei getalle ingaan.'],
  ['What does HCF mean?', 'Highest common factor: the biggest number that goes into both numbers.', 'Wat beteken GGF?', 'Grootste gemene faktor: die grootste getal wat in albei getalle ingaan.'],
  ['Find the LCM of 12 and 18.', '36', 'Vind die KGV van 12 en 18.', '36'],
  ['60 = 2 × 2 × 3 × 5 and 84 = 2 × 2 × 3 × 7. What is the HCF?', 'Multiply the prime factors they share: 2 × 2 × 3 = 12.', '60 = 2 × 2 × 3 × 5 en 84 = 2 × 2 × 3 × 7. Wat is die GGF?', 'Vermenigvuldig die priemfaktore wat hulle deel: 2 × 2 × 3 = 12.']
]);
deck(3, 'Ratio, Rate and Financial Maths', 'Verhouding, Koers en Finansiële Wiskunde', 1, [
  ['What is the difference between a ratio and a rate?', 'A ratio compares amounts of the same kind and has no units. A rate compares different kinds, such as km per hour.', 'Wat is die verskil tussen ’n verhouding en ’n koers?', '’n Verhouding vergelyk hoeveelhede van dieselfde soort en het geen eenhede nie. ’n Koers vergelyk verskillende soorte, soos km per uur.'],
  ['Simplify the ratio 18 : 24.', '18 : 24 = 3 : 4 (divide both by 6)', 'Vereenvoudig die verhouding 18 : 24.', '18 : 24 = 3 : 4 (deel albei deur 6)'],
  ['How do you share an amount in a ratio?', 'Add the parts, find one part, then multiply.', 'Hoe deel jy ’n bedrag in ’n verhouding?', 'Tel die dele op, vind een deel, en vermenigvuldig dan.'],
  ['Share R450 in the ratio 3 : 2.', 'One part is 450 ÷ 5 = 90. So R270 and R180.', 'Deel R450 in die verhouding 3 : 2.', 'Een deel is 450 ÷ 5 = 90. So R270 en R180.'],
  ['What is the formula for speed?', 'speed = distance ÷ time', 'Wat is die formule vir spoed?', 'spoed = afstand ÷ tyd'],
  ['How far do you drive in 3 hours at 80 km/h?', '80 × 3 = 240, so 240 km', 'Hoe ver ry jy in 3 uur teen 80 km/h?', '80 × 3 = 240, so 240 km'],
  ['What is profit?', 'selling price − cost price', 'Wat is wins?', 'verkoopprys − kosprys'],
  ['What is a loss?', 'cost price − selling price. You sold for less than you paid.', 'Wat is ’n verlies?', 'kosprys − verkoopprys. Jy het vir minder verkoop as wat jy betaal het.'],
  ['What is a budget?', 'A plan for your income (money in) and your expenses (money out).', 'Wat is ’n begroting?', '’n Plan vir jou inkomste (geld in) en jou uitgawes (geld uit).'],
  ['What is simple interest?', 'Interest that is the same every year, because it is always worked out on the starting amount.', 'Wat is enkelvoudige rente?', 'Rente wat elke jaar dieselfde is, want dit word altyd op die beginbedrag bereken.'],
  ['You save R2 000 at 5% simple interest per year. How much interest do you get in 3 years?', 'One year: R100. Three years: 3 × 100 = 300, so R300.', 'Jy spaar R2 000 teen 5% enkelvoudige rente per jaar. Hoeveel rente kry jy in 3 jaar?', 'Een jaar: R100. Drie jaar: 3 × 100 = 300, so R300.']
]);
deck(4, 'Exponents', 'Eksponente', 1, [
  ['In 2⁵, what do we call the 2 and the 5?', '2 is the base and 5 is the exponent (or index).', 'Wat noem ons die 2 en die 5 in 2⁵?', '2 is die grondtal en 5 is die eksponent (of indeks).'],
  ['What does 2⁵ mean?', '2 × 2 × 2 × 2 × 2 = 32. It is not 2 × 5.', 'Wat beteken 2⁵?', '2 × 2 × 2 × 2 × 2 = 32. Dit is nie 2 × 5 nie.'],
  ['Say the square numbers up to 12².', '1; 4; 9; 16; 25; 36; 49; 64; 81; 100; 121; 144', 'Sê die kwadraatgetalle tot 12².', '1; 4; 9; 16; 25; 36; 49; 64; 81; 100; 121; 144'],
  ['Say the cube numbers up to 6³.', '1; 8; 27; 64; 125; 216', 'Sê die derdemagte tot 6³.', '1; 8; 27; 64; 125; 216'],
  ['What is √81?', '9, because 9 × 9 = 81', 'Wat is √81?', '9, want 9 × 9 = 81'],
  ['What is ∛64?', '4, because 4 × 4 × 4 = 64', 'Wat is ∛64?', '4, want 4 × 4 × 4 = 64'],
  ['In which order do you calculate?', 'Brackets, then powers and roots, then × and ÷, then + and − (left to right).', 'In watter volgorde bereken jy?', 'Hakies, dan magte en wortels, dan × en ÷, dan + en − (links na regs).'],
  ['Calculate 2 + 3 × 4².', '2 + 3 × 16 = 2 + 48 = 50', 'Bereken 2 + 3 × 4².', '2 + 3 × 16 = 2 + 48 = 50'],
  ['Is √(16 + 9) the same as √16 + √9?', 'No. √25 = 5, but 4 + 3 = 7. The root sign works like a bracket.', 'Is √(16 + 9) dieselfde as √16 + √9?', 'Nee. √25 = 5, maar 4 + 3 = 7. Die wortelteken werk soos ’n hakie.'],
  ['What does the exponent of 10 tell you?', 'How many zeros there are: 10⁴ = 10 000.', 'Wat sê die eksponent van 10 vir jou?', 'Hoeveel nulle daar is: 10⁴ = 10 000.']
]);
deck(5, 'Angles and Constructions', 'Hoeke en Konstruksies', 1, [
  ['What is an acute angle?', 'An angle smaller than 90°.', 'Wat is ’n skerphoek?', '’n Hoek kleiner as 90°.'],
  ['What is an obtuse angle?', 'An angle between 90° and 180°.', 'Wat is ’n stomphoek?', '’n Hoek tussen 90° en 180°.'],
  ['What is a reflex angle?', 'An angle between 180° and 360°.', 'Wat is ’n inspringende hoek?', '’n Hoek tussen 180° en 360°.'],
  ['How many degrees are a straight angle and a revolution?', '180° and 360°', 'Hoeveel grade is ’n gestrekte hoek en ’n omwenteling?', '180° en 360°'],
  ['A protractor has two rows of numbers. Which one do you use?', 'The row that starts at 0 on the arm of your angle.', '’n Gradeboog het twee rye getalle. Watter een gebruik jy?', 'Die ry wat by 0 op die been van jou hoek begin.'],
  ['A circle has a diameter of 9 cm. How far do you open the compass?', 'The radius: 9 ÷ 2 = 4,5, so 4,5 cm.', '’n Sirkel het ’n middellyn van 9 cm. Hoe ver maak jy die passer oop?', 'Die radius: 9 ÷ 2 = 4,5, so 4,5 cm.'],
  ['What are parallel lines?', 'Lines that are always the same distance apart. They never meet.', 'Wat is ewewydige lyne?', 'Lyne wat altyd ewe ver van mekaar is. Hulle ontmoet nooit.'],
  ['What are perpendicular lines?', 'Lines that meet at 90°.', 'Wat is loodregte lyne?', 'Lyne wat teen 90° ontmoet.'],
  ['Which tools do you need to construct a triangle from three sides?', 'A ruler and a compass. The two arcs cross at the third corner.', 'Watter gereedskap het jy nodig om ’n driehoek uit drie sye te konstrueer?', '’n Liniaal en ’n passer. Die twee boë kruis by die derde hoekpunt.'],
  ['Can sides of 8 cm, 3 cm and 4 cm make a triangle?', 'No. 3 + 4 = 7, and that is less than 8. The two short sides must be longer than the longest side together.', 'Kan sye van 8 cm, 3 cm en 4 cm ’n driehoek maak?', 'Nee. 3 + 4 = 7, en dit is minder as 8. Die twee kort sye moet saam langer as die langste sy wees.']
]);
deck(6, '2-D Shapes and Straight Lines', '2D-vorms en Reguit Lyne', 1, [
  ['What is the difference between a line, a ray and a line segment?', 'A line has no ends. A ray has a beginning but no end. A segment has two ends.', 'Wat is die verskil tussen ’n lyn, ’n straal en ’n lynstuk?', '’n Lyn het geen eindes nie. ’n Straal het ’n begin maar geen einde nie. ’n Lynstuk het twee eindpunte.'],
  ['What do the signs ∥ and ⊥ mean?', '∥ is parallel to; ⊥ is perpendicular to', 'Wat beteken die tekens ∥ en ⊥?', '∥ is ewewydig aan; ⊥ is loodreg op'],
  ['What is an isosceles triangle?', 'A triangle with at least two equal sides. The angles opposite them are equal.', 'Wat is ’n gelykbenige driehoek?', '’n Driehoek met ten minste twee gelyke sye. Die hoeke oorkant hulle is gelyk.'],
  ['What is an equilateral triangle?', 'A triangle with three equal sides and three equal angles.', 'Wat is ’n gelyksydige driehoek?', '’n Driehoek met drie gelyke sye en drie gelyke hoeke.'],
  ['What is a rhombus?', 'A parallelogram with four equal sides.', 'Wat is ’n ruit?', '’n Parallelogram met vier gelyke sye.'],
  ['What is a trapezium?', 'A quadrilateral with only one pair of parallel sides.', 'Wat is ’n trapesium?', '’n Vierhoek met net een paar ewewydige sye.'],
  ['What is a kite?', 'A quadrilateral with two pairs of equal sides that lie next to each other.', 'Wat is ’n vlieër?', '’n Vierhoek met twee pare gelyke sye wat langs mekaar lê.'],
  ['What is a chord of a circle?', 'A line segment that joins two points on the circle. The diameter is the longest chord.', 'Wat is ’n koord van ’n sirkel?', '’n Lynstuk wat twee punte op die sirkel verbind. Die middellyn is die langste koord.'],
  ['What is the difference between a sector and a segment of a circle?', 'A sector lies between two radii. A segment lies between a chord and the circle.', 'Wat is die verskil tussen ’n sektor en ’n segment van ’n sirkel?', '’n Sektor lê tussen twee radiusse. ’n Segment lê tussen ’n koord en die sirkel.'],
  ['What is the difference between congruent and similar?', 'Congruent: same shape and same size. Similar: same shape, but another size.', 'Wat is die verskil tussen kongruent en gelykvormig?', 'Kongruent: dieselfde vorm en grootte. Gelykvormig: dieselfde vorm, maar ’n ander grootte.']
]);

/* ───────── Term 2 ───────── */
deck(7, 'Common Fractions', 'Gewone Breuke', 2, [
  ['How do you make an equivalent fraction?', 'Multiply or divide the numerator and the denominator by the same number: 3/4 = 6/8.', 'Hoe maak jy ’n ekwivalente breuk?', 'Vermenigvuldig of deel die teller en die noemer met dieselfde getal: 3/4 = 6/8.'],
  ['Write 36/48 in simplest form.', '36/48 = 3/4 (divide both by 12)', 'Skryf 36/48 in eenvoudigste vorm.', '36/48 = 3/4 (deel albei deur 12)'],
  ['Write 2 3/4 as an improper fraction.', '11/4 (2 × 4 = 8, and 8 + 3 = 11)', 'Skryf 2 3/4 as ’n onegte breuk.', '11/4 (2 × 4 = 8, en 8 + 3 = 11)'],
  ['What do you need before you can add fractions?', 'A common denominator. Then add only the numerators.', 'Wat het jy nodig voordat jy breuke kan optel?', '’n Gemene noemer. Tel dan net die tellers op.'],
  ['1/3 + 1/4', '4/12 + 3/12 = 7/12', '1/3 + 1/4', '4/12 + 3/12 = 7/12'],
  ['2 3/4 + 1 1/2', '2 3/4 + 1 2/4 = 4 1/4', '2 3/4 + 1 1/2', '2 3/4 + 1 2/4 = 4 1/4'],
  ['How do you multiply two fractions?', 'Numerator × numerator and denominator × denominator. Then simplify.', 'Hoe vermenigvuldig jy twee breuke?', 'Teller × teller en noemer × noemer. Vereenvoudig dan.'],
  ['3/4 × 2/5', '3/4 × 2/5 = 6/20 = 3/10', '3/4 × 2/5', '3/4 × 2/5 = 6/20 = 3/10'],
  ['What is 4/5 of 20?', '20 ÷ 5 = 4 and 4 × 4 = 16', 'Wat is 4/5 van 20?', '20 ÷ 5 = 4 en 4 × 4 = 16'],
  ['How do you multiply mixed numbers?', 'First change them to improper fractions. 2 1/2 × 1 3/4 = 5/2 × 7/4 = 35/8 = 4 3/8', 'Hoe vermenigvuldig jy gemengde getalle?', 'Verander hulle eers na onegte breuke. 2 1/2 × 1 3/4 = 5/2 × 7/4 = 35/8 = 4 3/8']
]);
deck(8, 'Percentages', 'Persentasies', 2, [
  ['What does per cent mean?', 'Out of 100', 'Wat beteken persent?', 'Uit 100'],
  ['Write 35% as a decimal and as a fraction in simplest form.', '35% = 0,35 = 7/20', 'Skryf 35% as ’n desimaal en as ’n breuk in eenvoudigste vorm.', '35% = 0,35 = 7/20'],
  ['Write as percentages: 1/2, 1/4, 1/5 and 1/10.', '50%, 25%, 20% and 10%', 'Skryf as persentasies: 1/2, 1/4, 1/5 en 1/10.', '50%, 25%, 20% en 10%'],
  ['How do you find 10% and 1% of an amount?', '10%: divide by 10. 1%: divide by 100.', 'Hoe vind jy 10% en 1% van ’n bedrag?', '10%: deel deur 10. 1%: deel deur 100.'],
  ['What is 15% of R80?', '10% is R8 and 5% is R4. 8 + 4 = 12, so R12.', 'Wat is 15% van R80?', '10% is R8 en 5% is R4. 8 + 4 = 12, so R12.'],
  ['How do you write one amount as a percentage of another?', 'part ÷ whole × 100, with both in the same units', 'Hoe skryf jy een hoeveelheid as ’n persentasie van ’n ander?', 'deel ÷ geheel × 100, met albei in dieselfde eenhede'],
  ['You get 34 out of 40. What percentage is that?', '34 ÷ 40 × 100 = 85, so 85%', 'Jy kry 34 uit 40. Watter persentasie is dit?', '34 ÷ 40 × 100 = 85, so 85%'],
  ['How do you find a percentage increase or decrease?', 'change ÷ old amount × 100', 'Hoe vind jy ’n persentasie toename of afname?', 'verandering ÷ ou hoeveelheid × 100'],
  ['A price goes from R60 to R84. What is the percentage increase?', '84 − 60 = 24, and 24 ÷ 60 × 100 = 40, so 40%', '’n Prys gaan van R60 na R84. Wat is die persentasie toename?', '84 − 60 = 24, en 24 ÷ 60 × 100 = 40, so 40%']
]);
deck(9, 'Decimal Fractions', 'Desimale Breuke', 2, [
  ['What are the first three places after the comma?', 'Tenths, hundredths and thousandths', 'Wat is die eerste drie plekke ná die komma?', 'Tiendes, honderdstes en duisendstes'],
  ['What is the value of the 7 in 36,207?', '7 thousandths: 0,007', 'Wat is die waarde van die 7 in 36,207?', '7 duisendstes: 0,007'],
  ['Which is bigger: 0,4 or 0,389?', '0,4. Write 0,400 and 0,389, then compare.', 'Watter een is groter: 0,4 of 0,389?', '0,4. Skryf 0,400 en 0,389, en vergelyk dan.'],
  ['Round 4,273 off to 2 decimal places.', '4,27 (the next digit is 3)', 'Rond 4,273 tot 2 desimale plekke af.', '4,27 (die volgende syfer is 3)'],
  ['What is most important when you add or subtract decimals in columns?', 'Comma under comma. Fill empty places with zeros.', 'Wat is die belangrikste as jy desimale in kolomme optel of aftrek?', 'Komma onder komma. Vul leë plekke met nulle.'],
  ['1,2 − 0,385', '1,200 − 0,385 = 0,815', '1,2 − 0,385', '1,200 − 0,385 = 0,815'],
  ['How many decimal places does 0,15 × 0,3 have?', 'Three (two plus one): 0,15 × 0,3 = 0,045', 'Hoeveel desimale plekke het 0,15 × 0,3?', 'Drie (twee plus een): 0,15 × 0,3 = 0,045'],
  ['3,025 × 100', '3,025 × 100 = 302,5 (every digit moves two places bigger)', '3,025 × 100', '3,025 × 100 = 302,5 (elke syfer skuif twee plekke groter)'],
  ['42,5 ÷ 100', '42,5 ÷ 100 = 0,425', '42,5 ÷ 100', '42,5 ÷ 100 = 0,425'],
  ['7,5 ÷ 6', '7,5 ÷ 6 = 1,25. Check: 1,25 × 6 = 7,5', '7,5 ÷ 6', '7,5 ÷ 6 = 1,25. Toets: 1,25 × 6 = 7,5']
]);
deck(10, 'Functions and Relationships', 'Funksies en Verwantskappe', 2, [
  ['What are the input and the output of a flow diagram?', 'The input goes in on the left. The rule changes it into the output on the right.', 'Wat is die inset en die uitset van ’n vloeidiagram?', 'Die inset gaan links in. Die reël verander dit in die uitset regs.'],
  ['How do you find the input if you know the output?', 'Work backwards: use the inverse operations in the opposite order.', 'Hoe vind jy die inset as jy die uitset ken?', 'Werk terug: gebruik die omgekeerde bewerkings in die teenoorgestelde volgorde.'],
  ['y = 3x − 1. What is y if x = 5?', '3 × 5 − 1 = 14', 'y = 3x − 1. Wat is y as x = 5?', '3 × 5 − 1 = 14'],
  ['y = 3x − 1. What is x if y = 59?', '59 + 1 = 60 and 60 ÷ 3 = 20, so x is 20.', 'y = 3x − 1. Wat is x as y = 59?', '59 + 1 = 60 en 60 ÷ 3 = 20, so x is 20.'],
  ['When x grows by 1, y grows by 2. How does the rule start?', 'With 2 × x, so y = 2x + something', 'As x met 1 groei, groei y met 2. Hoe begin die reël?', 'Met 2 × x, so y = 2x + iets'],
  ['Find the rule: x = 1, 2, 3 gives y = 4, 6, 8.', 'y = 2x + 2', 'Vind die reël: x = 1, 2, 3 gee y = 4, 6, 8.', 'y = 2x + 2'],
  ['In which ways can you show one rule?', 'Words, a flow diagram, a table, a formula or a number sentence', 'Op watter maniere kan jy een reël wys?', 'Woorde, ’n vloeidiagram, ’n tabel, ’n formule of ’n getallesin'],
  ['Write as a formula: “add 5, then multiply by 2”.', 'y = 2 × (x + 5). The brackets are needed.', 'Skryf as ’n formule: “tel 5 by, vermenigvuldig dan met 2”.', 'y = 2 × (x + 5). Die hakies is nodig.']
]);
deck(11, 'Perimeter and Area', 'Omtrek en Oppervlakte', 2, [
  ['What is the difference between perimeter and area?', 'Perimeter is the distance around a shape (cm). Area is the surface inside it (cm²).', 'Wat is die verskil tussen omtrek en oppervlakte?', 'Omtrek is die afstand rondom ’n vorm (cm). Oppervlakte is die vlak binne-in (cm²).'],
  ['What is the formula for the perimeter of a rectangle?', 'P = 2 × (l + b)', 'Wat is die formule vir die omtrek van ’n reghoek?', 'P = 2 × (l + b)'],
  ['What is the formula for the area of a rectangle?', 'A = l × b', 'Wat is die formule vir die oppervlakte van ’n reghoek?', 'A = l × b'],
  ['What is the formula for the area of a triangle?', 'A = 1/2 × b × h, where h is the perpendicular height', 'Wat is die formule vir die oppervlakte van ’n driehoek?', 'A = 1/2 × b × h, waar h die loodregte hoogte is'],
  ['A triangle has a base of 12 cm and a height of 9 cm. What is its area?', '1/2 × 12 × 9 = 54, so 54 cm²', '’n Driehoek het ’n basis van 12 cm en ’n hoogte van 9 cm. Wat is sy oppervlakte?', '1/2 × 12 × 9 = 54, so 54 cm²'],
  ['How do you find the area of a composite shape?', 'Cut it into rectangles and triangles and add them, or take a part away.', 'Hoe vind jy die oppervlakte van ’n saamgestelde vorm?', 'Sny dit in reghoeke en driehoeke en tel hulle op, of trek ’n deel af.'],
  ['The perimeter of a square is 32 cm. How long is one side?', '32 ÷ 4 = 8, so 8 cm', 'Die omtrek van ’n vierkant is 32 cm. Hoe lank is een sy?', '32 ÷ 4 = 8, so 8 cm'],
  ['How many mm² are in 1 cm²?', '10 × 10 = 100', 'Hoeveel mm² is in 1 cm²?', '10 × 10 = 100'],
  ['How many cm² are in 1 m²?', '100 × 100 = 10 000', 'Hoeveel cm² is in 1 m²?', '100 × 100 = 10 000']
]);
deck(12, 'Surface Area and Volume', 'Buiteoppervlakte en Volume', 2, [
  ['What is the surface area of an object?', 'The area of all its faces together', 'Wat is die buiteoppervlakte van ’n voorwerp?', 'Die oppervlakte van al sy vlakke saam'],
  ['What is the formula for the surface area of a cube?', '6 × l² (six equal faces)', 'Wat is die formule vir die buiteoppervlakte van ’n kubus?', '6 × l² (ses gelyke vlakke)'],
  ['A cube has edges of 5 cm. What is its surface area?', '6 × 5² = 150, so 150 cm²', '’n Kubus het ribbes van 5 cm. Wat is sy buiteoppervlakte?', '6 × 5² = 150, so 150 cm²'],
  ['How do you find the surface area of a rectangular prism?', 'It has three pairs of equal faces. Add the three areas and multiply by 2.', 'Hoe vind jy die buiteoppervlakte van ’n reghoekige prisma?', 'Dit het drie pare gelyke vlakke. Tel die drie oppervlaktes op en vermenigvuldig met 2.'],
  ['What is the formula for the volume of any prism?', 'area of the base × height', 'Wat is die formule vir die volume van enige prisma?', 'oppervlakte van die basis × hoogte'],
  ['What is the volume of a box of 30 cm by 20 cm by 25 cm?', '30 × 20 × 25 = 15 000, so 15 000 cm³', 'Wat is die volume van ’n boks van 30 cm by 20 cm by 25 cm?', '30 × 20 × 25 = 15 000, so 15 000 cm³'],
  ['How many mm³ are in 1 cm³?', '10 × 10 × 10 = 1 000', 'Hoeveel mm³ is in 1 cm³?', '10 × 10 × 10 = 1 000'],
  ['How much water fits in 1 cm³, 1 000 cm³ and 1 m³?', '1 ml, 1 litre and 1 kl', 'Hoeveel water pas in 1 cm³, 1 000 cm³ en 1 m³?', '1 ml, 1 liter en 1 kl'],
  ['You double the edges of a cube. What happens to the surface area and the volume?', 'The surface area is 4 times as big and the volume is 8 times as big.', 'Jy verdubbel die ribbes van ’n kubus. Wat gebeur met die buiteoppervlakte en die volume?', 'Die buiteoppervlakte is 4 keer so groot en die volume is 8 keer so groot.']
]);

/* ───────── Term 3 ───────── */
deck(13, 'Numeric and Geometric Patterns', 'Numeriese en Meetkundige Patrone', 3, [
  ['What is a constant difference?', 'You add or subtract the same number every time, as in 3; 7; 11; 15.', 'Wat is ’n konstante verskil?', 'Jy tel elke keer dieselfde getal by of trek dit af, soos in 3; 7; 11; 15.'],
  ['What is a constant ratio?', 'You multiply by the same number every time, as in 2; 4; 8; 16.', 'Wat is ’n konstante verhouding?', 'Jy vermenigvuldig elke keer met dieselfde getal, soos in 2; 4; 8; 16.'],
  ['What comes next? 1; 2; 4; 7; 11; …', '16 (add 1, 2, 3, 4 and then 5)', 'Wat kom volgende? 1; 2; 4; 7; 11; …', '16 (tel 1, 2, 3, 4 en dan 5 by)'],
  ['What is the rule for 4; 7; 10; 13; …?', 'term = 3 × n + 1. The terms go up by 3, and 3 × 1 + 1 = 4.', 'Wat is die reël vir 4; 7; 10; 13; …?', 'term = 3 × n + 1. Die terme gaan met 3 op, en 3 × 1 + 1 = 4.'],
  ['Term = 3n + 1. What is the 100th term?', '3 × 100 + 1 = 301', 'Term = 3n + 1. Wat is die 100ste term?', '3 × 100 + 1 = 301'],
  ['What is the 12th square number?', '12 × 12 = 144', 'Wat is die 12de vierkantsgetal?', '12 × 12 = 144'],
  ['What is the rule for 1; 8; 27; 64; …?', 'term = n × n × n, or n³', 'Wat is die reël vir 1; 8; 27; 64; …?', 'term = n × n × n, of n³'],
  ['How do you find the rule of a pattern of figures?', 'Count the parts of figures 1, 2 and 3. See what is added every time, then link it to the figure number.', 'Hoe vind jy die reël van ’n patroon van figure?', 'Tel die dele van figure 1, 2 en 3. Kyk wat elke keer bykom, en verbind dit dan met die figuurnommer.']
]);
deck(14, 'Algebraic Expressions and Number Sentences', 'Algebraïese Uitdrukkings en Getallesinne', 3, [
  ['What is a variable?', 'A letter for a number that can change or that you do not know yet.', 'Wat is ’n veranderlike?', '’n Letter vir ’n getal wat kan verander of wat jy nog nie ken nie.'],
  ['What is a constant?', 'A number that stays the same, such as the 1 in 3n + 1.', 'Wat is ’n konstante?', '’n Getal wat dieselfde bly, soos die 1 in 3n + 1.'],
  ['What does 5n mean?', '5 × n', 'Wat beteken 5n?', '5 × n'],
  ['Write as an expression: 7 less than x.', 'x − 7. Be careful: it is not 7 − x.', 'Skryf as ’n uitdrukking: 7 minder as x.', 'x − 7. Pasop: dit is nie 7 − x nie.'],
  ['What is 3a + 2b if a = 5 and b = 4?', '3 × 5 + 2 × 4 = 15 + 8 = 23', 'Wat is 3a + 2b as a = 5 en b = 4?', '3 × 5 + 2 × 4 = 15 + 8 = 23'],
  ['What is the difference between an expression and a formula?', 'An expression has no equal sign. A formula has one.', 'Wat is die verskil tussen ’n uitdrukking en ’n formule?', '’n Uitdrukking het nie ’n gelykaanteken nie. ’n Formule het een.'],
  ['Solve 3x + 5 = 26.', 'Something plus 5 is 26, so 3x is 21. Then x is 7.', 'Los 3x + 5 = 26 op.', 'Iets plus 5 is 26, so 3x is 21. Dan is x 7.'],
  ['What is trial and improvement?', 'Try a number, see if the answer is too big or too small, and try a better one.', 'Wat is probeer en verbeter?', 'Probeer ’n getal, kyk of die antwoord te groot of te klein is, en probeer ’n beter een.'],
  ['Three ice creams and a drink of R12 cost R87 together. Write a number sentence.', '3x + 12 = 87, where x is the price of one ice cream', 'Drie roomyse en ’n koeldrank van R12 kos saam R87. Skryf ’n getallesin.', '3x + 12 = 87, waar x die prys van een roomys is']
]);
deck(15, 'Graphs', 'Grafieke', 3, [
  ['Which quantity usually goes on the horizontal axis?', 'The one that the other depends on, such as time.', 'Watter hoeveelheid kom gewoonlik op die horisontale as?', 'Die een waarvan die ander afhang, soos tyd.'],
  ['What do increasing, decreasing and constant mean?', 'Read from left to right: the line goes up, goes down or stays level.', 'Wat beteken stygend, dalend en konstant?', 'Lees van links na regs: die lyn gaan op, gaan af of bly gelyk.'],
  ['What does a level line on a distance–time graph mean?', 'The distance does not change: you have stopped.', 'Wat beteken ’n gelyk lyn op ’n afstand-tyd-grafiek?', 'Die afstand verander nie: jy het gestop.'],
  ['What does a steep line mean?', 'The quantity changes fast.', 'Wat beteken ’n steil lyn?', 'Die hoeveelheid verander vinnig.'],
  ['What is a linear graph?', 'A straight line. The quantity changes by the same amount every time.', 'Wat is ’n lineêre grafiek?', '’n Reguit lyn. Die hoeveelheid verander elke keer ewe veel.'],
  ['What is a non-linear graph?', 'A curve. The change gets bigger or smaller.', 'Wat is ’n nie-lineêre grafiek?', '’n Kurwe. Die verandering word groter of kleiner.'],
  ['What are the steps to sketch a graph from a story?', 'Draw and name the axes, decide where it starts, draw one part for every part of the story, then check.', 'Wat is die stappe om ’n grafiek uit ’n storie te skets?', 'Teken die asse en gee hulle name, besluit waar dit begin, teken een deel vir elke deel van die storie, en toets dan.']
]);
deck(16, 'Transformation Geometry', 'Transformasiemeetkunde', 3, [
  ['What is a translation?', 'Every point slides the same distance in the same direction.', 'Wat is ’n translasie?', 'Elke punt skuif ewe ver in dieselfde rigting.'],
  ['What is a reflection?', 'Every point goes straight across the line of reflection, and is equally far from it on the other side.', 'Wat is ’n refleksie?', 'Elke punt gaan reguit oor die refleksielyn, en is ewe ver daarvan aan die ander kant.'],
  ['What is a rotation?', 'A turn about a point. Every point stays equally far from it.', 'Wat is ’n rotasie?', '’n Draai om ’n punt. Elke punt bly ewe ver daarvan af.'],
  ['What do we call the shape after a transformation?', 'The image. The image of A is A′.', 'Wat noem ons die vorm ná ’n transformasie?', 'Die beeld. Die beeld van A is A′.'],
  ['After which transformations is the image congruent?', 'Translation, reflection and rotation', 'Ná watter transformasies is die beeld kongruent?', 'Translasie, refleksie en rotasie'],
  ['How many lines of symmetry does a rectangle have, and a square?', 'A rectangle has 2 and a square has 4.', 'Hoeveel simmetrielyne het ’n reghoek, en ’n vierkant?', '’n Reghoek het 2 en ’n vierkant het 4.'],
  ['How do you work out a scale factor?', 'new length ÷ old length', 'Hoe bereken jy ’n skaalfaktor?', 'nuwe lengte ÷ ou lengte'],
  ['A side of 3 cm becomes 6 cm. What is the scale factor?', '6 ÷ 3 = 2, an enlargement', '’n Sy van 3 cm word 6 cm. Wat is die skaalfaktor?', '6 ÷ 3 = 2, ’n vergroting'],
  ['What stays the same when you enlarge a shape?', 'The angles and the shape. The two shapes are similar, not congruent.', 'Wat bly dieselfde as jy ’n vorm vergroot?', 'Die hoeke en die vorm. Die twee vorms is gelykvormig, nie kongruent nie.']
]);
deck(17, '3-D Objects', '3D-voorwerpe', 3, [
  ['What is a polyhedron?', 'A 3-D object with only flat faces. Every face is a polygon.', 'Wat is ’n veelvlak?', '’n 3D-voorwerp met net plat vlakke. Elke vlak is ’n veelhoek.'],
  ['What is the difference between a prism and a pyramid?', 'A prism has two equal, parallel bases. A pyramid has one base and its other faces meet in one point.', 'Wat is die verskil tussen ’n prisma en ’n piramide?', '’n Prisma het twee gelyke, ewewydige basisse. ’n Piramide het een basis en sy ander vlakke ontmoet in een punt.'],
  ['Why is a cylinder not a polyhedron?', 'It has a curved surface.', 'Hoekom is ’n silinder nie ’n veelvlak nie?', 'Dit het ’n geboë oppervlak.'],
  ['How many faces, vertices and edges does a cube have?', '6 faces, 8 vertices and 12 edges', 'Hoeveel vlakke, hoekpunte en ribbes het ’n kubus?', '6 vlakke, 8 hoekpunte en 12 ribbes'],
  ['How many faces, vertices and edges does a triangular prism have?', '5 faces, 6 vertices and 9 edges', 'Hoeveel vlakke, hoekpunte en ribbes het ’n driehoekige prisma?', '5 vlakke, 6 hoekpunte en 9 ribbes'],
  ['How many faces, vertices and edges does a square pyramid have?', '5 faces, 5 vertices and 8 edges', 'Hoeveel vlakke, hoekpunte en ribbes het ’n vierkantige piramide?', '5 vlakke, 5 hoekpunte en 8 ribbes'],
  ['What is a net?', 'A flat shape that you can fold up into a 3-D object.', 'Wat is ’n net?', '’n Plat vorm wat jy in ’n 3D-voorwerp kan opvou.'],
  ['Which faces do you see in the net of a triangular prism?', 'Two triangles and three rectangles', 'Watter vlakke sien jy in die net van ’n driehoekige prisma?', 'Twee driehoeke en drie reghoeke']
]);

/* ───────── Term 4 ───────── */
deck(18, 'Integers', 'Heelgetalle (Positief en Negatief)', 4, [
  ['What are integers?', 'The whole numbers and their opposites: … −2; −1; 0; 1; 2 …', 'Wat is heelgetalle?', 'Die telgetalle, nul en hulle teenoorgesteldes: … −2; −1; 0; 1; 2 …'],
  ['What is the opposite (additive inverse) of −9?', '9, because −9 + 9 = 0', 'Wat is die teenoorgestelde (additiewe inverse) van −9?', '9, want −9 + 9 = 0'],
  ['Which is smaller: −7 or −3?', '−7. It is further to the left on the number line.', 'Watter een is kleiner: −7 of −3?', '−7. Dit is verder links op die getallelyn.'],
  ['How do you add two negative numbers?', 'Add the numbers and keep the sign: −20 + (−35) = −55', 'Hoe tel jy twee negatiewe getalle op?', 'Tel die getalle op en hou die teken: −20 + (−35) = −55'],
  ['How do you add a positive and a negative number?', 'Find the difference. The number further from 0 gives the sign: −60 + 25 = −35', 'Hoe tel jy ’n positiewe en ’n negatiewe getal op?', 'Vind die verskil. Die getal verder van 0 af gee die teken: −60 + 25 = −35'],
  ['How do you subtract an integer?', 'Add its opposite.', 'Hoe trek jy ’n heelgetal af?', 'Tel sy teenoorgestelde by.'],
  ['7 − (−4)', '7 + 4 = 11', '7 − (−4)', '7 + 4 = 11'],
  ['−7 − 4', '−7 + (−4) = −11', '−7 − 4', '−7 + (−4) = −11'],
  ['−7 − (−4)', '−7 + 4 = −3', '−7 − (−4)', '−7 + 4 = −3'],
  ['Work out smartly: 64 + (−18) + (−64)', '−18. The opposites 64 and −64 make 0.', 'Bereken slim: 64 + (−18) + (−64)', '−18. Die teenoorgesteldes 64 en −64 maak 0.'],
  ['The highest temperature is 14 °C and the lowest is −5 °C. What is the difference?', '14 − (−5) = 19, so 19 degrees', 'Die hoogste temperatuur is 14 °C en die laagste is −5 °C. Wat is die verskil?', '14 − (−5) = 19, so 19 grade']
]);
deck(19, 'Patterns and Algebra with Integers', 'Patrone en Algebra met Negatiewe Getalle', 4, [
  ['What is the next term? 8; 5; 2; −1; …', '−4 (subtract 3 every time)', 'Wat is die volgende term? 8; 5; 2; −1; …', '−4 (trek elke keer 3 af)'],
  ['How do you find the constant difference?', 'Subtract the term before from a term. In −14; −9; −4 it is −9 − (−14) = 5', 'Hoe vind jy die konstante verskil?', 'Trek die vorige term van ’n term af. In −14; −9; −4 is dit −9 − (−14) = 5'],
  ['Term = 10 − 3n. What is term 20?', '10 − 3 × 20 = 10 − 60 = −50', 'Term = 10 − 3n. Wat is term 20?', '10 − 3 × 20 = 10 − 60 = −50'],
  ['y = x − 8. What is y if x = −4?', '−4 − 8 = −12', 'y = x − 8. Wat is y as x = −4?', '−4 − 8 = −12'],
  ['y = x + 12 and the output is 5. What is the input?', '5 − 12 = −7', 'y = x + 12 en die uitset is 5. Wat is die inset?', '5 − 12 = −7'],
  ['What must you do when you put a negative number in an expression?', 'Write it in brackets.', 'Wat moet jy doen as jy ’n negatiewe getal in ’n uitdrukking sit?', 'Skryf dit in hakies.'],
  ['What is a − b if a = −3 and b = −8?', '−3 − (−8) = −3 + 8 = 5', 'Wat is a − b as a = −3 en b = −8?', '−3 − (−8) = −3 + 8 = 5'],
  ['Solve x + 9 = 2.', 'x is −7, because −7 + 9 = 2', 'Los x + 9 = 2 op.', 'x is −7, want −7 + 9 = 2'],
  ['Solve 3 − x = 8.', 'x is −5, because 3 − (−5) = 8', 'Los 3 − x = 8 op.', 'x is −5, want 3 − (−5) = 8']
]);
deck(20, 'Data Handling', 'Datahantering', 4, [
  ['What is the difference between a population and a sample?', 'The population is everyone you want to know about. The sample is the part you really ask.', 'Wat is die verskil tussen ’n populasie en ’n steekproef?', 'Die populasie is almal oor wie jy iets wil weet. Die steekproef is die deel wat jy regtig vra.'],
  ['When is a sample biased?', 'When not everybody has the same chance to be chosen.', 'Wanneer is ’n steekproef bevooroordeeld?', 'Wanneer nie almal dieselfde kans het om gekies te word nie.'],
  ['What does 2 | 7 mean in a stem-and-leaf display?', '27. The stem is the tens and the leaf is the units.', 'Wat beteken 2 | 7 in ’n stam-en-blaar-diagram?', '27. Die stam is die tiene en die blaar is die ene.'],
  ['How do you work out the mean?', 'Add all the numbers and divide by how many there are.', 'Hoe bereken jy die gemiddelde?', 'Tel al die getalle op en deel deur hoeveel daar is.'],
  ['What is the median?', 'The middle number when the data is in order. With two in the middle, take the number halfway between them.', 'Wat is die mediaan?', 'Die middelste getal as die data in volgorde is. Met twee in die middel, neem die getal halfpad tussen hulle.'],
  ['What is the mode?', 'The number that comes most often.', 'Wat is die modus?', 'Die getal wat die meeste voorkom.'],
  ['What is the range?', 'biggest − smallest. It shows how spread out the data is.', 'Wat is die variasiewydte?', 'grootste − kleinste. Dit wys hoe versprei die data is.'],
  ['Which average is best if one number is much bigger than the rest?', 'The median. One big number pulls the mean up.', 'Watter een is die beste as een getal baie groter as die res is?', 'Die mediaan. Een groot getal trek die gemiddelde op.'],
  ['What is the difference between a bar graph and a histogram?', 'A bar graph shows categories, with gaps. A histogram shows numbers in intervals, and its bars touch.', 'Wat is die verskil tussen ’n staafgrafiek en ’n histogram?', '’n Staafgrafiek wys kategorieë, met gapings. ’n Histogram wys getalle in intervalle, en sy stawe raak.'],
  ['What do all the sectors of a pie chart make together?', '100%', 'Hoeveel maak al die sektore van ’n sirkelgrafiek saam?', '100%'],
  ['How can a bar graph mislead you?', 'If the axis does not start at 0, a small difference looks big.', 'Hoe kan ’n staafgrafiek jou mislei?', 'As die as nie by 0 begin nie, lyk ’n klein verskil groot.']
]);
deck(21, 'Probability', 'Waarskynlikheid', 4, [
  ['What is an outcome?', 'One possible result of an experiment. A die has 6 outcomes.', 'Wat is ’n uitkoms?', 'Een moontlike resultaat van ’n eksperiment. ’n Dobbelsteen het 6 uitkomste.'],
  ['What does equally likely mean?', 'Every outcome has the same chance.', 'Wat beteken ewe waarskynlik?', 'Elke uitkoms het dieselfde kans.'],
  ['How do you work out a probability?', 'number of favourable outcomes ÷ number of possible outcomes', 'Hoe bereken jy ’n waarskynlikheid?', 'getal gunstige uitkomste ÷ getal moontlike uitkomste'],
  ['What is the probability of an even number on a die?', '3/6 = 1/2 = 50%', 'Wat is die waarskynlikheid van ’n ewe getal op ’n dobbelsteen?', '3/6 = 1/2 = 50%'],
  ['What do the probabilities 0 and 1 mean?', '0: impossible. 1: certain.', 'Wat beteken die waarskynlikhede 0 en 1?', '0: onmoontlik. 1: seker.'],
  ['The probability of rain is 20%. What is the probability of no rain?', '100 − 20 = 80, so 80%', 'Die waarskynlikheid van reën is 20%. Wat is die waarskynlikheid van geen reën?', '100 − 20 = 80, so 80%'],
  ['A bag has 3 orange, 5 blue and 2 green buttons. What is the probability of blue?', '5/10 = 1/2', '’n Sak het 3 oranje, 5 blou en 2 groen knope. Wat is die waarskynlikheid van blou?', '5/10 = 1/2'],
  ['You throw a die 60 times. How many threes do you expect?', '60 ÷ 6 = 10, but you may get a few more or fewer.', 'Jy gooi ’n dobbelsteen 60 keer. Hoeveel drieë verwag jy?', '60 ÷ 6 = 10, maar jy kan ’n paar meer of minder kry.'],
  ['When does the result of an experiment come closest to the probability?', 'Usually when you do many trials.', 'Wanneer kom die resultaat van ’n eksperiment die naaste aan die waarskynlikheid?', 'Gewoonlik wanneer jy baie probeerslae doen.'],
  ['You threw heads five times in a row. What is the probability of heads now?', 'Still 1/2. A coin has no memory.', 'Jy het vyf keer na mekaar kop gegooi. Wat is die waarskynlikheid van kop nou?', 'Steeds 1/2. ’n Munt onthou niks nie.']
]);

const id = 'math-magician-gr7', file = id + '.json';
fs.writeFileSync(path.join(OUT, file), JSON.stringify({ id, decks: D }, null, 1) + '\n');
const mf = path.join(OUT, 'manifest.json'), man = JSON.parse(fs.readFileSync(mf, 'utf8')), maths = { en: 'Mathematics', af: 'Wiskunde' };
const entry = { id, file, path: 'math-magician/gr7', grade: 7, subject: maths, part: maths };
const i = man.groups.findIndex(g => g.id === id);
// Grade 7 Maths sits just before Grade 7 Natural Sciences in the subject list
if (i >= 0) man.groups[i] = entry; else { const at = man.groups.findIndex(g => g.grade === 7); man.groups.splice(at < 0 ? man.groups.length : at, 0, entry); }
fs.writeFileSync(mf, JSON.stringify(man, null, 2) + '\n');
console.log('wrote', file + ':', D.length, 'decks,', D.reduce((a, d) => a + d.cards.length, 0), 'cards,', S.sums, 'sums checked');
