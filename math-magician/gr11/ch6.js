// Math Magician — Grade 11, Chapter 6
// Trigonometry — Identities, Reduction, Sine/Cosine/Area Rules

MathMagician.registerChapter(6, {
  topics: [
    {
      id: 600,
      chapter: 6,
      name: "Trig identities & reduction formulae",
      fullName: "Trigonometric identities, reduction formulae, and solving equations",
      lesson: {
        heading: "Trig identities and reduction formulae",
        sub: "Chapter 6 · Topic 1",
        body: `
          <p>Grade 11 introduces <strong>identities</strong> and the <strong>reduction formulae</strong> for all four quadrants. (Compound angle identities follow in Grade 12.)</p>

          <div class="def-box">
            <div class="def-box-title">📖 Fundamental identities</div>
            <p>
              <strong>Quotient:</strong> <span class="math">tan θ = sin θ / cos θ</span><br>
              <strong>Pythagorean:</strong> <span class="math">sin²θ + cos²θ = 1</span><br>
              Derived: <span class="math">sin²θ = 1 − cos²θ</span> and <span class="math">cos²θ = 1 − sin²θ</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Reduction formulae (full set)</div>
            <p>
              <strong>Supplementary (180° − θ):</strong> sin(180°−θ) = sinθ; cos(180°−θ) = −cosθ<br>
              <strong>Co-supplementary (180° + θ):</strong> sin(180°+θ) = −sinθ; cos(180°+θ) = −cosθ<br>
              <strong>Reflex (360° − θ):</strong> sin(360°−θ) = −sinθ; cos(360°−θ) = cosθ<br>
              <strong>Negative angles:</strong> sin(−θ) = −sinθ; cos(−θ) = cosθ<br>
              <strong>Co-ratio (90° ± θ):</strong> sin(90°−θ) = cosθ; cos(90°−θ) = sinθ
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":260,"view":[-4.2,-4.2,4.2,4.2],"axes":{"o":false},"circ":[["O",3,"mu"]],"pts":{"O":[0,0],"P1":[2.4575,1.7207],"P2":[-2.4575,1.7207],"P3":[-2.4575,-1.7207],"P4":[2.4575,-1.7207],"X":[3.6,0],"Xm":[-3.6,0]},"nolab":["O","X","Xm"],"names":{"P1":"θ","P2":"180° − θ","P3":"180° + θ","P4":"360° − θ"},"lab":{"P1":"ne","P2":"nw","P3":"sw","P4":"se"},"seg":[["O","P1","ac"],["O","P2","gn"],["O","P3","or"],["O","P4","hl"]],"dots":["P1","P2","P3","P4"],"txt":[[2.6,3.7,"A","gn"],[-2.6,3.7,"S","gn"],[-2.6,-3.9,"T","gn"],[2.6,-3.9,"C","gn"]],"cap":"Each angle has the same reference angle θ; CAST gives the sign in each quadrant"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Prove an identity</div>
            <p>Prove: <span class="math">(1 − sin²x)/cos x = cos x</span><br>
            LHS = <span class="math">cos²x / cos x = cos x</span> = RHS ✓<br><br>
            Always work on ONE side only. Never cross-multiply in a proof.</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Simplify using reduction</div>
            <p><span class="math">sin(180° + x) · cos(360° − x) / tan(−x)</span><br>
            <span class="math">= (−sin x)(cos x) / (−tan x)</span><br>
            <span class="math">= (−sin x · cos x) / (−sin x/cos x)</span><br>
            <span class="math">= cos²x</span></p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Tan and 90° + θ: simplify cos(90° + x) · tan(180° − x) / sin(180° + x)</div><div class="example-step"><span class="step-num">1</span><span>tan(180° + x) = tan x, tan(180° − x) = −tan x, tan(360° − x) = −tan x and tan(−x) = −tan x.</span></div><div class="example-step"><span class="step-num">2</span><span>sin(90° + x) = cos x and cos(90° + x) = −sin x.</span></div><div class="example-step"><span class="step-num">3</span><span>So the expression is (−sin x)(−tan x) / (−sin x).</span></div><div class="example-step"><span class="step-num">4</span><span>= −tan x.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Prove 1/(1 − cos θ) + 1/(1 + cos θ) = 2/sin²θ</div><div class="example-step"><span class="step-num">1</span><span>Add the fractions on the left: [(1 + cos θ) + (1 − cos θ)] / [(1 − cos θ)(1 + cos θ)].</span></div><div class="example-step"><span class="step-num">2</span><span>The top is 2. The bottom is 1 − cos²θ = sin²θ.</span></div><div class="example-step"><span class="step-num">3</span><span>LHS = 2/sin²θ = RHS.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Show that tan²θ + 1 = 1/cos²θ</div><div class="example-step"><span class="step-num">1</span><span>Write tan as sin over cos: tan²θ + 1 = sin²θ/cos²θ + cos²θ/cos²θ.</span></div><div class="example-step"><span class="step-num">2</span><span>= (sin²θ + cos²θ)/cos²θ = 1/cos²θ.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Reduction Formula Reference</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Select an angle form — see the reduction result and the rule applied.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Function</div>
                <select id="g11c6func" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="sin">sin</option><option value="cos">cos</option><option value="tan">tan</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Form</div>
                <select id="g11c6form" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="180m">180° − θ</option>
                  <option value="180p">180° + θ</option>
                  <option value="360m">360° − θ</option>
                  <option value="neg">−θ</option>
                  <option value="90m">90° − θ</option>
                  <option value="90p">90° + θ</option>
                </select>
              </div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">θ value (°)</div><input id="g11c6theta" type="number" value="30" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c6Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Reduce</button>
            </div>
            <div id="g11c6Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const rules={
                sin:{
                  '180m':{sign:1,fn:'sin',rule:'sin(180°−θ) = sinθ'},
                  '180p':{sign:-1,fn:'sin',rule:'sin(180°+θ) = −sinθ'},
                  '360m':{sign:-1,fn:'sin',rule:'sin(360°−θ) = −sinθ'},
                  'neg':{sign:-1,fn:'sin',rule:'sin(−θ) = −sinθ'},
                  '90m':{sign:1,fn:'cos',rule:'sin(90°−θ) = cosθ'},
                  '90p':{sign:1,fn:'cos',rule:'sin(90°+θ) = cosθ'}
                },
                cos:{
                  '180m':{sign:-1,fn:'cos',rule:'cos(180°−θ) = −cosθ'},
                  '180p':{sign:-1,fn:'cos',rule:'cos(180°+θ) = −cosθ'},
                  '360m':{sign:1,fn:'cos',rule:'cos(360°−θ) = cosθ'},
                  'neg':{sign:1,fn:'cos',rule:'cos(−θ) = cosθ'},
                  '90m':{sign:1,fn:'sin',rule:'cos(90°−θ) = sinθ'},
                  '90p':{sign:-1,fn:'sin',rule:'cos(90°+θ) = −sinθ'}
                },
                tan:{
                  '180m':{sign:-1,fn:'tan',rule:'tan(180°−θ) = −tanθ'},
                  '180p':{sign:1,fn:'tan',rule:'tan(180°+θ) = tanθ'},
                  '360m':{sign:-1,fn:'tan',rule:'tan(360°−θ) = −tanθ'},
                  'neg':{sign:-1,fn:'tan',rule:'tan(−θ) = −tanθ'},
                  '90m':{sign:null,fn:'cot',rule:'tan(90°−θ) = cotθ = 1/tanθ'},
                  '90p':{sign:null,fn:'cot',rule:'tan(90°+θ) = −cotθ = −1/tanθ'}
                }
              };
              const formLabels={'180m':'180°−θ','180p':'180°+θ','360m':'360°−θ','neg':'−θ','90m':'90°−θ','90p':'90°+θ'};
              function calc(){
                const fn=document.getElementById('g11c6func').value;
                const form=document.getElementById('g11c6form').value;
                const theta=parseFloat(document.getElementById('g11c6theta').value);
                const out=document.getElementById('g11c6Out');
                const r=rules[fn][form];
                const rad=theta*Math.PI/180;
                const trig={sin:Math.sin(rad),cos:Math.cos(rad),tan:Math.tan(rad),cot:1/Math.tan(rad)};
                const orig=trig[fn];
                const reduced=r.sign===null?trig[r.fn]:(r.sign*trig[r.fn]);
                let html='<span style="color:rgba(221,225,240,0.62);">Rule: </span><span style="color:#fcd34d;">'+r.rule+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">'+fn+'('+formLabels[form]+') for θ = '+theta+'° → </span>';
                html+='<span style="color:rgba(221,225,240,0.62);">'+(r.sign===-1?'−':r.sign===1?'':'')+r.fn+'('+theta+'°) = </span>';
                html+='<span style="color:#6ee7b7;">'+parseFloat(reduced.toFixed(6))+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Verify: '+fn+'('+(form==='180m'?180-theta:form==='180p'?180+theta:form==='360m'?360-theta:form==='neg'?-theta:form==='90m'?90-theta:90+theta)+'°) = </span>';
                const angle=(form==='180m'?180-theta:form==='180p'?180+theta:form==='360m'?360-theta:form==='neg'?-theta:form==='90m'?90-theta:90+theta)*Math.PI/180;
                const actual=fn==='sin'?Math.sin(angle):fn==='cos'?Math.cos(angle):Math.tan(angle);
                html+='<span style="color:#6ee7b7;">'+parseFloat(actual.toFixed(6))+' ✓</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c6Btn').addEventListener('click',calc);
              document.getElementById('g11c6theta').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g11c6func').addEventListener('change',calc);
              document.getElementById('g11c6form').addEventListener('change',calc);

            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Co-ratios (90° ± θ): sin↔cos swap. All other reductions (180° ± θ, 360° − θ, −θ): same ratio, sign determined by the quadrant of the original angle.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Prove (1 − cos²x)/(sin x cos x) = tan x and state where it is undefined</div><div class="example-step"><span class="step-num">1</span><span>LHS = sin²x/(sin x cos x) (since 1 − cos²x = sin²x).</span></div><div class="example-step"><span class="step-num">2</span><span>= sin x/cos x = tan x = RHS.</span></div><div class="example-step"><span class="step-num">3</span><span>Undefined where sin x cos x = 0: sin x = 0 or cos x = 0.</span></div><div class="example-step"><span class="step-num">4</span><span>For x ∈ [0°; 360°]: x = 0°, 90°, 180°, 270°, 360°.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Work on one side only; do not move terms across the equals sign as if solving an equation.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "cos(180° + θ) equals:",
          options: ["cosθ", "−cosθ", "sinθ", "−sinθ"],
          answer: 1,
          topic: "Trig identities & reduction formulae"
        },
        {
          type: "mc",
          text: "Simplify: sin(360° − x) / cos(−x)",
          options: ["−tanx", "tanx", "−1", "1"],
          answer: 0,
          topic: "Trig identities & reduction formulae"
        },
        {
          type: "mc",
          text: "sin(90° − x) equals:",
          options: ["sinx", "−sinx", "cosx", "−cosx"],
          answer: 2,
          topic: "Trig identities & reduction formulae"
        },
        {
          type: "mc",
          text: "Which identity is NOT correct?",
          options: ["sin²θ + cos²θ = 1", "tanθ = cosθ/sinθ", "1 − sin²θ = cos²θ", "tan²θ + 1 = 1/cos²θ"],
          answer: 1,
          topic: "Trig identities & reduction formulae"
        },
        {
          type: "mc",
          text: "sin(180° − 30°) equals:",
          options: ["−sin30°", "cos30°", "sin30°", "−cos30°"],
          answer: 2,
          topic: "Trig identities & reduction formulae"
        },
        {
          type: "mc",
          text: "Simplify: sin(180° − x) · cos(−x) / sin(90° + x)",
          options: ["sinx", "cosx", "tanx", "1"],
          answer: 0,
          topic: "Trig identities & reduction formulae"
        }
      ]
    },
    {
      id: 601,
      chapter: 6,
      name: "Sine rule, cosine rule & area rule",
      fullName: "The sine rule, cosine rule, and area rule for non-right-angled triangles",
      lesson: {
        heading: "Sine rule, cosine rule, and area rule",
        sub: "Chapter 6 · Topic 2",
        body: `
          <p>These three rules extend trigonometry to <strong>any triangle</strong> (not just right-angled).</p>

          <div class="def-box">
            <div class="def-box-title">📖 Area rule</div>
            <p>
              Area = ½ab·sinC (where C is the included angle between sides a and b)<br>
              Use when: <strong>two sides and included angle (SAS)</strong> are known.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Sine rule</div>
            <p>
              <span class="math">a/sinA = b/sinB = c/sinC</span><br><br>
              Use when: AAS or SSA (two angles + one side, or two sides + non-included angle).<br>
              <strong>Watch for the ambiguous case</strong> (SSA) — may give two solutions.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Cosine rule</div>
            <p>
              <span class="math">a² = b² + c² − 2bc·cosA</span><br>
              Rearranged: <span class="math">cosA = (b² + c² − a²) / 2bc</span><br><br>
              Use when: <strong>SAS</strong> (two sides + included angle) or <strong>SSS</strong> (three sides).
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":190,"pts":{"A":[0,0],"B":[6,0],"C":[2,3.5]},"poly":[["A","B","C","fl"]],"seg":[["A","B","ln",null,"c"],["B","C","ln",null,"a"],["C","A","ln",null,"b"]],"lab":{"A":"sw","B":"se","C":"n"},"cap":"Side a is opposite ∠A, b opposite ∠B, c opposite ∠C"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Cosine rule</div>
            <p>In △ABC: a = 8, b = 6, C = 60°. Find c.<br>
            <span class="math">c² = 64 + 36 − 2(8)(6)cos60° = 100 − 96(½) = 100 − 48 = 52</span><br>
            <span class="math">c = √52 = 2√13 ≈ 7.21</span></p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":240,"h":190,"pts":{"C":[0,0],"B":[8,0],"A":[3,5.196152422706632]},"poly":[["A","B","C","fl"]],"seg":[["C","B","ln",null,"a = 8"],["C","A","ln",null,"b = 6"],["A","B","ac",null,"c = ?"]],"ang":[["B","C","A","60°","gn",20]],"lab":{"C":"sw","B":"se","A":"n"},"cap":"Two sides and the included angle: use the cosine rule"}'></div>


          <div class="example-box"><div class="example-box-title">✏️ Example: Sine rule for a side: ∠A = 40°, ∠B = 75° and a = 12 cm. Find b</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":190,"pad":30,"pts":{"A":[0,0],"B":[16.92,0],"C":[13.812,11.589]},"poly":[["A","B","C","fl"]],"seg":[["A","B","ln",null,null],["B","C","ln",null,"12"],["A","C","ln",null,"b"]],"ang":[["B","A","C","40°","gn",24],["C","B","A","75°","or",18]],"ra":[],"lab":{"A":"sw","B":"se","C":"n"},"nolab":[]}'></div><div class="example-step"><span class="step-num">1</span><span>You know a side and the angle opposite it, so use the sine rule: b/sin 75° = 12/sin 40°.</span></div><div class="example-step"><span class="step-num">2</span><span>b = 12 sin 75° ÷ sin 40° = 18,03 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Sine rule for an angle: a = 9, c = 7 and ∠A = 80°. Find ∠C</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":210,"pad":30,"pts":{"A":[0,0],"B":[7,0],"C":[1.394,7.908]},"poly":[["A","B","C","fl"]],"seg":[["A","B","ln",null,"7"],["B","C","ln",null,"9"],["A","C","ln",null,null]],"ang":[["B","A","C","80°","gn",18],["A","C","B","?","or",22]],"ra":[],"lab":{"A":"sw","B":"se","C":"n"},"nolab":[]}'></div><div class="example-step"><span class="step-num">1</span><span>Put the angles on top: sin C/7 = sin 80°/9.</span></div><div class="example-step"><span class="step-num">2</span><span>sin C = 7 sin 80° ÷ 9 = 0,766, so ∠C = 50,0°.</span></div><div class="example-step"><span class="step-num">3</span><span>180° − 50° = 130° has the same sine. But 80° + 130° = 210°, which is too big for a triangle. So ∠C = 50,0°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Area rule: a = 8 cm, b = 11 cm and ∠C = 35°</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":190,"pad":30,"pts":{"C":[0,0],"B":[8,0],"A":[9.011,6.309]},"poly":[["C","B","A","fl"]],"seg":[["C","B","ln",null,"8"],["B","A","ln",null,null],["C","A","ln",null,"11"]],"ang":[["B","C","A","35°","gn",26]],"ra":[],"lab":{"C":"sw","B":"se","A":"n"},"nolab":[]}'></div><div class="example-step"><span class="step-num">1</span><span>∠C is between the two sides, so Area = ½ab sin C.</span></div><div class="example-step"><span class="step-num">2</span><span>Area = ½ × 8 × 11 × sin 35° = 25,24 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Three sides known: 4, 5 and 6. Find the largest angle and the area</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":190,"pad":30,"pts":{"P":[0,0],"Q":[5,0],"R":[0.5,3.969]},"poly":[["P","Q","R","fl"]],"seg":[["P","Q","ln",null,"5"],["Q","R","ln",null,"6"],["P","R","ln",null,"4"]],"ang":[["Q","P","R","θ","gn",18]],"ra":[],"lab":{"P":"sw","Q":"se","R":"n"},"nolab":["P","Q","R"]}'></div><div class="example-step"><span class="step-num">1</span><span>The largest angle is opposite the longest side, 6. Cosine rule: cos θ = (4² + 5² − 6²)/(2 × 4 × 5) = 5/40 = 0,125.</span></div><div class="example-step"><span class="step-num">2</span><span>θ = cos⁻¹(0,125) = 82,8°.</span></div><div class="example-step"><span class="step-num">3</span><span>θ is between the sides 4 and 5, so area = ½ × 4 × 5 × sin 82,8° = 9,92 square units.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Across a river: A and B are 100 m apart, ∠A = 48° and ∠B = 65°. How wide is the river?</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":190,"pad":30,"pts":{"A":[0,0],"B":[100,0],"T":[65.883,73.17],"F":[65.883,0]},"poly":[["A","B","T","fl"]],"seg":[["A","B","ln",null,"100 m"],["B","T","ln",null,null],["A","T","ln",null,null],["T","F","mu dash"]],"ang":[["B","A","T","48°","gn",22],["T","B","A","65°","or",18]],"ra":[["B","F","T"]],"lab":{"A":"sw","B":"se","T":"n"},"nolab":["F"]}'></div><div class="example-step"><span class="step-num">1</span><span>The angle at the tree is 180° − 48° − 65° = 67°.</span></div><div class="example-step"><span class="step-num">2</span><span>Sine rule: AT = 100 sin 65° ÷ sin 67° = 98,46 m.</span></div><div class="example-step"><span class="step-num">3</span><span>The width is perpendicular to AB, so use the right-angled triangle: width = 98,46 × sin 48° = 73,17 m.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Triangle Rule Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Select a rule, enter the known values — get the missing side/angle/area.</p>
            <div style="display:flex;gap:8px;margin-bottom:12px;">
              <button id="g11c6t2area" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:13px;">Area rule</button>
              <button id="g11c6t2sine" style="background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;">Sine rule</button>
              <button id="g11c6t2cos" style="background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;">Cosine rule</button>
            </div>
            <div id="g11c6t2areaPanel">
              <p style="color:rgba(221,225,240,0.62);font-size:12px;margin-bottom:8px;">Area = ½·b·c·sinA (two sides + included angle)</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side b</div><input id="g11c6t2ab" type="number" value="7" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side c</div><input id="g11c6t2ac" type="number" value="5" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle A (°)</div><input id="g11c6t2aA" type="number" value="30" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <button id="g11c6t2areaBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
              </div>
            </div>
            <div id="g11c6t2sinePanel" style="display:none;">
              <p style="color:rgba(221,225,240,0.62);font-size:12px;margin-bottom:8px;">a/sinA = b/sinB: enter known side a, angle A, angle B → find b</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side a</div><input id="g11c6t2sa" type="number" value="10" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle A (°)</div><input id="g11c6t2sA" type="number" value="45" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle B (°)</div><input id="g11c6t2sB" type="number" value="60" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <button id="g11c6t2sineBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Find b</button>
              </div>
            </div>
            <div id="g11c6t2cosPanel" style="display:none;">
              <p style="color:rgba(221,225,240,0.62);font-size:12px;margin-bottom:8px;">c² = a² + b² − 2ab·cosC (SAS): enter a, b, angle C → find c</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side a</div><input id="g11c6t2ca" type="number" value="8" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side b</div><input id="g11c6t2cb" type="number" value="6" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle C (°)</div><input id="g11c6t2cC" type="number" value="60" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
                <button id="g11c6t2cosBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Find c</button>
              </div>
            </div>
            <div id="g11c6t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function setMode(m){
                ['area','sine','cos'].forEach(id=>{
                  document.getElementById('g11c6t2'+id+'Panel').style.display=id===m?'':'none';
                  const b=document.getElementById('g11c6t2'+id);
                  b.style.cssText=id===m?'background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:13px;':'background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;';
                });
                document.getElementById('g11c6t2Out').innerHTML='';
              }
              ['area','sine','cos'].forEach(id=>document.getElementById('g11c6t2'+id).addEventListener('click',()=>setMode(id)));
              document.getElementById('g11c6t2areaBtn').addEventListener('click',()=>{
                const b=gv('g11c6t2ab'),c=gv('g11c6t2ac'),A=gv('g11c6t2aA');
                const out=document.getElementById('g11c6t2Out');
                if([b,c,A].some(isNaN)||b<=0||c<=0||A<=0||A>=180){out.innerHTML='<span style="color:#fca5a5;">Enter valid positive values (angle 0°–180°).</span>';return;}
                const area=0.5*b*c*Math.sin(A*Math.PI/180);
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Area = ½·'+b+'·'+c+'·sin('+A+'°) = ½·'+b+'·'+c+'·'+f(Math.sin(A*Math.PI/180))+' = </span><span style="color:#6ee7b7;">'+f(area)+' units²</span>';
              });
              document.getElementById('g11c6t2sineBtn').addEventListener('click',()=>{
                const a=gv('g11c6t2sa'),A=gv('g11c6t2sA'),B=gv('g11c6t2sB');
                const out=document.getElementById('g11c6t2Out');
                if([a,A,B].some(isNaN)||a<=0||A<=0||B<=0||A+B>=180){out.innerHTML='<span style="color:#fca5a5;">Check values — angles must be positive and sum to less than 180°.</span>';return;}
                const b=a*Math.sin(B*Math.PI/180)/Math.sin(A*Math.PI/180);
                const C=180-A-B;
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">b/sin B = a/sin A → b = a·sinB/sinA = '+a+'·'+f(Math.sin(B*Math.PI/180))+'/'+f(Math.sin(A*Math.PI/180))+'</span><br><span style="color:#6ee7b7;">b = '+f(b)+'</span>  <span style="color:rgba(221,225,240,0.62);">∠C = 180°−'+A+'°−'+B+'° = '+C+'°</span>';
              });
              document.getElementById('g11c6t2cosBtn').addEventListener('click',()=>{
                const a=gv('g11c6t2ca'),b=gv('g11c6t2cb'),C=gv('g11c6t2cC');
                const out=document.getElementById('g11c6t2Out');
                if([a,b,C].some(isNaN)||a<=0||b<=0||C<=0||C>=180){out.innerHTML='<span style="color:#fca5a5;">Enter valid positive values.</span>';return;}
                const c2=a*a+b*b-2*a*b*Math.cos(C*Math.PI/180);
                const c=Math.sqrt(c2);
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">c² = '+a+'² + '+b+'² − 2('+a+')('+b+')cos('+C+'°) = '+f(a*a)+'+'+f(b*b)+'−'+f(2*a*b*Math.cos(C*Math.PI/180))+'</span><br><span style="color:rgba(221,225,240,0.62);">c² = '+f(c2)+'</span><br><span style="color:#6ee7b7;">c = '+f(c)+'</span>';
              });
              setMode('area');
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Which rule? Area rule: SAS (two sides + included angle). Sine rule: AAS or ASA. Cosine rule: SAS (to find the third side) or SSS (to find an angle).</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Area of △ABC where a = 7, b = 5, C = 30°:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":160,\"pad\":30,\"pts\":{\"C\":[0,0],\"B\":[7,0],\"A\":[4.33,2.5]},\"poly\":[[\"C\",\"B\",\"A\",\"fl\"]],\"seg\":[[\"C\",\"B\",\"ln\",null,\"7\"],[\"B\",\"A\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"5\"]],\"ang\":[[\"B\",\"C\",\"A\",\"30°\",\"gn\",30]],\"ra\":[],\"lab\":{\"C\":\"sw\",\"B\":\"se\",\"A\":\"n\"},\"nolab\":[]}'></div>",
          options: ["8.75", "17.5", "9.25", "15.16"],
          answer: 0,
          topic: "Sine rule, cosine rule & area rule"
        },
        {
          type: "mc",
          text: "In △PQR, p = 10, P = 45°, Q = 60°. Find q using the sine rule:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":210,\"pad\":30,\"pts\":{\"P\":[0,0],\"Q\":[12.25,0],\"R\":[9.659,9.659]},\"poly\":[[\"P\",\"Q\",\"R\",\"fl\"]],\"seg\":[[\"P\",\"Q\",\"ln\",null,null],[\"Q\",\"R\",\"ln\",null,\"10\"],[\"P\",\"R\",\"ln\",null,\"q\"]],\"ang\":[[\"Q\",\"P\",\"R\",\"45°\",\"gn\",22],[\"R\",\"Q\",\"P\",\"60°\",\"or\",18]],\"ra\":[],\"lab\":{\"P\":\"sw\",\"Q\":\"se\",\"R\":\"n\"},\"nolab\":[]}'></div>",
          options: ["q = 10sin60°/sin45°", "q = sin60°/10sin45°", "q = 10sin45°/sin60°", "q = 10/(sin45°·sin60°)"],
          answer: 0,
          topic: "Sine rule, cosine rule & area rule"
        },
        {
          type: "mc",
          text: "In △ABC, a = 5, b = 7, c = 6. cosA equals:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[5.001,4.898]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"6\"],[\"B\",\"C\",\"ln\",null,\"5\"],[\"A\",\"C\",\"ln\",null,\"7\"]],\"ang\":[[\"B\",\"A\",\"C\",\"?\",\"gn\",22]],\"ra\":[],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\"},\"nolab\":[]}'></div>",
          options: ["(49+36−25)/84", "(25+49−36)/70", "(25+36−49)/60", "(25+49+36)/84"],
          answer: 0,
          topic: "Sine rule, cosine rule & area rule"
        },
        {
          type: "input",
          text: "Area of △ABC: sides b = 4 and c = 6, included angle A = 90°. Find area.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[0,4]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"6\"],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ln\",null,\"4\"]],\"ang\":[],\"ra\":[[\"B\",\"A\",\"C\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"nw\"},\"nolab\":[]}'></div>",
          answer: "12",
          topic: "Sine rule, cosine rule & area rule"
        },
        {
          type: "mc",
          text: "The cosine rule is used when you have:",
          options: ["AAS", "SAS or SSS", "ASA", "AAA"],
          answer: 1,
          topic: "Sine rule, cosine rule & area rule"
        },
        {
          type: "input",
          text: "In triangle ABC, a = 10, c = 8, and A = 75°. Use the sine rule to find angle C (to the nearest degree).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":210,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[8,0],\"C\":[2.179,8.133]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"8\"],[\"B\",\"C\",\"ln\",null,\"10\"],[\"A\",\"C\",\"ln\",null,null]],\"ang\":[[\"B\",\"A\",\"C\",\"75°\",\"gn\",18],[\"A\",\"C\",\"B\",\"?\",\"or\",22]],\"ra\":[],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\"},\"nolab\":[]}'></div>",
          answer: "51",
          topic: "Sine rule, cosine rule & area rule"
        },
        { type: "input", text: "A triangle has sides 5, 7 and 8.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":190,\"pts\":{\"A\":[0,0],\"B\":[8,0],\"C\":[2.5,4.33]},\"seg\":[[\"A\",\"B\",null,null,\"8\"],[\"B\",\"C\",null,null,\"7\"],[\"C\",\"A\",null,null,\"5\"]]}'></div>Find its area, to 2 decimal places.", answer: "17.32", altAnswers: ["17,32","10√3"], topic: "Sine rule, cosine rule & area rule" }
      ]
    },
    {
      id: 602,
      chapter: 6,
      name: "Solving trigonometric equations",
      fullName: "Finding general solutions of trigonometric equations and solutions in a specified interval",
      lesson: {
        heading: "Solving trigonometric equations",
        sub: "Chapter 6 · Topic 3",
        body: `
          <p>Because sine, cosine and tangent are <strong>periodic</strong>, a trig equation has infinitely many solutions. Grade 11 introduces writing the <strong>general solution</strong>, and then restricting it to a given interval.</p>

          <div class="def-box">
            <div class="def-box-title">📖 General solutions</div>
            <p>
              If <span class="math">cos θ = cos α</span>, then <span class="math">θ = 360°n ± α</span>, n ∈ ℤ.<br>
              If <span class="math">sin θ = sin α</span>, then <span class="math">θ = 180°n + (−1)ⁿα</span>, n ∈ ℤ — or equivalently, <span class="math">θ = α + 360°n</span> or <span class="math">θ = (180° − α) + 360°n</span>.<br>
              If <span class="math">tan θ = tan α</span>, then <span class="math">θ = 180°n + α</span>, n ∈ ℤ (period 180°, only one family of solutions).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: General solution</div>
            <p>Solve <span class="math">sin θ = 0,5</span> for the general solution.<br>
            Reference angle: <span class="math">α = sin⁻¹(0,5) = 30°</span><br>
            <span class="math">θ = 30° + 360°n</span> or <span class="math">θ = 150° + 360°n</span>, n ∈ ℤ</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Restrict to an interval</div>
            <p>Solve <span class="math">cos θ = −0,6</span> for <span class="math">θ ∈ [0°; 360°]</span>.<br>
            Reference angle: <span class="math">α = cos⁻¹(0,6) ≈ 53,1°</span>. Since cos θ is negative, θ is in Quadrant 2 or 3:<br>
            <span class="math">θ = 180° − 53,1° = 126,9°</span> or <span class="math">θ = 180° + 53,1° = 233,1°</span></p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","free":true,"w":320,"h":190,"view":[0,-1.3,380,1.4],"axes":{"tx":90,"ty":0.5},"fn":[{"f":"Math.cos(x*Math.PI/180)","c":"ac"},{"f":"-0.6+0*x","c":"hl dash"}],"pts":{"P":[126.9,-0.6],"Q":[233.1,-0.6]},"dots":true,"names":{"P":"126,9°","Q":"233,1°"},"lab":{"P":"sw","Q":"se"},"cap":"y = cos θ meets y = −0,6 twice in [0° ; 360°]"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 Equations needing extra algebra first</div>
            <p>
              Some equations need factorising or an identity substitution before you can isolate a single trig ratio:<br>
              <span class="math">2sin²θ − sinθ − 1 = 0 → (2sinθ + 1)(sinθ − 1) = 0 → sinθ = −½ or sinθ = 1</span><br>
              Then solve each separately using the general solution rules above.<br><br>
              You may also be asked for which values of a variable an expression like <span class="math">1/(sinθ − 1)</span> is <strong>undefined</strong> — set the denominator to zero and exclude those θ.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Negative values: 2 sin θ = −√3 and tan θ = −1</div><div class="example-step"><span class="step-num">1</span><span>sin θ = −√3/2. The reference angle is 60°. Sine is negative in quadrants 3 and 4.</span></div><div class="example-step"><span class="step-num">2</span><span>θ = 180° + 60° + 360°n = 240° + 360°n, or θ = 360° − 60° + 360°n = 300° + 360°n, with n ∈ ℤ.</span></div><div class="example-step"><span class="step-num">3</span><span>tan θ = −1: the reference angle is 45°, and tan is negative in quadrant 2. θ = 135° + 180°n, with n ∈ ℤ.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Finish a quadratic: solve 2cos²θ + cos θ − 1 = 0 for θ ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Factorise: (2cos θ − 1)(cos θ + 1) = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>cos θ = ½ gives θ = 60° or θ = 300°.</span></div><div class="example-step"><span class="step-num">3</span><span>cos θ = −1 gives θ = 180°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Sine and cosine together: √3 sin x = cos x for x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Divide both sides by cos x: √3 tan x = 1, so tan x = 1/√3. (If cos x were 0, sin x would also have to be 0, and that never happens.)</span></div><div class="example-step"><span class="step-num">2</span><span>x = 30°, and then add 180°: x = 210°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: An interval with negative angles: 2 cos x = 1 for x ∈ [−360°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>cos x = ½, so x = 60° + 360°n or x = −60° + 360°n.</span></div><div class="example-step"><span class="step-num">2</span><span>Try n = −1, 0 and 1 and keep the angles inside the interval.</span></div><div class="example-step"><span class="step-num">3</span><span>First family: −300° and 60°. Second family: −60° and 300°. There are 4 solutions.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Trig Equation Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter sin/cos/tan θ = a value — get the reference angle, the general solution, and all solutions in [0°; 360°].</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Function</div>
                <select id="g11c6t3fn" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="sin">sin θ =</option><option value="cos">cos θ =</option><option value="tan">tan θ =</option>
                </select>
              </div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Value</div><input id="g11c6t3val" type="number" value="0.5" step="0.05" min="-3" max="3" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c6t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g11c6t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(2)).toString();}
              function calc(){
                const fn=document.getElementById('g11c6t3fn').value;
                const val=parseFloat(document.getElementById('g11c6t3val').value);
                const out=document.getElementById('g11c6t3Out');
                if(isNaN(val)){out.innerHTML='<span style="color:#fca5a5;">Enter a valid value.</span>';return;}
                if(fn!=='tan'&&(val<-1||val>1)){out.innerHTML='<span style="color:#fca5a5;">'+fn+'θ must be between −1 and 1.</span>';return;}
                let html='';
                if(fn==='sin'){
                  const alpha=Math.asin(val)*180/Math.PI;
                  html+='<span style="color:rgba(221,225,240,0.62);">Reference angle: α = sin⁻¹('+val+') = '+f(alpha)+'°</span><br>';
                  html+='<span style="color:#6ee7b7;">General solution: θ = '+f(alpha)+'° + 360°n &nbsp;or&nbsp; θ = '+f(180-alpha)+'° + 360°n, &nbsp;n ∈ ℤ</span><br>';
                  const sols=new Set();
                  [alpha,180-alpha].forEach(a=>{let s=a;while(s<0)s+=360;s=s%360;sols.add(f(s));let s2=s+360;if(s2<=360)sols.add(f(s2%360===0?360:s2));});
                  html+='<span style="color:rgba(221,225,240,0.62);">Solutions in [0°; 360°]: </span><span style="color:#fcd34d;">'+[...sols].sort((a,b)=>a-b).join('°, ')+'°</span>';
                } else if(fn==='cos'){
                  const alpha=Math.acos(val)*180/Math.PI;
                  html+='<span style="color:rgba(221,225,240,0.62);">Reference angle: α = cos⁻¹('+val+') = '+f(alpha)+'°</span><br>';
                  html+='<span style="color:#6ee7b7;">General solution: θ = 360°n ± '+f(alpha)+'°, &nbsp;n ∈ ℤ</span><br>';
                  const sols=new Set();
                  [alpha,360-alpha].forEach(a=>{let s=((a%360)+360)%360;sols.add(f(s));});
                  html+='<span style="color:rgba(221,225,240,0.62);">Solutions in [0°; 360°]: </span><span style="color:#fcd34d;">'+[...sols].sort((a,b)=>a-b).join('°, ')+'°</span>';
                } else {
                  const alpha=Math.atan(val)*180/Math.PI;
                  html+='<span style="color:rgba(221,225,240,0.62);">Reference angle: α = tan⁻¹('+val+') = '+f(alpha)+'°</span><br>';
                  html+='<span style="color:#6ee7b7;">General solution: θ = 180°n + '+f(alpha)+'°, &nbsp;n ∈ ℤ</span><br>';
                  const sols=new Set();
                  for(let n=-1;n<=2;n++){let s=180*n+alpha;s=((s%360)+360)%360;if(s>=0&&s<=360)sols.add(f(s));}
                  html+='<span style="color:rgba(221,225,240,0.62);">Solutions in [0°; 360°]: </span><span style="color:#fcd34d;">'+[...sols].sort((a,b)=>a-b).join('°, ')+'°</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g11c6t3Btn').addEventListener('click',calc);
              document.getElementById('g11c6t3val').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              calc();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>The ± in the cosine general solution and the (−1)ⁿ trick for sine both come from the fact that cos is positive/negative symmetrically about 0°/180°, while sin is symmetric about 90°. Tan only ever needs +180°n, since tan repeats every 180°.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "The general solution of cosθ = cos40° is:",
          options: ["θ = 360°n ± 40°", "θ = 180°n + 40°", "θ = 40° + 360°n only", "θ = 90°n + 40°"],
          answer: 0,
          topic: "Solving trigonometric equations"
        },
        {
          type: "mc",
          text: "Solve sinθ = 1 for θ ∈ [0°; 360°]:",
          options: ["θ = 90°", "θ = 90° and 270°", "θ = 0° and 180°", "θ = 270°"],
          answer: 0,
          topic: "Solving trigonometric equations"
        },
        {
          type: "input",
          text: "Solve tanθ = 1 for the smallest positive θ (in degrees).",
          answer: "45",
          topic: "Solving trigonometric equations"
        },
        {
          type: "mc",
          text: "2sin²θ − sinθ − 1 = 0 factorises to:",
          options: ["(2sinθ + 1)(sinθ − 1) = 0", "(2sinθ − 1)(sinθ + 1) = 0", "(sinθ − 1)(sinθ + 1) = 0", "(2sinθ + 1)(sinθ + 1) = 0"],
          answer: 0,
          topic: "Solving trigonometric equations"
        },
        {
          type: "mc",
          text: "For which value(s) of θ ∈ [0°; 360°] is 1/(cosθ) undefined?",
          options: ["90° and 270°", "0° and 180°", "180° only", "None"],
          answer: 0,
          topic: "Solving trigonometric equations"
        },
        {
          type: "input",
          text: "Solve cosθ = 0,5 for the smallest positive θ in [0°; 360°] (in degrees).",
          answer: "60",
          topic: "Solving trigonometric equations"
        },
        {
          type: "input",
          text: "Solve for θ: 2cos²θ − 3cosθ + 1 = 0. Give the smallest positive solution in (0°; 360°), in degrees.",
          answer: "60",
          topic: "Solving trigonometric equations"
        },
        { type: "input", text: "Solve sin x = cos x for x ∈ [0° ; 360°]. What is the sum of all the solutions? (°)", answer: "270", topic: "Solving trigonometric equations" },
        { type: "input", text: "How many solutions does 2 sin x = 1 have for x ∈ [−360° ; 360°]?", answer: "4", topic: "Solving trigonometric equations" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 6 Workbook — Trigonometry",
    questions: [
      {
        number: 1,
        text: "Simplify without a calculator:",
        parts: [
          { label: "a", text: "sin(180°+x)·cos(360°−x)−cos(180°−x)·sin(−x)", marks: 4 },
          { label: "b", text: "sin²(90°−x) + sin²x", marks: 3 },
          { label: "c", text: "tan(180°+x)·cos(360°+x)/sin(90°+x)", marks: 4 }
        ]
      },
      {
        number: 2,
        text: "Prove the following identities:",
        parts: [
          { label: "a", text: "(sinθ + cosθ)² = 1 + 2sinθ·cosθ", marks: 3 },
          { label: "b", text: "1/(1−sinθ) − 1/(1+sinθ) = 2tanθ/cosθ", marks: 5 }
        ]
      },
      {
        number: 3,
        text: "In △ABC, AB = 9 cm, BC = 7 cm, and B̂ = 110°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"pad\":30,\"pts\":{\"B\":[0,0],\"A\":[9,0],\"C\":[-2.394,6.578]},\"poly\":[[\"B\",\"A\",\"C\",\"fl\"]],\"seg\":[[\"B\",\"A\",\"ln\",null,\"9 cm\"],[\"A\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"7 cm\"]],\"ang\":[[\"A\",\"B\",\"C\",\"110°\",\"gn\",16]],\"ra\":[],\"lab\":{\"B\":\"sw\",\"A\":\"se\",\"C\":\"n\"},\"nolab\":[]}'></div>",
        parts: [
          { label: "a", text: "Calculate the area of △ABC.", marks: 3 },
          { label: "b", text: "Calculate AC using the cosine rule.", marks: 3 },
          { label: "c", text: "Find angle A using the sine rule.", marks: 3 }
        ]
      },
      {
        number: 4,
        text: "Two surveyors stand at points A and B, 120 m apart along a straight riverbank. Both sight a tree T on the opposite bank. The measured angles from the baseline AB are recorded below:<br><table style='border-collapse:collapse;font-family:monospace;font-size:12px;margin-top:6px;'><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>Point</th><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>Angle to T (from AB)</th></tr><tr><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>A</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>52°</td></tr><tr><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>B</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>61°</td></tr></table><div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[120,0],\"T\":[70.062,89.676]},\"poly\":[[\"A\",\"B\",\"T\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"120 m\"],[\"B\",\"T\",\"ln\",null,null],[\"A\",\"T\",\"ln\",null,null]],\"ang\":[[\"B\",\"A\",\"T\",\"52°\",\"gn\",22],[\"T\",\"B\",\"A\",\"61°\",\"or\",18]],\"ra\":[],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"T\":\"n\"},\"nolab\":[]}'></div>",
        parts: [
          { label: "a", text: "Calculate the size of angle ATB (the angle at the tree).", marks: 2 },
          { label: "b", text: "Use the sine rule to calculate the distance AT (to 2 decimal places).", marks: 4 },
          { label: "c", text: "Hence calculate the perpendicular distance from the tree to the baseline AB — the width of the river (to 2 decimal places).", marks: 3 }
        ]
      },
      { number: 5, text: "<strong>Exam-style question</strong> — Answer (a) to (c) without a calculator.", parts: [{ label: "a", text: "Simplify: sin(180° + x) · cos(90° − x) / tan(−x)", marks: 4 }, { label: "b", text: "Prove the identity: (1 − sin²x)/(sin x cos x) = 1/tan x", marks: 3 }, { label: "c", text: "Determine the general solution of 2 sin x = −1.", marks: 3 }, { label: "d", text: "In △PQR, PQ = 8 cm, QR = 11 cm and ∠Q = 50°. Calculate the length of PR and the area of △PQR.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"pad\":30,\"pts\":{\"Q\":[0,0],\"R\":[11,0],\"P\":[5.142,6.128]},\"poly\":[[\"Q\",\"R\",\"P\",\"fl\"]],\"seg\":[[\"Q\",\"R\",\"ln\",null,\"11 cm\"],[\"R\",\"P\",\"ln\",null,null],[\"Q\",\"P\",\"ln\",null,\"8 cm\"]],\"ang\":[[\"R\",\"Q\",\"P\",\"50°\",\"gn\",22]],\"ra\":[],\"lab\":{\"Q\":\"sw\",\"R\":\"se\",\"P\":\"n\"},\"nolab\":[]}'></div>", marks: 5 }] }
    ],
    answers: {
      1: {
        a: "(−sinx)(cosx) − (−cosx)(−sinx) = −sinxcosx − sinxcosx = −2sinxcosx",
        b: "cos²x + sin²x = 1",
        c: "sin(90°+x) = cosx, so (tanx)(cosx)/(cosx) = tanx"
      },
      2: {
        a: "LHS = sin²θ + 2sinθcosθ + cos²θ = 1 + 2sinθcosθ = RHS",
        b: "LHS = [(1+sinθ)−(1−sinθ)]/[(1−sinθ)(1+sinθ)] = 2sinθ/(1−sin²θ) = 2sinθ/cos²θ = 2(sinθ/cosθ)(1/cosθ) = 2tanθ/cosθ = RHS"
      },
      3: {
        a: "Area = ½(9)(7)sin110° ≈ ½(63)(0.9397) ≈ 29.6 cm²",
        b: "AC²=81+49−2(9)(7)cos110°=130−126cos110°≈130+43.1≈173.1 → AC≈13.2 cm",
        c: "sinA/7 = sin110°/13.16 → sinA≈0.4999 → A≈30.0°"
      },
      4: {
        a: "T̂ = 180° − 52° − 61° = 67°",
        b: "AT/sinB = AB/sinT → AT = 120×sin61°/sin67° ≈ 120×0,8746/0,9205 ≈ 114,02 m",
        c: "width = AT×sin52° ≈ 114,02×0,7880 ≈ 89,85 m"
      },
      5: { a: "(−sin x)(sin x)/(−tan x) = sin²x · (cos x/sin x) = sin x cos x", b: "LHS = cos²x/(sin x cos x) = cos x/sin x = 1/tan x = RHS", c: "sin x = −½, reference angle 30°: x = 210° + k·360° or x = 330° + k·360°, k ∈ ℤ", d: "PR² = 8² + 11² − 2(8)(11) cos 50° = 71,87 → PR = 8,48 cm; area = ½(8)(11) sin 50° = 33,71 cm²" }
    }
  }
});
