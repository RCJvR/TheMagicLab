// Grade 6 Math Magician, Chapter 10: Multiplication, ratio and rate (one bilingual source). Run: node scripts/math-gr6/gen_ch10.js
// CAPS 2011 Gr 6 (1.1, Term 2): up to 4-digit × 3-digit in columns; factors, breaking up, rounding off and compensating; ratio and rate problems.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch10.js');
const { beads } = S;
const T = [];
const sp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const inp = (k, t, w) => `<input class="g4-input" data-k="${k}" inputmode="numeric" aria-label="${t}" style="width:${w || 84}px;padding:8px 6px;text-align:center">`;
/* Column multiplication, worked out from the numbers, with a note next to each part product. */
const lm = (a, b) => {
  const ps = String(b).split('').reverse().map((d, i) => [d * 10 ** i, a * d * 10 ** i]).filter(p => p[1]), row = (v, n, top) => `<span style="display:block${top ? ';border-top:2px solid currentColor' : ''}">${v.padStart(10)}${n ? `<span style="font-size:15px;opacity:.75">  ${n}</span>` : ''}</span>`;
  return `<span class="g4-col" style="display:block;font-size:20px;padding:8px;max-width:340px;box-sizing:border-box;margin:8px 0" role="img" aria-label="${a} × ${b} = ${a * b}">${row(sp(a))}${row('× ' + b)}${ps.map((p, i) => row(sp(p[1]), `${sp(a)} × ${p[0]}`, !i)).join('')}${row(sp(a * b), '', 1)}</span>`;
};

/* ───────────── 1001 Long multiplication ───────────── */
T.push(topic({
  id: 1001, name: ['Long multiplication', 'Lang vermenigvuldiging'], full: ['Multiplying 4-digit by 3-digit numbers', '4-syfer- met 3-syfergetalle vermenigvuldig'],
  sticker: 'bread-loaf',
  intro: ['A bakery bakes 2 350 loaves of bread every day. How many is that in a year of 365 days? For big numbers like these, we multiply in <strong>columns</strong>.',
    '\'n Bakkery bak elke dag 2 350 brode. Hoeveel is dit in \'n jaar van 365 dae? Vir groot getalle soos hierdie vermenigvuldig ons in <strong>kolomme</strong>.'],
  def: [[['Break up the second number', 'Multiply by the units, then by the tens, then by the hundreds. Add the part products.' + lm(2413, 122) + '122 = 2 + 20 + 100. When you multiply by tens, the row ends in 0. When you multiply by hundreds, it ends in 00.'],
    ['Breek die tweede getal op', 'Vermenigvuldig met die ene, dan met die tiene en dan met die honderde. Tel die deelprodukte op.' + lm(2413, 122) + '122 = 2 + 20 + 100. As jy met tiene vermenigvuldig, eindig die ry op 0. As jy met honderde vermenigvuldig, eindig dit op 00.']]],
  ex: [[['Estimate first: 4 362 × 108', ['Round both numbers: 4 000 × 100 = 400 000', 'Round only one number: 4 400 × 108 = 475 200. This is closer, but harder to work out.', lm(4362, 108) + 'There are 0 tens, so there is no row for the tens.', '471 096 is close to both estimates, so it makes sense.']],
    ['Skat eers: 4 362 × 108', ['Rond albei getalle af: 4 000 × 100 = 400 000', 'Rond net een getal af: 4 400 × 108 = 475 200. Dit is nader, maar moeiliker om uit te werk.', lm(4362, 108) + 'Daar is 0 tiene, so daar is nie \'n ry vir die tiene nie.', '471 096 is naby albei skattings, so dit maak sin.']]]],
  title: ['Three Rows', 'Drie rye'],
  how: ['Estimate, fill in the three part products, and add them.', 'Skat, vul die drie deelprodukte in en tel hulle op.'],
  mk: () => '<div data-k="frame"></div>',
  L: {
    en: { lab: { est: 'estimate', p0: 'units row', p1: 'tens row', p2: 'hundreds row', tot: 'total' }, est: (a, b) => `Estimate:<br>${a} × ${b}`, ask: 'Begin with the estimate. You may use paper.', good: (t, e) => `Correct! The answer is ${t}. Your estimate was ${e}.`, badP: (a, p, i) => `Check the row ${a} × ${p}.` + (p === 0 ? ' Any number × 0 = 0.' : i ? ` It must end in ${i === 1 ? '0' : '00'}.` : ''), bad: { est: 'Check the estimate. Multiply the digits in front and then count the zeros.', tot: 'The part products are right. Add them again, column by column.' } },
    af: { lab: { est: 'skatting', p0: 'ry vir die ene', p1: 'ry vir die tiene', p2: 'ry vir die honderde', tot: 'totaal' }, est: (a, b) => `Skatting:<br>${a} × ${b}`, ask: 'Begin by die skatting. Jy mag papier gebruik.', good: (t, e) => `Reg! Die antwoord is ${t}. Jou skatting was ${e}.`, badP: (a, p, i) => `Kyk weer na die ry ${a} × ${p}.` + (p === 0 ? ' Enige getal × 0 = 0.' : i ? ` Dit moet op ${i === 1 ? '0' : '00'} eindig.` : ''), bad: { est: 'Kyk weer na die skatting. Vermenigvuldig die voorste syfers en tel dan die nulle.', tot: 'Die deelprodukte is reg. Tel hulle weer op, kolom vir kolom.' } }
  },
  fn: S.s1001,
  tip: ['Is your answer far from the estimate? Then you probably left out a zero in the tens row or the hundreds row.', 'Is jou antwoord ver van die skatting? Dan het jy waarskynlik \'n nul in die ry vir die tiene of die honderde uitgelaat.'],
  qs: [
    Q('Calculate: 4 000 × 200', 'Bereken: 4 000 × 200', '800 000', 'K', ['4 × 2 = 8. Then count the zeros.', '4 × 2 = 8. Tel dan die nulle.'], '4 000 × 200 = 800 000'),
    Q('Which is the best estimate for 3 892 × 104?', 'Watter een is die beste skatting vir 3 892 × 104?', 1, 'K', ['Round to 4 000 and 100.', 'Rond af tot 4 000 en 100.'], '4 000 × 100 = 400 000', ['40 000', '400 000', '4 000 000', '300 000']),
    Q('Calculate: 2 413 × 122', 'Bereken: 2 413 × 122', '294 386', 'R', ['2 413 × 2, 2 413 × 20 and 2 413 × 100', '2 413 × 2, 2 413 × 20 en 2 413 × 100'], '4 826 + 48 260 + 241 300 = 294 386'),
    Q('Calculate: 3 526 × 214', 'Bereken: 3 526 × 214', '754 564', 'R', ['3 526 × 200 = 705 200', '3 526 × 200 = 705 200'], '14 104 + 35 260 + 705 200 = 754 564'),
    Q('Calculate: 4 082 × 305', 'Bereken: 4 082 × 305', '1 245 010', 'R', ['There are no tens. 4 082 × 5 = 20 410', 'Daar is geen tiene nie. 4 082 × 5 = 20 410'], '20 410 + 1 224 600 = 1 245 010'),
    Q('Look at this work. What is wrong?<br>1 234 × 203<br>3 702 + 24 680 → 28 382', 'Kyk na hierdie werk. Wat is verkeerd?<br>1 234 × 203<br>3 702 + 24 680 → 28 382', 2, 'C', ['Estimate: 1 000 × 200 = 200 000', 'Skat: 1 000 × 200 = 200 000'], ['1 234 × 200 = 246 800, so the second row needs one more zero. 3 702 + 246 800 = 250 502', '1 234 × 200 = 246 800, so die tweede ry kort nog \'n nul. 3 702 + 246 800 = 250 502'], [['1 234 × 3 is not 3 702.', 'The rows must be subtracted.', 'The second row must be 246 800.', 'There must be a row for the tens.'], ['1 234 × 3 is nie 3 702 nie.', 'Die rye moet afgetrek word.', 'Die tweede ry moet 246 800 wees.', 'Daar moet \'n ry vir die tiene wees.']]),
    Q('How much bigger is 2 368 × 145 than 2 368 × 144?', 'Hoeveel groter is 2 368 × 145 as 2 368 × 144?', '2 368', 'C', ['Think of 145 groups and 144 groups. You do not need to multiply.', 'Dink aan 145 groepe en 144 groepe. Jy hoef nie te vermenigvuldig nie.'], ['145 groups is 1 group more than 144 groups. 1 × 2 368 = 2 368', '145 groepe is 1 groep meer as 144 groepe. 1 × 2 368 = 2 368']),
    Q('A school orders 1 245 books at R136 each. What do all the books cost?', '\'n Skool bestel 1 245 boeke teen R136 elk. Wat kos al die boeke?', 'R169 320', 'P', ['1 245 × 136', '1 245 × 136'], '7 470 + 37 350 + 124 500 = 169 320 → R169 320', undefined, ['169 320'])
  ],
  wb: [
    ['Calculate in columns.', 'Bereken in kolomme.', [['1 432 × 231', null, 3, '330 792', '1 432 + 42 960 + 286 400 = 330 792'], ['2 607 × 408', null, 3, '1 063 656', '20 856 + 1 042 800 = 1 063 656'], ['5 290 × 126', null, 3, '666 540', '31 740 + 105 800 + 529 000 = 666 540']]],
    ['Look at 3 890 × 212.', 'Kyk na 3 890 × 212.', [['Estimate: round both numbers.', 'Skat: rond albei getalle af.', 1, '800 000', '4 000 × 200 = 800 000'], ['Calculate the answer.', 'Bereken die antwoord.', 3, '824 680', '7 780 + 38 900 + 778 000 = 824 680']]],
    ['A bakery bakes 2 350 loaves a day. How many loaves does it bake in 365 days?', '\'n Bakkery bak 2 350 brode per dag. Hoeveel brode bak dit in 365 dae?', [['', '', 4, '857 750', '11 750 + 141 000 + 705 000 = 857 750']]]
  ]
}));

/* ───────────── 1002 Clever multiplying ───────────── */
T.push(topic({
  id: 1002, name: ['Clever multiplying', 'Slim vermenigvuldig'], full: ['Multiplying with factors and friendly numbers', 'Vermenigvuldig met faktore en maklike getalle'],
  sticker: 'owl',
  intro: ['What is 36 × 99? You do not need columns. 99 is almost 100, and 36 × 100 is easy. First <strong>look at the numbers</strong>, then choose a method.',
    'Wat is 36 × 99? Jy het nie kolomme nodig nie. 99 is amper 100, en 36 × 100 is maklik. <strong>Kyk eers na die getalle</strong> en kies dan \'n metode.'],
  def: [[['Three clever ways', '<strong>Round off and compensate:</strong> <span class="math">547 × 45 = 547 × 50 − 547 × 5</span><br>50 groups is 5 groups too many, so take 5 groups away.<br><strong>Use factors:</strong> <span class="math">547 × 42 = 547 × 6 × 7</span><br>Multiply by 6 and then by 7, because 6 × 7 = 42.<br><strong>Double and halve:</strong> <span class="math">16 × 25 = 8 × 50 = 4 × 100</span><br>Halve one number and double the other. The answer stays the same.'],
    ['Drie slim maniere', '<strong>Rond af en kompenseer:</strong> <span class="math">547 × 45 = 547 × 50 − 547 × 5</span><br>50 groepe is 5 groepe te veel, so neem 5 groepe weg.<br><strong>Gebruik faktore:</strong> <span class="math">547 × 42 = 547 × 6 × 7</span><br>Vermenigvuldig met 6 en dan met 7, want 6 × 7 = 42.<br><strong>Verdubbel en halveer:</strong> <span class="math">16 × 25 = 8 × 50 = 4 × 100</span><br>Halveer een getal en verdubbel die ander. Die antwoord bly dieselfde.']]],
  ex: [[['Round off and compensate: 547 × 45', ['547 × 50 = 27 350', '547 × 5 = 2 735', '27 350 − 2 735 = 24 615']], ['Rond af en kompenseer: 547 × 45', ['547 × 50 = 27 350', '547 × 5 = 2 735', '27 350 − 2 735 = 24 615']]],
    [['Use factors: 547 × 42', ['42 = 6 × 7', '547 × 6 = 3 282', '3 282 × 7 = 22 974']], ['Gebruik faktore: 547 × 42', ['42 = 6 × 7', '547 × 6 = 3 282', '3 282 × 7 = 22 974']]]],
  title: ['Friendly Number', 'Maklike getal'],
  how: ['Change the second number to a round number. Then take away what is too much, or add what is too little.', 'Verander die tweede getal na \'n ronde getal. Neem dan weg wat te veel is, of tel by wat te min is.'],
  mk: l => { const e = l === 'en'; return `<div class="g4-big" data-k="task"></div><div class="g4-row" style="font-size:21px;font-weight:800;gap:6px"><span style="white-space:nowrap">= <span data-a></span> × ${inp('r', e ? 'round number' : 'ronde getal', 72)}</span><span style="white-space:nowrap"><span data-k="op">−</span> <span data-a></span> × ${inp('d', e ? 'difference' : 'verskil', 52)}</span></div><div class="g4-row" style="font-size:21px;font-weight:800">= ${inp('a', e ? 'answer' : 'antwoord', 130)}</div>`; },
  L: {
    en: { ask: b => `Which round number is close to ${b}?`, badR: b => `The two top boxes must make ${b} together. Choose a round number close to ${b}, and then the difference.`, badA: (x, y, m) => `The plan is right. Now work out ${x} ${m ? '−' : '+'} ${y}.`, good: s => `Correct! ${s}` },
    af: { ask: b => `Watter ronde getal is naby aan ${b}?`, badR: b => `Die twee boonste blokkies moet saam ${b} maak. Kies 'n ronde getal naby aan ${b}, en dan die verskil.`, badA: (x, y, m) => `Die plan is reg. Werk nou ${x} ${m ? '−' : '+'} ${y} uit.`, good: s => `Reg! ${s}` }
  },
  fn: S.s1002,
  tip: ['Look for pairs that make a round number: 2 × 5 = 10, 4 × 25 = 100 and 8 × 125 = 1 000. Multiply those first.', 'Soek pare wat \'n ronde getal maak: 2 × 5 = 10, 4 × 25 = 100 en 8 × 125 = 1 000. Vermenigvuldig hulle eerste.'],
  qs: [
    Q('Fill in the missing number: 36 × 99 = 36 × 100 − □', 'Vul die ontbrekende getal in: 36 × 99 = 36 × 100 − □', '36', 'K', ['100 groups is one group too many.', '100 groepe is een groep te veel.'], ['One group of 36 is too many: 1 × 36 = 36', 'Een groep van 36 is te veel: 1 × 36 = 36']),
    Q('Which one has the same answer as 25 × 48?', 'Watter een het dieselfde antwoord as 25 × 48?', 0, 'K', ['Double 25 and halve 48.', 'Verdubbel 25 en halveer 48.'], '25 × 48 = 50 × 24 = 1 200', ['50 × 24', '50 × 96', '25 × 24', '30 × 43']),
    Q('Calculate: 326 × 101', 'Bereken: 326 × 101', '32 926', 'R', ['100 groups and 1 more group', '100 groepe en nog 1 groep'], '326 × 100 + 326 = 32 600 + 326 = 32 926'),
    Q('Calculate: 75 × 198', 'Bereken: 75 × 198', '14 850', 'R', ['198 = 200 − 2', '198 = 200 − 2'], '75 × 200 = 15 000; 75 × 2 = 150; 15 000 − 150 = 14 850'),
    Q('Calculate: 64 × 125', 'Bereken: 64 × 125', '8 000', 'R', ['Double 125 and halve 64. Do it again.', 'Verdubbel 125 en halveer 64. Doen dit weer.'], '64 × 125 = 32 × 250 = 16 × 500 = 8 × 1 000 = 8 000'),
    Q('Use 35 = 5 × 7 to calculate 243 × 35.', 'Gebruik 35 = 5 × 7 om 243 × 35 te bereken.', '8 505', 'C', ['First 243 × 5', 'Eers 243 × 5'], '243 × 5 = 1 215; 1 215 × 7 = 8 505'),
    Q('Thandi wants to work out 48 × 99. Thandi writes 48 × 100 − 1. What must Thandi change?', 'Thandi wil 48 × 99 uitwerk. Thandi skryf 48 × 100 − 1. Wat moet Thandi verander?', 3, 'C', ['99 groups is how many groups fewer than 100 groups?', '99 groepe is hoeveel groepe minder as 100 groepe?'], ['One group of 48 is too many, so subtract 48. 4 800 − 48 = 4 752', 'Een groep van 48 is te veel, so trek 48 af. 4 800 − 48 = 4 752'], [['Add 1 and do not subtract 1.', 'Use 48 × 90.', 'Subtract 99.', 'Subtract 48 and not 1.'], ['Tel 1 by en moenie 1 aftrek nie.', 'Gebruik 48 × 90.', 'Trek 99 af.', 'Trek 48 af en nie 1 nie.']]),
    Q('A farmer has 4 orchards. Each orchard has 25 rows with 16 trees in a row. How many trees are there altogether?', '\'n Boer het 4 boorde. Elke boord het 25 rye met 16 bome in \'n ry. Hoeveel bome is daar altesaam?', '1 600', 'P', ['Multiply 4 × 25 first.', 'Vermenigvuldig eers 4 × 25.'], '4 × 25 = 100; 100 × 16 = 1 600')
  ],
  wb: [
    ['Use a clever way. Show your steps.', 'Gebruik \'n slim manier. Wys jou stappe.', [['428 × 99', null, 2, '42 372', '42 800 − 428 = 42 372'], ['84 × 25', null, 2, '2 100', '42 × 50 = 21 × 100 = 2 100'], ['512 × 105', null, 2, '53 760', '51 200 + 2 560 = 53 760'], ['37 × 98', null, 2, '3 626', '3 700 − 74 = 3 626']]],
    ['Use factors to calculate 236 × 24.', 'Gebruik faktore om 236 × 24 te bereken.', [['', '', 3, '5 664', 'For example: 236 × 4 = 944; 944 × 6 = 5 664', 'Byvoorbeeld: 236 × 4 = 944; 944 × 6 = 5 664']]],
    ['Is this true: 8 × 53 = 8 × 50 + 8 × 3? Explain.', 'Is dit waar: 8 × 53 = 8 × 50 + 8 × 3? Verduidelik.', [['', '', 2, ['Yes', 'Ja'], '53 = 50 + 3, so 8 groups of 53 are 400 + 24 = 424', '53 = 50 + 3, so 8 groepe van 53 is 400 + 24 = 424']]]
  ]
}));

/* ───────────── 1003 Ratio ───────────── */
T.push(topic({
  id: 1003, name: ['Ratio', 'Verhouding'], full: ['Comparing and sharing with ratio', 'Vergelyk en verdeel met verhouding'],
  sticker: 'cool-drink',
  intro: ['To make a cool drink you mix 1 cup of juice with 4 cups of water. For a party you need much more, but it must <strong>taste the same</strong>. A <strong>ratio</strong> helps you.',
    'Om \'n koeldrank te maak, meng jy 1 koppie sap met 4 koppies water. Vir \'n partytjie het jy baie meer nodig, maar dit moet <strong>dieselfde proe</strong>. \'n <strong>Verhouding</strong> help jou.'],
  def: [[['What is a ratio?', 'A ratio compares two amounts of the <strong>same kind</strong>. It says: <strong>for every</strong> …' + beads(2, 3, 3) + 'For every 2 round beads there are 3 square beads. The ratio of round to square is <span class="math">2 : 3</span>. We say “2 to 3”.<br>There are 6 round and 9 square beads altogether. <span class="math">6 : 9</span> and <span class="math">2 : 3</span> are equal ratios: both numbers were multiplied by 3.<br>The <strong>order</strong> is important: square to round is 3 : 2.'],
    ['Wat is \'n verhouding?', '\'n Verhouding vergelyk twee hoeveelhede van <strong>dieselfde soort</strong>. Dit sê: <strong>vir elke</strong> …' + beads(2, 3, 3) + 'Vir elke 2 ronde krale is daar 3 vierkantige krale. Die verhouding van rond tot vierkantig is <span class="math">2 : 3</span>. Ons sê “2 tot 3”.<br>Daar is altesaam 6 ronde en 9 vierkantige krale. <span class="math">6 : 9</span> en <span class="math">2 : 3</span> is gelyke verhoudings: albei getalle is met 3 vermenigvuldig.<br>Die <strong>volgorde</strong> is belangrik: vierkantig tot rond is 3 : 2.']]],
  ex: [[['The same taste', ['Juice to water is 1 : 4.', 'You have 6 cups of juice. That is 6 times as much juice.', 'You also need 6 times as much water: 6 × 4 = 24 cups.']], ['Dieselfde smaak', ['Sap tot water is 1 : 4.', 'Jy het 6 koppies sap. Dit is 6 keer soveel sap.', 'Jy het ook 6 keer soveel water nodig: 6 × 4 = 24 koppies.']]],
    [['Share R350 in the ratio 3 : 4', ['There are 3 + 4 = 7 equal parts.', 'One part is R350 ÷ 7 = R50.', 'The shares are 3 × R50 = R150 and 4 × R50 = R200.', 'Check: R150 + R200 = R350']], ['Verdeel R350 in die verhouding 3 : 4', ['Daar is 3 + 4 = 7 gelyke dele.', 'Een deel is R350 ÷ 7 = R50.', 'Die aandele is 3 × R50 = R150 en 4 × R50 = R200.', 'Toets: R150 + R200 = R350']]]],
  title: ['Fair Shares', 'Regverdige aandele'],
  how: ['Share the beads in the given ratio.', 'Verdeel die krale in die gegewe verhouding.'],
  mk: l => { const e = l === 'en', r = (t, k) => `<div style="display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px"><span style="flex:1;max-width:210px">${t}</span>${inp(k, t)}</div>`; return `<p data-k="task" style="font-size:19px;margin:6px 0"></p><div data-k="pic"></div>${r(e ? 'Number of parts' : 'Aantal dele', 'n')}${r(e ? 'Beads in one part' : 'Krale in een deel', 'one')}${r(e ? 'Round beads' : 'Ronde krale', 'a')}${r(e ? 'Square beads' : 'Vierkantige krale', 'b')}`; },
  L: {
    en: { beads, task: (N, a, b) => `There are <b>${N}</b> beads. Round to square is <b>${a} : ${b}</b>.`, ask: (a, b) => `For every ${a} round, there ${b === 1 ? 'is' : 'are'} ${b} square. How many parts is that altogether?`, good: (x, y, N) => `Correct! Check: ${x} + ${y} = ${N}`, bad: (i, a, b, N) => [`Add the parts: ${a} + ${b}.`, `Divide the beads by the number of parts: ${N} ÷ ${a + b}.`, `The round beads get ${a} part${a > 1 ? 's' : ''}. Multiply ${a} by the size of one part.`, `The square beads get ${b} part${b > 1 ? 's' : ''}. Multiply ${b} by the size of one part.`][i] },
    af: { beads, task: (N, a, b) => `Daar is <b>${N}</b> krale. Rond tot vierkantig is <b>${a} : ${b}</b>.`, ask: (a, b) => `Vir elke ${a} ronde is daar ${b} vierkantige. Hoeveel dele is dit altesaam?`, good: (x, y, N) => `Reg! Toets: ${x} + ${y} = ${N}`, bad: (i, a, b, N) => [`Tel die dele bymekaar: ${a} + ${b}.`, `Deel die krale deur die aantal dele: ${N} ÷ ${a + b}.`, `Die ronde krale kry ${a} ${a > 1 ? 'dele' : 'deel'}. Vermenigvuldig ${a} met die grootte van een deel.`, `Die vierkantige krale kry ${b} ${b > 1 ? 'dele' : 'deel'}. Vermenigvuldig ${b} met die grootte van een deel.`][i] }
  },
  fn: S.s1003,
  tip: ['Ratio is about multiplying, not adding. If 2 : 3 becomes 4 : □, the answer is 6 (× 2), not 5 (+ 2).', 'Verhouding gaan oor vermenigvuldig, nie oor bytel nie. As 2 : 3 verander na 4 : □, is die antwoord 6 (× 2), nie 5 (+ 2) nie.'],
  qs: [
    Q('What is the ratio of round beads to square beads?' + beads(3, 2, 1), 'Wat is die verhouding van ronde krale tot vierkantige krale?' + beads(3, 2, 1), 0, 'K', ['Count the round beads first.', 'Tel eers die ronde krale.'], ['There are 3 round and 2 square beads: 3 : 2', 'Daar is 3 ronde en 2 vierkantige krale: 3 : 2'], ['3 : 2', '2 : 3', '3 : 5', '5 : 2']),
    Q('A drink has 4 cups of water for every 1 cup of juice. How many cups of water do you need for 3 cups of juice?', '\'n Drankie het 4 koppies water vir elke 1 koppie sap. Hoeveel koppies water het jy vir 3 koppies sap nodig?', '12', 'K', ['3 times as much juice needs 3 times as much water.', '3 keer soveel sap het 3 keer soveel water nodig.'], '3 × 4 = 12'),
    Q('A box has 12 red pens and 8 green pens. Which ratio of red to green is equal to this?', '\'n Boks het 12 rooi penne en 8 groen penne. Watter verhouding van rooi tot groen is gelyk hieraan?', 1, 'R', ['Divide both numbers by 4.', 'Deel albei getalle deur 4.'], ['12 ÷ 4 = 3 and 8 ÷ 4 = 2, so 3 : 2', '12 ÷ 4 = 3 en 8 ÷ 4 = 2, so 3 : 2'], ['2 : 3', '3 : 2', '12 : 20', '4 : 3']),
    Q('The ratio of boys to girls in a choir is 4 : 5. There are 20 girls. How many boys are there?', 'Die verhouding van seuns tot meisies in \'n koor is 4 : 5. Daar is 20 meisies. Hoeveel seuns is daar?', '16', 'R', ['5 × 4 = 20, so multiply the other number by 4 too.', '5 × 4 = 20, so vermenigvuldig die ander getal ook met 4.'], '20 ÷ 5 = 4; 4 × 4 = 16'),
    Q('Two friends share 24 sweets in the ratio 1 : 3. How many sweets are in the bigger share?', 'Twee vriende verdeel 24 lekkers in die verhouding 1 : 3. Hoeveel lekkers is in die groter aandeel?', '18', 'R', ['There are 1 + 3 = 4 parts.', 'Daar is 1 + 3 = 4 dele.'], '24 ÷ 4 = 6; 3 × 6 = 18'),
    Q('Mix A has 2 cups of syrup and 5 cups of water. Mix B has 3 cups of syrup and 10 cups of water. Which mix is sweeter?', 'Mengsel A het 2 koppies stroop en 5 koppies water. Mengsel B het 3 koppies stroop en 10 koppies water. Watter mengsel is soeter?', 2, 'C', ['Make Mix A twice, so that both have 10 cups of water.', 'Maak Mengsel A twee keer, sodat albei 10 koppies water het.'], ['Mix A twice has 4 cups of syrup for 10 cups of water. Mix B has only 3 cups of syrup for 10 cups of water. So Mix A is sweeter.', 'Mengsel A twee keer het 4 koppies stroop vir 10 koppies water. Mengsel B het net 3 koppies stroop vir 10 koppies water. So Mengsel A is soeter.'], [['Mix B', 'They are equally sweet.', 'Mix A', 'We cannot know.'], ['Mengsel B', 'Hulle is ewe soet.', 'Mengsel A', 'Ons kan nie weet nie.']]),
    Q('Share R420 in the ratio 3 : 4. How much is the smaller share?', 'Verdeel R420 in die verhouding 3 : 4. Hoeveel is die kleiner aandeel?', 'R180', 'C', ['Find one of the 7 parts first.', 'Vind eers een van die 7 dele.'], 'R420 ÷ 7 = R60; 3 × R60 = R180', undefined, ['180']),
    Q('Naledi works for 5 hours and Pieter works for 3 hours. Together they earn R640. They share it fairly. How much must Naledi get?', 'Naledi werk 5 uur en Pieter werk 3 uur. Saam verdien hulle R640. Hulle verdeel dit regverdig. Hoeveel moet Naledi kry?', 'R400', 'P', ['What is the pay for one hour?', 'Wat is die betaling vir een uur?'], '5 + 3 = 8; R640 ÷ 8 = R80; 5 × R80 = R400', undefined, ['400'])
  ],
  wb: [
    ['A recipe uses flour and milk in the ratio 3 : 2. How many cups of milk do you need for this flour?', '\'n Resep gebruik meel en melk in die verhouding 3 : 2. Hoeveel koppies melk het jy vir hierdie meel nodig?', [['6 cups', '6 koppies', 1, '4'], ['15 cups', '15 koppies', 1, '10'], ['30 cups', '30 koppies', 1, '20']]],
    ['Share 72 marbles in the ratio 5 : 4.', 'Verdeel 72 albasters in die verhouding 5 : 4.', [['', '', 3, '40; 32', '72 ÷ 9 = 8; 5 × 8 = 40; 4 × 8 = 32']]],
    ['Kagiso has 60 stickers and Anna has 15.', 'Kagiso het 60 plakkers en Anna het 15.', [['How many times as many stickers does Kagiso have?', 'Hoeveel keer soveel plakkers het Kagiso?', 1, '4', '60 ÷ 15 = 4'], ['Write the ratio of Kagiso\'s stickers to Anna\'s stickers with the smallest whole numbers.', 'Skryf die verhouding van Kagiso se plakkers tot Anna se plakkers met die kleinste heelgetalle.', 1, '4 : 1']]]
  ]
}));

/* ───────────── 1004 Rate ───────────── */
T.push(topic({
  id: 1004, name: ['Rate', 'Koers'], full: ['Rate: how much for one?', 'Koers: hoeveel vir een?'],
  sticker: 'tomato',
  intro: ['Tomatoes cost R24 <strong>per</strong> kilogram. A taxi drives 80 km <strong>per</strong> hour. The word “per” means “for each one”. These are <strong>rates</strong>.',
    'Tamaties kos R24 <strong>per</strong> kilogram. \'n Taxi ry 80 km <strong>per</strong> uur. Die woord “per” beteken “vir elke een”. Dit is <strong>koerse</strong>.'],
  def: [[['Rate', 'A rate compares two amounts of <strong>different kinds</strong>, such as rand and kilograms, or kilometres and hours.<br>To solve a rate problem, <strong>find 1 first</strong>:<br>divide to find the amount for 1, and then multiply.'],
    ['Koers', '\'n Koers vergelyk twee hoeveelhede van <strong>verskillende soorte</strong>, soos rand en kilogram, of kilometer en uur.<br>Om \'n koersprobleem op te los, <strong>vind eers 1</strong>:<br>deel om die hoeveelheid vir 1 te vind, en vermenigvuldig dan.']]],
  ex: [[['6 pens cost R54. What do 15 pens cost?', ['1 pen: R54 ÷ 6 = R9', '15 pens: 15 × R9 = R135']], ['6 penne kos R54. Wat kos 15 penne?', ['1 pen: R54 ÷ 6 = R9', '15 penne: 15 × R9 = R135']]],
    [['Which is the better buy: 4 rolls for R28 or 6 rolls for R36?', ['4 rolls: R28 ÷ 4 = R7 per roll', '6 rolls: R36 ÷ 6 = R6 per roll', 'The pack of 6 is cheaper per roll.']], ['Wat is die beter koop: 4 broodrolletjies vir R28 of 6 vir R36?', ['4 rolletjies: R28 ÷ 4 = R7 per rolletjie', '6 rolletjies: R36 ÷ 6 = R6 per rolletjie', 'Die pak van 6 is goedkoper per rolletjie.']]]],
  title: ['Find One First', 'Vind eers een'],
  how: ['Work out the amount for 1. Then use it.', 'Werk die hoeveelheid vir 1 uit. Gebruik dit dan.'],
  mk: l => { const r = (k, i, t) => `<div style="display:flex;align-items:center;gap:8px;margin:6px 0;font-size:18px"><span data-k="${k}" style="flex:1;max-width:210px"></span>${inp(i, t, 100)}</div>`; return `<p data-k="story" style="font-size:19px;margin:6px 0"></p>${r('l1', 'one', l === 'en' ? 'amount for 1' : 'hoeveelheid vir 1')}${r('lm', 'many', l === 'en' ? 'amount for many' : 'hoeveelheid vir baie')}`; },
  L: {
    en: { story: (k, n, t, m) => [`${n} notebooks cost R${t}. What do ${m} notebooks cost?`, `${n} bags of rice have a mass of ${t} kg. What is the mass of ${m} bags?`, `A car drives ${t} km in ${n} hours at the same speed. How far does it drive in ${m} hours?`, `A tap gives ${t} litres of water in ${n} minutes. How many litres does it give in ${m} minutes?`, `A worker earns R${t} for ${n} hours. What does the worker earn for ${m} hours?`][k], one: k => ['1 notebook (R)', '1 bag (kg)', '1 hour (km)', '1 minute (litres)', '1 hour (R)'][k], many: (k, m) => [m + ' notebooks (R)', m + ' bags (kg)', m + ' hours (km)', m + ' minutes (litres)', m + ' hours (R)'][k], ask: 'First divide to find the amount for 1.', good: (m, r, t) => `Correct! ${m} × ${r} = ${t}`, bad1: (t, n) => `To find 1, share the total equally: ${t} ÷ ${n}.`, badM: (r, m) => `${r} for one is right. Now multiply: ${m} × ${r}.` },
    af: { story: (k, n, t, m) => [`${n} notaboeke kos R${t}. Wat kos ${m} notaboeke?`, `${n} sakke rys het 'n massa van ${t} kg. Wat is die massa van ${m} sakke?`, `'n Motor ry ${t} km in ${n} uur teen dieselfde spoed. Hoe ver ry dit in ${m} uur?`, `'n Kraan gee ${t} liter water in ${n} minute. Hoeveel liter gee dit in ${m} minute?`, `'n Werker verdien R${t} vir ${n} uur. Wat verdien die werker vir ${m} uur?`][k], one: k => ['1 notaboek (R)', '1 sak (kg)', '1 uur (km)', '1 minuut (liter)', '1 uur (R)'][k], many: (k, m) => [m + ' notaboeke (R)', m + ' sakke (kg)', m + ' uur (km)', m + ' minute (liter)', m + ' uur (R)'][k], ask: 'Deel eers om die hoeveelheid vir 1 te vind.', good: (m, r, t) => `Reg! ${m} × ${r} = ${t}`, bad1: (t, n) => `Om 1 te vind, verdeel jy die totaal gelykop: ${t} ÷ ${n}.`, badM: (r, m) => `${r} vir een is reg. Vermenigvuldig nou: ${m} × ${r}.` }
  },
  fn: S.s1004,
  tip: ['In a shop, look at the price per kilogram or per litre on the shelf label. The biggest pack is not always the cheapest per kilogram.', 'Kyk in \'n winkel na die prys per kilogram of per liter op die rak. Die grootste pak is nie altyd die goedkoopste per kilogram nie.'],
  qs: [
    Q('One loaf of bread costs R18. What do 7 loaves cost?', 'Een brood kos R18. Wat kos 7 brode?', 'R126', 'K', ['7 × 18', '7 × 18'], '7 × R18 = R126', undefined, ['126']),
    Q('A car drives 320 km in 4 hours. How many kilometres does it drive per hour?', '\'n Motor ry 320 km in 4 uur. Hoeveel kilometer ry dit per uur?', '80', 'K', ['Per hour means for 1 hour. Divide.', 'Per uur beteken vir 1 uur. Deel.'], '320 ÷ 4 = 80', undefined, ['80 km']),
    Q('The mass of 15 equal bags of maize meal is 375 kg. What is the mass of 1 bag in kg?', 'Die massa van 15 gelyke sakke mieliemeel is 375 kg. Wat is die massa van 1 sak in kg?', '25', 'R', ['375 ÷ 15', '375 ÷ 15'], '375 ÷ 15 = 25', undefined, ['25 kg']),
    Q('8 pencils cost R56. What do 20 of these pencils cost?', '8 potlode kos R56. Wat kos 20 van hierdie potlode?', 'R140', 'R', ['Find the price of 1 pencil first.', 'Vind eers die prys van 1 potlood.'], 'R56 ÷ 8 = R7; 20 × R7 = R140', undefined, ['140']),
    Q('A tap gives 45 litres in 5 minutes. How many litres does it give in 12 minutes?', '\'n Kraan gee 45 liter in 5 minute. Hoeveel liter gee dit in 12 minute?', '108', 'R', ['How many litres per minute?', 'Hoeveel liter per minuut?'], '45 ÷ 5 = 9; 12 × 9 = 108'),
    Q('Which bag of rice is the cheapest per kilogram?', 'Watter sak rys is die goedkoopste per kilogram?', 3, 'C', ['Work out the price of 1 kg for each bag.', 'Werk die prys van 1 kg vir elke sak uit.'], 'R46 ÷ 2 = R23; R100 ÷ 5 = R20; R190 ÷ 10 = R19; 19 &lt; 20 &lt; 23 &lt; 25', [['1 kg for R25', '2 kg for R46', '5 kg for R100', '10 kg for R190'], ['1 kg vir R25', '2 kg vir R46', '5 kg vir R100', '10 kg vir R190']]),
    Q('A printer prints 24 pages in 3 minutes. How many minutes does it take to print 120 pages?', '\'n Drukker druk 24 bladsye in 3 minute. Hoeveel minute neem dit om 120 bladsye te druk?', '15', 'C', ['First find the pages per minute.', 'Vind eers die bladsye per minuut.'], '24 ÷ 3 = 8; 120 ÷ 8 = 15'),
    Q('16 chairs cost R7 200. How much do 124 of the same chairs cost?', '16 stoele kos R7 200. Hoeveel kos 124 van dieselfde stoele?', 'R55 800', 'P', ['1 chair costs R7 200 ÷ 16.', '1 stoel kos R7 200 ÷ 16.'], 'R7 200 ÷ 16 = R450; 124 × R450 = R55 800', undefined, ['55 800'])
  ],
  wb: [
    ['9 notebooks cost R117.', '9 notaboeke kos R117.', [['What does 1 notebook cost?', 'Wat kos 1 notaboek?', 1, 'R13', '117 ÷ 9 = 13'], ['What do 25 notebooks cost?', 'Wat kos 25 notaboeke?', 2, 'R325', '25 × 13 = 325'], ['How many notebooks can you buy for R182?', 'Hoeveel notaboeke kan jy vir R182 koop?', 2, '14', '182 ÷ 13 = 14']]],
    ['A runner runs 1 200 m in 6 minutes and keeps the same speed.', '\'n Hardloper hardloop 1 200 m in 6 minute en hou dieselfde spoed.', [['How far does the runner go in 1 minute?', 'Hoe ver kom die hardloper in 1 minuut?', 1, '200 m', '1 200 ÷ 6 = 200'], ['How many kilometres in 30 minutes?', 'Hoeveel kilometer in 30 minute?', 2, '6 km', '30 × 200 = 6 000 m']]],
    ['Which is the better buy: 3 ℓ of milk for R54 or 5 ℓ of milk for R85? Show why.', 'Wat is die beter koop: 3 ℓ melk vir R54 of 5 ℓ melk vir R85? Wys hoekom.', [['', '', 3, '5 ℓ', 'R54 ÷ 3 = R18 per litre; R85 ÷ 5 = R17 per litre', 'R54 ÷ 3 = R18 per liter; R85 ÷ 5 = R17 per liter']]]
  ]
}));

writeChapter(10, { en: 'Multiplication, Ratio and Rate', af: 'Vermenigvuldiging, Verhouding en Koers' }, T, process.argv[2]);
