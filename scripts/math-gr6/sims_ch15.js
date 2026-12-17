// Grade 6 Math Magician, Chapters 15-18: one shared sim engine, plus the measuring figures of Chapter 15.
// Figures use currentColor lines only, so "orange", "blue" and "red" keep their colours in light mode.

/* The engine. L.gen(rnd) makes the data d (language free); d.w = the right answers in hundredths, one for each [data-i] box.
   L.show(d, L) returns the HTML, L.err(i, d, L) explains box i, L.ok(d, L) praises. Typed numbers may use a comma or a point, R, % or a unit. */
exports.multi = function (L, root) {
  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';
  const rd = s => { s = String(s).replace(/[\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\d+\.?\d*|\.\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };
  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }
  function check() {
    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });
    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
/* One labelled answer row. */
exports.inp = (i, t, u, w) => '<label class="g4-row" style="font-size:18px;margin:5px 0;gap:8px"><span style="flex:1 1 auto;max-width:250px">' + t + '</span><span style="white-space:nowrap"><input class="g4-input" data-i="' + i + '" inputmode="decimal" style="width:' + (w || 92) + 'px;padding:8px 4px;text-align:center"> ' + (u || '') + '</span></label>';

/* Ruler 0-8 cm with millimetre marks; a strip from s to e (both in mm). */
exports.ruler = function (s, e, w) {
  const X = v => 8 + v * 4.8; let g = '<rect x="' + X(s) + '" y="8" width="' + (e - s) * 4.8 + '" height="24" fill="#f59e0b" stroke="currentColor" stroke-width="2"/><line x1="' + X(e) + '" y1="8" x2="' + X(e) + '" y2="44" stroke="currentColor" stroke-dasharray="3 3"/><line x1="' + X(s) + '" y1="8" x2="' + X(s) + '" y2="44" stroke="currentColor" stroke-dasharray="3 3"/><rect x="2" y="44" width="396" height="66" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>';
  for (let v = 0; v <= 80; v++) g += '<line x1="' + X(v).toFixed(1) + '" y1="44" x2="' + X(v).toFixed(1) + '" y2="' + (v % 10 === 0 ? 72 : v % 5 === 0 ? 64 : 56) + '" stroke="currentColor" stroke-width="' + (v % 5 ? 1.2 : 2.2) + '"/>' + (v % 10 === 0 ? '<text x="' + Math.max(12, Math.min(388, X(v))).toFixed(1) + '" y="94" font-size="20" font-weight="700" text-anchor="middle" fill="currentColor">' + v / 10 + '</text>' : '');
  return '<svg viewBox="0 0 400 130" style="width:100%;max-width:' + (w || 440) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '<text x="392" y="126" font-size="15" text-anchor="end" fill="currentColor">cm</text></svg>';
};
/* Kitchen scale: v, max and big in grams; every numbered part is cut into `parts` small spaces. */
exports.dial = function (v, max, big, parts, w) {
  const P = (x, r) => { const a = (-225 + 270 * x / max) * Math.PI / 180; return [(150 + r * Math.cos(a)).toFixed(1), (148 + r * Math.sin(a)).toFixed(1)]; }, ln = (a, b, k, c) => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + c + '" stroke-width="' + k + '" stroke-linecap="round"/>', st = big / parts; let g = '<circle cx="150" cy="148" r="138" fill="none" stroke="currentColor" stroke-width="4"/>';
  for (let i = 0; i <= Math.round(max / st); i++) { const x = i * st, B = i % parts === 0; g += ln(P(x, 128), P(x, B ? 104 : 114), B ? 3.5 : 2, 'currentColor'); if (B) { const p = P(x, 84); g += '<text x="' + p[0] + '" y="' + (+p[1] + 6) + '" font-size="17" font-weight="700" text-anchor="middle" fill="currentColor">' + (max > 1000 ? String(x / 1000).replace('.', ',') : x === 1000 ? '1 000' : x) + '</text>'; } }
  return '<svg viewBox="0 0 300 292" style="width:' + (w || 250) + 'px;max-width:100%;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '<text x="150" y="216" font-size="22" font-weight="800" text-anchor="middle" fill="currentColor">' + (max > 1000 ? 'kg' : 'g') + '</text>' + ln(['150', '148'], P(v, 118), 5, '#ef4444') + '<circle cx="150" cy="148" r="9" fill="#ef4444"/></svg>';
};
/* Measuring jug, same numbers as the dial but in millilitres. */
exports.jug = function (v, max, big, parts, w) {
  const y = x => 280 - x / max * 240, st = big / parts; let g = '<rect x="42" y="' + y(v).toFixed(1) + '" width="156" height="' + (294 - y(v)).toFixed(1) + '" fill="#38bdf8" fill-opacity=".5"/><path d="M40 20 V284 Q40 296 52 296 H188 Q200 296 200 284 V20" fill="none" stroke="currentColor" stroke-width="4"/>';
  for (let i = 1; i <= Math.round(max / st); i++) { const x = i * st, B = i % parts === 0; g += '<line x1="200" y1="' + y(x).toFixed(1) + '" x2="' + (B ? 162 : 180) + '" y2="' + y(x).toFixed(1) + '" stroke="currentColor" stroke-width="' + (B ? 3.5 : 2) + '"/>' + (B ? '<text x="154" y="' + (y(x) + 6).toFixed(1) + '" font-size="18" font-weight="700" text-anchor="end" fill="currentColor">' + (max > 1000 ? String(x / 1000).replace('.', ',') + ' ℓ' : (x === 1000 ? '1 000' : x) + ' ml') + '</text>' : ''); }
  return '<svg viewBox="24 10 194 296" style="width:' + (w || 190) + 'px;max-width:100%;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Lying thermometer with 50 small spaces: n = spaces filled, lo = first number, per = degrees for 10 spaces (10 or 1). */
exports.therm = function (n, lo, per, w) {
  const X = i => 46 + i * 6.9; let g = '<rect x="30" y="12" width="364" height="22" rx="11" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="20" cy="23" r="17" fill="#ef4444"/><rect x="28" y="18" width="' + (X(n) - 28).toFixed(1) + '" height="10" fill="#ef4444"/>';
  for (let i = 0; i <= 50; i++) g += '<line x1="' + X(i).toFixed(1) + '" y1="36" x2="' + X(i).toFixed(1) + '" y2="' + (i % 10 === 0 ? 58 : i % 5 === 0 ? 52 : 46) + '" stroke="currentColor" stroke-width="' + (i % 5 ? 1.4 : 2.6) + '"/>' + (i % 10 === 0 ? '<text x="' + Math.min(388, X(i)).toFixed(1) + '" y="78" font-size="20" font-weight="700" text-anchor="middle" fill="currentColor">' + (lo + i / 10 * per) + '</text>' : '');
  return '<svg viewBox="0 0 404 84" style="width:100%;max-width:' + (w || 440) + 'px;display:block;margin:6px auto" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1501 Read the ruler */
exports.g1501 = rnd => { const s = rnd(0, 2) ? 0 : rnd(1, 3) * 10; let e; do e = s + rnd(12, 78 - s); while (e % 10 === 0); return { s, e, w: [(e - s) * 100, (e - s) * 10] }; };
/* 1502 and 1503 Read a scale: one small space, the reading in the small unit and in the big unit */
exports.gRead = rnd => { const [max, big, parts] = [[1000, 100, 2], [1000, 200, 4], [1000, 200, 5], [1000, 200, 10], [2000, 500, 5], [2000, 500, 2], [4000, 1000, 10], [4000, 1000, 4], [5000, 1000, 5], [5000, 1000, 2]][rnd(0, 9)], st = big / parts; let n; do n = rnd(2, max / st - 1); while (n % parts === 0); const v = n * st; return { max, big, parts, st, v, w: [st * 100, v * 100, v / 10] }; };
/* 1504 Convert: choose the calculation and work it out */
exports.g1504 = rnd => { const k = rnd(0, 5), U = [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['ℓ', 'ml', 1000], ['kℓ', 'ℓ', 1000]][k], f = U[2]; let h; do h = f === 10 ? rnd(12, 250) * 10 : rnd(0, 2) ? rnd(105, 990) : rnd(2, 99) * 5; while (h % 100 === 0); const dn = !!rnd(0, 1), s = h * f; return { k, f, dn, a: dn ? h : s, u: dn ? U[0] : U[1], v: dn ? U[1] : U[0], w: [(dn ? 1 : 2) * 100000 + f * 100, dn ? s : h] }; };
/* 1505 Two thermometers: weather (whole degrees) or body temperature (tenths) */
exports.g1505 = rnd => { const k = rnd(0, 1), n = k ? rnd(2, 12) : rnd(5, 24), m = k ? n + rnd(8, 34) : n + rnd(4, 18), c = i => k ? 3600 + i * 10 : i * 100; return { k: k + '-' + n, b: k, n, m, w: [c(n), c(m), c(m) - c(n)] }; };
