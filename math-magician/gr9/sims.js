/* ═══════════════════════════════════════════════════════════════
   Math Magician Grade 9 — kit for the lesson sims.
   The core (styles, registry, mount) is ../gr8/sims.js. A lesson body marks
   a sim with <div class="g8-sim" data-sim="TOPIC_ID"></div>, and
   renderLesson() calls MMSims8.mount(panel, lang).
   The sims are in sims-a.js (Ch 1–5), sims-b.js (Ch 6–9), sims-c.js
   (Ch 10–13) and sims-d.js (Ch 14–20):
     K.add(id, [title, how] EN, [title, how] AF, (root, U) => { … })
   Inside a sim U.t(en, af) picks the language. Grade 9 lessons use a decimal
   comma in both languages, so U.fmt does too.
   Every challenge registers right()/wrong() with K.hook, which do what a
   learner would do on the page; they are there for the automatic tests.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const S = window.MMSims8;
  if (!S) return;
  const K = window.MMSims9 = {};

  // the core enlarges drawing text up to size 16 on phones; do the same for the bigger labels
  const css = document.createElement('style');
  css.textContent = '@media (max-width:480px){.g8-stage svg text[font-size="17"],.g8-stage svg text[font-size="18"]{font-size:23px}.g8-stage svg text[font-size="19"],.g8-stage svg text[font-size="20"]{font-size:25px}}';
  document.head.appendChild(css);

  K.add = (id, en, af, build) => S.add(id, {
    en: { title: en[0], how: en[1] }, af: { title: af[0], how: af[1] },
    build(root, L, U) {
      U.t = (e, a) => U.af ? a : e;
      U.fmt = (n, dp) => {
        if (n == null || !isFinite(n)) return '–';
        let s = dp == null ? String(+(+n).toFixed(6)) : (+n).toFixed(dp);
        const neg = s[0] === '-'; if (neg) s = s.slice(1);
        const [i, d] = s.split('.');
        return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (d ? ',' + d : '');
      };
      U.ok = U.t('✓ Correct! ', '✓ Reg! ');
      U.no = U.t('✗ Not yet. ', '✗ Nog nie. ');
      U.say = (el, kind, html) => { el.className = 'g8-out' + (kind ? ' ' + kind : ''); el.innerHTML = html; };
      build(root, U);
    }
  });

  K.hook = (root, h) => { (root._t = root._t || []).push(h); };

  // ── controls ──────────────────────────────────────────────────────
  K.row = html => `<div class="g8-row">${html}</div>`;
  K.slider = (k, label, min, max, val, step) => `<label>${label} <input type="range" class="g8-range" data-k="${k}" min="${min}" max="${max}" step="${step || 1}" value="${val}" aria-label="${label}"><span class="g8-val" data-k="${k}V"></span></label>`;
  // reads a slider and shows its value next to it
  K.val = (root, U, k, show) => { const v = +U.q(root, k).value; U.q(root, k + 'V').textContent = show ? show(v) : U.fmt(v); return v; };
  K.set = (root, U, k, v) => { const e = U.q(root, k); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); };
  K.btn = (k, label, ghost) => `<button type="button" class="g8-btn${ghost ? ' ghost' : ''}" data-k="${k}">${label}</button>`;
  // w may also be a whole viewBox string (then h is not used)
  K.stage = (w, h, k, max, extra) => `<div class="g8-stage"><svg viewBox="${typeof w === 'string' ? w : `0 0 ${w} ${h}`}" data-k="${k || 'svg'}" style="${max ? 'max-width:' + max + 'px;' : ''}${extra || ''}"></svg></div>`;
  K.out = k => `<div class="g8-out" data-k="${k || 'out'}" aria-live="polite"></div>`;
  // tabs: items = [[key, label], …]; cb(key) runs on every change
  K.tabs = items => K.row(items.map((x, i) => `<button type="button" class="g8-btn ghost" data-tab="${x[0]}" aria-pressed="${i === 0}">${x[1]}</button>`).join(''));
  K.onTabs = (root, cb) => {
    const bs = [...root.querySelectorAll('[data-tab]')];
    bs.forEach(b => { b.onclick = () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); cb(b.dataset.tab); }; });
  };
  K.part = root => { const d = document.createElement('div'); d.style.cssText = 'margin-top:14px;padding-top:10px;border-top:1px dashed rgba(255,255,255,0.14)'; root.appendChild(d); return d; };
  K.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  K.sup = n => String(n).replace(/[-−]/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  K.sci = (U, a, e) => `${U.fmt(a)} × 10${K.sup(e)}`;

  // ── type the answer: make() → { q, a (number), ex, unit?, tol?, s? (what to type) } ──
  K.ask = (root, U, make, title) => {
    const box = K.part(root);
    box.innerHTML = `<div class="g8-row" style="color:#e2e8f0;font-weight:700">${title || U.t('Your turn', 'Jou beurt')}</div><div class="g8-row"><span data-k="aq" style="font-size:16px;line-height:1.6;color:#e2e8f0"></span></div>
      <div class="g8-row"><input class="g8-in wide" data-k="aa" autocomplete="off" aria-label="${U.t('Your answer', 'Jou antwoord')}"><span class="g8-mono" data-k="au"></span>${K.btn('ac', U.t('Check', 'Kontroleer'))}${K.btn('an', U.t('New one', 'Nog een'), 1)}</div>${K.out('ao')}`;
    const q = k => U.q(box, k); let cur;
    const next = () => { cur = make(); q('aq').innerHTML = cur.q; q('au').textContent = cur.unit || ''; q('aa').value = ''; U.say(q('ao'), '', U.t('Type your answer and check it.', 'Tik jou antwoord en kontroleer dit.')); };
    const check = () => {
      const v = U.num(q('aa').value.replace(/%|°/g, ''));
      if (isNaN(v)) return U.say(q('ao'), 'bad', U.t('Type a number.', 'Tik ’n getal.'));
      const ok = Math.abs(v - cur.a) <= (cur.tol || 1e-6);
      U.say(q('ao'), ok ? 'good' : 'bad', (ok ? U.ok : U.no) + cur.ex);
    };
    q('ac').onclick = check; q('an').onclick = next;
    q('aa').addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    next();
    const type = s => { q('aa').value = s; q('ac').click(); return q('ao').className; };
    K.hook(root, { name: 'ask', right: () => type(cur.s || U.fmt(cur.a)), wrong: () => type(U.fmt(cur.a + 1)), next: () => q('an').click(), info: () => cur });
    return { next };
  };

  // ── choose the answer: make() → { q, opts, a (index), ex } ──
  K.choice = (root, U, make, title) => {
    const box = K.part(root);
    box.innerHTML = `<div class="g8-row" style="color:#e2e8f0;font-weight:700">${title || U.t('Your turn', 'Jou beurt')}</div><div data-k="cq" style="font-size:16px;line-height:1.6;color:#e2e8f0"></div><div class="g8-row" data-k="co"></div>${K.out('cr')}<div class="g8-row">${K.btn('cn', U.t('New one', 'Nog een'), 1)}</div>`;
    const q = k => U.q(box, k); let cur;
    const next = () => {
      cur = make(); q('cq').innerHTML = cur.q;
      q('co').innerHTML = cur.opts.map((o, i) => `<button type="button" class="g8-btn ghost" data-o="${i}">${o}</button>`).join('');
      U.say(q('cr'), '', U.t('Choose an answer.', 'Kies ’n antwoord.'));
    };
    q('co').onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; const ok = +b.dataset.o === cur.a; U.say(q('cr'), ok ? 'good' : 'bad', (ok ? U.ok : U.no) + (ok || !cur.hint ? cur.ex : cur.hint)); };
    q('cn').onclick = next; next();
    const press = i => { box.querySelector(`[data-o="${i}"]`).click(); return q('cr').className; };
    K.hook(root, { name: 'choice', right: () => press(cur.a), wrong: () => press(cur.a ? 0 : 1), next: () => q('cn').click(), info: () => cur });
    return { next };
  };

  // ── choose the next step: problems = [{ q, steps: [{ ask?, opts: [right, wrong, …], why }], end }] ──
  // The right line joins the working; draw(problemIndex, stepsDone) may update a figure.
  K.guide = (root, U, problems, draw) => {
    const box = document.createElement('div'); root.appendChild(box);
    box.innerHTML = `<div class="g8-row"><span class="g8-mono" data-k="gq" style="font-size:18px;color:#fcd34d"></span></div><ol class="g8-steps" data-k="gl"></ol><div data-k="ga" style="font-size:15.5px;color:#e2e8f0"></div><div class="g8-row" data-k="go"></div>${K.out('gr')}<div class="g8-row">${K.btn('gn', U.t('Next problem', 'Volgende probleem'), 1)}${K.btn('gs', U.t('Start again', 'Begin oor'), 1)}</div>`;
    const q = k => U.q(box, k); let p = 0, k = 0;
    const show = () => {
      const P = problems[p], st = P.steps[k];
      q('gq').innerHTML = P.q;
      q('gl').innerHTML = P.steps.slice(0, k).map(s => `<li>${s.opts[0]}<span class="why">${s.why}</span></li>`).join('');
      q('ga').innerHTML = st ? st.ask || U.t('What is the next line?', 'Wat is die volgende reël?') : '';
      q('go').innerHTML = st ? K.shuffle(st.opts.map((o, i) => `<button type="button" class="g8-btn ghost g8-mono" data-o="${i}">${o}</button>`)).join('') : '';
      if (draw) draw(p, k);
    };
    const start = () => { k = 0; U.say(q('gr'), '', U.t('Choose the right step to go on.', 'Kies die regte stap om aan te gaan.')); show(); };
    q('go').onclick = e => {
      const b = e.target.closest('[data-o]'); if (!b) return;
      const P = problems[p], st = P.steps[k];
      if (+b.dataset.o) return U.say(q('gr'), 'bad', U.no + (st.hint || U.t('Look at the line above and try again.', 'Kyk na die reël hierbo en probeer weer.')));
      k++; U.say(q('gr'), 'good', k === P.steps.length ? '✓ ' + P.end : U.ok + st.why); show();
    };
    q('gn').onclick = () => { p = (p + 1) % problems.length; start(); };
    q('gs').onclick = start; start();
    K.hook(root, {
      name: 'guide', count: problems.length, next: () => q('gn').click(),
      right: () => { while (k < problems[p].steps.length) { const c = k; q('go').querySelector('[data-o="0"]').click(); if (k === c) return 'stuck'; } return q('gr').className; },
      wrong: () => { q('go').querySelector('[data-o="1"]').click(); return q('gr').className; }
    });
  };

  // ── drawing ───────────────────────────────────────────────────────
  const rad = d => d * Math.PI / 180;
  K.rad = rad;
  // arc about (cx, cy) from a0 to a1 degrees, measured anticlockwise from the right
  K.arc = (cx, cy, r, a0, a1, col, w, extra) => {
    const p = a => (cx + r * Math.cos(rad(a))).toFixed(1) + ' ' + (cy - r * Math.sin(rad(a))).toFixed(1);
    return `<path d="M${p(a0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${p(a1)}" fill="none" stroke="${col || '#94a3b8'}" stroke-width="${w || 2}" ${extra || ''}/>`;
  };
  K.wedge = (cx, cy, r, a0, a1, fill) => {
    const p = a => (cx + r * Math.cos(rad(a))).toFixed(1) + ' ' + (cy - r * Math.sin(rad(a))).toFixed(1);
    if (a1 - a0 >= 359.99) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
    return a1 - a0 < 0.01 ? '' : `<path d="M${cx} ${cy} L${p(a0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${p(a1)} Z" fill="${fill}"/>`;
  };
  // Cartesian plane in a 400 × 400 stage: from −N to N, or from lo to hi when given
  K.plane = (U, lo, hi) => {
    const s = 360 / (hi - lo), X = x => 20 + (x - lo) * s, Y = y => 380 - (y - lo) * s, e = hi - lo > 14 ? 2 : 1; let h = '';
    for (let i = lo; i <= hi; i++) {
      h += U.line(X(i), Y(lo), X(i), Y(hi), i ? 'rgba(148,163,184,.22)' : '#94a3b8', i ? 1 : 2) + U.line(X(lo), Y(i), X(hi), Y(i), i ? 'rgba(148,163,184,.22)' : '#94a3b8', i ? 1 : 2);
      if (i && i % (2 * e) === 0) h += U.text(X(i), Y(0) + 15, U.fmt(i), '#94a3b8', 11) + U.text(X(0) - 6, Y(i) + 4, U.fmt(i), '#94a3b8', 11, 'end');
    }
    return { X, Y, s, html: h + U.text(X(hi) - 4, Y(0) - 7, 'x', '#e2e8f0', 14) + U.text(X(0) + 11, Y(hi) + 11, 'y', '#e2e8f0', 14) };
  };
  K.clickPt = (svg, e, w, h) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * w, (e.clientY - r.top) / r.height * h]; };
  // a straight line y = mx + c cut off at the edges of the plane
  K.graph = (U, P, lo, hi, m, c, col, w) => {
    const pts = []; const add = (x, y) => { if (x >= lo - 1e-9 && x <= hi + 1e-9 && y >= lo - 1e-9 && y <= hi + 1e-9 && !pts.some(p => Math.abs(p[0] - x) + Math.abs(p[1] - y) < 1e-6)) pts.push([x, y]); };
    add(lo, m * lo + c); add(hi, m * hi + c); if (m) { add((lo - c) / m, lo); add((hi - c) / m, hi); }
    return pts.length < 2 ? '' : U.line(P.X(pts[0][0]), P.Y(pts[0][1]), P.X(pts[1][0]), P.Y(pts[1][1]), col, w || 3);
  };
  K.pt = (U, x, y) => `(${U.fmt(x)}\u00a0;\u00a0${U.fmt(y)})`;
  // "2x + 3", "−x", "½x − 4"
  K.lin = (U, m, c) => {
    const M = m === 0 ? '' : (m < 0 ? '−' : '') + (Math.abs(m) === 1 ? '' : Math.abs(m) === 0.5 ? '½' : U.fmt(Math.abs(m)).replace(',5', '½')) + 'x';
    return !M ? U.fmt(c) : c ? `${M} ${c < 0 ? '−' : '+'} ${U.fmt(Math.abs(c))}` : M;
  };
})();
