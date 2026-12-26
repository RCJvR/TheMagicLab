TK.fill();
/* Explore 1: Which Step? */
G7.sort('st-box', { deck: T.stI.map(([k, c, w]) => ({ k, n: c, w })), bins: T.stBins, n: 10, ask: T.stAsk, end: T.stEnd, tip: T.stTip }, T);
/* Explore 2: Specification or Constraint? */
G7.sort('sp-box', { deck: T.spI.map(([k, c, w]) => ({ k, n: c, w })), bins: T.spBins, ask: T.spAsk, end: T.spEnd, tip: T.spTip }, T);

/* Explore 3: A Chair for Grade R (price in rand and mass in kg for each material) */
(function(){
  const $ = id => document.getElementById(id), M = { wood: [280, 3.6, '#b9813f'], ply: [210, 2.4, '#dcb478'], plastic: [150, 1.7, '#38bdf8'], steel: [340, 4.4, '#94a3b8'] };
  let m = 'steel', e = 'sharp', tries = 0;
  const seg = (id, list, get, set) => { $(id).innerHTML = list.map(([k, l]) => `<button type="button" data-v="${k}" aria-pressed="${k === get()}">${l}</button>`).join(''); segOn($(id), v => { set(v); changed(); }); };
  function draw(){
    const h = +$('ch-h').value, k = 4, y0 = 268, sy = y0 - h * k, col = M[m][2], hip = [176, sy - 16], shin = 29 * k, R = e === 'round' ? 9 : 0;
    // the child is 110 cm tall: 29 cm from the floor to the back of the knee
    const knee = [hip[0] + 78, hip[1]], foot = Math.min(y0 - 6, knee[1] + shin), dx = Math.sqrt(Math.max(0, shin * shin - (foot - knee[1]) ** 2)), fx = knee[0] + dx;
    let s = TK.line(-70, y0, 370, y0, 4, '#475569');
    s += TK.rect(134, sy, 104, 11, col, `rx="${R}"`) + TK.rect(128, sy - 104, 11, 115, col, `rx="${R}"`) + TK.line(141, sy + 11, 134, y0, 9, col) + TK.line(230, sy + 11, 236, y0, 9, col);
    if (e === 'sharp') s += TK.path(`M238 ${sy}l10 -6M238 ${sy + 11}l11 5M128 ${sy - 104}l-8 -8`, '#fb7185', 3);
    s += TK.line(hip[0], hip[1], hip[0] - 6, hip[1] - 66, 30, '#f59e0b') + TK.dot(hip[0] - 4, hip[1] - 112, 25, '#8d5a34') + TK.path(`M${hip[0] - 29} ${hip[1] - 114}a25 25 0 0 1 50 0Z`, '#1f1410', 2, '#1f1410') + TK.line(hip[0] - 2, hip[1] - 54, hip[0] + 44, hip[1] - 22, 11, '#8d5a34') +
      TK.line(hip[0], hip[1], knee[0], knee[1], 20, '#3b82f6') + TK.line(knee[0], knee[1], fx, foot, 16, '#3b82f6') + TK.line(fx, foot, fx + 20, foot + 1, 11, '#f8fafc');
    if (foot < y0 - 10) s += TK.line(fx + 26, foot + 8, fx + 26, y0 - 3, 2.5, '#fb7185', '5 5');
    s += TK.line(52, sy, 52, y0, 2.5, '#facc15') + TK.line(42, sy, 62, sy, 2.5, '#facc15') + TK.line(42, y0, 62, y0, 2.5, '#facc15') + TK.rect(8, (sy + y0) / 2 - 17, 88, 33, '#12151d') + TK.text(52, (sy + y0) / 2 + 8, h + ' cm', 25, '#facc15');
    s = '<rect width="380" height="300" rx="12" fill="#12151d"/><g transform="translate(76 72) scale(.76)">' + s + '</g>';
    s += TK.text(362, 34, 'R' + M[m][0], 21, '#f1f5f9', 'end') + TK.text(362, 60, TK.num(M[m][1]) + ' kg', 19, '#cbd5e1', 'end');
    $('ch-svg').innerHTML = s; $('ch-hl').textContent = T.chH(h); $('ch-h').setAttribute('aria-valuetext', h + ' cm');
  }
  const list = r => { $('ch-list').innerHTML = T.chSpec.map((q, i) => `<li><b aria-hidden="true">${r ? (r[i] ? '✓' : '✗') : '·'}</b><span>${q}${r ? `<span class="vh-t">: ${r[i] ? T.chYes : T.chNo}</span>` : ''}</span></li>`).join(''); };
  function changed(){ draw(); list(); $('ch-fb').className = 's-fb info'; $('ch-fb').innerHTML = T.chStart; }
  $('ch-h').addEventListener('input', changed);
  $('ch-go').addEventListener('click', () => {
    const h = +$('ch-h').value, r = [h >= 26 && h <= 31, M[m][1] <= 3, M[m][0] <= 250, e === 'round'], why = []; tries++;
    if (h > 31) why.push(T.chHigh); if (h < 26) why.push(T.chLow); if (!r[1]) why.push(T.chHeavy); if (!r[2]) why.push(T.chDear); if (!r[3]) why.push(T.chSharp);
    list(r); $('ch-fb').className = 's-fb ' + (why.length ? 'bad' : 'good'); $('ch-fb').innerHTML = why.length ? why.join(' ') + ' ' + T.chAgain : T.chOk(tries, m);
  });
  seg('ch-m', T.chMat, () => m, v => { m = v; }); seg('ch-e', T.chEdge, () => e, v => { e = v; }); changed();
})();
