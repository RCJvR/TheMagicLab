// Math Magician — Grade 10, Chapter 4
// Equations and Inequalities

MathMagician.registerChapter(4, {
  topics: [
    {
      id: 400,
      chapter: 4,
      name: "Linear & quadratic equations",
      fullName: "Solving linear equations, quadratic equations, and simultaneous equations",
      lesson: {
        heading: "Linear, quadratic, and simultaneous equations",
        sub: "Chapter 4 · Topic 1",
        body: `
          <p>Equations are mathematical statements that two expressions are equal. Grade 10 introduces <strong>quadratic equations</strong> and <strong>simultaneous equations</strong>.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Linear equations</div>
            <p>Form: <span class="math">ax + b = c</span>. Isolate x by performing inverse operations on both sides.<br>
            Example: <span class="math">3x − 5 = 7 → 3x = 12 → x = 4</span></p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Quadratic equations</div>
            <p>Form: <span class="math">ax² + bx + c = 0</span>. Methods:<br>
            1. <strong>Factorisation</strong> — set each factor = 0<br>
            2. <strong>Formula:</strong> <span class="math">x = (−b ± √(b²−4ac)) / 2a</span></p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Solve x² − 5x + 6 = 0</div>
            <p><strong>Factorisation:</strong><br>
            <span class="math">(x − 2)(x − 3) = 0</span><br>
            <span class="math">x = 2</span> or <span class="math">x = 3</span></p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Simultaneous equations (2 unknowns)</div>
            <p>
              <strong>Substitution method:</strong> Isolate one variable in one equation; substitute into the other.<br>
              <strong>Elimination method:</strong> Multiply equations to match coefficients, then add/subtract to eliminate one variable.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Solve simultaneously</div>
            <p><span class="math">2x + y = 7 … (1)</span><br>
            <span class="math">x − y = 2 … (2)</span><br>
            Add: <span class="math">3x = 9 → x = 3</span><br>
            Sub into (2): <span class="math">3 − y = 2 → y = 1</span></p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Use the formula, answer in surd form: x² − 4x + 1 = 0</div><div class="example-step"><span class="step-num">1</span><span>No factors work, so use the formula with a = 1, b = −4 and c = 1.</span></div><div class="example-step"><span class="step-num">2</span><span>x = (4 ± √((−4)² − 4(1)(1)))/2 = (4 ± √12)/2.</span></div><div class="example-step"><span class="step-num">3</span><span>√12 = 2√3, so x = (4 ± 2√3)/2 = 2 ± √3.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Equations with fractions</div><div class="example-step"><span class="step-num">1</span><span>x/2 + (x − 1)/5 = 4: multiply every term by the lowest common denominator, 10. 5x + 2(x − 1) = 40.</span></div><div class="example-step"><span class="step-num">2</span><span>7x − 2 = 40, so x = 6. Check: 3 + 1 = 4 ✓</span></div><div class="example-step"><span class="step-num">3</span><span>A minus before a fraction changes every sign in it: −3(x − 1) = −3x + 3.</span></div><div class="example-step"><span class="step-num">4</span><span>x + 8/x = 6: multiply by x (x ≠ 0). x² + 8 = 6x, so x² − 6x + 8 = 0 and (x − 2)(x − 4) = 0. x = 2 or x = 4.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Equation Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Solve a <strong>linear</strong> (ax + b = c) or <strong>quadratic</strong> (ax² + bx + c = 0) equation step by step.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Type</div>
                <select id="g10c4type"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;">
                  <option value="linear">Linear: ax + b = c</option>
                  <option value="quad">Quadratic: ax² + bx + c = 0</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div>
                <input id="g10c4a" type="number" value="3"
                  style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b</div>
                <input id="g10c4b" type="number" value="-5"
                  style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c</div>
                <input id="g10c4c" type="number" value="7"
                  style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c4Btn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Solve
              </button>
            </div>
            <div id="g10c4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gcd(a,b){a=Math.abs(a);b=Math.abs(b);return b===0?a:gcd(b,a%b);}
              function frac(n,d){if(d===0)return'undefined';const g=gcd(Math.abs(n),Math.abs(d));let nn=n/g,dd=d/g;if(dd<0){nn=-nn;dd=-dd;}return dd===1?''+nn:nn+'/'+dd;}
              function nice(x){return Math.abs(x-Math.round(x))<0.0001;}
              function run(){
                const type=document.getElementById('g10c4type').value;
                const a=parseFloat(document.getElementById('g10c4a').value);
                const b=parseFloat(document.getElementById('g10c4b').value);
                const c=parseFloat(document.getElementById('g10c4c').value);
                const out=document.getElementById('g10c4Out');
                if([a,b,c].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Enter valid values (a ≠ 0).</span>';return;}
                let html='';
                if(type==='linear'){
                  // ax + b = c → ax = c - b → x = (c-b)/a
                  const rhs=c-b;
                  const x=rhs/a;
                  html='<span style="color:rgba(221,225,240,0.62);">Equation: </span><span style="color:#fcd34d;">'+a+'x '+(b>=0?'+ '+b:'− '+Math.abs(b))+' = '+c+'</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Step 1 — subtract '+b+' from both sides: '+a+'x = '+(c>=0?c:c)+'−('+b+') = '+rhs+'</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Step 2 — divide both sides by '+a+':</span><br>';
                  html+='<span style="color:#6ee7b7;">x = '+frac(rhs,a)+(nice(x)&&!Number.isInteger(x)?' ≈ '+x.toFixed(4):'')+'</span>';
                } else {
                  // quadratic ax² + bx + c = 0
                  const disc=b*b-4*a*c;
                  html='<span style="color:rgba(221,225,240,0.62);">Equation: </span><span style="color:#fcd34d;">'+a+'x² '+(b>=0?'+ '+b:'− '+Math.abs(b))+'x '+(c>=0?'+ '+c:'− '+Math.abs(c))+' = 0</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Discriminant Δ = ('+b+')² − 4('+a+')('+c+') = '+disc+'</span><br>';
                  if(disc<0){
                    html+='<span style="color:#fca5a5;">Δ &lt; 0 — no real solutions</span>';
                  } else if(disc===0){
                    const x=-b/(2*a);
                    html+='<span style="color:rgba(221,225,240,0.62);">Δ = 0 — one repeated root:</span><br>';
                    html+='<span style="color:#6ee7b7;">x = '+frac(-b,2*a)+'</span>';
                  } else {
                    const sq=Math.sqrt(disc);
                    const x1=(-b+sq)/(2*a), x2=(-b-sq)/(2*a);
                    const niceDisc=nice(sq);
                    html+='<span style="color:rgba(221,225,240,0.62);">x = (−b ± √Δ) / 2a = ('+(b>=0?'−'+b:'+'+Math.abs(b))+' ± √'+disc+') / '+(2*a)+'</span><br>';
                    if(niceDisc){
                      html+='<span style="color:#6ee7b7;">x = '+frac(-b+Math.round(sq),2*a)+' or x = '+frac(-b-Math.round(sq),2*a)+'</span>';
                    } else {
                      html+='<span style="color:#6ee7b7;">x ≈ '+x1.toFixed(4)+' or x ≈ '+x2.toFixed(4)+'</span><br>';
                      html+='<span style="color:rgba(221,225,240,0.62);font-size:12px;">Irrational roots — exact form: ('+(-b)+' ± √'+disc+') / '+(2*a)+'</span>';
                    }
                  }
                }
                out.innerHTML=html;
              }
              document.getElementById('g10c4Btn').addEventListener('click',run);
              document.getElementById('g10c4type').addEventListener('change',run);
              ['g10c4a','g10c4b','g10c4c'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>For quadratics, always try factorisation first — it's faster. Only use the formula when you can't spot the factors easily.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Solve x(x − 3) = 10, x² = 3x, and make r the subject of A = πr²</div><div class="example-step"><span class="step-num">1</span><span>x² − 3x − 10 = 0 → (x − 5)(x + 2) = 0 → x = 5 or x = −2.</span></div><div class="example-step"><span class="step-num">2</span><span>x² = 3x → x² − 3x = 0 → x(x − 3) = 0 → x = 0 or x = 3.</span></div><div class="example-step"><span class="step-num">3</span><span>A = πr² → r² = A/π → r = √(A/π) (r &gt; 0 for a length).</span></div><div class="example-step"><span class="step-num">4</span><span>Check each solution in the original equation.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Never divide by x: in x² = 3x that loses the solution x = 0. Factorise instead.</span></div>
        `
      },
      questions: [
        {
          type: "input",
          text: "Solve: 5x − 3 = 2x + 9",
          answer: "4",
          topic: "Linear & quadratic equations"
        },
        {
          type: "mc",
          text: "Solve: x² − 7x + 10 = 0",
          options: ["x = 5 or x = 2", "x = −5 or x = −2", "x = 5 or x = −2", "x = 10 or x = 1"],
          answer: 0,
          topic: "Linear & quadratic equations"
        },
        {
          type: "mc",
          text: "Using the formula, solve 2x² − 3x − 2 = 0:",
          options: ["x = 2 or x = −½", "x = −2 or x = ½", "x = 1 or x = −2", "x = 2 or x = ½"],
          answer: 0,
          topic: "Linear & quadratic equations"
        },
        {
          type: "input",
          text: "Solve simultaneously: x + y = 10 and x − y = 4. Find x.",
          answer: "7",
          topic: "Linear & quadratic equations"
        },
        {
          type: "mc",
          text: "Solve: 2x² + 5x = 3",
          options: ["x = ½ or x = −3", "x = 3 or x = −½", "x = ½ or x = 3", "x = −3 or x = 3"],
          answer: 0,
          topic: "Linear & quadratic equations"
        },
        {
          type: "mc",
          text: "Solve for x, giving your answer in simplest surd form: x² − 6x + 2 = 0",
          options: ["x = 3 ± √7", "x = 3 ± √2", "x = −3 ± √7", "x = 6 ± √7"],
          answer: 0,
          topic: "Linear & quadratic equations"
        },
        {
          type: "mc",
          text: "Solve for x: x + 6/x = 5",
          options: ["x = 2 or x = 3", "x = −2 or x = −3", "x = 1 or x = 6", "x = 5 or x = 1"],
          answer: 0,
          topic: "Linear & quadratic equations"
        }
      ]
    },
    {
      id: 401,
      chapter: 4,
      name: "Word problems & inequalities",
      fullName: "Literal equations, word problems, and linear inequalities",
      lesson: {
        heading: "Word problems, literal equations, and inequalities",
        sub: "Chapter 4 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Literal equations</div>
            <p>Making one variable the subject means isolating it on one side.<br>
            Example: Make <span class="math">r</span> the subject of <span class="math">A = πr²</span><br>
            <span class="math">r² = A/π → r = √(A/π)</span></p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Linear inequalities</div>
            <p>Solved like linear equations, with one important difference:<br>
            <strong>If you multiply or divide by a negative number, flip the inequality sign!</strong><br><br>
            Solution is a range; represent on a number line:<br>
            ● = included (≤ or ≥) &nbsp;&nbsp; ○ = excluded (< or >)</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Solve the inequality</div>
            <p><span class="math">−2x + 3 > 9</span><br>
            <span class="math">−2x > 6</span><br>
            <span class="math">x < −3</span> ← sign flips when dividing by −2</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Word problem approach</div>
            <p><strong>Read</strong> → <strong>Define variables</strong> → <strong>Write equation(s)</strong> → <strong>Solve</strong> → <strong>Check and answer in context</strong><br><br>
            Example: Two numbers differ by 5. Their sum is 31. Find them.<br>
            Let x and x+5 be the numbers.<br>
            <span class="math">x + (x+5) = 31 → 2x = 26 → x = 13</span><br>
            Numbers: 13 and 18.</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Interval notation</div>
            <p>The solution of an inequality can be written in three ways: as an inequality, on a number line, or in <strong>interval notation</strong>.<br>A round bracket ( ) means the endpoint is <em>not</em> included (&lt; or &gt;); a square bracket [ ] means it <em>is</em> included (≤ or ≥). Infinity always gets a round bracket.</p>
            <div class="math-block">x &gt; 2          →  (2 ; ∞)
x ≤ −3         →  (−∞ ; −3]
−1 ≤ x &lt; 4     →  [−1 ; 4)</div>
          </div>
          <div class="mf-fig" data-fig='{"t":"nl","min":-6,"max":1,"pts":[[-3,"o"]],"seg":[[null,-3]],"cap":"x &lt; −3: an open circle, written (−∞ ; −3)"}'></div>
          <div class="mf-fig" data-fig='{"t":"nl","min":-3,"max":6,"pts":[[-1,"c"],[4,"o"]],"seg":[[-1,4]],"cap":"−1 ≤ x &lt; 4: closed at −1, open at 4, written [−1 ; 4)"}'></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: An inequality with two signs: −1 &lt; 2x + 5 ≤ 13</div><div class="mf-fig" data-fig='{"t":"nl","min":-5,"max":6,"pts":[[-3,"o"],[4,"c"]],"seg":[[-3,4]]}'></div><div class="example-step"><span class="step-num">1</span><span>Do the same to all three parts. Subtract 5: −6 &lt; 2x ≤ 8.</span></div><div class="example-step"><span class="step-num">2</span><span>Divide by 2: −3 &lt; x ≤ 4.</span></div><div class="example-step"><span class="step-num">3</span><span>On the number line −3 gets an open circle and 4 a closed circle. In interval notation: (−3 ; 4].</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Make x the subject when it appears twice: y = (x + 4)/(x − 3)</div><div class="example-step"><span class="step-num">1</span><span>Multiply by the denominator: y(x − 3) = x + 4, so xy − 3y = x + 4.</span></div><div class="example-step"><span class="step-num">2</span><span>Bring all the x-terms to one side: xy − x = 3y + 4.</span></div><div class="example-step"><span class="step-num">3</span><span>Take out x: x(y − 1) = 3y + 4, so x = (3y + 4)/(y − 1).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: “At most” and “at least”</div><div class="example-step"><span class="step-num">1</span><span>Entrance costs R30 and each ride R14. Sipho has R150, so the total is at most R150: 30 + 14x ≤ 150.</span></div><div class="example-step"><span class="step-num">2</span><span>14x ≤ 120, so x ≤ 8,57. The number of rides is a whole number: round down to 8.</span></div><div class="example-step"><span class="step-num">3</span><span>Three consecutive integers are x, x + 1 and x + 2. If their sum is at least 40, then 3x + 3 ≥ 40, so x ≥ 12,3. The smallest possible x is 13.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Linear Inequality Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Solve <strong>ax + b [inequality] c</strong> — see step-by-step working with sign-flip warning.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div>
                <input id="g10c4ia" type="number" value="-2"
                  style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div style="padding-bottom:9px;color:rgba(221,225,240,0.62);font-size:16px;font-family:'JetBrains Mono',monospace;">x +</div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b</div>
                <input id="g10c4ib" type="number" value="3"
                  style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Sign</div>
                <select id="g10c4iop"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;">
                  <option value="gt">&gt;</option>
                  <option value="gte">≥</option>
                  <option value="lt">&lt;</option>
                  <option value="lte">≤</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c</div>
                <input id="g10c4ic" type="number" value="9"
                  style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c4iBtn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Solve
              </button>
            </div>
            <div id="g10c4iOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const opMap={gt:'>',gte:'≥',lt:'<',lte:'≤'};
              function flipOp(op){return{gt:'lt',lt:'gt',gte:'lte',lte:'gte'}[op];}
              function frac(n,d){const g=(function gg(a,b){a=Math.abs(a);b=Math.abs(b);return b===0?a:gg(b,a%b);})(Math.abs(n),Math.abs(d));let nn=n/g,dd=d/g;if(dd<0){nn=-nn;dd=-dd;}return dd===1?''+nn:nn+'/'+dd;}
              function solve(){
                const a=parseFloat(document.getElementById('g10c4ia').value);
                const b=parseFloat(document.getElementById('g10c4ib').value);
                const c=parseFloat(document.getElementById('g10c4ic').value);
                const op=document.getElementById('g10c4iop').value;
                const out=document.getElementById('g10c4iOut');
                if([a,b,c].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Enter valid values (a ≠ 0).</span>';return;}
                const opSym=opMap[op];
                let html='<span style="color:rgba(221,225,240,0.62);">Inequality: </span><span style="color:#fcd34d;">'+a+'x '+(b>=0?'+ '+b:'− '+Math.abs(b))+' '+opSym+' '+c+'</span><br>';
                const rhs=c-b;
                html+='<span style="color:rgba(221,225,240,0.62);">Step 1 — subtract '+b+': '+a+'x '+opSym+' '+rhs+'</span><br>';
                const flipped=a<0;
                const finalOp=flipped?flipOp(op):op;
                const x=rhs/a;
                if(flipped){
                  html+='<span style="color:#fca5a5;">Step 2 — divide by '+a+' (negative!) → </span><span style="color:#fbbf24;">sign flips: '+opSym+' becomes '+opMap[finalOp]+'</span><br>';
                } else {
                  html+='<span style="color:rgba(221,225,240,0.62);">Step 2 — divide by '+a+':</span><br>';
                }
                html+='<span style="color:#6ee7b7;">x '+opMap[finalOp]+' '+frac(rhs,a)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c4iBtn').addEventListener('click',solve);
              ['g10c4ia','g10c4ib','g10c4ic'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')solve();}));
              solve();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>The golden rule of inequalities: <strong>dividing or multiplying by a negative number flips the sign</strong>. Everything else works exactly like a normal equation.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Make b the subject: A = ½h(a + b)",
          options: ["b = 2A/h − a", "b = A/h − a", "b = 2A/(h + a)", "b = 2A − ha"],
          answer: 0,
          topic: "Word problems & inequalities"
        },
        {
          type: "mc",
          text: "Solve: −3x + 5 ≥ 14",
          options: ["x ≤ −3", "x ≥ −3", "x ≤ 3", "x ≥ 3"],
          answer: 0,
          topic: "Word problems & inequalities"
        },
        {
          type: "input",
          text: "The perimeter of a rectangle is 34 cm. The length is 3 more than the width. Find the width.",
          answer: "7",
          topic: "Word problems & inequalities"
        },
        {
          type: "mc",
          text: "Solve: 2 < 3x − 1 ≤ 11",
          options: ["1 < x ≤ 4", "1 ≤ x < 4", "x ≥ 1 and x ≤ 4", "1 < x < 4"],
          answer: 0,
          topic: "Word problems & inequalities"
        },
        {
          type: "mc",
          text: "Make h the subject of V = πr²h/3:",
          options: ["h = 3V/(πr²)", "h = V/(3πr²)", "h = 3πr²/V", "h = πr²/(3V)"],
          answer: 0,
          topic: "Word problems & inequalities"
        },
        {
          type: "input",
          text: "Make x the subject of the formula: (2x + 3)/(x − 1) = k",
          answer: "(k+3)/(k-2)",
          altAnswers: ["x=(k+3)/(k-2)", "(k + 3)/(k − 2)"],
          topic: "Word problems & inequalities"
        },
        {
          type: "input",
          text: "The sum of three consecutive integers is at most 51. Find the largest possible value of the smallest integer.",
          answer: "16",
          topic: "Word problems & inequalities"
        },
      {"type": "mc", "text": "Which interval notation matches −2 < x ≤ 5?", "options": ["(−2 ; 5]", "[−2 ; 5)", "(−2 ; 5)", "[−2 ; 5]"], "answer": 0, "topic": "Word problems & inequalities"},
      {"type": "mc", "text": "Solve 3x − 4 ≥ 8 and give the answer in interval notation.", "options": ["(4 ; ∞)", "[4 ; ∞)", "(−∞ ; 4]", "[4 ; ∞]"], "answer": 1, "topic": "Word problems & inequalities"},
      {"type": "mc", "text": "Solve −2x + 1 > 7 and give the answer in interval notation.", "options": ["(−∞ ; −3)", "(−3 ; ∞)", "(−∞ ; −3]", "[−3 ; ∞)"], "answer": 0, "topic": "Word problems & inequalities"},
      {"type": "mc", "text": "On a number line, an open circle at 2 with the line shaded to the right shows:", "options": ["x ≥ 2", "x > 2", "x < 2", "x ≤ 2"], "answer": 1, "topic": "Word problems & inequalities"},
        { type: "input", text: "A taxi charges R15 plus R8 per kilometre. Thandi has R100. What is the greatest whole number of kilometres she can travel?", answer: "10", topic: "Word problems & inequalities" }
      ]
    },
    {
      id: 402,
      chapter: 4,
      name: "Simultaneous equations — deeper practice",
      fullName: "Substitution and elimination methods, including one linear and one quadratic",
      lesson: {
        heading: "Simultaneous equations — substitution, elimination, and mixed systems",
        sub: "Chapter 4 · Topic 3",
        body: `
          <p>Beyond two linear equations, CAPS problems can pair a <strong>linear</strong> equation with a <strong>quadratic</strong> one — a preview of the algebra-graph connection developed further in later grades.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Choosing a method</div>
            <p>
              <strong>Substitution</strong> — best when one equation already has a variable isolated (or is easy to isolate), e.g. <span class="math">y = 2x + 1</span>.<br>
              <strong>Elimination</strong> — best when both equations are in standard form <span class="math">ax + by = c</span> and coefficients can be matched by multiplying.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Elimination</div>
            <p>
              <span class="math">3x + 2y = 12 … (1)</span><br>
              <span class="math">2x − y = 1 … (2)</span><br>
              Multiply (2) by 2: <span class="math">4x − 2y = 2 … (3)</span><br>
              Add (1) and (3): <span class="math">7x = 14 → x = 2</span><br>
              Substitute into (2): <span class="math">4 − y = 1 → y = 3</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Linear and quadratic together</div>
            <p>
              <span class="math">y = x + 1 … (1)</span><br>
              <span class="math">y = x² − 5 … (2)</span><br>
              Substitute (1) into (2): <span class="math">x + 1 = x² − 5 → x² − x − 6 = 0</span><br>
              <span class="math">(x − 3)(x + 2) = 0 → x = 3</span> or <span class="math">x = −2</span><br>
              Corresponding y-values: <span class="math">y = 4</span> or <span class="math">y = −1</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Always find both variables</div>
            <p>A simultaneous system asks for a <strong>pair</strong> of values (or several pairs). Never stop after solving for just one variable — always substitute back to find the other(s), and check your solution in <em>both</em> original equations.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Multiply both equations: 2x + 3y = 13 and 5x − 2y = 4</div><div class="example-step"><span class="step-num">1</span><span>To match the y-terms, multiply the first equation by 2 and the second by 3: 4x + 6y = 26 and 15x − 6y = 12.</span></div><div class="example-step"><span class="step-num">2</span><span>Add: 19x = 38, so x = 2.</span></div><div class="example-step"><span class="step-num">3</span><span>Substitute: 4 + 3y = 13, so y = 3. Check in the second equation: 10 − 6 = 4 ✓</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>When one equation is quadratic, expect up to <strong>two solution pairs</strong> — this reflects the fact that a line can cross a parabola at up to two points.</span></div>
        `
      },
      questions: [
        {
          type: "input",
          text: "Solve simultaneously: 2x + 3y = 16 and x − y = 2. Find y.",
          answer: "12/5",
          altAnswers: ["2.4", "2,4"],
          topic: "Simultaneous equations — deeper practice"
        },
        {
          type: "mc",
          text: "Solve simultaneously: y = x − 1 and y = x² − 3. Find the x-values.",
          options: ["x = 2 or x = −1", "x = 1 or x = −2", "x = 2 or x = 1", "x = −2 or x = −1"],
          answer: 0,
          topic: "Simultaneous equations — deeper practice"
        },
        {
          type: "input",
          text: "Solve: 4x − y = 10 and 3x + y = 11. Find x.",
          answer: "3",
          topic: "Simultaneous equations — deeper practice"
        },
        {
          type: "mc",
          text: "For the system y = 2x and y = x² − 3x + 4, the solutions are:",
          options: ["x = 1 or x = 4", "x = 2 or x = 4", "x = 1 or x = 2", "no real solutions"],
          answer: 0,
          topic: "Simultaneous equations — deeper practice"
        },
        {
          type: "input",
          text: "Two numbers have a sum of 15 and their difference is 3. Find the larger number.",
          answer: "9",
          topic: "Simultaneous equations — deeper practice"
        },
        {
          type: "mc",
          text: "Solve simultaneously: y = 2x − 3 and y = x² − 4x + 1. Give the x-values in simplest surd form.",
          options: ["x = 3 ± √5", "x = 3 ± √3", "x = −3 ± √5", "x = 2 ± √5"],
          answer: 0,
          topic: "Simultaneous equations — deeper practice"
        },
        {
          type: "input",
          text: "Solve simultaneously: x/2 − y/3 = 2 and x + y = 9. Find x.",
          answer: "6",
          topic: "Simultaneous equations — deeper practice"
        },
        { type: "input", text: "3 adult and 2 child tickets cost R190. 2 adult and 5 child tickets cost R200. What does one child ticket cost? (R)", answer: "20", topic: "Simultaneous equations — deeper practice" }
      ]
    },
    {
      id: 403,
      chapter: 4,
      name: "Word problems in context",
      fullName: "Translating real-world word problems into linear, quadratic, or simultaneous equations",
      lesson: {
        heading: "Solving word problems in context",
        sub: "Chapter 4 · Topic 4",
        body: `
          <p>Word problems test whether you can <strong>translate</strong> a real situation into algebra — this is often the hardest step, not the solving itself.</p>

          <div class="def-box">
            <div class="def-box-title">📖 A reliable 5-step method</div>
            <p>
              1. <strong>Read</strong> the problem twice — identify what is being asked.<br>
              2. <strong>Define</strong> variable(s) clearly in words, e.g. "let x = the number of pies sold".<br>
              3. <strong>Translate</strong> the given information into equation(s).<br>
              4. <strong>Solve</strong> using the appropriate technique.<br>
              5. <strong>Interpret</strong> — write the answer in context, checking it makes sense (e.g. no negative ages or fractional people).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Age problem (linear)</div>
            <p>
              Kagiso is 4 years older than his sister. In 6 years' time, the sum of their ages will be 42. How old is Kagiso now?<br>
              Let sister's age = x, so Kagiso's age = x + 4.<br>
              <span class="math">(x + 6) + (x + 4 + 6) = 42 → 2x + 16 = 42 → x = 13</span><br>
              Kagiso is <span class="math">13 + 4 = 17</span> years old.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Area problem (quadratic)</div>
            <p>
              A rectangular garden is 3 m longer than it is wide, and its area is 40 m². Find its width.<br>
              Let width = x, length = x + 3.<br>
              <span class="math">x(x + 3) = 40 → x² + 3x − 40 = 0 → (x + 8)(x − 5) = 0</span><br>
              <span class="math">x = 5</span> (rejecting x = −8, a width cannot be negative). Width = 5 m.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Rejecting invalid solutions</div>
            <p>Quadratic word problems often produce two mathematical solutions, but only one may make sense physically. Always check both roots against the real-world context (lengths, ages, quantities cannot be negative).</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Two unknowns: 30 coins of R2 and R5 are worth R96</div><div class="example-step"><span class="step-num">1</span><span>Let x be the number of R2 coins and y the number of R5 coins.</span></div><div class="example-step"><span class="step-num">2</span><span>Number of coins: x + y = 30. Value: 2x + 5y = 96.</span></div><div class="example-step"><span class="step-num">3</span><span>x = 30 − y, so 2(30 − y) + 5y = 96 and 3y = 36. y = 12 and x = 18.</span></div><div class="example-step"><span class="step-num">4</span><span>There are 18 coins of R2 and 12 coins of R5.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Consecutive numbers: two consecutive odd numbers have a product of 99</div><div class="example-step"><span class="step-num">1</span><span>Consecutive integers are x and x + 1. Consecutive odd numbers, and consecutive even numbers, are x and x + 2.</span></div><div class="example-step"><span class="step-num">2</span><span>x(x + 2) = 99, so x² + 2x − 99 = 0 and (x + 11)(x − 9) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>For positive numbers x = 9. The numbers are 9 and 11.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Equal groups: 180 books on shelves</div><div class="example-step"><span class="step-num">1</span><span>If each shelf held 3 more books, 2 fewer shelves would be needed. Let x be the number of books on a shelf now.</span></div><div class="example-step"><span class="step-num">2</span><span>Shelves now: 180/x. Shelves then: 180/(x + 3). So 180/x − 180/(x + 3) = 2.</span></div><div class="example-step"><span class="step-num">3</span><span>Multiply by x(x + 3): 180(x + 3) − 180x = 2x(x + 3), so 540 = 2x² + 6x and x² + 3x − 270 = 0.</span></div><div class="example-step"><span class="step-num">4</span><span>(x + 18)(x − 15) = 0, so x = 15. Check: 12 shelves of 15, or 10 shelves of 18 ✓</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>If a problem gives you two unknowns with two relationships, it's a simultaneous equations problem in disguise — define both variables before writing any equation.</span></div>
        `
      },
      questions: [
        {
          type: "input",
          text: "A number plus twice the number is 45. Find the number.",
          answer: "15",
          topic: "Word problems in context"
        },
        {
          type: "mc",
          text: "A rectangle's length is 5 cm more than its width, and its area is 50 cm². What is the width?",
          options: ["5 cm", "10 cm", "7 cm", "6 cm"],
          answer: 0,
          topic: "Word problems in context"
        },
        {
          type: "input",
          text: "Thabo is twice as old as his daughter. In 5 years, the sum of their ages will be 55. Find the daughter's current age.",
          answer: "15",
          topic: "Word problems in context"
        },
        {
          type: "mc",
          text: "A charity sells tickets: adult tickets cost R50 and child tickets R20. 60 tickets were sold for R2400. How many adult tickets were sold?",
          options: ["40", "20", "30", "45"],
          answer: 0,
          topic: "Word problems in context"
        },
        {
          type: "input",
          text: "The product of two consecutive positive integers is 132. Find the smaller integer.",
          answer: "11",
          topic: "Word problems in context"
        },
        {
          type: "input",
          text: "The product of two numbers is 90. One number is 3 more than twice the other. Find the smaller number.",
          answer: "6",
          topic: "Word problems in context"
        },
        {
          type: "input",
          text: "Two consecutive even numbers have a product of 168. Find the larger number.",
          answer: "14",
          topic: "Word problems in context"
        },
        { type: "input", text: "240 chairs are set out in equal rows. If each row had 4 more chairs, 3 fewer rows would be needed. How many chairs are in each row?", answer: "16", topic: "Word problems in context" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 4 Workbook — Equations and Inequalities",
    questions: [
      {
        number: 1,
        text: "Solve for x:",
        parts: [
          { label: "a", text: "3(2x − 1) = x + 12", marks: 3 },
          { label: "b", text: "(x+2)/3 − (x−1)/2 = 1", marks: 4 },
          { label: "c", text: "x² = 5x", marks: 3 },
          { label: "d", text: "3x² − x − 2 = 0", marks: 3 },
          { label: "e", text: "x² − 3x − 1 = 0 (leave in surd form)", marks: 4 }
        ]
      },
      {
        number: 2,
        text: "Solve the following pairs of simultaneous equations:",
        parts: [
          { label: "a", text: "3x − y = 5 and x + 2y = 8", marks: 5 },
          { label: "b", text: "y = 2x − 1 and x + y = 8", marks: 4 }
        ]
      },
      {
        number: 3,
        text: "Inequalities:",
        parts: [
          { label: "a", text: "Solve and represent on a number line: 5 − 2x < 11", marks: 3 },
          { label: "b", text: "Solve: −3 ≤ 2x + 1 < 7", marks: 3 }
        ]
      },
      {
        number: 4,
        text: "A school tuck shop sells pies at R12 and cooldrinks at R8. On Monday, 35 items were sold for a total of R348. How many pies and how many cooldrinks were sold?",
        parts: [
          { label: "a", text: "Define variables and write two equations.", marks: 3 },
          { label: "b", text: "Solve and state your answer in context.", marks: 4 }
        ]
      },
      {
        number: 5,
        text: "The table below gives values of two functions, f(x) = x + 1 and g(x) = x² − 2x − 3, for x = −2 to x = 4:<br><table style='border-collapse:collapse;font-family:monospace;font-size:12px;margin-top:6px;'><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>x</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>4</td></tr><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>f(x)</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>4</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>5</td></tr><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>g(x)</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>5</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−4</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>5</td></tr></table>",
        parts: [
          { label: "a", text: "Read from the table: for which value(s) of x does f(x) = g(x)?", marks: 2 },
          { label: "b", text: "Confirm algebraically that these x-values solve the simultaneous equations y = x + 1 and y = x² − 2x − 3.", marks: 4 },
          { label: "c", text: "Write down the corresponding intersection points as coordinate pairs.", marks: 2 }
        ]
      },
      { number: 6, text: "<strong>Exam-style question</strong> — Solve for x (and y). Show all working.", parts: [{ label: "a", text: "x² − 2x − 15 = 0", marks: 3 }, { label: "b", text: "(x + 1)/3 − (x − 2)/4 = 2", marks: 3 }, { label: "c", text: "−3 &lt; 2x + 1 ≤ 7. Represent your answer on a number line.", marks: 3 }, { label: "d", text: "Solve simultaneously: 2x + y = 7 and x − 3y = 7", marks: 4 }, { label: "e", text: "Make r the subject of the formula V = ⅓πr²h (r &gt; 0).", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "6x−3=x+12 → 5x=15 → x=3",
        b: "2(x+2)−3(x−1)=6 → −x+7=6 → x=1",
        c: "x²−5x=0 → x(x−5)=0 → x=0 or x=5",
        d: "(3x+2)(x−1)=0 → x=−2/3 or x=1",
        e: "x=(3±√13)/2"
      },
      2: {
        a: "x=18/7, y=19/7",
        b: "x+2x−1=8 → 3x=9 → x=3, y=5"
      },
      3: {
        a: "−2x<6 → x>−3",
        b: "−3≤2x+1<7 → −4≤2x<6 → −2≤x<3"
      },
      4: {
        a: "Let p=pies, c=cooldrinks; p+c=35, 12p+8c=348",
        b: "p=17, c=18"
      },
      5: {
        a: "x = −1 and x = 4 (the rows where f(x) and g(x) match)",
        b: "x+1=x²−2x−3 → x²−3x−4=0 → (x−4)(x+1)=0 → x=4 or x=−1",
        c: "(−1, 0) and (4, 5)"
      },
      6: { a: "(x − 5)(x + 3) = 0 → x = 5 or x = −3", b: "Multiply by 12: 4(x + 1) − 3(x − 2) = 24 → 4x + 4 − 3x + 6 = 24 → x = 14", c: "−4 &lt; 2x ≤ 6 → −2 &lt; x ≤ 3; open dot at −2, closed dot at 3, shaded between", d: "y = 7 − 2x; x − 3(7 − 2x) = 7 → 7x = 28 → x = 4; y = −1", e: "r² = 3V/(πh) → r = √(3V/(πh))" }
    }
  }
});
