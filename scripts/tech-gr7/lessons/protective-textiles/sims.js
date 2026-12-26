const flame = (x, y, k, c = '#fb923c') => TK.path(`M${x} ${y}C${x - 22 * k} ${y - 8 * k} ${x - 12 * k} ${y - 34 * k} ${x} ${y - 56 * k}C${x + 12 * k} ${y - 34 * k} ${x + 22 * k} ${y - 8 * k} ${x} ${y}Z`, 'none', 0, c) + TK.path(`M${x} ${y}C${x - 10 * k} ${y - 4 * k} ${x - 6 * k} ${y - 18 * k} ${x} ${y - 30 * k}C${x + 6 * k} ${y - 18 * k} ${x + 10 * k} ${y - 4 * k} ${x} ${y}Z`, 'none', 0, '#fde047');
/* Explore 1: Dress the Rescuer */
(function(){
  const { $ } = TK; let j = 'fire', o = 'cotton', i = 'none', x = 'none'; const OC = { cotton: '#93c5fd', nylon: '#f97316', aramid: '#b08d57' };
  const res = () => j === 'fire' ? [o === 'aramid', i === 'lining', x !== 'none', o !== 'nylon' && i !== 'neo' && x !== 'both'] : [o === 'nylon', i === 'neo', x === 'both', x !== 'none'];
  function draw(){
    const c = OC[o], inn = { none: '', lining: '#fef3c7', neo: '#0f172a' }[i], y = j === 'fire' ? 0 : -18; let s = TK.bg(380, 330);
    s += j === 'fire' ? TK.rect(0, 296, 380, 34, '#3f2a1d') + [[40, 1.5], [92, 1.05], [292, 1.2], [342, 1.7]].map(f => flame(f[0], 300, f[1])).join('') : TK.path('M0 240Q30 214 62 240T124 240T186 240T248 240T310 240T384 240V330H0Z', 'none', 0, '#1d4e73');
    const limb = (d, w) => (inn ? TK.path(d, inn, w + 9) : '') + TK.path(d, c, w);
    s += `<g transform="translate(0 ${y})">` + limb('M172 196L166 284', 26) + limb('M208 196L214 284', 26) + limb('M160 122L122 176', 21) + limb('M220 122L258 176', 21) + (inn ? TK.rect(148, 100, 84, 106, inn, 'rx="20"') : '') + TK.rect(153, 104, 74, 100, c, 'rx="16"') + TK.dot(119, 182, 9, '#8d5a34') + TK.dot(261, 182, 9, '#8d5a34') + TK.path('M156 290h20M206 290h20', '#0b0d12', 13);
    if (x !== 'none') s += TK.line(154, 178, 226, 178, 8, '#fde047') + TK.line(154, 262, 180, 262, 7, '#fde047') + TK.line(200, 262, 226, 262, 7, '#fde047') + TK.line(132, 154, 144, 164, 7, '#fde047') + TK.line(248, 154, 236, 164, 7, '#fde047');
    if (x === 'both') s += TK.rect(156, 106, 29, 64, '#ef4444', 'rx="9"') + TK.rect(195, 106, 29, 64, '#ef4444', 'rx="9"') + TK.line(160, 146, 220, 146, 6, '#1f2937');
    s += TK.dot(190, 76, 23, '#8d5a34') + TK.path('M164 72A26 26 0 0 1 216 72Z', j === 'fire' ? '#facc15' : '#f8fafc', 5, j === 'fire' ? '#facc15' : '#f8fafc') + TK.line(158, 74, 222, 74, 6, j === 'fire' ? '#facc15' : '#f8fafc') + TK.dot(182, 82, 2.4, '#1f2937') + TK.dot(198, 82, 2.4, '#1f2937') + '</g>';
    if (j === 'sea') s += TK.path('M0 262Q30 240 62 262T124 262T186 262T248 262T310 262T384 262V330H0Z', 'none', 0, '#2b6f9e').replace('<path', '<path opacity=".88"');
    $('dr-svg').innerHTML = s;
  }
  const idle = () => { draw(); TK.spec('dr-list', T.drS[j]); TK.say('dr-fb', 'info', T.drAsk[j]); };
  $('dr-go').addEventListener('click', () => { const r = res(), k = r.indexOf(false); TK.spec('dr-list', T.drS[j], r); TK.say('dr-fb', k < 0 ? 'good' : 'bad', k < 0 ? T.drOk[j] : T.drNo[j][k]); });
  TK.seg('dr-j', T.drJ, () => j, v => { j = v; idle(); }); TK.seg('dr-o', T.drO, () => o, v => { o = v; idle(); }); TK.seg('dr-i', T.drI, () => i, v => { i = v; idle(); }); TK.seg('dr-x', T.drX, () => x, v => { x = v; idle(); }); idle();
})();
/* Explore 2: Watch a Burn Test. The flame is held under a strip of 10 cm for 3 s and then taken away; b = how much burns away, after = how long it keeps burning. */
(function(){
  const { $ } = TK, F = { cotton: { c: '#e2e8f0', b: 10, after: 9 }, wool: { c: '#d6b98c', b: 3, after: 2 }, poly: { c: '#7dd3fc', b: 6, after: 5 }, aramid: { c: '#c2a05c', b: 0, after: 0 } }; let t = 'cotton', s0 = 0, stop = 0, done = {};
  function draw(){
    const f = F[t], on = s0 > 0 && s0 <= 3, burn = s0 > .8 && s0 <= 3 + f.after && f.b > 0, gone = f.b * Math.min(1, Math.max(0, s0 - .5) / (2.5 + f.after)), len = 170 * (1 - gone / 10), y1 = 46 + len, x = 190; let s = TK.bg(380, 300) + TK.line(120, 34, 260, 34, 9, '#94a3b8') + TK.line(20, 286, 360, 286, 4, '#475569') + TK.rect(130, 268, 120, 16, '#b45309', 'rx="4"') + TK.text(302, 270, T.buSand, 14, '#e2b26f');
    if (len > 3) s += TK.rect(x - 24, 38, 48, len, f.c);
    if (s0 > .5) { if (t === 'poly') s += TK.path(`M${x - 24} ${y1 - 4}Q${x - 14} ${y1 + 12} ${x - 4} ${y1 - 1}T${x + 24} ${y1 - 4}`, '#0f172a', 9) + (burn ? [0, 1, 2].map(i => TK.dot(x - 14 + i * 14, y1 + 14 + (s0 * 60 + i * 37) % Math.max(20, 256 - y1), 4.5, '#38bdf8')).join('') : '') + [0, 1, 2, 3].slice(0, Math.floor(gone)).map(i => TK.dot(x - 24 + i * 16, 266, 5, '#0c4a6e', '#38bdf8')).join('');
      else if (t === 'aramid') s += TK.rect(x - 24, 208 - Math.min(34, s0 * 14), 48, Math.min(34, s0 * 14) + 0, '#1f1a14'); else if (len > 3) s += TK.rect(x - 24, y1 - 9, 48, 9, '#1c1917'); 
      if (t === 'cotton') s += TK.path(`M${x - 40} 268Q${x} ${268 - gone * 1.6} ${x + 40} 268Z`, 'none', 0, '#9ca3af'); if (t === 'wool') s += TK.dot(x - 10, 264, 1 + gone, '#1c1917') + TK.dot(x + 8, 265, 1 + gone, '#1c1917'); }
    if (burn && len > 3) s += flame(x - 12, y1 + 6, t === 'cotton' ? 1.1 : .6) + flame(x + 12, y1 + 6, t === 'cotton' ? 1.3 : .5);
    if (on) s += TK.rect(x + 46, 234, 76, 14, '#64748b', 'rx="5"') + flame(x + 40, 242, .9, '#60a5fa').replace(/<path/g, `<path transform="rotate(-62 ${x + 40} 242)"`);
    s += TK.text(20, 74, T.buTime(Math.min(s0, 12)), 18, '#f1f5f9', 'start') + TK.text(20, 98, s0 ? on ? T.buOn : T.buOut : '', 14, on ? '#60a5fa' : '#cbd5e1', 'start');
    $('bu-svg').innerHTML = s;
  }
  const show = () => { $('bu-sum').innerHTML = T.buT.map(([k, n]) => `${n}: <b>${done[k] ? T.buR[k] : '?'}</b>`).join('<br>'); }, idle = () => { if (stop) stop(); s0 = 0; draw(); show(); TK.say('bu-fb', 'info', T.buAsk); };
  $('bu-go').addEventListener('click', () => { if (stop) stop(); s0 = 0; const k = t; TK.say('bu-fb', 'info', T.buWatch); stop = TK.run(60, () => { s0 += .12; draw(); if (s0 < 3.6 + F[k].after) return true; done[k] = 1; show(); TK.say('bu-fb', k === 'aramid' || k === 'wool' ? 'good' : 'bad', T.buF[k] + (Object.keys(done).length === 4 ? ' ' + T.buAll : '')); return false; }); });
  TK.seg('bu-t', T.buT, () => t, v => { t = v; idle(); }); idle();
})();
/* Explore 3: Test the Canvas. l = ml of water through the sample in 10 minutes of rain, m = extra mass in %, f = it feeds a flame. Example values. */
(function(){
  const { $ } = TK, K = { none: [180, 0, 1], wax: [8, 45, 1], oil: [18, 35, 1], sil: [4, 10, 0], pvc: [0, 90, 0] }, COL = { none: '#c9b78f', wax: '#b89a5a', oil: '#a8863c', sil: '#d8cba6', pvc: '#3b82a6' }; let c = 'none', n = 0, stop = 0;
  function draw(){
    const q = K[c], k = Math.min(1, n / 40), ml = q[0] * k, wet = c === 'none' ? k : 0; let s = TK.bg(380, 300) + TK.path('M90 30Q90 16 108 20Q120 4 140 16Q166 2 184 18Q214 4 230 20Q262 10 268 32Z', 'none', 0, '#64748b');
    if (n > 0 && n < 40) for (let i = 0; i < 16; i++) { const x = 84 + i * 13.4, y = 34 + (n * 11 + i * 31) % 70; s += TK.line(x, y, x - 2, y + 10, 2.5, '#38bdf8'); }
    s += TK.path('M56 118Q190 138 324 118V130Q190 150 56 130Z', 'none', 0, COL[c]) + (wet ? TK.path('M56 118Q190 138 324 118V130Q190 150 56 130Z', 'none', 0, '#334155').replace('<path', `<path opacity="${(wet * .6).toFixed(2)}"`) : '') + TK.rect(46, 108, 12, 170, '#c08a4e') + TK.rect(322, 108, 12, 170, '#c08a4e');
    if (n > 3 && c !== 'none') for (let i = 0; i < 9; i++) s += TK.dot(82 + i * 27, 122 + 6 * Math.sin(Math.PI * (i + .5) / 9), 4 + (c === 'sil' ? 1.5 : 0), '#7dd3fc');
    if (n > 0 && n < 40 && ml > 0) for (let i = 0; i < Math.ceil(q[0] / 30); i++) s += TK.dot(120 + i * 24, 152 + (n * 9 + i * 23) % 60, 3.2, '#38bdf8');
    const h = 56 * Math.min(1, ml / 200); s += TK.rect(130, 274 - h, 120, h, '#38bdf8') + TK.path('M128 214V276H252V214', '#cbd5e1', 4) + TK.text(190, 206, Math.round(ml) + ' ml', 19, ml > 10 ? '#fb7185' : '#4ade80').replace('y="206.0"', 'y="296"');
    $('rn-svg').innerHTML = s;
  }
  const idle = () => { if (stop) stop(); n = 0; draw(); TK.spec('rn-list', T.rnS); TK.say('rn-fb', 'info', T.rnAsk); };
  $('rn-go').addEventListener('click', () => { if (stop) stop(); n = 0; const q = K[c], k = c; stop = TK.run(45, () => { n++; draw(); if (n < 40) return true; const r = [q[0] <= 10, q[1] <= 30, !q[2]]; TK.spec('rn-list', T.rnR(q[0], q[1], q[2]), r); TK.say('rn-fb', r.every(Boolean) ? 'good' : 'bad', T.rnF[k]); return false; }); });
  TK.seg('rn-c', T.rnC, () => c, v => { c = v; idle(); }); idle();
})();
