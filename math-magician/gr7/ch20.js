// Math Magician — Grade 7, Chapter 20 (Data Handling)
// Generated from one bilingual source (scripts/math-gr7/gen_ch20.js); edit both languages there.
MathMagician.registerChapter(20, {
 "topics": [
  {
   "id": 2001,
   "chapter": 20,
   "name": "Collecting data",
   "fullName": "Questions, samples and questionnaires",
   "lesson": {
    "heading": "Questions, samples and questionnaires",
    "sub": "Chapter 20 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bee.webp\" srcset=\"/assets/stickers/bee@2x.webp 2x\" alt=\"\"><p>A beekeeper wants to know if the honey is ready. They do not taste every jar: they taste one spoon from a few hives. That is a <strong>sample</strong>. In data handling you often do the same: ask some people to find out about all of them.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Population and sample</div><p><strong>Population:</strong> everyone or everything that you want to know about<br><strong>Sample:</strong> the part of the population that you really ask or measure<br>A good sample is <strong>big enough</strong> and <strong>fair</strong>: everybody has the same chance to be chosen. If not, the sample is <strong>biased</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Good questions on a questionnaire</div><p><strong>Yes/no:</strong> Do you have a pet? ☐ yes ☐ no<br><strong>Multiple choice:</strong> How long do you read every day? ☐ 0 to 15 min ☐ 16 to 30 min ☐ more than 30 min<br>The choices must not overlap, there must be one for everybody, and the question may not push people to an answer.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Make a question better</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Bad: “Don't you also think that soccer is the best sport?” It pushes you to say yes.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Good: “Which sport do you like most? ☐ soccer ☐ netball ☐ rugby ☐ cricket ☐ other”</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Where does data come from?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You collect it yourself: you ask, count or measure.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Someone else collected it: newspapers, books, websites such as that of Stats SA.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Always ask who collected it, when, and why.</span></div></div><div class=\"g4-sim\" id=\"g7-s2001\"><h4>🎮 Plan a Survey</h4><p class=\"how\">Choose the population, the best sample and the best question.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const i = rnd(0, 4), r = [rnd(0, 2), rnd(0, 2), rnd(0, 2)]; return { k: i, i, r, w: r.map(v => ((3 - v) % 3 + 1) * 100) }; }\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<p><strong>' + L.S[d.i][0] + '</strong></p>' + [0, 1, 2].map(j => '<p>' + [0, 1, 2].map(n => (n + 1) + '. ' + L.S[d.i][1 + j][(n + d.r[j]) % 3]).join('<br>') + '</p>' + L.sel(j, L.f(j), ['1', '2', '3'])).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(3 + i)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(6)\"},\"ask\":\"About whom do you want to know something?\",\"S\":[[\"Which food should the school tuck shop sell?\",[\"all the learners of the school\",\"all the people in South Africa\",\"the people who work in the tuck shop\"],[\"10 learners from every grade\",\"your 3 best friends\",\"only the first rugby team\"],[\"Which food would you buy most? (pie, fruit, sandwich, other)\",\"You like pies, don’t you?\",\"Are you hungry?\"]],[\"How do learners of a school travel to school?\",[\"all the learners of the school\",\"all the drivers of taxis\",\"learners who come by bus\"],[\"every 10th name on the list of all learners\",\"learners at the bus stop\",\"one learner from Grade 1\"],[\"How do you come to school? (walk, car, taxi, bus, bicycle, other)\",\"Do you come by car or by taxi?\",\"Why is the bus so bad?\"]],[\"How many hours do people in a town sleep?\",[\"all the people who live in the town\",\"all the babies in the town\",\"people who sell beds\"],[\"200 people of all ages, chosen from the whole town\",\"people who walk about at midnight\",\"two neighbours\"],[\"How long do you sleep? (less than 6 h, 6 to 8 h, more than 8 h)\",\"Do you sleep enough, like a clever person?\",\"How long do you sleep? (4 to 6 h, 6 to 8 h)\"]],[\"Should the library open on Saturdays?\",[\"everybody who may use the library\",\"only the librarians\",\"all the books in the library\"],[\"80 members, chosen by drawing names\",\"people who are in the library on Monday at 10:00\",\"the librarian’s family\"],[\"Would you use the library on a Saturday? (yes, no)\",\"Is it not sad that the library is closed?\",\"Do you like books?\"]],[\"Do the light bulbs of a factory last for 1 000 hours?\",[\"all the light bulbs that the factory makes\",\"all the light bulbs in the world\",\"the workers in the factory\"],[\"50 bulbs, taken at random from many boxes\",\"the 5 bulbs on top of one box\",\"only the bulbs that look nice\"],[\"How many hours does this bulb burn?\",\"Is this a good bulb?\",\"How many bulbs are in a box?\"]]],\"t\":[\"The population\",\"The best sample\",\"The best question\",\"The population is everyone or everything that you want to know about.\",\"A fair sample is big enough, and everybody has the same chance to be in it.\",\"A good question is clear, has a choice for everybody and does not push you to an answer.\",\"Correct! Now you can collect your data.\"]}), document.getElementById('g7-s2001')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A big sample is not always a fair one. 1 000 people at a soccer match still cannot tell you what the whole country's favourite sport is.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "You ask 50 of the 900 learners in a school about homework. What is the population?",
     "options": [
      "the 900 learners",
      "the teachers",
      "the homework",
      "the 50 learners"
     ],
     "answer": 0,
     "topic": "Collecting data"
    },
    {
     "type": "mc",
     "text": "Which question is a yes/no question?",
     "options": [
      "How many pets do you have?",
      "How old are you?",
      "What is your favourite colour?",
      "Do you have a brother?"
     ],
     "answer": 3,
     "topic": "Collecting data"
    },
    {
     "type": "mc",
     "text": "You want to know which sport learners like. Which sample is the fairest?",
     "options": [
      "learners at a rugby match",
      "your own friends",
      "names drawn from every class",
      "the netball team"
     ],
     "answer": 2,
     "topic": "Collecting data"
    },
    {
     "type": "mc",
     "text": "A question has these choices: ☐ 0 to 10 ☐ 10 to 20 ☐ 20 to 30. What is wrong?",
     "options": [
      "Nothing is wrong.",
      "The choices overlap.",
      "There are too few numbers.",
      "It is a yes/no question."
     ],
     "answer": 1,
     "topic": "Collecting data"
    },
    {
     "type": "input",
     "text": "A school has 840 learners. You want to ask 1 out of every 12. How many learners is that?",
     "answer": "70",
     "topic": "Collecting data"
    },
    {
     "type": "input",
     "text": "In a sample of 40 learners, 10 walk to school. The school has 600 learners. About how many of them walk?",
     "answer": "150",
     "topic": "Collecting data"
    },
    {
     "type": "mc",
     "text": "Why is “Don't you think our great new park should stay open?” a bad question?",
     "options": [
      "It is too long.",
      "It pushes people to one answer.",
      "It has a number in it.",
      "You cannot answer it."
     ],
     "answer": 1,
     "topic": "Collecting data"
    },
    {
     "type": "mc",
     "text": "A phone survey calls people at home at 11:00 on a Tuesday and finds that 80% do not have a job. Why can this be biased?",
     "options": [
      "People who work are not at home then.",
      "Phones are expensive.",
      "80% is too big.",
      "Tuesday is a holiday."
     ],
     "answer": 0,
     "topic": "Collecting data"
    }
   ]
  },
  {
   "id": 2002,
   "chapter": 20,
   "name": "Organising data",
   "fullName": "Tally marks, tables, intervals and stem-and-leaf displays",
   "lesson": {
    "heading": "Tally marks, tables, intervals and stem-and-leaf displays",
    "sub": "Chapter 20 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/pea-pod.webp\" srcset=\"/assets/stickers/pea-pod@2x.webp 2x\" alt=\"\"><p>Here are the marks of a class: 34, 27, 41, 35, 28, 19, 34, 46, 22, 30, 34, 25. Can you see at once how the class did? Not really. First we must <strong>organise</strong> the data.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Stem-and-leaf display</div><p><table style=\"border-collapse:collapse;margin:8px auto;font-size:18px\"><tr><th style=\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\">Stem</th><th style=\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\">Leaves</th></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">1</td><td style=\"padding:3px 12px\">9</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">2</td><td style=\"padding:3px 12px\">2&nbsp;&nbsp;5&nbsp;&nbsp;7&nbsp;&nbsp;8</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">3</td><td style=\"padding:3px 12px\">0&nbsp;&nbsp;4&nbsp;&nbsp;4&nbsp;&nbsp;4&nbsp;&nbsp;5</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">4</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;6</td></tr></table>The <strong>stem</strong> is the tens digit and the <strong>leaf</strong> is the units digit. 2 | 7 means 27.<br>The leaves stand in order from small to big. Every number is written, also if it comes back: 34 is there three times.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Grouping in intervals</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Mark</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Tally</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Frequency</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">10–19</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"><svg viewBox=\"0 0 13 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg></td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">20–29</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"><svg viewBox=\"0 0 34 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 M11 3 V25 M18 3 V25 M25 3 V25 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg></td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">30–39</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"><svg viewBox=\"0 0 42 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 M11 3 V25 M18 3 V25 M25 3 V25 M0 22 L30 6 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg></td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">40–49</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"><svg viewBox=\"0 0 20 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 M11 3 V25 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg></td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td></tr></table></div><strong>Frequency</strong> is how many there are. The intervals are equally big and do not overlap.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Make a stem-and-leaf display</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Find the smallest and the biggest number: 19 and 46. The stems are 1, 2, 3 and 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Go through the list and write every leaf next to its stem.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Put the leaves in order.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Count them: 1 + 4 + 5 + 2 = 12 ✓</span></div></div><div class=\"g4-sim\" id=\"g7-s2002\"><h4>🎮 Sort the Marks</h4><p class=\"how\">How many marks fall in every interval?</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const A = Array.from({ length: 14 }, () => rnd(10, 49)), c = [1, 2, 3, 4].map(s => A.filter(v => Math.floor(v / 10) === s).length); return { k: A + '', A, w: c.map(v => v * 100) }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"stem\":{\"__fn\":\"function (A, h) {\\n  const S = A.map(v => Math.floor(v / 10)), lo = Math.min(...S), hi = Math.max(...S), R = []; for (let s = lo; s <= hi; s++) R.push([s, A.filter(v => Math.floor(v / 10) === s).sort((a, b) => a - b).map(v => v % 10).join('&nbsp;&nbsp;')]);\\n  return '<table style=\\\"border-collapse:collapse;margin:8px auto;font-size:18px\\\"><tr><th style=\\\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\\\">' + h[0] + '</th><th style=\\\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\\\">' + h[1] + '</th></tr>' + R.map(r => '<tr><td style=\\\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\\\">' + r[0] + '</td><td style=\\\"padding:3px 12px\\\">' + r[1] + '</td></tr>').join('') + '</table>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:22px;line-height:1.5\\\">' + d.A.join(', ') + '</div>' + [1, 2, 3, 4].map(s => L.inp(s - 1, s + '0–' + s + '9')).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(0, (i + 1) + '0', (i + 1) + '9')\"},\"ok\":{\"__fn\":\"(d, L) => L.f(1) + L.stem(d.A, L.h)\"},\"ask\":\"Cross out every number when you have counted it. There are 14.\",\"h\":[\"Stem\",\"Leaves\"],\"t\":[\"Count again: how many numbers are from {0} to {1}? Together you need 14.\",\"Correct! This is the stem-and-leaf display:\"]}), document.getElementById('g7-s2002')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Count at the end. If there were 12 numbers in the list, there must be 12 leaves and the frequencies must add up to 12.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Which number do these tally marks show? <svg viewBox=\"0 0 99 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 M11 3 V25 M18 3 V25 M25 3 V25 M0 22 L30 6 M40 3 V25 M47 3 V25 M54 3 V25 M61 3 V25 M36 22 L66 6 M76 3 V25 M83 3 V25 M90 3 V25 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg>",
     "answer": "13",
     "topic": "Organising data"
    },
    {
     "type": "mc",
     "text": "In a stem-and-leaf display, what does 6 | 4 mean?",
     "options": [
      "10",
      "24",
      "46",
      "64"
     ],
     "answer": 3,
     "topic": "Organising data"
    },
    {
     "type": "input",
     "text": "How many numbers are in this display?<table style=\"border-collapse:collapse;margin:8px auto;font-size:18px\"><tr><th style=\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\">Stem</th><th style=\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\">Leaves</th></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">4</td><td style=\"padding:3px 12px\">3&nbsp;&nbsp;7&nbsp;&nbsp;9</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">5</td><td style=\"padding:3px 12px\">2&nbsp;&nbsp;2&nbsp;&nbsp;2&nbsp;&nbsp;5&nbsp;&nbsp;8</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">6</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;6</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">7</td><td style=\"padding:3px 12px\">0</td></tr></table>",
     "answer": "11",
     "topic": "Organising data"
    },
    {
     "type": "input",
     "text": "What is the biggest number in the display?<table style=\"border-collapse:collapse;margin:8px auto;font-size:18px\"><tr><th style=\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\">Stem</th><th style=\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\">Leaves</th></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">4</td><td style=\"padding:3px 12px\">3&nbsp;&nbsp;7&nbsp;&nbsp;9</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">5</td><td style=\"padding:3px 12px\">2&nbsp;&nbsp;2&nbsp;&nbsp;2&nbsp;&nbsp;5&nbsp;&nbsp;8</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">6</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;6</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">7</td><td style=\"padding:3px 12px\">0</td></tr></table>",
     "answer": "70",
     "topic": "Organising data"
    },
    {
     "type": "mc",
     "text": "In which interval does 30 belong?",
     "options": [
      "20–29",
      "10–19",
      "30–39",
      "40–49"
     ],
     "answer": 2,
     "topic": "Organising data"
    },
    {
     "type": "input",
     "text": "A frequency table shows 4, 9, 12 and 6, and one row is missing. There are 40 learners. What is the missing frequency?",
     "answer": "9",
     "topic": "Organising data"
    },
    {
     "type": "mc",
     "text": "What can you see in a stem-and-leaf display, but not in a table with intervals?",
     "options": [
      "the biggest group",
      "the number of learners",
      "every single number",
      "how many there are"
     ],
     "answer": 2,
     "topic": "Organising data"
    },
    {
     "type": "input",
     "text": "You group marks from 0 to 99 in equal intervals that start with 0–19. How many intervals do you need?",
     "answer": "5",
     "topic": "Organising data"
    }
   ]
  },
  {
   "id": 2003,
   "chapter": 20,
   "name": "Mean, median, mode, range",
   "fullName": "Summarising data: mean, median, mode and range",
   "lesson": {
    "heading": "Summarising data: mean, median, mode and range",
    "sub": "Chapter 20 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/giraffe.webp\" srcset=\"/assets/stickers/giraffe@2x.webp 2x\" alt=\"\"><p>How tall is a giraffe? You can't answer with a list of 500 heights. People want <strong>one number</strong> that describes them all. There are three such numbers, and each one tells a different story.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three averages and the spread</div><p>Data: 4; 9; 5; 4; 8<br><strong>Mean:</strong> add everything and divide by how many there are: (4 + 9 + 5 + 4 + 8) ÷ 5 = 30 ÷ 5 = 6<br><strong>Median:</strong> the middle number <em>in order</em>: 4; 4; <strong>5</strong>; 8; 9<br><strong>Mode:</strong> the number that comes most often: 4<br><strong>Range:</strong> biggest − smallest: 9 − 4 = 5. It shows how far the data is spread.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two numbers in the middle</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3; 7; 8; 12; 13; 20</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>There are 6 numbers, so there are two in the middle: 8 and 12.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The median is halfway between them: (8 + 12) ÷ 2 = 10</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ No mode, or more than one</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2; 5; 9 has no mode: every number comes once.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1; 3; 3; 6; 6 has two modes: 3 and 6.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Mean, median or mode?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The ages of five people at a party: 11; 12; 12; 13; 62</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The <strong>mean</strong> is 110 ÷ 5 = 22, but nobody is close to 22. One very big number pulls the mean up. Use the mean when the numbers lie close together.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The <strong>median</strong> is 12. One very big or very small number does not change it much, so here it gives the best picture.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The <strong>mode</strong> tells you what comes most often. Use it to find the most popular ice cream flavour, for example.</span></div></div><div class=\"g4-sim\" id=\"g7-s2003\"><h4>🎮 Four Numbers</h4><p class=\"how\">Summarise the data with four numbers.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { for (;;) { const n = rnd(0, 1) ? 5 : 7, b = rnd(2, 30), A = Array.from({ length: n }, () => b + rnd(0, 12)), s = A.slice().sort((x, y) => x - y), t = A.reduce((x, y) => x + y, 0), f = {}; A.forEach(v => { f[v] = (f[v] || 0) + 1; }); const m = Math.max(...Object.values(f)), M = Object.keys(f).filter(v => f[v] === m); if (t % n || m < 2 || M.length > 1 || t / n === s[n >> 1]) continue; return { k: A + '', A, s, n, t, w: [t / n * 100, s[n >> 1] * 100, M[0] * 100, (s[n - 1] - s[0]) * 100] }; } }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + d.A.join('; ') + '</div>' + [0, 1, 2, 3].map(i => L.inp(i, L.f(i))).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(4 + i, d.t, d.n, d.s.join('; '), d.s[d.n - 1], d.s[0])\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.s.join('; '))\"},\"ask\":\"First write the numbers from small to big.\",\"t\":[\"Mean\",\"Median\",\"Mode\",\"Range\",\"The sum is {0} and there are {1} numbers: {0} ÷ {1}\",\"In order: {2}. Which one is in the middle?\",\"Which number comes most often?\",\"Biggest − smallest: {3} − {4}\",\"Correct! In order: {0}\"]}), document.getElementById('g7-s2003')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>For the median you must <strong>first</strong> put the numbers in order. The middle of a mixed-up list means nothing.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the mode? 7; 3; 9; 3; 8; 3; 9",
     "answer": "3",
     "topic": "Mean, median, mode, range"
    },
    {
     "type": "mc",
     "text": "What is the range? 15; 42; 28; 9; 31",
     "options": [
      "16",
      "33",
      "42",
      "25"
     ],
     "answer": 1,
     "topic": "Mean, median, mode, range"
    },
    {
     "type": "input",
     "text": "What is the mean? 6; 10; 11; 5",
     "answer": "8",
     "topic": "Mean, median, mode, range"
    },
    {
     "type": "input",
     "text": "What is the median? 12; 5; 20; 8; 15",
     "answer": "12",
     "topic": "Mean, median, mode, range"
    },
    {
     "type": "mc",
     "text": "What is the median of this data?<table style=\"border-collapse:collapse;margin:8px auto;font-size:18px\"><tr><th style=\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\">Stem</th><th style=\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\">Leaves</th></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">2</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;4&nbsp;&nbsp;4</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">3</td><td style=\"padding:3px 12px\">0&nbsp;&nbsp;3&nbsp;&nbsp;7</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">4</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;5</td></tr></table>",
     "options": [
      "31,5",
      "24",
      "30",
      "33"
     ],
     "answer": 0,
     "topic": "Mean, median, mode, range"
    },
    {
     "type": "input",
     "text": "The mean of 5 numbers is 14. Four of them are 10, 12, 15 and 20. What is the fifth number?",
     "answer": "13",
     "topic": "Mean, median, mode, range"
    },
    {
     "type": "mc",
     "text": "Salaries at a small shop: R5 000, R5 000, R6 000, R6 500 and R40 000 for the owner. Which number describes a normal salary there best?",
     "options": [
      "the mean, R12 500",
      "the range, R35 000",
      "the biggest, R40 000",
      "the median, R6 000"
     ],
     "answer": 3,
     "topic": "Mean, median, mode, range"
    },
    {
     "type": "input",
     "text": "Four whole numbers have a mode of 4, a median of 5 and a mean of 6. What is the biggest of the four?",
     "answer": "10",
     "topic": "Mean, median, mode, range"
    }
   ]
  },
  {
   "id": 2004,
   "chapter": 20,
   "name": "Bar graphs",
   "fullName": "Bar graphs and double bar graphs",
   "lesson": {
    "heading": "Bar graphs and double bar graphs",
    "sub": "Chapter 20 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/plastic-bottle.webp\" srcset=\"/assets/stickers/plastic-bottle@2x.webp 2x\" alt=\"\"><p>Four grades collect empty bottles. Did they do better in the second term? Two bars next to each other show the answer at once. That is a <strong>double bar graph</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Read a double bar graph</div><p><svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">30</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">50</text><rect x=\"62.8\" y=\"88.0\" width=\"27.2\" height=\"126.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"27.2\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"90.0\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"170.0\" y=\"52.0\" width=\"27.2\" height=\"162.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"250.0\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"330.0\" y=\"142.0\" width=\"27.2\" height=\"72.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 4</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 5</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 6</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 7</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Bottles recycled</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> Term 1</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> Term 2</span></div>Read the <strong>key</strong> first: which colour is which?<br>Then look at the <strong>scale</strong>: the lines go up in tens, so halfway between 30 and 40 is 35.<br>Grade 6 went from 25 to 40: 40 − 25 = 15 more bottles.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Draw a bar graph</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Draw two axes. Categories go on the horizontal axis, numbers on the vertical axis.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Choose a scale: the biggest number must fit, and the steps must be equal.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Draw bars that are equally wide, with equal gaps between them.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Give the graph a title, and a key if there are two kinds of bars.</span></div></div><div class=\"g4-sim\" id=\"g7-s2004\"><h4>🎮 Read the Bars</h4><p class=\"how\">Read the key and the scale. Then answer.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const st = [2, 10, 20][rnd(0, 2)], N = () => rnd(2, 10) * st / 2, A = [0, 1, 2, 3].map(N), B = A.map(a => { let v; do v = N(); while (v === a); return v; }), i = rnd(0, 3); let j; do j = rnd(0, 3); while (i === j); return { k: A + '', st, A, B, i, j, t: rnd(0, 1), w: [B[i] * 100, Math.abs(A[j] - B[j]) * 100, A.reduce((x, y) => x + y, 0) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"bars\":{\"__fn\":\"function (o) {\\n  const lo = o.lo || 0, C = ['#f59e0b', '#38bdf8'], x0 = 50, y0 = 34, W = 320, H = 180, n = o.s[0].length, u = W / n, Y = v => y0 + H - (v - lo) / (o.Y - lo) * H, tx = (x, y, t, a, z) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"' + (z || 14) + '\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; let g = '';\\n  for (let v = lo; v <= o.Y; v += o.st) g += '<line x1=\\\"' + x0 + '\\\" y1=\\\"' + Y(v).toFixed(1) + '\\\" x2=\\\"' + (x0 + W) + '\\\" y2=\\\"' + Y(v).toFixed(1) + '\\\" stroke=\\\"currentColor\\\" stroke-opacity=\\\".25\\\"/>' + tx(x0 - 7, Y(v) + 5, String(v).replace(/\\\\B(?=(\\\\d{3})+$)/g, ' '), 'end');\\n  const k = o.s.length, bw = o.hist ? u : u * 0.68 / k;\\n  o.s.forEach((r, j) => r.forEach((v, i) => { const x = x0 + i * u + (o.hist ? 0 : u * 0.16 + j * bw); g += '<rect x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + Y(v).toFixed(1) + '\\\" width=\\\"' + bw.toFixed(1) + '\\\" height=\\\"' + (y0 + H - Y(v)).toFixed(1) + '\\\" fill=\\\"' + C[j] + '\\\" fill-opacity=\\\".85\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.8\\\"/>'; }));\\n  o.c.forEach((t, i) => { g += tx(x0 + (o.hist ? i : i + 0.5) * u, y0 + H + 19, t, 'middle', n > 4 && !o.hist ? 12 : 14); });\\n  g += '<path d=\\\"M' + x0 + ' ' + (y0 - 8) + ' V' + (y0 + H) + ' H' + (x0 + W + 6) + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + tx(4, 16, o.yl, 'start', 15) + (o.xl ? tx(x0 + W, y0 + H + 40, o.xl, 'end', 15) : '');\\n  return '<svg viewBox=\\\"0 0 386 ' + (y0 + H + (o.xl ? 48 : 28)) + '\\\" style=\\\"width:100%;max-width:' + (o.w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>' + (o.n ? '<div style=\\\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\\\">' + o.n.map((t, i) => '<span><span style=\\\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px\\\"></span> ' + t + '</span>').join('') + '</div>' : '');\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.bars({ c: L.c[d.t], s: [d.A, d.B], n: L.n[d.t], Y: 5 * d.st, st: d.st, yl: L.y[d.t] }) + L.inp(0, L.c[d.t][d.i] + ', ' + L.n[d.t][1]) + L.inp(1, L.f(0, L.c[d.t][d.j])) + L.inp(2, L.f(1, L.n[d.t][0]))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(2, d.st) : i === 1 ? L.f(3, Math.max(d.A[d.j], d.B[d.j]), Math.min(d.A[d.j], d.B[d.j])) : d.A.join(' + ')\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4)\"},\"ask\":\"How much is one step on the vertical axis?\",\"c\":[[\"Mon\",\"Tue\",\"Wed\",\"Thu\"],[\"apples\",\"pears\",\"plums\",\"grapes\"]],\"n\":[[\"boys\",\"girls\"],[\"2025\",\"2026\"]],\"y\":[\"Books borrowed\",\"Boxes sold\"],\"t\":[\"Difference between the two bars: {0}\",\"Total: {0}\",\"Look at the blue bar. One step is {0}; halfway is half of that.\",\"{0} − {1}\",\"Correct! You read the key and the scale.\"]}), document.getElementById('g7-s2004')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A bar that ends between two lines needs care: first find out how much one step is.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many learners like netball?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"62.8\" y=\"56.5\" width=\"54.4\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"90.3\" width=\"54.4\" height=\"123.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"54.4\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"157.8\" width=\"54.4\" height=\"56.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">soccer</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">netball</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rugby</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">chess</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text></svg>",
     "answer": "11",
     "topic": "Bar graphs"
    },
    {
     "type": "mc",
     "text": "What does the key of a double bar graph tell you?",
     "options": [
      "the number of bars",
      "the title",
      "how tall the bars are",
      "which colour belongs to which group"
     ],
     "answer": 3,
     "topic": "Bar graphs"
    },
    {
     "type": "input",
     "text": "How many learners are there altogether in this graph?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"62.8\" y=\"56.5\" width=\"54.4\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"90.3\" width=\"54.4\" height=\"123.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"54.4\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"157.8\" width=\"54.4\" height=\"56.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">soccer</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">netball</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rugby</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">chess</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text></svg>",
     "answer": "38",
     "topic": "Bar graphs"
    },
    {
     "type": "mc",
     "text": "Which grade recycled fewer bottles in Term 2 than in Term 1, and lost the most?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">30</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">50</text><rect x=\"62.8\" y=\"88.0\" width=\"27.2\" height=\"126.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"27.2\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"90.0\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"170.0\" y=\"52.0\" width=\"27.2\" height=\"162.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"250.0\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"330.0\" y=\"142.0\" width=\"27.2\" height=\"72.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 4</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 5</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 6</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 7</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Bottles recycled</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> Term 1</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> Term 2</span></div>",
     "options": [
      "Grade 5",
      "Grade 6",
      "Grade 7",
      "Grade 4"
     ],
     "answer": 2,
     "topic": "Bar graphs"
    },
    {
     "type": "input",
     "text": "How many bottles did the four grades recycle in Term 2?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">30</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">50</text><rect x=\"62.8\" y=\"88.0\" width=\"27.2\" height=\"126.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"27.2\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"90.0\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"170.0\" y=\"52.0\" width=\"27.2\" height=\"162.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"250.0\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"330.0\" y=\"142.0\" width=\"27.2\" height=\"72.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 4</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 5</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 6</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 7</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Bottles recycled</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> Term 1</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> Term 2</span></div>",
     "answer": "135",
     "topic": "Bar graphs"
    },
    {
     "type": "input",
     "text": "What was the mean number of bottles per grade in Term 1?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">30</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">50</text><rect x=\"62.8\" y=\"88.0\" width=\"27.2\" height=\"126.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"27.2\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"90.0\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"170.0\" y=\"52.0\" width=\"27.2\" height=\"162.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"250.0\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"330.0\" y=\"142.0\" width=\"27.2\" height=\"72.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 4</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 5</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 6</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Grade 7</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Bottles recycled</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> Term 1</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> Term 2</span></div>",
     "answer": "32,5",
     "topic": "Bar graphs"
    },
    {
     "type": "mc",
     "text": "Your biggest number is 470 and there is room for 10 steps on the axis. Which step is best?",
     "options": [
      "20",
      "50",
      "200",
      "470"
     ],
     "answer": 1,
     "topic": "Bar graphs"
    },
    {
     "type": "input",
     "text": "In a double bar graph the bars for 2025 add up to 240 and the bars for 2026 add up to 300. By what percentage did the total increase, in %?",
     "answer": "25",
     "altAnswers": [
      "25%"
     ],
     "topic": "Bar graphs"
    }
   ]
  },
  {
   "id": 2005,
   "chapter": 20,
   "name": "Histograms",
   "fullName": "Histograms for data in intervals",
   "lesson": {
    "heading": "Histograms for data in intervals",
    "sub": "Chapter 20 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/alarm.webp\" srcset=\"/assets/stickers/alarm@2x.webp 2x\" alt=\"\"><p>How long does it take you to get to school? 17 minutes, 23, 8 … Nearly everybody has another number. With one bar for every number the graph would be a mess. So we group the times in intervals and draw a <strong>histogram</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Bars that touch</div><p><svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"188.3\" x2=\"370\" y2=\"188.3\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"193.3\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"162.6\" x2=\"370\" y2=\"162.6\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"167.6\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"136.9\" x2=\"370\" y2=\"136.9\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"141.9\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"111.1\" x2=\"370\" y2=\"111.1\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"116.1\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"85.4\" x2=\"370\" y2=\"85.4\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"90.4\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"59.7\" x2=\"370\" y2=\"59.7\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"64.7\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><rect x=\"50.0\" y=\"188.3\" width=\"64.0\" height=\"25.7\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"149.7\" width=\"64.0\" height=\"64.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"59.7\" width=\"64.0\" height=\"154.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"111.1\" width=\"64.0\" height=\"102.9\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"175.4\" width=\"64.0\" height=\"38.6\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">60</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">80</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">100</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Mark (%)</text></svg>The horizontal axis is a number line: 0 to 20, 20 to 40 and so on.<br>The bars <strong>touch</strong>, because one interval starts where the other one ends.<br>The height shows the <strong>frequency</strong>: 12 learners have a mark from 40 up to (but not including) 60.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Bar graph or histogram?</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\"></th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Bar graph</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Histogram</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Shows</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">categories</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">numbers in intervals</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Bars</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">with gaps</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">touch</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Order</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">you choose</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">from small to big</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Example</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">favourite sport</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">test marks</td></tr></table></div></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Read the histogram of the marks</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>How many learners wrote the test? 2 + 5 + 12 + 8 + 3 = 30</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>How many got 60 or more? 8 + 3 = 11</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>What was the best mark? You cannot know: you only see that 3 learners are between 80 and 100.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ In which bar is the median?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The bars of another histogram show 4, 9, 6 and 2 learners. Together that is 4 + 9 + 6 + 2 = 21 learners.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The median belongs to the middle learner: the 11th one, with 10 before and 10 after.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Count from the left: the first bar has learners 1 to 4. 4 + 9 = 13, so the second bar has learners 5 to 13.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The 11th learner is in the second bar, so the median is in that interval.</span></div></div><div class=\"g4-sim\" id=\"g7-s2005\"><h4>🎮 Histogram Reader</h4><p class=\"how\">Read the frequency of every interval.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const u = [5, 10, 20][rnd(0, 2)], F = [0, 1, 2, 3, 4].map(() => rnd(1, 12)), i = rnd(0, 4), b = rnd(2, 4); return { k: F + '', u, F, i, b, c: [0, 1, 2, 3, 4, 5].map(v => v * u), w: [F[i] * 100, F.reduce((x, y) => x + y, 0) * 100, F.slice(b).reduce((x, y) => x + y, 0) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"bars\":{\"__fn\":\"function (o) {\\n  const lo = o.lo || 0, C = ['#f59e0b', '#38bdf8'], x0 = 50, y0 = 34, W = 320, H = 180, n = o.s[0].length, u = W / n, Y = v => y0 + H - (v - lo) / (o.Y - lo) * H, tx = (x, y, t, a, z) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"' + (z || 14) + '\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; let g = '';\\n  for (let v = lo; v <= o.Y; v += o.st) g += '<line x1=\\\"' + x0 + '\\\" y1=\\\"' + Y(v).toFixed(1) + '\\\" x2=\\\"' + (x0 + W) + '\\\" y2=\\\"' + Y(v).toFixed(1) + '\\\" stroke=\\\"currentColor\\\" stroke-opacity=\\\".25\\\"/>' + tx(x0 - 7, Y(v) + 5, String(v).replace(/\\\\B(?=(\\\\d{3})+$)/g, ' '), 'end');\\n  const k = o.s.length, bw = o.hist ? u : u * 0.68 / k;\\n  o.s.forEach((r, j) => r.forEach((v, i) => { const x = x0 + i * u + (o.hist ? 0 : u * 0.16 + j * bw); g += '<rect x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + Y(v).toFixed(1) + '\\\" width=\\\"' + bw.toFixed(1) + '\\\" height=\\\"' + (y0 + H - Y(v)).toFixed(1) + '\\\" fill=\\\"' + C[j] + '\\\" fill-opacity=\\\".85\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.8\\\"/>'; }));\\n  o.c.forEach((t, i) => { g += tx(x0 + (o.hist ? i : i + 0.5) * u, y0 + H + 19, t, 'middle', n > 4 && !o.hist ? 12 : 14); });\\n  g += '<path d=\\\"M' + x0 + ' ' + (y0 - 8) + ' V' + (y0 + H) + ' H' + (x0 + W + 6) + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + tx(4, 16, o.yl, 'start', 15) + (o.xl ? tx(x0 + W, y0 + H + 40, o.xl, 'end', 15) : '');\\n  return '<svg viewBox=\\\"0 0 386 ' + (y0 + H + (o.xl ? 48 : 28)) + '\\\" style=\\\"width:100%;max-width:' + (o.w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>' + (o.n ? '<div style=\\\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\\\">' + o.n.map((t, i) => '<span><span style=\\\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px\\\"></span> ' + t + '</span>').join('') + '</div>' : '');\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.bars({ hist: 1, c: d.c, s: [d.F], Y: 12, st: 2, yl: L.f(0), xl: L.f(1) }) + L.inp(0, L.f(2, d.c[d.i], d.c[d.i + 1])) + L.inp(1, L.f(3)) + L.inp(2, L.f(4, d.c[d.b]))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(5, d.c[d.i], d.c[d.i + 1]) : i === 1 ? L.f(6) + ' ' + d.F.join(' + ') : L.f(7, d.c[d.b]) + ' ' + d.F.slice(d.b).join(' + ')\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.w[1] / 100)\"},\"ask\":\"One step on the vertical axis is 2.\",\"t\":[\"People\",\"Minutes of waiting\",\"From {0} to {1} minutes\",\"All the people together\",\"{0} minutes or longer\",\"Find the bar between {0} and {1}. Read its height.\",\"Add all the bars:\",\"Take the bars to the right of {0}:\",\"Correct! There were {0} people.\"]}), document.getElementById('g7-s2005')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>In a histogram the numbers stand at the <strong>edges</strong> of the bars, not under the middle.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many learners take from 10 to 20 minutes to get to school?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minutes to school</text></svg>",
     "answer": "14",
     "topic": "Histograms"
    },
    {
     "type": "mc",
     "text": "Which data do you show with a histogram?",
     "options": [
      "the heights of 60 learners",
      "favourite colours",
      "kinds of pets",
      "home languages"
     ],
     "answer": 0,
     "topic": "Histograms"
    },
    {
     "type": "input",
     "text": "How many learners are in this histogram?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minutes to school</text></svg>",
     "answer": "40",
     "topic": "Histograms"
    },
    {
     "type": "mc",
     "text": "How many learners take less than 20 minutes?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minutes to school</text></svg>",
     "options": [
      "20",
      "6",
      "14",
      "30"
     ],
     "answer": 0,
     "topic": "Histograms"
    },
    {
     "type": "input",
     "text": "What percentage of the learners take 30 minutes or longer, in %?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minutes to school</text></svg>",
     "answer": "25",
     "altAnswers": [
      "25%"
     ],
     "topic": "Histograms"
    },
    {
     "type": "mc",
     "text": "Why do the bars of a histogram touch each other?",
     "options": [
      "It looks nicer.",
      "There is no room for gaps.",
      "The bars are equally high.",
      "The intervals follow on each other."
     ],
     "answer": 3,
     "topic": "Histograms"
    },
    {
     "type": "mc",
     "text": "What can you <strong>not</strong> read from this histogram?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minutes to school</text></svg>",
     "options": [
      "how many take less than 10 minutes",
      "how many learners there are",
      "the exact longest time",
      "the interval with the most learners"
     ],
     "answer": 2,
     "topic": "Histograms"
    },
    {
     "type": "mc",
     "text": "In which interval is the median mark of these 30 learners?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"188.3\" x2=\"370\" y2=\"188.3\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"193.3\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"162.6\" x2=\"370\" y2=\"162.6\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"167.6\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"136.9\" x2=\"370\" y2=\"136.9\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"141.9\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"111.1\" x2=\"370\" y2=\"111.1\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"116.1\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"85.4\" x2=\"370\" y2=\"85.4\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"90.4\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"59.7\" x2=\"370\" y2=\"59.7\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"64.7\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><rect x=\"50.0\" y=\"188.3\" width=\"64.0\" height=\"25.7\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"149.7\" width=\"64.0\" height=\"64.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"59.7\" width=\"64.0\" height=\"154.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"111.1\" width=\"64.0\" height=\"102.9\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"175.4\" width=\"64.0\" height=\"38.6\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">60</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">80</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">100</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Learners</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Mark (%)</text></svg>",
     "options": [
      "0 to 20",
      "40 to 60",
      "20 to 40",
      "60 to 80"
     ],
     "answer": 1,
     "topic": "Histograms"
    }
   ]
  },
  {
   "id": 2006,
   "chapter": 20,
   "name": "Pie charts",
   "fullName": "Reading and drawing pie charts",
   "lesson": {
    "heading": "Reading and drawing pie charts",
    "sub": "Chapter 20 · Topic 6",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cheese.webp\" srcset=\"/assets/stickers/cheese@2x.webp 2x\" alt=\"\"><p>Cut a round cheese into pieces, a bigger piece for the group with more people. That is a <strong>pie chart</strong>. The whole circle is always 100%, whether there are 20 people or 2 million.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Parts of a whole</div><p><svg viewBox=\"0 0 220 220\" style=\"width:210px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 170.0 192.5 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"172.8\" y=\"96.6\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">40%</text><path d=\"M110 110 L170.0 192.5 A102 102 0 0 1 27.5 170.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"99.7\" y=\"182.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">25%</text><path d=\"M110 110 L27.5 170.0 A102 102 0 0 1 27.5 50.0 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"44.0\" y=\"117\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">20%</text><path d=\"M110 110 L27.5 50.0 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"80.0\" y=\"58.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">15%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> taxi</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> walk</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> car</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> bus</span></div>Every piece is a <strong>sector</strong>. All the percentages together make 100%.<br>25% is a quarter of the circle, because 25% = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span><br>If 300 learners were asked, then 25% of 300 = 300 ÷ 4 = 75 learners walk.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Draw a pie chart without a protractor</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Draw around a cup. Fold the circle into halves, quarters and eighths.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>12 out of 24 learners: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">12</span><span>24</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>, so half of the circle</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>6 out of 24: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">6</span><span>24</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>, so a quarter of the circle</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>3 and 3 out of 24: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>24</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>8</span></span> each</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ From a number to a percentage</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>18 out of 60 learners take the bus.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">18</span><span>60</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>10</span></span> = 30%</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ From one piece to everybody</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>In a pie chart 35% is 84 learners. How many learners were asked?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>35% is 7 parts of 5%. One part: 84 ÷ 7 = 12</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>100% is 20 parts of 5%: 20 × 12 = 240 learners</span></div></div><div class=\"g4-sim\" id=\"g7-s2006\"><h4>🎮 Share the Circle</h4><p class=\"how\">Find the missing percentage. Then work out how many people it is.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { let a, b, c; do { a = rnd(3, 9) * 5; b = rnd(2, 7) * 5; c = rnd(2, 6) * 5; } while (a + b + c > 90 || a === b || b === c || a === c); const N = rnd(2, 30) * 20, m = 100 - a - b - c; return { k: a + '-' + b, P: [a, b, c, m], N, t: rnd(0, 1), w: [m * 100, m * N, (a + b) * N] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"ppie\":{\"__fn\":\"function (parts, names, w) {\\n  const C = ['#f59e0b', '#38bdf8', '#9ed43c', '#f472b6', '#c4b5fd']; let a = -90, g = '';\\n  parts.forEach(([p, t], i) => { const b = a + p * 3.6, P = (x, r) => (110 + r * Math.cos(x * Math.PI / 180)).toFixed(1) + ' ' + (110 + r * Math.sin(x * Math.PI / 180)).toFixed(1), m = P((a + b) / 2, p < 15 ? 78 : 66).split(' '); g += '<path d=\\\"M110 110 L' + P(a, 102) + ' A102 102 0 ' + (p > 50 ? 1 : 0) + ' 1 ' + P(b, 102) + ' Z\\\" fill=\\\"' + C[i] + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/><text x=\\\"' + m[0] + '\\\" y=\\\"' + (+m[1] + 7) + '\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"#111\\\">' + t + '</text>'; a = b; });\\n  return '<svg viewBox=\\\"0 0 220 220\\\" style=\\\"width:' + (w || 210) + 'px;max-width:100%;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg><div style=\\\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\\\">' + names.map((n, i) => '<span><span style=\\\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px\\\"></span> ' + n + '</span>').join('') + '</div>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => '<p>' + L.f(d.t, d.N) + '</p>' + L.ppie(d.P.map((p, i) => [p, i === 3 ? '?' : p + '%']), L.n[d.t], 210) + L.inp(0, L.f(2, L.n[d.t][3]), '%') + L.inp(1, L.f(3, L.n[d.t][3])) + L.inp(2, L.f(4, L.n[d.t][0], L.n[d.t][1]))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(5) : L.f(6, i === 1 ? d.P[3] : d.P[0] + d.P[1], d.N)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, d.P.join('% + '))\"},\"ask\":\"All the sectors together are 100%.\",\"n\":[[\"maize\",\"grass\",\"trees\",\"houses\"],[\"soccer\",\"music\",\"reading\",\"games\"]],\"t\":[\"A map of {0} hectares of land\",\"{0} learners chose a hobby\",\"Percentage: {0}\",\"How many: {0}\",\"How many: {0} and {1} together\",\"Add the other three and subtract from 100.\",\"{0}% of {1}: first find 10%, or 1%.\",\"Correct! {0}% = 100%\"]}), document.getElementById('g7-s2006')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A pie chart shows parts, not numbers. 30% of a small school can be fewer learners than 10% of a big school.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What do all the percentages in a pie chart add up to, in %?",
     "answer": "100",
     "altAnswers": [
      "100%"
     ],
     "topic": "Pie charts"
    },
    {
     "type": "mc",
     "text": "Which percentage belongs to milk?<svg viewBox=\"0 0 220 220\" style=\"width:200px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 110.0 212.0 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"176.0\" y=\"117\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">50%</text><path d=\"M110 110 L110.0 212.0 A102 102 0 0 1 8.0 110.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"63.3\" y=\"163.7\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">25%</text><path d=\"M110 110 L8.0 110.0 A102 102 0 0 1 50.0 27.5 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"51.2\" y=\"87\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">?</text><path d=\"M110 110 L50.0 27.5 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"85.9\" y=\"42.8\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">10%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> water</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> juice</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> milk</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> tea</span></div>",
     "options": [
      "10%",
      "15%",
      "20%",
      "85%"
     ],
     "answer": 1,
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "200 learners were asked how they come to school. How many take a taxi?<svg viewBox=\"0 0 220 220\" style=\"width:210px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 170.0 192.5 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"172.8\" y=\"96.6\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">40%</text><path d=\"M110 110 L170.0 192.5 A102 102 0 0 1 27.5 170.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"99.7\" y=\"182.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">25%</text><path d=\"M110 110 L27.5 170.0 A102 102 0 0 1 27.5 50.0 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"44.0\" y=\"117\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">20%</text><path d=\"M110 110 L27.5 50.0 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"80.0\" y=\"58.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">15%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> taxi</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> walk</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> car</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> bus</span></div>",
     "answer": "80",
     "topic": "Pie charts"
    },
    {
     "type": "mc",
     "text": "Which fraction of the circle is 12,5%?",
     "options": [
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>8</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>12</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>5</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>"
     ],
     "answer": 0,
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "In a class of 32, 8 learners have a cat. Which percentage is that, in %?",
     "answer": "25",
     "altAnswers": [
      "25%"
     ],
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "In the pie chart, 30 learners take the bus. How many learners were asked?<svg viewBox=\"0 0 220 220\" style=\"width:210px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 170.0 192.5 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"172.8\" y=\"96.6\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">40%</text><path d=\"M110 110 L170.0 192.5 A102 102 0 0 1 27.5 170.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"99.7\" y=\"182.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">25%</text><path d=\"M110 110 L27.5 170.0 A102 102 0 0 1 27.5 50.0 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"44.0\" y=\"117\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">20%</text><path d=\"M110 110 L27.5 50.0 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"80.0\" y=\"58.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">15%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> taxi</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> walk</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> car</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> bus</span></div>",
     "answer": "200",
     "topic": "Pie charts"
    },
    {
     "type": "mc",
     "text": "Which data is best for a pie chart?",
     "options": [
      "the marks of 40 learners",
      "the temperature during a week",
      "the heights of five mountains",
      "how you spend your pocket money"
     ],
     "answer": 3,
     "topic": "Pie charts"
    },
    {
     "type": "input",
     "text": "School A has 200 learners and 30% play chess. School B has 500 learners and 14% play chess. How many more chess players does School B have?",
     "answer": "10",
     "topic": "Pie charts"
    }
   ]
  },
  {
   "id": 2007,
   "chapter": 20,
   "name": "Think about the data",
   "fullName": "Analysing, comparing and reporting data",
   "lesson": {
    "heading": "Analysing, comparing and reporting data",
    "sub": "Chapter 20 · Topic 7",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/eyes-front.webp\" srcset=\"/assets/stickers/eyes-front@2x.webp 2x\" alt=\"\"><p>“Our school is getting twice as good!” says a poster, and the graph seems to prove it. But look at the numbers on the axis. Graphs do not lie by themselves, but people can draw them so that you get the wrong idea.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The same data, two graphs</div><p><svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">82</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">84</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">86</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">88</text><rect x=\"75.6\" y=\"169.0\" width=\"108.8\" height=\"45.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"235.6\" y=\"79.0\" width=\"108.8\" height=\"135.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"130.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2025</text><text x=\"290.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2026</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Pass rate (%)</text></svg><svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">60</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">100</text><rect x=\"75.6\" y=\"66.4\" width=\"108.8\" height=\"147.6\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"235.6\" y=\"59.2\" width=\"108.8\" height=\"154.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"130.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2025</text><text x=\"290.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2026</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Pass rate (%)</text></svg>Both graphs show 82% and 86%. The first axis starts at 80, so the second bar <strong>looks</strong> three times as high. The second axis starts at 0 and gives a fair picture: the pass rate went up by 4.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Questions to ask</div><p><strong>Source:</strong> Who collected the data? When? Where? How many people?<br><strong>Bias:</strong> Was everybody asked, or only one kind of people?<br><strong>Graph:</strong> Does the axis start at 0? Are the steps equal?<br><strong>Average:</strong> Is it the mean, the median or the mode? Is there one very big or very small number? That pulls the mean up or down, but not the median.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Write a short report</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><strong>What:</strong> We asked 40 learners of all the grades how they come to school.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><strong>Found:</strong> Most learners (40%) take a taxi. Only 15% take the bus.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><strong>Means:</strong> A safe place for taxis to stop is important.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span><strong>Careful:</strong> We asked on a sunny day. On rainy days fewer learners may walk.</span></div></div><div class=\"g4-sim\" id=\"g7-s2007\"><h4>🎮 Is It Fair?</h4><p class=\"how\">Read the real values. Then say if the graph gives a fair picture.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const st = [10, 20, 50][rnd(0, 2)], z = rnd(0, 2), lo = z ? rnd(3, 9) * st : 0; let a, b; do { a = rnd(1, 10); b = rnd(1, 10); } while (Math.abs(a - b) < 2); const A = lo + a * st / 2, B = lo + b * st / 2; return { k: A + '-' + B, st, lo, A, B, t: rnd(0, 1), w: [A * 100, B * 100, Math.abs(A - B) * 100, (z ? 2 : 1) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"bars\":{\"__fn\":\"function (o) {\\n  const lo = o.lo || 0, C = ['#f59e0b', '#38bdf8'], x0 = 50, y0 = 34, W = 320, H = 180, n = o.s[0].length, u = W / n, Y = v => y0 + H - (v - lo) / (o.Y - lo) * H, tx = (x, y, t, a, z) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"' + (z || 14) + '\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; let g = '';\\n  for (let v = lo; v <= o.Y; v += o.st) g += '<line x1=\\\"' + x0 + '\\\" y1=\\\"' + Y(v).toFixed(1) + '\\\" x2=\\\"' + (x0 + W) + '\\\" y2=\\\"' + Y(v).toFixed(1) + '\\\" stroke=\\\"currentColor\\\" stroke-opacity=\\\".25\\\"/>' + tx(x0 - 7, Y(v) + 5, String(v).replace(/\\\\B(?=(\\\\d{3})+$)/g, ' '), 'end');\\n  const k = o.s.length, bw = o.hist ? u : u * 0.68 / k;\\n  o.s.forEach((r, j) => r.forEach((v, i) => { const x = x0 + i * u + (o.hist ? 0 : u * 0.16 + j * bw); g += '<rect x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + Y(v).toFixed(1) + '\\\" width=\\\"' + bw.toFixed(1) + '\\\" height=\\\"' + (y0 + H - Y(v)).toFixed(1) + '\\\" fill=\\\"' + C[j] + '\\\" fill-opacity=\\\".85\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.8\\\"/>'; }));\\n  o.c.forEach((t, i) => { g += tx(x0 + (o.hist ? i : i + 0.5) * u, y0 + H + 19, t, 'middle', n > 4 && !o.hist ? 12 : 14); });\\n  g += '<path d=\\\"M' + x0 + ' ' + (y0 - 8) + ' V' + (y0 + H) + ' H' + (x0 + W + 6) + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + tx(4, 16, o.yl, 'start', 15) + (o.xl ? tx(x0 + W, y0 + H + 40, o.xl, 'end', 15) : '');\\n  return '<svg viewBox=\\\"0 0 386 ' + (y0 + H + (o.xl ? 48 : 28)) + '\\\" style=\\\"width:100%;max-width:' + (o.w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>' + (o.n ? '<div style=\\\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\\\">' + o.n.map((t, i) => '<span><span style=\\\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px\\\"></span> ' + t + '</span>').join('') + '</div>' : '');\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.bars({ c: L.c[d.t], s: [[d.A, d.B]], lo: d.lo, Y: d.lo + 5 * d.st, st: d.st, yl: L.y[d.t], w: 320 }) + L.inp(0, L.c[d.t][0]) + L.inp(1, L.c[d.t][1]) + L.inp(2, L.f(0)) + L.sel(3, L.f(1), [L.f(2), L.f(3)])\"},\"err\":{\"__fn\":\"(i, d, L) => i < 2 ? L.f(4, d.st) : i === 2 ? L.f(5, Math.max(d.A, d.B), Math.min(d.A, d.B)) : L.f(6, d.lo)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(d.lo ? 8 : 7, d.lo)\"},\"ask\":\"Where does the vertical axis start?\",\"c\":[[\"Shop A\",\"Shop B\"],[\"last year\",\"this year\"]],\"y\":[\"Customers\",\"Visitors\"],\"t\":[\"Real difference\",\"The picture is\",\"fair: the axis starts at 0\",\"misleading: it does not start at 0\",\"One step is {0}. Start counting at the lowest number on the axis.\",\"{0} − {1}\",\"Look at the lowest number on the vertical axis. It is {0}.\",\"Correct! The axis starts at 0, so you may compare the heights of the bars.\",\"Correct! The axis starts at {0}, so the difference looks bigger than it is.\"]}), document.getElementById('g7-s2007')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Read the numbers on the axis before you look at the bars.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is misleading in this graph?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">82</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">84</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">86</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">88</text><rect x=\"75.6\" y=\"169.0\" width=\"108.8\" height=\"45.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"235.6\" y=\"79.0\" width=\"108.8\" height=\"135.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"130.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2025</text><text x=\"290.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2026</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Pass rate (%)</text></svg>",
     "options": [
      "There are only two bars.",
      "The bars are orange.",
      "The axis does not start at 0.",
      "It shows percentages."
     ],
     "answer": 2,
     "topic": "Think about the data"
    },
    {
     "type": "input",
     "text": "What is the real difference between the two bars, in %?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">82</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">84</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">86</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">88</text><rect x=\"75.6\" y=\"169.0\" width=\"108.8\" height=\"45.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"235.6\" y=\"79.0\" width=\"108.8\" height=\"135.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"130.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2025</text><text x=\"290.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2026</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Pass rate (%)</text></svg>",
     "answer": "4",
     "altAnswers": [
      "4%"
     ],
     "topic": "Think about the data"
    },
    {
     "type": "mc",
     "text": "You want to show the exact marks of 25 learners in a small space. Which one is best?",
     "options": [
      "a double bar graph",
      "a pie chart",
      "a stem-and-leaf display",
      "a histogram"
     ],
     "answer": 2,
     "topic": "Think about the data"
    },
    {
     "type": "mc",
     "text": "“9 out of 10 people love our juice!” They asked 10 people in the juice shop. What is the problem?",
     "options": [
      "They should use 100%.",
      "The sample is small and biased.",
      "9 is not 10.",
      "Juice is healthy."
     ],
     "answer": 1,
     "topic": "Think about the data"
    },
    {
     "type": "input",
     "text": "Seven houses in a street cost (in R1 000): 600; 650; 650; 700; 750; 800; 4 250. What is the mean, in R1 000?",
     "answer": "1 200",
     "topic": "Think about the data"
    },
    {
     "type": "mc",
     "text": "An agent says: “The average house in this street costs R1 200 000.” The prices in R1 000 are 600; 650; 650; 700; 750; 800; 4 250. Which number gives a better idea?",
     "options": [
      "the median, R700 000",
      "the range, R3 650 000",
      "the biggest, R4 250 000",
      "the mean, R1 200 000"
     ],
     "answer": 0,
     "topic": "Think about the data"
    },
    {
     "type": "input",
     "text": "A town had 120 visitors in January, 150 in February and 180 in March. If it goes on like this, how many visitors do you predict for May?",
     "answer": "240",
     "topic": "Think about the data"
    },
    {
     "type": "input",
     "text": "On a graph with an axis that starts at 50, bar A ends at 60 and bar B ends at 80. How many times as high does B <strong>look</strong>?",
     "answer": "3",
     "topic": "Think about the data"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 20,
  "chapterName": "Data Handling",
  "topics": [
   {
    "name": "Collecting data",
    "questions": [
     {
      "num": "1",
      "text": "Name the population, and describe a fair sample.",
      "parts": [
       {
        "label": "a)",
        "text": "How many hours do Grade 7 learners in your school use a phone?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How much plastic lies on a beach?",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Start your own data project.",
      "parts": [
       {
        "label": "a)",
        "text": "Write a question about your school or your community.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Write one yes/no question and two multiple choice questions for a questionnaire.",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "Ask at least 20 people and keep the answers for the next topics.",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Organising data",
    "questions": [
     {
      "num": "3",
      "text": "The heights of 15 seedlings in millimetres: 23, 31, 45, 28, 36, 31, 52, 40, 37, 29, 31, 44, 38, 50, 26",
      "parts": [
       {
        "label": "a)",
        "text": "Draw a stem-and-leaf display.",
        "marks": 4
       },
       {
        "label": "b)",
        "text": "Make a frequency table with the intervals 20–29, 30–39, 40–49 and 50–59.",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "Which interval has the most seedlings?",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "Make a tally table of the colours of the first 30 cars that you see. What will you do with rare colours?",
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
    "name": "Mean, median, mode, range",
    "questions": [
     {
      "num": "5",
      "text": "The goals of a netball team in 8 matches: 18, 25, 21, 18, 30, 24, 18, 22",
      "parts": [
       {
        "label": "a)",
        "text": "Mean",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Median",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Mode",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "Range",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Write five numbers with a mean of 10 and a range of 8.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "7",
      "text": "A shoe shop wants to order only one size. Which average does the shop use: mean, median or mode? Why?",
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
    "name": "Bar graphs",
    "questions": [
     {
      "num": "8",
      "text": "Rainfall in millimetres:<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Month</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Jan</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Feb</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Mar</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Apr</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Durban</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">130</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">115</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">120</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">75</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Cape Town</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">15</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">15</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">20</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">45</td></tr></table></div>",
      "parts": [
       {
        "label": "a)",
        "text": "Draw a double bar graph with a key.",
        "marks": 6
       },
       {
        "label": "b)",
        "text": "In which month is the difference the smallest?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Which town had a total of 440 mm?",
        "marks": 1
       }
      ]
     },
     {
      "num": "9",
      "text": "Draw a bar graph of one question from your own questionnaire.",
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
    "name": "Histograms",
    "questions": [
     {
      "num": "10",
      "text": "The masses of 30 school bags:<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Mass (kg)</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0–2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2–4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4–6</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">6–8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">8–10</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Bags</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">11</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td></tr></table></div>",
      "parts": [
       {
        "label": "a)",
        "text": "Draw the histogram. (A bag of exactly 4 kg belongs in 4–6.)",
        "marks": 5
       },
       {
        "label": "b)",
        "text": "How many bags are 6 kg or heavier?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "What fraction is that?",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "Explain two differences between a bar graph and a histogram.",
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
    "name": "Pie charts",
    "questions": [
     {
      "num": "12",
      "text": "A family spends R12 000 a month:<svg viewBox=\"0 0 220 220\" style=\"width:200px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 192.5 170.0 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"168.8\" y=\"87\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">35%</text><path d=\"M110 110 L192.5 170.0 A102 102 0 0 1 27.5 170.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"110.0\" y=\"183\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">30%</text><path d=\"M110 110 L27.5 170.0 A102 102 0 0 1 13.0 78.5 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"44.8\" y=\"127.3\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">15%</text><path d=\"M110 110 L13.0 78.5 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"71.2\" y=\"63.6\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">20%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> food</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> house</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> transport</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> other</span></div>",
      "parts": [
       {
        "label": "a)",
        "text": "How much do they spend on food?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How much more goes to the house than to transport?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Which fraction is “other”?",
        "marks": 1
       }
      ]
     },
     {
      "num": "13",
      "text": "40 learners chose a fruit: apple 20, banana 10, orange 5, grapes 5. Draw a pie chart. Use a round object.",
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
    "name": "Think about the data",
    "questions": [
     {
      "num": "14",
      "text": "A cool drink company draws two bars: Brand X 48 and Brand Y 52. Its axis starts at 46.",
      "parts": [
       {
        "label": "a)",
        "text": "Draw this graph, and then a fair one that starts at 0.",
        "marks": 4
       },
       {
        "label": "b)",
        "text": "Which brand drew the first graph, do you think? Why?",
        "marks": 2
       }
      ]
     },
     {
      "num": "15",
      "text": "Write a report of 5 sentences about your own data project.",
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
  "chapter": 20,
  "chapterName": "Chapter 20 — Data Handling",
  "topics": [
   {
    "name": "Collecting data",
    "answers": [
     {
      "num": "Q1a",
      "ans": "Population: all the Grade 7 learners of the school. Sample: for example 5 names drawn from every class.",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "Population: the whole beach. Sample: for example ten squares of 1 m² in different places.",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "Own answer",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "The choices must not overlap and there must be one for everybody.",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "Own data",
      "note": ""
     }
    ]
   },
   {
    "name": "Organising data",
    "answers": [
     {
      "num": "Q3a",
      "ans": "2 | 3 6 8 9; 3 | 1 1 1 6 7 8; 4 | 0 4 5; 5 | 0 2",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "4; 6; 3; 2",
      "note": "4 + 6 + 3 + 2 = 15"
     },
     {
      "num": "Q3c",
      "ans": "30–39",
      "note": ""
     },
     {
      "num": "Q4",
      "ans": "Own data. Put rare colours together as “other”.",
      "note": ""
     }
    ]
   },
   {
    "name": "Mean, median, mode, range",
    "answers": [
     {
      "num": "Q5a",
      "ans": "22",
      "note": "176 ÷ 8 = 22"
     },
     {
      "num": "Q5b",
      "ans": "21,5",
      "note": "(21 + 22) ÷ 2 = 21,5"
     },
     {
      "num": "Q5c",
      "ans": "18",
      "note": ""
     },
     {
      "num": "Q5d",
      "ans": "12",
      "note": "30 − 18 = 12"
     },
     {
      "num": "Q6",
      "ans": "for example 6; 8; 10; 12; 14 (sum 50, range 14 − 6 = 8)",
      "note": ""
     },
     {
      "num": "Q7",
      "ans": "the mode",
      "note": "It is the size that most people buy."
     }
    ]
   },
   {
    "name": "Bar graphs",
    "answers": [
     {
      "num": "Q8a",
      "ans": "Steps of 20 up to 140 work well.",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "April",
      "note": "75 − 45 = 30"
     },
     {
      "num": "Q8c",
      "ans": "Durban",
      "note": "130 + 115 + 120 + 75 = 440"
     },
     {
      "num": "Q9",
      "ans": "Title, names on both axes, equal steps and equal bars",
      "note": ""
     }
    ]
   },
   {
    "name": "Histograms",
    "answers": [
     {
      "num": "Q10a",
      "ans": "The bars touch. Edges at 0, 2, 4, 6, 8, 10.",
      "note": ""
     },
     {
      "num": "Q10b",
      "ans": "10",
      "note": "8 + 2 = 10"
     },
     {
      "num": "Q10c",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span>",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">10</span><span>30</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span>"
     },
     {
      "num": "Q11",
      "ans": "Bars with gaps show categories; bars that touch show number intervals in order.",
      "note": ""
     }
    ]
   },
   {
    "name": "Pie charts",
    "answers": [
     {
      "num": "Q12a",
      "ans": "R4 200",
      "note": "35 × 120 = 4 200"
     },
     {
      "num": "Q12b",
      "ans": "R1 800",
      "note": "30 − 15 = 15; 15 × 120 = 1 800"
     },
     {
      "num": "Q12c",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>5</span></span>",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">20</span><span>100</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>5</span></span>"
     },
     {
      "num": "Q13",
      "ans": "apple <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> (50%), banana <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span> (25%), orange and grapes <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>8</span></span> (12,5%) each",
      "note": ""
     }
    ]
   },
   {
    "name": "Think about the data",
    "answers": [
     {
      "num": "Q14a",
      "ans": "In the first graph bar Y is 3 times as high; in the second they are nearly equal.",
      "note": ""
     },
     {
      "num": "Q14b",
      "ans": "Brand Y, because it looks much better there",
      "note": ""
     },
     {
      "num": "Q15",
      "ans": "What you asked and whom, what you found (with a mean, median or mode), what it means, and what could be wrong with the data",
      "note": ""
     }
    ]
   }
  ]
 }
});
