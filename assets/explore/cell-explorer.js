/* Gr9 Cells — labelled plant and animal cells (textbook diagrams, as seen under a microscope, not to scale).
 * Plant cell: cell wall, cell membrane, large central vacuole (pushes the nucleus to the side), nucleus, chloroplasts,
 * mitochondria, cytoplasm. Animal cell: no wall, no chloroplasts, small vacuoles, nucleus near the centre.
 * Parts can be chosen on the drawing or from the list (keyboard friendly); the chosen part is drawn in the accent colour.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const T = {
    aria: { en: 'A labelled diagram of a plant cell or an animal cell', af: '\'n Benoemde diagram van \'n plantsel of \'n dieresel' },
    type: { en: 'Cell', af: 'Sel' }, plant: { en: 'Plant cell', af: 'Plantsel' }, animal: { en: 'Animal cell', af: 'Dieresel' },
    parts: { en: 'Parts of the cell', af: 'Dele van die sel' }, pick: { en: 'Choose a part on the drawing or in the list.', af: 'Kies \'n deel op die tekening of in die lys.' },
    only: { en: 'Only in plant cells', af: 'Slegs in plantselle' }, both: { en: 'In plant and animal cells', af: 'In plant- en dierselle' },
    ns: { en: 'not to scale', af: 'nie volgens skaal nie' },
  };
  const P = {
    wall: { n: { en: 'Cell wall', af: 'Selwand' }, plantOnly: true, d: { en: 'A rigid layer of cellulose outside the membrane. It supports the cell and gives it a fixed shape.', af: '\'n Stywe laag sellulose buite die membraan. Dit ondersteun die sel en gee dit \'n vaste vorm.' } },
    membrane: { n: { en: 'Cell membrane', af: 'Selmembraan' }, d: { en: 'A thin, flexible layer around the cytoplasm. It controls what enters and leaves the cell.', af: '\'n Dun, buigsame laag om die sitoplasma. Dit beheer wat die sel binnegaan en verlaat.' } },
    cyto: { n: { en: 'Cytoplasm', af: 'Sitoplasma' }, d: { en: 'Jelly-like fluid where many of the cell\'s chemical reactions take place.', af: 'Jellieagtige vloeistof waar baie van die sel se chemiese reaksies plaasvind.' } },
    nucleus: { n: { en: 'Nucleus', af: 'Kern' }, d: { en: 'Contains the genetic material (DNA) and controls the cell\'s activities.', af: 'Bevat die genetiese materiaal (DNS) en beheer die sel se aktiwiteite.' } },
    vacuole: { n: { en: 'Vacuole', af: 'Vakuool' }, d: { en: 'A sac of cell sap. In plant cells one large central vacuole keeps the cell firm; animal cells have only small ones.', af: '\'n Sakkie selsap. In plantselle hou een groot sentrale vakuool die sel ferm; dierselle het net klein vakuole.' } },
    chloro: { n: { en: 'Chloroplast', af: 'Chloroplas' }, plantOnly: true, d: { en: 'Contains green chlorophyll, which absorbs light energy for photosynthesis.', af: 'Bevat groen chlorofil, wat ligenergie vir fotosintese absorbeer.' } },
    mito: { n: { en: 'Mitochondrion', af: 'Mitochondrion' }, d: { en: 'Where cellular respiration releases energy from glucose.', af: 'Waar sellulêre respirasie energie uit glukose vrystel.' } },
  };
  const S = { type: 'plant', sel: null };
  const ui = MLX.layout(root, { height: (w) => w < 640 ? 360 : Math.max(380, Math.min(460, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.cv.el.classList.add('mlx-themed');
  const c1 = MLX.card(ui.side);
  MLX.seg(c1, { label: T.type, options: [['plant', T.plant], ['animal', T.animal]], value: S.type, onChange: (v) => { S.type = v; if (S.sel && P[S.sel].plantOnly && v === 'animal') S.sel = null; build(); update(); } });
  const c2 = MLX.card(ui.side, T.parts);
  const list = MLX.h('div', { class: 'mlx-seg', role: 'group', 'aria-label': L(T.parts) }); c2.appendChild(list);
  const info = MLX.h('p', { class: 'mlx-note', style: 'margin-top:12px' }); c2.appendChild(info);
  const btns = {};
  function build() {
    list.innerHTML = '';
    Object.keys(P).filter(k => S.type === 'plant' || !P[k].plantOnly).forEach(k => {
      const b = MLX.h('button', { type: 'button', 'aria-pressed': String(S.sel === k), text: L(P[k].n) });
      b.addEventListener('click', () => { S.sel = k; update(); });
      list.appendChild(b); btns[k] = b;
    });
  }
  build();
  MLX.onTheme(() => ui.cv.draw());

  // geometry is rebuilt each draw; each part keeps a Path2D for hit-testing
  let paths = {};
  ui.cv.el.addEventListener('click', (e) => {
    const r = ui.cv.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, ctx = ui.cv.ctx;
    const order = ['chloro', 'mito', 'nucleus', 'vacuole', 'wall', 'membrane', 'cyto'];
    // isPointInPath works in device pixels (the context is scaled by devicePixelRatio)
    const px = x * ui.cv.el.width / r.width, py = y * ui.cv.el.height / r.height;
    for (const k of order) if (paths[k] && paths[k].some(p => ctx.isPointInPath(p, px, py))) { S.sel = k; update(); return; }
  });

  function draw(ctx, W, H) {
    const c = MLX.colors(), A = MLX.art, acc = c.accent;
    ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    paths = {};
    const add = (k, p) => { (paths[k] = paths[k] || []).push(p); };
    const on = (k, p, w) => { if (S.sel !== k) return; ctx.lineWidth = w || 3; ctx.strokeStyle = acc; ctx.stroke(p); };
    const narrow = W < 640;
    const cx = narrow ? W * 0.33 : W * 0.42, cy = H * 0.5, cw = narrow ? W * 0.58 : Math.min(W * 0.52, H * 1.05), ch = H * (narrow ? 0.8 : 0.84), k = Math.min(cw, ch) / 300;
    const labels = [];
    const grad = (x, y, r, a, b) => { const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
    const ribo = (x0, y0, w, h, n) => { ctx.fillStyle = c.light ? 'rgba(90,70,60,0.55)' : 'rgba(255,240,220,0.4)'; for (let i = 0; i < n; i++) { const u = (i * 0.618034) % 1, v = (i * 0.754877) % 1; ctx.beginPath(); ctx.arc(x0 + u * w, y0 + v * h, 1.1, 0, 7); ctx.fill(); } };
    if (S.type === 'plant') {
      const x0 = cx - cw / 2, y0 = cy - ch / 2, wt = 9, box = (d, r) => { const p = new Path2D(), x = x0 + d, y = y0 + d, w = cw - 2 * d, h = ch - 2 * d; p.moveTo(x + r, y); p.arcTo(x + w, y, x + w, y + h, r); p.arcTo(x + w, y + h, x, y + h, r); p.arcTo(x, y + h, x, y, r); p.arcTo(x, y, x + w, y, r); p.closePath(); return p; };
      const wall = box(0, 20), inner = box(wt + 1, 13), cyt = box(wt + 4, 11);
      ctx.fillStyle = c.light ? '#8fb35c' : '#6f9145'; ctx.fill(wall); ctx.lineWidth = 2; ctx.strokeStyle = c.light ? '#55732f' : '#a9cc7c'; ctx.stroke(wall);
      const mid = box(wt * 0.5, 17); ctx.lineWidth = 1; ctx.strokeStyle = c.light ? 'rgba(255,255,255,0.5)' : 'rgba(20,30,10,0.45)'; ctx.stroke(mid);
      ctx.fillStyle = c.light ? '#c9824b' : '#e0a06a'; ctx.fill(inner);                                        // membrane, pressed against the wall
      ctx.fillStyle = grad(cx, cy, cw * 0.75, c.light ? '#f2f8e2' : '#2c3a22', c.light ? '#d8e8b9' : '#1b2716'); ctx.fill(cyt);
      const ring = (a, b) => { const p = new Path2D(); p.addPath(a); p.addPath(b); return p; };
      const wallHit = new Path2D(); wallHit.rect(x0 - 4, y0 - 4, cw + 8, ch + 8); wallHit.rect(x0 + 7, y0 + ch - 7, cw - 14, -(ch - 14)); add('wall', wallHit);
      const memHit = new Path2D(); memHit.rect(x0 + 6, y0 + 6, cw - 12, ch - 12); memHit.rect(x0 + 17, y0 + ch - 17, cw - 34, -(ch - 34)); add('membrane', memHit);
      add('cyto', cyt); void ring; on('cyto', cyt, 2); on('membrane', inner, 3); on('wall', wall, 4);
      ribo(x0 + 20, y0 + 20, cw - 40, ch - 40, 170);
      // large central vacuole, slightly irregular
      const vx = cx + cw * 0.07, vy = cy + ch * 0.03, vac = new Path2D();
      for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, q = Math.pow(Math.pow(Math.abs(Math.cos(a)), 3) + Math.pow(Math.abs(Math.sin(a)), 3), -1 / 3) * (1 + 0.025 * Math.sin(3 * a + 1)), x = vx + Math.cos(a) * q * cw * 0.285, y = vy + Math.sin(a) * q * ch * 0.3; i ? vac.lineTo(x, y) : vac.moveTo(x, y); } vac.closePath();
      ctx.fillStyle = grad(vx, vy, cw * 0.42, c.light ? '#e6f4fd' : '#2f5f80', c.light ? '#a9d3ee' : '#1b3d57'); ctx.fill(vac); ctx.lineWidth = 2; ctx.strokeStyle = c.light ? '#4d93bd' : '#7fbfe3'; ctx.stroke(vac); on('vacuole', vac); add('vacuole', vac);
      nucleus(ctx, c, x0 + cw * 0.17, y0 + ch * 0.23, 34 * k, add, on);
      [[0.085, 0.63, 1.5], [0.19, 0.91, 0.12], [0.47, 0.105, -0.06], [0.76, 0.105, 0.08], [0.925, 0.4, 1.62], [0.925, 0.75, 1.5], [0.5, 0.925, -0.05]].forEach(([u, v, a]) => chloro(ctx, c, x0 + u * cw, y0 + v * ch, a, k, add, on));
      [[0.325, 0.12, 0.25], [0.085, 0.43, 1.35], [0.76, 0.925, -0.1]].forEach(([u, v, a]) => mito(ctx, c, x0 + u * cw, y0 + v * ch, a, k * 0.85, add, on));
      labels.push(['wall', x0 + cw - 3, y0 + ch * 0.07], ['membrane', x0 + cw - wt - 3, y0 + ch * 0.2], ['chloro', x0 + 0.925 * cw, y0 + 0.4 * ch], ['vacuole', vx + cw * 0.18, cy], ['mito', x0 + 0.76 * cw, y0 + 0.925 * ch],
        ['nucleus', x0 + cw * 0.2, y0 + ch * 0.26], ['cyto', x0 + cw * 0.2, y0 + ch * 0.8]);
    } else {
      const shape = new Path2D(), edge = (f) => { const p = new Path2D(); for (let i = 0; i <= 90; i++) { const a = i / 90 * 2 * Math.PI, rr = f * (1 + 0.045 * Math.sin(3 * a + 0.6) + 0.03 * Math.cos(5 * a)), x = cx + Math.cos(a) * cw * 0.5 * rr, y = cy + Math.sin(a) * ch * 0.47 * rr; i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); return p; };
      shape.addPath(edge(1));
      ctx.fillStyle = grad(cx, cy, cw * 0.6, c.light ? '#fdeee6' : '#4a2c31', c.light ? '#f3c9ba' : '#2c191d'); ctx.fill(shape);
      ctx.lineWidth = 4.5; ctx.strokeStyle = c.light ? '#c9824b' : '#e0a06a'; ctx.stroke(shape); ctx.lineWidth = 1; ctx.strokeStyle = c.light ? '#fbe3cf' : '#5a3a26'; ctx.stroke(shape);
      on('cyto', shape, 2); on('membrane', shape, 5);
      const hole = edge(0.93), mem = new Path2D(); mem.addPath(edge(1.05)); add('cyto', hole); add('membrane', mem);
      ribo(cx - cw * 0.34, cy - ch * 0.32, cw * 0.68, ch * 0.64, 170);
      nucleus(ctx, c, cx - cw * 0.02, cy, 46 * k, add, on);
      [[-0.27, -0.2, 13], [0.27, 0.2, 15], [0.13, -0.32, 11]].forEach(([u, v, r]) => { const vv = new Path2D(), x = cx + u * cw, y = cy + v * ch; vv.ellipse(x, y, r * k, r * 0.85 * k, 0.3, 0, 7); ctx.fillStyle = grad(x, y, r * k, c.light ? '#e6f4fd' : '#3a6d90', c.light ? '#a9d3ee' : '#1f4560'); ctx.fill(vv); ctx.lineWidth = 1.5; ctx.strokeStyle = c.light ? '#4d93bd' : '#7fbfe3'; ctx.stroke(vv); on('vacuole', vv); add('vacuole', vv); });
      [[-0.32, 0.1, 0.9], [0.32, -0.1, -0.7], [-0.09, 0.33, 0.15], [-0.08, -0.33, -0.2], [0.14, 0.27, -0.5]].forEach(([u, v, a]) => mito(ctx, c, cx + u * cw, cy + v * ch, a, k, add, on));
      labels.push(['membrane', cx + cw * 0.485, cy - ch * 0.12], ['nucleus', cx + 24 * k, cy + 10 * k], ['mito', cx + 0.32 * cw, cy - 0.09 * ch], ['vacuole', cx + 0.27 * cw, cy + 0.2 * ch], ['cyto', cx + 0.24 * cw, cy - 0.24 * ch]);
    }
    // labels in a column on the right, in the same top-to-bottom order as the parts, so leader lines don't cross
    const lx = cx + cw / 2 + (narrow ? 22 : 40);
    labels.sort((a, b) => a[2] - b[2]);
    labels.forEach(([q, px, py], i) => {
      const ly = 34 + i * ((H - 60) / Math.max(1, labels.length - 1)), sel = S.sel === q;
      const run = () => { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lx - 8, ly); ctx.stroke(); };
      ctx.strokeStyle = c.stage; ctx.lineWidth = 3; ctx.globalAlpha = 0.55; run(); ctx.globalAlpha = 1; ctx.strokeStyle = sel ? acc : c.text; ctx.lineWidth = sel ? 1.8 : 1.1; run();
      ctx.fillStyle = sel ? acc : c.text; ctx.beginPath(); ctx.arc(px, py, 2.6, 0, 7); ctx.fill();
      text(ctx, P[q].n, lx, ly + 4, { size: narrow ? 12 : 14, weight: sel ? 700 : 600, color: sel ? acc : c.text, within: W });
    });
    text(ctx, T.ns, 8, H - 6, { size: 11, color: c.text3 });
  }
  // nucleus: double membrane with pores, chromatin threads and a nucleolus
  function nucleus(ctx, c, x, y, r, add, on) {
    const A = MLX.art, V = c.light ? '#8e6cc9' : '#8b6fd1', p = new Path2D(); p.arc(x, y, r, 0, 7);
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, A.pale(V, c.light ? 0.75 : 0.35)); g.addColorStop(1, A.mix(V, c.light ? '#ffffff' : '#000000', c.light ? 0.3 : 0.35)); ctx.fillStyle = g; ctx.fill(p);
    ctx.strokeStyle = A.dark(V, c.light ? 0.35 : 0); ctx.lineWidth = 1.6; ctx.stroke(p); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(x, y, r - 3.4, 0, 7); ctx.stroke();
    ctx.strokeStyle = A.pale(V, 0.6); ctx.lineWidth = 3.4; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.2; ctx.beginPath(); ctx.arc(x, y, r - 1.7, a, a + 0.07); ctx.stroke(); }
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 5, 0, 7); ctx.clip(); ctx.strokeStyle = A.dark(V, 0.3); ctx.globalAlpha = 0.6; ctx.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) { const a = i * 0.8, q = r * 0.62; A.spline(ctx, [[x + Math.cos(a) * q, y + Math.sin(a) * q], [x + Math.cos(a + 0.5) * q * 0.7, y + Math.sin(a + 0.5) * q * 0.7], [x + Math.cos(a + 0.9) * q * 1.15, y + Math.sin(a + 0.9) * q * 1.15], [x + Math.cos(a + 1.3) * q * 0.8, y + Math.sin(a + 1.3) * q * 0.8]]); ctx.stroke(); }
    ctx.restore(); A.ball(ctx, x - r * 0.18, y - r * 0.12, r * 0.3, c.light ? '#5b3a9c' : '#5a3fa0');
    on('nucleus', p, 3); add('nucleus', p);
  }
  // chloroplast: lens-shaped, with stacks of thylakoids (grana)
  function chloro(ctx, c, x, y, a, k, add, on) {
    const A = MLX.art, G = '#4f9e3f', rx = 25 * k, ry = 11.5 * k, p = new Path2D(); p.ellipse(x, y, rx, ry, a, 0, 7);
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); const g = ctx.createLinearGradient(0, -ry, 0, ry); g.addColorStop(0, A.pale(G, 0.4)); g.addColorStop(0.5, G); g.addColorStop(1, A.dark(G, 0.3));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 7); ctx.fill(); ctx.strokeStyle = A.dark(G, 0.5); ctx.lineWidth = 1.3; ctx.stroke();
    ctx.strokeStyle = A.dark(G, 0.42); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-rx * 0.62, 0); ctx.lineTo(rx * 0.62, 0); ctx.stroke();
    ctx.fillStyle = '#1f5a22'; [-0.58, -0.2, 0.18, 0.56].forEach((u, i) => { const n = i % 3 ? 4 : 3, w = 7.4 * k; for (let j = 0; j < n; j++) ctx.fillRect(u * rx - w / 2, (j - (n - 1) / 2) * 3.4 * k - 1.2 * k, w, 2.4 * k); }); ctx.restore();
    on('chloro', p, 2.6); add('chloro', p);
  }
  // mitochondrion: smooth outer membrane, folded inner membrane (cristae)
  function mito(ctx, c, x, y, a, k, add, on) {
    const A = MLX.art, O = '#d9703a', rx = 22 * k, ry = 10.5 * k, p = new Path2D(); p.ellipse(x, y, rx, ry, a, 0, 7);
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); const g = ctx.createLinearGradient(0, -ry, 0, ry); g.addColorStop(0, A.pale(O, 0.45)); g.addColorStop(1, A.dark(O, 0.2));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 7); ctx.fill(); ctx.strokeStyle = A.dark(O, 0.5); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = A.pale(O, 0.62); ctx.beginPath(); ctx.ellipse(0, 0, rx - 3 * k, ry - 2.6 * k, 0, 0, 7); ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, rx - 3 * k, ry - 2.6 * k, 0, 0, 7); ctx.clip(); ctx.strokeStyle = A.dark(O, 0.35); ctx.lineWidth = 2.1 * k; ctx.lineCap = 'round';
    for (let i = -3; i <= 3; i++) { const u = i * 5.4 * k, d = i % 2 ? 1 : -1; ctx.beginPath(); ctx.moveTo(u, d * ry); ctx.quadraticCurveTo(u + 1.5 * k, 0, u - k, -d * ry * 0.25); ctx.stroke(); } ctx.restore();
    on('mito', p, 2.6); add('mito', p);
  }
  function update() {
    Object.keys(btns).forEach(k => btns[k].setAttribute('aria-pressed', String(S.sel === k)));
    if (!S.sel) info.textContent = L(T.pick);
    else info.innerHTML = '<strong>' + L(P[S.sel].n) + '</strong> · ' + L(P[S.sel].plantOnly ? T.only : T.both) + '<br>' + L(P[S.sel].d);
    ui.setCaption(S.type === 'plant' ? { en: 'Plant cell: cell wall, chloroplasts and one large vacuole.', af: 'Plantsel: selwand, chloroplaste en een groot vakuool.' } : { en: 'Animal cell: no cell wall, no chloroplasts, only small vacuoles.', af: 'Dieresel: geen selwand, geen chloroplaste, net klein vakuole.' });
    ui.cv.el.setAttribute('aria-label', L(T.aria) + ': ' + L(S.type === 'plant' ? T.plant : T.animal) + (S.sel ? ', ' + L(P[S.sel].n) : ''));
    ui.cv.draw();
  }
  update();
});
