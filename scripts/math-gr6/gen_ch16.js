// Grade 6 Math Magician, Chapter 16: Percentages (one bilingual source). Run: node scripts/math-gr6/gen_ch16.js
// CAPS 2011 Gr 6 (1.2 Percentages, new in Grade 6): fraction, decimal and percentage forms (denominators that are factors of 100), percentages of whole numbers; pie charts with percentages.
const { Q, topic, writeChapter } = require('./lib.js');
const { multi, inp } = require('./sims_ch15.js');
const S = require('./sims_ch16.js');
const { F, grid100 } = require('./sims_ch4.js');
const { d } = require('./sims_ch12.js');
const { pbar, ppie } = S;
const T = [];
const st = () => '<div data-k="st"></div>';
const tbl = rows => `<table style="border-collapse:collapse;margin:8px 0">${rows.map(r => `<tr>${r.map(c => `<td style="border:1px solid currentColor;padding:5px 12px;font-weight:700;text-align:center">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const FR = (a, b) => '<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.15;margin:0 4px"><span style="display:block;border-bottom:2px solid currentColor;padding:0 5px">' + a + '</span><span style="display:block;padding:0 5px">' + b + '</span></span>';

/* ───────────── 1601 What is a percentage? ───────────── */
T.push(topic({
  id: 1601, name: ['What is a percentage?', 'Wat is \'n persentasie?'], full: ['Percentages: parts of a hundred', 'Persentasies: dele van \'n honderd'],
  sticker: 'chocolate',
  intro: ['“70% cocoa” is written on this chocolate. What does the sign % mean? It means: out of every 100 parts, 70 parts are cocoa.',
    '“70% kakao” staan op hierdie sjokolade. Wat beteken die teken %? Dit beteken: uit elke 100 dele is 70 dele kakao.'],
  def: [[['Per cent means “out of 100”', `A <strong>percentage</strong> is a fraction with the denominator 100. We write the sign <strong>%</strong> and say “per cent”.${grid100(35)}This square has 100 blocks. 35 blocks are orange.<br>${F(35, 100)} = 0,35 = <strong>35%</strong> is orange. The rest, 100 − 35 = 65, is not orange: <strong>65%</strong>.`],
    ['Persent beteken “uit 100”', `'n <strong>Persentasie</strong> is 'n breuk met die noemer 100. Ons skryf die teken <strong>%</strong> en sê “persent”.${grid100(35)}Hierdie vierkant het 100 blokkies. 35 blokkies is oranje.<br>${F(35, 100)} = 0,35 = <strong>35%</strong> is oranje. Die res, 100 − 35 = 65, is nie oranje nie: <strong>65%</strong>.`]],
  [['Percentages to remember', tbl([['100%', 'the whole, everything'], ['50%', 'a half'], ['25%', 'a quarter'], ['10%', 'a tenth'], ['1%', 'a hundredth'], ['0%', 'nothing']])],
    ['Persentasies om te onthou', tbl([['100%', 'die hele, alles'], ['50%', '\'n halwe'], ['25%', '\'n kwart'], ['10%', '\'n tiende'], ['1%', '\'n honderdste'], ['0%', 'niks']])]]],
  ex: [[['How much is left?', ['A phone battery is at 38%. How much of the battery is empty?', 'The full battery is 100%.', '100 − 38 = 62, so 62% is empty.']], ['Hoeveel bly oor?', ['\'n Foon se battery is by 38%. Hoeveel van die battery is leeg?', 'Die vol battery is 100%.', '100 − 38 = 62, so 62% is leeg.']]]],
  title: ['The Hundred Square', 'Die honderdvierkant'],
  how: ['A full column is 10 blocks. How much is orange?', '\'n Vol kolom is 10 blokkies. Hoeveel is oranje?'],
  mk: st,
  L: {
    en: { gen: S.g1601, grid: grid100, inp, d, show: (x, L) => '<div style="max-width:210px;margin:0 auto">' + L.grid(x.p) + '</div>' + L.inp(0, 'Orange', '%') + L.inp(1, 'Not orange', '%') + L.inp(2, 'Orange, as a decimal', ''), ask: 'Count in tens first.', err: (i, x) => ['Count the full columns in tens. Then count the single blocks.', 'The whole square is 100%. Subtract the orange part.', x.p + ' hundredths. Write them after the comma in two places.'][i], ok: (x, L) => `Correct! ${x.p}% = ${L.d(x.p)} and ${x.p}% + ${100 - x.p}% = 100%` },
    af: { gen: S.g1601, grid: grid100, inp, d, show: (x, L) => '<div style="max-width:210px;margin:0 auto">' + L.grid(x.p) + '</div>' + L.inp(0, 'Oranje', '%') + L.inp(1, 'Nie oranje nie', '%') + L.inp(2, 'Oranje, as \'n desimaal', ''), ask: 'Tel eers in tiene.', err: (i, x) => ['Tel die vol kolomme in tiene. Tel dan die los blokkies.', 'Die hele vierkant is 100%. Trek die oranje deel af.', x.p + ' honderdstes. Skryf dit na die komma in twee plekke.'][i], ok: (x, L) => `Reg! ${x.p}% = ${L.d(x.p)} en ${x.p}% + ${100 - x.p}% = 100%` }
  },
  fn: multi,
  tip: ['A cent is a hundredth of a rand. “Per cent” has the same old word in it: “centum” is 100 in Latin.', '\'n Sent is \'n honderdste van \'n rand. “Persent” het dieselfde ou woord in: “centum” is 100 in Latyn.'],
  qs: [
    Q('What does 47% mean?', 'Wat beteken 47%?', 1, 'K', ['Per cent means “out of 100”.', 'Persent beteken “uit 100”.'], ['47% is 47 out of 100.', '47% is 47 uit 100.'], [['47 out of 10', '47 out of 100', '100 out of 47', '4 out of 7'], ['47 uit 10', '47 uit 100', '100 uit 47', '4 uit 7']]),
    Q('What percentage of the square is orange?' + grid100(62), 'Watter persentasie van die vierkant is oranje?' + grid100(62), '62', 'K', ['6 full columns and 2 blocks', '6 vol kolomme en 2 blokkies'], '60 + 2 = 62', undefined, ['62%']),
    Q('What percentage of the square is not orange?' + grid100(18), 'Watter persentasie van die vierkant is nie oranje nie?' + grid100(18), '82', 'R', ['The whole square is 100%.', 'Die hele vierkant is 100%.'], '100 − 18 = 82', undefined, ['82%']),
    Q('Write 9/100 as a percentage.', 'Skryf 9/100 as \'n persentasie.', 0, 'R', ['How many out of 100?', 'Hoeveel uit 100?'], ['9 out of 100 is 9%.', '9 uit 100 is 9%.'], ['9%', '90%', '0,9%', '91%']),
    Q('In a box of 100 oranges, 7 are bad. What percentage is good?', 'In \'n boks met 100 lemoene is 7 sleg. Watter persentasie is goed?', '93', 'R', ['How many oranges are good?', 'Hoeveel lemoene is goed?'], '100 − 7 = 93', undefined, ['93%']),
    Q('About what percentage of the bar is coloured?' + pbar(48, ['', ''], ''), 'Omtrent watter persentasie van die balk is ingekleur?' + pbar(48, ['', ''], ''), 2, 'C', ['Is it more or less than half?', 'Is dit meer of minder as die helfte?'], ['It is a little less than half. A half is 50%, so 48% fits.', 'Dit is net minder as die helfte. \'n Halwe is 50%, so 48% pas.'], ['12%', '25%', '48%', '75%']),
    Q('A cold drink is 85% water, 11% sugar and the rest is flavour. What percentage is flavour?', '\'n Koeldrank is 85% water, 11% suiker en die res is geur. Watter persentasie is geur?', '4', 'C', ['All the parts together make 100%.', 'Al die dele saam maak 100%.'], '85 + 11 = 96; 100 − 96 = 4', undefined, ['4%']),
    Q('A tank was 100% full. On Monday 35% of the tank was used, and on Tuesday 28% of the tank. On Wednesday rain filled another 15% of the tank. How full is the tank now?', '\'n Tenk was 100% vol. Maandag is 35% van die tenk gebruik, en Dinsdag 28% van die tenk. Woensdag het reën nog 15% van die tenk gevul. Hoe vol is die tenk nou?', '52', 'P', ['Subtract twice, then add.', 'Trek twee keer af, tel dan by.'], '100 − 35 − 28 = 37; 37 + 15 = 52', undefined, ['52%'])
  ],
  wb: [
    ['What percentage of each square is orange?', 'Watter persentasie van elke vierkant is oranje?', [[grid100(24), null, 1, '24%'], [grid100(70), null, 1, '70%']]],
    ['Complete.', 'Voltooi.', [['53 out of 100 = □%', '53 uit 100 = □%', 1, '53'], ['8% = □ out of 100', '8% = □ uit 100', 1, '8'], ['the whole = □%', 'die hele = □%', 1, '100']]],
    ['Grade 6 read books: 45% read stories, 30% read about animals and 12% read about sport. The rest did not read.', 'Graad 6 het boeke gelees: 45% het stories gelees, 30% oor diere en 12% oor sport. Die res het nie gelees nie.', [['What percentage did not read?', 'Watter persentasie het nie gelees nie?', 2, '13%', '45 + 30 + 12 = 87; 100 − 87 = 13']]]
  ]
}));

/* ───────────── 1602 Fractions, decimals, percentages ───────────── */
T.push(topic({
  id: 1602, name: ['Fractions, decimals and percentages', 'Breuke, desimale en persentasies'], full: ['Three ways to write the same number', 'Drie maniere om dieselfde getal te skryf'],
  sticker: 'orange',
  intro: ['Lwazi ate 3/4 of the orange. Mia ate 0,7 of another orange. Who ate more? It is easy to compare when both are <strong>percentages</strong>.',
    'Lwazi het 3/4 van die lemoen geëet. Mia het 0,7 van \'n ander lemoen geëet. Wie het meer geëet? Dit is maklik om te vergelyk as albei <strong>persentasies</strong> is.'],
  def: [[['From fraction to percentage', `Make an equivalent fraction with the denominator 100.<br><span class="math">${F(3, 4)} = ${F('3 × 25', '4 × 25')} = ${F(75, 100)} = 75%</span><br><span class="math">${F(2, 5)} = ${F('2 × 20', '5 × 20')} = ${F(40, 100)} = 40%</span><br>It works when the denominator divides exactly into 100: 2, 4, 5, 10, 20, 25 and 50.`],
    ['Van breuk na persentasie', `Maak 'n ekwivalente breuk met die noemer 100.<br><span class="math">${F(3, 4)} = ${F('3 × 25', '4 × 25')} = ${F(75, 100)} = 75%</span><br><span class="math">${F(2, 5)} = ${F('2 × 20', '5 × 20')} = ${F(40, 100)} = 40%</span><br>Dit werk wanneer die noemer presies in 100 deel: 2, 4, 5, 10, 20, 25 en 50.`]],
  [['Decimals and percentages', `Count the <strong>hundredths</strong>.<br>0,35 = 35 hundredths = <strong>35%</strong><br>0,7 = 0,70 = 70 hundredths = <strong>70%</strong> (not 7%)<br>6% = 6 hundredths = <strong>0,06</strong> (not 0,6)`],
    ['Desimale en persentasies', `Tel die <strong>honderdstes</strong>.<br>0,35 = 35 honderdstes = <strong>35%</strong><br>0,7 = 0,70 = 70 honderdstes = <strong>70%</strong> (nie 7% nie)<br>6% = 6 honderdstes = <strong>0,06</strong> (nie 0,6 nie)`]],
  [['Know these by heart', tbl([[F(1, 2), '0,5', '50%'], [F(1, 4), '0,25', '25%'], [F(3, 4), '0,75', '75%'], [F(1, 5), '0,2', '20%'], [F(1, 10), '0,1', '10%']])],
    ['Ken dit uit jou kop', tbl([[F(1, 2), '0,5', '50%'], [F(1, 4), '0,25', '25%'], [F(3, 4), '0,75', '75%'], [F(1, 5), '0,2', '20%'], [F(1, 10), '0,1', '10%']])]]],
  ex: [[['From percentage to simplest fraction', ['Write 45% as a fraction.', `45% = ${F(45, 100)}`, `Divide both by 5: ${F('45 ÷ 5', '100 ÷ 5')} = ${F(9, 20)}`]], ['Van persentasie na eenvoudigste breuk', ['Skryf 45% as \'n breuk.', `45% = ${F(45, 100)}`, `Deel albei deur 5: ${F('45 ÷ 5', '100 ÷ 5')} = ${F(9, 20)}`]]],
  [['A test mark', ['Thandi got 18 out of 25.', `${F(18, 25)} = ${F('18 × 4', '25 × 4')} = ${F(72, 100)} = 72%`]], ['\'n Toetspunt', ['Thandi het 18 uit 25 gekry.', `${F(18, 25)} = ${F('18 × 4', '25 × 4')} = ${F(72, 100)} = 72%`]]]],
  title: ['One Number, Three Names', 'Een getal, drie name'],
  how: ['Write the number in the other ways.', 'Skryf die getal op die ander maniere.'],
  mk: st,
  L: {
    en: { gen: S.g1602, FR, inp, d, show: (x, L) => x.back ? '<div class="g4-big">' + x.p + '%</div>' + L.inp(0, 'As a decimal') + '<p style="text-align:center;margin:8px 0 2px">As a fraction in its simplest form:</p>' + L.inp(1, 'Numerator (top)') + L.inp(2, 'Denominator (bottom)') : '<div class="g4-big">' + L.FR(x.a, x.b) + '</div>' + L.inp(0, 'How many hundredths?', '/ 100') + L.inp(1, 'As a decimal') + L.inp(2, 'As a percentage', '%'), ask: 'Think: out of 100.', err: (i, x) => x.back ? (i ? 'Write ' + x.p + ' over 100. Divide the top and the bottom by the same number until you cannot go on.' : x.p + ' hundredths. Write them in two places after the comma.') : ['100 ÷ ' + x.b + ' = ' + 100 / x.b + '. Multiply the top by ' + 100 / x.b + ' too.', 'Write the hundredths after the comma.', 'The number of hundredths is the percentage.'][i], ok: (x, L) => 'Correct! ' + L.FR(x.a, x.b) + ' = ' + L.d(x.p) + ' = ' + x.p + '%' },
    af: { gen: S.g1602, FR, inp, d, show: (x, L) => x.back ? '<div class="g4-big">' + x.p + '%</div>' + L.inp(0, 'As \'n desimaal') + '<p style="text-align:center;margin:8px 0 2px">As \'n breuk in sy eenvoudigste vorm:</p>' + L.inp(1, 'Teller (bo)') + L.inp(2, 'Noemer (onder)') : '<div class="g4-big">' + L.FR(x.a, x.b) + '</div>' + L.inp(0, 'Hoeveel honderdstes?', '/ 100') + L.inp(1, 'As \'n desimaal') + L.inp(2, 'As \'n persentasie', '%'), ask: 'Dink: uit 100.', err: (i, x) => x.back ? (i ? 'Skryf ' + x.p + ' oor 100. Deel bo en onder deur dieselfde getal totdat jy nie verder kan nie.' : x.p + ' honderdstes. Skryf dit in twee plekke na die komma.') : ['100 ÷ ' + x.b + ' = ' + 100 / x.b + '. Vermenigvuldig bo ook met ' + 100 / x.b + '.', 'Skryf die honderdstes na die komma.', 'Die aantal honderdstes is die persentasie.'][i], ok: (x, L) => 'Reg! ' + L.FR(x.a, x.b) + ' = ' + L.d(x.p) + ' = ' + x.p + '%' }
  },
  fn: multi,
  tip: ['To compare a fraction, a decimal and a percentage, change them all to percentages.', 'Om \'n breuk, \'n desimaal en \'n persentasie te vergelyk, verander almal na persentasies.'],
  qs: [
    Q('What is 1/4 as a percentage?', 'Wat is 1/4 as \'n persentasie?', 3, 'K', ['1/4 = 25/100', '1/4 = 25/100'], '100 ÷ 4 = 25', ['4%', '14%', '40%', '25%']),
    Q('Write 0,83 as a percentage.', 'Skryf 0,83 as \'n persentasie.', '83', 'K', ['How many hundredths?', 'Hoeveel honderdstes?'], '0,83 × 100 = 83', undefined, ['83%']),
    Q('Write 3/5 as a percentage.', 'Skryf 3/5 as \'n persentasie.', '60', 'R', ['100 ÷ 5 = 20. Multiply the top by 20 too.', '100 ÷ 5 = 20. Vermenigvuldig bo ook met 20.'], '3/5 = 60/100; 3 × 20 = 60', undefined, ['60%']),
    Q('Write 5% as a decimal.', 'Skryf 5% as \'n desimaal.', 1, 'R', ['5 hundredths', '5 honderdstes'], '5 ÷ 100 = 0,05', ['0,5', '0,05', '5,0', '0,005']),
    Q('Write 80% as a fraction in its simplest form.', 'Skryf 80% as \'n breuk in sy eenvoudigste vorm.', '4/5', 'R', ['80/100. Divide both by 20.', '80/100. Deel albei deur 20.'], '80/100 = 4/5'),
    Q('Which list goes from the smallest to the biggest?', 'Watter lys gaan van die kleinste na die grootste?', 0, 'C', ['Change them all to percentages.', 'Verander almal na persentasies.'], ['0,3 = 30%; 35%; 2/5 = 40%. So the order is 0,3; 35%; 2/5.', '0,3 = 30%; 35%; 2/5 = 40%. Dus is die volgorde 0,3; 35%; 2/5.'], ['0,3; 35%; 2/5', '2/5; 0,3; 35%', '35%; 0,3; 2/5', '0,3; 2/5; 35%']),
    Q('Sipho got 17 out of 20 for a test. What percentage is that?', 'Sipho het 17 uit 20 vir \'n toets gekry. Watter persentasie is dit?', '85', 'C', ['100 ÷ 20 = 5', '100 ÷ 20 = 5'], '17 × 5 = 85', undefined, ['85%']),
    Q('Lebo got 21 out of 25 for maths and 41 out of 50 for English. Change both marks to percentages. What is the difference?', 'Lebo het 21 uit 25 vir wiskunde en 41 uit 50 vir Engels gekry. Verander albei punte na persentasies. Wat is die verskil?', '2', 'P', ['25 × 4 = 100 and 50 × 2 = 100', '25 × 4 = 100 en 50 × 2 = 100'], '21 × 4 = 84; 41 × 2 = 82; 84 − 82 = 2', undefined, ['2%'])
  ],
  wb: [
    ['Write as a percentage.', 'Skryf as \'n persentasie.', [[F(7, 10), null, 1, '70%'], [F(9, 20), null, 1, '45%'], ['0,4', null, 1, '40%'], ['0,02', null, 1, '2%']]],
    ['Write as a decimal and as a fraction in its simplest form.', 'Skryf as \'n desimaal en as \'n breuk in sy eenvoudigste vorm.', [['75%', null, 2, '0,75; 3/4'], ['30%', null, 2, '0,3; 3/10'], ['4%', null, 2, '0,04; 1/25']]],
    ['Fill in <, > or =.', 'Vul <, > of = in.', [[`${F(1, 2)} □ 49%`, null, 1, '>'], ['0,6 □ 6%', null, 1, '>'], [`20% □ ${F(1, 5)}`, null, 1, '=']]]
  ]
}));

/* ───────────── 1603 Percentage of an amount ───────────── */
T.push(topic({
  id: 1603, name: ['Percentage of an amount', 'Persentasie van \'n bedrag'], full: ['Finding a percentage of a whole number', 'Bepaal \'n persentasie van \'n heelgetal'],
  sticker: 'sheep',
  intro: ['A farmer has 300 sheep. 25% of them are white and the rest are brown. How many sheep are white? You already know how: 25% is a quarter.',
    '\'n Boer het 300 skape. 25% van hulle is wit en die res is bruin. Hoeveel skape is wit? Jy weet reeds hoe: 25% is \'n kwart.'],
  def: [[['Way 1: use a fraction', `25% of 300 = ${F(1, 4)} of 300 = 300 ÷ 4 = <strong>75</strong><br>Use this way for 50% (÷ 2), 25% (÷ 4), 20% (÷ 5) and 10% (÷ 10).`],
    ['Manier 1: gebruik \'n breuk', `25% van 300 = ${F(1, 4)} van 300 = 300 ÷ 4 = <strong>75</strong><br>Gebruik hierdie manier vir 50% (÷ 2), 25% (÷ 4), 20% (÷ 5) en 10% (÷ 10).`]],
  [['Way 2: build it from 10%', pbar(35, ['0', '240'], '35%') + '35% of 240:<br>10% of 240 = 240 ÷ 10 = 24<br>30% is three times as much: 3 × 24 = 72<br>5% is half of 10%: 24 ÷ 2 = 12<br>35% is 72 + 12 = <strong>84</strong>'],
    ['Manier 2: bou dit uit 10%', pbar(35, ['0', '240'], '35%') + '35% van 240:<br>10% van 240 = 240 ÷ 10 = 24<br>30% is drie keer soveel: 3 × 24 = 72<br>5% is die helfte van 10%: 24 ÷ 2 = 12<br>35% is 72 + 12 = <strong>84</strong>']],
  [['Way 3: use 1%', '7% of 400:<br>1% of 400 = 400 ÷ 100 = 4<br>7% is 7 × 4 = <strong>28</strong><br>This way works for every percentage.'], ['Manier 3: gebruik 1%', '7% van 400:<br>1% van 400 = 400 ÷ 100 = 4<br>7% is 7 × 4 = <strong>28</strong><br>Hierdie manier werk vir elke persentasie.']]],
  ex: [[['60% of R450', ['10% of R450 = 450 ÷ 10 = 45', '60% is six times as much: 6 × 45 = 270', 'Check: 60% is a little more than half, and half of 450 is 225. So R270 makes sense.']], ['60% van R450', ['10% van R450 = 450 ÷ 10 = 45', '60% is ses keer soveel: 6 × 45 = 270', 'Kontroleer: 60% is net meer as die helfte, en die helfte van 450 is 225. So R270 maak sin.']]]],
  title: ['Build the Percentage', 'Bou die persentasie'],
  how: ['Start with the easy part. Then build the answer.', 'Begin met die maklike deel. Bou dan die antwoord.'],
  mk: st,
  L: {
    en: { gen: S.g1603, pbar: S.pbar, inp, d, show: (x, L) => '<div class="g4-big">' + x.p + '% of ' + x.N + '</div>' + L.pbar(x.p, ['0', x.N], '?') + (x.q ? L.inp(0, '25% of ' + x.N) : L.inp(0, '10% of ' + x.N) + L.inp(1, '5% of ' + x.N)) + (x.p === 25 ? '' : L.inp(x.q ? 1 : 2, x.p + '% of ' + x.N)), ask: 'The whole bar is 100%.', err: (i, x) => x.q ? (i ? '75% is three times as much as 25%.' : '25% is a quarter. Divide by 4.') : ['10% is a tenth. Divide by 10.', '5% is half of 10%.', x.p % 10 ? Math.floor(x.p / 10) * 10 + '% is ' + Math.floor(x.p / 10) + ' × the 10% part. Then add the 5% part.' : x.p + '% is ' + x.p / 10 + ' × the 10% part.'][i], ok: (x, L) => 'Correct! ' + x.p + '% of ' + x.N + ' = ' + L.d(x.N * x.p) },
    af: { gen: S.g1603, pbar: S.pbar, inp, d, show: (x, L) => '<div class="g4-big">' + x.p + '% van ' + x.N + '</div>' + L.pbar(x.p, ['0', x.N], '?') + (x.q ? L.inp(0, '25% van ' + x.N) : L.inp(0, '10% van ' + x.N) + L.inp(1, '5% van ' + x.N)) + (x.p === 25 ? '' : L.inp(x.q ? 1 : 2, x.p + '% van ' + x.N)), ask: 'Die hele balk is 100%.', err: (i, x) => x.q ? (i ? '75% is drie keer soveel as 25%.' : '25% is \'n kwart. Deel deur 4.') : ['10% is \'n tiende. Deel deur 10.', '5% is die helfte van 10%.', x.p % 10 ? Math.floor(x.p / 10) * 10 + '% is ' + Math.floor(x.p / 10) + ' × die 10%-deel. Tel dan die 5%-deel by.' : x.p + '% is ' + x.p / 10 + ' × die 10%-deel.'][i], ok: (x, L) => 'Reg! ' + x.p + '% van ' + x.N + ' = ' + L.d(x.N * x.p) }
  },
  fn: multi,
  tip: ['Check your answer: is it more or less than half? More than 50% must be more than half of the amount.', 'Kontroleer jou antwoord: is dit meer of minder as die helfte? Meer as 50% moet meer as die helfte van die bedrag wees.'],
  qs: [
    Q('How do you find 10% of a number?', 'Hoe bepaal jy 10% van \'n getal?', 2, 'K', ['10% = 1/10', '10% = 1/10'], ['10% is a tenth, so divide by 10.', '10% is \'n tiende, so deel deur 10.'], ['× 10', '÷ 2', '÷ 10', '− 10']),
    Q('What is 50% of 86?', 'Wat is 50% van 86?', '43', 'K', ['50% is a half.', '50% is \'n halwe.'], '86 ÷ 2 = 43'),
    Q('What is 25% of R480?', 'Wat is 25% van R480?', 'R120', 'R', ['25% is a quarter.', '25% is \'n kwart.'], '480 ÷ 4 = 120', undefined, ['120']),
    Q('What is 30% of 250 kg?', 'Wat is 30% van 250 kg?', '75', 'R', ['First find 10%.', 'Bepaal eers 10%.'], '250 ÷ 10 = 25; 3 × 25 = 75', undefined, ['75 kg']),
    Q('What is 4% of 600?', 'Wat is 4% van 600?', 1, 'R', ['1% of 600 is 6.', '1% van 600 is 6.'], '600 ÷ 100 = 6; 4 × 6 = 24', ['2,4', '24', '150', '240']),
    Q('Which is the most?', 'Watter een is die meeste?', 3, 'C', ['Work out each one.', 'Werk elkeen uit.'], '80 ÷ 2 = 40; 300 ÷ 10 = 30; 200 ÷ 5 = 40; 60 ÷ 4 × 3 = 45', [['50% of 80', '10% of 300', '20% of 200', '75% of 60'], ['50% van 80', '10% van 300', '20% van 200', '75% van 60']]),
    Q('A school has 640 learners. 45% walk to school. How many learners walk?', '\'n Skool het 640 leerders. 45% stap skool toe. Hoeveel leerders stap?', '288', 'C', ['40% and 5%', '40% en 5%'], '640 ÷ 10 = 64; 4 × 64 = 256; 64 ÷ 2 = 32; 256 + 32 = 288'),
    Q('There were 1 200 mealie plants on a field. Insects ate 15% of the plants, and the sun dried out another 10% of the plants. How many plants are left?', 'Daar was 1 200 mielieplante op \'n land. Insekte het 15% van die plante gevreet, en die son het nog 10% van die plante verdroog. Hoeveel plante bly oor?', '900', 'P', ['Together 25% of the plants are lost.', 'Saam gaan 25% van die plante verlore.'], '15 + 10 = 25; 1 200 ÷ 4 = 300; 1 200 − 300 = 900')
  ],
  wb: [
    ['Work out.', 'Bereken.', [['10% of 470', '10% van 470', 1, '47'], ['20% of R95', '20% van R95', 1, 'R19'], ['75% of 160 m', '75% van 160 m', 2, '120 m', '160 ÷ 4 = 40; 3 × 40 = 120'], ['35% of 80', '35% van 80', 2, '28', '3 × 8 = 24; 24 + 4 = 28']]],
    ['A library has 2 400 books. 60% are stories. How many books are not stories?', '\'n Biblioteek het 2 400 boeke. 60% is stories. Hoeveel boeke is nie stories nie?', [['', '', 3, '960', '100 − 60 = 40; 2 400 ÷ 10 = 240; 4 × 240 = 960']]],
    ['Jaden says: “10% is ÷ 10, so 20% is ÷ 20.” Explain the mistake and work out 20% of 300.', 'Jaden sê: “10% is ÷ 10, so 20% is ÷ 20.” Verduidelik die fout en bereken 20% van 300.', [['', '', 3, '—', '20% is twice as much as 10%, so it is 2 × 30 = 60. (Or 20% = 1/5, so divide by 5.)', '20% is twee keer soveel as 10%, so dit is 2 × 30 = 60. (Of 20% = 1/5, so deel deur 5.)']]]
  ]
}));

/* ───────────── 1604 Percentages in real life ───────────── */
const NM = [['Soccer', 'Netball', 'Cricket', 'Chess'], ['Sokker', 'Netbal', 'Krieket', 'Skaak']];
T.push(topic({
  id: 1604, name: ['Percentages in real life', 'Persentasies in die regte lewe'], full: ['Percentages in pie charts and problems', 'Persentasies in sirkelgrafieke en probleme'],
  sticker: 'tv',
  intro: ['On TV you often see percentages: “60% of the people said yes.” To understand this, you must always ask: <strong>60% of how many people?</strong>',
    'Op TV sien jy dikwels persentasies: “60% van die mense het ja gesê.” Om dit te verstaan, moet jy altyd vra: <strong>60% van hoeveel mense?</strong>'],
  def: [[['Pie charts with percentages', `200 learners chose their best sport.${ppie([[40, '40%'], [25, '25%'], [20, '20%'], [15, '15%']], NM[0])}The whole circle is 100%, and that is 200 learners.<br>Soccer: 40% of 200 = 4 × 20 = <strong>80 learners</strong>.<br>Check: 40 + 25 + 20 + 15 = 100.`],
    ['Sirkelgrafieke met persentasies', `200 leerders het hulle beste sport gekies.${ppie([[40, '40%'], [25, '25%'], [20, '20%'], [15, '15%']], NM[1])}Die hele sirkel is 100%, en dit is 200 leerders.<br>Sokker: 40% van 200 = 4 × 20 = <strong>80 leerders</strong>.<br>Kontroleer: 40 + 25 + 20 + 15 = 100.`]],
  [['More and less', 'A price or a number can go up or down by a percentage.<br><strong>Up by 10%:</strong> work out 10% and <strong>add</strong> it.<br><strong>Down by 10%:</strong> work out 10% and <strong>subtract</strong> it.'],
    ['Meer en minder', '\'n Prys of \'n getal kan met \'n persentasie styg of daal.<br><strong>Styg met 10%:</strong> bereken 10% en <strong>tel dit by</strong>.<br><strong>Daal met 10%:</strong> bereken 10% en <strong>trek dit af</strong>.']]],
  ex: [[['The village grows', ['A village had 800 people. The number went up by 15%.', '10% of 800 is 80 and 5% is 40, so 15% is 80 + 40 = 120', 'Now there are 800 + 120 = 920 people.']], ['Die dorpie groei', ['\'n Dorpie het 800 mense gehad. Die getal het met 15% gestyg.', '10% van 800 is 80 en 5% is 40, so 15% is 80 + 40 = 120', 'Nou is daar 800 + 120 = 920 mense.']]],
  [['Compare fairly', ['Team A won 12 of its 20 games. Team B won 14 of its 25 games.', 'Team A: 12 × 5 = 60, so 60%', 'Team B: 14 × 4 = 56, so 56%', 'Team B won more games, but Team A won a bigger part of its games.']], ['Vergelyk regverdig', ['Span A het 12 van sy 20 wedstryde gewen. Span B het 14 van sy 25 wedstryde gewen.', 'Span A: 12 × 5 = 60, so 60%', 'Span B: 14 × 4 = 56, so 56%', 'Span B het meer wedstryde gewen, maar Span A het \'n groter deel van sy wedstryde gewen.']]],
    [['Find the whole: 20% of a number is 9', ['The whole number is 100%. How many times does 20% go into 100%? <span class="math">100 ÷ 20 = 5</span>', 'So the whole is 5 times as much: <span class="math">5 × 9 = 45</span>.', 'Check: 20% of 45 is <span class="math">45 ÷ 5 = 9</span> ✓']],
    ['Vind die geheel: 20% van \'n getal is 9', ['Die hele getal is 100%. Hoeveel keer gaan 20% in 100% in? <span class="math">100 ÷ 20 = 5</span>', 'So die geheel is 5 keer soveel: <span class="math">5 × 9 = 45</span>.', 'Toets: 20% van 45 is <span class="math">45 ÷ 5 = 9</span> ✓']]]],
  title: ['Sport Survey', 'Sportopname'],
  how: ['One slice has no percentage. Find it. Then work out how many learners.', 'Een sektor het nie \'n persentasie nie. Vind dit. Werk dan uit hoeveel leerders.'],
  mk: st,
  L: {
    en: { gen: S.g1604, pie: ppie, names: NM[0], inp, d, show: (x, L) => '<p style="text-align:center;font-weight:800;font-size:19px;margin:4px 0">' + x.N + ' learners</p>' + L.pie(x.P.map((p, i) => [p, i === 3 ? '?' : p + '%']), L.names) + L.inp(0, 'Chess', '%') + L.inp(1, 'Learners: chess') + L.inp(2, 'Learners: soccer'), ask: 'All the slices together are 100%.', err: (i, x) => i ? (p => p + '% of ' + x.N + ': 10% is ' + x.N / 10 + ' and 5% is ' + x.N / 20 + '.')(i === 1 ? x.P[3] : x.P[0]) : 'Add the three percentages. Subtract the answer from 100.', ok: (x, L) => 'Correct! ' + x.P[3] + '% of ' + x.N + ' = ' + L.d(x.w[1]) + ' and ' + x.P[0] + '% of ' + x.N + ' = ' + L.d(x.w[2]) },
    af: { gen: S.g1604, pie: ppie, names: NM[1], inp, d, show: (x, L) => '<p style="text-align:center;font-weight:800;font-size:19px;margin:4px 0">' + x.N + ' leerders</p>' + L.pie(x.P.map((p, i) => [p, i === 3 ? '?' : p + '%']), L.names) + L.inp(0, 'Skaak', '%') + L.inp(1, 'Leerders: skaak') + L.inp(2, 'Leerders: sokker'), ask: 'Al die sektore saam is 100%.', err: (i, x) => i ? (p => p + '% van ' + x.N + ': 10% is ' + x.N / 10 + ' en 5% is ' + x.N / 20 + '.')(i === 1 ? x.P[3] : x.P[0]) : 'Tel die drie persentasies op. Trek die antwoord van 100 af.', ok: (x, L) => 'Reg! ' + x.P[3] + '% van ' + x.N + ' = ' + L.d(x.w[1]) + ' en ' + x.P[0] + '% van ' + x.N + ' = ' + L.d(x.w[2]) }
  },
  fn: multi,
  tip: ['50% of a small group can be fewer people than 10% of a big group. Always look at the whole.', '50% van \'n klein groep kan minder mense wees as 10% van \'n groot groep. Kyk altyd na die hele.'],
  qs: [
    Q('In a pie chart, what must all the percentages together be?', 'Wat moet al die persentasies in \'n sirkelgrafiek saam wees?', 1, 'K', ['The circle is the whole.', 'Die sirkel is die hele.'], ['The whole circle is 100%.', 'Die hele sirkel is 100%.'], ['10%', '100%', '360%', '1 000%']),
    Q('What percentage is blue?' + ppie([[50, '50%'], [30, '?'], [20, '20%']], ['orange', 'blue', 'green'], 170), 'Watter persentasie is blou?' + ppie([[50, '50%'], [30, '?'], [20, '20%']], ['oranje', 'blou', 'groen'], 170), '30', 'K', ['The whole is 100%.', 'Die hele is 100%.'], '50 + 20 = 70; 100 − 70 = 30', undefined, ['30%']),
    Q('The pie chart shows how 120 learners come to school. How many come by taxi?' + ppie([[45, '45%'], [30, '30%'], [25, '25%']], ['walk', 'taxi', 'bus'], 170), 'Die sirkelgrafiek wys hoe 120 leerders skool toe kom. Hoeveel kom per taxi?' + ppie([[45, '45%'], [30, '30%'], [25, '25%']], ['stap', 'taxi', 'bus'], 170), '36', 'R', ['30% of 120', '30% van 120'], '120 ÷ 10 = 12; 3 × 12 = 36'),
    Q('A dam held 500 kℓ of water. The amount went down by 20%. How many kilolitres are in the dam now?', '\'n Dam het 500 kℓ water gehad. Die hoeveelheid het met 20% gedaal. Hoeveel kiloliter is nou in die dam?', '400', 'R', ['Subtract the 20%.', 'Trek die 20% af.'], '500 ÷ 5 = 100; 500 − 100 = 400', undefined, ['400 kℓ']),
    Q('Zanele had 60 stamps. Now Zanele has 10% more. How many stamps are there now?', 'Zanele het 60 seëls gehad. Nou het Zanele 10% meer. Hoeveel seëls is daar nou?', 3, 'R', ['Work out 10% of 60 and add it.', 'Bereken 10% van 60 en tel dit by.'], '60 ÷ 10 = 6; 60 + 6 = 66', ['54', '61', '70', '66']),
    Q('Class A: 12 of the 20 learners have a pet. Class B: 15 of the 30 learners have a pet. What is true?', 'Klas A: 12 van die 20 leerders het \'n troeteldier. Klas B: 15 van die 30 leerders het \'n troeteldier. Wat is waar?', 0, 'C', ['Find the percentage of each class.', 'Bepaal die persentasie van elke klas.'], ['Class A: 12/20 = 60/100 = 60%. Class B: 15/30 = 1/2 = 50%.', 'Klas A: 12/20 = 60/100 = 60%. Klas B: 15/30 = 1/2 = 50%.'], [['Class A has the bigger percentage.', 'Class B has the bigger percentage.', 'The percentages are equal.', 'You cannot compare them.'], ['Klas A het die groter persentasie.', 'Klas B het die groter persentasie.', 'Die persentasies is gelyk.', 'Jy kan hulle nie vergelyk nie.']]),
    Q('25% of a number is 14. What is the number?', '25% van \'n getal is 14. Wat is die getal?', '56', 'C', ['25% is a quarter. How many quarters make the whole?', '25% is \'n kwart. Hoeveel kwarte maak die hele?'], '4 × 14 = 56'),
    Q('A film hall has 300 seats. On Friday 70% of the seats were full, and on Saturday 85%. How many more people were there on Saturday?', '\'n Filmsaal het 300 sitplekke. Vrydag was 70% van die sitplekke vol, en Saterdag 85%. Hoeveel meer mense was daar Saterdag?', '45', 'P', ['The difference is 15%. 10% of 300 is 30.', 'Die verskil is 15%. 10% van 300 is 30.'], '85 − 70 = 15; 30 + 15 = 45')
  ],
  wb: [
    ['The pie chart shows what 400 people drink in the morning.' + ppie([[35, '35%'], [40, '40%'], [15, '15%'], [10, '?']], ['tea', 'coffee', 'water', 'juice'], 190), 'Die sirkelgrafiek wys wat 400 mense in die oggend drink.' + ppie([[35, '35%'], [40, '40%'], [15, '15%'], [10, '?']], ['tee', 'koffie', 'water', 'sap'], 190), [['What percentage drinks juice?', 'Watter persentasie drink sap?', 1, '10%', '35 + 40 + 15 = 90; 100 − 90 = 10'], ['How many people drink tea?', 'Hoeveel mense drink tee?', 2, '140', '3 × 40 = 120; 120 + 20 = 140'], ['How many more people drink coffee than water?', 'Hoeveel meer mense drink koffie as water?', 2, '100', '40 − 15 = 25; 400 ÷ 4 = 100']]],
    ['A tree was 250 cm tall. In one year it grew 8% taller. How tall is it now?', '\'n Boom was 250 cm hoog. In een jaar het dit 8% hoër gegroei. Hoe hoog is dit nou?', [['', '', 3, '270 cm', '250 ÷ 100 = 2,5; 8 × 2,5 = 20; 250 + 20 = 270']]]
  ]
}));

writeChapter(16, { en: 'Percentages', af: 'Persentasies' }, T, process.argv[2]);
