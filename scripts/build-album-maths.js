#!/usr/bin/env node
/* Writes assets/album/maths.js: the maths pages of the Grade 4–6 sticker album. One sticker per chapter, one slice of it per topic.
   Chapter and topic names come from math-magician/gr4–6; the stickers and what the page says beside each topic are written here.
   Run: node scripts/build-album-maths.js (after adding or renaming a chapter or topic). */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
// grade → four album pages (numbers, fractions and money, shapes, measuring) → [chapter, sticker, one [en, af] per topic]
const BOOK = {
4: [
 [
  [1, 'abacus', [
    ['Each row of this abacus has 4 beads. Count in fours: 4, 8, 12, 16.', 'Elke ry van hierdie telraam het 4 krale. Tel in viere: 4, 8, 12, 16.'],
    ['One bead can stand for 1, 10, 100 or 1 000. It depends on the row it is in.', 'Een kraal kan vir 1, 10, 100 of 1 000 staan. Dit hang af in watter ry dit is.'],
    ['On a number line the bigger number is always further to the right.', 'Op ’n getallelyn is die groter getal altyd verder na regs.'],
    ['There are 16 beads here. To the nearest 10, that is about 20.', 'Hier is 16 krale. Tot die naaste 10 is dit omtrent 20.'],
    ['Ten beads in one row can be swapped for one bead in the next row. That is carrying.', 'Tien krale in een ry kan vir een kraal in die volgende ry geruil word. Dit is oordra.'],
    ['Take 5 of the 16 beads away and 11 are left. Check: 11 + 5 = 16.', 'Neem 5 van die 16 krale weg en 11 bly oor. Kontroleer: 11 + 5 = 16.'],
    ['Say the problem in your own words first. Then choose + or −.', 'Sê die probleem eers in jou eie woorde. Kies dan + of −.']]],
  [3, 'muffin-tray', [
    ['3 rows of 4 muffins: 3 × 4 = 12.', '3 rye van 4 muffins: 3 × 4 = 12.'],
    ['Two trays hold 24 muffins and three hold 36. Those are multiples of 12.', 'Twee panne hou 24 muffins en drie hou 36. Dit is veelvoude van 12.'],
    ['Ten trays like this hold 12 × 10 = 120 muffins.', 'Tien sulke panne hou 12 × 10 = 120 muffins.'],
    ['12 muffins fit in 3 rows of 4 or 2 rows of 6. So 2, 3, 4 and 6 are factors of 12.', '12 muffins pas in 3 rye van 4 of 2 rye van 6. Dus is 2, 3, 4 en 6 faktore van 12.'],
    ['Look for equal groups in the story. Equal groups mean you can multiply.', 'Soek gelyke groepe in die storie. Gelyke groepe beteken jy kan vermenigvuldig.']]],
  [4, 'shared-biscuits', [
    ['6 biscuits shared onto 3 plates: 6 ÷ 3 = 2 on each plate.', '6 koekies op 3 borde verdeel: 6 ÷ 3 = 2 op elke bord.'],
    ['Every biscuit on a plate has a partner, so 6 is an even number.', 'Elke koekie op ’n bord het ’n maat, dus is 6 ’n ewe getal.'],
    ['A big number is easier to share in parts. Share 60, then share 6.', '’n Groot getal is makliker om in dele te verdeel. Verdeel 60, en verdeel dan 6.'],
    ['3 plates with 2 each make 6 again. Multiplying undoes dividing.', '3 borde met 2 elk maak weer 6. Vermenigvuldiging maak deling ongedaan.'],
    ['With 7 biscuits, each plate still gets 2 and 1 is left over.', 'Met 7 koekies kry elke bord steeds 2, en 1 bly oor.']]],
  [5, 'balance-scale', [
    ['Multiply and divide first. Then add and subtract.', 'Vermenigvuldig en deel eerste. Tel dan op en trek af.'],
    ['A number sentence is like this scale. Both sides must be worth the same.', '’n Getallesin is soos hierdie skaal. Albei kante moet ewe veel werd wees.'],
    ['One block on each side balances. You can write that as 1 = 1.', 'Een blok aan elke kant balanseer. Jy kan dit skryf as 1 = 1.']]]
 ],
 [
  [9, 'pizza', [
    ['This pizza is cut into 8 equal slices. One slice is 1/8 of it.', 'Hierdie pizza is in 8 gelyke skywe gesny. Een skyf is 1/8 daarvan.'],
    ['4 of the 8 slices are half the pizza. So 4/8 is the same as 1/2.', '4 van die 8 skywe is die helfte van die pizza. Dus is 4/8 dieselfde as 1/2.'],
    ['Eat 2 slices, then 3 more. That is 5 eighths.', 'Eet 2 skywe en dan nog 3. Dit is 5 agtstes.'],
    ['A quarter of 8 slices is 2 slices, because 8 ÷ 4 = 2.', '’n Kwart van 8 skywe is 2 skywe, want 8 ÷ 4 = 2.']]],
  [8, 'coins', [
    ['Five R2 coins make R10. So do ten R1 coins.', 'Vyf R2-munte maak R10. Tien R1-munte ook.'],
    ['To find the change, count up from the price to the money you gave.', 'Om die kleingeld te kry, tel op van die prys tot by die geld wat jy gegee het.'],
    ['Buy for R5 and sell for R8, and you make a profit of R3.', 'Koop vir R5 en verkoop vir R8, en jy maak ’n wins van R3.'],
    ['Write every amount in the same way before you add: all in rand, or all in cents.', 'Skryf elke bedrag op dieselfde manier voordat jy optel: alles in rand, of alles in sent.']]],
  [10, 'stopwatch', [
    ['A ratio compares two amounts, such as 2 spoons of sugar for every 1 cup of tea.', '’n Verhouding vergelyk twee hoeveelhede, soos 2 lepels suiker vir elke 1 koppie tee.'],
    ['Whatever you do to one row of a ratio table, do the same to the other row.', 'Wat jy ook al met een ry van ’n verhoudingstabel doen, doen dit met die ander ry ook.'],
    ['Skip for one minute and count your jumps. That is a rate: jumps per minute.', 'Spring een minuut lank tou en tel jou spronge. Dit is ’n koers: spronge per minuut.'],
    ['Find out how much for 1 first. Then multiply.', 'Vind eers uit hoeveel vir 1. Vermenigvuldig dan.']]]
 ],
 [
  [2, 'solid-shapes', [
    ['The side of the green cube is a square. The top of the yellow cylinder is a circle.', 'Die sykant van die groen kubus is ’n vierkant. Die bokant van die geel silinder is ’n sirkel.'],
    ['A polygon has only straight sides. That is why a circle is not a polygon.', '’n Veelhoek het net reguit sye. Daarom is ’n sirkel nie ’n veelhoek nie.'],
    ['Draw the corners as dots first. Then join them with a ruler.', 'Teken eers die hoeke as kolletjies. Verbind hulle dan met ’n liniaal.'],
    ['A cone, a cube and a cylinder. Which two can roll?', '’n Keël, ’n kubus en ’n silinder. Watter twee kan rol?']]],
  [11, 'butterfly', [
    ['Fold this butterfly down the middle and its two wings match.', 'Vou hierdie skoenlapper in die middel en sy twee vlerke pas op mekaar.'],
    ['Tiles that fit together without gaps make a tessellation.', 'Teëls wat sonder gapings inmekaar pas, maak ’n teëlpatroon.'],
    ['From above you see both wings. From the side you may see only one.', 'Van bo af sien jy albei vlerke. Van die kant af sien jy dalk net een.'],
    ['On a grid, say the column letter first and then the row number.', 'Op ’n rooster sê jy eers die letter van die kolom en dan die nommer van die ry.']]],
  [12, 'bead-pattern', [
    ['Look at how much is added each time. That is the rule.', 'Kyk hoeveel elke keer bykom. Dit is die reël.'],
    ['Some patterns double: 1, 2, 4, 8, 16.', 'Party patrone verdubbel: 1, 2, 4, 8, 16.'],
    ['Red, yellow, blue, red, yellow, blue. What colour is the next bead?', 'Rooi, geel, blou, rooi, geel, blou. Watter kleur is die volgende kraal?'],
    ['A number goes in, the rule works on it, and a new number comes out.', '’n Getal gaan in, die reël werk daarop, en ’n nuwe getal kom uit.']]]
 ],
 [
  [6, 'tape-measure', [
    ['Every centimetre on a tape measure is split into 10 millimetres.', 'Elke sentimeter op ’n maatband is in 10 millimeter verdeel.'],
    ['A bag of sugar is often 1 kg. That is 1 000 g.', '’n Sak suiker is dikwels 1 kg. Dit is 1 000 g.'],
    ['A teaspoon holds 5 mℓ. It takes 200 of them to make 1 litre.', '’n Teelepel hou 5 mℓ. Dit vat 200 van hulle om 1 liter te maak.'],
    ['Change everything to the same unit before you add or compare.', 'Verander alles na dieselfde eenheid voordat jy optel of vergelyk.']]],
  [7, 'vegetable-garden', [
    ['The fence goes all the way round the garden. Its length is the perimeter.', 'Die heining loop reg rondom die tuin. Die lengte daarvan is die omtrek.'],
    ['The soil inside the fence is the area. We count it in squares.', 'Die grond binne die heining is die oppervlakte. Ons tel dit in vierkante.'],
    ['A watering can that holds 5 litres has a capacity of 5 litres, even when it is empty.', '’n Gieter wat 5 liter kan hou, het ’n inhoudsmaat van 5 liter, selfs as dit leeg is.'],
    ['Count the blocks in one layer. Then count the layers.', 'Tel die blokke in een laag. Tel dan die lae.']]],
  [13, 'calendar', [
    ['When the long hand points to 6, it is half past.', 'As die lang wyser na 6 wys, is dit halfuur.'],
    ['For a time after 1 in the afternoon, add 12: 3 p.m. is 15:00.', 'Vir ’n tyd ná 1 in die middag, tel 12 by: 3 nm. is 15:00.'],
    ['A week has 7 days. Most months are a few days longer than 4 weeks.', '’n Week het 7 dae. Die meeste maande is ’n paar dae langer as 4 weke.'],
    ['Jump to the next full hour first. Then count on from there.', 'Spring eers na die volgende volle uur. Tel dan van daar af aan.']]],
  [14, 'bar-graph', [
    ['Tally marks come in groups of five, so they are quick to count.', 'Telmerke kom in groepe van vyf, so jy kan hulle vinnig tel.'],
    ['Read the key first. One picture may stand for more than one thing.', 'Lees eers die sleutel. Een prentjie kan vir meer as een ding staan.'],
    ['The red bar is the tallest, so red has the most.', 'Die rooi staaf is die hoogste, dus het rooi die meeste.'],
    ['Toss a coin. Heads and tails have the same chance.', 'Gooi ’n muntstuk op. Kop en stert het dieselfde kans.']]]
 ]
],
5: [
 [
  [1, 'abacus', [
    ['Counting back undoes counting on. Go 4 up and 4 down, and you are where you started.', 'Terugtel maak aantel ongedaan. Gaan 4 op en 4 af, en jy is waar jy begin het.'],
    ['Move a digit one place to the left and it is worth 10 times as much.', 'Skuif ’n syfer een plek na links en dit is 10 keer soveel werd.'],
    ['Compare the biggest place first. The first digit that differs decides.', 'Vergelyk eers die grootste plek. Die eerste syfer wat verskil, besluit.'],
    ['Look only at the digit to the right of the place you round to. 5 or more goes up.', 'Kyk net na die syfer regs van die plek waarheen jy afrond. 5 of meer gaan op.'],
    ['This abacus has 16 beads. They all pair up, so 16 is even.', 'Hierdie telraam het 16 krale. Almal vorm pare, dus is 16 ewe.']]],
  [2, 'sweets', [
    ['To add 99 sweets, add 100 and take 1 back.', 'Om 99 lekkers by te tel, tel 100 by en vat 1 terug.'],
    ['Write units under units and tens under tens before you start.', 'Skryf ene onder ene en tiene onder tiene voordat jy begin.'],
    ['Not enough units to take away? Break up one ten to get 10 more.', 'Nie genoeg ene om weg te vat nie? Breek een tien op om 10 meer te kry.'],
    ['Guess how many sweets are in the picture. Then count them and see how close you were.', 'Raai hoeveel lekkers op die prent is. Tel hulle dan en kyk hoe naby jy was.']]],
  [3, 'muffin-tray', [
    ['12 muffins in one tray, 120 in ten trays and 1 200 in a hundred trays.', '12 muffins in een pan, 120 in tien panne en 1 200 in honderd panne.'],
    ['12 is a multiple of 3 and 4. That is why the tray has 3 rows of 4.', '12 is ’n veelvoud van 3 en 4. Daarom het die pan 3 rye van 4.'],
    ['For 12 trays: 10 trays hold 120 and 2 trays hold 24. Together that is 144.', 'Vir 12 panne: 10 panne hou 120 en 2 panne hou 24. Saam is dit 144.'],
    ['Share these 12 muffins among 5 friends. Each gets 2, and 2 are left over.', 'Verdeel hierdie 12 muffins tussen 5 maats. Elkeen kry 2, en 2 bly oor.'],
    ['Draw the story as rows or groups. Then you can see what to calculate.', 'Teken die storie as rye of groepe. Dan kan jy sien wat om te bereken.']]],
  [4, 'balance-scale', [
    ['Put a letter or a box where the number you do not know should be.', 'Sit ’n letter of ’n blokkie waar die getal wat jy nie ken nie, moet wees.'],
    ['Work backwards. If something + 7 = 20, then 20 − 7 gives the answer.', 'Werk terug. As iets + 7 = 20, dan gee 20 − 7 die antwoord.'],
    ['Add the same weight to both pans and this scale stays level.', 'Sit dieselfde gewig by albei panne en hierdie skaal bly gelyk.'],
    ['Swap the two blocks and the scale still balances. Adding works like that too: 3 + 5 = 5 + 3.', 'Ruil die twee blokke om en die skaal balanseer steeds. Optel werk ook so: 3 + 5 = 5 + 3.']]],
  [10, 'shared-biscuits', [
    ['Split the number: 34 × 12 is 34 × 10 plus 34 × 2.', 'Breek die getal op: 34 × 12 is 34 × 10 plus 34 × 2.'],
    ['Double one number and halve the other. 5 × 18 is the same as 10 × 9.', 'Verdubbel een getal en halveer die ander. 5 × 18 is dieselfde as 10 × 9.'],
    ['Write a short table of the number you divide by: × 1, × 2, × 5 and × 10.', 'Skryf ’n kort tafel van die getal waardeur jy deel: × 1, × 2, × 5 en × 10.'],
    ['Think about the leftover. Do you need one more plate, or do you leave it?', 'Dink oor wat oorbly. Het jy nog een bord nodig, of los jy dit?']]]
 ],
 [
  [8, 'pizza', [
    ['The bottom number says how many equal slices the pizza has. Here it is 8.', 'Die onderste getal sê hoeveel gelyke skywe die pizza het. Hier is dit 8.'],
    ['Count the slices: 1 eighth, 2 eighths, and so on to 8 eighths, which is one whole pizza.', 'Tel die skywe: 1 agtste, 2 agtstes, en so aan tot 8 agtstes, wat een hele pizza is.'],
    ['Cut a pizza into more slices and each slice gets smaller. So 1/8 is less than 1/4.', 'Sny ’n pizza in meer skywe en elke skyf word kleiner. Dus is 1/8 minder as 1/4.'],
    ['Divide by the bottom number, then multiply by the top. 3/4 of 8 slices is 6 slices.', 'Deel deur die onderste getal en vermenigvuldig dan met die boonste. 3/4 van 8 skywe is 6 skywe.']]],
  [9, 'chocolate', [
    ['Add the blocks, not the size of the blocks. 2 sevenths + 3 sevenths = 5 sevenths.', 'Tel die blokkies op, nie die grootte van die blokkies nie. 2 sewendes + 3 sewendes = 5 sewendes.'],
    ['One block has been broken off. What is left is the whole slab minus one block.', 'Een blokkie is afgebreek. Wat oorbly, is die hele plak minus een blokkie.'],
    ['Add the whole slabs first. Then add the loose blocks.', 'Tel eers die heel plakke op. Tel dan die los blokkies op.'],
    ['Too few loose blocks to take away? Break up one whole slab.', 'Te min los blokkies om weg te vat? Breek een heel plak op.']]],
  [11, 'coins', [
    ['There are 100 cents in one rand, so R3,05 is 305 cents.', 'Daar is 100 sent in een rand, dus is R3,05 gelyk aan 305 sent.'],
    ['Sell for less than you paid and you make a loss.', 'Verkoop vir minder as wat jy betaal het en jy maak ’n verlies.'],
    ['Save R5 a week and after 10 weeks you have R50.', 'Spaar R5 per week en ná 10 weke het jy R50.'],
    ['Work out the price of one, or of 100 g. Then you can compare fairly.', 'Bereken die prys van een, of van 100 g. Dan kan jy regverdig vergelyk.']]]
 ],
 [
  [6, 'protractor', [
    ['Count the sides to name a polygon. Five sides make a pentagon.', 'Tel die sye om ’n veelhoek te benoem. Vyf sye maak ’n vyfhoek.'],
    ['Every square is also a rectangle, because all its angles are right angles.', 'Elke vierkant is ook ’n reghoek, want al sy hoeke is regte hoeke.'],
    ['The corner of a sheet of paper is a right angle. Use it to test other angles.', 'Die hoek van ’n vel papier is ’n regte hoek. Gebruik dit om ander hoeke te toets.'],
    ['Count the blocks along each side, so that opposite sides come out equal.', 'Tel die blokkies langs elke sy, sodat teenoorstaande sye ewe lank is.']]],
  [12, 'solid-shapes', [
    ['A cube has only flat faces. A cylinder has a curved surface too.', '’n Kubus het net plat vlakke. ’n Silinder het ook ’n geboë oppervlak.'],
    ['The green cube has 6 faces, and each one is a square.', 'Die groen kubus het 6 vlakke, en elkeen is ’n vierkant.'],
    ['Open up a cereal box and lay it flat. That is its net.', 'Maak ’n graankosboks oop en lê dit plat. Dit is sy net.'],
    ['From straight above, both the cone and the cylinder look round.', 'Van reg bo af lyk die keël en die silinder albei rond.']]],
  [13, 'butterfly', [
    ['A butterfly has one line of symmetry. A square has four.', '’n Skoenlapper het een simmetrielyn. ’n Vierkant het vier.'],
    ['One wing is the other wing flipped over the body.', 'Een vlerk is die ander vlerk wat oor die lyf gespieël is.'],
    ['Look for the shape that repeats. Then ask how it moved.', 'Soek die vorm wat herhaal. Vra dan hoe dit beweeg het.'],
    ['Give directions step by step: how far, and which way to turn.', 'Gee aanwysings stap vir stap: hoe ver, en watter kant toe om te draai.']]],
  [14, 'bead-pattern', [
    ['Work out what happens between each pair of numbers. Then test your rule on all of them.', 'Bereken wat tussen elke paar getalle gebeur. Toets dan jou reël op almal.'],
    ['To go backwards through a flow diagram, do the opposite: undo × with ÷.', 'Om agteruit deur ’n vloeidiagram te gaan, doen die teenoorgestelde: maak × ongedaan met ÷.'],
    ['Every third bead on this string is blue. So bead 9 would be blue too.', 'Elke derde kraal aan hierdie string is blou. Kraal 9 sou dus ook blou wees.'],
    ['A good rule lets someone else build the pattern without seeing it.', '’n Goeie reël laat iemand anders die patroon bou sonder om dit te sien.']]]
 ],
 [
  [5, 'stopwatch', [
    ['On a clock face, each number is 5 minutes after the one before it.', 'Op ’n horlosie is elke getal 5 minute ná die vorige een.'],
    ['The same date falls on the next weekday a year later, or two days on after a leap day.', 'Dieselfde datum val ’n jaar later op die volgende weekdag, of twee dae later ná ’n skrikkeldag.'],
    ['A stopwatch measures how long something takes. It does not tell you the time of day.', '’n Stophorlosie meet hoe lank iets duur. Dit sê nie vir jou hoe laat dit is nie.'],
    ['There are 60 seconds in a minute and 60 minutes in an hour, but 24 hours in a day.', 'Daar is 60 sekondes in ’n minuut en 60 minute in ’n uur, maar 24 uur in ’n dag.']]],
  [7, 'thermometer', [
    ['There are 1 000 m in 1 km. That is a walk of about a quarter of an hour.', 'Daar is 1 000 m in 1 km. Dit is ’n stap van omtrent ’n kwartier.'],
    ['1 litre of water has a mass of 1 kg.', '1 liter water het ’n massa van 1 kg.'],
    ['Read the level with your eye next to it, not from above.', 'Lees die vlak met jou oog langsaan, nie van bo af nie.'],
    ['Water freezes at 0 °C and boils at 100 °C at the sea.', 'Water vries by 0 °C en kook by 100 °C langs die see.']]],
  [15, 'vegetable-garden', [
    ['Add up all the sides to know how much fence to buy.', 'Tel al die sye op om te weet hoeveel heining om te koop.'],
    ['Rows of squares are quick to count: multiply the rows by the squares in each row.', 'Rye vierkante is vinnig om te tel: vermenigvuldig die rye met die vierkante in elke ry.'],
    ['The soil in a deep garden box has volume: length, width and depth all count.', 'Die grond in ’n diep tuinboks het volume: lengte, breedte en diepte tel almal.'],
    ['Fence: perimeter. Grass or seeds: area. Soil to fill a box: volume.', 'Heining: omtrek. Gras of saad: oppervlakte. Grond om ’n boks te vul: volume.']]],
  [16, 'spinner', [
    ['The mode is the answer that comes up most often.', 'Die modus is die antwoord wat die meeste voorkom.'],
    ['Check the numbers on the side of a bar graph. They may go up in twos, fives or tens.', 'Kyk na die getalle langs ’n staafgrafiek. Hulle kan in twees, vyfs of tiens opgaan.'],
    ['This spinner looks like a pie chart with four equal parts. Each part is a quarter.', 'Hierdie draaiwiel lyk soos ’n sirkelgrafiek met vier gelyke dele. Elke deel is ’n kwart.'],
    ['There are 4 equal colours, so red comes up about 1 time in every 4 spins.', 'Daar is 4 gelyke kleure, dus kom rooi omtrent 1 keer in elke 4 draaie voor.']]]
 ]
],
6: [
 [
  [1, 'earth', [
    ['It is about 150 000 000 km from the Earth to the Sun. That number has 9 digits.', 'Dit is omtrent 150 000 000 km van die Aarde na die Son. Daardie getal het 9 syfers.'],
    ['The number with more digits is bigger. If they have the same number, compare from the left.', 'Die getal met meer syfers is groter. As hulle ewe veel het, vergelyk van links af.'],
    ['The Moon is 384 400 km away. To the nearest 100 000, that is 400 000 km.', 'Die Maan is 384 400 km ver. Tot die naaste 100 000 is dit 400 000 km.'],
    ['365 days is not a multiple of 7. That is why your birthday moves to a new weekday each year.', '365 dae is nie ’n veelvoud van 7 nie. Daarom skuif jou verjaarsdag elke jaar na ’n ander weekdag.'],
    ['A prime number has exactly two factors: 1 and itself. 2 is the only even one.', '’n Priemgetal het presies twee faktore: 1 en homself. 2 is die enigste ewe een.']]],
  [2, 'balance-scale', [
    ['The = sign means both sides are worth the same, like the two pans of this scale.', 'Die =-teken beteken albei kante is ewe veel werd, soos die twee panne van hierdie skaal.'],
    ['Brackets first, then × and ÷, then + and −.', 'Hakies eerste, dan × en ÷, dan + en −.'],
    ['25 × 4 = 100. Look for pairs like that before you start.', '25 × 4 = 100. Soek sulke pare voordat jy begin.'],
    ['Put your answer back into the number sentence. Do both sides balance?', 'Sit jou antwoord terug in die getallesin. Balanseer albei kante?']]],
  [3, 'abacus', [
    ['Ten in one column always becomes one in the next column to the left.', 'Tien in een kolom word altyd een in die volgende kolom links.'],
    ['Add your answer to the number you took away. You should get back to where you started.', 'Tel jou antwoord by die getal wat jy weggevat het. Jy moet weer kry waarmee jy begin het.'],
    ['Round off first and you will know if your answer is about right.', 'Rond eers af en jy sal weet of jou antwoord omtrent reg is.'],
    ['Underline what you know and circle what you must find.', 'Onderstreep wat jy weet en omkring wat jy moet vind.']]],
  [10, 'motorbike', [
    ['Multiply by the units, then the tens, then the hundreds. Add the rows at the end.', 'Vermenigvuldig met die ene, dan die tiene, dan die honderde. Tel die rye aan die einde op.'],
    ['× 99 is × 100, less one lot. So 99 × 6 = 600 − 6.', '× 99 is × 100, minus een keer die getal. Dus is 99 × 6 = 600 − 6.'],
    ['Wheels to motorbikes is 2 : 1. For 5 motorbikes that is 10 wheels.', 'Wiele tot motorfietse is 2 : 1. Vir 5 motorfietse is dit 10 wiele.'],
    ['A motorbike at 60 km per hour covers 1 km every minute.', '’n Motorfiets teen 60 km per uur ry elke minuut 1 km.']]],
  [11, 'shared-biscuits', [
    ['Round the number you divide by to guess the first digit.', 'Rond die getal waardeur jy deel af om die eerste syfer te raai.'],
    ['Write out × 1, × 2, × 5 and × 10 first. It saves time later.', 'Skryf eers × 1, × 2, × 5 en × 10 uit. Dit spaar later tyd.'],
    ['Answer × divisor + remainder must give the number you started with.', 'Antwoord × deler + res moet die getal gee waarmee jy begin het.'],
    ['What does the remainder mean in this story? Read the question again.', 'Wat beteken die res in hierdie storie? Lees weer die vraag.']]]
 ],
 [
  [4, 'pizza', [
    ['2 of these 8 slices are the same as a quarter. 2/8 = 1/4.', '2 van hierdie 8 skywe is dieselfde as ’n kwart. 2/8 = 1/4.'],
    ['Give the fractions the same bottom number. Then compare the tops.', 'Gee die breuke dieselfde onderste getal. Vergelyk dan die boonstes.'],
    ['Ten hundredths make one tenth. In money, 10c is one tenth of R1.', 'Tien honderdstes maak een tiende. In geld is 10c een tiende van R1.'],
    ['5/8 of this pizza is 5 slices. 5/8 of 80 is 50.', '5/8 van hierdie pizza is 5 skywe. 5/8 van 80 is 50.']]],
  [5, 'chocolate', [
    ['Cut the slabs into blocks of the same size first. Then add.', 'Sny die plakke eers in blokkies van dieselfde grootte. Tel dan op.'],
    ['Same-size blocks first, then take away. The bottom number stays the same.', 'Eers blokkies van dieselfde grootte, dan wegvat. Die onderste getal bly dieselfde.'],
    ['Add whole slabs to whole slabs and blocks to blocks.', 'Tel heel plakke by heel plakke en blokkies by blokkies.'],
    ['One whole slab can become 8 eighths when you need more blocks.', 'Een heel plak kan 8 agtstes word as jy meer blokkies nodig het.']]],
  [12, 'stopwatch', [
    ['A race time of 9,58 seconds is 9 seconds, 5 tenths and 8 hundredths.', '’n Wedlooptyd van 9,58 sekondes is 9 sekondes, 5 tiendes en 8 honderdstes.'],
    ['In a race, 9,6 seconds is slower than 9,58 seconds. Think of 9,6 as 9,60.', 'In ’n wedloop is 9,6 sekondes stadiger as 9,58 sekondes. Dink aan 9,6 as 9,60.'],
    ['After 0,9 comes 1,0 and not 0,10.', 'Ná 0,9 kom 1,0 en nie 0,10 nie.'],
    ['Write the commas under one another. Then each digit is in the right place.', 'Skryf die kommas onder mekaar. Dan is elke syfer op die regte plek.'],
    ['Multiply by 10 and every digit moves one place to the left.', 'Vermenigvuldig met 10 en elke syfer skuif een plek na links.']]],
  [16, 'percent-tag', [
    ['Per cent means “out of 100”. 50% is 50 out of every 100.', 'Persent beteken “uit 100”. 50% is 50 uit elke 100.'],
    ['1/4, 0,25 and 25% are three ways to write the same amount.', '1/4, 0,25 en 25% is drie maniere om dieselfde hoeveelheid te skryf.'],
    ['Find 10% first by dividing by 10. Then 20% is double that.', 'Kry eers 10% deur met 10 te deel. Dan is 20% dubbel daarvan.'],
    ['A tag like this says 20% off. You still pay 80% of the price.', '’n Etiket soos hierdie sê 20% afslag. Jy betaal steeds 80% van die prys.']]],
  [17, 'coins', [
    ['Add up the bill first. Then take the total away from what you paid.', 'Tel eers die rekening op. Trek dan die totaal af van wat jy betaal het.'],
    ['Count every cost, also the small ones, before you say you made a profit.', 'Tel elke koste, ook die kleintjies, voordat jy sê jy het ’n wins gemaak.'],
    ['Interest is money you earn on savings, or pay on money you borrow.', 'Rente is geld wat jy op spaargeld verdien, of betaal op geld wat jy leen.'],
    ['VAT is 15% in South Africa. On R100 that is R15.', 'BTW is 15% in Suid-Afrika. Op R100 is dit R15.']]]
 ],
 [
  [7, 'kite', [
    ['This shape is called a kite. It has two pairs of equal sides next to each other.', 'Hierdie vorm word ’n vlieër genoem. Dit het twee pare gelyke sye langs mekaar.'],
    ['In a parallelogram the opposite sides are parallel and equal.', 'In ’n parallelogram is die teenoorstaande sye ewewydig en ewe lank.'],
    ['Where the two sticks of a kite cross, they make four right angles.', 'Waar die twee stokke van ’n vlieër kruis, maak hulle vier regte hoeke.'],
    ['Look at each corner of the kite. Is it smaller or bigger than a right angle?', 'Kyk na elke hoek van die vlieër. Is dit kleiner of groter as ’n regte hoek?'],
    ['Every point on a circle is just as far from the centre. That distance is the radius.', 'Elke punt op ’n sirkel is ewe ver van die middelpunt af. Daardie afstand is die radius.']]],
  [9, 'bead-pattern', [
    ['Write the difference between the numbers underneath them. The pattern often shows there.', 'Skryf die verskil tussen die getalle onder hulle. Die patroon wys dikwels daar.'],
    ['Work from left to right through the boxes, one step at a time.', 'Werk van links na regs deur die blokkies, een stap op ’n slag.'],
    ['Test your rule on at least two pairs of numbers before you trust it.', 'Toets jou reël op ten minste twee pare getalle voordat jy dit vertrou.'],
    ['Each group of 3 beads has 1 blue one. So 30 beads would have 10 blue ones.', 'Elke groep van 3 krale het 1 blou een. Dus sou 30 krale 10 blou krale hê.']]],
  [13, 'solid-shapes', [
    ['A pyramid comes to a point. A prism has two ends that are the same.', '’n Piramide loop na ’n punt. ’n Prisma het twee ente wat dieselfde is.'],
    ['The cube has 6 faces, 12 edges and 8 vertices. Some are hidden in the picture.', 'Die kubus het 6 vlakke, 12 rande en 8 hoekpunte. Party is op die prent weggesteek.'],
    ['Fold a net in your head: which two faces end up opposite each other?', 'Vou ’n net in jou kop: watter twee vlakke kom teenoor mekaar uit?'],
    ['From the front a cone looks like a triangle. From above it looks like a circle.', 'Van voor af lyk ’n keël soos ’n driehoek. Van bo af lyk dit soos ’n sirkel.']]],
  [14, 'honeycomb', [
    ['Each cell of the honeycomb is a hexagon. A regular hexagon has 6 lines of symmetry.', 'Elke sel van die heuningkoek is ’n seshoek. ’n Reëlmatige seshoek het 6 simmetrielyne.'],
    ['Slide one cell to the side and it lands exactly on the next one.', 'Skuif een sel na die kant en dit land presies op die volgende een.'],
    ['Make every side twice as long and the shape stays the same, only bigger.', 'Maak elke sy twee keer so lank en die vorm bly dieselfde, net groter.'],
    ['A bee does a dance to tell the others which way to fly, and how far.', '’n By dans om vir die ander te wys watter kant toe om te vlieg, en hoe ver.']]]
 ],
 [
  [6, 'calendar', [
    ['Midnight is 00:00, and 12:00 is the middle of the day.', 'Middernag is 00:00, en 12:00 is die middel van die dag.'],
    ['A decade is 10 years and a century is 100 years.', '’n Dekade is 10 jaar en ’n eeu is 100 jaar.'],
    ['Count from the start to the next full hour, then the hours, then the last minutes.', 'Tel van die begin tot die volgende volle uur, dan die ure, dan die laaste minute.'],
    ['The Earth turns, so it is not the same time everywhere. South Africa is 2 hours ahead of UTC.', 'Die Aarde draai, so dit is nie oral dieselfde tyd nie. Suid-Afrika is 2 uur voor UTC.']]],
  [8, 'bar-graph', [
    ['Decide on your question before you start to count.', 'Besluit wat jou vraag is voordat jy begin tel.'],
    ['Put the numbers in order first. The median is the one in the middle.', 'Sit die getalle eers in volgorde. Die mediaan is die een in die middel.'],
    ['Two bars next to each other make it easy to compare two groups.', 'Twee stawe langs mekaar maak dit maklik om twee groepe te vergelyk.'],
    ['All the parts of a pie chart together make one whole.', 'Al die dele van ’n sirkelgrafiek maak saam een geheel.']]],
  [15, 'measuring-jug', [
    ['To go from metres to centimetres, multiply by 100. The unit is smaller, so you need more of them.', 'Om van meter na sentimeter te gaan, vermenigvuldig met 100. Die eenheid is kleiner, so jy het meer nodig.'],
    ['A tonne is 1 000 kg, about as heavy as a small car.', '’n Ton is 1 000 kg, omtrent so swaar soos ’n klein motor.'],
    ['Find out what one small line on the jug is worth. Then read the level.', 'Vind uit wat een klein strepie op die beker werd is. Lees dan die vlak.'],
    ['1 litre is 1 000 mℓ, so 1,5 litres is 1 500 mℓ.', '1 liter is 1 000 mℓ, dus is 1,5 liter 1 500 mℓ.'],
    ['From 12 °C in the morning to 27 °C at noon is a rise of 15 °C.', 'Van 12 °C in die oggend tot 27 °C in die middag is ’n styging van 15 °C.']]],
  [18, 'vegetable-garden', [
    ['Walk once round the fence. The distance you walked is the perimeter.', 'Stap een keer om die heining. Die afstand wat jy gestap het, is die omtrek.'],
    ['Area is how much soil there is for the plants to grow in, seen from above.', 'Oppervlakte is hoeveel grond daar vir die plante is, van bo af gesien.'],
    ['Two gardens can have the same fence length and still have different areas.', 'Twee tuine kan ewe veel heining hê en steeds verskillende oppervlaktes hê.'],
    ['Length × width × height gives the volume of a box.', 'Lengte × breedte × hoogte gee die volume van ’n boks.'],
    ['Pick one of the 4 rows with your eyes closed. Each row has 1 chance in 4.', 'Kies een van die 4 rye met toe oë. Elke ry het 1 kans uit 4.']]]
 ]
]
};
const chapter = (g, c, af) => { let d; const M = new Proxy({}, { get: () => (...a) => { d = a[a.length - 1]; } }); new Function('MathMagician', 'window', 'document', fs.readFileSync(path.join(ROOT, `math-magician/gr${g}/ch${c}${af ? '.af' : ''}.js`), 'utf8'))(M, {}, {}); return d.topics; };
const whole = t => t.replace(/ ([=×÷+−]) (?=\d)/g, '\u00a0$1\u00a0').replace(/(\d) (?=\d{3})/g, '$1\u00a0'); // a sum or a big number stays on one line
const out = {};
for (const g of [4, 5, 6]) {
  const names = {}; for (const m of fs.readFileSync(path.join(ROOT, `math-magician/gr${g}/index.html`), 'utf8').matchAll(/\{ num: *(\d+), name: "([^"]*)", nameAf: "([^"]*)"/g)) names[m[1]] = [m[2], m[3]];
  const used = BOOK[g].flat().map(x => x[0]).sort((a, b) => a - b).join(); if (used !== Object.keys(names).join()) throw new Error(`Grade ${g}: the album has chapters ${used}, the maths pages have ${Object.keys(names)}`);
  out[g] = BOOK[g].map(p => p.map(([c, sticker, say]) => {
    const en = chapter(g, c), af = chapter(g, c, 1); if (en.length !== say.length) throw new Error(`Grade ${g} Chapter ${c}: ${en.length} topics, ${say.length} sentences`);
    if (!fs.existsSync(path.join(ROOT, `assets/stickers/${sticker}@2x.webp`))) throw new Error('No sticker ' + sticker);
    return [c, sticker, ...names[c], en.map((t, i) => [t.id, t.name, af[i].name, t.questions.length, ...say[i].map(whole)])];
  }));
}
fs.writeFileSync(path.join(ROOT, 'assets/album/maths.js'), `/* The Magic Lab — the maths pages of the Grade 4–6 sticker album. Written by scripts/build-album-maths.js: edit that file, not this one.
   Chapter: [number, sticker, name, name in Afrikaans, topics]. Topic: [id, name, name in Afrikaans, practice questions, what the page says, the same in Afrikaans] */
window.ML_ALBUM_MATHS = {\n${Object.entries(out).map(([g, ps]) => `${g}: [\n${ps.map(p => ` [\n${p.map(c => '  ' + JSON.stringify(c)).join(',\n')}\n ]`).join(',\n')}\n]`).join(',\n')}\n};\n`);
const all = Object.values(out).flat(2); console.log(all.length, 'chapters,', all.flatMap(c => c[4]).length, 'topics; longest sentence', Math.max(...all.flatMap(c => c[4]).flatMap(t => [t[4].length, t[5].length])));
