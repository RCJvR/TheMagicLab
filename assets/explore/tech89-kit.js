/* The Magic Lab — shared sims for the Grade 8 and 9 Technology lessons (scripts/tech-gr8, scripts/tech-gr9). Loads after gr7-kit.js (G7) and tech7-kit.js (TK).
 * It has the same names as the larger /assets/explore/coro-kit.js, so that scripts/coro-gr4/pair.js can write lessons for both, without its coding stage.
 *   CK.rig(id, { v: what is chosen at the start, rows: [[key, label, [[value, name]…]]…], pic(v) → svg, say(v) → ['good' | 'bad' | 'info', words], todo: [goals], ok(v, seen) → [true…], done })
 *   CK.quiz(id, o, T, pics), CK.sorter(id, o, T), CK.steps(id, o, T)      the usual sims, with the words of pair.js
 *   CK.fig({ name: () => svg }), CK.cards(list, aria), CK.flow(list, aria)   pictures in the lesson text
 *   CK.res, lamp, cell, sw, buzz, wire                                    parts of a circuit diagram, in dark ink on a light ground
 *   CK.pic(w, h, label, body)                                             a light picture with room for dark ink
 */
(function () {
  'use strict';
  const AF = document.documentElement.lang === 'af', W = (en, af) => AF ? af : en, $ = id => document.getElementById(id), { dot } = window.TK;
  const css = document.createElement('style'); css.setAttribute('data-ml-no-theme', '');
  css.textContent = `
.ck-box{display:flex;flex-direction:column;gap:14px}.ck-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ck-bar>b{flex:0 0 150px;font-size:18px;line-height:1.3}
.ck-bar button{font:700 17px/1.25 var(--fd,sans-serif);min-height:44px;min-width:44px;border:0;border-radius:10px;background:#343848;color:#f4f1e8;padding:6px 12px;cursor:pointer;text-align:left}.ck-bar button:hover{background:#454a5e}.ck-bar button[aria-pressed=true]{background:#ffd23f;color:#14151c}.ck-bar button:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}
[data-theme=light] .ck-bar button{background:#e0d6bd;color:#14151c}[data-theme=light] .ck-bar button:hover{background:#d2c6a6}[data-theme=light] .ck-bar button[aria-pressed=true]{background:#14151c;color:#fdf8ec}
.ck-todo{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:18px;line-height:1.4}.ck-todo li{display:flex;gap:10px}.ck-todo b{flex:0 0 1.3em;height:1.3em;border:2px solid currentColor;border-radius:5px;display:grid;place-items:center;font-size:.85em;margin-top:.1em}.ck-todo li.ok{color:#86efac}[data-theme=light] .ck-todo li.ok{color:#14612d}
.ck-svg{display:block;width:100%;margin:0 auto;border-radius:12px}.g7-sort .e:has(>svg[data-wide]){width:100%}.g7-sort .e>svg[data-wide]{height:auto!important;width:100%!important}
.ck-flow{display:flex;gap:8px;align-items:center;background:#eef3f8;border-radius:12px;padding:12px}.ck-flow>div{flex:1 1 0;min-width:0;border:2px solid #334155;border-radius:12px;padding:12px 6px;text-align:center;font:400 16px/1.25 Arial,sans-serif;color:#1f2937}.ck-flow b{display:block;font-size:18px;color:#111827}.ck-flow>svg{flex:none;width:30px!important;height:24px!important}
@media(max-width:620px){.ck-flow{flex-direction:column;align-items:stretch;gap:4px}.ck-flow>div{flex:none}.ck-flow>svg{align-self:center;transform:rotate(90deg)}.ck-bar>b{flex-basis:100%}}
`;
  document.head.appendChild(css);

  const todo = (el, list, ok) => { el.innerHTML = list.map((t, i) => `<li class="${ok[i] ? 'ok' : ''}"><b aria-hidden="true">${ok[i] ? '✓' : ''}</b><span>${t}<span class="vh-t">${ok[i] ? ': ' + W('done', 'klaar') : ''}</span></span></li>`).join(''); };
  function rig(id, o) {
    const root = $(id), v = Object.assign({}, o.v), seen = new Set(), had = o.todo.map(() => false), q = s => root.querySelector(s); root.className = 'ck-box';
    root.innerHTML = `<div class="pic" data-ml-no-theme></div>${o.rows.map(([k, l, list]) => `<div class="ck-bar" role="group" aria-label="${l}" data-r="${k}"><b>${l}</b>${list.map(([x, n]) => `<button type="button" data-v="${x}">${n}</button>`).join('')}</div>`).join('')}<div class="s-fb info" aria-live="polite"></div><ul class="ck-todo"></ul>`;
    const draw = () => {
      const [c, t] = o.say(v, seen); o.ok(v, seen).forEach((x, i) => { had[i] = had[i] || x; });
      q('.pic').innerHTML = o.pic(v); root.querySelectorAll('[data-r] button').forEach(b => b.setAttribute('aria-pressed', String(v[b.parentNode.dataset.r]) === b.dataset.v));
      q('.s-fb').className = 's-fb ' + c; q('.s-fb').innerHTML = t + (had.every(Boolean) ? ` <b>${o.done}</b>` : ''); todo(q('.ck-todo'), o.todo, had);
    };
    root.addEventListener('click', e => { const b = e.target.closest('button[data-v]'); if (!b) return; v[b.parentNode.dataset.r] = b.dataset.v; draw(); }); draw();
  }

  const scored = e => e || ((p, n) => p === n ? W('Everything right!', 'Alles reg!') : W(p + ' of ' + n + ' right. Play again and beat your score.', p + ' van ' + n + ' reg. Speel weer en klop jou telling.'));
  const sorter = (id, o, T) => window.G7.sort(id, { deck: o.d.map(d => ({ n: d[0], k: d[1], w: d[2], c: d[3], p: d[4] })), bins: o.b, n: o.n, ask: o.ask, end: scored(o.end), tip: o.tip }, T);
  const quiz = (id, o, T, pics = []) => window.G7.cases(id, { cases: o.c.map((c, i) => ({ q: c[0], o: c[1], a: c[2], w: c[3], p: pics[i] })), ask: o.ask, end: scored(o.end), tip: o.tip }, T);
  const steps = (id, o, T) => window.TK.order(id, { steps: o.s, ask: o.ask, not: o.not || W('Which step has to come before this one?', 'Watter stap moet voor hierdie een kom?'), end: m => m ? W('<b>In order!</b> Extra tries: ' + m + '.', '<b>In die regte volgorde!</b> Ekstra probeerslae: ' + m + '.') : W('<b>In order, without one mistake!</b>', '<b>In die regte volgorde, sonder een fout!</b>') }, T);

  const fig = own => document.querySelectorAll('[data-fig]').forEach(e => { if (own[e.dataset.fig]) e.innerHTML = own[e.dataset.fig](); });
  const cards = (list, aria) => `<div role="img" aria-label="${aria}" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;background:#e8f1f8;border-radius:12px;padding:12px">${list.map(([p, a, b]) => `<div style="background:#fff;color:#111827;border-radius:10px;padding:12px 8px;text-align:center;font-family:Arial,sans-serif;line-height:1.25"><img src="/assets/stickers/${p}@2x.webp" alt="" width="76" height="76" loading="lazy" style="display:block;margin:0 auto 6px;object-fit:contain"><b style="font-size:18px;display:block;color:#111827">${a}</b>${b ? `<span style="font-size:16px;color:#1f2937;display:block;margin-top:3px">${b}</span>` : ''}</div>`).join('')}</div>`;
  const flow = (list, aria) => `<div class="ck-flow" role="img" aria-label="${aria}">${list.map(([a, b, c], i) => `${i ? '<svg viewBox="0 0 30 24" width="30" height="24" aria-hidden="true"><path d="M3 12h22m-9 -9l10 9l-10 9" stroke="#334155" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}<div style="background:${c || '#fff'}"><b>${a}</b>${b ? `<span>${b}</span>` : ''}</div>`).join('')}</div>`;

  const INK = '#1b2433', word = (x, y, t, z = 20, c = INK, a = 'middle') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${z}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial,sans-serif">${t}</text>`;
  const put = (n, x, y, w) => `<image href="/assets/stickers/${n}@2x.webp" x="${x}" y="${y}" width="${w}" height="${w}"/>`;
  const pic = (w, h, label, body, max = w * 1.35) => `<svg data-wide class="ck-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${Math.round(max)}px"><rect width="${w}" height="${h}" rx="12" fill="#eef3f8"/>${body}</svg>`;
  /* Circuit symbols. x, y is the middle of the part; the wire ends are 30 to the left and the right. up: the part stands upright */
  const wire = (d, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const turn = (x, y, up, s) => `<g transform="translate(${x} ${y})${up ? ' rotate(90)' : ''}">${s}</g>`;
  const res = (x, y, up) => turn(x, y, up, wire('M-30 0H-20M20 0H30') + `<rect x="-20" y="-9" width="40" height="18" fill="#fff" stroke="${INK}" stroke-width="3.5"/>`);
  const lamp = (x, y, lit = 0, up) => (lit ? dot(x, y, 20 + lit * 14, `rgba(255,190,30,${(.15 + lit * .3).toFixed(2)})`) : '') + turn(x, y, up, wire('M-30 0H-18M18 0H30') + `<circle r="18" fill="${lit ? '#ffe27a' : '#fff'}" stroke="${INK}" stroke-width="3.5"/>` + wire('M-12.7 -12.7L12.7 12.7M12.7 -12.7L-12.7 12.7'));
  const cell = (x, y, n = 1, up) => turn(x, y, up, wire(`M-30 0H${-n * 10 + 5}M${n * 10 - 5} 0H30`) + Array.from({ length: n }, (_, i) => `<path d="M${-n * 10 + 5 + i * 20} -18V18" stroke="${INK}" stroke-width="3"/><path d="M${-n * 10 + 15 + i * 20} -9V9" stroke="${INK}" stroke-width="7"/>` + (i < n - 1 ? wire(`M${-n * 10 + 15 + i * 20} 0h10`) : '')).join(''));
  const sw = (x, y, on, name = '') => wire(`M${x - 30} ${y}H${x - 20}M${x + 20} ${y}H${x + 30}`) + wire(`M${x - 20} ${y}L${x + (on ? 20 : 15)} ${y - (on ? 0 : 20)}`, on ? '#b45309' : INK) + dot(x - 20, y, 4.5, INK) + dot(x + 20, y, 4.5, INK) + (name ? word(x, y + 26, name, 18) : '');
  const buzz = (x, y, on) => wire(`M${x - 30} ${y}H${x - 13}V${y - 4}M${x + 30} ${y}H${x + 13}V${y - 4}`) + `<path d="M${x - 22} ${y - 4}A22 22 0 0 1 ${x + 22} ${y - 4}Z" fill="${on ? '#ffe27a' : '#fff'}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>` + (on ? wire(`M${x - 24} ${y - 28}q-8 -6 -6 -16M${x + 24} ${y - 28}q8 -6 6 -16M${x} ${y - 36}v-12`, '#b3261e') : '');
  window.CK = { rig, quiz, sorter, steps, fig, cards, flow, word, put, pic, wire, res, lamp, cell, sw, buzz, W, AF, $, todo, INK };
})();
