/* Math Magician Grade 8 — sims for chapters 14–20 (measurement, 3D objects,
   probability, graphs). See sims.js. */
(function () {
  'use strict';
  const S = window.MMSims8;
  if (!S) return;
  const PI = 3.142;
  const tabs = (items, key, on) => items.map((t, i) => `<button class="g8-btn ghost" data-${key}="${i}" aria-pressed="${i === on}">${t}</button>`).join('');
  const press = (root, key, i) => root.querySelectorAll(`[data-${key}]`).forEach(b => b.setAttribute('aria-pressed', +b.dataset[key] === i));
  const slider = (U, k, label, min, max, val, step) => `<label>${label} <input type="range" class="g8-range" min="${min}" max="${max}" value="${val}" step="${step || 1}" data-k="${k}"><span class="g8-val" data-k="${k}v"></span></label>`;

  /* 1401 Perimeter of 2D shapes */
  S.add(1401, {
    en: { title: 'Perimeter Explorer', how: 'Choose a shape and change its measurements. The yellow outline is the perimeter — only the outside edge counts.', shapes: ['Rectangle', 'Circle', 'Semicircle', 'L-shape'], P: 'Perimeter' },
    af: { title: 'Omtrek-verkenner', how: 'Kies ’n vorm en verander sy afmetings. Die geel buitelyn is die omtrek — net die buiterand tel.', shapes: ['Reghoek', 'Sirkel', 'Halfsirkel', 'L-vorm'], P: 'Omtrek' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${tabs(L.shapes, 's', 0)}</div><div class="g8-row" data-k="ctl"></div>
        <div class="g8-stage"><svg viewBox="0 0 640 280" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      let s = 0;
      const ctl = U.q(root, 'ctl');
      function controls() {
        ctl.innerHTML = s === 0 ? slider(U, 'a', 'l (cm)', 2, 14, 8) + slider(U, 'b', 'b (cm)', 1, 9, 5)
          : s === 3 ? slider(U, 'a', 'a (cm)', 6, 14, 10) + slider(U, 'b', 'b (cm)', 4, 9, 7) + slider(U, 'c', 'c (cm)', 2, 5, 3)
          : slider(U, 'a', 'r (cm)', 1, 10, 7);
        draw();
      }
      function draw() {
        const g = k => U.q(root, k) ? +U.q(root, k).value : 0, a = g('a'), b = g('b'), c = g('c');
        ['a', 'b', 'c'].forEach(k => { if (U.q(root, k + 'v')) U.q(root, k + 'v').textContent = g(k); });
        let h = '', steps = '';
        const Y = '#fcd34d';
        if (s === 0) {
          const k = Math.min(36, 240 / b, 520 / a), x = 320 - a * k / 2, y = 140 - b * k / 2;
          h = `<rect x="${x}" y="${y}" width="${a * k}" height="${b * k}" fill="rgba(158,212,60,.14)" stroke="${Y}" stroke-width="4"/>` + U.text(320, y - 8, a + ' cm', '#e2e8f0', 15) + U.text(x - 8, 145, b + ' cm', '#e2e8f0', 15, 'end');
          steps = `<li>P = 2(l + b) = 2(${a} + ${b})</li><li>= 2 × ${a + b} = <b>${2 * (a + b)} cm</b></li>`;
        } else if (s === 1) {
          const k = 120 / a;
          h = `<circle cx="320" cy="140" r="${a * k}" fill="rgba(158,212,60,.14)" stroke="${Y}" stroke-width="4"/>` + U.line(320, 140, 320 + a * k, 140, '#e2e8f0', 2) + U.text(320 + a * k / 2, 132, 'r = ' + a, '#e2e8f0', 14) + U.circle(320, 140, 3, '#e2e8f0');
          steps = `<li>C = 2πr = 2 × ${U.fmt(PI)} × ${a}</li><li>= <b>${U.fmt(2 * PI * a, 2)} cm</b></li>`;
        } else if (s === 2) {
          const k = 220 / a;
          h = `<path d="M${320 - a * k} 230 A${a * k} ${a * k} 0 0 1 ${320 + a * k} 230 Z" fill="rgba(158,212,60,.14)" stroke="${Y}" stroke-width="4"/>` + U.text(320, 252, 'd = ' + 2 * a, '#e2e8f0', 14) + U.circle(320, 230, 3, '#e2e8f0');
          steps = `<li>${U.af ? 'Geboë deel' : 'Curved part'} = ½ × 2πr = πr = ${U.fmt(PI)} × ${a} = ${U.fmt(PI * a, 2)}</li><li>${U.af ? 'Plus die middellyn' : 'Plus the diameter'}: 2r = ${2 * a}</li><li>P = ${U.fmt(PI * a, 2)} + ${2 * a} = <b>${U.fmt(PI * a + 2 * a, 2)} cm</b></li>`;
        } else {
          const cc = Math.min(c, b - 1), k = Math.min(32, 240 / b, 520 / a), x = 320 - a * k / 2, y = 140 - b * k / 2, w2 = Math.max(2, Math.round(a / 2));
          // L: full width a along the bottom (height cc), a column of width w2 up to height b
          const P = [[x, y], [x + w2 * k, y], [x + w2 * k, y + (b - cc) * k], [x + a * k, y + (b - cc) * k], [x + a * k, y + b * k], [x, y + b * k]];
          h = `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="rgba(158,212,60,.14)" stroke="${Y}" stroke-width="4"/>` + U.text(x + a * k / 2, y + b * k + 20, a + ' cm', '#e2e8f0', 14) + U.text(x - 8, y + b * k / 2, b + ' cm', '#e2e8f0', 14, 'end') + U.text(x + w2 * k / 2, y - 8, w2 + ' cm', '#e2e8f0', 14) + U.text(x + a * k + 8, y + (b - cc / 2) * k + 5, cc + ' cm', '#e2e8f0', 14, 'start') + U.line(x + w2 * k, y + (b - cc) * k, x + w2 * k, y + b * k, 'rgba(255,255,255,.25)', 1.5, 'stroke-dasharray="4 4"');
          steps = `<li>${U.af ? 'Die ontbrekende sye' : 'The missing sides'}: ${a} − ${w2} = ${a - w2} cm ${U.af ? 'en' : 'and'} ${b} − ${cc} = ${b - cc} cm</li><li>P = ${a} + ${cc} + ${a - w2} + ${b - cc} + ${w2} + ${b} = <b>${2 * (a + b)} cm</b><span class="why">${U.af ? 'Die stippellyn is binne die vorm, so dit tel nie.' : 'The dotted line is inside the shape, so it does not count.'}</span></li>`;
        }
        U.q(root, 'svg').innerHTML = h; U.q(root, 'steps').innerHTML = steps;
      }
      root.addEventListener('click', e => { const t = e.target.closest('[data-s]'); if (t) { s = +t.dataset.s; press(root, 's', s); controls(); } });
      root.addEventListener('input', draw);
      controls();
    }
  });

  /* 1403 Equations using formulae */
  S.add(1403, {
    en: { title: 'Find the Missing Measurement', how: 'Substitute what you know into the formula, then solve the equation. Reveal the steps, then try your own.', next: 'Next step', reset: 'Start again', newp: 'New problem', tryp: 'Try one:',
      kinds: [
        (A, l) => `A rectangle has area ${A} cm² and length ${l} cm. Find the breadth.`,
        (P, l) => `A rectangle has perimeter ${P} cm and length ${l} cm. Find the breadth.`,
        (A, b) => `A triangle has area ${A} cm² and base ${b} cm. Find the height.`,
        (A) => `A square has area ${A} cm². Find the length of a side.`] },
    af: { title: 'Vind die ontbrekende afmeting', how: 'Stel in wat jy weet in die formule en los dan die vergelyking op. Wys die stappe en probeer dan jou eie.', next: 'Volgende stap', reset: 'Begin weer', newp: 'Nuwe probleem', tryp: 'Probeer een:',
      kinds: [
        (A, l) => `’n Reghoek het ’n oppervlakte van ${A} cm² en ’n lengte van ${l} cm. Vind die breedte.`,
        (P, l) => `’n Reghoek het ’n omtrek van ${P} cm en ’n lengte van ${l} cm. Vind die breedte.`,
        (A, b) => `’n Driehoek het ’n oppervlakte van ${A} cm² en ’n basis van ${b} cm. Vind die hoogte.`,
        (A) => `’n Vierkant het ’n oppervlakte van ${A} cm². Vind die lengte van ’n sy.`] },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><button class="g8-btn ghost" data-k="new">${L.newp}</button></div><div class="g8-out" data-k="q"></div>
        <div class="g8-stage"><svg viewBox="0 0 640 170" data-k="svg"></svg></div><ul class="g8-steps" data-k="list"></ul>
        <div class="g8-row"><button class="g8-btn" data-k="next">${L.next}</button><button class="g8-btn ghost" data-k="reset">${L.reset}</button></div><p class="g8-how" style="margin-top:12px">${L.tryp}</p><div data-k="prac"></div>`;
      const st = U.stepper(U.q(root, 'list'), [], U.q(root, 'next'), U.q(root, 'reset'));
      function gen() {
        const k = U.rnd(0, 3);
        if (k === 0) { const l = U.rnd(5, 15), b = U.rnd(2, 12), A = l * b; return { k, q: L.kinds[0](A, l), ans: b, steps: [`A = l × b`, `${A} = ${l} × b`, `b = ${A} ÷ ${l}`, `<b>b = ${b} cm</b>`], fig: ['rect', l, b, 'b'] }; }
        if (k === 1) { const l = U.rnd(5, 18), b = U.rnd(2, 12), P = 2 * (l + b); return { k, q: L.kinds[1](P, l), ans: b, steps: [`P = 2(l + b)`, `${P} = 2(${l} + b)`, `${P / 2} = ${l} + b`, `<b>b = ${b} cm</b>`], fig: ['rect', l, b, 'b'] }; }
        if (k === 2) { const b = 2 * U.rnd(2, 8), h = U.rnd(3, 12), A = b * h / 2; return { k, q: L.kinds[2](A, b), ans: h, steps: [`A = ½ × b × h`, `${A} = ½ × ${b} × h`, `${A} = ${b / 2} × h`, `h = ${A} ÷ ${b / 2}`, `<b>h = ${h} cm</b>`], fig: ['tri', b, h, 'h'] }; }
        const s = U.rnd(3, 15); return { k, q: L.kinds[3](s * s), ans: s, steps: [`A = s²`, `${s * s} = s²`, `s = √${s * s}`, `<b>s = ${s} cm</b>`], fig: ['sq', s, s, 's'] };
      }
      function fig(f) {
        const [t, a, b, unk] = f, k = Math.min(18, 130 / b, 400 / a), x = 320 - a * k / 2, y = 150 - b * k;
        if (t === 'tri') return `<polygon points="${x},150 ${x + a * k},150 ${x + a * k * 0.3},${y}" fill="rgba(158,212,60,.14)" stroke="#9ed43c" stroke-width="3"/>` + U.line(x + a * k * 0.3, y, x + a * k * 0.3, 150, '#fcd34d', 2, 'stroke-dasharray="5 4"') + U.text(x + a * k * 0.3 + 8, (y + 150) / 2, '?', '#fcd34d', 18, 'start') + U.text(320, 166, a + ' cm', '#e2e8f0', 13);
        return `<rect x="${x}" y="${y}" width="${a * k}" height="${b * k}" fill="rgba(158,212,60,.14)" stroke="#9ed43c" stroke-width="3"/>` + U.text(320, y - 6, t === 'sq' ? '?' : a + ' cm', t === 'sq' ? '#fcd34d' : '#e2e8f0', 14) + U.text(x - 8, y + b * k / 2 + 5, '?', '#fcd34d', 18, 'end');
      }
      function make() { const p = gen(); U.q(root, 'q').innerHTML = p.q; U.q(root, 'svg').innerHTML = fig(p.fig); st.set(p.steps.map(h => ({ html: h }))); }
      U.q(root, 'new').onclick = make; make();
      U.practice(U.q(root, 'prac'), L, () => { const p = gen(); return { prompt: p.q, answer: p.ans, explain: p.steps.join(' → ') }; });
    }
  });

  /* 1404 SI unit conversions */
  S.add(1404, {
    en: { title: 'Unit Converter with Reasons', how: 'Convert lengths, areas and volumes. Watch the factor: for area it is the length factor squared, for volume it is cubed.', kinds: ['Length', 'Area', 'Volume'], value: 'Value', from: 'from', to: 'to', fac: 'Conversion factor' },
    af: { title: 'Eenheidsomskakelaar met redes', how: 'Skakel lengtes, oppervlaktes en volumes om. Let op die faktor: vir oppervlakte is dit die lengtefaktor gekwadreer, vir volume is dit tot die derde mag.', kinds: ['Lengte', 'Oppervlakte', 'Volume'], value: 'Waarde', from: 'van', to: 'na', fac: 'Omskakelingsfaktor' },
    build(root, L, U) {
      const UNITS = [
        { mm: 0.001, cm: 0.01, m: 1, km: 1000 },
        { 'mm²': 1e-6, 'cm²': 1e-4, 'm²': 1, 'ha': 1e4, 'km²': 1e6 },
        { 'mm³': 1e-9, 'cm³ (ml)': 1e-6, 'ℓ': 1e-3, 'm³ (kℓ)': 1 }
      ];
      root.innerHTML = `<div class="g8-row">${tabs(L.kinds, 'kd', 1)}</div>
        <div class="g8-row"><label>${L.value} <input class="g8-in" data-k="v" value="2,5"></label> <select class="g8-sel" data-k="f"></select> → <select class="g8-sel" data-k="t"></select></div>
        <div class="g8-out" data-k="out"></div><div class="g8-stage"><svg viewBox="0 0 640 110" data-k="svg"></svg></div>`;
      if (!U.af) U.q(root, 'v').value = '2.5';
      let kd = 1;
      function fill() {
        const names = Object.keys(UNITS[kd]);
        U.q(root, 'f').innerHTML = names.map((n, i) => `<option${i === 2 ? ' selected' : ''}>${n}</option>`).join('');
        U.q(root, 't').innerHTML = names.map((n, i) => `<option${i === 1 ? ' selected' : ''}>${n}</option>`).join('');
        draw();
      }
      function draw() {
        const u = UNITS[kd], f = U.q(root, 'f').value, t = U.q(root, 't').value, v = U.num(U.q(root, 'v').value);
        if (isNaN(v)) return;
        const fac = u[f] / u[t], r = v * fac, big = fac >= 1;
        const fs = big ? '× ' + U.fmt(+fac.toPrecision(6)) : '÷ ' + U.fmt(+(1 / fac).toPrecision(6));
        let why = '';
        if (kd === 0) why = '';
        else if (kd === 1 && f !== 'ha' && t !== 'ha') { const lf = Math.sqrt(big ? fac : 1 / fac); why = ` (${U.fmt(+lf.toPrecision(6))}² = ${U.fmt(+(lf * lf).toPrecision(6))})`; }
        else if (kd === 2 && !/ℓ|ml/.test(f + t)) { const lf = Math.cbrt(big ? fac : 1 / fac); why = ` (${U.fmt(Math.round(lf))}³ = ${U.fmt(Math.round(lf) ** 3)})`; }
        U.q(root, 'out').innerHTML = `${L.fac}: <b>${fs}</b>${why}<br>${U.fmt(v)} ${f} ${fs} = <b>${U.fmt(+r.toPrecision(8))} ${t}</b>`;
        // ladder of units
        const names = Object.keys(u), n = names.length, X = i => 60 + i * (520 / (n - 1));
        let h = '';
        names.forEach((nm, i) => {
          const on = nm === f || nm === t;
          h += `<rect x="${X(i) - 46}" y="30" width="92" height="36" rx="8" fill="${nm === f ? 'rgba(96,165,250,.3)' : nm === t ? 'rgba(158,212,60,.3)' : 'rgba(255,255,255,.05)'}" stroke="${on ? '#fcd34d' : 'rgba(255,255,255,.2)'}"/>` + U.text(X(i), 54, nm, '#fff', 14);
          if (i < n - 1) { const step = u[names[i + 1]] / u[nm]; h += U.text((X(i) + X(i + 1)) / 2, 101, '×' + U.fmt(step), 'rgba(226,232,240,.75)', 12) + U.arrow(X(i) + 48, 82, X(i + 1) - 48, 82, 'rgba(226,232,240,.35)', 1.5); }
        });
        U.q(root, 'svg').innerHTML = h;
      }
      root.addEventListener('click', e => { const b = e.target.closest('[data-kd]'); if (b) { kd = +b.dataset.kd; press(root, 'kd', kd); fill(); } });
      root.addEventListener('input', draw); root.addEventListener('change', e => { if (e.target.tagName === 'SELECT') draw(); });
      fill();
    }
  });

  // ── nets ───────────────────────────────────────────────────────────
  const face = (U, x, y, w, h, col, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" stroke="#e2e8f0" stroke-width="1.5"/>` + (label && w > 34 && h > 18 ? U.text(x + w / 2, y + h / 2 + 5, label, '#fff', 13) : '');

  /* 1501 Surface area of cubes and rectangular prisms: the net */
  S.add(1501, {
    en: { title: 'Unfold the Box', how: 'A rectangular prism has three pairs of equal faces. The net shows all six; add up their areas to get the surface area.', cube: 'Make it a cube' },
    af: { title: 'Vou die boks oop', how: '’n Reghoekige prisma het drie pare gelyke vlakke. Die net wys al ses; tel hul oppervlaktes op om die buite-oppervlakte te kry.', cube: 'Maak dit ’n kubus' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${slider(U, 'l', 'l', 1, 8, 5)}${slider(U, 'b', 'b', 1, 6, 3)}${slider(U, 'h', 'h', 1, 6, 2)}<button class="g8-btn ghost" data-k="cube">${L.cube}</button></div>
        <div class="g8-stage"><svg viewBox="0 0 640 330" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw() {
        const l = +U.q(root, 'l').value, b = +U.q(root, 'b').value, h = +U.q(root, 'h').value;
        ['l', 'b', 'h'].forEach(k => { U.q(root, k + 'v').textContent = U.q(root, k).value; });
        // cross net: row = h | l | h | l (widths), height b; top and bottom l × h above/below the first l
        const k = Math.min(300 / (2 * l + 2 * h), 300 / (b + 2 * h)) * 2, W = (2 * l + 2 * h) * k, x0 = 320 - W / 2, y0 = 165 - b * k / 2;
        const A = '#60a5fa55', B = '#9ed43c55', C = '#f472b655';
        let s = face(U, x0, y0, h * k, b * k, C, b * h) + face(U, x0 + h * k, y0, l * k, b * k, A, l * b) + face(U, x0 + (h + l) * k, y0, h * k, b * k, C, b * h) + face(U, x0 + (2 * h + l) * k, y0, l * k, b * k, A, l * b);
        s += face(U, x0 + h * k, y0 - h * k, l * k, h * k, B, l * h) + face(U, x0 + h * k, y0 + b * k, l * k, h * k, B, l * h);
        U.q(root, 'svg').innerHTML = s;
        U.q(root, 'steps').innerHTML = `<li>SA = 2(lb + lh + bh)</li><li>= 2(${l} × ${b} + ${l} × ${h} + ${b} × ${h}) = 2(${l * b} + ${l * h} + ${b * h})</li><li>= 2 × ${l * b + l * h + b * h} = <b>${2 * (l * b + l * h + b * h)} cm²</b>${l === b && b === h ? `<span class="why">${U.af ? 'Kubus' : 'Cube'}: 6s² = 6 × ${l * l} = ${6 * l * l}</span>` : ''}</li>`;
      }
      U.q(root, 'cube').onclick = () => { const v = U.q(root, 'b').value; U.q(root, 'l').value = v; U.q(root, 'h').value = v; draw(); };
      root.addEventListener('input', draw); draw();
    }
  });

  /* 1502 Surface area of a triangular prism: the net */
  S.add(1502, {
    en: { title: 'Net of a Triangular Prism', how: 'Two triangles plus three rectangles. All three rectangles have the prism’s length; their widths are the three sides of the triangle, so together they are perimeter × length.' },
    af: { title: 'Net van ’n driehoekige prisma', how: 'Twee driehoeke plus drie reghoeke. Al drie reghoeke het die prisma se lengte; hul breedtes is die drie sye van die driehoek, so saam is hulle omtrek × lengte.' },
    build(root, L, U) {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]];
      root.innerHTML = `<div class="g8-row">${triples.map((t, i) => `<button class="g8-btn ghost" data-t="${i}" aria-pressed="${i === 0}">${t.join(' – ')}</button>`).join('')}${slider(U, 'L', 'L', 2, 12, 6)}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 300" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      let t = 0;
      function draw() {
        const [a, b, c] = triples[t], Lh = +U.q(root, 'L').value; U.q(root, 'Lv').textContent = Lh;
        const k = Math.min(560 / (a + b + c), 260 / (Lh + 2 * Math.max(a, b) * 0.9)), x0 = 320 - (a + b + c) * k / 2, rh = Lh * k, y0 = 150 - rh / 2;
        let s = face(U, x0, y0, a * k, rh, '#60a5fa55', a * Lh) + face(U, x0 + a * k, y0, b * k, rh, '#9ed43c55', b * Lh) + face(U, x0 + (a + b) * k, y0, c * k, rh, '#f472b655', c * Lh);
        // triangles on the "b" rectangle: right angle at its left edge, leg a upward/downward
        const bx = x0 + a * k, tri = (yy, dir) => `<polygon points="${bx},${yy} ${bx + b * k},${yy} ${bx},${yy + dir * a * k}" fill="#fcd34d44" stroke="#e2e8f0" stroke-width="1.5"/>`;
        s += tri(y0, -1) + tri(y0 + rh, 1);
        s += U.text(x0 + a * k / 2, y0 + rh + 16, a, '#e2e8f0', 13) + U.text(bx + b * k / 2, y0 - 6 - (a * k > 20 ? 0 : 0), '', '#e2e8f0', 13) + U.text(x0 + (a + b + c / 2) * k, y0 + rh + 16, c, '#e2e8f0', 13) + U.text(x0 + (a + b + c) * k + 8, y0 + rh / 2 + 5, 'L = ' + Lh, '#e2e8f0', 13, 'start');
        U.q(root, 'svg').innerHTML = s;
        const T = a * b / 2;
        U.q(root, 'steps').innerHTML = `<li>${U.af ? 'Twee driehoeke' : 'Two triangles'}: 2 × ½ × ${a} × ${b} = ${2 * T}</li><li>${U.af ? 'Drie reghoeke' : 'Three rectangles'}: (${a} + ${b} + ${c}) × ${Lh} = ${(a + b + c) * Lh}</li><li>SA = ${2 * T} + ${(a + b + c) * Lh} = <b>${2 * T + (a + b + c) * Lh} cm²</b></li>`;
      }
      root.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { t = +b.dataset.t; press(root, 't', t); draw(); } });
      root.addEventListener('input', draw); draw();
    }
  });

  /* 1504 Volume of a triangular prism */
  S.add(1504, {
    en: { title: 'Volume = Area of Cross-Section × Length', how: 'The triangle is the cross-section. Stretch the prism: the volume is the triangle’s area repeated along the whole length.', base: 'base b', height: 'height h', len: 'length L' },
    af: { title: 'Volume = oppervlakte van dwarssnit × lengte', how: 'Die driehoek is die dwarssnit. Rek die prisma: die volume is die driehoek se oppervlakte wat oor die hele lengte herhaal word.', base: 'basis b', height: 'hoogte h', len: 'lengte L' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${slider(U, 'b', L.base, 2, 10, 6)}${slider(U, 'h', L.height, 2, 8, 4)}${slider(U, 'L', L.len, 2, 12, 8)}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 260" data-k="svg"></svg></div><ul class="g8-steps" data-k="steps"></ul>`;
      function draw() {
        const b = +U.q(root, 'b').value, h = +U.q(root, 'h').value, Ln = +U.q(root, 'L').value;
        ['b', 'h', 'L'].forEach(k => { U.q(root, k + 'v').textContent = U.q(root, k).value; });
        const k = 18, dx = 0.62 * k, dy = -0.42 * k, x0 = 120, y0 = 220;
        const F = [[x0, y0], [x0 + b * k, y0], [x0 + b * k / 2, y0 - h * k]], Bk = F.map(p => [p[0] + Ln * dx, p[1] + Ln * dy]);
        const pts = a => a.map(p => p.join(',')).join(' ');
        let s = `<polygon points="${pts(Bk)}" fill="rgba(158,212,60,.10)" stroke="rgba(226,232,240,.4)" stroke-dasharray="4 4"/>`;
        s += `<polygon points="${pts([F[1], Bk[1], Bk[2], F[2]])}" fill="rgba(96,165,250,.18)" stroke="#e2e8f0"/>` + `<polygon points="${pts([F[0], F[2], Bk[2], Bk[0]])}" fill="rgba(96,165,250,.10)" stroke="rgba(226,232,240,.5)" stroke-dasharray="4 4"/>`;
        for (let i = 1; i < Ln; i++) s += `<polygon points="${pts(F.map(p => [p[0] + i * dx, p[1] + i * dy]))}" fill="none" stroke="rgba(250,204,21,.25)"/>`;
        s += `<polygon points="${pts(F)}" fill="rgba(250,204,21,.45)" stroke="#fcd34d" stroke-width="2"/>` + U.line(F[2][0], F[2][1], F[2][0], y0, '#fff', 1.5, 'stroke-dasharray="4 3"');
        s += U.text(x0 + b * k / 2, y0 + 18, 'b = ' + b, '#e2e8f0', 13) + U.text(F[2][0] - 6, y0 - h * k / 2, 'h = ' + h, '#e2e8f0', 13, 'end') + U.text((F[1][0] + Bk[1][0]) / 2 + 10, (F[1][1] + Bk[1][1]) / 2 + 14, 'L = ' + Ln, '#e2e8f0', 13, 'start');
        U.q(root, 'svg').innerHTML = s;
        const A = b * h / 2;
        U.q(root, 'steps').innerHTML = `<li>${U.af ? 'Dwarssnit' : 'Cross-section'}: A = ½ × ${b} × ${h} = ${U.fmt(A)} cm²</li><li>V = A × L = ${U.fmt(A)} × ${Ln} = <b>${U.fmt(A * Ln)} cm³</b></li><li>${U.fmt(A * Ln)} cm³ = ${U.fmt(A * Ln)} ml = ${U.fmt(A * Ln / 1000)} ℓ</li>`;
      }
      root.addEventListener('input', draw); draw();
    }
  });

  /* 1505 Effect of scale factors on surface area and volume */
  S.add(1505, {
    en: { title: 'Scale a Cube', how: 'Multiply every edge of the cube by k. Compare the new surface area and volume with the old ones — they do not grow by k.', k: 'Scale factor k', side: 'Side', old: 'Original', nw: 'Scaled', times: 'times as big' },
    af: { title: 'Skaleer ’n kubus', how: 'Vermenigvuldig elke rand van die kubus met k. Vergelyk die nuwe buite-oppervlakte en volume met die oues — hulle groei nie met k nie.', k: 'Skaalfaktor k', side: 'Sy', old: 'Oorspronklik', nw: 'Geskaleer', times: 'keer so groot' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row">${slider(U, 's', L.side + ' (cm)', 1, 4, 2)}${slider(U, 'k', L.k, 1, 4, 2)}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 260" data-k="svg"></svg></div><div class="g8-scroll"><table class="g8-table" data-k="tab"></table></div>`;
      function cube(U, x, y, s, col) {
        const dx = s * 0.5, dy = -s * 0.35;
        return `<polygon points="${x},${y} ${x + s},${y} ${x + s},${y - s} ${x},${y - s}" fill="${col}" stroke="#e2e8f0"/>` + `<polygon points="${x},${y - s} ${x + s},${y - s} ${x + s + dx},${y - s + dy} ${x + dx},${y - s + dy}" fill="${col}" stroke="#e2e8f0" opacity=".8"/>` + `<polygon points="${x + s},${y} ${x + s + dx},${y + dy} ${x + s + dx},${y - s + dy} ${x + s},${y - s}" fill="${col}" stroke="#e2e8f0" opacity=".6"/>`;
      }
      function draw() {
        const s = +U.q(root, 's').value, k = +U.q(root, 'k').value; U.q(root, 'sv').textContent = s; U.q(root, 'kv').textContent = k;
        const px = Math.min(45, 150 / (s * k));
        U.q(root, 'svg').innerHTML = cube(U, 70, 225, s * px, 'rgba(96,165,250,.35)') + cube(U, 300, 225, s * k * px, 'rgba(158,212,60,.35)') + U.text(70 + s * px / 2, 245, s + ' cm', '#e2e8f0', 13) + U.text(300 + s * k * px / 2, 245, s * k + ' cm', '#e2e8f0', 13);
        const sa = 6 * s * s, v = s ** 3, sa2 = 6 * (s * k) ** 2, v2 = (s * k) ** 3;
        U.q(root, 'tab').innerHTML = `<tr><th></th><th>${L.old}</th><th>${L.nw}</th><th>×</th></tr>
          <tr><th>${U.af ? 'Rand' : 'Edge'}</th><td>${s} cm</td><td>${s * k} cm</td><td class="hi">${k}</td></tr>
          <tr><th>${U.af ? 'Buite-opp.' : 'Surface area'}</th><td>${sa} cm²</td><td>${sa2} cm²</td><td class="hi">${sa2 / sa} = ${k}²</td></tr>
          <tr><th>Volume</th><td>${v} cm³</td><td>${v2} cm³</td><td class="hi">${v2 / v} = ${k}³</td></tr>`;
      }
      root.addEventListener('input', draw); draw();
    }
  });

  /* 1704 Tree diagrams */
  S.add(1704, {
    en: { title: 'Tree Diagram Builder', how: 'Each path from left to right is one outcome. Pick an event and the matching paths light up: P(event) = matching outcomes ÷ all outcomes.', exps: ['Two coins', 'Three coins', 'Spinner twice'], ev: 'Event', outcomes: 'outcomes',
      events: [[['Two heads', o => o === 'HH'], ['Exactly one head', o => (o.match(/H/g) || []).length === 1], ['At least one tail', o => o.includes('T')]],
        [['Three heads', o => o === 'HHH'], ['Exactly two heads', o => (o.match(/H/g) || []).length === 2], ['At least one head', o => o.includes('H')]],
        [['Same colour twice', o => o[0] === o[1]], ['At least one red', o => o.includes('R')], ['No blue', o => !o.includes('B')]]] },
    af: { title: 'Boomdiagram-bouer', how: 'Elke pad van links na regs is een uitkoms. Kies ’n gebeurtenis en die paaie wat pas, lig op: P(gebeurtenis) = uitkomste wat pas ÷ alle uitkomste.', exps: ['Twee munte', 'Drie munte', 'Tolletjie twee keer'], ev: 'Gebeurtenis', outcomes: 'uitkomste',
      events: [[['Twee koppe', o => o === 'KK'], ['Presies een kop', o => (o.match(/K/g) || []).length === 1], ['Minstens een munt', o => o.includes('M')]],
        [['Drie koppe', o => o === 'KKK'], ['Presies twee koppe', o => (o.match(/K/g) || []).length === 2], ['Minstens een kop', o => o.includes('K')]],
        [['Twee keer dieselfde kleur', o => o[0] === o[1]], ['Minstens een rooi', o => o.includes('R')], ['Geen blou nie', o => !o.includes('B')]]] },
    build(root, L, U) {
      const coin = U.af ? ['K', 'M'] : ['H', 'T'];
      const EXP = [[coin, coin], [coin, coin, coin], [['R', 'G', 'B'], ['R', 'G', 'B']]];
      root.innerHTML = `<div class="g8-row">${tabs(L.exps, 'x', 0)}</div><div class="g8-row" data-k="evs"></div>
        <div class="g8-stage"><svg viewBox="0 0 640 330" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div>`;
      let x = 0, ev = -1;
      const col = c => ({ R: '#f87171', G: '#4ade80', B: '#60a5fa' }[c] || '#e2e8f0');
      function draw() {
        U.q(root, 'evs').innerHTML = L.ev + ': ' + L.events[x].map((e, i) => `<button class="g8-btn ghost" data-e="${i}" aria-pressed="${i === ev}">${e[0]}</button>`).join('');
        const stages = EXP[x], n = stages.length, outs = [];
        (function rec(p) { if (p.length === n) { outs.push(p); return; } stages[p.length].forEach(c => rec(p + c)); })('');
        const test = ev >= 0 ? L.events[x][ev][1] : () => false;
        const lx = i => 40 + i * (420 / n), Y = (depth, idx) => { const cnt = stages.slice(0, depth).reduce((a, s) => a * s.length, 1); return 20 + (idx + 0.5) * (290 / cnt); };
        let h = '';
        function node(depth, idx, prefix) {
          if (depth === n) {
            const hit = test(prefix);
            h += U.text(lx(n) + 30, Y(n, idx) + 5, prefix, hit ? '#fcd34d' : '#e2e8f0', 15, 'start', hit ? 'font-weight="800"' : '');
            return;
          }
          stages[depth].forEach((c, j) => {
            const child = idx * stages[depth].length + j, p2 = prefix + c, onPath = outs.some(o => o.startsWith(p2) && test(o));
            const x1 = depth === 0 ? lx(0) - 20 : lx(depth) + 10, y1 = depth === 0 ? 165 : Y(depth, idx);
            h += U.line(x1, y1, lx(depth + 1) - 8, Y(depth + 1, child), onPath ? '#fcd34d' : 'rgba(226,232,240,.35)', onPath ? 2.5 : 1.5);
            h += U.text(lx(depth + 1), Y(depth + 1, child) + 5, c, col(c), 15, 'middle', 'font-weight="700"');
            node(depth + 1, child, p2);
          });
        }
        node(0, 0, '');
        U.q(root, 'svg').innerHTML = h;
        const hits = outs.filter(test).length;
        U.q(root, 'out').innerHTML = `${outs.length} ${L.outcomes}: ${stages.map(s => s.length).join(' × ')} = ${outs.length}` + (ev >= 0 ? `<br>P(${L.events[x][ev][0].toLowerCase()}) = ${hits}/${outs.length}${U.frac(hits, outs.length) !== hits + '/' + outs.length ? ' = ' + U.frac(hits, outs.length) : ''}` : '');
      }
      root.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.x) { x = +b.dataset.x; ev = -1; press(root, 'x', x); draw(); }
        if (b.dataset.e) { ev = +b.dataset.e; draw(); }
      });
      draw();
    }
  });

  // ── global graphs ─────────────────────────────────────────────────
  const KINDS = { uf: [1, 2.2], us: [1, 0.8], f: [1, 0], ds: [1, -0.8], df: [1, -2.2] };
  function graphFrom(U, segs, hi) {
    const X0 = 50, Y0 = 250, W = 560, H = 220, n = Math.max(segs.length, 1);
    let y = 0, pts = [[0, 0]];
    segs.forEach(s => { y = Math.max(0, Math.min(5, y + KINDS[s][1])); pts.push([pts.length, y]); });
    const X = i => X0 + i * (W / Math.max(n, 6)), Y = v => Y0 - v / 5 * H;
    let h = U.arrow(X0, Y0, X0 + W + 10, Y0, '#94a3b8', 2) + U.arrow(X0, Y0, X0, Y0 - H - 15, '#94a3b8', 2);
    for (let i = 1; i < pts.length; i++) h += U.line(X(pts[i - 1][0]), Y(pts[i - 1][1]), X(pts[i][0]), Y(pts[i][1]), i - 1 === hi ? '#fcd34d' : '#9ed43c', i - 1 === hi ? 5 : 3.5, 'stroke-linecap="round"');
    return h;
  }

  /* 2001 Interpreting global graphs */
  S.add(2001, {
    en: { title: 'Read the Graph', how: 'This graph shows a taxi trip: distance from home against time. Step through the parts, then test yourself on a new graph.', next: 'Next part', test: 'Test me', which: 'What is happening in the yellow part?',
      desc: { uf: 'Increasing quickly (steep): the distance grows fast.', us: 'Increasing slowly (gentle slope).', f: 'Constant (flat): the distance does not change — the taxi has stopped.', ds: 'Decreasing slowly: coming back, but slowly.', df: 'Decreasing quickly (steep): coming back fast.' },
      opts: { uf: 'Increasing quickly', us: 'Increasing slowly', f: 'Constant', ds: 'Decreasing slowly', df: 'Decreasing quickly' }, ok: 'Correct!', no: a => `Not quite — it is: ${a}.`, axes: 'time → / ↑ distance' },
    af: { title: 'Lees die grafiek', how: 'Hierdie grafiek wys ’n taxirit: afstand van die huis teenoor tyd. Stap deur die dele en toets jouself dan op ’n nuwe grafiek.', next: 'Volgende deel', test: 'Toets my', which: 'Wat gebeur in die geel deel?',
      desc: { uf: 'Neem vinnig toe (steil): die afstand groei vinnig.', us: 'Neem stadig toe (geleidelike helling).', f: 'Konstant (plat): die afstand verander nie — die taxi het stilgehou.', ds: 'Neem stadig af: kom terug, maar stadig.', df: 'Neem vinnig af (steil): kom vinnig terug.' },
      opts: { uf: 'Neem vinnig toe', us: 'Neem stadig toe', f: 'Konstant', ds: 'Neem stadig af', df: 'Neem vinnig af' }, ok: 'Reg!', no: a => `Nie heeltemal nie — dit is: ${a}.`, axes: 'tyd → / ↑ afstand' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><button class="g8-btn" data-k="next">${L.next}</button><button class="g8-btn ghost" data-k="test">${L.test}</button><span class="g8-how" style="margin:0">${L.axes}</span></div>
        <div class="g8-stage"><svg viewBox="0 0 640 270" data-k="svg"></svg></div><div class="g8-out" data-k="out"></div><div class="g8-row" data-k="opts"></div>`;
      let segs = ['uf', 'f', 'us', 'f', 'df'], hi = -1, quiz = false;
      function draw() { U.q(root, 'svg').innerHTML = graphFrom(U, segs, hi); }
      U.q(root, 'next').onclick = () => { quiz = false; U.q(root, 'opts').innerHTML = ''; hi = (hi + 1) % segs.length; draw(); U.q(root, 'out').className = 'g8-out'; U.q(root, 'out').innerHTML = `<b>${hi + 1}.</b> ${L.desc[segs[hi]]}`; };
      U.q(root, 'test').onclick = () => {
        const ks = Object.keys(KINDS); segs = []; let y = 0;
        for (let i = 0; i < 6; i++) { let k; do { k = U.pick(ks); } while ((y >= 4 && k[0] === 'u') || (y <= 1 && k[0] === 'd')); y = Math.max(0, Math.min(5, y + KINDS[k][1])); segs.push(k); }
        hi = U.rnd(0, 5); quiz = true; draw();
        U.q(root, 'out').className = 'g8-out'; U.q(root, 'out').innerHTML = L.which;
        U.q(root, 'opts').innerHTML = ks.map(k => `<button class="g8-btn ghost" data-o="${k}">${L.opts[k]}</button>`).join('');
      };
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-o]'); if (!b || !quiz) return;
        const ok = b.dataset.o === segs[hi], o = U.q(root, 'out');
        o.className = 'g8-out ' + (ok ? 'good' : 'bad'); o.innerHTML = ok ? L.ok + ' ' + L.desc[segs[hi]] : L.no(L.opts[segs[hi]]);
      });
      draw();
      U.q(root, 'out').innerHTML = U.af ? 'Druk “Volgende deel” om die rit stap vir stap te lees.' : 'Press “Next part” to read the trip one part at a time.';
    }
  });

  /* 2002 Drawing global graphs */
  S.add(2002, {
    en: { title: 'Sketch the Story', how: 'Read the story and build its graph from the pieces, in order. Then check whether your sketch matches.', check: 'Check my graph', undo: 'Undo', clear: 'Clear', newp: 'New story',
      opts: { uf: '↗ up fast', us: '↗ up slowly', f: '→ flat', ds: '↘ down slowly', df: '↘ down fast' },
      stories: [
        ['A bath is filled quickly, left full while someone bathes, then drained slowly.', ['uf', 'f', 'ds']],
        ['A cyclist rides slowly up a hill away from home, rests at the top, then races straight back home.', ['us', 'f', 'df']],
        ['A plant grows slowly, then quickly in summer, then stops growing in winter.', ['us', 'uf', 'f']],
        ['Water in a kettle heats up quickly, stays at boiling point for a while, then cools slowly.', ['uf', 'f', 'ds']],
        ['A learner’s savings grow slowly for a few months, stay the same for a month, then drop quickly when she buys a phone.', ['us', 'f', 'df']]],
      good: 'Your graph matches the story!', bad: 'Not yet — compare each part of the story with each piece of your graph.' },
    af: { title: 'Skets die storie', how: 'Lees die storie en bou die grafiek uit die stukke, in volgorde. Kontroleer dan of jou skets pas.', check: 'Kontroleer my grafiek', undo: 'Ontdoen', clear: 'Maak skoon', newp: 'Nuwe storie',
      opts: { uf: '↗ vinnig op', us: '↗ stadig op', f: '→ plat', ds: '↘ stadig af', df: '↘ vinnig af' },
      stories: [
        ['’n Bad word vinnig volgemaak, bly vol terwyl iemand bad, en loop dan stadig leeg.', ['uf', 'f', 'ds']],
        ['’n Fietsryer ry stadig teen ’n bult op weg van die huis af, rus bo-op, en jaag dan reguit terug huis toe.', ['us', 'f', 'df']],
        ['’n Plant groei stadig, dan vinnig in die somer, en hou dan in die winter op groei.', ['us', 'uf', 'f']],
        ['Water in ’n ketel word vinnig warm, bly ’n ruk lank by kookpunt, en koel dan stadig af.', ['uf', 'f', 'ds']],
        ['’n Leerder se spaargeld groei ’n paar maande lank stadig, bly ’n maand lank dieselfde, en daal dan vinnig wanneer sy ’n foon koop.', ['us', 'f', 'df']]],
      good: 'Jou grafiek pas by die storie!', bad: 'Nog nie — vergelyk elke deel van die storie met elke stuk van jou grafiek.' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-out" data-k="story"></div><div class="g8-row">${Object.keys(KINDS).map(k => `<button class="g8-btn ghost" data-p="${k}">${L.opts[k]}</button>`).join('')}</div>
        <div class="g8-stage"><svg viewBox="0 0 640 270" data-k="svg"></svg></div>
        <div class="g8-row"><button class="g8-btn" data-k="chk">${L.check}</button><button class="g8-btn ghost" data-k="undo">${L.undo}</button><button class="g8-btn ghost" data-k="clr">${L.clear}</button><button class="g8-btn ghost" data-k="new">${L.newp}</button></div><div class="g8-out" data-k="out" style="display:none"></div>`;
      let st = 0, segs = [];
      function draw() { U.q(root, 'svg').innerHTML = graphFrom(U, segs, -1); U.q(root, 'story').innerHTML = `📖 ${L.stories[st][0]}`; }
      root.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        const o = U.q(root, 'out');
        if (b.dataset.p) { if (segs.length < 6) segs.push(b.dataset.p); o.style.display = 'none'; }
        if (b.dataset.k === 'undo') segs.pop();
        if (b.dataset.k === 'clr') segs = [];
        if (b.dataset.k === 'new') { st = (st + 1) % L.stories.length; segs = []; o.style.display = 'none'; }
        if (b.dataset.k === 'chk') { const ok = segs.join() === L.stories[st][1].join(); o.style.display = ''; o.className = 'g8-out ' + (ok ? 'good' : 'bad'); o.innerHTML = ok ? L.good : L.bad; }
        draw();
      });
      draw();
    }
  });

  /* 2003 Plotting points on the Cartesian plane */
  S.add(2003, {
    en: { title: 'Plot the Point', how: 'Click the grid where the point belongs. Remember: x first (across), then y (up or down).', target: p => `Plot <b>${p}</b>`, ok: (p, q) => `✓ Correct! ${p} is in quadrant ${q}.`, axis: p => `✓ Correct! ${p} lies on an axis, so it is in no quadrant.`, no: (c, p) => `✗ You clicked ${c}. For ${p}, go across first, then up or down.`, score: (a, b) => `Score: ${a} / ${b}`, skip: 'New point' },
    af: { title: 'Stip die punt', how: 'Klik op die rooster waar die punt hoort. Onthou: x eerste (oor), dan y (op of af).', target: p => `Stip <b>${p}</b>`, ok: (p, q) => `✓ Reg! ${p} is in kwadrant ${q}.`, axis: p => `✓ Reg! ${p} lê op ’n as, dus is dit in geen kwadrant nie.`, no: (c, p) => `✗ Jy het ${c} geklik. Vir ${p}, gaan eers oor en dan op of af.`, score: (a, b) => `Telling: ${a} / ${b}`, skip: 'Nuwe punt' },
    build(root, L, U) {
      root.innerHTML = `<div class="g8-row"><span class="g8-val" style="font-size:20px" data-k="t"></span><button class="g8-btn ghost" data-k="skip">${L.skip}</button><span class="g8-how" style="margin:0" data-k="sc"></span></div>
        <div class="g8-stage"><svg viewBox="0 0 400 400" data-k="svg" style="max-width:400px;cursor:crosshair;touch-action:manipulation"></svg></div><div class="g8-out" data-k="out"></div>`;
      const svg = U.q(root, 'svg'), N = 6, C = 200, s = 30;
      let tx, ty, done = 0, tries = 0, marks = '';
      const name = (x, y) => `(${U.fmt(x)} ; ${U.fmt(y)})`;
      function grid() {
        let h = '';
        for (let i = -N; i <= N; i++) { h += U.line(C + i * s, C - N * s, C + i * s, C + N * s, i ? 'rgba(255,255,255,.1)' : '#94a3b8', i ? 1 : 2) + U.line(C - N * s, C + i * s, C + N * s, C + i * s, i ? 'rgba(255,255,255,.1)' : '#94a3b8', i ? 1 : 2); if (i && i % 2 === 0) h += U.text(C + i * s, C + 16, i < 0 ? '−' + -i : i, 'rgba(226,232,240,.6)', 11) + U.text(C - 8, C - i * s + 4, i < 0 ? '−' + -i : i, 'rgba(226,232,240,.6)', 11, 'end'); }
        h += U.text(C + N * s - 4, C - 8, 'x', '#e2e8f0', 14) + U.text(C + 10, C - N * s + 12, 'y', '#e2e8f0', 14) + U.text(C + 3 * s, C - 3 * s, 'I', 'rgba(226,232,240,.25)', 22) + U.text(C - 3 * s, C - 3 * s, 'II', 'rgba(226,232,240,.25)', 22) + U.text(C - 3 * s, C + 3 * s, 'III', 'rgba(226,232,240,.25)', 22) + U.text(C + 3 * s, C + 3 * s, 'IV', 'rgba(226,232,240,.25)', 22);
        return h;
      }
      function make() { do { tx = U.rnd(-5, 5); ty = U.rnd(-5, 5); } while (tx === 0 && ty === 0); U.q(root, 't').innerHTML = L.target(name(tx, ty)); svg.innerHTML = grid() + marks; U.q(root, 'out').className = 'g8-out'; U.q(root, 'out').innerHTML = ''; }
      svg.addEventListener('click', e => {
        const r = svg.getBoundingClientRect(), x = Math.round(((e.clientX - r.left) / r.width * 400 - C) / s), y = Math.round((C - (e.clientY - r.top) / r.height * 400) / s);
        if (Math.abs(x) > N || Math.abs(y) > N) return;
        tries++;
        const ok = x === tx && y === ty, o = U.q(root, 'out');
        if (ok) {
          done++; marks += U.circle(C + x * s, C - y * s, 6, '#9ed43c') + U.text(C + x * s + 8, C - y * s - 8, name(x, y), '#9ed43c', 11, 'start');
          const q = x > 0 && y > 0 ? 'I' : x < 0 && y > 0 ? 'II' : x < 0 && y < 0 ? 'III' : x > 0 && y < 0 ? 'IV' : '';
          o.className = 'g8-out good'; o.innerHTML = q ? L.ok(name(x, y), q) : L.axis(name(x, y));
          U.q(root, 't').innerHTML = L.target(name(tx, ty)) + ' ✓';
          svg.innerHTML = grid() + marks;
          setTimeout(make, 1300);
        } else {
          svg.innerHTML = grid() + marks + U.circle(C + x * s, C - y * s, 6, '#f43f5e');
          o.className = 'g8-out bad'; o.innerHTML = L.no(name(x, y), name(tx, ty));
        }
        U.q(root, 'sc').textContent = L.score(done, tries);
      });
      U.q(root, 'skip').onclick = make;
      make();
    }
  });
})();
