/* An open laptop, with the cover taken off at the right so that the CPU and the drive show. Parts: kb, pad, screen, cam, mic, spk, cpu, store */
const LAP = (part, all) => {
  const Y = '#ffd23f', on = p => all || p === part, ring = (x, y, w, h, r = 6) => TK.rect(x, y, w, h, 'none', `rx="${r}" stroke="${Y}" stroke-width="4"`); let s = '';
  s += TK.rect(70, 6, 260, 152, '#2b3140', 'rx="12"') + TK.rect(82, 22, 236, 126, part === 'screen' ? '#fff3bf' : '#cfe8f5', 'rx="4"') + TK.dot(200, 14, 4.5, part === 'cam' ? Y : '#94a3b8') + TK.dot(180, 14, 2.6, part === 'mic' ? Y : '#94a3b8');
  s += TK.rect(100, 38, 110, 9, '#12305c', 'rx="3"') + [58, 72, 86, 100].map((y, i) => TK.rect(100, y, [190, 176, 184, 96][i], 5, '#64748b', 'rx="2"')).join('');
  s += `<path d="M58 160H342L366 262H34Z" fill="#aab4c2"/>`;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) s += TK.rect(75 - r * 3 + k * (14.6 + r * .5), 170 + r * 14, 11.5 + r * .3, 10.5, part === 'kb' ? Y : '#2b3140', 'rx="2"');
  s += TK.rect(116, 231, 74, 25, part === 'pad' ? Y : '#7b8798', 'rx="4"') + [0, 1, 2, 3].map(i => TK.dot(74 + i * 9, 243, 2.6, part === 'spk' ? Y : '#2b3140')).join('');
  s += `<path d="M242 168H334L352 254H246Z" fill="#0e5a50" stroke="#1f2937" stroke-width="3"/>` + TK.path('M262 182V196M300 214V228H318M286 206H262V232', '#e4b84a', 2.5);
  s += TK.rect(284, 176, 38, 32, '#161b22', 'rx="3"') + TK.rect(292, 183, 22, 18, part === 'cpu' ? Y : '#8b95a5', 'rx="2"') + TK.rect(258, 222, 78, 24, part === 'store' ? Y : '#1f2937', 'rx="3"') + TK.rect(263, 228, 16, 12, part === 'store' ? '#14151c' : '#8b95a5', 'rx="1"') + TK.rect(283, 228, 16, 12, part === 'store' ? '#14151c' : '#8b95a5', 'rx="1"');
  const R = { kb: [62, 165, 178, 62], pad: [111, 226, 84, 35], screen: [78, 18, 244, 134], cam: [188, 4, 24, 20, 10], mic: [169, 4, 22, 20, 10], spk: [66, 235, 44, 17, 8], cpu: [279, 171, 48, 42], store: [253, 217, 88, 34] }; return s + (R[part] ? ring(...R[part]) : '');
};
const lap = p => `<svg viewBox="20 0 360 270" aria-hidden="true">${LAP(p)}</svg>`;
const MOUSE = `<svg viewBox="0 0 200 180" aria-hidden="true"><path d="M100 46C100 20 130 26 150 8" stroke="#94a3b8" stroke-width="5" fill="none"/><rect x="58" y="44" width="84" height="126" rx="42" fill="#e6e9ef" stroke="#64748b" stroke-width="4"/><path d="M60 96H140M100 46V96" stroke="#64748b" stroke-width="4"/><rect x="93" y="60" width="14" height="26" rx="7" fill="#ffd23f"/></svg>`;
const PRINT = `<svg viewBox="0 0 220 180" aria-hidden="true"><path d="M66 12H154V70H66Z" fill="#fff" stroke="#94a3b8" stroke-width="3"/><rect x="24" y="62" width="172" height="70" rx="12" fill="#475569"/><circle cx="172" cy="82" r="6" fill="#5ee07c"/><path d="M56 112H164V172H56Z" fill="#fff" stroke="#94a3b8" stroke-width="3"/><path d="M70 128H128M70 142H150M70 156H140" stroke="#2a63cf" stroke-width="5"/></svg>`;
TK.fill({ laptop: () => TK.svg(560, 300, T.laAria, `<g transform="translate(80 16)">${LAP('')}</g>` + [[280, 34, 450, 34, 'cam'], [380, 90, 450, 90, 'scr'], [152, 204, 104, 204, 'kb'], [198, 260, 104, 260, 'pad'], [396, 208, 450, 196, 'cpu'], [410, 250, 450, 250, 'sto']].map(([x, y, X, Y, k]) => TK.line(x, y, X, Y, 2.5, '#ffd23f') + TK.dot(x, y, 4, '#ffd23f') + TK.text(X + (X < x ? -6 : 6), Y + 6, T.laL[k], 16, TK.C.ink, X < x ? 'end' : 'start')).join('')) });

/* Explore 1: the journey, now with storage */
(function () {
  const { $ } = TK, P = [['kb', 'cpu', 'store', 'screen'], ['pad', 'cpu', 'store', 'screen'], ['mic', 'cpu', 'store', 'spk']]; let k = 0, at = 0;
  function draw() {
    let s = TK.bg(440, 300) + `<g transform="translate(44 8) scale(.88)">${LAP(P[k][at])}</g>`;
    T.paH.forEach((h, i) => { const on = i === at; s += TK.rect(8 + i * 108, 252, 100, 38, on ? '#ffd23f' : i < at ? '#2c7a6c' : '#1b2130', 'rx="9"') + TK.text(58 + i * 108, 277, h, 17, on ? '#14151c' : '#fff'); });
    $('pa-svg').innerHTML = s; $('pa-sum').innerHTML = `<b>${T.paH[at]}:</b> ${T.paC[k][at]}`; $('pa-next').textContent = at < 3 ? T.paNext : T.paAgain; TK.say('pa-fb', at === 3 ? 'good' : 'info', at === 3 ? T.paEnd : T.paGo);
  }
  TK.seg('pa-k', T.paK.map((n, i) => [i, n]), () => k, v => { k = +v; at = 0; draw(); }); $('pa-next').addEventListener('click', () => { at = (at + 1) % 4; draw(); }); draw();
})();

/* Explore 2: sort the devices */
G7.sort('so-box', { deck: T.soD.map((d, i) => ({ p: [lap('kb'), MOUSE, lap('screen'), PRINT, lap('cam'), lap('spk'), 'headphones', lap('mic')][i], n: d[0], c: d[1], k: d[3], w: d[2] })), bins: [['i', T.soB[0], 'blue'], ['o', T.soB[1], 'green']], ask: T.soAsk, end: T.soEnd, tip: T.soTip }, T);

/* Explore 3: which part? */
const STICK = `<svg viewBox="0 0 220 120" aria-hidden="true"><rect x="16" y="30" width="136" height="60" rx="14" fill="#2f6fd0"/><rect x="152" y="40" width="50" height="40" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/><path d="M164 52h10v8h-10ZM182 52h10v8h-10Z" fill="#475569"/><circle cx="40" cy="60" r="9" fill="#0f1218"/></svg>`;
const DARK = `<svg viewBox="20 0 360 270" aria-hidden="true">${LAP('')}<rect x="82" y="22" width="236" height="126" rx="4" fill="#0b0e14"/></svg>`;
G7.cases('pt-box', { cases: T.ptC.map((c, i) => ({ p: [lap(''), lap('kb'), 'paper', STICK, lap('screen'), DARK][i], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.ptAsk, end: T.ptEnd, tip: T.ptTip }, T);
