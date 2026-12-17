/* Explore 1: Sort the Tastes */
(function(){
  const lemon = '<svg viewBox="0 0 100 100"><path d="M8 56Q12 48 20 44Q34 22 58 26Q76 30 82 44Q92 48 92 56Q88 62 82 64Q72 84 48 82Q26 80 20 66Q12 64 8 56Z" fill="#fde047" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/><path d="M34 38Q46 30 58 34" stroke="#fef9c3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 26Q66 8 86 12Q82 28 60 26Z" fill="#4d9a3f" stroke="#1f5c1b" stroke-width="2.5"/></svg>';
  const green = '<svg viewBox="0 0 100 100"><path d="M50 30Q30 18 18 36Q10 56 26 80Q38 92 50 84Q62 92 74 80Q90 56 82 36Q70 18 50 30Z" fill="#8bc34a" stroke="#3f6b1d" stroke-width="3"/><path d="M50 32Q48 18 54 8" stroke="#6b4423" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M28 44Q30 36 38 34" stroke="#e4f5c8" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
  const P = { ban: 'banana', swt: 'sweets', lem: lemon, mlk: 'milk', apl: green, bil: 'biltong', slt: 'water', cho: 'chocolate', alo: 'aloe', tea: 'tea' }, K = { ban: 'sweet', swt: 'sweet', lem: 'sour', mlk: 'sour', apl: 'sour', bil: 'salt', slt: 'salt', cho: 'bit', alo: 'bit', tea: 'bit' };
  G7.sort('ta-box', { deck: Object.keys(P).map(k => ({ p: P[k], n: T.taI[k][0], c: T.taI[k][1], w: T.taI[k][2], k: K[k] })), bins: T.taBins, ask: T.taAsk, end: T.taEnd, tip: T.taTip }, T);
})();

/* shared drawing for sims 2 and 3: a container and two litmus strips. red/blue: null = not dipped yet, else true when it changed */
const LIT = { r: '#e8566f', b: '#4a6ee0' };
function litmusArt(glass, liquid, red, blue){
  const strip = (x, base, other, v) => {
    const y = v === null ? 26 : 62, c = v ? other : base;
    return `<rect x="${x}" y="${y}" width="22" height="112" rx="2" fill="${LIT[base]}" stroke="#f8fafc" stroke-width="1.5"/>` + (v === null ? '' : `<rect x="${x + .8}" y="${y + 62}" width="20.4" height="49" fill="${LIT[c]}"/>`) + `<text x="${x + 11}" y="${v === null ? 18 : 54}" font-size="15" font-weight="800" fill="#f1f5f9" text-anchor="middle">${c === 'r' ? T.red : T.blue}</text>`;
  };
  let s = '<rect width="320" height="250" rx="12" fill="#12151d"/><path d="M16 226H304" stroke="#475569" stroke-width="4"/>';
  if (glass) s += `<path d="M104 120H216L207 220H113Z" fill="${liquid}" opacity=".82"/><path d="M96 74L112 222H208L224 74" stroke="#dbeafe" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`;
  else s += `<path d="M104 130H216V214Q216 222 208 222H112Q104 222 104 214Z" fill="${liquid}" opacity=".82"/><path d="M120 74V86Q100 92 100 108V214Q100 224 110 224H210Q220 224 220 214V108Q220 92 200 86V74" stroke="#dbeafe" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`;
  const dr = red === null ? 34 : 130, db = blue === null ? 264 : 168;
  return s + strip(dr, 'r', 'b', red) + strip(db, 'b', 'r', blue) + (glass ? '' : '<text x="160" y="212" font-size="34" font-weight="900" fill="#fff" text-anchor="middle">?</text>');
}

/* Explore 2: The Litmus Laboratory */
(function(){
  const $ = id => document.getElementById(id), D = { vin: ['a', '#e9dfc0'], lem: ['a', '#f3e58a'], col: ['a', '#5b2a14'], cof: ['a', '#3b2012'], bic: ['b', '#dfe9f2'], soap: ['b', '#cfe3ef'], ant: ['b', '#f1f5f9'], wat: ['n', '#9cc9ea'], salt: ['n', '#b5d3e6'], sug: ['n', '#c2dcec'] }, K = Object.keys(D);
  // shuffled, so that the groups are not given away by the order of the buttons
  const order = ['vin', 'bic', 'wat', 'cof', 'soap', 'sug', 'lem', 'ant', 'col', 'salt'];
  let k = 'vin', R = null, B = null, done = false; const res = {};
  $('li-sub').innerHTML = order.map(x => `<button type="button" data-v="${x}" aria-pressed="${x === k}">${T.liN[x]}</button>`).join('');
  $('li-ans').innerHTML = ['a', 'b', 'n'].map(x => `<button class="btn ghost" type="button" data-v="${x}">${T.liK[x]}</button>`).join('');
  $('li-head').innerHTML = T.liH.map(h => `<th scope="col">${h}</th>`).join('');
  const say = (c, h) => { $('li-fb').className = 's-fb ' + c; $('li-fb').innerHTML = h; };
  function draw(){
    $('li-svg').innerHTML = litmusArt(true, D[k][1], R, B); $('li-name').textContent = T.liN[k];
    $('li-red').disabled = R !== null; $('li-blue').disabled = B !== null;
    const rows = K.filter(x => res[x]);
    $('li-body').innerHTML = rows.length ? rows.map(x => `<tr><td>${T.liN[x]}</td><td>${D[x][0] === 'b' ? T.blue : T.red}</td><td>${D[x][0] === 'a' ? T.red : T.blue}</td><td>${T.liK[D[x][0]]}</td></tr>`).join('') : `<tr><td colspan="4">${T.liEmpty}</td></tr>`;
  }
  const pick = x => { k = x; R = B = null; done = false; say('info', T.liStart); draw(); };
  const after = h => say('info', h + (R !== null && B !== null ? ' ' + T.liBoth : ''));
  $('li-red').addEventListener('click', () => { R = D[k][0] === 'b'; after(T.liR(R)); draw(); });
  $('li-blue').addEventListener('click', () => { B = D[k][0] === 'a'; after(T.liB(B)); draw(); });
  $('li-ans').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || done) return;
    if (R === null || B === null) return say('bad', T.liOne);
    if (b.dataset.v !== D[k][0]) return say('bad', `<b>${T.notQuite}</b> ${T.liR(R)} ${T.liB(B)}`);
    done = true; res[k] = 1; say('good', `<b>${T.right}</b> ${T.liW[D[k][0]]} ${T.liX[k] || ''}` + (Object.keys(res).length === K.length ? ' ' + T.liAll : '')); draw();
  });
  segOn($('li-sub'), pick); pick('vin');
})();

/* Explore 3: Mystery Bottles */
(function(){
  const $ = id => document.getElementById(id), N = 6; let q, i, pts, R, B, done;
  $('my-ans').innerHTML = ['a', 'b', 'n'].map(x => `<button class="btn" type="button" data-v="${x}">${T.liK[x]}</button>`).join('');
  const say = (c, h) => { $('my-fb').className = 's-fb ' + c; $('my-fb').innerHTML = h; }, over = () => i >= N;
  function draw(){
    $('my-svg').innerHTML = litmusArt(false, '#9db4c9', R, B); $('my-name').textContent = over() ? T.myDone : T.myName(i + 1, N); $('my-n').textContent = T.myN(pts, over() ? N : i + (done ? 1 : 0));
    $('my-red').disabled = over() || done || R !== null; $('my-blue').disabled = over() || done || B !== null; $('my-next').disabled = !over() && !done; $('my-next').textContent = over() ? T.again : T.next;
    $('my-ans').querySelectorAll('button').forEach(b => { b.disabled = over() || done; });
  }
  const sure = () => R === true || B === true || (R === false && B === false);
  const dip = h => { say('info', h + ' ' + (R === true || B === true ? T.mySure : sure() ? T.liBoth : T.myOpen)); draw(); };
  $('my-red').addEventListener('click', () => { R = q[i] === 'b'; dip(T.liR(R)); });
  $('my-blue').addEventListener('click', () => { B = q[i] === 'a'; dip(T.liB(B)); });
  $('my-ans').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || done || over()) return; done = true;
    const ok = b.dataset.v === q[i];
    if (ok && sure()) { pts++; say('good', `<b>${T.right}</b> ${T.myProof}`); } else if (ok) say('info', T.myLuck); else say('bad', `<b>${T.notQuite}</b> ${T.myWrong(T.myA[q[i]])} ${T.liW[q[i]]}`);
    R = q[i] === 'b'; B = q[i] === 'a'; draw();
  });
  const bottle = () => { R = B = null; done = false; if (over()) say(pts >= 5 ? 'good' : 'info', T.myEnd(pts, N)); else say('info', T.myStart); draw(); };
  const start = () => { q = G7.mix(['a', 'a', 'b', 'b', 'n', 'n']); i = 0; pts = 0; bottle(); };
  $('my-next').addEventListener('click', () => { if (over()) start(); else { i++; bottle(); } }); start();
})();
