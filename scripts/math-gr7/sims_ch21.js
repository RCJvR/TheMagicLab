// Grade 7 Math Magician, Chapter 21 sims (probability): figures (number cards, bag, spinner), data makers for the engine `multi`, and the experiment sim s2103.
const { spin } = require('../math-gr6/sims_ch18.js'), { inp } = require('./sims_ch10.js');
Object.assign(exports, { inp, spin });
/* Number cards 1 to n */
exports.cards = n => '<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:8px 0">' + Array.from({ length: n }, (_, i) => '<span style="display:inline-block;min-width:32px;padding:8px 3px;box-sizing:border-box;text-align:center;font-weight:800;border:2px solid currentColor;border-radius:6px">' + (i + 1) + '</span>').join('') + '</div>';
/* Bag with buttons: A = how many of each colour (orange, blue, green, pink); every button also shows the first letter of its colour */
exports.bag = (A, names, w) => {
  const C = ['#f59e0b', '#38bdf8', '#9ed43c', '#f472b6'], S = []; A.forEach((a, i) => { for (let k = 0; k < a; k++) S.push(i); }); const n = S.length, c = n > 12 ? 8 : 5, r = Math.ceil(n / c); let g = '';
  for (let k = 0; k < n; k++) { const i = S[k * 7 % n], x = 30 + k % c * 30 + (Math.floor(k / c) % 2) * 8, y = 46 + Math.floor(k / c) * 30; g += '<circle cx="' + x + '" cy="' + y + '" r="12.5" fill="' + C[i] + '" stroke="#111" stroke-width="1.6"/><text x="' + x + '" y="' + (y + 5) + '" font-size="14" font-weight="800" text-anchor="middle" fill="#111">' + names[i][0].toUpperCase() + '</text>'; }
  const W = 38 + c * 30, H = 42 + r * 30;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:' + (w || Math.round(W * 1.15)) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true"><path d="M' + W * 0.3 + ' 4 Q' + W / 2 + ' 20 ' + W * 0.7 + ' 4 L' + W * 0.66 + ' 18 Q' + (W - 3) + ' 24 ' + (W - 3) + ' 60 V' + (H - 24) + ' Q' + (W - 3) + ' ' + (H - 3) + ' ' + (W - 24) + ' ' + (H - 3) + ' H24 Q3 ' + (H - 3) + ' 3 ' + (H - 24) + ' V60 Q3 24 ' + W * 0.34 + ' 18 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>' + g + '</svg>';
};
/* 2101 Cards 1 to n: possible outcomes, and favourable outcomes of two events (kinds: 0 even, 1 odd, 2 more than k, 3 multiple of k, 4 factor of k) */
exports.g2101 = rnd => {
  const n = rnd(6, 16), F = [v => v % 2 === 0, v => v % 2 === 1, (v, k) => v > k, (v, k) => v % k === 0, (v, k) => k % v === 0], N = Array.from({ length: n }, (_, i) => i + 1);
  const one = a => { const k = [0, 0, rnd(2, n - 2), rnd(3, 5), rnd(6, n)][a]; return { a, k, A: N.filter(v => F[a](v, k)) }; }; const a = rnd(0, 4); let b; do b = rnd(2, 4); while (b === a); const E = [one(a), one(b)];
  return { k: n + '-' + a + E[0].k + b + E[1].k, n, E, w: [n * 100, E[0].A.length * 100, E[1].A.length * 100] };
};
/* 2102 Bag with 10, 20 or 25 buttons: possible outcomes, P(colour) and P(not that colour) in per cent */
exports.g2102 = rnd => { const n = [10, 20, 25][rnd(0, 2)]; let a, b; do { a = rnd(1, Math.floor(n * 0.6)); b = rnd(1, Math.floor(n * 0.6)); } while (n - a - b < 1 || a === b); const A = [a, b, n - a - b], c = rnd(0, 2), p = A[c] * 100 / n; return { k: A + '/' + c, n, A, c, p, w: [n * 100, p * 100, (100 - p) * 100] }; };
/* 2103 Experiment: predict how many times it will happen, then try 1, 10 or 100 at a time and compare */
exports.s2103 = function (L, root) {
  const { rnd, q, num, fmt } = window.G4, st = q(root, 'st'), out = q(root, 'out'), K = [[2, 1], [6, 1], [6, 3], [4, 1], [5, 2], [10, 3]]; let i = rnd(0, 5), N, n, hit, ok;
  const pc = v => (Math.round(v * 10) / 10 + '%').replace('.', ',');
  const bar = (y, v, c) => '<rect x="10" y="' + y + '" width="' + (v * 3.1).toFixed(1) + '" height="24" fill="' + c + '" stroke="currentColor" stroke-width="1.5"/><text x="' + (17 + v * 3.1).toFixed(1) + '" y="' + (y + 18) + '" font-size="15" font-weight="700" fill="currentColor">' + pc(v) + '</text>';
  const draw = () => {
    const [m, f] = K[i], e = n * f / m, hd = (y, t) => '<text x="10" y="' + y + '" font-size="15" font-weight="700" fill="currentColor">' + t + '</text>';
    q(root, 'fig').innerHTML = !n ? '' : '<p>' + L.f(2, fmt(n), fmt(hit), (Math.round(e * 10) / 10 + '').replace('.', ',')) + '</p><svg viewBox="0 0 390 108" style="width:100%;max-width:460px;display:block;margin:8px auto" role="img" aria-hidden="true">' + hd(16, L.f(3)) + bar(22, f / m * 100, '#38bdf8') + hd(70, L.f(4)) + bar(76, hit / n * 100, '#f59e0b') + '</svg>';
    root.querySelectorAll('[data-n]').forEach(b => { b.disabled = !ok; b.style.opacity = ok ? '' : '.45'; });
  };
  const fresh = () => {
    i = (i + rnd(1, 5)) % 6; N = K[i][0] * [10, 20, 30, 50][rnd(0, 3)]; n = hit = 0; ok = false;
    st.innerHTML = '<p><strong>' + L.S[i] + '</strong></p><div class="g4-row"><label>' + L.f(0, N) + ' <input class="g4-input" data-k="p" inputmode="numeric" autocomplete="off" style="width:90px"></label></div><div class="g4-row">' + [1, 10, 100].map(v => '<button class="g4-btn" data-n="' + v + '">' + L.f(1, v) + '</button>').join('') + '</div><div data-k="fig"></div>';
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  };
  const check = () => { const [m, f] = K[i], g = num(q(root, 'p').value) === N * f / m; if (g) ok = true; out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = g ? L.f(6, N * f / m) : L.f(5, f, m, N); draw(); };
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.k === 'p') check(); });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.n) { if (!ok) return; for (let t = 0; t < +b.dataset.n; t++) { n++; if (rnd(1, K[i][0]) <= K[i][1]) hit++; } draw(); out.className = 'g4-out'; out.innerHTML = L.f(n < 100 ? 7 : 8); }
    else if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();
  }); fresh();
};
