const { S, W, board, trial, shown, prog, fig } = CK;
const bd = (...code) => board({ matrix: true, code }), on = (b, ...c) => [S.btn(b), ...c], A = on('A', S.icon('heart')), B = on('B', S.icon('happy')), AB = on('AB', S.str('Hi')), TEE = '11111 00100 00100 00100 00100'.replace(/ /g, '');
const press = (r, b) => shown(trial(r.project, { secs: 6, events: [[.5, 'button', b]] })).join(), ok = (r, b, x) => press(r, b).trim().toLowerCase() === x.toLowerCase(), last = r => shown(trial(r.project, { secs: 15 }));
const beat = S.rep(5, S.icon('heart'), S.icon('small')), hats = (r, b) => r.project.sprites[0].code.blocks.blocks.some(q => q.type === 'bd_button' && q.fields.BTN === b);
fig({ three: () => prog(A, B, AB), tee: () => `<div style="display:flex;gap:16px;flex-wrap:wrap;justify-content:center;align-items:center">${CK.leds(TEE, 150, W('The letter T on the screen of 5 by 5 lights', 'Die letter T op die skerm van 5 by 5 liggies'))}${CK.leds('heart', 150, W('A big heart', '’n Groot hart'))}${CK.leds('small', 150, W('A small heart', '’n Klein hart'))}</div>` });
CK.labs('b1', T.m1, [
  { start: bd(A), tools: ['bd_button', 'bd_icon'], buttons: ['A', 'B'], check: r => r.log.some(x => x.k === 'button') && ok(r, 'A', 'heart') && ok(r, 'B', 'happy'), hint: r => !hats(r, 'B') ? 0 : !ok(r, 'B', 'happy') ? 1 : 2, sol: [A, B] },
  { start: bd(A, B), tools: ['bd_button', 'bd_icon', 'bd_str'], buttons: ['AB'], check: r => r.log.some(x => x.k === 'button' && x.v === 'AB') && ok(r, 'A', 'heart') && ok(r, 'B', 'happy') && ok(r, 'AB', 'hi'), hint: r => !hats(r, 'AB') ? 0 : 1, sol: [A, B, AB] }
]);
CK.labs('b2', T.m2, [
  { start: bd([S.on, S.leds('0'.repeat(25))]), tools: ['bd_leds', 'bd_icon'], check: r => r.ended && last(r).pop() === TEE, hint: r => !(last(r).pop() || '').startsWith('11111') ? 0 : 1, sol: [[S.on, S.leds(TEE)]] },
  { start: bd([S.on, S.icon('heart')]), tools: ['bd_icon', 'co_repeat', 'co_wait'], check: r => r.ended && last(r).join() === Array(5).fill('heart,small').join(), hint: r => !last(r).includes('small') ? 0 : 1, sol: [[S.on, beat]] }
]);
CK.quiz('b3', T.o3, T);
