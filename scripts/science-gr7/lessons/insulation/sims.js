/* Explore 1: Hot Tea, Cold Ice Water. r = cooling rate per minute (model values in the usual order for these materials) */
(function(){
  const $ = id => document.getElementById(id), R = { none: .032, plas: .025, glass: .022, news: .015, wool: .0105, poly: .008 }, K = Object.keys(R), C = { none: '#fb7185', plas: '#fb923c', glass: '#fde047', news: '#4ade80', wool: '#38bdf8', poly: '#c084fc' };
  const S = { hot: 85, ice: 2 }, ROOM = 25; let d = 'hot', done = { hot: ['none'], ice: ['none'] };
  const at = (k, m) => ROOM + (S[d] - ROOM) * Math.exp(-R[k] * m);
  $('cu-m').innerHTML = K.map(k => `<button type="button" data-v="${k}" aria-pressed="false">${T.cuM[k]}</button>`).join('');
  function draw(){
    const X = m => 46 + m * 4.6, lo = 0, hi = d === 'hot' ? 90 : 30, Y = v => 208 - (v - lo) / (hi - lo) * 172, L = done[d], st = d === 'hot' ? 30 : 10;
    let s = `<rect width="340" height="260" rx="12" fill="#12151d"/><text x="10" y="20" font-size="13" font-weight="700" fill="#e2e8f0">${T.cuY}</text><text x="330" y="250" font-size="13" font-weight="700" fill="#e2e8f0" text-anchor="end">${T.cuX}</text>`;
    for (let v = 0; v <= hi; v += st) s += `<path d="M46 ${Y(v)}H326" stroke="#334155"/><text x="40" y="${Y(v) + 4}" font-size="12.5" fill="#cbd5e1" text-anchor="end">${v}</text>`;
    for (let m = 0; m <= 60; m += 15) s += `<text x="${X(m)}" y="226" font-size="12.5" fill="#cbd5e1" text-anchor="middle">${m}</text>`;
    s += `<path d="M46 ${Y(ROOM)}H326" stroke="#e2e8f0" stroke-dasharray="5 5"/><text x="52" y="${Y(ROOM) + (d === 'hot' ? 16 : -6)}" font-size="12.5" font-weight="700" fill="#e2e8f0">${T.cuRoom}</text>`;
    L.forEach(k => { let p = ''; for (let m = 0; m <= 60; m += 3) p += (m ? 'L' : 'M') + X(m).toFixed(1) + ' ' + Y(at(k, m)).toFixed(1); s += `<path d="${p}" fill="none" stroke="${C[k]}" stroke-width="3.5"/>`; });
    $('cu-svg').innerHTML = s;
    $('cu-body').innerHTML = L.map(k => `<tr><td><i data-ml-no-theme style="display:inline-block;width:13px;height:13px;border-radius:3px;margin-right:8px;background:${C[k]}"></i>${T.cuM[k]}</td><td>${Math.round(at(k, 60))} °C</td></tr>`).join('');
    $('cu-m').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', L.includes(b.dataset.v)));
    const all = L.length === K.length, best = L.reduce((a, k) => R[k] < R[a] ? k : a);
    $('cu-fb').className = 's-fb ' + (all ? 'good' : 'info');
    $('cu-fb').innerHTML = all ? T.cuAll + ' ' + (done.hot.length + done.ice.length === 2 * K.length ? T.cuBoth : T.cuSame) : L.length < 2 ? T.cuOne : T.cuMore(T.cuM[best]);
  }
  $('cu-m').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const L = done[d], i = L.indexOf(b.dataset.v); if (i < 0) L.push(b.dataset.v); else if (L.length > 1) L.splice(i, 1); draw(); });
  segOn($('cu-k'), v => { d = v; draw(); }); draw();
})();

/* Explore 2: Insulate a House. [share of the loss, share that remains after the improvement, price] */
(function(){
  const $ = id => document.getElementById(id), P = { roof: [35, 10, 3], wall: [25, 12, 5], gap: [15, 4, 1], win: [15, 9, 1], floor: [10, 7, 1] }, K = Object.keys(P); let on = {}, sea = 'w', msg = '';
  const cost = () => K.reduce((a, k) => a + (on[k] ? P[k][2] : 0), 0), v = k => P[k][on[k] ? 1 : 0];
  function draw(){
    const loss = K.reduce((a, k) => a + v(k), 0), w = sea === 'w', out = w ? 5 : 36, inn = Math.round(w ? 5 + 900 / loss : 36 - 700 / loss), c = w ? '#fb923c' : '#f87171';
    $('ho-b').innerHTML = K.map(k => `<button class="btn ghost" type="button" data-v="${k}" aria-pressed="${!!on[k]}">${on[k] ? '✓ ' : ''}${T.hoP[k]}: ${P[k][2]} ●</button>`).join(''); $('ho-c').textContent = T.hoC(6 - cost());
    let s = `<defs><marker id="hoa" viewBox="0 0 10 10" refX="3" refY="5" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker></defs><rect width="340" height="270" rx="12" fill="${w ? '#16233a' : '#134a63'}"/><rect y="226" width="340" height="44" fill="#3f5a2c"/><rect y="256" width="340" height="14" rx="6" fill="#3f5a2c"/>`;
    s += `<rect x="90" y="128" width="160" height="100" fill="#5b3a20" stroke="#f8fafc" stroke-width="${on.wall ? 10 : 4}"/><path d="M72 130L170 62L268 130Z" fill="#7f1d1d" stroke="#f8fafc" stroke-width="4" stroke-linejoin="round"/>`;
    if (on.roof) s += '<path d="M98 120Q108 108 118 120Q128 108 138 120Q148 108 158 120Q168 108 178 120Q188 108 198 120Q208 108 218 120Q228 108 240 120" stroke="#fbcfe8" stroke-width="7" fill="none" stroke-linecap="round"/>';
    s += `<rect x="182" y="150" width="42" height="36" fill="#bae6fd" stroke="#f8fafc" stroke-width="3"/>` + (on.win ? '<path d="M182 150H196Q192 168 196 186H182ZM224 150H210Q214 168 210 186H224Z" fill="#a855f7"/>' : '') + `<rect x="112" y="160" width="34" height="66" fill="#8b5a2b" stroke="#f8fafc" stroke-width="3"/><circle cx="139" cy="195" r="3" fill="#fde047"/>` + (on.gap ? '<path d="M110 225H148" stroke="#22c55e" stroke-width="6"/>' : '') + (on.floor ? '<path d="M152 223H244" stroke="#f472b6" stroke-width="7"/>' : '');
    // arrows run outwards in winter and inwards in summer
    const A = { roof: [170, 74, 170, 34], wall: [246, 206, 296, 206], win: [222, 166, 296, 152], gap: [112, 216, 46, 216], floor: [204, 222, 204, 246] };
    K.forEach(k => { const [x1, y1, x2, y2] = A[k], q = w ? [x1, y1, x2, y2] : [x2, y2, x1, y1]; s += `<path d="M${q[0]} ${q[1]}L${q[2]} ${q[3]}" stroke="${c}" stroke-width="${(2 + v(k) * .5).toFixed(1)}" marker-end="url(#hoa)"/>`; const [tx, ty] = { roof: [214, 46], wall: [310, 238], win: [308, 136], gap: [36, 196], floor: [238, 258] }[k]; s += `<text x="${tx}" y="${ty}" font-size="15" font-weight="900" fill="#fff" text-anchor="middle">${v(k)}%</text>`; });
    s += `<text x="12" y="26" font-size="15" font-weight="800" fill="#fff">${T.hoOut(out)}</text><text x="12" y="48" font-size="15" font-weight="800" fill="#fde047">${T.hoIn(inn)}</text>`;
    $('ho-svg').innerHTML = s;
    const f = $('ho-fb'), best = loss === 55; f.className = 's-fb ' + (msg ? 'bad' : best ? 'good' : 'info');
    f.innerHTML = msg || (cost() ? T.hoFb(loss, w) + ' ' + (best ? T.hoBest : T.hoPoor) + ' ' + T.hoNote : T.hoNone);
  }
  $('ho-b').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.v; msg = ''; if (on[k]) delete on[k]; else if (cost() + P[k][2] > 6) msg = T.hoBroke; else on[k] = 1; draw(); const n = $('ho-b').querySelector(`[data-v="${k}"]`); if (n) n.focus({ preventScroll: true }); });
  segOn($('ho-s'), v2 => { sea = v2; msg = ''; draw(); }); draw();
})();

/* Explore 3: The Solar Water Heater */
(function(){
  const $ = id => document.getElementById(id), A = [2, 0, 1, 0]; let i = 0, pts = 0, ok = false;
  const say = (c, h) => { $('sw-fb').className = 's-fb ' + c; $('sw-fb').innerHTML = h; };
  function art(){
    let s = '<defs><marker id="swr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fb7185"/></marker><marker id="swb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#7dd3fc"/></marker><linearGradient id="swt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs><rect width="340" height="290" rx="12" fill="#164e73"/>';
    s += '<path d="M0 272L340 118V278Q340 290 328 290H12Q0 290 0 278Z" fill="#7f1d1d"/><path d="M0 272L340 118" stroke="#fecaca" stroke-width="5"/>';
    s += '<circle cx="44" cy="44" r="24" fill="#fde047"/>' + [[70, 66, 104, 128], [62, 72, 82, 146], [78, 58, 134, 116]].map(a => `<path d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}" stroke="#fde047" stroke-width="4" stroke-dasharray="9 6"/>`).join('');
    // panel along the roof, with pipes
    s += '<g transform="translate(40 240) rotate(-24.4)"><rect x="0" y="-26" width="178" height="26" rx="3" fill="#0b0f19" stroke="#e2e8f0" stroke-width="2.5"/><path d="M8 -8H170M8 -18H170" stroke="#d97742" stroke-width="5" stroke-linecap="round"/></g>';
    s += '<path d="M196 150Q204 132 222 126" stroke="#fb7185" stroke-width="8" fill="none" marker-end="url(#swr)"/><path d="M304 126Q330 150 300 166Q200 214 84 262Q52 270 40 244" stroke="#7dd3fc" stroke-width="5" fill="none" stroke-dasharray="9 5"/>';
    s += '<rect x="216" y="52" width="106" height="80" rx="30" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/><rect x="230" y="66" width="78" height="52" rx="20" fill="url(#swt)" stroke="#f8fafc" stroke-width="2"/><path d="M252 108V82" stroke="#fff" stroke-width="4" marker-end="url(#swr)"/><path d="M286 80V104" stroke="#fff" stroke-width="4" marker-end="url(#swb)"/>';
    [[108, 92], [136, 200], [182, 122], [214, 46]].forEach(([x, y], k) => { const on = k === i; s += `<circle cx="${x}" cy="${y}" r="${on ? 17 : 13}" fill="${on ? '#f472b6' : '#0f172a'}" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="900" fill="${on ? '#0f172a' : '#fff'}" text-anchor="middle">${k + 1}</text>`; });
    $('sw-svg').innerHTML = s;
  }
  function load(){
    ok = false; art(); $('sw-q').textContent = T.swQ[i][0]; $('sw-o').innerHTML = T.swO.map((t, k) => `<button class="btn ghost" type="button" data-v="${k}">${t}</button>`).join('');
    $('sw-next').disabled = true; $('sw-next').textContent = T.next; $('sw-n').textContent = T.swN(pts, 4); say('info', T.swStart);
  }
  $('sw-o').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || ok) return; ok = true; const r = +b.dataset.v === A[i]; if (r) pts++;
    $('sw-o').querySelectorAll('button').forEach(x => { x.disabled = true; if (+x.dataset.v === A[i]) x.style.outline = '3px solid #4ade80'; else if (x === b) x.style.outline = '3px solid #fb7185'; });
    say(r ? 'good' : 'bad', `<b>${r ? T.right : T.notQuite}</b> ${T.swQ[i][1]}` + (i === 3 ? ' ' + T.swEnd : '')); $('sw-n').textContent = T.swN(pts, 4); $('sw-next').disabled = false; if (i === 3) $('sw-next').textContent = T.again;
  });
  $('sw-next').addEventListener('click', () => { if (!ok) return; if (i === 3) { i = 0; pts = 0; } else i++; load(); }); load();
})();
