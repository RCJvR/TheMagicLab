/* Explore 1: Metal Detective */
(function(){
  // [sticker, metal?, look, hammer, bend]
  const OBJ = [['copper-wire', 1], ['coins', 1], ['nail', 1], ['cutlery', 1], ['cooking-pot', 1], ['chalk', 0], ['rock', 0], ['coal', 0], ['sand', 0]];
  const pick = document.getElementById('md-pick'), svg = document.getElementById('md-svg'), fb = document.getElementById('md-fb'), table = document.getElementById('md-table'), verdict = document.getElementById('md-verdict');
  const tests = document.querySelectorAll('#md-tests button');
  let cur = 0, done = {}, effect = null;
  const rows = {};
  OBJ.forEach(([k], i) => {
    const b = document.createElement('button'); b.type = 'button';
    b.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span>${T.obj[k]}`;
    b.addEventListener('click', () => { cur = i; done = {}; effect = null; fb.className = 's-fb info'; fb.innerHTML = T.s1pickd(T.obj[k]); render(); });
    pick.appendChild(b);
  });
  tests.forEach(b => b.addEventListener('click', () => {
    const [k, metal] = OBJ[cur], t = b.dataset.k;
    done[t] = true; effect = t;
    fb.className = 's-fb info'; fb.innerHTML = T.res[t][metal ? 'm' : (k === 'sand' ? 's' : 'n')](T.obj[k]);
    rows[k] = rows[k] || {}; rows[k][t] = T.short[t][metal ? 1 : 0];
    render();
  }));
  function render(){
    const [k, metal] = OBJ[cur];
    pick.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === cur));
    tests.forEach(b => b.classList.toggle('done', !!done[b.dataset.k]));
    let s = `<rect width="300" height="220" rx="12" fill="#14171d"/><rect x="40" y="168" width="220" height="16" rx="4" fill="#57534e"/>`;
    let tf = '', extra = '';
    if (effect === 'look') extra = metal ? [[90, 70], [205, 60], [190, 140]].map(([x, y]) => `<path d="M${x} ${y - 12} L${x + 3} ${y - 3} L${x + 12} ${y} L${x + 3} ${y + 3} L${x} ${y + 12} L${x - 3} ${y + 3} L${x - 12} ${y} L${x - 3} ${y - 3}Z" fill="#fde047"/>`).join('') : '<rect x="70" y="40" width="160" height="130" fill="#64748b" opacity=".25" rx="20"/>';
    if (effect === 'hammer') { extra = '<g transform="translate(206 26) rotate(30)"><rect x="-6" y="0" width="12" height="70" rx="3" fill="#a16207"/><rect x="-24" y="-14" width="48" height="22" rx="4" fill="#94a3b8"/></g>'; tf = metal ? 'transform="translate(150 160) scale(1.25 .6) translate(-150 -160)"' : ''; if (!metal) extra += '<path d="M120 90 L140 120 L130 140 M170 80 L160 115 L180 135 M150 70 L150 150" stroke="#f8fafc" stroke-width="3" fill="none"/>' + [[100, 160], [200, 162], [120, 166], [182, 158]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#cbd5e1"/>`).join(''); }
    if (effect === 'bend') { tf = metal ? 'transform="rotate(-12 150 120)"' : ''; extra = metal ? '<path d="M70 70 Q150 20 230 70" stroke="#86efac" stroke-width="3" fill="none" stroke-dasharray="6 5"/>' : '<path d="M150 40 L150 170" stroke="#fb7185" stroke-width="4" stroke-dasharray="8 6"/>'; }
    s += `<g ${tf}>${SVGE(150, 110, k, 92)}</g>` + extra;
    svg.innerHTML = s;
    const all = done.look && done.hammer && done.bend;
    verdict.innerHTML = all ? `<div class="ctl-l">${T.decide}</div><div class="bins two"><button class="bin k-yellow" type="button" data-v="1">${T.metal}</button><button class="bin k-blue" type="button" data-v="0">${T.nonmetal}</button></div>` : `<div class="ctl-l">${T.testAll}</div>`;
    verdict.querySelectorAll('.bin').forEach(b => b.addEventListener('click', () => {
      const ok = +b.dataset.v === metal;
      verdict.querySelectorAll('.bin').forEach(x => { x.disabled = true; if (+x.dataset.v === metal) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = (ok ? `<b>${T.right}</b> ` : `<b>${T.notQuite}</b> `) + (metal ? T.isMetal(T.obj[k]) : T.isNon(T.obj[k]));
      rows[k] = rows[k] || {}; rows[k].v = metal ? T.metal : T.nonmetal; drawTable();
    }));
    drawTable();
  }
  function drawTable(){
    const ks = Object.keys(rows);
    table.innerHTML = ks.length ? `<tr><th>${T.thObj}</th><th>${T.tLook}</th><th>${T.tHammer}</th><th>${T.tBend}</th><th>${T.thV}</th></tr>` + ks.map(k => `<tr><td>${T.obj[k]}</td><td>${rows[k].look || ''}</td><td>${rows[k].hammer || ''}</td><td>${rows[k].bend || ''}</td><td class="m">${rows[k].v || ''}</td></tr>`).join('') : '';
  }
  fb.innerHTML = T.s1start; render();
})();

/* Explore 2: Metal or Non-metal? */
(function(){
  const ALL = [['copper-wire', 'm'], ['coins', 'm'], ['nail', 'm'], ['cutlery', 'm'], ['cooking-pot', 'm'], ['paper-clip', 'm'], ['drawing-pin', 'm'], ['magnet', 'm'],
    ['chalk', 'n'], ['rock', 'n'], ['coal', 'n'], ['sand', 'n'], ['wooden-chair', 'n'], ['plastic-bottle', 'n'], ['ceramic-mug', 'n'], ['glass-jar', 'n']];
  const card = document.getElementById('ms-card'), bins = document.querySelectorAll('#ms-bins .bin'), fb = document.getElementById('ms-fb'), prog = document.getElementById('ms-prog'), score = document.getElementById('ms-score'), next = document.getElementById('ms-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = ALL.slice().sort(() => Math.random() - 0.5).slice(0, 10); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('coins')}<span>${T.end(pts, deck.length)}</span></div>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.endTip; return; }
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

/* Explore 3: Shine It Again */
(function(){
  const RATE = { coin: { water: 0, soap: 0.04, vinegar: 0.34, polish: 0.2 }, fork: { water: 0, soap: 0.04, vinegar: 0.08, polish: 0.34 } };
  const svg = document.getElementById('sn-svg'), fb = document.getElementById('sn-fb'), bar = document.getElementById('sn-bar');
  let obj = 'coin', method = 'water', shine = 0, rubs = 0;
  segOn(document.getElementById('sn-obj'), v => { obj = v; reset(); });
  segOn(document.getElementById('sn-method'), v => { method = v; fb.className = 's-fb info'; fb.innerHTML = T.chose(T['m' + v[0].toUpperCase() + v.slice(1)]); });
  document.getElementById('sn-rub').addEventListener('click', () => {
    rubs++; const r = RATE[obj][method]; shine = Math.min(1, shine + r);
    if (r === 0) { fb.className = 's-fb bad'; fb.innerHTML = T.noEffect; }
    else if (shine >= 1) { fb.className = 's-fb good'; fb.innerHTML = T.shiny(T[obj], rubs); }
    else if (r < 0.1) { fb.className = 's-fb info'; fb.innerHTML = T.slow; }
    else { fb.className = 's-fb good'; fb.innerHTML = T.working; }
    draw();
  });
  document.getElementById('sn-reset').addEventListener('click', reset);
  function reset(){ shine = 0; rubs = 0; fb.className = 's-fb info'; fb.innerHTML = T.s3start(T[obj]); draw(); }
  const mix = (a, b, t) => '#' + [0, 1, 2].map(k => Math.round(parseInt(a.substr(1 + k * 2, 2), 16) * (1 - t) + parseInt(b.substr(1 + k * 2, 2), 16) * t).toString(16).padStart(2, '0')).join('');
  function draw(){
    bar.style.width = (shine * 100) + '%';
    const c = obj === 'coin' ? mix('#4a2e1d', '#e08a4f', shine) : mix('#2b2b2e', '#e5e7eb', shine);
    let s = '<rect width="300" height="220" rx="12" fill="#14171d"/>';
    if (obj === 'coin') {
      s += `<circle cx="150" cy="110" r="70" fill="${c}" stroke="${mix('#2e1a10', '#b45309', shine)}" stroke-width="6"/><circle cx="150" cy="110" r="52" fill="none" stroke="${mix('#3a2416', '#f3b17a', shine)}" stroke-width="3"/>`;
    } else {
      s += `<g fill="${c}"><rect x="140" y="96" width="20" height="104" rx="9"/><path d="M118 30 L118 80 Q118 104 150 104 Q182 104 182 80 L182 30 L174 30 L174 76 L166 76 L166 30 L158 30 L158 76 L142 76 L142 30 L134 30 L134 76 L126 76 L126 30Z"/></g>`;
    }
    if (shine > 0.6) s += [[110, 70], [190, 80], [170, 150]].map(([x, y]) => `<path d="M${x} ${y - 10} L${x + 3} ${y - 3} L${x + 10} ${y} L${x + 3} ${y + 3} L${x} ${y + 10} L${x - 3} ${y + 3} L${x - 10} ${y} L${x - 3} ${y - 3}Z" fill="#fff" opacity="${(shine - 0.6) * 2.4}"/>`).join('');
    svg.innerHTML = s;
  }
  reset();
})();
