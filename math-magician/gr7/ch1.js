// Math Magician — Grade 7, Chapter 1 (Whole Numbers)
// Generated from one bilingual source (scripts/math-gr7/gen_ch1.js); edit both languages there.
MathMagician.registerChapter(1, {
 "topics": [
  {
   "id": 101,
   "chapter": 1,
   "name": "Ordering and comparing",
   "fullName": "Ordering and comparing numbers up to 9 digits",
   "lesson": {
    "heading": "Ordering and comparing numbers up to 9 digits",
    "sub": "Chapter 1 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/earth.webp\" srcset=\"/assets/stickers/earth@2x.webp 2x\" alt=\"\"><p>One town has 471&nbsp;350 people and another has 471&nbsp;305. Which is bigger? To compare big numbers you do not count. You read them from the left.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 How to compare</div><p>1. More digits means a bigger whole number: 12 345 678 &gt; 9 876 543.<br>2. The same number of digits? Start at the left. The <strong>first digit that is different</strong> decides.<br>In 247 889 and 247 898 the hundreds are the same, so look at the tens: 8 &lt; 9. So 247 889 &lt; 247 898.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Place value up to 9 digits</div><p>In 304 152 678 there are 304 <strong>millions</strong>, 152 <strong>thousands</strong> and 678 <strong>units</strong>.<br>Read it in groups of three: three hundred and four million, one hundred and fifty-two thousand, six hundred and seventy-eight.<br>The 5 stands for 50 000.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which number is halfway?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 400 84\" style=\"width:100%;max-width:460px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"30\" y1=\"40\" x2=\"370\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"26\" x2=\"45\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"76\" y1=\"33\" x2=\"76\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"107\" y1=\"33\" x2=\"107\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"138\" y1=\"33\" x2=\"138\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"169\" y1=\"33\" x2=\"169\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"26\" x2=\"200\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"231\" y1=\"33\" x2=\"231\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"262\" y1=\"33\" x2=\"262\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"293\" y1=\"33\" x2=\"293\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"324\" y1=\"33\" x2=\"324\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"26\" x2=\"355\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"52\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">471 340</text><text x=\"348\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">471 350</text><text x=\"200\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">471 345</text><circle cx=\"200.0\" cy=\"40\" r=\"8\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Find the number halfway between 471 340 and 471 350.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The distance is 471 350 − 471 340 = 10. Half of it is 5.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>471 340 + 5 = 471 345</span></div></div><div class=\"g4-sim\" id=\"g7-s101\"><h4>🎮 Smallest First</h4><p class=\"how\">Tap the numbers from the smallest to the biggest.</p><div class=\"g4-row\" data-k=\"pool\"></div><div data-k=\"done\" style=\"font-size:18px;line-height:1.7;min-height:30px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, shuffle, fmt } = window.G4; const pool = q(root, 'pool'), done = q(root, 'done'), out = q(root, 'out'); let a = [], s = [], pos = 0;\n  const PL = [1e8, 1e7, 1e6, 1e5, 1e4, 1e3, 100, 10, 1], dg = (n, p) => Math.floor(n / p) % 10;\n  function fresh() {\n    const base = rnd(1, 9) * 1e8 + rnd(0, 999) * 1e5 + rnd(10000, 99999), set = new Set([base]);\n    while (set.size < 4) { const p = PL[rnd(3, 8)]; set.add(base + (rnd(0, 9) - dg(base, p)) * p); } set.add(Math.floor(base / 10));\n    a = shuffle([...set]); s = a.slice().sort((x, y) => x - y); pos = 0; done.innerHTML = '';\n    pool.innerHTML = a.map((v, i) => '<button class=\"g4-btn\" data-i=\"' + i + '\" style=\"font-variant-numeric:tabular-nums\">' + fmt(v) + '</button>').join(''); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh(); if (t.dataset.i === undefined || t.disabled) return;\n    const v = a[+t.dataset.i], r = s[pos];\n    if (v !== r) { const lv = String(v).length, lr = String(r).length; let i = 0; while (dg(v, PL[i]) === dg(r, PL[i])) i++; out.className = 'g4-out bad'; out.innerHTML = lv !== lr ? L.len(fmt(r), lr, lv) : L.bad(fmt(v), fmt(r), L.pl[i], dg(r, PL[i]), dg(v, PL[i])); return; }\n    t.disabled = true; pos++; done.innerHTML += (pos > 1 ? ' &lt; ' : '') + '<span style=\"white-space:nowrap\">' + fmt(v) + '</span>';\n    out.className = 'g4-out' + (pos === 5 ? ' good' : ''); out.innerHTML = pos === 5 ? L.good : L.next;\n  });\n  fresh();\n})(__rev({\"pl\":[\"hundred millions\",\"ten millions\",\"millions\",\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"ask\":\"Which number is the smallest?\",\"next\":\"Right. Which one is next?\",\"len\":{\"__fn\":\"(r, a, b) => r + ' has only ' + a + ' digits and yours has ' + b + '. Fewer digits means smaller.'\"},\"bad\":{\"__fn\":\"(v, r, p, a, b) => 'Not yet. Compare ' + v + ' with ' + r + '. The first digits that differ are the ' + p + ': ' + a + ' is less than ' + b + '.'\"},\"good\":\"All five are in order!\"}), document.getElementById('g7-s101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write the numbers under each other with the units in line. Then the digit that differs is easy to see.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is the value of the 7 in 372 918 045?",
     "options": [
      "70 000 000",
      "700 000 000",
      "70",
      "7 000 000"
     ],
     "answer": 0,
     "topic": "Ordering and comparing"
    },
    {
     "type": "mc",
     "text": "Which sign is correct? 784 109 □ 785 190",
     "options": [
      "&lt;",
      "&gt;",
      "="
     ],
     "answer": 0,
     "topic": "Ordering and comparing"
    },
    {
     "type": "input",
     "text": "Write in digits: five million, sixty thousand and eight.",
     "answer": "5 060 008",
     "topic": "Ordering and comparing"
    },
    {
     "type": "input",
     "text": "Which number is halfway between 63 200 and 63 300?<svg viewBox=\"0 0 400 84\" style=\"width:100%;max-width:460px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"30\" y1=\"40\" x2=\"370\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"26\" x2=\"45\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"76\" y1=\"33\" x2=\"76\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"107\" y1=\"33\" x2=\"107\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"138\" y1=\"33\" x2=\"138\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"169\" y1=\"33\" x2=\"169\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"26\" x2=\"200\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"231\" y1=\"33\" x2=\"231\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"262\" y1=\"33\" x2=\"262\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"293\" y1=\"33\" x2=\"293\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"324\" y1=\"33\" x2=\"324\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"26\" x2=\"355\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"52\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">63 200</text><text x=\"348\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">63 300</text></svg>",
     "answer": "63 250",
     "topic": "Ordering and comparing"
    },
    {
     "type": "input",
     "text": "What is the next number? 998 750; 999 000; 999 250; …",
     "answer": "999 500",
     "topic": "Ordering and comparing"
    },
    {
     "type": "mc",
     "text": "Which number is the biggest?",
     "options": [
      "101 999 999",
      "102 009 999",
      "102 010 000",
      "99 989 998"
     ],
     "answer": 2,
     "topic": "Ordering and comparing"
    },
    {
     "type": "input",
     "text": "Use each of the digits 4, 0, 9, 1, 7 and 3 once. What is the smallest 6-digit number you can make?",
     "answer": "103 479",
     "topic": "Ordering and comparing"
    },
    {
     "type": "input",
     "text": "How many whole numbers are there between 999 996 and 1 000 003? (Do not count these two.)",
     "answer": "6",
     "topic": "Ordering and comparing"
    }
   ]
  },
  {
   "id": 102,
   "chapter": 1,
   "name": "Rounding off",
   "fullName": "Rounding off to 5, 10, 100 and 1 000",
   "lesson": {
    "heading": "Rounding off to 5, 10, 100 and 1 000",
    "sub": "Chapter 1 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/vuvuzela.webp\" srcset=\"/assets/stickers/vuvuzela@2x.webp 2x\" alt=\"\"><p>The newspaper says 48&nbsp;000 people watched the match. The gates counted 47&nbsp;862. The newspaper is not lying: it <strong>rounded off</strong> to the nearest thousand.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Round off to 10, 100 or 1 000</div><p>Find the two multiples on either side and choose the <strong>closest</strong> one.<br>Quick rule: look at the digit to the <strong>right</strong> of the place you round to. 0, 1, 2, 3 or 4: round down. 5, 6, 7, 8 or 9: round up.<br>47 862 to the nearest 1 000 → 48 000<svg viewBox=\"0 0 400 84\" style=\"width:100%;max-width:460px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"30\" y1=\"40\" x2=\"370\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"26\" x2=\"45\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"76\" y1=\"33\" x2=\"76\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"107\" y1=\"33\" x2=\"107\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"138\" y1=\"33\" x2=\"138\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"169\" y1=\"33\" x2=\"169\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"26\" x2=\"200\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"231\" y1=\"33\" x2=\"231\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"262\" y1=\"33\" x2=\"262\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"293\" y1=\"33\" x2=\"293\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"324\" y1=\"33\" x2=\"324\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"26\" x2=\"355\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"52\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">47 000</text><text x=\"348\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">48 000</text><text x=\"200\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">47 500</text><circle cx=\"312.2\" cy=\"40\" r=\"8\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/></svg></p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Round off to 5</div><p>The answer must end in 0 or 5.<br>1 237 lies between 1 235 and 1 240. It is 2 away from 1 235 and 3 away from 1 240, so it rounds off to <strong>1 235</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Estimate first</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Estimate 4 892 + 7 137 to the nearest thousand.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>4 892 → 5 000 and 7 137 → 7 000</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>5 000 + 7 000 = 12 000</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The exact answer is 4 892 + 7 137 = 12 029, so the estimate is good.</span></div></div><div class=\"g4-sim\" id=\"g7-s102\"><h4>🎮 Between Two Multiples</h4><p class=\"how\">Find the multiple below and above. Then round off.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const u = [5, 10, 100, 1000][rnd(0, 3)]; let v; do v = u < 100 ? rnd(101, 9999) : rnd(10001, 999999); while (v % u === 0); const lo = v - v % u, hi = lo + u; return { k: u, u, v, lo, hi, w: [lo * 100, hi * 100, (v - lo < hi - v ? lo : hi) * 100] }; }\"},\"N\":{\"__fn\":\"v => String(v).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"nl\":{\"__fn\":\"(lo, hi, v, mid, w) => { const X = x => 45 + (x - lo) / (hi - lo) * 310; let g = '<line x1=\\\"30\\\" y1=\\\"40\\\" x2=\\\"370\\\" y2=\\\"40\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\"/>'; for (let i = 0; i <= 10; i++) g += '<line x1=\\\"' + (45 + i * 31) + '\\\" y1=\\\"' + (i % 5 ? 33 : 26) + '\\\" x2=\\\"' + (45 + i * 31) + '\\\" y2=\\\"' + (i % 5 ? 47 : 54) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"' + (i % 5 ? 1.5 : 3) + '\\\"/>'; const n = u => String(u).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), t = (x, s) => '<text x=\\\"' + x + '\\\" y=\\\"76\\\" font-size=\\\"15\\\" font-weight=\\\"700\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + s + '</text>'; g += t(52, n(lo)) + t(348, n(hi)) + (mid ? t(200, n((lo + hi) / 2)) : ''); if (v !== null) g += '<circle cx=\\\"' + X(v).toFixed(1) + '\\\" cy=\\\"40\\\" r=\\\"8\\\" fill=\\\"#f59e0b\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; return '<svg viewBox=\\\"0 0 400 84\\\" style=\\\"width:100%;max-width:' + (w || 460) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + L.N(d.v) + '</div><p>' + L.f(0, L.N(d.u)) + '</p>' + L.nl(0, 1, (d.v - d.lo) / d.u).replace(/<text[^>]*>[^<]*<\\\\/text>/g, '') + L.inp(0, L.f(1, L.N(d.u)), '', 120) + L.inp(1, L.f(2, L.N(d.u)), '', 120) + L.inp(2, L.f(3), '', 120)\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(4, L.N(d.u)) : i === 1 ? L.f(5, L.N(d.u)) : L.f(6, d.v - d.lo, d.hi - d.v)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.N(d.v), L.N(d.w[2] / 100))\"},\"ask\":\"The dot shows where the number is.\",\"t\":[\"Round off to the nearest {0}.\",\"The multiple of {0} just below\",\"The multiple of {0} just above\",\"Rounded off\",\"Count in steps of {0}. Which multiple do you pass just before this number?\",\"Add {0} to the multiple below.\",\"The number is {0} from the one below and {1} from the one above. Choose the closest (halfway goes up).\",\"Correct! {0} rounds off to {1}.\"]}), document.getElementById('g7-s102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Round off only once. 1 449 to the nearest 1 000 is 1 000. If you first make it 1 450, then 1 500, then 2 000, you go wrong.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Round off 6 384 to the nearest 10.",
     "answer": "6 380",
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round off 25 650 to the nearest 100.",
     "answer": "25 700",
     "topic": "Rounding off"
    },
    {
     "type": "mc",
     "text": "Round off 8 273 to the nearest 5.",
     "options": [
      "8 273",
      "8 275",
      "8 280",
      "8 270"
     ],
     "answer": 1,
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round off 399 528 to the nearest 1 000.",
     "answer": "400 000",
     "topic": "Rounding off"
    },
    {
     "type": "mc",
     "text": "Which is the best estimate of 612 × 38?",
     "options": [
      "2 400",
      "24 000",
      "18 000",
      "240 000"
     ],
     "answer": 1,
     "topic": "Rounding off"
    },
    {
     "type": "mc",
     "text": "A number rounds off to 3 500 (nearest 100). Which number can it be?",
     "options": [
      "3 451",
      "3 449",
      "3 550",
      "3 561"
     ],
     "answer": 0,
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "What is the biggest whole number that rounds off to 70 000 (nearest 1 000)?",
     "answer": "70 499",
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "A hall has 28 rows of 43 chairs. Round both numbers off to the nearest 10 and multiply. How far is your estimate from the exact number of chairs?",
     "answer": "4",
     "topic": "Rounding off"
    }
   ]
  },
  {
   "id": 103,
   "chapter": 1,
   "name": "Properties of numbers",
   "fullName": "Properties that make calculating easier",
   "lesson": {
    "heading": "Properties that make calculating easier",
    "sub": "Chapter 1 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ant.webp\" srcset=\"/assets/stickers/ant@2x.webp 2x\" alt=\"\"><p>What is 25 × 37 × 4? If you start on the left, it is hard work. Change the order and it takes two seconds: 25 × 4 = 100, so the answer is 3&nbsp;700. The <strong>properties</strong> tell you when this is allowed.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The three big properties</div><p><strong>Commutative:</strong> the order may change. a + b = b + a and a × b = b × a<br><strong>Associative:</strong> the grouping may change. (a + b) + c = a + (b + c) and (a × b) × c = a × (b × c)<br><strong>Distributive:</strong> multiply each part. a × (b + c) = a × b + a × c<br>Subtraction and division are <strong>not</strong> commutative: 8 − 3 is not the same as 3 − 8.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 0, 1 and inverse operations</div><p>Adding <strong>0</strong> changes nothing: t + 0 = t. Multiplying by <strong>1</strong> changes nothing: t × 1 = t.<br>Addition and subtraction undo each other. So do multiplication and division.<br>33 + 99 = 132, so 132 − 99 = 33. Use this to <strong>check</strong> your answers.<br>You may never divide by 0.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Use the distributive property</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>16 × 98 = 16 × (100 − 2)</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>16 × 100 = 1 600 and 16 × 2 = 32</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 600 − 32 = 1 568</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Use it backwards</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>9 × 64 + 9 × 36: both parts have a 9.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>9 × (64 + 36) = 9 × 100</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>9 × 100 = 900</span></div></div><div class=\"g4-sim\" id=\"g7-s103\"><h4>🎮 Quick Thinker</h4><p class=\"how\">Use a property. No calculator and no long sums!</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const k = rnd(0, 2), a = rnd(6, 39); if (k === 0) { const c = rnd(1, 3); return { k, a, c, w: [a * 1e4, a * c * 100, a * (100 - c) * 100] }; } if (k === 1) { const p = [[25, 4], [5, 20], [50, 2], [125, 8]][rnd(0, 3)]; return { k, a, b: p[0], c: p[1], w: [p[0] * p[1] * 100, a * p[0] * p[1] * 100] }; } const b = rnd(11, 89); return { k, a, b, c: 100 - b, w: [1e4, a * 1e4] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + (d.k === 0 ? d.a + ' × ' + (100 - d.c) : d.k === 1 ? d.b + ' × ' + d.a + ' × ' + d.c : d.a + ' × ' + d.b + ' + ' + d.a + ' × ' + d.c) + '</div><p>' + L.f(d.k) + '</p>' + (d.k === 0 ? L.inp(0, d.a + ' × 100 =') + L.inp(1, d.a + ' × ' + d.c + ' =') : L.inp(0, d.k === 1 ? d.b + ' × ' + d.c + ' =' : d.b + ' + ' + d.c + ' =')) + L.inp(d.w.length - 1, L.f(3))\"},\"err\":{\"__fn\":\"(i, d, L) => i < d.w.length - 1 ? L.f(4) : L.f(5 + d.k, d.a)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8 + d.k)\"},\"ask\":\"Do the small steps first.\",\"t\":[\"Think of 100 minus a little.\",\"Change the order: which two numbers make a round number?\",\"Both parts have the same factor. Take it out.\",\"Answer\",\"Check this small step again.\",\"Subtract the second answer from the first one.\",\"Multiply the round number by {0}.\",\"Multiply {0} by 100.\",\"Correct! That was the distributive property.\",\"Correct! You used the commutative and associative properties.\",\"Correct! You used the distributive property backwards.\"]}), document.getElementById('g7-s103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Look at the whole sum before you start. Search for pairs that make 10, 100 or 1 000, like 25 and 4 or 125 and 8.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which property is this? 51 + (19 + 46) = (51 + 19) + 46",
     "options": [
      "distributive",
      "inverse",
      "commutative",
      "associative"
     ],
     "answer": 3,
     "topic": "Properties of numbers"
    },
    {
     "type": "input",
     "text": "Complete: 478 + □ = 478",
     "answer": "0",
     "topic": "Properties of numbers"
    },
    {
     "type": "input",
     "text": "Use 20 × 55 = 1 100 to find 1 100 ÷ 55.",
     "answer": "20",
     "topic": "Properties of numbers"
    },
    {
     "type": "input",
     "text": "Work out the easy way: 4 × 89 × 25",
     "answer": "8 900",
     "topic": "Properties of numbers"
    },
    {
     "type": "mc",
     "text": "Which one equals 7 × 103?",
     "options": [
      "7 + 100 × 3",
      "7 × 100 × 3",
      "7 × 100 + 7 × 3",
      "7 × 100 + 3"
     ],
     "answer": 2,
     "topic": "Properties of numbers"
    },
    {
     "type": "input",
     "text": "Work out: 38 × 47 + 38 × 53",
     "answer": "3 800",
     "topic": "Properties of numbers"
    },
    {
     "type": "mc",
     "text": "Which statement is NOT true?",
     "options": [
      "Changing the order in 20 × 8 gives the same answer.",
      "20 × (8 − 3) is the same as 20 × 8 − 20 × 3.",
      "20 − (8 − 3) is the same as (20 − 8) − 3.",
      "20 × 1 is the same as 20."
     ],
     "answer": 2,
     "topic": "Properties of numbers"
    },
    {
     "type": "input",
     "text": "A shop sells 49 caps at R35 each and 49 scarves at R65 each. How much money is that in total?",
     "answer": "R4 900",
     "altAnswers": [
      "4900",
      "4 900"
     ],
     "topic": "Properties of numbers"
    }
   ]
  },
  {
   "id": 104,
   "chapter": 1,
   "name": "Add, subtract and multiply",
   "fullName": "Adding, subtracting and multiplying in columns",
   "lesson": {
    "heading": "Adding, subtracting and multiplying in columns",
    "sub": "Chapter 1 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cement-bag.webp\" srcset=\"/assets/stickers/cement-bag@2x.webp 2x\" alt=\"\"><p>A factory makes 2&nbsp;346 bricks an hour and works 24 hours a day. Is that more or less than 50&nbsp;000 bricks a day? Estimate first, then work it out in columns.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Columns</div><p><span class='g4-col' style='display:block;font-size:20px;max-width:330px;box-sizing:border-box;margin:8px 0'>  342 806\n+  59 377\n─────────\n  402 183</span>Write units under units and tens under tens.<br>Check with the inverse: 402 183 − 59 377 = 342 806</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Multiply by a 2-digit number</div><p><span class='g4-col' style='display:block;font-size:20px;max-width:330px;box-sizing:border-box;margin:8px 0'>   2 346\n×     24\n────────\n   9 384   × 4\n  46 920   × 20\n────────\n  56 304</span>Break the second number up: 24 = 20 + 4. Multiply by each part and add.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Subtract across zeros</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>500 000 − 168 427</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Take 1 away from both numbers: 499 999 − 168 426. Now you never have to borrow.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>499 999 − 168 426 = 331 573</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Check: 331 573 + 168 427 = 500 000</span></div></div><div class=\"g4-sim\" id=\"g7-s104\"><h4>🎮 Two Rows</h4><p class=\"how\">Multiply by the units, then by the tens. Then add. You may use paper.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const a = rnd(1012, 6987), t = rnd(1, 6), u = rnd(2, 9); return { k: u, a, t, u, b: t * 10 + u, w: [a * u * 100, a * t * 1000, a * (t * 10 + u) * 100] }; }\"},\"N\":{\"__fn\":\"v => String(v).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + L.N(d.a) + ' × ' + d.b + '</div>' + L.inp(0, L.N(d.a) + ' × ' + d.u + ' =', '', 120) + L.inp(1, L.N(d.a) + ' × ' + d.t * 10 + ' =', '', 120) + L.inp(2, L.f(0), '', 120)\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(i + 1, d.u, d.t)\"},\"ok\":{\"__fn\":\"(d, L) => { const a = Math.round(d.a / 1000) * 1000, b = Math.round(d.b / 10) * 10; return L.f(4, L.N(a), b, L.N(a * b)); }\"},\"ask\":\"Estimate first. Then work it out.\",\"t\":[\"Add the two rows\",\"Multiply by {0} from right to left. Did you add what you carried?\",\"Multiply by {1}. Then write a 0 at the end, because it is tens.\",\"Both rows are right. Add them, units under units.\",\"Correct! The estimate is {0} × {1} = {2}. Does your answer make sense?\"]}), document.getElementById('g7-s104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>For very big numbers a calculator is fine. Still estimate first, because one wrong key gives a wrong answer very quickly.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Work out: 238 416 + 57 895",
     "answer": "296 311",
     "topic": "Add, subtract and multiply"
    },
    {
     "type": "input",
     "text": "Work out: 703 052 − 418 677",
     "answer": "284 375",
     "topic": "Add, subtract and multiply"
    },
    {
     "type": "input",
     "text": "Work out: 1 508 × 36",
     "answer": "54 288",
     "topic": "Add, subtract and multiply"
    },
    {
     "type": "mc",
     "text": "Sam says the answer of 2 946 × 52 is 15 319. How can you see quickly that this is wrong?",
     "options": [
      "You cannot multiply such big numbers.",
      "The answer must be about 150 000.",
      "The answer is too big.",
      "The answer must end in 8."
     ],
     "answer": 1,
     "topic": "Add, subtract and multiply"
    },
    {
     "type": "input",
     "text": "What number must you add to 468 250 to get 1 000 000?",
     "answer": "531 750",
     "topic": "Add, subtract and multiply"
    },
    {
     "type": "input",
     "text": "A water tanker carries 4 750 litres. It makes 18 trips. How many litres is that?",
     "answer": "85 500",
     "topic": "Add, subtract and multiply"
    },
    {
     "type": "input",
     "text": "Town A has 345 600 people. Town B has 58 900 fewer. How many people live in the two towns together?",
     "answer": "632 300",
     "topic": "Add, subtract and multiply"
    },
    {
     "type": "input",
     "text": "Tickets cost R85 for adults and R45 for children. 1 240 adults and 1 860 children come. How much money comes in?",
     "answer": "R189 100",
     "altAnswers": [
      "189100",
      "189 100"
     ],
     "topic": "Add, subtract and multiply"
    }
   ]
  },
  {
   "id": 105,
   "chapter": 1,
   "name": "Long division",
   "fullName": "Dividing by 2-digit numbers",
   "lesson": {
    "heading": "Dividing by 2-digit numbers",
    "sub": "Chapter 1 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/truck.webp\" srcset=\"/assets/stickers/truck@2x.webp 2x\" alt=\"\"><p>A truck can carry 36 fridges. A shop ordered 1&nbsp;000 fridges. How many trips must the truck make? Division gives the answer, but the <strong>remainder</strong> matters too.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Long division: 4 968 ÷ 23</div><p><span class='g4-col' style='display:block;font-size:20px;max-width:330px;box-sizing:border-box;margin:8px 0'>      216\n   ┌─────\n23 │ 4 968\n    −4 6     2 × 23\n    ────\n      36\n     −23     1 × 23\n     ───\n     138\n    −138     6 × 23\n    ────\n       0</span>Divide, multiply, subtract, bring down the next digit. Then do it again.<br>Check: 216 × 23 = 4 968</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The remainder</div><p>1 000 ÷ 36 gives 27 remainder 28, because 27 × 36 = 972 and 1 000 − 972 = 28.<br>The truck needs 27 full trips and <strong>one more</strong> for the last 28 fridges: 28 trips.<br>The remainder must always be smaller than the number you divide by.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Build a clue board: 3 094 ÷ 38</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2 × 38 = 76; 5 × 38 = 190; 8 × 38 = 304</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>38 goes 8 times into 309: 309 − 304 = 5</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Bring down the 4. 38 goes once into 54: 54 − 38 = 16</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The answer is 81 remainder 16. Check: 81 × 38 + 16 = 3 094</span></div></div><div class=\"g4-sim\" id=\"g7-s105\"><h4>🎮 Divide and Check</h4><p class=\"how\">Use the clue board. Work on paper, then check with multiplication.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { let d; do d = rnd(12, 48); while (d % 10 === 0); const Q = rnd(31, 180), r = rnd(0, 3) ? rnd(1, d - 1) : 0; return { k: d, d, N: Q * d + r, Q, r, w: [Q * 100, r * 100, Q * d * 100] }; }\"},\"N\":{\"__fn\":\"v => String(v).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + L.N(d.N) + ' ÷ ' + d.d + '</div><p style=\\\"font-size:16px;opacity:.85\\\">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => '<span style=\\\"white-space:nowrap\\\">' + i + ' × ' + d.d + ' = ' + i * d.d + '</span>').join('; ') + '</p>' + L.inp(0, L.f(0)) + L.inp(1, L.f(1)) + L.inp(2, L.f(2, d.d))\"},\"err\":{\"__fn\":\"(i, d, L) => { const g = Math.floor(d.Q / 10) * 10; return i === 0 ? L.f(3, g, L.N(g * d.d)) : i === 1 ? L.f(4, d.Q, d.d) : L.f(5, d.Q, d.d); }\"},\"ok\":{\"__fn\":\"(d, L) => L.f(6, L.N(d.Q * d.d), d.r, L.N(d.N))\"},\"ask\":\"How many times does it go into the first digits?\",\"t\":[\"Answer (without the remainder)\",\"Remainder (0 if there is none)\",\"Check: answer × {0}\",\"Not yet. {0} groups use up {1}. How many more groups fit into what is left?\",\"The answer is right. Work out {0} × {1} and see how much is left.\",\"Multiply {0} by {1}.\",\"Correct! {0} + {1} = {2}\"]}), document.getElementById('g7-s105')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>If the number does not fit, write a 0 in the answer. 7 344 ÷ 36 = 204, not 24.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Work out: 864 ÷ 24",
     "answer": "36",
     "topic": "Long division"
    },
    {
     "type": "input",
     "text": "Work out: 5 265 ÷ 27",
     "answer": "195",
     "topic": "Long division"
    },
    {
     "type": "input",
     "text": "What is the remainder of 2 000 ÷ 45?",
     "answer": "20",
     "topic": "Long division"
    },
    {
     "type": "mc",
     "text": "Work out: 9 180 ÷ 45",
     "options": [
      "204",
      "240",
      "2 004",
      "24"
     ],
     "answer": 0,
     "topic": "Long division"
    },
    {
     "type": "mc",
     "text": "Estimate 6 123 ÷ 29.",
     "options": [
      "2 000",
      "2",
      "20",
      "200"
     ],
     "answer": 3,
     "topic": "Long division"
    },
    {
     "type": "input",
     "text": "A bus takes 65 people. How many buses are needed for 1 500 people?",
     "answer": "24",
     "topic": "Long division"
    },
    {
     "type": "input",
     "text": "A number divided by 32 gives 147 remainder 9. What is the number?",
     "answer": "4 713",
     "topic": "Long division"
    },
    {
     "type": "input",
     "text": "A baker makes 2 500 rolls and packs them in bags of 12. Each full bag sells for R18. How much money do the full bags bring in?",
     "answer": "R3 744",
     "altAnswers": [
      "3744",
      "3 744"
     ],
     "topic": "Long division"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 1,
  "chapterName": "Whole Numbers",
  "topics": [
   {
    "name": "Ordering and comparing",
    "questions": [
     {
      "num": "1",
      "text": "Write from the smallest to the biggest.",
      "parts": [
       {
        "label": "a)",
        "text": "540 209; 504 920; 540 290; 504 902",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "87 654 321; 187 654 312; 187 645 321",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Fill in &lt;, = or &gt;.",
      "parts": [
       {
        "label": "a)",
        "text": "247 889 □ 247 898",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "3 000 000 □ 2 999 999",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "45 million □ 45 000 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Work with the number 613 407 258.",
      "parts": [
       {
        "label": "a)",
        "text": "What is the value of the 4?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Write the number that is 1 000 000 more.",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Write the number that is 10 000 less.",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Rounding off",
    "questions": [
     {
      "num": "4",
      "text": "Round off 64 857 to the nearest:",
      "parts": [
       {
        "label": "a)",
        "text": "5",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "10",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "100",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "1 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "Estimate by rounding off to the nearest 100. Then work out the exact answer.",
      "parts": [
       {
        "label": "a)",
        "text": "3 981 − 1 207",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "689 × 5",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Round off to the nearest R5.",
      "parts": [
       {
        "label": "a)",
        "text": "R1 998",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "R432",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Properties of numbers",
    "questions": [
     {
      "num": "7",
      "text": "Use a property to work out each answer without a calculator. Show your steps.",
      "parts": [
       {
        "label": "a)",
        "text": "23 × 99",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "125 × 17 × 8",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "64 × 12 − 54 × 12",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Name the property or the fact.",
      "parts": [
       {
        "label": "a)",
        "text": "33 + 99 = 99 + 33",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "4 × (12 + 9) = 4 × 12 + 4 × 9",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "615 × 1 = 615",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Add, subtract and multiply",
    "questions": [
     {
      "num": "9",
      "text": "Work out. Check each answer with the inverse operation or an estimate.",
      "parts": [
       {
        "label": "a)",
        "text": "624 918 + 187 365",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "900 000 − 345 678",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "3 067 × 48",
        "marks": 3
       }
      ]
     },
     {
      "num": "10",
      "text": "A farmer has 6 250 trees. Each tree gives 64 kg of oranges.",
      "parts": [
       {
        "label": "a)",
        "text": "How many kilograms is that?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "The farmer has sold 285 900 kg. How much is left?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Long division",
    "questions": [
     {
      "num": "11",
      "text": "Work out with long division. Check each answer.",
      "parts": [
       {
        "label": "a)",
        "text": "7 812 ÷ 36",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "5 000 ÷ 64",
        "marks": 3
       }
      ]
     },
     {
      "num": "12",
      "text": "A school has R9 500 to buy textbooks at R78 each.",
      "parts": [
       {
        "label": "a)",
        "text": "How many books can it buy?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How much money is left?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "How much more money is needed to buy one more book?",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 1,
  "chapterName": "Chapter 1 — Whole Numbers",
  "topics": [
   {
    "name": "Ordering and comparing",
    "answers": [
     {
      "num": "Q1a",
      "ans": "504 902; 504 920; 540 209; 540 290",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "87 654 321; 187 645 321; 187 654 312",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "&lt;",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "&gt;",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "=",
      "note": ""
     },
     {
      "num": "Q3a",
      "ans": "400 000",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "614 407 258",
      "note": ""
     },
     {
      "num": "Q3c",
      "ans": "613 397 258",
      "note": "613 407 258 − 10 000 = 613 397 258"
     }
    ]
   },
   {
    "name": "Rounding off",
    "answers": [
     {
      "num": "Q4a",
      "ans": "64 855",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "64 860",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "64 900",
      "note": ""
     },
     {
      "num": "Q4d",
      "ans": "65 000",
      "note": ""
     },
     {
      "num": "Q5a",
      "ans": "2 774",
      "note": "Estimate: 4 000 − 1 200 = 2 800"
     },
     {
      "num": "Q5b",
      "ans": "3 445",
      "note": "Estimate: 700 × 5 = 3 500"
     },
     {
      "num": "Q6a",
      "ans": "R2 000",
      "note": ""
     },
     {
      "num": "Q6b",
      "ans": "R430",
      "note": ""
     }
    ]
   },
   {
    "name": "Properties of numbers",
    "answers": [
     {
      "num": "Q7a",
      "ans": "2 277",
      "note": "2 300 − 23 = 2 277"
     },
     {
      "num": "Q7b",
      "ans": "17 000",
      "note": "125 × 8 = 1 000; 1 000 × 17 = 17 000"
     },
     {
      "num": "Q7c",
      "ans": "120",
      "note": "10 × 12 = 120"
     },
     {
      "num": "Q8a",
      "ans": "commutative property of addition",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "distributive property",
      "note": ""
     },
     {
      "num": "Q8c",
      "ans": "multiplying by 1 changes nothing (1 is the identity element)",
      "note": ""
     }
    ]
   },
   {
    "name": "Add, subtract and multiply",
    "answers": [
     {
      "num": "Q9a",
      "ans": "812 283",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "554 322",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "147 216",
      "note": "24 536 + 122 680 = 147 216"
     },
     {
      "num": "Q10a",
      "ans": "400 000 kg",
      "note": "25 000 + 375 000 = 400 000"
     },
     {
      "num": "Q10b",
      "ans": "114 100 kg",
      "note": "400 000 − 285 900 = 114 100"
     }
    ]
   },
   {
    "name": "Long division",
    "answers": [
     {
      "num": "Q11a",
      "ans": "217",
      "note": "217 × 36 = 7 812"
     },
     {
      "num": "Q11b",
      "ans": "78 remainder 8",
      "note": "78 × 64 = 4 992; 5 000 − 4 992 = 8"
     },
     {
      "num": "Q12a",
      "ans": "121",
      "note": "121 × 78 = 9 438"
     },
     {
      "num": "Q12b",
      "ans": "R62",
      "note": "9 500 − 9 438 = 62"
     },
     {
      "num": "Q12c",
      "ans": "R16",
      "note": "78 − 62 = 16"
     }
    ]
   }
  ]
 }
});
