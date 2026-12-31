// Math Magician — Grade 10, Chapter 10
// Statistics

MathMagician.registerChapter(10, {
  topics: [
    {
      id: 1000,
      chapter: 10,
      name: "Measures of central tendency",
      fullName: "Collecting data, measures of central tendency, and grouping data",
      lesson: {
        heading: "Central tendency and grouping data",
        sub: "Chapter 10 · Topic 1",
        body: `
          <p><strong>Statistics</strong> involves collecting, organising, displaying, and interpreting data.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Measures of central tendency</div>
            <p>
              <strong>Mean (x̄):</strong> sum of values ÷ number of values<br>
              <strong>Median:</strong> middle value when data is ordered (average of two middle values if even)<br>
              <strong>Mode:</strong> most frequently occurring value (may be none or multiple)
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Grouped data</div>
            <p>When data is grouped in class intervals, we use <strong>midpoints</strong> of each interval to estimate the mean.<br>
            Estimated mean = Σ(midpoint × frequency) / Σfrequency<br><br>
            The <strong>modal class</strong> is the class interval with the highest frequency.</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>Data: 4, 7, 7, 9, 12, 15, 18<br>
            Mean = (4+7+7+9+12+15+18)/7 = 72/7 ≈ 10,3<br>
            Median = 9 (4th value of 7)<br>
            Mode = 7</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Histograms</div>
            <p>A <strong>histogram</strong> shows grouped data. Each bar stands on a class interval and its height is the frequency. The bars <strong>touch</strong>, because the classes follow on from each other with no gaps.</p>
          </div>
          <div class="mf-fig" data-fig='{"t":"hist","classes":[[0,10,3],[10,20,7],[20,30,12],[30,40,6],[40,50,2]],"hi":2,"xlab":"Time t (min)","ylab":"Frequency","cap":"The modal class 20 ≤ t &lt; 30 is the tallest bar."}'></div>
          <div class="example-box">
            <div class="example-box-title">✏️ Example: estimate the mean, modal class and median class</div>
            <div class="math-block">Time t (min)    f    midpoint   f × midpoint
0 ≤ t &lt; 10       3       5          15
10 ≤ t &lt; 20      7      15         105
20 ≤ t &lt; 30     12      25         300
30 ≤ t &lt; 40      6      35         210
40 ≤ t &lt; 50      2      45          90
Total           30                    720</div>
            <p>Estimated mean = 720 ÷ 30 = <strong>24 min</strong><br>
            Modal class: <strong>20 ≤ t &lt; 30</strong> (highest frequency)<br>
            Median: n = 30, so it lies between the 15th and 16th values. The cumulative frequencies are 3, 10, 22, … so both are in the class <strong>20 ≤ t &lt; 30</strong>.</p>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Work with the total: total = mean × number of values</div><div class="example-step"><span class="step-num">1</span><span>The mean of 4 values is 9, so their total is 36. A value of 19 is added: the new total is 55 and the new mean is 55 ÷ 5 = 11.</span></div><div class="example-step"><span class="step-num">2</span><span>The mean of 5 values is 8 and four of them are 6, 11, 7 and 5. The total is 40, so the fifth value is 40 − 29 = 11.</span></div><div class="example-step"><span class="step-num">3</span><span>Five different positive whole numbers have a mean of 9 and a median of 7. To make the biggest one as large as possible, make the others as small as possible: 1; 2; 7; 8. The biggest is 45 − 18 = 27.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>The midpoint of a class is (lower value + upper value) ÷ 2. For the class 0–9 it is (0 + 9) ÷ 2 = 4,5, and for 0 ≤ x &lt; 10 it is 5.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Mean, Median & Mode Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter comma-separated values — get all measures of central tendency instantly.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div style="flex:1;min-width:200px;">
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Data values (comma separated)</div>
                <input id="g10c10data" type="text" value="4, 7, 7, 9, 12, 15, 18"
                  style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;">
              </div>
              <button id="g10c10Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g10c10Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function run(){
                const raw=document.getElementById('g10c10data').value;
                const out=document.getElementById('g10c10Out');
                const vals=raw.split(',').map(s=>parseFloat(s.trim())).filter(x=>!isNaN(x));
                if(vals.length<1){out.innerHTML='<span style="color:#fca5a5;">Enter at least one value.</span>';return;}
                const sorted=[...vals].sort((a,b)=>a-b);
                const n=vals.length;
                const mean=vals.reduce((s,x)=>s+x,0)/n;
                const mid=Math.floor(n/2);
                const median=n%2===1?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
                const freq={};
                vals.forEach(x=>freq[x]=(freq[x]||0)+1);
                const maxF=Math.max(...Object.values(freq));
                const modes=Object.keys(freq).filter(k=>freq[k]===maxF).map(Number).sort((a,b)=>a-b);
                const modeStr=maxF===1?'None (all values unique)':modes.join(', ');
                let html='<span style="color:rgba(221,225,240,0.62);">Sorted: </span><span style="color:rgba(221,225,240,0.62);">'+sorted.join(', ')+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">n = '+n+' values</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Mean x̄ = sum/n = '+(vals.reduce((s,x)=>s+x,0).toFixed(2))+'/'+n+' = </span><span style="color:#6ee7b7;">'+mean.toFixed(4).replace(/\.?0+$/,'')+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Median = </span><span style="color:#6ee7b7;">'+median+(n%2===0?' (avg of '+sorted[mid-1]+' and '+sorted[mid]+')':'')+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Mode = </span><span style="color:#6ee7b7;">'+modeStr+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c10Btn').addEventListener('click',run);
              document.getElementById('g10c10data').addEventListener('keydown',e=>{if(e.key==='Enter')run();});
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Always sort your data first — finding the median and mode from an unsorted list is error-prone. A quick ascending sort takes seconds and prevents mistakes.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Data: 3, 8, 5, 12, 7, 5. The mode is:",
          options: ["3", "5", "7", "8"],
          answer: 1,
          topic: "Measures of central tendency"
        },
        {
          type: "input",
          text: "Data: 10, 14, 9, 17, 5. Find the median.",
          answer: "10",
          topic: "Measures of central tendency"
        },
        {
          type: "mc",
          text: "Data: 2, 4, 6, 8, 10. The mean is:",
          options: ["5", "6", "7", "8"],
          answer: 1,
          topic: "Measures of central tendency"
        },
        {
          type: "mc",
          text: "For grouped data, the estimated mean uses:",
          options: ["Actual values", "Upper bounds", "Midpoints of intervals", "Lower bounds"],
          answer: 2,
          topic: "Measures of central tendency"
        },
        {
          type: "input",
          text: "The mean of 5 values is 12. One value of 14 is removed. Find the new mean.",
          answer: "11,5",
          altAnswers: ["11,5"],
          topic: "Measures of central tendency"
        },
        {
          type: "input",
          text: "The mean of 6 numbers is 15. Five of the numbers are 12, 18, 9, 20, and 14. Find the sixth number.",
          answer: "17",
          topic: "Measures of central tendency"
        },
        {
          type: "input",
          text: "A grouped frequency table has class intervals 0–9 (freq 2), 10–19 (freq 6), 20–29 (freq 8), 30–39 (freq 4). Estimate the mean using midpoints.",
          answer: "21,5",
          altAnswers: ["21,5"],
          topic: "Measures of central tendency"
        },
      {"type": "input", "text": "Grouped data: 0 ≤ x < 10, f = 4;  10 ≤ x < 20, f = 6;  20 ≤ x < 30, f = 10. Estimate the mean.", "answer": "18", "topic": "Measures of central tendency"},
      {"type": "mc", "text": "For the same table (f = 4, 6, 10), the modal class is:", "options": ["0 ≤ x < 10", "10 ≤ x < 20", "20 ≤ x < 30", "There is none"], "answer": 2, "topic": "Measures of central tendency"},
      {"type": "mc", "text": "Why do the bars of a histogram touch?", "options": ["The classes follow on with no gaps", "To save space", "Because the frequencies are equal", "They only touch for discrete data"], "answer": 0, "topic": "Measures of central tendency"},
      {"type": "mc", "text": "40 times are grouped: 0–10: 5,  10–20: 12,  20–30: 15,  30–40: 8. In which class does the median lie?", "options": ["0 ≤ t < 10", "10 ≤ t < 20", "20 ≤ t < 30", "30 ≤ t < 40"], "answer": 2, "topic": "Measures of central tendency"},
        { type: "input", text: "Five different positive whole numbers have a mean of 12 and a median of 10. What is the largest possible value of the biggest number?", answer: "36", topic: "Measures of central tendency" }
      ]
    },
    {
      id: 1001,
      chapter: 10,
      name: "Dispersion & five-number summary",
      fullName: "Measures of dispersion, five-number summary, and box-and-whisker plots",
      lesson: {
        heading: "Dispersion and the five-number summary",
        sub: "Chapter 10 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Measures of dispersion</div>
            <p>
              <strong>Range:</strong> maximum − minimum<br>
              <strong>Interquartile range (IQR):</strong> Q3 − Q1<br>
              <strong>Variance:</strong> average of squared deviations from the mean<br>
              <strong>Standard deviation (σ):</strong> √variance — most useful; same units as data
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Five-number summary</div>
            <p>
              1. Minimum (min)<br>
              2. First quartile (Q1) — median of lower half<br>
              3. Median (Q2)<br>
              4. Third quartile (Q3) — median of upper half<br>
              5. Maximum (max)<br><br>
              Used to draw a <strong>box-and-whisker plot</strong>.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Five-number summary</div>
            <p>Data (ordered): 2, 5, 7, 8, 11, 14, 16, 20<br>
            Min = 2, Max = 20<br>
            Median = (8+11)/2 = 9,5<br>
            Q1 = median of {2, 5, 7, 8} = (5+7)/2 = 6<br>
            Q3 = median of {11, 14, 16, 20} = (14+16)/2 = 15<br>
            IQR = 15 − 6 = 9</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Outliers</div>
            <p>A data point is a suspected outlier if it is more than 1,5 × IQR below Q1 or above Q3.</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Percentiles and the semi-interquartile range</div>
            <p>The <strong>p-th percentile</strong> is the value below which p% of the ordered data lies. Q1 is the 25th percentile, the median is the 50th and Q3 is the 75th.<br><strong>Semi-interquartile range</strong> = ½(Q3 − Q1), half of the IQR.</p>
          </div>
          <div class="mf-fig" data-fig='{"t":"box","five":[2,6,9.5,15,20],"min":0,"max":20,"step":2,"cap":"Q1 = 25th percentile, median = 50th, Q3 = 75th: each part holds a quarter of the data."}'></div>
          <div class="example-box">
            <div class="example-box-title">✏️ Example: percentiles</div>
            <p>Thandi's test mark is at the 80th percentile. This means 80% of the class scored lower than she did; it does <em>not</em> mean she scored 80%.<br>For the data above, IQR = 15 − 6 = 9, so the semi-interquartile range = 9 ÷ 2 = <strong>4,5</strong>.</p>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Test for an outlier: Q1 = 18 and Q3 = 30</div><div class="example-step"><span class="step-num">1</span><span>IQR = 30 − 18 = 12, and 1,5 × IQR = 18.</span></div><div class="example-step"><span class="step-num">2</span><span>Lower fence = Q1 − 18 = 0. Upper fence = Q3 + 18 = 48.</span></div><div class="example-step"><span class="step-num">3</span><span>A value of 52 is above 48, so it is an outlier. A value of 45 is not.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Five-Number Summary Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter comma-separated values — get min, Q1, median, Q3, max, IQR, and outlier check.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div style="flex:1;min-width:200px;">
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Data values (comma separated)</div>
                <input id="g10c10t2data" type="text" value="2, 5, 7, 8, 11, 14, 16, 20"
                  style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;">
              </div>
              <button id="g10c10t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Analyse</button>
            </div>
            <div id="g10c10t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function med(arr){const m=Math.floor(arr.length/2);return arr.length%2===1?arr[m]:(arr[m-1]+arr[m])/2;}
              function run(){
                const raw=document.getElementById('g10c10t2data').value;
                const out=document.getElementById('g10c10t2Out');
                const vals=raw.split(',').map(s=>parseFloat(s.trim())).filter(x=>!isNaN(x));
                if(vals.length<4){out.innerHTML='<span style="color:#fca5a5;">Enter at least 4 values for a meaningful five-number summary.</span>';return;}
                const s=[...vals].sort((a,b)=>a-b);
                const n=s.length;
                const mn=s[0],mx=s[n-1];
                const Q2=med(s);
                const lower=n%2===1?s.slice(0,Math.floor(n/2)):s.slice(0,n/2);
                const upper=n%2===1?s.slice(Math.floor(n/2)+1):s.slice(n/2);
                const Q1=med(lower),Q3=med(upper);
                const IQR=Q3-Q1;
                const range=mx-mn;
                const fenceL=Q1-1.5*IQR,fenceH=Q3+1.5*IQR;
                const outliers=s.filter(x=>x<fenceL||x>fenceH);
                let html='<span style="color:rgba(221,225,240,0.62);">Sorted: </span><span style="color:rgba(221,225,240,0.62);">'+s.join(', ')+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Min = </span><span style="color:#fcd34d;">'+mn+'</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">Q1 = </span><span style="color:#fcd34d;">'+Q1+'</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">Median Q2 = </span><span style="color:#6ee7b7;">'+Q2+'</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">Q3 = </span><span style="color:#fcd34d;">'+Q3+'</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">Max = </span><span style="color:#fcd34d;">'+mx+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">IQR = Q3 − Q1 = '+Q3+' − '+Q1+' = </span><span style="color:#6ee7b7;">'+IQR+'</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">Range = </span><span style="color:#6ee7b7;">'+range+'</span><br>';
                if(outliers.length){
                  html+='<span style="color:#fca5a5;">Suspected outliers (outside ['+fenceL.toFixed(2)+'; '+fenceH.toFixed(2)+']): '+outliers.join(', ')+'</span>';
                } else {
                  html+='<span style="color:rgba(221,225,240,0.62);">No outliers (fences: ['+fenceL.toFixed(2)+'; '+fenceH.toFixed(2)+'])</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g10c10t2Btn').addEventListener('click',run);
              document.getElementById('g10c10t2data').addEventListener('keydown',e=>{if(e.key==='Enter')run();});
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>To find Q1 and Q3: split the data at the median (exclude the median itself if n is odd), then find the median of each half.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Data: 3, 7, 9, 12, 15, 20. The IQR is:",
          options: ["11", "8", "9", "13"],
          answer: 1,
          topic: "Dispersion & five-number summary"
        },
        {
          type: "input",
          text: "Data: 4, 8, 12, 16, 20. Find the range.",
          answer: "16",
          topic: "Dispersion & five-number summary"
        },
        {
          type: "mc",
          text: "For data: 2, 5, 8, 11, 14, 17, 20, 23, what is Q1?",
          options: ["5", "6,5", "8", "5,5"],
          answer: 1,
          topic: "Dispersion & five-number summary"
        },
        {
          type: "mc",
          text: "A box-and-whisker plot shows: min=5, Q1=10, median=15, Q3=22, max=30. The IQR is:",
          options: ["25", "12", "20", "15"],
          answer: 1,
          topic: "Dispersion & five-number summary"
        },
        {
          type: "mc",
          text: "Which measure of dispersion uses squared deviations?",
          options: ["Range", "IQR", "Standard deviation", "Variance"],
          answer: 3,
          topic: "Dispersion & five-number summary"
        },
        {
          type: "input",
          text: "Data (ordered): 3, 6, 9, 10, 14, 18, 21, 25, 30 (n = 9). Find the IQR.",
          answer: "15,5",
          altAnswers: ["15,5"],
          topic: "Dispersion & five-number summary"
        },
        {
          type: "mc",
          text: "A data set has Min=5, Q1=10, Median=15, Q3=20, Max=50. Using the 1,5×IQR rule, is 50 a suspected outlier?",
          options: ["Yes — 50 is above the upper fence of 35", "No — 50 is below the upper fence", "Cannot be determined", "Only the minimum can ever be an outlier"],
          answer: 0,
          topic: "Dispersion & five-number summary"
        },
      {"type": "mc", "text": "A learner's mark is at the 90th percentile. This means:", "options": ["90% of learners scored lower", "The learner scored 90%", "10% of learners scored lower", "The learner came 90th"], "answer": 0, "topic": "Dispersion & five-number summary"},
      {"type": "mc", "text": "The third quartile Q3 is the same as the:", "options": ["25th percentile", "50th percentile", "75th percentile", "100th percentile"], "answer": 2, "topic": "Dispersion & five-number summary"},
      {"type": "input", "text": "Q1 = 12 and Q3 = 30. Calculate the semi-interquartile range.", "answer": "9", "topic": "Dispersion & five-number summary"},
      {"type": "input", "text": "Data: 3, 5, 6, 8, 9, 12, 15, 18. Find the semi-interquartile range.", "answer": "4", "topic": "Dispersion & five-number summary"},
      ]
    },
    {
      id: 1002,
      chapter: 10,
      name: "Box-and-whisker diagrams",
      fullName: "Drawing and interpreting box-and-whisker plots from the five-number summary",
      lesson: {
        heading: "Box-and-whisker diagrams",
        sub: "Chapter 10 · Topic 3",
        body: `
          <p>A <strong>box-and-whisker plot</strong> (box plot) is a visual summary of the five-number summary — it shows the spread and skewness of data at a glance.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Parts of a box-and-whisker plot</div>
            <p>
              • The <strong>box</strong> stretches from Q1 to Q3 (the middle 50% of the data — the IQR).<br>
              • A line inside the box marks the <strong>median</strong> (Q2).<br>
              • <strong>Whiskers</strong> extend from the box to the minimum and maximum values.<br>
              • The plot is drawn on a numeric axis so lengths are comparable.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Reading skewness from a box plot</div>
            <p>
              • If the median is closer to Q1 and the right whisker is longer → data is <strong>positively skewed</strong> (skewed right).<br>
              • If the median is closer to Q3 and the left whisker is longer → data is <strong>negatively skewed</strong> (skewed left).<br>
              • If the box and whiskers are roughly symmetric → data is roughly <strong>symmetric</strong>.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>Five-number summary: Min = 12, Q1 = 20, Median = 24, Q3 = 30, Max = 45.<br>
            Box from 20 to 30, median line at 24. Left whisker: 20→12 (length 8). Right whisker: 30→45 (length 15).<br>
            The right whisker is much longer and the median sits closer to Q1 than Q3 → the data is <strong>positively skewed</strong>.</p>
          </div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">📈 Box-and-Whisker Plot Builder</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter comma-separated data — the plot is drawn automatically from the five-number summary, with a skewness comment.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div style="flex:1;min-width:220px;">
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Data values (comma separated)</div>
                <input id="g10c10bwdata" type="text" value="12, 18, 20, 20, 22, 24, 26, 28, 30, 33, 45"
                  style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;">
              </div>
              <button id="g10c10bwBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Draw plot</button>
            </div>
            <canvas id="g10c10bwcv" style="width:100%;max-width:560px;display:block;border-radius:8px;background:rgba(15,10,40,0.88);border:1px solid rgba(99,102,241,0.22);margin-bottom:10px;"></canvas>
            <div id="g10c10bwOut" style="font-size:14px;line-height:2.0;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function med(arr){const m=Math.floor(arr.length/2);return arr.length%2===1?arr[m]:(arr[m-1]+arr[m])/2;}
              const cv=document.getElementById('g10c10bwcv');
              const DPR=Math.min(window.devicePixelRatio||1,2);
              const W=560,H=160;
              cv.width=W*DPR;cv.height=H*DPR;
              const ctx=cv.getContext('2d');
              ctx.scale(DPR,DPR);
              function run(){
                const raw=document.getElementById('g10c10bwdata').value;
                const out=document.getElementById('g10c10bwOut');
                const vals=raw.split(',').map(s=>parseFloat(s.trim())).filter(x=>!isNaN(x));
                ctx.clearRect(0,0,W,H);
                if(vals.length<4){out.innerHTML='<span style="color:#fca5a5;">Enter at least 4 values.</span>';return;}
                const s=[...vals].sort((a,b)=>a-b);
                const n=s.length;
                const mn=s[0],mx=s[n-1],Q2=med(s);
                const lower=n%2===1?s.slice(0,Math.floor(n/2)):s.slice(0,n/2);
                const upper=n%2===1?s.slice(Math.floor(n/2)+1):s.slice(n/2);
                const Q1=med(lower),Q3=med(upper);
                const pad=40,plotW=W-2*pad;
                const range=mx-mn||1;
                const x=v=>pad+((v-mn)/range)*plotW;
                const midY=H/2,boxH=44;
                // axis
                ctx.strokeStyle='rgba(99,102,241,0.30)';ctx.lineWidth=1;
                ctx.beginPath();ctx.moveTo(pad,H-20);ctx.lineTo(W-pad,H-20);ctx.stroke();
                let _lx=-1e9,_lv=null,_up=false; // lift a label above the axis when it would collide with its neighbour
                [mn,Q1,Q2,Q3,mx].forEach(v=>{
                  ctx.strokeStyle='rgba(99,102,241,0.25)';
                  ctx.beginPath();ctx.moveTo(x(v),H-24);ctx.lineTo(x(v),H-16);ctx.stroke();
                  ctx.fillStyle='rgba(165,180,252,0.55)';ctx.font='10px monospace';ctx.textAlign='center';
                  const t=String(parseFloat(v.toFixed(2)));
                  if(t===_lv)return;
                  _up=!_up&&x(v)-_lx<ctx.measureText(t).width+8;
                  ctx.fillText(t,x(v),_up?H-28:H-6);
                  _lx=x(v);_lv=t;
                });
                // whiskers
                ctx.strokeStyle='#a5b4fc';ctx.lineWidth=2;
                ctx.beginPath();ctx.moveTo(x(mn),midY);ctx.lineTo(x(Q1),midY);ctx.stroke();
                ctx.beginPath();ctx.moveTo(x(Q3),midY);ctx.lineTo(x(mx),midY);ctx.stroke();
                [mn,mx].forEach(v=>{ctx.beginPath();ctx.moveTo(x(v),midY-10);ctx.lineTo(x(v),midY+10);ctx.stroke();});
                // box
                ctx.fillStyle='rgba(99,102,241,0.20)';
                ctx.fillRect(x(Q1),midY-boxH/2,x(Q3)-x(Q1),boxH);
                ctx.strokeStyle='#6ee7b7';ctx.lineWidth=2.5;
                ctx.strokeRect(x(Q1),midY-boxH/2,x(Q3)-x(Q1),boxH);
                // median line
                ctx.strokeStyle='#fcd34d';ctx.lineWidth=2.5;
                ctx.beginPath();ctx.moveTo(x(Q2),midY-boxH/2);ctx.lineTo(x(Q2),midY+boxH/2);ctx.stroke();

                const IQR=Q3-Q1;
                const leftW=Q1-mn, rightW=mx-Q3;
                let skew;
                if(Math.abs(leftW-rightW)<0.05*range && Math.abs((Q2-Q1)-(Q3-Q2))<0.05*(IQR||1)) skew='roughly symmetric';
                else if(rightW>leftW && (Q2-Q1)<(Q3-Q2)) skew='positively skewed (skewed right) — a longer right whisker and median closer to Q1';
                else if(leftW>rightW && (Q2-Q1)>(Q3-Q2)) skew='negatively skewed (skewed left) — a longer left whisker and median closer to Q3';
                else skew='not strongly skewed either way';

                let html='<span style="color:rgba(221,225,240,0.62);">Min='+mn+', Q1='+Q1+', Median='+Q2+', Q3='+Q3+', Max='+mx+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">IQR = '+IQR+'</span><br>';
                html+='<span style="color:#fcd34d;">Shape: '+skew+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c10bwBtn').addEventListener('click',run);
              document.getElementById('g10c10bwdata').addEventListener('keydown',e=>{if(e.key==='Enter')run();});
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>A box plot hides the individual data values but reveals spread and skewness instantly — useful for comparing two data sets (e.g. two classes' test marks) side by side.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "In a box-and-whisker plot, the box represents:",
          options: ["The full range of data", "The middle 50% of the data (IQR)", "The mode", "The mean ± standard deviation"],
          answer: 1,
          topic: "Box-and-whisker diagrams"
        },
        {
          type: "mc",
          text: "A box plot has a long right whisker and the median close to Q1. The data is:",
          options: ["Symmetric", "Negatively skewed", "Positively skewed", "Bimodal"],
          answer: 2,
          topic: "Box-and-whisker diagrams"
        },
        {
          type: "input",
          text: "Five-number summary: Min=5, Q1=10, Median=14, Q3=22, Max=30. Find the IQR.",
          answer: "12",
          topic: "Box-and-whisker diagrams"
        },
        {
          type: "mc",
          text: "The line drawn inside the box of a box-and-whisker plot represents:",
          options: ["The mean", "The mode", "The median", "Q1"],
          answer: 2,
          topic: "Box-and-whisker diagrams"
        },
        {
          type: "mc",
          text: "Two classes' box plots are compared. Class A's box is much narrower than Class B's. This means:",
          options: ["Class A has a higher mean", "Class A's marks are more consistent (less spread in the middle 50%)", "Class A has more learners", "Class A has a higher maximum"],
          answer: 1,
          topic: "Box-and-whisker diagrams"
        },
        {
          type: "input",
          text: "A box plot shows Min=8, Q1=15, Median=19, Q3=27, Max=40. Using the 1,5×IQR rule, calculate the upper outlier fence.",
          answer: "45",
          topic: "Box-and-whisker diagrams"
        },
        {
          type: "mc",
          text: "A box plot shows Min=20, Q1=30, Median=33, Q3=50, Max=90. Is the distribution positively skewed, negatively skewed, or symmetric?",
          options: ["Positively skewed (median close to Q1, long right whisker)", "Negatively skewed (median close to Q3, long left whisker)", "Roughly symmetric", "Cannot be determined from a box plot"],
          answer: 0,
          topic: "Box-and-whisker diagrams"
        }
      ]
    },
    {
      id: 1003,
      chapter: 10,
      name: "Interpreting statistics in context",
      fullName: "Using statistical summaries and graphs together to analyse and comment on real data",
      lesson: {
        heading: "Interpreting statistics in context",
        sub: "Chapter 10 · Topic 4",
        body: `
          <p>CAPS requires more than calculation — you must be able to <strong>analyse and comment</strong> on what the statistics reveal about a real situation.</p>

          <div class="def-box">
            <div class="def-box-title">📖 What to look for and compare</div>
            <p>
              • <strong>Centre:</strong> which data set has the higher mean/median — what does that mean in context?<br>
              • <strong>Spread:</strong> which data set is more consistent (smaller IQR/range)?<br>
              • <strong>Outliers:</strong> are there unusually high/low values, and could they distort the mean?<br>
              • <strong>Shape:</strong> is the data symmetric or skewed, and why might that be, given the context?
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Mean vs median — which is more reliable?</div>
            <p>The mean is affected by extreme values (outliers); the median is not. For skewed data or data with outliers, the <strong>median</strong> is usually a more reliable measure of the "typical" value.</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Comparing two classes</div>
            <p>Class A test marks: mean = 62%, IQR = 8. Class B test marks: mean = 60%, IQR = 22.<br>
            Comment: Class A performed slightly better on average, but more importantly, Class A's marks are far <strong>more consistent</strong> (smaller IQR) — most learners scored close to the mean, while Class B has much greater variation in performance.</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Effect of an outlier</div>
            <p>Salaries (in R'000s) at a small company: 18, 19, 20, 21, 22, 95 (owner).<br>
            Mean = 32,5 (pulled upward by the outlier); Median = 20,5.<br>
            The median gives a far more realistic picture of what a "typical" employee earns.</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Common exam-style comments</div>
            <p>
              • "The data is skewed because the mean is much greater/less than the median."<br>
              • "Group X has less variability than Group Y because its IQR/range is smaller."<br>
              • "The outlier at [value] increases the mean but has little effect on the median."
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: When marks change, or two groups are combined</div><div class="example-step"><span class="step-num">1</span><span>If 4 marks are added to every learner's mark, the mean also goes up by 4.</span></div><div class="example-step"><span class="step-num">2</span><span>Eight learners have a mean of 55, so the total is 440. One mark was written as 30 but should be 70: the total is 440 + 40 = 480 and the mean is 60.</span></div><div class="example-step"><span class="step-num">3</span><span>Group 1 has 12 learners with a mean of 50, and group 2 has 8 learners with a mean of 65. Add the totals: 600 + 520 = 1 120. The mean is 1 120 ÷ 20 = 56.</span></div><div class="example-step"><span class="step-num">4</span><span>Do not simply take the mean of 50 and 65, because the groups are not the same size.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>When asked to "comment", always link your statistic back to the real-world context — don't just state a number, explain what it means for the people/situation in the question.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Data set A has mean 45 and median 40. This suggests the data is:",
          options: ["Symmetric", "Skewed by some high values pulling the mean up", "Skewed by low values pulling the mean down", "Impossible"],
          answer: 1,
          topic: "Interpreting statistics in context"
        },
        {
          type: "mc",
          text: "Which measure of central tendency is LEAST affected by an outlier?",
          options: ["Mean", "Median", "Both equally affected", "Range"],
          answer: 1,
          topic: "Interpreting statistics in context"
        },
        {
          type: "mc",
          text: "Two soccer teams' goal-scoring: Team A has IQR = 1, Team B has IQR = 5 (same median). Team A's scoring is:",
          options: ["Less consistent than Team B", "More consistent than Team B", "Identical to Team B", "Impossible to compare"],
          answer: 1,
          topic: "Interpreting statistics in context"
        },
        {
          type: "input",
          text: "Data: 10, 11, 12, 13, 14, 90. Is the mean or median a more reliable 'typical' value here? Answer 'mean' or 'median'.",
          answer: "median",
          topic: "Interpreting statistics in context"
        },
        {
          type: "mc",
          text: "A company reports the 'average' salary using the mean, which is far higher than most employees earn. This is most likely because:",
          options: ["The data is symmetric", "A few very high salaries (outliers) are pulling the mean up", "The median was used instead", "There is no variation in salaries"],
          answer: 1,
          topic: "Interpreting statistics in context"
        },
        {
          type: "input",
          text: "Ages of employees at a small business: 22, 24, 25, 26, 28, 30, 62. Calculate by how much the mean exceeds the median.",
          answer: "5",
          topic: "Interpreting statistics in context"
        },
        {
          type: "mc",
          text: "Two classes wrote the same test: Class X has mean=68 and range=12. Class Y has mean=68 and range=40. Which class's marks are more tightly clustered around the mean?",
          options: ["Class X", "Class Y", "Both equally clustered", "Cannot be determined"],
          answer: 0,
          topic: "Interpreting statistics in context"
        },
        { type: "input", text: "Ten learners' marks have a mean of 64. The teacher adds 5 marks to every learner's mark. Afterwards one of the new marks, 100, is found to be wrong and is changed to 80. What is the final mean?", answer: "67", topic: "Interpreting statistics in context" },
        { type: "input", text: "Class A has 30 learners with a mean mark of 60. Class B has 20 learners with a mean mark of 70. What is the mean mark of all 50 learners?", answer: "64", topic: "Interpreting statistics in context" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 10 Workbook — Statistics",
    questions: [
      {
        number: 1,
        text: "The following marks (out of 50) were scored in a test: 34, 28, 41, 22, 34, 45, 37, 29, 41, 18, 34, 40.",
        parts: [
          { label: "a", text: "Find the mean, median, and mode.", marks: 5 },
          { label: "b", text: "Find the five-number summary.", marks: 5 },
          { label: "c", text: "Calculate the IQR.", marks: 1 },
          { label: "d", text: "Draw a box-and-whisker plot.", marks: 3 }
        ]
      },
      {
        number: 2,
        text: "The grouped frequency table shows ages of club members:",
        parts: [
          { label: "", text: "| Age | 10–19 | 20–29 | 30–39 | 40–49 | 50–59 |\n| Freq | 4 | 11 | 9 | 5 | 1 |", marks: 0 },
          { label: "a", text: "Estimate the mean age.", marks: 4 },
          { label: "b", text: "Identify the modal class.", marks: 1 },
          { label: "c", text: "How many members are there in total?", marks: 1 }
        ]
      },
      {
        number: 3,
        text: "Two Grade 10 classes wrote the same test (marks out of 100). Their five-number summaries are given below:",
        parts: [
          { label: "", text: "| | Class A | Class B |\n| Min | 40 | 30 |\n| Q1 | 50 | 45 |\n| Median | 54 | 60 |\n| Q3 | 70 | 75 |\n| Max | 95 | 90 |", marks: 0 },
          { label: "a", text: "Calculate the IQR for each class.", marks: 2 },
          { label: "b", text: "For Class A, compare the distance from Q1 to the median with the distance from the median to Q3, and compare the length of each whisker. What does this suggest about the skewness of Class A's marks?", marks: 3 },
          { label: "c", text: "Which class's marks are more consistent (a smaller spread in the middle 50%)? Justify your answer using the IQR values.", marks: 2 },
          { label: "d", text: "Class B's median sits exactly halfway between Q1 and Q3, and both whiskers are the same length. Describe the shape of Class B's distribution.", marks: 2 }
        ]
      },
      { number: 4, text: "<strong>Exam-style question</strong> — The test marks (out of 100) of 11 learners are: 45; 52; 58; 60; 61; 65; 68; 70; 74; 82; 95.", parts: [{ label: "a", text: "Calculate the mean.", marks: 2 }, { label: "b", text: "Write down the median.", marks: 1 }, { label: "c", text: "Calculate the range.", marks: 1 }, { label: "d", text: "Write down the five-number summary.", marks: 4 }, { label: "e", text: "Calculate the interquartile range.", marks: 1 }, { label: "f", text: "Draw a box-and-whisker diagram of the data.", marks: 2 }, { label: "g", text: "Compare the mean and the median, and describe the skewness of the data.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "Ordered: 18,22,28,29,34,34,34,37,40,41,41,45; Mean = 403/12 ≈ 33,6; Median=(34+34)/2=34; Mode=34",
        b: "Min=18; Q1=(28+29)/2=28,5; Median=34; Q3=(40+41)/2=40,5; Max=45",
        c: "IQR=12",
        d: "Box from 28,5 to 40,5, median line at 34, whiskers to 18 and 45"
      },
      2: {
        a: "Midpoints: 14,5; 24,5; 34,5; 44,5; 54,5; Mean=(4×14,5+11×24,5+9×34,5+5×44,5+1×54,5)/30 = (58+269,5+310,5+222,5+54,5)/30 = 914,5/30 ≈ 30,5",
        b: "Modal class: 20–29",
        c: "30 members"
      },
      3: {
        a: "Class A: IQR=70−50=20; Class B: IQR=75−45=30",
        b: "Median−Q1=54−50=4, Q3−Median=70−54=16 (median much closer to Q1); left whisker=50−40=10, right whisker=95−70=25 (right whisker far longer) → Class A's marks are positively skewed (skewed right)",
        c: "Class A — its IQR (20) is smaller than Class B's (30), so the middle 50% of Class A's marks are less spread out",
        d: "Class B's distribution is roughly symmetric (median equidistant from Q1 and Q3, whiskers of equal length)"
      },
      4: { a: "730 ÷ 11 = 66,36", b: "65", c: "95 − 45 = 50", d: "Minimum 45; Q₁ = 58; median 65; Q₃ = 74; maximum 95", e: "74 − 58 = 16", f: "Whiskers from 45 to 95; box from 58 to 74 with the median line at 65", g: "Mean (66,36) &gt; median (65), so the data is slightly positively skewed (the high mark of 95 pulls the mean up)" }
    }
  }
});
