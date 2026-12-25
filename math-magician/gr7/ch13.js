// Math Magician — Grade 7, Chapter 13 (Numeric and Geometric Patterns)
// Generated from one bilingual source (scripts/math-gr7/gen_ch13.js); edit both languages there.
MathMagician.registerChapter(13, {
 "topics": [
  {
   "id": 1301,
   "chapter": 13,
   "name": "From term to term",
   "fullName": "Finding the rule from one term to the next",
   "lesson": {
    "heading": "Finding the rule from one term to the next",
    "sub": "Chapter 13 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/drum.webp\" srcset=\"/assets/stickers/drum@2x.webp 2x\" alt=\"\"><p>A drummer plays 3 beats, then 7, then 11, then 15. What comes next? A list of numbers that follows a rule is a <strong>sequence</strong>. Every number in it is a <strong>term</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Four kinds of rule</div><p>Look at what happens from each term to the next.<br><strong>Constant difference:</strong> 3; 7; 11; 15 … add 4 every time<br><strong>Constant difference, going down:</strong> 120; 115; 110 … subtract 5 every time<br><strong>Constant ratio:</strong> 2; 4; 8; 16 … multiply by 2 every time<br><strong>Neither:</strong> 1; 2; 4; 7; 11 … add 1, then 2, then 3, then 4</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the next two terms: 0,5; 1,25; 2; 2,75</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Subtract neighbours: 1,25 − 0,5 = 0,75 and 2 − 1,25 = 0,75</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The difference is constant: add 0,75.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>2,75 + 0,75 = 3,5 and 3,5 + 0,75 = 4,25</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A ratio with fractions: 24; 12; 6; 3</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The differences are 12, 6 and 3, so they are not constant.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Divide instead: 24 ÷ 2 = 12 and 12 ÷ 2 = 6</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Multiply by <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> every time. The next term is 3 × <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> = <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>.</span></div></div><div class=\"g4-sim\" id=\"g7-s1301\"><h4>🎮 What Comes Next?</h4><p class=\"how\">Choose the kind of rule. Then fill in the next two terms.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => {\\n  const t = rnd(0, 3), s = [100, 100, 50, 25, 10][rnd(0, 4)]; let a, k = 0, x;\\n  if (t === 0) { k = rnd(2, 12) * s; a = rnd(1, 20) * s; x = i => a + i * k; } else if (t === 1) { k = rnd(2, 9) * s; a = k * 6 + rnd(1, 20) * s; x = i => a - i * k; }\\n  else if (t === 2) { k = rnd(2, 4); a = [100, 200, 300, 500, 50, 25][rnd(0, 5)]; x = i => a * k ** i; } else { k = rnd(1, 4); a = rnd(1, 10) * 100; x = i => a + 100 * (k * i + i * (i - 1) / 2); }\\n  return { k: t + '-' + a, t, n: k, v: [0, 1, 2, 3, 4, 5].map(x), w: [(t + 1) * 100, x(4), x(5)] };\\n}\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + d.v.slice(0, 4).map(v => L.d2(v)).join('; ') + '; A; B</div>' + L.sel(0, L.f(0), [L.f(1), L.f(2), L.f(3), L.f(4)]) + L.inp(1, 'A =') + L.inp(2, 'B =')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(5) : L.f(6 + d.t, L.d2(d.v[2 + i]), L.d2(d.t === 2 ? d.n * 100 : d.n), d.n + 2 + i)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(10 + d.t, L.d2(d.n), d.n)\"},\"ask\":\"Compare every term with the one before it.\",\"t\":[\"Kind of rule\",\"add the same number\",\"subtract the same number\",\"multiply by the same number\",\"add 1 more every time\",\"Work out the differences first. Are they all the same?\",\"{0} + {1}\",\"{0} − {1}\",\"{0} × {1}\",\"The differences grow by 1. Now work out {0} + {2}.\",\"Correct! Add {0} every time.\",\"Correct! Subtract {0} every time.\",\"Correct! Multiply by {1} every time.\",\"Correct! First add {1}, then 1 more every time.\"]}), document.getElementById('g7-s1301')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Test your rule on all the terms. 2; 4; 8 can start with “add 2”, but then the third term would be 6.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the next term? 9; 16; 23; 30; …",
     "answer": "37",
     "topic": "From term to term"
    },
    {
     "type": "mc",
     "text": "Which rule fits 5; 15; 45; 135?",
     "options": [
      "multiply by 3",
      "multiply by 5",
      "add 10",
      "add 30"
     ],
     "answer": 0,
     "topic": "From term to term"
    },
    {
     "type": "input",
     "text": "What is the next term? 10; 8,8; 7,6; 6,4; …",
     "answer": "5,2",
     "topic": "From term to term"
    },
    {
     "type": "mc",
     "text": "What is the next term? <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>; <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>4</span></span>; <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span></span>; <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>4</span></span></span>; …",
     "options": [
      "2",
      "<span style=\"white-space:nowrap;font-weight:800\">2<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>4</span></span></span>",
      "<span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>4</span></span></span>",
      "<span style=\"white-space:nowrap;font-weight:800\">2<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span></span>"
     ],
     "answer": 3,
     "topic": "From term to term"
    },
    {
     "type": "input",
     "text": "What is the next term? 1; 2; 4; 7; 11; 16; …",
     "answer": "22",
     "topic": "From term to term"
    },
    {
     "type": "input",
     "text": "One term is missing: 81; 27; …; 3; 1. What is it?",
     "answer": "9",
     "topic": "From term to term"
    },
    {
     "type": "mc",
     "text": "Which sequence has neither a constant difference nor a constant ratio?",
     "options": [
      "4; 8; 16; 32",
      "50; 45; 40; 35",
      "3; 6; 11; 18",
      "4; 8; 12; 16"
     ],
     "answer": 2,
     "topic": "From term to term"
    },
    {
     "type": "input",
     "text": "Each term is the sum of the two terms before it: 1; 1; 2; 3; 5; 8; … What is the 10th term?",
     "answer": "55",
     "topic": "From term to term"
    }
   ]
  },
  {
   "id": 1302,
   "chapter": 13,
   "name": "Term and position",
   "fullName": "A general rule from the position of a term",
   "lesson": {
    "heading": "A general rule from the position of a term",
    "sub": "Chapter 13 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/stable.webp\" srcset=\"/assets/stickers/stable@2x.webp 2x\" alt=\"\"><p>A sequence starts with 4; 7; 10; 13. What is the 100th term? You can add 3 again and again, but that takes 99 steps. It is much faster to find a rule that works with the <strong>position</strong> of the term.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The general rule</div><p>Write the positions above the terms.<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Position n</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">100</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Term</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">10</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">13</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">?</td></tr></table></div>The terms go up by <strong>3</strong>, so start with 3 × position.<br>1st term: 3 × 1 + 1 = 4<br>2nd term: 3 × 2 + 1 = 7<br>3rd term: 3 × 3 + 1 = 10<br>Rule: <strong>term = 3 × n + 1</strong>, or 3n + 1<br>100th term: 3 × 100 + 1 = 301</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which position has the term 61?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3 × n + 1 = 61, so 3 × n is 60.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>60 ÷ 3 = 20</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>61 is the 20th term.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A rule with minus: 4; 9; 14; 19</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The difference is 5. But 5 × 1 = 5, and the first term is 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>So subtract 1: term = 5n − 1</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Test n = 4: 5 × 4 − 1 = 19 ✓</span></div></div><div class=\"g4-sim\" id=\"g7-s1302\"><h4>🎮 Jump Ahead</h4><p class=\"how\">Find the rule for the terms. Use it to jump to a term far away.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const m = rnd(2, 9), neg = rnd(0, 2) === 0, c = neg ? rnd(1, m - 1) : rnd(1, 9), N = [10, 20, 25, 50, 100][rnd(0, 4)], p = rnd(6, 15), g = n => m * n + (neg ? -c : c); return { k: m + '-' + c, m, c, neg, N, p, x: [1, 2, 3, 4].map(g), y: g(p), w: [m * 100, g(N) * 100, p * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"tab\":{\"__fn\":\"rows => '<div style=\\\"overflow-x:auto;margin:8px 0\\\"><table style=\\\"border-collapse:collapse\\\">' + rows.map(r => '<tr>' + r.map((c, j) => '<' + (j ? 'td' : 'th') + ' style=\\\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:' + (j ? 600 : 800) + '\\\">' + c + '</' + (j ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table></div>'\"},\"show\":{\"__fn\":\"(d, L) => L.tab([[L.f(0), 1, 2, 3, 4, d.N, '?'], [L.f(1), d.x[0], d.x[1], d.x[2], d.x[3], '?', d.y]]) + L.inp(0, L.f(2)) + L.inp(1, L.f(3, d.N)) + L.inp(2, L.f(4, d.y))\"},\"err\":{\"__fn\":\"(i, d, L) => { const s = d.neg ? '− ' + d.c : '+ ' + d.c; return i === 0 ? L.f(5) : i === 1 ? L.f(6, d.m, d.x[0], d.N) : L.f(7, d.y, d.neg ? '+' : '−', d.c, d.m); }\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.m, (d.neg ? '− ' : '+ ') + d.c, d.N, d.w[1] / 100)\"},\"ask\":\"How much do the terms grow every time?\",\"t\":[\"Position n\",\"Term\",\"Multiply n by\",\"The term in position {0}\",\"The position of the term {0}\",\"Subtract two terms that are next to each other.\",\"Position 1: {0} × 1 is {0}, but the term is {1}. What must you add or subtract? Do the same for {0} × {2}.\",\"Go backwards: {0} {1} {2}, then ÷ {3}.\",\"Correct! The rule is {0}n {1}, so term {2} is {3}.\"]}), document.getElementById('g7-s1302')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Position and term are two different numbers. In 4; 7; 10 the term 10 is in position 3.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the 3rd term of 6; 11; 16; 21; …?",
     "answer": "16",
     "topic": "Term and position"
    },
    {
     "type": "mc",
     "text": "The rule is 4 × n + 3. What is the 1st term?",
     "options": [
      "4",
      "7",
      "8",
      "3"
     ],
     "answer": 1,
     "topic": "Term and position"
    },
    {
     "type": "input",
     "text": "What is the 20th term?<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">n</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">20</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\"></th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">16</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">24</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">?</td></tr></table></div>",
     "answer": "160",
     "topic": "Term and position"
    },
    {
     "type": "mc",
     "text": "What is the rule for 5; 7; 9; 11; …?",
     "options": [
      "2n",
      "2n + 3",
      "5n",
      "n + 2"
     ],
     "answer": 1,
     "topic": "Term and position"
    },
    {
     "type": "input",
     "text": "What is the 50th term of 1; 7; 13; 19; …?",
     "answer": "295",
     "topic": "Term and position"
    },
    {
     "type": "input",
     "text": "The rule is 7n + 2. Which position has the term 93?",
     "answer": "13",
     "topic": "Term and position"
    },
    {
     "type": "mc",
     "text": "Which number is a term of 3; 7; 11; 15; …?",
     "options": [
      "99",
      "50",
      "73",
      "100"
     ],
     "answer": 0,
     "topic": "Term and position"
    },
    {
     "type": "input",
     "text": "The 2nd term of a sequence is 11 and the 5th term is 26. The difference is constant. What is the 1st term?",
     "answer": "6",
     "topic": "Term and position"
    }
   ]
  },
  {
   "id": 1303,
   "chapter": 13,
   "name": "Square and cube patterns",
   "fullName": "Patterns with square and cubic numbers",
   "lesson": {
    "heading": "Patterns with square and cubic numbers",
    "sub": "Chapter 13 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sugar-bowl.webp\" srcset=\"/assets/stickers/sugar-bowl@2x.webp 2x\" alt=\"\"><p>Stack sugar cubes: 1, then 2 × 2 × 2 = 8, then 3 × 3 × 3 = 27. The differences are not constant, but the pattern is easy if you look at the <strong>position</strong> of every term.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Square and cube the position</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">n</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">10</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">n²</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">9</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">16</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">25</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">100</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">n³</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">27</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">64</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">125</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1 000</td></tr></table></div>Square numbers: term = n × n = n²<br>Cubic numbers: term = n × n × n = n³<br>The 12th square number is 12² = 144.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which position has the term 625?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Term = n², so ask: which number times itself is 625?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>√625 = 25, because 25 × 25 = 625</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>625 is the 25th term.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hidden squares: 4; 7; 12; 19; 28</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The differences 3, 5, 7, 9 belong to square numbers.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Compare with 1; 4; 9; 16; 25. Every term is 3 more.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Rule: n² + 3. The 10th term is 100 + 3 = 103.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Multiplied squares: 5; 20; 45; 80</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Divide every term by the first term, 5: 1; 4; 9; 16</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>These are the square numbers, so every term is 5 times a square number.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Rule: 5 × n². The 10th term is 5 × 100 = 500.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Do the same with cubic numbers: look for 1; 8; 27; 64.</span></div></div><div class=\"g4-sim\" id=\"g7-s1303\"><h4>🎮 Squares in Disguise</h4><p class=\"how\">Compare the terms with the square numbers and the cubic numbers.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const e = rnd(0, 2) ? 2 : 3, c = rnd(0, 1) ? rnd(1, 9) : 0, g = n => n ** e + c, p = e === 2 ? rnd(7, 15) : rnd(5, 6), N = e === 2 ? [10, 20, 30][rnd(0, 2)] : 10; return { k: e + '-' + c, e, c, p, N, x: [1, 2, 3, 4].map(g), y: g(p), w: [g(5) * 100, g(N) * 100, p * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"tab\":{\"__fn\":\"rows => '<div style=\\\"overflow-x:auto;margin:8px 0\\\"><table style=\\\"border-collapse:collapse\\\">' + rows.map(r => '<tr>' + r.map((c, j) => '<' + (j ? 'td' : 'th') + ' style=\\\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:' + (j ? 600 : 800) + '\\\">' + c + '</' + (j ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table></div>'\"},\"show\":{\"__fn\":\"(d, L) => L.tab([['n', 1, 2, 3, 4, 5, d.N, '?'], [L.f(0), d.x[0], d.x[1], d.x[2], d.x[3], '?', '?', d.y]]) + L.inp(0, L.f(1, 5)) + L.inp(1, L.f(1, d.N)) + L.inp(2, L.f(2, d.y))\"},\"err\":{\"__fn\":\"(i, d, L) => i < 2 ? L.f(d.e === 2 ? 3 : 4, i ? d.N : 5, d.c) : L.f(d.e === 2 ? 5 : 6, d.y, d.c)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, (d.e === 2 ? 'n²' : 'n³') + (d.c ? ' + ' + d.c : ''))\"},\"ask\":\"Is it close to 1; 4; 9; 16 or to 1; 8; 27; 64?\",\"t\":[\"Term\",\"Term {0}\",\"The position of the term {0}\",\"{0} × {0}, and then + {1}\",\"{0} × {0} × {0}, and then + {1}\",\"{0} − {1}. Which number times itself gives that?\",\"{0} − {1}. Which number gives that if you multiply three of it?\",\"Correct! The rule is {0}.\"]}), document.getElementById('g7-s1303')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>If the differences are 3, 5, 7, 9, think of square numbers.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the next term? 1; 4; 9; 16; 25; …",
     "answer": "36",
     "topic": "Square and cube patterns"
    },
    {
     "type": "mc",
     "text": "What is the 4th term of 1; 8; 27; …?",
     "options": [
      "46",
      "36",
      "12",
      "64"
     ],
     "answer": 3,
     "topic": "Square and cube patterns"
    },
    {
     "type": "input",
     "text": "What is the 15th square number?",
     "answer": "225",
     "topic": "Square and cube patterns"
    },
    {
     "type": "mc",
     "text": "What is the rule for 2; 5; 10; 17; 26; …?",
     "options": [
      "2n",
      "n + 3",
      "n² + 1",
      "3n − 1"
     ],
     "answer": 2,
     "topic": "Square and cube patterns"
    },
    {
     "type": "input",
     "text": "In the sequence of square numbers, which position has 400?",
     "answer": "20",
     "topic": "Square and cube patterns"
    },
    {
     "type": "input",
     "text": "What is the 8th term of 0; 3; 8; 15; 24; …?",
     "answer": "63",
     "topic": "Square and cube patterns"
    },
    {
     "type": "mc",
     "text": "What is the 10th term of 2; 16; 54; 128; …?",
     "options": [
      "320",
      "1 000",
      "2 000",
      "200"
     ],
     "answer": 2,
     "topic": "Square and cube patterns"
    },
    {
     "type": "input",
     "text": "Add odd numbers: 1; 1 + 3; 1 + 3 + 5; … What is the sum of the first 30 odd numbers?",
     "answer": "900",
     "topic": "Square and cube patterns"
    }
   ]
  },
  {
   "id": 1304,
   "chapter": 13,
   "name": "Geometric patterns",
   "fullName": "Patterns with figures and matchsticks",
   "lesson": {
    "heading": "Patterns with figures and matchsticks",
    "sub": "Chapter 13 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/paper-wasp.webp\" srcset=\"/assets/stickers/paper-wasp@2x.webp 2x\" alt=\"\"><p>A pattern can also be built from figures. Count what you need for each figure, put the numbers in a <strong>table</strong> and look for the rule. Even better: let the <strong>shape itself</strong> show you the rule.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Let the figure show the rule</div><p><svg viewBox=\"0 0 400 209\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figure 1 – 3\"><line x1=\"63.4\" y1=\"134.9\" x2=\"51.8\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"51.8\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"47.9\" y1=\"157.2\" x2=\"24.7\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"24.7\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"20.9\" y1=\"155.0\" x2=\"9.3\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"9.3\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"9.3\" y1=\"130.5\" x2=\"20.9\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"20.9\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"24.7\" y1=\"108.1\" x2=\"48.0\" y2=\"108.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"48.0\" cy=\"108.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"51.8\" y1=\"110.4\" x2=\"63.4\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"63.4\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"36.3\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"36.3\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"198.7\" y1=\"110.4\" x2=\"187.1\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"187.1\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"184.6\" y1=\"134.9\" x2=\"172.9\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"172.9\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"169.1\" y1=\"157.2\" x2=\"145.9\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"145.9\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"140.8\" y1=\"157.2\" x2=\"117.5\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"117.5\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"113.7\" y1=\"155.0\" x2=\"102.1\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"102.1\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"99.6\" y1=\"130.5\" x2=\"87.9\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"87.9\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"87.9\" y1=\"105.9\" x2=\"99.6\" y2=\"85.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"99.6\" cy=\"85.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"102.1\" y1=\"81.4\" x2=\"113.7\" y2=\"61.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"113.7\" cy=\"61.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"117.5\" y1=\"59.1\" x2=\"140.8\" y2=\"59.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"140.8\" cy=\"59.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"145.9\" y1=\"59.1\" x2=\"169.1\" y2=\"59.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"169.1\" cy=\"59.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"172.9\" y1=\"61.3\" x2=\"184.6\" y2=\"81.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"184.6\" cy=\"81.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"187.1\" y1=\"85.8\" x2=\"198.7\" y2=\"105.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.7\" cy=\"105.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"143.3\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"143.3\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"390.7\" y1=\"85.8\" x2=\"379.1\" y2=\"105.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"379.1\" cy=\"105.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"376.6\" y1=\"110.4\" x2=\"364.9\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"364.9\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"362.4\" y1=\"134.9\" x2=\"350.8\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"350.8\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"346.9\" y1=\"157.2\" x2=\"323.7\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"318.6\" y1=\"157.2\" x2=\"295.4\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"295.4\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"290.3\" y1=\"157.2\" x2=\"267.1\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"267.1\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"263.2\" y1=\"155.0\" x2=\"251.6\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"251.6\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"249.1\" y1=\"130.5\" x2=\"237.4\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"237.4\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"234.9\" y1=\"105.9\" x2=\"223.3\" y2=\"85.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.3\" cy=\"85.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"223.3\" y1=\"81.4\" x2=\"234.9\" y2=\"61.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"234.9\" cy=\"61.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"237.4\" y1=\"56.9\" x2=\"249.1\" y2=\"36.7\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"249.1\" cy=\"36.7\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"251.6\" y1=\"32.3\" x2=\"263.2\" y2=\"12.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"263.2\" cy=\"12.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"267.0\" y1=\"10.0\" x2=\"290.3\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"290.3\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"295.4\" y1=\"10.0\" x2=\"318.6\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"318.6\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"323.7\" y1=\"10.0\" x2=\"346.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"346.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"350.8\" y1=\"12.2\" x2=\"362.4\" y2=\"32.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"362.4\" cy=\"32.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"364.9\" y1=\"36.7\" x2=\"376.6\" y2=\"56.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"376.6\" cy=\"56.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"379.1\" y1=\"61.3\" x2=\"390.7\" y2=\"81.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"390.7\" cy=\"81.4\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"307.0\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"307.0\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>Every figure has 6 sides. The number of matchsticks on a side is the figure number.<br>Figure 2: 6 × 2 = 12 matchsticks<br>Figure 3: 6 × 3 = 18 matchsticks<br>Rule: <strong>6 × n</strong><br>Figure 10: 6 × 10 = 60 matchsticks</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A row of squares</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figure 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The first square needs 4 matchsticks. Every new square needs only 3 more.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Start with 1 matchstick and add 3 for every square: 3n + 1</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Figure 25: 3 × 25 + 1 = 76</span></div></div><div class=\"g4-sim\" id=\"g7-s1304\"><h4>🎮 Matchstick Builder</h4><p class=\"how\">Study the figures. Find how many matchsticks the other figures need.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const i = rnd(0, 3), kind = ['sq', 'tri', 'gsq', 'hex'][i], m = [3, 2, 4, 6][i], c = [1, 1, 0, 0][i], N = [10, 20, 30, 50][rnd(0, 3)], p = rnd(6, 16); return { k: kind, kind, m, c, N, p, y: m * p + c, w: [(m * 4 + c) * 100, (m * N + c) * 100, p * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sticks\":{\"__fn\":\"function (kind, k, w, lab) {\\n  const h = Math.sqrt(3) / 2, stage = n => {\\n    const s = []; let W = n, H = 1;\\n    if (kind === 'sq') for (let i = 0; i <= n; i++) { s.push([i, 0, i, 1]); if (i < n) s.push([i, 0, i + 1, 0], [i, 1, i + 1, 1]); }\\n    else if (kind === 'tri') { W = (n + 1) / 2; H = h; const P = j => [j / 2, j % 2 ? 0 : h]; for (let j = 0; j <= n; j++) { s.push([...P(j), ...P(j + 1)]); if (j < n) s.push([...P(j), ...P(j + 2)]); } }\\n    else {\\n      const C = kind === 'gsq' ? [[0, 0], [n, 0], [n, n], [0, n]] : [0, 1, 2, 3, 4, 5].map(i => [n + n * Math.cos(i * Math.PI / 3), n * h + n * Math.sin(i * Math.PI / 3)]); W = kind === 'gsq' ? n : 2 * n; H = kind === 'gsq' ? n : 2 * n * h;\\n      C.forEach((a, i) => { const b = C[(i + 1) % C.length]; for (let j = 0; j < n; j++) s.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, a[0] + (b[0] - a[0]) * (j + 1) / n, a[1] + (b[1] - a[1]) * (j + 1) / n]); });\\n    }\\n    return { s, W, H };\\n  };\\n  const S = []; for (let n = 1; n <= k; n++) S.push(stage(n));\\n  const minW = kind === 'hex' ? 2 : 1.6, tot = S.reduce((t, a) => t + Math.max(a.W, minW), 0), u = Math.min(46, (400 - 16 - 22 * (k - 1)) / tot), H = Math.max(...S.map(a => a.H)) * u;\\n  let x = (400 - tot * u - 22 * (k - 1)) / 2, g = '';\\n  S.forEach((a, i) => {\\n    const cw = Math.max(a.W, minW) * u, ox = x + (cw - a.W * u) / 2, oy = 10 + H - a.H * u;\\n    a.s.forEach(([x1, y1, x2, y2]) => { const p = 0.09, X = t => (ox + (x1 + (x2 - x1) * t) * u).toFixed(1), Y = t => (oy + (y1 + (y2 - y1) * t) * u).toFixed(1); g += '<line x1=\\\"' + X(p) + '\\\" y1=\\\"' + Y(p) + '\\\" x2=\\\"' + X(1 - p) + '\\\" y2=\\\"' + Y(1 - p) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"4\\\" stroke-linecap=\\\"round\\\"/><circle cx=\\\"' + X(1 - p) + '\\\" cy=\\\"' + Y(1 - p) + '\\\" r=\\\"3.6\\\" fill=\\\"#ef4444\\\"/>'; });\\nconst tx = (y, t, b) => '<text x=\\\"' + (x + cw / 2).toFixed(1) + '\\\" y=\\\"' + (H + y).toFixed(1) + '\\\" text-anchor=\\\"middle\\\" font-size=\\\"17\\\" font-weight=\\\"' + b + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; g += tx(34, lab, 500) + tx(54, i + 1, 800);\\n    x += cw + 22;\\n  });\\n  return '<svg viewBox=\\\"0 0 400 ' + (H + 62).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + w + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-label=\\\"' + lab + ' 1 – ' + k + '\\\">' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.sticks(d.kind, 3, 400, L.f(0)) + L.inp(0, L.f(1, 4)) + L.inp(1, L.f(1, d.N)) + L.inp(2, L.f(2, d.y))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(3, d.m * 3 + d.c, d.m) : i === 1 ? L.f(d.c ? 4 : 5, d.m, d.N) : L.f(d.c ? 6 : 7, d.y, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.m + 'n' + (d.c ? ' + ' + d.c : ''))\"},\"ask\":\"How many matchsticks does every new figure add?\",\"t\":[\"Figure\",\"Matchsticks in figure {0}\",\"Which figure has {0} matchsticks?\",\"Figure 3 has {0}. Every new figure has {1} more.\",\"There is 1 matchstick to start with, and then {0} for every step: {0} × {1} + 1.\",\"{0} sides with {1} matchsticks each\",\"{0} − 1, and then ÷ {1}\",\"{0} ÷ {1}\",\"Correct! The rule is {0}.\"]}), document.getElementById('g7-s1304')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Two people can see the same pattern differently. 3n + 1 and 4 + 3 × (n − 1) give the same numbers.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many matchsticks will figure 4 have?<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figure 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "9",
     "topic": "Geometric patterns"
    },
    {
     "type": "mc",
     "text": "What is the rule for the number of matchsticks?<svg viewBox=\"0 0 400 200\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figure 1 – 3\"><line x1=\"44.1\" y1=\"102.0\" x2=\"81.9\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"102.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"106.1\" x2=\"86.0\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"81.9\" y1=\"148.0\" x2=\"44.1\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"44.1\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"40.0\" y1=\"143.9\" x2=\"40.0\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"63.0\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"60.1\" x2=\"213.8\" y2=\"97.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"97.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"106.1\" x2=\"213.8\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"209.7\" y1=\"148.0\" x2=\"171.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"171.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"163.7\" y1=\"148.0\" x2=\"125.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"125.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"121.8\" y1=\"143.9\" x2=\"121.8\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"121.8\" y1=\"97.9\" x2=\"121.8\" y2=\"60.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"60.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"167.8\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"60.1\" x2=\"373.8\" y2=\"97.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"97.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"106.1\" x2=\"373.8\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"369.7\" y1=\"148.0\" x2=\"331.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"331.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"323.7\" y1=\"148.0\" x2=\"285.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"285.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"277.7\" y1=\"148.0\" x2=\"239.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"239.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"143.9\" x2=\"235.8\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"97.9\" x2=\"235.8\" y2=\"60.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"60.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"51.9\" x2=\"235.8\" y2=\"14.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"14.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"304.8\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "options": [
      "n + 4",
      "4n",
      "n²",
      "3n + 1"
     ],
     "answer": 1,
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "How many matchsticks does figure 50 need?<svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figure 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "151",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "Which figure has 41 matchsticks?<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figure 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "20",
     "topic": "Geometric patterns"
    },
    {
     "type": "mc",
     "text": "Figure 1 has 5 dots, figure 2 has 8 and figure 3 has 11. How many dots does figure 12 have?",
     "options": [
      "38",
      "41",
      "36",
      "60"
     ],
     "answer": 0,
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "A square of tiles has a border. 1 × 1 needs 8 border tiles, 2 × 2 needs 12 and 3 × 3 needs 16. How many does 10 × 10 need?",
     "answer": "44",
     "topic": "Geometric patterns"
    },
    {
     "type": "mc",
     "text": "You have 100 matchsticks. What is the longest row of squares that you can build?<svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figure 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figure</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "options": [
      "25",
      "34",
      "301",
      "33"
     ],
     "answer": 3,
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "Figures 1 to 4 have 1, 3, 6 and 10 dots. How many dots does figure 10 have?",
     "answer": "55",
     "topic": "Geometric patterns"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 13,
  "chapterName": "Numeric and Geometric Patterns",
  "topics": [
   {
    "name": "From term to term",
    "questions": [
     {
      "num": "1",
      "text": "Describe the rule in words and write the next three terms.",
      "parts": [
       {
        "label": "a)",
        "text": "14; 23; 32; 41; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "0,1; 0,2; 0,4; 0,8; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "5; <span style=\"white-space:nowrap;font-weight:800\">4<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span></span>; <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>3</span></span></span>; 3; …",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "2; 3; 5; 8; 12; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "A pattern starts with 3; 6.",
      "parts": [
       {
        "label": "a)",
        "text": "Write the next three terms if the difference is constant.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Write the next three terms if the ratio is constant.",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Make your own rule that starts with 3; 6. Ask a friend to find it.",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Term and position",
    "questions": [
     {
      "num": "3",
      "text": "Find the rule with n. Then find the 30th term.",
      "parts": [
       {
        "label": "a)",
        "text": "9; 13; 17; 21; …",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "2; 5; 8; 11; …",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "0,5; 1; 1,5; 2; …",
        "marks": 3
       }
      ]
     },
     {
      "num": "4",
      "text": "A cinema has 14 seats in row 1, 16 in row 2 and 18 in row 3. The pattern goes on.",
      "parts": [
       {
        "label": "a)",
        "text": "Write a rule for the number of seats in row n.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How many seats are in row 25?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Which row has 50 seats?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Square and cube patterns",
    "questions": [
     {
      "num": "5",
      "text": "Find the rule and the 10th term.",
      "parts": [
       {
        "label": "a)",
        "text": "6; 9; 14; 21; 30; …",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "3; 12; 27; 48; …",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "0; 7; 26; 63; …",
        "marks": 3
       }
      ]
     },
     {
      "num": "6",
      "text": "Draw square patterns of dots for 1, 4, 9 and 16.",
      "parts": [
       {
        "label": "a)",
        "text": "How many dots must you add to go from 16 to the next square?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How many dots do you add from the 20th square to the 21st?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Explain why you always add an odd number.",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Geometric patterns",
    "questions": [
     {
      "num": "7",
      "text": "Look at the pattern.<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-label=\"— 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">—</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">—</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">—</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "Draw figure 4.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Make a table for figures 1 to 5 and 10.",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "Explain the + 1 in the rule 2n + 1.",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Design your own pattern with figures. Figure 1 must have 4 parts and the rule must be 5n − 1.",
      "parts": [
       {
        "label": "a)",
        "text": "Draw figures 1 to 3.",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "How many parts does figure 40 have?",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 13,
  "chapterName": "Chapter 13 — Numeric and Geometric Patterns",
  "topics": [
   {
    "name": "From term to term",
    "answers": [
     {
      "num": "Q1a",
      "ans": "50; 59; 68",
      "note": "add 9"
     },
     {
      "num": "Q1b",
      "ans": "1,6; 3,2; 6,4",
      "note": "multiply by 2"
     },
     {
      "num": "Q1c",
      "ans": "<span style=\"white-space:nowrap;font-weight:800\">2<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span></span>; <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>3</span></span></span>; 1",
      "note": "subtract <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>3</span></span>"
     },
     {
      "num": "Q1d",
      "ans": "17; 23; 30",
      "note": "add 1, then 2, then 3 and so on"
     },
     {
      "num": "Q2a",
      "ans": "9; 12; 15",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "12; 24; 48",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "Any rule that works for every term",
      "note": ""
     }
    ]
   },
   {
    "name": "Term and position",
    "answers": [
     {
      "num": "Q3a",
      "ans": "4n + 5; 125",
      "note": "4 × 30 + 5 = 125"
     },
     {
      "num": "Q3b",
      "ans": "3n − 1; 89",
      "note": "3 × 30 − 1 = 89"
     },
     {
      "num": "Q3c",
      "ans": "0,5n; 15",
      "note": "0,5 × 30 = 15"
     },
     {
      "num": "Q4a",
      "ans": "2n + 12",
      "note": "2 × 1 + 12 = 14"
     },
     {
      "num": "Q4b",
      "ans": "62",
      "note": "2 × 25 + 12 = 62"
     },
     {
      "num": "Q4c",
      "ans": "19",
      "note": "50 − 12 = 38; 38 ÷ 2 = 19"
     }
    ]
   },
   {
    "name": "Square and cube patterns",
    "answers": [
     {
      "num": "Q5a",
      "ans": "n² + 5; 105",
      "note": "10 × 10 + 5 = 105"
     },
     {
      "num": "Q5b",
      "ans": "3n²; 300",
      "note": "3 × 10 × 10 = 300"
     },
     {
      "num": "Q5c",
      "ans": "n³ − 1; 999",
      "note": "10 × 10 × 10 − 1 = 999"
     },
     {
      "num": "Q6a",
      "ans": "9",
      "note": "25 − 16 = 9"
     },
     {
      "num": "Q6b",
      "ans": "41",
      "note": "21 × 21 − 20 × 20 = 441 − 400 = 41"
     },
     {
      "num": "Q6c",
      "ans": "You add one row, one column and the corner dot: 2 × n + 1",
      "note": ""
     }
    ]
   },
   {
    "name": "Geometric patterns",
    "answers": [
     {
      "num": "Q7a",
      "ans": "4 triangles in a row, with 9 matchsticks",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "3; 5; 7; 9; 11; 21",
      "note": "2 × 10 + 1 = 21"
     },
     {
      "num": "Q7c",
      "ans": "The first triangle needs 1 matchstick more than the others.",
      "note": ""
     },
     {
      "num": "Q8a",
      "ans": "The figures must have 4, 9 and 14 parts.",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "199",
      "note": "5 × 40 − 1 = 199"
     }
    ]
   }
  ]
 }
});
