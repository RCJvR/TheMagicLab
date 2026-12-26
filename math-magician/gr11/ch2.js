// Math Magician — Grade 11, Chapter 2
// Equations and Inequalities

MathMagician.registerChapter(2, {
  topics: [
    {
      id: 200,
      chapter: 2,
      name: "Completing the square, formula & nature of roots",
      fullName: "Completing the square, quadratic formula, and nature of roots",
      lesson: {
        heading: "Completing the square, formula, and nature of roots",
        sub: "Chapter 2 · Topic 1",
        body: `
          <p>Grade 11 introduces two new solution methods for quadratics and a way to classify roots <em>without solving</em>.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Completing the square</div>
            <p>
              To solve <span class="math">ax² + bx + c = 0</span>:<br>
              1. Divide by a (if a ≠ 1)<br>
              2. Move c to the right<br>
              3. Add <span class="math">(b/2a)²</span> to both sides<br>
              4. Write left side as a perfect square<br>
              5. Solve for x<br><br>
              Also used to write a quadratic in vertex form <span class="math">y = a(x−p)² + q</span>.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 The discriminant and nature of roots</div>
            <p>
              For <span class="math">ax² + bx + c = 0</span>, the discriminant is <span class="math">Δ = b² − 4ac</span>.<br><br>
              <strong>Δ > 0:</strong> two real, unequal roots<br>
              &nbsp;&nbsp;• If Δ is a perfect square → two rational roots<br>
              &nbsp;&nbsp;• If Δ is not a perfect square → two irrational roots<br>
              <strong>Δ = 0:</strong> two equal real roots (one repeated root)<br>
              <strong>Δ < 0:</strong> no real roots (roots are non-real)
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Nature of roots</div>
            <p><span class="math">2x² − 3x + 5 = 0</span><br>
            <span class="math">Δ = (−3)² − 4(2)(5) = 9 − 40 = −31 < 0</span><br>
            → No real roots.</p>
            <p><span class="math">x² − 6x + 9 = 0</span><br>
            <span class="math">Δ = 36 − 36 = 0</span><br>
            → Two equal real roots (x = 3).</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Complete the square: x² − 10x + 4 = 0</div><div class="example-step"><span class="step-num">1</span><span>Move the constant: x² − 10x = −4.</span></div><div class="example-step"><span class="step-num">2</span><span>Half of −10 is −5, and (−5)² = 25. Add 25 to both sides: x² − 10x + 25 = 21.</span></div><div class="example-step"><span class="step-num">3</span><span>(x − 5)² = 21, so x − 5 = ±√21.</span></div><div class="example-step"><span class="step-num">4</span><span>x = 5 ± √21.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Complete the square when a is not 1: 2x² + 8x − 3 = 0</div><div class="example-step"><span class="step-num">1</span><span>Divide every term by 2: x² + 4x − 3/2 = 0, so x² + 4x = 3/2.</span></div><div class="example-step"><span class="step-num">2</span><span>Half of 4 is 2, and 2² = 4. Add 4: x² + 4x + 4 = 11/2.</span></div><div class="example-step"><span class="step-num">3</span><span>(x + 2)² = 11/2, so x = −2 ± √(11/2).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Rational or irrational roots?</div><div class="example-step"><span class="step-num">1</span><span>2x² + x − 6 = 0: Δ = 1² − 4(2)(−6) = 49. 49 is a perfect square, so the roots are real, unequal and rational.</span></div><div class="example-step"><span class="step-num">2</span><span>x² + 3x − 1 = 0: Δ = 3² − 4(1)(−1) = 13. 13 is not a perfect square, so the roots are real, unequal and irrational.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Find k from the kind of roots</div><div class="example-step"><span class="step-num">1</span><span>Equal roots, x² + kx + 25 = 0: Δ = k² − 100 = 0, so k = 10 or k = −10.</span></div><div class="example-step"><span class="step-num">2</span><span>Equal roots, kx² − 6x + k = 0: Δ = 36 − 4k² = 0, so k² = 9 and k = ±3.</span></div><div class="example-step"><span class="step-num">3</span><span>Non-real roots, kx² − 4x + 2 = 0: Δ = 16 − 8k &lt; 0, so 8k > 16 and k > 2.</span></div><div class="example-step"><span class="step-num">4</span><span>Real roots, x² + (k + 1)x + 9 = 0: Δ = (k + 1)² − 36 ≥ 0, so (k + 1)² ≥ 36.</span></div><div class="example-step"><span class="step-num">5</span><span>A square is 36 or more when the number is 6 or more, or −6 or less. So k + 1 ≥ 6 or k + 1 ≤ −6, which gives k ≥ 5 or k ≤ −7.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Discriminant &amp; Roots Classifier</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter a, b, c for ax² + bx + c = 0 — get Δ, the nature of roots, and the roots themselves.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div><input id="g11c2a" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b</div><input id="g11c2b" type="number" value="-3" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c</div><input id="g11c2c" type="number" value="5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Classify</button>
            </div>
            <div id="g11c2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function isPerfectSq(n){if(n<0)return false;const s=Math.round(Math.sqrt(n));return s*s===n;}
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function calc(){
                const a=parseFloat(document.getElementById('g11c2a').value);
                const b=parseFloat(document.getElementById('g11c2b').value);
                const c=parseFloat(document.getElementById('g11c2c').value);
                const out=document.getElementById('g11c2Out');
                if([a,b,c].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Enter valid values (a ≠ 0).</span>';return;}
                const D=b*b-4*a*c;
                let nature;
                if(D<0) nature='Non-real roots (no real solution)';
                else if(D===0) nature='Two equal real roots (repeated root)';
                else if(isPerfectSq(D)) nature='Two rational, unequal real roots';
                else nature='Two irrational, unequal real roots';
                let html='<span style="color:rgba(221,225,240,0.62);">Δ = b² − 4ac = ('+b+')² − 4('+a+')('+c+') = '+b*b+' − '+(4*a*c)+' = </span><span style="color:#fcd34d;">'+D+'</span><br>';
                html+='<span style="color:#6ee7b7;">'+nature+'</span><br>';
                if(D>=0){
                  const sq=Math.sqrt(D);
                  const x1=(-b+sq)/(2*a),x2=(-b-sq)/(2*a);
                  html+='<span style="color:rgba(221,225,240,0.62);">x = (−'+b+' ± √'+D+') / '+(2*a)+'</span><br>';
                  html+='<span style="color:#6ee7b7;">x₁ = '+f(x1)+'</span>  <span style="color:#6ee7b7;">x₂ = '+f(x2)+'</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g11c2Btn').addEventListener('click',calc);
              ['g11c2a','g11c2b','g11c2c'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));

            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Δ classifies roots <em>without solving</em>. In exam questions asking "for what value of k" — set up Δ equal to the required condition (= 0 for equal roots, ≥ 0 for real roots) and solve for k.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "For x² − 4x + 1 = 0, the discriminant is:",
          options: ["12", "20", "−4", "8"],
          answer: 0,
          topic: "Completing the square, formula & nature of roots"
        },
        {
          type: "mc",
          text: "Δ = 25. The roots are:",
          options: ["Non-real", "Equal", "Two rational unequal", "Two irrational unequal"],
          answer: 2,
          topic: "Completing the square, formula & nature of roots"
        },
        {
          type: "input",
          text: "Find k if x² + kx + 9 = 0 has equal roots. Give the positive value.",
          answer: "6",
          topic: "Completing the square, formula & nature of roots"
        },
        {
          type: "mc",
          text: "Complete the square: x² − 6x + 2 = 0 gives x =",
          options: ["3 ± √7", "3 ± √11", "−3 ± √7", "6 ± √7"],
          answer: 0,
          topic: "Completing the square, formula & nature of roots"
        },
        {
          type: "mc",
          text: "3x² + 5x − 2 = 0. Nature of roots?",
          options: ["Non-real", "Equal", "Rational unequal", "Irrational unequal"],
          answer: 2,
          topic: "Completing the square, formula & nature of roots"
        },
        {
          type: "mc",
          text: "For which value(s) of k does x² + (k − 2)x + 4 = 0 have real roots?",
          options: ["k ≥ 6 or k ≤ −2", "−2 ≤ k ≤ 6", "k = 6 only", "k ≥ 6 only"],
          answer: 0,
          topic: "Completing the square, formula & nature of roots"
        },
        {
          type: "input",
          text: "Find the positive value of p for which px² − 4x + p = 0 (p ≠ 0) has equal roots.",
          answer: "2",
          topic: "Completing the square, formula & nature of roots"
        }
      ]
    },
    {
      id: 201,
      chapter: 2,
      name: "Quadratic inequalities & simultaneous equations",
      fullName: "Quadratic inequalities and simultaneous (linear-quadratic) equations",
      lesson: {
        heading: "Quadratic inequalities and simultaneous equations",
        sub: "Chapter 2 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Solving quadratic inequalities</div>
            <p>
              <strong>Method:</strong><br>
              1. Move all terms to one side → standard form ax² + bx + c [sign] 0<br>
              2. Factorise (or use the formula to find roots)<br>
              3. Sketch the parabola (or use a sign table)<br>
              4. Read off where the parabola is above/below the x-axis<br><br>
              <strong>Key rule:</strong> For a > 0 parabola:<br>
              ax² + bx + c < 0 → between the roots<br>
              ax² + bx + c > 0 → outside the roots
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Solve x² − x − 6 < 0</div>
            <p>Factorise: <span class="math">(x−3)(x+2) < 0</span><br>
            Roots: x = 3 and x = −2<br>
            Parabola opens upward → below x-axis <em>between</em> roots<br>
            Solution: <span class="math">−2 < x < 3</span></p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Simultaneous equations (one linear, one quadratic)</div>
            <p>
              <strong>Method: substitution</strong><br>
              1. Express one variable from the linear equation.<br>
              2. Substitute into the quadratic equation.<br>
              3. Solve the resulting quadratic.<br>
              4. Back-substitute to find both variables.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: y = x + 1 and y = x² − 3</div>
            <p>Substitute: <span class="math">x + 1 = x² − 3 → x² − x − 4 = 0</span><br>
            <span class="math">x = (1 ± √17)/2</span></p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>Finish with y:</strong> put each x-value back into the straight line. For y = x + 1 above, x = 2,56 gives y = 3,56 and x = −1,56 gives y = −0,56. The answer is two points: (2,56; 3,56) and (−1,56; −0,56).</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Rearrange first: solve x(x + 1) ≤ 2(2x − 1)</div><div class="example-step"><span class="step-num">1</span><span>Multiply out and move everything to one side: x² + x − 4x + 2 ≤ 0, so x² − 3x + 2 ≤ 0.</span></div><div class="example-step"><span class="step-num">2</span><span>Factorise: (x − 1)(x − 2) ≤ 0.</span></div><div class="example-step"><span class="step-num">3</span><span>The parabola opens upwards, so it is 0 or less between the roots: 1 ≤ x ≤ 2.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: When a is not 1: solve 2x² − x − 6 ≥ 0 and −x² + 2x + 8 > 0</div><div class="example-step"><span class="step-num">1</span><span>2x² − x − 6 = (2x + 3)(x − 2). The critical values are −3/2 and 2.</span></div><div class="example-step"><span class="step-num">2</span><span>We want the parts on or above the x-axis, outside the roots: x ≤ −3/2 or x ≥ 2.</span></div><div class="example-step"><span class="step-num">3</span><span>For −x² + 2x + 8 > 0, multiply by −1 and turn the sign around: x² − 2x − 8 &lt; 0.</span></div><div class="example-step"><span class="step-num">4</span><span>(x − 4)(x + 2) &lt; 0, so −2 &lt; x &lt; 4.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: How many times does y = 2x + k cut y = x²?</div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":260,"h":210,"view":[-2.6,-4,4,8],"axes":{"o":false},"fn":[{"f":"x*x","c":"ac"},{"f":"2*x+3","c":"hl"},{"f":"2*x-1","c":"gn"},{"f":"2*x-3.6","c":"mu"}],"cap":"Same gradient, three values of k: two points, one point, no points"}'></div><div class="example-step"><span class="step-num">1</span><span>Set them equal: x² = 2x + k, so x² − 2x − k = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>Δ = (−2)² − 4(1)(−k) = 4 + 4k.</span></div><div class="example-step"><span class="step-num">3</span><span>Two different points: Δ > 0, so k > −1.</span></div><div class="example-step"><span class="step-num">4</span><span>One point (the line just touches): Δ = 0, so k = −1. No points: k &lt; −1.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Quadratic Inequality Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter a, b, c for ax² + bx + c — select the inequality sign — get the solution set.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div><input id="g11c2t2a" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b</div><input id="g11c2t2b" type="number" value="-1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c</div><input id="g11c2t2c" type="number" value="-6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Sign</div>
                <select id="g11c2t2sign" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="lt">&lt; 0</option>
                  <option value="le">≤ 0</option>
                  <option value="gt">&gt; 0</option>
                  <option value="ge">≥ 0</option>
                </select>
              </div>
              <button id="g11c2t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g11c2t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function calc(){
                const a=parseFloat(document.getElementById('g11c2t2a').value);
                const b=parseFloat(document.getElementById('g11c2t2b').value);
                const c=parseFloat(document.getElementById('g11c2t2c').value);
                const sign=document.getElementById('g11c2t2sign').value;
                const out=document.getElementById('g11c2t2Out');
                if([a,b,c].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Enter valid values (a ≠ 0).</span>';return;}
                const D=b*b-4*a*c;
                const strict=sign==='lt'||sign==='gt';
                const lookingBelow=sign==='lt'||sign==='le';
                let html='<span style="color:rgba(221,225,240,0.62);">Δ = '+D+'</span><br>';
                if(D<0){
                  // no real roots — parabola entirely above or below x-axis
                  const aboveAxis=a>0;
                  if((aboveAxis&&lookingBelow)||(!aboveAxis&&!lookingBelow)){html+='<span style="color:#6ee7b7;">No solution (expression is always '+(aboveAxis?'positive':'negative')+')</span>';}
                  else{html+='<span style="color:#6ee7b7;">Solution: x ∈ ℝ (all real numbers; expression always satisfies condition)</span>';}
                  out.innerHTML=html; return;
                }
                if(D===0){
                  const r=-b/(2*a);
                  html+='<span style="color:rgba(221,225,240,0.62);">Double root: x = '+f(r)+'</span><br>';
                  if(strict){html+='<span style="color:#6ee7b7;">'+((a>0&&lookingBelow)||(a<0&&!lookingBelow)?'No solution (strict inequality, double root)':'Solution: x ∈ ℝ, x ≠ '+f(r))+'</span>';}
                  else{html+='<span style="color:#6ee7b7;">Solution: x = '+f(r)+(lookingBelow?' only':' (all x)')+'</span>';}
                  out.innerHTML=html; return;
                }
                const sq=Math.sqrt(D);
                const x1=(-b-sq)/(2*a),x2=(-b+sq)/(2*a);
                const lo=Math.min(x1,x2),hi=Math.max(x1,x2);
                const loBrk=strict?'(':'[', hiBrk=strict?')':']';
                html+='<span style="color:rgba(221,225,240,0.62);">Roots: x = '+f(lo)+' and x = '+f(hi)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Parabola opens '+(a>0?'upward (positive outside roots)':'downward (positive between roots)')+'</span><br>';
                let sol;
                const between=loBrk+f(lo)+' ; '+f(hi)+hiBrk;
                const outside='x < '+f(lo)+' or x > '+f(hi);
                if(a>0){sol=lookingBelow?between:outside;}
                else{sol=lookingBelow?outside:between;}
                if(!strict&&a>0&&!lookingBelow){sol='x ≤ '+f(lo)+' or x ≥ '+f(hi);}
                else if(!strict&&a<0&&lookingBelow){sol='x ≤ '+f(lo)+' or x ≥ '+f(hi);}
                else if(!strict&&a>0&&lookingBelow){sol='['+f(lo)+' ; '+f(hi)+']';}
                else if(!strict&&a<0&&!lookingBelow){sol='['+f(lo)+' ; '+f(hi)+']';}
                html+='<span style="color:#6ee7b7;">Solution: '+sol+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c2t2Btn').addEventListener('click',calc);
              ['g11c2t2a','g11c2t2b','g11c2t2c'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));

            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>For a > 0: the parabola dips <em>below</em> the x-axis <em>between</em> the roots. So ax²+bx+c &lt; 0 → between the roots, and &gt; 0 → outside the roots.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Solve x² − x − 12 ≤ 0, then solve y = x + 1 and x² + y² = 13 simultaneously</div><div class="example-step"><span class="step-num">1</span><span>Factorise: (x − 4)(x + 3) ≤ 0. Critical values −3 and 4; the parabola opens upwards, so it is ≤ 0 between them: −3 ≤ x ≤ 4.</span></div><div class="example-step"><span class="step-num">2</span><span>Substitute y = x + 1: x² + (x + 1)² = 13 → 2x² + 2x − 12 = 0 → x² + x − 6 = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>x = 2 or x = −3.</span></div><div class="example-step"><span class="step-num">4</span><span>Points: (2; 3) and (−3; −2).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Do not stop at the critical values — use a sketch or sign table to decide whether the answer lies between or outside them.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Solve: x² − 5x + 6 > 0",
          options: ["2 < x < 3", "x < 2 or x > 3", "x > 3 only", "−3 < x < −2"],
          answer: 1,
          topic: "Quadratic inequalities & simultaneous equations"
        },
        {
          type: "mc",
          text: "Solve: (x + 1)(x − 4) ≤ 0",
          options: ["x ≤ −1 or x ≥ 4", "−1 ≤ x ≤ 4", "x < −1 or x > 4", "−4 ≤ x ≤ 1"],
          answer: 1,
          topic: "Quadratic inequalities & simultaneous equations"
        },
        {
          type: "mc",
          text: "Solve simultaneously: y = 2x − 1 and y = x². Which quadratic results?",
          options: ["x² + 2x − 1 = 0", "x² − 2x + 1 = 0", "x² − 2x − 1 = 0", "x² + 2x + 1 = 0"],
          answer: 1,
          topic: "Quadratic inequalities & simultaneous equations"
        },
        {
          type: "mc",
          text: "Solve: 2x² + x − 3 ≥ 0",
          options: ["−3/2 ≤ x ≤ 1", "x ≤ −3/2 or x ≥ 1", "x ≤ 1 only", "x ≥ 1 only"],
          answer: 1,
          topic: "Quadratic inequalities & simultaneous equations"
        },
        {
          type: "input",
          text: "y = x + 3 and x² + y² = 29. Substituting gives x² + (x+3)² = 29. Expand to get 2x² + 6x + ? = 0 (find the constant).",
          answer: "-20",
          altAnswers: ["−20"],
          topic: "Quadratic inequalities & simultaneous equations"
        },
        {
          type: "mc",
          text: "Solve for x: x(x + 2) ≤ 3(2x − 1)",
          options: ["1 ≤ x ≤ 3", "x ≤ 1 or x ≥ 3", "−1 ≤ x ≤ 3", "x ≤ 3 only"],
          answer: 0,
          topic: "Quadratic inequalities & simultaneous equations"
        },
        {
          type: "mc",
          text: "Solve simultaneously: y = x − 1 and x² + y² = 25. What are the two solution points?",
          options: ["(4 ; 3) and (−3 ; −4)", "(4 ; 3) and (3 ; 4)", "(5 ; 4) and (−4 ; −5)", "(3 ; 2) and (−2 ; −3)"],
          answer: 0,
          topic: "Quadratic inequalities & simultaneous equations"
        },
        { type: "mc", text: "For which values of k does the line y = x + k cut the parabola y = x² at two different points?", options: ["k > −1/4","k < −1/4","k > 1/4","k ≥ −1/4"], answer: 0, topic: "Quadratic inequalities & simultaneous equations" }
      ]
    },
    {
      id: 202,
      chapter: 2,
      name: "Quadratic formula & derivation",
      fullName: "Deriving and applying the quadratic formula, and choosing the best solution method",
      lesson: {
        heading: "The quadratic formula and choosing a method",
        sub: "Chapter 2 · Topic 3",
        body: `
          <p>The quadratic formula is derived by completing the square on the <strong>general</strong> quadratic <span class="math">ax² + bx + c = 0</span> — it works for every quadratic equation, even ones that don't factorise.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Deriving the quadratic formula</div>
            <p>
              Starting from <span class="math">ax² + bx + c = 0</span> (a ≠ 0), divide by a:<br>
              <span class="math">x² + (b/a)x = −c/a</span><br>
              Complete the square (add <span class="math">(b/2a)²</span> to both sides):<br>
              <span class="math">(x + b/2a)² = (b² − 4ac)/4a²</span><br>
              Take square roots and isolate x:<br>
              <span class="math">x = (−b ± √(b² − 4ac)) / 2a</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Solve 2x² − 5x − 3 = 0</div>
            <p>a = 2, b = −5, c = −3<br>
            <span class="math">x = (5 ± √(25 + 24)) / 4 = (5 ± 7)/4</span><br>
            <span class="math">x = 3</span> or <span class="math">x = −1/2</span></p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Choosing a method</div>
            <p>
              • <strong>Factorisation</strong> — fastest, use first if a, b, c are small integers and it factorises easily.<br>
              • <strong>Quadratic formula</strong> — always works, use when factorising is hard or the roots are irrational.<br>
              • <strong>Completing the square</strong> — useful when you need vertex form, or the equation is already set up that way.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Find a turning point by completing the square: y = 2x² − 12x + 11</div><div class="example-step"><span class="step-num">1</span><span>Take 2 out of the x-terms: y = 2(x² − 6x) + 11.</span></div><div class="example-step"><span class="step-num">2</span><span>Half of −6 is −3, and (−3)² = 9. Add and subtract 9 inside: y = 2(x² − 6x + 9 − 9) + 11.</span></div><div class="example-step"><span class="step-num">3</span><span>y = 2(x − 3)² − 18 + 11 = 2(x − 3)² − 7.</span></div><div class="example-step"><span class="step-num">4</span><span>The turning point is (3; −7).</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Quadratic Formula Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter a, b, c — see the full substitution into the formula and both roots (or a message if non-real).</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div><input id="g11c2t3a" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b</div><input id="g11c2t3b" type="number" value="-5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c</div><input id="g11c2t3c" type="number" value="-3" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c2t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g11c2t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function calc(){
                const a=parseFloat(document.getElementById('g11c2t3a').value);
                const b=parseFloat(document.getElementById('g11c2t3b').value);
                const c=parseFloat(document.getElementById('g11c2t3c').value);
                const out=document.getElementById('g11c2t3Out');
                if([a,b,c].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Enter valid values (a ≠ 0).</span>';return;}
                const D=b*b-4*a*c;
                let html='<span style="color:rgba(221,225,240,0.62);">x = (−('+b+') ± √(('+b+')² − 4('+a+')('+c+'))) / (2·'+a+')</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">x = ('+(-b)+' ± √'+D+') / '+(2*a)+'</span><br>';
                if(D<0){html+='<span style="color:#fca5a5;">Δ = '+D+' &lt; 0 → no real solutions.</span>';out.innerHTML=html;return;}
                const sq=Math.sqrt(D);
                const x1=(-b+sq)/(2*a),x2=(-b-sq)/(2*a);
                html+='<span style="color:#6ee7b7;">x₁ = '+f(x1)+'</span>  <span style="color:#6ee7b7;">x₂ = '+f(x2)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c2t3Btn').addEventListener('click',calc);
              ['g11c2t3a','g11c2t3b','g11c2t3c'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));
              calc();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>The quadratic formula and the discriminant come from the same derivation — Δ = b² − 4ac is just the part under the square root sign.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Solve 3x² − 5x − 1 = 0 correct to two decimal places, and describe the roots</div><div class="example-step"><span class="step-num">1</span><span>a = 3, b = −5, c = −1.</span></div><div class="example-step"><span class="step-num">2</span><span>x = [5 ± √(25 + 12)]/6 = (5 ± √37)/6.</span></div><div class="example-step"><span class="step-num">3</span><span>x = (5 + 6,083)/6 = 1,85 or x = (5 − 6,083)/6 = −0,18.</span></div><div class="example-step"><span class="step-num">4</span><span>Δ = 37 &gt; 0 and not a perfect square: the roots are real, unequal and irrational.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> −b with b = −5 gives +5, and the 2a denominator divides the <strong>whole</strong> numerator.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Using the quadratic formula, x² − 2x − 8 = 0 gives:",
          options: ["x = 4 or x = −2", "x = 2 or x = −4", "x = −4 or x = −2", "x = 4 or x = 2"],
          answer: 0,
          topic: "Quadratic formula & derivation"
        },
        {
          type: "mc",
          text: "For 3x² + x − 2 = 0, the correct substitution into the formula is:",
          options: ["x = (−1 ± √(1+24))/6", "x = (1 ± √(1−24))/6", "x = (−1 ± √(1−24))/6", "x = (−1 ± √25)/3"],
          answer: 0,
          topic: "Quadratic formula & derivation"
        },
        {
          type: "input",
          text: "Solve 2x² + 3x − 5 = 0 using the formula. Give the positive root.",
          answer: "1",
          topic: "Quadratic formula & derivation"
        },
        {
          type: "mc",
          text: "Completing the square on ax² + bx + c = 0 leads to which term being added to both sides?",
          options: ["(b/2a)²", "b²/a", "(b/a)²", "4ac"],
          answer: 0,
          topic: "Quadratic formula & derivation"
        },
        {
          type: "mc",
          text: "Which method is most efficient for x² − 3x − 10 = 0?",
          options: ["Factorisation: (x−5)(x+2)=0", "Quadratic formula only", "Completing the square only", "Graphing only"],
          answer: 0,
          topic: "Quadratic formula & derivation"
        },
        {
          type: "input",
          text: "Rearrange into standard form and solve using the quadratic formula: 3x² = 5x + 2. Give the positive root.",
          answer: "2",
          topic: "Quadratic formula & derivation"
        },
        {
          type: "mc",
          text: "Using completing the square, the turning point of y = 3x² − 12x + 7 is at:",
          options: ["(2 ; −5)", "(2 ; 5)", "(−2 ; −5)", "(4 ; 7)"],
          answer: 0,
          topic: "Quadratic formula & derivation"
        }
      ]
    },
    {
      id: 203,
      chapter: 2,
      name: "Solving problems with quadratic equations",
      fullName: "Applying quadratic equations, inequalities, and simultaneous systems to real-world problems",
      lesson: {
        heading: "Solving problems with quadratic equations",
        sub: "Chapter 2 · Topic 4",
        body: `
          <p>Many real-world situations — areas, rates of work, projectile motion — lead to quadratic equations. The hardest part is usually <strong>setting up</strong> the equation, not solving it.</p>

          <div class="def-box">
            <div class="def-box-title">📖 General strategy for word problems</div>
            <p>
              1. Define a variable (e.g. let x = one unknown length/time/rate).<br>
              2. Express all other quantities in terms of x.<br>
              3. Use the given relationship to form an equation (often area, product, or a rate/time relationship).<br>
              4. Solve the quadratic.<br>
              5. <strong>Reject answers that don't make sense</strong> in context (e.g. negative lengths or negative time).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Fencing problem</div>
            <p>A farmer has 12 m of fencing to enclose a rectangular area using an existing wall as one side. Let the two equal sides (perpendicular to the wall) be x metres.<br>
            Then the side parallel to the wall is <span class="math">12 − 2x</span>.<br>
            Area: <span class="math">A(x) = x(12 − 2x) = 12x − 2x²</span><br>
            This is a downward parabola — maximum area occurs at the turning point <span class="math">x = −b/2a = −12/(2×−2) = 3</span>.<br>
            So x = 3 m, and the other side = 12 − 6 = 6 m. Maximum area = 18 m².</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Work-rate problem</div>
            <p>Two machines together take 2 hours 24 minutes (= 12/5 h) to finish a job. One machine alone takes 2 hours longer than the other. Let the faster machine take x hours alone.<br>
            Rate equation: <span class="math">1/x + 1/(x+2) = 5/12</span><br>
            Multiply through by 12x(x+2): <span class="math">12(x+2) + 12x = 5x(x+2)</span><br>
            <span class="math">24x + 24 = 5x² + 10x → 5x² − 14x − 24 = 0</span><br>
            Solve: <span class="math">x = 4</span> (reject the negative root) → faster machine: 4 h, slower: 6 h.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Speed: a cyclist rides 60 km. At 5 km/h faster, the ride takes 1 hour less. Find the speed</div><div class="example-step"><span class="step-num">1</span><span>Let the speed be x km/h. Time = distance ÷ speed, so the times are 60/x and 60/(x + 5).</span></div><div class="example-step"><span class="step-num">2</span><span>The first time is 1 hour longer: 60/x − 60/(x + 5) = 1.</span></div><div class="example-step"><span class="step-num">3</span><span>Multiply by x(x + 5): 60(x + 5) − 60x = x(x + 5), so x² + 5x − 300 = 0.</span></div><div class="example-step"><span class="step-num">4</span><span>(x + 20)(x − 15) = 0. A speed cannot be negative, so x = 15 km/h.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A frame: a photo is 5 cm longer than it is wide. A frame 3 cm wide goes around it and covers 150 cm²</div><div class="mf-fig" data-fig='{"t":"geo","w":270,"h":210,"pts":{"A":[0,0],"B":[18,0],"C":[18,13],"D":[0,13],"E":[3,3],"F":[15,3],"G":[15,10],"H":[3,10]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["E","F","ac"],["F","G","ac"],["G","H","ac"],["H","E","ac"]],"nolab":["A","B","C","D","E","F","G","H"],"txt":[[9,3.7,"x + 5","ac"],[14.6,6.3,"x","ac","end"],[1.5,6.3,"3","len"]]}'></div><div class="example-step"><span class="step-num">1</span><span>Photo: x by (x + 5). The frame adds 3 cm on both sides, so outside it is (x + 6) by (x + 11).</span></div><div class="example-step"><span class="step-num">2</span><span>Frame area = outside − photo: (x + 6)(x + 11) − x(x + 5) = 150.</span></div><div class="example-step"><span class="step-num">3</span><span>x² + 17x + 66 − x² − 5x = 150, so 12x = 84 and x = 7.</span></div><div class="example-step"><span class="step-num">4</span><span>The photo is 7 cm wide and 12 cm long.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Number problems: a reciprocal, and consecutive numbers</div><div class="example-step"><span class="step-num">1</span><span>A number plus its reciprocal is 10/3: x + 1/x = 10/3.</span></div><div class="example-step"><span class="step-num">2</span><span>Multiply by 3x: 3x² + 3 = 10x, so 3x² − 10x + 3 = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>(3x − 1)(x − 3) = 0, so the number is 3 or 1/3.</span></div><div class="example-step"><span class="step-num">4</span><span>Two consecutive whole numbers are x and x + 1. If their product is 156: x² + x − 156 = 0, so (x + 13)(x − 12) = 0. The numbers are 12 and 13.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A rectangle has a perimeter of 28 cm and a diagonal of 10 cm. Find its area</div><div class="mf-fig" data-fig='{"t":"geo","w":240,"h":180,"pts":{"A":[0,0],"B":[8,0],"C":[8,6],"D":[0,6]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B","ln",null,"x"],["B","C","ln",null,"y"],["C","D"],["D","A"],["A","C","ac"]],"ra":[["A","B","C"]],"nolab":["A","B","C","D"],"txt":[[3.6,3.5,"10","ac","end"]]}'></div><div class="example-step"><span class="step-num">1</span><span>2x + 2y = 28, so y = 14 − x.</span></div><div class="example-step"><span class="step-num">2</span><span>Pythagoras: x² + (14 − x)² = 10², so 2x² − 28x + 96 = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>Divide by 2: x² − 14x + 48 = 0, so (x − 6)(x − 8) = 0. The sides are 6 cm and 8 cm.</span></div><div class="example-step"><span class="step-num">4</span><span>Area = 6 × 8 = 48 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A ball in the air: h = −5t² + 30t, with h in metres and t in seconds</div><div class="example-step"><span class="step-num">1</span><span>On the ground h = 0: −5t² + 30t = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>Factorise: −5t(t − 6) = 0, so t = 0 or t = 6.</span></div><div class="example-step"><span class="step-num">3</span><span>t = 0 is when the ball is kicked, so it lands after 6 seconds.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Fencing / Maximum Area Explorer</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter the total fencing length (one side against a wall) — see the area function and the maximum area.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Total fencing (m)</div><input id="g11c2t4L" type="number" value="12" min="1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c2t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Find max area</button>
            </div>
            <div id="g11c2t4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function calc(){
                const L=parseFloat(document.getElementById('g11c2t4L').value);
                const out=document.getElementById('g11c2t4Out');
                if(isNaN(L)||L<=0){out.innerHTML='<span style="color:#fca5a5;">Enter a positive fencing length.</span>';return;}
                // A(x) = x(L - 2x) = Lx - 2x^2, max at x = L/4
                const x=L/4;
                const other=L-2*x;
                const area=x*other;
                let html='<span style="color:rgba(221,225,240,0.62);">Let the two equal sides = x. Third side (parallel to wall) = '+L+' − 2x</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">A(x) = x('+L+' − 2x) = '+L+'x − 2x²</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Turning point at x = −b/2a = '+L+'/4 = '+f(x)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Equal sides = '+f(x)+' m, third side = '+f(other)+' m</span><br>';
                html+='<span style="color:#6ee7b7;">Maximum area = '+f(area)+' m²</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c2t4Btn').addEventListener('click',calc);
              document.getElementById('g11c2t4L').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              calc();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>In work-rate problems, "1/x" represents the fraction of the job done per hour by a machine/person that takes x hours alone. Combined rates add.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A rectangle has length 3 m more than its width, and area 40 m². If x is the width, which equation must be solved?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":170,\"pts\":{\"A\":[0,0],\"B\":[8,0],\"C\":[8,5],\"D\":[0,5]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"x + 3\"],[\"B\",\"C\",\"ln\",null,\"x\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>",
          options: ["x(x+3) = 40", "x² + 3 = 40", "2x + 3 = 40", "x(x−3) = 40"],
          answer: 0,
          topic: "Solving problems with quadratic equations"
        },
        {
          type: "input",
          text: "The product of two consecutive positive integers is 132. Find the smaller integer.",
          answer: "11",
          topic: "Solving problems with quadratic equations"
        },
        {
          type: "mc",
          text: "A ball's height is h(t) = −5t² + 20t (t in seconds). After how many seconds does it hit the ground again (h = 0, t > 0)?",
          options: ["4", "2", "5", "20"],
          answer: 0,
          topic: "Solving problems with quadratic equations"
        },
        {
          type: "mc",
          text: "Two taps together fill a tank in 6 hours. One tap alone takes 5 hours longer than the other. If x = time for the faster tap alone, the correct equation is:",
          options: ["1/x + 1/(x+5) = 1/6", "x + (x+5) = 6", "1/x − 1/(x+5) = 1/6", "x(x+5) = 6"],
          answer: 0,
          topic: "Solving problems with quadratic equations"
        },
        {
          type: "input",
          text: "With 20 m of fencing against a wall (one side open, two equal sides + one parallel side), find the equal side length x that maximises the enclosed area.",
          answer: "5",
          topic: "Solving problems with quadratic equations"
        },
        {
          type: "mc",
          text: "Why must both roots of a word-problem quadratic be checked against the context?",
          options: ["Because negative or non-integer roots may not make physical sense", "Because the discriminant might be negative", "Because factorisation can be wrong", "Because quadratics always have two valid answers"],
          answer: 0,
          topic: "Solving problems with quadratic equations"
        },
        {
          type: "input",
          text: "A minibus travels 300 km at a constant average speed. Had the speed been 10 km/h faster, the trip would have taken 1 hour less. Determine the minibus's original average speed (in km/h).",
          answer: "50",
          topic: "Solving problems with quadratic equations"
        },
        {
          type: "input",
          text: "A rectangular photo is 4 cm longer than it is wide. A frame of uniform width 2 cm is placed around it, and the extra area covered by the frame is 96 cm². Find the width of the photo (in cm).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":210,\"pts\":{\"A\":[0,0],\"B\":[18,0],\"C\":[18,13],\"D\":[0,13],\"E\":[3,3],\"F\":[15,3],\"G\":[15,10],\"H\":[3,10]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"E\",\"F\",\"ac\"],[\"F\",\"G\",\"ac\"],[\"G\",\"H\",\"ac\"],[\"H\",\"E\",\"ac\"]],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\"],\"txt\":[[9,3.7,\"x + 4\",\"ac\"],[14.6,6.3,\"x\",\"ac\",\"end\"],[1.5,6.3,\"2\",\"len\"]]}'></div>",
          answer: "8",
          topic: "Solving problems with quadratic equations"
        },
        { type: "input", text: "The sum of a positive number and its reciprocal is 13/6. Find the larger of the two possible numbers.", answer: "3/2", altAnswers: ["1.5","1,5"], topic: "Solving problems with quadratic equations" },
        { type: "input", text: "A rectangular garden has a perimeter of 34 m and a diagonal of 13 m. Find its area. (m²)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[12,0],\"C\":[12,5],\"D\":[0,5]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"\"],[\"B\",\"C\",\"ln\",null,\"\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"nolab\":[\"A\",\"B\",\"C\",\"D\"],\"txt\":[[5.6,3.3,\"13 m\",\"ac\",\"end\"]]}'></div>", answer: "60", topic: "Solving problems with quadratic equations" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 2 Workbook — Equations and Inequalities",
    questions: [
      {
        number: 1,
        text: "Without solving, determine the nature of roots:",
        parts: [
          { label: "a", text: "x² + 4x + 5 = 0", marks: 2 },
          { label: "b", text: "4x² − 12x + 9 = 0", marks: 2 },
          { label: "c", text: "3x² − 5x − 2 = 0", marks: 2 }
        ]
      },
      {
        number: 2,
        text: "Solve by completing the square:",
        parts: [
          { label: "a", text: "x² − 8x + 3 = 0 (leave in surd form)", marks: 4 },
          { label: "b", text: "2x² + 6x − 1 = 0 (leave in surd form)", marks: 5 }
        ]
      },
      {
        number: 3,
        text: "Find the value(s) of k for which the following have the given nature of roots:",
        parts: [
          { label: "a", text: "x² − kx + 4 = 0: equal roots", marks: 3 },
          { label: "b", text: "kx² − 3x + 1 = 0: non-real roots", marks: 4 }
        ]
      },
      {
        number: 4,
        text: "Solve the following inequalities and represent on a number line:",
        parts: [
          { label: "a", text: "x² − 3x − 10 ≤ 0", marks: 4 },
          { label: "b", text: "−x² + x + 12 > 0", marks: 4 }
        ]
      },
      {
        number: 5,
        text: "Solve simultaneously: y = 3 − x and y = x² − 5",
        parts: [
          { label: "a", text: "Write the resulting quadratic equation.", marks: 2 },
          { label: "b", text: "Solve for x and hence find y.", marks: 4 }
        ]
      },
      { number: 6, text: "<strong>Exam-style question</strong> — Show all working.", parts: [{ label: "a", text: "Solve by completing the square: x² − 12x + 5 = 0", marks: 4 }, { label: "b", text: "Solve with the quadratic formula, correct to two decimal places: 2x² − 5x − 1 = 0", marks: 3 }, { label: "c", text: "Solve for x: x² − 2x − 15 &lt; 0", marks: 3 }, { label: "d", text: "Determine the values of k for which x² + kx + 16 = 0 has equal roots.", marks: 2 }, { label: "e", text: "Solve simultaneously: y = x + 2 and x² + y² = 20", marks: 3 }] }
    ],
    answers: {
      1: {
        a: "Δ=16−20=−4<0 → non-real roots",
        b: "Δ=144−144=0 → equal roots",
        c: "Δ=25+24=49>0, perfect square → rational unequal roots"
      },
      2: {
        a: "x²−8x=−3 → (x−4)²=13 → x=4±√13",
        b: "x²+3x=½ → (x+3/2)²=½+9/4=11/4 → x=(−3±√11)/2"
      },
      3: {
        a: "Δ=k²−16=0 → k=±4",
        b: "Δ=9−4k<0 → k>9/4"
      },
      4: {
        a: "(x−5)(x+2)≤0 → −2≤x≤5",
        b: "−(x−4)(x+3)>0 → (x−4)(x+3)<0 → −3<x<4"
      },
      5: {
        a: "3−x=x²−5 → x²+x−8=0",
        b: "x=(−1±√33)/2; y=3−x=(7∓√33)/2, i.e. x≈2,37; y≈0,63 or x≈−3,37; y≈6,37"
      },
      6: { a: "x² − 12x + 36 = 31 → (x − 6)² = 31 → x = 6 ± √31", b: "x = [5 ± √(25 + 8)]/4 = (5 ± √33)/4 → x = 2,69 or x = −0,19", c: "(x − 5)(x + 3) &lt; 0 → −3 &lt; x &lt; 5", d: "Δ = k² − 64 = 0 → k = ±8", e: "x² + (x + 2)² = 20 → 2x² + 4x − 16 = 0 → x² + 2x − 8 = 0 → x = 2, y = 4 or x = −4, y = −2" }
    }
  }
});
