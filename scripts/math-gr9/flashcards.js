// Memory Mirror flashcards for Grade 9 Mathematics (one deck per Math Magician chapter, EN + AF).
// Run: node scripts/math-gr9/flashcards.js   (writes assets/memory-mirror/math-magician-gr9.json and its manifest entry)
// Card: [question EN, answer EN, question AF, answer AF]. The rules and the checks are in scripts/math-gr7/deck-kit.js.
const { deck, write } = require('../math-gr7/deck-kit.js')(9);

/* ───────── Term 1 ───────── */
deck(1, 'Number Systems, Ratios, Rates and Financial Maths', 'Getallestelsels, Verhoudings, Tempo’s en Finansiële Wiskunde', 1, [
  ['What is a rational number?', 'A number that can be written as a fraction of two integers (the denominator is not 0). Terminating and recurring decimals are rational.', 'Wat is ’n rasionale getal?', '’n Getal wat as ’n breuk van twee heelgetalle geskryf kan word (die noemer is nie 0 nie). Eindigende en herhalende desimale is rasionaal.'],
  ['Give two examples of irrational numbers.', '√2 and π. Their decimals never end and never repeat.', 'Gee twee voorbeelde van irrasionale getalle.', '√2 en π. Hulle desimale eindig nooit en herhaal nooit.'],
  ['How do you find the HCF and the LCM from prime factors?', 'HCF: the shared primes with their lowest powers. LCM: all the primes with their highest powers.', 'Hoe vind jy die GGD en die KGV uit priemfaktore?', 'GGD: die gemene priemgetalle met hulle laagste magte. KGV: al die priemgetalle met hulle hoogste magte.'],
  ['84 = 2² × 3 × 7 and 120 = 2³ × 3 × 5. What are the HCF and the LCM?', 'HCF = 2² × 3 = 12 and LCM = 2³ × 3 × 5 × 7 = 840', '84 = 2² × 3 × 7 en 120 = 2³ × 3 × 5. Wat is die GGD en die KGV?', 'GGD = 2² × 3 = 12 en KGV = 2³ × 3 × 5 × 7 = 840'],
  ['What stays the same in direct proportion? And in inverse proportion?', 'Direct: the ratio y ÷ x. Inverse: the product x × y.', 'Wat bly dieselfde in direkte eweredigheid? En in omgekeerde eweredigheid?', 'Direk: die verhouding y ÷ x. Omgekeerd: die produk x × y.'],
  ['6 workers build a wall in 10 days. How long do 4 workers take?', 'Inverse proportion: 6 × 10 = 60 worker-days, and 60 ÷ 4 = 15, so 15 days', '6 werkers bou ’n muur in 10 dae. Hoe lank neem 4 werkers?', 'Omgekeerde eweredigheid: 6 × 10 = 60 werkerdae, en 60 ÷ 4 = 15, dus 15 dae'],
  ['What are the formulas for simple interest and compound interest?', 'Simple: I = P × i × n. Compound: A = P(1 + i)ⁿ.', 'Wat is die formules vir enkelvoudige en saamgestelde rente?', 'Enkelvoudig: I = P × i × n. Saamgesteld: A = P(1 + i)ⁿ.'],
  ['R10 000 is invested at 9% compound interest per year for 2 years. What is it worth?', '10 000 × 1,09² = 11 881, so R11 881', 'R10 000 word teen 9% saamgestelde rente per jaar vir 2 jaar belê. Wat is dit dan werd?', '10 000 × 1,09² = 11 881, dus R11 881'],
  ['How do you work out the total hire purchase price?', 'Deposit + (monthly instalment × number of months). This minus the cash price is the interest.', 'Hoe bereken jy die totale huurkoopprys?', 'Deposito + (maandelikse paaiement × aantal maande). Dit minus die kontantprys is die rente.'],
  ['$1 costs R18,50. How do you change dollars to rand, and rand to dollars?', 'Dollars to rand: multiply by 18,50. Rand to dollars: divide by 18,50.', '$1 kos R18,50. Hoe skakel jy dollar na rand om, en rand na dollar?', 'Dollar na rand: vermenigvuldig met 18,50. Rand na dollar: deel deur 18,50.'],
]);
deck(2, 'Integers', 'Heelgetalle', 1, [
  ['Work out −4 − (−7).', '−4 + 7 = 3. Subtracting a negative is the same as adding.', 'Bereken −4 − (−7).', '−4 + 7 = 3. Om ’n negatiewe getal af te trek, is dieselfde as optel.'],
  ['Work out (−6) × (−5) and (−36) ÷ 4.', '30 and −9. Same signs give a positive answer, different signs a negative answer.', 'Bereken (−6) × (−5) en (−36) ÷ 4.', '30 en −9. Dieselfde tekens gee ’n positiewe antwoord, verskillende tekens ’n negatiewe antwoord.'],
  ['Why is −3² not the same as (−3)²?', 'In −3² only the 3 is squared: −9. In (−3)² the minus is squared as well: 9.', 'Hoekom is −3² nie dieselfde as (−3)² nie?', 'In −3² word net die 3 gekwadreer: −9. In (−3)² word die minus ook gekwadreer: 9.'],
  ['What is the additive inverse of 7? And the multiplicative inverse of −4?', '−7, because 7 + (−7) = 0. And −1/4, because −4 × (−1/4) = 1', 'Wat is die additiewe inverse van 7? En die multiplikatiewe inverse van −4?', '−7, want 7 + (−7) = 0. En −1/4, want −4 × (−1/4) = 1'],
  ['Which of √(−16) and ∛(−27) is a real number?', '∛(−27) = −3. No real number has a square of −16, so √(−16) is not real.', 'Watter een van √(−16) en ∛(−27) is ’n reële getal?', '∛(−27) = −3. Geen reële getal het ’n kwadraat van −16 nie, dus is √(−16) nie reëel nie.'],
  ['Use the distributive property to work out −3(4 − 10).', '−12 + 30 = 18', 'Gebruik die distributiewe eienskap om −3(4 − 10) te bereken.', '−12 + 30 = 18'],
  ['A bank balance is −R250. R600 is paid in and then R480 is paid out. What is the balance?', '−250 + 600 − 480 = −130, so −R130', '’n Banksaldo is −R250. R600 word inbetaal en dan word R480 uitbetaal. Wat is die saldo?', '−250 + 600 − 480 = −130, dus −R130'],
  ['How do you find the difference between −3 °C and 5 °C?', 'Highest minus lowest: 5 − (−3) = 8, so 8 °C', 'Hoe vind jy die verskil tussen −3 °C en 5 °C?', 'Hoogste minus laagste: 5 − (−3) = 8, dus 8 °C'],
  ['Work out 5 − 2 × (−3)².', '5 − 2 × 9 = 5 − 18 = −13. Powers first, then ×, then −.', 'Bereken 5 − 2 × (−3)².', '5 − 2 × 9 = 5 − 18 = −13. Eers magte, dan ×, dan −.'],
]);
deck(3, 'Common and Decimal Fractions', 'Gewone en Desimale Breuke', 1, [
  ['Work out 3/4 + 5/6.', '9/12 + 10/12 = 19/12 = 1 7/12', 'Bereken 3/4 + 5/6.', '9/12 + 10/12 = 19/12 = 1 7/12'],
  ['Work out 2 1/3 × 1 1/2.', '7/3 × 3/2 = 7/2 = 3 1/2', 'Bereken 2 1/3 × 1 1/2.', '7/3 × 3/2 = 7/2 = 3 1/2'],
  ['Work out 3/4 ÷ 9/8.', '3/4 × 8/9 = 24/36 = 2/3. Turn only the second fraction upside down.', 'Bereken 3/4 ÷ 9/8.', '3/4 × 8/9 = 24/36 = 2/3. Draai net die tweede breuk om.'],
  ['How do you change a fraction to a decimal?', 'Divide the numerator by the denominator: 5 ÷ 8 = 0,625', 'Hoe skryf jy ’n breuk as ’n desimale breuk?', 'Deel die teller deur die noemer: 5 ÷ 8 = 0,625'],
  ['How do you change the recurring decimal 0,777… to a fraction?', 'Let x = 0,777… Then 10x = 7,777…, so 9x = 7 and x = 7/9', 'Hoe skryf jy die herhalende desimaal 0,777… as ’n breuk?', 'Laat x = 0,777… Dan is 10x = 7,777…, dus 9x = 7 en x = 7/9'],
  ['What is √(2 1/4)?', 'Change to an improper fraction first: √(9/4), which is 3/2 = 1 1/2', 'Wat is √(2 1/4)?', 'Skryf dit eers as ’n onegte breuk: √(9/4), wat 3/2 = 1 1/2 is'],
  ['What is 0,3²? And √0,16?', '0,3 × 0,3 = 0,09 and √0,16 = 0,4', 'Wat is 0,3²? En √0,16?', '0,3 × 0,3 = 0,09 en √0,16 = 0,4'],
  ['Write 18 as a percentage of 24.', '18 ÷ 24 × 100 = 75, so 75%', 'Skryf 18 as ’n persentasie van 24.', '18 ÷ 24 × 100 = 75, dus 75%'],
  ['A school had 1 250 learners and now has 1 100. What is the percentage change?', '−150 ÷ 1 250 × 100 = −12, so a decrease of 12%. Divide by the original number.', '’n Skool het 1 250 leerders gehad en het nou 1 100. Wat is die persentasieverandering?', '−150 ÷ 1 250 × 100 = −12, dus ’n afname van 12%. Deel deur die oorspronklike getal.'],
]);
deck(4, 'Exponents', 'Eksponente', 1, [
  ['What do you do with the exponents when you multiply? When you divide? And with a power of a power?', 'Multiply: add them. Divide: subtract them. Power of a power: multiply them.', 'Wat doen jy met die eksponente wanneer jy vermenigvuldig? Wanneer jy deel? En met ’n mag van ’n mag?', 'Vermenigvuldig: tel hulle op. Deel: trek hulle af. Mag van ’n mag: vermenigvuldig hulle.'],
  ['Can you simplify x³ × y⁵?', 'No. The bases are different, so the laws do not apply.', 'Kan jy x³ × y⁵ vereenvoudig?', 'Nee. Die grondtalle verskil, dus geld die wette nie.'],
  ['What does a negative exponent mean?', 'One over the positive power: 3⁻² = 1/3², which is 1/9', 'Wat beteken ’n negatiewe eksponent?', 'Een oor die positiewe mag: 3⁻² = 1/3², wat 1/9 is'],
  ['Work out (2/3)⁻².', 'Turn the fraction upside down: (3/2)², which is 9/4', 'Bereken (2/3)⁻².', 'Draai die breuk om: (3/2)², wat 9/4 is'],
  ['Simplify (2x²)³.', '8x⁶. The exponent belongs to the 2 as well.', 'Vereenvoudig (2x²)³.', '8x⁶. Die eksponent geld vir die 2 ook.'],
  ['What is the difference between (5x)⁰ and 5x⁰?', '(5x)⁰ = 1, but 5x⁰ = 5 × 1 = 5, because the exponent belongs to the x only', 'Wat is die verskil tussen (5x)⁰ en 5x⁰?', '(5x)⁰ = 1, maar 5x⁰ = 5 × 1 = 5, want die eksponent geld net vir die x'],
  ['Solve 3ˣ = 81.', 'Write both sides with the same base: 81 = 3⁴, so x = 4', 'Los op: 3ˣ = 81', 'Skryf albei kante met dieselfde grondtal: 81 = 3⁴, dus x = 4'],
  ['Write 0,00047 in scientific notation.', '4,7 × 10⁻⁴. A small number has a negative exponent.', 'Skryf 0,00047 in wetenskaplike notasie.', '4,7 × 10⁻⁴. ’n Klein getal het ’n negatiewe eksponent.'],
  ['Work out (8 × 10⁵) ÷ (2 × 10²).', '4 × 10³. Divide the numbers and subtract the exponents.', 'Bereken (8 × 10⁵) ÷ (2 × 10²).', '4 × 10³. Deel die getalle en trek die eksponente af.'],
  ['Which is greater: 3,2 × 10⁵ or 9,8 × 10⁴?', '3,2 × 10⁵. Compare the powers of 10 first.', 'Watter een is groter: 3,2 × 10⁵ of 9,8 × 10⁴?', '3,2 × 10⁵. Vergelyk eers die magte van 10.'],
]);
deck(5, 'Numeric and Geometric Patterns', 'Numeriese en Geometriese Patrone', 1, [
  ['How do you find the general term of a pattern with a constant difference?', 'The difference d goes in front of n: Tₙ = dn + c. Use the first term to find c.', 'Hoe vind jy die algemene term van ’n patroon met ’n konstante verskil?', 'Die verskil d kom voor n: Tₙ = dn + c. Gebruik die eerste term om c te vind.'],
  ['What is the general term of 5; 8; 11; 14; …?', 'The difference is 3 and 3 × 1 + 2 = 5, so Tₙ = 3n + 2', 'Wat is die algemene term van 5; 8; 11; 14; …?', 'Die verskil is 3 en 3 × 1 + 2 = 5, dus Tₙ = 3n + 2'],
  ['Is 50 a term of Tₙ = 3n + 2?', 'Yes. 3n + 2 = 50 gives n = 16, which is a whole number. It is the 16th term.', 'Is 50 ’n term van Tₙ = 3n + 2?', 'Ja. 3n + 2 = 50 gee n = 16, wat ’n heelgetal is. Dit is die 16de term.'],
  ['When is a number not a term of a pattern?', 'When the n that you solve for is not a positive whole number', 'Wanneer is ’n getal nie ’n term van ’n patroon nie?', 'Wanneer die n wat jy kry nie ’n positiewe heelgetal is nie'],
  ['How do you find the constant ratio?', 'Divide any term by the term before it: r = T₂ ÷ T₁', 'Hoe vind jy die konstante verhouding?', 'Deel enige term deur die term voor dit: r = T₂ ÷ T₁'],
  ['What is the general term of a pattern with first term a and constant ratio r?', 'Tₙ = a × rⁿ⁻¹', 'Wat is die algemene term van ’n patroon met eerste term a en konstante verhouding r?', 'Tₙ = a × rⁿ⁻¹'],
  ['The pattern is 3; 6; 12; 24; … What is the 8th term?', 'The ratio is 2, so T₈ is 3 × 2⁷. That is 3 × 128 = 384', 'Die patroon is 3; 6; 12; 24; … Wat is die 8ste term?', 'Die verhouding is 2, dus is T₈ gelyk aan 3 × 2⁷. Dit is 3 × 128 = 384'],
  ['How do you see whether a pattern has a constant difference or a constant ratio?', 'Subtract terms next to each other. If the differences are not equal, divide them.', 'Hoe sien jy of ’n patroon ’n konstante verskil of ’n konstante verhouding het?', 'Trek terme langs mekaar af. As die verskille nie gelyk is nie, deel hulle.'],
  ['What is the general term of 1; 4; 9; 16; …?', 'Tₙ = n². These are the square numbers.', 'Wat is die algemene term van 1; 4; 9; 16; …?', 'Tₙ = n². Dit is die kwadraatgetalle.'],
]);
deck(6, 'Functions and Relationships', 'Funksies en Verwantskappe', 1, [
  ['What is a function?', 'A rule that gives exactly one output for every input', 'Wat is ’n funksie?', '’n Reël wat presies een uitvoer vir elke toevoer gee'],
  ['f(x) = 3x − 1. What is f(−2)?', '3 × (−2) − 1 = −7', 'f(x) = 3x − 1. Wat is f(−2)?', '3 × (−2) − 1 = −7'],
  ['f(x) = 2x + 5. For which x is f(x) = 17?', '2x + 5 = 17, so 2x = 12 and x = 6', 'f(x) = 2x + 5. Vir watter x is f(x) = 17?', '2x + 5 = 17, dus 2x = 12 en x = 6'],
  ['In which five ways can you describe the same relationship?', 'In words, with a flow diagram, a table, a formula or a graph', 'Op watter vyf maniere kan jy dieselfde verwantskap beskryf?', 'In woorde, met ’n vloeidiagram, ’n tabel, ’n formule of ’n grafiek'],
  ['How do you find m and c in y = mx + c from a table?', 'm is the change in y when x goes up by 1. c is the value of y when x = 0.', 'Hoe vind jy m en c in y = mx + c uit ’n tabel?', 'm is die verandering in y wanneer x met 1 opgaan. c is die waarde van y wanneer x = 0.'],
  ['x is 0; 1; 2; 3 and y is 3; 5; 7; 9. What is the formula?', 'y goes up by 2 and y = 3 when x = 0, so y = 2x + 3', 'x is 0; 1; 2; 3 en y is 3; 5; 7; 9. Wat is die formule?', 'y gaan met 2 op en y = 3 wanneer x = 0, dus y = 2x + 3'],
  ['What do the graphs of y = 2x + 3, y = x² and y = 6/x look like?', 'A straight line, a U-shaped curve (parabola) and two separate curves (hyperbola)', 'Hoe lyk die grafieke van y = 2x + 3, y = x² en y = 6/x?', '’n Reguit lyn, ’n U-vormige kromme (parabool) en twee aparte krommes (hiperbool)'],
  ['Work out y = x² for x = −3.', 'y = (−3)², which is 9. Put negative values in brackets.', 'Bereken y = x² vir x = −3.', 'y = (−3)², wat 9 is. Sit negatiewe waardes tussen hakies.'],
  ['The rule is × 2, then + 3. How do you get from the output back to the input?', 'Do the inverse operations in reverse order: − 3, then ÷ 2', 'Die reël is × 2, dan + 3. Hoe kom jy van die uitvoer terug by die toevoer?', 'Doen die inverse bewerkings in die omgekeerde volgorde: − 3, dan ÷ 2'],
]);
deck(7, 'Algebraic Expressions', 'Algebraïese Uitdrukkings', 1, [
  ['In 5x² − 3xy + 7, what are the coefficient of xy and the constant?', 'The coefficient of xy is −3 and the constant is 7', 'Wat is die koëffisiënt van xy en die konstante in 5x² − 3xy + 7?', 'Die koëffisiënt van xy is −3 en die konstante is 7'],
  ['Are 4a²b and 4ab² like terms?', 'No. The exponents of a and b are not the same.', 'Is 4a²b en 4ab² gelyksoortige terme?', 'Nee. Die eksponente van a en b is nie dieselfde nie.'],
  ['Expand (x + 4)(x − 3).', 'x² − 3x + 4x − 12 = x² + x − 12', 'Brei (x + 4)(x − 3) uit.', 'x² − 3x + 4x − 12 = x² + x − 12'],
  ['Expand (a + b)².', 'a² + 2ab + b². Do not forget the middle term.', 'Brei (a + b)² uit.', 'a² + 2ab + b². Moenie die middelterm vergeet nie.'],
  ['Expand (2x + 3)².', '4x² + 12x + 9', 'Brei (2x + 3)² uit.', '4x² + 12x + 9'],
  ['Expand (5x − 2)(5x + 2).', '25x² − 4. The middle terms cancel: (a − b)(a + b) = a² − b²', 'Brei (5x − 2)(5x + 2) uit.', '25x² − 4. Die middelterme kanselleer: (a − b)(a + b) = a² − b²'],
  ['Simplify (12x³ − 8x² + 4x) ÷ 4x.', '3x² − 2x + 1. Divide every term. Note that 4x ÷ 4x = 1, not 0.', 'Vereenvoudig (12x³ − 8x² + 4x) ÷ 4x.', '3x² − 2x + 1. Deel elke term. Let op dat 4x ÷ 4x = 1, nie 0 nie.'],
  ['What is 2a² − 3ab when a = −2 and b = 5?', '2(−2)² − 3(−2)(5) = 8 + 30 = 38', 'Wat is 2a² − 3ab as a = −2 en b = 5?', '2(−2)² − 3(−2)(5) = 8 + 30 = 38'],
  ['What is √(25x⁴)? And ∛(−8a⁶)?', '5x² and −2a²', 'Wat is √(25x⁴)? En ∛(−8a⁶)?', '5x² en −2a²'],
]);
deck(8, 'Factorisation', 'Faktorisering', 1, [
  ['What does it mean to factorise?', 'To write an expression as a product of factors. It is the opposite of expanding.', 'Wat beteken faktoriseer?', 'Om ’n uitdrukking as ’n produk van faktore te skryf. Dit is die omgekeerde van uitbrei.'],
  ['What do you always look for first?', 'A common factor of all the terms', 'Waarna kyk jy altyd eerste?', '’n Gemeenskaplike faktor van al die terme'],
  ['Factorise 6x²y − 9xy².', '3xy(2x − 3y)', 'Faktoriseer 6x²y − 9xy².', '3xy(2x − 3y)'],
  ['Factorise 9x² − 25.', '(3x + 5)(3x − 5), because it is a difference of two squares', 'Faktoriseer 9x² − 25.', '(3x + 5)(3x − 5), want dit is ’n verskil van twee vierkante'],
  ['How do you factorise x² + bx + c?', 'Find two numbers with a product of c and a sum of b', 'Hoe faktoriseer jy x² + bx + c?', 'Vind twee getalle met ’n produk van c en ’n som van b'],
  ['Factorise x² + 7x + 12.', '(x + 3)(x + 4), because 3 × 4 = 12 and 3 + 4 = 7', 'Faktoriseer x² + 7x + 12.', '(x + 3)(x + 4), want 3 × 4 = 12 en 3 + 4 = 7'],
  ['Factorise x² − 5x − 14.', '(x − 7)(x + 2), because −7 × 2 = −14 and −7 + 2 = −5', 'Faktoriseer x² − 5x − 14.', '(x − 7)(x + 2), want −7 × 2 = −14 en −7 + 2 = −5'],
  ['Factorise 3x² − 27 completely.', '3(x² − 9) = 3(x − 3)(x + 3)', 'Faktoriseer 3x² − 27 volledig.', '3(x² − 9) = 3(x − 3)(x + 3)'],
  ['Factorise 3a(x + y) + b(x + y).', '(x + y)(3a + b). The whole bracket is the common factor.', 'Faktoriseer 3a(x + y) + b(x + y).', '(x + y)(3a + b). Die hele hakie is die gemeenskaplike faktor.'],
  ['Simplify (x² − 9)/(x + 3).', 'Factorise first: (x − 3)(x + 3)/(x + 3) = x − 3. You may cancel factors, never terms.', 'Vereenvoudig (x² − 9)/(x + 3).', 'Faktoriseer eers: (x − 3)(x + 3)/(x + 3) = x − 3. Jy mag faktore kanselleer, nooit terme nie.'],
]);
deck(9, 'Algebraic Equations', 'Algebraïese Vergelykings', 1, [
  ['Solve 3(x − 4) − 2(x + 1) = 5.', '3x − 12 − 2x − 2 = 5, so x − 14 = 5 and x = 19', 'Los op: 3(x − 4) − 2(x + 1) = 5', '3x − 12 − 2x − 2 = 5, dus x − 14 = 5 en x = 19'],
  ['How do you get rid of the fractions in an equation?', 'Multiply every term on both sides by the lowest common denominator', 'Hoe raak jy van die breuke in ’n vergelyking ontslae?', 'Vermenigvuldig elke term aan albei kante met die kleinste gemene noemer'],
  ['Solve x/3 + (x − 1)/4 = 5.', 'Multiply by 12: 4x + 3(x − 1) = 60. Then 7x = 63, so x = 9', 'Los op: x/3 + (x − 1)/4 = 5', 'Vermenigvuldig met 12: 4x + 3(x − 1) = 60. Dan 7x = 63, dus x = 9'],
  ['If a × b = 0, what do you know?', 'a = 0 or b = 0 (or both). That is why you make one side 0 and factorise.', 'As a × b = 0, wat weet jy?', 'a = 0 of b = 0 (of albei). Daarom maak jy een kant 0 en faktoriseer.'],
  ['Solve x² − 7x + 12 = 0.', '(x − 3)(x − 4) = 0, so x = 3 or x = 4', 'Los op: x² − 7x + 12 = 0', '(x − 3)(x − 4) = 0, dus x = 3 of x = 4'],
  ['Solve x² = 25.', 'x = 5 or x = −5. Do not forget the negative solution.', 'Los op: x² = 25', 'x = 5 of x = −5. Moenie die negatiewe oplossing vergeet nie.'],
  ['Why may you not divide x² = 3x by x?', 'You lose the solution x = 0. Rather write x(x − 3) = 0, so x = 0 or x = 3', 'Hoekom mag jy nie x² = 3x deur x deel nie?', 'Jy verloor die oplossing x = 0. Skryf eerder x(x − 3) = 0, dus x = 0 of x = 3'],
  ['A mother is three times as old as her son. In 12 years she will be twice as old as he is. How old is he now?', '3x + 12 = 2(x + 12), so x = 12. The son is 12 and the mother is 36.', '’n Ma is drie keer so oud as haar seun. Oor 12 jaar sal sy twee keer so oud soos hy wees. Hoe oud is hy nou?', '3x + 12 = 2(x + 12), dus x = 12. Die seun is 12 en die ma is 36.'],
  ['The sum of three consecutive numbers is 87. Find them.', 'x + (x + 1) + (x + 2) = 87, so 3x = 84 and x = 28. They are 28, 29 and 30.', 'Die som van drie opeenvolgende getalle is 87. Bepaal hulle.', 'x + (x + 1) + (x + 2) = 87, dus 3x = 84 en x = 28. Hulle is 28, 29 en 30.'],
]);

/* ───────── Term 2 ───────── */
deck(10, 'Geometric Constructions', 'Meetkundige Konstruksies', 2, [
  ['How do you construct the perpendicular bisector of AB?', 'Open the compass to more than half of AB. Draw arcs from A and from B, above and below the line. Join the two crossings.', 'Hoe konstrueer jy die middelloodlyn van AB?', 'Maak die passer wyer as die helfte van AB oop. Trek boë vanaf A en vanaf B, bo en onder die lyn. Verbind die twee snypunte.'],
  ['How do you bisect an angle?', 'Draw an arc from the vertex across both arms. From those two points draw equal arcs that cross. Join the vertex to the crossing.', 'Hoe halveer jy ’n hoek?', 'Trek ’n boog vanaf die hoekpunt oor albei bene. Trek vanaf daardie twee punte gelyke boë wat kruis. Verbind die hoekpunt met die snypunt.'],
  ['What do you know about every point on a perpendicular bisector of AB?', 'It is the same distance from A as from B', 'Wat weet jy van elke punt op die middelloodlyn van AB?', 'Dit is ewe ver van A en van B af'],
  ['Why does the compass construction give exactly 60°?', 'The three equal compass lengths form an equilateral triangle', 'Hoekom gee die passerkonstruksie presies 60°?', 'Die drie gelyke passerlengtes vorm ’n gelyksydige driehoek'],
  ['How do you construct 30°, 45° and 120°?', '30°: bisect 60°. 45°: bisect 90°. 120°: use the angle next to 60° on a straight line.', 'Hoe konstrueer jy 30°, 45° en 120°?', '30°: halveer 60°. 45°: halveer 90°. 120°: gebruik die hoek langs 60° op ’n reguit lyn.'],
  ['Can you construct a triangle with sides of 3 cm, 4 cm and 8 cm?', 'No. The two short sides together (7 cm) must be longer than the longest side.', 'Kan jy ’n driehoek met sye van 3 cm, 4 cm en 8 cm konstrueer?', 'Nee. Die twee kort sye saam (7 cm) moet langer as die langste sy wees.'],
  ['What do the diagonals of a rectangle do? And those of a rhombus?', 'Rectangle: they are equal and bisect each other. Rhombus: they bisect each other at 90° and bisect the angles.', 'Wat doen die hoeklyne van ’n reghoek? En dié van ’n ruit?', 'Reghoek: hulle is ewe lank en halveer mekaar. Ruit: hulle halveer mekaar teen 90° en halveer die hoeke.'],
  ['What do the diagonals of a kite do?', 'They meet at 90°, and the long diagonal bisects the short one', 'Wat doen die hoeklyne van ’n vlieër?', 'Hulle ontmoet teen 90°, en die lang hoeklyn halveer die kort een'],
  ['In which quadrilateral are the diagonals equal and do they also bisect each other at 90°?', 'A square', 'In watter vierhoek is die hoeklyne ewe lank en halveer hulle mekaar ook teen 90°?', '’n Vierkant'],
]);
deck(11, 'Geometry of 2D Shapes', 'Meetkunde van 2D-Vorms', 2, [
  ['What is the sum of the interior angles of a polygon with n sides?', '(n − 2) × 180°, because it can be divided into n − 2 triangles', 'Wat is die som van die binnehoeke van ’n veelhoek met n sye?', '(n − 2) × 180°, want dit kan in n − 2 driehoeke verdeel word'],
  ['How big is each angle of a regular octagon?', '6 × 180° = 1 080°, and 1 080° ÷ 8 = 135°', 'Hoe groot is elke hoek van ’n reëlmatige agthoek?', '6 × 180° = 1 080°, en 1 080° ÷ 8 = 135°'],
  ['The interior angles of a polygon add up to 1 440°. How many sides does it have?', '1 440 ÷ 180 = 8, and 8 + 2 = 10, so 10 sides', 'Die binnehoeke van ’n veelhoek tel op tot 1 440°. Hoeveel sye het dit?', '1 440 ÷ 180 = 8, en 8 + 2 = 10, dus 10 sye'],
  ['Two interior angles of a triangle are 52° and 71°. How big is the exterior angle at the third corner?', '52° + 71° = 123° (ext ∠ of △)', 'Twee binnehoeke van ’n driehoek is 52° en 71°. Hoe groot is die buitehoek by die derde hoekpunt?', '52° + 71° = 123° (buite∠ van △)'],
  ['Is every square a rhombus? Is every rhombus a square?', 'Every square is a rhombus, because its four sides are equal. A rhombus is a square only if its angles are 90°.', 'Is elke vierkant ’n ruit? Is elke ruit ’n vierkant?', 'Elke vierkant is ’n ruit, want sy vier sye is gelyk. ’n Ruit is net ’n vierkant as sy hoeke 90° is.'],
  ['Name the conditions for congruent triangles.', 'SSS, SAS, AAS and RHS', 'Noem die voorwaardes vir kongruente driehoeke.', 'SSS, SHS, HHS en RSS'],
  ['When are two triangles similar?', 'When their angles are equal, or when all their matching sides are in the same ratio', 'Wanneer is twee driehoeke gelykvormig?', 'Wanneer hulle hoeke gelyk is, of wanneer al hulle ooreenstemmende sye in dieselfde verhouding is'],
  ['What does △ABC ||| △DEF tell you about the vertices?', 'A matches D, B matches E and C matches F. So AB matches DE.', 'Wat sê △ABC ||| △DEF vir jou van die hoekpunte?', 'A pas by D, B pas by E en C pas by F. Dus pas AB by DE.'],
  ['A pole of 1,5 m has a shadow of 2 m. A tree has a shadow of 12 m at the same time. How tall is the tree?', 'The triangles are similar: 12 ÷ 2 = 6 and 1,5 × 6 = 9, so 9 m', '’n Paal van 1,5 m het ’n skaduwee van 2 m. ’n Boom het op dieselfde tyd ’n skaduwee van 12 m. Hoe hoog is die boom?', 'Die driehoeke is gelykvormig: 12 ÷ 2 = 6 en 1,5 × 6 = 9, dus 9 m'],
]);
deck(12, 'Geometry of Straight Lines', 'Meetkunde van Reguit Lyne', 2, [
  ['What are supplementary and complementary angles?', 'Supplementary angles add up to 180°. Complementary angles add up to 90°.', 'Wat is supplementêre en komplementêre hoeke?', 'Supplementêre hoeke tel op tot 180°. Komplementêre hoeke tel op tot 90°.'],
  ['Which angles are equal when two parallel lines are cut by a transversal?', 'Corresponding angles (F shape) and alternate angles (Z shape)', 'Watter hoeke is gelyk wanneer ’n transversaal twee ewewydige lyne sny?', 'Ooreenkomstige hoeke (F-vorm) en verwisselende hoeke (Z-vorm)'],
  ['What do you know about co-interior angles between parallel lines?', 'They add up to 180° (C shape)', 'Wat weet jy van ko-binnehoeke tussen ewewydige lyne?', 'Hulle tel op tot 180° (C-vorm)'],
  ['How do you prove that two lines are parallel?', 'Show that corresponding angles are equal, or alternate angles are equal, or co-interior angles add up to 180°', 'Hoe bewys jy dat twee lyne ewewydig is?', 'Wys dat ooreenkomstige hoeke gelyk is, of verwisselende hoeke gelyk is, of ko-binnehoeke tot 180° optel'],
  ['Two co-interior angles are 70° and 110°. Are the lines parallel?', 'Yes, because 70° + 110° = 180°', 'Twee ko-binnehoeke is 70° en 110°. Is die lyne ewewydig?', 'Ja, want 70° + 110° = 180°'],
  ['Alternate angles between parallel lines are 3x + 10° and x + 50°. Find x.', '3x + 10° = x + 50°, so 2x = 40° and x = 20°', 'Verwisselende hoeke tussen ewewydige lyne is 3x + 10° en x + 50°. Bepaal x.', '3x + 10° = x + 50°, dus 2x = 40° en x = 20°'],
  ['Co-interior angles between parallel lines are 2x + 10° and 3x − 5°. Find x.', '5x + 5° = 180°, so x = 35°', 'Ko-binnehoeke tussen ewewydige lyne is 2x + 10° en 3x − 5°. Bepaal x.', '5x + 5° = 180°, dus x = 35°'],
  ['Which reason do you write for corresponding angles?', 'corresp ∠s; AB ∥ CD. Always name the parallel lines.', 'Watter rede skryf jy vir ooreenkomstige hoeke?', 'ooreenk ∠e; AB ∥ CD. Noem altyd die ewewydige lyne.'],
  ['Which reason do you write for vertically opposite angles?', 'vert opp ∠s', 'Watter rede skryf jy vir regoorstaande hoeke?', 'regoorst ∠e'],
]);
deck(13, 'Pythagoras’ Theorem', 'Stelling van Pythagoras', 2, [
  ['The right angle is at C. Write the theorem of Pythagoras for △ABC.', 'AB² = AC² + BC². AB is the hypotenuse, opposite the right angle.', 'Die regte hoek is by C. Skryf die stelling van Pythagoras vir △ABC.', 'AB² = AC² + BC². AB is die skuinssy, teenoor die regte hoek.'],
  ['The two short sides are 6 cm and 8 cm. How long is the hypotenuse?', '6² + 8² = 36 + 64 = 100, and √100 = 10, so 10 cm', 'Die twee kort sye is 6 cm en 8 cm. Hoe lank is die skuinssy?', '6² + 8² = 36 + 64 = 100, en √100 = 10, dus 10 cm'],
  ['The hypotenuse is 17 cm and one side is 15 cm. How long is the third side?', '17² − 15² = 289 − 225 = 64, and √64 = 8, so 8 cm', 'Die skuinssy is 17 cm en een sy is 15 cm. Hoe lank is die derde sy?', '17² − 15² = 289 − 225 = 64, en √64 = 8, dus 8 cm'],
  ['Name three Pythagorean triples.', '3; 4; 5 and 5; 12; 13 and 8; 15; 17. Their multiples also work, like 6; 8; 10.', 'Noem drie Pythagoras-drietalle.', '3; 4; 5 en 5; 12; 13 en 8; 15; 17. Hulle veelvoude werk ook, soos 6; 8; 10.'],
  ['How do you test whether a triangle is right-angled?', 'Square all the sides. The largest square must equal the sum of the other two.', 'Hoe toets jy of ’n driehoek reghoekig is?', 'Kwadreer al die sye. Die grootste kwadraat moet gelyk wees aan die som van die ander twee.'],
  ['Is a triangle with sides 9, 12 and 15 right-angled?', 'Yes. 9² + 12² = 81 + 144 = 225 = 15²', 'Is ’n driehoek met sye 9, 12 en 15 reghoekig?', 'Ja. 9² + 12² = 81 + 144 = 225 = 15²'],
  ['An isosceles triangle has equal sides of 10 cm and a base of 16 cm. How high is it?', 'Half the base is 8: 10² − 8² = 100 − 64 = 36, and √36 = 6, so 6 cm', '’n Gelykbenige driehoek het gelyke sye van 10 cm en ’n basis van 16 cm. Hoe hoog is dit?', 'Die helfte van die basis is 8: 10² − 8² = 100 − 64 = 36, en √36 = 6, dus 6 cm'],
  ['The diagonals of a rhombus are 16 and 12. How long is each side?', 'They bisect each other at 90°: 8² + 6² = 64 + 36 = 100, so each side is 10', 'Die hoeklyne van ’n ruit is 16 en 12. Hoe lank is elke sy?', 'Hulle halveer mekaar teen 90°: 8² + 6² = 64 + 36 = 100, dus is elke sy 10'],
  ['How far is A(1 ; 2) from B(4 ; 6)?', '3 across and 4 up: 3² + 4² = 25, so 5 units', 'Hoe ver is A(1 ; 2) van B(4 ; 6) af?', '3 dwars en 4 op: 3² + 4² = 25, dus 5 eenhede'],
]);
deck(14, 'Area and Perimeter', 'Oppervlakte en Omtrek', 2, [
  ['What are the formulas for the circumference and the area of a circle?', 'Circumference = 2πr and area = πr²', 'Wat is die formules vir die omtrek en die oppervlakte van ’n sirkel?', 'Omtrek = 2πr en oppervlakte = πr²'],
  ['How do you find the area of a trapezium?', '½ × (sum of the parallel sides) × height. For example, ½ × (8 + 12) × 5 = 50', 'Hoe bereken jy die oppervlakte van ’n trapesium?', '½ × (som van die ewewydige sye) × hoogte. Byvoorbeeld, ½ × (8 + 12) × 5 = 50'],
  ['How do you find the area of a rhombus or a kite from its diagonals?', '½ × diagonal 1 × diagonal 2', 'Hoe bereken jy die oppervlakte van ’n ruit of ’n vlieër uit sy hoeklyne?', '½ × hoeklyn 1 × hoeklyn 2'],
  ['What is the perimeter of a semicircle with radius r?', 'πr + 2r: the arc plus the diameter', 'Wat is die omtrek van ’n halfsirkel met radius r?', 'πr + 2r: die boog plus die middellyn'],
  ['Which sides count for the perimeter of a composite shape?', 'Only the sides on the outside. A side between two parts does not count.', 'Watter sye tel vir die omtrek van ’n saamgestelde vorm?', 'Net die sye aan die buitekant. ’n Sy tussen twee dele tel nie.'],
  ['A lawn of 10 m by 6 m has a path of 1 m wide all around it. What is the area of the path?', '12 × 8 − 10 × 6 = 96 − 60 = 36, so 36 m²', '’n Grasperk van 10 m by 6 m het ’n paadjie van 1 m breed reg rondom. Wat is die oppervlakte van die paadjie?', '12 × 8 − 10 × 6 = 96 − 60 = 36, dus 36 m²'],
  ['All the lengths of a shape are multiplied by k. What happens to its perimeter and its area?', 'The perimeter is multiplied by k and the area by k²', 'Al die lengtes van ’n vorm word met k vermenigvuldig. Wat gebeur met sy omtrek en sy oppervlakte?', 'Die omtrek word met k vermenigvuldig en die oppervlakte met k²'],
  ['The radius of a circle is made 3 times as long. How many times bigger is its area?', '9 times, because 3² = 9', 'Die radius van ’n sirkel word 3 keer so lank gemaak. Hoeveel keer groter is sy oppervlakte?', '9 keer, want 3² = 9'],
  ['Write 2,5 m² in cm².', '2,5 × 10 000 = 25 000, so 25 000 cm². 1 m² is 100 cm × 100 cm.', 'Skryf 2,5 m² in cm².', '2,5 × 10 000 = 25 000, dus 25 000 cm². 1 m² is 100 cm × 100 cm.'],
]);

/* ───────── Term 3 ───────── */
deck(15, 'Surface Area and Volume', 'Oppervlak en Volume', 3, [
  ['What is the formula for the volume of any prism or cylinder?', 'Area of the base × height', 'Wat is die formule vir die volume van enige prisma of silinder?', 'Oppervlakte van die basis × hoogte'],
  ['What is the volume of a cylinder?', 'πr²h', 'Wat is die volume van ’n silinder?', 'πr²h'],
  ['What is the surface area of a closed cylinder?', '2πr² + 2πrh: two circles and the curved surface', 'Wat is die buite-oppervlakte van ’n geslote silinder?', '2πr² + 2πrh: twee sirkels en die geboë oppervlak'],
  ['Why is the length of the rectangle in the net of a cylinder 2πr?', 'It wraps around the circle, so it is as long as the circumference', 'Hoekom is die lengte van die reghoek in die net van ’n silinder 2πr?', 'Dit vou om die sirkel, dus is dit so lank soos die omtrek'],
  ['What changes in the surface area if a cylinder has no lid?', 'There is only one circle: πr² + 2πrh', 'Wat verander in die buite-oppervlakte as ’n silinder nie ’n deksel het nie?', 'Daar is net een sirkel: πr² + 2πrh'],
  ['How are cm³, ml, litres and m³ linked?', '1 cm³ holds 1 ml, 1 000 cm³ holds 1 litre, and 1 m³ holds 1 000 litres', 'Hoe hou cm³, ml, liter en m³ verband?', '1 cm³ hou 1 ml, 1 000 cm³ hou 1 liter, en 1 m³ hou 1 000 liter'],
  ['A tank is 60 cm by 30 cm by 40 cm. How many litres does it hold?', '60 × 30 × 40 = 72 000, so 72 000 cm³. 72 000 ÷ 1 000 = 72, so 72 litres', '’n Tenk is 60 cm by 30 cm by 40 cm. Hoeveel liter hou dit?', '60 × 30 × 40 = 72 000, dus 72 000 cm³. 72 000 ÷ 1 000 = 72, dus 72 liter'],
  ['All the lengths of a solid are multiplied by k. What happens to its surface area and its volume?', 'The surface area is multiplied by k² and the volume by k³', 'Al die lengtes van ’n liggaam word met k vermenigvuldig. Wat gebeur met sy buite-oppervlakte en sy volume?', 'Die buite-oppervlakte word met k² vermenigvuldig en die volume met k³'],
  ['Only the radius of a cylinder is doubled. What happens to its volume?', 'It becomes 4 times as big, because the radius is squared in πr²h', 'Net die radius van ’n silinder word verdubbel. Wat gebeur met sy volume?', 'Dit word 4 keer so groot, want die radius word in πr²h gekwadreer'],
  ['Only the height of a cylinder is doubled. What happens to its volume?', 'It becomes 2 times as big', 'Net die hoogte van ’n silinder word verdubbel. Wat gebeur met sy volume?', 'Dit word 2 keer so groot'],
]);

/* ───────── Term 4 ───────── */
deck(16, 'Transformation Geometry', 'Transformasiemeetkunde', 4, [
  ['Reflect (x ; y) in the x-axis. And in the y-axis?', 'x-axis: (x ; −y). y-axis: (−x ; y).', 'Reflekteer (x ; y) in die x-as. En in die y-as?', 'x-as: (x ; −y). y-as: (−x ; y).'],
  ['Reflect (2 ; 5) in the line y = x.', '(5 ; 2). The coordinates swap places.', 'Reflekteer (2 ; 5) in die lyn y = x.', '(5 ; 2). Die koördinate ruil plekke om.'],
  ['What does the translation (x ; y) → (x − 3 ; y + 2) do?', 'It moves every point 3 units left and 2 units up', 'Wat doen die translasie (x ; y) → (x − 3 ; y + 2)?', 'Dit skuif elke punt 3 eenhede na links en 2 eenhede op'],
  ['What is the rule for a rotation of 180° about the origin?', '(x ; y) → (−x ; −y)', 'Wat is die reël vir ’n rotasie van 180° om die oorsprong?', '(x ; y) → (−x ; −y)'],
  ['What are the rules for a rotation of 90° about the origin?', 'Anticlockwise: (x ; y) → (−y ; x). Clockwise: (x ; y) → (y ; −x).', 'Wat is die reëls vir ’n rotasie van 90° om die oorsprong?', 'Antikloksgewys: (x ; y) → (−y ; x). Kloksgewys: (x ; y) → (y ; −x).'],
  ['P(4 ; −2) moves to P′(−4 ; −2). Which transformation is it?', 'A reflection in the y-axis: only the sign of x changed', 'P(4 ; −2) beweeg na P′(−4 ; −2). Watter transformasie is dit?', '’n Refleksie in die y-as: net die teken van x het verander'],
  ['Enlarge (1 ; 3) by a scale factor of 2 about the origin.', '(2 ; 6). Multiply both coordinates by 2.', 'Vergroot (1 ; 3) met ’n skaalfaktor van 2 om die oorsprong.', '(2 ; 6). Vermenigvuldig albei koördinate met 2.'],
  ['A shape is enlarged by a scale factor of 3. What happens to its perimeter and its area?', 'The perimeter is 3 times as long and the area is 9 times as big', '’n Vorm word met ’n skaalfaktor van 3 vergroot. Wat gebeur met sy omtrek en sy oppervlakte?', 'Die omtrek is 3 keer so lank en die oppervlakte is 9 keer so groot'],
  ['When is the image congruent to the object, and when is it only similar?', 'Congruent after a translation, reflection or rotation. Similar after an enlargement or a reduction.', 'Wanneer is die beeld kongruent aan die voorwerp, en wanneer is dit net gelykvormig?', 'Kongruent ná ’n translasie, refleksie of rotasie. Gelykvormig ná ’n vergroting of ’n verkleining.'],
]);
deck(17, 'Geometry of 3D Shapes', 'Meetkunde van 3D-Vorms', 4, [
  ['What is a Platonic solid?', 'A polyhedron whose faces are all the same regular polygon, with the same number of faces at every vertex', 'Wat is ’n Platoniese liggaam?', '’n Veelvlak waarvan al die vlakke dieselfde reëlmatige veelhoek is, met ewe veel vlakke by elke hoekpunt'],
  ['Name the five Platonic solids and their number of faces.', 'Tetrahedron 4, cube 6, octahedron 8, dodecahedron 12, icosahedron 20', 'Noem die vyf Platoniese liggame en hulle aantal vlakke.', 'Tetraëder 4, kubus 6, oktaëder 8, dodekaëder 12, ikosaëder 20'],
  ['Which Platonic solids are made of triangles?', 'The tetrahedron, the octahedron and the icosahedron', 'Watter Platoniese liggame bestaan uit driehoeke?', 'Die tetraëder, die oktaëder en die ikosaëder'],
  ['Which shape are the faces of a dodecahedron?', 'Regular pentagons', 'Watter vorm het die vlakke van ’n dodekaëder?', 'Reëlmatige vyfhoeke'],
  ['What is Euler’s formula?', 'Faces + vertices − edges = 2, for every convex polyhedron', 'Wat is Euler se formule?', 'Vlakke + hoekpunte − rande = 2, vir elke konvekse veelvlak'],
  ['A polyhedron has 8 faces and 12 edges. How many vertices does it have?', '2 − 8 + 12 = 6. It could be an octahedron.', '’n Veelvlak het 8 vlakke en 12 rande. Hoeveel hoekpunte het dit?', '2 − 8 + 12 = 6. Dit kan ’n oktaëder wees.'],
  ['Why does Euler’s formula not work for a cylinder?', 'A cylinder is not a polyhedron, because it has a curved surface', 'Hoekom werk Euler se formule nie vir ’n silinder nie?', '’n Silinder is nie ’n veelvlak nie, want dit het ’n geboë oppervlak'],
  ['What is a sphere?', 'A perfectly round solid. Every point on its surface is the same distance (the radius) from the centre.', 'Wat is ’n sfeer?', '’n Heeltemal ronde liggaam. Elke punt op sy oppervlak is ewe ver (die radius) van die middelpunt af.'],
  ['What does the net of a square-based pyramid look like?', 'One square and 4 triangles', 'Hoe lyk die net van ’n vierkantige piramide?', 'Een vierkant en 4 driehoeke'],
]);
deck(18, 'Data Handling', 'Datahantering', 4, [
  ['What is a random sample?', 'A sample in which every member of the population has the same chance of being chosen', 'Wat is ’n ewekansige steekproef?', '’n Steekproef waarin elke lid van die populasie dieselfde kans het om gekies te word'],
  ['What is bias?', 'When the way data is collected favours some answers or leaves some groups out', 'Wat is vooroordeel?', 'Wanneer die manier waarop data ingesamel word, sekere antwoorde bevoordeel of sekere groepe uitlaat'],
  ['How do you find the mean, the median and the mode?', 'Mean: total ÷ number of values. Median: the middle value in order. Mode: the most common value.', 'Hoe vind jy die gemiddelde, die mediaan en die modus?', 'Gemiddelde: totaal ÷ aantal waardes. Mediaan: die middelste waarde in volgorde. Modus: die waarde wat die meeste voorkom.'],
  ['Which is better when there is an extreme value: the mean or the median?', 'The median. An extreme value (outlier) pulls the mean towards it.', 'Watter een is beter wanneer daar ’n uiterste waarde is: die gemiddelde of die mediaan?', 'Die mediaan. ’n Uiterste waarde (uitskieter) trek die gemiddelde na hom toe.'],
  ['When do you use a histogram?', 'For numerical data grouped into intervals. The bars touch each other.', 'Wanneer gebruik jy ’n histogram?', 'Vir numeriese data wat in intervalle gegroepeer is. Die stawe raak aan mekaar.'],
  ['What does a scatter plot show?', 'Whether two quantities are related, for example hours of study and test marks', 'Wat wys ’n spreidiagram?', 'Of twee hoeveelhede verwant is, byvoorbeeld ure se studie en toetspunte'],
  ['What is the difference between positive and negative correlation?', 'Positive: both go up together. Negative: one goes up while the other goes down.', 'Wat is die verskil tussen positiewe en negatiewe korrelasie?', 'Positief: albei neem saam toe. Negatief: een neem toe terwyl die ander afneem.'],
  ['Does correlation prove that one thing causes the other?', 'No. A third factor may cause both.', 'Bewys korrelasie dat een ding die ander veroorsaak?', 'Nee. ’n Derde faktor kan albei veroorsaak.'],
  ['16 of 40 learners walk to school. How big is that sector of the pie chart?', '16/40 × 360 = 144, so 144°', '16 van 40 leerders stap skool toe. Hoe groot is daardie sektor van die sirkeldiagram?', '16/40 × 360 = 144, dus 144°'],
  ['Which graph shows a change over time? And which compares two groups?', 'A broken-line graph shows change over time. A double bar graph compares two groups.', 'Watter grafiek wys verandering oor tyd? En watter een vergelyk twee groepe?', '’n Gebroke-lyngrafiek wys verandering oor tyd. ’n Dubbele staafgrafiek vergelyk twee groepe.'],
]);
deck(19, 'Probability', 'Waarskynlikheid', 4, [
  ['How does theoretical probability differ from relative frequency?', 'Theoretical probability is calculated from equally likely outcomes. Relative frequency comes from an experiment.', 'Hoe verskil teoretiese waarskynlikheid van relatiewe frekwensie?', 'Teoretiese waarskynlikheid word uit ewe waarskynlike uitkomste bereken. Relatiewe frekwensie kom uit ’n eksperiment.'],
  ['When does relative frequency come close to theoretical probability?', 'When you do many trials', 'Wanneer kom relatiewe frekwensie naby aan teoretiese waarskynlikheid?', 'Wanneer jy baie pogings doen'],
  ['What do you do along the branches of a tree diagram? And between outcomes?', 'Multiply along the branches. Add the outcomes that you want.', 'Wat doen jy langs die takke van ’n boomdiagram? En tussen uitkomste?', 'Vermenigvuldig langs die takke. Tel die uitkomste wat jy wil hê bymekaar.'],
  ['You toss two coins. What is P(one head and one tail)?', '1/4 + 1/4 = 1/2, because it can be HT or TH', 'Jy gooi twee muntstukke. Wat is P(een kop en een stert)?', '1/4 + 1/4 = 1/2, want dit kan KS of SK wees'],
  ['A bag has 3 red and 2 blue counters. You take one, put it back and take another. What is P(red, red)?', '3/5 × 3/5 = 9/25', '’n Sak het 3 rooi en 2 blou tellers. Jy haal een uit, sit dit terug en haal weer een uit. Wat is P(rooi, rooi)?', '3/5 × 3/5 = 9/25'],
  ['What is the quick way to find P(at least one)?', '1 − P(none). For two coins, P(at least one head) is 1 − 1/4 = 3/4', 'Wat is die vinnige manier om P(ten minste een) te vind?', '1 − P(geen). Vir twee muntstukke is P(ten minste een kop) gelyk aan 1 − 1/4 = 3/4'],
  ['What must all the probabilities in a tree diagram add up to?', '1, for every set of branches and for all the outcomes together', 'Tot hoeveel moet al die waarskynlikhede in ’n boomdiagram optel?', '1, vir elke stel takke en vir al die uitkomste saam'],
  ['What does a two-way table show?', 'How many items fall into each combination of two categories, with totals for the rows and the columns', 'Wat wys ’n twee-rigting-tabel?', 'Hoeveel items in elke kombinasie van twee kategorieë val, met totale vir die rye en die kolomme'],
  ['20 of the 50 learners are girls who walk. What is P(girl who walks)?', '20/50 = 2/5. Divide the cell by the grand total.', '20 van die 50 leerders is meisies wat stap. Wat is P(meisie wat stap)?', '20/50 = 2/5. Deel die sel deur die groottotaal.'],
]);
deck(20, 'Graphs', 'Grafieke', 3, [
  ['In y = mx + c, what do m and c tell you?', 'm is the gradient (how steep the line is) and c is the y-intercept', 'Wat sê m en c in y = mx + c vir jou?', 'm is die gradiënt (hoe steil die lyn is) en c is die y-afsnit'],
  ['How do you find the gradient from two points?', 'm = (y₂ − y₁) ÷ (x₂ − x₁): rise ÷ run', 'Hoe vind jy die gradiënt uit twee punte?', 'm = (y₂ − y₁) ÷ (x₂ − x₁): styging ÷ loop'],
  ['What is the gradient of the line through (0 ; 1) and (2 ; 5)?', '(5 − 1) ÷ (2 − 0) = 2', 'Wat is die gradiënt van die lyn deur (0 ; 1) en (2 ; 5)?', '(5 − 1) ÷ (2 − 0) = 2'],
  ['How do you find the intercepts of a graph?', 'y-intercept: let x = 0. x-intercept: let y = 0.', 'Hoe vind jy die afsnitte van ’n grafiek?', 'y-afsnit: stel x = 0. x-afsnit: stel y = 0.'],
  ['Where does y = −2x + 4 cut the axes?', 'The y-axis at (0 ; 4) and the x-axis at (2 ; 0)', 'Waar sny y = −2x + 4 die asse?', 'Die y-as by (0 ; 4) en die x-as by (2 ; 0)'],
  ['What does the sign of the gradient tell you?', 'Positive: the line goes up from left to right. Negative: it goes down. Zero: it is horizontal.', 'Wat sê die teken van die gradiënt vir jou?', 'Positief: die lyn gaan van links na regs op. Negatief: dit gaan af. Nul: dit is horisontaal.'],
  ['What do the lines y = 3 and x = 3 look like?', 'y = 3 is horizontal and x = 3 is vertical', 'Hoe lyk die lyne y = 3 en x = 3?', 'y = 3 is horisontaal en x = 3 is vertikaal'],
  ['A line has a gradient of 3 and goes through (2 ; 4). What is its equation?', '4 = 3 × 2 + c, so c = −2 and y = 3x − 2', '’n Lyn het ’n gradiënt van 3 en gaan deur (2 ; 4). Wat is die vergelyking?', '4 = 3 × 2 + c, dus c = −2 en y = 3x − 2'],
  ['What do you know about the gradients of parallel lines?', 'They are equal, like y = 2x + 1 and y = 2x − 5', 'Wat weet jy van die gradiënte van ewewydige lyne?', 'Hulle is gelyk, soos y = 2x + 1 en y = 2x − 5'],
  ['What does the gradient tell you when litres are plotted against hours?', 'The rate: how many litres per hour', 'Wat sê die gradiënt vir jou wanneer liter teenoor ure geteken word?', 'Die tempo: hoeveel liter per uur'],
]);

write();
