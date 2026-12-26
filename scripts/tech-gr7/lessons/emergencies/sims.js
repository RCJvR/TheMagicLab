/* Explore 1: What Comes First */
G7.sort('fi-box', { deck: T.fiI.map(([k, p, n, w]) => ({ k, p, n, w })), bins: T.fiBins, n: 9, ask: T.fiAsk, end: T.fiEnd, tip: T.fiTip }, T);
/* Explore 2: Plan the Camp. 15 l a person a day (a truck brings 5 000 l), 250 people a tap, 20 a toilet, six in a tent of 21 m². */
(function(){
  const { $ } = TK, NN = [480, 240, 600, 900]; let k = 0;
  const v = [['cp-w', T.cpW], ['cp-t', T.cpT], ['cp-o', T.cpO], ['cp-e', T.cpE]].map(q => TK.range(q[0], q[1], idle)), need = () => { const N = NN[k]; return [N * 15 / 5000, N / 250, N / 20, N / 6].map(Math.ceil); };
  function draw(){
    const [w, t, o, e] = v.map(f => f()), N = NN[k]; let s = TK.bg(380, 300) + TK.rect(10, 44, 360, 246, '#2c3f2b', 'rx="8"') + TK.text(20, 30, T.cpN(N), 19, '#facc15', 'start');
    for (let i = 0; i < e / 5; i++) { const x = 26 + i % 8 * 26, y = 62 + Math.floor(i / 8) * 36; s += TK.poly([[x, y + 22], [x + 10, y + 2], [x + 20, y + 22]], '#e2e8f0', '#94a3b8', 1.5) + TK.poly([[x + 7, y + 22], [x + 10, y + 11], [x + 13, y + 22]], '#475569'); }
    for (let i = 0; i < o; i++) s += TK.rect(250 + i % 10 * 11.6, 58 + Math.floor(i / 10) * 18, 9, 14, '#c08a4e', 'rx="1.5"');
    for (let i = 0; i < t; i++) s += TK.path(`M${256 + i * 19} 196V178H${266 + i * 19}V184`, '#cbd5e1', 4) + TK.dot(266 + i * 19, 191, 2.6, '#38bdf8');
    for (let i = 0; i < w; i++) s += TK.rect(28 + i * 48, 250, 28, 18, '#38bdf8', 'rx="6"') + TK.rect(57 + i * 48, 254, 9, 14, '#f59e0b', 'rx="2"') + TK.dot(35 + i * 48, 271, 4, '#0b0d12') + TK.dot(60 + i * 48, 271, 4, '#0b0d12');
    s += TK.text(250, 166, T.cpL[0], 13, '#e2b26f', 'start') + TK.text(250, 214, T.cpL[1], 13, '#cbd5e1', 'start') + TK.text(360, 268, T.cpL[2], 13, '#38bdf8', 'end') + (e ? '' : TK.text(120, 130, T.cpL[3], 15, '#cbd5e1'));
    $('cp-svg').innerHTML = s;
  }
  function idle(){ draw(); TK.spec('cp-list', T.cpS); TK.say('cp-fb', 'info', T.cpAsk(NN[k])); }
  $('cp-go').addEventListener('click', () => { const g = v.map(f => f()), n = need(), ok = g.map((x, i) => x >= n[i]), more = g.some((x, i) => x > n[i] + (i === 3 ? 4 : 0)); TK.spec('cp-list', T.cpS, ok); TK.say('cp-fb', ok.every(Boolean) ? 'good' : 'bad', !ok.every(Boolean) ? T.cpBad(T.cpHint[ok.indexOf(false)]) : more ? T.cpMore : T.cpOk); });
  $('cp-new').addEventListener('click', () => { k = (k + 1) % NN.length; idle(); }); idle();
})();
/* Explore 3: Who Is Left Out */
G7.cases('wo-box', { cases: T.woC, ask: T.woAsk, end: T.woEnd, tip: T.woTip }, T);
