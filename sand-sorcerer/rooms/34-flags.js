/* Room 34: Flags in the wind. The colours are the nearest sands to the real ones */
(typeof module === 'object' ? require('../art.js') : SandArt).room('Flags in the wind', '#4f6f8a', (() => {
  // f(c, test) paints where test(u, v) holds: u runs 0 to 100 along the flag, v 0 to 66 down it
  const fly = (p, sky, ground, draw) => {
    p.bg(sky); if (ground) p.wave(ground, 106, 3, 15);
    const f = (c, test) => p.f(c, (x, y) => { const u = x - 13, v = y - 20 - Math.sin(x / 13) * 4.4; return u >= 0 && u < 100 && v >= 0 && v < 66 && test(u, v); });
    f.all = c => f(c, () => true); f.bars = (...q) => q.forEach((c, i) => f(c, u => u >= i * 100 / q.length)); f.rows = (...q) => q.forEach((c, i) => f(c, (u, v) => v >= i * 66 / q.length));
    f.disc = (c, x, y, r) => f(c, (u, v) => Math.hypot(u - x, v - y) <= r);
    f.star = (c, x, y, r) => f(c, (u, v) => { const d = Math.hypot(u - x, v - y), a = ((Math.atan2(u - x, y - v) / (Math.PI * 0.4)) % 1 + 1) % 1, k = Math.min(a, 1 - a) * Math.PI * 0.4; return d * (Math.cos(k) * 0.309 + Math.sin(k) * 0.951) <= r * 0.309 ; });
    f.line = (c, w, x1, y1, x2, y2) => f(c, (u, v) => { const dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((u - x1) * dx + (v - y1) * dy) / (dx * dx + dy * dy))); return Math.hypot(u - x1 - t * dx, v - y1 - t * dy) <= w / 2; });
    draw(f); p.r('wood', 8, 8, 5, 114); p.c('wood', 10.5, 8, 5);
  };
  const cross = (f, a, b, w, k) => { f(a, (u, v) => Math.abs(u - 34) < w || Math.abs(v - 33) < w); if (b) f(b, (u, v) => Math.abs(u - 34) < k || Math.abs(v - 33) < k); };
  return [
    ['South Africa', p => fly(p, 'sky', null, f => { f('red', (u, v) => v < 33); f('blue', (u, v) => v >= 33); f('cream', (u, v) => Math.abs(v - 33) < 11 || (u < 50 && Math.min(Math.abs(v - u * 0.66), Math.abs(66 - v - u * 0.66)) < 13)); f('green', (u, v) => (Math.abs(v - 33) < 6.6 && u > 40) || (u < 52 && Math.min(Math.abs(v - u * 0.66), Math.abs(66 - v - u * 0.66)) < 8)); f('yellow', (u, v) => u * 0.66 + 1 < Math.min(v, 66 - v) - 6); f('ink', (u, v) => u * 0.66 + 1 < Math.min(v, 66 - v) - 11); })],
    ['Japan', p => fly(p, 'blue', 'green', f => { f.all('cream'); f.disc('red', 50, 33, 20); })],
    ['France', p => fly(p, 'yellow', 'lime', f => f.bars('navy', 'cream', 'red'))],
    ['Germany', p => fly(p, 'sky', 'green', f => f.rows('ink', 'red', 'yellow'))],
    ['Italy', p => fly(p, 'sky', 'tan', f => f.bars('green', 'cream', 'red'))],
    ['Nigeria', p => fly(p, 'orange', 'brown', f => f.bars('green', 'cream', 'green'))],
    ['Botswana', p => fly(p, 'yellow', 'tan', f => { f.all('blue'); f('cream', (u, v) => Math.abs(v - 33) < 10.5); f('ink', (u, v) => Math.abs(v - 33) < 7.4); })],
    ['Ghana', p => fly(p, 'sky', 'brown', f => { f.rows('red', 'yellow', 'green'); f.star('ink', 50, 34, 12.5); })],
    ['Jamaica', p => fly(p, 'sky', 'teal', f => { f('green', (u, v) => Math.abs(v - 33) >= Math.abs(u - 50) * 0.66); f('ink', (u, v) => Math.abs(v - 33) < Math.abs(u - 50) * 0.66); f.line('yellow', 11, 0, 0, 100, 66); f.line('yellow', 11, 0, 66, 100, 0); })],
    ['Sweden', p => fly(p, 'cream', 'forest', f => { f.all('blue'); cross(f, 'yellow', null, 7); })],
    ['Norway', p => fly(p, 'sky', 'cream', f => { f.all('red'); cross(f, 'cream', 'navy', 9, 4.6); })],
    ['Greece', p => fly(p, 'coral', 'teal', f => { f('blue', (u, v) => Math.floor(v / 7.34) % 2 === 0); f('cream', (u, v) => Math.floor(v / 7.34) % 2 === 1); f('blue', (u, v) => u < 37 && v < 36.7); f('cream', (u, v) => u < 37 && v < 36.7 && (Math.abs(u - 18.5) < 3.7 || Math.abs(v - 18.35) < 3.7)); })],
    ['Switzerland', p => { p.bg('sky'); p.peaks('blue', 112, [[30, 40, 40], [88, 52, 46]], 'cream', 0.4); p.r('green', 0, 104, 120, 16); const s = (c, t) => p.f(c, (x, y) => { const u = x - 25, v = y - 16 - Math.sin(x / 13) * 4; return u >= 0 && u < 74 && v >= 0 && v < 74 && t(Math.abs(u - 37), Math.abs(v - 37)); }); s('red', () => true); s('cream', (a, b) => (a < 7.4 && b < 23) || (b < 7.4 && a < 23)); p.r('wood', 20, 6, 5, 116); p.c('wood', 22.5, 7, 5); }],
    ['Canada', p => fly(p, 'sky', 'forest', f => { f.all('red'); f('cream', u => u > 25 && u < 75); const L = [0, -24, 4, -16, 9, -18, 7, -6, 14, -12, 16, -8, 22, -9, 19, -1, 22, 1, 11, 10, 13, 14, 1.5, 12, 1.5, 24, 0, 24], q = []; for (let i = 0; i < L.length; i += 2) q.push([L[i], L[i + 1]]); const all = q.concat(q.slice().reverse().map(([a, b]) => [-a, b])); f('red', (u, v) => { const x = u - 50, y = v - 33; let on = false; for (let i = 0, j = all.length - 1; i < all.length; j = i++) if ((all[i][1] > y) !== (all[j][1] > y) && x < (all[j][0] - all[i][0]) * (y - all[i][1]) / (all[j][1] - all[i][1]) + all[i][0]) on = !on; return on; }); })],
    ['Kenya', p => fly(p, 'orange', 'yellow', f => { f('ink', (u, v) => v < 20); f('cream', (u, v) => v >= 20); f('red', (u, v) => v >= 23 && v < 43); f('cream', (u, v) => v >= 43); f('green', (u, v) => v >= 46); f.line('cream', 3, 36, 12, 64, 56); f.line('cream', 3, 64, 12, 36, 56); f('red', (u, v) => ((u - 50) / 12) ** 2 + ((v - 33) / 25) ** 2 < 1); f('ink', (u, v) => ((u - 50) / 12) ** 2 + ((v - 33) / 25) ** 2 < 1 && Math.abs(u - 50) > 6.4); f('cream', (u, v) => ((u - 50) / 3) ** 2 + ((v - 33) / 7) ** 2 < 1); })],
    ['United Kingdom', p => fly(p, 'mint', 'green', f => { f.all('navy'); f.line('cream', 14, 0, 0, 100, 66); f.line('cream', 14, 0, 66, 100, 0); f.line('red', 5, 0, 0, 100, 66); f.line('red', 5, 0, 66, 100, 0); f('cream', (u, v) => Math.abs(u - 50) < 11 || Math.abs(v - 33) < 11); f('red', (u, v) => Math.abs(u - 50) < 6.6 || Math.abs(v - 33) < 6.6); })],
    ['Brazil', p => fly(p, 'orange', 'yellow', f => { f.all('green'); f('yellow', (u, v) => Math.abs(u - 50) / 43 + Math.abs(v - 33) / 27 < 1); f.disc('navy', 50, 33, 15); f('cream', (u, v) => Math.hypot(u - 50, v - 33) < 15 && Math.abs(Math.hypot(u - 42, v - 62) - 31) < 2); })],
    ['Ukraine', p => fly(p, 'cream', 'orange', f => f.rows('blue', 'yellow'))],
    ['Mauritius', p => fly(p, 'cream', 'teal', f => f.rows('red', 'navy', 'yellow', 'green'))],
    ['Pirate flag', p => fly(p, 'coral', 'navy', f => { f.all('ink'); f.line('cream', 6, 26, 14, 74, 54); f.line('cream', 6, 74, 14, 26, 54); [[24, 12], [28, 10], [76, 12], [72, 10], [24, 56], [28, 58], [76, 56], [72, 58]].forEach(([x, y]) => f.disc('cream', x, y, 4)); f.disc('ink', 50, 30, 20); f.disc('cream', 50, 28, 16); f('cream', (u, v) => Math.abs(u - 50) < 9 && v > 36 && v < 50); f.disc('ink', 43.6, 29, 4.6); f.disc('ink', 56.4, 29, 4.6); f('ink', (u, v) => Math.abs(u - 50) < 9 && v > 43 && v < 50 && (u - 41) % 6 < 1.4); f('ink', (u, v) => Math.abs(u - 50) < (v - 33) * 0.6 && v < 39); }) ]
  ];
})());
