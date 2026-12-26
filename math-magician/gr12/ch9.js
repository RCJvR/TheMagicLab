// Math Magician — Grade 12, Chapter 9
// Statistics — Regression and Correlation

MathMagician.registerChapter(9, {
  topics: [
    {
      id: 900,
      chapter: 9,
      name: "Scatter plots & regression",
      fullName: "Scatter plots, line of best fit, and least squares regression",
      lesson: {
        heading: "Scatter plots and regression",
        sub: "Chapter 9 · Topic 1",
        body: `
          <p>Grade 12 Statistics introduces <strong>bivariate data</strong> — studying the relationship between two variables.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Scatter plots</div>
            <p>
              A <strong>scatter plot</strong> displays pairs of data (x, y) as points on a Cartesian plane.<br>
              Used to visually identify whether a relationship (correlation) exists between x and y.<br><br>
              Patterns to look for:<br>
              • Points rising left to right → positive correlation<br>
              • Points falling left to right → negative correlation<br>
              • No pattern → no correlation
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Line of best fit (regression line)</div>
            <p>
              The <strong>least squares regression line</strong> (ŷ = a + bx) minimises the sum of squared vertical distances from data points to the line.<br><br>
              Formulae (can use calculator in exam):<br>
              <span class="math">b = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²)</span><br>
              <span class="math">a = ȳ − bx̄</span><br><br>
              The line always passes through the <strong>mean point (x̄, ȳ)</strong>.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[0,0,9,19],"grid":1,"axes":{"ticks":2},"free":true,"pts":{"p0":[1,3.2],"p1":[2,4.6],"p2":[3,7.4],"p3":[4,8.5],"p4":[5,11.3],"p5":[6,12.6],"p6":[7,15.1],"p7":[8,17.4]},"dots":true,"nolab":["p0","p1","p2","p3","p4","p5","p6","p7"],"fn":[{"f":"0.889+2.027*x","c":"hl","lab":[0.5,16.5,"ŷ = 0,89 + 2,03x"]}],"cap":"The least squares line passes through (x̄ ; ȳ)"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Using the regression line</div>
            <p>
              <strong>Interpolation:</strong> predicting y for an x within the data range (reliable)<br>
              <strong>Extrapolation:</strong> predicting y for an x outside the data range (unreliable)<br><br>
              Always state whether a prediction is an interpolation or extrapolation.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Find the line yourself: the points are (1; 3), (2; 5), (4; 8) and (5; 10)</div><div class="example-step"><span class="step-num">1</span><span>Add up: n = 4, Σx = 12, Σy = 26, Σxy = 3 + 10 + 32 + 50 = 95 and Σx² = 1 + 4 + 16 + 25 = 46.</span></div><div class="example-step"><span class="step-num">2</span><span>b = (4 × 95 − 12 × 26)/(4 × 46 − 12²) = 68/40 = 1,7.</span></div><div class="example-step"><span class="step-num">3</span><span>x̄ = 12 ÷ 4 = 3 and ȳ = 26 ÷ 4 = 6,5, so a = 6,5 − 1,7 × 3 = 1,4.</span></div><div class="example-step"><span class="step-num">4</span><span>ŷ = 1,4 + 1,7x.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: The same line with a calculator</div><div class="example-step"><span class="step-num">1</span><span>Choose the statistics mode, and then the line A + BX. On many Casio calculators this is MODE, 2 (STAT), 2 (A + BX).</span></div><div class="example-step"><span class="step-num">2</span><span>Type every x-value in the X column and every y-value in the Y column. Press = after each one, and AC at the end.</span></div><div class="example-step"><span class="step-num">3</span><span>Open the regression menu (Reg, under SHIFT and STAT). Choose A, B or r and press =.</span></div><div class="example-step"><span class="step-num">4</span><span>For the four points above you should get A = 1,4, B = 1,7 and r = 0,998.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Use the mean point to find a: for 10 pairs, Σx = 40 and Σy = 300, and the line is ŷ = a + 5x</div><div class="example-step"><span class="step-num">1</span><span>x̄ = 40 ÷ 10 = 4 and ȳ = 300 ÷ 10 = 30.</span></div><div class="example-step"><span class="step-num">2</span><span>The line passes through (4; 30): 30 = a + 5(4), so a = 10.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Regression Line Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter paired data (x and y comma-separated) — compute ŷ = a + bx, r, and make predictions.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:8px;">
              <div style="flex:1;min-width:200px;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x values (comma-separated)</div><input id="g12c9xv" type="text" value="2,3,4,5,6,8" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;"></div>
              <div style="flex:1;min-width:200px;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y values (comma-separated)</div><input id="g12c9yv" type="text" value="45,52,58,65,70,82" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;"></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Predict at x=</div><input id="g12c9xp" type="number" value="7" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c9Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Compute</button>
            </div>
            <div id="g12c9Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const xraw=document.getElementById('g12c9xv').value,yraw=document.getElementById('g12c9yv').value;
                const xs=xraw.split(',').map(s=>parseFloat(s.trim())),ys=yraw.split(',').map(s=>parseFloat(s.trim()));
                const out=document.getElementById('g12c9Out');
                if(xs.some(isNaN)||ys.some(isNaN)||xs.length<2||xs.length!==ys.length){out.innerHTML='<span style="color:#fca5a5;">Enter equal-length numeric x and y lists (min 2).</span>';return;}
                const n=xs.length;
                const sx=xs.reduce((a,b)=>a+b,0),sy=ys.reduce((a,b)=>a+b,0);
                const sxy=xs.reduce((a,x,i)=>a+x*ys[i],0);
                const sx2=xs.reduce((a,x)=>a+x*x,0);
                const sy2=ys.reduce((a,y)=>a+y*y,0);
                const b=(n*sxy-sx*sy)/(n*sx2-sx*sx);
                const xbar=sx/n,ybar=sy/n;
                const a=ybar-b*xbar;
                const r=(n*sxy-sx*sy)/Math.sqrt((n*sx2-sx*sx)*(n*sy2-sy*sy));
                const xp=parseFloat(document.getElementById('g12c9xp').value);
                const xmin=Math.min(...xs),xmax=Math.max(...xs);
                const pred=a+b*xp;
                const strength=Math.abs(r)>=0.8?'strong':Math.abs(r)>=0.5?'moderate':'weak';
                const dir=r>=0?'positive':'negative';
                let html='<span style="color:rgba(221,225,240,0.62);">n='+n+'  x̄='+f(xbar)+'  ȳ='+f(ybar)+'</span><br>';
                html+='<span style="color:#6ee7b7;">ŷ = '+f(a)+' + '+f(b)+'x</span><br>';
                html+='<span style="color:#fcd34d;">r = '+f(r)+'  ('+strength+' '+dir+' correlation)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">r² = '+f(r*r)+' → '+f(r*r*100)+'% of variation in y explained by x</span>';
                if(!isNaN(xp)){
                  const interp=xp>=xmin&&xp<=xmax;
                  html+='<br><span style="color:#6ee7b7;">ŷ('+xp+') = '+f(pred)+'  ['+(interp?'interpolation':'extrapolation — less reliable')+']</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g12c9Btn').addEventListener('click',calc);
              ['g12c9xp'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: A regression line for hours studied (x) and mark (y) is ŷ = 12,5 + 3,2x, from data with x between 1 and 10</div><div class="example-step"><span class="step-num">1</span><span>Gradient 3,2: each extra hour of study is linked to about 3,2 more marks.</span></div><div class="example-step"><span class="step-num">2</span><span>Intercept 12,5: the predicted mark for 0 hours — be careful, since 0 is outside the data.</span></div><div class="example-step"><span class="step-num">3</span><span>Predict for 6 hours: ŷ = 12,5 + 19,2 = 31,7 — interpolation, reliable.</span></div><div class="example-step"><span class="step-num">4</span><span>Predict for 30 hours: ŷ = 108,5 — extrapolation, unreliable (and impossible above 100).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> An outlier can pull the regression line strongly; identify it on the scatter plot before trusting predictions.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "A scatter plot shows points falling from left to right. The correlation is:", options: ["Positive", "Negative", "Zero", "Cannot determine"], answer: 1, topic: "Scatter plots & regression" },
        { type: "mc", text: "The regression line always passes through:", options: ["The origin", "The median point", "The mean point (x̄, ȳ)", "The point (0, a)"], answer: 2, topic: "Scatter plots & regression" },
        { type: "mc", text: "Predicting y for x = 50 when data ranges from x = 10 to 40 is:", options: ["Interpolation", "Extrapolation", "Correlation", "Regression"], answer: 1, topic: "Scatter plots & regression" },
        { type: "input", text: "Regression line: ŷ = 3.2 + 1.5x. Predict y when x = 4.", answer: "9.2", altAnswers: ["9,2"], topic: "Scatter plots & regression" },
        { type: "mc", text: "The least squares line minimises:", options: ["The sum of residuals", "The sum of squared residuals", "The product of x and y", "The range of y"], answer: 1, topic: "Scatter plots & regression" },
        { type: "input", text: "A dataset of 5 points has: Σx = 20, Σy = 50, Σxy = 220, Σx² = 90, n = 5. Calculate the gradient b of the least squares regression line.", answer: "2", topic: "Scatter plots & regression" },
        { type: "mc", text: "The regression line for a dataset is ŷ = 12 + 2.5x, based on data with x between 3 and 15. A predicted value of 57 was read off this line. What x-value was used, and is this prediction an interpolation or extrapolation?", options: ["x = 18; extrapolation (18 is outside the data range)", "x = 18; interpolation (18 is within the data range)", "x = 22.8; extrapolation", "x = 8; interpolation"], answer: 0, topic: "Scatter plots & regression" },
        { type: "mc", text: "Data for hours of study (from 0 to 10 hours) and marks give the regression line ŷ = 40 + 2,5x. A learner wants 75%. What does the model suggest, and how reliable is it?", options: ["14 hours, and it is reliable because it comes from the regression line","14 hours, but this is extrapolation beyond the data, so it is unreliable","35 hours, and it is reliable","The model cannot give an answer"], answer: 1, topic: "Scatter plots & regression" }
      ]
    },
    {
      id: 901,
      chapter: 9,
      name: "Correlation coefficient",
      fullName: "Pearson's correlation coefficient and interpreting the strength of correlation",
      lesson: {
        heading: "Correlation coefficient",
        sub: "Chapter 9 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Pearson's correlation coefficient (r)</div>
            <p>
              The <strong>correlation coefficient r</strong> measures the strength and direction of the linear relationship between x and y.<br><br>
              <span class="math">−1 ≤ r ≤ 1</span><br><br>
              Interpretation:<br>
              r = 1: perfect positive linear correlation<br>
              r = −1: perfect negative linear correlation<br>
              r = 0: no linear correlation<br>
              0.8 ≤ |r| < 1: strong correlation<br>
              0.5 ≤ |r| < 0.8: moderate correlation<br>
              |r| < 0.5: weak correlation
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":160,"h":140,"view":[0,0,10,10],"pad":12,"axes":{"x":" ","y":" ","o":false},"pts":{"p0":[1,1.5],"p1":[2,2.2],"p2":[3,3.4],"p3":[4,3.9],"p4":[5,5.3],"p5":[6,5.8],"p6":[7,7.1],"p7":[8,7.6],"p8":[9,8.9]},"dots":true,"nolab":["p0","p1","p2","p3","p4","p5","p6","p7","p8"],"cap":"strong positive: r ≈ 0,99"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":160,"h":140,"view":[0,0,10,10],"pad":12,"axes":{"x":" ","y":" ","o":false},"pts":{"p0":[1,7],"p1":[2,8.5],"p2":[3,5.5],"p3":[4,7.5],"p4":[5,4.5],"p5":[6,6.5],"p6":[7,3.5],"p7":[8,5.5],"p8":[9,3]},"dots":true,"nolab":["p0","p1","p2","p3","p4","p5","p6","p7","p8"],"cap":"moderate negative: r ≈ −0,7"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":160,"h":140,"view":[0,0,10,10],"pad":12,"axes":{"x":" ","y":" ","o":false},"pts":{"p0":[1,5],"p1":[2,2],"p2":[3,8],"p3":[4,4],"p4":[5,6.5],"p5":[6,2.5],"p6":[7,7.5],"p7":[8,3.5],"p8":[9,6]},"dots":true,"nolab":["p0","p1","p2","p3","p4","p5","p6","p7","p8"],"cap":"no correlation: r ≈ 0"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">📖 Important distinctions</div>
            <p>
              <strong>Correlation ≠ Causation</strong><br>
              A high r value means the variables are linearly related, but does NOT prove that one causes the other. There may be a confounding variable.<br><br>
              Example: Ice cream sales and drowning rates both increase in summer → correlated, but ice cream doesn't cause drowning.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 r² (coefficient of determination): extra, beyond CAPS</div>
            <p>
              <span class="math">r²</span> tells us the proportion of variation in y that is explained by x.<br>
              E.g. r = 0.9 → r² = 0.81 → 81% of variation in y is explained by the linear relationship with x.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: (Extra, beyond CAPS) r without the calculator mode, for (1; 3), (2; 5), (4; 8) and (5; 10)</div><div class="example-step"><span class="step-num">1</span><span>The formula is r = (nΣxy − ΣxΣy)/√[(nΣx² − (Σx)²)(nΣy² − (Σy)²)].</span></div><div class="example-step"><span class="step-num">2</span><span>Here n = 4, Σx = 12, Σy = 26, Σxy = 95, Σx² = 46 and Σy² = 9 + 25 + 64 + 100 = 198.</span></div><div class="example-step"><span class="step-num">3</span><span>Top: 4 × 95 − 12 × 26 = 68. Bottom: √(40 × 116) = 68,12.</span></div><div class="example-step"><span class="step-num">4</span><span>r = 68 ÷ 68,12 = 0,998.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>If you move all the points up, down, left or right by the same distance, the pattern of the points does not change. So r does not change either.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Correlation Coefficient Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter paired x and y values to compute r and r², with interpretation.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div style="flex:1;min-width:200px;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x values (comma-separated)</div><input id="g12c9t2x" type="text" value="1,2,3,4,5" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;"></div>
              <div style="flex:1;min-width:200px;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y values (comma-separated)</div><input id="g12c9t2y" type="text" value="2,4,5,4,5" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;"></div>
            </div>
            <button id="g12c9t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;margin-bottom:10px;">Compute r</button>
            <div id="g12c9t2Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n,d=4){return parseFloat(n.toFixed(d));}
              function calc(){
                const xs=document.getElementById('g12c9t2x').value.split(',').map(s=>parseFloat(s.trim()));
                const ys=document.getElementById('g12c9t2y').value.split(',').map(s=>parseFloat(s.trim()));
                const out=document.getElementById('g12c9t2Out');
                if(xs.some(isNaN)||ys.some(isNaN)||xs.length<2||xs.length!==ys.length){out.innerHTML='<span style="color:#fca5a5;">Enter equal-length numeric x and y lists (min 2).</span>';return;}
                const n=xs.length;
                const sx=xs.reduce((a,b)=>a+b,0),sy=ys.reduce((a,b)=>a+b,0);
                const sxy=xs.reduce((a,x,i)=>a+x*ys[i],0);
                const sx2=xs.reduce((a,x)=>a+x*x,0),sy2=ys.reduce((a,y)=>a+y*y,0);
                const num=n*sxy-sx*sy;
                const den=Math.sqrt((n*sx2-sx*sx)*(n*sy2-sy*sy));
                if(den===0){out.innerHTML='<span style="color:#fca5a5;">Cannot compute r — one of the datasets has zero variance.</span>';return;}
                const r=num/den;
                const r2=r*r;
                const strength=Math.abs(r)>=0.8?'strong':Math.abs(r)>=0.5?'moderate':'weak';
                const dir=r>0?'positive':r<0?'negative':'no';
                let html='<span style="color:#6ee7b7;">r = '+f(r)+'</span>';
                html+='<span style="color:rgba(221,225,240,0.62);"> → '+strength+' '+dir+' linear correlation</span><br>';
                html+='<span style="color:#fcd34d;">r² = '+f(r2)+' → '+f(r2*100,2)+'% of variation in y is explained by x</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">⚠ Correlation ≠ causation. A high |r| does not mean x causes y.</span>';
                out.innerHTML=html;
              }
              document.getElementById('g12c9t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Data: x = 1, 2, 3, 4, 5 and y = 2, 4, 5, 4, 5</div><div class="example-step"><span class="step-num">1</span><span>Means: x̄ = 3, ȳ = 4.</span></div><div class="example-step"><span class="step-num">2</span><span>With the calculator (STAT, A + BX) or by hand: b = 0,6 and a = 4 − 0,6 × 3 = 2,2, so ŷ = 2,2 + 0,6x.</span></div><div class="example-step"><span class="step-num">3</span><span>r = 0,77: a fairly strong positive correlation.</span></div><div class="example-step"><span class="step-num">4</span><span>Prediction for x = 3,5 (interpolation): ŷ = 2,2 + 2,1 = 4,3 — reliable because 3,5 lies inside the data.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> r measures the strength of a <strong>linear</strong> relationship only, and correlation does not prove that x causes y.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "r = −0.92 indicates:", options: ["Weak negative correlation", "Strong positive correlation", "Strong negative correlation", "No correlation"], answer: 2, topic: "Correlation coefficient" },
        { type: "mc", text: "(Extra, beyond CAPS) r = 0.6 means what percentage of variation in y is explained by x?", options: ["60%", "36%", "0.6%", "6%"], answer: 1, topic: "Correlation coefficient" },
        { type: "mc", text: "Which r-value shows the weakest correlation?", options: ["r = 0.9", "r = −0.85", "r = 0.3", "r = −0.95"], answer: 2, topic: "Correlation coefficient" },
        { type: "mc", text: "A study finds r = 0.88 between hours of study and test scores. This means:", options: ["Studying causes good scores", "Strong positive linear association between the variables", "More study always leads to better scores", "The relationship is exactly linear"], answer: 1, topic: "Correlation coefficient" },
        { type: "input", text: "(Extra, beyond CAPS) r = 0.75. Find r² as a percentage (%).", answer: "56.25", altAnswers: ["56,25"], topic: "Correlation coefficient" },
        { type: "input", text: "(Extra, beyond CAPS) For a dataset: n = 5, Σx = 20, Σy = 50, Σxy = 220, Σx² = 90, Σy² = 560. Calculate the correlation coefficient r, to 2 decimal places.", answer: "0.82", altAnswers: ["0,82"], topic: "Correlation coefficient" },
        { type: "mc", text: "If a constant amount is added to every y-value in a dataset (e.g. 10 marks added to every test score), the correlation coefficient r between x and y:", options: ["Increases", "Decreases", "Stays exactly the same", "Becomes undefined"], answer: 2, topic: "Correlation coefficient" }
      ]
    },
    {
      id: 902,
      chapter: 9,
      name: "Symmetric & skewed data",
      fullName: "Revising symmetric and skewed distributions, and reading skewness from summary statistics or a graph",
      lesson: {
        heading: "Symmetric and skewed data",
        sub: "Chapter 9 · Topic 3",
        body: `
          <p>You also need to revise how the <strong>shape</strong> of a single-variable (univariate) distribution is described — symmetric or skewed.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Symmetric distributions</div>
            <p>
              A distribution is <strong>symmetric</strong> if its left and right halves are mirror images.<br>
              For symmetric data: <span class="math">mean ≈ median ≈ mode</span><br>
              The box-and-whisker plot has whiskers of roughly equal length, and the box is centred.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Skewed distributions</div>
            <p>
              <strong>Positively skewed (skewed right):</strong> a long tail on the right side.<br>
              <span class="math">mean &gt; median &gt; mode</span> — the mean is pulled towards the tail by extreme high values.<br><br>
              <strong>Negatively skewed (skewed left):</strong> a long tail on the left side.<br>
              <span class="math">mean &lt; median &lt; mode</span> — the mean is pulled down by extreme low values.
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.exp(-(x-3.2)*(x-3.2)/1.2)","c":"ac"}],"cap":"symmetric"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.pow(x-0.2,2)*Math.exp(-(x-0.2)*1.1)*1.2","c":"ac"}],"cap":"positively skewed (tail right)"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.pow(6.2-x,2)*Math.exp(-(6.2-x)*1.1)*1.2","c":"ac"}],"cap":"negatively skewed (tail left)"}'></div></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>A class test has mean = 58, median = 65, mode = 70.<br>
            Since mean &lt; median &lt; mode, the data is <strong>negatively (left) skewed</strong> — a few very low marks are pulling the mean down.</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Reading skewness from a box plot</div>
            <p>
              If the whisker/box on the LEFT of the median is longer → negatively skewed (skewed left).<br>
              If the whisker/box on the RIGHT of the median is longer → positively skewed (skewed right).<br>
              Equal box/whisker lengths on both sides → symmetric.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: How one more value changes the standard deviation: 8; 8; 12; 12</div><div class="example-step"><span class="step-num">1</span><span>The mean is 10. Every value is 2 away from the mean, so σ = √(16/4) = 2.</span></div><div class="example-step"><span class="step-num">2</span><span>Add a value of 18, far from the mean: the new mean is 11,6 and σ = 3,67. The data is more spread out.</span></div><div class="example-step"><span class="step-num">3</span><span>Add a value close to the mean instead, such as 10,5: the new mean is 10,1 and σ = 1,80. The data is less spread out.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Skewness Identifier</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter the mean, median and mode of a dataset — identify the type of skewness.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Mean</div><input id="g12c9t3mean" type="number" value="58" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Median</div><input id="g12c9t3med" type="number" value="65" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Mode</div><input id="g12c9t3mode" type="number" value="70" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c9t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Identify shape</button>
            </div>
            <div id="g12c9t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const mean=gv('g12c9t3mean'),med=gv('g12c9t3med'),mode=gv('g12c9t3mode');
                const out=document.getElementById('g12c9t3Out');
                if([mean,med,mode].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Enter mean, median and mode.</span>';return;}
                let shape,color;
                if(Math.abs(mean-med)<0.001&&Math.abs(med-mode)<0.001){shape='Symmetric (mean ≈ median ≈ mode)';color='#6ee7b7';}
                else if(mean>med&&med>mode){shape='Positively skewed (skewed right) — tail to the right, mean &gt; median &gt; mode';color='#fcd34d';}
                else if(mean<med&&med<mode){shape='Negatively skewed (skewed left) — tail to the left, mean &lt; median &lt; mode';color='#fcd34d';}
                else {shape='Mixed pattern — not a clean textbook skew, but compare mean vs median to judge direction';color='rgba(221,225,240,0.70);'}
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Mean='+mean+'  Median='+med+'  Mode='+mode+'</span><br><span style="color:'+color+';">'+shape+'</span>';
              }
              ['g12c9t3mean','g12c9t3med','g12c9t3mode'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c9t3Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Five-number summary: minimum 10, Q₁ 15, median 18, Q₃ 26, maximum 40</div><div class="example-step"><span class="step-num">1</span><span>Median − Q₁ = 3 and Q₃ − median = 8: the upper half is more spread out.</span></div><div class="example-step"><span class="step-num">2</span><span>The data is positively skewed (tail to the right), so the mean is greater than the median.</span></div><div class="example-step"><span class="step-num">3</span><span>IQR = 26 − 15 = 11. Upper fence = 26 + 1,5 × 11 = 42,5.</span></div><div class="example-step"><span class="step-num">4</span><span>40 &lt; 42,5, so the maximum is not an outlier.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Skewness is named after the side of the long tail: a long tail to the right is <strong>positive</strong> skew.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "A dataset has mean = 72, median = 68, mode = 65. The data is:", options: ["Symmetric", "Positively skewed", "Negatively skewed", "Cannot be determined"], answer: 1, topic: "Symmetric & skewed data" },
        { type: "mc", text: "In a symmetric distribution, we expect:", options: ["Mean far from median", "Mean ≈ median ≈ mode", "Mode &gt; mean always", "No mode exists"], answer: 1, topic: "Symmetric & skewed data" },
        { type: "mc", text: "On a box-and-whisker plot, a long whisker on the left of the median indicates:", options: ["Positive skew", "Negative skew", "Symmetry", "An error in the data"], answer: 1, topic: "Symmetric & skewed data" },
        { type: "input", text: "A distribution has mean = 40, median = 40, mode = 40. How many of the three measures are equal (as a number)?", answer: "3", topic: "Symmetric & skewed data" },
        { type: "mc", text: "Salary data for a company is usually strongly positively skewed. This means:", options: ["Most salaries are high, with a few very low", "Most salaries are low to moderate, with a few very high pulling the mean up", "All salaries are the same", "The median is greater than the mean"], answer: 1, topic: "Symmetric & skewed data" },
        { type: "mc", text: "A dataset has median = 50 and mode = 58. The distribution is known to be negatively skewed. Which of the following is a plausible value for the mean?", options: ["45", "50", "55", "60"], answer: 0, topic: "Symmetric & skewed data" },
        { type: "mc", text: "A box plot has: Minimum = 10, Q1 = 42, Median = 48, Q3 = 50, Maximum = 52. Describe the skewness of the distribution.", options: ["Positively skewed", "Negatively skewed", "Symmetric", "Cannot be determined from this data"], answer: 1, topic: "Symmetric & skewed data" },
        { type: "input", text: "For 10 learners, Σx = 60 (hours of study) and Σy = 620 (marks). The least squares regression line is ŷ = a + 4.5x. Find a.", answer: "35", topic: "Symmetric & skewed data" },
        { type: "mc", text: "20 values have a mean of 15 and a standard deviation of 2. One more value, 15, is added. What happens to the standard deviation?", options: ["It increases","It decreases slightly","It stays exactly the same","It becomes 0"], answer: 1, topic: "Symmetric & skewed data" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 9 Workbook — Statistics",
    questions: [
      { number: 1, text: "The table shows the number of hours of practice (x) and exam scores (y) for 6 students:", parts: [
        { label: "", text: "| x | 2 | 3 | 4 | 5 | 6 | 8 |\n| y | 45 | 52 | 58 | 65 | 70 | 82 |", marks: 0 },
        { label: "a", text: "Plot the scatter diagram.", marks: 3 },
        { label: "b", text: "Calculate x̄ and ȳ.", marks: 2 },
        { label: "c", text: "Using your calculator, find the equation of the least squares regression line.", marks: 3 },
        { label: "d", text: "Find the correlation coefficient r and comment on the strength of the relationship.", marks: 2 },
        { label: "e", text: "Predict the score for a student who practises 7 hours. Is this interpolation or extrapolation?", marks: 2 }
      ]},
      { number: 2, text: "A researcher claims that shoe size and IQ are correlated (r = 0.72 in a study of children aged 5–15).", parts: [
        { label: "a", text: "What does r = 0.72 suggest about the relationship?", marks: 2 },
        { label: "b", text: "Suggest a confounding variable that could explain this correlation.", marks: 2 },
        { label: "c", text: "Why is it incorrect to conclude that bigger feet cause higher IQ?", marks: 2 }
      ]},
      { number: 3, text: "The five-number summary for a class's test scores (out of 65) is: Minimum = 32, Q1 = 45, Median = 58, Q3 = 62, Maximum = 65. The mean of the dataset is 50.", parts: [
        { label: "a", text: "Calculate the length of the lower whisker (Minimum to Q1) and the upper whisker (Q3 to Maximum).", marks: 2 },
        { label: "b", text: "Compare the length of the box on each side of the median (Q1 to Median vs Median to Q3).", marks: 2 },
        { label: "c", text: "Hence describe the skewness of the distribution.", marks: 2 },
        { label: "d", text: "Does the given mean of 50 support your answer in (c)? Explain by comparing the mean and median.", marks: 2 }
      ]},
      { number: 4, text: "<strong>Exam-style question</strong> — Seven learners recorded the hours they studied (x) and their test mark in % (y): (2; 45), (3; 50), (5; 58), (6; 63), (8; 70), (9; 72), (11; 82).", parts: [
        { label: "a", text: "Determine the equation of the least-squares regression line.", marks: 3 },
        { label: "b", text: "Calculate the correlation coefficient r.", marks: 2 },
        { label: "c", text: "Describe the relationship between hours studied and marks.", marks: 1 },
        { label: "d", text: "Predict the mark of a learner who studies for 7 hours.", marks: 2 },
        { label: "e", text: "Explain why the line should not be used to predict the mark for 20 hours of study.", marks: 2 },
        { label: "f", text: "Calculate the standard deviation of the marks.", marks: 2 }
      ]}
    ],
    answers: {
      1: { a: "Points plotted correctly", b: "x̄=28/6≈4.67; ȳ=372/6=62", c: "Use calculator: ŷ ≈ 33.4 + 6.13x", d: "r≈0.999 (very strong positive linear correlation)", e: "ŷ ≈ 33.4 + 6.13(7) ≈ 33.4 + 42.9 ≈ 76.3; interpolation (7 is within range 2–8)" },
      2: { a: "Moderate to strong positive linear association", b: "Age — older children have both larger feet and higher IQ due to development", c: "Correlation does not imply causation — a third variable (age) drives both" },
      3: { a: "Lower whisker = 45−32 = 13; Upper whisker = 65−62 = 3 — the lower whisker is much longer", b: "Q1 to Median = 58−45 = 13; Median to Q3 = 62−58 = 4 — the lower half of the box is also longer", c: "Both the whisker and box are longer on the lower (left) side, so the distribution is negatively skewed (skewed left) — a tail of low scores", d: "Yes: mean (50) < median (58), which matches the expected order mean < median for a negatively skewed distribution, confirming the skew" },
      4: { a: "ŷ = 37,86 + 3,98x (calculator)", b: "r = 0,997", c: "A very strong positive linear relationship", d: "ŷ = 37,86 + 3,98(7) = 65,7 ≈ 66%", e: "20 hours lies far outside the data (extrapolation); the line would predict about 117%, which is impossible", f: "σ = 12,0 (mean 62,86)" }
    }
  }
});
