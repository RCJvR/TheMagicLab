// Grade 5 Math Magician, Chapter 8: Common Fractions (one bilingual source).
// Run: node scripts/math-gr5/gen_ch8.js   (writes math-magician/gr5/ch8.js, ch8.af.js, ch8.help.js)
// CAPS 2011 Gr 5, 1.2 Common fractions (T1 revision, T2–T4): fractions to twelfths (ninths to twelfths are new) in area,
// length and set models; counting forwards and backwards in fractions; comparing and ordering; equivalent fractions with
// denominators that are multiples of each other (with a wall or diagram, not by rule); fractions as division (sharing);
// fractions of whole numbers that give whole numbers. Fractions are said "three quarters", never "3 over 4".
// Adding and subtracting fractions and mixed numbers are in Chapter 9.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch8.js');
const { F, bar, pie, dots, nline } = S;
const T = [];
const same = s => [[s], [s]];
const wall = dens => { let g = ''; dens.forEach((d, r) => { const w = 300 / d, y = 4 + r * 34; for (let i = 0; i < d; i++) g += `<rect x="${44 + i * w}" y="${y}" width="${w}" height="30" fill="${['#22c55e33', '#38bdf833', '#f59e0b33', '#a855f733', '#ef444433'][r % 5]}" stroke="currentColor" stroke-width="1.5"/>`; g += `<text x="36" y="${y + 21}" text-anchor="end" font-size="15" font-weight="800" fill="currentColor">1/${d}</text>`; }); return `<svg viewBox="0 0 352 ${dens.length * 34 + 6}" style="display:block;width:100%;max-width:360px;margin:10px 0" role="img" aria-hidden="true">${g}</svg>`; };

/* ───────────── 801 Fractions and their names ───────────── */
T.push({
  id: 801, name: { en: 'Naming fractions', af: 'Breuke benoem' }, full: { en: 'Fractions of a whole and of a set, up to twelfths', af: "Breuke van 'n heel en van 'n versameling, tot twaalfdes" },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { goal: f => 'Tap every picture that shows ' + f, ask: 'Choose all the right pictures, then tap Check.', pic: n => 'picture ' + n, good: f => 'Correct! Each of those shows ' + f + ': the whole is in equal parts, and the right number is coloured.', missed: 'Some pictures you did not choose also show it. Count the equal parts and the coloured parts.',
      why: { uneq: 'One picture you chose has parts that are not equal, so they are not fractions of the same size.', parts: 'One picture you chose has the wrong number of equal parts. The denominator tells how many.', swap: 'One picture you chose shows the uncoloured part. Count the coloured parts for the numerator.' } }
      : { goal: f => 'Tik op elke prent wat ' + f + ' wys', ask: 'Kies al die regte prente en tik dan op Toets.', pic: n => 'prent ' + n, good: f => 'Reg! Elkeen van daardie prente wys ' + f + ': die heel is in gelyke dele, en die regte getal is ingekleur.', missed: 'Party prente wat jy nie gekies het nie, wys dit ook. Tel die gelyke dele en die ingekleurde dele.',
      why: { uneq: 'Een prent wat jy gekies het, het dele wat nie gelyk is nie, so hulle is nie breuke van dieselfde grootte nie.', parts: 'Een prent wat jy gekies het, het die verkeerde getal gelyke dele. Die noemer sê hoeveel.', swap: 'Een prent wat jy gekies het, wys die deel wat nie ingekleur is nie. Tel die ingekleurde dele vir die teller.' } };
    const m = `<h4>🎮 ${en ? 'Spot the Fraction' : 'Vind die Breuk'}</h4><p class="how">${en ? 'Fractions can be parts of a circle, a bar or a set of counters.' : "Breuke kan dele van 'n sirkel, 'n strook of 'n versameling tellers wees."}</p><div class="g4-big" data-k="goal" style="font-size:24px"></div><div class="g4-row" data-k="cards" style="flex-wrap:wrap;justify-content:center"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('bread-loaf', `A <strong>fraction</strong> is a number that names equal parts of a whole or of a set. In ${F(3, 4)} the <strong>denominator</strong> (4) says how many equal parts the whole has; the <strong>numerator</strong> (3) says how many parts we count. We say "three quarters".`) +
      def('Fraction names to twelfths', 'halves, thirds, quarters, fifths, sixths, sevenths, eighths, and new this year: <strong>ninths, tenths, elevenths and twelfths</strong>. The more parts a whole is cut into, the smaller each part.') +
      ex('Three ways to see the same fraction', [pie(8, 3, 110) + `3 of 8 equal slices: ${F(3, 8)} ("three eighths").`, bar(10, 7, 220) + `7 of 10 equal parts: ${F(7, 10)}. The part that is not coloured is ${F(3, 10)}.`, dots(12, 5, 6) + `5 of 12 counters are orange: ${F(5, 12)} of the set.`]) +
      sim('g5-s801', S.s801, L, m) + tip('The parts must be equal. A cake cut into 4 pieces of different sizes is not in quarters.')
      : hero('bread-loaf', `'n <strong>Breuk</strong> is 'n getal wat gelyke dele van 'n heel of van 'n versameling benoem. In ${F(3, 4)} sê die <strong>noemer</strong> (4) hoeveel gelyke dele die heel het; die <strong>teller</strong> (3) sê hoeveel dele ons tel. Ons sê "drie kwarte".`) +
      def('Breukname tot twaalfdes', 'helftes, derdes, kwarte, vyfdes, sesdes, sewendes, agstes, en nuut vanjaar: <strong>negendes, tiendes, elfdes en twaalfdes</strong>. Hoe meer dele \'n heel in gesny word, hoe kleiner is elke deel.') +
      ex('Drie maniere om dieselfde breuk te sien', [pie(8, 3, 110) + `3 van 8 gelyke skywe: ${F(3, 8)} ("drie agstes").`, bar(10, 7, 220) + `7 van 10 gelyke dele: ${F(7, 10)}. Die deel wat nie ingekleur is nie, is ${F(3, 10)}.`, dots(12, 5, 6) + `5 van 12 tellers is oranje: ${F(5, 12)} van die versameling.`]) +
      sim('g5-s801', S.s801, L, m) + tip("Die dele moet gelyk wees. 'n Koek wat in 4 stukke van verskillende groottes gesny is, is nie in kwarte nie.");
  },
  qs: [
    { en: 'What fraction of the circle is shaded? (Type it like 2/3.)' + pie(6, 5), af: 'Watter breuk van die sirkel is ingekleur? (Tik dit soos 2/3.)' + pie(6, 5), a: '5/6', lv: 'R', h: ['How many equal slices? How many are shaded?', 'Hoeveel gelyke skywe? Hoeveel is ingekleur?'], s: [['6 equal slices, 5 shaded: 5/6'], ['6 gelyke skywe, 5 ingekleur: 5/6']] },
    { en: `How do we say ${F(5, 9)}?`, af: `Hoe sê ons ${F(5, 9)}?`, o: [['five ninths', 'five over nine', 'nine fifths', 'fifty-nine'], ['vyf negendes', 'vyf oor nege', 'nege vyfdes', 'nege-en-vyftig']], a: 0, lv: 'K', h: ['The denominator gives the name of the parts.', 'Die noemer gee die naam van die dele.'], s: [['5 parts, each a ninth: five ninths.'], ['5 dele, elk \'n negende: vyf negendes.']] },
    { en: 'What fraction of the counters is orange? (Type it like 2/3.)' + dots(12, 4, 6), af: 'Watter breuk van die tellers is oranje? (Tik dit soos 2/3.)' + dots(12, 4, 6), a: '4/12', lv: 'R', h: ['Count all the counters, then the orange ones.', 'Tel al die tellers, dan die oranje een.'], s: [['4 of the 12 counters: 4/12 (which is the same as 1/3).'], ['4 van die 12 tellers: 4/12 (wat dieselfde as 1/3 is).']] },
    { en: 'A bar is cut into 11 equal parts and 8 parts are coloured. What fraction is NOT coloured?', af: "'n Strook is in 11 gelyke dele gesny en 8 dele is ingekleur. Watter breuk is NIE ingekleur nie?", a: '3/11', lv: 'C', h: ['How many parts are left?', 'Hoeveel dele bly oor?'], s: same('11 − 8 = 3 → 3/11') },
    { en: 'Thandi cuts a cake into 4 pieces of different sizes. Is each piece a quarter of the cake?', af: "Thandi sny 'n koek in 4 stukke van verskillende groottes. Is elke stuk 'n kwart van die koek?", o: [['No: the pieces are not equal.', 'Yes: there are 4 pieces.', 'Yes: 4 is the denominator.', 'No: she needs 8 pieces.'], ['Nee: die stukke is nie gelyk nie.', 'Ja: daar is 4 stukke.', 'Ja: 4 is die noemer.', 'Nee: sy het 8 stukke nodig.']], a: 0, lv: 'C', h: ['Quarters are 4 equal parts.', 'Kwarte is 4 gelyke dele.'], s: [['Fractions name equal parts. Unequal pieces are not quarters.'], ['Breuke benoem gelyke dele. Ongelyke stukke is nie kwarte nie.']] },
    { en: `In ${F(7, 11)}, what does the 11 tell us?`, af: `Wat sê die 11 in ${F(7, 11)} vir ons?`, o: [['The whole is cut into 11 equal parts.', '11 parts are coloured.', 'There are 11 wholes.', 'It is the numerator.'], ['Die heel is in 11 gelyke dele gesny.', '11 dele is ingekleur.', 'Daar is 11 hele.', 'Dit is die teller.']], a: 0, lv: 'K', h: ['The bottom number is the denominator.', 'Die onderste getal is die noemer.'], s: [['The denominator 11 says there are 11 equal parts (elevenths).'], ['Die noemer 11 sê daar is 11 gelyke dele (elfdes).']] },
    { en: `${F(11, 12)} of a pizza has been eaten. What fraction is left?`, af: `${F(11, 12)} van 'n pizza is opgeëet. Watter breuk bly oor?`, a: '1/12', lv: 'R', h: ['The whole pizza is 12 twelfths.', 'Die hele pizza is 12 twaalfdes.'], s: same('12/12 − 11/12 = 1/12') },
    { en: 'A class has 12 learners. 5 of them are girls. What fraction of the class are boys?', af: "'n Klas het 12 leerders. 5 van hulle is meisies. Watter breuk van die klas is seuns?", a: '7/12', lv: 'P', h: ['First find how many boys there are.', 'Kry eers hoeveel seuns daar is.'], s: same('12 − 5 = 7 → 7/12') }
  ],
  wb: {
    en: [{ t: 'A pie is cut into 9 equal slices. 4 slices are eaten.', p: ['What fraction is eaten?', 'What fraction is left?'], m: [1, 1] },
      { t: 'Write as a fraction.', p: ['seven tenths', 'five twelfths', 'two ninths'], m: [1, 1, 1] },
      { t: 'Draw and colour.', p: ['a bar showing 3/8', 'a set of 12 counters with 5/12 coloured'], m: [2, 2] },
      { t: 'In a group of 11 learners, 4 wear glasses. What fraction of the group do not wear glasses?', p: [''], m: [2] }],
    af: [{ t: "'n Pastei is in 9 gelyke skywe gesny. 4 skywe is opgeëet.", p: ['Watter breuk is opgeëet?', 'Watter breuk bly oor?'], m: [1, 1] },
      { t: "Skryf as 'n breuk.", p: ['sewe tiendes', 'vyf twaalfdes', 'twee negendes'], m: [1, 1, 1] },
      { t: 'Teken en kleur in.', p: ["'n strook wat 3/8 wys", "'n versameling van 12 tellers met 5/12 ingekleur"], m: [2, 2] },
      { t: "In 'n groep van 11 leerders dra 4 'n bril. Watter breuk van die groep dra nie 'n bril nie?", p: [''], m: [2] }],
    ans: [['4/9', '', ''], ['5/9', '9 − 4 = 5', '9 − 4 = 5'], ['7/10', '', ''], ['5/12', '', ''], ['2/9', '', ''],
      ['—', '8 equal parts, 3 coloured', '8 gelyke dele, 3 ingekleur'], ['—', '5 of the 12 counters coloured', '5 van die 12 tellers ingekleur'],
      ['7/11', '11 − 4 = 7', '11 − 4 = 7']]
  }
});

/* ───────────── 802 Counting in fractions ───────────── */
T.push({
  id: 802, name: { en: 'Counting in fractions', af: 'In breuke tel' }, full: { en: 'Counting forwards and backwards in fractions; mixed numbers', af: 'Vorentoe en agtertoe in breuke tel; gemengde getalle' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { task: (s, n, f, dir) => 'Start at ' + s + '. Count ' + (dir > 0 ? 'on' : 'back') + ' ' + n + ' steps of ' + f + '. Tap where you land.', ask: 'The green dot is the start. Each small mark is one step.',
      good: (e, c) => 'Correct! You land on ' + e + '. The count: ' + c + '.', bad: t => 'You tapped ' + t + '. Count the steps again, one small mark at a time.' }
      : { task: (s, n, f, dir) => 'Begin by ' + s + '. Tel ' + (dir > 0 ? 'vorentoe' : 'agtertoe') + ' ' + n + ' treë van ' + f + '. Tik waar jy land.', ask: 'Die groen kolletjie is die begin. Elke klein merk is een tree.',
      good: (e, c) => 'Reg! Jy land op ' + e + '. Die telling: ' + c + '.', bad: t => 'Jy het op ' + t + ' getik. Tel die treë weer, een klein merk op \'n slag.' };
    const m = `<h4>🎮 ${en ? 'Fraction Hops' : 'Breuksprongetjies'}</h4><p class="how">${en ? 'The number line is marked in equal fraction steps between the whole numbers.' : 'Die getallelyn is in gelyke breukstappe tussen die heelgetalle gemerk.'}</p><div class="g4-big" data-k="task" style="font-size:20px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 124" role="img" aria-label="${en ? 'number line' : 'getallelyn'}"></svg></div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('frog', 'We can count in fractions, just like we count in ones: one quarter, two quarters, three quarters, one, one and a quarter … A number like 1 ¼ (a whole number and a fraction) is a <strong>mixed number</strong>.') +
      def('Mixed numbers', `When we count past a whole, we start a new whole: ${F(4, 4)} = 1, so ${F(5, 4)} = 1 and ${F(1, 4)} = ${F(1, 1, 4)}. In the same way ${F(7, 5)} = ${F(1, 2, 5)}.`) +
      ex('Counting on and back', [nline(3, 4, [[5, '?']]) + `Counting in quarters: 1; ${F(1, 1, 4)}; ${F(1, 2, 4)}; ${F(1, 3, 4)}; 2. The dot is on ${F(1, 1, 4)}.`, `Counting back in thirds from 2: 2; ${F(1, 2, 3)}; ${F(1, 1, 3)}; 1; ${F(2, 3)}.`]) +
      sim('g5-s802', S.s802, L, m) + tip(`${F(2, 4)} and ${F(1, 2)} are the same point on the number line, so 1 ${F(2, 4)} can also be said as 1 ½.`)
      : hero('frog', "Ons kan in breuke tel, net soos ons in ene tel: een kwart, twee kwarte, drie kwarte, een, een en 'n kwart … 'n Getal soos 1 ¼ ('n heelgetal en 'n breuk) is 'n <strong>gemengde getal</strong>.") +
      def('Gemengde getalle', `As ons verby 'n heel tel, begin ons 'n nuwe heel: ${F(4, 4)} = 1, so ${F(5, 4)} = 1 en ${F(1, 4)} = ${F(1, 1, 4)}. Net so is ${F(7, 5)} = ${F(1, 2, 5)}.`) +
      ex('Vorentoe en agtertoe tel', [nline(3, 4, [[5, '?']]) + `In kwarte tel: 1; ${F(1, 1, 4)}; ${F(1, 2, 4)}; ${F(1, 3, 4)}; 2. Die kolletjie is op ${F(1, 1, 4)}.`, `Agtertoe tel in derdes van 2 af: 2; ${F(1, 2, 3)}; ${F(1, 1, 3)}; 1; ${F(2, 3)}.`]) +
      sim('g5-s802', S.s802, L, m) + tip(`${F(2, 4)} en ${F(1, 2)} is dieselfde punt op die getallelyn, so 1 ${F(2, 4)} kan ook as 1 ½ gesê word.`);
  },
  qs: [
    { en: 'What number is at the dot?' + nline(3, 4, [[5, '']]), af: 'Watter getal is by die kolletjie?' + nline(3, 4, [[5, '']]), o: [[F(1, 1, 4), '5', F(1, 1, 2), F(1, 4)], [F(1, 1, 4), '5', F(1, 1, 2), F(1, 4)]], a: 0, lv: 'R', h: ['Each whole is cut into 4 steps.', 'Elke heel is in 4 treë verdeel.'], s: [['1 whole and 1 more quarter: 1 1/4'], ['1 heel en nog 1 kwart: 1 1/4']] },
    { en: `Count on in quarters: 1 ½; 1 ¾; 2; …`, af: `Tel vorentoe in kwarte: 1 ½; 1 ¾; 2; …`, o: [[F(2, 1, 4), F(2, 1, 2), '3', F(1, 1, 4)], [F(2, 1, 4), F(2, 1, 2), '3', F(1, 1, 4)]], a: 0, lv: 'R', h: ['Add one quarter to 2.', 'Tel een kwart by 2.'], s: same('2 + 1/4 = 2 1/4') },
    { en: `Count back in thirds: 4; ${F(3, 2, 3)}; ${F(3, 1, 3)}; … What comes next?`, af: `Tel agtertoe in derdes: 4; ${F(3, 2, 3)}; ${F(3, 1, 3)}; … Wat kom volgende?`, a: '3', lv: 'R', h: ['Take away one third from 3 1/3.', 'Trek een derde van 3 1/3 af.'], s: same('3 1/3 − 1/3 = 3') },
    { en: `Which mixed number is the same as ${F(8, 5)}?`, af: `Watter gemengde getal is dieselfde as ${F(8, 5)}?`, o: [[F(1, 3, 5), F(8, 1, 5), F(2, 3, 5), F(1, 5, 8)], [F(1, 3, 5), F(8, 1, 5), F(2, 3, 5), F(1, 5, 8)]], a: 0, lv: 'C', h: ['5 fifths make 1 whole.', '5 vyfdes maak 1 heel.'], s: same('8/5 = 5/5 + 3/5 = 1 3/5') },
    { en: 'How many fifths make one whole?', af: 'Hoeveel vyfdes maak een heel?', a: '5', lv: 'K', h: ['The denominator says how many parts make a whole.', 'Die noemer sê hoeveel dele \'n heel maak.'], s: same('5/5 = 1') },
    { en: `Count on in eighths from ${F(5, 8)}. What is the third number after ${F(5, 8)}?`, af: `Tel vorentoe in agstes van ${F(5, 8)} af. Wat is die derde getal ná ${F(5, 8)}?`, a: '1', alt: ['8/8'], lv: 'C', h: ['6/8, 7/8, then …', '6/8, 7/8, dan …'], s: same('6/8; 7/8; 8/8 = 1') },
    { en: 'How many halves are there in 3 ½?', af: 'Hoeveel helftes is daar in 3 ½?', a: '7', lv: 'C', h: ['Each whole has 2 halves.', 'Elke heel het 2 helftes.'], s: same('3 × 2 + 1 = 7') },
    { en: 'Sipho walks ¾ km every day. How far has he walked after 5 days? (Type a mixed number like 2 1/4.)', af: 'Sipho stap elke dag ¾ km. Hoe ver het hy ná 5 dae gestap? (Tik \'n gemengde getal soos 2 1/4.)', a: '3 3/4', lv: 'P', h: ['Count on in threes of quarters: 3/4, 6/4, …', 'Tel aan in drie kwarte: 3/4, 6/4, …'], s: same('3/4; 6/4; 9/4; 12/4; 15/4 = 3 3/4') }
  ],
  wb: {
    en: [{ t: 'Count on. Write the next five numbers.', p: ['in thirds from 1', 'in quarters from 2 ½'], m: [2, 2] },
      { t: 'Count back. Write the next five numbers.', p: ['in quarters from 3', 'in fifths from 2'], m: [2, 2] },
      { t: 'Write as a mixed number or a whole number.', p: ['9/4', '11/6', '10/5'], m: [1, 1, 1] },
      { t: 'Draw a number line from 0 to 2 marked in sixths. Mark 5/6 and 1 1/6 on it.', p: [''], m: [3] }],
    af: [{ t: 'Tel vorentoe. Skryf die volgende vyf getalle.', p: ['in derdes van 1 af', 'in kwarte van 2 ½ af'], m: [2, 2] },
      { t: 'Tel agtertoe. Skryf die volgende vyf getalle.', p: ['in kwarte van 3 af', 'in vyfdes van 2 af'], m: [2, 2] },
      { t: "Skryf as 'n gemengde getal of 'n heelgetal.", p: ['9/4', '11/6', '10/5'], m: [1, 1, 1] },
      { t: "Teken 'n getallelyn van 0 tot 2 wat in sesdes gemerk is. Merk 5/6 en 1 1/6 daarop.", p: [''], m: [3] }],
    ans: [['1 1/3; 1 2/3; 2; 2 1/3; 2 2/3', '', ''], ['2 3/4; 3; 3 1/4; 3 1/2; 3 3/4', '', ''],
      ['2 3/4; 2 1/2; 2 1/4; 2; 1 3/4', '', ''], ['1 4/5; 1 3/5; 1 2/5; 1 1/5; 1', '', ''],
      ['2 1/4', '8/4 = 2', '8/4 = 2'], ['1 5/6', '6/6 = 1', '6/6 = 1'], ['2', '5/5 + 5/5', '5/5 + 5/5'],
      ['—', '12 equal steps; 5/6 is one step before 1, 1 1/6 one step after 1', '12 gelyke treë; 5/6 is een tree voor 1, 1 1/6 een tree ná 1']]
  }
});

/* ───────────── 803 Equivalent fractions, comparing and ordering ───────────── */
T.push({
  id: 803, name: { en: 'Compare and order', af: 'Vergelyk en orden' }, full: { en: 'Equivalent fractions, comparing and ordering', af: 'Gelykwaardige breuke, vergelyk en orden' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'Is the first fraction smaller than (<), equal to (=) or bigger than (>) the second? Choose a sign.', good: { '<': 'Correct! On the wall, the orange part is shorter.', '=': 'Correct! Both parts are exactly the same length: equivalent fractions.', '>': 'Correct! On the wall, the orange part is longer.' }, bad: 'Not quite. Compare the lengths of the coloured parts on the wall.' }
      : { ask: 'Is die eerste breuk kleiner as (<), gelyk aan (=) of groter as (>) die tweede? Kies \'n teken.', good: { '<': 'Reg! Op die muur is die oranje deel korter.', '=': 'Reg! Albei dele is presies ewe lank: gelykwaardige breuke.', '>': 'Reg! Op die muur is die oranje deel langer.' }, bad: 'Nie heeltemal nie. Vergelyk die lengtes van die ingekleurde dele op die muur.' };
    const sb = (s, lab) => `<button class="g4-btn ghost" data-s="${s}" aria-label="${lab}" style="min-width:64px;font-size:26px">${s.replace('<', '&lt;').replace('>', '&gt;')}</button>`;
    const m = `<h4>🎮 ${en ? 'Wall Compare' : 'Muurvergelyking'}</h4><p class="how">${en ? 'Decide first, then the fraction wall shows you.' : 'Besluit eers, dan wys die breukmuur jou.'}</p><div class="g4-big" data-k="pair" style="display:flex;justify-content:center;align-items:center"></div><div class="g4-stage"><svg data-k="svg" viewBox="-18 0 410 146" role="img" aria-label="${en ? 'fraction wall' : 'breukmuur'}"></svg></div><div class="g4-row">${sb('<', en ? 'smaller than' : 'kleiner as')}${sb('=', en ? 'equal to' : 'gelyk aan')}${sb('>', en ? 'bigger than' : 'groter as')}</div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('chocolate', `Fractions that name the same amount are <strong>equivalent</strong>: ${F(1, 2)} = ${F(2, 4)} = ${F(4, 8)}. A fraction wall shows this, because the pieces line up exactly.`) +
      def('Comparing fractions', `With the <strong>same denominator</strong>, more parts is more: ${F(5, 8)} &gt; ${F(3, 8)}. With the <strong>same numerator</strong>, smaller parts make less: ${F(1, 12)} &lt; ${F(1, 9)}. When one denominator is a multiple of the other, change to the same parts: ${F(3, 4)} = ${F(6, 8)}, so ${F(3, 4)} &gt; ${F(5, 8)}.`) +
      ex('Using a fraction wall', [wall([2, 4, 8]) + `One half lines up with two quarters and with four eighths.`, wall([3, 6, 12]) + `${F(2, 3)} = ${F(4, 6)} = ${F(8, 12)}. So to order ${F(7, 12)}, ${F(2, 3)} and ${F(5, 6)}: they are ${F(7, 12)}, ${F(8, 12)} and ${F(10, 12)}.`]) +
      ex('Cut every part into equal pieces', [bar(3, 2) + `Here is ${F(2, 3)} of a bar.`, bar(9, 6) + `Cut every third into 3 equal pieces. Now there are 3 × 3 = 9 pieces, and 2 × 3 = 6 of them are coloured. The coloured part did not change, so ${F(2, 3)} = ${F(6, 9)}.`]) +
      sim('g5-s803', S.s803, L, m) + tip('Do not compare only the bottom numbers: 1/12 is smaller than 1/9, even though 12 is bigger than 9.')
      : hero('chocolate', `Breuke wat dieselfde hoeveelheid benoem, is <strong>gelykwaardig</strong>: ${F(1, 2)} = ${F(2, 4)} = ${F(4, 8)}. 'n Breukmuur wys dit, want die stukke pas presies teen mekaar.`) +
      def('Breuke vergelyk', `Met <strong>dieselfde noemer</strong> is meer dele meer: ${F(5, 8)} &gt; ${F(3, 8)}. Met <strong>dieselfde teller</strong> maak kleiner dele minder: ${F(1, 12)} &lt; ${F(1, 9)}. As een noemer 'n veelvoud van die ander is, verander na dieselfde dele: ${F(3, 4)} = ${F(6, 8)}, so ${F(3, 4)} &gt; ${F(5, 8)}.`) +
      ex("'n Breukmuur gebruik", [wall([2, 4, 8]) + 'Een helfte pas presies by twee kwarte en by vier agstes.', wall([3, 6, 12]) + `${F(2, 3)} = ${F(4, 6)} = ${F(8, 12)}. Om ${F(7, 12)}, ${F(2, 3)} en ${F(5, 6)} te orden: hulle is ${F(7, 12)}, ${F(8, 12)} en ${F(10, 12)}.`]) +
      ex('Sny elke deel in gelyke stukke', [bar(3, 2) + `Hier is ${F(2, 3)} van 'n strook.`, bar(9, 6) + `Sny elke derde in 3 gelyke stukke. Nou is daar 3 × 3 = 9 stukke, en 2 × 3 = 6 van hulle is ingekleur. Die ingekleurde deel het nie verander nie, so ${F(2, 3)} = ${F(6, 9)}.`]) +
      sim('g5-s803', S.s803, L, m) + tip('Moenie net die onderste getalle vergelyk nie: 1/12 is kleiner as 1/9, al is 12 groter as 9.');
  },
  qs: [
    { en: `Which fraction is the same as ${F(1, 2)}?`, af: `Watter breuk is dieselfde as ${F(1, 2)}?`, o: [[F(3, 6), F(2, 3), F(1, 4), F(5, 8)], [F(3, 6), F(2, 3), F(1, 4), F(5, 8)]], a: 0, lv: 'K', h: ['Half of the parts must be coloured.', 'Die helfte van die dele moet ingekleur wees.'], s: same('3/6: 3 is half of 6') },
    { en: `${F(4, 5)} = ${F('?', 10)}`, af: `${F(4, 5)} = ${F('?', 10)}`, a: '8', lv: 'R', h: ['Each fifth is cut into 2 tenths.', 'Elke vyfde word in 2 tiendes gesny.'], s: same('4 × 2 = 8 → 8/10') },
    { en: `Which is bigger: ${F(4, 5)} or ${F(7, 10)}?`, af: `Watter een is groter: ${F(4, 5)} of ${F(7, 10)}?`, o: [[F(4, 5), F(7, 10), 'They are equal.', 'You cannot tell.'], [F(4, 5), F(7, 10), 'Hulle is ewe groot.', 'Jy kan nie sê nie.']], a: 0, lv: 'R', h: ['Change the fifths to tenths.', 'Verander die vyfdes na tiendes.'], s: same('4/5 = 8/10 > 7/10') },
    { en: 'Which is the smallest?', af: 'Watter een is die kleinste?', o: [[F(1, 3), F(1, 6), F(1, 12), F(1, 9)], [F(1, 3), F(1, 6), F(1, 12), F(1, 9)]], a: 2, lv: 'R', h: ['More parts in a whole means smaller parts.', "Meer dele in 'n heel beteken kleiner dele."], s: [['Twelfths are the smallest parts: 1/12.'], ['Twaalfdes is die kleinste dele: 1/12.']] },
    { en: 'Order from smallest to biggest: 1/2; 3/4; 5/12', af: 'Orden van kleinste tot grootste: 1/2; 3/4; 5/12', o: [['5/12; 1/2; 3/4', '3/4; 1/2; 5/12', '1/2; 5/12; 3/4', '5/12; 3/4; 1/2'], ['5/12; 1/2; 3/4', '3/4; 1/2; 5/12', '1/2; 5/12; 3/4', '5/12; 3/4; 1/2']], a: 0, lv: 'C', h: ['Change them all to twelfths.', 'Verander hulle almal na twaalfdes.'], s: same('1/2 = 6/12; 3/4 = 9/12 → 5/12; 6/12; 9/12') },
    { en: `${F(3, 5)} = ${F('?', 10)}`, af: `${F(3, 5)} = ${F('?', 10)}`, a: '6', lv: 'R', h: ['Each fifth is 2 tenths.', 'Elke vyfde is 2 tiendes.'], s: same('3 × 2 = 6 → 6/10') },
    { en: `How does ${F(4, 10)} compare with ${F(2, 5)}?`, af: `Hoe vergelyk ${F(4, 10)} met ${F(2, 5)}?`, o: [['They are equal.', 'It is bigger.', 'It is smaller.', 'You cannot compare them.'], ['Hulle is ewe groot.', 'Dit is groter.', 'Dit is kleiner.', 'Jy kan hulle nie vergelyk nie.']], a: 0, lv: 'C', h: ['Change the fifths to tenths.', 'Verander die vyfdes na tiendes.'], s: same('2/5 = 4/10') },
    { en: 'Lerato ate 3/8 of a pizza. Kabelo ate 1/4 of a pizza of the same size. Who ate more?', af: "Lerato het 3/8 van 'n pizza geëet. Kabelo het 1/4 van 'n ewe groot pizza geëet. Wie het meer geëet?", o: [['Lerato', 'Kabelo', 'They ate the same.', 'You cannot tell.'], ['Lerato', 'Kabelo', 'Hulle het ewe veel geëet.', 'Jy kan nie sê nie.']], a: 0, lv: 'P', h: ['Write 1/4 in eighths.', 'Skryf 1/4 in agstes.'], s: same('1/4 = 2/8 < 3/8') }
  ],
  wb: {
    en: [{ t: 'Fill in the missing numerator. Use a fraction wall.', p: ['1/2 = ?/8', '3/4 = ?/12', '2/5 = ?/10', '1/3 = ?/9'], m: [1, 1, 1, 1] },
      { t: 'Write <, > or =.', p: ['2/3 ? 5/6', '3/4 ? 6/8', '7/10 ? 1/2'], m: [1, 1, 1] },
      { t: 'Write from the biggest to the smallest: 1/2; 3/8; 3/4; 5/8', p: [''], m: [2] }],
    af: [{ t: "Vul die ontbrekende teller in. Gebruik 'n breukmuur.", p: ['1/2 = ?/8', '3/4 = ?/12', '2/5 = ?/10', '1/3 = ?/9'], m: [1, 1, 1, 1] },
      { t: 'Skryf <, > of =.', p: ['2/3 ? 5/6', '3/4 ? 6/8', '7/10 ? 1/2'], m: [1, 1, 1] },
      { t: 'Skryf van die grootste tot die kleinste: 1/2; 3/8; 3/4; 5/8', p: [''], m: [2] }],
    ans: [['4', '', ''], ['9', '', ''], ['4', '', ''], ['3', '', ''],
      ['&lt;', '2/3 = 4/6', '2/3 = 4/6'], ['=', '3/4 = 6/8', '3/4 = 6/8'], ['&gt;', '1/2 = 5/10', '1/2 = 5/10'],
      ['3/4; 5/8; 1/2; 3/8', '6/8; 5/8; 4/8; 3/8', '6/8; 5/8; 4/8; 3/8']]
  }
});

/* ───────────── 804 Fractions of amounts and sharing ───────────── */
T.push({
  id: 804, name: { en: 'Fractions of amounts', af: 'Breuke van hoeveelhede' }, full: { en: 'Fractions of whole numbers, and fractions as sharing', af: 'Breuke van heelgetalle, en breuke as deel' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { share: (n, k) => k + ' friends share ' + n + ' pizza' + (n > 1 ? 's' : '') + ' equally. How much pizza does each friend get?', of: (a, b, N) => 'What is ' + a + '/' + b + ' of ' + N + '?',
      askShare: 'Type the fraction of a pizza each friend gets, like 2/5.', askOf: b => 'The counters are in ' + b + ' equal rows. Tap rows to colour them, then type your answer.', form: 'Type a fraction with a slash, like 2/5.',
      goodShare: (n, k) => 'Correct! ' + n + ' ÷ ' + k + ' = ' + n + '/' + k + '. Cut each pizza into ' + k + ' slices; each friend gets one slice of every pizza.', badShare: k => 'Not yet. Cut every pizza into ' + k + ' equal slices. How many slices does one friend get, and what is each slice called?',
      goodOf: (a, b, N, m) => 'Correct! 1/' + b + ' of ' + N + ' is ' + N + ' ÷ ' + b + ' = ' + m + (a > 1 ? ', so ' + a + '/' + b + ' is ' + a + ' × ' + m + ' = ' + a * m : '') + '.', badOf: (b, m) => 'Not yet. One row is 1/' + b + ' and has ' + m + ' counters. How many rows do you need?' }
      : { share: (n, k) => k + ' vriende deel ' + n + ' pizza' + (n > 1 ? "'s" : '') + ' gelykop. Hoeveel pizza kry elke vriend?', of: (a, b, N) => 'Wat is ' + a + '/' + b + ' van ' + N + '?',
      askShare: "Tik die breuk van 'n pizza wat elke vriend kry, soos 2/5.", askOf: b => 'Die tellers is in ' + b + ' gelyke rye. Tik op rye om hulle in te kleur, en tik dan jou antwoord.', form: "Tik 'n breuk met 'n skuinsstreep, soos 2/5.",
      goodShare: (n, k) => 'Reg! ' + n + ' ÷ ' + k + ' = ' + n + '/' + k + '. Sny elke pizza in ' + k + ' skywe; elke vriend kry een sny van elke pizza.', badShare: k => 'Nog nie. Sny elke pizza in ' + k + ' gelyke skywe. Hoeveel skywe kry een vriend, en wat word elke sny genoem?',
      goodOf: (a, b, N, m) => 'Reg! 1/' + b + ' van ' + N + ' is ' + N + ' ÷ ' + b + ' = ' + m + (a > 1 ? ', so ' + a + '/' + b + ' is ' + a + ' × ' + m + ' = ' + a * m : '') + '.', badOf: (b, m) => 'Nog nie. Een ry is 1/' + b + ' en het ' + m + ' tellers. Hoeveel rye het jy nodig?' };
    const m = `<h4>🎮 ${en ? 'Share and Find' : 'Deel en Vind'}</h4><p class="how">${en ? 'Sometimes you share pizzas, sometimes you find a fraction of a set.' : "Soms deel jy pizza's, soms vind jy 'n breuk van 'n versameling."}</p><div class="g4-big" data-k="task" style="font-size:21px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 140" role="img" aria-label="${en ? 'pizzas or counters' : "pizza's of tellers"}"></svg></div><div class="g4-row"><input class="g4-input" data-k="ans" aria-label="${en ? 'answer' : 'antwoord'}" style="width:110px"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('pap-bowl', `Sharing makes fractions. If 3 friends share 1 cake, each gets ${F(1, 3)}. If 4 friends share 3 pizzas, each gets ${F(3, 4)} of a pizza: 3 ÷ 4 = ${F(3, 4)}.`) +
      def('A fraction of a number', `To find ${F(1, 4)} of 24, share 24 into 4 equal groups: 24 ÷ 4 = 6. Then ${F(3, 4)} of 24 is 3 groups: 3 × 6 = 18.`) +
      ex('Two problems', [dots(18, 12, 6) + `${F(2, 3)} of 18: 3 rows of 6, so ${F(1, 3)} is 6 and ${F(2, 3)} is 12.`, `Thembi has R40 and spends ${F(3, 8)} of it. ${F(1, 8)} of R40 = R5, so she spends 3 × R5 = <strong>R15</strong>.`]) +
      sim('g5-s804', S.s804, L, m) + tip('Draw the amount as dots in equal groups if you get stuck. The denominator tells how many groups.')
      : hero('pap-bowl', `Deel maak breuke. As 3 vriende 1 koek deel, kry elkeen ${F(1, 3)}. As 4 vriende 3 pizza's deel, kry elkeen ${F(3, 4)} van 'n pizza: 3 ÷ 4 = ${F(3, 4)}.`) +
      def("'n Breuk van 'n getal", `Om ${F(1, 4)} van 24 te vind, deel 24 in 4 gelyke groepe: 24 ÷ 4 = 6. Dan is ${F(3, 4)} van 24 drie groepe: 3 × 6 = 18.`) +
      ex('Twee probleme', [dots(18, 12, 6) + `${F(2, 3)} van 18: 3 rye van 6, so ${F(1, 3)} is 6 en ${F(2, 3)} is 12.`, `Thembi het R40 en spandeer ${F(3, 8)} daarvan. ${F(1, 8)} van R40 = R5, so sy spandeer 3 × R5 = <strong>R15</strong>.`]) +
      sim('g5-s804', S.s804, L, m) + tip('Teken die hoeveelheid as kolletjies in gelyke groepe as jy vashaak. Die noemer sê hoeveel groepe.');
  },
  qs: [
    { en: 'What is 1/5 of 35?', af: 'Wat is 1/5 van 35?', a: '7', lv: 'R', h: ['Share 35 into 5 equal groups.', 'Deel 35 in 5 gelyke groepe.'], s: same('35 ÷ 5 = 7') },
    { en: 'What is 3/5 of 20?', af: 'Wat is 3/5 van 20?', a: '12', lv: 'R', h: ['First find 1/5 of 20.', 'Kry eers 1/5 van 20.'], s: same('20 ÷ 5 = 4; 3 × 4 = 12') },
    { en: '6 friends share 5 pizzas equally. How much does each friend get? (Type a fraction like 2/5.)', af: "6 vriende deel 5 pizza's gelykop. Hoeveel kry elke vriend? (Tik 'n breuk soos 2/5.)", a: '5/6', lv: 'C', h: ['Cut each pizza into 6 slices.', 'Sny elke pizza in 6 skywe.'], s: same('5 ÷ 6 = 5/6') },
    { en: 'Which fraction is the same as 1 ÷ 6?', af: 'Watter breuk is dieselfde as 1 ÷ 6?', o: [[F(1, 6), F(6, 1), F(5, 6), F(1, 5)], [F(1, 6), F(6, 1), F(5, 6), F(1, 5)]], a: 0, lv: 'K', h: ['1 whole shared among 6.', '1 heel gedeel tussen 6.'], s: same('1 ÷ 6 = 1/6') },
    { en: 'What is 3/4 of 20?' + dots(20, 0, 5), af: 'Wat is 3/4 van 20?' + dots(20, 0, 5), a: '15', lv: 'R', h: ['There are 4 rows of 5.', 'Daar is 4 rye van 5.'], s: same('20 ÷ 4 = 5; 3 × 5 = 15') },
    { en: 'There are 30 learners in a class. 2/5 of them walk to school. How many learners walk to school?', af: "Daar is 30 leerders in 'n klas. 2/5 van hulle stap skool toe. Hoeveel leerders stap skool toe?", a: '12', lv: 'C', h: ['Find 1/5 of 30 first.', 'Kry eers 1/5 van 30.'], s: same('30 ÷ 5 = 6; 2 × 6 = 12') },
    { en: 'Thembi has R42. She spends 5/6 of it. How many rand does she spend?', af: 'Thembi het R42. Sy spandeer 5/6 daarvan. Hoeveel rand spandeer sy?', a: '35', lv: 'C', h: ['1/6 of R42 is R7.', '1/6 van R42 is R7.'], s: same('42 ÷ 6 = 7; 5 × 7 = 35') },
    { en: 'A farmer has 36 sheep. 1/4 of them are black and 1/3 of them are brown. The rest are white. How many sheep are white?', af: "'n Boer het 36 skape. 1/4 van hulle is swart en 1/3 van hulle is bruin. Die res is wit. Hoeveel skape is wit?", a: '15', lv: 'P', h: ['Find the black and the brown sheep first.', 'Kry eers die swart en die bruin skape.'], s: same('36 ÷ 4 = 9; 36 ÷ 3 = 12; 36 − 9 − 12 = 15') }
  ],
  wb: {
    en: [{ t: 'Calculate.', p: ['1/3 of 27', '2/7 of 21', '5/6 of 36', '3/4 of 40'], m: [1, 2, 2, 2] },
      { t: 'Write each share as a fraction.', p: ['5 children share 2 chocolate bars equally. How much does each child get?', '5 friends share 4 pizzas equally. How much does each friend get?'], m: [1, 1] },
      { t: 'A bag has 48 sweets. 3/8 of them are red.', p: ['How many sweets are red?', 'How many sweets are not red?'], m: [2, 1] }],
    af: [{ t: 'Bereken.', p: ['1/3 van 27', '2/7 van 21', '5/6 van 36', '3/4 van 40'], m: [1, 2, 2, 2] },
      { t: "Skryf elke deel as 'n breuk.", p: ['5 kinders deel 2 sjokoladestafies gelykop. Hoeveel kry elke kind?', "5 vriende deel 4 pizza's gelykop. Hoeveel kry elke vriend?"], m: [1, 1] },
      { t: "'n Sak het 48 lekkers. 3/8 van hulle is rooi.", p: ['Hoeveel lekkers is rooi?', 'Hoeveel lekkers is nie rooi nie?'], m: [2, 1] }],
    ans: [['9', '27 ÷ 3', '27 ÷ 3'], ['6', '21 ÷ 7 = 3; 2 × 3', '21 ÷ 7 = 3; 2 × 3'], ['30', '36 ÷ 6 = 6; 5 × 6', '36 ÷ 6 = 6; 5 × 6'], ['30', '40 ÷ 4 = 10; 3 × 10', '40 ÷ 4 = 10; 3 × 10'],
      ['2/5', '2 ÷ 5', '2 ÷ 5'], ['4/5', '4 ÷ 5', '4 ÷ 5'],
      ['18', '48 ÷ 8 = 6; 3 × 6', '48 ÷ 8 = 6; 3 × 6'], ['30', '48 − 18', '48 − 18']]
  }
});

writeChapter(8, { en: 'Common Fractions', af: 'Gewone Breuke' }, T, process.argv[2] || OUT_DEFAULT);
