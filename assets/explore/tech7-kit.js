/* The Magic Lab — shared pictures and sims for the Grade 7 Technology lessons (scripts/tech-gr7).
 *   <div class="stage wide" data-ml-no-theme data-fig="levers"></div>   a picture in the lesson text (names: see FIG)
 *   TK.lever(kind, pos, load) → { svg, effort, ma }        kind 1, 2 or 3; pos 20–80 % of the beam
 *   TK.syringe(x, y, r, len, k, fluid, flip, squeeze)      one syringe, its nozzle at the right (or left when flipped)
 *   TK.order(id, { steps: [[name, why]], ask, end, tip }, T)   tap the steps in the right order
 *   TK.push(v, inA, outA, load, air)                       two linked syringes: what comes out when v cm³ is pushed in
 */
(function () {
  'use strict';
  const AF = document.documentElement.lang === 'af', W = (en, af) => AF ? af : en, n1 = v => (+v).toFixed(1);
  const C = { bg: '#12151d', ink: '#f1f5f9', soft: '#cbd5e1', steel: '#94a3b8', dark: '#475569', wood: '#c08a4e', load: '#fb7185', eff: '#4ade80', ful: '#facc15', water: '#38bdf8', air: '#dbeafe' };
  const num = (v, d = 1) => String(+(+v).toFixed(d)).replace('.', ',');
  const bg = (w, h) => `<rect width="${w}" height="${h}" rx="12" fill="${C.bg}"/>`;
  const rect = (x, y, w, h, f, o = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${f}" ${o}/>`;
  const text = (x, y, s, z = 17, c = C.ink, a = 'middle') => `<text x="${n1(x)}" y="${n1(y)}" font-size="${z}" font-weight="800" text-anchor="${a}" fill="${c}">${s}</text>`;
  const line = (x, y, X, Y, w = 3, c = C.ink, d) => `<path d="M${n1(x)} ${n1(y)}L${n1(X)} ${n1(Y)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="${d ? 'butt' : 'round'}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const path = (d, s = C.ink, w = 3, f = 'none') => `<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x, y, r, f, s) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${f}"${s ? ` stroke="${s}" stroke-width="3"` : ''}/>`;
  function arrow(x, y, X, Y, c, w = 6) {
    const a = Math.atan2(Y - y, X - x), k = w * 2.4, q = d => n1(X - Math.cos(a + d) * k) + ' ' + n1(Y - Math.sin(a + d) * k);
    return line(x, y, X - Math.cos(a) * k * .7, Y - Math.sin(a) * k * .7, w, c) + `<path d="M${n1(X)} ${n1(Y)}L${q(.5)}L${q(-.5)}Z" fill="${c}"/>`;
  }
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${bg(w, h)}${body}</svg>`;
  const N = { load: W('LOAD', 'LAS'), eff: W('EFFORT', 'INSPANNING'), ful: W('FULCRUM', 'DRAAIPUNT') };

  /* A beam 340 wide. Class 1: load at the left end, effort at the right end, fulcrum at pos. Class 2: fulcrum left, load at pos, effort right.
     Class 3: fulcrum left, effort at pos, load right. Force follows from load × load arm = effort × effort arm. */
  function lever(kind, pos, load) {
    const p = pos / 100, X = v => 40 + 340 * v, y = 150, la = kind === 1 ? p : kind === 2 ? p : 1, ea = kind === 1 ? 1 - p : kind === 2 ? 1 : p;
    const effort = load * la / ea, ma = ea / la, fx = X(kind === 1 ? p : 0), lx = X(kind === 1 ? 0 : kind === 2 ? p : 1), ex = X(kind === 1 ? 1 : kind === 2 ? 1 : p), len = f => 22 + Math.min(62, Math.sqrt(f) * 4.4);
    let s = rect(34, y - 7, 352, 14, C.wood, 'rx="5"') + `<path d="M${n1(fx)} ${y + 8}L${n1(fx - 22)} ${y + 46}H${n1(fx + 22)}Z" fill="${C.ful}"/>` + line(20, y + 48, 400, y + 48, 3, C.dark);
    s += rect(lx - 28, y - 47, 56, 40, C.load, 'rx="5"') + text(lx, y - 21, load + ' N', 17, '#1f0a10');
    s += kind === 1 ? arrow(ex, y - 14 - len(effort), ex, y - 10, C.eff, 8) : arrow(ex, y - 10, ex, y - 14 - len(effort), C.eff, 8);
    return { s, effort, ma, fx, lx, ex, y };
  }
  const leverSvg = (kind, pos, load, label) => {
    const L = lever(kind, pos, load), top = L.y - 24 - (22 + Math.min(62, Math.sqrt(L.effort) * 4.4)), end = v => Math.max(62, Math.min(kind === 1 && v === L.ex ? 352 : 358, v));
    return { ...L, svg: svg(420, 236, label, L.s + text(end(L.ex), Math.max(22, top), Math.round(L.effort) + ' N', 21, C.eff) + text(Math.max(40, Math.min(380, L.lx)), L.y - 56, N.load, 15, C.load) + text(Math.max(62, Math.min(350, L.fx)), 222, N.ful, 15, C.ful) + (kind === 1 ? text(L.ex - 16, L.y - 24, N.eff, 15, C.eff, 'end') : text(end(L.ex), L.y + 30, N.eff, 15, C.eff))) };
  };

  /* Linked syringes. Areas in cm², volume in cm³, load in N on the output plunger. Air pressure is about 10 N on every cm². */
  function push(v, inA, outA, load, air) {
    const need = load / outA, V0 = 5, p = air ? Math.min(need, 10 * V0 / Math.max(.01, V0 - v) - 10) : (v > 0 ? need : 0), lost = air ? V0 - V0 * 10 / (10 + p) : 0;
    return { effort: p * inA, inn: v / inA, out: Math.max(0, v - lost) / outA, lost: air ? Math.min(v, lost) : 0, moving: v > lost + 1e-9 };
  }
  /* k: how far the plunger is pushed in, 0–1 of len; squeeze 0–1: how much closer the air dots are */
  function syringe(x, y, r, len, k, fluid, flip, squeeze = 0) {
    const px = len * k, col = fluid === 'air' ? C.air : C.water; let s = '';
    s += fluid === 'air' ? rect(px, -r, len - px, r * 2, '#33415566') + Array.from({ length: Math.round(r / 2.2) + 8 }, (_, i) => dot(px + 6 + (i * .618 % 1) * Math.max(4, len - px - 12), -r + 5 + (i * .7549 % 1) * (r * 2 - 10), 2.6 + squeeze, col)).join('') : rect(px, -r, len - px, r * 2, col, 'opacity=".9"');
    s += rect(px - 40, -4, 40, 8, C.steel) + rect(px - 48, -r * .8 - 4, 9, r * 1.6 + 8, C.steel, 'rx="3"') + rect(px - 3, -r + 1, 11, r * 2 - 2, '#64748b', 'rx="2"');
    s += path(`M0 ${-r - 7}V${r + 7}M0 ${-r}H${len}L${len + 8} -5H${len + 20}M0 ${r}H${len}L${len + 8} 5H${len + 20}`, C.air, 3);
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${flip ? -1 : 1} 1)">${s}</g>`;
  }

  /* Boxes for the drawing lesson */
  const box = (x, y, w, h) => `M${n1(x)} ${n1(y)}h${n1(w)}v${n1(h)}h${n1(-w)}Z`;

  const FIG = {
    process() {
      const S = [[W('Investigate', 'Ondersoek'), 210, 44], [W('Design', 'Ontwerp'), 338, 112], [W('Make', 'Maak'), 294, 222], [W('Evaluate', 'Evalueer'), 126, 222], [W('Communicate', 'Kommunikeer'), 82, 112]], col = ['#38bdf8', '#facc15', '#fb923c', '#4ade80', '#f9a8d4'];
      let s = arrow(272, 60, 306, 82, C.soft, 5) + arrow(334, 144, 316, 188, C.soft, 5) + arrow(226, 222, 196, 222, C.soft, 5) + arrow(104, 190, 90, 146, C.soft, 5) + arrow(154, 198, 282, 138, C.load, 4) + text(206, 112, W('not good', 'nog nie'), 15, C.load) + text(206, 130, W('enough?', 'goed nie?'), 15, C.load);
      s += S.map((q, i) => { const w = q[0].length * 9.4 + 30; return rect(q[1] - w / 2, q[2] - 21, w, 42, col[i], 'rx="8"') + text(q[1], q[2] + 6, q[0], 17, '#111827'); }).join('');
      return svg(420, 262, W('The five steps of the design process, with an arrow back from evaluate to design', 'Die vyf stappe van die ontwerpproses, met ’n pyl terug van evalueer na ontwerp'), s);
    },
    lines() {
      const R = [[W('Outline', 'Buitelyn'), y => line(20, y, 170, y, 5)], [W('Construction line', 'Konstruksielyn'), y => line(20, y, 170, y, 1.4, C.steel)], [W('Hidden detail', 'Verskuilde detail'), y => line(20, y, 170, y, 3.4, C.ink, '14 8')], [W('Dimension line', 'Maatlyn'), y => line(20, y - 14, 20, y + 14, 1.6, C.soft) + line(170, y - 14, 170, y + 14, 1.6, C.soft) + arrow(95, y, 168, y, C.soft, 2.6) + arrow(95, y, 22, y, C.soft, 2.6) + text(95, y - 8, '150', 16)]];
      return svg(420, 220, W('Four kinds of lines', 'Vier soorte lyne'), R.map((q, i) => q[1](38 + i * 50) + text(196, 44 + i * 50, q[0], 18, C.ink, 'start')).join(''));
    },
    working() { // the front of a toolbox, 400 × 200 mm, drawn to scale
      const x = 96, y = 62, w = 260, h = 130, dim = (a, b, c, d) => arrow((a + c) / 2, (b + d) / 2, c, d, C.soft, 2.4) + arrow((a + c) / 2, (b + d) / 2, a, b, C.soft, 2.4);
      return svg(420, 262, W('A working drawing of the front of a toolbox with dimensions in millimetres', '’n Werkstekening van die voorkant van ’n gereedskapkis met afmetings in millimeter'),
        line(x - 30, y, x + w + 26, y, 1, C.dark) + line(x - 30, y + h, x + w + 26, y + h, 1, C.dark) + line(x, y - 26, x, y + h + 40, 1, C.dark) + line(x + w, y - 26, x + w, y + h + 40, 1, C.dark) +
        path(box(x, y, w, h), C.ink, 5) + path(`M${x + 90} ${y}V${y - 22}H${x + 170}V${y}`, C.ink, 5) + line(x + 3, y + h - 14, x + w - 3, y + h - 14, 3, C.ink, '12 7') +
        dim(x, y + h + 28, x + w, y + h + 28) + rect(x + w / 2 - 24, y + h + 18, 48, 20, C.bg) + text(x + w / 2, y + h + 34, '400', 17) + dim(x - 24, y, x - 24, y + h) + rect(x - 46, y + h / 2 - 12, 40, 24, C.bg) + text(x - 26, y + h / 2 + 6, '200', 17) + text(404, 26, W('Scale 1:5', 'Skaal 1:5'), 17, C.ful, 'end') + text(18, 26, W('mm', 'mm'), 15, C.soft, 'start'));
    },
    threeD() {
      const vp = [386, 44], F = [236, 112, 84, 80], at = (x, y, k) => [x + (vp[0] - x) * k, y + (vp[1] - y) * k], c = [[F[0], F[1]], [F[0] + F[2], F[1]], [F[0] + F[2], F[1] + F[3]]], b = c.map(q => at(q[0], q[1], .42));
      return svg(420, 236, W('A box in oblique projection beside the same box in single vanishing point perspective', '’n Boks in skuinsprojeksie langs dieselfde boks in enkelverdwynpuntperspektief'),
        path('M46 108L82 72H174L138 108M174 72V156L138 192', C.ink, 4) + path(box(46, 108, 92, 84), C.ink, 5) + path('M138 108h34M160 108a22 22 0 0 0 -6 -15', C.ful, 2.5) + text(182, 112, '45°', 17, C.ful, 'start') +
        c.map(q => line(q[0], q[1], vp[0], vp[1], 1.3, C.steel)).join('') + path(`M${c[0].map(n1).join(' ')}L${b[0].map(n1).join(' ')}L${b[1].map(n1).join(' ')}L${b[2].map(n1).join(' ')}L${c[2].map(n1).join(' ')}M${b[1].map(n1).join(' ')}L${c[1].map(n1).join(' ')}`, C.ink, 4) + path(box(...F), C.ink, 5) + dot(vp[0], vp[1], 6, C.ful) + text(354, 24, W('vanishing point', 'verdwynpunt'), 15, C.ful) +
        text(98, 222, W('Oblique', 'Skuinsprojeksie'), 17, C.soft) + text(300, 222, W('Perspective', 'Perspektief'), 17, C.soft));
    },
    lever1: () => leverSvg(1, 30, 60, W('A first-class lever: the fulcrum is between the load and the effort', '’n Eersteklas-hefboom: die draaipunt is tussen die las en die inspanning')).svg,
    lever2: () => leverSvg(2, 40, 60, W('A second-class lever: the load is between the fulcrum and the effort', '’n Tweedeklas-hefboom: die las is tussen die draaipunt en die inspanning')).svg,
    lever3: () => leverSvg(3, 45, 60, W('A third-class lever: the effort is between the fulcrum and the load', '’n Derdeklas-hefboom: die inspanning is tussen die draaipunt en die las')).svg,
    pairs() { // scissors, nutcracker, tweezers: two levers that share one fulcrum
      const s = path('M26 78L128 140M26 140L128 78', C.steel, 8) + dot(77, 109, 8, C.ful) + dot(32, 109, 13, C.load) + arrow(122, 44, 126, 68, C.eff, 6) + arrow(122, 174, 126, 150, C.eff, 6) +
        path('M168 109L262 76M168 109L262 142', C.steel, 8) + dot(168, 109, 8, C.ful) + dot(204, 109, 11, C.load) + arrow(256, 42, 258, 66, C.eff, 6) + arrow(256, 176, 258, 152, C.eff, 6) +
        path('M304 109Q344 76 392 100M304 109Q344 142 392 118', C.steel, 7) + dot(304, 109, 8, C.ful) + dot(396, 109, 9, C.load) + arrow(344, 54, 344, 78, C.eff, 6) + arrow(344, 164, 344, 140, C.eff, 6);
      return svg(420, 246, W('Three pairs of linked levers: scissors, nutcracker and tweezers', 'Drie pare gekoppelde hefbome: skêr, neutkraker en haartangetjie'), s + [[77, W('First class', 'Eerste klas'), W('scissors', 'skêr')], [214, W('Second class', 'Tweede klas'), W('nutcracker', 'neutkraker')], [349, W('Third class', 'Derde klas'), W('tweezers', 'haartangetjie')]].map(q => text(q[0], 208, q[1], 16) + text(q[0], 230, q[2], 15, C.soft)).join('') + dot(118, 20, 6, C.ful) + text(130, 26, W('fulcrum', 'draaipunt'), 15, C.ful, 'start') + dot(234, 20, 6, C.load) + text(246, 26, W('load', 'las'), 15, C.load, 'start') + dot(300, 20, 6, C.eff) + text(312, 26, W('effort', 'inspanning'), 15, C.eff, 'start'));
    },
    syringes() {
      return svg(420, 200, W('A narrow syringe linked to a wide syringe by a tube, both filled with water', '’n Dun spuit wat met ’n pyp aan ’n dik spuit gekoppel is, albei vol water'),
        path('M180 82H238', C.water, 9) + path('M180 77H238M180 87H238', C.air, 2) + syringe(66, 82, 13, 96, .3, 'water') + syringe(362, 82, 34, 106, .7, 'water', true) + arrow(16, 40, 60, 40, C.eff, 7) + arrow(338, 26, 390, 26, C.load, 11) +
        text(92, 146, W('small push', 'klein stoot'), 16, C.eff) + text(92, 168, W('long distance', 'lang afstand'), 15, C.soft) + text(312, 146, W('big push', 'groot stoot'), 16, C.load) + text(312, 168, W('short distance', 'kort afstand'), 15, C.soft));
    },
    jaws() {
      const s = jaws({ gap: .55, area: 2, fluid: 'water', ratio: 2.8 }), q = (x, y, a, n) => dot(x, y, 14, '#1e293b', C.ful) + text(x, y + 6, n, 17, '#fde047');
      return svg(420, 250, W('A model rescue tool: a syringe between two cardboard levers with paper fasteners as pivots', '’n Model van ’n reddingstoestel: ’n spuit tussen twee kartonhefbome met papierhegters as draaipunte'), s + q(52, 125, 0, '1') + q(196, 125, 0, '2') + q(326, 125, 0, '3') + q(112, 224, 0, '4'));
    }
  };

  /* The model rescue tool, from above. gap 0–1; area of the output syringe in cm²; ratio: how far the jaw tip is from the pivot, compared with the syringe */
  function jaws({ gap = 0, area = 2, fluid = 'water', ratio = 2 }) {
    const py = [92, 158], px = 60, a = .02 + gap * .2, sx = 150, tip = px + 90 * ratio, r = 8 + area * 3.2, S = k => k ? 1 : -1, at = (d, k) => [px + (d - px) * Math.cos(a), py[k] + S(k) * (d - px) * Math.sin(a)];
    let s = rect(28, 78, 44, 94, C.dark, 'rx="6"');
    const m0 = at(sx, 0), m1 = at(sx, 1);
    s += rect(sx - r, m0[1] + 8, r * 2, m1[1] - m0[1] - 16, fluid === 'air' ? '#334155' : C.water, 'opacity=".85"') + path(`M${sx - r} ${n1(m0[1] + 24)}V${n1(m1[1] - 6)}H${sx + r}V${n1(m0[1] + 24)}`, C.air, 3) + rect(sx - r, m0[1] + 10, r * 2, 9, '#64748b') + path(`M${sx - r} ${n1(m1[1] - 18)}H100Q84 ${n1(m1[1] - 18)} 84 ${n1(m1[1] + 6)}V236`, fluid === 'air' ? C.air : C.water, 6);
    [0, 1].forEach(k => { const q = at(tip - 34, k), e = at(tip, k); s += path(`M${px} ${py[k]}L${n1(q[0])} ${n1(q[1])}`, C.wood, 17) + path(`M${n1(q[0])} ${n1(q[1])}L${n1(e[0])} ${n1(e[1] - S(k) * 7)}`, '#e2b26f', 12) + dot(px, py[k], 7, C.ful) + dot(at(sx, k)[0], at(sx, k)[1], 6, C.steel); });
    return s;
  }

  function order(id, o, T) {
    const root = document.getElementById(id); let at = 0, miss = 0;
    root.style.cssText = 'display:flex;flex-direction:column;gap:14px';
    root.innerHTML = '<ol class="tk-done"></ol><div class="g7-opts"></div><div class="s-fb info" aria-live="polite"></div><div class="row"><button class="btn ghost" type="button"></button><span class="score"></span></div>';
    const [list, box, fb] = root.children, again = root.querySelector('.btn'), score = root.querySelector('.score'); again.textContent = T.again;
    const say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
    function start() {
      at = 0; miss = 0; list.innerHTML = ''; score.textContent = ''; say('info', o.ask);
      box.innerHTML = window.G7.mix(o.steps.map((q, i) => i)).map(i => `<button type="button" data-v="${i}">${o.steps[i][0]}</button>`).join('');
    }
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.v;
      if (i !== at) { miss++; b.classList.add('wrong'); return say('bad', `<b>${T.notQuite}</b> ${o.not}`); }
      b.remove(); at++; box.querySelectorAll('.wrong').forEach(x => x.classList.remove('wrong')); list.insertAdjacentHTML('beforeend', `<li>${o.steps[i][0]}</li>`);
      if (at < o.steps.length) say('good', `<b>${T.right}</b> ${o.steps[i][1]}`); else { say('good', o.end(miss)); score.textContent = o.steps.length + ' / ' + o.steps.length; }
    });
    again.addEventListener('click', start); start();
  }

  const css = document.createElement('style');
  css.textContent = '.lesson-body .stage[data-fig]{margin:0 0 20px}.lesson-body .stage[data-fig] svg{max-width:560px}.tk-done{margin:0 0 0 26px;font-size:18px;line-height:1.6;font-weight:700}.tk-done:empty{display:none}.g7-sort .e svg{width:auto!important;height:110px!important;max-width:100%}';
  document.head.appendChild(css);
  const fill = () => document.querySelectorAll('[data-fig]').forEach(e => { if (FIG[e.dataset.fig]) e.innerHTML = FIG[e.dataset.fig](); });
  window.TK = { C, W, num, rect, text, line, path, dot, arrow, svg, lever: leverSvg, syringe, push, jaws, order, fill, box, AF };
})();
