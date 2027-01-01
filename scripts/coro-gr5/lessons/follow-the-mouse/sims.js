const { S, W, stage, trial, prog, fig } = CK;
const bug = (...c) => stage({ back: 'white', sprites: [['b', 'dung-beetle', W('Beetle', 'Kewer'), -120, 0, 60, [[S.flag, ...c]], { rot: 'all' }]] });
const face = S.face('mouse'), run = S.fe(face, S.mv(4)), T1 = ['mo_face', 'mo_move', 'co_forever'], P = [...T1, 'pe_clear', 'pe_down', 'pe_up', 'pe_col', 'pe_size'];
const at = (r, each) => trial(r.project, { secs: 9, events: [[0, 'mouse', 150, 110], [4, 'mouse', -150, -90]], each }).vm.trail, near = (t, x, y) => t.some(q => Math.hypot(q[1] - x, q[2] - y) < 16);
const chase = r => { const t = at(r), i = t.findIndex(q => Math.hypot(q[1] - 150, q[2] - 110) < 16); return i > 0 && near(t.slice(i), -150, -90); };
const ink = r => trial(r.project, { secs: 4, events: [[0, 'mouse', 150, 110]] }).vm.ink.filter(x => x.k === 'line').length, clean = r => r.project.sprites[0].code.blocks.blocks.some(b => JSON.stringify(b.next || {}).includes('pe_clear')) && trial(r.project, { secs: 2 }).log.some(x => x.k === 'clear');
/* presses the mouse between second 1 and 2 only */
const press = r => { const seen = { up: 0, on: 0 }; trial(r.project, { secs: 3, events: [[0, 'mouse', 200, 120], [2, 'mouse', -200, -120]], each: v => { const n = v.inks; v.mouse.down = v.t > 1 && v.t < 2; if (v.old != null && n > v.old) seen[v.t > 1.05 && v.t < 2.05 ? 'on' : v.t < .95 || v.t > 2.1 ? 'up' : 'on']++; v.old = n; } }); return seen; };
const button = S.fe(S.ie(S.down2, [S.down], [S.up]), face, S.mv(4));
fig({ follow: () => prog([S.flag, run]), pen: () => prog([S.flag, S.clear, S.down, run]) });
CK.labs('b1', T.m1, [{ start: bug(face, S.mv(40)), tools: T1, check: r => r.vm.t > 3 && chase(r), hint: r => !r.uses('co_forever') ? 0 : !r.uses('mo_face') ? 1 : !r.uses('mo_move') ? 2 : 1, sol: [[S.flag, run]] }]);
CK.labs('b2', T.m2, [
  { start: bug(run), tools: P, check: r => r.vm.t > 3 && ink(r) > 20 && clean(r) && chase(r), hint: r => !r.uses('pe_down') ? 0 : !r.uses('pe_clear') ? 1 : 2, sol: [[S.flag, S.clear, S.down, run]] },
  { start: bug(S.clear, S.down, run), tools: [...P, 'co_ifelse', 'se_down'], check: r => { if (r.vm.t < 3) return false; const s = press(r); return s.on > 10 && s.up === 0 && clean(r); }, hint: r => !r.uses('co_ifelse') || !r.uses('se_down') ? 0 : 1, sol: [[S.flag, S.clear, button]] }
]);
CK.quiz('b3', T.o3, T);
