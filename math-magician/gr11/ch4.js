// Math Magician — Grade 11, Chapter 4
// Analytical Geometry

MathMagician.registerChapter(4, {
  topics: [
    {
      id: 400,
      chapter: 4,
      name: "Equation of a line & inclination",
      fullName: "Equation of a line and the angle of inclination",
      lesson: {
        heading: "Equation of a line and angle of inclination",
        sub: "Chapter 4 · Topic 1",
        body: `
          <p>Grade 11 Analytical Geometry extends Grade 10 to include the <strong>angle of inclination</strong> and more complex line problems.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Forms of the equation of a line</div>
            <p>
              <strong>Slope-intercept:</strong> <span class="math">y = mx + c</span><br>
              <strong>Point-slope:</strong> <span class="math">y − y₁ = m(x − x₁)</span><br>
              <strong>Two-point form:</strong> <span class="math">(y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁)</span><br>
              <strong>General form:</strong> <span class="math">ax + by + c = 0</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Angle of inclination (θ)</div>
            <p>
              The <strong>angle of inclination</strong> is the angle a line makes with the positive x-axis, measured anti-clockwise, where <span class="math">0° ≤ θ < 180°</span>.<br><br>
              <span class="math">tan θ = m</span> (where m is the gradient)<br><br>
              If m > 0: acute angle (0° < θ < 90°)<br>
              If m < 0: obtuse angle (90° < θ < 180°)<br>
              If m = 0: θ = 0° (horizontal line)<br>
              Vertical line: θ = 90° (undefined gradient)
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-3,-2,3,5],"grid":1,"axes":{"ticks":1},"fn":[{"f":"2*x+3","c":"ac","lab":[0.3,4.4,"y = 2x + 3"]},{"f":"-x+1","c":"hl","lab":[-2.9,4.4,"y = −x + 1"]}],"pts":{"I":[-1.5,0],"P":[0,3],"X1":[0,0.0001],"J":[1,0],"Q":[-1,2],"X2":[2.5,0]},"nolab":["I","P","X1","J","Q","X2"],"ang":[["X1","I","P","63,4°","gn",20],["X2","J","Q","135°","or",14]],"cap":"tan θ = m: y = 2x + 3 makes 63,4° with the x-axis, y = −x + 1 makes 135°"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>Line y = 2x + 3: m = 2, so tan θ = 2 → θ = tan⁻¹(2) ≈ 63.4°<br>
            Line y = −x + 1: m = −1, so tan θ = −1 → reference angle 45° → θ = 135°</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: From an angle to an equation: a line through A(5; 1) has an inclination of 45°</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":220,"view":[-2,-5,7,3],"axes":{"ticks":1,"o":false},"pts":{"A":[5,1],"P":[4,0],"Q":[0,-4],"O":[0,0],"X":[6.5,0],"B":[7,3],"C":[-1,-5]},"poly":[["O","P","Q","fl"]],"seg":[["C","B","ac"]],"ang":[["X","P","A","45°","gn",22]],"nolab":["P","Q","O","X","B","C"],"lab":{"A":"nw"},"dots":["A","P","Q"]}'></div><div class="example-step"><span class="step-num">1</span><span>Gradient = tan of the inclination: m = tan 45° = 1.</span></div><div class="example-step"><span class="step-num">2</span><span>y − 1 = 1(x − 5), so y = x − 4.</span></div><div class="example-step"><span class="step-num">3</span><span>On the x-axis y = 0, so x = 4. On the y-axis x = 0, so y = −4.</span></div><div class="example-step"><span class="step-num">4</span><span>The triangle with the two axes has sides of 4 and 4 along the axes: area = ½ × 4 × 4 = 8 square units.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Obtuse inclinations and perpendicular lines</div><div class="example-step"><span class="step-num">1</span><span>Inclination 120°: m = tan 120° = −√3. Your calculator gives −1,732.</span></div><div class="example-step"><span class="step-num">2</span><span>A line perpendicular to it has gradient 1/√3, because −√3 × 1/√3 = −1.</span></div><div class="example-step"><span class="step-num">3</span><span>Through (0; 2) the perpendicular line is y = (1/√3)x + 2.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: From general form: find the gradient and inclination of 2x + 5y − 10 = 0</div><div class="example-step"><span class="step-num">1</span><span>Get y alone: 5y = −2x + 10, so y = −0,4x + 2.</span></div><div class="example-step"><span class="step-num">2</span><span>m = −0,4. The reference angle is tan⁻¹(0,4) = 21,8°.</span></div><div class="example-step"><span class="step-num">3</span><span>The gradient is negative, so θ = 180° − 21,8° = 158,2°.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Line &amp; Inclination Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Find the angle of inclination from a gradient, or a gradient from an angle. Then get the line equation through a point.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Gradient m</div><input id="g11c4m" type="number" value="2" step="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Point x₁</div><input id="g11c4x1" type="number" value="0" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Point y₁</div><input id="g11c4y1" type="number" value="3" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g11c4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function calc(){
                const m=parseFloat(document.getElementById('g11c4m').value);
                const x1=parseFloat(document.getElementById('g11c4x1').value);
                const y1=parseFloat(document.getElementById('g11c4y1').value);
                const out=document.getElementById('g11c4Out');
                if([m,x1,y1].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter valid values.</span>';return;}
                const rawTheta=Math.atan(m)*180/Math.PI;
                const theta=rawTheta<0?rawTheta+180:rawTheta;
                const c=y1-m*x1;
                const mPar=m;const mPerp=-1/m;
                let html='<span style="color:rgba(221,225,240,0.62);">tan θ = m = '+f(m)+' → θ = tan⁻¹('+f(m)+')'+(rawTheta<0?' + 180°':'')+'</span><br>';
                html+='<span style="color:#6ee7b7;">Angle of inclination θ = '+f(theta)+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Line through ('+x1+'; '+y1+'): y − '+y1+' = '+f(m)+'(x − '+x1+')</span><br>';
                html+='<span style="color:#fcd34d;">y = '+f(m)+'x + '+f(c)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Parallel gradient: </span><span style="color:#6ee7b7;">m∥ = '+f(mPar)+'</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">Perpendicular gradient: </span><span style="color:#6ee7b7;">m⊥ = '+f(mPerp)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c4Btn').addEventListener('click',calc);
              ['g11c4m','g11c4x1','g11c4y1'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));

            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>When m < 0, tan⁻¹ gives a negative angle — add 180° to get the correct inclination in [0°; 180°). A negative gradient always gives an obtuse inclination angle.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Line through A(−2; 1) and B(4; 5)</div><div class="example-step"><span class="step-num">1</span><span>m = (5 − 1)/(4 + 2) = 2/3.</span></div><div class="example-step"><span class="step-num">2</span><span>Inclination: tan θ = 2/3 → θ = 33,7°.</span></div><div class="example-step"><span class="step-num">3</span><span>Equation: y − 1 = 2/3(x + 2) → y = 2/3x + 7/3.</span></div><div class="example-step"><span class="step-num">4</span><span>For a line with gradient −1: tan θ = −1 → θ = 180° − 45° = 135°.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> A negative gradient means an obtuse inclination: add 180° to the calculator answer.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A line has gradient 1. Its angle of inclination is:",
          options: ["30°", "45°", "60°", "90°"],
          answer: 1,
          topic: "Equation of a line & inclination"
        },
        {
          type: "mc",
          text: "A line makes an angle of 120° with the positive x-axis. Its gradient is:",
          options: ["√3", "−√3", "1/√3", "−1/√3"],
          answer: 1,
          topic: "Equation of a line & inclination"
        },
        {
          type: "input",
          text: "A line passes through (2; 5) with gradient 3. Write the equation in the form y = mx + c. What is c?",
          answer: "-1",
          altAnswers: ["−1"],
          topic: "Equation of a line & inclination"
        },
        {
          type: "mc",
          text: "The angle of inclination of y = −√3·x + 2 is:",
          options: ["60°", "120°", "−60°", "150°"],
          answer: 1,
          topic: "Equation of a line & inclination"
        },
        {
          type: "mc",
          text: "The equation of a line through (−1; 4) and (3; 0) is:",
          options: ["y = x + 5", "y = −x + 3", "y = x − 3", "y = −x + 5"],
          answer: 1,
          topic: "Equation of a line & inclination"
        },
        {
          type: "mc",
          text: "A line has an angle of inclination of 150°. The equation of a line perpendicular to it, passing through (0; 4), is:",
          options: ["y = √3x + 4", "y = −√3x + 4", "y = (1/√3)x + 4", "y = −(1/√3)x + 4"],
          answer: 0,
          topic: "Equation of a line & inclination"
        },
        {
          type: "input",
          text: "A line passes through A(−2; 1) with an angle of inclination of 135°. Find the x-coordinate where this line cuts the x-axis.",
          answer: "-1",
          altAnswers: ["−1"],
          topic: "Equation of a line & inclination"
        },
        { type: "input", text: "A line with an angle of inclination of 135° passes through (2 ; 5). Find the area of the triangle it forms with the two axes.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"view\":[-2,-2,9,9],\"axes\":{\"o\":false},\"pts\":{\"A\":[2,5],\"P\":[7,0],\"Q\":[0,7],\"O\":[0,0],\"X\":[8.8,0],\"B\":[-1.5,8.5],\"C\":[8.5,-1.5]},\"seg\":[[\"B\",\"C\",\"ac\"]],\"poly\":[[\"O\",\"P\",\"Q\",\"fl\"]],\"ang\":[[\"X\",\"P\",\"A\",\"135°\",\"gn\",18]],\"lab\":{\"A\":\"ne\"},\"nolab\":[\"P\",\"Q\",\"O\",\"X\",\"B\",\"C\"],\"dots\":[\"A\"]}'></div>", answer: "24.5", altAnswers: ["24,5","49/2"], topic: "Equation of a line & inclination" }
      ]
    },
    {
      id: 401,
      chapter: 4,
      name: "Parallel, perpendicular & complex problems",
      fullName: "Parallel lines, perpendicular lines, and multi-step analytical geometry problems",
      lesson: {
        heading: "Parallel, perpendicular lines, and complex problems",
        sub: "Chapter 4 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Parallel and perpendicular conditions (recap + extension)</div>
            <p>
              <strong>Parallel:</strong> m₁ = m₂ (same gradient)<br>
              <strong>Perpendicular:</strong> m₁ × m₂ = −1<br><br>
              Angle between two lines with inclinations θ₁ and θ₂:<br>
              <span class="math">tan α = |m₁ − m₂| / |1 + m₁m₂|</span><br>
              (where α is the acute angle between the lines)
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Complex problem</div>
            <p>Triangle with A(1;3), B(5;1), C(3;5).<br>
            Find the equation of the median from A to midpoint M of BC.<br>
            M = ((5+3)/2 ; (1+5)/2) = (4; 3)<br>
            m_AM = (3−3)/(4−1) = 0/3 = 0<br>
            Line AM: y = 3 (horizontal)</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-1,-1,7,7],"grid":1,"axes":{"ticks":1},"pts":{"A":[1,3],"B":[5,1],"C":[3,5],"M":[4,3]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C"],["C","A"],["A","M","ac"]],"tick":[["B","M",1],["M","C",1]],"dots":true,"lab":{"A":"w","B":"se","C":"n","M":"e"},"cap":"Median AM to the midpoint M(4 ; 3) of BC"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 Key constructions to know</div>
            <p>
              <strong>Median:</strong> from vertex to midpoint of opposite side<br>
              <strong>Altitude:</strong> from vertex, perpendicular to opposite side<br>
              <strong>Perpendicular bisector:</strong> through midpoint, perpendicular to segment
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Work back from a midpoint, and find a parallel line</div><div class="example-step"><span class="step-num">1</span><span>M(5; 1) is the midpoint of AB and A is (2; 3). For x: (2 + x)/2 = 5, so x = 8.</span></div><div class="example-step"><span class="step-num">2</span><span>For y: (3 + y)/2 = 1, so y = −1. B is (8; −1).</span></div><div class="example-step"><span class="step-num">3</span><span>Parallel lines have equal gradients. The line through (2; 1) parallel to y = 3x + 1 is y − 1 = 3(x − 2), so y = 3x − 5.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: The perpendicular bisector of AB, with A(1; 1) and B(5; 3)</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":210,"view":[-0.8,-0.8,6.6,5.4],"axes":{"ticks":1,"o":false},"pts":{"A":[1,1],"B":[5,3],"M":[3,2],"P":[1.5,5],"Q":[4.2,-0.4]},"seg":[["A","B"],["P","Q","ac"]],"ra":[["B","M","P"]],"tick":[["A","M",1],["M","B",1]],"nolab":["P","Q"],"lab":{"A":"sw","B":"e","M":"s"},"dots":["A","B","M"]}'></div><div class="example-step"><span class="step-num">1</span><span>Midpoint: M = ((1 + 5)/2; (1 + 3)/2) = (3; 2).</span></div><div class="example-step"><span class="step-num">2</span><span>Gradient of AB = (3 − 1)/(5 − 1) = ½, so the perpendicular gradient is −2.</span></div><div class="example-step"><span class="step-num">3</span><span>Through M: y − 2 = −2(x − 3), so y = −2x + 8.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: The altitude from A(0; 7) to BC, with B(−1; 0) and C(5; 3)</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":230,"view":[-2,-0.8,6.4,8.8],"axes":{"ticks":1,"o":false},"pts":{"A":[0,7],"B":[-1,0],"C":[5,3],"D":[2.6,1.8]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C"],["C","A"],["A","D","ac"]],"ra":[["C","D","A"]],"nolab":["D"],"lab":{"A":"ne","B":"nw","C":"e"},"dots":["A","B","C"]}'></div><div class="example-step"><span class="step-num">1</span><span>Gradient of BC = (3 − 0)/(5 + 1) = ½.</span></div><div class="example-step"><span class="step-num">2</span><span>The altitude is perpendicular to BC, so its gradient is −2.</span></div><div class="example-step"><span class="step-num">3</span><span>It goes through A, not through a midpoint: y = −2x + 7.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Right angles from gradients: P(1; 1), Q(3; 4) and R(k; 2). Find k if ∠PQR = 90°</div><div class="example-step"><span class="step-num">1</span><span>The right angle is at Q, so use QP and QR. m(QP) = (4 − 1)/(3 − 1) = 3/2.</span></div><div class="example-step"><span class="step-num">2</span><span>The product of the gradients is −1, so m(QR) = −2/3.</span></div><div class="example-step"><span class="step-num">3</span><span>m(QR) = (2 − 4)/(k − 3) = −2/3, so k − 3 = 3 and k = 6.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Triangle Line Construction Tool</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two points — get the median, altitude (from a third vertex), or perpendicular bisector.</p>
            <div style="display:flex;gap:8px;margin-bottom:12px;">
              <button id="g11c4t2perp" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:13px;">Perp. Bisector</button>
              <button id="g11c4t2alt" style="background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;">Altitude</button>
              <button id="g11c4t2med" style="background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;">Median</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">P₁ (x₁;y₁)</div><input id="g11c4t2x1" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;"> <input id="g11c4t2y1" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;margin-left:4px;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">P₂ (x₂;y₂)</div><input id="g11c4t2x2" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;"> <input id="g11c4t2y2" type="number" value="5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;margin-left:4px;"></div>
              <div id="g11c4t2vPanel" style="display:none;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Vertex V (x;y)</div><input id="g11c4t2vx" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;"> <input id="g11c4t2vy" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;margin-left:4px;"></div>
              <button id="g11c4t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g11c4t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              let mode='perp';
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function setMode(m){
                mode=m;
                ['perp','alt','med'].forEach(id=>{
                  const b=document.getElementById('g11c4t2'+id);
                  b.style.cssText=id===m?'background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:13px;':'background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;';
                });
                document.getElementById('g11c4t2vPanel').style.display=m==='alt'?'':'none';
                document.getElementById('g11c4t2Out').innerHTML='';
              }
              ['perp','alt','med'].forEach(id=>document.getElementById('g11c4t2'+id).addEventListener('click',()=>setMode(id)));
              document.getElementById('g11c4t2Btn').addEventListener('click',()=>{
                const x1=parseFloat(document.getElementById('g11c4t2x1').value),y1=parseFloat(document.getElementById('g11c4t2y1').value);
                const x2=parseFloat(document.getElementById('g11c4t2x2').value),y2=parseFloat(document.getElementById('g11c4t2y2').value);
                const out=document.getElementById('g11c4t2Out');
                if([x1,y1,x2,y2].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter valid coordinates.</span>';return;}
                const mx=(x1+x2)/2,my=(y1+y2)/2;
                const mSeg=x2===x1?Infinity:(y2-y1)/(x2-x1);
                let html='';
                if(mode==='perp'){
                  const mPerp=mSeg===0?Infinity:-1/mSeg;
                  html='<span style="color:rgba(221,225,240,0.62);">Midpoint M = ('+f(mx)+'; '+f(my)+')</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Gradient of segment = '+f(mSeg)+'</span><br>';
                  if(mPerp===Infinity){html+='<span style="color:#6ee7b7;">Perp. bisector: x = '+f(mx)+' (vertical line)</span>';}
                  else{const c=my-mPerp*mx;html+='<span style="color:#6ee7b7;">Perp. bisector: y = '+f(mPerp)+'x + '+f(c)+'</span>';}
                } else if(mode==='alt'){
                  const vx=parseFloat(document.getElementById('g11c4t2vx').value),vy=parseFloat(document.getElementById('g11c4t2vy').value);
                  if(isNaN(vx)||isNaN(vy)){out.innerHTML='<span style="color:#fca5a5;">Enter vertex coordinates.</span>';return;}
                  const mAlt=mSeg===0?Infinity:-1/mSeg;
                  html='<span style="color:rgba(221,225,240,0.62);">Gradient of side P₁P₂ = '+f(mSeg)+'</span><br>';
                  if(mAlt===Infinity){html+='<span style="color:#6ee7b7;">Altitude from V: x = '+f(vx)+' (vertical)</span>';}
                  else{const c=vy-mAlt*vx;html+='<span style="color:#6ee7b7;">Altitude from V('+vx+';'+vy+'): y = '+f(mAlt)+'x + '+f(c)+'</span>';}
                } else {
                  html='<span style="color:rgba(221,225,240,0.62);">Midpoint M of P₁P₂ = ('+f(mx)+'; '+f(my)+')</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">The median goes from a vertex to M. Enter a vertex below to get the line:</span><br>';
                  const vx=parseFloat(document.getElementById('g11c4t2vx').value)||0,vy=parseFloat(document.getElementById('g11c4t2vy').value)||0;
                  const mMed=mx===vx?Infinity:(my-vy)/(mx-vx);
                  if(mMed===Infinity){html+='<span style="color:#6ee7b7;">Median: x = '+f(vx)+'</span>';}
                  else{const c=my-mMed*mx;html+='<span style="color:#6ee7b7;">Median: y = '+f(mMed)+'x + '+f(c)+'</span>';}
                }
                out.innerHTML=html;
              });
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>The altitude from vertex V to side P₁P₂ has gradient −1/m(P₁P₂) and passes through V. The perpendicular bisector has the same gradient but passes through the <em>midpoint</em> of P₁P₂.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: The line through P(k; 3) and Q(2; −1) is perpendicular to y = 2x + 5. Find k</div><div class="example-step"><span class="step-num">1</span><span>Perpendicular gradients multiply to −1, so m(PQ) = −½.</span></div><div class="example-step"><span class="step-num">2</span><span>m(PQ) = (3 − (−1))/(k − 2) = 4/(k − 2).</span></div><div class="example-step"><span class="step-num">3</span><span>4/(k − 2) = −½ → k − 2 = −8.</span></div><div class="example-step"><span class="step-num">4</span><span>k = −6.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Perpendicular gradients are negative reciprocals (2 → −½), not just negatives (2 → −2).</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "The altitude from A(0; 4) to side BC where B(2; 0) and C(6; 2). Gradient of BC:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":200,\"view\":[-1,-1,7,5],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[0,4],\"B\":[2,0],\"C\":[6,2],\"D\":[2.8,0.4]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"A\",\"D\",\"ac\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"ra\":[[\"C\",\"D\",\"A\"]],\"lab\":{\"A\":\"e\",\"B\":\"s\",\"C\":\"e\"},\"nolab\":[\"D\"],\"dots\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["½", "2", "−2", "−½"],
          answer: 0,
          topic: "Parallel, perpendicular & complex problems"
        },
        {
          type: "mc",
          text: "Two lines have gradients 3 and −⅓. They are:",
          options: ["Parallel", "Perpendicular", "The same", "Neither"],
          answer: 1,
          topic: "Parallel, perpendicular & complex problems"
        },
        {
          type: "input",
          text: "M(3; 1) is the midpoint of AB. A is (−1; 3). Find the x-coordinate of B.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"view\":[-2,-2,8,4.4],\"axes\":{\"o\":false},\"pts\":{\"A\":[-1,3],\"M\":[3,1],\"B\":[7,-1]},\"seg\":[[\"A\",\"B\"]],\"tick\":[[\"A\",\"M\",1],[\"M\",\"B\",1]],\"lab\":{\"A\":\"n\",\"M\":\"ne\",\"B\":\"ne\"},\"dots\":[\"A\",\"B\",\"M\"]}'></div>",
          answer: "7",
          topic: "Parallel, perpendicular & complex problems"
        },
        {
          type: "mc",
          text: "The perpendicular bisector of segment PQ where P(2;4) and Q(6;2) passes through midpoint:",
          options: ["(4; 3)", "(4; 2)", "(3; 4)", "(8; 6)"],
          answer: 0,
          topic: "Parallel, perpendicular & complex problems"
        },
        {
          type: "mc",
          text: "A line is parallel to y = 2x − 3 and passes through (1; 5). Its y-intercept is:",
          options: ["3", "7", "−3", "1"],
          answer: 0,
          topic: "Parallel, perpendicular & complex problems"
        },
        {
          type: "mc",
          text: "△ABC has A(−3; 2), B(5; −2), C(1; 6). The equation of the perpendicular bisector of AB is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":240,\"view\":[-4,-3,6.4,7.4],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[-3,2],\"B\":[5,-2],\"C\":[1,6]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"ne\"},\"dots\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["y = 2x − 2", "y = 2x + 2", "y = −½x + 2", "y = −2x + 2"],
          answer: 0,
          topic: "Parallel, perpendicular & complex problems"
        },
        {
          type: "input",
          text: "△ABC has A(−1; −2), B(3; 6), C(5; 5). Calculate the gradients of BA and BC, and hence state the value of m_BA × m_BC (this shows whether angle B = 90°).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":250,\"view\":[-2.4,-3,7,7.4],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[-1,-2],\"B\":[3,6],\"C\":[5,5]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"lab\":{\"A\":\"w\",\"B\":\"n\",\"C\":\"e\"},\"dots\":[\"A\",\"B\",\"C\"]}'></div>",
          answer: "-1",
          altAnswers: ["−1"],
          topic: "Parallel, perpendicular & complex problems"
        },
        { type: "input", text: "A(0 ; 0), B(4 ; 2) and C(k ; 8) are given. For which value of k is ∠ABC = 90°?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":240,\"view\":[-1,-1,6.4,9],\"axes\":{\"o\":false},\"pts\":{\"A\":[0,0],\"B\":[4,2],\"C\":[1,8]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"lab\":{\"A\":\"nw\",\"B\":\"e\"},\"nolab\":[\"C\"],\"dots\":[\"A\",\"B\"]}'></div>", answer: "1", topic: "Parallel, perpendicular & complex problems" }
      ]
    },
    {
      id: 402,
      chapter: 4,
      name: "Angle between two lines",
      fullName: "Finding the angle between two lines using their angles of inclination",
      lesson: {
        heading: "Angle between two lines",
        sub: "Chapter 4 · Topic 3",
        body: `
          <p>A common CAPS-style question gives three points forming a triangle and asks for the size of an angle at one vertex — this is found using the angles of inclination of the two lines that meet there.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Method: angle between two lines at a common point</div>
            <p>
              1. Find the gradient of each line meeting at the vertex.<br>
              2. Find the angle of inclination of each line: <span class="math">tan θ = m</span>.<br>
              3. The angle between the lines (interior angle of the triangle) is the <strong>difference</strong> between the two inclinations — take the positive difference. The two lines make two angles: this difference, and 180° minus this difference. Use a sketch to see which one is inside the triangle.<br><br>
              Alternative direct formula for the acute angle between two lines:<br>
              <span class="math">tan α = |m₁ − m₂| / |1 + m₁m₂|</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>A(2; 5), B(−3; −4), C(4; −2). Find <strong>Ĉ</strong> = the angle at C in △ABC (angle ACB).<br>
            <span class="math">m_CA = (5−(−2))/(2−4) = 7/(−2) = −3,5</span> → θ₁ = tan⁻¹(−3,5) + 180° ≈ 105,9°<br>
            <span class="math">m_CB = (−4−(−2))/(−3−4) = −2/−7 ≈ 0,286</span> → θ₂ = tan⁻¹(0,286) ≈ 15,9°<br>
            Angle ACB = θ₁ − θ₂ ≈ 105,9° − 15,9° = 90,0°. (In fact m_CA × m_CB = −3,5 × 2/7 = −1, so CA ⊥ CB and Ĉ = 90° exactly.)</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-4,-5,6,6],"grid":1,"axes":{"ticks":2},"pts":{"A":[2,5],"B":[-3,-4],"C":[4,-2]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C","ac"],["C","A","ac"]],"ang":[["A","C","B","Ĉ","gn",18]],"dots":true,"lab":{"A":"n","B":"sw","C":"e"},"cap":"Ĉ = inclination of CA − inclination of CB"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 Sketch first</div>
            <p>Always draw a rough sketch. The angle you want is the one physically <em>inside</em> the triangle at that vertex — this helps you decide whether to add or subtract the two inclination angles, and catches sign errors.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: When one side is horizontal: P(0; 0), Q(5; 0) and R(3; 4)</div><div class="mf-fig" data-fig='{"t":"geo","w":240,"h":190,"view":[-1,-1,6.4,5],"axes":{"ticks":1,"o":false},"pts":{"P":[0,0],"Q":[5,0],"R":[3,4],"X":[6.3,0]},"poly":[["P","Q","R","fl"]],"seg":[["P","Q"],["Q","R"],["R","P"]],"ang":[["Q","P","R","53,1°","gn",30],["R","Q","P","63,4°","or",18]],"nolab":["X"],"lab":{"P":"sw","Q":"se","R":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>Angle at P: PQ has inclination 0°. For PR, tan θ = 4/3, so θ = 53,1°. ∠RPQ = 53,1°.</span></div><div class="example-step"><span class="step-num">2</span><span>Angle at Q: m(QR) = (4 − 0)/(3 − 5) = −2, so the inclination is 180° − 63,4° = 116,6°.</span></div><div class="example-step"><span class="step-num">3</span><span>That angle is outside the triangle. Inside, ∠PQR = 180° − 116,6° = 63,4°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: When the angle inside the triangle is obtuse: A(0; 0), B(4; 2) and C(−2; −4). Find ∠BAC</div><div class="mf-fig" data-fig='{"t":"geo","w":240,"h":220,"view":[-3.4,-5,5.4,3.4],"axes":{"ticks":1,"o":false},"pts":{"A":[0,0],"B":[4,2],"C":[-2,-4]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C"],["C","A"]],"ang":[["C","A","B","","gn",16]],"lab":{"A":"nw","B":"ne","C":"sw"}}'></div><div class="example-step"><span class="step-num">1</span><span>m(AB) = ½, so its inclination is 26,6°. m(AC) = 2, so its inclination is 63,4°.</span></div><div class="example-step"><span class="step-num">2</span><span>The difference is 63,4° − 26,6° = 36,8°.</span></div><div class="example-step"><span class="step-num">3</span><span>The sketch shows an obtuse angle at A, so ∠BAC = 180° − 36,8° = 143,2°.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Angle Between Two Lines Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two gradients — get each angle of inclination and the acute angle between the lines.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Gradient m₁</div><input id="g11c4t3m1" type="number" value="-3.5" step="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Gradient m₂</div><input id="g11c4t3m2" type="number" value="0.286" step="0.001" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c4t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g11c4t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(2)).toString();}
              function incl(m){const r=Math.atan(m)*180/Math.PI;return r<0?r+180:r;}
              function calc(){
                const m1=parseFloat(document.getElementById('g11c4t3m1').value);
                const m2=parseFloat(document.getElementById('g11c4t3m2').value);
                const out=document.getElementById('g11c4t3Out');
                if([m1,m2].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter valid gradients.</span>';return;}
                const t1=incl(m1),t2=incl(m2);
                const diff=Math.abs(t1-t2);
                const interior=diff>90?180-diff:diff;
                const acuteFormula=Math.atan(Math.abs((m1-m2)/(1+m1*m2)))*180/Math.PI;
                let html='<span style="color:rgba(221,225,240,0.62);">θ₁ = tan⁻¹('+f(m1)+')'+(m1<0?' + 180°':'')+' = '+f(t1)+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">θ₂ = tan⁻¹('+f(m2)+')'+(m2<0?' + 180°':'')+' = '+f(t2)+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Difference |θ₁ − θ₂| = '+f(diff)+'°</span><br>';
                html+='<span style="color:#6ee7b7;">Angle between the lines ≈ '+f(interior)+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Check via tan α = |m₁−m₂|/|1+m₁m₂| → α ≈ '+f(acuteFormula)+'° (acute angle between lines)</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c4t3Btn').addEventListener('click',calc);
              ['g11c4t3m1','g11c4t3m2'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));
              calc();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>If both lines have positive gradients, subtract inclinations directly. If one gradient is negative, its inclination is obtuse — the interior angle of a triangle is usually the difference between the two inclinations.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Line 1 has inclination 40°, line 2 has inclination 110°. The angle between them is:",
          options: ["70°", "150°", "40°", "110°"],
          answer: 0,
          topic: "Angle between two lines"
        },
        {
          type: "mc",
          text: "A line has gradient 1 (θ₁ = 45°) and another has gradient −1 (θ₂ = 135°). The angle between them is:",
          options: ["90°", "180°", "45°", "135°"],
          answer: 0,
          topic: "Angle between two lines"
        },
        {
          type: "input",
          text: "A(0;0), B(4;0), C(2;2). Find the size of angle B (angle ABC), to the nearest degree. (Hint: find gradients of BA and BC, then their inclinations.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"view\":[-1,-1,5.4,3.4],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[0,0],\"B\":[4,0],\"C\":[2,2]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"ang\":[[\"C\",\"B\",\"A\",\"?\",\"or\",18]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\"}}'></div>",
          answer: "45",
          topic: "Angle between two lines"
        },
        {
          type: "mc",
          text: "Using tan α = |m₁ − m₂|/|1 + m₁m₂| with m₁ = 2 and m₂ = 3, tan α equals:",
          options: ["1/7", "5", "1", "7"],
          answer: 0,
          topic: "Angle between two lines"
        },
        {
          type: "mc",
          text: "Two lines are perpendicular. What is the angle between them?",
          options: ["90°", "0°", "180°", "Cannot be determined"],
          answer: 0,
          topic: "Angle between two lines"
        },
        {
          type: "input",
          text: "Line 1 passes through (1;2) and (4;8). Line 2 passes through (0;5) and (3;−1). Find the angle between the two lines, to the nearest degree.",
          answer: "53",
          topic: "Angle between two lines"
        },
        {
          type: "input",
          text: "Triangle PQR has P(0;0), Q(6;0), R(2;4). Find the size of angle QPR, to the nearest degree.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":200,\"view\":[-1,-1,7.4,5.2],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"P\":[0,0],\"Q\":[6,0],\"R\":[2,4]},\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"P\"]],\"poly\":[[\"P\",\"Q\",\"R\",\"fl\"]],\"ang\":[[\"Q\",\"P\",\"R\",\"?\",\"or\",18]],\"lab\":{\"P\":\"sw\",\"Q\":\"se\",\"R\":\"n\"}}'></div>",
          answer: "63",
          topic: "Angle between two lines"
        },
        { type: "input", text: "Triangle ABC has vertices A(0 ; 0), B(6 ; 0) and C(2 ; 4).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":200,\"view\":[-1,-1,7,5],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[2,4]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"ang\":[[\"A\",\"C\",\"B\",\"?\",\"ac\"]],\"dots\":true,\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\"}}'></div>Use inclinations to find ∠ACB, to the nearest degree.", answer: "72", topic: "Angle between two lines" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 4 Workbook — Analytical Geometry",
    questions: [
      {
        number: 1,
        text: "Line ℓ has equation 3x − 2y + 6 = 0.",
        parts: [
          { label: "a", text: "Write in slope-intercept form.", marks: 2 },
          { label: "b", text: "State the gradient and y-intercept.", marks: 2 },
          { label: "c", text: "Find the angle of inclination (to 1 decimal place).", marks: 2 },
          { label: "d", text: "Write the equation of a line parallel to ℓ through (4; −1).", marks: 3 },
          { label: "e", text: "Write the equation of a line perpendicular to ℓ through (0; 0).", marks: 3 }
        ]
      },
      {
        number: 2,
        text: "A(−2; 1), B(4; 5), C(6; −1) are vertices of △ABC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"view\":[-3,-2,7.4,6.4],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[-2,1],\"B\":[4,5],\"C\":[6,-1]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"lab\":{\"A\":\"w\",\"B\":\"n\",\"C\":\"s\"},\"dots\":[\"A\",\"B\",\"C\"]}'></div>",
        parts: [
          { label: "a", text: "Find the midpoint M of BC.", marks: 1 },
          { label: "b", text: "Find the equation of the median AM.", marks: 3 },
          { label: "c", text: "Find the equation of the altitude from B to AC.", marks: 4 },
          { label: "d", text: "Calculate the length of the median AM (leave your answer in simplest surd form).", marks: 3 }
        ]
      },
      { number: 3, text: "<strong>Exam-style question</strong> — A(−1; 2), B(3; 4) and C(5; 0) are the vertices of △ABC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":220,\"view\":[-3.4,-1,6.8,5.5],\"axes\":true,\"pts\":{\"A\":[-1,2],\"B\":[3,4],\"C\":[5,0]},\"dots\":true,\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ac\"],[\"B\",\"C\",\"ac\"],[\"C\",\"A\",\"ac\"]],\"names\":{\"A\":\"A(−1; 2)\",\"B\":\"B(3; 4)\",\"C\":\"C(5; 0)\"},\"lab\":{\"A\":\"nw\",\"B\":\"n\",\"C\":\"se\"}}'></div>", parts: [{ label: "a", text: "Calculate the gradient of AB.", marks: 2 }, { label: "b", text: "Calculate the angle of inclination of AB.", marks: 2 }, { label: "c", text: "Show that AB ⊥ BC.", marks: 3 }, { label: "d", text: "Determine the equation of the line through C parallel to AB.", marks: 3 }, { label: "e", text: "Calculate the area of △ABC.", marks: 3 }, { label: "f", text: "Calculate ∠BAC. Give a reason.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "y = (3/2)x + 3",
        b: "m = 3/2; c = 3",
        c: "θ = tan⁻¹(1.5) ≈ 56.3°",
        d: "y+1=(3/2)(x−4) → y=(3/2)x−7",
        e: "m_perp=−2/3; y=−(2/3)x"
      },
      2: {
        a: "M = (5; 2)",
        b: "m=(2−1)/(5−(−2))=1/7; y−1=(1/7)(x+2) → y=(1/7)x+9/7",
        c: "m_AC=(−1−1)/(6−(−2))=−1/4; m_alt=4; y−5=4(x−4) → y=4x−11",
        d: "AM = √[(5−(−2))² + (2−1)²] = √(49+1) = √50 = 5√2"
      },
      3: { a: "m = (4 − 2)/(3 + 1) = ½", b: "tan θ = ½ → θ = 26,57°", c: "m(BC) = (0 − 4)/(5 − 3) = −2; ½ × (−2) = −1, so AB ⊥ BC", d: "y = ½x + c; 0 = ½(5) + c → c = −5/2; y = ½x − 5/2", e: "AB = √(16 + 4) = √20; BC = √(4 + 16) = √20; area = ½ × AB × BC = ½ × 20 = 10 square units", f: "∠B = 90° and AB = BC, so △ABC is an isosceles right-angled triangle: ∠BAC = 45°" }
    }
  }
});
