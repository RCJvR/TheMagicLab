const flag = ['ev_flag'], home = ['mo_goto', { X: 0, Y: 0 }], ask = ['se_ask', { T: T.q }], right = ['op_eq', { A: ['se_answer'], B: 'ABC123' }], beep = ['so_play', { SND: 'beep' }], hi = ['lo_sayfor', { T: T.on, S: 2 }], no = ['lo_sayfor', { T: T.off, S: 2 }], glide = ['mo_glideto', { S: 1, TO: 'random' }], iff = (...d) => ['co_if', { IF: right, DO: d }], both = (a, b) => ['co_ifelse', { IF: right, DO: a, ELSE: b }];
CK.fig({ robot: () => CK.prog([flag, home, ask, iff(beep, hi, glide)]) });
TK.order('or-box', { steps: T.orS, ask: T.orAsk, not: T.orNot, end: T.orEnd }, T);

const robot = code => CK.stage({ back: 'space', sprites: [['r', 'robot', 'Robot', -120, -70, 130, [code]]] });
/* What the robot does with this code: b beeps, s says something, g glides to a random place, t what it says */
const go = (r, code) => { const t = CK.trial(r.project, { type: [code], secs: 25 }), s = t.vm.find('r'); return { b: t.log.some(x => x.k === 'sound' && x.v === 'beep'), s: t.said.length > 0, g: t.log.some(x => x.k === 'glide' && x.to === 'random'), t: t.said.join('|'), x: Math.round(s.x), y: Math.round(s.y), asked: t.asked }; };
const yes = r => go(r, 'ABC123'), bad = r => go(r, 'HELLO'), empty = r => go(r, ''), quiet = q => !q.b && !q.s && !q.g && q.asked > 0, wakes = q => q.b && q.s && q.g;
const tools = ['mo_goto', 'mo_glideto', 'lo_sayfor', 'so_play', 'co_if', 'se_ask', 'se_answer', 'op_eq'];
CK.lab('bu-box', { missions: [
  { ...T.m2[0], start: robot([flag, home]), tools, replies: ['ABC123'], check: r => { if (!r.ended) return false; const a = yes(r); return a.b && a.s && quiet(bad(r)) && quiet(empty(r)); },
    hint: r => { if (!r.uses('se_ask')) return T.m2[0].h[0]; if (!r.uses('co_if') || !r.uses('op_eq')) return T.m2[0].h[1]; const a = yes(r); return !a.b ? T.m2[0].h[2] : !a.s ? T.m2[0].h[3] : T.m2[0].h[4]; }, sol: [[flag, home, ask, iff(beep, hi)]] },
  { ...T.m2[1], start: robot([flag, home, ask, iff(beep, hi)]), tools, replies: ['ABC123'], check: r => { if (!r.ended) return false; const b = bad(r); return wakes(yes(r)) && quiet(b) && !b.x && !b.y; },
    hint: r => !r.uses('mo_glideto') ? T.m2[1].h[0] : !yes(r).g ? T.m2[1].h[1] : T.m2[1].h[2], sol: [[flag, home, ask, iff(beep, hi, glide)]] }
] });
CK.lab('de-box', { missions: [
  { ...T.m3[0], start: robot([flag, home, ask, iff(beep), hi, glide]), tools, replies: ['HELLO'], check: r => r.ended && wakes(yes(r)) && quiet(bad(r)) && quiet(empty(r)),
    hint: r => { const b = bad(r); return b.s ? T.m3[0].h[0] : b.g ? T.m3[0].h[1] : T.m3[0].h[2]; }, sol: [[flag, home, ask, iff(beep, hi, glide)]] },
  { ...T.m3[1], start: robot([flag, home, ask, both([no], [beep, hi, glide])]), tools: [...tools, 'co_ifelse'], replies: ['ABC123'], check: r => { if (!r.ended) return false; const a = yes(r), b = bad(r); return wakes(a) && !b.b && !b.g && b.s && b.t !== a.t; },
    hint: r => { const b = bad(r); return b.b || b.g ? T.m3[1].h[0] : !b.s ? T.m3[1].h[1] : T.m3[1].h[2]; }, sol: [[flag, home, ask, both([beep, hi, glide], [no])]] }
] });
