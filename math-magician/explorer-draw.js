/* The drawings of the small "Try it" explorers in Grades 8 and 9 (used by the English and the Afrikaans lesson).
   Each function fills an <svg>. On a phone the drawing gets a smaller frame, so that the letters stay readable. */
window.MMDraw = (() => {
  const small = () => window.innerWidth < 600, af = () => typeof currentLang !== 'undefined' && currentLang === 'af';
  const N = v => String(+(+v).toFixed(2)).replace('-', '−').replace('.', ','), F = v => (+v).toFixed(1);
  const BLUE = '#a5b4fc', GOLD = '#fbbf24', GREEN = '#6ee7b7', PINK = '#f472b6', TEXT = 'rgba(221,225,240,0.85)', AXIS = 'rgba(221,225,240,0.60)', GRID = 'rgba(221,225,240,0.13)';
  const line = (x1, y1, x2, y2, c, w, dash) => `<line x1="${F(x1)}" y1="${F(y1)}" x2="${F(x2)}" y2="${F(y2)}" stroke="${c}" stroke-width="${w || 1}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const text = (x, y, t, c, s, a, bold) => `<text x="${F(x)}" y="${F(y)}" font-size="${s || 13}" text-anchor="${a || 'middle'}" fill="${c || TEXT}" font-family="JetBrains Mono,monospace"${bold ? ' font-weight="700"' : ''}>${t}</text>`;
  const dot = (x, y, r, c) => `<circle cx="${F(x)}" cy="${F(y)}" r="${r}" fill="${c}"/>`;
  const poly = (pts, fill, stroke) => `<polygon points="${pts.map(p => F(p[0]) + ',' + F(p[1])).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>`;
  const wide = t => String(t).length * 7.9; // the width of a label at size 13
  const put = (svg, W, H, h) => { svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = h; };
  const step = (range, n) => { const raw = range / n, p = Math.pow(10, Math.floor(Math.log10(raw))); return [1, 2, 5, 10].find(k => k * p >= raw - 1e-9) * p; };
  const ticks = (lo, hi, st) => { const out = []; for (let i = Math.ceil(lo / st - 1e-9); i * st <= hi + 1e-9; i++) out.push(+(i * st).toFixed(6)); return out; };

  /* An angle from 0° to 360°, turned anticlockwise from the horizontal arm. */
  function angle(svg, deg) {
    const d = Math.max(0, Math.min(360, deg)), cx = 140, cy = 120, at = (r, t) => [cx + r * Math.cos(t * Math.PI / 180), cy - r * Math.sin(t * Math.PI / 180)];
    const [fill, col] = d <= 90 ? ['rgba(99,102,241,0.35)', BLUE] : d <= 180 ? ['rgba(245,158,11,0.30)', GOLD] : ['rgba(239,68,68,0.28)', '#fca5a5'], r = 46;
    let h = '';
    if (d === 360) h += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${col}" stroke-width="1.8"/>`;
    else if (d === 90) h += `<rect x="${cx}" y="${cy - 26}" width="26" height="26" fill="${fill}" stroke="${col}" stroke-width="1.8"/>`;
    else if (d > 0) { const [ex, ey] = at(r, d); h += `<path d="M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 ${d > 180 ? 1 : 0} 0 ${F(ex)} ${F(ey)} Z" fill="${fill}"/><path d="M ${cx + r} ${cy} A ${r} ${r} 0 ${d > 180 ? 1 : 0} 0 ${F(ex)} ${F(ey)}" fill="none" stroke="${col}" stroke-width="1.8"/>`; }
    const [ax, ay] = at(110, d), [tx, ty] = at(d < 40 ? 134 : 72, d / 2);
    put(svg, 300, 240, h + line(cx, cy, cx + 110, cy, TEXT, 2) + line(cx, cy, ax, ay, TEXT, 2) + dot(cx, cy, 3.5, TEXT) + text(tx, ty + 6, N(deg) + '°', '#fcd34d', 17, 0, 1));
  }

  /* Two triangles with sides a, b, c and ka, kb, kc, both drawn to the same scale. */
  function similar(svg, a, b, c, k) {
    const s = small(), W = s ? 340 : 440, H = s ? 230 : 280, x = (a * a + b * b - c * c) / (2 * a), y2 = b * b - x * x;
    if (y2 <= 1e-9) return put(svg, W, H, text(W / 2, H / 2, af() ? 'Hierdie sye kan nie ’n driehoek vorm nie.' : 'These sides cannot make a triangle.', '#fca5a5', 12));
    const y = Math.sqrt(y2), x0 = Math.min(0, x), w = Math.max(a, x) - x0, right = Math.abs(x) < 1e-6 * a, base = H - 52, pad = 36;
    const u = Math.min((W - pad * 4) / (w * (1 + k)), (base - 40) / (y * Math.max(1, k)));
    const tri = (left, m, L, fill, col, lab, name) => {
      const A = [left - x0 * u * m, base], B = [A[0] + a * u * m, base], C = [A[0] + x * u * m, base - y * u * m], q = Math.min(11, y * u * m * 0.3, a * u * m * 0.3);
      const side = (P, Q, t, o) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], n = Math.hypot(dx, dy), nx = -dy / n * o, ny = dx / n * o; return text((P[0] + Q[0]) / 2 + nx * 9, (P[1] + Q[1]) / 2 + ny * 9 + 4, t, lab, 13, nx > 0.2 ? 'start' : nx < -0.2 ? 'end' : 'middle'); };
      return poly([A, B, C], fill, col) + (right ? `<rect x="${F(A[0])}" y="${F(base - q)}" width="${F(q)}" height="${F(q)}" fill="none" stroke="${col}" stroke-width="1.2"/>` : '')
        + text((A[0] + B[0]) / 2, base + 18, L[0], lab) + side(A, C, L[1], -1) + side(B, C, L[2], 1) + text((A[0] + B[0]) / 2, base + 40, name, col, 14, 0, 1);
    };
    const used = w * u * (1 + k) + pad * 4, l1 = (W - used) / 2 + pad, l2 = l1 + w * u + pad * 2, f = v => N(+(+v).toPrecision(4));
    put(svg, W, H, text(W / 2, 20, 'k = ' + f(k), GREEN, 15, 0, 1) + tri(l1, 1, [f(a), f(b), f(c)], 'rgba(99,102,241,0.15)', '#818cf8', BLUE, '△ABC') + tri(l2, k, [f(a * k), f(b * k), f(c * k)], 'rgba(245,158,11,0.12)', GOLD, '#fcd34d', '△DEF'));
  }

  /* A point P and its image P' on a grid that always has room for both. mirror: 'x', 'y', 'yx' (y = x), 'y-x' (y = −x) or nothing. */
  function plane(svg, P, I, mirror) {
    const W = small() ? 340 : 440, c = W / 2, far = Math.max(5, Math.ceil(Math.max(...P.concat(I).map(Math.abs)))), R = far + Math.max(1.6, far * 0.12), u = c / R, st = Math.max(1, step(2 * R, small() ? 13 : 17)), X = v => c + v * u, Y = v => c - v * u;
    let h = '';
    ticks(-R, R, st).forEach(v => { if (Math.abs(v) > R - 0.3 * st) return; h += line(X(v), 0, X(v), W, GRID) + line(0, Y(v), W, Y(v), GRID); });
    h += line(0, c, W, c, AXIS, 1.3) + line(c, 0, c, W, AXIS, 1.3);
    ticks(-R, R, st).forEach(v => { if (!v || Math.abs(v) > R - 0.3 * st) return; h += line(X(v), c - 3, X(v), c + 3, AXIS) + line(c - 3, Y(v), c + 3, Y(v), AXIS) + text(X(v), c + 16, N(v), AXIS, 11) + text(c - 7, Y(v) + 4, N(v), AXIS, 11, 'end'); });
    h += text(W - 7, c - 8, 'x', TEXT, 14) + text(c + 11, 16, 'y', TEXT, 14);
    if (mirror === 'x') h += line(0, c, W, c, PINK, 2, '6,4');
    if (mirror === 'y') h += line(c, 0, c, W, PINK, 2, '6,4');
    if (mirror === 'yx') h += line(0, W, W, 0, PINK, 2, '6,4') + (Math.max(P[0] + P[1], I[0] + I[1]) > R ? text(44, W - 14, 'y = x', PINK, 13, 'start') : text(W - 44, 20, 'y = x', PINK, 13, 'end'));
    if (mirror === 'y-x') h += line(0, 0, W, W, PINK, 2, '6,4') + (Math.max(P[1] - P[0], I[1] - I[0]) > R ? text(W - 44, W - 14, 'y = −x', PINK, 13, 'end') : text(44, 20, 'y = −x', PINK, 13, 'start'));
    const p = [X(P[0]), Y(P[1])], q = [X(I[0]), Y(I[1])], same = p[0] === q[0] && p[1] === q[1], pUp = p[1] <= q[1];
    h += line(p[0], p[1], q[0], q[1], 'rgba(245,158,11,0.70)', 1.4, '4,4');
    // the upper point has its name above it, the lower one below it, on its outer side; each name keeps clear of the edge
    const mark = (o, v, t, col, up, left) => { const L = `${t}(${N(v[0])} ; ${N(v[1])})`, w = wide(L), end = left ? o[0] - 10 - w > 2 : o[0] + 10 + w > W - 2, y0 = o[1] + (up ? -10 : 20), y = y0 < 14 ? o[1] + 20 : y0 > W - 4 ? o[1] - 10 : y0, x = end ? o[0] - 9 : o[0] + 9; return `<rect x="${F(end ? x - w - 2 : x - 2)}" y="${F(y - 12)}" width="${F(w + 4)}" height="16" rx="3" fill="rgba(10,15,30,0.85)"/>` + dot(o[0], o[1], 6, col) + text(x, y, L, col, 13, end ? 'end' : 'start', 1); };
    put(svg, W, W, h + mark(p, P, 'P', GOLD, pUp, p[0] < q[0]) + mark(q, I, 'P′', GREEN, !pUp, q[0] < p[0]));
  }

  /* A number line with named dots; names that would touch move up a row. pts: [{ v, t, c }] */
  function numberLine(svg, lo, hi, pts) {
    const W = small() ? 340 : 660, a = 22, b = W - 22, st = Math.max(1, step(hi - lo, small() ? 7 : 14)), X = v => a + (v - lo) / (hi - lo) * (b - a), rows = [];
    const L = pts.map(p => ({ ...p, x: X(p.v), w: wide(p.t) / 2 + 4 })).sort((p, q) => p.x - q.x);
    L.forEach(p => { p.at = Math.min(Math.max(p.x, p.w), W - p.w); p.row = 0; while (rows[p.row] !== undefined && rows[p.row] > p.at - p.w) p.row++; rows[p.row] = p.at + p.w; });
    const y = 20 + rows.length * 17, minor = st > 1 && hi - lo <= 40 ? 1 : st;
    let h = line(6, y, W - 6, y, AXIS, 1.6) + `<polygon points="${W},${y} ${W - 9},${y - 5} ${W - 9},${y + 5}" fill="${AXIS}"/>`;
    ticks(lo, hi, minor).forEach(v => { h += line(X(v), y - 5, X(v), y + 5, AXIS); });
    ticks(lo, hi, st).forEach(v => { h += text(X(v), y + 26, N(v), TEXT, 12); });
    L.forEach(p => { if (p.row) h += line(p.x, y - 8, p.x, y - 13 - p.row * 17 + 3, p.c, 0.8); });
    L.forEach(p => { h += dot(p.x, y, 6.5, p.c) + text(p.at, y - 13 - p.row * 17, p.t, p.c, 13, 0, 1); });
    put(svg, W, y + 36, h);
  }

  /* A pattern of dots, one column for each position; every term up to 200 is shown in full, in rows of 5 (or 10). */
  function pattern(svg, terms) {
    const W = small() ? 340 : 640, cw = W / terms.length, max = Math.min(200, Math.max(1, ...terms)), per = max > 50 ? 10 : 5;
    const gap = Math.min(13, (cw - 10) / per, 150 / Math.ceil(max / per)), r = gap * 0.4, H = 52 + Math.ceil(max / per) * gap;
    let h = '';
    terms.forEach((n, i) => {
      const cx = (i + 0.5) * cw;
      h += text(cx, 17, 'n = ' + (i + 1), '#fbbf24', cw < 55 ? 9.5 : 12, 0, 1) + text(cx, 35, N(n) + (n > 200 ? ' …' : ''), TEXT, 13);
      for (let k = 0; k < Math.min(n, 200); k++) h += dot(cx + (k % per - (Math.min(n, per) - 1) / 2) * gap, H - 8 - Math.floor(k / per) * gap, F(r), '#818cf8');
    });
    put(svg, W, H, h);
  }

  function polygon(svg, n) {
    const c = 130, r = 105, pts = [...Array(n)].map((_, i) => { const a = 2 * Math.PI * i / n - Math.PI / 2 + (n % 2 ? 0 : Math.PI / n); return [c + r * Math.cos(a), c + r * Math.sin(a)]; });
    put(svg, 260, 260, poly(pts, 'rgba(99,102,241,0.18)', '#818cf8') + pts.map(p => dot(p[0], p[1], 4.5, GOLD)).join(''));
  }

  const frame = (W, H, L, B, xName, yName) => line(L, 14, L, B, AXIS, 1.4) + line(L, B, W - 12, B, AXIS, 1.4) + text((L + W - 12) / 2, H - 6, xName, TEXT, 13) + `<g transform="rotate(-90 13 ${B / 2})">${text(13, B / 2 + 4, yName, TEXT, 13)}</g>`;

  /* The bars of a histogram touch. */
  function histogram(svg, freq) {
    const W = small() ? 340 : 600, H = small() ? 240 : 290, L = 52, B = H - 28, max = Math.max(...freq, 1), st = step(max, 6), top = Math.ceil(max / st - 1e-9) * st, Y = v => B - v / top * (B - 36), bw = (W - 24 - L) / freq.length;
    let h = '';
    ticks(0, top, st).forEach(v => { h += line(L, Y(v), W - 12, Y(v), GRID) + text(L - 7, Y(v) + 4, N(v), TEXT, 12, 'end'); });
    freq.forEach((f, i) => { if (f < 0) return; h += `<rect x="${F(L + i * bw)}" y="${F(Y(f))}" width="${F(bw)}" height="${F(B - Y(f))}" fill="rgba(99,102,241,0.75)" stroke="#c7d2fe" stroke-width="1.5"/>` + text(L + (i + 0.5) * bw, Y(f) - 7, N(f), GOLD, 13, 0, 1); });
    put(svg, W, H, h + frame(W, H, L, B, af() ? 'Klasse' : 'Classes', af() ? 'Frekwensie' : 'Frequency'));
  }

  function scatter(svg, pts) {
    const W = small() ? 340 : 600, H = small() ? 250 : 310, L = 56, B = H - 44;
    const ax = (vals, n) => { let lo = Math.min(...vals), hi = Math.max(...vals); if (lo === hi) { lo -= 1; hi += 1; } if (lo > 0 && lo < (hi - lo)) lo = 0; const st = step(hi - lo, n); return [Math.floor(lo / st) * st, Math.ceil(hi / st + 0.01) * st, st]; };
    const [x0, x1, sx] = ax(pts.map(p => p[0]), small() ? 5 : 8), [y0, y1, sy] = ax(pts.map(p => p[1]), 6), X = v => L + (v - x0) / (x1 - x0) * (W - 20 - L), Y = v => B - (v - y0) / (y1 - y0) * (B - 20);
    let h = '';
    ticks(x0, x1, sx).forEach(v => { h += line(X(v), 20, X(v), B, GRID) + text(X(v), B + 17, N(v), TEXT, 12); });
    ticks(y0, y1, sy).forEach(v => { h += line(L, Y(v), W - 20, Y(v), GRID) + text(L - 7, Y(v) + 4, N(v), TEXT, 12, 'end'); });
    put(svg, W, H, h + frame(W, H, L, B, 'x', 'y') + pts.map(p => dot(X(p[0]), Y(p[1]), 5.5, GOLD)).join(''));
  }

  /* y = a(x − p)² + q with its turning point and intercepts; the axes grow when the turning point lies far out. */
  function parabola(svg, a, p, q, roots) {
    const W = small() ? 340 : 440, H = small() ? 270 : 340, Rx = Math.max(small() ? 5 : 6, Math.abs(p) + 3), Ry = Math.max(6, Math.abs(q) + 2), X = v => W / 2 + v / Rx * W / 2, Y = v => H / 2 - v / Ry * H / 2, f = x => a * (x - p) * (x - p) + q;
    const sx = Math.max(1, step(2 * Rx, 14)), sy = Math.max(1, step(2 * Ry, small() ? 9 : 12));
    let h = '', run = [], d = '';
    ticks(-Rx, Rx, sx).forEach(v => { h += line(X(v), 0, X(v), H, GRID); if (v && X(v) > 12 && X(v) < W - 22) h += line(X(v), H / 2 - 3, X(v), H / 2 + 3, AXIS) + text(X(v), H / 2 + 16, N(v), AXIS, 11); });
    ticks(-Ry, Ry, sy).forEach(v => { h += line(0, Y(v), W, Y(v), GRID); if (v && Y(v) > 18 && Y(v) < H - 8) h += line(W / 2 - 3, Y(v), W / 2 + 3, Y(v), AXIS) + text(W / 2 - 7, Y(v) + 4, N(v), AXIS, 11, 'end'); });
    h += line(0, H / 2, W, H / 2, AXIS, 1.3) + line(W / 2, 0, W / 2, H, AXIS, 1.3) + text(W - 8, H / 2 - 8, 'x', TEXT, 14) + text(W / 2 + 11, 16, 'y', TEXT, 14);
    if (p) h += line(X(p), 0, X(p), H, 'rgba(165,180,252,0.55)', 1.2, '5,4');
    for (let i = 0; i <= W; i += 2) { const y = Y(f((i - W / 2) / (W / 2) * Rx)); if (y > -40 && y < H + 40) { d += (run.length ? 'L' : 'M') + i + ' ' + F(y); run.push(1); } else run = []; }
    h += `<path d="${d}" fill="none" stroke="#818cf8" stroke-width="2.6"/>`;
    const mark = (x, y, r, c) => Math.abs(x) <= Rx && Math.abs(y) <= Ry ? dot(X(x), Y(y), r, c) : '';
    put(svg, W, H, h + mark(0, f(0), 5, GREEN) + roots.map(x => mark(x, 0, 5, '#f59e0b')).join('') + mark(p, q, 6, '#fcd34d'));
  }

  return { angle, similar, plane, numberLine, pattern, polygon, histogram, scatter, parabola, round: N, equals: v => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-9 ? '= ' : '≈ ') + N(v) };
})();
