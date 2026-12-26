// Math Magician — Grade 11, Chapter 11
// Statistics

MathMagician.registerChapter(11, {
  topics: [
    {
      id: 1100,
      chapter: 11,
      name: "Histograms, ogives & standard deviation",
      fullName: "Histograms, frequency polygons, ogives, variance and standard deviation",
      lesson: {
        heading: "Histograms, ogives, and standard deviation",
        sub: "Chapter 11 · Topic 1",
        body: `
          <p>Grade 11 Statistics extends to new graphical representations and introduces <strong>standard deviation</strong> as a precise measure of spread.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Histograms and ogives</div>
            <p>
              <strong>Histogram:</strong> bar chart for grouped data where bars touch. Width = class interval. Height = frequency.<br><br>
              <strong>Ogive (cumulative frequency curve):</strong> plots cumulative frequency against upper class boundary. S-shaped curve. Used to read off percentiles and the five-number summary.
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"hist","classes":[[0,10,4],[10,20,10],[20,30,16],[30,40,7],[40,50,3]],"xlab":"marks","ylab":"frequency","w":280,"h":190,"cap":"Histogram"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":280,"h":210,"view":[-2,-2,54,44],"axes":{"tx":10,"ty":10,"x":"marks","y":"cum. f"},"pts":{"p0":[0,0],"p1":[10,4],"p2":[20,14],"p3":[30,30],"p4":[40,37],"p5":[50,40],"m":[23.75,20],"m0":[0,20],"mx":[23.75,0]},"nolab":["p0","p1","p2","p3","p4","p5","m","m0","mx"],"dots":["p0","p1","p2","p3","p4","p5"],"seg":[["p0","p1","ac"],["p1","p2","ac"],["p2","p3","ac"],["p3","p4","ac"],["p4","p5","ac"],["m0","m","hl dash"],["m","mx","hl dash"]],"txt":[[25,9,"median ≈ 24","hl","start"]],"cap":"Ogive: cumulative frequency at each upper boundary"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">📖 Variance and standard deviation</div>
            <p>
              <strong>Variance (σ²):</strong> <span class="math">σ² = Σ(xᵢ − x̄)² / n</span><br>
              <strong>Standard deviation (σ):</strong> <span class="math">σ = √(Σ(xᵢ − x̄)² / n)</span><br><br>
              A larger σ means data is more spread out from the mean. σ is in the <em>same units</em> as the data.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Standard deviation</div>
            <p>Data: 4, 6, 8, 10, 12. Mean = 8.<br>
            Deviations: −4, −2, 0, 2, 4<br>
            Squared: 16, 4, 0, 4, 16 → sum = 40<br>
            Variance = 40/5 = 8<br>
            σ = √8 = 2√2 ≈ 2.83</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A frequency polygon</div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":280,"h":200,"view":[-8,-1.5,70,18],"axes":{"tx":10,"ty":5,"x":"marks","y":"f"},"pts":{"a":[-5,0],"b":[5,4],"c":[15,10],"d":[25,16],"e":[35,7],"g":[45,3],"h":[55,0]},"nolab":["a","b","c","d","e","g","h"],"dots":["a","b","c","d","e","g","h"],"seg":[["a","b","ac"],["b","c","ac"],["c","d","ac"],["d","e","ac"],["e","g","ac"],["g","h","ac"]]}'></div><div class="example-step"><span class="step-num">1</span><span>Use the same table as the histogram above. Plot each frequency above the middle of its class: (5; 4), (15; 10), (25; 16), (35; 7) and (45; 3).</span></div><div class="example-step"><span class="step-num">2</span><span>Join the points with straight lines.</span></div><div class="example-step"><span class="step-num">3</span><span>Close the shape with a frequency of 0 one class before the first and one class after the last: (−5; 0) and (55; 0).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Read an ogive and use a grouped table</div><div class="example-step"><span class="step-num">1</span><span>How many of the 40 learners in the ogive above got more than 35? At 35 the curve is at about 33 or 34, so about 40 − 33,5 = 6,5 learners. That is 6,5 ÷ 40 = 0,1625, or about 16%.</span></div><div class="example-step"><span class="step-num">2</span><span>Mean of a grouped table: use the middle of each class. (5 × 4 + 15 × 10 + 25 × 16 + 35 × 7 + 45 × 3) ÷ 40 = 950 ÷ 40 = 23,75.</span></div><div class="example-step"><span class="step-num">3</span><span>The modal class has the highest frequency: 20 to 30. The median is at position 20, which is also in 20 to 30, because the cumulative frequencies are 4; 14; 30.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: What changes the standard deviation? Start with 2; 4; 6</div><div class="example-step"><span class="step-num">1</span><span>The mean is 4. σ = √((4 + 0 + 4) ÷ 3) = 1,63.</span></div><div class="example-step"><span class="step-num">2</span><span>Add 10 to every value: 12; 14; 16. The mean becomes 14, but the values are just as far apart, so σ stays 1,63.</span></div><div class="example-step"><span class="step-num">3</span><span>Double every value: 4; 8; 12. The mean doubles to 8 and the distances double too, so σ = 3,27.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Find a missing value: five values have a mean of 9. Four of them are 6, 7, 10 and 12</div><div class="example-step"><span class="step-num">1</span><span>The total must be 5 × 9 = 45.</span></div><div class="example-step"><span class="step-num">2</span><span>6 + 7 + 10 + 12 = 35, so the fifth value is 45 − 35 = 10.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Standard Deviation Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter comma-separated data values → mean, deviations table, variance, σ.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div style="flex:1;min-width:220px;">
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Data (comma-separated)</div>
                <input id="g11c11data" type="text" value="4,6,8,10,12" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;">
              </div>
              <button id="g11c11Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g11c11Out" style="font-size:13px;line-height:2.0;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(4);}
              function calc(){
                const raw=document.getElementById('g11c11data').value;
                const out=document.getElementById('g11c11Out');
                const arr=raw.split(',').map(s=>parseFloat(s.trim())).filter(n=>!isNaN(n));
                if(arr.length<2){out.innerHTML='<span style="color:#fca5a5;">Enter at least 2 numbers.</span>';return;}
                const n=arr.length;
                const mean=arr.reduce((a,b)=>a+b,0)/n;
                const devs=arr.map(x=>x-mean);
                const sq=devs.map(d=>d*d);
                const variance=sq.reduce((a,b)=>a+b,0)/n;
                const sigma=Math.sqrt(variance);
                const within1=arr.filter(x=>Math.abs(x-mean)<=sigma).length;
                const within2=arr.filter(x=>Math.abs(x-mean)<=2*sigma).length;
                let devTable='<table style="border-collapse:collapse;font-size:12px;margin:8px 0;">';
                devTable+='<tr><th style="padding:3px 10px;color:rgba(221,225,240,0.62);border-bottom:1px solid rgba(99,102,241,0.20);">xᵢ</th><th style="padding:3px 10px;color:rgba(221,225,240,0.62);border-bottom:1px solid rgba(99,102,241,0.20);">xᵢ − x̄</th><th style="padding:3px 10px;color:rgba(221,225,240,0.62);border-bottom:1px solid rgba(99,102,241,0.20);">(xᵢ − x̄)²</th></tr>';
                arr.forEach((x,i)=>{devTable+='<tr><td style="padding:3px 10px;color:#fcd34d;text-align:center;">'+x+'</td><td style="padding:3px 10px;color:rgba(221,225,240,0.70);text-align:center;">'+f(devs[i])+'</td><td style="padding:3px 10px;color:rgba(221,225,240,0.70);text-align:center;">'+f(sq[i])+'</td></tr>';});
                devTable+='</table>';
                let html=devTable;
                html+='<span style="color:rgba(221,225,240,0.62);">n = '+n+'   x̄ = '+f(mean)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Σ(xᵢ−x̄)² = '+f(sq.reduce((a,b)=>a+b,0))+'</span><br>';
                html+='<span style="color:#fcd34d;">Variance σ² = '+f(variance)+'</span>   <span style="color:#6ee7b7;">Standard deviation σ = '+f(sigma)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Within 1σ of mean: '+within1+'/'+n+' values; within 2σ: '+within2+'/'+n+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c11data').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g11c11Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Ogives and standard deviation</div><div class="example-step"><span class="step-num">1</span><span>An ogive plots cumulative frequency against the <strong>upper limit</strong> of each class, starting at the lower limit of the first class with frequency 0.</span></div><div class="example-step"><span class="step-num">2</span><span>For 60 learners, read the median at a cumulative frequency of 30; Q₁ at 15 and Q₃ at 45.</span></div><div class="example-step"><span class="step-num">3</span><span>Standard deviation of 4; 8; 6; 5; 7: mean = 6; squared deviations 4; 4; 0; 1; 1 (sum 10).</span></div><div class="example-step"><span class="step-num">4</span><span>σ = √(10 ÷ 5) = 1,41 (check with the calculator’s σx).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Do not plot an ogive at class midpoints — that is for a frequency polygon.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Standard deviation is always:",
          options: ["Negative", "Zero", "Non-negative", "Greater than the mean"],
          answer: 2,
          topic: "Histograms, ogives & standard deviation"
        },
        {
          type: "input",
          text: "Data: 2, 4, 4, 6. Find the mean.",
          answer: "4",
          topic: "Histograms, ogives & standard deviation"
        },
        {
          type: "mc",
          text: "An ogive is used to find:",
          options: ["Mode", "Median and percentiles", "Mean only", "Standard deviation directly"],
          answer: 1,
          topic: "Histograms, ogives & standard deviation"
        },
        {
          type: "mc",
          text: "Data: 3, 3, 3, 3, 3. The standard deviation is:",
          options: ["1", "3", "0", "Cannot determine"],
          answer: 2,
          topic: "Histograms, ogives & standard deviation"
        },
        {
          type: "mc",
          text: "If all data values increase by 5, the standard deviation:",
          options: ["Increases by 5", "Stays the same", "Decreases by 5", "Doubles"],
          answer: 1,
          topic: "Histograms, ogives & standard deviation"
        },
        {
          type: "input",
          text: "Find the standard deviation of the data set 5, 7, 7, 9, 12, correct to 2 decimal places.",
          answer: "2.37",
          topic: "Histograms, ogives & standard deviation"
        },
        {
          type: "input",
          text: "A data set of 8 values has a mean of 12. Seven of the values are 9, 10, 11, 13, 14, 15, 16. Find the 8th value.",
          answer: "8",
          topic: "Histograms, ogives & standard deviation"
        }
      ]
    },
    {
      id: 1101,
      chapter: 11,
      name: "Skewness, outliers & data interpretation",
      fullName: "Symmetric and skewed data, outlier identification, and interpretation",
      lesson: {
        heading: "Skewness, outliers, and data interpretation",
        sub: "Chapter 11 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Symmetric vs skewed data</div>
            <p>
              <strong>Symmetric:</strong> Mean ≈ Median ≈ Mode. Bell-shaped distribution.<br>
              <strong>Positively skewed (right-skewed):</strong> Mean > Median > Mode. Tail to the right. Few very high values pull the mean up.<br>
              <strong>Negatively skewed (left-skewed):</strong> Mean &lt; Median &lt; Mode. Tail to the left.
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.exp(-(x-3.2)*(x-3.2)/1.2)","c":"ac"}],"cap":"symmetric: mean = median"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.pow(x-0.2,2)*Math.exp(-(x-0.2)*1.1)*1.2","c":"ac"}],"cap":"positively skewed: mean > median"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.pow(6.2-x,2)*Math.exp(-(6.2-x)*1.1)*1.2","c":"ac"}],"cap":"negatively skewed: mean &lt; median"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">📖 Outlier identification</div>
            <p>
              <strong>IQR method:</strong> A value is an outlier if it falls outside:<br>
              <span class="math">Q1 − 1.5 × IQR</span> (lower fence) or <span class="math">Q3 + 1.5 × IQR</span> (upper fence)<br><br>
              <strong>Standard deviation method:</strong> A value is an outlier if it is more than 2σ (or sometimes 3σ) from the mean.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Choosing the right measure</div>
            <p>
              <strong>Skewed data or outliers present:</strong> Use median and IQR (more resistant).<br>
              <strong>Symmetric data, no outliers:</strong> Use mean and standard deviation (more informative).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Outlier check</div>
            <p>Q1 = 10, Q3 = 22, IQR = 12<br>
            Lower fence = 10 − 18 = −8; Upper fence = 22 + 18 = 40<br>
            Any value below −8 or above 40 is an outlier.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: How many standard deviations from the mean?</div><div class="example-step"><span class="step-num">1</span><span>Use (value − mean) ÷ σ.</span></div><div class="example-step"><span class="step-num">2</span><span>Mean 50 and σ = 6. The value 59: (59 − 50) ÷ 6 = 1,5 standard deviations above the mean.</span></div><div class="example-step"><span class="step-num">3</span><span>The value 35: (35 − 50) ÷ 6 = −2,5. It is more than 2 standard deviations below the mean, so it is unusual.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Skewness & Outlier Analyser</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter comma-separated data → five-number summary, IQR, outlier fences, skewness classification.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div style="flex:1;min-width:220px;">
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Data (comma-separated)</div>
                <input id="g11c11t2data" type="text" value="12,15,18,18,20,22,24,25,28,30,34,42" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;">
              </div>
              <button id="g11c11t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Analyse</button>
            </div>
            <div id="g11c11t2Out" style="font-size:13px;line-height:2.0;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4));}
              function med(arr){const m=Math.floor(arr.length/2);return arr.length%2===1?arr[m]:(arr[m-1]+arr[m])/2;}
              function calc(){
                const raw=document.getElementById('g11c11t2data').value;
                const out=document.getElementById('g11c11t2Out');
                const arr=raw.split(',').map(s=>parseFloat(s.trim())).filter(n=>!isNaN(n)).sort((a,b)=>a-b);
                if(arr.length<4){out.innerHTML='<span style="color:#fca5a5;">Enter at least 4 values.</span>';return;}
                const n=arr.length;
                const mean=arr.reduce((a,b)=>a+b,0)/n;
                const median=med(arr);
                const half=Math.floor(n/2);
                const lower=n%2===0?arr.slice(0,half):arr.slice(0,half);
                const upper=n%2===0?arr.slice(half):arr.slice(half+1);
                const Q1=med(lower),Q3=med(upper);
                const IQR=Q3-Q1;
                const lFence=Q1-1.5*IQR,uFence=Q3+1.5*IQR;
                const outliers=arr.filter(x=>x<lFence||x>uFence);
                let skew='symmetric';
                if(mean>median+0.5) skew='positively skewed (right-skewed) — tail to the right';
                else if(mean<median-0.5) skew='negatively skewed (left-skewed) — tail to the left';
                let html='<span style="color:rgba(221,225,240,0.62);">Sorted: ['+arr.join(', ')+']</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">n = '+n+'   Mean = '+f(mean)+'   Median = '+f(median)+'</span><br>';
                html+='<span style="color:#fcd34d;">Min = '+arr[0]+'   Q1 = '+f(Q1)+'   Median = '+f(median)+'   Q3 = '+f(Q3)+'   Max = '+arr[n-1]+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">IQR = Q3 − Q1 = '+f(IQR)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Lower fence = Q1 − 1.5×IQR = '+f(lFence)+'   Upper fence = Q3 + 1.5×IQR = '+f(uFence)+'</span><br>';
                if(outliers.length) html+='<span style="color:#fca5a5;">Outliers: ['+outliers.join(', ')+']</span><br>';
                else html+='<span style="color:#6ee7b7;">No outliers detected.</span><br>';
                html+='<span style="color:#6ee7b7;">Skewness: '+skew+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c11t2data').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g11c11t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Data: 3; 5; 6; 6; 7; 8; 9; 25</div><div class="example-step"><span class="step-num">1</span><span>Median = (6 + 7) ÷ 2 = 6,5. Q₁ = (5 + 6) ÷ 2 = 5,5; Q₃ = (8 + 9) ÷ 2 = 8,5.</span></div><div class="example-step"><span class="step-num">2</span><span>IQR = 3. Upper fence = 8,5 + 1,5 × 3 = 13, so 25 is an outlier.</span></div><div class="example-step"><span class="step-num">3</span><span>Mean = 69 ÷ 8 = 8,6 — larger than the median because the outlier pulls it up.</span></div><div class="example-step"><span class="step-num">4</span><span>The data is positively skewed; the median is the better measure of a typical value here.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> The mean is strongly affected by outliers; the median and IQR are not.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Mean = 45, Median = 50, Mode = 55. The data is:",
          options: ["Symmetric", "Positively skewed", "Negatively skewed", "Cannot determine"],
          answer: 2,
          topic: "Skewness, outliers & data interpretation"
        },
        {
          type: "mc",
          text: "Q1 = 15, Q3 = 35. IQR = 20. Upper outlier fence =",
          options: ["65", "55", "45", "70"],
          answer: 0,
          topic: "Skewness, outliers & data interpretation"
        },
        {
          type: "mc",
          text: "For skewed data with outliers, the best measure of central tendency is:",
          options: ["Mean", "Mode", "Median", "Standard deviation"],
          answer: 2,
          topic: "Skewness, outliers & data interpretation"
        },
        {
          type: "input",
          text: "Mean = 20, σ = 4. How many standard deviations from the mean is the value 30?",
          answer: "2.5",
          altAnswers: ["2,5"],
          topic: "Skewness, outliers & data interpretation"
        },
        {
          type: "mc",
          text: "In a positively skewed distribution, which is typically largest?",
          options: ["Mode", "Median", "Mean", "All equal"],
          answer: 2,
          topic: "Skewness, outliers & data interpretation"
        },
        {
          type: "input",
          text: "For the data set 12, 15, 18, 20, 22, 24, 60: find Q1, Q3, and the IQR, then state whether 60 is an outlier using the 1.5×IQR rule. Answer 'yes' or 'no'.",
          answer: "yes",
          topic: "Skewness, outliers & data interpretation"
        },
        { type: "input", text: "A data set has Q1 = 20, median 25 and Q3 = 40. What is the smallest whole number that would count as an upper outlier?", answer: "71", topic: "Skewness, outliers & data interpretation" }
      ]
    },
    {
      id: 1102,
      chapter: 11,
      name: "Comparing datasets with standard deviation",
      fullName: "Using standard deviation to interpret and compare the spread of two or more datasets",
      lesson: {
        heading: "Comparing datasets using standard deviation",
        sub: "Chapter 11 · Topic 3",
        body: `
          <p>CAPS emphasises <strong>interpreting</strong> standard deviation, not just calculating it. A common exam task is comparing two datasets (e.g. two classes' test marks) using both mean and standard deviation together.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Interpreting standard deviation</div>
            <p>
              • A <strong>small</strong> σ means data is clustered tightly around the mean (consistent, predictable).<br>
              • A <strong>large</strong> σ means data is spread widely (variable, less predictable).<br>
              • Two datasets can have the <em>same mean</em> but very different spreads — σ tells the difference.<br>
              • Always interpret σ <em>in context</em>: "Class A's marks (σ = 4) were more consistent than Class B's (σ = 11)."
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Health, social & economic contexts</div>
            <p>
              CAPS explicitly wants statistics problems drawn from health, social, economic, cultural, political and environmental contexts — e.g. comparing rainfall consistency between two towns, blood pressure readings, or household income spread between two regions.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Comparing two classes</div>
            <p>Class A marks: mean = 62, σ = 4.2. Class B marks: mean = 62, σ = 11.5.<br>
            Both classes averaged the same mark, but Class A's marks were far more <strong>consistent</strong> (clustered near 62), while Class B had a much wider spread — some learners did very well, others very poorly.</p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":200,"h":120,"view":[20,-0.005,104,0.1],"pad":12,"axes":{"x":" ","y":" ","o":false,"tx":20},"fn":[{"f":"Math.exp(-((x-62)**2)/(2*4.2*4.2))/(4.2*2.5066)","c":"ac"}],"asym":[["x",62]],"cap":"Class A: σ = 4,2"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":200,"h":120,"view":[20,-0.005,104,0.1],"pad":12,"axes":{"x":" ","y":" ","o":false,"tx":20},"fn":[{"f":"Math.exp(-((x-62)**2)/(2*11.5*11.5))/(11.5*2.5066)","c":"ac"}],"asym":[["x",62]],"cap":"Class B: σ = 11,5"}'></div></div>


          <div class="tip-box"><span class="tip-icon">💡</span><span>Never compare raw standard deviations of datasets with very different means or units without also considering the mean — always interpret spread relative to context.</span></div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Within one standard deviation: 10; 12; 14; 16; 18</div><div class="example-step"><span class="step-num">1</span><span>Mean = 70 ÷ 5 = 14. Squared deviations: 16; 4; 0; 4; 16, with a sum of 40.</span></div><div class="example-step"><span class="step-num">2</span><span>σ = √(40 ÷ 5) = √8 = 2,83.</span></div><div class="example-step"><span class="step-num">3</span><span>One standard deviation on each side: 14 − 2,83 = 11,17 and 14 + 2,83 = 16,83.</span></div><div class="example-step"><span class="step-num">4</span><span>The values between them are 12, 14 and 16, so 3 of the 5 values.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A missing value first, then σ: four values have a mean of 8. Three of them are 6, 7 and 9</div><div class="example-step"><span class="step-num">1</span><span>The total is 4 × 8 = 32, so the fourth value is 32 − 22 = 10.</span></div><div class="example-step"><span class="step-num">2</span><span>Squared deviations from 8: 4; 1; 1; 4, with a sum of 10.</span></div><div class="example-step"><span class="step-num">3</span><span>σ = √(10 ÷ 4) = 1,58.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Two-Dataset Comparison Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two comma-separated datasets — compare their means and standard deviations.</p>
            <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Dataset A</div>
                <input id="g11c11t3a" type="text" value="58,60,61,62,63,64,66" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Dataset B</div>
                <input id="g11c11t3b" type="text" value="30,45,50,62,70,85,92" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;">
              </div>
              <button id="g11c11t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;align-self:flex-start;">Compare</button>
            </div>
            <div id="g11c11t3Out" style="font-size:13px;line-height:2.0;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(4);}
              function stats(arr){
                const n=arr.length,mean=arr.reduce((a,b)=>a+b,0)/n;
                const variance=arr.reduce((a,b)=>a+(b-mean)*(b-mean),0)/n;
                return {n,mean,variance,sigma:Math.sqrt(variance)};
              }
              function calc(){
                const out=document.getElementById('g11c11t3Out');
                const A=document.getElementById('g11c11t3a').value.split(',').map(s=>parseFloat(s.trim())).filter(x=>!isNaN(x));
                const B=document.getElementById('g11c11t3b').value.split(',').map(s=>parseFloat(s.trim())).filter(x=>!isNaN(x));
                if(A.length<2||B.length<2){out.innerHTML='<span style="color:#fca5a5;">Enter at least 2 values in each dataset.</span>';return;}
                const sa=stats(A),sb=stats(B);
                let html='<span style="color:#fcd34d;">Dataset A: n='+sa.n+', mean='+f(sa.mean)+', σ='+f(sa.sigma)+'</span><br>';
                html+='<span style="color:#a5b4fc;">Dataset B: n='+sb.n+', mean='+f(sb.mean)+', σ='+f(sb.sigma)+'</span><br>';
                if(Math.abs(sa.mean-sb.mean)<0.01) html+='<span style="color:rgba(221,225,240,0.62);">Both datasets have essentially the same mean, but ';
                else html+='<span style="color:rgba(221,225,240,0.62);">The means differ, but ';
                if(sa.sigma<sb.sigma) html+='Dataset A is more consistent (smaller σ) — its values cluster closer to the mean than Dataset B.</span>';
                else if(sb.sigma<sa.sigma) html+='Dataset B is more consistent (smaller σ) — its values cluster closer to the mean than Dataset A.</span>';
                else html+='both datasets have identical spread (equal σ).</span>';
                out.innerHTML=html;
              }
              ['g11c11t3a','g11c11t3b'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g11c11t3Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Class A: mean 55, σ = 4. Class B: mean 55, σ = 12</div><div class="example-step"><span class="step-num">1</span><span>Both classes have the same average performance.</span></div><div class="example-step"><span class="step-num">2</span><span>Class B’s marks are much more spread out; class A is more consistent.</span></div><div class="example-step"><span class="step-num">3</span><span>A mark of 65 is (65 − 55) ÷ 4 = 2,5 standard deviations above the mean in class A, but only (65 − 55) ÷ 12 = 0,83 in class B.</span></div><div class="example-step"><span class="step-num">4</span><span>So 65 is an outstanding mark in class A but an ordinary good mark in class B.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> A larger standard deviation means more spread, not a better or worse average.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Two classes have the same mean test mark, but Class X has σ = 3 and Class Y has σ = 14. Which class had more consistent marks?",
          options: ["Class X", "Class Y", "Both equally consistent", "Cannot tell without the marks"],
          answer: 0,
          topic: "Comparing datasets with standard deviation"
        },
        {
          type: "mc",
          text: "A large standard deviation indicates that the data is:",
          options: ["Tightly clustered around the mean", "Widely spread out from the mean", "All equal to the mean", "Negatively valued"],
          answer: 1,
          topic: "Comparing datasets with standard deviation"
        },
        {
          type: "input",
          text: "Two towns' monthly rainfall (mm): Town P: 40,42,41,39,43,40 and Town Q: 10,70,15,65,20,80. Which town (P or Q) has the smaller standard deviation? Answer 'P' or 'Q'.",
          answer: "P",
          topic: "Comparing datasets with standard deviation"
        },
        {
          type: "mc",
          text: "CAPS recommends statistics problems be set in contexts such as:",
          options: ["Health, social, economic, cultural, political and environmental issues", "Only sports statistics", "Only financial statistics", "Purely abstract number sets with no context"],
          answer: 0,
          topic: "Comparing datasets with standard deviation"
        },
        {
          type: "mc",
          text: "Dataset A has mean 50, σ = 2. Dataset B has mean 50, σ = 9. A value of 54 would be considered:",
          options: ["Unusual in Dataset A, ordinary in Dataset B", "Unusual in both", "Ordinary in both", "Unusual in Dataset B, ordinary in Dataset A"],
          answer: 0,
          topic: "Comparing datasets with standard deviation"
        },
        {
          type: "input",
          text: "Class P scores: 50, 52, 54, 56, 58. Class Q scores: 20, 40, 54, 68, 88. Both classes have the same mean (54). Calculate σ for each class and find σ_Q − σ_P, correct to 2 decimal places.",
          answer: "20.43",
          topic: "Comparing datasets with standard deviation"
        },
        { type: "input", text: "Five values have a mean of 10. Four of them are 8, 9, 11 and 12. Find the standard deviation of all five values, to 2 decimal places.", answer: "1.41", altAnswers: ["1,41","√2"], topic: "Comparing datasets with standard deviation" }
      ]
    },
    {
      id: 1103,
      chapter: 11,
      name: "Standard deviation from a frequency table",
      fullName: "Calculating the mean, variance, and standard deviation of ungrouped data given in a frequency table",
      lesson: {
        heading: "Standard deviation from a frequency table",
        sub: "Chapter 11 · Topic 4",
        body: `
          <p>Data is often given as a <strong>frequency table</strong> rather than a raw list. CAPS allows the use of a calculator's built-in statistical mode, but you must understand what it is computing.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Mean and standard deviation with frequencies</div>
            <p>
              For values xᵢ with frequencies fᵢ (n = Σfᵢ):<br>
              <span class="math">x̄ = Σ(fᵢxᵢ) / Σfᵢ</span><br>
              <span class="math">σ = √( Σfᵢ(xᵢ − x̄)² / Σfᵢ )</span><br><br>
              Each deviation is weighted by how many times that value occurs.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Frequency table</div>
            <p>Marks out of 10: value 6 (freq 2), 7 (freq 5), 8 (freq 8), 9 (freq 3), 10 (freq 2). n = 20<br>
            Σfx = 6(2)+7(5)+8(8)+9(3)+10(2) = 12+35+64+27+20 = 158<br>
            Mean = 158/20 = 7.9<br>
            Σf(x−x̄)² = 2(1.9)²+5(0.9)²+8(0.1)²+3(1.1)²+2(2.1)² ≈ 7.22+4.05+0.08+3.63+8.82 = 23.8<br>
            σ = √(23.8/20) ≈ √1.19 ≈ 1.09</p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>On a calculator, entering data with frequencies (e.g. as a "FREQ" column in STAT mode) gives x̄ and σ directly — you should still know how to build the table by hand for full-mark method questions.</span></div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Find a missing frequency: value 2 (freq 3), 5 (freq x) and 8 (freq 1), with a mean of 4</div><div class="example-step"><span class="step-num">1</span><span>Σfx = 2(3) + 5x + 8(1) = 14 + 5x, and Σf = 4 + x.</span></div><div class="example-step"><span class="step-num">2</span><span>Mean = 4: 14 + 5x = 4(4 + x) = 16 + 4x.</span></div><div class="example-step"><span class="step-num">3</span><span>x = 2, so the value 5 occurs twice.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Frequency Table Standard Deviation Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter value:frequency pairs separated by commas (e.g. 6:2,7:5,8:8).</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div style="flex:1;min-width:220px;">
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Value:Frequency pairs</div>
                <input id="g11c11t4data" type="text" value="6:2,7:5,8:8,9:3,10:2" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;">
              </div>
              <button id="g11c11t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g11c11t4Out" style="font-size:13px;line-height:2.0;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(4);}
              function calc(){
                const raw=document.getElementById('g11c11t4data').value;
                const out=document.getElementById('g11c11t4Out');
                const pairs=raw.split(',').map(p=>{
                  const parts=p.split(':').map(s=>parseFloat(s.trim()));
                  return {x:parts[0],freq:parts[1]};
                }).filter(p=>!isNaN(p.x)&&!isNaN(p.freq)&&p.freq>0);
                if(pairs.length<2){out.innerHTML='<span style="color:#fca5a5;">Enter at least 2 value:frequency pairs, e.g. 6:2,7:5.</span>';return;}
                const n=pairs.reduce((a,p)=>a+p.freq,0);
                const sumfx=pairs.reduce((a,p)=>a+p.freq*p.x,0);
                const mean=sumfx/n;
                const sumfd2=pairs.reduce((a,p)=>a+p.freq*(p.x-mean)*(p.x-mean),0);
                const variance=sumfd2/n;
                const sigma=Math.sqrt(variance);
                let table='<table style="border-collapse:collapse;font-size:12px;margin:8px 0;">';
                table+='<tr><th style="padding:3px 8px;color:rgba(221,225,240,0.62);border-bottom:1px solid rgba(99,102,241,0.20);">x</th><th style="padding:3px 8px;color:rgba(221,225,240,0.62);border-bottom:1px solid rgba(99,102,241,0.20);">f</th><th style="padding:3px 8px;color:rgba(221,225,240,0.62);border-bottom:1px solid rgba(99,102,241,0.20);">fx</th><th style="padding:3px 8px;color:rgba(221,225,240,0.62);border-bottom:1px solid rgba(99,102,241,0.20);">f(x−x̄)²</th></tr>';
                pairs.forEach(p=>{table+='<tr><td style="padding:3px 8px;color:#fcd34d;text-align:center;">'+p.x+'</td><td style="padding:3px 8px;color:rgba(221,225,240,0.70);text-align:center;">'+p.freq+'</td><td style="padding:3px 8px;color:rgba(221,225,240,0.70);text-align:center;">'+(p.freq*p.x)+'</td><td style="padding:3px 8px;color:rgba(221,225,240,0.70);text-align:center;">'+f(p.freq*(p.x-mean)*(p.x-mean))+'</td></tr>';});
                table+='</table>';
                let html=table;
                html+='<span style="color:rgba(221,225,240,0.62);">n = Σf = '+n+'   Σfx = '+sumfx+'</span><br>';
                html+='<span style="color:#fcd34d;">Mean x̄ = Σfx/n = '+f(mean)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Σf(x−x̄)² = '+f(sumfd2)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Variance σ² = '+f(variance)+'   Standard deviation σ = '+f(sigma)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c11t4data').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g11c11t4Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Find the standard deviation: x = 1; 2; 3; 4 with frequencies 2; 5; 8; 5</div><div class="example-step"><span class="step-num">1</span><span>n = 20; Σfx = 2 + 10 + 24 + 20 = 56; mean = 2,8.</span></div><div class="example-step"><span class="step-num">2</span><span>Σf(x − x̄)² = 2(3,24) + 5(0,64) + 8(0,04) + 5(1,44) = 6,48 + 3,2 + 0,32 + 7,2 = 17,2.</span></div><div class="example-step"><span class="step-num">3</span><span>Variance = 17,2 ÷ 20 = 0,86.</span></div><div class="example-step"><span class="step-num">4</span><span>σ = √0,86 = 0,93.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Divide by the total frequency (20), not by the number of rows in the table (4).</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "For a frequency table, the mean is calculated as:",
          options: ["Σ(fx) / Σf", "Σx / n", "Σf / Σx", "Σ(x − x̄)² / n"],
          answer: 0,
          topic: "Standard deviation from a frequency table"
        },
        {
          type: "input",
          text: "Values 4 (freq 3) and 8 (freq 2). Find the mean.",
          answer: "5.6",
          topic: "Standard deviation from a frequency table"
        },
        {
          type: "mc",
          text: "In the formula σ = √(Σf(x−x̄)²/Σf), the frequency f represents:",
          options: ["How many times each value x occurs", "The class width", "The rank of each value", "The cumulative frequency"],
          answer: 0,
          topic: "Standard deviation from a frequency table"
        },
        {
          type: "input",
          text: "Values: 2 (freq 1), 4 (freq 2), 6 (freq 1). Find the standard deviation (to 2 decimal places).",
          answer: "1.41",
          topic: "Standard deviation from a frequency table"
        },
        {
          type: "mc",
          text: "A calculator's statistical (STAT/FREQ) mode is used for frequency table data mainly to:",
          options: ["Compute x̄ and σ directly without manual summation", "Draw a histogram automatically", "Skip the need for a mean altogether", "Convert frequencies into percentages only"],
          answer: 0,
          topic: "Standard deviation from a frequency table"
        },
        {
          type: "input",
          text: "A frequency table has value 4 (freq 3), value 10 (freq x), value 13 (freq 2), and the mean of all the data is 8. Find x.",
          answer: "1",
          topic: "Standard deviation from a frequency table"
        },
        {
          type: "input",
          text: "Frequency table: value 4 (freq 3), value 10 (freq 1), value 13 (freq 2). Find the standard deviation, correct to 2 decimal places.",
          answer: "4.12",
          topic: "Standard deviation from a frequency table"
        },
        { type: "input", text: "A data set has a mean of 20 and a standard deviation of 3. Every value is doubled and then 5 is added. What is the new standard deviation?", answer: "6", topic: "Standard deviation from a frequency table" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 11 Workbook — Statistics",
    questions: [
      {
        number: 1,
        text: "Test scores: 12, 15, 18, 18, 20, 22, 24, 25, 28, 30, 34, 42.",
        parts: [
          { label: "a", text: "Calculate the mean and median.", marks: 3 },
          { label: "b", text: "Find the five-number summary.", marks: 4 },
          { label: "c", text: "Calculate the IQR and identify any outliers.", marks: 3 },
          { label: "d", text: "Describe the skewness. Justify using the relationship between mean and median.", marks: 2 }
        ]
      },
      {
        number: 2,
        text: "The following grouped data shows the time (minutes) learners spend on homework:",
        parts: [
          { label: "", text: "| Time | 0–20 | 20–40 | 40–60 | 60–80 | 80–100 |\n| Freq | 3 | 8 | 14 | 10 | 5 |", marks: 0 },
          { label: "a", text: "Draw a histogram.", marks: 3 },
          { label: "b", text: "Complete the cumulative frequency table.", marks: 2 },
          { label: "c", text: "Draw the ogive and estimate the median from it.", marks: 4 },
          { label: "d", text: "Estimate the percentage of learners who spend more than 70 minutes.", marks: 2 }
        ]
      },
      {
        number: 3,
        text: "An ogive (cumulative frequency curve) has been plotted for the ages of 60 runners in a marathon, passing through the following points (upper class boundary ; cumulative frequency):",
        parts: [
          { label: "", text: "(10 ; 0), (20 ; 4), (30 ; 14), (40 ; 32), (50 ; 48), (60 ; 56), (70 ; 60)", marks: 0 },
          { label: "a", text: "Using the ogive, estimate the median age. (Read off where cumulative frequency = 30, interpolating between the two nearest plotted points.)", marks: 3 },
          { label: "b", text: "Estimate Q1 and Q3 from the ogive (read off at cumulative frequency = 15 and 45), and hence the IQR.", marks: 4 },
          { label: "c", text: "Estimate the number of runners older than 50.", marks: 2 }
        ]
      },
      { number: 4, text: "<strong>Exam-style question</strong> — Data set: 3; 5; 6; 8; 9; 11. A second data set gives the times (in minutes) 30 learners took to finish a task: 0 ≤ t &lt; 10: 4; 10 ≤ t &lt; 20: 9; 20 ≤ t &lt; 30: 12; 30 ≤ t &lt; 40: 5.", parts: [{ label: "a", text: "Calculate the mean of 3; 5; 6; 8; 9; 11.", marks: 1 }, { label: "b", text: "Calculate the standard deviation of this data set. Show your working in a table.", marks: 4 }, { label: "c", text: "How many of the values lie within one standard deviation of the mean?", marks: 2 }, { label: "d", text: "Estimate the mean time from the grouped data.", marks: 3 }, { label: "e", text: "Write down the modal class and the class in which the median lies.", marks: 2 }, { label: "f", text: "If every value in the first data set is increased by 5, what happens to the mean and to the standard deviation?", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "Mean=(12+15+18+18+20+22+24+25+28+30+34+42)/12=288/12=24; Median=(22+24)/2=23",
        b: "Min=12; Q1=18; Median=23; Q3=29; Max=42",
        c: "IQR=11; Lower fence=18−16.5=1.5; Upper fence=29+16.5=45.5; 42 is NOT an outlier (42<45.5)",
        d: "Mean(24)>Median(23) → slight positive skew (tail to the right, pulled by 42)"
      },
      2: {
        a: "Bars at heights 3,8,14,10,5 for intervals 0–20, 20–40, 40–60, 60–80, 80–100",
        b: "Cum freq: 3, 11, 25, 35, 40",
        c: "Plot (20,3),(40,11),(60,25),(80,35),(100,40); median at cum freq 20 → read off ≈ 53 min",
        d: "At 70 min: read cum freq ≈ 30; remaining = 40−30=10; 10/40=25%"
      },
      3: {
        a: "n=60, median position = 30th value. 30 lies between (30;14) and (40;32): fraction=(30−14)/(32−14)=16/18; median ≈ 30 + (16/18)×10 ≈ 38.9 years",
        b: "Q1 position=15th value, between (30;14) and (40;32): fraction=(15−14)/18=1/18; Q1 ≈ 30 + (1/18)×10 ≈ 30.6. Q3 position=45th value, between (40;32) and (50;48): fraction=(45−32)/16=13/16; Q3 ≈ 40 + (13/16)×10 ≈ 48.1. IQR ≈ 48.1 − 30.6 = 17.5",
        c: "Cumulative frequency at 50 is 48, so runners older than 50 = 60 − 48 = 12"
      },
      4: { a: "42 ÷ 6 = 7", b: "Deviations −4; −2; −1; 1; 2; 4; squares 16; 4; 1; 1; 4; 16 (sum 42); σ² = 42/6 = 7; σ = √7 = 2,65", c: "7 ± 2,65 gives 4,35 to 9,65: the values 5; 6; 8; 9, so 4 values", d: "Midpoints 5; 15; 25; 35: (4×5 + 9×15 + 12×25 + 5×35)/30 = 630/30 = 21 minutes", e: "Modal class 20 ≤ t &lt; 30; the median (15th–16th value) also lies in 20 ≤ t &lt; 30 (cumulative frequencies 4; 13; 25; 30)", f: "The mean increases by 5 (to 12); the standard deviation stays the same (2,65)" }
    }
  }
});
