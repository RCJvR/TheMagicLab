/* Bubble Bewitcher: the screens and the play. The rules are in engine.js, the pictures in art.js */
(function () {
  'use strict';
  const E = BubbleEngine, A = BubbleArt, WORLDS = BubbleWorlds, LEVELS = BubbleLevels, PER = 25, NEED = 20;
  const $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), touchy = matchMedia('(pointer: coarse)');
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');

  /* ---- what is remembered ---- */
  const KEY = 'bubble-bewitcher';
  let save = { coins: 60, won: {}, tools: {}, given: {}, met: {}, done: [], sound: true };
  try { save = Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private browsing */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* nothing to do */ } all('.coinsN').forEach(n => { n.textContent = save.coins; }); };
  const SOUND = BubbleSound.player(() => save.sound), play = SOUND.play;
  const POWERS = {
    sight: { name: 'Long sight', from: 3, price: 40, text: 'The aiming line shows the whole path, for the rest of this level.' },
    lance: { name: 'Light lance', from: 5, price: 60, text: 'Goes straight through every bubble in its way.' },
    bomb: { name: 'Bubble bomb', from: 8, price: 70, text: 'Bursts everything around the spot where it lands.' },
    drain: { name: 'Colour drain', from: 12, price: 90, text: 'Takes away every bubble of one colour.' }
  };
  const have = p => save.tools[p] || 0;
  const cleared = w => { let n = 0; for (let i = 0; i < PER; i++) if (save.won[w * PER + i]) n++; return n; };
  const starsIn = w => { let n = 0; for (let i = 0; i < PER; i++) n += save.won[w * PER + i] || 0; return n; };
  const worldOpen = w => w === 0 || cleared(w - 1) >= NEED;
  const levelOpen = i => { const w = i / PER | 0, n = i % PER; return !!save.won[i] || (worldOpen(w) && cleared(w) >= n - 1 && (n < 2 || !!save.won[i - 1] || !!save.won[i - 2])) && (n !== 1 || !!save.won[i - 1]); };
  function nextLevel() { for (let i = 0; i < LEVELS.length; i++) if (!save.won[i] && levelOpen(i)) return i; return -1; }

  /* ---- a small box for messages ---- */
  const box = $('box');
  function ask(o) {
    $('boxT').textContent = o.title; $('boxP').textContent = o.text || ''; $('boxP').hidden = !o.text; $('boxPic').hidden = !o.pic; $('boxStars').hidden = o.stars == null;
    if (o.pic) { const c = $('boxPic'), k = c.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, c.width, c.height); o.pic(k); }
    if (o.stars != null) { $('boxStars').textContent = ''; $('boxStars').setAttribute('role', 'img'); $('boxStars').setAttribute('aria-label', plural(o.stars, 'star')); for (let i = 0; i < 3; i++) $('boxStars').append(el('i', i < o.stars ? 'y' : '')); }
    $('boxMore').textContent = ''; if (o.more) o.more($('boxMore'));
    $('boxRow').textContent = '';
    o.buttons.forEach(b => { const n = el('button', b.main ? 'main' : '', b.text); if (b.price) { n.append(el('i', 'coin'), String(b.price)); n.disabled = save.coins < b.price; } n.onclick = () => { box.close(); if (b.price) { save.coins -= b.price; keep(); play('buy'); } if (b.go) b.go(); }; $('boxRow').append(n); });
    box.oncancel = ev => { if (o.must) ev.preventDefault(); else if (o.cancel) o.cancel(); };
    if (!box.open) box.showModal();
    const m = $('boxRow').querySelector('.main:not(:disabled)'); if (m) m.focus({ preventScroll: true });
  }

  /* ---- going places: #reef is a world, #reef-7 a level, so the Back button works ---- */
  let at = 'home', world = 0, level = 0;
  const go = to => { if (location.hash === to || (!to && !location.hash)) route(); else location.hash = to; };
  const toLevel = i => go('#' + WORLDS[i / PER | 0].id + '-' + (i % PER + 1));
  function route() {
    const m = /^#([a-z]+)(?:-(\d+))?$/.exec(location.hash), w = m ? WORLDS.findIndex(q => q.id === m[1]) : -1, n = m && m[2] ? +m[2] - 1 : -1;
    if (box.open) box.close();
    if (w >= 0 && n >= 0 && n < PER && levelOpen(w * PER + n)) { world = w; screen('play'); load(w * PER + n); }
    else if (w >= 0 && worldOpen(w)) { world = w; screen('world'); showWorld(); }
    else { screen('home'); showHome(); }
  }
  function screen(name) {
    at = name; document.body.dataset.at = name; document.title = (name === 'home' ? '' : WORLDS[world].name + ' | ') + 'Bubble Bewitcher'; ['home', 'world', 'play'].forEach(s => { $(s).hidden = s !== name; }); scrollTo(0, 0);
    document.querySelector('meta[name=theme-color]').content = name === 'home' ? '#d5ebdd' : '#131a2b';
  }

  /* ---- home: every world lives in a bubble ---- */
  const DPR = () => Math.min(2, window.devicePixelRatio || 1);
  function globe(c, w, open) {
    const d = c.width = c.height = Math.round(220 * DPR()), k = c.getContext('2d'), r = d / 2;
    k.save(); k.beginPath(); k.arc(r, r, r * 0.95, 0, 7); k.clip(); A.scene(k, d, d, WORLDS[w].id);
    if (!open) { k.globalCompositeOperation = 'saturation'; k.globalAlpha = 0.35; k.fillStyle = '#888'; k.fillRect(0, 0, d, d); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; k.fillStyle = 'rgba(213,235,221,.42)'; k.fillRect(0, 0, d, d); }
    let g = k.createRadialGradient(r * 0.72, r * 0.62, r * 0.3, r * 0.92, r * 0.9, r * 1.12); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(0.45, 'rgba(23,13,54,0)'); g.addColorStop(1, 'rgba(23,13,54,.42)'); k.fillStyle = g; k.fillRect(0, 0, d, d);
    g = k.createRadialGradient(r * 0.8, r * 0.76, r * 0.86, r * 0.8, r * 0.76, r * 1.24); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.7, 'rgba(255,255,255,.34)'); g.addColorStop(1, 'rgba(255,255,255,.1)'); k.fillStyle = g; k.fillRect(0, 0, d, d); k.restore();
    k.lineWidth = d * 0.018; k.strokeStyle = open ? '#ffffff' : '#f0f8f2'; k.beginPath(); k.arc(r, r, r * 0.95, 0, 7); k.stroke();
    g = k.createLinearGradient(r * 0.42, r * 0.26, r * 0.62, r * 0.52); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,.22)'); k.fillStyle = g; k.beginPath(); k.ellipse(r * 0.52, r * 0.38, r * 0.25, r * 0.115, -0.7, 0, 7); k.fill(); k.beginPath(); k.arc(r * 0.29, r * 0.66, r * 0.04, 0, 7); k.fill();
  }
  function showHome() {
    keep(); let stars = 0; for (const k in save.won) stars += save.won[k]; $('allStars').textContent = stars;
    const n = nextLevel(), b = $('goOn'); b.textContent = n < 0 ? 'Play again' : stars ? 'Carry on: ' + WORLDS[n / PER | 0].name + ' ' + (n % PER + 1) : 'Start'; b.onclick = () => toLevel(Math.max(0, n));
    const list = $('worlds'); list.textContent = '';
    WORLDS.forEach((W, w) => {
      const li = el('li'), btn = el('button'), c = el('canvas'), open = worldOpen(w), n = cleared(w); globe(c, w, open);
      btn.append(c, el('b', '', W.name), el('span', '', open ? (n ? n + ' of 25 cleared, ' + plural(starsIn(w), 'star') : '25 levels') : 'Clear ' + NEED + ' levels in ' + WORLDS[w - 1].name));
      if (open) btn.onclick = () => go('#' + W.id); else btn.setAttribute('aria-disabled', 'true');
      li.append(btn); list.append(li);
    });
    const c = $('bow'), d = DPR(), r = c.getBoundingClientRect(); c.width = r.width * d; c.height = r.height * d; const k = c.getContext('2d'), u = Math.min(c.width / 7.6, c.height / 8.4);
    const x0 = c.width / 2 - 0.4 * u, y0 = c.height - 3.5 * u, ball = (q, s, x, y) => { const b = A.bubble(u * s, { c: q, k: '' }); k.drawImage(b, x - b.width / 2, y - b.height / 2); };
    A.crossbow(k, x0, y0, u, { angle: 1.15, pull: 1 }); ball(0, 1, x0, y0); [[1, 0.8, 1.5, -4], [2, 0.58, 3.1, -3.5], [4, 0.44, 0.1, -4.4], [3, 0.36, 3.2, -4.6]].forEach(([q, s, x, y]) => ball(q, s, x0 + x * u, y0 + y * u));
  }

  /* ---- one world: its levels packed like bubbles ---- */
  const cache = new Map();
  function paper(c, id) {                        // a world as wallpaper, painted once for each size
    const d = DPR(), w = Math.round(innerWidth * d), h = Math.round(innerHeight * d), key = id + w + 'x' + h;
    if (!cache.has(key)) { if (cache.size > 3) cache.clear(); const o = el('canvas'); o.width = w; o.height = h; A.scene(o.getContext('2d'), w, h, id); cache.set(key, o); }
    if (c) { c.width = w; c.height = h; c.getContext('2d').drawImage(cache.get(key), 0, 0); } return cache.get(key);
  }
  function showWorld() {
    const W = WORLDS[world], first = world * PER, next = Array.from({ length: PER }, (_, i) => first + i).find(i => !save.won[i] && levelOpen(i));
    paper(document.querySelector('#world .back'), W.id); $('worldT').textContent = W.name; $('worldP').textContent = cleared(world) + ' of 25 cleared, ' + starsIn(world) + ' of 75 stars'; $('twist').textContent = W.twist;
    const list = $('levels'); list.textContent = ''; const d = 43 * DPR();
    for (let i = first; i < first + PER; i++) {
      const li = el('li'), b = el('button'), open = levelOpen(i), s = save.won[i] || 0, pic = open ? A.bubble(d, { c: (i * 5 + (i / 5 | 0)) % 6, k: 'plain' }) : A.bubble(d, { c: -1, k: 'shut' });
      b.append(pic, el('b', '', i - first + 1)); b.setAttribute('aria-label', 'Level ' + (i - first + 1) + (s ? ', ' + plural(s, 'star') : open ? '' : ', still closed'));
      if (s) { const g = el('span', 'got'); for (let j = 0; j < 3; j++) g.append(el('i', j < s ? 'y' : '')); b.append(g); }
      if (i === next) b.className = 'next';
      if (open) b.onclick = () => toLevel(i); else b.setAttribute('aria-disabled', 'true');
      li.append(b); list.append(li);
    }
  }

  /* ---- the level being played ---- */
  const view = $('view'), ctx = view.getContext('2d'), stage = $('stage'), S = E.SHOOT, NEXT = { x: S.x - 5.7, y: S.y + 1.1 };
  let game = null, tries = {}, angle = Math.PI / 2, aiming = false, armed = null, sight = false, flight = null, before = null, ents = [], jolt = null, shift = 0, ended = 0, swapT = 0, clock = 0, tour = null, bank = {}, u = 10, ox = 0, oy = 0, W = 0, H = 0, freedSeen = 0, dropped = 0, pressT = 0, pull = 1, kick = 0, wind = 0;
  const X = x => ox + x * u, Y = y => oy + y * u;
  function load(i) {
    level = i; const L = LEVELS[i]; tries[i] = tries[i] == null ? 0 : tries[i] + 1;
    game = new E.Game({ rows: L[0].split('/'), shots: L[1], seed: L[2], goal: L[3] ? 'free' : 'clear', press: L[4], colours: L[7], bag: L[8] }, tries[i]);
    angle = Math.PI / 2; aiming = !touchy.matches; armed = null; sight = false; flight = before = jolt = null; ents = []; shift = game.shift; ended = 0; freedSeen = 0; dropped = 0; pressT = 0; pull = 1; kick = 0; tour = i === 0 ? { step: 0 } : null;
    $('playT').textContent = WORLDS[world].name + ' ' + (i % PER + 1); document.title = $('playT').textContent + ' | Bubble Bewitcher';
    size(); status(); gifts(); powers(); teach(); keep(); if (document.activeElement) document.activeElement.blur();
    if (i % PER === 0 && i && !save.met[world]) { save.met[world] = 1; keep(); ask({ title: WORLDS[world].name, text: WORLDS[world].twist, pic: k => { A.scene(k, 240, 120, WORLDS[world].id); const kind = { stone: { c: -1 }, wild: { c: -1 }, press: { c: 0 }, mix: { c: 4 } }[WORLDS[world].kind] || { c: 2 }, b = A.bubble(40, Object.assign({ n: 9 }, kind, { k: WORLDS[world].kind === 'press' ? '' : WORLDS[world].kind === 'mix' ? 'star' : WORLDS[world].kind }), 3); k.drawImage(b, 120 - b.width / 2, 60 - b.height / 2); }, buttons: [{ text: 'Play', main: true }] }); }
  }
  // new power-ups arrive two at a time, at set levels
  function gifts() {
    for (const p in POWERS) if (level >= POWERS[p].from && !save.given[p]) {
      save.given[p] = 1; save.tools[p] = have(p) + 2; keep();
      ask({ title: 'New: ' + POWERS[p].name.toLowerCase(), text: POWERS[p].text + ' Here are two to start with.', pic: k => { k.fillStyle = '#51679a'; k.beginPath(); k.arc(120, 60, 52, 0, 7); k.fill(); k.translate(120, 60); k.scale(44, 44); A.POWERS[p](k); }, buttons: [{ text: 'Try it', main: true }] }); return;
    }
  }
  function status() {
    $('playP').textContent = game.goal === 'free' ? 'Fireflies freed: ' + game.freed + ' of ' + game.stars : plural(game.each().filter(q => q[2].c >= 0).length, 'bubble') + ' to clear';
  }
  function powers() {
    const bar = $('powers'); bar.textContent = '';
    for (const p in POWERS) if (save.given[p]) {
      const b = el('button'), c = el('canvas'), n = have(p), on = armed === p || (p === 'sight' && sight); c.width = c.height = 84; const k = c.getContext('2d'); k.translate(42, 42); k.scale(40, 40);
      if (on) { k.save(); k.fillStyle = '#26314a'; k.beginPath(); k.arc(0, 0, 1.02, 0, 7); k.fill(); k.restore(); } A.POWERS[p](k);
      b.append(c, el('b', n ? '' : 'buy', n || '+')); b.title = POWERS[p].name; b.setAttribute('aria-label', POWERS[p].name + ', ' + n + ' left. ' + POWERS[p].text); b.setAttribute('aria-pressed', String(on)); b.onclick = () => use(p); bar.append(b);
    }
  }
  const spend = p => { save.tools[p] = have(p) - 1; keep(); };
  function use(p) {
    if (!game || game.state !== 'play' || flight || tour) return;
    if (p === 'sight' && sight) return;
    if (armed === p) { armed = null; powers(); return; }
    if (!have(p)) { const P = POWERS[p]; ask({ title: P.name, text: P.text + ' You have ' + plural(save.coins, 'coin') + '.', buttons: [{ text: 'Not now' }, { text: 'Buy one', price: P.price, main: true, go() { save.tools[p] = 1; keep(); powers(); } }] }); return; }
    if (p === 'sight') { spend(p); sight = true; play('sight'); say('The aiming line now shows the whole path.'); }
    else if (p === 'drain') {
      ask({ title: 'Drain which colour?', more: m => game.colours().filter(c => game.each().some(q => q[2].c === c && q[2].k !== 'hide')).forEach(c => { const b = el('button'); b.append(A.bubble(58, { c, k: '' })); b.setAttribute('aria-label', A.INK[c].name); b.onclick = () => { box.close(); drain(c); }; m.append(b); }), buttons: [{ text: 'Keep it for later' }] }); return;
    } else { armed = p; play('swap'); say(POWERS[p].name + ' ready. Aim and shoot.'); }
    powers();
  }
  function drain(c) { spend('drain'); play('drain'); const o = game.drain(c); powers(); land(o, S.x, S.y); }
  const say = t => { $('say').textContent = t; };
  function swap() {
    if (!game || flight || armed || game.state !== 'play') return; if (tour && tour.step < 2) return;
    if (game.swap()) { swapT = 1; play('swap'); if (tour && tour.step === 2) { tour.step = 3; teach(); } say('Now ' + A.INK[game.now].name); }
  }

  /* the first level shows how it works, one thing at a time. Each step waits for the right shot */
  const TOUR = [
    { spots: [[0, 7], [0, 8], [1, 7]], c: 0, tip: () => touchy.matches ? 'Drag to aim at the red bubbles, then let go to shoot.' : 'Move the mouse to aim at the red bubbles, then click.' },
    { spots: [[0, 3], [0, 4]], c: 1, tip: () => 'Three or more of one colour pop. Hit the two yellow ones: what hangs below will fall.' },
    { spots: [], c: 2, tip: () => touchy.matches ? 'No red left up there. Tap the small bubble beside the crossbow to swap.' : 'No red left up there. Right-click to swap with the bubble that comes next.' },
    { spots: [[0, 0], [0, 1], [1, 0]], c: 2, tip: () => 'Now finish off the blue ones.' }
  ];
  function teach() {
    const t = $('tip'); t.hidden = !tour; if (!tour) return; if (tour.step > 3) { t.hidden = true; tour = null; return; }
    t.textContent = TOUR[tour.step].tip(); say(t.textContent);
  }
  function mayShoot() {                          // in the tour only a shot that works is let through
    if (!tour) return true; if (tour.step === 2) return false;
    const t = game.trace(angle); return !!t.cell && game.group(t.cell[0], t.cell[1], game.now).length >= 3;
  }

  function shoot() {
    if (!game || flight || ended || game.state !== 'play' || box.open) return;
    if (!mayShoot()) { play('no'); return; }
    const colour = game.now, power = armed, snap = game.rows.map(r => r.map(b => b && Object.assign({}, b))), from = game.shift, o = game.shoot(angle, power); if (!o) return;
    before = { rows: snap, shift: from }; flight = { o, colour, power, t: 0, len: o.run }; armed = null; if (!calm.matches) { pull = 0; kick = 1; } if (power) { spend(power); powers(); } play(power === 'lance' ? 'lance' : 'launch'); $('tip').hidden = true;
    if (!power) swapT = 1;
  }
  function along(path, d) { for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l || i === path.length - 1) { const t = l ? Math.min(1, d / l) : 1; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } d -= l; } return path[0]; }
  /* the shot has arrived: turn what happened into things that move */
  function land(o, x, y) {
    const yy = r => 1 + (r - o.from) * E.STEP, side = v => v / E.WIDE * 2 - 1; before = null; shift = o.from; let last = 0;
    o.popped.forEach(([r, c, b]) => { const px = game.x(r, c), py = yy(r), wait = calm.matches ? 0 : Math.min(0.55, Math.hypot(px - x, py - y) * 0.035); last = Math.max(last, wait); ents.push({ kind: 'pop', x: px, y: py, b, t: -wait }); if (b.k === 'star') ents.push({ kind: 'fly', x: px, y: py, t: -wait }); });
    o.fell.forEach(([r, c, b], i) => { const px = game.x(r, c); ents.push({ kind: 'fall', x: px, y: yy(r), vx: (Math.random() - 0.5) * 5, vy: -2 - Math.random() * 4, b, t: -last * 0.8 - 0.05 - i * 0.012, i }); if (b.k === 'star') ents.push({ kind: 'fly', x: px, y: yy(r), t: -last - 0.2 }); });
    (o.woke || []).forEach(([r, c, k]) => ents.push({ kind: k === 'ice' ? 'chip' : 'puff', x: game.x(r, c), y: yy(r), t: -last * 0.6 }));
    o.grown.forEach(([r, c]) => ents.push({ kind: 'puff', x: game.x(r, c), y: yy(r), t: 0 })); o.stoned.forEach(([r, c]) => ents.push({ kind: 'puff', x: game.x(r, c), y: yy(r), t: 0 }));
    o.bolts.forEach(r => ents.push({ kind: 'bolt', y: yy(r), t: 0 }));
    if (o.power === 'bomb') { ents.push({ kind: 'blast', x, y, t: 0 }); play('bomb', side(x)); } else if (o.power === 'drain' || o.power === 'lance') { /* has its own sound */ } else if (o.popped.length) play('pop', o.popped.length, side(x)); else play('stick', side(x));
    if (o.bolts.length) play('thunder'); if (o.woke && o.woke.some(q => q[2] === 'ice')) play('melt', side(x)); if (o.stoned.length) play('curse');
    if (o.to < o.from && !o.popped.length || (game.level.press && game.fired % game.level.press === 0 && !o.power)) { pressT = 1; play('press'); }
    jolt = o.popped.length ? null : { x, y, t: 0 };
    if (o.fell.length > 3) ents.push({ kind: 'word', x: Math.max(4, Math.min(18, x)), y: Math.min(S.y - 6, y + 1), text: o.fell.length + ' fell', t: -last });
    const got = game.freed - freedSeen; for (let i = 0; i < got; i++) setTimeout(() => play('firefly', i), 250 + i * 160); freedSeen = game.freed;
    status(); say((o.popped.length ? plural(o.popped.length, 'bubble') + ' popped' : 'Nothing popped') + (o.fell.length ? ', ' + o.fell.length + ' fell' : '') + '. ' + plural(game.shots, 'bubble') + ' left to shoot. ' + $('playP').textContent + '.');
    if (tour) { tour.step = tour.step === 3 ? 4 : tour.step + 1; teach(); }
    if (game.state !== 'play') { ended = 0.001; if (game.state === 'won') (o.rest || []).forEach(([r, c, b], i) => { game.rows[r][c] = null; ents.push({ kind: 'fall', x: game.x(r, c), y: yy(r), vx: (Math.random() - 0.5) * 5, vy: -3, b, t: -0.5 - i * 0.01, i }); }); }
  }
  function finish() {
    if (game.state === 'won') {
      const L = LEVELS[level], left = game.shots, stars = left >= L[5] ? 3 : left >= L[6] ? 2 : 1, old = save.won[level] || 0, first = !old, pay = (first ? 12 : 2) + Math.max(0, stars - old) * 4 + Math.min(first ? 20 : 6, left);
      save.won[level] = Math.max(old, stars); save.coins += pay; let extra = '', w = world;
      if (cleared(w) === PER && !save.done.includes(w)) { save.done.push(w); save.coins += 100; for (const p in POWERS) if (save.given[p]) save.tools[p] = have(p) + 1; extra = ' You cleared all of ' + WORLDS[w].name + ': 100 more coins and one of each power-up.'; }
      else if (first && cleared(w) === NEED && WORLDS[w + 1]) extra = ' ' + WORLDS[w + 1].name + ' is now open.';
      keep(); powers(); play('won'); const next = level + 1;
      ask({ title: stars === 3 ? 'Spellbound!' : stars === 2 ? 'Well done' : 'Cleared', stars, text: plural(left, 'bubble') + ' left over. You earn ' + pay + ' coins.' + extra, must: true,
        buttons: [{ text: 'All levels', go: () => go('#' + WORLDS[world].id) }].concat(next < LEVELS.length && levelOpen(next) ? [{ text: 'Next level', main: true, go: () => toLevel(next) }] : [{ text: 'All worlds', main: true, go: () => go('') }]) });
    } else {
      play('lost'); const low = game.state === 'low', n = 5, price = 50;
      ask({ title: low ? 'They reached the crossbow' : 'Out of bubbles', text: low ? 'Sweep away the lowest rows and carry on, or start again.' : game.goal === 'free' ? plural(game.stars - game.freed, 'firefly', 'fireflies') + ' still to free.' : 'So close. ' + $('playP').textContent + '.', must: true,
        buttons: [{ text: low ? 'Sweep' : plural(n, 'more bubble'), price, go() { game.rescue(n); shift = game.shift; ended = 0; status(); if (game.state === 'won') ended = 0.001; } }, { text: 'Try again', main: true, go: () => load(level) }] });
    }
  }

  /* ---- drawing ---- */
  function size() {
    if (at !== 'play') return; const d = DPR(), r = stage.getBoundingClientRect(); W = view.clientWidth; H = view.clientHeight; view.width = Math.round(W * d); view.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    u = Math.min(r.width / (E.WIDE + 0.9), r.height / E.TALL); ox = r.left + (r.width - E.WIDE * u) / 2; oy = r.top + u * 0.15; bank = {};
    const s = $('swap').style; s.width = s.height = 3.6 * u + 'px'; s.left = X(NEXT.x - 1.8) - r.left + 'px'; s.top = Y(NEXT.y - 1.8) - r.top + 'px'; $('tip').style.top = Y(S.y - 3.4) - r.top + 'px';
  }
  function sprite(b, scale) {
    const turn = b.k === 'turn' ? (b.c + 1) % game.level.colours : null, key = b.c + b.k + (b.k === 'fuse' ? b.n : '') + (scale || 1);
    return bank[key] || (bank[key] = A.bubble(u * DPR() * (scale || 1), b, turn));
  }
  function put(b, x, y, scale, big) { const s = sprite(b, big), w = s.width / DPR() * (scale || 1); ctx.drawImage(s, X(x) - w / 2, Y(y) - w / 2, w, w); }
  function guide() {
    if (!aiming || flight || ended || box.open || game.state !== 'play') return; if (tour && tour.step === 2) return;
    if (armed === 'lance') { const dx = Math.cos(angle), dy = -Math.sin(angle), far = Math.min(60, dx ? (E.WIDE / 2 - 0.6) / Math.abs(dx) : 60); ctx.strokeStyle = 'rgba(255,228,138,.4)'; ctx.lineWidth = 2.1 * u; ctx.beginPath(); ctx.moveTo(X(S.x + dx * 2.9), Y(S.y + dy * 2.9)); ctx.lineTo(X(S.x + dx * far), Y(S.y + dy * far)); ctx.stroke(); return; }
    const far = sight || tour ? 0 : 27 - 13 * level / LEVELS.length, t = game.trace(angle, far); let i = 0;
    ctx.fillStyle = armed ? '#ffd35c' : '#ffffff'; for (let d = 3.1 + (calm.matches ? 0 : clock * 2.4 % 1.15); d < t.run - 0.6; d += 1.15) { const p = along(t.path, d); ctx.globalAlpha = far ? 0.95 - 0.7 * d / t.run : 0.9; ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), u * 0.17, 0, 7); ctx.fill(); if (++i > 90) break; }
    ctx.globalAlpha = 1;
    if (t.cell) { const x = X(game.x(t.cell[0], t.cell[1])), y = Y(game.y(t.cell[0])); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = u * 0.14; ctx.setLineDash([u * 0.42, u * 0.3]); ctx.beginPath(); ctx.arc(x, y, u * (armed === 'bomb' ? 4.2 : 0.86), 0, 7); ctx.stroke(); ctx.setLineDash([]); }
  }
  function drawAll(dt) {
    ctx.clearRect(0, 0, W, H); ctx.drawImage(paper(null, WORLDS[world].id), 0, 0, W, H);
    const top = stage.getBoundingClientRect().top;
    ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, H); ctx.clip();
    ctx.fillStyle = 'rgba(15,22,42,.6)'; ctx.fillRect(X(-0.3), top, u * (E.WIDE + 0.6), H); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(X(-0.45), top, u * 0.16, H); ctx.fillRect(X(E.WIDE + 0.3), top, u * 0.16, H);
    const goal = before ? before.shift : game.shift; shift += (goal - shift) * Math.min(1, dt * 7); if (Math.abs(goal - shift) < 0.004) shift = goal;
    const yy = r => 1 + (r - shift) * E.STEP, rows = before ? before.rows : game.rows;
    if (yy(0) > -3) { ctx.fillStyle = '#131a2b'; ctx.fillRect(X(-0.3), top, u * (E.WIDE + 0.6), Math.max(0, Y(yy(0) - 1) - top)); ctx.fillStyle = '#7fe0b0'; ctx.fillRect(X(-0.3), Y(yy(0) - 1.12), u * (E.WIDE + 0.6), u * 0.14); }
    // the line that must not be reached
    const low = game.lowest() - game.shift, line = Y(yy(shift + E.DEAD) - 0.95); ctx.strokeStyle = low >= E.DEAD - 3 ? 'rgba(255,120,110,' + (0.6 + 0.35 * Math.sin(clock * 5)) + ')' : 'rgba(255,255,255,.26)'; ctx.lineWidth = u * 0.12; ctx.setLineDash([u * 0.5, u * 0.5]); ctx.beginPath(); ctx.moveTo(X(0), line); ctx.lineTo(X(E.WIDE), line); ctx.stroke(); ctx.setLineDash([]);
    if (jolt) { jolt.t += dt; if (jolt.t > 0.3) jolt = null; }
    ctx.fillStyle = 'rgba(6,10,24,.34)'; ctx.beginPath(); rows.forEach((q, r) => { const y = yy(r); if (Y(y + 1) < top) return; q.forEach((b, c) => { if (!b) return; const x = X(game.x(r, c) + 0.13), z = Y(y + 0.27); ctx.moveTo(x + u * 0.95, z); ctx.arc(x, z, u * 0.95, 0, 7); }); }); ctx.fill();
    rows.forEach((q, r) => { const y = yy(r); if (Y(y + 1) < top) return; q.forEach((b, c) => { if (!b) return; let x = game.x(r, c), z = y; if (jolt && !calm.matches) { const dx = x - jolt.x, dy = y - jolt.y, d = Math.hypot(dx, dy); if (d > 0.3 && d < 5) { const a = 0.34 * Math.sin(jolt.t / 0.3 * Math.PI) * (1 - d / 5) / d; x += dx * a; z += dy * a; } } put(b, x, z); }); });
    if (tour && !flight && TOUR[tour.step]) { ctx.strokeStyle = '#fff'; ctx.lineWidth = u * 0.2; TOUR[tour.step].spots.forEach(([r, c]) => { if (!game.at(r, c)) return; ctx.beginPath(); ctx.arc(X(game.x(r, c)), Y(yy(r)), u * (1.02 + 0.12 * Math.sin(clock * 5)), 0, 7); ctx.stroke(); }); }
    guide();
    if (flight) { const p = along(flight.o.path, flight.t); if (flight.power === 'lance') { const a = flight.o.path[0]; ctx.strokeStyle = '#ffe48a'; ctx.lineCap = 'round'; ctx.lineWidth = u * 0.9; ctx.beginPath(); ctx.moveTo(X(p[0] + (a[0] - p[0]) * 0.35), Y(p[1] + (a[1] - p[1]) * 0.35)); ctx.lineTo(X(p[0]), Y(p[1])); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = u * 0.35; ctx.stroke(); } else if (flight.power === 'bomb') mark('bomb', p[0], p[1], 1.25); else put({ c: flight.colour, k: '' }, p[0], p[1]); }
    drawEnts(dt); ctx.restore(); drawBow(dt);
  }
  function mark(p, x, y, s) { ctx.save(); ctx.translate(X(x), Y(y)); ctx.scale(u * s, u * s); A.POWERS[p](ctx); ctx.restore(); }
  function drawBow(dt) {
    swapT = Math.max(0, swapT - dt * (pull < 1 ? 3.6 : 6)); kick = Math.max(0, kick - dt * 5);
    if (pull < 1 && kick < 0.7) { const was = pull; pull = Math.min(1, pull + dt * 4.2); wind += (pull - was) * 1.1; }
    const e = swapT * swapT, playing = game.state === 'play', eased = pull * pull * (3 - 2 * pull);
    A.crossbow(ctx, X(S.x), Y(S.y), u, { angle, pull: eased, kick: kick * kick, wind, shots: game.shots, load: armed === 'lance' ? k => { k.save(); k.scale(1.75, 1.75); k.translate(0, -0.15); k.rotate(-Math.PI / 4); A.POWERS.lance(k); k.restore(); } : null });
    if (playing && game.shots > 1) { A.socket(ctx, X(NEXT.x), Y(NEXT.y), u * 1.22); put({ c: game.next, k: '' }, NEXT.x + (S.x - NEXT.x) * e, NEXT.y + (S.y - NEXT.y) * e, 0.86);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = u * 0.17; ctx.lineCap = ctx.lineJoin = 'round'; const x = NEXT.x + 1.95, y = NEXT.y; [[1, -0.3], [-1, 0.3]].forEach(([d, z]) => { ctx.beginPath(); ctx.moveTo(X(x - d * 0.42), Y(y + z)); ctx.lineTo(X(x + d * 0.42), Y(y + z)); ctx.lineTo(X(x + d * 0.18), Y(y + z - 0.22 * d)); ctx.stroke(); }); }
    if (playing && game.shots > 0 && armed !== 'lance' && !(flight && !flight.power && flight.t < 3)) { if (armed) mark(armed, S.x, S.y, 1.35); else put({ c: game.now, k: '' }, S.x + (NEXT.x - S.x) * e, S.y + (NEXT.y - S.y) * e); }
    const L = LEVELS[level]; [0, L[6], L[5]].forEach((n, i) => { ctx.save(); ctx.translate(X(S.x + 4.5 + i * 1.7), Y(S.y + 1.9)); ctx.scale(u * 1.75, u * 1.75); A.star(ctx, game.shots >= n); ctx.restore(); });
    if (game.level.press) { const n = game.level.press - game.fired % game.level.press, x = X(S.x + 6.4), y = Y(S.y - 0.15); pressT = Math.max(0, pressT - dt * 2); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = n === 1 ? '#e23f46' : '#131a2b'; ctx.beginPath(); ctx.roundRect(x - u * 2.3, y - u * 0.8, u * 4.6, u * 1.6, u * 0.8); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '800 ' + u * 0.9 + 'px "Cabinet Grotesk", "Segoe UI", sans-serif'; ctx.fillText('sinks in ' + n, x, y + u * 0.05); }
  }
  function drawEnts(dt) {
    const pan = v => v / E.WIDE * 2 - 1;
    ents = ents.filter(q => {
      const was = q.t; q.t += dt; const t = q.t;
      if (t < 0) { if (q.b) put(q.b, q.x, q.y); return true; }
      if (q.kind === 'pop') {
        const p = t / 0.3; if (p >= 1) return false; const col = q.b.c >= 0 ? A.INK[q.b.c].c : '#efe3c8';
        if (p < 0.3) { ctx.globalAlpha = 1 - p * 2; put(q.b, q.x, q.y, 1 + p * 0.9); ctx.globalAlpha = 1; }
        ctx.strokeStyle = '#fff'; ctx.globalAlpha = 1 - p; ctx.lineWidth = u * 0.2 * (1 - p); ctx.beginPath(); ctx.arc(X(q.x), Y(q.y), u * (0.9 + p * 0.75), 0, 7); ctx.stroke(); ctx.fillStyle = A.mix(col, '#ffffff', 0.35);
        if (!calm.matches) for (let i = 0; i < 6; i++) { const a = i * 1.047 + q.x, d = 0.5 + p * 1.7; ctx.beginPath(); ctx.arc(X(q.x + Math.cos(a) * d), Y(q.y + Math.sin(a) * d + p * p * 0.8), u * 0.22 * (1 - p), 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1; return true;
      }
      if (q.kind === 'fall') {
        q.vy += 62 * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.x < 1 || q.x > 21) q.vx *= -1; put(q.b, q.x, q.y);
        if (q.y > S.y - 0.4 && !q.in) { q.in = 1; if (q.i < 9) play('drop', q.i, pan(q.x)); }
        return q.y < E.TALL + 3;
      }
      if (q.kind === 'puff' || q.kind === 'chip') { const p = t / 0.35; if (p >= 1) return false; ctx.globalAlpha = 1 - p; ctx.fillStyle = q.c || (q.kind === 'chip' ? '#e6f8ff' : '#dfe8e4'); for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.4, d = 0.6 + p * 1.2; ctx.beginPath(); if (q.kind === 'chip') { const x = X(q.x + Math.cos(a) * d), y = Y(q.y + Math.sin(a) * d + p * p); ctx.moveTo(x, y - u * 0.3); ctx.lineTo(x + u * 0.2, y + u * 0.2); ctx.lineTo(x - u * 0.2, y + u * 0.1); } else ctx.arc(X(q.x + Math.cos(a) * d), Y(q.y + Math.sin(a) * d), u * 0.42 * (1 - p), 0, 7); ctx.fill(); } ctx.globalAlpha = 1; return true; }
      if (q.kind === 'bolt') { const p = t / 0.4; if (p >= 1) return false; ctx.globalAlpha = 1 - p; ctx.strokeStyle = '#ffe66b'; ctx.lineWidth = u * 0.5 * (1 - p * 0.6); ctx.lineJoin = 'round'; ctx.beginPath(); for (let x = 0; x <= 22; x += 1.6) ctx.lineTo(X(x), Y(q.y + Math.sin(x * 7 + (t * 20 | 0)) * 0.6)); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth *= 0.4; ctx.stroke(); ctx.globalAlpha = 1; return true; }
      if (q.kind === 'blast') { const p = t / 0.45; if (p >= 1) return false; ctx.globalAlpha = (1 - p) * 0.8; ctx.fillStyle = '#ffd35c'; ctx.beginPath(); ctx.arc(X(q.x), Y(q.y), u * 4.6 * Math.sqrt(p), 0, 7); ctx.arc(X(q.x), Y(q.y), u * 4.6 * p, 0, 7, true); ctx.fill(); ctx.globalAlpha = 1; return true; }
      if (q.kind === 'fly') { const p = t / 1.5; if (p >= 1) return false; const x = q.x + Math.sin(t * 5 + q.y) * 1.3, y = q.y - p * p * 26, g = ctx.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), u * 1.5); g.addColorStop(0, '#fffbd0'); g.addColorStop(0.3, '#ffe35cb0'); g.addColorStop(1, '#ffe35c00'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X(x), Y(y), u * 1.5, 0, 7); ctx.fill(); return true; }
      if (q.kind === 'word') { const p = t / 1.1; if (p >= 1) return false; ctx.globalAlpha = Math.min(1, (1 - p) * 2.5); ctx.font = '800 ' + u * 1.7 + 'px "Cabinet Grotesk", "Segoe UI", sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = u * 0.4; ctx.lineJoin = 'round'; ctx.strokeStyle = '#131a2b'; ctx.fillStyle = '#fff'; ctx.strokeText(q.text, X(q.x), Y(q.y - p * 2)); ctx.fillText(q.text, X(q.x), Y(q.y - p * 2)); ctx.globalAlpha = 1; return true; }
      return was < 0;
    });
  }
  function step(dt) {
    if (at !== 'play' || !game) return; clock += dt;
    if (held) { angle = Math.max(E.LOW, Math.min(Math.PI - E.LOW, angle + held * dt * 1.1)); aiming = true; }
    if (flight) { flight.t += dt * (flight.power === 'lance' ? 90 : 58); if (flight.t >= flight.len) { const f = flight, p = f.o.path[f.o.path.length - 1]; flight = null; if (f.power === 'lance') { land(f.o, S.x, S.y); } else { const [r, c] = f.o.cell; land(f.o, game.x(r, c), 1 + (r - f.o.from) * E.STEP); } } }
    drawAll(dt);
    if (ended && !box.open) { ended += dt; if (ended > 0.9 && !ents.some(q => q.kind === 'fall') || ended > 2.4) { ended = 0; finish(); } }
  }
  let lastT = 0, held = 0; function frame(t) { const dt = Math.min(0.1, (t - lastT) / 1000 || 0.016); lastT = t; step(dt); requestAnimationFrame(frame); }

  /* ---- hands: mouse, finger and keys ---- */
  function point(ev) {
    const x = (ev.clientX - ox) / u, y = (ev.clientY - oy) / u; if (y > S.y - 1.3) { aiming = ev.pointerType === 'mouse' && aiming && y < S.y + 0.5; return false; }
    angle = Math.max(E.LOW, Math.min(Math.PI - E.LOW, Math.atan2(S.y - y, x - S.x))); aiming = true; return true;
  }
  let down = null;
  stage.addEventListener('pointerdown', ev => { if (ev.button || ev.target.id === 'swap') return; down = ev.pointerId; try { stage.setPointerCapture(down); } catch (e) { /* gone already */ } point(ev); });
  stage.addEventListener('pointermove', ev => { if (down === null ? ev.pointerType === 'mouse' : ev.pointerId === down) point(ev); });
  stage.addEventListener('pointerup', ev => { if (ev.pointerId !== down || ev.button) return; down = null; if (point(ev)) shoot(); else if (Math.abs((ev.clientX - ox) / u - S.x) < 2.8) swap(); if (ev.pointerType !== 'mouse') aiming = false; });
  stage.addEventListener('pointercancel', () => { down = null; aiming = false; });
  $('play').addEventListener('contextmenu', ev => { ev.preventDefault(); if (ev.pointerType !== 'touch') swap(); });
  $('swap').onclick = ev => { ev.stopPropagation(); swap(); };
  document.addEventListener('keydown', ev => {
    if (at !== 'play' || box.open || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key === 'ArrowLeft') held = ev.shiftKey ? 0.3 : 1; else if (ev.key === 'ArrowRight') held = ev.shiftKey ? -0.3 : -1; else if (ev.key.toLowerCase() === 'x') swap(); else if ((ev.key === ' ' || ev.key === 'ArrowUp') && !(ev.target.closest && ev.target.closest('button'))) shoot(); else return; ev.preventDefault();
  });
  document.addEventListener('keyup', ev => { if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') held = 0; });
  $('bBack').onclick = () => go('#' + WORLDS[world].id); $('bAgain').onclick = () => { if (!flight) load(level); }; document.querySelector('#world .home').onclick = () => go('');
  const showSound = () => all('.snd').forEach(b => b.setAttribute('aria-pressed', String(save.sound))); all('.snd').forEach(b => { b.onclick = () => { save.sound = !save.sound; keep(); showSound(); SOUND.wake(); }; }); showSound();
  addEventListener('hashchange', route); addEventListener('blur', () => { held = 0; });
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (at === 'play' && (view.clientWidth !== W || view.clientHeight !== H)) size(); }).observe(view);
  document.addEventListener('keydown', () => document.documentElement.classList.add('keys'), true); document.addEventListener('pointerdown', () => document.documentElement.classList.remove('keys'), true);   // the outline round the board is for keyboards only
  let wait = 0; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => { if (at === 'play') size(); else if (at === 'world') showWorld(); }, 60); });
  keep(); route(); requestAnimationFrame(frame);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { bank = {}; });
  self.BubbleBewitcher = { save, step, shoot, use, swap, load, drain, toLevel, get game() { return game; }, get flight() { return flight; }, aim(a) { angle = a; aiming = true; } };
})();
