// Math Magician — Grade 10, Chapter 5
// Trigonometry (Part 1)

MathMagician.registerChapter(5, {
  topics: [
    {
      id: 500,
      chapter: 5,
      name: "Trig ratios & special angles",
      fullName: "Defining trigonometric ratios, reciprocal ratios, and special angles",
      lesson: {
        heading: "Trigonometric ratios and special angles",
        sub: "Chapter 5 · Topic 1",
        body: `
          <p><strong>Trigonometry</strong> studies the relationships between the angles and sides of triangles. In a right-angled triangle:</p>

          <div class="def-box">
            <div class="def-box-title">📖 The three primary ratios (SOH-CAH-TOA)</div>
            <p>
              <span class="math">sin θ = opposite / hypotenuse</span><br>
              <span class="math">cos θ = adjacent / hypotenuse</span><br>
              <span class="math">tan θ = opposite / adjacent</span>
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":430,"h":200,"txt":[[1.85,1.8,"hypotenuse","len","end"]],"pts":{"A":[0,0],"B":[4,0],"C":[4,3]},"poly":[["A","B","C","fl"]],"seg":[["A","B","ln",null,"adjacent"],["B","C","ln",null,"opposite"],["A","C","ac",null,"hypotenuse"]],"ra":[["A","B","C"]],"ang":[["B","A","C","θ","gn",22]],"lab":{"A":"w"},"cap":"For angle θ: opposite faces θ, adjacent touches θ, hypotenuse faces the right angle"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Reciprocal ratios</div>
            <p>
              <span class="math">cosec θ = 1/sin θ</span><br>
              <span class="math">sec θ = 1/cos θ</span><br>
              <span class="math">cot θ = 1/tan θ</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Special angles (no calculator)</div>
            <p>
              | θ | sin | cos | tan |<br>
              | 30° | ½ | √3/2 | 1/√3 = √3/3 |<br>
              | 45° | √2/2 | √2/2 | 1 |<br>
              | 60° | √3/2 | ½ | √3 |<br>
              | 0° | 0 | 1 | 0 |<br>
              | 90° | 1 | 0 | undefined |
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","w":200,"h":150,"pts":{"A":[0,0],"B":[1.7320508075688772,0],"C":[1.7320508075688772,1]},"poly":[["A","B","C","fl"]],"seg":[["A","B","ln",null,"√3"],["B","C","ln",null,"1"],["A","C","ln",null,"2"]],"ra":[["A","B","C"]],"ang":[["B","A","C","30°","gn",22],["A","C","B","60°","or",14]],"nolab":["A","B","C"],"cap":"1 : √3 : 2"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":160,"h":150,"pts":{"A":[0,0],"B":[1,0],"C":[1,1]},"poly":[["A","B","C","fl2"]],"seg":[["A","B","ln",null,"1"],["B","C","ln",null,"1"],["A","C","ln",null,"√2"]],"ra":[["A","B","C"]],"ang":[["B","A","C","45°","gn",18]],"nolab":["A","B","C"],"cap":"1 : 1 : √2"}'></div></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Evaluate without a calculator</div>
            <p><span class="math">sin 60° · cos 30° + cos 60° · sin 30°</span><br>
            <span class="math">= (√3/2)(√3/2) + (½)(½)</span><br>
            <span class="math">= 3/4 + 1/4 = 1</span></p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: One ratio gives the others: cos θ = 8/17 and θ is acute</div><div class="mf-fig" data-fig='{"t":"geo","w":220,"h":230,"pts":{"A":[0,0],"B":[8,0],"C":[8,15]},"poly":[["A","B","C","fl"]],"seg":[["A","B","ln",null,"8"],["B","C","ln",null,"15"],["A","C","ac",null,"17"]],"ra":[["A","B","C"]],"ang":[["B","A","C","θ","gn",20]],"nolab":["A","B","C"]}'></div><div class="example-step"><span class="step-num">1</span><span>cos θ = adjacent/hypotenuse, so draw a right-angled triangle with adjacent side 8 and hypotenuse 17.</span></div><div class="example-step"><span class="step-num">2</span><span>Pythagoras: opposite² = 17² − 8² = 225, so the opposite side is 15.</span></div><div class="example-step"><span class="step-num">3</span><span>sin θ = 15/17 and tan θ = 15/8.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: No surd in the denominator: sin 45° ÷ tan 60°</div><div class="example-step"><span class="step-num">1</span><span>sin 45° ÷ tan 60° = √2/2 ÷ √3 = √2/(2√3).</span></div><div class="example-step"><span class="step-num">2</span><span>Multiply the top and the bottom by √3. This does not change the value, because √3/√3 = 1.</span></div><div class="example-step"><span class="step-num">3</span><span>√2 × √3 = √6 and 2√3 × √3 = 6, so the answer is √6/6.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Special Angles Explorer</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Select any special angle and ratio — see the exact value and its derivation.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle</div>
                <select id="g10c5angle"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;">
                  <option value="0">0°</option>
                  <option value="30">30°</option>
                  <option value="45">45°</option>
                  <option value="60">60°</option>
                  <option value="90">90°</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Ratio</div>
                <select id="g10c5ratio"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;">
                  <option value="sin">sin</option>
                  <option value="cos">cos</option>
                  <option value="tan">tan</option>
                </select>
              </div>
            </div>
            <div id="g10c5Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const vals={
                sin:{'0':'0','30':'½','45':'√2/2','60':'√3/2','90':'1'},
                cos:{'0':'1','30':'√3/2','45':'√2/2','60':'½','90':'0'},
                tan:{'0':'0','30':'√3/3','45':'1','60':'√3','90':'undefined'}
              };
              const dec={
                sin:{'0':'0','30':'0.5000','45':'0.7071','60':'0.8660','90':'1'},
                cos:{'0':'1','30':'0.8660','45':'0.7071','60':'0.5000','90':'0'},
                tan:{'0':'0','30':'0.5774','45':'1.0000','60':'1.7321','90':'—'}
              };
              const explain={
                '30sin':'From a 30-60-90 triangle: sides 1, √3, 2. Opposite to 30° = 1, hypotenuse = 2.',
                '30cos':'From a 30-60-90 triangle: adjacent to 30° = √3, hypotenuse = 2.',
                '30tan':'Opposite/adjacent = 1/√3 = √3/3 (rationalised).',
                '45sin':'From a 45-45-90 triangle: sides 1, 1, √2. Opposite = 1, hyp = √2.',
                '45cos':'Adjacent = 1, hypotenuse = √2. Same as sin 45°.',
                '45tan':'Opposite = adjacent = 1, so tan 45° = 1.',
                '60sin':'From a 30-60-90 triangle: opposite to 60° = √3, hypotenuse = 2.',
                '60cos':'Adjacent to 60° = 1, hypotenuse = 2.',
                '60tan':'Opposite/adjacent = √3/1 = √3.',
                '0sin':'At 0°, the opposite side has length 0.',
                '0cos':'At 0°, adjacent = hypotenuse, so ratio = 1.',
                '0tan':'sin 0°/cos 0° = 0/1 = 0.',
                '90sin':'At 90°, opposite = hypotenuse, so ratio = 1.',
                '90cos':'At 90°, adjacent = 0.',
                '90tan':'sin 90°/cos 90° = 1/0 — undefined.'
              };
              function update(){
                const a=document.getElementById('g10c5angle').value;
                const r=document.getElementById('g10c5ratio').value;
                const exact=vals[r][a];
                const decVal=dec[r][a];
                const expl=explain[a+r]||'';
                const undef=exact==='undefined';
                document.getElementById('g10c5Out').innerHTML=
                  '<span style="color:rgba(221,225,240,0.62);">'+r+' '+a+'° = </span>'
                  +'<span style="color:#fcd34d;font-size:16px;">'+exact+'</span>'
                  +(undef?'':' <span style="color:rgba(221,225,240,0.62);">≈ '+decVal+'</span>')+'<br>'
                  +(expl?'<span style="color:rgba(221,225,240,0.62);font-size:13px;">'+expl+'</span>':'');
              }
              document.getElementById('g10c5angle').addEventListener('change',update);
              document.getElementById('g10c5ratio').addEventListener('change',update);
              update();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Draw the 30-60-90 (sides: 1, √3, 2) and 45-45-90 (sides: 1, 1, √2) triangles from memory — all special angle values come from these two triangles.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Evaluate without a calculator</div><div class="example-step"><span class="step-num">1</span><span>(sin 30° + cos 60°) ÷ tan 45° = (½ + ½) ÷ 1 = 1.</span></div><div class="example-step"><span class="step-num">2</span><span>tan² 60° = (√3)² = 3.</span></div><div class="example-step"><span class="step-num">3</span><span>2 sin 45° cos 45° = 2 × (√2/2) × (√2/2) = 1.</span></div><div class="example-step"><span class="step-num">4</span><span>So tan² 60° − 2 sin 45° cos 45° = 3 − 1 = 2.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> sin 2A is not 2 sin A, and tan² 60° means (tan 60°)².</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "In a right triangle, the side opposite θ is 5 and the hypotenuse is 13. Find sin θ:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":140,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[12,0],\"C\":[12,5]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"5\"],[\"A\",\"C\",\"ac\",null,\"13\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"θ\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["5/13", "12/13", "5/12", "13/5"],
          answer: 0,
          topic: "Trig ratios & special angles"
        },
        {
          type: "input",
          text: "Evaluate (no calculator): tan 45° + sin 30°",
          answer: "3/2",
          altAnswers: ["1.5"],
          topic: "Trig ratios & special angles"
        },
        {
          type: "mc",
          text: "If sin θ = 3/5, what is cos θ (acute angle)?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[4,0],\"C\":[4,3]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"3\"],[\"A\",\"C\",\"ac\",null,\"5\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"θ\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["4/5", "3/4", "5/3", "5/4"],
          answer: 0,
          topic: "Trig ratios & special angles"
        },
        {
          type: "mc",
          text: "Evaluate: sin²30° + cos²30°",
          options: ["½", "1", "√3/2", "3/4"],
          answer: 1,
          topic: "Trig ratios & special angles"
        },
        {
          type: "input",
          text: "Evaluate: cos 60° ÷ tan 60°",
          answer: "√3/6",
          topic: "Trig ratios & special angles"
        },
        {
          type: "input",
          text: "Evaluate (no calculator): sin 60° · cos 60° + cos²30°",
          answer: "(√3+3)/4",
          altAnswers: ["1.18", "1,18"],
          topic: "Trig ratios & special angles"
        }
      ]
    },
    {
      id: 501,
      chapter: 5,
      name: "Trig equations & Cartesian plane",
      fullName: "Solving trig equations and defining ratios in the Cartesian plane",
      lesson: {
        heading: "Solving trig equations and the Cartesian plane",
        sub: "Chapter 5 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Ratios in the Cartesian plane — CAST rule</div>
            <p>For a point P(x, y) on a circle of radius r = √(x² + y²):<br>
            <span class="math">sin θ = y/r, cos θ = x/r, tan θ = y/x</span><br><br>
            <strong>CAST rule</strong> — which ratios are positive in each quadrant:<br>
            Q1 (0°–90°): <strong>All</strong> positive<br>
            Q2 (90°–180°): <strong>Sine</strong> only<br>
            Q3 (180°–270°): <strong>Tangent</strong> only<br>
            Q4 (270°–360°): <strong>Cosine</strong> only</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":260,"view":[-5,-5,5,5],"grid":1,"axes":{"ticks":2},"pts":{"P":[-4,3],"X":[4.6,0],"Q":[-4,0],"O":[0,0]},"nolab":["X","Q","O"],"dots":["P"],"lab":{"P":"nw"},"seg":[["O","P","ac",null,"r = 5"],["P","Q","mu dash"]],"ang":[["X","O","P","θ","gn",14]],"txt":[[2.5,4.2,"A","gn"],[-2.2,4.2,"S","gn"],[-2.5,-4.4,"T","gn"],[2.5,-4.4,"C","gn"]],"cap":"P(−4 ; 3): r = 5, so sin θ = 3/5, cos θ = −4/5, tan θ = −3/4. CAST: the ratios that are positive in each quadrant"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Reference angles</div>
            <p>To find trig ratios for angles in Q2, Q3, Q4, use the acute reference angle θ_ref:<br>
            Q2: <span class="math">sin(180°−θ) = sin θ</span>, <span class="math">cos(180°−θ) = −cos θ</span><br>
            Q3: <span class="math">sin(180°+θ) = −sin θ</span>, <span class="math">cos(180°+θ) = −cos θ</span><br>
            Q4: <span class="math">sin(360°−θ) = −sin θ</span>, <span class="math">cos(360°−θ) = cos θ</span></p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Solve for θ ∈ [0°; 360°]</div>
            <p><span class="math">sin θ = −½</span><br>
            Reference angle: <span class="math">sin 30° = ½</span><br>
            sin is negative in Q3 and Q4:<br>
            <span class="math">θ = 180° + 30° = 210°</span><br>
            <span class="math">θ = 360° − 30° = 330°</span></p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: An angle with a number added: sin(x − 20°) = 0,6 and tan(x + 15°) = 2 (acute angles)</div><div class="example-step"><span class="step-num">1</span><span>Treat the whole bracket as one angle. x − 20° = sin⁻¹(0,6) = 36,9°.</span></div><div class="example-step"><span class="step-num">2</span><span>Now solve for x: x = 36,9° + 20° = 56,9°.</span></div><div class="example-step"><span class="step-num">3</span><span>x + 15° = tan⁻¹(2) = 63,4°, so x = 63,4° − 15° = 48,4°.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>tan θ = y/x. It is positive where x and y have the same sign (quadrants 1 and 3) and negative where the signs differ (quadrants 2 and 4).</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 CAST Rule & Trig Equation Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter a trig ratio value — find all solutions for θ ∈ [0°; 360°] using the CAST rule.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Ratio</div>
                <select id="g10c5cratio"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;">
                  <option value="sin">sin θ</option>
                  <option value="cos">cos θ</option>
                  <option value="tan">tan θ</option>
                </select>
              </div>
              <div style="padding-bottom:9px;color:rgba(221,225,240,0.62);font-size:16px;">=</div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Value</div>
                <input id="g10c5cval" type="number" step="0.001" value="-0.5"
                  style="width:90px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c5cBtn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Solve
              </button>
            </div>
            <div id="g10c5cOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function round1(x){return Math.round(x*10)/10;}
              function solve(){
                const r=document.getElementById('g10c5cratio').value;
                const v=parseFloat(document.getElementById('g10c5cval').value);
                const out=document.getElementById('g10c5cOut');
                if(isNaN(v)){out.innerHTML='<span style="color:#fca5a5;">Enter a decimal value.</span>';return;}
                if((r==='sin'||r==='cos')&&(v<-1||v>1)){out.innerHTML='<span style="color:#fca5a5;">'+r+' θ must be between −1 and 1.</span>';return;}
                let ref=Math.round(Math.abs(Math.asin(r==='sin'?v:r==='cos'?v:0)*180/Math.PI)*10)/10;
                if(r==='cos') ref=Math.round(Math.acos(Math.abs(v))*180/Math.PI*10)/10;
                if(r==='tan') ref=Math.round(Math.atan(Math.abs(v))*180/Math.PI*10)/10;
                const pos=v>=0;
                let quads=[], solutions=[];
                if(r==='sin'){
                  quads=pos?['Q1','Q2']:['Q3','Q4'];
                  solutions=pos?[ref, 180-ref]:[180+ref, 360-ref];
                } else if(r==='cos'){
                  quads=pos?['Q1','Q4']:['Q2','Q3'];
                  solutions=pos?[ref, 360-ref]:[180-ref, 180+ref];
                } else {
                  quads=pos?['Q1','Q3']:['Q2','Q4'];
                  solutions=pos?[ref, 180+ref]:[180-ref, 360-ref];
                }
                solutions=solutions.map(x=>Math.round(x*10)/10).filter(x=>x>=0&&x<=360);
                let html='<span style="color:rgba(221,225,240,0.62);">Equation: </span><span style="color:#fcd34d;">'+r+' θ = '+v+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Reference angle: θ_ref = '+ref+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">'+r+' is '+(pos?'positive':'negative')+' in '+quads.join(' and ')+'</span><br>';
                html+='<span style="color:#6ee7b7;">θ = '+solutions.join('° or ')+'°</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c5cBtn').addEventListener('click',solve);
              document.getElementById('g10c5cval').addEventListener('keydown',e=>{if(e.key==='Enter')solve();});
              solve();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>CAST</strong> — reading anti-clockwise from Q4: Cos, All, Sin, Tan tells you which ratio is positive in each quadrant. The reference angle is always the acute angle from the x-axis.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: 5 sin θ + 3 = 0 with θ ∈ [180°; 270°]. Find cos θ and tan θ; then solve 2 cos x = 1,3 for x ∈ [0°; 90°]</div><div class="example-step"><span class="step-num">1</span><span>sin θ = −3/5 = y/r, so y = −3 and r = 5; θ is in the third quadrant, so x is negative.</span></div><div class="example-step"><span class="step-num">2</span><span>x² = 25 − 9 = 16 → x = −4.</span></div><div class="example-step"><span class="step-num">3</span><span>cos θ = −4/5; tan θ = (−3)/(−4) = 3/4.</span></div><div class="example-step"><span class="step-num">4</span><span>cos x = 0,65 → x = 49,5°.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Use the quadrant to choose the sign of x or y after Pythagoras — the square root alone gives only the positive value.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "In which quadrant is sin positive and cos negative?",
          options: ["Quadrant 1", "Quadrant 2", "Quadrant 3", "Quadrant 4"],
          answer: 1,
          topic: "Trig equations & Cartesian plane"
        },
        {
          type: "mc",
          text: "Solve for θ ∈ [0°; 360°]: cos θ = √3/2",
          options: ["30° only", "30° and 330°", "30° and 150°", "60° and 300°"],
          answer: 1,
          topic: "Trig equations & Cartesian plane"
        },
        {
          type: "mc",
          text: "If point P(−3, 4) is on a circle, find sin θ:",
          options: ["4/5", "−3/5", "−4/5", "3/5"],
          answer: 0,
          topic: "Trig equations & Cartesian plane"
        },
        {
          type: "input",
          text: "Solve: tan θ = 1 for θ ∈ [0°; 360°]. Give the smaller solution.",
          answer: "45",
          topic: "Trig equations & Cartesian plane"
        },
        {
          type: "mc",
          text: "sin 150° equals:",
          options: ["−½", "√3/2", "½", "−√3/2"],
          answer: 2,
          topic: "Trig equations & Cartesian plane"
        },
        {
          type: "input",
          text: "Solve for θ ∈ [0°; 360°]: 2sinθ + √3 = 0. Give the smaller solution.",
          answer: "240",
          topic: "Trig equations & Cartesian plane"
        },
        { type: "input", text: "tan θ = −5/12 and θ lies in the fourth quadrant. Find the value of 13 sin θ + 13 cos θ without a calculator.", answer: "7", topic: "Trig equations & Cartesian plane" }
      ]
    },
    {
      id: 502,
      chapter: 5,
      name: "Solving right-angled triangles",
      fullName: "Two-dimensional problems involving right-angled triangles, angles of elevation and depression",
      lesson: {
        heading: "Solving two-dimensional right-angled triangle problems",
        sub: "Chapter 5 · Topic 3",
        body: `
          <p>Trigonometry becomes a practical tool for finding <strong>unknown sides and angles</strong> in real-world 2D situations — heights of buildings, distances across rivers, ladder problems, and more.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Angles of elevation and depression</div>
            <p>
              <strong>Angle of elevation</strong> — measured upward from the horizontal to a point above (e.g. looking up at a flagpole top).<br>
              <strong>Angle of depression</strong> — measured downward from the horizontal to a point below (e.g. looking down from a cliff).<br>
              These two angles are <strong>equal</strong> when measured between the same two points (alternate angles, horizontal lines are parallel).
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":300,"h":170,"pts":{"C":[0,3],"F":[0,0],"B":[6,0],"H":[6,3]},"seg":[["F","C"],["F","B"],["C","B","ac"],["C","H","mu dash"]],"ang":[["H","C","B","θ","hl",26],["F","B","C","θ","gn",26]],"lab":{"C":"nw","F":"sw","B":"se","H":"ne"},"cap":"From C the angle of depression to B equals the angle of elevation from B to C (alternate angles)"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 General method</div>
            <p>
              1. Draw and label a clear diagram.<br>
              2. Identify the right angle and mark the given angle and side(s).<br>
              3. Choose the ratio (sin, cos, or tan) that connects what you know to what you want.<br>
              4. Solve algebraically, using a calculator for non-special angles.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Height of a tree</div>
            <p>
              From a point 20 m from the base of a tree, the angle of elevation to the top is 35°. Find the height of the tree.<br>
              <span class="math">tan 35° = height / 20</span><br>
              <span class="math">height = 20 × tan 35° ≈ 20 × 0.7002 ≈ 14.0 m</span>
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":190,"pts":{"O":[0,0],"B":[20,0],"T":[20,14]},"poly":[["O","B","T","fl"]],"seg":[["O","B","ln",null,"20 m"],["B","T","ln",null,"h"],["O","T","ac"]],"ra":[["O","B","T"]],"ang":[["B","O","T","35°","gn",26]],"nolab":["O","B","T"],"cap":"h = 20 tan 35°"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Two triangles combined</div>
            <p>
              A ladder leans against a wall, reaching 8 m up, making a 60° angle with the ground. How far is the foot of the ladder from the wall?<br>
              <span class="math">cos 60° = distance / length</span> — but we need the ladder's length first.<br>
              <span class="math">sin 60° = 8/length → length = 8/sin 60° ≈ 9.24 m</span><br>
              <span class="math">distance = length × cos 60° ≈ 9.24 × 0.5 ≈ 4.62 m</span>
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":220,"h":220,"pts":{"F":[0,0],"W":[4.62,0],"T":[4.62,8]},"poly":[["F","W","T","fl"]],"seg":[["F","W","ln",null,"d"],["W","T","ln",null,"8 m"],["F","T","ac"]],"ra":[["F","W","T"]],"ang":[["W","F","T","60°","gn",22]],"nolab":["F","W","T"],"cap":"8 / sin 60° gives the ladder; × cos 60° gives d"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 Rounding</div>
            <p>Unless told otherwise, round final answers to <strong>one or two decimal places</strong>. Keep unrounded values during intermediate steps to avoid compounding rounding errors.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Find an angle: a ramp rises 1,2 m over 5 m of level ground</div><div class="mf-fig" data-fig='{"t":"geo","w":280,"h":120,"pts":{"A":[0,0],"B":[5,0],"C":[5,1.2]},"poly":[["A","B","C","fl"]],"seg":[["A","B","ln",null,"5 m"],["B","C","ln",null,"1,2 m"],["A","C","ac"]],"ra":[["A","B","C"]],"ang":[["B","A","C","θ","gn",40]],"nolab":["A","B","C"],"pad":44}'></div><div class="example-step"><span class="step-num">1</span><span>You know the opposite and the adjacent side: tan θ = 1,2/5 = 0,24.</span></div><div class="example-step"><span class="step-num">2</span><span>Use the tan⁻¹ key of the calculator (SHIFT or 2nd, then tan): θ = tan⁻¹(0,24) = 13,5°.</span></div><div class="example-step"><span class="step-num">3</span><span>With the hypotenuse, use sin⁻¹ or cos⁻¹ in the same way.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Two angles of elevation: 25° from A, and 40° from B, which is 30 m closer</div><div class="mf-fig" data-fig='{"t":"geo","w":300,"h":180,"pts":{"A":[0,0],"B":[30,0],"F":[67.53,0],"T":[67.53,31.49]},"seg":[["A","B","ln",null,"30 m"],["B","F","ln",null,"d"],["F","T","ln",null,"h"],["A","T","ac"],["B","T","ac"]],"ra":[["B","F","T"]],"ang":[["F","A","T","25°","gn",34],["F","B","T","40°","or",24]],"lab":{"A":"sw","B":"s","F":"se","T":"ne"}}'></div><div class="example-step"><span class="step-num">1</span><span>The two triangles share the height h. From B: d = h/tan 40° = 1,192h.</span></div><div class="example-step"><span class="step-num">2</span><span>From A: d + 30 = h/tan 25° = 2,145h.</span></div><div class="example-step"><span class="step-num">3</span><span>Subtract: 30 = 2,145h − 1,192h = 0,953h, so h = 31,5 m.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Always check whether the given angle is at the top (depression, looking down) or at your position on the ground (elevation, looking up) — drawing the diagram prevents mixing up which side is opposite/adjacent.</span></div>
        `
      },
      questions: [
        {
          type: "input",
          text: "From a point 15 m from a building's base, the angle of elevation to the top is 40°. Find the height (2 d.p.).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":210,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[15,0],\"C\":[15,12.59]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"15 m\"],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ac\",null,null]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"40°\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          answer: "12.59",
          altAnswers: ["12.6"],
          topic: "Solving right-angled triangles"
        },
        {
          type: "mc",
          text: "The angle of depression from a lighthouse top to a boat equals:",
          options: ["The angle of elevation from the boat to the lighthouse top", "90° minus the angle of elevation", "Twice the angle of elevation", "It cannot be compared"],
          answer: 0,
          topic: "Solving right-angled triangles"
        },
        {
          type: "input",
          text: "A ladder 5 m long leans against a wall, making a 70° angle with the ground. How high up the wall does it reach (2 d.p.)?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":180,\"h\":240,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[1.71,0],\"C\":[1.71,4.7]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ac\",null,\"5 m\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"70°\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          answer: "4.70",
          altAnswers: ["4.7"],
          topic: "Solving right-angled triangles"
        },
        {
          type: "mc",
          text: "A right-angled triangle has hypotenuse 10 and one angle 25°. Which ratio directly gives the side adjacent to 25°?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":160,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[9.06,0],\"C\":[9.06,4.23]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ac\",null,\"10\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"25°\",\"gn\",34]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["cos 25° = adjacent/10", "sin 25° = adjacent/10", "tan 25° = adjacent/10", "cos 25° = 10/adjacent"],
          answer: 0,
          topic: "Solving right-angled triangles"
        },
        {
          type: "input",
          text: "A kite string is 30 m long and makes an angle of 50° with the horizontal ground. Find the kite's height above the ground (2 d.p.).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":230,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[19.28,0],\"C\":[19.28,22.98]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ac\",null,\"30 m\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"50°\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          answer: "22.98",
          altAnswers: ["22.99", "23.0", "23"],
          topic: "Solving right-angled triangles"
        },
        {
          type: "input",
          text: "From point A, the angle of elevation to the top of a tower is 30°. From point B, 20 m closer to the tower on the same straight line, the angle of elevation is 50°. Find the height of the tower (2 d.p.).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":190,\"pad\":26,\"pts\":{\"A\":[0,0],\"B\":[20,0],\"F\":[38.79,0],\"T\":[38.79,22.4]},\"seg\":[[\"A\",\"B\",\"ln\",null,\"20 m\"],[\"B\",\"F\"],[\"F\",\"T\"],[\"A\",\"T\",\"ac\"],[\"B\",\"T\",\"ac\"]],\"ra\":[[\"B\",\"F\",\"T\"]],\"ang\":[[\"F\",\"A\",\"T\",\"30°\",\"gn\",34],[\"F\",\"B\",\"T\",\"50°\",\"or\",24]],\"nolab\":[\"F\",\"T\"],\"lab\":{\"A\":\"sw\",\"B\":\"s\"}}'></div>",
          answer: "22.40",
          altAnswers: ["22.4"],
          topic: "Solving right-angled triangles"
        },
        { type: "input", text: "A ladder makes an angle of 65° with the ground and reaches 6 m up a vertical wall. How long is the ladder, to 2 decimal places? (m)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":240,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[2.8,0],\"C\":[2.8,6]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"6 m\"],[\"A\",\"C\",\"ac\",null,null]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"65°\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>", answer: "6.62", altAnswers: ["6,62"], topic: "Solving right-angled triangles" }
      ]
    },
    {
      id: 503,
      chapter: 5,
      name: "Reciprocal ratios & trig identities",
      fullName: "Working with cosec, sec, cot, and the fundamental trigonometric identity",
      lesson: {
        heading: "Reciprocal ratios and the fundamental trig identity",
        sub: "Chapter 5 · Topic 4",
        body: `
          <p>The reciprocal ratios <strong>cosec, sec,</strong> and <strong>cot</strong> appear specifically in the Grade 10 curriculum. Combined with the fundamental identity, they let you evaluate expressions without a calculator.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Reciprocal ratio definitions</div>
            <p>
              <span class="math">cosec θ = 1/sin θ = hypotenuse/opposite</span><br>
              <span class="math">sec θ = 1/cos θ = hypotenuse/adjacent</span><br>
              <span class="math">cot θ = 1/tan θ = adjacent/opposite</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 The fundamental identity</div>
            <p>
              <span class="math">sin²θ + cos²θ = 1</span> for any angle θ.<br>
              This lets you find one ratio if you know another, without a calculator — just be careful with the sign (use the quadrant to decide + or −).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Find sec θ given sin θ</div>
            <p>
              If <span class="math">sin θ = 5/13</span> and θ is acute, find <span class="math">sec θ</span>.<br>
              <span class="math">cos²θ = 1 − sin²θ = 1 − 25/169 = 144/169 → cos θ = 12/13</span><br>
              <span class="math">sec θ = 1/cos θ = 13/12</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Using the identity — 5sin θ + 4 = 0, θ in Quadrant III</div>
            <p>
              <span class="math">sin θ = −4/5</span>, so <span class="math">sin²θ = 16/25</span>.<br>
              By the identity: <span class="math">cos²θ = 1 − 16/25 = 9/25</span>, so <span class="math">cos θ = ±3/5</span>.<br>
              In Quadrant III cosine is negative: <span class="math">cos θ = −3/5</span> and <span class="math">tan θ = sin θ / cos θ = (−4/5) ÷ (−3/5) = 4/3</span>.<br>
              The identity gives cos θ without ever finding the size of θ.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Working without a calculator</div>
            <p>Many "no calculator" questions are testing whether you recognise the identity applies directly, rather than requiring you to actually compute θ. Always look for a shortcut before grinding through the algebra.</p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Remember which ratio is the reciprocal of which: co<em>sec</em>ant pairs with <em>sin</em>e, <em>sec</em>ant pairs with <em>cos</em>ine (not the other way round) — a very common mix-up.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "cosec θ is the reciprocal of:",
          options: ["sin θ", "cos θ", "tan θ", "cot θ"],
          answer: 0,
          topic: "Reciprocal ratios & trig identities"
        },
        {
          type: "input",
          text: "If cos θ = 4/5 (θ acute), find sec θ as a fraction.",
          answer: "5/4",
          topic: "Reciprocal ratios & trig identities"
        },
        {
          type: "mc",
          text: "Using the identity, if sin θ = 0.6, then cos²θ =",
          options: ["0.64", "0.36", "0.4", "0.8"],
          answer: 0,
          topic: "Reciprocal ratios & trig identities"
        },
        {
          type: "input",
          text: "If tan θ = 3/4 (θ acute), find cot θ as a fraction.",
          answer: "4/3",
          topic: "Reciprocal ratios & trig identities"
        },
        {
          type: "mc",
          text: "For any angle θ where defined, sin²θ + cos²θ equals:",
          options: ["1", "0", "θ", "2sinθcosθ"],
          answer: 0,
          topic: "Reciprocal ratios & trig identities"
        },
        {
          type: "input",
          text: "Given 5cosθ − 3 = 0 and θ is acute, find tanθ as a fraction.",
          answer: "4/3",
          topic: "Reciprocal ratios & trig identities"
        },
        { type: "input", text: "Given 5 cos θ + 3 = 0 and 180° < θ < 360°, find the value of sin θ + tan θ without a calculator. Give a fraction.", answer: "8/15", topic: "Reciprocal ratios & trig identities" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 5 Workbook — Trigonometry",
    questions: [
      {
        number: 1,
        text: "In △ABC with right angle at C, AB = 10 and BC = 6.",
        parts: [
          { label: "a", text: "Calculate AC.", marks: 2 },
          { label: "b", text: "Write down sin A, cos A, and tan A as fractions.", marks: 3 },
          { label: "c", text: "Find the size of angle A (to the nearest degree).", marks: 2 }
        ]
      },
      {
        number: 2,
        text: "Evaluate without a calculator (show all steps):",
        parts: [
          { label: "a", text: "sin 60° · cos 30° − sin 30° · cos 60°", marks: 3 },
          { label: "b", text: "(tan 45° + sin 60°) / cos 30°", marks: 3 },
          { label: "c", text: "cos²45° − sin²45°", marks: 2 }
        ]
      },
      {
        number: 3,
        text: "Point P(−5, 12) lies on the terminal arm of angle θ.",
        parts: [
          { label: "a", text: "Calculate r.", marks: 2 },
          { label: "b", text: "In which quadrant does P lie?", marks: 1 },
          { label: "c", text: "Determine sin θ, cos θ, and tan θ.", marks: 3 }
        ]
      },
      {
        number: 4,
        text: "Solve for θ ∈ [0°; 360°]:",
        parts: [
          { label: "a", text: "sin θ = √3/2", marks: 3 },
          { label: "b", text: "cos θ = −1/2", marks: 3 },
          { label: "c", text: "2tan θ + 2 = 0", marks: 4 }
        ]
      },
      {
        number: 5,
        text: "A surveyor stands at three different points along a straight line from the base of a tall building and measures the angle of elevation to the top at each point. The results are recorded below: <br>Distance from building: 10 m, angle of elevation 71,6°.<br>Distance from building: 20 m, angle of elevation 56,3°.<br>Distance from building: 30 m, angle of elevation 45,0°.",
        parts: [
          { label: "a", text: "Using the reading at 30 m, calculate the height of the building.", marks: 2 },
          { label: "b", text: "Using the reading at 10 m, calculate the height of the building. Is it consistent with your answer to (a)?", marks: 3 },
          { label: "c", text: "Using the height found above, predict the angle of elevation that would be measured from a point 15 m from the building (2 d.p.).", marks: 3 }
        ]
      },
      { number: 6, text: "<strong>Exam-style question</strong> — Answer (a) and (b) without a calculator.", parts: [{ label: "a", text: "Evaluate (sin 30° + cos 60°)/tan 45°.", marks: 3 }, { label: "b", text: "If 5 sin θ − 3 = 0 and θ is acute, use a sketch to determine cos θ and tan θ.", marks: 4 }, { label: "c", text: "Solve for x (0° ≤ x ≤ 90°), correct to one decimal place: 2 cos x = 1,4", marks: 2 }, { label: "d", text: "Solve for x (0° &lt; x &lt; 80°), correct to one decimal place: tan(x + 10°) = 1,5", marks: 2 }, { label: "e", text: "A 6 m ladder leans against a wall and makes an angle of 65° with the ground. Calculate how high up the wall the ladder reaches.", marks: 3 }] }
    ],
    answers: {
      1: {
        a: "AC = √(100−36) = 8",
        b: "sin A = 6/10 = 3/5; cos A = 8/10 = 4/5; tan A = 6/8 = 3/4",
        c: "A = sin⁻¹(0.6) ≈ 37°"
      },
      2: {
        a: "(√3/2)(√3/2)−(1/2)(1/2) = 3/4−1/4 = 1/2",
        b: "(1+√3/2)/(√3/2) = 2/√3 + 1 = 2√3/3 + 1",
        c: "1/2 − 1/2 = 0"
      },
      3: {
        a: "r = 13",
        b: "Quadrant 2",
        c: "sin θ = 12/13; cos θ = −5/13; tan θ = −12/5"
      },
      4: {
        a: "θ = 60° or 120°",
        b: "θ = 120° or 240°",
        c: "tan θ = −1 → θ = 135° or 315°"
      },
      5: {
        a: "tan45° = h/30 → h = 30×tan45° = 30 m",
        b: "tan71,6° = h/10 → h = 10×tan71,6° ≈ 30 m — yes, consistent with (a)",
        c: "tanθ = 30/15 = 2 → θ = tan⁻¹(2) ≈ 63,43°"
      },
      6: { a: "(½ + ½)/1 = 1", b: "sin θ = 3/5: opposite 3, hypotenuse 5, so adjacent = √(25 − 9) = 4; cos θ = 4/5; tan θ = 3/4", c: "cos x = 0,7 → x = 45,6°", d: "x + 10° = 56,3° → x = 46,3°", e: "sin 65° = h/6 → h = 6 sin 65° = 5,44 m" }
    }
  }
});
