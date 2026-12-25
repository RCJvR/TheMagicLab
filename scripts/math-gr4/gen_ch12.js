// Grade 4 Math Magician, Chapter 12: Patterns and input–output (one bilingual source).
// Run: node scripts/math-gr4/gen_ch12.js   (writes math-magician/gr4/ch12.js, ch12.af.js, ch12.help.js)
// CAPS Patterns and functions (Term 4): 2.1 numeric and geometric patterns, 2.2 input and output values.
// Notes on the CAPS draft:
//   - Example c) "1 ; 2 ; 4 ; …" has two good rules with only three terms: doubling (next 8, 16, 32) or gaps growing by one
//     (next 7, 11, 16). The lesson uses it to show why a rule must be written down, and practice questions always give enough
//     numbers (at least four) for one rule only.
//   - The draft's picture pattern (own-words example c) and its input–output examples lost their diagrams in the text; they are
//     replaced by matchstick, dot and tile patterns and by drawn flow diagrams.
//   - "Not limited to constant difference or ratio": lesson 2 covers doubling/halving, × 3, adding the two numbers before
//     (1 ; 1 ; 2 ; 3 ; 5) and gaps that grow by one. No negative numbers or decimals; halving stops at whole numbers.
//   - The draft lists one 2-week topic plus input–output; it is taught as four lessons: constant-difference sequences, other
//     number patterns, geometric patterns, and input and output (verbal rules and flow diagrams).
//   - Typed lists ("24; 20; 16") are checked in order; the checker accepts ; or , between numbers.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch12.js');
const T = [];
const same = s => [[s], [s]];

/* ───────────── Figures ───────────── */
const pat = (kind, ns, lang) => S.patRow(kind, ns, kind === 'dot' ? 32 : 36, lang === 'en' ? 'Pattern' : 'Patroon');
const flow = (ins, ops, outs, lang) => S.flowSVG(ins, ops, outs, lang === 'en' ? ['input', 'output'] : ['invoer', 'uitvoer']);
// A sequence in big type, the way CAPS writes it.
const seq = (a, more) => `<div style="text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em">${a.join(' ; ')}${more === false ? '' : ' ; …'}</div>`;
const tbl = rows => `<table style="border-collapse:collapse;margin:12px auto;font-size:18px">${rows.map((r, i) => `<tr>${r.map((c, j) => `<td style="padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);${i === 0 || j === 0 ? 'font-weight:800' : ''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;

/* ───────────── 1201 Number sequences ───────────── */
T.push({
  id: 1201, name: { en: 'Number sequences', af: 'Getalrye' }, full: { en: 'Number sequences: add or subtract the same number', af: 'Getalrye: tel dieselfde getal by of trek dit af' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { aria: 'A number sequence', ask: 'Choose + or − and set the number, then tap Try my rule.',
      yes: (o, s, a, b, c) => 'Your rule works! The rule is <b>' + o + ' ' + s + '</b> each time, so the next three numbers are <b>' + a + ' ; ' + b + ' ; ' + c + '</b>.',
      no: (x, o, s, got, want) => 'Not this rule: ' + x + ' ' + o + ' ' + s + ' = ' + got + ', but the next number is ' + want + '. Look at how much the numbers change, and try again.' }
      : { aria: "'n Getalry", ask: 'Kies + of − en stel die getal, en tik dan Toets my reël.',
        yes: (o, s, a, b, c) => 'Jou reël werk! Die reël is elke keer <b>' + o + ' ' + s + '</b>, so die volgende drie getalle is <b>' + a + ' ; ' + b + ' ; ' + c + '</b>.',
        no: (x, o, s, got, want) => 'Nie hierdie reël nie: ' + x + ' ' + o + ' ' + s + ' = ' + got + ', maar die volgende getal is ' + want + '. Kyk hoeveel die getalle verander en probeer weer.' };
    const m = `<h4>🎮 ${en ? 'Rule Finder' : 'Reëlvinder'}</h4><p class="how">${en ? 'Find the rule that makes the sequence. When your rule works, the next three numbers appear.' : 'Vind die reël wat die getalry maak. As jou reël werk, verskyn die volgende drie getalle.'}</p><div class="g4-stage" data-k="stage"></div><div class="g4-row"><button class="g4-btn ghost" data-k="plus" style="font-size:24px;min-width:46px;padding:6px 10px">+</button><button class="g4-btn ghost" data-k="minus" style="font-size:24px;min-width:46px;padding:6px 10px">−</button><button class="g4-btn ghost" data-k="down" aria-label="${en ? 'smaller' : 'kleiner'}">◀</button><span class="g4-big" data-k="rule" style="min-width:56px;text-align:center"></span><button class="g4-btn ghost" data-k="up" aria-label="${en ? 'bigger' : 'groter'}">▶</button></div><div class="g4-row"><button class="g4-btn" data-k="try">${en ? 'Try my rule' : 'Toets my reël'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('snail', 'A <strong>sequence</strong> is a list of numbers that follow a <strong>rule</strong>. Find the rule and you can find any number in the list.') +
      def('Constant difference', 'In many sequences we <strong>add</strong> or <strong>subtract</strong> the same number every time. Find it by working out how much each number changes: the change from one number to the next is the same all along.') +
      ex('Write the next 3 numbers and the rule', ['4 ; 7 ; 10 ; … Each number is 3 more than the one before: 7 − 4 = 3 and 10 − 7 = 3.', 'Rule: <strong>add 3</strong>. Next: 10 + 3 = <strong>13</strong>, then <strong>16</strong>, then <strong>19</strong>.', '36 ; 32 ; 28 ; … The numbers get smaller by 4. Rule: <strong>subtract 4</strong>. Next: <strong>24 ; 20 ; 16</strong>.']) +
      ex('Describe the rule in your own words', ['3 ; 6 ; 9 ; … "Add 3 each time." You can also say: "These are the multiples of 3", or "count in 3s".', '11 ; 22 ; 33 ; … "Add 11 each time", or "the multiples of 11".', 'Always check your rule with EVERY number you are given, not only the first two.']) +
      sim('g4-s1201', S.s1201, L, m) + tip('Write the change between each pair of numbers above the sequence (+3, +3, +3). If the changes are all the same, the rule is to add (or subtract) that number.')
      : hero('snail', "'n <strong>Getalry</strong> is 'n lys getalle wat 'n <strong>reël</strong> volg. Vind die reël en jy kan enige getal in die lys vind.") +
      def('Konstante verskil', 'In baie getalrye <strong>tel</strong> ons elke keer dieselfde getal <strong>by</strong> of <strong>trek</strong> dit <strong>af</strong>. Vind dit deur uit te werk hoeveel elke getal verander: die verandering van een getal na die volgende is deurgaans dieselfde.') +
      ex('Skryf die volgende 3 getalle en die reël', ['4 ; 7 ; 10 ; … Elke getal is 3 meer as die een voor dit: 7 − 4 = 3 en 10 − 7 = 3.', 'Reël: <strong>tel 3 by</strong>. Volgende: 10 + 3 = <strong>13</strong>, dan <strong>16</strong>, dan <strong>19</strong>.', '36 ; 32 ; 28 ; … Die getalle word 4 kleiner. Reël: <strong>trek 4 af</strong>. Volgende: <strong>24 ; 20 ; 16</strong>.']) +
      ex('Beskryf die reël in jou eie woorde', ['3 ; 6 ; 9 ; … "Tel elke keer 3 by." Jy kan ook sê: "Dit is die veelvoude van 3", of "tel in 3\'e".', '11 ; 22 ; 33 ; … "Tel elke keer 11 by", of "die veelvoude van 11".', 'Toets jou reël altyd met ELKE getal wat gegee is, nie net die eerste twee nie.']) +
      sim('g4-s1201', S.s1201, L, m) + tip('Skryf die verandering tussen elke paar getalle bo die getalry (+3, +3, +3). As die veranderings almal dieselfde is, is die reël om daardie getal by te tel (of af te trek).');
  },
  qs: [
    { en: 'What is the next number?' + seq([5, 9, 13]), af: 'Wat is die volgende getal?' + seq([5, 9, 13]), a: '17', lv: 'K', h: ['How much bigger is each number?', 'Hoeveel groter is elke getal?'], s: [['The rule is add 4: 13 + 4 = 17'], ['Die reël is tel 4 by: 13 + 4 = 17']] },
    { en: 'Write the next three numbers. (Type them like 5; 6; 7.)' + seq([58, 53, 48]), af: 'Skryf die volgende drie getalle. (Tik hulle soos 5; 6; 7.)' + seq([58, 53, 48]), a: '43; 38; 33', lv: 'R', h: ['The numbers get smaller by the same amount.', 'Die getalle word elke keer ewe veel kleiner.'], s: [['Rule: subtract 5', '48 − 5 = 43, 43 − 5 = 38, 38 − 5 = 33'], ['Reël: trek 5 af', '48 − 5 = 43, 43 − 5 = 38, 38 − 5 = 33']] },
    { en: 'Which rule describes this sequence?' + seq([3, 6, 9, 12]), af: 'Watter reël beskryf hierdie getalry?' + seq([3, 6, 9, 12]), o: [['add 6', 'add 3', 'multiply by 3', 'subtract 3'], ['tel 6 by', 'tel 3 by', 'maal met 3', 'trek 3 af']], a: 1, lv: 'K', h: ['Check the change between each pair of numbers.', 'Kyk na die verandering tussen elke paar getalle.'], s: [['6 − 3 = 3, 9 − 6 = 3, 12 − 9 = 3: add 3'], ['6 − 3 = 3, 9 − 6 = 3, 12 − 9 = 3: tel 3 by']] },
    { en: 'Write the next three numbers. (Type them like 5; 6; 7.)' + seq([12, 24, 36]), af: 'Skryf die volgende drie getalle. (Tik hulle soos 5; 6; 7.)' + seq([12, 24, 36]), a: '48; 60; 72', lv: 'R', h: ['These are multiples of 12.', 'Dit is veelvoude van 12.'], s: [['Rule: add 12', '36 + 12 = 48, 48 + 12 = 60, 60 + 12 = 72'], ['Reël: tel 12 by', '36 + 12 = 48, 48 + 12 = 60, 60 + 12 = 72']] },
    { en: 'What is the next number?' + seq([100, 93, 86]), af: 'Wat is die volgende getal?' + seq([100, 93, 86]), a: '79', lv: 'R', h: ['How much smaller is each number?', 'Hoeveel kleiner is elke getal?'], s: [['Rule: subtract 7', '86 − 7 = 79'], ['Reël: trek 7 af', '86 − 7 = 79']] },
    { en: 'What is the missing number?<div style="text-align:center;font-size:26px;font-weight:900;margin:12px 0">8 ; __ ; 20 ; 26</div>', af: 'Wat is die ontbrekende getal?<div style="text-align:center;font-size:26px;font-weight:900;margin:12px 0">8 ; __ ; 20 ; 26</div>', a: '14', lv: 'C', h: ['Use 20 and 26 to find the rule first.', 'Gebruik eers 20 en 26 om die reël te vind.'], s: [['26 − 20 = 6, so the rule is add 6', '8 + 6 = 14 (and 14 + 6 = 20 ✓)'], ['26 − 20 = 6, so die reël is tel 6 by', '8 + 6 = 14 (en 14 + 6 = 20 ✓)']] },
    { en: 'The sequence 5 ; 10 ; 15 ; 20 ; … carries on. What is the 10th number?' + seq([5, 10, 15, 20]), af: 'Die getalry 5 ; 10 ; 15 ; 20 ; … gaan aan. Wat is die 10de getal?' + seq([5, 10, 15, 20]), a: '50', lv: 'C', h: ['These are the multiples of 5: the 1st number is 1 × 5.', 'Dit is die veelvoude van 5: die 1ste getal is 1 × 5.'], s: [['The 10th number is 10 × 5 = 50'], ['Die 10de getal is 10 × 5 = 50']] },
    { en: 'Lebo has R20 in her money box. She adds R5 every week. How much money is in the box after 6 weeks?', af: 'Lebo het R20 in haar spaarbussie. Sy sit elke week R5 by. Hoeveel geld is ná 6 weke in die bussie?', a: 'R50', lv: 'P', h: ['Write the sequence: R20 ; R25 ; R30 ; …', 'Skryf die getalry: R20 ; R25 ; R30 ; …'], s: [['R20 ; R25 ; R30 ; R35 ; R40 ; R45 ; R50', 'or: R20 + 6 × R5 = R50'], ['R20 ; R25 ; R30 ; R35 ; R40 ; R45 ; R50', 'of: R20 + 6 × R5 = R50']] }
  ],
  wb: {
    en: [{ t: 'Write the next three numbers in each sequence and write the rule you used.', p: ['4 ; 7 ; 10 ; …', '36 ; 32 ; 28 ; …', '15 ; 30 ; 45 ; …', '250 ; 240 ; 230 ; …'], m: [2, 2, 2, 2] },
      { t: 'Describe the rule of each sequence in your own words.', p: ['3 ; 6 ; 9 ; …', '11 ; 22 ; 33 ; …'], m: [1, 1] },
      { t: 'Fill in the missing numbers.', p: ['7 ; 12 ; __ ; 22 ; __', '90 ; __ ; 72 ; 63 ; __'], m: [2, 2] }],
    af: [{ t: 'Skryf die volgende drie getalle in elke getalry en skryf die reël wat jy gebruik het.', p: ['4 ; 7 ; 10 ; …', '36 ; 32 ; 28 ; …', '15 ; 30 ; 45 ; …', '250 ; 240 ; 230 ; …'], m: [2, 2, 2, 2] },
      { t: 'Beskryf die reël van elke getalry in jou eie woorde.', p: ['3 ; 6 ; 9 ; …', '11 ; 22 ; 33 ; …'], m: [1, 1] },
      { t: 'Vul die ontbrekende getalle in.', p: ['7 ; 12 ; __ ; 22 ; __', '90 ; __ ; 72 ; 63 ; __'], m: [2, 2] }],
    ans: [['13 ; 16 ; 19', 'add 3', 'tel 3 by'], ['24 ; 20 ; 16', 'subtract 4', 'trek 4 af'], ['60 ; 75 ; 90', 'add 15', 'tel 15 by'], ['220 ; 210 ; 200', 'subtract 10', 'trek 10 af'],
      ['+ 3', 'add 3 each time (multiples of 3)', 'tel elke keer 3 by (veelvoude van 3)'], ['+ 11', 'add 11 each time (multiples of 11)', 'tel elke keer 11 by (veelvoude van 11)'],
      ['17 ; 27', 'rule: add 5', 'reël: tel 5 by'], ['81 ; 54', 'rule: subtract 9', 'reël: trek 9 af']]
  }
});

/* ───────────── 1202 Other number patterns ───────────── */
T.push({
  id: 1202, name: { en: 'Other number patterns', af: 'Ander getalpatrone' }, full: { en: 'Other number patterns: doubling, growing gaps and more', af: 'Ander getalpatrone: verdubbel, groeiende gapings en meer' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { aria: 'A number pattern', ask: 'Which number comes next? Tap Show the gaps if you need a clue.', right: 'Correct!', tryAgain: v => v + ' does not fit. Look at the gaps, or try multiplying.',
      why: (t, p, l, n) => t === 'dbl' ? 'Each number is double the one before: ' + l + ' × 2 = ' + n + '.' : t === 'half' ? 'Each number is half of the one before: ' + l + ' ÷ 2 = ' + n + '.' : t === 'tri3' ? 'Each number is 3 times the one before: ' + l + ' × 3 = ' + n + '.' : t === 'fib' ? 'Add the two numbers before: ' + p + ' + ' + l + ' = ' + n + '.' : 'The gaps grow by 1 each time. The last gap was ' + (l - p) + ', so add ' + (l - p + 1) + ': ' + l + ' + ' + (l - p + 1) + ' = ' + n + '.' }
      : { aria: "'n Getalpatroon", ask: 'Watter getal kom volgende? Tik Wys die gapings as jy \'n leidraad nodig het.', right: 'Reg!', tryAgain: v => v + ' pas nie. Kyk na die gapings, of probeer maal.',
        why: (t, p, l, n) => t === 'dbl' ? 'Elke getal is die dubbel van die een voor dit: ' + l + ' × 2 = ' + n + '.' : t === 'half' ? 'Elke getal is die helfte van die een voor dit: ' + l + ' ÷ 2 = ' + n + '.' : t === 'tri3' ? 'Elke getal is 3 keer die een voor dit: ' + l + ' × 3 = ' + n + '.' : t === 'fib' ? 'Tel die twee getalle voor dit bymekaar: ' + p + ' + ' + l + ' = ' + n + '.' : 'Die gapings word elke keer 1 groter. Die laaste gaping was ' + (l - p) + ', so tel ' + (l - p + 1) + ' by: ' + l + ' + ' + (l - p + 1) + ' = ' + n + '.' };
    const m = `<h4>🎮 ${en ? 'Pattern Detective' : 'Patroonspeurder'}</h4><p class="how">${en ? 'These patterns do not add the same number each time. Find the next number.' : 'Hierdie patrone tel nie elke keer dieselfde getal by nie. Vind die volgende getal.'}</p><div class="g4-stage" data-k="stage"></div><div class="g4-row" data-k="opts"></div><div class="g4-row"><button class="g4-btn ghost" data-k="gaps" aria-pressed="false">${en ? 'Show the gaps' : 'Wys die gapings'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('rabbit', 'Not every pattern adds the same number. Some numbers <strong>double</strong>, some gaps <strong>grow</strong>, and some numbers are made from the numbers before them.') +
      def('Look for the rule', 'First look at the <strong>gaps</strong> (differences) between the numbers. If the gaps are not the same, check whether each number is <strong>double</strong> (or 3 times) the one before, whether the gaps <strong>grow</strong> in a pattern, or whether each number is the <strong>sum of the two before</strong>.') +
      ex('Four kinds of patterns', ['1 ; 2 ; 4 ; 8 ; … each number is <strong>doubled</strong>: next 16, 32, 64.', '1 ; 2 ; 4 ; 7 ; 11 ; … the gaps are 1, 2, 3, 4: they <strong>grow by 1</strong>. Next gap 5: 11 + 5 = 16.', '1 ; 1 ; 2 ; 3 ; 5 ; … <strong>add the two numbers before</strong>: 3 + 5 = 8, then 5 + 8 = 13.', '64 ; 32 ; 16 ; … each number is <strong>halved</strong>: next 8, 4, 2.']) +
      ex('Why we write the rule', ['1 ; 2 ; 4 ; … could be doubling (next 8) OR gaps growing by 1 (next 7).', 'With only three numbers, both rules fit. So always write down the rule you used.', 'With more numbers you can tell: 1 ; 2 ; 4 ; 8 is doubling, and 1 ; 2 ; 4 ; 7 has growing gaps.']) +
      sim('g4-s1202', S.s1202, L, m) + tip('Gaps all the same: add or subtract. Gaps doubling too: the numbers double. Gaps growing by 1: add one more each time.')
      : hero('rabbit', "Nie elke patroon tel dieselfde getal by nie. Party getalle <strong>verdubbel</strong>, party gapings <strong>groei</strong>, en party getalle word uit die getalle voor hulle gemaak.") +
      def('Soek die reël', 'Kyk eers na die <strong>gapings</strong> (verskille) tussen die getalle. As die gapings nie dieselfde is nie, kyk of elke getal die <strong>dubbel</strong> (of 3 keer) van die een voor dit is, of die gapings in \'n patroon <strong>groei</strong>, of of elke getal die <strong>som van die twee voor dit</strong> is.') +
      ex('Vier soorte patrone', ['1 ; 2 ; 4 ; 8 ; … elke getal word <strong>verdubbel</strong>: volgende 16, 32, 64.', '1 ; 2 ; 4 ; 7 ; 11 ; … die gapings is 1, 2, 3, 4: hulle <strong>groei met 1</strong>. Volgende gaping 5: 11 + 5 = 16.', '1 ; 1 ; 2 ; 3 ; 5 ; … <strong>tel die twee getalle voor dit bymekaar</strong>: 3 + 5 = 8, dan 5 + 8 = 13.', '64 ; 32 ; 16 ; … elke getal word <strong>gehalveer</strong>: volgende 8, 4, 2.']) +
      ex('Hoekom ons die reël skryf', ['1 ; 2 ; 4 ; … kan verdubbel wees (volgende 8) OF gapings wat met 1 groei (volgende 7).', 'Met net drie getalle pas albei reëls. Skryf dus altyd die reël neer wat jy gebruik het.', 'Met meer getalle kan jy sien: 1 ; 2 ; 4 ; 8 verdubbel, en 1 ; 2 ; 4 ; 7 het groeiende gapings.']) +
      sim('g4-s1202', S.s1202, L, m) + tip('Gapings almal dieselfde: tel by of trek af. Gapings verdubbel ook: die getalle verdubbel. Gapings groei met 1: tel elke keer een meer by.');
  },
  qs: [
    { en: 'What is the next number?' + seq([5, 10, 20, 40]), af: 'Wat is die volgende getal?' + seq([5, 10, 20, 40]), a: '80', lv: 'R', h: ['Compare each number with the one before it.', 'Vergelyk elke getal met die een voor dit.'], s: [['Each number is doubled: 40 × 2 = 80'], ['Elke getal word verdubbel: 40 × 2 = 80']] },
    { en: 'What is the next number?' + seq([2, 2, 4, 6, 10]), af: 'Wat is die volgende getal?' + seq([2, 2, 4, 6, 10]), a: '16', lv: 'C', h: ['Add the two numbers before.', 'Tel die twee getalle voor dit bymekaar.'], s: same('6 + 10 = 16') },
    { en: 'What is the next number?' + seq([5, 6, 8, 11, 15]), af: 'Wat is die volgende getal?' + seq([5, 6, 8, 11, 15]), a: '20', lv: 'C', h: ['Write down the gaps: +1, +2, +3, …', 'Skryf die gapings neer: +1, +2, +3, …'], s: [['Gaps: 1, 2, 3, 4, so the next gap is 5', '15 + 5 = 20'], ['Gapings: 1, 2, 3, 4, so die volgende gaping is 5', '15 + 5 = 20']] },
    { en: 'What is the next number?' + seq([80, 40, 20]), af: 'Wat is die volgende getal?' + seq([80, 40, 20]), a: '10', lv: 'R', h: ['Each number is half of the one before.', 'Elke getal is die helfte van die een voor dit.'], s: same('20 ÷ 2 = 10') },
    { en: 'Which rule describes this pattern?' + seq([2, 6, 18, 54]), af: 'Watter reël beskryf hierdie patroon?' + seq([2, 6, 18, 54]), o: [['add 4', 'add 12', 'multiply by 3', 'multiply by 2'], ['tel 4 by', 'tel 12 by', 'maal met 3', 'maal met 2']], a: 2, lv: 'C', h: ['The gaps are not the same. Try multiplying.', 'Die gapings is nie dieselfde nie. Probeer maal.'], s: [['2 × 3 = 6, 6 × 3 = 18, 18 × 3 = 54'], ['2 × 3 = 6, 6 × 3 = 18, 18 × 3 = 54']] },
    { en: 'What is the next number?' + seq([3, 4, 6, 9, 13]), af: 'Wat is die volgende getal?' + seq([3, 4, 6, 9, 13]), a: '18', lv: 'C', h: ['Look at the gaps between the numbers.', 'Kyk na die gapings tussen die getalle.'], s: [['Gaps: 1, 2, 3, 4, so the next gap is 5', '13 + 5 = 18'], ['Gapings: 1, 2, 3, 4, so die volgende gaping is 5', '13 + 5 = 18']] },
    { en: 'Which sequence follows the rule "double the number each time"?', af: 'Watter getalry volg die reël "verdubbel die getal elke keer"?', o: [['3 ; 6 ; 9 ; 12', '3 ; 5 ; 7 ; 9', '3 ; 4 ; 6 ; 9', '3 ; 6 ; 12 ; 24'], ['3 ; 6 ; 9 ; 12', '3 ; 5 ; 7 ; 9', '3 ; 4 ; 6 ; 9', '3 ; 6 ; 12 ; 24']], a: 3, lv: 'K', h: ['Double means × 2.', 'Verdubbel beteken × 2.'], s: same('3 × 2 = 6, 6 × 2 = 12, 12 × 2 = 24') },
    { en: 'On day 1, one learner knows a secret. Every day, each learner who knows it tells one new learner, so the number who know doubles. How many learners know the secret on day 6?', af: "Op dag 1 ken een leerder 'n geheim. Elke dag vertel elke leerder wat dit ken een nuwe leerder, so die getal wat dit ken verdubbel. Hoeveel leerders ken die geheim op dag 6?", a: '32', lv: 'P', h: ['Write the pattern: day 1 → 1, day 2 → 2, day 3 → 4 …', 'Skryf die patroon: dag 1 → 1, dag 2 → 2, dag 3 → 4 …'], s: [['1 ; 2 ; 4 ; 8 ; 16 ; 32', 'Day 6: 32 learners'], ['1 ; 2 ; 4 ; 8 ; 16 ; 32', 'Dag 6: 32 leerders']] }
  ],
  wb: {
    en: [{ t: 'Write the next three numbers in each pattern and write the rule you used.', p: ['1 ; 2 ; 4 ; 8 ; …', '1 ; 1 ; 2 ; 3 ; 5 ; …', '1 ; 2 ; 4 ; 7 ; 11 ; …', '96 ; 48 ; 24 ; …'], m: [2, 2, 2, 2] },
      { t: 'The pattern starts 1 ; 2 ; 4 ; …', p: ['Write the next number if the rule is "double the number".', 'Write the next number if the rule is "the gaps grow by 1".'], m: [1, 1] },
      { t: 'Make your own pattern.', p: ['Write a pattern of 5 numbers where the gaps grow by 2 each time. Start at 5.'], m: [2] }],
    af: [{ t: 'Skryf die volgende drie getalle in elke patroon en skryf die reël wat jy gebruik het.', p: ['1 ; 2 ; 4 ; 8 ; …', '1 ; 1 ; 2 ; 3 ; 5 ; …', '1 ; 2 ; 4 ; 7 ; 11 ; …', '96 ; 48 ; 24 ; …'], m: [2, 2, 2, 2] },
      { t: 'Die patroon begin 1 ; 2 ; 4 ; …', p: ['Skryf die volgende getal as die reël "verdubbel die getal" is.', 'Skryf die volgende getal as die reël "die gapings groei met 1" is.'], m: [1, 1] },
      { t: 'Maak jou eie patroon.', p: ['Skryf \'n patroon van 5 getalle waar die gapings elke keer met 2 groei. Begin by 5.'], m: [2] }],
    ans: [['16 ; 32 ; 64', 'double each time', 'verdubbel elke keer'], ['8 ; 13 ; 21', 'add the two numbers before', 'tel die twee getalle voor dit bymekaar'], ['16 ; 22 ; 29', 'gaps grow by 1: +5, +6, +7', 'gapings groei met 1: +5, +6, +7'], ['12 ; 6 ; 3', 'halve each time', 'halveer elke keer'],
      ['8', '4 × 2', '4 × 2'], ['7', '4 + 3', '4 + 3'],
      ['5 ; 7 ; 11 ; 17 ; 25', 'e.g. gaps 2, 4, 6, 8 (other starting gaps are fine if they grow by 2)', 'bv. gapings 2, 4, 6, 8 (ander begingapings is reg as hulle met 2 groei)']]
  }
});

/* ───────────── 1203 Geometric patterns ───────────── */
T.push({
  id: 1203, name: { en: 'Geometric patterns', af: 'Meetkundige patrone' }, full: { en: 'Geometric patterns: matchsticks, dots and tiles', af: 'Meetkundige patrone: vuurhoutjies, kolletjies en teëls' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { pat: S.patRow, patW: 'Pattern', counts: (k, s) => (k === 'sq' || k === 'tri' ? 'Matchsticks: ' : k === 'dot' ? 'Dots: ' : 'Tiles: ') + s,
      goal: (k, n) => 'How many ' + (k === 'sq' || k === 'tri' ? 'matchsticks' : k === 'dot' ? 'dots' : 'tiles') + ' are in <b>pattern ' + n + '</b>?', ask: 'Find the rule, or build more patterns and count. Type your answer and tap Check.', built: n => 'Pattern ' + n + ' is built. Count it, and look at how much it grew.', empty: 'Type a number first.',
      yes: (k, n, c) => 'Correct! Pattern ' + n + ' has ' + c + '. ' + (k === 'sq' ? 'Each new square needs 3 more matchsticks: 4 ; 7 ; 10 ; 13 ; …' : k === 'tri' ? 'Each new triangle needs 2 more matchsticks: 3 ; 5 ; 7 ; 9 ; …' : k === 'dot' ? 'Pattern ' + n + ' is a square of ' + n + ' rows of ' + n + ' dots: ' + n + ' × ' + n + ' = ' + c + '.' : 'Each pattern adds one tile to each arm: 3 ; 5 ; 7 ; 9 ; …'),
      no: (k, v) => v + ' is not right. ' + (k === 'sq' ? 'Look at how many matchsticks each new square adds.' : k === 'tri' ? 'Look at how many matchsticks each new triangle adds.' : k === 'dot' ? 'How many rows and how many dots in each row?' : 'How many tiles does each new pattern add?') + ' Tap Build the next pattern to check.' }
      : { pat: S.patRow, patW: 'Patroon', counts: (k, s) => (k === 'sq' || k === 'tri' ? 'Vuurhoutjies: ' : k === 'dot' ? 'Kolletjies: ' : 'Teëls: ') + s,
        goal: (k, n) => 'Hoeveel ' + (k === 'sq' || k === 'tri' ? 'vuurhoutjies' : k === 'dot' ? 'kolletjies' : 'teëls') + ' is in <b>patroon ' + n + '</b>?', ask: 'Vind die reël, of bou meer patrone en tel. Tik jou antwoord en tik Toets.', built: n => 'Patroon ' + n + ' is gebou. Tel dit, en kyk hoeveel dit gegroei het.', empty: 'Tik eers \'n getal.',
        yes: (k, n, c) => 'Reg! Patroon ' + n + ' het ' + c + '. ' + (k === 'sq' ? 'Elke nuwe vierkant het 3 vuurhoutjies meer nodig: 4 ; 7 ; 10 ; 13 ; …' : k === 'tri' ? 'Elke nuwe driehoek het 2 vuurhoutjies meer nodig: 3 ; 5 ; 7 ; 9 ; …' : k === 'dot' ? 'Patroon ' + n + ' is \'n vierkant van ' + n + ' rye van ' + n + ' kolletjies: ' + n + ' × ' + n + ' = ' + c + '.' : 'Elke patroon voeg een teël by elke arm: 3 ; 5 ; 7 ; 9 ; …'),
        no: (k, v) => v + ' is nie reg nie. ' + (k === 'sq' ? 'Kyk hoeveel vuurhoutjies elke nuwe vierkant byvoeg.' : k === 'tri' ? 'Kyk hoeveel vuurhoutjies elke nuwe driehoek byvoeg.' : k === 'dot' ? 'Hoeveel rye en hoeveel kolletjies in elke ry?' : 'Hoeveel teëls voeg elke nuwe patroon by?') + ' Tik Bou die volgende patroon om te kyk.' };
    const m = `<h4>🎮 ${en ? 'Pattern Builder' : 'Patroonbouer'}</h4><p class="how">${en ? 'Predict how big a later pattern will be. Build the next pattern to check your thinking.' : 'Voorspel hoe groot \'n latere patroon sal wees. Bou die volgende patroon om jou denke te toets.'}</p><div data-k="goal" style="font-size:19px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div data-k="count" style="font-size:17px;font-weight:700"></div><div class="g4-row"><button class="g4-btn ghost" data-k="build">${en ? 'Build the next pattern' : 'Bou die volgende patroon'}</button></div><div class="g4-row"><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${en ? 'Answer' : 'Antwoord'}"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('bee', 'Patterns can be made of shapes too. Count the parts of each picture and a number pattern appears.') +
      def('Geometric pattern', 'In a <strong>geometric pattern</strong> each picture grows by the same rule. Count the matchsticks, dots or tiles in each picture, write the numbers in a <strong>table</strong>, and look for the rule.') + pat('sq', [1, 2, 3], lang) +
      ex('Squares of matchsticks', ['Pattern 1 has 4 matchsticks, pattern 2 has 7, pattern 3 has 10.', 'Each new square shares one side, so it needs only <strong>3 more</strong> matchsticks.' + tbl([['Pattern', '1', '2', '3', '4', '5'], ['Matchsticks', '4', '7', '10', '13', '16']]), 'Rule in words: "Start with 4 and add 3 for every new square."']) +
      ex('Squares of dots', ['Pattern 1: 1 dot. Pattern 2: 2 rows of 2 = 4 dots. Pattern 3: 3 rows of 3 = 9 dots.' + pat('dot', [1, 2, 3, 4], lang), 'The gaps are 3, 5, 7: they grow by 2 each time.', 'Pattern 5 has 5 rows of 5 dots: 5 × 5 = <strong>25</strong>.']) +
      ex('A pattern far ahead, and working back', ['Squares of matchsticks start with 4, and each new pattern adds 3. How many matchsticks are in pattern 15?', 'From pattern 1 to pattern 15 there are 14 steps: 14 × 3 = 42. Then 4 + 42 = <strong>46</strong> matchsticks.', 'Which pattern has 34 matchsticks? Take away the first 4: 34 − 4 = 30. Then 30 ÷ 3 = 10 steps after pattern 1, so it is <strong>pattern 11</strong>.']) +
      sim('g4-s1203', S.s1203, L, m) + tip('Make a table: pattern number in the top row, the count in the bottom row. Then look at how much the count grows from one pattern to the next.')
      : hero('bee', 'Patrone kan ook van vorms gemaak word. Tel die dele van elke prent en \'n getalpatroon verskyn.') +
      def('Meetkundige patroon', "In 'n <strong>meetkundige patroon</strong> groei elke prent volgens dieselfde reël. Tel die vuurhoutjies, kolletjies of teëls in elke prent, skryf die getalle in 'n <strong>tabel</strong>, en soek die reël.") + pat('sq', [1, 2, 3], lang) +
      ex('Vierkante van vuurhoutjies', ['Patroon 1 het 4 vuurhoutjies, patroon 2 het 7, patroon 3 het 10.', 'Elke nuwe vierkant deel een sy, so dit het net <strong>3 meer</strong> vuurhoutjies nodig.' + tbl([['Patroon', '1', '2', '3', '4', '5'], ['Vuurhoutjies', '4', '7', '10', '13', '16']]), 'Reël in woorde: "Begin met 4 en tel 3 by vir elke nuwe vierkant."']) +
      ex('Vierkante van kolletjies', ['Patroon 1: 1 kolletjie. Patroon 2: 2 rye van 2 = 4 kolletjies. Patroon 3: 3 rye van 3 = 9 kolletjies.' + pat('dot', [1, 2, 3, 4], lang), 'Die gapings is 3, 5, 7: hulle groei elke keer met 2.', 'Patroon 5 het 5 rye van 5 kolletjies: 5 × 5 = <strong>25</strong>.']) +
      ex('\'n Patroon ver vorentoe, en terugwerk', ['Vierkante van vuurhoutjies begin met 4, en elke nuwe patroon voeg 3 by. Hoeveel vuurhoutjies is in patroon 15?', 'Van patroon 1 tot patroon 15 is daar 14 stappe: 14 × 3 = 42. Dan is dit 4 + 42 = <strong>46</strong> vuurhoutjies.', 'Watter patroon het 34 vuurhoutjies? Trek die eerste 4 af: 34 − 4 = 30. Dan is dit 30 ÷ 3 = 10 stappe ná patroon 1, so dit is <strong>patroon 11</strong>.']) +
      sim('g4-s1203', S.s1203, L, m) + tip("Maak 'n tabel: patroonnommer in die boonste ry, die getal in die onderste ry. Kyk dan hoeveel die getal van een patroon na die volgende groei.");
  },
  qs: [
    { en: 'How many matchsticks are in pattern 6?', af: 'Hoeveel vuurhoutjies is in patroon 6?', a: '19', lv: 'R', h: ['Each new square adds 3 matchsticks.', 'Elke nuwe vierkant voeg 3 vuurhoutjies by.'], s: same('4 ; 7 ; 10 ; 13 ; 16 ; 19') },
    { en: 'How many matchsticks are in pattern 4?', af: 'Hoeveel vuurhoutjies is in patroon 4?', a: '9', lv: 'R', h: ['Each new triangle adds 2 matchsticks.', 'Elke nuwe driehoek voeg 2 vuurhoutjies by.'], s: same('3 ; 5 ; 7 ; 9') },
    { en: 'How many dots are in pattern 6?', af: 'Hoeveel kolletjies is in patroon 6?', a: '36', lv: 'C', h: ['Pattern 3 is 3 rows of 3 dots.', 'Patroon 3 is 3 rye van 3 kolletjies.'], s: [['Pattern 6 is 6 rows of 6 dots: 6 × 6 = 36'], ['Patroon 6 is 6 rye van 6 kolletjies: 6 × 6 = 36']] },
    { en: 'How many tiles are in pattern 5?', af: 'Hoeveel teëls is in patroon 5?', a: '11', lv: 'C', h: ['Each pattern adds one tile to each arm: 2 more tiles.', 'Elke patroon voeg een teël by elke arm: 2 teëls meer.'], s: same('3 ; 5 ; 7 ; 9 ; 11') },
    { en: 'Which sentence describes this pattern?', af: 'Watter sin beskryf hierdie patroon?', o: [['Add 4 matchsticks each time.', 'Add 3 matchsticks each time.', 'Double the matchsticks each time.', 'Add 1 matchstick each time.'], ['Tel elke keer 4 vuurhoutjies by.', 'Tel elke keer 3 vuurhoutjies by.', 'Verdubbel die vuurhoutjies elke keer.', 'Tel elke keer 1 vuurhoutjie by.']], a: 1, lv: 'K', h: ['Count the matchsticks in patterns 1, 2 and 3.', 'Tel die vuurhoutjies in patrone 1, 2 en 3.'], s: same('4 → 7 → 10: +3, +3') },
    { en: 'Look at the table. How many tiles are in pattern 10?' + tbl([['Pattern', '1', '2', '3', '4'], ['Tiles', '3', '5', '7', '9']]), af: 'Kyk na die tabel. Hoeveel teëls is in patroon 10?' + tbl([['Patroon', '1', '2', '3', '4'], ['Teëls', '3', '5', '7', '9']]), a: '21', lv: 'C', h: ['The tiles go up by 2 for each pattern. Pattern 4 has 9.', 'Die teëls word 2 meer vir elke patroon. Patroon 4 het 9.'], s: [['From pattern 4 to pattern 10 is 6 more patterns.', '9 + 6 × 2 = 9 + 12 = 21'], ['Van patroon 4 tot patroon 10 is 6 patrone meer.', '9 + 6 × 2 = 9 + 12 = 21']] },
    { en: 'Pattern 10 of the matchstick squares: how many matchsticks?', af: 'Patroon 10 van die vuurhoutjievierkante: hoeveel vuurhoutjies?', a: '31', lv: 'C', h: ['Start with 4 and add 3 for every new square.', 'Begin met 4 en tel 3 by vir elke nuwe vierkant.'], s: [['Pattern 10 has 9 more squares than pattern 1.', '4 + 9 × 3 = 4 + 27 = 31'], ['Patroon 10 het 9 vierkante meer as patroon 1.', '4 + 9 × 3 = 4 + 27 = 31']] },
    { en: 'Sam uses 22 matchsticks to make one of these patterns. Which pattern number did he make?', af: 'Sam gebruik 22 vuurhoutjies om een van hierdie patrone te maak. Watter patroonnommer het hy gemaak?', a: '7', lv: 'P', h: ['Continue the sequence 4 ; 7 ; 10 ; … until you reach 22.', 'Gaan aan met die getalry 4 ; 7 ; 10 ; … tot jy by 22 kom.'], s: [['4 ; 7 ; 10 ; 13 ; 16 ; 19 ; 22', '22 is the 7th number: pattern 7'], ['4 ; 7 ; 10 ; 13 ; 16 ; 19 ; 22', '22 is die 7de getal: patroon 7']] }
  ],
  wb: {
    en: [{ t: 'Look at the matchstick pattern.', p: ['Draw pattern 4.', 'How many matchsticks are in pattern 5?', 'Describe the rule in your own words.'], m: [2, 1, 2] },
      { t: 'Look at the dot pattern. Copy and complete the table: pattern 1 to 5.', p: ['How many dots are in pattern 5?', 'How many dots are in pattern 7?'], m: [2, 1] },
      { t: 'Look at the triangle pattern.', p: ['How many matchsticks are in pattern 5?', 'How many matchsticks are in pattern 10?'], m: [1, 2] }],
    af: [{ t: 'Kyk na die vuurhoutjiepatroon.', p: ['Teken patroon 4.', 'Hoeveel vuurhoutjies is in patroon 5?', 'Beskryf die reël in jou eie woorde.'], m: [2, 1, 2] },
      { t: 'Kyk na die kolletjiepatroon. Teken die tabel oor en voltooi dit: patroon 1 tot 5.', p: ['Hoeveel kolletjies is in patroon 5?', 'Hoeveel kolletjies is in patroon 7?'], m: [2, 1] },
      { t: 'Kyk na die driehoekpatroon.', p: ['Hoeveel vuurhoutjies is in patroon 5?', 'Hoeveel vuurhoutjies is in patroon 10?'], m: [1, 2] }],
    ans: [['—', '4 squares in a row, 13 matchsticks', '4 vierkante in \'n ry, 13 vuurhoutjies'], ['16', '4 ; 7 ; 10 ; 13 ; 16', '4 ; 7 ; 10 ; 13 ; 16'], ['+ 3', 'start with 4 and add 3 for each new square', 'begin met 4 en tel 3 by vir elke nuwe vierkant'],
      ['25', '1 ; 4 ; 9 ; 16 ; 25', '1 ; 4 ; 9 ; 16 ; 25'], ['49', '7 × 7', '7 × 7'],
      ['11', '3 ; 5 ; 7 ; 9 ; 11', '3 ; 5 ; 7 ; 9 ; 11'], ['21', '3 + 9 × 2', '3 + 9 × 2']]
  }
});
// Pattern figures depend on the language ("Pattern"/"Patroon"), so they are added here.
(function () {
  const t = T[2], add = (q, k, ns) => { q.en += pat(k, ns, 'en'); q.af += pat(k, ns, 'af'); };
  add(t.qs[0], 'sq', [1, 2, 3]); add(t.qs[1], 'tri', [1, 2, 3]); add(t.qs[2], 'dot', [1, 2, 3]); add(t.qs[3], 'L', [1, 2, 3]); add(t.qs[4], 'sq', [1, 2, 3]); add(t.qs[6], 'sq', [1, 2, 3]); add(t.qs[7], 'sq', [1, 2, 3]);
  [['sq', [1, 2, 3]], ['dot', [1, 2, 3]], ['tri', [1, 2, 3]]].forEach(([k, ns], i) => { t.wb.en[i].t += pat(k, ns, 'en'); t.wb.af[i].t += pat(k, ns, 'af'); });
})();

/* ───────────── 1204 Input and output ───────────── */
T.push({
  id: 1204, name: { en: 'Input and output', af: 'Invoer en uitvoer' }, full: { en: 'Input and output: rules and flow diagrams', af: 'Invoer en uitvoer: reëls en vloeidiagramme' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { inW: 'input', outW: 'output', goalFlow: 'Work out the output for each input.', goalMyst: 'Mystery machine! Feed it numbers and find its rule.', askFlow: 'Type the outputs, then tap Check.', askMyst: 'Tap at least two input numbers to see what comes out, then choose the rule.', feedMe: 'Tap an input number below.', which: 'The rule is:', feedFirst: 'Feed the machine at least two numbers first, so you can test the rule.',
      yesFlow: 'All correct! Each input went through the rule to make its output.', noFlow: 'Check the red boxes. For example:',
      yesMyst: r => 'Yes! The rule is <b>' + r + '</b>. It works for every input you tried.', noMyst: (r, v, got, want) => 'Not that one: the rule ' + r + ' turns ' + v + ' into ' + got + ', but the machine turned ' + v + ' into ' + want + '.', notSure: r => 'The rule ' + r + ' fits the numbers you tried, but it is not the machine\'s rule. Feed it another number to test it.' }
      : { inW: 'invoer', outW: 'uitvoer', goalFlow: 'Werk die uitvoer vir elke invoer uit.', goalMyst: 'Geheime masjien! Voer dit getalle en vind sy reël.', askFlow: 'Tik die uitvoere, en tik dan Toets.', askMyst: 'Tik op minstens twee invoergetalle om te sien wat uitkom, en kies dan die reël.', feedMe: "Tik op 'n invoergetal hieronder.", which: 'Die reël is:', feedFirst: 'Voer eers minstens twee getalle in die masjien, sodat jy die reël kan toets.',
        yesFlow: 'Alles reg! Elke invoer het deur die reël gegaan om sy uitvoer te maak.', noFlow: 'Kyk na die rooi blokke. Byvoorbeeld:',
        yesMyst: r => 'Ja! Die reël is <b>' + r + '</b>. Dit werk vir elke invoer wat jy probeer het.', noMyst: (r, v, got, want) => 'Nie daardie een nie: die reël ' + r + " maak van " + v + " 'n " + got + ", maar die masjien het van " + v + " 'n " + want + ' gemaak.', notSure: r => 'Die reël ' + r + ' pas by die getalle wat jy probeer het, maar dit is nie die masjien se reël nie. Voer nog \'n getal in om dit te toets.' };
    const m = `<h4>🎮 ${en ? 'Function Machine' : 'Funksiemasjien'}</h4><p class="how">${en ? 'Numbers go in, the rule works on them, and new numbers come out.' : 'Getalle gaan in, die reël werk op hulle, en nuwe getalle kom uit.'}</p><div data-k="goal" style="font-size:19px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div class="g4-row" data-k="feed"></div><div class="g4-row" data-k="pick"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('robot', 'A number machine follows a <strong>rule</strong>. A number goes <strong>in</strong> (the input), the rule works on it, and a new number comes <strong>out</strong> (the output).') +
      def('Input, rule, output', 'The <strong>input</strong> is the number that goes in. The <strong>rule</strong> tells you what to do to it. The <strong>output</strong> is the answer that comes out. A <strong>flow diagram</strong> shows this with arrows.') + flow([2, 5, 8], ['× 3'], [6, 15, 24], lang) +
      ex('A rule in words', ['Rule: "Add 5 to the input."', 'Input 7: 7 + 5 = <strong>12</strong>. Input 20: 20 + 5 = <strong>25</strong>.', 'Input 0: 0 + 5 = <strong>5</strong>.']) +
      ex('A flow diagram with two steps', ['Do the steps in order: first × 2, then + 1.' + flow([3, 5, 10], ['× 2', '+ 1'], ['?', '?', '?'], lang), 'Input 3: 3 × 2 = 6, then 6 + 1 = <strong>7</strong>.', 'Input 5: 5 × 2 = 10, 10 + 1 = <strong>11</strong>. Input 10: 10 × 2 = 20, 20 + 1 = <strong>21</strong>.']) +
      ex('Find the rule', ['Inputs 2, 3, 4 give outputs 10, 15, 20.', 'Try a rule on the first pair: 2 × 5 = 10. Does it work for the others? 3 × 5 = 15 ✓, 4 × 5 = 20 ✓', 'The rule is <strong>× 5</strong>. (Add 8 also turns 2 into 10, but 3 + 8 = 11, not 15, so it does not work.)']) +
      ex('Backwards through the machine', ['The rule is × 6 and the output is 42. Undo the rule: 42 ÷ 6 = 7, so the input was <strong>7</strong>.', 'With two steps, undo the last step first.' + flow(['?'], ['× 2', '+ 1'], [19], lang), 'Undo + 1: 19 − 1 = 18. Undo × 2: 18 ÷ 2 = 9. The input was <strong>9</strong>.']) +
      sim('g4-s1204', S.s1204, L, m) + tip('Test a rule with every input–output pair. A rule that works for only one pair is not the rule.')
      : hero('robot', "'n Getalmasjien volg 'n <strong>reël</strong>. 'n Getal gaan <strong>in</strong> (die invoer), die reël werk daarop, en 'n nuwe getal kom <strong>uit</strong> (die uitvoer).") +
      def('Invoer, reël, uitvoer', "Die <strong>invoer</strong> is die getal wat ingaan. Die <strong>reël</strong> sê wat jy daarmee moet doen. Die <strong>uitvoer</strong> is die antwoord wat uitkom. 'n <strong>Vloeidiagram</strong> wys dit met pyle.") + flow([2, 5, 8], ['× 3'], [6, 15, 24], lang) +
      ex("'n Reël in woorde", ['Reël: "Tel 5 by die invoer."', 'Invoer 7: 7 + 5 = <strong>12</strong>. Invoer 20: 20 + 5 = <strong>25</strong>.', 'Invoer 0: 0 + 5 = <strong>5</strong>.']) +
      ex("'n Vloeidiagram met twee stappe", ['Doen die stappe in volgorde: eers × 2, dan + 1.' + flow([3, 5, 10], ['× 2', '+ 1'], ['?', '?', '?'], lang), 'Invoer 3: 3 × 2 = 6, dan 6 + 1 = <strong>7</strong>.', 'Invoer 5: 5 × 2 = 10, 10 + 1 = <strong>11</strong>. Invoer 10: 10 × 2 = 20, 20 + 1 = <strong>21</strong>.']) +
      ex('Vind die reël', ['Invoere 2, 3, 4 gee uitvoere 10, 15, 20.', "Probeer 'n reël op die eerste paar: 2 × 5 = 10. Werk dit vir die ander? 3 × 5 = 15 ✓, 4 × 5 = 20 ✓", 'Die reël is <strong>× 5</strong>. (Tel 8 by maak ook van 2 \'n 10, maar 3 + 8 = 11, nie 15 nie, so dit werk nie.)']) +
      ex('Agteruit deur die masjien', ['Die reël is × 6 en die uitvoer is 42. Maak die reël ongedaan: 42 ÷ 6 = 7, so die invoer was <strong>7</strong>.', 'Met twee stappe maak jy eers die laaste stap ongedaan.' + flow(['?'], ['× 2', '+ 1'], [19], lang), 'Maak + 1 ongedaan: 19 − 1 = 18. Maak × 2 ongedaan: 18 ÷ 2 = 9. Die invoer was <strong>9</strong>.']) +
      sim('g4-s1204', S.s1204, L, m) + tip("Toets 'n reël met elke invoer-uitvoer-paar. 'n Reël wat net vir een paar werk, is nie die reël nie.");
  },
  qs: [
    { en: 'The rule is "add 8". What is the output when the input is 6?', af: 'Die reël is "tel 8 by". Wat is die uitvoer as die invoer 6 is?', a: '14', lv: 'K', h: ['Do the rule to the input.', 'Doen die reël met die invoer.'], s: same('6 + 8 = 14') },
    { en: 'Write the three outputs in order. (Type them like 5; 6; 7.)', af: 'Skryf die drie uitvoere in volgorde. (Tik hulle soos 5; 6; 7.)', a: '6; 12; 18', lv: 'R', h: ['Multiply each input by 3.', 'Maal elke invoer met 3.'], s: same('2 × 3 = 6, 4 × 3 = 12, 6 × 3 = 18') },
    { en: 'What is the output?', af: 'Wat is die uitvoer?', a: '26', lv: 'R', h: ['First × 3, then + 2.', 'Eers × 3, dan + 2.'], s: same('8 × 3 = 24, 24 + 2 = 26') },
    { en: 'Which rule changes each input into its output?', af: 'Watter reël verander elke invoer in sy uitvoer?', o: [['multiply by 3', 'add 3', 'subtract 6', 'add 6'], ['maal met 3', 'tel 3 by', 'trek 6 af', 'tel 6 by']], a: 3, lv: 'C', h: ['Test the rule on every pair, not just the first.', 'Toets die reël op elke paar, nie net die eerste nie.'], s: [['3 × 3 = 9 works for 3, but 5 × 3 = 15, not 11.', '3 + 6 = 9, 5 + 6 = 11, 8 + 6 = 14: add 6'], ['3 × 3 = 9 werk vir 3, maar 5 × 3 = 15, nie 11 nie.', '3 + 6 = 9, 5 + 6 = 11, 8 + 6 = 14: tel 6 by']] },
    { en: 'The rule is "multiply by 4". The output is 20. What was the input?', af: 'Die reël is "maal met 4". Die uitvoer is 20. Wat was die invoer?', a: '5', lv: 'C', h: ['Work backwards: undo × 4 by dividing by 4.', 'Werk agteruit: maak × 4 ongedaan deur deur 4 te deel.'], s: [['20 ÷ 4 = 5', 'Check: 5 × 4 = 20 ✓'], ['20 ÷ 4 = 5', 'Toets: 5 × 4 = 20 ✓']] },
    { en: 'Write the three outputs in order. (Type them like 5; 6; 7.)', af: 'Skryf die drie uitvoere in volgorde. (Tik hulle soos 5; 6; 7.)', a: '6; 11; 20', lv: 'R', h: ['Subtract 4 from each input.', 'Trek 4 van elke invoer af.'], s: same('10 − 4 = 6, 15 − 4 = 11, 24 − 4 = 20') },
    { en: 'What is the output?', af: 'Wat is die uitvoer?', a: '55', lv: 'C', h: ['First × 10, then − 5.', 'Eers × 10, dan − 5.'], s: same('6 × 10 = 60, 60 − 5 = 55') },
    { en: 'A taxi trip costs R10 to get in plus R5 for every kilometre. The flow diagram shows the rule. How much does a 7 km trip cost?', af: "'n Taxirit kos R10 om in te klim plus R5 vir elke kilometer. Die vloeidiagram wys die reël. Hoeveel kos 'n rit van 7 km?", a: 'R45', lv: 'P', h: ['The input is the number of kilometres.', 'Die invoer is die aantal kilometers.'], s: [['7 × 5 = 35 (R35 for the kilometres)', '35 + 10 = 45: R45'], ['7 × 5 = 35 (R35 vir die kilometers)', '35 + 10 = 45: R45']] }
  ],
  wb: {
    en: [{ t: 'Copy and complete the flow diagram.', p: ['Write the four outputs.'], m: [4] },
      { t: 'Copy and complete the flow diagram.', p: ['Write the three outputs.'], m: [3] },
      { t: 'Find the rule.' + tbl([['input', '2', '3', '4', '6'], ['output', '10', '15', '20', '30']]), p: ['Write the rule.', 'What is the output when the input is 9?'], m: [1, 1] },
      { t: 'The rule is "multiply by 3 and then subtract 1".', p: ['What is the output when the input is 6?', 'What is the output when the input is 10?'], m: [1, 1] }],
    af: [{ t: 'Teken die vloeidiagram oor en voltooi dit.', p: ['Skryf die vier uitvoere.'], m: [4] },
      { t: 'Teken die vloeidiagram oor en voltooi dit.', p: ['Skryf die drie uitvoere.'], m: [3] },
      { t: 'Vind die reël.' + tbl([['invoer', '2', '3', '4', '6'], ['uitvoer', '10', '15', '20', '30']]), p: ['Skryf die reël.', 'Wat is die uitvoer as die invoer 9 is?'], m: [1, 1] },
      { t: 'Die reël is "maal met 3 en trek dan 1 af".', p: ['Wat is die uitvoer as die invoer 6 is?', 'Wat is die uitvoer as die invoer 10 is?'], m: [1, 1] }],
    ans: [['12 ; 20 ; 36 ; 48', '× 4', '× 4'], ['5 ; 11 ; 23', '× 2, then + 3', '× 2, dan + 3'],
      ['× 5', 'multiply by 5', 'maal met 5'], ['45', '9 × 5', '9 × 5'],
      ['17', '6 × 3 = 18, 18 − 1 = 17', '6 × 3 = 18, 18 − 1 = 17'], ['29', '10 × 3 = 30, 30 − 1 = 29', '10 × 3 = 30, 30 − 1 = 29']]
  }
});
// Flow diagrams carry "input/output" words, so they are added per language here.
(function () {
  const t = T[3], add = (o, lang, f) => { o[lang] += f(lang); };
  const F = [[1, l => flow([2, 4, 6], ['× 3'], ['?', '?', '?'], l)], [2, l => flow([8], ['× 3', '+ 2'], ['?'], l)], [3, l => flow([3, 5, 8], ['?'], [9, 11, 14], l)],
    [5, l => flow([10, 15, 24], ['− 4'], ['?', '?', '?'], l)], [6, l => flow([6], ['× 10', '− 5'], ['?'], l)], [7, l => flow([7], ['× 5', '+ 10'], ['?'], l)]];
  F.forEach(([i, f]) => { add(t.qs[i], 'en', f); add(t.qs[i], 'af', f); });
  const WB = [l => flow([3, 5, 9, 12], ['× 4'], ['?', '?', '?', '?'], l), l => flow([1, 4, 10], ['× 2', '+ 3'], ['?', '?', '?'], l)];
  WB.forEach((f, i) => { t.wb.en[i].t += f('en'); t.wb.af[i].t += f('af'); });
})();

writeChapter(12, { en: 'Patterns and Input-Output', af: 'Patrone en Invoer-Uitvoer' }, T, process.argv[2] || OUT_DEFAULT);
