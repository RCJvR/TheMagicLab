// Grade 4 Math Magician, Chapter 14: Data handling and probability (one bilingual source).
// Run: node scripts/math-gr4/gen_ch14.js   (writes math-magician/gr4/ch14.js, ch14.af.js, ch14.help.js)
// CAPS 5.1–5.5 (Term 4): collect, organise (tally marks, tables), display (pictographs with 1–1 correspondence, bar graphs
// with labelled axes) and interpret data; classify events as certain, impossible or uncertain; count outcomes of simple trials.
// Notes on the CAPS draft:
//   - The draft lists five data skills and probability in one 2-week block. They are taught as four lessons: collecting and
//     organising data (questions, tally marks, tables), pictographs, bar graphs, and chance.
//   - "certain they will not happen" is called "impossible" (AF: onmoontlik), the usual Intermediate Phase word.
//   - Pictographs use one picture for one item only (1–1, as the draft says); no half pictures and no keys like "1 = 2".
//   - Bar graphs mostly count in 1s; one question and the sim also use a scale of 2 so learners read between grid lines.
//   - "Interpret data … sensitive to context (rural or urban)": one pictograph question compares a city and a farm school, and
//     one bar-graph question shows a media-style graph whose axis does not start at 0 (critical reading).
//   - Probability stays with words and counting outcomes; no fractions for probability in Grade 4.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch14.js');
const T = [];
const same = s => [[s], [s]];

/* ───────────── Figures ───────────── */
const tal = (n, h) => S.tallySVG(n, h || 30);
const tbl = rows => `<table style="border-collapse:collapse;margin:12px auto;font-size:18px">${rows.map((r, i) => `<tr>${r.map(c => `<td style="padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);${i === 0 ? 'font-weight:800' : ''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const abcd = figs => `<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;align-items:center">${figs.map((f, i) => `<div style="text-align:center;font-weight:900;min-width:120px;padding:6px">${f}<div>${'ABCD'[i]}</div></div>`).join('')}</div>`;
const W2 = (en, af) => lang => lang === 'en' ? en : af;
const FRUIT = { en: ['Apple', 'Banana', 'Mango', 'Pear'], af: ['Appel', 'Piesang', 'Mango', 'Peer'] }, FN = [6, 9, 4, 5];
const fruitTally = lang => tbl([[lang === 'en' ? 'Fruit' : 'Vrugte', lang === 'en' ? 'Tally' : 'Telmerke'], ...FRUIT[lang].map((f, i) => [f, tal(FN[i])])]);
// The practice questions use their own numbers, so that the lesson's examples do not give the answers away.
const VEG = { en: ['Carrot', 'Potato', 'Spinach', 'Beans'], af: ['Wortel', 'Aartappel', 'Spinasie', 'Boontjies'] }, VN = [8, 11, 4, 7];
const vegTally = lang => tbl([[lang === 'en' ? 'Vegetable' : 'Groente', lang === 'en' ? 'Tally' : 'Telmerke'], ...VEG[lang].map((f, i) => [f, tal(VN[i])])]);
const PETS = { en: ['Dog', 'Rabbit', 'Fish', 'Budgie'], af: ['Hond', 'Konyn', 'Vis', 'Budjie'] }, PI = ['dog', 'rabbit', 'fish', 'budgie'], PN = [5, 3, 6, 2];
const petPicto = (lang, ns = PN) => S.pictoSVG(PETS[lang].map((l, i) => ({ lab: l, n: ns[i], img: PI[i] })), { title: lang === 'en' ? 'Our favourite pets' : 'Ons gunsteling troeteldiere', key: lang === 'en' ? 'Key: 1 picture = 1 learner' : 'Sleutel: 1 prentjie = 1 leerder', cell: 36 });
const SPORT = { en: ['Soccer', 'Netball', 'Rugby', 'Cricket'], af: ['Sokker', 'Netbal', 'Rugby', 'Krieket'] }, SN = [8, 6, 5, 3];
const sportBar = (lang, ns = SN) => S.barSVG(SPORT[lang], ns, { title: lang === 'en' ? 'Favourite sport in Grade 4' : 'Gunstelingsport in Graad 4', xlab: lang === 'en' ? 'Sport' : 'Sport', ylab: lang === 'en' ? 'Number of learners' : 'Aantal leerders', max: 10 });
const BOOK = ['Ann', 'Ben', 'Kim', 'Sam'], BN = [4, 10, 7, 12];
const bookBar = (lang, ns = BN) => S.barSVG(BOOK, ns, { title: lang === 'en' ? 'Books read this term' : 'Boeke hierdie kwartaal gelees', xlab: lang === 'en' ? 'Learner' : 'Leerder', ylab: lang === 'en' ? 'Number of books' : 'Aantal boeke', max: 14, step: 2 });
const mediaBar = lang => S.barSVG(lang === 'en' ? ['Team A', 'Team B'] : ['Span A', 'Span B'], [18, 20], { title: lang === 'en' ? 'Supporters (thousands)' : 'Ondersteuners (duisende)', xlab: lang === 'en' ? 'Team' : 'Span', ylab: lang === 'en' ? 'Supporters' : 'Ondersteuners', min: 16, max: 20, colours: ['#ef4444', '#3b82f6'] });
// A spinner with equal parts, and a bag of marbles.
function spinner(cols) {
  const n = cols.length; let g = '';
  cols.forEach((c, i) => { const a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n; g += `<path d="M90 90 L${(90 + 78 * Math.cos(a0)).toFixed(1)} ${(90 + 78 * Math.sin(a0)).toFixed(1)} A78 78 0 0 1 ${(90 + 78 * Math.cos(a1)).toFixed(1)} ${(90 + 78 * Math.sin(a1)).toFixed(1)} Z" fill="${c}" stroke="#0f172a" stroke-width="2"/>`; });
  g += '<line x1="90" y1="90" x2="130" y2="44" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/><circle cx="90" cy="90" r="8" fill="#0f172a"/>';
  return `<svg viewBox="0 0 180 180" style="display:block;width:100%;max-width:160px;margin:12px auto" role="img" aria-hidden="true">${g}</svg>`;
}
const SPIN4 = ['#ef4444', '#3b82f6', '#22c55e', '#facc15'], SPIN5 = [...SPIN4, '#a855f7'];
function bag(cols) {
  let g = '<path d="M30 60 Q20 150 60 160 L140 160 Q180 150 170 60 Z" fill="rgba(180,140,90,.35)" stroke="#a16207" stroke-width="3"/><path d="M45 60 Q100 40 155 60" fill="none" stroke="#a16207" stroke-width="3"/>';
  cols.forEach((c, i) => { g += `<circle cx="${62 + (i % 4) * 26}" cy="${100 + Math.floor(i / 4) * 28}" r="11" fill="${c}" stroke="#0f172a" stroke-width="1.5"/>`; });
  return `<svg viewBox="0 0 200 170" style="display:block;width:100%;max-width:170px;margin:12px auto" role="img" aria-hidden="true">${g}</svg>`;
}
const R5 = ['#ef4444', '#ef4444', '#ef4444', '#ef4444', '#ef4444'];
const CH = { en: ['certain', 'impossible', 'uncertain'], af: ['seker', 'onmoontlik', 'onseker'] };

/* ───────────── 1401 Collecting and organising data ───────────── */
T.push({
  id: 1401, name: { en: 'Tally marks and tables', af: 'Telmerke en tabelle' }, full: { en: 'Collecting data: questions, tally marks and tables', af: 'Data insamel: vrae, telmerke en tabelle' },
  body: lang => {
    const en = lang === 'en';
    const names = en ? { zebra: 'zebra', elephant: 'elephant', giraffe: 'giraffe', lion: 'lion' } : { zebra: 'sebra', elephant: 'olifant', giraffe: 'kameelperd', lion: 'leeu' };
    const L = en ? { tally: S.tallySVG, names: names, animal: 'Animal', tallyW: 'Tally', total: 'Total', ask: 'Which animal came to drink? Tap its button to make a tally mark.', left: n => n + ' still to come', allIn: 'All the animals have been counted!', nowTotal: 'Now count each tally and write the totals. Count the groups of 5 first.', oops: a => 'Look again: this one is a ' + a + '. Tap its button.',
      yes: (n, a, m) => 'Correct! ' + n + ' animals came to drink. The ' + a + ' came most often: ' + m + ' times. Groups of 5 make tallies quick to count.', no: w => 'Check the total for: ' + w + '. Count each group of 5 (four strokes and a line across), then the single strokes.' }
      : { tally: S.tallySVG, names: names, animal: 'Dier', tallyW: 'Telmerke', total: 'Totaal', ask: 'Watter dier het kom drink? Tik op sy knoppie om \'n telmerk te maak.', left: n => 'nog ' + n + ' op pad', allIn: 'Al die diere is getel!', nowTotal: 'Tel nou elke ry telmerke en skryf die totale. Tel eers die groepe van 5.', oops: a => "Kyk weer: hierdie een is 'n " + a + '. Tik op sy knoppie.',
        yes: (n, a, m) => 'Reg! ' + n + ' diere het kom drink. Die ' + a + ' het die meeste gekom: ' + m + ' keer. Groepe van 5 maak telmerke vinnig om te tel.', no: w => 'Kyk weer na die totaal vir: ' + w + '. Tel elke groep van 5 (vier strepies en een dwarsdeur), dan die enkel strepies.' };
    const pick = ['zebra', 'elephant', 'giraffe', 'lion'].map(a => `<button class="g4-btn ghost" data-k="a-${a}"><img src="/assets/stickers/${a}.webp" alt="" style="width:34px;height:34px;object-fit:contain;vertical-align:middle"> ${names[a]}</button>`).join('');
    const m = `<h4>🎮 ${en ? 'Waterhole Count' : 'Watergattelling'}</h4><p class="how">${en ? 'Animals come to the waterhole one at a time. Keep a tally, then write the totals.' : 'Diere kom een vir een na die watergat. Hou telmerke en skryf dan die totale.'}</p><div class="g4-stage" data-k="stage"></div><div class="g4-row" data-k="pick">${pick}</div><table class="g4-chart" data-k="table" style="margin:6px auto"></table><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('elephant', 'How many elephants visit the waterhole each day? Rangers find out by <strong>collecting data</strong>: they count and record what they see.') +
      def('Collecting and organising data', 'First ask a clear <strong>question</strong> (What is the favourite fruit in our class?). Then <strong>collect</strong> the data: ask people, count or measure. Record each answer with a <strong>tally mark</strong>: four strokes, then the fifth stroke across them to make a group of 5. Last, count the tallies and write the totals in a <strong>table</strong>.') + fruitTally('en') +
      ex('Reading tally marks', ['Each group ' + tal(5, 24) + ' is 5.', 'Bananas: ' + tal(9, 24) + ' is one group of 5 and 4 more: 5 + 4 = <strong>9</strong>.', 'Add all the totals to find how many people answered: 6 + 9 + 4 + 5 = <strong>24</strong>.']) +
      ex('Good questions and data sources', ['"How do learners in our class get to school?" Ask every learner in the class.', '"Which bird visits the school garden most?" Watch and count for a week.', '"How much water does our family use?" Look at the water bill or read the meter.']) +
      sim('g4-s1401', S.s1401, L, m) + tip('Make a tally mark for each answer as it comes in. Do not try to count in your head: tallies keep the count safe.')
      : hero('elephant', 'Hoeveel olifante besoek die watergat elke dag? Veldwagters vind uit deur <strong>data in te samel</strong>: hulle tel en skryf neer wat hulle sien.') +
      def('Data insamel en orden', "Vra eers 'n duidelike <strong>vraag</strong> (Wat is die gunstelingvrug in ons klas?). <strong>Samel</strong> dan die data <strong>in</strong>: vra mense, tel of meet. Skryf elke antwoord neer met 'n <strong>telmerk</strong>: vier strepies, dan die vyfde strepie dwarsdeur om 'n groep van 5 te maak. Tel laastens die telmerke en skryf die totale in 'n <strong>tabel</strong>.") + fruitTally('af') +
      ex('Telmerke lees', ['Elke groep ' + tal(5, 24) + ' is 5.', 'Piesangs: ' + tal(9, 24) + ' is een groep van 5 en nog 4: 5 + 4 = <strong>9</strong>.', 'Tel al die totale bymekaar om te vind hoeveel mense geantwoord het: 6 + 9 + 4 + 5 = <strong>24</strong>.']) +
      ex('Goeie vrae en databronne', ['"Hoe kom leerders in ons klas skool toe?" Vra elke leerder in die klas.', '"Watter voël besoek die skooltuin die meeste?" Kyk en tel vir \'n week.', '"Hoeveel water gebruik ons gesin?" Kyk na die waterrekening of lees die meter.']) +
      sim('g4-s1401', S.s1401, L, m) + tip("Maak 'n telmerk vir elke antwoord soos dit inkom. Moenie in jou kop probeer tel nie: telmerke hou die telling veilig.");
  },
  qs: [
    { en: 'What number do these tally marks show?' + tal(7), af: 'Watter getal wys hierdie telmerke?' + tal(7), a: '7', lv: 'K', h: ['A crossed group is 5.', "'n Groep met 'n streep dwarsdeur is 5."], s: same('5 + 2 = 7') },
    { en: 'What number do these tally marks show?' + tal(13), af: 'Watter getal wys hierdie telmerke?' + tal(13), a: '13', lv: 'R', h: ['Count the groups of 5 first.', 'Tel eers die groepe van 5.'], s: same('5 + 5 + 3 = 13') },
    { en: 'How many learners chose potatoes?' + vegTally('en'), af: 'Hoeveel leerders het aartappels gekies?' + vegTally('af'), a: '11', lv: 'K', h: ['Two groups of 5 and some more.', 'Twee groepe van 5 en nog \'n paar.'], s: same('5 + 5 + 1 = 11') },
    { en: 'Which vegetable was chosen the most?' + vegTally('en'), af: 'Watter groente is die meeste gekies?' + vegTally('af'), o: [VEG.en, VEG.af], a: 1, lv: 'R', h: ['Find the longest row of tallies.', 'Vind die langste ry telmerke.'], s: [['Carrot 8, potato 11, spinach 4, beans 7: potato'], ['Wortel 8, aartappel 11, spinasie 4, boontjies 7: aartappel']] },
    { en: 'How many learners answered the question altogether?' + vegTally('en'), af: 'Hoeveel leerders het altesaam die vraag beantwoord?' + vegTally('af'), a: '30', lv: 'C', h: ['Find each total, then add them.', 'Vind elke totaal en tel dit dan bymekaar.'], s: same('8 + 11 + 4 + 7 = 30') },
    { en: 'What is the best way to find out the favourite sport of the learners in your class?', af: 'Wat is die beste manier om die gunstelingsport van die leerders in jou klas uit te vind?', o: [['Ask every learner and record the answers with tally marks.', 'Guess.', 'Ask only your best friend.', 'Look at the weather report.'], ['Vra elke leerder en skryf die antwoorde met telmerke neer.', 'Raai.', 'Vra net jou beste vriend.', 'Kyk na die weerberig.']], a: 0, lv: 'K', h: ['Good data comes from everyone the question is about.', 'Goeie data kom van almal oor wie die vraag gaan.'], s: [['Asking every learner gives the whole class\'s answer.'], ['As jy elke leerder vra, kry jy die hele klas se antwoord.']] },
    { en: 'Which shows 12 with tally marks?' + abcd([tal(12), tal(10), tal(14), tal(11)]), af: 'Watter een wys 12 met telmerke?' + abcd([tal(12), tal(10), tal(14), tal(11)]), o: [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D']], a: 0, lv: 'C', h: ['12 = 5 + 5 + 2', '12 = 5 + 5 + 2'], s: [['Two groups of 5 and 2 strokes: A'], ['Twee groepe van 5 en 2 strepies: A']] },
    { en: 'Sipho counted 20 cars in the parking lot: 5 red, 8 white and 3 blue. The rest were silver. How many silver cars were there?', af: 'Sipho het 20 motors op die parkeerterrein getel: 5 rooi, 8 wit en 3 blou. Die res was silwer. Hoeveel silwer motors was daar?', a: '4', lv: 'P', h: ['Add the colours you know, then subtract from 20.', 'Tel die kleure wat jy ken bymekaar en trek dan van 20 af.'], s: same('5 + 8 + 3 = 16; 20 − 16 = 4') }
  ],
  wb: {
    en: [{ t: 'Twenty learners said their favourite colour: red, blue, blue, green, red, yellow, blue, red, green, blue, blue, red, yellow, blue, green, red, blue, yellow, blue, red. Draw a tally table and write the totals.', p: ['red', 'blue', 'green', 'yellow'], m: [1, 1, 1, 1] },
      { t: 'Draw tally marks for each number.', p: ['9', '16'], m: [1, 1] },
      { t: 'Plan your own survey.', p: ['Write a question you could ask your class to find out how learners get to school.', 'Where will you get the data?'], m: [1, 1] }],
    af: [{ t: 'Twintig leerders het hulle gunstelingkleur gesê: rooi, blou, blou, groen, rooi, geel, blou, rooi, groen, blou, blou, rooi, geel, blou, groen, rooi, blou, geel, blou, rooi. Teken \'n telmerktabel en skryf die totale.', p: ['rooi', 'blou', 'groen', 'geel'], m: [1, 1, 1, 1] },
      { t: 'Teken telmerke vir elke getal.', p: ['9', '16'], m: [1, 1] },
      { t: 'Beplan jou eie opname.', p: ["Skryf 'n vraag wat jy jou klas kan vra om uit te vind hoe leerders skool toe kom.", 'Waar sal jy die data kry?'], m: [1, 1] }],
    ans: [['6', 'red', 'rooi'], ['8', 'blue', 'blou'], ['3', 'green', 'groen'], ['3', 'yellow (6 + 8 + 3 + 3 = 20)', 'geel (6 + 8 + 3 + 3 = 20)'],
      ['—', 'one group of 5 and 4 strokes', 'een groep van 5 en 4 strepies'], ['—', 'three groups of 5 and 1 stroke', 'drie groepe van 5 en 1 strepie'],
      ['—', 'e.g. How do you get to school: walk, taxi, bus, car or bicycle?', 'bv. Hoe kom jy skool toe: stap, taxi, bus, motor of fiets?'], ['—', 'ask every learner in the class and record with tally marks', 'vra elke leerder in die klas en skryf met telmerke neer']]
  }
});

/* ───────────── 1402 Pictographs ───────────── */
T.push({
  id: 1402, name: { en: 'Pictographs', af: 'Piktogramme' }, full: { en: 'Pictographs: one picture for each item', af: 'Piktogramme: een prentjie vir elke item' },
  body: lang => {
    const en = lang === 'en';
    const pets = PETS[lang].map((l, i) => ({ lab: l, img: PI[i] })).concat(en ? [{ lab: 'Horse', img: 'horse' }, { lab: 'Tortoise', img: 'tortoise' }] : [{ lab: 'Perd', img: 'horse' }, { lab: 'Skilpad', img: 'tortoise' }]);
    const L = en ? { picto: S.pictoSVG, pets: pets, title: 'Our favourite pets', key: 'Key: 1 picture = 1 learner', ask: 'Tap a row (or choose it below and tap +) to add a picture. Make the graph match the table.',
      yes: n => 'Correct! Each picture stands for 1 learner, so the graph shows all ' + n + ' learners. Line the pictures up neatly so the rows are easy to compare.', no: r => 'Check these rows: ' + r + '. Each row needs one picture for every learner in the table.' }
      : { picto: S.pictoSVG, pets: pets, title: 'Ons gunsteling troeteldiere', key: 'Sleutel: 1 prentjie = 1 leerder', ask: "Tik op 'n ry (of kies dit hieronder en tik +) om 'n prentjie by te voeg. Laat die grafiek by die tabel pas.",
        yes: n => 'Reg! Elke prentjie staan vir 1 leerder, so die grafiek wys al ' + n + ' leerders. Sit die prentjies netjies in lyn sodat die rye maklik is om te vergelyk.', no: r => 'Kyk weer na hierdie rye: ' + r + '. Elke ry het een prentjie nodig vir elke leerder in die tabel.' };
    const m = `<h4>🎮 ${en ? 'Pictograph Builder' : 'Piktogrambouer'}</h4><p class="how">${en ? 'Use the table to draw a pictograph: one picture for each learner.' : 'Gebruik die tabel om \'n piktogram te teken: een prentjie vir elke leerder.'}</p><table class="g4-chart" data-k="table" style="margin:6px auto"></table><div class="g4-stage" data-k="stage"></div><div class="g4-row" data-k="rows"></div><div class="g4-row"><button class="g4-btn ghost" data-k="sub" style="min-width:52px">−</button><button class="g4-btn ghost" data-k="add" style="min-width:52px">+</button><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('dog', 'A <strong>pictograph</strong> uses pictures to show data. You can see the answer at a glance.') +
      def('Pictograph', 'In a pictograph each picture stands for one item: here <strong>1 picture = 1 learner</strong>. The <strong>key</strong> tells you this. Give the graph a <strong>title</strong>, and keep the pictures the same size and in neat rows so that the rows can be compared.') + petPicto('en') +
      ex('Read the pictograph', ['Count the pictures in a row: 6 learners chose fish.', 'The longest row is the most popular: <strong>fish</strong>. The shortest is the least popular: <strong>budgie</strong>.', 'Compare rows: 5 dogs − 3 rabbits = <strong>2</strong> more learners chose dogs.']) +
      ex('Data in its setting', ['A city school and a farm school asked: "How do you get to school?"', 'City: 4 walk, 9 taxi, 7 car. Farm: 12 walk, 3 taxi, 2 car.', 'More farm learners walk because there are fewer taxis and cars on farms. Always think about <strong>where</strong> the data comes from.']) +
      sim('g4-s1402', S.s1402, L, m) + tip('Before you draw, check the largest number in the table so that the longest row fits on the page.')
      : hero('dog', "'n <strong>Piktogram</strong> gebruik prentjies om data te wys. Jy kan die antwoord met een oogopslag sien.") +
      def('Piktogram', "In 'n piktogram staan elke prentjie vir een item: hier <strong>1 prentjie = 1 leerder</strong>. Die <strong>sleutel</strong> sê dit vir jou. Gee die grafiek 'n <strong>titel</strong>, en hou die prentjies ewe groot en in netjiese rye sodat die rye vergelyk kan word.") + petPicto('af') +
      ex('Lees die piktogram', ["Tel die prentjies in 'n ry: 6 leerders het vis gekies.", 'Die langste ry is die gewildste: <strong>vis</strong>. Die kortste is die minste gewild: <strong>budjie</strong>.', 'Vergelyk rye: 5 honde − 3 konyne = <strong>2</strong> leerders meer het honde gekies.']) +
      ex('Data in sy omgewing', ["'n Stadskool en 'n plaasskool het gevra: \"Hoe kom jy skool toe?\"", 'Stad: 4 stap, 9 taxi, 7 motor. Plaas: 12 stap, 3 taxi, 2 motor.', 'Meer plaasleerders stap, want daar is minder taxi\'s en motors op plase. Dink altyd aan <strong>waar</strong> die data vandaan kom.']) +
      sim('g4-s1402', S.s1402, L, m) + tip('Kyk voordat jy teken na die grootste getal in die tabel sodat die langste ry op die bladsy pas.');
  },
  qs: [
    { en: 'How many learners chose a rabbit?', af: 'Hoeveel leerders het \'n konyn gekies?', a: '8', lv: 'K', h: ['Count the pictures in the rabbit row.', 'Tel die prentjies in die konyn-ry.'], s: same('8') },
    { en: 'Which pet was chosen by the fewest learners?', af: 'Watter troeteldier is deur die minste leerders gekies?', o: [PETS.en, PETS.af], a: 2, lv: 'K', h: ['Find the shortest row.', 'Vind die kortste ry.'], s: [['Fish: only 2 pictures'], ['Vis: net 2 prentjies']] },
    { en: 'How many more learners chose a rabbit than a dog?', af: 'Hoeveel leerders meer het \'n konyn as \'n hond gekies?', a: '3', lv: 'R', h: ['Count both rows and subtract.', 'Tel albei rye en trek af.'], s: same('8 − 5 = 3') },
    { en: 'How many learners are shown in the pictograph altogether?', af: 'Hoeveel leerders word altesaam in die piktogram gewys?', a: '18', lv: 'R', h: ['Add the four rows.', 'Tel die vier rye bymekaar.'], s: same('5 + 8 + 2 + 3 = 18') },
    { en: 'Four more learners choose a fish. How many pictures will the fish row have then?', af: 'Nog vier leerders kies \'n vis. Hoeveel prentjies sal die vis-ry dan hê?', a: '6', lv: 'C', h: ['1 picture = 1 learner.', '1 prentjie = 1 leerder.'], s: same('2 + 4 = 6') },
    { en: 'What does the key of a pictograph tell you?', af: "Wat sê die sleutel van 'n piktogram vir jou?", o: [['how many items each picture stands for', 'the title of the graph', 'who drew the graph', 'the biggest number'], ['vir hoeveel items elke prentjie staan', 'die titel van die grafiek', 'wie die grafiek geteken het', 'die grootste getal']], a: 0, lv: 'K', h: ['Look at the line under the pictograph.', 'Kyk na die reël onder die piktogram.'], s: [['Key: 1 picture = 1 learner'], ['Sleutel: 1 prentjie = 1 leerder']] },
    { en: 'Which two pets together were chosen by as many learners as dogs?', af: 'Watter twee troeteldiere saam is deur net soveel leerders as honde gekies?', o: [['rabbit and budgie', 'fish and budgie', 'rabbit and fish', 'fish and dog'], ['konyn en budjie', 'vis en budjie', 'konyn en vis', 'vis en hond']], a: 1, lv: 'C', h: ['Dogs: 5. Which two rows add up to 5?', 'Honde: 5. Watter twee rye tel op tot 5?'], s: [['Fish 2 + budgie 3 = 5'], ['Vis 2 + budjie 3 = 5']] },
    { en: 'A school at the coast and a school far from the coast asked "What do you like to do on Saturdays?" Why do more learners at the coast school swim in the sea?' + tbl([['', 'Swim in the sea', 'Soccer', 'Read'], ['Coast school', '13', '5', '2'], ['Inland school', '1', '12', '7']]), af: '\'n Skool by die kus en \'n skool ver van die kus het gevra "Wat doen jy graag op Saterdae?" Hoekom swem meer leerders by die kusskool in die see?' + tbl([['', 'Swem in die see', 'Sokker', 'Lees'], ['Kusskool', '13', '5', '2'], ['Binnelandse skool', '1', '12', '7']]), o: [['They live close to the sea.', 'They are better swimmers.', 'They do not like soccer.', 'Their school is bigger.'], ['Hulle woon naby die see.', 'Hulle swem beter.', 'Hulle hou nie van sokker nie.', 'Hulle skool is groter.']], a: 0, lv: 'P', h: ['Think about the setting: where is each school?', 'Dink aan die omgewing: waar is elke skool?'], s: [['Coast school: 13 swim in the sea. Inland school: only 1', 'The sea is close to the coast school, so more learners can swim there on a Saturday.'], ['Kusskool: 13 swem in die see. Binnelandse skool: net 1', 'Die see is naby die kusskool, so meer leerders kan op \'n Saterdag daar swem.']] }
  ],
  wb: {
    en: [{ t: 'Look at the pictograph.', p: ['How many learners chose fish?', 'How many learners are shown altogether?'], m: [1, 1] },
      { t: 'Draw a pictograph of this data. Use 1 picture for 1 learner. Give it a title and a key.' + tbl([['Fruit', 'Apple', 'Banana', 'Mango', 'Pear'], ['Learners', '6', '9', '4', '5']]), p: ['Draw the pictograph.'], m: [4] },
      { t: 'Use the table about the city school and the farm school.' + tbl([['', 'Walk', 'Taxi', 'Car'], ['City school', '4', '9', '7'], ['Farm school', '12', '3', '2']]), p: ['How many farm-school learners walk?', 'Give one reason why more learners walk at the farm school.'], m: [1, 2] }],
    af: [{ t: 'Kyk na die piktogram.', p: ['Hoeveel leerders het vis gekies?', 'Hoeveel leerders word altesaam gewys?'], m: [1, 1] },
      { t: "Teken 'n piktogram van hierdie data. Gebruik 1 prentjie vir 1 leerder. Gee dit 'n titel en 'n sleutel." + tbl([['Vrugte', 'Appel', 'Piesang', 'Mango', 'Peer'], ['Leerders', '6', '9', '4', '5']]), p: ['Teken die piktogram.'], m: [4] },
      { t: 'Gebruik die tabel oor die stadskool en die plaasskool.' + tbl([['', 'Stap', 'Taxi', 'Motor'], ['Stadskool', '4', '9', '7'], ['Plaasskool', '12', '3', '2']]), p: ['Hoeveel plaasskoolleerders stap?', 'Gee een rede waarom meer leerders by die plaasskool stap.'], m: [1, 2] }],
    ans: [['6', '', ''], ['16', '5 + 3 + 6 + 2', '5 + 3 + 6 + 2'],
      ['—', 'title, key (1 picture = 1 learner), rows of 6, 9, 4 and 5 pictures', "titel, sleutel (1 prentjie = 1 leerder), rye van 6, 9, 4 en 5 prentjies"],
      ['12', '', ''], ['—', 'e.g. fewer taxis and cars on farms; no buses on farm roads', "bv. minder taxi's en motors op plase; geen busse op plaaspaaie"]]
  }
});
(function () {
  const t = T[1];
  [0, 1, 2, 3, 4, 6].forEach(i => { t.qs[i].en += petPicto('en', [5, 8, 2, 3]); t.qs[i].af += petPicto('af', [5, 8, 2, 3]); });
  t.wb.en[0].t += petPicto('en'); t.wb.af[0].t += petPicto('af');
})();

/* ───────────── 1403 Bar graphs ───────────── */
T.push({
  id: 1403, name: { en: 'Bar graphs', af: 'Staafgrafieke' }, full: { en: 'Bar graphs: draw, label and read them', af: 'Staafgrafieke: teken, benoem en lees hulle' },
  body: lang => {
    const en = lang === 'en';
    const sets = en ? [{ title: 'Favourite sport', what: 'Sport', labs: ['Soccer', 'Netball', 'Rugby', 'Cricket'] }, { title: 'Favourite fruit', what: 'Fruit', labs: ['Apple', 'Banana', 'Mango', 'Pear'] }, { title: 'How we get to school', what: 'Transport', labs: ['Walk', 'Taxi', 'Bus', 'Car'] }, { title: 'Birds in the garden', what: 'Bird', labs: ['Sparrow', 'Dove', 'Weaver', 'Robin'] }]
      : [{ title: 'Gunstelingsport', what: 'Sport', labs: ['Sokker', 'Netbal', 'Rugby', 'Krieket'] }, { title: 'Gunstelingvrug', what: 'Vrugte', labs: ['Appel', 'Piesang', 'Mango', 'Peer'] }, { title: 'Hoe ons skool toe kom', what: 'Vervoer', labs: ['Stap', 'Taxi', 'Bus', 'Motor'] }, { title: 'Voëls in die tuin', what: 'Voël', labs: ['Mossie', 'Duif', 'Wewer', 'Janfrederik'] }];
    const L = en ? { bar: S.barSVG, sets: sets, numW: 'Number', ask: 'Tap the grid to make each bar as tall as the number in the table. Tap the top of a bar again to make it one step shorter.', askStep: 'Careful: each grid line here counts in 2s. Tap the grid to make each bar as tall as the number in the table.',
      yes: top => 'Correct! Every bar matches the table, and both axes have labels. The tallest bar shows the most: ' + top + '.', no: b => 'Not yet: ' + b + '. Read the number on the vertical axis level with the top of each bar.' }
      : { bar: S.barSVG, sets: sets, numW: 'Aantal', ask: 'Tik op die rooster om elke staaf so hoog soos die getal in die tabel te maak. Tik weer bo-op \'n staaf om dit een stap korter te maak.', askStep: 'Pasop: elke roosterlyn tel hier in 2\'e. Tik op die rooster om elke staaf so hoog soos die getal in die tabel te maak.',
        yes: top => 'Reg! Elke staaf pas by die tabel, en albei asse het byskrifte. Die hoogste staaf wys die meeste: ' + top + '.', no: b => 'Nog nie: ' + b + '. Lees die getal op die vertikale as gelyk met die bopunt van elke staaf.' };
    const m = `<h4>🎮 ${en ? 'Bar Graph Builder' : 'Staafgrafiekbouer'}</h4><p class="how">${en ? 'Draw a bar graph from the table. The axes are already labelled.' : 'Teken \'n staafgrafiek uit die tabel. Die asse het reeds byskrifte.'}</p><table class="g4-chart" data-k="table" style="margin:6px auto"></table><div class="g4-stage" data-k="stage"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('scales', 'A <strong>bar graph</strong> uses bars of different heights to compare numbers. The taller the bar, the bigger the number.') +
      def('Bar graph', 'A bar graph has a <strong>title</strong> and two <strong>axes</strong>. The <strong>horizontal axis</strong> (across) shows the groups, such as the sports. The <strong>vertical axis</strong> (up) shows the numbers, counting up in equal steps from 0. Label <strong>both</strong> axes so everyone knows what the graph shows. All the bars are the same width, with gaps between them.') + sportBar('en') +
      ex('Read the bar graph', ['Look at the top of the netball bar and read across to the vertical axis: <strong>6</strong> learners.', 'Soccer has the tallest bar (8): it is the most popular sport. Cricket (3) is the least popular.', 'Soccer − cricket: 8 − 3 = <strong>5</strong> more learners chose soccer.']) +
      ex('Be a careful reader', ['Some graphs count in 2s: the top of a bar can be halfway between two lines.' + bookBar('en'), 'Kim\'s bar stops halfway between 6 and 8: Kim read <strong>7</strong> books.', 'In newspapers, check where the vertical axis starts. If it does not start at 0, small differences can look big.']) +
      sim('g4-s1403', S.s1403, L, m) + tip('Use a ruler to read across from the top of a bar to the vertical axis.')
      : hero('scales', "'n <strong>Staafgrafiek</strong> gebruik stawe van verskillende hoogtes om getalle te vergelyk. Hoe hoër die staaf, hoe groter die getal.") +
      def('Staafgrafiek', "'n Staafgrafiek het 'n <strong>titel</strong> en twee <strong>asse</strong>. Die <strong>horisontale as</strong> (dwars) wys die groepe, soos die sportsoorte. Die <strong>vertikale as</strong> (op) wys die getalle, wat in gelyke stappe van 0 af optel. Gee <strong>albei</strong> asse byskrifte sodat almal weet wat die grafiek wys. Al die stawe is ewe breed, met gapings tussen hulle.") + sportBar('af') +
      ex('Lees die staafgrafiek', ['Kyk na die bopunt van die netbalstaaf en lees dwars na die vertikale as: <strong>6</strong> leerders.', 'Sokker het die hoogste staaf (8): dit is die gewildste sport. Krieket (3) is die minste gewild.', 'Sokker − krieket: 8 − 3 = <strong>5</strong> leerders meer het sokker gekies.']) +
      ex("Wees 'n versigtige leser", ["Party grafieke tel in 2'e: die bopunt van 'n staaf kan halfpad tussen twee lyne wees." + bookBar('af'), 'Kim se staaf stop halfpad tussen 6 en 8: Kim het <strong>7</strong> boeke gelees.', 'Kyk in koerante waar die vertikale as begin. As dit nie by 0 begin nie, kan klein verskille groot lyk.']) +
      sim('g4-s1403', S.s1403, L, m) + tip("Gebruik 'n liniaal om van die bopunt van 'n staaf dwars na die vertikale as te lees.");
  },
  qs: [
    { en: 'How many learners chose netball?', af: 'Hoeveel leerders het netbal gekies?', a: '9', lv: 'K', h: ['Read across from the top of the netball bar.', 'Lees dwars van die bopunt van die netbalstaaf.'], s: same('9') },
    { en: 'Which sport is the most popular?', af: 'Watter sport is die gewildste?', o: [SPORT.en, SPORT.af], a: 1, lv: 'K', h: ['Find the tallest bar.', 'Vind die hoogste staaf.'], s: [['Netball has the tallest bar: 9 learners.'], ['Netbal het die hoogste staaf: 9 leerders.']] },
    { en: 'How many more learners chose netball than cricket?', af: 'Hoeveel leerders meer het netbal as krieket gekies?', a: '7', lv: 'R', h: ['Read both bars, then subtract.', 'Lees albei stawe en trek dan af.'], s: same('9 − 2 = 7') },
    { en: 'How many learners are shown in the graph altogether?', af: 'Hoeveel leerders word altesaam in die grafiek gewys?', a: '21', lv: 'R', h: ['Add all four bars.', 'Tel al vier stawe bymekaar.'], s: same('6 + 9 + 4 + 2 = 21') },
    { en: 'What is the label on the vertical axis of this graph?', af: 'Wat is die byskrif op die vertikale as van hierdie grafiek?', o: [['Number of learners', 'Sport', 'Favourite sport in Grade 4', 'Soccer'], ['Aantal leerders', 'Sport', 'Gunstelingsport in Graad 4', 'Sokker']], a: 0, lv: 'K', h: ['The vertical axis goes up the side.', 'Die vertikale as gaan langs die kant op.'], s: [['The words up the side: Number of learners'], ['Die woorde langs die kant op: Aantal leerders']] },
    { en: 'Which two sports together were chosen by as many learners as soccer?', af: 'Watter twee sportsoorte saam is deur net soveel leerders as sokker gekies?', o: [['rugby and cricket', 'netball and cricket', 'netball and rugby', 'soccer and cricket'], ['rugby en krieket', 'netbal en krieket', 'netbal en rugby', 'sokker en krieket']], a: 0, lv: 'C', h: ['Soccer: 6. Which two bars add up to 6?', 'Sokker: 6. Watter twee stawe tel op tot 6?'], s: [['Rugby 4 + cricket 2 = 6'], ['Rugby 4 + krieket 2 = 6']] },
    { en: 'How many books did Kim read? (The grid lines count in 2s.)', af: 'Hoeveel boeke het Kim gelees? (Die roosterlyne tel in 2\'e.)', a: '13', lv: 'C', h: ['The bar stops halfway between two grid lines.', 'Die staaf stop halfpad tussen twee roosterlyne.'], s: [['Halfway between 12 and 14 is 13.'], ['Halfpad tussen 12 en 14 is 13.']] },
    { en: 'A newspaper shows this graph. Team B\'s bar looks twice as tall as Team A\'s. Does Team B have twice as many supporters?', af: "'n Koerant wys hierdie grafiek. Span B se staaf lyk twee keer so hoog soos Span A s'n. Het Span B twee keer soveel ondersteuners?", o: [['No: 20 thousand is only 2 thousand more than 18 thousand.', 'Yes: its bar is twice as tall.'], ['Nee: 20 duisend is net 2 duisend meer as 18 duisend.', 'Ja: sy staaf is twee keer so hoog.']], a: 0, lv: 'P', h: ['Where does the vertical axis start?', 'Waar begin die vertikale as?'], s: [['The axis starts at 16, not at 0.', 'Team A: 18 thousand, Team B: 20 thousand. Twice 18 would be 36.'], ['Die as begin by 16, nie by 0 nie.', 'Span A: 18 duisend, Span B: 20 duisend. Twee keer 18 sou 36 wees.']] }
  ],
  wb: {
    en: [{ t: 'Look at the bar graph of favourite sports.', p: ['How many learners chose cricket?', 'How many more learners chose netball than rugby?', 'How many learners are shown altogether?'], m: [1, 1, 1] },
      { t: 'Draw a bar graph of this data on grid paper. Give it a title and label both axes.' + tbl([['Fruit', 'Apple', 'Banana', 'Mango', 'Pear'], ['Learners', '6', '9', '4', '5']]), p: ['Draw the bar graph.'], m: [5] },
      { t: 'Look at the graph of books read. The grid lines count in 2s.', p: ['How many books did Ann read?', 'How many books did the four learners read altogether?'], m: [1, 2] }],
    af: [{ t: 'Kyk na die staafgrafiek van gunstelingsport.', p: ['Hoeveel leerders het krieket gekies?', 'Hoeveel leerders meer het netbal as rugby gekies?', 'Hoeveel leerders word altesaam gewys?'], m: [1, 1, 1] },
      { t: "Teken 'n staafgrafiek van hierdie data op roosterpapier. Gee dit 'n titel en benoem albei asse." + tbl([['Vrugte', 'Appel', 'Piesang', 'Mango', 'Peer'], ['Leerders', '6', '9', '4', '5']]), p: ['Teken die staafgrafiek.'], m: [5] },
      { t: "Kyk na die grafiek van boeke gelees. Die roosterlyne tel in 2'e.", p: ['Hoeveel boeke het Ann gelees?', 'Hoeveel boeke het die vier leerders altesaam gelees?'], m: [1, 2] }],
    ans: [['3', '', ''], ['1', '6 − 5', '6 − 5'], ['22', '8 + 6 + 5 + 3', '8 + 6 + 5 + 3'],
      ['—', 'title; horizontal axis "Fruit", vertical axis "Number of learners" from 0; bars 6, 9, 4, 5', 'titel; horisontale as "Vrugte", vertikale as "Aantal leerders" van 0; stawe 6, 9, 4, 5'],
      ['4', '', ''], ['33', '4 + 10 + 7 + 12', '4 + 10 + 7 + 12']]
  }
});
(function () {
  const t = T[2];
  [0, 1, 2, 3, 4, 5].forEach(i => { t.qs[i].en += sportBar('en', [6, 9, 4, 2]); t.qs[i].af += sportBar('af', [6, 9, 4, 2]); });
  t.qs[6].en += bookBar('en', [8, 6, 13, 10]); t.qs[6].af += bookBar('af', [8, 6, 13, 10]);
  t.qs[7].en += mediaBar('en'); t.qs[7].af += mediaBar('af');
  t.wb.en[0].t += sportBar('en'); t.wb.af[0].t += sportBar('af');
  t.wb.en[2].t += bookBar('en'); t.wb.af[2].t += bookBar('af');
})();

/* ───────────── 1404 Chance ───────────── */
T.push({
  id: 1404, name: { en: 'Chance', af: 'Kans' }, full: { en: 'Chance: certain, impossible or uncertain', af: 'Kans: seker, onmoontlik of onseker' },
  body: lang => {
    const en = lang === 'en';
    const E = en ? [
      { t: 'The sun will rise tomorrow morning.', c: 'c', w: 'The sun rises every morning.' }, { t: 'You will throw a 7 with one ordinary dice.', c: 'i', w: 'A dice only has the numbers 1 to 6.' },
      { t: 'It will rain at your school next Monday.', c: 'u', w: 'It might rain or it might not: we cannot be sure.' }, { t: 'A cow will fly over the school.', c: 'i', w: 'Cows cannot fly.' },
      { t: 'Next year will have a month called March.', c: 'c', w: 'Every year has March.' }, { t: 'You will see a dog on your way home.', c: 'u', w: 'You might or might not see one.' },
      { t: 'A tossed coin will land on heads.', c: 'u', w: 'It can land on heads or on tails.' }, { t: 'Tomorrow will come after today.', c: 'c', w: 'Days always follow each other.' },
      { t: 'You will be 100 years old next week.', c: 'i', w: 'You grow only 1 year older each year.' }, { t: 'Your teacher will give homework today.', c: 'u', w: 'Maybe yes, maybe no.' },
      { t: 'You pick a red marble from a bag with only red marbles.', c: 'c', w: 'Every marble in the bag is red.' }, { t: 'You pick a blue marble from a bag with only red marbles.', c: 'i', w: 'There are no blue marbles in the bag.' }]
      : [
        { t: 'Die son sal môreoggend opkom.', c: 'c', w: 'Die son kom elke oggend op.' }, { t: "Jy sal 'n 7 gooi met een gewone dobbelsteen.", c: 'i', w: "'n Dobbelsteen het net die getalle 1 tot 6." },
        { t: 'Dit sal volgende Maandag by jou skool reën.', c: 'u', w: 'Dit kan reën of nie: ons kan nie seker wees nie.' }, { t: "'n Koei sal oor die skool vlieg.", c: 'i', w: 'Koeie kan nie vlieg nie.' },
        { t: "Volgende jaar sal 'n maand met die naam Maart hê.", c: 'c', w: 'Elke jaar het Maart.' }, { t: "Jy sal op pad huis toe 'n hond sien.", c: 'u', w: 'Jy kan een sien of nie.' },
        { t: "'n Opgeskiete muntstuk sal op kop land.", c: 'u', w: 'Dit kan op kop of op munt land.' }, { t: 'Môre sal ná vandag kom.', c: 'c', w: 'Dae volg altyd op mekaar.' },
        { t: 'Jy sal volgende week 100 jaar oud wees.', c: 'i', w: 'Jy word elke jaar net 1 jaar ouer.' }, { t: 'Jou onderwyser sal vandag huiswerk gee.', c: 'u', w: 'Miskien ja, miskien nee.' },
        { t: "Jy haal 'n rooi albaster uit 'n sak met net rooi albasters.", c: 'c', w: 'Elke albaster in die sak is rooi.' }, { t: "Jy haal 'n blou albaster uit 'n sak met net rooi albasters.", c: 'i', w: 'Daar is geen blou albasters in die sak nie.' }];
    const L = en ? { events: E, word: { c: 'certain', i: 'impossible', u: 'uncertain' }, ask: 'Read the event. Is it certain, impossible or uncertain?', right: 'Correct!', wrong: w => 'Not quite: it is ' + w + '.', score: (a, b) => 'You sorted ' + a + ' out of ' + b + ' correctly.', end: 'Tap New one to sort more events.' }
      : { events: E, word: { c: 'seker', i: 'onmoontlik', u: 'onseker' }, ask: 'Lees die gebeurtenis. Is dit seker, onmoontlik of onseker?', right: 'Reg!', wrong: w => 'Nie heeltemal nie: dit is ' + w + '.', score: (a, b) => 'Jy het ' + a + ' uit ' + b + ' reg gesorteer.', end: 'Tik Nog een om meer gebeurtenisse te sorteer.' };
    const m = `<h4>🎮 ${en ? 'Chance Sorter' : 'Kanssorteerder'}</h4><p class="how">${en ? 'Sort each event: will it surely happen, surely not happen, or maybe happen?' : 'Sorteer elke gebeurtenis: sal dit beslis gebeur, beslis nie gebeur nie, of dalk gebeur?'}</p><div class="g4-big" data-k="card" style="font-size:22px;padding:14px;border-radius:14px;background:rgba(255,255,255,.05);min-height:70px"></div><div class="g4-row"><button class="g4-btn" data-k="c" style="border-color:#22c55e">✔ ${CH[lang][0]}</button><button class="g4-btn" data-k="i" style="border-color:#f43f5e">✘ ${CH[lang][1]}</button><button class="g4-btn" data-k="u" style="border-color:#f59e0b">? ${CH[lang][2]}</button></div><div class="g4-row"><button class="g4-btn ghost" data-k="next">${W[lang].next}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('sa-flag', 'Will it rain tomorrow? Will the sun rise? Some things are sure to happen, some never happen, and some <strong>might</strong> happen.') +
      def('Chance', 'An event is <strong>certain</strong> if it will surely happen, <strong>impossible</strong> if it surely will not happen, and <strong>uncertain</strong> if it might or might not happen. The possible results of a trial are its <strong>outcomes</strong>.') +
      ex('Certain, impossible or uncertain?', ['"The sun will rise tomorrow": <strong>certain</strong>.', '"I will throw a 7 with one dice": <strong>impossible</strong> (a dice has 1 to 6).', '"It will rain on Monday": <strong>uncertain</strong>.']) +
      ex('Count the outcomes', ['Toss a coin: 2 outcomes (heads or tails).', 'Roll a dice: 6 outcomes (1, 2, 3, 4, 5 or 6).', 'Spin this spinner: 4 outcomes (red, blue, green or yellow).' + spinner(SPIN4)]) +
      ex('Two things at once', ['Toss a coin and spin a spinner that is red, blue and green. List every pair.', 'Heads and red, heads and blue, heads and green: 3 outcomes.', 'Tails and red, tails and blue, tails and green: 3 more outcomes.', '3 + 3 = <strong>6</strong> outcomes altogether.']) +
      sim('g4-s1404', S.s1404, L, m) + tip('Ask yourself: could it ever happen? If not, it is impossible. Must it always happen? Then it is certain. Otherwise it is uncertain.')
      : hero('sa-flag', 'Sal dit môre reën? Sal die son opkom? Party dinge sal beslis gebeur, party gebeur nooit, en party <strong>kan</strong> gebeur.') +
      def('Kans', "'n Gebeurtenis is <strong>seker</strong> as dit beslis sal gebeur, <strong>onmoontlik</strong> as dit beslis nie sal gebeur nie, en <strong>onseker</strong> as dit kan gebeur of nie. Die moontlike resultate van 'n proef is sy <strong>uitkomste</strong>.") +
      ex('Seker, onmoontlik of onseker?', ['"Die son sal môre opkom": <strong>seker</strong>.', '"Ek sal \'n 7 gooi met een dobbelsteen": <strong>onmoontlik</strong> (\'n dobbelsteen het 1 tot 6).', '"Dit sal Maandag reën": <strong>onseker</strong>.']) +
      ex('Tel die uitkomste', ["Skiet 'n muntstuk op: 2 uitkomste (kop of munt).", "Gooi 'n dobbelsteen: 6 uitkomste (1, 2, 3, 4, 5 of 6).", 'Draai hierdie tol: 4 uitkomste (rooi, blou, groen of geel).' + spinner(SPIN4)]) +
      ex('Twee dinge gelyk', ['Skiet \'n muntstuk op en draai \'n tol wat rooi, blou en groen is. Lys elke paar.', 'Kop en rooi, kop en blou, kop en groen: 3 uitkomste.', 'Munt en rooi, munt en blou, munt en groen: nog 3 uitkomste.', '3 + 3 = <strong>6</strong> uitkomste altesaam.']) +
      sim('g4-s1404', S.s1404, L, m) + tip('Vra jouself: kan dit ooit gebeur? Indien nie, is dit onmoontlik. Moet dit altyd gebeur? Dan is dit seker. Anders is dit onseker.');
  },
  qs: [
    { en: '"The day after Tuesday will be Wednesday." This event is …', af: '"Die dag ná Dinsdag sal Woensdag wees." Hierdie gebeurtenis is …', o: [CH.en, CH.af], a: 0, lv: 'K', h: ['Do the days of the week always come in the same order?', 'Kom die dae van die week altyd in dieselfde volgorde?'], s: [['Wednesday always comes after Tuesday: certain.'], ['Woensdag kom altyd ná Dinsdag: seker.']] },
    { en: '"You will spin a 9 on a spinner with the numbers 1 to 4." This event is …', af: '"Jy sal \'n 9 kry op \'n tol met die getalle 1 tot 4." Hierdie gebeurtenis is …', o: [CH.en, CH.af], a: 1, lv: 'R', h: ['Which numbers are on the spinner?', 'Watter getalle is op die tol?'], s: [['The spinner has only 1, 2, 3 and 4: impossible.'], ['Die tol het net 1, 2, 3 en 4: onmoontlik.']] },
    { en: '"The first person you see tomorrow will wear something blue." This event is …', af: '"Die eerste persoon wat jy môre sien, sal iets blou dra." Hierdie gebeurtenis is …', o: [CH.en, CH.af], a: 2, lv: 'R', h: ['Can we know for sure?', 'Kan ons dit seker weet?'], s: [['It might happen or not: uncertain.'], ['Dit kan gebeur of nie: onseker.']] },
    { en: 'How many possible outcomes are there when you toss a coin?', af: "Hoeveel moontlike uitkomste is daar as jy 'n muntstuk opskiet?", a: '2', lv: 'K', h: ['What can the coin land on?', 'Waarop kan die muntstuk land?'], s: [['Heads or tails: 2'], ['Kop of munt: 2']] },
    { en: 'How many possible outcomes are there when you roll one ordinary dice?', af: 'Hoeveel moontlike uitkomste is daar as jy een gewone dobbelsteen gooi?', a: '6', lv: 'R', h: ['List the numbers on a dice.', "Lys die getalle op 'n dobbelsteen."], s: same('1, 2, 3, 4, 5, 6: 6') },
    { en: 'How many possible outcomes are there when you spin this spinner?' + spinner(SPIN5), af: 'Hoeveel moontlike uitkomste is daar as jy hierdie tol draai?' + spinner(SPIN5), a: '5', lv: 'R', h: ['Count the different colours.', 'Tel die verskillende kleure.'], s: [['Red, blue, green, yellow, purple: 5'], ['Rooi, blou, groen, geel, pers: 5']] },
    { en: 'This bag has only red marbles. You take one marble without looking. Taking a red marble is …' + bag(R5), af: "Hierdie sak het net rooi albasters. Jy haal een albaster uit sonder om te kyk. 'n Rooi albaster uithaal is …" + bag(R5), o: [CH.en, CH.af], a: 0, lv: 'C', h: ['What colour can the marble be?', 'Watter kleur kan die albaster wees?'], s: [['Every marble is red: certain.'], ['Elke albaster is rooi: seker.']] },
    { en: 'Lindi tosses a coin and rolls a dice at the same time. How many different outcomes are there? (One outcome is "heads and 3".)', af: 'Lindi skiet \'n muntstuk op en gooi terselfdertyd \'n dobbelsteen. Hoeveel verskillende uitkomste is daar? (Een uitkoms is "kop en 3".)', a: '12', lv: 'P', h: ['List all the outcomes with heads, then all with tails.', 'Lys al die uitkomste met kop, dan al die uitkomste met munt.'], s: [['Heads with 1, 2, 3, 4, 5, 6: 6 outcomes', 'Tails with 1, 2, 3, 4, 5, 6: 6 outcomes', '6 + 6 = 12'], ['Kop met 1, 2, 3, 4, 5, 6: 6 uitkomste', 'Munt met 1, 2, 3, 4, 5, 6: 6 uitkomste', '6 + 6 = 12']] }
  ],
  wb: {
    en: [{ t: 'Write certain, impossible or uncertain for each event.', p: ['Next year will have a month called March.', 'A dog will fly to school.', 'You will find an apple in your lunch box.'], m: [1, 1, 1] },
      { t: 'How many possible outcomes are there?', p: ['Spinning a spinner with 3 equal parts: red, blue and green', 'Rolling one dice', 'Tossing two coins (list them all)'], m: [1, 1, 2] }],
    af: [{ t: 'Skryf seker, onmoontlik of onseker vir elke gebeurtenis.', p: ["Volgende jaar sal 'n maand met die naam Maart hê.", "'n Hond sal skool toe vlieg.", "Jy sal 'n appel in jou kosblik kry."], m: [1, 1, 1] },
      { t: 'Hoeveel moontlike uitkomste is daar?', p: ["Draai 'n tol met 3 gelyke dele: rooi, blou en groen", 'Gooi een dobbelsteen', 'Skiet twee muntstukke op (lys hulle almal)'], m: [1, 1, 2] }],
    ans: [['—', 'certain', 'seker'], ['—', 'impossible', 'onmoontlik'], ['—', 'uncertain', 'onseker'],
      ['3', '', ''], ['6', '', ''], ['4', 'heads-heads, heads-tails, tails-heads, tails-tails', 'kop-kop, kop-munt, munt-kop, munt-munt']]
  }
});

writeChapter(14, { en: 'Data Handling and Probability', af: 'Datahantering en Waarskynlikheid' }, T, process.argv[2] || OUT_DEFAULT);
