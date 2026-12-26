// Math Magician — Grade 6, Chapter 8 (Data Handling)
// Generated from one bilingual source (scripts/math-gr6/gen_ch8.js); edit both languages there.
MathMagician.registerChapter(8, {
 "topics": [
  {
   "id": 801,
   "chapter": 8,
   "name": "Collecting and sorting data",
   "fullName": "Collecting data and sorting it into intervals",
   "lesson": {
    "heading": "Collecting data and sorting it into intervals",
    "sub": "Chapter 8 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/water.webp\" srcset=\"/assets/stickers/water@2x.webp 2x\" alt=\"\"><p>How long do learners in your school travel every morning? To answer a question like this we collect <strong>data</strong>: facts and numbers about people or things.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Ask, count, sort</div><p>A <strong>questionnaire</strong> is a list of questions. In this grade we use questions with the answer <strong>yes</strong> or <strong>no</strong>, for example: “Do you recycle at home?”<br>Count the answers with <strong>tally marks</strong>. Every fifth mark goes across: <svg viewBox=\"0 0 84 42\" style=\"height:38px;display:inline-block;vertical-align:middle;margin:0 6px\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M6 6 V36\"/><path d=\"M16 6 V36\"/><path d=\"M26 6 V36\"/><path d=\"M36 6 V36\"/><path d=\"M6 34 L44 8\"/><path d=\"M60 6 V36\"/><path d=\"M70 6 V36\"/></g></svg> = 7.<br>When there are many different numbers, sort them into <strong>intervals</strong> (groups of the same size), such as 10 – 19 and 20 – 29.<br>Can you not ask everybody? Then ask a <strong>fair</strong> group: people of all kinds, and not only your friends or only one class.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Sort these travel times (in minutes) into intervals</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>5; 12; 18; 25; 31; 8; 15; 22; 10; 45; 14; 27; 35; 9; 20; 16; 38; 24; 11; 29</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Go through the list one number at a time. Make a tally mark next to the right interval.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Minutes</th><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Learners</th></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">0 – 9</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">3</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">10 – 19</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">7</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">20 – 29</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">6</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">30 – 39</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">3</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">40 – 49</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">1</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Check: 3 + 7 + 6 + 3 + 1 = 20, and there are 20 numbers in the list.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ From a small group to the whole school</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You ask 25 learners. 5 of them come to school by bike. The school has 500 learners.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>How many groups of 25 are there in the school? <span class=\"math\">500 ÷ 25 = 20</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Expect about 5 in every group: <span class=\"math\">20 × 5 = 100</span> learners. It is not exact, but it is a good guess if your group is fair.</span></div></div><div class=\"g4-sim\" id=\"g6-s801\"><h4>🎮 Sort into Intervals</h4><p class=\"how\">Count how many numbers belong in each interval.</p><p data-k=\"task\" style=\"font-size:20px;font-weight:800;margin:6px 0\"></p><div data-k=\"data\" style=\"text-align:center\"></div><div data-k=\"tb\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const task = q(root, 'task'), data = q(root, 'data'), tb = q(root, 'tb'), out = q(root, 'out');\n  let v = [], lo = 0, st = 10, set = -1;\n  const inI = (x, i) => x >= lo + i * st && x < lo + (i + 1) * st, nm = i => (lo + i * st) + ' – ' + (lo + (i + 1) * st - 1);\n  const show = hi => { data.innerHTML = v.map(x => '<span style=\"display:inline-block;min-width:34px;text-align:center;margin:3px;padding:4px 5px;border:2px solid ' + (hi !== undefined && inI(x, hi) ? '#f59e0b;background:rgba(245,158,11,.25)' : 'rgba(148,163,184,.5)') + ';border-radius:6px;font-size:18px;font-weight:800\">' + x + '</span>').join(''); };\n  function fresh() {\n    const o = set; do set = rnd(0, L.sets.length - 1); while (set === o);\n    [, lo, st] = L.sets[set]; v = Array.from({ length: rnd(13, 18) }, () => rnd(lo, lo + 4 * st - 1)); v[0] = lo + st; v[1] = lo + 2 * st - 1; v.sort(() => Math.random() - 0.5);\n    task.innerHTML = L.sets[set][0]; show();\n    tb.innerHTML = '<table style=\"margin:8px auto;border-collapse:collapse;font-size:18px\"><tr><th style=\"padding:4px 14px;text-align:left\">' + L.int + '</th><th style=\"padding:4px 10px\">' + L.freq + '</th></tr>' + [0, 1, 2, 3].map(i => '<tr><td style=\"padding:3px 14px;font-weight:800\">' + nm(i) + '</td><td style=\"padding:3px 10px;text-align:center\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + nm(i) + '\" style=\"width:64px\"></td></tr>').join('') + '</table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask(v.length);\n  }\n  function check() {\n    let first = -1, sum = 0;\n    [0, 1, 2, 3].forEach(i => { const e = tb.querySelector('[data-i=\"' + i + '\"]'), n = num(e.value), w = v.filter(x => inI(x, i)).length; sum += w; e.style.borderColor = n === w ? '#22c55e' : '#f43f5e'; if (n !== w && first < 0) first = i; });\n    show(first < 0 ? undefined : first); out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad');\n    out.innerHTML = first < 0 ? L.good(sum) : L.bad(nm(first), lo + first * st, lo + (first + 1) * st - 1);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"int\":\"Interval\",\"freq\":\"How many\",\"sets\":[[\"Litres of water used per home in a day\",100,25],[\"Marks out of 50\",10,10],[\"Ages of people at a clinic\",0,20],[\"Temperature at noon, in °C\",12,5],[\"Minutes of reading in a week\",30,30]],\"ask\":{\"__fn\":\"n => `There are ${n} numbers. Your answers must add up to ${n}.`\"},\"good\":{\"__fn\":\"n => `Correct! All ${n} numbers are in the right interval.`\"},\"bad\":{\"__fn\":\"(t, a, b) => `Look at the interval ${t}. The numbers from ${a} to ${b} are now orange. Count them.`\"}}), document.getElementById('g6-s801')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Intervals may not overlap. With 10 – 20 and 20 – 30 you would not know where to put 20.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Which number do these tally marks show?<svg viewBox=\"0 0 192 42\" style=\"height:38px;display:inline-block;vertical-align:middle;margin:0 6px\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M6 6 V36\"/><path d=\"M16 6 V36\"/><path d=\"M26 6 V36\"/><path d=\"M36 6 V36\"/><path d=\"M6 34 L44 8\"/><path d=\"M60 6 V36\"/><path d=\"M70 6 V36\"/><path d=\"M80 6 V36\"/><path d=\"M90 6 V36\"/><path d=\"M60 34 L98 8\"/><path d=\"M114 6 V36\"/><path d=\"M124 6 V36\"/><path d=\"M134 6 V36\"/><path d=\"M144 6 V36\"/><path d=\"M114 34 L152 8\"/><path d=\"M168 6 V36\"/><path d=\"M178 6 V36\"/></g></svg>",
     "answer": "17",
     "topic": "Collecting and sorting data"
    },
    {
     "type": "mc",
     "text": "Which question can you answer with only yes or no?",
     "options": [
      "Do you have a water tank at home?",
      "What is your favourite fruit?",
      "How do you get to school?",
      "How old are you?"
     ],
     "answer": 0,
     "topic": "Collecting and sorting data"
    },
    {
     "type": "input",
     "text": "Ages at a clinic: 34; 7; 41; 29; 38; 62; 30; 15; 39; 40. How many ages are in the interval 30 – 39?",
     "answer": "4",
     "topic": "Collecting and sorting data"
    },
    {
     "type": "input",
     "text": "The table shows how long another class travels to school. How many learners are there altogether?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Minutes</th><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Learners</th></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">0 – 9</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">5</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">10 – 19</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">8</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">20 – 29</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">9</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">30 – 39</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">4</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">40 – 49</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">2</td></tr></table>",
     "answer": "28",
     "topic": "Collecting and sorting data"
    },
    {
     "type": "mc",
     "text": "The intervals are 100 – 119; 120 – 139; 140 – 159. In which interval does 140 belong?",
     "options": [
      "in two intervals",
      "100 – 119",
      "120 – 139",
      "140 – 159"
     ],
     "answer": 3,
     "topic": "Collecting and sorting data"
    },
    {
     "type": "mc",
     "text": "You want to know which sport the learners in your school like best. Which group is the fairest to ask?",
     "options": [
      "your best friends",
      "only the Grade 1 learners",
      "10 learners from every grade",
      "the soccer team"
     ],
     "answer": 2,
     "topic": "Collecting and sorting data"
    },
    {
     "type": "input",
     "text": "32 learners wrote a test. The table shows their marks, but one number is missing. What is □?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Marks</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">0 – 9</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">10 – 19</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">20 – 29</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">30 – 39</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Learners</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">4</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">9</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">□</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">8</td></tr></table>",
     "answer": "11",
     "topic": "Collecting and sorting data"
    },
    {
     "type": "input",
     "text": "In a group of 20 learners, 10 learners travel for 20 minutes or longer. The school has 640 learners. About how many learners in the whole school do you expect to travel for 20 minutes or longer?",
     "answer": "320",
     "topic": "Collecting and sorting data"
    }
   ]
  },
  {
   "id": 802,
   "chapter": 8,
   "name": "Mode and median",
   "fullName": "Finding the mode and the median",
   "lesson": {
    "heading": "Finding the mode and the median",
    "sub": "Chapter 8 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/leather-shoe.webp\" srcset=\"/assets/stickers/leather-shoe@2x.webp 2x\" alt=\"\"><p>A shoe shop sells many sizes. Which size must it order the most? And what is the size in the middle? One number can tell us a lot about a whole list.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Mode and median</div><p>The <strong>mode</strong> is the value that comes up the <strong>most often</strong>.<br>The <strong>median</strong> is the value in the <strong>middle</strong> when all the values are in order. There are as many values before it as after it.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Shoe sizes: 5; 3; 6; 5; 4; 7; 5. Find the mode and the median.</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Write the values in order: 3; 4; 5; 5; 5; 6; 7</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Mode: 5 comes up three times, more than any other size.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Median: there are 7 values, so the 4th one is in the middle. The median is 5.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Test marks: 18; 9; 14; 9; 20</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>In order: 9; 9; 14; 18; 20</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Mode: 9. Median: 14, the 3rd of the 5 values.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The mode and the median do not have to be the same.</span></div></div><div class=\"g4-sim\" id=\"g6-s802\"><h4>🎮 Order and Find</h4><p class=\"how\">Tap the numbers from the smallest to the biggest. Then type the median and the mode.</p><p data-k=\"task\" style=\"font-size:20px;font-weight:800;margin:6px 0\"></p><div class=\"g4-row\" data-k=\"box\" style=\"min-height:48px\"></div><div data-k=\"line\" style=\"text-align:center;margin:8px 0\"></div><div class=\"g4-row\" style=\"align-items:center;font-size:19px\"><span>Median</span><input class=\"g4-input\" data-k=\"med\" inputmode=\"numeric\" aria-label=\"median\" style=\"width:70px\"><span>Mode</span><input class=\"g4-input\" data-k=\"mod\" inputmode=\"numeric\" aria-label=\"mode\" style=\"width:70px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const task = q(root, 'task'), box = q(root, 'box'), line = q(root, 'line'), med = q(root, 'med'), mod = q(root, 'mod'), out = q(root, 'out');\n  let v = [], done = [], set = 0, md = 0, mo = 0;\n  const say = (c, t) => { out.className = 'g4-out' + (c ? ' ' + c : ''); out.innerHTML = t; };\n  function draw(mark) {\n    box.innerHTML = v.map((x, i) => done.includes(i) ? '' : '<button class=\"g4-btn ghost\" data-i=\"' + i + '\" style=\"min-width:58px;font-size:20px\">' + x + '</button>').join('');\n    const mid = (v.length - 1) / 2;\n    line.innerHTML = v.map((_, i) => '<span style=\"display:inline-block;min-width:34px;height:36px;line-height:34px;margin:2px;text-align:center;font-size:18px;font-weight:800;border-bottom:4px solid ' + (mark && i === mid ? '#f59e0b' : 'rgba(148,163,184,.6)') + '\">' + (i < done.length ? v[done[i]] : '') + '</span>').join('');\n  }\n  function fresh() {\n    const n = [5, 7, 7, 9][rnd(0, 3)], o = set; do set = rnd(0, L.sets.length - 1); while (set === o); const [, a, b] = L.sets[set], s = new Set(); while (s.size < n - 1) s.add(rnd(a, b));\n    v = [...s]; mo = v[rnd(0, v.length - 1)]; v.push(mo); if (n === 9) { const i = v.findIndex(x => x !== mo); v[i] = mo; }\n    const so = v.slice().sort((x, y) => x - y); md = so[(n - 1) / 2]; v = shuffle(v); done = []; med.value = mod.value = ''; med.style.borderColor = mod.style.borderColor = '';\n    task.innerHTML = L.sets[set][0]; draw(); say('', L.ask);\n  }\n  function check() {\n    if (done.length < v.length) return say('bad', L.first);\n    const a = num(med.value) === md, b = num(mod.value) === mo; med.style.borderColor = a ? '#22c55e' : '#f43f5e'; mod.style.borderColor = b ? '#22c55e' : '#f43f5e'; draw(true);\n    say(a && b ? 'good' : 'bad', a && b ? L.good(md, mo) : !a ? L.badMed((v.length - 1) / 2) : L.badMod);\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.i) { const i = +b.dataset.i, rest = v.filter((_, j) => !done.includes(j)); if (v[i] !== Math.min(...rest)) return say('bad', L.small(v[i])); done.push(i); draw(); return say('', done.length === v.length ? L.now : L.ask); }\n    if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"sets\":[[\"Temperatures in °C\",8,34],[\"Goals scored by teams\",1,15],[\"Marks out of 50\",15,49],[\"Ages of people in a taxi\",6,70]],\"ask\":\"Which number is the smallest one that is left?\",\"small\":{\"__fn\":\"n => `${n} is not the smallest one that is left.`\"},\"now\":\"In order! Now find the middle value and the value that comes up most often.\",\"first\":\"First put all the numbers in order.\",\"good\":{\"__fn\":\"(a, b) => `Correct! The median is ${a} and the mode is ${b}.`\"},\"badMed\":{\"__fn\":\"n => `The median is the middle value. There are ${n} values before it and ${n} values after it. Look at the orange line.`\"},\"badMod\":\"The median is right. The mode is the value that comes up most often.\"}), document.getElementById('g6-s802')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Always put the values in order before you look for the median. The middle of a mixed-up list is not the median.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the mode of 4; 7; 7; 9; 3?",
     "answer": "7",
     "topic": "Mode and median"
    },
    {
     "type": "mc",
     "text": "What is the median?",
     "options": [
      "all the values added together",
      "the middle value when the values are in order",
      "the biggest value",
      "the value that comes up most often"
     ],
     "answer": 1,
     "topic": "Mode and median"
    },
    {
     "type": "input",
     "text": "What is the median of 12; 5; 9; 20; 7?",
     "answer": "9",
     "topic": "Mode and median"
    },
    {
     "type": "input",
     "text": "Seven learners collected this many cans: 38; 45; 29; 41; 38; 52; 33. What is the median?",
     "answer": "38",
     "topic": "Mode and median"
    },
    {
     "type": "mc",
     "text": "A shop sold these shirt sizes: M; L; S; M; XL; M; L; S; M. What is the mode?",
     "options": [
      "S",
      "M",
      "L",
      "XL"
     ],
     "answer": 1,
     "topic": "Mode and median"
    },
    {
     "type": "input",
     "text": "Fifteen learners stand in a row from the shortest to the tallest. In which position is the learner with the median height? Type only the number.",
     "answer": "8",
     "altAnswers": [
      "8th",
      "8ste"
     ],
     "topic": "Mode and median"
    },
    {
     "type": "input",
     "text": "Five marks are 8; 10; 12; 15; 20. The teacher changes 20 to 25. What is the new median?",
     "answer": "12",
     "topic": "Mode and median"
    },
    {
     "type": "input",
     "text": "Rain in five months, in mm. Town A: 42; 65; 38; 71; 50. Town B: 88; 35; 61; 90; 74. How many mm bigger is the median of Town B than the median of Town A?",
     "answer": "24",
     "altAnswers": [
      "24 mm"
     ],
     "topic": "Mode and median"
    }
   ]
  },
  {
   "id": 803,
   "chapter": 8,
   "name": "Double bar graphs",
   "fullName": "Reading, drawing and comparing with double bar graphs",
   "lesson": {
    "heading": "Reading, drawing and comparing with double bar graphs",
    "sub": "Chapter 8 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/aluminium-can.webp\" srcset=\"/assets/stickers/aluminium-can@2x.webp 2x\" alt=\"\"><p>Grade 5 and Grade 6 both collect rubbish for recycling. A <strong>double bar graph</strong> puts the bars of two groups next to each other, so we can compare them at once.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Parts of a double bar graph</div><p><svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Grade 5, Grade 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">paper</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastic</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">cans</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glass</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 6</text></svg>This graph shows how many kilograms of material each grade recycled.<br>The <strong>key</strong> tells you which colour belongs to which group.<br>The <strong>scale</strong> on the left goes up in steps of 10. A bar that ends halfway between 20 and 30 shows 25.<br>A graph also needs a <strong>heading</strong> and <strong>labels</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How much more paper did Grade 6 recycle than Grade 5?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Find “paper” and read both bars: Grade 5 has 40 kg and Grade 6 has 55 kg.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>55 − 40 = 15, so Grade 6 recycled 15 kg more.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Conclusion: Grade 6 recycled more of every material except glass.</span></div></div><div class=\"g4-sim\" id=\"g6-s803\"><h4>🎮 Ask the Graph</h4><p class=\"how\">Read the bars and answer the question. Use the key and the scale.</p><p data-k=\"title\" style=\"font-size:18px;font-weight:800;margin:6px 0\"></p><div class=\"g4-stage\" data-k=\"g\"></div><p data-k=\"task\" style=\"font-size:20px;font-weight:700;margin:8px 0\"></p><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"answer\" style=\"width:90px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const title = q(root, 'title'), g = q(root, 'g'), task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');\n  let c = {}, k = 0, i = 0, w = 0, set = -1;\n  const sum = a => a.reduce((x, y) => x + y, 0);\n  function fresh() {\n    const o = set; do set = rnd(0, L.sets.length - 1); while (set === o);\n    const s = L.sets[set], step = s[4]; let r = () => rnd(2, 15) * step / 2;\n    do c = { cats: s[2], names: s[1], unit: s[3], step, max: step * 8, a: s[2].map(r), b: s[2].map(r) }; while (c.a.some((x, j) => x === c.b[j]) || sum(c.a) <= sum(c.b));\n    const ok = k; do k = rnd(0, 4); while (k === ok); i = rnd(0, c.cats.length - 1);\n    w = k === 0 ? c.a[i] : k === 1 ? Math.abs(c.a[i] - c.b[i]) : k === 2 ? sum(c.b) : k === 3 ? c.a[i] + c.b[i] : sum(c.a) - sum(c.b);\n    title.innerHTML = s[0]; g.innerHTML = L.dbar(c); task.innerHTML = L.task(k, c.names[0], c.names[1], c.cats[i], c.unit); inp.value = ''; inp.style.borderColor = ''; out.className = 'g4-out'; out.innerHTML = L.ask(step / 2);\n  }\n  function check() {\n    const ok = num(inp.value) === w; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    const A = c.a[i], B = c.b[i], how = k === 0 ? '' : k === 1 ? Math.max(A, B) + ' − ' + Math.min(A, B) + ' = ' + w : k === 2 ? c.b.join(' + ') + ' = ' + w : k === 3 ? A + ' + ' + B + ' = ' + w : sum(c.a) + ' − ' + sum(c.b) + ' = ' + w;\n    out.innerHTML = ok ? L.good + ' ' + how : L.bad(k, c.step / 2);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"dbar\":{\"__fn\":\"function (c) {\\n  const L = 52, B = 222, H = 190, W = 336, y = v => B - v / c.max * H, gw = W / c.cats.length, bw = Math.min(34, gw / 2 - 8);\\n  let s = '';\\n  for (let v = 0; v <= c.max; v += c.step) s += '<line x1=\\\"' + L + '\\\" y1=\\\"' + y(v) + '\\\" x2=\\\"' + (L + W) + '\\\" y2=\\\"' + y(v) + '\\\" stroke=\\\"currentColor\\\" stroke-opacity=\\\"' + (v ? 0.25 : 1) + '\\\" stroke-width=\\\"' + (v ? 1 : 2.5) + '\\\"/><text x=\\\"' + (L - 7) + '\\\" y=\\\"' + (y(v) + 6) + '\\\" text-anchor=\\\"end\\\" font-size=\\\"17\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  c.cats.forEach((t, i) => {\\n    const x = L + gw * (i + 0.5);\\n    s += '<rect x=\\\"' + (x - bw) + '\\\" y=\\\"' + y(c.a[i]) + '\\\" width=\\\"' + bw + '\\\" height=\\\"' + (B - y(c.a[i])) + '\\\" fill=\\\"#f59e0b\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1\\\"/><rect x=\\\"' + x + '\\\" y=\\\"' + y(c.b[i]) + '\\\" width=\\\"' + bw + '\\\" height=\\\"' + (B - y(c.b[i])) + '\\\" fill=\\\"#0284c7\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1\\\"/><text x=\\\"' + x + '\\\" y=\\\"' + (B + 21) + '\\\" text-anchor=\\\"middle\\\" font-size=\\\"17\\\" font-weight=\\\"700\\\" fill=\\\"currentColor\\\">' + t + '</text>';\\n  });\\n  s += '<text x=\\\"6\\\" y=\\\"17\\\" font-size=\\\"18\\\" fill=\\\"currentColor\\\">' + c.unit + '</text>';\\n  s += '<rect x=\\\"90\\\" y=\\\"256\\\" width=\\\"17\\\" height=\\\"17\\\" fill=\\\"#f59e0b\\\"/><text x=\\\"113\\\" y=\\\"270\\\" font-size=\\\"17\\\" font-weight=\\\"700\\\" fill=\\\"currentColor\\\">' + c.names[0] + '</text><rect x=\\\"230\\\" y=\\\"256\\\" width=\\\"17\\\" height=\\\"17\\\" fill=\\\"#0284c7\\\"/><text x=\\\"253\\\" y=\\\"270\\\" font-size=\\\"17\\\" font-weight=\\\"700\\\" fill=\\\"currentColor\\\">' + c.names[1] + '</text>';\\n  return '<svg viewBox=\\\"0 0 400 280\\\" style=\\\"width:100%;max-width:440px;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-label=\\\"' + c.names.join(', ') + '\\\">' + s + '</svg>';\\n}\"},\"sets\":[[\"Visitors to the library\",[\"Boys\",\"Girls\"],[\"Mon\",\"Tue\",\"Wed\",\"Thu\"],\"visitors\",10],[\"Homes with water and electricity\",[\"Water\",\"Electricity\"],[\"A-town\",\"B-town\",\"C-town\"],\"homes\",100],[\"Rubbish picked up at two beaches\",[\"2025\",\"2026\"],[\"plastic\",\"cans\",\"glass\",\"paper\"],\"kg\",20],[\"Sport that learners play\",[\"Grade 6A\",\"Grade 6B\"],[\"soccer\",\"netball\",\"chess\"],\"learners\",2],[\"Vegetables sold at a market\",[\"Friday\",\"Saturday\"],[\"carrots\",\"onions\",\"beans\",\"pumpkin\"],\"bags\",50]],\"task\":{\"__fn\":\"(k, A, B, c, u) => [`${A}: what number does the bar for “${c}” show?`, `What is the difference between ${A} and ${B} for “${c}”?`, `Add all the bars for ${B}. What is the total?`, `What do ${A} and ${B} have together for “${c}”?`, `Find the total for ${A} and the total for ${B}. How much bigger is the total for ${A}?`][k]\"},\"ask\":{\"__fn\":\"h => `Halfway between two lines on the scale is ${h} more than the lower line.`\"},\"good\":\"Correct!\",\"bad\":{\"__fn\":\"(k, h) => ['Find the colour in the key, then follow the top of the bar to the scale. ', 'Read both bars and subtract. ', 'Read every bar of that colour and add. ', 'Read both bars and add. ', 'Add the bars of each colour first. Then subtract. '][k] + `Half a step on the scale is ${h}.`\"}}), document.getElementById('g6-s803')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Always read the key and the scale before you answer. One line on the scale can stand for 2, 10 or even 100.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many kilograms of cans did Grade 5 recycle?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Grade 5, Grade 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">paper</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastic</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">cans</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glass</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 6</text></svg>",
     "answer": "15",
     "altAnswers": [
      "15 kg"
     ],
     "topic": "Double bar graphs"
    },
    {
     "type": "mc",
     "text": "What does the key of a double bar graph tell you?",
     "options": [
      "which colour belongs to which group",
      "the biggest number",
      "who drew the graph",
      "the answer"
     ],
     "answer": 0,
     "topic": "Double bar graphs"
    },
    {
     "type": "input",
     "text": "How many more kilograms of plastic did Grade 6 recycle than Grade 5?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Grade 5, Grade 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">paper</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastic</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">cans</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glass</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 6</text></svg>",
     "answer": "10",
     "altAnswers": [
      "10 kg"
     ],
     "topic": "Double bar graphs"
    },
    {
     "type": "input",
     "text": "How many kilograms did Grade 5 recycle altogether?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Grade 5, Grade 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">paper</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastic</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">cans</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glass</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 6</text></svg>",
     "answer": "110",
     "altAnswers": [
      "110 kg"
     ],
     "topic": "Double bar graphs"
    },
    {
     "type": "mc",
     "text": "Of which material did Grade 5 recycle more than Grade 6?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Grade 5, Grade 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">paper</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastic</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">cans</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glass</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 6</text></svg>",
     "options": [
      "paper",
      "plastic",
      "cans",
      "glass"
     ],
     "answer": 3,
     "topic": "Double bar graphs"
    },
    {
     "type": "mc",
     "text": "For which data is a double bar graph the best choice?",
     "options": [
      "the rain in one town in one year",
      "the time on a clock",
      "the number of boys and girls in four kinds of sport",
      "the height of one tree"
     ],
     "answer": 2,
     "topic": "Double bar graphs"
    },
    {
     "type": "input",
     "text": "How many more kilograms did Grade 6 recycle than Grade 5 for all the materials together?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Grade 5, Grade 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">paper</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastic</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">cans</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glass</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 6</text></svg>",
     "answer": "10",
     "altAnswers": [
      "10 kg"
     ],
     "topic": "Double bar graphs"
    },
    {
     "type": "input",
     "text": "A buyer pays R2 for 1 kg of plastic and R12 for 1 kg of cans. How much money do the two grades get together for their plastic and cans?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Grade 5, Grade 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">paper</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastic</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">cans</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glass</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Grade 6</text></svg>",
     "answer": "R540",
     "altAnswers": [
      "540"
     ],
     "topic": "Double bar graphs"
    }
   ]
  },
  {
   "id": 804,
   "chapter": 8,
   "name": "Pictographs and pie charts",
   "fullName": "Reading pictographs and pie charts",
   "lesson": {
    "heading": "Reading pictographs and pie charts",
    "sub": "Chapter 8 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tree.webp\" srcset=\"/assets/stickers/tree@2x.webp 2x\" alt=\"\"><p>Four schools planted hundreds of trees. We cannot draw every tree, so <strong>one picture stands for many trees</strong>. A pie chart shows the parts of a whole group.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Pictograph: read the key first</div><p><svg viewBox=\"0 0 400 192\" style=\"width:100%;max-width:420px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"30\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School A</text><line x1=\"0\" y1=\"42\" x2=\"400\" y2=\"42\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 24 V11 A13 13 0 0 0 266 37 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"66\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School B</text><line x1=\"0\" y1=\"78\" x2=\"400\" y2=\"78\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"102\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School C</text><line x1=\"0\" y1=\"114\" x2=\"400\" y2=\"114\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M300 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"138\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School D</text><line x1=\"0\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 132 V119 A13 13 0 0 0 185 132 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M20 172 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"42\" y=\"178\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">= 20 trees</text></svg>One circle stands for 20 trees, half a circle for 10 trees and a quarter of a circle for 5 trees. School D planted <span class=\"math\">2 × 20 + 5 = 45</span> trees.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Pie chart: parts of a whole</div><p><svg viewBox=\"0 0 160 160\" style=\"width:210px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">walk</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">car</text></svg>This pie chart shows how learners get to school. The whole circle is the <strong>whole group</strong>. Half of the learners walk, a quarter come by taxi, one eighth by bus and one eighth by car. All the parts together make 1 whole.<br>Compare the slices too: half of the circle is twice as big as a quarter, so twice as many learners walk as come by taxi.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ There are 240 learners in the pie chart above. How many come by bus?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The bus slice is one eighth of the circle.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>240 ÷ 8 = 30, so 30 learners come by bus.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Check: 120 walk, 60 take a taxi, 30 take a bus and 30 come by car: 120 + 60 + 30 + 30 = 240</span></div></div><div class=\"g4-sim\" id=\"g6-s804\"><h4>🎮 Pie Chart Reader</h4><p class=\"how\">Find the fraction of the slice. Then find that fraction of the whole group.</p><p data-k=\"task\" style=\"font-size:20px;font-weight:700;margin:6px 0\"></p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 280 280\" style=\"max-width:270px\" aria-hidden=\"true\"></svg></div><div data-k=\"leg\" style=\"text-align:center;margin:6px 0\"></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"answer\" style=\"width:90px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), leg = q(root, 'leg'), out = q(root, 'out'), inp = q(root, 'ans');\n  const SPLITS = [[[1, 2], [1, 4], [1, 8], [1, 8]], [[1, 3], [1, 3], [1, 6], [1, 6]], [[1, 4], [1, 4], [1, 4], [1, 4]], [[1, 2], [1, 4], [1, 4]], [[1, 2], [1, 6], [1, 6], [1, 6]], [[3, 8], [3, 8], [1, 8], [1, 8]]];\n  const COL = ['#f59e0b', '#38bdf8', '#22c55e', '#f472b6'];\n  let parts = [], N = 0, ask = 0, set = 0;\n  const fr = (n, d) => '<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 2px;font-size:15px\"><span style=\"border-bottom:2px solid currentColor;padding:0 2px\">' + n + '</span><span>' + d + '</span></span>';\n  function fresh() {\n    set = rnd(0, L.sets.length - 1); parts = shuffle(SPLITS[rnd(0, SPLITS.length - 1)].slice());\n    const den = parts.reduce((m, [, d]) => Math.max(m, d), 1), lcm = [2, 3, 4, 6, 8].includes(den) ? (parts.some(p => p[1] === 3 || p[1] === 6) ? 6 : 8) : den;\n    N = lcm * rnd(6, 45); ask = rnd(0, parts.length - 1);\n    let a0 = -90, g = '';\n    parts.forEach(([n, d], i) => {\n      const a1 = a0 + 360 * n / d, r = 120, c = 140, t0 = a0 * Math.PI / 180, t1 = a1 * Math.PI / 180, mid = (a0 + a1) / 2 * Math.PI / 180;\n      g += '<path d=\"M' + c + ' ' + c + ' L' + (c + r * Math.cos(t0)).toFixed(1) + ' ' + (c + r * Math.sin(t0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + (c + r * Math.cos(t1)).toFixed(1) + ' ' + (c + r * Math.sin(t1)).toFixed(1) + ' Z\" fill=\"' + COL[i] + '\" stroke=\"#0d1016\" stroke-width=\"3\"/>';\n      g += '<text x=\"' + (c + 74 * Math.cos(mid)).toFixed(1) + '\" y=\"' + (c + 74 * Math.sin(mid) + 8).toFixed(1) + '\" font-size=\"22\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#111\">' + n + '/' + d + '</text>';\n      a0 = a1;\n    });\n    svg.innerHTML = g;\n    leg.innerHTML = parts.map((p, i) => '<span style=\"display:inline-flex;align-items:center;gap:5px;margin:3px 8px;font-size:16px\"><span style=\"width:16px;height:16px;border-radius:4px;background:' + COL[i] + ';display:inline-block\"></span>' + L.sets[set].cats[i] + '</span>').join('');\n    task.innerHTML = L.task(L.sets[set].title, N, L.sets[set].cats[ask]);\n    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const [n, d] = parts[ask], want = N / d * n, v = num(inp.value); if (v === null) return;\n    out.className = 'g4-out ' + (v === want ? 'good' : 'bad');\n    out.innerHTML = v === want ? L.good(fr(n, d), N, want) : L.bad(fr(n, d), N, d);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"sets\":[{\"title\":\"How learners get to school\",\"cats\":[\"walk\",\"taxi\",\"bus\",\"car\"]},{\"title\":\"Water used in a village\",\"cats\":[\"homes\",\"gardens\",\"shops\",\"leaks\"]},{\"title\":\"Energy for cooking\",\"cats\":[\"electricity\",\"gas\",\"wood\",\"paraffin\"]},{\"title\":\"Rubbish that was recycled\",\"cats\":[\"paper\",\"plastic\",\"glass\",\"cans\"]}],\"task\":{\"__fn\":\"(t, N, c) => `${t}. The whole group is ${N}. How many are in the part “${c}”?`\"},\"ask\":\"Use the colours to find the right slice.\",\"good\":{\"__fn\":\"(f, N, w) => `Correct! ${f} of ${N} is ${w}.`\"},\"bad\":{\"__fn\":\"(f, N, d) => `The slice is ${f}. First work out ${N} ÷ ${d}. Then multiply by the top number.`\"}}), document.getElementById('g6-s804')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A pie chart does not show how many there are until you know the size of the whole group.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many trees did School B plant?<svg viewBox=\"0 0 400 192\" style=\"width:100%;max-width:420px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"30\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School A</text><line x1=\"0\" y1=\"42\" x2=\"400\" y2=\"42\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 24 V11 A13 13 0 0 0 266 37 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"66\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School B</text><line x1=\"0\" y1=\"78\" x2=\"400\" y2=\"78\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"102\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School C</text><line x1=\"0\" y1=\"114\" x2=\"400\" y2=\"114\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M300 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"138\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School D</text><line x1=\"0\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 132 V119 A13 13 0 0 0 185 132 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M20 172 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"42\" y=\"178\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">= 20 trees</text></svg>",
     "answer": "60",
     "altAnswers": [
      "60 trees",
      "60 bome"
     ],
     "topic": "Pictographs and pie charts"
    },
    {
     "type": "mc",
     "text": "What does the whole circle of a pie chart show?",
     "options": [
      "the mode",
      "the biggest part",
      "the whole group",
      "half of the group"
     ],
     "answer": 2,
     "topic": "Pictographs and pie charts"
    },
    {
     "type": "input",
     "text": "How many trees did School A plant?<svg viewBox=\"0 0 400 192\" style=\"width:100%;max-width:420px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"30\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School A</text><line x1=\"0\" y1=\"42\" x2=\"400\" y2=\"42\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 24 V11 A13 13 0 0 0 266 37 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"66\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School B</text><line x1=\"0\" y1=\"78\" x2=\"400\" y2=\"78\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"102\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School C</text><line x1=\"0\" y1=\"114\" x2=\"400\" y2=\"114\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M300 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"138\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">School D</text><line x1=\"0\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 132 V119 A13 13 0 0 0 185 132 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M20 172 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"42\" y=\"178\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">= 20 trees</text></svg>",
     "answer": "90",
     "altAnswers": [
      "90 trees",
      "90 bome"
     ],
     "topic": "Pictographs and pie charts"
    },
    {
     "type": "input",
     "text": "The pie chart shows how 360 learners get to school. How many come by taxi?<svg viewBox=\"0 0 160 160\" style=\"width:210px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">walk</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">car</text></svg>",
     "answer": "90",
     "topic": "Pictographs and pie charts"
    },
    {
     "type": "input",
     "text": "A village uses 4 000 kℓ of water in a month. The homes use 3/8 of it. How many kilolitres do the homes use?<svg viewBox=\"0 0 160 160\" style=\"width:220px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 129.5 129.5 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"120.7\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">homes</text><path d=\"M80 80 L129.5 129.5 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"125.7\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">gardens</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">shops</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">leaks</text></svg>",
     "answer": "1 500",
     "altAnswers": [
      "1 500 kℓ",
      "1 500 kl"
     ],
     "topic": "Pictographs and pie charts"
    },
    {
     "type": "mc",
     "text": "In a pictograph one picture stands for 50 people. How many pictures do you need for 425 people?",
     "options": [
      "9",
      "8 and a half",
      "4 and a quarter",
      "8"
     ],
     "answer": 1,
     "topic": "Pictographs and pie charts"
    },
    {
     "type": "input",
     "text": "On a pie chart, 1/2 of the learners like soccer, 1/4 like netball and the rest like chess. Which fraction likes chess? Type it like 2/3.",
     "answer": "1/4",
     "altAnswers": [
      "2/8"
     ],
     "topic": "Pictographs and pie charts"
    },
    {
     "type": "input",
     "text": "One sixth of the learners in this pie chart like chess. That is 35 learners. How many learners like soccer?<svg viewBox=\"0 0 160 160\" style=\"width:210px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 140.6 115.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"118.1\" y=\"63.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">soccer</text><path d=\"M80 80 L140.6 115.0 A70 70 0 0 1 19.4 115.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"80.0\" y=\"129.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">netball</text><path d=\"M80 80 L19.4 115.0 A70 70 0 0 1 19.4 45.0 Z\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"36.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">cricket</text><path d=\"M80 80 L19.4 45.0 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"58.0\" y=\"46.9\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">chess</text></svg>",
     "answer": "70",
     "topic": "Pictographs and pie charts"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 8,
  "chapterName": "Data Handling",
  "topics": [
   {
    "name": "Collecting and sorting data",
    "questions": [
     {
      "num": "1",
      "text": "These are the marks of 15 learners out of 40: 12; 35; 28; 19; 22; 31; 8; 25; 27; 39; 20; 16; 24; 33; 29. Complete a table with these intervals.",
      "parts": [
       {
        "label": "a)",
        "text": "0 – 9",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "10 – 19",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "20 – 29",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "30 – 39",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Write three yes/no questions for a questionnaire about saving water at home.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "Ask 20 learners one of your questions. Show the answers with tally marks and write one sentence about what you found.",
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
    "name": "Mode and median",
    "questions": [
     {
      "num": "4",
      "text": "Find the mode and the median.",
      "parts": [
       {
        "label": "a)",
        "text": "6; 2; 9; 6; 4",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "27; 31; 25; 27; 40; 36; 33",
        "marks": 3
       }
      ]
     },
     {
      "num": "5",
      "text": "Write five different numbers with a median of 20.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "A shop sold shoes of sizes 4; 5; 5; 6; 5; 7; 8. The manager must order more shoes. Which is more useful, the mode or the median? Give a reason.",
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
    "name": "Double bar graphs",
    "questions": [
     {
      "num": "7",
      "text": "The table shows how many homes in two villages use each kind of energy for cooking.<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Energy</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Electricity</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Gas</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Wood</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Village A</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">60</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">25</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">15</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Village B</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">35</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">20</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">45</td></tr></table>",
      "parts": [
       {
        "label": "a)",
        "text": "Draw a double bar graph. Use steps of 10 on the scale.",
        "marks": 6
       },
       {
        "label": "b)",
        "text": "How many homes are there in each village?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "In which village will more trees be cut down? Give a reason.",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Give two things that a graph needs besides the bars.",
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
    "name": "Pictographs and pie charts",
    "questions": [
     {
      "num": "9",
      "text": "Use the pictograph of the trees in this lesson.",
      "parts": [
       {
        "label": "a)",
        "text": "How many trees did School C plant?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How many trees did the four schools plant altogether?",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "School E planted 70 trees. How many circles must you draw?",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "A pie chart shows what 480 people think about a new bus route: 5/8 like it, 1/4 do not like it and the rest do not know.",
      "parts": [
       {
        "label": "a)",
        "text": "How many people like it?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How many people do not like it?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "How many people do not know?",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Draw a pictograph for these visitors to a clinic: Monday 60, Tuesday 45, Wednesday 30, Thursday 75. Choose your own picture and key.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 5
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 8,
  "chapterName": "Chapter 8 — Data Handling",
  "topics": [
   {
    "name": "Collecting and sorting data",
    "answers": [
     {
      "num": "Q1a",
      "ans": "1",
      "note": "(8)"
     },
     {
      "num": "Q1b",
      "ans": "3",
      "note": "(12; 19; 16)"
     },
     {
      "num": "Q1c",
      "ans": "7",
      "note": "(28; 22; 25; 27; 20; 24; 29)"
     },
     {
      "num": "Q1d",
      "ans": "4",
      "note": "(35; 31; 39; 33)"
     },
     {
      "num": "Q2",
      "ans": "For example: Do you close the tap when you brush your teeth? Do you have a water tank? Do you shower for less than 5 minutes?",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "The tallies for yes and no must add up to 20. The sentence must use the numbers.",
      "note": ""
     }
    ]
   },
   {
    "name": "Mode and median",
    "answers": [
     {
      "num": "Q4a",
      "ans": "mode 6; median 6",
      "note": "in order: 2; 4; 6; 6; 9"
     },
     {
      "num": "Q4b",
      "ans": "mode 27; median 31",
      "note": "in order: 25; 27; 27; 31; 33; 36; 40"
     },
     {
      "num": "Q5",
      "ans": "Two numbers smaller than 20, then 20, then two numbers bigger than 20. Example: 11; 15; 20; 28; 30",
      "note": ""
     },
     {
      "num": "Q6",
      "ans": "the mode (5)",
      "note": "It shows the size that most people buy."
     }
    ]
   },
   {
    "name": "Double bar graphs",
    "answers": [
     {
      "num": "Q7a",
      "ans": "Heading, key, labels, scale and six bars: 60; 35; 25; 20; 15; 45.",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "100 in each village",
      "note": "60 + 25 + 15 = 100; 35 + 20 + 45 = 100"
     },
     {
      "num": "Q7c",
      "ans": "Village B",
      "note": "because 45 homes cook with wood and only 15 homes in Village A do"
     },
     {
      "num": "Q8",
      "ans": "Any two: a heading, a key, labels, a scale.",
      "note": ""
     }
    ]
   },
   {
    "name": "Pictographs and pie charts",
    "answers": [
     {
      "num": "Q9a",
      "ans": "120",
      "note": "6 × 20 = 120"
     },
     {
      "num": "Q9b",
      "ans": "315",
      "note": "90 + 60 + 120 + 45 = 315"
     },
     {
      "num": "Q9c",
      "ans": "3 and a half",
      "note": "3 × 20 + 10 = 70"
     },
     {
      "num": "Q10a",
      "ans": "300",
      "note": "480 ÷ 8 × 5 = 300"
     },
     {
      "num": "Q10b",
      "ans": "120",
      "note": "480 ÷ 4 = 120"
     },
     {
      "num": "Q10c",
      "ans": "60",
      "note": "480 − 300 − 120 = 60"
     },
     {
      "num": "Q11",
      "ans": "With 1 picture = 15 people: 4; 3; 2 and 5 pictures. It needs a heading and a key.",
      "note": ""
     }
    ]
   }
  ]
 }
});
