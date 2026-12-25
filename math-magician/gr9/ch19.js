// Math Magician — Grade 9, Chapter 19
// Probability

MathMagician.registerChapter(19, {
  topics: [
    {
      id: 38,
      chapter: 19,
      name: "Probability of events, relative frequency",
      fullName: "Theoretical probability, relative frequency and comparing the two",
      lesson: {
        heading: "Theoretical probability vs relative frequency",
        sub: "Chapter 19 · Topic 1",
        body: `
          <p>Grade 9 recaps the probability formula from Grade 8, then focuses on <strong>comparing</strong> theoretical probability with experimental (relative frequency) results, and explaining differences between them.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Recap and comparison</div>
            <p>
              <strong>Theoretical probability:</strong> <span class="math">P(E) = n(E) ÷ n(S)</span> — based on equally likely outcomes, calculated without doing an experiment.<br><br>
              <strong>Relative frequency (experimental probability):</strong><br>
              <span class="math">Relative frequency = number of times E occurred ÷ total number of trials</span><br><br>
              <strong>Comparing them:</strong><br>
              &nbsp;&nbsp;• With few trials, relative frequency can differ noticeably from theoretical probability — this is normal, due to chance.<br>
              &nbsp;&nbsp;• As the number of trials increases, relative frequency tends to get closer to the theoretical probability (Law of Large Numbers).<br>
              &nbsp;&nbsp;• A large, persistent difference across many trials may indicate the outcomes are not actually equally likely (e.g. a biased die).
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Worked example</div>
            <div class="example-step"><span class="step-num">1</span><span>A fair die: theoretical P(rolling a 6) = <span class="math">1/6 ≈ 0.167</span></span></div>
            <div class="example-step"><span class="step-num">2</span><span>Rolled 30 times, a 6 appears 3 times → relative frequency = <span class="math">3/30 = 0.10</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Rolled 300 times, a 6 appears 52 times → relative frequency = <span class="math">52/300 ≈ 0.173</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>With more trials, the relative frequency (0.173) is much closer to the theoretical value (0.167) than with only 30 trials (0.10).</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ How many can you expect?</div>
            <div class="example-step"><span class="step-num">1</span><span>A red counter is drawn 90 times in 300 draws. The relative frequency is <span class="math">90/300 = 0,3</span>.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>A big box holds 1 500 of these counters. How many are probably red?</span></div>
            <div class="example-step"><span class="step-num">3</span><span>Multiply the probability by the total: <span class="math">0,3 × 1 500 = 450</span>. Expect about 450 red counters.</span></div>
          </div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🎮 Try it — Dice Roll Simulator</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Simulate rolling a fair die many times and compare the relative frequency of each outcome to the theoretical 1/6.</p>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
              <label style="font-size:10px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;">Number of rolls</label>
              <input id="drTrials" type="number" value="60" min="1" max="10000" style="width:90px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px 10px;border-radius:7px;font-size:14px;font-family:JetBrains Mono,monospace;text-align:center;">
              <button id="drRoll" style="padding:7px 16px;border-radius:7px;border:none;background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;font-family:DM Sans,sans-serif;font-size:12px;font-weight:700;cursor:pointer;">Roll the die!</button>
            </div>
            <div id="drOut" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            function roll(){
              const trials = Math.max(1, Math.min(10000, parseInt(document.getElementById('drTrials').value)||60));
              const counts = [0,0,0,0,0,0];
              for(let i=0;i<trials;i++){ counts[Math.floor(Math.random()*6)]++; }
              let html = '';
              counts.forEach((c,i) => {
                const rf = c/trials;
                const diff = Math.abs(rf - 1/6);
                html += '<div><span style="color:rgba(221,225,240,0.62);display:inline-block;width:60px;">Face '+(i+1)+':</span><span style="color:#fbbf24;">'+c+'</span> <span style="color:rgba(221,225,240,0.62);">→ rel.freq='+rf.toFixed(3)+'</span> <span style="color:'+(diff<0.05?'#6ee7b7':'#fca5a5')+';">(theory 0.167)</span></div>';
              });
              html += '<div style="margin-top:6px;font-size:11px;opacity:.85;">Total rolls: '+trials+'. Run it again — relative frequencies will vary each time, especially with fewer trials.</div>';
              document.getElementById('drOut').innerHTML = html;
            }
            document.getElementById('drRoll').addEventListener('click', roll);
            roll();
          })();
          </script>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Never claim relative frequency IS the probability — it is an estimate that approaches the true probability only as trials increase.</span></div>
        `
      },
      questions: [
        { type: "input", text: "A fair coin is flipped. What is the theoretical P(heads)? (as a decimal)", answer: "0.5", topic: "Probability" },
        { type: "mc", text: "A die is rolled 40 times; a 6 comes up 9 times. The relative frequency of rolling a 6 is:", options: ["1/6", "9/40", "6/40", "40/9"], answer: 1, topic: "Probability" },
        { type: "mc", text: "As the number of trials in an experiment increases, relative frequency generally:", options: ["Moves further from the theoretical probability", "Gets closer to the theoretical probability", "Becomes exactly 1", "Has no relationship to theoretical probability"], answer: 1, topic: "Probability" },
        { type: "input", text: "A spinner is spun 250 times; red appears 62 times. What is the relative frequency of red, as a decimal (round to 2 dp)?", answer: "0.25", topic: "Probability" },
        { type: "mc", text: "A coin is flipped 20 times giving 16 heads. A learner concludes 'this coin is definitely biased.' The best response is:", options: ["Agree — 16/20 proves it is biased", "20 trials is a small sample; more trials are needed before concluding bias", "Relative frequency must always equal 0.5", "The result is impossible"], answer: 1, topic: "Probability" },
        { type: "input", text: "A bag of sweets is tested by drawing with replacement 500 times; a red sweet is drawn 175 times. If a large batch actually contains 2 000 sweets and the true proportion of red matches this relative frequency, estimate how many red sweets are in the batch.", answer: "700", topic: "Probability" },
      ]
    },
    {
      id: 39,
      chapter: 19,
      name: "Probability models and two-way tables",
      fullName: "Simple probability models and two-way tables",
      lesson: {
        heading: "Simple probability models and two-way tables",
        sub: "Chapter 19 · Topic 2",
        body: `
          <p>A <strong>two-way table</strong> (contingency table) organises data about two categorical variables at once, making it easy to calculate probabilities involving combinations of both.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Reading a two-way table</div>
            <p>
              Rows represent one variable, columns represent another, and each cell shows the count for that combination. The final row/column ("totals" or "marginal totals") give the total for each category and the grand total.<br><br>
              <strong>P(row and column)</strong> = cell count ÷ grand total.<br>
              <strong>P(a category)</strong> = that row or column's total ÷ grand total.
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Worked example — learners and transport</div>
            <div class="example-step"><span class="step-num">1</span><span>
              <table style="border-collapse:collapse;font-family:JetBrains Mono,monospace;font-size:12px;">
                <tr><th style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);"></th><th style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Bus</th><th style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Walk</th><th style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Total</th></tr>
                <tr><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Boys</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">12</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">8</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">20</td></tr>
                <tr><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Girls</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">10</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">20</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">30</td></tr>
                <tr><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Total</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">22</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">28</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">50</td></tr>
              </table>
            </span></div>
            <div class="example-step"><span class="step-num">2</span><span>P(a randomly chosen learner is a girl who walks) = <span class="math">20/50 = 2/5</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>P(learner takes the bus) = <span class="math">22/50 = 11/25</span></span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Fill in the table yourself</div>
            <div class="example-step"><span class="step-num">1</span><span>In a group of 50 learners there are 28 girls. 30 learners like maths, and 18 of them are girls.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Write these numbers in the table and find the others by subtracting: <span class="math">30 − 18 = 12</span> boys like maths, <span class="math">28 − 18 = 10</span> girls do not, and <span class="math">22 − 12 = 10</span> boys do not.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>P(a boy who does not like maths) = <span class="math">10/50 = 1/5</span>. The learner is chosen from all 50.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>What fraction of the girls like maths? Now you look only at the 28 girls: <span class="math">18/28 = 9/14</span></span></div>
            <table style="border-collapse:collapse;margin:10px 0;text-align:center;"><tr><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);"></td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Maths</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">No maths</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Total</td></tr><tr><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Girls</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">18</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">10</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">28</td></tr><tr><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Boys</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">12</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">10</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">22</td></tr><tr><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">Total</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">30</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">20</td><td style="padding:4px 10px;border:1px solid rgba(255,255,255,0.15);">50</td></tr></table>
          </div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🎮 Try it — Two-Way Table Probability Builder</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Edit the four cell counts to build your own two-way table and see the probabilities calculated live.</p>
            <div style="display:grid;grid-template-columns:80px 70px 70px;gap:6px;margin-bottom:12px;align-items:center;">
              <div></div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-align:center;">Column A</div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-align:center;">Column B</div>
              <div style="font-size:11px;color:rgba(221,225,240,0.62);">Row 1</div>
              <input id="twA1" type="number" value="12" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:6px;font-family:JetBrains Mono,monospace;text-align:center;">
              <input id="twB1" type="number" value="8" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:6px;font-family:JetBrains Mono,monospace;text-align:center;">
              <div style="font-size:11px;color:rgba(221,225,240,0.62);">Row 2</div>
              <input id="twA2" type="number" value="10" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:6px;font-family:JetBrains Mono,monospace;text-align:center;">
              <input id="twB2" type="number" value="20" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:6px;font-family:JetBrains Mono,monospace;text-align:center;">
            </div>
            <div id="twOut" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            function calc(){
              const a1=parseFloat(document.getElementById('twA1').value)||0;
              const b1=parseFloat(document.getElementById('twB1').value)||0;
              const a2=parseFloat(document.getElementById('twA2').value)||0;
              const b2=parseFloat(document.getElementById('twB2').value)||0;
              const rowTotal1=a1+b1, rowTotal2=a2+b2;
              const colTotalA=a1+a2, colTotalB=b1+b2;
              const grand=rowTotal1+rowTotal2;
              const out=document.getElementById('twOut');
              if(grand===0){ out.innerHTML='<span style="color:#fca5a5;">Enter at least one non-zero count.</span>'; return; }
              out.innerHTML=[
                '<div><span style="color:rgba(221,225,240,0.62);">Grand total:</span> <span style="color:#fbbf24;">'+grand+'</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);">P(Row 1 and Col A):</span> <span style="color:#6ee7b7;">'+a1+'/'+grand+' = '+(a1/grand).toFixed(3)+'</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);">P(Row 2 and Col B):</span> <span style="color:#6ee7b7;">'+b2+'/'+grand+' = '+(b2/grand).toFixed(3)+'</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);">P(Row 1):</span> <span style="color:#a5b4fc;">'+rowTotal1+'/'+grand+' = '+(rowTotal1/grand).toFixed(3)+'</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);">P(Col A):</span> <span style="color:#a5b4fc;">'+colTotalA+'/'+grand+' = '+(colTotalA/grand).toFixed(3)+'</span></div>',
              ].join('');
            }
            ['twA1','twB1','twA2','twB2'].forEach(id=>document.getElementById(id).addEventListener('input',calc));
            calc();
          })();
          </script>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Always calculate the grand total first (sum of all cells). Divide by it when the learner is chosen from everyone. When the question says "of the learners who play sport", divide by the total of that row or column.</span></div>
        `
      },
      questions: [
        { type: "input", text: "A two-way table shows 15 boys who play sport and 25 girls who play sport, out of 60 learners total. What is P(a learner plays sport)? (as a fraction, e.g. 2/3)", answer: "2/3", topic: "Two-way tables" },
        { type: "mc", text: "In a two-way table, the 'grand total' refers to:", options: ["The largest single cell", "The sum of one row only", "The sum of all cells in the table", "The number of columns"], answer: 2, topic: "Two-way tables" },
        { type: "input", text: "Table: Row 1 = {8, 12}, Row 2 = {10, 20}. What is the grand total?", answer: "50", topic: "Two-way tables" },
        { type: "mc", text: "Using the transport example (Boys: Bus 12, Walk 8; Girls: Bus 10, Walk 20; total 50), what is P(boy who takes the bus)?", options: ["12/20", "12/50", "22/50", "20/50"], answer: 1, topic: "Two-way tables" },
        { type: "input", text: "In a two-way table, Column A total = 22 and grand total = 50. What is P(Column A), as a decimal (2 dp)?", answer: "0.44", topic: "Two-way tables" },
        { type: "input", text: "In a survey of 80 learners: Sport & Bus = 15, Sport & Walk = 25, No Sport & Bus = 10, No Sport & Walk = 30. Of the learners who play sport, what fraction walk to school? (as a fraction, e.g. 2/3)", answer: "5/8", topic: "Two-way tables" },
        { type: "input", text: "In a class of 30, 18 learners walk to school. 10 of the walkers are girls, and there are 14 girls in the class. A learner is chosen at random. What is the probability that it is a boy who does not walk? Give a fraction in simplest form.", answer: "4/15", topic: "Two-way tables" }
      ]
    },
    {
      id: 1901,
      chapter: 19,
      name: "Tree diagrams",
      fullName: "Using tree diagrams to find the probabilities of compound events",
      lesson: {
        heading: "Tree diagrams",
        sub: "Chapter 19 · Topic 3",
        body: `
<p>A <strong>tree diagram</strong> shows every outcome of an experiment with two or more stages. Each branch is one possible result, labelled with its probability.</p>
<div class="mf-fig" data-fig='{"t":"tree","levels":[[["H","1/2"],["T","1/2"]],[["H","1/2"],["T","1/2"]]],"outcomes":true,"w":300}'></div>
<div class="def-box">
  <div class="def-box-title">📖 Reading a tree diagram</div>
<p><strong>Multiply</strong> along the branches to get the probability of one outcome: P(HH) = ½ × ½ = ¼.<br><strong>Add</strong> the outcomes you want: P(one head and one tail) = P(HT) + P(TH) = ¼ + ¼ = ½.<br>The probabilities of all the outcomes add up to 1.<br>To count the outcomes, multiply the number of choices at each stage: a coin, a coin and a die give 2 × 2 × 6 = 24 outcomes.</p>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Example: a bag of counters, with replacement</div>
  <div class="example-step"><span class="step-num">1</span><span>A bag has 3 red and 2 blue counters. One is taken, put back, and a second is taken.</span></div>
  <div class="example-step"><span class="step-num">2</span><span>P(red, red) = 3/5 × 3/5 = <strong>9/25</strong></span></div>
  <div class="example-step"><span class="step-num">3</span><span>P(one of each colour) = P(R, B) + P(B, R) = 6/25 + 6/25 = <strong>12/25</strong></span></div>
</div>
          <div class="example-box">
            <div class="example-box-title">✏️ The total of two dice</div>
            <div class="example-step"><span class="step-num">1</span><span>Two dice are rolled. Each die has 6 outcomes, so there are <span class="math">6 × 6 = 36</span> outcomes. The table shows every total.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>A total of 10 appears 3 times: 4 + 6, 5 + 5 and 6 + 4.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>P(a total of 10) = <span class="math">3/36 = 1/12</span></span></div>
            <table style="border-collapse:collapse;margin:10px 0;text-align:center;"><tr><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>+</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>1</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>2</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>3</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>4</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>5</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>6</strong></td></tr><tr><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>1</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">2</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">3</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">4</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">5</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">6</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">7</td></tr><tr><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>2</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">3</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">4</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">5</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">6</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">7</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">8</td></tr><tr><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>3</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">4</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">5</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">6</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">7</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">8</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">9</td></tr><tr><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>4</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">5</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">6</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">7</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">8</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">9</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong style="color:#fcd34d;">10</strong></td></tr><tr><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>5</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">6</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">7</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">8</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">9</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong style="color:#fcd34d;">10</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">11</td></tr><tr><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong>6</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">7</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">8</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">9</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);"><strong style="color:#fcd34d;">10</strong></td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">11</td><td style="padding:3px 7px;border:1px solid rgba(255,255,255,0.15);">12</td></tr></table>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ How many counters were in the bag?</div>
            <div class="example-step"><span class="step-num">1</span><span>A bag has red and blue counters, and P(red) = 1/4. When 3 more red counters are added, P(red) = 2/5. How many counters were there at first?</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Let there be n counters at first. Then n/4 of them are red.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>Afterwards there are <span class="math">n/4 + 3</span> red counters out of <span class="math">n + 3</span>: <span class="math">(n/4 + 3)/(n + 3) = 2/5</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Multiply both sides by 5(n + 3): <span class="math">5(n/4 + 3) = 2(n + 3)</span>, so <span class="math">5n/4 + 15 = 2n + 6</span></span></div>
            <div class="example-step"><span class="step-num">5</span><span><span class="math">9 = 3n/4</span>, so <span class="math">n = 12</span>. Check: 3 of the 12 are red, and then <span class="math">6/15 = 2/5</span> ✓</span></div>
          </div>
<div class="tip-box"><span class="tip-icon">💡</span><span>"At least one" is often easiest as 1 − P(none): P(at least one head in two tosses) = 1 − P(TT) = 1 − ¼ = ¾.</span></div>
          <div class="g8-sim" data-sim="1901"></div>
        `
      },
      questions: [
        {"type": "input", "text": "A coin is tossed twice. What is P(two heads)? Give a fraction.", "answer": "1/4", "altAnswers": ["0.25", "0,25"], "topic": "Tree diagrams"},
        {"type": "input", "text": "A coin is tossed twice. What is P(at least one head)? Give a fraction.", "answer": "3/4", "altAnswers": ["0.75", "0,75"], "topic": "Tree diagrams"},
        {"type": "input", "text": "A coin is tossed and a die is rolled. How many outcomes are there?", "answer": "12", "topic": "Tree diagrams"},
        {"type": "input", "text": "A bag has 3 red and 2 blue counters. Two are taken with replacement. What is P(both red)? Give a fraction.", "answer": "9/25", "altAnswers": ["0.36", "0,36"], "topic": "Tree diagrams"},
        {"type": "input", "text": "For the same bag, what is P(one red and one blue)? Give a fraction.", "answer": "12/25", "altAnswers": ["0.48", "0,48"], "topic": "Tree diagrams"},
        {"type": "input", "text": "Three coins are tossed. How many outcomes are there?", "answer": "8", "topic": "Tree diagrams"},
        { type: "input", text: "A coin is tossed three times. What is the probability of getting exactly two heads? Give a fraction.", answer: "3/8", topic: "Tree diagrams" }
      ]
    },
    {
      id: 1902,
      chapter: 19,
      name: "Ch 19 Exam focus",
      fullName: "Exam practice: probability",
      lesson: {
        heading: "Ch 19 Exam focus",
        sub: "Chapter 19 · Topic 4",
        body: `
<p>These questions mix the whole chapter, the way a test does. List or draw all the outcomes before you count.</p>
<div class="tip-box"><span class="tip-icon">💡</span><span>Write down the rule or formula you use, then substitute, then give the answer with units. Marks are given for each step.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "A die is rolled. What is P(a number greater than 4)? Give a fraction.", "answer": "1/3", "altAnswers": ["2/6"], "topic": "Ch 19 Exam focus"},
        {"type": "input", "text": "A spinner landed on red 18 times in 60 spins. What is the relative frequency of red? Give a decimal.", "answer": "0.3", "altAnswers": ["0,3", "3/10"], "topic": "Ch 19 Exam focus"},
        {"type": "input", "text": "P(rain) = 0,35. What is P(no rain)?", "answer": "0.65", "altAnswers": ["0,65"], "topic": "Ch 19 Exam focus"},
        {"type": "input", "text": "Two dice are rolled. What is P(a total of 7)? Give a fraction.", "answer": "1/6", "altAnswers": ["6/36"], "topic": "Ch 19 Exam focus"},
        {"type": "mc", "text": "When the number of trials gets very large, the relative frequency:", "options": ["gets close to the theoretical probability", "becomes 0", "becomes 1", "changes more and more"], "answer": 0, "topic": "Ch 19 Exam focus"},
        { type: "input", text: "A bag holds red and blue counters, and P(red) = 3/8. After 4 more red counters are added, P(red) = 1/2. How many counters were in the bag at first?", answer: "16", topic: "Ch 19 Exam focus" }
      ]
    },
  ],
  workbook: {
    chapter: 19, chapterName: "Probability",
    topics: [
      {
        name: "Relative frequency vs theoretical probability",
        questions: [
          {
            num: "1",
            text: "A fair spinner has 5 equal sections numbered 1 to 5. It is spun 200 times; the number 3 comes up 52 times.",
            parts: [
              { label: "a)", text: "State the theoretical probability of spinning a 3.", marks: 1 },
              { label: "b)", text: "Calculate the relative frequency of spinning a 3 from the experiment.", marks: 2 },
              { label: "c)", text: "Compare the two values and comment on whether the spinner appears fair.", marks: 2 },
            ]
          },
          {
            num: "2",
            text: "A fair six-sided die is rolled 120 times. The results are recorded in the frequency table below:<br><table style='border-collapse:collapse;font-family:monospace;font-size:12px;margin-top:6px;'><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>Face</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>4</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>5</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>6</td></tr><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>Frequency</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>18</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>22</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>19</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>17</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>24</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>20</td></tr></table>",
            parts: [
              { label: "a)", text: "Calculate the relative frequency of rolling a 5, as a fraction in simplest form.", marks: 2 },
              { label: "b)", text: "Which face was rolled the least number of times, and what is its relative frequency (round to 3 decimal places)?", marks: 2 },
              { label: "c)", text: "The theoretical probability of any single face is 1/6 ≈ 0,167. Compare this to the relative frequencies found in (a) and (b), and comment on whether the die appears fair.", marks: 2 },
            ]
          },
        ]
      },
      {
        name: "Two-way tables",
        questions: [
          {
            num: "3",
            text: "A survey of 80 learners recorded whether they own a pet and their grade: Grade 8 — pet 18, no pet 12; Grade 9 — pet 24, no pet 26.",
            parts: [
              { label: "a)", text: "Draw the two-way table with row and column totals.", marks: 3 },
              { label: "b)", text: "Find P(a learner is in Grade 9 and owns a pet).", marks: 2 },
              { label: "c)", text: "Find P(a learner owns a pet).", marks: 2 },
              { label: "d)", text: "Find P(a learner is in Grade 8).", marks: 2 },
            ]
          },
        ]
      },
      {
        "name": "Tree diagrams",
        "questions": [
          {
            "num": "4",
            "text": "A spinner has 4 equal sectors: 3 green and 1 yellow. It is spun twice.",
            "parts": [
              {
                "label": "a)",
                "text": "Draw a tree diagram with the probabilities on each branch.",
                "marks": 3
              },
              {
                "label": "b)",
                "text": "Calculate P(green, green).",
                "marks": 2
              },
              {
                "label": "c)",
                "text": "Calculate P(at least one yellow).",
                "marks": 2
              }
            ]
          }
        ]
      },
    ]
  },
  answerKey: {
    chapter: 19, chapterName: "Chapter 19 — Probability",
    topics: [
      {
        name: "Relative frequency vs theoretical probability",
        answers: [
          { num: "Q1a", ans: "P(3) = 1/5 = 0.2", note: "5 equally likely sections" },
          { num: "Q1b", ans: "Relative frequency = 52/200 = 0.26", note: "" },
          { num: "Q1c", ans: "0.26 is reasonably close to 0.20; with 200 trials some difference is expected by chance — the spinner is probably fair but could be checked with more trials", note: "Accept reasoned answers" },
          { num: "Q2a", ans: "24/120 = 1/5 = 0,2", note: "Reading the table: frequency for face 5 is 24" },
          { num: "Q2b", ans: "Face 4, least rolled (17 times); relative frequency = 17/120 ≈ 0,142", note: "17/120 = 0.14166..." },
          { num: "Q2c", ans: "Both 0,2 (face 5) and 0,142 (face 4) are reasonably close to the theoretical 0,167 for a fair die — the small differences are consistent with normal chance variation over 120 trials, so the die appears fair", note: "Accept reasoned answers referencing the Law of Large Numbers" },
        ]
      },
      {
        name: "Two-way tables",
        answers: [
          { num: "Q3a", ans: "Grade 8: pet 18, no pet 12, total 30; Grade 9: pet 24, no pet 26, total 50; Column totals: pet 42, no pet 38; grand total 80", note: "" },
          { num: "Q3b", ans: "P(Grade 9 and pet) = 24/80 = 3/10", note: "" },
          { num: "Q3c", ans: "P(pet) = 42/80 = 21/40", note: "" },
          { num: "Q3d", ans: "P(Grade 8) = 30/80 = 3/8", note: "" },
        ]
      },
      {
        "name": "Tree diagrams",
        "answers": [
          {
            "num": "Q4a",
            "ans": "Each stage: green 3/4, yellow 1/4; outcomes GG, GY, YG, YY",
            "note": ""
          },
          {
            "num": "Q4b",
            "ans": "9/16",
            "note": "3/4 × 3/4"
          },
          {
            "num": "Q4c",
            "ans": "7/16",
            "note": "1 − P(GG) = 1 − 9/16"
          }
        ]
      },
    ]
  }
});
