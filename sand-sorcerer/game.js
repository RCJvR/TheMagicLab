/* Sand Sorcerer: drawing, sound, taps and dialogs. The rules are in engine.js. */
(function () {
  'use strict';
  const E = SandEngine, A = SandArt, C = SandContainers, { W, H } = E, COUNT = SandLevels.length;
  const $ = id => document.getElementById(id);
  const VERSION = (document.currentScript.src.match(/\?.*/) || [''])[0];        // so the worker is never an older copy
  const stage = $('stage'), view = $('view'), taps = $('taps'), tip = $('tip');
  let ctx = view.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- what you can buy and win ---- */
  // from: the level (counted from 0) where a tool is handed out, with two to try
  const TOOLS = {
    place:   { name: 'Extra place', price: 60, from: 3, text: 'Adds one more place to the belt for this level.' },
    broom:   { name: 'Broom', price: 50, from: 6, text: 'Sweeps the lowest sand out of the frame and into the containers waiting for it.' },
    hook:    { name: 'Hook', price: 30, from: 12, text: 'Lifts a container off the belt and puts it back at the front of its queue.' },
    rainbow: { name: 'Rainbow pot', price: 70, from: 16, text: 'Goes on the belt and collects 600 grains of any colour. It needs a free place.' },
    stir:    { name: 'Stir', price: 60, from: 25, text: 'Deals the queues again with useful colours in front, melts ice, unties ropes and uncovers every "?".' },
    vanish:  { name: 'Vanishing spell', price: 120, from: 34, text: 'Clears one colour completely: its sand and all of its containers.' }
  };
  const UPGRADES = {
    pour:  { name: 'Wider funnels', prices: [120, 240, 420, 700], text: 'Containers fill faster.' },
    motor: { name: 'Belt motor', prices: [120, 240, 420, 700], text: 'The belt runs faster.' },
    lamp:  { name: 'Lantern', prices: [200, 450, 800], text: 'Uncovers "?" containers one row further back.' },
    purse: { name: 'Bigger purse', prices: [150, 300, 500, 800, 1200], text: 'Every picture pays 10% more coins.' }
  };
  const NEWS = {                                 // new things, at the level where they start
    1: ['bonus', 'Bonus coins', 'Two coin goals sit above every picture. Beat the clock, and keep to the limit of containers on the belt at once (or use no tools). Each pays 15 coins, and you spend coins in the workshop at the top.'],
    10: ['hide', 'Mystery containers', 'A container marked "?" shows its colour only when it reaches the front of its queue.'],
    20: ['ice', 'Frozen containers', 'A frozen container cannot go yet. Once it is at the front, each container you fill melts one layer of ice.'],
    60: ['tie', 'Tied containers', 'Two containers on one rope go together. Both must be at the front, and the belt needs two free places.'],
    100: ['pin', 'Pins', 'Sand runs round a pin in the picture, so the colours come down in a different order.']
  };
  const PAY = [20, 30, 45], BONUS = 15, CHEST = 150;   // coins: normal, hard and very hard pictures; each bonus goal; a finished room

  /* ---- saved between visits ---- */
  const KEY = 'sand-sorcerer-2';
  let save = { coins: 60, level: 0, open: 0, won: {}, fails: {}, tools: {}, ups: {}, met: [], chests: [], gold: [], style: 'jar', styles: ['jar'], sound: true };
  try { save = Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private browsing */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* nothing to do */ } };
  const have = t => save.tools[t] || 0, up = u => save.ups[u] || 0;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

  /* ---- colours ---- */
  const toRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const css = c => `rgb(${c.join()})`;
  const nameOf = c => Array.isArray(c) ? c[0] : c, hexOf = c => Array.isArray(c) ? c[1] : A.COLOURS[c];   // a photo brings its own colours: [name, hex]
  const TONE = [-0.16, -0.09, -0.04, 0, 0, 0.05, 0.11, 0.24];   // light and dark grains
  const tone = (c, t) => mix(c, t < 0 ? [20, 20, 45] : [255, 255, 255], Math.abs(t));
  const swatch = col => { const c = toRGB(hexOf(col)); return { name: nameOf(col), base: css(c), dark: css(mix(c, [20, 24, 50], 0.3)), light: css(mix(c, [255, 255, 255], 0.38)), glass: css(c.map(v => Math.round(v * 0.78))), tile: C.tile(TONE.map(t => css(tone(c, t)))) }; };
  function palette(names) {
    return [null].concat(names.map(col => {
      const c = toRGB(hexOf(col)), grains = TONE.map(t => tone(c, t));
      return Object.assign(swatch(col), { css: grains.map(css), n: grains.map(g => (255 << 24) | (g[2] << 16) | (g[1] << 8) | g[0]) });
    }));
  }
  function paintSand(cv, g, shade, pal) {
    const c = cv.getContext('2d'), im = c.createImageData(W, H), px = new Uint32Array(im.data.buffer);
    for (let i = 0; i < W * H; i++) px[i] = g[i] ? pal[g[i]].n[shade[i]] : 0;
    c.putImageData(im, 0, 0);
  }
  const anyShade = (() => { const r = E.rng(3), s = new Uint8Array(W * H); for (let i = 0; i < s.length; i++) s[i] = r() * 8; return s; })();

  /* ---- sound: a soft hiss while sand runs, a small note when a bucket fills ---- */
  let ac = null, hiss = null, run = 0, heard = [0, 0], woke = 0;
  // Called on every tap. Phones stop the sound for a call, a lock screen or another app, sometimes
  // for good, so ask for it back each time, and start afresh if it claims to run but its clock stands still
  function wake() {
    if (!save.sound) return;
    const now = performance.now();
    if (ac && (ac.state === 'closed' || (now - heard[0] > 1000 && ac.currentTime === heard[1] && now - woke > 1000 && woke > heard[0]))) {
      try { ac.close().catch(() => {}); } catch (e) { /* already closed */ }
      ac = hiss = null;
    }
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource(), f = ac.createBiquadFilter();
      src.buffer = buf; src.loop = true; f.type = 'bandpass'; f.frequency.value = 5200; f.Q.value = 0.7;
      hiss = ac.createGain(); hiss.gain.value = 0;
      src.connect(f).connect(hiss).connect(ac.destination); src.start();
    }
    if (ac.currentTime !== heard[1]) heard = [now, ac.currentTime];
    if (ac.state !== 'running') ac.resume().catch(() => {});
    woke = now;
  }
  function note(freq, when, len, vol, type) {
    if (!ac || !save.sound || (ac.state !== 'running' && performance.now() - woke > 500)) return;   // no pile of notes for later
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when;
    o.type = type || 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + 0.02);
  }
  const SCALE = [392, 440, 523, 587, 659, 784, 880, 1047];

  /* ---- the level being played ---- */
  let level = 0, pal, pic, game, par, beltGoal, hard, usedTool, pins = 0, photo = null;   // photo: the photo level being played, if any
  const sand = document.createElement('canvas'); sand.width = W; sand.height = H;
  const sandCtx = sand.getContext('2d'), img = sandCtx.createImageData(W, H), px32 = new Uint32Array(img.data.buffer);
  let bits = [], leaving = [], bump = [], shakeT = 0, pour = 0, fills = 0, startedAt = 0, ended = 0;

  function load(i) {
    level = Math.max(0, Math.min(COUNT - 1, i)); photo = null;
    save.level = level; keep();
    start(A.picture(level), SandLevels[level], level + 11);
  }
  function loadPhoto(p) {
    photo = p;
    start({ name: p.name, grid: P.unpack(p.sand), colours: p.colours }, p.deal, p.id + 1000);
  }
  const reload = () => photo ? loadPhoto(photo) : load(level);
  function start(picture, deal, seed) {
    const [slots, secs, belt, pinned, tough, queues] = deal;
    pic = picture; pal = palette(pic.colours); pins = pinned;
    const grid = pins ? E.pin(pic.grid, pins) : pic.grid;
    game = new E.Game(grid, E.unpack(queues, grid), { seed, slots, rate: 1 + up('pour') / 6, speed: 1 + up('motor') * 0.09, see: 1 + up('lamp') });
    par = secs; beltGoal = belt; hard = tough; usedTool = false;
    bits = []; leaving = []; bump = game.cols.map(() => 0); fills = 0; startedAt = 0; ended = 0; shakeT = 0;
    pour = calm.matches ? 0.99 : 0;
    $('title').textContent = pic.name;
    document.title = pic.name + ' | Sand Sorcerer';
    tip.hidden = true;
    makeTaps(); status(); goals(true); toolbar(); purse(); layout();
  }
  const HARD = ['', 'Hard', 'Very hard'];
  function status() {
    const n = game.waiting() + game.slots.filter(Boolean).length;
    $('status').textContent = `${photo ? 'My photo' : 'Level ' + (level + 1)}: ${n} left`;
  }
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const elapsed = () => startedAt ? (game.t - startedAt) / 60 : 0;
  const inTime = () => elapsed() <= par;
  const second = () => beltGoal ? game.peak <= beltGoal : !usedTool;
  let goalText = '';
  function goals(force) {
    const a = inTime() ? clock(Math.ceil(par - elapsed())) : 'Time', b = beltGoal ? `${game.slots.filter(Boolean).length} on the belt, max ${beltGoal}` : 'No tools';
    const key = a + b + inTime() + second();
    if (!force && key === goalText) return;
    goalText = key;
    const ul = $('goals'); ul.textContent = '';
    const pill = (ok, text) => { const li = el('li', ok ? 'ok' : 'no'); if (ok) li.append(el('i', 'coin')); li.append(el('span', '', text), el('span', 'sr', ok ? ', bonus still open' : ', bonus missed')); return li; };
    if (hard) ul.append(el('li', 'hard', HARD[hard]));
    ul.append(pill(inTime(), a), pill(second(), b));
  }
  function purse() { $('coins').textContent = save.coins; $('shopCoins').textContent = save.coins; }

  /* ---- layout, in grains: the picture is 120 wide ---- */
  let S = 1, DPR = 1, ox = 0, oy = 0, L = null;
  const BW = 15, BH = 15;                      // a bucket
  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    DPR = Math.min(3, window.devicePixelRatio || 1);
    const k = game.cols.length, colGap = 25, qw = k * colGap;
    const tall = { w: 146, h: 237, qx: 73, qy: 184, rows: 2 };
    const wide = { w: 146 + 14 + qw + 8, h: 178, qx: 146 + 8 + qw / 2 + 3, qy: 24, rows: 8 };
    const fit = o => Math.min(w / o.w, h / o.h);
    L = fit(wide) > fit(tall) ? wide : tall;
    L.wide = L === wide;
    S = fit(L);
    const snap = Math.floor(S * DPR) / DPR;     // whole pixels per grain look crisper
    if (snap > S * 0.93) S = snap;
    view.width = Math.round(w * DPR); view.height = Math.round(h * DPR);
    ox = Math.round((w - L.w * S) / 2 * DPR) / DPR;
    oy = Math.round(Math.max(0, L.wide ? (h - L.h * S) / 2 : Math.min(14, (h - L.h * S) / 3)) * DPR) / DPR;
    L.px = 13; L.py = 8;                        // top left of the sand
    L.by = L.py + H + 13;                       // where buckets stand on the back straight
    L.colX = i => L.qx + (i - (k - 1) / 2) * colGap;
    L.gap = 19;
    // as many rows as fit above the "+n" line
    L.rows = Math.max(2, Math.min(8, 1 + Math.floor((h / S - oy / S - L.qy - BH - 21) / L.gap)));
    [...taps.children].forEach((b, i) => {
      b.style.left = ox + (L.colX(i) - colGap / 2 + 0.5) * S + 'px'; b.style.top = oy + (L.qy - 5) * S + 'px';
      b.style.width = (colGap - 1) * S + 'px'; b.style.height = (BH + 9) * S + 'px';
    });
    tip.style.top = oy + (L.py + 5) * S + 'px';
    tip.style.left = ox + (L.px + W / 2) * S + 'px';
  }
  new ResizeObserver(() => { if (game) layout(); }).observe(stage);

  function makeTaps() {
    taps.textContent = '';
    game.cols.forEach((_, i) => {
      const b = document.createElement('button');
      b.className = 'tap';
      // pointerdown feels instant; click is left for the keyboard and screen readers
      b.addEventListener('pointerdown', e => { if (e.button === 0) { b.dataset.t = Date.now(); send(i); } });
      b.addEventListener('click', () => { if (Date.now() - (b.dataset.t || 0) > 700) send(i); });
      taps.appendChild(b);
    });
    labels();
  }
  const ICE = n => n ? `, frozen, ${n} to melt` : '';
  function labels() {
    [...taps.children].forEach((b, i) => {
      const f = game.cols[i][0];
      b.setAttribute('aria-label', f ? `Send the ${pal[f.c].name} container from queue ${i + 1}${ICE(f.ice)}${f.tie ? ', tied to another container' : ''}` : `Queue ${i + 1} is empty`);
      b.style.cursor = f ? 'pointer' : 'default';
    });
  }
  const WHY = { full: 'The belt is full', ice: 'That container is still frozen', tied: 'The container tied to it is not at the front yet' };
  let tipT = 0;
  function hint(text, steps) { tip.textContent = text; tip.hidden = false; tipT = steps || 0; }

  function send(i) {
    wake();
    if (pour < 1 || game.state !== 'play' || !game.cols[i] || !game.cols[i].length) return;
    const no = game.why(i);
    if (no) {
      shakeT = 18; note(150, 0, 0.14, 0.12, 'square'); $('say').textContent = WHY[no];
      hint(no === 'full' && game.free() ? 'Tied containers need two free places' : WHY[no], 110);
      return;
    }
    if (!startedAt) startedAt = game.t;
    tip.hidden = true;
    game.send(i).forEach(k => { bump[k] = 1; });
    note(330, 0, 0.1, 0.1);
    labels(); status(); goals();
  }
  addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]') || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[1-9]$/.test(e.key)) send(+e.key - 1);
  });

  /* ---- one step of the game, sixty a second ---- */
  function tick() {
    if (pour < 1) {
      pour = Math.min(1, pour + 1 / 70);
      run += (Math.sin(Math.PI * pour) * 0.75 - run) * 0.12;       // the picture can be heard pouring in
      if (pour === 1) begin();
      return;
    }
    if (ended) { ended++; if (ended === 50) finish(); }
    else {
      const ice = game.cols.reduce((n, q) => n + (q[0] ? q[0].ice : 0), 0), count = game.waiting();
      game.step();
      run += (Math.sqrt(Math.min(1, game.taken.length / 9)) - run) * 0.12;     // the root keeps a thin trickle audible
      const some = calm.matches ? 0 : 5;
      game.taken.forEach((g, k) => {
        if (k < some) bits.push({ x: g[0] + 0.5, y: H - 0.5, vx: 0, vy: 0.5, col: pal[g[1]].css[g[2]], slot: g[3], life: 26 });
      });
      game.filled.forEach(([i, b]) => {
        const [x, y] = E.beltXY(game.slotPos(i));
        leaving.push({ b, x, y, t: 0 });
        note(SCALE[fills++ % SCALE.length], 0, 0.35, 0.16); note(SCALE[(fills + 1) % SCALE.length] * 2, 0.06, 0.25, 0.05);
      });
      if (game.filled.length || count !== game.waiting()) { status(); labels(); }
      if (ice !== game.cols.reduce((n, q) => n + (q[0] ? q[0].ice : 0), 0)) { note(1568, 0.05, 0.2, 0.07); labels(); }
      if (game.t % 10 === 0) goals();
      if (tipT && !--tipT) tip.hidden = true;
      if (game.state !== 'play') { goals(); ended = 1; if (game.state === 'won') [523, 659, 784, 1047].forEach((f, k) => note(f, 0.15 + k * 0.1, 0.5, 0.14)); else note(130, 0, 0.4, 0.14, 'square'); }
    }
    if (ended) run *= 0.85;
    for (const p of bits) {
      p.vy += 0.09; p.y += p.vy; p.x += p.vx; p.life--;
      if (p.slot >= 0) p.x += (E.beltXY(game.slotPos(p.slot))[0] - p.x) * 0.12;
    }
    bits = bits.filter(p => p.life > 0 && (p.slot < 0 || p.y < H + 8));
    leaving.forEach(l => l.t++); leaving = leaving.filter(l => l.t < 40);
    bump = bump.map(v => v < 0.02 ? 0 : v * 0.8);
    if (shakeT) shakeT--;
  }

  // the picture has poured in: hand out a new tool, explain a new obstacle, or give the first tip
  function begin() {
    if (photo) return;
    if (level === 0 && !save.won[0]) hint('Tap a container to put it on the belt. It only collects its own colour, from the bottom of the picture.');
    const fresh = Object.keys(TOOLS).find(t => level >= TOOLS[t].from && !save.met.includes(t));
    if (fresh) {
      save.met.push(fresh); save.tools[fresh] = have(fresh) + 2; keep(); toolbar();
      tell(c => icon(c, fresh, 75, 20, 110), 'New tool: ' + TOOLS[fresh].name.toLowerCase(), TOOLS[fresh].text + ' Here are two to start with.');
    } else if (NEWS[level] && !save.met.includes(NEWS[level][0])) {
      const [kind, title, text] = NEWS[level];
      save.met.push(kind); keep(); tell(c => example(c, kind), title, text);
    }
  }
  function tell(paint, title, text) {
    const c = $('news').querySelector('canvas').getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 240, 150); paint(c);
    $('newsT').textContent = title; $('newsP').textContent = text; open('news');
  }

  const line = (text, coins, miss) => { const li = el('li', miss ? 'miss' : ''); li.append(el('span', '', text)); if (coins) { const s = el('span', 'coins'); s.append(el('i', 'coin'), el('span', '', '+' + coins)); li.append(s); } else li.append(el('span', '', miss || 'Earned before')); return li; };
  function finish() {
    if (game.state !== 'won') {
      if (!photo) { save.fails[level] = (save.fails[level] || 0) + 1; keep(); }
      $('bSkip').hidden = !!photo || save.fails[level] < 3 || level >= COUNT - 1;
      rescue(); open('stuck'); return;
    }
    // bits of save.won: 1 = collected, 2 = in time, 4 = belt or no tools. Each pays once
    const was = (photo ? photo.won : save.won[level]) || 0, bonus = photo ? 5 : BONUS, now = 1 | (inTime() ? 2 : 0) | (second() ? 4 : 0), more = 1 + up('purse') / 10;
    const pay = [was & 1 ? 5 : photo ? 10 + 10 * hard : PAY[hard], was & 2 ? 0 : bonus, was & 4 ? 0 : bonus].map(n => Math.round(n * more));
    const list = $('wonList'); list.textContent = '';
    list.append(line(was & 1 ? 'Collected again' : 'Picture collected', pay[0]));
    list.append(now & 2 ? line(`In time: ${clock(elapsed())} of ${clock(par)}`, pay[1]) : line(`Time: ${clock(elapsed())}, bonus under ${clock(par)}`, 0, 'Missed'));
    const goal = beltGoal ? `Never more than ${beltGoal} containers on the belt` : 'No tools used';
    list.append(now & 4 ? line(goal, pay[2]) : line(goal, 0, 'Missed'));
    const sum = pay[0] + (now & 2 ? pay[1] : 0) + (now & 4 ? pay[2] : 0);
    save.coins += sum;
    if (photo) { photo.won = was | now; keepPhotos(); }
    else { save.won[level] = was | now; delete save.fails[level]; save.open = Math.max(save.open, Math.min(COUNT - 1, level + 1)); }
    keep(); purse();
    paintSand($('won').querySelector('canvas'), pic.grid, anyShade, pal);
    $('wonT').textContent = pic.name;
    $('wonP').textContent = `${sum} coins earned. You have ${save.coins}.`;
    $('won').querySelector('[data-do=next]').textContent = photo ? `Back to level ${level + 1}` : level >= COUNT - 1 ? 'Play it again' : 'Next picture';
    $('won').querySelector('[data-do=gallery]').textContent = photo ? 'My photos' : 'Gallery';
    open('won');
  }
  /* ---- stickers: one for each finished room, gold once all its bonus goals are met ---- */
  const K = SandStickers, inRoom = r => [...Array(A.SIZE).keys()].map(k => save.won[r * A.SIZE + k] || 0);
  const hung = r => inRoom(r).filter(Boolean).length;
  const goalsMet = r => inRoom(r).reduce((n, w) => n + [1, 2, 4].filter(x => w & x).length, 0);
  const done = r => hung(r) === A.SIZE, golden = r => goalsMet(r) === A.SIZE * 3;
  // the next prize to hand out: [room, gold], or null
  function prizeDue() {
    for (let r = 0; r < A.ROOMS.length; r++) {
      if (done(r) && !save.chests.includes(r)) return [r, false];
      if (golden(r) && !save.gold.includes(r)) return [r, true];
    }
    return null;
  }
  function openChest([r, gold]) {
    const kinds = gold ? [] : Object.keys(TOOLS).filter(t => save.met.includes(t)), gifts = {};
    if (kinds.length) [r, r + 3].forEach(n => { const t = kinds[n % kinds.length]; gifts[t] = (gifts[t] || 0) + 1; });
    save[gold ? 'gold' : 'chests'].push(r); save.coins += CHEST;
    Object.keys(gifts).forEach(t => { save.tools[t] = have(t) + gifts[t]; }); keep(); purse(); toolbar();
    $('chestPic').src = K.src(r, gold); $('chestPic').alt = `Sticker: ${K.name(r)}`;
    $('chestPic').style.animation = 'none'; void $('chestPic').offsetWidth; $('chestPic').style.animation = '';
    $('chestT').textContent = gold ? `${K.name(r)} turns gold` : `You won a sticker: ${K.name(r)}`;
    $('chestP').textContent = gold ? `Every goal in "${A.ROOMS[r].name}" is met.` : `All twenty pictures in "${A.ROOMS[r].name}" are on the wall. There is more in the chest:`;
    const ul = $('chestList'); ul.textContent = ''; ul.append(line('Coins', CHEST));
    Object.keys(gifts).forEach(t => { const li = line(TOOLS[t].name, 0, '+' + gifts[t]); li.className = ''; ul.append(li); });
    [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.09, 0.5, 0.12));
    open('chest');
  }
  let bookFrom = null;                           // where closing the book leads
  function showBook(back) {
    bookFrom = back || null;
    const ul = $('pages'); ul.textContent = '';
    let n = 0;
    A.ROOMS.forEach((room, r) => {
      const li = el('li'), b = el('button'), im = el('img'), won = done(r), gold = golden(r);
      im.src = K.src(r, gold); im.alt = ''; im.width = im.height = 110;
      b.append(im, el('strong', '', won ? K.name(r) : room.name), el('small', '', won ? (gold ? 'Gold' : `${goalsMet(r)} of ${A.SIZE * 3} goals`) : `${hung(r)} of ${A.SIZE} pictures`));
      if (won) { n++; b.setAttribute('aria-label', `${K.name(r)} sticker${gold ? ', gold' : ''}. Look closer`); b.onclick = () => lookAt(r); }
      else { li.className = 'todo'; b.disabled = true; }
      li.append(b); ul.append(li);
    });
    $('bookTally').textContent = `${n} of ${K.count}`;
    open('book');
  }
  function lookAt(r) {
    const gold = golden(r);
    $('onePic').src = K.src(r, gold); $('onePic').alt = `Sticker: ${K.name(r)}`;
    $('oneT').textContent = K.name(r);
    $('oneP').textContent = `Won in room ${r + 1}, "${A.ROOMS[r].name}". ` + (gold ? 'Every goal is met, so it is gold.' : `${goalsMet(r)} of ${A.SIZE * 3} goals met. Meet them all to turn it gold.`);
    $('one').showModal();
  }

  /* ---- tools ---- */
  const met = t => save.met.includes(t);
  function toolbar() {
    const bar = $('tools'); bar.textContent = '';
    Object.keys(TOOLS).filter(met).forEach(t => {
      const b = el('button'), c = el('canvas'), n = have(t);
      c.width = c.height = 80; icon(c.getContext('2d'), t, 0, 0, 80);
      b.append(c, el('b', n ? '' : 'buy', n || '+'));
      b.title = TOOLS[t].name + '. ' + TOOLS[t].text;
      b.setAttribute('aria-label', `${TOOLS[t].name}, ${n ? n + ' left' : 'none left, buy one for ' + TOOLS[t].price + ' coins'}`);
      b.onclick = () => use(t);
      bar.append(b);
    });
  }
  const ready = () => pour >= 1 && !(ended && game.state === 'won') && (game.state === 'play' || game.state === 'stuck');
  // why a tool would do nothing right now, or ''
  function idle(t) {
    if (t === 'place' && game.slots.length >= E.MOST) return 'The belt cannot get any longer';
    if (t === 'rainbow' && !game.free()) return 'The belt has no free place for it';
    if (t === 'hook' && !game.slots.some(b => b && !b.wild)) return 'There is no container on the belt to lift off';
    if (t === 'stir' && !game.waiting()) return 'No containers are waiting';
    return '';
  }
  function use(t) {
    wake();
    if (!ready()) return;
    const no = idle(t);
    if (no) { hint(no, 130); $('say').textContent = no; return; }
    if (!have(t)) { shop(t); return; }
    if (t === 'hook') return choose('Lift off which container?', 'It goes back to the front of its queue and keeps the sand it has.', game.slots.map((b, i) => b && !b.wild && { b, i, text: `${Math.round(b.got / b.cap * 100)}% full` }).filter(Boolean), x => apply(t, x.i));
    if (t === 'vanish') {
      const n = {}; game.g.forEach(c => { n[c] = (n[c] || 0) + 1; });
      return choose('Clear which colour?', 'All of its sand and all of its containers disappear.', pal.map((c, i) => c && n[i] && { b: { c: i, got: 0, cap: 1 }, i, text: `${n[i]} grains` }).filter(Boolean), x => apply(t, x.i));
    }
    apply(t);
  }
  function choose(title, text, list, done) {
    $('pickT').textContent = title; $('pickP').textContent = text;
    const ul = $('choices'); ul.textContent = '';
    list.forEach(x => {
      const li = el('li'), b = el('button'), c = el('canvas'), name = pal[x.b.c].name;
      c.width = 112; c.height = 120; onto(c.getContext('2d'), 5.4, 56, 108, () => bucket(0, 0, x.b, 1));
      b.append(c, el('span', '', name[0].toUpperCase() + name.slice(1)), el('br'), el('small', '', x.text));
      b.onclick = () => { $('pick').close(); done(x); }; li.append(b); ul.append(li);
    });
    open('pick');
  }
  function puff(grains, up) {                    // swept or vanished sand flies off
    if (calm.matches) return;
    const every = Math.max(1, Math.floor(grains.length / 420));
    grains.forEach((g, k) => { if (k % every === 0) bits.push({ x: g[0] + 0.5, y: g[1], vx: up ? (Math.random() - 0.5) * 1.6 : 1.2 + Math.random() * 2.4, vy: -0.6 - Math.random() * 1.6, col: pal[g[2]].css[g[3]], slot: -1, life: 30 + Math.random() * 20 }); });
  }
  function apply(t, arg) {
    const waiting = game.waiting();
    if (t === 'place') game.addSlot();
    if (t === 'broom') { puff(game.broom()); [0, 0.09, 0.18].forEach(d => note(900, d, 0.09, 0.05, 'sawtooth')); }
    if (t === 'hook') { const f = game.slots[arg].from; game.hook(arg); bump[f] = -1; }
    if (t === 'rainbow') game.rainbow();
    if (t === 'stir') { game.stir(); bump = game.cols.map((_, i) => 1 + i * 0.3); }
    if (t === 'vanish') { puff(game.vanish(arg), true); [784, 988, 1175].forEach((f, i) => note(f, i * 0.07, 0.4, 0.09)); }
    if (waiting !== game.waiting() && t !== 'hook') note(660, 0.1, 0.3, 0.1);
    save.tools[t]--; keep();
    usedTool = true; ended = 0; if (!startedAt) startedAt = game.t;
    note(494, 0, 0.16, 0.12);
    $('say').textContent = TOOLS[t].name + ' used';
    toolbar(); labels(); status(); goals(true);
  }
  function ware(t, buyText, onBuy) {
    const T = TOOLS[t], li = el('li'), c = el('canvas'), d = el('div'), b = el('button');
    c.width = c.height = 88; icon(c.getContext('2d'), t, 4, 4, 80);
    d.append(el('strong', '', T.name + (have(t) ? ` (${have(t)})` : '')), T.text);
    if (buyText) b.textContent = buyText; else { b.append(el('i', 'coin'), String(T.price)); b.setAttribute('aria-label', `Buy ${T.name} for ${T.price} coins`); b.disabled = save.coins < T.price; }
    b.onclick = onBuy; li.append(c, d, b); li.dataset.t = t; return li;
  }
  function buy(t) {
    if (save.coins < TOOLS[t].price) return false;
    save.coins -= TOOLS[t].price; save.tools[t] = have(t) + 1; keep(); purse(); toolbar(); note(988, 0, 0.12, 0.1); note(1319, 0.08, 0.3, 0.1); return true;
  }
  function rescue() {
    const ul = $('rescue'); ul.textContent = '';
    const some = ['place', 'broom', 'hook', 'rainbow', 'stir', 'vanish'].filter(t => met(t) && !idle(t));
    $('stuckP').textContent = 'None of the containers on the belt can reach their colour, and no other container can go. ' + (some.length ? 'A tool can get things moving again.' : 'Try sending the colours at the bottom of the picture first.');
    some.forEach(t => ul.append(ware(t, have(t) ? 'Use' : '', () => {
      if (!have(t) && !buy(t)) return;
      $('stuck').close(); use(t);
    })));
  }
  function shop(focus) {
    const ul = $('upgrades'); ul.textContent = '';
    Object.keys(UPGRADES).forEach(u => {
      const U = UPGRADES[u], n = up(u), li = el('li'), c = el('canvas'), d = el('div'), b = el('button'), pips = el('span', 'pips'), h = el('strong', '', U.name), price = U.prices[n];
      c.width = c.height = 88; icon(c.getContext('2d'), u, 4, 4, 80);
      U.prices.forEach((_, i) => pips.append(el('i', i < n ? 'f' : ''))); pips.setAttribute('role', 'img'); pips.setAttribute('aria-label', `${n} of ${U.prices.length}`);
      h.append(pips); d.append(h, U.text);
      if (price === undefined) { b.textContent = 'Full'; b.disabled = true; } else { b.append(el('i', 'coin'), String(price)); b.setAttribute('aria-label', `Upgrade ${U.name} for ${price} coins`); b.disabled = save.coins < price; }
      b.onclick = () => {
        save.coins -= price; save.ups[u] = n + 1; keep(); purse(); note(659, 0, 0.12, 0.1); note(988, 0.08, 0.3, 0.1);
        game.rate = Math.round(6 * (1 + up('pour') / 6)); game.speed = E.SPEED * (1 + up('motor') * 0.09); game.see = 1 + up('lamp'); game.uncover();
        shop();
      };
      li.append(c, d, b); ul.append(li);
    });
    const st = $('styles'); st.textContent = '';
    Object.keys(C.STYLES).forEach(s => {
      const T = C.STYLES[s], li = el('li'), b = el('button'), c = el('canvas'), own = save.styles.includes(s), on = save.style === s;
      c.width = 116; c.height = 124; onto(c.getContext('2d'), 5.6, 58, 112, () => bucket(0, 0, { look: swatch(['teal', 'purple', 'orange', 'red'][Object.keys(C.STYLES).indexOf(s)]), got: 0.62, cap: 1, style: s }));
      b.append(c, el('strong', '', T.name)); const tag = el('span', 'tag', own ? (on ? 'In use' : 'Use') : ''); if (!own) tag.append(el('i', 'coin'), String(T.price)); b.append(tag);
      b.setAttribute('aria-pressed', on); b.disabled = !own && save.coins < T.price;
      b.onclick = () => { if (!own) { save.coins -= T.price; save.styles.push(s); note(988, 0, 0.12, 0.1); note(1319, 0.08, 0.3, 0.1); } save.style = s; keep(); purse(); shop('style'); };
      li.append(b); st.append(li);
    });
    const w = $('wares'); w.textContent = '';
    Object.keys(TOOLS).filter(met).forEach(t => w.append(ware(t, '', () => { buy(t); shop(t); })));
    if (!w.children.length) w.append(el('li', '', `Your first tool arrives in level ${TOOLS.place.from + 1}.`));
    if (!$('shop').open) open('shop');
    if (focus === 'style') st.querySelector('[aria-pressed=true]').focus();
    else if (focus) { const li = w.querySelector(`[data-t=${focus}]`); if (li) { li.scrollIntoView({ block: 'center' }); const b = li.querySelector('button'); if (!b.disabled) b.focus(); } }
  }

  /* ---- drawing ---- */
  function onto(c, scale, x, y, fn) {            // draw on another canvas for a moment
    const was = ctx; ctx = c; c.save(); c.translate(x, y); c.scale(scale, scale); fn(); c.restore(); ctx = was;
  }
  function box(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  // x, y: middle of the container's foot
  const HIDDEN = { base: '#a9b7b8', dark: '#75898c', light: '#cfd9d9', glass: '#8fa0a3' };
  const WILD = { base: '#fbeed3', dark: '#b9a98c', light: '#ffffff', glass: '#8b8577', tile: C.tile(['red', 'orange', 'yellow', 'green', 'blue', 'purple'].map(n => A.COLOURS[n]), true) };
  function bucket(x, y, b, size, hidden) {
    C.draw(ctx, b.style || save.style, x, y, b.look || (hidden ? HIDDEN : b.wild ? WILD : pal[b.c]), { full: b.got / b.cap, hidden, size });
    if (b.ice) frost(x, y, size || 1, b.ice);
  }
  function frost(x, y, z, n) {                   // a block of ice, with the layers left to melt
    ctx.fillStyle = 'rgba(205,236,248,.5)'; box(x - 9 * z, y - 18.5 * z, 18 * z, 20 * z, 3 * z); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1 * z; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 6 * z, y - 9 * z); ctx.lineTo(x - 2 * z, y - 15.5 * z); ctx.moveTo(x + 3 * z, y - 2 * z); ctx.lineTo(x + 6.5 * z, y - 7 * z); ctx.stroke();
    ctx.fillStyle = '#1c2b31'; ctx.beginPath(); ctx.arc(x, y - 7.5 * z, 5 * z, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `800 ${7.5 * z}px "Cabinet Grotesk", "Segoe UI", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, x, y - 7.2 * z);
  }
  function rope(x1, y1, x2, y2) {
    [['#123640', 3.4], ['#ecd3a8', 1.9]].forEach(([c, w]) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 5, x2, y2); ctx.stroke(); });
    [[x1, y1], [x2, y2]].forEach(([x, y]) => { ctx.fillStyle = '#ecd3a8'; ctx.beginPath(); ctx.arc(x, y, 1.9, 0, 7); ctx.fill(); }); ctx.lineCap = 'butt';
  }
  function pinHead(x, y, r) {
    const d = q => { ctx.beginPath(); ctx.moveTo(x, y - q); ctx.lineTo(x + q, y); ctx.lineTo(x, y + q); ctx.lineTo(x - q, y); ctx.closePath(); ctx.fill(); };
    ctx.fillStyle = '#b98f5c'; d(r + 0.9); ctx.fillStyle = '#ecd3a8'; d(r - 1.2); ctx.fillStyle = '#b98f5c'; ctx.beginPath(); ctx.arc(x, y, r * 0.24, 0, 7); ctx.fill();
  }
  const look = name => swatch(name);

  /* pictures for the tools, the upgrades and the "something new" cards, drawn on a 40 x 40 square */
  function icon(c, kind, x, y, size) {
    onto(c, size / 40, x, y, () => {
      const L = (w, col, ...q) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 2) ctx.lineTo(q[i], q[i + 1]); ctx.stroke(); };
      const I = '#1c2b31', F = (col, x, y, w, h, r) => { ctx.fillStyle = col; box(x, y, w, h, r || 0); ctx.fill(); }, O = (col, x, y, r) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
      if (kind === 'place') { ctx.strokeStyle = '#41606a'; ctx.lineWidth = 6; box(5, 16, 30, 16, 8); ctx.stroke(); O('#c93a36', 28, 12, 9); L(3, '#fff', 28, 8, 28, 16); L(3, '#fff', 24, 12, 32, 12); }
      if (kind === 'broom') { L(3.4, '#7a4a2c', 31, 5, 19, 22); ctx.fillStyle = '#d18f2c'; ctx.beginPath(); ctx.moveTo(14, 18); ctx.lineTo(24, 25); ctx.lineTo(19, 37); ctx.lineTo(3, 27); ctx.fill(); L(2.6, '#c93a36', 13, 19, 23, 26); L(1.3, '#7a4a2c', 14, 24, 8, 29); L(1.3, '#7a4a2c', 18, 27, 13, 33); }
      if (kind === 'hook') { L(2.4, I, 20, 3, 20, 14); ctx.strokeStyle = I; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(20, 22, 8, -Math.PI / 2, Math.PI * 0.95); ctx.stroke(); O('#c93a36', 20, 13, 3.4); }
      if (kind === 'rainbow') bucketAt({ wild: true, got: 0.7, cap: 1 }, 20, 37, 1.9);
      if (kind === 'stir') { [[0, '#2f55ae'], [Math.PI, '#c93a36']].forEach(([a, col]) => { ctx.strokeStyle = col; ctx.lineWidth = 4.4; ctx.beginPath(); ctx.arc(20, 20, 11.5, a + 0.35, a + 2.6); ctx.stroke(); const t = a + 2.75, px = 20 + Math.cos(t) * 11.5, py = 20 + Math.sin(t) * 11.5; ctx.save(); ctx.translate(px, py); ctx.rotate(t + Math.PI / 2); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-3, -6); ctx.lineTo(-3, 6); ctx.fill(); ctx.restore(); }); }
      if (kind === 'vanish') { L(3.6, I, 6, 35, 24, 17); L(3.6, '#fff', 21, 20, 24, 17); [[28, 11, 8], [12, 11, 4.4], [32, 27, 4.4]].forEach(([x, y, r]) => { ctx.fillStyle = '#8a4aa6'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, m = i % 2 ? r * 0.44 : r; ctx.lineTo(x + Math.cos(a) * m, y + Math.sin(a) * m); } ctx.fill(); }); }
      if (kind === 'pour') { ctx.fillStyle = '#66748f'; ctx.beginPath(); ctx.moveTo(5, 7); ctx.lineTo(35, 7); ctx.lineTo(24, 22); ctx.lineTo(24, 30); ctx.lineTo(16, 30); ctx.lineTo(16, 22); ctx.fill(); F('#d18f2c', 9, 10, 22, 3.4); [[18, 34], [22, 36], [20, 32]].forEach(([x, y]) => O('#d18f2c', x, y, 1.7)); }
      if (kind === 'motor') { for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(20, 20); ctx.rotate(i * Math.PI / 4); F('#66748f', -3.4, -17, 6.8, 9, 1.5); ctx.restore(); } O('#66748f', 20, 20, 12); O('#ecd3a8', 20, 20, 5); }
      if (kind === 'lamp') { L(2.4, I, 14, 11, 16, 5, 24, 5, 26, 11); F(I, 11, 10, 18, 4, 1.5); F('#f5b82e', 12, 14, 16, 18, 2); O('#fff', 20, 24, 4.4); F(I, 10, 32, 20, 4, 1.5); }
      if (kind === 'purse') { L(3, '#7a4a2c', 14, 12, 26, 12); ctx.fillStyle = '#9a6240'; ctx.beginPath(); ctx.moveTo(15, 13); ctx.lineTo(25, 13); ctx.bezierCurveTo(42, 24, 35, 37, 20, 37); ctx.bezierCurveTo(5, 37, -2, 24, 15, 13); ctx.fill(); ctx.beginPath(); ctx.moveTo(13, 5); ctx.lineTo(27, 5); ctx.lineTo(24, 11); ctx.lineTo(16, 11); ctx.fill(); O('#c98a12', 20, 25, 7); O('#f5b82e', 20, 25, 5); }
    });
  }
  const bucketAt = (b, x, y, z) => bucket(x, y, b, z);
  function example(c, kind) {
    onto(c, 3.2, 0, 0, () => {
      const B = (x, name, more, z) => bucket(x, 36, Object.assign({ c: 0, got: 0, cap: 1, look: name && look(name) }, more), z || 1.3, more && more.hidden);
      if (kind === 'bonus') [[20, 1], [37.5, 0], [55, 1]].forEach(([x, d]) => { ctx.fillStyle = '#c98a12'; ctx.beginPath(); ctx.arc(x, 22 + d * 3, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#f5b82e'; ctx.beginPath(); ctx.arc(x, 22 + d * 3, 6.6, 0, 7); ctx.fill(); });
      if (kind === 'hide') { B(24, '', { hidden: true }); B(51, 'red'); }
      if (kind === 'ice') { B(24, 'blue', { ice: 2 }); B(51, 'blue'); }
      if (kind === 'tie') { B(24, 'yellow'); B(51, 'green'); rope(24, 26, 51, 26); }
      if (kind === 'pin') { [['red', 0], ['yellow', 1], ['blue', 2]].forEach(([n, i]) => { ctx.fillStyle = A.COLOURS[n]; ctx.fillRect(12 + i * 17, 4, 17.2, 39); }); pinHead(37.5, 24, 9); }
    });
  }
  const slotXY = i => { const [x, y] = E.beltXY(game.slotPos(i)); return [L.px + x, L.by + y + 4]; };

  function draw() {
    if (!L) return;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, view.width, view.height);
    ctx.translate(ox, oy); ctx.scale(S, S);

    /* the frame: birch, with an open bottom that the sand runs out of */
    ctx.fillStyle = 'rgba(8,26,32,.3)'; box(L.px - 6, L.py - 4, W + 12, H + 8, 4); ctx.fill();
    ctx.fillStyle = '#b98f5c'; box(L.px - 6, L.py - 6, W + 12, H + 8, 4); ctx.fill();
    ctx.fillStyle = '#ecd3a8'; box(L.px - 6, L.py - 6, W + 12, H + 6.6, 4); ctx.fill();
    ctx.fillStyle = '#123640'; ctx.fillRect(L.px, L.py, W, H + 2.1);
    for (let i = 0; i < W * H; i++) px32[i] = game.g[i] && game.g[i] !== E.STONE ? pal[game.g[i]].n[game.shade[i]] : 0;
    sandCtx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (pour < 1) {                             // the picture pours in, column by column
      ctx.save(); ctx.beginPath(); ctx.rect(L.px, L.py, W, H); ctx.clip();
      for (let x = 0; x < W; x++) {
        const late = 0.3 * Math.abs(x - W / 2) / (W / 2) + 0.08 * (anyShade[x] / 8), t = Math.max(0, Math.min(1, (pour - late) / 0.6));
        ctx.drawImage(sand, x, 0, 1, H, L.px + x, L.py - H * (1 - t * t), 1, H);
      }
      ctx.restore();
    } else ctx.drawImage(sand, L.px, L.py, W, H);

    E.PINS[pins].forEach(([x, y, r]) => pinHead(L.px + x + 0.5, L.py + y + 0.5, r));

    /* the belt */
    const bx = L.px + E.X0, by = L.by + 3;
    const track = (w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; box(bx - E.R, by, E.SL + 2 * E.R, 2 * E.R, E.R); ctx.stroke(); };
    ctx.save(); ctx.translate(0, 1.6); track(13, '#0b2229'); ctx.restore();
    track(13, '#41606a'); track(10.6, '#2c4750');
    const ribs = 36;
    ctx.strokeStyle = '#3b5963'; ctx.lineWidth = 1;
    for (let i = 0; i < ribs; i++) {
      const s = (game.phase + i * E.LOOP / ribs) % E.LOOP, [x, y] = E.beltXY(s), [x2, y2] = E.beltXY((s + 0.1) % E.LOOP);
      const a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2, dx = Math.cos(a) * 5, dy = Math.sin(a) * 5;
      ctx.beginPath(); ctx.moveTo(L.px + x - dx, by + y - dy); ctx.lineTo(L.px + x + dx, by + y + dy); ctx.stroke();
    }
    const shake = shakeT ? Math.sin(shakeT * 1.6) * 1.2 : 0;
    // places: a birch ring for each one, so you can see how many are open
    game.slots.forEach((b, i) => {
      const [x, y] = slotXY(i);
      ctx.fillStyle = '#ecd3a8'; ctx.beginPath(); ctx.ellipse(x + shake, y - 0.6, 7, 3.4, 0, 0, 7); ctx.fill();
      ctx.fillStyle = b ? '#b98f5c' : '#2c4750'; ctx.beginPath(); ctx.ellipse(x + shake, y - 0.6, 5.4, 2.3, 0, 0, 7); ctx.fill();
    });

    /* the queues */
    game.cols.forEach((q, i) => {
      const x = L.colX(i), shown = Math.min(q.length, L.rows);
      ctx.fillStyle = '#123640'; box(x - 10.5, L.qy - 4, 21, BH + 8, 4); ctx.fill();
      for (let k = shown - 1; k >= 0; k--) {
        bucket(x, L.qy + BH + 1 + (k + bump[i]) * L.gap + (k ? 5 : 0), q[k], k ? 0.86 : 1, q[k].hidden);
      }
      if (q.length > shown) {
        ctx.fillStyle = '#bfd6d6'; ctx.font = '700 5.5px "Cabinet Grotesk", "Segoe UI", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('+' + (q.length - shown), x, L.qy + BH + 5 + shown * L.gap - 9.5);
      }
    });

    // ropes between tied buckets
    const ends = {};
    game.cols.forEach((q, i) => q.forEach((b, k) => { if (b.tie && k < L.rows) (ends[b.tie] = ends[b.tie] || []).push([L.colX(i), L.qy + BH + 1 + (k + bump[i]) * L.gap + (k ? 5 : 0) - 9, i]); }));
    Object.values(ends).forEach(e => { if (e.length === 2) rope(e[0][0] + 5, e[0][1], e[1][0] - 5, e[1][1]); });

    /* buckets on the belt, the back ones first */
    const on = game.slots.map((b, i) => b && { b, p: slotXY(i) }).filter(Boolean).sort((a, z) => a.p[1] - z.p[1]);
    on.filter(o => !o.b.fly).forEach(o => bucket(o.p[0] + shake, o.p[1], o.b, 0.92));
    ctx.save(); ctx.beginPath(); ctx.rect(L.px - 6, L.py + H, W + 12, 12); ctx.clip();
    for (const p of bits) if (p.slot >= 0) { ctx.fillStyle = p.col; ctx.fillRect(L.px + p.x - 0.5, L.py + p.y, 1.1, 1.6); }
    ctx.restore();
    for (const p of bits) if (p.slot < 0) { ctx.fillStyle = p.col; ctx.fillRect(L.px + p.x - 0.7, L.py + p.y, 1.5, 1.5); }
    on.filter(o => o.b.fly).forEach(o => {
      const t = 1 - o.b.fly / E.FLY, e = t * t * (3 - 2 * t), x0 = o.b.from < 0 ? L.qx : L.colX(o.b.from), y0 = L.qy + BH + 1;
      bucket(x0 + (o.p[0] - x0) * e, y0 + (o.p[1] - y0) * e - Math.sin(t * Math.PI) * 12, o.b, 1 - 0.08 * e);
    });
    leaving.forEach(l => {                      // a full bucket hops off to the side
      const t = l.t / 40, dir = l.x < W / 2 ? -1 : 1;
      ctx.save(); ctx.globalAlpha = Math.min(1, (1 - t) * 2.5);
      bucket(L.px + l.x + dir * t * 46, L.by + l.y + 4 - Math.sin(t * Math.PI) * 26 + t * 14, l.b, 0.92);
      ctx.restore();
    });
  }

  /* ---- photo levels. The photo is read on this device and never sent anywhere; only the sand picture is kept ---- */
  const P = SandPhoto, PHOTOS = 'sand-sorcerer-photos', MOST = 60;
  let photos = { next: 1, list: [] };
  try { photos = Object.assign(photos, JSON.parse(localStorage.getItem(PHOTOS) || '{}')); } catch (e) { /* private browsing */ }
  photos.list = photos.list.filter(p => p.deal && P.unpack(p.sand));
  function keepPhotos() { try { localStorage.setItem(PHOTOS, JSON.stringify(photos)); return true; } catch (e) { return false; } }
  let dropping = null;
  function showMine() {
    const ul = $('prints'); ul.textContent = '';
    photos.list.slice().reverse().forEach(p => {
      const li = el('li'), b = el('button', 'print'), f = el('span', 'frame'), c = el('canvas'), x = el('button', 'bin', '×'), s = el('span', 'stars'), got = p.won || 0;
      c.width = W; c.height = H; paintSand(c, P.unpack(p.sand), anyShade, palette(p.colours)); f.append(c);
      [1, 2, 4].forEach(bit => s.append(el('i', got & bit ? 'f' : '')));
      b.append(f, el('strong', '', p.name), s); b.setAttribute('aria-label', `Play ${p.name}, ${P.TOUGH[p.kind].name.toLowerCase()}, ${[1, 2, 4].filter(q => got & q).length} of 3 goals`);
      b.onclick = () => { $('mine').close(); loadPhoto(p); };
      x.setAttribute('aria-label', `Remove ${p.name}`); x.title = 'Remove';
      x.onclick = () => { dropping = p; $('dropT').textContent = `Remove "${p.name}"?`; $('drop').showModal(); };
      li.append(b, x); ul.append(li);
    });
    $('mineTally').textContent = photos.list.length ? `${photos.list.length} of ${MOST}` : '';
    const full = photos.list.length >= MOST;
    $('bChoose').disabled = full; $('mineP').textContent = full ? 'The wall is full. Remove a picture to make room for a new one.' : '';
    open('mine');
  }

  // cropping: shot is the photo, at most 900 pixels a side; the square shows the middle (x, y) at a zoom
  let shot = null, view2 = { x: 0, y: 0, zoom: 1 }, made = null, worker = null, sandT = 0;
  const half = document.createElement('canvas'); half.width = half.height = W * 2;
  const tough = () => document.querySelector('[name=tough]:checked').value;
  function toSand(soft) {                        // the square as a sand picture, painted over the photo in it
    const c = $('crop').getContext('2d', { willReadFrequently: true });
    c.drawImage(half, 0, 0, W, H);
    made = P.toSand(c.getImageData(0, 0, W, H).data, P.TOUGH[tough()].colours, soft);
    paintSand($('crop'), made.grid, anyShade, palette(made.colours));
  }
  function frameShot(asSand) {
    const c = $('crop').getContext('2d', { willReadFrequently: true }), h = half.getContext('2d'), side = Math.min(shot.width, shot.height) / view2.zoom;
    view2.x = Math.max(side / 2, Math.min(shot.width - side / 2, view2.x)); view2.y = Math.max(side / 2, Math.min(shot.height - side / 2, view2.y));
    [h, c].forEach(k => { k.imageSmoothingEnabled = true; k.imageSmoothingQuality = 'high'; });
    h.fillStyle = '#fff'; h.fillRect(0, 0, W * 2, H * 2); h.drawImage(shot, view2.x - side / 2, view2.y - side / 2, side, side, 0, 0, W * 2, H * 2);
    c.drawImage(half, 0, 0, W, H);
    clearTimeout(sandT); made = null;
    if (!asSand) { sandT = setTimeout(() => frameShot(true), 160); return; }
    toSand(0);
    const plain = made.colours.length < 2;
    $('bMake').disabled = plain; $('makeP').textContent = plain ? 'This part is almost all one colour. Move the photo or choose another.' : '';
  }
  function busy(on) {
    $('make').classList.toggle('busy', on); $('progress').hidden = !on; $('progress').value = 0;
    $('make').querySelectorAll('input, .row button').forEach(b => { b.disabled = on; });
  }
  function stopMaking() { clearTimeout(sandT); if (worker) worker.terminate(); worker = null; busy(false); }
  function pickFile(file) {
    if (!file) return;
    const im = new Image(), url = URL.createObjectURL(file), fail = () => { URL.revokeObjectURL(url); showMine(); $('mineP').textContent = 'That file could not be opened as a picture. Try a JPG or PNG.'; };
    im.onerror = fail;
    im.onload = () => {
      if (!im.naturalWidth || !im.naturalHeight) return fail();
      const k = Math.min(1, 900 / Math.min(im.naturalWidth, im.naturalHeight), 2400 / Math.max(im.naturalWidth, im.naturalHeight));
      shot = document.createElement('canvas'); shot.width = Math.max(1, Math.round(im.naturalWidth * k)); shot.height = Math.max(1, Math.round(im.naturalHeight * k));
      const c = shot.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(im, 0, 0, shot.width, shot.height); URL.revokeObjectURL(url);
      stopMaking(); view2 = { x: shot.width / 2, y: shot.height / 2, zoom: 1 }; $('zoom').value = 1;
      $('photoName').value = ''; $('photoName').placeholder = `Photo ${photos.next}`;
      open('make'); frameShot(true);
    };
    im.src = url;
  }
  $('file').onchange = e => { pickFile(e.target.files[0]); e.target.value = ''; };
  document.querySelectorAll('[name=tough]').forEach(r => { r.onchange = () => frameShot(true); });
  $('zoom').oninput = e => { view2.zoom = +e.target.value; frameShot(); };
  (() => {                                       // drag to move, pinch or scroll to zoom, arrow keys too
    const c = $('crop'), at = new Map(), zoomTo = z => { view2.zoom = Math.max(1, Math.min(5, z)); $('zoom').value = view2.zoom; };
    const locked = () => !shot || worker, grain = () => Math.min(shot.width, shot.height) / view2.zoom / c.clientWidth;
    const span = () => { const [a, b] = [...at.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    c.addEventListener('pointerdown', e => { if (locked()) return; c.setPointerCapture(e.pointerId); at.set(e.pointerId, [e.clientX, e.clientY]); });
    c.addEventListener('pointermove', e => {
      const p = at.get(e.pointerId); if (!p || locked()) return;
      const was = at.size === 2 ? span() : 0, g = grain() / at.size;
      view2.x -= (e.clientX - p[0]) * g; view2.y -= (e.clientY - p[1]) * g; at.set(e.pointerId, [e.clientX, e.clientY]);
      if (was) zoomTo(view2.zoom * span() / was);
      frameShot();
    });
    ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, e => at.delete(e.pointerId)));
    c.addEventListener('wheel', e => { if (locked()) return; e.preventDefault(); zoomTo(view2.zoom * Math.exp(-e.deltaY / 600)); frameShot(); }, { passive: false });
    c.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || locked()) return; e.preventDefault(); view2.x += d[0] * 14 * grain(); view2.y += d[1] * 14 * grain(); frameShot(); });
  })();
  function makeLevel() {
    if (!made) frameShot(true);
    if (made.colours.length < 2) return;
    let pic = made, soft = 0;
    const kind = tough(), name = $('photoName').value.trim() || $('photoName').placeholder, id = photos.next;
    busy(true); $('makeP').textContent = 'Dealing the containers…';
    const flop = () => { stopMaking(); $('makeP').textContent = 'That did not work. Move the photo a little and try again.'; };
    worker = new Worker('photo-worker.js' + VERSION);
    worker.onerror = flop;
    const deal = () => worker.postMessage({ pic: { grid: pic.grid, colours: pic.colours, name }, plan: P.plan(kind, save.met, soft === 2), seed: id * 31 + 5 });
    worker.onmessage = e => {
      if (e.data.part) { $('progress').value = e.data.part; return; }
      if (e.data.error) {                        // a very busy photo: calm it a little and deal again
        if (soft === 2) return flop();
        toSand(++soft); pic = made; if (pic.colours.length < 2) return flop();
        $('makeP').textContent = 'A busy picture! Calming the sand a little…'; return deal();
      }
      const p = { id, name, kind, sand: P.pack(pic.grid), colours: pic.colours, deal: e.data.level, won: 0 };
      stopMaking(); shot = null; photos.next = id + 1; photos.list.push(p);
      const kept = keepPhotos();
      $('make').close(); loadPhoto(p);
      if (!kept) hint('This device has no room to save the picture, so play it now', 400);
    };
    deal();
  }

  /* ---- dialogs ---- */
  function open(id) { document.querySelectorAll('dialog[open]').forEach(d => d.close()); $(id).showModal(); }
  let watcher = null;
  function showGallery() {
    const box = $('rooms'); box.textContent = '';
    if (watcher) watcher.disconnect();
    watcher = new IntersectionObserver(es => es.forEach(e => {      // paint each picture when it comes into view
      if (!e.isIntersecting) return;
      watcher.unobserve(e.target);
      const p = A.picture(+e.target.dataset.n); paintSand(e.target, p.grid, anyShade, palette(p.colours));
    }), { root: box, rootMargin: '300px' });
    let here = null;
    A.ROOMS.forEach((room, r) => {
      const wall = el('section', 'wall'), h = el('h3'), ul = el('ul');
      let got20 = 0;
      wall.style.background = room.wall;
      for (let k = 0; k < A.SIZE; k++) {
        const n = r * A.SIZE + k, got = save.won[n] || 0, li = el('li'), b = el('button'), f = el('span', 'frame');
        if (got) {
          got20++;
          const c = el('canvas'), s = el('span', 'stars'); c.width = W; c.height = H; c.dataset.n = n; watcher.observe(c);
          [1, 2, 4].forEach(bit => s.append(el('i', got & bit ? 'f' : ''))); f.append(c); b.append(f, s);
          b.setAttribute('aria-label', `Level ${n + 1}, ${room.pictures[k][0]}, ${[1, 2, 4].filter(x => got & x).length} of 3 goals`); b.title = room.pictures[k][0];
        } else {
          f.textContent = n + 1; b.append(f); b.disabled = n > save.open;
          b.setAttribute('aria-label', `Level ${n + 1}, ${n > save.open ? 'locked' : 'not collected yet'}`);
        }
        if (n === level && !photo) { li.className = 'now'; b.setAttribute('aria-current', 'true'); }
        if (n === level) here = wall;
        b.onclick = () => { $('gallery').close(); load(n); };
        li.append(b); ul.append(li);
      }
      const im = el('img', done(r) ? '' : 'todo'); im.src = K.src(r, golden(r)); im.alt = ''; im.width = im.height = 46; h.append(im, el('b', '', `${r + 1}. ${room.name}`));
      h.append(el('span', '', got20 === A.SIZE ? (golden(r) ? 'All goals met' : `${goalsMet(r)} of ${A.SIZE * 3} goals`) : `${got20} of ${A.SIZE}`));
      wall.append(h, ul); box.append(wall);
    });
    $('tally').textContent = `${Object.keys(save.won).length} of ${COUNT} collected`;
    const mine = A.ROOMS.map((_, r) => r).filter(done), peek = $('bookPeek'); peek.textContent = '';
    (mine.length ? mine.slice(-3) : [0, 1, 2]).forEach(r => { const im = el('img', mine.length ? '' : 'todo'); im.src = K.src(r, golden(r)); im.alt = ''; im.width = im.height = 40; peek.append(im); });
    $('bookCount').textContent = `${mine.length} of ${K.count}`;
    $('photoCount').textContent = photos.list.length || 'New';
    open('gallery');
    if (here) here.scrollIntoView({ block: 'start' });
  }
  // after a win: a chest if a room is complete, then the next picture
  const onward = next => { const p = prizeDue(); if (p) { after = () => onward(next); openChest(p); } else next(); };
  let after = null;
  const DO = {
    gallery() { if (photo) showMine(); else onward(showGallery); },
    close(b) { b.closest('dialog').close(); },
    next() { if (photo) { $('won').close(); load(level); return; } const n = level; onward(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); load(n >= COUNT - 1 ? n : n + 1); }); },
    chestDone() { $('chest').close(); const f = after; after = null; if (f) f(); },
    chestBook() { const f = after; after = null; showBook(f || showGallery); },
    closeBook() { const f = bookFrom; bookFrom = null; $('book').close(); if (f) f(); },
    closeOne() { $('one').close(); },
    again() { $('stuck').close(); reload(); },
    skip() { save.open = Math.max(save.open, level + 1); keep(); $('stuck').close(); load(level + 1); },
    closeMine() { $('mine').close(); showGallery(); },
    choosePhoto() { $('file').click(); },
    closeMake() { stopMaking(); showMine(); },
    make: () => makeLevel(),
    keepPhoto() { $('drop').close(); },
    dropPhoto() { photos.list = photos.list.filter(p => p !== dropping); keepPhotos(); $('drop').close(); showMine(); }
  };
  document.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => DO[b.dataset.do](b)));
  // Escape on an end-of-level dialog must not leave a dead board behind
  $('won').addEventListener('cancel', e => { e.preventDefault(); DO.next(); });
  $('chest').addEventListener('cancel', e => { e.preventDefault(); DO.chestDone(); });
  $('book').addEventListener('cancel', e => { e.preventDefault(); DO.closeBook(); });
  $('bBook').onclick = () => showBook(showGallery);
  $('stuck').addEventListener('cancel', e => { e.preventDefault(); DO.again(); });
  // and nor must closing the gallery, or backing out of a tool, once the level is over
  $('gallery').addEventListener('close', () => { if (ended >= 50 && game.state === 'won' && !document.querySelector('dialog[open]')) reload(); });
  ['pick', 'shop'].forEach(id => $(id).addEventListener('close', () => { if (game.state === 'stuck' && !document.querySelector('dialog[open]')) { rescue(); open('stuck'); } }));
  $('bGallery').onclick = showGallery;
  $('bShop').onclick = () => { wake(); shop(); };
  $('bAgain').onclick = reload;
  $('bPhotos').onclick = showMine;
  $('mine').addEventListener('cancel', e => { e.preventDefault(); DO.closeMine(); });
  $('make').addEventListener('cancel', e => { e.preventDefault(); DO.closeMake(); });
  const showSound = () => $('bSound').setAttribute('aria-pressed', save.sound);
  $('bSound').onclick = () => { save.sound = !save.sound; keep(); showSound(); wake(); };
  showSound();

  /* ---- the clock ---- */
  let last = 0, owed = 0;
  function frame(now) {
    const dt = Math.min(100, now - (last || now)); last = now;
    if (!document.querySelector('dialog[open]')) {
      owed += dt;
      while (owed >= 1000 / 60) { owed -= 1000 / 60; tick(); }
    } else run = 0;
    if (hiss) hiss.gain.setTargetAtTime(save.sound ? run * 0.09 : 0, ac.currentTime, 0.04);
    draw();
    requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else if (save.sound) ac.resume().catch(() => {}); });
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, wake, { capture: true, passive: true }));   // phones only let these start sound
  if (document.fonts) document.fonts.load('800 20px "Cabinet Grotesk"');
  const asked = +(new URLSearchParams(location.search).get('level') || 0);   // ?level=57 opens a level directly, for checking
  load(asked >= 1 && asked <= COUNT ? asked - 1 : save.level);
  requestAnimationFrame(frame);
  self.SandSorcerer = { load, send, tick, draw, use, shop, showGallery, showBook, showMine, pickFile, loadPhoto, get photos() { return photos; }, get save() { return save; }, get game() { return game; } };   // for testing from the console
})();
