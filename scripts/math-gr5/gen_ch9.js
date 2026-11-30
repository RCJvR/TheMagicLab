// Grade 5 Math Magician, Chapter 9: Adding and Subtracting Fractions (one bilingual source).
// Run: node scripts/math-gr5/gen_ch9.js   (writes math-magician/gr5/ch9.js, ch9.af.js, ch9.help.js)
// CAPS 2011 Gr 5, 1.2 Common fractions, calculations (T1–T4): adding and subtracting fractions with the same denominator;
// adding and subtracting mixed numbers (new in Gr 5), using equivalence, e.g. 2 3/5 + 3 4/5 = 5 7/5 = 6 2/5 and
// 6 3/5 − 2 4/5 = 3 + 5/5 + 3/5 − 4/5 = 3 4/5. No rules for simplifying or converting; related denominators are Grade 6.
// Typed answers ask "like 2 1/4" (not "a mixed number"), so a whole-number answer is still accepted by the checker.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch9.js');
const { F, bar, nline } = require('./sims_ch8.js');
const T = [];
const same = s => [[s], [s]];
const LIKE = { en: ' (Type it like 2/5.)', af: ' (Tik dit soos 2/5.)' }, LIKEM = { en: ' (Type it like 2 1/4.)', af: ' (Tik dit soos 2 1/4.)' };
const wn = (en, af, extra) => ({ en: en + (extra ? extra.en : ''), af: af + (extra ? extra.af : '') });
const Q = (txt, rest) => Object.assign({ en: txt.en, af: txt.af }, rest);
const answerRow = (en, mixed) => `<div class="g4-row" style="font-size:22px;align-items:center">${mixed ? `<input class="g4-input" data-k="w" inputmode="numeric" aria-label="${en ? 'whole number' : 'heelgetal'}" style="width:58px">` : ''}<span style="display:inline-flex;flex-direction:column;align-items:center;gap:2px"><input class="g4-input" data-k="n" inputmode="numeric" aria-label="${en ? 'numerator' : 'teller'}" style="width:58px"><span style="border-top:3px solid currentColor;width:58px;text-align:center;font-weight:900" data-k="den"></span></span></div>`;

/* ───────────── 901 Adding fractions ───────────── */
T.push({
  id: 901, name: { en: 'Adding fractions', af: 'Breuke optel' }, full: { en: 'Adding fractions with the same denominator', af: 'Breuke met dieselfde noemer optel' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: f => 'The first hop is drawn. Hop ' + f + ' more: tap where you land.', good: (a, b, s, m) => 'Correct! ' + a + ' + ' + b + ' = ' + s + (m ? ' = ' + m : '') + '.', bad: (f, b) => 'Not quite. Count on ' + b + ' small steps of ' + f + ' from the orange dot.' }
      : { ask: f => 'Die eerste sprong is geteken. Spring nog ' + f + ': tik waar jy land.', good: (a, b, s, m) => 'Reg! ' + a + ' + ' + b + ' = ' + s + (m ? ' = ' + m : '') + '.', bad: (f, b) => 'Nie heeltemal nie. Tel ' + b + ' klein treë van ' + f + ' aan van die oranje kolletjie af.' };
    const m = `<h4>🎮 ${en ? 'Hop and Add' : 'Spring en Tel Op'}</h4><p class="how">${en ? 'Adding fractions is counting on in equal steps.' : 'Breuke optel is aantel in gelyke treë.'}</p><div class="g4-big" data-k="task" style="font-size:24px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 124" role="img" aria-label="${en ? 'number line from 0 to 2' : 'getallelyn van 0 tot 2'}"></svg></div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('apple', `When fractions have the <strong>same denominator</strong>, the parts are the same size, so we just count the parts: 3 eighths + 4 eighths = 7 eighths.`) +
      def('Add the numerators, keep the denominator', `${F(3, 8)} + ${F(4, 8)} = ${F(7, 8)}. The denominator stays 8, because the parts are still eighths. If the answer is more than a whole, write it as a mixed number: ${F(2, 5)} + ${F(4, 5)} = ${F(6, 5)} = ${F(1, 1, 5)}.`) +
      ex('Counting on in parts', [bar(8, 7, 260) + `3 parts and 4 more parts of the same bar: ${F(7, 8)}.`, nline(2, 5, [[2, ''], [6, '']]) + `From ${F(2, 5)}, hop 4 fifths: you land on ${F(6, 5)} = ${F(1, 1, 5)}.`]) +
      sim('g5-s901', S.s901, L, m) + tip(`Never add the denominators: ${F(1, 4)} + ${F(2, 4)} is ${F(3, 4)}, not ${F(3, 8)}.`)
      : hero('apple', `As breuke <strong>dieselfde noemer</strong> het, is die dele ewe groot, so ons tel net die dele: 3 agstes + 4 agstes = 7 agstes.`) +
      def('Tel die tellers op, hou die noemer', `${F(3, 8)} + ${F(4, 8)} = ${F(7, 8)}. Die noemer bly 8, want die dele is steeds agstes. As die antwoord meer as 'n heel is, skryf dit as 'n gemengde getal: ${F(2, 5)} + ${F(4, 5)} = ${F(6, 5)} = ${F(1, 1, 5)}.`) +
      ex('Aantel in dele', [bar(8, 7, 260) + `3 dele en nog 4 dele van dieselfde strook: ${F(7, 8)}.`, nline(2, 5, [[2, ''], [6, '']]) + `Van ${F(2, 5)} af, spring 4 vyfdes: jy land op ${F(6, 5)} = ${F(1, 1, 5)}.`]) +
      sim('g5-s901', S.s901, L, m) + tip(`Moet nooit die noemers optel nie: ${F(1, 4)} + ${F(2, 4)} is ${F(3, 4)}, nie ${F(3, 8)} nie.`);
  },
  qs: [
    Q(wn(`${F(3, 8)} + ${F(4, 8)} = ?`, `${F(3, 8)} + ${F(4, 8)} = ?`, LIKE), { a: '7/8', lv: 'R', h: ['Add the numerators; the parts are still eighths.', 'Tel die tellers op; die dele is steeds agstes.'], s: same('3 + 4 = 7 → 7/8') }),
    Q(wn(`${F(2, 9)} + ${F(5, 9)} = ?`, `${F(2, 9)} + ${F(5, 9)} = ?`, LIKE), { a: '7/9', lv: 'R', h: ['2 ninths + 5 ninths', '2 negendes + 5 negendes'], s: same('2 + 5 = 7 → 7/9') }),
    Q(wn(`${F(2, 5)} + ${F(4, 5)} = ?`, `${F(2, 5)} + ${F(4, 5)} = ?`, LIKEM), { a: '1 1/5', lv: 'R', h: ['5 fifths make a whole.', '5 vyfdes maak \'n heel.'], s: same('2/5 + 4/5 = 6/5 = 1 1/5') }),
    { en: `Lebo says ${F(1, 4)} + ${F(2, 4)} = ${F(3, 8)}. What is wrong?`, af: `Lebo sê ${F(1, 4)} + ${F(2, 4)} = ${F(3, 8)}. Wat is verkeerd?`, o: [['She added the denominators too.', 'Nothing: she is right.', 'The answer should be 3/16.', 'The answer should be 2/4.'], ['Sy het die noemers ook opgetel.', 'Niks: sy is reg.', 'Die antwoord moet 3/16 wees.', 'Die antwoord moet 2/4 wees.']], a: 0, lv: 'C', h: ['Are the parts still quarters?', 'Is die dele steeds kwarte?'], s: same('1/4 + 2/4 = 3/4') },
    Q(wn(`${F(5, 12)} + ${F(7, 12)} = ?`, `${F(5, 12)} + ${F(7, 12)} = ?`), { a: '1', alt: ['12/12'], lv: 'C', h: ['How many twelfths make a whole?', "Hoeveel twaalfdes maak 'n heel?"], s: same('5/12 + 7/12 = 12/12 = 1') }),
    Q(wn(`${F(3, 10)} + ${F(4, 10)} + ${F(2, 10)} = ?`, `${F(3, 10)} + ${F(4, 10)} + ${F(2, 10)} = ?`, LIKE), { a: '9/10', lv: 'R', h: ['Add all three numerators.', 'Tel al drie tellers op.'], s: same('3 + 4 + 2 = 9 → 9/10') }),
    { en: `${F(3, 6)} + ${F('?', 6)} = 1. What is the missing numerator?`, af: `${F(3, 6)} + ${F('?', 6)} = 1. Wat is die ontbrekende teller?`, a: '3', lv: 'C', h: ['1 whole = 6/6', '1 heel = 6/6'], s: same('6 − 3 = 3') },
    Q(wn('Ma used ¾ cup of flour for bread and ¾ cup for scones. How many cups of flour did she use altogether?', 'Ma het ¾ koppie meel vir brood en ¾ koppie vir skons gebruik. Hoeveel koppies meel het sy altesaam gebruik?', LIKEM), { a: '1 2/4', alt: ['1 1/2'], lv: 'P', h: ['3 quarters + 3 quarters', '3 kwarte + 3 kwarte'], s: same('3/4 + 3/4 = 6/4 = 1 2/4 = 1 1/2') })
  ],
  wb: {
    en: [{ t: 'Add.', p: ['2/7 + 3/7', '4/9 + 4/9', '5/8 + 6/8', '7/10 + 3/10'], m: [1, 1, 2, 1] },
      { t: 'A painter used 2/5 of a tin of paint on Monday and 2/5 of the tin on Tuesday.', p: ['What fraction of the tin did he use?', 'What fraction of the tin is left?'], m: [1, 1] }],
    af: [{ t: 'Tel op.', p: ['2/7 + 3/7', '4/9 + 4/9', '5/8 + 6/8', '7/10 + 3/10'], m: [1, 1, 2, 1] },
      { t: "'n Verwer het Maandag 2/5 van 'n blik verf gebruik en Dinsdag 2/5 van die blik.", p: ['Watter breuk van die blik het hy gebruik?', 'Watter breuk van die blik bly oor?'], m: [1, 1] }],
    ans: [['5/7', '', ''], ['8/9', '', ''], ['1 3/8', '11/8 = 8/8 + 3/8', '11/8 = 8/8 + 3/8'], ['1', '10/10', '10/10'],
      ['4/5', '2/5 + 2/5', '2/5 + 2/5'], ['1/5', '5/5 − 4/5', '5/5 − 4/5']]
  }
});

/* ───────────── 902 Subtracting fractions ───────────── */
T.push({
  id: 902, name: { en: 'Subtracting fractions', af: 'Breuke aftrek' }, full: { en: 'Subtracting fractions with the same denominator', af: 'Breuke met dieselfde noemer aftrek' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: b => 'Tap ' + b + ' orange part' + (b > 1 ? 's' : '') + ' to take ' + (b > 1 ? 'them' : 'it') + ' away. Then type how many parts are left.', cross: (b, n) => 'Take away exactly ' + b + ' part' + (b > 1 ? 's' : '') + ' first. You have crossed out ' + n + '.', good: (a, b, r) => 'Correct! ' + a + ' − ' + b + ' = ' + r + '.', bad: 'Not quite. Count the orange parts that are not crossed out.' }
      : { ask: b => 'Tik op ' + b + ' oranje ' + (b > 1 ? 'dele' : 'deel') + ' om ' + (b > 1 ? 'hulle' : 'dit') + ' weg te neem. Tik dan hoeveel dele oorbly.', cross: (b, n) => 'Neem eers presies ' + b + (b > 1 ? ' dele' : ' deel') + ' weg. Jy het ' + n + ' deurgehaal.', good: (a, b, r) => 'Reg! ' + a + ' − ' + b + ' = ' + r + '.', bad: 'Nie heeltemal nie. Tel die oranje dele wat nie deurgehaal is nie.' };
    const m = `<h4>🎮 ${en ? 'Take Away Parts' : 'Neem Dele Weg'}</h4><p class="how">${en ? 'The bar is one whole. The orange parts are the fraction you start with.' : 'Die strook is een heel. Die oranje dele is die breuk waarmee jy begin.'}</p><div class="g4-big" data-k="task" style="font-size:24px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 90" role="img" aria-label="${en ? 'fraction bar' : 'breukstrook'}"></svg></div>${answerRow(en, false)}<div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('banana', 'Subtracting fractions with the same denominator works the same way: take away parts of the same size and count what is left.') +
      def('Subtract the numerators, keep the denominator', `${F(7, 8)} − ${F(3, 8)} = ${F(4, 8)}. To take a fraction away from 1, think of the whole as parts: 1 − ${F(3, 8)} = ${F(8, 8)} − ${F(3, 8)} = ${F(5, 8)}.`) +
      ex('Taking away', [bar(10, 9, 260) + `${F(9, 10)} − ${F(4, 10)}: take away 4 of the 9 coloured tenths. ${F(5, 10)} is left.`, `A bottle is ${F(5, 6)} full and ${F(2, 6)} is poured out: ${F(3, 6)} is left, which is half the bottle.`]) +
      sim('g5-s902', S.s902, L, m) + tip('Check by adding back: 4/8 + 3/8 = 7/8.')
      : hero('banana', 'Breuke met dieselfde noemer aftrek werk net so: neem dele van dieselfde grootte weg en tel wat oorbly.') +
      def('Trek die tellers af, hou die noemer', `${F(7, 8)} − ${F(3, 8)} = ${F(4, 8)}. Om 'n breuk van 1 af te trek, dink aan die heel as dele: 1 − ${F(3, 8)} = ${F(8, 8)} − ${F(3, 8)} = ${F(5, 8)}.`) +
      ex('Wegneem', [bar(10, 9, 260) + `${F(9, 10)} − ${F(4, 10)}: neem 4 van die 9 ingekleurde tiendes weg. ${F(5, 10)} bly oor.`, `'n Bottel is ${F(5, 6)} vol en ${F(2, 6)} word uitgegooi: ${F(3, 6)} bly oor, wat die helfte van die bottel is.`]) +
      sim('g5-s902', S.s902, L, m) + tip('Kontroleer deur terug op te tel: 4/8 + 3/8 = 7/8.');
  },
  qs: [
    Q(wn(`${F(7, 8)} − ${F(3, 8)} = ?`, `${F(7, 8)} − ${F(3, 8)} = ?`, LIKE), { a: '4/8', alt: ['1/2'], lv: 'R', h: ['Take 3 eighths away from 7 eighths.', 'Neem 3 agstes van 7 agstes weg.'], s: same('7 − 3 = 4 → 4/8') }),
    Q(wn(`1 − ${F(3, 8)} = ?`, `1 − ${F(3, 8)} = ?`, LIKE), { a: '5/8', lv: 'R', h: ['1 whole = 8/8', '1 heel = 8/8'], s: same('8/8 − 3/8 = 5/8') }),
    Q(wn(`${F(9, 10)} − ${F(4, 10)} = ?`, `${F(9, 10)} − ${F(4, 10)} = ?`, LIKE), { a: '5/10', alt: ['1/2'], lv: 'R', h: ['Subtract the numerators.', 'Trek die tellers af.'], s: same('9 − 4 = 5 → 5/10') }),
    { en: `${F(11, 12)} − ${F('?', 12)} = ${F(5, 12)}. What is the missing numerator?`, af: `${F(11, 12)} − ${F('?', 12)} = ${F(5, 12)}. Wat is die ontbrekende teller?`, a: '6', lv: 'C', h: ['How many twelfths must go to leave 5?', 'Hoeveel twaalfdes moet weg om 5 te laat?'], s: same('11 − 5 = 6') },
    { en: `Which is the same as ${F(6, 7)} − ${F(2, 7)}?`, af: `Watter een is dieselfde as ${F(6, 7)} − ${F(2, 7)}?`, o: [[F(4, 7), F(4, 0), F(8, 7), F(4, 14)], [F(4, 7), F(4, 0), F(8, 7), F(4, 14)]], a: 0, lv: 'K', h: ['The parts stay sevenths.', 'Die dele bly sewendes.'], s: same('6/7 − 2/7 = 4/7') },
    Q(wn(`A bottle is ${F(5, 6)} full. Then ${F(2, 6)} of the bottle is poured out. How full is it now?`, `'n Bottel is ${F(5, 6)} vol. Dan word ${F(2, 6)} van die bottel uitgegooi. Hoe vol is dit nou?`, LIKE), { a: '3/6', alt: ['1/2'], lv: 'R', h: ['5 sixths − 2 sixths', '5 sesdes − 2 sesdes'], s: same('5/6 − 2/6 = 3/6') }),
    Q(wn(`1 − ${F(5, 9)} = ?`, `1 − ${F(5, 9)} = ?`, LIKE), { a: '4/9', lv: 'R', h: ['1 = 9/9', '1 = 9/9'], s: same('9/9 − 5/9 = 4/9') }),
    Q(wn('A ribbon is 1 m long. Ayanda cuts off 3/10 m and then another 4/10 m. What fraction of a metre is left?', "'n Lint is 1 m lank. Ayanda sny 3/10 m af en dan nog 4/10 m. Watter breuk van 'n meter bly oor?", LIKE), { a: '3/10', lv: 'P', h: ['Add what she cut off, then subtract from 10/10.', 'Tel op wat sy afgesny het, en trek dit dan van 10/10 af.'], s: same('3/10 + 4/10 = 7/10; 10/10 − 7/10 = 3/10') })
  ],
  wb: {
    en: [{ t: 'Subtract.', p: ['8/9 − 3/9', '11/12 − 7/12', '1 − 2/7', '1 − 5/12'], m: [1, 1, 1, 1] },
      { t: 'A pizza is cut into 8 equal slices. Sizwe eats 3/8 of the pizza and Mbali eats 2/8. What fraction of the pizza is left?', p: [''], m: [3] }],
    af: [{ t: 'Trek af.', p: ['8/9 − 3/9', '11/12 − 7/12', '1 − 2/7', '1 − 5/12'], m: [1, 1, 1, 1] },
      { t: "'n Pizza is in 8 gelyke skywe gesny. Sizwe eet 3/8 van die pizza en Mbali eet 2/8. Watter breuk van die pizza bly oor?", p: [''], m: [3] }],
    ans: [['5/9', '', ''], ['4/12', '', ''], ['5/7', '7/7 − 2/7', '7/7 − 2/7'], ['7/12', '12/12 − 5/12', '12/12 − 5/12'],
      ['3/8', '3/8 + 2/8 = 5/8; 8/8 − 5/8', '3/8 + 2/8 = 5/8; 8/8 − 5/8']]
  }
});

/* ───────────── 903 Adding mixed numbers ───────────── */
T.push({
  id: 903, name: { en: 'Adding mixed numbers', af: 'Gemengde getalle optel' }, full: { en: 'Adding mixed numbers', af: 'Gemengde getalle optel' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { op: '+', ask: 'Orange is the first number, blue the second. When the loose parts fill a bar, tap "Make a whole". Then write the answer.', made: d => d + ' loose parts became 1 whole (green).', good: r => 'Correct! The answer is ' + r + '.', regroup: d => 'Right amount, but ' + d + ' parts make a whole: tap "Make a whole" and write it again.', bad: 'Not quite. Count the whole bars, then the loose parts.', takeFirst: () => '' }
      : { op: '+', ask: 'Oranje is die eerste getal, blou die tweede. As die los dele \'n strook vol maak, tik op "Maak \'n heel". Skryf dan die antwoord.', made: d => d + " los dele het 1 heel (groen) geword.", good: r => 'Reg! Die antwoord is ' + r + '.', regroup: d => "Regte hoeveelheid, maar " + d + " dele maak 'n heel: tik op \"Maak 'n heel\" en skryf dit weer.", bad: 'Nie heeltemal nie. Tel die hele stroke, en dan die los dele.', takeFirst: () => '' };
    const m = `<h4>🎮 ${en ? 'Make a Whole' : "Maak 'n Heel"}</h4><p class="how">${en ? 'Each bar is one whole. Loose parts sit in the dashed bars at the bottom.' : 'Elke strook is een heel. Los dele sit in die stippelstroke onderaan.'}</p><div class="g4-big" data-k="task" style="font-size:24px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 200" role="img" aria-label="${en ? 'fraction bars' : 'breukstroke'}"></svg></div><div class="g4-row"><button class="g4-btn ghost" data-k="act">${en ? 'Make a whole' : "Maak 'n heel"}</button></div>${answerRow(en, true)}<div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('bread-loaf', 'To add mixed numbers, add the <strong>whole numbers</strong>, then add the <strong>fractions</strong>. If the fractions make a whole or more, change that part into a whole.') +
      def('Wholes first, then parts', `${F(2, 3, 5)} + ${F(3, 4, 5)}: 2 + 3 = 5 and ${F(3, 5)} + ${F(4, 5)} = ${F(7, 5)}. So the sum is ${F(5, 7, 5)}. But ${F(7, 5)} = ${F(5, 5)} + ${F(2, 5)} = ${F(1, 2, 5)}, so the answer is <strong>${F(6, 2, 5)}</strong>.`) +
      ex('Two sums', [`${F(2, 1, 5)} + ${F(1, 3, 5)} = 3 + ${F(4, 5)} = ${F(3, 4, 5)}. The parts make less than a whole, so we are done.`, `${F(1, 5, 6)} + ${F(2, 5, 6)} = 3 + ${F(10, 6)} = 3 + 1 + ${F(4, 6)} = ${F(4, 4, 6)}.`]) +
      sim('g5-s903', S.mix, L, m) + tip(`Estimate first: ${F(2, 3, 5)} + ${F(3, 4, 5)} is a bit more than 2 + 4, so about 6.`)
      : hero('bread-loaf', "Om gemengde getalle op te tel, tel die <strong>heelgetalle</strong> op, en dan die <strong>breuke</strong>. As die breuke 'n heel of meer maak, verander daardie deel in 'n heel.") +
      def('Eers hele, dan dele', `${F(2, 3, 5)} + ${F(3, 4, 5)}: 2 + 3 = 5 en ${F(3, 5)} + ${F(4, 5)} = ${F(7, 5)}. Die som is dus ${F(5, 7, 5)}. Maar ${F(7, 5)} = ${F(5, 5)} + ${F(2, 5)} = ${F(1, 2, 5)}, so die antwoord is <strong>${F(6, 2, 5)}</strong>.`) +
      ex('Twee somme', [`${F(2, 1, 5)} + ${F(1, 3, 5)} = 3 + ${F(4, 5)} = ${F(3, 4, 5)}. Die dele maak minder as 'n heel, so ons is klaar.`, `${F(1, 5, 6)} + ${F(2, 5, 6)} = 3 + ${F(10, 6)} = 3 + 1 + ${F(4, 6)} = ${F(4, 4, 6)}.`]) +
      sim('g5-s903', S.mix, L, m) + tip(`Skat eers: ${F(2, 3, 5)} + ${F(3, 4, 5)} is 'n bietjie meer as 2 + 4, so omtrent 6.`);
  },
  qs: [
    Q(wn(`${F(2, 1, 5)} + ${F(1, 3, 5)} = ?`, `${F(2, 1, 5)} + ${F(1, 3, 5)} = ?`, LIKEM), { a: '3 4/5', lv: 'R', h: ['Add the wholes, then the fifths.', 'Tel die hele op, dan die vyfdes.'], s: same('2 + 1 = 3; 1/5 + 3/5 = 4/5 → 3 4/5') }),
    Q(wn(`${F(1, 2, 4)} + ${F(2, 1, 4)} = ?`, `${F(1, 2, 4)} + ${F(2, 1, 4)} = ?`, LIKEM), { a: '3 3/4', lv: 'R', h: ['Wholes first, then quarters.', 'Eers hele, dan kwarte.'], s: same('1 + 2 = 3; 2/4 + 1/4 = 3/4 → 3 3/4') }),
    Q(wn(`${F(2, 3, 5)} + ${F(3, 4, 5)} = ?`, `${F(2, 3, 5)} + ${F(3, 4, 5)} = ?`, LIKEM), { a: '6 2/5', lv: 'C', h: ['7/5 is more than a whole.', "7/5 is meer as 'n heel."], s: same('5 + 7/5 = 5 + 5/5 + 2/5 = 6 2/5') }),
    { en: `Zola gets ${F(4, 7, 5)} for a sum. How should she write it?`, af: `Zola kry ${F(4, 7, 5)} vir 'n som. Hoe moet sy dit skryf?`, o: [[F(5, 2, 5), F(4, 2, 5), F(11, 5), F(5, 7, 5)], [F(5, 2, 5), F(4, 2, 5), F(11, 5), F(5, 7, 5)]], a: 0, lv: 'C', h: ['5 of the 7 fifths make a whole.', 'Vyf van die 7 vyfdes maak \'n heel.'], s: same('4 + 5/5 + 2/5 = 5 2/5') },
    Q(wn(`${F(3, 5, 8)} + ${F(3, 8)} = ?`, `${F(3, 5, 8)} + ${F(3, 8)} = ?`), { a: '4', alt: ['3 8/8'], lv: 'R', h: ['5 eighths + 3 eighths', '5 agstes + 3 agstes'], s: same('5/8 + 3/8 = 8/8 = 1; 3 + 1 = 4') }),
    Q(wn(`${F(1, 5, 6)} + ${F(2, 5, 6)} = ?`, `${F(1, 5, 6)} + ${F(2, 5, 6)} = ?`, LIKEM), { a: '4 4/6', alt: ['4 2/3'], lv: 'C', h: ['10/6 = 1 4/6', '10/6 = 1 4/6'], s: same('3 + 10/6 = 3 + 1 4/6 = 4 4/6') }),
    { en: `${F(2, 7, 8)} + ${F(1, 7, 8)} is closest to …`, af: `${F(2, 7, 8)} + ${F(1, 7, 8)} is die naaste aan …`, o: [['5', '3', '4', '6'], ['5', '3', '4', '6']], a: 0, lv: 'C', h: ['Each number is almost the next whole number.', 'Elke getal is amper die volgende heelgetal.'], s: same('2 7/8 ≈ 3; 1 7/8 ≈ 2; 3 + 2 = 5') },
    Q(wn('Neo runs 2 ¾ km on Monday and 1 ¾ km on Tuesday. How far does he run altogether, in km?', 'Neo hardloop Maandag 2 ¾ km en Dinsdag 1 ¾ km. Hoe ver hardloop hy altesaam, in km?', LIKEM), { a: '4 2/4', alt: ['4 1/2'], lv: 'P', h: ['Add the wholes, then the quarters.', 'Tel die hele op, dan die kwarte.'], s: same('2 + 1 = 3; 3/4 + 3/4 = 6/4 = 1 2/4; 3 + 1 2/4 = 4 2/4') })
  ],
  wb: {
    en: [{ t: 'Add.', p: ['1 1/4 + 2 2/4', '3 2/6 + 1 5/6', '2 4/5 + 4 3/5', '5 7/8 + 1/8'], m: [1, 2, 2, 2] },
      { t: 'Jabu walks 1 3/4 km to school and 1 3/4 km back home. How far does he walk altogether?', p: [''], m: [3] }],
    af: [{ t: 'Tel op.', p: ['1 1/4 + 2 2/4', '3 2/6 + 1 5/6', '2 4/5 + 4 3/5', '5 7/8 + 1/8'], m: [1, 2, 2, 2] },
      { t: 'Jabu stap 1 3/4 km skool toe en 1 3/4 km terug huis toe. Hoe ver stap hy altesaam?', p: [''], m: [3] }],
    ans: [['3 3/4', '', ''], ['5 1/6', '4 + 7/6 = 4 + 1 1/6', '4 + 7/6 = 4 + 1 1/6'], ['7 2/5', '6 + 7/5 = 6 + 1 2/5', '6 + 7/5 = 6 + 1 2/5'], ['6', '5 + 8/8', '5 + 8/8'],
      ['3 2/4 km', '2 + 6/4 = 2 + 1 2/4 (= 3 1/2 km)', '2 + 6/4 = 2 + 1 2/4 (= 3 1/2 km)']]
  }
});

/* ───────────── 904 Subtracting mixed numbers ───────────── */
T.push({
  id: 904, name: { en: 'Subtracting mixed numbers', af: 'Gemengde getalle aftrek' }, full: { en: 'Subtracting mixed numbers, and problems', af: 'Gemengde getalle aftrek, en probleme' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { op: '−', ask: (w, f) => 'Tap ' + w + ' whole bar' + (w > 1 ? 's' : '') + ' and ' + f + ' to take them away. Not enough loose parts? Tap "Break a whole" first.', broke: d => '1 whole became ' + d + ' loose parts.', good: r => 'Correct! What is left is ' + r + '.', regroup: d => 'Right amount, but ' + d + ' parts make a whole. Write it with fewer parts.', bad: 'Not quite. Count the bars and the parts that are not crossed out.', takeFirst: (w, f) => 'First cross out ' + w + ' whole bar' + (w > 1 ? 's' : '') + ' and ' + f + ' (the number you take away).' }
      : { op: '−', ask: (w, f) => 'Tik op ' + w + ' hele stro' + (w > 1 ? 'ke' : 'ok') + ' en ' + f + ' om hulle weg te neem. Nie genoeg los dele nie? Tik eers op "Breek \'n heel".', broke: d => '1 heel het ' + d + ' los dele geword.', good: r => 'Reg! Wat oorbly, is ' + r + '.', regroup: d => "Regte hoeveelheid, maar " + d + " dele maak 'n heel. Skryf dit met minder dele.", bad: 'Nie heeltemal nie. Tel die stroke en die dele wat nie deurgehaal is nie.', takeFirst: (w, f) => 'Haal eers ' + w + ' hele stro' + (w > 1 ? 'ke' : 'ok') + ' en ' + f + ' deur (die getal wat jy wegneem).' };
    const m = `<h4>🎮 ${en ? 'Break a Whole' : "Breek 'n Heel"}</h4><p class="how">${en ? 'The bars show the first number. Cross out the number you take away.' : 'Die stroke wys die eerste getal. Haal die getal wat jy wegneem, deur.'}</p><div class="g4-big" data-k="task" style="font-size:24px"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 200" role="img" aria-label="${en ? 'fraction bars' : 'breukstroke'}"></svg></div><div class="g4-row"><button class="g4-btn ghost" data-k="act">${en ? 'Break a whole' : "Breek 'n heel"}</button></div>${answerRow(en, true)}<div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('chocolate', 'To subtract mixed numbers, take away the <strong>whole numbers</strong>, then the <strong>fractions</strong>. If there are not enough parts to take away, break one whole into parts first.') +
      def('Breaking a whole', `${F(6, 3, 5)} − ${F(2, 4, 5)}: 6 − 2 = 4, but we cannot take ${F(4, 5)} from ${F(3, 5)}. So break one whole: 4 + ${F(3, 5)} = 3 + ${F(5, 5)} + ${F(3, 5)} = 3 + ${F(8, 5)}. Now ${F(8, 5)} − ${F(4, 5)} = ${F(4, 5)}, so the answer is <strong>${F(3, 4, 5)}</strong>.`) +
      ex('Two more', [`${F(4, 5, 7)} − ${F(1, 2, 7)} = 3 + ${F(3, 7)} = ${F(3, 3, 7)}.`, `5 − ${F(1, 3, 8)}: 5 = 4 + ${F(8, 8)}. 4 − 1 = 3 and ${F(8, 8)} − ${F(3, 8)} = ${F(5, 8)}, so the answer is ${F(3, 5, 8)}.`]) +
      sim('g5-s904', S.mix, L, m) + tip(`Check by adding: ${F(3, 4, 5)} + ${F(2, 4, 5)} = ${F(5, 8, 5)} = ${F(6, 3, 5)}. ✓`)
      : hero('chocolate', "Om gemengde getalle af te trek, neem die <strong>heelgetalle</strong> weg, en dan die <strong>breuke</strong>. As daar nie genoeg dele is om weg te neem nie, breek eers een heel in dele.") +
      def("'n Heel breek", `${F(6, 3, 5)} − ${F(2, 4, 5)}: 6 − 2 = 4, maar ons kan nie ${F(4, 5)} van ${F(3, 5)} wegneem nie. Breek dus een heel: 4 + ${F(3, 5)} = 3 + ${F(5, 5)} + ${F(3, 5)} = 3 + ${F(8, 5)}. Nou is ${F(8, 5)} − ${F(4, 5)} = ${F(4, 5)}, so die antwoord is <strong>${F(3, 4, 5)}</strong>.`) +
      ex('Nog twee', [`${F(4, 5, 7)} − ${F(1, 2, 7)} = 3 + ${F(3, 7)} = ${F(3, 3, 7)}.`, `5 − ${F(1, 3, 8)}: 5 = 4 + ${F(8, 8)}. 4 − 1 = 3 en ${F(8, 8)} − ${F(3, 8)} = ${F(5, 8)}, so die antwoord is ${F(3, 5, 8)}.`]) +
      sim('g5-s904', S.mix, L, m) + tip(`Kontroleer deur op te tel: ${F(3, 4, 5)} + ${F(2, 4, 5)} = ${F(5, 8, 5)} = ${F(6, 3, 5)}. ✓`);
  },
  qs: [
    Q(wn(`${F(4, 5, 7)} − ${F(1, 2, 7)} = ?`, `${F(4, 5, 7)} − ${F(1, 2, 7)} = ?`, LIKEM), { a: '3 3/7', lv: 'R', h: ['Wholes first, then sevenths.', 'Eers hele, dan sewendes.'], s: same('4 − 1 = 3; 5/7 − 2/7 = 3/7 → 3 3/7') }),
    Q(wn(`${F(3, 4, 5)} − ${F(2, 1, 5)} = ?`, `${F(3, 4, 5)} − ${F(2, 1, 5)} = ?`, LIKEM), { a: '1 3/5', lv: 'R', h: ['3 − 2, then 4/5 − 1/5', '3 − 2, dan 4/5 − 1/5'], s: same('1 + 3/5 = 1 3/5') }),
    Q(wn(`${F(6, 3, 5)} − ${F(2, 4, 5)} = ?`, `${F(6, 3, 5)} − ${F(2, 4, 5)} = ?`, LIKEM), { a: '3 4/5', lv: 'C', h: ['You cannot take 4/5 from 3/5: break a whole.', "Jy kan nie 4/5 van 3/5 wegneem nie: breek 'n heel."], s: same('3 + 8/5 − 4/5 = 3 4/5') }),
    Q(wn(`5 − ${F(1, 3, 8)} = ?`, `5 − ${F(1, 3, 8)} = ?`, LIKEM), { a: '3 5/8', lv: 'C', h: ['5 = 4 + 8/8', '5 = 4 + 8/8'], s: same('4 + 8/8 − 1 3/8 = 3 5/8') }),
    { en: `To work out ${F(4, 1, 4)} − ${F(1, 3, 4)}, what should you do first?`, af: `Wat moet jy eerste doen om ${F(4, 1, 4)} − ${F(1, 3, 4)} uit te werk?`, o: [['Break one whole into 4 quarters.', 'Add the denominators.', 'Swap the two fractions.', 'Take 1/4 away from 3/4.'], ['Breek een heel in 4 kwarte.', 'Tel die noemers op.', 'Ruil die twee breuke om.', 'Neem 1/4 van 3/4 weg.']], a: 0, lv: 'R', h: ['Is 1/4 enough to take 3/4 away from?', 'Is 1/4 genoeg om 3/4 van weg te neem?'], s: same('4 1/4 = 3 + 5/4; 3 5/4 − 1 3/4 = 2 2/4') },
    Q(wn(`${F(2, 7, 10)} − ${F(2, 3, 10)} = ?`, `${F(2, 7, 10)} − ${F(2, 3, 10)} = ?`, LIKE), { a: '4/10', alt: ['2/5'], lv: 'R', h: ['The wholes cancel out.', 'Die hele kanselleer mekaar uit.'], s: same('2 − 2 = 0; 7/10 − 3/10 = 4/10') }),
    Q(wn('A bag holds 5 kg of mealie meal. Ma uses 2 ¼ kg. How much is left, in kg?', "'n Sak hou 5 kg mieliemeel. Ma gebruik 2 ¼ kg. Hoeveel bly oor, in kg?", LIKEM), { a: '2 3/4', lv: 'P', h: ['5 = 4 + 4/4', '5 = 4 + 4/4'], s: same('4 4/4 − 2 1/4 = 2 3/4') }),
    Q(wn('Zinhle has 4 2/6 m of rope. She cuts off 1 5/6 m. How much rope is left, in metres?', 'Zinhle het 4 2/6 m tou. Sy sny 1 5/6 m af. Hoeveel tou bly oor, in meter?', LIKEM), { a: '2 3/6', alt: ['2 1/2'], lv: 'P', h: ['Break one whole into sixths.', 'Breek een heel in sesdes.'], s: same('4 2/6 = 3 8/6; 3 8/6 − 1 5/6 = 2 3/6') })
  ],
  wb: {
    en: [{ t: 'Subtract.', p: ['5 4/9 − 2 1/9', '4 1/5 − 1 3/5', '3 − 1 2/3', '7 2/8 − 3 7/8'], m: [1, 2, 2, 2] },
      { t: 'A rope is 6 m long. Sam cuts off 2 3/4 m and then another 1 2/4 m. How much rope is left?', p: [''], m: [3] }],
    af: [{ t: 'Trek af.', p: ['5 4/9 − 2 1/9', '4 1/5 − 1 3/5', '3 − 1 2/3', '7 2/8 − 3 7/8'], m: [1, 2, 2, 2] },
      { t: "'n Tou is 6 m lank. Sam sny 2 3/4 m af en dan nog 1 2/4 m. Hoeveel tou bly oor?", p: [''], m: [3] }],
    ans: [['3 3/9', '', ''], ['2 3/5', '3 6/5 − 1 3/5', '3 6/5 − 1 3/5'], ['1 1/3', '2 3/3 − 1 2/3', '2 3/3 − 1 2/3'], ['3 3/8', '6 10/8 − 3 7/8', '6 10/8 − 3 7/8'],
      ['1 3/4 m', '2 3/4 + 1 2/4 = 4 1/4; 6 − 4 1/4 = 1 3/4', '2 3/4 + 1 2/4 = 4 1/4; 6 − 4 1/4 = 1 3/4']]
  }
});

writeChapter(9, { en: 'Adding and Subtracting Fractions', af: 'Breuke Optel en Aftrek' }, T, process.argv[2] || OUT_DEFAULT);
