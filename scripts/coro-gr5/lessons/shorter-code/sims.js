const { S, W, stage, trial, prog, fig } = CK;
const h = W('Head, shoulders,', 'Kop en skouers,'), k = W('knees and toes,', 'knieë en tone,'), e = W('Eyes and ears', 'Oë en ore'), m = W('and mouth and nose.', 'en mond en neus.'), one = x => S.say(x, 1), chorus = n => [one(h), S.rep(n, one(k))], SONG = [h, k, k, h, k, k, e, m, h, k, k];
const fat = (...c) => stage({ back: 'class', sprites: [['f', 'whispering-child', 'Fatima', -20, -40, 170, [[S.flag, ...c]]]] }), song = (n, a, b) => [S.rep(2, ...chorus(n)), one(a), one(b), ...chorus(2)];
const begin = (x, y) => [S.clear, S.go(x, y), S.dir(90), S.down], eli = (x, y, ...c) => stage({ back: 'white', sprites: [['e', 'elephant', W('Elephant', 'Olifant'), x, y, 56, [[S.flag, ...begin(x, y), ...c]], { rot: 'lr' }]] }), step = [S.mv(40), S.wait(.2)];
const end = r => trial(r.project, { secs: 30 }).vm, TT = ['mo_move', 'mo_right', 'co_wait', 'co_repeat'], rect = S.rep(2, S.mv(200), S.rt(90), S.wait(.2), S.mv(100), S.rt(90), S.wait(.2));
const box = v => { const l = v.ink.filter(i => i.k === 'line'), x = l.flatMap(i => [i.x, i.X]), y = l.flatMap(i => [i.y, i.Y]); return l.length < 4 ? '' : [Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)].map(Math.round).sort((a, b) => b - a).join(); }, home = v => Math.hypot(v.sprites[0].x + 100, v.sprites[0].y - 50) < 3;
fig({ long: () => `<div class="ck-two">${prog([S.flag, ...[1, 2, 3, 4].flatMap(() => step)])}${prog([S.flag, S.rep(4, ...step)])}</div>`, rect: () => prog([S.flag, S.rep(2, S.mv(200), S.rt(90), S.mv(100), S.rt(90))]) });
CK.labs('b1', T.m1, [{ start: fat(...song(3, m, e)), tools: ['lo_sayfor', 'co_repeat'], check: r => r.ended && r.said.join() === SONG.join(), hint: r => r.said.join().includes([k, k, k].join()) ? 0 : r.said.indexOf(m) < r.said.indexOf(e) ? 1 : 2, sol: [[S.flag, ...song(2, e, m)]] }]);
CK.labs('b2', T.m2, [
  { start: eli(-180, 0, ...Array(8).fill(step).flat()), tools: TT, check: r => r.ended && r.uses('mo_move') === 1 && Math.abs(end(r).sprites[0].x - 140) < 2 && Math.abs(end(r).sprites[0].y) < 2, hint: r => r.uses('mo_move') !== 1 ? 0 : 1, sol: [[S.flag, ...begin(-180, 0), S.rep(8, ...step)]] },
  { start: eli(-100, 50, S.mv(200), S.rt(90)), tools: TT, check: r => r.ended && r.uses('mo_move') <= 2 && box(end(r)) === '200,100' && home(end(r)), hint: r => !r.uses('co_repeat') ? 0 : r.uses('mo_right') < 2 ? 1 : 2, sol: [[S.flag, ...begin(-100, 50), rect]] }
]);
CK.quiz('b3', T.o3, T);
