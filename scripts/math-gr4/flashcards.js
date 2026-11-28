// Memory Mirror flashcards for Grade 4 Mathematics (one deck per Math Magician chapter, EN + AF).
// Run: node scripts/math-gr4/flashcards.js   (writes assets/memory-mirror/math-magician-gr4.json)
// Card: [question EN, answer EN, question AF, answer AF]. Cards are plain text (Memory Mirror shows them with textContent).
// Terms follow the CAPS draft: Ch 1–3 Term 1, Ch 4–7 Term 2, Ch 8–10 Term 3, Ch 11–14 Term 4. Grade 4 has no exam papers.
const fs = require('fs'), path = require('path');

const D = [];
const deck = (n, en, af, term, cards) => D.push({ lesson: 'ch' + n, title: { en, af }, term, papers: [], cards: cards.map((c, i) => ({ id: 'g4c' + n + '-' + String(i + 1).padStart(2, '0'), q: c[0], a: c[1], qAf: c[2], aAf: c[3] })) });

deck(1, 'Whole Numbers', 'Heelgetalle', 1, [
  ['What is the value of the 7 in 4 725?', '700 (7 hundreds)', 'Wat is die waarde van die 7 in 4 725?', '700 (7 honderde)'],
  ['Write 3 000 + 400 + 60 + 2 as one number.', '3 462', 'Skryf 3 000 + 400 + 60 + 2 as een getal.', '3 462'],
  ['Expand 5 908.', '5 000 + 900 + 8 (0 tens)', 'Skryf 5 908 uitgebrei.', '5 000 + 900 + 8 (0 tiene)'],
  ['Which is bigger: 3 089 or 3 098?', '3 098: the thousands and hundreds are the same, and 9 tens is more than 8 tens.', 'Watter een is groter: 3 089 of 3 098?', '3 098: die duisende en honderde is dieselfde, en 9 tiene is meer as 8 tiene.'],
  ['What do the signs < and > mean?', '< means "is less than" (3 < 5); > means "is greater than" (5 > 3). The sign opens towards the bigger number.', 'Wat beteken die tekens < en >?', '< beteken "is kleiner as" (3 < 5); > beteken "is groter as" (5 > 3). Die teken maak oop na die groter getal.'],
  ['Round 2 468 off to the nearest 10.', '2 470 (the units digit 8 is 5 or more, so round up)', 'Rond 2 468 af tot die naaste 10.', '2 470 (die eenhedesyfer 8 is 5 of meer, so rond op)'],
  ['Round 3 250 off to the nearest 100.', '3 300 (the tens digit is 5, so round up)', 'Rond 3 250 af tot die naaste 100.', '3 300 (die tiene-syfer is 5, so rond op)'],
  ['Round 6 499 off to the nearest 1 000.', '6 000 (the hundreds digit 4 is less than 5, so round down)', 'Rond 6 499 af tot die naaste 1 000.', '6 000 (die honderde-syfer 4 is minder as 5, so rond af)'],
  ['Count on in 50s from 1 850: what are the next three numbers?', '1 900 ; 1 950 ; 2 000', 'Tel aan in 50\'e van 1 850: wat is die volgende drie getalle?', '1 900 ; 1 950 ; 2 000'],
  ['How do you check the answer to 5 000 − 1 750 = 3 250?', 'Add: 3 250 + 1 750 = 5 000. Addition and subtraction undo each other.', 'Hoe kontroleer jy die antwoord van 5 000 − 1 750 = 3 250?', 'Tel op: 3 250 + 1 750 = 5 000. Optel en aftrek maak mekaar ongedaan.'],
  ['What is the sum of two numbers?', 'The answer when you add them.', 'Wat is die som van twee getalle?', 'Die antwoord as jy hulle bymekaartel.'],
  ['What is the difference between two numbers?', 'The answer when you subtract the smaller from the bigger.', 'Wat is die verskil tussen twee getalle?', 'Die antwoord as jy die kleiner een van die groter een aftrek.']
]);
deck(2, '2-D Shapes and 3-D Objects', '2D-vorms en 3D-voorwerpe', 1, [
  ['What is a polygon?', 'A closed 2-D shape with only straight sides.', "Wat is 'n veelhoek?", "'n Geslote 2D-vorm met net reguit sye."],
  ['How many sides does a pentagon have?', '5', "Hoeveel sye het 'n vyfhoek?", '5'],
  ['How many sides does a hexagon have?', '6', "Hoeveel sye het 'n seshoek?", '6'],
  ['What do we call any polygon with 4 sides?', 'A quadrilateral', "Hoe noem ons enige veelhoek met 4 sye?", "'n Vierhoek"],
  ['Is a circle a polygon?', 'No: it has a curved side.', "Is 'n sirkel 'n veelhoek?", "Nee: dit het 'n geboë sy."],
  ['What is the difference between a square and a rectangle?', 'Both have 4 right angles; a square has 4 equal sides, a rectangle has 2 pairs of equal opposite sides.', "Wat is die verskil tussen 'n vierkant en 'n reghoek?", "Albei het 4 regte hoeke; 'n vierkant het 4 gelyke sye, 'n reghoek het 2 pare gelyke oorkantste sye."],
  ['What are the faces, edges and vertices of a 3-D object?', 'Faces are the flat or curved surfaces, edges are where two faces meet, and vertices are the corners.', "Wat is die vlakke, rande en hoekpunte van 'n 3D-voorwerp?", 'Vlakke is die plat of geboë oppervlakke, rande is waar twee vlakke ontmoet, en hoekpunte is die hoeke.'],
  ['How many faces, edges and vertices does a cube have?', '6 faces, 12 edges, 8 vertices', "Hoeveel vlakke, rande en hoekpunte het 'n kubus?", '6 vlakke, 12 rande, 8 hoekpunte'],
  ['What shape are the faces of a cube?', '6 equal squares', "Watter vorm het die vlakke van 'n kubus?", '6 gelyke vierkante'],
  ['Which 3-D object has one flat circular face and one curved surface that ends in a point?', 'A cone', 'Watter 3D-voorwerp het een plat sirkelvormige vlak en een geboë oppervlak wat in \'n punt eindig?', "'n Keël"],
  ['Which 3-D object has no flat faces at all?', 'A sphere (ball)', 'Watter 3D-voorwerp het glad nie plat vlakke nie?', "'n Sfeer (bal)"],
  ['What is the net of a 3-D object?', 'The flat shape you get when you cut it open and lay it flat; folded up, it makes the object.', "Wat is die uitslag van 'n 3D-voorwerp?", 'Die plat vorm wat jy kry as jy dit oopsny en plat neerlê; as jy dit opvou, maak dit die voorwerp.']
]);
deck(3, 'Multiplication, Multiples and Factors', 'Vermenigvuldiging, Veelvoude en Faktore', 1, [
  ['Write 6 + 6 + 6 + 6 as a multiplication.', '4 × 6 = 24', 'Skryf 6 + 6 + 6 + 6 as \'n vermenigvuldiging.', '4 × 6 = 24'],
  ['What is a multiple of 7?', 'A number in the 7 times table: 7, 14, 21, 28 …', "Wat is 'n veelvoud van 7?", "'n Getal in die 7-tafel: 7, 14, 21, 28 …"],
  ['What are the factors of 18?', '1, 2, 3, 6, 9 and 18', 'Wat is die faktore van 18?', '1, 2, 3, 6, 9 en 18'],
  ['What is a factor?', 'A number that divides into another number with no remainder: 3 is a factor of 12.', "Wat is 'n faktor?", "'n Getal wat sonder 'n res in 'n ander getal deel: 3 is 'n faktor van 12."],
  ['What is the product of 8 and 7?', '56 (product = the answer to a multiplication)', 'Wat is die produk van 8 en 7?', '56 (produk = die antwoord van \'n vermenigvuldiging)'],
  ['What happens to a number when you multiply it by 10?', 'Each digit moves one place to the left: 46 × 10 = 460.', "Wat gebeur met 'n getal as jy dit met 10 maal?", 'Elke syfer skuif een plek na links: 46 × 10 = 460.'],
  ['35 × 100 = ?', '3 500', '35 × 100 = ?', '3 500'],
  ['7 × 1 000 = ?', '7 000', '7 × 1 000 = ?', '7 000'],
  ['Double 345.', '690 (double = × 2)', 'Verdubbel 345.', '690 (verdubbel = × 2)'],
  ['Work out 6 × 23 with the distributive property.', '6 × 20 + 6 × 3 = 120 + 18 = 138', 'Werk 6 × 23 uit met die verdelingseienskap.', '6 × 20 + 6 × 3 = 120 + 18 = 138'],
  ['Does 4 × 9 give the same answer as 9 × 4?', 'Yes: the order does not matter in multiplication (36).', 'Gee 4 × 9 dieselfde antwoord as 9 × 4?', 'Ja: die volgorde maak nie saak by vermenigvuldiging nie (36).'],
  ['What is 9 × 8?', '72', 'Wat is 9 × 8?', '72']
]);
deck(4, 'Multiplication and Division', 'Vermenigvuldiging en Deling', 2, [
  ['42 ÷ 6 = ?', '7, because 6 × 7 = 42', '42 ÷ 6 = ?', '7, want 6 × 7 = 42'],
  ['What is an even number?', 'A number that can be shared into 2 equal groups; it ends in 0, 2, 4, 6 or 8.', "Wat is 'n ewe getal?", "'n Getal wat in 2 gelyke groepe gedeel kan word; dit eindig op 0, 2, 4, 6 of 8."],
  ['Is 357 even or odd?', 'Odd: it ends in 7.', 'Is 357 ewe of onewe?', 'Onewe: dit eindig op 7.'],
  ['Halve 86.', '43', 'Halveer 86.', '43'],
  ['What is a remainder?', 'What is left over when a number does not divide exactly: 17 ÷ 5 = 3 remainder 2.', "Wat is 'n res?", "Wat oorbly as 'n getal nie presies deel nie: 17 ÷ 5 = 3 res 2."],
  ['29 ÷ 4 = ?', '7 remainder 1', '29 ÷ 4 = ?', '7 res 1'],
  ['How do you check that 84 ÷ 4 = 21?', 'Multiply: 21 × 4 = 84. Multiplication and division undo each other.', 'Hoe kontroleer jy dat 84 ÷ 4 = 21?', 'Maal: 21 × 4 = 84. Vermenigvuldiging en deling maak mekaar ongedaan.'],
  ['Divide 156 by 3 by breaking it up.', '150 ÷ 3 = 50 and 6 ÷ 3 = 2, so 156 ÷ 3 = 52', 'Deel 156 deur 3 deur dit op te breek.', '150 ÷ 3 = 50 en 6 ÷ 3 = 2, so 156 ÷ 3 = 52'],
  ['What is the quotient in 45 ÷ 9 = 5?', '5 (quotient = the answer to a division)', 'Wat is die kwosiënt in 45 ÷ 9 = 5?', '5 (kwosiënt = die antwoord van \'n deling)'],
  ['23 learners go on a trip in cars that take 4 learners each. How many cars are needed?', '6 cars: 23 ÷ 4 = 5 remainder 3, and the last 3 learners need a car too.', '23 leerders gaan op \'n uitstappie in motors wat elk 4 leerders neem. Hoeveel motors is nodig?', '6 motors: 23 ÷ 4 = 5 res 3, en die laaste 3 leerders het ook \'n motor nodig.'],
  ['Can you divide by 0?', 'No: dividing by 0 has no answer.', 'Kan jy deur 0 deel?', 'Nee: deur 0 deel het geen antwoord nie.'],
  ['640 ÷ 10 = ?', '64', '640 ÷ 10 = ?', '64']
]);
deck(5, 'Multiple Operations and Number Sentences', 'Meervoudige Bewerkings en Getallesinne', 2, [
  ['In 4 + 3 × 5, which do you work out first?', 'The multiplication: 3 × 5 = 15, then 4 + 15 = 19.', 'In 4 + 3 × 5, wat werk jy eerste uit?', 'Die vermenigvuldiging: 3 × 5 = 15, dan 4 + 15 = 19.'],
  ['What do brackets tell you?', 'Work out what is inside the brackets first: (4 + 3) × 5 = 7 × 5 = 35.', 'Wat sê hakies vir jou?', 'Werk eers uit wat binne die hakies is: (4 + 3) × 5 = 7 × 5 = 35.'],
  ['20 − 12 ÷ 4 = ?', '17 (12 ÷ 4 = 3 first, then 20 − 3)', '20 − 12 ÷ 4 = ?', '17 (eers 12 ÷ 4 = 3, dan 20 − 3)'],
  ['What is a number sentence?', 'A sentence written with numbers and signs, such as 6 × 4 = 24.', "Wat is 'n getallesin?", "'n Sin wat met getalle en tekens geskryf is, soos 6 × 4 = 24."],
  ['Complete: 7 × ? = 56', '8', 'Voltooi: 7 × ? = 56', '8'],
  ['Complete: ? − 25 = 40', '65 (40 + 25)', 'Voltooi: ? − 25 = 40', '65 (40 + 25)'],
  ['Write a number sentence: 5 boxes of 12 eggs, and 3 eggs are broken.', '5 × 12 − 3 = 57', "Skryf 'n getallesin: 5 dosies van 12 eiers, en 3 eiers is gebreek.", '5 × 12 − 3 = 57'],
  ['What does the = sign mean?', 'Both sides have the same value.', 'Wat beteken die = teken?', 'Albei kante het dieselfde waarde.'],
  ['Which order should you use when there are only + and −?', 'Work from left to right: 15 − 6 + 4 = 9 + 4 = 13.', 'In watter volgorde werk jy as daar net + en − is?', 'Werk van links na regs: 15 − 6 + 4 = 9 + 4 = 13.'],
  ['(10 − 4) × 3 = ?', '18', '(10 − 4) × 3 = ?', '18']
]);
deck(6, 'Length, Mass and Capacity', 'Lengte, Massa en Inhoudsmaat', 2, [
  ['1 cm = ? mm', '10 mm', '1 cm = ? mm', '10 mm'],
  ['1 m = ? cm', '100 cm', '1 m = ? cm', '100 cm'],
  ['1 km = ? m', '1 000 m', '1 km = ? m', '1 000 m'],
  ['1 kg = ? g', '1 000 g', '1 kg = ? g', '1 000 g'],
  ['1 ℓ = ? mℓ', '1 000 mℓ', '1 ℓ = ? mℓ', '1 000 mℓ'],
  ['What does mass measure?', 'How heavy something is, in grams (g) or kilograms (kg).', 'Wat meet massa?', 'Hoe swaar iets is, in gram (g) of kilogram (kg).'],
  ['What does capacity measure?', 'How much a container can hold, in millilitres (mℓ) or litres (ℓ).', 'Wat meet inhoudsmaat?', 'Hoeveel \'n houer kan hou, in milliliter (mℓ) of liter (ℓ).'],
  ['Which unit would you use to measure the distance from Pretoria to Durban?', 'Kilometres (km)', 'Watter eenheid sal jy gebruik om die afstand van Pretoria na Durban te meet?', 'Kilometer (km)'],
  ['Write 3 500 m in km and m.', '3 km 500 m', 'Skryf 3 500 m in km en m.', '3 km 500 m'],
  ['Write 2 kg 250 g in grams.', '2 250 g', 'Skryf 2 kg 250 g in gram.', '2 250 g'],
  ['To change a big unit into a small unit, do you multiply or divide?', 'Multiply: 4 m = 4 × 100 = 400 cm.', "Om 'n groot eenheid na 'n klein eenheid te verander, maal of deel jy?", 'Maal: 4 m = 4 × 100 = 400 cm.'],
  ['How do you read a measuring scale between two numbered marks?', 'Work out what each small mark is worth first, then count the marks.', "Hoe lees jy 'n meetskaal tussen twee genommerde merke?", 'Werk eers uit hoeveel elke klein merkie werd is, en tel dan die merkies.']
]);
deck(7, 'Perimeter, Area, Capacity and Volume', 'Omtrek, Oppervlakte, Inhoudsmaat en Volume', 2, [
  ['What is perimeter?', 'The distance all the way around the outside of a shape.', 'Wat is omtrek?', 'Die afstand heeltemal om die buitekant van \'n vorm.'],
  ['Find the perimeter of a rectangle 6 cm long and 4 cm wide.', '20 cm (6 + 4 + 6 + 4)', "Vind die omtrek van 'n reghoek 6 cm lank en 4 cm breed.", '20 cm (6 + 4 + 6 + 4)'],
  ['A square has sides of 5 m. What is its perimeter?', '20 m (4 × 5)', "'n Vierkant het sye van 5 m. Wat is sy omtrek?", '20 m (4 × 5)'],
  ['What is area?', 'The amount of flat surface a shape covers, counted in squares.', 'Wat is oppervlakte?', 'Hoeveel plat oppervlak \'n vorm bedek, getel in vierkante.'],
  ['A rectangle on square grid paper is 5 squares long and 3 squares wide. What is its area?', '15 squares (3 rows of 5)', "'n Reghoek op vierkantroosterpapier is 5 blokkies lank en 3 blokkies breed. Wat is sy oppervlakte?", '15 blokkies (3 rye van 5)'],
  ['What is the difference between perimeter and area?', 'Perimeter goes around the edge (a length); area covers the inside (squares).', 'Wat is die verskil tussen omtrek en oppervlakte?', 'Omtrek gaan om die rand (\'n lengte); oppervlakte bedek die binnekant (vierkante).'],
  ['What is volume?', 'The amount of space a 3-D object takes up, counted in cubes such as 1 cm³ cubes.', 'Wat is volume?', 'Hoeveel ruimte \'n 3D-voorwerp inneem, getel in blokkies soos 1 cm³-blokkies.'],
  ['A box is 3 cubes long, 2 cubes wide and 2 cubes high. How many cubes fill it?', '12 cubes (3 × 2 = 6 in one layer, 2 layers)', "'n Doos is 3 blokkies lank, 2 blokkies breed en 2 blokkies hoog. Hoeveel blokkies vul dit?", '12 blokkies (3 × 2 = 6 in een laag, 2 lae)'],
  ['What does cm³ mean?', 'Cubic centimetre: a cube 1 cm long, 1 cm wide and 1 cm high.', 'Wat beteken cm³?', 'Kubieke sentimeter: \'n kubus 1 cm lank, 1 cm breed en 1 cm hoog.'],
  ['Container A holds 5 cups of water and container B holds 7 cups. Which has the bigger capacity?', 'B: it holds more cups.', 'Houer A hou 5 koppies water en houer B hou 7 koppies. Watter een het die groter inhoudsmaat?', 'B: dit hou meer koppies.'],
  ['Why must we use the same cup to compare capacities?', 'The unit must stay the same, or the counts cannot be compared.', 'Hoekom moet ons dieselfde koppie gebruik om inhoudsmate te vergelyk?', 'Die eenheid moet dieselfde bly, anders kan die tellings nie vergelyk word nie.']
]);
deck(8, 'Financial Mathematics', 'Finansiële Wiskunde', 3, [
  ['R1 = ? cents', '100 cents', 'R1 = ? sent', '100 sent'],
  ['Write 350c in rand.', 'R3,50', 'Skryf 350c in rand.', 'R3,50'],
  ['Write R12,05 in cents.', '1 205c', 'Skryf R12,05 in sent.', '1 205c'],
  ['Which South African coins are there?', '10c, 20c, 50c, R1, R2 and R5', 'Watter Suid-Afrikaanse munte is daar?', '10c, 20c, 50c, R1, R2 en R5'],
  ['Which South African notes are there?', 'R10, R20, R50, R100 and R200', 'Watter Suid-Afrikaanse note is daar?', 'R10, R20, R50, R100 en R200'],
  ['You pay R50 for something that costs R36. How much change do you get?', 'R14 (count on: R36 + R4 = R40, + R10 = R50)', 'Jy betaal R50 vir iets wat R36 kos. Hoeveel kleingeld kry jy?', 'R14 (tel aan: R36 + R4 = R40, + R10 = R50)'],
  ['What is a budget?', 'A plan for how you will spend and save your money.', "Wat is 'n begroting?", "'n Plan vir hoe jy jou geld gaan spandeer en spaar."],
  ['What is profit?', 'The money you make when you sell for more than it cost you: selling price − cost price.', 'Wat is wins?', 'Die geld wat jy maak as jy vir meer verkoop as wat dit jou gekos het: verkoopprys − kosprys.'],
  ['Thandi buys sweets for R20 and sells them for R32. What is her profit?', 'R12', 'Thandi koop lekkers vir R20 en verkoop dit vir R32. Wat is haar wins?', 'R12'],
  ['3 pens cost R7,50 each. What is the total?', 'R22,50 (3 × 750c = 2 250c)', '3 penne kos elk R7,50. Wat is die totaal?', 'R22,50 (3 × 750c = 2 250c)'],
  ['Why do we work in cents when amounts have cents?', 'Cents are whole numbers, so we can add and multiply without decimals.', 'Hoekom werk ons in sent as bedrae sente het?', 'Sente is heelgetalle, so ons kan sonder desimale optel en maal.']
]);
deck(9, 'Common Fractions', 'Gewone Breuke', 3, [
  ['What does the denominator of a fraction tell you?', 'How many equal parts the whole is divided into (the bottom number).', "Wat sê die noemer van 'n breuk vir jou?", 'In hoeveel gelyke dele die geheel verdeel is (die onderste getal).'],
  ['What does the numerator of a fraction tell you?', 'How many of the equal parts we are talking about (the top number).', "Wat sê die teller van 'n breuk vir jou?", 'Oor hoeveel van die gelyke dele ons praat (die boonste getal).'],
  ['Which is bigger: 1/3 or 1/5?', '1/3: the fewer equal parts, the bigger each part.', 'Watter een is groter: 1/3 of 1/5?', '1/3: hoe minder gelyke dele, hoe groter elke deel.'],
  ['Which is bigger: 3/8 or 5/8?', '5/8: the parts are the same size, and 5 parts are more than 3.', 'Watter een is groter: 3/8 of 5/8?', '5/8: die dele is ewe groot, en 5 dele is meer as 3.'],
  ['Name a fraction equal to 1/2.', '2/4, 3/6, 4/8, 5/10 … (equivalent fractions)', "Noem 'n breuk gelyk aan 1/2.", '2/4, 3/6, 4/8, 5/10 … (ekwivalente breuke)'],
  ['2/5 + 1/5 = ?', '3/5: add the numerators, the denominator stays the same.', '2/5 + 1/5 = ?', '3/5: tel die tellers bymekaar, die noemer bly dieselfde.'],
  ['What is 1/4 of 20?', '5 (20 ÷ 4)', 'Wat is 1/4 van 20?', '5 (20 ÷ 4)'],
  ['What is 3/4 of 20?', '15 (1/4 of 20 = 5, and 3 × 5 = 15)', 'Wat is 3/4 van 20?', '15 (1/4 van 20 = 5, en 3 × 5 = 15)'],
  ['How many quarters make one whole?', '4 quarters (4/4 = 1)', 'Hoeveel kwarte maak een heel?', '4 kwarte (4/4 = 1)'],
  ['3 friends share 2 pizzas equally. How much does each friend get?', '2/3 of a pizza', '3 vriende deel 2 pizzas gelykop. Hoeveel kry elke vriend?', '2/3 van \'n pizza'],
  ['What must be true of the parts when we write a fraction?', 'All the parts must be equal in size.', 'Wat moet waar wees van die dele as ons \'n breuk skryf?', 'Al die dele moet ewe groot wees.']
]);
deck(10, 'Ratio and Rate', 'Verhouding en Koers', 3, [
  ['What is a ratio?', 'A comparison of two quantities of the same kind, written with a colon, e.g. 3 : 5.', "Wat is 'n verhouding?", "'n Vergelyking van twee hoeveelhede van dieselfde soort, met 'n dubbelpunt geskryf, bv. 3 : 5."],
  ['3 red beads and 5 blue beads: what is the ratio of red to blue?', '3 : 5', '3 rooi krale en 5 blou krale: wat is die verhouding van rooi tot blou?', '3 : 5'],
  ['Does the order in a ratio matter?', 'Yes: red : blue = 3 : 5, but blue : red = 5 : 3.', "Is die volgorde in 'n verhouding belangrik?", 'Ja: rooi : blou = 3 : 5, maar blou : rooi = 5 : 3.'],
  ['What is the ratio of 1 cm to 1 m?', '1 : 100 (change to the same unit first: 1 m = 100 cm)', 'Wat is die verhouding van 1 cm tot 1 m?', '1 : 100 (verander eers na dieselfde eenheid: 1 m = 100 cm)'],
  ['A recipe uses 2 cups of flour for every 1 cup of milk. How much milk for 6 cups of flour?', '3 cups (6 is 3 times 2, so 3 times 1)', "'n Resep gebruik 2 koppies meel vir elke 1 koppie melk. Hoeveel melk vir 6 koppies meel?", '3 koppies (6 is 3 keer 2, so 3 keer 1)'],
  ['What is a rate?', 'A comparison of two quantities of different kinds, e.g. rand per kilogram or kilometres per hour.', "Wat is 'n koers?", "'n Vergelyking van twee hoeveelhede van verskillende soorte, bv. rand per kilogram of kilometer per uur."],
  ['A car travels 60 km every hour. How far does it travel in 3 hours?', '180 km', "'n Motor ry elke uur 60 km. Hoe ver ry dit in 3 uur?", '180 km'],
  ['5 apples cost R15. What does 1 apple cost?', 'R3 (R15 ÷ 5)', '5 appels kos R15. Wat kos 1 appel?', 'R3 (R15 ÷ 5)'],
  ['2 oranges cost R3. How many cents does 1 orange cost?', '150 cents (R3 = 300c, 300c ÷ 2)', '2 lemoene kos R3. Hoeveel sent kos 1 lemoen?', '150 sent (R3 = 300c, 300c ÷ 2)'],
  ['Which is the better buy: 2 kg for R30 or 3 kg for R39?', '3 kg for R39 (R13 per kg, against R15 per kg)', 'Watter een is die beter koop: 2 kg vir R30 of 3 kg vir R39?', '3 kg vir R39 (R13 per kg, teenoor R15 per kg)'],
  ['A tap fills 8 ℓ every minute. How long to fill 40 ℓ?', '5 minutes (40 ÷ 8)', "'n Kraan vul elke minuut 8 ℓ. Hoe lank om 40 ℓ te vul?", '5 minute (40 ÷ 8)']
]);
deck(11, 'Symmetry and Views of Objects', 'Simmetrie en Aansigte van Voorwerpe', 4, [
  ['What is a line of symmetry?', 'A line that divides a shape into two halves that fit exactly on top of each other when folded.', "Wat is 'n simmetrielyn?", "'n Lyn wat 'n vorm in twee helftes verdeel wat presies bo-op mekaar pas as dit gevou word."],
  ['How many lines of symmetry does a square have?', '4', "Hoeveel simmetrielyne het 'n vierkant?", '4'],
  ['How many lines of symmetry does a rectangle have?', '2 (its diagonals are not lines of symmetry)', "Hoeveel simmetrielyne het 'n reghoek?", '2 (sy hoeklyne is nie simmetrielyne nie)'],
  ['How many lines of symmetry does an equilateral triangle have?', '3', "Hoeveel simmetrielyne het 'n gelyksydige driehoek?", '3'],
  ['How many lines of symmetry does a circle have?', 'More than we can count: every line through the centre.', "Hoeveel simmetrielyne het 'n sirkel?", 'Meer as wat ons kan tel: elke lyn deur die middelpunt.'],
  ['What is a tessellation?', 'A pattern of shapes that covers a surface with no gaps and no overlaps.', "Wat is 'n teëlpatroon?", "'n Patroon van vorms wat 'n oppervlak sonder gapings en sonder oorvleueling bedek."],
  ['Name three shapes that tessellate on their own.', 'Squares, rectangles, equilateral triangles, regular hexagons (any three).', 'Noem drie vorms wat op hulle eie teël.', 'Vierkante, reghoeke, gelyksydige driehoeke, reëlmatige seshoeke (enige drie).'],
  ['Do circles tessellate?', 'No: they always leave gaps.', 'Teël sirkels?', 'Nee: hulle laat altyd gapings.'],
  ['What is the top view of a tin (cylinder)?', 'A circle', "Wat is die bo-aansig van 'n blik (silinder)?", "'n Sirkel"],
  ['What is the front view of a cone?', 'A triangle', "Wat is die vooraansig van 'n keël?", "'n Driehoek"],
  ['On a grid map, how do you name a square such as C4?', 'Column letter first (along the bottom), then row number (up the side).', "Hoe noem jy 'n blokkie soos C4 op 'n roosterkaart?", 'Kolomletter eerste (onderaan), dan rygetal (langs die kant op).'],
  ['From A1, move 2 squares right and 3 squares up. Where are you?', 'C4', 'Skuif vanaf A1 2 blokkies regs en 3 blokkies op. Waar is jy?', 'C4']
]);
deck(12, 'Patterns and Input-Output', 'Patrone en Invoer-Uitvoer', 4, [
  ['Write the next number: 4 ; 7 ; 10 ; …', '13 (add 3)', 'Skryf die volgende getal: 4 ; 7 ; 10 ; …', '13 (tel 3 by)'],
  ['Write the next number: 36 ; 32 ; 28 ; …', '24 (subtract 4)', 'Skryf die volgende getal: 36 ; 32 ; 28 ; …', '24 (trek 4 af)'],
  ['Write the next number: 1 ; 2 ; 4 ; 8 ; …', '16 (double each time)', 'Skryf die volgende getal: 1 ; 2 ; 4 ; 8 ; …', '16 (verdubbel elke keer)'],
  ['Write the next number: 1 ; 1 ; 2 ; 3 ; 5 ; …', '8 (add the two numbers before)', 'Skryf die volgende getal: 1 ; 1 ; 2 ; 3 ; 5 ; …', '8 (tel die twee getalle voor dit bymekaar)'],
  ['Write the next number: 1 ; 2 ; 4 ; 7 ; 11 ; …', '16 (the gaps grow by 1: +1, +2, +3, +4, +5)', 'Skryf die volgende getal: 1 ; 2 ; 4 ; 7 ; 11 ; …', '16 (die gapings groei met 1: +1, +2, +3, +4, +5)'],
  ['Why should you always write down the rule of a pattern?', 'With few numbers more than one rule can fit, e.g. 1 ; 2 ; 4 could be doubling or growing gaps.', "Hoekom moet jy altyd die reël van 'n patroon neerskryf?", 'Met min getalle kan meer as een reël pas, bv. 1 ; 2 ; 4 kan verdubbel wees of groeiende gapings.'],
  ['Squares in a row made of matchsticks use 4, 7, 10 … sticks. How many sticks for 5 squares?', '16 (add 3 sticks for every new square)', 'Vierkante in \'n ry van vuurhoutjies gebruik 4, 7, 10 … vuurhoutjies. Hoeveel vir 5 vierkante?', '16 (tel 3 vuurhoutjies by vir elke nuwe vierkant)'],
  ['What are the input and the output of a rule?', 'The input is the number that goes in; the output is the answer that comes out after the rule.', "Wat is die invoer en die uitvoer van 'n reël?", 'Die invoer is die getal wat ingaan; die uitvoer is die antwoord wat ná die reël uitkom.'],
  ['Rule: × 2, then + 1. Input 5. Output?', '11 (5 × 2 = 10, 10 + 1 = 11)', 'Reël: × 2, dan + 1. Invoer 5. Uitvoer?', '11 (5 × 2 = 10, 10 + 1 = 11)'],
  ['Inputs 2, 3, 4 give outputs 10, 15, 20. What is the rule?', '× 5 (it must work for every pair)', 'Invoere 2, 3, 4 gee uitvoere 10, 15, 20. Wat is die reël?', '× 5 (dit moet vir elke paar werk)'],
  ['The rule is × 4 and the output is 20. What was the input?', '5 (work backwards: 20 ÷ 4)', 'Die reël is × 4 en die uitvoer is 20. Wat was die invoer?', '5 (werk agteruit: 20 ÷ 4)']
]);
deck(13, 'Time', 'Tyd', 4, [
  ['Which hand on a clock shows the hours?', 'The short hand', "Watter wyser op 'n horlosie wys die ure?", 'Die kort wyser'],
  ['The minute hand points to 5. How many minutes past the hour is it?', '25 (5 × 5)', 'Die minuutwyser wys na 5. Hoeveel minute ná die uur is dit?', '25 (5 × 5)'],
  ['What time is "quarter to 8"?', '7:45', 'Hoe laat is "kwart voor 8"?', '7:45'],
  ['What time is "half past 7" (English) or "half 8" (Afrikaans)?', '7:30', 'Hoe laat is "half 8" (Engels: "half past 7")?', '7:30'],
  ['Write 3:20 p.m. as 24-hour time.', '15:20 (add 12 to p.m. hours)', 'Skryf 3:20 nm. as 24-uurtyd.', '15:20 (tel 12 by nm.-ure)'],
  ['Write 21:45 as 12-hour time.', '9:45 p.m.', 'Skryf 21:45 as 12-uurtyd.', '9:45 nm.'],
  ['What is midnight on a 24-hour clock?', '00:00', "Wat is middernag op 'n 24-uurhorlosie?", '00:00'],
  ['1 minute = ? seconds', '60 seconds', '1 minuut = ? sekondes', '60 sekondes'],
  ['1 day = ? hours', '24 hours', '1 dag = ? uur', '24 uur'],
  ['1 year = ? months', '12 months (365 days; 366 in a leap year)', '1 jaar = ? maande', '12 maande (365 dae; 366 in \'n skrikkeljaar)'],
  ['2 h 15 min = ? min', '135 min (120 + 15)', '2 h 15 min = ? min', '135 min (120 + 15)'],
  ['How long is it from 08:40 to 11:15?', '2 h 35 min (20 min to 09:00, 2 h to 11:00, 15 min)', 'Hoe lank is dit van 08:40 tot 11:15?', '2 h 35 min (20 min tot 09:00, 2 h tot 11:00, 15 min)']
]);
deck(14, 'Data Handling and Probability', 'Datahantering en Waarskynlikheid', 4, [
  ['How do you draw the number 5 with tally marks?', 'Four strokes with a fifth stroke across them.', 'Hoe teken jy die getal 5 met telmerke?', 'Vier strepies met \'n vyfde strepie dwarsdeur.'],
  ['Three groups of 5 tallies and 2 single strokes show which number?', '17', 'Drie groepe van 5 telmerke en 2 enkel strepies wys watter getal?', '17'],
  ['What are the steps of a data survey?', 'Ask a question, collect the data, organise it (tally and table), display it (graph), then read and interpret it.', "Wat is die stappe van 'n data-opname?", 'Vra \'n vraag, samel die data in, orden dit (telmerke en tabel), wys dit (grafiek), en lees en interpreteer dit dan.'],
  ['What is a pictograph?', 'A graph that uses pictures to show data; in Grade 4, 1 picture = 1 item.', "Wat is 'n piktogram?", "'n Grafiek wat prentjies gebruik om data te wys; in Graad 4 is 1 prentjie = 1 item."],
  ['What does the key of a pictograph tell you?', 'How many items each picture stands for.', "Wat sê die sleutel van 'n piktogram vir jou?", 'Vir hoeveel items elke prentjie staan.'],
  ['What must every bar graph have?', 'A title, a label on the horizontal axis and a label on the vertical axis, with the numbers starting at 0 in equal steps.', "Wat moet elke staafgrafiek hê?", "'n Titel, 'n byskrif op die horisontale as en 'n byskrif op die vertikale as, met die getalle wat by 0 begin in gelyke stappe."],
  ['Which axis shows the numbers on a bar graph?', 'The vertical axis (going up)', 'Watter as wys die getalle op \'n staafgrafiek?', 'Die vertikale as (wat op gaan)'],
  ['A newspaper graph\'s vertical axis starts at 16, not 0. What should you watch out for?', 'Small differences can look big, so read the numbers, not just the bar heights.', "'n Koerantgrafiek se vertikale as begin by 16, nie 0 nie. Waarvoor moet jy oppas?", 'Klein verskille kan groot lyk, so lees die getalle, nie net die hoogtes van die stawe nie.'],
  ['Is "the sun will rise tomorrow" certain, impossible or uncertain?', 'Certain', 'Is "die son sal môre opkom" seker, onmoontlik of onseker?', 'Seker'],
  ['Is "you will throw a 7 with one dice" certain, impossible or uncertain?', 'Impossible: a dice only has 1 to 6.', 'Is "jy sal \'n 7 gooi met een dobbelsteen" seker, onmoontlik of onseker?', "Onmoontlik: 'n dobbelsteen het net 1 tot 6."],
  ['Is "it will rain next Monday" certain, impossible or uncertain?', 'Uncertain', 'Is "dit sal volgende Maandag reën" seker, onmoontlik of onseker?', 'Onseker'],
  ['How many possible outcomes are there when you toss a coin? And when you roll a dice?', 'Coin: 2 (heads or tails). Dice: 6 (1 to 6).', "Hoeveel moontlike uitkomste is daar as jy 'n muntstuk opskiet? En as jy 'n dobbelsteen gooi?", 'Muntstuk: 2 (kop of munt). Dobbelsteen: 6 (1 tot 6).']
]);

const out = { id: 'math-magician-gr4', decks: D };
fs.writeFileSync(path.join(__dirname, '..', '..', 'assets', 'memory-mirror', 'math-magician-gr4.json'), JSON.stringify(out, null, 1) + '\n');
console.log('wrote math-magician-gr4.json:', D.length, 'decks,', D.reduce((a, d) => a + d.cards.length, 0), 'cards');
