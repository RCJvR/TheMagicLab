// Math Magician — Grade 6, Chapter 1 (Whole Numbers)
// Generated from one bilingual source (scripts/math-gr6/gen_ch1.js); edit both languages there.
MathMagician.registerChapter(1, {
 "topics": [
  {
   "id": 101,
   "chapter": 1,
   "name": "Place value to 9 digits",
   "fullName": "Place value of numbers up to 9 digits",
   "lesson": {
    "heading": "Place value of numbers up to 9 digits",
    "sub": "Chapter 1 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/earth.webp\" srcset=\"/assets/stickers/earth@2x.webp 2x\" alt=\"\"><p>More than <strong>60&nbsp;000&nbsp;000</strong> people live in South Africa. In Grade 6 we read, write and build numbers with up to <strong>nine digits</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three groups of three</div><p>We read a big number in groups of three digits: <strong>millions</strong>, <strong>thousands</strong> and <strong>units</strong>. The number 345 627 108 is 345 million, 627 thousand and 108. A thousand thousands make one million.<table class=\"g4-chart\" style=\"border-spacing:2px\"><tr><th style=\"font-size:12px;padding:2px 1px\">HM</th><th style=\"font-size:12px;padding:2px 1px\">TM</th><th style=\"font-size:12px;padding:2px 1px\">M</th><th style=\"font-size:12px;padding:2px 1px\">HTh</th><th style=\"font-size:12px;padding:2px 1px\">TTh</th><th style=\"font-size:12px;padding:2px 1px\">Th</th><th style=\"font-size:12px;padding:2px 1px\">H</th><th style=\"font-size:12px;padding:2px 1px\">T</th><th style=\"font-size:12px;padding:2px 1px\">U</th></tr><tr><td style=\"min-width:0;padding:4px 5px;font-size:20px\">3</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">4</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">5</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">6</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">2</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">7</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">1</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">0</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">8</td></tr></table></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked examples</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The 4 in 345 627 108 is in the ten millions place. Its value is <strong>40 000 000</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Expanded notation: <span class=\"math\">20 700 045 = 20 000 000 + 700 000 + 40 + 5</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Write 8 million, 16 thousand and 3. The thousands group needs three digits (016) and so does the units group (003): <strong>8 016 003</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How many times bigger is one 8 than the other 8 in 8 008 000?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The first 8 is worth 8 000 000. The second 8 is worth 8 000.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Divide the big value by the small value: <span class=\"math\">8 000 000 ÷ 8 000 = 1 000</span>. The first 8 is worth <strong>1 000 times</strong> as much.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>You can also count places. Each place to the left is 10 times bigger. Here it is 3 places: <span class=\"math\">10 × 10 × 10 = 1 000</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s101\"><h4>🎮 Nine-digit Builder</h4><p class=\"how\">Read the number in words. Build it with ▲ and ▼. Remember the zeros.</p><div class=\"g4-big\" data-k=\"target\" style=\"font-size:21px\"></div><div data-k=\"grid\"></div><p data-k=\"live\" style=\"font-size:22px;text-align:center;margin:6px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out'), tgt = q(root, 'target'), live = q(root, 'live');\n  let d = Array(9).fill(0), target = 0;\n  const val = () => d.reduce((a, x) => a * 10 + x, 0);\n  grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:5px;max-width:460px;margin:10px auto';\n  function draw() {\n    grid.innerHTML = [0, 1, 2].map(g => '<div style=\"border:1.5px solid rgba(226,232,240,.35);border-radius:10px;padding:5px 2px;text-align:center\"><div style=\"font-size:13px;font-weight:800;margin-bottom:4px\">' + L.groups[g] + '</div><div style=\"display:flex;justify-content:center\">' +\n      [0, 1, 2].map(k => { const i = g * 3 + k; const bt = (dir, s, lab) => '<button class=\"g4-btn ghost\" data-' + dir + '=\"' + i + '\" aria-label=\"' + lab + ' ' + L.names[i] + '\" style=\"padding:0;width:100%;height:30px;min-height:0;min-width:0;font-size:12px\">' + s + '</button>';\n        return '<div style=\"flex:1;min-width:0;padding:0 1px\">' + bt('up', '▲', L.up) + '<div style=\"font-size:28px;font-weight:900;padding:4px 0\">' + d[i] + '</div>' + bt('dn', '▼', L.dn) + '</div>'; }).join('') + '</div></div>').join('');\n    live.innerHTML = '<b>' + fmt(val()) + '</b>';\n  }\n  function fresh() {\n    const g = [rnd(1, 999), rnd(0, 3) ? rnd(1, 99) : 0, rnd(0, 3) ? rnd(1, 999) : rnd(1, 9)];\n    if (Math.random() < 0.3) g[1] = rnd(100, 999);\n    target = g[0] * 1000000 + g[1] * 1000 + g[2];\n    tgt.textContent = L.say(g[0], g[1], g[2]);\n    d = Array(9).fill(0); out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    const focus = b.dataset.up ? '[data-up=\"' + b.dataset.up + '\"]' : b.dataset.dn ? '[data-dn=\"' + b.dataset.dn + '\"]' : '';\n    if (b.dataset.up) { const i = +b.dataset.up; d[i] = (d[i] + 1) % 10; draw(); }\n    else if (b.dataset.dn) { const i = +b.dataset.dn; d[i] = (d[i] + 9) % 10; draw(); }\n    else if (b.dataset.k === 'check') {\n      const want = String(target).padStart(9, '0').split('').map(Number), i = d.findIndex((x, k) => x !== want[k]);\n      out.className = 'g4-out ' + (i < 0 ? 'good' : 'bad'); out.innerHTML = i < 0 ? L.good(fmt(target)) : L.bad(L.names[i], d[i], want[i]);\n    } else if (b.dataset.k === 'new') fresh();\n    if (focus) grid.querySelector(focus).focus({ preventScroll: true });\n  });\n  fresh();\n})(__rev({\"names\":[\"hundred millions\",\"ten millions\",\"millions\",\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"groups\":[\"Millions\",\"Thousands\",\"Units\"],\"up\":\"one more\",\"dn\":\"one less\",\"ask\":\"Build this number, then tap Check.\",\"say\":{\"__fn\":\"(m, t, u) => m + ' million' + (t ? ', ' + t + ' thousand' : '') + ' and ' + u\"},\"good\":{\"__fn\":\"n => 'Yes! You built <b>' + n + '</b>. Every digit is in the right place.'\"},\"bad\":{\"__fn\":\"(p, have, need) => 'Look at the <b>' + p + '</b>: you have ' + have + ', but the number needs ' + need + '. Each group has three digits, so fill empty places with 0.'\"}}), document.getElementById('g6-s101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Start at the right and leave a space after every three digits: 45006080 is easier to read as 45 006 080.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is the value of the digit 7 in 372 604 915?",
     "options": [
      "70 000 000",
      "700 000",
      "700 000 000",
      "7 000 000"
     ],
     "answer": 0,
     "topic": "Place value to 9 digits"
    },
    {
     "type": "input",
     "text": "Write as a number: 36 million, 9 thousand and 50.",
     "answer": "36 009 050",
     "topic": "Place value to 9 digits"
    },
    {
     "type": "input",
     "text": "Write 8 040 305 in expanded notation.",
     "answer": "8 000 000 + 40 000 + 300 + 5",
     "topic": "Place value to 9 digits"
    },
    {
     "type": "input",
     "text": "Write as one number: 200 000 000 + 30 000 000 + 500 000 + 9 000 + 70",
     "answer": "230 509 070",
     "topic": "Place value to 9 digits"
    },
    {
     "type": "mc",
     "text": "Which digit is in the hundred thousands place of 618 294 057?",
     "options": [
      "4",
      "6",
      "9",
      "2"
     ],
     "answer": 3,
     "topic": "Place value to 9 digits"
    },
    {
     "type": "input",
     "text": "What number is 1 000 000 more than 39 750 200?",
     "answer": "40 750 200",
     "topic": "Place value to 9 digits"
    },
    {
     "type": "mc",
     "text": "In 4 540 000 there are two 4s. How many times bigger is the value of the first 4 than the value of the second 4?",
     "options": [
      "10 000",
      "10",
      "100",
      "1 000"
     ],
     "answer": 2,
     "topic": "Place value to 9 digits"
    },
    {
     "type": "input",
     "text": "A city has 4 860 500 people. In one year 300 000 people move in and 50 000 people move away. How many people live there now?",
     "answer": "5 110 500",
     "topic": "Place value to 9 digits"
    }
   ]
  },
  {
   "id": 102,
   "chapter": 1,
   "name": "Compare and order",
   "fullName": "Comparing and ordering big numbers",
   "lesson": {
    "heading": "Comparing and ordering big numbers",
    "sub": "Chapter 1 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sa-flag.webp\" srcset=\"/assets/stickers/sa-flag@2x.webp 2x\" alt=\"\"><p>Which province has more people? Which planet is farther away? To answer, we compare big numbers <strong>digit by digit, from the left</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 How to compare</div><p>First count the digits: the number with more digits is bigger. If they have the same number of digits, start at the left and find the <strong>first place where the digits differ</strong>. That place decides.<br>&lt; means “is smaller than” and &gt; means “is bigger than”.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked examples</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">9 876 543 &lt; 12 000 000</span> because 7 digits are fewer than 8 digits.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">247 889 &lt; 247 898</span>. The first difference is in the tens: 8 tens are fewer than 9 tens.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Halfway between 471 340 and 471 350 is <strong>471 345</strong>. The gap is 10, so halfway is 5 more than 471 340.</span></div></div><div class=\"g4-sim\" id=\"g6-s102\"><h4>🎮 Digit Dash</h4><p class=\"how\">You and the robot get the same seven digits, one at a time. Put each digit in an empty place. Make the bigger number!</p><div class=\"g4-row\" style=\"align-items:center\"><span>Next digit:</span><span class=\"g4-big\" data-k=\"card\" style=\"font-size:34px;min-height:44px\"></span></div><div style=\"font-weight:800\">You</div><div data-k=\"me\" style=\"display:flex;gap:3px;max-width:420px;margin:4px 0 10px\"></div><div style=\"font-weight:800\">Robot</div><div data-k=\"bot\" style=\"display:flex;gap:3px;max-width:420px;margin:4px 0 10px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const me = q(root, 'me'), bot = q(root, 'bot'), card = q(root, 'card'), out = q(root, 'out');\n  let digits = [], turn = 0, mine = [], his = [];\n  const cell = (v, i, tap) => '<button class=\"g4-btn ghost\" ' + (tap ? 'data-i=\"' + i + '\"' : 'disabled') + ' aria-label=\"' + L.names[i] + (v === null ? '' : ': ' + v) + '\" style=\"flex:1;min-width:0;padding:0;height:46px;font-size:24px;font-weight:900;opacity:1' + (i === 1 || i === 4 ? ';margin-left:9px' : '') + '\">' + (v === null ? '·' : v) + '</button>';\n  function draw(end) {\n    me.innerHTML = mine.map((v, i) => cell(v, i, v === null && !end)).join('');\n    bot.innerHTML = his.map((v, i) => cell(end ? v : v === null ? null : '?', i, false)).join('');\n    card.textContent = end ? '' : digits[turn];\n  }\n  function fresh() {\n    digits = Array.from({ length: 7 }, () => rnd(0, 9)); if (digits.every(x => !x)) digits[0] = 5;\n    turn = 0; mine = Array(7).fill(null); his = Array(7).fill(null);\n    draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function robot(v) {\n    const want = Math.round((9 - v) / 9 * 6); let best = -1;\n    his.forEach((x, i) => { if (x === null && (best < 0 || Math.abs(i - want) < Math.abs(best - want))) best = i; });\n    his[best] = v;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.i === undefined || turn > 6) return;\n    mine[+b.dataset.i] = digits[turn]; robot(digits[turn]); turn++;\n    if (turn < 7) { draw(false); return; }\n    draw(true);\n    const A = +mine.join(''), B = +his.join(''), best = +digits.slice().sort((x, y) => y - x).join('');\n    const i = mine.findIndex((v, k) => v !== his[k]);\n    out.className = 'g4-out ' + (A >= B ? 'good' : 'bad');\n    out.innerHTML = fmt(A) + ' ' + (A > B ? '&gt;' : A < B ? '&lt;' : '=') + ' ' + fmt(B) + '. ' + (i < 0 ? L.tie : L.res(A > B, L.names[i], mine[i], his[i])) + ' ' + (A === best ? L.perfect : L.best(fmt(best)));\n  });\n  fresh();\n})(__rev({\"names\":[\"millions\",\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"ask\":\"Tap an empty place for the digit. You cannot move it later, so think first.\",\"tie\":\"It is a tie: you made the same number.\",\"res\":{\"__fn\":\"(win, p, a, b) => (win ? 'You win!' : 'The robot wins.') + ' The first difference is in the <b>' + p + '</b>: ' + a + ' against ' + b + '.'\"},\"perfect\":\"You made the biggest number possible!\",\"best\":{\"__fn\":\"n => 'The biggest possible number was <b>' + n + '</b>.'\"}}), document.getElementById('g6-s102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write the numbers under each other with the units in line. Then it is easy to see the first place where they differ.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which sign makes this true? 395 431 □ 395 413",
     "options": [
      "&gt;",
      "=",
      "&lt;"
     ],
     "answer": 0,
     "topic": "Compare and order"
    },
    {
     "type": "mc",
     "text": "Which number is the biggest?",
     "options": [
      "9 899 999",
      "10 020 000",
      "9 998 999",
      "9 989 999"
     ],
     "answer": 1,
     "topic": "Compare and order"
    },
    {
     "type": "mc",
     "text": "Which list is in order from smallest to biggest?",
     "options": [
      "6 085 000; 6 508 000; 6 850 000",
      "6 508 000; 6 085 000; 6 850 000",
      "6 850 000; 6 508 000; 6 085 000",
      "6 085 000; 6 850 000; 6 508 000"
     ],
     "answer": 0,
     "topic": "Compare and order"
    },
    {
     "type": "input",
     "text": "What number is halfway between 2 600 000 and 2 700 000?",
     "answer": "2 650 000",
     "topic": "Compare and order"
    },
    {
     "type": "input",
     "text": "What is the biggest whole number smaller than 7 000 000?",
     "answer": "6 999 999",
     "topic": "Compare and order"
    },
    {
     "type": "input",
     "text": "What is the smallest digit that makes this true? 48 □17 306 &gt; 48 517 306",
     "answer": "6",
     "topic": "Compare and order"
    },
    {
     "type": "input",
     "text": "A number line goes from 500 000 to 600 000 in 10 equal jumps. What number is at the end of the 7th jump?",
     "answer": "570 000",
     "topic": "Compare and order"
    },
    {
     "type": "mc",
     "text": "Four towns have these numbers of people: Kloof 1 204 300; Rivier 1 240 030; Duine 1 042 900; Berg 1 240 300. Which town has the second most people?",
     "options": [
      "Duine",
      "Berg",
      "Kloof",
      "Rivier"
     ],
     "answer": 3,
     "topic": "Compare and order"
    }
   ]
  },
  {
   "id": 103,
   "chapter": 1,
   "name": "Rounding off",
   "fullName": "Rounding off to the nearest 5, 10, 100 and 1 000",
   "lesson": {
    "heading": "Rounding off to the nearest 5, 10, 100 and 1 000",
    "sub": "Chapter 1 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>A newspaper writes “about 48&nbsp;000 fans” when 47&nbsp;862 people were at the match. A <strong>rounded</strong> number is easy to read and to work with.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The rule</div><p>Find the two round numbers on each side of your number. Choose the <strong>nearest</strong> one. A number that is exactly halfway goes <strong>up</strong>.<br>A quick way for 10, 100 and 1 000: look at the digit to the right of the place you round to. If it is 0, 1, 2, 3 or 4, round down. If it is 5, 6, 7, 8 or 9, round up.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked examples: 3 268 547</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>To the nearest 10: the units digit is 7, so round up: <strong>3 268 550</strong></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>To the nearest 100: the tens digit is 4, so round down: <strong>3 268 500</strong></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>To the nearest 1 000: the hundreds digit is 5, so round up: <strong>3 269 000</strong></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>To the nearest 5: 547 lies between 545 and 550. It is 2 from 545 and 3 from 550: <strong>3 268 545</strong></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which numbers round off to 40 000 (nearest 1 000)?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Go half a thousand down: 40 000 − 500 = 39 500. Halfway goes up, so 39 500 rounds off to 40 000. It is the <strong>smallest</strong> one.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Go half a thousand up: 40 000 + 500 = 40 500. Halfway goes up, so 40 500 rounds off to 41 000. That is too far.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So the <strong>biggest</strong> whole number is one less: 40 499.</span></div></div><div class=\"g4-sim\" id=\"g6-s103\"><h4>🎮 Round Catcher</h4><p class=\"how\">Tap <b>every</b> number that rounds off to the target. Look out for numbers that are exactly halfway.</p><div class=\"g4-row\" data-k=\"bases\"></div><p data-k=\"goal\" style=\"font-size:19px;margin:8px 0\"></p><div class=\"g4-row\" data-k=\"pool\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const pool = q(root, 'pool'), goal = q(root, 'goal'), out = q(root, 'out');\n  let base = 100, T = 0, cards = [], pick = new Set();\n  q(root, 'bases').innerHTML = [5, 10, 100, 1000].map(b => '<button class=\"g4-btn ghost\" data-b=\"' + b + '\">' + L.toB(fmt(b)) + '</button>').join('');\n  const rd = v => Math.floor(v / base + 0.5) * base;\n  function draw() { pool.innerHTML = cards.map((n, i) => '<button class=\"g4-btn ghost\" data-i=\"' + i + '\" aria-pressed=\"' + pick.has(i) + '\" style=\"font-size:19px;min-width:134px\">' + fmt(n) + '</button>').join(''); }\n  function fresh() {\n    root.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.b === base));\n    T = rnd(1200, 98000) * 1000 + rnd(0, 999) * (base === 1000 ? 1000 : 1); T = rd(T);\n    const lo = base === 5 ? -2 : -base / 2, hi = base === 5 ? 2 : base / 2 - 1, set = new Set();\n    if (base > 5) { set.add(T + lo); set.add(T + hi + 1); }\n    let guard = 0;\n    while (set.size < 4 && guard++ < 99) set.add(T + rnd(lo, hi));\n    while (set.size < 6 && guard++ < 999) set.add(T + (Math.random() < 0.5 ? lo - rnd(1, Math.max(3, base * 0.4)) : hi + rnd(2, Math.max(4, base * 0.4))));\n    cards = shuffle([...set]); pick = new Set(); draw();\n    goal.innerHTML = L.goal(fmt(T), fmt(base)); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.b) { base = +b.dataset.b; return fresh(); }\n    if (b.dataset.i !== undefined) { const i = +b.dataset.i; pick.has(i) ? pick.delete(i) : pick.add(i); draw(); pool.querySelector('[data-i=\"' + i + '\"]').focus({ preventScroll: true }); return; }\n    if (b.dataset.k === 'new') return fresh();\n    const i = cards.findIndex((n, k) => (rd(n) === T) !== pick.has(k));\n    if (i < 0) { out.className = 'g4-out good'; out.innerHTML = base === 5 ? L.good5(fmt(T - 2), fmt(T + 2)) : L.good(fmt(T - base / 2), fmt(T + base / 2 - 1)); return; }\n    const n = cards[i], low = Math.floor(n / base) * base;\n    out.className = 'g4-out bad'; out.innerHTML = L.bad(fmt(n), fmt(low), fmt(low + base), fmt(rd(n)), (n - low) * 2 === base);\n  });\n  fresh();\n})(__rev({\"toB\":{\"__fn\":\"b => 'to ' + b\"},\"goal\":{\"__fn\":\"(t, b) => 'Which numbers round off to <b class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + t + '</b> (nearest ' + b + ')?'\"},\"ask\":\"Tap all the right numbers, then tap Check.\",\"good\":{\"__fn\":\"(a, b) => 'All correct! Every whole number from <b>' + a + '</b> up to <b>' + b + '</b> rounds off to the target.'\"},\"good5\":{\"__fn\":\"(a, b) => 'All correct! Only the whole numbers from <b>' + a + '</b> to <b>' + b + '</b> round off to the target.'\"},\"bad\":{\"__fn\":\"(n, lo, hi, r, half) => 'Look again at <b>' + n + '</b>. It lies between ' + lo + ' and ' + hi + '. ' + (half ? 'It is exactly halfway, so it goes up to ' : 'It is nearest to ') + r + '.'\"}}), document.getElementById('g6-s103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Rounding up can change more than one digit: 59 996 to the nearest 10 is 60 000.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Round 6 482 739 off to the nearest 1 000.",
     "answer": "6 483 000",
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round 915 648 off to the nearest 100.",
     "answer": "915 600",
     "topic": "Rounding off"
    },
    {
     "type": "mc",
     "text": "Round 70 385 off to the nearest 10.",
     "options": [
      "70 300",
      "70 380",
      "70 390",
      "70 400"
     ],
     "answer": 2,
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round 248 713 off to the nearest 5.",
     "answer": "248 715",
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "Round 3 499 960 off to the nearest 100.",
     "answer": "3 500 000",
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "What is the smallest whole number that rounds off to 25 000 when you round to the nearest 1 000?",
     "answer": "24 500",
     "topic": "Rounding off"
    },
    {
     "type": "mc",
     "text": "Which number does NOT round off to 8 430 000 (nearest 1 000)?",
     "options": [
      "8 429 999",
      "8 430 499",
      "8 430 500",
      "8 429 500"
     ],
     "answer": 2,
     "topic": "Rounding off"
    },
    {
     "type": "input",
     "text": "A stadium sold 52 780 tickets on Saturday and 36 415 tickets on Sunday. Round each number to the nearest 1 000. Then add to find about how many tickets were sold.",
     "answer": "89 000",
     "topic": "Rounding off"
    }
   ]
  },
  {
   "id": 104,
   "chapter": 1,
   "name": "Multiples and factors",
   "fullName": "Multiples and factors",
   "lesson": {
    "heading": "Multiples and factors",
    "sub": "Chapter 1 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/chocolate.webp\" srcset=\"/assets/stickers/chocolate@2x.webp 2x\" alt=\"\"><p>A slab of chocolate with 24 blocks can have 4 rows of 6 or 3 rows of 8. The numbers 4, 6, 3 and 8 are all <strong>factors</strong> of 24.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Two important words</div><p>A <strong>factor</strong> of a number divides into it with no remainder. The factors of 12 are 1; 2; 3; 4; 6 and 12.<br>A <strong>multiple</strong> of a number is what you get when you multiply it by a whole number. Multiples of 12 are 12; 24; 36; 48; …</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find all the factors of 40</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Work in pairs, starting with 1: <span class=\"math\">1 × 40; 2 × 20; 4 × 10; 5 × 8</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3, 6 and 7 do not work: they leave a remainder.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The next number is 8, which we already have. So we can stop.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The factors of 40 are <strong>1; 2; 4; 5; 8; 10; 20; 40</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ When a pair has two equal numbers: the factors of 64</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The pairs are <span class=\"math\">1 × 64</span>; <span class=\"math\">2 × 32</span>; <span class=\"math\">4 × 16</span>; <span class=\"math\">8 × 8</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>In the last pair, 8 comes twice. Write it only <strong>once</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The factors of 64 are 1; 2; 4; 8; 16; 32; 64. There are 7 factors.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Numbers that are in both lists</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The smallest number that is a multiple of 6 and of 9: write both lists.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Multiples of 6: 6; 12; <strong>18</strong>; 24; … Multiples of 9: 9; <strong>18</strong>; 27; … The first number in both lists is <strong>18</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The biggest number that is a factor of 18 and of 30: write all the factors.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Factors of 18: 1; 2; 3; <strong>6</strong>; 9; 18. Factors of 30: 1; 2; 3; 5; <strong>6</strong>; 10; 15; 30. The biggest number in both lists is <strong>6</strong>.</span></div></div><div class=\"g4-sim\" id=\"g6-s104\"><h4>🎮 Factor Rectangles</h4><p class=\"how\">Change the number of rows. When all the rows are equal (green), save the pair. Find them all!</p><p data-k=\"goal\" style=\"font-size:19px;margin:8px 0\"></p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 60\" aria-hidden=\"true\"></svg></div><div class=\"g4-row\" style=\"align-items:center\"><button class=\"g4-btn ghost\" data-k=\"less\" aria-label=\"fewer rows\">−</button><span><b class=\"g4-big\" data-k=\"rows\" style=\"font-size:26px\"></b> row(s)</span><button class=\"g4-btn ghost\" data-k=\"more\" aria-label=\"more rows\">+</button><button class=\"g4-btn\" data-k=\"save\">Save this pair</button></div><p style=\"font-size:18px\">Pairs found: <span data-k=\"list\"></span></p><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), goal = q(root, 'goal'), list = q(root, 'list'), rw = q(root, 'rows');\n  const NS = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48];\n  let n = 24, r = 1, found = [];\n  const pairs = () => { const p = []; for (let k = 1; k * k <= n; k++) if (n % k === 0) p.push(k); return p; };\n  function draw() {\n    const c = Math.ceil(n / r), s = Math.min(380 / c, 200 / r, 44), full = n % r === 0, base = Math.floor(n / r);\n    // n tiles dealt into r rows: the first (n mod r) rows get one tile more, so rows are equal only when r is a factor\n    let g = '';\n    for (let y = 0; y < r; y++) { const len = base + (y < n % r ? 1 : 0); for (let x = 0; x < len; x++) g += '<rect x=\"' + (200 - c * s / 2 + x * s + 0.8).toFixed(1) + '\" y=\"' + (4 + y * s + 0.8).toFixed(1) + '\" width=\"' + (s - 1.6).toFixed(1) + '\" height=\"' + (s - 1.6).toFixed(1) + '\" rx=\"' + Math.min(4, s / 6) + '\" fill=\"' + (full ? '#9ed43c' : x >= base ? '#f43f5e' : '#94a3b8') + '\"/>'; }\n    svg.setAttribute('viewBox', '0 0 400 ' + (r * s + 8).toFixed(0)); svg.innerHTML = g;\n    rw.textContent = r; list.innerHTML = found.length ? found.slice().sort((a, b) => a - b).map(k => '<b>' + k + ' × ' + n / k + '</b>').join(' &nbsp; ') : '–';\n  }\n  function fresh() { let m; do m = NS[rnd(0, NS.length - 1)]; while (m === n); n = m; r = 1; found = []; goal.innerHTML = L.goal(n); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  const say = (c, h) => { out.className = 'g4-out' + c; out.innerHTML = h; };\n  root.addEventListener('click', e => {\n    const k = (e.target.closest('button') || { dataset: {} }).dataset.k; if (!k) return;\n    if (k === 'new') return fresh();\n    if (k === 'less' || k === 'more') { r = Math.max(1, Math.min(8, r + (k === 'more' ? 1 : -1))); draw(); return; }\n    if (k === 'save') {\n      if (n % r) return say(' bad', L.left(n, r, Math.floor(n / r), n % r));\n      const a = Math.min(r, n / r);\n      if (found.includes(a)) return say('', r > n / r ? L.turned(r, n / r) : L.again);\n      found.push(a); draw(); return say(' good', L.saved(r, n / r, n));\n    }\n    if (k === 'check') {\n      const p = pairs(), miss = p.length - found.length;\n      if (miss) return say(' bad', L.miss(miss));\n      const f = [...new Set(p.concat(p.map(x => n / x)))].sort((a, b) => a - b);\n      say(' good', L.all(n, f.join('; '), f.length));\n    }\n  });\n  fresh();\n})(__rev({\"goal\":{\"__fn\":\"n => 'Arrange <b class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + n + '</b> tiles in equal rows.'\"},\"ask\":\"Start with 1 row and save it. Then try 2 rows, 3 rows, … When you have every pair, tap Check.\",\"left\":{\"__fn\":\"(n, r, k, m) => n + ' ÷ ' + r + ' = ' + k + ' remainder ' + m + '. The rows are not equal, so ' + r + ' is not a factor of ' + n + '.'\"},\"again\":\"You already have this pair. Change the number of rows.\",\"turned\":{\"__fn\":\"(r, c) => r + ' × ' + c + ' is the same pair as ' + c + ' × ' + r + ', only turned around.'\"},\"saved\":{\"__fn\":\"(r, c, n) => 'Yes: ' + r + ' × ' + c + ' = ' + n + ', so ' + r + ' and ' + c + ' are factors of ' + n + '.'\"},\"miss\":{\"__fn\":\"k => k === 1 ? 'One pair is still missing.' : k + ' pairs are still missing.'\"},\"all\":{\"__fn\":\"(n, f, c) => 'You found them all! The ' + c + ' factors of ' + n + ' are <b>' + f + '</b>.'\"}}), document.getElementById('g6-s104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A number has a fixed list of factors, and the biggest factor is the number itself. The list of multiples never ends.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "This picture shows one factor pair of 28. Which numbers are in the pair?<svg viewBox=\"0 0 174 102\" style=\"display:block;width:100%;max-width:182px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "options": [
      "3 and 9",
      "4 and 7",
      "1 and 28",
      "2 and 14"
     ],
     "answer": 1,
     "topic": "Multiples and factors"
    },
    {
     "type": "mc",
     "text": "Which number is a multiple of 15?",
     "options": [
      "105",
      "5",
      "55",
      "85"
     ],
     "answer": 0,
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "Write all the factors of 18 from smallest to biggest, with ; between them.",
     "answer": "1; 2; 3; 6; 9; 18",
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "How many factors does 36 have?",
     "answer": "9",
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "What is the smallest number that is a multiple of 6 and also a multiple of 8?",
     "answer": "24",
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "What is the biggest number that is a factor of 24 and also a factor of 36?",
     "answer": "12",
     "topic": "Multiples and factors"
    },
    {
     "type": "mc",
     "text": "Which number is NOT a factor of 120?",
     "options": [
      "15",
      "24",
      "8",
      "9"
     ],
     "answer": 3,
     "topic": "Multiples and factors"
    },
    {
     "type": "input",
     "text": "A red light flashes every 4 seconds and a blue light flashes every 10 seconds. They flash together now. After how many seconds will they flash together again?",
     "answer": "20",
     "topic": "Multiples and factors"
    }
   ]
  },
  {
   "id": 105,
   "chapter": 1,
   "name": "Prime numbers",
   "fullName": "Prime numbers and prime factors",
   "lesson": {
    "heading": "Prime numbers and prime factors",
    "sub": "Chapter 1 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/rocket.webp\" srcset=\"/assets/stickers/rocket@2x.webp 2x\" alt=\"\"><p>You can pack 7 tiles in only one kind of rectangle: 1 row of 7. Numbers like this are called <strong>prime numbers</strong>. They are the building blocks of all whole numbers.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Prime or composite?</div><p>A <strong>prime number</strong> has exactly <strong>two</strong> factors: 1 and itself. 2; 3; 5 and 7 are prime.<br>A <strong>composite number</strong> has more than two factors. 4; 6; 8 and 9 are composite.<br>The number <strong>1</strong> has only one factor, so it is not prime and not composite.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Write 60 as a product of prime factors</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Split 60 into any two factors: <span class=\"math\">60 = 6 × 10</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Split again until every factor is prime: <span class=\"math\">6 = 2 × 3</span> and <span class=\"math\">10 = 2 × 5</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So <span class=\"math\">60 = 2 × 2 × 3 × 5</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The prime factors of 60 are 2, 3 and 5.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Is it prime? Test 77 and 71</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Divide by the small prime numbers: 2, 3, 5 and 7. For numbers up to 100 you need no others.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>77: 2, 3 and 5 leave a remainder, but <span class=\"math\">77 ÷ 7 = 11</span>. So 77 = 7 × 11 and it is <strong>not prime</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>71: 2, 3, 5 and 7 all leave a remainder. So 71 is <strong>prime</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A factor tree for 42</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 220 150\" style=\"display:block;width:100%;max-width:240px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M110 30 70 58M110 30 150 58M150 82 115 112M150 82 185 112\" fill=\"none\"/></g><g font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"110\" y=\"24\">42</text><text x=\"66\" y=\"78\">2</text><text x=\"152\" y=\"78\">21</text><text x=\"110\" y=\"134\">3</text><text x=\"190\" y=\"134\">7</text></g></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Split 42 into two factors: <span class=\"math\">2 × 21</span>. The 2 is prime, so that branch stops.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Split 21: <span class=\"math\">3 × 7</span>. Both are prime, so the tree is finished.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The ends of the branches are the prime factors: <span class=\"math\">42 = 2 × 3 × 7</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s105\"><h4>🎮 Prime Sieve</h4><p class=\"how\">Tap the smallest number that is not crossed out yet. Its multiples are then crossed out. Four taps will show you all the primes to 100!</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 400\" style=\"max-width:440px\" role=\"group\" aria-label=\"1–100\"></svg></div><div data-k=\"quiz\" style=\"margin:8px 0\"><div class=\"g4-row\" style=\"align-items:center\"><span class=\"g4-big\" data-k=\"qn\" style=\"font-size:34px\"></span><button class=\"g4-btn\" data-v=\"p\">Prime</button><button class=\"g4-btn\" data-v=\"c\">Composite</button><button class=\"g4-btn ghost\" data-k=\"again\">Next number</button></div></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), quiz = q(root, 'quiz'), qn = q(root, 'qn');\n  let cut = new Map(), primes = [], done = false, ask = 0, answered = false;\n  const COL = { 2: '#38bdf8', 3: '#f59e0b', 5: '#22c55e', 7: '#c084fc' };\n  function draw() {\n    let g = '';\n    for (let n = 1; n <= 100; n++) {\n      const x = ((n - 1) % 10) * 40, y = Math.floor((n - 1) / 10) * 40, c = cut.get(n), p = primes.includes(n);\n      g += '<g data-n=\"' + n + '\" style=\"cursor:pointer\"><rect x=\"' + (x + 1.5) + '\" y=\"' + (y + 1.5) + '\" width=\"37\" height=\"37\" rx=\"6\" fill=\"' + (p ? '#9ed43c' : 'rgba(148,163,184,.14)') + '\" stroke=\"' + (c ? COL[c] || '#64748b' : 'rgba(226,232,240,.4)') + '\" stroke-width=\"1.5\"/><text x=\"' + (x + 20) + '\" y=\"' + (y + 27) + '\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"' + (p ? '#10220a' : c !== undefined ? '#8fa0b7' : '#fff') + '\">' + n + '</text>' +\n        (c !== undefined ? '<line x1=\"' + (x + 6) + '\" y1=\"' + (y + 34) + '\" x2=\"' + (x + 34) + '\" y2=\"' + (y + 6) + '\" stroke=\"' + (COL[c] || '#94a3b8') + '\" stroke-width=\"3\" opacity=\".8\"/>' : '') + '</g>';\n    }\n    svg.innerHTML = g;\n  }\n  function next() { let n = 2; while (cut.has(n) || primes.includes(n)) n++; return n; }\n  function newQuiz() { ask = rnd(2, 100); if (Math.random() < 0.45) { const ps = [...primes]; ask = ps[rnd(0, ps.length - 1)]; } answered = false; qn.textContent = ask; }\n  function fresh() { cut = new Map([[1, 0]]); primes = []; done = false; quiz.style.display = 'none'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  const isP = n => { if (n < 2) return 0; for (let k = 2; k * k <= n; k++) if (n % k === 0) return k; return 1; };\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button');\n    if (b) {\n      if (b.dataset.k === 'new') return fresh();\n      if (b.dataset.k === 'again') { newQuiz(); out.className = 'g4-out'; out.innerHTML = L.quiz; return; }\n      if (!b.dataset.v || answered) return;\n      const k = isP(ask), ok = (k === 1) === (b.dataset.v === 'p'); answered = true;\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + (k === 1 ? L.isPrime(ask) : L.isComp(ask, k, ask / k)); return;\n    }\n    const t = e.target.closest('[data-n]'); if (!t || done) return;\n    const n = +t.dataset.n, want = next();\n    if (n === 1) { out.className = 'g4-out bad'; out.innerHTML = L.one; return; }\n    if (n !== want) { out.className = 'g4-out bad'; out.innerHTML = primes.includes(n) ? L.had(n) : cut.has(n) ? L.crossed(n, cut.get(n)) : L.smaller(n); return; }\n    primes.push(n); let c = 0;\n    for (let m = n * 2; m <= 100; m += n) if (!cut.has(m)) { cut.set(m, n); c++; }\n    out.className = 'g4-out good'; out.innerHTML = L.hit(n, c);\n    if (n === 7) {\n      for (let m = 11; m <= 100; m++) if (!cut.has(m)) primes.push(m);\n      done = true; out.innerHTML += ' ' + L.done(primes.length); quiz.style.display = ''; newQuiz();\n    }\n    draw();\n  });\n  fresh();\n})(__rev({\"ask\":\"1 is already crossed out: it has only one factor. Now tap the first prime number.\",\"one\":\"1 is not a prime number. It has only one factor.\",\"had\":{\"__fn\":\"n => n + ' is already marked as prime.'\"},\"crossed\":{\"__fn\":\"(n, p) => n + ' is crossed out, because it is a multiple of ' + p + '.'\"},\"smaller\":{\"__fn\":\"n => 'Not ' + n + ' yet. Find the <b>smallest</b> number that is not crossed out and not green.'\"},\"hit\":{\"__fn\":\"(n, c) => '<b>' + n + '</b> is prime. ' + c + ' new multiples of ' + n + ' are crossed out.'\"},\"done\":{\"__fn\":\"c => 'The numbers that are left are all prime: there are <b>' + c + '</b> primes up to 100. Now try the quiz under the grid.'\"},\"quiz\":\"Prime or composite?\",\"yes\":\"Correct!\",\"no\":\"Not quite.\",\"isPrime\":{\"__fn\":\"n => n + ' is prime: its only factors are 1 and ' + n + '.'\"},\"isComp\":{\"__fn\":\"(n, a, b) => n + ' is composite: ' + a + ' × ' + b + ' = ' + n + '.'\"}}), document.getElementById('g6-s105')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>2 is the only even prime number. Every other even number also has 2 as a factor.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "How many factors does a prime number have?",
     "options": [
      "exactly three",
      "more than three",
      "exactly one",
      "exactly two"
     ],
     "answer": 3,
     "topic": "Prime numbers"
    },
    {
     "type": "mc",
     "text": "Which of these is a prime number?",
     "options": [
      "51",
      "57",
      "53",
      "91"
     ],
     "answer": 2,
     "topic": "Prime numbers"
    },
    {
     "type": "input",
     "text": "Write the prime numbers between 20 and 30, from smallest to biggest, with ; between them.",
     "answer": "23; 29",
     "topic": "Prime numbers"
    },
    {
     "type": "input",
     "text": "The factor tree splits 30 into prime factors. Which number must replace the question mark?<svg viewBox=\"0 0 220 150\" style=\"display:block;width:100%;max-width:240px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M110 30 70 58M110 30 150 58M150 82 115 112M150 82 185 112\" fill=\"none\"/></g><g font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"110\" y=\"24\">30</text><text x=\"66\" y=\"78\">2</text><text x=\"152\" y=\"78\">15</text><text x=\"110\" y=\"134\">3</text><text x=\"190\" y=\"134\">?</text></g></svg>",
     "answer": "5",
     "topic": "Prime numbers"
    },
    {
     "type": "input",
     "text": "Write 42 as a product of prime factors, from smallest to biggest. Use ×.",
     "answer": "2 × 3 × 7",
     "topic": "Prime numbers"
    },
    {
     "type": "mc",
     "text": "Which product shows 72 in prime factors?",
     "options": [
      "2 × 2 × 3 × 3",
      "2 × 2 × 2 × 3 × 3",
      "8 × 9",
      "2 × 4 × 9"
     ],
     "answer": 1,
     "topic": "Prime numbers"
    },
    {
     "type": "input",
     "text": "What is the biggest prime number smaller than 100?",
     "answer": "97",
     "topic": "Prime numbers"
    },
    {
     "type": "input",
     "text": "Two prime numbers add up to 30. Their product is 221. What is the smaller prime number?",
     "answer": "13",
     "topic": "Prime numbers"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 1,
  "chapterName": "Whole Numbers",
  "topics": [
   {
    "name": "Place value to 9 digits",
    "questions": [
     {
      "num": "1",
      "text": "Write the value of the underlined digit.",
      "parts": [
       {
        "label": "a)",
        "text": "<u>5</u>6 203 418",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "9<u>4</u>1 800 006",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "7 <u>3</u>25 190",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Write in expanded notation.",
      "parts": [
       {
        "label": "a)",
        "text": "6 203 090",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "410 050 700",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Write as a number.",
      "parts": [
       {
        "label": "a)",
        "text": "72 million, 5 thousand and 9",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "three hundred and six million, forty thousand",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "Use each of the digits 5, 0, 3, 8, 1, 6 and 2 once.",
      "parts": [
       {
        "label": "a)",
        "text": "Make the biggest possible number.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Make the smallest possible 7-digit number. It may not start with 0.",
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
      "num": "5",
      "text": "Fill in &lt;, &gt; or =.",
      "parts": [
       {
        "label": "a)",
        "text": "784 109 □ 785 190",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "12 050 600 □ 12 005 600",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "3 000 000 + 40 000 □ 3 040 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Arrange from biggest to smallest.",
      "parts": [
       {
        "label": "a)",
        "text": "705 082; 750 802; 705 820; 750 208",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "23 410 000; 2 341 000; 23 140 000; 24 310 000",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Write the number that is halfway between the two numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "640 000 and 650 000",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "3 200 000 and 3 400 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Fill in the missing numbers.",
      "parts": [
       {
        "label": "",
        "text": "8 700 000; 8 800 000; …; …; 9 100 000",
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
      "num": "9",
      "text": "Round 5 637 284 off to the nearest",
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
      "num": "10",
      "text": "Round 899 996 off to the nearest",
      "parts": [
       {
        "label": "a)",
        "text": "10",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "5",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "A number rounds off to 60 000 (nearest 1 000).",
      "parts": [
       {
        "label": "a)",
        "text": "What is the smallest whole number it can be?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What is the biggest whole number it can be?",
        "marks": 1
       }
      ]
     },
     {
      "num": "12",
      "text": "A farm picks 128 460 apples in March and 94 730 apples in April. Round both numbers to the nearest 1 000 and estimate the total.",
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
    "name": "Multiples and factors",
    "questions": [
     {
      "num": "13",
      "text": "Write all the factors of each number.",
      "parts": [
       {
        "label": "a)",
        "text": "28",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "45",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "100",
        "marks": 3
       }
      ]
     },
     {
      "num": "14",
      "text": "Write the first five multiples of each number.",
      "parts": [
       {
        "label": "a)",
        "text": "9",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "25",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "125",
        "marks": 1
       }
      ]
     },
     {
      "num": "15",
      "text": "Find the number.",
      "parts": [
       {
        "label": "a)",
        "text": "the smallest number that is a multiple of 4 and of 6",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "the biggest number that is a factor of 30 and of 45",
        "marks": 2
       }
      ]
     },
     {
      "num": "16",
      "text": "A teacher puts 48 learners in equal groups. Each group must have more than 5 and fewer than 13 learners. Write all the possible group sizes.",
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
    "name": "Prime numbers",
    "questions": [
     {
      "num": "17",
      "text": "Write all the prime numbers",
      "parts": [
       {
        "label": "a)",
        "text": "smaller than 20",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "between 40 and 60",
        "marks": 2
       }
      ]
     },
     {
      "num": "18",
      "text": "Write each number as a product of prime factors.",
      "parts": [
       {
        "label": "a)",
        "text": "20",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "54",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "98",
        "marks": 2
       }
      ]
     },
     {
      "num": "19",
      "text": "Explain why",
      "parts": [
       {
        "label": "a)",
        "text": "1 is not a prime number.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "87 is not a prime number.",
        "marks": 1
       }
      ]
     },
     {
      "num": "20",
      "text": "Write each number as the sum of two prime numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "12",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "18",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "24",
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
    "name": "Place value to 9 digits",
    "answers": [
     {
      "num": "Q1a",
      "ans": "50 000 000",
      "note": "ten millions place"
     },
     {
      "num": "Q1b",
      "ans": "40 000 000",
      "note": "ten millions place"
     },
     {
      "num": "Q1c",
      "ans": "300 000",
      "note": "hundred thousands place"
     },
     {
      "num": "Q2a",
      "ans": "6 000 000 + 200 000 + 3 000 + 90",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "400 000 000 + 10 000 000 + 50 000 + 700",
      "note": ""
     },
     {
      "num": "Q3a",
      "ans": "72 005 009",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "306 040 000",
      "note": ""
     },
     {
      "num": "Q4a",
      "ans": "8 653 210",
      "note": "digits from biggest to smallest"
     },
     {
      "num": "Q4b",
      "ans": "1 023 568",
      "note": "start with 1, then 0"
     }
    ]
   },
   {
    "name": "Compare and order",
    "answers": [
     {
      "num": "Q5a",
      "ans": "&lt;",
      "note": "thousands: 4 and 5"
     },
     {
      "num": "Q5b",
      "ans": "&gt;",
      "note": "ten thousands: 5 and 0"
     },
     {
      "num": "Q5c",
      "ans": "=",
      "note": ""
     },
     {
      "num": "Q6a",
      "ans": "750 802; 750 208; 705 820; 705 082",
      "note": ""
     },
     {
      "num": "Q6b",
      "ans": "24 310 000; 23 410 000; 23 140 000; 2 341 000",
      "note": ""
     },
     {
      "num": "Q7a",
      "ans": "645 000",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "3 300 000",
      "note": ""
     },
     {
      "num": "Q8",
      "ans": "8 900 000; 9 000 000",
      "note": "+100 000 each time"
     }
    ]
   },
   {
    "name": "Rounding off",
    "answers": [
     {
      "num": "Q9a",
      "ans": "5 637 285",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "5 637 280",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "5 637 300",
      "note": ""
     },
     {
      "num": "Q9d",
      "ans": "5 637 000",
      "note": ""
     },
     {
      "num": "Q10a",
      "ans": "900 000",
      "note": ""
     },
     {
      "num": "Q10b",
      "ans": "899 995",
      "note": "899 996 is 1 from 899 995"
     },
     {
      "num": "Q11a",
      "ans": "59 500",
      "note": ""
     },
     {
      "num": "Q11b",
      "ans": "60 499",
      "note": ""
     },
     {
      "num": "Q12",
      "ans": "223 000",
      "note": "apples: 128 000 + 95 000 = 223 000"
     }
    ]
   },
   {
    "name": "Multiples and factors",
    "answers": [
     {
      "num": "Q13a",
      "ans": "1; 2; 4; 7; 14; 28",
      "note": ""
     },
     {
      "num": "Q13b",
      "ans": "1; 3; 5; 9; 15; 45",
      "note": ""
     },
     {
      "num": "Q13c",
      "ans": "1; 2; 4; 5; 10; 20; 25; 50; 100",
      "note": ""
     },
     {
      "num": "Q14a",
      "ans": "9; 18; 27; 36; 45",
      "note": ""
     },
     {
      "num": "Q14b",
      "ans": "25; 50; 75; 100; 125",
      "note": ""
     },
     {
      "num": "Q14c",
      "ans": "125; 250; 375; 500; 625",
      "note": ""
     },
     {
      "num": "Q15a",
      "ans": "12",
      "note": ""
     },
     {
      "num": "Q15b",
      "ans": "15",
      "note": ""
     },
     {
      "num": "Q16",
      "ans": "6; 8; 12",
      "note": "factors of 48 between 5 and 13"
     }
    ]
   },
   {
    "name": "Prime numbers",
    "answers": [
     {
      "num": "Q17a",
      "ans": "2; 3; 5; 7; 11; 13; 17; 19",
      "note": ""
     },
     {
      "num": "Q17b",
      "ans": "41; 43; 47; 53; 59",
      "note": ""
     },
     {
      "num": "Q18a",
      "ans": "2 × 2 × 5",
      "note": ""
     },
     {
      "num": "Q18b",
      "ans": "2 × 3 × 3 × 3",
      "note": ""
     },
     {
      "num": "Q18c",
      "ans": "2 × 7 × 7",
      "note": ""
     },
     {
      "num": "Q19a",
      "ans": "1 has only one factor. A prime number has exactly two.",
      "note": ""
     },
     {
      "num": "Q19b",
      "ans": "3 × 29 = 87",
      "note": "87 has more than two factors."
     },
     {
      "num": "Q20a",
      "ans": "5 + 7",
      "note": ""
     },
     {
      "num": "Q20b",
      "ans": "5 + 13",
      "note": "or 7 + 11"
     },
     {
      "num": "Q20c",
      "ans": "5 + 19",
      "note": "or 7 + 17 or 11 + 13"
     }
    ]
   }
  ]
 }
});
