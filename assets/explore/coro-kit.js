/* The Magic Lab: shared pictures and sims for the Grade 4–6 Coding & Robotics lessons (scripts/coro-gr4). Loads after gr7-kit.js (G7),
 * tech7-kit.js (TK), and vm.js and blocks.js of the Coding Cauldron.
 *   CK.lab(id, { missions: [...] })     the coding stage with goals that check themselves (coding-cauldron/stage.js); it loads when it is first seen
 *   CK.stage({ back, vars, sprites: [[id, sticker, name, x, y, size, scripts]] }), CK.board({ leds, buzzer, rgb, look, code })   a project to start from
 *   CK.fig({ name: () => CK.prog(script, script…) })   blocks as a picture in the lesson text, in the words of the page's language
 *   CK.editor(id, o, T), CK.cad(id, o, T), CK.wires(id, o, T)   a small text editor, a line tool, and a breadboard to wire up
 */
(function () {
  'use strict';
  const B = window.CauldronBlocks, V = window.CauldronVM, AF = document.documentElement.lang === 'af', W = (en, af) => AF ? af : en, $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const COL = Object.fromEntries(B.LIST.map(r => [r[0], B.CATS[r[1]][0]]));
  const css = document.createElement('style'); css.setAttribute('data-ml-no-theme', '');
  css.textContent = `
.ck-prog{display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:6px;font-family:"Hanken Grotesk","Atkinson Hyperlegible Next",sans-serif}
.ck-s{display:flex;flex-direction:column;align-items:flex-start;gap:2px;max-width:100%}.ck-b{color:#fff;font-weight:700;font-size:17px;line-height:1.25;border-radius:5px;padding:7px 12px;display:flex;flex-wrap:wrap;gap:4px 7px;align-items:center;max-width:100%}
.ck-hat{border-radius:16px 16px 5px 5px;padding-top:11px}.ck-c{border-radius:6px;padding:0 0 12px;max-width:100%}.ck-c>.ck-b{background:none!important}.ck-c>.ck-s{margin-left:14px;min-height:16px;min-width:60px;background:var(--ck-in,#0d1016);border-radius:5px 0 0 5px;padding:2px}
.ck-v{border-radius:99px;padding:3px 11px;color:#fff;display:inline-flex;flex-wrap:wrap;gap:3px 6px;align-items:center;border:1.5px solid rgba(255,255,255,.35)}.ck-v.q{border-radius:9px}.ck-i{background:#fff;color:#14151c;border-radius:99px;padding:2px 10px;min-width:26px;min-height:1.6em;text-align:center}.ck-m{border:1.5px solid rgba(255,255,255,.55);border-radius:6px;padding:1px 8px}
.ck-flag{width:20px;height:20px}
.lesson-body .stage[data-fig]:has(.ck-prog){padding:14px}
.ck-box{display:flex;flex-direction:column;gap:14px}.ck-page{background:#fff;color:#111827;border-radius:10px;padding:22px 24px;min-height:250px;font-size:20px;line-height:1.6;cursor:text}.ck-line{min-height:1.6em}.ck-w{cursor:pointer;border-radius:3px}.ck-w:focus-visible{outline:3px solid #1d4ed8}.ck-w.on{background:#b6d4fe}
.ck-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ck-bar button,.ck-bar select,.ck-in{font:700 17px/1 var(--fd,sans-serif);min-height:44px;min-width:44px;border:0;border-radius:10px;background:#343848;color:#f4f1e8;padding:0 12px;cursor:pointer}.ck-bar button:hover{background:#454a5e}.ck-bar button[aria-pressed=true]{background:#ffd23f;color:#14151c}.ck-bar :is(button,select):focus-visible,.ck-in:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}
.ck-bar .dot{padding:0}.ck-bar .dot i{display:block;width:26px;height:26px;border-radius:50%;margin:auto;border:2px solid #fff}.ck-bar img{width:34px;height:34px}.ck-in{flex:1 1 220px;font-weight:500;cursor:text;min-width:0}.ck-in::placeholder{color:#c9c8d0;opacity:1}[data-theme=light] .ck-in::placeholder{color:#4d4c55}.ck-gap{width:6px}
.ck-todo{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:18px;line-height:1.4}.ck-todo li{display:flex;gap:10px}.ck-todo b{flex:0 0 1.3em;height:1.3em;border:2px solid currentColor;border-radius:5px;display:grid;place-items:center;font-size:.85em;margin-top:.1em}.ck-todo li.ok{color:#86efac}
.ck-pic{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:8px}.ck-pic img{width:92px;height:92px}
.ck-cad svg{width:100%;max-width:640px;display:block;margin:0 auto;touch-action:none;cursor:crosshair;border-radius:10px}
[data-theme=light] .ck-bar button,[data-theme=light] .ck-bar select,[data-theme=light] .ck-in{background:#e0d6bd;color:#14151c}[data-theme=light] .ck-bar button:hover{background:#d2c6a6}[data-theme=light] .ck-bar button[aria-pressed=true]{background:#14151c;color:#fdf8ec}[data-theme=light] .ck-todo li.ok{color:#14612d}
.ck-pick{display:grid;gap:14px 18px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));font-size:18px}.ck-pick .g7-opts{margin-top:8px}.ck-pick button[aria-pressed=true]{background:#ffd23f!important;color:#14151c!important;border-color:#ffd23f!important}
[data-theme=light] .stage:has(>svg){background:none!important;border-color:transparent!important}
.vh-t{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.ck-wire{cursor:pointer}.ck-wire:focus-visible{outline:none}.ck-wire:focus-visible circle{stroke:#fff;stroke-width:5}`;
  document.head.appendChild(css);

  /* ── blocks as a picture ── */
  const VALS = /^(op_|se_(answer|touch|key|mx|my|down|timer)|mo_(x|y|dirv)$|lo_sizev|va_get)/;
  function one([type, o = {}]) {
    const r = B.LIST.find(x => x[0] === type), args = r.slice(5).map(a => /^([A-Z]+)([#"?{=$!])([\s\S]*)$/.exec(a)), inner = [];
    let h = esc(r[AF ? 4 : 3]).replace(/%(\d)/g, (_, n) => {
      const [, name, k, list] = args[n - 1], v = o[name];
      if (k === '!') return '<svg class="ck-flag" viewBox="0 0 24 24" role="img" aria-label="' + W('green flag', 'groen vlag') + '"><path d="M5 2v20" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M6 3c5-2 8 3 14 1v9c-6 2-9-3-14-1z" fill="#5ee07c" stroke="#fff" stroke-width="1.4"/></svg>';
      if (k === '{') { inner.push(v || []); return '\u0000'; }
      if (k === '$') return type === 'va_get' ? esc(v) : `<span class="ck-m">${esc(v)}</span>`;
      if (k === '=') return `<span class="ck-m">${esc(list === 'pin' ? pin(v) : (B.M[list] && B.word(list, v) !== v) || !/^(touch|place|thing)$/.test(list) ? B.word(list, v) : B.M[v] ? B.M[v][AF ? 2 : 1] : o.name || v)}</span>`;
      return Array.isArray(v) ? one(v) : v == null ? `<span class="ck-i"></span>` : `<span class="ck-i">${esc(String(v)).replace(/ $/, '&nbsp;')}</span>`;
    });
    if (VALS.test(type)) return `<span class="ck-v${/^(op_(gt|lt|eq|and|or|not)|se_(touch|key|down))/.test(type) ? ' q' : ''}" style="background:${COL[type]}">${h}</span>`;
    if (!inner.length) return `<div class="ck-b${r[2] === 'h' ? ' ck-hat' : ''}" style="background:${COL[type]}">${wrap(h)}</div>`;
    const parts = h.split('\u0000'); return `<div class="ck-c" style="background:${COL[type]}">` + inner.map((s, i) => (parts[i].trim() ? `<div class="ck-b">${wrap(parts[i])}</div>` : '') + `<div class="ck-s">${s.map(one).join('')}</div>`).join('') + '</div>';
  }
  const wrap = h => h.replace(/(^|>)([^<>]+)(?=<|$)/g, (m, a, t) => t.trim() ? `${a}<span>${t.trim()}</span>` : a);
  const pin = p => ({ 0: W('red (pin 0)', 'rooi (pen 0)'), 1: W('yellow (pin 1)', 'geel (pen 1)'), 2: W('green (pin 2)', 'groen (pen 2)') })[p];
  const prog = (...s) => `<div class="ck-prog">${s.map(x => `<div class="ck-s">${x.map(one).join('')}</div>`).join('')}</div>`;
  const fig = own => document.querySelectorAll('[data-fig]').forEach(e => { if (own[e.dataset.fig]) e.innerHTML = own[e.dataset.fig](); });

  /* ── the coding stage ── */
  let ready = null;
  function load() {
    if (ready) return ready; const js = (src, d) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; if (d) s.dataset.tool = d; s.async = false; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    return ready = Promise.all([js('/assets/vendor/blockly-13.4.0/blockly.min.js'), window.WS ? 0 : js('/assets/workshop/workshop.js', 'lesson'), js('/coding-cauldron/stage.js')]);
  }
  function lab(id, o) {
    const el = $(id); o.lang = AF ? 'af' : 'en';
    if (!document.getElementById('cc-css')) { const l = document.createElement('link'); l.id = 'cc-css'; l.rel = 'stylesheet'; l.href = '/coding-cauldron/stage.css'; l.setAttribute('data-ml-no-theme', ''); document.head.appendChild(l); }
    el.classList.add('cc-lab', 'cc-wait'); const see = new ResizeObserver(() => { if (!el.clientWidth) return; see.disconnect();
      load().then(() => window.Cauldron.mount(el, o)).catch(() => { ready = null; el.innerHTML = `<div class="s-fb bad">${W('The coding stage could not load. Check your internet connection, then', 'Die koderingsverhoog kon nie laai nie. Kyk na jou internetverbinding en')} <button type="button" class="btn">${W('try again', 'probeer weer')}</button></div>`; el.querySelector('button').onclick = () => { el.innerHTML = ''; see.observe(el); }; }); }); see.observe(el);
  }
  const stage = o => ({ v: 1, mode: 'stage', back: o.back || 'veld', vars: V.vars(...(o.vars || [])), sprites: o.sprites.map(([sid, img, name, x, y, size, scripts, more]) => Object.assign({ id: sid, name, img, x, y, dir: 90, size: size || 120, rot: 'lr', show: true, code: V.code(...(scripts || [[['ev_flag']]])) }, more)) });
  const board = o => ({ v: 1, mode: 'board', vars: V.vars(...(o.vars || [])), leds: o.leds || [['0', 'red']], buzzer: o.buzzer || null, rgb: !!o.rgb, look: o.look, sprites: [{ id: 'board', name: W('Microcontroller', 'Mikrobeheerder'), code: V.code(...(o.code || [[['bd_start']]])) }] });
  const todo = (el, list, ok) => { el.innerHTML = list.map((t, i) => `<li class="${ok[i] ? 'ok' : ''}"><b aria-hidden="true">${ok[i] ? '✓' : ''}</b><span>${t}<span class="vh-t">${ok[i] ? ': ' + W('done', 'klaar') : ''}</span></span></li>`).join(''); };

  /* ── a small text editor ── select a word with a tap, a whole line with a second tap, then change how it looks.
     o: { lines: [title, sentence…], pics: [stickers], todo: [texts], check(state) → [true, …], more } */
  function editor(id, o, T) {
    const root = $(id), mk = t => ({ words: t.split(' ').map(w => ({ t: w, s: {} })), al: 'left' }); let lines, items, sel, was;
    const FONTS = [['Arial, Helvetica, sans-serif', 'Arial'], ['Georgia, "Times New Roman", serif', 'Georgia'], ['"Courier New", monospace', 'Courier New'], ['"Comic Sans MS", "Chelsea Market", cursive', 'Comic Sans']], SIZES = [16, 20, 28, 40], COLS = [['#111827', 'black', 'swart'], ['#c02626', 'red', 'rooi'], ['#1d4ed8', 'blue', 'blou'], ['#15803d', 'green', 'groen'], ['#7e22ce', 'purple', 'pers']];
    root.className = 'ck-box'; root.innerHTML = `<div class="ck-bar" role="toolbar" aria-label="${T.edBar}"><select data-k="f" aria-label="${T.edFont}">${FONTS.map((f, i) => `<option value="${i}">${f[1]}</option>`).join('')}</select><select data-k="z" aria-label="${T.edSize}">${SIZES.map(z => `<option>${z}</option>`).join('')}</select>${[['b', '<b>B</b>', T.edB], ['i', '<i>I</i>', T.edI], ['u', '<u>U</u>', T.edU]].map(x => `<button type="button" data-k="${x[0]}" aria-label="${x[2]}" title="${x[2]}">${x[1]}</button>`).join('')}<span class="ck-gap"></span>${COLS.map(c => `<button type="button" class="dot" data-c="${c[0]}" aria-label="${c[AF ? 2 : 1]}" title="${c[AF ? 2 : 1]}"><i style="background:${c[0]}"></i></button>`).join('')}<span class="ck-gap"></span>${[['left', 'M4 6h16M4 10h10M4 14h16M4 18h10', T.edL], ['center', 'M4 6h16M7 10h10M4 14h16M7 18h10', T.edC], ['right', 'M4 6h16M10 10h10M4 14h16M10 18h10', T.edR]].map(x => `<button type="button" data-a="${x[0]}" aria-label="${x[2]}" title="${x[2]}"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="${x[1]}"/></svg></button>`).join('')}</div>
      <div class="ck-page" data-ml-no-theme></div><form class="ck-bar"><input class="ck-in" type="text" maxlength="90" aria-label="${T.edType}" placeholder="${T.edType}" autocomplete="off"><button type="submit">${T.edAdd}</button></form>
      <div class="ck-bar"><span>${T.edIns}</span>${o.pics.map(p => `<button type="button" data-p="${p[0]}" aria-label="${p[1]}" title="${p[1]}"><img src="/assets/stickers/${p[0]}.webp" alt=""></button>`).join('')}<button type="button" data-p="circle">${T.edCirc}</button><button type="button" data-p="rect">${T.edRect}</button><button type="button" data-undo>${T.edNew}</button></div><ul class="ck-todo"></ul><div class="s-fb info" aria-live="polite"></div>`;
    const page = root.querySelector('.ck-page'), fb = root.querySelector('.s-fb'), say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; }, picked = () => !sel ? [] : sel.w == null ? lines[sel.l].words : [lines[sel.l].words[sel.w]];
    const css1 = s => [s.f ? 'font-family:' + FONTS[s.f][0].replace(/"/g, '&quot;') : '', s.z ? `font-size:${s.z}px;line-height:1.3` : '', s.b ? 'font-weight:700' : '', s.i ? 'font-style:italic' : '', s.u ? 'text-decoration:underline' : '', s.c ? 'color:' + s.c : ''].filter(Boolean).join(';');
    function draw() {
      page.innerHTML = lines.map((l, i) => `<div class="ck-line" style="text-align:${l.al}">${l.words.map((w, j) => { const all = sel && sel.l === i && sel.w == null, on = all || (sel && sel.l === i && sel.w === j); return `<span class="ck-w${on ? ' on' : ''}" role="button" tabindex="0" data-l="${i}" data-w="${j}" aria-pressed="${!!on}" style="${css1(w.s)}">${esc(w.t)}</span>`; }).join('<span> </span>')}</div>`).join('') + `<div class="ck-pic">${items.map(p => p === 'circle' ? '<svg width="92" height="92" role="img" aria-label="' + T.edCirc + '"><circle cx="46" cy="46" r="40" fill="#ffd23f" stroke="#111827" stroke-width="3"/></svg>' : p === 'rect' ? '<svg width="120" height="92" role="img" aria-label="' + T.edRect + '"><rect x="6" y="14" width="108" height="64" fill="#8ec5ff" stroke="#111827" stroke-width="3"/></svg>' : `<img src="/assets/stickers/${p}.webp" alt="${o.pics.find(x => x[0] === p)[1]}">`).join('')}</div>`;
      const p = picked(), every = f => p.length > 0 && p.every(f); root.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k; if (b.tagName === 'SELECT') b.value = p[0] ? (k === 'f' ? p[0].s.f || 0 : p[0].s.z || 20) : k === 'f' ? 0 : 20; else b.setAttribute('aria-pressed', every(w => w.s[k])); });
      root.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', every(w => (w.s.c || '#111827') === b.dataset.c))); root.querySelectorAll('[data-a]').forEach(b => b.setAttribute('aria-pressed', !!sel && lines[sel.l].al === b.dataset.a));
      const ok = o.check({ lines, items }); todo(root.querySelector('.ck-todo'), o.todo, ok); if (ok.every(Boolean) && !was) { was = true; say('good', T.edDone); } else if (!ok.every(Boolean)) was = false;
    }
    const need = () => { if (sel) return true; say('bad', T.edFirst); return false; };
    const tap = e => { const w = e.target.closest('.ck-w'); if (!w) { sel = null; return draw(); } const l = +w.dataset.l, j = +w.dataset.w; sel = sel && sel.l === l && (sel.w === j) ? { l, w: null } : { l, w: j }; const x = [l, j]; draw(); say('info', sel.w == null ? T.edLine : T.edWord(esc(lines[l].words[j].t))); const f = page.querySelector(`[data-l="${x[0]}"][data-w="${x[1]}"]`); if (f) f.focus({ preventScroll: true }); };
    page.addEventListener('click', tap); page.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } });
    root.addEventListener('change', e => { const k = e.target.dataset.k; if (!k || !need()) return draw(); picked().forEach(w => { w.s[k] = +e.target.value; }); draw(); });
    root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.undo != null) return start(); if (d.p) { if (items.length < 5) items.push(d.p); return draw(); } if (b.type === 'submit') return; if (!need()) return;
      if (d.k) { const on = !picked().every(w => w.s[d.k]); picked().forEach(w => { w.s[d.k] = on; }); } else if (d.c) picked().forEach(w => { w.s.c = d.c; }); else if (d.a) lines[sel.l].al = d.a; draw(); });
    root.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const i = e.target.querySelector('input'), t = i.value.trim(); if (!t) return; if (lines.length > 8) return; lines.push(mk(t)); i.value = ''; sel = null; draw(); });
    function start() { lines = o.lines.map(mk); items = []; sel = null; was = false; say('info', T.edStart); draw(); } start();
  }

  /* ── a line tool ── tap where the line starts, then where it ends (or drag). o: { todo, check(lines, saved) → [true…] }, lines: [[x, y, X, Y]] in blocks */
  function cad(id, o, T) {
    const root = $(id), NX = 20, NY = 13, U = 32; let L = [], from = null, over = null, saved = '', was = false;
    root.className = 'ck-box ck-cad'; root.innerHTML = `<div class="ck-bar" role="toolbar" aria-label="${T.cdBar}"><button type="button" data-d="new">${T.cdNew}</button><button type="button" aria-pressed="true">${T.cdLine}</button><button type="button" data-d="undo">${T.cdUndo}</button><span class="ck-gap"></span><input class="ck-in" type="text" maxlength="24" value="${T.cdName}" aria-label="${T.cdFile}"><button type="button" data-d="save">${T.cdSave}</button></div>
      <svg viewBox="0 0 ${NX * U} ${NY * U}" tabindex="0" role="application" aria-label="${T.cdAria}" data-ml-no-theme></svg><div class="s-fb info" aria-live="polite"></div><ul class="ck-todo"></ul>`;
    const svg = root.querySelector('svg'), fb = root.querySelector('.s-fb'), name = root.querySelector('input'), say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; }; let cur = [4, 8];
    const at = e => { const r = svg.getBoundingClientRect(), k = (v, n) => Math.max(1, Math.min(n - 1, Math.round(v))); return [k((e.clientX - r.left) / r.width * NX, NX), k((e.clientY - r.top) / r.height * NY, NY)]; }, ln = (l, c, w) => `<path d="M${l[0] * U} ${l[1] * U}L${l[2] * U} ${l[3] * U}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`, dot = (p, r, c) => `<circle cx="${p[0] * U}" cy="${p[1] * U}" r="${r}" fill="${c}"/>`;
    function draw() {
      let g = ''; for (let x = 1; x < NX; x++) g += `M${x * U} 0V${NY * U}`; for (let y = 1; y < NY; y++) g += `M0 ${y * U}H${NX * U}`;
      const len = from && over ? Math.hypot(over[0] - from[0], over[1] - from[1]) : 0;
      svg.innerHTML = `<rect width="${NX * U}" height="${NY * U}" fill="#fbfdff"/><path d="${g}" stroke="#cfe0f2" stroke-width="1.5"/>` + L.map(l => ln(l, '#12305c', 5)).join('') + (from ? (over ? ln([...from, ...over], '#d97706', 4) : '') + dot(from, 8, '#d97706') : '') + (over ? dot(over, 6, '#d97706') : '') + (len ? `<g transform="translate(${Math.min(NX * U - 90, over[0] * U + 14)} ${Math.max(30, over[1] * U - 12)})"><rect x="-4" y="-22" width="${T.cdLen(len).length * 10 + 14}" height="30" rx="6" fill="#12305c"/><text x="3" y="0" font-size="18" font-weight="700" fill="#fff">${T.cdLen(len)}</text></g>` : '');
      const ok = o.check(L, saved); todo(root.querySelector('.ck-todo'), o.todo, ok); if (ok.every(Boolean)) { if (!was) { was = true; say('good', T.cdDone); } } else was = false;
    }
    function put(p) { if (!from) { from = p; say('info', T.cdTo); } else if (p[0] !== from[0] || p[1] !== from[1]) { const n = Math.hypot(p[0] - from[0], p[1] - from[1]); L.push([...from, ...p]); from = null; saved = ''; say('info', T.cdMade(T.cdLen(n))); } draw(); }
    let down = null; svg.addEventListener('pointerdown', e => { e.preventDefault(); svg.focus({ preventScroll: true }); over = at(e); down = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); put(over); }); svg.addEventListener('pointermove', e => { over = at(e); draw(); });
    svg.addEventListener('pointerup', e => { over = at(e); if (down && from && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 14) put(over); down = null; if (e.pointerType !== 'mouse') over = null; draw(); }); svg.addEventListener('pointerleave', () => { if (!down) { over = null; draw(); } });
    svg.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { e.preventDefault(); cur = [Math.max(1, Math.min(NX - 1, cur[0] + m[0])), Math.max(1, Math.min(NY - 1, cur[1] + m[1]))]; over = cur; draw(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); over = cur; put(cur); } else if (e.key === 'Escape') { from = null; draw(); } });
    root.addEventListener('click', e => { const d = e.target.dataset && e.target.dataset.d; if (!d) return; if (d === 'new') { L = []; from = null; saved = ''; name.value = T.cdName; say('info', T.cdStart); } if (d === 'undo') { if (from) from = null; else L.pop(); say('info', T.cdUndone); } if (d === 'save') { const n = name.value.trim(); if (!L.length) say('bad', T.cdEmpty); else if (n.length < 3 || n === T.cdName) { say('bad', T.cdBad); name.focus(); } else { saved = n; say('good', T.cdSaved(esc(n))); } } draw(); });
    say('info', T.cdStart); draw();
  }

  /* ── wires ── a microcontroller, a breadboard with an LED and its resistor. Tap a pin, then a hole. */
  function wires(id, o, T) {
    const root = $(id), P = { '0': [96, 210, '0'], '1': [150, 210, '1'], '2': [204, 210, '2'], '3V': [258, 210, '3V'], GND: [312, 210, 'GND'] }, H = { long: [150, 118], short: [226, 118] }, RIGHT = { long: '0', short: 'GND' }; let from = null, made = {}, was = false;
    root.className = 'ck-box'; root.innerHTML = `<div class="stage wide" data-ml-no-theme><svg viewBox="0 0 400 320" role="group" aria-label="${T.wrAria}" style="max-width:600px"></svg></div><div class="row"><button type="button" class="btn">${T.wrOff}</button></div><div class="s-fb info" aria-live="polite"></div>`;
    const svg = root.querySelector('svg'), fb = root.querySelector('.s-fb'), say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; }, name = k => ({ long: T.wrLong, short: T.wrShort })[k] || T.wrPin(k);
    const spot = (k, x, y, on) => `<g class="ck-wire" role="button" tabindex="0" data-k="${k}" aria-label="${name(k)}" aria-pressed="${on}"><circle cx="${x}" cy="${y}" r="21" fill="transparent"/><circle cx="${x}" cy="${y}" r="${H[k] ? 9 : 11}" fill="${on ? '#ffd23f' : H[k] ? '#334155' : '#e4b84a'}" stroke="${on ? '#fff' : '#1f2937'}" stroke-width="2.5"/></g>`;
    function draw() {
      const lit = made.long === '0' && made.short === 'GND'; let h = ''; for (let x = 40; x < 366; x += 14) for (const y of [90, 104, 132, 146]) h += `M${x - 1.6} ${y}a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z`;
      svg.innerHTML = `<rect width="400" height="320" fill="#d9c7a3"/><rect x="26" y="20" width="348" height="140" rx="10" fill="#f8f5ec"/><path d="${h}" fill="#b9b2a0"/>` +
        `<path d="M182 62V104H150V118" stroke="#8b929c" stroke-width="3" fill="none"/><path d="M194 62V88H226V118" stroke="#8b929c" stroke-width="3" fill="none"/><rect x="156" y="98" width="24" height="12" rx="4" fill="#c9a36b"/><path d="M162 98v12M168 98v12M174 98v12" stroke="#a3432f" stroke-width="2"/>` +
        (lit ? '<circle cx="188" cy="46" r="38" fill="#ff3b30" opacity=".28"/>' : '') + `<path d="M172 62V44a16 16 0 0 1 32 0V62Z" fill="${lit ? '#ff3b30' : '#7a2a26'}" stroke="${lit ? '#fff' : '#ffffff88'}" stroke-width="2.5"/>` +
        `<rect x="56" y="198" width="296" height="106" rx="14" fill="#0e5a50"/><rect x="172" y="246" width="60" height="44" fill="#161b22"/>` + Object.values(P).map(([x, y, n]) => `<text x="${x}" y="${y + 30}" font-size="16" font-weight="700" fill="#f4f7f6" text-anchor="middle">${n}</text>`).join('') +
        Object.entries(made).map(([k, p]) => `<path d="M${P[p][0]} ${P[p][1]}C${P[p][0]} 170 ${H[k][0]} 178 ${H[k][0]} ${H[k][1]}" stroke="${k === 'long' ? '#d23c32' : '#2f5fc4'}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('') + Object.entries(P).map(([k, [x, y]]) => spot(k, x, y, from === k)).join('') + Object.entries(H).map(([k, [x, y]]) => spot(k, x, y, from === k)).join('') +
        `<text x="${H.long[0] - 16}" y="${H.long[1] + 26}" font-size="14" font-weight="700" fill="#111827" text-anchor="middle">${T.wrL1}</text><text x="${H.short[0] + 18}" y="${H.short[1] + 26}" font-size="14" font-weight="700" fill="#111827" text-anchor="middle">${T.wrS1}</text>`;
      if (lit && !was) { was = true; say('good', T.wrDone); } if (!lit) was = false;
    }
    function tap(k) {
      if (!from) { from = k; say('info', T.wrFrom(name(k))); return draw(); } if (from === k) { from = null; say('info', T.wrStart); return draw(); } const a = H[from] ? from : H[k] ? k : null, p = P[from] ? from : P[k] ? k : null; from = null;
      if (!a || !p) { say('bad', T.wrPair); return draw(); } Object.keys(made).forEach(x => { if (made[x] === p) delete made[x]; }); made[a] = p; if (p !== RIGHT[a]) say('bad', T.wrBad(a, p)); else if (!(made.long === '0' && made.short === 'GND')) say('info', T.wrOne(name(p), name(a))); draw(); const f = svg.querySelector(`[data-k="${k}"]`); if (f) f.focus({ preventScroll: true });
    }
    svg.addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) tap(g.dataset.k); }); svg.addEventListener('keydown', e => { const g = e.target.closest('[data-k]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g.dataset.k); } });
    root.querySelector('.btn').addEventListener('click', () => { made = {}; from = null; was = false; say('info', T.wrStart); draw(); }); say('info', T.wrStart); draw();
  }
  window.CK = { lab, stage, board, prog, fig, editor, cad, wires, W, $, esc, AF, todo };
})();
