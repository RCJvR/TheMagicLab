// Grade 6 Math Magician, Chapter 5: Adding and subtracting fractions (one bilingual source).
// Run: node scripts/math-gr6/gen_ch5.js
// CAPS 2011 Gr 6: add and subtract fractions where one denominator is a multiple of the other, and mixed numbers.
// Learners need not know a rule for simplifying, so unsimplified answers are accepted too.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch5.js');
const { F, bar } = S;
const T = [];
const box = (k, t) => `<input class="g4-input" data-k="${k}" inputmode="numeric" aria-label="${t}" style="width:64px">`;
const over = k => `<span style="font-size:20px;font-weight:800">/ <span data-k="${k}"></span></span>`;
const line = (n, a, b) => `<div class="g4-row" style="align-items:center"><strong>${n}.</strong> ${a}${b}</div>`;
const mk = mixed => lang => {
  const e = lang === 'en';
  return `<div class="g4-big" data-k="task" style="font-size:26px;margin:8px 0"></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 96" aria-hidden="true"></svg></div>` +
    line(1, '<span data-k="c1" style="font-size:20px"></span>', box('conv', e ? 'new numerator' : 'nuwe teller') + over('d1')) +
    line(2, `<span style="font-size:18px">${e ? 'Answer' : 'Antwoord'} =</span>`, (mixed ? box('w', e ? 'wholes' : 'heles') + ' ' + box('n', e ? 'numerator' : 'teller') : box('ans', e ? 'numerator of the answer' : 'teller van die antwoord')) + over('d2'));
};
const EN = { F, badConv: (b, D, k, a) => `Line 1: ${b} × ${k} = ${D}, so also work out ${a} × ${k}.` };
const AF = { F, badConv: (b, D, k, a) => `Reël 1: ${b} × ${k} = ${D}, so werk ook ${a} × ${k} uit.` };
const like = [' Type it like 3/4.', ' Tik dit soos 3/4.'], likeM = [' Type it like 2 1/4.', ' Tik dit soos 2 1/4.'];
const sum = (h, a, lv, hint, steps, alt, m) => Q(`Work out: ${h}.` + (m ? likeM : like)[0], `Werk uit: ${h}.` + (m ? likeM : like)[1], a, lv, hint, steps, undefined, alt);

/* ───────────── 501 Adding fractions ───────────── */
T.push(topic({
  id: 501, name: ['Adding fractions', 'Breuke optel'], full: ['Adding fractions with related denominators', 'Breuke met verwante noemers optel'],
  sticker: 'chocolate',
  intro: ['You eat 1/4 of a chocolate bar and your friend eats 3/8. You cannot just count the pieces, because they are <strong>not the same size</strong>. First cut them into pieces of the same size.',
    'Jy eet 1/4 van \'n sjokolade en jou maat eet 3/8. Julle kan nie net die stukke tel nie, want hulle is <strong>nie ewe groot nie</strong>. Sny hulle eers in stukke van dieselfde grootte.'],
  def: [[['Same denominator first', `We can only add parts of the <strong>same size</strong>. If one denominator is a multiple of the other, change the fraction with the bigger parts.<br>${F(1, 4)} = ${F(2, 8)}, so ${F(1, 4)} + ${F(3, 8)} = ${F(2, 8)} + ${F(3, 8)} = ${F(5, 8)}.` + bar(8, 5) + 'Add only the numerators. The denominator tells the size of the parts, so it stays the same.'],
    ['Eers dieselfde noemer', `Ons kan net dele van <strong>dieselfde grootte</strong> optel. As een noemer \'n veelvoud van die ander is, verander die breuk met die groter dele.<br>${F(1, 4)} = ${F(2, 8)}, so ${F(1, 4)} + ${F(3, 8)} = ${F(2, 8)} + ${F(3, 8)} = ${F(5, 8)}.` + bar(8, 5) + 'Tel net die tellers op. Die noemer sê hoe groot die dele is, so dit bly dieselfde.']]],
  ex: [[['Answers bigger than 1', ['Work out 2/3 + 5/6.', `6 is a multiple of 3: ${F(2, 3)} = ${F(4, 6)}`, `${F(4, 6)} + ${F(5, 6)} = ${F(9, 6)}`, `${F(6, 6)} is one whole, so ${F(9, 6)} = ${F(1, 3, 6)} = ${F(1, 1, 2)}`]],
    ['Antwoorde groter as 1', ['Werk 2/3 + 5/6 uit.', `6 is \'n veelvoud van 3: ${F(2, 3)} = ${F(4, 6)}`, `${F(4, 6)} + ${F(5, 6)} = ${F(9, 6)}`, `${F(6, 6)} is een hele, so ${F(9, 6)} = ${F(1, 3, 6)} = ${F(1, 1, 2)}`]]]],
  title: ['Same-size Parts', 'Ewe groot dele'],
  how: ['Line 1: change the fraction to the other denominator. Line 2: add. The bars show your work.', 'Reël 1: verander die breuk na die ander noemer. Reël 2: tel op. Die balke wys jou werk.'],
  mk: mk(false),
  L: {
    en: { ...EN, op: '+', ask: (D, b) => `${D} is a multiple of ${b}. Change to parts of size 1/${D} first.`, badAns: (a, b, D) => `Line 1 is right. Now add the numerators: ${a} + ${b}. The denominator stays ${D}.`, good: (a, b, r, m) => `Correct! ${a} + ${b} = ${r}${m ? ' = ' + m : ''}.` },
    af: { ...AF, op: '+', ask: (D, b) => `${D} is 'n veelvoud van ${b}. Verander eers na dele van 1/${D}.`, badAns: (a, b, D) => `Reël 1 is reg. Tel nou die tellers op: ${a} + ${b}. Die noemer bly ${D}.`, good: (a, b, r, m) => `Reg! ${a} + ${b} = ${r}${m ? ' = ' + m : ''}.` }
  },
  fn: S.same,
  tip: ['Never add the denominators. 1/4 + 1/2 is not 2/6. Check with a picture: 2/6 is even smaller than 1/2!', 'Moet nooit die noemers optel nie. 1/4 + 1/2 is nie 2/6 nie. Toets met \'n prent: 2/6 is selfs kleiner as 1/2!'],
  qs: [
    Q(`Work out: ${F(1, 2)} + ${F(3, 8)}.${like[0]}` + bar(2, 1) + bar(8, 3), `Werk uit: ${F(1, 2)} + ${F(3, 8)}.${like[1]}` + bar(2, 1) + bar(8, 3), '7/8', 'K', ['Change 1/2 to eighths.', 'Verander 1/2 na agtstes.'], '1/2 = 4/8; 4/8 + 3/8 = 7/8'),
    Q('You want to add 1/3 and 1/6. To which denominator do you change 1/3?', 'Jy wil 1/3 en 1/6 bymekaartel. Na watter noemer verander jy 1/3?', 1, 'K', ['One denominator is a multiple of the other.', 'Een noemer is \'n veelvoud van die ander.'], ['6 is a multiple of 3: 1/3 = 2/6', '6 is \'n veelvoud van 3: 1/3 = 2/6'], ['3', '6', '9', '36']),
    sum(F(2, 5) + ' + ' + F(3, 10), '7/10', 'R', ['5 × 2 = 10', '5 × 2 = 10'], '2/5 = 4/10; 4/10 + 3/10 = 7/10'),
    sum(F(1, 2) + ' + ' + F(5, 12), '11/12', 'R', ['2 × 6 = 12', '2 × 6 = 12'], '1/2 = 6/12; 6/12 + 5/12 = 11/12'),
    sum(F(7, 10) + ' + ' + F(23, 100), '93/100', 'R', ['Change 7/10 to hundredths.', 'Verander 7/10 na honderdstes.'], '7/10 = 70/100; 70/100 + 23/100 = 93/100'),
    sum(F(3, 4) + ' + ' + F(5, 8), '1 3/8', 'C', ['The answer is bigger than 1. 8/8 make one whole.', 'Die antwoord is groter as 1. 8/8 maak een hele.'], '3/4 = 6/8; 6/8 + 5/8 = 11/8 = 1 3/8', ['11/8'], 1),
    Q('Lebo says 1/3 + 1/6 = 2/9. What is the right answer?', 'Lebo sê 1/3 + 1/6 = 2/9. Wat is die regte antwoord?', 2, 'C', ['Change 1/3 to sixths.', 'Verander 1/3 na sesdes.'], '1/3 = 2/6; 2/6 + 1/6 = 3/6', ['2/6', '1/18', '3/6', '2/18']),
    Q('Zanele walks 2/5 km to the shop, 3/10 km to the library and 1/10 km home. How far does Zanele walk altogether, in km?' + like[0], 'Zanele loop 2/5 km winkel toe, 3/10 km biblioteek toe en 1/10 km huis toe. Hoe ver loop Zanele altesaam, in km?' + like[1], '8/10', 'P', ['Change 2/5 to tenths. Then add all three.', 'Verander 2/5 na tiendes. Tel dan al drie op.'], '2/5 = 4/10; 4/10 + 3/10 + 1/10 = 8/10', undefined, ['4/5', '8/10 km', '4/5 km'])
  ],
  wb: [
    ['Add.', 'Tel op.', [['1/5 + 7/10', null, 2, '9/10', '2/10 + 7/10 = 9/10'], ['1/3 + 4/9', null, 2, '7/9', '3/9 + 4/9 = 7/9'], ['3/4 + 7/12', null, 3, '1 4/12 = 1 1/3', '9/12 + 7/12 = 16/12'], ['9/100 + 3/10', null, 2, '39/100', '9/100 + 30/100 = 39/100']]],
    ['Draw a bar with 10 equal parts. Use it to show that 1/2 + 2/5 = 9/10.', 'Teken \'n balk met 10 gelyke dele. Gebruik dit om te wys dat 1/2 + 2/5 = 9/10.', [['', '', 3, '5/10 + 4/10 = 9/10', 'Shade 5 parts in one colour and 4 parts in another colour.', 'Kleur 5 dele in een kleur en 4 dele in \'n ander kleur in.']]],
    ['A garden is planted with 3/8 spinach, 1/4 carrots and 1/4 beans. What fraction of the garden is planted?', '\'n Tuin word beplant met 3/8 spinasie, 1/4 wortels en 1/4 bone. Watter breuk van die tuin is beplant?', [['', '', 3, '7/8', '3/8 + 2/8 + 2/8 = 7/8']]]
  ]
}));

/* ───────────── 502 Subtracting fractions ───────────── */
T.push(topic({
  id: 502, name: ['Subtracting fractions', 'Breuke aftrek'], full: ['Subtracting fractions with related denominators', 'Breuke met verwante noemers aftrek'],
  sticker: 'water',
  intro: ['A water tank is 7/8 full. Your family uses 1/4 of a tank. How full is it now? To take away, the parts must again be <strong>the same size</strong>.',
    '\'n Watertenk is 7/8 vol. Jou gesin gebruik 1/4 van \'n tenk. Hoe vol is dit nou? Om weg te neem, moet die dele weer <strong>ewe groot</strong> wees.'],
  def: [[['Same denominator, then take away', `Change the fractions to the same denominator. Then subtract the numerators.<br>${F(7, 8)} − ${F(1, 4)} = ${F(7, 8)} − ${F(2, 8)} = ${F(5, 8)}.` + bar(8, 7) + bar(8, 5)],
    ['Dieselfde noemer, neem dan weg', `Verander die breuke na dieselfde noemer. Trek dan die tellers af.<br>${F(7, 8)} − ${F(1, 4)} = ${F(7, 8)} − ${F(2, 8)} = ${F(5, 8)}.` + bar(8, 7) + bar(8, 5)]]],
  ex: [[['Subtract from one whole', [`Work out 1 − 3/10 − 1/5.`, `One whole is ${F(10, 10)} and ${F(1, 5)} = ${F(2, 10)}`, `${F(10, 10)} − ${F(3, 10)} − ${F(2, 10)} = ${F(5, 10)}`, `${F(5, 10)} is the same as ${F(1, 2)}.`]],
    ['Trek van een hele af', [`Werk 1 − 3/10 − 1/5 uit.`, `Een hele is ${F(10, 10)} en ${F(1, 5)} = ${F(2, 10)}`, `${F(10, 10)} − ${F(3, 10)} − ${F(2, 10)} = ${F(5, 10)}`, `${F(5, 10)} is dieselfde as ${F(1, 2)}.`]]],
    [['Find the missing fraction', [`${F(7, 10)} − □ = ${F(1, 5)}. Write both fractions in tenths: ${F(1, 5)} = ${F(2, 10)}.`, 'What must you take away from 7 tenths to leave 2 tenths? <span class="math">7 − 2 = 5</span> tenths.', `□ = ${F(5, 10)} = ${F(1, 2)}. Check: ${F(7, 10)} − ${F(5, 10)} = ${F(2, 10)} ✓`]],
    ['Vind die ontbrekende breuk', [`${F(7, 10)} − □ = ${F(1, 5)}. Skryf albei breuke in tiendes: ${F(1, 5)} = ${F(2, 10)}.`, 'Wat moet jy van 7 tiendes wegneem sodat 2 tiendes oorbly? <span class="math">7 − 2 = 5</span> tiendes.', `□ = ${F(5, 10)} = ${F(1, 2)}. Toets: ${F(7, 10)} − ${F(5, 10)} = ${F(2, 10)} ✓`]]]],
  title: ['Take It Away', 'Neem dit weg'],
  how: ['Line 1: change the fraction to the other denominator. Line 2: subtract. Crossed-out parts are taken away.', 'Reël 1: verander die breuk na die ander noemer. Reël 2: trek af. Dele met \'n rooi streep is weggeneem.'],
  mk: mk(false),
  L: {
    en: { ...EN, op: '−', ask: (D, b) => `${D} is a multiple of ${b}. Change to parts of size 1/${D} first.`, badAns: (a, b, D) => `Line 1 is right. Now subtract the numerators: ${a} − ${b}. The denominator stays ${D}.`, good: (a, b, r) => `Correct! ${a} − ${b} = ${r}.` },
    af: { ...AF, op: '−', ask: (D, b) => `${D} is 'n veelvoud van ${b}. Verander eers na dele van 1/${D}.`, badAns: (a, b, D) => `Reël 1 is reg. Trek nou die tellers af: ${a} − ${b}. Die noemer bly ${D}.`, good: (a, b, r) => `Reg! ${a} − ${b} = ${r}.` }
  },
  fn: S.same,
  tip: ['Check your answer by adding: 5/8 + 1/4 = 5/8 + 2/8 = 7/8. Correct!', 'Toets jou antwoord deur op te tel: 5/8 + 1/4 = 5/8 + 2/8 = 7/8. Reg!'],
  qs: [
    sum(F(7, 8) + ' − ' + F(1, 2) + bar(8, 7) + bar(2, 1), '3/8', 'K', ['Change 1/2 to eighths.', 'Verander 1/2 na agtstes.'], '1/2 = 4/8; 7/8 − 4/8 = 3/8'),
    Q('What is 1 − 3/7?', 'Wat is 1 − 3/7?', 0, 'K', ['One whole is 7/7.', 'Een hele is 7/7.'], '7/7 − 3/7 = 4/7', ['4/7', '2/7', '3/6', '1/7']),
    sum(F(9, 10) + ' − ' + F(2, 5), '5/10', 'R', ['2/5 = ?/10', '2/5 = ?/10'], '2/5 = 4/10; 9/10 − 4/10 = 5/10', ['1/2']),
    sum(F(5, 6) + ' − ' + F(1, 3), '3/6', 'R', ['1/3 = ?/6', '1/3 = ?/6'], '1/3 = 2/6; 5/6 − 2/6 = 3/6', ['1/2']),
    sum(F(83, 100) + ' − ' + F(3, 10), '53/100', 'R', ['Change 3/10 to hundredths.', 'Verander 3/10 na honderdstes.'], '3/10 = 30/100; 83/100 − 30/100 = 53/100'),
    sum(F(3, 4) + ' − ' + F(5, 12), '4/12', 'C', ['Change 3/4 to twelfths.', 'Verander 3/4 na twaalfdes.'], '3/4 = 9/12; 9/12 − 5/12 = 4/12', ['1/3', '2/6']),
    Q(`Which fraction belongs in the box? ${F(11, 12)} − □ = ${F(2, 3)}.` + like[0], `Watter breuk hoort in die blokkie? ${F(11, 12)} − □ = ${F(2, 3)}.` + like[1], '3/12', 'C', ['Change 2/3 to twelfths. How much must go away from 11/12?', 'Verander 2/3 na twaalfdes. Hoeveel moet van 11/12 weggaan?'], '2/3 = 8/12; 11/12 − 8/12 = 3/12', undefined, ['1/4']),
    Q('A tank is 9/10 full. On Monday 1/5 of a tank is used and on Tuesday 3/10 of a tank. What part of the tank is still full?' + like[0], '\'n Tenk is 9/10 vol. Op Maandag word 1/5 van \'n tenk gebruik en op Dinsdag 3/10 van \'n tenk. Watter deel van die tenk is nog vol?' + like[1], '4/10', 'P', ['Work in tenths and subtract twice.', 'Werk in tiendes en trek twee keer af.'], '1/5 = 2/10; 9/10 − 2/10 − 3/10 = 4/10', undefined, ['2/5'])
  ],
  wb: [
    ['Subtract.', 'Trek af.', [['7/10 − 1/2', null, 2, '2/10 = 1/5', '7/10 − 5/10 = 2/10'], ['8/9 − 2/3', null, 2, '2/9', '8/9 − 6/9 = 2/9'], ['1 − 5/8', null, 1, '3/8', '8/8 − 5/8 = 3/8'], ['9/10 − 47/100', null, 2, '43/100', '90/100 − 47/100 = 43/100']]],
    ['Write + or − in each box.', 'Skryf + of − in elke blokkie.', [['1/2 □ 1/4 = 3/4', null, 1, '+', '2/4 + 1/4 = 3/4'], ['5/6 □ 2/3 = 1/6', null, 1, '−', '5/6 − 4/6 = 1/6']]],
    ['Sipho has a ribbon of 9/10 m. He uses 2/5 m for a gift and 1/10 m for a card. How much ribbon is left?', 'Sipho het \'n lint van 9/10 m. Hy gebruik 2/5 m vir \'n geskenk en 1/10 m vir \'n kaartjie. Hoeveel lint bly oor?', [['', '', 3, '4/10 m = 2/5 m', '9/10 − 4/10 − 1/10 = 4/10']]]
  ]
}));

/* ───────────── 503 Adding mixed numbers ───────────── */
T.push(topic({
  id: 503, name: ['Adding mixed numbers', 'Gemengde getalle optel'], full: ['Adding mixed numbers', 'Gemengde getalle optel'],
  sticker: 'flour',
  intro: ['A recipe needs 1 3/4 cups of white flour and 2 5/8 cups of brown flour. How many cups is that altogether? Add <strong>the wholes and the parts</strong>.',
    '\'n Resep vra 1 3/4 koppies wit meel en 2 5/8 koppies bruin meel. Hoeveel koppies is dit altesaam? Tel <strong>die heles en die dele</strong> op.'],
  def: [[['Wholes, then parts', `A <strong>mixed number</strong> has a whole number and a fraction, like ${F(2, 5, 8)}.<br>Step 1: make the denominators the same.<br>Step 2: add the whole numbers. Add the fractions.<br>Step 3: if the parts make more than one whole, make a new whole.`],
    ['Heles en dan dele', `\'n <strong>Gemengde getal</strong> het \'n heelgetal en \'n breuk, soos ${F(2, 5, 8)}.<br>Stap 1: maak die noemers dieselfde.<br>Stap 2: tel die heelgetalle op. Tel die breuke op.<br>Stap 3: as die dele meer as een hele maak, maak \'n nuwe hele.`]]],
  ex: [[['Work out 1 3/4 + 2 5/8', [`${F(3, 4)} = ${F(6, 8)}`, `<span class="math">1 + 2 = 3</span> and ${F(6, 8)} + ${F(5, 8)} = ${F(11, 8)}`, `${F(11, 8)} = ${F(1, 3, 8)}`, `<span class="math">3</span> + ${F(1, 3, 8)} = ${F(4, 3, 8)} cups`]],
    ['Werk 1 3/4 + 2 5/8 uit', [`${F(3, 4)} = ${F(6, 8)}`, `<span class="math">1 + 2 = 3</span> en ${F(6, 8)} + ${F(5, 8)} = ${F(11, 8)}`, `${F(11, 8)} = ${F(1, 3, 8)}`, `<span class="math">3</span> + ${F(1, 3, 8)} = ${F(4, 3, 8)} koppies`]]]],
  title: ['Make a Whole', 'Maak \'n hele'],
  how: ['Line 1: make the denominators the same. Line 2: type the wholes and the parts of the answer.', 'Reël 1: maak die noemers dieselfde. Reël 2: tik die heles en die dele van die antwoord.'],
  mk: mk(true),
  L: {
    en: { ...EN, op: '+', ask: D => `Change both fractions to a denominator of ${D}.`, regroup: D => `The amount is right, but the parts make more than one whole. Change ${D}/${D} to 1 whole.`, badAdd: (w, p, m) => `The wholes make ${w}. The parts make ${p}${m ? ' = ' + m + ', so there is one more whole' : ''}.`, good: (a, b, r) => `Correct! ${a} + ${b} = ${r}.` },
    af: { ...AF, op: '+', ask: D => `Verander albei breuke na 'n noemer van ${D}.`, regroup: D => `Die hoeveelheid is reg, maar die dele maak meer as een hele. Verander ${D}/${D} na 1 hele.`, badAdd: (w, p, m) => `Die heles maak ${w}. Die dele maak ${p}${m ? ' = ' + m + ', so daar is nog een hele' : ''}.`, good: (a, b, r) => `Reg! ${a} + ${b} = ${r}.` }
  },
  fn: S.mixed,
  tip: ['Estimate first. 1 3/4 is almost 2 and 2 5/8 is a little more than 2 1/2, so the answer must be about 4 1/2.', 'Skat eers. 1 3/4 is amper 2 en 2 5/8 is effens meer as 2 1/2, so die antwoord moet omtrent 4 1/2 wees.'],
  qs: [
    sum(F(2, 1, 5) + ' + ' + F(3, 2, 5), '5 3/5', 'K', ['Add the wholes. Then add the fifths.', 'Tel die heles op. Tel dan die vyfdes op.'], '2 + 3 = 5; 1/5 + 2/5 = 3/5; 5 + 3/5 = 5 3/5', ['28/5'], 1),
    Q('Which number is the same as 7/4?', 'Watter getal is dieselfde as 7/4?', 3, 'K', ['4/4 make one whole.', '4/4 maak een hele.'], '7/4 = 4/4 + 3/4 = 1 3/4', ['1 1/4', '3 1/4', '7 1/4', '1 3/4']),
    sum(F(1, 1, 4) + ' + ' + F(2, 3, 8), '3 5/8', 'R', ['1/4 = ?/8', '1/4 = ?/8'], '1/4 = 2/8; 1 + 2 = 3; 2/8 + 3/8 = 5/8; 3 + 5/8 = 3 5/8', ['29/8'], 1),
    sum(F(2, 3, 5) + ' + ' + F(3, 4, 5), '6 2/5', 'R', ['3/5 + 4/5 is more than one whole.', '3/5 + 4/5 is meer as een hele.'], '2 + 3 = 5; 3/5 + 4/5 = 7/5 = 1 2/5; 5 + 1 2/5 = 6 2/5', ['32/5', '5 7/5'], 1),
    sum(F(3, 3, 10) + ' + ' + F(2, 41, 100), '5 71/100', 'R', ['3/10 = ?/100', '3/10 = ?/100'], '3/10 = 30/100; 3 + 2 = 5; 30/100 + 41/100 = 71/100; 5 + 71/100 = 5 71/100', undefined, 1),
    sum(F(1, 2, 3) + ' + ' + F(2, 5, 6), '4 3/6', 'C', ['Work in sixths. The sixths make more than one whole.', 'Werk in sesdes. Die sesdes maak meer as een hele.'], '2/3 = 4/6; 4/6 + 5/6 = 9/6 = 1 3/6; 1 + 2 + 1 3/6 = 4 3/6', ['4 1/2', '27/6', '9/2', '3 9/6'], 1),
    sum(F(4, 1, 2) + ' + ' + F(1, 7, 10), '6 2/10', 'C', ['Work in tenths.', 'Werk in tiendes.'], '1/2 = 5/10; 5/10 + 7/10 = 12/10 = 1 2/10; 4 + 1 + 1 2/10 = 6 2/10', ['6 1/5', '62/10', '31/5', '5 12/10'], 1),
    Q('Three parcels weigh 1 1/2 kg, 2 3/8 kg and 1 3/4 kg. What is the total mass in kg?' + likeM[0], 'Drie pakkies weeg 1 1/2 kg, 2 3/8 kg en 1 3/4 kg. Wat is die totale massa in kg?' + likeM[1], '5 5/8', 'P', ['Change all the parts to eighths.', 'Verander al die dele na agtstes.'], '1/2 = 4/8; 3/4 = 6/8; 4/8 + 3/8 + 6/8 = 13/8 = 1 5/8; 1 + 2 + 1 + 1 5/8 = 5 5/8', undefined, ['45/8', '5 5/8 kg'])
  ],
  wb: [
    ['Write as a mixed number.', 'Skryf as \'n gemengde getal.', [['11/5', null, 1, '2 1/5', '10/5 + 1/5 = 2 1/5'], ['17/6', null, 1, '2 5/6', '12/6 + 5/6 = 2 5/6']]],
    ['Add.', 'Tel op.', [['3 1/6 + 1 2/3', null, 3, '4 5/6', '1/6 + 4/6 = 5/6'], ['2 7/8 + 2 3/4', null, 3, '5 5/8', '7/8 + 6/8 = 13/8 = 1 5/8'], ['1 1/2 + 3 9/10', null, 3, '5 4/10 = 5 2/5', '5/10 + 9/10 = 14/10 = 1 4/10']]],
    ['Anna runs 4 1/5 km on Saturday and 3 9/10 km on Sunday. How far does she run altogether?', 'Anna hardloop 4 1/5 km op Saterdag en 3 9/10 km op Sondag. Hoe ver hardloop sy altesaam?', [['', '', 3, '8 1/10 km', '2/10 + 9/10 = 11/10 = 1 1/10; 4 + 3 + 1 1/10 = 8 1/10']]]
  ]
}));

/* ───────────── 504 Subtracting mixed numbers ───────────── */
T.push(topic({
  id: 504, name: ['Subtracting mixed numbers', 'Gemengde getalle aftrek'], full: ['Subtracting mixed numbers, and problems', 'Gemengde getalle aftrek, en probleme'],
  sticker: 'copper-wire',
  intro: ['An electrician has 5 1/4 m of wire and uses 2 5/8 m. There are not enough eighths to take away 5. So we <strong>break one whole</strong> into eighths.',
    '\'n Elektrisiën het 5 1/4 m draad en gebruik 2 5/8 m. Daar is nie genoeg agtstes om 5 weg te neem nie. So ons <strong>breek een hele op</strong> in agtstes.'],
  def: [[['Break a whole', `Make the denominators the same. If the first fraction is too small, take 1 whole and break it into parts.<br>${F(5, 2, 8)} = ${F(4, 10, 8)}, because 1 whole = ${F(8, 8)} and ${F(8, 8)} + ${F(2, 8)} = ${F(10, 8)}.`],
    ['Breek \'n hele op', `Maak die noemers dieselfde. As die eerste breuk te klein is, neem 1 hele en breek dit op in dele.<br>${F(5, 2, 8)} = ${F(4, 10, 8)}, want 1 hele = ${F(8, 8)} en ${F(8, 8)} + ${F(2, 8)} = ${F(10, 8)}.`]]],
  ex: [[['Work out 5 1/4 − 2 5/8', [`${F(5, 1, 4)} = ${F(5, 2, 8)}`, `${F(2, 8)} is smaller than ${F(5, 8)}. Break a whole: ${F(5, 2, 8)} = ${F(4, 10, 8)}`, `<span class="math">4 − 2 = 2</span> and ${F(10, 8)} − ${F(5, 8)} = ${F(5, 8)}`, `The answer is ${F(2, 5, 8)} m.`]],
    ['Werk 5 1/4 − 2 5/8 uit', [`${F(5, 1, 4)} = ${F(5, 2, 8)}`, `${F(2, 8)} is kleiner as ${F(5, 8)}. Breek \'n hele op: ${F(5, 2, 8)} = ${F(4, 10, 8)}`, `<span class="math">4 − 2 = 2</span> en ${F(10, 8)} − ${F(5, 8)} = ${F(5, 8)}`, `Die antwoord is ${F(2, 5, 8)} m.`]]],
    [['Subtract from a whole number: 4 − 1 3/8', [`The 4 has no eighths, so break one whole into eighths: 4 = 3${F(8, 8)}.`, `Wholes: <span class="math">3 − 1 = 2</span>. Parts: ${F(8, 8)} − ${F(3, 8)} = ${F(5, 8)}.`, `The answer is 2${F(5, 8)}.`]],
    ['Trek van \'n heelgetal af: 4 − 1 3/8', [`Die 4 het geen agtstes nie, so breek een hele in agtstes: 4 = 3${F(8, 8)}.`, `Heles: <span class="math">3 − 1 = 2</span>. Dele: ${F(8, 8)} − ${F(3, 8)} = ${F(5, 8)}.`, `Die antwoord is 2${F(5, 8)}.`]]]],
  title: ['Break a Whole', 'Breek \'n hele op'],
  how: ['Line 1: make the denominators the same. Line 2: type the wholes and the parts that are left.', 'Reël 1: maak die noemers dieselfde. Reël 2: tik die heles en die dele wat oorbly.'],
  mk: mk(true),
  L: {
    en: { ...EN, op: '−', ask: D => `Change both fractions to a denominator of ${D}. Are there enough parts to take away?`, regroup: D => `The amount is right, but change ${D}/${D} to 1 whole.`, broke: (a, b) => `There are not enough parts. Break a whole: ${a} = ${b}. Now subtract.`, badSub: (w, p) => `Subtract the wholes: ${w}. Then subtract the numerators: ${p}.`, good: (a, b, r) => `Correct! ${a} − ${b} = ${r}.` },
    af: { ...AF, op: '−', ask: D => `Verander albei breuke na 'n noemer van ${D}. Is daar genoeg dele om weg te neem?`, regroup: D => `Die hoeveelheid is reg, maar verander ${D}/${D} na 1 hele.`, broke: (a, b) => `Daar is nie genoeg dele nie. Breek 'n hele op: ${a} = ${b}. Trek nou af.`, badSub: (w, p) => `Trek die heles af: ${w}. Trek dan die tellers af: ${p}.`, good: (a, b, r) => `Reg! ${a} − ${b} = ${r}.` }
  },
  fn: S.mixed,
  tip: ['Do not swap the fractions to make it easy. In 5 2/8 − 2 5/8 you may not work out 5/8 − 2/8. Break a whole instead.', 'Moenie die breuke omruil om dit maklik te maak nie. In 5 2/8 − 2 5/8 mag jy nie 5/8 − 2/8 uitwerk nie. Breek eerder \'n hele op.'],
  qs: [
    sum(F(5, 4, 7) + ' − ' + F(2, 1, 7), '3 3/7', 'K', ['Subtract the wholes. Then subtract the sevenths.', 'Trek die heles af. Trek dan die sewendes af.'], '5 − 2 = 3; 4/7 − 1/7 = 3/7; 3 + 3/7 = 3 3/7', ['24/7'], 1),
    Q('We break one whole of 4 1/3 into thirds. What do we get?', 'Ons breek een hele van 4 1/3 op in derdes. Wat kry ons?', 1, 'K', ['1 whole = 3/3', '1 hele = 3/3'], '4 1/3 = 3 + 3/3 + 1/3 = 3 4/3', ['3 1/3', '3 4/3', '4 4/3', '3 2/3']),
    sum(F(4, 5, 6) + ' − ' + F(1, 1, 3), '3 3/6', 'R', ['1/3 = ?/6', '1/3 = ?/6'], '1/3 = 2/6; 4 − 1 = 3; 5/6 − 2/6 = 3/6; 3 + 3/6 = 3 3/6', ['3 1/2', '21/6', '7/2'], 1),
    sum('3 − ' + F(1, 2, 5), '1 3/5', 'R', ['3 = 2 5/5', '3 = 2 5/5'], '3 = 2 5/5; 2 − 1 = 1; 5/5 − 2/5 = 3/5; 1 + 3/5 = 1 3/5', ['8/5'], 1),
    sum(F(6, 3, 5) + ' − ' + F(2, 4, 5), '3 4/5', 'R', ['3/5 is smaller than 4/5. Break one whole.', '3/5 is kleiner as 4/5. Breek een hele op.'], '6 3/5 = 5 8/5; 5 − 2 = 3; 8/5 − 4/5 = 4/5; 3 + 4/5 = 3 4/5', ['19/5'], 1),
    sum(F(5, 1, 6) + ' − ' + F(2, 7, 12), '2 7/12', 'C', ['Work in twelfths. Then break one whole.', 'Werk in twaalfdes. Breek dan een hele op.'], '5 1/6 = 5 2/12 = 4 14/12; 4 − 2 = 2; 14/12 − 7/12 = 7/12; 2 + 7/12 = 2 7/12', ['31/12'], 1),
    sum(F(7, 1, 10) + ' − ' + F(3, 1, 2), '3 6/10', 'C', ['Work in tenths. Then break one whole.', 'Werk in tiendes. Breek dan een hele op.'], '3 1/2 = 3 5/10; 7 1/10 = 6 11/10; 6 − 3 = 3; 11/10 − 5/10 = 6/10; 3 + 6/10 = 3 6/10', ['3 3/5', '36/10', '18/5'], 1),
    Q('A rope is 8 m long. Pieces of 2 3/4 m and 1 5/8 m are cut off. How many metres are left?' + likeM[0], '\'n Tou is 8 m lank. Stukke van 2 3/4 m en 1 5/8 m word afgesny. Hoeveel meter bly oor?' + likeM[1], '3 5/8', 'P', ['First add the two pieces.', 'Tel eers die twee stukke op.'], '2 3/4 = 2 6/8; 2 6/8 + 1 5/8 = 4 3/8; 8 − 4 3/8 = 7 8/8 − 4 3/8 = 3 5/8', undefined, ['29/8', '3 5/8 m'])
  ],
  wb: [
    ['Subtract.', 'Trek af.', [['7 9/10 − 4 2/5', null, 3, '3 5/10 = 3 1/2', '9/10 − 4/10 = 5/10'], ['4 1/8 − 1 1/2', null, 3, '2 5/8', '3 9/8 − 1 4/8 = 2 5/8'], ['6 − 2 3/4', null, 2, '3 1/4', '5 4/4 − 2 3/4 = 3 1/4']]],
    ['Find the missing number. □ + 1 1/3 = 4 1/6', 'Vind die ontbrekende getal. □ + 1 1/3 = 4 1/6', [['', '', 3, '2 5/6', '4 1/6 − 1 1/3 = 3 7/6 − 1 2/6 = 2 5/6']]],
    ['A jug holds 3 1/2 litres. Musa pours out 1 3/4 litres and then 5/8 of a litre. How much is left?', '\'n Beker hou 3 1/2 liter. Musa skink 1 3/4 liter uit en dan 5/8 van \'n liter. Hoeveel bly oor?', [['', '', 4, '1 1/8 ℓ', '1 6/8 + 5/8 = 2 3/8; 3 4/8 − 2 3/8 = 1 1/8']]]
  ]
}));

writeChapter(5, { en: 'Adding and Subtracting Fractions', af: 'Breuke Optel en Aftrek' }, T, process.argv[2]);
