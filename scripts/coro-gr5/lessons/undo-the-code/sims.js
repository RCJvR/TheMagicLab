const { S, W, board, trial, shown, prog, fig } = CK;
const plain = W('MOON', 'MAAN'), key = W('PNOP', 'BNOB'), show = W('LION', 'LEEU');
const bd = (...code) => board({ matrix: true, code }), on = (b, t) => [S.btn(b), S.str(t)], A = on('A', key), press = (r, b) => shown(trial(r.project, { secs: 12, events: [[.5, 'button', b]] })).join('|').toUpperCase(), TT = ['bd_button', 'bd_str', 'bd_icon'], any = r => r.log.some(x => x.k === 'button');
fig({ spy: () => CK.cipherPic({ mode: 'spy', show }), code: () => prog(A, [S.btn('B'), S.str('…')]) });
CK.labs('b3', T.m3, [
  { start: bd(A), tools: TT, buttons: ['B'], check: r => any(r) && press(r, 'A') === key && press(r, 'B') === plain, hint: r => !press(r, 'B') ? 0 : 1, sol: [A, on('B', plain)] },
  { start: bd(A, on('B', plain)), tools: TT, buttons: ['AB'], check: r => any(r) && press(r, 'A') === key && press(r, 'AB') === plain && press(r, 'B') === 'NO', hint: r => press(r, 'AB') !== plain ? 0 : 1, sol: [A, on('AB', plain), [S.btn('B'), S.icon('no')]] }
]);
CK.quiz('b1', T.o1, T);
CK.cipher('b2', {mode: 'spy', show: W('LION', 'LEEU'), rounds: [[W('BIRD', 'VOEL'), 'enc'], [W('FLOOD', 'STORM'), 'dec'], [W('SCHOOL', 'SKOOL'), 'enc'], [W('MAGIC', 'TOWER'), 'dec']]}, T);
