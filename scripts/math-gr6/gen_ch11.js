// Grade 6 Math Magician, Chapter 11: Long division (one bilingual source). Run: node scripts/math-gr6/gen_ch11.js
// CAPS 2011 Gr 6 (1.1, Term 3): up to 4-digit ÷ 3-digit, clue boards, the long division method, checking by multiplying, remainders in problems.
const { Q, topic, writeChapter } = require('./lib.js');
const S = require('./sims_ch11.js');
const T = [];
const sp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const inp = (k, t, w) => `<input class="g4-input" data-k="${k}" inputmode="numeric" aria-label="${t}" style="width:${w || 84}px;padding:8px 6px;text-align:center">`;
/* Long division layout, worked out from the numbers: subtract groups place by place, with a note next to each line. */
const ld = (N, d, rem) => {
  const q = Math.floor(N / d), r = N % d, pad = v => v.padStart(7), L = [];
  const row = (l, v, n, top) => `<span style="display:block">${l.padStart(4)}<span style="display:inline-block;border-left:2px solid ${l ? 'currentColor' : 'transparent'}${top ? ';border-top:2px solid currentColor' : ''}">${pad(v)}</span>${n ? `<span style="font-size:14px;opacity:.8">  ${n}</span>` : ''}</span>`;
  let cur = N; L.push(row('', sp(q) + '', r ? `${rem} ${r}` : '')); L.push(row(d + ' ', sp(N), '', 1));
  String(q).split('').forEach((c, i, a) => { const g = c * 10 ** (a.length - 1 - i); if (!g) return; L.push(row('', '− ' + sp(g * d), `${g} × ${d}`)); cur -= g * d; L.push(row('', sp(cur), '', 1)); });
  return `<span class="g4-col" style="display:block;font-size:20px;padding:8px;max-width:340px;box-sizing:border-box;margin:8px 0" role="img" aria-label="${N} ÷ ${d}">${L.join('')}</span>`;
};

/* ───────────── 1101 Dividing by 2-digit numbers ───────────── */
T.push(topic({
  id: 1101, name: ['Dividing by 2-digit numbers', 'Deel deur 2-syfergetalle'], full: ['Long division by 2-digit numbers', 'Langdeling deur 2-syfergetalle'],
  sticker: 'boiled-egg',
  intro: ['A farm packs 2 976 eggs into boxes of 24. How many boxes is that? <strong>Long division</strong> takes away big groups first, so the work stays short.',
    '\'n Plaas pak 2 976 eiers in bokse van 24. Hoeveel bokse is dit? <strong>Langdeling</strong> neem eers groot groepe weg, so die werk bly kort.'],
  def: [[['Long division: 2 976 ÷ 24', ld(2976, 24, '') + '<strong>Hundreds:</strong> 24 goes into 29 once, so take away 100 groups.<br><strong>Tens:</strong> 24 goes into 57 twice, so take away 20 groups.<br><strong>Units:</strong> 24 goes into 96 four times.<br>The answer is 100 + 20 + 4 = 124.' + '<br>Estimate first. For 6 150 ÷ 29, think of 6 000 ÷ 30 = 200.'],
    ['Langdeling: 2 976 ÷ 24', ld(2976, 24, '') + '<strong>Honderde:</strong> 24 gaan een keer in 29, so neem 100 groepe weg.<br><strong>Tiene:</strong> 24 gaan twee keer in 57, so neem 20 groepe weg.<br><strong>Ene:</strong> 24 gaan vier keer in 96.<br>Die antwoord is 100 + 20 + 4 = 124.' + '<br>Skat eers. Vir 6 150 ÷ 29 dink jy aan 6 000 ÷ 30 = 200.']]],
  ex: [[['A zero in the answer: 7 344 ÷ 36', ['A clue board helps: 2 × 36 = 72; 4 × 36 = 144; 5 × 36 = 180', ld(7344, 36, ''), '36 does not go into 14, so there are 0 tens. Write the 0: the answer is 204 and not 24.', 'Check: 204 × 36 = 7 344']],
    ['\'n Nul in die antwoord: 7 344 ÷ 36', ['\'n Leidraadbord help: 2 × 36 = 72; 4 × 36 = 144; 5 × 36 = 180', ld(7344, 36, ''), '36 gaan nie in 14 nie, so daar is 0 tiene. Skryf die 0: die antwoord is 204 en nie 24 nie.', 'Toets: 204 × 36 = 7 344']]],
    [['When something is left over: 3 000 ÷ 27', ['Hundreds: 27 goes into 30 once. <span class="math">3 000 − 2 700 = 300</span>', 'Tens: 27 goes into 30 once. <span class="math">300 − 270 = 30</span>', 'Units: 27 goes into 30 once. <span class="math">30 − 27 = 3</span>. The 3 is smaller than 27, so stop. It is the <strong>remainder</strong>.', '<span class="math">3 000 ÷ 27 = 111 remainder 3</span>. Check: <span class="math">111 × 27 + 3 = 3 000</span>']],
    ['Wanneer iets oorbly: 3 000 ÷ 27', ['Honderde: 27 gaan een keer in 30 in. <span class="math">3 000 − 2 700 = 300</span>', 'Tiene: 27 gaan een keer in 30 in. <span class="math">300 − 270 = 30</span>', 'Ene: 27 gaan een keer in 30 in. <span class="math">30 − 27 = 3</span>. Die 3 is kleiner as 27, so hou op. Dit is die <strong>res</strong>.', '<span class="math">3 000 ÷ 27 = 111 res 3</span>. Toets: <span class="math">111 × 27 + 3 = 3 000</span>']]]],
  title: ['Digit by Digit', 'Syfer vir syfer'],
  how: ['Find the answer one digit at a time. Use the clue board.', 'Vind die antwoord een syfer op \'n slag. Gebruik die leidraadbord.'],
  mk: l => `<div class="g4-big" data-k="task" style="font-size:27px"></div><div data-k="clue" style="display:flex;flex-wrap:wrap;gap:6px;font-size:15px;margin:8px 0"></div><ul class="g4-steps" data-k="log"></ul><div class="g4-row" style="font-size:18px"><span data-k="ask"></span>${inp('g', l === 'en' ? 'how many groups' : 'hoeveel groepe', 60)}</div>`,
  L: {
    en: { step: (d, c, p) => `How many ${d}s are in <b>${c}</b>${p ? ' ' + ['', 'tens', 'hundreds', 'thousands'][p] : ''}?`, ask: 'Find the biggest multiple on the clue board that still fits.', type: 'Type a number. If it does not fit, type 0.', big: (g, d, p, c) => `${g} × ${d} = ${p}. That is more than ${c}. Try a smaller number.`, small: (g, d, r) => `Too small: there would still be ${r} left, and that is enough for another ${d}.`, next: (r, n, c) => `Right! ${r} left. Bring down the ${n}: now there is ${c}.`, good: (N, d, Q, R, p) => `Correct! ${N} ÷ ${d} = ${Q}${R ? ' remainder ' + R : ''}. Check: ${Q} × ${d} = ${p}${R ? ', and ' + p + ' + ' + R + ' = ' + N : ''}` },
    af: { step: (d, c, p) => `Hoeveel ${d}'s is in <b>${c}</b>${p ? ' ' + ['', 'tiene', 'honderde', 'duisende'][p] : ''}?`, ask: 'Vind die grootste veelvoud op die leidraadbord wat nog pas.', type: 'Tik \'n getal. As dit nie pas nie, tik 0.', big: (g, d, p, c) => `${g} × ${d} = ${p}. Dit is meer as ${c}. Probeer 'n kleiner getal.`, small: (g, d, r) => `Te klein: daar sou nog ${r} oor wees, en dit is genoeg vir nog 'n ${d}.`, next: (r, n, c) => `Reg! ${r} bly oor. Bring die ${n} af: nou is daar ${c}.`, good: (N, d, Q, R, p) => `Reg! ${N} ÷ ${d} = ${Q}${R ? ' res ' + R : ''}. Toets: ${Q} × ${d} = ${p}${R ? ', en ' + p + ' + ' + R + ' = ' + N : ''}` }
  },
  fn: S.s1101,
  tip: ['After each step, the number that is left must be smaller than the divisor. If it is not, one more group fits.', 'Ná elke stap moet die getal wat oorbly, kleiner as die deler wees. As dit nie is nie, pas nog \'n groep in.'],
  qs: [
    Q('Calculate: 480 ÷ 12', 'Bereken: 480 ÷ 12', '40', 'K', ['48 ÷ 12 = 4', '48 ÷ 12 = 4'], '480 ÷ 12 = 40'),
    Q('Which is the best estimate for 3 924 ÷ 38?', 'Watter een is die beste skatting vir 3 924 ÷ 38?', 1, 'K', ['Round to 4 000 and 40.', 'Rond af tot 4 000 en 40.'], '4 000 ÷ 40 = 100', ['10', '100', '200', '1 000']),
    Q('Calculate: 4 515 ÷ 35', 'Bereken: 4 515 ÷ 35', '129', 'R', ['35 goes into 45 once.', '35 gaan een keer in 45.'], '3 500 + 700 + 315 = 4 515; 100 + 20 + 9 = 129'),
    Q('Calculate: 5 616 ÷ 27', 'Bereken: 5 616 ÷ 27', '208', 'R', ['27 goes into 56 twice. Then look: does 27 go into 21?', '27 gaan twee keer in 56. Kyk dan: gaan 27 in 21?'], '200 × 27 = 5 400; 216 ÷ 27 = 8; 200 + 8 = 208'),
    Q('Calculate: 8 874 ÷ 18', 'Bereken: 8 874 ÷ 18', '493', 'R', ['4 × 18 = 72 and 9 × 18 = 162', '4 × 18 = 72 en 9 × 18 = 162'], '7 200 + 1 620 + 54 = 8 874; 400 + 90 + 3 = 493'),
    Q('What is the remainder of 5 000 ÷ 23?', 'Wat is die res van 5 000 ÷ 23?', '9', 'C', ['200 × 23 = 4 600. How many 23s are in 400?', '200 × 23 = 4 600. Hoeveel 23\'s is in 400?'], '217 × 23 = 4 991; 5 000 − 4 991 = 9'),
    Q('Find the missing number: □ ÷ 18 = 215', 'Vind die ontbrekende getal: □ ÷ 18 = 215', '3 870', 'C', ['Use multiplication, the inverse of division.', 'Gebruik vermenigvuldiging, die omgekeerde van deling.'], '215 × 18 = 3 870'),
    Q('1 924 learners sit in 26 equal groups. How many learners are in each group?', '1 924 leerders sit in 26 gelyke groepe. Hoeveel leerders is in elke groep?', '74', 'P', ['1 924 ÷ 26; 7 × 26 = 182', '1 924 ÷ 26; 7 × 26 = 182'], '1 924 ÷ 26 = 74')
  ],
  wb: [
    ['Make a clue board and calculate.', 'Maak \'n leidraadbord en bereken.', [['3 432 ÷ 22', null, 3, '156', '156 × 22 = 3 432'], ['9 072 ÷ 42', null, 3, '216', '216 × 42 = 9 072'], ['6 175 ÷ 19', null, 3, '325', '325 × 19 = 6 175']]],
    ['Calculate. Write the remainder.', 'Bereken. Skryf die res.', [['2 500 ÷ 34', null, 3, ['73 remainder 18', '73 res 18'], '73 × 34 = 2 482; 2 482 + 18 = 2 500'], ['7 819 ÷ 25', null, 3, ['312 remainder 19', '312 res 19'], '312 × 25 = 7 800; 7 800 + 19 = 7 819']]],
    ['A farm packs 4 296 eggs into boxes of 24. How many boxes are full?', '\'n Plaas pak 4 296 eiers in bokse van 24. Hoeveel bokse is vol?', [['', '', 3, '179', '4 296 ÷ 24 = 179']]]
  ]
}));

/* ───────────── 1102 Dividing by 3-digit numbers ───────────── */
T.push(topic({
  id: 1102, name: ['Dividing by 3-digit numbers', 'Deel deur 3-syfergetalle'], full: ['Long division by 3-digit numbers', 'Langdeling deur 3-syfergetalle'],
  sticker: 'truck',
  intro: ['A truck takes 125 bags of cement at a time. There are 3 125 bags. How many trips must the truck make? Nobody knows the 125 times table, but you can <strong>build a clue board</strong>.',
    '\'n Vragmotor neem 125 sakke sement op \'n slag. Daar is 3 125 sakke. Hoeveel ritte moet die vragmotor ry? Niemand ken die 125-tafel nie, maar jy kan <strong>\'n leidraadbord bou</strong>.'],
  def: [[['Build a clue board', 'Start with easy multiples of 132. Then double and halve.<br><span class="math">10 × 132 = 1 320</span><br><span class="math">20 × 132 = 2 640</span> (double)<br><span class="math">5 × 132 = 660</span> (half of 1 320)<br><span class="math">2 × 132 = 264</span> and <span class="math">4 × 132 = 528</span> (double, and double again)'],
    ['Bou \'n leidraadbord', 'Begin met maklike veelvoude van 132. Verdubbel en halveer dan.<br><span class="math">10 × 132 = 1 320</span><br><span class="math">20 × 132 = 2 640</span> (verdubbel)<br><span class="math">5 × 132 = 660</span> (die helfte van 1 320)<br><span class="math">2 × 132 = 264</span> en <span class="math">4 × 132 = 528</span> (verdubbel, en verdubbel weer)']]],
  ex: [[['3 848 ÷ 132', ['Estimate: 4 000 ÷ 100 = 40. The real answer is smaller, because 132 is bigger than 100.', ld(3848, 132, 'remainder'), '20 groups and 9 groups make 29 groups, and 20 is left over.', 'Check: 29 × 132 = 3 828, and 3 828 + 20 = 3 848']],
    ['3 848 ÷ 132', ['Skat: 4 000 ÷ 100 = 40. Die regte antwoord is kleiner, want 132 is groter as 100.', ld(3848, 132, 'res'), '20 groepe en 9 groepe maak 29 groepe, en 20 bly oor.', 'Toets: 29 × 132 = 3 828, en 3 828 + 20 = 3 848']]]],
  title: ['Clue Board', 'Leidraadbord'],
  how: ['Tap a clue to take away that many groups. Then add up the groups.', 'Tik op \'n leidraad om soveel groepe weg te neem. Tel dan die groepe op.'],
  mk: l => { const e = l === 'en'; return `<div class="g4-big" data-k="task"></div><div class="g4-row" data-k="board"></div><ul class="g4-steps" data-k="log"></ul><p data-k="left" style="font-size:18px;font-weight:800;margin:6px 0"></p><div class="g4-row" style="font-size:18px"><label>${e ? 'Answer' : 'Antwoord'} ${inp('q', e ? 'answer' : 'antwoord', 76)}</label><label>${e ? 'remainder' : 'res'} ${inp('r', e ? 'remainder' : 'res', 76)}</label></div>`; },
  L: {
    en: { left: (r, g) => `Left: ${r} · groups so far: ${g}`, ask: d => `Take away as many groups of ${d} as you can. Use the big clues first.`, more: 'Good. Take away more groups.', done: 'There is not enough for another group. Type the number of groups and the remainder.', notDone: d => `You can still take away groups of ${d}. Go on first.`, good: (N, d, Q, R, p) => `Correct! ${N} ÷ ${d} = ${Q}${R ? ' remainder ' + R : ''}. Check: ${Q} × ${d} = ${p}${R ? ', and ' + p + ' + ' + R + ' = ' + N : ''}`, bad: 'Not yet. Add up all the groups you took away. The number that is left is the remainder.' },
    af: { left: (r, g) => `Oor: ${r} · groepe tot dusver: ${g}`, ask: d => `Neem soveel groepe van ${d} weg as wat jy kan. Gebruik eers die groot leidrade.`, more: 'Goed. Neem nog groepe weg.', done: 'Daar is nie genoeg vir nog \'n groep nie. Tik die aantal groepe en die res.', notDone: d => `Jy kan nog groepe van ${d} wegneem. Gaan eers aan.`, good: (N, d, Q, R, p) => `Reg! ${N} ÷ ${d} = ${Q}${R ? ' res ' + R : ''}. Toets: ${Q} × ${d} = ${p}${R ? ', en ' + p + ' + ' + R + ' = ' + N : ''}`, bad: 'Nog nie. Tel al die groepe op wat jy weggeneem het. Die getal wat oorbly, is die res.' }
  },
  fn: S.s1102,
  tip: ['Not sure which digit to try? Round the divisor. For 7 448 ÷ 196, think of 7 400 ÷ 200.', 'Nie seker watter syfer om te probeer nie? Rond die deler af. Vir 7 448 ÷ 196, dink aan 7 400 ÷ 200.'],
  qs: [
    Q('10 × 145 = 1 450. What is 20 × 145?', '10 × 145 = 1 450. Wat is 20 × 145?', '2 900', 'K', ['Double 1 450.', 'Verdubbel 1 450.'], '2 × 1 450 = 2 900'),
    Q('Which is the best estimate for 8 215 ÷ 198?', 'Watter een is die beste skatting vir 8 215 ÷ 198?', 2, 'K', ['Round to 8 000 and 200.', 'Rond af tot 8 000 en 200.'], '8 000 ÷ 200 = 40', ['4', '20', '40', '400']),
    Q('Calculate: 3 125 ÷ 125', 'Bereken: 3 125 ÷ 125', '25', 'R', ['20 × 125 = 2 500', '20 × 125 = 2 500'], '2 500 + 625 = 3 125; 20 + 5 = 25'),
    Q('Calculate: 4 368 ÷ 104', 'Bereken: 4 368 ÷ 104', '42', 'R', ['4 × 104 = 416', '4 × 104 = 416'], '4 160 + 208 = 4 368; 40 + 2 = 42'),
    Q('What is the remainder of 5 000 ÷ 240?', 'Wat is die res van 5 000 ÷ 240?', '200', 'R', ['20 × 240 = 4 800', '20 × 240 = 4 800'], '5 000 − 4 800 = 200'),
    Q('You calculate 6 200 ÷ 215. What is the biggest group of tens that you can take away first?', 'Jy bereken 6 200 ÷ 215. Wat is die grootste groep tiene wat jy eerste kan wegneem?', 1, 'C', ['Work out 20 × 215 and 30 × 215.', 'Werk 20 × 215 en 30 × 215 uit.'], ['20 × 215 = 4 300 fits. 30 × 215 = 6 450 is more than 6 200, so take 20 × 215.', '20 × 215 = 4 300 pas. 30 × 215 = 6 450 is meer as 6 200, so neem 20 × 215.'], ['10 × 215', '20 × 215', '30 × 215', '40 × 215']),
    Q('Calculate: 9 135 ÷ 315', 'Bereken: 9 135 ÷ 315', '29', 'C', ['30 × 315 = 9 450. That is one group too many.', '30 × 315 = 9 450. Dit is een groep te veel.'], '9 450 − 315 = 9 135; 30 − 1 = 29'),
    Q('A farmer packs 8 640 oranges. 144 oranges go into each crate. How many crates does the farmer need?', '\'n Boer pak 8 640 lemoene. 144 lemoene gaan in elke krat. Hoeveel kratte het die boer nodig?', '60', 'P', ['6 × 144 = 864', '6 × 144 = 864'], '8 640 ÷ 144 = 60')
  ],
  wb: [
    ['Build a clue board for 115: 10 ×, 20 ×, 5 ×, 2 ×.', 'Bou \'n leidraadbord vir 115: 10 ×, 20 ×, 5 ×, 2 ×.', [['', '', 2, '1 150; 2 300; 575; 230']]],
    ['Calculate with long division.', 'Bereken met langdeling.', [['2 875 ÷ 115', null, 3, '25', '25 × 115 = 2 875'], ['7 448 ÷ 196', null, 3, '38', '38 × 196 = 7 448'], ['9 000 ÷ 112', null, 3, ['80 remainder 40', '80 res 40'], '80 × 112 = 8 960; 8 960 + 40 = 9 000']]],
    ['A truck takes 125 bags of cement on each trip. How many trips does it make for 4 500 bags?', '\'n Vragmotor neem 125 sakke sement op elke rit. Hoeveel ritte ry dit vir 4 500 sakke?', [['', '', 3, '36', '4 500 ÷ 125 = 36']]]
  ]
}));

/* ───────────── 1103 Checking division ───────────── */
T.push(topic({
  id: 1103, name: ['Checking division', 'Deling kontroleer'], full: ['Estimating and checking division', 'Deling skat en kontroleer'],
  sticker: 'scales',
  intro: ['Division has many steps, so mistakes happen easily. Luckily you can always find out if your answer is right: <strong>multiply back</strong>.',
    'Deling het baie stappe, so foute gebeur maklik. Gelukkig kan jy altyd uitvind of jou antwoord reg is: <strong>vermenigvuldig terug</strong>.'],
  def: [[['The parts of a division', '<span class="math">3 447 ÷ 17 = 202 remainder 13</span><br>3 447 is the <strong>dividend</strong>, 17 is the <strong>divisor</strong>, 202 is the <strong>quotient</strong> and 13 is the <strong>remainder</strong>.<br><strong>To check:</strong> quotient × divisor + remainder = dividend<br><span class="math">202 × 17 + 13 = 3 434 + 13 = 3 447</span>'],
    ['Die dele van \'n deling', '<span class="math">3 447 ÷ 17 = 202 res 13</span><br>3 447 is die <strong>deeltal</strong>, 17 is die <strong>deler</strong>, 202 is die <strong>kwosiënt</strong> en 13 is die <strong>res</strong>.<br><strong>Om te kontroleer:</strong> kwosiënt × deler + res = deeltal<br><span class="math">202 × 17 + 13 = 3 434 + 13 = 3 447</span>']]],
  ex: [[['Is 3 636 ÷ 12 = 33 right?', ['Estimate: 3 600 ÷ 12 = 300. The answer 33 is much too small.', 'Multiply back: 33 × 12 = 396, and not 3 636.', 'A zero was left out. The right answer is 303, because 303 × 12 = 3 636.']],
    ['Is 3 636 ÷ 12 = 33 reg?', ['Skat: 3 600 ÷ 12 = 300. Die antwoord 33 is heeltemal te klein.', 'Vermenigvuldig terug: 33 × 12 = 396, en nie 3 636 nie.', '\'n Nul is uitgelaat. Die regte antwoord is 303, want 303 × 12 = 3 636.']]]],
  title: ['Right or Wrong?', 'Reg of verkeerd?'],
  how: ['Multiply back, then decide whether the division is right.', 'Vermenigvuldig terug en besluit dan of die deling reg is.'],
  btn: 'new',
  mk: l => { const e = l === 'en'; return `<div data-k="st"></div><div class="g4-row" style="font-size:18px">${e ? 'Multiply back:' : 'Vermenigvuldig terug:'} ${inp('prod', e ? 'product plus remainder' : 'produk plus res', 110)}</div><div class="g4-row"><button class="g4-btn" data-v="yes">✓ ${e ? 'Right' : 'Reg'}</button><button class="g4-btn" data-v="no">✗ ${e ? 'Wrong' : 'Verkeerd'}</button></div><p data-k="score" style="margin:4px 0"></p>`; },
  L: {
    en: { remWord: 'remainder', ask: (a, d, r) => `Work out ${a} × ${d}${r ? ' + ' + r : ''}. Then tap Right or Wrong.`, badProd: (a, d, r) => `First work out ${a} × ${d}${r ? ', and then add the remainder ' + r : ''}.`, yes: 'Well judged!', no: 'Look again.', isRight: p => `You got ${p}, the same as the dividend. The division is right.`, isWrong: (p, N, Q, R) => `You got ${p}, but the dividend is ${N}. The right answer is ${Q}${R ? ' remainder ' + R : ''}.`, score: (a, b) => `Score: ${a} out of ${b}` },
    af: { remWord: 'res', ask: (a, d, r) => `Werk ${a} × ${d}${r ? ' + ' + r : ''} uit. Tik dan op Reg of Verkeerd.`, badProd: (a, d, r) => `Werk eers ${a} × ${d} uit${r ? ', en tel dan die res ' + r + ' by' : ''}.`, yes: 'Goed geoordeel!', no: 'Kyk weer.', isRight: p => `Jy het ${p} gekry, dieselfde as die deeltal. Die deling is reg.`, isWrong: (p, N, Q, R) => `Jy het ${p} gekry, maar die deeltal is ${N}. Die regte antwoord is ${Q}${R ? ' res ' + R : ''}.`, score: (a, b) => `Telling: ${a} uit ${b}` }
  },
  fn: S.s1103,
  tip: ['The remainder must always be smaller than the divisor. When you divide by 125, the biggest remainder is 124.', 'Die res moet altyd kleiner as die deler wees. As jy deur 125 deel, is die grootste res 124.'],
  qs: [
    Q('Which calculation checks that 952 ÷ 28 = 34?', 'Watter berekening kontroleer dat 952 ÷ 28 = 34?', 3, 'K', ['Quotient × divisor', 'Kwosiënt × deler'], '34 × 28 = 952', ['952 × 28', '952 − 34', '34 + 28', '34 × 28']),
    Q('A number is divided by 30. The answer is 26 remainder 11. What is the number?', '\'n Getal word deur 30 gedeel. Die antwoord is 26 res 11. Wat is die getal?', '791', 'K', ['26 × 30, then add 11', '26 × 30, tel dan 11 by'], '26 × 30 + 11 = 780 + 11 = 791'),
    Q('Which number can <strong>not</strong> be a remainder when you divide by 120?', 'Watter getal kan <strong>nie</strong> \'n res wees as jy deur 120 deel nie?', 0, 'R', ['The remainder must be smaller than the divisor.', 'Die res moet kleiner as die deler wees.'], ['125 is bigger than 120, so one more group of 120 fits.', '125 is groter as 120, so nog een groep van 120 pas in.'], ['125', '119', '60', '1']),
    Q('A number is divided by 125. The answer is 31 remainder 14. What is the number?', '\'n Getal word deur 125 gedeel. Die antwoord is 31 res 14. Wat is die getal?', '3 889', 'R', ['31 × 125 = 3 875', '31 × 125 = 3 875'], '31 × 125 + 14 = 3 875 + 14 = 3 889'),
    Q('Estimate 7 920 ÷ 412. Which answer makes sense?', 'Skat 7 920 ÷ 412. Watter antwoord maak sin?', 2, 'R', ['8 000 ÷ 400', '8 000 ÷ 400'], ['8 000 ÷ 400 = 20, so an answer close to 20 makes sense: 19 remainder 92', '8 000 ÷ 400 = 20, so \'n antwoord naby 20 maak sin: 19 res 92'], [['2 remainder 96', '190 remainder 2', '19 remainder 92', '1 900'], ['2 res 96', '190 res 2', '19 res 92', '1 900']]),
    Q('6 048 ÷ 144 = 42. What is the remainder of 6 050 ÷ 144?', '6 048 ÷ 144 = 42. Wat is die res van 6 050 ÷ 144?', '2', 'C', ['How much bigger is 6 050 than 6 048?', 'Hoeveel groter is 6 050 as 6 048?'], '6 050 − 6 048 = 2'),
    Q('Bongani says 8 120 ÷ 40 = 23. What is the right answer?', 'Bongani sê 8 120 ÷ 40 = 23. Wat is die regte antwoord?', '203', 'C', ['Estimate: 8 000 ÷ 40 = 200. Is a zero left out?', 'Skat: 8 000 ÷ 40 = 200. Is \'n nul uitgelaat?'], '200 × 40 = 8 000; 3 × 40 = 120; 200 + 3 = 203'),
    Q('A shop pays R9 900 for 225 equal shirts. What does one shirt cost? Multiply back to check.', '\'n Winkel betaal R9 900 vir 225 gelyke hemde. Wat kos een hemp? Vermenigvuldig terug om te kontroleer.', 'R44', 'P', ['40 × 225 = 9 000', '40 × 225 = 9 000'], 'R9 900 ÷ 225 = R44; 44 × 225 = 9 900', undefined, ['44'])
  ],
  wb: [
    ['Multiply back. Is the answer right or wrong? Correct the wrong ones.', 'Vermenigvuldig terug. Is die antwoord reg of verkeerd? Maak die verkeerde antwoorde reg.', [['4 816 ÷ 112 = 43', null, 2, ['right', 'reg'], '43 × 112 = 4 816'], ['2 590 ÷ 35 = 75', null, 2, ['wrong', 'verkeerd'], '75 × 35 = 2 625; the right answer is 74', '75 × 35 = 2 625; die regte antwoord is 74'], [`3 210 ÷ 15 = 214`, null, 2, ['right', 'reg'], '214 × 15 = 3 210']]],
    ['The quotient is 27, the divisor is 136 and the remainder is 50. What is the dividend?', 'Die kwosiënt is 27, die deler is 136 en die res is 50. Wat is die deeltal?', [['', '', 3, '3 722', '27 × 136 + 50 = 3 672 + 50 = 3 722']]],
    ['Why can the remainder never be equal to the divisor?', 'Hoekom kan die res nooit gelyk aan die deler wees nie?', [['', '', 2, '—', 'Then one more full group fits in, so the quotient is too small.', 'Dan pas nog een vol groep in, so die kwosiënt is te klein.']]]
  ]
}));

/* ───────────── 1104 Division problems ───────────── */
T.push(topic({
  id: 1104, name: ['Division problems', 'Deelprobleme'], full: ['What does the remainder mean?', 'Wat beteken die res?'],
  sticker: 'car',
  intro: ['130 people travel in minibus taxis. Each taxi has 15 seats. 130 ÷ 15 = 8 remainder 10. Do they need 8 taxis or 9? The <strong>story</strong> tells you what to do with the remainder.',
    '130 mense reis in minibustaxi\'s. Elke taxi het 15 sitplekke. 130 ÷ 15 = 8 res 10. Het hulle 8 taxi\'s of 9 nodig? Die <strong>storie</strong> vertel jou wat om met die res te doen.'],
  def: [[['Four things you can do with a remainder', '<strong>Add one more:</strong> everyone must have a seat, so use an extra taxi.<br><strong>Leave it out:</strong> you want only full boxes.<br><strong>The remainder is the answer:</strong> how many are left over?<br><strong>Share it too:</strong> cut the rest into fractions, for example rope or bread.'],
    ['Vier dinge wat jy met \'n res kan doen', '<strong>Tel een by:</strong> almal moet \'n sitplek hê, so gebruik nog \'n taxi.<br><strong>Laat dit uit:</strong> jy wil net vol bokse hê.<br><strong>Die res is die antwoord:</strong> hoeveel bly oor?<br><strong>Verdeel dit ook:</strong> sny die res in breuke, byvoorbeeld tou of brood.']]],
  ex: [[['One division, different answers: 500 ÷ 24 = 20 remainder 20', ['500 apples, 24 in a box. How many <strong>full</strong> boxes? <strong>20</strong>', 'How many apples are <strong>left over</strong>? <strong>20</strong>', '500 people, 24 on a bus. How many buses must come? <strong>21</strong>, because 20 people still need a seat.']],
    ['Een deling, verskillende antwoorde: 500 ÷ 24 = 20 res 20', ['500 appels, 24 in \'n boks. Hoeveel <strong>vol</strong> bokse? <strong>20</strong>', 'Hoeveel appels <strong>bly oor</strong>? <strong>20</strong>', '500 mense, 24 op \'n bus. Hoeveel busse moet kom? <strong>21</strong>, want 20 mense het nog \'n sitplek nodig.']]],
  [['Share the remainder', ['16 groups share 200 m of rope equally: 200 ÷ 16 = 12 remainder 8', 'The 8 m that is left is also shared by 16: 8/16 = 1/2 m each.', 'Each group gets 12 1/2 m.']],
    ['Verdeel die res', ['16 groepe verdeel 200 m tou gelykop: 200 ÷ 16 = 12 res 8', 'Die 8 m wat oorbly, word ook deur 16 verdeel: 8/16 = 1/2 m elk.', 'Elke groep kry 12 1/2 m.']]]],
  title: ['Read the Story', 'Lees die storie'],
  how: ['Divide. Then decide what the remainder means in the story.', 'Deel. Besluit dan wat die res in die storie beteken.'],
  mk: l => { const e = l === 'en'; return `<p data-k="story" style="font-size:20px;margin:6px 0"></p><div class="g4-row" style="font-size:18px"><label>÷ = ${inp('q', e ? 'quotient' : 'kwosiënt', 76)}</label><label>${e ? 'remainder' : 'res'} ${inp('r', e ? 'remainder' : 'res', 76)}</label></div><div class="g4-row" style="font-size:18px;font-weight:800"><label>${e ? 'Answer to the story:' : 'Antwoord op die storie:'} ${inp('a', e ? 'answer to the story' : 'antwoord op die storie', 84)}</label></div>`; },
  L: {
    en: { story: (k, N, d) => [`${N} learners go to a show. A bus has ${d} seats. How many buses must come?`, `A shop must pack ${N} tins. A crate takes ${d} tins. How many crates does it need for all the tins?`, `A bakery puts ${d} biscuits in a box. How many boxes can it fill with ${N} biscuits?`, `Each dress needs ${d} cm of ribbon. How many dresses can you finish with ${N} cm of ribbon?`, `${N} chairs are put in rows of ${d}. How many chairs are left over?`, `A farmer shares ${N} seedlings equally between ${d} gardens. How many seedlings are left over?`][k], ask: 'First divide. Then read the question again.', badDiv: (N, d) => `First check the division: ${N} ÷ ${d}. Multiply back to test it.`, bad: { up: 'The division is right. But what happens to those that are left over? They also need a place.', down: 'The division is right. But the question asks only about full or finished ones.', rem: 'The division is right. But the question asks how many are left over.' }, good: { up: 'Correct! The ones that are left over need one more.', down: 'Correct! The remainder is not enough for another one.', rem: 'Correct! Here the remainder is the answer.' } },
    af: { story: (k, N, d) => [`${N} leerders gaan na 'n vertoning. 'n Bus het ${d} sitplekke. Hoeveel busse moet kom?`, `'n Winkel moet ${N} blikkies pak. 'n Krat neem ${d} blikkies. Hoeveel kratte het dit vir al die blikkies nodig?`, `'n Bakkery sit ${d} koekies in 'n boks. Hoeveel bokse kan dit met ${N} koekies vul?`, `Elke rok het ${d} cm lint nodig. Hoeveel rokke kan jy met ${N} cm lint klaarmaak?`, `${N} stoele word in rye van ${d} gesit. Hoeveel stoele bly oor?`, `'n Boer verdeel ${N} saailinge gelykop tussen ${d} tuine. Hoeveel saailinge bly oor?`][k], ask: 'Deel eers. Lees dan weer die vraag.', badDiv: (N, d) => `Kontroleer eers die deling: ${N} ÷ ${d}. Vermenigvuldig terug om dit te toets.`, bad: { up: 'Die deling is reg. Maar wat gebeur met dié wat oorbly? Hulle het ook \'n plek nodig.', down: 'Die deling is reg. Maar die vraag vra net oor dié wat vol of klaar is.', rem: 'Die deling is reg. Maar die vraag vra hoeveel oorbly.' }, good: { up: 'Reg! Dié wat oorbly, het nog een nodig.', down: 'Reg! Die res is nie genoeg vir nog een nie.', rem: 'Reg! Hier is die res die antwoord.' } }
  },
  fn: S.s1104,
  tip: ['When you have an answer, put it back into the story. Does it make sense?', 'As jy \'n antwoord het, sit dit terug in die storie. Maak dit sin?'],
  qs: [
    Q('170 people travel in taxis with 15 seats each. How many taxis do they need?', '170 mense reis in taxi\'s met 15 sitplekke elk. Hoeveel taxi\'s het hulle nodig?', '12', 'K', ['170 ÷ 15 = 11 remainder 5', '170 ÷ 15 = 11 res 5'], ['11 taxis take 165 people. 5 people still need a seat: 11 + 1 = 12', '11 taxi\'s neem 165 mense. 5 mense het nog \'n sitplek nodig: 11 + 1 = 12']),
    Q('How many full boxes of 36 can you pack with 800 apples?', 'Hoeveel vol bokse van 36 kan jy met 800 appels pak?', '22', 'K', ['Only full boxes count.', 'Net vol bokse tel.'], ['22 × 36 = 792. The 8 apples that are left do not fill a box.', '22 × 36 = 792. Die 8 appels wat oorbly, maak nie \'n boks vol nie.']),
    Q('Each necklace has 36 beads. You have 1 000 beads and make as many necklaces as you can. How many beads are left over?', 'Elke halssnoer het 36 krale. Jy het 1 000 krale en maak soveel halssnoere as wat jy kan. Hoeveel krale bly oor?', '28', 'R', ['27 × 36 = 972', '27 × 36 = 972'], '1 000 − 972 = 28'),
    Q('4 500 fans travel by bus. Each bus has 65 seats. How many buses must come?', '4 500 ondersteuners reis per bus. Elke bus het 65 sitplekke. Hoeveel busse moet kom?', '70', 'R', ['69 × 65 = 4 485', '69 × 65 = 4 485'], ['4 500 − 4 485 = 15, so 15 people still need a seat: 69 + 1 = 70', '4 500 − 4 485 = 15, so 15 mense het nog \'n sitplek nodig: 69 + 1 = 70']),
    Q('A roll has 3 000 cm of ribbon. How many pieces of 140 cm can you cut?', '\'n Rol het 3 000 cm lint. Hoeveel stukke van 140 cm kan jy sny?', '21', 'R', ['21 × 140 = 2 940', '21 × 140 = 2 940'], ['3 000 − 2 940 = 60. That is too short for another piece, so 21.', '3 000 − 2 940 = 60. Dit is te kort vir nog \'n stuk, so 21.']),
    Q('12 friends share 30 pizzas equally. How much pizza does each friend get?', '12 vriende verdeel 30 pizzas gelykop. Hoeveel pizza kry elke vriend?', 1, 'C', ['30 ÷ 12 = 2 remainder 6. Cut the last 6 pizzas.', '30 ÷ 12 = 2 res 6. Sny die laaste 6 pizzas.'], '6/12 = 1/2; 2 + 1/2 = 2 1/2', ['2', '2 1/2', '2 6/10', '3']),
    Q('For which question is the answer 13, if 200 ÷ 16 = 12 remainder 8?', 'Vir watter vraag is die antwoord 13, as 200 ÷ 16 = 12 res 8?', 0, 'C', ['When do you need one more?', 'Wanneer het jy nog een nodig?'], ['All 200 people need a seat, also the last 8: 12 + 1 = 13', 'Al 200 mense het \'n sitplek nodig, ook die laaste 8: 12 + 1 = 13'], [['16 people sit at a table. How many tables do 200 people need?', '16 eggs go into a tray. How many trays can you fill?', '16 sweets go into a bag. How many sweets are left over?', '16 friends share 200 m of rope. How much does each one get?'], ['16 mense sit by \'n tafel. Hoeveel tafels het 200 mense nodig?', '16 eiers gaan in \'n rak. Hoeveel rakke kan jy vul?', '16 lekkers gaan in \'n sakkie. Hoeveel lekkers bly oor?', '16 vriende verdeel 200 m tou. Hoeveel kry elkeen?']]),
    Q('1 248 learners and 36 teachers go on an outing. Each bus takes 60 people and costs R1 850. What do the buses cost altogether?', '1 248 leerders en 36 onderwysers gaan op \'n uitstappie. Elke bus neem 60 mense en kos R1 850. Wat kos die busse altesaam?', 'R40 700', 'P', ['How many people go? How many buses must come?', 'Hoeveel mense gaan? Hoeveel busse moet kom?'], ['1 248 + 36 = 1 284; 21 × 60 = 1 260, so 24 people need one more bus: 22 buses; 22 × R1 850 = R40 700', '1 248 + 36 = 1 284; 21 × 60 = 1 260, so 24 mense het nog een bus nodig: 22 busse; 22 × R1 850 = R40 700'], undefined, ['40 700'])
  ],
  wb: [
    ['A school orders 1 500 bread rolls. They come in packs of 48.', '\'n Skool bestel 1 500 broodrolletjies. Dit kom in pakke van 48.', [['How many packs must the school buy?', 'Hoeveel pakke moet die skool koop?', 2, '32', '31 × 48 = 1 488; 12 rolls are still needed', '31 × 48 = 1 488; 12 rolletjies is nog nodig'], ['How many extra rolls are there?', 'Hoeveel ekstra rolletjies is daar?', 2, '36', '32 × 48 = 1 536; 1 536 − 1 500 = 36']]],
    ['18 families share 27 kg of rice equally. How much does each family get?', '18 gesinne verdeel 27 kg rys gelykop. Hoeveel kry elke gesin?', [['', '', 2, '1 1/2 kg', '27 ÷ 18 = 1 remainder 9; 9/18 = 1/2', '27 ÷ 18 = 1 res 9; 9/18 = 1/2']]],
    ['Write your own story for 2 000 ÷ 150 in which the remainder is the answer. Then solve it.', 'Skryf jou eie storie vir 2 000 ÷ 150 waarin die res die antwoord is. Los dit dan op.', [['', '', 4, '50', '13 × 150 = 1 950; 2 000 − 1 950 = 50. The story must ask what is left over.', '13 × 150 = 1 950; 2 000 − 1 950 = 50. Die storie moet vra wat oorbly.']]]
  ]
}));

writeChapter(11, { en: 'Long Division', af: 'Langdeling' }, T, process.argv[2]);
