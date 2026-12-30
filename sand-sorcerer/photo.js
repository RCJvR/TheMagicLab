/* Sand Sorcerer: turns a photo into a sand picture. toSand(rgba, most) takes 120 x 120 pixels and
   gives { grid, colours }, where colours is a list of [name, hex]. No page and no network in here.
   pack and unpack write a sand picture as short text, to save on the device. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'), require('./art.js'));
  else root.SandPhoto = factory(root.SandEngine, root.SandArt);
})(typeof self !== 'undefined' ? self : this, function (E, A) {
  'use strict';
  const { W, H } = E, N = W * H;
  const TINY = 110, SPECK = 6;                   // least sand for a colour, smallest patch that stays
  const NEAR = 10, CLEAR = 25;                   // colours this alike are one; colours are pushed this far apart
  const BOARD = '#123640';                       // the empty frame: sand must show up against it

  const line = v => { v /= 255; return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92; };
  const LINE = Array.from({ length: 256 }, (_, i) => line(i));
  const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, back = t => t > 0.206893 ? t ** 3 : (t - 16 / 116) / 7.787;
  function toLab(r, g, b) {
    r = LINE[r]; g = LINE[g]; b = LINE[b];
    const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  }
  function toRGB([l, a, b]) {
    const y = (l + 16) / 116, X = back(y + a / 500) * 0.9505, Y = back(y), Z = back(y - b / 200) * 1.089;
    return [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z]
      .map(v => Math.round(255 * Math.max(0, Math.min(1, v > 0.0031308 ? 1.055 * Math.max(v, 0) ** (1 / 2.4) - 0.055 : 12.92 * v))));
  }
  const hex = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  const unhex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const gap = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

  function lift(rgba) {                          // to Lab, with dull photos stretched a little
    const lab = new Float32Array(N * 3), ls = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const o = rgba[i * 4 + 3] / 255, c = toLab(...[0, 1, 2].map(k => Math.round(rgba[i * 4 + k] * o + 255 * (1 - o))));
      lab.set(c, i * 3); ls[i] = c[0];
    }
    ls.sort();
    const lo = ls[(N * 0.02) | 0], hi = ls[(N * 0.98) | 0], gain = Math.min(1.7, Math.max(1, 86 / Math.max(1, hi - lo))), mid = (lo + hi) / 2, to = Math.max(43 * Math.min(1, gain), Math.min(57, mid));
    for (let i = 0; i < N; i++) { lab[i * 3] = Math.max(2, Math.min(98, to + (lab[i * 3] - mid) * gain)); lab[i * 3 + 1] *= 1.2; lab[i * 3 + 2] *= 1.2; }
    return lab;
  }
  function crisp(lab) {                          // darker darks and lighter lights close up, so eyes and mouths survive
    const sum = new Float32Array((W + 1) * (H + 1)), R = 6, was = new Float32Array(N);
    for (let i = 0; i < N; i++) was[i] = lab[i * 3];
    for (let y = 0; y < H; y++) for (let x = 0, row = 0; x < W; x++) { row += was[y * W + x]; sum[(y + 1) * (W + 1) + x + 1] = sum[y * (W + 1) + x + 1] + row; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const a = Math.max(0, x - R), b = Math.min(W, x + R + 1), c = Math.max(0, y - R), d = Math.min(H, y + R + 1), i = y * W + x;
      const mean = (sum[d * (W + 1) + b] - sum[c * (W + 1) + b] - sum[d * (W + 1) + a] + sum[c * (W + 1) + a]) / ((b - a) * (d - c));
      lab[i * 3] = Math.max(2, Math.min(98, was[i] + Math.max(-26, Math.min(26, (was[i] - mean) * 1.1))));
    }
    return lab;
  }
  function smooth(lab) {                         // blurs texture, keeps edges
    const out = new Float32Array(N * 3), fall = Array.from({ length: 1024 }, (_, i) => Math.exp(-i / 2 / 80));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3; let n = 0, l = 0, a = 0, b = 0;
      for (let v = Math.max(0, y - 2); v <= Math.min(H - 1, y + 2); v++) for (let u = Math.max(0, x - 2); u <= Math.min(W - 1, x + 2); u++) {
        const j = (v * W + u) * 3, d = (lab[i] - lab[j]) ** 2 + (lab[i + 1] - lab[j + 1]) ** 2 + (lab[i + 2] - lab[j + 2]) ** 2;
        if (d > 1022) continue;
        const w = fall[d | 0]; n += w; l += w * lab[j]; a += w * lab[j + 1]; b += w * lab[j + 2];
      }
      out[i] = l / n; out[i + 1] = a / n; out[i + 2] = b / n;
    }
    return out;
  }
  function blur(lab, r) {
    for (const [step, len, lines, jump] of [[1, W, H, W], [W, H, W, 1]]) {
      const was = lab.slice();
      for (let a = 0; a < lines; a++) for (let b = 0; b < len; b++) for (let k = 0; k < 3; k++) {
        let n = 0, v = 0; for (let d = Math.max(0, b - r); d <= Math.min(len - 1, b + r); d++) { v += was[(a * jump + d * step) * 3 + k]; n++; }
        lab[(a * jump + b * step) * 3 + k] = v / n;
      }
    }
    return lab;
  }
  function choose(lab, most) {                   // the photo's main colours
    const bins = new Map();
    for (let i = 0; i < N * 3; i += 3) {
      const k = `${Math.round(lab[i] / 7)},${Math.round(lab[i + 1] / 7)},${Math.round(lab[i + 2] / 7)}`, b = bins.get(k) || [0, 0, 0, 0];
      b[0]++; b[1] += lab[i]; b[2] += lab[i + 1]; b[3] += lab[i + 2]; bins.set(k, b);
    }
    const pts = [...bins.values()].map(b => [b[1] / b[0], b[2] / b[0], b[3] / b[0], b[0]]);
    const mid = [pts.slice().sort((a, b) => b[3] - a[3])[0].slice(0, 3)];
    while (mid.length < most) {                  // start from colours that are common and unlike the rest
      let best = null, score = 0;
      pts.forEach(p => { const d = Math.min(...mid.map(m => gap(m, p))), s = d < NEAR ? 0 : d * d * p[3] ** 0.6; if (s > score) { score = s; best = p; } });
      if (!best) break;
      mid.push(best.slice(0, 3));
    }
    for (let t = 0; t < 14; t++) {
      const sum = mid.map(() => [0, 0, 0, 0]);
      pts.forEach(p => { let k = 0, d = 1e9; mid.forEach((m, i) => { const e = gap(m, p); if (e < d) { d = e; k = i; } }); const s = sum[k]; s[0] += p[0] * p[3]; s[1] += p[1] * p[3]; s[2] += p[2] * p[3]; s[3] += p[3]; });
      sum.forEach((s, i) => { if (s[3]) mid[i] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]; });
    }
    for (let i = 0; i < mid.length; i++) for (let j = mid.length - 1; j > i; j--) if (gap(mid[i], mid[j]) < NEAR) mid.splice(j, 1);
    return mid;
  }
  function tidy(g, size, soft) {                 // no crumbs: sand reads best in patches
    for (let t = 0; t <= soft * 3; t++) {
      const was = g.slice(), n = new Uint8Array(size + 1);
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const i = y * W + x; n.fill(0); let best = was[i];
        for (let v = -W; v <= W; v += W) for (let u = -1; u <= 1; u++) n[was[i + v + u]]++;
        for (let c = 1; c <= size; c++) if (n[c] > n[best] && n[c] >= (soft ? 5 : 7)) best = c;
        g[i] = best;
      }
    }
    const seen = new Uint8Array(N);
    for (let s = 0; s < N; s++) {
      if (seen[s]) continue;
      const patch = [s], c = g[s], near = {}; seen[s] = 1;
      for (let q = 0; q < patch.length; q++) {
        const i = patch[q], x = i % W;
        for (const j of [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < N) { if (g[j] === c) { if (!seen[j]) { seen[j] = 1; patch.push(j); } } else near[g[j]] = (near[g[j]] || 0) + 1; }
      }
      if (patch.length < SPECK + soft * 22 && Object.keys(near).length) { const to = +Object.keys(near).sort((a, b) => near[b] - near[a])[0]; patch.forEach(i => { g[i] = to; }); }
    }
  }
  function spread(mid) {                         // nudge colours apart so that no two containers look alike
    const board = toLab(...unhex(BOARD)), at = mid.map(m => m.slice());
    for (let t = 0; t < 80; t++) {
      let moved = false;
      const push = (p, q, both, want) => {
        const d = gap(p, q); if (d >= want) return;
        moved = true;
        const k = (want - d) / 2 + 0.3, v = d < 1 ? [1, 0, 0] : [(p[0] - q[0]) * (1.3 + t / 12), p[1] - q[1], p[2] - q[2]], m = Math.hypot(...v);
        for (let i = 0; i < 3; i++) { p[i] += v[i] / m * k; if (both) q[i] -= v[i] / m * k; }
      };
      at.forEach((p, i) => { for (let j = 0; j < i; j++) push(p, at[j], true, CLEAR); push(p, board, false, CLEAR); });
      at.forEach((p, i) => { p[0] = Math.max(17, Math.min(96, p[0])); at[i] = toLab(...toRGB(p)); });
      if (!moved) break;
    }
    return at;
  }
  const PALE = Object.keys(A.COLOURS).map(n => [n, toLab(...unhex(A.COLOURS[n]))]);
  function names(labs) {                         // the nearest colour word for each, no word twice
    const pairs = [], out = [], used = {};
    labs.forEach((p, i) => PALE.forEach(([n, q]) => pairs.push([gap(p, q), i, n])));
    pairs.sort((a, b) => a[0] - b[0]).forEach(([, i, n]) => { if (!out[i] && !used[n]) { out[i] = n; used[n] = 1; } });
    return out;
  }

  // soft: 0 for a crisp picture, 1 or 2 to calm a very busy one that cannot be dealt otherwise
  function toSand(rgba, most, soft) {
    soft = soft || 0; most = Math.max(3, most - soft);
    let lab = smooth(crisp(smooth(lift(rgba))));
    if (soft) lab = blur(lab, soft * 2);
    let mid = choose(lab, most);
    const g = new Uint8Array(N);
    for (;;) {
      for (let i = 0; i < N; i++) { let d = 1e9; mid.forEach((m, k) => { const e = (lab[i * 3] - m[0]) ** 2 + (lab[i * 3 + 1] - m[1]) ** 2 + (lab[i * 3 + 2] - m[2]) ** 2; if (e < d) { d = e; g[i] = k + 1; } }); }
      tidy(g, mid.length, soft);
      const n = mid.map(() => 0); g.forEach(c => n[c - 1]++);
      const least = n.indexOf(Math.min(...n));
      if (mid.length < 2 || n[least] >= TINY) break;
      mid.splice(least, 1);                      // hardly any sand: its patches take the next best colour
    }
    const at = spread(mid), word = names(at);
    return { grid: g, colours: at.map((p, i) => [word[i], hex(toRGB(p))]) };
  }

  /* ---- a sand picture as text: a letter for the colour, then how many grains in a row ---- */
  function pack(g) {
    let out = '';
    for (let i = 0, j; i < N; i = j) { for (j = i + 1; j < N && g[j] === g[i];) j++; out += String.fromCharCode(96 + g[i]) + (j - i > 1 ? j - i : ''); }
    return out;
  }
  function unpack(text) {
    const g = new Uint8Array(N); let i = 0;
    text.replace(/([a-z])(\d*)/g, (_, c, n) => { g.fill(c.charCodeAt(0) - 96, i, i += +n || 1); return ''; });
    return i === N ? g : null;
  }

  /* ---- how tough a photo level is. knows: the obstacles the player has already met ---- */
  const TOUGH = {
    easy:   { name: 'Easy', colours: 5, hard: 0, d: 0.12, cap: 800, cols: 4, slots: 5, mix: 1.5, kind: true },
    medium: { name: 'Medium', colours: 6, hard: 0, d: 0.35, cap: 680, cols: 4, slots: 6, mix: 4, hide: 0.15 },
    hard:   { name: 'Hard', colours: 8, hard: 1, d: 0.7, cap: 580, cols: 5, slots: 6, mix: 6, hide: 0.25, ice: 0.1, tie: 1 }
  };
  function plan(kind, knows, last) {
    const o = Object.assign({ last, hide: 0, ice: 0, tie: 0, pins: 0, tries: 1, plays: 3, need: 1, sure: true }, TOUGH[kind]);
    ['hide', 'ice', 'tie'].forEach(k => { if (!knows.includes(k)) o[k] = 0; });
    return o;
  }
  return { toSand, pack, unpack, plan, TOUGH, gap: (a, b) => gap(toLab(...unhex(a)), toLab(...unhex(b))) };
});
