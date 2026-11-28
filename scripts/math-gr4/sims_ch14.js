// Grade 4 Math Magician, Chapter 14 sims (data handling and probability). Each sim is (L, root) => void and may only use window.G4.
// tallySVG, pictoSVG and barSVG are pure drawing helpers: gen_ch14.js uses them for figures and the sims get them as L.tally,
// L.picto and L.bar, so each must be self-contained.

/* Tally marks for n: groups of four strokes crossed by a fifth. h = height of a stroke. */
exports.tallySVG = function (n, h, style) {
  h = h || 34; let g = '', x = 4;
  for (let i = 0; i < n; i++) {
    const k = i % 5;
    if (k < 4) { g += '<line x1="' + (x + k * 9) + '" y1="3" x2="' + (x + k * 9) + '" y2="' + (h + 3) + '" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'; }
    else { g += '<line x1="' + (x - 4) + '" y1="' + (h - 2) + '" x2="' + (x + 31) + '" y2="8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'; x += 48; }
  }
  const w = Math.max(20, x + (n % 5 ? (n % 5) * 9 + 4 : -10));
  return '<svg viewBox="0 0 ' + w + ' ' + (h + 6) + '" ' + (style || 'style="height:' + (h + 6) + 'px;width:auto;vertical-align:middle"') + ' role="img" aria-label="' + n + '">' + g + '</svg>';
};

/* A pictograph: rows = [{ lab, n, img }], one sticker per item. o: { title, key, cell (picture size), edit (draw + / − targets) } */
exports.pictoSVG = function (rows, o) {
  o = o || {}; const c = o.cell || 40, lw = 108, max = Math.max(8, ...rows.map(r => r.n)), W = lw + max * c + 20, top = o.title ? 36 : 6;
  let g = o.title ? '<text x="' + (W / 2) + '" y="24" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor" font-family="sans-serif">' + o.title + '</text>' : '';
  rows.forEach((r, i) => {
    const y = top + i * (c + 10);
    g += '<rect x="2" y="' + y + '" width="' + (W - 4) + '" height="' + (c + 4) + '" rx="8" fill="rgba(148,163,184,' + (i % 2 ? '.05' : '.11') + ')"' + (o.edit ? ' data-row="' + i + '" style="cursor:pointer"' : '') + '/>';
    g += '<text x="10" y="' + (y + c / 2 + 8) + '" font-size="21" font-weight="800" fill="currentColor" font-family="sans-serif" pointer-events="none">' + r.lab + '</text>';
    for (let j = 0; j < r.n; j++) g += '<image href="/assets/stickers/' + r.img + '.webp" x="' + (lw + j * c) + '" y="' + (y + 2) + '" width="' + c + '" height="' + c + '" pointer-events="none"/>';
  });
  const H = top + rows.length * (c + 10) + (o.key ? 34 : 4);
  if (o.key) g += '<text x="10" y="' + (H - 10) + '" font-size="16" font-weight="700" fill="currentColor" font-family="sans-serif">' + o.key + '</text>';
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="display:block;width:100%;max-width:' + Math.min(560, W) + 'px;margin:12px auto" role="img" aria-hidden="true">' + g + '</svg>';
};

/* A bar graph with labelled axes. o: { title, xlab, ylab, max, step, min (axis start), set (array: draw learner bars),
   edit (clickable cells), colours }. Values are whole numbers. */
exports.barSVG = function (labs, vals, o) {
  o = o || {}; const min = o.min || 0, step = o.step || 1, max = o.max || Math.max(...vals), cw = 74, left = 70, top = o.title ? 40 : 14, ph = 230;
  const U = ph / (max - min), W = left + labs.length * cw + 14, H = top + ph + 66;
  const T = (x, y, s, z, a, extra) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="' + z + '" font-weight="800" fill="currentColor" font-family="sans-serif"' + (extra || '') + '>' + s + '</text>';
  let g = o.title ? T(W / 2, 24, o.title, 19) : '';
  for (let v = min; v <= max; v += step) { const y = top + ph - (v - min) * U; g += '<line x1="' + left + '" y1="' + y.toFixed(1) + '" x2="' + (W - 8) + '" y2="' + y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1" opacity=".45"/>' + T(left - 8, y + 6, v, 16, 'end'); }
  const C = o.colours || ['#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ef4444', '#14b8a6'];
  labs.forEach((l, i) => {
    const x = left + 10 + i * cw, v = o.set ? o.set[i] : vals[i];
    if (o.edit) for (let k = min + step; k <= max; k += step) { const y = top + ph - (k - min) * U; g += '<rect data-c="' + i + '" data-v="' + k + '" x="' + x + '" y="' + y.toFixed(1) + '" width="' + (cw - 20) + '" height="' + (step * U).toFixed(1) + '" fill="transparent" stroke="#64748b" stroke-dasharray="3 3" stroke-width="1" style="cursor:pointer"/>'; }
    if (v > min) g += '<rect x="' + x + '" y="' + (top + ph - (v - min) * U).toFixed(1) + '" width="' + (cw - 20) + '" height="' + ((v - min) * U).toFixed(1) + '" fill="' + C[i % C.length] + '" opacity=".85" pointer-events="none"/>';
    g += T(x + (cw - 20) / 2, top + ph + 22, l, 16);
  });
  g += '<line x1="' + left + '" y1="' + top + '" x2="' + left + '" y2="' + (top + ph) + '" stroke="currentColor" stroke-width="2.5"/><line x1="' + left + '" y1="' + (top + ph) + '" x2="' + (W - 8) + '" y2="' + (top + ph) + '" stroke="currentColor" stroke-width="2.5"/>';
  if (o.xlab) g += T(left + (W - left) / 2, top + ph + 52, o.xlab, 17);
  if (o.ylab) g += T(18, top + ph / 2, o.ylab, 17, 'middle', ' transform="rotate(-90 18 ' + (top + ph / 2) + ')"');
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="display:block;width:100%;max-width:' + Math.min(520, W * 1.2).toFixed(0) + 'px;margin:12px auto" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1401 Tally counter: animals come to the waterhole one at a time; tally each one, then write the totals. */
exports.s1401 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage'), tb = q(root, 'table');
  const KINDS = ['zebra', 'elephant', 'giraffe', 'lion'];
  let seq = [], i = 0, cnt = [0, 0, 0, 0], phase = 'tally';
  function table() {
    tb.innerHTML = '<tr><th>' + L.animal + '</th><th>' + L.tallyW + '</th><th>' + L.total + '</th></tr>' + KINDS.map((k, j) => '<tr><td style="font-size:18px;text-align:left">' + L.names[k] + '</td><td style="text-align:left;min-width:120px">' + L.tally(cnt[j]) + '</td><td>' + (phase === 'tally' ? '' : '<input class="g4-input" data-k="t' + j + '" inputmode="numeric" style="width:70px;text-align:center" aria-label="' + L.names[k] + '">') + '</td></tr>').join('');
  }
  function show() {
    if (phase === 'tally') st.innerHTML = '<div style="text-align:center"><img src="/assets/stickers/' + seq[i] + '.webp" alt="' + L.names[seq[i]] + '" style="width:150px;height:150px;object-fit:contain"><div style="font-weight:800;font-size:18px">' + L.left(seq.length - i) + '</div></div>';
    else st.innerHTML = '<div style="text-align:center;font-weight:800;font-size:19px;padding:20px 8px">' + L.allIn + '</div>';
    q(root, 'pick').style.display = phase === 'tally' ? '' : 'none'; q(root, 'check').style.display = phase === 'tally' ? 'none' : '';
    table();
  }
  function fresh() {
    seq = Array.from({ length: rnd(12, 18) }, () => KINDS[rnd(0, 3)]); i = 0; cnt = [0, 0, 0, 0]; phase = 'tally';
    out.className = 'g4-out'; out.innerHTML = L.ask; show();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'new') return fresh();
    if (k && k.indexOf('a-') === 0 && phase === 'tally') {
      const pick = k.slice(2);
      if (pick !== seq[i]) { out.className = 'g4-out bad'; out.innerHTML = L.oops(L.names[seq[i]]); return; }
      cnt[KINDS.indexOf(pick)]++; i++;
      if (i >= seq.length) { phase = 'total'; out.className = 'g4-out'; out.innerHTML = L.nowTotal; }
      else { out.className = 'g4-out'; out.innerHTML = L.ask; }
      show(); return;
    }
    if (k === 'check' && phase === 'total') {
      const wrong = KINDS.map((a, j) => num(q(root, 't' + j).value) === cnt[j] ? '' : L.names[a]).filter(Boolean);
      KINDS.forEach((a, j) => { q(root, 't' + j).style.borderColor = num(q(root, 't' + j).value) === cnt[j] ? '#22c55e' : '#f43f5e'; });
      const most = KINDS[cnt.indexOf(Math.max(...cnt))];
      out.className = 'g4-out ' + (wrong.length ? 'bad' : 'good');
      out.innerHTML = wrong.length ? L.no(wrong.join(', ')) : L.yes(seq.length, L.names[most], Math.max(...cnt));
    }
  });
  fresh();
};

/* 1402 Pictograph builder: draw one picture for each learner in the table. Tap a row to add a picture; − removes one. */
exports.s1402 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage'), tb = q(root, 'table');
  let rows = [], want = [], have = [], sel = 0;
  function draw() {
    tb.innerHTML = '<tr>' + rows.map(r => '<th>' + r.lab + '</th>').join('') + '</tr><tr>' + want.map(v => '<td>' + v + '</td>').join('') + '</tr>';
    st.innerHTML = L.picto(rows.map((r, i) => ({ lab: r.lab, n: have[i], img: r.img })), { title: L.title, key: L.key, cell: 40, edit: true });
    q(root, 'rows').innerHTML = rows.map((r, i) => '<button class="g4-btn ghost" data-sel="' + i + '" aria-pressed="' + (i === sel) + '">' + r.lab + '</button>').join('');
  }
  function fresh() {
    rows = shuffle(L.pets.slice()).slice(0, 4); want = rows.map(() => rnd(1, 8)); have = rows.map(() => 0); sel = 0;
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const r = e.target.closest('[data-row]');
    if (r) { const i = +r.getAttribute('data-row'); if (have[i] < 10) have[i]++; sel = i; out.className = 'g4-out'; out.innerHTML = L.ask; draw(); return; }
    const s = e.target.closest('[data-sel]');
    if (s) { sel = +s.getAttribute('data-sel'); draw(); return; }
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'new') fresh();
    else if (k === 'add') { if (have[sel] < 10) have[sel]++; draw(); }
    else if (k === 'sub') { if (have[sel] > 0) have[sel]--; draw(); }
    else if (k === 'check') {
      const bad = rows.map((x, i) => have[i] === want[i] ? '' : x.lab).filter(Boolean);
      out.className = 'g4-out ' + (bad.length ? 'bad' : 'good');
      out.innerHTML = bad.length ? L.no(bad.join(', ')) : L.yes(want.reduce((a, b) => a + b, 0));
    }
  });
  fresh();
};

/* 1403 Bar graph builder: tap the grid to make each bar as tall as the number in the table. */
exports.s1403 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage'), tb = q(root, 'table');
  let labs = [], want = [], have = [], ds = null, step = 1, max = 10;
  function draw() {
    tb.innerHTML = '<tr><th>' + ds.what + '</th>' + labs.map(l => '<th style="padding:2px 3px">' + l + '</th>').join('') + '</tr><tr><td style="font-size:15px;min-width:0;padding:4px">' + L.numW + '</td>' + want.map(v => '<td style="font-size:22px;min-width:0;padding:4px 8px">' + v + '</td>').join('') + '</tr>';
    st.innerHTML = L.bar(labs, want, { title: ds.title, xlab: ds.what, ylab: L.numW, max: max, step: step, set: have, edit: true });
  }
  function fresh() {
    ds = L.sets[rnd(0, L.sets.length - 1)]; labs = ds.labs.slice(0, 4);
    step = rnd(0, 2) === 0 ? 2 : 1; max = step === 2 ? 16 : 10;
    want = labs.map(() => step * rnd(1, max / step)); have = labs.map(() => 0);
    out.className = 'g4-out'; out.innerHTML = step === 2 ? L.askStep : L.ask; draw();
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('[data-c]');
    if (c) { const i = +c.getAttribute('data-c'), v = +c.getAttribute('data-v'); have[i] = have[i] === v ? v - step : v; out.className = 'g4-out'; out.innerHTML = step === 2 ? L.askStep : L.ask; draw(); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') fresh();
    else if (b.dataset.k === 'check') {
      const bad = labs.map((l, i) => have[i] === want[i] ? '' : l + ' (' + have[i] + ' → ' + want[i] + ')').filter(Boolean);
      const top = labs[want.indexOf(Math.max(...want))];
      out.className = 'g4-out ' + (bad.length ? 'bad' : 'good');
      out.innerHTML = bad.length ? L.no(bad.join(', ')) : L.yes(top);
    }
  });
  fresh();
};

/* 1404 Chance sorter: is each event certain, impossible or uncertain? */
exports.s1404 = function (L, root) {
  const { q, shuffle } = window.G4;
  const out = q(root, 'out'), card = q(root, 'card');
  let deck = [], cur = null, score = 0, seen = 0, done = false;
  function next() {
    if (!deck.length) { card.innerHTML = L.score(score, seen); out.className = 'g4-out'; out.innerHTML = L.end; done = true; return; }
    cur = deck.pop(); done = false; card.innerHTML = '“' + cur.t + '”';
  }
  function fresh() { deck = shuffle(L.events.slice()).slice(0, 8); score = 0; seen = 0; out.className = 'g4-out'; out.innerHTML = L.ask; next(); }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'new') return fresh();
    if (k === 'next') { out.className = 'g4-out'; out.innerHTML = L.ask; return next(); }
    if (['c', 'i', 'u'].includes(k) && cur && !done) {
      done = true; seen++; const ok = k === cur.c; if (ok) score++;
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = (ok ? L.right : L.wrong(L.word[cur.c])) + ' ' + cur.w;
    }
  });
  fresh();
};
