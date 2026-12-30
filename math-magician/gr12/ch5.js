// Math Magician — Grade 12, Chapter 5
// Polynomials — Remainder Theorem, Factor Theorem, Cubic Equations

MathMagician.registerChapter(5, {
  topics: [
    {
      id: 500,
      chapter: 5,
      name: "Remainder & factor theorems",
      fullName: "Polynomial division, remainder theorem, and factor theorem",
      lesson: {
        heading: "Remainder theorem and factor theorem",
        sub: "Chapter 5 · Topic 1",
        body: `
          <p>The <strong>remainder theorem</strong> and <strong>factor theorem</strong> allow us to work with polynomials efficiently without long division.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Remainder theorem</div>
            <p>
              When polynomial p(x) is divided by (x − a), the remainder is <span class="math">p(a)</span>.<br><br>
              If the remainder is 0, then (x − a) is a <strong>factor</strong> of p(x).
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Factor theorem</div>
            <p>
              (x − a) is a factor of p(x) if and only if <span class="math">p(a) = 0</span>.<br><br>
              To find factors of a cubic p(x) = ax³ + bx² + cx + d:<br>
              1. Test factors of <span class="math">d/a</span> (rational root theorem)<br>
              2. Once one factor (x − a) is found, divide to get a quadratic<br>
              3. Factorise the quadratic
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>p(x) = x³ − 2x² − 5x + 6<br>
            Test x = 1: p(1) = 1 − 2 − 5 + 6 = 0 ✓ → (x − 1) is a factor<br>
            Divide: p(x) = (x − 1)(x² − x − 6) = (x − 1)(x − 3)(x + 2)<br>
            Roots: x = 1, 3, −2</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-3,-9,4,10],"grid":1,"axes":{"ticks":2},"free":true,"fn":[{"f":"x*x*x-2*x*x-5*x+6","c":"ac"}],"pts":{"A":[-2,0],"B":[1,0],"C":[3,0],"D":[0,6]},"dots":true,"names":{"A":"−2","B":"1","C":"3","D":"(0 ; 6)"},"lab":{"A":"nw","B":"ne","C":"se","D":"e"},"cap":"p(x) = (x − 1)(x − 3)(x + 2): roots −2, 1 and 3"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Synthetic division (short method)</div>
            <p>
              To divide p(x) by (x − a): write coefficients of p(x), bring down first, then multiply by a and add repeatedly.<br>
              The last number is the remainder.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Divide a cubic by a factor: x³ − 4x² + x + 6 and (x − 2)</div><div class="example-step"><span class="step-num">1</span><span>(x − 2) is a factor, because 8 − 16 + 2 + 6 = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>Write (x − 2)(x² + kx − 3). The x² comes from x³ ÷ x, and the −3 comes from 6 ÷ (−2).</span></div><div class="example-step"><span class="step-num">3</span><span>Compare the x² terms: kx² − 2x² = −4x², so k = −2.</span></div><div class="example-step"><span class="step-num">4</span><span>(x − 2)(x² − 2x − 3) = (x − 2)(x − 3)(x + 1).</span></div><div class="example-step"><span class="step-num">5</span><span>The short method gives the same numbers. Use 2 with the coefficients 1; −4; 1; 6: bring down 1, then −4 + 2 = −2, then 1 − 4 = −3, then 6 − 6 = 0. The last number, 0, is the remainder.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Remainder / Factor Theorem Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter coefficients of p(x) = ax³+bx²+cx+d and a value — compute p(a) (the remainder).</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a (x³)</div><input id="g12c5a" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b (x²)</div><input id="g12c5b" type="number" value="-2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c (x)</div><input id="g12c5c" type="number" value="-5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">d (const)</div><input id="g12c5d" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Divide by (x−k), k=</div><input id="g12c5k" type="number" value="1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c5Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Evaluate</button>
            </div>
            <div id="g12c5Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const a=gv('g12c5a'),b=gv('g12c5b'),c=gv('g12c5c'),d=gv('g12c5d'),k=gv('g12c5k');
                const out=document.getElementById('g12c5Out');
                if([a,b,c,d,k].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter all values.</span>';return;}
                const rem=a*k*k*k+b*k*k+c*k+d;
                const pstr=(a!==0?a+'x³':'')+(b>=0&&a!==0?'+':'')+b+'x²'+(c>=0?'+':'')+c+'x'+(d>=0?'+':'')+d;
                let html='<span style="color:rgba(221,225,240,0.62);">p(x) = '+pstr+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">p('+k+') = '+a+'('+k+')³ + '+b+'('+k+')² + '+c+'('+k+') + '+d+'</span><br>';
                html+='<span style="color:'+(rem===0?'#6ee7b7':'#fcd34d')+';">p('+k+') = '+rem+'</span><br>';
                if(rem===0) html+='<span style="color:#6ee7b7;">✅ (x − '+k+') IS a factor of p(x)</span>';
                else html+='<span style="color:rgba(221,225,240,0.62);">Remainder when dividing by (x − '+k+') = '+rem+'</span>';
                out.innerHTML=html;
              }
              ['g12c5a','g12c5b','g12c5c','g12c5d','g12c5k'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c5Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: f(x) = x³ + px² + qx − 6 has a factor (x − 1) and leaves a remainder of −12 when divided by (x + 2). Find p and q</div><div class="example-step"><span class="step-num">1</span><span>f(1) = 0: 1 + p + q − 6 = 0 → p + q = 5.</span></div><div class="example-step"><span class="step-num">2</span><span>f(−2) = −12: −8 + 4p − 2q − 6 = −12 → 2p − q = 1.</span></div><div class="example-step"><span class="step-num">3</span><span>Add the equations: 3p = 6 → p = 2, so q = 3.</span></div><div class="example-step"><span class="step-num">4</span><span>Check: f(x) = x³ + 2x² + 3x − 6 and f(1) = 1 + 2 + 3 − 6 = 0 ✓.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Dividing by (x + 2) means substituting x = −2, not x = 2.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "p(x) = x³ − 3x + 2. Find the remainder when divided by (x − 2).", options: ["4", "0", "2", "6"], answer: 0, topic: "Remainder & factor theorems" },
        { type: "mc", text: "If p(3) = 0, then which is a factor of p(x)?", options: ["(x + 3)", "(x − 3)", "(3x − 1)", "(x · 3)"], answer: 1, topic: "Remainder & factor theorems" },
        { type: "input", text: "p(x) = 2x³ − 3x² + x − 4. Find p(2).", answer: "2", topic: "Remainder & factor theorems" },
        { type: "mc", text: "To find a factor of x³ + x² − 4x − 4, test integer factors of:", options: ["1", "4", "−4", "Both B and C"], answer: 3, topic: "Remainder & factor theorems" },
        { type: "mc", text: "x³ − 6x² + 11x − 6 = (x−1)(x−2)(x−3). The sum of the roots is:", options: ["6", "11", "−6", "−11"], answer: 0, topic: "Remainder & factor theorems" },
        { type: "mc", text: "Solve for x: x³ + 2x² − 5x − 6 = 0", options: ["x = −3, −1, 2", "x = −1, 1, 6", "x = 1, 2, 3", "x = −2, 1, 3"], answer: 0, topic: "Remainder & factor theorems" },
        { type: "input", text: "p(x) = x³ − 2x² + 3x − 5. R₁ is the remainder when p(x) is divided by (x − 3), and R₂ is the remainder when p(x) is divided by (x + 1). Calculate R₁ − R₂.", answer: "24", topic: "Remainder & factor theorems" }
      ]
    },
    {
      id: 501,
      chapter: 5,
      name: "Cubic polynomials — sketching & solving",
      fullName: "Solving cubic equations and sketching cubic functions",
      lesson: {
        heading: "Cubic equations and graphs",
        sub: "Chapter 5 · Topic 2",
        body: `
          <div class="tip-box"><span class="tip-icon">💡</span><span>Some steps in this lesson use the derivative, f′(x), to find turning points. The next chapter teaches it. If you have not done that chapter yet, skip those steps now and come back to them later.</span></div>
          <div class="def-box">
            <div class="def-box-title">📖 Solving cubic equations</div>
            <p>
              General method:<br>
              1. Move all terms to one side → p(x) = 0<br>
              2. Find one root using the factor theorem<br>
              3. Factorise as (x − a)(quadratic) = 0<br>
              4. Solve the quadratic (may have 0, 1, or 2 more real solutions)
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Sketching y = ax³ + bx² + cx + d</div>
            <p>
              Key features to find using calculus (from Ch 6) or algebra:<br>
              • y-intercept: set x = 0<br>
              • x-intercepts: solve p(x) = 0 (factor theorem)<br>
              • Turning points: solve p'(x) = 0<br>
              • End behaviour: if a > 0, falls left/rises right; if a &lt; 0, rises left/falls right<br>
              • Point of inflection: where concavity changes (p''(x) = 0)
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Sketch y = x³ − 3x + 2</div>
            <p>y-intercept: (0, 2)<br>
            x-intercepts: factor → (x−1)²(x+2) → x = 1 (double) and x = −2<br>
            Double root → tangent to x-axis at x = 1<br>
            y' = 3x² − 3 = 0 → x = ±1 (turning points at (1, 0) min and (−1, 4) max)<br>
            End: a > 0 → falls left, rises right</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-3,-2,3,6],"grid":1,"axes":{"ticks":1},"fn":[{"f":"x*x*x-3*x+2","c":"ac"}],"pts":{"M":[-1,4],"N":[1,0],"A":[-2,0],"Y":[0,2]},"dots":true,"names":{"M":"max (−1 ; 4)","N":"min (1 ; 0)","A":"(−2 ; 0)","Y":"(0 ; 2)"},"lab":{"M":"n","N":"s","A":"nw","Y":"e"},"cap":"y = x³ − 3x + 2: the double root at x = 1 is a turning point on the x-axis"}'></div>


          <div class="example-box"><div class="example-box-title">✏️ Example: When x³ has a coefficient: solve 2x³ + 3x² − 3x − 2 = 0</div><div class="example-step"><span class="step-num">1</span><span>Test x = 1: 2 + 3 − 3 − 2 = 0, so (x − 1) is a factor.</span></div><div class="example-step"><span class="step-num">2</span><span>Divide: (x − 1)(2x² + 5x + 2) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>Factorise the quadratic: (x − 1)(2x + 1)(x + 2) = 0.</span></div><div class="example-step"><span class="step-num">4</span><span>x = 1, x = −½ or x = −2.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Cubic Root Finder (Factor Theorem)</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter p(x) = ax³+bx²+cx+d — auto-tests rational roots, then shows full factorisation and roots.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a (x³)</div><input id="g12c5t2a" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b (x²)</div><input id="g12c5t2b" type="number" value="-2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c (x)</div><input id="g12c5t2c" type="number" value="-5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">d (const)</div><input id="g12c5t2d" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c5t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Find Roots</button>
            </div>
            <div id="g12c5t2Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const a=gv('g12c5t2a'),b=gv('g12c5t2b'),c=gv('g12c5t2c'),d=gv('g12c5t2d');
                const out=document.getElementById('g12c5t2Out');
                if([a,b,c,d].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Enter cubic coefficients (a ≠ 0).</span>';return;}
                const p=x=>a*x*x*x+b*x*x+c*x+d;
                // find rational root: test factors of d/a
                const absD=Math.abs(d),absA=Math.abs(a);
                let root1=null;
                const tests=[];
                for(let i=1;i<=absD*2+1;i++){for(let j=1;j<=absA+1;j++){[i/j,-i/j].forEach(r=>{if(Math.abs(p(r))<1e-9)tests.push(r);});}}
                if(tests.length>0) root1=tests[0];
                else{out.innerHTML='<span style="color:#fca5a5;">No simple rational root found. Try a different cubic.</span>';return;}
                // synthetic divide ax³+bx²+cx+d by (x−root1)
                const A=a,B=b+a*root1,C=c+B*root1;
                // quadratic: Ax²+Bx+C
                const disc=B*B-4*A*C;
                let html='<span style="color:rgba(221,225,240,0.62);">Rational root found: x = '+root1+' (tested by factor theorem)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Quotient after dividing by (x−'+root1+'): '+A+'x² + '+B+'x + '+f4(C)+'</span><br>';
                if(disc<0){
                  html+='<span style="color:rgba(221,225,240,0.62);">Δ = '+f4(disc)+' < 0 → quadratic has no real roots</span><br>';
                  html+='<span style="color:#6ee7b7;">Only real root: x = '+root1+'</span>';
                } else if(disc===0){
                  const r2=-B/(2*A);
                  html+='<span style="color:#6ee7b7;">Roots: x = '+root1+' and x = '+f4(r2)+' (double root)</span>';
                } else {
                  const r2=(-B+Math.sqrt(disc))/(2*A),r3=(-B-Math.sqrt(disc))/(2*A);
                  html+='<span style="color:rgba(221,225,240,0.62);">Δ = '+f4(disc)+' → two more roots from quadratic formula</span><br>';
                  html+='<span style="color:#6ee7b7;">Roots: x = '+f4(root1)+',  x = '+f4(r2)+',  x = '+f4(r3)+'</span>';
                }
                out.innerHTML=html;
              }
              ['g12c5t2a','g12c5t2b','g12c5t2c','g12c5t2d'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c5t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Sketch f(x) = −x³ + 3x² + 9x − 27</div><div class="example-step"><span class="step-num">1</span><span>Factorise: f(x) = −(x³ − 3x² − 9x + 27) = −(x − 3)²(x + 3). x-intercepts: x = −3 and x = 3 (repeated: the graph touches).</span></div><div class="example-step"><span class="step-num">2</span><span>y-intercept: −27.</span></div><div class="example-step"><span class="step-num">3</span><span>f′(x) = −3x² + 6x + 9 = −3(x − 3)(x + 1) → turning points at x = 3: (3; 0) maximum, and x = −1: (−1; −32) minimum.</span></div><div class="example-step"><span class="step-num">4</span><span>a &lt; 0: the graph rises on the left and falls on the right.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> A repeated root means the graph <strong>touches</strong> the x-axis there and that point is a turning point.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Solve: x³ − 7x + 6 = 0. The roots are:", options: ["1, 2, −3", "−1, −2, 3", "−1, 3, −2", "1, 2, 3"], answer: 0, topic: "Cubic polynomials — sketching & solving" },
        { type: "mc", text: "If a cubic has a double root at x = 2 and another root at x = −1, it could be:", options: ["(x−2)²(x+1)", "(x+2)²(x−1)", "(x−2)(x+1)²", "(x+2)(x−1)²"], answer: 0, topic: "Cubic polynomials — sketching & solving" },
        { type: "mc", text: "y = −2x³ + … End behaviour:", options: ["Falls left, rises right", "Rises left, falls right", "Falls both sides", "Rises both sides"], answer: 1, topic: "Cubic polynomials — sketching & solving" },
        { type: "input", text: "p(x) = x³ + kx² − x − 6 and (x+2) is a factor. Find k.", answer: "3", topic: "Cubic polynomials — sketching & solving" },
        { type: "mc", text: "A cubic equation can have at most how many real roots?", options: ["1", "2", "3", "4"], answer: 2, topic: "Cubic polynomials — sketching & solving" },
        { type: "mc", text: "Solve for x: 2x³ − x² − 5x − 2 = 0", options: ["x = −1, −½, 2", "x = 1, ½, −2", "x = −1, 2, 5", "x = 1, −2, −5"], answer: 0, topic: "Cubic polynomials — sketching & solving" },
        { type: "input", text: "x³ − x² − 4x + 4 = 0 has roots p < q < r. Calculate the value of p·q·r.", answer: "-4", altAnswers: ["−4"], topic: "Cubic polynomials — sketching & solving" }
      ]
    },
    {
      id: 502,
      chapter: 5,
      name: "Finding unknown coefficients",
      fullName: "Using the remainder and factor theorems to find unknown coefficients in a polynomial",
      lesson: {
        heading: "Finding unknown coefficients with the remainder and factor theorems",
        sub: "Chapter 5 · Topic 3",
        body: `
          <p>A very common Grade 12 question style gives a polynomial with one or more unknown coefficients (like p or k) and a condition on the remainder or a known factor — you must set up and solve an equation for the unknown(s).</p>

          <div class="def-box">
            <div class="def-box-title">📖 The method</div>
            <p>
              1. Use the given condition — "(x − a) is a factor" means p(a) = 0; "remainder is R when divided by (x − a)" means p(a) = R.<br>
              2. Substitute x = a into p(x) (which contains the unknown constant).<br>
              3. Set the resulting expression equal to 0 (factor) or R (remainder).<br>
              4. Solve the resulting equation for the unknown.<br><br>
              If there are two unknowns, you need two conditions (two equations, solved simultaneously).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: One unknown</div>
            <p>p(x) = 2x³ + kx² − 5x + 6, and (x − 1) is a factor. Find k.<br>
            p(1) = 2 + k − 5 + 6 = 0 → k + 3 = 0 → k = −3</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Remainder given, not zero</div>
            <p>p(x) = x³ − px + 4 leaves a remainder of 10 when divided by (x − 3). Find p.<br>
            p(3) = 27 − 3p + 4 = 10 → 31 − 3p = 10 → 3p = 21 → p = 7</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Two unknowns</div>
            <p>p(x) = x³ + ax² + bx − 6. (x − 1) and (x − 2) are both factors. Find a and b.<br>
            p(1) = 1 + a + b − 6 = 0 → a + b = 5<br>
            p(2) = 8 + 4a + 2b − 6 = 0 → 4a + 2b = −2 → 2a + b = −1<br>
            Subtract: a = −6, then b = 11</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Exam tip</div>
            <p>Always double-check your unknown by substituting it back into p(x) and confirming p(a) really does equal 0 (or the stated remainder).</p>
          </div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Unknown Coefficient Solver</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">p(x) = x³ + kx² + cx + d (coefficient of x³ fixed at 1). Given (x − root) is a factor, solve for k.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c (x coeff)</div><input id="g12c5u_c" type="number" value="-1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">d (const)</div><input id="g12c5u_d" type="number" value="-6" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Root a (x−a is factor)</div><input id="g12c5u_a" type="number" value="-2" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Remainder R (0 = factor)</div><input id="g12c5u_R" type="number" value="0" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c5uBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve for k</button>
            </div>
            <div id="g12c5uOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const c=gv('g12c5u_c'),d=gv('g12c5u_d'),a=gv('g12c5u_a'),R=gv('g12c5u_R');
                const out=document.getElementById('g12c5uOut');
                if([c,d,a,R].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter all values.</span>';return;}
                if(a===0){out.innerHTML='<span style="color:#fca5a5;">Root a cannot be 0 with this setup (k coefficient vanishes).</span>';return;}
                // p(x) = x^3 + k x^2 + c x + d; p(a) = a^3 + k a^2 + c a + d = R
                // solve for k: k = (R - a^3 - c*a - d) / a^2
                const k=(R - a*a*a - c*a - d)/(a*a);
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">p(x) = x³ + kx² + '+c+'x + '+d+'</span><br>'+
                  '<span style="color:rgba(221,225,240,0.62);">p('+a+') = '+a+'³ + k('+a+')² + '+c+'('+a+') + '+d+' = '+R+'</span><br>'+
                  '<span style="color:#6ee7b7;">k = '+f4(k)+'</span>';
              }
              ['g12c5u_c','g12c5u_d','g12c5u_a','g12c5u_R'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c5uBtn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "input", text: "p(x) = 2x³ + kx² − 7x + 9, and (x − 1) is a factor. Find k.", answer: "-4", altAnswers: ["−4"], topic: "Finding unknown coefficients" },
        { type: "mc", text: "p(x) = x³ − px + 5 leaves remainder 9 when divided by (x − 2). Which equation finds p?", options: ["8 − 2p + 5 = 9", "8 + 2p + 5 = 9", "4 − 2p + 5 = 9", "2 − p + 5 = 9"], answer: 0, topic: "Finding unknown coefficients" },
        { type: "input", text: "Using p(x) = x³ − px + 5 with remainder 9 at x = 2 (8 − 2p + 5 = 9), find p.", answer: "2", topic: "Finding unknown coefficients" },
        { type: "mc", text: "If a polynomial has TWO unknown coefficients, how many known factor/remainder conditions do you generally need?", options: ["One", "Two", "Three", "None — one is always enough"], answer: 1, topic: "Finding unknown coefficients" },
        { type: "input", text: "p(x) = x³ + ax² + bx − 8. (x−1) and (x−2) are factors, giving a+b=7 and 2a+b=0. Find a.", answer: "-7", altAnswers: ["−7"], topic: "Finding unknown coefficients" },
        { type: "mc", text: "p(x) = x³ + ax² + bx − 4. (x − 1) is a factor, and p(x) leaves a remainder of −6 when divided by (x + 1). Determine a and b.", options: ["a = 1, b = 2", "a = 2, b = 1", "a = −1, b = 4", "a = 3, b = 0"], answer: 0, topic: "Finding unknown coefficients" },
        { type: "mc", text: "p(x) = 3x³ + kx² + 4, and (x − 2) is a factor. Determine k, and hence find all three roots of p(x) = 0.", options: ["k = −7; roots: −⅔, 1, 2", "k = 7; roots: ⅔, −1, −2", "k = −7; roots: −1, 2, 3", "k = 4; roots: −2, 1, 2"], answer: 0, topic: "Finding unknown coefficients" },
        { type: "input", text: "f(x) = x³ + px² + qx + 6 is divisible by both (x − 1) and (x − 2). Find p.", answer: "0", topic: "Finding unknown coefficients" }
      ]
    },
    {
      id: 503,
      chapter: 5,
      name: "Sketching cubic graphs from key features",
      fullName: "Combining x-intercepts, y-intercept, turning points, and end behaviour to sketch a cubic",
      lesson: {
        heading: "Sketching cubic graphs from key features",
        sub: "Chapter 5 · Topic 4",
        body: `
          <p>Once you can factorise a cubic and find its roots, sketching the graph is about combining all the key features into one coherent, correctly-shaped curve.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Checklist for sketching y = ax³ + bx² + cx + d</div>
            <p>
              • <strong>y-intercept:</strong> the value of d (set x = 0)<br>
              • <strong>x-intercepts:</strong> roots from the factor theorem — note single vs double (repeated) roots<br>
              • <strong>Shape at a repeated root:</strong> the curve <em>touches</em> the x-axis (like a parabola) at a double root, and <em>crosses straight through with an inflection-like flattening</em> at a triple root<br>
              • <strong>End behaviour:</strong> a > 0 → down on the far left, up on the far right; a &lt; 0 → up on the far left, down on the far right<br>
              • <strong>Turning points:</strong> found using calculus (derivative = 0) — covered fully in the Differential Calculus chapter, but you should recognise that a cubic has at most 2 turning points
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Sketch y = (x+2)(x−1)²</div>
            <p>Roots: x = −2 (single, curve crosses) and x = 1 (double, curve touches)<br>
            y-intercept: (0+2)(0−1)² = 2(1) = 2 → (0; 2)<br>
            a > 0 (expand: leading term is x³) → falls left, rises right<br>
            Shape: comes up from bottom-left, crosses at x=−2, rises to a local max, comes back down to touch the x-axis at x=1, then rises again to the right.</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Reading a sketch backwards</div>
            <p>Given a sketch showing x-intercepts at −2, 1 (double) and a y-intercept of 2, you can reconstruct the equation: y = a(x+2)(x−1)², then substitute the y-intercept to find a.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Find the equation from the x-intercepts and one more point</div><div class="example-step"><span class="step-num">1</span><span>A cubic touches the x-axis at x = 1, cuts it at x = −4 and has a y-intercept of 8. The double root gives a square: y = a(x + 4)(x − 1)².</span></div><div class="example-step"><span class="step-num">2</span><span>Substitute (0; 8): 8 = a(4)(−1)² = 4a, so a = 2.</span></div><div class="example-step"><span class="step-num">3</span><span>Another cubic has x-intercepts −2, 1 and 4 and a y-intercept of 16. Then 16 = a(2)(−1)(−4) = 8a, so a = 2.</span></div><div class="example-step"><span class="step-num">4</span><span>Now you can find any value: f(2) = 2(4)(1)(−2) = −16.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: The graph touches the x-axis at a turning point: find k if f(x) = x³ − 27x + k touches the x-axis at its minimum</div><div class="example-step"><span class="step-num">1</span><span>This needs the derivative from the next chapter: f′(x) = 3x² − 27 = 0, so x = 3 or x = −3.</span></div><div class="example-step"><span class="step-num">2</span><span>The number in front of x³ is positive, so the graph goes up, down and up again. The minimum is on the right, at x = 3.</span></div><div class="example-step"><span class="step-num">3</span><span>Touching the x-axis means f(3) = 0: 27 − 81 + k = 0, so k = 54.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">📈 Cubic Graph Plotter</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter coefficients a, b, c, d for y = ax³+bx²+cx+d and see the sketch with intercepts marked.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div><input id="g12c5pa" type="number" value="1" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b</div><input id="g12c5pb" type="number" value="0" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c</div><input id="g12c5pc" type="number" value="-3" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">d</div><input id="g12c5pd" type="number" value="2" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c5pBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Plot</button>
            </div>
            <div style="display:flex;gap:8px 20px;flex-wrap:wrap;align-items:flex-start;"><div style="flex:0 1 440px;min-width:0;"><svg id="g12c5pSvg" viewBox="0 0 340 300" style="width:100%;max-width:440px;background:#1e1b4b;border-radius:10px;border:1px solid rgba(99,102,241,0.25);"></svg></div>
            <div id="g12c5pOut" style="flex:1 1 230px;min-width:0;font-size:13px;line-height:1.8;color:rgba(221,225,240,0.85);min-height:24px;margin-top:8px;"></div></div>
            <script>
            (function(){
              const svgNS='http://www.w3.org/2000/svg';
              const svg=document.getElementById('g12c5pSvg');
              const W=340,H=300;
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function el(tag,attrs){const e=document.createElementNS(svgNS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);return e;}
              function draw(){
                const a=gv('g12c5pa'),b=gv('g12c5pb'),c=gv('g12c5pc'),d=gv('g12c5pd');
                const out=document.getElementById('g12c5pOut');
                svg.innerHTML='';
                if([a,b,c,d].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Enter coefficients (a ≠ 0).</span>';return;}
                const p=x=>((a*x+b)*x+c)*x+d;
                const r2=v=>{const n=Math.round(v*100)/100;return String(n===0?0:n).replace('-','−');};
                // turning points (or the point of inflection if there are none)
                const D=b*b-3*a*c, tp=D>0?[(-b-Math.sqrt(D))/(3*a),(-b+Math.sqrt(D))/(3*a)].sort((u,v)=>u-v):[];
                const key=tp.length?tp:[-b/(3*a)];
                // x-intercepts: one search in every stretch where the graph only rises or only falls
                const R=1+Math.max(Math.abs(b/a),Math.abs(c/a),Math.abs(d/a)), size=x=>Math.abs(a*x*x*x)+Math.abs(b*x*x)+Math.abs(c*x)+Math.abs(d)+1e-9;
                const touch=x=>Math.abs(p(x))<1e-9*size(x), roots=key.filter(touch), stops=[-R].concat(tp,[R]);
                for(let i=0;i<stops.length-1;i++){
                  let lo=stops[i],hi=stops[i+1];
                  if(touch(lo)||touch(hi)||p(lo)*p(hi)>0)continue;
                  for(let k=0;k<80;k++){const m=(lo+hi)/2;if(p(lo)*p(m)<=0)hi=m;else lo=m;}
                  if(!roots.some(q=>Math.abs(q-lo)<1e-4))roots.push((lo+hi)/2);
                }
                roots.sort((u,v)=>u-v);
                // window: shows the intercepts and the turning points
                const span=(vals,least)=>{let lo=Math.min(0,...vals),hi=Math.max(0,...vals);const m=Math.max((hi-lo)*0.22,(least-(hi-lo))/2,least*0.15);return [lo-m,hi+m];};
                const [x0,x1]=span(roots.concat(key),4),[y0,y1]=span([d].concat(key.map(p)),6);
                const toPx=(x,y)=>[(x-x0)/(x1-x0)*W, H-(y-y0)/(y1-y0)*H], [ox,oy]=toPx(0,0);
                const line=(X1,Y1,X2,Y2,o)=>svg.appendChild(el('line',{x1:X1,y1:Y1,x2:X2,y2:Y2,stroke:'rgba(221,225,240,'+o+')','stroke-width':1}));
                const T=(x,y,t,an)=>{const e=el('text',{x:x,y:y,'font-size':10,'text-anchor':an,fill:'rgba(221,225,240,0.75)'});e.textContent=t;svg.appendChild(e);};
                const step=r=>{const m=Math.pow(10,Math.floor(Math.log10(r/7)));return m*[1,2,5,10].find(k=>k*m>=r/7);};
                line(0,oy,W,oy,0.30);line(ox,0,ox,H,0.30);
                const sx=step(x1-x0),sy=step(y1-y0),low=oy+16>H,left=ox<34;
                for(let n=Math.ceil(x0/sx);n*sx<=x1;n++){const X=toPx(n*sx,0)[0];if(!n||X<10||X>W-14)continue;line(X,oy-3,X,oy+3,0.45);T(X,low?oy-6:oy+14,r2(n*sx),'middle');}
                for(let n=Math.ceil(y0/sy);n*sy<=y1;n++){const Y=toPx(0,n*sy)[1];if(!n||Y<18||Y>H-6)continue;line(ox-3,Y,ox+3,Y,0.45);T(left?ox+6:ox-6,Y+3.5,r2(n*sy),left?'start':'end');}
                T(W-4,oy-6,'x','end');T(ox+7,11,'y','start');
                let pts=[];
                for(let px=0;px<=W;px+=1){const Y=toPx(0,p(x0+px/W*(x1-x0)))[1];pts.push(px+','+Math.max(-2000,Math.min(2000,Y)).toFixed(1));}
                svg.appendChild(el('polyline',{points:pts.join(' '),fill:'none',stroke:'#6ee7b7','stroke-width':2}));
                const dot=(x,y,col)=>{const [X,Y]=toPx(x,y);svg.appendChild(el('circle',{cx:X,cy:Y,r:4,fill:col}));};
                roots.forEach(x=>dot(x,0,'#fca5a5'));dot(0,d,'#fcd34d');
                const term=(k,v)=>!k?'':(k<0?' − ':' + ')+(Math.abs(k)===1&&v?'':Math.abs(k))+v;
                const eq=(term(a,'x³')+term(b,'x²')+term(c,'x')+term(d,'')).replace(/^ [+] /,'').replace(/^ − /,'−');
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">y = '+eq+'</span><br>'+
                  '<span style="color:#fcd34d;">● y-intercept: (0; '+r2(d)+')</span><br>'+
                  '<span style="color:#fca5a5;">● '+(roots.length>1?'x-intercepts':'x-intercept')+': '+roots.map(x=>'('+r2(x)+'; 0)').join(', ')+'</span><br>'+
                  '<span style="color:rgba(221,225,240,0.62);">End behaviour: '+(a>0?'falls left, rises right':'rises left, falls right')+'</span>';
              }
              ['g12c5pa','g12c5pb','g12c5pc','g12c5pd'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')draw();});});
              document.getElementById('g12c5pBtn').addEventListener('click',draw);
              draw();
            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "At a double (repeated) root, a cubic graph:", options: ["Crosses the x-axis steeply", "Touches the x-axis and turns back", "Has a vertical asymptote", "Has a y-intercept there"], answer: 1, topic: "Sketching cubic graphs from key features" },
        { type: "mc", text: "y = (x+3)(x−2)² has x-intercepts at:", options: ["x = −3 only", "x = −3 (crosses) and x = 2 (touches)", "x = 3 and x = −2", "x = −3 and x = 2, both crossing"], answer: 1, topic: "Sketching cubic graphs from key features" },
        { type: "input", text: "y = a(x+2)(x−1)² passes through (0; 8). Find a.", answer: "4", topic: "Sketching cubic graphs from key features" },
        { type: "mc", text: "A cubic with a > 0 and only one real root (no repeated roots) will:", options: ["Fall left, rise right, crossing the x-axis exactly once", "Rise left, fall right", "Touch the x-axis twice", "Have no y-intercept"], answer: 0, topic: "Sketching cubic graphs from key features" },
        { type: "mc", text: "The maximum number of turning points a cubic graph can have is:", options: ["1", "2", "3", "0"], answer: 1, topic: "Sketching cubic graphs from key features" },
        { type: "input", text: "The graph of a cubic has x-intercepts at x = −3 and x = 2 (double root), and a y-intercept at (0; −24). Determine the value of a in y = a(x+3)(x−2)².", answer: "-2", altAnswers: ["−2"], topic: "Sketching cubic graphs from key features" },
        { type: "input", text: "A cubic graph has a double root at x = −1, a single root at x = 3, and passes through the point (1; −16). Determine the value of a in y = a(x+1)²(x−3).", answer: "2", topic: "Sketching cubic graphs from key features" },
        { type: "input", text: "The cubic f has x-intercepts at −1, 2 and 3, and its y-intercept is 12.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"free\":true,\"w\":280,\"h\":230,\"view\":[-2,-16,4,16],\"pad\":26,\"axes\":{\"tx\":1,\"ty\":4},\"pts\":{\"P\":[-1,0],\"Q\":[2,0],\"R\":[3,0],\"S\":[0,12]},\"nolab\":[\"P\",\"Q\",\"R\",\"S\"],\"dots\":true,\"fn\":[{\"f\":\"2*(x+1)*(x-2)*(x-3)\",\"lab\":[3.75,8,\"f\"]}]}'></div>Find f(1).", answer: "8", topic: "Sketching cubic graphs from key features" },
        { type: "input", text: "The graph of f(x) = x³ − 3x² − 9x + k touches the x-axis at its local minimum. Find k.", answer: "27", topic: "Sketching cubic graphs from key features" }
      ]
    },
    {
      id: 504,
      chapter: 5,
      name: "Cubic–line intersections & inequalities",
      fullName: "Where a cubic meets a line, tangents from repeated roots, and solving inequalities such as x·f′(x) < 0 from a graph",
      lesson: {
        heading: "Cubic–line intersections & inequalities",
        sub: "Chapter 5 · Topic 5",
        body: `
          <div class="example-box"><div class="example-box-title">✏️ Example: A reminder of the derivative, which the next chapter teaches</div><div class="example-step"><span class="step-num">1</span><span>The derivative of xⁿ is nxⁿ⁻¹, and the derivative of a number is 0. So f(x) = x³ − 6x² + 5x + 1 has f′(x) = 3x² − 12x + 5.</span></div><div class="example-step"><span class="step-num">2</span><span>f′(a) is the gradient of the tangent at x = a. At a turning point f′(x) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>f″(x) is the derivative of f′(x). Here f″(x) = 6x − 12. The point of inflection is where f″(x) = 0, so at x = 2.</span></div><div class="example-step"><span class="step-num">4</span><span>If this is new to you, do Chapter 6 first and then come back to this lesson.</span></div></div>
          <p>Paper 1 calculus questions often give a cubic f and a line g, then ask where they meet, when one is above the other, and for which x an expression such as <span class="math">x·f′(x)</span> is negative. These are reading-the-sign questions.</p><div class="def-box"><div class="def-box-title">📖 Where a cubic meets a line</div><p>Set f(x) = g(x), move everything to one side and solve the cubic, using the factor theorem. A <strong>repeated root</strong> means the line is a <strong>tangent</strong> at that point.</p></div><div class="example-box"><div class="example-box-title">✏️ Example 1: f(x) = x³ − 4x² + x + 6 and g(x) = x + 6</div><div class="example-step"><span class="step-num">1</span><span>x³ − 4x² + x + 6 = x + 6 ⟹ x³ − 4x² = 0 ⟹ x²(x − 4) = 0</span></div><div class="example-step"><span class="step-num">2</span><span>x = 0 (repeated root: g touches f at (0; 6)) or x = 4, giving (4; 10).</span></div><div class="example-step"><span class="step-num">3</span><span>Check: f′(x) = 3x² − 8x + 1, so f′(0) = 1 = gradient of g. g is the tangent at x = 0.</span></div><div class="example-step"><span class="step-num">4</span><span>f(x) ≥ g(x) ⟺ x²(x − 4) ≥ 0 ⟺ x = 0 or x ≥ 4.</span></div></div><div class="def-box"><div class="def-box-title">📖 Reading signs from the graph</div><p>f(x) &gt; 0: graph above the x-axis. &nbsp; f′(x) &gt; 0: graph increasing. &nbsp; f′(x) &lt; 0: graph decreasing. &nbsp; f′′(x) &gt; 0: concave up (right of the point of inflection when a &gt; 0).<br>For a <strong>product</strong> such as x·f′(x) &lt; 0, the two factors must have <strong>opposite signs</strong>; for a product &gt; 0 they must have the <strong>same sign</strong>. Draw two sign lines and compare.</p></div><div class="example-box"><div class="example-box-title">✏️ Example 2: f(x) = x³ − 3x² − 9x + 27 = (x − 3)²(x + 3)</div><div class="example-step"><span class="step-num">1</span><span>f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1): turning points at x = −1 (maximum, f(−1) = 32) and x = 3 (minimum, f(3) = 0).</span></div><div class="example-step"><span class="step-num">2</span><span>f(x) &lt; 0 for x &lt; −3. &nbsp; f′(x) &lt; 0 (decreasing) for −1 &lt; x &lt; 3.</span></div><div class="example-step"><span class="step-num">3</span><span>x·f′(x) &gt; 0: both positive for x &gt; 3; both negative for −1 &lt; x &lt; 0. Answer: −1 &lt; x &lt; 0 or x &gt; 3.</span></div><div class="example-step"><span class="step-num">4</span><span>f(x)·f′(x) ≤ 0: x ≤ −3 or −1 ≤ x ≤ 3.</span></div><div class="example-step"><span class="step-num">5</span><span>f′′(x) = 6x − 6: concave up for x &gt; 1; point of inflection at x = 1.</span></div></div>          <div class="example-box"><div class="example-box-title">✏️ Example: Find k so that y = 5x + k is a tangent to f(x) = x³ + 2x + 4 at x = 1</div><div class="example-step"><span class="step-num">1</span><span>Check the gradient: f′(x) = 3x² + 2, so f′(1) = 5. This matches the line.</span></div><div class="example-step"><span class="step-num">2</span><span>The tangent and the graph share the point where x = 1: f(1) = 1 + 2 + 4 = 7.</span></div><div class="example-step"><span class="step-num">3</span><span>7 = 5(1) + k, so k = 2.</span></div></div>
<div class="tip-box"><span class="tip-icon">💡</span><span>Include the endpoints only when the inequality has ≤ or ≥, and remember that a repeated root (a touching point) makes the expression zero there without changing sign.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "f(x) = x³ − 6x² + 2x + 5 and g(x) = 2x + 5. Find the x-coordinate of the point where g CUTS (not touches) f.", "answer": "6", "topic": "Cubic–line intersections & inequalities"},
        {"type": "mc", "text": "When f(x) − g(x) has a repeated root at x = a, the line g is:", "options": ["a tangent to f at x = a", "parallel to f", "perpendicular to f at x = a", "an asymptote"], "answer": 0, "topic": "Cubic–line intersections & inequalities"},
        {"type": "mc", "text": "For f(x) = (x − 5)²(x + 1), for which x is f decreasing?", "options": ["1 < x < 5", "x < 1", "x > 5", "−1 < x < 5"], "answer": 0, "topic": "Cubic–line intersections & inequalities"},
        {"type": "mc", "text": "For f(x) = (x − 5)²(x + 1), solve x·f′(x) > 0.", "options": ["0 < x < 1 or x > 5", "1 < x < 5", "x < 0 or 1 < x < 5", "x > 1"], "answer": 0, "topic": "Cubic–line intersections & inequalities"},
        {"type": "input", "text": "f(x) = x³ − 9x² + 15x + 25. Find the x-coordinate of the point of inflection.", "answer": "3", "topic": "Cubic–line intersections & inequalities"},
        {"type": "mc", "text": "f(x) = x³ − 6x² + 2x + 5, g(x) = 2x + 5. For which x is f(x) ≥ g(x)?", "options": ["x = 0 or x ≥ 6", "0 ≤ x ≤ 6", "x ≥ 6", "x ≤ 0"], "answer": 0, "topic": "Cubic–line intersections & inequalities"},
        {"type": "mc", "text": "A cubic with a > 0 has turning points at x = −2 and x = 1. Where is f′(x) < 0?", "options": ["−2 < x < 1", "x < −2 or x > 1", "x > 1", "x < −2"], "answer": 0, "topic": "Cubic–line intersections & inequalities"},
        {"type": "input", "text": "The line y = 2x + k is a tangent to f(x) = x³ − x at the point where x = 1. Find k.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":230,\"view\":[-2,-5,2.4,5],\"free\":true,\"axes\":{},\"pts\":{\"A\":[-1.4,-4.8],\"B\":[2.4,2.8],\"P\":[1,0]},\"seg\":[[\"A\",\"B\",\"ac\"]],\"fn\":[{\"f\":\"x*x*x-x\",\"lab\":[2.05,4.4,\"f\"]}],\"nolab\":[\"A\",\"B\",\"P\"],\"dots\":[\"P\"]}'></div>", "answer": "-2", "altAnswers": ["−2"], "topic": "Cubic–line intersections & inequalities"}
      ]
    }
  ],
  workbook: {
    title: "Chapter 5 Workbook — Polynomials",
    questions: [
      { number: 1, text: "p(x) = 2x³ + x² − 13x + 6", parts: [
        { label: "a", text: "Show that (x − 2) is a factor.", marks: 2 },
        { label: "b", text: "Fully factorise p(x).", marks: 4 },
        { label: "c", text: "Solve p(x) = 0.", marks: 2 }
      ]},
      { number: 2, text: "f(x) = x³ − x² − 8x + 12", parts: [
        { label: "a", text: "Find all x-intercepts.", marks: 5 },
        { label: "b", text: "Find the y-intercept.", marks: 1 },
        { label: "c", text: "Describe the end behaviour.", marks: 2 },
        { label: "d", text: "Make a rough sketch.", marks: 3 }
      ]},
      { number: 3, text: "kx³ − 3x² + 2x + 4 has remainder 12 when divided by (x − 2). Find k.", parts: [
        { label: "a", text: "Apply the remainder theorem.", marks: 2 },
        { label: "b", text: "Solve for k.", marks: 2 }
      ]},
      { number: 4, text: "The table below gives values of p(x) = x³ − 3x² − x + 3 for several values of x:<br><table style='border-collapse:collapse;font-family:monospace;font-size:12px;margin-top:6px;'><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>x</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>4</td></tr><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>p(x)</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−15</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>15</td></tr></table>", parts: [
        { label: "a", text: "Use the table to write down the x-intercepts of the graph of p.", marks: 2 },
        { label: "b", text: "Write down the y-intercept.", marks: 1 },
        { label: "c", text: "Hence write p(x) in fully factorised form.", marks: 2 },
        { label: "d", text: "Describe the end behaviour of the graph, referring to the table values at x = −2 and x = 4.", marks: 2 }
      ]},
      { number: 5, text: "<strong>Exam-style question</strong> — f(x) = 2x³ − 3x² − 11x + 6", parts: [
        { label: "a", text: "Show that (x − 3) is a factor of f(x).", marks: 2 },
        { label: "b", text: "Hence factorise f(x) fully.", marks: 3 },
        { label: "c", text: "Write down the x-intercepts of the graph of f.", marks: 1 },
        { label: "d", text: "Solve f(x) ≥ 0.", marks: 3 },
        { label: "e", text: "Calculate the remainder when f(x) is divided by (x + 1).", marks: 2 },
        { label: "f", text: "Draw a neat sketch of f, showing the intercepts with the axes.", marks: 2 }
      ]}
    ],
    answers: {
      1: { a: "p(2)=16+4−26+6=0 ✓", b: "p(x)=(x−2)(2x²+5x−3)=(x−2)(2x−1)(x+3)", c: "x=2, x=½, x=−3" },
      2: { a: "Test x=2: 8−4−16+12=0 ✓; divide: (x−2)(x²+x−6)=(x−2)(x+3)(x−2)=(x−2)²(x+3); x=2(double),x=−3", b: "(0,12)", c: "a=1>0: falls left, rises right", d: "Touches x-axis at 2, cuts at −3, y-int at 12" },
      3: { a: "p(2)=8k−12+4+4=8k−4=12", b: "8k=16→k=2" },
      4: { a: "x = −1, 1, 3 (the values of x where p(x) = 0 in the table)", b: "(0; 3)", c: "p(x) = (x+1)(x−1)(x−3)", d: "Leading coefficient a = 1 > 0, so the graph falls to the left and rises to the right — confirmed by the table: p(−2) = −15 (very negative as x decreases) and p(4) = 15 (positive and increasing as x increases)." },
      5: { a: "f(3) = 54 − 27 − 33 + 6 = 0, so (x − 3) is a factor", b: "f(x) = (x − 3)(2x² + 3x − 2) = (x − 3)(2x − 1)(x + 2)", c: "x = 3, x = ½, x = −2", d: "a &gt; 0: −2 ≤ x ≤ ½ or x ≥ 3", e: "f(−1) = −2 − 3 + 11 + 6 = 12", f: "Cubic rising to the right, cutting the x-axis at −2, ½ and 3 and the y-axis at 6" }
    }
  }
});
