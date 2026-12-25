// Math Magician — Grade 9, Chapter 8 data
// Factorisation

MathMagician.registerChapter(8, {
  topics: [
    {
      id: 15,
      chapter: 8,
      name: "Common factors and grouping",
      fullName: "HCF and grouping in pairs",
      lesson: {
        heading: "Common factors and grouping",
        sub: "Chapter 8 · Topic 1",
        body: `
          <p>Factorisation is the reverse of expansion. We take an expression and write it as a product of factors.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Factorisation methods — Grade 9</div>
            <p>
              <strong>1. HCF (Highest Common Factor):</strong> take out the largest common factor.<br>
              <strong>2. Difference of squares:</strong> <span class="math">a² - b² = (a+b)(a-b)</span><br>
              <strong>3. Trinomials:</strong> <span class="math">x² + bx + c = (x + p)(x + q)</span> where p + q = b and pq = c.<br>
              <strong>4. Grouping in pairs:</strong> group terms, factorise each group, extract common bracket.
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Worked examples</div>
            <div class="example-step"><span class="step-num">1</span><span>HCF: 6x²y - 9xy² = 3xy(2x - 3y)</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Grouping: 3ax + 3ay + bx + by = 3a(x + y) + b(x + y) = (3a + b)(x + y)</span></div>
            <div class="example-step"><span class="step-num">3</span><span>Always check for HCF first before applying other methods.</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Brackets with opposite signs</div>
            <div class="example-step"><span class="step-num">1</span><span>Factorise <span class="math">3a(y − 4) + 7(4 − y)</span>.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>The brackets look different, but <span class="math">4 − y = −(y − 4)</span>.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>So the expression is <span class="math">3a(y − 4) − 7(y − 4)</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Take out the common bracket: <span class="math">(y − 4)(3a − 7)</span></span></div>
            <div class="example-step"><span class="step-num">5</span><span>When a pair starts with a minus sign, take out a negative factor: <span class="math">−2x − 2y = −2(x + y)</span></span></div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Always take out the HCF first before applying any other factorisation method.</span></div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Try it &#8212; HCF & Grouping Explorer</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Enter up to four coefficients. Find their HCF and see how a common factor is extracted.</p>
            <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;">
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Term 1</label><input id="hcf1" type="number" value="12" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Term 2</label><input id="hcf2" type="number" value="8" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Term 3 (opt)</label><input id="hcf3" type="number" placeholder="…" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Term 4 (opt)</label><input id="hcf4" type="number" placeholder="…" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <button id="hcfBtn" style="padding:7px 14px;border-radius:7px;border:none;background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;font-family:DM Sans,sans-serif;font-size:12px;font-weight:700;cursor:pointer;">Find HCF</button>
            </div>
            <div id="hcfOut" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=b;b=a%b;a=t;}return a;}
            function primeFactors(n){n=Math.abs(n);var factors=[];for(var p=2;p*p<=n;p++){while(n%p===0){factors.push(p);n/=p;}}if(n>1)factors.push(n);return factors;}
            function calc(){
              var vals=[1,2,3,4].map(function(i){return parseInt(document.getElementById('hcf'+i).value);}).filter(function(v){return!isNaN(v)&&v!==0;});
              if(vals.length<2){document.getElementById('hcfOut').innerHTML='<span style="color:#fca5a5;">Enter at least 2 non-zero terms.</span>';return;}
              var h=vals.reduce(gcd);
              var factored=vals.map(function(v){return v+' = '+h+(v/h!==1?' × '+(v/h):'');});
              var divided=vals.map(function(v){return (v/h);});
              document.getElementById('hcfOut').innerHTML=[
                '<div><span style="color:rgba(221,225,240,0.62);">Terms: </span><span style="color:#a5b4fc;">'+vals.join(', ')+'</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);">HCF: </span><span style="color:#6ee7b7;font-size:17px;font-weight:700;">'+h+'</span></div>',
                '<div style="font-size:11px;color:rgba(221,225,240,0.62);">'+factored.join(' &nbsp;|&nbsp; ')+'</div>',
                '<div style="margin-top:4px;"><span style="color:rgba(221,225,240,0.62);">Factored form: </span><span style="color:#fbbf24;font-weight:700;">'+h+'('+divided.join(' + ')+')</span></div>',
                '<div style="font-size:10px;color:rgba(221,225,240,0.62);margin-top:4px;">Prime factors of HCF ('+h+'): '+primeFactors(h).join(' × ')+'</div>',
              ].join('');
            }
            document.getElementById('hcfBtn').addEventListener('click',calc);

          })();
          </script>
        ALWAYS look for a common factor first. It simplifies all other methods that follow.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Factorise: 12x²y² - 8x³y²", options: ["4x²y²(3 - 2x)", "4xy(3x² - 2y²)", "2xy(6x² - 4xy)", "4x²y(3y - 2x)"], answer: 0, topic: "Factorisation" },
        { type: "mc", text: "Factorise by grouping: ax + ay + 3x + 3y", options: ["(a + 3)(x + y)", "a(x + y) + 3", "(a + x)(3 + y)", "(ax)(3y)"], answer: 0, topic: "Factorisation" },
        { type: "input", text: "Factorise 15a²b² - 10ab³. What is the coefficient of the HCF?", answer: "5", topic: "Factorisation" },
        { type: "mc", text: "Factorise by grouping: px - qx + py - qy", options: ["(p - q)(x + y)", "(p + q)(x - y)", "(p - q)(x - y)", "(x + y)(p + q)"], answer: 0, topic: "Factorisation" },
        { type: "mc", text: "Which expression has (2x - y) as a factor?", options: ["4x² + y²", "4x² - y²", "2x² - y", "4x - y"], answer: 1, topic: "Factorisation" },
        { type: "mc", text: "Factorise fully: 4x(x + 3) - 8(x + 3)", options: ["4(x + 3)(x - 2)", "4(x + 3)(x + 2)", "(x + 3)(4x - 8)", "(4x - 8)(x - 3)"], answer: 0, topic: "Factorisation" },
        { type: "mc", text: "Factorise fully: 24x³y² - 36x²y³ + 60x⁴y", options: ["12x²y(2xy - 3y² + 5x²)", "12xy(2x²y - 3xy² + 5x³)", "6x²y(4xy - 6y² + 10x²)", "12x²y(2xy + 3y² - 5x²)"], answer: 0, topic: "Factorisation" },
      ]
    },
    {
      id: 16,
      chapter: 8,
      name: "Difference of squares and trinomials",
      fullName: "Difference of squares and factorising trinomials",
      lesson: {
        heading: "Difference of squares and trinomials",
        sub: "Chapter 8 · Topic 2",
        body: `
          <p>Two powerful factorisation techniques: difference of squares and trinomials.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Formulas and rules</div>
            <p>
              <strong>Difference of squares:</strong> <span class="math">a² - b² = (a + b)(a - b)</span><br>
              Only works when both terms are perfect squares and there is a MINUS sign.<br><br>
              <strong>Trinomial x² + bx + c:</strong><br>
              Find two numbers p and q such that p × q = c and p + q = b.<br>
              Then: <span class="math">x² + bx + c = (x + p)(x + q)</span>
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Worked examples</div>
            <div class="example-step"><span class="step-num">1</span><span>9x² - 25 = (3x + 5)(3x - 5)</span></div>
            <div class="example-step"><span class="step-num">2</span><span>x² + 7x + 12: need p × q = 12 and p + q = 7 → p = 3, q = 4 → (x + 3)(x + 4)</span></div>
            <div class="example-step"><span class="step-num">3</span><span>x² - 5x - 14: need pq = -14, p+q = -5 → p = -7, q = 2 → (x - 7)(x + 2)</span></div>
            <div class="example-step"><span class="step-num">4</span><span>2x² - 8 = 2(x² - 4) = 2(x + 2)(x - 2) (HCF first!)</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Two methods, one after the other</div>
            <div class="example-step"><span class="step-num">1</span><span>Factorise fully: <span class="math">x² − 9 + 2x(x − 3)</span></span></div>
            <div class="example-step"><span class="step-num">2</span><span>The first two terms are a difference of squares: <span class="math">(x + 3)(x − 3) + 2x(x − 3)</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Now <span class="math">(x − 3)</span> is a common bracket: <span class="math">(x − 3)(x + 3 + 2x) = (x − 3)(3x + 3)</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>3 is still a common factor: <span class="math">3(x − 3)(x + 1)</span></span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Difference of squares with numbers</div>
            <div class="example-step"><span class="step-num">1</span><span>Work out <span class="math">53² − 47²</span> without a calculator: <span class="math">(53 + 47)(53 − 47) = 100 × 6 = 600</span></span></div>
            <div class="example-step"><span class="step-num">2</span><span>If <span class="math">x² − y² = 45</span> and <span class="math">x + y = 9</span>, find x.</span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">(x + y)(x − y) = 45</span>, so <span class="math">9(x − y) = 45</span> and <span class="math">x − y = 5</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Add <span class="math">x + y = 9</span> and <span class="math">x − y = 5</span>. The y disappears: <span class="math">2x = 14</span>, so <span class="math">x = 7</span>.</span></div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>For trinomials, always check: p + q = b (middle term coefficient) AND p × q = c (constant). Both conditions must hold.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Try it &#8212; Quadratic Factoriser</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Enter a, b, c for ax&#178; + bx + c. See the discriminant, roots, and factorised form.</p>
            <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;">
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">a</label><input id="faca4" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">b</label><input id="facb4" type="number" value="5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">c</label><input id="facc4" type="number" value="-3" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <button id="facBtn4" style="padding:7px 14px;border-radius:7px;border:none;background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;font-family:DM Sans,sans-serif;font-size:12px;font-weight:700;cursor:pointer;">Factorise</button>
            </div>
            <div id="facOut4" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            function solve(){
              const a=parseInt(document.getElementById('faca4').value)||1;
              const b=parseInt(document.getElementById('facb4').value)||0;
              const c=parseInt(document.getElementById('facc4').value)||0;
              const d=b*b-4*a*c;
              const bStr=b===0?'':b>0?' + '+b+'x':' \u2212 '+Math.abs(b)+'x';
              const cStr=c===0?'':c>0?' + '+c:' \u2212 '+Math.abs(c);
              let lines=['<div><span style="color:rgba(221,225,240,0.62);">Expression: </span><span style="color:#fbbf24;">'+(a===1?'':a)+'x\xb2'+bStr+cStr+'</span></div>','<div><span style="color:rgba(221,225,240,0.62);">\u0394 = '+b+'\xb2\u22124('+a+')('+c+') = </span><span style="color:#a5b4fc;">'+d+'</span></div>'];
              if(d<0){lines.push('<div style="color:#fca5a5;">\u0394 &lt; 0 \u2192 no real roots</div>');}
              else{const sq=Math.sqrt(d),isRat=Number.isInteger(sq);const x1=(-b+sq)/(2*a),x2=(-b-sq)/(2*a);
                if(isRat){lines.push('<div><span style="color:rgba(221,225,240,0.62);">Roots: </span><span style="color:#6ee7b7;">x = '+x1+(x1!==x2?' or x = '+x2:'  (equal)')+'</span></div>');
                  const f=x=>(x>=0?'\u2212 '+x:'+ '+Math.abs(x));
                  lines.push('<div><span style="color:rgba(221,225,240,0.62);">Factorised: </span><span style="color:#6ee7b7;font-size:14px;font-weight:700;">'+(x1===x2?(a!==1?a:'')+'(x '+f(x1)+')\xb2':'(x '+f(x1)+')('+(a!==1?a:'')+'x '+f(x2)+')')+'</span></div>');}
                else{lines.push('<div style="color:#fbbf24;">Irrational roots \u2014 use x = ('+(-b)+' \xb1 \u221a'+d+') / '+(2*a)+'</div>');}}
              document.getElementById('facOut4').innerHTML=lines.join('');
            }
            document.getElementById('facBtn4').addEventListener('click',solve);
            ['faca4','facb4','facc4'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')solve();}));
            solve();
          })();
          </script>
        `
      },
      questions: [
        { type: "mc", text: "Factorise: 4x² - 49", options: ["(2x - 7)(2x - 7)", "(2x - 7)(2x + 7)", "(4x - 7)(x + 7)", "(2x + 49)(2x - 1)"], answer: 1, topic: "Factorisation" },
        { type: "mc", text: "Factorise: x² + 9x + 20", options: ["(x + 4)(x + 5)", "(x + 2)(x + 10)", "(x + 1)(x + 20)", "(x − 4)(x − 5)"], answer: 0, topic: "Factorisation" },
        { type: "mc", text: "Factorise: x² - 3x - 18", options: ["(x - 9)(x + 2)", "(x + 9)(x - 2)", "(x - 3)(x + 6)", "(x - 6)(x + 3)"], answer: 3, topic: "Factorisation" },
        { type: "input", text: "Factorise: 3x² - 48. What is the constant in one of the linear factors? (give positive value)", answer: "4", topic: "Factorisation" },
        { type: "mc", text: "Factorise completely: 2x² - 2x - 24", options: ["2(x - 4)(x + 3)", "2(x + 4)(x - 3)", "(2x - 6)(x + 4)", "2(x - 4)(x - 3)"], answer: 0, topic: "Factorisation" },
        { type: "input", text: "Factorise fully: 5x² - 5x - 60. Give the constant term in the linear factor with the smaller absolute value (give a positive number).", answer: "3", topic: "Factorisation" },
        { type: "mc", text: "Factorise fully: x² - 25 + x(x + 5)", options: ["(x + 5)(2x - 5)", "(x - 5)(2x + 5)", "2(x + 5)(x - 5)", "(x + 5)(2x + 5)"], answer: 0, topic: "Factorisation" },
        { type: "input", text: "x² − y² = 48 and x + y = 12. Find x.", answer: "8", topic: "Factorisation" }
      ]
    },
    {
      id: 801,
      chapter: 8,
      name: "Trinomials with a common factor",
      fullName: "Factorising ax² + bx + c where a is a common factor",
      lesson: {
        heading: "Trinomials with a common factor",
        sub: "Chapter 8 · Topic 3",
        body: `
<p>When every term of ax² + bx + c has a common factor, take it out first. What is left is usually a trinomial x² + bx + c that you already know how to factorise.</p>
<div class="def-box">
  <div class="def-box-title">📖 Always in this order</div>
<p>1. Common factor (HCF of all the terms).<br>2. Difference of two squares? a² − b² = (a − b)(a + b)<br>3. Trinomial? Find two numbers that multiply to c and add to b.<br>4. Check by expanding.</p>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Example: 2x² + 10x + 12</div>
  <div class="example-step"><span class="step-num">1</span><span>Common factor 2: 2(x² + 5x + 6)</span></div>
  <div class="example-step"><span class="step-num">2</span><span>2 × 3 = 6 and 2 + 3 = 5: <strong>2(x + 2)(x + 3)</strong></span></div>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Example: 3x² − 27</div>
  <div class="example-step"><span class="step-num">1</span><span>Common factor 3: 3(x² − 9)</span></div>
  <div class="example-step"><span class="step-num">2</span><span>Difference of squares: <strong>3(x − 3)(x + 3)</strong></span></div>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Example: −x² + x + 12</div>
  <div class="example-step"><span class="step-num">1</span><span>Take out −1: −(x² − x − 12)</span></div>
  <div class="example-step"><span class="step-num">2</span><span>−4 × 3 = −12 and −4 + 3 = −1: <strong>−(x − 4)(x + 3)</strong></span></div>
</div>
<div class="tip-box"><span class="tip-icon">💡</span><span>If the first term is negative, take out −1 (or a negative common factor) so that x² is positive inside the bracket.</span></div>
          <div class="g8-sim" data-sim="801"></div>
        `
      },
      questions: [
        {"type": "mc", "text": "Factorise fully: 2x² + 14x + 24", "options": ["2(x + 3)(x + 4)", "2(x + 2)(x + 6)", "(2x + 6)(x + 4)", "2(x + 12)(x + 2)"], "answer": 0, "topic": "Trinomials with a common factor"},
        {"type": "mc", "text": "Factorise 5x² − 45:", "options": ["5(x − 9)(x + 9)", "(5x − 9)(x + 5)", "5(x − 3)(x + 3)", "5(x − 3)²"], "answer": 2, "topic": "Trinomials with a common factor"},
        {"type": "mc", "text": "Factorise 3x² − 3x − 18:", "options": ["3(x + 3)(x − 2)", "3(x − 3)(x + 2)", "3(x − 6)(x + 1)", "(3x − 6)(x + 3)"], "answer": 1, "topic": "Trinomials with a common factor"},
        {"type": "mc", "text": "Factorise −x² − 2x + 15:", "options": ["(x + 5)(x − 3)", "−(x − 5)(x + 3)", "(x − 5)(x + 3)", "−(x + 5)(x − 3)"], "answer": 3, "topic": "Trinomials with a common factor"},
        {"type": "mc", "text": "Factorise 4x² − 16x + 16:", "options": ["4(x − 2)²", "4(x − 4)(x + 1)", "(4x − 4)²", "4(x + 2)²"], "answer": 0, "topic": "Trinomials with a common factor"},
        {"type": "mc", "text": "Factorise fully: 2x³ − 8x", "options": ["2x(x² − 4)", "2(x − 2)(x + 2)", "2x(x − 2)(x + 2)", "x(2x − 4)(x + 2)"], "answer": 2, "topic": "Trinomials with a common factor"},
      ]
    },
    {
      id: 802,
      chapter: 8,
      name: "Simplifying algebraic fractions",
      fullName: "Simplifying algebraic fractions by factorising",
      lesson: {
        heading: "Simplifying algebraic fractions",
        sub: "Chapter 8 · Topic 4",
        body: `
<p>You may only cancel <strong>factors</strong>, never terms. So first factorise the numerator and the denominator, then cancel brackets that are the same.</p>
<div class="example-box">
  <div class="example-box-title">✏️ Example: simplify (x² − 9)/(x² + 5x + 6)</div>
  <div class="example-step"><span class="step-num">1</span><span><span class="math">= (x − 3)(x + 3) / ((x + 2)(x + 3))</span></span></div>
  <div class="example-step"><span class="step-num">2</span><span>Cancel (x + 3): <span class="math">= (x − 3)/(x + 2)</span></span></div>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Example: simplify (4a² − 8a)/(2a)</div>
  <div class="example-step"><span class="step-num">1</span><span><span class="math">= 4a(a − 2) / (2a) = 2(a − 2) = 2a − 4</span></span></div>
</div>
<div class="tip-box"><span class="tip-icon">💡</span><span>(x + 3)/3 is NOT x + 1: the 3 in the numerator is a term, not a factor. Only whole brackets or whole factors cancel.</span></div>
          <div class="g8-sim" data-sim="802"></div>
        `
      },
      questions: [
        {"type": "mc", "text": "Simplify (x² − 4)/(x + 2):", "options": ["x + 2", "x − 2", "x² − 2", "x − 4"], "answer": 1, "topic": "Simplifying algebraic fractions"},
        {"type": "mc", "text": "Simplify (x² + 7x + 12)/(x + 4):", "options": ["x + 3", "x + 4", "x + 7", "x + 12"], "answer": 0, "topic": "Simplifying algebraic fractions"},
        {"type": "mc", "text": "Simplify (6a² + 9a)/(3a):", "options": ["2a + 9a", "6a + 3", "2a + 3", "2a² + 3a"], "answer": 2, "topic": "Simplifying algebraic fractions"},
        {"type": "mc", "text": "Simplify (x² − 1)/(x² + 2x + 1):", "options": ["−1", "1", "(x + 1)/(x − 1)", "(x − 1)/(x + 1)"], "answer": 3, "topic": "Simplifying algebraic fractions"},
        {"type": "mc", "text": "Which simplification is WRONG?", "options": ["2x/x = 2", "(x + 5)/5 = x + 1", "(3x − 6)/3 = x − 2", "(x² + x)/x = x + 1"], "answer": 1, "topic": "Simplifying algebraic fractions"},
        {"type": "mc", "text": "Simplify (2x² − 18)/(x² − 3x):", "options": ["2(x + 3)/x", "2(x − 3)/x", "2/x", "(x + 3)/x"], "answer": 0, "topic": "Simplifying algebraic fractions"},
        { type: "input", text: "Simplify (x² − 9)/(x² + 5x + 6), and then find its value when x = 7. Give a fraction.", answer: "4/9", topic: "Simplifying algebraic fractions" }
      ]
    },
    {
      id: 803,
      chapter: 8,
      name: "Ch 8 Exam focus",
      fullName: "Exam practice: factorisation",
      lesson: {
        heading: "Ch 8 Exam focus",
        sub: "Chapter 8 · Topic 5",
        body: `
<p>These questions mix the whole chapter, the way a test does. Always look for a common factor first and check by expanding.</p>
<div class="tip-box"><span class="tip-icon">💡</span><span>Write down the rule or formula you use, then substitute, then give the answer with units. Marks are given for each step.</span></div>
        `
      },
      questions: [
        {"type": "mc", "text": "Factorise x² − 10x + 21:", "options": ["(x − 7)(x + 3)", "(x + 7)(x + 3)", "(x − 7)(x − 3)", "(x − 21)(x + 1)"], "answer": 2, "topic": "Ch 8 Exam focus"},
        {"type": "mc", "text": "Factorise 49 − 4y²:", "options": ["(7 − 4y)(7 + 4y)", "(7 − 2y)(7 + 2y)", "(2y − 7)(2y + 7)", "(7 − 2y)²"], "answer": 1, "topic": "Ch 8 Exam focus"},
        {"type": "mc", "text": "Factorise ax + ay − 3x − 3y:", "options": ["(x + y)(a − 3)", "(x − y)(a + 3)", "a(x + y) − 3", "(a + 3)(x + y)"], "answer": 0, "topic": "Ch 8 Exam focus"},
        {"type": "mc", "text": "Factorise fully: 6x²y − 9xy²", "options": ["3(2x²y − 3xy²)", "xy(6x − 9y)", "3x(2xy − 3y²)", "3xy(2x − 3y)"], "answer": 3, "topic": "Ch 8 Exam focus"},
        {"type": "mc", "text": "Factorise x² + 4x − 32:", "options": ["(x − 8)(x + 4)", "(x + 8)(x − 4)", "(x + 16)(x − 2)", "(x − 4)²"], "answer": 1, "topic": "Ch 8 Exam focus"},
        { type: "input", text: "Without a calculator, find the value of 1 003² − 997².", answer: "12000", topic: "Ch 8 Exam focus" }
      ]
    },
  ],
  workbook: {
    chapter: 8, chapterName: "Factorisation",
    topics: [
      {
        name: "HCF and Grouping",
        questions: [
          {
            num: "1",
            text: "Factorise fully:",
            parts: [
              { label: "a)", text: "18a²b - 12a²b² + 6ab²", marks: 3 },
              { label: "b)", text: "3ax + 6ay - bx - 2by", marks: 4 },
              { label: "c)", text: "2p(x - 3) - 5(3 - x)", marks: 4 },
            ]
          },
        ]
      },
      {
        name: "Difference of Squares and Trinomials",
        questions: [
          {
            num: "2",
            text: "Factorise fully:",
            parts: [
              { label: "a)", text: "25x² - 64", marks: 2 },
              { label: "b)", text: "3x² - 75", marks: 3 },
              { label: "c)", text: "x² + 8x + 15", marks: 3 },
              { label: "d)", text: "x² - 4x - 12", marks: 3 },
              { label: "e)", text: "2x² + 14x + 24", marks: 4 },
              { label: "f)", text: "x² - 16 + x(x - 4)", marks: 5 },
            ]
          },
        ]
      },
      {
        "name": "Trinomials with a common factor",
        "questions": [
          {
            "num": "3",
            "text": "Factorise fully:",
            "parts": [
              {
                "label": "a)",
                "text": "3x² + 15x + 18",
                "marks": 3
              },
              {
                "label": "b)",
                "text": "2a³ − 50a",
                "marks": 3
              },
              {
                "label": "c)",
                "text": "Simplify (x² − x − 6)/(x² − 9)",
                "marks": 4
              }
            ]
          }
        ]
      },
    ]
  },
  answerKey: {
    chapter: 8, chapterName: "Chapter 8 — Factorisation",
    topics: [
      {
        name: "HCF and Grouping",
        answers: [
          { num: "Q1a", ans: "6ab(3a − 2ab + b)", note: "HCF = 6ab" },
          { num: "Q1b", ans: "(3a - b)(x + 2y)", note: "3a(x+2y) - b(x+2y) = (3a-b)(x+2y)" },
          { num: "Q1c", ans: "(2p + 5)(x - 3)", note: "Note 3-x = -(x-3); -5(3-x) = +5(x-3); factor out (x-3)" },
        ]
      },
      {
        name: "Difference of Squares and Trinomials",
        answers: [
          { num: "Q2a", ans: "(5x - 8)(5x + 8)", note: "√25x²=5x; √64=8" },
          { num: "Q2b", ans: "3(x - 5)(x + 5)", note: "HCF 3 first: 3(x²-25) = 3(x-5)(x+5)" },
          { num: "Q2c", ans: "(x + 3)(x + 5)", note: "3 × 5 = 15; 3 + 5 = 8 ✓" },
          { num: "Q2d", ans: "(x - 6)(x + 2)", note: "-6 × 2 = -12; -6 + 2 = -4 ✓" },
          { num: "Q2e", ans: "2(x + 3)(x + 4)", note: "HCF 2; x²+7x+12 = (x+3)(x+4)" },
          { num: "Q2f", ans: "(x + 4)(x - 4) + x(x - 4) = (x - 4)(2x + 4) = 2(x - 4)(x + 2)", note: "factor (x-4) from both parts" },
        ]
      },
      {
        "name": "Trinomials with a common factor",
        "answers": [
          {
            "num": "Q3a",
            "ans": "3(x + 2)(x + 3)",
            "note": "3(x² + 5x + 6)"
          },
          {
            "num": "Q3b",
            "ans": "2a(a − 5)(a + 5)",
            "note": "2a(a² − 25)"
          },
          {
            "num": "Q3c",
            "ans": "(x + 2)/(x + 3)",
            "note": "(x − 3)(x + 2) / ((x − 3)(x + 3))"
          }
        ]
      },
    ]
  }
});
