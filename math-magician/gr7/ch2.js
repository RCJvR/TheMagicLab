// Math Magician — Grade 7, Chapter 2 (Multiples, Factors and Primes)
// Generated from one bilingual source (scripts/math-gr7/gen_ch2.js); edit both languages there.
MathMagician.registerChapter(2, {
 "topics": [
  {
   "id": 201,
   "chapter": 2,
   "name": "Multiples and the LCM",
   "fullName": "Multiples and the lowest common multiple (LCM)",
   "lesson": {
    "heading": "Multiples and the lowest common multiple (LCM)",
    "sub": "Chapter 2 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/frog.webp\" srcset=\"/assets/stickers/frog@2x.webp 2x\" alt=\"\"><p>One taxi leaves every 12 minutes and another every 18 minutes. They leave together at 07:00. When will they leave together again? This is a question about <strong>multiples</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Multiples</div><p>Multiply a number by 1, 2, 3, 4 … and you get its <strong>multiples</strong>.<br>Multiples of 12: 12; 24; <strong>36</strong>; 48; 60; <strong>72</strong>; …<br>Multiples of 18: 18; <strong>36</strong>; 54; <strong>72</strong>; …<br>36 and 72 are <strong>common multiples</strong>. The smallest one is the <strong>lowest common multiple</strong>: LCM = 36.<br>The taxis leave together again after 36 minutes, at 07:36.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A quick way</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Find the LCM of 8 and 20.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>List only the multiples of the bigger number: 20; 40; 60; …</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Does 8 go into 20? No. Does 8 go into 40? Yes: 5 × 8 = 40</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>LCM = 40</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two special cases</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>6 and 18: 18 is already a multiple of 6, so the LCM is 18.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>6 and 7 have no common factor except 1, so the LCM is 6 × 7 = 42.</span></div></div><div class=\"g4-sim\" id=\"g7-s201\"><h4>🎮 Two Frogs</h4><p class=\"how\">Let the frogs jump until they sit on the same number for the first time.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 162\" role=\"img\" aria-label=\"number lines\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn\" data-j=\"1\"></button><button class=\"g4-btn\" data-j=\"2\"></button></div><p data-k=\"l1\" style=\"font-size:17px;margin:4px 0\"></p><p data-k=\"l2\" style=\"font-size:17px;margin:4px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const svg = q(root, 'svg'), out = q(root, 'out'), l1 = q(root, 'l1'), l2 = q(root, 'l2'); let a = 4, b = 6, i = 0, j = 0, m = 12, last = '';\n  const gcd = (x, y) => y ? gcd(y, x % y) : x;\n  function row(y, s, n, col) {\n    const X = v => 20 + v / (m * 1.15) * 360; let g = '<line x1=\"16\" y1=\"' + y + '\" x2=\"390\" y2=\"' + y + '\" stroke=\"#e2e8f0\" stroke-width=\"2.5\"/>';\n    for (let k = 0; k <= n; k++) { const x = X(k * s), p = X((k - 1) * s); if (k) g += '<path d=\"M' + p.toFixed(1) + ' ' + y + ' Q' + ((p + x) / 2).toFixed(1) + ' ' + (y - 44) + ' ' + x.toFixed(1) + ' ' + y + '\" fill=\"none\" stroke=\"' + col + '\" stroke-width=\"2.5\"/>'; g += '<circle cx=\"' + x.toFixed(1) + '\" cy=\"' + y + '\" r=\"' + (k === n ? 8 : 4) + '\" fill=\"' + col + '\"/>'; if (k === n) g += '<text x=\"' + x.toFixed(1) + '\" y=\"' + (y + 25) + '\" font-size=\"18\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#fff\">' + k * s + '</text>'; }\n    return g;\n  }\n  function draw() {\n    svg.innerHTML = row(48, a, i, '#f59e0b') + row(128, b, j, '#38bdf8'); const list = (s, n) => Array.from({ length: n }, (_, k) => (k + 1) * s).join('; ') || '…'; l1.innerHTML = L.mul(a) + ' ' + list(a, i); l2.innerHTML = L.mul(b) + ' ' + list(b, j);\n    if (i && i * a === j * b) { out.className = 'g4-out good'; out.innerHTML = i * a === m ? L.good(m, a, b) : L.later(i * a, m); } else { out.className = 'g4-out'; out.innerHTML = !i && !j ? L.ask : L.next(i * a < j * b ? 0 : 1); }\n  }\n  function fresh() { do { a = rnd(3, 12); b = rnd(4, 15); m = a * b / gcd(a, b); } while (a >= b || m > 90 || a + '-' + b === last || m === b && rnd(0, 2)); last = a + '-' + b; i = j = 0; root.querySelector('[data-j=\"1\"]').textContent = L.jump(0, a); root.querySelector('[data-j=\"2\"]').textContent = L.jump(1, b); draw(); }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.j === '1' && i * a < m) i++; else if (t.dataset.j === '2' && j * b < m) j++; else if (t.dataset.j && !(i * a === m && j * b === m)) { out.className = 'g4-out bad'; out.innerHTML = L.wait; return; } draw();\n  });\n  fresh();\n})(__rev({\"jump\":{\"__fn\":\"(i, n) => (i ? 'Blue' : 'Orange') + ' jumps ' + n\"},\"mul\":{\"__fn\":\"n => 'Multiples of ' + n + ':'\"},\"ask\":\"Tap a frog to let it jump.\",\"next\":{\"__fn\":\"i => 'The ' + (i ? 'blue' : 'orange') + ' frog is behind. Let it jump.'\"},\"wait\":\"This frog is already at the meeting place. Let the other one jump.\",\"later\":{\"__fn\":\"() => ''\"},\"good\":{\"__fn\":\"(m, a, b) => 'They meet at ' + m + '! The LCM of ' + a + ' and ' + b + ' is ' + m + '.'\"}}), document.getElementById('g7-s201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>You need the LCM later when you add fractions: the LCM of the denominators is the best common denominator.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which number is a multiple of 14?",
     "options": [
      "56",
      "64",
      "100",
      "7"
     ],
     "answer": 0,
     "topic": "Multiples and the LCM"
    },
    {
     "type": "input",
     "text": "What is the 8th multiple of 25?",
     "answer": "200",
     "topic": "Multiples and the LCM"
    },
    {
     "type": "input",
     "text": "Find the LCM of 6 and 8.",
     "answer": "24",
     "topic": "Multiples and the LCM"
    },
    {
     "type": "mc",
     "text": "Find the LCM of 15 and 45.",
     "options": [
      "60",
      "675",
      "15",
      "45"
     ],
     "answer": 3,
     "topic": "Multiples and the LCM"
    },
    {
     "type": "input",
     "text": "Find the LCM of 4, 6 and 10.",
     "answer": "60",
     "topic": "Multiples and the LCM"
    },
    {
     "type": "input",
     "text": "Two lights flash together. One flashes every 20 seconds and the other every 25 seconds. After how many seconds do they flash together again?",
     "answer": "100",
     "topic": "Multiples and the LCM"
    },
    {
     "type": "input",
     "text": "How many multiples of 9 are there from 1 to 100?",
     "answer": "11",
     "topic": "Multiples and the LCM"
    },
    {
     "type": "input",
     "text": "Rolls come in packs of 8 and sausages in packs of 6. Nothing may be left over. What is the smallest number of packs of rolls you must buy?",
     "answer": "3",
     "topic": "Multiples and the LCM"
    }
   ]
  },
  {
   "id": 202,
   "chapter": 2,
   "name": "Factors and prime numbers",
   "fullName": "Factors, prime numbers and composite numbers",
   "lesson": {
    "heading": "Factors, prime numbers and composite numbers",
    "sub": "Chapter 2 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/chocolate.webp\" srcset=\"/assets/stickers/chocolate@2x.webp 2x\" alt=\"\"><p>You can break 24 blocks of chocolate into equal rows in many ways: 1 × 24, 2 × 12, 3 × 8 or 4 × 6. With 23 blocks there is only one way: one long row. Numbers like 23 are special.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Factors</div><p>A <strong>factor</strong> goes into a number with no remainder. Factors come in pairs.<br>24 = 1 × 24 = 2 × 12 = 3 × 8 = 4 × 6<br>Factors of 24: 1; 2; 3; 4; 6; 8; 12; 24</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Prime or composite?</div><p>A <strong>prime number</strong> has exactly two factors: 1 and itself.<br>A <strong>composite number</strong> has more than two factors.<br><strong>1</strong> has only one factor, so it is neither. <strong>2</strong> is the only even prime number.<br>Primes up to 50: 2; 3; 5; 7; 11; 13; 17; 19; 23; 29; 31; 37; 41; 43; 47</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Quick tests for factors</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2 is a factor if the number is even: 138 ends in 8, so yes.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3 is a factor if the digits add up to a multiple of 3: for 138, 1 + 3 + 8 = 12, so yes.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>5 is a factor if the number ends in 0 or 5: 138 does not, so no.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Is 91 a prime number?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Try the primes in order: 2, 3, 5, 7 …</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>91 is not even, 9 + 1 = 10 is not a multiple of 3, and it does not end in 0 or 5.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>7 × 13 = 91, so 91 is composite.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>You only have to test primes whose square is not more than the number. 11 × 11 = 121 is already too big.</span></div></div><div class=\"g4-sim\" id=\"g7-s202\"><h4>🎮 Factor Hunt</h4><p class=\"how\">Tap every factor of the big number. Then press Check.</p><div class=\"g4-big\" data-k=\"big\" style=\"font-size:40px\"></div><div class=\"g4-row\" data-k=\"pool\"></div><div data-k=\"pairs\" style=\"font-size:17px;min-height:28px;line-height:1.7\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const big = q(root, 'big'), pool = q(root, 'pool'), pairs = q(root, 'pairs'), out = q(root, 'out'); let n = 24, F = [], got = new Set(), last = 0;\n  const fac = v => { const r = []; for (let i = 1; i <= v; i++) if (v % i === 0) r.push(i); return r; };\n  function fresh() {\n    do n = [18, 20, 23, 24, 28, 29, 30, 36, 37, 40, 42, 45, 47, 48, 49, 54, 60, 64, 72][rnd(0, 18)]; while (n === last); last = n; F = fac(n); got = new Set(); big.textContent = n; pairs.innerHTML = '';\n    const set = new Set(F); let k = 2; while (set.size < Math.max(12, F.length + 4)) { if (k < n) set.add(k); k++; if (k >= n) break; }\n    pool.innerHTML = [...set].sort((a, b) => a - b).map(v => '<button class=\"g4-btn\" data-n=\"' + v + '\" aria-pressed=\"false\" style=\"min-width:56px\">' + v + '</button>').join(''); out.className = 'g4-out'; out.innerHTML = L.ask(n);\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.k === 'check') { const left = F.length - got.size; out.className = 'g4-out ' + (left ? 'bad' : 'good'); out.innerHTML = left ? L.more(left) : L.good(n, F.length); return; }\n    const v = +t.dataset.n; if (!v || got.has(v)) return;\n    if (n % v) { out.className = 'g4-out bad'; out.innerHTML = L.bad(n, v, Math.floor(n / v), n % v); return; }\n    got.add(v); t.setAttribute('aria-pressed', 'true'); out.className = 'g4-out'; out.innerHTML = v * v === n ? L.self(v, n) : got.has(n / v) ? L.pair(v, n / v, n) : L.find(v, n);\n    pairs.innerHTML = F.filter(x => x * x <= n && got.has(x) && got.has(n / x)).map(x => '<span style=\"white-space:nowrap\">' + x + ' × ' + n / x + ' = ' + n + '</span>').join('; ');\n  });\n  fresh();\n})(__rev({\"ask\":{\"__fn\":\"n => 'Which numbers go into ' + n + ' with no remainder?'\"},\"bad\":{\"__fn\":\"(n, v, a, r) => v + ' is not a factor: ' + n + ' ÷ ' + v + ' = ' + a + ' remainder ' + r + '.'\"},\"find\":{\"__fn\":\"(v, n) => v + ' is a factor. Now find its partner: ' + v + ' × ? = ' + n\"},\"pair\":{\"__fn\":\"(a, b, n) => 'A pair! ' + a + ' × ' + b + ' = ' + n\"},\"self\":{\"__fn\":\"(v, n) => v + ' × ' + v + ' = ' + n + '. This factor is its own partner.'\"},\"more\":{\"__fn\":\"k => k === 1 ? 'There is still 1 factor to find.' : 'There are still ' + k + ' factors to find.'\"},\"good\":{\"__fn\":\"(n, k) => 'You found all ' + k + ' factors. ' + n + ' is ' + (k === 2 ? 'a prime number.' : 'a composite number.')\"}}), document.getElementById('g7-s202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Do not mix them up: factors are small and there are only a few. Multiples are big and go on forever.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which number is prime?",
     "options": [
      "1",
      "27",
      "29",
      "51"
     ],
     "answer": 2,
     "topic": "Factors and prime numbers"
    },
    {
     "type": "input",
     "text": "How many factors does 20 have?",
     "answer": "6",
     "topic": "Factors and prime numbers"
    },
    {
     "type": "mc",
     "text": "Which number is a factor of 345?",
     "options": [
      "4",
      "5",
      "2",
      "10"
     ],
     "answer": 1,
     "topic": "Factors and prime numbers"
    },
    {
     "type": "input",
     "text": "Find the missing factor: 7 × □ = 154",
     "answer": "22",
     "topic": "Factors and prime numbers"
    },
    {
     "type": "input",
     "text": "What is the biggest prime number smaller than 60?",
     "answer": "59",
     "topic": "Factors and prime numbers"
    },
    {
     "type": "mc",
     "text": "Why is 87 not a prime number?",
     "options": [
      "It is odd.",
      "3 is a factor of 87.",
      "7 is a factor of 87.",
      "It is bigger than 50."
     ],
     "answer": 1,
     "topic": "Factors and prime numbers"
    },
    {
     "type": "input",
     "text": "Two prime numbers add up to 25. What is the bigger one?",
     "answer": "23",
     "topic": "Factors and prime numbers"
    },
    {
     "type": "input",
     "text": "48 chairs must stand in equal rows. There must be more than 3 rows and more than 3 chairs in a row. In how many ways can you do it? (4 rows of 12 and 12 rows of 4 are two ways.)",
     "answer": "4",
     "topic": "Factors and prime numbers"
    }
   ]
  },
  {
   "id": 203,
   "chapter": 2,
   "name": "Prime factors",
   "fullName": "Writing a number as a product of prime factors",
   "lesson": {
    "heading": "Writing a number as a product of prime factors",
    "sub": "Chapter 2 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tree.webp\" srcset=\"/assets/stickers/tree@2x.webp 2x\" alt=\"\"><p>Every composite number is built from prime numbers, just as every word is built from letters. And there is only <strong>one</strong> way to build each number: 60 is always 2 × 2 × 3 × 5.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The prime ladder</div><p>Keep dividing by a prime number until you reach 1. Start with the smallest prime that works.<table style=\"border-collapse:collapse;margin:8px 0;font-size:19px\"><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">2</td><td style=\"padding:2px 12px;text-align:right\">140</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">2</td><td style=\"padding:2px 12px;text-align:right\">70</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">5</td><td style=\"padding:2px 12px;text-align:right\">35</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">7</td><td style=\"padding:2px 12px;text-align:right\">7</td></tr><tr><td style=\"border-right:2.5px solid currentColor\"></td><td style=\"padding:2px 12px;text-align:right\">1</td></tr></table>140 = 2 × 2 × 5 × 7<br>The <strong>prime factors</strong> of 140 are 2, 5 and 7.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A 3-digit number: 378</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:19px\"><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">2</td><td style=\"padding:2px 12px;text-align:right\">378</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">3</td><td style=\"padding:2px 12px;text-align:right\">189</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">3</td><td style=\"padding:2px 12px;text-align:right\">63</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">3</td><td style=\"padding:2px 12px;text-align:right\">21</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">7</td><td style=\"padding:2px 12px;text-align:right\">7</td></tr><tr><td style=\"border-right:2.5px solid currentColor\"></td><td style=\"padding:2px 12px;text-align:right\">1</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>It is even, so start with 2. 378 ÷ 2 = 189</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 + 8 + 9 = 18, so 3 goes into 189. Keep going with 3.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>378 = 2 × 3 × 3 × 3 × 7. The prime factors are 2, 3 and 7.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Factors are not the same as prime factors</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>All the factors of 12: 1; 2; 3; 4; 6; 12</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The prime factors of 12: only 2 and 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>12 as a product of prime factors: 12 = 2 × 2 × 3</span></div></div><div class=\"g4-sim\" id=\"g7-s203\"><h4>🎮 Prime Ladder</h4><p class=\"how\">Choose a prime number to divide by. Climb down until you reach 1.</p><table data-k=\"tb\" style=\"border-collapse:collapse;font-size:22px;margin:6px 0\"></table><div class=\"g4-row\"><button class=\"g4-btn\" data-p=\"2\" style=\"min-width:56px\">÷ 2</button><button class=\"g4-btn\" data-p=\"3\" style=\"min-width:56px\">÷ 3</button><button class=\"g4-btn\" data-p=\"5\" style=\"min-width:56px\">÷ 5</button><button class=\"g4-btn\" data-p=\"7\" style=\"min-width:56px\">÷ 7</button><button class=\"g4-btn\" data-p=\"11\" style=\"min-width:56px\">÷ 11</button><button class=\"g4-btn\" data-p=\"13\" style=\"min-width:56px\">÷ 13</button><button class=\"g4-btn ghost\" data-k=\"back\">Undo</button></div><div class=\"g4-big\" data-k=\"prod\" style=\"font-size:22px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const tb = q(root, 'tb'), out = q(root, 'out'), prod = q(root, 'prod'); let n = 140, cur = 140, P = [], last = 0;\n  function draw() { let c = n, h = ''; P.forEach(p => { h += '<tr><td style=\"border-right:2.5px solid currentColor;padding:3px 12px;color:#f59e0b;font-weight:800;text-align:right\">' + p + '</td><td style=\"padding:3px 12px;text-align:right\">' + c + '</td></tr>'; c /= p; }); h += '<tr><td style=\"border-right:2.5px solid currentColor;padding:3px 12px;text-align:right\">' + (c === 1 ? '' : '?') + '</td><td style=\"padding:3px 12px;font-weight:800;text-align:right\">' + c + '</td></tr>'; tb.innerHTML = h; cur = c; prod.innerHTML = P.length ? n + ' = ' + P.join(' × ') + (c > 1 ? ' × ' + c : '') : '&nbsp;'; }\n  function fresh() { const pr = [2, 2, 2, 3, 3, 5, 7, 11, 13]; do { n = 1; while (n < 60) n *= pr[rnd(0, 8)]; } while (n > 900 || n === last); last = n; P = []; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.k === 'back') { P.pop(); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; return; }\n    const p = +t.dataset.p; if (!p || cur === 1) return;\n    if (cur % p) { out.className = 'g4-out bad'; out.innerHTML = L.bad(cur, p, p === 2 ? 0 : p === 3 ? 1 : p === 5 ? 2 : 3); return; }\n    P.push(p); draw(); out.className = 'g4-out' + (cur === 1 ? ' good' : ''); out.innerHTML = cur === 1 ? L.good(n, [...new Set(P)].sort((a, b) => a - b).join('; ')) : L.next(cur);\n  });\n  fresh();\n})(__rev({\"tests\":[\"it is not even\",\"its digits do not add up to a multiple of 3\",\"it does not end in 0 or 5\",\"there is a remainder\"],\"ask\":\"Which prime number goes into it?\",\"bad\":{\"__fn\":\"function (n, p, i) { return p + ' does not go into ' + n + ': ' + this.tests[i] + '.'; }\"},\"next\":{\"__fn\":\"n => 'Good. Now break up ' + n + '.'\"},\"good\":{\"__fn\":\"(n, p) => 'You reached 1! The prime factors of ' + n + ': ' + p + '.'\"}}), document.getElementById('g7-s203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Check your work: multiply all the primes. You must get back the number you started with.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which is 30 written as a product of prime factors?",
     "options": [
      "2 × 3 × 5",
      "5 × 6",
      "3 × 10",
      "1 × 30"
     ],
     "answer": 0,
     "topic": "Prime factors"
    },
    {
     "type": "input",
     "text": "Which number is 2 × 2 × 3 × 7?",
     "answer": "84",
     "topic": "Prime factors"
    },
    {
     "type": "input",
     "text": "Complete: 90 = 2 × 3 × 3 × □",
     "answer": "5",
     "topic": "Prime factors"
    },
    {
     "type": "input",
     "text": "What is the biggest prime factor of 84?",
     "answer": "7",
     "topic": "Prime factors"
    },
    {
     "type": "mc",
     "text": "Which are the prime factors of 225?",
     "options": [
      "2 and 5",
      "9 and 25",
      "3, 5 and 15",
      "3 and 5"
     ],
     "answer": 3,
     "topic": "Prime factors"
    },
    {
     "type": "input",
     "text": "Write 462 as a product of prime factors. What is its biggest prime factor?",
     "answer": "11",
     "topic": "Prime factors"
    },
    {
     "type": "input",
     "text": "How many different prime factors does 360 have?",
     "answer": "3",
     "topic": "Prime factors"
    },
    {
     "type": "input",
     "text": "What is the smallest number that has 2, 3, 5 and 7 as factors?",
     "answer": "210",
     "topic": "Prime factors"
    }
   ]
  },
  {
   "id": 204,
   "chapter": 2,
   "name": "HCF and LCM",
   "fullName": "HCF and LCM with prime factors",
   "lesson": {
    "heading": "HCF and LCM with prime factors",
    "sub": "Chapter 2 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/orange.webp\" srcset=\"/assets/stickers/orange@2x.webp 2x\" alt=\"\"><p>You have 60 oranges and 84 apples. You want to pack fruit bags that are all exactly the same, with nothing left over. What is the biggest number of bags you can make?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The highest common factor (HCF)</div><p>The HCF is the biggest number that goes into <strong>both</strong> numbers.<br>60 = 2 × 2 × 3 × 5<br>84 = 2 × 2 × 3 × 7<svg viewBox=\"0 0 400 176\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><ellipse cx=\"150\" cy=\"96\" rx=\"118\" ry=\"72\" fill=\"#f59e0b\" fill-opacity=\".2\" stroke=\"currentColor\" stroke-width=\"2.5\"/><ellipse cx=\"250\" cy=\"96\" rx=\"118\" ry=\"72\" fill=\"#38bdf8\" fill-opacity=\".2\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"60\" y=\"20\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">60</text><text x=\"340\" y=\"20\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">84</text><text x=\"82\" y=\"92\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"200\" y=\"66\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"200\" y=\"92\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"200\" y=\"118\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"318\" y=\"92\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">7</text></svg>The prime factors they share are in the middle: HCF = 2 × 2 × 3 = 12.<br>You can make 12 bags, each with 5 oranges and 7 apples.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The LCM from the same picture</div><p>Multiply <strong>everything</strong> in the picture, each number once:<br>LCM = 5 × 2 × 2 × 3 × 7 = 420</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Three numbers: the HCF of 120, 300 and 900</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>120 = 2 × 2 × 2 × 3 × 5</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>300 = 2 × 2 × 3 × 5 × 5</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>900 = 2 × 2 × 3 × 3 × 5 × 5</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>All three have 2 × 2 × 3 × 5, so the HCF is 60.</span></div></div><div class=\"g4-sim\" id=\"g7-s204\"><h4>🎮 Share the Primes</h4><p class=\"how\">The middle holds the prime factors that both numbers have.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const P = [2, 2, 3, 3, 5, 7], pick = k => Array.from({ length: k }, () => P[rnd(0, 5)]).sort((x, y) => x - y), m = s => s.reduce((x, y) => x * y, 1); let a, b, c, t = 0; do { b = pick(rnd(1, 3)); a = pick(rnd(1, 2)); c = pick(rnd(1, 2)); } while ((a.some(x => c.includes(x)) || m(a) * m(b) > 240 || m(c) * m(b) > 240 || m(a) * m(b) * m(c) > 2000 || m(a) === m(c)) && t++ < 500); return { k: m(a) * m(b) + '-' + m(c) * m(b), a, b, c, A: m(a) * m(b), B: m(c) * m(b), w: [m(b) * 100, m(a) * m(b) * m(c) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"venn\":{\"__fn\":\"(A, B, a, b, c, w) => { const col = (x, s) => s.map((t, i) => '<text x=\\\"' + x + '\\\" y=\\\"' + (92 - (s.length - 1) * 13 + i * 26) + '\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + t + '</text>').join(''); return '<svg viewBox=\\\"0 0 400 176\\\" style=\\\"width:100%;max-width:' + (w || 400) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\"><ellipse cx=\\\"150\\\" cy=\\\"96\\\" rx=\\\"118\\\" ry=\\\"72\\\" fill=\\\"#f59e0b\\\" fill-opacity=\\\".2\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/><ellipse cx=\\\"250\\\" cy=\\\"96\\\" rx=\\\"118\\\" ry=\\\"72\\\" fill=\\\"#38bdf8\\\" fill-opacity=\\\".2\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/><text x=\\\"60\\\" y=\\\"20\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + A + '</text><text x=\\\"340\\\" y=\\\"20\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + B + '</text>' + col(82, a) + col(200, b) + col(318, c) + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.venn(d.A, d.B, d.a, d.b, d.c) + L.inp(0, L.f(0, d.A, d.B)) + L.inp(1, L.f(1, d.A, d.B))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? (d.b.length === 1 ? L.f(5, d.b[0]) : L.f(2, d.b.join(' × '))) : L.f(3, [...d.a, ...d.b, ...d.c].join(' × '))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, d.w[0] / 100, d.w[1] / 100)\"},\"ask\":\"Use the prime factors in the picture.\",\"t\":[\"HCF of {0} and {1} =\",\"LCM of {0} and {1} =\",\"For the HCF multiply only the numbers in the middle: {0}.\",\"For the LCM multiply everything once: {0}.\",\"Correct! HCF {0} and LCM {1}.\",\"For the HCF look only at the middle. There is just one number there: {0}.\"]}), document.getElementById('g7-s204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Factor questions are about cutting into equal pieces. Multiple questions are about things that happen again at the same time.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the HCF of 18 and 30?",
     "answer": "6",
     "topic": "HCF and LCM"
    },
    {
     "type": "mc",
     "text": "Two numbers are 2 × 3 × 5 and 2 × 5 × 7. What is their HCF?",
     "options": [
      "210",
      "2",
      "10",
      "21"
     ],
     "answer": 2,
     "topic": "HCF and LCM"
    },
    {
     "type": "input",
     "text": "Two numbers are 2 × 3 × 5 and 2 × 5 × 7. What is their LCM?",
     "answer": "210",
     "topic": "HCF and LCM"
    },
    {
     "type": "input",
     "text": "What is the HCF of 48 and 180?",
     "answer": "12",
     "topic": "HCF and LCM"
    },
    {
     "type": "mc",
     "text": "What is the HCF of 8 and 15?",
     "options": [
      "2",
      "120",
      "1",
      "0"
     ],
     "answer": 2,
     "topic": "HCF and LCM"
    },
    {
     "type": "input",
     "text": "Ropes of 168 cm and 120 cm must be cut into equal pieces, with nothing left over. How long can the pieces be at most (in cm)?",
     "answer": "24",
     "altAnswers": [
      "24 cm"
     ],
     "topic": "HCF and LCM"
    },
    {
     "type": "input",
     "text": "One runner takes 90 seconds for a lap and another takes 72 seconds. They start together. After how many seconds are they together at the start again?",
     "answer": "360",
     "topic": "HCF and LCM"
    },
    {
     "type": "input",
     "text": "The HCF of two numbers is 6 and their LCM is 60. One number is 12. What is the other one?",
     "answer": "30",
     "topic": "HCF and LCM"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 2,
  "chapterName": "Multiples, Factors and Primes",
  "topics": [
   {
    "name": "Multiples and the LCM",
    "questions": [
     {
      "num": "1",
      "text": "Write the first five multiples of:",
      "parts": [
       {
        "label": "a)",
        "text": "13",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "125",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Find the LCM of:",
      "parts": [
       {
        "label": "a)",
        "text": "9 and 12",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "7 and 11",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "16 and 24",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "5, 8 and 10",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Bus A leaves every 15 minutes and Bus B every 40 minutes. Both leave at 06:00. When do they leave together again?",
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
    "name": "Factors and prime numbers",
    "questions": [
     {
      "num": "4",
      "text": "Write down all the factors of:",
      "parts": [
       {
        "label": "a)",
        "text": "36",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "53",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "140",
        "marks": 3
       }
      ]
     },
     {
      "num": "5",
      "text": "Prime, composite or neither?",
      "parts": [
       {
        "label": "a)",
        "text": "1",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "77",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "97",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Write down all the prime numbers between 50 and 80.",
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
    "name": "Prime factors",
    "questions": [
     {
      "num": "7",
      "text": "Write as a product of prime factors. Use a ladder.",
      "parts": [
       {
        "label": "a)",
        "text": "72",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "150",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "495",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "792",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Neo writes: 120 = 2 × 5 × 12. Why is this not a product of prime factors? Write it correctly.",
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
    "name": "HCF and LCM",
    "questions": [
     {
      "num": "9",
      "text": "Use prime factors to find the HCF and the LCM.",
      "parts": [
       {
        "label": "a)",
        "text": "24 and 36",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "45 and 75",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "110 and 154",
        "marks": 3
       }
      ]
     },
     {
      "num": "10",
      "text": "A floor is 420 cm long and 300 cm wide. It must be covered with square tiles, all the same size. No tile may be cut.",
      "parts": [
       {
        "label": "a)",
        "text": "What is the biggest tile you can use?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How many of these tiles do you need?",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 2,
  "chapterName": "Chapter 2 — Multiples, Factors and Primes",
  "topics": [
   {
    "name": "Multiples and the LCM",
    "answers": [
     {
      "num": "Q1a",
      "ans": "13; 26; 39; 52; 65",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "125; 250; 375; 500; 625",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "36",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "77",
      "note": "7 × 11 = 77"
     },
     {
      "num": "Q2c",
      "ans": "48",
      "note": ""
     },
     {
      "num": "Q2d",
      "ans": "40",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "08:00",
      "note": "LCM = 120 minutes = 2 hours"
     }
    ]
   },
   {
    "name": "Factors and prime numbers",
    "answers": [
     {
      "num": "Q4a",
      "ans": "1; 2; 3; 4; 6; 9; 12; 18; 36",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "1; 53",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "1; 2; 4; 5; 7; 10; 14; 20; 28; 35; 70; 140",
      "note": ""
     },
     {
      "num": "Q5a",
      "ans": "neither",
      "note": "It has only one factor."
     },
     {
      "num": "Q5b",
      "ans": "prime",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "composite",
      "note": "7 × 11 = 77"
     },
     {
      "num": "Q5d",
      "ans": "prime",
      "note": ""
     },
     {
      "num": "Q6",
      "ans": "53; 59; 61; 67; 71; 73; 79",
      "note": ""
     }
    ]
   },
   {
    "name": "Prime factors",
    "answers": [
     {
      "num": "Q7a",
      "ans": "2 × 2 × 2 × 3 × 3",
      "note": "2 × 2 × 2 × 3 × 3 = 72"
     },
     {
      "num": "Q7b",
      "ans": "2 × 3 × 5 × 5",
      "note": "2 × 3 × 5 × 5 = 150"
     },
     {
      "num": "Q7c",
      "ans": "3 × 3 × 5 × 11",
      "note": "3 × 3 × 5 × 11 = 495"
     },
     {
      "num": "Q7d",
      "ans": "2 × 2 × 2 × 3 × 3 × 11",
      "note": "2 × 2 × 2 × 3 × 3 × 11 = 792"
     },
     {
      "num": "Q8",
      "ans": "2 × 2 × 2 × 3 × 5",
      "note": "12 is not prime: 12 = 2 × 2 × 3."
     }
    ]
   },
   {
    "name": "HCF and LCM",
    "answers": [
     {
      "num": "Q9a",
      "ans": "HCF 12; LCM 72",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "HCF 15; LCM 225",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "HCF 22; LCM 770",
      "note": "110 = 2 × 5 × 11; 154 = 2 × 7 × 11"
     },
     {
      "num": "Q10a",
      "ans": "60 cm × 60 cm",
      "note": "HCF = 2 × 2 × 3 × 5 = 60"
     },
     {
      "num": "Q10b",
      "ans": "35",
      "note": "7 × 5 = 35"
     }
    ]
   }
  ]
 }
});
