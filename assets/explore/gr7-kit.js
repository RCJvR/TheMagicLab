/* The Magic Lab — shared sims for the Grade 7 Natural Sciences lessons (scripts/science-gr7).
 *   G7.sort(id, { deck, bins, n, two, ask, end, tip }, T)   sort cards into bins
 *       deck: [{ p, n, c, k, w }]  p = sticker name, SVG markup or a list of these; c = clue; k = bin; w = why
 *       bins: [[key, label, 'green'|'blue'|'yellow'|'pink']]   n = how many cards to deal (an even spread over the bins)
 *   G7.cases(id, { cases, end, tip }, T)                    one question at a time: [{ p, q, o: [..], a, w }]
 *   T supplies next, again, right, notQuite. end(points, total) returns the closing line.
 *   G7.pic(p) -> markup, G7.mix(list) -> shuffled copy, G7.tap(el, fn) -> click + Enter/Space
 */
(function () {
  'use strict';
  const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const pic = p => !p ? '' : Array.isArray(p) ? p.map(pic).join('') : p[0] === '<' ? p : window.MLSticker.img(p);
  const tap = (el, fn) => { el.addEventListener('click', fn); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); };
  const css = document.createElement('style');
  css.textContent = '.g7-sort .sortcard{justify-content:center;min-height:210px}.g7-sort .e{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}.g7-sort .e svg{width:120px;height:120px}'
    + '.g7-sort .clue{font-size:17px;line-height:1.45;text-align:center;color:rgba(226,232,240,.85);max-width:34ch}.g7-sort .bins{grid-template-columns:1fr 1fr}.g7-sort .bins.odd .bin:last-child{grid-column:1/-1}'
    + '.g7-opts{display:flex;flex-direction:column;gap:8px}.g7-opts button{font-family:var(--fd);font-weight:800;font-size:17px;line-height:1.35;text-align:left;border-radius:12px;padding:11px 14px;cursor:pointer;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.14);color:#e3e8ef}'
    + '.g7-opts button:disabled{cursor:default;opacity:.6}.g7-opts button.right{outline:3px solid #4ade80;opacity:1}.g7-opts button.wrong{outline:3px solid #fb7185;opacity:1}.hot{cursor:pointer;outline:none}';
  document.head.appendChild(css);

  function frame(id, controls) {
    const root = document.getElementById(id);
    root.className = 'g7-sort'; root.style.cssText = 'display:flex;flex-direction:column;gap:16px';
    root.innerHTML = '<div class="progress"><i></i></div><div class="lab"><div class="stage"><div class="sortcard"></div></div><div class="controls">' + controls
      + '<div class="row"><span class="score"></span><button class="btn ghost" type="button"></button></div></div></div><div class="s-fb info" aria-live="polite"></div>';
    const q = s => root.querySelector(s);
    return { prog: q('.progress i'), card: q('.sortcard'), score: q('.score'), next: q('.btn'), say: (c, h) => { const f = q('.s-fb'); f.className = 's-fb ' + c; f.innerHTML = h; }, q, root };
  }
  const endCard = (f, o, T, pts, n) => { f.card.innerHTML = '<div class="end-card"><span>' + o.end(pts, n) + '</span></div>'; f.next.textContent = T.again; f.next.disabled = false; f.prog.style.width = '100%'; f.score.textContent = pts + ' / ' + n; f.say('info', o.tip); };

  function sort(id, o, T) {
    const f = frame(id, '<div class="bins' + (o.bins.length % 2 ? ' odd' : '') + '">' + o.bins.map(b => '<button class="bin k-' + b[2] + '" type="button" data-v="' + b[0] + '">' + b[1] + '</button>').join('') + '</div>');
    const bins = [...f.root.querySelectorAll('.bin')];
    let deck = [], i = 0, pts = 0, locked = false;
    function deal() {
      const by = o.bins.map(b => mix(o.deck.filter(d => d.k === b[0]))), n = o.n || o.deck.length, out = [];
      while (out.length < n && by.some(l => l.length)) by.forEach(l => { if (l.length && out.length < n) out.push(l.pop()); });
      return mix(out);
    }
    function show() {
      locked = false; bins.forEach(b => { b.disabled = i >= deck.length; b.classList.remove('right', 'wrong'); });
      if (i >= deck.length) return endCard(f, o, T, pts, deck.length);
      const d = deck[i];
      f.card.innerHTML = (d.p ? '<span class="e" aria-hidden="true">' + pic(d.p) + '</span>' : '') + (d.n ? '<span class="n">' + d.n + '</span>' : '') + (d.c ? '<span class="clue">' + d.c + '</span>' : '');
      f.next.textContent = T.next; f.next.disabled = true; f.prog.style.width = (i / deck.length * 100) + '%'; f.score.textContent = pts + ' / ' + i; f.say('info', o.ask);
    }
    bins.forEach(b => b.addEventListener('click', () => {
      if (locked || i >= deck.length) return; locked = true;
      const d = deck[i], ok = b.dataset.v === d.k; if (ok) pts++;
      bins.forEach(x => { x.disabled = true; if (x.dataset.v === d.k) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      f.say(ok ? 'good' : 'bad', '<b>' + (ok ? T.right : T.notQuite) + '</b> ' + d.w); f.score.textContent = pts + ' / ' + (i + 1); f.next.disabled = false;
    }));
    const start = () => { deck = deal(); i = 0; pts = 0; show(); };
    f.next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
    start();
  }

  function cases(id, o, T) {
    const f = frame(id, '<div class="g7-opts"></div>'), box = f.q('.g7-opts'), n = o.cases.length;
    let i = 0, pts = 0;
    function show() {
      if (i >= n) { box.innerHTML = ''; return endCard(f, o, T, pts, n); }
      const c = o.cases[i];
      f.card.innerHTML = (c.p ? '<span class="e" aria-hidden="true">' + pic(c.p) + '</span>' : '') + '<span class="clue" style="font-size:19px;font-weight:700;color:#f2f5f9">' + c.q + '</span>';
      f.next.textContent = T.next; f.next.disabled = true; f.prog.style.width = (i / n * 100) + '%'; f.score.textContent = pts + ' / ' + i; f.say('info', o.ask);
      box.innerHTML = c.o.map((t, k) => '<button type="button" data-v="' + k + '">' + t + '</button>').join('');
      const bs = [...box.children];
      bs.forEach(b => b.addEventListener('click', () => {
        const ok = +b.dataset.v === c.a; if (ok) pts++;
        bs.forEach((x, k) => { x.disabled = true; if (k === c.a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        f.say(ok ? 'good' : 'bad', '<b>' + (ok ? T.right : T.notQuite) + '</b> ' + c.w); f.score.textContent = pts + ' / ' + (i + 1); f.next.disabled = false;
      }));
    }
    f.next.addEventListener('click', () => { if (i >= n) { i = 0; pts = 0; } else i++; show(); });
    show();
  }
  window.G7 = { sort, cases, pic, mix, tap };
})();
