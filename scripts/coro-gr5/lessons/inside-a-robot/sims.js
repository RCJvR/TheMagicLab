const { S, W, stage, trial, prog, fig } = CK;
const bot = (...c) => stage({ back: 'squares', sprites: [['r', 'top-robot', 'Robot', -180, 30, 54, [[S.flag, ...c]], { rot: 'all' }], ['k', 'rock', W('Rock', 'Klip'), 90, 30, 74], ['h', 'house', W('Home', 'Huis'), 0, -130, 84]] });
const way = S.until(S.touch('k'), S.mv(5)), home = S.until(S.touch('h'), S.mv(5)), me = v => v.sprites[0], T1 = ['co_until', 'co_repeat', 'mo_move', 'se_touch'];
const far = (a, id) => { const k = a.vm.find(id), m = me(a.vm); return Math.hypot(k.x - m.x, k.y - m.y); };
fig({ stop: () => prog([S.flag, way, S.say(W('Stop! I feel something.', 'Stop! Ek voel iets.'))]) });
CK.labs('b2', T.m2, [
  { start: bot(S.rep(60, S.mv(5))), tools: T1, check: r => { const a = trial(r.project, { secs: 20 }); return r.ended && a.ended && Math.abs(me(a.vm).y - 30) < 2 && me(a.vm).x < 80 && far(a, 'k') < 75; }, hint: r => !r.uses('co_until') ? 0 : !r.uses('se_touch') ? 1 : 2, sol: [[S.flag, way]] },
  { start: bot(way), tools: [...T1, 'mo_right', 'mo_left'], check: r => { const a = trial(r.project, { secs: 30 }); return r.ended && a.ended && a.vm.touching(me(a.vm), 'h') && r.uses('co_until') > 1 && a.vm.trail.every(t => t[0] !== 'r' || t[1] < 80); }, hint: r => !/"NUM":"?-/.test(JSON.stringify(r.project)) ? 0 : !r.uses('mo_right') ? 1 : 2, sol: [[S.flag, way, S.mv(-40), S.rt(90), home]] }
]);
CK.sorter('b1', T.o1, T);
CK.quiz('b3', T.o3, T);
CK.fig({ f1: () => CK.flow(T.f1.list, T.f1.aria) });
