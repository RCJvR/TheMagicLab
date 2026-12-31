/* Merge Mage: the screens and the play. The rules are in engine.js, the pictures in art.js */
(function () {
  'use strict';
  const E = MergeEngine, T = MergeElements, A = MergeArt, TAU = Math.PI * 2, $ = id => document.getElementById(id), name = n => T.get(n).name;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), DPR = () => Math.min(2, window.devicePixelRatio || 1);
  const STARTS = [1, 11, 19, 37, 55, 87], ROW = [1, 3, 4, 5, 6, 7];      // each opens once its first element has been made

  const KEY = 'merge-mage';
  let save = { best: 0, found: {}, game: null, taught: false, sound: true };
  try { save = Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private browsing */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* nothing to do */ } };
  const SOUND = MergeSound.player(() => save.sound), play = SOUND.play, many = () => Object.keys(save.found).length, num = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');

  /* ---- a small box for messages ---- */
  const box = $('box');
  function ask(o) {
    $('boxT').textContent = o.title; $('boxP').textContent = o.text || ''; $('boxPic').hidden = !o.item;
    if (o.item) { const k = $('boxPic').getContext('2d'), a = A.atom(112, o.item); k.clearRect(0, 0, 240, 240); k.drawImage(a, 120 - a.width / 2, 120 - a.height / 2); }
    $('boxRow').textContent = ''; o.buttons.forEach(b => { const n = el('button', b.main ? 'main' : '', b.text); n.onclick = () => { box.close(); if (b.go) b.go(); }; $('boxRow').append(n); });
    box.oncancel = ev => { if (o.must) ev.preventDefault(); }; if (!box.open) box.showModal(); const m = $('boxRow').querySelector('.main'); if (m) m.focus({ preventScroll: true });
  }

  /* ---- home: where to start, and the table being filled in ---- */
  let at = 'home';
  const go = to => { if (location.hash === to || (!to && !location.hash)) route(); else location.hash = to; };
  function route() {
    if (box.open) box.close(); at = location.hash === '#ring' ? 'play' : 'home'; $('home').hidden = at !== 'home'; $('play').hidden = at !== 'play'; scrollTo(0, 0);
    if (at === 'home') showHome(); else { if (!game || game.over) begin(); size(); show(); }
  }
  function fresh(base) { save.game = null; game = null; begin(base); go('#ring'); }
  function start(base) { if (save.game && save.game.turns > 4) ask({ title: 'Start a new ring?', text: 'The ring you are busy with will be cleared. It has ' + num(save.game.score) + ' points.', buttons: [{ text: 'Keep it' }, { text: 'Start new', main: true, go: () => fresh(base) }] }); else fresh(base); }
  function showHome() {
    $('homeP').textContent = many() + ' of 118 elements made. Best score ' + num(save.best) + '.'; $('goOn').textContent = save.game && save.game.turns ? 'Carry on' : 'Play'; $('goOn').onclick = () => go('#ring');
    const rows = $('rows'), d = DPR(); rows.textContent = '';
    STARTS.forEach((n, i) => {
      const li = el('li'), b = el('button'), open = i === 0 || save.found[n], pic = A.atom(23 * d, { k: 'atom', n }), t = el('span'); if (!open) pic.style.opacity = 0.35;
      t.append(el('b', '', name(n)), el('span', '', open ? 'Row ' + ROW[i] : 'Not made yet')); b.append(pic, t); if (open) b.onclick = () => start(n - 1); else b.setAttribute('aria-disabled', 'true'); li.append(b); rows.append(li);
    });
    const list = $('table'); list.textContent = '';
    T.LIST.forEach((e, i) => {
      const n = i + 1, li = el('li'), b = el('button', save.found[n] ? 'found' : '', e.s), p = T.spot(n), c = A.colour(n); li.style.setProperty('--c', p[0]); li.style.setProperty('--r', p[1]); if (p[1] > 8) li.className = 'long';
      if (save.found[n]) { b.style.setProperty('--of', 'linear-gradient(150deg,' + A.mix(c, '#ffffff', 0.16) + ',' + c + ' 55%,' + A.mix(c, '#150f38', 0.1) + ')'); b.style.setProperty('--on', A.onto(c)); }
      b.append(el('small', '', n)); b.setAttribute('aria-label', n + ', ' + e.name + (save.found[n] ? '' : ', not made yet')); b.onclick = () => ask({ title: e.name, item: save.found[n] ? { k: 'atom', n } : null, text: 'Number ' + n + ', ' + e.family + '.\n' + (save.found[n] ? e.fact : 'You have not made this one yet.'), buttons: [{ text: 'Close', main: true }] }); li.append(b); list.append(li);
    });
    const c = $('logo'), r = c.getBoundingClientRect(), k = c.getContext('2d'); c.width = r.width * d; c.height = r.height * d; const m = c.width / 2, D = m * 0.92; A.dish(k, m, m * 0.98, D);
    [[6, -2.2], [8, -1.35], [8, -0.55], [1, 0.4], [26, 1.3], [2, 2.2], [47, 3.1]].forEach(([n, a]) => { const s = A.atom(D * 0.19, { k: 'atom', n }); k.drawImage(s, m + Math.cos(a) * D * 0.66 - s.width / 2, m * 0.98 + Math.sin(a) * D * 0.66 - s.height / 2); }); const s = A.atom(D * 0.2, { k: 'plus' }); k.drawImage(s, m - s.width / 2, m * 0.98 - s.height / 2);
  }

  /* ---- the ring. `seen` is the ring as shown, a step or two behind the rules while things move ---- */
  const view = $('view'), ctx = view.getContext('2d'), stage = $('stage');
  let game = null, lesson = null, seen = [], balls = new Map(), hand = null, spin = -Math.PI / 2, queue = [], wait = 0, bits = [], theta = null, inCup = false, W = 0, H = 0, x0 = 0, y0 = 0, D = 100, still = null, bank = {}, news = null, clock = 0, ended = false, made = 0, last = null;
  const step = n => TAU / Math.max(1, n), near = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI, spotOf = (i, n) => spin + i * step(n);
  function begin(base) {
    const old = save.game; game = old && base == null ? new E.Game(1, old) : new E.Game(Math.random() * 4294967296, null, base || 0); lesson = null; made = 0; ended = false; if (!save.taught && !old) { lesson = { at: 0 }; game = new E.Game(1); }
    if (lesson) teach(); else { reset(); meet(game.ring); if (game.over) { game = null; save.game = null; begin(base); } }
  }
  function reset() { seen = game.shot(); balls = new Map(); spin = -Math.PI / 2; seen.forEach((q, i) => balls.set(q.id, { q, a: spotOf(i, seen.length), d: 1, s: 0 })); hand = { q: Object.assign({}, game.hand), s: 0 }; queue = []; wait = 0; bits = []; news = null; show(); }
  const meet = list => { if (lesson) return; list.forEach(q => { if (q.k === 'atom') save.found[q.n] = 1; }); };
  function store() { if (lesson) return; save.best = Math.max(save.best, game.score); save.game = game.over ? null : game.pack(); keep(); }

  /* the first game starts with six small steps. Each waits for the right move */
  const LESSON = [
    { ring: [1, 3, 2, 4], hand: ['atom', 1], text: 'Every atom goes into a gap on the ring. Put this hydrogen next to the other hydrogen.', ok: (a, b) => a === 1 || b === 1 },
    { hand: ['plus'], text: 'A plus joins two atoms that match. Put it between the two hydrogens to make helium.', ok: (a, b) => a === 1 && b === 1 },
    { ring: [4, 2, 2, 4, 1, 3], hand: ['plus'], text: 'Now make a chain. Put the plus between the two heliums and watch the atoms on either side.', ok: (a, b) => a === 2 && b === 2 },
    { ring: [2, 5, 2, 7, 1], hand: ['minus'], text: 'A minus lifts an atom out. Take the boron (B) from between the two heliums.', pick: 5 },
    { cup: true, text: 'You can put a lifted atom back anywhere, or tap the cup in the middle to turn it into a plus. Tap the cup.' },
    { text: 'Put the plus between the two heliums.', ok: (a, b) => a === 2 && b === 2 }
  ];
  function teach() {
    const L = LESSON[lesson.at];
    if (!L) { lesson = null; save.taught = true; game = new E.Game(Math.random() * 4294967296); game.turns = 0; reset(); meet(game.ring); store(); ask({ title: 'You are ready', text: 'The ring holds 18 atoms, and the blue studs in the rim count them. When one more will not fit, the game is over. Keep merging to make room.', buttons: [{ text: 'Start', main: true }] }); return; }
    if (L.ring) game.ring = L.ring.map(n => game.item('atom', n)); if (L.hand) game.hand = game.item(L.hand[0], L.hand[1]);
    if (L.ring) reset(); else { hand = { q: Object.assign({}, game.hand), s: L.cup ? 1 : 0 }; show(); }
  }
  function allowed(i) {                          // in the lesson only the move it asks for goes through
    if (!lesson) return true; const L = LESSON[lesson.at], r = game.ring, n = r.length; if (L.cup) return false; if (L.pick) return r[i].n === L.pick; return L.ok(r[(i - 1 + n) % n].n, r[i % n].n);
  }

  function show() {
    $('score').textContent = num(lesson ? 0 : game.score); $('most').textContent = num(Math.max(save.best, lesson ? 0 : game.score)); $('top').textContent = T.get(game.best).s; $('note').className = lesson ? 'lesson' : '';
    const q = game.hand, t = $('noteT'), p = $('noteP'), old = $('skip'); if (old) old.remove();
    if (lesson) { t.textContent = 'Step ' + (lesson.at + 1) + ' of ' + LESSON.length; p.textContent = LESSON[lesson.at].text; const b = el('button', '', 'Skip'); b.id = 'skip'; b.onclick = () => { lesson.at = LESSON.length; teach(); }; $('note').append(b); }
    else if (news) { t.textContent = 'New: ' + name(news).toLowerCase(); p.textContent = T.get(news).fact; }
    else if (q.taken) { t.textContent = name(q.n); p.textContent = 'Put it back in any gap, or tap the cup to turn it into a plus.'; }
    else if (q.k === 'atom') { t.textContent = name(q.n); p.textContent = T.get(q.n).fact; }
    else [t.textContent, p.textContent] = { plus: ['Plus', 'Joins the atoms on either side of it, if they match.'], minus: ['Minus', 'Tap an atom to lift it off the ring.'], dark: ['Dark plus', 'Joins any two atoms, even if they do not match, and jumps three elements ahead.'], copy: ['Twin', 'Tap an atom to get another one just like it.'] }[q.k];
    $('say').textContent = t.textContent + '. ' + p.textContent;
  }

  /* ---- moves ---- */
  const gapAt = a => { const n = seen.length; if (!n) return { i: 0, a }; const g = Math.floor(((a - spin) / step(n) % n + n) % n); return { i: g + 1, a: spotOf(g + 0.5, n) }; };
  const atomAt = a => { const n = seen.length; return n ? Math.round(((a - spin) / step(n) % n + n) % n) % n : -1; };
  const busy = () => queue.length > 0 || wait > 0 || ended || box.open;
  function act(a) {
    if (!game || busy()) return; let steps = null, g = null; const lifting = !game.canPlace(), i = lifting ? atomAt(a) : (g = gapAt(a)).i;
    if ((lifting && !game.canPick(i)) || !allowed(i)) { play('no'); return; }
    news = null; if (lifting) steps = game.pick(i); else { hand.a = g.a; hand.i = g.i; steps = game.place(i); }
    queue = steps; store(); advance();
  }
  function cup() {
    if (!game || busy() || !game.hand.taken || (lesson && !LESSON[lesson.at].cup)) return; game.turnToPlus(); play('turn'); burst(0, 0, '#d94a2b', 10); hand = { q: Object.assign({}, game.hand), s: 0.4 }; store(); if (lesson) { lesson.at++; teach(); } else show();
  }
  function advance() {                           // show the next thing that happened
    const s = queue[0]; if (!s) { done(); return; }
    if (s.t === 'put') { const n = s.ring.length; balls.set(s.id, { q: hand.q, a: hand.a, d: 0.05, s: 1.4 }); spin = hand.a - hand.i * step(n); hand = null; seen = s.ring; wait = 0.17; play('put'); }
    else if (s.t === 'take') { const n = seen.length, i = seen.findIndex(q => q.id === s.id), o = (i + (n >> 1)) % n, keepA = spotOf(o, n), left = s.ring.findIndex(q => q.id === seen[o].id), b = balls.get(s.id); balls.delete(s.id); hand = { q: b.q, s: 0.7, from: [Math.cos(b.a) * D * 0.752, Math.sin(b.a) * D * 0.752], t: 0 }; if (left >= 0) spin = keepA - left * step(n - 1); seen = s.ring; wait = 0.2; play('lift'); }
    else if (s.t === 'copy') { hand = { q: Object.assign({}, game.hand), s: 0.3 }; wait = 0.15; play('turn'); }
    else { const b = balls.get(s.id); s.gone.forEach(id => { const g = balls.get(id); g.into = b; g.t = 0; }); wait = calm.matches ? 0.05 : 0.2; }
  }
  function finishStep() {
    const s = queue.shift();
    if (s.t === 'join') {
      const n = seen.length, i = seen.findIndex(q => q.id === s.id), a = spotOf(i, n), b = balls.get(s.id); s.gone.forEach(id => balls.delete(id)); b.q = { id: s.id, k: 'atom', n: s.n }; b.s = 1.55; seen = s.ring; spin = a - seen.findIndex(q => q.id === s.id) * step(seen.length);
      const c = A.colour(s.n); burst(Math.cos(a) * D * 0.752, Math.sin(a) * D * 0.752, c, 8 + s.link * 3); bits.push({ word: '+' + s.gain, x: Math.cos(a) * D * 0.5, y: Math.sin(a) * D * 0.5, t: 0, size: 0.075 + Math.min(4, s.link) * 0.012 }); play('join', s.link);
      if (!lesson && !save.found[s.n]) { save.found[s.n] = 1; made++; news = s.n; play('found'); keep(); }
      $('score').textContent = num(lesson ? 0 : game.score);
    }
    if (queue.length) advance(); else done();
  }
  function done() {
    if (lesson) { lesson.at++; teach(); return; }
    if (game.over) { ended = 0.001; play('full'); store(); show(); return; }
    if (!hand) hand = { q: Object.assign({}, game.hand), s: 0 }; else hand.q = Object.assign({}, game.hand); meet([game.hand]); if (seen.length > 16) play('full'); store(); show();
  }
  function over() {
    const g = game, record = g.score >= save.best && g.score > 0; play('over'); ended = true;
    ask({ title: 'The ring is full', item: { k: 'atom', n: g.best }, must: true, text: num(g.score) + ' points' + (record ? ', your best score yet.' : '. Your best is ' + num(save.best) + '.') + ' Your heaviest atom was ' + name(g.best).toLowerCase() + '.' + (made ? ' You made ' + made + (made === 1 ? ' element' : ' elements') + ' for the first time.' : ''),
      buttons: [{ text: 'Your elements', go() { game = null; save.game = null; keep(); go(''); } }, { text: 'Play again', main: true, go: () => fresh(g.base) }] });
  }
  function burst(x, y, c, n) { if (calm.matches) return; for (let i = 0; i < n; i++) { const a = i / n * TAU + Math.random(), v = 0.5 + Math.random() * 0.8; bits.push({ x, y, vx: Math.cos(a) * v * D, vy: Math.sin(a) * v * D, c, t: 0, r: 0.012 + Math.random() * 0.016 }); } }

  /* ---- drawing ---- */
  function size() {
    if (at !== 'play') return; const d = DPR(), r = stage.getBoundingClientRect(); W = r.width; H = r.height; view.width = Math.round(W * d); view.height = Math.round(H * d); if (!W || !H) return; D = Math.max(60, Math.min(W / 2 - 7, H / 2.26, 350)); x0 = W / 2; y0 = H / 2; bank = {};
    still = document.createElement('canvas'); still.width = view.width; still.height = view.height; const k = still.getContext('2d'); k.scale(d, d); A.dish(k, x0, y0, D);
  }
  const TUCK = 0.1165;
  function put(q, x, y, r, big) {
    const d = DPR(), key = q.k + q.n + (big ? 'b' : ''), s = bank[key] || (bank[key] = A.atom((big ? 0.172 : TUCK) * D * d, q)), w = s.width / d * r / ((big ? 0.172 : TUCK) * D); ctx.fillStyle = 'rgba(6,9,30,.42)'; ctx.beginPath(); ctx.arc(x0 + x + r * 0.1, y0 + y + r * 0.24, Math.max(0, r * 0.97), 0, 7); ctx.fill(); ctx.drawImage(s, x0 + x - w / 2, y0 + y - w / 2, w, w);
  }
  function tick(dt) {
    if (at !== 'play' || !game) return; clock += dt; if (wait > 0) { wait -= dt; if (wait <= 0) { wait = 0; if (queue.length) finishStep(); } }
    const d = DPR(), R = D * 0.752, r = D * TUCK, ease = calm.matches ? 1 : 1 - Math.exp(-dt * 13); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H); ctx.drawImage(still, 0, 0, W, H);
    const n = seen.length; for (let i = 0; i < E.MAX; i++) { const a = -Math.PI / 2 + i * TAU / E.MAX; A.stud(ctx, x0 + Math.cos(a) * D * 0.932, y0 + Math.sin(a) * D * 0.932, D * 0.021, i < n, n > 14); }
    aim(R, r);
    seen.forEach((q, i) => { const b = balls.get(q.id); if (b && !b.into) { b.a += near(spotOf(i, n) - b.a) * ease; b.d += (1 - b.d) * ease; b.s += (1 - b.s) * ease; } });
    const order = [...balls.values()].sort((a, b) => a.d - b.d);
    order.forEach(b => { let a = b.a, s = b.s; if (b.into) { b.t += dt; const p = Math.min(1, b.t / 0.2); a = b.a + near(b.into.a - b.a) * p * p; s = 1 - p * 0.25; } put(b.q, Math.cos(a) * R * b.d, Math.sin(a) * R * b.d, r * s); });
    if (hand) { hand.s += (1 - hand.s) * ease; let x = 0, y = 0; if (hand.from) { hand.t = Math.min(1, hand.t + dt * 6); const p = 1 - (1 - hand.t) ** 2; x = hand.from[0] * (1 - p); y = hand.from[1] * (1 - p); } put(hand.q, x, y, D * 0.172 * hand.s, true); if (game.hand.taken && !queue.length) { ctx.strokeStyle = '#ffffff'; ctx.globalAlpha = 0.55 + 0.4 * Math.sin(clock * 4); ctx.lineWidth = D * 0.014; ctx.beginPath(); ctx.arc(x0, y0, D * 0.2, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; } }
    bits = bits.filter(b => { b.t += dt; if (b.word) { const p = b.t / 0.9; if (p >= 1) return false; ctx.globalAlpha = Math.min(1, (1 - p) * 2.4); ctx.font = '800 ' + D * b.size + 'px "Cabinet Grotesk", "Segoe UI", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(b.word, x0 + b.x, y0 + b.y - p * D * 0.05); ctx.globalAlpha = 1; return true; } const p = b.t / 0.4; if (p >= 1) return false; b.x += b.vx * dt * (1 - p); b.y += b.vy * dt * (1 - p); ctx.globalAlpha = 1 - p; ctx.fillStyle = A.mix(b.c, '#ffffff', 0.35); ctx.beginPath(); ctx.arc(x0 + b.x, y0 + b.y, b.r * D * (1 - p * 0.5), 0, 7); ctx.fill(); ctx.globalAlpha = 1; return true; });
    if (ended && ended !== true) { ended += dt; if (ended > 0.9) over(); }
  }
  function aim(R, r) {                           // where the atom would go, or which one would be lifted
    if (theta == null || inCup || busy() || !hand) return; const placing = game.canPlace(), n = seen.length, g = placing ? gapAt(theta) : null, i = placing ? -1 : atomAt(theta); if (!placing && !game.canPick(i)) return; const a = placing ? g.a : spotOf(i, n), c = Math.cos(a), s = Math.sin(a);
    ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.lineWidth = D * 0.011; ctx.setLineDash([D * 0.002, D * 0.034]); ctx.beginPath(); ctx.moveTo(x0 + c * D * 0.29, y0 + s * D * 0.29); ctx.lineTo(x0 + c * (R - r * (placing ? 0.5 : 1.3)), y0 + s * (R - r * (placing ? 0.5 : 1.3))); ctx.stroke(); ctx.setLineDash([]);
    if (placing) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x0 + c * R, y0 + s * R, D * 0.026, 0, 7); ctx.fill(); if (hand.q.k === 'plus' && n > 1) { const p = seen[(g.i - 1 + n) % n], q = seen[g.i % n]; if (p.k === 'atom' && q.k === 'atom' && p.n === q.n) [p, q].forEach(z => halo(balls.get(z.id), R, r)); } } else halo(balls.get(seen[i].id), R, r);
  }
  function halo(b, R, r) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = D * 0.014; ctx.beginPath(); ctx.arc(x0 + Math.cos(b.a) * R, y0 + Math.sin(b.a) * R, r * 1.12, 0, 7); ctx.stroke(); }
  let before = 0; function frame(t) { const dt = Math.min(0.1, (t - before) / 1000 || 0.016); before = t; tick(dt); requestAnimationFrame(frame); }

  /* ---- hands: mouse, finger and keys ---- */
  function point(ev) { const b = stage.getBoundingClientRect(), x = ev.clientX - b.left - x0, y = ev.clientY - b.top - y0, far = Math.hypot(x, y); inCup = far < D * 0.27; if (far > D * 1.2) { theta = null; return false; } theta = Math.atan2(y, x); return true; }
  let down = null;
  stage.addEventListener('pointerdown', ev => { if (ev.button) return; down = ev.pointerId; last = null; try { stage.setPointerCapture(down); } catch (e) { /* gone already */ } point(ev); });
  stage.addEventListener('pointermove', ev => { if (down === null ? ev.pointerType === 'mouse' : ev.pointerId === down) point(ev); });
  stage.addEventListener('pointerup', ev => { if (ev.pointerId !== down) return; down = null; if (point(ev)) { if (inCup) cup(); else act(theta); } if (ev.pointerType !== 'mouse') theta = null; });
  stage.addEventListener('pointercancel', () => { down = null; theta = null; }); stage.addEventListener('pointerleave', () => { if (down === null) theta = null; });
  document.addEventListener('keydown', ev => {
    if (at !== 'play' || box.open || !game || ev.ctrlKey || ev.metaKey || ev.altKey || (ev.target.closest && ev.target.closest('button'))) return; const s = step(seen.length);
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') { inCup = false; const on = game.canPlace() ? 0.5 : 0; theta = last == null ? spin + s * on : theta + (ev.key === 'ArrowRight' ? s : -s); last = theta; const g = game.canPlace() ? gapAt(theta) : null, n = seen.length, say = q => (q.k === 'atom' ? name(q.n) : q.k); $('say').textContent = g ? 'Between ' + say(seen[(g.i - 1 + n) % n]) + ' and ' + say(seen[g.i % n]) : say(seen[atomAt(theta)]); }
    else if ((ev.key === ' ' || ev.key === 'Enter') && theta != null) act(theta); else if (ev.key.toLowerCase() === 'p') cup(); else return; ev.preventDefault();
  });
  $('bBack').onclick = () => go(''); $('bAgain').onclick = () => { if (lesson) { lesson.at = 0; teach(); } else start(game.base); };
  const all = [...document.querySelectorAll('.snd')], showSound = () => all.forEach(b => b.setAttribute('aria-pressed', String(save.sound))); all.forEach(b => { b.onclick = () => { save.sound = !save.sound; keep(); showSound(); SOUND.wake(); }; }); showSound();
  // a shorter note makes the board taller without the window changing, so watch the board itself: drawn again before it is shown, it can never look stretched
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (at !== 'play') return; const r = stage.getBoundingClientRect(); if (r.width !== W || r.height !== H) { size(); tick(0); } }).observe(stage);
  document.addEventListener('keydown', () => document.documentElement.classList.add('keys'), true); document.addEventListener('pointerdown', () => document.documentElement.classList.remove('keys'), true);   // the outline round the board is for keyboards only
  let later = 0; addEventListener('resize', () => { clearTimeout(later); later = setTimeout(() => { if (at === 'play') size(); else showHome(); }, 60); }); addEventListener('hashchange', route);
  route(); requestAnimationFrame(frame); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { bank = {}; if (at === 'home') showHome(); });
  self.MergeMage = { save, tick, act, cup, spotOf, get spin() { return spin; }, get game() { return game; }, get seen() { return seen; }, get busy() { return busy(); }, get lesson() { return lesson; }, get balls() { return balls; }, aim(a) { theta = a; inCup = false; }, load(g) { save.taught = true; save.game = g; game = null; begin(); size(); show(); } };
})();
