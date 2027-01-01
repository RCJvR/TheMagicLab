const { S, board, trial, prog, fig } = CK;
const N = (...l) => l.map(x => Array.isArray(x) ? S.note(...x) : S.note(x)), L1 = N('C', 'C', 'C', 'D', ['E', 2], 'C'), L2 = N('G', 'A', 'G', 'F', ['E', 2], 'C'), rest = S.wait(.5), one = [S.btn('A'), S.rep(2, ...L1, rest)], two = [S.btn('B'), S.rep(2, ...L2, rest)];
const bd = (...code) => board({ matrix: true, code }), K1 = 'C1 C1 C1 D1 E2 C1', K2 = 'G1 A1 G1 F1 E2 C1', TT = ['bd_button', 'bd_note', 'co_repeat', 'co_wait', 'bd_icon'];
const play = (r, b) => trial(r.project, { secs: 14, events: [[.5, 'button', b]] }).log.filter(x => x.k === 'tone'), tune = (r, b) => play(r, b).map(x => x.v + x.b).join(' ');
const gap = (r, b) => { const l = play(r, b); return l.length === 12 && Math.abs(l[6].t - l[5].t - 1) < .2; };
fig({ line: () => prog(one) });
CK.labs('b1', T.m1, [
  { start: bd([S.btn('A'), ...N('C', 'C', 'C', 'F', 'E', 'C')]), tools: TT, buttons: ['A'], check: r => r.ended && r.log.some(x => x.k === 'tone') && tune(r, 'A') === K1, hint: r => { const t = tune(r, 'A').split(' '); return !/^D/.test(t[3] || '') ? 0 : t[4] !== 'E2' ? 1 : 2; }, sol: [[S.btn('A'), ...L1]] },
  { start: bd([S.btn('A'), ...L1]), tools: TT, buttons: ['A'], check: r => r.ended && r.log.some(x => x.k === 'tone') && r.uses('bd_note') === 6 && tune(r, 'A') === K1 + ' ' + K1 && gap(r, 'A'), hint: r => !r.uses('co_repeat') ? 0 : 1, sol: [one] }
]);
CK.labs('b2', T.m2, [{ start: bd(one), tools: TT, buttons: ['B'], check: r => r.ended && r.log.some(x => x.k === 'tone') && tune(r, 'B') === K2 + ' ' + K2 && gap(r, 'B') && tune(r, 'A') === K1 + ' ' + K1, hint: r => !tune(r, 'B') ? 0 : !/^G1 A1 G1 F1 E\S C/.test(tune(r, 'B')) ? 1 : 2, sol: [one, two] }]);
CK.quiz('b3', T.o3, T);
