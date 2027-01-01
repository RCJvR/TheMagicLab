const { S, W, stage, trial, prog, fig } = CK;
const BF = W('Butterfly', 'Skoenlapper'), M = S.touch('mouse'), veld = (...c) => stage({ back: 'veld', sprites: [['b', 'butterfly', BF, -100, 0, 80, [[S.flag, ...c]]]] }), hop = [S.mv(30), S.bounce], wu = S.waitu(M), fly = [S.glto('.5', 'random'), S.dpen(10)], draw = c => [S.clear, S.down, S.fe(S.iff(c, ...fly))];
/* far: the mouse stays away. near: the mouse follows the butterfly */
const far = (r, secs = 3) => trial(r.project, { secs, events: [[0, 'mouse', 230, 170]], each: v => { v.mouse.x = v.sprites[0].x > 0 ? -230 : 230; v.mouse.y = v.sprites[0].y > 0 ? -170 : 170; } }).vm, near = (r, secs = 3) => trial(r.project, { secs, events: [[0, 'mouse', -100, 0]], each: v => { v.mouse.x = v.sprites[0].x; v.mouse.y = v.sprites[0].y; } }).vm, places = v => new Set(v.trail.map(q => Math.round(q[1]) + ',' + Math.round(q[2]))).size, lines = v => v.ink.filter(x => x.k === 'line').length;
const count = k => [S.flag, S.set('n', String(k)), S.rep(String(k), S.wait(1), S.ch('n', '-1'))], go = w => [S.flag, S.go(0, -110), w, S.gl(2, 0, 200)], space = (k, w) => stage({ back: 'space', vars: ['n'], sprites: [['t', 'stopwatch', W('Counter', 'Teller'), -160, 90, 80, [count(k)]], ['r', 'rocket', W('Rocket', 'Vuurpyl'), 0, -110, 110, [go(w)], { dir: 90 }]] }), zero = S.waitu(S.eq(S.v('n'), '0'));
/* When does the rocket leave? */
const lift = (p, k) => trial(p, { secs: k + 4, each: v => { const q = v.sprites.find(s => s.id === 'r'); if (!v.up && v.t > .2 && q.y > -109) v.up = v.t; } }).vm.up || 0;
const from7 = p => { const q = JSON.parse(JSON.stringify(p)); q.sprites[0] = JSON.parse(JSON.stringify(q.sprites[0]).replace(/"(NUM|TEXT)":"?5"?(?=[,}])/g, '"$1":"7"')); return q; };
fig({ hop: () => prog([S.flag, S.fe(...hop, wu)]), not: () => prog([S.flag, ...draw(S.not(M))]), two: () => `<div class="ck-two">${prog(count(5))}${prog(go(zero))}</div>` });
CK.labs('b1', T.m1, [
  { start: veld(S.fe(...hop)), tools: ['co_waituntil', 'se_touch', 'co_wait'], check: r => r.vm.t > .5 && !r.ended && places(far(r)) === 2 && places(near(r)) > 5, hint: r => places(far(r)) !== 2 ? 0 : 1, sol: [[S.flag, S.fe(...hop, wu)]] },
  { start: veld(...draw(S.not(M))), tools: ['se_touch', 'co_if', 'op_not'], check: r => r.vm.t > .5 && !r.ended && lines(far(r)) === 0 && lines(near(r)) > 5, hint: r => lines(far(r)) ? 0 : 1, sol: [[S.flag, ...draw(M)]] }
]);
CK.labs('b2', T.m2, [{ start: space(5, S.wait(3)), vars: ['n'], tools: ['co_waituntil', 'op_eq', 'va_get'], check: r => { const a = lift(r.project, 5), q = lift(from7(r.project), 7); return r.ended && Math.abs(a - 5) < .3 && (Math.abs(q - 7) < .3); }, hint: r => { const a = lift(r.project, 5); return a && a < 4.7 ? 0 : !a || a > 5.3 ? 1 : 2; }, sol: { r: [go(zero)] } }]);
CK.sorter('b3', T.o3, T);
