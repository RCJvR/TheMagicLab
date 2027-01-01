const { S, W, board, trial, shown, prog, fig } = CK;
const bd = (...code) => board({ matrix: true, code }), coin = S.ie(S.eq(S.rnd('0', '1'), '0'), [S.icon('happy')], [S.icon('house')]);
/* The pet in column o (0 to 4): a body of three lights and a head of one */
const pet = o => { const g = Array(25).fill(0), on = (r, c) => { if (c >= 0 && c < 5) g[r * 5 + c] = 1; }; on(1, o); on(2, o); on(3, o); on(2, o + 1); return g.join(''); }, F = [0, 1, 2, 3, 4].map(pet), fr = o => S.leds(F[o]);
const flips = r => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(seed => shown(trial(r.project, { secs: 4, seed, events: [[.5, 'button', 'shake']] }))), press = (r, b) => shown(trial(r.project, { secs: 12, events: [[.5, 'button', b]] })).join('|'), right = F.join('|') + '|', left = F.slice().reverse().join('|') + '|';
const film = list => `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${list.map((o, i) => `<div style="text-align:center">${CK.leds(F[o], 104, W('Picture ', 'Prent ') + (i + 1))}<b>${i + 1}</b></div>`).join('')}</div>`, A = [S.btn('A'), ...F.map((_, i) => fr(i)), S.cls];
fig({ coin: () => prog([S.shake, coin]), film: () => film([0, 1, 2, 3, 4]) });
CK.labs('b1', T.m1, [{ start: bd([S.shake, S.icon('happy')]), tools: ['bd_shake', 'bd_icon', 'co_ifelse', 'op_eq', 'op_rnd'], buttons: ['shake'], check: r => { const l = flips(r); return r.log.some(x => x.k === 'button') && l.every(x => x.length === 1 && /^(happy|house)$/.test(x[0])) && new Set(l.map(String)).size === 2; }, hint: r => !r.uses('op_rnd') || !r.uses('co_ifelse') ? 0 : !flips(r).some(x => x.includes('house')) ? 1 : 2, sol: [[S.shake, coin]] }]);
CK.labs('b2', T.m2, [
  { start: bd([S.btn('A'), fr(0), fr(1), fr(2)]), tools: ['bd_leds', 'bd_clear', 'bd_button'], buttons: ['A'], check: r => r.log.some(x => x.k === 'button') && press(r, 'A') === right, hint: r => { const l = press(r, 'A').split('|'); return l[3] !== F[3] ? 0 : l[4] !== F[4] ? 1 : 2; }, sol: [A] },
  { start: bd(A, [S.btn('B')], [fr(1)], [fr(4)], [fr(2)], [S.cls], [fr(0)], [fr(3)]), tools: ['bd_leds', 'bd_clear', 'bd_button'], buttons: ['B'], check: r => r.log.some(x => x.k === 'button' && x.v === 'B') && press(r, 'B') === left && press(r, 'A') === right, hint: r => press(r, 'B').split('|').length < 6 ? 0 : 1, sol: [A, [S.btn('B'), ...F.map((_, i) => fr(4 - i)), S.cls]] }
]);
CK.quiz('b3', T.o3, T);
