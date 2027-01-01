const { S, W, stage, trial, prog, fig } = CK;
const ask = S.ask(W('What’s your name?', 'Wat is jou naam?')), word = S.ask(W('Type a word.', 'Tik ’n woord.')), hi = W('Hello ', 'Hallo '), how = W(', how are you?', ', hoe gaan dit?'), lg = W('Long!', 'Lank!'), sh = W('Short!', 'Kort!');
const owl = (...c) => stage({ back: 'night', sprites: [['o', 'owl', W('Owl', 'Uil'), -60, -40, 150, [[S.flag, ...c]]]] });
const says = (r, t) => trial(r.project, { type: [t] }).said.map(s => s.trim()), last = (r, t) => says(r, t).pop() || '', ans = S.ans;
const SAY = ['se_ask', 'lo_sayfor', 'se_answer', 'op_join'], one = [ask, S.say(S.join(hi, ans))], three = [ask, S.say(S.join(hi, S.join(ans, how)))], len = [word, S.say(S.len(ans))];
fig({ joins: () => prog([S.flag, ...three]), choose: () => prog([S.flag, word, S.ie(S.gt(S.len(ans), 6), [S.say(lg)], [S.say(sh)])]) });
CK.labs('b1', T.m1, [
  { start: owl(ask, S.say(hi)), tools: SAY, check: r => r.ended && ['Zola', 'Pieter'].every(n => last(r, n) === hi + n), hint: r => !r.uses('op_join') ? 0 : !last(r, 'Zola').includes('Zola') ? 1 : 2, sol: [[S.flag, ...one]] },
  { start: owl(...one), tools: SAY, check: r => r.ended && ['Zola', 'Pieter'].every(n => last(r, n) === hi + n + how), hint: r => r.uses('op_join') < 2 ? 0 : !last(r, 'Zola').endsWith(how.slice(2)) ? 1 : 2, sol: [[S.flag, ...three]] }
]);
CK.labs('b3', T.m3, [
  { start: owl(word, S.say(ans)), tools: [...SAY, 'op_len'], replies: ['elephant'], check: r => r.ended && ['cat', 'elephant'].every(n => last(r, n) === String(n.length)), hint: r => !r.uses('op_len') ? 0 : 1, sol: [[S.flag, ...len]] },
  { start: owl(...len), tools: [...SAY, 'op_len', 'op_gt', 'op_lt', 'co_if', 'co_ifelse'], replies: ['elephant'], check: r => r.ended && [['cat', sh], ['elephant', lg], ['spider', sh], ['giraffe', lg]].every(([n, a]) => last(r, n) === a && !says(r, n).includes(a === lg ? sh : lg)), hint: r => !r.uses('co_ifelse') ? 0 : last(r, 'cat') !== sh || last(r, 'elephant') !== lg ? 1 : 2, sol: [[S.flag, word, S.ie(S.gt(S.len(ans), 6), [S.say(lg)], [S.say(sh)])]] }
]);
CK.quiz('b2', T.o2, T);
