const { S, W, stage, trial, prog, fig } = CK;
const A = W('Hello, Cow!', 'Hallo, Koei!'), B = W('Moo! Hello, Dog!', 'Moe! Hallo, Hond!'), C = W('Shall we go for a walk?', 'Kom ons gaan stap!'), hi = W('Hello!', 'Hallo!'), bye = W('Bye!', 'Totsiens!'), dog = W('Dog', 'Hond'), cow = W('Cow', 'Koei');
const farm = (d, k) => stage({ back: 'veld', sprites: [['d', 'dog', dog, -120, -50, 120, [[S.flag, ...d]]], ['k', 'cow', cow, 110, -40, 140, [[S.flag, ...k]], { dir: -90 }]] });
const talk = r => trial(r.project, { secs: 20 }).log.filter(x => x.k === 'say'), TT = ['co_wait', 'lo_sayfor'];
const horse = (...c) => stage({ back: 'veld', sprites: [['h', 'horse', W('Horse', 'Perd'), 0, -60, 120, [[S.flag, ...c]], { rot: 'all' }]] }), trot = S.fe(S.mv(8), S.bounce);
const mk = (...c) => stage({ back: 'veld', sprites: [['m', 'meerkat', 'Meerkat', 0, -30, 150, [[S.key('any'), ...c]]]] }), pick = S.ie(S.touch('mouse'), [S.say(hi)], [S.say(bye)]);
const greet = (r, x, y) => trial(r.project, { secs: 4, events: [[0, 'mouse', x, y], [.5, 'key', 'space']] }).said.join();
fig({ talk: () => `<div class="ck-two">${prog([S.flag, S.say(A), S.wait(2), S.say(C)])}${prog([S.flag, S.wait(2), S.say(B)])}</div>`, pick: () => prog([S.key('any'), pick]), rot: () => prog([S.flag, S.rot('lr'), trot]) });
CK.labs('b1', T.m1, [
  { start: farm([S.say(A)], [S.say(B)]), tools: TT, check: r => { const l = talk(r); return r.ended && l.length === 2 && l[0].s === dog && l[1].s === cow && l[1].t - l[0].t > 1.9; }, hint: r => !r.uses('co_wait') ? 0 : 1, sol: { d: [[S.flag, S.say(A)]], k: [[S.flag, S.wait(2), S.say(B)]] } },
  { start: farm([S.say(A)], [S.wait(2), S.say(B)]), tools: TT, check: r => { const l = talk(r); return r.ended && l.length === 3 && l.map(x => x.s).join() === [dog, cow, dog].join() && l[1].t - l[0].t > 1.9 && l[2].t - l[1].t > 1.9 && l[2].v !== l[0].v; }, hint: r => r.uses('lo_sayfor') < 3 ? 0 : 1, sol: { d: [[S.flag, S.say(A), S.wait(2), S.say(C)]], k: [[S.flag, S.wait(2), S.say(B)]] } }
]);
CK.labs('b2', T.m2, [{ start: horse(trot), tools: ['mo_rot', 'mo_move', 'mo_bounce', 'co_forever'], check: r => { const a = trial(r.project, { secs: 12 }); return r.vm.t > 5 && a.vm.sprites[0].rot === 'lr' && a.vm.trail.some(q => q[1] > 120) && a.vm.trail.some(q => q[1] < -120); }, hint: r => !r.uses('mo_rot') ? 0 : trial(r.project, { secs: 12 }).vm.sprites[0].rot !== 'lr' ? 1 : 2, sol: [[S.flag, S.rot('lr'), trot]] }]);
CK.labs('b3', T.m3, [{ start: mk(S.say(hi)), tools: ['co_ifelse', 'co_if', 'se_touch', 'lo_sayfor'], keys: ['space'], check: r => r.log.some(x => x.k === 'say') && greet(r, 0, -30) === hi && greet(r, 200, 150) === bye, hint: r => !r.uses('co_ifelse') ? 0 : !r.uses('se_touch') ? 1 : 2, sol: [[S.key('any'), pick]] }]);
