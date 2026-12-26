TK.fill();
/* Explore 1: Which Line? */
(function(){
  const P = { out: TK.line(20, 40, 180, 40, 7), con: TK.line(20, 40, 180, 40, 2, '#94a3b8'), hid: TK.line(20, 40, 180, 40, 5, '#f1f5f9', '20 11'), dim: TK.arrow(100, 40, 178, 40, '#cbd5e1', 4) + TK.arrow(100, 40, 22, 40, '#cbd5e1', 4) + TK.line(20, 18, 20, 62, 3, '#cbd5e1') + TK.line(180, 18, 180, 62, 3, '#cbd5e1') };
  G7.sort('li-box', { deck: T.liI.map(([k, c, w]) => ({ k, p: k === 'x' ? '' : c[0] === '*' ? `<svg viewBox="0 0 200 80">${P[k]}</svg>` : '', n: c.replace('*', ''), w })), bins: T.liBins, ask: T.liAsk, end: T.liEnd, tip: T.liTip }, T);
})();

/* Explore 2: Fit It on the Page. Real sizes in mm; an A4 page on its side is 297 × 210 mm, with a margin of 10 mm all round. */
(function(){
  const $ = id => document.getElementById(id), O = { door: [2000, 800], box: [400, 200], phone: [150, 72], screw: [30, 8] }, S = { '2:1': 2, '1:1': 1, '1:2': 1 / 2, '1:5': 1 / 5, '1:10': 1 / 10, '1:20': 1 / 20 }, K = 1.14, done = new Set();
  let o = 'box', s = '1:1';
  const shape = { door: (x, y, w, h) => TK.path(TK.box(x, y, w, h), '#0f172a', 3) + TK.dot(x + w * .5, y + h * .9, Math.max(1.5, h * .035), '#0f172a'), box: (x, y, w, h) => TK.path(TK.box(x, y, w, h) + `M${x + w * .35} ${y}v${-h * .16}h${w * .3}v${h * .16}`, '#0f172a', 3), phone: (x, y, w, h) => TK.path(TK.box(x, y, w, h) + TK.box(x + w * .08, y + h * .08, w * .84, h * .84), '#0f172a', 2.5),
    screw: (x, y, w, h) => TK.path(`M${x} ${y}h${w * .1}l${w * .08} ${h * .3}h${w * .7}l${w * .12} ${h * .2}l${-w * .12} ${h * .2}h${-w * .7}l${-w * .08} ${h * .3}h${-w * .1}Z`, '#0f172a', 2) };
  function draw(){
    const [rw, rh] = O[o], w = rw * S[s], h = rh * S[s], fits = w <= 277 && h <= 190, small = Math.max(w, h) < 60, X = 21, Y = 30, cw = 297 * K, chh = 210 * K, px = w * K, py = h * K, x = X + (cw - px) / 2, y = Y + (chh - py) / 2;
    $('sc-svg').innerHTML = `<rect width="380" height="300" rx="12" fill="#12151d"/><clipPath id="sc-c"><rect x="2" y="2" width="376" height="296" rx="12"/></clipPath>` + TK.rect(X, Y, cw, chh, '#f8fafc') + TK.path(TK.box(X + 11, Y + 11, cw - 23, chh - 23), '#94a3b8', 1.2) + `<g clip-path="url(#sc-c)">${fits ? '' : TK.rect(Math.max(-10, x), Math.max(-10, y), Math.min(400, px), Math.min(320, py), '#fb7185', 'opacity=".35"')}${shape[o](x, y, px, py)}</g>` + TK.text(190, 20, T.scA4, 15, '#cbd5e1');
    const up = S[s] > 1, d = Math.round(1 / S[s]), eq = v => up ? `${v} × ${S[s]} = <b>${TK.num(v * S[s])} mm</b>` : `${v} ÷ ${d} = <b>${TK.num(v / d)} mm</b>`;
    $('sc-sum').innerHTML = `${T.scReal(rw, rh)}<br>${T.scW} ${eq(rw)}<br>${T.scH} ${eq(rh)}`;
    const good = fits && !small; if (good) done.add(o);
    $('sc-fb').className = 's-fb ' + (good ? 'good' : 'bad'); $('sc-fb').innerHTML = !fits ? T.scBig : small ? T.scSmall : T.scOk(s) + (done.size === 4 ? ' ' + T.scAll : ' ' + T.scLeft(4 - done.size));
  }
  const seg = (id, l, get, set) => { $(id).innerHTML = l.map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === get()}">${n}</button>`).join(''); segOn($(id), v => { set(v); draw(); }); };
  seg('sc-o', T.scObj, () => o, v => { o = v; }); seg('sc-s', Object.keys(S).map(k => [k, k]), () => s, v => { s = v; }); draw();
})();

/* Explore 3: One Box, Two Ways. The front is 60 × 50 mm; the real depth is 60 mm. */
(function(){
  const $ = id => document.getElementById(id); let m = 'ob', c = true;
  function draw(){
    const d = +$('bx-d').value, vx = +$('bx-v').value, ob = m === 'ob', K = 2.1, w = 60 * K, h = 50 * K, x = ob ? 70 : 128, y = 160, vp = [vx, 44], F = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], far = 1 - 1 / (1 + d / 60 * .9), k = d * K * Math.SQRT1_2, B = F.map(q => ob ? [q[0] + k, q[1] - k] : [q[0] + (vp[0] - q[0]) * far, q[1] + (vp[1] - q[1]) * far]), P = a => a.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L');
    let s = '<rect width="380" height="300" rx="12" fill="#12151d"/>';
    const right = ob || vp[0] > x + w, left = !ob && vp[0] < x;
    if (c) s += F.slice(0, 3).concat(left ? [F[3]] : []).map(q => ob ? TK.line(q[0], q[1], q[0] + 105, q[1] - 105, 1.4, '#94a3b8') : TK.line(q[0], q[1], vp[0], vp[1], 1.4, '#94a3b8')).join('');
    if (c && !ob) s += TK.line(14, vp[1], 366, vp[1], 1.2, '#475569');
    s += `<path d="M${P([F[0], F[1], B[1], B[0]])}Z" fill="#e2b26f" stroke="#f1f5f9" stroke-width="3.5" stroke-linejoin="round"/>`;
    if (right) s += `<path d="M${P([F[1], F[2], B[2], B[1]])}Z" fill="#8a5a2b" stroke="#f1f5f9" stroke-width="3.5" stroke-linejoin="round"/>`;
    if (left) s += `<path d="M${P([F[0], F[3], B[3], B[0]])}Z" fill="#8a5a2b" stroke="#f1f5f9" stroke-width="3.5" stroke-linejoin="round"/>`;
    s += TK.rect(x, y, w, h, '#c08a4e', 'stroke="#f1f5f9" stroke-width="4.5" stroke-linejoin="round"') + (ob ? TK.path(`M${x + w + 2} ${y}h34M${x + w + 26} ${y}a26 26 0 0 0 -7.6 -18.4`, '#facc15', 2.5) + TK.text(x + w + 42, y + 6, '45°', 17, '#facc15', 'start') : TK.dot(vp[0], vp[1], 7, '#facc15') + TK.text(Math.max(78, Math.min(302, vp[0])), 26, T.bxVpN, 16, '#facc15'));
    $('bx-svg').innerHTML = s; $('bx-dl').textContent = T.bxD(d); $('bx-vw').style.display = ob ? 'none' : ''; $('bx-c').textContent = T.bxC(c); $('bx-c').setAttribute('aria-pressed', c);
    $('bx-fb').className = 's-fb ' + (ob && d === 30 ? 'good' : 'info'); $('bx-fb').innerHTML = ob ? (d > 40 ? T.bxDeep : d < 25 ? T.bxFlat : T.bxHalf) : left ? T.bxLeft : right ? T.bxRight : T.bxMid;
  }
  $('bx-m').innerHTML = T.bxMode.map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === m}">${n}</button>`).join(''); segOn($('bx-m'), v => { m = v; draw(); });
  ['bx-d', 'bx-v'].forEach(i => $(i).addEventListener('input', draw)); $('bx-c').addEventListener('click', () => { c = !c; draw(); }); draw();
})();
