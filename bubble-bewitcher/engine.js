/* Bubble Bewitcher: the rules, with no drawing, so a test player can run them too.
   Lengths are in bubble radii. The field is 22 wide. Even rows hold 11 bubbles, odd rows 10, moved half a
   bubble to the right. Row 0 hangs from the ceiling. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.BubbleEngine = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const COLS = 11, WIDE = 22, STEP = Math.sqrt(3), DEAD = 12, SEEN = 8;   // a bubble resting on row DEAD ends the level; about SEEN rows show at first
  const SHOOT = { x: 11, y: 1 + DEAD * STEP + 3.4 }, TALL = SHOOT.y + 3.5;
  const TOUCH = 1.74, LOW = 0.14;                                         // bubbles slip past each other a little; flattest shot allowed

  /* one letter for each bubble in a level: a colour with a kind, a stone, a rainbow or nothing */
  const KINDS = ['', 'ice', 'hide', 'bolt', 'seed', 'fuse', 'star', 'turn'];
  const ABC = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const letter = b => !b ? '.' : b.k === 'stone' ? '#' : b.k === 'wild' ? '*' : ABC[KINDS.indexOf(b.k) * 6 + b.c];
  function bubble(ch) {
    if (ch === '.') return null;
    if (ch === '#') return { c: -1, k: 'stone' };
    if (ch === '*') return { c: -1, k: 'wild' };
    const n = ABC.indexOf(ch), b = { c: n % 6, k: KINDS[n / 6 | 0] };
    if (b.k === 'fuse') b.n = 9;
    return b;
  }
  const rng = seed => { let a = (seed * 2654435761 >>> 0) || 1; return () => { a ^= a << 13; a >>>= 0; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; }; };
  const size = r => r % 2 ? COLS - 1 : COLS;
  const inside = (r, c) => r >= 0 && c >= 0 && c < size(r);
  const around = (r, c) => { const o = r % 2 ? 0 : -1; return [[r, c - 1], [r, c + 1], [r - 1, c + o], [r - 1, c + o + 1], [r + 1, c + o], [r + 1, c + o + 1]].filter(q => inside(q[0], q[1])); };

  /* level = { rows: [strings], colours, shots, seed, goal: 'clear' | 'free', press: shots between ceiling drops, bag: fixed first colours } */
  function Game(level, turn) {
    const g = this;
    g.level = level; g.rows = level.rows.map((s, r) => Array.from({ length: size(r) }, (_, c) => bubble(s[c] || '.')));
    g.luck = rng(level.seed + (turn || 0) * 7919); g.bag = (level.bag || []).slice();
    g.shots = level.shots; g.fired = 0; g.state = 'play'; g.goal = level.goal || 'clear'; g.freed = 0; g.stars = g.each().filter(b => b[2].k === 'star').length;
    g.shift = Math.max(0, g.lowest() - SEEN); g.now = g.draw(); g.next = g.draw();
  }
  Game.prototype = {
    at(r, c) { return inside(r, c) && g(this, r)[c] || null; },
    put(r, c, b) { while (this.rows.length <= r) this.rows.push(Array(size(this.rows.length)).fill(null)); this.rows[r][c] = b; },
    each() { const out = []; this.rows.forEach((q, r) => q.forEach((b, c) => { if (b) out.push([r, c, b]); })); return out; },
    lowest() { for (let r = this.rows.length - 1; r >= 0; r--) if (this.rows[r].some(Boolean)) return r; return -1; },
    x: (r, c) => 1 + 2 * c + (r % 2),
    y(r) { return 1 + (r - this.shift) * STEP; },
    colours() { const s = new Set(); this.rows.forEach(q => q.forEach(b => { if (b && b.c >= 0) s.add(b.c); })); return [...s].sort(); },
    // the colours that can be seen: rows still above the screen do not count, unless there is nothing else
    seen() { const s = new Set(); this.each().forEach(([r, , b]) => { if (b.c >= 0 && r >= this.shift && b.k !== 'hide') s.add(b.c); }); return s.size ? [...s].sort() : this.colours(); },
    draw() {
      if (this.bag.length) return this.bag.shift();
      const all = this.seen(); return all.length ? all[this.luck() * all.length | 0] : 0;
    },
    swap() { if (this.state !== 'play' || this.shots < 2) return false; const a = this.now; this.now = this.next; this.next = a; return true; },

    /* where a shot at this angle goes: corners of the path, how long it is and the place it stops in */
    trace(angle, far) {
      const a = Math.max(LOW, Math.min(Math.PI - LOW, angle)), top = this.y(0), d = 0.12;
      let x = SHOOT.x, y = SHOOT.y, vx = Math.cos(a) * d, vy = -Math.sin(a) * d, run = 0, hit = null;
      const path = [[x, y]];
      for (let i = 0; i < 4000; i++) {
        x += vx; y += vy; run += d;
        if (x < 1 || x > WIDE - 1) { x = x < 1 ? 2 - x : 2 * (WIDE - 1) - x; vx = -vx; path.push([x, y]); }
        if (far && run > far) { path.push([x, y]); return { path, run, cell: null, hit: null }; }
        if (y <= top) { y = top; break; }
        const r = Math.round((y - 1) / STEP + this.shift);
        for (let q = r - 1; q <= r + 1 && !hit; q++) {
          const row = this.rows[q]; if (!row) continue;
          const c = Math.round((x - 1 - (q % 2)) / 2), yy = this.y(q);
          for (let k = c - 1; k <= c + 1; k++) if (row[k] && (this.x(q, k) - x) ** 2 + (yy - y) ** 2 < TOUCH * TOUCH) { hit = [q, k]; break; }
        }
        if (hit) break;
      }
      path.push([x, y]);
      const near = Math.round((y - 1) / STEP + this.shift); let cell = null, best = 1e9;
      for (let r = Math.max(0, near - 2); r <= near + 2; r++) for (let c = 0; c < size(r); c++) {
        if (this.at(r, c)) continue;
        const m = (this.x(r, c) - x) ** 2 + (this.y(r) - y) ** 2;
        if (m < best && (r === 0 || around(r, c).some(([p, q]) => this.at(p, q)))) { best = m; cell = [r, c]; }
      }
      return { path, run, cell, hit };
    },

    /* bubbles that would pop together with colour c landing on r, c */
    group(r, c, colour) {
      const seen = new Set([r * COLS + c]), out = [[r, c]], line = [[r, c]];
      while (line.length) {
        const [p, q] = line.pop();
        around(p, q).forEach(([a, b]) => {
          const k = a * COLS + b, w = this.at(a, b);
          if (!w || seen.has(k) || !(w.k === 'wild' || (w.c === colour && w.k !== 'ice' && w.k !== 'hide'))) return;
          seen.add(k); out.push([a, b]); line.push([a, b]);
        });
      }
      return out;
    },
    // takes bubbles away, sets off any lightning among them, wakes their neighbours, then drops what hangs loose
    burst(list, out) {
      const gone = new Map(), line = list.slice();
      while (line.length) {
        const [r, c] = line.shift(), k = r * COLS + c, b = this.at(r, c); if (!b || gone.has(k)) continue;
        gone.set(k, [r, c, b]);
        if (b.k === 'bolt') { out.bolts.push(r); this.rows[r].forEach((w, q) => { if (w) line.push([r, q]); }); }
      }
      gone.forEach(([r, c]) => { this.rows[r][c] = null; });
      gone.forEach(([r, c, b]) => { out.popped.push([r, c, b]); if (b.k === 'star') this.freed++; });
      gone.forEach(([r, c]) => around(r, c).forEach(([p, q]) => this.wake(p, q, out)));
      this.fall(out);
    },
    wake(r, c, out) { const b = this.at(r, c); if (b && (b.k === 'ice' || b.k === 'hide')) { out.woke.push([r, c, b.k]); b.k = ''; } },
    fall(out) {
      const held = new Set(), line = [];
      (this.rows[0] || []).forEach((b, c) => { if (b) { held.add(c); line.push([0, c]); } });
      while (line.length) { const [r, c] = line.pop(); around(r, c).forEach(([p, q]) => { const k = p * COLS + q; if (this.at(p, q) && !held.has(k)) { held.add(k); line.push([p, q]); } }); }
      this.each().forEach(([r, c, b]) => { if (!held.has(r * COLS + c)) { this.rows[r][c] = null; out.fell.push([r, c, b]); if (b.k === 'star') this.freed++; } });
    },

    /* one shot. power: nothing, 'lance' (straight through) or 'bomb'. Tells the screen all that happened */
    shoot(angle, power) {
      if (this.state !== 'play') return null;
      const out = { colour: this.now, power, path: null, cell: null, popped: [], fell: [], woke: [], bolts: [], turned: 0, grown: [], stoned: [], from: this.shift, to: this.shift };
      if (power === 'lance') {
        const a = Math.max(LOW, Math.min(Math.PI - LOW, angle)), dx = Math.cos(a), dy = -Math.sin(a), hit = [];
        this.each().forEach(([r, c]) => { const x = this.x(r, c) - SHOOT.x, y = this.y(r) - SHOOT.y; if (y + SHOOT.y > -1.5 && Math.abs(x * dy - y * dx) < 1.25) hit.push([r, c]); });
        const side = dx > 0 ? (WIDE - SHOOT.x) / dx : dx < 0 ? -SHOOT.x / dx : 1e9, run = Math.min(side, (SHOOT.y + 2) / -dy);
        out.path = [[SHOOT.x, SHOOT.y], [SHOOT.x + dx * run, SHOOT.y + dy * run]]; out.run = run;
        this.burst(hit, out); this.settle(out, true); return out;
      }
      const t = this.trace(angle); out.path = t.path; out.run = t.run; out.cell = t.cell;
      if (!t.cell) return null;
      const [r, c] = t.cell;
      if (power === 'bomb') {
        const x = this.x(r, c), y = this.y(r), hit = this.each().filter(([p, q]) => (this.x(p, q) - x) ** 2 + (this.y(p) - y) ** 2 < 4.3 ** 2);
        this.burst(hit, out); this.settle(out, true); return out;
      }
      const colour = this.now; this.now = this.next; this.shots--; this.fired++;
      this.put(r, c, { c: colour, k: '' });
      around(r, c).forEach(([p, q]) => { const b = this.at(p, q); if (b && b.k === 'hide') this.wake(p, q, out); });      // a hidden one shows itself before it counts
      const set = this.group(r, c, colour);
      if (set.length >= 3) this.burst(set, out); else around(r, c).forEach(([p, q]) => this.wake(p, q, out));
      this.after(out); this.settle(out);
      this.next = this.draw(); this.fix();
      return out;
    },
    /* every bubble of one colour */
    drain(colour) {
      if (this.state !== 'play') return null;
      const out = { power: 'drain', popped: [], fell: [], woke: [], bolts: [], turned: 0, grown: [], stoned: [], from: this.shift, to: this.shift };
      this.burst(this.each().filter(q => q[2].c === colour && q[2].k !== 'hide'), out); this.settle(out, true); return out;
    },
    // no use holding a colour that is no longer there
    fix() { const all = this.seen(), any = this.colours(); if (!all.length || this.bag.length) return; ['now', 'next'].forEach(k => { if (!any.includes(this[k])) this[k] = all[this.luck() * all.length | 0]; }); },

    // the world takes its turn: clocks tick, seeds grow, curses count down and ceilings drop
    after(out) {
      const all = this.each(), n = this.level.colours;
      all.forEach(([r, c, b]) => {
        if (b.k === 'turn') { b.c = (b.c + 1) % n; out.turned++; }
        if (b.k === 'seed' && this.fired % 4 === 0) {
          const free = around(r, c).filter(([p, q]) => !this.at(p, q) && p - this.shift < DEAD - 2);
          if (free.length) { const [p, q] = free[this.luck() * free.length | 0], cs = this.colours(); this.put(p, q, { c: cs[this.luck() * cs.length | 0], k: '' }); out.grown.push([p, q, r, c]); }
        }
        if (b.k === 'fuse' && --b.n <= 0) {
          b.k = ''; around(r, c).forEach(([p, q]) => { const w = this.at(p, q); if (w && w.c >= 0 && w.k !== 'star' && w.k !== 'fuse') { this.rows[p][q] = { c: -1, k: 'stone' }; out.stoned.push([p, q]); } });
        }
      });
      if (this.level.press && this.fired % this.level.press === 0) this.shift--;
    },
    settle(out, free) {
      const low = this.lowest();
      if (this.shift > 0) this.shift = Math.max(0, Math.min(this.shift, low - SEEN));
      out.to = this.shift; if (free) this.fix();
      if (this.goal === 'free' ? this.freed >= this.stars : !this.colours().length) { this.state = 'won'; out.rest = this.each(); }
      else if (low - this.shift >= DEAD) this.state = 'low';
      else if (this.shots <= 0) this.state = 'out';
    },
    // a second chance: more bubbles, or the lowest rows cleared
    rescue(n) {
      if (this.state === 'low') { this.each().forEach(([r, c, b]) => { if (r - this.shift >= DEAD - 4) { this.rows[r][c] = null; if (b.k === 'star') this.freed++; } }); this.shots = Math.max(this.shots, n); }
      else this.shots += n;
      this.state = 'play'; this.fix(); if (this.goal === 'free' ? this.freed >= this.stars : !this.colours().length) this.state = 'won';
    }
  };
  function g(game, r) { return game.rows[r] || []; }
  return { Game, COLS, WIDE, STEP, DEAD, SEEN, SHOOT, TALL, LOW, KINDS, bubble, letter, rng, size, inside, around };
});
