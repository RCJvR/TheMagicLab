/* Math Magician visuals — shapes and solids. See kit.js. */
(function () {
  'use strict';
  const { add, C } = MMVis, PI = Math.PI, R = Math.sqrt;

  // ═══ Solids: turn, unfold, slice, measure ═══════════════════════
  const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  const rot = (p, o, u, t) => { const v = sub(p, o), c = Math.cos(t), s = Math.sin(t), x = cross(u, v), d = dot(u, v) * (1 - c); return v.map((q, i) => o[i] + q * c + x[i] * s + u[i] * d); };
  const ngon = (n, r, off) => [...Array(n)].map((_, i) => [r * Math.cos(off + 2 * PI * i / n), r * Math.sin(off + 2 * PI * i / n)]);

  // a solid between two copies of a polygon, or from a polygon to a point
  function prism(P, h, round) {
    const n = P.length, V = [...P.map(p => [p[0], p[1], -h / 2]), ...P.map(p => [p[0], p[1], h / 2])], F = [], par = [];
    for (let i = 0; i < n; i++) F.push([i, (i + 1) % n, n + (i + 1) % n, n + i]);
    F.push([...Array(n)].map((_, i) => n - 1 - i), [...Array(n)].map((_, i) => n + i));
    for (let i = 0; i < n; i++) par[i] = !round ? n : i === 0 ? null : i <= n / 2 ? i - 1 : (i + 1) % n;
    par[n] = round ? 0 : null; par[n + 1] = 0;
    return { V, F, par, root: round ? 0 : n, smooth: (a, b) => round && a < n && b < n };
  }
  function pyramid(P, h, round) {
    const n = P.length, V = [...P.map(p => [p[0], p[1], -h / 2]), [0, 0, h / 2]], F = [], par = [];
    for (let i = 0; i < n; i++) { F.push([i, (i + 1) % n, n]); par[i] = !round ? n : i === 0 ? null : i <= n / 2 ? i - 1 : (i + 1) % n; }
    F.push([...Array(n)].map((_, i) => n - 1 - i)); par[n] = round ? 0 : null;
    return { V, F, par, root: round ? 0 : n, smooth: (a, b) => round && a < n && b < n };
  }
  // a solid of revolution from its outline [[r, z], …], bottom to top; feat = rings that show as edges
  function revolve(prof, feat) {
    const n = 28, V = [], F = [], ring = prof.map(([r, z]) => { if (r < 1e-9) { V.push([0, 0, z]); return [V.length - 1]; } const s = V.length; ngon(n, r, 0).forEach(p => V.push([p[0], p[1], z])); return [...Array(n)].map((_, i) => s + i); });
    const own = [];
    for (let k = 0; k + 1 < ring.length; k++) for (let i = 0; i < n; i++) { const a = ring[k], b = ring[k + 1], j = (i + 1) % n; own.push(k); F.push(a.length === 1 ? [a[0], b[j], b[i]] : b.length === 1 ? [a[i], a[j], b[0]] : [a[i], a[j], b[j], b[i]]); }
    if (ring[0].length > 1) { F.push(ring[0].slice().reverse()); own.push(-1); }
    if (ring[ring.length - 1].length > 1) { F.push(ring[ring.length - 1].slice()); own.push(ring.length); }
    return { V, F, par: null, smooth: (a, b) => own[a] === own[b] || !(feat || []).includes(Math.max(own[a], own[b])) && own[a] >= 0 && own[b] < ring.length };
  }
  const arc = (r, z, a, b, n) => [...Array(n + 1)].map((_, i) => { const t = a + (b - a) * i / n; return [Math.max(0, r * Math.cos(t)), z + r * Math.sin(t)]; });

  const SOL = {
    cube: { n: ['Cube', 'Kubus'], d: { a: 4 }, m: d => prism([[-d.a / 2, -d.a / 2], [d.a / 2, -d.a / 2], [d.a / 2, d.a / 2], [-d.a / 2, d.a / 2]], d.a), fve: [6, 8, 12], faces: ['6 squares', '6 vierkante'],
      V: (d, f) => [d.a ** 3, `a³ = ${f(d.a)}³`], S: (d, f) => [6 * d.a * d.a, `6a² = 6 × ${f(d.a)}²`], cut: [['a square', '\'n vierkant'], ['a square', '\'n vierkant']] },
    cuboid: { n: ['Rectangular prism', 'Reghoekige prisma'], d: { l: 6, b: 3, h: 4 }, m: d => prism([[-d.l / 2, -d.b / 2], [d.l / 2, -d.b / 2], [d.l / 2, d.b / 2], [-d.l / 2, d.b / 2]], d.h), fve: [6, 8, 12], faces: ['6 rectangles, in 3 equal pairs', '6 reghoeke, in 3 gelyke pare'],
      V: (d, f) => [d.l * d.b * d.h, `l × b × h = ${f(d.l)} × ${f(d.b)} × ${f(d.h)}`], S: (d, f) => [2 * (d.l * d.b + d.l * d.h + d.b * d.h), `2(lb + lh + bh) = 2(${f(d.l * d.b)} + ${f(d.l * d.h)} + ${f(d.b * d.h)})`], cut: [['a rectangle', '\'n reghoek'], ['a rectangle', '\'n reghoek']] },
    tprism: { n: ['Triangular prism', 'Driehoekige prisma'], d: { a: 4, b: 3, h: 6 }, m: d => prism([[-d.a / 3, -d.b / 3], [2 * d.a / 3, -d.b / 3], [-d.a / 3, 2 * d.b / 3]], d.h), fve: [5, 6, 9], faces: ['2 triangles and 3 rectangles', '2 driehoeke en 3 reghoeke'],
      V: (d, f) => [d.a * d.b * d.h / 2, `½ab × h = ½ × ${f(d.a)} × ${f(d.b)} × ${f(d.h)}`], S: (d, f) => { const c = Math.hypot(d.a, d.b); return [d.a * d.b + (d.a + d.b + c) * d.h, `2 × ½ab + (a + b + c) × h = ${f(d.a * d.b)} + ${f(d.a + d.b + c)} × ${f(d.h)}`]; }, cut: [['a triangle, equal to the base', '\'n driehoek, gelyk aan die basis'], ['a rectangle', '\'n reghoek']] },
    hprism: { n: ['Hexagonal prism', 'Seshoekige prisma'], d: { a: 3, h: 5 }, m: d => prism(ngon(6, d.a, 0), d.h), fve: [8, 12, 18], faces: ['2 hexagons and 6 rectangles', '2 seshoeke en 6 reghoeke'],
      V: (d, f) => [1.5 * R(3) * d.a * d.a * d.h, `base area × h = ${f(1.5 * R(3) * d.a * d.a)} × ${f(d.h)}`], S: (d, f) => [3 * R(3) * d.a * d.a + 6 * d.a * d.h, `2 × ${f(1.5 * R(3) * d.a * d.a)} + 6 × ${f(d.a)} × ${f(d.h)}`], cut: [['a hexagon, equal to the base', '\'n seshoek, gelyk aan die basis'], ['a rectangle', '\'n reghoek']] },
    spyr: { n: ['Square pyramid', 'Vierkantige piramide'], d: { a: 5, h: 5 }, m: d => pyramid([[-d.a / 2, -d.a / 2], [d.a / 2, -d.a / 2], [d.a / 2, d.a / 2], [-d.a / 2, d.a / 2]], d.h), fve: [5, 5, 8], faces: ['1 square and 4 triangles', '1 vierkant en 4 driehoeke'],
      V: (d, f) => [d.a * d.a * d.h / 3, `⅓ × a² × H = ⅓ × ${f(d.a * d.a)} × ${f(d.h)}`], S: (d, f) => { const s = Math.hypot(d.h, d.a / 2); return [d.a * d.a + 2 * d.a * s, `a² + 4 × ½as = ${f(d.a * d.a)} + 2 × ${f(d.a)} × ${f(s)}`]; }, cut: [['a smaller square', '\'n kleiner vierkant'], ['a triangle', '\'n driehoek']] },
    tet: { n: ['Tetrahedron', 'Tetraëder'], d: { a: 5 }, m: d => pyramid(ngon(3, d.a / R(3), PI / 2), d.a * R(2 / 3)), fve: [4, 4, 6], faces: ['4 equal triangles', '4 gelyke driehoeke'],
      V: (d, f) => [d.a ** 3 / (6 * R(2)), `⅓ × base area × H = ⅓ × ${f(R(3) / 4 * d.a * d.a)} × ${f(d.a * R(2 / 3))}`], S: (d, f) => [R(3) * d.a * d.a, `4 × ${f(R(3) / 4 * d.a * d.a)}`], cut: [['a smaller triangle', '\'n kleiner driehoek'], ['a triangle', '\'n driehoek']] },
    cyl: { n: ['Cylinder', 'Silinder'], d: { r: 2, h: 5 }, m: d => prism(ngon(28, d.r, 0), d.h, 1), faces: ['2 circles and 1 curved face, which unrolls to a rectangle 2πr long', '2 sirkels en 1 geboë vlak, wat oopvou tot \'n reghoek van 2πr lank'],
      V: (d, f) => [PI * d.r * d.r * d.h, `πr²h = π × ${f(d.r)}² × ${f(d.h)}`], S: (d, f) => [2 * PI * d.r * (d.r + d.h), `2πr² + 2πrh = ${f(2 * PI * d.r * d.r)} + ${f(2 * PI * d.r * d.h)}`], cut: [['a circle, equal to the base', '\'n sirkel, gelyk aan die basis'], ['a rectangle', '\'n reghoek']] },
    cone: { n: ['Cone', 'Keël'], d: { r: 2.5, h: 5 }, m: d => pyramid(ngon(28, d.r, 0), d.h, 1), faces: ['1 circle and 1 curved face, which unrolls to a sector', '1 sirkel en 1 geboë vlak, wat oopvou tot \'n sektor'],
      V: (d, f) => [PI * d.r * d.r * d.h / 3, `⅓πr²H = ⅓π × ${f(d.r)}² × ${f(d.h)}`], S: (d, f) => { const s = Math.hypot(d.r, d.h); return [PI * d.r * (d.r + s), `πr² + πrs = ${f(PI * d.r * d.r)} + ${f(PI * d.r * s)}   (s = ${f(s)})`]; }, cut: [['a smaller circle', '\'n kleiner sirkel'], ['a triangle', '\'n driehoek']] },
    sph: { n: ['Sphere', 'Sfeer'], d: { r: 3 }, m: d => revolve(arc(d.r, 0, -PI / 2, PI / 2, 14), [7]), noNet: 1, faces: ['1 curved face, no edges and no vertices; it has no flat net', '1 geboë vlak, geen rande en geen hoekpunte; dit het geen plat net nie'],
      V: (d, f) => [4 / 3 * PI * d.r ** 3, `⁴⁄₃πr³ = ⁴⁄₃π × ${f(d.r)}³`], S: (d, f) => [4 * PI * d.r * d.r, `4πr² = 4π × ${f(d.r)}²`], cut: [['a circle', '\'n sirkel'], ['a circle', '\'n sirkel']] },
    hemi: { n: ['Hemisphere', 'Halfsfeer'], d: { r: 3 }, m: d => revolve(arc(d.r, -d.r / 2, 0, PI / 2, 8)), noNet: 1, faces: ['1 circle and 1 curved face', '1 sirkel en 1 geboë vlak'],
      V: (d, f) => [2 / 3 * PI * d.r ** 3, `½ × ⁴⁄₃πr³ = ⅔π × ${f(d.r)}³`], S: (d, f) => [3 * PI * d.r * d.r, `2πr² + πr² = 3π × ${f(d.r)}²`], cut: [['a circle', '\'n sirkel'], ['half a circle', '\'n halwe sirkel']] },
    cylcone: { n: ['Cylinder + cone', 'Silinder + keël'], d: { r: 2, h: 4, k: 3 }, m: d => revolve([[d.r, -(d.h + d.k) / 2], [d.r, (d.h - d.k) / 2], [0, (d.h + d.k) / 2]], [1]), noNet: 1, faces: ['1 circle, 1 cylinder wall and 1 cone wall. The join is inside: do not count it', '1 sirkel, 1 silinderwand en 1 keëlwand. Die las is binne: moenie dit tel nie'],
      V: (d, f) => [PI * d.r * d.r * (d.h + d.k / 3), `πr²h + ⅓πr²H = ${f(PI * d.r * d.r * d.h)} + ${f(PI * d.r * d.r * d.k / 3)}`], S: (d, f) => { const s = Math.hypot(d.r, d.k); return [PI * d.r * (d.r + 2 * d.h + s), `πr² + 2πrh + πrs = ${f(PI * d.r * d.r)} + ${f(2 * PI * d.r * d.h)} + ${f(PI * d.r * s)}`]; }, cut: [['a circle', '\'n sirkel'], ['a rectangle with a triangle on top', '\'n reghoek met \'n driehoek bo-op']] },
    cylhemi: { n: ['Cylinder + hemisphere', 'Silinder + halfsfeer'], d: { r: 2, h: 4 }, m: d => { const z = (d.h - d.r) / 2; return revolve([[d.r, -(d.h + d.r) / 2], ...arc(d.r, z, 0, PI / 2, 8)], [1]); }, noNet: 1, faces: ['1 circle, 1 cylinder wall and 1 dome. The join is inside: do not count it', '1 sirkel, 1 silinderwand en 1 koepel. Die las is binne: moenie dit tel nie'],
      V: (d, f) => [PI * d.r * d.r * (d.h + 2 * d.r / 3), `πr²h + ⅔πr³ = ${f(PI * d.r * d.r * d.h)} + ${f(2 / 3 * PI * d.r ** 3)}`], S: (d, f) => [PI * d.r * (3 * d.r + 2 * d.h), `πr² + 2πrh + 2πr² = ${f(PI * d.r * d.r)} + ${f(2 * PI * d.r * d.h)} + ${f(2 * PI * d.r * d.r)}`], cut: [['a circle', '\'n sirkel'], ['a rectangle with half a circle on top', '\'n reghoek met \'n halwe sirkel bo-op']] }
  };
  // lines that show the measurements: [from, to, letter]
  const DIM = {
    cube: d => [[[-d.a / 2, -d.a / 2, -d.a / 2], [d.a / 2, -d.a / 2, -d.a / 2], 'a']],
    cuboid: d => [[[-d.l / 2, -d.b / 2, -d.h / 2], [d.l / 2, -d.b / 2, -d.h / 2], 'l'], [[d.l / 2, -d.b / 2, -d.h / 2], [d.l / 2, d.b / 2, -d.h / 2], 'b'], [[-d.l / 2, -d.b / 2, -d.h / 2], [-d.l / 2, -d.b / 2, d.h / 2], 'h']],
    tprism: d => [[[-d.a / 3, -d.b / 3, d.h / 2], [2 * d.a / 3, -d.b / 3, d.h / 2], 'a'], [[-d.a / 3, -d.b / 3, d.h / 2], [-d.a / 3, 2 * d.b / 3, d.h / 2], 'b'], [[-d.a / 3, -d.b / 3, -d.h / 2], [-d.a / 3, -d.b / 3, d.h / 2], 'h']],
    hprism: d => [[[d.a / 2, -d.a * R(3) / 2, -d.h / 2], [-d.a / 2, -d.a * R(3) / 2, -d.h / 2], 'a'], [[d.a / 2, -d.a * R(3) / 2, -d.h / 2], [d.a / 2, -d.a * R(3) / 2, d.h / 2], 'h']],
    spyr: d => [[[-d.a / 2, -d.a / 2, -d.h / 2], [d.a / 2, -d.a / 2, -d.h / 2], 'a'], [[0, 0, -d.h / 2], [0, 0, d.h / 2], 'H', 'h'], [[0, -d.a / 2, -d.h / 2], [0, 0, d.h / 2], 's']],
    tet: d => [[[-d.a / 2, -d.a / (2 * R(3)), -d.a * R(2 / 3) / 2], [d.a / 2, -d.a / (2 * R(3)), -d.a * R(2 / 3) / 2], 'a']],
    cyl: d => [[[0, 0, d.h / 2], [d.r, 0, d.h / 2], 'r'], [[0, 0, -d.h / 2], [0, 0, d.h / 2], 'h']],
    cone: d => [[[0, 0, -d.h / 2], [d.r, 0, -d.h / 2], 'r'], [[0, 0, -d.h / 2], [0, 0, d.h / 2], 'H', 'h']],
    sph: d => [[[0, 0, 0], [d.r, 0, 0], 'r']], hemi: d => [[[0, 0, -d.r / 2], [d.r, 0, -d.r / 2], 'r']],
    cylcone: d => [[[0, 0, -(d.h + d.k) / 2], [d.r, 0, -(d.h + d.k) / 2], 'r'], [[0, 0, -(d.h + d.k) / 2], [0, 0, (d.h - d.k) / 2], 'h'], [[0, 0, (d.h - d.k) / 2], [0, 0, (d.h + d.k) / 2], 'H', 'k']],
    cylhemi: d => [[[0, 0, -(d.h + d.r) / 2], [d.r, 0, -(d.h + d.r) / 2], 'r'], [[0, 0, -(d.h + d.r) / 2], [0, 0, (d.h - d.r) / 2], 'h']]
  };

  // o.shapes: which solids; o.do: any of net, cut, size, k (scale factor)
  add('solid', {
    t: ['Turn, unfold and slice', 'Draai, vou oop en sny'],
    h: ['Choose a solid. Drag it sideways to turn it, then use the buttons to see it in another way.', 'Kies \'n vaste liggaam. Sleep dit sywaarts om dit te draai, en gebruik dan die knoppies om dit anders te sien.'],
    b(K, o) {
      const { L, f, v } = K, has = x => o.do.includes(x); let yaw = 0.5, S, dims = {}, sl = {};
      const LET = { a: ['a', 'a'], l: ['length l', 'lengte l'], b: ['breadth b', 'breedte b'], h: ['height h', 'hoogte h'], r: ['radius r', 'radius r'], k: ['cone height H', 'keëlhoogte H'] };
      K.seg('s', o.shapes.map(s => [s, L(...SOL[s].n)]), o.shapes[0], pick);
      const modes = [['turn', L('Whole solid', 'Hele liggaam')]]; if (has('net')) modes.push(['net', L('Unfold the net', 'Vou die net oop')]); if (has('cut')) modes.push(['h', L('Slice across', 'Sny dwars')], ['u', L('Slice down', 'Sny af')]);
      K.row(); const md = K.seg('m', modes, 'turn', m => { if (m === 'net') { open.set(0); K.anim(1400, u => { open.set(Math.round(100 * u * u * (3 - 2 * u))); K.redraw(); }); } });
      if (modes.length < 2) md.on(false);
      K.row(); const open = K.sl('t', L('Open', 'Oop'), 0, 100, 1, 0, '%'), at = K.sl('c', L('Cut at', 'Sny by'), 5, 95, 5, 50, '%');
      K.row(); 'a l b r h k'.split(' ').forEach(q => { sl[q] = K.sl(q, L(...LET[q]), 1, 8, 0.5, 3); });
      const sk = K.sl('sf', L('scale factor k', 'skaalfaktor k'), 0.5, 3, 0.5, 1);
      K.stage(560, 330, L('A solid', '\'n Vaste liggaam'));
      let grab = null; K.svg.style.cursor = 'grab';
      K.svg.addEventListener('pointerdown', e => { grab = [e.clientX, yaw]; }); K.svg.addEventListener('pointermove', e => { if (grab && e.buttons) { yaw = grab[1] + (e.clientX - grab[0]) * 0.011; K.redraw(); } });
      function pick(s) { S = SOL[s]; for (const q in sl) { sl[q].on(q in S.d && has('size')); if (q in S.d) sl[q].set(S.d[q]); } if (S.noNet && v.m === 'net') md.set('turn'); if (md.el.children[1] && has('net')) md.el.children[1].disabled = !!S.noNet; if (v.m === 'net') md.set('net'); }
      pick(o.shapes[0]);
      K.go(() => {
        dims = {}; const k = has('k') ? v.sf : 1; for (const q in S.d) dims[q] = (has('size') ? v[q] : S.d[q]);
        const D = {}; for (const q in dims) D[q] = dims[q] * k;
        const M = S.m(D), net = v.m === 'net' && !S.noNet, t = net ? v.t / 100 : 0;
        open.on(net); at.on(v.m === 'h'); sk.on(has('k'));
        const nrm = M.F.map(F => { const c = F.map(i => M.V[i]); let n = [0, 0, 0]; for (let i = 1; i + 1 < c.length; i++) { const q = cross(sub(c[i], c[0]), sub(c[i + 1], c[0])); n = n.map((z, j) => z + q[j]); } return unit(n); });
        // unfold: every face turns about the edge it shares with its parent
        const T = []; const chain = i => { if (T[i]) return T[i]; const p = M.par && M.par[i]; if (p == null || !t) return T[i] = q => q; const sh = M.F[i].filter(q => M.F[p].includes(q)), a = M.V[sh[0]], u = unit(sub(M.V[sh[1]], a)); const an = Math.atan2(dot(u, cross(nrm[i], nrm[p])), dot(nrm[i], nrm[p])) * t, up = chain(p); return T[i] = q => up(rot(q, a, u, an)); };
        const pos = M.F.map((F, i) => { const g = chain(i); return F.map(q => g(M.V[q])); });
        // camera: swings to face the net as it opens
        let e = 0.42, a = yaw; if (t) { const r = nrm[M.root], base = Math.abs(r[2]) > 0.9; const w = t * t * (3 - 2 * t); if (base) { e += (PI / 2 - e) * w; a += (Math.round(yaw / (PI / 2)) * (PI / 2) - yaw) * w; } else { let g = -PI / 2 - Math.atan2(r[1], r[0]); g += Math.round((yaw - g) / (2 * PI)) * 2 * PI; a += (g - yaw) * w; e *= 1 - w; } }
        const ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
        const pr = p => { const x = p[0] * ca - p[1] * sa, y = p[0] * sa + p[1] * ca; return [x, -(p[2] * ce + y * se), y * ce - p[2] * se]; };
        const all = pos.flat().map(pr), lo = [0, 1].map(i => Math.min(...all.map(p => p[i]))), hi = [0, 1].map(i => Math.max(...all.map(p => p[i])));
        const big = has('k') ? 21 : has('size') ? 32 : 34, sc = Math.min(big, 470 / (hi[0] - lo[0]), 264 / (hi[1] - lo[1])), cx = (lo[0] + hi[0]) / 2, cy = (lo[1] + hi[1]) / 2;
        const Q = p => { const q = pr(p); return [280 + (q[0] - cx) * sc, 165 + (q[1] - cy) * sc]; };
        const vis = nrm.map(n => (n[0] * sa + n[1] * ca) * -ce + n[2] * se > 1e-6);
        let h = '';
        if (t) {
          const ord = pos.map((p, i) => [i, p.reduce((s, q) => s + pr(q)[2], 0) / p.length]).sort((x, y) => y[1] - x[1]);
          ord.forEach(([i]) => { const F = M.F[i], p = pos[i].map(Q); h += K.poly(p, i === M.root ? 'rgba(158,212,60,0.30)' : 'rgba(99,102,241,0.30)', 'none');
            F.forEach((q, j) => { const nx = F[(j + 1) % F.length], nb = M.F.findIndex((G, z) => z !== i && G.includes(q) && G.includes(nx)), tree = M.par[i] === nb || M.par[nb] === i; if (tree && M.smooth(i, nb)) return; h += tree ? K.dash(p[j], p[(j + 1) % p.length], C.y, 1.6) : K.ln(p[j], p[(j + 1) % p.length], C.w, 2); }); });
        } else {
          const ed = {}; M.F.forEach((F, i) => F.forEach((q, j) => { const x = F[(j + 1) % F.length], key = Math.min(q, x) + '-' + Math.max(q, x); (ed[key] = ed[key] || []).push(i); }));
          let front = '', back = ''; for (const key in ed) { const [i, j] = ed[key], [p, q] = key.split('-').map(z => Q(M.V[+z])), sm = M.smooth(i, j); if (sm ? vis[i] !== vis[j] : vis[i] || vis[j]) front += K.ln(p, q, C.w, 2); else if (!sm) back += K.dash(p, q, C.m, 1.3); }
          const face = i => K.poly(pos[i].map(Q), vis[i] ? `rgba(129,140,248,${(0.14 + 0.2 * Math.max(0, nrm[i][2])).toFixed(2)})` : 'none', 'none');
          h += back + M.F.map((_, i) => vis[i] ? face(i) : '').join('');
          if (v.m === 'h' || v.m === 'u') { // the cut face
            const zs = M.V.map(p => p[2]), z0 = Math.min(...zs), z1 = Math.max(...zs), z = v.m === 'h' ? z0 + (z1 - z0) * v.c / 100 : 0, g = v.m === 'h' ? p => p[2] - z : p => p[1] - 1e-4, P = [];
            for (const key in ed) { const [p, q] = key.split('-').map(y => M.V[+y]), A = g(p), B = g(q); if (A * B < 0) P.push(p.map((y, i) => y + (q[i] - y) * A / (A - B))); }
            const m = P.reduce((s, p) => s.map((y, i) => y + p[i] / P.length), [0, 0, 0]); P.sort((p, q) => { const A = x => v.m === 'h' ? Math.atan2(x[1] - m[1], x[0] - m[0]) : Math.atan2(x[2] - m[2], x[0] - m[0]); return A(p) - A(q); });
            h += K.poly(P.map(Q), 'rgba(244,114,182,0.45)', C.p);
          }
          h += front;
          if (has('size') && v.m === 'turn') DIM[v.s](D).forEach(([p, q, n, key]) => { const A = Q(p), B = Q(q), m = K.mid(A, B), val = n === 's' ? Math.hypot(D.h, D.a / 2) : D[key || n]; h += (n === 'H' || n === 's' || n === 'r' || (n === 'h' && 'r' in D) ? K.dash : K.ln)(A, B, C.y, 2.4) + K.tag(m[0] + (Math.abs(A[0] - B[0]) < 12 ? -10 : 0), m[1] + (Math.abs(A[0] - B[0]) < 12 ? 4 : 19), n + ' = ' + f(val), C.y, 14, Math.abs(A[0] - B[0]) < 12 ? 'end' : 'middle'); });
        }
        K.set(h);
        const w = []; if (!has('size') || v.m !== 'turn') w.push(`${L('Faces', 'Vlakke')}: ${K.val(L(...S.faces))}`);
        if (S.fve && !has('size')) { const [F, V, E] = S.fve; w.push(`F = ${F}, V = ${V}, E = ${E}. ${L('Check', 'Toets')}: F + V − E = ${F} + ${V} − ${E} = ${K.val(2)}`); }
        if (v.m === 'h') w.push(L('Cut parallel to the base: the cut face is ', 'Sny ewewydig aan die basis: die snyvlak is ') + K.val(L(...S.cut[0])) + '.');
        if (v.m === 'u') w.push(L('Cut straight down through the middle: the cut face is ', 'Sny reguit af deur die middel: die snyvlak is ') + K.val(L(...S.cut[1])) + '.');
        if (net && t > 0.98) w.push(L('Solid lines are cut; dashed yellow lines are folds. The area of this whole net is the surface area.', 'Vol lyne word gesny; geel stippellyne is voue. Die oppervlakte van hierdie hele net is die buiteoppervlakte.'));
        if (has('size')) { const [V, vt] = S.V(D, f), [A, at] = S.S(D, f), [V0] = S.V(dims, f), [A0] = S.S(dims, f), af = s => K.af ? s.replace('base area', 'basisoppervlakte') : s;
          w.push(`${L('Volume', 'Volume')} = ${af(vt)} = ${K.val(f(V))} ${L('units³', 'eenhede³')}`, `${L('Surface area', 'Buiteoppervlakte')} = ${at} = ${K.val(f(A))} ${L('units²', 'eenhede²')}`);
          if (has('k') && k !== 1) w.push(`${L('Every length × ', 'Elke lengte × ')}${f(k)}: ${L('surface area', 'buiteoppervlakte')} ${f(A0)} → ${f(A)} (× k² = ${K.val(f(k * k))}), volume ${f(V0)} → ${f(V)} (× k³ = ${K.val(f(k ** 3, 3))})`); }
        K.out(w.join('<br>'));
      });
    }
  });

  // ═══ Area and perimeter ═════════════════════════════════════════
  const AREA = {
    rect: [['Rectangle', 'Reghoek'], { b: 8, h: 5 }], tri: [['Triangle', 'Driehoek'], { b: 8, h: 5, x: 3 }], para: [['Parallelogram', 'Parallelogram'], { b: 7, h: 5, x: 2 }],
    trap: [['Trapezium', 'Trapesium'], { b: 9, a: 5, h: 4, x: 2 }], kite: [['Kite', 'Vlieër'], { b: 6, h: 8 }], rhom: [['Rhombus', 'Ruit'], { b: 6, h: 8 }], circ: [['Circle', 'Sirkel'], { r: 3 }], L: [['L-shape', 'L-vorm'], { b: 10, h: 7, a: 5, x: 3 }]
  };
  add('area', {
    t: ['Area you can see', 'Oppervlakte wat jy kan sien'],
    h: ['Choose a shape and change its measurements. “Why?” shows where the formula comes from.', 'Kies \'n vorm en verander die mate. “Hoekom?” wys waar die formule vandaan kom.'],
    b(K, o) {
      const { L, f, v } = K, sl = {};
      K.seg('s', o.shapes.map(s => [s, L(...AREA[s][0])]), o.shapes[0], pick);
      K.row(); [['b', 3, 12], ['a', 1, 10], ['h', 2, 8], ['x', 0, 6], ['r', 1, 4]].forEach(([q, a, b]) => { sl[q] = K.sl(q, q, a, b, q === 'r' ? 0.5 : 1, a); });
      K.row(); K.seg('w', [[0, L('Shape', 'Vorm')], [1, L('Why?', 'Hoekom?')]], 0);
      K.stage(560, 300, L('A flat shape', '\'n Plat vorm'));
      function pick(s) { const d = AREA[s][1], N = { b: L('base', 'basis'), a: L('top side', 'bosy'), h: L('height', 'hoogte'), x: L('slant', 'helling'), r: 'radius' };
        if (s === 'rect') Object.assign(N, { b: L('length', 'lengte'), h: L('breadth', 'breedte') }); if (s === 'kite' || s === 'rhom') Object.assign(N, { b: L('diagonal 1', 'hoeklyn 1'), h: L('diagonal 2', 'hoeklyn 2') }); if (s === 'L') Object.assign(N, { b: L('width', 'wydte'), h: L('height', 'hoogte'), a: L('top width', 'bo-wydte'), x: L('bottom height', 'onder-hoogte') });
        for (const q in sl) { sl[q].on(q in d); if (q in d) { sl[q].set(d[q]); sl[q].name(N[q]); } } }
      pick(o.shapes[0]);
      K.go(() => {
        const s = v.s, w = +v.w, { b, h, r } = v, x = v.x, a = Math.min(v.a, s === 'L' ? b - 1 : 10); let u = 25, H = '', out = [], P;
        const bx = 30, by = 270, G = (X, Y) => [bx + X * u, by - Y * u], grid = () => { let g = ''; for (let i = 0; i <= 500 / u; i++) g += K.ln([bx + i * u, 20], [bx + i * u, by], C.d, 1); for (let j = 0; j <= 250 / u; j++) g += K.ln([bx, by - j * u], [bx + Math.floor(500 / u) * u, by - j * u], C.d, 1); return g; };
        const fill = 'rgba(99,102,241,0.30)', f2 = 'rgba(158,212,60,0.28)', un = ' ' + L('units²', 'eenhede²'), PE = L('Perimeter', 'Omtrek'), AR = L('Area', 'Oppervlakte');
        const lab = (p, q, t, c, off) => K.side(p, q, t, c, C.y, off);
        if (s === 'rect') { P = [G(1, 1), G(1 + b, 1), G(1 + b, 1 + h), G(1, 1 + h)]; H = grid() + K.poly(P, fill, C.w); if (w) for (let j = 0; j < h; j++) for (let i = 0; i < b; i++) H += K.rect(G(1 + i, 2 + j)[0] + 2, G(1 + i, 2 + j)[1] + 2, u - 4, u - 4, f2); const c = K.mid(P[0], P[2]); H += lab(P[0], P[1], f(b), c) + lab(P[1], P[2], f(h), c); out = [`${AR} = l × b = ${f(b)} × ${f(h)} = ${K.val(f(b * h))}${un}`, `${PE} = 2(l + b) = 2(${f(b)} + ${f(h)}) = ${K.val(f(2 * (b + h)))}`]; if (w) out.push(L(`${h} rows with ${b} unit squares in each row.`, `${h} rye met ${b} eenheidsvierkante in elke ry.`)); }
        if (s === 'tri') { const A = G(1, 1), B = G(1 + b, 1), T = G(1 + x, 1 + h); H = grid(); if (w) H += K.poly([B, T, G(1 + x + b, 1 + h)], f2, C.g, 'stroke-dasharray="5 5"'); H += K.poly([A, B, T], fill, C.w) + K.dash(T, G(1 + x, 1), C.p, 2) + K.tag(T[0] + 8, (T[1] + A[1]) / 2, 'h = ' + f(h), C.p, 14, 'start') + lab(A, B, 'b = ' + f(b), T); out = [`${AR} = ½ × b × h = ½ × ${f(b)} × ${f(h)} = ${K.val(f(b * h / 2))}${un}`]; out.push(w ? L('A second, equal triangle makes a parallelogram with area b × h. One triangle is half of it.', '\'n Tweede, gelyke driehoek maak \'n parallelogram met oppervlakte b × h. Een driehoek is die helfte daarvan.') : L('Move “slant”: the top slides, but base and height stay the same, so the area does too.', 'Skuif “helling”: die bopunt gly, maar die basis en hoogte bly dieselfde, en so ook die oppervlakte.')); }
        if (s === 'para') { const A = G(1, 1), B = G(1 + b, 1), D = G(1 + x, 1 + h), E = G(1 + x + b, 1 + h); H = grid(); if (w) { H += K.poly([G(1 + x, 1), B, G(1 + x + b, 1 + h), D], fill, C.w) + K.poly([A, G(1 + x, 1), D], 'none', C.m, 'stroke-dasharray="5 5"') + K.poly([B, G(1 + b + x, 1), E], f2, C.g); } else H += K.poly([A, B, E, D], fill, C.w); H += K.dash(D, G(1 + x, 1), C.p, 2) + K.tag(D[0] + 8, (D[1] + A[1]) / 2, 'h = ' + f(h), C.p, 14, 'start') + lab(w ? G(1 + x, 1) : A, w ? G(1 + x + b, 1) : B, 'b = ' + f(b), E); out = [`${AR} = b × h = ${f(b)} × ${f(h)} = ${K.val(f(b * h))}${un}`, `${PE} = 2(${f(b)} + ${f(Math.hypot(x, h))}) = ${K.val(f(2 * (b + Math.hypot(x, h))))}`]; if (w) out.push(L('Cut the triangle off one end and move it to the other: you get a rectangle b by h.', 'Sny die driehoek aan die een kant af en skuif dit na die ander kant: jy kry \'n reghoek van b by h.')); }
        if (s === 'trap') { if (w) u = Math.min(25, 500 / (a + b + x + 2)); const A = G(1, 1), B = G(1 + b, 1), D = G(1 + x, 1 + h), E = G(1 + x + a, 1 + h); H = grid(); if (w) H += K.poly([B, E, G(1 + x + a + b, 1 + h), G(1 + b + a, 1)], f2, C.g, 'stroke-dasharray="5 5"'); H += K.poly([A, B, E, D], fill, C.w) + K.dash(D, G(1 + x, 1), C.p, 2) + K.tag(D[0] + 8, (D[1] + A[1]) / 2, 'h = ' + f(h), C.p, 14, 'start') + lab(A, B, 'b = ' + f(b), D) + lab(D, E, 'a = ' + f(a), A); out = [`${AR} = ½(a + b) × h = ½(${f(a)} + ${f(b)}) × ${f(h)} = ${K.val(f((a + b) * h / 2))}${un}`]; if (w) out.push(L('Two equal trapeziums make a parallelogram with base (a + b). One is half of it.', 'Twee gelyke trapesiums maak \'n parallelogram met basis (a + b). Een is die helfte daarvan.')); }
        if (s === 'kite' || s === 'rhom') { const c = 1 + b / 2, m = s === 'rhom' ? h / 2 : h * 0.65, T = G(c, 1 + h), Bt = G(c, 1), A = G(1, 1 + m), B = G(1 + b, 1 + m); H = grid(); if (w) H += K.poly([G(1, 1), G(1 + b, 1), G(1 + b, 1 + h), G(1, 1 + h)], f2, C.g, 'stroke-dasharray="5 5"'); H += K.poly([A, Bt, B, T], fill, C.w) + K.dash(A, B, C.p, 2) + K.dash(T, Bt, C.y, 2) + K.tag(B[0] + 8, B[1] + 5, 'd₁ = ' + f(b), C.p, 14, 'start') + K.tag(T[0] + 8, T[1] + 4, 'd₂ = ' + f(h), C.y, 14, 'start') + K.ang(B, K.mid(A, B).map((z, i) => i ? A[1] : T[0]), T, 14, C.w); out = [`${AR} = ½ × d₁ × d₂ = ½ × ${f(b)} × ${f(h)} = ${K.val(f(b * h / 2))}${un}`]; if (w) out.push(L('The rectangle around it is d₁ × d₂. The shape fills exactly half.', 'Die reghoek daaromheen is d₁ × d₂. Die vorm vul presies die helfte.')); }
        if (s === 'circ') { if (!w) { const c = [280, 150], q = r * 30; H = K.ring(...c, q, C.w, 2.4, fill) + K.ln(c, [c[0] + q, c[1]], C.y, 2.5) + K.dot(...c, C.y) + K.tag(c[0] + q / 2, c[1] - 9, 'r = ' + f(r), C.y, 15); } else { const n = 16, q = Math.min(r * 26, 80), t = 2 * PI / n, g = q * Math.cos(t / 2), e = q * Math.sin(t / 2), x0 = 280 - n * e / 2; for (let i = 0; i < n; i++) { const m = x0 + (i + 0.5) * e, up = i % 2; const top = 150 - g / 2, bot = 150 + g / 2; H += up ? K.poly([[m, bot], [m - e, top], [m, top - (q - g)], [m + e, top]], fill, C.b) : K.poly([[m, top], [m - e, bot], [m, bot + (q - g)], [m + e, bot]], f2, C.g); } H += K.tag(280, 150 + q / 2 + 34, '½ × 2πr = πr', C.y, 15) + K.tag(x0 - 16, 155, 'r', C.y, 15, 'end'); } out = [`${AR} = πr² = π × ${f(r)}² = ${K.val(f(PI * r * r))}${un}`, `${L('Circumference', 'Omtrek')} = 2πr = 2 × π × ${f(r)} = ${K.val(f(2 * PI * r))}`]; if (w) out.push(L('Cut the circle into 16 slices and lay them head to tail. They almost make a rectangle: πr long and r high.', 'Sny die sirkel in 16 skywe en pak hulle om en om. Hulle maak byna \'n reghoek: πr lank en r hoog.')); }
        if (s === 'L') { const y = Math.min(x, h - 1); P = [[0, 0], [b, 0], [b, y], [a, y], [a, h], [0, h]].map(p => G(p[0] + 1, p[1] + 1)); H = grid() + (w ? K.poly([P[0], P[1], P[2], G(1, 1 + y)], fill, 'none') + K.poly([G(1, 1 + y), P[3], P[4], P[5]], f2, 'none') + K.dash(G(1, 1 + y), P[3], C.p, 2) : '') + K.poly(P, w ? 'none' : fill, C.w); const c = G(1 + a / 2, 1 + y / 2); H += lab(P[0], P[1], f(b), c) + lab(P[1], P[2], f(y), c) + lab(P[4], P[5], f(a), c) + lab(P[5], P[0], f(h), c) + K.side(P[2], P[3], f(b - a), G(b, 0), C.p) + K.side(P[3], P[4], f(h - y), G(0, h - 1), C.p); out = [`${AR} = ${f(b)} × ${f(y)} + ${f(a)} × ${f(h - y)} = ${f(b * y)} + ${f(a * (h - y))} = ${K.val(f(b * y + a * (h - y)))}${un}`, `${PE} = ${[b, y, b - a, h - y, a, h].map(z => f(z)).join(' + ')} = ${K.val(f(2 * (b + h)))}`, L('The pink sides are not given: work them out by subtracting.', 'Die pienk sye word nie gegee nie: bereken hulle deur af te trek.')]; }
        K.set(H); K.out(out.join('<br>'));
      });
    }
  });

  // ═══ Pythagoras ═════════════════════════════════════════════════
  add('pyth', {
    t: ['Squares on the sides', 'Vierkante op die sye'],
    h: ['Change the two short sides. Compare the two small squares with the big one.', 'Verander die twee kort sye. Vergelyk die twee klein vierkante met die groot een.'],
    b(K, o) {
      const { L, f, v } = K; K.sl('a', 'a', 1, 12, 1, 3); K.sl('b', 'b', 1, 12, 1, 4);
      if (o.find) { K.row(); K.seg('m', [['c', L('Find the hypotenuse', 'Vind die skuinssy')], ['b', L('Find a short side', 'Vind \'n kort sy')]], 'c'); }
      K.stage(560, 360, L('A right-angled triangle with a square on each side', '\'n Reghoekige driehoek met \'n vierkant op elke sy'));
      K.go(() => {
        const { a, b } = v, c = Math.hypot(a, b), u = Math.min(330 / (a + b + a), 330 / (a + b + b), 26), W = 2 * a + b + 0, H = a + 2 * b;
        // right angle at O; a upwards, b to the right
        const x0 = 280 - ((b + a) * u - a * u) / 2, y0 = 180 + ((a + b) * u - b * u) / 2, Q = (x, y) => [x0 + x * u, y0 - y * u];
        const O = Q(0, 0), A = Q(0, a), B = Q(b, 0), g = (P, i, j) => { let s = ''; if (u < 7) return s; for (let k = 1; k < i; k++) { const t = k / i; s += K.ln(P[0].map((z, m) => z + (P[1][m] - z) * t), P[3].map((z, m) => z + (P[2][m] - z) * t), 'rgba(226,232,240,0.28)', 1) + K.ln(P[0].map((z, m) => z + (P[3][m] - z) * t), P[1].map((z, m) => z + (P[2][m] - z) * t), 'rgba(226,232,240,0.28)', 1); } return s; };
        const sa = [O, A, Q(-a, a), Q(-a, 0)], sb = [O, B, Q(b, -b), Q(0, -b)], sc = [A, B, Q(b + a, b), Q(a, a + b)], mid = P => K.mid(P[0], P[2]);
        let h = K.poly(sa, 'rgba(56,189,248,0.28)', C.s) + g(sa, a) + K.poly(sb, 'rgba(158,212,60,0.28)', C.g) + g(sb, b) + K.poly(sc, 'rgba(244,114,182,0.28)', C.p) + (Number.isInteger(c) ? g(sc, c) : '');
        h += K.poly([O, A, B], 'rgba(252,211,77,0.18)', C.w) + K.ang(A, O, B, 15, C.w);
        const q = o.find && v.m === 'b';
        [[sa, 'a² = ' + f(a * a), C.s], [sb, q ? 'b² = ?' : 'b² = ' + f(b * b), C.g], [sc, (q || !o.find || 1) ? 'c² = ' + f(a * a + b * b) : '', C.p]].forEach(([P, t, col]) => { const m = mid(P); h += K.tag(m[0], m[1] + 5, t, col, 15); });
        K.set(h);
        K.out(q ? `b² = c² − a² = ${f(a * a + b * b)} − ${f(a * a)} = ${f(b * b)}<br>b = √${f(b * b)} = ${K.val(f(b))}<br>${L('For a short side, take the small square away from the big one.', 'Vir \'n kort sy, trek die klein vierkant van die groot een af.')}` : `c² = a² + b² = ${f(a * a)} + ${f(b * b)} = ${f(a * a + b * b)}<br>c = √${f(a * a + b * b)} ${Number.isInteger(c) ? '=' : '≈'} ${K.val(f(c))}${Number.isInteger(c) ? L(' — a whole number, so this is a Pythagorean triple.', ' — \'n heelgetal, so dit is \'n Pythagoriese drietal.') : ''}`);
      });
    }
  });

  // ═══ Transformations ════════════════════════════════════════════
  add('transform', {
    t: ['Move the shape', 'Beweeg die vorm'],
    h: ['Choose a transformation. Drag a corner of the blue triangle and watch the pink image follow the rule.', 'Kies \'n transformasie. Sleep \'n hoekpunt van die blou driehoek en kyk hoe die pienk beeld die reël volg.'],
    b(K, o) {
      const { L, f, v } = K, T = [[1, 1], [4, 1], [2, 3]], all = { r90: [L('Turn 90° ↺', 'Draai 90° ↺'), (x, y) => [-y, x], '(−y; x)'], r180: [L('Turn 180°', 'Draai 180°'), (x, y) => [-x, -y], '(−x; −y)'], r270: [L('Turn 90° ↻', 'Draai 90° ↻'), (x, y) => [y, -x], '(y; −x)'], k: [L('Enlarge × k', 'Vergroot × k'), (x, y) => [x * v.k, y * v.k], '(kx; ky)'], mx: [L('Reflect in the x-axis', 'Reflekteer in die x-as'), (x, y) => [x, -y], '(x; −y)'], my: [L('Reflect in the y-axis', 'Reflekteer in die y-as'), (x, y) => [-x, y], '(−x; y)'], d: [L('Reflect in y = x', 'Reflekteer in y = x'), (x, y) => [y, x], '(y; x)'] };
      const pick = m => sk.on(m === 'k'); K.seg('m', o.m.map(m => [m, all[m][0]]), o.m[0], pick); K.row(); const sk = K.sl('k', 'k', -2, 3, 0.5, 2); pick(o.m[0]);
      K.stage(440, 440, L('A shape and its image on a grid', '\'n Vorm en sy beeld op \'n rooster')); const box = [20, 14, 426, 420];
      let G = K.plane(-9, 9, -9, 9, { box, sx: 1, sy: 1, fx: x => x % 3 ? '' : f(x), fy: x => x % 3 ? '' : f(x) }); K.keyStep = 406 / 18;
      T.forEach((p, i) => K.drag(() => G.P(...p), (x, y) => { p[0] = Math.max(-9, Math.min(9, Math.round(G.ix(x)))); p[1] = Math.max(-9, Math.min(9, Math.round(G.iy(y)))); }, C.s, 'ABC'[i]));
      K.go(() => {
        const [, fn, rule] = all[v.m], I = T.map(p => fn(...p)), P = T.map(p => G.P(...p)), Q = I.map(p => G.P(...p)), O = G.P(0, 0); let h = G.html;
        if (v.m === 'd') h += K.dash(G.P(-9, -9), G.P(9, 9), C.y); if (v.m === 'mx' || v.m === 'my') P.forEach((p, i) => { h += K.dash(p, Q[i], C.m); });
        h += G.clip((v.m === 'k' ? P.map((p, i) => K.dash(O, K.dist(O, p) > K.dist(O, Q[i]) ? p : Q[i], C.m)).join('') : '') + K.poly(Q, 'rgba(244,114,182,0.30)', C.p) + Q.map((q, i) => K.tag(q[0] + 11, q[1] - 6, 'ABC'[i] + '′', C.p, 15)).join(''));
        if (v.m[0] === 'r') { const r = K.dist(O, P[0]), a = K.dir(O, P[0]), n = { r90: -1, r180: -2, r270: 1 }[v.m]; h += K.path([...Array(31)].map((_, i) => [O[0] + r * Math.cos(a + n * PI / 2 * i / 30), O[1] + r * Math.sin(a + n * PI / 2 * i / 30)]), C.y, 2, 'stroke-dasharray="4 5"') + K.dash(O, P[0], C.y) + K.dash(O, Q[0], C.y); }
        h += K.poly(P, 'rgba(56,189,248,0.30)', C.s) + P.map((q, i) => K.tag(q[0] + 13, q[1] - 9, 'ABC'[i], C.s, 15)).join(''); K.set(h);
        const w = [`${L('Rule', 'Reël')}: (x; y) → ${K.val(rule)}`, 'ABC'.split('').map((n, i) => `${n}${K.pt(...T[i])} → ${n}′${K.pt(...I[i])}`).join(' &nbsp; ')];
        if (v.m === 'k') { const A = t => Math.abs((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[2][0] - t[0][0]) * (t[1][1] - t[0][1])) / 2; w.push(`${L('Sides', 'Sye')} × ${f(Math.abs(v.k))}, ${L('area', 'oppervlakte')} ${f(A(T))} → ${f(A(I))} (× k² = ${K.val(f(v.k * v.k))}). ${v.k < 0 ? L('A negative k also turns the shape 180° about the origin.', '\'n Negatiewe k draai die vorm ook 180° om die oorsprong.') : v.k === 0 ? L('With k = 0 everything lands on the origin.', 'Met k = 0 val alles op die oorsprong.') : L('The shape is similar: the angles stay equal.', 'Die vorm is gelykvormig: die hoeke bly gelyk.')}`); } else w.push(L('The image is congruent to the shape: same sides, same angles.', 'Die beeld is kongruent aan die vorm: dieselfde sye, dieselfde hoeke.'));
        K.out(w.join('<br>'));
      });
    }
  });

  // ═══ A triangle to drag ═════════════════════════════════════════
  // o.mode: angles (sum, type, exterior angle) or mid (midpoint theorem)
  add('triangle', {
    t: ['Drag the triangle', 'Sleep die driehoek'],
    h: ['Drag any corner. Look for what changes and what always stays the same.', 'Sleep enige hoekpunt. Kyk wat verander en wat altyd dieselfde bly.'],
    b(K, o) {
      const { L, f, v } = K, T = [[210, 60], [110, 270], [430, 270]], N = 'ABC';
      if (o.mode === 'angles') K.seg('x', [[0, L('Inside angles', 'Binnehoeke')], [1, L('Exterior angle', 'Buitehoek')]], 0);
      K.stage(560, 330, L('A triangle ABC', '\'n Driehoek ABC'));
      T.forEach((p, i) => K.drag(() => p, (x, y) => { const q = [Math.max(40, Math.min(520, x)), Math.max(35, Math.min(290, y))]; if (T.every((r, j) => j === i || K.dist(r, q) > 45) && Math.abs((T[(i + 1) % 3][0] - q[0]) * (T[(i + 2) % 3][1] - q[1]) - (T[(i + 2) % 3][0] - q[0]) * (T[(i + 1) % 3][1] - q[1])) > 3500) [p[0], p[1]] = q; }, C.y, N[i]));
      K.go(() => {
        const [A, B, D] = T, u = 35, g = [[0, 0], [0, 0]]; let an = [K.angle(B, A, D), K.angle(A, B, D)].map(z => Math.round(z)); an.push(180 - an[0] - an[1]);
        const c = [(A[0] + B[0] + D[0]) / 3, (A[1] + B[1] + D[1]) / 3], col = [C.p, C.s, C.g], len = (p, q) => K.dist(p, q) / u; let h = K.poly(T, 'rgba(99,102,241,0.16)', C.w), w;
        const nm = T.map((p, i) => { const d = K.dir(c, p); return K.tag(p[0] + 21 * Math.cos(d), p[1] + 21 * Math.sin(d) + 5, N[i], C.w, 16); }).join('');
        if (o.mode === 'mid') { const M = K.mid(A, B), E = K.mid(A, D); h += K.ln(M, E, C.p, 3) + K.ln(B, D, C.g, 3) + K.dot(...M, C.p) + K.dot(...E, C.p) + K.tag(M[0] - 14, M[1], 'D', C.p) + K.tag(E[0] + 14, E[1], 'E', C.p) + K.side(M, E, 'DE = ' + f(len(M, E)), A.map((z, i) => 2 * M[i] - z), C.p, 14) + K.side(B, D, 'BC = ' + f(len(B, D)), A, C.g) + K.ang(A, M, E, 22, C.y) + K.ang(A, B, D, 22, C.y); w = `${L('D and E are the midpoints of AB and AC.', 'D en E is die middelpunte van AB en AC.')}<br>DE = ${f(len(M, E))} = ½ × ${f(len(B, D))} = ${K.val('½ BC')}<br>AD̂E = AB̂C = ${an[1]}°, ${L('so', 'dus')} ${K.val('DE ∥ BC')} ${L('(corresponding angles are equal)', '(ooreenkomstige hoeke is gelyk)')}`; }
        else { T.forEach((p, i) => { h += K.ang(T[(i + 1) % 3], p, T[(i + 2) % 3], 28, col[i], an[i] + '°'); });
          if (+v.x) { const t = K.dir(B, D), X = [D[0] + 95 * Math.cos(t), D[1] + 95 * Math.sin(t)]; h += K.dash(D, X, C.w, 2) + K.ang(X, D, A, 34, C.y, 180 - an[2] + '°'); w = `${L('Exterior angle at C', 'Buitehoek by C')} = ${K.val(180 - an[2] + '°')}<br>Â + B̂ = ${an[0]}° + ${an[1]}° = ${K.val(an[0] + an[1] + '°')}<br>${L('The exterior angle equals the sum of the two opposite inside angles.', 'Die buitehoek is gelyk aan die som van die twee teenoorstaande binnehoeke.')}`; }
          else { const mx = Math.max(...an), s = [len(A, B), len(B, D), len(A, D)], eq = [Math.abs(an[0] - an[1]) < 2, Math.abs(an[1] - an[2]) < 2, Math.abs(an[0] - an[2]) < 2].filter(Boolean).length; w = `Â + B̂ + Ĉ = ${an.map(z => z + '°').join(' + ')} = ${K.val('180°')}<br>${L('This triangle is', 'Hierdie driehoek is')} ${K.val(mx === 90 ? L('right-angled', 'reghoekig') : mx > 90 ? L('obtuse-angled', 'stomphoekig') : L('acute-angled', 'skerphoekig'))}${eq === 3 ? L(' and almost equilateral', ' en byna gelyksydig') : eq ? L(' and isosceles', ' en gelykbenig') : ''}.<br>${L('The longest side is always opposite the biggest angle.', 'Die langste sy is altyd teenoor die grootste hoek.')}`; } }
        K.set(h + nm); K.out(w);
      });
    }
  });

  // ═══ Quadrilaterals ═════════════════════════════════════════════
  add('quad', {
    t: ['Drag the quadrilateral', 'Sleep die vierhoek'],
    h: ['Choose a quadrilateral and drag its corners. It stays that kind of shape, so the properties that never change are the ones you can use in proofs.', 'Kies \'n vierhoek en sleep sy hoekpunte. Dit bly daardie soort vorm, so die eienskappe wat nooit verander nie, is dié wat jy in bewyse kan gebruik.'],
    b(K, o) {
      const { L, f, v } = K, NM = { par: ['Parallelogram', 'Parallelogram'], rect: ['Rectangle', 'Reghoek'], rhom: ['Rhombus', 'Ruit'], sq: ['Square', 'Vierkant'], kite: ['Kite', 'Vlieër'], trap: ['Trapezium', 'Trapesium'], any: ['Any quadrilateral', 'Enige vierhoek'] };
      let A = [130, 260], B = [360, 260], D = [200, 100], E = [420, 130];
      K.seg('q', (o.q || ['par', 'rect', 'rhom', 'sq', 'kite', 'trap']).map(q => [q, L(...NM[q])]), null, () => { A = [130, 260]; B = [360, 260]; D = [200, 100]; E = [420, 130]; });
      if (!(o.q && o.q[0] === 'any')) { K.row(); K.seg('g', [[1, L('Show diagonals', 'Wys hoeklyne')], [0, L('Show angles', 'Wys hoeke')]], 1); }
      K.stage(560, 330, L('A quadrilateral ABCD', '\'n Vierhoek ABCD'));
      const shape = () => { const q = v.q, d = K.dir(A, B), l = K.dist(A, B), n = [Math.sin(d), -Math.cos(d)], add2 = (p, w, s) => [p[0] + w[0] * s, p[1] + w[1] * s], ad = [D[0] - A[0], D[1] - A[1]], ht = Math.max(40, ad[0] * n[0] + ad[1] * n[1]);
        if (q === 'par') return [A, B, [B[0] + ad[0], B[1] + ad[1]], D]; if (q === 'rect') return [A, B, add2(B, n, ht), add2(A, n, ht)]; if (q === 'sq') return [A, B, add2(B, n, l), add2(A, n, l)];
        if (q === 'rhom') { const a = K.dir(A, D), w = [Math.cos(a) * l, Math.sin(a) * l]; return [A, B, [B[0] + w[0], B[1] + w[1]], [A[0] + w[0], A[1] + w[1]]]; }
        if (q === 'trap') { const top = add2(A, n, ht), al = ad[0] * Math.cos(d) + ad[1] * Math.sin(d), u = [Math.cos(d), Math.sin(d)], D2 = add2(top, u, al), e = (E[0] - D2[0]) * u[0] + (E[1] - D2[1]) * u[1]; return [A, B, add2(D2, u, Math.max(50, e)), D2]; }
        if (q === 'kite') { const X = [D, B], m = (a, b) => [b[0] - a[0], b[1] - a[1]], ax = m(A, E), L2 = ax[0] ** 2 + ax[1] ** 2, p = m(A, B), t = (p[0] * ax[0] + p[1] * ax[1]) / L2, foot = [A[0] + ax[0] * t, A[1] + ax[1] * t]; return [A, B, E, [2 * foot[0] - B[0], 2 * foot[1] - B[1]]]; }
        return [A, B, E, D]; };
      const lim = (x, y) => [Math.max(30, Math.min(530, x)), Math.max(30, Math.min(300, y))];
      K.drag(() => A, (x, y) => { A = lim(x, y); }, C.y, 'A'); K.drag(() => B, (x, y) => { const p = lim(x, y); if (K.dist(p, A) > 50) B = p; }, C.y, 'B');
      K.drag(() => shape()[3], (x, y) => { const p = lim(x, y); if (K.dist(p, A) > 50) D = p; }, C.y, 'D', () => !['sq', 'kite'].includes(v.q)); K.drag(() => shape()[2], (x, y) => { E = lim(x, y); }, C.y, 'C', () => ['trap', 'kite', 'any'].includes(v.q));
      K.go(() => {
        const P = shape(), u = 35, len = (a, b) => K.dist(a, b) / u, c = K.mid(K.mid(P[0], P[2]), K.mid(P[1], P[3])), N = 'ABCD', an = P.map((p, i) => K.angle(P[(i + 3) % 4], p, P[(i + 1) % 4])); let h = K.poly(P, 'rgba(99,102,241,0.16)', C.w), w = [];
        P.forEach((p, i) => { const d = K.dir(c, p); h += K.tag(p[0] + 21 * Math.cos(d), p[1] + 21 * Math.sin(d) + 5, N[i], C.w, 16); if (v.q !== 'any') h += K.side(p, P[(i + 1) % 4], f(len(p, P[(i + 1) % 4]), 1), c, C.b, 15); });
        if (v.q === 'any') { const M = P.map((p, i) => K.mid(p, P[(i + 1) % 4])); h += K.dash(P[0], P[2], C.m) + K.poly(M, 'rgba(244,114,182,0.30)', C.p) + M.map((m, i) => { const d = K.dir(c, m); return K.dot(...m, C.p) + K.tag(m[0] + 17 * Math.cos(d), m[1] + 17 * Math.sin(d) + 5, 'PQRS'[i], C.p, 15); }).join(''); w = [L('P, Q, R and S are the midpoints of the sides.', 'P, Q, R en S is die middelpunte van die sye.'), `PQ = ${f(len(M[0], M[1]))}, SR = ${f(len(M[3], M[2]))}; QR = ${f(len(M[1], M[2]))}, PS = ${f(len(M[0], M[3]))}`, L('Whatever you drag, PQRS stays a ', 'Wat jy ook al sleep, PQRS bly \'n ') + K.val('parallelogram') + L('. Why? In △ABC the midpoint theorem gives PQ = ½AC and PQ ∥ AC; in △ADC it gives the same for SR.', '. Hoekom? In △ABC gee die middelpuntstelling PQ = ½AC en PQ ∥ AC; in △ADC gee dit dieselfde vir SR.')]; }
        else if (+v.g) {
          const [a, b, d, e] = P, x1 = a, x2 = d, q = b, r = e, den = (x1[0] - x2[0]) * (q[1] - r[1]) - (x1[1] - x2[1]) * (q[0] - r[0]), t = ((x1[0] - q[0]) * (q[1] - r[1]) - (x1[1] - q[1]) * (q[0] - r[0])) / den, M = [x1[0] + t * (x2[0] - x1[0]), x1[1] + t * (x2[1] - x1[1])]; const per = Math.abs(K.angle(a, M, b) - 90) < 0.6, ba = Math.abs(len(a, M) - len(M, d)) < 0.03, bb = Math.abs(len(b, M) - len(M, e)) < 0.03, eq = Math.abs(len(a, d) - len(b, e)) < 0.03, yes = L('yes ✓', 'ja ✓'), no = L('no', 'nee');
          h += K.ln(a, d, C.p, 2.4) + K.ln(b, e, C.g, 2.4) + K.ang(a, M, b, per ? 14 : 18, C.y) + K.tag(M[0], M[1] - 14, 'M', C.y, 14);
          w = [`AC = ${f(len(a, d))}, BD = ${f(len(b, e))}`, `${L('Diagonals equal', 'Hoeklyne gelyk')}: ${K.val(eq ? yes : no)} &nbsp; ${L('BD cuts AC in half', 'BD halveer AC')}: ${K.val(ba ? yes : no)} &nbsp; ${L('AC cuts BD in half', 'AC halveer BD')}: ${K.val(bb ? yes : no)} &nbsp; ${L('Perpendicular', 'Loodreg')}: ${K.val(per ? yes : no)}`, L('“Yes” for one drawing can be luck. Drag a corner: does it stay yes?', '“Ja” vir een skets kan geluk wees. Sleep \'n hoekpunt: bly dit ja?')];
        } else { P.forEach((p, i) => { h += K.ang(P[(i + 3) % 4], p, P[(i + 1) % 4], 24, [C.p, C.s, C.p, C.s][i], f(an[i], 0) + '°'); }); w = [`Â = ${f(an[0], 0)}°, B̂ = ${f(an[1], 0)}°, Ĉ = ${f(an[2], 0)}°, D̂ = ${f(an[3], 0)}°`, { par: L('Opposite angles are equal; angles next to each other add up to 180°.', 'Teenoorstaande hoeke is gelyk; aangrensende hoeke tel op tot 180°.'), rect: L('All angles are 90°.', 'Al die hoeke is 90°.'), sq: L('All angles are 90° and all sides are equal.', 'Al die hoeke is 90° en al die sye is gelyk.'), rhom: L('Opposite angles are equal and all sides are equal.', 'Teenoorstaande hoeke is gelyk en al die sye is gelyk.'), kite: L('One pair of opposite angles is equal: B̂ = D̂.', 'Een paar teenoorstaande hoeke is gelyk: B̂ = D̂.'), trap: L('AB ∥ DC, so Â + D̂ = 180° and B̂ + Ĉ = 180°.', 'AB ∥ DC, dus Â + D̂ = 180° en B̂ + Ĉ = 180°.') }[v.q]]; }
        K.set(h); K.out(w.join('<br>'));
      });
    }
  });

  // ═══ Similar triangles; a line parallel to a side; the altitude ═
  add('similar', {
    t: ['Same shape, other size', 'Dieselfde vorm, ander grootte'],
    h: ['Change the scale factor. The angles stay equal; watch the sides and the area.', 'Verander die skaalfaktor. Die hoeke bly gelyk; let op die sye en die oppervlakte.'],
    b(K) {
      const { L, f, v } = K; K.sl('k', L('scale factor k', 'skaalfaktor k'), 0.5, 2.5, 0.25, 2); K.stage(560, 270, L('Two similar triangles', 'Twee gelykvormige driehoeke'));
      K.go(() => { const k = v.k, u = 21, s = [6, 5, 4], x = (36 + 16 - 25) / 12, y = R(16 - x * x), T = (ox, m) => [[ox, 245], [ox + 6 * u * m, 245], [ox + x * u * m, 245 - y * u * m]], P = T(30, 1), Q = T(210, k); let h = '';
        [[P, 1, 'ABC'], [Q, k, 'DEF']].forEach(([t, m, n]) => { const c = [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3], r = Math.min(24, 14 * m + 6); h += K.poly(t, m === 1 && n === 'ABC' ? 'rgba(56,189,248,0.22)' : 'rgba(244,114,182,0.22)', C.w) + K.ang(t[1], t[0], t[2], r, C.p) + K.ang(t[0], t[1], t[2], r, C.s) + K.ang(t[0], t[2], t[1], r, C.g) + [[0, 1, 6], [1, 2, 5], [0, 2, 4]].map(([i, j, l]) => K.side(t[i], t[j], f(l * m), c, C.y, 15)).join('') + t.map((p, i) => { const d = K.dir(c, p); return K.tag(p[0] + (i < 2 ? (i ? 14 : -14) : 0), p[1] + (i < 2 ? -4 : -9), n[i], C.w, 15); }).join(''); });
        K.set(h); K.out(`DE/AB = ${f(6 * k)}/6, EF/BC = ${f(5 * k)}/5, DF/AC = ${f(4 * k)}/4: ${L('all equal to', 'almal gelyk aan')} ${K.val(f(k))}<br>${L('Perimeter', 'Omtrek')}: 15 → ${f(15 * k)} (× ${K.val(f(k))}) &nbsp; ${L('Area', 'Oppervlakte')}: ${f(3 * y)} → ${f(3 * y * k * k)} (× k² = ${K.val(f(k * k, 4))})<br>△ABC ||| △DEF`); });
    }
  });
  add('ratio', {
    t: ['A line parallel to one side', '\'n Lyn ewewydig aan een sy'],
    h: ['Slide the line DE and drag A. Compare how DE cuts the two sides.', 'Skuif die lyn DE en sleep A. Vergelyk hoe DE die twee sye sny.'],
    b(K, o) {
      const { L, f, v } = K; let A = [230, 45]; const B = [90, 280], D = [470, 280]; K.sl('t', L('Position of DE', 'Posisie van DE'), 20, 80, 5, 60, '%'); K.stage(560, 325, L('A triangle with a line parallel to its base', '\'n Driehoek met \'n lyn ewewydig aan die basis')); K.drag(() => A, (x, y) => { A = [Math.max(60, Math.min(500, x)), Math.max(30, Math.min(150, y))]; }, C.y, 'A');
      K.go(() => { const t = v.t / 100, u = 32, at = (p, q) => p.map((z, i) => z + (q[i] - z) * t), P = at(A, B), Q = at(A, D), l = (a, b) => K.dist(a, b) / u; let h = K.poly([A, B, D], 'rgba(99,102,241,0.12)', C.w) + K.poly([A, P, Q], 'rgba(244,114,182,0.20)', 'none') + K.ln(P, Q, C.p, 3) + K.side(A, P, f(l(A, P)), D, C.s) + K.side(P, B, f(l(P, B)), D, C.g) + K.side(A, Q, f(l(A, Q)), B, C.s) + K.side(Q, D, f(l(Q, D)), B, C.g) + K.side(P, Q, f(l(P, Q)), A.map((z, i) => i ? 999 : z), C.p, 14) + K.side(B, D, f(l(B, D)), A, C.y) + K.tag(A[0], A[1] - 14, 'A') + K.tag(B[0] - 14, B[1] + 14, 'B') + K.tag(D[0] + 14, D[1] + 14, 'C') + K.tag(P[0] + 14, P[1] + 20, 'D', C.p) + K.tag(Q[0] - 14, Q[1] + 20, 'E', C.p); K.set(h);
        K.out(`AD/DB = ${f(l(A, P))}/${f(l(P, B))} = ${K.val(f(t / (1 - t)))} &nbsp; AE/EC = ${f(l(A, Q))}/${f(l(Q, D))} = ${K.val(f(t / (1 - t)))}<br>${L('DE ∥ BC, so the two sides are cut in the same ratio.', 'DE ∥ BC, dus word die twee sye in dieselfde verhouding gesny.')}<br>△ADE ||| △ABC: DE/BC = AD/AB = ${K.val(f(t))}, ${L('area', 'oppervlakte')} △ADE / △ABC = ${f(t)}² = ${K.val(f(t * t, 4))}`); });
    }
  });
  add('altitude', {
    t: ['Three similar triangles in one', 'Drie gelykvormige driehoeke in een'],
    h: ['Drag A along the half circle, so that angle A stays 90°. The altitude AD makes two smaller triangles, similar to the big one.', 'Sleep A langs die halfsirkel, sodat hoek A 90° bly. Die hoogtelyn AD maak twee kleiner driehoeke, gelykvormig aan die grote.'],
    b(K) {
      const { L, f } = K, B = [80, 265], D = [480, 265], O = [280, 265], r = 200; let a = 1.95; K.stage(560, 310, L('A right-angled triangle with its altitude', '\'n Reghoekige driehoek met sy hoogtelyn')); const A = () => [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)]; K.drag(A, (x, y) => { a = Math.max(0.6, Math.min(2.55, Math.atan2(Math.max(5, O[1] - y), x - O[0]))); }, C.y, 'A');
      K.go(() => { const P = A(), F = [P[0], 265], u = 40, l = (p, q) => K.dist(p, q) / u, bd = l(B, F), dc = l(F, D), ad = l(P, F), ab = l(P, B), ac = l(P, D); K.set(`<path d="M80 265A200 200 0 0 1 480 265" fill="none" stroke="${C.m}" stroke-width="1.4" stroke-dasharray="4 6"/>` + K.poly([P, B, F], 'rgba(56,189,248,0.25)', C.w) + K.poly([P, F, D], 'rgba(158,212,60,0.25)', C.w) + K.ang(B, P, D, 16, C.w) + K.ang(P, F, D, 14, C.w) + K.ang(P, B, F, 28, C.p) + K.ang(F, P, D, 34, C.p) + K.ang(P, D, F, 28, C.y) + K.ang(B, P, F, 34, C.y) + K.side(B, F, f(bd), P, C.s) + K.side(F, D, f(dc), P, C.g) + K.side(P, B, f(ab), D) + K.side(P, D, f(ac), B) + K.tag(F[0] + 8, (P[1] + 265) / 2, f(ad), C.p, 14, 'start') + K.tag(B[0] - 14, 270, 'B') + K.tag(D[0] + 14, 270, 'C') + K.tag(F[0], 302, 'D') + K.tag(P[0], P[1] - 15, 'A'));
        K.out(`△ABC ||| △DBA ||| △DAC<br>AB² = ${f(ab * ab)} = BD × BC = ${f(bd)} × 10 &nbsp; AC² = ${f(ac * ac)} = DC × BC = ${f(dc)} × 10<br>AD² = ${f(ad * ad)} = BD × DC &nbsp; ${L('Add the first two', 'Tel die eerste twee op')}: ${K.val('AB² + AC² = BC(BD + DC) = BC²')} — ${L('Pythagoras.', 'Pythagoras.')}`); });
    }
  });

  // ═══ Angle pairs ════════════════════════════════════════════════
  add('angles', {
    t: ['Angles that belong together', 'Hoeke wat bymekaar hoort'],
    h: ['Choose a pair and move the arm.', 'Kies \'n paar en beweeg die arm.'],
    b(K, o) {
      const { L, v } = K, M = { c: [L('Complementary (90°)', 'Komplementêr (90°)'), 90], s: [L('On a straight line (180°)', 'Op \'n reguit lyn (180°)'), 180], v: [L('Vertically opposite', 'Regoorstaande'), 180], p: [L('Around a point (360°)', 'Om \'n punt (360°)'), 360] };
      const pick = m => { sl.range(5, M[m][1] === 360 ? 175 : M[m][1] - 5); }; K.seg('m', o.m.map(m => [m, M[m][0]]), o.m[0], pick); K.row(); const sl = K.sl('a', 'a', 5, 85, 5, 40, '°'); pick(o.m[0]);
      K.stage(560, 280, L('Lines that make angles', 'Lyne wat hoeke maak'));
      K.go(() => { const m = v.m, a = v.a, O = [280, m === 'c' || m === 's' ? 240 : 145], r = m === 'v' || m === 'p' ? 125 : 200, P = d => [O[0] + r * Math.cos(d * PI / 180), O[1] - r * Math.sin(d * PI / 180)]; let h = '', w; const big = (from, to, col, t) => { let q = '', s = (to - from); const n = Math.ceil(s / 60), rr = 44; q = K.poly([O, ...[...Array(31)].map((_, i) => { const d = (from + s * i / 30) * PI / 180; return [O[0] + rr * Math.cos(d), O[1] - rr * Math.sin(d)]; })], col, 'none', 'fill-opacity="0.35"'); const d = (from + s / 2) * PI / 180; return q + K.tag(O[0] + 68 * Math.cos(d), O[1] - 68 * Math.sin(d) + 5, t, col, 16); };
        if (m === 'c') { h = big(0, a, C.p, a + '°') + big(a, 90, C.s, 90 - a + '°') + [0, a, 90].map(d => K.ln(O, P(d), C.w, 2.4)).join(''); w = `${a}° + ${90 - a}° = ${K.val('90°')} — ${L('complementary angles', 'komplementêre hoeke')}`; }
        if (m === 's') { h = big(0, a, C.p, a + '°') + big(a, 180, C.s, 180 - a + '°') + [0, a, 180].map(d => K.ln(O, P(d), C.w, 2.4)).join(''); w = `${a}° + ${180 - a}° = ${K.val('180°')} — ${L('supplementary angles on a straight line', 'supplementêre hoeke op \'n reguit lyn')}`; }
        if (m === 'v') { h = big(0, a, C.p, a + '°') + big(a, 180, C.s, 180 - a + '°') + big(180, 180 + a, C.p, a + '°') + big(180 + a, 360, C.s, 180 - a + '°') + K.ln(P(0), P(180), C.w, 2.4) + K.ln(P(a), P(a + 180), C.w, 2.4); w = `${L('Both pink angles are', 'Albei pienk hoeke is')} ${K.val(a + '°')}: ${L('each one makes 180° with the same blue angle.', 'elkeen maak 180° met dieselfde blou hoek.')}`; }
        if (m === 'p') { h = big(0, a, C.p, a + '°') + big(a, a + 120, C.s, '120°') + big(a + 120, 360, C.g, 240 - a + '°') + [0, a, a + 120].map(d => K.ln(O, P(d), C.w, 2.4)).join(''); w = `${a}° + 120° + ${240 - a}° = ${K.val('360°')} — ${L('angles around a point', 'hoeke om \'n punt')}`; }
        K.set(h + K.dot(...O, C.w)); K.out(w); });
    }
  });

  // ═══ Two towns, a tower: Euler etc. are in solid; optimisation box ═
  add('box', {
    t: ['Fold the biggest box', 'Vou die grootste boks'],
    h: ['Cut a square x from every corner of a 12 by 12 card and fold it up. Which x gives the biggest volume?', 'Sny \'n vierkant x uit elke hoek van \'n 12 by 12 kaart en vou dit op. Watter x gee die grootste volume?'],
    b(K) {
      const { L, f, v } = K; K.sl('x', 'x', 0.25, 5.75, 0.25, 1); K.stage(560, 300, L('A card, and the graph of its volume', '\'n Kaart, en die grafiek van sy volume'));
      K.go(() => { const x = v.x, V = z => z * (12 - 2 * z) ** 2, u = 17, o = 22, G = K.plane(0, 6, 0, 140, { box: [290, 20, 545, 268], nx: 'x', ny: 'V', sx: 1, sy: 20 }); let h = K.rect(o, 45, 12 * u, 12 * u, 'rgba(99,102,241,0.22)', C.w); [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j]) => { h += K.rect(o + i * (12 - x) * u, 45 + j * (12 - x) * u, x * u, x * u, C.bg, C.m, 'stroke-dasharray="4 4"'); }); const a = x * u, b = (12 - x) * u; h += K.poly([[o + a, 45 + a], [o + b, 45 + a], [o + b, 45 + b], [o + a, 45 + b]], 'rgba(158,212,60,0.25)', C.y, 'stroke-dasharray="6 5"') + K.tag(o + 6 * u, 45 + 6 * u + 5, f(12 - 2 * x) + ' × ' + f(12 - 2 * x), C.g) + K.tag(o + 6 * u, 36, '12', C.m) + K.tag(o + a / 2, 45 + 12 * u + 18, 'x = ' + f(x), C.y, 14, 'start'); h += G.html + G.plot(V, C.b, 2.6, 0, 6) + K.dash(G.P(x, 0), G.P(x, V(x)), C.y) + K.dot(...G.P(x, V(x)), C.y, 6); K.set(h);
        const d = 144 - 96 * x + 12 * x * x; K.out(`V = x(12 − 2x)² = ${f(x)} × ${f(12 - 2 * x)}² = ${K.val(f(V(x)))}<br>dV/dx = 12x² − 96x + 144 = ${K.val(f(d))} ${Math.abs(d) < 1e-6 ? L('— zero: the graph is flat, so this is the maximum.', '— nul: die grafiek is plat, so dit is die maksimum.') : d > 0 ? L('(positive: V still grows)', '(positief: V word nog groter)') : L('(negative: V is getting smaller)', '(negatief: V word kleiner)')}`); });
    }
  });
})();
