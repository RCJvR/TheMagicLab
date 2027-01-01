const { S, W, stage, trial, prog, fig, word } = CK;
const cap = W('capital letter', 'hoofletter'), low = W('small letter', 'klein letter'), q1 = W('Type an ASCII number from 65 to 122.', 'Tik ’n ASCII-getal van 65 tot 122.'), q2 = W('Which number has your capital letter?', 'Watter getal het jou hoofletter?');
const owl = (...c) => stage({ back: 'class', sprites: [['o', 'owl', W('Owl', 'Uil'), -60, -40, 150, [[S.flag, ...c]]]] }), says = (r, a) => trial(r.project, { secs: 15, type: [String(a)] }).said.join().trim(), pick = S.ie(S.lt(S.ans, '97'), [S.say(cap)], [S.say(low)]), TT = ['co_ifelse', 'op_lt', 'op_gt', 'op_add', 'se_answer', 'lo_sayfor'];
const cells = (a, n) => { const k = 13; return Array.from({ length: n }, (_, i) => { const x = 6 + (i % k) * 44, y = 6 + (i / k | 0) * 66; return `<rect x="${x}" y="${y}" width="42" height="58" rx="6" fill="#fff" stroke="#9fb4c9"/>` + word(x + 21, y + 25, String.fromCharCode(a + i), 22, '#1d4ed8') + word(x + 21, y + 49, a + i, 17); }).join(''); };
const table = (a, aria) => `<svg data-wide viewBox="0 0 582 140" role="img" aria-label="${aria}" style="display:block;width:100%;max-width:700px;margin:0 auto 10px"><rect width="582" height="140" rx="12" fill="#e8f1f8"/>${cells(a, 26)}</svg>`;
fig({ table: () => table(65, W('The capital letters A to Z with their numbers 65 to 90', 'Die hoofletters A tot Z met hul getalle 65 tot 90')) + table(97, W('The small letters a to z with their numbers 97 to 122', 'Die klein letters a tot z met hul getalle 97 tot 122')), pick: () => prog([S.flag, S.ask(q1), pick]) });
CK.labs('b3', T.m3, [
  { start: owl(S.ask(q1)), tools: TT, check: r => r.ended && [[65, cap], [90, cap], [97, low], [122, low]].every(([a, b]) => says(r, a) === b), hint: r => !r.uses('co_ifelse') ? 0 : 1, sol: [[S.flag, S.ask(q1), pick]] },
  { start: owl(S.ask(q2), S.say(W('small letter', 'klein letter'))), tools: TT, check: r => r.ended && [65, 72, 90].every(n => says(r, n) === String(n + 32)), hint: r => !r.uses('op_add') ? 0 : 1, sol: [[S.flag, S.ask(q2), S.say(S.add(S.ans, '32'))]] }
]);
CK.quiz('b1', T.o1, T);
CK.steps('b2', T.o2, T);
