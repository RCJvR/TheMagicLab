// Math Magician — Grade 7, Chapter 21 (Probability)
// Generated from one bilingual source (scripts/math-gr7/gen_ch21.js); edit both languages there.
MathMagician.registerChapter(21, {
 "topics": [
  {
   "id": 2101,
   "chapter": 21,
   "name": "Possible outcomes",
   "fullName": "Listing all the possible outcomes",
   "lesson": {
    "heading": "Listing all the possible outcomes",
    "sub": "Chapter 21 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sweets.webp\" srcset=\"/assets/stickers/sweets@2x.webp 2x\" alt=\"\"><p>You put your hand into a bag of sweets without looking. Which colour comes out? You cannot know before the time. But you can write down <strong>everything that can happen</strong>, and that is where probability starts.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Words you need</div><p><strong>Experiment:</strong> something that you can repeat, such as throwing a die<br><strong>Outcome:</strong> one possible result. A die has 6 outcomes: 1; 2; 3; 4; 5; 6<br><strong>Event:</strong> one or more outcomes that you are interested in. “An even number” has 3 favourable outcomes: 2; 4; 6<br><strong>Equally likely:</strong> every outcome has the same chance</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Count every object</div><p><svg viewBox=\"0 0 188 102\" style=\"width:100%;max-width:216px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M56.4 4 Q94 20 131.6 4 L124.08000000000001 18 Q185 24 185 60 V78 Q185 99 164 99 H24 Q3 99 3 78 V60 Q3 24 63.92 18 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"60\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"90\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"120\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"150\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"150\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"38\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"38\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"68\" cy=\"76\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"68\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"98\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"98\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"128\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"128\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"158\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"158\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text></svg>Take one button without looking. There are 3 colours, but there are <strong>10</strong> buttons: 3 + 5 + 2 = 10. Every <em>button</em> is equally likely, the colours are not. Blue has 5 favourable outcomes.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two things together</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Throw two coins: a R1 coin and a R2 coin.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Work in order: heads–heads, heads–tails, tails–heads, tails–tails</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>There are 4 possible outcomes. Heads–tails and tails–heads are different, because the coins are different.</span></div></div><div class=\"g4-sim\" id=\"g7-s2101\"><h4>🎮 Draw a Card</h4><p class=\"how\">You draw one card without looking. Count the outcomes.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => {\\n  const n = rnd(6, 16), F = [v => v % 2 === 0, v => v % 2 === 1, (v, k) => v > k, (v, k) => v % k === 0, (v, k) => k % v === 0], N = Array.from({ length: n }, (_, i) => i + 1);\\n  const one = a => { const k = [0, 0, rnd(2, n - 2), rnd(3, 5), rnd(6, n)][a]; return { a, k, A: N.filter(v => F[a](v, k)) }; }; const a = rnd(0, 4); let b; do b = rnd(2, 4); while (b === a); const E = [one(a), one(b)];\\n  return { k: n + '-' + a + E[0].k + b + E[1].k, n, E, w: [n * 100, E[0].A.length * 100, E[1].A.length * 100] };\\n}\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"cards\":{\"__fn\":\"n => '<div style=\\\"display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:8px 0\\\">' + Array.from({ length: n }, (_, i) => '<span style=\\\"display:inline-block;min-width:32px;padding:8px 3px;box-sizing:border-box;text-align:center;font-weight:800;border:2px solid currentColor;border-radius:6px\\\">' + (i + 1) + '</span>').join('') + '</div>'\"},\"show\":{\"__fn\":\"(d, L) => L.cards(d.n) + L.inp(0, L.f(0)) + d.E.map((e, i) => L.inp(i + 1, L.f(1 + e.a, e.k))).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => i ? L.f(7) : L.f(6)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8) + ' ' + d.E.map(e => L.f(1 + e.a, e.k) + ' → ' + (e.A.join('; ') || L.f(9))).join('. ')\"},\"ask\":\"Point to every card that fits.\",\"t\":[\"All the possible outcomes\",\"Even number\",\"Odd number\",\"Number greater than {0}\",\"Multiple of {0}\",\"Factor of {0}\",\"Every card is one possible outcome. How many cards are there?\",\"Go through the cards one by one and count only the ones that fit.\",\"Correct!\",\"none\"]}), document.getElementById('g7-s2101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write the outcomes in a fixed order. Then you do not forget one and you do not write one twice.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many possible outcomes are there if you throw one die?",
     "answer": "6",
     "topic": "Possible outcomes"
    },
    {
     "type": "mc",
     "text": "Which list shows all the outcomes of throwing one coin?",
     "options": [
      "heads; tails",
      "heads; tails; both",
      "1; 2",
      "heads"
     ],
     "answer": 0,
     "topic": "Possible outcomes"
    },
    {
     "type": "input",
     "text": "Cards with the numbers 1 to 12 lie face down. How many outcomes are favourable for “multiple of 3”?",
     "answer": "4",
     "topic": "Possible outcomes"
    },
    {
     "type": "input",
     "text": "You take one button. How many outcomes are favourable for “not blue”?<svg viewBox=\"0 0 278 132\" style=\"width:100%;max-width:320px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M83.39999999999999 4 Q139 20 194.6 4 L183.48000000000002 18 Q275 24 275 60 V108 Q275 129 254 129 H24 Q3 129 3 108 V60 Q3 24 94.52000000000001 18 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"60\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"90\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"120\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"150\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"150\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"180\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"180\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"210\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"210\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"240\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"240\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"38\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"38\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"68\" cy=\"76\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"68\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"98\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"98\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"128\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"128\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"158\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"158\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"188\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"188\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"218\" cy=\"76\" r=\"12.5\" fill=\"#f472b6\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"218\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">P</text><circle cx=\"248\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"248\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"30\" cy=\"106\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"60\" cy=\"106\" r=\"12.5\" fill=\"#f472b6\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">P</text><circle cx=\"90\" cy=\"106\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"120\" cy=\"106\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text></svg>",
     "answer": "14",
     "topic": "Possible outcomes"
    },
    {
     "type": "mc",
     "text": "Four spinners have 6 equal sectors each. On which one are the colours equally likely?",
     "options": [
      "4 orange and 2 blue",
      "3 orange, 2 blue and 1 green",
      "1 orange and 5 blue",
      "2 orange, 2 blue and 2 green"
     ],
     "answer": 3,
     "topic": "Possible outcomes"
    },
    {
     "type": "input",
     "text": "You throw a coin and a die together. How many possible outcomes are there?",
     "answer": "12",
     "topic": "Possible outcomes"
    },
    {
     "type": "mc",
     "text": "Sam says: “A bag has 9 red balls and 1 white ball. There are 2 colours, so red and white are equally likely.” What is wrong?",
     "options": [
      "White is more likely.",
      "There are 9 colours.",
      "The balls are equally likely, not the colours.",
      "Nothing is wrong."
     ],
     "answer": 2,
     "topic": "Possible outcomes"
    },
    {
     "type": "input",
     "text": "You throw two dice and add the numbers. In how many ways can the sum be 7? (2 + 5 and 5 + 2 are different.)",
     "answer": "6",
     "topic": "Possible outcomes"
    }
   ]
  },
  {
   "id": 2102,
   "chapter": 21,
   "name": "Working out a probability",
   "fullName": "Probability as a fraction, a decimal and a percentage",
   "lesson": {
    "heading": "Probability as a fraction, a decimal and a percentage",
    "sub": "Chapter 21 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/shaker.webp\" srcset=\"/assets/stickers/shaker@2x.webp 2x\" alt=\"\"><p>“Rain: 20%.” “The chance is one in six.” We can measure a chance with a <strong>number</strong>. The number 0 means that it can never happen. The number 1, or 100%, means that it must happen. Everything else lies between them.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The rule</div><p>If all outcomes are equally likely:<br><strong>probability = number of favourable outcomes ÷ number of possible outcomes</strong><svg viewBox=\"0 0 188 102\" style=\"width:100%;max-width:216px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M56.4 4 Q94 20 131.6 4 L124.08000000000001 18 Q185 24 185 60 V78 Q185 99 164 99 H24 Q3 99 3 78 V60 Q3 24 63.92 18 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"60\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"90\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"120\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"150\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"150\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"38\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"38\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"68\" cy=\"76\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"68\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"98\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"98\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"128\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"128\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"158\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"158\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text></svg>Probability of blue: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>10</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> = 0,5 = 50%<br>Probability of orange: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>10</span></span> = 0,3 = 30%<br>Probability of green: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>10</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>5</span></span> = 0,2 = 20%<br>All together: 50 + 30 + 20 = 100, so 100%</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ One die</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A 4: 1 favourable outcome out of 6, so <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>6</span></span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>More than 4: the outcomes 5 and 6, so <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>6</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>A 7: 0 outcomes, so 0. It is impossible.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Less than 10: 6 outcomes, so <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">6</span><span>6</span></span> = 1. It is certain.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ It does not happen</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The probability of rain is 20%.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The probability of no rain is 100 − 20 = 80, so 80%.</span></div></div><div class=\"g4-sim\" id=\"g7-s2102\"><h4>🎮 Buttons in a Bag</h4><p class=\"how\">You take one button without looking. Give the probabilities as percentages.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = [10, 20, 25][rnd(0, 2)]; let a, b; do { a = rnd(1, Math.floor(n * 0.6)); b = rnd(1, Math.floor(n * 0.6)); } while (n - a - b < 1 || a === b); const A = [a, b, n - a - b], c = rnd(0, 2), p = A[c] * 100 / n; return { k: A + '/' + c, n, A, c, p, w: [n * 100, p * 100, (100 - p) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"bag\":{\"__fn\":\"(A, names, w) => {\\n  const C = ['#f59e0b', '#38bdf8', '#9ed43c', '#f472b6'], S = []; A.forEach((a, i) => { for (let k = 0; k < a; k++) S.push(i); }); const n = S.length, c = n > 12 ? 8 : 5, r = Math.ceil(n / c); let g = '';\\n  for (let k = 0; k < n; k++) { const i = S[k * 7 % n], x = 30 + k % c * 30 + (Math.floor(k / c) % 2) * 8, y = 46 + Math.floor(k / c) * 30; g += '<circle cx=\\\"' + x + '\\\" cy=\\\"' + y + '\\\" r=\\\"12.5\\\" fill=\\\"' + C[i] + '\\\" stroke=\\\"#111\\\" stroke-width=\\\"1.6\\\"/><text x=\\\"' + x + '\\\" y=\\\"' + (y + 5) + '\\\" font-size=\\\"14\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"#111\\\">' + names[i][0].toUpperCase() + '</text>'; }\\n  const W = 38 + c * 30, H = 42 + r * 30;\\n  return '<svg viewBox=\\\"0 0 ' + W + ' ' + H + '\\\" style=\\\"width:100%;max-width:' + (w || Math.round(W * 1.15)) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\"><path d=\\\"M' + W * 0.3 + ' 4 Q' + W / 2 + ' 20 ' + W * 0.7 + ' 4 L' + W * 0.66 + ' 18 Q' + (W - 3) + ' 24 ' + (W - 3) + ' 60 V' + (H - 24) + ' Q' + (W - 3) + ' ' + (H - 3) + ' ' + (W - 24) + ' ' + (H - 3) + ' H24 Q3 ' + (H - 3) + ' 3 ' + (H - 24) + ' V60 Q3 24 ' + W * 0.34 + ' 18 Z\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\" stroke-linejoin=\\\"round\\\"/>' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.bag(d.A, L.c) + '<p style=\\\"text-align:center;font-weight:700\\\">' + d.A.map((a, i) => a + ' ' + L.c[i]).join(', ') + '</p>' + L.inp(0, L.f(0)) + L.inp(1, L.f(1, L.c[d.c]), '%') + L.inp(2, L.f(2, L.c[d.c]), '%')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? d.A.join(' + ') : i === 1 ? L.f(3, d.A[d.c], d.n, 100 / d.n) : L.f(4)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(5, d.A[d.c], d.n, d.p)\"},\"ask\":\"How many buttons are there altogether?\",\"c\":[\"orange\",\"blue\",\"green\"],\"t\":[\"All the possible outcomes\",\"Probability of {0}\",\"Probability of not {0}\",\"{0} out of {1}. Multiply both numbers by {2} to get “out of 100”.\",\"Together the two probabilities make 100%.\",\"Correct! {0} out of {1} is {2}%.\"]}), document.getElementById('g7-s2102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A probability is never less than 0 and never more than 1 (100%). If you get <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">7</span><span>5</span></span> or 120%, look for a mistake.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "You throw a coin. What is the probability of heads?",
     "options": [
      "2",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>",
      "1",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>"
     ],
     "answer": 1,
     "topic": "Working out a probability"
    },
    {
     "type": "input",
     "text": "You throw a die. What is the probability of a 3? Write a fraction.",
     "answer": "1/6",
     "topic": "Working out a probability"
    },
    {
     "type": "input",
     "text": "You take one button. What is the probability of green, in %?<svg viewBox=\"0 0 278 132\" style=\"width:100%;max-width:320px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M83.39999999999999 4 Q139 20 194.6 4 L183.48000000000002 18 Q275 24 275 60 V108 Q275 129 254 129 H24 Q3 129 3 108 V60 Q3 24 94.52000000000001 18 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"60\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"90\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"120\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"150\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"150\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"180\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"180\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"210\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"210\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"240\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"240\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"38\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"38\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"68\" cy=\"76\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"68\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"98\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"98\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"128\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"128\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"158\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"158\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"188\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"188\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"218\" cy=\"76\" r=\"12.5\" fill=\"#f472b6\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"218\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">P</text><circle cx=\"248\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"248\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"30\" cy=\"106\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"60\" cy=\"106\" r=\"12.5\" fill=\"#f472b6\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">P</text><circle cx=\"90\" cy=\"106\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"120\" cy=\"106\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text></svg>",
     "answer": "40",
     "altAnswers": [
      "40%"
     ],
     "topic": "Working out a probability"
    },
    {
     "type": "input",
     "text": "What is the probability that the spinner stops on blue? Write a fraction.<svg viewBox=\"0 0 160 160\" style=\"width:150px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 8.0 A72 72 0 0 1 130.9 29.1 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L130.9 29.1 A72 72 0 0 1 152.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L152.0 80.0 A72 72 0 0 1 130.9 130.9 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L130.9 130.9 A72 72 0 0 1 80.0 152.0 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L80.0 152.0 A72 72 0 0 1 29.1 130.9 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L29.1 130.9 A72 72 0 0 1 8.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L8.0 80.0 A72 72 0 0 1 29.1 29.1 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L29.1 29.1 A72 72 0 0 1 80.0 8.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 86 L74 80 L80 34 L86 80 Z\" fill=\"#111\"/><circle cx=\"80\" cy=\"80\" r=\"7\" fill=\"#111\"/></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> orange</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> blue</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> green</span></div>",
     "answer": "3/8",
     "topic": "Working out a probability"
    },
    {
     "type": "mc",
     "text": "The numbers 1 to 10 are on cards. What is the probability of a factor of 10?",
     "options": [
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>5</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>10</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>"
     ],
     "answer": 1,
     "topic": "Working out a probability"
    },
    {
     "type": "input",
     "text": "A bag has 25 balls. The probability of a red ball is 36%. How many balls are <strong>not</strong> red?",
     "answer": "16",
     "topic": "Working out a probability"
    },
    {
     "type": "mc",
     "text": "Bag A has 3 red and 5 blue balls. Bag B has 4 red and 8 blue balls. You win with red. Which bag do you choose?",
     "options": [
      "Bag A",
      "It makes no difference",
      "Neither: red is impossible",
      "Bag B, it has more red balls"
     ],
     "answer": 0,
     "topic": "Working out a probability"
    },
    {
     "type": "input",
     "text": "A bag has 6 red and 9 white balls. How many red balls must you add so that the probability of red is <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>?",
     "answer": "3",
     "topic": "Working out a probability"
    }
   ]
  },
  {
   "id": 2103,
   "chapter": 21,
   "name": "Experiments",
   "fullName": "Doing experiments and comparing the results",
   "lesson": {
    "heading": "Doing experiments and comparing the results",
    "sub": "Chapter 21 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/coins.webp\" srcset=\"/assets/stickers/coins@2x.webp 2x\" alt=\"\"><p>The probability of heads is <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>. Do you get exactly 5 heads if you throw a coin 10 times? Try it! You may get 3, or 7. But throw it 1&nbsp;000 times, and you will land close to 500.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 What you expect and what you get</div><p><strong>What you expect</strong> = probability × number of trials<br>60 throws of a die: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>6</span></span> of 60 is 60 ÷ 6 = 10 threes<br><strong>What you get</strong> is called the <strong>frequency</strong>. It is nearly always a little different.<br><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Throws of a coin</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">10</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">100</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1 000</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Heads expected</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">50</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">500</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Heads in an experiment</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">46</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">507</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">In %</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">30%</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">46%</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">50,7%</td></tr></table></div>The more trials you do, the closer the percentage usually comes to the probability.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Do your own experiment</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Put 2 red and 3 blue buttons in a bag. Take one, write down the colour and <strong>put it back</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Do it 50 times and use tally marks.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Expected red: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>5</span></span> of 50 is 50 ÷ 5 × 2 = 20</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Compare your number with 20, and put the results of the whole class together.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A coin has no memory</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You threw heads five times in a row. What is the probability of heads now?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Still <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>. The coin does not know what came before.</span></div></div><div class=\"g4-sim\" id=\"g7-s2103\"><h4>🎮 Predict and Try</h4><p class=\"how\">First work out what you expect. Then do the experiment many times.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { rnd, q, num, fmt } = window.G4, st = q(root, 'st'), out = q(root, 'out'), K = [[2, 1], [6, 1], [6, 3], [4, 1], [5, 2], [10, 3]]; let i = rnd(0, 5), N, n, hit, ok;\n  const pc = v => (Math.round(v * 10) / 10 + '%').replace('.', ',');\n  const bar = (y, v, c) => '<rect x=\"10\" y=\"' + y + '\" width=\"' + (v * 3.1).toFixed(1) + '\" height=\"24\" fill=\"' + c + '\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"' + (17 + v * 3.1).toFixed(1) + '\" y=\"' + (y + 18) + '\" font-size=\"15\" font-weight=\"700\" fill=\"currentColor\">' + pc(v) + '</text>';\n  const draw = () => {\n    const [m, f] = K[i], e = n * f / m, hd = (y, t) => '<text x=\"10\" y=\"' + y + '\" font-size=\"15\" font-weight=\"700\" fill=\"currentColor\">' + t + '</text>';\n    q(root, 'fig').innerHTML = !n ? '' : '<p>' + L.f(2, fmt(n), fmt(hit), (Math.round(e * 10) / 10 + '').replace('.', ',')) + '</p><svg viewBox=\"0 0 390 108\" style=\"width:100%;max-width:460px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\">' + hd(16, L.f(3)) + bar(22, f / m * 100, '#38bdf8') + hd(70, L.f(4)) + bar(76, hit / n * 100, '#f59e0b') + '</svg>';\n    root.querySelectorAll('[data-n]').forEach(b => { b.disabled = !ok; b.style.opacity = ok ? '' : '.45'; });\n  };\n  const fresh = () => {\n    i = (i + rnd(1, 5)) % 6; N = K[i][0] * [10, 20, 30, 50][rnd(0, 3)]; n = hit = 0; ok = false;\n    st.innerHTML = '<p><strong>' + L.S[i] + '</strong></p><div class=\"g4-row\"><label>' + L.f(0, N) + ' <input class=\"g4-input\" data-k=\"p\" inputmode=\"numeric\" autocomplete=\"off\" style=\"width:90px\"></label></div><div class=\"g4-row\">' + [1, 10, 100].map(v => '<button class=\"g4-btn\" data-n=\"' + v + '\">' + L.f(1, v) + '</button>').join('') + '</div><div data-k=\"fig\"></div>';\n    out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  };\n  const check = () => { const [m, f] = K[i], g = num(q(root, 'p').value) === N * f / m; if (g) ok = true; out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = g ? L.f(6, N * f / m) : L.f(5, f, m, N); draw(); };\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.k === 'p') check(); });\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.n) { if (!ok) return; for (let t = 0; t < +b.dataset.n; t++) { n++; if (rnd(1, K[i][0]) <= K[i][1]) hit++; } draw(); out.className = 'g4-out'; out.innerHTML = L.f(n < 100 ? 7 : 8); }\n    else if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();\n  }); fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"ask\":\"Which part of all the trials do you expect?\",\"S\":[\"Throw a coin. You want heads.\",\"Throw a die. You want a 6.\",\"Throw a die. You want an even number.\",\"Draw one of four cards: hearts, spades, clubs, diamonds. You want hearts. Put the card back every time.\",\"A bag has 2 red and 3 blue buttons. You want red. Put the button back every time.\",\"A spinner has 10 equal sectors and 3 of them are green. You want green.\"],\"t\":[\"You try {0} times. How many times do you expect it?\",\"Try × {0}\",\"Trials: {0}. It happened {1} times. Expected: {2}\",\"Probability\",\"Your experiment\",\"The probability is {0} out of {1}. Take that part of {2}.\",\"Correct! You expect {0}. Now try it with the buttons.\",\"With a few trials anything can happen. Try more!\",\"Look at the two bars. Do they come closer if you try more?\"]}), document.getElementById('g7-s2103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>“Expected” does not mean “guaranteed”. 10 threes in 60 throws is the best guess, not a promise.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "You throw a coin 80 times. How many heads do you expect?",
     "answer": "40",
     "topic": "Experiments"
    },
    {
     "type": "mc",
     "text": "You threw a coin 10 times and got 7 heads. What does this tell you?",
     "options": [
      "The probability of heads is 70%.",
      "The coin is broken.",
      "The next throw will be tails.",
      "Nothing special: this can easily happen."
     ],
     "answer": 3,
     "topic": "Experiments"
    },
    {
     "type": "input",
     "text": "A die is thrown 150 times. How many fives do you expect?",
     "answer": "25",
     "topic": "Experiments"
    },
    {
     "type": "input",
     "text": "You spin this spinner 200 times. How many times do you expect blue?<svg viewBox=\"0 0 160 160\" style=\"width:150px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 8.0 A72 72 0 0 1 148.5 57.8 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L148.5 57.8 A72 72 0 0 1 122.3 138.2 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L122.3 138.2 A72 72 0 0 1 37.7 138.2 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L37.7 138.2 A72 72 0 0 1 11.5 57.8 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L11.5 57.8 A72 72 0 0 1 80.0 8.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 86 L74 80 L80 34 L86 80 Z\" fill=\"#111\"/><circle cx=\"80\" cy=\"80\" r=\"7\" fill=\"#111\"/></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> orange</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> blue</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> green</span></div>",
     "answer": "120",
     "topic": "Experiments"
    },
    {
     "type": "input",
     "text": "In 50 trials a drawing pin landed point up 32 times. What percentage is that, in %?",
     "answer": "64",
     "altAnswers": [
      "64%"
     ],
     "topic": "Experiments"
    },
    {
     "type": "mc",
     "text": "Four learners throw a die and count the sixes. Whose result is probably closest to <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>6</span></span>?",
     "options": [
      "Mia, 60 throws",
      "Jan, 12 throws",
      "Palesa, 600 throws",
      "Ravi, 30 throws"
     ],
     "answer": 2,
     "topic": "Experiments"
    },
    {
     "type": "mc",
     "text": "A coin landed on heads six times in a row. What is the probability that the next throw is tails?",
     "options": [
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">6</span><span>7</span></span>",
      "1",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>7</span></span>"
     ],
     "answer": 2,
     "topic": "Experiments"
    },
    {
     "type": "input",
     "text": "A bag has 10 balls, red and white. You take a ball and put it back, 500 times, and get red 203 times. How many red balls are probably in the bag?",
     "answer": "4",
     "topic": "Experiments"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 21,
  "chapterName": "Probability",
  "topics": [
   {
    "name": "Possible outcomes",
    "questions": [
     {
      "num": "1",
      "text": "List all the possible outcomes.",
      "parts": [
       {
        "label": "a)",
        "text": "You take one letter from the word MAGIC.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "You choose one sandwich (cheese or jam) and one drink (milk, tea or water).",
        "marks": 3
       }
      ]
     },
     {
      "num": "2",
      "text": "Cards with the numbers 1 to 20 lie face down. Write the favourable outcomes.",
      "parts": [
       {
        "label": "a)",
        "text": "a prime number",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "a square number",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "a multiple of 25",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Working out a probability",
    "questions": [
     {
      "num": "3",
      "text": "A die is thrown. Write each probability as a fraction in simplest form.",
      "parts": [
       {
        "label": "a)",
        "text": "an odd number",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "a number less than 3",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "not a 6",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "an 8",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "A box has 50 tickets: 1 first prize, 4 second prizes and 45 without a prize.",
      "parts": [
       {
        "label": "a)",
        "text": "What is the probability of the first prize, as a percentage?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What is the probability of any prize, as a percentage?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "What is the probability of no prize, as a percentage?",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "Draw a spinner with 10 equal sectors. The probability of blue must be 40%, red <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> and green 0,1.",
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
    "name": "Experiments",
    "questions": [
     {
      "num": "6",
      "text": "Throw a die 60 times. Use tally marks.",
      "parts": [
       {
        "label": "a)",
        "text": "How many times do you expect each number?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Make a frequency table and draw a bar graph of your results.",
        "marks": 5
       },
       {
        "label": "c)",
        "text": "Compare with a friend. Why are your results different?",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "A game costs R5. You throw a die. With a 6 you win R20, otherwise nothing. You play 60 times.",
      "parts": [
       {
        "label": "a)",
        "text": "How much do you pay?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How much do you expect to win?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Is it a good game for you?",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 21,
  "chapterName": "Chapter 21 — Probability",
  "topics": [
   {
    "name": "Possible outcomes",
    "answers": [
     {
      "num": "Q1a",
      "ans": "M; A; G; I; C",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "cheese–milk; cheese–tea; cheese–water; jam–milk; jam–tea; jam–water",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "2; 3; 5; 7; 11; 13; 17; 19",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "1; 4; 9; 16",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "none",
      "note": ""
     }
    ]
   },
   {
    "name": "Working out a probability",
    "answers": [
     {
      "num": "Q3a",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>6</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>"
     },
     {
      "num": "Q3b",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span>",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>6</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span>"
     },
     {
      "num": "Q3c",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>6</span></span>",
      "note": ""
     },
     {
      "num": "Q3d",
      "ans": "0",
      "note": "impossible"
     },
     {
      "num": "Q4a",
      "ans": "2%",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>50</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>100</span></span> = 2%"
     },
     {
      "num": "Q4b",
      "ans": "10%",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>50</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>10</span></span> = 10%"
     },
     {
      "num": "Q4c",
      "ans": "90%",
      "note": "100 − 10 = 90"
     },
     {
      "num": "Q5",
      "ans": "4 blue, 5 red and 1 green sector",
      "note": "4 + 5 + 1 = 10"
     }
    ]
   },
   {
    "name": "Experiments",
    "answers": [
     {
      "num": "Q6a",
      "ans": "10",
      "note": "60 ÷ 6 = 10"
     },
     {
      "num": "Q6b",
      "ans": "Own results. The frequencies must add up to 60.",
      "note": ""
     },
     {
      "num": "Q6c",
      "ans": "Every throw is a matter of chance. With more throws the results usually come closer to <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>6</span></span>.",
      "note": ""
     },
     {
      "num": "Q7a",
      "ans": "R300",
      "note": "60 × 5 = 300"
     },
     {
      "num": "Q7b",
      "ans": "R200",
      "note": "60 ÷ 6 = 10; 10 × 20 = 200"
     },
     {
      "num": "Q7c",
      "ans": "No",
      "note": "You expect to lose R100."
     }
    ]
   }
  ]
 }
});
