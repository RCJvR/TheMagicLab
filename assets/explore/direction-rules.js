/* Gr12 Direction rules. The field is at right angles to the page (× into, • out of); the rod is vertical.
 *  Motor effect:     force F = I·L × B  (Fleming's left hand).  B into the page, I up → F to the left.
 *  Generator effect: current direction = v × B (Fleming's right hand). B into the page, v right → I up; the force on
 *    that current is opposite to v (Lenz).
 *  Straight wire:    right-hand grip. Current out of the page → field anticlockwise.
 *  The learner answers first; the answer is computed from the cross product, never stored.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, text } = MLX;
  const T = {
    aria: { en: 'Direction rules', af: 'Rigtingreëls' }, v: { en: 'Situation', af: 'Situasie' }, mot: { en: 'Motor effect', af: 'Motoreffek' }, gen: { en: 'Generator effect', af: 'Generatoreffek' }, wire: { en: 'Straight wire', af: 'Reguit draad' },
    B: { en: 'Magnetic field', af: 'Magneetveld' }, inn: { en: 'Into the page ×', af: 'In die bladsy in ×' }, out: { en: 'Out of the page •', af: 'Uit die bladsy uit •' }, I: { en: 'Conventional current', af: 'Konvensionele stroom' }, up: { en: 'Up', af: 'Op' }, down: { en: 'Down', af: 'Af' },
    mv: { en: 'Rod moves', af: 'Staaf beweeg' }, left: { en: 'Left', af: 'Links' }, right: { en: 'Right', af: 'Regs' }, cw: { en: 'Clockwise', af: 'Kloksgewys' }, acw: { en: 'Anticlockwise', af: 'Antikloksgewys' },
    qm: { en: 'Which way is the force on the rod?', af: 'In watter rigting is die krag op die staaf?' }, qg: { en: 'Which way does the induced current flow?', af: 'In watter rigting vloei die geïnduseerde stroom?' }, qw: { en: 'Which way do the field lines run?', af: 'In watter rigting loop die veldlyne?' },
    ok: { en: 'Correct', af: 'Reg' }, no: { en: 'Not quite', af: 'Nie heeltemal nie' }, sc: { en: 'Your score', af: 'Jou telling' }, nw: { en: 'New question', af: 'Nuwe vraag' },
    hm: { en: 'Left hand: first finger = field, second finger = current, thumb = force.', af: 'Linkerhand: wysvinger = veld, middelvinger = stroom, duim = krag.' },
    hg: { en: 'Right hand: first finger = field, thumb = motion, second finger = induced current.', af: 'Regterhand: wysvinger = veld, duim = beweging, middelvinger = geïnduseerde stroom.' },
    hw: { en: 'Right hand: point your thumb along the current. Your fingers curl the way the field runs.', af: 'Regterhand: wys met jou duim in die rigting van die stroom. Jou vingers krul in die rigting van die veld.' },
    lenz: { en: 'The induced current feels a force opposite to the motion, as Lenz’s law says.', af: 'Die geïnduseerde stroom ondervind ’n krag teen die beweging in, soos Lenz se wet sê.' }, motion: { en: 'motion', af: 'beweging' }, force: { en: 'force F', af: 'krag F' }, cur: { en: 'current I', af: 'stroom I' },
  };
  const S = { v: 'mot', B: -1, i: 1, m: 1, ans: null, right: 0, n: 0, x: 0 };
  // answer: −1/+1. motor: force in x; generator: current in y; wire: +1 anticlockwise (current out of the page)
  const truth = () => S.v === 'mot' ? S.i * S.B : S.v === 'gen' ? -S.m * S.B : S.i;
  const ui = MLX.layout(root, { height: w => w < 640 ? 300 : 400, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const c0 = MLX.card(ui.side); const segV = MLX.seg(c0, { label: T.v, options: [['mot', T.mot], ['gen', T.gen], ['wire', T.wire]], value: S.v, onChange: v => { S.v = v; fresh(); } });
  const box = MLX.h('div', { style: 'display:contents' }); ui.side.appendChild(box);
  const lp = MLX.loop(ui.cv.el, dt => { S.x += dt; if (S.x > 2.2) { S.x = 2.2; lp.stop(); } ui.cv.draw(); });
  function build() {
    box.innerHTML = ''; const q = MLX.card(box, S.v === 'mot' ? T.qm : S.v === 'gen' ? T.qg : T.qw);
    const o = S.v === 'mot' ? [[-1, T.left], [1, T.right]] : S.v === 'gen' ? [[1, T.up], [-1, T.down]] : [[-1, T.cw], [1, T.acw]];
    MLX.seg(q, { options: o, value: S.ans, onChange: v => { const first = S.ans == null; S.ans = v; if (first) { S.n++; if (v === truth()) S.right++; } S.x = MLX.reducedMotion ? 2.2 : 0; lp.start(); update(); } });
    S.ro = MLX.readout(q, [['s', T.sc]]);
    MLX.button(q, T.nw, () => { const old = [S.B, S.i, S.m].join(); do { S.B = Math.random() < 0.5 ? 1 : -1; S.i = Math.random() < 0.5 ? 1 : -1; S.m = Math.random() < 0.5 ? 1 : -1; } while ([S.B, S.i, S.m].join() === old); fresh(); }, 'primary');
    const k = MLX.card(box);
    if (S.v !== 'wire') MLX.seg(k, { label: T.B, options: [[-1, T.inn], [1, T.out]], value: S.B, onChange: v => { S.B = v; fresh(); } });
    if (S.v === 'mot') MLX.seg(k, { label: T.I, options: [[1, T.up], [-1, T.down]], value: S.i, onChange: v => { S.i = v; fresh(); } });
    if (S.v === 'gen') MLX.seg(k, { label: T.mv, options: [[-1, T.left], [1, T.right]], value: S.m, onChange: v => { S.m = v; fresh(); } });
    if (S.v === 'wire') MLX.seg(k, { label: T.I, options: [[-1, T.inn], [1, T.out]], value: S.i, onChange: v => { S.i = v; fresh(); } });
  }
  function fresh() { S.ans = null; S.x = 0; lp.stop(); build(); update(); }
  function name() { const t = truth(); return L(S.v === 'mot' ? (t < 0 ? T.left : T.right) : S.v === 'gen' ? (t > 0 ? T.up : T.down) : (t > 0 ? T.acw : T.cw)).toLowerCase(); }
  function update() {
    S.ro.set('s', S.right + ' / ' + S.n); const hint = L(S.v === 'mot' ? T.hm : S.v === 'gen' ? T.hg : T.hw);
    ui.setCaption(S.ans == null ? hint : L(S.ans === truth() ? T.ok : T.no) + ': ' + name() + '. ' + hint + (S.v === 'gen' ? ' ' + L(T.lenz) : ''));
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  function arrow(x, x1, y1, x2, y2, col, w) { const a = Math.atan2(y2 - y1, x2 - x1), h = 8 + w * 1.4; x.strokeStyle = x.fillStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2 - h * 0.8 * Math.cos(a), y2 - h * 0.8 * Math.sin(a)); x.stroke(); x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)); x.lineTo(x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)); x.fill(); }
  function sym(x, cx, cy, r, s, col) { x.strokeStyle = x.fillStyle = col; x.lineWidth = 1.6; if (s > 0) { x.beginPath(); x.arc(cx, cy, r * 0.42, 0, 7); x.fill(); } else { x.beginPath(); x.moveTo(cx - r * .7, cy - r * .7); x.lineTo(cx + r * .7, cy + r * .7); x.moveTo(cx + r * .7, cy - r * .7); x.lineTo(cx - r * .7, cy + r * .7); x.stroke(); } }
  function draw(x, W, H) {
    const c = MLX.colors(), cx = W / 2, cy = H / 2, IC = '#f59e0b', FC = c.accent, MC = c.light ? '#2563eb' : '#7cb8ff', show = S.ans != null, t = truth(); x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    if (S.v === 'wire') {
      const rs = [0.16, 0.27, 0.38].map(k => k * H);
      rs.forEach((r, i) => { x.strokeStyle = show ? FC : c.line; x.lineWidth = show ? 2 : 1.5; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
        if (show) for (let k = 0; k < 4; k++) { const th = k * Math.PI / 2 + 0.4 + i * 0.3 - t * S.x * 0.35, d = -t, px = cx + r * Math.cos(th), py = cy + r * Math.sin(th), an = th + d * Math.PI / 2; arrow(x, px - 8 * Math.cos(an), py - 8 * Math.sin(an), px + 8 * Math.cos(an), py + 8 * Math.sin(an), FC, 2); } });
      x.fillStyle = c.stage; x.strokeStyle = IC; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, 17, 0, 7); x.fill(); x.stroke(); sym(x, cx, cy, 14, S.i, IC);
      text(x, L(T.cur), cx, cy + 34, { size: 13, weight: 700, align: 'center', color: IC }); return;
    }
    const st = W < 640 ? 44 : 56, ox = (W % st) / 2 + st / 2, oy = (H % st) / 2 + st / 2;
    for (let i = ox; i < W; i += st) for (let j = oy; j < H; j += st) sym(x, i, j, 8, S.B, c.text3);
    text(x, 'B', 12, 22, { size: 15, weight: 800, color: c.text2 });
    const dir = S.v === 'mot' ? (show ? t : 0) : S.m, dist = Math.min(W * 0.22, 130) * (S.v === 'mot' ? Math.min(1, S.x / 2.2) : (show ? Math.min(1, S.x / 2.2) : 0)), rx = cx + dir * dist, y1 = cy - H * 0.33, y2 = cy + H * 0.33;
    x.strokeStyle = c.light ? '#9aa3ad' : '#c5ccd6'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(rx, y1); x.lineTo(rx, y2); x.stroke(); x.lineCap = 'butt';
    const iy = S.v === 'mot' ? S.i : show ? t : 0;
    if (iy) { arrow(x, rx, cy + iy * 46 + 40 * 0, rx, cy - iy * 46, IC, 4); { const s = L(T.cur), right = dir <= 0, w = (x.font = '700 13px "Cabinet Grotesk", sans-serif', x.measureText(s).width), lx = right ? rx + 14 : rx - 14 - w; x.fillStyle = c.stage; x.fillRect(lx - 4, cy - 12, w + 8, 20); text(x, s, lx, cy + 3, { size: 13, weight: 700, color: IC }); } }
    if (S.v === 'gen') { arrow(x, rx + S.m * 12, y2 - 14, rx + S.m * 82, y2 - 14, MC, 4); text(x, L(T.motion), rx + S.m * 46, y2 + 6, { size: 13, weight: 700, align: 'center', color: MC }); }
    if (show) { const fd = S.v === 'mot' ? t : t * S.B, fy = S.v === 'mot' ? cy : y1 + 22; arrow(x, rx + fd * 12, fy, rx + fd * 82, fy, FC, 5); text(x, L(T.force), rx + fd * 46, fy - 13, { size: 13, weight: 700, align: 'center', color: FC }); }
  }
  window.DirectionRules = { S, truth, name, set(o) { Object.assign(S, o); if (o.v) segV.set(o.v); fresh(); if ('ans' in o) { S.ans = o.ans; S.x = 2.2; update(); } } };
  fresh();
});
