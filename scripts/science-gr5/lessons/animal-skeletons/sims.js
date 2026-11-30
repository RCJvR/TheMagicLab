const PARTS = ['skull', 'backbone', 'ribs', 'girdles', 'limbs'];
function skelChips(host, list, cb){
  host.innerHTML = list.map(p => `<button type="button" data-v="${p}" aria-pressed="false">${T.parts[p]}</button>`).join('');
  host.querySelectorAll('button').forEach(b => b.addEventListener('click', () => cb(b.dataset.v)));
  return v => host.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
}

/* Explore 1: Skeleton Explorer (human) */
(function(){
  const svg = document.getElementById('sx-svg'), info = document.getElementById('sx-info'), count = document.getElementById('sx-count');
  const seen = new Set();
  let hi = null;
  const mark = skelChips(document.getElementById('sx-parts'), PARTS, pick);
  function draw(){
    const s = MLVert.svg('human', { hi, organs: ['skull', 'backbone', 'ribs'].includes(hi) });
    svg.setAttribute('viewBox', s.viewBox); svg.innerHTML = s.inner;
  }
  function pick(p){
    hi = p; seen.add(p); mark(p); draw();
    const j = T.human[p];
    info.innerHTML = `<b>${T.parts[p]}</b>: ${j.text}<div class="joblist">${j.jobs.map(k => `<span class="job">${T.jobs[k]}</span>`).join('')}</div>`;
    count.textContent = seen.size === PARTS.length ? T.allSeen : T.seen(seen.size, PARTS.length);
  }
  svg.addEventListener('click', e => { const g = e.target.closest('[data-part]'); if (g) pick(g.dataset.part); });
  info.innerHTML = T.s1start; count.textContent = T.seen(0, PARTS.length); draw();
})();

/* Explore 2: Skeleton Line-up */
(function(){
  const ANI = [['fish', 'fish'], ['frog', 'frog'], ['snake', 'snake'], ['bird', 'sparrow'], ['dog', 'dog'], ['human', 'child']];
  const svg = document.getElementById('lu-svg'), fb = document.getElementById('lu-fb'), move = document.getElementById('lu-move'), note = document.getElementById('lu-note');
  const host = document.getElementById('lu-animal');
  let a = 'dog', p = null;
  host.innerHTML = ANI.map(([k, st]) => `<button type="button" data-v="${k}" aria-pressed="${k === a}">${STK(st)}${T.ani[k]}</button>`).join('');
  host.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { a = b.dataset.v; host.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
  const mark = skelChips(document.getElementById('lu-parts'), PARTS, v => { p = v; mark(v); draw(); });
  function draw(){
    const s = MLVert.svg(a, { hi: p });
    svg.setAttribute('viewBox', s.viewBox); svg.innerHTML = s.inner;
    note.textContent = a === 'human' ? T.frontNote : a === 'frog' ? T.topNote : T.sideNote;
    move.innerHTML = `<b>${T.howMoves(T.ani[a])}</b> ${T.moves[a]}`;
    if (!p) { fb.className = 's-fb info'; fb.innerHTML = T.s2start; return; }
    const has = s.has[p];
    fb.className = 's-fb ' + (has ? 'good' : 'bad');
    fb.innerHTML = (T.special[a + '.' + p]) || (has ? T.hasIt(T.ani[a], T.parts[p]) : T.noIt(T.ani[a], T.parts[p]));
  }
  svg.addEventListener('click', e => { const g = e.target.closest('[data-part]'); if (g) { p = g.dataset.part; mark(p); draw(); } });
  draw();
})();

/* Explore 3: Muscles and Joints (an arm seen from the side) */
(function(){
  const svg = document.getElementById('am-svg'), slider = document.getElementById('am-slider'), fb = document.getElementById('am-fb'), tag = document.getElementById('am-tag');
  let ang = 0, joint = true, muscle = true, last = 0;
  const SH = [150, 40], EL = [150, 160], FORE = 118;
  segOn(document.getElementById('am-joint'), v => { joint = v === '1'; update(true); });
  segOn(document.getElementById('am-muscle'), v => { muscle = v === '1'; if (!muscle) ang = 0; update(true); });
  slider.addEventListener('input', () => {
    if (!joint || !muscle) { slider.value = ang; fb.className = 's-fb bad'; fb.innerHTML = !muscle ? T.noMuscle : T.cast; return; }
    ang = +slider.value; update(false);
  });
  function update(changed){
    slider.value = ang; draw();
    if (!muscle) { fb.className = 's-fb bad'; fb.innerHTML = T.noMuscle; tag.textContent = T.tagHang; return; }
    if (!joint) { fb.className = 's-fb bad'; fb.innerHTML = T.cast; tag.textContent = T.tagStiff; return; }
    const up = ang > last; last = ang;
    tag.textContent = T.tagAngle(ang);
    fb.className = 's-fb info';
    fb.innerHTML = ang === 0 ? T.straight : ang > 120 ? T.full : (up || changed ? T.bending : T.straightening);
  }
  function draw(){
    const r = ang * Math.PI / 180;
    const HA = [EL[0] + Math.sin(r) * FORE, EL[1] + Math.cos(r) * FORE];   // wrist (rotates forward = to the right)
    const att = [EL[0] + Math.sin(r) * 26, EL[1] + Math.cos(r) * 26];     // biceps tendon on the forearm
    const tri = [EL[0] - Math.sin(r) * 10 - 8, EL[1] - Math.cos(r) * 10 + 4];
    let s = '<rect width="300" height="300" rx="12" fill="#0d1016"/>';
    // body outline (shoulder) and skin of the arm
    s += `<path d="M150 40 L150 160" stroke="#3f2d24" stroke-width="54" stroke-linecap="round" opacity=".55"/><path d="M${EL[0]} ${EL[1]} L${HA[0].toFixed(1)} ${HA[1].toFixed(1)}" stroke="#3f2d24" stroke-width="42" stroke-linecap="round" opacity=".55"/>`;
    // biceps (front) and triceps (back): the biceps gets shorter and fatter as the arm bends
    const len = Math.hypot(att[0] - (SH[0] + 10), att[1] - (SH[1] + 14)), fat = muscle ? Math.max(9, Math.min(22, 9 + (150 - len) * 0.16)) : 7;
    const mx = (SH[0] + 14 + att[0]) / 2 + 8, my = (SH[1] + 14 + att[1]) / 2;
    s += `<path d="M${SH[0] + 12} ${SH[1] + 14} Q${mx + fat} ${my} ${att[0].toFixed(1)} ${att[1].toFixed(1)} Q${mx - 2} ${my} ${SH[0] + 12} ${SH[1] + 14}Z" fill="${muscle ? '#f472b6' : '#6b4552'}" stroke="#fbcfe8" stroke-width="1.2"/>`;
    s += `<path d="M${SH[0] - 12} ${SH[1] + 14} Q${SH[0] - 24 + (muscle ? 0 : 4)} ${(SH[1] + EL[1]) / 2} ${tri[0].toFixed(1)} ${tri[1].toFixed(1)} Q${SH[0] - 12} ${(SH[1] + EL[1]) / 2} ${SH[0] - 12} ${SH[1] + 14}Z" fill="${muscle ? '#db2777' : '#5b3a46'}" stroke="#fbcfe8" stroke-width="1" opacity=".9"/>`;
    // bones
    s += `<path d="M${SH[0]} ${SH[1]} L${EL[0]} ${EL[1] - 4}" stroke="#e5e7eb" stroke-width="9" stroke-linecap="round"/>`;
    s += `<path d="M${EL[0]} ${EL[1]} L${HA[0].toFixed(1)} ${HA[1].toFixed(1)}" stroke="#e5e7eb" stroke-width="7" stroke-linecap="round"/>`;
    s += `<circle cx="${SH[0]}" cy="${SH[1]}" r="12" fill="#e5e7eb"/><circle cx="${HA[0].toFixed(1)}" cy="${HA[1].toFixed(1)}" r="11" fill="#c8a27e"/>`;
    // joint
    s += `<circle cx="${EL[0]}" cy="${EL[1]}" r="9" fill="${joint ? '#38bdf8' : '#64748b'}" stroke="#0d1016" stroke-width="2"/>`;
    if (!joint) s += `<rect x="${EL[0] - 30}" y="${EL[1] - 50}" width="60" height="100" rx="14" fill="#f8fafc" opacity=".55" transform="rotate(${-ang / 2} ${EL[0]} ${EL[1]})"/>`;
    // labels
    const L = (x, y, t, a) => `<text x="${x}" y="${y}" font-size="12" font-weight="800" fill="#f1f5f9" text-anchor="${a || 'start'}" paint-order="stroke" stroke="#0d1016" stroke-width="3">${t}</text>`;
    s += L(SH[0] + 18, SH[1] - 6, T.lab.shoulder) + L(EL[0] - 16, EL[1] + 4, T.lab.elbow, 'end') + L(mx + fat + 6, my, T.lab.biceps) + L(SH[0] - 30, (SH[1] + EL[1]) / 2 + 30, T.lab.triceps, 'end');
    s += L(SH[0] - 8, 108, T.lab.upper, 'end');
    svg.innerHTML = s;
  }
  update(false);
})();
