// Grade 5 Math Magician, Chapter 14: Numeric and Geometric Patterns (one bilingual source).
// Run: node scripts/math-gr5/gen_ch14.js   (writes math-magician/gr5/ch14.js, ch14.af.js, ch14.help.js)
// CAPS 2011 Gr 5, 2.1 Numeric patterns and 2.2 Geometric patterns (T1–T4): sequences with a constant difference or ratio;
// describing rules in own words; input and output values and rules in flow diagrams; equivalent descriptions of the same
// rule (in words, a flow diagram or a number sentence); geometric patterns with a constant difference (matchsticks).
// No algebraic expressions: rules are given as "stage number × 3, plus 1" or as number sentences with □ and △.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch14.js');
const T = [];
const same = s => [[s], [s]];
const flow = (steps, inp, outp) => `<span style="display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0">${inp} → ${steps.map(s => `<span style="border:2px solid #f59e0b;border-radius:8px;padding:1px 7px">${s}</span>`).join(' → ')} → ${outp}</span>`;
const tbl = (r1, r2, h1, h2) => `<table style="border-collapse:collapse;margin:8px 0;font-size:17px"><tr><th style="padding:3px 8px;text-align:left">${h1}</th>${r1.map(v => `<td style="padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)">${v}</td>`).join('')}</tr><tr><th style="padding:3px 8px;text-align:left">${h2}</th>${r2.map(v => `<td style="padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)">${v}</td>`).join('')}</tr></table>`;

/* ───────────── 1401 Number sequences ───────────── */
T.push({
  id: 1401, name: { en: 'Number sequences', af: 'Getalrye' }, full: { en: 'Number sequences with a constant difference or ratio', af: "Getalrye met 'n konstante verskil of verhouding" },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { box: 'missing number', ask: 'Find the rule, then fill in the two missing numbers.', bad: 'Not yet. Find what happens from one number to the next, and check it works all the way along.', good: (k, n) => 'Correct! The rule is: ' + (k === 'add' ? 'add ' + n : k === 'sub' ? 'subtract ' + n : k === 'mul' ? 'multiply by ' + n : 'divide by ' + n) + '.' }
      : { box: 'ontbrekende getal', ask: 'Vind die reël, en vul dan die twee ontbrekende getalle in.', bad: 'Nog nie. Kyk wat van een getal na die volgende gebeur, en kontroleer dat dit heelpad werk.', good: (k, n) => 'Reg! Die reël is: ' + (k === 'add' ? 'tel ' + n + ' by' : k === 'sub' ? 'trek ' + n + ' af' : k === 'mul' ? 'vermenigvuldig met ' + n : 'deel deur ' + n) + '.' };
    const m = `<h4>🎮 ${en ? 'Pattern Gaps' : 'Patroongapings'}</h4><p class="how">${en ? 'Some patterns add or subtract the same number; others multiply or divide by the same number.' : 'Party patrone tel dieselfde getal by of trek dit af; ander vermenigvuldig of deel met dieselfde getal.'}</p><div class="g4-row" data-k="row" style="flex-wrap:wrap;gap:6px;align-items:center;justify-content:center"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('snail-shell', 'A <strong>number sequence</strong> follows a rule. With a <strong>constant difference</strong>, the same number is added or subtracted each time. With a <strong>constant ratio</strong>, each number is multiplied or divided by the same number.') +
      def('Finding the rule', '7; 15; 23; 31: each number is 8 more → <strong>add 8</strong> (constant difference).<br>4; 12; 36; 108: each number is 3 times the one before → <strong>multiply by 3</strong> (constant ratio).') +
      ex('Using the rule', ['6; 12; __; 48; 96: each number doubles, so the gap is 12 × 2 = <strong>24</strong>.', 'The rule is "add 15", starting at 8. The 10th number is 8 plus nine jumps of 15: 8 + 135 = <strong>143</strong>.']) +
      sim('g5-s1401', S.s1401, L, m) + tip('Check your rule on every pair of numbers, not only the first two.')
      : hero('snail-shell', "'n <strong>Getalry</strong> volg 'n reël. Met 'n <strong>konstante verskil</strong> word elke keer dieselfde getal bygetel of afgetrek. Met 'n <strong>konstante verhouding</strong> word elke getal met dieselfde getal vermenigvuldig of gedeel.") +
      def('Die reël vind', '7; 15; 23; 31: elke getal is 8 meer → <strong>tel 8 by</strong> (konstante verskil).<br>4; 12; 36; 108: elke getal is 3 keer die vorige een → <strong>vermenigvuldig met 3</strong> (konstante verhouding).') +
      ex('Die reël gebruik', ['6; 12; __; 48; 96: elke getal verdubbel, so die gaping is 12 × 2 = <strong>24</strong>.', 'Die reël is "tel 15 by", en dit begin by 8. Die 10de getal is 8 plus nege spronge van 15: 8 + 135 = <strong>143</strong>.']) +
      sim('g5-s1401', S.s1401, L, m) + tip('Toets jou reël op elke paar getalle, nie net die eerste twee nie.');
  },
  qs: [
    { en: 'What is the next number? 7; 15; 23; 31; …', af: 'Wat is die volgende getal? 7; 15; 23; 31; …', a: '39', lv: 'R', h: ['What is added each time?', 'Wat word elke keer bygetel?'], s: same('+ 8: 31 + 8 = 39') },
    { en: 'What is the next number? 4; 12; 36; 108; …', af: 'Wat is die volgende getal? 4; 12; 36; 108; …', a: '324', lv: 'C', h: ['The jumps are not the same: try multiplying.', 'Die spronge is nie dieselfde nie: probeer vermenigvuldig.'], s: same('× 3: 108 × 3 = 324') },
    { en: 'What is the rule? 250; 225; 200; 175; …', af: 'Wat is die reël? 250; 225; 200; 175; …', o: [['subtract 25', 'add 25', 'subtract 50', 'divide by 2'], ['trek 25 af', 'tel 25 by', 'trek 50 af', 'deel deur 2']], a: 0, lv: 'R', h: ['The numbers get smaller by the same amount.', 'Die getalle word met dieselfde hoeveelheid kleiner.'], s: same('250 − 225 = 25') },
    { en: 'Fill in the gap: 5; 10; ?; 40; 80', af: 'Vul die gaping in: 5; 10; ?; 40; 80', a: '20', lv: 'R', h: ['Each number doubles.', 'Elke getal verdubbel.'], s: same('10 × 2 = 20; 20 × 2 = 40 ✓') },
    { en: 'What is the next number? 5 000; 500; 50; …', af: 'Wat is die volgende getal? 5 000; 500; 50; …', a: '5', lv: 'R', h: ['Divide by the same number each time.', 'Deel elke keer deur dieselfde getal.'], s: same('÷ 10: 50 ÷ 10 = 5') },
    { en: 'Which sequence has a constant ratio?', af: "Watter ry het 'n konstante verhouding?", o: [['3; 6; 12; 24', '3; 6; 9; 12', '3; 5; 7; 9', '20; 17; 14; 11'], ['3; 6; 12; 24', '3; 6; 9; 12', '3; 5; 7; 9', '20; 17; 14; 11']], a: 0, lv: 'C', h: ['Look for multiplying by the same number.', 'Soek na vermenigvuldiging met dieselfde getal.'], s: same('3 × 2 = 6; 6 × 2 = 12; 12 × 2 = 24') },
    { en: 'A sequence starts at 6 and the rule is "add 12". What is the 10th number?', af: "'n Ry begin by 6 en die reël is 'tel 12 by'. Wat is die 10de getal?", a: '114', lv: 'C', h: ['From the 1st to the 10th number there are 9 jumps.', 'Van die 1ste tot die 10de getal is daar 9 spronge.'], s: same('6 + 9 × 12 = 6 + 108 = 114') },
    { en: 'Zola saves R5 in week 1, R10 in week 2 and R20 in week 3. She keeps doubling. How many rand does she save in week 6?', af: 'Zola spaar R5 in week 1, R10 in week 2 en R20 in week 3. Sy hou aan verdubbel. Hoeveel rand spaar sy in week 6?', a: '160', lv: 'P', h: ['Keep doubling: week 4, 5, 6.', 'Hou aan verdubbel: week 4, 5, 6.'], s: same('5; 10; 20; 40; 80; 160') }
  ],
  wb: {
    en: [{ t: 'Write the next three numbers.', p: ['14; 21; 28; …', '3; 6; 12; …', '900; 810; 720; …'], m: [2, 2, 2] },
      { t: 'Write the rule of each sequence.', p: ['2; 20; 200; 2 000', '1 000; 500; 250; 125'], m: [1, 1] },
      { t: 'Make up your own sequence with a constant difference. Write its rule in words.', p: [''], m: [2] }],
    af: [{ t: 'Skryf die volgende drie getalle.', p: ['14; 21; 28; …', '3; 6; 12; …', '900; 810; 720; …'], m: [2, 2, 2] },
      { t: 'Skryf die reël van elke ry.', p: ['2; 20; 200; 2 000', '1 000; 500; 250; 125'], m: [1, 1] },
      { t: "Maak jou eie ry met 'n konstante verskil. Skryf sy reël in woorde.", p: [''], m: [2] }],
    ans: [['35; 42; 49', '+ 7', '+ 7'], ['24; 48; 96', '× 2', '× 2'], ['630; 540; 450', '− 90', '− 90'],
      ['× 10', '', ''], ['÷ 2', '', ''],
      ['—', 'the same number is added (or subtracted) each time', 'dieselfde getal word elke keer bygetel (of afgetrek)']]
  }
});

/* ───────────── 1402 Flow diagrams ───────────── */
T.push({
  id: 1402, name: { en: 'Flow diagrams', af: 'Vloeidiagramme' }, full: { en: 'Input and output values in flow diagrams', af: 'Invoer- en uitvoerwaardes in vloeidiagramme' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { input: 'Input', output: 'Output', ask: 'Work out the missing outputs. For the missing input, work backwards.', good: 'Correct! Going forwards you multiply then add; going backwards you subtract then divide.', badOut: (a, b) => 'Check the outputs: multiply the input by ' + a + ' first, then ' + (b >= 0 ? 'add ' + b : 'subtract ' + (-b)) + '.', badIn: (o, b, a) => 'Your outputs are right. For the input, undo the steps from the end: ' + o + (b >= 0 ? ' − ' + b : ' + ' + (-b)) + ', then ÷ ' + a + '.' }
      : { input: 'Invoer', output: 'Uitvoer', ask: 'Werk die ontbrekende uitvoere uit. Vir die ontbrekende invoer, werk terugwaarts.', good: 'Reg! Vorentoe vermenigvuldig jy en tel dan by; terugwaarts trek jy af en deel dan.', badOut: (a, b) => 'Kyk weer na die uitvoere: vermenigvuldig die invoer eers met ' + a + ', en ' + (b >= 0 ? 'tel dan ' + b + ' by' : 'trek dan ' + (-b) + ' af') + '.', badIn: (o, b, a) => 'Jou uitvoere is reg. Vir die invoer, maak die stappe van die einde af ongedaan: ' + o + (b >= 0 ? ' − ' + b : ' + ' + (-b)) + ', dan ÷ ' + a + '.' };
    const m = `<h4>🎮 ${en ? 'Two-Step Machine' : 'Tweestapmasjien'}</h4><p class="how">${en ? 'Each input goes through both steps, in order, to give its output.' : 'Elke invoer gaan in volgorde deur albei stappe om sy uitvoer te gee.'}</p><div data-k="flow"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('robot', 'A <strong>flow diagram</strong> is like a machine: an <strong>input</strong> goes in, a <strong>rule</strong> changes it, and an <strong>output</strong> comes out. The rule can have more than one step.') +
      def('Forwards and backwards', flow(['× 4', '+ 1'], 'input', 'output') + '<br>Input 5: 5 × 4 = 20, 20 + 1 = <strong>21</strong>.<br>Output 45: work backwards with the opposite steps: 45 − 1 = 44, 44 ÷ 4 = <strong>11</strong>. Multiplication and division undo each other.') +
      ex('Finding the rule', [tbl([1, 2, 3, 4], [5, 8, 11, 14], 'input', 'output') + 'The outputs go up by 3 each time, so the rule starts with × 3. 1 × 3 = 3, and 3 + 2 = 5: the rule is <strong>× 3, then + 2</strong>. Check: 4 × 3 + 2 = 14 ✓.']) +
      sim('g5-s1402', S.s1402, L, m) + tip('To check a division, multiply: if 45 ÷ 5 = 9, then 9 × 5 must be 45.')
      : hero('robot', "'n <strong>Vloeidiagram</strong> is soos 'n masjien: 'n <strong>invoer</strong> gaan in, 'n <strong>reël</strong> verander dit, en 'n <strong>uitvoer</strong> kom uit. Die reël kan meer as een stap hê.") +
      def('Vorentoe en terugwaarts', flow(['× 4', '+ 1'], 'invoer', 'uitvoer') + '<br>Invoer 5: 5 × 4 = 20, 20 + 1 = <strong>21</strong>.<br>Uitvoer 45: werk terugwaarts met die teenoorgestelde stappe: 45 − 1 = 44, 44 ÷ 4 = <strong>11</strong>. Vermenigvuldiging en deling maak mekaar ongedaan.') +
      ex('Die reël vind', [tbl([1, 2, 3, 4], [5, 8, 11, 14], 'invoer', 'uitvoer') + 'Die uitvoere gaan elke keer 3 op, so die reël begin met × 3. 1 × 3 = 3, en 3 + 2 = 5: die reël is <strong>× 3, dan + 2</strong>. Toets: 4 × 3 + 2 = 14 ✓.']) +
      sim('g5-s1402', S.s1402, L, m) + tip("Om 'n deling te toets, vermenigvuldig: as 45 ÷ 5 = 9, moet 9 × 5 gelyk wees aan 45.");
  },
  qs: [
    { en: 'What is the output?' + flow(['× 4', '+ 3'], '6', '?'), af: 'Wat is die uitvoer?' + flow(['× 4', '+ 3'], '6', '?'), a: '27', lv: 'R', h: ['Multiply first, then add.', 'Vermenigvuldig eers, tel dan by.'], s: same('6 × 4 = 24; 24 + 3 = 27') },
    { en: 'What is the input?' + flow(['× 5'], '?', '45'), af: 'Wat is die invoer?' + flow(['× 5'], '?', '45'), a: '9', lv: 'R', h: ['Which number times 5 is 45?', 'Watter getal maal 5 is 45?'], s: same('45 ÷ 5 = 9') },
    { en: 'What is the output?' + flow(['× 3', '− 2'], '7', '?'), af: 'Wat is die uitvoer?' + flow(['× 3', '− 2'], '7', '?'), a: '19', lv: 'R', h: ['7 × 3 first.', 'Eers 7 × 3.'], s: same('7 × 3 = 21; 21 − 2 = 19') },
    { en: 'What is the input?' + flow(['× 4', '+ 3'], '?', '31'), af: 'Wat is die invoer?' + flow(['× 4', '+ 3'], '?', '31'), a: '7', lv: 'C', h: ['Work backwards: subtract 3, then divide by 4.', 'Werk terugwaarts: trek 3 af, deel dan deur 4.'], s: same('31 − 3 = 28; 28 ÷ 4 = 7') },
    { en: 'The inputs 1, 2, 3 give the outputs 6, 10, 14. What is the rule?', af: 'Die invoere 1, 2, 3 gee die uitvoere 6, 10, 14. Wat is die reël?', o: [['× 4, then + 2', '+ 5', '× 6', '× 4, then + 1'], ['× 4, dan + 2', '+ 5', '× 6', '× 4, dan + 1']], a: 0, lv: 'C', h: ['Test each rule on all three inputs.', 'Toets elke reël op al drie invoere.'], s: same('1 × 4 + 2 = 6; 2 × 4 + 2 = 10; 3 × 4 + 2 = 14') },
    { en: 'What is the output?' + flow(['× 10', '× 10'], '34', '?'), af: 'Wat is die uitvoer?' + flow(['× 10', '× 10'], '34', '?'), a: '3 400', lv: 'R', h: ['× 10 twice is × 100.', '× 10 twee keer is × 100.'], s: same('34 × 10 = 340; 340 × 10 = 3 400') },
    { en: 'A machine multiplies by 8. Which machine undoes it?', af: "'n Masjien vermenigvuldig met 8. Watter masjien maak dit ongedaan?", o: [['÷ 8', '× 8', '− 8', '+ 8'], ['÷ 8', '× 8', '− 8', '+ 8']], a: 0, lv: 'K', h: ['Which operation undoes multiplying?', 'Watter bewerking maak vermenigvuldiging ongedaan?'], s: [['× 8, then ÷ 8, gives the input again.'], ['× 8, dan ÷ 8, gee weer die invoer.']] },
    { en: 'A taxi charges R10 to get in plus R4 for every kilometre. How many rand does a 12 km trip cost?', af: "'n Taxi vra R10 om in te klim plus R4 vir elke kilometer. Hoeveel rand kos 'n rit van 12 km?", a: '58', lv: 'P', h: ['Rule: × 4, then + 10.', 'Reël: × 4, dan + 10.'], s: same('12 × 4 = 48; 48 + 10 = 58') }
  ],
  wb: {
    en: [{ t: 'The rule is × 5, then + 1. Find the outputs for these inputs.', p: ['2', '4', '7', '10'], m: [1, 1, 1, 1] },
      { t: 'The rule is × 5, then + 1. Which input gives the output 41?', p: [''], m: [2] }],
    af: [{ t: 'Die reël is × 5, dan + 1. Vind die uitvoere vir hierdie invoere.', p: ['2', '4', '7', '10'], m: [1, 1, 1, 1] },
      { t: 'Die reël is × 5, dan + 1. Watter invoer gee die uitvoer 41?', p: [''], m: [2] }],
    ans: [['11', '', ''], ['21', '', ''], ['36', '', ''], ['51', '', ''], ['8', '41 − 1 = 40; 40 ÷ 5 = 8', '41 − 1 = 40; 40 ÷ 5 = 8']]
  }
});

/* ───────────── 1403 Geometric patterns ───────────── */
T.push({
  id: 1403, name: { en: 'Geometric patterns', af: 'Meetkundige patrone' }, full: { en: 'Geometric patterns: matchsticks and growing shapes', af: 'Meetkundige patrone: vuurhoutjies en groeiende vorms' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { sticks: S.sticks, stage: 'Stage', sticksW: 'Sticks', which: N => 'Which stage uses ' + N + ' sticks?', ask: m => 'Look at stages 1 to 3. How many sticks are added each time? Fill in the table.', good: (m, c) => 'Correct! Each stage adds ' + m + ' sticks: sticks = stage number × ' + m + ', plus ' + c + '.', bad: m => 'Check stages 4 and 5: add the same number of sticks each time.', badBig: (n, m, c) => 'Do not count all the way to stage ' + n + '. Use the rule: stage number × ' + m + ', plus ' + c + '.', badN: (N, c, m) => 'Work backwards: ' + N + ' − ' + c + ', then ÷ ' + m + '.' }
      : { sticks: S.sticks, stage: 'Stadium', sticksW: 'Vuurhoutjies', which: N => 'Watter stadium gebruik ' + N + ' vuurhoutjies?', ask: m => 'Kyk na stadiums 1 tot 3. Hoeveel vuurhoutjies word elke keer bygesit? Vul die tabel in.', good: (m, c) => 'Reg! Elke stadium sit ' + m + ' vuurhoutjies by: vuurhoutjies = stadiumnommer × ' + m + ', plus ' + c + '.', bad: m => 'Kyk weer na stadiums 4 en 5: sit elke keer dieselfde getal vuurhoutjies by.', badBig: (n, m, c) => 'Moenie heelpad tot by stadium ' + n + ' tel nie. Gebruik die reël: stadiumnommer × ' + m + ', plus ' + c + '.', badN: (N, c, m) => 'Werk terugwaarts: ' + N + ' − ' + c + ', dan ÷ ' + m + '.' };
    const m = `<h4>🎮 ${en ? 'Matchstick Patterns' : 'Vuurhoutjiepatrone'}</h4><p class="how">${en ? 'Find the rule, then use it for far stages.' : 'Vind die reël, en gebruik dit dan vir verre stadiums.'}</p><div class="g4-stage" data-k="pic"></div><div data-k="tb"></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('bee', 'In a <strong>geometric pattern</strong>, shapes grow from one stage to the next. If the same number of sticks is added each time, the pattern has a <strong>constant difference</strong>.') +
      def('A rule for any stage', S.sticks('sq', 3, 280, 'Stage') + 'Stage 1 has 4 sticks and each new square adds 3. So sticks = stage number × 3, plus 1. Stage 10: 10 × 3 + 1 = <strong>31</strong>.') +
      ex('Working backwards', ['Which stage of the squares pattern uses 31 sticks? Undo the rule: 31 − 1 = 30, 30 ÷ 3 = <strong>stage 10</strong>.', S.sticks('tri', 3, 240, 'Stage') + 'This triangle pattern adds 2 sticks each time: sticks = stage number × 2, plus 1.']) +
      ex('What is the biggest stage you can make?', ['You have 45 matchsticks for the squares pattern. Undo the rule: <span class=\"math\">45 − 1 = 44</span>.', '44 ÷ 3 = 14 remainder 2. You cannot finish stage 15, so ignore the remainder.', 'The biggest stage is <strong>stage 14</strong>, and 2 matchsticks are left over.']) +
      sim('g5-s1403', S.s1403, L, m) + tip('Write the pattern in a table. The difference between the numbers tells you what to multiply by.')
      : hero('bee', "In 'n <strong>meetkundige patroon</strong> groei vorms van een stadium na die volgende. As elke keer dieselfde getal vuurhoutjies bygesit word, het die patroon 'n <strong>konstante verskil</strong>.") +
      def("'n Reël vir enige stadium", S.sticks('sq', 3, 280, 'Stadium') + 'Stadium 1 het 4 vuurhoutjies en elke nuwe vierkant sit 3 by. Dus vuurhoutjies = stadiumnommer × 3, plus 1. Stadium 10: 10 × 3 + 1 = <strong>31</strong>.') +
      ex('Terugwaarts werk', ['Watter stadium van die vierkantpatroon gebruik 31 vuurhoutjies? Maak die reël ongedaan: 31 − 1 = 30, 30 ÷ 3 = <strong>stadium 10</strong>.', S.sticks('tri', 3, 240, 'Stadium') + 'Hierdie driehoekpatroon sit elke keer 2 vuurhoutjies by: vuurhoutjies = stadiumnommer × 2, plus 1.']) +
      ex('Wat is die grootste stadium wat jy kan maak?', ['Jy het 45 vuurhoutjies vir die vierkantpatroon. Maak die reël ongedaan: <span class=\"math\">45 − 1 = 44</span>.', '44 ÷ 3 = 14 res 2. Jy kan nie stadium 15 klaarmaak nie, so ignoreer die res.', 'Die grootste stadium is <strong>stadium 14</strong>, en 2 vuurhoutjies bly oor.']) +
      sim('g5-s1403', S.s1403, L, m) + tip("Skryf die patroon in 'n tabel. Die verskil tussen die getalle sê waarmee jy moet vermenigvuldig.");
  },
  qs: [
    { en: 'How many matchsticks are in stage 4?' + S.sticks('sq', 3, 280, 'Stage'), af: 'Hoeveel vuurhoutjies is in stadium 4?' + S.sticks('sq', 3, 280, 'Stadium'), a: '13', lv: 'R', h: ['4, 7, 10, …', '4, 7, 10, …'], s: same('10 + 3 = 13') },
    { en: 'In this pattern of houses, how many matchsticks are added each time?' + S.sticks('house', 2, 220, 'Stage'), af: 'Hoeveel vuurhoutjies word in hierdie patroon van huise elke keer bygesit?' + S.sticks('house', 2, 220, 'Stadium'), a: '4', lv: 'K', h: ['Compare stage 1 and stage 2.', 'Vergelyk stadium 1 en stadium 2.'], s: same('9 − 5 = 4') },
    { en: 'How many matchsticks are in stage 20 of the squares pattern (4; 7; 10; …)?', af: 'Hoeveel vuurhoutjies is in stadium 20 van die vierkantpatroon (4; 7; 10; …)?', a: '61', lv: 'C', h: ['Stage number × 3, plus 1.', 'Stadiumnommer × 3, plus 1.'], s: same('20 × 3 + 1 = 61') },
    { en: 'How many matchsticks are in stage 5?' + S.sticks('tri', 3, 240, 'Stage'), af: 'Hoeveel vuurhoutjies is in stadium 5?' + S.sticks('tri', 3, 240, 'Stadium'), a: '11', lv: 'R', h: ['3, 5, 7, …', '3, 5, 7, …'], s: same('7 + 2 + 2 = 11') },
    { en: 'A pattern of houses uses 5; 9; … matchsticks. Each new house adds 4. Which rule gives the number of matchsticks?', af: "'n Patroon van huise gebruik 5; 9; … vuurhoutjies. Elke nuwe huis voeg 4 by. Watter reël gee die getal vuurhoutjies?", o: [['stage number × 4, plus 1', 'stage number × 5', 'stage number + 4', 'stage number × 4'], ['stadiumnommer × 4, plus 1', 'stadiumnommer × 5', 'stadiumnommer + 4', 'stadiumnommer × 4']], a: 0, lv: 'C', h: ['Test each rule on stage 2.', 'Toets elke reël op stadium 2.'], s: same('1 × 4 + 1 = 5; 2 × 4 + 1 = 9') },
    { en: 'How many matchsticks are in stage 3?' + S.sticks('house', 2, 200, 'Stage'), af: 'Hoeveel vuurhoutjies is in stadium 3?' + S.sticks('house', 2, 200, 'Stadium'), a: '13', lv: 'R', h: ['How many are added for each new house?', 'Hoeveel word vir elke nuwe huis bygesit?'], s: same('5; 9; 13 (+ 4)') },
    { en: 'Which stage of the squares pattern (4; 7; 10; …) uses 46 matchsticks?', af: 'Watter stadium van die vierkantpatroon (4; 7; 10; …) gebruik 46 vuurhoutjies?', a: '15', lv: 'C', h: ['Work backwards: subtract 1, then divide by 3.', 'Werk terugwaarts: trek 1 af, deel dan deur 3.'], s: same('46 − 1 = 45; 45 ÷ 3 = 15') },
    { en: 'Lerato has 50 matchsticks. What is the biggest stage of the triangle pattern (3; 5; 7; …) she can make?', af: 'Lerato het 50 vuurhoutjies. Wat is die grootste stadium van die driehoekpatroon (3; 5; 7; …) wat sy kan maak?', a: '24', lv: 'P', h: ['Stage number × 2, plus 1 must not be more than 50.', 'Stadiumnommer × 2, plus 1 mag nie meer as 50 wees nie.'], s: same('24 × 2 + 1 = 49 ≤ 50; 25 × 2 + 1 = 51 > 50 → 24') }
  ],
  wb: {
    en: [{ t: 'The squares pattern uses 4; 7; 10; … matchsticks. How many matchsticks are in:', p: ['stage 4?', 'stage 5?', 'stage 6?', 'stage 10?'], m: [1, 1, 1, 2] },
      { t: 'Describe the rule of the squares pattern in your own words.', p: [''], m: [2] },
      { t: 'A row of houses uses 5; 9; 13; … matchsticks. How many matchsticks are in stage 8?', p: [''], m: [2] }],
    af: [{ t: 'Die vierkantpatroon gebruik 4; 7; 10; … vuurhoutjies. Hoeveel vuurhoutjies is in:', p: ['stadium 4?', 'stadium 5?', 'stadium 6?', 'stadium 10?'], m: [1, 1, 1, 2] },
      { t: 'Beskryf die reël van die vierkantpatroon in jou eie woorde.', p: [''], m: [2] },
      { t: "'n Ry huise gebruik 5; 9; 13; … vuurhoutjies. Hoeveel vuurhoutjies is in stadium 8?", p: [''], m: [2] }],
    ans: [['13', '', ''], ['16', '', ''], ['19', '', ''], ['31', '10 × 3 + 1', '10 × 3 + 1'],
      ['—', 'start with 4 and add 3 for every new square (stage number × 3, plus 1)', 'begin met 4 en sit 3 by vir elke nuwe vierkant (stadiumnommer × 3, plus 1)'],
      ['33', '8 × 4 + 1', '8 × 4 + 1']]
  }
});

/* ───────────── 1404 Same rule, different forms ───────────── */
T.push({
  id: 1404, name: { en: 'Describing rules', af: 'Reëls beskryf' }, full: { en: 'The same rule in words, a flow diagram and a number sentence', af: "Dieselfde reël in woorde, 'n vloeidiagram en 'n getallesin" },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { input: 'Input', output: 'Output', ask: 'Which rule works for every pair in the table? Tap it.', good: 'Correct! It works for every pair, not just the first one.', bad: 'Not quite. Test that rule on every pair in the table.',
      form: (k, a, b) => k === 'w' ? (a === 1 ? 'Add ' + b + '.' : 'Multiply by ' + a + ', then add ' + b + '.') : k === 's' ? '□ × ' + a + ' + ' + b + ' = △' : k === 'p' ? '(□ + ' + b + ') × ' + a + ' = △' : 'input → × ' + a + ' → + ' + b + ' → output' }
      : { input: 'Invoer', output: 'Uitvoer', ask: 'Watter reël werk vir elke paar in die tabel? Tik daarop.', good: 'Reg! Dit werk vir elke paar, nie net die eerste een nie.', bad: 'Nie heeltemal nie. Toets daardie reël op elke paar in die tabel.',
      form: (k, a, b) => k === 'w' ? (a === 1 ? 'Tel ' + b + ' by.' : 'Vermenigvuldig met ' + a + ', tel dan ' + b + ' by.') : k === 's' ? '□ × ' + a + ' + ' + b + ' = △' : k === 'p' ? '(□ + ' + b + ') × ' + a + ' = △' : 'invoer → × ' + a + ' → + ' + b + ' → uitvoer' };
    const m = `<h4>🎮 ${en ? 'Which Rule Fits?' : 'Watter Reël Pas?'}</h4><p class="how">${en ? 'The rules are written in different ways: in words, as a number sentence or as a flow diagram.' : "Die reëls is op verskillende maniere geskryf: in woorde, as 'n getallesin of as 'n vloeidiagram."}</p><div data-k="tb"></div><div data-k="opts"></div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('owl', 'The same rule can be written in different ways. All of these mean the same thing:') +
      def('Three forms of one rule', 'In words: <strong>multiply by 4, then add 2</strong>.<br>As a flow diagram: ' + flow(['× 4', '+ 2'], 'input', 'output') + '<br>As a number sentence: <strong>□ × 4 + 2 = △</strong> (□ is the input, △ the output).') +
      ex('Careful with the order', ['(□ + 2) × 4 is a <strong>different</strong> rule: for □ = 1 it gives 12, but □ × 4 + 2 gives 6.', 'A rule must work for <strong>every</strong> input–output pair. "Add 5" fits 1 → 6, but not 2 → 10, so it cannot be the rule for that table.']) +
      sim('g5-s1404', S.s1404, L, m) + tip('Do what is in brackets first. Without brackets, multiply before you add.')
      : hero('owl', 'Dieselfde reël kan op verskillende maniere geskryf word. Al hierdie beteken dieselfde:') +
      def('Drie vorms van een reël', 'In woorde: <strong>vermenigvuldig met 4, tel dan 2 by</strong>.<br>As \'n vloeidiagram: ' + flow(['× 4', '+ 2'], 'invoer', 'uitvoer') + '<br>As \'n getallesin: <strong>□ × 4 + 2 = △</strong> (□ is die invoer, △ die uitvoer).') +
      ex('Pas op vir die volgorde', ['(□ + 2) × 4 is \'n <strong>ander</strong> reël: vir □ = 1 gee dit 12, maar □ × 4 + 2 gee 6.', "'n Reël moet vir <strong>elke</strong> invoer-uitvoer-paar werk. \"Tel 5 by\" pas by 1 → 6, maar nie by 2 → 10 nie, so dit kan nie die reël vir daardie tabel wees nie."]) +
      sim('g5-s1404', S.s1404, L, m) + tip('Doen eers wat tussen hakies is. Sonder hakies vermenigvuldig jy voor jy optel.');
  },
  qs: [
    { en: 'Which number sentence matches "multiply by 6, then add 3"?', af: 'Watter getallesin pas by "vermenigvuldig met 6, tel dan 3 by"?', o: [['□ × 6 + 3 = △', '(□ + 3) × 6 = △', '□ + 6 × 3 = △', '□ × 3 + 6 = △'], ['□ × 6 + 3 = △', '(□ + 3) × 6 = △', '□ + 6 × 3 = △', '□ × 3 + 6 = △']], a: 0, lv: 'R', h: ['Multiply first, then add.', 'Vermenigvuldig eers, tel dan by.'], s: same('□ × 6 + 3 = △') },
    { en: 'Which words match this flow diagram?' + flow(['× 3', '− 1'], 'input', 'output'), af: 'Watter woorde pas by hierdie vloeidiagram?' + flow(['× 3', '− 1'], 'invoer', 'uitvoer'), o: [['Multiply by 3, then subtract 1.', 'Subtract 1, then multiply by 3.', 'Multiply by 1, then subtract 3.', 'Add 3, then subtract 1.'], ['Vermenigvuldig met 3, trek dan 1 af.', 'Trek 1 af, vermenigvuldig dan met 3.', 'Vermenigvuldig met 1, trek dan 3 af.', 'Tel 3 by, trek dan 1 af.']], a: 0, lv: 'R', h: ['Follow the boxes from left to right.', 'Volg die blokkies van links na regs.'], s: same('× 3 → − 1') },
    { en: 'Which rule fits every pair in the table?' + tbl([1, 2, 3], [7, 11, 15], 'input', 'output'), af: 'Watter reël pas by elke paar in die tabel?' + tbl([1, 2, 3], [7, 11, 15], 'invoer', 'uitvoer'), o: [['× 4, then + 3', '+ 6', '× 7', '× 5, then + 2'], ['× 4, dan + 3', '+ 6', '× 7', '× 5, dan + 2']], a: 0, lv: 'C', h: ['The outputs go up by 4 each time.', 'Die uitvoere gaan elke keer 4 op.'], s: same('1 × 4 + 3 = 7; 2 × 4 + 3 = 11; 3 × 4 + 3 = 15') },
    { en: 'Use □ × 6 − 4 = △. What is △ when □ = 5?', af: 'Gebruik □ × 6 − 4 = △. Wat is △ as □ = 5?', a: '26', lv: 'R', h: ['5 × 6 first.', 'Eers 5 × 6.'], s: same('5 × 6 = 30; 30 − 4 = 26') },
    { en: 'Is (□ + 3) × 2 the same rule as □ × 2 + 3?', af: 'Is (□ + 3) × 2 dieselfde reël as □ × 2 + 3?', o: [['No: for □ = 1 they give 8 and 5.', 'Yes, always.', 'Yes, but only for even numbers.', 'No: they use different numbers.'], ['Nee: vir □ = 1 gee hulle 8 en 5.', 'Ja, altyd.', 'Ja, maar net vir ewe getalle.', 'Nee: hulle gebruik verskillende getalle.']], a: 0, lv: 'C', h: ['Try □ = 1 in both.', 'Probeer □ = 1 in albei.'], s: same('(1 + 3) × 2 = 8; 1 × 2 + 3 = 5') },
    { en: 'The rule is "add 7, then multiply by 3". What is the output for the input 4?', af: 'Die reël is "tel 7 by, vermenigvuldig dan met 3". Wat is die uitvoer vir die invoer 4?', a: '33', lv: 'R', h: ['4 + 7 first.', 'Eers 4 + 7.'], s: same('4 + 7 = 11; 11 × 3 = 33') },
    { en: '"Each output is 5 more than double the input." Which flow diagram shows this?', af: '"Elke uitvoer is 5 meer as die dubbel van die invoer." Watter vloeidiagram wys dit?', o: [['× 2 → + 5', '+ 5 → × 2', '× 5 → + 2', '+ 2 → × 5'], ['× 2 → + 5', '+ 5 → × 2', '× 5 → + 2', '+ 2 → × 5']], a: 0, lv: 'C', h: ['Double first, then add 5.', 'Verdubbel eers, tel dan 5 by.'], s: same('× 2 → + 5') },
    { en: 'Tickets cost R15 each, plus a booking fee of R20 for the whole group. Which number sentence gives the cost △ for □ tickets?', af: 'Kaartjies kos R15 elk, plus \'n besprekingsfooi van R20 vir die hele groep. Watter getallesin gee die koste △ vir □ kaartjies?', o: [['□ × 15 + 20 = △', '□ × 20 + 15 = △', '(□ + 20) × 15 = △', '□ + 15 + 20 = △'], ['□ × 15 + 20 = △', '□ × 20 + 15 = △', '(□ + 20) × 15 = △', '□ + 15 + 20 = △']], a: 0, lv: 'P', h: ['R15 for every ticket; R20 only once.', 'R15 vir elke kaartjie; R20 net een keer.'], s: same('□ × 15 + 20 = △') }
  ],
  wb: {
    en: [{ t: 'The rule is "multiply by 2, then add 5".', p: ['Write the rule as a number sentence with □ and △.', 'What is the output for input 1?', 'What is the output for input 3?', 'What is the output for input 5?'], m: [1, 1, 1, 1] },
      { t: 'Draw the rule "multiply by 2, then add 5" as a flow diagram.', p: [''], m: [2] }],
    af: [{ t: 'Die reël is "vermenigvuldig met 2, tel dan 5 by".', p: ['Skryf die reël as \'n getallesin met □ en △.', 'Wat is die uitvoer vir invoer 1?', 'Wat is die uitvoer vir invoer 3?', 'Wat is die uitvoer vir invoer 5?'], m: [1, 1, 1, 1] },
      { t: 'Teken die reël "vermenigvuldig met 2, tel dan 5 by" as \'n vloeidiagram.', p: [''], m: [2] }],
    ans: [['□ × 2 + 5 = △', '', ''], ['7', '', ''], ['11', '', ''], ['15', '', ''],
      ['□ → × 2 → + 5 → △', 'input → × 2 → + 5 → output', 'invoer → × 2 → + 5 → uitvoer']]
  }
});

writeChapter(14, { en: 'Numeric and Geometric Patterns', af: 'Getal- en Meetkundige Patrone' }, T, process.argv[2] || OUT_DEFAULT);
