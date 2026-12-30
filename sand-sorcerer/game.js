/* Sand Sorcerer: drawing, sound, taps and dialogs. The rules are in engine.js. */
(function () {
  'use strict';
  const E = SandEngine, { COLOURS, PICTURES } = SandPictures, { W, H } = E;
  const $ = id => document.getElementById(id);
  const stage = $('stage'), view = $('view'), ctx = view.getContext('2d'), taps = $('taps'), tip = $('tip');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- saved between visits ---- */
  const KEY = 'sand-sorcerer';
  let save = { done: [], level: 0, sound: true };
  try { save = Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private browsing */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* nothing to do */ } };

  /* ---- colours ---- */
  const toRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const css = c => `rgb(${c.join()})`;
  const TONE = [-0.16, -0.09, -0.04, 0, 0, 0.05, 0.11, 0.24];   // light and dark grains
  function palette(pic) {
    return [null].concat(pic.colours.map(name => {
      const c = toRGB(COLOURS[name]);
      const grains = TONE.map(t => mix(c, t < 0 ? [20, 20, 45] : [255, 255, 255], Math.abs(t)));
      return {
        name, base: css(c), dark: css(mix(c, [20, 24, 50], 0.3)), light: css(mix(c, [255, 255, 255], 0.38)),
        css: grains.map(css), n: grains.map(g => (255 << 24) | (g[2] << 16) | (g[1] << 8) | g[0])
      };
    }));
  }
  const grids = PICTURES.map(pic => { const p = E.painter(); pic.paint(p); return p.g; });
  function paintSand(cv, g, shade, pal) {
    const c = cv.getContext('2d'), im = c.createImageData(W, H), px = new Uint32Array(im.data.buffer);
    for (let i = 0; i < W * H; i++) px[i] = g[i] ? pal[g[i]].n[shade[i]] : 0;
    c.putImageData(im, 0, 0);
  }
  const anyShade = (() => { const r = E.rng(3), s = new Uint8Array(W * H); for (let i = 0; i < s.length; i++) s[i] = r() * 8; return s; })();

  /* ---- sound: a soft hiss while sand runs, a small note when a bucket fills ---- */
  let ac = null, hiss = null, run = 0;
  function wake() {
    if (!save.sound) return;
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
    if (ac.state === 'suspended') ac.resume();
  }
  function note(freq, when, len, vol, type) {
    if (!ac || !save.sound) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when;
    o.type = type || 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + 0.02);
  }
  const SCALE = [392, 440, 523, 587, 659, 784, 880, 1047];

  /* ---- the level being played ---- */
  let level = 0, pal, game, columns, sand = document.createElement('canvas'), sandCtx, img, px32;
  sand.width = W; sand.height = H; sandCtx = sand.getContext('2d'); img = sandCtx.createImageData(W, H); px32 = new Uint32Array(img.data.buffer);
  let bits = [], leaving = [], bump = [], shakeT = 0, pour = 0, fills = 0, extraUsed = false, startedAt = 0, ended = 0, slotLook = [];

  function load(i) {
    level = (i + PICTURES.length) % PICTURES.length;
    const pic = PICTURES[level];
    pal = palette(pic);
    game = new E.Game(grids[level], SandLevels[level].map(q => q.map(b => ({ c: b[0], cap: b[1], hidden: !!b[2] }))),
      { seed: level + 11, slots: pic.slots });
    bits = []; leaving = []; bump = game.cols.map(() => 0); fills = 0; extraUsed = false; startedAt = 0; ended = 0; shakeT = 0;
    pour = calm.matches ? 0.99 : 0;
    save.level = level; keep();
    document.title = pic.name + ' | Sand Sorcerer';
    tip.hidden = true;
    makeTaps(); layout(); status();
  }
  function status() {
    const n = game.waiting() + game.slots.filter(Boolean).length;
    $('status').textContent = `${level + 1}. ${PICTURES[level].name}, ${n} ${n === 1 ? 'bucket' : 'buckets'} to fill`;
  }

  /* ---- layout, in grains: the picture is 120 wide ---- */
  let S = 1, DPR = 1, ox = 0, oy = 0, L = null;
  const BW = 15, BH = 15;                      // a bucket
  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    DPR = Math.min(3, window.devicePixelRatio || 1);
    const k = game.cols.length, colGap = 25, qw = k * colGap;
    const tall = { w: 146, h: 233, qx: 73, qy: 184, rows: 2 };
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
    L.rows = Math.max(2, Math.min(8, 1 + Math.floor((h / S - oy / S - L.qy - BH - 14) / L.gap)));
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
  function labels() {
    [...taps.children].forEach((b, i) => {
      const f = game.cols[i][0];
      b.setAttribute('aria-label', f ? `Send the ${pal[f.c].name} bucket from queue ${i + 1}` : `Queue ${i + 1} is empty`);
      b.style.cursor = f ? 'pointer' : 'default';
    });
  }

  function send(i) {
    wake();
    if (pour < 1 || game.state !== 'play' || !game.cols[i] || !game.cols[i].length) return;
    if (game.send(i) < 0) { shakeT = 18; note(150, 0, 0.14, 0.12, 'square'); $('say').textContent = 'The belt is full'; return; }
    if (!startedAt) startedAt = game.t;
    tip.hidden = true;
    bump[i] = 1;
    note(330, 0, 0.1, 0.1);
    labels(); status();
  }
  addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]') || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[1-9]$/.test(e.key)) send(+e.key - 1);
  });

  /* ---- one step of the game, sixty a second ---- */
  function tick() {
    if (pour < 1) {
      pour = Math.min(1, pour + 1 / 70);
      if (pour === 1) tip.hidden = !(level === 0 && !save.done.length);
      return;
    }
    if (ended) { ended++; if (ended === 50) finish(); }
    else {
      game.step();
      run += (Math.min(1, game.taken.length / 9) - run) * 0.12;
      const some = calm.matches ? 0 : 5;
      game.taken.forEach((g, k) => {
        if (k < some) bits.push({ x: g[0] + 0.5, y: H - 0.5, vx: 0, vy: 0.5, col: pal[g[1]].css[g[2]], slot: g[3], life: 26 });
      });
      game.filled.forEach(([i, b]) => {
        const [x, y] = E.beltXY(game.slotPos(i));
        leaving.push({ b, x, y, t: 0 });
        note(SCALE[fills++ % SCALE.length], 0, 0.35, 0.16); note(SCALE[(fills + 1) % SCALE.length] * 2, 0.06, 0.25, 0.05);
        status();
      });
      if (game.state !== 'play') { ended = 1; if (game.state === 'won') [523, 659, 784, 1047].forEach((f, k) => note(f, 0.15 + k * 0.1, 0.5, 0.14)); else note(130, 0, 0.4, 0.14, 'square'); }
    }
    if (ended) run *= 0.85;
    for (const p of bits) {
      const [sx] = E.beltXY(game.slotPos(p.slot));
      p.vy += 0.09; p.y += p.vy; p.x += (sx - p.x) * 0.12; p.life--;
    }
    bits = bits.filter(p => p.life > 0 && p.y < H + 8);
    leaving.forEach(l => l.t++); leaving = leaving.filter(l => l.t < 40);
    bump = bump.map(v => v < 0.02 ? 0 : v * 0.8);
    if (shakeT) shakeT--;
  }

  function finish() {
    if (game.state === 'won') {
      if (!save.done.includes(level)) { save.done.push(level); keep(); }
      paintSand($('won').querySelector('canvas'), grids[level], anyShade, pal);
      const secs = Math.round((game.t - startedAt) / 60), m = Math.floor(secs / 60), all = save.done.length === PICTURES.length;
      $('wonT').textContent = `${PICTURES[level].name} collected`;
      $('wonP').textContent = `Every grain is in its bucket, in ${m ? m + ' min ' : ''}${secs % 60} s.` + (all ? ' That was the last picture: you have collected them all.' : '');
      open('won');
    } else {
      $('stuckP').textContent = extraUsed
        ? 'None of the buckets on the belt can reach their colour, and the extra place is already used.'
        : 'None of the buckets on the belt can reach their colour. You can add one more place to the belt, once per picture.';
      $('stuck').querySelector('[data-do=extra]').hidden = extraUsed;
      $('stuck').querySelector('[data-do=again]').classList.toggle('main', extraUsed);
      open('stuck');
    }
  }

  /* ---- drawing ---- */
  function box(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  // x, y: middle of the bucket's foot
  function bucket(x, y, b, size, hidden) {
    const z = size || 1, tw = BW / 2 * z, bw = BW * 0.37 * z, h = BH * z, c = hidden ? { base: '#a9b7b8', dark: '#75898c', light: '#cfd9d9' } : pal[b.c];
    ctx.fillStyle = 'rgba(8,26,32,.28)'; ctx.beginPath(); ctx.ellipse(x, y, bw * 1.25, 1.7 * z, 0, 0, 7); ctx.fill();
    ctx.fillStyle = c.base;
    ctx.beginPath(); ctx.moveTo(x - tw, y - h); ctx.lineTo(x + tw, y - h); ctx.lineTo(x + bw, y - 1.2 * z);
    ctx.quadraticCurveTo(x, y + 1.2 * z, x - bw, y - 1.2 * z); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = c.dark; ctx.globalAlpha = 0.55; ctx.fillRect(x + tw * 0.42, y - h, tw, h + 2); ctx.globalAlpha = 1;
    ctx.restore();
    // the mouth, with sand in it once there is some
    const f = b.got / b.cap;
    ctx.fillStyle = c.light; ctx.beginPath(); ctx.ellipse(x, y - h, tw, 2.5 * z, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#123640'; ctx.beginPath(); ctx.ellipse(x, y - h, tw - 1.1 * z, 1.7 * z, 0, 0, 7); ctx.fill();
    if (hidden) {
      ctx.fillStyle = '#1c2b31'; ctx.font = `800 ${9.5 * z}px "Cabinet Grotesk", "Segoe UI", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('?', x, y - h * 0.42); return;
    }
    // the gauge on the front fills from the bottom
    const gw = 5 * z, gh = 8.4 * z, gx = x - gw / 2, gy = y - h * 0.18 - gh;
    ctx.fillStyle = '#123640'; box(gx, gy, gw, gh, 1.5 * z); ctx.fill();
    if (f > 0) {
      ctx.save(); box(gx + 0.6 * z, gy + 0.6 * z, gw - 1.2 * z, gh - 1.2 * z, 1 * z); ctx.clip();
      ctx.fillStyle = c.light; ctx.fillRect(gx, gy + gh - 0.6 * z - (gh - 1.2 * z) * f, gw, gh); ctx.restore();
    }
    if (f >= 1) { ctx.fillStyle = c.base; ctx.beginPath(); ctx.ellipse(x, y - h - 0.6 * z, tw - 1.1 * z, 3.4 * z, 0, Math.PI, 0); ctx.ellipse(x, y - h, tw - 1.1 * z, 1.7 * z, 0, 0, Math.PI); ctx.fill(); }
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
    for (let i = 0; i < W * H; i++) px32[i] = game.g[i] ? pal[game.g[i]].n[game.shade[i]] : 0;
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

    /* buckets on the belt, the back ones first */
    const on = game.slots.map((b, i) => b && { b, p: slotXY(i) }).filter(Boolean).sort((a, z) => a.p[1] - z.p[1]);
    on.filter(o => !o.b.fly).forEach(o => bucket(o.p[0] + shake, o.p[1], o.b, 0.92));
    ctx.save(); ctx.beginPath(); ctx.rect(L.px - 6, L.py + H, W + 12, 12); ctx.clip();
    for (const p of bits) { ctx.fillStyle = p.col; ctx.fillRect(L.px + p.x - 0.5, L.py + p.y, 1.1, 1.6); }
    ctx.restore();
    on.filter(o => o.b.fly).forEach(o => {
      const t = 1 - o.b.fly / E.FLY, e = t * t * (3 - 2 * t), x0 = L.colX(o.b.from), y0 = L.qy + BH + 1;
      bucket(x0 + (o.p[0] - x0) * e, y0 + (o.p[1] - y0) * e - Math.sin(t * Math.PI) * 12, o.b, 1 - 0.08 * e);
    });
    leaving.forEach(l => {                      // a full bucket hops off to the side
      const t = l.t / 40, dir = l.x < W / 2 ? -1 : 1;
      ctx.save(); ctx.globalAlpha = Math.min(1, (1 - t) * 2.5);
      bucket(L.px + l.x + dir * t * 46, L.by + l.y + 4 - Math.sin(t * Math.PI) * 26 + t * 14, l.b, 0.92);
      ctx.restore();
    });
  }

  /* ---- dialogs ---- */
  function open(id) { document.querySelectorAll('dialog[open]').forEach(d => d.close()); $(id).showModal(); }
  function showLevels() {
    const ul = $('grid'); ul.textContent = '';
    PICTURES.forEach((pic, i) => {
      const li = document.createElement('li'), b = document.createElement('button'), c = document.createElement('canvas'), s = document.createElement('small');
      c.width = W; c.height = H; paintSand(c, grids[i], anyShade, palette(pic));
      s.textContent = save.done.includes(i) ? 'Collected' : SandLevels[i].reduce((n, q) => n + q.length, 0) + ' buckets';
      b.append(c, `${i + 1}. ${pic.name}`, s);
      if (i === level) b.setAttribute('aria-current', 'true');
      b.onclick = () => { $('levels').close(); load(i); };
      li.append(b); ul.append(li);
    });
    open('levels');
  }
  const DO = {
    levels: showLevels,
    close() { $('levels').close(); },
    next() { $('won').close(); load(level + 1); },
    again() { $('stuck').close(); load(level); },
    extra() { extraUsed = true; ended = 0; game.addSlot(); $('stuck').close(); }
  };
  document.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => DO[b.dataset.do]()));
  // Escape on an end-of-level dialog must not leave a dead board behind
  $('won').addEventListener('cancel', e => { e.preventDefault(); DO.next(); });
  $('stuck').addEventListener('cancel', e => { e.preventDefault(); extraUsed ? DO.again() : DO.extra(); });
  $('levels').addEventListener('close', () => { if (ended >= 50) load(level); });
  $('bLevels').onclick = showLevels;
  $('bAgain').onclick = () => load(level);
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
  document.addEventListener('visibilitychange', () => { if (document.hidden && ac) ac.suspend(); else if (ac && save.sound) ac.resume(); });
  if (document.fonts) document.fonts.load('800 20px "Cabinet Grotesk"');
  load(Math.min(save.level, PICTURES.length - 1));
  requestAnimationFrame(frame);
  self.SandSorcerer = { load, send, tick, draw, get game() { return game; } };   // for testing from the console
})();
