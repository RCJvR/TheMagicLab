// Math Magician — Grade 10, Chapter 8
// Analytical Geometry

MathMagician.registerChapter(8, {
  topics: [
    {
      id: 800,
      chapter: 8,
      name: "Distance & midpoint",
      fullName: "Distance between two points and midpoint of a line segment",
      lesson: {
        heading: "Distance formula and midpoint formula",
        sub: "Chapter 8 · Topic 1",
        body: `
          <p><strong>Analytical geometry</strong> combines algebra and geometry using the Cartesian plane.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Distance formula</div>
            <p>For points A(x₁; y₁) and B(x₂; y₂):<br>
            <span class="math">AB = √((x₂−x₁)² + (y₂−y₁)²)</span><br><br>
            This is the Pythagorean theorem applied to the Cartesian plane.</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Midpoint formula</div>
            <p>Midpoint M of segment AB:<br>
            <span class="math">M = ((x₁+x₂)/2 ; (y₁+y₂)/2)</span></p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":230,"view":[-1,-2,7,5],"grid":1,"axes":{"ticks":1},"pts":{"A":[1,3],"B":[5,-1],"M":[3,1],"K":[5,3]},"nolab":["K"],"dots":["A","B","M"],"seg":[["A","B","ac"],["A","K","or dash",null,"Δx = 4"],["K","B","or dash",null,"Δy = −4"]],"lab":{"A":"nw","B":"se","M":"sw"},"cap":"AB = √(4² + 4²) = √32; M(3 ; 1) is halfway in x and in y"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>A(1; 3) and B(5; −1).<br>
            Distance: <span class="math">AB = √((5−1)² + (−1−3)²) = √(16+16) = √32 = 4√2</span><br>
            Midpoint: <span class="math">M = ((1+5)/2 ; (3+(−1))/2) = (3; 1)</span></p>
          </div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Distance & Midpoint Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two points A(x₁ ; y₁) and B(x₂ ; y₂) — get distance, midpoint, and step-by-step working.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x₁</div><input id="g10c8x1" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y₁</div><input id="g10c8y1" type="number" value="3" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div style="padding-bottom:9px;color:rgba(221,225,240,0.62);">→</div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x₂</div><input id="g10c8x2" type="number" value="5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y₂</div><input id="g10c8y2" type="number" value="-1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c8Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g10c8Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function fmt(n){return Number.isInteger(n)?''+n:parseFloat(n.toFixed(4))+'';}
              function simpleSurd(n){let k=1;for(let i=2;i*i<=n;i++){if(n%(i*i)===0){k=i*Math.sqrt(n/(i*i));break;}}return k===1?'√'+n:Math.round(Math.sqrt(n)*1000)/1000;}
              function run(){
                const x1=parseFloat(document.getElementById('g10c8x1').value),y1=parseFloat(document.getElementById('g10c8y1').value);
                const x2=parseFloat(document.getElementById('g10c8x2').value),y2=parseFloat(document.getElementById('g10c8y2').value);
                const out=document.getElementById('g10c8Out');
                if([x1,y1,x2,y2].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter valid coordinates.</span>';return;}
                const dx=x2-x1,dy=y2-y1;
                const d2=dx*dx+dy*dy;
                const d=Math.sqrt(d2);
                const mx=(x1+x2)/2,my=(y1+y2)/2;
                const nice=Math.abs(d-Math.round(d))<0.0001;
                let distStr=nice?Math.round(d)+'':d.toFixed(4);
                // Check for nice surd: if d²= k²*m then d=k√m
                let surdStr='';
                for(let k=2;k*k<=d2;k++){if(d2%(k*k)===0){const m=d2/(k*k);surdStr=(k===1?'':''+k)+'√'+m;break;}}
                let html='<span style="color:rgba(221,225,240,0.62);">A('+x1+' ; '+y1+'), B('+x2+' ; '+y2+')</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Δx = '+x2+'−('+x1+') = '+dx+', Δy = '+y2+'−('+y1+') = '+dy+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Distance = √('+dx+'² + '+dy+'²) = √'+d2+'</span><br>';
                html+='<span style="color:#6ee7b7;">AB = '+(surdStr&&!nice?surdStr+' ≈ '+d.toFixed(4):distStr)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Midpoint M = (('+x1+'+'+x2+')/2 ; ('+y1+'+'+y2+')/2)</span><br>';
                html+='<span style="color:#6ee7b7;">M = ('+fmt(mx)+' ; '+fmt(my)+')</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c8Btn').addEventListener('click',run);
              ['g10c8x1','g10c8y1','g10c8x2','g10c8y2'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Both formulas use the same two differences Δx and Δy. Distance uses the Pythagorean theorem (Δx² + Δy²); midpoint averages them ((x₁+x₂)/2).</span></div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);margin-top:12px;">
            <div class="def-box-title" style="color:#a5b4fc;">📈 Coordinate Plane — Distance & Midpoint Visualiser</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two points to see A, B, the segment, the midpoint M, and the right-angle distance triangle on the plane.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;">x₁</div><input id="g10c8vx1" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;">y₁</div><input id="g10c8vy1" type="number" value="3" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div style="padding-bottom:8px;color:rgba(221,225,240,0.62);">→</div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;">x₂</div><input id="g10c8vx2" type="number" value="5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;">y₂</div><input id="g10c8vy2" type="number" value="-1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <button id="g10c8vBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:6px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;align-self:flex-end;">Plot</button>
            </div>
            <canvas id="g10c8gcv" style="width:100%;max-width:520px;display:block;border-radius:8px;background:rgba(15,10,40,0.88);border:1px solid rgba(99,102,241,0.22);"></canvas>
            <script>
            (function(){
              const cv=document.getElementById('g10c8gcv');
              const DPR=Math.min(window.devicePixelRatio||1,2);
              const W=520,H=320;
              cv.width=W*DPR;cv.height=H*DPR;
              const ctx=cv.getContext('2d');
              ctx.scale(DPR,DPR);
              const fmt=n=>(Math.round(n*100)/100)+'';

              function draw(){
                const x1=parseFloat(document.getElementById('g10c8vx1').value);
                const y1=parseFloat(document.getElementById('g10c8vy1').value);
                const x2=parseFloat(document.getElementById('g10c8vx2').value);
                const y2=parseFloat(document.getElementById('g10c8vy2').value);
                if([x1,y1,x2,y2].some(isNaN))return;
                const mx=(x1+x2)/2,my=(y1+y2)/2;
                const pad=2.5;
                let xMn=Math.min(x1,x2,0)-pad,xMx=Math.max(x1,x2,0)+pad;
                let yMn=Math.min(y1,y2,0)-pad,yMx=Math.max(y1,y2,0)+pad;
                // enforce aspect ratio
                const xSp=xMx-xMn,ySp=yMx-yMn,asp=W/H;
                if(xSp/ySp>asp){const c=(yMx+yMn)/2;yMn=c-xSp/asp/2;yMx=c+xSp/asp/2;}
                else{const c=(xMx+xMn)/2;xMn=c-ySp*asp/2;xMx=c+ySp*asp/2;}
                const px=x=>(x-xMn)/(xMx-xMn)*W;
                const py=y=>H-(y-yMn)/(yMx-yMn)*H;

                ctx.clearRect(0,0,W,H);
                // grid
                const step=Math.max(1,Math.ceil((xMx-xMn)/10));
                for(let x=Math.ceil(xMn/step)*step;x<=xMx;x+=step){
                  ctx.strokeStyle=x===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                  ctx.lineWidth=x===0?1.5:1;
                  ctx.beginPath();ctx.moveTo(px(x),0);ctx.lineTo(px(x),H);ctx.stroke();
                }
                for(let y=Math.ceil(yMn/step)*step;y<=yMx;y+=step){
                  ctx.strokeStyle=y===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                  ctx.lineWidth=y===0?1.5:1;
                  ctx.beginPath();ctx.moveTo(0,py(y));ctx.lineTo(W,py(y));ctx.stroke();
                }
                // axis labels
                ctx.fillStyle='rgba(165,180,252,0.50)';ctx.font='10px monospace';
                const ay0=Math.max(12,Math.min(py(0)+13,H-4));
                const ax0=Math.max(18,Math.min(px(0)-4,W-18));
                ctx.textAlign='center';
                for(let x=Math.ceil(xMn/step)*step;x<=xMx;x+=step){if(x!==0)ctx.fillText(x,px(x),ay0);}
                ctx.textAlign='right';
                for(let y=Math.ceil(yMn/step)*step;y<=yMx;y+=step){if(y!==0)ctx.fillText(y,ax0,py(y)+4);}

                // right-angle triangle (dashed)
                ctx.save();ctx.strokeStyle='rgba(99,102,241,0.35)';ctx.lineWidth=1;ctx.setLineDash([4,3]);
                ctx.beginPath();ctx.moveTo(px(x1),py(y1));ctx.lineTo(px(x2),py(y1));ctx.lineTo(px(x2),py(y2));ctx.stroke();
                ctx.restore();
                // right-angle mark
                const rs=8,rx=px(x2),ry=py(y1);
                const sx=x2>x1?-1:1,sy=y2>y1?1:-1;
                ctx.strokeStyle='rgba(99,102,241,0.40)';ctx.lineWidth=1;
                ctx.beginPath();ctx.moveTo(rx+sx*rs,ry);ctx.lineTo(rx+sx*rs,ry+sy*rs);ctx.lineTo(rx,ry+sy*rs);ctx.stroke();

                // Δx and Δy labels
                ctx.fillStyle='rgba(165,180,252,0.55)';ctx.font='bold 10px monospace';
                ctx.textAlign='center';ctx.fillText('Δx='+(x2-x1),px((x1+x2)/2),py(y1)+(y2>y1?14:-5));
                ctx.textAlign=x2>x1?'left':'right';
                const xOff=x2>x1?-28:4;
                ctx.fillText('Δy='+(y2-y1),px(x2)+xOff,py((y1+y2)/2)+4);

                // segment AB
                ctx.strokeStyle='#6ee7b7';ctx.lineWidth=2.5;
                ctx.beginPath();ctx.moveTo(px(x1),py(y1));ctx.lineTo(px(x2),py(y2));ctx.stroke();

                // distance label on segment
                const d=Math.sqrt((x2-x1)**2+(y2-y1)**2);
                const ang=Math.atan2(py(y2)-py(y1),px(x2)-px(x1));
                const smx=(px(x1)+px(x2))/2,smy=(py(y1)+py(y2))/2;
                ctx.save();ctx.translate(smx,smy);ctx.rotate(ang);
                ctx.fillStyle='#6ee7b7';ctx.font='bold 10px monospace';ctx.textAlign='center';
                ctx.fillText('AB ≈ '+fmt(d),0,-9);ctx.restore();

                // midpoint M
                ctx.fillStyle='#fcd34d';ctx.beginPath();ctx.arc(px(mx),py(my),5.5,0,Math.PI*2);ctx.fill();
                ctx.strokeStyle='rgba(8,4,24,0.9)';ctx.lineWidth=1.2;ctx.stroke();
                ctx.fillStyle='#fcd34d';ctx.font='bold 11px monospace';ctx.textAlign='left';
                ctx.fillText('M('+fmt(mx)+', '+fmt(my)+')',px(mx)+8,py(my)-8);

                // points A, B
                [[x1,y1,'A','#a5b4fc'],[x2,y2,'B','#fca5a5']].forEach(([x,y,l,c])=>{
                  ctx.fillStyle=c;ctx.beginPath();ctx.arc(px(x),py(y),6,0,Math.PI*2);ctx.fill();
                  ctx.strokeStyle='rgba(8,4,24,0.9)';ctx.lineWidth=1.2;ctx.stroke();
                  ctx.fillStyle=c;ctx.font='bold 11px monospace';ctx.textAlign='left';
                  ctx.fillText(l+'('+x+', '+y+')',px(x)+9,py(y)-9);
                });
              }

              document.getElementById('g10c8vBtn').addEventListener('click',draw);
              ['g10c8vx1','g10c8vy1','g10c8vx2','g10c8vy2'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')draw();}));
              draw();
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: A(−2; 3) and B(4; −5)</div><div class="example-step"><span class="step-num">1</span><span>AB = √((4 + 2)² + (−5 − 3)²) = √(36 + 64) = 10 units.</span></div><div class="example-step"><span class="step-num">2</span><span>Midpoint M = ((−2 + 4)/2; (3 − 5)/2) = (1; −1).</span></div><div class="example-step"><span class="step-num">3</span><span>Working backwards: if M(1; −1) is the midpoint and A(−2; 3) one end, then B = (2 × 1 − (−2); 2 × (−1) − 3) = (4; −5) ✓.</span></div><div class="example-step"><span class="step-num">4</span><span>A circle with diameter AB would have radius 5 and centre (1; −1).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Square the differences before adding: (−5 − 3)² = 64, not −64.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Distance between (−1; 2) and (3; 5):",
          options: ["5", "√7", "7", "√50"],
          answer: 0,
          topic: "Distance & midpoint"
        },
        {
          type: "mc",
          text: "Midpoint of (−4; 6) and (2; −2):",
          options: ["(−1; 2)", "(−2; 4)", "(−2; 2)", "(1; 2)"],
          answer: 0,
          topic: "Distance & midpoint"
        },
        {
          type: "input",
          text: "A(0; 0) and B(3; 4). Find AB.",
          answer: "5",
          topic: "Distance & midpoint"
        },
        {
          type: "mc",
          text: "M(2; −1) is the midpoint of A(−1; 3) and B. Find B.",
          options: ["(5; −5)", "(3; −4)", "(1; −5)", "(5; 1)"],
          answer: 0,
          topic: "Distance & midpoint"
        },
        {
          type: "mc",
          text: "Which formula gives the midpoint y-coordinate?",
          options: ["y₂ − y₁", "(y₁ + y₂)/2", "√(y₂ − y₁)", "y₁ · y₂"],
          answer: 1,
          topic: "Distance & midpoint"
        },
        {
          type: "input",
          text: "The midpoint of AB is M(3; −2). If A is (7; 1), find B, then calculate the distance MB.",
          answer: "5",
          topic: "Distance & midpoint"
        },
        { type: "input", text: "AB is a diameter of a circle, with A(−2 ; 1) and B(4 ; 9). Find the radius of the circle.", answer: "5", topic: "Distance & midpoint" }
      ]
    },
    {
      id: 801,
      chapter: 8,
      name: "Gradient of a line",
      fullName: "Gradient, parallel lines, and perpendicular lines",
      lesson: {
        heading: "Gradient, parallel, and perpendicular lines",
        sub: "Chapter 8 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Gradient formula</div>
            <p>For points A(x₁; y₁) and B(x₂; y₂):<br>
            <span class="math">m = (y₂−y₁)/(x₂−x₁)</span><br><br>
            Gradient measures steepness. Positive → rising left to right. Negative → falling.<br>
            Horizontal line: <span class="math">m = 0</span>. Vertical line: gradient undefined.</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Parallel and perpendicular lines</div>
            <p>
              <strong>Parallel lines:</strong> same gradient → <span class="math">m₁ = m₂</span><br>
              <strong>Perpendicular lines:</strong> gradients multiply to −1 → <span class="math">m₁ × m₂ = −1</span><br>
              i.e. <span class="math">m₂ = −1/m₁</span> (negative reciprocal)
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":260,"view":[-4,-4,4,5],"grid":1,"axes":{"ticks":1},"fn":[{"f":"2*x+1","c":"ac","lab":[0.9,4.2,"y = 2x + 1"]},{"f":"2*x-3","c":"ac","lab":[1.2,-2.6,"y = 2x − 3"]},{"f":"-x/2+2","c":"hl","lab":[-3.9,4.2,"y = −x/2 + 2"]}],"cap":"Parallel: equal gradients (2 and 2). Perpendicular: 2 × (−½) = −1"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>Line through A(1; 2) and B(4; 8):<br>
            <span class="math">m = (8−2)/(4−1) = 6/3 = 2</span><br><br>
            A line parallel to AB also has m = 2.<br>
            A line perpendicular to AB has m = −½.</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Equation of a line through two points</div>
            <p>Use point-slope form: <span class="math">y − y₁ = m(x − x₁)</span><br>
            Then rearrange to <span class="math">y = mx + c</span>.</p>
          </div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Gradient & Line Equation Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two points — get gradient, line equation, and parallel/perpendicular gradients.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x₁</div><input id="g10c8gx1" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y₁</div><input id="g10c8gy1" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div style="padding-bottom:9px;color:rgba(221,225,240,0.62);">→</div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x₂</div><input id="g10c8gx2" type="number" value="4" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y₂</div><input id="g10c8gy2" type="number" value="8" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c8gBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g10c8gOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gcd(a,b){a=Math.abs(a);b=Math.abs(b);return b===0?a:gcd(b,a%b);}
              function frac(n,d){if(d===0)return'undefined';const g=gcd(Math.abs(n),Math.abs(d));let nn=n/g,dd=d/g;if(dd<0){nn=-nn;dd=-dd;}return dd===1?''+nn:nn+'/'+dd;}
              function fmt(n){return Number.isInteger(n)?''+n:parseFloat(n.toFixed(4))+'';}
              function run(){
                const x1=parseFloat(document.getElementById('g10c8gx1').value),y1=parseFloat(document.getElementById('g10c8gy1').value);
                const x2=parseFloat(document.getElementById('g10c8gx2').value),y2=parseFloat(document.getElementById('g10c8gy2').value);
                const out=document.getElementById('g10c8gOut');
                if([x1,y1,x2,y2].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter valid coordinates.</span>';return;}
                if(x1===x2){
                  out.innerHTML='<span style="color:#fca5a5;">Vertical line — gradient undefined.</span><br><span style="color:#fcd34d;">Equation: x = '+x1+'</span>';
                  return;
                }
                const dy=y2-y1,dx=x2-x1;
                const mFrac=frac(dy,dx);
                const m=dy/dx;
                const c=y1-m*x1;
                const mPerp=frac(-dx,dy);
                let html='<span style="color:rgba(221,225,240,0.62);">Gradient m = ('+y2+'−'+y1+')/('+x2+'−'+x1+') = '+dy+'/'+dx+' = </span><span style="color:#fcd34d;">'+mFrac+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">y-intercept c = y₁ − m·x₁ = '+y1+'−('+mFrac+')×'+x1+' = '+fmt(c)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Line: y = '+mFrac+'x '+(c>=0?'+ '+fmt(c):'− '+fmt(Math.abs(c)))+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Parallel lines have gradient: </span><span style="color:#fcd34d;">m = '+mFrac+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Perpendicular gradient: </span><span style="color:#fcd34d;">m⊥ = '+mPerp+(dy===0?' (vertical)':'')+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c8gBtn').addEventListener('click',run);
              ['g10c8gx1','g10c8gy1','g10c8gx2','g10c8gy2'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Perpendicular gradients are negative reciprocals: if m = 2, then m⊥ = −½. The product is always −1: <span class="math">m × m⊥ = −1</span>.</span></div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);margin-top:12px;">
            <div class="def-box-title" style="color:#a5b4fc;">📈 Line Grapher — Gradient · Parallel · Perpendicular</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two points to plot the line through A and B — optionally add a parallel and perpendicular line.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;">x₁</div><input id="g10c8gvx1" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;">y₁</div><input id="g10c8gvy1" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div style="padding-bottom:8px;color:rgba(221,225,240,0.62);">→</div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;">x₂</div><input id="g10c8gvx2" type="number" value="4" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;">y₂</div><input id="g10c8gvy2" type="number" value="8" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <button id="g10c8gvBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:6px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;align-self:flex-end;">Plot</button>
            </div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:10px;font-size:13px;">
              <label style="display:flex;align-items:center;gap:5px;cursor:pointer;color:rgba(221,225,240,0.70);"><input type="checkbox" id="g10c8gvParallel" style="accent-color:#a5b4fc;"> <span style="color:#a5b4fc;">Show parallel line (through origin)</span></label>
              <label style="display:flex;align-items:center;gap:5px;cursor:pointer;color:rgba(221,225,240,0.70);"><input type="checkbox" id="g10c8gvPerp"> <span style="color:#fcd34d;">Show perpendicular line (through A)</span></label>
            </div>
            <canvas id="g10c8gcv2" style="width:100%;max-width:520px;display:block;border-radius:8px;background:rgba(15,10,40,0.88);border:1px solid rgba(99,102,241,0.22);"></canvas>
            <script>
            (function(){
              const cv=document.getElementById('g10c8gcv2');
              const DPR=Math.min(window.devicePixelRatio||1,2);
              const W=520,H=320;
              cv.width=W*DPR;cv.height=H*DPR;
              const ctx=cv.getContext('2d');
              ctx.scale(DPR,DPR);
              const fmt=n=>{const r=Math.round(n*100)/100;return r+'';}

              function draw(){
                const x1=parseFloat(document.getElementById('g10c8gvx1').value);
                const y1=parseFloat(document.getElementById('g10c8gvy1').value);
                const x2=parseFloat(document.getElementById('g10c8gvx2').value);
                const y2=parseFloat(document.getElementById('g10c8gvy2').value);
                if([x1,y1,x2,y2].some(isNaN))return;
                const showParallel=document.getElementById('g10c8gvParallel').checked;
                const showPerp=document.getElementById('g10c8gvPerp').checked;

                const xMn=-10,xMx=10,yMn=-10,yMx=10;
                const px=x=>(x-xMn)/(xMx-xMn)*W;
                const py=y=>H-(y-yMn)/(yMx-yMn)*H;

                ctx.clearRect(0,0,W,H);
                // grid
                for(let x=-10;x<=10;x++){
                  ctx.strokeStyle=x===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                  ctx.lineWidth=x===0?1.5:1;
                  ctx.beginPath();ctx.moveTo(px(x),0);ctx.lineTo(px(x),H);ctx.stroke();
                }
                for(let y=-10;y<=10;y++){
                  ctx.strokeStyle=y===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                  ctx.lineWidth=y===0?1.5:1;
                  ctx.beginPath();ctx.moveTo(0,py(y));ctx.lineTo(W,py(y));ctx.stroke();
                }
                ctx.fillStyle='rgba(165,180,252,0.50)';ctx.font='10px monospace';
                const ay0=Math.max(12,Math.min(py(0)+13,H-4));
                const ax0=Math.max(18,Math.min(px(0)-4,W-18));
                ctx.textAlign='center';
                for(let x=-9;x<=9;x+=2){if(x!==0)ctx.fillText(x,px(x),ay0);}
                ctx.textAlign='right';
                for(let y=-8;y<=8;y+=2){if(y!==0)ctx.fillText(y,ax0,py(y)+4);}

                function lineFn(m,b){ return x=>m*x+b; }

                if(x1===x2){
                  // vertical line
                  ctx.strokeStyle='#6ee7b7';ctx.lineWidth=2.5;
                  ctx.beginPath();ctx.moveTo(px(x1),0);ctx.lineTo(px(x1),H);ctx.stroke();
                  ctx.fillStyle='#6ee7b7';ctx.font='bold 11px monospace';ctx.textAlign='left';
                  ctx.fillText('x = '+x1,px(x1)+6,20);
                } else {
                  const m=(y2-y1)/(x2-x1);
                  const c=y1-m*x1;
                  const mPerp=-1/m;
                  const cPerp=y1-mPerp*x1;

                  function plotLine(fn,color,label,lx,lxDir){
                    ctx.strokeStyle=color;ctx.lineWidth=2.5;
                    ctx.beginPath();let on=false;
                    for(let i=0;i<=W*2;i++){
                      const x=xMn+(i/(W*2))*(xMx-xMn);
                      const y=fn(x);
                      if(!isFinite(y)||y<yMn-5||y>yMx+5){on=false;continue;}
                      if(!on){ctx.moveTo(px(x),py(y));on=true;}else ctx.lineTo(px(x),py(y));
                    }
                    ctx.stroke();
                    if(label){
                      const ly=fn(lx);
                      if(ly>yMn&&ly<yMx){
                        ctx.fillStyle=color;ctx.font='bold 10px monospace';
                        ctx.textAlign=lxDir||'left';
                        ctx.fillText(label,px(lx)+(lxDir==='right'?-4:4),py(ly)-8);
                      }
                    }
                  }

                  const mStr=fmt(m),cStr=c>=0?'+ '+fmt(c):'− '+fmt(Math.abs(c));
                  plotLine(lineFn(m,c),'#6ee7b7','y='+mStr+'x '+cStr,x2+1);

                  // gradient triangle
                  const tx=2,ty=m*tx+c;
                  if(tx>=xMn&&tx<=xMx&&ty>=yMn&&ty<=yMx){
                    ctx.save();ctx.strokeStyle='rgba(110,231,183,0.40)';ctx.lineWidth=1;ctx.setLineDash([3,3]);
                    ctx.beginPath();ctx.moveTo(px(tx),py(ty));ctx.lineTo(px(tx+1),py(ty));ctx.lineTo(px(tx+1),py(ty+m));ctx.stroke();
                    ctx.restore();
                    ctx.fillStyle='rgba(110,231,183,0.60)';ctx.font='bold 10px monospace';ctx.textAlign='center';
                    ctx.fillText('m='+mStr,px(tx+0.5),py(ty)+(m>0?14:-5));
                  }

                  if(showParallel){
                    plotLine(lineFn(m,0),'rgba(165,180,252,0.70)','parallel (c=0)',xMx-2,'right');
                  }
                  if(showPerp&&Math.abs(m)>0.001){
                    plotLine(lineFn(mPerp,cPerp),'rgba(252,211,77,0.80)','m⊥='+fmt(mPerp),x1+1);
                  }

                  // intercepts
                  function dot(x,y,color){
                    if(x<xMn||x>xMx||y<yMn||y>yMx)return;
                    ctx.fillStyle=color;ctx.beginPath();ctx.arc(px(x),py(y),5,0,Math.PI*2);ctx.fill();
                    ctx.strokeStyle='rgba(8,4,24,0.9)';ctx.lineWidth=1.2;ctx.stroke();
                  }
                  dot(0,c,'#6ee7b7');
                  if(Math.abs(m)>0.001){dot(-c/m,0,'#6ee7b7');}
                  [[x1,y1,'A','#a5b4fc'],[x2,y2,'B','#fca5a5']].forEach(([x,y,l,cl])=>{
                    ctx.fillStyle=cl;ctx.beginPath();ctx.arc(px(x),py(y),6,0,Math.PI*2);ctx.fill();
                    ctx.strokeStyle='rgba(8,4,24,0.9)';ctx.lineWidth=1.2;ctx.stroke();
                    ctx.fillStyle=cl;ctx.font='bold 11px monospace';ctx.textAlign='left';
                    ctx.fillText(l+'('+x+','+y+')',px(x)+8,py(y)-8);
                  });
                }
              }

              document.getElementById('g10c8gvBtn').addEventListener('click',draw);
              document.getElementById('g10c8gvParallel').addEventListener('change',draw);
              document.getElementById('g10c8gvPerp').addEventListener('change',draw);
              ['g10c8gvx1','g10c8gvy1','g10c8gvx2','g10c8gvy2'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')draw();}));
              draw();
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Show that P(−1; 3), Q(2; −3) and R(5; −9) are collinear</div><div class="example-step"><span class="step-num">1</span><span>m(PQ) = (−3 − 3)/(2 + 1) = −6/3 = −2.</span></div><div class="example-step"><span class="step-num">2</span><span>m(QR) = (−9 + 3)/(5 − 2) = −6/3 = −2.</span></div><div class="example-step"><span class="step-num">3</span><span>The gradients are equal and Q is a common point, so P, Q and R lie on one straight line.</span></div><div class="example-step"><span class="step-num">4</span><span>Equation: y − 3 = −2(x + 1) → y = −2x + 1.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Subtract in the same order in the numerator and denominator: (y₂ − y₁)/(x₂ − x₁).</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Gradient of the line through (2; 1) and (6; 9):",
          options: ["2", "½", "4", "8"],
          answer: 0,
          topic: "Gradient of a line"
        },
        {
          type: "mc",
          text: "A line has gradient 3. A perpendicular line has gradient:",
          options: ["3", "−3", "−⅓", "⅓"],
          answer: 2,
          topic: "Gradient of a line"
        },
        {
          type: "input",
          text: "Find the gradient of the line through (−1; 4) and (3; −4).",
          answer: "-2",
          altAnswers: ["−2"],
          topic: "Gradient of a line"
        },
        {
          type: "mc",
          text: "The equation of the line through (0; 3) with gradient −2 is:",
          options: ["y = −2x", "y = −2x + 3", "y = 2x + 3", "y = 3x − 2"],
          answer: 1,
          topic: "Gradient of a line"
        },
        {
          type: "mc",
          text: "Lines y = 3x − 1 and y = 3x + 5 are:",
          options: ["Perpendicular", "Parallel", "The same line", "Intersecting at right angles"],
          answer: 1,
          topic: "Gradient of a line"
        },
        {
          type: "input",
          text: "Line AB has gradient 2/3 and passes through A(3; 1). Line CD is perpendicular to AB and passes through C(0; 5). Find the y-coordinate of the point where CD crosses the line x = 6.",
          answer: "-4",
          altAnswers: ["−4"],
          topic: "Gradient of a line"
        }
      ]
    },
    {
      id: 802,
      chapter: 8,
      name: "Equation of a line",
      fullName: "Finding and using the equation of a straight line",
      lesson: {
        heading: "The equation of a straight line",
        sub: "Chapter 8 · Topic 3",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Forms of a straight line equation</div>
            <p>
              <strong>Gradient–intercept form:</strong> <span class="math">y = mx + c</span>, where m = gradient, c = y-intercept<br>
              <strong>Point–gradient form:</strong> <span class="math">y − y₁ = m(x − x₁)</span> — useful when you know one point and the gradient
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Finding the equation of a line</div>
            <p>
              1. Find the gradient m (from two points, or from a parallel/perpendicular condition).<br>
              2. Substitute a known point (x₁; y₁) and m into <span class="math">y − y₁ = m(x − x₁)</span>.<br>
              3. Rearrange into <span class="math">y = mx + c</span> form.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Equation through two points</div>
            <p>Find the equation of the line through A(−2; 1) and B(4; 13).<br>
            <span class="math">m = (13−1)/(4−(−2)) = 12/6 = 2</span><br>
            Using A: <span class="math">y − 1 = 2(x − (−2)) = 2x + 4</span><br>
            <span class="math">y = 2x + 5</span></p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Using a parallel condition</div>
            <p>Find the equation of the line through (3; −2) that is parallel to y = 4x − 1.<br>
            Parallel → same gradient: m = 4<br>
            <span class="math">y − (−2) = 4(x − 3) → y = 4x − 14</span></p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A line through the point where two other lines cross</div><div class="example-step"><span class="step-num">1</span><span>Find the line through the point where y = x + 1 and y = −2x + 10 cross, parallel to y = 2x − 5.</span></div><div class="example-step"><span class="step-num">2</span><span>At the crossing point the y-values are equal: x + 1 = −2x + 10, so 3x = 9, x = 3 and y = 4.</span></div><div class="example-step"><span class="step-num">3</span><span>Parallel lines have equal gradients, so m = 2: y − 4 = 2(x − 3), and y = 2x − 2.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: The perpendicular bisector of A(−3; 1) and B(5; 5)</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":230,"view":[-4.5,-2,6.5,7.5],"axes":{"ticks":2},"pts":{"A":[-3,1],"B":[5,5],"M":[1,3]},"dots":true,"seg":[["A","B","ac"],[[-0.6,6.2],[3.2,-1.4],"hl"]],"tick":[["A","M",1],["M","B",1]],"ra":[["B","M",[-0.6,6.2]]],"lab":{"A":"w","B":"e","M":"sw"}}'></div><div class="example-step"><span class="step-num">1</span><span>It goes through the midpoint of AB at 90°. Midpoint: M = ((−3 + 5)/2; (1 + 5)/2) = (1; 3).</span></div><div class="example-step"><span class="step-num">2</span><span>Gradient of AB = (5 − 1)/(5 + 3) = ½, so the perpendicular gradient is −2.</span></div><div class="example-step"><span class="step-num">3</span><span>y − 3 = −2(x − 1), so y = −2x + 5.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Equation of a Line Builder</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter one point and either a second point or a gradient — build the equation step by step.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x₁</div><input id="g10c8ex1" type="number" value="-2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y₁</div><input id="g10c8ey1" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Mode</div>
                <select id="g10c8emode" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="point">Second point</option>
                  <option value="grad">Gradient</option>
                </select>
              </div>
              <div id="g10c8emodeInputs"></div>
              <button id="g10c8eBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Build equation</button>
            </div>
            <div id="g10c8eOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function fmt(n){return Number.isInteger(n)?''+n:parseFloat(n.toFixed(4))+'';}
              function inputsHTML(){
                const m=document.getElementById('g10c8emode').value;
                if(m==='point'){
                  return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x₂</div><input id="g10c8ex2" type="number" value="4" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:monospace;text-align:center;"></div>'
                    +'<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y₂</div><input id="g10c8ey2" type="number" value="13" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:monospace;text-align:center;"></div>';
                }
                return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Gradient m</div><input id="g10c8egm" type="number" value="2" step="0.1" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:monospace;text-align:center;"></div>';
              }
              function buildInputs(){
                document.getElementById('g10c8emodeInputs').innerHTML=inputsHTML();
                ['g10c8ex2','g10c8ey2','g10c8egm'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')run();});});
              }
              function run(){
                const x1=parseFloat(document.getElementById('g10c8ex1').value),y1=parseFloat(document.getElementById('g10c8ey1').value);
                const mode=document.getElementById('g10c8emode').value;
                const out=document.getElementById('g10c8eOut');
                let m;
                if(mode==='point'){
                  const x2=parseFloat(document.getElementById('g10c8ex2').value),y2=parseFloat(document.getElementById('g10c8ey2').value);
                  if([x1,y1,x2,y2].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter valid coordinates.</span>';return;}
                  if(x2===x1){out.innerHTML='<span style="color:#fca5a5;">Vertical line — gradient undefined. Equation: x = '+x1+'</span>';return;}
                  m=(y2-y1)/(x2-x1);
                } else {
                  m=parseFloat(document.getElementById('g10c8egm').value);
                  if([x1,y1,m].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter valid values.</span>';return;}
                }
                const c=y1-m*x1;
                let html='';
                if(mode==='point'){
                  const x2=parseFloat(document.getElementById('g10c8ex2').value),y2=parseFloat(document.getElementById('g10c8ey2').value);
                  html+='<span style="color:rgba(221,225,240,0.62);">m = ('+y2+'−'+y1+')/('+x2+'−'+x1+') = </span><span style="color:#fcd34d;">'+fmt(m)+'</span><br>';
                }
                html+='<span style="color:rgba(221,225,240,0.62);">y − '+y1+' = '+fmt(m)+'(x − '+x1+')</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">c = y₁ − m·x₁ = '+y1+' − ('+fmt(m)+')×'+x1+' = </span><span style="color:#fcd34d;">'+fmt(c)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Equation: y = '+fmt(m)+'x '+(c>=0?'+ '+fmt(c):'− '+fmt(Math.abs(c)))+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c8emode').addEventListener('change',()=>{buildInputs();});
              document.getElementById('g10c8eBtn').addEventListener('click',run);
              document.getElementById('g10c8ex1').addEventListener('keydown',e=>{if(e.key==='Enter')run();});
              document.getElementById('g10c8ey1').addEventListener('keydown',e=>{if(e.key==='Enter')run();});
              buildInputs();
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Whenever a question mentions "parallel to" or "perpendicular to" a given line, that instantly gives you the gradient — you don't need a second point.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Find the lines through (2; −1) that are parallel and perpendicular to y = 3x − 4</div><div class="example-step"><span class="step-num">1</span><span>Parallel: m = 3. y + 1 = 3(x − 2) → y = 3x − 7.</span></div><div class="example-step"><span class="step-num">2</span><span>Perpendicular: m = −1/3. y + 1 = −⅓(x − 2) → y = −⅓x − ⅓.</span></div><div class="example-step"><span class="step-num">3</span><span>Check the point in the second line: −⅓(2) − ⅓ = −1 ✓.</span></div><div class="example-step"><span class="step-num">4</span><span>The two lines cross at (2; −1) at right angles.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Parallel lines have equal gradients; perpendicular lines have gradients whose product is −1.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "The equation of the line through (2; 5) with gradient 3 is:",
          options: ["y = 3x − 1", "y = 3x + 5", "y = 3x + 1", "y = 5x + 3"],
          answer: 0,
          topic: "Equation of a line"
        },
        {
          type: "input",
          text: "Find c if the line y = −2x + c passes through (3; 1).",
          answer: "7",
          topic: "Equation of a line"
        },
        {
          type: "mc",
          text: "Find the equation of the line through (0; −4) and (2; 0):",
          options: ["y = 2x − 4", "y = 2x + 4", "y = −2x − 4", "y = 4x − 4"],
          answer: 0,
          topic: "Equation of a line"
        },
        {
          type: "mc",
          text: "A line parallel to y = −3x + 2 passes through (1; 4). Its equation is:",
          options: ["y = −3x + 7", "y = 3x + 1", "y = −3x + 1", "y = −3x + 4"],
          answer: 0,
          topic: "Equation of a line"
        },
        {
          type: "input",
          text: "A line perpendicular to y = 2x − 1 passes through (4; 3). Find its gradient.",
          answer: "-0.5",
          altAnswers: ["-1/2", "−0.5", "-0,5"],
          topic: "Equation of a line"
        },
        {
          type: "mc",
          text: "Line AB passes through A(−1; −2) and has equation y = 3x + 1. Find the y-coordinate when x = 2.",
          options: ["7", "5", "4", "6"],
          answer: 0,
          topic: "Equation of a line"
        },
        {
          type: "input",
          text: "Find the equation of the line that passes through the point of intersection of y = 2x − 1 and y = −x + 5, and is parallel to y = 3x + 2. Give your answer in the form y = 3x + c (state c).",
          answer: "-3",
          altAnswers: ["−3"],
          topic: "Equation of a line"
        }
      ]
    },
    {
      id: 803,
      chapter: 8,
      name: "Analytical geometry of quadrilaterals",
      fullName: "Using distance, gradient and midpoint together to classify and prove properties of figures",
      lesson: {
        heading: "Classifying figures using analytical geometry",
        sub: "Chapter 8 · Topic 4",
        body: `
          <p>Combining the distance, gradient, and midpoint formulae lets us <strong>prove</strong> what type of figure a set of points forms — without drawing on grid paper.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Which formula answers which question?</div>
            <p>
              <strong>Distance formula</strong> → is a side/diagonal a certain length? Are two sides equal?<br>
              <strong>Gradient formula</strong> → are two sides parallel (equal m)? Perpendicular (m₁ × m₂ = −1)?<br>
              <strong>Midpoint formula</strong> → do the diagonals bisect each other?
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Checklist for classifying a quadrilateral</div>
            <p>
              • Both pairs of opposite sides parallel AND equal → <strong>parallelogram</strong><br>
              • Parallelogram + all sides equal → <strong>rhombus</strong><br>
              • Parallelogram + one right angle (adjacent sides perpendicular) → <strong>rectangle</strong><br>
              • Parallelogram + all sides equal + one right angle → <strong>square</strong><br>
              • Diagonals bisect each other → parallelogram (a shortcut check)
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>A(0; 0), B(4; 2), C(6; 6), D(2; 4).<br>
            <span class="math">m_AB = (2−0)/(4−0) = ½</span>, <span class="math">m_DC = (6−4)/(6−2) = ½</span> → AB ∥ DC<br>
            <span class="math">AB = √(16+4) = √20</span>, <span class="math">DC = √(16+4) = √20</span> → AB = DC<br>
            One pair of sides equal and parallel ⟹ ABCD is a parallelogram.<br>
            Check <span class="math">m_AD = (4−0)/(2−0) = 2</span>; since <span class="math">m_AB × m_AD = ½ × 2 = 1 ≠ −1</span>, adjacent sides are not perpendicular, so it's not a rectangle.</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":240,"h":240,"view":[-1,-1,7,7],"grid":1,"axes":{"ticks":1},"pts":{"A":[0,0],"B":[4,2],"C":[6,6],"D":[2,4]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B","ac"],["B","C","ac"],["C","D","ac"],["D","A","ac"]],"dots":true,"lab":{"A":"sw","B":"se","C":"ne","D":"nw"}}'></div>


          <div class="example-box"><div class="example-box-title">✏️ Example: Find the fourth vertex: A(−1; 2), B(3; 4) and C(5; 1) are three vertices of parallelogram ABCD</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":210,"view":[-2.5,-2,6.5,5.5],"axes":{"ticks":1},"pts":{"A":[-1,2],"B":[3,4],"C":[5,1],"D":[1,-1]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B"],["B","C"],["C","D","mu dash"],["D","A","mu dash"]],"dots":true,"lab":{"A":"w","B":"n","C":"e","D":"s"}}'></div><div class="example-step"><span class="step-num">1</span><span>The diagonals bisect each other, so AC and BD have the same midpoint.</span></div><div class="example-step"><span class="step-num">2</span><span>Midpoint of AC = ((−1 + 5)/2; (2 + 1)/2) = (2; 1,5).</span></div><div class="example-step"><span class="step-num">3</span><span>For D(x; y): (3 + x)/2 = 2 gives x = 1, and (4 + y)/2 = 1,5 gives y = −1. D is (1; −1).</span></div><div class="example-step"><span class="step-num">4</span><span>The order of the letters matters: in ABCD the diagonals are AC and BD.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Area of an isosceles triangle: A(−4; 1), B(6; 1) and AC = BC = 13</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"pts":{"A":[-4,1],"B":[6,1],"C":[1,13],"M":[1,1]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C","ln",null,"13"],["A","C","ln",null,"13"],["C","M","mu dash"]],"ra":[["B","M","C"]],"lab":{"A":"sw","B":"se","C":"n","M":"s"}}'></div><div class="example-step"><span class="step-num">1</span><span>AB is horizontal, so AB = 6 − (−4) = 10.</span></div><div class="example-step"><span class="step-num">2</span><span>The height from C meets AB in its midpoint, so half the base is 5. Height² = 13² − 5² = 144, and the height is 12.</span></div><div class="example-step"><span class="step-num">3</span><span>Area = ½ × 10 × 12 = 60 square units.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Quadrilateral Classifier</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter four vertices A, B, C, D (in order) — the tool checks side lengths, gradients, and classifies the shape.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">A (x,y)</div><input id="g10c8qA" type="text" value="0,0" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">B (x,y)</div><input id="g10c8qB" type="text" value="4,2" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">C (x,y)</div><input id="g10c8qC" type="text" value="6,6" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">D (x,y)</div><input id="g10c8qD" type="text" value="2,4" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;"></div>
              <button id="g10c8qBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Classify</button>
            </div>
            <div id="g10c8qOut" style="font-size:14px;line-height:2.0;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function parsePt(s){const p=s.split(',').map(v=>parseFloat(v.trim()));return p.length===2&&!p.some(isNaN)?p:null;}
              function dist(p,q){return Math.sqrt((q[0]-p[0])**2+(q[1]-p[1])**2);}
              function grad(p,q){return q[0]===p[0]?null:(q[1]-p[1])/(q[0]-p[0]);}
              function fmt(n){return n===null?'undefined':parseFloat(n.toFixed(4))+'';}
              function run(){
                const A=parsePt(document.getElementById('g10c8qA').value);
                const B=parsePt(document.getElementById('g10c8qB').value);
                const C=parsePt(document.getElementById('g10c8qC').value);
                const D=parsePt(document.getElementById('g10c8qD').value);
                const out=document.getElementById('g10c8qOut');
                if(!A||!B||!C||!D){out.innerHTML='<span style="color:#fca5a5;">Enter all four points as x,y (e.g. 4,2).</span>';return;}
                const AB=dist(A,B),BC=dist(B,C),CD=dist(C,D),DA=dist(D,A);
                const mAB=grad(A,B),mBC=grad(B,C),mCD=grad(C,D),mDA=grad(D,A);
                const near=(a,b)=>Math.abs(a-b)<0.001;
                const parAB_CD=(mAB===null&&mCD===null)||(mAB!==null&&mCD!==null&&near(mAB,mCD));
                const parBC_DA=(mBC===null&&mDA===null)||(mBC!==null&&mDA!==null&&near(mBC,mDA));
                const eqAB_CD=near(AB,CD), eqBC_DA=near(BC,DA);
                const perpAB_BC=(mAB!==null&&mBC!==null)&&near(mAB*mBC,-1);
                let shape='Quadrilateral (no special properties detected)';
                const isPara=(parAB_CD&&parBC_DA);
                if(isPara){
                  const allEqual=near(AB,BC)&&near(BC,CD)&&near(CD,DA);
                  if(allEqual&&perpAB_BC) shape='Square';
                  else if(allEqual) shape='Rhombus';
                  else if(perpAB_BC) shape='Rectangle';
                  else shape='Parallelogram';
                } else if((parAB_CD&&!parBC_DA)||(!parAB_CD&&parBC_DA)){
                  shape='Trapezium (one pair of parallel sides)';
                }
                let html='<span style="color:rgba(221,225,240,0.62);">AB = '+fmt(AB)+', BC = '+fmt(BC)+', CD = '+fmt(CD)+', DA = '+fmt(DA)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">m(AB) = '+fmt(mAB)+', m(BC) = '+fmt(mBC)+', m(CD) = '+fmt(mCD)+', m(DA) = '+fmt(mDA)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">AB ∥ CD? </span><span style="color:'+(parAB_CD?'#6ee7b7':'#fca5a5')+'">'+(parAB_CD?'Yes':'No')+'</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">BC ∥ DA? </span><span style="color:'+(parBC_DA?'#6ee7b7':'#fca5a5')+'">'+(parBC_DA?'Yes':'No')+'</span><br>';
                html+='<span style="color:#fcd34d;">Classification: '+shape+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c8qBtn').addEventListener('click',run);
              ['g10c8qA','g10c8qB','g10c8qC','g10c8qD'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>In an exam, always state the reasoning explicitly: e.g. "m_AB = m_DC = ½ ⟹ AB ∥ DC" and "AB = DC = √20" — a numeric answer alone doesn't earn full marks for a "show that" question.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A(0;0), B(4;0), C(4;3), D(0;3). What shape is ABCD?",
          options: ["Rectangle", "Rhombus", "Trapezium", "Kite"],
          answer: 0,
          topic: "Analytical geometry of quadrilaterals"
        },
        {
          type: "mc",
          text: "To show that a quadrilateral's diagonals bisect each other, you should calculate:",
          options: ["The gradients of all four sides", "The midpoints of both diagonals", "The lengths of all four sides", "The gradient of one diagonal only"],
          answer: 1,
          topic: "Analytical geometry of quadrilaterals"
        },
        {
          type: "mc",
          text: "P(1;1), Q(5;1), R(5;5), S(1;5). PQRS is best classified as:",
          options: ["Square", "Rhombus (not square)", "Trapezium", "Kite"],
          answer: 0,
          topic: "Analytical geometry of quadrilaterals"
        },
        {
          type: "input",
          text: "A(0;0), B(6;0), C(6;4), D(0;4). Find the length of diagonal AC.",
          answer: "7.21",
          altAnswers: ["7,21", "√52"],
          topic: "Analytical geometry of quadrilaterals"
        },
        {
          type: "mc",
          text: "For ABCD to be a rhombus (given it is already a parallelogram), you must additionally show:",
          options: ["Diagonals are equal", "One angle is 90°", "All four sides are equal in length", "Diagonals are parallel"],
          answer: 2,
          topic: "Analytical geometry of quadrilaterals"
        },
        {
          type: "mc",
          text: "A(0;1), B(6;3), C(8;7), D(2;5). Using gradients, determine whether ABCD is a rectangle.",
          options: ["Yes, it is a rectangle", "No — it is a parallelogram but not a rectangle", "No — it is only a trapezium", "No — it is not a special quadrilateral at all"],
          answer: 1,
          topic: "Analytical geometry of quadrilaterals"
        },
        { type: "input", text: "A(1 ; 2) and B(7 ; 2) are given. C lies above AB so that AC = BC = 5. Find the area of triangle ABC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":210,\"view\":[-1,-1,9,7],\"axes\":{\"ticks\":1},\"pts\":{\"A\":[1,2],\"B\":[7,2],\"C\":[4,6]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,\"5\"],[\"A\",\"C\",\"ln\",null,\"5\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\"}}'></div>", answer: "12", topic: "Analytical geometry of quadrilaterals" },
        { type: "input", text: "Three vertices of parallelogram ABCD are A(1 ; 1), B(6 ; 2) and C(8 ; 6). Find D. Write (x ; y).", answer: "(3 ; 5)", topic: "Analytical geometry of quadrilaterals" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 8 Workbook — Analytical Geometry",
    questions: [
      {
        number: 1,
        text: "Points A(−2; 3), B(4; 11), and C(1; 0) are given.",
        parts: [
          { label: "a", text: "Calculate AB.", marks: 3 },
          { label: "b", text: "Find the midpoint M of AB.", marks: 2 },
          { label: "c", text: "Find the gradient of AB.", marks: 2 },
          { label: "d", text: "Write the equation of line AB in the form y = mx + c.", marks: 3 }
        ]
      },
      {
        number: 2,
        text: "A(1; 4) and B(7; −2) are endpoints of a line segment.",
        parts: [
          { label: "a", text: "Find the midpoint M.", marks: 2 },
          { label: "b", text: "Find the gradient of AB.", marks: 2 },
          { label: "c", text: "Find the gradient of a line perpendicular to AB.", marks: 1 },
          { label: "d", text: "Write the equation of the perpendicular bisector of AB.", marks: 4 }
        ]
      },
      {
        number: 3,
        text: "ABCD is a quadrilateral with A(0; 0), B(4; 2), C(6; −2), D(2; −4).",
        parts: [
          { label: "a", text: "Show that AB is parallel to DC.", marks: 4 },
          { label: "b", text: "Show that AB = DC in length.", marks: 3 },
          { label: "c", text: "What type of quadrilateral is ABCD? Give a reason.", marks: 2 }
        ]
      },
      { number: 4, text: "<strong>Exam-style question</strong> — A(−2; 3), B(4; 7) and C(6; 1) are points on the Cartesian plane.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":260,\"view\":[-4.6,-1,8,8.5],\"axes\":true,\"pts\":{\"A\":[-2,3],\"B\":[4,7],\"C\":[6,1]},\"dots\":true,\"seg\":[[\"A\",\"B\",\"ac\"],[\"B\",\"C\",\"ac\"],[\"A\",\"C\",\"mu dash\"]],\"names\":{\"A\":\"A(−2; 3)\",\"B\":\"B(4; 7)\",\"C\":\"C(6; 1)\"},\"lab\":{\"A\":\"nw\",\"B\":\"n\",\"C\":\"e\"}}'></div>", parts: [{ label: "a", text: "Calculate the length of AB in simplest surd form.", marks: 2 }, { label: "b", text: "Determine the coordinates of M, the midpoint of AC.", marks: 2 }, { label: "c", text: "Calculate the gradient of BC.", marks: 2 }, { label: "d", text: "Determine the equation of the line through A parallel to BC.", marks: 3 }, { label: "e", text: "Determine the coordinates of D such that ABCD is a parallelogram.", marks: 3 }, { label: "f", text: "Show that D lies on the line in (d).", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "AB = √(36+64) = √100 = 10",
        b: "M = (1; 7)",
        c: "m = (11−3)/(4−(−2)) = 8/6 = 4/3",
        d: "y = (4/3)x + 17/3"
      },
      2: {
        a: "M = (4; 1)",
        b: "m = (−2−4)/(7−1) = −1",
        c: "m_perp = 1",
        d: "y−1=1(x−4) → y=x−3"
      },
      3: {
        a: "m_AB=(2−0)/(4−0)=1/2; m_DC=(−4−(−2))/(2−6)=−2/−4=1/2 → AB∥DC",
        b: "AB=√20=2√5; DC=√20=2√5 → AB = DC = √20",
        c: "Parallelogram — one pair of opposite sides (AB, DC) is both parallel and equal, which is sufficient to prove a parallelogram. It is in fact a square: AD = BC = √20 (all four sides equal) and AB is perpendicular to BC (½ × −2 = −1), so all angles are 90°."
      },
      4: { a: "AB = √[(4 + 2)² + (7 − 3)²] = √52 = 2√13", b: "M = ((−2 + 6)/2; (3 + 1)/2) = (2; 2)", c: "m = (1 − 7)/(6 − 4) = −3", d: "y = −3x + c; 3 = −3(−2) + c → c = −3; y = −3x − 3", e: "The diagonals bisect each other, so M is also the midpoint of BD: (4 + x)/2 = 2 and (7 + y)/2 = 2 → D(0; −3)", f: "y = −3(0) − 3 = −3, so D(0; −3) lies on the line (AD ∥ BC, as expected for a parallelogram)" }
    }
  }
});
