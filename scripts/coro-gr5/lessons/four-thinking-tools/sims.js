const { S, W, stage, trial, prog, fig } = CK;
const yum = W('Yum!', 'Njam!'), more = W('More?', 'Nog?'), yes = W('yes', 'ja'), no = W('no', 'nee'), thx = W('Thank you!', 'Dankie!'), bye = W('Goodbye!', 'Totsiens!'), eat = S.rep(3, S.say(yum, 1)), pick = S.ie(S.eq(S.ans, yes), [S.say(thx)], [S.say(bye)]);
const goat = (...c) => stage({ back: 'veld', sprites: [['g', 'rabbit', W('Rabbit', 'Haas'), -60, -40, 130, [[S.flag, ...c]]], ['c', 'carrot', W('Carrot', 'Wortel'), 70, -60, 70, []]] }), says = (r, a) => trial(r.project, { secs: 20, type: [a] }).said.join();
fig({ three: () => prog([S.flag, eat, S.ask(more), pick]) });
CK.labs('b3', T.m3, [
  { start: goat(S.say(yum, 1)), tools: ['co_repeat', 'lo_sayfor'], check: r => r.ended && r.uses('lo_sayfor') === 1 && r.said.join() === [yum, yum, yum].join(), hint: r => r.said.length !== 3 ? 0 : 1, sol: [[S.flag, eat]] },
  { start: goat(eat, S.ask(more)), tools: ['co_ifelse', 'co_if', 'op_eq', 'se_answer', 'se_ask', 'lo_sayfor'], check: r => r.ended && says(r, yes) === [yum, yum, yum, thx].join() && says(r, no) === [yum, yum, yum, bye].join(), hint: r => !r.uses('co_ifelse') ? 0 : !r.uses('op_eq') || !r.uses('se_answer') ? 1 : 2, sol: [[S.flag, eat, S.ask(more), pick]] }
]);
CK.sorter('b1', T.o1, T);
CK.quiz('b2', T.o2, T);
