const { $ } = CK, start = ['bd_start'], led = (p, on) => ['bd_led', { PIN: String(p), ON: on ? 'on' : 'off' }], wait = s => ['co_wait', { S: s }], ever = (...b) => ['co_forever', { DO: b }];
const txt = (x, y, t, s = 17, c = '#111827', a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`, img = (n, x, y, w) => `<image href="/assets/stickers/${n}.webp" x="${x}" y="${y}" width="${w}" height="${w}"/>`;
/* A model of 40 cm high that stands with the middle of its base at (0, 0); 5 units for a centimetre. b: how wide the base is, in cm */
const model = (b, heavy) => `<rect x="-6" y="-120" width="12" height="102" fill="#8a929e"/><rect x="-23" y="-200" width="46" height="88" rx="8" fill="#1d2130" stroke="#0b0d12" stroke-width="2"/>${['#ff4438', '#ffc928', '#35d06a'].map((c, i) => `<circle cx="0" cy="${-184 + i * 28}" r="10.500" fill="${c}"/>`).join('')}<rect x="${-b * 2.5}" y="-20" width="${b * 5}" height="20" rx="2" fill="#c9a36b" stroke="#7c5031" stroke-width="2.500"/>` + (heavy ? [...Array(Math.max(2, Math.round(b / 5)))].map((_, i, a) => `<ellipse cx="${-b * 2.5 + (i + .5) * b * 5 / a.length}" cy="-9" rx="9" ry="6.500" fill="#5b6472"/>`).join('') : '');
const wind = (x, y, n = 3) => [...Array(n)].map((_, i) => `<path d="M${x} ${y + i * 26}h46q14 0 14-11" stroke="#5b9bd0" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
/* The fasteners, each in a box of 100 by 100 */
const F = {
  glue: '<path d="M34 40H66V88Q66 94 60 94H40Q34 94 34 88Z" fill="#f4f7fb" stroke="#334155" stroke-width="3"/><path d="M40 40L46 18H54L60 40Z" fill="#f59e0b" stroke="#334155" stroke-width="3"/><rect x="34" y="56" width="32" height="20" fill="#1d4ed8"/>',
  tape: '<circle cx="50" cy="52" r="36" fill="#e9c46a" stroke="#334155" stroke-width="3"/><circle cx="50" cy="52" r="19" fill="#fff" stroke="#334155" stroke-width="3"/><path d="M80 72L96 92L84 94L70 82Z" fill="#e9c46a" stroke="#334155" stroke-width="3"/>',
  nail: '<path d="M32 14H68V22H54V80L50 94L46 80V22H32Z" fill="#9aa4b2" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>',
  bolt: '<path d="M30 14H70V32H30Z" fill="#9aa4b2" stroke="#334155" stroke-width="3"/><path d="M42 32H58V92H42Z" fill="#c3cad4" stroke="#334155" stroke-width="3"/><path d="M42 42l16 5M42 52l16 5M42 80l16 5" stroke="#334155" stroke-width="2.500"/><path d="M28 60H72V76H28Z" fill="#f59e0b" stroke="#334155" stroke-width="3"/>',
  pin: '<path d="M22 30a28 16 0 0 1 56 0Z" fill="#e4b84a" stroke="#334155" stroke-width="3"/><path d="M46 31L40 66L18 86L25 91L48 70L52 31ZM54 31L60 66L82 86L75 91L52 70L48 31Z" fill="#e4b84a" stroke="#334155" stroke-width="2.500"/>',
  tie: '<circle cx="50" cy="56" r="30" fill="none" stroke="#20242d" stroke-width="8"/><rect x="38" y="14" width="24" height="18" rx="3" fill="#20242d"/><path d="M50 16V2" stroke="#20242d" stroke-width="7"/>' + ['#d23c32', '#2f6fe0', '#2c9447', '#c99a10'].map((c, i) => `<circle cx="${40 + i % 2 * 20}" cy="${47 + (i >> 1) * 19}" r="8" fill="${c}"/>`).join('')
};
TK.fill({
  stand: () => TK.svg(560, 270, T.stAria, `<rect width="560" height="270" rx="12" fill="#e8f1f8"/><path d="M0 226H560V258a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12Z" fill="#a9c77f"/>` + wind(26, 96) + wind(306, 96) + `<g transform="translate(172 226) rotate(24)">${model(10)}</g><g transform="translate(462 226)">${model(30, 1)}</g>` + txt(140, 254, T.stP[0], 17) + txt(430, 254, T.stP[1], 17)),
  fast: () => TK.svg(560, 290, T.fsAria, '<rect width="560" height="290" rx="12" fill="#fff"/>' + ['glue', 'tape', 'nail', 'bolt', 'pin', 'tie'].map((k, i) => `<g transform="translate(${46 + i % 3 * 184} ${12 + (i > 2) * 140})">${F[k]}${txt(50, 120, T.fsN[i], 18)}</g>`).join('')),
  inside: () => TK.svg(560, 370, T.inAria, `<rect width="560" height="370" rx="12" fill="#e8f1f8"/><rect x="226" y="20" width="96" height="150" rx="10" fill="#f3dfbd" stroke="#7c5031" stroke-width="4"/><path d="M262 170V268M286 170V268" stroke="#7c5031" stroke-width="4"/><path d="M130 268H262M286 268H420V346H130Z" fill="none" stroke="#7c5031" stroke-width="4"/><path d="M130 270H420V346H130Z" fill="#f3dfbd"/><path d="M262 172H286V272H262Z" fill="#f3dfbd"/>` +
    [['#d23c32', 50, 266], ['#c99a10', 95, 274], ['#2c9447', 140, 282]].map(([c, y, x]) => `<path d="M250 ${y}H${x}V292H250" stroke="${c}" stroke-width="4" fill="none"/>`).join('') + [['#ff4438', 50], ['#ffc928', 95], ['#35d06a', 140]].map(([c, y]) => `<circle cx="228" cy="${y}" r="15" fill="${c}" stroke="#334155" stroke-width="2.500"/>`).join('') +
    `<rect x="172" y="284" width="92" height="46" rx="6" fill="#0e5a50"/><rect x="204" y="295" width="28" height="24" rx="2" fill="#12151c"/><path d="M172 307H96" stroke="#4b5563" stroke-width="9"/>` + [0, 1, 2].map(i => `<ellipse cx="${310 + i * 36}" cy="331" rx="17" ry="11" fill="#5b6472"/>`).join('') +
    [[388, 54, 'start', 246, 50], [388, 128, 'start', 300, 140], [388, 212, 'start', 290, 212], [36, 250, 'start', 180, 292], [440, 316, 'start', 398, 330]].map(([x, y, a, X, Y], i) => `<path d="M${i === 3 ? 92 : x - 6} ${i === 3 ? 258 : y - 6}L${X} ${Y}" stroke="#d97706" stroke-width="3"/><circle cx="${X}" cy="${Y}" r="5" fill="#d97706"/>` + txt(x, y, T.inP[i], 18, '#12305c', a)).join(''))
});

/* Explore 1: the wind pushes 30 cm above the ground and the weight of the model (3 N, with stones 8 N) keeps it down. It falls if the push turns it more strongly than its weight holds it. */
{
  const PUSH = [.3, .8, 1.6], ok = [false, false, false, false]; let s = 0, w = 1, ang = 0, stop = null, B = () => 10;
  const draw = () => { const b = B(), on = !!stop; $('fa-svg').innerHTML = `<rect width="520" height="320" fill="#dcecf7"/><path d="M0 272H520V320H0Z" fill="#a9c77f"/>` + img('fan', 14, 124, 148) + (on ? wind(172, 92, w + 1) : '') + `<g transform="translate(${340 + b * 2.5} 272) rotate(${ang}) translate(${-b * 2.5} 0)">${model(b, s)}</g><path d="M${340 - b * 2.5} 288H${340 + b * 2.5}M${340 - b * 2.5} 281v14M${340 + b * 2.5} 281v14" stroke="#12305c" stroke-width="3"/>` + txt(340, 311, b + ' cm', 18, '#12305c'); };
  const list = () => { $('fa-todo').innerHTML = '<ul class="ck-todo"></ul>'; CK.todo($('fa-todo').firstChild, T.faTodo, ok); };
  const reset = () => { if (stop) stop(); stop = null; ang = 0; draw(); TK.say('fa-fb', 'info', T.faStart); };
  B = TK.range('fa-b', v => T.faB(v), () => reset()); TK.seg('fa-s', T.faS.map((n, i) => [i, n]), () => s, v => { s = +v; reset(); }); TK.seg('fa-w', T.faW.map((n, i) => [i, n]), () => w, v => { w = +v; reset(); });
  $('fa-go').addEventListener('click', () => {
    reset(); const b = B(), falls = PUSH[w] * .3 > (s ? 8 : 3) * b / 200; let t = 0; TK.say('fa-fb', 'info', T.faRun);
    stop = TK.run(40, () => {
      t += .04; ang = falls ? Math.min(90, 14 * t * t * (1 + 4 * t)) : 2.2 * Math.abs(Math.sin(t * 7)) * Math.max(0, 1 - t / 1.8);
      const end = falls ? ang >= 90 : t > 1.8; if (end) stop = null; draw(); if (!end) return;
      if (falls) ok[0] = true; else { if (!s && w > 0) ok[1] = true; if (w === 2) { ok[2] = true; if (b === 15) ok[3] = true; } } list();
      TK.say('fa-fb', falls ? 'bad' : 'good', (falls ? T.faFall(s, w) : T.faHold) + (ok.every(Boolean) ? ' ' + T.faDone : '')); return false;
    });
  });
  list(); reset();
}

/* Explore 2: choose the fastener */
G7.cases('fs-box', { cases: T.fsC.map(c => ({ p: c[4], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.fsAsk, end: T.fsEnd, tip: T.fsTip }, T);

/* Explore 3: test all the lights before the box is closed. A state is a row such as '100': red on, yellow off, green off. */
const states = r => { const out = []; let now = '000', t0 = 0; r.log.filter(x => x.k === 'led').forEach(x => { if (x.t - t0 > .19) out.push(now); t0 = x.t; now = [...now].map((c, i) => i === +x.p ? (x.on ? '1' : '0') : c).join(''); }); return ',' + out.join(',') + ','; };
const twice = (r, pat) => states(r).includes(',' + pat + ',' + pat + ','), LEDS = [['0', 'red'], ['1', 'yellow'], ['2', 'green']], tools = ['bd_led', 'co_wait', 'co_forever'];
CK.lab('li-box', { missions: [
  { ...T.m1[0], start: CK.board({ leds: LEDS, look: 'traffic', code: [[start, ever(led(0, 1), wait(2), led(0, 0), wait(1))]] }), tools, check: r => r.uses('co_forever') > 0 && twice(r, '111,000'),
    hint: r => r.uses('bd_led') < 6 ? T.m1[0].h[0] : !states(r).includes(',111,') ? T.m1[0].h[1] : T.m1[0].h[2], sol: [[start, ever(led(0, 1), led(1, 1), led(2, 1), wait(2), led(0, 0), led(1, 0), led(2, 0), wait(1))]] },
  { ...T.m1[1], start: CK.board({ leds: LEDS, look: 'traffic', code: [[start, ever(led(0, 1), wait(1), led(0, 0), led(0, 1), wait(1), led(0, 0), led(2, 1), wait(1), led(2, 0))]] }), tools, check: r => r.uses('co_forever') > 0 && twice(r, '100,010,001'),
    hint: r => !states(r).includes('010') ? T.m1[1].h[0] : T.m1[1].h[1], sol: [[start, ever(led(0, 1), wait(1), led(0, 0), led(1, 1), wait(1), led(1, 0), led(2, 1), wait(1), led(2, 0))]] }
] });
