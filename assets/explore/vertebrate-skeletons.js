/* The Magic Lab — vertebrate skeletons for Grade 5 (CAPS Life & Living: animal skeletons).
 * Simple textbook-style line drawings with the bone groups CAPS names, so a sim can highlight one:
 *   skull · backbone · ribs · limbs · girdles (shoulder and hip)
 * Animals: human (front view; the body's right side is on the viewer's left), dog, bird, snake, fish (side views,
 * head to the right) and frog (seen from above, head at the top).
 * Accuracy notes: frogs have no ribs and a long urostyle; snakes have no limbs or girdles; a bony fish has fins
 * instead of limbs (CAPS treats fish as having no girdles); a bird's front limb is its wing.
 *
 * Usage:
 *   const s = MLVert.svg('dog', { hi: 'ribs', organs: false });  // -> { viewBox, inner, has: {skull:true,...} }
 *   svgEl.setAttribute('viewBox', s.viewBox); svgEl.innerHTML = s.inner;
 *   MLVert.animals -> ['human','dog','bird','frog','snake','fish']
 * Every bone group is a <g data-part="..."> so a page can make it tappable.
 */
(function () {
  'use strict';
  const BONE = '#e5e7eb', HI = '#facc15';
  const PARTS = ['skull', 'backbone', 'ribs', 'limbs', 'girdles'];

  function mk(opts) {
    const hi = opts.hi || null;
    const st = id => {
      const on = hi === id || (Array.isArray(hi) && hi.includes(id));
      const dim = hi && !on;
      return `stroke="${on ? HI : BONE}" color="${on ? HI : BONE}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${dim ? 0.38 : 1}"`;
    };
    const fillOf = id => (hi === id || (Array.isArray(hi) && hi.includes(id))) ? HI : BONE;
    return { st, fillOf, g: (id, body, extra) => `<g data-part="${id}" ${st(id)} ${extra || ''}>${body}</g>` };
  }
  const mirror = (s, cx) => `<g transform="translate(${cx * 2} 0) scale(-1 1)">${s}</g>`;
  // vertebrae along a polyline: small rounded rects rotated to the curve
  function vert(pts, step, w, h, fill) {
    let out = '', acc = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], len = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      for (let d = acc; d < len; d += step) {
        const t = d / len, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t, k = typeof w === 'function' ? w(i, t) : w;
        out += `<rect x="${(x - h / 2).toFixed(1)}" y="${(y - k / 2).toFixed(1)}" width="${h}" height="${k.toFixed(1)}" rx="1.4" transform="rotate(${(a + 0).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${fill}" stroke="none"/>`;
      }
      acc = (acc + Math.ceil((len - acc) / step) * step) - len;
    }
    return out;
  }

  /* ── Human, front view ── */
  function human(o) {
    const m = mk(o);
    let s = '';
    if (o.organs) {
      s += '<g opacity=".9"><path d="M88,22 C88,12 112,12 112,22 C112,32 108,38 100,38 C92,38 88,32 88,22Z" fill="#f9a8d4"/>' +
        '<path d="M100,60 L100,176" stroke="#fda4af" stroke-width="2.4"/>' +
        '<path d="M83,86 C76,96 76,114 84,120 L95,118 L95,88Z M117,86 C124,96 124,114 116,120 L105,118 L105,88Z" fill="#93c5fd" opacity=".75"/>' +
        '<path d="M100,96 C94,92 90,100 96,108 L102,114 C108,108 110,98 104,95Z" fill="#f87171"/></g>';
    }
    s += m.g('skull', '<path d="M84,30 C84,10 116,10 116,30 C116,40 113,46 108,48 L92,48 C87,46 84,40 84,30Z" stroke-width="2.2"/><path d="M91,48 C92,58 97,61 100,61 C103,61 108,58 109,48" stroke-width="2.2"/><circle cx="94" cy="30" r="4" stroke-width="1.6"/><circle cx="106" cy="30" r="4" stroke-width="1.6"/><path d="M98,39 L100,35 L102,39" stroke-width="1.4"/>');
    s += m.g('backbone', vert([[100, 63], [100, 178]], 5, i => 5.4, 3.8, m.fillOf('backbone')));
    const ribs = Array.from({ length: 7 }, (_, i) => { const y = 82 + i * 6, w = 16 + Math.min(i, 4) * 2.4; return `M98,${y} C${100 - w - 6},${y - 3} ${100 - w - 8},${y + 10} ${100 - w + 2},${y + 13}`; }).join(' ');
    s += m.g('ribs', `<path d="M100,80 L100,118" stroke-width="3"/><path d="${ribs}" stroke-width="1.7"/>` + mirror(`<path d="${ribs}" stroke-width="1.7"/>`, 100));
    const girdle = '<path d="M98,76 C90,73 80,73 70,77" stroke-width="2.6"/><path d="M73,80 L85,83 L77,106Z" stroke-width="1.5" fill="currentColor" fill-opacity=".12"/>';
    s += m.g('girdles', girdle + mirror(girdle, 100) + '<path d="M76,166 C72,154 86,152 96,166 L100,174 L104,166 C114,152 128,154 124,166 C122,180 112,190 100,192 C88,190 78,180 76,166Z" stroke-width="2" fill="currentColor" fill-opacity=".12"/><circle cx="88" cy="174" r="3" stroke-width="1.4"/><circle cx="112" cy="174" r="3" stroke-width="1.4"/>');
    const arm = '<path d="M70,80 L62,138" stroke-width="3"/><path d="M61,141 L52,190 M65,141 L57,191" stroke-width="2"/><path d="M52,193 L49,207 M54,194 L53,210 M56,194 L57,209 M58,193 L61,205" stroke-width="1.6"/>';
    const leg = '<path d="M88,184 L86,246" stroke-width="3.2"/><circle cx="87" cy="250" r="2.6" stroke-width="1.6"/><path d="M86,254 L87,294 M91,255 L92,292" stroke-width="2"/><path d="M87,296 L75,300" stroke-width="2.6"/>';
    s += m.g('limbs', arm + mirror(arm, 100) + leg + mirror(leg, 100));
    if (o.joints) [[70, 79], [62, 140], [54, 192], [88, 183], [87, 250], [88, 295]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="3.6" fill="#38bdf8"/><circle cx="${200 - x}" cy="${y}" r="3.6" fill="#38bdf8"/>`; });
    return { viewBox: '30 4 140 300', inner: s, has: { skull: 1, backbone: 1, ribs: 1, limbs: 1, girdles: 1 } };
  }

  /* ── Dog, side view, head right ── */
  function dog(o) {
    const m = mk(o);
    let s = '';
    const far = '<g opacity=".45"><path d="M232,132 L240,170 L236,208 L246,220" stroke-width="2.4"/><path d="M128,110 L148,148 L126,186 L128,216 L140,220" stroke-width="2.4"/></g>';
    s += m.g('limbs', far + '<path d="M240,128 L256,168" stroke-width="3.4"/><path d="M256,170 L250,208 M259,171 L254,209" stroke-width="2.2"/><path d="M251,211 L262,220 L274,222" stroke-width="2.4"/>' +
      '<path d="M118,106 L138,150" stroke-width="3.6"/><path d="M138,152 L114,188 M141,154 L118,190" stroke-width="2.2"/><path d="M114,190 L117,218 L131,222" stroke-width="2.6"/>');
    s += m.g('girdles', '<path d="M246,82 L264,88 L246,132 L234,126Z" stroke-width="1.8" fill="currentColor" fill-opacity=".14"/><path d="M98,86 L136,94 L124,114 L100,106Z" stroke-width="1.8" fill="currentColor" fill-opacity=".14"/><circle cx="118" cy="105" r="3.4" stroke-width="1.4"/>');
    const ribs = Array.from({ length: 10 }, (_, i) => { const x = 252 - i * 10, l = 66 - Math.max(0, i - 4) * 6; return `M${x},88 C${x - 6},${88 + l * .35} ${x - 12},${88 + l * .7} ${x - 20},${88 + l}`; }).join(' ');
    s += m.g('ribs', `<path d="${ribs}" stroke-width="1.8"/><path d="M246,150 C220,160 196,160 178,150" stroke-width="2.2"/>`);
    s += m.g('backbone', vert([[300, 76], [266, 88], [200, 86], [150, 84], [112, 92], [96, 96], [70, 108], [40, 124], [20, 140]], 6.2, i => i < 6 ? 6 : 6 - (i - 5) * 1.3, 4.6, m.fillOf('backbone')));
    s += m.g('skull', '<path d="M298,62 C302,42 334,38 346,52 L378,64 C385,68 384,77 375,79 L340,84 C324,88 304,84 298,74Z" stroke-width="2.2"/><path d="M318,86 L372,82 C375,86 371,91 364,91 L322,94Z" stroke-width="2"/><circle cx="330" cy="58" r="6" stroke-width="1.8"/><path d="M362,80 L362,86 M354,81 L354,87" stroke-width="1.4"/>');
    return { viewBox: '0 30 400 200', inner: s, has: { skull: 1, backbone: 1, ribs: 1, limbs: 1, girdles: 1 } };
  }

  /* ── Bird, side view, head right, wing raised ── */
  function bird(o) {
    const m = mk(o);
    let s = '';
    s += m.g('limbs', '<path d="M254,108 L222,80" stroke-width="3.2"/><path d="M220,78 L172,60 M222,84 L174,66" stroke-width="2"/><path d="M172,62 L124,52 L108,54 M150,58 L136,64" stroke-width="2.2"/>' +
      '<path d="M190,130 L208,152" stroke-width="3.2"/><path d="M208,154 L190,192" stroke-width="2.6"/><path d="M190,194 L198,222" stroke-width="2.4"/><path d="M198,222 L224,226 M198,222 L176,228 M198,222 L206,230" stroke-width="2"/>');
    s += m.g('girdles', '<path d="M262,110 C258,128 252,140 244,146" stroke-width="2.2"/><path d="M258,108 L262,140" stroke-width="2.4"/><path d="M260,104 L222,114" stroke-width="2.2"/><path d="M206,112 L160,118 L170,134 L204,128Z" stroke-width="1.8" fill="currentColor" fill-opacity=".14"/>');
    const ribs = Array.from({ length: 5 }, (_, i) => { const x = 250 - i * 11; return `M${x},116 C${x - 4},128 ${x - 6},140 ${x - 8},${150 - i * 2}`; }).join(' ');
    s += m.g('ribs', `<path d="${ribs}" stroke-width="1.8"/><path d="M252,150 C236,176 206,180 184,160" stroke-width="2.2"/><path d="M246,152 C232,170 214,174 196,166" stroke-width="1.6" stroke-dasharray="3 3"/>`);
    s += m.g('backbone', vert([[290, 74], [282, 88], [270, 100], [262, 112], [220, 114], [176, 118], [150, 126]], 5.4, 5, 4, m.fillOf('backbone')));
    s += m.g('skull', '<circle cx="300" cy="62" r="15" stroke-width="2.2"/><path d="M313,56 L344,64 L313,70" stroke-width="2.2"/><circle cx="302" cy="59" r="5" stroke-width="1.6"/>');
    return { viewBox: '90 30 280 210', inner: s, has: { skull: 1, backbone: 1, ribs: 1, limbs: 1, girdles: 1 } };
  }

  /* ── Frog, seen from above, head at the top ── */
  function frog(o) {
    const m = mk(o);
    let s = '';
    const fl = '<path d="M172,88 L144,100" stroke-width="3"/><path d="M144,100 L134,128" stroke-width="2.4"/><path d="M134,130 L124,140 M134,130 L130,144 M134,130 L138,144 M134,130 L144,140" stroke-width="1.6"/>';
    const hl = '<path d="M192,184 L148,170" stroke-width="3.4"/><path d="M148,170 L180,214" stroke-width="3"/><path d="M180,216 L152,232" stroke-width="2.6"/><path d="M152,232 L124,232 M152,232 L128,242 M152,232 L136,250 M152,232 L148,252" stroke-width="1.6"/>';
    s += m.g('limbs', fl + mirror(fl, 200) + hl + mirror(hl, 200));
    s += m.g('girdles', '<path d="M166,82 C180,90 220,90 234,82" stroke-width="2.6"/><path d="M170,90 C184,96 216,96 230,90" stroke-width="1.6"/><path d="M190,124 L184,182 L200,190 L216,182 L210,124" stroke-width="2.2" fill="currentColor" fill-opacity=".1"/>');
    s += m.g('backbone', vert([[200, 72], [200, 124]], 6.5, 9, 5, m.fillOf('backbone')) + '<path d="M186,80 L214,80 M184,92 L216,92 M186,104 L214,104 M188,116 L212,116" stroke-width="1.6"/><path d="M200,128 L200,178" stroke-width="3"/>');
    s += m.g('skull', '<path d="M166,44 C166,20 234,20 234,44 C234,60 222,68 200,70 C178,68 166,60 166,44Z" stroke-width="2.2"/><circle cx="184" cy="42" r="10" stroke-width="1.8"/><circle cx="216" cy="42" r="10" stroke-width="1.8"/>');
    return { viewBox: '100 12 200 248', inner: s, has: { skull: 1, backbone: 1, ribs: 0, limbs: 1, girdles: 1 } };
  }

  /* ── Snake, seen from the side in an S-curve, head right ── */
  function snake(o) {
    const m = mk(o);
    const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60, x = 30 + t * 300, y = 120 + Math.sin(t * Math.PI * 2.2) * 40 * (0.4 + t * 0.6); pts.push([x, y]); }
    let ribs = '';
    for (let i = 4; i < 52; i += 1) {
      // ribs curve down and back towards the belly; from the side only the near-side ribs show
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], a = Math.atan2(y2 - y1, x2 - x1);
      let nx = -Math.sin(a), ny = Math.cos(a); if (ny < 0) { nx = -nx; ny = -ny; }
      const bx = -Math.cos(a), by = -Math.sin(a);
      ribs += `M${(x1 + nx * 2.5).toFixed(1)},${(y1 + ny * 2.5).toFixed(1)} Q${(x1 + nx * 9 + bx * 2).toFixed(1)},${(y1 + ny * 9 + by * 2).toFixed(1)} ${(x1 + nx * 13 + bx * 6).toFixed(1)},${(y1 + ny * 13 + by * 6).toFixed(1)} `;
    }
    let s = m.g('ribs', `<path d="${ribs}" stroke-width="1.3"/>`);
    s += m.g('backbone', vert(pts, 4.6, (i) => i < 6 ? 2.5 + i * 0.6 : 6, 3.6, m.fillOf('backbone')));
    const [hx, hy] = pts[60];
    s += m.g('skull', `<path d="M${hx - 2},${hy - 9} C${hx + 14},${hy - 14} ${hx + 30},${hy - 8} ${hx + 34},${hy} C${hx + 30},${hy + 3} ${hx + 14},${hy + 4} ${hx - 2},${hy + 2}Z" stroke-width="2"/><path d="M${hx},${hy + 4} L${hx + 30},${hy + 6}" stroke-width="1.8"/><circle cx="${hx + 16}" cy="${hy - 5}" r="3.4" stroke-width="1.4"/>`);
    return { viewBox: '10 50 380 150', inner: s, has: { skull: 1, backbone: 1, ribs: 1, limbs: 0, girdles: 0 } };
  }

  /* ── Bony fish, side view, head right ── */
  function fish(o) {
    const m = mk(o);
    let s = '<path d="M362,96 C340,58 300,56 250,62 C190,68 120,70 70,90 L30,62 L40,96 L30,130 L70,102 C120,122 190,126 250,130 C300,134 340,132 362,96Z" fill="rgba(148,163,184,.10)" stroke="rgba(148,163,184,.35)" stroke-width="1.2"/>';
    const fins = '<path d="M250,62 L232,30 M240,63 L220,32 M230,64 L210,36 M220,65 L200,40 M210,66 L192,44" stroke-width="1.4"/>' +
      '<path d="M40,96 L30,62 M40,96 L26,78 M40,96 L22,96 M40,96 L26,114 M40,96 L30,130" stroke-width="1.4"/>' +
      '<path d="M282,112 L262,136 M286,114 L270,140 M290,114 L280,142" stroke-width="1.6"/>' +
      '<path d="M210,126 L196,150 M216,127 L206,152" stroke-width="1.4"/><path d="M150,122 L136,146 M156,122 L146,148 M162,122 L156,148" stroke-width="1.4"/>';
    s += m.g('limbs', fins);
    const ribs = Array.from({ length: 12 }, (_, i) => { const x = 280 - i * 10; return `M${x},98 C${x - 3},110 ${x - 7},120 ${x - 12},${128 - i * .6}`; }).join(' ');
    s += m.g('ribs', `<path d="${ribs}" stroke-width="1.4"/>`);
    let spines = ''; for (let x = 290; x > 60; x -= 9) spines += `M${x},92 L${x - 6},${78 + (x < 120 ? 6 : 0)} `;
    s += m.g('backbone', vert([[296, 96], [180, 96], [100, 95], [50, 96]], 6, (i) => i < 2 ? 7 : 5, 4.6, m.fillOf('backbone')) + `<path d="${spines}" stroke-width="1"/>`);
    s += m.g('skull', '<path d="M300,70 C322,62 348,72 360,96 C348,118 322,128 300,122 C292,104 292,88 300,70Z" stroke-width="2.2"/><circle cx="330" cy="86" r="7" stroke-width="1.8"/><path d="M304,74 C296,92 296,108 304,120" stroke-width="2"/>');
    return { viewBox: '10 20 370 140', inner: s, has: { skull: 1, backbone: 1, ribs: 1, limbs: 1, girdles: 0 } };
  }

  const MAP = { human, dog, bird, frog, snake, fish };
  window.MLVert = {
    animals: Object.keys(MAP), parts: PARTS,
    svg: (a, opts) => (MAP[a] || human)(opts || {})
  };
})();
