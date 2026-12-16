/* Explore 1: Which Output Do We Need? */
(function(){
  const IT = [['lighthouse', 'l'], ['alarm', 's'], ['electric-gate', 'm'], ['heater', 'h'], ['traffic-light', 'l'], ['fan', 'm'], ['street-light', 'l'], ['hair-dryer', 'h'], ['bread-loaf', 's']];
  const card = document.getElementById('mt-card'), bins = document.querySelectorAll('#mt-bins .bin'), fb = document.getElementById('mt-fb'), next = document.getElementById('mt-next'), score = document.getElementById('mt-score'), prog = document.getElementById('mt-prog');
  let i = 0, pts = 0, locked = false;
  function show(){
    locked = false; prog.style.width = (i / IT.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; bins.forEach(b => { b.disabled = i >= IT.length; b.classList.remove('right', 'wrong'); });
    if (i >= IT.length) { card.innerHTML = ''; fb.innerHTML = `<b>${T.mtEnd(pts, IT.length)}</b> ${T.mtTip}`; next.textContent = T.again; next.disabled = false; return; }
    card.innerHTML = `<div class="e" aria-hidden="true" style="font-weight:900;color:#64748b">?</div><div class="n" style="font-size:22px;line-height:1.35">${T.mtP[i]}</div>`; fb.innerHTML = T.mtAsk; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= IT.length) return; locked = true; const a = IT[i][1], ok = b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    card.querySelector('.e').innerHTML = STK(IT[i][0]); fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.mtW[i]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= IT.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();

/* Explore 2: Steady Hand */
(function(){
  const svg = document.getElementById('sh-svg'), fb = document.getElementById('sh-fb'), score = document.getElementById('sh-score');
  const X0 = 60, X1 = 460, wy = x => { const t = (x - X0) / (X1 - X0); return 116 + 46 * Math.sin(t * Math.PI * 3) * Math.min(1, t * 5, (1 - t) * 5) ; };
  const PTS = []; for (let x = X0; x <= X1; x += 4) PTS.push([x, wy(x)]);
  const D = 'M' + PTS.map(p => p[0] + ' ' + p[1].toFixed(1)).join('L');
  let r = 21, x, y, n, touch, done, drag = null;
  const near = () => Math.min(...PTS.map(p => Math.hypot(p[0] - x, p[1] - y)));
  function start(){ x = X0 + 14; y = wy(x); n = 0; touch = done = false; drag = null; fb.className = 's-fb info'; fb.innerHTML = T.shStart; draw(); }
  function to(nx, ny){
    if (done) return; const dist = Math.hypot(nx - x, ny - y), k = Math.max(1, Math.ceil(dist / 4)), ox = x, oy = y;
    for (let j = 1; j <= k && !done; j++) {
      x = Math.max(X0 + 4, Math.min(X1, ox + (nx - ox) * j / k)); y = Math.max(40, Math.min(205, oy + (ny - oy) * j / k));
      // the ring stays threaded on the wire: it can press against it, but not jump off
      const w = near(); if (w > r - 2) { const c = wy(x); y = c + Math.sign(y - c) * Math.min(Math.abs(y - c), r + 1); }
      const t = near() > r - 5; if (t && !touch) n++; if (t !== touch) { touch = t; fb.className = 's-fb ' + (t ? 'bad' : 'info'); fb.innerHTML = t ? T.shTouch : T.shClear; }
      if (x >= X1 - 8) { done = true; touch = false; drag = null; fb.className = 's-fb good'; fb.innerHTML = T.shDone(n); }
    }
    draw();
  }
  const pt = e => { const b = svg.getBoundingClientRect(); return [(e.clientX - b.left) * 520 / b.width, (e.clientY - b.top) * 300 / b.height]; };
  svg.addEventListener('pointerdown', e => { const [a, b] = pt(e); if (!done && Math.hypot(a - x, b - y) < 60) { drag = [a - x, b - y]; try { svg.setPointerCapture(e.pointerId); } catch (_) {} } });
  svg.addEventListener('pointermove', e => { if (!drag) return; const [a, b] = pt(e); to(a - drag[0], b - drag[1]); });
  ['pointerup', 'pointercancel'].forEach(t => svg.addEventListener(t, () => { drag = null; }));
  svg.addEventListener('keydown', e => { const k = { ArrowRight: [5, 0], ArrowLeft: [-5, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key]; if (!k) return; e.preventDefault(); to(x + k[0], y + k[1]); });
  segOn(document.getElementById('sh-size'), v => { r = +v; start(); }); document.getElementById('sh-reset').addEventListener('click', start);
  function draw(){
    const on = touch, W = on ? '#f87171' : '#ef4444', L = (d, c) => `<path d="${d}" stroke="${c || W}" stroke-width="4.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
    let s = '<rect width="520" height="300" rx="12" fill="#14171d"/><rect x="30" y="222" width="460" height="16" rx="4" fill="#a16207"/>';
    // circuit under the board: bent wire, cell, bulb, buzzer, and a loose lead to the ring
    s += L(`M${X0} 222V266H150`) + L('M206 266H262') + L('M290 266H352') + `<path d="M400 266H480C560 266 ${x + 110} 208 ${x} ${y + r + 28}" stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="150" y="252" width="50" height="28" rx="4" fill="#15803d" stroke="#e2e8f0" stroke-width="1.5"/><rect x="186" y="252" width="13" height="28" fill="#d4a017"/><rect x="200" y="260" width="6" height="12" fill="#e2e8f0"/><text x="192" y="271" font-size="14" font-weight="900" text-anchor="middle" fill="#14171d">+</text><text x="162" y="272" font-size="16" font-weight="900" text-anchor="middle" fill="#fff">−</text>`;
    s += (on ? '<circle cx="276" cy="264" r="30" fill="#fde047" opacity=".3"/>' : '') + `<circle cx="276" cy="264" r="15" fill="${on ? '#facc15' : '#293241'}" stroke="#e2e8f0" stroke-width="2"/><path d="M270 272v-10q3-6 6 0 3-6 6 0v10" stroke="${on ? '#b45309' : '#cbd5e1'}" stroke-width="2" fill="none"/>`;
    s += '<rect x="352" y="246" width="48" height="38" rx="9" fill="#334155" stroke="#e2e8f0" stroke-width="2"/><circle cx="376" cy="265" r="10" fill="#0f172a"/><circle cx="376" cy="265" r="3.5" fill="#94a3b8"/>' + (on ? '<path d="M344 252q-7 13 0 26M335 248q-10 17 0 34M408 252q7 13 0 26M417 248q10 17 0 34" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round"/>' : '');
    // bent wire with insulating ends
    s += L(`M${X0} 222V116`, '#d97706') + `<path d="${D}" stroke="#d97706" stroke-width="5" fill="none" stroke-linejoin="round"/>` + L(`M${X1} 116V222`, '#d97706') + `<rect x="${X1 - 6}" y="110" width="12" height="112" rx="5" fill="#4ade80" opacity=".85"/>`;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${on ? '#fde047' : '#e2e8f0'}" stroke-width="5"/><path d="M${x} ${y + r + 2}v26" stroke="#38bdf8" stroke-width="9" stroke-linecap="round"/>`;
    svg.innerHTML = s; score.textContent = T.shScore(n);
  }
  start();
})();

/* Explore 3: The Design Desk */
(function(){
  const OPT = { src: ['one', 'wall', 'two'], out: ['motor', 'bulb', 'buzzer'], sw: ['none', 'press', 'onoff'] }, BEST = { light: ['two', 'bulb', 'onoff'], bell: ['one', 'buzzer', 'press'], fan: ['two', 'motor', 'onoff'] };
  const svg = document.getElementById('ds-svg'), fb = document.getElementById('ds-fb'), checks = document.getElementById('ds-checks'), jobs = document.getElementById('ds-job');
  let job = 'light', v, tested, tick = 0; const done = new Set();
  const seg = (el, ks, txt) => { el.innerHTML = ks.map((k, i) => `<button type="button" data-v="${k}" aria-pressed="${i === 0}">${txt[k]}</button>`).join(''); };
  seg(jobs, Object.keys(T.dsJ), T.dsJ); segOn(jobs, k => { job = k; reset(); });
  Object.keys(OPT).forEach(p => { const el = document.getElementById('ds-' + p); seg(el, OPT[p], T.dsO); segOn(el, k => { v[p] = k; tested = false; info(); draw(); }); });
  const info = () => { fb.className = 's-fb info'; fb.innerHTML = T.dsStart; };
  function reset(){ v = { src: OPT.src[0], out: OPT.out[0], sw: OPT.sw[0] }; Object.keys(OPT).forEach(p => document.querySelectorAll(`#ds-${p} button`).forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0)))); tested = false; info(); draw(); }
  const res = () => { const b = BEST[job]; return [v.src !== 'wall', v.out === b[1], v.src === b[0], v.sw === b[2]]; };
  document.getElementById('ds-go').addEventListener('click', () => {
    tested = true; const bad = res().filter(x => !x).length; if (!bad) done.add(job);
    fb.className = 's-fb ' + (bad ? 'bad' : 'good'); fb.innerHTML = (bad ? T.dsBad(bad) : T.dsOk) + (v.src === 'wall' ? T.dsWall : '') + (!bad && done.size === 3 ? T.dsAll : ''); draw();
  });
  const dev = (x, y, on) => v.out === 'bulb' ? (on ? `<circle cx="${x}" cy="${y}" r="${v.src === 'two' ? 40 : 26}" fill="#fde047" opacity=".35"/>` : '') + `<circle cx="${x}" cy="${y}" r="13" fill="${on ? '#facc15' : '#475569'}" stroke="#f8fafc" stroke-width="2"/><path d="M${x - 5} ${y + 8}v-9q2.500-5 5 0 2.500-5 5 0v9" stroke="${on ? '#b45309' : '#e2e8f0'}" stroke-width="1.8" fill="none"/>`
    : v.out === 'buzzer' ? `<rect x="${x - 15}" y="${y - 13}" width="30" height="26" rx="6" fill="#334155" stroke="#f8fafc" stroke-width="2"/><circle cx="${x}" cy="${y}" r="6" fill="#0f172a"/>` + (on ? `<path d="M${x - 22} ${y - 9}q-6 9 0 18M${x + 22} ${y - 9}q6 9 0 18M${x - 30} ${y - 13}q-8 13 0 26M${x + 30} ${y - 13}q8 13 0 26" stroke="#ca8a04" stroke-width="3" fill="none" stroke-linecap="round"/>` : '')
    : `<g transform="rotate(${on ? tick * (v.src === 'two' ? 37 : 13) : 0} ${x} ${y})">${[0, 120, 240].map(a => `<ellipse cx="${x}" cy="${y - 15}" rx="6" ry="13" fill="#0ea5e9" stroke="#e0f2fe" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="5" fill="#e2e8f0"/>`;
  const SC = {
    light: ['<path d="M0 190q40-14 80 0t80 0 80 0 80 0v60H0z" fill="#0e7490"/><path d="M96 206l20-26h96l22 26z" fill="#57534e"/><path d="M132 182l10-104h40l10 104z" fill="#f8fafc"/><path d="M134.600 156l2.600-26h49.600l2.600 26zM139.500 104l2.500-26h40l2.500 26z" fill="#dc2626"/><rect x="136" y="70" width="52" height="8" fill="#334155"/><path d="M144 70V36h36v34" fill="#1e293b" stroke="#cbd5e1" stroke-width="2"/><path d="M138 36l24-20 24 20z" fill="#dc2626"/>', 162, 54, 152, 160],
    bell: ['<rect y="196" width="320" height="54" fill="#3f6212"/><rect x="70" y="92" width="180" height="106" fill="#fcd9a8"/><path d="M54 94L160 28l106 66z" fill="#b45309"/><rect x="138" y="126" width="46" height="72" fill="#7c2d12"/><circle cx="176" cy="164" r="3" fill="#fde047"/><rect x="90" y="118" width="32" height="32" fill="#bae6fd" stroke="#fff" stroke-width="3"/>', 218, 124, 198, 166],
    fan: ['<rect y="196" width="320" height="54" fill="#57493a"/><rect x="150" y="104" width="20" height="78" fill="#94a3b8"/><path d="M112 198q0-20 22-20h52q22 0 22 20z" fill="#64748b"/><circle cx="160" cy="84" r="40" fill="#1e293b" stroke="#cbd5e1" stroke-width="4"/>', 160, 84, 160, 188] };
  function draw(){
    const on = tested && v.src !== 'wall', [bg, x, y, sx, sy] = SC[job], R = res();
    let s = `<rect width="320" height="250" rx="12" fill="${job === 'light' ? '#172554' : '#1e293b'}"/>` + bg + dev(x, y, on);
    if (v.sw !== 'none') s += v.sw === 'press' ? `<rect x="${sx - 9}" y="${sy - 9}" width="18" height="18" rx="4" fill="#e2e8f0"/><circle cx="${sx}" cy="${sy}" r="${on ? 4.500 : 6}" fill="#dc2626"/>` : `<rect x="${sx - 13}" y="${sy - 8}" width="26" height="16" rx="8" fill="${on ? '#22c55e' : '#94a3b8'}" stroke="#fff" stroke-width="1.500"/><circle cx="${on ? sx + 5 : sx - 5}" cy="${sy}" r="6" fill="#fff"/>`;
    const cell = k => `<g transform="translate(${118 + k * 46} 216)"><rect width="44" height="24" rx="4" fill="#15803d" stroke="#e2e8f0" stroke-width="1.500"/><rect x="31" width="12" height="24" fill="#d4a017"/><rect x="44" y="7" width="5" height="10" fill="#e2e8f0"/><text x="37" y="17" font-size="13" font-weight="900" text-anchor="middle" fill="#14171d">+</text><text x="10" y="17" font-size="15" font-weight="900" text-anchor="middle" fill="#fff">−</text></g>`;
    s += v.src === 'wall' ? '<rect x="136" y="208" width="48" height="36" rx="5" fill="#f1f5f9" stroke="#dc2626" stroke-width="3"/><circle cx="160" cy="218" r="4" fill="#334155"/><circle cx="150" cy="232" r="3.500" fill="#334155"/><circle cx="170" cy="232" r="3.500" fill="#334155"/>' + (tested ? '<path d="M214 206l-12 18h10l-6 18 18-24h-10l8-12z" fill="#fde047" stroke="#b91c1c" stroke-width="1.500"/>' : '') : v.src === 'two' ? cell(0) + cell(1) : `<g transform="translate(22 0)">${cell(0)}</g>`;
    svg.innerHTML = s;
    checks.innerHTML = T.dsSpec[job].map((t, i) => `<div class="${tested ? (R[i] ? 'y' : 'x') : ''}"><span>${t}</span><span>${tested ? (R[i] ? '✓' : '✗') : '?'}</span></div>`).join('');
    document.getElementById('ds-score').textContent = T.dsScore(done.size);
  }
  setInterval(() => { if (tested && v.out === 'motor' && v.src !== 'wall' && !document.hidden && svg.getClientRects().length) { tick++; draw(); } }, 80);
  reset();
})();
