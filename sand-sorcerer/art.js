/* Sand Sorcerer: the sand colours, the drawing kit and the list of rooms.
   Each room in rooms/ adds twenty pictures: [name, p => ...drawing...]. A picture is
   painted on 120 x 120 grains with colour names; y runs down. The page knows the rooms from
   the list in rooms.js and fetches a room's drawings when need() asks for them. After changing one, run
   node scripts/sand-sorcerer/build-levels.js so that its buckets still suit it. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else root.SandArt = factory(root.SandEngine);
})(typeof self !== 'undefined' ? self : this, function (E) {
  'use strict';
  const { W, H, rng } = E;
  const COLOURS = {
    red: '#d8433f', coral: '#fa8c6a', orange: '#f0932b', yellow: '#f9c440', cream: '#fbeed3', pink: '#f49bbb', rose: '#dd4f86',
    purple: '#8a4aa6', lilac: '#c4a7e2', navy: '#2f55ae', blue: '#3a9fd0', sky: '#a6dcea', teal: '#1f9a96', mint: '#a4e8bd',
    lime: '#9ccb4b', green: '#3f9a5a', forest: '#286349', tan: '#d9ab78', brown: '#9a6240', wood: '#562f29', grey: '#66748f',
    silver: '#a7abb9', ink: '#33304f', maroon: '#8f2d45'
  };
  const TINY = 100, MANY = 8;                    // least sand for a colour, most colours in a picture

  const labs = {};
  function lab(name) {                           // how a colour looks, so that distances mean something
    if (labs[name]) return labs[name];
    const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(COLOURS[name].slice(i, i + 2), 16) / 255; return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92; });
    const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
    const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089);
    return labs[name] = [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  }
  const apart = (a, b) => { const p = lab(a), q = lab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };

  function painter(seed) {
    const g = new Uint8Array(W * H), names = [''], R = rng(seed || 1);
    let M = [1, 0, 0, 1, 0, 0], only = null;
    const idx = c => {
      if (!COLOURS[c]) throw new Error('no colour called ' + c);
      let i = names.indexOf(c); if (i < 0) { i = names.length; names.push(c); } return i;
    };
    // paints where test(x, y) holds; box is the part of the drawing worth looking at
    function paint(c, box, test) {
      const [a, b, cc, d, e, f] = M, det = a * d - b * cc, n = idx(c);
      let x0 = 0, y0 = 0, x1 = W, y1 = H;
      if (box) {
        const xs = [], ys = [];
        [[0, 1], [2, 1], [0, 3], [2, 3]].forEach(([i, j]) => { xs.push(a * box[i] + cc * box[j] + e); ys.push(b * box[i] + d * box[j] + f); });
        x0 = Math.max(0, Math.floor(Math.min(...xs)) - 1); x1 = Math.min(W, Math.ceil(Math.max(...xs)) + 1);
        y0 = Math.max(0, Math.floor(Math.min(...ys)) - 1); y1 = Math.min(H, Math.ceil(Math.max(...ys)) + 1);
      }
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        const i = y * W + x;
        if (only && !only.includes(g[i])) continue;
        const u = x + 0.5 - e, v = y + 0.5 - f;
        if (test((d * u - cc * v) / det, (a * v - b * u) / det)) g[i] = n;
      }
    }
    const pairs = q => { const o = []; for (let i = 0; i < q.length; i += 2) o.push([q[i], q[i + 1]]); return o; };
    const spline = (q, closed) => {              // a smooth line through the points
      const P = pairs(q), n = P.length, o = [];
      for (let i = 0; i < (closed ? n : n - 1); i++) {
        const at = k => closed ? P[(k + n) % n] : P[Math.max(0, Math.min(n - 1, k))];
        const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
        for (let s = 0; s < 8; s++) {
          const t = s / 8, t2 = t * t, t3 = t2 * t;
          for (const k of [0, 1]) o.push(0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3));
        }
      }
      if (!closed) o.push(...P[n - 1]);
      return o;
    };
    const span = (P, w) => [Math.min(...P.map(q => q[0])) - w, Math.min(...P.map(q => q[1])) - w, Math.max(...P.map(q => q[0])) + w, Math.max(...P.map(q => q[1])) + w];
    const p = {
      R, W, H,
      pick: a => a[(R() * a.length) | 0], num: (a, b) => a + R() * (b - a),
      bg(c) { paint(c, null, () => true); },
      f(c, test) { paint(c, null, test); },                                   // anywhere the test holds
      r(c, x, y, w, h) { paint(c, [x, y, x + w, y + h], (a, b) => a >= x && a < x + w && b >= y && b < y + h); },
      rr(c, x, y, w, h, q) {                                                  // rounded rectangle
        paint(c, [x, y, x + w, y + h], (a, b) => Math.hypot(Math.max(0, x + q - a, a - x - w + q), Math.max(0, y + q - b, b - y - h + q)) <= q);
      },
      e(c, x, y, rx, ry, turn) {
        const co = Math.cos(turn || 0), si = Math.sin(turn || 0), m = Math.max(rx, ry);
        paint(c, [x - m, y - m, x + m, y + m], (a, b) => { const u = (a - x) * co + (b - y) * si, v = (b - y) * co - (a - x) * si; return u * u / rx / rx + v * v / ry / ry <= 1; });
      },
      c(c, x, y, r) { p.e(c, x, y, r, r); },
      ring(c, x, y, r, w) { paint(c, [x - r - w, y - r - w, x + r + w, y + r + w], (a, b) => Math.abs(Math.hypot(a - x, b - y) - r) <= w / 2); },
      half(c, x, y, r, side, ry) {                                            // half an ellipse: top, bottom, left or right
        ry = ry || r;
        paint(c, [x - r, y - ry, x + r, y + ry], (a, b) => ((a - x) / r) ** 2 + ((b - y) / ry) ** 2 <= 1 && (side === 'top' ? b <= y : side === 'bottom' ? b >= y : side === 'left' ? a <= x : a >= x));
      },
      t(c, ...q) {                                                            // polygon
        const P = pairs(q);
        paint(c, span(P, 0), (a, b) => {
          let inside = false;
          for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > b) !== (P[j][1] > b) && a < (P[j][0] - P[i][0]) * (b - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) inside = !inside;
          return inside;
        });
      },
      b(c, ...q) { p.t(c, ...spline(q, true)); },                             // smooth closed shape
      l(c, w, ...q) {                                                         // thick line, round ends
        const P = pairs(q);
        paint(c, span(P, w), (a, b) => {
          for (let i = 1; i < P.length; i++) {
            const [x1, y1] = P[i - 1], dx = P[i][0] - x1, dy = P[i][1] - y1, k = dx * dx + dy * dy;
            const t = k ? Math.max(0, Math.min(1, ((a - x1) * dx + (b - y1) * dy) / k)) : 0;
            if ((a - x1 - t * dx) ** 2 + (b - y1 - t * dy) ** 2 <= w * w / 4) return true;
          }
          return false;
        });
      },
      s(c, w, ...q) { p.l(c, w, ...spline(q, false)); },                      // smooth thick line
      star(c, x, y, r, r2, n, turn) {
        const q = []; for (let i = 0; i < n * 2; i++) { const a = (turn || 0) - Math.PI / 2 + i * Math.PI / n, m = i % 2 ? r2 : r; q.push(x + Math.cos(a) * m, y + Math.sin(a) * m); }
        p.t(c, ...q);
      },
      petals(c, x, y, n, r, rx, ry, turn) { for (let i = 0; i < n; i++) { const a = (turn || 0) + i * 2 * Math.PI / n; p.e(c, x + Math.cos(a) * r, y + Math.sin(a) * r, rx, ry, a); } },
      wave(c, y, amp, len, at) { p.f(c, (a, b) => b > y + amp * Math.sin((a + (at || 0)) / len)); },
      inside(list, fn) {                                                      // draw only on top of these colours
        const was = only; only = [].concat(list).map(c => c ? idx(c) : 0); fn(); only = was;
      },
      at(x, y, s, turn, fn) {                                                 // draw round x, y at size s
        const was = M, [sx, sy] = [].concat(s, s), co = Math.cos(turn || 0), si = Math.sin(turn || 0), n = [co * sx, si * sx, -si * sy, co * sy, x, y];
        M = [was[0] * n[0] + was[2] * n[1], was[1] * n[0] + was[3] * n[1], was[0] * n[2] + was[2] * n[3], was[1] * n[2] + was[3] * n[3], was[0] * x + was[2] * y + was[4], was[1] * x + was[3] * y + was[5]];
        fn(); M = was;
      },
      sym(fn, mid) { fn(1); p.at((mid === undefined ? 60 : mid) * 2, 0, [-1, 1], 0, () => fn(-1)); }   // left and right
    };

    /* ---- things that many pictures share ---- */
    Object.assign(p, {
      cloud(c, x, y, s) { p.e(c, x, y, 13 * s, 5 * s); p.c(c, x - 4 * s, y - 4 * s, 6 * s); p.c(c, x + 5 * s, y - 3 * s, 5 * s); },
      moon(c, sky, x, y, r) { p.c(c, x, y, r); p.c(sky, x - r * 0.5, y - r * 0.3, r * 0.85); },
      stars(c, n, y, r) { for (let i = 0; i < n; i++) p.c(c, 6 + (i + 0.5) * 108 / n + p.num(-3, 3), p.num(6, y), r || 1.9); },
      bird(c, x, y, s) { p.s(c, 2.4 * s, x - 8 * s, y - 2 * s, x - 4 * s, y - 5 * s, x, y, x + 4 * s, y - 5 * s, x + 8 * s, y - 2 * s); },
      palm(c, x, y, s, leaf) {
        p.s(c, 4 * s, x, y, x + 3 * s, y - 22 * s, x + 10 * s, y - 42 * s);
        [[-20, -4], [-15, -14], [0, -17], [16, -13], [21, -2], [13, 9], [-11, 9]].forEach(([a, b]) => p.s(leaf || c, 4.4 * s, x + 10 * s, y - 42 * s, x + (10 + a * 0.6) * s, y + (-46 + b * 0.75) * s, x + (10 + a) * s, y + (-42 + b) * s));
      },
      pine(c, x, y, s, trunk) { if (trunk) p.r(trunk, x - 2 * s, y - 5 * s, 4 * s, 5 * s); for (let i = 0; i < 3; i++) p.t(c, x - (14 - i * 3.4) * s, y - (4 + i * 10) * s, x + (14 - i * 3.4) * s, y - (4 + i * 10) * s, x, y - (22 + i * 9) * s); },
      tree(c, trunk, x, y, s) { p.r(trunk, x - 2.5 * s, y - 18 * s, 5 * s, 18 * s); p.c(c, x, y - 28 * s, 13 * s); p.c(c, x - 9 * s, y - 22 * s, 9 * s); p.c(c, x + 9 * s, y - 22 * s, 9 * s); },
      acacia(c, x, y, s) { p.l(c, 3.4 * s, x, y, x, y - 18 * s, x - 13 * s, y - 32 * s); p.l(c, 3 * s, x, y - 18 * s, x + 13 * s, y - 32 * s); p.l(c, 2.4 * s, x, y - 18 * s, x, y - 32 * s); p.half(c, x, y - 30 * s, 25 * s, 'top', 9 * s); },
      peaks(c, y, tops, cap, capH) {                                          // mountains: tops = [x, height, half width]
        tops.forEach(([x, h, w]) => p.t(c, x - w, y, x, y - h, x + w, y));
        if (cap) p.inside(c, () => tops.forEach(([x, h, w]) => { const k = capH || 0.3; p.t(cap, x, y - h, x + w * k, y - h * (1 - k), x + w * k * 0.4, y - h * (1 - k * 0.65), x, y - h * (1 - k * 1.15), x - w * k * 0.45, y - h * (1 - k * 0.7), x - w * k, y - h * (1 - k)); }));
      },
      house(wall, roof, door, x, y, w, h) { p.r(wall, x, y - h, w, h); p.t(roof, x - 3, y - h, x + w / 2, y - h - w * 0.55, x + w + 3, y - h); p.r(door, x + w / 2 - 2.6, y - h * 0.5, 5.2, h * 0.5); },
      boat(hull, sail, x, y, s, sail2) { p.t(hull, x - 18 * s, y, x + 18 * s, y, x + 11 * s, y + 8 * s, x - 11 * s, y + 8 * s); p.r(hull, x - 1 * s, y - 32 * s, 2 * s, 32 * s); p.t(sail, x + 2 * s, y - 31 * s, x + 17 * s, y - 3 * s, x + 2 * s, y - 3 * s); p.t(sail2 || sail, x - 2 * s, y - 25 * s, x - 14 * s, y - 3 * s, x - 2 * s, y - 3 * s); },
      glint(c, x, y, w, n, gap) { for (let i = 0; i < n; i++) p.r(c, x - w * (1 - i / (n + 0.6)) / 2, y + i * gap, w * (1 - i / (n + 0.6)), gap * 0.42); },
      windows(c, x, y, w, h, nx, ny, size) { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) p.r(c, x + (i + 0.5) * w / nx - (size || 1.8), y + (j + 0.5) * h / ny - (size || 1.8), (size || 1.8) * 2, (size || 1.8) * 2); },
      eye(c, white, x, y, r) { if (white) p.c(white, x, y, r * 1.8); p.c(c, x, y, r); }
    });

    // A colour with hardly any sand, or more than eight colours, would make a poor level. Such
    // sand takes the nearest other colour that still shows up against what is round it.
    p.done = () => {
      for (;;) {
        const n = new Array(names.length).fill(0); g.forEach(c => n[c]++);
        const have = names.map((_, c) => c).filter(c => c && n[c]).sort((x, y) => n[x] - n[y]);
        if (n[0]) throw new Error('bare patch in the picture');
        const bad = have[0];
        if (n[bad] >= TINY && have.length <= MANY) break;
        const near = {};
        for (let i = 0; i < W * H; i++) if (g[i] === bad) {
          const x = i % W;
          for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < W * H && g[j] !== bad) near[g[j]] = (near[g[j]] || 0) + 1;
        }
        const round = +Object.keys(near).sort((x, y) => near[y] - near[x])[0];
        const to = have.slice(1).filter(c => c !== round || have.length < 3).sort((x, y) => apart(names[x], names[bad]) - apart(names[y], names[bad]))[0];
        for (let i = 0; i < W * H; i++) if (g[i] === bad) g[i] = to;
      }
      const used = []; g.forEach(c => { if (!used.includes(c)) used.push(c); });
      used.sort((a, b) => a - b);
      return { grid: g.map(c => used.indexOf(c) + 1), colours: used.map(c => names[c]) };
    };
    return p;
  }

  const ROOMS = [], cache = new Map();
  // wall: the colour of the room in the gallery
  function room(name, wall, pictures) {
    const r = ROOMS.find(q => q.name === name && !q.pictures), names = pictures.map(q => q[0]);
    if (r) Object.assign(r, { wall, pictures, names }); else ROOMS.push({ name, wall, pictures, names });
  }
  // the rooms that exist, still without their drawings: [file, name, wall, names of the pictures]
  let tag = '';
  function list(rows, version) { tag = version || ''; rows.forEach(([file, name, wall, names]) => ROOMS.push({ file, name, wall, names, pictures: null })); }
  // promises room r's drawings. A failed fetch may be tried again
  function need(i) {
    const r = ROOMS[i];
    if (!r || r.pictures) return Promise.resolve();
    return r.coming || (r.coming = new Promise((ok, no) => {
      const s = document.createElement('script'), end = () => { r.coming = null; s.remove(); if (r.pictures) ok(); else no(new Error('room ' + (i + 1) + ' did not load')); };
      s.onload = s.onerror = end; s.src = 'rooms/' + r.file + '.js' + tag; document.head.append(s);
    }));
  }
  const SIZE = 20;
  function picture(n) {                          // n from 0; returns { name, room, grid, colours }
    if (!cache.has(n)) {
      const r = ROOMS[(n / SIZE) | 0], [name, draw] = r.pictures[n % SIZE], p = painter(n * 31 + 5);
      draw(p);
      if (cache.size > 99) cache.delete(cache.keys().next().value);      // a long gallery must not fill a phone's memory
      cache.set(n, Object.assign({ name, room: r.name }, p.done()));
    }
    return cache.get(n);
  }
  return { COLOURS, ROOMS, apart, SIZE, room, list, need, picture, painter, get count() { return ROOMS.length * SIZE; } };
});
