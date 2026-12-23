/* Explore 1: Fossil maker */
(function(){
  const svg = document.getElementById('mk-svg'), fb = document.getElementById('mk-fb'), prog = document.getElementById('mk-prog'), stepEl = document.getElementById('mk-step'), next = document.getElementById('mk-next'), back = document.getElementById('mk-back');
  let st = 0;
  next.addEventListener('click', () => { st = st < 4 ? st + 1 : 0; go(); });
  back.addEventListener('click', () => { if (st > 0) { st--; go(); } });
  function fishBody(x, y){
    return `<g stroke="#3d4f66" stroke-width="2" stroke-linejoin="round"><path d="M${x - 26} ${y - 14} Q${x - 14} ${y - 34} ${x + 12} ${y - 19}Z M${x - 24} ${y + 13} Q${x - 22} ${y + 28} ${x - 6} ${y + 18}Z M${x - 48} ${y} L${x - 74} ${y - 20} Q${x - 64} ${y} ${x - 74} ${y + 20}Z" fill="#d98b3f"/><path d="M${x - 52} ${y} Q${x - 14} ${y - 30} ${x + 24} ${y - 14} Q${x + 40} ${y - 6} ${x + 42} ${y + 2} Q${x + 34} ${y + 12} ${x + 18} ${y + 16} Q${x - 14} ${y + 26} ${x - 52} ${y}Z" fill="#8fb3cf"/></g><path d="M${x - 40} ${y + 4} Q${x - 8} ${y + 22} ${x + 30} ${y + 9} Q${x - 4} ${y + 13} ${x - 40} ${y + 4}Z" fill="#dceaf3"/><path d="M${x + 16} ${y - 14} Q${x + 8} ${y} ${x + 16} ${y + 14}" stroke="#3d4f66" stroke-width="2" fill="none"/><path d="M${x + 2} ${y + 2} q-14 2 -14 11 q12 0 14 -11Z" fill="#d98b3f"/>${[0, 1, 2, 3].map(k => `<path d="M${x - 34 + k * 10} ${y - 7} q5 5 0 10" stroke="#5f829d" stroke-width="1.6" fill="none"/>`).join('')}<path d="M${x + 22} ${y - 9} l6 6 m0 -6 l-6 6" stroke="#1f2937" stroke-width="2"/>`;
  }
  function fishSkel(x, y, col){
    let s = `<path d="M${x - 50} ${y} H${x + 22}" stroke="${col}" stroke-width="3"/>`;
    for (let k = 0; k < 8; k++) { const xx = x - 42 + k * 8; s += `<path d="M${xx} ${y} q3 -12 6 -15 M${xx} ${y} q3 12 6 15" stroke="${col}" stroke-width="2" fill="none"/>`; }
    s += `<path d="M${x + 20} ${y - 12} Q${x + 44} ${y - 8} ${x + 42} ${y} Q${x + 44} ${y + 8} ${x + 20} ${y + 12}Z" fill="none" stroke="${col}" stroke-width="2.5"/><circle cx="${x + 32}" cy="${y - 3}" r="3" fill="none" stroke="${col}" stroke-width="2"/>`;
    s += `<path d="M${x - 50} ${y} L${x - 68} ${y - 13} M${x - 50} ${y} L${x - 68} ${y + 13} M${x - 50} ${y} L${x - 66} ${y}" stroke="${col}" stroke-width="2"/>`;
    return s;
  }
  const LAY = ['#a1785a', '#d6c08f', '#8b6b4a', '#c2b59b'];
  function draw(){
    let s = '';
    if (st < 4) {
      s += '<defs><linearGradient id="mk-w" x2="0" y2="1"><stop offset="0" stop-color="#4aa8d8"/><stop offset=".7" stop-color="#0f5c8c"/></linearGradient></defs><rect width="520" height="260" rx="12" fill="url(#mk-w)"/><path d="M60 0 L130 0 L70 186 L-30 186Z M220 0 L262 0 L240 186 L170 186Z M390 0 L450 0 L470 186 L380 186Z" fill="#e0f2fe" opacity=".09"/>';
      for (const [x, h] of [[44, 58], [62, 42], [452, 66], [474, 46], [492, 30]]) s += `<path d="M${x} 190 q-10 -${h / 3} 0 -${h / 1.8} t0 -${h / 2.2}" stroke="#3f8f5a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      s += '<rect y="200" width="520" height="60" fill="#78716c"/><rect y="186" width="520" height="16" fill="#c2b59b"/>';
      if (st === 0) { s += fishBody(250, 120); s += '<path d="M250 150 v22" stroke="#e0f2fe" stroke-width="2" stroke-dasharray="4 4"/>'; }
      if (st === 1) s += fishSkel(260, 180, '#f8fafc');
      if (st >= 2) {
        s += `<rect y="${st === 2 ? 168 : 168}" width="520" height="${st === 2 ? 18 : 18}" fill="#a1785a"/>`;
        s += fishSkel(260, 180, st === 3 ? '#57534e' : '#f8fafc');
        if (st === 2) for (let k = 0; k < 22; k++) s += `<circle cx="${(k * 47) % 520}" cy="${100 + (k * 29) % 60}" r="2.2" fill="#d6c08f"/>`;
      }
      if (st === 3) {
        for (let i = 0; i < 4; i++) s += `<rect y="${168 - (i + 1) * 22}" width="520" height="22" fill="${LAY[i]}" stroke="#57534e" stroke-width="1"/>`;
        s += `<rect x="330" y="20" width="176" height="24" rx="6" fill="#0f172a" opacity=".85"/><text x="418" y="37" font-size="13" font-weight="800" fill="#fde68a" text-anchor="middle">${T.millions}</text>`;
      }
    } else {
      // land: the layers above have worn away and the fossil shows at the surface
      s += '<rect width="520" height="260" rx="12" fill="#bae6fd"/><circle cx="460" cy="44" r="22" fill="#facc15"/>';
      s += '<path d="M0 150 L120 150 L170 168 L520 168 L520 260 L0 260Z" fill="#c2b59b"/><path d="M0 150 L120 150 L170 168 L520 168" stroke="#78716c" stroke-width="2" fill="none"/>';
      s += '<rect y="200" width="520" height="60" fill="#78716c"/><path d="M0 186 H520" stroke="#a1785a" stroke-width="4"/>';
      s += fishSkel(300, 176, '#57534e');
      // brush and hammer
      s += '<path d="M380 120 L352 160" stroke="#92400e" stroke-width="6" stroke-linecap="round"/><path d="M348 158 l-10 14 l14 6 l6 -12Z" fill="#fde68a"/>';
      s += '<path d="M200 120 L230 160" stroke="#92400e" stroke-width="5" stroke-linecap="round"/><rect x="186" y="110" width="30" height="12" rx="3" fill="#64748b" transform="rotate(-37 201 116)"/>';
      s += `<rect x="16" y="20" width="230" height="24" rx="6" fill="#0f172a" opacity=".85"/><text x="131" y="37" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">${T.found}</text>`;
    }
    s += `<text x="16" y="248" font-size="13" font-weight="800" fill="#fff">${T.steps[st].name}</text>`;
    svg.innerHTML = s;
  }
  function go(){
    next.textContent = st === 4 ? T.again : T.next; back.disabled = st === 0;
    fb.className = 's-fb ' + (st === 4 ? 'good' : 'info'); fb.innerHTML = T.steps[st].say;
    prog.style.width = ((st + 1) / 5 * 100) + '%'; stepEl.textContent = T.stepOf(st + 1);
    draw();
  }
  go();
})();

/* Explore 2: Body or trace? */
(function(){
  const ALL = [['bone', 'b'], ['sharp-teeth', 'b'], ['snail-shell', 'b'], ['dry-leaf', 'b'], ['fish', 'b'], ['paw-prints', 't'], ['nest-eggs', 't'], ['earthworm', 't']];
  const card = document.getElementById('bt-card'), bins = document.querySelectorAll('#bt-bins .bin'), fb = document.getElementById('bt-fb'), prog = document.getElementById('bt-prog'), score = document.getElementById('bt-score'), next = document.getElementById('bt-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = ALL.slice().sort(() => Math.random() - 0.5); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('bone')}<span>${T.end(pts, deck.length)}</span></div>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.endTip; return; }
    const [k] = deck[i];
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span><span class="n">${T.obj[k]}</span>`;
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    fb.className = 's-fb info'; fb.innerHTML = T.ask;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true;
    const [k, v] = deck[i], ok = b.dataset.v === v; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === v) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.why[k]}`;
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 3: South African fossil map (simplified outline, not to scale) */
(function(){
  const SA = [[16.5, -28.6], [17.4, -28.3], [18.2, -28.9], [19.3, -28.7], [20.0, -28.4], [20.0, -24.8], [20.8, -26.6], [22.0, -26.0], [22.8, -25.5], [23.5, -25.6], [24.8, -25.8], [25.6, -25.5], [26.5, -24.6], [27.0, -23.6], [28.0, -22.6], [29.4, -22.1], [31.0, -22.3], [31.5, -23.5], [31.9, -24.4], [32.0, -25.6], [31.9, -26.0], [32.0, -26.8], [32.9, -26.85], [32.6, -27.6], [32.4, -28.5], [31.9, -28.9], [31.0, -29.9], [30.3, -30.9], [29.5, -31.6], [28.5, -32.4], [27.9, -33.0], [26.9, -33.6], [25.6, -34.0], [24.8, -34.2], [23.4, -34.1], [22.1, -34.2], [20.0, -34.8], [19.3, -34.6], [18.5, -34.35], [18.4, -33.9], [17.9, -33.0], [18.3, -32.1], [17.3, -30.5], [16.9, -29.5]];
  const LS = [[27.0, -29.6], [27.9, -28.9], [28.6, -28.6], [29.4, -29.2], [29.3, -29.9], [28.4, -30.6], [27.5, -30.4]];
  const SZ = [[30.8, -25.9], [31.4, -25.75], [32.1, -26.2], [32.0, -26.8], [31.2, -27.3], [30.8, -26.6]];
  const P = ([lon, lat]) => [((lon - 16) * 19.5 + 12).toFixed(1), ((-lat - 21.6) * 19.5 + 8).toFixed(1)];
  const poly = pts => pts.map(p => P(p).join(',')).join(' ');
  // [key, lon, lat, colour]
  const M = [['cradle', 27.7, -25.95, '#f97316'], ['taung', 24.77, -27.55, '#f59e0b'], ['golden', 28.6, -28.5, '#22c55e'], ['karoo', 24.55, -31.87, '#a855f7'], ['east', 27.9, -33.0, '#0ea5e9'], ['west', 18.1, -32.95, '#ec4899']];
  const svg = document.getElementById('fm-svg'), fb = document.getElementById('fm-fb'), card = document.getElementById('fm-card'), score = document.getElementById('fm-score');
  let seen = new Set(), cur = null;
  svg.addEventListener('click', e => {
    const g = e.target.closest('[data-m]'); if (!g) return;
    cur = g.dataset.m; seen.add(cur);
    const I = T.site[cur];
    card.innerHTML = `<span class="ttl">${I.name}</span><span class="age">${I.age}</span><div>${I.txt}</div>`;
    fb.className = 's-fb ' + (seen.size === M.length ? 'good' : 'info');
    fb.innerHTML = seen.size === M.length ? T.allSeen : T.keepGoing(M.length - seen.size);
    draw();
  });
  function draw(){
    let s = '<rect width="360" height="290" rx="12" fill="#0c4a6e"/>';
    s += `<polygon points="${poly(SA)}" fill="#d9c79c" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>`;
    s += `<polygon points="${poly(LS)}" fill="#c4b38a" stroke="#78350f" stroke-width="1.2" stroke-dasharray="3 2"/><polygon points="${poly(SZ)}" fill="#c4b38a" stroke="#78350f" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    const [lx, ly] = P([28.3, -29.65]); s += `<text x="${lx}" y="${ly}" font-size="8" font-weight="700" fill="#57534e" text-anchor="middle">${T.lesotho}</text>`;
    const [cx, cy] = P([22.3, -30.0]); s += `<text x="${cx}" y="${cy}" font-size="14" font-weight="900" fill="#78350f" text-anchor="middle" opacity=".9">${T.saName}</text>`;
    M.forEach(([k, lon, lat, col], n) => {
      const [x, y] = P([lon, lat]);
      s += `<g data-m="${k}"><circle cx="${x}" cy="${y}" r="16" fill="transparent"/><circle cx="${x}" cy="${y}" r="${cur === k ? 11 : 9}" fill="${col}" stroke="${cur === k ? '#fff' : '#0f172a'}" stroke-width="${cur === k ? 3 : 2}"/><text x="${x}" y="${+y + 4}" font-size="11" font-weight="900" fill="#0b1020" text-anchor="middle">${seen.has(k) ? '✓' : n + 1}</text></g>`;
    });
    s += `<text x="348" y="280" font-size="11" font-weight="700" fill="#bae6fd" text-anchor="end">${T.ocean}</text>`;
    svg.innerHTML = s;
    score.textContent = T.seen(seen.size, M.length);
  }
  card.innerHTML = T.cardStart; fb.innerHTML = T.s3start; draw();
})();
