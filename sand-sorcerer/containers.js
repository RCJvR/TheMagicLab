/* Sand Sorcerer: the containers. Glass or pottery that shows the real grains piling up inside.
   Units are grains of sand: a container is about 15 wide and 16 tall, and x, y is the middle of its foot.
   ink = { base, dark, light, glass, tile } where tile is a small canvas of loose grains of that colour. */
(function () {
  'use strict';
  const DEEP = '#0d2a32';

  // a, b, c... as pairs: a smooth-cornered outline, mirrored so only the right half is given
  const STYLES = {
    jar: {
      name: 'Spice jar', price: 0, neck: 5.2, top: -14.4, floor: -0.9, brim: -11.6,
      body(k) { k.moveTo(-4.7, -12.6); k.bezierCurveTo(-7.4, -11.6, -7.3, -10, -7.3, -8.4); k.lineTo(-7.3, -2.6); k.quadraticCurveTo(-7.3, 0, -4.7, 0); k.lineTo(4.7, 0); k.quadraticCurveTo(7.3, 0, 7.3, -2.6); k.lineTo(7.3, -8.4); k.bezierCurveTo(7.3, -10, 7.4, -11.6, 4.7, -12.6); k.closePath(); },
      collar(k, ink) { band(k, ink, -5.8, -14.8, 11.6, 3.4); },
      lid(k, ink) { cork(k, 4.4, -16.8, 3); }
    },
    flask: {
      name: 'Potion flask', price: 400, neck: 4.6, top: -15.6, floor: -0.8, brim: -9.6,
      body(k) { k.moveTo(-2.9, -14.4); k.lineTo(-2.9, -11.4); k.bezierCurveTo(-7.4, -9.8, -9, -4.6, -5.6, -1.2); k.quadraticCurveTo(-4.4, 0, -2.8, 0); k.lineTo(2.8, 0); k.quadraticCurveTo(4.4, 0, 5.6, -1.2); k.bezierCurveTo(9, -4.6, 7.4, -9.8, 2.9, -11.4); k.lineTo(2.9, -14.4); k.closePath(); },
      collar(k, ink) { k.fillStyle = ink.base; k.beginPath(); k.moveTo(-5, -16); k.lineTo(5, -16); k.lineTo(3.4, -12.8); k.lineTo(-3.4, -12.8); k.closePath(); k.fill(); k.fillStyle = ink.dark; k.globalAlpha *= 0.55; k.beginPath(); k.moveTo(2, -16); k.lineTo(5, -16); k.lineTo(3.4, -12.8); k.lineTo(1.4, -12.8); k.closePath(); k.fill(); k.globalAlpha /= 0.55; },
      lid(k) { cork(k, 3.6, -18.4, 3.2); }
    },
    cauldron: {
      name: 'Cauldron', price: 700, neck: 6.6, top: -12.6, floor: -1.8, brim: -11, solid: true,
      body(k) { k.moveTo(-6.4, -12.6); k.bezierCurveTo(-9.6, -9, -8.6, -1.2, -3.4, -1.2); k.lineTo(3.4, -1.2); k.bezierCurveTo(8.6, -1.2, 9.6, -9, 6.4, -12.6); k.closePath(); },
      window(k) { k.arc(0, -6.3, 3.9, 0, 7); },
      under(k, ink) { k.fillStyle = ink.dark; [[-5, 1], [5, -1]].forEach(([x, d]) => { k.beginPath(); k.moveTo(x - 1.7, -3); k.lineTo(x + 1.7, -3); k.lineTo(x - d * 0.9 + 0.8, 0.3); k.lineTo(x - d * 0.9 - 0.8, 0.3); k.closePath(); k.fill(); }); k.strokeStyle = ink.dark; k.lineWidth = 1.5; [-1, 1].forEach(d => { k.beginPath(); k.arc(d * 8, -8.4, 1.9, 0, 7); k.stroke(); }); },
      collar(k, ink) { band(k, ink, -7.4, -13.7, 14.8, 2.5); },
      lid(k, ink) { k.fillStyle = ink.dark; k.beginPath(); k.ellipse(0, -13.4, 7.2, 3.4, 0, Math.PI, 0); k.fill(); k.fillStyle = ink.light; k.beginPath(); k.arc(0, -17.2, 1.5, 0, 7); k.fill(); }
    },
    pail: {
      name: 'Beach pail', price: 250, neck: 7, top: -13.8, floor: -0.9, brim: -12.4, solid: true,
      body(k) { k.moveTo(-7, -13.8); k.lineTo(-5.2, -1); k.quadraticCurveTo(-5, 0, -4, 0); k.lineTo(4, 0); k.quadraticCurveTo(5, 0, 5.2, -1); k.lineTo(7, -13.8); k.closePath(); },
      window(k) { k.moveTo(-3.7, -10.2); k.lineTo(3.7, -10.2); k.quadraticCurveTo(4.3, -10.2, 4.2, -9.6); k.lineTo(3.3, -2.8); k.quadraticCurveTo(3.2, -2, 2.4, -2); k.lineTo(-2.4, -2); k.quadraticCurveTo(-3.2, -2, -3.3, -2.8); k.lineTo(-4.2, -9.6); k.quadraticCurveTo(-4.3, -10.2, -3.7, -10.2); k.closePath(); },
      under(k) { k.strokeStyle = '#fdf6e8'; k.lineWidth = 1.1; k.beginPath(); k.moveTo(-7, -13); k.bezierCurveTo(-7, -20.6, 7, -20.6, 7, -13); k.stroke(); },
      collar(k, ink) { band(k, ink, -7.8, -14.8, 15.6, 2.5); },
      lid(k, ink) { k.fillStyle = ink.light; k.beginPath(); k.ellipse(0, -14.4, 6.6, 3, 0, Math.PI, 0); k.fill(); }
    }
  };
  function band(k, ink, x, y, w, h) {
    k.fillStyle = ink.base; k.beginPath(); k.roundRect(x, y, w, h, 1.1); k.fill();
    k.save(); k.clip(); k.fillStyle = ink.dark; k.globalAlpha *= 0.55; k.fillRect(x + w * 0.72, y, w, h); k.restore();
    k.fillStyle = ink.light; k.beginPath(); k.roundRect(x + 1.3, y + h - 1.5, w * 0.34, 0.8, 0.4); k.fill();
  }
  function cork(k, w, y, h) {
    k.fillStyle = '#c08a52'; k.beginPath(); k.moveTo(-w, y); k.lineTo(w, y); k.lineTo(w - 0.6, y + h); k.lineTo(-w + 0.6, y + h); k.closePath(); k.fill();
    k.fillStyle = '#e0b27c'; k.beginPath(); k.ellipse(0, y, w, 1.1, 0, 0, 7); k.fill();
  }

  // how = { full: 0 to 1, hidden, size }
  function draw(k, style, x, y, ink, how) {
    const S = STYLES[style] || STYLES.jar, z = how.size || 1, f = Math.max(0, Math.min(1, how.full || 0));
    k.save(); k.translate(x, y); k.scale(z, z);
    k.fillStyle = 'rgba(8,26,32,.3)'; k.beginPath(); k.ellipse(0, 0, 7.4, 1.8, 0, 0, 7); k.fill();
    if (S.under) S.under(k, ink);
    const inside = S.window || S.body;
    if (S.solid) {
      k.fillStyle = ink.base; k.beginPath(); S.body(k); k.fill();
      k.save(); k.clip(); k.fillStyle = ink.dark; k.globalAlpha *= 0.5; k.beginPath(); k.moveTo(4, -20); k.quadraticCurveTo(7, -8, 1.5, 1); k.lineTo(12, 1); k.lineTo(12, -20); k.fill(); k.restore();
      if (!how.hidden) { k.fillStyle = DEEP; k.beginPath(); inside(k); k.fill(); }
    } else {
      k.fillStyle = ink.glass; k.beginPath(); S.body(k); k.fill();
      k.save(); k.clip(); k.globalAlpha *= 0.13; k.fillStyle = DEEP; k.beginPath(); k.ellipse(0.6, S.brim + 2.2, 6.4, 3.4, 0, 0, 7); k.fill(); k.restore();   // the hollow at the top
    }
    if (!how.hidden) {                          // the sand, heaped a little in the middle
      const lift = S.solid ? 0 : 0.1, h = (S.floor - S.brim) * (lift + (1 - lift) * f), t = S.floor - h, m = f > 0.02 && f < 0.98 ? 1.3 : 0.4;
      if (h > 0) {
        k.save(); k.beginPath(); inside(k); k.clip();
        k.beginPath(); k.moveTo(-9, t + m); k.quadraticCurveTo(-3, t + m * 0.4, 0, t - m); k.quadraticCurveTo(3, t + m * 0.4, 9, t + m); k.lineTo(9, 1); k.lineTo(-9, 1); k.closePath(); k.clip();
        k.imageSmoothingEnabled = false; k.drawImage(ink.tile, -9, -17, 18, 18);
        k.strokeStyle = ink.light; k.lineWidth = 1; k.beginPath(); k.moveTo(-9, t + m); k.quadraticCurveTo(-3, t + m * 0.4, 0, t - m); k.quadraticCurveTo(3, t + m * 0.4, 9, t + m); k.stroke(); k.restore();
      }
    }
    k.save();                                   // light on the glass
    if (!S.solid) {
      k.beginPath(); S.body(k); k.strokeStyle = ink.light; k.lineWidth = 0.9; k.stroke(); k.clip();
      k.fillStyle = '#fff'; k.globalAlpha *= 0.6; k.beginPath(); k.roundRect(-5.7, -9.6, 1.5, 6.4, 0.75); k.fill(); k.beginPath(); k.arc(-4.95, -1.9, 0.75, 0, 7); k.fill();
    } else if (!how.hidden) { k.beginPath(); inside(k); k.strokeStyle = ink.light; k.lineWidth = 0.9; k.stroke(); }
    k.restore();
    S.collar(k, ink);
    if (f >= 1) S.lid(k, ink);
    else {
      k.fillStyle = ink.light; k.beginPath(); k.ellipse(0, S.top - (S === STYLES.flask ? 0.3 : 0.4), S.neck + 0.5, 1.7, 0, 0, 7); k.fill();
      k.fillStyle = DEEP; k.beginPath(); k.ellipse(0, S.top - (S === STYLES.flask ? 0.3 : 0.4), S.neck - 0.5, 1.05, 0, 0, 7); k.fill();
    }
    if (how.hidden) {
      k.fillStyle = '#1c2b31'; k.font = '800 9.5px "Cabinet Grotesk", "Segoe UI", sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle';
      k.fillText('?', 0, -5.6);
    }
    k.restore();
  }
  // a tile of loose grains, 18 x 18, from a list of css colours
  function tile(colours, stripes) {
    const c = document.createElement('canvas'); c.width = c.height = 18;
    const k = c.getContext('2d'); const next = SandEngine.rng(9);
    for (let i = 0; i < 324; i++) { const x = i % 18, y = (i / 18) | 0; k.fillStyle = stripes ? colours[(((x + y) / 3) | 0) % colours.length] : colours[(next() * colours.length) | 0]; k.fillRect(x, y, 1, 1); }
    return c;
  }
  self.SandContainers = { STYLES, draw, tile };
})();
