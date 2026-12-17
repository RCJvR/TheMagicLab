/* Explore 1: Follow the Energy */
(function(){
  const $ = id => document.getElementById(id), K = Object.keys(T.cnS), done = {}; let k = K[0], n = 0, order = [];
  const say = (c, h) => { $('cn-fb').className = 's-fb ' + c; $('cn-fb').innerHTML = h; };
  $('cn-s').innerHTML = K.map(x => `<button type="button" data-v="${x}" aria-pressed="${x === k}">${T.cnS[x][0]}</button>`).join('');
  function draw(){
    const [name, kind, st] = T.cnS[k]; $('cn-name').textContent = `${name} · ${kind}`;
    $('cn-out').innerHTML = st.slice(0, n).map(t => `<div>${t}</div>`).join('');
    $('cn-in').innerHTML = order.filter(i => i >= n).map(i => `<button class="btn ghost" type="button" data-v="${i}">${st[i]}</button>`).join('');
    $('cn-n').textContent = T.cnN(Object.keys(done).length, K.length);
  }
  function load(x){ k = x; n = 0; const st = T.cnS[k][2]; do order = G7.mix(st.map((_, i) => i)); while (order.every((v, i) => v === i)); say('info', T.cnStart); draw(); }
  $('cn-in').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (+b.dataset.v !== n) return say('bad', `<b>${T.notQuite}</b> ${T.cnBad}`);
    n++; if (n === T.cnS[k][2].length) { done[k] = 1; say('good', T.cnDone(T.cnS[k][1]) + (Object.keys(done).length === K.length ? ' ' + T.cnAll : '')); } else say('good', T.cnOk);
    draw();
  });
  segOn($('cn-s'), load); load(k);
})();

/* Explore 2: Cell, Switch and Motor */
(function(){
  const $ = id => document.getElementById(id), K = ['bulb', 'buz', 'mot']; let d = 'bulb', on = false;
  $('ci-d').innerHTML = K.map(x => `<button type="button" data-v="${x}" aria-pressed="${x === d}">${T.ciD[x]}</button>`).join('');
  function draw(){
    const w = on ? '#facc15' : '#64748b';
    let s = `<rect width="320" height="240" rx="12" fill="#12151d"/><path d="M110 200H50V60H120M200 60H270V${d === 'mot' ? 96 : 100}M270 ${d === 'mot' ? 160 : 156}V200H190" stroke="${w}" stroke-width="5" fill="none" stroke-linejoin="round"/>`;
    s += `<rect x="110" y="180" width="80" height="40" rx="5" fill="#1f2937" stroke="#cbd5e1" stroke-width="2.5"/><rect x="158" y="181" width="31" height="38" fill="#d97706"/><rect x="190" y="191" width="8" height="18" fill="#cbd5e1"/><text x="130" y="208" font-size="24" font-weight="900" fill="#fff" text-anchor="middle">−</text><text x="174" y="208" font-size="24" font-weight="900" fill="#fff" text-anchor="middle">+</text>`;
    s += `<circle cx="120" cy="60" r="7" fill="#e2e8f0"/><circle cx="200" cy="60" r="7" fill="#e2e8f0"/><path d="M120 60L${on ? '200 60' : '186 22'}" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>`;
    if (on) s += [[50, 130, 90], [70, 60, 180], [240, 60, 180], [270, 180, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('');
    if (d === 'bulb') s += (on ? '<circle cx="270" cy="128" r="46" fill="#fde047" opacity=".25"/>' : '') + `<circle cx="270" cy="128" r="28" fill="${on ? '#fde047' : '#1e293b'}" stroke="#e2e8f0" stroke-width="3"/><path d="M258 140L263 118L270 134L277 118L282 140" stroke="${on ? '#b45309' : '#94a3b8'}" stroke-width="3" fill="none"/>`;
    if (d === 'buz') s += `<rect x="242" y="102" width="56" height="52" rx="10" fill="#334155" stroke="#e2e8f0" stroke-width="3"/><circle cx="270" cy="128" r="15" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><circle cx="270" cy="128" r="4" fill="#94a3b8"/>` + (on ? '<path d="M232 112Q222 128 232 144M222 104Q208 128 222 152M308 116Q314 128 308 140" stroke="#7dd3fc" stroke-width="4" fill="none" stroke-linecap="round"/>' : '');
    if (d === 'mot') s += `<rect x="246" y="98" width="48" height="62" rx="8" fill="#475569" stroke="#e2e8f0" stroke-width="3"/><path d="M246 129H222" stroke="#cbd5e1" stroke-width="6"/>` + (on ? '<ellipse cx="218" cy="129" rx="12" ry="46" fill="#7dd3fc" opacity=".45"/><path d="M196 100H168M196 129H156M196 158H168M176 92L168 100L176 108M164 121L156 129L164 137M176 150L168 158L176 166" stroke="#7dd3fc" stroke-width="4" fill="none" stroke-linecap="round"/>' : '<path d="M218 129Q206 108 218 84Q230 108 218 129ZM218 129Q206 150 218 174Q230 150 218 129Z" fill="#7dd3fc" stroke="#e0f2fe" stroke-width="2"/>') + '<circle cx="218" cy="129" r="6" fill="#e2e8f0"/>';
    $('ci-svg').innerHTML = s; $('ci-sw').textContent = T.ciSw(on); $('ci-ch').innerHTML = (on ? T.ciCh[d] : T.ciOff).map(t => `<div>${t}</div>`).join('');
    $('ci-fb').className = 's-fb ' + (on ? 'good' : 'info'); $('ci-fb').innerHTML = on ? T.ciFb[d] : T.ciOffFb;
  }
  $('ci-sw').addEventListener('click', () => { on = !on; draw(); }); segOn($('ci-d'), v => { d = v; draw(); }); draw();
})();

/* Explore 3: The Energy Accountant */
(function(){
  const $ = id => document.getElementById(id), C = T.baC, COL = ['#38bdf8', '#a78bfa']; let i = 0, pts = 0, ok = false;
  const say = (c, h) => { $('ba-fb').className = 's-fb ' + c; $('ba-fb').innerHTML = h; };
  const known = () => C[i][2].reduce((a, x) => a + x[1], 0);
  function draw(){
    const c = C[i], v = +$('ba-s').value, tot = known() + v, X = 20, W = 2.4;
    $('ba-name').textContent = c[0]; $('ba-q').textContent = c[1]; $('ba-l').textContent = T.baL(c[3][0].toUpperCase() + c[3].slice(1), v);
    let s = `<rect width="340" height="270" rx="12" fill="#12151d"/><text x="${X}" y="28" font-size="16" font-weight="800" fill="#fde047">${T.baIn}</text><rect x="${X}" y="38" width="${100 * W}" height="42" rx="4" fill="#facc15"/><text x="${X}" y="114" font-size="16" font-weight="800" fill="#e2e8f0">${T.baOut}: ${tot} J</text>`, x = X;
    const parts = [...c[2].map((p, k) => [p[0], p[1], COL[k]]), [ok ? c[3] : '?', v, '#fb7185']];
    parts.forEach(p => { const w = Math.min(p[1] * W, 318 - x + 2); if (w > 0) s += `<rect x="${x}" y="124" width="${w}" height="42" fill="${p[2]}"/>`; x += w; });
    s += `<path d="M${X + 100 * W} 32V178" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4"/>`;
    if (tot < 100) s += `<rect x="${x + 1}" y="125" width="${(100 - tot) * W - 2}" height="40" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>`;
    parts.forEach((p, k) => { s += `<rect x="${X}" y="${190 + k * 25}" width="15" height="15" rx="3" fill="${p[2]}"/><text x="${X + 24}" y="${203 + k * 25}" font-size="15" font-weight="700" fill="#f1f5f9">${p[0]}: ${p[1]} J</text>`; });
    $('ba-svg').innerHTML = s; $('ba-s').disabled = $('ba-go').disabled = ok; $('ba-next').disabled = !ok; $('ba-next').textContent = ok && i === C.length - 1 ? T.again : T.next; $('ba-n').textContent = T.baN(pts, C.length);
  }
  function load(){ ok = false; $('ba-s').value = 0; say('info', T.baLo(known())); draw(); }
  $('ba-s').addEventListener('input', draw);
  $('ba-go').addEventListener('click', () => { if (ok) return; const t = known() + +$('ba-s').value; if (t < 100) return say('bad', T.baLo(t)); if (t > 100) return say('bad', T.baHi(t)); ok = true; pts++; say('good', `<b>${T.right}</b> ${C[i][4]}` + (i === C.length - 1 ? ' ' + T.baEnd : '')); draw(); });
  $('ba-next').addEventListener('click', () => { if (!ok) return; if (i === C.length - 1) { i = 0; pts = 0; } else i++; load(); }); load();
})();
