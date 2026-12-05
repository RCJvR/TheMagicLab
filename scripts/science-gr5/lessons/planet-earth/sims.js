/* Explore 1: Around the Sun */
(function(){
  const svg = document.getElementById('or-svg'), fb = document.getElementById('or-fb'), dEl = document.getElementById('or-days'), yEl = document.getElementById('or-years'), tag = document.getElementById('or-tag'), play = document.getElementById('or-play');
  let day = 0, years = 0, timer = null;
  const C = [160, 160], R = 116;
  play.addEventListener('click', () => { if (timer) { stop(); return; } timer = setInterval(() => step(2), 60); play.textContent = T.pause; fb.className = 's-fb info'; fb.innerHTML = T.going; });
  document.getElementById('or-month').addEventListener('click', () => step(30));
  document.getElementById('or-reset').addEventListener('click', () => { stop(); day = 0; years = 0; fb.className = 's-fb info'; fb.innerHTML = T.s1start; draw(); });
  function stop(){ if (timer) clearInterval(timer); timer = null; play.textContent = T.play; }
  function step(n){
    day += n;
    if (day >= 365) { day -= 365; years++; fb.className = 's-fb good'; fb.innerHTML = T.yearDone(years); }
    draw();
  }
  function draw(){
    dEl.textContent = day; yEl.textContent = years;
    const m = Math.min(11, Math.floor(day / 30.42));
    tag.textContent = T.monthIs(T.months[m]);
    let s = '<rect width="320" height="320" rx="12" fill="#0b1020"/>';
    for (let k = 0; k < 40; k++) s += `<circle cx="${(k * 73) % 320}" cy="${(k * 41) % 320}" r="${k % 3 ? 0.8 : 1.4}" fill="#e2e8f0" opacity=".6"/>`;
    s += `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 6"/>`;
    T.months.forEach((mn, k) => { const a = -Math.PI / 2 - k / 12 * Math.PI * 2; s += `<text x="${C[0] + Math.cos(a) * (R + 22)}" y="${C[1] + Math.sin(a) * (R + 22) + 4}" font-size="10" font-weight="700" fill="${k === m ? '#fde047' : '#94a3b8'}" text-anchor="middle">${mn.slice(0, 3)}</text>`; });
    s += `<circle cx="${C[0]}" cy="${C[1]}" r="30" fill="#facc15"/><circle cx="${C[0]}" cy="${C[1]}" r="38" fill="#facc15" opacity=".18"/><text x="${C[0]}" y="${C[1] + 4}" font-size="11" font-weight="900" fill="#78350f" text-anchor="middle">${T.sun}</text>`;
    // path travelled this year
    const a = -Math.PI / 2 - day / 365 * Math.PI * 2;  // anticlockwise, as seen from above the North Pole
    if (day > 0) s += `<path d="M${C[0]} ${C[1] - R} A${R} ${R} 0 ${day > 182 ? 1 : 0} 0 ${C[0] + Math.cos(a) * R} ${C[1] + Math.sin(a) * R}" stroke="#60a5fa" stroke-width="3" fill="none"/>`;
    const ex = C[0] + Math.cos(a) * R, ey = C[1] + Math.sin(a) * R;
    s += `<circle cx="${ex}" cy="${ey}" r="12" fill="#2563eb"/><path d="M${ex - 6} ${ey - 4} q5 -5 9 0 q-2 6 -8 5Z M${ex + 2} ${ey + 3} q5 0 4 5 q-5 1 -6 -3Z" fill="#22c55e"/>`;
    // the lit half faces the Sun
    const sx = C[0] - ex, sy = C[1] - ey, ang = Math.atan2(sy, sx) * 180 / Math.PI;
    s += `<path d="M${ex} ${ey - 12} A12 12 0 0 0 ${ex} ${ey + 12}Z" fill="#000" opacity=".45" transform="rotate(${ang + 180} ${ex} ${ey})"/>`;
    s += `<text x="${ex}" y="${ey - 18}" font-size="10" font-weight="800" fill="#bfdbfe" text-anchor="middle">${T.earth}</text>`;
    svg.innerHTML = s;
  }
  fb.innerHTML = T.s1start; draw();
})();

/* Explore 2: Spin the Earth (seen from above the South Pole) */
(function(){
  const svg = document.getElementById('sp-svg'), fb = document.getElementById('sp-fb'), slider = document.getElementById('sp-hour'), tEl = document.getElementById('sp-time'), tag = document.getElementById('sp-tag'), play = document.getElementById('sp-play');
  let h = 12, timer = null;
  slider.addEventListener('input', () => { h = +slider.value; draw(); });
  play.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; play.textContent = T.spin; return; }
    play.textContent = T.pause;
    timer = setInterval(() => { h = (h + 0.25) % 24; slider.value = h; draw(); }, 60);
  });
  function part(t){ if (t < 5.5 || t >= 19) return 'night'; if (t < 7) return 'sunrise'; if (t < 11) return 'morning'; if (t < 13.5) return 'noon'; if (t < 17.5) return 'afternoon'; return 'sunset'; }
  function draw(){
    const hh = Math.floor(h % 24), mm = Math.round((h % 1) * 60);
    tEl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    const p = part(h % 24); tag.textContent = T.parts[p];
    fb.className = 's-fb ' + (p === 'night' ? 'info' : 'good'); fb.innerHTML = T.say[p];
    const C = [190, 150], R = 92;
    let s = '<rect width="320" height="300" rx="12" fill="#0b1020"/>';
    // sunlight from the left
    s += '<circle cx="-20" cy="150" r="60" fill="#facc15"/>';
    for (let k = 0; k < 5; k++) s += `<path d="M48 ${90 + k * 30} L86 ${90 + k * 30}" stroke="#fde047" stroke-width="2.5" marker-end="url(#ar)"/>`;
    s += '<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#fde047"/></marker></defs>';
    s += `<text x="16" y="34" font-size="12" font-weight="800" fill="#fde047">${T.sunlight}</text>`;
    // Earth disc with Antarctica at the centre, spinning clockwise in this view
    s += `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="#1d4ed8"/>`;
    s += `<circle cx="${C[0]}" cy="${C[1]}" r="26" fill="#f1f5f9" opacity=".9"/>`;
    const th = Math.PI + (h - 12) * Math.PI / 12;  // local noon when South Africa faces the Sun (on the left)
    const ax = C[0] + Math.cos(th) * R * 0.72, ay = C[1] + Math.sin(th) * R * 0.72;
    // a simple Africa-tip shape around the marker
    s += `<g transform="rotate(${th * 180 / Math.PI + 90} ${ax} ${ay})"><path d="M${ax - 18} ${ay + 16} Q${ax - 20} ${ay - 6} ${ax - 8} ${ay - 18} Q${ax + 6} ${ay - 22} ${ax + 16} ${ay - 8} Q${ax + 18} ${ay + 10} ${ax + 4} ${ay + 20}Z" fill="#65a30d"/></g>`;
    s += `<circle cx="${ax}" cy="${ay}" r="6" fill="#f97316" stroke="#fff" stroke-width="2"/>`;
    // night half (away from the Sun)
    s += `<path d="M${C[0]} ${C[1] - R} A${R} ${R} 0 0 1 ${C[0]} ${C[1] + R}Z" fill="#000" opacity=".55"/>`;
    s += `<text x="${C[0] + 46}" y="${C[1] + 4}" font-size="12" font-weight="800" fill="#cbd5e1" text-anchor="middle">${T.night}</text><text x="${C[0] - 52}" y="${C[1] - R + 22}" font-size="12" font-weight="800" fill="#fde68a" text-anchor="middle">${T.day}</text>`;
    s += `<path d="M${C[0] + R + 12} ${C[1] - 40} A50 50 0 0 1 ${C[0] + R + 12} ${C[1] + 40}" stroke="#94a3b8" stroke-width="2" fill="none" marker-end="url(#ar2)"/><defs><marker id="ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#94a3b8"/></marker></defs>`;
    s += `<text x="${ax}" y="${ay + (Math.sin(th) > 0 ? 22 : -12)}" font-size="11" font-weight="800" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#0b1020" stroke-width="3">${T.sa}</text>`;
    svg.innerHTML = s;
  }
  draw();
})();

/* Explore 3: Solar System Explorer */
(function(){
  // [key, colour, drawn radius]
  const P = [['mercury', '#a8a29e', 5], ['venus', '#fcd34d', 9], ['earth', '#3b82f6', 9.5], ['mars', '#ef4444', 7], ['jupiter', '#d6a46a', 24], ['saturn', '#e9c46a', 20], ['uranus', '#67e8f9', 14], ['neptune', '#3b5bdb', 14]];
  const svg = document.getElementById('ss-svg'), fb = document.getElementById('ss-fb'), chain = document.getElementById('ss-chain'), btns = document.getElementById('ss-btns'), score = document.getElementById('ss-score');
  let picked = [], order = [], hi = null;
  function reset(){ picked = []; do { order = P.map(p => p[0]).sort(() => Math.random() - 0.5); } while (order[0] === 'mercury'); fb.className = 's-fb info'; fb.innerHTML = T.s3start; render(); }
  function render(){
    let s = '<rect width="560" height="170" rx="12" fill="#0b1020"/><circle cx="-60" cy="85" r="110" fill="#facc15"/><text x="6" y="89" font-size="11" font-weight="900" fill="#78350f">' + T.sun + '</text>';
    P.forEach(([k, col, r], i) => {
      const x = 95 + i * 58;
      if (k === 'saturn') s += `<ellipse cx="${x}" cy="85" rx="${r + 12}" ry="5" fill="none" stroke="#fde68a" stroke-width="3"/>`;
      s += `<g data-p="${k}"><circle cx="${x}" cy="85" r="${Math.max(r, 12) + 6}" fill="transparent"/><circle cx="${x}" cy="85" r="${r}" fill="${col}" stroke="${hi === k ? '#fff' : 'none'}" stroke-width="2.5"/></g>`;
      const ly = i % 2 ? 85 + Math.max(r, 10) + 22 : 85 - Math.max(r, 10) - 12;
      s += `<text x="${x}" y="${ly}" font-size="15" font-weight="800" fill="${hi === k ? '#fde047' : '#cbd5e1'}" text-anchor="middle">${T.pn[k]}</text>`;
    });
    svg.innerHTML = s;
    chain.innerHTML = P.map((_, n) => `<div class="slot${picked[n] ? ' full' : ''}">${picked[n] ? `<i style="display:block;width:20px;height:20px;border-radius:50%;background:${P.find(p => p[0] === picked[n])[1]}"></i>${T.pn[picked[n]]}` : n + 1}</div>`).join('');
    btns.innerHTML = order.map(k => `<button type="button" data-k="${k}" ${picked.includes(k) ? 'disabled' : ''}><i style="width:14px;height:14px;background:${P.find(p => p[0] === k)[1]}"></i>${T.pn[k]}</button>`).join('');
    btns.querySelectorAll('button').forEach(b => b.addEventListener('click', () => pick(b.dataset.k)));
    score.textContent = T.placed(picked.length);
  }
  function pick(k){
    const want = P[picked.length][0];
    if (k !== want) { fb.className = 's-fb bad'; fb.innerHTML = T.wrongOrder(T.pn[k], picked.length + 1); return; }
    picked.push(k); hi = k;
    fb.className = 's-fb good'; fb.innerHTML = picked.length === 8 ? T.allDone : `<b>${picked.length}. ${T.pn[k]}:</b> ${T.fact[k]}`;
    render();
  }
  svg.addEventListener('click', e => { const g = e.target.closest('[data-p]'); if (!g) return; hi = g.dataset.p; fb.className = 's-fb info'; fb.innerHTML = `<b>${T.pn[hi]}:</b> ${T.fact[hi]}`; render(); });
  document.getElementById('ss-reset').addEventListener('click', reset);
  reset();
})();
