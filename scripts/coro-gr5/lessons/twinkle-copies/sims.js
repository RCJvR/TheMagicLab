const { S, W, stage, trial, prog, fig } = CK;
const PICS = [CK.strip(['rabbit', 'carrot', 'rock', 'carrot', 'X'], T.trA), CK.strip(['rabbit', '', 'carrot', 'rock', 'carrot', '', 'rock', 'X'], T.trB)];
const fly = (...c) => stage({ back: 'night', sprites: [['t', 'butterfly', W('Twinkle', 'Vonkel'), 0, 0, 70, [[S.flag, ...c]]]] }), flower = (...c) => stage({ back: 'veld', sprites: [['f', 'daisy', W('Flower', 'Blom'), -185, -30, 50, [[S.flag, ...c]]]] });
const any = S.to('random'), spell = S.rep(5, any, S.stamp), T1 = ['mo_to', 'co_repeat', 'pe_stamp'], stamps = r => trial(r.project, { secs: 20 }).log.filter(x => x.k === 'stamp'), spread = l => new Set(l.map(s => s.x + ',' + s.y)).size;
const wiped = r => { const l = trial(r.project, { secs: 20 }).log.filter(x => /^(stamp|clear)$/.test(x.k)).map(x => x.k); return l[0] === 'clear' && l.lastIndexOf('clear') === 0; };
const begin = [S.clear, S.size(50), S.fxclear, S.go(-185, -30)], row = S.rep(6, S.stamp, S.dx(70)), grow = S.rep(6, S.stamp, S.dx(70), S.dsize(10), S.fx('colour', 25)), T2 = ['pe_stamp', 'co_repeat', 'mo_dx', 'lo_dsize', 'lo_fx'];
const even = l => l.length === 6 && l.slice(1).every((s, i) => s.x - l[i].x === l[1].x - l[0].x && s.x - l[i].x > 15), bigger = l => l.slice(1).every((s, i) => s.z > l[i].z), hues = r => trial(r.project, { secs: 20 }).log.filter(x => x.k === 'fx' && x.n === 'colour').length;
fig({ bug: () => prog([S.flag, any, S.rep(5, S.stamp)]), grow: () => prog([S.flag, ...begin, grow]) });
CK.labs('b1', T.m1, [
  { start: fly(any, S.rep(5, S.stamp)), tools: T1, check: r => r.ended && stamps(r).length === 5 && spread(stamps(r)) === 5, hint: r => spread(stamps(r)) < stamps(r).length ? 0 : 1, sol: [[S.flag, spell]] },
  { start: fly(spell), tools: [...T1, 'pe_clear'], check: r => r.ended && stamps(r).length === 5 && spread(stamps(r)) === 5 && wiped(r), hint: r => !r.uses('pe_clear') ? 0 : 1, sol: [[S.flag, S.clear, spell]] }
]);
CK.labs('b2', T.m2, [
  { start: flower(...begin), tools: T2.slice(0, 3), check: r => r.ended && even(stamps(r)), hint: r => stamps(r).length !== 6 ? 0 : 1, sol: [[S.flag, ...begin, row]] },
  { start: flower(...begin, row), tools: T2, check: r => r.ended && even(stamps(r)) && bigger(stamps(r)) && hues(r) >= 5, hint: r => !bigger(stamps(r)) ? 0 : hues(r) < 5 ? 1 : 2, sol: [[S.flag, ...begin, grow]] }
]);
CK.quiz('b3', T.o3, T, PICS);
