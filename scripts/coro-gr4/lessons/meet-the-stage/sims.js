const flag = ['ev_flag'], HI = T.hello, blk = (x, y, w, c) => `<path transform="translate(${x} ${y})" d="M0 5Q0 0 5 0H16L21 6H33L38 0H${w - 5}Q${w} 0 ${w} 5V21Q${w} 26 ${w - 5} 26H38L33 32H21L16 26H5Q0 26 0 21Z" fill="${c}"/>`;
const lab = (x, y, t, w) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="7" fill="#12305c"/><text x="${x + w / 2}" y="${y + 21}" font-size="16" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">${t}</text>`;
const SCREEN = hot => `<rect width="560" height="330" rx="12" fill="#e8edf5"/><rect x="14" y="14" width="532" height="260" rx="10" fill="#1d2130"/>` +
  `<rect x="24" y="24" width="132" height="240" rx="6" fill="#2b3042"/>` + [['#8a6100', 96], ['#2a63cf', 104], ['#7443d6', 110], ['#b04a00', 84]].map((b, i) => blk(36, 40 + i * 52, b[1], b[0])).join('') +
  `<rect x="164" y="24" width="176" height="240" rx="6" fill="#0d1016"/>` + blk(182, 60, 108, '#8a6100') + blk(182, 87, 130, '#7443d6') + blk(182, 114, 104, '#2a63cf') +
  `<rect x="348" y="24" width="188" height="141" rx="6" fill="#9ed7f5"/><path d="M348 122H536V159a6 6 0 0 1-6 6H354a6 6 0 0 1-6-6Z" fill="#d9b36c"/><image href="/assets/stickers/meerkat.webp" x="404" y="62" width="78" height="84"/>` +
  `<rect x="348" y="176" width="86" height="38" rx="9" fill="#2f9e4f"/><path d="M382 184v22M383 186c6-3 10 3 16 1v10c-7 2-11-3-16-1z" stroke="#fff" stroke-width="2.4" fill="#fff"/><rect x="444" y="176" width="86" height="38" rx="9" fill="#c63a3a"/><rect x="480" y="188" width="15" height="15" fill="#fff"/>` +
  (hot ? `<rect x="${hot[0]}" y="${hot[1]}" width="${hot[2]}" height="${hot[3]}" rx="9" fill="none" stroke="#ffd23f" stroke-width="7"/>` : lab(38, 288, T.scP[0], 104) + lab(192, 288, T.scP[1], 120) + lab(388, 288, T.scP[2], 110) + `<path d="M90 288V256M252 288V256M443 288V232H541V120" stroke="#d97706" stroke-width="3" fill="none"/><circle cx="541" cy="120" r="5" fill="#d97706"/>`);
TK.fill({ screen: () => TK.svg(560, 330, T.scAria, SCREEN()) });
CK.fig({
  order: () => CK.prog([flag, ['lo_sayfor', { T: HI, S: 2 }], ['mo_move', { N: 50 }]]),
  repeat: () => CK.prog([flag, ...[1, 2, 3, 4].map(() => ['mo_move', { N: 20 }])], [flag, ['co_repeat', { N: 4, DO: [['mo_move', { N: 20 }]] }]])
});

/* Explore 1: first programs */
const MEER = (code, x) => CK.stage({ back: 'veld', sprites: [['m', 'meerkat', CK.W('Meerkat', 'Meerkat'), x == null ? -120 : x, -70, 130, code]] });
const far = r => r.vm.sprites[0].x - r.project.sprites[0].x, after = (r, a, b) => { const i = r.log.findIndex(a); return i >= 0 && r.log.slice(i).some(b); };
CK.lab('fi-box', { missions: [
  { ...T.m1[0], start: MEER([[flag]]), tools: ['lo_sayfor', 'lo_say'], check: r => r.said.some(t => t.trim()), sol: [[flag, ['lo_say', { T: HI }]]] },
  { ...T.m1[1], start: MEER([[flag, ['mo_move', { N: 20 }]]]), tools: ['lo_sayfor', 'mo_move', 'co_wait'], check: r => r.ended && r.said.some(t => t.trim()) && far(r) >= 100 && first(r.project, 'lo_sayfor', 'mo_move'), hint: r => !r.said.length ? T.m1[1].h[0] : far(r) < 100 ? T.m1[1].h[1] : T.m1[1].h[2], sol: [[flag, ['lo_sayfor', { T: HI, S: 2 }], ['mo_move', { N: 100 }]]] },
  { ...T.m1[2], start: MEER([[flag, ['lo_sayfor', { T: T.press, S: 2 }]]]), tools: ['ev_key', 'ev_click', 'so_play', 'mo_move', 'lo_sayfor'], check: r => after(r, x => x.k === 'key' && x.v === 'space', x => x.k === 'sound'), hint: r => !r.uses('ev_key') ? T.m1[2].h[0] : !r.uses('so_play') ? T.m1[2].h[1] : T.m1[2].h[2], keys: ['space'], sol: [[flag, ['lo_sayfor', { T: T.press, S: 2 }]], [['ev_key', { KEY: 'space' }], ['so_play', { SND: 'drum' }]]] }
] });
/* In the script under the flag: does block a stand above block b? */
function first(p, a, b) { const l = []; (p.sprites[0].code.blocks.blocks || []).filter(x => x.type === 'ev_flag').forEach(h => { for (let n = h; n; n = n.next && n.next.block) l.push(n.type); }); return l.indexOf(a) >= 0 && l.indexOf(b) > l.indexOf(a); }

/* Explore 2: repeat and forever */
const HOME = code => CK.stage({ back: 'street', sprites: [['k', 'kennel', T.kennel, 160, -70, 170], ['m', 'dog', CK.W('Dog', 'Hond'), -170, -80, 110, code]].reverse() });
CK.lab('ag-box', { missions: [
  { ...T.m2[0], start: HOME([[flag, ['mo_move', { N: 20 }]]]), tools: ['co_repeat', 'mo_move', 'co_wait'], check: r => r.ended && far(r) >= 250 && r.uses('co_repeat') > 0 && r.uses('mo_move') === 1, hint: r => !r.uses('co_repeat') ? T.m2[0].h[0] : r.uses('mo_move') > 1 ? T.m2[0].h[1] : T.m2[0].h[2], sol: [[flag, ['co_repeat', { N: 14, DO: [['mo_move', { N: 20 }]] }]]] },
  { ...T.m2[1], start: CK.stage({ back: 'night', sprites: [['m', 'owl', CK.W('Owl', 'Uil'), 0, -20, 170, [[flag]]]] }), tools: ['co_forever', 'co_repeat', 'lo_sayfor', 'co_wait', 'so_play'], check: r => r.uses('co_forever') > 0 && r.log.filter(x => x.k === 'say' && String(x.v).trim()).length >= 4, hint: r => !r.uses('co_forever') ? T.m2[1].h[0] : T.m2[1].h[1], sol: [[flag, ['co_forever', { DO: [['lo_sayfor', { T: T.hoo, S: 1 }], ['co_wait', { S: 1 }]] }]]] }
] });

/* Explore 3: the parts of the screen */
const HOT = { stage: [344, 20, 196, 149], sprite: [398, 58, 90, 92], blocks: [20, 20, 140, 248], code: [160, 20, 184, 248], go: [344, 172, 94, 46], stop: [440, 172, 94, 46] };
G7.cases('pa-box', { cases: T.paC.map(c => ({ p: `<svg viewBox="0 0 560 286" style="width:100%!important;max-width:440px;height:auto!important">${SCREEN(HOT[c[4]])}</svg>`, q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.paAsk, end: T.paEnd, tip: T.paTip }, T);
