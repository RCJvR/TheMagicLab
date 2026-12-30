/* Sand Sorcerer: the sand, the belt and the buckets. No drawing in here, so
   scripts/sand-sorcerer/build-levels.js can play the levels in Node too. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SandEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const W = 120, H = 120;          // grains across and down
  const X0 = 8, SL = 104, R = 10;  // the belt: straight from x = 8 to 112, round ends of radius 10
  const LOOP = 2 * SL + 2 * Math.PI * R;
  const REACH = 8.5;               // a bucket takes sand this far either side of its middle
  const RATE = 6;                  // grains per step into one bucket
  const SPEED = 0.7;               // belt, in grains per step (60 steps a second)
  const SLOTS = 5;
  const FLY = 22;                  // steps for a bucket to hop onto the belt

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---- painting a picture in sand ---- */
  function painter() {
    const g = new Uint8Array(W * H);
    const p = {
      g,
      fn(c, test) {
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (test(x + 0.5, y + 0.5)) g[y * W + x] = c;
      },
      fill(c) { g.fill(c); },
      rect(c, x, y, w, h) { p.fn(c, (a, b) => a >= x && a < x + w && b >= y && b < y + h); },
      ell(c, x, y, rx, ry, turn) {
        const co = Math.cos(turn || 0), si = Math.sin(turn || 0);
        p.fn(c, (a, b) => {
          const u = (a - x) * co + (b - y) * si, v = -(a - x) * si + (b - y) * co;
          return (u * u) / (rx * rx) + (v * v) / (ry * ry) <= 1;
        });
      },
      circ(c, x, y, r) { p.ell(c, x, y, r, r); },
      poly(c, pts) {
        p.fn(c, (a, b) => {
          let inside = false;
          for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
            const [xi, yi] = pts[i], [xj, yj] = pts[j];
            if ((yi > b) !== (yj > b) && a < ((xj - xi) * (b - yi)) / (yj - yi) + xi) inside = !inside;
          }
          return inside;
        });
      },
      line(c, pts, w) {   // round-ended thick line through the points
        p.fn(c, (a, b) => {
          for (let i = 1; i < pts.length; i++) {
            const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
            const dx = x2 - x1, dy = y2 - y1;
            const t = Math.max(0, Math.min(1, ((a - x1) * dx + (b - y1) * dy) / (dx * dx + dy * dy)));
            if (Math.hypot(a - x1 - t * dx, b - y1 - t * dy) <= w / 2) return true;
          }
          return false;
        });
      },
      cloud(c, x, y, s) { p.ell(c, x, y, 13 * s, 5 * s); p.circ(c, x - 4 * s, y - 4 * s, 6 * s); p.circ(c, x + 5 * s, y - 3 * s, 5 * s); }
    };
    return p;
  }

  /* ---- one game ---- */
  // columns: arrays of { c, cap, hidden }, first bucket in each is the one you can tap
  function Game(grid, columns, opts) {
    this.g = grid.slice();                       // colour of each grain, 0 = empty
    this.shade = new Uint8Array(W * H);          // grain-by-grain light and dark, moves with the grain
    const r = rng((opts && opts.seed) || 7);
    for (let i = 0; i < W * H; i++) this.shade[i] = (r() * 8) | 0;
    this.rand = r;
    this.cols = columns.map(col => col.map(b => ({ c: b.c, cap: b.cap, got: 0, hidden: !!b.hidden })));
    this.cols.forEach(col => { if (col[0]) col[0].hidden = false; });
    const places = (opts && opts.slots) || SLOTS;
    this.slots = new Array(places).fill(null);
    this.gap = LOOP / places;
    this.phase = 0;
    this.left = 0;
    for (let i = 0; i < W * H; i++) if (this.g[i]) this.left++;
    this.total = this.left;
    this.t = 0;
    this.moving = false;
    this.top = 0;                                // highest row with sand in it
    this.state = 'play';                         // play, stuck or won
    this.taken = [];                             // [x, colour, shade, slot] for each grain taken this step
    this.filled = [];                            // [slot, bucket] for buckets that filled up this step
  }

  Game.prototype.slotPos = function (i) { return ((this.phase + i * this.gap) % LOOP + LOOP) % LOOP; };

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

  Game.prototype.send = function (col) {
    if (this.state !== 'play') return -1;
    const q = this.cols[col];
    if (!q || !q.length) return -1;
    const i = this.freeSlot();
    if (i < 0) return -1;
    const b = q.shift();
    b.fly = FLY; b.from = col;
    this.slots[i] = b;
    if (q[0]) q[0].hidden = false;
    return i;
  };

  Game.prototype.addSlot = function () {
    this.slots.push(null);
    if (this.state === 'stuck') this.state = 'play';
  };

  Game.prototype.waiting = function () { return this.cols.reduce((n, q) => n + q.length, 0); };

  Game.prototype.rowHas = function (y) {
    for (let i = y * W; i < (y + 1) * W; i++) if (this.g[i]) return true;
    return false;
  };

  Game.prototype.fall = function () {
    const g = this.g, sh = this.shade;
    let moved = false;
    const flip = this.t & 1;
    // sand only ever goes down, so rows that have emptied at the top stay empty
    while (this.top < H - 1 && !this.rowHas(this.top)) this.top++;
    for (let y = H - 2; y >= this.top; y--) {
      const row = y * W, ltr = (y + flip) & 1;
      for (let k = 0; k < W; k++) {
        const x = ltr ? k : W - 1 - k, i = row + x;
        if (!g[i]) continue;
        const d = i + W;
        let to = -1;
        if (!g[d]) to = d;
        else {
          const l = x > 0 && !g[d - 1] && !g[i - 1], rr = x < W - 1 && !g[d + 1] && !g[i + 1];
          if (l && rr) to = this.rand() < 0.5 ? d - 1 : d + 1;
          else if (l) to = d - 1;
          else if (rr) to = d + 1;
        }
        if (to >= 0) { g[to] = g[i]; sh[to] = sh[i]; g[i] = 0; moved = true; }
      }
    }
    return moved;
  };

  // how many grains of each colour lie on the floor of the frame
  Game.prototype.floor = function () {
    const n = {};
    for (let i = (H - 1) * W; i < H * W; i++) if (this.g[i]) n[this.g[i]] = (n[this.g[i]] || 0) + 1;
    return n;
  };

  Game.prototype.step = function () {
    this.taken.length = 0; this.filled.length = 0;
    if (this.state === 'won') return;
    this.t++;
    // with no buckets left to send there is nothing to decide, so hurry up
    const speed = this.waiting() === 0 ? SPEED * 1.8 : SPEED;
    if (this.state === 'play') this.phase = (this.phase + speed) % LOOP;
    const want = LOOP / this.slots.length;
    this.gap += Math.max(-0.5, Math.min(0.5, want - this.gap));

    const base = (H - 1) * W;
    for (let i = 0; i < this.slots.length; i++) {
      const b = this.slots[i];
      if (!b) continue;
      if (b.fly > 0) { b.fly--; continue; }
      const s = this.slotPos(i);
      if (s > SL) continue;                      // only the back straight runs under the sand
      const cx = X0 + s;
      const a = Math.max(0, Math.ceil(cx - REACH - 0.5)), z = Math.min(W - 1, Math.floor(cx + REACH - 0.5));
      const n = z - a + 1, start = (this.rand() * n) | 0;
      let room = Math.min(RATE, b.cap - b.got);
      for (let k = 0; k < n && room > 0; k++) {
        const x = a + (start + k * 5) % n;       // 5 shares no factor with 16, 17 or 18, so every cell gets a turn
        if (this.g[base + x] !== b.c) continue;
        this.taken.push([x, b.c, this.shade[base + x], i]);
        this.g[base + x] = 0;
        b.got++; this.left--; room--;
      }
      if (b.got >= b.cap) { this.filled.push([i, b]); this.slots[i] = null; }
    }
    if (this.taken.length) this.moving = true;
    if (this.moving) { const m1 = this.fall(), m2 = this.fall(); this.moving = m1 || m2; }

    if (this.left === 0) { this.state = 'won'; return; }
    if (this.state === 'play' && !this.moving && this.slots.every(b => b && !b.fly)) {
      const f = this.floor();
      if (!this.slots.some(b => f[b.c])) this.state = 'stuck';
    }
  };

  return { W, H, X0, SL, R, LOOP, SPEED, SLOTS, FLY, rng, painter, Game, beltXY };
});
