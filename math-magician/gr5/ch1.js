// Math Magician — Grade 5, Chapter 1 (Whole Numbers)
// Generated from one bilingual source (scripts/math-gr5/gen_ch1.js); edit both languages there.
MathMagician.registerChapter(1, {
 "topics": [
  {
   "id": 101,
   "chapter": 1,
   "name": "Counting on and back",
   "fullName": "Counting forwards and backwards",
   "lesson": {
    "heading": "Counting forwards and backwards",
    "sub": "Chapter 1 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/child.webp\" srcset=\"/assets/stickers/child@2x.webp 2x\" alt=\"\"><p>Big numbers are small steps put together. In Grade 5 we count forwards and backwards in <strong>25s, 50s, 100s, 1 000s</strong> and more, and we can start on any number.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Counting in intervals</div><p>The <strong>interval</strong> is the size of each jump. Counting forwards adds the interval every time. Counting backwards takes it away every time.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked examples</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Count in 25s from 1&nbsp;340: <span class=\"math\">1&nbsp;340; 1&nbsp;365; 1&nbsp;390; 1&nbsp;415; 1&nbsp;440</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Count back in 100s from 10&nbsp;250: <span class=\"math\">10&nbsp;250; 10&nbsp;150; 10&nbsp;050; 9&nbsp;950; 9&nbsp;850</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Count in 1 000s from 97&nbsp;380: <span class=\"math\">97&nbsp;380; 98&nbsp;380; 99&nbsp;380; 100&nbsp;380</span>. The thousands digit goes up by 1 each time, and after 9 it carries over into the ten thousands.</span></div></div><div class=\"g4-sim\" id=\"g5-s101\"><h4>🎮 Skip-count Trail</h4><p class=\"how\">Choose an interval and a direction. Fill in the missing numbers on the trail.</p><div class=\"g4-row\" data-k=\"steps\"></div><div class=\"g4-row\" data-k=\"dir\"></div><div class=\"g4-row\" data-k=\"trail\" style=\"gap:6px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt, shuffle } = window.G4;\n  const STEPS = [25, 50, 100, 250, 1000, 10000];\n  const trail = q(root, 'trail'), out = q(root, 'out');\n  let step = 25, dir = 1, seq = [], gaps = [];\n  q(root, 'steps').innerHTML = STEPS.map(s => '<button class=\"g4-btn ghost\" data-s=\"' + s + '\">' + L.inS(fmt(s)) + '</button>').join('');\n  q(root, 'dir').innerHTML = '<button class=\"g4-btn ghost\" data-d=\"1\">' + L.fwd + '</button><button class=\"g4-btn ghost\" data-d=\"-1\">' + L.back + '</button>';\n  function fresh() {\n    root.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === step));\n    root.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === dir));\n    const max = step >= 10000 ? 900000 : step >= 1000 ? 99000 : step >= 250 ? 30000 : 12000;\n    const s = rnd(step * 6, max - step * 6);\n    seq = [0, 1, 2, 3, 4, 5].map(i => s + dir * i * step);\n    gaps = shuffle([1, 2, 3, 4, 5]).slice(0, 2);\n    trail.innerHTML = seq.map((n, i) => gaps.includes(i)\n      ? '<input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.box + '\" style=\"width:118px\">'\n      : '<span class=\"g4-big\" style=\"font-size:24px\">' + fmt(n) + '</span>').join('<span aria-hidden=\"true\" style=\"opacity:.45;font-size:22px\">;</span>');\n    out.className = 'g4-out'; out.innerHTML = L.ask(fmt(step), dir);\n  }\n  function check() {\n    const wrong = gaps.filter(i => {\n      const inp = trail.querySelector('[data-i=\"' + i + '\"]'), ok = num(inp.value) === seq[i];\n      inp.style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      return !ok;\n    });\n    if (!wrong.length) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(step), dir); }\n    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(fmt(step), dir); }\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.s) { step = +b.dataset.s; fresh(); }\n    else if (b.dataset.d) { dir = +b.dataset.d; fresh(); }\n    else if (b.dataset.k === 'check') check();\n    else if (b.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"inS\":{\"__fn\":\"s => 'in ' + s + 's'\"},\"fwd\":\"Forwards\",\"back\":\"Backwards\",\"box\":\"missing number\",\"ask\":{\"__fn\":\"(s, d) => 'Count ' + (d > 0 ? 'forwards' : 'backwards') + ' in ' + s + 's. Type the two missing numbers, then tap Check.'\"},\"good\":{\"__fn\":\"(s, d) => 'Correct! Every jump ' + (d > 0 ? 'adds' : 'takes away') + ' ' + s + '. Pick another interval or tap New one.'\"},\"bad\":{\"__fn\":\"(s, d) => 'Not yet: the red box is wrong. Every jump ' + (d > 0 ? 'adds' : 'takes away') + ' ' + s + '. Work from the number just before the box.'\"}}), document.getElementById('g5-s101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>When you count in 100s, only the hundreds digit changes (and sometimes the thousands). Watch that one place and the rest stays the same.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Count in 25s: 2 450; 2 475; 2 500; … What number comes next?",
     "answer": "2 525",
     "topic": "Counting on and back"
    },
    {
     "type": "input",
     "text": "Count back in 100s: 10 230; 10 130; 10 030; … What number comes next?",
     "answer": "9 930",
     "topic": "Counting on and back"
    },
    {
     "type": "mc",
     "text": "Which interval is used? 48 600; 49 100; 49 600; 50 100",
     "options": [
      "500",
      "1 000",
      "50",
      "100"
     ],
     "answer": 0,
     "topic": "Counting on and back"
    },
    {
     "type": "input",
     "text": "Count in 1 000s from 96 450. 96 450 is the 1st number. What is the 5th number?",
     "answer": "100 450",
     "topic": "Counting on and back"
    },
    {
     "type": "input",
     "text": "Count back in 50s: 3 120; 3 070; 3 020; … What number comes next?",
     "answer": "2 970",
     "topic": "Counting on and back"
    },
    {
     "type": "mc",
     "text": "Lerato counts in 250s from 1 000. Which of these numbers will she say?",
     "options": [
      "2 650",
      "2 800",
      "2 350",
      "2 500"
     ],
     "answer": 3,
     "topic": "Counting on and back"
    },
    {
     "type": "input",
     "text": "Fill in the missing number: 145 000; 155 000; …; 175 000",
     "answer": "165 000",
     "topic": "Counting on and back"
    },
    {
     "type": "input",
     "text": "A school collects 25 cans every day. On Monday morning it already has 1 480 cans. How many cans will it have after 4 days?",
     "answer": "1 580",
     "topic": "Counting on and back"
    }
   ]
  },
  {
   "id": 102,
   "chapter": 1,
   "name": "Place value",
   "fullName": "Place value of 6-digit numbers",
   "lesson": {
    "heading": "Place value of 6-digit numbers",
    "sub": "Chapter 1 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/elephant.webp\" srcset=\"/assets/stickers/elephant@2x.webp 2x\" alt=\"\"><p>A 6-digit number such as <strong>427&nbsp;315</strong> is big enough to count every person in a big city. Each digit has a <strong>place</strong> and a <strong>value</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Place and value</div><p>The places, from the right, are units (U), tens (T), hundreds (H), thousands (Th), ten thousands (TTh) and hundred thousands (HTh). In 427&nbsp;315 the 4 is in the hundred thousands place, so its value is <strong>400&nbsp;000</strong>.<table class=\"g4-chart\" style=\"border-spacing:3px\"><tr><th>HTh</th><th>TTh</th><th>Th</th><th>H</th><th>T</th><th>U</th></tr><tr><td style=\"min-width:0;padding:4px 8px;font-size:24px\">4</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">2</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">7</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">3</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">1</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">5</td></tr></table></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Expanded notation and number names</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">427&nbsp;315 = 400&nbsp;000 + 20&nbsp;000 + 7&nbsp;000 + 300 + 10 + 5</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>In words: four hundred and twenty-seven thousand, three hundred and fifteen.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">305&nbsp;060 = 300&nbsp;000 + 5&nbsp;000 + 60</span>. A 0 keeps an empty place, so the other digits stay in their places.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The biggest and the smallest number with the digits 7, 0, 3, 8, 1 and 4</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Biggest: put the biggest digit first, then the next biggest each time: <strong>874&nbsp;310</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Smallest: a number may not start with 0, so start with the smallest digit that is not 0: 1.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Then write the 0, and the other digits from small to big: <strong>103&nbsp;478</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s102\"><h4>🎮 Number Builder</h4><p class=\"how\">Build the number below. The parts may be mixed up, so put each one in its own place.</p><div class=\"g4-big\" data-k=\"target\" style=\"font-size:22px\"></div><div data-k=\"grid\" style=\"margin:10px 0;overflow-x:auto\"></div><p data-k=\"live\" style=\"font-size:18px;margin:6px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const P = [100000, 10000, 1000, 100, 10, 1];\n  const grid = q(root, 'grid'), out = q(root, 'out'), tgt = q(root, 'target'), live = q(root, 'live');\n  let d = [0, 0, 0, 0, 0, 0], want = [], target = 0;\n  const val = () => d.reduce((a, x, i) => a + x * P[i], 0);\n  const expanded = n => P.map(p => Math.floor(n / p) % 10 * p).filter(v => v).map(fmt).join(' + ') || '0';\n  function draw() {\n    grid.innerHTML = '<table class=\"g4-chart\" style=\"border-spacing:3px;margin:0 auto\"><tr>' + L.cols.map(c => '<th style=\"padding:2px 4px\">' + c + '</th>').join('') + '</tr><tr>' +\n      d.map((x, i) => '<td style=\"min-width:0;padding:4px 2px;font-size:26px\"><button class=\"g4-btn ghost\" data-up=\"' + i + '\" aria-label=\"' + L.up + ' ' + L.names[i] + '\" style=\"padding:2px 9px;font-size:14px\">▲</button><div style=\"padding:4px 0\">' + x + '</div><button class=\"g4-btn ghost\" data-dn=\"' + i + '\" aria-label=\"' + L.dn + ' ' + L.names[i] + '\" style=\"padding:2px 9px;font-size:14px\">▼</button></td>').join('') + '</tr></table>';\n    live.innerHTML = '<b>' + fmt(val()) + '</b> = ' + expanded(val());\n  }\n  function fresh() {\n    want = [rnd(1, 9)].concat([0, 0, 0, 0, 0].map(() => rnd(0, 9)));\n    want[rnd(1, 5)] = 0;\n    target = want.reduce((a, x, i) => a + x * P[i], 0);\n    const idx = shuffle([0, 1, 2, 3, 4, 5].filter(i => want[i]));\n    tgt.innerHTML = Math.random() < 0.5 ? idx.map(i => fmt(want[i] * P[i])).join(' + ') : idx.map(i => want[i] + ' ' + L.names[i]).join(', ');\n    d = [0, 0, 0, 0, 0, 0]; out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.up) { const i = +b.dataset.up; d[i] = (d[i] + 1) % 10; draw(); }\n    else if (b.dataset.dn) { const i = +b.dataset.dn; d[i] = (d[i] + 9) % 10; draw(); }\n    else if (b.dataset.k === 'check') {\n      const i = d.findIndex((x, k) => x !== want[k]);\n      if (i < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(target)); }\n      else { out.className = 'g4-out bad'; out.innerHTML = L.bad(L.names[i], d[i], want[i]); }\n    } else if (b.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"cols\":[\"HTh\",\"TTh\",\"Th\",\"H\",\"T\",\"U\"],\"names\":[\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"up\":\"one more\",\"dn\":\"one less\",\"ask\":\"Build this number in the chart with ▲ and ▼, then tap Check.\",\"good\":{\"__fn\":\"n => 'Yes! You built <b>' + n + '</b>. Every digit is in the right place.'\"},\"bad\":{\"__fn\":\"(p, have, need) => 'Look at the <b>' + p + '</b>: you have ' + have + ', but the number needs ' + need + '.'\"}}), document.getElementById('g5-s102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write big numbers with a space between groups of three digits, counting from the right: 427&nbsp;315, not 427315.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is the value of the digit 6 in 263 418?",
     "options": [
      "600",
      "6 000",
      "60 000",
      "6"
     ],
     "answer": 2,
     "topic": "Place value"
    },
    {
     "type": "input",
     "text": "Write 504 236 in expanded notation.",
     "answer": "500 000 + 4 000 + 200 + 30 + 6",
     "topic": "Place value"
    },
    {
     "type": "input",
     "text": "Write as a number: 300 000 + 70 000 + 900 + 4",
     "answer": "370 904",
     "topic": "Place value"
    },
    {
     "type": "mc",
     "text": "In which place is the 8 in 182 507?",
     "options": [
      "hundred thousands",
      "ten thousands",
      "thousands",
      "hundreds"
     ],
     "answer": 1,
     "topic": "Place value"
    },
    {
     "type": "input",
     "text": "What number is 10 000 more than 295 640?",
     "answer": "305 640",
     "topic": "Place value"
    },
    {
     "type": "input",
     "text": "Use each of the digits 3, 9, 0, 5, 1 and 7 once. Write the biggest 6-digit number you can make.",
     "answer": "975 310",
     "topic": "Place value"
    },
    {
     "type": "mc",
     "text": "Which number has 2 hundred thousands, 6 thousands and 4 tens, and nothing else?",
     "options": [
      "260 040",
      "206 040",
      "206 400",
      "200 640"
     ],
     "answer": 1,
     "topic": "Place value"
    },
    {
     "type": "input",
     "text": "A town has 145 380 people. Then 10 000 people move in and 100 people move away. How many people live in the town now?",
     "answer": "155 280",
     "topic": "Place value"
    }
   ]
  },
  {
   "id": 103,
   "chapter": 1,
   "name": "Compare and order",
   "fullName": "Comparing and ordering numbers",
   "lesson": {
    "heading": "Comparing and ordering numbers",
    "sub": "Chapter 1 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/giraffe.webp\" srcset=\"/assets/stickers/giraffe@2x.webp 2x\" alt=\"\"><p>Which is bigger: 345&nbsp;210 or 354&nbsp;120? Line up the digits and compare them place by place, starting on the <strong>left</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Comparing numbers</div><p>Compare the digits from the biggest place. The first place where the digits differ decides which number is bigger. Write <strong>&gt;</strong> (is greater than), <strong>&lt;</strong> (is less than) or <strong>=</strong> (is equal to).</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked examples</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>345&nbsp;210 and 354&nbsp;120: the hundred thousands are both 3. In the ten thousands, 4 &lt; 5, so <span class=\"math\">345&nbsp;210 &lt; 354&nbsp;120</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>A whole number with more digits is bigger: <span class=\"math\">99&nbsp;999 &lt; 100&nbsp;000</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Halfway between 1&nbsp;340 and 1&nbsp;350 is <strong>1&nbsp;345</strong>:<svg viewBox=\"0 0 400 100\" role=\"img\" aria-label=\"number line 1 340 – 1 350\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\"><line x1=\"20\" y1=\"40\" x2=\"380\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"26\" x2=\"40\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"72\" y1=\"33\" x2=\"72\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"104\" y1=\"33\" x2=\"104\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"136\" y1=\"33\" x2=\"136\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"168\" y1=\"33\" x2=\"168\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"200\" y1=\"26\" x2=\"200\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"232\" y1=\"33\" x2=\"232\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"264\" y1=\"33\" x2=\"264\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"296\" y1=\"33\" x2=\"296\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"328\" y1=\"33\" x2=\"328\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"360\" y1=\"26\" x2=\"360\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"40\" y=\"84\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"22\" font-weight=\"700\">1&nbsp;340</text><text x=\"200\" y=\"84\" text-anchor=\"middle\" fill=\"#9ed43c\" font-size=\"22\" font-weight=\"800\">1&nbsp;345</text><text x=\"360\" y=\"84\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"22\" font-weight=\"700\">1&nbsp;350</text><circle cx=\"200\" cy=\"40\" r=\"7\" fill=\"#9ed43c\"/></svg></span></div></div><div class=\"g4-sim\" id=\"g5-s103\"><h4>🎮 Line Them Up</h4><p class=\"how\">These numbers look alike! Compare them place by place, from the left.</p><div class=\"g4-row\" data-k=\"pool\"></div><p class=\"g4-big\" data-k=\"done\" style=\"font-size:22px;min-height:34px;margin:6px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const pool = q(root, 'pool'), done = q(root, 'done'), out = q(root, 'out');\n  let nums = [], order = [], pos = 0, small = true;\n  function fresh() {\n    const base = String(rnd(100000, 999999)).split('');\n    const set = new Set([base.join('')]);\n    for (const [a, b] of shuffle([[1, 2], [2, 3], [3, 4], [4, 5], [1, 3], [2, 4]])) {\n      const c = base.slice(); [c[a], c[b]] = [c[b], c[a]];\n      set.add(c.join('')); if (set.size === 4) break;\n    }\n    while (set.size < 4) set.add(String(+base.join('') + rnd(1, 9) * 10));\n    nums = shuffle([...set].map(Number)); small = Math.random() < 0.6;\n    order = nums.slice().sort((x, y) => small ? x - y : y - x); pos = 0;\n    pool.innerHTML = nums.map(n => '<button class=\"g4-btn\" data-n=\"' + n + '\" style=\"font-size:22px\">' + fmt(n) + '</button>').join('');\n    done.innerHTML = ''; out.className = 'g4-out'; out.innerHTML = small ? L.askSmall : L.askBig;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (!b.dataset.n || b.disabled) return;\n    const n = +b.dataset.n, right = order[pos];\n    if (n === right) {\n      b.disabled = true; pos++;\n      done.innerHTML += (pos > 1 ? ' <span style=\"opacity:.85\">' + (small ? '&lt;' : '&gt;') + '</span> ' : '') + '<b>' + fmt(n) + '</b>';\n      if (pos === order.length) { out.className = 'g4-out good'; out.innerHTML = L.good; }\n      else { out.className = 'g4-out'; out.innerHTML = L.next; }\n    } else {\n      const a = String(n), c = String(right), i = [...a].findIndex((x, k) => x !== c[k]);\n      out.className = 'g4-out bad'; out.innerHTML = L.why(fmt(right), fmt(n), L.names[i], c[i], a[i], small);\n    }\n  });\n  fresh();\n})(__rev({\"names\":[\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"askSmall\":\"Tap the numbers from <b>smallest</b> to <b>biggest</b>.\",\"askBig\":\"Tap the numbers from <b>biggest</b> to <b>smallest</b>.\",\"next\":\"Good. Which one comes next?\",\"good\":\"All in order. Well done!\",\"why\":{\"__fn\":\"(right, tapped, place, dr, dt, small) => 'Not yet. Compare ' + right + ' and ' + tapped + ': they first differ in the <b>' + place + '</b> place, where ' + dr + (small ? ' &lt; ' : ' &gt; ') + dt + '. So ' + right + ' comes first.'\"}}), document.getElementById('g5-s103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>The open side of &lt; and &gt; always faces the bigger number: 7&nbsp;889 &lt; 7&nbsp;898.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Choose the sign: 7 889 ☐ 7 898",
     "options": [
      "=",
      "<",
      ">"
     ],
     "answer": 1,
     "topic": "Compare and order"
    },
    {
     "type": "mc",
     "text": "Choose the sign: 41 090 ☐ 5 190",
     "options": [
      "<",
      ">",
      "="
     ],
     "answer": 1,
     "topic": "Compare and order"
    },
    {
     "type": "mc",
     "text": "Which number is the biggest?",
     "options": [
      "580 034",
      "508 430",
      "580 304",
      "508 340"
     ],
     "answer": 2,
     "topic": "Compare and order"
    },
    {
     "type": "mc",
     "text": "Which list goes from smallest to biggest?",
     "options": [
      "24 350; 23 540; 23 450",
      "23 450; 24 350; 23 540",
      "23 450; 23 540; 24 350",
      "23 540; 23 450; 24 350"
     ],
     "answer": 2,
     "topic": "Compare and order"
    },
    {
     "type": "input",
     "text": "Which number is halfway between 2 780 and 2 790?",
     "answer": "2 785",
     "topic": "Compare and order"
    },
    {
     "type": "input",
     "text": "Which number is halfway between 45 000 and 46 000?",
     "answer": "45 500",
     "topic": "Compare and order"
    },
    {
     "type": "input",
     "text": "Write the smallest 6-digit number.",
     "answer": "100 000",
     "topic": "Compare and order"
    },
    {
     "type": "mc",
     "text": "Three schools collected cans: Oak School 12 450, Pine School 12 405 and Elm School 12 540. Which school collected the most?",
     "options": [
      "Oak School",
      "Pine School",
      "Elm School"
     ],
     "answer": 2,
     "topic": "Compare and order"
    }
   ]
  },
  {
   "id": 104,
   "chapter": 1,
   "name": "Rounding off",
   "fullName": "Rounding off to the nearest 5, 10, 100 and 1 000",
   "lesson": {
    "heading": "Rounding off to the nearest 5, 10, 100 and 1 000",
    "sub": "Chapter 1 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>A newspaper says \"about 2&nbsp;000 cars\" came to the show. The real number was 1&nbsp;968. Rounding off gives a friendly number that is <strong>close enough</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 How to round off</div><p>Find the two multiples the number lies between. Choose the one that is <strong>closer</strong>. If the number is exactly halfway, round <strong>up</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked examples</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Round 1&nbsp;968 to the nearest 1&nbsp;000: it lies between 1&nbsp;000 and 2&nbsp;000 and is closer to 2&nbsp;000 → <strong>2&nbsp;000</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Round 4&nbsp;350 to the nearest 100: it is exactly halfway between 4&nbsp;300 and 4&nbsp;400, so round up → <strong>4&nbsp;400</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Round 6&nbsp;284 to the nearest 10: it lies between 6&nbsp;280 and 6&nbsp;290 and is closer to 6&nbsp;280 → <strong>6&nbsp;280</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Round 237 to the nearest 5: it lies between 235 and 240 and is closer to 235 → <strong>235</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Rounding up past a 9: 49 970 to the nearest 100</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The number lies between 49&nbsp;900 and the next hundred. A hundred more than 49&nbsp;900 is 50&nbsp;000.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>49&nbsp;970 is closer to 50&nbsp;000, so the answer is <strong>50&nbsp;000</strong>. The thousands and ten thousands digits change too!</span></div></div><div class=\"g4-sim\" id=\"g5-s104\"><h4>🎮 Round It</h4><p class=\"how\">The green dot shows the number. Which end of the line is it closer to?</p><div class=\"g4-row\" data-k=\"bases\"></div><div class=\"g4-stage\"><svg viewBox=\"0 36 400 144\" style=\"max-width:520px\" data-k=\"svg\" role=\"img\" aria-label=\"number line\"></svg></div><div class=\"g4-row\" data-k=\"pick\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), pick = q(root, 'pick');\n  let base = 10, n = 0, lo = 0;\n  q(root, 'bases').innerHTML = [5, 10, 100, 1000].map(b => '<button class=\"g4-btn ghost\" data-b=\"' + b + '\">' + L.toB(fmt(b)) + '</button>').join('');\n  function fresh() {\n    root.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.b === base));\n    const range = { 5: [101, 9999], 10: [1001, 99999], 100: [10001, 99999], 1000: [100001, 999999] }[base];\n    do { n = rnd(range[0], range[1]); } while (n % base === 0);\n    if (base > 5 && Math.random() < 0.25) n = Math.floor(n / base) * base + base / 2;\n    lo = Math.floor(n / base) * base;\n    const hi = lo + base, X = v => 55 + (v - lo) / base * 290, ticks = base === 5 ? 5 : 10;\n    let h = '<line x1=\"45\" y1=\"100\" x2=\"355\" y2=\"100\" stroke=\"rgba(226,232,240,.55)\" stroke-width=\"3\"/>';\n    for (let k = 0; k <= ticks; k++) { const x = 55 + k * 290 / ticks, big = k === 0 || k === ticks; h += '<line x1=\"' + x + '\" y1=\"' + (big ? 86 : 93) + '\" x2=\"' + x + '\" y2=\"' + (big ? 114 : 107) + '\" stroke=\"#e2e8f0\" stroke-width=\"' + (big ? 3 : 2) + '\"/>'; }\n    if (base > 5) h += '<line x1=\"200\" y1=\"80\" x2=\"200\" y2=\"120\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"170\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"19\">' + L.half + ' ' + fmt(lo + base / 2) + '</text>';\n    h += '<text x=\"55\" y=\"143\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"24\" font-weight=\"800\">' + fmt(lo) + '</text><text x=\"345\" y=\"143\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"24\" font-weight=\"800\">' + fmt(hi) + '</text>';\n    h += '<circle cx=\"' + X(n) + '\" cy=\"100\" r=\"10\" fill=\"#9ed43c\"/><text x=\"' + Math.min(320, Math.max(80, X(n))) + '\" y=\"68\" text-anchor=\"middle\" fill=\"#d9f99d\" font-size=\"28\" font-weight=\"900\">' + fmt(n) + '</text>';\n    svg.innerHTML = h;\n    pick.innerHTML = [lo, hi].map(v => '<button class=\"g4-btn\" data-r=\"' + v + '\">' + fmt(v) + '</button>').join('');\n    out.className = 'g4-out'; out.innerHTML = L.ask(fmt(n), fmt(base));\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.b) { base = +b.dataset.b; fresh(); }\n    else if (b.dataset.r) {\n      const r = n - lo >= base / 2 ? lo + base : lo, half = n - lo === base / 2;\n      const ok = +b.dataset.r === r;\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = L.res(ok, fmt(n), fmt(base), fmt(r), half);\n    } else if (b.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"toB\":{\"__fn\":\"b => 'nearest ' + b\"},\"half\":\"halfway\",\"ask\":{\"__fn\":\"(n, b) => 'Round <b>' + n + '</b> to the nearest ' + b + '. Tap the number it rounds to.'\"},\"res\":{\"__fn\":\"(ok, n, b, r, half) => (ok ? 'Correct! ' : 'Not quite. ') + n + ' rounds to <b>' + r + '</b>' + (half ? ': it is exactly halfway, and halfway always rounds <b>up</b>.' : ': it is closer to ' + r + ' on the number line.')\"}}), document.getElementById('g5-s104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Shortcut for 10, 100 and 1&nbsp;000: look at the digit just to the right of the place you round to. 0 to 4 rounds down; 5 to 9 rounds up.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Round 7 348 to the nearest 10.",
     "answer": "7 350",
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round 8 650 to the nearest 100.",
     "answer": "8 700",
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round 17 499 to the nearest 1 000.",
     "answer": "17 000",
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round 238 to the nearest 5.",
     "answer": "240",
     "topic": "Rounding off"
    },
    {
     "type": "mc",
     "text": "Which number rounds to 3 500 when you round it to the nearest 100?",
     "options": [
      "3 451",
      "3 550",
      "3 405",
      "3 449"
     ],
     "answer": 0,
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round 99 960 to the nearest 100.",
     "answer": "100 000",
     "topic": "Rounding off"
    },
    {
     "type": "mc",
     "text": "Round 1 247 to the nearest 5.",
     "options": [
      "1 250",
      "1 200",
      "1 240",
      "1 245"
     ],
     "answer": 3,
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "A shop sold 2 678 loaves of bread in a month. The manager rounds the number to the nearest 100 for her report. What number does she write?",
     "answer": "2 700",
     "topic": "Rounding off"
    }
   ]
  },
  {
   "id": 105,
   "chapter": 1,
   "name": "Odd and even",
   "fullName": "Odd and even numbers",
   "lesson": {
    "heading": "Odd and even numbers",
    "sub": "Chapter 1 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/chocolate.webp\" srcset=\"/assets/stickers/chocolate@2x.webp 2x\" alt=\"\"><p>Can you share 1&nbsp;000 sweets between two friends with none left over? Yes: 1&nbsp;000 is <strong>even</strong>. With 999 sweets, one is left over, so 999 is <strong>odd</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Odd or even?</div><p>An <strong>even</strong> number can be shared into two equal groups. It ends in 0, 2, 4, 6 or 8. An <strong>odd</strong> number always has 1 left over. It ends in 1, 3, 5, 7 or 9. Only the <strong>units digit</strong> matters.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Rules you can trust</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>even + even = even: <span class=\"math\">456 + 222 = 678</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>odd + odd = even: <span class=\"math\">135 + 247 = 382</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>odd + even = odd: <span class=\"math\">351 + 120 = 471</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>odd × odd = odd: <span class=\"math\">15 × 7 = 105</span>. Even × any number = even: <span class=\"math\">24 × 7 = 168</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How many odd numbers are there from 1 to 20?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Make pairs: 1 and 2, 3 and 4, 5 and 6, … up to 19 and 20.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Every pair has one odd and one even number. There are <span class=\"math\">20 ÷ 2 = 10</span> pairs, so there are <strong>10 odd numbers</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>If you stop at 19, you leave out only 20, and 20 is even. There are still 10 odd numbers.</span></div></div><div class=\"g4-sim\" id=\"g5-s105\"><h4>🎮 Odd or Even?</h4><p class=\"how\">Look only at the last digits and use the rules. Then see if you were right.</p><div class=\"g4-big\" data-k=\"expr\" style=\"min-height:44px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-p=\"odd\">Odd</button><button class=\"g4-btn\" data-p=\"even\">Even</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div><p data-k=\"score\" style=\"font-size:16px;opacity:.75;margin:8px 0 0\"></p></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const expr = q(root, 'expr'), out = q(root, 'out'), sc = q(root, 'score');\n  let a = 0, b = 0, op = '+', res = 0, answered = false, right = 0, tries = 0;\n  function fresh() {\n    op = ['+', '−', '×'][rnd(0, 2)];\n    if (op === '×') { a = rnd(12, 999); b = rnd(2, 9); } else { a = rnd(100, 999); b = rnd(100, 999); if (op === '−' && b > a) [a, b] = [b, a]; }\n    res = op === '+' ? a + b : op === '−' ? a - b : a * b; answered = false;\n    expr.innerHTML = fmt(a) + ' ' + op + ' ' + fmt(b);\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.p && !answered) {\n      answered = true; tries++;\n      const odd = res % 2 === 1, ok = (t.dataset.p === 'odd') === odd; if (ok) right++;\n      expr.innerHTML = fmt(a) + ' ' + op + ' ' + fmt(b) + ' = ' + fmt(res);\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = L.res(ok, odd, a % 2 === 1, op, b % 2 === 1);\n      sc.textContent = L.score(right, tries);\n    } else if (t.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"ask\":\"Odd or even? Decide <b>before</b> you work it out.\",\"score\":{\"__fn\":\"(a, b) => 'Score: ' + a + ' out of ' + b\"},\"res\":{\"__fn\":\"(ok, odd, ao, op, bo) => { const w = x => x ? 'odd' : 'even'; return (ok ? 'Correct! ' : 'Not this time. ') + 'The answer is <b>' + w(odd) + '</b>. Rule: ' + w(ao) + ' ' + op + ' ' + w(bo) + ' = ' + w(odd) + '.'; }\"}}), document.getElementById('g5-s105')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>To check a big number such as 738&nbsp;251, look only at the last digit: 1 is odd, so 738&nbsp;251 is odd.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Is 4 738 odd or even?",
     "options": [
      "odd",
      "even"
     ],
     "answer": 1,
     "topic": "Odd and even"
    },
    {
     "type": "mc",
     "text": "Which number is odd?",
     "options": [
      "3 456",
      "7 890",
      "1 235",
      "9 998"
     ],
     "answer": 2,
     "topic": "Odd and even"
    },
    {
     "type": "mc",
     "text": "What do you get when you add two odd numbers?",
     "options": [
      "always an even number",
      "sometimes odd, sometimes even",
      "always an odd number"
     ],
     "answer": 0,
     "topic": "Odd and even"
    },
    {
     "type": "mc",
     "text": "Without working it out: is 357 + 468 odd or even?",
     "options": [
      "odd",
      "even"
     ],
     "answer": 0,
     "topic": "Odd and even"
    },
    {
     "type": "mc",
     "text": "Without working it out: is 125 × 7 odd or even?",
     "options": [
      "odd",
      "even"
     ],
     "answer": 0,
     "topic": "Odd and even"
    },
    {
     "type": "input",
     "text": "What is the biggest even number smaller than 1 000?",
     "answer": "998",
     "topic": "Odd and even"
    },
    {
     "type": "input",
     "text": "How many odd numbers are there from 1 to 99?",
     "answer": "50",
     "topic": "Odd and even"
    },
    {
     "type": "mc",
     "text": "Sipho has an even number of marbles. He wins 37 more. Is the number of marbles he has now odd or even?",
     "options": [
      "you cannot tell",
      "odd",
      "even"
     ],
     "answer": 1,
     "topic": "Odd and even"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 1,
  "chapterName": "Whole Numbers",
  "topics": [
   {
    "name": "Counting on and back",
    "questions": [
     {
      "num": "1",
      "text": "Count forwards. Write the next three numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "In 25s: 3 875; 3 900; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "In 50s: 12 960; 13 010; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "In 1 000s: 98 205; 99 205; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Count backwards. Write the next three numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "In 100s: 10 420; 10 320; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "In 10 000s: 245 300; 235 300; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Fill in the missing numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "4 750; …; 5 250; …; 5 750",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "600 000; 590 000; …; …; 560 000",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "A farmer packs 250 oranges into each crate. Count in 250s to find how many oranges there are in 7 crates.",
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
    "name": "Place value",
    "questions": [
     {
      "num": "5",
      "text": "Write the value of the underlined digit.",
      "parts": [
       {
        "label": "a)",
        "text": "<u>7</u>45 120",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "3<u>8</u>2 004",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "60<u>9</u> 315",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Write in expanded notation.",
      "parts": [
       {
        "label": "a)",
        "text": "436 205",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "780 090",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Write as one number.",
      "parts": [
       {
        "label": "a)",
        "text": "500 000 + 20 000 + 3 000 + 40 + 1",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "900 000 + 6 000 + 7",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Use each of the digits 4, 0, 8, 2, 6 and 5 once.",
      "parts": [
       {
        "label": "a)",
        "text": "Make the biggest possible number.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Make the smallest possible 6-digit number. (It may not start with 0.)",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Compare and order",
    "questions": [
     {
      "num": "9",
      "text": "Fill in &lt;, &gt; or =.",
      "parts": [
       {
        "label": "a)",
        "text": "45 302 ☐ 45 320",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "199 999 ☐ 200 000",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "600 600 ☐ 600 060",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "80 000 + 7 ☐ 80 007",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Arrange from smallest to biggest: 34 125; 31 425; 34 215; 32 145",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Arrange from biggest to smallest: 708 900; 780 090; 709 800; 780 900",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "12",
      "text": "Which number is halfway between …",
      "parts": [
       {
        "label": "a)",
        "text": "2 460 and 2 470?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "13 000 and 14 000?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "250 000 and 260 000?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Rounding off",
    "questions": [
     {
      "num": "13",
      "text": "Round off to the nearest 10.",
      "parts": [
       {
        "label": "a)",
        "text": "347",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "5 625",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "12 098",
        "marks": 1
       }
      ]
     },
     {
      "num": "14",
      "text": "Round off to the nearest 100.",
      "parts": [
       {
        "label": "a)",
        "text": "2 849",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "46 950",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "9 971",
        "marks": 1
       }
      ]
     },
     {
      "num": "15",
      "text": "Round off to the nearest 1 000.",
      "parts": [
       {
        "label": "a)",
        "text": "4 499",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "23 500",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "159 815",
        "marks": 1
       }
      ]
     },
     {
      "num": "16",
      "text": "Round off to the nearest 5.",
      "parts": [
       {
        "label": "a)",
        "text": "82",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "139",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "1 006",
        "marks": 1
       }
      ]
     },
     {
      "num": "17",
      "text": "Estimate: round each number to the nearest 100, then add. 1 285 + 3 912",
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
    "name": "Odd and even",
    "questions": [
     {
      "num": "18",
      "text": "Write down only the even numbers: 345; 1 002; 789; 5 556; 10 001; 998",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "19",
      "text": "Write the next three odd numbers after …",
      "parts": [
       {
        "label": "a)",
        "text": "997",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "4 995",
        "marks": 2
       }
      ]
     },
     {
      "num": "20",
      "text": "Write the next three even numbers after …",
      "parts": [
       {
        "label": "a)",
        "text": "1 996",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "29 998",
        "marks": 2
       }
      ]
     },
     {
      "num": "21",
      "text": "Say whether the answer is odd or even before you calculate. Then calculate to check.",
      "parts": [
       {
        "label": "a)",
        "text": "245 + 362",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "138 + 516",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "77 × 9",
        "marks": 2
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
    "name": "Counting on and back",
    "answers": [
     {
      "num": "Q1a",
      "ans": "3 925; 3 950; 3 975",
      "note": "+25 each time"
     },
     {
      "num": "Q1b",
      "ans": "13 060; 13 110; 13 160",
      "note": "+50 each time"
     },
     {
      "num": "Q1c",
      "ans": "100 205; 101 205; 102 205",
      "note": "+1 000; 99 205 + 1 000 = 100 205"
     },
     {
      "num": "Q2a",
      "ans": "10 220; 10 120; 10 020",
      "note": "−100 each time"
     },
     {
      "num": "Q2b",
      "ans": "225 300; 215 300; 205 300",
      "note": "−10 000 each time"
     },
     {
      "num": "Q3a",
      "ans": "5 000; 5 500",
      "note": "the interval is 250"
     },
     {
      "num": "Q3b",
      "ans": "580 000; 570 000",
      "note": "the interval is 10 000 (backwards)"
     },
     {
      "num": "Q4",
      "ans": "1 750",
      "note": "oranges: 250; 500; 750; 1 000; 1 250; 1 500; 1 750"
     }
    ]
   },
   {
    "name": "Place value",
    "answers": [
     {
      "num": "Q5a",
      "ans": "700 000",
      "note": "hundred thousands place"
     },
     {
      "num": "Q5b",
      "ans": "80 000",
      "note": "ten thousands place"
     },
     {
      "num": "Q5c",
      "ans": "9 000",
      "note": "thousands place"
     },
     {
      "num": "Q6a",
      "ans": "400 000 + 30 000 + 6 000 + 200 + 5",
      "note": "no tens"
     },
     {
      "num": "Q6b",
      "ans": "700 000 + 80 000 + 90",
      "note": "no thousands, hundreds or units"
     },
     {
      "num": "Q7a",
      "ans": "523 041",
      "note": "no hundreds: write 0"
     },
     {
      "num": "Q7b",
      "ans": "906 007",
      "note": "zeros in the TTh, H and T places"
     },
     {
      "num": "Q8a",
      "ans": "865 420",
      "note": "digits from biggest to smallest"
     },
     {
      "num": "Q8b",
      "ans": "204 568",
      "note": "smallest non-zero digit first, then 0, then the rest from small to big"
     }
    ]
   },
   {
    "name": "Compare and order",
    "answers": [
     {
      "num": "Q9a",
      "ans": "<",
      "note": "tens: 0 < 2"
     },
     {
      "num": "Q9b",
      "ans": "<",
      "note": "6 digits each; 1 < 2 in the HTh"
     },
     {
      "num": "Q9c",
      "ans": ">",
      "note": "hundreds: 6 > 0"
     },
     {
      "num": "Q9d",
      "ans": "=",
      "note": "80 000 + 7 = 80 007"
     },
     {
      "num": "Q10",
      "ans": "31 425; 32 145; 34 125; 34 215",
      "note": "compare thousands, then hundreds"
     },
     {
      "num": "Q11",
      "ans": "780 900; 780 090; 709 800; 708 900",
      "note": "compare TTh, then hundreds"
     },
     {
      "num": "Q12a",
      "ans": "2 465",
      "note": "half of 10 is 5"
     },
     {
      "num": "Q12b",
      "ans": "13 500",
      "note": "half of 1 000 is 500"
     },
     {
      "num": "Q12c",
      "ans": "255 000",
      "note": "half of 10 000 is 5 000"
     }
    ]
   },
   {
    "name": "Rounding off",
    "answers": [
     {
      "num": "Q13a",
      "ans": "350",
      "note": "7 → up"
     },
     {
      "num": "Q13b",
      "ans": "5 630",
      "note": "halfway → up"
     },
     {
      "num": "Q13c",
      "ans": "12 100",
      "note": "8 → up"
     },
     {
      "num": "Q14a",
      "ans": "2 800",
      "note": "4 → down"
     },
     {
      "num": "Q14b",
      "ans": "47 000",
      "note": "halfway → up"
     },
     {
      "num": "Q14c",
      "ans": "10 000",
      "note": "7 → up"
     },
     {
      "num": "Q15a",
      "ans": "4 000",
      "note": "4 → down"
     },
     {
      "num": "Q15b",
      "ans": "24 000",
      "note": "halfway → up"
     },
     {
      "num": "Q15c",
      "ans": "160 000",
      "note": "8 → up"
     },
     {
      "num": "Q16a",
      "ans": "80",
      "note": "closer to 80 than to 85"
     },
     {
      "num": "Q16b",
      "ans": "140",
      "note": "closer to 140 than to 135"
     },
     {
      "num": "Q16c",
      "ans": "1 005",
      "note": "closer to 1 005 than to 1 010"
     },
     {
      "num": "Q17",
      "ans": "5 200",
      "note": "1 300 + 3 900 = 5 200 (exact answer 5 197)"
     }
    ]
   },
   {
    "name": "Odd and even",
    "answers": [
     {
      "num": "Q18",
      "ans": "1 002; 5 556; 998",
      "note": "they end in 2, 6 and 8"
     },
     {
      "num": "Q19a",
      "ans": "999; 1 001; 1 003",
      "note": "+2 each time"
     },
     {
      "num": "Q19b",
      "ans": "4 997; 4 999; 5 001",
      "note": "+2 each time"
     },
     {
      "num": "Q20a",
      "ans": "1 998; 2 000; 2 002",
      "note": "+2 each time"
     },
     {
      "num": "Q20b",
      "ans": "30 000; 30 002; 30 004",
      "note": "+2 each time"
     },
     {
      "num": "Q21a",
      "ans": "607",
      "note": "odd: odd + even = odd"
     },
     {
      "num": "Q21b",
      "ans": "654",
      "note": "even: even + even = even"
     },
     {
      "num": "Q21c",
      "ans": "693",
      "note": "odd: odd × odd = odd"
     }
    ]
   }
  ]
 }
});
