const flag = ['ev_flag'], key = (k, ...b) => [['ev_key', { KEY: k }], ...b], dx = n => ['mo_dx', { N: n }], dy = n => ['mo_dy', { N: n }], ever = (...b) => ['co_forever', { DO: b }], iff = (c, ...d) => ['co_if', { IF: c, DO: d }], mv = ['mo_move', { N: 3 }], bounce = ['mo_bounce'], sway = ['mo_right', { N: ['op_rnd', { A: -20, B: 20 }] }];
const P = T.p, V = ['va_get', { VAR: P }], zero = ['va_set', { VAR: P, V: 0 }], caught = iff(['se_touch', { TO: 'o' }], ['va_change', { VAR: P, V: 1 }], ['so_play', { SND: 'pop' }], ['mo_to', { TO: 'random' }]), won = iff(['op_gt', { A: V, B: 4 }], ['lo_sayfor', { T: T.won, S: 2 }], ['co_stop', { WHAT: 'all' }]);
const LR = [key('right', dx(10)), key('left', dx(-10))], UD = [key('up', dy(10)), key('down', dy(-10))], fly = [...LR, ...UD];
CK.fig({ keys: () => CK.prog(...[key('right', dx(10)), key('left', dx('−10')), key('up', dy(10)), key('down', dy('−10'))]), mouse: () => CK.prog([flag, ever(mv, bounce, ['mo_right', { N: ['op_rnd', { A: '−20', B: 20 }] }])]), catch: () => CK.prog([caught]) });
const OWL = (code, x = -180, y = 60) => ['o', 'owl', CK.W('Owl', 'Uil'), x, y, 110, code], MOUSE = code => ['m', 'mouse', CK.W('Mouse', 'Muis'), 120, -90, 75, code], both = (code, vars) => CK.stage({ back: 'night', vars, sprites: [MOUSE(code), OWL(fly)] });
/* Always the same “random” numbers, so that a program that is right passes every time. */
const dice = () => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; }, make = p => { const v = new CauldronVM.VM(p, { on() {}, random: dice() }); v.start(); return v; }, tick = (v, n, f) => { for (let i = 0; i < n; i++) { if (f) f(); v.tick(1 / 30); } };
let last = '', memo = null; const once = (p, f) => { const k = JSON.stringify(p) + f; if (k !== last) { last = k; memo = f(p); } return memo; };

/* Explore 1: the keys. Which way does the owl go for each key? */
const ways = p => Object.fromEntries(['right', 'left', 'up', 'down'].map(k => { const v = make(p), s = v.find('o'); tick(v, 3); const x = s.x, y = s.y; v.key(k, true); tick(v, 2); v.key(k, false); tick(v, 6); return [k, [Math.sign(s.x - x), Math.sign(s.y - y)].join()]; }));
const OK = { right: '1,0', left: '-1,0', up: '0,1', down: '0,-1' }, good = (r, ks) => { const w = once(r.project, ways); return ks.every(k => w[k] === OK[k]); }, tried = (r, ks) => ks.every(k => r.log.some(x => x.k === 'key' && x.v === k)), alone = code => CK.stage({ back: 'night', sprites: [OWL(code, 0, 0)] });
const K = { cats: ['ev', 'mo'], only: ['ev_key', 'mo_dx', 'mo_dy'] };
CK.lab('fl-box', { missions: [
  { ...T.m1[0], start: alone([LR[0]]), tools: K, keys: ['right', 'left'], check: r => tried(r, ['right', 'left']) && good(r, ['right', 'left']),
    hint: r => r.uses('ev_key') < 2 ? T.m1[0].h[0] : good(r, ['right', 'left']) ? T.m1[0].h[2] : T.m1[0].h[1], sol: LR },
  { ...T.m1[1], start: alone(LR), tools: K, keys: ['right', 'left', 'up', 'down'], check: r => tried(r, ['up', 'down']) && good(r, ['right', 'left', 'up', 'down']),
    hint: r => r.uses('ev_key') < 4 ? T.m1[1].h[0] : !r.uses('mo_dy') ? T.m1[1].h[1] : good(r, ['right', 'left', 'up', 'down']) ? T.m1[1].h[3] : T.m1[1].h[2], sol: fly }
] });

/* Explore 2: the mouse. Where was it in 12 seconds, and which ways did it look? */
const path = p => { const v = make(p), s = v.find('m'), xs = [], ds = new Set(); tick(v, 360, () => { xs.push(s.x); ds.add(Math.round(s.dir / 5)); }); const end = xs.slice(-60); return { wide: Math.max(...xs) - Math.min(...xs), runs: Math.max(...end) - Math.min(...end) > 15, ways: ds.size }; };
const R = { cats: ['ev', 'mo', 'co', 'op'], only: ['ev_flag', 'mo_move', 'mo_bounce', 'mo_right', 'co_forever', 'op_rnd'] };
CK.lab('ru-box', { missions: [
  { ...T.m2[0], start: both([[flag, mv]]), tools: R, check: r => { const w = once(r.project, path); return r.vm.t > 3 && r.uses('mo_bounce') > 0 && w.runs && w.wide > 250; },
    hint: r => !r.uses('co_forever') ? T.m2[0].h[0] : !r.uses('mo_bounce') ? T.m2[0].h[1] : T.m2[0].h[2], sol: { m: [[flag, ever(mv, bounce)]] } },
  { ...T.m2[1], start: both([[flag, ever(mv, bounce)]]), tools: R, check: r => { const w = once(r.project, path); return r.vm.t > 3 && w.runs && w.ways > 10 && r.uses('op_rnd') > 0; },
    hint: r => !r.uses('mo_right') ? T.m2[1].h[0] : !r.uses('op_rnd') ? T.m2[1].h[1] : T.m2[1].h[2], sol: { m: [[flag, ever(mv, bounce, sway)]] } }
] });

/* Explore 3: the game. A stand-in player keeps the owl far away, and then puts it on the mouse for one second, n times. */
const hunt = n => p => { const v = make(p), o = v.find('o'), m = v.find('m'), id = (p.vars.find(x => x.name === P) || {}).id, pts = [], far = () => { o.x = m.x > 0 ? -200 : 200; o.y = m.y > 0 ? -140 : 140; }, said = () => v.log.filter(x => x.k === 'say').length; let early = false;
  tick(v, 60, far); const free = +v.vars[id]; for (let i = 0; i < n && v.threads.length; i++) { o.x = m.x; o.y = m.y; tick(v, 30); tick(v, 45, far); pts.push(+v.vars[id]); if (pts[i] < 5 && said()) early = true; } return { free, pts, said: said(), early, over: !v.threads.length }; };
const three = hunt(3), nine = hunt(9), counts = p => { const { free, pts } = once(p, three); return free === 0 && pts.length === 3 && pts[0] > 0 && pts[1] > pts[0] && pts[2] > pts[1] && pts[2] < 6; };
const G = { cats: ['ev', 'mo', 'lo', 'so', 'co', 'se', 'op', 'va'], only: ['ev_flag', 'mo_move', 'mo_bounce', 'mo_right', 'mo_to', 'lo_sayfor', 'so_play', 'co_forever', 'co_if', 'co_wait', 'co_stop', 'se_touch', 'op_gt', 'op_eq', 'op_rnd'] };
CK.lab('ca-box', { missions: [
  { ...T.m3[0], start: both([[flag, ever(mv, bounce, sway)]], [P]), tools: G, vars: [P], check: r => r.vm.t > 3 && counts(r.project),
    hint: r => { if (!r.uses('se_touch')) return T.m3[0].h[0]; if (!r.uses('va_change')) return T.m3[0].h[1]; if (!r.uses('va_set')) return T.m3[0].h[2]; const { pts } = once(r.project, three); return pts[2] > 5 ? T.m3[0].h[3] : T.m3[0].h[4]; }, sol: { m: [[flag, zero, ever(mv, bounce, sway, caught)]] } },
  { ...T.m3[1], start: both([[flag, zero, ever(mv, bounce, sway, caught)]], [P]), tools: G, vars: [P], check: r => { if (r.vm.t < 3) return false; const g = once(r.project, nine); return g.over && g.said > 0 && !g.early && g.pts[g.pts.length - 1] < 7; },
    hint: r => { if (r.uses('co_if') < 2) return T.m3[1].h[0]; if (!r.uses('co_stop')) return T.m3[1].h[1]; const g = once(r.project, nine); return !g.said ? T.m3[1].h[2] : g.early ? T.m3[1].h[3] : T.m3[1].h[4]; }, sol: { m: [[flag, zero, ever(mv, bounce, sway, caught, won)]] } }
] });
