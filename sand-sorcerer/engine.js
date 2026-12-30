/* Sand Sorcerer: the sand, the belt, the buckets and the tools. No drawing in here,
   so scripts/sand-sorcerer/build-levels.js can play the levels in Node too. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SandEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const W = 120, H = 120;          // grains across and down
  const X0 = 8, SL = 104, R = 10;  // the belt: straight from x = 8 to 112, round ends of radius 10
  const LOOP = 2 * SL + 2 * Math.PI * R;
  const REACH = 8.5;               // a bucket takes sand this far either side of its middle
  const TURN = 8;                  // and goes on taking it this far round each end of the belt
  const RATE = 6;                  // grains per step into one bucket
  const SPEED = 0.7;               // belt, in grains per step (60 steps a second)
  const SLOTS = 5, MOST = 8;       // places on the belt, and the most it can be stretched to
  const FLY = 22;                  // steps for a bucket to hop onto the belt
  const STONE = 255;               // a pin in the picture: sand runs round it
  const BROOM = 9;                 // rows one broom sweeps
  const WILD = 600;                // grains a rainbow bucket holds

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---- pins: diamonds, so that no sand can rest on top ---- */
  const PINS = [[],
    [[60, 78, 8]],
    [[38, 80, 7], [82, 80, 7]],
    [[60, 56, 8], [34, 86, 7], [86, 86, 7]],
    [[30, 58, 7], [60, 84, 8], [90, 58, 7]],
    [[60, 40, 7], [36, 64, 7], [84, 64, 7], [60, 90, 8]]];
  function pin(grid, kind) {
    const g = grid.slice();
    (PINS[kind] || []).forEach(([x, y, r]) => {
      for (let b = y - r; b <= y + r; b++) for (let a = x - r; a <= x + r; a++) if (Math.abs(a - x) + Math.abs(b - y) <= r) g[b * W + a] = STONE;
    });
    return g;
  }

  /* ---- a level's queues, packed as text ----
     Queues are split by "|". A letter is a bucket: a = colour 1, b = colour 2...
     A capital is marked "?". A digit after it is ice. "~" ties it to the bucket
     beside it in the next queue. The buckets of one colour share its sand equally. */
  function unpack(text, grid) {
    const total = {}, count = {}, seen = {};
    grid.forEach(c => { total[c] = (total[c] || 0) + 1; });
    const cols = text.split('|').map(q => (q.match(/[a-zA-Z]\d?~?/g) || []).map(m => ({
      c: m[0].toLowerCase().charCodeAt(0) - 96, hidden: m[0] < 'a', ice: +(m.match(/\d/) || [0])[0], next: m.endsWith('~')
    })));
    cols.forEach(q => q.forEach(b => { count[b.c] = (count[b.c] || 0) + 1; }));
    cols.forEach(q => q.forEach(b => {
      const j = seen[b.c] = (seen[b.c] || 0) + 1, n = count[b.c], t = total[b.c] || 0;
      b.cap = Math.floor(t * j / n) - Math.floor(t * (j - 1) / n);
    }));
    let knot = 0;
    cols.forEach((q, i) => q.forEach((b, k) => { if (b.next && cols[i + 1] && cols[i + 1][k]) b.tie = cols[i + 1][k].tie = ++knot; }));
    return cols;
  }
  function pack(cols) {
    return cols.map(q => q.map(b => { const l = String.fromCharCode(96 + b.c); return (b.hidden ? l.toUpperCase() : l) + (b.ice || '') + (b.next ? '~' : ''); }).join('')).join('|');
  }

  /* ---- one game ----
     opts: seed, slots, speed and rate (1 = normal), see (how many rows of "?" are uncovered) */
  function Game(grid, columns, opts) {
    opts = opts || {};
    this.g = grid.slice();                       // colour of each grain, 0 = empty
    this.shade = new Uint8Array(W * H);          // grain-by-grain light and dark, moves with the grain
    const r = rng(opts.seed || 7);
    for (let i = 0; i < W * H; i++) this.shade[i] = (r() * 8) | 0;
    this.rand = r;
    this.see = opts.see || 1;
    this.speed = SPEED * (opts.speed || 1);
    this.rate = Math.round(RATE * (opts.rate || 1));
    this.cols = columns.map(col => col.map(b => ({ c: b.c, cap: b.cap, got: 0, hidden: !!b.hidden, ice: b.ice || 0, tie: b.tie || 0 })));
    this.uncover();
    const places = opts.slots || SLOTS;
    this.slots = new Array(places).fill(null);
    this.gap = LOOP / places;
    this.phase = 0;
    this.left = 0;
    for (let i = 0; i < W * H; i++) if (this.g[i] && this.g[i] !== STONE) this.left++;
    this.total = this.left;
    this.t = 0;
    this.peak = 0;                               // the most buckets on the belt at once
    this.moving = false;
    this.lo = new Int16Array(H).fill(W); this.hi = new Int16Array(H).fill(-1);     // where sand may move this pass
    this.lo2 = new Int16Array(H).fill(W); this.hi2 = new Int16Array(H).fill(-1);   // and in the next one
    this.state = 'play';                         // play, stuck or won
    this.taken = [];                             // [x, colour, shade, slot] for each grain taken this step
    this.filled = [];                            // [slot, bucket] for buckets that filled up this step
    this.gone = [];                              // [queue, row, bucket] for waiting buckets a tool filled
  }

  Game.prototype.slotPos = function (i) { return ((this.phase + i * this.gap) % LOOP + LOOP) % LOOP; };
  Game.prototype.uncover = function () { this.cols.forEach(q => { for (let k = 0; k < this.see && k < q.length; k++) q[k].hidden = false; }); };

  // distance along the belt to x, y. y = 0 on the back straight and 2R on the front one
  function beltXY(s) {
    if (s < SL) return [X0 + s, 0];
    s -= SL;
    const arc = Math.PI * R;
    if (s < arc) return [X0 + SL + Math.sin(s / R) * R, R - Math.cos(s / R) * R];
    s -= arc;
    if (s < SL) return [X0 + SL - s, 2 * R];
    s -= SL;
    return [X0 - Math.sin(s / R) * R, R + Math.cos(s / R) * R];
  }

  Game.prototype.freeSlot = function () {
    // the empty place that will reach the sand soonest, leaving time for the hop
    let best = -1, bestS = -1;
    for (let i = 0; i < this.slots.length; i++) {
      if (this.slots[i]) continue;
      const s = this.slotPos(i), key = s > LOOP - 14 || s < SL ? s % (LOOP - 14) / 1000 : s;
      if (key > bestS) { bestS = key; best = i; }
    }
    return best;
  };
  Game.prototype.free = function () { let n = 0; for (const b of this.slots) if (!b) n++; return n; };

  // '' when the front bucket can go, or why it cannot
  Game.prototype.why = function (col) {
    const q = this.cols[col], b = q && q[0];
    if (!b) return 'empty';
    if (b.ice) return 'ice';
    if (b.tie) {
      const mate = this.cols.findIndex((o, i) => i !== col && o.some(x => x.tie === b.tie));
      if (mate >= 0) {
        const m = this.cols[mate][0];
        if (m.tie !== b.tie) return 'tied';
        if (m.ice) return 'ice';
        return this.free() < 2 ? 'full' : '';
      }
    }
    return this.free() ? '' : 'full';
  };

  Game.prototype.put = function (b, from) {
    const i = this.freeSlot();
    b.fly = FLY; b.from = from; b.tie = 0; b.hidden = false;
    this.slots[i] = b;
    this.peak = Math.max(this.peak, this.slots.length - this.free());
    return i;
  };
  // sends the front bucket, and the one tied to it. Returns the queues that moved.
  Game.prototype.send = function (col) {
    if (this.state !== 'play' || this.why(col)) return [];
    const tie = this.cols[col][0].tie, went = [col];
    if (tie) this.cols.forEach((q, i) => { if (i !== col && q[0] && q[0].tie === tie) went.push(i); });
    went.forEach(i => this.put(this.cols[i].shift(), i));
    this.uncover();
    return went;
  };
  Game.prototype.waiting = function () { return this.cols.reduce((n, q) => n + q.length, 0); };

  /* ---- falling sand ---- */
  // the grain at x, y has gone or arrived, so its neighbours may move in the next pass
  Game.prototype.touch = function (x, y) {
    const a = x > 0 ? x - 1 : 0, z = x < W - 1 ? x + 1 : x;
    if (a < this.lo2[y]) this.lo2[y] = a;
    if (z > this.hi2[y]) this.hi2[y] = z;
    if (y > 0) { if (a < this.lo2[y - 1]) this.lo2[y - 1] = a; if (z > this.hi2[y - 1]) this.hi2[y - 1] = z; }
  };
  Game.prototype.fall = function () {
    const g = this.g, sh = this.shade, lo = this.lo2, hi = this.hi2;
    this.lo2 = this.lo.fill(W); this.hi2 = this.hi.fill(-1); this.lo = lo; this.hi = hi;
    let moved = false;
    const flip = this.t & 1;
    for (let y = H - 2; y >= 0; y--) {
      if (hi[y] < 0) continue;
      const row = y * W, ltr = (y + flip) & 1;
      for (let x = ltr ? lo[y] : hi[y]; ltr ? x <= hi[y] : x >= lo[y]; x += ltr ? 1 : -1) {
        const i = row + x;
        if (!g[i] || g[i] === STONE) continue;
        const d = i + W;
        let to = -1;
        if (!g[d]) to = d;
        else {
          const l = x > 0 && !g[d - 1] && !g[i - 1], rr = x < W - 1 && !g[d + 1] && !g[i + 1];
          if (l && rr) to = this.rand() < 0.5 ? d - 1 : d + 1;
          else if (l) to = d - 1;
          else if (rr) to = d + 1;
        }
        if (to < 0) continue;
        g[to] = g[i]; sh[to] = sh[i]; g[i] = 0; moved = true;
        const tx = to - row - W;
        this.touch(x, y); this.touch(tx, y + 1);
        // neighbours that this pass has still to reach
        const a = Math.max(0, Math.min(x, tx) - 1), z = Math.min(W - 1, Math.max(x, tx) + 1);
        if (a < lo[y]) lo[y] = a;
        if (z > hi[y]) hi[y] = z;
        if (y > 0) { if (a < lo[y - 1]) lo[y - 1] = a; if (z > hi[y - 1]) hi[y - 1] = z; }
      }
    }
    return moved;
  };
  Game.prototype.take = function (i) {           // lift out one grain
    const c = this.g[i];
    this.g[i] = 0; this.left--; this.moving = true;
    this.touch(i % W, (i / W) | 0);
    return c;
  };

  // how many grains of each colour lie on the floor of the frame
  Game.prototype.floor = function () {
    const n = {};
    for (let i = (H - 1) * W; i < H * W; i++) if (this.g[i]) n[this.g[i]] = (n[this.g[i]] || 0) + 1;
    return n;
  };

  Game.prototype.step = function () {
    this.taken.length = 0; this.filled.length = 0; this.gone.length = 0;
    if (this.state === 'won') return;
    this.t++;
    // with no buckets left to send there is nothing to decide, so hurry up
    const speed = this.waiting() === 0 ? this.speed * 1.8 : this.speed;
    if (this.state === 'play') this.phase = (this.phase + speed) % LOOP;
    const want = LOOP / this.slots.length;
    this.gap += Math.max(-0.5, Math.min(0.5, want - this.gap));

    const base = (H - 1) * W;
    for (let i = 0; i < this.slots.length; i++) {
      const b = this.slots[i];
      if (!b) continue;
      if (b.got >= b.cap) { this.fill(i); continue; }
      if (b.fly > 0) { b.fly--; continue; }
      const s = this.slotPos(i);
      if (s > SL + TURN && s < LOOP - TURN) continue;      // only the back straight runs under the sand
      // rounding an end, a bucket reaches right into the corner, so that no grains stay behind there
      const cx = X0 + (s > SL + TURN ? 0 : Math.min(s, SL)), left = s > SL + TURN || cx < X0 + REACH, right = !left && cx > X0 + SL - REACH;
      const a = left ? 0 : Math.ceil(cx - REACH - 0.5), z = right ? W - 1 : Math.floor(cx + REACH - 0.5);
      const n = z - a + 1, hop = n % 5 ? 5 : 7, start = (this.rand() * n) | 0;
      let room = Math.min(this.rate, b.cap - b.got);
      for (let k = 0; k < n && room > 0; k++) {
        const x = a + (start + k * hop) % n;     // hop shares no factor with n, so every cell gets a turn
        const c = this.g[base + x];
        if (b.wild ? !c : c !== b.c) continue;
        this.taken.push([x, c, this.shade[base + x], i]);
        this.take(base + x);
        if (b.wild) this.credit(c);
        b.got++; room--;
      }
      if (b.got >= b.cap) this.fill(i);
    }
    if (this.moving) { const m1 = this.fall(), m2 = this.fall(); this.moving = m1 || m2; }

    if (this.left === 0) { this.state = 'won'; return; }
    if (this.state === 'play' && !this.moving) this.judge();
  };

  Game.prototype.fill = function (i) {
    this.filled.push([i, this.slots[i]]);
    this.slots[i] = null;
    this.cols.forEach(q => { if (q[0] && q[0].ice) q[0].ice--; });   // every full bucket melts some ice
  };

  // jammed: the sand is still, no bucket on the belt can reach its colour and none can be sent
  Game.prototype.judge = function () {
    if (this.slots.some(b => b && b.fly)) return;
    for (let i = 0; i < this.cols.length; i++) if (!this.why(i)) return;
    const f = this.floor();
    if (this.slots.some(b => b && (b.wild || f[b.c]))) return;
    // ice alone never ends a game: with a place open and nothing else to do, it melts
    if (this.free()) {
      const iced = this.cols.filter(q => q[0] && q[0].ice);
      if (iced.length) { iced.forEach(q => { q[0].ice = 0; }); return; }
    }
    this.state = 'stuck';
  };

  /* ---- tools ----
     Sand and buckets always add up, so sand that a tool removes is credited to the
     buckets that were waiting for it: the belt first, then the front of the queues. */
  Game.prototype.credit = function (c) {
    for (const b of this.slots) if (b && !b.wild && b.c === c && b.got < b.cap) { b.got++; return; }
    const deep = Math.max(...this.cols.map(q => q.length));
    for (let k = 0; k < deep; k++) for (let i = 0; i < this.cols.length; i++) {
      const b = this.cols[i][k];
      if (b && b.c === c && b.got < b.cap) {
        if (++b.got >= b.cap) { this.gone.push([i, k, b]); this.cols[i].splice(k, 1); this.uncover(); }
        return;
      }
    }
  };
  Game.prototype.resume = function () { if (this.state === 'stuck') this.state = 'play'; };

  Game.prototype.addSlot = function () {
    if (this.slots.length >= MOST) return false;
    this.slots.push(null); this.resume(); return true;
  };
  Game.prototype.broom = function () {           // returns the swept grains as [x, y, colour, shade]
    const out = [];
    this.gone.length = 0;
    for (let y = H - BROOM; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, c = this.g[i];
      if (c && c !== STONE) { out.push([x, y, c, this.shade[i]]); this.take(i); this.credit(c); }
    }
    this.resume(); return out;
  };
  Game.prototype.vanish = function (c) {         // one colour: its sand and its buckets
    const out = [];
    for (let i = 0; i < W * H; i++) if (this.g[i] === c) { out.push([i % W, (i / W) | 0, c, this.shade[i]]); this.take(i); }
    this.slots = this.slots.map(b => b && b.c === c && !b.wild ? null : b);
    this.cols = this.cols.map(q => q.filter(b => b.c !== c));
    this.uncover(); this.resume(); return out;
  };
  Game.prototype.rainbow = function () {
    if (!this.free()) return false;
    this.put({ c: 0, wild: true, cap: Math.min(WILD, this.left), got: 0, ice: 0 }, -1);
    this.resume(); return true;
  };
  Game.prototype.hook = function (slot) {        // takes a bucket back to the front of its queue
    const b = this.slots[slot];
    if (!b || b.wild) return false;
    this.slots[slot] = null; b.fly = 0;
    this.cols[b.from].unshift(b);
    this.resume(); return true;
  };
  Game.prototype.stir = function () {            // deals the queues again, useful colours in front
    const all = [].concat(...this.cols), f = this.floor(), n = this.cols.length;
    if (!all.length) return false;
    all.forEach(b => { b.hidden = false; b.ice = 0; b.tie = 0; });
    for (let i = all.length - 1; i > 0; i--) { const j = (this.rand() * (i + 1)) | 0; [all[i], all[j]] = [all[j], all[i]]; }
    const front = [], on = {};
    this.slots.forEach(b => { if (b) on[b.c] = (on[b.c] || 0) + 1; });
    while (front.length < n && all.length) {
      let best = 0, score = -1;
      all.forEach((b, i) => { const s = (f[b.c] || 0) / (1 + 2 * (on[b.c] || 0)); if (s > score) { score = s; best = i; } });
      const b = all.splice(best, 1)[0]; on[b.c] = (on[b.c] || 0) + 1; front.push(b);
    }
    this.cols = this.cols.map(() => []);
    front.concat(all).forEach((b, i) => this.cols[i % n].push(b));
    this.resume(); return true;
  };

  return { W, H, X0, SL, R, LOOP, SPEED, SLOTS, MOST, FLY, STONE, BROOM, PINS, rng, pin, pack, unpack, Game, beltXY };
});
