/* Bubble Bewitcher: the pictures. bubble(px, look) gives one bubble as a small canvas, scene(k, w, h, id) paints a world */
(function (root) {
  'use strict';
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const mix = (a, b, t) => { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

  /* ---- bubbles: every colour also has its own sign, for those who see colours differently ---- */
  const INK = [
    { name: 'red', c: '#e23f46' }, { name: 'yellow', c: '#f7b924' }, { name: 'blue', c: '#2b7de0' },
    { name: 'green', c: '#2fa35a' }, { name: 'purple', c: '#8b52cf' }, { name: 'pink', c: '#f58ab8' }
  ];
  const SIGN = [
    k => { k.moveTo(0, -0.46); k.bezierCurveTo(0.1, -0.2, 0.38, -0.08, 0.36, 0.16); k.bezierCurveTo(0.34, 0.4, 0.14, 0.46, 0, 0.46); k.bezierCurveTo(-0.16, 0.46, -0.36, 0.38, -0.36, 0.14); k.bezierCurveTo(-0.36, 0, -0.26, -0.08, -0.22, -0.2); k.bezierCurveTo(-0.12, -0.1, -0.02, -0.2, 0, -0.46); },
    k => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.21 : 0.48; k.lineTo(Math.cos(a) * r, Math.sin(a) * r); } },
    k => { k.moveTo(0, -0.5); k.bezierCurveTo(0.14, -0.22, 0.34, -0.04, 0.34, 0.16); k.arc(0, 0.14, 0.34, 0, Math.PI); k.bezierCurveTo(-0.34, -0.04, -0.14, -0.22, 0, -0.5); },
    k => { k.moveTo(-0.34, 0.4); k.bezierCurveTo(-0.52, -0.16, -0.1, -0.46, 0.44, -0.42); k.bezierCurveTo(0.5, 0.1, 0.16, 0.44, -0.2, 0.3); k.lineTo(-0.34, 0.4); },
    k => { k.arc(-0.03, 0, 0.43, 0.75, Math.PI * 2 - 0.75); k.bezierCurveTo(-0.02, -0.22, -0.02, 0.22, 0.285, 0.293); },
    k => { k.moveTo(0, 0.42); k.bezierCurveTo(-0.62, 0, -0.44, -0.44, -0.2, -0.4); k.bezierCurveTo(-0.08, -0.38, 0, -0.3, 0, -0.2); k.bezierCurveTo(0, -0.3, 0.08, -0.38, 0.2, -0.4); k.bezierCurveTo(0.44, -0.44, 0.62, 0, 0, 0.42); }
  ];
  const BOLT = k => { [[0.12, -0.62], [-0.36, 0.08], [-0.04, 0.08], [-0.14, 0.62], [0.36, -0.12], [0.04, -0.12]].forEach(p => k.lineTo(p[0], p[1])); };
  const draw = (k, path, fill) => { k.fillStyle = fill; k.beginPath(); path(k); k.closePath(); k.fill(); };
  function ball(k, base) {                       // a solid glass ball: lit from the top left, with light coming back up at the bottom right
    const deep = mix(base, '#170d36', 0.58); let g = k.createRadialGradient(-0.34, -0.42, 0.04, -0.06, -0.08, 1.06);
    g.addColorStop(0, mix(base, '#ffffff', 0.52)); g.addColorStop(0.3, mix(base, '#ffffff', 0.14)); g.addColorStop(0.58, base); g.addColorStop(0.86, mix(base, '#170d36', 0.34)); g.addColorStop(1, deep);
    k.fillStyle = g; k.beginPath(); k.arc(0, 0, 0.96, 0, 7); k.fill();
    const back = mix(base, '#ffffff', 0.55); g = k.createRadialGradient(-0.2, -0.26, 0.74, -0.2, -0.26, 1.27); g.addColorStop(0, back + '00'); g.addColorStop(0.62, back + 'a8'); g.addColorStop(1, back + '20');
    k.fillStyle = g; k.beginPath(); k.arc(0, 0, 0.9, 0, 7); k.fill();
    k.strokeStyle = deep + '88'; k.lineWidth = 0.05; k.beginPath(); k.arc(0, 0, 0.935, 0, 7); k.stroke();
  }
  function shine(k, v) {                         // a window of light that fades down the ball, and a small spark
    k.save(); k.globalAlpha = v; k.translate(-0.34, -0.52); k.rotate(-0.62); let g = k.createLinearGradient(0, -0.2, 0, 0.24); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffffff30');
    k.fillStyle = g; k.beginPath(); k.ellipse(0, 0, 0.4, 0.21, 0, 0, 7); k.fill(); k.restore();
    k.save(); k.globalAlpha = v; k.fillStyle = '#fff'; k.beginPath(); k.arc(0.07, -0.76, 0.05, 0, 7); k.fill(); k.restore();
  }
  // a mark pressed out of the glass: dark below, light above
  function raised(k, path, pale, dark) {
    [[0.045, 0.075, dark + 'c0'], [-0.02, -0.03, '#ffffff']].forEach(([x, y, c]) => { k.save(); k.translate(x, y); draw(k, path, c); k.restore(); });
    const g = k.createLinearGradient(-0.2, -0.5, 0.2, 0.5); g.addColorStop(0, mix(pale, '#ffffff', 0.7)); g.addColorStop(1, mix(pale, dark, 0.16)); draw(k, path, g);
  }
  function bubble(px, b, extra) {                // b as in the engine: { c, k, n }. extra: the colour a clockwork bubble turns to
    const el = document.createElement('canvas'), d = Math.ceil(px * 2) + 2; el.width = el.height = d;
    const k = el.getContext('2d'); k.translate(d / 2, d / 2); k.scale(px, px);
    if (b.k === 'shut') { ball(k, '#8b9aa3'); k.fillStyle = '#ffffff38'; k.beginPath(); k.arc(0, 0, 0.96, 0, 7); k.fill(); shine(k, 0.35); return el; }
    if (b.k === 'stone') {
      ball(k, '#b3a48d'); k.strokeStyle = '#6d5f4c'; k.lineWidth = 0.13; k.lineCap = 'round'; k.beginPath();
      for (let a = 0; a < 13; a += 0.2) { const r = 0.05 + a * 0.05; k.lineTo(Math.cos(a) * r, Math.sin(a) * r + 0.04); } k.stroke(); shine(k, 0.45); return el;
    }
    if (b.k === 'wild') {
      k.save(); k.beginPath(); k.arc(0, 0, 0.96, 0, 7); k.clip();
      INK.forEach((q, i) => { k.fillStyle = q.c; k.beginPath(); k.moveTo(0, 0); for (let e = 0; e < 2; e++) for (let j = 0; j <= 12; j++) { const r = (e ? 12 - j : j) / 12 * 1.1, a = (i + e) * Math.PI / 3 + r * 1.5; k.lineTo(Math.cos(a) * r, Math.sin(a) * r); } k.fill(); });
      const g = k.createRadialGradient(-0.3, -0.36, 0.1, 0, 0, 1); g.addColorStop(0, '#ffffff66'); g.addColorStop(0.5, '#ffffff00'); g.addColorStop(1, '#10182c88'); k.fillStyle = g; k.fillRect(-1, -1, 2, 2);
      k.restore(); draw(k, q => q.arc(0, 0, 0.2, 0, 7), '#fff'); shine(k, 0.75); return el;
    }
    if (b.k === 'hide') {
      ball(k, '#9aa9ab'); k.strokeStyle = '#ffffff70'; k.lineWidth = 0.12; k.lineCap = 'round';
      [[-0.3, 0.5], [0.42, 0.34], [0.12, 0.7]].forEach(([y, w]) => { k.beginPath(); k.moveTo(-w, y); k.bezierCurveTo(-w / 3, y - 0.2, w / 3, y + 0.2, w, y); k.stroke(); });
      k.fillStyle = '#22343a'; k.font = '800 1.1px "Cabinet Grotesk", "Segoe UI", sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('?', 0, 0.06); shine(k, 0.5); return el;
    }
    const base = INK[b.c].c; ball(k, base);
    const pale = mix(base, '#ffffff', 0.78), dark = mix(base, '#10182c', 0.42);
    if (b.k === 'bolt') { raised(k, BOLT, '#fff3a8', dark); }
    else if (b.k === 'fuse') {
      draw(k, q => q.arc(0, 0, 0.6, 0, 7), '#1b1730'); k.strokeStyle = pale; k.lineWidth = 0.09; k.setLineDash([0.2, 0.17]); k.beginPath(); k.arc(0, 0, 0.6, 0, 7); k.stroke();
      k.fillStyle = '#fff'; k.font = '800 0.86px "Cabinet Grotesk", "Segoe UI", sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(b.n, 0, 0.06);
    } else if (b.k === 'star') {                 // a firefly asleep inside
      const g = k.createRadialGradient(0, 0.14, 0.05, 0, 0.1, 0.72); g.addColorStop(0, '#fffbd0'); g.addColorStop(0.45, '#fff29ccc'); g.addColorStop(1, '#fff29c00'); k.fillStyle = g; k.fillRect(-1, -1, 2, 2);
      k.fillStyle = '#ffffffd8'; [[-1, 1], [1, 1]].forEach(([s]) => { k.beginPath(); k.ellipse(s * 0.27, -0.1, 0.3, 0.15, s * -0.5, 0, 7); k.fill(); });
      draw(k, q => q.ellipse(0, -0.06, 0.14, 0.26, 0, 0, 7), '#2a2238'); draw(k, q => q.ellipse(0, 0.26, 0.17, 0.23, 0, 0, 7), '#ffd21f'); draw(k, q => q.arc(0, -0.34, 0.12, 0, 7), '#2a2238');
    } else if (b.k === 'seed') {
      k.strokeStyle = dark; k.lineWidth = 0.32; const sprout = () => { k.beginPath(); k.moveTo(0, 0.5); k.quadraticCurveTo(0.02, 0.1, 0, -0.06); k.stroke(); }; sprout(); k.strokeStyle = '#eaffd6'; k.lineWidth = 0.14; sprout();
      [-1, 1].forEach(s => { k.fillStyle = '#eaffd6'; k.strokeStyle = dark; k.lineWidth = 0.08; k.beginPath(); k.moveTo(0, -0.02); k.bezierCurveTo(s * 0.12, -0.5, s * 0.5, -0.5, s * 0.6, -0.42); k.bezierCurveTo(s * 0.58, -0.1, s * 0.3, 0.06, 0, -0.02); k.fill(); k.stroke(); });
    } else if (b.k !== 'plain') {
      raised(k, SIGN[b.c], pale, dark);
    }
    if (b.k === 'turn') {
      k.strokeStyle = '#7a4b14'; k.lineWidth = 0.2; k.beginPath(); k.arc(0, 0, 0.86, 0, 7); k.stroke(); k.strokeStyle = '#f3cf7a'; k.lineWidth = 0.13; k.setLineDash([0.225, 0.225]); k.beginPath(); k.arc(0, 0, 0.86, 0, 7); k.stroke(); k.setLineDash([]);
      if (extra != null) { draw(k, q => q.arc(0.6, 0.6, 0.31, 0, 7), '#fff'); draw(k, q => q.arc(0.6, 0.6, 0.23, 0, 7), INK[extra].c); }
    }
    if (b.k === 'ice') {
      k.save(); k.beginPath(); k.arc(0, 0, 0.98, 0, 7); k.clip(); k.fillStyle = '#dff4ff66'; k.fillRect(-1, -1, 2, 2);
      [[[-1, -0.2], [-0.2, -1], [0.1, -0.5], [-0.5, 0.1]], [[0.2, 1], [1, 0.1], [0.5, 0.1], [0.1, 0.5]], [[0.5, -1], [1, -0.5], [0.55, -0.35]]].forEach(p => draw(k, q => p.forEach(z => q.lineTo(z[0], z[1])), '#ffffff8c'));
      k.strokeStyle = '#ffffff'; k.lineWidth = 0.1; k.beginPath(); k.arc(0, 0, 0.92, 0, 7); k.stroke(); k.restore();
    }
    shine(k, b.k === 'ice' ? 0.95 : 0.8); return el;
  }

  /* ---- worlds, like layers of cut paper ---- */
  function scene(k, W, H, id) {
    const R = rnd(id.length * 977 + id.charCodeAt(0) * 31), s = Math.min(W, H) / 100, seeds = [R() * 9, R() * 9, R() * 9, R() * 9];
    const sky = (a, b) => { const g = k.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); k.fillStyle = g; k.fillRect(0, 0, W, H); };
    const lit = (x0, y0, x1, y1, c, up, down) => { if (c.length !== 7) return c; const g = k.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, mix(c, '#ffffff', up)); g.addColorStop(0.45, c); g.addColorStop(1, mix(c, '#170d36', down)); return g; };
    const dot = (x, y, r, c) => { k.fillStyle = r > 1.2 * s && r < 6.5 * s ? lit(x - r * 0.6, y - r * 0.8, x + r * 0.6, y + r * 0.8, c, 0.2, 0.2) : c; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
    const poly = (c, ...p) => { const xs = p.map(q => q[0]); k.fillStyle = lit(Math.min(...xs), 0, Math.max(...xs), 0, c, 0.09, 0.1); k.beginPath(); p.forEach(q => k.lineTo(q[0], q[1])); k.closePath(); k.fill(); };
    const land = (y, lift, wide, c, i) => { k.fillStyle = lit(0, H * y - lift * 1.4 * s, 0, H * y + 34 * s, c, 0.14, 0.17); k.beginPath(); k.moveTo(0, H); for (let x = 0; x <= W + 4; x += 4) k.lineTo(x, H * y - (Math.sin(x / (wide * s) + seeds[i || 0]) + 0.5 * Math.sin(x / (wide * 0.43 * s) + seeds[i || 0] * 2)) * lift * s); k.lineTo(W, H); k.fill(); };
    const along = (gap, f) => { const n = Math.ceil(W / (gap * s)) + 1; for (let i = 0; i < n; i++) f((i + 0.15 + R() * 0.7) * gap * s - gap * s * 0.3, i); };
    const stem = (x, y, x2, y2, w, c) => { k.strokeStyle = c; k.lineWidth = w; k.lineCap = 'round'; k.beginPath(); k.moveTo(x, y); k.quadraticCurveTo(x, (y + y2) / 2, x2, y2); k.stroke(); if (w > 0.8 * s && c.length === 7) { const d = w * 0.2; k.strokeStyle = mix(c, '#ffffff', 0.17); k.lineWidth = w * 0.26; k.beginPath(); k.moveTo(x - d, y); k.quadraticCurveTo(x - d, (y + y2) / 2, x2 - d, y2); k.stroke(); } };
    const round = (x, y, r) => { const g = k.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#ffffff66'); g.addColorStop(0.45, '#ffffff00'); g.addColorStop(0.75, '#170d3600'); g.addColorStop(1, '#170d3655'); k.fillStyle = g; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
    const cloud = (x, y, r, c) => { k.fillStyle = lit(0, y - r * 1.2, 0, y + r, c, 0.3, 0.09); k.beginPath(); [[0, 0, 1], [-1.1, 0.25, 0.7], [1.15, 0.2, 0.75], [0.5, -0.4, 0.8]].forEach(q => { k.moveTo(x + q[0] * r + q[2] * r, y + q[1] * r); k.arc(x + q[0] * r, y + q[1] * r, q[2] * r, 0, 7); }); k.rect(x - r * 1.2, y + r * 0.2, r * 2.4, r * 0.75); k.fill(); };
    const leaf = (x, y, r, a, c) => { k.save(); k.translate(x, y); k.rotate(a); k.fillStyle = c; k.beginPath(); k.moveTo(0, 0); k.quadraticCurveTo(r * 0.5, -r * 0.42, r, 0); k.quadraticCurveTo(r * 0.5, r * 0.42, 0, 0); k.fill(); k.restore(); };
    const gear = (x, y, r, c, hole) => { k.fillStyle = lit(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, c, 0.26, 0.2); k.beginPath(); for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, q = i % 4 < 2 ? r : r * 0.84; k.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } k.closePath(); k.moveTo(x + r * 0.36, y); k.arc(x, y, r * 0.36, 0, Math.PI * 2, true); k.closePath(); k.fill(); k.strokeStyle = hole; k.lineWidth = r * 0.07; k.beginPath(); k.arc(x, y, r * 0.62, 0, 7); k.stroke(); };
    ({
      garden() {
        sky('#a9dcd0', '#f1f3c4'); dot(W * 0.76, H * 0.24, 13 * s, '#fff6cf'); cloud(W * 0.24, H * 0.2, 7 * s, '#e9f4e6');
        land(0.58, 5, 26, '#93c98a', 0); land(0.7, 5, 19, '#5da56b', 1); land(0.84, 4, 23, '#2f7a55', 2);
        along(13, (x, i) => { const h = (11 + R() * 14) * s, y = H - h - 2 * s, c = ['#f2596b', '#fff3dc', '#f9b233'][i % 3]; stem(x, H, x + 2 * s, y, 1.1 * s, '#1e5b41'); leaf(x, H - h * 0.4, 7 * s, -0.7, '#1e5b41'); for (let a = 0; a < 6; a++) dot(x + 2 * s + Math.cos(a * 1.047) * 3.1 * s, y + Math.sin(a * 1.047) * 3.1 * s, 2.3 * s, c); dot(x + 2 * s, y, 2 * s, '#7a4a1c'); });
      },
      reef() {
        sky('#1b93a5', '#0b4563'); k.save(); k.globalAlpha = 0.13; for (let i = 0; i < 5; i++) { const x = W * (i / 4) - 8 * s; poly('#dffbff', [x, 0], [x + 9 * s, 0], [x - 8 * s, H], [x - 34 * s, H]); } k.restore();
        land(0.78, 5, 24, '#0f5f74', 0); along(24, (x, i) => { const c = ['#c84f6b', '#e07b4a', '#8d4a86'][i % 3], y = H * 0.94; const arm = (x0, y0, a, l, w) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; stem(x0, y0, x1, y1, w, c); if (l > 5 * s) { arm(x1, y1, a - 0.45, l * 0.68, w * 0.72); arm(x1, y1, a + 0.42, l * 0.7, w * 0.72); } }; arm(x, y, -1.57 + (R() - 0.5) * 0.3, (13 + R() * 5) * s, 3.4 * s); });
        land(0.93, 2, 17, '#e2c78f', 1); along(17, x => dot(x, H - 2 * s, (2 + R() * 2) * s, '#c9a86a'));
        for (let i = 0; i < 6; i++) { const x = R() * W, y = H * (0.15 + R() * 0.5), d = R() < 0.5 ? 1 : -1, c = ['#ffc94a', '#ff9a76'][i % 2]; k.fillStyle = c; k.beginPath(); k.ellipse(x, y, 3.4 * s, 2 * s, 0, 0, 7); k.fill(); poly(c, [x - d * 2.6 * s, y], [x - d * 5.6 * s, y - 2 * s], [x - d * 5.6 * s, y + 2 * s]); dot(x + d * 1.8 * s, y - 0.4 * s, 0.45 * s, '#0b3349'); }
      },
      sweets() {
        sky('#fbdcd2', '#f8b9b6'); land(0.64, 7, 17, '#f3939c', 0); land(0.78, 6, 14, '#d9607c', 1);
        along(22, (x, i) => { const r = (7 + R() * 4) * s, y = H * (0.5 + R() * 0.16), c = ['#e0425e', '#2f9d95', '#f3a32c'][i % 3]; k.fillStyle = '#fff7ec'; k.fillRect(x - 0.9 * s, y, 1.8 * s, H - y); dot(x, y, r, '#fff7ec'); k.strokeStyle = c; k.lineWidth = r * 0.24; k.beginPath(); for (let a = 0; a < 15; a += 0.2) k.lineTo(x + Math.cos(a) * a / 15 * r * 0.88, y + Math.sin(a) * a / 15 * r * 0.88); k.stroke(); round(x, y, r); });
        land(0.91, 3, 9, '#7d3d3a', 2); along(9, (x, i) => { k.fillStyle = ['#ffd257', '#7ccfc0', '#fff7ec', '#ff8fa3'][i % 4]; k.save(); k.translate(x, H * (0.93 + R() * 0.05)); k.rotate(R() * 3); k.fillRect(-1.8 * s, -0.6 * s, 3.6 * s, 1.2 * s); k.restore(); });
        k.fillStyle = '#fff7ec'; k.beginPath(); k.moveTo(0, 0); for (let x = 0; x < W; x += 12 * s) { const d = (5 + (x / s * 7 % 9)) * s; k.lineTo(x, 3 * s); k.bezierCurveTo(x, d + 6 * s, x + 7 * s, d + 6 * s, x + 7 * s, 3 * s); k.quadraticCurveTo(x + 9.5 * s, 1.5 * s, x + 12 * s, 3 * s); } k.lineTo(W, 0); k.fill();
      },
      lake() {
        sky('#8fc6e2', '#e9f5f7'); along(34, x => { const h = (30 + R() * 22) * s, y = H * 0.68, w = h * 0.62; poly('#7ea7c4', [x - w, y], [x, y - h], [x + w, y]); poly('#6791b2', [x, y - h], [x + w, y], [x + w * 0.1, y]); poly('#ffffff', [x - w * 0.33, y - h * 0.67], [x, y - h], [x + w * 0.33, y - h * 0.67], [x + w * 0.12, y - h * 0.58], [x - w * 0.08, y - h * 0.7]); });
        land(0.7, 2.5, 20, '#f4fbfd', 0); along(12, x => { const y = H * (0.71 + R() * 0.03), h = (12 + R() * 9) * s; for (let j = 0; j < 3; j++) poly('#2d6a75', [x - (5 - j) * s, y - j * h * 0.26], [x, y - h * 0.5 - j * h * 0.26], [x + (5 - j) * s, y - j * h * 0.26]); });
        k.fillStyle = '#a9d9ea'; k.beginPath(); k.ellipse(W / 2, H * 0.9, W * 0.62, H * 0.12, 0, 0, 7); k.fill(); k.strokeStyle = '#ffffffc0'; k.lineWidth = 0.7 * s; for (let i = 0; i < 9; i++) { const x = R() * W, y = H * (0.84 + R() * 0.13); k.beginPath(); k.moveTo(x, y); k.lineTo(x + 7 * s, y - 1.4 * s); k.lineTo(x + 11 * s, y + 0.8 * s); k.stroke(); }
        for (let i = 0; i < 40; i++) dot(R() * W, R() * H * 0.8, (0.4 + R() * 0.7) * s, '#ffffffd0');
      },
      wood() {
        sky('#16303b', '#54786a'); dot(W * 0.72, H * 0.2, 9 * s, '#f4eec2'); [['#2c5150', 15, 3.4], ['#1d3c40', 22, 5.5], ['#10282d', 33, 9]].forEach(([c, gap, w], j) => { along(gap, x => { poly(c, [x - w * 0.5 * s, 0], [x + w * 0.5 * s, 0], [x + w * 0.7 * s, H], [x - w * 0.8 * s, H]); const y = H * (0.2 + R() * 0.4); stem(x, y, x + (R() < 0.5 ? -1 : 1) * 13 * s, y - 12 * s, w * 0.28 * s, c); }); land(0.8 + j * 0.07, 3, 14 + j * 5, c, j); });
        for (let i = 0; i < 26; i++) { const x = R() * W, y = H * (0.2 + R() * 0.7), r = (0.6 + R() * 0.7) * s, g = k.createRadialGradient(x, y, 0, x, y, r * 5); g.addColorStop(0, '#ffe98a90'); g.addColorStop(1, '#ffe98a00'); k.fillStyle = g; k.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); dot(x, y, r, '#fff6bf'); }
        along(16, x => { dot(x, H - 3 * s, 3.4 * s, '#c4473f'); k.fillStyle = '#10282d'; k.fillRect(x - 4 * s, H - 3 * s, 8 * s, 4 * s); k.fillStyle = '#f0e2c4'; k.fillRect(x - 0.9 * s, H - 3.2 * s, 1.8 * s, 4 * s); });
      },
      peak() {
        sky('#3d4a63', '#a8b2b8'); [[0.5, '#67738a', 26, 34], [0.68, '#465269', 31, 42], [0.86, '#29334a', 37, 40]].forEach(([y, c, gap, h]) => { k.fillStyle = c; k.beginPath(); k.moveTo(-9, H); let up = false; for (let x = -gap * s; x < W + gap * s; x += gap * s * 0.5) { up = !up; k.lineTo(x + (R() - 0.5) * 7 * s, H * y - (up ? h * (0.55 + R() * 0.45) : R() * 5) * s); } k.lineTo(W + 9, H); k.fill(); });
        poly('#ffe06a', [W * 0.7, H * 0.13], [W * 0.7 - 8 * s, H * 0.13 + 19 * s], [W * 0.7 - 2 * s, H * 0.13 + 18 * s], [W * 0.7 - 7 * s, H * 0.13 + 37 * s], [W * 0.7 + 7 * s, H * 0.13 + 13 * s], [W * 0.7 + 1 * s, H * 0.13 + 14 * s], [W * 0.7 + 7 * s, H * 0.13]);
        along(26, (x, i) => cloud(x, H * (0.06 + (i % 3) * 0.045), (9 + R() * 4) * s, i % 2 ? '#2b3550' : '#36425e')); k.strokeStyle = '#dfe8ef55'; k.lineWidth = 0.35 * s; for (let i = 0; i < 90; i++) { const x = R() * W, y = H * (0.15 + R() * 0.8); k.beginPath(); k.moveTo(x, y); k.lineTo(x - 1.4 * s, y + 5 * s); k.stroke(); }
      },
      jungle() {
        sky('#9ed1a0', '#e4e9b0'); land(0.6, 6, 15, '#6fb07c', 0); const x0 = W * 0.52, y0 = H * 0.86; for (let j = 0; j < 6; j++) { const w = (33 - j * 4.8) * s; k.fillStyle = j % 2 ? '#a99a6c' : '#b9ab7c'; k.fillRect(x0 - w, y0 - (j + 1) * 7 * s, w * 2, 7 * s + 1); } k.fillStyle = '#8c7e55'; k.fillRect(x0 - 5 * s, y0 - 42 * s, 10 * s, 42 * s); k.fillStyle = '#33402c'; k.fillRect(x0 - 3.4 * s, y0 - 40 * s, 6.8 * s, 9 * s);
        k.strokeStyle = '#a99a6c'; k.lineWidth = 0.7 * s; for (let y = 3; y < 30; y += 3.2) { k.beginPath(); k.moveTo(x0 - 5 * s, y0 - y * s); k.lineTo(x0 + 5 * s, y0 - y * s); k.stroke(); }
        land(0.86, 4, 11, '#2f7f55', 1); along(18, x => { for (let j = 0; j < 6; j++) leaf(x, H + 2 * s, (17 + R() * 10) * s, -2.6 + j * 0.42, j % 2 ? '#17593f' : '#1f6e4b'); });
        along(15, x => { const l = (12 + R() * 28) * s; stem(x, 0, x + 3 * s, l, 0.9 * s, '#1f6e4b'); for (let y = 4 * s; y < l; y += 5 * s) leaf(x + 0.6 * s, y, 5 * s, y % 2 < 1 ? 0.6 : 2.5, '#1f6e4b'); });
      },
      volcano() {
        sky('#ee8a4e', '#fbdfa4'); land(0.74, 4, 22, '#c9704b', 0); const x = W * 0.5, y = H * 0.9, t = H * 0.9 - 56 * s; [[0, -8, 7], [5, -18, 9], [-2, -29, 11]].forEach(q => cloud(x + q[0] * s, t + q[1] * s, q[2] * s, '#fbe3c4')); poly('#6a3538', [x - 48 * s, y], [x - 25 * s, y - 26 * s], [x - 11 * s, t], [x + 11 * s, t], [x + 24 * s, y - 25 * s], [x + 48 * s, y]); poly('#542a30', [x + 3 * s, t], [x + 11 * s, t], [x + 24 * s, y - 25 * s], [x + 48 * s, y], [x + 12 * s, y]);
        k.fillStyle = '#f4512c'; k.beginPath(); k.moveTo(x - 11 * s, t); k.lineTo(x + 11 * s, t); k.lineTo(x + 9 * s, t + 13 * s); k.quadraticCurveTo(x + 7 * s, t + 18 * s, x + 5 * s, t + 11 * s); k.lineTo(x + 2 * s, t + 29 * s); k.quadraticCurveTo(x - 1 * s, t + 35 * s, x - 3 * s, t + 27 * s); k.lineTo(x - 5 * s, t + 10 * s); k.quadraticCurveTo(x - 8 * s, t + 16 * s, x - 11 * s, t); k.fill(); k.fillStyle = '#ffc64a'; k.beginPath(); k.ellipse(x, t, 11 * s, 2.4 * s, 0, 0, 7); k.fill();
        land(0.88, 3, 15, '#3f2229', 1); along(13, z => dot(z, H * (0.9 + R() * 0.07), (1.4 + R() * 2.6) * s, R() < 0.4 ? '#f4512c' : '#5b343a'));
      },
      moor() {
        sky('#93a8a6', '#dfe1d0'); dot(W * 0.3, H * 0.22, 9 * s, '#f5f3e2'); [['#8fa39b', 0.52], ['#6f877f', 0.68], ['#4b655f', 0.84]].forEach(([c, y], j) => { land(y, 4, 21 - j * 3, c, j); if (j === 1) along(25, x => { const h = (15 + R() * 9) * s, z = H * 0.72; poly('#3d544f', [x - 4 * s, z], [x - 3 * s, z - h], [x + 2.6 * s, z - h * 1.06], [x + 4 * s, z]); }); const g = k.createLinearGradient(0, H * y, 0, H * (y + 0.17)); g.addColorStop(0, '#e9ece200'); g.addColorStop(0.6, '#e9ece2a0'); g.addColorStop(1, '#e9ece200'); k.fillStyle = g; k.fillRect(0, H * y, W, H * 0.17); });
        const tree = (x, y, a, l, w) => { const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l; stem(x, y, x1, y1, w, '#263a37'); if (l > 3 * s) { tree(x1, y1, a - 0.5, l * 0.7, w * 0.66); tree(x1, y1, a + 0.36, l * 0.74, w * 0.66); } }; tree(W * 0.83, H, -1.65, 19 * s, 3 * s); along(4, x => stem(x, H + s, x + 2 * s, H - (4 + R() * 6) * s, 0.7 * s, '#2f4a45'));
      },
      clock() {
        sky('#dcae67', '#f6e4b8'); gear(W * 0.14, H * 0.3, 21 * s, '#c98f45', '#a8712e'); gear(W * 0.88, H * 0.5, 27 * s, '#c08340', '#9d6828'); gear(W * 0.24, H * 0.72, 16 * s, '#a96d31', '#8a5521'); land(0.86, 2, 30, '#7a4a26', 0);
        const x = W * 0.54, w = 14 * s, t = H * 0.36; k.fillStyle = '#5b3420'; k.fillRect(x - w, t, w * 2, H - t); poly('#3f2417', [x - w * 1.25, t], [x, t - 25 * s], [x + w * 1.25, t]); k.fillStyle = '#3f2417'; k.fillRect(x - w * 1.12, t, w * 2.24, 2.4 * s); dot(x, t + 16 * s, 10.4 * s, '#f3cf7a'); dot(x, t + 16 * s, 8.8 * s, '#fff6e0'); for (let i = 0; i < 12; i++) dot(x + Math.cos(i * 0.5236) * 7.2 * s, t + 16 * s + Math.sin(i * 0.5236) * 7.2 * s, 0.6 * s, '#3f2417'); stem(x, t + 16 * s, x, t + 10 * s, 1.1 * s, '#3f2417'); stem(x, t + 16 * s, x + 4 * s, t + 18 * s, 1.1 * s, '#3f2417'); [0, 1].forEach(j => { k.fillStyle = '#f3cf7a'; k.beginPath(); k.arc(x, t + (38 + j * 15) * s, 3.2 * s, Math.PI, 0); k.lineTo(x + 3.2 * s, t + (44 + j * 15) * s); k.lineTo(x - 3.2 * s, t + (44 + j * 15) * s); k.fill(); });
      },
      cave() {
        sky('#1c2947', '#35557a'); land(0.7, 6, 13, '#2a4568', 0); const crystal = (x, y, h, a, c) => { k.save(); k.translate(x, y); k.rotate(a); poly(c, [-h * 0.15, 0], [-h * 0.15, -h * 0.78], [0, -h], [0, 0]); poly(mix(c, '#0e1a33', 0.3), [0, 0], [0, -h], [h * 0.15, -h * 0.74], [h * 0.15, 0]); k.restore(); };
        [['#5a7fc4', 0.78, 25], ['#5cc6cf', 0.98, 31]].forEach(([c, y, h]) => along(27, x => { for (let j = -2; j < 3; j++) crystal(x + j * 3.4 * s, H * y + 5 * s, h * s * (1 - Math.abs(j) * 0.2) * (0.75 + R() * 0.4), j * 0.24, j % 2 ? mix(c, '#c08be8', 0.55) : c); })); land(0.96, 2, 12, '#141d35', 1);
        along(11, x => poly('#141d35', [x - 5 * s, 0], [x + 5 * s, 0], [x, (9 + R() * 17) * s])); for (let i = 0; i < 24; i++) dot(R() * W, R() * H * 0.8, (0.3 + R() * 0.5) * s, '#d8fbffb8');
      },
      moon() {
        sky('#0f1730', '#3a4a76'); for (let i = 0; i < 80; i++) dot(R() * W, R() * H * 0.8, (0.25 + R() * 0.55) * s, '#fff6d8'); dot(W * 0.5, H * 0.36, 29 * s, '#f7edc9'); [[-10, -7, 5], [8, 5, 7], [-4, 12, 3.6], [13, -11, 3]].forEach(q => dot(W * 0.5 + q[0] * s, H * 0.36 + q[1] * s, q[2] * s, '#e6d8a8'));
        const dome = (x, y, w, h, c) => { k.fillStyle = c; k.fillRect(x - w, y - h, w * 2, h + H); k.beginPath(); k.moveTo(x - w * 1.12, y - h); k.bezierCurveTo(x - w * 1.5, y - h - w * 1.3, x - w * 0.3, y - h - w * 1.5, x, y - h - w * 2.4); k.bezierCurveTo(x + w * 0.3, y - h - w * 1.5, x + w * 1.5, y - h - w * 1.3, x + w * 1.12, y - h); k.fill(); k.fillStyle = '#ffd86b'; k.beginPath(); k.arc(x, y - h * 0.5, w * 0.24, Math.PI, 0); k.lineTo(x + w * 0.24, y - h * 0.2); k.lineTo(x - w * 0.24, y - h * 0.2); k.fill(); };
        [[-30, 5, 15], [30, 5, 15], [-17, 6, 24], [17, 6, 24], [0, 9, 32]].forEach(([x, w, h]) => dome(W * 0.5 + x * s, H * 0.86, w * s, h * s, Math.abs(x) > 20 ? '#273357' : Math.abs(x) > 5 ? '#1e2949' : '#17203b')); along(17, x => cloud(x, H * 0.95, (8 + R() * 4) * s, '#5a6a97')); along(21, x => cloud(x, H * 1.0, (9 + R() * 3) * s, '#7f8db4'));
      }
    })[id]();
  }

  /* the mark on each power-up, and the gold stars. The shooter is in crossbow.js */
  const across = (k, x0, y0, x1, y1, ...c) => { const g = k.createLinearGradient(x0, y0, x1, y1); c.forEach((q, i) => g.addColorStop(i / (c.length - 1), q)); return g; };
  const tri = (k, fill, ...p) => draw(k, q => p.forEach(z => q.lineTo(z[0], z[1])), fill);
  function star(k, on) {                         // drawn 1 wide, each point folded down the middle
    k.save(); k.translate(0.03, 0.07); draw(k, SIGN[1], '#0d1222b0'); k.restore(); draw(k, SIGN[1], on ? '#8a4f08' : '#2c3650');
    const [hi, mid, lo] = on ? ['#fff0a8', '#ffc93a', '#e09410'] : ['#7f8dad', '#66738f', '#4d5973'], p = i => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.17 : 0.41; return [Math.cos(a) * r, Math.sin(a) * r]; };
    for (let i = 0; i < 10; i++) tri(k, [mid, lo, mid, lo, lo, hi, mid, hi, mid, hi][i], [0, 0], p(i), p(i + 1));
  }
  const POWERS = {
    lance(k) {
      k.save(); k.rotate(Math.PI / 4); k.fillStyle = across(k, -0.1, 0, 0.1, 0, '#a86a12', '#fff0b4', '#d99a2c', '#8a5410'); k.beginPath(); k.roundRect(-0.095, -0.5, 0.19, 1.35, 0.08); k.fill();
      tri(k, '#ffffff', [0, -1], [-0.36, -0.3], [0, -0.46]); tri(k, '#9fb0cf', [0, -1], [0.36, -0.3], [0, -0.46]);
      [0.4, 0.62].forEach(y => { tri(k, '#ff8f86', [0, y], [-0.3, y + 0.22], [-0.3, y + 0.38], [0, y + 0.18]); tri(k, '#c93a42', [0, y], [0.3, y + 0.22], [0.3, y + 0.38], [0, y + 0.18]); }); k.restore();
    },
    bomb(k) {
      const g = k.createRadialGradient(-0.28, -0.1, 0.03, -0.08, 0.14, 0.58); g.addColorStop(0, '#a9b8dc'); g.addColorStop(0.3, '#4a587f'); g.addColorStop(0.8, '#161c30'); g.addColorStop(1, '#2d3856'); draw(k, q => q.arc(-0.08, 0.14, 0.56, 0, 7), g);
      k.save(); k.translate(0.25, -0.37); k.rotate(0.6); k.fillStyle = across(k, -0.2, 0, 0.2, 0, '#8a5410', '#ffe9ae', '#c48a34', '#6b4310'); k.beginPath(); k.roundRect(-0.2, -0.12, 0.4, 0.24, 0.06); k.fill(); k.restore();
      k.strokeStyle = '#f0ddb4'; k.lineWidth = 0.1; k.lineCap = 'round'; k.beginPath(); k.moveTo(0.3, -0.46); k.quadraticCurveTo(0.38, -0.7, 0.56, -0.62); k.stroke(); k.save(); k.translate(0.64, -0.58); k.scale(0.62, 0.62); star(k, true); k.restore();
    },
    sight(k) {
      [[-0.68, 0.7], [-0.47, 0.43], [-0.26, 0.16]].forEach(([x, y], i) => { k.save(); k.translate(x, y); k.scale(0.1 + i * 0.02, 0.1 + i * 0.02); ball(k, '#e9eef8'); k.restore(); });
      const g = k.createRadialGradient(0.12, -0.5, 0.04, 0.24, -0.3, 0.44); g.addColorStop(0, '#f2fbff'); g.addColorStop(0.5, '#86bfe8'); g.addColorStop(1, '#2c5c94'); draw(k, q => q.arc(0.24, -0.3, 0.42, 0, 7), g);
      k.strokeStyle = '#ffffffd0'; k.lineWidth = 0.06; k.beginPath(); k.moveTo(-0.1, -0.3); k.lineTo(0.58, -0.3); k.moveTo(0.24, -0.64); k.lineTo(0.24, 0.04); k.stroke(); k.strokeStyle = '#6b4310'; k.lineWidth = 0.22; k.beginPath(); k.arc(0.24, -0.3, 0.45, 0, 7); k.stroke(); k.strokeStyle = across(k, -0.1, -0.65, 0.6, 0.1, '#fff0b8', '#dca540', '#a8691a'); k.lineWidth = 0.15; k.stroke();
    },
    drain(k) {
      [[-0.36, 0.32, '#93a0b8'], [0.38, 0.32, '#93a0b8'], [0, -0.3, INK[0].c]].forEach(([x, y, c]) => { k.save(); k.translate(x, y); k.scale(0.42, 0.42); ball(k, c); shine(k, 0.8); k.restore(); });
      k.lineCap = 'round'; [['#131a2b', 0.26], ['#ffffff', 0.13]].forEach(([c, w]) => { k.strokeStyle = c; k.lineWidth = w; k.beginPath(); k.moveTo(-0.22, -0.52); k.lineTo(0.22, -0.08); k.moveTo(0.22, -0.52); k.lineTo(-0.22, -0.08); k.stroke(); });
    }
  };
  root.BubbleArt = { INK, SIGN, POWERS, bubble, scene, star, mix, draw };
})(self);
