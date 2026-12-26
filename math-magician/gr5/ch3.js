// Math Magician — Grade 5, Chapter 3 (Multiplication and Division)
// Generated from one bilingual source (scripts/math-gr5/gen_ch3.js); edit both languages there.
MathMagician.registerChapter(3, {
 "topics": [
  {
   "id": 301,
   "chapter": 3,
   "name": "Multiplying with zeros",
   "fullName": "Multiplying by multiples of 10, 100 and 1 000",
   "lesson": {
    "heading": "Multiplying by multiples of 10, 100 and 1 000",
    "sub": "Chapter 3 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bee.webp\" srcset=\"/assets/stickers/bee@2x.webp 2x\" alt=\"\"><p>A hive has 7&nbsp;000 bees. Six hives have <strong>6 × 7&nbsp;000</strong> bees. You can work that out in your head: <strong>42&nbsp;000</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Multiplying by 10, 100, 1 000 and 10 000</div><p>Multiplying by 10 moves every digit one place to the left, so a 0 fills the units place. By 100 the digits move two places, by 1&nbsp;000 three places and by 10&nbsp;000 four places: <span class=\"math\">7 × 10 = 70</span>, <span class=\"math\">7 × 100 = 700</span>, <span class=\"math\">7 × 1&nbsp;000 = 7&nbsp;000</span>, <span class=\"math\">7 × 10&nbsp;000 = 70&nbsp;000</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Multiples of 10, 100 and 1 000</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">6 × 4&nbsp;000</span>: <span class=\"math\">6 × 4 = 24</span>, and 4&nbsp;000 has 3 zeros → <strong>24&nbsp;000</strong></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">30 × 40</span>: <span class=\"math\">3 × 4 = 12</span>, and there are 2 zeros altogether → <strong>1&nbsp;200</strong></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Double and halve: <span class=\"math\">25 × 16 = 50 × 8 = 100 × 4 = 400</span></span></div></div><div class=\"g4-sim\" id=\"g5-s301\"><h4>🎮 Zero Machine</h4><p class=\"how\">Multiply the digits that are not zero, then count the zeros and put them all back.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:28px\"></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"answer\" style=\"width:160px\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');\n  let a = 0, b = 0, da = 0, db = 0, za = 0, zb = 0;\n  function fresh() {\n    da = rnd(2, 9); db = rnd(2, 9);\n    if (Math.random() < 0.5) { za = 0; zb = rnd(1, 4); } else { za = rnd(1, 2); zb = rnd(1, 3); }\n    a = da * Math.pow(10, za); b = db * Math.pow(10, zb);\n    task.textContent = fmt(a) + ' × ' + fmt(b) + ' = ?';\n    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const v = num(inp.value), ans = a * b;\n    if (v === null) return;\n    out.className = 'g4-out ' + (v === ans ? 'good' : 'bad');\n    out.innerHTML = L.res(v === ans, da + ' × ' + db + ' = ' + da * db, za + zb, fmt(ans));\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"ask\":\"Type the answer and tap Check.\",\"res\":{\"__fn\":\"(ok, core, z, ans) => (ok ? 'Correct! ' : 'Not quite. ') + 'First ' + core + ', then put back the ' + z + (z === 1 ? ' zero' : ' zeros') + ': <b>' + ans + '</b>.'\"}}), document.getElementById('g5-s301')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Careful when the digits make a 0 themselves: <span class=\"math\">50 × 600</span> → <span class=\"math\">5 × 6 = 30</span>, plus 3 zeros → 30&nbsp;000 (four zeros in the answer).</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "8 × 1 000 = ?",
     "answer": "8 000",
     "topic": "Multiplying with zeros"
    },
    {
     "type": "input",
     "text": "9 × 3 000 = ?",
     "answer": "27 000",
     "topic": "Multiplying with zeros"
    },
    {
     "type": "input",
     "text": "20 × 70 = ?",
     "answer": "1 400",
     "topic": "Multiplying with zeros"
    },
    {
     "type": "input",
     "text": "9 × 70 000 = ?",
     "answer": "630 000",
     "topic": "Multiplying with zeros"
    },
    {
     "type": "mc",
     "text": "Which is equal to 40 × 500?",
     "options": [
      "20 000",
      "200 000",
      "4 500",
      "2 000"
     ],
     "answer": 0,
     "topic": "Multiplying with zeros"
    },
    {
     "type": "input",
     "text": "450 × 10 = ?",
     "answer": "4 500",
     "topic": "Multiplying with zeros"
    },
    {
     "type": "input",
     "text": "Double and halve to work out 45 × 16.",
     "answer": "720",
     "topic": "Multiplying with zeros"
    },
    {
     "type": "input",
     "text": "A box holds 200 pencils. How many pencils are there in 30 boxes?",
     "answer": "6 000",
     "topic": "Multiplying with zeros"
    }
   ]
  },
  {
   "id": 302,
   "chapter": 3,
   "name": "Multiples and factors",
   "fullName": "Multiples and factors of 2-digit numbers",
   "lesson": {
    "heading": "Multiples and factors of 2-digit numbers",
    "sub": "Chapter 3 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/nest-eggs.webp\" srcset=\"/assets/stickers/nest-eggs@2x.webp 2x\" alt=\"\"><p>Can 24 eggs be packed in equal rows? In rows of 6, yes: 4 rows. In rows of 5, no: 4 eggs are left over. So 6 is a <strong>factor</strong> of 24, and 5 is not.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Multiples and factors</div><p>The <strong>multiples</strong> of 12 are the answers in the 12 times table: 12, 24, 36, 48, 60, … A <strong>factor</strong> divides into a number with nothing left over. 6 is a factor of 24 because <span class=\"math\">24 ÷ 6 = 4</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find all the factors of 24 in pairs</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">1 × 24</span>, <span class=\"math\">2 × 12</span>, <span class=\"math\">3 × 8</span>, <span class=\"math\">4 × 6</span>. 5 does not work, and after 4 × 6 the pairs repeat.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>So the factors of 24 are <strong>1, 2, 3, 4, 6, 8, 12 and 24</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Common multiple: 24 is a multiple of both 6 and 8 (and the smallest one).</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Factors of 16, and common factors of 16 and 24</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The pairs for 16 are <span class=\"math\">1 × 16</span>, <span class=\"math\">2 × 8</span> and <span class=\"math\">4 × 4</span>. In 4 × 4 the 4 is used twice, but we count it <strong>once</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>So 16 has 5 factors: <strong>1, 2, 4, 8 and 16</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>A <strong>common factor</strong> is in both lists. The factors of 24 are 1, 2, 3, 4, 6, 8, 12 and 24, so the common factors of 16 and 24 are <strong>1, 2, 4 and 8</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s302\"><h4>🎮 Factor Rectangles</h4><p class=\"how\">Put the dots in rows of the same length. If they make a full rectangle with none left over, the row length is a factor.</p><p class=\"g4-big\" data-k=\"task\" style=\"font-size:22px;margin:4px 0\"></p><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"w\" inputmode=\"numeric\" aria-label=\"row length\" style=\"width:90px\"><button class=\"g4-btn\" data-k=\"try\">Try</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 60\" role=\"img\" aria-label=\"dots\"></svg></div><p data-k=\"found\" style=\"font-size:19px;margin:6px 0;min-height:26px\"></p><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const svg = q(root, 'svg'), inp = q(root, 'w'), out = q(root, 'out'), found = q(root, 'found'), task = q(root, 'task');\n  const POOL = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 54, 60];\n  let n = 12, pairs = [], got = new Set();\n  function fresh() {\n    n = POOL[rnd(0, POOL.length - 1)];\n    pairs = []; for (let w = 1; w * w <= n; w++) if (n % w === 0) pairs.push(w);\n    got = new Set(); task.textContent = L.task(n); found.textContent = ''; svg.innerHTML = ''; inp.value = '';\n    out.className = 'g4-out'; out.innerHTML = L.ask(pairs.length);\n  }\n  function draw(w) {\n    const rows = Math.ceil(n / w), cols = w, gap = Math.min(30, 380 / Math.max(cols, 1), 200 / rows), r = Math.max(2.5, gap * 0.36);\n    let h = '';\n    for (let i = 0; i < n; i++) {\n      const x = 10 + gap / 2 + (i % cols) * gap, y = 10 + gap / 2 + Math.floor(i / cols) * gap;\n      const lone = n % w && Math.floor(i / cols) === rows - 1;\n      h += '<circle cx=\"' + x + '\" cy=\"' + y + '\" r=\"' + r + '\" fill=\"' + (lone ? '#f43f5e' : '#9ed43c') + '\"/>';\n    }\n    svg.setAttribute('viewBox', '0 0 400 ' + Math.max(60, rows * gap + 20));\n    svg.innerHTML = h;\n  }\n  function tryW() {\n    const w = num(inp.value);\n    if (w === null || w < 1 || w > n) { out.className = 'g4-out bad'; out.innerHTML = L.range(n); return; }\n    draw(w);\n    if (n % w) { out.className = 'g4-out bad'; out.innerHTML = L.no(w, Math.floor(n / w), n % w); return; }\n    const small = Math.min(w, n / w); got.add(small);\n    found.innerHTML = pairs.filter(p => got.has(p)).map(p => p + ' × ' + n / p).join('; ');\n    out.className = 'g4-out good';\n    out.innerHTML = got.size === pairs.length ? L.all(n, pairs.flatMap(p => p * p === n ? [p] : [p, n / p]).sort((x, y) => x - y).join(', ')) : L.yes(w, n / w, pairs.length - got.size);\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'try') tryW(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) tryW(); });\n  fresh();\n})(__rev({\"task\":{\"__fn\":\"n => 'Find all the factor pairs of ' + n + '.'\"},\"ask\":{\"__fn\":\"c => 'Type a row length and tap Try. ' + c + ' factor pairs are hiding.'\"},\"range\":{\"__fn\":\"n => 'Choose a number from 1 to ' + n + '.'\"},\"no\":{\"__fn\":\"(w, r, left) => 'Rows of ' + w + ' leave ' + left + ' dot' + (left === 1 ? '' : 's') + ' over (red). ' + w + ' is not a factor.'\"},\"yes\":{\"__fn\":\"(w, h, k) => 'A full rectangle: ' + w + ' × ' + h + '. ' + (k ? k + ' more pair' + (k === 1 ? '' : 's') + ' to find.' : '')\"},\"all\":{\"__fn\":\"(n, list) => 'You found them all! The factors of ' + n + ' are <b>' + list + '</b>.'\"}}), document.getElementById('g5-s302')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>1 is a factor of every number, and every number is a factor (and a multiple) of itself.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which number is a multiple of 7?",
     "options": [
      "72",
      "36",
      "54",
      "63"
     ],
     "answer": 3,
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "Write the 4th multiple of 15.",
     "answer": "60",
     "topic": "Multiples and factors"
    },
    {
     "type": "mc",
     "text": "Which list shows all the factors of 18?",
     "options": [
      "2, 3, 6, 9",
      "1, 18",
      "1, 2, 3, 6, 9, 18",
      "1, 2, 3, 9, 18"
     ],
     "answer": 2,
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "How many factors does 36 have?",
     "answer": "9",
     "topic": "Multiples and factors"
    },
    {
     "type": "mc",
     "text": "Which number is a factor of 56?",
     "options": [
      "6",
      "7",
      "9",
      "5"
     ],
     "answer": 1,
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "What is the biggest multiple of 9 that is smaller than 100?",
     "answer": "99",
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "What is the smallest number that is a multiple of both 6 and 9?",
     "answer": "18",
     "topic": "Multiples and factors"
    },
    {
     "type": "mc",
     "text": "Thabo has 48 sweets. He wants to put the same number of sweets in each bag, with none left over. Which bag size works?",
     "options": [
      "9 sweets",
      "12 sweets",
      "5 sweets",
      "7 sweets"
     ],
     "answer": 1,
     "topic": "Multiples and factors"
    }
   ]
  },
  {
   "id": 303,
   "chapter": 3,
   "name": "2-digit × 2-digit",
   "fullName": "Multiplying 2-digit by 2-digit numbers",
   "lesson": {
    "heading": "Multiplying 2-digit by 2-digit numbers",
    "sub": "Chapter 3 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sa-flag.webp\" srcset=\"/assets/stickers/sa-flag@2x.webp 2x\" alt=\"\"><p>A school hall has 34 rows with 26 chairs in each row. How many chairs? Split the numbers into <strong>tens and units</strong> and multiply the parts.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The area model: 34 × 26</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:18px;text-align:center\" aria-label=\"34 × 26\"><tr><th></th><th style=\"padding:4px 10px\">30</th><th style=\"padding:4px 10px\">4</th></tr><tr><th style=\"padding:4px 8px\">20</th><td style=\"border:2px solid #9ed43c;padding:12px 18px\">600</td><td style=\"border:2px solid #9ed43c;padding:12px 14px\">80</td></tr><tr><th style=\"padding:4px 8px\">6</th><td style=\"border:2px solid #9ed43c;padding:8px 18px\">180</td><td style=\"border:2px solid #9ed43c;padding:8px 14px\">24</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">600 + 180 + 80 + 24 = 884</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Breaking down one number (the distributive property)</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">34 × 26 = 34 × 20 + 34 × 6 = 680 + 204 = 884</span></span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Properties that help</div><p>Order does not matter: <span class=\"math\">26 × 34 = 34 × 26</span>. Group cleverly: <span class=\"math\">2 × 37 × 5 = 37 × (2 × 5) = 37 × 10 = 370</span>. Multiplying by 1 changes nothing: <span class=\"math\">1 × 58 = 58</span>.</p></div><div class=\"g4-sim\" id=\"g5-s303\"><h4>🎮 Area Model</h4><p class=\"how\">Each number is split into tens and units. Multiply to fill each part of the rectangle, then add the four parts.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:28px\"></div><div class=\"g4-stage\" data-k=\"svg\" style=\"padding:10px 6px\"></div><div class=\"g4-row\"><span style=\"font-size:20px\">Total =</span><input class=\"g4-input\" data-k=\"total\" inputmode=\"numeric\" aria-label=\"total\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), task = q(root, 'task');\n  let a = 0, b = 0, parts = [];\n  function fresh() {\n    do { a = rnd(12, 89); } while (a % 10 === 0);\n    do { b = rnd(12, 69); } while (b % 10 === 0);\n    const at = a - a % 10, au = a % 10, bt = b - b % 10, bu = b % 10;\n    parts = [at * bt, au * bt, at * bu, au * bu];\n    task.textContent = a + ' × ' + b;\n    // a rectangle split into four parts: the tens part is drawn wider than the units part\n    const cell = (i, big) => '<td style=\"padding:10px 4px;text-align:center;border:2px solid #9ed43c;background:rgba(158,212,60,' + (big ? 0.16 : 0.08) + ')\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.part + ' ' + (i + 1) + '\" style=\"width:100%;max-width:110px;padding:6px 4px;font-size:20px;text-align:center\"></td>';\n    const lab = (v, st) => '<th style=\"font-size:22px;color:#fff;font-weight:800;' + st + '\">' + v + '</th>';\n    svg.innerHTML = '<table style=\"width:100%;max-width:440px;border-collapse:collapse;margin:0 auto;table-layout:fixed\"><colgroup><col style=\"width:44px\"><col style=\"width:56%\"><col></colgroup>' +\n      '<tr><th></th>' + lab(at, 'padding-bottom:6px') + lab(au, 'padding-bottom:6px') + '</tr>' +\n      '<tr style=\"height:110px\">' + lab(bt, '') + cell(0, 1) + cell(1, 0) + '</tr><tr style=\"height:70px\">' + lab(bu, '') + cell(2, 0) + cell(3, 1) + '</tr></table>';\n    q(root, 'total').value = '';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const ins = [...svg.querySelectorAll('input')];\n    let bad = -1;\n    ins.forEach((x, i) => { const ok = num(x.value) === parts[i]; x.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });\n    const tot = q(root, 'total'), tOk = num(tot.value) === a * b; tot.style.borderColor = tOk ? '#22c55e' : '#f43f5e';\n    const at = a - a % 10, au = a % 10, bt = b - b % 10, bu = b % 10, f = [[at, bt], [au, bt], [at, bu], [au, bu]];\n    if (bad >= 0) { out.className = 'g4-out bad'; out.innerHTML = L.part1(f[bad][0], f[bad][1], fmt(parts[bad])); }\n    else if (!tOk) { out.className = 'g4-out bad'; out.innerHTML = L.tot(parts.map(fmt).join(' + '), fmt(a * b)); }\n    else { out.className = 'g4-out good'; out.innerHTML = L.good(a, b, parts.map(fmt).join(' + '), fmt(a * b)); }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"part\":\"part\",\"ask\":\"Fill in all four parts, then the total, and tap Check.\",\"part1\":{\"__fn\":\"(x, y, v) => 'Check that part: ' + x + ' × ' + y + ' = ' + v + '.'\"},\"tot\":{\"__fn\":\"(sum, v) => 'The parts are right. Now add them: ' + sum + ' = ' + v + '.'\"},\"good\":{\"__fn\":\"(a, b, sum, v) => 'Correct! ' + a + ' × ' + b + ' = ' + sum + ' = <b>' + v + '</b>.'\"}}), document.getElementById('g5-s303')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Estimate first: 34 × 26 is about 30 × 30 = 900, so 884 makes sense.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "23 × 12 = ?",
     "answer": "276",
     "topic": "2-digit × 2-digit"
    },
    {
     "type": "input",
     "text": "43 × 27 = ?",
     "answer": "1 161",
     "topic": "2-digit × 2-digit"
    },
    {
     "type": "input",
     "text": "45 × 30 = ?",
     "answer": "1 350",
     "topic": "2-digit × 2-digit"
    },
    {
     "type": "mc",
     "text": "Which shows 47 × 23 broken down correctly?",
     "options": [
      "47 × 20 + 47 × 3",
      "47 × 20 + 3",
      "40 × 20 + 7 × 3",
      "47 + 20 × 3"
     ],
     "answer": 0,
     "topic": "2-digit × 2-digit"
    },
    {
     "type": "input",
     "text": "68 × 54 = ?",
     "answer": "3 672",
     "topic": "2-digit × 2-digit"
    },
    {
     "type": "input",
     "text": "5 × 64 × 2 = ?",
     "answer": "640",
     "topic": "2-digit × 2-digit"
    },
    {
     "type": "mc",
     "text": "Which is the best estimate for 49 × 31?",
     "options": [
      "about 15 000",
      "about 800",
      "about 150",
      "about 1 500"
     ],
     "answer": 3,
     "topic": "2-digit × 2-digit"
    },
    {
     "type": "input",
     "text": "A bus has 52 seats. How many people can 24 of these buses carry?",
     "answer": "1 248",
     "topic": "2-digit × 2-digit"
    }
   ]
  },
  {
   "id": 304,
   "chapter": 3,
   "name": "Division with remainders",
   "fullName": "Dividing 3-digit by 1-digit numbers",
   "lesson": {
    "heading": "Dividing 3-digit by 1-digit numbers",
    "sub": "Chapter 3 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/pap-bowl.webp\" srcset=\"/assets/stickers/pap-bowl@2x.webp 2x\" alt=\"\"><p>A cook has 157 rolls to pack into bags of 4. How many full bags, and how many rolls are left? Divide: <strong>157 ÷ 4</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Divide by taking away chunks: 157 ÷ 4</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">4 × 30 = 120</span>, and <span class=\"math\">157 − 120 = 37</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">4 × 9 = 36</span>, and <span class=\"math\">37 − 36 = 1</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">30 + 9 = 39</span>, so <span class=\"math\">157 ÷ 4 = 39</span> remainder <strong>1</strong></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Break down the number: 648 ÷ 6</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">600 ÷ 6 = 100</span> and <span class=\"math\">48 ÷ 6 = 8</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">100 + 8 = 108</span></span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Check with multiplication</div><p>Multiply the answer by the number you divided by, then add the remainder: <span class=\"math\">39 × 4 + 1 = 156 + 1 = 157</span> ✓. The remainder must always be <strong>smaller</strong> than the number you divide by.</p></div><div class=\"g4-sim\" id=\"g5-s304\"><h4>🎮 Chunk It</h4><p class=\"how\">Division is taking away equal groups. Take away big chunks first (100 groups, 10 groups, …).</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:28px\"></div><p style=\"font-size:18px;margin:6px 0\">Left: <span class=\"g4-big\" data-k=\"left\" style=\"font-size:26px;color:#d9f99d\"></span></p><div class=\"g4-row\" data-k=\"pad\"></div><ul class=\"g4-steps\" data-k=\"hist\"></ul><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const task = q(root, 'task'), left = q(root, 'left'), pad = q(root, 'pad'), hist = q(root, 'hist'), out = q(root, 'out');\n  let n = 0, d = 0, rest = 0, qu = 0;\n  function fresh() {\n    d = rnd(3, 9); n = rnd(Math.max(100, d * 12), 999); rest = n; qu = 0;\n    task.textContent = fmt(n) + ' ÷ ' + d;\n    pad.innerHTML = [100, 50, 20, 10, 5, 2, 1].map(k => '<button class=\"g4-btn\" data-c=\"' + k + '\">− ' + fmt(d * k) + ' <small style=\"opacity:.7\">(' + d + ' × ' + k + ')</small></button>').join('');\n    hist.innerHTML = ''; draw(); out.className = 'g4-out'; out.innerHTML = L.ask(d);\n  }\n  function draw() { left.textContent = fmt(rest); }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (!t.dataset.c || rest < d) return;\n    const k = +t.dataset.c;\n    if (d * k > rest) { out.className = 'g4-out bad'; out.innerHTML = L.big(fmt(d * k), fmt(rest)); return; }\n    rest -= d * k; qu += k;\n    hist.innerHTML += '<li>− ' + fmt(d * k) + ' (' + d + ' × ' + k + ') → ' + fmt(rest) + '</li>'; draw();\n    if (rest < d) { out.className = 'g4-out good'; out.innerHTML = L.done(fmt(n), d, qu, rest); }\n    else { out.className = 'g4-out'; out.innerHTML = L.more(fmt(rest), qu); }\n  });\n  fresh();\n})(__rev({\"ask\":{\"__fn\":\"d => 'Take away chunks of ' + d + ' until less than ' + d + ' is left. Big chunks are quicker!'\"},\"big\":{\"__fn\":\"(c, r) => 'You cannot take away ' + c + ': only ' + r + ' is left. Try a smaller chunk.'\"},\"more\":{\"__fn\":\"(r, qu) => r + ' left. You have taken away ' + qu + ' groups so far.'\"},\"done\":{\"__fn\":\"(n, d, qu, r) => 'Done! ' + n + ' ÷ ' + d + ' = <b>' + qu + (r ? ' remainder ' + r : '') + '</b>. Check: ' + qu + ' × ' + d + (r ? ' + ' + r : '') + ' = ' + n + ' ✓'\"}}), document.getElementById('g5-s304')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Multiplication and division undo each other: if 23 × 3 = 69, then 69 ÷ 3 = 23.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "856 ÷ 8 = ?",
     "answer": "107",
     "topic": "Division with remainders"
    },
    {
     "type": "input",
     "text": "96 ÷ 4 = ?",
     "answer": "24",
     "topic": "Division with remainders"
    },
    {
     "type": "mc",
     "text": "193 ÷ 5 = ?",
     "options": [
      "38",
      "39 remainder 2",
      "38 remainder 3",
      "37 remainder 8"
     ],
     "answer": 2,
     "topic": "Division with remainders"
    },
    {
     "type": "input",
     "text": "735 ÷ 5 = ?",
     "answer": "147",
     "topic": "Division with remainders"
    },
    {
     "type": "input",
     "text": "What is the remainder when 500 is divided by 7?",
     "answer": "3",
     "topic": "Division with remainders"
    },
    {
     "type": "mc",
     "text": "Which calculation checks that 253 ÷ 8 = 31 remainder 5?",
     "options": [
      "253 × 8 + 5",
      "31 + 8 + 5",
      "31 × 8 + 5",
      "31 × 5 + 8"
     ],
     "answer": 2,
     "topic": "Division with remainders"
    },
    {
     "type": "input",
     "text": "□ ÷ 9 = 64. What is □?",
     "answer": "576",
     "topic": "Division with remainders"
    },
    {
     "type": "input",
     "text": "345 learners are shared equally among 3 buses. How many learners are in each bus?",
     "answer": "115",
     "topic": "Division with remainders"
    }
   ]
  },
  {
   "id": 305,
   "chapter": 3,
   "name": "Word problems",
   "fullName": "Solving multiplication and division problems",
   "lesson": {
    "heading": "Solving multiplication and division problems",
    "sub": "Chapter 3 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>Word problems ask you to choose the operation. Are you <strong>sharing</strong>, making <strong>groups</strong>, working with a <strong>rate</strong> (price per item) or a <strong>ratio</strong>?</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Problem types</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sharing: 6 learners share 96 sweets equally → <span class=\"math\">96 ÷ 6 = 16</span> each.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Grouping: 32 sweets go into bags of 4 → <span class=\"math\">32 ÷ 4 = 8</span> bags.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Rate: apples cost R4 each, so 75 apples cost <span class=\"math\">75 × R4 = R300</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Ratio: for every 2 boys there are 3 girls. With 12 boys (6 groups of 2) there are <span class=\"math\">6 × 3 = 18</span> girls.</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 What does the remainder mean?</div><p>50 learners, 12 per minibus: <span class=\"math\">50 ÷ 12 = 4</span> remainder 2. The 2 learners also need a seat, so you need <strong>5</strong> minibuses. But 50 eggs in boxes of 12 fill only <strong>4</strong> boxes.</p></div><div class=\"g4-sim\" id=\"g5-s305\"><h4>🎮 What About the Remainder?</h4><p class=\"how\">In real life a remainder can mean \"one more\", \"ignore it\" or \"that is the answer\". Read carefully!</p><p data-k=\"task\" style=\"font-size:20px;line-height:1.5;margin:6px 0\"></p><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"answer\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');\n  let n = 0, k = 0, kind = '', ans = 0;\n  function fresh() {\n    const it = L.items[rnd(0, L.items.length - 1)];\n    k = rnd(it.k[0], it.k[1]);\n    do { n = rnd(it.n[0], it.n[1]); } while (n % k === 0);\n    kind = it.kind;\n    const qu = Math.floor(n / k), r = n % k;\n    ans = kind === 'up' ? qu + 1 : kind === 'down' ? qu : r;\n    task.textContent = it.t.replace('{n}', n).replace('{k}', k);\n    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const v = num(inp.value); if (v === null) return;\n    out.className = 'g4-out ' + (v === ans ? 'good' : 'bad');\n    out.innerHTML = L.res(v === ans, kind, n, k, Math.floor(n / k), n % k, ans);\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"items\":[{\"kind\":\"up\",\"t\":\"{n} learners go on an outing. Each minibus takes {k} learners. How many minibuses are needed?\",\"n\":[40,130],\"k\":[8,15]},{\"kind\":\"up\",\"t\":\"A class needs {n} pencils. Pencils come in packets of {k}. How many packets must the class buy?\",\"n\":[30,99],\"k\":[6,12]},{\"kind\":\"down\",\"t\":\"A baker has {n} eggs and packs them in boxes of {k}. How many boxes can she fill?\",\"n\":[40,150],\"k\":[6,12]},{\"kind\":\"down\",\"t\":\"A ribbon is {n} cm long. How many pieces of {k} cm can be cut from it?\",\"n\":[50,200],\"k\":[6,15]},{\"kind\":\"left\",\"t\":\"{n} sweets are shared equally among {k} children. How many sweets are left over?\",\"n\":[40,150],\"k\":[3,9]}],\"ask\":\"Type your answer and tap Check. Think: what does the remainder mean here?\",\"res\":{\"__fn\":\"(ok, kind, n, k, qu, r, ans) => (ok ? 'Correct! ' : 'Not quite. ') + n + ' ÷ ' + k + ' = ' + qu + ' remainder ' + r + '. ' + (kind === 'up' ? 'The ' + r + ' left over still count, so you need one more: round <b>up</b> to ' + ans + '.' : kind === 'down' ? 'The ' + r + ' left over are not enough for another one, so the answer is <b>' + ans + '</b>.' : 'The question asks for the remainder: <b>' + ans + '</b>.')\"}}), document.getElementById('g5-s305')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>After you calculate, read the question again and ask: does my answer make sense in real life?</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "7 learners share 98 sweets equally. How many sweets does each learner get?",
     "answer": "14",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "Oranges cost R6 each. How much do 45 oranges cost?",
     "answer": "R270",
     "topic": "Word problems"
    },
    {
     "type": "mc",
     "text": "80 learners go on a trip. A minibus takes 15 learners. How many minibuses are needed?",
     "options": [
      "5",
      "6",
      "7",
      "2"
     ],
     "answer": 1,
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "A farmer packs 250 eggs into trays of 30. How many full trays can he pack?",
     "answer": "8",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "A car uses 1 litre of petrol for every 12 km. How many kilometres can it travel on 35 litres?",
     "answer": "420",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "In a class there are 4 girls for every 3 boys. There are 15 boys. How many girls are there?",
     "answer": "20",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "A rope 156 m long is cut into 4 equal pieces. How many metres long is each piece?",
     "answer": "39",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "Lebo saves R35 every week. How many weeks will it take her to save R420?",
     "answer": "12",
     "topic": "Word problems"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 3,
  "chapterName": "Multiplication and Division",
  "topics": [
   {
    "name": "Multiplying with zeros",
    "questions": [
     {
      "num": "1",
      "text": "Calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "7 × 100",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "12 × 1 000",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "5 × 30 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "40 × 60",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "80 × 700",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "300 × 300",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Double and halve to calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "35 × 4",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "15 × 18",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "A packet of seeds costs R30. How much do 400 packets cost?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Multiples and factors",
    "questions": [
     {
      "num": "5",
      "text": "Write the first five multiples of …",
      "parts": [
       {
        "label": "a)",
        "text": "13",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "25",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Write all the factors of …",
      "parts": [
       {
        "label": "a)",
        "text": "30",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "45",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "64",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Write all the common factors of 24 and 36.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Is 91 a multiple of 7? Show how you know.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "2-digit × 2-digit",
    "questions": [
     {
      "num": "9",
      "text": "Calculate. Use the area model or break down one number.",
      "parts": [
       {
        "label": "a)",
        "text": "24 × 13",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "56 × 32",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "79 × 45",
        "marks": 3
       }
      ]
     },
     {
      "num": "10",
      "text": "Multiply in a clever order.",
      "parts": [
       {
        "label": "a)",
        "text": "5 × 43 × 2",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "25 × 17 × 4",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "A theatre has 36 rows with 28 seats in each row. How many seats are there?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     }
    ]
   },
   {
    "name": "Division with remainders",
    "questions": [
     {
      "num": "12",
      "text": "Calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "84 ÷ 7",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "456 ÷ 3",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "924 ÷ 4",
        "marks": 2
       }
      ]
     },
     {
      "num": "13",
      "text": "Calculate. Write the answer and the remainder, and check by multiplying.",
      "parts": [
       {
        "label": "a)",
        "text": "179 ÷ 5",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "638 ÷ 9",
        "marks": 3
       }
      ]
     },
     {
      "num": "14",
      "text": "Ayanda says 412 ÷ 6 = 68 remainder 4. Check her answer by multiplying.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Word problems",
    "questions": [
     {
      "num": "15",
      "text": "A baker bakes 144 rolls and packs them in bags of 6. How many bags does she fill?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "16",
      "text": "Concert tickets cost R45 each. How much do 23 tickets cost?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "17",
      "text": "230 learners must sit at tables of 8. How many tables are needed? Explain what you did with the remainder.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "18",
      "text": "A recipe uses 3 cups of flour for every 1 cup of sugar. How many cups of flour are needed with 7 cups of sugar?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 3,
  "chapterName": "Chapter 3 — Multiplication and Division",
  "topics": [
   {
    "name": "Multiplying with zeros",
    "answers": [
     {
      "num": "Q1a",
      "ans": "700",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "12 000",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "150 000",
      "note": "5 × 3 = 15, then 4 zeros"
     },
     {
      "num": "Q2a",
      "ans": "2 400",
      "note": "4 × 6 = 24"
     },
     {
      "num": "Q2b",
      "ans": "56 000",
      "note": "8 × 7 = 56"
     },
     {
      "num": "Q2c",
      "ans": "90 000",
      "note": "3 × 3 = 9, then 4 zeros"
     },
     {
      "num": "Q3a",
      "ans": "140",
      "note": "70 × 2"
     },
     {
      "num": "Q3b",
      "ans": "270",
      "note": "30 × 9"
     },
     {
      "num": "Q4",
      "ans": "R12 000",
      "note": "400 × R30: 4 × 3 = 12"
     }
    ]
   },
   {
    "name": "Multiples and factors",
    "answers": [
     {
      "num": "Q5a",
      "ans": "13; 26; 39; 52; 65",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "25; 50; 75; 100; 125",
      "note": ""
     },
     {
      "num": "Q6a",
      "ans": "1; 2; 3; 5; 6; 10; 15; 30",
      "note": "pairs 1 × 30, 2 × 15, 3 × 10, 5 × 6"
     },
     {
      "num": "Q6b",
      "ans": "1; 3; 5; 9; 15; 45",
      "note": "pairs 1 × 45, 3 × 15, 5 × 9"
     },
     {
      "num": "Q6c",
      "ans": "1; 2; 4; 8; 16; 32; 64",
      "note": "pairs 1 × 64, 2 × 32, 4 × 16, 8 × 8"
     },
     {
      "num": "Q7",
      "ans": "1; 2; 3; 4; 6; 12",
      "note": "factors in both lists"
     },
     {
      "num": "Q8",
      "ans": "91 = 7 × 13",
      "note": "yes: 91 ÷ 7 = 13 with nothing left over"
     }
    ]
   },
   {
    "name": "2-digit × 2-digit",
    "answers": [
     {
      "num": "Q9a",
      "ans": "312",
      "note": "240 + 72"
     },
     {
      "num": "Q9b",
      "ans": "1 792",
      "note": "1 500 + 180 + 100 + 12"
     },
     {
      "num": "Q9c",
      "ans": "3 555",
      "note": "2 800 + 360 + 350 + 45"
     },
     {
      "num": "Q10a",
      "ans": "430",
      "note": "43 × (5 × 2) = 43 × 10"
     },
     {
      "num": "Q10b",
      "ans": "1 700",
      "note": "17 × (25 × 4) = 17 × 100"
     },
     {
      "num": "Q11",
      "ans": "1 008",
      "note": "36 × 28 = 600 + 120 + 240 + 48"
     }
    ]
   },
   {
    "name": "Division with remainders",
    "answers": [
     {
      "num": "Q12a",
      "ans": "12",
      "note": ""
     },
     {
      "num": "Q12b",
      "ans": "152",
      "note": "300 ÷ 3 + 150 ÷ 3 + 6 ÷ 3"
     },
     {
      "num": "Q12c",
      "ans": "231",
      "note": "800 ÷ 4 + 120 ÷ 4 + 4 ÷ 4"
     },
     {
      "num": "Q13a",
      "ans": "5 × 35 + 4 = 179",
      "note": "35 remainder 4"
     },
     {
      "num": "Q13b",
      "ans": "9 × 70 + 8 = 638",
      "note": "70 remainder 8"
     },
     {
      "num": "Q14",
      "ans": "6 × 68 + 4 = 412",
      "note": "she is right"
     }
    ]
   },
   {
    "name": "Word problems",
    "answers": [
     {
      "num": "Q15",
      "ans": "24",
      "note": "144 ÷ 6"
     },
     {
      "num": "Q16",
      "ans": "R1 035",
      "note": "23 × R45 = R900 + R135"
     },
     {
      "num": "Q17",
      "ans": "29",
      "note": "230 ÷ 8 = 28 remainder 6; the 6 learners need one more table"
     },
     {
      "num": "Q18",
      "ans": "21",
      "note": "cups of flour: 7 × 3"
     }
    ]
   }
  ]
 }
});
