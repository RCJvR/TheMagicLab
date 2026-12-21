// Memory Mirror flashcards for Grade 8 Mathematics (one deck per Math Magician chapter, EN + AF).
// Run: node scripts/math-gr8/flashcards.js   (writes assets/memory-mirror/math-magician-gr8.json and its manifest entry)
// Card: [question EN, answer EN, question AF, answer AF]. The rules and the checks are in scripts/math-gr7/deck-kit.js.
const { deck, write } = require('../math-gr7/deck-kit.js')(8);

/* ───────── Term 1 ───────── */
deck(1, 'Whole Numbers, Ratios, Rates & Finance', 'Heelgetalle, Verhoudings, Tempo’s & Finansies', 1, [
  ['In which order do you do the operations in a sum?', 'Brackets, then powers and roots, then × and ÷ from left to right, then + and − from left to right', 'In watter volgorde doen jy die bewerkings in ’n som?', 'Hakies, dan magte en wortels, dan × en ÷ van links na regs, dan + en − van links na regs'],
  ['Work out 3 + 4 × 2.', '11, because × comes before +: 3 + 8 = 11', 'Bereken 3 + 4 × 2.', '11, want × kom voor +: 3 + 8 = 11'],
  ['Use the distributive property to work out 7 × 53.', '7 × 50 + 7 × 3 = 350 + 21 = 371', 'Gebruik die distributiewe eienskap om 7 × 53 te bereken.', '7 × 50 + 7 × 3 = 350 + 21 = 371'],
  ['What is a prime number?', 'A number with exactly two factors: 1 and itself. The number 1 is not prime.', 'Wat is ’n priemgetal?', '’n Getal met presies twee faktore: 1 en homself. Die getal 1 is nie ’n priemgetal nie.'],
  ['Find the HCF and the LCM of 12 and 18.', '12 = 2² × 3 and 18 = 2 × 3². HCF = 2 × 3 = 6 and LCM = 2² × 3² = 36', 'Bepaal die GGD en die KGV van 12 en 18.', '12 = 2² × 3 en 18 = 2 × 3². GGD = 2 × 3 = 6 en KGV = 2² × 3² = 36'],
  ['Share R240 in the ratio 3 : 5.', '3 + 5 = 8 parts. One part is 240 ÷ 8 = 30, so the shares are R90 and R150.', 'Verdeel R240 in die verhouding 3 : 5.', '3 + 5 = 8 dele. Een deel is 240 ÷ 8 = 30, dus is die dele R90 en R150.'],
  ['What is the difference between a ratio and a rate?', 'A ratio compares amounts of the same kind and has no units. A rate compares different kinds, so it has units, like km/h.', 'Wat is die verskil tussen ’n verhouding en ’n tempo?', '’n Verhouding vergelyk hoeveelhede van dieselfde soort en het geen eenhede nie. ’n Tempo vergelyk verskillende soorte, dus het dit eenhede, soos km/h.'],
  ['How do you work out a percentage profit?', 'Profit ÷ cost price × 100. Always divide by the cost price.', 'Hoe bereken jy persentasiewins?', 'Wins ÷ kosprys × 100. Deel altyd deur die kosprys.'],
  ['What is the quick way to add 15% VAT to a price?', 'Multiply by 1,15. For example, 200 × 1,15 = 230', 'Wat is die vinnige manier om 15% BTW by ’n prys te tel?', 'Vermenigvuldig met 1,15. Byvoorbeeld, 200 × 1,15 = 230'],
  ['R2 000 is invested at 6% simple interest per year for 3 years. How much interest is earned?', 'I = P × r × t: 2 000 × 0,06 × 3 = 360, so R360', 'R2 000 word vir 3 jaar teen 6% enkelvoudige rente per jaar belê. Hoeveel rente word verdien?', 'I = P × r × t: 2 000 × 0,06 × 3 = 360, dus R360'],
]);
deck(2, 'Integers', 'Heelgetalle (positief en negatief)', 1, [
  ['What are integers?', 'All the whole numbers, their negatives and zero: …; −2; −1; 0; 1; 2; …', 'Wat is heelgetalle?', 'Al die natuurlike getalle, hulle negatiewes en nul: …; −2; −1; 0; 1; 2; …'],
  ['Which is greater: −8 or −1?', '−1, because it is further to the right on the number line', 'Watter een is groter: −8 of −1?', '−1, want dit is verder regs op die getallelyn'],
  ['How do you add two integers with different signs?', 'Subtract the smaller size from the bigger size and keep the sign of the bigger one. For example, −7 + 3 = −4', 'Hoe tel jy twee heelgetalle met verskillende tekens op?', 'Trek die kleiner grootte van die groter grootte af en hou die teken van die groter een. Byvoorbeeld, −7 + 3 = −4'],
  ['How do you subtract a negative number?', 'Add its opposite: 3 − (−8) = 3 + 8 = 11', 'Hoe trek jy ’n negatiewe getal af?', 'Tel sy teenoorgestelde by: 3 − (−8) = 3 + 8 = 11'],
  ['Work out −7 − 3.', '−10. You start at −7 and move 3 to the left.', 'Bereken −7 − 3.', '−10. Jy begin by −7 en beweeg 3 na links.'],
  ['What is the sign rule for multiplying and dividing two integers?', 'Same signs give a positive answer. Different signs give a negative answer.', 'Wat is die tekenreël wanneer jy twee heelgetalle vermenigvuldig of deel?', 'Dieselfde tekens gee ’n positiewe antwoord. Verskillende tekens gee ’n negatiewe antwoord.'],
  ['Work out (−2) × (−3) × (−4).', '−24. There are three negative signs (an odd number), so the answer is negative.', 'Bereken (−2) × (−3) × (−4).', '−24. Daar is drie negatiewe tekens (’n onewe aantal), dus is die antwoord negatief.'],
  ['Why can you find ∛(−27) but not √(−9)?', '(−3) × (−3) × (−3) = −27, so the cube root is −3. No number times itself gives −9, because a square is never negative.', 'Hoekom kan jy ∛(−27) bepaal, maar nie √(−9) nie?', '(−3) × (−3) × (−3) = −27, dus is die derdemagswortel −3. Geen getal maal homself gee −9 nie, want ’n kwadraat is nooit negatief nie.'],
  ['Is subtraction commutative?', 'No. 3 − 5 = −2, but 5 − 3 = 2. Only + and × are commutative.', 'Is aftrekking kommutatief?', 'Nee. 3 − 5 = −2, maar 5 − 3 = 2. Net + en × is kommutatief.'],
  ['Work out (−3)² − (−4) × 2.', '9 − (−8) = 9 + 8 = 17', 'Bereken (−3)² − (−4) × 2.', '9 − (−8) = 9 + 8 = 17'],
]);
deck(3, 'Exponents', 'Eksponente', 1, [
  ['In 2⁵, what are the 2 and the 5 called, and what does 2⁵ mean?', '2 is the base and 5 is the exponent. 2⁵ = 2 × 2 × 2 × 2 × 2 = 32', 'Wat word die 2 en die 5 in 2⁵ genoem, en wat beteken 2⁵?', '2 is die grondtal en 5 is die eksponent. 2⁵ = 2 × 2 × 2 × 2 × 2 = 32'],
  ['How do you multiply powers with the same base?', 'Keep the base and add the exponents: a³ × a⁴ = a⁷', 'Hoe vermenigvuldig jy magte met dieselfde grondtal?', 'Hou die grondtal en tel die eksponente bymekaar: a³ × a⁴ = a⁷'],
  ['How do you divide powers with the same base?', 'Keep the base and subtract the exponents: a⁵ ÷ a² = a³', 'Hoe deel jy magte met dieselfde grondtal?', 'Hou die grondtal en trek die eksponente af: a⁵ ÷ a² = a³'],
  ['Simplify (a³)⁴.', 'a¹², because you multiply the exponents: 3 × 4 = 12', 'Vereenvoudig (a³)⁴.', 'a¹², want jy vermenigvuldig die eksponente: 3 × 4 = 12'],
  ['Simplify (2x)³.', '8x³. The exponent belongs to the 2 as well as the x.', 'Vereenvoudig (2x)³.', '8x³. Die eksponent geld vir die 2 en vir die x.'],
  ['What is any number (except 0) to the power 0?', '1. For example, 5⁰ = 1 and (−7)⁰ = 1.', 'Wat is enige getal (behalwe 0) tot die mag 0?', '1. Byvoorbeeld, 5⁰ = 1 en (−7)⁰ = 1.'],
  ['What is the difference between (−3)² and −3²?', '(−3)² means (−3) × (−3) = 9. In −3² only the 3 is squared, so the answer is −9.', 'Wat is die verskil tussen (−3)² en −3²?', '(−3)² beteken (−3) × (−3) = 9. In −3² word net die 3 gekwadreer, dus is die antwoord −9.'],
  ['What does a number in scientific notation look like?', 'A number from 1 up to, but not including, 10, multiplied by a power of 10', 'Hoe lyk ’n getal in wetenskaplike notasie?', '’n Getal van 1 tot net onder 10, vermenigvuldig met ’n mag van 10'],
  ['Write 47 200 in scientific notation.', '4,72 × 10⁴ (the comma moves 4 places)', 'Skryf 47 200 in wetenskaplike notasie.', '4,72 × 10⁴ (die komma skuif 4 plekke)'],
  ['Work out 2³ × 3² − 16 ÷ 4.', '8 × 9 − 4 = 72 − 4 = 68', 'Bereken 2³ × 3² − 16 ÷ 4.', '8 × 9 − 4 = 72 − 4 = 68'],
]);
deck(4, 'Numeric and Geometric Patterns', 'Numeriese en Geometriese Patrone', 1, [
  ['What is a constant difference?', 'The same number that is added (or subtracted) each time to get the next term', 'Wat is ’n konstante verskil?', 'Dieselfde getal wat elke keer bygetel (of afgetrek) word om die volgende term te kry'],
  ['What is a constant ratio?', 'The same number that each term is multiplied by to get the next term', 'Wat is ’n konstante verhouding?', 'Dieselfde getal waarmee elke term vermenigvuldig word om die volgende term te kry'],
  ['What does Tₙ stand for?', 'The value of the term in position n. T₅ is the fifth term.', 'Waarvoor staan Tₙ?', 'Die waarde van die term in posisie n. T₅ is die vyfde term.'],
  ['Find the rule for 5; 9; 13; 17; …', 'The difference is 4, so start with 4n. For n = 1 you need 5, so Tₙ = 4n + 1.', 'Vind die reël vir 5; 9; 13; 17; …', 'Die verskil is 4, dus begin met 4n. Vir n = 1 het jy 5 nodig, dus Tₙ = 4n + 1.'],
  ['The rule is Tₙ = 4n + 1. What is the 20th term?', '4 × 20 + 1 = 81', 'Die reël is Tₙ = 4n + 1. Wat is die 20ste term?', '4 × 20 + 1 = 81'],
  ['The rule is Tₙ = 4n + 1. Which term is equal to 45?', 'Solve 4n + 1 = 45: 4n = 44, so n = 11. It is the 11th term.', 'Die reël is Tₙ = 4n + 1. Watter term is gelyk aan 45?', 'Los 4n + 1 = 45 op: 4n = 44, dus n = 11. Dit is die 11de term.'],
  ['What is the next term in 3; 12; 48; 192; …?', '768. The constant ratio is 4: 192 × 4 = 768', 'Wat is die volgende term in 3; 12; 48; 192; …?', '768. Die konstante verhouding is 4: 192 × 4 = 768'],
  ['Squares are built in a row with matches: 4; 7; 10; 13; … What is the rule?', 'Each new square needs 3 more matches, so Tₙ = 3n + 1.', 'Vierkante word met vuurhoutjies in ’n ry gebou: 4; 7; 10; 13; … Wat is die reël?', 'Elke nuwe vierkant kort 3 ekstra vuurhoutjies, dus Tₙ = 3n + 1.'],
  ['How can you test whether your rule for a pattern is right?', 'Put n = 1, 2 and 3 into the rule. You must get the first three terms.', 'Hoe toets jy of jou reël vir ’n patroon reg is?', 'Stel n = 1, 2 en 3 in die reël in. Jy moet die eerste drie terme kry.'],
]);
deck(5, 'Functions and Relationships', 'Funksies en Verwantskappe', 1, [
  ['What do input and output mean?', 'The input is the value you put into the rule. The output is the value that comes out.', 'Wat beteken toevoer en uitvoer?', 'Die toevoer is die waarde wat jy in die reël insit. Die uitvoer is die waarde wat uitkom.'],
  ['The rule is × 3, then − 1. What is the output for an input of 4?', '4 × 3 − 1 = 11', 'Die reël is × 3, dan − 1. Wat is die uitvoer vir ’n toevoer van 4?', '4 × 3 − 1 = 11'],
  ['The rule is × 3, then − 1. The output is 20. How do you find the input?', 'Work backwards with inverse operations: (20 + 1) ÷ 3 = 7', 'Die reël is × 3, dan − 1. Die uitvoer is 20. Hoe vind jy die toevoer?', 'Werk terug met inverse bewerkings: (20 + 1) ÷ 3 = 7'],
  ['How do you find the rule from a table where x goes up by 1 each time?', 'The constant change in y is the number in front of x. Then use one pair to find what is added or subtracted.', 'Hoe vind jy die reël uit ’n tabel waar x elke keer met 1 opgaan?', 'Die konstante verandering in y is die getal voor x. Gebruik dan een paar om te vind wat bygetel of afgetrek word.'],
  ['x is 1; 2; 3; 4 and y is 5; 8; 11; 14. What is the rule?', 'y goes up by 3, and 3 × 1 + 2 = 5, so y = 3x + 2.', 'x is 1; 2; 3; 4 en y is 5; 8; 11; 14. Wat is die reël?', 'y gaan met 3 op, en 3 × 1 + 2 = 5, dus y = 3x + 2.'],
  ['Write as a formula: “Multiply the input by 5 and subtract 4.”', 'y = 5x − 4', 'Skryf as ’n formule: “Vermenigvuldig die toevoer met 5 en trek 4 af.”', 'y = 5x − 4'],
  ['A plumber charges R150 to come out and R80 per hour. What is the formula for the cost of h hours?', 'Cost = 80h + 150', '’n Loodgieter vra R150 om uit te kom en R80 per uur. Wat is die formule vir die koste van h ure?', 'Koste = 80h + 150'],
  ['Are y = 2(x + 3) and y = 2x + 3 equivalent?', 'No. 2(x + 3) = 2x + 6. The 2 multiplies both terms in the bracket.', 'Is y = 2(x + 3) en y = 2x + 3 ekwivalent?', 'Nee. 2(x + 3) = 2x + 6. Die 2 vermenigvuldig albei terme in die hakie.'],
  ['In y = 3x + 2, which are the variables and which number is the constant?', 'x and y are variables because they can change. 2 is the constant, and 3 is the coefficient of x.', 'Watter is die veranderlikes in y = 3x + 2, en watter getal is die konstante?', 'x en y is veranderlikes, want hulle kan verander. 2 is die konstante, en 3 is die koëffisiënt van x.'],
]);
deck(6, 'Algebraic Expressions', 'Algebraïese Uitdrukkings', 1, [
  ['What is a coefficient?', 'The number that multiplies a variable. In 7x the coefficient is 7, and in −x it is −1.', 'Wat is ’n koëffisiënt?', 'Die getal wat ’n veranderlike vermenigvuldig. In 7x is die koëffisiënt 7, en in −x is dit −1.'],
  ['What do we call an expression with one, two and three terms?', 'Monomial, binomial and trinomial', 'Wat noem ons ’n uitdrukking met een, twee en drie terme?', 'Monoom, binoom en trinoom'],
  ['What are like terms?', 'Terms with exactly the same variables and the same exponents, like 4x² and −2x²', 'Wat is gelyksoortige terme?', 'Terme met presies dieselfde veranderlikes en dieselfde eksponente, soos 4x² en −2x²'],
  ['Simplify 3x² + 5x − 2x² − 3x.', 'x² + 2x. The x² terms and the x terms stay apart.', 'Vereenvoudig 3x² + 5x − 2x² − 3x.', 'x² + 2x. Die x²-terme en die x-terme bly apart.'],
  ['What happens to the signs when you subtract a bracket?', 'Every sign inside changes: −(3x − 2) = −3x + 2', 'Wat gebeur met die tekens wanneer jy ’n hakie aftrek?', 'Elke teken binne-in verander: −(3x − 2) = −3x + 2'],
  ['Multiply 3x² × 4x³.', '12x⁵. Multiply the numbers and add the exponents.', 'Vermenigvuldig 3x² × 4x³.', '12x⁵. Vermenigvuldig die getalle en tel die eksponente bymekaar.'],
  ['Multiply out −2x(3x − 4).', '−6x² + 8x. A negative times a negative is positive.', 'Vermenigvuldig −2x(3x − 4) uit.', '−6x² + 8x. Negatief maal negatief is positief.'],
  ['Simplify (6x³ + 9x²) ÷ 3x.', '2x² + 3x. Divide every term by 3x.', 'Vereenvoudig (6x³ + 9x²) ÷ 3x.', '2x² + 3x. Deel elke term deur 3x.'],
  ['What is the value of x² − 2x when x = −3?', '(−3)² − 2(−3) = 9 + 6 = 15. Put negative values in brackets.', 'Wat is die waarde van x² − 2x as x = −3?', '(−3)² − 2(−3) = 9 + 6 = 15. Sit negatiewe waardes tussen hakies.'],
  ['What is √(16x⁴)?', '4x², because 4x² × 4x² = 16x⁴', 'Wat is √(16x⁴)?', '4x², want 4x² × 4x² = 16x⁴'],
]);
deck(7, 'Algebraic Equations', 'Algebraïese Vergelykings', 1, [
  ['What is the difference between an expression and an equation?', 'An equation has an equals sign and can be solved. An expression has no equals sign and can only be simplified.', 'Wat is die verskil tussen ’n uitdrukking en ’n vergelyking?', '’n Vergelyking het ’n gelykaanteken en kan opgelos word. ’n Uitdrukking het nie ’n gelykaanteken nie en kan net vereenvoudig word.'],
  ['What is the golden rule when you solve an equation?', 'What you do to one side, you must do to the other side as well', 'Wat is die goue reël wanneer jy ’n vergelyking oplos?', 'Wat jy aan die een kant doen, moet jy ook aan die ander kant doen'],
  ['Solve 4x − 3 = 13.', 'Add 3: 4x = 16. Divide by 4: x = 4', 'Los op: 4x − 3 = 13', 'Tel 3 by: 4x = 16. Deel deur 4: x = 4'],
  ['Solve 5x + 3 = 2x + 12.', 'Subtract 2x: 3x + 3 = 12. Then 3x = 9, so x = 3', 'Los op: 5x + 3 = 2x + 12', 'Trek 2x af: 3x + 3 = 12. Dan 3x = 9, dus x = 3'],
  ['Solve 3(x + 4) = 2x + 17.', '3x + 12 = 2x + 17, so x = 5', 'Los op: 3(x + 4) = 2x + 17', '3x + 12 = 2x + 17, dus x = 5'],
  ['Solve x/3 = 5.', 'Multiply both sides by 3: x = 15', 'Los op: x/3 = 5', 'Vermenigvuldig albei kante met 3: x = 15'],
  ['How do you check the solution of an equation?', 'Put it back into both sides of the original equation. The left side must equal the right side.', 'Hoe toets jy die oplossing van ’n vergelyking?', 'Vervang dit in albei kante van die oorspronklike vergelyking. Die linkerkant moet gelyk wees aan die regterkant.'],
  ['How do you write two consecutive numbers with x?', 'x and x + 1', 'Hoe skryf jy twee opeenvolgende getalle met x?', 'x en x + 1'],
  ['The sum of two consecutive numbers is 47. Find them.', 'x + (x + 1) = 47, so 2x = 46 and x = 23. The numbers are 23 and 24.', 'Die som van twee opeenvolgende getalle is 47. Bepaal hulle.', 'x + (x + 1) = 47, dus 2x = 46 en x = 23. Die getalle is 23 en 24.'],
  ['A rectangle is 3 cm longer than it is wide. Its perimeter is 38 cm. How wide is it?', '2(x + x + 3) = 38, so 2x + 3 = 19 and x = 8. It is 8 cm wide.', '’n Reghoek is 3 cm langer as wat dit breed is. Sy omtrek is 38 cm. Hoe breed is dit?', '2(x + x + 3) = 38, dus 2x + 3 = 19 en x = 8. Dit is 8 cm breed.'],
]);

/* ───────── Term 2 ───────── */
deck(8, 'Constructions', 'Konstruksies', 2, [
  ['Which tools may you use for a construction?', 'A compass and a ruler. No protractor.', 'Watter gereedskap mag jy vir ’n konstruksie gebruik?', '’n Passer en ’n liniaal. Geen gradeboog nie.'],
  ['Why must you never rub out the arcs of a construction?', 'They show how you made the construction, and they earn marks', 'Hoekom mag jy nooit die boë van ’n konstruksie uitvee nie?', 'Hulle wys hoe jy die konstruksie gemaak het, en hulle verdien punte'],
  ['In ∠ABC, which letter is the vertex of the angle?', 'B, the middle letter', 'Watter letter is die hoekpunt van ∠ABC?', 'B, die middelste letter'],
  ['What is a perpendicular bisector?', 'A line that cuts a line segment in half at 90°', 'Wat is ’n middelloodlyn?', '’n Lyn wat ’n lynstuk teen 90° in die helfte sny'],
  ['How wide must the compass be to construct a perpendicular bisector?', 'More than half the length of the segment, otherwise the arcs do not cross', 'Hoe wyd moet die passer wees om ’n middelloodlyn te konstrueer?', 'Meer as die helfte van die lynstuk se lengte, anders kruis die boë nie'],
  ['Why does the construction of 60° work?', 'With one compass width you make an equilateral triangle, and all its angles are 60°', 'Hoekom werk die konstruksie van 60°?', 'Met een passerwydte maak jy ’n gelyksydige driehoek, en al sy hoeke is 60°'],
  ['How do you construct 30° and 45°?', 'Bisect 60° to get 30°. Bisect 90° to get 45°.', 'Hoe konstrueer jy 30° en 45°?', 'Halveer 60° om 30° te kry. Halveer 90° om 45° te kry.'],
  ['Which four sets of information fix a triangle?', 'SSS, SAS (two sides and the angle between them), ASA (two angles and the side between them) and RHS', 'Watter vier stelle inligting bepaal ’n driehoek?', 'SSS, SHS (twee sye en die hoek tussen hulle), HSH (twee hoeke en die sy tussen hulle) en RSS'],
  ['Do three angles fix a triangle?', 'No. Triangles of different sizes can have the same three angles.', 'Bepaal drie hoeke ’n driehoek?', 'Nee. Driehoeke van verskillende groottes kan dieselfde drie hoeke hê.'],
  ['How do you break up a quadrilateral to construct it?', 'Draw a diagonal. It makes two triangles, and you construct them one by one.', 'Hoe verdeel jy ’n vierhoek om dit te konstrueer?', 'Trek ’n diagonaal. Dit maak twee driehoeke, en jy konstrueer hulle een vir een.'],
]);
deck(9, 'Geometry of Straight Lines', 'Meetkunde van Reguit Lyne', 2, [
  ['What do angles on a straight line add up to?', '180°', 'Tot hoeveel tel hoeke op ’n reguit lyn op?', '180°'],
  ['What do angles around a point add up to?', '360°', 'Tot hoeveel tel hoeke om ’n punt op?', '360°'],
  ['What do you know about vertically opposite angles?', 'They are equal. They form where two straight lines cross.', 'Wat weet jy van regoorstaande hoeke?', 'Hulle is gelyk. Hulle vorm waar twee reguit lyne kruis.'],
  ['What is a transversal?', 'A line that cuts two or more other lines', 'Wat is ’n transversaal?', '’n Lyn wat twee of meer ander lyne sny'],
  ['Where are corresponding angles, and when are they equal?', 'In the same position at each crossing (F shape). They are equal when the lines are parallel.', 'Waar is ooreenkomstige hoeke, en wanneer is hulle gelyk?', 'In dieselfde posisie by elke snypunt (F-vorm). Hulle is gelyk wanneer die lyne ewewydig is.'],
  ['Where are alternate angles, and when are they equal?', 'Between the lines, on opposite sides of the transversal (Z shape). They are equal when the lines are parallel.', 'Waar is verwisselende hoeke, en wanneer is hulle gelyk?', 'Tussen die lyne, aan teenoorgestelde kante van die transversaal (Z-vorm). Hulle is gelyk wanneer die lyne ewewydig is.'],
  ['What do co-interior angles between parallel lines add up to?', '180°. They are between the lines on the same side of the transversal (C shape).', 'Tot hoeveel tel mede-binnehoeke tussen ewewydige lyne op?', '180°. Hulle is tussen die lyne aan dieselfde kant van die transversaal (C-vorm).'],
  ['Two co-interior angles between parallel lines are x and 65°. Find x.', '180° − 65° = 115°', 'Twee mede-binnehoeke tussen ewewydige lyne is x en 65°. Bepaal x.', '180° − 65° = 115°'],
  ['Angles on a straight line are 2x and x + 30°. Find x.', '2x + x + 30° = 180°, so 3x = 150° and x = 50°', 'Hoeke op ’n reguit lyn is 2x en x + 30°. Bepaal x.', '2x + x + 30° = 180°, dus 3x = 150° en x = 50°'],
  ['What must you write next to every angle that you calculate?', 'A reason, such as “vertically opposite angles” or “corresponding angles; AB ∥ CD”', 'Wat moet jy langs elke hoek skryf wat jy bereken?', '’n Rede, soos “regoorstaande hoeke” of “ooreenkomstige hoeke; AB ∥ CD”'],
]);
deck(10, 'Geometry of 2D Shapes', 'Meetkunde van 2D-Vorms', 2, [
  ['What do the angles of a triangle add up to? And of a quadrilateral?', 'Triangle: 180°. Quadrilateral: 360°.', 'Tot hoeveel tel die hoeke van ’n driehoek op? En van ’n vierhoek?', 'Driehoek: 180°. Vierhoek: 360°.'],
  ['What is the rule for the exterior angle of a triangle?', 'It is equal to the sum of the two interior angles that are not next to it', 'Wat is die reël vir die buitehoek van ’n driehoek?', 'Dit is gelyk aan die som van die twee binnehoeke wat nie langs dit is nie'],
  ['The angle between the equal sides of an isosceles triangle is 40°. How big is each base angle?', '(180° − 40°) ÷ 2 = 70°', 'Die hoek tussen die gelyke sye van ’n gelykbenige driehoek is 40°. Hoe groot is elke basishoek?', '(180° − 40°) ÷ 2 = 70°'],
  ['Name four properties of a parallelogram.', 'Opposite sides are parallel, opposite sides are equal, opposite angles are equal, and the diagonals bisect each other', 'Noem vier eienskappe van ’n parallelogram.', 'Teenoorstaande sye is ewewydig, teenoorstaande sye is gelyk, teenoorstaande hoeke is gelyk, en die diagonale halveer mekaar'],
  ['What is special about the diagonals of a rhombus?', 'They bisect each other at 90°', 'Wat is besonders aan die diagonale van ’n ruit?', 'Hulle halveer mekaar teen 90°'],
  ['What is the difference between a trapezium and a kite?', 'A trapezium has one pair of parallel sides. A kite has two pairs of equal sides that lie next to each other.', 'Wat is die verskil tussen ’n trapesium en ’n vlieër?', '’n Trapesium het een paar ewewydige sye. ’n Vlieër het twee pare gelyke sye wat langs mekaar lê.'],
  ['What does congruent mean?', 'Exactly the same shape and the same size', 'Wat beteken kongruent?', 'Presies dieselfde vorm en dieselfde grootte'],
  ['Name the four conditions for congruent triangles.', 'SSS, SAS, AAS and RHS', 'Noem die vier voorwaardes vir kongruente driehoeke.', 'SSS, SHS, HHS en RSS'],
  ['What does similar mean?', 'The same shape, but not always the same size. Matching angles are equal and matching sides are in the same ratio.', 'Wat beteken gelykvormig?', 'Dieselfde vorm, maar nie altyd dieselfde grootte nie. Ooreenstemmende hoeke is gelyk en ooreenstemmende sye is in dieselfde verhouding.'],
  ['Two triangles are similar. A side of 6 cm matches a side of 9 cm. What does a side of 8 cm match?', 'Scale factor: 9 ÷ 6 = 1,5. Then 8 × 1,5 = 12, so 12 cm', 'Twee driehoeke is gelykvormig. ’n Sy van 6 cm pas by ’n sy van 9 cm. Waarby pas ’n sy van 8 cm?', 'Skaalfaktor: 9 ÷ 6 = 1,5. Dan 8 × 1,5 = 12, dus 12 cm'],
]);

/* ───────── Term 3 ───────── */
deck(11, 'Common Fractions', 'Gewone Breuke', 3, [
  ['How do you change 2 3/4 to an improper fraction?', '(2 × 4 + 3)/4 = 11/4', 'Hoe skryf jy 2 3/4 as ’n onegte breuk?', '(2 × 4 + 3)/4 = 11/4'],
  ['Work out 2/3 + 3/4.', '8/12 + 9/12 = 17/12 = 1 5/12', 'Bereken 2/3 + 3/4.', '8/12 + 9/12 = 17/12 = 1 5/12'],
  ['What must you do first with mixed numbers before you multiply or divide?', 'Change them to improper fractions', 'Wat moet jy eers met gemengde getalle doen voordat jy vermenigvuldig of deel?', 'Skryf hulle as onegte breuke'],
  ['Do you need a common denominator to multiply fractions?', 'No. Multiply numerator by numerator and denominator by denominator: 2/3 × 3/5 = 6/15 = 2/5', 'Het jy ’n gemene noemer nodig om breuke te vermenigvuldig?', 'Nee. Vermenigvuldig teller met teller en noemer met noemer: 2/3 × 3/5 = 6/15 = 2/5'],
  ['How do you divide by a fraction?', 'Multiply by its reciprocal: 3/4 ÷ 2/3 = 3/4 × 3/2 = 9/8', 'Hoe deel jy deur ’n breuk?', 'Vermenigvuldig met sy omgekeerde: 3/4 ÷ 2/3 = 3/4 × 3/2 = 9/8'],
  ['What is √(9/16)? And (2/3)²?', '√(9/16) is 3/4, and (2/3)² is 4/9. Do the numerator and the denominator separately.', 'Wat is √(9/16)? En (2/3)²?', '√(9/16) is 3/4, en (2/3)² is 4/9. Doen die teller en die noemer apart.'],
  ['Write 45 minutes as a fraction of 1 hour.', 'Use the same unit: 45/60 = 3/4', 'Skryf 45 minute as ’n breuk van 1 uur.', 'Gebruik dieselfde eenheid: 45/60 = 3/4'],
  ['Write 3/8 as a percentage.', '3 ÷ 8 × 100 = 37,5, so 37,5%', 'Skryf 3/8 as ’n persentasie.', '3 ÷ 8 × 100 = 37,5, dus 37,5%'],
  ['A price goes up from R350 to R392. What is the percentage increase?', '42/350 × 100 = 12, so 12%. Divide by the original price.', '’n Prys styg van R350 na R392. Wat is die persentasietoename?', '42/350 × 100 = 12, dus 12%. Deel deur die oorspronklike prys.'],
  ['R200 decreases by 10%. What is the quick way to work out the new amount?', '90% is left: 200 × 0,9 = 180, so R180', 'R200 verminder met 10%. Wat is die vinnige manier om die nuwe bedrag te bereken?', '90% bly oor: 200 × 0,9 = 180, dus R180'],
]);
deck(12, 'Decimal Fractions', 'Desimale Breuke', 3, [
  ['In 34,758, what is the value of the 5?', '5 hundredths: 0,05', 'Wat is die waarde van die 5 in 34,758?', '5 honderdstes: 0,05'],
  ['Which is greater: 0,45 or 0,405?', '0,45. Write both with three decimal places: 0,450 is more than 0,405.', 'Watter een is groter: 0,45 of 0,405?', '0,45. Skryf albei met drie desimale plekke: 0,450 is meer as 0,405.'],
  ['Write 0,35 as a fraction in its simplest form.', '35/100 = 7/20', 'Skryf 0,35 as ’n breuk in sy eenvoudigste vorm.', '35/100 = 7/20'],
  ['What is the most important rule when you add or subtract decimals?', 'Write the decimal commas under one another: 12,34 + 5,7 = 18,04', 'Wat is die belangrikste reël wanneer jy desimale optel of aftrek?', 'Skryf die desimale kommas onder mekaar: 12,34 + 5,7 = 18,04'],
  ['How do you know where the comma goes in 2,4 × 1,5?', 'Count the decimal places: 1 + 1 = 2. 24 × 15 = 360, so the answer is 3,60 = 3,6', 'Hoe weet jy waar die komma in 2,4 × 1,5 kom?', 'Tel die desimale plekke: 1 + 1 = 2. 24 × 15 = 360, dus is die antwoord 3,60 = 3,6'],
  ['Work out 4,8 ÷ 0,4.', 'Multiply both numbers by 10: 48 ÷ 4 = 12', 'Bereken 4,8 ÷ 0,4.', 'Vermenigvuldig albei getalle met 10: 48 ÷ 4 = 12'],
  ['What is 0,4²?', '0,4 × 0,4 = 0,16. It is not 1,6.', 'Wat is 0,4²?', '0,4 × 0,4 = 0,16. Dit is nie 1,6 nie.'],
  ['What is √0,16? And ∛0,008?', '0,4 and 0,2, because 0,2 × 0,2 × 0,2 = 0,008', 'Wat is √0,16? En ∛0,008?', '0,4 en 0,2, want 0,2 × 0,2 × 0,2 = 0,008'],
  ['Round 3,746 off to two decimal places.', '3,75. The third decimal is 6, so round up.', 'Rond 3,746 af tot twee desimale plekke.', '3,75. Die derde desimaal is 6, dus rond jy op.'],
  ['Estimate 4,87 × 3,12.', 'About 15, because 5 × 3 = 15', 'Skat 4,87 × 3,12.', 'Omtrent 15, want 5 × 3 = 15'],
]);
deck(13, 'Theorem of Pythagoras', 'Stelling van Pythagoras', 3, [
  ['What does the theorem of Pythagoras say?', 'In a right-angled triangle, the square of the hypotenuse is equal to the sum of the squares of the other two sides: c² = a² + b²', 'Wat sê die stelling van Pythagoras?', 'In ’n reghoekige driehoek is die kwadraat van die skuinssy gelyk aan die som van die kwadrate van die ander twee sye: c² = a² + b²'],
  ['Which side is the hypotenuse?', 'The side opposite the right angle. It is always the longest side.', 'Watter sy is die skuinssy?', 'Die sy teenoor die regte hoek. Dit is altyd die langste sy.'],
  ['The two short sides are 3 cm and 4 cm. How long is the hypotenuse?', '3² + 4² = 9 + 16 = 25, and √25 = 5, so 5 cm', 'Die twee kort sye is 3 cm en 4 cm. Hoe lank is die skuinssy?', '3² + 4² = 9 + 16 = 25, en √25 = 5, dus 5 cm'],
  ['The hypotenuse is 13 cm and one side is 5 cm. How long is the other side?', '13² − 5² = 169 − 25 = 144, and √144 = 12, so 12 cm', 'Die skuinssy is 13 cm en een sy is 5 cm. Hoe lank is die ander sy?', '13² − 5² = 169 − 25 = 144, en √144 = 12, dus 12 cm'],
  ['When do you add the squares and when do you subtract them?', 'Add to find the hypotenuse. Subtract to find a short side.', 'Wanneer tel jy die kwadrate op en wanneer trek jy hulle af?', 'Tel op om die skuinssy te vind. Trek af om ’n kort sy te vind.'],
  ['A triangle has sides 6, 7 and 9. Is it right-angled?', 'No. 6² + 7² = 36 + 49 = 85, but 9² = 81.', '’n Driehoek het sye 6, 7 en 9. Is dit reghoekig?', 'Nee. 6² + 7² = 36 + 49 = 85, maar 9² = 81.'],
  ['An isosceles triangle has sides 10, 10 and 12. How high is it?', 'The height halves the base: 10² − 6² = 100 − 36 = 64, and √64 = 8, so the height is 8', '’n Gelykbenige driehoek het sye 10, 10 en 12. Hoe hoog is dit?', 'Die hoogte halveer die basis: 10² − 6² = 100 − 36 = 64, en √64 = 8, dus is die hoogte 8'],
  ['A ladder of 5 m has its foot 3 m from the wall. How high does it reach?', '5² − 3² = 25 − 9 = 16, and √16 = 4, so 4 m', '’n Leer van 5 m se voet is 3 m van die muur af. Hoe hoog kom dit?', '5² − 3² = 25 − 9 = 16, en √16 = 4, dus 4 m'],
  ['A rectangle is 8 cm by 6 cm. How long is its diagonal?', '8² + 6² = 64 + 36 = 100, and √100 = 10, so 10 cm', '’n Reghoek is 8 cm by 6 cm. Hoe lank is sy diagonaal?', '8² + 6² = 64 + 36 = 100, en √100 = 10, dus 10 cm'],
]);
deck(14, 'Area and Perimeter', 'Oppervlakte en Omtrek', 3, [
  ['What is the difference between perimeter and area?', 'Perimeter is the distance around a shape (cm). Area is the surface inside it (cm²).', 'Wat is die verskil tussen omtrek en oppervlakte?', 'Omtrek is die afstand om ’n vorm (cm). Oppervlakte is die vlak binne-in (cm²).'],
  ['What are the formulas for the circumference and the area of a circle?', 'Circumference = 2πr and area = πr²', 'Wat is die formules vir die omtrek en die oppervlakte van ’n sirkel?', 'Omtrek = 2πr en oppervlakte = πr²'],
  ['How do you find the area of a triangle?', '½ × base × height. The height must be perpendicular to the base.', 'Hoe bereken jy die oppervlakte van ’n driehoek?', '½ × basis × hoogte. Die hoogte moet loodreg op die basis wees.'],
  ['How do you find the area of a trapezium?', '½ × (sum of the parallel sides) × height', 'Hoe bereken jy die oppervlakte van ’n trapesium?', '½ × (som van die ewewydige sye) × hoogte'],
  ['How do you find the area of a parallelogram?', 'Base × perpendicular height, not base × slanted side', 'Hoe bereken jy die oppervlakte van ’n parallelogram?', 'Basis × loodregte hoogte, nie basis × skuins sy nie'],
  ['The perimeter of a rectangle is 54 cm and its length is 16 cm. How wide is it?', '54 ÷ 2 = 27, and 27 − 16 = 11, so 11 cm', 'Die omtrek van ’n reghoek is 54 cm en sy lengte is 16 cm. Hoe breed is dit?', '54 ÷ 2 = 27, en 27 − 16 = 11, dus 11 cm'],
  ['A triangle has an area of 36 cm² and a base of 8 cm. How high is it?', '36 = ½ × 8 × h, so 36 = 4h and h = 9. The height is 9 cm.', '’n Driehoek het ’n oppervlakte van 36 cm² en ’n basis van 8 cm. Hoe hoog is dit?', '36 = ½ × 8 × h, dus 36 = 4h en h = 9. Die hoogte is 9 cm.'],
  ['How many cm² are there in 1 m²?', '100 × 100 = 10 000, so 10 000 cm²', 'Hoeveel cm² is daar in 1 m²?', '100 × 100 = 10 000, dus 10 000 cm²'],
  ['How do you find the perimeter of a semicircle?', 'Half the circumference plus the diameter: πr + 2r', 'Hoe bereken jy die omtrek van ’n halfsirkel?', 'Die helfte van die sirkel se omtrek plus die middellyn: πr + 2r'],
  ['How do you find the area of a shape with a hole in it?', 'Area of the whole shape minus the area of the hole', 'Hoe bereken jy die oppervlakte van ’n vorm met ’n gat in?', 'Oppervlakte van die hele vorm minus die oppervlakte van die gat'],
]);
deck(15, 'Surface Area and Volume', 'Oppervlak en Volume', 3, [
  ['What is surface area?', 'The total area of all the faces of a 3D object', 'Wat is buite-oppervlakte?', 'Die totale oppervlakte van al die vlakke van ’n 3D-voorwerp'],
  ['What is the surface area of a cube with sides of 4 cm?', '6 × 4² = 96, so 96 cm². A cube has 6 equal faces.', 'Wat is die buite-oppervlakte van ’n kubus met sye van 4 cm?', '6 × 4² = 96, dus 96 cm². ’n Kubus het 6 gelyke vlakke.'],
  ['What is the formula for the surface area of a rectangular prism?', '2(lb + lh + bh): three pairs of equal faces', 'Wat is die formule vir die buite-oppervlakte van ’n reghoekige prisma?', '2(lb + lh + bh): drie pare gelyke vlakke'],
  ['Which faces does a triangular prism have?', '2 triangles and 3 rectangles', 'Watter vlakke het ’n driehoekige prisma?', '2 driehoeke en 3 reghoeke'],
  ['How do you find the volume of any prism?', 'Area of the base × height (or length) of the prism', 'Hoe bereken jy die volume van enige prisma?', 'Oppervlakte van die basis × hoogte (of lengte) van die prisma'],
  ['A triangular prism has a triangle with base 8 cm and height 5 cm, and it is 12 cm long. What is its volume?', '½ × 8 × 5 is 20, and 20 × 12 = 240, so 240 cm³', '’n Driehoekige prisma het ’n driehoek met basis 8 cm en hoogte 5 cm, en dit is 12 cm lank. Wat is die volume?', '½ × 8 × 5 is 20, en 20 × 12 = 240, dus 240 cm³'],
  ['How are cm³, ml and litres linked?', '1 cm³ holds 1 ml, and 1 000 cm³ holds 1 litre', 'Hoe hou cm³, ml en liter verband?', '1 cm³ hou 1 ml, en 1 000 cm³ hou 1 liter'],
  ['How many litres does 1 m³ hold?', '1 000 litres', 'Hoeveel liter hou 1 m³?', '1 000 liter'],
  ['A fish tank is 50 cm by 30 cm by 40 cm. How many litres does it hold?', '50 × 30 × 40 = 60 000, so 60 000 cm³. 60 000 ÷ 1 000 = 60, so 60 litres', '’n Vistenk is 50 cm by 30 cm by 40 cm. Hoeveel liter hou dit?', '50 × 30 × 40 = 60 000, dus 60 000 cm³. 60 000 ÷ 1 000 = 60, dus 60 liter'],
  ['All the sides of a cube are doubled. What happens to its surface area and its volume?', 'The surface area becomes 4 times as big and the volume becomes 8 times as big', 'Al die sye van ’n kubus word verdubbel. Wat gebeur met sy buite-oppervlakte en sy volume?', 'Die buite-oppervlakte word 4 keer so groot en die volume word 8 keer so groot'],
]);
deck(16, 'Data Handling', 'Datahantering', 3, [
  ['What is the difference between a population and a sample?', 'The population is the whole group. A sample is a smaller group chosen to represent it.', 'Wat is die verskil tussen ’n populasie en ’n steekproef?', 'Die populasie is die hele groep. ’n Steekproef is ’n kleiner groep wat gekies word om dit te verteenwoordig.'],
  ['What is the difference between discrete and continuous data?', 'Discrete data is counted (number of brothers). Continuous data is measured (height).', 'Wat is die verskil tussen diskrete en aaneenlopende data?', 'Diskrete data word getel (aantal broers). Aaneenlopende data word gemeet (lengte).'],
  ['How do you find the mean?', 'Add all the values and divide by the number of values', 'Hoe bereken jy die gemiddelde?', 'Tel al die waardes op en deel deur die aantal waardes'],
  ['How do you find the median of an even number of values?', 'Put the values in order and take the mean of the two in the middle', 'Hoe vind jy die mediaan van ’n ewe aantal waardes?', 'Rangskik die waardes en neem die gemiddelde van die twee in die middel'],
  ['What are the mode and the range?', 'The mode is the value that appears most often. The range is the highest value minus the lowest value.', 'Wat is die modus en die variasiewydte?', 'Die modus is die waarde wat die meeste voorkom. Die variasiewydte is die hoogste waarde minus die laagste waarde.'],
  ['How does a histogram differ from a bar graph?', 'The bars of a histogram touch, because the data is numerical and grouped into intervals', 'Hoe verskil ’n histogram van ’n staafgrafiek?', 'Die stawe van ’n histogram raak aan mekaar, want die data is numeries en in intervalle gegroepeer'],
  ['15 of 40 learners play soccer. How big is that slice of the pie chart?', '15 ÷ 40 × 360 = 135, so 135°', '15 van 40 leerders speel sokker. Hoe groot is daardie sektor van die sirkelgrafiek?', '15 ÷ 40 × 360 = 135, dus 135°'],
  ['What is an outlier, and which average does it change most?', 'A value far away from the rest. It pulls the mean, but it hardly changes the median.', 'Wat is ’n uitskieter, en watter maatstaf verander dit die meeste?', '’n Waarde ver van die res af. Dit trek die gemiddelde, maar dit verander die mediaan skaars.'],
  ['How can a graph mislead you?', 'The vertical axis may not start at 0, the intervals may be unequal, or the labels may be missing', 'Hoe kan ’n grafiek jou mislei?', 'Die vertikale as begin dalk nie by 0 nie, die intervalle is dalk ongelyk, of die byskrifte ontbreek dalk'],
  ['Which graph shows best how something changes over time?', 'A line graph', 'Watter grafiek wys die beste hoe iets oor tyd verander?', '’n Lyngrafiek'],
]);

/* ───────── Term 4 ───────── */
deck(17, 'Probability', 'Waarskynlikheid', 4, [
  ['How do you calculate the probability of an event?', 'Number of favourable outcomes ÷ total number of outcomes', 'Hoe bereken jy die waarskynlikheid van ’n gebeurtenis?', 'Aantal gunstige uitkomste ÷ totale aantal uitkomste'],
  ['What do probabilities of 0 and 1 mean?', '0 means impossible and 1 means certain. Every probability lies from 0 to 1.', 'Wat beteken waarskynlikhede van 0 en 1?', '0 beteken onmoontlik en 1 beteken seker. Elke waarskynlikheid lê van 0 tot 1.'],
  ['You roll a fair die. What is P(even number)?', '3/6 = 1/2 (the outcomes 2, 4 and 6)', 'Jy gooi ’n regverdige dobbelsteen. Wat is P(ewe getal)?', '3/6 = 1/2 (die uitkomste 2, 4 en 6)'],
  ['P(rain) is 0,3. What is P(no rain)?', '1 − 0,3 = 0,7', 'P(reën) is 0,3. Wat is P(geen reën)?', '1 − 0,3 = 0,7'],
  ['What is a sample space?', 'The set of all the possible outcomes', 'Wat is ’n uitkomsruimte?', 'Die versameling van al die moontlike uitkomste'],
  ['How many outcomes are there if you toss a coin and roll a die?', '2 × 6 = 12', 'Hoeveel uitkomste is daar as jy ’n muntstuk en ’n dobbelsteen gooi?', '2 × 6 = 12'],
  ['You toss two coins. What is P(at least one head)?', '3/4. Of the outcomes HH, HT, TH and TT, only TT has no head.', 'Jy gooi twee muntstukke. Wat is P(ten minste een kop)?', '3/4. Van die uitkomste KK, KS, SK en SS het net SS geen kop nie.'],
  ['What is relative frequency?', 'The number of times something happened ÷ the number of trials', 'Wat is relatiewe frekwensie?', 'Die aantal kere wat iets gebeur het ÷ die aantal pogings'],
  ['A coin lands on heads 47 times in 100 tosses. Is it unfair?', 'Not necessarily. 0,47 is close to the theoretical 0,5. Small differences are normal.', '’n Muntstuk val 47 keer uit 100 gooie op kop. Is dit onregverdig?', 'Nie noodwendig nie. 0,47 is naby die teoretiese 0,5. Klein verskille is normaal.'],
  ['What happens to relative frequency when you do more and more trials?', 'It gets closer to the theoretical probability', 'Wat gebeur met relatiewe frekwensie as jy al hoe meer pogings doen?', 'Dit kom nader aan die teoretiese waarskynlikheid'],
]);
deck(18, 'Transformation Geometry', 'Transformasiemeetkunde', 4, [
  ['What are the object and the image?', 'The object is the shape before the transformation. The image is the shape after it.', 'Wat is die voorwerp en die beeld?', 'Die voorwerp is die vorm voor die transformasie. Die beeld is die vorm daarna.'],
  ['What is a translation?', 'A slide: every point moves the same distance in the same direction', 'Wat is ’n translasie?', '’n Skuif: elke punt beweeg dieselfde afstand in dieselfde rigting'],
  ['Translate (2 ; 5) by 3 units right and 4 units down.', '(5 ; 1). Add 3 to x and subtract 4 from y.', 'Transleer (2 ; 5) met 3 eenhede na regs en 4 eenhede af.', '(5 ; 1). Tel 3 by x en trek 4 van y af.'],
  ['What happens to (x ; y) when you reflect it in the x-axis?', '(x ; −y). Only the sign of y changes.', 'Wat gebeur met (x ; y) wanneer jy dit in die x-as spieël?', '(x ; −y). Net die teken van y verander.'],
  ['Reflect (4 ; −2) in the y-axis.', '(−4 ; −2)', 'Spieël (4 ; −2) in die y-as.', '(−4 ; −2)'],
  ['Which three things do you need to describe a rotation?', 'The centre, the angle and the direction (clockwise or anticlockwise)', 'Watter drie dinge het jy nodig om ’n rotasie te beskryf?', 'Die middelpunt, die hoek en die rigting (kloksgewys of antikloksgewys)'],
  ['Which transformations keep the size of the shape?', 'Translation, reflection and rotation. The image is congruent to the object.', 'Watter transformasies behou die grootte van die vorm?', 'Translasie, spieëling en rotasie. Die beeld is kongruent aan die voorwerp.'],
  ['What stays the same in an enlargement?', 'The angles, and so the shape. Every length is multiplied by the scale factor.', 'Wat bly dieselfde in ’n vergroting?', 'Die hoeke, en dus die vorm. Elke lengte word met die skaalfaktor vermenigvuldig.'],
  ['What does a scale factor of ½ do to a shape?', 'It makes every length half as long: a reduction', 'Wat doen ’n skaalfaktor van ½ aan ’n vorm?', 'Dit maak elke lengte die helfte so lank: ’n verkleining'],
]);
deck(19, 'Geometry of 3D Shapes', 'Meetkunde van 3D-Vorms', 4, [
  ['What are faces, edges and vertices?', 'Faces are the surfaces, edges are the lines where two faces meet, and vertices are the corners', 'Wat is vlakke, rande en hoekpunte?', 'Vlakke is die oppervlakke, rande is die lyne waar twee vlakke ontmoet, en hoekpunte is die hoeke'],
  ['How many faces, edges and vertices does a cube have?', '6 faces, 12 edges and 8 vertices', 'Hoeveel vlakke, rande en hoekpunte het ’n kubus?', '6 vlakke, 12 rande en 8 hoekpunte'],
  ['How does a prism differ from a pyramid?', 'A prism has two identical parallel ends. A pyramid has one base, and its triangles meet at one point.', 'Hoe verskil ’n prisma van ’n piramide?', '’n Prisma het twee identiese ewewydige eindvlakke. ’n Piramide het een basis, en sy driehoeke ontmoet by een punt.'],
  ['How do prisms and pyramids get their names?', 'From the shape of the base, for example a hexagonal prism', 'Hoe kry prismas en piramides hulle name?', 'Van die vorm van die basis, byvoorbeeld ’n seshoekige prisma'],
  ['How many faces does a square-based pyramid have?', '5: one square and 4 triangles', 'Hoeveel vlakke het ’n vierkantige piramide?', '5: een vierkant en 4 driehoeke'],
  ['What is Euler’s formula for polyhedra?', 'Faces + vertices − edges = 2', 'Wat is Euler se formule vir veelvlakke?', 'Vlakke + hoekpunte − rande = 2'],
  ['A polyhedron has 5 faces and 6 vertices. How many edges does it have?', '5 + 6 − 2 = 9 edges. It is a triangular prism.', '’n Veelvlak het 5 vlakke en 6 hoekpunte. Hoeveel rande het dit?', '5 + 6 − 2 = 9 rande. Dit is ’n driehoekige prisma.'],
  ['What is a net?', 'A flat shape that folds up to make a 3D object, with no gaps and no overlaps', 'Wat is ’n uitslaanpatroon?', '’n Plat vorm wat opvou om ’n 3D-voorwerp te maak, sonder gapings en sonder oorvleueling'],
  ['Is a cylinder a polyhedron?', 'No. A polyhedron has only flat faces, and a cylinder has a curved surface.', 'Is ’n silinder ’n veelvlak?', 'Nee. ’n Veelvlak het net plat vlakke, en ’n silinder het ’n geboë oppervlak.'],
]);
deck(20, 'Graphs', 'Grafieke', 4, [
  ['How do you read whether a graph is increasing or decreasing?', 'Read from left to right. Up is increasing, down is decreasing and flat is constant.', 'Hoe lees jy of ’n grafiek styg of daal?', 'Lees van links na regs. Op is stygend, af is dalend en plat is konstant.'],
  ['What does a flat part of a distance–time graph mean?', 'The distance does not change, so the person is standing still', 'Wat beteken ’n plat deel van ’n afstand-tyd-grafiek?', 'Die afstand verander nie, dus staan die persoon stil'],
  ['What does a steeper line on a distance–time graph mean?', 'A higher speed', 'Wat beteken ’n steiler lyn op ’n afstand-tyd-grafiek?', '’n Hoër spoed'],
  ['What is the difference between a linear and a non-linear graph?', 'A linear graph is a straight line. A non-linear graph is a curve.', 'Wat is die verskil tussen ’n lineêre en ’n nie-lineêre grafiek?', '’n Lineêre grafiek is ’n reguit lyn. ’n Nie-lineêre grafiek is ’n kromme.'],
  ['When do you not join the points of a graph?', 'When the data is discrete, like a number of people. Values in between make no sense.', 'Wanneer verbind jy nie die punte van ’n grafiek nie?', 'Wanneer die data diskreet is, soos ’n aantal mense. Tussenwaardes maak nie sin nie.'],
  ['On which axis do you put time?', 'On the horizontal axis', 'Op watter as sit jy tyd?', 'Op die horisontale as'],
  ['How do you plot the point (−2 ; 4)?', 'Start at the origin, go 2 to the left and then 4 up', 'Hoe stip jy die punt (−2 ; 4)?', 'Begin by die oorsprong, gaan 2 na links en dan 4 op'],
  ['Where is the point (−4 ; −1): in which quadrant?', 'The third quadrant (bottom left), because x and y are both negative', 'In watter kwadrant lê die punt (−4 ; −1)?', 'Die derde kwadrant (links onder), want x en y is albei negatief'],
  ['Complete the table for y = 2x + 1 when x is 0; 1; 2; 3.', 'y is 1; 3; 5; 7. The points lie on a straight line.', 'Voltooi die tabel vir y = 2x + 1 as x 0; 1; 2; 3 is.', 'y is 1; 3; 5; 7. Die punte lê op ’n reguit lyn.'],
]);

write();
