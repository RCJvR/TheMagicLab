// Math Magician — Grade 5, Chapter 16 (Data Handling and Probability)
// Generated from one bilingual source (scripts/math-gr5/gen_ch16.js); edit both languages there.
MathMagician.registerChapter(16, {
 "topics": [
  {
   "id": 1601,
   "chapter": 16,
   "name": "Tallies and the mode",
   "fullName": "Collecting and organising data: tallies, ordering and the mode",
   "lesson": {
    "heading": "Collecting and organising data: tallies, ordering and the mode",
    "sub": "Chapter 16 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ant.webp\" srcset=\"/assets/stickers/ant@2x.webp 2x\" alt=\"\"><p>To answer a question with data, we <strong>collect</strong> it (often with tally marks), <strong>organise</strong> it in a table, show it in a graph and then <strong>read</strong> what it tells us.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The mode</div><p>The <strong>mode</strong> is the value that appears <strong>most often</strong> in a set of data. Shoe sizes 4, 5, 5, 6, 5, 7, 4, 5: size 5 appears 4 times, so the mode is <strong>5</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Organising data</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Tally marks are made in groups of five: four strokes and a fifth across them. 2 groups of five and 3 more = <strong>13</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>To order the data, write the groups from the smallest to the largest: fish 3, birds 5, dogs 8, cats 12.</span></div></div><div class=\"g4-sim\" id=\"g5-s1601\"><h4>🎮 Find the Mode</h4><p class=\"how\">Tip: make a tally for each value as you go through the list.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:19px\"></div><div data-k=\"list\" style=\"text-align:center;margin:6px 0\"></div><div class=\"g4-row\" style=\"font-size:18px;align-items:center\">mode <input class=\"g4-input\" data-k=\"mode\" inputmode=\"numeric\" aria-label=\"mode\" style=\"width:64px\"> appears <input class=\"g4-input\" data-k=\"count\" inputmode=\"numeric\" aria-label=\"how many times\" style=\"width:56px\"> times</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div data-k=\"tally\"></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const list = q(root, 'list'), task = q(root, 'task'), tally = q(root, 'tally'), out = q(root, 'out'), im = q(root, 'mode'), ic = q(root, 'count');\n  let data = [], mode = 0, cnt = 0, ctx = 0;\n  function fresh() {\n    ctx = rnd(0, L.ctx.length - 1); const [lo, hi] = [[2, 8], [9, 13], [1, 6], [20, 28]][ctx];\n    const vals = []; for (let v = lo; v <= hi; v++) vals.push(v);\n    mode = vals[rnd(0, vals.length - 1)]; cnt = rnd(4, 6);\n    data = Array(cnt).fill(mode);\n    while (data.length < rnd(15, 20)) { const v = vals[rnd(0, vals.length - 1)]; if (v !== mode && data.filter(x => x === v).length < cnt - 1) data.push(v); }\n    data = shuffle(data);\n    task.textContent = L.ctx[ctx]; list.innerHTML = data.map(v => '<span style=\"display:inline-block;margin:3px;padding:4px 9px;border-radius:8px;background:rgba(255,255,255,.07);font-size:19px;font-weight:800\">' + v + '</span>').join('');\n    tally.innerHTML = ''; im.value = ''; ic.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const okM = num(im.value) === mode, okC = num(ic.value) === cnt;\n    im.style.borderColor = okM ? '#22c55e' : '#f43f5e'; ic.style.borderColor = okC ? '#22c55e' : '#f43f5e';\n    const vals = [...new Set(data)].sort((a, b) => a - b);\n    tally.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:17px\">' + vals.map(v => { const n = data.filter(x => x === v).length; return '<tr><td style=\"padding:2px 10px;font-weight:800\">' + v + '</td><td style=\"padding:2px 10px;letter-spacing:2px\">' + '𝍸'.repeat(Math.floor(n / 5)) + ' ' + '|'.repeat(n % 5) + '</td><td style=\"padding:2px 10px\">' + n + '</td></tr>'; }).join('') + '</table>';\n    out.className = 'g4-out ' + (okM && okC ? 'good' : 'bad'); out.innerHTML = okM && okC ? L.good(mode, cnt) : L.bad;\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"ctx\":[\"Shoe sizes of learners in a class\",\"Ages of children at a party\",\"Number of people living in each home\",\"Number of learners in each class\"],\"ask\":\"Which value appears most often? Type the mode and how many times it appears.\",\"good\":{\"__fn\":\"(m, c) => 'Correct! The mode is ' + m + ': it appears ' + c + ' times, more than any other value.'\"},\"bad\":\"Not quite. Look at the tally table: which value has the most marks?\"}), document.getElementById('g5-s1601')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>The mode is a value from the data (like size 5), not the number of times it appears.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Shoe sizes: 3, 6, 4, 6, 5, 6, 3, 6. What is the mode?",
     "answer": "6",
     "topic": "Tallies and the mode"
    },
    {
     "type": "input",
     "text": "What is the mode of 12, 15, 12, 18, 15, 12, 20?",
     "answer": "12",
     "topic": "Tallies and the mode"
    },
    {
     "type": "mc",
     "text": "What does the mode of a set of data tell you?",
     "options": [
      "the value that appears most often",
      "the biggest value",
      "the middle value",
      "the total of all the values"
     ],
     "answer": 0,
     "topic": "Tallies and the mode"
    },
    {
     "type": "input",
     "text": "A tally shows 3 groups of five and 4 more strokes. What number is that?",
     "answer": "19",
     "topic": "Tallies and the mode"
    },
    {
     "type": "mc",
     "text": "Favourite fruit in a class: apples 9, bananas 14, pears 4, grapes 6. Order them from the smallest group to the largest.",
     "options": [
      "bananas, apples, grapes, pears",
      "grapes, pears, apples, bananas",
      "pears, apples, grapes, bananas",
      "pears, grapes, apples, bananas"
     ],
     "answer": 3,
     "topic": "Tallies and the mode"
    },
    {
     "type": "input",
     "text": "7 learners like soccer best, 12 netball, 5 cricket and 6 rugby. How many learners were asked?",
     "answer": "30",
     "topic": "Tallies and the mode"
    },
    {
     "type": "mc",
     "text": "You want to find out how learners travel to school. Which question should you ask?",
     "options": [
      "What is your name?",
      "Is it raining today?",
      "How do you get to school?",
      "Do you like school?"
     ],
     "answer": 2,
     "topic": "Tallies and the mode"
    },
    {
     "type": "input",
     "text": "Ages: 10, 11, 10, 12, 11, 10, 11, 11. How many more learners are 11 years old than 12 years old?",
     "answer": "3",
     "topic": "Tallies and the mode"
    }
   ]
  },
  {
   "id": 1602,
   "chapter": 16,
   "name": "Pictographs and bar graphs",
   "fullName": "Pictographs with a key, and bar graphs",
   "lesson": {
    "heading": "Pictographs with a key, and bar graphs",
    "sub": "Chapter 16 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/apple.webp\" srcset=\"/assets/stickers/apple@2x.webp 2x\" alt=\"\"><p>A <strong>pictograph</strong> uses pictures to show data. When the numbers are big, one picture can stand for <strong>many</strong> items: the <strong>key</strong> tells you how many.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Reading a key</div><p>Key: one ⚽ = 5 learners. A row with 4 ⚽ stands for 4 × 5 = <strong>20</strong> learners. Half a picture stands for half of the key: if one 🍎 = 10 apples, half an 🍎 means 5 apples.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A bar graph</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"favourite colours\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"66.66666666666667\" width=\"46\" height=\"93.33333333333333\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">red</text><rect x=\"110\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blue</text><rect x=\"174\" y=\"101.66666666666666\" width=\"46\" height=\"58.333333333333336\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">green</text><rect x=\"238\" y=\"78.33333333333333\" width=\"46\" height=\"81.66666666666667\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">yellow</text></svg>Favourite colours: red 8, blue 12, green 5, yellow 7. Blue is the most popular; 12 − 5 = <strong>7</strong> more learners chose blue than green.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Conclusion: most learners in this class like blue. Prediction: if we ask another class, blue may also be popular, but we cannot be sure.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How many pictures must you draw?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Key: one 📕 = 6 books. You want to show 33 books, so divide by the key: 33 ÷ 6 = 5 remainder 3.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The 3 books that are left are half of 6, so draw <strong>half</strong> a picture for them. You need <strong>5 ½</strong> pictures.</span></div></div><div class=\"g4-sim\" id=\"g5-s1602\"><h4>🎮 Read the Pictograph</h4><p class=\"how\">One picture stands for more than one item. Read the key first.</p><div data-k=\"pic\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), out = q(root, 'out');\n  let key = 5, vals = [], set = 0;\n  const icon = (half, col) => '<svg viewBox=\"0 0 30 30\" width=\"22\" height=\"22\" style=\"vertical-align:middle\" aria-hidden=\"true\">' + (half ? '<path d=\"M15 3 A12 12 0 0 0 15 27 Z\" fill=\"' + col + '\"/><circle cx=\"15\" cy=\"15\" r=\"12\" fill=\"none\" stroke=\"' + col + '\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>' : '<circle cx=\"15\" cy=\"15\" r=\"12\" fill=\"' + col + '\"/>') + '</svg>';\n  function fresh() {\n    key = [2, 4, 5, 10][rnd(0, 3)]; set = rnd(0, L.sets.length - 1);\n    vals = L.sets[set].cats.map(() => (rnd(1, 7) + (key % 2 === 0 && Math.random() < 0.45 ? 0.5 : 0)) * key); // half a picture only when the key is even\n    const col = ['#f59e0b', '#22c55e', '#38bdf8', '#f472b6'][set];\n    pic.innerHTML = '<p style=\"text-align:center;font-weight:800;margin:4px 0\">' + L.sets[set].title + '</p><table style=\"margin:0 auto;border-collapse:collapse\">' + L.sets[set].cats.map((c, i) => { const n = vals[i] / key; return '<tr><td style=\"padding:4px 8px;font-weight:700;font-size:16px\">' + c + '</td><td style=\"padding:4px 4px;min-width:160px\">' + Array.from({ length: Math.floor(n) }, () => icon(false, col)).join('') + (n % 1 ? icon(true, col) : '') + '</td><td><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + c + '\" style=\"width:62px\"></td></tr>'; }).join('') + '</table><p style=\"text-align:center;margin:6px 0;font-size:17px\">' + L.key(icon(false, col), key) + '</p>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    let bad = 0; vals.forEach((v, i) => { const inp = pic.querySelector('[data-i=\"' + i + '\"]'), ok = num(inp.value) === v; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok) bad++; });\n    const most = vals.indexOf(Math.max(...vals));\n    out.className = 'g4-out ' + (bad ? 'bad' : 'good'); out.innerHTML = bad ? L.bad(key, key / 2) : L.good(L.sets[set].cats[most], vals.reduce((a, b) => a + b, 0));\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"sets\":[{\"title\":\"Fruit sold at the tuck shop\",\"cats\":[\"apples\",\"bananas\",\"oranges\",\"pears\"]},{\"title\":\"Learners who walk to school\",\"cats\":[\"Grade 4\",\"Grade 5\",\"Grade 6\",\"Grade 7\"]},{\"title\":\"Cars passing the school\",\"cats\":[\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\"]},{\"title\":\"Books read this term\",\"cats\":[\"Class A\",\"Class B\",\"Class C\",\"Class D\"]}],\"key\":{\"__fn\":\"(ic, k) => 'Key: ' + ic + ' = ' + k + ' (half a picture = ' + (k / 2) + ')'\"},\"ask\":\"Use the key: write how many each row stands for.\",\"bad\":{\"__fn\":\"(k, h) => 'Not quite. Each whole picture stands for ' + k + ' and each half picture for ' + h + '.'\"},\"good\":{\"__fn\":\"(c, t) => 'Correct! The most was ' + c + ', and the total is ' + t + '.'\"}}), document.getElementById('g5-s1602')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Always read the title, the labels and the key before you answer questions about a graph.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "In a pictograph, one ⚽ stands for 4 learners. A row has ⚽⚽⚽⚽⚽⚽. How many learners is that?",
     "answer": "24",
     "topic": "Pictographs and bar graphs"
    },
    {
     "type": "input",
     "text": "One 🍎 stands for 10 apples. A row has 3 and a half 🍎. How many apples is that?",
     "answer": "35",
     "topic": "Pictographs and bar graphs"
    },
    {
     "type": "mc",
     "text": "Why does a pictograph sometimes use one picture for many items?",
     "options": [
      "to hide some of the data",
      "so that big numbers fit on the graph",
      "to make it colourful",
      "because pictures are cheap"
     ],
     "answer": 1,
     "topic": "Pictographs and bar graphs"
    },
    {
     "type": "input",
     "text": "How many learners chose blue?<svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"favourite colours\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"90\" width=\"46\" height=\"70\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">red</text><rect x=\"110\" y=\"55\" width=\"46\" height=\"105\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blue</text><rect x=\"174\" y=\"113.33333333333334\" width=\"46\" height=\"46.666666666666664\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">green</text><rect x=\"238\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">yellow</text></svg>",
     "answer": "9",
     "topic": "Pictographs and bar graphs"
    },
    {
     "type": "input",
     "text": "How many more learners chose blue than green?<svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"favourite colours\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"90\" width=\"46\" height=\"70\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">red</text><rect x=\"110\" y=\"55\" width=\"46\" height=\"105\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blue</text><rect x=\"174\" y=\"113.33333333333334\" width=\"46\" height=\"46.666666666666664\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">green</text><rect x=\"238\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">yellow</text></svg>",
     "answer": "5",
     "topic": "Pictographs and bar graphs"
    },
    {
     "type": "input",
     "text": "How many learners were asked altogether?<svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"favourite colours\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"90\" width=\"46\" height=\"70\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">red</text><rect x=\"110\" y=\"55\" width=\"46\" height=\"105\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blue</text><rect x=\"174\" y=\"113.33333333333334\" width=\"46\" height=\"46.666666666666664\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">green</text><rect x=\"238\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">yellow</text></svg>",
     "answer": "31",
     "topic": "Pictographs and bar graphs"
    },
    {
     "type": "mc",
     "text": "Which conclusion can you make from the bar graph?<svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"favourite colours\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"90\" width=\"46\" height=\"70\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">red</text><rect x=\"110\" y=\"55\" width=\"46\" height=\"105\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blue</text><rect x=\"174\" y=\"113.33333333333334\" width=\"46\" height=\"46.666666666666664\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">green</text><rect x=\"238\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">yellow</text></svg>",
     "options": [
      "Red is the least popular colour.",
      "Yellow is the most popular colour in this group.",
      "Everyone likes blue.",
      "Nobody likes green."
     ],
     "answer": 1,
     "topic": "Pictographs and bar graphs"
    },
    {
     "type": "input",
     "text": "In a pictograph, one 🚗 stands for 4 cars. 26 cars passed the school. How many pictures are needed? (Type it like 4 1/2.)",
     "answer": "6 1/2",
     "altAnswers": [
      "6,5",
      "6.5",
      "13/2"
     ],
     "topic": "Pictographs and bar graphs"
    }
   ]
  },
  {
   "id": 1603,
   "chapter": 16,
   "name": "Pie charts",
   "fullName": "Reading pie charts given in fractions",
   "lesson": {
    "heading": "Reading pie charts given in fractions",
    "sub": "Chapter 16 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/pap-bowl.webp\" srcset=\"/assets/stickers/pap-bowl@2x.webp 2x\" alt=\"\"><p>A <strong>pie chart</strong> is a circle cut into slices. The whole circle stands for the whole group, and each slice shows what <strong>fraction</strong> of the group is in that category.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 From fraction to number</div><p><svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">walk</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">car</text></svg>40 learners were asked how they get to school. ½ walk: ½ of 40 = <strong>20</strong>. ¼ take a taxi: 40 ÷ 4 = <strong>10</strong>. ⅛ take a bus: 40 ÷ 8 = <strong>5</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Comparing slices</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 140.6 115.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"118.1\" y=\"63.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">soccer</text><path d=\"M80 80 L140.6 115.0 A70 70 0 0 1 19.4 115.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"80.0\" y=\"129.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">netball</text><path d=\"M80 80 L19.4 115.0 A70 70 0 0 1 19.4 45.0 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"36.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">cricket</text><path d=\"M80 80 L19.4 45.0 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"58.0\" y=\"46.9\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">chess</text></svg>60 learners: ⅓ play soccer (20) and ⅙ play cricket (10). Twice as many play soccer as cricket.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>\"¼ of homes use gas\" means 1 in every 4 homes, not 4 homes.</span></div></div><div class=\"g4-sim\" id=\"g5-s1603\"><h4>🎮 Pie Chart Reader</h4><p class=\"how\">The whole circle is the whole group. Each slice is a fraction of it.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:19px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 280 280\" style=\"max-width:240px\" role=\"img\" aria-label=\"pie chart\"></svg></div><div data-k=\"leg\" style=\"text-align:center\"></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"answer\" style=\"width:90px\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), leg = q(root, 'leg'), out = q(root, 'out'), inp = q(root, 'ans');\n  const SPLITS = [[[1, 2], [1, 4], [1, 8], [1, 8]], [[1, 3], [1, 3], [1, 6], [1, 6]], [[1, 4], [1, 4], [1, 4], [1, 4]], [[1, 2], [1, 4], [1, 4]], [[1, 2], [1, 6], [1, 6], [1, 6]], [[3, 8], [3, 8], [1, 8], [1, 8]]];\n  const COL = ['#f59e0b', '#38bdf8', '#22c55e', '#f472b6'];\n  let parts = [], N = 0, ask = 0, set = 0;\n  const fr = (n, d) => '<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 2px;font-size:15px\"><span style=\"border-bottom:2px solid currentColor;padding:0 2px\">' + n + '</span><span>' + d + '</span></span>';\n  function fresh() {\n    set = rnd(0, L.sets.length - 1); parts = shuffle(SPLITS[rnd(0, SPLITS.length - 1)].slice());\n    const den = parts.reduce((m, [, d]) => Math.max(m, d), 1), lcm = [2, 3, 4, 6, 8].includes(den) ? (parts.some(p => p[1] === 3 || p[1] === 6) ? 6 : 8) : den;\n    N = lcm * rnd(2, 10); ask = rnd(0, parts.length - 1);\n    let a0 = -90, g = '';\n    parts.forEach(([n, d], i) => {\n      const a1 = a0 + 360 * n / d, r = 120, c = 140, t0 = a0 * Math.PI / 180, t1 = a1 * Math.PI / 180, mid = (a0 + a1) / 2 * Math.PI / 180;\n      g += '<path d=\"M' + c + ' ' + c + ' L' + (c + r * Math.cos(t0)).toFixed(1) + ' ' + (c + r * Math.sin(t0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + (c + r * Math.cos(t1)).toFixed(1) + ' ' + (c + r * Math.sin(t1)).toFixed(1) + ' Z\" fill=\"' + COL[i] + '\" stroke=\"#0d1016\" stroke-width=\"3\"/>';\n      g += '<text x=\"' + (c + 74 * Math.cos(mid)).toFixed(1) + '\" y=\"' + (c + 74 * Math.sin(mid) + 8).toFixed(1) + '\" font-size=\"22\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#111\">' + n + '/' + d + '</text>';\n      a0 = a1;\n    });\n    svg.innerHTML = g;\n    leg.innerHTML = parts.map((p, i) => '<span style=\"display:inline-flex;align-items:center;gap:5px;margin:3px 8px;font-size:16px\"><span style=\"width:16px;height:16px;border-radius:4px;background:' + COL[i] + ';display:inline-block\"></span>' + L.sets[set].cats[i] + '</span>').join('');\n    task.innerHTML = L.task(L.sets[set].title, N, L.sets[set].cats[ask]);\n    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const [n, d] = parts[ask], want = N / d * n, v = num(inp.value); if (v === null) return;\n    out.className = 'g4-out ' + (v === want ? 'good' : 'bad');\n    out.innerHTML = v === want ? L.good(fr(n, d), N, want) : L.bad(fr(n, d), N, d);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"sets\":[{\"title\":\"How learners get to school\",\"cats\":[\"walk\",\"taxi\",\"bus\",\"car\"]},{\"title\":\"Favourite sport\",\"cats\":[\"soccer\",\"netball\",\"cricket\",\"chess\"]},{\"title\":\"How homes are heated\",\"cats\":[\"electricity\",\"gas\",\"wood\",\"paraffin\"]},{\"title\":\"Recycled materials collected\",\"cats\":[\"paper\",\"plastic\",\"glass\",\"cans\"]}],\"task\":{\"__fn\":\"(t, N, c) => t + ': ' + N + ' in total. How many are in the \\\"' + c + '\\\" slice?'\"},\"ask\":\"Find the fraction for that slice, then find that fraction of the total.\",\"good\":{\"__fn\":\"(f, N, w) => 'Correct! ' + f + ' of ' + N + ' = ' + w + '.'\"},\"bad\":{\"__fn\":\"(f, N, d) => 'Not quite. First find 1/' + d + ' of ' + N + ' (' + N + ' ÷ ' + d + '), then multiply by the numerator of ' + f + '.'\"}}), document.getElementById('g5-s1603')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>The slices of a pie chart always add up to one whole: ½ + ¼ + ⅛ + ⅛ = 1.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What fraction of the learners walk to school?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">walk</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">car</text></svg>",
     "options": [
      "¼",
      "⅛",
      "⅓",
      "½"
     ],
     "answer": 0,
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "72 learners were asked. How many walk to school?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">walk</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">car</text></svg>",
     "answer": "18",
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "72 learners were asked. How many come by taxi?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">walk</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">car</text></svg>",
     "answer": "36",
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "72 learners were asked. How many come by bus or by car altogether?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">walk</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">car</text></svg>",
     "answer": "18",
     "topic": "Pie charts"
    },
    {
     "type": "mc",
     "text": "Which is the biggest group?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">walk</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">car</text></svg>",
     "options": [
      "walk",
      "bus",
      "car",
      "taxi"
     ],
     "answer": 3,
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "90 learners chose a sport. How many chose chess?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 140.6 115.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"118.1\" y=\"63.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">soccer</text><path d=\"M80 80 L140.6 115.0 A70 70 0 0 1 19.4 115.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"80.0\" y=\"129.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">netball</text><path d=\"M80 80 L19.4 115.0 A70 70 0 0 1 19.4 45.0 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"36.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">cricket</text><path d=\"M80 80 L19.4 45.0 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"58.0\" y=\"46.9\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">chess</text></svg>",
     "answer": "15",
     "topic": "Pie charts"
    },
    {
     "type": "mc",
     "text": "A pie chart shows that ⅕ of the learners in a school wear glasses. Which is true?",
     "options": [
      "Exactly 20 learners wear glasses.",
      "Four fifths of the learners wear glasses.",
      "1 in every 5 learners wears glasses.",
      "Exactly 5 learners wear glasses."
     ],
     "answer": 2,
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "In a pie chart of 48 learners, ⅜ like apples best and the rest like bananas best. How many like bananas best?",
     "answer": "30",
     "topic": "Pie charts"
    }
   ]
  },
  {
   "id": 1604,
   "chapter": 16,
   "name": "Probability",
   "fullName": "Probability: outcomes and experiments",
   "lesson": {
    "heading": "Probability: outcomes and experiments",
    "sub": "Chapter 16 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/shaker.webp\" srcset=\"/assets/stickers/shaker@2x.webp 2x\" alt=\"\"><p><strong>Probability</strong> is about how likely something is to happen. Before an experiment, list all the possible <strong>outcomes</strong>. Then do it many times and count how often each outcome happens.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Possible outcomes</div><p>A coin: heads or tails (2 outcomes). A die: 1, 2, 3, 4, 5 or 6 (6 outcomes). A spinner: one outcome for each colour or number on it. When all parts are the same size, the outcomes are <strong>equally likely</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 20 trials</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Thabo tosses a coin 20 times and gets 9 heads and 11 tails. We expect about 10 of each, and 9 and 11 are close to that.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>A spinner that is half red, a quarter blue and a quarter green should land on red about 10 times in 20 spins.</span></div></div><div class=\"g4-sim\" id=\"g5-s1604\"><h4>🎮 Chance Experiment</h4><p class=\"how\">List the possible outcomes, predict, then test your prediction.</p><div class=\"g4-row\" data-k=\"tools\"><button class=\"g4-btn ghost\" data-t=\"coin\">🪙 Coin</button><button class=\"g4-btn ghost\" data-t=\"die\">🎲 Die</button><button class=\"g4-btn ghost\" data-t=\"spin\">🎯 Spinner</button></div><div data-k=\"vis\" style=\"text-align:center;margin:4px 0\"></div><p style=\"text-align:center;margin:4px 0;font-weight:700\">Most likely:</p><div class=\"g4-row\" data-k=\"pred\" style=\"flex-wrap:wrap\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"run\">Do 20 trials</button><button class=\"g4-btn ghost\" data-k=\"new\">Start again</button></div><div data-k=\"tb\"></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const tools = q(root, 'tools'), pred = q(root, 'pred'), tb = q(root, 'tb'), out = q(root, 'out'), vis = q(root, 'vis');\n  const SP = [['red', 'red', 'blue', 'green']]; // red is half the spinner\n  let tool = 'coin', counts = {}, trials = 0, guess = null;\n  const outcomes = () => tool === 'coin' ? ['H', 'T'] : tool === 'die' ? ['1', '2', '3', '4', '5', '6'] : ['red', 'blue', 'green'];\n  const fair = () => tool !== 'spin';\n  function draw() {\n    tools.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tool));\n    pred.innerHTML = outcomes().map(o => '<button class=\"g4-btn ghost\" data-p=\"' + o + '\" aria-pressed=\"' + (guess === o) + '\">' + L.out[o] + '</button>').join('') + '<button class=\"g4-btn ghost\" data-p=\"eq\" aria-pressed=\"' + (guess === 'eq') + '\">' + L.equal + '</button>';\n    const max = Math.max(1, ...outcomes().map(o => counts[o] || 0));\n    tb.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:17px\">' + outcomes().map(o => { const n = counts[o] || 0; return '<tr><td style=\"padding:2px 8px;font-weight:800\">' + L.out[o] + '</td><td style=\"padding:2px 6px;min-width:120px\"><div style=\"height:16px;width:' + (n / max * 120) + 'px;background:#fbbf24;border-radius:4px\"></div></td><td style=\"padding:2px 8px\">' + n + '</td></tr>'; }).join('') + '</table><p style=\"text-align:center;margin:2px 0\">' + L.trials(trials) + '</p>';\n    vis.innerHTML = tool === 'spin' ? '<svg viewBox=\"0 0 100 100\" width=\"90\" aria-label=\"' + L.spinLab + '\"><path d=\"M50 50 L50 5 A45 45 0 0 1 50 95 Z\" fill=\"#ef4444\"/><path d=\"M50 50 L50 95 A45 45 0 0 1 5 50 Z\" fill=\"#3b82f6\"/><path d=\"M50 50 L5 50 A45 45 0 0 1 50 5 Z\" fill=\"#22c55e\"/></svg>' : tool === 'coin' ? '<span style=\"font-size:48px\">🪙</span>' : '<span style=\"font-size:48px\">🎲</span>';\n  }\n  function setTool(t) { tool = t; counts = {}; trials = 0; guess = null; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function run() {\n    if (!guess) { out.className = 'g4-out'; out.innerHTML = L.predictFirst; return; }\n    for (let i = 0; i < 20; i++) { const o = tool === 'coin' ? ['H', 'T'][rnd(0, 1)] : tool === 'die' ? String(rnd(1, 6)) : SP[0][rnd(0, 3)]; counts[o] = (counts[o] || 0) + 1; }\n    trials += 20; draw();\n    const right = fair() ? 'eq' : 'red', ok = guess === right;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + (fair() ? L.whyFair(tool) : L.whySpin) + ' ' + L.more;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.t) return setTool(b.dataset.t);\n    if (b.dataset.p) { guess = b.dataset.p; draw(); return; }\n    if (b.dataset.k === 'run') run(); else if (b.dataset.k === 'new') setTool(tool);\n  });\n  setTool(['coin', 'die', 'spin'][rnd(0, 2)]);\n})(__rev({\"out\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\",\"6\":\"6\",\"H\":\"heads\",\"T\":\"tails\",\"red\":\"red\",\"blue\":\"blue\",\"green\":\"green\"},\"equal\":\"All equally likely\",\"spinLab\":\"spinner: half red, a quarter blue, a quarter green\",\"trials\":{\"__fn\":\"n => 'Trials so far: ' + n\"},\"ask\":\"Choose a coin, a die or the spinner. Predict which outcome is most likely, then do 20 trials.\",\"predictFirst\":\"Make a prediction first: tap an outcome (or \\\"All equally likely\\\").\",\"yes\":\"Your prediction was right.\",\"no\":\"Not quite.\",\"whyFair\":{\"__fn\":\"t => t === 'coin' ? 'Heads and tails are equally likely, but in 20 tosses the counts are seldom exactly equal.' : 'Each number from 1 to 6 is equally likely, but in a few trials some numbers come up more often by chance.'\"},\"whySpin\":\"Red covers half the spinner, so red is the most likely colour: about half of the spins.\",\"more\":\"Do 20 more trials: as the number of trials grows, the results get closer to what we expect.\"}), document.getElementById('g5-s1604')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Record results with tally marks in a table, and compare your results with your classmates' results.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What are the possible outcomes when you toss a coin?",
     "options": [
      "red, blue or green",
      "only heads",
      "heads or tails",
      "1, 2, 3, 4, 5 or 6"
     ],
     "answer": 2,
     "topic": "Probability"
    },
    {
     "type": "input",
     "text": "How many possible outcomes are there when you roll a die?",
     "answer": "6",
     "topic": "Probability"
    },
    {
     "type": "mc",
     "text": "A spinner is half red, a quarter blue and a quarter green. Which colour is the most likely?",
     "options": [
      "they are all equally likely",
      "red",
      "blue",
      "green"
     ],
     "answer": 1,
     "topic": "Probability"
    },
    {
     "type": "mc",
     "text": "Thabo tosses a coin 20 times. About how many heads can he expect?",
     "options": [
      "about 10",
      "exactly 20",
      "0",
      "exactly 5"
     ],
     "answer": 0,
     "topic": "Probability"
    },
    {
     "type": "input",
     "text": "In 20 rolls of a die, 1 came up 3 times, 2 came up 4 times, 3 twice, 4 five times and 5 three times. How many times did 6 come up?",
     "answer": "3",
     "topic": "Probability"
    },
    {
     "type": "mc",
     "text": "Lindi tosses a coin 20 times and gets 13 heads. Does this prove the coin is unfair?",
     "options": [
      "Yes, definitely.",
      "Yes: heads is now more likely.",
      "No: tails must come up next.",
      "No: results vary when there are only a few trials."
     ],
     "answer": 3,
     "topic": "Probability"
    },
    {
     "type": "input",
     "text": "A spinner is a quarter blue. In 20 spins, about how many times would you expect blue?",
     "answer": "5",
     "topic": "Probability"
    },
    {
     "type": "input",
     "text": "Two groups each tossed a coin 20 times. One group got 9 heads and the other got 12 heads. How many tails did they get altogether?",
     "answer": "19",
     "topic": "Probability"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 16,
  "chapterName": "Data Handling and Probability",
  "topics": [
   {
    "name": "Tallies and the mode",
    "questions": [
     {
      "num": "1",
      "text": "Number of goals scored in 10 matches: 3, 5, 4, 5, 6, 5, 3, 4, 5, 7",
      "parts": [
       {
        "label": "a)",
        "text": "What is the mode?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How many times was it scored?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "What was the highest number of goals?",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Ask 20 people in your class or family what their favourite fruit is. Record the answers with tally marks in a table, and order the groups from smallest to largest.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     }
    ]
   },
   {
    "name": "Pictographs and bar graphs",
    "questions": [
     {
      "num": "3",
      "text": "In a pictograph one 📕 stands for 2 books. How many books do these rows show?",
      "parts": [
       {
        "label": "a)",
        "text": "📕📕📕 and half a 📕",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "📕📕📕📕📕",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "Draw a bar graph of this data: favourite sports: soccer 9, netball 7, cricket 4, swimming 6. Give it a title and label the axes. Write one conclusion.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 5
       }
      ]
     }
    ]
   },
   {
    "name": "Pie charts",
    "questions": [
     {
      "num": "5",
      "text": "36 learners were asked about their favourite fruit. ½ chose oranges, ¼ chose apples and ¼ chose bananas. How many chose:",
      "parts": [
       {
        "label": "a)",
        "text": "oranges?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "apples?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "bananas?",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Draw a pie chart for this data and colour each slice.",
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
    "name": "Probability",
    "questions": [
     {
      "num": "7",
      "text": "A spinner has 4 equal parts: red, blue, green and yellow.",
      "parts": [
       {
        "label": "a)",
        "text": "List the possible outcomes.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Are the outcomes equally likely? Explain.",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Toss a coin 20 times and record the results with tally marks. Compare your results with what you expected.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     },
     {
      "num": "9",
      "text": "How many of the outcomes of rolling a die are even numbers?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 16,
  "chapterName": "Chapter 16 — Data Handling and Probability",
  "topics": [
   {
    "name": "Tallies and the mode",
    "answers": [
     {
      "num": "Q1a",
      "ans": "5",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "7",
      "note": ""
     },
     {
      "num": "Q2",
      "ans": "—",
      "note": "tally groups of five; totals add up to 20"
     }
    ]
   },
   {
    "name": "Pictographs and bar graphs",
    "answers": [
     {
      "num": "Q3a",
      "ans": "7",
      "note": "3 × 2 + 1"
     },
     {
      "num": "Q3b",
      "ans": "10",
      "note": "5 × 2"
     },
     {
      "num": "Q4",
      "ans": "—",
      "note": "four bars of the right heights, a title, labelled axes; e.g. soccer is the most popular"
     }
    ]
   },
   {
    "name": "Pie charts",
    "answers": [
     {
      "num": "Q5a",
      "ans": "18",
      "note": "36 ÷ 2"
     },
     {
      "num": "Q5b",
      "ans": "9",
      "note": "36 ÷ 4"
     },
     {
      "num": "Q5c",
      "ans": "9",
      "note": "36 ÷ 4"
     },
     {
      "num": "Q6",
      "ans": "—",
      "note": "half the circle for oranges and a quarter each for apples and bananas"
     }
    ]
   },
   {
    "name": "Probability",
    "answers": [
     {
      "num": "Q7a",
      "ans": "—",
      "note": "red, blue, green, yellow"
     },
     {
      "num": "Q7b",
      "ans": "✓",
      "note": "yes: the four parts are the same size"
     },
     {
      "num": "Q8",
      "ans": "—",
      "note": "about 10 heads and 10 tails expected; small differences are normal"
     },
     {
      "num": "Q9",
      "ans": "3",
      "note": "2, 4 and 6"
     }
    ]
   }
  ]
 }
});
