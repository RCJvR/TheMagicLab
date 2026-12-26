// Math Magician — Grade 12, Chapter 7
// Analytical Geometry — Circles and Tangents

MathMagician.registerChapter(7, {
  topics: [
    {
      id: 700,
      chapter: 7,
      name: "Equation of a circle",
      fullName: "Standard and general form of a circle, centre and radius",
      lesson: {
        heading: "Equation of a circle",
        sub: "Chapter 7 · Topic 1",
        body: `
          <p>Grade 12 Analytical Geometry introduces the <strong>circle</strong> as a curve defined by an equation, and the tangent line to a circle at a given point.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Standard form (centre at origin)</div>
            <p>
              <span class="math">x² + y² = r²</span><br>
              Centre: (0, 0), radius r
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Standard form (centre at (a, b))</div>
            <p>
              <span class="math">(x − a)² + (y − b)² = r²</span><br>
              Centre: (a, b), radius r<br><br>
              To find centre and radius from a point on the circle, use the distance formula:<br>
              <span class="math">r = √[(x−a)² + (y−b)²]</span>
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-2,-3,6,5],"grid":1,"axes":{"ticks":1},"circ":[["C",3,"ac"]],"pts":{"C":[2,1],"P":[5,1]},"nolab":["P"],"dots":["C"],"names":{"C":"(a ; b)"},"lab":{"C":"n"},"seg":[["C","P","or",null,"r"]],"cap":"(x − a)² + (y − b)² = r²: centre (a ; b), radius r"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 General form → Standard form (completing the square)</div>
            <p>
              <span class="math">x² + y² + Dx + Ey + F = 0</span><br>
              Complete the square for x and y separately:<br>
              <span class="math">x² + Dx = (x + D/2)² − (D/2)²</span><br><br>
              Example: x² + y² − 6x + 4y − 3 = 0<br>
              → (x−3)² − 9 + (y+2)² − 4 − 3 = 0<br>
              → (x−3)² + (y+2)² = 16<br>
              Centre: (3, −2), radius: 4
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Inside, on or outside? Use the circle (x − 1)² + (y − 2)² = 20</div><div class="example-step"><span class="step-num">1</span><span>Substitute the point into the left side and compare the answer with r² = 20.</span></div><div class="example-step"><span class="step-num">2</span><span>(2; 4): 1 + 4 = 5, which is less than 20, so the point is inside.</span></div><div class="example-step"><span class="step-num">3</span><span>(3; 6): 4 + 16 = 20, so the point is on the circle.</span></div><div class="example-step"><span class="step-num">4</span><span>(4; 6): 9 + 16 = 25, which is more than 20, so the point is outside.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Find the centre from two points and a line: the circle passes through A(2; 1) and B(2; 7), and its centre lies on y = x + 1</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":250,"view":[-2,-1.6,7.4,8.4],"axes":{"o":false},"pts":{"A":[2,1],"B":[2,7],"C":[3,4],"S":[-1.4,-0.4],"T":[7,8],"U":[-0.8,4],"V":[7,4]},"seg":[["A","B"],["S","T","ac"],["U","V","mu dash"]],"circ":[["C",3.162]],"lab":{"A":"sw","B":"nw","C":"se"},"nolab":["S","T","U","V"],"dots":["A","B","C"]}'></div><div class="example-step"><span class="step-num">1</span><span>The centre is equally far from A and B, so it lies on the perpendicular bisector of AB.</span></div><div class="example-step"><span class="step-num">2</span><span>AB is vertical with midpoint (2; 4), so the perpendicular bisector is the horizontal line y = 4.</span></div><div class="example-step"><span class="step-num">3</span><span>4 = x + 1, so x = 3. The centre is (3; 4).</span></div><div class="example-step"><span class="step-num">4</span><span>r² = (3 − 2)² + (4 − 1)² = 10, so the circle is (x − 3)² + (y − 4)² = 10.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A right angle on the circle: the circle passes through O(0; 0), Q(10; 0) and R(0; 24)</div><div class="example-step"><span class="step-num">1</span><span>The axes are perpendicular, so ∠QOR = 90°. This means that QR is a diameter.</span></div><div class="example-step"><span class="step-num">2</span><span>QR = √(10² + 24²) = √676 = 26, so r = 13.</span></div><div class="example-step"><span class="step-num">3</span><span>The centre is the midpoint of QR: (5; 12).</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Circle Equation Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter x²+y²+Dx+Ey+F=0 — complete the square to find centre, radius, and check a point.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">D (coeff x)</div><input id="g12c7D" type="number" value="-6" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">E (coeff y)</div><input id="g12c7E" type="number" value="4" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">F (const)</div><input id="g12c7F" type="number" value="-3" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Test point x</div><input id="g12c7px" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Test point y</div><input id="g12c7py" type="number" value="-1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c7Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Analyse</button>
            </div>
            <div id="g12c7Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const D=gv('g12c7D'),E=gv('g12c7E'),F=gv('g12c7F'),px=gv('g12c7px'),py=gv('g12c7py');
                const out=document.getElementById('g12c7Out');
                if([D,E,F].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter D, E, F.</span>';return;}
                const a=-D/2,b=-E/2;
                const r2=a*a+b*b-F;
                if(r2<=0){out.innerHTML='<span style="color:#fca5a5;">Not a valid circle (r² = '+f4(r2)+' ≤ 0).</span>';return;}
                const r=Math.sqrt(r2);
                let html='<span style="color:rgba(221,225,240,0.62);">x²+y²+('+D+')x+('+E+')y+('+F+') = 0</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">(x+('+D+'/2))²−'+(D/2)*(D/2)+' + (y+('+E+'/2))²−'+(E/2)*(E/2)+' + '+F+' = 0</span><br>';
                html+='<span style="color:#fcd34d;">(x−'+f4(a)+')² + (y−'+f4(b)+')² = '+f4(r2)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Centre: ('+f4(a)+'; '+f4(b)+')   Radius: '+f4(r)+'</span>';
                if(!isNaN(px)&&!isNaN(py)){
                  const dist2=(px-a)*(px-a)+(py-b)*(py-b);
                  const pos=dist2<r2-1e-9?'INSIDE':dist2>r2+1e-9?'OUTSIDE':'ON';
                  html+='<br><span style="color:rgba(221,225,240,0.62);">Point ('+px+';'+py+'): dist² = '+f4(dist2)+', r² = '+f4(r2)+'</span>';
                  html+='<br><span style="color:'+(pos==='ON'?'#6ee7b7':pos==='INSIDE'?'#fcd34d':'rgba(221,225,240,0.60)')+';">Point is '+pos+' the circle</span>';
                }
                out.innerHTML=html;
              }
              ['g12c7D','g12c7E','g12c7F','g12c7px','g12c7py'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c7Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Find the equation of the circle with diameter AB, where A(−1; 4) and B(5; −4)</div><div class="example-step"><span class="step-num">1</span><span>The centre is the midpoint of AB: ((−1 + 5)/2; (4 − 4)/2) = (2; 0).</span></div><div class="example-step"><span class="step-num">2</span><span>AB = √((5 + 1)² + (−4 − 4)²) = √100 = 10, so r = 5.</span></div><div class="example-step"><span class="step-num">3</span><span>Equation: (x − 2)² + y² = 25.</span></div><div class="example-step"><span class="step-num">4</span><span>Check with another point, e.g. (5; 4): 9 + 16 = 25 ✓, so (5; 4) is also on the circle.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Watch the signs: a centre at (2; 0) gives (x − 2)², and a centre at (−2; 0) would give (x + 2)².</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Circle: (x − 2)² + (y + 3)² = 25. Centre and radius:", options: ["(2, −3), r=5", "(−2, 3), r=5", "(2, −3), r=25", "(2, 3), r=5"], answer: 0, topic: "Equation of a circle" },
        { type: "mc", text: "x² + y² = 49. Does point (3, 6) lie on, inside, or outside the circle?", options: ["On", "Inside", "Outside", "Cannot determine"], answer: 1, topic: "Equation of a circle" },
        { type: "input", text: "Write the equation of a circle with centre (−1, 4) and radius 3.", answer: "(x+1)²+(y-4)²=9", altAnswers: ["(x+1)² + (y-4)² = 9"], topic: "Equation of a circle" },
        { type: "mc", text: "x² + y² − 4x + 6y − 12 = 0 in standard form:", options: ["(x−2)²+(y+3)²=25", "(x+2)²+(y−3)²=25", "(x−2)²+(y+3)²=16", "(x−4)²+(y+6)²=12"], answer: 0, topic: "Equation of a circle" },
        { type: "mc", text: "A circle has centre (0, 0) and passes through (5, 12). Its radius is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":220,\"view\":[-15,-15,15,15],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[5,12]},\"seg\":[[\"O\",\"P\",\"ac\",null,\"r\"]],\"circ\":[[\"O\",13]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"P\"],\"dots\":[\"P\"],\"txt\":[[8.6,13.4,\"(5; 12)\",\"ac\",\"start\"]]}'></div>", options: ["17", "13", "7", "√17"], answer: 1, topic: "Equation of a circle" },
        { type: "input", text: "A circle passes through A(1; 2) and B(1; −4), and its centre lies on the line y = x − 2. Find the centre of the circle. Give just the x-coordinate.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":210,\"view\":[-4,-5.6,8.8,4.4],\"axes\":{\"o\":false},\"pts\":{\"A\":[1,2],\"B\":[1,-4],\"S\":[-3,-5],\"T\":[6,4]},\"seg\":[[\"A\",\"B\",\"ln\"],[\"S\",\"T\",\"ac\"]],\"lab\":{\"A\":\"nw\",\"B\":\"e\"},\"nolab\":[\"S\",\"T\"],\"dots\":[\"A\",\"B\"],\"txt\":[[4.3,1.3,\"y = x − 2\",\"ac\",\"start\"]]}'></div>", answer: "1", topic: "Equation of a circle" },
        { type: "input", text: "A circle passes through O(0 ; 0), B(8 ; 0) and C(0 ; 6). Find its radius.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":210,\"view\":[-3,-3.4,10.6,9.4],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"B\":[8,0],\"C\":[0,6],\"K\":[4,3]},\"seg\":[[\"O\",\"B\"],[\"O\",\"C\"]],\"circ\":[[\"K\",5]],\"lab\":{\"O\":\"sw\",\"B\":\"se\",\"C\":\"nw\"},\"nolab\":[\"K\"],\"dots\":[\"O\",\"B\",\"C\"]}'></div>", answer: "5", topic: "Equation of a circle" }
      ]
    },
    {
      id: 701,
      chapter: 7,
      name: "Tangent to a circle",
      fullName: "Equation of a tangent to a circle at a given point",
      lesson: {
        heading: "Tangent to a circle",
        sub: "Chapter 7 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Key property: tangent ⊥ radius</div>
            <p>
              The tangent to a circle at point P is <strong>perpendicular to the radius</strong> at P.<br><br>
              Method to find tangent at P(x₁, y₁) on circle with centre C(a, b):<br>
              1. Find gradient of radius CP: <span class="math">m_r = (y₁ − b)/(x₁ − a)</span><br>
              2. Gradient of tangent: <span class="math">m_t = −1/m_r</span><br>
              3. Equation of tangent: <span class="math">y − y₁ = m_t(x − x₁)</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>Circle: (x − 1)² + (y − 2)² = 25. Tangent at P(4, 6).<br>
            m_radius = (6−2)/(4−1) = 4/3<br>
            m_tangent = −3/4<br>
            Tangent: y − 6 = −¾(x − 4)<br>
            y = −¾x + 9</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":300,"h":240,"view":[-5,-4,11.5,9],"grid":1,"axes":{"ticks":2},"circ":[["C",5,"ac"]],"pts":{"C":[1,2],"P":[4,6]},"dots":true,"lab":{"C":"w","P":"ne"},"seg":[["C","P","or"]],"fn":[{"f":"-0.75*x+9","c":"gn","lab":[6.2,5.6,"y = −¾x + 9"]}],"ra":[["C","P",[8,3]]],"cap":"The tangent at P(4 ; 6) is perpendicular to the radius CP: m = −¾"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Tangent from external point</div>
            <p>
              From an external point P, two tangents can be drawn to a circle.<br>
              Both have equal length (circle theorem from Gr 11).<br>
              To find the tangent lines: set up the perpendicularity condition and distance condition simultaneously.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Checking if a line is a tangent</div>
            <p>
              Substitute the line into the circle equation and get a quadratic in x.<br>
              If discriminant Δ = 0: the line is a tangent.<br>
              If Δ > 0: two intersection points (secant).<br>
              If Δ &lt; 0: no intersection.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Horizontal and vertical tangents to (x − 2)² + (y − 1)² = 16</div><div class="example-step"><span class="step-num">1</span><span>At (2; 5) the radius from (2; 1) is vertical, so the tangent is horizontal: y = 5, with gradient 0.</span></div><div class="example-step"><span class="step-num">2</span><span>At (6; 1) the radius is horizontal, so the tangent is vertical: x = 6. Its gradient is undefined.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Is y = x + 4 a tangent to x² + y² = 8, and where does it touch?</div><div class="example-step"><span class="step-num">1</span><span>Substitute: x² + (x + 4)² = 8, so 2x² + 8x + 8 = 0 and x² + 4x + 4 = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>Δ = 4² − 4(1)(4) = 0, so the line touches the circle once. It is a tangent.</span></div><div class="example-step"><span class="step-num">3</span><span>(x + 2)² = 0, so x = −2 and y = −2 + 4 = 2. The point of contact is (−2; 2).</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Tangent to Circle Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter circle centre (a;b), radius r, and the point of tangency P(x₁;y₁) — find the tangent line.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Centre a</div><input id="g12c7t2a" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Centre b</div><input id="g12c7t2b" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Point x₁</div><input id="g12c7t2x1" type="number" value="4" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Point y₁</div><input id="g12c7t2y1" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c7t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Find Tangent</button>
            </div>
            <div id="g12c7t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const a=gv('g12c7t2a'),b=gv('g12c7t2b'),x1=gv('g12c7t2x1'),y1=gv('g12c7t2y1');
                const out=document.getElementById('g12c7t2Out');
                if([a,b,x1,y1].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter all values.</span>';return;}
                const dx=x1-a,dy=y1-b;
                if(dx===0&&dy===0){out.innerHTML='<span style="color:#fca5a5;">Point equals centre — not on the circle.</span>';return;}
                if(dx===0){
                  // vertical radius → horizontal tangent
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Radius is vertical → tangent is horizontal</span><br><span style="color:#6ee7b7;">Tangent: y = '+y1+'</span>';return;
                }
                const mr=dy/dx;
                const mt=-1/mr;
                const yint=y1-mt*x1;
                let html='<span style="color:rgba(221,225,240,0.62);">m_radius = ('+y1+'−'+b+')/('+x1+'−'+a+') = '+f4(mr)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">m_tangent = −1/m_r = '+f4(mt)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">y − '+y1+' = '+f4(mt)+'(x − '+x1+')</span><br>';
                html+='<span style="color:#6ee7b7;">Tangent: y = '+f4(mt)+'x + '+f4(yint)+'</span>';
                out.innerHTML=html;
              }
              ['g12c7t2a','g12c7t2b','g12c7t2x1','g12c7t2y1'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c7t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Find the equation of the tangent to x² + y² = 25 at P(3; 4)</div><div class="example-step"><span class="step-num">1</span><span>The centre is O(0; 0). Gradient of radius OP = 4/3.</span></div><div class="example-step"><span class="step-num">2</span><span>The tangent is perpendicular to the radius: m = −3/4.</span></div><div class="example-step"><span class="step-num">3</span><span>y − 4 = −¾(x − 3) → y = −¾x + 25/4.</span></div><div class="example-step"><span class="step-num">4</span><span>Check: substitute P — 4 = −9/4 + 25/4 = 16/4 ✓.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> The tangent gradient is the <strong>negative reciprocal</strong> of the radius gradient, not just its negative.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Tangent at (5, 12) on circle x² + y² = 169. Radius gradient = 12/5. Tangent gradient =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-22.75,-22.75,22.75,22.75],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[5,12],\"S\":[-7.48,17.2],\"T\":[17.48,6.8]},\"seg\":[[\"S\",\"T\",\"ac\"],[\"O\",\"P\",\"mu dash\"]],\"circ\":[[\"O\",13]],\"lab\":{\"O\":\"sw\",\"P\":\"ne\"},\"nolab\":[\"S\",\"T\"],\"dots\":[\"P\"]}'></div>", options: ["12/5", "5/12", "−5/12", "−12/5"], answer: 2, topic: "Tangent to a circle" },
        { type: "mc", text: "To confirm a line is tangent to a circle, the discriminant when substituted must equal:", options: ["0", "1", "> 0", "< 0"], answer: 0, topic: "Tangent to a circle" },
        { type: "mc", text: "Circle: x² + y² = 10. Tangent at (1, 3):<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-5.5335,-5.5335,5.5335,5.5335],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[1,3],\"S\":[-2.12,4.04],\"T\":[4.12,1.96]},\"seg\":[[\"S\",\"T\",\"ac\"],[\"O\",\"P\",\"mu dash\"]],\"circ\":[[\"O\",3.162]],\"lab\":{\"O\":\"sw\",\"P\":\"ne\"},\"nolab\":[\"S\",\"T\"],\"dots\":[\"P\"]}'></div>", options: ["x + 3y = 10", "3x + y = 10", "x + 3y = 10 and 3x + y = 10", "x − 3y = 10"], answer: 0, topic: "Tangent to a circle" },
        { type: "mc", text: "Circle centre (2, −1), point P(5, 3) on circle. Gradient of radius CP:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"view\":[-4.6,-7.4,8.6,5.4],\"axes\":{\"o\":false},\"pts\":{\"C\":[2,-1],\"P\":[5,3]},\"seg\":[[\"C\",\"P\",\"ac\"]],\"circ\":[[\"C\",5]],\"lab\":{\"C\":\"sw\",\"P\":\"ne\"},\"dots\":[\"C\",\"P\"]}'></div>", options: ["3/4", "4/3", "−3/4", "−4/3"], answer: 1, topic: "Tangent to a circle" },
        { type: "input", text: "Tangent at (0, 4) on circle x² + (y−1)² = 9. What is the gradient of the tangent?", answer: "0", topic: "Tangent to a circle" },
        { type: "mc", text: "Circle: x² + y² = 20. Is the line y = 2x − 10 a tangent, a secant, or does it miss the circle?", options: ["Tangent (touches at (4; −2))", "Secant (two intersection points)", "Misses the circle entirely", "Passes through the centre"], answer: 0, topic: "Tangent to a circle" },
        { type: "input", text: "The line y = 3x + 10 is a tangent to the circle x² + y² = 10. Find the point of contact. Write (x ; y).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-5.5335,-5.5335,5.5335,5.5335],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[-3,1],\"S\":[-4.04,-2.12],\"T\":[-1.96,4.12]},\"seg\":[[\"S\",\"T\",\"ac\"],[\"O\",\"P\",\"mu dash\"]],\"circ\":[[\"O\",3.162]],\"lab\":{\"O\":\"sw\",\"P\":\"ne\"},\"nolab\":[\"S\",\"T\",\"P\"],\"dots\":[\"P\"]}'></div>", answer: "(-3 ; 1)", topic: "Tangent to a circle" }
      ]
    },
    {
      id: 702,
      chapter: 7,
      name: "Lines, chords & circles",
      fullName: "A line intersecting a circle, chord length, and the perpendicular from the centre to a chord",
      lesson: {
        heading: "Lines, chords, and circles",
        sub: "Chapter 7 · Topic 3",
        body: `
          <p>A straight line can intersect a circle in <strong>two points</strong> (a secant, forming a chord), touch it at exactly <strong>one point</strong> (a tangent), or miss it entirely.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Finding intersection points</div>
            <p>
              To find where a line y = mx + k meets a circle, substitute the line into the circle's equation to get a quadratic in x, then solve.<br><br>
              Discriminant Δ = b² − 4ac tells you:<br>
              Δ &gt; 0: line is a <strong>secant</strong> — two intersection points<br>
              Δ = 0: line is a <strong>tangent</strong> — one point (touches)<br>
              Δ &lt; 0: line misses the circle entirely
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Chord length and the perpendicular bisector</div>
            <p>
              A <strong>chord</strong> is a line segment joining two points on a circle.<br>
              The perpendicular from the centre of a circle to a chord <strong>bisects the chord</strong> (this is why the midpoint of A and B, where AB is a chord, lies on the perpendicular from the centre).<br><br>
              Chord length: use the distance formula between the two intersection points, or use<br>
              <span class="math">chord = 2√(r² − d²)</span> where d is the perpendicular distance from the centre to the chord.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>Line y = x + 2 meets circle x² + y² = 10 at A and B.<br>
            Substitute: x² + (x+2)² = 10 → 2x² + 4x − 6 = 0 → x² + 2x − 3 = 0 → (x+3)(x−1) = 0<br>
            x = −3 → y = −1;  x = 1 → y = 3<br>
            A(−3, −1), B(1, 3).  Midpoint M = (−1, 1).<br>
            Since O is the centre (0,0), OM ⊥ AB can be checked: m_OM × m_AB = (−1)×(1) = −1 ✓</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-4,-4,4,4],"grid":1,"axes":{"ticks":1},"circ":[["O",3.1622776601683795,"ac"]],"pts":{"O":[0,0],"A":[-3,-1],"B":[1,3],"M":[-1,1]},"dots":true,"lab":{"A":"sw","B":"ne","M":"nw","O":"se"},"fn":[{"f":"x+2","c":"gn"}],"seg":[["O","M","hl"]],"ra":[["O","M","B"]],"cap":"y = x + 2 cuts x² + y² = 10 at A and B; OM ⊥ AB"}'></div>


          <div class="tip-box">
            <div class="tip-box-title">💡 Exam strategy</div>
            <p>
              Whenever a question mentions the midpoint of a chord, immediately think: "the line from the centre to this midpoint is perpendicular to the chord." This unlocks most chord-geometry proofs.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: The length of a chord: r = 13 and the chord is 5 units from the centre</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.704,-1.3],"B":[2.704,-1.3],"M":[0,-1.3]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B","ac",null,null],["O","M","mu dash",null,"5"],["O","B","mu dash",null,"13"]],"ra":[["O","M","B"]],"nolab":["A","B","M"],"lab":{"O":"n","A":"w","B":"e","M":"s"}}'></div><div class="example-step"><span class="step-num">1</span><span>The radius, the distance and half of the chord form a right-angled triangle.</span></div><div class="example-step"><span class="step-num">2</span><span>Half of the chord = √(13² − 5²) = √144 = 12.</span></div><div class="example-step"><span class="step-num">3</span><span>The chord is 2 × 12 = 24 units long.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A chord when you know its midpoint: the circle is x² + y² = 40 and the midpoint of the chord is M(2; 4)</div><div class="example-step"><span class="step-num">1</span><span>The gradient of OM is 4/2 = 2.</span></div><div class="example-step"><span class="step-num">2</span><span>The chord is perpendicular to OM, so its gradient is −½.</span></div><div class="example-step"><span class="step-num">3</span><span>y − 4 = −½(x − 2). Multiply by 2: 2y − 8 = −x + 2, so x + 2y = 10.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Line–Circle Intersection Explorer</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter circle x²+y²=r² and line y=mx+k — find whether it's a secant, tangent, or misses, and the intersection points.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">r (radius)</div><input id="g12c7t3r" type="number" value="5" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">m (gradient)</div><input id="g12c7t3m" type="number" value="1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">k (y-int)</div><input id="g12c7t3k" type="number" value="2" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c7t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Analyse</button>
            </div>
            <div id="g12c7t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const r=gv('g12c7t3r'),m=gv('g12c7t3m'),k=gv('g12c7t3k');
                const out=document.getElementById('g12c7t3Out');
                if([r,m,k].some(isNaN)||r<=0){out.innerHTML='<span style="color:#fca5a5;">Enter a positive radius and valid m, k.</span>';return;}
                // x² + (mx+k)² = r² → (1+m²)x² + 2mk x + (k²-r²) = 0
                const A=1+m*m,B=2*m*k,C=k*k-r*r;
                const disc=B*B-4*A*C;
                let html='<span style="color:rgba(221,225,240,0.62);">('+f4(A)+')x² + ('+f4(B)+')x + ('+f4(C)+') = 0,  Δ = '+f4(disc)+'</span><br>';
                if(disc<0){
                  html+='<span style="color:#fca5a5;">Δ &lt; 0 → the line misses the circle entirely.</span>';
                } else if(Math.abs(disc)<1e-9){
                  const x0=-B/(2*A),y0=m*x0+k;
                  html+='<span style="color:#6ee7b7;">Δ = 0 → line is a TANGENT, touching at ('+f4(x0)+'; '+f4(y0)+')</span>';
                } else {
                  const x1=(-B+Math.sqrt(disc))/(2*A),x2=(-B-Math.sqrt(disc))/(2*A);
                  const y1=m*x1+k,y2=m*x2+k;
                  const chord=Math.sqrt((x1-x2)*(x1-x2)+(y1-y2)*(y1-y2));
                  html+='<span style="color:#6ee7b7;">Δ &gt; 0 → SECANT, meeting at ('+f4(x1)+'; '+f4(y1)+') and ('+f4(x2)+'; '+f4(y2)+')</span><br>';
                  html+='<span style="color:#fcd34d;">Chord length = '+f4(chord)+'   Midpoint M = ('+f4((x1+x2)/2)+'; '+f4((y1+y2)/2)+')</span>';
                }
                out.innerHTML=html;
              }
              ['g12c7t3r','g12c7t3m','g12c7t3k'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c7t3Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "Line y = x + 1 meets circle x² + y² = 13. The discriminant of the resulting quadratic tells us:", options: ["The gradient of the tangent", "Whether the line is a secant, tangent, or misses the circle", "The radius of the circle", "The centre of the circle"], answer: 1, topic: "Lines, chords & circles" },
        { type: "mc", text: "AB is a chord of a circle with centre O. M is the midpoint of AB. The relationship between OM and AB is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.598,-1.5],\"B\":[2.598,-1.5],\"M\":[0,-1.5]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,null]],\"ra\":[],\"nolab\":[],\"lab\":{\"O\":\"n\",\"A\":\"w\",\"B\":\"e\",\"M\":\"s\"}}'></div>", options: ["OM ∥ AB", "OM ⊥ AB", "OM = AB", "No fixed relationship"], answer: 1, topic: "Lines, chords & circles" },
        { type: "input", text: "A chord is at perpendicular distance 3 units from the centre of a circle of radius 5. Find the chord length.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.4,-1.8],\"B\":[2.4,-1.8],\"M\":[0,-1.8]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"3\"],[\"O\",\"B\",\"mu dash\",null,\"5\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\",\"A\":\"w\",\"B\":\"e\",\"M\":\"s\"}}'></div>", answer: "8", topic: "Lines, chords & circles" },
        { type: "mc", text: "Substituting a line into a circle's equation gives 2x² − 4x + 6 = 0. Since Δ &lt; 0, the line:", options: ["Is a tangent", "Is a secant with two points", "Does not intersect the circle", "Passes through the centre"], answer: 2, topic: "Lines, chords & circles" },
        { type: "mc", text: "Circle x² + y² = 25. Line y = 7 − x meets it at two points. The x-coordinates satisfy:", options: ["2x² − 14x + 24 = 0", "x² − 7x + 24 = 0", "2x² − 14x + 49 = 0", "x² + 7x − 24 = 0"], answer: 0, topic: "Lines, chords & circles" },
        { type: "input", text: "A chord of the circle x² + y² = 50 has midpoint (3; 4). Find the equation of the line containing this chord, in the form 3x + 4y = k (state k).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":230,\"view\":[-10,-10,11,11],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"M\":[3,4],\"A\":[-1,7],\"B\":[7,1]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"O\",\"M\",\"mu dash\"]],\"circ\":[[\"O\",7.071]],\"lab\":{\"O\":\"sw\",\"M\":\"ne\"},\"nolab\":[\"A\",\"B\"],\"dots\":[\"M\"]}'></div>", answer: "25", topic: "Lines, chords & circles" }
      ]
    },
    {
      id: 703,
      chapter: 7,
      name: "Tangents from an external point",
      fullName: "Finding the equations of tangents drawn from a point outside the circle, and tangents parallel to a given line",
      lesson: {
        heading: "Tangents from an external point",
        sub: "Chapter 7 · Topic 4",
        body: `
          <p>From any point <strong>outside</strong> a circle, exactly <strong>two tangent lines</strong> can be drawn to the circle, and (by the Grade 11 circle theorem) they are equal in length.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Method: tangent(s) parallel to a given line</div>
            <p>
              If a tangent must be <strong>parallel</strong> to a line with gradient m, then the tangent has the same gradient m.<br>
              Substitute y = mx + c into the circle equation, and set the discriminant Δ = 0 to solve for c. There are usually <strong>two values of c</strong> (tangents on opposite sides of the circle).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: tangents parallel to a line</div>
            <p>Find the tangents to x² + y² = 20 parallel to y = 2x.<br>
            Tangent: y = 2x + c → x² + (2x+c)² = 20 → 5x² + 4cx + (c²−20) = 0<br>
            Δ = 0: 16c² − 20(c²−20) = 0 → −4c² + 400 = 0 → c² = 100 → c = ±10<br>
            Tangents: y = 2x + 10 and y = 2x − 10</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-7,-7,7,7],"grid":1,"axes":{"ticks":2},"circ":[["O",4.47213595499958,"ac"]],"pts":{"O":[0,0],"A":[-4,2],"B":[4,-2]},"dots":true,"nolab":["O"],"lab":{"A":"nw","B":"se"},"fn":[{"f":"2*x+10","c":"gn"},{"f":"2*x-10","c":"gn"},{"f":"2*x","c":"mu dash"}],"cap":"The two tangents parallel to y = 2x touch at A(−4 ; 2) and B(4 ; −2)"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Tangents from an external point P(x₁, y₁)</div>
            <p>
              A tangent from P has equation y − y₁ = m(x − x₁) for unknown gradient m.<br>
              Substitute into the circle equation and set Δ = 0 — this gives a quadratic (or equation) in m, usually with two solutions (the two tangents from P).
            </p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Two tangents, equal length</div>
            <p>
              If PA and PB are tangents from external point P to a circle with centre O, touching at A and B, then PA = PB, and OP bisects ∠APB (this follows from congruent right triangles OAP and OBP).
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Use the radius: find the tangents to x² + y² = 100 that are parallel to 4x + 3y = 1</div><div class="example-step"><span class="step-num">1</span><span>The gradient of the line is −4/3, so the radius to each point of contact has gradient ¾: y = ¾x.</span></div><div class="example-step"><span class="step-num">2</span><span>Substitute in the circle: x² + (9/16)x² = 100, so x² = 64 and x = ±8.</span></div><div class="example-step"><span class="step-num">3</span><span>The points of contact are (8; 6) and (−8; −6).</span></div><div class="example-step"><span class="step-num">4</span><span>4(8) + 3(6) = 50, so the tangents are 4x + 3y = 50 and 4x + 3y = −50.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Tangents from a point outside: from P(0; 6) to x² + y² = 18</div><div class="example-step"><span class="step-num">1</span><span>A line through P is y = mx + 6. Substitute: (1 + m²)x² + 12mx + 18 = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>For a tangent Δ = 0: 144m² − 72(1 + m²) = 0, so 72m² = 72 and m = ±1.</span></div><div class="example-step"><span class="step-num">3</span><span>The two tangents are y = x + 6 and y = −x + 6.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: The length of a tangent: from P(10; 7) to (x − 2)² + (y − 1)² = 36</div><div class="mf-fig" data-fig='{"t":"geo","w":280,"h":240,"view":[-5,-6,12.6,9],"axes":{"o":false},"pts":{"C":[2,1],"P":[10,7],"T":[2,7]},"seg":[["C","T","ln",null,"6"],["P","T","ac"],["C","P","mu dash",null,"10"]],"circ":[["C",6]],"ra":[["C","T","P"]],"lab":{"C":"s","P":"e","T":"n"},"dots":["C","P"]}'></div><div class="example-step"><span class="step-num">1</span><span>The centre is C(2; 1) and r = 6. CP² = 8² + 6² = 100.</span></div><div class="example-step"><span class="step-num">2</span><span>The tangent is perpendicular to the radius at T, so use Pythagoras: PT² = CP² − r² = 100 − 36 = 64.</span></div><div class="example-step"><span class="step-num">3</span><span>PT = 8 units.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Parallel Tangents Finder</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Circle x²+y²=r², find the two tangents parallel to a line of given gradient m.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">r (radius)</div><input id="g12c7t4r" type="number" value="4" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">m (gradient)</div><input id="g12c7t4m" type="number" value="1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c7t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Find tangents</button>
            </div>
            <div id="g12c7t4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const r=gv('g12c7t4r'),m=gv('g12c7t4m');
                const out=document.getElementById('g12c7t4Out');
                if([r,m].some(isNaN)||r<=0){out.innerHTML='<span style="color:#fca5a5;">Enter a positive radius and a gradient m.</span>';return;}
                // x²+(mx+c)²=r² → (1+m²)x²+2mcx+(c²-r²)=0; Δ=0 → 4m²c²-4(1+m²)(c²-r²)=0 → c² = r²(1+m²)
                const c2=r*r*(1+m*m);
                const c=Math.sqrt(c2);
                let html='<span style="color:rgba(221,225,240,0.62);">Circle: x² + y² = '+(r*r)+'   Tangent form: y = '+m+'x + c</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Δ = 0 gives c² = r²(1+m²) = '+f4(c2)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Tangent 1: y = '+m+'x + '+f4(c)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Tangent 2: y = '+m+'x − '+f4(c)+'</span>';
                out.innerHTML=html;
              }
              ['g12c7t4r','g12c7t4m'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c7t4Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "How many tangents can be drawn to a circle from a point outside the circle?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":230,\"view\":[-3.9,-6.1,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.2],\"A\":[-2.4504,-1.7308],\"B\":[2.4504,-1.7308]},\"circ\":[[\"O\",3]],\"dots\":[\"O\",\"P\"],\"seg\":[],\"nolab\":[\"A\",\"B\"],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"}}'></div>", options: ["1", "2", "0", "Infinitely many"], answer: 1, topic: "Tangents from an external point" },
        { type: "mc", text: "PA and PB are tangents from external point P to a circle, touching at A and B. Which statement is true?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":230,\"view\":[-3.9,-6.1,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.2],\"A\":[-2.4504,-1.7308],\"B\":[2.4504,-1.7308]},\"circ\":[[\"O\",3]],\"dots\":[\"O\",\"P\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"]],\"nolab\":[],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"}}'></div>", options: ["PA ≠ PB in general", "PA = PB always", "PA ∥ PB", "∠PAB = 90°"], answer: 1, topic: "Tangents from an external point" },
        { type: "input", text: "Find c &gt; 0: y = x + c is tangent to x² + y² = 8.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-5.3732,-5.3732,5.3732,5.3732],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"A\":[-5.267,-1.268],\"B\":[1.268,5.267]},\"seg\":[[\"A\",\"B\",\"ac\"]],\"circ\":[[\"O\",2.828]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\"]}'></div>", answer: "4", topic: "Tangents from an external point" },
        { type: "mc", text: "To find tangents to a circle parallel to a given line, you:", options: ["Use the same gradient and solve Δ=0 for the y-intercept", "Use a perpendicular gradient", "Find the centre only", "Use the midpoint of the line"], answer: 0, topic: "Tangents from an external point" },
        { type: "mc", text: "Circle x² + y² = 45. Tangents parallel to y = 2x are y = 2x + c. The two values of c are:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-12.7452,-12.7452,12.7452,12.7452],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"A\":[-10.902,-6.804],\"B\":[-1.098,12.804],\"C\":[1.098,-12.804],\"D\":[10.902,6.804]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",\"ac\"]],\"circ\":[[\"O\",6.708]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>", options: ["±9", "±15", "±45", "±3"], answer: 1, topic: "Tangents from an external point" },
        { type: "input", text: "Find the equations of the tangents to x² + y² = 25 that are parallel to the line 3x + 4y = 7, in the form 3x + 4y = k. Give the positive value of k.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-9.5,-9.5,9.5,9.5],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"A\":[-3.536,8.902],\"B\":[9.536,-0.902],\"C\":[-9.536,0.902],\"D\":[3.536,-8.902]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",\"ac\"]],\"circ\":[[\"O\",5]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>", answer: "25", topic: "Tangents from an external point" },
        { type: "input", text: "A tangent is drawn from P(7 ; 1) to the circle x² + y² − 2x + 4y − 4 = 0, touching it at T.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":240,\"view\":[-3,-5.5,9.5,3],\"axes\":{\"ticks\":2},\"pts\":{\"C\":[1,-2],\"P\":[7,1],\"T\":[1,1]},\"circ\":[[\"C\",3]],\"seg\":[[\"P\",\"T\",\"ac\"],[\"C\",\"T\",\"mu dash\"],[\"C\",\"P\",\"mu dash\"]],\"ra\":[[\"C\",\"T\",\"P\"]],\"dots\":true,\"lab\":{\"T\":\"n\",\"P\":\"n\",\"C\":\"s\"}}'></div>Find the length of PT.", answer: "6", topic: "Tangents from an external point" }
      ]
    },
    {
      id: 704,
      chapter: 7,
      name: "Shortest distances & translated circles",
      fullName: "Shortest and longest distances from a circle to an axis or a point, translating circles, and deciding whether two circles meet",
      lesson: {
        heading: "Shortest distances & translated circles",
        sub: "Chapter 7 · Topic 5",
        body: `
          <p>Paper 2 analytical geometry often ends with a question that needs a picture in your head rather than a new formula: how far is the circle from an axis or a point, where does it go after a translation, and do two circles touch?</p><div class="def-box"><div class="def-box-title">📖 Key facts</div><p>Circle with centre (a; b) and radius r:<br>• Shortest distance to the x-axis = |b| − r (if |b| &gt; r). If |b| = r the circle touches the x-axis; if |b| &lt; r it cuts it.<br>• Shortest distance to the y-axis = |a| − r.<br>• For a point P outside the circle at distance d from the centre: shortest distance = d − r, longest distance = d + r (both measured along the line through the centre).<br>• A translation moves the centre; the radius does not change.<br>• Two circles with centres d apart: touch externally if d = r₁ + r₂; cut in two points if |r₁ − r₂| &lt; d &lt; r₁ + r₂; do not meet if d &gt; r₁ + r₂; touch internally if d = |r₁ − r₂|.</p></div><div class="example-box"><div class="example-box-title">✏️ Example 1: x² + y² − 4x + 6y − 12 = 0</div><div class="mf-fig" data-fig='{"t":"geo","w":240,"h":220,"view":[-4,-9,12,5],"pts":{"O":[0,0],"C":[2,-3],"P":[10,2],"Q":[6.24,-0.35]},"circ":[["C",5]],"dots":["C","P"],"seg":[["C","P","dash"],["Q","P","ac"]],"lab":{"C":"w","P":"e","Q":"n"},"nolab":["O"]}'></div><div class="example-step"><span class="step-num">1</span><span>Complete the squares: (x − 2)² + (y + 3)² = 25, so the centre is C(2; −3) and r = 5.</span></div><div class="example-step"><span class="step-num">2</span><span>P(10; 2): CP = √((10 − 2)² + (2 + 3)²) = √89 = 9,43. Shortest distance from P to the circle = 9,43 − 5 = 4,43; longest = 14,43.</span></div><div class="example-step"><span class="step-num">3</span><span>The circle is translated 4 units left and 9 units up: (x; y) → (x − 4; y + 9). New centre (−2; 6), radius still 5: (x + 2)² + (y − 6)² = 25.</span></div><div class="example-step"><span class="step-num">4</span><span>Shortest distance from the new circle to the x-axis = 6 − 5 = 1 unit; to the y-axis = 2 − 5 &lt; 0, so it cuts the y-axis.</span></div></div><div class="example-box"><div class="example-box-title">✏️ Example 2: do two circles meet?</div><div class="example-step"><span class="step-num">1</span><span>Circle A: centre (2; −3), r = 5. Circle B: (x − 8)² + (y + 3)² = 9, centre (8; −3), r = 3.</span></div><div class="example-step"><span class="step-num">2</span><span>Distance between centres d = 6. r₁ + r₂ = 8 and r₁ − r₂ = 2. Since 2 &lt; 6 &lt; 8, the circles cut each other in two points.</span></div></div><div class="tip-box"><span class="tip-icon">💡</span><span>Always sketch: mark the centre, draw the radius towards the axis or point, and the shortest distance is what is left over along that line.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "(x − 3)² + (y − 7)² = 16. Find the shortest distance from the circle to the x-axis.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":240,\"view\":[-2.4,-2,8.6,12],\"axes\":{\"o\":false},\"pts\":{\"C\":[3,7]},\"circ\":[[\"C\",4]],\"lab\":{\"C\":\"e\"},\"dots\":[\"C\"]}'></div>", "answer": "3", "topic": "Shortest distances & translated circles"},
        {"type": "mc", "text": "For (x − 3)² + (y − 7)² = 16, the circle and the y-axis:", "options": ["cut in two points", "touch", "do not meet", "cannot be decided"], "answer": 0, "topic": "Shortest distances & translated circles"},
        {"type": "mc", "text": "x² + y² = 25 is translated 3 units right and 8 units up. The new centre is:", "options": ["(3; 8)", "(−3; 8)", "(8; 3)", "(3; −8)"], "answer": 0, "topic": "Shortest distances & translated circles"},
        {"type": "input", "text": "After the translation in the previous question, find the shortest distance from the circle to the x-axis.", "answer": "3", "topic": "Shortest distances & translated circles"},
        {"type": "input", "text": "P(9; 12) and the circle x² + y² = 25. Find the shortest distance from P to the circle.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":230,\"view\":[-7,-7,13,15],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[9,12]},\"circ\":[[\"O\",5]],\"lab\":{\"O\":\"sw\",\"P\":\"e\"},\"dots\":[\"P\"]}'></div>", "answer": "10", "topic": "Shortest distances & translated circles"},
        {"type": "input", "text": "P(9; 12) and the circle x² + y² = 25. Find the longest distance from P to a point on the circle.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":230,\"view\":[-7,-7,13,15],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[9,12]},\"circ\":[[\"O\",5]],\"lab\":{\"O\":\"sw\",\"P\":\"e\"},\"dots\":[\"P\"]}'></div>", "answer": "20", "topic": "Shortest distances & translated circles"},
        {"type": "mc", "text": "For which values of k does (x − k)² + (y − 2)² = 9 touch the y-axis?", "options": ["k = ±3", "k = ±2", "k = ±9", "k = 0"], "answer": 0, "topic": "Shortest distances & translated circles"},
        {"type": "mc", "text": "Two circles have radii 4 and 6, and their centres are 10 units apart. The circles:", "options": ["touch externally", "cut in two points", "do not meet", "touch internally"], "answer": 0, "topic": "Shortest distances & translated circles"},
        {"type": "input", "text": "(x + 1)² + (y − 5)² = 4 is translated by (x; y) → (x + 4; y − 2). Find the shortest distance from the new circle to the x-axis.", "answer": "1", "topic": "Shortest distances & translated circles"}
      ]
    }
  ],
  workbook: {
    title: "Chapter 7 Workbook — Analytical Geometry",
    questions: [
      { number: 1, text: "Circle: x² + y² − 8x + 2y + 8 = 0", parts: [
        { label: "a", text: "Write in standard form by completing the square.", marks: 4 },
        { label: "b", text: "State the centre and radius.", marks: 2 },
        { label: "c", text: "Does point (6, −1) lie on, inside, or outside the circle?", marks: 2 }
      ]},
      { number: 2, text: "Circle with centre C(3, 1) passes through A(−1, 4).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":240,\"view\":[-3.6,-5.4,9.4,8.4],\"axes\":{\"o\":false},\"pts\":{\"C\":[3,1],\"A\":[-1,4],\"S\":[-3.4,0.8],\"T\":[2,8]},\"seg\":[[\"S\",\"T\",\"ac\"],[\"C\",\"A\",\"mu dash\"]],\"circ\":[[\"C\",5]],\"lab\":{\"C\":\"se\",\"A\":\"nw\"},\"nolab\":[\"S\",\"T\"],\"dots\":[\"C\",\"A\"]}'></div>", parts: [
        { label: "a", text: "Find the radius.", marks: 2 },
        { label: "b", text: "Write the equation of the circle.", marks: 2 },
        { label: "c", text: "Find the equation of the tangent to the circle at A.", marks: 4 }
      ]},
      { number: 3, text: "Line y = 2x + k is a tangent to the circle x² + y² = 5.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-4.2484,-4.2484,4.2484,4.2484],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"A\":[-3.634,-2.268],\"B\":[-0.366,4.268],\"C\":[0.366,-4.268],\"D\":[3.634,2.268]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",\"ac\"]],\"circ\":[[\"O\",2.236]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>", parts: [
        { label: "a", text: "Substitute the line into the circle equation.", marks: 2 },
        { label: "b", text: "Use Δ = 0 to find k.", marks: 3 },
        { label: "c", text: "Write both tangent equations.", marks: 1 }
      ]},
      { number: 4, text: "<strong>Exam-style question</strong> — A circle has equation x² + y² − 6x + 4y − 12 = 0. P(7; 1) and R(10; 6) are points.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":240,\"view\":[-3.6,-8.4,12,8.4],\"axes\":{\"o\":false},\"pts\":{\"C\":[3,-2],\"P\":[7,1],\"R\":[10,6]},\"circ\":[[\"C\",5]],\"lab\":{\"P\":\"e\",\"R\":\"n\"},\"nolab\":[\"C\"],\"dots\":[\"P\",\"R\"]}'></div>", parts: [
        { label: "a", text: "Find the centre and radius of the circle.", marks: 3 },
        { label: "b", text: "Show that P lies on the circle.", marks: 1 },
        { label: "c", text: "Determine the equation of the tangent to the circle at P.", marks: 4 },
        { label: "d", text: "Find the coordinates of the point where this tangent cuts the x-axis.", marks: 2 },
        { label: "e", text: "Calculate the length of a tangent drawn from R to the circle.", marks: 3 }
      ]}
    ],
    answers: {
      1: { a: "(x−4)²−16+(y+1)²−1+8=0→(x−4)²+(y+1)²=9", b: "Centre (4,−1); r=3", c: "(6−4)²+(−1+1)²=4<9→inside" },
      2: { a: "r=√[(−1−3)²+(4−1)²]=√(16+9)=5", b: "(x−3)²+(y−1)²=25", c: "m_CA=(4−1)/(−1−3)=−3/4; m_tan=4/3; y−4=(4/3)(x+1)→y=(4/3)x+16/3" },
      3: { a: "x²+(2x+k)²=5→5x²+4kx+k²−5=0", b: "Δ=16k²−20(k²−5)=0→−4k²+100=0→k²=25→k=±5", c: "y=2x+5 and y=2x−5" },
      4: { a: "(x − 3)² + (y + 2)² = 25: centre (3; −2), r = 5", b: "49 + 1 − 42 + 4 − 12 = 0 ✓", c: "m(radius) = (1 + 2)/(7 − 3) = ¾, so m(tangent) = −4/3; y − 1 = −4/3(x − 7) → y = −4/3x + 31/3", d: "0 = −4/3x + 31/3 → x = 7,75: (7,75; 0)", e: "CR² = (10 − 3)² + (6 + 2)² = 113; tangent length = √(113 − 25) = √88 = 9,38 units" }
    }
  }
});
