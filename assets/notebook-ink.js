/* ============================================================
   THE MAGIC LAB — drawing in the Study Spellbook (assets/notebook-ink.js)
   Used by assets/notebook.js for drawings inside a page and for whiteboard
   pages. A drawing is plain data, saved with the page's own document:
     { v:1, w, h, bg, items:[…] }
     pen / hl    { t, c, s, p:[x,y,x,y…], r:[pressure 0–9 per point] (stylus only) }
     line arrow rect oval   { t, c, s, p:[x1,y1,x2,y2] }
     text        { t, c, s, p:[x,y], x:'words' }
   It is drawn as SVG, so it stays sharp when printed or zoomed.

     cleanInk(data)            safe copy: anything unknown is dropped
     inkSpec(data)             the drawing as a ProseMirror output spec
     inkText(data)             the words in it
     openInk(host, options)    the drawing board; see below
   ============================================================ */
const NS = 'http://www.w3.org/2000/svg';
const COLOURS = [['Black', '#1b1d21'], ['Red', '#d92d20'], ['Orange', '#e8710a'], ['Yellow', '#f2c200'], ['Green', '#1a8f45'], ['Blue', '#1f6fe0'], ['Purple', '#8440d6'], ['Pink', '#e0408f'], ['Brown', '#8a5a33'], ['Grey', '#7a828e']];
const SIZES = [['Thin', 2.5], ['Medium', 5], ['Thick', 10]];
const PAPERS = [['blank', 'Blank paper'], ['lined', 'Lined paper'], ['grid', 'Grid paper'], ['dotted', 'Dotted paper']];
const TYPES = ['pen', 'hl', 'line', 'arrow', 'rect', 'oval', 'text'];
const TOOLS = [['pen', 'pencil', 'Pen'], ['hl', 'highlighter', 'Highlighter'], ['eraser', 'eraser', 'Eraser: rub over a line to remove it'], ['line', 'minus', 'Straight line'], ['arrow', 'move-up-right', 'Arrow'],
  ['rect', 'square', 'Rectangle'], ['oval', 'circle', 'Circle or oval'], ['text', 'type', 'Text'], ['move', 'move', 'Move something']];
const MAX_H = 4000, FULL = 1400000;   // the database takes about 2 MB a page

const num = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
const r1 = v => Math.round(v * 10) / 10;

export const blankInk = (w = 1000, h = 500) => ({ v: 1, w, h, bg: 'blank', items: [] });
export function cleanInk(d) {
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { d = null; } }
  d = d && typeof d === 'object' ? d : {};
  const items = (Array.isArray(d.items) ? d.items : []).filter(i => i && TYPES.includes(i.t) && Array.isArray(i.p) && i.p.length >= 2).map(i => {
    const o = { t: i.t, c: /^#[0-9a-f]{6}$/i.test(i.c) ? i.c : COLOURS[0][1], s: num(i.s, 0.5, 200, 5), p: i.p.map(v => num(v, -5000, 9000, 0)) };
    if (o.p.length % 2) o.p.pop();
    if (Array.isArray(i.r) && i.r.length === o.p.length / 2) o.r = i.r.map(v => num(v, 0, 9, 5));
    if (i.t === 'text') o.x = String(i.x ?? '').slice(0, 2000);
    return o;
  }).filter(o => o.t === 'pen' || o.t === 'hl' || o.t === 'text' ? o.t !== 'text' || o.x.trim() : o.p.length >= 4);
  return { v: 1, w: num(d.w, 200, 4000, 1000), h: num(d.h, 100, MAX_H, 500), bg: PAPERS.some(p => p[0] === d.bg) ? d.bg : 'blank', items };
}
export const inkText = d => cleanInk(d).items.filter(i => i.t === 'text').map(i => i.x).join(' ');

/* ── Shapes as SVG ─────────────────────────────────────────── */
function smooth(p) {
  if (p.length === 2) return `M${p[0]} ${p[1]}h.01`;
  if (p.length === 4) return `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`;
  let d = `M${p[0]} ${p[1]}`;
  for (let i = 2; i < p.length - 2; i += 2) d += `Q${p[i]} ${p[i + 1]} ${r1((p[i] + p[i + 2]) / 2)} ${r1((p[i + 1] + p[i + 3]) / 2)}`;
  return d + `L${p[p.length - 2]} ${p[p.length - 1]}`;
}
// A stylus line gets thicker as you press harder: draw round its two edges.
function ribbon(p, r, s) {
  const n = r.length, left = [], right = [];
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    let dx = p[b * 2] - p[a * 2], dy = p[b * 2 + 1] - p[a * 2 + 1]; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
    const w = s * (0.25 + r[i] / 9) / 2;
    left.push(r1(p[i * 2] - dy * w), r1(p[i * 2 + 1] + dx * w)); right.unshift(r1(p[i * 2] + dy * w), r1(p[i * 2 + 1] - dx * w));
  }
  return smooth(left) + smooth(right).replace('M', 'L') + 'Z';
}
function itemSpec(i) {
  const line = { fill: 'none', stroke: i.c, 'stroke-width': i.s, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p = i.p;
  switch (i.t) {
    case 'pen': return i.r && i.r.length > 2 ? ['path', { d: ribbon(p, i.r, i.s), fill: i.c, stroke: i.c, 'stroke-width': r1(i.s * 0.25), 'stroke-linejoin': 'round' }] : ['path', { d: smooth(p), ...line }];
    case 'hl': return ['path', { d: smooth(p), ...line, opacity: 0.4 }];
    case 'line': return ['path', { d: `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`, ...line }];
    case 'arrow': {
      const a = Math.atan2(p[3] - p[1], p[2] - p[0]), L = 9 + i.s * 2.6, at = k => `${r1(p[2] - L * Math.cos(a + k))} ${r1(p[3] - L * Math.sin(a + k))}`;
      return ['path', { d: `M${p[0]} ${p[1]}L${p[2]} ${p[3]}M${at(0.5)}L${p[2]} ${p[3]}L${at(-0.5)}`, ...line }];
    }
    case 'rect': return ['rect', { x: Math.min(p[0], p[2]), y: Math.min(p[1], p[3]), width: r1(Math.abs(p[2] - p[0])), height: r1(Math.abs(p[3] - p[1])), ...line }];
    case 'oval': return ['ellipse', { cx: r1((p[0] + p[2]) / 2), cy: r1((p[1] + p[3]) / 2), rx: r1(Math.abs(p[2] - p[0]) / 2), ry: r1(Math.abs(p[3] - p[1]) / 2), ...line }];
    case 'text': return ['text', { x: p[0], y: p[1], fill: i.c, 'font-size': i.s, 'font-weight': 600, 'font-family': '"Cabinet Grotesk", "Segoe UI", system-ui, sans-serif' },
      ...i.x.split('\n').map((t, k) => ['tspan', { x: p[0], dy: k ? r1(i.s * 1.25) : 0 }, t || '\u00a0'])];
  }
}
function paperSpec(d) {
  const s = 25; let path = '';
  if (d.bg === 'lined' || d.bg === 'grid') for (let y = s; y < d.h; y += d.bg === 'lined' ? 40 : s) path += `M0 ${y}H${d.w}`;
  if (d.bg === 'grid') for (let x = s; x < d.w; x += s) path += `M${x} 0V${d.h}`;
  if (d.bg === 'dotted') for (let y = s; y < d.h; y += s) for (let x = s; x < d.w; x += s) path += `M${x} ${y}h.01`;
  return [['rect', { width: d.w, height: d.h, fill: '#ffffff' }], ...(path ? [['path', { d: path, fill: 'none', stroke: d.bg === 'dotted' ? '#b9c0c9' : '#dfe4ea', 'stroke-width': d.bg === 'dotted' ? 3 : 1, 'stroke-linecap': 'round' }]] : [])];
}
const withNS = s => Array.isArray(s) ? [NS + ' ' + s[0], ...s.slice(1).map(withNS)] : s;
export function inkSpec(data) {
  const d = cleanInk(data), words = inkText(d);
  return withNS(['svg', { viewBox: `0 0 ${d.w} ${d.h}`, class: 'nb-ink-svg', style: `max-width:${d.w}px`, role: 'img', 'aria-label': words ? 'Drawing: ' + words.slice(0, 300) : 'Drawing' }, ...paperSpec(d), ...d.items.map(itemSpec)]);
}
function make(spec) {
  const e = document.createElementNS(NS, spec[0]);
  spec.slice(1).forEach(c => {
    if (Array.isArray(c)) e.appendChild(make(c));
    else if (c && typeof c === 'object') for (const k in c) e.setAttribute(k, c[k]);
    else e.appendChild(document.createTextNode(String(c)));
  });
  return e;
}
export function inkSvg(data) {
  const plain = s => Array.isArray(s) ? [s[0].split(' ').pop(), ...s.slice(1).map(plain)] : s;
  return make(plain(inkSpec(data)));
}

/* ── Points ────────────────────────────────────────────────── */
// Keep only the points that shape the line (Ramer–Douglas–Peucker).
function thin(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(), A = pts[a], B = pts[b], dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy); let far = 0, at = -1;
    for (let i = a + 1; i < b; i++) { const q = pts[i], dist = len ? Math.abs(dy * (q[0] - A[0]) - dx * (q[1] - A[1])) / len : Math.hypot(q[0] - A[0], q[1] - A[1]); if (dist > far) { far = dist; at = i; } }
    if (far > tol) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.filter((q, i) => keep[i]);
}
const segDist = (x, y, a, b, c, d) => { const l = (c - a) ** 2 + (d - b) ** 2, t = l ? Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / l)) : 0; return Math.hypot(x - a - t * (c - a), y - b - t * (d - b)); };
function hits(i, x, y, reach) {
  const p = i.p, near = reach + i.s / 2;
  if (i.t === 'text') { const L = i.x.split('\n'); return x > p[0] - reach && x < p[0] + Math.max(...L.map(l => l.length)) * i.s * 0.55 + reach && y > p[1] - i.s - reach && y < p[1] + (L.length - 1) * i.s * 1.25 + reach + i.s * 0.3; }
  if (i.t === 'rect') { const [a, b, c, d] = p; return [[a, b, c, b], [c, b, c, d], [c, d, a, d], [a, d, a, b]].some(q => segDist(x, y, ...q) < near); }
  if (i.t === 'oval') { const cx = (p[0] + p[2]) / 2, cy = (p[1] + p[3]) / 2, rx = Math.abs(p[2] - p[0]) / 2 || 1, ry = Math.abs(p[3] - p[1]) / 2 || 1, k = Math.hypot((x - cx) / rx, (y - cy) / ry); return Math.abs(k - 1) * Math.min(rx, ry) < near; }
  if (p.length === 2) return Math.hypot(x - p[0], y - p[1]) < near;
  for (let k = 0; k < p.length - 2; k += 2) if (segDist(x, y, p[k], p[k + 1], p[k + 2], p[k + 3]) < near) return true;
  return false;
}

/* ── The drawing board ─────────────────────────────────────────
   openInk(host, { data, onChange(data), onDone, icon(name) → html, icons(root) })
   fills host and returns { get, commit, focus, destroy }. used = characters
   the rest of the page already takes. onChange runs after every line, so
   nothing is lost if the page closes. One finger draws and two fingers move and
   zoom; while a stylus is in use (and 20 s after), a finger or palm does not draw. */
let last = { tool: 'pen', c: COLOURS[0][1], hl: '#f2c200', s: 1 };
export function openInk(host, o) {
  const d = cleanInk(o.data); let tool = last.tool === 'move' || last.tool === 'eraser' ? 'pen' : last.tool, undo = [], redo = [], view = { k: 1, x: 0, y: 0 }, fit = 1, moved = false, penAt = -1e9, gone = false;
  const btn = (attrs, icon, label, text) => `<button type="button" ${attrs} title="${label}" aria-label="${label}">${o.icon(icon)}${text ? `<span>${text}</span>` : ''}</button>`;
  host.innerHTML = `
    <div class="nb-ink" tabindex="-1">
      <div class="nb-ink-bar" role="toolbar" aria-label="Drawing tools">
        ${TOOLS.map(([k, icon, label]) => btn(`class="nb-tb-btn" data-tool="${k}" aria-pressed="false"`, icon, label)).join('')}
        <span class="nb-tb-sep" aria-hidden="true"></span>
        <span class="nb-ink-cols" role="group" aria-label="Colour">${COLOURS.map(([n, c]) => `<button type="button" class="nb-ink-col" data-c="${c}" style="--c:${c}" title="${n}" aria-label="${n}" aria-pressed="false"></button>`).join('')}</span>
        <span class="nb-ink-sizes" role="group" aria-label="Thickness">${SIZES.map(([n], i) => `<button type="button" class="nb-tb-btn" data-size="${i}" title="${n}" aria-label="${n}" aria-pressed="false"><i style="width:${4 + i * 5}px;height:${4 + i * 5}px"></i></button>`).join('')}</span>
        <span class="nb-tb-sep" aria-hidden="true"></span>
        ${btn('class="nb-tb-btn" data-do="undo"', 'undo-2', 'Undo (Ctrl+Z)')}${btn('class="nb-tb-btn" data-do="redo"', 'redo-2', 'Redo (Ctrl+Y)')}
        <select class="nb-tb-select" aria-label="Paper" title="Paper">${PAPERS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select>
        ${btn('class="nb-tb-btn" data-do="taller"', 'unfold-vertical', 'Make the paper longer')}${btn('class="nb-tb-btn" data-do="clear"', 'trash-2', 'Clear everything (you can undo this)')}
        ${o.onDone ? '<button type="button" class="nb-btn nb-btn-sm nb-btn-primary nb-ink-done">Done</button>' : ''}
      </div>
      <div class="nb-ink-stage"><p class="nb-ink-msg" role="status" hidden></p></div>
      <div class="nb-ink-zoom">${btn('class="nb-icon-btn" data-do="out"', 'zoom-out', 'Zoom out')}<button type="button" class="nb-text-btn" data-do="fit" title="Fit on the screen">Fit</button>${btn('class="nb-icon-btn" data-do="in"', 'zoom-in', 'Zoom in')}</div>
    </div>`;
  const root = host.firstElementChild, stage = root.querySelector('.nb-ink-stage'), msg = root.querySelector('.nb-ink-msg');
  const svg = make(['svg', { class: 'nb-ink-svg' }]), paper = make(['g', {}]), layer = make(['g', {}]); svg.append(paper, layer); stage.prepend(svg);
  o.icons(root); root.querySelector('select').value = d.bg;

  const say = t => { msg.textContent = t; msg.hidden = !t; };
  const drawPaper = () => paper.replaceChildren(...paperSpec(d).map(make));
  const drawAll = () => layer.replaceChildren(...d.items.map(i => make(itemSpec(i))));
  const place = () => {
    // the sheet never leaves the screen completely
    const W = stage.clientWidth, H = stage.clientHeight, w = d.w * view.k, h = d.h * view.k, keep = (v, box, size) => size <= box ? (box - size) / 2 : Math.min(20, Math.max(box - size - 20, v));
    view.x = keep(view.x, W, w); view.y = size1(h, H, view.y);
    svg.setAttribute('viewBox', `0 0 ${d.w} ${d.h}`); svg.style.width = w + 'px'; svg.style.height = h + 'px'; svg.style.transform = `translate(${view.x}px, ${view.y}px)`;
  };
  const size1 = (h, H, v) => h <= H ? Math.min(12, (H - h) / 2) : Math.min(12, Math.max(H - h - 12, v));
  const fitView = () => { fit = Math.max(0.05, Math.min((stage.clientWidth - 16) / d.w, 2)); view.k = fit; view.x = view.y = 0; moved = false; place(); };
  const zoom = (k, cx = stage.clientWidth / 2, cy = stage.clientHeight / 2) => {
    k = Math.max(fit * 0.6, Math.min(6, k)); view.x = cx - (cx - view.x) * k / view.k; view.y = cy - (cy - view.y) * k / view.k; view.k = k; moved = true; place();
  };
  const at = e => { const r = svg.getBoundingClientRect(); return [r1((e.clientX - r.left) / view.k), r1((e.clientY - r.top) / view.k)]; };

  function bar() {
    root.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === tool));
    const c = tool === 'hl' ? last.hl : last.c;
    root.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
    root.querySelectorAll('[data-size]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.size === last.s));
    root.querySelector('[data-do="undo"]').disabled = !undo.length; root.querySelector('[data-do="redo"]').disabled = !redo.length;
    root.querySelector('[data-do="clear"]').disabled = !d.items.length; root.querySelector('[data-do="taller"]').disabled = d.h >= MAX_H;
    stage.dataset.tool = tool;
  }
  // Every change goes through here: remember the old state, then save.
  const snap = () => JSON.stringify({ h: d.h, bg: d.bg, items: d.items });
  const restore = s => { Object.assign(d, JSON.parse(s)); root.querySelector('select').value = d.bg; drawPaper(); drawAll(); place(); };
  function change(fn) {
    const before = snap(); fn(); const now = snap(); if (now === before) return;
    if (now.length > FULL - (o.used || 0) && now.length > before.length) { restore(before); say('This page is full. Start a new page to carry on.'); return; }
    undo.push(before); if (undo.length > 60 || undo.length * now.length > 3e7) undo.shift(); redo = []; bar(); save();
  }
  const save = () => o.onChange && o.onChange(JSON.parse(JSON.stringify(d)));
  function step(from, to) { if (!from.length) return; closeText(); to.push(snap()); restore(from.pop()); bar(); save(); }

  /* ── Drawing ── */
  let cur = null, touches = new Map(), pinch = null;
  function start(e) {
    if (e.button > 0 || cur) return;
    if (e.pointerType === 'pen') penAt = Date.now();
    const [x, y] = at(e), reach = (e.pointerType === 'touch' ? 12 : 6) / view.k;
    closeText();
    if (tool === 'text') { cur = { id: e.pointerId, ask: [x, y, reach] }; return; }   // opens on lifting, so a phone shows its keyboard
    cur = { id: e.pointerId, before: snap(), x, y, reach };
    if (tool === 'eraser') rub(x, y);
    else if (tool === 'move') { const k = d.items.map(i => hits(i, x, y, reach)).lastIndexOf(true); cur.item = d.items[k]; cur.k = k; cur.p = cur.item && cur.item.p.slice(); }
    else {
      const s = SIZES[last.s][1];
      cur.item = { t: tool, c: tool === 'hl' ? last.hl : last.c, s: tool === 'hl' ? s * 4 : s, p: tool === 'pen' || tool === 'hl' ? [x, y] : [x, y, x, y] };
      cur.pts = [[x, y, e.pressure]]; cur.el = make(itemSpec(cur.item)); layer.appendChild(cur.el);
    }
  }
  function rub(x, y) { const left = d.items.filter(i => !hits(i, x, y, cur.reach)); if (left.length !== d.items.length) { d.items = left; drawAll(); } }
  function redraw() { const n = make(itemSpec(cur.item)); cur.el.replaceWith(n); cur.el = n; }
  function go(e) {
    if (e.pointerType === 'pen') penAt = Date.now();
    if (tool === 'eraser' || tool === 'move' || !cur.pts){
      const [x, y] = at(e);
      if (tool === 'eraser') { const n = Math.ceil(Math.hypot(x - cur.x, y - cur.y) / cur.reach) || 1; for (let i = 1; i <= n; i++) rub(cur.x + (x - cur.x) * i / n, cur.y + (y - cur.y) * i / n); cur.x = x; cur.y = y; }
      else if (cur.item) { cur.item.p = cur.p.map((v, i) => r1(v + (i % 2 ? y - cur.y : x - cur.x))); layer.children[cur.k].replaceWith(make(itemSpec(cur.item))); }
      return;
    }
    if (tool === 'pen' || tool === 'hl') {
      const all = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (all.length ? all : [e]).forEach(q => { const [x, y] = at(q), z = cur.pts[cur.pts.length - 1]; if (Math.hypot(x - z[0], y - z[1]) * view.k > 1) cur.pts.push([x, y, q.pressure]); });
      cur.item.p = cur.pts.flatMap(q => [q[0], q[1]]);
      if (e.pointerType === 'pen' && tool === 'pen') cur.item.r = pressures(cur.pts);
    } else {
      let [x, y] = at(e); const dx = x - cur.x, dy = y - cur.y;
      if (e.shiftKey && (tool === 'rect' || tool === 'oval')) { const m = Math.max(Math.abs(dx), Math.abs(dy)); x = cur.x + m * Math.sign(dx || 1); y = cur.y + m * Math.sign(dy || 1); }
      else if (e.shiftKey) { const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 12)) * Math.PI / 12, l = Math.hypot(dx, dy); x = cur.x + l * Math.cos(a); y = cur.y + l * Math.sin(a); }
      cur.item.p = [cur.x, cur.y, r1(x), r1(y)];
    }
    redraw();
  }
  // evened out over three points, so the edge of the line is not bumpy
  const pressures = pts => pts.map((q, i) => { const a = pts[Math.max(0, i - 1)][2], b = pts[Math.min(pts.length - 1, i + 1)][2]; return Math.round((a + q[2] * 2 + b) / 4 * 90) / 10; });
  function end(e, cancel) {
    const c = cur; cur = null; if (!c || c.pan) return;
    if (c.ask) { if (cancel) return; const [x, y, reach] = c.ask; return askText(d.items.slice().reverse().find(i => i.t === 'text' && hits(i, x, y, reach)), x, y); }
    if (cancel) { restore(c.before); return; }
    if (c.pts) {
      if (c.item.t === 'pen' || c.item.t === 'hl') { const p = thin(c.pts, 0.5 / view.k); c.item.p = p.flatMap(q => [q[0], q[1]]); if (c.item.r) c.item.r = pressures(p); }
      else if (Math.hypot(c.item.p[2] - c.item.p[0], c.item.p[3] - c.item.p[1]) < 4) { c.el.remove(); return; }   // just a tap
      d.items.push(c.item);
    }
    const now = JSON.parse(snap()); Object.assign(d, JSON.parse(c.before)); change(() => Object.assign(d, now)); drawAll();
  }
  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('textarea')) return;
    say(''); root.focus({ preventScroll: true });
    if (e.pointerType === 'touch') {
      touches.set(e.pointerId, [e.clientX, e.clientY]);
      if (touches.size === 2) { if (cur) end(e, true); closeText(); const [a, b] = [...touches.values()]; pinch = { l: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; return; }
      if (touches.size > 2) return;
    }
    try { stage.setPointerCapture(e.pointerId); } catch (x) {}
    if (e.pointerType === 'touch' && Date.now() - penAt < 20000 || e.button === 1) { cur = { id: e.pointerId, pan: [e.clientX, e.clientY] }; e.preventDefault(); return; }
    start(e);
  });
  stage.addEventListener('pointermove', e => {
    if (touches.has(e.pointerId)) touches.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch && touches.size >= 2) {
      const [a, b] = [...touches.values()], l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, r = stage.getBoundingClientRect();
      view.x += x - pinch.x; view.y += y - pinch.y; zoom(view.k * l / pinch.l, x - r.left, y - r.top); pinch = { l, x, y }; return;
    }
    if (!cur || cur.id !== e.pointerId || cur.ask) return;
    if (cur.pan) { view.x += e.clientX - cur.pan[0]; view.y += e.clientY - cur.pan[1]; cur.pan = [e.clientX, e.clientY]; moved = true; place(); return; }
    go(e);
  });
  const lift = (e, cancel) => {
    touches.delete(e.pointerId); if (touches.size < 2) pinch = null;
    if (!cur || cur.id !== e.pointerId) return;
    if (cur.pan) cur = null; else end(e, cancel);
  };
  stage.addEventListener('pointerup', e => lift(e, false)); stage.addEventListener('pointercancel', e => lift(e, true));
  stage.addEventListener('wheel', e => {
    e.preventDefault(); const r = stage.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) zoom(view.k * Math.exp(-e.deltaY / 300), e.clientX - r.left, e.clientY - r.top);
    else { view.x -= e.shiftKey ? e.deltaY : e.deltaX; view.y -= e.shiftKey ? 0 : e.deltaY; moved = true; place(); }
  }, { passive: false });
  stage.addEventListener('touchmove', e => e.preventDefault(), { passive: false });

  /* ── Words on the drawing ── */
  let box = null;
  function askText(item, x, y) {
    const size = item ? item.s : [22, 32, 48][last.s], p = item ? item.p : [x, y], c = item ? item.c : last.c;
    const t = document.createElement('textarea'); box = { t, item, p, size, c };
    t.className = 'nb-ink-text'; t.rows = 1; t.maxLength = 2000; t.value = item ? item.x : ''; t.setAttribute('aria-label', 'Text on the drawing');
    t.style.cssText = `left:${view.x + p[0] * view.k - 5}px;top:${view.y + (p[1] - size) * view.k - 5}px;font-size:${size * view.k}px;color:${c}`;
    const grow = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; t.style.width = Math.max(120, Math.min(stage.clientWidth - 20, (Math.max(4, ...t.value.split('\n').map(l => l.length)) + 2) * size * view.k * 0.6)) + 'px'; };
    t.addEventListener('input', grow); t.addEventListener('blur', closeText);
    t.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape' || e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); closeText(); root.focus({ preventScroll: true }); } });
    stage.appendChild(t); grow(); t.focus();
  }
  function closeText() {
    if (!box) return; const { t, item, p, size, c } = box; box = null; const v = t.value.replace(/\s+$/, ''); t.remove(); if (gone && !v) return;
    change(() => {
      if (item) { const k = d.items.indexOf(item); if (k < 0) return; if (v) d.items[k] = { ...item, x: v }; else d.items.splice(k, 1); }
      else if (v) d.items.push({ t: 'text', c, s: size, p: [r1(p[0]), r1(p[1])], x: v });
    }); drawAll();
  }

  /* ── Buttons and keys ── */
  root.querySelector('.nb-ink-bar').addEventListener('click', act); root.querySelector('.nb-ink-zoom').addEventListener('click', act);
  function act(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tool) { closeText(); tool = last.tool = b.dataset.tool; }
    if (b.dataset.c) { if (tool === 'hl') last.hl = b.dataset.c; else { last.c = b.dataset.c; if (tool === 'eraser' || tool === 'move') tool = 'pen'; } }
    if (b.dataset.size) last.s = +b.dataset.size;
    switch (b.dataset.do) {
      case 'undo': return step(undo, redo);
      case 'redo': return step(redo, undo);
      case 'clear': change(() => { d.items = []; }); drawAll(); break;
      case 'taller': change(() => { d.h = Math.min(MAX_H, d.h + 250); }); drawPaper(); place(); break;
      case 'in': return zoom(view.k * 1.3);
      case 'out': return zoom(view.k / 1.3);
      case 'fit': return fitView();
    }
    if (b.classList.contains('nb-ink-done')) { closeText(); return o.onDone(); }
    bar();
  }
  root.querySelector('select').addEventListener('change', e => { const v = e.target.value; change(() => { d.bg = v; }); drawPaper(); });
  root.addEventListener('keydown', e => {
    if (e.target.tagName === 'TEXTAREA') return;
    const k = e.key.toLowerCase(), ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && k === 'z' && !e.shiftKey) { e.preventDefault(); step(undo, redo); }
    else if (ctrl && (k === 'y' || k === 'z')) { e.preventDefault(); step(redo, undo); }
    else if (k === 'escape' && o.onDone) { e.preventDefault(); o.onDone(); }
  });
  const ro = new ResizeObserver(() => { if (moved) place(); else fitView(); }); ro.observe(stage);

  drawPaper(); drawAll(); fitView(); bar();
  return { get: () => JSON.parse(JSON.stringify(d)), focus: () => root.focus({ preventScroll: true }), commit: () => closeText(), destroy() { if (gone) return; gone = true; closeText(); ro.disconnect(); host.innerHTML = ''; } };
}
