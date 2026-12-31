/* Arcane Arcade: each machine shows a little of its game, drawn with that game's own pictures. 100 x 104 units a screen */
(function () {
  'use strict';
  const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)'), TAU = Math.PI * 2, DPR = Math.min(2, window.devicePixelRatio || 1);
  const saved = key => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } }, many = o => Object.keys(o || {}).length;
  const sheet = (w, h, paint) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')); return c; };

  /* how far the player is, once there is something to tell */
  function progress() {
    const s = many(saved('sand-sorcerer-2').won), b = saved('bubble-bewitcher').won || {}, stars = Object.values(b).reduce((a, v) => a + v, 0), m = many(saved('merge-mage').found);
    if (s) $('sandS').textContent = s + ' of 1\u00a0000 pictures collected'; if (stars) $('bubbleS').textContent = stars + ' of 900 stars won'; if (m) $('mergeS').textContent = m + ' of 118 elements made';
  }

  const SHOWS = {
    sand(z) {
      const A = SandArt, C = SandContainers, { W, H } = SandEngine, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), css = c => 'rgb(' + c.join() + ')', mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)), tones = [-0.16, -0.09, -0.04, 0, 0, 0.05, 0.11, 0.24];
      const pic = A.picture(0), next = SandEngine.rng(4), pal = pic.colours.map(n => { const c = rgb(A.COLOURS[n]), g = tones.map(t => mix(c, t < 0 ? [20, 20, 45] : [255, 255, 255], Math.abs(t))); return { g, base: css(c), dark: css(mix(c, [20, 24, 50], 0.3)), light: css(mix(c, [255, 255, 255], 0.38)), glass: css(mix(c, [0, 0, 0], 0.22)), tile: C.tile(g.map(css)) }; });
      const sand = sheet(W, H, k => { const im = k.createImageData(W, H); for (let i = 0; i < W * H; i++) if (pic.grid[i] && pal[pic.grid[i] - 1]) { im.data.set(pal[pic.grid[i] - 1].g[next() * 8 | 0].concat(255), i * 4); } k.putImageData(im, 0, 0); });
      const back = sheet(100 * z, 104 * z, k => {
        k.scale(z, z); let g = k.createRadialGradient(40, 30, 5, 50, 50, 80); g.addColorStop(0, '#2c6672'); g.addColorStop(1, '#123640'); k.fillStyle = g; k.fillRect(0, 0, 100, 104);
        k.fillStyle = '#0006'; k.fillRect(17.5, 8.5, 67, 67); g = k.createLinearGradient(16, 6, 84, 74); g.addColorStop(0, '#fbe7c1'); g.addColorStop(0.5, '#dcb981'); g.addColorStop(1, '#a87d49'); k.fillStyle = g; k.beginPath(); k.roundRect(16, 6, 68, 68, 3); k.fill(); k.fillStyle = '#0d2a32'; k.fillRect(19.5, 9.5, 61, 61); k.imageSmoothingEnabled = false; k.drawImage(sand, 20, 10, 60, 60);
        k.fillStyle = '#0d2a32'; k.fillRect(0, 95, 100, 9); g = k.createLinearGradient(0, 95, 0, 99); g.addColorStop(0, '#8fa7ad'); g.addColorStop(1, '#48646c'); k.fillStyle = g; k.fillRect(0, 95, 100, 3.4);
      });
      const n = Math.min(6, pal.length), gap = 25, span = n * gap;
      return (k, t) => {
        k.drawImage(back, 0, 0, 100, 104);
        for (let i = 0; i < n; i++) {
          const x = ((i * gap + t * 5) % span + span) % span - 14, full = Math.max(0, Math.min(1, (x - 16) / 62)), ink = pal[i];
          if (x > 18 && x < 78) { k.fillStyle = ink.base; for (let j = 0; j < 9; j++) { const p = (t * 1.7 + j * 0.111 + i * 0.3) % 1; k.fillRect(x + Math.sin(j * 9.3) * 1.6 - 0.45, 70.5 + p * p * 11, 0.9, 0.9); } }
          C.draw(k, 'jar', x, 95.6, ink, { full, size: 1 });
        }
      };
    },
    bubble(z) {
      const A = BubbleArt, r = 5.6, step = r * Math.sqrt(3), rows = ['120021', '1200211', '334453', '3 443', ' 4  3'], art = {}, ball = c => art[c] || (art[c] = A.bubble(r * z, { c, k: '' }));
      const cells = []; rows.forEach((q, i) => [...q.padEnd(8)].slice(0, i % 2 ? 7 : 8).forEach((c, j) => { if (c !== ' ') cells.push([10.8 + j * r * 2 + (i % 2 ? r : 0), 8 + i * step, +c]); }));
      const back = sheet(100 * z, 104 * z, k => { k.save(); A.scene(k, 100 * z, 104 * z, 'garden'); k.restore(); k.scale(z, z); k.fillStyle = 'rgba(15,22,42,.42)'; k.fillRect(0, 0, 100, 104); k.fillStyle = 'rgba(6,10,24,.34)'; cells.forEach(([x, y]) => { k.beginPath(); k.arc(x + 0.7, y + 1.5, r * 0.95, 0, 7); k.fill(); }); cells.forEach(([x, y, c]) => { const b = ball(c), w = b.width / z; k.drawImage(b, x - w / 2, y - w / 2, w, w); }); });
      const put = (k, c, x, y, s) => { const b = ball(c), w = b.width / z * (s || 1); k.drawImage(b, x - w / 2, y - w / 2, w, w); }, SHOTS = [[0, 1.05], [3, 2.25], [2, 1.75], [4, 1.35]], LONG = 3.4;
      return (k, t) => {
        k.drawImage(back, 0, 0, 100, 104); const i = Math.floor(t / LONG), p = t - i * LONG, [c, a] = SHOTS[i % 4], from = SHOTS[(i + 3) % 4][1], e = Math.min(1, p / 1.3), turn = from + (a - from) * e * e * (3 - 2 * e), X = 50, Y = 86, dx = Math.cos(a), dy = -Math.sin(a);
        const shot = p - 1.7, far = shot * 95, end = 32, pull = shot < 0 ? 1 : Math.min(1, Math.max(0, shot - 0.25) * 2), kick = shot < 0 ? 0 : Math.max(0, 1 - shot * 5);
        if (shot < 0) { k.fillStyle = '#fff'; for (let d = 18; d < 40; d += 5) { k.globalAlpha = 1 - d / 46; k.beginPath(); k.arc(X + Math.cos(turn) * d, Y - Math.sin(turn) * d, 0.95, 0, 7); k.fill(); } k.globalAlpha = 1; }
        A.crossbow(k, X, Y, 5.3, { angle: turn, pull: pull * pull * (3 - 2 * pull), kick, wind: i * 1.1 + (shot > 0 ? pull * 1.1 : 0), shots: 24 - i % 20 });
        if (shot < 0) put(k, c, X, Y, 0.96); else if (far < end) put(k, c, X + dx * far, Y + dy * far); else { const q = (shot - end / 95) / 0.35; if (q < 1) { const x = X + dx * end, y = Y + dy * end; k.globalAlpha = 1 - q; k.strokeStyle = '#fff'; k.lineWidth = 1.2 * (1 - q); k.beginPath(); k.arc(x, y, r * (0.9 + q * 0.9), 0, 7); k.stroke(); k.fillStyle = A.INK[c].c; for (let j = 0; j < 7; j++) { const b = j * 0.9, d = r * (0.5 + q * 1.8); k.beginPath(); k.arc(x + Math.cos(b) * d, y + Math.sin(b) * d, 1.2 * (1 - q), 0, 7); k.fill(); } k.globalAlpha = 1; } }
      };
    },
    merge(z) {
      const A = MergeArt, D = 46, R = D / 1.33, back = sheet(100 * z, 104 * z, k => { k.fillStyle = '#cdd8ea'; k.fillRect(0, 0, 100 * z, 104 * z); A.dish(k, 50 * z, 52 * z, D * z); k.scale(z, z); for (let i = 0; i < 18; i++) { const a = -Math.PI / 2 + i * TAU / 18; A.stud(k, 50 + Math.cos(a) * D * 0.932, 52 + Math.sin(a) * D * 0.932, D * 0.021, i < 9, false); } });
      const RING = [26, 8, 6, 6, 8, 79, 11, 2, 47], art = {}, ball = (q, r) => { const id = q.k + q.n + r; return art[id] || (art[id] = A.atom(r * z, q)); }, put = (k, q, x, y, r, s) => { const b = ball(q, r), w = b.width / z * s; k.fillStyle = 'rgba(6,9,30,.4)'; k.beginPath(); k.arc(x + r * 0.1 * s, y + r * 0.24 * s, r * 0.97 * s, 0, 7); k.fill(); k.drawImage(b, x - w / 2, y - w / 2, w, w); }, ease = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }, S = TAU / RING.length, r = D * 0.13;
      // a plus goes in between the two carbons, they join, the two oxygens follow, and it starts again
      return (k, t) => {
        k.drawImage(back, 0, 0, 100, 104); const p = calm.matches ? 0 : t % 7, spin = -Math.PI / 2 - S * 2.5 + 0.25 * Math.sin(t * 0.35), mid = spin + 2.5 * S, at = (a, d) => [50 + Math.cos(a) * d, 52 + Math.sin(a) * d], out = ease((p - 1.4) / 0.4), one = ease((p - 1.9) / 0.35), two = ease((p - 2.6) / 0.4), back2 = ease((p - 5.6) / 0.6);
        RING.forEach((n, i) => { const side = i < 2.5 ? 1 : -1, near = i === 2 || i === 3, far = i === 1 || i === 4; let a = spin + i * S, s = 1; const go = near ? one : far ? two : 0; a += side * go * S * (near ? 0.5 : 1.5); if ((near && one === 1) || (far && two === 1)) s = back2; if (s === back2 && back2 > 0 && s !== 1) a = spin + i * S; if (go === 1 && back2 === 0) return; if (go === 1) a = spin + i * S; const [x, y] = at(a, R); if (s > 0.02) put(k, { k: 'atom', n }, x, y, r, s); });
        const big = D * 0.172, now = two === 1 ? { k: 'atom', n: 9 } : one === 1 ? { k: 'atom', n: 7 } : { k: 'plus' }, pop = 1 + 0.35 * Math.max(0, 1 - Math.abs(p - (two === 1 ? 3 : 2.25)) * 5) * (one === 1 ? 1 : 0);
        if (back2 < 1 && out > 0) { const [x, y] = at(mid, R * out); put(k, now, x, y, r, pop * (1 - back2)); } if (out === 0) put(k, { k: 'plus' }, 50, 52, big, 1); else put(k, { k: 'atom', n: 1 }, 50, 52, big, ease((p - 1.6) / 0.4) * (1 - back2)); if (back2 > 0) put(k, { k: 'plus' }, 50, 52, big, back2);
      };
    }
  };

  const live = [];
  for (const id in SHOWS) { const c = $(id).querySelector('canvas'), s = { id, c, k: c.getContext('2d'), seen: true, draw: null, z: 0 }; live.push(s); if ('IntersectionObserver' in window) new IntersectionObserver(e => { s.seen = e[0].isIntersecting; }).observe(c); }
  function fit() { live.forEach(s => { const w = Math.round(s.c.clientWidth * DPR); if (!w || s.c.width === w) return; s.c.width = w; s.c.height = Math.round(w * 1.04); s.z = w / 100; s.draw = SHOWS[s.id](s.z); }); }
  function paint(t) { live.forEach(s => { if (!s.seen || !s.draw) return; s.k.setTransform(s.z, 0, 0, s.z, 0, 0); s.draw(s.k, t); }); }
  let last = 0; function frame(ms) { if (ms - last > 30) { last = ms; paint(ms / 1000 + 8.6); } if (!calm.matches) requestAnimationFrame(frame); }
  fit(); progress(); paint(8.6); requestAnimationFrame(frame);
  let later = 0; addEventListener('resize', () => { clearTimeout(later); later = setTimeout(() => { fit(); paint(8.6); }, 80); }); addEventListener('pageshow', progress);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { live.forEach(s => { s.c.width = 0; }); fit(); paint(8.6); });
  self.ArcaneArcade = { paint };
})();
