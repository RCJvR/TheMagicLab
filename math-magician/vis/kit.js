/* Math Magician — "See it" visuals: the kit.
 *
 * A visual is registered with MMVis.add(id, { t:[en,af], h:[en,af], b(K, o) }).
 * b() adds controls (K.sl slider, K.seg buttons, K.btn), one drawing stage
 * (K.stage) and calls K.go(draw). draw() runs after every change and sets the
 * drawing (K.set) and the words below it (K.out).
 * map.js says which lesson shows which visual; ../lesson-explore.js mounts it.
 * The look (.g8-sim) comes from ../gr8/sims.js, shared with the Grade 8-9 sims. */
(function () {
  'use strict';
  const REG = {};
  const C = { w: '#e2e8f0', m: '#94a3b8', g: '#9ed43c', y: '#fcd34d', b: '#a5b4fc', p: '#f472b6', s: '#38bdf8', o: '#fb923c', d: 'rgba(148,163,184,0.18)', bg: '#0d1016' };
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function kit(root, U) {
    const K = { U, C, v: {}, af: U.af, L: (e, a) => (U.af ? a : e) };
    const ctl = document.createElement('div'), st = document.createElement('div'), out = document.createElement('div');
    st.className = 'g8-stage'; out.className = 'g8-out'; out.setAttribute('aria-live', 'polite');
    root.append(ctl, st, out);
    let row = null, drawFn = () => {}, svg, bg, hg, hs = [];
    K.redraw = () => { drawFn(); hs.forEach(h => { const [x, y] = h.get(), on = !h.on || h.on(); h.el.setAttribute('cx', x); h.el.setAttribute('cy', y); h.el.style.display = on ? '' : 'none'; }); };
    K.f = (n, dp) => U.fmt(Math.abs(n) < 1e-9 ? 0 : +(+n).toFixed(dp == null ? 2 : dp));
    K.pt = (x, y, dp) => '(' + K.f(x, dp) + '; ' + K.f(y, dp) + ')';
    K.row = () => { row = document.createElement('div'); row.className = 'g8-row'; ctl.append(row); return row; };
    const put = el => { (row || K.row()).append(el); return el; };
    // slider: K.v[key] holds the value
    K.sl = (key, label, min, max, step, val, unit) => {
      const el = document.createElement('label');
      el.innerHTML = `<span></span><input class="g8-range" type="range" min="${min}" max="${max}" step="${step}" value="${val}"><span class="g8-val"></span>`;
      const [nm, inp, num] = el.children;
      const show = () => { K.v[key] = +inp.value; num.textContent = U.fmt(+inp.value) + (unit || ''); };
      nm.innerHTML = label; show();
      inp.addEventListener('input', () => { show(); K.redraw(); });
      put(el);
      return { el, set(x) { inp.value = x; show(); }, name(t) { nm.innerHTML = t; }, range(a, b) { inp.min = a; inp.max = b; show(); }, on(b) { el.style.display = b ? '' : 'none'; } };
    };
    // a set of choices, one pressed
    K.seg = (key, opts, val, after) => {
      const box = document.createElement('span'); box.style.cssText = 'display:inline-flex;flex-wrap:wrap;gap:6px';
      K.v[key] = val == null ? opts[0][0] : val;
      const bs = opts.map(([v, name]) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'g8-btn ghost'; b.innerHTML = name;
        b.onclick = () => { pick(v); K.redraw(); }; b._v = v; box.append(b); return b;
      });
      const pick = v => { K.v[key] = v; bs.forEach(b => b.setAttribute('aria-pressed', b._v === v)); if (after) after(v); };
      bs.forEach(b => b.setAttribute('aria-pressed', b._v === K.v[key]));
      put(box);
      return { el: box, set: pick, on(b) { box.style.display = b ? '' : 'none'; } };
    };
    K.btn = (label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'g8-btn'; b.innerHTML = label; b.onclick = fn; put(b); return b; };
    K.input = (label, val, fn) => {
      const el = document.createElement('label'); el.innerHTML = `<span>${label}</span><input class="g8-in wide" value="${val}" style="width:min(300px,62vw)">`;
      el.lastChild.addEventListener('input', () => fn(el.lastChild.value)); put(el); return el.lastChild;
    };
    K.stage = (w, h, name) => {
      K.W = w; K.H = h;
      st.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}" style="max-width:${w}px;touch-action:pan-y"><g></g><g></g></svg>`;
      svg = K.svg = st.firstChild; [bg, hg] = svg.children;
    };
    K.set = html => { bg.innerHTML = html; };
    K.out = html => { out.innerHTML = html; };
    K.xy = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; };
    // a point the learner can drag, or move with the arrow keys
    K.drag = (get, set, col, name, on) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      el.setAttribute('r', 9); el.setAttribute('fill', col || C.y); el.setAttribute('stroke', C.bg); el.setAttribute('stroke-width', 2);
      el.setAttribute('tabindex', 0); el.setAttribute('role', 'button'); el.setAttribute('aria-label', name || K.L('Drag this point', 'Sleep hierdie punt'));
      el.style.cssText = 'cursor:grab;touch-action:none';
      const move = (x, y) => { set(Math.max(4, Math.min(K.W - 4, x)), Math.max(4, Math.min(K.H - 4, y))); K.redraw(); };
      el.addEventListener('pointerdown', e => {
        e.preventDefault(); el.setPointerCapture(e.pointerId);
        const mv = ev => move(...K.xy(ev)), up = () => { el.removeEventListener('pointermove', mv); };
        el.addEventListener('pointermove', mv);
        el.addEventListener('pointerup', up, { once: true }); el.addEventListener('pointercancel', up, { once: true });
      });
      el.addEventListener('keydown', e => {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
        e.preventDefault(); const [x, y] = get(), s = K.keyStep || 8; move(x + d[0] * s, y + d[1] * s);
      });
      hg.append(el); hs.push({ el, get, on });
    };
    K.anim = (ms, fn, done) => {
      if (calm()) { fn(1); if (done) done(); return; }
      const t0 = performance.now(), run = K._run = {};
      const tick = t => { if (K._run !== run || !root.isConnected) return; const u = Math.min(1, (t - t0) / ms); fn(u); if (u < 1) requestAnimationFrame(tick); else if (done) done(); };
      requestAnimationFrame(tick);
    };
    K.go = fn => { drawFn = fn; K.redraw(); };

    // ── drawing ──
    const n1 = v => Math.round(v * 100) / 100;
    K.ln = (a, b, col, w, x) => U.line(n1(a[0]), n1(a[1]), n1(b[0]), n1(b[1]), col, w, 'stroke-linecap="round" ' + (x || ''));
    K.dash = (a, b, col, w) => K.ln(a, b, col || C.m, w || 1.5, 'stroke-dasharray="5 5"');
    K.tx = (x, y, s, col, size, anc) => U.text(n1(x), n1(y), s, col, size || 15, anc, 'font-weight="600"');
    // text with a dark halo, for labels that lie on lines; kept inside the stage,
    // and left out when its point is far outside
    K.tag = (x, y, s, col, size, anc) => {
      size = size || 15; const w = String(s).replace(/<[^>]*>/g, '').length * size * 0.56, l = anc === 'start' ? 0 : anc === 'end' ? w : w / 2;
      if (x < -30 || x > K.W + 30 || y < -30 || y > K.H + 40) return '';
      x = Math.max(4 + l, Math.min(K.W - 4 - w + l, x)); y = Math.max(size, Math.min(K.H - 5, y));
      return tag(x, y, s, col, size, anc);
    };
    const tag = (x, y, s, col, size, anc) => U.text(n1(x), n1(y), s, col, size, anc, `font-weight="700" stroke="${C.bg}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"`);
    K.dot = (x, y, col, r) => U.circle(n1(x), n1(y), r || 4.5, col || C.y);
    K.poly = (p, fill, stroke, x) => U.poly(p.map(q => [n1(q[0]), n1(q[1])]), fill, stroke, 'stroke-linejoin="round" ' + (x || ''));
    K.path = (p, col, w, x) => `<polyline points="${p.map(q => n1(q[0]) + ',' + n1(q[1])).join(' ')}" fill="none" stroke="${col}" stroke-width="${w || 2.5}" stroke-linejoin="round" ${x || ''}/>`;
    K.rect = (x, y, w, h, fill, stroke, e) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" fill="${fill || 'none'}" stroke="${stroke || 'none'}" ${e || ''}/>`;
    K.ring = (x, y, r, col, w, fill) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill || 'none'}" stroke="${col}" stroke-width="${w || 2}"/>`;
    K.dir = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
    K.dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    K.mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    // the angle at v between a and b (screen points): arc, or a square for 90°
    K.ang = (a, v, b, r, col, label, fill) => {
      let s = K.dir(v, a), e = K.dir(v, b), d = e - s; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
      const P = (t, q) => [n1(v[0] + q * Math.cos(t)), n1(v[1] + q * Math.sin(t))], m = s + d / 2; let o = '';
      if (Math.abs(Math.abs(d) - Math.PI / 2) < 0.004) { const q = Math.min(r, 15) * 0.85, p1 = P(s, q), p3 = P(e, q), p2 = P(m, q * Math.SQRT2); o = K.path([p1, p2, p3], col, 2); }
      else { const p1 = P(s, r), p2 = P(e, r); o = `<path d="M${v[0]} ${v[1]}L${p1}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${p2}Z" fill="${fill || col}" fill-opacity="0.22" stroke="none"/><path d="M${p1}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${p2}" fill="none" stroke="${col}" stroke-width="2"/>`; }
      if (label) { const q = r + (Math.abs(d) < 0.5 ? 30 : 19), t = P(m, q); o += K.tag(t[0], t[1] + 5, label, col, 14); }
      return o;
    };
    // the length of a side, written on the outer side of the shape (away from point c)
    K.side = (a, b, s, c, col, off) => { const m = K.mid(a, b), t = K.dir(a, b) + Math.PI / 2; let nx = Math.cos(t), ny = Math.sin(t); if (c && nx * (c[0] - m[0]) + ny * (c[1] - m[1]) > 0) { nx = -nx; ny = -ny; } const q = off || 18; return K.tag(m[0] + nx * q, m[1] + ny * q + 5, s, col || C.w, 14); };
    K.angle = (a, v, b) => { let d = Math.abs(K.dir(v, a) - K.dir(v, b)); return (d > Math.PI ? 2 * Math.PI - d : d) * 180 / Math.PI; };
    // a coordinate plane: { X, Y, ix, iy, html, plot(fn), seg }
    K.plane = (x0, x1, y0, y1, o) => {
      o = o || {};
      const [a, b, c, d] = o.box || [34, 14, K.W - 14, K.H - 26]; // left, top, right, bottom
      const X = x => a + (x - x0) / (x1 - x0) * (c - a), Y = y => d - (y - y0) / (y1 - y0) * (d - b);
      const ix = p => x0 + (p - a) / (c - a) * (x1 - x0), iy = p => y0 + (d - p) / (d - b) * (y1 - y0);
      const nice = s => { const m = Math.pow(10, Math.floor(Math.log10(s))); return [1, 2, 5, 10].map(k => k * m).find(v => v >= s); };
      const sx = o.sx || nice((x1 - x0) / 10), sy = o.sy || nice((y1 - y0) / 8), id = 'c' + Math.random().toString(36).slice(2, 8);
      let h = `<clipPath id="${id}"><rect x="${a}" y="${b}" width="${c - a}" height="${d - b}"/></clipPath>`;
      const ax = Math.max(y0, Math.min(y1, 0)), ay = Math.max(x0, Math.min(x1, 0));
      for (let x = Math.ceil(x0 / sx - 1e-9) * sx; x <= x1 + 1e-9; x += sx) { h += K.ln([X(x), b], [X(x), d], C.d, 1); if (Math.abs(x) > 1e-9 || o.zero) h += K.tx(X(x), Math.min(d + 16, Y(ax) + 16), (o.fx || K.f)(x), C.m, 12); }
      for (let y = Math.ceil(y0 / sy - 1e-9) * sy; y <= y1 + 1e-9; y += sy) { h += K.ln([a, Y(y)], [c, Y(y)], C.d, 1); if (Math.abs(y) > 1e-9) h += K.tx(X(ay) - 6, Y(y) + 4, (o.fy || K.f)(y), C.m, 12, 'end'); }
      h += K.ln([a, Y(ax)], [c, Y(ax)], C.m, 1.6) + K.ln([X(ay), b], [X(ay), d], C.m, 1.6);
      if (o.nx) h += K.tag(c - 2, Y(ax) - 7, o.nx, C.m, 13, 'end'); if (o.ny) h += K.tag(X(ay) + 7, b + 11, o.ny, C.m, 13, 'start');
      const clip = s => `<g clip-path="url(#${id})">${s}</g>`;
      return { X, Y, ix, iy, html: h, clip, P: (x, y) => [X(x), Y(y)],
        plot(fn, col, w, from, to, extra) {
          const s = Math.max(x0, from == null ? x0 : from), e = Math.min(x1, to == null ? x1 : to), n = 300, H = y1 - y0; let segs = [], cur = [], last = null;
          for (let i = 0; i <= n; i++) { const x = s + (e - s) * i / n, y = fn(x); const bad = !isFinite(y) || (last != null && Math.abs(y - last) > H * 1.5 && y * last < 0);
            if (bad) { if (cur.length > 1) segs.push(cur); cur = []; } if (isFinite(y)) cur.push([X(x), Y(Math.max(y0 - H, Math.min(y1 + H, y)))]); last = isFinite(y) ? y : null; }
          if (cur.length > 1) segs.push(cur);
          return clip(segs.map(q => K.path(q, col, w || 2.6, extra)).join(''));
        } };
    };
    K.val = t => `<b>${t}</b>`;
    K.br = n => n < 0 ? '(' + K.f(n) + ')' : K.f(n);
    // "+ 3" / "− 3"
    K.sg = (n, dp) => (n < 0 ? '− ' : '+ ') + K.f(Math.abs(n), dp);
    // coefficient in front of a letter: 1 is left out
    K.co = n => n === 1 ? '' : n === -1 ? '−' : K.f(n);
    return K;
  }

  window.MMVis = {
    C, add(id, def) { REG[id] = def; }, has: id => !!REG[id],
    build(id, o, lang) {
      const def = REG[id]; if (!def) return null;
      const box = document.createElement('div'), sim = document.createElement('div');
      sim.className = 'g8-sim'; sim.dataset.sim = 'mmvis'; sim.dataset.vis = id; box.append(sim);
      const tx = i => ({ title: (o.t || def.t)[i], how: (o.h || def.h)[i] });
      MMSims8.add('mmvis', { en: tx(0), af: tx(1), build(root, L, U) { def.b(kit(root, U), o); } });
      MMSims8.mount(box, lang);
      sim.querySelector('h4').textContent = '👁 ' + tx(lang === 'af' ? 1 : 0).title;
      return sim;
    }
  };
})();
