/* The Magic Lab: shared pictures and sims for the Grade 4–6 Coding & Robotics lessons (scripts/coro-gr4). Loads after gr7-kit.js (G7),
 * tech7-kit.js (TK), and vm.js and blocks.js of the Coding Cauldron.
 *   CK.lab(id, { missions: [...] })     the coding stage with goals that check themselves (coding-cauldron/stage.js); it loads when it is first seen
 *   CK.stage({ back, vars, tiles, sprites: [[id, sticker, name, x, y, size, scripts]] }), CK.board({ leds, buzzer, rgb, look, code })   a project to start from
 *   CK.trial(project, { type, secs, seed, each })   runs a project quietly, for a check: { vm, log, said, ended }
 *   CK.grid({ cols, rows, draw, tap, over }), CK.route(vm, sprite), CK.where('C2')   a grid of squares A1 to H6, the same as the “squares” backdrop, and the way of a sprite over it
 *   CK.fig({ name: () => CK.prog(script, script…) })   blocks as a picture in the lesson text, in the words of the page's language
 *   CK.editor(id, o, T), CK.cad(id, o, T), CK.wires(id, o, T)   a small text editor, a drawing program (line, circle, rectangle), and a breadboard to wire up
 *   CK.sheet(id, o, T), CK.sheetPic(cells, cols, rows, marked)   a small spreadsheet with formulas and a bar chart, and a picture of one
 *   CK.slides(id, o, T), CK.slide(slide, T), CK.film(id, o, T)   a small presentation program, a picture of one slide, and a small video editor
 *   CK.plan(shapes, cols, rows, aria), CK.match(shapes, model)   a drawing on a grid, and which parts of it the learner has drawn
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
.g7-sort .e:has(>svg[data-wide]){width:100%}.g7-sort .e>svg[data-wide]{height:auto!important}.ck-prog .ck-b .ck-flag{width:20px!important;height:20px;flex:none}
.lesson-body .stage[data-fig]:has(.ck-prog){padding:14px}
.ck-box{display:flex;flex-direction:column;gap:14px}.ck-page{background:#fff;color:#111827;border-radius:10px;padding:22px 24px;min-height:250px;font-size:20px;line-height:1.6;cursor:text}.ck-line{min-height:1.6em}.ck-w{cursor:pointer;border-radius:3px}.ck-w:focus-visible{outline:3px solid #1d4ed8}.ck-w.on{background:#b6d4fe}
.ck-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ck-bar button,.ck-bar select,.ck-in{font:700 17px/1 var(--fd,sans-serif);min-height:44px;min-width:44px;border:0;border-radius:10px;background:#343848;color:#f4f1e8;padding:0 12px;cursor:pointer}.ck-bar button:hover{background:#454a5e}.ck-bar button[aria-pressed=true]{background:#ffd23f;color:#14151c}.ck-bar :is(button,select):focus-visible,.ck-in:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}
.ck-bar .dot{padding:0}.ck-bar .dot i{display:block;width:26px;height:26px;border-radius:50%;margin:auto;border:2px solid #fff}.ck-bar img{width:34px;height:34px}.ck-in{flex:1 1 220px;font-weight:500;cursor:text;min-width:0}.ck-in::placeholder{color:#c9c8d0;opacity:1}[data-theme=light] .ck-in::placeholder{color:#4d4c55}.ck-gap{width:6px}
.ck-todo{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:18px;line-height:1.4}.ck-todo li{display:flex;gap:10px}.ck-todo b{flex:0 0 1.3em;height:1.3em;border:2px solid currentColor;border-radius:5px;display:grid;place-items:center;font-size:.85em;margin-top:.1em}.ck-todo li.ok{color:#86efac}
.ck-slide{position:relative;aspect-ratio:16/9;background:#fff;container-type:inline-size;overflow:hidden;border-radius:4px}.ck-sb{position:absolute;overflow:hidden;line-height:1.2;box-sizing:border-box;overflow-wrap:anywhere}.ck-now .ck-slide{box-shadow:0 0 0 2px #64748b}.ck-now .ck-sb{outline:2px dashed #8b95a7;outline-offset:-2px;cursor:pointer;padding:0 1cqw}.ck-now .ck-sb.on{outline:3px solid #1d4ed8;background:#eaf2ff}.ck-now .ck-sb.none{color:#4b5563!important;font-weight:400!important}.ck-now .ck-sb:focus-visible{outline:4px solid #d97706}
.ck-ppmain{display:grid;grid-template-columns:132px minmax(0,1fr);gap:12px;align-items:start}.ck-list{display:grid;gap:8px;align-content:start}.ck-list button{display:grid;grid-template-columns:20px 1fr;gap:4px;align-items:start;border:0;border-radius:8px;background:#343848;color:#fff;padding:7px;cursor:pointer;font:700 16px/1.2 Arial,sans-serif;text-align:left}.ck-list button[aria-pressed=true]{background:#ffd23f;color:#14151c}.ck-list button:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}.ck-lab{display:grid;gap:5px;font-size:17px;font-weight:700}.ck-lab .ck-in{width:100%;box-sizing:border-box;font-size:19px}.ck-bar button:disabled{opacity:.45;cursor:default}.ck-bar .play{background:#2f8a48;color:#fff}.ck-bar .play:hover{background:#27743c}
@media(max-width:620px){.ck-ppmain{grid-template-columns:1fr}.ck-now{order:-1}.ck-list{grid-template-columns:repeat(3,1fr)}}
.ck-sp{position:absolute;display:grid;place-items:center;box-sizing:border-box}.ck-sp img{width:100%;height:100%;object-fit:contain;min-height:0;min-width:0}.ck-sp.none{border:2px dashed #b45309;color:#4b5563;font-size:4.4cqw;text-align:center;padding:1cqw}
.ck-film .view{max-width:640px;width:100%;margin:0 auto;background:#0b0d12;border-radius:8px;overflow:hidden}.ck-film .view svg{display:block;width:100%;height:auto}.ck-line2{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:10px;border-radius:10px;background:#1b1e2a;min-height:60px}.ck-line2 button{display:grid;gap:5px;border:0;border-radius:8px;padding:7px;background:#343848;color:#f4f1e8;font:700 16px/1.2 var(--fd,sans-serif);cursor:pointer;text-align:left;width:128px}.ck-line2 button svg{width:114px;height:64px;border-radius:4px;display:block}.ck-line2 button[aria-pressed=true]{background:#ffd23f;color:#14151c}.ck-line2 button.now{outline:4px solid #35d06a}.ck-line2 button:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}.ck-film .time{font-weight:800;font-size:20px;font-variant-numeric:tabular-nums}[data-theme=light] .ck-line2{background:#e9dfc6}[data-theme=light] .ck-line2 button{background:#fff;color:#14151c}[data-theme=light] .ck-line2 button[aria-pressed=true]{background:#14151c;color:#fdf8ec}@media(max-width:620px){.ck-line2 button{width:calc(50% - 4px);box-sizing:border-box}.ck-line2 button svg{width:100%;height:auto}}
.ck-show{border:0;padding:0;background:#0b0d12;color:#fff;width:100vw;height:100dvh;max-width:none;max-height:none;box-sizing:border-box}.ck-show[open]{display:flex;flex-direction:column;justify-content:center;gap:14px}.ck-show .big{width:min(100vw,calc((100dvh - 80px)*16/9));margin:0 auto}.ck-show .ck-bar{justify-content:center}.ck-show .ck-bar button{background:#343848;color:#f4f1e8}.ck-show .ck-bar b{min-width:64px;text-align:center;font-size:18px}
.ck-pic{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:8px}.ck-pic img{width:92px;height:92px}
.ck-cad svg{width:100%;max-width:640px;display:block;margin:0 auto;touch-action:none;cursor:crosshair;border-radius:10px}
[data-theme=light] .ck-bar button,[data-theme=light] .ck-bar select,[data-theme=light] .ck-in{background:#e0d6bd;color:#14151c}[data-theme=light] .ck-bar button:hover{background:#d2c6a6}[data-theme=light] .ck-bar button[aria-pressed=true]{background:#14151c;color:#fdf8ec}[data-theme=light] .ck-todo li.ok{color:#14612d}
.ck-pick{display:grid;gap:14px 18px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));font-size:18px}.ck-pick .g7-opts{margin-top:8px}.ck-pick button[aria-pressed=true]{background:#ffd23f!important;color:#14151c!important;border-color:#ffd23f!important}
[data-theme=light] .stage:has(>svg){background:none!important;border-color:transparent!important}
.ck-sheet{overflow-x:auto;border-radius:10px;background:#fff}.ck-sheet table{border-collapse:collapse;width:100%;color:#111827;font:500 18px/1.3 Arial,Helvetica,sans-serif;table-layout:fixed;min-width:calc(38px + var(--n)*74px)}.ck-sheet :is(th,td){border:1px solid #c9ced8;height:44px;padding:4px 8px;overflow:hidden;overflow-wrap:anywhere}.ck-sheet th{background:#e6e9ef;color:#1f2937;font-weight:700;text-align:center;padding:0}.ck-sheet tr>:first-child{width:38px}
.ck-sheet th button{all:unset;display:grid;place-items:center;width:100%;min-height:42px;cursor:pointer}.ck-sheet th.hot{background:#ffd23f}.ck-sheet td{cursor:cell;text-align:left}.ck-sheet td.num{text-align:right}.ck-sheet td.err{color:#b3261e;font-weight:700}.ck-sheet td.bd{outline:2.5px solid #111827;outline-offset:-1px}.ck-sheet td.on{background:#dbeafe}.ck-sheet td.main{box-shadow:inset 0 0 0 3px #1d4ed8}.ck-sheet :is(td,th button):focus-visible{outline:3px solid #1d4ed8;outline-offset:-3px}
.ck-fx{display:flex;gap:8px;align-items:center}.ck-fx b{min-width:52px;min-height:44px;display:grid;place-items:center;border-radius:10px;background:#ffd23f;color:#14151c;font-size:18px;padding:0 8px}.ck-fx .ck-in{font-size:19px}.ck-fx button{font:700 17px/1 var(--fd,sans-serif);min-height:44px;border:0;border-radius:10px;background:#343848;color:#f4f1e8;padding:0 14px;cursor:pointer}.ck-fx button:hover{background:#454a5e}[data-theme=light] .ck-fx button{background:#e0d6bd;color:#14151c}[data-theme=light] .ck-fx button:hover{background:#d2c6a6}.ck-fx button:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}
.ck-chart{background:#fff;border-radius:10px;padding:8px}.ck-chart svg{display:block;width:100%;max-width:560px;margin:0 auto}.ck-shot{max-width:460px;margin:0 auto;pointer-events:none}.ck-two{display:grid;gap:14px 20px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));align-items:center}.ck-two svg{display:block;width:100%;max-width:340px;margin:0 auto;border-radius:10px}
.vh-t{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.ck-sq{cursor:pointer}.ck-sq:focus-visible{outline:none}.ck-sq:focus-visible rect{stroke:#1d4ed8;stroke-width:5}@media(hover:hover){.ck-sq:hover rect{fill:#eaf2ff}}.ck-wire{cursor:pointer}.ck-wire:focus-visible{outline:none}.ck-wire:focus-visible circle{stroke:#fff;stroke-width:5}`;
  document.head.appendChild(css);

  /* ── blocks as a picture ── */
  const VALS = /^(op_|se_(answer|touch|colour|key|mx|my|down|timer)|mo_(x|y|dirv)$|lo_sizev|va_get)/;
  const known = (list, v) => (Array.isArray(B.M[list]) ? B.M[list] : []).find(q => q[0] === v); // in the language of the page: the pictures are drawn before the first lab sets the language of the blocks
  function one([type, o = {}]) {
    const r = B.LIST.find(x => x[0] === type), args = r.slice(5).map(a => /^([A-Z]+)([#"?{=$!])([\s\S]*)$/.exec(a)), inner = [];
    let h = esc(r[AF ? 4 : 3]).replace(/%(\d)/g, (_, n) => {
      const [, name, k, list] = args[n - 1], v = o[name];
      if (k === '!') return '<svg class="ck-flag" viewBox="0 0 24 24" role="img" aria-label="' + W('green flag', 'groen vlag') + '"><path d="M5 2v20" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M6 3c5-2 8 3 14 1v9c-6 2-9-3-14-1z" fill="#5ee07c" stroke="#fff" stroke-width="1.4"/></svg>';
      if (k === '{') { inner.push(v || []); return '\u0000'; }
      if (k === '$') return type === 'va_get' ? esc(v) : `<span class="ck-m">${esc(v)}</span>`;
      if (k === '=') return `<span class="ck-m">${esc(list === 'pin' ? pin(v) : known(list, v) ? known(list, v)[AF ? 2 : 1] : B.M[v] && /^(touch|place|thing)$/.test(list) ? B.M[v][AF ? 2 : 1] : o.name || v)}</span>`;
      return Array.isArray(v) ? one(v) : v == null ? `<span class="ck-i"></span>` : `<span class="ck-i">${esc(String(v)).replace(/ $/, '&nbsp;')}</span>`;
    });
    if (VALS.test(type)) return `<span class="ck-v${/^(op_(gt|lt|eq|and|or|not)|se_(touch|colour|key|down))/.test(type) ? ' q' : ''}" style="background:${COL[type]}">${h}</span>`;
    if (!inner.length) return `<div class="ck-b${r[2] === 'h' ? ' ck-hat' : ''}" style="background:${COL[type]}">${wrap(h)}</div>`;
    const parts = h.split('\u0000'); return `<div class="ck-c" style="background:${COL[type]}">` + inner.map((s, i) => (parts[i].trim() ? `<div class="ck-b">${wrap(parts[i])}</div>` : '') + `<div class="ck-s">${s.map(one).join('')}</div>`).join('') + '</div>';
  }
  const wrap = h => h.replace(/(^|>)([^<>]+)(?=<|$)/g, (m, a, t) => t.trim() ? `${a}<span>${t.trim()}</span>` : a);
  const pin = p => ({ 0: W('red (pin 0)', 'rooi (pen 0)'), 1: W('yellow (pin 1)', 'geel (pen 1)'), 2: W('green (pin 2)', 'groen (pen 2)'), 3: W('red (pin 3)', 'rooi (pen 3)'), 4: W('yellow (pin 4)', 'geel (pen 4)'), 5: W('green (pin 5)', 'groen (pen 5)') })[p];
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
  const stage = o => ({ v: 1, mode: 'stage', back: o.back || 'veld', tiles: o.tiles, vars: V.vars(...(o.vars || [])), sprites: o.sprites.map(([sid, img, name, x, y, size, scripts, more]) => Object.assign({ id: sid, name, img, x, y, dir: 90, size: size || 120, rot: 'lr', show: true, code: V.code(...(scripts || [[['ev_flag']]])) }, more)) });
  const board = o => ({ v: 1, mode: 'board', vars: V.vars(...(o.vars || [])), leds: o.leds || [['0', 'red']], buzzer: o.buzzer || null, rgb: !!o.rgb, look: o.look, sprites: [{ id: 'board', name: W('Microcontroller', 'Mikrobeheerder'), code: V.code(...(o.code || [[['bd_start']]])) }] });
  /* Runs a project quietly and looks at what happens. o: { type: [answers], secs, seed: for the random numbers, keys: [keys to press, one every half a second], each(vm): called 30 times a second } */
  const tried = new Map();
  function trial(p, o = {}) {
    const k = JSON.stringify([p, o]) + (o.each || ''); if (tried.has(k)) return tried.get(k); if (tried.size > 60) tried.clear(); let s = 4241 + 977 * (o.seed || 1), n = 0; const t = o.type || [''], press = o.keys || [], rnd = () => (s = s * 16807 % 2147483647) / 2147483647; rnd(); rnd();
    const v = new V.VM(JSON.parse(JSON.stringify(p)), { on() {}, random: rnd }), mv = v.move; v.trail = v.sprites.map(q => [q.id, q.x, q.y]); v.move = function (q, x, y) { mv.call(v, q, x, y); v.trail.push([q.id, q.x, q.y]); }; v.start(); for (let i = 0; i < (o.secs || 60) * 30 && (v.threads.length || i <= press.length * 15); i++) { if (i % 15 === 14 && press[(i - 14) / 15]) { v.key(press[(i - 14) / 15], true); v.key(press[(i - 14) / 15], false); } if (v.asking) v.reply(t[Math.min(n++, t.length - 1)]); v.tick(1 / 30); if (o.each) o.each(v); }
    const out = { vm: v, log: v.log, said: v.log.filter(x => x.k === 'say').map(x => String(x.v)), ended: !v.threads.length, asked: n }; tried.set(k, out); return out;
  }
  /* The squares of the “squares” backdrop. where('C2') gives its middle, squareAt(x, y) its name, and route(vm, sprite) every square on the way of that sprite, also those a long step flies over. */
  const where = n => [-210 + 60 * 'ABCDEFGH'.indexOf(n[0]), 210 - 60 * n[1]], squareAt = (x, y) => { const c = Math.floor((x + 240) / 60), q = Math.floor((180 - y) / 60); return c < 0 || q < 0 || c > 7 || q > 5 ? '?' : 'ABCDEFGH'[c] + (q + 1); };
  function route(vm, id) { const out = []; let a = null; vm.trail.filter(t => t[0] === id).forEach(([, x, y]) => { const n = a ? Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / 20)) : 1; for (let i = a ? 1 : n; i <= n; i++) { const q = a ? squareAt(a[0] + (x - a[0]) * i / n, a[1] + (y - a[1]) * i / n) : squareAt(x, y); if (out[out.length - 1] !== q) out.push(q); } a = [x, y]; }); return out; }
  /* A grid of squares with letters and numbers along the sides. o: { cols, rows, aria, bg, draw(col, row, x, y): what is in the square (x, y: its middle), tap(col, row): the name of the button, or nothing, over: drawn on top } */
  const mid = c => 26 + 60 * c + 30, sq = (c, q) => 'ABCDEFGH'[c] + (q + 1);
  function grid(o) {
    const w = 32 + 60 * o.cols, h = 32 + 60 * o.rows; let s = `<svg viewBox="0 0 ${w} ${h}" ${o.tap ? 'role="group"' : 'role="img"'} aria-label="${o.aria}" style="display:block;width:100%;max-width:${w * 1.15}px;height:auto;margin:0 auto"><rect width="${w}" height="${h}" rx="10" fill="${o.bg || '#e8f1f8'}"/>`; const t = (x, y, n) => `<text x="${x}" y="${y}" font-size="17" font-weight="700" text-anchor="middle" fill="#334155" font-family="Arial">${n}</text>`;
    for (let c = 0; c < o.cols; c++) s += t(mid(c), 19, 'ABCDEFGH'[c]); for (let q = 0; q < o.rows; q++) s += t(13, mid(q) + 6, q + 1);
    for (let q = 0; q < o.rows; q++) for (let c = 0; c < o.cols; c++) { const n = o.tap && o.tap(c, q), x = mid(c), y = mid(q); s += `<g ${n ? `class="ck-sq" role="button" tabindex="0" data-sq="${sq(c, q)}" aria-label="${n}"` : ''}><rect x="${x - 29}" y="${y - 29}" width="58" height="58" rx="5" fill="${o.cell || '#fff'}" stroke="#9fb4c9" stroke-width="1.5"/>${o.draw ? o.draw(c, q, x, y) : ''}</g>`; }
    return s + (o.over || '') + '</svg>';
  }
  const TURN = { R: 0, D: 90, L: 180, U: 270 }, arrowIn = (d, x, y, col = '#12305c', k = 1) => `<path transform="translate(${x} ${y}) rotate(${TURN[d]}) scale(${k})" d="M-18 -5H3V-15L19 0L3 15V5H-18Z" fill="${col}"/>`;
  const top = (n, x, y, dir, k = 50) => `<g transform="translate(${x} ${y}) rotate(${dir - 90}) scale(${k / 100}) translate(-50 -50)">${B.TOP[n]}</g>`;
  const todo = (el, list, ok) => { el.innerHTML = list.map((t, i) => `<li class="${ok[i] ? 'ok' : ''}"><b aria-hidden="true">${ok[i] ? '✓' : ''}</b><span>${t}<span class="vh-t">${ok[i] ? ': ' + W('done', 'klaar') : ''}</span></span></li>`).join(''); };

  const FONTS = [['Arial, Helvetica, sans-serif', 'Arial'], ['Georgia, "Times New Roman", serif', 'Georgia'], ['"Courier New", monospace', 'Courier New'], ['"Comic Sans MS", "Chelsea Market", cursive', 'Comic Sans']], COLS = [['#111827', 'black', 'swart'], ['#c02626', 'red', 'rooi'], ['#1d4ed8', 'blue', 'blou'], ['#15803d', 'green', 'groen'], ['#7e22ce', 'purple', 'pers']];
  const aligns = n => [['left', 'M4 6h16M4 10h10M4 14h16M4 18h10', n[0]], ['center', 'M4 6h16M7 10h10M4 14h16M7 18h10', n[1]], ['right', 'M4 6h16M10 10h10M4 14h16M10 18h10', n[2]]].map(x => `<button type="button" data-a="${x[0]}" aria-label="${x[2]}" title="${x[2]}"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="${x[1]}"/></svg></button>`).join('');
  /* ── a small text editor ── select a word with a tap, a whole line with a second tap, then change how it looks.
     o: { lines: [title, sentence…], pics: [stickers], todo: [texts], check(state) → [true, …], more } */
  function editor(id, o, T) {
    const root = $(id), mk = t => ({ words: t.split(' ').map(w => ({ t: w, s: {} })), al: 'left' }); let lines, items, sel, was;
    const SIZES = [16, 20, 28, 40];
    root.className = 'ck-box'; root.innerHTML = `<div class="ck-bar" role="toolbar" aria-label="${T.edBar}"><select data-k="f" aria-label="${T.edFont}">${FONTS.map((f, i) => `<option value="${i}">${f[1]}</option>`).join('')}</select><select data-k="z" aria-label="${T.edSize}">${SIZES.map(z => `<option>${z}</option>`).join('')}</select>${[['b', '<b>B</b>', T.edB], ['i', '<i>I</i>', T.edI], ['u', '<u>U</u>', T.edU]].map(x => `<button type="button" data-k="${x[0]}" aria-label="${x[2]}" title="${x[2]}">${x[1]}</button>`).join('')}<span class="ck-gap"></span>${COLS.map(c => `<button type="button" class="dot" data-c="${c[0]}" aria-label="${c[AF ? 2 : 1]}" title="${c[AF ? 2 : 1]}"><i data-ml-no-theme style="background:${c[0]}"></i></button>`).join('')}<span class="ck-gap"></span>${aligns([T.edL, T.edC, T.edR])}</div>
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

  /* A small presentation program. A slide has a layout (0 a big heading and a line under it, 1 a heading and text, 2 a heading and two texts next to each other)
     (3 a heading, text and a picture, 4 a heading and a big picture) and its boxes: { t: text, f: font, z: size, c: colour, al: alignment }. The sizes are for a slide of 640 wide; cqw makes them fit any width.
     o: { slides: [{ lay, box: [texts], pic }], pics: [[sticker, name]], todo, done, check(slides, played) → [true or false, …] } */
  const LAY = [[[6, 26, 88, 34, 44, 'center'], [10, 64, 80, 20, 28, 'center']], [[5, 5, 90, 23, 44, 'left'], [5, 32, 90, 62, 28, 'left']], [[5, 5, 90, 23, 44, 'left'], [5, 32, 43.5, 62, 28, 'left'], [51.5, 32, 43.5, 62, 28, 'left']], [[5, 5, 90, 23, 44, 'left'], [5, 32, 45, 62, 28, 'left']], [[5, 5, 90, 23, 44, 'left']]];
  const PLACE = { 3: [53, 30, 42, 64], 4: [16, 30, 68, 66] }; // where the picture goes in layouts 3 and 4 (only if o.pics is given)
  const layPic = k => `<svg viewBox="0 0 64 36" width="46" height="26" aria-hidden="true"><rect width="64" height="36" rx="3" fill="#fff"/>${LAY[k].map((b, i) => `<rect x="${b[0] * .64}" y="${b[1] * .36}" width="${b[2] * .64}" height="${b[3] * .36}" rx="1.5" fill="${i ? '#aeb9cc' : '#12305c'}"/>`).join('')}${PLACE[k] ? (([x, y, w, h]) => `<rect x="${x * .64}" y="${y * .36}" width="${w * .64}" height="${h * .36}" rx="1.5" fill="#f59e0b"/>`)(PLACE[k]) : ''}</svg>`;
  const boxOf = (lay, i, t = '') => { const l = LAY[lay][i]; return { t, f: 0, z: l[4], c: '#111827', al: l[5] }; };
  function slide(s, T, on, live) { // on: the chosen box; live: the boxes can be chosen
    return `<div class="ck-slide">${LAY[s.lay].map((l, i) => { const b = s.box[i], z = b.z / 6.4; return `<div class="ck-sb${on === i ? ' on' : ''}${b.t ? '' : ' none'}" ${live ? `role="button" tabindex="0" data-b="${i}" aria-pressed="${on === i}"` : ''} style="left:${l[0]}%;top:${l[1]}%;width:${l[2]}%;height:${l[3]}%;font-family:${FONTS[b.f][0].replace(/"/g, '&quot;')};font-size:${b.t || !live ? z : 4.4}cqw;color:${b.c};text-align:${b.al}${i ? '' : ';font-weight:700'}">${b.t ? esc(b.t) : live ? T.ppEmpty[i ? 1 : 0] : ''}</div>`; }).join('')}${PLACE[s.lay] && (s.pic || live) ? (p => `<div class="ck-sp${s.pic ? '' : ' none'}" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;height:${p[3]}%">${s.pic ? `<img src="/assets/stickers/${s.pic}@2x.webp" alt="${esc(T.ppPics[s.pic] || '')}">` : T.ppEmpty[2]}</div>`)(PLACE[s.lay]) : ''}</div>`;
  }
  function slides(id, o, T) {
    const root = $(id), SZ = [20, 28, 36, 44, 60]; let S, at, sel, was, played, seen = 0;
    root.className = 'ck-box ck-pp'; root.innerHTML = `<div class="ck-bar" role="toolbar" aria-label="${T.ppBar}"><select data-k="f" aria-label="${T.ppFont}">${FONTS.map((f, i) => `<option value="${i}">${f[1]}</option>`).join('')}</select><select data-k="z" aria-label="${T.ppSize}">${SZ.map(z => `<option>${z}</option>`).join('')}</select><span class="ck-gap"></span>${COLS.map(c => `<button type="button" class="dot" data-c="${c[0]}" aria-label="${c[AF ? 2 : 1]}" title="${c[AF ? 2 : 1]}"><i data-ml-no-theme style="background:${c[0]}"></i></button>`).join('')}<span class="ck-gap"></span>${aligns(T.ppAl)}</div>
      <div class="ck-ppmain"><div class="ck-list" data-ml-no-theme></div><div class="ck-now" data-ml-no-theme></div></div>
      <label class="ck-lab"><span></span><input class="ck-in" type="text" maxlength="110" autocomplete="off"></label>
      <div class="ck-bar"><button type="button" data-new>${T.ppNew}</button><span>${T.ppLay}</span>${LAY.slice(0, o.pics ? 5 : 3).map((l, i) => `<button type="button" data-l="${i}" aria-label="${T.ppLays[i]}" title="${T.ppLays[i]}">${layPic(i)}</button>`).join('')}<button type="button" data-del>${T.ppDel}</button><button type="button" class="play" data-play>${T.ppPlay}</button><button type="button" data-undo>${T.ppReset}</button></div>${o.pics ? `<div class="ck-bar"><span>${T.ppPicL}</span>${o.pics.map(p => `<button type="button" data-p="${p}" aria-label="${T.ppPics[p]}" title="${T.ppPics[p]}"><img src="/assets/stickers/${p}.webp" alt=""></button>`).join('')}</div>` : ''}
      <ul class="ck-todo"></ul><div class="s-fb info" aria-live="polite"></div><dialog class="ck-show" aria-label="${T.ppShow}" data-ml-no-theme><div class="big"></div><div class="ck-bar"><button type="button" data-go="-1">${T.ppBack}</button><b></b><button type="button" data-go="1">${T.ppNext}</button><button type="button" data-go="0">${T.ppEnd}</button></div></dialog>`;
    const q = s => root.querySelector(s), now = q('.ck-now'), inp = q('.ck-in'), dlg = q('dialog'), say = (c, h) => { const f = q('.s-fb'); f.className = 's-fb ' + c; f.innerHTML = h; }, box = () => S[at].box[sel];
    const full = () => [...now.querySelectorAll('.ck-sb')].some(e => e.scrollHeight > e.clientHeight + 3 || e.scrollWidth > e.clientWidth + 3);
    function draw(typing) {
      q('.ck-list').innerHTML = S.map((s, i) => `<button type="button" data-s="${i}" aria-label="${T.ppSlide(i + 1)}" aria-pressed="${i === at}"><b>${i + 1}</b>${slide(s, T)}</button>`).join('');
      now.innerHTML = slide(S[at], T, sel, true); const b = box(); if (!typing) inp.value = b.t; q('.ck-lab span').textContent = T.ppText[sel ? 1 : 0];
      q('[data-k=f]').value = b.f; q('[data-k=z]').value = b.z; root.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', b.c === x.dataset.c)); root.querySelectorAll('[data-a]').forEach(x => x.setAttribute('aria-pressed', b.al === x.dataset.a)); root.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', S[at].lay === +x.dataset.l)); root.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', !!PLACE[S[at].lay] && S[at].pic === x.dataset.p));
      q('[data-del]').disabled = S.length < 2; q('[data-new]').disabled = S.length > 5;
      const ok = o.check(S, played), over = full(); todo(q('.ck-todo'), o.todo, ok); if (over) say('bad', T.ppFull); else if (ok.every(Boolean)) { if (!was) { was = true; say('good', o.done); } } else { was = false; if (q('.s-fb').classList.contains('bad')) say('info', T.ppStart); }
    }
    const pick = i => { sel = i; draw(); const e = now.querySelector(`[data-b="${i}"]`); if (e) e.focus({ preventScroll: true }); };
    now.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) { pick(+b.dataset.b); if (matchMedia('(pointer:fine)').matches) inp.focus({ preventScroll: true }); } });
    now.addEventListener('keydown', e => { const b = e.target.closest('[data-b]'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(+b.dataset.b); inp.focus({ preventScroll: true }); } });
    inp.addEventListener('input', () => { box().t = inp.value.replace(/^\s+/, ''); played = false; draw(true); });
    root.addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; box()[k] = +e.target.value; draw(); });
    root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.undo != null) return start(); if (d.go != null) return go(+d.go); if (d.play != null) { seen = 0; frame(); return dlg.showModal(); }
      if (d.s) { at = +d.s; sel = 0; draw(); const f = q(`[data-s="${at}"]`); if (f) f.focus({ preventScroll: true }); return; }
      if (d.p) { const s = S[at]; if (!PLACE[s.lay]) return say('bad', T.ppNoPic); s.pic = d.p; return draw(); }
      if (d.new != null) { S.splice(++at, 0, { lay: 1, box: LAY[1].map((l, i) => boxOf(1, i)) }); sel = 0; played = false; } else if (d.del != null) { S.splice(at, 1); at = Math.min(at, S.length - 1); sel = 0; }
      else if (d.l) { const s = S[at], n = +d.l, old = s.lay; s.lay = n; LAY[n].forEach((l, i) => { const b = s.box[i]; if (!b) s.box[i] = boxOf(n, i); else if (old !== n && b.al === (LAY[old][i] || l)[5]) b.al = l[5]; }); sel = Math.min(sel, LAY[n].length - 1); }
      else if (d.c) box().c = d.c; else if (d.a) box().al = d.a; draw(); });
    const frame = () => { dlg.querySelector('.big').innerHTML = slide(S[seen], T); dlg.querySelector('b').textContent = (seen + 1) + ' / ' + S.length; dlg.querySelector('[data-go="-1"]').disabled = !seen; if (seen === S.length - 1) played = true; };
    const go = n => { if (n && S[seen + n]) { seen += n; frame(); } else if (n >= 0) dlg.close(); };
    dlg.addEventListener('keydown', e => { const n = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key]; if (n) { e.preventDefault(); if (S[seen + n]) go(n); } }); dlg.addEventListener('close', () => draw());
    function start() { S = o.slides.map(s => ({ lay: s.lay, pic: s.pic, box: LAY[s.lay].map((l, i) => boxOf(s.lay, i, (s.box || [])[i])) })); at = 0; sel = 0; was = false; played = false; say('info', T.ppStart); draw(); } start();
  }

  /* ── a drawing program ── tap where a shape starts, then where it ends (or drag). o: { tools: ['line', 'circle', 'rect'], todo, check(lines, saved, shapes) → [true…] }
     lines: [[x, y, X, Y]] in blocks; shapes: [['line' | 'circle' | 'rect', x, y, X, Y]], a circle from its centre to its edge, a rectangle from corner to corner.
     The words of the tools: T.cdK = { circle: [name, how to start, how to end], … } */
  const U = 32, shape = ([k, x, y, X, Y], c, w) => { const at = `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`; return k === 'circle' ? `<circle cx="${x * U}" cy="${y * U}" r="${Math.hypot(X - x, Y - y) * U}" ${at}/>` : k === 'rect' ? `<rect x="${Math.min(x, X) * U}" y="${Math.min(y, Y) * U}" width="${Math.abs(X - x) * U}" height="${Math.abs(Y - y) * U}" ${at}/>` : `<path d="M${x * U} ${y * U}L${X * U} ${Y * U}" ${at}/>`; };
  const paper = (nx, ny) => { let g = ''; for (let x = 1; x < nx; x++) g += `M${x * U} 0V${ny * U}`; for (let y = 1; y < ny; y++) g += `M0 ${y * U}H${nx * U}`; return `<rect width="${nx * U}" height="${ny * U}" fill="#fbfdff"/><path d="${g}" stroke="#cfe0f2" stroke-width="1.5"/>`; };
  const plan = (list, nx, ny, aria) => `<svg viewBox="0 0 ${nx * U} ${ny * U}" role="img" aria-label="${aria}" data-ml-no-theme>${paper(nx, ny)}${list.map(s => shape(s, '#12305c', 5)).join('')}</svg>`;
  /* Which parts of the model are there? The drawing may stand anywhere on the grid, so the best place for the model is looked for. */
  function match(list, model) {
    const n = ([k, x, y, X, Y]) => k === 'circle' ? [k, x, y, Math.hypot(X - x, Y - y)] : k === 'rect' ? [k, Math.min(x, X), Math.min(y, Y), Math.abs(X - x), Math.abs(Y - y)] : (x < X || (x === X && y < Y)) ? [k, x, y, X - x, Y - y] : [k, X, Y, x - X, y - Y];
    const A = list.map(n), M = model.map(n), size = (a, m) => a[0] === m[0] && Math.abs(a[3] - m[3]) < .3 && (a[4] == null || a[4] === m[4]); let best = M.map(() => false), top = 0;
    A.forEach(a => M.forEach(m => { if (!size(a, m)) return; const dx = a[1] - m[1], dy = a[2] - m[2], ok = M.map(q => A.some(p => size(p, q) && p[1] - q[1] === dx && p[2] - q[2] === dy)), c = ok.filter(Boolean).length; if (c > top) { top = c; best = ok; } })); return best;
  }
  function cad(id, o, T) {
    const root = $(id), NX = 20, NY = 13, tools = o.tools || ['line'], K = k => (T.cdK || {})[k] || [T.cdLine, T.cdStart, T.cdTo]; let L = [], from = null, over = null, saved = '', was = false, tool = tools[0];
    root.className = 'ck-box ck-cad'; root.innerHTML = `<div class="ck-bar" role="toolbar" aria-label="${T.cdBar}"><button type="button" data-d="new">${T.cdNew}</button>${tools.map(k => `<button type="button" data-tool="${k}" aria-pressed="${k === tool}">${K(k)[0]}</button>`).join('')}<button type="button" data-d="undo">${T.cdUndo}</button><span class="ck-gap"></span><input class="ck-in" type="text" maxlength="24" value="${T.cdName}" aria-label="${T.cdFile}"><button type="button" data-d="save">${T.cdSave}</button></div>
      <svg viewBox="0 0 ${NX * U} ${NY * U}" tabindex="0" role="application" aria-label="${T.cdAria}" data-ml-no-theme></svg><div class="s-fb info" aria-live="polite"></div><ul class="ck-todo"></ul>`;
    const svg = root.querySelector('svg'), fb = root.querySelector('.s-fb'), name = root.querySelector('input'), say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; }; let cur = [4, 8];
    const at = e => { const r = svg.getBoundingClientRect(), k = (v, n) => Math.max(1, Math.min(n - 1, Math.round(v))); return [k((e.clientX - r.left) / r.width * NX, NX), k((e.clientY - r.top) / r.height * NY, NY)]; }, dot = (p, r, c) => `<circle cx="${p[0] * U}" cy="${p[1] * U}" r="${r}" fill="${c}"/>`;
    const size = (a, b) => tool === 'rect' ? T.cdBy(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) : T.cdLen(Math.hypot(b[0] - a[0], b[1] - a[1]));
    function draw() {
      const some = from && over && (over[0] !== from[0] || over[1] !== from[1]), t = some ? size(from, over) : '';
      svg.innerHTML = paper(NX, NY) + L.map(l => shape(l, '#12305c', 5)).join('') + (from ? (some ? shape([tool, ...from, ...over], '#d97706', 4) : '') + dot(from, 8, '#d97706') : '') + (over ? dot(over, 6, '#d97706') : '') + (some ? `<g transform="translate(${Math.min(NX * U - t.length * 10 - 16, over[0] * U + 14)} ${Math.max(30, over[1] * U - 12)})"><rect x="-4" y="-22" width="${t.length * 10 + 14}" height="30" rx="6" fill="#12305c"/><text x="3" y="0" font-size="18" font-weight="700" fill="#fff">${t}</text></g>` : '');
      const ok = o.check(L.filter(l => l[0] === 'line').map(l => l.slice(1)), saved, L); todo(root.querySelector('.ck-todo'), o.todo, ok); if (ok.every(Boolean)) { if (!was) { was = true; say('good', o.done || T.cdDone); } } else was = false;
    }
    function put(p) {
      if (!from) { from = p; say('info', K(tool)[2]); } else if (p[0] !== from[0] || p[1] !== from[1]) {
        const r = Math.hypot(p[0] - from[0], p[1] - from[1]);
        if (tool === 'rect' && (p[0] === from[0] || p[1] === from[1])) say('bad', T.cdFlat); else if (tool === 'circle' && (from[0] - r < 0 || from[1] - r < 0 || from[0] + r > NX || from[1] + r > NY)) say('bad', T.cdBig);
        else { const t = size(from, p); L.push([tool, ...from, ...p]); from = null; saved = ''; say('info', T.cdMade(t, tool)); }
      } draw(); }
    let down = null; svg.addEventListener('pointerdown', e => { e.preventDefault(); svg.focus({ preventScroll: true }); over = at(e); down = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); put(over); }); svg.addEventListener('pointermove', e => { over = at(e); draw(); });
    svg.addEventListener('pointerup', e => { over = at(e); if (down && from && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 14) put(over); down = null; if (e.pointerType !== 'mouse') over = null; draw(); }); svg.addEventListener('pointerleave', () => { if (!down) { over = null; draw(); } });
    svg.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { e.preventDefault(); cur = [Math.max(1, Math.min(NX - 1, cur[0] + m[0])), Math.max(1, Math.min(NY - 1, cur[1] + m[1]))]; over = cur; draw(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); over = cur; put(cur); } else if (e.key === 'Escape') { from = null; draw(); } });
    root.addEventListener('click', e => { const b = e.target.closest('button'), d = b && b.dataset.d; if (!b) return; if (b.dataset.tool) { tool = b.dataset.tool; from = null; root.querySelectorAll('[data-tool]').forEach(x => x.setAttribute('aria-pressed', x === b)); say('info', K(tool)[1]); }
      if (d === 'new') { L = []; from = null; saved = ''; name.value = T.cdName; say('info', K(tool)[1]); } if (d === 'undo') { if (from) from = null; else L.pop(); saved = ''; say('info', T.cdUndone); } if (d === 'save') { const n = name.value.trim(); if (!L.length) say('bad', T.cdEmpty); else if (n.length < 3 || n === T.cdName) { say('bad', T.cdBad); name.focus(); } else { saved = n; say('good', T.cdSaved(esc(n))); } } draw(); });
    say('info', K(tool)[1]); draw();
  }

  /* ── a small spreadsheet ── tap a cell, type in the bar, press Enter. A formula can add, subtract, multiply and divide cells and numbers; while a formula is being typed, a tap on a cell puts its name in.
     o: { cols, rows, cells: { A1: 'text' }, look: true for the toolbar, chart: { names: 'A2:A5', nums: 'B2:B5', title }, todo, check(s) → [true…], tell(ref, s) → a message or nothing }
     s: { raw(ref), val(ref), style(ref), refs('A2:B5') } */
  const LET = 'ABCDEFGH', span = r => { const [a, b = a] = r.split(':'), out = []; for (let y = +a.slice(1); y <= +b.slice(1); y++) for (let x = LET.indexOf(a[0]); x <= LET.indexOf(b[0]); x++) out.push(LET[x] + y); return out; };
  const plain = t => /^-?\d+([.,]\d+)?$/.test(t) ? +t.replace(',', '.') : null, show = v => typeof v === 'number' ? String(+v.toFixed(6)).replace('.', AF ? ',' : '.') : v;
  function work(cells, ref, seen = []) {
    const t = String((cells[ref] || {}).v == null ? '' : cells[ref].v).trim(); if (!t) return ''; if (t[0] !== '=') { const n = plain(t); return n == null ? t : n; }
    if (seen.includes(ref)) return '#REF!'; const m = t.slice(1).toUpperCase().replace(/[−–]/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, ''); if (!/^([A-H]\d+|\d+([.,]\d+)?)([+\-*/]([A-H]\d+|\d+([.,]\d+)?))*$/.test(m)) return '#NAME?';
    const bits = m.split(/([+\-*/])/), vals = []; for (let i = 0; i < bits.length; i += 2) { const n = plain(bits[i]), v = n == null ? work(cells, bits[i], [...seen, ref]) : n; if (typeof v === 'string' && v[0] === '#') return v; if (v !== '' && typeof v !== 'number') return '#VALUE!'; vals.push(v || 0); }
    const ops = bits.filter((_, i) => i % 2); for (let i = 0; i < ops.length;) if (ops[i] === '*' || ops[i] === '/') { if (ops[i] === '/' && !vals[i + 1]) return '#DIV/0!'; vals.splice(i, 2, ops[i] === '*' ? vals[i] * vals[i + 1] : vals[i] / vals[i + 1]); ops.splice(i, 1); } else i++;
    return ops.reduce((a, op, i) => op === '+' ? a + vals[i + 1] : a - vals[i + 1], vals[0]);
  }
  const FACE = [['Arial, Helvetica, sans-serif', 'Arial'], ['Georgia, "Times New Roman", serif', 'Georgia'], ['"Comic Sans MS", "Chelsea Market", cursive', 'Comic Sans']], INK = [['#111827', 'black', 'swart'], ['#c02626', 'red', 'rooi'], ['#1d4ed8', 'blue', 'blou'], ['#15803d', 'green', 'groen']];
  const cellCss = (s = {}) => [s.f ? 'font-family:' + FACE[s.f][0].replace(/"/g, '&quot;') : '', s.z ? `font-size:${s.z}px` : '', s.b ? 'font-weight:700' : '', s.c ? 'color:' + s.c : '', s.al ? 'text-align:' + s.al : ''].filter(Boolean).join(';');
  const cells0 = c => Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Array.isArray(v) ? { v: v[0], s: { ...v[1] } } : { v: String(v), s: {} }]));
  function sheetPic(given, cols, rows, hot = [], label = '') { // hot: the cells to mark; a heading is marked when its whole name is given, 'A' or '1'
    const c = cells0(given); let h = `<table role="img" aria-label="${label}"><tr><th></th>${[...LET.slice(0, cols)].map(l => `<th class="${hot.includes(l) ? 'hot' : ''}">${l}</th>`).join('')}</tr>`;
    for (let y = 1; y <= rows; y++) h += `<tr><th class="${hot.includes(String(y)) ? 'hot' : ''}">${y}</th>` + [...LET.slice(0, cols)].map(l => { const v = work(c, l + y), on = hot.includes(l + y); return `<td class="${typeof v === 'number' ? 'num ' : ''}${on ? 'on main' : hot.includes(l) || hot.includes(String(y)) ? 'on' : ''}${(c[l + y] || { s: {} }).s.bd ? ' bd' : ''}" style="${cellCss((c[l + y] || {}).s)}">${esc(show(v))}</td>`; }).join('') + '</tr>'; return `<div class="ck-sheet ck-shot" style="--n:${cols}" data-ml-no-theme>${h}</table></div>`;
  }
  function bars(names, nums, title, aria) {
    const vals = nums.map(v => typeof v === 'number' && v > 0 ? v : 0), top = Math.max(1, ...vals), step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000, 5000, 1e4, 1e5, 1e6].find(s => top / s <= 5) || top, max = Math.ceil(top / step) * step, w = 400 / names.length, Y = v => 200 - v / max * 150, COLS = ['#2f6fd0', '#d97706', '#15803d', '#a8328f', '#b3262e', '#0b7566'];
    let g = ''; for (let v = 0; v <= max; v += step) g += `<path d="M66 ${Y(v)}H480" stroke="#d5dae3" stroke-width="1.5"/><text x="58" y="${Y(v) + 6}" font-size="16" text-anchor="end" fill="#1f2937">${v}</text>`;
    return `<svg viewBox="0 0 490 236" role="img" aria-label="${aria}" font-family="Arial,sans-serif"><text x="270" y="26" font-size="19" font-weight="700" text-anchor="middle" fill="#111827">${title}</text>${g}${vals.map((v, i) => `<rect x="${72 + i * w + w * .15}" y="${Y(v)}" width="${w * .7}" height="${200 - Y(v)}" fill="${COLS[i % 6]}"/><text x="${72 + i * w + w / 2}" y="224" font-size="17" text-anchor="middle" fill="#111827">${esc(names[i])}</text>`).join('')}<path d="M66 50V200H480" stroke="#111827" stroke-width="2.5" fill="none"/></svg>`;
  }
  function sheet(id, o, T) {
    const root = $(id); let cells, sel, main, dirty = false, was = false;
    root.className = 'ck-box'; root.innerHTML = (o.look ? `<div class="ck-bar" role="toolbar" aria-label="${T.shBar}"><select data-k="f" aria-label="${T.shFont}">${FACE.map((f, i) => `<option value="${i}">${f[1]}</option>`).join('')}</select><select data-k="z" aria-label="${T.shSize}">${[14, 18, 22, 28].map(z => `<option>${z}</option>`).join('')}</select><button type="button" data-k="b" aria-label="${T.shB}" title="${T.shB}"><b>B</b></button><button type="button" data-k="bd">${T.shBd}</button><span class="ck-gap"></span>${INK.map(c => `<button type="button" class="dot" data-c="${c[0]}" aria-label="${c[AF ? 2 : 1]}" title="${c[AF ? 2 : 1]}"><i data-ml-no-theme style="background:${c[0]}"></i></button>`).join('')}<span class="ck-gap"></span>${[['left', 'M4 6h16M4 10h10M4 14h16M4 18h10', T.shL], ['center', 'M4 6h16M7 10h10M4 14h16M7 18h10', T.shC], ['right', 'M4 6h16M10 10h10M4 14h16M10 18h10', T.shR]].map(x => `<button type="button" data-a="${x[0]}" aria-label="${x[2]}" title="${x[2]}"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="${x[1]}"/></svg></button>`).join('')}</div>` : '') +
      `<form class="ck-fx"><b aria-hidden="true"></b><input class="ck-in" type="text" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${T.shType}"><button type="submit">Enter</button></form><div class="ck-sheet" style="--n:${o.cols}" data-ml-no-theme></div>${o.chart ? '<div class="ck-chart" data-ml-no-theme></div>' : ''}<ul class="ck-todo"></ul><div class="s-fb info" aria-live="polite"></div><div class="row"><button type="button" class="btn" data-new>${T.shNew}</button></div>`;
    const q = s => root.querySelector(s), box = q('.ck-sheet'), inp = q('.ck-in'), fb = q('.s-fb'), say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; }, all = LET[0] + '1:' + LET[o.cols - 1] + o.rows;
    const s = { raw: r => ((cells[r] || {}).v || '').trim(), val: r => work(cells, r), style: r => (cells[r] || {}).s || {}, refs: span }, cell = r => cells[r] = cells[r] || { v: '', s: {} };
    function draw(keep) {
      const hot = new Set(sel); let h = `<table role="grid" aria-label="${T.shAria}"><tr><th><button type="button" data-all="${all}" aria-label="${T.shAll}">◢</button></th>${[...LET.slice(0, o.cols)].map(l => `<th class="${l === main[0] ? 'hot' : ''}"><button type="button" data-all="${l}1:${l}${o.rows}" aria-label="${T.shCol(l)}">${l}</button></th>`).join('')}</tr>`;
      for (let y = 1; y <= o.rows; y++) h += `<tr><th class="${y === +main.slice(1) ? 'hot' : ''}"><button type="button" data-all="A${y}:${LET[o.cols - 1]}${y}" aria-label="${T.shRow(y)}">${y}</button></th>` + [...LET.slice(0, o.cols)].map(l => { const r = l + y, v = s.val(r), t = s.style(r), bad = typeof v === 'string' && /^#[A-Z/0]+[?!]$/.test(v); return `<td data-r="${r}" role="gridcell" tabindex="${r === main ? 0 : -1}" aria-label="${r}: ${esc(show(v)) || T.shEmpty}" class="${typeof v === 'number' ? 'num' : ''}${bad ? ' err' : ''}${t.bd ? ' bd' : ''}${hot.has(r) ? ' on' : ''}${r === main ? ' main' : ''}" style="${cellCss(t)}">${esc(show(v))}</td>`; }).join('') + '</tr>';
      const left = box.scrollLeft; box.innerHTML = h + '</table>'; box.scrollLeft = left; q('.ck-fx b').textContent = main; inp.setAttribute('aria-label', T.shCell(main)); if (!keep) { inp.value = (cells[main] || {}).v || ''; dirty = false; }
      const every = f => sel.every(r => f(s.style(r))); root.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k; if (b.tagName === 'SELECT') b.value = s.style(main)[k] || (k === 'f' ? 0 : 18); else b.setAttribute('aria-pressed', every(x => x[k])); }); root.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', every(x => (x.c || '#111827') === b.dataset.c))); root.querySelectorAll('[data-a]').forEach(b => b.setAttribute('aria-pressed', every(x => x.al === b.dataset.a)));
      if (o.chart) { const n = span(o.chart.names).map(r => show(s.val(r))), v = span(o.chart.nums).map(s.val); q('.ck-chart').innerHTML = bars(n, v, o.chart.title, o.chart.title + '. ' + n.map((x, i) => x + ': ' + (show(v[i]) || 0)).join(', ')); }
      const ok = o.check(s); todo(q('.ck-todo'), o.todo, ok); if (ok.every(Boolean) && !was) { was = true; say('good', o.done); } else if (!ok.every(Boolean)) was = false;
    }
    function commit() {
      if (!dirty) return; dirty = false; const t = inp.value.trim(); cell(main).v = t; const v = s.val(main);
      if (/^[A-H]\d+\s*[+\-−*/]/i.test(t)) say('bad', T.shEq); else if (v === '#REF!') say('bad', T.shSelf); else if (v === '#VALUE!') say('bad', T.shText); else if (v === '#NAME?') say('bad', T.shWhat); else { const m = o.tell && o.tell(main, s); say(m ? 'bad' : 'info', m || (t[0] === '=' && typeof v === 'number' ? T.shIs(main, esc(t), show(v)) : t ? T.shIn(main) : T.shStart)); }
    }
    const pick = (list, m) => { commit(); sel = list; main = m; draw(); }, step = (dx, dy) => { const x = Math.max(0, Math.min(o.cols - 1, LET.indexOf(main[0]) + dx)), y = Math.max(1, Math.min(o.rows, +main.slice(1) + dy)), r = LET[x] + y; pick([r], r); };
    box.addEventListener('pointerdown', e => { if (e.target.closest('td') && document.activeElement === inp && /[=+\-−*/]\s*$/.test(inp.value) && inp.value.trim()[0] === '=') e.preventDefault(); }); // the bar stays open while a formula picks its cells
    box.addEventListener('click', e => { const td = e.target.closest('td'), b = e.target.closest('[data-all]'); if (b) { const l = span(b.dataset.all); pick(l, l[0]); return; } if (!td) return; const r = td.dataset.r;
      if (dirty && inp.value.trim()[0] === '=' && /[=+\-−*/]\s*$/.test(inp.value) && r !== main) { inp.value += r; say('info', T.shAdd(r)); return; }
      const ty = e.pointerType || 'mouse'; pick([r], r); if (ty === 'mouse') { inp.focus({ preventScroll: true }); inp.select(); } else say('info', T.shTap(r)); });
    box.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!e.target.closest('td')) return; if (m) { e.preventDefault(); step(...m); const f = q('td.main'); if (f) f.focus({ preventScroll: true }); } else if (e.key === 'Enter' || (e.key.length === 1 && !e.ctrlKey && !e.metaKey)) { if (e.key.length === 1) { inp.value = ''; dirty = true; } else e.preventDefault(); inp.focus({ preventScroll: true }); } });
    inp.addEventListener('input', () => { dirty = true; }); inp.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); step(0, e.key === 'ArrowDown' ? 1 : -1); inp.select(); } if (e.key === 'Escape') { dirty = false; draw(); } });
    q('form').addEventListener('submit', e => { e.preventDefault(); const m = main; commit(); const y = Math.min(o.rows, +m.slice(1) + 1), r = m[0] + y; sel = [r]; main = r; draw(); if (document.activeElement === inp) inp.select(); });
    root.addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; commit(); sel.forEach(r => { cell(r).s[k] = +e.target.value; }); draw(); });
    root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.new != null) return start(); if (!(d.k || d.c || d.a)) return; commit(); if (d.k) { const on = !sel.every(r => s.style(r)[d.k]); sel.forEach(r => { cell(r).s[d.k] = on; }); } if (d.c) sel.forEach(r => { cell(r).s.c = d.c; }); if (d.a) sel.forEach(r => { cell(r).s.al = d.a; }); draw(); });
    function start() { cells = cells0(o.cells); main = o.at || 'A1'; sel = [main]; was = false; dirty = false; say('info', T.shStart); draw(); } start();
  }

  /* A small video editor. o: { clips: { key: { s: seconds, draw: t → the inside of an svg of 320 by 180, t from 0 to 1 } }, start: [keys], todo, done, check(list, played) → [true or false, …] }
     A clip in the film is { k, s, t }. The key 'title' is the title screen, with the text t. Playing goes 10 times faster than the real film. Words: T.vfN[key] and T.vf… */
  function film(id, o, T) {
    const root = $(id), MAX = 6; let L, sel, was, played, raf = 0, at = -1;
    root.className = 'ck-box ck-film'; root.innerHTML = `<div class="view" data-ml-no-theme></div><div class="ck-bar"><button type="button" class="play" data-play></button><span class="time" aria-live="off"></span></div>
      <b>${T.vfLine}</b><div class="ck-line2" role="group" aria-label="${T.vfLine}"></div>
      <div class="ck-bar"><button type="button" data-mv="-1">${T.vfLeft}</button><button type="button" data-mv="1">${T.vfRight}</button><button type="button" data-cut="-10">${T.vfShort}</button><button type="button" data-cut="10">${T.vfLong}</button><button type="button" data-del>${T.vfDel}</button></div>
      <label class="ck-lab"><span>${T.vfText}</span><input class="ck-in" type="text" maxlength="40" autocomplete="off"></label><div class="ck-bar add"></div>
      <ul class="ck-todo"></ul><div class="s-fb info" aria-live="polite"></div>`;
    const q = s => root.querySelector(s), say = (c, h) => { const f = q('.s-fb'); f.className = 's-fb ' + c; f.innerHTML = h; }, len = () => L.reduce((n, c) => n + c.s, 0), clock = n => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0');
    const title = t => { const w = (t || T.vfNo).split(' '), rows = ['']; w.forEach(x => { const r = rows[rows.length - 1]; if (r && (r + ' ' + x).length > 18) rows.push(x); else rows[rows.length - 1] = r ? r + ' ' + x : x; }); return `<rect width="320" height="180" fill="#12305c"/><rect y="150" width="320" height="8" fill="#ffd23f"/>` + rows.slice(0, 3).map((r, i) => `<text x="160" y="${(rows.length > 2 ? 50 : rows.length > 1 ? 68 : 86) + i * 36}" font-size="29" font-weight="800" text-anchor="middle" fill="${t ? '#fff' : '#b8c7e0'}" font-family="Arial">${esc(r)}</text>`).join(''); };
    const pic = (c, t) => `<svg viewBox="0 0 320 180" role="img" aria-label="${esc(T.vfN[c.k])}">${c.k === 'title' ? title(c.t) : o.clips[c.k].draw(t)}</svg>`;
    function draw(typing) {
      const c = L[sel]; q('.ck-line2').innerHTML = L.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === sel}">${pic(x, .5)}<span>${i + 1}. ${T.vfN[x.k]}</span><span>${clock(x.s)}</span></button>`).join(''); q('.view').innerHTML = c ? pic(c, .5) : '<svg viewBox="0 0 320 180"></svg>';
      q('.time').textContent = T.vfAll(clock(len())); q('[data-play]').textContent = T.vfPlay; q('[data-play]').disabled = !L.length;
      q('[data-mv="-1"]').disabled = !c || !sel; q('[data-mv="1"]').disabled = !c || sel === L.length - 1; q('[data-del]').disabled = !c; q('[data-cut="-10"]').disabled = !c || c.k === 'title' || c.s <= 10; q('[data-cut="10"]').disabled = !c || c.k === 'title' || c.s >= o.clips[c.k].s;
      q('.ck-lab').hidden = !c || c.k !== 'title'; q('.ck-lab').style.display = c && c.k === 'title' ? '' : 'none'; if (c && c.k === 'title' && !typing) q('.ck-in').value = c.t;
      const free = ['title', ...Object.keys(o.clips)].filter(k => !L.some(x => x.k === k)); q('.add').innerHTML = free.length ? `<span>${T.vfAdd}</span>` + free.map(k => `<button type="button" data-add="${k}">+ ${T.vfN[k]}</button>`).join('') : '';
      const ok = o.check(L, played); todo(q('.ck-todo'), o.todo, ok); if (ok.every(Boolean)) { if (!was) { was = true; say('good', o.done); } } else was = false;
    }
    const halt = () => { cancelAnimationFrame(raf); raf = 0; at = -1; };
    function play() {
      const list = L.map(c => ({ ...c })), all = len(); let t0 = 0; at = -1; q('[data-play]').textContent = T.vfStop; root.querySelectorAll('.ck-line2 button').forEach(b => b.setAttribute('aria-pressed', false));
      const f = now => { if (!root.isConnected) return; t0 = t0 || now; let t = (now - t0) / 100; const n = Math.min(all, t); let i = 0; while (i < list.length - 1 && t >= list[i].s) t -= list[i++].s;
        if (n >= all) { halt(); played = true; draw(); if (!was) say('info', T.vfSeen); return; }
        if (i !== at) { at = i; root.querySelectorAll('.ck-line2 button').forEach((b, k) => b.classList.toggle('now', k === i)); } q('.view').innerHTML = pic(list[i], Math.min(1, t / list[i].s)); q('.time').textContent = clock(n) + ' / ' + clock(all); raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
    }
    root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset, on = raf; if (on) halt(); if (d.play != null) return on ? draw() : (say('info', T.vfFast), play());
      const c = L[sel]; if (d.i) { sel = +d.i; draw(); const n = q(`[data-i="${sel}"]`); if (n) n.focus({ preventScroll: true }); return; }
      if (d.add) { if (L.length < MAX) { sel = L.push({ k: d.add, s: d.add === 'title' ? 5 : o.clips[d.add].s, t: '' }) - 1; say('info', d.add === 'title' ? T.vfTip : T.vfStart); } } else if (d.mv) { const n = sel + +d.mv; L.splice(sel, 1); L.splice(n, 0, c); sel = n; } else if (d.cut) c.s = Math.max(10, Math.min(o.clips[c.k].s, c.s + +d.cut)); else if (d.del != null) { L.splice(sel, 1); sel = Math.min(sel, L.length - 1); } else return;
      played = false; draw(); });
    q('.ck-in').addEventListener('input', e => { if (raf) halt(); L[sel].t = e.target.value.trim(); played = false; draw(true); });
    L = o.start.map(k => ({ k, s: o.clips[k].s, t: '' })); sel = 0; was = false; played = false; say('info', T.vfStart); draw();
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
  window.CK = { lab, stage, board, trial, route, where, squareAt, grid, mid, sq, arrowIn, top, prog, fig, editor, slides, slide, layPic, film, cad, plan, match, wires, sheet, sheetPic, bars, W, $, esc, AF, todo };
})();
