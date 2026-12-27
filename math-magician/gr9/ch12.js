// Math Magician — Grade 9, Chapter 12 data
// Geometry of Straight Lines

MathMagician.registerChapter(12, {
  topics: [
    {
      id: 23,
      chapter: 12,
      name: "Angle relationships",
      fullName: "Angle relationships on straight lines",
      lesson: {
        heading: "Angle relationships on straight lines",
        sub: "Chapter 12 · Topic 1",
        body: `
          <p>Several important angle relationships arise when lines intersect or when parallel lines are cut by a transversal.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Basic angle relationships</div>
            <p>
              <strong>Angles on a straight line:</strong> sum = 180° (supplementary)<br>
              <strong>Angles around a point:</strong> sum = 360°<br>
              <strong>Vertically opposite angles:</strong> equal (formed by intersecting lines)<br>
              <strong>Complementary angles:</strong> sum = 90°<br>
              <strong>Supplementary angles:</strong> sum = 180°
            </p>
          </div>
          <div class="def-box">
            <div class="def-box-title">📖 Parallel lines cut by a transversal</div>
            <p>
              <strong>Corresponding angles (F-angles):</strong> equal<br>
              <strong>Alternate interior angles (Z-angles):</strong> equal<br>
              <strong>Co-interior angles (C-angles):</strong> supplementary (add to 180°)<br><br>
              <em>These relationships also work in REVERSE: if any pair satisfies the condition, the lines are parallel.</em>
            </p>
          </div>
          <div class="def-box" data-board="letters">
            <div class="def-box-title">📖 The letters: Z, N, F and C</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:16px 18px;margin:12px 0 4px;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: alternate angles</strong><br>Equal</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: alternate angles</strong><br>Equal</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: corresponding angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: corresponding angles</strong><br>Equal</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: co-interior angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: co-interior angles</strong><br>Add up to 180°</p></div>
            </div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Always give a reason with every angle calculation. "Vert. opp. ∠s", "Alt. ∠s, AB ∥ CD", "Co-interior ∠s, PQ ∥ RS" — reasons earn marks.</span></div>
          <div class="example-box">
            <div class="example-box-title">✏️ Angles with x, and angles in a ratio</div>
            <div class="example-step"><span class="step-num">1</span><span>The four angles around a point are x, 2x, x + 40° and 120°. Find x.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Angles around a point add up to 360°: <span class="math">x + 2x + x + 40° + 120° = 360°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">4x + 160° = 360°</span>, so <span class="math">4x = 200°</span> and <span class="math">x = 50°</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Two angles on a straight line are in the ratio 4 : 5. That is <span class="math">4 + 5 = 9</span> parts, and 1 part is <span class="math">180° ÷ 9 = 20°</span>.</span></div>
            <div class="example-step"><span class="step-num">5</span><span>The angles are <span class="math">4 × 20° = 80°</span> and <span class="math">5 × 20° = 100°</span>.</span></div>
            <div class="mf-fig" data-fig='{"t":"geo","w":240,"h":200,"view":[-3,-2.8,3,2.6],"pts":{"O":[0,0],"P":[3,0],"Q":[1.928,2.298],"R":[-2.598,1.5],"S":[-1.5,-2.598]},"nolab":["O","P","Q","R","S"],"seg":[["O","P"],["O","Q"],["O","R"],["O","S"]],"ang":[["P","O","Q","x","gn",18],["Q","O","R","2x","or",18],["R","O","S","","ac",18],["S","O","P","120°","hl",18]],"txt":[[-0.85,-0.45,"x + 40°","ac","end"]],"dots":["O"]}'></div>
          </div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Try it &#8212; Angle Relationship Solver</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Enter known angles, select a relationship, and find the unknown with a reason.</p>
            <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;">
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Relationship</label>
                <select id="ang4Rel" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#a5b4fc;padding:7px 10px;border-radius:7px;font-size:12px;font-family:DM Sans,sans-serif;">
                  <option value="supp">Supplementary (180°)</option>
                  <option value="comp">Complementary (90°)</option>
                  <option value="rev">Revolution (360°)</option>
                  <option value="vert">Vertically opposite (equal)</option>
                  <option value="coInt">Co-interior (180°)</option>
                </select>
              </div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Known angle(s) (comma-sep)</label>
                <input id="ang4Known" type="text" value="72" style="min-width:140px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px 10px;border-radius:7px;font-size:14px;font-family:JetBrains Mono,monospace;">
              </div>
              <button id="ang4Solve" style="padding:7px 14px;border-radius:7px;border:none;background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;font-family:DM Sans,sans-serif;font-size:12px;font-weight:700;cursor:pointer;">Solve</button>
            </div>
            <div id="ang4Out" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            var reasons={supp:'Angles on a straight line',comp:'Complementary angles',rev:'Angles around a point',vert:'Vertically opp. \u2220s (equal)',coInt:'Co-interior \u2220s, lines \u2225'};
            var totals={supp:180,comp:90,rev:360,vert:null,coInt:180};
            function solve(){
              var rel=document.getElementById('ang4Rel').value;
              var vals=document.getElementById('ang4Known').value.split(',').map(function(s){return parseFloat(s.trim());}).filter(function(n){return !isNaN(n);});
              var el=document.getElementById('ang4Out');
              if(!vals.length){el.innerHTML='<span style="color:#fca5a5;">Enter at least one angle.</span>';return;}
              var lines=['<div><span style="color:rgba(221,225,240,0.62);">Reason: </span><span style="color:#fbbf24;">'+reasons[rel]+'</span></div>'];
              if(rel==='vert'){lines.push('<div><span style="color:rgba(221,225,240,0.62);">Unknown: </span><span style="color:#6ee7b7;font-size:15px;font-weight:700;">'+vals[0]+'\xb0</span></div>');}
              else{var sum=vals.reduce(function(a,b){return a+b;},0);var unknown=totals[rel]-sum;lines.push('<div><span style="color:rgba(221,225,240,0.62);">Sum of knowns: </span><span style="color:#a5b4fc;">'+sum+'\xb0</span></div>');lines.push('<div><span style="color:rgba(221,225,240,0.62);">Unknown: </span><span style="color:#6ee7b7;font-size:15px;font-weight:700;">'+unknown+'\xb0</span></div>');}
              el.innerHTML=lines.join('');
            }
            document.getElementById('ang4Solve').addEventListener('click',solve);
            document.getElementById('ang4Known').addEventListener('keydown',function(e){if(e.key==='Enter')solve();});
            solve();
          })();
          </script>
        `
      },
      questions: [
        { type: "input", text: "An angle is 37°. Find its supplementary angle.", answer: "143", topic: "Lines" },
        { type: "mc", text: "Vertically opposite angles are:", options: ["Supplementary", "Complementary", "Equal", "Adjacent"], answer: 2, topic: "Lines" },
        { type: "input", text: "Two parallel lines are cut by a transversal. One co-interior angle is 65°. Find the other.", answer: "115", topic: "Lines" },
        { type: "mc", text: "Which angle pair are equal when formed by parallel lines and a transversal?", options: ["Co-interior", "Corresponding", "Supplementary", "Adjacent"], answer: 1, topic: "Lines" },
        { type: "mc", text: "Angles of 3x° and (x + 40)° are vertically opposite. Find x.", options: ["20", "10", "15", "35"], answer: 0, topic: "Lines" },
        { type: "input", text: "Two angles on a straight line are in the ratio 5 : 7. Calculate the size of the smaller angle (in degrees).", answer: "75", topic: "Lines" },
        { type: "input", text: "Four angles around a point are (2x)°, (3x)°, (4x)° and 90°. Find x.", answer: "30", topic: "Lines" },
      ]
    },
    {
      id: 24,
      chapter: 12,
      name: "Proving parallel lines",
      fullName: "Proving lines parallel and solving problems",
      lesson: {
        heading: "Proving lines are parallel",
        sub: "Chapter 12 · Topic 2",
        body: `
          <p>We can prove lines are parallel by showing that specific angle pairs satisfy the required conditions.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Conditions to prove AB ∥ CD</div>
            <p>
              If a transversal cuts two lines and:<br>
              • <strong>Corresponding angles are equal</strong> → lines are parallel<br>
              • <strong>Alternate interior angles are equal</strong> → lines are parallel<br>
              • <strong>Co-interior angles are supplementary</strong> → lines are parallel
            </p>
          </div>
          <div class="def-box" data-board="letters">
            <div class="def-box-title">📖 Look for the letter: Z, N, F or C</div>
            <p>The letter shows you which two angles belong together. It may also be upside down or a mirror image.</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:22px 24px;margin:14px 0;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: alternate angles</strong><br>The two angles inside the Z are equal.</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: alternate angles</strong><br>An N is a Z on its side. The two angles inside it are equal.</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: corresponding angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: corresponding angles</strong><br>The two angles under the arms of the F are equal.</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: co-interior angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: co-interior angles</strong><br>The two angles inside the C add up to 180°.</p></div>
            </div>
            <p>It also works the other way around: if the angles fit the rule, the lines are parallel.</p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Examples with Z, N, F and C</div>
            <div class="example-step"><span class="step-num">1</span><span>The lines are parallel in all four examples. Z: <span class="math">∠1 = 48°</span>. Alternate angles are equal, so <span class="math">∠2 = 48°</span>.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>N: <span class="math">∠1 = 50°</span>. Alternate angles are equal, so <span class="math">∠2 = 50°</span>.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>F: <span class="math">∠1 = 110°</span>. Corresponding angles are equal, so <span class="math">∠2 = 110°</span>.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>C: <span class="math">∠1 = 75°</span>. Co-interior angles add up to 180°, so <span class="math">∠2 = 180° − 75° = 105°</span>.</span></div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>The letter only helps you to find the angles. In your answer, write the name of the angles and the parallel lines, e.g. "alternate angles, AB ∥ CD".</span></div>
          <div class="example-box">
            <div class="example-box-title">✏️ Are the lines parallel?</div>
            <div class="example-step"><span class="step-num">1</span><span>∠1 and ∠2 are co-interior angles, with <span class="math">∠1 = 70°</span> and <span class="math">∠2 = 110°</span>. Are the lines parallel?</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Add the two angles: <span class="math">70° + 110° = 180°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Yes. Co-interior angles that add up to 180° prove that the lines are parallel.</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Find an unknown angle</div>
            <div class="example-step"><span class="step-num">1</span><span>The lines are parallel. Two co-interior angles are x and 55°. Find x.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Co-interior angles between parallel lines add up to 180°: <span class="math">x + 55° = 180°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">x = 180° − 55° = 125°</span></span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Solve for x with alternate angles</div>
            <div class="example-step"><span class="step-num">1</span><span>The lines are parallel. Two alternate angles are <span class="math">(3x + 10)°</span> and <span class="math">(x + 50)°</span>. Find x.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Alternate angles between parallel lines are equal: <span class="math">3x + 10 = x + 50</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">2x = 40</span>, so <span class="math">x = 20</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Check: <span class="math">3 × 20 + 10 = 70</span> and <span class="math">20 + 50 = 70</span> ✓</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Prove that two lines are parallel</div>
            <div class="example-step"><span class="step-num">1</span><span>EF cuts AB at G and CD at H, and <span class="math">∠EGB + ∠DHF = 180°</span>. Prove that <span class="math">AB ∥ CD</span>.</span></div>
            <div class="example-step"><span class="step-num">2</span><span><span class="math">∠AGH = ∠EGB</span> (vertically opposite angles)</span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">∠CHG = ∠DHF</span> (vertically opposite angles)</span></div>
            <div class="example-step"><span class="step-num">4</span><span>So <span class="math">∠AGH + ∠CHG = 180°</span>, and these two are co-interior angles.</span></div>
            <div class="example-step"><span class="step-num">5</span><span><span class="math">AB ∥ CD</span> (co-interior angles add up to 180°)</span></div>
            <div class="mf-fig" data-fig='{"t":"geo","w":270,"h":210,"pts":{"A":[0,3],"B":[7.5,3],"C":[0,0],"D":[7.5,0],"G":[4.5,3],"H":[3,0],"E":[5.4,4.8],"F":[2.1,-1.8]},"lab":{"A":"w","B":"e","C":"w","D":"e","E":"n","F":"s","G":"nw","H":"nw"},"seg":[["A","B"],["C","D"],["E","F","ac"]],"ang":[["E","G","B","","gn",18],["D","H","F","","or",18]]}'></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ One angle described by the other</div>
            <div class="example-step"><span class="step-num">1</span><span>Angles a and b are co-interior angles between parallel lines. a is 40° more than three times b. Find both.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Write a with b: <span class="math">a = 3b + 40°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Co-interior angles add up to 180°: <span class="math">3b + 40° + b = 180°</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span><span class="math">4b = 140°</span>, so <span class="math">b = 35°</span> and <span class="math">a = 3 × 35° + 40° = 145°</span></span></div>
            <div class="example-step"><span class="step-num">5</span><span>Check: <span class="math">145° + 35° = 180°</span> ✓</span></div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>State which lines are parallel and give the full reason in every step — e.g. "∠3 = ∠5 (alt. int. angles; AB ∥ CD)".</span></div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Try it &#8212; Parallel Lines Angle Explorer</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Drag the slider to change the transversal angle. All 8 angles update live with their relationships.</p>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">
              <input id="parAng" type="range" min="25" max="155" value="65" style="flex:1;min-width:140px;accent-color:#6366f1;">
              <input id="parAngNum" type="number" value="65" min="25" max="155" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;">
              <span style="color:#a5b4fc;font-family:JetBrains Mono,monospace;">°</span>
            </div>
            <div>
              <svg id="parSvg" viewBox="0 0 480 220" role="img" aria-label="Two parallel lines cut by a transversal" style="display:block;width:100%;max-width:560px;border-radius:10px;background:rgba(10,15,30,0.60);"></svg>
              <div id="parOut" style="font-family:JetBrains Mono,monospace;font-size:11.5px;line-height:1.8;margin-top:12px;display:flex;flex-wrap:wrap;gap:4px 40px;"></div>
            </div>
          </div>
          <script>
          (function(){
            var ang=document.getElementById('parAng'),num=document.getElementById('parAngNum'),SUN='#fbbf24',BLUE='#a5b4fc';
            function update(){
              var deg=parseFloat(ang.value)||65,sup=180-deg,rad=Math.PI/180,cot=1/Math.tan(deg*rad);
              // Two parallel lines, 90 apart. The transversal crosses them at P and Q; equal angles have the same colour.
              var y1=65,y2=155,P=[240+45*cot,y1],Q=[240-45*cot,y2],h='';
              function at(p,a,d){return [(p[0]+Math.cos(a*rad)*d).toFixed(1),(p[1]-Math.sin(a*rad)*d).toFixed(1)];}
              function line(a,b,c){return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/>';}
              [P,Q].forEach(function(p){
                [[0,deg,SUN,deg],[deg,180,BLUE,sup],[180,180+deg,SUN,deg],[180+deg,360,BLUE,sup]].forEach(function(s){
                  var a=at(p,s[0],22),b=at(p,s[1],22),m=at(p,(s[0]+s[1])/2,Math.max(42,17/Math.sin(s[3]/2*rad)+12));
                  h+='<path d="M'+p[0]+' '+p[1]+'L'+a+'A22 22 0 0 0 '+b+'Z" fill="'+s[2]+'" opacity="0.75"/>';
                  h+='<text x="'+m[0]+'" y="'+(+m[1]+6)+'" text-anchor="middle" font-size="17" font-weight="700" fill="'+s[2]+'" font-family="JetBrains Mono,monospace">'+s[3]+'°</text>';
                });
              });
              h+=line([14,y1],[466,y1],'#818cf8')+line([14,y2],[466,y2],'#818cf8')+line(at(P,deg,52),at(Q,deg+180,52),'#f1e4cb');
              [y1,y2].forEach(function(y){h+='<path d="M442 '+(y-9)+'L452 '+y+'L442 '+(y+9)+'" fill="none" stroke="#818cf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';});
              document.getElementById('parSvg').innerHTML=h;
              var lo=Math.min(deg,sup),hi=Math.max(deg,sup),row=function(c,n,v){return '<div><span style="color:'+c+';">•</span> '+n+': <span style="color:'+c+';font-weight:700;">'+v+'°</span></div>';};
              document.getElementById('parOut').innerHTML='<div>'+(deg===90?row(SUN,'Right angles',90):row(deg<90?SUN:BLUE,'Acute angles',lo)+row(deg<90?BLUE:SUN,'Obtuse angles',hi))+'</div><div>'+[
                '<div>Corresponding (F): <strong>equal</strong></div>','<div>Alt. interior (Z): <strong>equal</strong></div>','<div>Co-interior (C): '+deg+'° + '+sup+'° = <strong>180°</strong></div>','<div>Vert. opposite: <strong>equal</strong></div>'
              ].join('')+'</div>';
            }
            ang.addEventListener('input',function(){num.value=ang.value;update();});
            num.addEventListener('input',function(){if(+num.value>=25&&+num.value<=155){ang.value=num.value;update();}});
            num.addEventListener('change',function(){num.value=ang.value=Math.min(155,Math.max(25,Math.round(+num.value)||65));update();});
            update();
          })();
          </script>
          <div class="tip-box"><span class="tip-icon">💡</span><span>"Corresponding ∠s, PQ ∥ RS" is a complete reason; just "corresponding ∠s" is incomplete.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "If alternate interior angles are equal when two lines are cut by a transversal, the lines are:", options: ["Perpendicular", "Parallel", "Equal length", "Skew"], answer: 1, topic: "Lines" },
        { type: "input", text: "Two alternate angles are (4x - 10)° and (2x + 30)°. Find x.", answer: "20", topic: "Lines" },
        { type: "mc", text: "Co-interior angles sum to 180°. This is a reason to conclude:", options: ["Angles are equal", "Lines are perpendicular", "Lines are parallel", "Angles are complementary"], answer: 2, topic: "Lines" },
        { type: "input", text: "Corresponding angles are (5x + 15)° and (3x + 45)°. Find x.", answer: "15", topic: "Lines" },
        { type: "mc", text: "Which COMPLETE reason would you use for alternate interior angles?", options: ["Alt. ∠s", "Alt. int. ∠s, AB ∥ CD", "Equal angles", "Z-pattern"], answer: 1, topic: "Lines" },
        { type: "input", text: "Two co-interior angles are (2x + 10)° and (3x - 30)°. Find x.", answer: "40", topic: "Lines" },
        { type: "input", text: "Two lines are cut by a transversal so that one pair of co-interior angles are 118° and 62° (confirming the two lines are parallel). A third line, parallel to the first, forms a corresponding angle of (2x + 10)° with the transversal (corresponding to the 118° angle). Find x.", answer: "54", topic: "Lines" },
        { type: "input", text: "Two parallel lines are cut by a transversal. Angles a and b are co-interior, and a is 30° more than twice b. Find a. (°)", answer: "130", topic: "Lines" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":200,\"pts\":{\"A\":[0,3],\"B\":[7,3],\"C\":[0,0],\"D\":[7,0],\"G\":[3,3],\"H\":[4.5,0],\"E\":[2.1,4.8],\"F\":[5.4,-1.8]},\"seg\":[[\"A\",\"B\"],[\"C\",\"D\"],[\"E\",\"F\",\"ac\"]],\"ang\":[[\"A\",\"G\",\"E\",\"x\",\"gn\",16],[\"D\",\"H\",\"F\",\"x\",\"gn\",16]],\"lab\":{\"G\":\"ne\",\"H\":\"sw\",\"E\":\"n\",\"F\":\"s\"}}'></div>The line EF cuts AB at G and CD at H, and ∠AGE = ∠DHF. Prove that AB ∥ CD.", answer: "proof", steps: [{"s":"∠AGE = ∠DHF","r":"given"},{"s":"∠AGE = ∠BGH","r":"vertopp"},{"s":"∠DHF = ∠CHG","r":"vertopp"},{"s":"∠BGH = ∠CHG","r":"above","d":[0,1,2]},{"s":"AB ∥ CD","r":"altconv","d":[3]}], extra: ["∠AGE = ∠AGH","∠BGH + ∠CHG = 180°"], reasons: ["given","vertopp","strline","alt","corr","altconv","coint","above"], topic: "Lines" }
      ]
    },
    {
      id: 1201,
      chapter: 12,
      name: "Solving angle problems with reasons",
      fullName: "Solving geometric problems using angle relationships, with reasons",
      lesson: {
        heading: "Solving angle problems with reasons",
        sub: "Chapter 12 · Topic 3",
        body: `
<p>In geometry you must give a <strong>reason</strong> for every statement. Work from what is given, one step at a time, and write the reason in brackets.</p>
<div class="mf-fig" data-fig='{"t":"geo","w":300,"h":200,"view":[-0.5,-0.5,9,6],"pts":{"A":[0,4],"B":[8.5,4],"C":[0,1],"D":[8.5,1],"P":[5.6,5.6],"Q":[2.2,-0.2],"E":[4.66,4],"F":[2.9,1]},"lab":{"A":"w","B":"e","C":"w","D":"e","P":"ne","Q":"sw","E":"se","F":"se"},"seg":[["A","B","ac"],["C","D","ac"],["P","Q"]],"par":[["A","B",1],["C","D",1]],"ang":[["B","E","P","57°","gn",18],["C","F","E","y","hl",18],["E","F","D","x","or",16]],"dots":["E","F"]}'></div>
<div class="example-box">
  <div class="example-box-title">✏️ Example: AB ∥ CD, and ∠BEP = 57°</div>
  <div class="example-step"><span class="step-num">1</span><span>x = ∠EFD = ∠BEP = 57°  (corresp ∠s; AB ∥ CD)</span></div>
  <div class="example-step"><span class="step-num">2</span><span>y = ∠CFE = 180° − 57° = 123°  (∠s on a str line)</span></div>
  <div class="example-step"><span class="step-num">3</span><span>Check: ∠AEF = ∠BEP = 57° (vert opp ∠s), and ∠AEF + y = 57° + 123° = 180° (co-int ∠s; AB ∥ CD) ✓</span></div>
</div>
<div class="def-box">
  <div class="def-box-title">📖 Standard reasons</div>
<p>∠s on a str line · ∠s round a pt · vert opp ∠s · corresp ∠s (AB ∥ CD) · alt ∠s (AB ∥ CD) · co-int ∠s (AB ∥ CD) · ∠ sum of △ · ext ∠ of △</p>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Example: an equation from angles</div>
  <div class="example-step"><span class="step-num">1</span><span>Two co-interior angles between parallel lines are (2x + 10)° and (3x − 5)°.</span></div>
  <div class="example-step"><span class="step-num">2</span><span>2x + 10 + 3x − 5 = 180  (co-int ∠s; lines ∥)</span></div>
  <div class="example-step"><span class="step-num">3</span><span>5x + 5 = 180, so <strong>x = 35</strong>; the angles are 80° and 100°.</span></div>
</div>
          <div class="example-box">
            <div class="example-box-title">✏️ A point between two parallel lines</div>
            <div class="example-step"><span class="step-num">1</span><span>AB ∥ CD, ∠BAE = 50° and ∠DCE = 30°. Find ∠AEC.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Draw FG through E, parallel to AB and CD.</span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">∠AEF = 50°</span> (alternate angles, AB ∥ FG)</span></div>
            <div class="example-step"><span class="step-num">4</span><span><span class="math">∠CEF = 30°</span> (alternate angles, CD ∥ FG)</span></div>
            <div class="example-step"><span class="step-num">5</span><span><span class="math">∠AEC = 50° + 30° = 80°</span></span></div>
            <div class="mf-fig" data-fig='{"t":"geo","w":270,"h":200,"pts":{"A":[0,4],"B":[5.4,4],"C":[0,0],"D":[5.4,0],"E":[2.261,1.305],"F":[0,1.305],"G":[5.4,1.305]},"lab":{"A":"w","B":"e","C":"w","D":"e","E":"se","F":"w","G":"e"},"seg":[["A","B"],["C","D"],["F","G","mu dash"],["A","E","ac"],["C","E","ac"]],"par":[["A","B",1],["C","D",1]],"ang":[["B","A","E","50°","gn",18],["E","C","D","30°","or",24]],"dots":["E"]}'></div>
          </div>
<div class="tip-box"><span class="tip-icon">💡</span><span>"Corresp", "alt" and "co-int" are only valid reasons when the lines are parallel: always mention the parallel lines.</span></div>
          <div class="g8-sim" data-sim="1201"></div>
        `
      },
      questions: [
        {"type": "input", "text": "Two parallel lines are cut by a transversal. One angle is 64°. What is its co-interior angle? (°)", "answer": "116", "topic": "Solving angle problems with reasons"},
        {"type": "input", "text": "Alternate angles between parallel lines are 3x − 10° and 2x + 25°. Find x. (°)", "answer": "35", "topic": "Solving angle problems with reasons"},
        {"type": "input", "text": "Angles round a point are 90°, 120°, x and 2x. Find x. (°)", "answer": "50", "topic": "Solving angle problems with reasons"},
        {"type": "mc", "text": "Which reason is correct for \"vertically opposite angles are equal\"?", "options": ["vert opp ∠s", "corresp ∠s", "∠s on a str line", "co-int ∠s"], "answer": 0, "topic": "Solving angle problems with reasons"},
        {"type": "input", "text": "Two angles on a straight line are 4x and 5x. Find x. (°)", "answer": "20", "topic": "Solving angle problems with reasons"},
        {"type": "mc", "text": "Corresponding angles are 72° and 72°. What can you conclude?", "options": ["The lines meet", "Nothing", "The lines are parallel", "The lines are perpendicular"], "answer": 2, "topic": "Solving angle problems with reasons"},
        { type: "input", text: "AB ∥ CD and E lies between the lines, with ∠BAE = 2x, ∠DCE = 3x and ∠AEC = 100°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":180,\"pts\":{\"A\":[0,4],\"B\":[7,4],\"C\":[0,0],\"D\":[7,0],\"E\":[4.2,2.1]},\"seg\":[[\"A\",\"B\"],[\"C\",\"D\"],[\"A\",\"E\",\"ac\"],[\"C\",\"E\",\"ac\"]],\"par\":[[\"A\",\"B\"],[\"C\",\"D\"]],\"ang\":[[\"B\",\"A\",\"E\",\"2x\"],[\"E\",\"C\",\"D\",\"3x\"],[\"A\",\"E\",\"C\",\"100°\",\"ac\"]],\"lab\":{\"E\":\"e\"}}'></div>Find x.", answer: "20", topic: "Solving angle problems with reasons" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":160,\"pts\":{\"B\":[0,0],\"C\":[5,0],\"A\":[2,3],\"D\":[-1,3],\"E\":[6,3]},\"seg\":[[\"B\",\"C\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"D\",\"E\",\"ac\"]],\"par\":[[\"D\",\"E\",1],[\"B\",\"C\",1]],\"ang\":[[\"D\",\"A\",\"B\",\"\",\"gn\",16],[\"A\",\"B\",\"C\",\"\",\"gn\",16],[\"C\",\"A\",\"E\",\"\",\"or\",16],[\"B\",\"C\",\"A\",\"\",\"or\",16]],\"lab\":{\"A\":\"n\"}}'></div>In △ABC, the line DAE is drawn through A parallel to BC. Prove that ∠B + ∠BAC + ∠C = 180°.", answer: "proof", steps: [{"s":"DE ∥ BC","r":"constr"},{"s":"∠DAB = ∠B","r":"alt","d":[0]},{"s":"∠EAC = ∠C","r":"alt","d":[0]},{"s":"∠DAB + ∠BAC + ∠EAC = 180°","r":"strline"},{"s":"∠B + ∠BAC + ∠C = 180°","r":"above","d":[1,2,3]}], extra: ["∠DAB = ∠C","AB = AC"], reasons: ["constr","alt","corr","strline","vertopp","sumtri","given","above"], topic: "Solving angle problems with reasons" }
      ]
    },
    {
      id: 1202,
      chapter: 12,
      name: "Ch 12 Exam focus",
      fullName: "Exam practice: geometry of straight lines",
      lesson: {
        heading: "Ch 12 Exam focus",
        sub: "Chapter 12 · Topic 4",
        body: `
<p>These questions mix the whole chapter, the way a test does. Name the angle pair (F, Z or C shape) before you use the parallel lines.</p>
<div class="tip-box"><span class="tip-icon">💡</span><span>Write down the rule or formula you use, then substitute, then give the answer with units. Marks are given for each step.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "The supplement of 47° is: (°)", "answer": "133", "topic": "Ch 12 Exam focus"},
        {"type": "input", "text": "The complement of 28° is: (°)", "answer": "62", "topic": "Ch 12 Exam focus"},
        {"type": "input", "text": "Vertically opposite angles are 5x − 20° and 3x + 30°. Find x. (°)", "answer": "25", "topic": "Ch 12 Exam focus"},
        {"type": "mc", "text": "Co-interior angles 110° and 75° show that the lines are:", "options": ["parallel", "not parallel", "perpendicular", "the same line"], "answer": 1, "topic": "Ch 12 Exam focus"},
        {"type": "input", "text": "Three angles on a straight line are x, x + 30° and 2x. Find x. (°)", "answer": "37.5", "altAnswers": ["37,5"], "topic": "Ch 12 Exam focus"},
        { type: "input", text: "AB ∥ CD. Point E lies between the parallel lines, with ∠BAE = 40° and ∠DCE = 35°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":180,\"pts\":{\"A\":[0,4],\"B\":[7,4],\"C\":[0,0],\"D\":[7,0],\"E\":[4.2,2.1]},\"seg\":[[\"A\",\"B\"],[\"C\",\"D\"],[\"A\",\"E\",\"ac\"],[\"C\",\"E\",\"ac\"]],\"par\":[[\"A\",\"B\"],[\"C\",\"D\"]],\"ang\":[[\"B\",\"A\",\"E\",\"40°\"],[\"E\",\"C\",\"D\",\"35°\"],[\"A\",\"E\",\"C\",\"?\",\"ac\"]],\"lab\":{\"E\":\"e\"}}'></div>Find ∠AEC. (°)", answer: "75", topic: "Ch 12 Exam focus" }
      ]
    },
  ],
  workbook: {
    chapter: 12, chapterName: "Geometry of Straight Lines",
    topics: [
      {
        name: "Angle Relationships",
        questions: [
          {
            num: "1",
            text: "Calculate the value of each unknown angle, giving a reason for each step:",
            parts: [
              { label: "a)", text: "Three angles on a straight line are (2x)°, (x + 20)° and 40°. Find x and all angles.", marks: 4 },
              { label: "b)", text: "Angles around a point include (3y)°, (2y + 20)°, (y + 40)° and 90°. Find y.", marks: 4 },
              { label: "c)", text: "Two intersecting lines form angles (4a - 5)° and (2a + 35)°. If they are vertically opposite, find a and both angles.", marks: 4 },
            ]
          },
        ]
      },
      {
        name: "Parallel Lines",
        questions: [
          {
            num: "2",
            text: "AB ∥ CD and EF is a transversal. Angle AEF = (3x + 20)° and angle CFE = (x + 60)°.",
            parts: [
              { label: "a)", text: "Explain why AEF and CFE are alternate interior angles.", marks: 2 },
              { label: "b)", text: "Find x and both angles.", marks: 3 },
              { label: "c)", text: "Find the co-interior angle to AEF on the same side of the transversal.", marks: 2 },
            ]
          },
        ]
      },
      {
        "name": "Solving angle problems with reasons",
        "questions": [
          {
            "num": "3",
            "text": "AB ∥ CD. A transversal cuts AB at E and CD at F. ∠AEF = 3x + 15° and ∠EFD = 5x − 25°.",
            "parts": [
              {
                "label": "a)",
                "text": "Which angle pair are ∠AEF and ∠EFD?",
                "marks": 1
              },
              {
                "label": "b)",
                "text": "Calculate x, with a reason.",
                "marks": 3
              },
              {
                "label": "c)",
                "text": "Calculate ∠BEF, with a reason.",
                "marks": 2
              }
            ]
          }
        ]
      },
    ]
  },
  answerKey: {
    chapter: 12, chapterName: "Chapter 12 — Geometry of Straight Lines",
    topics: [
      {
        name: "Angle Relationships",
        answers: [
          { num: "Q1a", ans: "x = 40; angles: 80°, 60°, 40°", note: "2x + x + 20 + 40 = 180 (∠s on a str line) → 3x = 120 → x = 40" },
          { num: "Q1b", ans: "y = 35; angles: 105°, 90°, 75°, 90°", note: "3y + 2y + 20 + y + 40 + 90 = 360 (∠s around a point) → 6y = 210 → y = 35" },
          { num: "Q1c", ans: "a = 20; both angles = 75°", note: "4a-5=2a+35 → 2a=40 → a=20; angle = 4(20)-5=75°" },
        ]
      },
      {
        name: "Parallel Lines",
        answers: [
          { num: "Q2a", ans: "They are on opposite sides of the transversal between the parallel lines, forming a Z-shape.", note: "Alternate interior angles lie between the parallel lines on opposite sides of the transversal" },
          { num: "Q2b", ans: "x = 20; both angles = 80°", note: "3x+20 = x+60 → 2x=40 → x=20; angle = 80°" },
          { num: "Q2c", ans: "100°", note: "Co-interior angles sum to 180°; 180°-80°=100°" },
        ]
      },
      {
        "name": "Solving angle problems with reasons",
        "answers": [
          {
            "num": "Q3a",
            "ans": "Alternate angles",
            "note": "A Z-shape between the parallel lines"
          },
          {
            "num": "Q3b",
            "ans": "x = 20°",
            "note": "3x + 15 = 5x − 25 (alt ∠s; AB ∥ CD); 40 = 2x"
          },
          {
            "num": "Q3c",
            "ans": "∠BEF = 105°",
            "note": "∠AEF = 75°; 180 − 75 (∠s on a str line)"
          }
        ]
      },
    ]
  }
});
