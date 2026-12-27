/* A phone with one part lit up. Parts: touch, mic, cam, speaker, buttons, shake, chip */
const PHONE = (part, k = 1) => {
  const on = '#ffd23f', c = p => p === part ? on : '#64748b';
  let s = TK.rect(45, 8, 100, 194, '#0b0e14', 'rx="16" stroke="' + (part === 'shake' ? on : '#94a3b8') + '" stroke-width="4"') + TK.rect(53, 30, 84, 146, part === 'touch' ? '#fff3bf' : part === 'screen' ? '#fff3bf' : '#bfe4f4', 'rx="4"');
  s += part === 'chip' ? TK.rect(74, 82, 42, 42, '#161b22', 'rx="4" stroke="' + on + '" stroke-width="4"') + TK.path('M84 74V80M95 74V80M106 74V80M84 126V132M95 126V132M106 126V132M66 92H72M66 103H72M66 114H72M118 92H124M118 103H124M118 114H124', on, 3) : TK.rect(62, 42, 30, 30, '#2a63cf', 'rx="7"') + TK.rect(98, 42, 30, 30, '#2a7a33', 'rx="7"') + TK.rect(62, 80, 30, 30, '#b3262e', 'rx="7"') + TK.rect(98, 80, 30, 30, '#8a6100', 'rx="7"');
  s += TK.dot(95, 19, 5, c('cam')) + TK.path('M76 189H114', c('speaker'), 5) + TK.dot(64, 189, 3.5, c('mic')) + TK.path('M149 56V78M149 88V104', c('buttons'), 6);
  if (part === 'cam') s += TK.path('M95 19m-15 0a15 15 0 1 0 30 0a15 15 0 1 0-30 0', on, 3); if (part === 'mic') s += TK.path('M64 189m-14 0a14 14 0 1 0 28 0a14 14 0 1 0-28 0', on, 3);
  if (part === 'speaker') s += TK.path('M126 192q10-8 20-16M124 204h26', on, 4); if (part === 'shake') s += TK.path('M30 60q-10 45 0 90M16 72q-8 33 0 66M160 60q10 45 0 90M174 72q8 33 0 66', on, 4);
  if (part === 'touch') s += TK.dot(113, 130, 16, '#ffd23f88') + TK.path('M113 134V180Q113 196 128 196H150', '#8d5524', 18) + TK.dot(113, 131, 8, '#b9794a');
  return k ? `<svg viewBox="0 0 190 212" aria-hidden="true">${s}</svg>` : s;
};
TK.fill({ phone: () => TK.svg(420, 232, T.phAria, `<g transform="translate(115 10)">${PHONE('', 0)}</g>` + [[210, 29, 330, 29, 'cam'], [264, 77, 330, 77, 'but'], [252, 130, 330, 130, 'scr'], [179, 199, 96, 199, 'mic'], [229, 199, 330, 199, 'spk']].map(([x, y, X, Y, k]) => TK.line(x, y, X, Y, 2.5, '#ffd23f') + TK.dot(x, y, 4, '#ffd23f') + TK.text(X + (X < x ? -6 : 6), Y + 6, T.phL[k], 16, TK.C.ink, X < x ? 'end' : 'start')).join('')) });

/* Explore 1: sort the parts */
G7.sort('so-box', { deck: T.soD.map((d, i) => ({ p: PHONE(['touch', 'mic', 'cam', 'buttons', 'speaker', 'shake', 'screen'][d[3]]), n: d[0], c: d[1], k: d[4], w: d[2] })), bins: [['i', T.soB[0], 'blue'], ['o', T.soB[1], 'green']], ask: T.soAsk, end: T.soEnd, tip: T.soTip }, T);

/* Explore 2: input, process, output */
(function(){
  const { $ } = TK; let k = 0, at = 0;
  function draw(){
    const c = T.ipC[k], X = [72, 210, 348], P = [['touch', 'chip', 'screen'], ['mic', 'chip', 'speaker'], ['cam', 'chip', 'screen']][k];
    let s = TK.bg(420, 270); X.forEach((x, i) => { const on = i <= at; s += `<g opacity="${on ? 1 : .28}">` + TK.rect(x - 62, 44, 124, 168, '#1b2130', 'rx="12"' + (i === at ? ' stroke="#ffd23f" stroke-width="4"' : '')) + `<g transform="translate(${x - 69} 54) scale(.72)">${PHONE(P[i], 0)}</g></g>` + TK.text(x, 32, T.ipH[i], 17, i === at ? '#ffd23f' : TK.C.ink); if (i < 2) s += TK.arrow(x + 63, 128, x + 76, 128, i < at ? '#ffd23f' : '#475569', 5); });
    s += TK.text(210, 246, c[0], 18, TK.C.soft); $('ip-svg').innerHTML = s; $('ip-sum').innerHTML = `<b>${T.ipH[at]}:</b> ${c[1 + at]}`; $('ip-next').textContent = at < 2 ? T.ipNext : T.ipAgain; TK.say('ip-fb', at === 2 ? 'good' : 'info', at === 2 ? T.ipEnd : T.ipGo);
  }
  TK.seg('ip-k', T.ipK.map((n, i) => [i, n]), () => k, v => { k = +v; at = 0; draw(); }); $('ip-next').addEventListener('click', () => { at = (at + 1) % 3; draw(); }); draw();
})();

/* Explore 3: which part? */
G7.cases('wh-box', { cases: T.whC.map(c => ({ p: PHONE(c[4]), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.whAsk, end: T.whEnd, tip: T.whTip }, T);
