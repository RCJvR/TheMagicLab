/* Math Magician Grade 9 — sims for chapters 14–20 (area, volume, transformations,
   3-D objects, data, probability, graphs). See sims.js. */
(function () {
  'use strict';
  const K = window.MMSims9;
  if (!K) return;
  const sin = d => Math.sin(K.rad(d)), cos = d => Math.cos(K.rad(d));

  /* 1401 Composite shapes */
  K.add(1401,
    ['Walk Around the Edge', 'Click every edge that belongs to the perimeter. An edge inside the shape does not count.'],
    ['Stap om die rand', 'Klik op elke rand wat deel van die omtrek is. ’n Rand binne die vorm tel nie.'],
    (root, U) => {
      // e: [path, label, x, y, length, outside?]
      const P = [
        { e: [['M120 60 H420', '10 m', 270, 50, 10, 1], ['M120 60 V180', '4 m', 98, 125, 4, 1], ['M120 180 H420', '10 m', 270, 204, 10, 1], ['M420 60 V180', '4 m', 398, 125, 4, 0], ['M420 60 A60 60 0 0 1 420 180', '½ × π × 4', 530, 125, 2 * Math.PI, 1]], p: '10 + 4 + 10 + ½ × π × 4 = 24 + 6,28 = 30,28 m', a: '10 × 4 + ½ × π × 2² = 40 + 6,28 = 46,28 m²', w: U.t('rectangle + semicircle', 'reghoek + halfsirkel') },
        { e: [['M200 130 V230', '5 m', 178, 185, 5, 1], ['M200 230 H380', '6 m', 290, 254, 6, 1], ['M380 130 V230', '5 m', 404, 185, 5, 1], ['M200 130 H380', '6 m', 290, 150, 6, 0], ['M200 130 L290 40', '5 m', 226, 78, 5, 1], ['M380 130 L290 40', '5 m', 356, 78, 5, 1]], x: U.line(290, 40, 290, 130, '#94a3b8', 1.5, 'stroke-dasharray="5 4"') + U.text(310, 105, '4 m', '#94a3b8', 14), p: '5 + 6 + 5 + 5 + 5 = 26 m', a: '6 × 5 + ½ × 6 × 4 = 30 + 12 = 42 m²', w: U.t('rectangle + triangle', 'reghoek + driehoek') },
        { e: [['M170 25 V235', '7 m', 148, 135, 7, 1], ['M170 25 H260', '3 m', 215, 18, 3, 1], ['M260 25 V145', '4 m', 282, 90, 4, 1], ['M260 145 V235', '3 m', 240, 195, 3, 0], ['M260 145 H410', '5 m', 335, 137, 5, 1], ['M410 145 V235', '3 m', 434, 195, 3, 1], ['M170 235 H410', '8 m', 290, 256, 8, 1]], p: '7 + 3 + 4 + 5 + 3 + 8 = 30 m', a: '3 × 7 + 5 × 3 = 21 + 15 = 36 m²', w: U.t('two rectangles', 'twee reghoeke') }];
      let p = 0, on; const q = k => U.q(root, k);
      root.innerHTML = K.stage(640, 265) + `<div class="g8-row g8-mono" data-k="sum" style="color:#fcd34d"></div>` + K.row(K.btn('chk', U.t('Check', 'Kontroleer')) + K.btn('new', U.t('Next shape', 'Volgende vorm'), 1)) + K.out();
      const draw = () => { q('svg').innerHTML = (P[p].x || '') + P[p].e.map((e, i) => `<g data-e="${i}" style="cursor:pointer"><path d="${e[0]}" stroke="transparent" stroke-width="26" fill="none" pointer-events="stroke"/><path d="${e[0]}" stroke="${on.has(i) ? '#9ed43c' : '#94a3b8'}" stroke-width="${on.has(i) ? 6 : 3}" fill="none"/>${U.text(e[2], e[3], e[1], on.has(i) ? '#c3e56f' : '#e2e8f0', 15)}</g>`).join(''); q('sum').textContent = `${U.t('You walked', 'Jy het gestap')}: ${U.fmt([...on].reduce((s, i) => s + P[p].e[i][4], 0), 2)} m`; };
      const start = () => { on = new Set(); U.say(q('out'), '', U.t('Click the edges. Click again to remove one.', 'Klik op die rande. Klik weer om een weg te neem.')); draw(); };
      q('svg').onclick = e => { const g = e.target.closest('[data-e]'); if (!g) return; const i = +g.dataset.e; if (!on.delete(i)) on.add(i); draw(); };
      q('chk').onclick = () => { const inn = P[p].e.some((e, i) => !e[5] && on.has(i)), mis = P[p].e.some((e, i) => e[5] && !on.has(i)); U.say(q('out'), inn || mis ? 'bad' : 'good', inn ? U.no + U.t('One of your edges is inside the shape.', 'Een van jou rande is binne die vorm.') : mis ? U.no + U.t('You have not walked all the way around yet.', 'Jy het nog nie heeltemal rondom gestap nie.') : `${U.ok}${U.t('Perimeter', 'Omtrek')} = ${P[p].p}<br>${U.t('Area', 'Oppervlakte')} (${P[p].w}) = ${P[p].a}`); };
      q('new').onclick = () => { p = (p + 1) % P.length; start(); }; start();
      const tap = i => q('svg').querySelector(`[data-e="${i}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })), go = f => { [...on].forEach(tap); P[p].e.forEach((e, i) => { if (f(e)) tap(i); }); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'edges', count: 3, next: () => q('new').click(), right: () => go(e => e[5]), wrong: () => go(() => 1) });
      let n = -1;
      K.ask(root, U, () => { n = (n + 1) % 2; const l = U.rnd(6, 12), b = U.rnd(3, l - 2), w = U.rnd(1, 2); return n === 0 ? { q: U.t(`A lawn of ${l} m by ${b} m has a path of ${w} m wide all around it. What is the area of the path?`, `’n Grasperk van ${l} m by ${b} m het reg rondom ’n paadjie van ${w} m breed. Wat is die oppervlakte van die paadjie?`), a: (l + 2 * w) * (b + 2 * w) - l * b, unit: 'm²', ex: `${l + 2 * w} × ${b + 2 * w} − ${l} × ${b} = ${(l + 2 * w) * (b + 2 * w)} − ${l * b} = ${(l + 2 * w) * (b + 2 * w) - l * b}` }
        : { q: U.t(`A square of ${2 * w + 4} cm has a triangle of base ${2 * w + 4} cm and height ${b} cm on top. What is the total area?`, `’n Vierkant van ${2 * w + 4} cm het ’n driehoek met basis ${2 * w + 4} cm en hoogte ${b} cm bo-op. Wat is die totale oppervlakte?`), a: (2 * w + 4) ** 2 + (w + 2) * b, unit: 'cm²', ex: `${(2 * w + 4) ** 2} + ½ × ${2 * w + 4} × ${b} = ${(2 * w + 4) ** 2 + (w + 2) * b}` }; });
    });

  /* 1402 Changing dimensions and units */
  K.add(1402,
    ['Scale It Up', 'Multiply both sides of the rectangle by k. Count how many of the small rectangles fit into the big one.'],
    ['Maak dit groter', 'Vermenigvuldig albei sye van die reghoek met k. Tel hoeveel van die klein reghoeke in die groot een pas.'],
    (root, U) => {
      root.innerHTML = K.row(K.slider('k', 'k', 1, 5, 2)) + K.stage(640, 270) + `<div class="g8-scroll" data-k="t"></div>`;
      const draw = () => { const k = K.val(root, U, 'k'), w = 75, h = 50; let s = ''; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) s += `<rect x="${40 + i * w}" y="${258 - (j + 1) * h}" width="${w}" height="${h}" fill="${i + j ? 'rgba(158,212,60,.22)' : 'rgba(252,211,77,.4)'}" stroke="#94a3b8" stroke-width="1.5"/>`; U.q(root, 'svg').innerHTML = s + U.text(460, 120, U.t('perimeter', 'omtrek') + ` × ${k}`, '#7dd3fc', 20, 'start') + U.text(460, 155, U.t('area', 'oppervlakte') + ` × ${k * k}`, '#c3e56f', 20, 'start'); U.q(root, 't').innerHTML = `<table class="g8-table"><tr><th></th><th>${U.t('Sides', 'Sye')}</th><th>${U.t('Perimeter', 'Omtrek')}</th><th>${U.t('Area', 'Oppervlakte')}</th></tr><tr><th>${U.t('Old', 'Oud')}</th><td>3 × 2 cm</td><td>10 cm</td><td>6 cm²</td></tr><tr><th>${U.t('New', 'Nuut')}</th><td>${3 * k} × ${2 * k} cm</td><td class="hi">${10 * k} cm</td><td class="hi">${6 * k * k} cm²</td></tr></table>`; };
      U.q(root, 'k').oninput = draw; draw(); let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 5; const k = U.rnd(2, 6), a = U.rnd(3, 20), d = U.rnd(12, 48) / 10;
        if (n === 0) return { q: U.t(`Every length of a shape is multiplied by ${k}. By what number is its area multiplied?`, `Elke lengte van ’n vorm word met ${k} vermenigvuldig. Met watter getal word sy oppervlakte vermenigvuldig?`), a: k * k, ex: `${k}² = ${k * k}` };
        if (n === 1) return { q: U.t(`${U.fmt(d)} m² = □ cm²`, `${U.fmt(d)} m² = □ cm²`), a: d * 10000, unit: 'cm²', tol: 1e-3, ex: `${U.fmt(d)} × 10\u00a0000 = ${U.fmt(d * 10000)}` };
        if (n === 2) return { q: U.t(`${a * 50} mm² = □ cm²`, `${a * 50} mm² = □ cm²`), a: a / 2, unit: 'cm²', ex: `${a * 50} ÷ 100 = ${U.fmt(a / 2)}` };
        if (n === 3) return { q: U.t(`The area of a square becomes ${k * k} times as big. By what number was each side multiplied?`, `Die oppervlakte van ’n vierkant word ${k * k} keer so groot. Met watter getal is elke sy vermenigvuldig?`), a: k, ex: `√${k * k} = ${k}` };
        return { q: U.t(`Only the length of a rectangle is multiplied by ${k}. By what number is its area multiplied?`, `Net die lengte van ’n reghoek word met ${k} vermenigvuldig. Met watter getal word sy oppervlakte vermenigvuldig?`), a: k, ex: U.t(`Only one dimension changes, so the area is × ${k}.`, `Net een afmeting verander, so die oppervlakte is × ${k}.`) };
      });
    });

  // a rectangular box drawn from the front: l across, h up, b going back
  const box = (U, x, y, l, b, h, f, st) => { const d = b * .5, F = [[x, y], [x + l, y], [x + l, y - h], [x, y - h]], B = F.map(p => [p[0] + d, p[1] - d * .7]); return U.poly([F[3], F[2], B[2], B[3]], f[1], st) + U.poly([F[1], B[1], B[2], F[2]], f[2], st) + U.poly(F, f[0], st); };

  /* 1501 Capacity and units of volume */
  K.add(1501,
    ['Fill the Tank', 'Set the size of the tank and fill it. 1 cm³ holds 1 ml, and 1 000 cm³ holds 1 litre.'],
    ['Vul die tenk', 'Stel die grootte van die tenk en vul dit. 1 cm³ hou 1 ml, en 1 000 cm³ hou 1 liter.'],
    (root, U) => {
      root.innerHTML = K.row(K.slider('l', 'l', 20, 100, 60, 10) + K.slider('b', 'b', 20, 60, 30, 10) + K.slider('h', 'h', 20, 60, 40, 10)) + K.row(K.slider('w', U.t('Water level', 'Watervlak'), 0, 100, 50, 25)) + K.stage(640, 265) + '<ul class="g8-steps" data-k="s"></ul>';
      const draw = () => {
        const cm = v => v + ' cm', l = K.val(root, U, 'l', cm), b = K.val(root, U, 'b', cm), h = K.val(root, U, 'h', cm), w = K.val(root, U, 'w', v => v + '%') / 100, s = 3.1, x = 90, y = 235, V = l * b * h;
        U.q(root, 'svg').innerHTML = (w ? box(U, x, y, l * s, b * s, h * s * w, ['rgba(56,189,248,.45)', 'rgba(125,211,252,.6)', 'rgba(14,165,233,.5)'], 'transparent') : '') + box(U, x, y, l * s, b * s, h * s, ['none', 'none', 'none'], '#e2e8f0') + U.text(x + l * s / 2, y + 22, l + ' cm', '#e2e8f0', 15) + U.text(x - 12, y - h * s / 2, h + ' cm', '#e2e8f0', 15, 'end') + U.text(x + l * s + b * s * .25 + 12, y - b * s * .175 + 14, b + ' cm', '#e2e8f0', 15, 'start');
        U.q(root, 's').innerHTML = `<li>V = ${l} × ${b} × ${h} = ${U.fmt(V)} cm³</li><li>= ${U.fmt(V)} ml = ${U.fmt(V)} ÷ 1\u00a0000 = <b>${U.fmt(V / 1000)} ${U.t('litres', 'liter')}</b></li><li>${U.t('Water now', 'Water nou')}: ${U.fmt(w * 100)}% = ${U.fmt(V * w / 1000)} ${U.t('litres', 'liter')}</li>`;
      };
      root.querySelectorAll('.g8-row').forEach(r => { r.oninput = draw; }); draw(); let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 5; const d = U.rnd(12, 95) / 10, l = U.rnd(2, 8) * 10, b = U.rnd(2, 5) * 10, h = U.rnd(2, 6) * 10, L = U.t('litres', 'liter');
        if (n === 0) return { q: U.t(`How many litres fit in a tank of ${l} cm × ${b} cm × ${h} cm?`, `Hoeveel liter pas in ’n tenk van ${l} cm × ${b} cm × ${h} cm?`), a: l * b * h / 1000, unit: L, ex: `${U.fmt(l * b * h)} cm³ ÷ 1\u00a0000 = ${U.fmt(l * b * h / 1000)}` };
        if (n === 1) return { q: `${U.fmt(d)} m³ = □ ${L}`, a: d * 1000, unit: L, ex: `${U.fmt(d)} × 1\u00a0000 = ${U.fmt(d * 1000)}` };
        if (n === 2) return { q: `${U.fmt(d)} cm³ = □ mm³`, a: d * 1000, unit: 'mm³', ex: `${U.fmt(d)} × 1\u00a0000 = ${U.fmt(d * 1000)}` };
        if (n === 3) return { q: `${U.fmt(d * 100)} ml = □ ${L}`, a: d / 10, unit: L, ex: `${U.fmt(d * 100)} ÷ 1\u00a0000 = ${U.fmt(d / 10)}` };
        return { q: `${U.fmt(d)} m³ = □ cm³`, a: d * 1e6, unit: 'cm³', tol: .01, ex: `${U.fmt(d)} × 1\u00a0000\u00a0000 = ${U.fmt(d * 1e6)}` };
      });
    });

  /* 1502 Changing dimensions: volume and surface area */
  K.add(1502,
    ['Stretch the Box', 'Multiply each length by its own number. When does the volume grow by k, by k² and by k³?'],
    ['Rek die boks', 'Vermenigvuldig elke lengte met sy eie getal. Wanneer groei die volume met k, met k² en met k³?'],
    (root, U) => {
      root.innerHTML = K.row(['l', 'b', 'h'].map(k => K.slider(k, k + ' ×', 1, 3, 2)).join('')) + K.row([1, 2, 3].map(k => `<button type="button" class="g8-btn ghost" data-a="${k}">${U.t('all', 'almal')} × ${k}</button>`).join('')) + K.stage(640, 270) + '<div class="g8-scroll" data-k="t"></div>' + K.out();
      const draw = () => {
        const [p, r, t] = ['l', 'b', 'h'].map(k => K.val(root, U, k)), s = 21, SA = (l, b, h) => 2 * (l * b + l * h + b * h), a = [4 * p, 3 * r, 2 * t], col = ['rgba(158,212,60,.35)', 'rgba(158,212,60,.55)', 'rgba(158,212,60,.2)'];
        U.q(root, 'svg').innerHTML = box(U, 30, 250, 4 * s, 3 * s, 2 * s, ['rgba(252,211,77,.4)', 'rgba(252,211,77,.6)', 'rgba(252,211,77,.25)'], '#fcd34d') + box(U, 220, 250, a[0] * s, a[1] * s, a[2] * s, col, '#9ed43c');
        const v = p * r * t, S = SA(...a); U.q(root, 't').innerHTML = `<table class="g8-table"><tr><th></th><th>l × b × h</th><th>${U.t('Surface area', 'Buite-oppervlakte')}</th><th>${U.t('Volume', 'Volume')}</th></tr><tr><th>${U.t('Old', 'Oud')}</th><td>4 × 3 × 2</td><td>52 cm²</td><td>24 cm³</td></tr><tr><th>${U.t('New', 'Nuut')}</th><td>${a.join(' × ')}</td><td>${S} cm²</td><td class="hi">${24 * v} cm³</td></tr></table>`;
        U.say(U.q(root, 'out'), '', `${U.t('Volume', 'Volume')} × ${p} × ${r} × ${t} = × <b>${v}</b>. ` + (p === r && r === t ? U.t(`All the lengths are × ${p}, so the surface area is × ${p}² = ${p * p} and the volume is × ${p}³ = ${v}.`, `Al die lengtes is × ${p}, so die buite-oppervlakte is × ${p}² = ${p * p} en die volume is × ${p}³ = ${v}.`) : U.t('The lengths do not all change by the same number, so the surface area has no simple rule. Work it out.', 'Die lengtes verander nie almal met dieselfde getal nie, so die buite-oppervlakte het nie ’n eenvoudige reël nie. Bereken dit.')));
      };
      root.querySelector('.g8-row').oninput = draw; root.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) { ['l', 'b', 'h'].forEach(k => { U.q(root, k).value = b.dataset.a; }); draw(); } }); draw(); let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 5; const k = U.rnd(2, 5), m = U.t('By what number is the', 'Met watter getal word die'), z = U.t('multiplied?', 'vermenigvuldig?'), all = U.t(`Every length of a solid is multiplied by ${k}. `, `Elke lengte van ’n liggaam word met ${k} vermenigvuldig. `), vol = 'volume', sa = U.t('surface area', 'buite-oppervlakte');
        if (n === 0) return { q: `${all}${m} ${vol} ${z}`, a: k ** 3, ex: `${k}³ = ${k ** 3}` };
        if (n === 1) return { q: `${all}${m} ${sa} ${z}`, a: k * k, ex: `${k}² = ${k * k}` };
        if (n === 2) return { q: U.t(`Only the height of a prism is multiplied by ${k}. `, `Net die hoogte van ’n prisma word met ${k} vermenigvuldig. `) + `${m} ${vol} ${z}`, a: k, ex: U.t(`Only one length changes: × ${k}`, `Net een lengte verander: × ${k}`) };
        if (n === 3) return { q: U.t(`The radius of a cylinder is multiplied by ${k}. Its height stays the same. `, `Die radius van ’n silinder word met ${k} vermenigvuldig. Sy hoogte bly dieselfde. `) + `${m} ${vol} ${z}`, a: k * k, ex: `V = πr²h: (${k}r)² = ${k * k}r²` };
        return { q: U.t(`The volume of a cube becomes ${k ** 3} times as big. By what number was each edge multiplied?`, `Die volume van ’n kubus word ${k ** 3} keer so groot. Met watter getal is elke rib vermenigvuldig?`), a: k, ex: `∛${k ** 3} = ${k}` };
      });
    });

  const poly = (U, P, pts, fill, col, names, tick) => U.poly(pts.map(p => [P.X(p[0]), P.Y(p[1])]), fill, col) + pts.map((p, i) => U.circle(P.X(p[0]), P.Y(p[1]), 4, col) + U.text(P.X(p[0]) + 9, P.Y(p[1]) - 8, names[i] + (tick || ''), col, 14)).join('');

  /* 1601 Describing transformations from coordinates */
  K.add(1601,
    ['Which Transformation?', 'First try the transformations and watch the coordinates. Then name the mystery transformation.'],
    ['Watter transformasie?', 'Probeer eers die transformasies en hou die koördinate dop. Gee dan die naam van die geheimsinnige transformasie.'],
    (root, U) => {
      const T = [
        [U.t('reflection in the x-axis', 'refleksie in die x-as'), (x, y) => [x, -y], '(x ; −y)'], [U.t('reflection in the y-axis', 'refleksie in die y-as'), (x, y) => [-x, y], '(−x ; y)'], [U.t('reflection in y = x', 'refleksie in y = x'), (x, y) => [y, x], '(y ; x)'],
        [U.t('rotation 90° anticlockwise', 'rotasie 90° antikloksgewys'), (x, y) => [-y, x], '(−y ; x)'], [U.t('rotation 90° clockwise', 'rotasie 90° kloksgewys'), (x, y) => [y, -x], '(y ; −x)'], [U.t('rotation 180°', 'rotasie 180°'), (x, y) => [-x, -y], '(−x ; −y)'], [U.t('translation 6 left, 5 down', 'translasie 6 links, 5 af'), (x, y) => [x - 6, y - 5], '(x − 6 ; y − 5)']];
      const S = [[1, 1], [5, 2], [2, 5]]; let t = 0;
      root.innerHTML = K.tabs(T.map((x, i) => [i, x[0]])) + K.stage(400, 400, 'svg', 400) + '<div class="g8-scroll" data-k="t"></div>';
      const fig = (A, B) => { const P = K.plane(U, -6, 6); return P.html + poly(U, P, A, 'rgba(56,189,248,.2)', '#38bdf8', 'ABC') + poly(U, P, B, 'rgba(251,146,60,.2)', '#fb923c', 'ABC', '′'); };
      const rows = (A, B) => `<table class="g8-table">${A.map((a, i) => `<tr><td>${'ABC'[i]}${K.pt(U, ...a)}</td><td>→</td><td>${'ABC'[i]}′${K.pt(U, ...B[i])}</td></tr>`).join('')}</table>`;
      const draw = () => { const B = S.map(p => T[t][1](...p)); U.q(root, 'svg').innerHTML = fig(S, B) + (t === 2 ? U.line(20, 380, 380, 20, '#fcd34d', 2, 'stroke-dasharray="7 5"') : ''); U.q(root, 't').innerHTML = rows(S, B) + `<div class="g8-mono" style="color:#fcd34d;margin:6px 0">(x ; y) → ${T[t][2]}</div>`; };
      K.onTabs(root, k => { t = +k; draw(); }); draw(); let last = -1;
      K.choice(root, U, () => {
        let i; do { i = U.rnd(0, 5); } while (i === last); last = i; let A; do { A = [0, 1, 2].map(() => [U.rnd(-5, 5), U.rnd(-5, 5)]); } while (Math.abs((A[1][0] - A[0][0]) * (A[2][1] - A[0][1]) - (A[2][0] - A[0][0]) * (A[1][1] - A[0][1])) < 8 || A.some(p => !p[0] || !p[1]) || T.slice(0, 6).filter(x => A.every((p, j) => x[1](...p).join() === T[i][1](...p).join() || (j > 0 && 0))).length > 1);
        const B = A.map(p => T[i][1](...p)), o = K.shuffle([i, ...K.shuffle([0, 1, 2, 3, 4, 5].filter(x => x !== i)).slice(0, 3)]);
        return { q: U.t('Which transformation takes ABC to A′B′C′?', 'Watter transformasie neem ABC na A′B′C′?') + `<div class="g8-stage"><svg viewBox="0 0 400 400" style="max-width:360px">${fig(A, B)}</svg></div>` + rows(A, B), opts: o.map(x => T[x][0]), a: o.indexOf(i), hint: U.t('Compare the coordinates. Did they swap places? Which signs changed?', 'Vergelyk die koördinate. Het hulle plekke geruil? Watter tekens het verander?'), ex: `(x ; y) → ${T[i][2]}` };
      }, U.t('Mystery transformation', 'Geheimsinnige transformasie'));
    });

  /* 1602 Enlargements: perimeter and area */
  K.add(1602,
    ['Stretch from the Origin', 'Change the scale factor k. The dashed lines from the origin go through each corner and its image.'],
    ['Rek vanaf die oorsprong', 'Verander die skaalfaktor k. Die stippellyne van die oorsprong af gaan deur elke hoekpunt en sy beeld.'],
    (root, U) => {
      const S = [[1, 1], [4, 1], [1, 5]];
      root.innerHTML = K.row(K.slider('k', 'k', .5, 3, 2, .5)) + K.stage(400, 400, 'svg', 400) + '<div class="g8-scroll" data-k="t"></div>' + K.out();
      const draw = () => {
        const k = K.val(root, U, 'k'), P = K.plane(U, -1, 16), B = S.map(p => p.map(v => v * k));
        U.q(root, 'svg').innerHTML = P.html + S.map((p, i) => { const e = Math.max(k, 1); return U.line(P.X(0), P.Y(0), P.X(p[0] * e), P.Y(p[1] * e), '#94a3b8', 1.5, 'stroke-dasharray="6 5"'); }).join('') + poly(U, P, B, 'rgba(251,146,60,.2)', '#fb923c', 'PQR', '′') + poly(U, P, S, 'rgba(56,189,248,.25)', '#38bdf8', k === 1 ? ['', '', ''] : 'PQR');
        U.q(root, 't').innerHTML = `<table class="g8-table"><tr><th></th><th>${U.t('Sides', 'Sye')}</th><th>${U.t('Perimeter', 'Omtrek')}</th><th>${U.t('Area', 'Oppervlakte')}</th></tr><tr><th>PQR</th><td>3; 4; 5</td><td>12</td><td>6</td></tr><tr><th>P′Q′R′</th><td>${[3, 4, 5].map(v => U.fmt(v * k)).join('; ')}</td><td class="hi">${U.fmt(12 * k)}</td><td class="hi">${U.fmt(6 * k * k)}</td></tr></table>`;
        U.say(U.q(root, 'out'), '', `${k > 1 ? U.t('Enlargement', 'Vergroting') : k < 1 ? U.t('Reduction', 'Verkleining') : U.t('No change', 'Geen verandering')}: (x ; y) → (${U.fmt(k)}x ; ${U.fmt(k)}y). ${U.t('Perimeter', 'Omtrek')} × ${U.fmt(k)}, ${U.t('area', 'oppervlakte')} × ${U.fmt(k)}² = ${U.fmt(k * k)}.`);
      };
      U.q(root, 'k').oninput = draw; draw(); let n = -1;
      K.ask(root, U, () => {
        n = (n + 1) % 4; const k = U.pick([2, 3, 4, .5]), a = U.rnd(2, 12) * 4, x = U.rnd(1, 6) * 2;
        if (n === 0) return { q: U.t(`A shape has an area of ${a} cm². It is enlarged by scale factor ${U.fmt(k)}. What is the area of the image?`, `’n Vorm het ’n oppervlakte van ${a} cm². Dit word met skaalfaktor ${U.fmt(k)} vergroot of verklein. Wat is die oppervlakte van die beeld?`).replace(k < 1 ? 'enlarged' : '\u0000', 'reduced'), a: a * k * k, unit: 'cm²', ex: `${a} × ${U.fmt(k)}² = ${U.fmt(a * k * k)}` };
        if (n === 1) return { q: U.t(`A shape has a perimeter of ${a} cm. The scale factor is ${U.fmt(k)}. What is the perimeter of the image?`, `’n Vorm het ’n omtrek van ${a} cm. Die skaalfaktor is ${U.fmt(k)}. Wat is die omtrek van die beeld?`), a: a * k, unit: 'cm', ex: `${a} × ${U.fmt(k)} = ${U.fmt(a * k)}` };
        if (n === 2) return { q: U.t(`P(${x} ; 3) → P′(${U.fmt(x * k)} ; ${U.fmt(3 * k)}). What is the scale factor?`, `P(${x} ; 3) → P′(${U.fmt(x * k)} ; ${U.fmt(3 * k)}). Wat is die skaalfaktor?`), a: k, ex: `${U.fmt(x * k)} ÷ ${x} = ${U.fmt(k)}` };
        return { q: U.t(`The area of an image is ${k * k * 100 / 100 >= 1 ? U.fmt(k * k) : U.fmt(k * k)} times the area of the shape. What is the scale factor?`, `Die oppervlakte van ’n beeld is ${U.fmt(k * k)} keer die oppervlakte van die vorm. Wat is die skaalfaktor?`), a: k, ex: `√${U.fmt(k * k)} = ${U.fmt(k)}` };
      });
    });

  /* 1701 Platonic solids, spheres and cylinders */
  K.add(1701,
    ['Turn the Solids', 'Choose a solid and turn it with the slider. Count its faces, vertices and edges, and test F + V − E = 2.'],
    ['Draai die liggame', 'Kies ’n liggaam en draai dit met die skuiwer. Tel sy vlakke, hoekpunte en ribbes, en toets F + V − E = 2.'],
    (root, U) => {
      const f = (1 + Math.sqrt(5)) / 2, g = 1 / f, cyc = a => a.flatMap(([x, y, z]) => [[x, y, z], [z, x, y], [y, z, x]]), pm = (a, b) => [[a, b], [a, -b], [-a, b], [-a, -b]], cube = [1, -1].flatMap(x => [1, -1].flatMap(y => [1, -1].map(z => [x, y, z])));
      const S = {
        te: [U.t('Tetrahedron', 'Tetraëder'), 4, U.t('triangles', 'driehoeke'), [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]], cu: [U.t('Cube', 'Kubus'), 6, U.t('squares', 'vierkante'), cube], oc: [U.t('Octahedron', 'Oktaëder'), 8, U.t('triangles', 'driehoeke'), cyc([[1, 0, 0], [-1, 0, 0]])],
        dd: [U.t('Dodecahedron', 'Dodekaëder'), 12, U.t('pentagons', 'vyfhoeke'), cube.concat(cyc(pm(g, f).map(p => [0, ...p])))], ic: [U.t('Icosahedron', 'Ikosaëder'), 20, U.t('triangles', 'driehoeke'), cyc(pm(1, f).map(p => [0, ...p]))]
      };
      const edges = V => { const d = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])); let m = 9; V.forEach((a, i) => V.forEach((b, j) => { if (j > i) m = Math.min(m, d(a, b)); })); return V.flatMap((a, i) => V.map((b, j) => [i, j]).filter(e => e[1] > i && d(a, V[e[1]]) < m + 1e-6)); };
      Object.values(S).forEach(s => { const r = Math.hypot(...s[3][0]); s[3] = s[3].map(p => p.map(v => v / r)); s[4] = edges(s[3]); });
      let k = 'cu';
      root.innerHTML = K.tabs([...['te', 'cu', 'oc', 'dd', 'ic'].map(x => [x, S[x][0]]), ['cy', U.t('Cylinder', 'Silinder')]]).replace('aria-pressed="true"', 'aria-pressed="false"').replace('data-tab="cu" aria-pressed="false"', 'data-tab="cu" aria-pressed="true"') + '<div class="g8-row" data-k="s"></div>' + K.stage('165 0 310 270', 0, 'svg', 420) + K.out();
      const draw = () => {
        const v = K.val(root, U, 'a', x => k === 'cy' ? x + ' cm' : x + '°'), svg = U.q(root, 'svg');
        if (k === 'cy') { const s = 13, w = 2 * Math.PI * v * s, r = v * s, h = 78, x = 320 - w / 2; svg.innerHTML = U.circle(320, 98 - r, r, 'rgba(56,189,248,.3)', 'stroke="#38bdf8" stroke-width="2"') + U.circle(320, 98 + h + r, r, 'rgba(56,189,248,.3)', 'stroke="#38bdf8" stroke-width="2"') + `<rect x="${x}" y="98" width="${w}" height="${h}" fill="rgba(158,212,60,.25)" stroke="#9ed43c" stroke-width="2"/>` + U.text(320, 142, U.fmt(2 * Math.PI * v, 2) + ' cm', '#c3e56f', 13); return U.say(U.q(root, 'out'), '', U.t('The net has two circles and a rectangle. The rectangle is as long as the circumference of the circle, so it wraps around exactly once: ' + `2 × π × ${v} = ${U.fmt(2 * Math.PI * v, 2)} cm`, 'Die net het twee sirkels en ’n reghoek. Die reghoek is so lank soos die omtrek van die sirkel, so dit vou presies een keer rondom: ' + `2 × π × ${v} = ${U.fmt(2 * Math.PI * v, 2)} cm`)); }
        const [n, F, sh, V, E] = S[k], P = V.map(([x, y, z]) => { const X = x * cos(v) + z * sin(v), Z = -x * sin(v) + z * cos(v), t = 22, Y = y * cos(t) - Z * sin(t); return [320 + X * 118, 135 - Y * 118, y * sin(t) + Z * cos(t)]; });
        svg.innerHTML = E.map(e => { const z = (P[e[0]][2] + P[e[1]][2]) / 2; return [z, U.line(...P[e[0]].slice(0, 2), ...P[e[1]].slice(0, 2), z > -.05 ? '#9ed43c' : '#64748b', z > -.05 ? 3 : 1.5, z > -.05 ? '' : 'stroke-dasharray="5 4"')]; }).sort((a, b) => a[0] - b[0]).map(x => x[1]).join('') + P.map(p => U.circle(p[0], p[1], p[2] > -.05 ? 5 : 3, p[2] > -.05 ? '#fcd34d' : '#94a3b8')).join('');
        U.say(U.q(root, 'out'), '', `<b>${n}</b>: ${F} ${sh}. F = ${F}, V = ${V.length}, E = ${E.length}; F + V − E = ${F} + ${V.length} − ${E.length} = ${F + V.length - E.length}`);
      };
      const tab = x => { k = x; U.q(root, 's').innerHTML = x === 'cy' ? K.slider('a', 'r', 1, 3, 2) : K.slider('a', U.t('Turn', 'Draai'), 0, 360, 25, 5); draw(); };
      U.q(root, 's').oninput = draw; K.onTabs(root, tab); tab('cu'); let n = -1; const EN = [U.t('faces', 'vlakke'), U.t('vertices', 'hoekpunte'), U.t('edges', 'ribbes')];
      K.ask(root, U, () => {
        n = (n + 1) % 4; if (n === 3) { const r = U.rnd(2, 9); return { q: U.t(`A cylinder has a radius of ${r} cm. How long is the rectangle in its net? Round to 2 decimals.`, `’n Silinder het ’n radius van ${r} cm. Hoe lank is die reghoek in sy net? Rond af tot 2 desimale.`), a: +(2 * Math.PI * r).toFixed(2), tol: .021, unit: 'cm', ex: `2 × π × ${r} = ${U.fmt(2 * Math.PI * r, 2)}` }; }
        const p = U.rnd(3, 9), py = U.rnd(0, 1), X = py ? [p + 1, p + 1, 2 * p] : [p + 2, 2 * p, 3 * p], o = [0, 1, 2].filter(i => i !== n);
        return { q: U.t(`A polyhedron has ${X[o[0]]} ${EN[o[0]]} and ${X[o[1]]} ${EN[o[1]]}. How many ${EN[n]} does it have?`, `’n Veelvlak het ${X[o[0]]} ${EN[o[0]]} en ${X[o[1]]} ${EN[o[1]]}. Hoeveel ${EN[n]} het dit?`), a: X[n], ex: `F + V − E = 2: ${X[0]} + ${X[1]} − ${X[2]} = 2` };
      });
    });

  /* 1801 Choosing and drawing graphs */
  K.add(1801,
    ['Pie Chart Builder', 'Set how many learners use each kind of transport. Watch how each count becomes an angle.'],
    ['Sirkeldiagram-bouer', 'Stel hoeveel leerders elke soort vervoer gebruik. Kyk hoe elke telling ’n hoek word.'],
    (root, U) => {
      const C = [[U.t('walk', 'stap'), 16, '#9ed43c'], [U.t('taxi', 'taxi'), 12, '#38bdf8'], [U.t('car', 'motor'), 8, '#fb923c'], [U.t('bus', 'bus'), 4, '#a78bfa']];
      root.innerHTML = K.row(C.map((c, i) => K.slider('v' + i, c[0], 0, 20, c[1])).join('')) + K.stage('190 0 260 250', 0, 'svg', 340) + '<div class="g8-scroll" data-k="t"></div><div class="g8-mono" data-k="w" style="color:#e2e8f0;margin-top:6px"></div>';
      const draw = () => {
        const v = C.map((c, i) => K.val(root, U, 'v' + i)), T = v.reduce((a, b) => a + b, 0); let a = 90, h = '';
        if (T) v.forEach((x, i) => { const d = x / T * 360, m = a - d / 2; h += K.wedge(320, 125, 112, a - d, a, C[i][2]) + (d > 24 ? U.text(320 + 72 * cos(m), 130 - 72 * sin(m), C[i][0], '#0b1020', 15, 'middle', 'font-weight="800"') : ''); a -= d; });
        U.q(root, 'svg').innerHTML = h; U.q(root, 't').innerHTML = `<table class="g8-table"><tr><th></th>${C.map(c => `<th>${c[0]}</th>`).join('')}<th>${U.t('Total', 'Totaal')}</th></tr><tr><th>${U.t('Learners', 'Leerders')}</th>${v.map(x => `<td>${x}</td>`).join('')}<td>${T}</td></tr><tr><th>${U.t('Angle', 'Hoek')}</th>${v.map(x => `<td class="hi">${T ? U.fmt(+(x / T * 360).toFixed(1)) : 0}°</td>`).join('')}<td>${T ? 360 : 0}°</td></tr></table>`; U.q(root, 'w').innerHTML = `${T ? `${C[0][0]}: ${v[0]}/${T} × 360° ${Math.abs(v[0] / T * 3600 - Math.round(v[0] / T * 3600)) < 1e-6 ? '=' : '≈'} ${U.fmt(+(v[0] / T * 360).toFixed(1))}°` : ''}`;
      };
      root.querySelector('.g8-row').oninput = draw; draw();
      const G = [U.t('Bar graph', 'Staafgrafiek'), U.t('Double bar graph', 'Dubbele staafgrafiek'), U.t('Pie chart', 'Sirkeldiagram'), U.t('Broken-line graph', 'Gebroke-lyngrafiek'), U.t('Histogram', 'Histogram'), U.t('Scatter plot', 'Spreidiagram')];
      const Q = [[0, U.t('How many learners play each kind of sport', 'Hoeveel leerders elke soort sport speel'), U.t('counts in separate categories', 'tellings in aparte kategorieë')], [3, U.t('The temperature at noon on every day of a week', 'Die middagtemperatuur op elke dag van ’n week'), U.t('a change over time', '’n verandering oor tyd')], [4, U.t('The heights of 200 learners in groups of 10 cm', 'Die lengtes van 200 leerders in groepe van 10 cm'), U.t('numerical data in intervals', 'numeriese data in intervalle')], [5, U.t('Is there a link between hours of study and test marks?', 'Is daar ’n verband tussen ure se studie en toetspunte?'), U.t('two quantities that may be related', 'twee hoeveelhede wat dalk verwant is')], [1, U.t('The number of boys and of girls who play each kind of sport', 'Die getal seuns en die getal meisies wat elke soort sport speel'), U.t('two groups across the same categories', 'twee groepe oor dieselfde kategorieë')], [2, U.t('What part of a family’s income goes to rent, food and transport', 'Watter deel van ’n gesin se inkomste na huur, kos en vervoer gaan'), U.t('the parts of one whole', 'die dele van een geheel')]]; let n = -1;
      K.choice(root, U, () => { n = (n + 1) % Q.length; return { q: U.t('Which graph fits best?', 'Watter grafiek pas die beste?') + ` <b style="color:#fcd34d">${Q[n][1]}</b>`, opts: G, a: Q[n][0], hint: `${U.t('Think of the kind of data', 'Dink aan die soort data')}: ${Q[n][2]}.`, ex: `${G[Q[n][0]]}: ${Q[n][2]}.` }; });
    });

  /* 1901 Tree diagrams */
  K.add(1901,
    ['Pick the Paths', 'Two counters are taken, one after the other, and the first is put back. Click every outcome that belongs to the event.'],
    ['Kies die paaie', 'Twee tellers word uitgehaal, een na die ander, en die eerste word teruggesit. Klik op elke uitkoms wat by die gebeurtenis hoort.'],
    (root, U) => {
      const O = ['RR', 'RB', 'BR', 'BB'], EV = [[U.t('one of each colour', 'een van elke kleur'), ['RB', 'BR']], [U.t('both red', 'albei rooi'), ['RR']], [U.t('at least one red', 'ten minste een rooi'), ['RR', 'RB', 'BR']], [U.t('the same colour twice', 'twee keer dieselfde kleur'), ['RR', 'BB']]]; let e = 0, on = new Set(); const q = k => U.q(root, k);
      root.innerHTML = K.row(K.slider('r', U.t('red', 'rooi'), 1, 6, 3) + K.slider('b', U.t('blue', 'blou'), 1, 6, 2)) + `<div class="g8-row"><span data-k="ev" style="color:#fcd34d;font-weight:700"></span></div>` + K.stage(640, 300) + K.row(K.btn('chk', U.t('Check', 'Kontroleer')) + K.btn('new', U.t('Next event', 'Volgende gebeurtenis'), 1)) + K.out();
      const val = () => [+q('r').value, +q('b').value], cnt = o => { const [r, b] = val(); return (o[0] === 'R' ? r : b) * (o[1] === 'R' ? r : b); };
      const draw = () => {
        const r = K.val(root, U, 'r'), b = K.val(root, U, 'b'), n = r + b, col = { R: '#fb7185', B: '#38bdf8' }, y1 = { R: 75, B: 225 }, F = { R: `${r}/${n}`, B: `${b}/${n}` }; let h = '';
        'RB'.split('').forEach(c => { h += U.line(40, 150, 200, y1[c], col[c], 3) + U.text(112, c === 'R' ? 90 : 222, F[c], col[c], 15) + U.circle(218, y1[c], 17, col[c]) + U.text(218, y1[c] + 6, c, '#0b1020', 16, 'middle', 'font-weight="800"'); 'RB'.split('').forEach(d => { const y = y1[c] + (d === 'R' ? -38 : 38), o = c + d; h += U.line(236, y1[c], 368, y, col[d], 3) + U.text(300, (y1[c] + y) / 2 + (d === 'R' ? -11 : 27), F[d], col[d], 15) + U.circle(386, y, 17, col[d]) + U.text(386, y + 6, d, '#0b1020', 16, 'middle', 'font-weight="800"') + `<g data-o="${o}" style="cursor:pointer"><rect x="420" y="${y - 21}" width="208" height="42" rx="9" fill="${on.has(o) ? 'rgba(158,212,60,.28)' : 'rgba(148,163,184,.10)'}" stroke="${on.has(o) ? '#9ed43c' : '#64748b'}" stroke-width="2"/>${U.text(524, y + 6, `P(${o}) = ${cnt(o)}/${n * n}`, '#e2e8f0', 15)}</g>`; }); });
        q('svg').innerHTML = h; q('ev').textContent = `${U.t('Event', 'Gebeurtenis')}: ${EV[e][0]}`;
      };
      const msg = () => U.say(q('out'), '', U.t('Multiply along a path. Add the paths you want.', 'Vermenigvuldig langs ’n pad. Tel die paaie op wat jy wil hê.'));
      q('svg').onclick = x => { const g = x.target.closest('[data-o]'); if (!g) return; if (!on.delete(g.dataset.o)) on.add(g.dataset.o); draw(); };
      root.querySelector('.g8-row').oninput = () => { draw(); msg(); };
      q('chk').onclick = () => { const W = EV[e][1], ok = W.length === on.size && W.every(o => on.has(o)), n = val()[0] + val()[1], s = W.reduce((a, o) => a + cnt(o), 0), t = `${s}/${n * n}`, u = U.frac(s, n * n); U.say(q('out'), ok ? 'good' : 'bad', ok ? `${U.ok}P(${EV[e][0]}) = ${W.length > 1 ? W.map(o => `${cnt(o)}/${n * n}`).join(' + ') + ' = ' : ''}${t}${u === t ? '' : ' = ' + u}` : U.no + U.t('Read each path from left to right. Does it fit the event?', 'Lees elke pad van links na regs. Pas dit by die gebeurtenis?')); };
      q('new').onclick = () => { e = (e + 1) % EV.length; on = new Set(); draw(); msg(); }; draw(); msg();
      const tap = o => q('svg').querySelector(`[data-o="${o}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })), go = L => { [...on].forEach(tap); L.forEach(tap); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'paths', count: 4, next: () => q('new').click(), right: () => go(EV[e][1]), wrong: () => go(['BB', 'RB']) });
      K.ask(root, U, () => { const r = U.rnd(1, 4), b = U.rnd(1, 4), n = r + b, k = U.rnd(0, 1), s = k ? n * n - b * b : 2 * r * b; return { q: U.t(`A bag has ${r} red and ${b} blue counters. One is taken and put back, and another is taken. What is P(${k ? 'at least one red' : 'one of each colour'})? Type a fraction.`, `’n Sak het ${r} rooi en ${b} blou tellers. Een word uitgehaal en teruggesit, en nog een word uitgehaal. Wat is P(${k ? 'ten minste een rooi' : 'een van elke kleur'})? Tik ’n breuk.`), a: s / n / n, s: `${s}/${n * n}`, ex: k ? `1 − P(BB) = 1 − ${b * b}/${n * n} = ${s}/${n * n}` : `P(RB) + P(BR) = ${r * b}/${n * n} + ${r * b}/${n * n} = ${s}/${n * n}` }; });
    });

  /* 2001 Interpreting graphs */
  K.add(2001,
    ['Read the Tank', 'The graph shows the water in a tank. Move the time to read it, then click the part of the graph that answers the question.'],
    ['Lees die tenk', 'Die grafiek wys die water in ’n tenk. Skuif die tyd om dit te lees, en klik dan op die deel van die grafiek wat die vraag beantwoord.'],
    (root, U) => {
      let N, task; const q = k => U.q(root, k), X = t => 60 + t * 55, Y = v => 215 - v * 1.85, L = U.t('litres', 'liter');
      const TK = [
        [U.t('Click the part where the water stays constant.', 'Klik op die deel waar die water konstant bly.'), r => r.indexOf(0)], [U.t('Click the part where the water increases.', 'Klik op die deel waar die water toeneem.'), r => r.findIndex(x => x > 0)],
        [U.t('Click the part where the water decreases fastest.', 'Klik op die deel waar die water die vinnigste afneem.'), r => r.indexOf(Math.min(...r))], [U.t('Click the part where the water decreases slowly.', 'Klik op die deel waar die water stadig afneem.'), r => r.indexOf(Math.max(...r.filter(x => x < 0)))]];
      root.innerHTML = K.row(K.slider('t', U.t('Time (h)', 'Tyd (h)'), 0, 10, 0, .5)) + K.stage(640, 260) + `<div data-k="q" style="font-size:16px;color:#fcd34d;font-weight:700"></div>` + K.out() + K.row(K.btn('nq', U.t('Next question', 'Volgende vraag'), 1) + K.btn('new', U.t('New graph', 'Nuwe grafiek'), 1));
      const rate = () => N.slice(1).map((p, i) => (p[1] - N[i][1]) / (p[0] - N[i][0])), at = t => { const i = Math.max(1, N.findIndex(p => p[0] >= t)), a = N[i - 1], b = N[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); };
      const draw = () => {
        const t = K.val(root, U, 't'); let h = ''; for (let i = 0; i <= 10; i++) h += U.line(X(i), Y(0), X(i), Y(100), 'rgba(148,163,184,.2)', 1) + U.text(X(i), 233, i, '#94a3b8', 12); for (let v = 0; v <= 100; v += 20) h += U.line(X(0), Y(v), X(10), Y(v), 'rgba(148,163,184,.2)', 1) + U.text(52, Y(v) + 4, v, '#94a3b8', 12, 'end');
        h += U.text(610, 252, U.t('time (h)', 'tyd (h)'), '#94a3b8', 14, 'end') + U.text(64, 20, L, '#94a3b8', 14, 'start');
        N.slice(1).forEach((p, i) => { const a = [X(N[i][0]), Y(N[i][1]), X(p[0]), Y(p[1])]; h += `<g data-p="${i}" style="cursor:pointer">${U.line(...a, 'transparent', 30)}${U.line(...a, '#9ed43c', 4, 'stroke-linecap="round"')}</g>`; });
        q('svg').innerHTML = h + U.line(X(t), Y(at(t)), X(t), Y(0), '#fcd34d', 1.5, 'stroke-dasharray="5 4"') + U.circle(X(t), Y(at(t)), 7, '#fcd34d', 'pointer-events="none"') + U.text(X(t) + (t > 8 ? -12 : 12), Y(at(t)) - 10, U.fmt(at(t)) + ' l', '#fcd34d', 15, t > 8 ? 'end' : 'start');
      };
      const ask = () => { q('q').textContent = TK[task][0]; U.say(q('out'), '', U.t('Read the graph from left to right.', 'Lees die grafiek van links na regs.')); };
      const make = () => { let ok = false; while (!ok) { let r = K.shuffle([0, U.pick([10, 15, 20]), -5 * U.rnd(1, 2), -5 * U.rnd(4, 5)]), t = 0, v = U.rnd(2, 5) * 20; const w = K.shuffle([2, 2, 3, 3]); N = [[0, v]]; r.forEach((x, i) => { t += w[i]; v += x * w[i]; N.push([t, v]); }); ok = N.every(p => p[1] >= 0 && p[1] <= 100); } task = 0; q('t').value = 0; draw(); ask(); };
      q('svg').onclick = e => { const g = e.target.closest('[data-p]'); if (!g) return; const i = +g.dataset.p, r = rate(), ok = i === TK[task][1](r), a = N[i], b = N[i + 1], s = `(${b[1]} − ${a[1]}) ÷ (${b[0]} − ${a[0]}) = ${U.fmt(r[i])}`; U.say(q('out'), ok ? 'good' : 'bad', (ok ? U.ok : U.no) + U.t(`From ${a[0]} h to ${b[0]} h the rate is ${s} litres per hour.`, `Van ${a[0]} h tot ${b[0]} h is die tempo ${s} liter per uur.`)); };
      q('t').oninput = draw; q('nq').onclick = () => { task = (task + 1) % TK.length; ask(); }; make(); let A;
      q('new').onclick = () => { make(); A.next(); };
      const tap = i => { q('svg').querySelector(`[data-p="${i}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); return q('out').className; };
      K.hook(root, { name: 'parts', count: 4, next: () => q('nq').click(), right: () => tap(TK[task][1](rate())), wrong: () => tap((TK[task][1](rate()) + 1) % 4) });
      let n = -1;
      A = K.ask(root, U, () => { n = (n + 1) % 3; const r = rate(), i = r.findIndex(x => n === 1 ? x > 0 : x < 0), a = N[i], b = N[i + 1]; return n === 2 ? { q: U.t('Look at your graph. How many litres are in the tank at the start?', 'Kyk na jou grafiek. Hoeveel liter is aan die begin in die tenk?'), a: N[0][1], unit: L, ex: U.t(`The y-intercept is (0 ; ${N[0][1]}).`, `Die y-afsnit is (0 ; ${N[0][1]}).`) } : { q: U.t(`Look at your graph. By how many litres per hour does the water ${n ? 'increase' : 'decrease'} from ${a[0]} h to ${b[0]} h?`, `Kyk na jou grafiek. Met hoeveel liter per uur neem die water van ${a[0]} h tot ${b[0]} h ${n ? 'toe' : 'af'}?`), a: Math.abs(r[i]), unit: 'l/h', ex: `${Math.abs(b[1] - a[1])} ÷ ${b[0] - a[0]} = ${U.fmt(Math.abs(r[i]))}` }; });
    });

  /* 2002 Drawing global graphs */
  K.add(2002,
    ['Sketch the Story', 'Build the graph of the story from the pieces, from left to right. A curve means that the change gets faster or slower.'],
    ['Skets die storie', 'Bou die storie se grafiek uit die stukke, van links na regs. ’n Kromme beteken dat die verandering vinniger of stadiger word.'],
    (root, U) => {
      // each piece: [dy, curve]: curve 1 = starts flat and gets steeper, −1 = starts steep and gets flatter, 0 = straight
      const PC = { u: [1, 0], d: [-1, 0], f: [0, 0], us: [1, 1], uf: [1, -1], ds: [-1, 1], df: [-1, -1] };
      const ST = [
        [U.t('Height of a skydiver: the skydiver falls faster and faster, opens the parachute, and then sinks at a steady speed.', 'Hoogte van ’n valskermspringer: die springer val al hoe vinniger, maak die valskerm oop, en sak dan teen ’n konstante spoed.'), ['ds', 'd']],
        [U.t('Height of a lift: it goes up at a steady speed, waits at the top floor, and comes down at a steady speed.', 'Hoogte van ’n hysbak: dit gaan teen ’n konstante spoed op, wag by die boonste verdieping, en kom teen ’n konstante spoed af.'), ['u', 'f', 'd']],
        [U.t('Temperature of hot tea in a cold room: it cools quickly at first and then more and more slowly.', 'Temperatuur van warm tee in ’n koue kamer: dit koel eers vinnig af en dan al hoe stadiger.'), ['df']],
        [U.t('Distance of a car from home: it drives away faster and faster, keeps a steady speed for a while, and then stops.', 'Afstand van ’n motor van die huis af: dit ry al hoe vinniger weg, hou ’n ruk lank ’n konstante spoed, en stop dan.'), ['us', 'u', 'f']],
        [U.t('Height of water in a vase that gets wider towards the top: a tap fills it at a steady rate until it is full.', 'Hoogte van water in ’n vaas wat na bo wyer word: ’n kraan vul dit teen ’n konstante tempo totdat dit vol is.'), ['uf']]];
      let p = 0, g = []; const q = k => U.q(root, k), curve = (x, y, w, h, c) => c === 0 ? `L${x + w} ${y + h}` : c === 1 ? `Q${x + w * .72} ${y + h * .06} ${x + w} ${y + h}` : `Q${x + w * .28} ${y + h * .94} ${x + w} ${y + h}`;
      const icon = k => { const [d, c] = PC[k], y = d > 0 ? 28 : d < 0 ? 6 : 17; return `<svg viewBox="0 0 44 34" width="44" height="34" style="display:block"><path d="M4 ${y} ${curve(4, y, 36, -d * 22, c)}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`; };
      const nm = { u: U.t('straight up', 'reguit op'), d: U.t('straight down', 'reguit af'), f: U.t('level', 'gelyk'), us: U.t('up, getting steeper', 'op, word steiler'), uf: U.t('up, getting flatter', 'op, word platter'), ds: U.t('down, getting steeper', 'af, word steiler'), df: U.t('down, getting flatter', 'af, word platter') };
      root.innerHTML = `<div data-k="s" style="font-size:16px;line-height:1.6;color:#e2e8f0"></div><div class="g8-row">${Object.keys(PC).map(k => `<button type="button" class="g8-btn ghost" data-pc="${k}" aria-label="${nm[k]}" title="${nm[k]}">${icon(k)}</button>`).join('')}</div>` + K.stage(640, 250) + K.row(K.btn('chk', U.t('Check my graph', 'Kontroleer my grafiek')) + K.btn('undo', U.t('Undo', 'Ontdoen'), 1) + K.btn('new', U.t('Next story', 'Volgende storie'), 1)) + K.out();
      const draw = () => { let y = 0, ys = [0]; g.forEach(k => { y += PC[k][0]; ys.push(y); }); const lo = Math.min(0, ...ys), hi = Math.max(0, ...ys), s = 165 / Math.max(1, hi - lo), Y = v => 205 - (v - lo) * s, w = Math.min(170, 520 / Math.max(1, g.length)); let d = `M60 ${Y(0)}`; g.forEach((k, i) => { d += ' ' + curve(60 + i * w, Y(ys[i]), w, Y(ys[i + 1]) - Y(ys[i]), PC[k][1]); }); q('svg').innerHTML = U.arrow(60, 225, 60, 14, '#94a3b8') + U.arrow(60, 225, 620, 225, '#94a3b8') + U.text(615, 245, U.t('time', 'tyd'), '#94a3b8', 14, 'end') + (g.length ? `<path d="${d}" fill="none" stroke="#9ed43c" stroke-width="4" stroke-linecap="round"/>` : U.text(330, 125, U.t('Press a piece to begin', 'Druk ’n stuk om te begin'), '#94a3b8', 16)); };
      const start = () => { g = []; q('s').textContent = '📖 ' + ST[p][0]; U.say(q('out'), '', U.t(`This story has ${ST[p][1].length} part${ST[p][1].length > 1 ? 's' : ''}.`, `Hierdie storie het ${ST[p][1].length} ${ST[p][1].length > 1 ? 'dele' : 'deel'}.`)); draw(); };
      root.addEventListener('click', e => { const b = e.target.closest('[data-pc]'); if (b && g.length < 5) { g.push(b.dataset.pc); draw(); } });
      q('undo').onclick = () => { g.pop(); draw(); }; q('new').onclick = () => { p = (p + 1) % ST.length; start(); };
      q('chk').onclick = () => { const W = ST[p][1], i = W.findIndex((k, j) => g[j] !== k), ok = i < 0 && g.length === W.length; U.say(q('out'), ok ? 'good' : 'bad', ok ? `${U.ok}${W.map(k => nm[k]).join(' → ')}` : U.no + (i < 0 ? U.t('You have too many parts.', 'Jy het te veel dele.') : g[i] == null ? U.t('A part is still missing.', 'Daar kort nog ’n deel.') : U.t(`Look at part ${i + 1} again: does it go up or down, and does it get faster, slower or stay steady?`, `Kyk weer na deel ${i + 1}: gaan dit op of af, en word dit vinniger, stadiger of bly dit konstant?`))); };
      start(); const go = L => { while (g.length) q('undo').click(); L.forEach(k => root.querySelector(`[data-pc="${k}"]`).click()); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'sketch', count: 5, next: () => q('new').click(), right: () => go(ST[p][1]), wrong: () => go(ST[p][1].slice(1).concat('u')) });
    });

  /* 2003 Drawing straight-line graphs */
  K.add(2003,
    ['Two Points Make a Line', 'Work out the two intercepts. Click them on the plane and the line is drawn through your points.'],
    ['Twee punte maak ’n lyn', 'Bereken die twee afsnitte. Klik hulle op die vlak en die lyn word deur jou punte getrek.'],
    (root, U) => {
      let m, c, a, pts; const q = k => U.q(root, k), P = K.plane(U, -6, 6);
      root.innerHTML = `<div class="g8-row"><span class="g8-mono" data-k="e" style="font-size:20px;color:#fcd34d"></span></div>` + K.stage(400, 400, 'svg', 420, 'cursor:crosshair;touch-action:manipulation') + K.out() + K.row(K.btn('clr', U.t('Clear points', 'Vee punte uit'), 1) + K.btn('new', U.t('New line', 'Nuwe lyn'), 1));
      const on = p => Math.abs(m * p[0] + c - p[1]) < 1e-9;
      const draw = () => { let h = P.html; if (pts.length === 2 && (pts[0][0] !== pts[1][0])) { const g = (pts[1][1] - pts[0][1]) / (pts[1][0] - pts[0][0]); h += K.graph(U, P, -6, 6, g, pts[0][1] - g * pts[0][0], pts.every(on) ? '#9ed43c' : '#fb7185'); } else if (pts.length === 2) h += U.line(P.X(pts[0][0]), P.Y(-6), P.X(pts[0][0]), P.Y(6), '#fb7185', 3); q('svg').innerHTML = h + pts.map(p => U.circle(P.X(p[0]), P.Y(p[1]), 6, '#fcd34d') + U.text(P.X(p[0]) + 10, P.Y(p[1]) + (p[1] > 5 ? 18 : -9), K.pt(U, ...p), '#fcd34d', 13, p[0] > 3 ? 'end' : 'start')).join(''); };
      const start = () => { do { a = U.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); m = U.pick([-2, -1, 1, 2, ...(a % 2 ? [3, -3] : [.5, -.5])]); c = -m * a; } while (Math.abs(c) > 6); pts = []; q('e').textContent = `y = ${K.lin(U, m, c)}`; U.say(q('out'), '', U.t('y-intercept: put x = 0. x-intercept: put y = 0. Click both points.', 'y-afsnit: stel x = 0. x-afsnit: stel y = 0. Klik op albei punte.')); draw(); };
      const put = (x, y) => {
        if (pts.length === 2) pts = []; if (pts.some(p => p[0] === x && p[1] === y)) return; pts.push([x, y]); draw();
        if (!on([x, y])) return U.say(q('out'), 'bad', U.t(`${K.pt(U, x, y)} is not on the line: for x = ${U.fmt(x)}, y = ${U.fmt(m * x + c)}.`, `${K.pt(U, x, y)} is nie op die lyn nie: vir x = ${U.fmt(x)} is y = ${U.fmt(m * x + c)}.`));
        if (pts.length < 2) return U.say(q('out'), 'good', x === 0 ? U.t(`That is the y-intercept ${K.pt(U, 0, c)}. Now the x-intercept.`, `Dit is die y-afsnit ${K.pt(U, 0, c)}. Nou die x-afsnit.`) : y === 0 ? U.t(`That is the x-intercept ${K.pt(U, a, 0)}. Now the y-intercept.`, `Dit is die x-afsnit ${K.pt(U, a, 0)}. Nou die y-afsnit.`) : U.t('This point is on the line too. Now find an intercept.', 'Hierdie punt is ook op die lyn. Vind nou ’n afsnit.'));
        const ok = pts.every(on); U.say(q('out'), ok ? 'good' : 'bad', ok ? `${U.ok}${U.t('The line goes', 'Die lyn gaan')} ${m > 0 ? U.t('up', 'op') : U.t('down', 'af')} ${U.t('from left to right, because', 'van links na regs, want')} m = ${K.lin(U, m, 0).replace('x', '').replace(/^(−?)$/, '$11')}.` : U.no + U.t('Your first point is not on the line.', 'Jou eerste punt is nie op die lyn nie.'));
      };
      q('svg').onclick = e => { const [x, y] = K.clickPt(q('svg'), e, 400, 400), X = Math.round((x - 20) / P.s - 6), Y = Math.round((380 - y) / P.s - 6); if (Math.abs(X) <= 6 && Math.abs(Y) <= 6) put(X, Y); };
      q('clr').onclick = () => { pts = []; draw(); }; q('new').onclick = start; start();
      const tap = (x, y) => { const r = q('svg').getBoundingClientRect(); q('svg').dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + P.X(x) / 400 * r.width, clientY: r.top + P.Y(y) / 400 * r.height })); return q('out').className; };
      K.hook(root, { name: 'line', next: start, right: () => { q('clr').click(); tap(0, c); return tap(a, 0); }, wrong: () => { q('clr').click(); tap(0, c); return tap(a, c > 0 ? -1 : 1); } });
    });

  /* 2004 The equation of a straight line */
  K.add(2004,
    ['Match the Line', 'Set the gradient m and the y-intercept c until your green line covers the orange line.'],
    ['Pas die lyn', 'Stel die gradiënt m en die y-afsnit c totdat jou groen lyn oor die oranje lyn lê.'],
    (root, U) => {
      let M, C, A, B; const q = k => U.q(root, k), P = K.plane(U, -6, 6);
      root.innerHTML = K.row(K.slider('m', 'm', -3, 3, 1, .5) + K.slider('c', 'c', -5, 5, 0)) + `<div class="g8-row"><span class="g8-mono" data-k="e" style="font-size:19px;color:#c3e56f"></span></div>` + K.stage(400, 400, 'svg', 420) + K.row(K.btn('chk', U.t('Check', 'Kontroleer')) + K.btn('new', U.t('New line', 'Nuwe lyn'), 1)) + K.out();
      const draw = () => { const m = K.val(root, U, 'm'), c = K.val(root, U, 'c'); q('e').textContent = `y = ${K.lin(U, m, c)}`; q('svg').innerHTML = P.html + K.graph(U, P, -6, 6, M, C, '#fb923c', 7) + K.graph(U, P, -6, 6, m, c, '#9ed43c', 3) + U.line(P.X(A[0]), P.Y(A[1]), P.X(B[0]), P.Y(A[1]), '#38bdf8', 2, 'stroke-dasharray="5 4"') + U.line(P.X(B[0]), P.Y(A[1]), P.X(B[0]), P.Y(B[1]), '#38bdf8', 2, 'stroke-dasharray="5 4"') + [A, B].map((p, i) => U.circle(P.X(p[0]), P.Y(p[1]), 6, '#fcd34d') + U.text(P.X(p[0]) + (p[0] > 2 ? -10 : 10), P.Y(p[1]) - 10, 'AB'[i] + K.pt(U, ...p), '#fcd34d', 13, p[0] > 2 ? 'end' : 'start')).join(''); };
      const start = () => { do { M = U.pick([-3, -2, -1, -.5, .5, 1, 2, 3]); C = U.rnd(-4, 4); const x = U.pick([-4, -2, -1, 0]), w = U.pick([2, 4]); A = [x, M * x + C]; B = [x + w, M * (x + w) + C]; } while ([A, B].some(p => Math.abs(p[1]) > 5 || p[1] % 1) || (M === +q('m').value && C === +q('c').value)); U.say(q('out'), '', U.t('m = rise ÷ run from A to B. c is where the line cuts the y-axis.', 'm = styging ÷ loop van A na B. c is waar die lyn die y-as sny.')); draw(); };
      q('chk').onclick = () => { const m = +q('m').value === M, c = +q('c').value === C, s = `m = (${U.fmt(B[1])} − ${U.br(A[1])}) ÷ (${U.fmt(B[0])} − ${U.br(A[0])}) = ${U.fmt(B[1] - A[1])} ÷ ${B[0] - A[0]}`; U.say(q('out'), m && c ? 'good' : 'bad', m && c ? `${U.ok}${s} = ${U.fmt(M)}, c = ${U.fmt(C)}: <b>y = ${K.lin(U, M, C)}</b>` : U.no + (m ? U.t('The gradient is right, so the lines are parallel. Look at the y-axis.', 'Die gradiënt is reg, so die lyne is ewewydig. Kyk na die y-as.') : s)); };
      root.querySelector('.g8-row').oninput = draw; q('new').onclick = start; start();
      const go = d => { K.set(root, U, 'm', M); K.set(root, U, 'c', C + d); q('chk').click(); return q('out').className; };
      K.hook(root, { name: 'match', next: start, right: () => go(0), wrong: () => go(1) });
      K.ask(root, U, () => { const m = U.pick([-3, -2, 2, 3, 4]), x = U.rnd(1, 4), c = U.rnd(-6, 6); return { q: U.t(`A line has gradient ${U.fmt(m)} and passes through ${K.pt(U, x, m * x + c)}. What is c?`, `’n Lyn het gradiënt ${U.fmt(m)} en gaan deur ${K.pt(U, x, m * x + c)}. Wat is c?`), a: c, ex: `${U.fmt(m * x + c)} = ${U.fmt(m)}(${x}) + c; c = ${U.fmt(m * x + c)} − ${U.br(m * x)} = ${U.fmt(c)}` }; });
    });
})();
