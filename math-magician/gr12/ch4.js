// Math Magician — Grade 12, Chapter 4
// Trigonometry — Compound Angles and Double Angles

MathMagician.registerChapter(4, {
  topics: [
    {
      id: 400,
      chapter: 4,
      name: "Compound angle identities",
      fullName: "Compound angle identities and their proofs",
      lesson: {
        heading: "Compound angle identities",
        sub: "Chapter 4 · Topic 1",
        body: `
          <p>Grade 12 Trigonometry introduces the <strong>compound angle formulae</strong> — the most powerful tools in the trig toolkit, used to expand sin/cos of sums and differences of angles.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Compound angle identities (given on formula sheet)</div>
            <p>
              <span class="math">sin(α ± β) = sinα·cosβ ± cosα·sinβ</span><br>
              <span class="math">cos(α + β) = cosα·cosβ − sinα·sinβ</span><br>
              <span class="math">cos(α − β) = cosα·cosβ + sinα·sinβ</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Double angle identities (derived)</div>
            <p>
              Set β = α in the compound formulae:<br>
              <span class="math">sin(2α) = 2sinα·cosα</span><br>
              <span class="math">cos(2α) = cos²α − sin²α = 1 − 2sin²α = 2cos²α − 1</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Exact value</div>
            <p>Evaluate sin 75° without a calculator:<br>
            <span class="math">sin 75° = sin(45° + 30°) = sin45°cos30° + cos45°sin30°</span><br>
            <span class="math">= (√2/2)(√3/2) + (√2/2)(½) = √6/4 + √2/4 = (√6 + √2)/4</span></p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Example: Prove an identity</div>
            
            <div class="example-step"><span class="step-num">1</span><span>Prove: sin(x + 30°) + sin(x − 30°) = √3 sin x</span></div>
            <div class="example-step"><span class="step-num">2</span><span>LHS = (sin x cos 30° + cos x sin 30°) + (sin x cos 30° − cos x sin 30°)</span></div>
            <div class="example-step"><span class="step-num">3</span><span>= 2 sin x cos 30° = 2 sin x · (√3/2) = √3 sin x = RHS ✓</span></div>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Where does cos(α − β) come from?</div><div class="mf-fig" data-fig='{"t":"geo","w":280,"h":270,"view":[-1.3,-1.3,1.4,1.4],"axes":{"o":false},"pts":{"O":[0,0],"P":[0.139,0.99],"Q":[0.99,0.139]},"seg":[["O","P"],["O","Q"],["P","Q","ac"]],"circ":[["O",1]],"ang":[["Q","O","P","α − β","gn",20]],"lab":{"O":"sw","P":"ne","Q":"ne"},"dots":["P","Q"]}'></div><div class="example-step"><span class="step-num">1</span><span>P and Q lie on a circle with radius 1: P(cos α; sin α) and Q(cos β; sin β). The angle between OP and OQ is α − β.</span></div><div class="example-step"><span class="step-num">2</span><span>Distance formula: PQ² = (cos α − cos β)² + (sin α − sin β)² = 2 − 2(cos α cos β + sin α sin β).</span></div><div class="example-step"><span class="step-num">3</span><span>Cosine rule in △OPQ: PQ² = 1² + 1² − 2(1)(1)cos(α − β) = 2 − 2cos(α − β).</span></div><div class="example-step"><span class="step-num">4</span><span>The two answers are equal, so cos(α − β) = cos α cos β + sin α sin β.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Get the other formulas from cos(α − β)</div><div class="example-step"><span class="step-num">1</span><span>cos(α + β) = cos(α − (−β)) = cos α cos(−β) + sin α sin(−β) = cos α cos β − sin α sin β.</span></div><div class="example-step"><span class="step-num">2</span><span>sin(α + β) = cos(90° − (α + β)) = cos((90° − α) − β).</span></div><div class="example-step"><span class="step-num">3</span><span>= cos(90° − α) cos β + sin(90° − α) sin β = sin α cos β + cos α sin β.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: From one ratio to the others: sin α = 5/13 and cos β = 4/5, with α and β acute</div><div class="mf-fig" data-fig='{"t":"geo","w":340,"h":150,"pad":26,"pts":{"A":[0,0],"B":[12,0],"C":[12,5],"D":[15.5,0],"E":[23.5,0],"F":[23.5,6]},"poly":[["A","B","C","fl"],["D","E","F","fl"]],"seg":[["A","B","ln",null,null],["B","C","ln",null,"5"],["A","C","ac",null,"13"],["D","E","ln",null,"4"],["E","F","ln",null,null],["D","F","ac",null,"5"]],"ra":[["A","B","C"],["D","E","F"]],"ang":[["B","A","C","α","gn",26],["E","D","F","β","gn",26]],"nolab":["A","B","C","D","E","F"]}'></div><div class="example-step"><span class="step-num">1</span><span>Pythagoras in the first triangle: 13² − 5² = 144, so the third side is 12 and cos α = 12/13.</span></div><div class="example-step"><span class="step-num">2</span><span>In the second triangle: 5² − 4² = 9, so sin β = 3/5.</span></div><div class="example-step"><span class="step-num">3</span><span>sin 2α = 2 sin α cos α = 2 × 5/13 × 12/13 = 120/169.</span></div><div class="example-step"><span class="step-num">4</span><span>cos(α + β) = 12/13 × 4/5 − 5/13 × 3/5 = 48/65 − 15/65 = 33/65.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Use a formula backwards: cos 70° cos 10° + sin 70° sin 10°</div><div class="example-step"><span class="step-num">1</span><span>This looks like cos α cos β + sin α sin β, which is cos(α − β).</span></div><div class="example-step"><span class="step-num">2</span><span>= cos(70° − 10°) = cos 60° = ½.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Compound & Double Angle Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter angles α and β — expand sin(α±β), cos(α±β), and double-angle forms.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">α (°)</div><input id="g12c4a" type="number" value="45" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">β (°)</div><input id="g12c4b" type="number" value="30" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Expand</button>
            </div>
            <div id="g12c4Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function d2r(d){return d*π/180;}
              function f(n){return n.toFixed(6);}
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const αd=gv('g12c4a'),βd=gv('g12c4b');
                const out=document.getElementById('g12c4Out');
                if(isNaN(αd)||isNaN(βd)){out.innerHTML='<span style="color:#fca5a5;">Enter angles α and β.</span>';return;}
                const α=d2r(αd),β=d2r(βd);
                const sinα=Math.sin(α),cosα=Math.cos(α),sinβ=Math.sin(β),cosβ=Math.cos(β);
                let html='<span style="color:rgba(221,225,240,0.62);">α = '+αd+'°, β = '+βd+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">sin(α+β) = sinα·cosβ+cosα·sinβ = '+f(sinα)+'·'+f(cosβ)+'+'+f(cosα)+'·'+f(sinβ)+'</span>';
                html+='  <span style="color:#6ee7b7;">= '+f(sinα*cosβ+cosα*sinβ)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">sin(α−β) = sinα·cosβ−cosα·sinβ</span>  <span style="color:#6ee7b7;">= '+f(sinα*cosβ-cosα*sinβ)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">cos(α+β) = cosα·cosβ−sinα·sinβ</span>  <span style="color:#6ee7b7;">= '+f(cosα*cosβ-sinα*sinβ)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">cos(α−β) = cosα·cosβ+sinα·sinβ</span>  <span style="color:#6ee7b7;">= '+f(cosα*cosβ+sinα*sinβ)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">— Double angle (using α) —</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">sin(2α) = 2sinα·cosα</span>  <span style="color:#fcd34d;">= '+f(2*sinα*cosα)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">cos(2α) = cos²α−sin²α = 1−2sin²α = 2cos²α−1</span>  <span style="color:#fcd34d;">= '+f(cosα*cosα-sinα*sinα)+'</span>';
                out.innerHTML=html;
              }
              ['g12c4a','g12c4b'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c4Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Find cos 75° without a calculator, and prove sin(A + B) − sin(A − B) = 2 cos A sin B</div><div class="example-step"><span class="step-num">1</span><span>cos 75° = cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30°.</span></div><div class="example-step"><span class="step-num">2</span><span>= (√2/2)(√3/2) − (√2/2)(½) = (√6 − √2)/4.</span></div><div class="example-step"><span class="step-num">3</span><span>LHS = (sin A cos B + cos A sin B) − (sin A cos B − cos A sin B).</span></div><div class="example-step"><span class="step-num">4</span><span>= 2 cos A sin B = RHS.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> cos(A + B) is <strong>not</strong> cos A + cos B. Always use the expansion formula.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "cos(A − B) = ", options: ["cosAcosB − sinAsinB", "cosAcosB + sinAsinB", "sinAcosB + cosAsinB", "cosA − cosB"], answer: 1, topic: "Compound angle identities" },
        { type: "mc", text: "sin(2θ) expressed differently:", options: ["sin²θ − cos²θ", "2sinθcosθ", "cos²θ − sin²θ", "2cos²θ − 1"], answer: 1, topic: "Compound angle identities" },
        { type: "mc", text: "Exact value of cos 15° = cos(45° − 30°):", options: ["(√6+√2)/4", "(√6−√2)/4", "(√3+1)/4", "(√3−1)/4"], answer: 0, topic: "Compound angle identities" },
        { type: "mc", text: "cos(2x) in terms of sinx only:", options: ["2cos²x−1", "1−2sin²x", "cos²x−sin²x", "2sinxcosx"], answer: 1, topic: "Compound angle identities" },
        { type: "input", text: "If sinα = 3/5 (α acute), find sin(2α).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":170,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[4,0],\"C\":[4,3]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,\"3\"],[\"A\",\"C\",\"ac\",null,\"5\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"α\",\"gn\",30]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>", answer: "24/25", topic: "Compound angle identities" },
        { type: "input", text: "If sinA = 3/5 and cosB = 12/13, with A and B both acute, find sin(A+B) as a fraction.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":340,\"h\":150,\"pad\":26,\"pts\":{\"A\":[0,0],\"B\":[8,0],\"C\":[8,6],\"D\":[11.5,0],\"E\":[23.5,0],\"F\":[23.5,5]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"],[\"D\",\"E\",\"F\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"3\"],[\"A\",\"C\",\"ac\",null,\"5\"],[\"D\",\"E\",\"ln\",null,\"12\"],[\"E\",\"F\",\"ln\",null,null],[\"D\",\"F\",\"ac\",null,\"13\"]],\"ra\":[[\"A\",\"B\",\"C\"],[\"D\",\"E\",\"F\"]],\"ang\":[[\"B\",\"A\",\"C\",\"A\",\"gn\",26],[\"E\",\"D\",\"F\",\"B\",\"gn\",26]],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\"]}'></div>", answer: "56/65", topic: "Compound angle identities" },
        { type: "input", text: "Without a calculator, find the value of sin 75° cos 15° + cos 75° sin 15°.", answer: "1", topic: "Compound angle identities" }
      ]
    },
    {
      id: 401,
      chapter: 4,
      name: "Trig equations & 3D applications",
      fullName: "Solving trig equations with compound angles and 3D trigonometry problems",
      lesson: {
        heading: "Solving trig equations and 3D problems",
        sub: "Chapter 4 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 General solutions of trig equations</div>
            <p>
              For <span class="math">sin x = k</span>: <span class="math">x = arcsin(k) + 360°n</span> or <span class="math">x = 180° − arcsin(k) + 360°n</span><br>
              For <span class="math">cos x = k</span>: <span class="math">x = ±arccos(k) + 360°n</span><br>
              For <span class="math">tan x = k</span>: <span class="math">x = arctan(k) + 180°n</span><br>
              (n ∈ ℤ — the "general solution")<br><br>
              Substitute specific values of n to find solutions in a given interval.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: General solution</div>
            <p>Solve sin(2x + 10°) = cos 40° for x ∈ [0°; 360°]<br>
            cos 40° = sin 50° (co-ratio)<br>
            <span class="math">2x + 10° = 50° + 360°n → x = 20° + 180°n</span><br>
            <span class="math">2x + 10° = 130° + 360°n → x = 60° + 180°n</span><br>
            In [0°; 360°]: x = 20°, 60°, 200°, 240°</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 3D trigonometry</div>
            <p>
              Problems in 3D require identifying <strong>right triangles within the 3D figure</strong> and applying sine rule, cosine rule, or basic trig ratios step by step.<br><br>
              Key strategy: draw each relevant triangle separately with labelled sides and angles.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: An equation that factorises: 2cos²x + cos x − 1 = 0 for x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Think of cos x as one letter, k: 2k² + k − 1 = (2k − 1)(k + 1).</span></div><div class="example-step"><span class="step-num">2</span><span>cos x = ½ or cos x = −1.</span></div><div class="example-step"><span class="step-num">3</span><span>cos x = ½: x = 60° or 300°. cos x = −1: x = 180°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Choose the right form of cos 2x: solve cos 2x + 3 sin x = 2 for x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>The other term has sin x, so use cos 2x = 1 − 2sin²x.</span></div><div class="example-step"><span class="step-num">2</span><span>1 − 2sin²x + 3 sin x = 2 becomes 2sin²x − 3 sin x + 1 = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>(2 sin x − 1)(sin x − 1) = 0, so sin x = ½ or sin x = 1.</span></div><div class="example-step"><span class="step-num">4</span><span>x = 30°, 150° or 90°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Sine on one side and cosine on the other: sin(x + 60°) = cos x for x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Write both as sines: cos x = sin(90° − x), so sin(x + 60°) = sin(90° − x).</span></div><div class="example-step"><span class="step-num">2</span><span>x + 60° = 90° − x + 360°n, so 2x = 30° + 360°n and x = 15° + 180°n.</span></div><div class="example-step"><span class="step-num">3</span><span>The other case, x + 60° = 180° − (90° − x), gives 60° = 90°, which is impossible.</span></div><div class="example-step"><span class="step-num">4</span><span>x = 15° or 195°.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 General Solution Finder</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter sin/cos/tan = k → get the general solution and solutions in [0°; 360°].</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Function</div>
                <select id="g12c4t2fn" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="sin">sin</option><option value="cos">cos</option><option value="tan">tan</option>
                </select>
              </div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x = k</div><input id="g12c4t2k" type="number" value="0.5" step="0.01" min="-1" max="1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c4t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g12c4t2Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(2));}
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function gs(id){return document.getElementById(id).value;}
              function calc(){
                const fn=gs('g12c4t2fn'),k=gv('g12c4t2k');
                const out=document.getElementById('g12c4t2Out');
                if(isNaN(k)){out.innerHTML='<span style="color:#fca5a5;">Enter k.</span>';return;}
                const d2r=x=>x*Math.PI/180,r2d=x=>x*180/Math.PI;
                let html='',sols=[];
                if(fn==='sin'){
                  if(k<-1||k>1){out.innerHTML='<span style="color:#fca5a5;">sin x = k requires −1 ≤ k ≤ 1.</span>';return;}
                  const ref=f(r2d(Math.asin(k)));
                  html='<span style="color:rgba(221,225,240,0.62);">General: x = '+ref+'° + 360°n  OR  x = '+(180-ref)+'° + 360°n</span><br>';
                  for(let n=-2;n<=2;n++){[ref+360*n,180-ref+360*n].forEach(v=>{if(v>=0&&v<=360)sols.push(f(v));});}
                } else if(fn==='cos'){
                  if(k<-1||k>1){out.innerHTML='<span style="color:#fca5a5;">cos x = k requires −1 ≤ k ≤ 1.</span>';return;}
                  const ref=f(r2d(Math.acos(k)));
                  html='<span style="color:rgba(221,225,240,0.62);">General: x = ±'+ref+'° + 360°n</span><br>';
                  for(let n=-2;n<=2;n++){[ref+360*n,-ref+360*n].forEach(v=>{if(v>=0&&v<=360)sols.push(f(v));});}
                } else {
                  const ref=f(r2d(Math.atan(k)));
                  html='<span style="color:rgba(221,225,240,0.62);">General: x = '+ref+'° + 180°n</span><br>';
                  for(let n=-3;n<=3;n++){const v=ref+180*n;if(v>=0&&v<=360)sols.push(f(v));}
                }
                const unique=[...new Set(sols.map(String))].map(Number).sort((a,b)=>a-b);
                html+='<span style="color:#6ee7b7;">Solutions in [0°; 360°]: x = '+unique.join('°, ')+'°</span>';
                out.innerHTML=html;
              }
              document.getElementById('g12c4t2k').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g12c4t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Solve sin 2x = cos x for x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Use the double-angle formula: 2 sin x cos x = cos x.</span></div><div class="example-step"><span class="step-num">2</span><span>Bring everything to one side and factorise: cos x(2 sin x − 1) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>cos x = 0 → x = 90° or 270°.</span></div><div class="example-step"><span class="step-num">4</span><span>sin x = ½ → x = 30° or 150°.</span></div><div class="example-step"><span class="step-num">5</span><span>Solutions: x = 30°, 90°, 150°, 270°.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Never divide both sides by cos x — you lose the solutions where cos x = 0. Factorise instead.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "General solution of tan x = 1:", options: ["x = 45° + 360°n", "x = 45° + 180°n", "x = ±45° + 360°n", "x = 135° + 360°n"], answer: 1, topic: "Trig equations & 3D applications" },
        { type: "mc", text: "Solve sin(x − 20°) = ½ for x ∈ [0°; 360°]. The solutions are:", options: ["x = 50° and 130°", "x = 50° and 170°", "x = 70° and 130°", "x = 90° and 70°"], answer: 1, topic: "Trig equations & 3D applications" },
        { type: "mc", text: "In a 3D problem, the angle of elevation from A to the top T of a vertical tower BT is found using:", options: ["tan(angle) = BT/AB", "The cosine rule in 3D", "Two separate 2D right triangles", "The sine rule directly in 3D"], answer: 0, topic: "Trig equations & 3D applications" },
        { type: "mc", text: "Solve: 2sin²x − sinx − 1 = 0 for x ∈ [0°; 360°]", options: ["x = 90°, 210°, 330°", "x = 90°, 210°, 270°", "x = 30°, 150°, 270°", "x = 270°, 210°, 330°"], answer: 0, topic: "Trig equations & 3D applications" },
        { type: "input", text: "sin(x + 45°) = −1 for x ∈ [0°; 360°]. Find x.", answer: "225", altAnswers: ["225°"], topic: "Trig equations & 3D applications" },
        { type: "mc", text: "Solve for x ∈ [0°; 360°]: cos2x = sinx", options: ["x = 30°, 150°, 270°", "x = 30°, 150° only", "x = 60°, 300°, 90°", "x = 90°, 270°"], answer: 0, topic: "Trig equations & 3D applications" }
      ]
    },
    {
      id: 402,
      chapter: 4,
      name: "Sine, cosine & area rules in 2D and 3D",
      fullName: "Applying the sine rule, cosine rule, and area rule to solve problems in two and three dimensions",
      lesson: {
        heading: "Sine rule, cosine rule, and area rule in 2D/3D",
        sub: "Chapter 4 · Topic 3",
        body: `
          <p>Grade 12 problems often combine the sine rule, cosine rule, and area rule from Grade 11 with 3D reasoning — extracting flat triangles from a 3D figure one at a time.</p>

          <div class="def-box">
            <div class="def-box-title">📖 The three rules (formula-sheet reminder)</div>
            <p>
              <strong>Sine rule:</strong> <span class="math">a/sinA = b/sinB = c/sinC</span><br>
              <strong>Cosine rule:</strong> <span class="math">a² = b² + c² − 2bc·cosA</span><br>
              <strong>Area rule:</strong> <span class="math">Area = ½ab·sinC</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Strategy for 3D problems</div>
            <p>
              1. Identify the vertical/horizontal triangle and any triangle that is NOT right-angled — this is usually where the sine or cosine rule is needed.<br>
              2. Redraw each triangle separately, in 2D, labelling every known side/angle.<br>
              3. Work from the triangle with the most known information towards the unknown you need.<br>
              4. A common pattern: use the sine rule in the horizontal (or slanted) triangle to find a side, then use basic right-triangle trig (tan) in the vertical triangle to find a height.
            </p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Example: Tower problem</div>
            <div class="mf-fig" data-fig='{"t":"geo","w":280,"h":230,"pts":{"Q":[0,0],"R":[6,0],"P":[4.2,2.2],"T":[4.2,7]},"seg":[["Q","R","ln",null,"50 m"],["R","P"],["P","Q","mu dash"],["P","T","ac"],["Q","T","hl"]],"ang":[["R","Q","P","40°","gn",30],["P","R","Q","70°","or",18],["P","Q","T","25°","hl",46]],"ra":[["Q","P","T"]],"lab":{"Q":"sw","R":"se","P":"e","T":"n"}}'></div>
            <div class="example-step"><span class="step-num">1</span><span>TP is a vertical tower. Q and R are on level ground with P. QR = 50 m, ∠PQR = 40°, ∠QRP = 70°, and the angle of elevation of T from Q is 25°. Find the height TP.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>In △PQR (on the ground): ∠QPR = 180° − 40° − 70° = 70°.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>Sine rule: PQ / sin 70° = QR / sin 70°, so PQ = 50 m.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>In right-angled △TPQ: TP = PQ · tan 25° = 50 × 0,4663 ≈ <strong>23,3 m</strong>.</span></div>
            <div class="example-step"><span class="step-num">5</span><span>This is the classic 3D pattern: find a side in the horizontal triangle with the sine or cosine rule, then use the vertical right-angled triangle.</span></div>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Example: Cosine rule with algebra</div>
            
            <div class="example-step"><span class="step-num">1</span><span>In △ABC, a = c − 4, b = c − 2 and ∠C = 120°. Find c.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>c² = a² + b² − 2ab cos 120° = a² + b² + ab, because cos 120° = −½.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>c² = (c − 4)² + (c − 2)² + (c − 4)(c − 2) = 3c² − 18c + 28</span></div>
            <div class="example-step"><span class="step-num">4</span><span>0 = 2c² − 18c + 28, so c² − 9c + 14 = 0 and (c − 7)(c − 2) = 0.</span></div>
            <div class="example-step"><span class="step-num">5</span><span>c = 2 makes a negative, so <strong>c = 7</strong> (sides 3, 5 and 7).</span></div>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Area from two sides and the angle between them, and an angle from three sides</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":190,"pad":30,"pts":{"P":[0,0],"Q":[6,0],"R":[1,4.899]},"poly":[["P","Q","R","fl"]],"seg":[["P","Q","ln",null,"6"],["Q","R","ln",null,"7"],["P","R","ln",null,"5"]],"ang":[["Q","P","R","θ","gn",20]],"ra":[],"lab":{"P":"sw","Q":"se","R":"n"},"nolab":["P","Q","R"]}'></div><div class="example-step"><span class="step-num">1</span><span>Area: with a = 7, b = 8 and ∠C = 30°, area = ½ × 7 × 8 × sin 30° = 14 square units.</span></div><div class="example-step"><span class="step-num">2</span><span>Angle: a triangle has sides 5, 6 and 7, as in the figure. θ lies opposite the side of 7.</span></div><div class="example-step"><span class="step-num">3</span><span>7² = 5² + 6² − 2(5)(6)cos θ, so cos θ = (25 + 36 − 49)/60 = 0,2.</span></div><div class="example-step"><span class="step-num">4</span><span>θ = 78,5°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: (Extra, beyond CAPS) The sine rule and the circle through the three corners of a triangle</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[0.776,2.898],"B":[-2.819,-1.026],"C":[2.298,-1.928],"D":[2.819,1.026]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["A","C"],["B","C","ln",null,"a"],["B","D","mu dash"],["D","C","ac"]],"ra":[["B","C","D"]],"nolab":[],"lab":{"A":"n","B":"w","C":"se","D":"e","O":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>BD is a diameter, so BD = 2R and ∠BCD = 90° (angle in a semi-circle).</span></div><div class="example-step"><span class="step-num">2</span><span>∠D = ∠A, because both stand on chord BC. In △BCD: sin D = a/2R.</span></div><div class="example-step"><span class="step-num">3</span><span>So sin A = a/2R, which gives a/sin A = 2R. The same is true for b/sin B and c/sin C.</span></div><div class="example-step"><span class="step-num">4</span><span>If a = 10 and ∠A = 30°, then 2R = 10 ÷ 0,5 = 20 and R = 10.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Triangle Solver (Sine / Cosine / Area Rule)</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two sides and the included angle C — find the third side, the other angles, and the area.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side a</div><input id="g12c4t3a" type="number" value="8" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side b</div><input id="g12c4t3b" type="number" value="10" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle C (°, included)</div><input id="g12c4t3C" type="number" value="55" min="0.1" max="179.9" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c4t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve Triangle</button>
            </div>
            <div id="g12c4t3Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const a=gv('g12c4t3a'),b=gv('g12c4t3b'),C=gv('g12c4t3C');
                const out=document.getElementById('g12c4t3Out');
                if([a,b,C].some(isNaN)||a<=0||b<=0||C<=0||C>=180){out.innerHTML='<span style="color:#fca5a5;">Enter positive sides and 0 &lt; C &lt; 180°.</span>';return;}
                const Cr=C*Math.PI/180;
                const c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(Cr));
                const area=0.5*a*b*Math.sin(Cr);
                // sine rule for angle A: sinA/a = sinC/c
                const sinA=a*Math.sin(Cr)/c;
                const A=Math.asin(Math.min(1,sinA))*180/Math.PI;
                const B=180-C-A;
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Cosine rule: c² = a²+b²−2ab·cosC = '+f(a*a)+'+'+f(b*b)+'−2('+a+')('+b+')cos('+C+'°)</span><br>'+
                  '<span style="color:#6ee7b7;">c = '+f(c)+'</span><br>'+
                  '<span style="color:rgba(221,225,240,0.62);">Sine rule: sinA/a = sinC/c → A ≈ '+f(A)+'°,  B ≈ '+f(B)+'°</span><br>'+
                  '<span style="color:#fcd34d;">Area = ½ab·sinC = ½('+a+')('+b+')sin('+C+'°) = '+f(area)+' units²</span>';
              }
              ['g12c4t3a','g12c4t3b','g12c4t3C'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c4t3Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "The area rule for a triangle with sides a, b and included angle C is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"pad\":30,\"pts\":{\"C\":[0,0],\"B\":[7,0],\"A\":[2.868,4.096]},\"poly\":[[\"C\",\"B\",\"A\",\"fl\"]],\"seg\":[[\"C\",\"B\",\"ln\",null,\"a\"],[\"B\",\"A\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"b\"]],\"ang\":[[\"B\",\"C\",\"A\",\"\",\"gn\",24]],\"ra\":[],\"lab\":{\"C\":\"sw\",\"B\":\"se\",\"A\":\"n\"},\"nolab\":[]}'></div>", options: ["½ab·sinC", "½ab·cosC", "abc/2", "½(a+b)sinC"], answer: 0, topic: "Sine, cosine & area rules in 2D and 3D" },
        { type: "mc", text: "The cosine rule is most useful when you know:", options: ["Two angles and one side", "Three angles only", "Two sides and the included angle (or three sides)", "One side and one angle only"], answer: 2, topic: "Sine, cosine & area rules in 2D and 3D" },
        { type: "input", text: "Triangle with a = 6, b = 9, included angle C = 60°. Find the area (2 dp).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"pad\":30,\"pts\":{\"C\":[0,0],\"B\":[6,0],\"A\":[4.5,7.794]},\"poly\":[[\"C\",\"B\",\"A\",\"fl\"]],\"seg\":[[\"C\",\"B\",\"ln\",null,\"6\"],[\"B\",\"A\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"9\"]],\"ang\":[[\"B\",\"C\",\"A\",\"60°\",\"gn\",22]],\"ra\":[],\"lab\":{\"C\":\"sw\",\"B\":\"se\",\"A\":\"n\"},\"nolab\":[]}'></div>", answer: "23.38", altAnswers: ["23,38"], topic: "Sine, cosine & area rules in 2D and 3D" },
        { type: "mc", text: "In a typical 3D tower problem, after finding a horizontal side using the sine or cosine rule, the height is usually found using:", options: ["The area rule", "Right-triangle trig (e.g. tan)", "The compound angle identities", "Another cosine rule application"], answer: 1, topic: "Sine, cosine & area rules in 2D and 3D" },
        { type: "input", text: "Triangle with sides a = 6, b = 8, c = 10. Use the cosine rule to find angle C (opposite side c), to the nearest degree.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"pad\":30,\"pts\":{\"C\":[0,0],\"B\":[6,0],\"A\":[0,8]},\"poly\":[[\"C\",\"B\",\"A\",\"fl\"]],\"seg\":[[\"C\",\"B\",\"ln\",null,\"6\"],[\"B\",\"A\",\"ln\",null,\"10\"],[\"C\",\"A\",\"ln\",null,\"8\"]],\"ang\":[[\"B\",\"C\",\"A\",\"?\",\"or\",20]],\"ra\":[],\"lab\":{\"C\":\"sw\",\"B\":\"se\",\"A\":\"nw\"},\"nolab\":[]}'></div>", answer: "90", topic: "Sine, cosine & area rules in 2D and 3D" },
        { type: "mc", text: "(Extra, beyond CAPS) The sine rule states a/sinA = b/sinB = c/sinC. This ratio also equals:", options: ["2R (R = circumradius)", "The triangle's area", "a + b + c", "The perimeter divided by 2"], answer: 0, topic: "Sine, cosine & area rules in 2D and 3D" },
        { type: "input", text: "TP is a vertical tower. Q is a point on the ground with angle of elevation to T equal to 42°. R is another point on the ground with QR = 60 m, angle PQR = 130°, and angle QRP = 30°. Find the height of the tower TP (2 d.p.).", answer: "78.98", altAnswers: ["78,98"], topic: "Sine, cosine & area rules in 2D and 3D" },
        { type: "input", text: "AB is a vertical tower with its foot A on level ground. C and D are on the ground with CD = 50 m, ∠ACD = 60° and ∠ADC = 50°. The angle of elevation of B from C is 30°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":220,\"pts\":{\"A\":[0,0],\"B\":[0,4.2],\"C\":[-3.4,-1.6],\"D\":[3.2,-2.3]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",null,null,\"50 m\"],[\"A\",\"C\",\"mu dash\"],[\"A\",\"D\",\"mu dash\"],[\"C\",\"B\",\"hl dash\"]],\"ra\":[[\"B\",\"A\",\"D\"]],\"ang\":[[\"D\",\"C\",\"A\",\"60°\",null,22],[\"A\",\"D\",\"C\",\"50°\",null,22],[\"A\",\"C\",\"B\",\"30°\",\"hl\",40]],\"lab\":{\"A\":\"se\",\"B\":\"n\",\"C\":\"w\",\"D\":\"e\"}}'></div>Find the height of the tower, to 2 decimal places. (m)", answer: "23.53", altAnswers: ["23,53"], topic: "Sine, cosine & area rules in 2D and 3D" }
      ]
    },
    {
      id: 403,
      chapter: 4,
      name: "Proving trigonometric identities",
      fullName: "Techniques for proving trig identities using compound and double angle formulae",
      lesson: {
        heading: "Proving trigonometric identities",
        sub: "Chapter 4 · Topic 4",
        body: `
          <p>"Prove" or "show that" questions require a logical chain of algebraic steps from one side of an identity to the other, using known identities — not just checking with numbers.</p>

          <div class="def-box">
            <div class="def-box-title">📖 General strategy</div>
            <p>
              1. Start with the more complicated side (usually the LHS).<br>
              2. Expand any compound or double angles using the standard identities.<br>
              3. Simplify using algebra (factorising, common denominators) and the identity <span class="math">sin²θ + cos²θ = 1</span> where useful.<br>
              4. Keep working until you reach exactly the other side. Never work on both sides at once and "meet in the middle" — write it as one continuous chain.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Prove sin2A/(1+cos2A) = tanA</div>
            <p><span class="math">LHS = 2sinAcosA / (1 + 2cos²A − 1) = 2sinAcosA / 2cos²A = sinA/cosA = tanA = RHS</span> ✓</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Prove (cosx − sinx)² = 1 − sin2x</div>
            <p><span class="math">LHS = cos²x − 2sinxcosx + sin²x = (cos²x+sin²x) − 2sinxcosx = 1 − sin2x = RHS</span> ✓</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Common building blocks</div>
            <p>
              • sin2A = 2sinAcosA<br>
              • cos2A = cos²A − sin²A = 1 − 2sin²A = 2cos²A − 1 (three interchangeable forms — pick whichever matches the rest of the expression)<br>
              • Watch for a "difference of squares" pattern: (cosA−sinA)(cosA+sinA) = cos²A − sin²A = cos2A
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Use the square: θ is acute and sin 2θ = 0,44. Find sin θ + cos θ</div><div class="example-step"><span class="step-num">1</span><span>(sin θ + cos θ)² = sin²θ + cos²θ + 2 sin θ cos θ = 1 + sin 2θ.</span></div><div class="example-step"><span class="step-num">2</span><span>= 1 + 0,44 = 1,44.</span></div><div class="example-step"><span class="step-num">3</span><span>θ is acute, so sin θ and cos θ are both positive: sin θ + cos θ = √1,44 = 1,2.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Identity Checker (numeric verification)</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Pick a claimed identity and a test angle — see both sides evaluated to check they truly match (a numeric sanity check, not a substitute for an algebraic proof).</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Identity</div>
                <select id="g12c4t4id" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;max-width:260px;">
                  <option value="i1">sin2A/(1+cos2A) = tanA</option>
                  <option value="i2">(cosA−sinA)² = 1−sin2A</option>
                  <option value="i3">cos2A = 1−2sin²A</option>
                </select>
              </div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">A (°)</div><input id="g12c4t4A" type="number" value="35" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c4t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Check</button>
            </div>
            <div id="g12c4t4Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function gs(id){return document.getElementById(id).value;}
              function f(n){return parseFloat(n.toFixed(6));}
              function calc(){
                const id=gs('g12c4t4id'),Ad=gv('g12c4t4A');
                const out=document.getElementById('g12c4t4Out');
                if(isNaN(Ad)){out.innerHTML='<span style="color:#fca5a5;">Enter an angle.</span>';return;}
                const A=Ad*Math.PI/180;
                const s=Math.sin(A),c=Math.cos(A);
                let lhs,rhs,label;
                if(id==='i1'){
                  label='sin2A/(1+cos2A) vs tanA';
                  const denom=1+(2*c*c-1);
                  lhs=Math.abs(denom)<1e-9?NaN:(2*s*c)/denom;
                  rhs=Math.tan(A);
                } else if(id==='i2'){
                  label='(cosA−sinA)² vs 1−sin2A';
                  lhs=(c-s)*(c-s);
                  rhs=1-2*s*c;
                } else {
                  label='cos2A vs 1−2sin²A';
                  lhs=c*c-s*s;
                  rhs=1-2*s*s;
                }
                const match=!isNaN(lhs)&&Math.abs(lhs-rhs)<1e-6;
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">'+label+',  A = '+Ad+'°</span><br>'+
                  '<span style="color:#fcd34d;">LHS = '+(isNaN(lhs)?'undefined':f(lhs))+'</span><br>'+
                  '<span style="color:#6ee7b7;">RHS = '+f(rhs)+'</span><br>'+
                  (match?'<span style="color:#6ee7b7;">✅ Matches — consistent with the identity being true.</span>':'<span style="color:#fca5a5;">⚠ Does not match at this angle (or undefined) — check for restrictions.</span>');
              }
              document.getElementById('g12c4t4A').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g12c4t4id').addEventListener('change',calc);
              document.getElementById('g12c4t4Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "To prove an identity, the standard approach is to:", options: ["Substitute one number and stop", "Work from the more complex side to reach the other side algebraically", "Work on both sides simultaneously and meet in the middle", "Assume the identity is true without proof"], answer: 1, topic: "Proving trigonometric identities" },
        { type: "mc", text: "Simplify: (1 − cos2A)/sin2A", options: ["tanA", "cotA", "sinA", "2tanA"], answer: 0, topic: "Proving trigonometric identities" },
        { type: "mc", text: "1 − (sinA − cosA)² simplifies to:", options: ["1 + sin2A", "sin2A", "cos2A", "−sin2A"], answer: 1, topic: "Proving trigonometric identities" },
        { type: "input", text: "Simplify (sinA + cosA)² − 1 in terms of a double angle.", answer: "sin2A", altAnswers: ["sin(2A)"], topic: "Proving trigonometric identities" },
        { type: "mc", text: "Which identity is NOT a valid form of cos2A?", options: ["cos²A − sin²A", "1 − 2sin²A", "2cos²A − 1", "2cosA·sinA"], answer: 3, topic: "Proving trigonometric identities" },
        { type: "input", text: "Simplify (1 − cos2A)/sin2A to a single trig ratio.", answer: "tanA", altAnswers: ["tan A", "tan(A)"], topic: "Proving trigonometric identities" },
        { type: "input", text: "θ is acute and sin 2θ = 0.6. Find sin θ + cos θ, correct to 2 decimal places, without finding θ.", answer: "1.26", altAnswers: ["1,26"], topic: "Proving trigonometric identities" }
      ]
    },
    {
      id: 404,
      chapter: 4,
      name: "Reduction formulae",
      fullName: "Reduction formulae: writing any angle as an acute angle",
      lesson: {
        heading: "Reduction formulae",
        sub: "Chapter 4 · Topic 5",
        body: `
          <p>A <strong>reduction formula</strong> rewrites the trig ratio of a large or negative angle as the ratio of an acute angle. Use the <strong>ASTC rule</strong> for the sign: in quadrant 1 all ratios are positive; in quadrant 2 only sin is positive; in quadrant 3 only tan is positive; in quadrant 4 only cos is positive.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Key results</div>
            <p>
              <span class="math">sin(90° − x) = cos x</span> &nbsp; <span class="math">cos(90° − x) = sin x</span><br>
              <span class="math">sin(90° + x) = cos x</span> &nbsp; <span class="math">cos(90° + x) = −sin x</span><br>
              <span class="math">sin(180° − x) = sin x</span> &nbsp; <span class="math">cos(180° − x) = −cos x</span><br>
              <span class="math">sin(180° + x) = −sin x</span> &nbsp; <span class="math">cos(180° + x) = −cos x</span><br>
              <span class="math">sin(360° − x) = −sin x</span> &nbsp; <span class="math">cos(360° − x) = cos x</span><br>
              <span class="math">sin(−x) = −sin x</span> &nbsp; <span class="math">cos(−x) = cos x</span><br>
              <span class="math">tan(180° − x) = −tan x</span> &nbsp; <span class="math">tan(180° + x) = tan x</span>
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Example: simplify</div>
            <div class="example-step"><span class="step-num">1</span><span>sin(540° + x) = sin(180° + x) = −sin x (540° = 360° + 180°)</span></div>
            <div class="example-step"><span class="step-num">2</span><span>cos(90° + x) = −sin x and sin(−x) = −sin x</span></div>
            <div class="example-step"><span class="step-num">3</span><span>sin(540° + x)·cos(90° + x) ÷ sin(−x) = (−sin x)(−sin x) ÷ (−sin x) = −sin x</span></div>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Simplify without a calculator: [sin(180° − x) · cos(−x)] / [cos(90° + x) · sin(90° − x)]</div><div class="example-step"><span class="step-num">1</span><span>sin(180° − x) = sin x (quadrant 2, sin positive).</span></div><div class="example-step"><span class="step-num">2</span><span>cos(−x) = cos x.</span></div><div class="example-step"><span class="step-num">3</span><span>cos(90° + x) = −sin x and sin(90° − x) = cos x.</span></div><div class="example-step"><span class="step-num">4</span><span>Expression = (sin x · cos x)/(−sin x · cos x) = −1.</span></div><div class="example-step"><span class="step-num">5</span><span>Similarly: sin 150° · tan 225° / cos 300° = (½ × 1)/(½) = 1.</span></div></div>          <div class="example-box"><div class="example-box-title">✏️ Example: Special angles in the other quadrants, without a calculator</div><div class="example-step"><span class="step-num">1</span><span>sin 240° = sin(180° + 60°) = −sin 60° = −√3/2.</span></div><div class="example-step"><span class="step-num">2</span><span>cos 315° = cos(360° − 45°) = cos 45° = √2/2.</span></div><div class="example-step"><span class="step-num">3</span><span>tan 120° = tan(180° − 60°) = −tan 60° = −√3.</span></div></div>
<div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Decide the sign from the quadrant of the <strong>original</strong> angle (CAST), then change the ratio only for 90° ± x and 270° ± x.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "sin(90° − x) equals:", options: ["sin x", "cos x", "−cos x", "−sin x"], answer: 1, topic: "Reduction formulae" },
        { type: "mc", text: "cos(90° + x) equals:", options: ["cos x", "−cos x", "sin x", "−sin x"], answer: 3, topic: "Reduction formulae" },
        { type: "input", text: "Without a calculator, find cos 300° as a fraction.", answer: "1/2", altAnswers: ["0,5", "0.5"], topic: "Reduction formulae" },
        { type: "mc", text: "cos(540° + x) simplifies to:", options: ["sin x", "−sin x", "cos x", "−cos x"], answer: 3, topic: "Reduction formulae" },
        { type: "input", text: "Simplify sin(360° − x)·sin(90° + x) ÷ cos(−x) to a single trig ratio.", answer: "-sinx", altAnswers: ["-sin x", "−sin x", "−sinx"], topic: "Reduction formulae" },
        { type: "mc", text: "tan(180° − x) equals:", options: ["tan x", "−tan x", "cot x", "−cot x"], answer: 1, topic: "Reduction formulae" },
        { type: "input", text: "Without a calculator, find cos 120° as a fraction.", answer: "-1/2", altAnswers: ["−1/2", "-0,5", "−0,5"], topic: "Reduction formulae" }
      ]
    },
    {
      id: 405,
      chapter: 4,
      name: "Shifted trigonometric graphs",
      fullName: "Shifts, amplitude and period of trigonometric graphs",
      lesson: {
        heading: "Shifted trigonometric graphs",
        sub: "Chapter 4 · Topic 6",
        body: `
          <p>Shifting a trig graph changes its phase, not its shape. A horizontal shift adds an angle inside the brackets; a vertical shift adds a constant outside them.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Reading a trig graph</div>
            <p>
              <span class="math">y = a·f(bx + c) + q</span>: amplitude <span class="math">|a|</span>, period <span class="math">360° ÷ |b|</span> (for sin and cos), and the graph shifts <strong>left by c ÷ b</strong> and up by q.
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <div class="example-step"><span class="step-num">1</span><span>cos 2x shifted 45° to the left: cos[2(x + 45°)] = cos(2x + 90°) = −sin 2x.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>y = 2 sin x − 1 has amplitude 2 and range −3 ≤ y ≤ 1.</span></div>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Sketch-type question: f(x) = 2cos(x − 30°) − 1 for x ∈ [−180°; 180°]</div><div class="example-step"><span class="step-num">1</span><span>Read off the features: amplitude 2, period 360°, shift 30° to the right, then 1 unit down.</span></div><div class="example-step"><span class="step-num">2</span><span>Range: from −2 − 1 = −3 to 2 − 1 = 1, so y ∈ [−3; 1].</span></div><div class="example-step"><span class="step-num">3</span><span>Maximum where x − 30° = 0°: (30°; 1). Minimum where x − 30° = −180°: (−150°; −3).</span></div><div class="example-step"><span class="step-num">4</span><span>x-intercepts: cos(x − 30°) = ½ → x − 30° = ±60° → x = 90° or x = −30°.</span></div><div class="example-step"><span class="step-num">5</span><span>y-intercept: f(0) = 2cos(−30°) − 1 = √3 − 1 ≈ 0,73.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> (x − 30°) shifts the graph 30° to the <strong>right</strong>, not the left. Check by substituting the x-value of a turning point.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "The period of y = sin 2x + 3 is:", options: ["360°", "180°", "90°", "720°"], answer: 1, topic: "Shifted trigonometric graphs" },
        { type: "mc", text: "cos(3x + 90°) equals:", options: ["cos 3x", "−sin 3x", "sin 3x", "−cos 3x"], answer: 1, topic: "Shifted trigonometric graphs" },
        { type: "input", text: "The graph of sin x is shifted 90° to the left. Give the new equation in simplest form.", answer: "cosx", altAnswers: ["cos x", "cos(x)"], topic: "Shifted trigonometric graphs" },
        { type: "mc", text: "The range of y = 3 sin x − 2 is:", options: ["[−1; 1]", "[−5; 1]", "[−3; 3]", "[−2; 1]"], answer: 1, topic: "Shifted trigonometric graphs" },
        { type: "input", text: "The graph of cos x is shifted 90° to the right. Give the new equation in simplest form.", answer: "sinx", altAnswers: ["sin x", "sin(x)"], topic: "Shifted trigonometric graphs" },
        { type: "mc", text: "The amplitude of y = −3 cos x + 1 is:", options: ["1", "−3", "3", "−1"], answer: 2, topic: "Shifted trigonometric graphs" },
        { type: "input", text: "Simplify cos(x − 90°) + sin(x + 90°).", answer: "sinx+cosx", altAnswers: ["sin x + cos x", "cosx+sinx", "cos x + sin x"], topic: "Shifted trigonometric graphs" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 4 Workbook — Trigonometry",
    questions: [
      { number: 1, text: "Without a calculator:", parts: [
        { label: "a", text: "Evaluate sin 105° using sin(60° + 45°).", marks: 4 },
        { label: "b", text: "Evaluate cos 2(30°) using each of the three double angle forms.", marks: 4 }
      ]},
      { number: 2, text: "Prove the following identities:", parts: [
        { label: "a", text: "cos(x + 45°) + cos(x − 45°) = √2 cos x", marks: 4 },
        { label: "b", text: "sin(A + B)/sin(A − B) = (tanA + tanB)/(tanA − tanB)", marks: 5 }
      ]},
      { number: 3, text: "Solve for x ∈ [0°; 360°]:", parts: [
        { label: "a", text: "cos(2x) = cos x", marks: 5 },
        { label: "b", text: "sin(x + 30°) = cos x", marks: 5 }
      ]},
      { number: 4, text: "<strong>Exam-style question</strong> — Answer the trigonometry questions below without a calculator where possible.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":230,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[8,-1.6],\"Q\":[4.6,2.2],\"P\":[4.6,7]},\"seg\":[[\"A\",\"B\",\"ln\",null,\"80 m\"],[\"A\",\"Q\"],[\"B\",\"Q\"],[\"P\",\"Q\",\"ac\"],[\"A\",\"P\",\"mu dash\"]],\"ra\":[[\"P\",\"Q\",\"A\"]],\"ang\":[[\"B\",\"A\",\"Q\",\"50°\",\"gn\",30],[\"Q\",\"B\",\"A\",\"60°\",\"gn\",24]],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"Q\":\"e\",\"P\":\"n\"}}'></div>", parts: [
        { label: "a", text: "Prove that cos 2x/(cos x − sin x) = cos x + sin x.", marks: 4 },
        { label: "b", text: "Determine the general solution of cos 2x + 5 cos x = 2.", marks: 6 },
        { label: "c", text: "PQ is a vertical tower with foot Q. A and B are on level ground with Q, AB = 80 m, ∠QAB = 50° and ∠QBA = 60°. The angle of elevation of P from A is 30°. Calculate AQ and the height PQ.", marks: 5 }
      ]}
    ],
    answers: {
      1: { a: "sin105°=sin60°cos45°+cos60°sin45°=(√3/2)(√2/2)+(½)(√2/2)=√6/4+√2/4=(√6+√2)/4", b: "cos60°=cos²30°−sin²30°=¾−¼=½; =1−2sin²30°=1−½=½; =2cos²30°−1=3/2−1=½ ✓" },
      2: { a: "LHS=(cosxcos45°−sinxsin45°)+(cosxcos45°+sinxsin45°)=2cosxcos45°=2cosx(√2/2)=√2cosx=RHS", b: "LHS=(sinAcosB+cosAsinB)/(sinAcosB−cosAsinB); divide numerator and denominator by cosAcosB → (tanA+tanB)/(tanA−tanB)=RHS" },
      3: { a: "cos2x=cosx→2cos²x−1=cosx→2cos²x−cosx−1=0→(2cosx+1)(cosx−1)=0→cosx=−½or1→x=120°,240°,0°,360°", b: "sinxcos30°+cosxsin30°=cosx→(√3/2)sinx+(½)cosx=cosx→(√3/2)sinx=½cosx→tanx=1/√3→x=30°,210°" },
      4: { a: "LHS = (cos²x − sin²x)/(cos x − sin x) = (cos x − sin x)(cos x + sin x)/(cos x − sin x) = cos x + sin x = RHS", b: "2cos²x − 1 + 5 cos x = 2 → 2cos²x + 5 cos x − 3 = 0 → (2 cos x − 1)(cos x + 3) = 0. cos x = ½: x = 60° + k·360° or x = 300° + k·360°, k ∈ ℤ; cos x = −3 has no solution", c: "∠AQB = 180° − 50° − 60° = 70°. Sine rule: AQ = 80 sin 60°/sin 70° = 73,7 m. PQ = AQ tan 30° = 42,6 m" }
    }
  }
});
