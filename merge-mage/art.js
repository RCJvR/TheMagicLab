/* Merge Mage: the pictures. atom(px, item) gives one ball as a small canvas, dish(k, cx, cy, D) paints the brass and enamel ring */
(function (root) {
  'use strict';
  const T = root.MergeElements, hex = v => Math.round(v).toString(16).padStart(2, '0'), rgb = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => hex(v + (y[i] - v) * t)).join(''); };
  // neighbours in the table get colours far apart, so that a 6 never looks like a 7
  const FIRST = ['#e9eef6', '#f2b632', '#d8434e', '#2f9e78', '#8a5bd0', '#3b4256', '#2f7fe0', '#e8703a', '#9fc63f', '#ef7fae', '#1fa5b5', '#b98a55'];
  function colour(n) {
    if (n <= FIRST.length) return FIRST[n - 1];
    const h = (n * 137.508 + 40) % 360, s = 0.5 + (n % 4) * 0.06, l = [0.44, 0.56, 0.5][n % 3], a = s * Math.min(l, 1 - l), f = i => { const k = (i + h / 30) % 12; return hex(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return '#' + f(0) + f(8) + f(4);
  }
  const lum = c => { const [r, g, b] = rgb(c).map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const DARK = '#141a33', onto = c => (1.05 / (lum(c) + 0.05) > (lum(c) + 0.05) / (lum(DARK) + 0.05) ? '#ffffff' : DARK);

  function ball(k, base) {
    const deep = mix(base, '#150f38', 0.56); let g = k.createRadialGradient(-0.34, -0.42, 0.04, -0.06, -0.08, 1.06);
    g.addColorStop(0, mix(base, '#ffffff', 0.5)); g.addColorStop(0.3, mix(base, '#ffffff', 0.13)); g.addColorStop(0.58, base); g.addColorStop(0.86, mix(base, '#150f38', 0.32)); g.addColorStop(1, deep);
    k.fillStyle = g; k.beginPath(); k.arc(0, 0, 0.97, 0, 7); k.fill();
    const back = mix(base, '#ffffff', 0.55); g = k.createRadialGradient(-0.2, -0.26, 0.76, -0.2, -0.26, 1.27); g.addColorStop(0, back + '00'); g.addColorStop(0.62, back + '9c'); g.addColorStop(1, back + '18'); k.fillStyle = g; k.beginPath(); k.arc(0, 0, 0.91, 0, 7); k.fill();
  }
  function shine(k) {
    k.save(); k.globalAlpha = 0.8; k.translate(-0.32, -0.62); k.rotate(-0.5); const g = k.createLinearGradient(0, -0.16, 0, 0.18); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffffff28'); k.fillStyle = g; k.beginPath(); k.ellipse(0, 0, 0.36, 0.15, 0, 0, 7); k.fill(); k.restore();
  }
  // letters and signs stand a little proud of the ball
  function raised(k, paint, on) { const light = on === '#ffffff'; k.save(); k.translate(0.03, 0.05); paint(light ? '#0b1026a0' : '#ffffff80'); k.restore(); paint(on); }
  const bar = (k, c, w, ...lines) => { k.strokeStyle = c; k.lineWidth = w; k.lineCap = 'round'; k.beginPath(); lines.forEach(([a, b, x, y]) => { k.moveTo(a, b); k.lineTo(x, y); }); k.stroke(); };
  function atom(px, q) {
    const el = document.createElement('canvas'), d = Math.ceil(px * 2) + 2; el.width = el.height = d; const k = el.getContext('2d'); k.translate(d / 2, d / 2); k.scale(px, px);
    if (q.k === 'atom') {
      const c = colour(q.n), e = T.get(q.n), on = onto(c), big = px > 60; ball(k, c); k.textAlign = 'center'; k.textBaseline = 'middle';
      raised(k, f => { k.fillStyle = f; k.font = '800 ' + (e.s.length > 1 ? 0.84 : 0.98) + 'px "Cabinet Grotesk", "Segoe UI", sans-serif'; k.fillText(e.s, 0, big ? -0.02 : 0.07); if (big) { k.font = '700 0.34px "Cabinet Grotesk", "Segoe UI", sans-serif'; k.fillText(q.n, 0, 0.6); } }, on);
    } else if (q.k === 'plus') { ball(k, '#d94a2b'); raised(k, f => bar(k, f, 0.25, [-0.42, 0.04, 0.42, 0.04], [0, -0.38, 0, 0.46]), '#ffffff'); }
    else if (q.k === 'minus') { ball(k, '#2c62c9'); raised(k, f => bar(k, f, 0.25, [-0.42, 0.04, 0.42, 0.04]), '#ffffff'); }
    else if (q.k === 'dark') { ball(k, '#241a3d'); k.strokeStyle = '#d9a441'; k.lineWidth = 0.09; k.beginPath(); k.arc(0, 0, 0.8, 0, 7); k.stroke(); raised(k, f => bar(k, f, 0.24, [-0.38, 0.04, 0.38, 0.04], [0, -0.34, 0, 0.42]), '#ffffff'); }
    else { ball(k, '#e8e3f2'); [[-0.2, -0.02, '#7c86ad'], [0.2, 0.14, '#18203f']].forEach(([x, y, c]) => { k.save(); k.translate(x, y); k.scale(0.4, 0.4); ball(k, c); shine(k); k.restore(); }); }
    shine(k); return el;
  }

  /* a dish of deep blue enamel in a brass rim, marked like an old astrolabe. R, where the atoms run, is D / 1.33 */
  const brass = (k, x0, y0, x1, y1) => { const g = k.createLinearGradient(x0, y0, x1, y1); [[0, '#fff0bd'], [0.22, '#dfab4c'], [0.5, '#a86c1d'], [0.72, '#d9a441'], [1, '#6d420d']].forEach(q => g.addColorStop(q[0], q[1])); return g; };
  function dish(k, x, y, D) {
    const disc = (r, f) => { k.fillStyle = f; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); }, ring = (r, w, c) => { k.strokeStyle = c; k.lineWidth = w; k.beginPath(); k.arc(x, y, r, 0, 7); k.stroke(); }, R = D / 1.33;
    let g = k.createRadialGradient(x, y + D * 0.06, D * 0.9, x, y + D * 0.06, D * 1.1); g.addColorStop(0, '#18203f70'); g.addColorStop(1, '#18203f00'); k.fillStyle = g; k.fillRect(x - D * 1.2, y - D * 1.2, D * 2.4, D * 2.5);
    disc(D, '#5a370c'); disc(D * 0.994, brass(k, x - D * 0.7, y - D * 0.7, x + D * 0.7, y + D * 0.7)); ring(D * 0.978, D * 0.006, '#fff3c9b0');
    disc(D * 0.888, brass(k, x + D * 0.7, y + D * 0.7, x - D * 0.7, y - D * 0.7));
    g = k.createRadialGradient(x - D * 0.2, y - D * 0.28, D * 0.05, x, y, D * 0.88); g.addColorStop(0, '#36508f'); g.addColorStop(0.6, '#223468'); g.addColorStop(0.93, '#141d42'); g.addColorStop(1, '#0b1130'); disc(D * 0.872, g);
    ring(R + D * 0.006, D * 0.034, '#0c1335'); ring(R + D * 0.022, D * 0.005, '#5e78bb'); [0.6, 0.36].forEach(r => ring(D * r, D * 0.004, '#d9a44180'));
    k.strokeStyle = '#d9a44190'; k.lineWidth = D * 0.004; k.beginPath(); for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36, r = i % 6 ? 0.575 : 0.55; k.moveTo(x + Math.cos(a) * D * r, y + Math.sin(a) * D * r); k.lineTo(x + Math.cos(a) * D * 0.6, y + Math.sin(a) * D * 0.6); } k.stroke();
    // the cup in the middle
    k.fillStyle = '#080c2480'; k.beginPath(); k.arc(x + D * 0.012, y + D * 0.03, D * 0.262, 0, 7); k.fill(); disc(D * 0.25, brass(k, x - D * 0.18, y - D * 0.18, x + D * 0.18, y + D * 0.18)); disc(D * 0.216, brass(k, x + D * 0.18, y + D * 0.18, x - D * 0.18, y - D * 0.18)); g = k.createRadialGradient(x + D * 0.05, y + D * 0.07, D * 0.02, x, y, D * 0.21); g.addColorStop(0, '#33466f'); g.addColorStop(1, '#0b1130'); disc(D * 0.204, g);
  }
  function stud(k, x, y, r, on, near) {          // one of the 18 studs that show how full the ring is
    k.fillStyle = '#4a2c08a0'; k.beginPath(); k.arc(x + r * 0.1, y + r * 0.22, r * 1.1, 0, 7); k.fill(); const c = on ? (near ? '#e0453b' : '#2c4fa8') : '#7a4f16', g = k.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(c, '#ffffff', on ? 0.75 : 0.12)); g.addColorStop(0.5, c); g.addColorStop(1, mix(c, '#150f38', 0.5)); k.fillStyle = g; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill();
  }
  root.MergeArt = { atom, dish, stud, colour, onto, mix };
})(self);
