/* Explore 1: puberty sorter */
(function(){
  const K = { tall: 'x', hair: 'x', skin: 'x', sweat: 'x', mood: 'x', breast: 'g', hips: 'g', period: 'g', voice: 'b', beard: 'b', sperm: 'b' };
  G7.sort('pu-box', { deck: Object.keys(K).map(k => ({ n: T.puI[k][0], c: T.puI[k][1], w: T.puI[k][2], k: K[k] })), bins: T.puBins, ask: T.puAsk, end: T.puEnd, tip: T.puTip }, T);
})();

/* Explore 2: Find the Organ (shared figure, labels only for the chosen organ) */
(function(){
  const P = { m: ['testis', 'scrotum', 'vasdeferens', 'urethra', 'penis'], f: ['ovary', 'oviduct', 'uterus', 'endometrium', 'vagina'] };
  const host = document.getElementById('or-fig'), btns = document.getElementById('or-btns'), ask = document.getElementById('or-ask'), fb = document.getElementById('or-fb'), sc = document.getElementById('or-score');
  let sex = 'm', mode = 'learn', fig, cur = null, order = [], qi = 0, pts = 0, missed = false;
  const say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  const bare = () => { fig.focus([]); fig.svg.querySelector(':scope > g > g:last-child').innerHTML = ''; };
  function status(){
    const t = mode === 'test', end = qi >= order.length;
    ask.textContent = !t ? (cur ? T.orP[cur][0] : T.orStart) : end ? T.orDone(pts, order.length) : `${T.orNext} ${T.orP[order[qi]][1]}`;
    sc.textContent = t ? T.orScore(pts, order.length) : '';
    btns.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(!t && b.dataset.k === cur)));
  }
  function pick(k){
    const known = P[sex].includes(k);
    if (mode === 'learn') { if (!known) return say('info', T.orLater); cur = k; fig.focus([k]); say('info', T.orP[k][1]); return status(); }
    if (qi >= order.length) return;
    if (!known) return say('info', T.orLater);
    fig.focus([k]);
    if (k === order[qi]) { if (!missed) pts++; missed = false; qi++; say('good', `<b>${T.right}</b> ${T.orP[k][0]}.`); }
    else { missed = true; say('bad', `<b>${T.notQuite}</b> ${T.orP[k][0]}: ${T.orP[k][1]}`); }
    status();
  }
  function start(){
    fig = MLRepro.mount(host, { sex, onPick: pick }); bare();
    btns.innerHTML = P[sex].map(k => `<button type="button" data-k="${k}" aria-pressed="false">${T.orP[k][0]}</button>`).join('');
    btns.querySelectorAll('button').forEach(b => b.addEventListener('click', () => pick(b.dataset.k)));
    cur = null; order = G7.mix(P[sex]); qi = 0; pts = 0; missed = false; say('info', mode === 'test' ? '…' : T.orStart); status();
  }
  segOn(document.getElementById('or-sex'), v => { sex = v; start(); });
  segOn(document.getElementById('or-mode'), v => { mode = v; start(); });
  start();
})();

/* Explore 3: A Month in the Uterus (28-day example; egg path and timing simplified) */
(function(){
  const svg = document.getElementById('cy-svg'), sl = document.getElementById('cy-day');
  let day = 1, fert = false;
  const PATH = { 14: [60, 128], 15: [44, 92], 16: [60, 72], 17: [84, 68], 18: [108, 76], 19: [146, 112], 20: [158, 122] };
  // lining thickness 0 to 1
  const thick = d => { const t = d > 28 && !fert ? d - 28 : d; if (t <= 5) return .95 - t * .16; if (t <= 14) return .15 + (t - 5) * .07; if (t <= 21) return .78 + (t - 14) * .031; return fert || t < 26 ? 1 : 1 - (t - 25) * .02; };
  const stage = () => { const d = day; if (d <= 5) return 'men'; if (d <= 13) return 'grow'; if (d === 14) return 'ov'; if (fert) return d === 15 ? 'fer' : d <= 19 ? 'div' : d <= 22 ? 'imp' : 'preg'; return d <= 15 ? 'lost' : d <= 25 ? 'wait' : d <= 28 ? 'drop' : 'men'; };
  const lab = (x, y, t, x2, y2, a) => `<path d="M${x} ${y}L${x2} ${y2}" stroke="#f8fafc" stroke-width="1.4"/><circle cx="${x2}" cy="${y2}" r="2.5" fill="#f8fafc"/><text x="${x + (a === 'end' ? -4 : a ? 0 : 4)}" y="${y + (a === 'middle' ? -5 : 5)}" font-size="14" font-weight="800" fill="#f8fafc" text-anchor="${a || 'start'}" stroke="#12141f" stroke-width="4" paint-order="stroke">${t}</text>`;
  function draw(){
    const st = stage(), th = thick(day), L = T.cyL;
    let s = '<rect width="360" height="320" rx="12" fill="#12141f"/>';
    const tube = 'M124 88Q92 54 58 64Q34 72 38 100', rt = 'M236 88Q268 54 302 64Q326 72 322 100';
    s += [tube, rt].map(p => `<path d="${p}" stroke="#c2714a" stroke-width="20" fill="none" stroke-linecap="round"/><path d="${p}" stroke="#f6c7a9" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('');
    s += [[38, 108, 1], [322, 108, -1]].map(([x, y]) => `<path d="M${x - 11} ${y - 6}l-5 14M${x - 4} ${y - 2}l-2 15M${x + 4} ${y - 2}l2 15M${x + 11} ${y - 6}l5 14" stroke="#c2714a" stroke-width="5" stroke-linecap="round"/>`).join('');
    s += '<path d="M84 140L124 128M276 140L236 128" stroke="#8b6b7c" stroke-width="5"/><ellipse cx="64" cy="142" rx="25" ry="17" fill="#e7d3e6" stroke="#8d5f93" stroke-width="3"/><ellipse cx="296" cy="142" rx="25" ry="17" fill="#e7d3e6" stroke="#8d5f93" stroke-width="3"/>';
    if (day >= 6 && day < 14) s += `<circle cx="62" cy="138" r="${2 + (day - 5) * .9}" fill="#fff" stroke="#8d5f93" stroke-width="2"/><circle cx="62" cy="138" r="2.5" fill="#facc15"/>`;
    s += '<path d="M106 92Q110 60 180 60Q250 60 254 92Q254 150 212 206L212 222Q210 250 218 312H142Q150 250 148 222L148 206Q106 150 106 92Z" fill="#b4556f" stroke="#7d2f47" stroke-width="3"/><path d="M128 96Q180 84 232 96Q222 148 190 200L170 200Q138 148 128 96Z" fill="#f7a8b8"/>';
    const k = 1 - .72 * th, X = v => (180 + (v - 180) * k).toFixed(1), Y = v => (128 + (v - 128) * k).toFixed(1);
    s += `<path d="M${X(128)} ${Y(96)}Q180 ${Y(84)} ${X(232)} ${Y(96)}Q${X(222)} ${Y(148)} 183 200H177Q${X(138)} ${Y(148)} ${X(128)} ${Y(96)}Z" fill="#5c1f33"/><path d="M176 196H184V226Q184 260 190 312H170Q176 260 176 226Z" fill="#5c1f33"/>`;
    if (st === 'men') s += [[180, 150], [177, 178], [183, 206], [178, 234], [184, 262], [177, 290]].map(([x, y]) => `<path d="M${x} ${y - 8}q7 9 0 14q-7-5 0-14z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/>`).join('');
    let at = null;
    if (day === 14 || (day === 15) || (fert && day > 14)) at = PATH[day] || [160, 126];
    if (at) {
      const [x, y] = at, cells = fert && day > 15;
      if (cells) s += (day > 22 ? `<circle cx="${x}" cy="${y}" r="${9 + (day - 22) * .9}" fill="#fff7d6" stroke="#15803d" stroke-width="3"/><path d="M${x - 4} ${y - 5}q10 0 7 8q-3 5-8 2" stroke="#15803d" stroke-width="3" fill="none" stroke-linecap="round"/>` : [[-4, -3], [4, -3], [0, 4], [-5, 3], [5, 3]].slice(0, day === 16 ? 2 : 5).map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="5" fill="#86efac" stroke="#14532d" stroke-width="1.5"/>`).join(''));
      else s += `<circle cx="${x}" cy="${y}" r="7.5" fill="#facc15" stroke="#713f12" stroke-width="2" opacity="${!fert && day === 15 ? .5 : 1}"/><circle cx="${x}" cy="${y}" r="2.5" fill="#713f12"/>`;
      if (fert && day === 15) s += `<g stroke="#fff" fill="none" stroke-width="1.8"><path d="M${x + 14} ${y - 12}q6-7 10-4t9-5M${x + 16} ${y + 2}q8 5 12 1t10 1"/></g><circle cx="${x + 9}" cy="${y - 8}" r="3.4" fill="#fff"/><circle cx="${x + 15}" cy="${y + 2}" r="3" fill="#fff"/>`;
      const uter = day > 18; s += uter ? lab(96, 214, L.embryo, x - 5, y + 6, 'end') : lab(96, 28, cells ? L.embryo : L.egg, x, y - 9, 'middle');
    }
    s += lab(262, 236, L.lining, 208, 138) + `<text x="300" y="178" font-size="14" font-weight="800" fill="#f8fafc" text-anchor="middle">${L.ovary}</text>`;
    svg.innerHTML = s;
    const l = day > 28 && !fert ? T.cyNew(day - 28) : T.cyDay(day);
    document.getElementById('cy-dayl').textContent = l; sl.setAttribute('aria-valuetext', l);
    document.getElementById('cy-name').textContent = T.cyS[st][0]; document.getElementById('cy-txt').innerHTML = T.cyS[st][1];
  }
  sl.addEventListener('input', () => { day = +sl.value; draw(); });
  segOn(document.getElementById('cy-fert'), v => { fert = v === 'y'; if (day < 14) { day = 14; sl.value = 14; } draw(); });
  draw();
})();

/* Explore 4: Myth or Fact? */
G7.cases('my-box', { cases: T.myQ.map(([q, a, w]) => ({ q, o: T.myO, a, w })), ask: T.myAsk, end: T.myEnd, tip: T.myTip }, T);
