/* The Magic Lab — a real heart in 3D: turn it, slice it open, tap a part, follow the blood.
 * Nothing is downloaded until the learner presses the button (model about 0.5 MB + three.js 0.2 MB).
 *
 * Geometry: BodyParts3D, © The Database Center for Life Science, CC Attribution 4.0 International
 * (via github.com/ashemag/human-atlas, simplified there; cropped to the heart, merged and recoloured here).
 * The credit line under the picture is a licence condition: keep it.
 *
 * Usage: MLHeart3D.mount(el)
 */
(function () {
  'use strict';
  const AF = /\.af\.html$/i.test(location.pathname) || /^af/i.test(document.documentElement.lang || '');
  const L = (en, af) => (AF ? af : en);
  const THREE_URL = '/assets/vendor/three-0.160.0.min.js', DATA_URL = '/assets/explore/heart3d.bin.gz';
  const RED = 0xe2483f, BLUE = 0x4f86e0, MUSCLE = 0xc07a68, VALVE = 0xf3e6c8;

  // order = order of the buttons; c = colour, i = inside colour (cut edge or hollow of a vessel)
  const PARTS = {
    vc: { n: L('vena cava', 'vena cava'), c: 0x5b8ce0, i: 0x24427c, t: L('Two large veins (superior and inferior). They bring deoxygenated blood from the body to the right atrium.', 'Twee groot are (superior en inferior). Hulle bring gedeoksigeneerde bloed van die liggaam na die regteratrium.') },
    ra: { n: L('right atrium', 'regteratrium'), c: MUSCLE, i: 0xe0a48f, t: L('Receives deoxygenated blood from the body. Its wall is thin because it only pushes blood into the ventricle below.', 'Ontvang gedeoksigeneerde bloed van die liggaam. Die wand is dun omdat dit bloed net na die ventrikel onder dit stoot.') },
    tricuspid: { n: L('tricuspid valve', 'trikuspidaalklep'), c: VALVE, i: VALVE, t: L('Three flaps held by thin cords. It stops blood flowing back from the right ventricle to the right atrium.', 'Drie klappe wat deur dun koorde vasgehou word. Dit keer dat bloed van die regterventrikel na die regteratrium terugvloei.') },
    rv: { n: L('right ventricle', 'regterventrikel'), c: MUSCLE, i: 0xe0a48f, t: L('Pumps deoxygenated blood to the lungs. The lungs are close by, so its wall is thinner than that of the left ventricle.', 'Pomp gedeoksigeneerde bloed na die longe. Die longe is naby, daarom is die wand dunner as dié van die linkerventrikel.') },
    pulmv: { n: L('semilunar valve (pulmonary)', 'semilunêre klep (pulmonêr)'), c: VALVE, i: VALVE, t: L('Stops blood flowing back from the pulmonary artery to the right ventricle.', 'Keer dat bloed van die pulmonêre arterie na die regterventrikel terugvloei.') },
    pulma: { n: L('pulmonary artery', 'pulmonêre arterie'), c: 0x4a7ad2, i: 0x24427c, t: L('Carries deoxygenated blood to the lungs. It is an artery because it carries blood away from the heart.', 'Vervoer gedeoksigeneerde bloed na die longe. Dit is ’n arterie omdat dit bloed van die hart af wegvoer.') },
    pulmveins: { n: L('pulmonary veins', 'pulmonêre are'), c: 0xe8685c, i: 0x7c1f1c, t: L('Bring oxygenated blood from the lungs back to the left atrium.', 'Bring geoksigeneerde bloed van die longe terug na die linkeratrium.') },
    la: { n: L('left atrium', 'linkeratrium'), c: MUSCLE, i: 0xe0a48f, t: L('Receives oxygenated blood from the lungs. It lies at the back of the heart.', 'Ontvang geoksigeneerde bloed van die longe. Dit lê aan die agterkant van die hart.') },
    bicuspid: { n: L('bicuspid (mitral) valve', 'bikuspidaalklep (mitraalklep)'), c: VALVE, i: VALVE, t: L('Two flaps held by thin cords. It stops blood flowing back from the left ventricle to the left atrium.', 'Twee klappe wat deur dun koorde vasgehou word. Dit keer dat bloed van die linkerventrikel na die linkeratrium terugvloei.') },
    lv: { n: L('left ventricle', 'linkerventrikel'), c: MUSCLE, i: 0xe0a48f, t: L('Pumps oxygenated blood to the whole body. It has the thickest wall because it must pump at high pressure.', 'Pomp geoksigeneerde bloed na die hele liggaam. Dit het die dikste wand omdat dit teen hoë druk moet pomp.') },
    aorticv: { n: L('semilunar valve (aortic)', 'semilunêre klep (aorta)'), c: VALVE, i: VALVE, t: L('Stops blood flowing back from the aorta to the left ventricle.', 'Keer dat bloed van die aorta na die linkerventrikel terugvloei.') },
    aorta: { n: L('aorta', 'aorta'), c: 0xd6382f, i: 0x7c1f1c, t: L('The largest artery. It carries oxygenated blood to the whole body.', 'Die grootste arterie. Dit vervoer geoksigeneerde bloed na die hele liggaam.') },
    coronary: { n: L('coronary arteries', 'kroonslagare'), c: 0xa3161b, i: 0x5c0d10, t: L('Branches of the aorta that supply the heart muscle itself. A blocked coronary artery causes a heart attack.', 'Vertakkings van die aorta wat die hartspier self van bloed voorsien. ’n Geblokkeerde kroonslagaar veroorsaak ’n hartaanval.') },
    papillary: { n: L('papillary muscles', 'papillêre spiere'), c: 0xd79a86, i: 0xe0a48f, t: L('Small muscles that pull on the cords of the valves, so that the flaps do not turn inside out.', 'Klein spiere wat aan die koorde van die kleppe trek sodat die klappe nie omdop nie.') }
  };
  // blood path: [part, slice open?, turn in degrees, tilt]
  const PATH = [['vc', 0, -40, 5], ['ra', 1], ['tricuspid', 1], ['rv', 1], ['pulmv', .5, 10, 25], ['pulma', 0, 15, 15],
    ['pulmveins', 0, 180, 5], ['la', 1], ['bicuspid', 1], ['lv', 1], ['aorticv', 1], ['aorta', 0, -25, 10]];
  const OPEN = { slice: .5, yaw: 0, tilt: 25 };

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
  async function loadModel() {
    const r = await fetch(DATA_URL); if (!r.ok) throw new Error('model');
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

  function mount(host) {
    if (!document.getElementById('ml-h3-css')) document.head.append(h('style', { id: 'ml-h3-css', textContent: css }));
    host.className = 'ml-h3'; host.setAttribute('data-ml-no-theme', '');
    const start = h('button', { type: 'button', className: 'go', textContent: L('Open the 3D heart', 'Maak die 3D-hart oop') });
    const note = h('p', { textContent: L('Turn the heart, slice it open and follow the blood. Downloads about 0.7 MB.', 'Draai die hart, sny dit oop en volg die bloed. Laai omtrent 0,7 MB af.') });
    note.setAttribute('role', 'status');
    host.replaceChildren(h('h3', { textContent: L('The heart in 3D', 'Die hart in 3D') }), note, h('div', { className: 'h3-row' }, [start]));
    start.onclick = async () => {
      start.disabled = true; note.textContent = L('Loading the heart…', 'Laai die hart…');
      try {
        const [, model] = await Promise.all([loadThree(), loadModel()]);
        build(host, model);
      } catch (e) {
        console.warn('heart3d', e); start.disabled = false;
        note.textContent = L('The 3D heart could not open on this device. The picture above shows the same parts. You can try again.', 'Die 3D-hart kon nie op hierdie toestel oopmaak nie. Die prent hierbo wys dieselfde dele. Jy kan weer probeer.');
      }
    };
  }

  function build(host, model) {
    const T = window.THREE;
    const canvas = h('canvas', { tabIndex: 0 });
    const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });   // throws when there is no WebGL
    gl.localClippingEnabled = true; gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', L('3D model of the human heart. Arrow keys turn it.', '3D-model van die mensehart. Pyltjiesleutels draai dit.'));
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 10, 2000), pivot = new T.Group();
    scene.add(pivot, new T.HemisphereLight(0xffffff, 0x54586a, 1.5));
    const key = new T.DirectionalLight(0xffffff, 2.1); key.position.set(-160, 220, 320); scene.add(key);
    const plane = new T.Plane(), local = new T.Plane();
    // slice from the front; leaning it back a little opens all four chambers in one cut
    const N = new T.Vector3(-.2, .8, 1).normalize();
    const S = model.size, half = new T.Vector3(S[0] / 2, S[1] / 2, S[2] / 2), box = {};
    let dMin = 1e9, dMax = -1e9;
    model.groups.forEach(g => {
      const P = PARTS[g.id], pos = new Float32Array(g.n * 3), col = new Float32Array(g.n * 3), c = new T.Color(P.c), lin = [c, new T.Color(BLUE), new T.Color(RED)], v = new T.Vector3();
      for (let i = 0; i < g.n; i++) {
        v.set(g.q[i * 3] * model.step - half.x, g.q[i * 3 + 1] * model.step - half.y, g.q[i * 3 + 2] * model.step - half.z);
        v.toArray(pos, i * 3); const d = v.dot(N); if (d < dMin) dMin = d; if (d > dMax) dMax = d;
        lin[g.tint[i]].toArray(col, i * 3);   // chamber linings: 1 = deoxygenated side, 2 = oxygenated side
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3));
      geo.setAttribute('normal', new T.BufferAttribute(g.nor, 3, true)); geo.setIndex(new T.BufferAttribute(g.idx, 1));
      const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: 0, clippingPlanes: [plane] });
      // where the slice opens a solid wall we see the back of its surface: paint that flat, like a cut edge
      const back = new T.MeshBasicMaterial({ color: P.i, side: T.BackSide, clippingPlanes: [plane] });
      P.mesh = new T.Mesh(geo, m); P.mesh.userData.id = g.id; P.back = new T.Mesh(geo, back); P.backCol = new T.Color(P.i);
      pivot.add(P.mesh, P.back); box[g.id] = pos;
    });

    const view = { yaw: 0, tilt: 8, zoom: 1, slice: 0 }; let sel = null, step = -1, dirty = true, anim = null;
    const tag = h('div', { className: 'h3-tag', hidden: true }), NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg'), line = document.createElementNS(NS, 'path'), dot = document.createElementNS(NS, 'circle');
    line.setAttribute('stroke', '#f2f5f9'); line.setAttribute('stroke-width', '1.5'); line.setAttribute('fill', 'none'); dot.setAttribute('r', '4'); dot.setAttribute('fill', '#f2f5f9'); svg.append(line, dot);
    const wrap = h('div', { className: 'h3-view' }, [canvas, svg, tag]);
    const range = h('input', { type: 'range', min: 0, max: 100, value: 0 });
    const bOpen = h('button', { type: 'button' }), bFront = h('button', { type: 'button', textContent: L('Front', 'Voor') }), bBack = h('button', { type: 'button', textContent: L('Back', 'Agter') });
    const bIn = h('button', { type: 'button', textContent: '+' }), bOut = h('button', { type: 'button', textContent: '−' });
    bIn.setAttribute('aria-label', L('Zoom in', 'Zoem in')); bOut.setAttribute('aria-label', L('Zoom out', 'Zoem uit'));
    const info = h('div', { className: 'h3-info' }); info.setAttribute('aria-live', 'polite');
    const bPrev = h('button', { type: 'button', textContent: L('Previous', 'Vorige') }), bNext = h('button', { type: 'button', className: 'go' });
    const chips = h('div', { className: 'h3-row h3-parts' });
    Object.keys(PARTS).forEach(id => { const b = PARTS[id].btn = h('button', { type: 'button', textContent: PARTS[id].n }); b.onclick = () => { step = -1; pick(sel === id ? null : id, true); }; chips.append(b); });
    const cred = h('p', { className: 'h3-cred' });
    cred.innerHTML = L('3D model: ', '3D-model: ') + 'BodyParts3D, © The Database Center for Life Science licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC Attribution 4.0 International</a>. ' +
      L('Simplified, cropped and recoloured.', 'Vereenvoudig, gesny en herkleur.');
    host.replaceChildren(h('h3', { textContent: L('The heart in 3D', 'Die hart in 3D') }),
      h('p', { textContent: L('Drag to turn the heart. Tap a part to see its name. From the front, the heart’s right side is on your left. Blue parts carry deoxygenated blood and red parts carry oxygenated blood.', 'Sleep om die hart te draai. Tik op ’n deel om sy naam te sien. Van voor is die hart se regterkant aan jou linkerkant. Blou dele vervoer gedeoksigeneerde bloed en rooi dele vervoer geoksigeneerde bloed.') }),
      wrap, h('div', { className: 'h3-row' }, [bOpen, h('label', {}, [L('Slice', 'Sny'), range]), bFront, bBack, bOut, bIn]),
      info, h('div', { className: 'h3-row' }, [bNext, bPrev]), chips, cred);

    const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(to) {
      to = Object.assign({}, to);
      if ('yaw' in to) { const d = ((to.yaw - view.yaw) % 360 + 540) % 360 - 180; to.yaw = view.yaw + d; }
      if (calm()) { Object.assign(view, to); anim = null; } else anim = { from: Object.assign({}, view), to, t0: performance.now() };
      dirty = true;
    }
    const open = () => (anim && 'slice' in anim.to ? anim.to.slice : view.slice) > .05;
    function label() { bOpen.textContent = open() ? L('Close the heart', 'Maak die hart toe') : L('Slice it open', 'Sny dit oop'); }
    function pick(id, move) {
      sel = id;
      Object.keys(PARTS).forEach(k => {
        const P = PARTS[k], on = k === id, dim = id && !on; P.btn.classList.toggle('on', on); P.btn.setAttribute('aria-pressed', on);
        P.mesh.material.color.setScalar(dim ? .42 : 1); P.back.material.color.copy(P.backCol).multiplyScalar(dim ? .42 : 1);
        P.mesh.material.emissive.setHex(on ? 0x2a2418 : 0);
      });
      if (id && move) { const s = PATH.find(p => p[0] === id) || (id === 'papillary' ? [id, 1] : [id, 0, 10, 8]); aim(s); }
      const P = PARTS[id]; info.replaceChildren();
      if (P) info.append(h('b', { textContent: (step >= 0 ? (step + 1) + '. ' : '') + P.n[0].toUpperCase() + P.n.slice(1) }), h('p', { textContent: P.t }));
      else info.append(h('p', { textContent: L('Choose a part, or follow the blood step by step through the heart.', 'Kies ’n deel, of volg die bloed stap vir stap deur die hart.') }));
      bNext.textContent = step < 0 ? L('Follow the blood', 'Volg die bloed') : step < PATH.length - 1 ? L('Next step', 'Volgende stap') : L('Start again', 'Begin weer');
      bPrev.hidden = step < 1; label(); dirty = true;
    }
    function aim(s) { go(s[1] === 1 ? OPEN : { slice: s[1] * OPEN.slice, yaw: s[2], tilt: s[3] }); }
    bNext.onclick = () => { step = (step + 1) % PATH.length; pick(PATH[step][0], true); };
    bPrev.onclick = () => { step--; pick(PATH[step][0], true); };
    bOpen.onclick = () => { go(open() ? { slice: 0 } : OPEN); label(); };
    bFront.onclick = () => go({ yaw: 0, tilt: 8 }); bBack.onclick = () => go({ yaw: 180, tilt: 8 });
    const zoom = f => { go({ zoom: Math.max(.8, Math.min(2.6, view.zoom * f)) }); }; bIn.onclick = () => zoom(1.25); bOut.onclick = () => zoom(.8);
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
      const hit = ray.intersectObjects(Object.values(PARTS).flatMap(P => [P.mesh, P.back]), false).find(k => plane.distanceToPoint(k.point) >= 0);
      const id = hit && Object.keys(PARTS).find(k => PARTS[k].mesh === hit.object || PARTS[k].back === hit.object);
      step = -1; pick(id && id !== sel ? id : null, false);
    };
    canvas.onkeydown = e => { const k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]; if (!k) return; e.preventDefault(); anim = null; view.yaw += k[0]; view.tilt = Math.max(-80, Math.min(80, view.tilt + k[1])); dirty = true; };

    // the label points at the visible surface point closest to the middle of the part
    const p3 = new T.Vector3();
    function anchor(id) {
      const pos = box[id], pts = [], w = canvas.clientWidth, ht = canvas.clientHeight; let mx = 0, my = 0;
      const every = Math.max(1, Math.floor(pos.length / 3 / 500));
      for (let i = 0; i < pos.length; i += 3 * every) {
        p3.fromArray(pos, i).applyMatrix4(pivot.matrixWorld); if (plane.distanceToPoint(p3) < 0) continue;
        p3.project(cam); const x = (p3.x + 1) / 2 * w, y = (1 - p3.y) / 2 * ht; pts.push([x, y]); mx += x; my += y;
      }
      if (!pts.length) return null; mx /= pts.length; my /= pts.length;
      pts.sort((a, b) => Math.hypot(a[0] - mx, a[1] - my) - Math.hypot(b[0] - mx, b[1] - my));
      const own = [PARTS[id].mesh, PARTS[id].back], all = Object.values(PARTS).flatMap(P => [P.mesh, P.back]);
      for (let k = 0; k < pts.length; k += 1 + (k >> 3)) {
        const q = pts[k]; ray.setFromCamera(new T.Vector2(q[0] / w * 2 - 1, 1 - q[1] / ht * 2), cam);
        const hit = ray.intersectObjects(all, false).find(z => plane.distanceToPoint(z.point) >= 0);
        if (hit && own.includes(hit.object)) return q;
      }
      return pts[0];
    }
    function draw() {
      const w = wrap.clientWidth, ht = wrap.clientHeight; if (!w || !ht) return;
      const s = gl.getSize(new T.Vector2()); if (s.x !== w || s.y !== ht) gl.setSize(w, ht, false);
      cam.aspect = w / ht; cam.position.set(0, 0, 405 / view.zoom * Math.max(1, .92 / cam.aspect)); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      pivot.rotation.set(view.tilt * Math.PI / 180, view.yaw * Math.PI / 180, 0, 'XYZ'); pivot.updateMatrixWorld();
      local.normal.copy(N).negate(); local.constant = dMax + 1 - (dMax - dMin) * view.slice; plane.copy(local).applyMatrix4(pivot.matrixWorld);
      gl.render(scene, cam);
      if (document.activeElement !== range) range.value = Math.round(view.slice * 100);
      const a = sel && !anim && !drag ? anchor(sel) : null; tag.hidden = !a; svg.style.display = a ? '' : 'none';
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
      }
      requestAnimationFrame(tick);
    }
    canvas.addEventListener('pointerup', () => { dirty = true; });
    new ResizeObserver(() => { dirty = true; }).observe(wrap);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); mount(host); });
    host._h3 = { view, N, go, pick, redraw: () => { dirty = true; }, range: () => [dMin, dMax] };
    pick(null); requestAnimationFrame(tick);
  }
  window.MLHeart3D = { mount };
})();
