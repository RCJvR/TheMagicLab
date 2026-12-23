/* ═══════════════════════════════════════════════════════════════
   Math Magician Grade 8 — lesson sims.
   A lesson body marks a sim with <div class="g8-sim" data-sim="ID"></div>;
   renderLesson() calls MMSims8.mount(panel, lang), which builds every
   marked sim in the current language. Sims are registered by the
   sims-*.js files with MMSims8.add(id, { en, af, build(root, L, U) }):
   en/af hold the words, build draws the sim into root.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const REG = {};

  const CSS = `
  .g8-sim { border-radius: 14px; border: 1px solid rgba(158,212,60,0.32); background: rgba(158,212,60,0.05); padding: 16px 18px; margin: 22px 0; }
  .g8-sim h4 { font-family: "Cabinet Grotesk", sans-serif; font-weight: 800; font-size: 19px; color: #c3e56f; margin: 0 0 4px; }
  .g8-sim .g8-how { font-size: 15px; color: rgba(226,232,240,0.68); margin: 0 0 10px; line-height: 1.55; }
  .g8-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }
  .g8-row label { font-size: 14px; color: rgba(226,232,240,0.7); display: inline-flex; gap: 6px; align-items: center; }
  .g8-btn { font-family: "Cabinet Grotesk", sans-serif; font-weight: 700; font-size: 15px; border-radius: 10px; padding: 7px 13px; background: rgba(158,212,60,0.10); border: 1px solid rgba(158,212,60,0.45); color: #d9f99d; cursor: pointer; min-height: 38px; }
  .g8-btn:hover { filter: brightness(1.15); }
  .g8-btn.ghost { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.16); color: #e2e8f0; }
  .g8-btn[aria-pressed="true"] { background: rgba(158,212,60,0.24); border-color: #9ed43c; color: #ecfccb; }
  .g8-btn:disabled { opacity: .45; cursor: default; filter: none; }
  .g8-in { font: 600 16px "JetBrains Mono", monospace; width: 92px; padding: 7px 10px; border-radius: 9px; background: rgba(0,0,0,0.28); border: 1px solid rgba(255,255,255,0.18); color: #fff; }
  .g8-in.wide { width: 170px; }
  .g8-sel { font: 600 15px "Cabinet Grotesk", sans-serif; padding: 7px 10px; border-radius: 9px; background: #12151b; border: 1px solid rgba(255,255,255,0.18); color: #fff; }
  .g8-range { width: 150px; accent-color: #9ed43c; }
  .g8-val { font: 700 15px "JetBrains Mono", monospace; color: #fcd34d; min-width: 34px; display: inline-block; }
  .g8-stage { background: #0d1016; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 6px; margin: 10px 0; overflow: hidden; }
  .g8-stage svg { width: 100%; max-width: 640px; height: auto; display: block; margin: 0 auto; }
  .g8-stage svg text { font-family: "Cabinet Grotesk", sans-serif; }
  .g8-out { border-radius: 10px; padding: 9px 13px; font-size: 15.5px; line-height: 1.6; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.10); color: #e3e8ef; margin-top: 8px; overflow-wrap: anywhere; }
  .g8-out.good { background: rgba(34,197,94,0.10); border-color: rgba(34,197,94,0.35); color: #bbf7d0; }
  .g8-out.bad { background: rgba(244,63,94,0.10); border-color: rgba(244,63,94,0.35); color: #fecdd3; }
  .g8-out b, .g8-steps b { color: #fcd34d; font-weight: 700; }
  .g8-mono { font-family: "JetBrains Mono", monospace; }
  .g8-steps { list-style: none; padding: 0; margin: 8px 0; font-size: 15.5px; }
  .g8-steps li { padding: 6px 2px; border-bottom: 1px dashed rgba(255,255,255,0.08); font-family: "JetBrains Mono", monospace; overflow-wrap: anywhere; }
  .g8-steps li .why { font-family: "Cabinet Grotesk", sans-serif; color: rgba(226,232,240,0.62); font-size: 13.5px; display: block; }
  .g8-table { border-collapse: collapse; margin: 8px 0; font: 600 15px "JetBrains Mono", monospace; }
  .g8-table th, .g8-table td { border: 1px solid rgba(255,255,255,0.14); padding: 5px 10px; text-align: center; min-width: 40px; }
  .g8-table th { color: rgba(226,232,240,0.62); font-family: "Cabinet Grotesk", sans-serif; font-weight: 700; }
  .g8-table td.hi { background: rgba(158,212,60,0.18); color: #ecfccb; }
  .g8-table input { width: 54px; font: inherit; text-align: center; background: rgba(0,0,0,0.3); color: #fff; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; padding: 3px; }
  .g8-scroll { overflow-x: auto; }
  .g8-chip { display: inline-block; padding: 5px 11px; margin: 3px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.05); font: 600 15px "JetBrains Mono", monospace; color: #fff; cursor: pointer; }
  .g8-chip.on { border-color: #9ed43c; background: rgba(158,212,60,0.22); }
  @media (max-width: 480px) {
    .g8-sim { padding: 13px 12px; } .g8-range { width: 120px; }
    /* the stage scales to about half size on a phone: enlarge the labels */
    .g8-stage svg text[font-size="11"], .g8-stage svg text[font-size="12"] { font-size: 16px; }
    .g8-stage svg text[font-size="13"], .g8-stage svg text[font-size="14"] { font-size: 19px; }
    .g8-stage svg text[font-size="15"], .g8-stage svg text[font-size="16"] { font-size: 21px; }
  }
  `;

  // ── helpers handed to every sim ───────────────────────────────────
  function makeU(lang) {
    const af = lang === 'af';
    const U = {
      lang, af,
      q: (root, k) => root.querySelector('[data-k="' + k + '"]'),
      qa: (root, k) => [...root.querySelectorAll('[data-k="' + k + '"]')],
      // number → text in the page language (decimal comma in Afrikaans, space thousands)
      fmt(n, dp) {
        if (n == null || !isFinite(n)) return '–';
        let s = dp == null ? String(+(+n).toFixed(6)) : (+n).toFixed(dp);
        let neg = s[0] === '-'; if (neg) s = s.slice(1);
        let [i, d] = s.split('.');
        if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        return (neg ? '−' : '') + i + (d ? (af ? ',' : '.') + d : '');
      },
      // signed for display: (−3)
      br: n => n < 0 ? '(' + U.fmt(n) + ')' : U.fmt(n),
      // text typed by a learner → number (comma or point, spaces, − sign); NaN if not a number
      num(s) {
        s = String(s == null ? '' : s).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(',', '.');
        if (/^-?\d+\/\d+$/.test(s)) { const [a, b] = s.split('/'); return +b ? a / b : NaN; }
        return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
      },
      rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
      pick: arr => arr[Math.floor(Math.random() * arr.length)],
      gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; },
      frac(n, d) { // simplified fraction text
        if (d < 0) { n = -n; d = -d; }
        const g = U.gcd(n, d); n /= g; d /= g;
        return d === 1 ? U.fmt(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d;
      },
      esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
      // tiny SVG helpers
      line: (x1, y1, x2, y2, col, w, extra) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col || '#e2e8f0'}" stroke-width="${w || 2}" ${extra || ''}/>`,
      text: (x, y, s, col, size, anchor, extra) => `<text x="${x}" y="${y}" fill="${col || '#e2e8f0'}" font-size="${size || 14}" text-anchor="${anchor || 'middle'}" ${extra || ''}>${s}</text>`,
      circle: (x, y, r, fill, extra) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || '#fcd34d'}" ${extra || ''}/>`,
      poly: (pts, fill, stroke, extra) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill || 'none'}" stroke="${stroke || '#e2e8f0'}" stroke-width="2" ${extra || ''}/>`,
      arrow(x1, y1, x2, y2, col, w) {
        const a = Math.atan2(y2 - y1, x2 - x1), h = 9;
        const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
        return U.line(x1, y1, x2, y2, col, w || 2.5) + `<polygon points="${x2},${y2} ${p1.join(',')} ${p2.join(',')}" fill="${col || '#e2e8f0'}"/>`;
      },
      // a "next step" walker: steps = [{ html, why }], drawn into list el
      stepper(list, steps, btnNext, btnReset, onStep) {
        let k = 0;
        function draw() {
          list.innerHTML = steps.slice(0, k).map(s => `<li>${s.html}${s.why ? `<span class="why">${s.why}</span>` : ''}</li>`).join('');
          btnNext.disabled = k >= steps.length;
          if (onStep) onStep(k);
        }
        btnNext.onclick = () => { if (k < steps.length) { k++; draw(); } };
        if (btnReset) btnReset.onclick = () => { k = 0; draw(); };
        draw();
        return { all() { k = steps.length; draw(); }, set(s) { steps = s; k = 0; draw(); } };
      },
      // a "try one" practice row: make() → { prompt, answer (number|string), check?(typed) , explain }
      practice(root, L, make) {
        const box = document.createElement('div');
        box.innerHTML = `<div class="g8-row"><span class="g8-mono" data-k="pp"></span></div>
          <div class="g8-row"><input class="g8-in wide" data-k="pa" inputmode="decimal" aria-label="${L.answer || 'Answer'}">
          <button class="g8-btn" data-k="pc">${U.af ? 'Kontroleer' : 'Check'}</button>
          <button class="g8-btn ghost" data-k="pn">${U.af ? 'Nog een' : 'New one'}</button></div>
          <div class="g8-out" data-k="po"></div>`;
        root.appendChild(box);
        const P = U.q(box, 'pp'), A = U.q(box, 'pa'), O = U.q(box, 'po');
        let cur;
        function next() { cur = make(); P.innerHTML = cur.prompt; A.value = ''; O.className = 'g8-out'; O.innerHTML = U.af ? 'Tik jou antwoord en kontroleer.' : 'Type your answer and check it.'; }
        function check() {
          const t = A.value.trim(); if (!t) return;
          const ok = cur.check ? cur.check(t) : Math.abs(U.num(t) - cur.answer) < 1e-6;
          O.className = 'g8-out ' + (ok ? 'good' : 'bad');
          O.innerHTML = (ok ? (U.af ? '✓ Reg! ' : '✓ Correct! ') : (U.af ? '✗ Nie heeltemal nie. ' : '✗ Not quite. ')) + cur.explain;
        }
        U.q(box, 'pc').onclick = check;
        U.q(box, 'pn').onclick = next;
        A.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
        next();
      }
    };
    return U;
  }

  function add(id, def) { REG[id] = def; }

  function mount(panel, lang) {
    if (!document.getElementById('g8-sim-css')) {
      const st = document.createElement('style'); st.id = 'g8-sim-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    const U = makeU(lang === 'af' ? 'af' : 'en');
    panel.querySelectorAll('.g8-sim[data-sim]').forEach(root => {
      const def = REG[root.dataset.sim];
      if (!def) return;
      const L = (U.af ? def.af : def.en) || def.en;
      root.innerHTML = `<h4>🎮 ${L.title}</h4><p class="g8-how">${L.how}</p><div data-k="body"></div>`;
      try { def.build(U.q(root, 'body'), L, U); }
      catch (e) { console.error('Grade 8 sim ' + root.dataset.sim, e); }
    });
  }

  window.MMSims8 = { add, mount, ids: () => Object.keys(REG) };
})();
