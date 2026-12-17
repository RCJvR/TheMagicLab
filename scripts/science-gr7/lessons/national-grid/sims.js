/* Explore 1: From Source to Socket */
(function(){
  const $ = id => document.getElementById(id), K = ['coal', 'nuc', 'hyd', 'wind'], seen = {}; let k = 'coal', i = 0;
  $('gr-s').innerHTML = K.map(x => `<button type="button" data-v="${x}" aria-pressed="${x === k}">${T.grS[x]}</button>`).join('');
  const X = [56, 152, 232, 312, 390];
  function src(){
    if (k === 'coal') return '<rect x="16" y="130" width="62" height="70" fill="#64748b" stroke="#e2e8f0" stroke-width="2.5"/><rect x="24" y="80" width="13" height="52" fill="#94a3b8" stroke="#e2e8f0" stroke-width="2"/><path d="M30 74Q18 64 30 56Q44 48 34 36" stroke="#cbd5e1" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M40 192Q34 172 47 158Q62 172 56 192Z" fill="#fb923c"/><path d="M8 200L20 186L32 200Z" fill="#1f2937" stroke="#94a3b8" stroke-width="2"/>';
    if (k === 'nuc') return '<path d="M18 200V142A31 31 0 0 1 80 142V200Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="2.5"/><g transform="translate(49 160)"><circle r="20" fill="#facc15"/><circle r="4" fill="#111"/>' + [0, 120, 240].map(a => `<path transform="rotate(${a})" d="M-3.5 -6.5L-8.5 -15A17 17 0 0 1 8.5 -15L3.5 -6.5A7 7 0 0 0 -3.5 -6.5Z" fill="#111"/>`).join('') + '</g>';
    if (k === 'hyd') return '<path d="M8 92H56V200H8Z" fill="#0ea5e9"/><path d="M8 92Q20 86 32 92T56 92" stroke="#e0f2fe" stroke-width="3" fill="none"/><path d="M56 82H68L84 200H56Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/><path d="M52 130L106 178" stroke="#7dd3fc" stroke-width="11"/>';
    return '<path d="M6 90H58Q72 90 72 79Q72 70 63 70M6 118H74Q90 118 90 130Q90 141 78 141M6 146H48Q60 146 60 157" stroke="#7dd3fc" stroke-width="6" fill="none" stroke-linecap="round"/>';
  }
  function draw(){
    const on = n => n <= i, c = n => on(n) ? '#facc15' : '#475569', S = n => on(n) ? '#fde047' : '#e2e8f0';
    let s = '<rect width="440" height="280" rx="12" fill="#12263d"/><path d="M0 200H440V268Q440 280 428 280H12Q0 280 0 268Z" fill="#33502a"/>' + src();
    if (k === 'coal' || k === 'nuc') s += `<path d="M80 168H122" stroke="${on(1) ? '#f8fafc' : '#475569'}" stroke-width="9" stroke-dasharray="${on(1) ? '7 4' : 'none'}"/>`;
    if (k === 'wind') s += `<path d="M149 110H155L160 200H144Z" fill="#cbd5e1"/><g transform="translate(152 106)" fill="#f8fafc" stroke="${S(1)}" stroke-width="2">` + [0, 120, 240].map(a => `<path transform="rotate(${a + 15})" d="M0 0Q-8 -24 0 -56Q7 -24 0 0Z"/>`).join('') + `</g><circle cx="152" cy="106" r="5" fill="#64748b"/><path d="M155 106H206V150" stroke="${c(2)}" stroke-width="5" fill="none"/>`;
    else s += `<g transform="translate(152 168)"><circle r="31" fill="#1e293b" stroke="${S(1)}" stroke-width="3"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path transform="rotate(${a})" d="M-2 -7L-7 -27H5L4 -7Z" fill="${on(1) ? '#7dd3fc' : '#94a3b8'}"/>`).join('') + `<circle r="7" fill="#e2e8f0"/></g><path d="M183 168H206" stroke="${on(2) ? '#f8fafc' : '#94a3b8'}" stroke-width="7"/>`;
    s += `<rect x="206" y="148" width="54" height="42" rx="6" fill="#334155" stroke="${S(2)}" stroke-width="3"/><circle cx="233" cy="169" r="15" fill="#0f172a" stroke="${c(2)}" stroke-width="3"/><text x="233" y="175" font-size="17" font-weight="900" fill="${c(2) === '#475569' ? '#cbd5e1' : '#fde047'}" text-anchor="middle">G</text><path d="M212 190V200M254 190V200" stroke="#94a3b8" stroke-width="5"/>`;
    s += `<path d="M260 160Q276 120 290 104M290 104Q312 124 334 104M334 104Q350 130 370 150" stroke="${c(3)}" stroke-width="3.5" fill="none"/>` + [290, 334].map(x => `<path d="M${x - 13} 200L${x} 92L${x + 13} 200M${x - 14} 104H${x + 14}M${x - 9} 164L${x + 7} 138M${x + 9} 164L${x - 7} 138" stroke="#cbd5e1" stroke-width="3" fill="none"/>`).join('');
    s += `<path d="M362 154L394 126L426 154Z" fill="#b45309" stroke="${S(4)}" stroke-width="2.5" stroke-linejoin="round"/><rect x="368" y="154" width="52" height="46" fill="#e7d3b1" stroke="${S(4)}" stroke-width="2.5"/><rect x="375" y="163" width="16" height="15" fill="${on(4) ? '#fde047' : '#334155'}" stroke="#1f2937" stroke-width="2"/><rect x="399" y="168" width="14" height="32" fill="#7c4a21"/>`;
    const tx = [46, 146, 234, 318, 400]; T.grP.forEach((t, n) => { const up = n % 2; s += `<circle cx="${tx[n]}" cy="${up ? 252 : 220}" r="0"/><text x="${tx[n]}" y="${up ? 258 : 230}" font-size="15" font-weight="${n === i ? 900 : 700}" fill="${n === i ? '#fde047' : '#f1f5f9'}" text-anchor="middle">${t}</text>`; });
    $('gr-svg').innerHTML = s; $('gr-go').textContent = T.grGo(i); if (i === 4) seen[k] = 1;
    $('gr-fb').className = 's-fb ' + (i === 4 ? 'good' : 'info'); $('gr-fb').innerHTML = [T.gr0[k], T.gr1[k], T.gr2, T.gr3, T.gr4][i] + (k === 'wind' && i === 2 ? ' ' + T.grTop : '') + (i === 4 && Object.keys(seen).length === 4 ? ' ' + T.grAll : '');
  }
  $('gr-go').addEventListener('click', () => { i = (i + 1) % 5; draw(); }); segOn($('gr-s'), v => { k = v; i = 0; draw(); }); draw();
})();

/* Explore 2: Turn the Dynamo */
(function(){
  const $ = id => document.getElementById(id), sl = $('dy-s'); let a = 0, tm = null; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(){
    const v = +sl.value, b = v / 5, w = v ? '#facc15' : '#64748b', cx = 112, cy = 150;
    let s = '<rect width="340" height="250" rx="12" fill="#12151d"/>';
    s += `<path d="M112 82V40H262V92M112 218V236H262V172" stroke="${w}" stroke-width="4" fill="none"/>`;
    const coil = y => `<rect x="76" y="${y}" width="72" height="24" rx="4" fill="#3b2415"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${82 + i * 12} ${y}V${y + 24}" stroke="#e08a4f" stroke-width="6"/>`).join('');
    s += coil(74) + coil(202) + `<text x="66" y="92" font-size="14" font-weight="700" fill="#fdba74" text-anchor="end">${T.dyCoil}</text><text x="66" y="219" font-size="14" font-weight="700" fill="#fdba74" text-anchor="end">${T.dyCoil}</text>`;
    s += `<g transform="rotate(${a} ${cx} ${cy})"><rect x="${cx - 14}" y="${cy - 42}" width="28" height="42" fill="#ef4444"/><rect x="${cx - 14}" y="${cy}" width="28" height="42" fill="#3b82f6"/><text x="${cx}" y="${cy - 18}" font-size="18" font-weight="900" fill="#fff" text-anchor="middle">N</text><text x="${cx}" y="${cy + 30}" font-size="18" font-weight="900" fill="#fff" text-anchor="middle">S</text></g><text x="8" y="${cy + 5}" font-size="14" font-weight="700" fill="#e2e8f0">${T.dyMag}</text>`;
    s += `<g transform="translate(${cx} ${cy}) rotate(${a})"><path d="M0 0H34" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="0" r="8" fill="#a1743f" stroke="#f8fafc" stroke-width="2"/></g><circle cx="${cx}" cy="${cy}" r="6" fill="#f8fafc"/>`;
    if (v) s += `<circle cx="262" cy="128" r="${40 + b * 28}" fill="#fde047" opacity="${(.08 + b * .22).toFixed(2)}"/>`;
    s += `<circle cx="262" cy="126" r="30" fill="${v ? `rgb(${120 + b * 133},${100 + b * 124},${40 + b * 31})` : '#1e293b'}" stroke="#e2e8f0" stroke-width="3"/><path d="M248 138L255 114L262 132L269 114L276 138" stroke="${v ? '#7c2d12' : '#94a3b8'}" stroke-width="3" fill="none"/><rect x="250" y="155" width="24" height="18" rx="3" fill="#94a3b8"/>`;
    $('dy-svg').innerHTML = s;
  }
  function set(){
    const v = +sl.value; $('dy-l').textContent = T.dyL(v); $('dy-fb').textContent = T.dyFb[v]; clearInterval(tm); tm = null; draw();
    if (v && !calm) tm = setInterval(() => { if (!sl.offsetParent) return; a = (a + v * 7) % 360; draw(); }, 50);
  }
  sl.addEventListener('input', set); set();
})();

/* Explore 3: A Family Saves. [kWh now, kWh after the change] */
(function(){
  const $ = id => document.getElementById(id), D = { gey: [9, 5], hea: [8, 2], sto: [3, 1.5], lig: [1.5, .2], fri: [1.5, 1.5], sta: [1, .6] }, K = Object.keys(D), C = Object.keys(T.hmC), on = {};
  const dec = n => { const s = String(Math.round(n * 10) / 10); return document.documentElement.lang === 'af' ? s.replace('.', ',') : s; };
  $('hm-b').innerHTML = C.map(k => `<button class="btn ghost" type="button" data-v="${k}" aria-pressed="false">${T.hmC[k]}</button>`).join('');
  function draw(){
    const v = k => D[k][on[k] ? 1 : 0], tot = K.reduce((a, k) => a + v(k), 0), sv = 24 - tot;
    let s = `<rect width="340" height="290" rx="12" fill="#12151d"/><text x="12" y="24" font-size="14" font-weight="700" fill="#e2e8f0">${T.hmT}</text>`;
    K.forEach((k, i) => { const y = 38 + i * 41, w = v(k) * 18; s += `<text x="104" y="${y + 21}" font-size="14.5" font-weight="700" fill="#f1f5f9" text-anchor="end">${T.hmB[k]}</text><rect x="112" y="${y}" width="${D[k][0] * 18}" height="30" rx="4" fill="${on[k] ? '#14532d' : '#1f2937'}"/><rect x="112" y="${y}" width="${w}" height="30" rx="4" fill="${on[k] ? '#4ade80' : '#fb923c'}"/><text x="${118 + D[k][0] * 18}" y="${y + 21}" font-size="16" font-weight="900" fill="#fff">${dec(v(k))}</text>`; });
    $('hm-svg').innerHTML = s; $('hm-n').textContent = T.hmN(dec(tot));
    $('hm-b').querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', !!on[b.dataset.v]); b.textContent = (on[b.dataset.v] ? '✓ ' : '') + T.hmC[b.dataset.v]; });
    $('hm-fb').className = 's-fb ' + (tot < 12 ? 'good' : 'info');
    $('hm-fb').innerHTML = sv ? T.hmFb(dec(sv), Math.round(sv * 90)) + ' ' + (tot < 12 ? T.hmGoal + ' ' + T.hmTip : T.hmMore) + ' ' + T.hmNote : T.hmStart;
  }
  $('hm-b').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.v; if (on[k]) delete on[k]; else on[k] = 1; draw(); }); draw();
})();
