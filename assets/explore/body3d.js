/* The Magic Lab — 3D body models: turn, zoom, slice open, tap a part, take a step-by-step tour.
 * Nothing is downloaded until the learner presses the button (one model + three.js 0.2 MB).
 *
 * Geometry: BodyParts3D, © The Database Center for Life Science, CC Attribution 4.0 International
 * (via github.com/ashemag/human-atlas; packed by scripts/body3d-pack.py and scripts/heart3d-pack.py).
 * The credit line under each model is a licence condition: keep it.
 *
 * Usage: load this file, then assets/explore/body3d/<id>.js (content), then MLBody3D.mount(el, '<id>').
 * A model registers itself with MLBody3D.add(id, (L, colours) => config):
 *   title, open (button), lead, intro, mb, tour, home {yaw,tilt}, views [[label,{yaw,tilt}]], note
 *   touching: true when layers lie against each other (eye), to stop them flickering
 *   cut: { n:[x,y,z] slice direction, at: 0..1, yaw, tilt }   (leave out when slicing makes no sense)
 *   parts: { id: { n, t, c, i (cut-edge colour), ghost (opacity), v: view for this part } }
 *   view: { cut:0..1 of cut.at, yaw, tilt, zoom, one (aim at one side of a pair: -1 body's right, 1 left), lab (label that side), xray (fade the rest) }
 *   path: [ids in tour order]
 */
(function () {
  'use strict';
  const AF = /\.af\.html$/i.test(location.pathname) || /^af/i.test(document.documentElement.lang || '');
  const L = (en, af) => (AF ? af : en);
  const THREE_URL = '/assets/vendor/three-0.160.0.min.js', DATA = '/assets/explore/body3d/', MODELS = {};
  const COL = { RED: 0xe2483f, BLUE: 0x4f86e0, MUSCLE: 0xc07a68, VALVE: 0xf3e6c8 };

  const css = `.ml-h3{background:#040710;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:16px;color:#e3e8ef;font-family:inherit}
.ml-h3 h3{margin:0 0 6px;font-size:17px;font-weight:700;color:#f2f5f9}.ml-h3 p{margin:0;font-size:15px;line-height:1.55;color:#cbd5e1;max-width:68ch}
.ml-h3 button{font:inherit;font-size:15px;font-weight:600;min-height:44px;padding:8px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:#141b29;color:#f2f5f9;cursor:pointer}
.ml-h3 button:hover{background:#1d2637}.ml-h3 button:focus-visible,.ml-h3 canvas:focus-visible,.ml-h3 input:focus-visible{outline:2px solid #8ab4ff;outline-offset:2px}
.ml-h3 button.on,.ml-h3 button.go{background:#e8edf5;color:#0b101a;border-color:#e8edf5}.ml-h3 .h3-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
.ml-h3 .h3-view{position:relative;margin-top:12px;height:min(62vh,460px,100vw)}.ml-h3 canvas{display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;border-radius:10px}
.ml-h3 .h3-tag{position:absolute;left:0;top:0;pointer-events:none;background:#f2f5f9;color:#0b101a;font-size:14px;font-weight:700;padding:4px 9px;border-radius:7px;white-space:nowrap}
.ml-h3 svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.ml-h3 .h3-info{margin-top:12px;min-height:76px;border-left:2px solid #8ab4ff;padding-left:12px}
.ml-h3 .h3-info b{display:block;color:#f2f5f9;font-size:16px}.ml-h3 label{font-size:15px;font-weight:600;display:flex;align-items:center;gap:10px;flex:1 1 240px}
.ml-h3 input[type=range]{flex:1;min-width:120px;height:32px;accent-color:#8ab4ff}.ml-h3 .h3-parts button{font-size:14px;font-weight:500;padding:6px 11px}
.ml-h3 .h3-cred{font-size:12.5px;color:#94a3b8;margin-top:14px}.ml-h3 .h3-cred a{color:#b6ccf5;text-decoration:underline}@media print{.ml-h3{display:none}}`;

  function h(tag, props, kids) {
    const e = Object.assign(document.createElement(tag), props || {});
    (kids || []).forEach(k => e.append(k)); return e;
  }
  let threeP = null;
  function loadThree() {
    if (window.THREE && window.THREE.WebGLRenderer) return Promise.resolve();
    return threeP || (threeP = new Promise((ok, no) => {
      const s = h('script', { src: THREE_URL, onload: ok, onerror: () => { threeP = null; s.remove(); no(new Error('three')); } });
      document.head.append(s);
    }));
  }
  async function loadModel(id) {
    const r = await fetch(DATA + id + '.bin.gz'); if (!r.ok) throw new Error('model');
    let b = await r.arrayBuffer(); const u = new Uint8Array(b, 0, 2);
    if (u[0] === 0x1f && u[1] === 0x8b) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const hl = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl)));
    let o = 4 + hl;
    head.groups.forEach(g => { g.q = new Uint16Array(b, o, g.n * 3); o += g.n * 6; });
    head.groups.forEach(g => { g.idx = new Uint16Array(b, o, g.i); o += g.i * 2; });
    head.groups.forEach(g => { g.nor = new Int8Array(b, o, g.n * 3); o += g.n * 3; });
    head.groups.forEach(g => { g.tint = new Uint8Array(b, o, g.n); o += g.n; });
    return head;
  }

  function mount(host, id) {
    const M = MODELS[id]; if (!host || !M) return;
    if (!document.getElementById('ml-h3-css')) document.head.append(h('style', { id: 'ml-h3-css', textContent: css }));
    host.className = 'ml-h3'; host.setAttribute('data-ml-no-theme', '');
    const start = h('button', { type: 'button', className: 'go', textContent: M.open });
    const note = h('p', { textContent: M.lead + ' ' + L('Downloads about ' + M.mb.toFixed(1) + ' MB.', 'Laai omtrent ' + M.mb.toFixed(1).replace('.', ',') + ' MB af.') });
    note.setAttribute('role', 'status');
    host.replaceChildren(h('h3', { textContent: M.title }), note, h('div', { className: 'h3-row' }, [start]));
    start.onclick = async () => {
      start.disabled = true; note.textContent = L('Loading…', 'Laai tans…');
      try {
        const [, model] = await Promise.all([loadThree(), loadModel(id)]);
        build(host, model, M, id);
      } catch (e) {
        console.warn('body3d', id, e); start.disabled = false;
        note.textContent = L('The 3D model could not open on this device. You can try again; the rest of the lesson works without it.', 'Die 3D-model kon nie op hierdie toestel oopmaak nie. Jy kan weer probeer; die res van die les werk daarsonder.');
      }
    };
  }

  function build(host, model, M, id) {
    const T = window.THREE, PARTS = M.parts, PATH = M.path, CUT = M.cut || { n: [0, 0, 1], at: 0 }, HOME = M.home || { yaw: 0, tilt: 8 };
    const canvas = h('canvas', { tabIndex: 0 });
    const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });   // throws when there is no WebGL
    gl.localClippingEnabled = true; gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', M.title + '. ' + L('Arrow keys turn it.', 'Pyltjiesleutels draai dit.'));
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 10, 2000), pivot = new T.Group();
    scene.add(pivot, new T.HemisphereLight(0xffffff, 0x54586a, 1.5));
    const key = new T.DirectionalLight(0xffffff, 2.1); key.position.set(-160, 220, 320); scene.add(key);
    const plane = new T.Plane(), local = new T.Plane();
    const N = new T.Vector3(...CUT.n).normalize();
    const S = model.size, half = new T.Vector3(S[0] / 2, S[1] / 2, S[2] / 2), box = {}, FIT = Math.tan(14 * Math.PI / 180);
    let dMin = 1e9, dMax = -1e9;
    model.groups.forEach(g => {
      const P = PARTS[g.id], pos = new Float32Array(g.n * 3), col = new Float32Array(g.n * 3), c = new T.Color(P.c), lin = [c, new T.Color(COL.BLUE), new T.Color(COL.RED)], v = new T.Vector3();
      for (let i = 0; i < g.n; i++) {
        v.set(g.q[i * 3] * model.step - half.x, g.q[i * 3 + 1] * model.step - half.y, g.q[i * 3 + 2] * model.step - half.z);
        v.toArray(pos, i * 3); const d = v.dot(N); if (d < dMin) dMin = d; if (d > dMax) dMax = d;
        lin[g.tint[i]].toArray(col, i * 3);   // chamber linings: 1 = deoxygenated side, 2 = oxygenated side
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3));
      geo.setAttribute('normal', new T.BufferAttribute(g.nor, 3, true)); geo.setIndex(new T.BufferAttribute(g.idx, 1));
      const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: 0, clippingPlanes: [plane], side: P.thin ? T.DoubleSide : T.FrontSide });
      // where the slice opens a solid wall we see the back of its surface: paint that flat, like a cut edge
      const back = new T.MeshBasicMaterial({ color: P.i, side: T.BackSide, clippingPlanes: [plane], polygonOffsetFactor: -2, polygonOffsetUnits: -400 });   // touching layers: the cut edge wins
      P.mesh = new T.Mesh(geo, m); P.mesh.userData.id = g.id; P.back = new T.Mesh(geo, back); P.backCol = new T.Color(P.i);
      pivot.add(P.mesh, P.back); box[g.id] = pos; P.back.visible = !P.thin;
    });

    const view = { yaw: HOME.yaw, tilt: HOME.tilt, zoom: 1, slice: 0, x: 0, y: 0, z: 0 }, WHOLE = { zoom: 1, x: 0, y: 0, z: 0 }, OPEN = Object.assign({ slice: CUT.at }, WHOLE, { yaw: CUT.yaw || 0, tilt: CUT.tilt || 0 }); let sel = null, step = -1, dirty = true, anim = null;
    const tag = h('div', { className: 'h3-tag', hidden: true }), NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg'), line = document.createElementNS(NS, 'path'), dot = document.createElementNS(NS, 'circle');
    line.setAttribute('stroke', '#f2f5f9'); line.setAttribute('stroke-width', '1.5'); line.setAttribute('fill', 'none'); dot.setAttribute('r', '4'); dot.setAttribute('fill', '#f2f5f9'); svg.append(line, dot);
    const wrap = h('div', { className: 'h3-view' }, [canvas, svg, tag]);
    const range = h('input', { type: 'range', min: 0, max: 100, value: 0 });
    const bOpen = h('button', { type: 'button' });
    const views = (M.views || [[L('Front', 'Voor'), { yaw: 0, tilt: 8 }], [L('Back', 'Agter'), { yaw: 180, tilt: 8 }]]).map(v => { const b = h('button', { type: 'button', textContent: v[0] }); b.onclick = () => go(Object.assign({}, WHOLE, v[1])); return b; });
    const bIn = h('button', { type: 'button', textContent: '+' }), bOut = h('button', { type: 'button', textContent: '−' });
    bIn.setAttribute('aria-label', L('Zoom in', 'Zoem in')); bOut.setAttribute('aria-label', L('Zoom out', 'Zoem uit'));
    const info = h('div', { className: 'h3-info' }); info.setAttribute('aria-live', 'polite');
    const bPrev = h('button', { type: 'button', textContent: L('Previous', 'Vorige') }), bNext = h('button', { type: 'button', className: 'go' });
    const chips = h('div', { className: 'h3-row h3-parts' });
    Object.keys(PARTS).forEach(id => { const b = PARTS[id].btn = h('button', { type: 'button', textContent: PARTS[id].n }); b.onclick = () => { step = -1; pick(sel === id ? null : id, true); }; chips.append(b); });
    const cred = h('p', { className: 'h3-cred' });
    cred.innerHTML = L('3D model: ', '3D-model: ') + 'BodyParts3D, © The Database Center for Life Science licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC Attribution 4.0 International</a>. ' +
      L('Simplified and recoloured.', 'Vereenvoudig en herkleur.');
    host.replaceChildren(h('h3', { textContent: M.title }),
      h('p', { textContent: L('Drag to turn the model. Tap a part to see its name. ', 'Sleep om die model te draai. Tik op ’n deel om sy naam te sien. ') + M.intro }),
      wrap, h('div', { className: 'h3-row' }, (M.cut ? [bOpen, h('label', {}, [L('Slice', 'Sny'), range])] : []).concat(views, bOut, bIn)),
      info, h('div', { className: 'h3-row' }, [bNext, bPrev]), chips, cred);

    const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(to) {
      to = Object.assign({}, to);
      if ('yaw' in to) { const d = ((to.yaw - view.yaw) % 360 + 540) % 360 - 180; to.yaw = view.yaw + d; }
      if (calm()) { Object.assign(view, to); anim = null; } else anim = { from: Object.assign({}, view), to, t0: performance.now() };
      dirty = true;
    }
    const open = () => (anim && 'slice' in anim.to ? anim.to.slice : view.slice) > .05;
    function label() { bOpen.textContent = open() ? L('Close it', 'Maak dit toe') : L('Slice it open', 'Sny dit oop'); }
    function pick(id, move) {
      sel = id;
      const xray = !!(id && move && (PARTS[id].v || {}).xray);
      Object.keys(PARTS).forEach(k => {
        const P = PARTS[k], on = k === id, dim = id && !on; P.btn.classList.toggle('on', on); P.btn.setAttribute('aria-pressed', on);
        const m = P.mesh.material, b = P.back.material, op = on ? 1 : xray ? .13 : P.ghost || 1, solid = op === 1;
        m.color.setScalar(dim && !xray ? .42 : 1); b.color.copy(P.backCol).multiplyScalar(dim ? .42 : 1);
        m.emissive.setHex(on ? 0x2a2418 : 0);
        [m, b].forEach(q => { if (q.transparent === solid) q.needsUpdate = true; q.transparent = !solid; q.opacity = op; q.depthWrite = solid; });
        P.mesh.renderOrder = P.back.renderOrder = solid ? 0 : 2; P.back.visible = !P.thin && solid; P.faded = !solid;
      });
      if (id && move) aim(id);
      const P = PARTS[id]; info.replaceChildren();
      if (P) info.append(h('b', { textContent: (step >= 0 ? (step + 1) + '. ' : '') + P.n[0].toUpperCase() + P.n.slice(1) }), h('p', { textContent: P.t }));
      else info.append(h('p', { textContent: L('Choose a part, or go through the model step by step.', 'Kies ’n deel, of gaan stap vir stap deur die model.') }));
      bNext.textContent = step < 0 ? M.tour : step < PATH.length - 1 ? L('Next step', 'Volgende stap') : L('Start again', 'Begin weer');
      bPrev.hidden = step < 1; label(); dirty = true;
    }
    function aim(id) {
      const v = PARTS[id].v || {}, to = Object.assign({ slice: CUT.at * (v.cut || 0) }, WHOLE, v.cut === 1 ? OPEN : HOME);
      if ('yaw' in v) to.yaw = v.yaw; if ('tilt' in v) to.tilt = v.tilt;
      if (v.zoom) {                       // move in on the part, or on one of a pair
        const p = box[id], lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
        for (let i = 0; i < p.length; i += 3) if (!v.one || p[i] * v.one > 0) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], p[i + a]); hi[a] = Math.max(hi[a], p[i + a]); }
        to.zoom = v.zoom; to.x = (lo[0] + hi[0]) / 2; to.y = (lo[1] + hi[1]) / 2; to.z = (lo[2] + hi[2]) / 2;
      }
      go(to);
    }
    bNext.onclick = () => { step = (step + 1) % PATH.length; pick(PATH[step], true); };
    bPrev.onclick = () => { step--; pick(PATH[step], true); };
    bOpen.onclick = () => { go(open() ? { slice: 0 } : OPEN); label(); };
    const zoom = f => { go({ zoom: Math.max(.8, Math.min(7, view.zoom * f)) }); }; bIn.onclick = () => zoom(1.25); bOut.onclick = () => zoom(.8);
    range.oninput = () => { anim = null; view.slice = range.value / 100; label(); dirty = true; };

    let drag = null; const ray = new T.Raycaster();
    canvas.onpointerdown = e => { drag = { x: e.clientX, y: e.clientY, m: 0 }; canvas.setPointerCapture(e.pointerId); };
    canvas.onpointermove = e => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.m += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY;
      if (drag.m < 6) return; anim = null; view.yaw += dx * .45; view.tilt = Math.max(-80, Math.min(80, view.tilt + dy * .4)); dirty = true;
    };
    canvas.onpointercancel = () => { drag = null; };
    canvas.onpointerup = e => {
      const d = drag; drag = null; if (!d || d.m >= 6) return;
      const r = canvas.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
      const hits = ray.intersectObjects(Object.values(PARTS).flatMap(P => [P.mesh, P.back]), false).filter(k => plane.distanceToPoint(k.point) >= 0);
      const hit = hits.find(k => !k.object.material.transparent) || hits[0];
      const id = hit && Object.keys(PARTS).find(k => PARTS[k].mesh === hit.object || PARTS[k].back === hit.object);
      step = -1; pick(id && id !== sel ? id : null, false);
    };
    canvas.onkeydown = e => { const k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]; if (!k) return; e.preventDefault(); anim = null; view.yaw += k[0]; view.tilt = Math.max(-80, Math.min(80, view.tilt + k[1])); dirty = true; };

    // the label points at the visible surface point closest to the middle of the part
    const p3 = new T.Vector3();
    function anchor(id) {
      const pos = box[id], pv = PARTS[id].v || {}, one = pv.one || pv.lab || 0, pts = [], w = canvas.clientWidth, ht = canvas.clientHeight; let mx = 0, my = 0;
      const every = Math.max(1, Math.floor(pos.length / 3 / 500));
      for (let i = 0; i < pos.length; i += 3 * every) {
        p3.fromArray(pos, i); if (one && p3.x * one < 0) continue; p3.applyMatrix4(pivot.matrixWorld); if (plane.distanceToPoint(p3) < 0) continue;
        p3.project(cam); const x = (p3.x + 1) / 2 * w, y = (1 - p3.y) / 2 * ht; if (x < 4 || y < 4 || x > w - 4 || y > ht - 4) continue; pts.push([x, y]); mx += x; my += y;
      }
      if (!pts.length) return null; mx /= pts.length; my /= pts.length;
      pts.sort((a, b) => Math.hypot(a[0] - mx, a[1] - my) - Math.hypot(b[0] - mx, b[1] - my));
      const own = [PARTS[id].mesh, PARTS[id].back], all = Object.values(PARTS).filter(P => !P.faded).flatMap(P => view.slice > .02 && !P.thin ? [P.mesh, P.back] : [P.mesh]);
      for (let k = 0; k < pts.length; k += 1 + (k >> 2)) {
        const q = pts[k]; ray.setFromCamera(new T.Vector2(q[0] / w * 2 - 1, 1 - q[1] / ht * 2), cam);
        const hit = ray.intersectObjects(all, false).find(z => plane.distanceToPoint(z.point) >= 0);
        if (hit && own.includes(hit.object)) return q;
      }
      return pts[0];
    }
    function draw() {
      const w = wrap.clientWidth, ht = wrap.clientHeight; if (!w || !ht) return;
      const s = gl.getSize(new T.Vector2()); if (s.x !== w || s.y !== ht) gl.setSize(w, ht, false);
      cam.aspect = w / ht; cam.zoom = view.zoom; cam.position.set(0, 0, 1.09 * Math.max(half.y, Math.hypot(half.x, half.z) * .75, half.x / cam.aspect, half.z / cam.aspect) / FIT); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      pivot.rotation.set(view.tilt * Math.PI / 180, view.yaw * Math.PI / 180, 0, 'XYZ'); pivot.position.set(-view.x, -view.y, -view.z).applyEuler(pivot.rotation); pivot.updateMatrixWorld();
      local.normal.copy(N).negate(); local.constant = dMax + 1 - (dMax - dMin) * view.slice; plane.copy(local).applyMatrix4(pivot.matrixWorld);
      if (M.touching) Object.keys(PARTS).forEach(k => { const b = PARTS[k].back.material; b.polygonOffset = view.slice > .02; b.polygonOffsetUnits = k === sel ? -2500 : -400; });
      gl.render(scene, cam);
      if (document.activeElement !== range) range.value = Math.round(view.slice * 100);
      tag.hidden = true; svg.style.display = 'none'; labelAt = sel ? performance.now() + 90 : 0;   // finding a clear spot is slow, so wait until the model is still
    }
    let labelAt = 0;
    function place() {
      const w = wrap.clientWidth, ht = wrap.clientHeight, a = w && ht ? anchor(sel) : null; labelAt = 0; tag.hidden = !a; svg.style.display = a ? '' : 'none';
      if (a) {
        tag.textContent = PARTS[sel].n; const tw = tag.offsetWidth, th = tag.offsetHeight, right = a[0] > w / 2;
        const tx = right ? Math.min(w - tw - 6, a[0] + 70) : Math.max(6, a[0] - 70 - tw), ty = Math.max(6, Math.min(ht - th - 6, a[1] - 70));
        tag.style.transform = 'translate(' + tx + 'px,' + ty + 'px)';
        const ex = Math.max(tx + 8, Math.min(tx + tw - 8, a[0])); line.setAttribute('d', 'M' + a[0] + ',' + a[1] + 'L' + ex + ',' + (a[1] > ty + th ? ty + th : ty));
        dot.setAttribute('cx', a[0]); dot.setAttribute('cy', a[1]);
      }
    }
    function tick(now) {
      if (!host.isConnected) { gl.dispose(); return; }
      if (wrap.offsetParent) {
        if (anim) {
          const k = Math.min(1, Math.max(0, (now - anim.t0) / 650)), e = k * k * (3 - 2 * k);
          for (const q in anim.to) view[q] = anim.from[q] + (anim.to[q] - anim.from[q]) * e;
          if (k === 1) anim = null; dirty = true;
        }
        if (dirty) { dirty = false; draw(); if (anim) dirty = true; }
        else if (labelAt && sel && !drag && performance.now() >= labelAt) place();
      }
      requestAnimationFrame(tick);
    }
    canvas.addEventListener('pointerup', () => { dirty = true; });
    new ResizeObserver(() => { dirty = true; }).observe(wrap);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); mount(host, id); });
    host._h3 = { view, N, go, pick, redraw: () => { dirty = true; }, range: () => [dMin, dMax] };
    pick(null); requestAnimationFrame(tick);
  }
  window.MLBody3D = { mount, add: (id, f) => { MODELS[id] = f(L, COL); } };
})();
