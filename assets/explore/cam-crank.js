/* Gr8 Simple machines and gears — cams, the crank and the wedge.
 * Cams: a flat follower rests on the turning cam; its height is the highest
 * point of the cam profile under it, so the follower's motion is set entirely
 * by the cam's shape (plotted live against the angle turned).
 * Crank and slider: piston position x = r·cosθ + √(l² − r²·sin²θ).
 * Wedge: pushing it a distance d sideways lifts the block by d·tan(angle);
 * ideal mechanical advantage = 1 / tan(angle) (ignoring friction).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'A rotating cam or crank with its follower, and a graph of the follower movement', af: '\'n Draaiende nok of kruk met sy volger, en \'n grafiek van die volger se beweging' },
    mech: { en: 'Mechanism', af: 'Meganisme' },
    ecc: { en: 'Eccentric cam', af: 'Eksentriese nok' }, pear: { en: 'Pear cam', af: 'Peernok' }, snail: { en: 'Snail cam', af: 'Slaknok' },
    crank: { en: 'Crank and slider', af: 'Kruk en skuifstuk' }, wedge: { en: 'Wedge', af: 'Wig' },
    speed: { en: 'Turning speed', af: 'Draaispoed' }, size: { en: 'Offset / crank length', af: 'Afwyking / kruklengte' },
    angle: { en: 'Wedge angle', af: 'Wighoek' }, push: { en: 'Push distance', af: 'Drukafstand' },
    res: { en: 'Movement', af: 'Beweging' }, stroke: { en: 'Follower rises by (stroke)', af: 'Volger styg met (slag)' },
    turn: { en: 'Shaft angle', af: 'Ashoek' }, lift: { en: 'Block lifted', af: 'Blok gelig' }, ma: { en: 'Mechanical advantage (ideal)', af: 'Meganiese voordeel (ideaal)' },
    follower: { en: 'follower', af: 'volger' }, shaft: { en: 'shaft', af: 'as' }, rod: { en: 'connecting rod', af: 'verbindingstang' }, piston: { en: 'piston', af: 'suier' },
    graph: { en: 'follower height over one turn', af: 'volgerhoogte oor een draai' }, rot: { en: 'rotary', af: 'rotasie' }, recip: { en: 'reciprocating', af: 'wissel' },
  };
  const CAP = {
    ecc: { en: 'An off-centre disc: the follower rises and falls smoothly and evenly — rotary motion becomes reciprocating motion.', af: '\'n Skyf wat nie in die middel gemonteer is nie: die volger styg en daal glad en eweredig — rotasiebeweging word wisselbeweging.' },
    pear: { en: 'The round part of a pear cam keeps the follower still (a pause, or dwell); the point lifts it and lets it fall.', af: 'Die ronde deel van \'n peernok hou die volger stil (\'n rustyd); die punt lig dit en laat dit val.' },
    snail: { en: 'A snail cam lifts the follower slowly through one turn, then it drops suddenly at the step. It can only turn one way.', af: '\'n Slaknok lig die volger stadig oor een draai, dan val dit skielik by die trappie. Dit kan net een kant toe draai.' },
    crank: { en: 'The crank is an offset pivot: the piston moves back and forth evenly. A longer crank gives a longer stroke. In an engine it works the other way round.', af: 'Die kruk is \'n draaipunt wat uit die middel is: die suier beweeg eweredig heen en weer. \'n Langer kruk gee \'n langer slag. In \'n enjin werk dit andersom.' },
  };
  let mode = 'ecc', speed = 1, size = 20, angle = 15, push = 0, th = 0, hist = [];
  const ui = MLX.layout(root, { height: (w) => Math.max(270, Math.min(340, Math.round(w * 0.42))), ariaLabel: T.aria, draw });
  const c1 = MLX.card(ui.side, T.mech);
  MLX.seg(c1, { options: [['ecc', T.ecc], ['pear', T.pear], ['snail', T.snail], ['crank', T.crank], ['wedge', T.wedge]], value: mode, onChange: (v) => { mode = v; hist = []; controls(); update(); } });
  const sp = MLX.slider(c1, { label: T.speed, min: 0, max: 3, step: 0.25, value: speed, fmt: (v) => num(v, 2) + '×', onInput: (v) => { speed = v; } });
  const sz = MLX.slider(c1, { label: T.size, min: 10, max: 30, step: 1, value: size, fmt: (v) => v + ' mm', onInput: (v) => { size = v; hist = []; update(); } });
  const an = MLX.slider(c1, { label: T.angle, min: 5, max: 45, step: 1, value: angle, fmt: (v) => v + '°', onInput: (v) => { angle = v; update(); } });
  const pu = MLX.slider(c1, { label: T.push, min: 0, max: 100, step: 1, value: push, fmt: (v) => v + ' mm', onInput: (v) => { push = v; update(); } });
  const c2 = MLX.card(ui.side, T.res);
  const ro = MLX.readout(c2, [['a', T.stroke], ['b', T.turn]]);
  const rlab = c2.querySelectorAll('.mlx-row span:first-child');
  function controls() {
    const w = mode === 'wedge';
    sp.el.style.display = w ? 'none' : ''; sz.el.style.display = w || mode === 'pear' || mode === 'snail' ? 'none' : '';
    an.el.style.display = w ? '' : 'none'; pu.el.style.display = w ? '' : 'none';
    rlab[0].textContent = L(w ? T.lift : T.stroke); rlab[1].textContent = L(w ? T.ma : T.turn);
  }

  // cam profiles in mm: radius at angle φ (cam frame)
  function camR(phi) {
    phi = ((phi % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    if (mode === 'ecc') { const R = 45, e = size; const c = Math.cos(phi), s2 = Math.sin(phi); return e * c + Math.sqrt(R * R - e * e * s2 * s2); }
    if (mode === 'pear') return 35 + 32 * Math.pow(Math.max(0, Math.cos(phi)), 4);
    return 32 + 34 * (phi / (2 * Math.PI));          // snail: grows, then steps back
  }
  // knife-edge follower straight above the shaft (the cam turns clockwise):
  // its height is the cam's radius at the point directly underneath
  function camLift(theta) { return camR(Math.PI / 2 + theta); }
  const ROD = 90;
  const crankX = (theta) => size * Math.cos(theta) + Math.sqrt(ROD * ROD - size * size * Math.sin(theta) ** 2);
  function stroke() {
    if (mode === 'crank') return 2 * size;
    let lo = 1e9, hi = -1e9; for (let k = 0; k < 90; k++) { const v = camLift(k / 90 * 2 * Math.PI); lo = Math.min(lo, v); hi = Math.max(hi, v); } return hi - lo;
  }
  function update() {
    if (mode === 'wedge') {
      const t = Math.tan(angle * Math.PI / 180);
      ro.set('a', num(push * t, 1) + ' mm'); ro.set('b', num(1 / t, 1));
      ui.setCaption({ en: `Pushing the wedge ${push} mm sideways lifts the block ${num(push * t, 1)} mm. A thinner wedge (smaller angle) lifts less per push, but multiplies the force more: about ${num(1 / t, 1)}× without friction.`, af: `As die wig ${push} mm sywaarts gedruk word, lig dit die blok ${num(push * t, 1)} mm. 'n Dunner wig (kleiner hoek) lig minder per druk, maar vermenigvuldig die krag meer: omtrent ${num(1 / t, 1)}× sonder wrywing.` });
    } else { ro.set('a', num(stroke(), 0) + ' mm'); ui.setCaption(CAP[mode]); }
    ui.cv.draw();
  }

  function draw(ctx, W, H) {
    const A = MLX.art; ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, W, H);
    if (mode === 'wedge') return drawWedge(ctx, W, H);
    const s = Math.min(1.5, H / 260), cx = W * 0.22, cy = H * 0.66;
    let followerY;
    if (mode === 'crank') {
      // vertical crank and slider: crank pin on a circle, rod up to the piston
      const px = cx + size * s * Math.cos(th - Math.PI / 2), py = cy + size * s * Math.sin(th - Math.PI / 2);
      const x = crankX(th), pistonY = cy - x * s;
      ctx.strokeStyle = 'rgba(226,232,240,0.2)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(cx, cy, size * s, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      A.ball(ctx, cx, cy, (size + 14) * s, '#5d6879'); A.tube(ctx, (c) => { c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); }, 17, '#8b97a8');
      A.tube(ctx, (c) => { c.beginPath(); c.moveTo(px, py); c.lineTo(cx, pistonY); }, 10, '#b3bfce');
      const top = cy - (ROD + size) * s - 24, wl = (2 * size) * s + 30; [cx - 30, cx + 23].forEach((x) => { ctx.fillStyle = A.cyl(ctx, x, x + 7, '#6b7688', true); ctx.fillRect(x, top, 7, wl); }); ctx.fillStyle = A.cyl(ctx, top - 7, top, '#6b7688'); ctx.fillRect(cx - 30, top - 7, 60, 7);
      ctx.fillStyle = A.cyl(ctx, cx - 22, cx + 22, '#e8924a', true); MLX.roundRect(ctx, cx - 22, pistonY - 18, 44, 26, 3); ctx.fill(); ctx.fillStyle = '#4a2a10'; ctx.fillRect(cx - 22, pistonY - 13, 44, 2); ctx.fillRect(cx - 22, pistonY - 8, 44, 2); A.ball(ctx, cx, pistonY, 5, '#c3ccd8');
      A.ball(ctx, px, py, 5.5, '#c3ccd8');
      text(ctx, T.piston, cx + 36, pistonY - 4, { size: 11, weight: 700, color: '#fcd34d' });
      text(ctx, T.rod, cx + 38, (py + pistonY) / 2 + 8, { size: 11, color: 'rgba(226,232,240,0.6)' });
      followerY = x - (ROD - size);
    } else {
      // cam outline, rotated by th
      { const R = 66 * s, g = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.5, R * 0.1, cx, cy, R * 1.1); g.addColorStop(0, '#cfd8e4'); g.addColorStop(0.5, '#8b97a8'); g.addColorStop(1, '#48525f'); ctx.fillStyle = g; } ctx.strokeStyle = '#2b323c'; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let k = 0; k <= 180; k++) { const phi = k / 180 * 2 * Math.PI, r = camR(phi) * s, a = -(phi - th); const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      const lift = camLift(th) * s;
      const gt = cy - 158 * s; [cx - 14, cx + 6].forEach((x) => { ctx.fillStyle = A.cyl(ctx, x, x + 8, '#6b7688', true); ctx.fillRect(x, gt, 8, 46 * s); });   // the guide is fixed; only the follower moves
      ctx.fillStyle = A.cyl(ctx, cx - 7, cx + 7, '#e8924a', true); ctx.beginPath(); ctx.moveTo(cx, cy - lift); ctx.lineTo(cx - 7, cy - lift - 12); ctx.lineTo(cx + 7, cy - lift - 12); ctx.closePath(); ctx.fill(); ctx.fillRect(cx - 5, cy - lift - 102 * s, 10, 102 * s - 12);
      text(ctx, T.follower, cx + 14, cy - lift - 16, { size: 11, weight: 700, color: '#fcd34d' });
      followerY = camLift(th) - 30;
    }
    A.ball(ctx, cx, cy, 8, '#5d6879');
    text(ctx, T.shaft, cx, cy + 22, { size: 11, align: 'center', color: 'rgba(226,232,240,0.6)' });
    // rotation arrow
    ctx.strokeStyle = 'rgba(147,197,253,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 16, -2.2, -0.3); ctx.stroke();   // clockwise
    // graph: follower height against angle turned
    const gx0 = W * 0.42, gx1 = W - 18, gy0 = 30, gy1 = H - 34;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; ctx.strokeRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
    text(ctx, T.graph, gx0, gy0 - 10, { size: 11, weight: 700, color: 'rgba(226,232,240,0.6)' });
    ['0°', '90°', '180°', '270°', '360°'].forEach((l, i) => text(ctx, l, gx0 + i / 4 * (gx1 - gx0), gy1 + 15, { size: 10, mono: true, align: 'center', color: 'rgba(226,232,240,0.5)' }));
    const val = (t) => mode === 'crank' ? crankX(t) - (ROD - size) : camLift(t) - 30;
    let lo = 1e9, hi = -1e9; for (let k = 0; k <= 90; k++) { const v = val(k / 90 * 2 * Math.PI); lo = Math.min(lo, v); hi = Math.max(hi, v); }
    const Y = (v) => gy1 - 10 - (v - lo) / Math.max(1, hi - lo) * (gy1 - gy0 - 30);
    ctx.strokeStyle = 'rgba(245,158,11,0.35)'; ctx.lineWidth = 2; ctx.beginPath();
    for (let k = 0; k <= 120; k++) { const t = k / 120 * 2 * Math.PI, x = gx0 + k / 120 * (gx1 - gx0); k ? ctx.lineTo(x, Y(val(t))) : ctx.moveTo(x, Y(val(t))); } ctx.stroke();
    const tm = ((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), mx = gx0 + tm / (2 * Math.PI) * (gx1 - gx0);
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(mx, Y(followerY), 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(167,139,250,0.6)'; ctx.beginPath(); ctx.moveTo(mx, gy0); ctx.lineTo(mx, gy1); ctx.stroke();
    ro.set('b', Math.round(tm * 180 / Math.PI) + '°');
  }
  function drawWedge(ctx, W, H) {
    const A = MLX.art, t = Math.tan(angle * Math.PI / 180), gy = H - 40, sc = Math.min(2.2, W / 360);
    const len = 150 * sc, ht = len * t, bw = 60 * sc * 0.7, bh = 40 * sc * 0.7;
    const bx = W * 0.55;                                   // the block can only move up, between guides
    const tip = bx + Math.min(push, 150) * sc;   // thin end, pushed under the block
    const x0 = tip - len;                                  // thick end
    ctx.fillStyle = '#1e293b'; ctx.fillRect(0, gy, W, 6);
    const lift = Math.min(push, 150) * t * sc;             // block rises by push × tan(angle)
    [bx - 9, bx + bw + 2].forEach((x, i) => { const gap = i ? 0 : ht + 4; ctx.fillStyle = A.cyl(ctx, x, x + 7, '#6b7688', true); ctx.fillRect(x, gy - ht - bh - 60, 7, bh + 60 + ht - gap); });
    ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(tip, gy); ctx.lineTo(x0, gy - ht); ctx.closePath(); const wg = ctx.createLinearGradient(0, gy - ht, 0, gy); wg.addColorStop(0, '#d9ac74'); wg.addColorStop(1, '#8f6536'); ctx.fillStyle = wg; ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(70,40,15,0.35)'; ctx.lineWidth = 1; for (let k = 1; k < 9; k++) { ctx.beginPath(); ctx.moveTo(x0, gy - k * 11); ctx.bezierCurveTo(x0 + len * 0.3, gy - k * 11 - 5, x0 + len * 0.6, gy - k * 11 + 5, tip, gy - k * 11); ctx.stroke(); } ctx.restore();
    A.crate(ctx, bx + bw / 2, gy - lift, bw, bh);
    text(ctx, num(push * t, 1) + ' mm ↑', bx + bw + 14, gy - lift - bh / 2, { size: 12, mono: true, weight: 700, color: '#86efac' });
    const ay = gy - ht / 3;
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 - 50, ay); ctx.lineTo(x0 - 8, ay); ctx.lineTo(x0 - 16, ay - 6); ctx.moveTo(x0 - 8, ay); ctx.lineTo(x0 - 16, ay + 6); ctx.stroke();
    text(ctx, angle + '°', tip - 34, gy - 6, { size: 11, mono: true, color: '#fde68a' });
  }

  // ── tasks: the learner sets the simulator so that it does the job, then checks ──
  const near = (a, b) => Math.abs(a - b) < 0.51, lifted = () => push * Math.tan(angle * Math.PI / 180), ma = () => 1 / Math.tan(angle * Math.PI / 180);
  const JOBS = [
    { q: { en: 'A music box needs a lever that is lifted slowly and then drops suddenly to pluck a note. Choose the mechanism.', af: '\'n Musiekdosie het \'n hefboom nodig wat stadig gelig word en dan skielik val om \'n noot te pluk. Kies die meganisme.' }, ok: () => mode === 'snail', y: { en: 'The snail cam grows through the whole turn and then steps back, so the follower drops.', af: 'Die slaknok word deur die hele draai groter en spring dan terug, dus val die volger.' }, h: { en: 'Look for a graph that climbs slowly and then falls straight down.', af: 'Soek \'n grafiek wat stadig klim en dan reguit val.' } },
    { q: { en: 'An engine valve must stay shut for most of each turn and open only for a moment. Choose the mechanism.', af: '\'n Enjinklep moet die grootste deel van elke draai toe bly en net \'n oomblik oopgaan. Kies die meganisme.' }, ok: () => mode === 'pear', y: { en: 'On the round part of the pear cam the follower stays still (dwell); the point opens the valve.', af: 'Op die ronde deel van die peernok bly die volger stil (rustyd); die punt maak die klep oop.' }, h: { en: 'Look for a graph with a long flat part.', af: 'Soek \'n grafiek met \'n lang plat deel.' } },
    { q: { en: 'A toy bird must bob up and down smoothly by 50 mm. Use the eccentric cam and set its offset.', af: '\'n Speelgoedvoël moet glad 50 mm op en af beweeg. Gebruik die eksentriese nok en stel sy afwyking.' }, ok: () => mode === 'ecc' && near(stroke(), 50), y: { en: 'The stroke is twice the offset: 2 × 25 mm = 50 mm.', af: 'Die slag is twee keer die afwyking: 2 × 25 mm = 50 mm.' }, h: { en: 'Compare the offset with the stroke: how many times bigger is the stroke?', af: 'Vergelyk die afwyking met die slag: hoeveel keer groter is die slag?' } },
    { q: { en: 'A small pump needs a piston that moves 36 mm. Use the crank and slider and set the crank length.', af: '\'n Klein pomp het \'n suier nodig wat 36 mm beweeg. Gebruik die kruk en skuifstuk en stel die kruklengte.' }, ok: () => mode === 'crank' && near(stroke(), 36), y: { en: 'The crank pin moves from one side of the shaft to the other, so stroke = 2 × crank length = 2 × 18 mm.', af: 'Die krukpen beweeg van die een kant van die as na die ander, dus slag = 2 × kruklengte = 2 × 18 mm.' }, h: { en: 'The stroke is the full distance across the circle that the crank pin makes.', af: 'Die slag is die volle afstand oor die sirkel wat die krukpen maak.' } },
    { q: { en: 'Lift a heavy block by at least 20 mm, but multiply your force at least 4 times. Use the wedge.', af: 'Lig \'n swaar blok minstens 20 mm, maar vermenigvuldig jou krag minstens 4 keer. Gebruik die wig.' }, ok: () => mode === 'wedge' && lifted() >= 20 && ma() >= 4, y: { en: 'A thin wedge pushed a long way: more force, more distance to push.', af: '\'n Dun wig wat ver gedruk word: meer krag, maar \'n langer drukafstand.' }, h: { en: 'Make the wedge thin enough for 4× first, then push it further.', af: 'Maak die wig eers dun genoeg vir 4×, en druk dit dan verder in.' } },
  ];
  const TT = { ti: { en: 'Set up the right machine', af: 'Stel die regte masjien op' }, ck: { en: 'Check my set-up', af: 'Toets my opstelling' }, nx: { en: 'Next task', af: 'Volgende taak' }, ag: { en: 'Do them again', af: 'Doen dit weer' }, tk: { en: 'Task', af: 'Taak' }, no: { en: 'Not yet. ', af: 'Nog nie. ' }, ys: { en: 'Yes! ', af: 'Ja! ' }, all: { en: 'All five machines work. Now explain to someone why the crank and the eccentric cam move so evenly.', af: 'Al vyf masjiene werk. Verduidelik nou vir iemand hoekom die kruk en die eksentriese nok so egalig beweeg.' } };
  let job = 0; const c3 = MLX.card(ui.side, TT.ti), jq = MLX.h('p', { style: 'margin:0 0 10px;font-size:14px;line-height:1.5' }), jf = MLX.h('p', { class: 'mlx-note', style: 'margin-top:10px', 'aria-live': 'polite' }); c3.appendChild(jq);
  const ck = MLX.button(c3, TT.ck, () => { const j = JOBS[job], ok = j.ok(); jf.textContent = L(ok ? TT.ys : TT.no) + L(ok ? j.y : j.h); jf.style.color = ok ? '#86efac' : '#fcd34d'; if (ok) { ck.style.display = 'none'; nx.style.display = ''; nx.textContent = L(TT.nx); if (job === JOBS.length - 1) { nx.textContent = L(TT.ag); jf.textContent += ' ' + L(TT.all); } } }, 'primary');
  const nx = MLX.button(c3, TT.nx, () => { job = (job + 1) % JOBS.length; show(); }, 'primary'); c3.appendChild(jf);
  function show() { jq.textContent = L(TT.tk) + ' ' + (job + 1) + '/' + JOBS.length + ': ' + L(JOBS[job].q); jf.textContent = ''; ck.style.display = ''; nx.style.display = 'none'; }
  window.CamCrank = { JOBS, set(o) { if (o.mode) mode = o.mode; if (o.size) size = o.size; if (o.angle) angle = o.angle; if (o.push != null) push = o.push; controls(); update(); }, check: () => ck.click(), next: () => nx.click(), fb: () => jf.textContent };
  show(); controls(); update();
  MLX.loop(ui.stage, (dt) => { if (mode !== 'wedge') { th += dt * speed * 1.4; ui.cv.draw(); } }).start();
});
