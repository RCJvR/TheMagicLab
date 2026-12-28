// Math Magician — Grade 10, Chapter 7
// Euclidean Geometry Part 1

MathMagician.registerChapter(7, {
  topics: [
    {
      id: 700,
      chapter: 7,
      name: "Triangles",
      fullName: "Triangle properties, congruence, and similarity",
      lesson: {
        heading: "Triangles — properties, congruence, and similarity",
        sub: "Chapter 7 · Topic 1",
        body: `
          <p>In Grade 10, Euclidean Geometry moves from observation to <strong>proof using theorems</strong>.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Triangle angle sum & exterior angle</div>
            <p>
              The sum of interior angles of a triangle = 180°.<br>
              An exterior angle = sum of the two non-adjacent interior angles.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Congruent triangles (≡)</div>
            <p>Two triangles are congruent if corresponding sides and angles are equal. Conditions:<br>
            <strong>SSS</strong> — three sides<br>
            <strong>SAS</strong> — two sides and included angle<br>
            <strong>AAS</strong> — two angles and corresponding side<br>
            <strong>RHS</strong> — right angle, hypotenuse, side</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Similar triangles (|||)</div>
            <p>Two triangles are similar if:<br>
            • Corresponding angles are equal (AA or AAA), OR<br>
            • Corresponding sides are in proportion (SSS proportionality)<br><br>
            If △ABC ||| △DEF with ratio k, then corresponding sides are in ratio k and areas in ratio k².</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":240,"h":200,"pts":{"P":[2,4],"Q":[0,0],"R":[5,0],"S":[1,2],"T":[3.5,2]},"poly":[["P","Q","R","fl"]],"seg":[["P","Q"],["Q","R"],["R","P"],["S","T","ac"]],"ang":[["P","Q","R","","gn",16],["P","S","T","","gn",14]],"lab":{"S":"w","T":"e"},"cap":"∠P is common and ∠PQR = ∠PST, so △PQR ||| △PST (AA)"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Prove similarity</div>
            <p>In △PQR and △PST, ∠P is common and ∠PQR = ∠PST. Prove △PQR ||| △PST.<br><br>
            In △PQR and △PST:<br>
            ∠P = ∠P (common)<br>
            ∠PQR = ∠PST (given)<br>
            ∴ △PQR ||| △PST (AA)</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Sides and areas of similar triangles: △ABC ||| △DEF</div><div class="example-step"><span class="step-num">1</span><span>The order of the letters shows which sides correspond: AB/DE = BC/EF = AC/DF.</span></div><div class="example-step"><span class="step-num">2</span><span>AB = 4, DE = 10 and AC = 6. 4/10 = 6/DF, so DF = 15.</span></div><div class="example-step"><span class="step-num">3</span><span>If the areas are in the ratio 16 : 49, take the square root for the sides: 4 : 7. If BC = 20, then EF = 20 × 7/4 = 35.</span></div><div class="example-step"><span class="step-num">4</span><span>If D lies on AB, compare AD with the whole side AB, not with DB.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>In an isosceles triangle the angles opposite the equal sides are equal. If the angle between the equal sides is 40°, the other two are (180° − 40°)/2 = 70° each.</span></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Two angles on a straight line add up to 180°. If they are also equal, each one is 90°.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Triangle Angle Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter any two angles — find the third. Or enter an exterior angle and one non-adjacent interior angle.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Mode</div>
                <select id="g10c7mode"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="interior">Interior angles</option>
                  <option value="exterior">Exterior angle</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;" id="g10c7l1">∠A</div>
                <input id="g10c7a1" type="number" value="52" min="0" max="180"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;" id="g10c7l2">∠B</div>
                <input id="g10c7a2" type="number" value="73" min="0" max="180"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c7Btn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Calculate
              </button>
            </div>
            <div id="g10c7Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function updateLabels(){
                const m=document.getElementById('g10c7mode').value;
                document.getElementById('g10c7l1').textContent=m==='interior'?'∠A':'Ext. angle';
                document.getElementById('g10c7l2').textContent=m==='interior'?'∠B':'Non-adj. ∠';
              }
              function calc(){
                const m=document.getElementById('g10c7mode').value;
                const a=parseFloat(document.getElementById('g10c7a1').value);
                const b=parseFloat(document.getElementById('g10c7a2').value);
                const out=document.getElementById('g10c7Out');
                if(isNaN(a)||isNaN(b)||a<=0||b<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive angle values.</span>';return;}
                if(m==='interior'){
                  const c=180-a-b;
                  if(c<=0){out.innerHTML='<span style="color:#fca5a5;">Invalid: angles must sum to 180°.</span>';return;}
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">∠A + ∠B + ∠C = 180°</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);">'+a+'° + '+b+'° + ∠C = 180°</span><br>'
                    +'<span style="color:#6ee7b7;">∠C = '+c+'°</span>';
                } else {
                  if(b>=a){out.innerHTML='<span style="color:#fca5a5;">Non-adjacent interior angle must be less than the exterior angle.</span>';return;}
                  const other=a-b;
                  const third=180-other-b;
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Ext. angle = sum of two non-adjacent interior angles</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);">'+a+'° = '+b+'° + 2nd non-adjacent angle</span><br>'
                    +'<span style="color:#6ee7b7;">2nd non-adjacent angle = '+other+'°</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);">3rd interior angle (adjacent to ext. angle, forming a linear pair) = 180° − '+a+'° = </span><span style="color:#fcd34d;">'+third+'°</span>';
                }
              }
              document.getElementById('g10c7mode').addEventListener('change',()=>{updateLabels();});
              document.getElementById('g10c7Btn').addEventListener('click',calc);
              ['g10c7a1','g10c7a2'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));
              updateLabels();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>An exterior angle is a shortcut — it equals the sum of the two remote interior angles directly, without needing to find all three interior angles first.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: In △ABC, AB = AC and AD bisects ∠BAC, with D on BC. Prove that BD = DC</div><div class="example-step"><span class="step-num">1</span><span>In △ABD and △ACD: AB = AC (given).</span></div><div class="example-step"><span class="step-num">2</span><span>∠BAD = ∠CAD (AD bisects ∠A).</span></div><div class="example-step"><span class="step-num">3</span><span>AD = AD (common).</span></div><div class="example-step"><span class="step-num">4</span><span>△ABD ≡ △ACD (SAS), so BD = DC (≡ △s).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> AAA is not a congruency condition — equal angles only show the triangles have the same shape, not the same size.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "An exterior angle of a triangle measures 110°. One non-adjacent interior angle is 45°. Find the other non-adjacent interior angle.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":180,\"pts\":{\"A\":[1.6,3.6],\"B\":[0,0],\"C\":[4.4,0],\"D\":[6.6,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"D\"]],\"ang\":[[\"A\",\"C\",\"D\",\"110°\",\"gn\",18],[\"C\",\"B\",\"A\",\"45°\",\"or\",22]],\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>",
          options: ["65°", "70°", "55°", "45°"],
          answer: 0,
          topic: "Triangles"
        },
        {
          type: "mc",
          text: "Which set of conditions proves two triangles congruent?",
          options: ["AAA", "SSA", "SAS", "ASS"],
          answer: 2,
          topic: "Triangles"
        },
        {
          type: "mc",
          text: "Two similar triangles have sides in ratio 2:3. The ratio of their areas is:",
          options: ["2:3", "4:9", "8:27", "1:1"],
          answer: 1,
          topic: "Triangles"
        },
        {
          type: "input",
          text: "In △ABC ||| △DEF, AB = 6, DE = 9, and BC = 8. Find EF.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":320,\"h\":170,\"pts\":{\"A\":[1.2,3.2],\"B\":[0,0],\"C\":[4,0],\"D\":[8,4.8],\"E\":[6.2,0],\"F\":[12.2,0]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"],[\"D\",\"E\",\"F\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"6\"],[\"B\",\"C\",\"ln\",null,\"8\"],[\"C\",\"A\"],[\"D\",\"E\",\"ln\",null,\"9\"],[\"E\",\"F\",\"ln\",null,\"?\"],[\"F\",\"D\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"n\",\"E\":\"sw\",\"F\":\"se\"}}'></div>",
          answer: "12",
          topic: "Triangles"
        },
        {
          type: "mc",
          text: "In an isosceles triangle with two equal angles of 52°, the third angle is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":180,\"pts\":{\"A\":[3,3.84],\"B\":[0,0],\"C\":[6,0]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"tick\":[[\"A\",\"B\"],[\"A\",\"C\"]],\"ang\":[[\"C\",\"B\",\"A\",\"52°\",\"gn\",18],[\"A\",\"C\",\"B\",\"52°\",\"gn\",18]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["76°", "128°", "52°", "104°"],
          answer: 0,
          topic: "Triangles"
        },
        {
          type: "input",
          text: "△ABC ||| △DEF and the ratio of their areas is 9:25 (Area ABC : Area DEF). If BC = 12, find EF.",
          answer: "20",
          topic: "Triangles"
        },
        {
          type: "input",
          text: "In isosceles △ABC with AB = AC, the exterior angle at C is 130°. Find the size of ∠A.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":190,\"pts\":{\"A\":[3,3.58],\"B\":[0,0],\"C\":[6,0],\"D\":[8.4,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"D\"]],\"tick\":[[\"A\",\"B\"],[\"A\",\"C\"]],\"ang\":[[\"D\",\"C\",\"A\",\"130°\",\"gn\",18]],\"nolab\":[\"D\"],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"s\"}}'></div>",
          answer: "80",
          altAnswers: ["80°"],
          topic: "Triangles"
        },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":170,\"pts\":{\"A\":[3,4],\"B\":[0,0],\"C\":[6,0],\"D\":[3,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"C\"],[\"A\",\"D\",\"ac\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"C\",1],[\"B\",\"D\",2],[\"D\",\"C\",2]],\"lab\":{\"A\":\"n\",\"D\":\"s\"}}'></div>In △ABC, AB = AC and D is the midpoint of BC. Prove that AD ⊥ BC.", answer: "proof", steps: [{"s":"AB = AC","r":"given"},{"s":"BD = DC","r":"given"},{"s":"AD = AD","r":"common"},{"s":"△ABD ≡ △ACD","r":"SSS","d":[0,1,2]},{"s":"∠ADB = ∠ADC","r":"congr","d":[3]},{"s":"∠ADB + ∠ADC = 180°","r":"strline"},{"s":"∠ADB = 90°, so AD ⊥ BC","r":"above","d":[4,5]}], extra: ["∠B = ∠BAD","AD = BD"], reasons: ["given","common","SSS","SAS","RHS","congr","strline","isos","above"], topic: "Triangles" }
      ]
    },
    {
      id: 701,
      chapter: 7,
      name: "Quadrilaterals & midpoint theorem",
      fullName: "Quadrilateral properties and the midpoint theorem",
      lesson: {
        heading: "Quadrilaterals and the midpoint theorem",
        sub: "Chapter 7 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Quadrilateral properties</div>
            <p>
              <strong>Parallelogram:</strong> Opposite sides ∥ and equal; opposite angles equal; diagonals bisect each other.<br>
              <strong>Rectangle:</strong> All properties of parallelogram + all angles 90°; diagonals equal.<br>
              <strong>Rhombus:</strong> All properties of parallelogram + all sides equal; diagonals bisect at 90° and bisect angles.<br>
              <strong>Square:</strong> All properties of rectangle + rhombus.<br>
              <strong>Trapezium:</strong> One pair of parallel sides.
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","w":150,"h":110,"pts":{"A":[0,0],"B":[4,0],"C":[5.2,2.4],"D":[1.2,2.4]},"nolab":["A","B","C","D"],"poly":[["A","B","C","D","fl"]],"par":[["A","B",1],["D","C",1],["A","D",2],["B","C",2]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"cap":"parallelogram"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":150,"h":110,"pts":{"A":[0,0],"B":[4,0],"C":[4,2.4],"D":[0,2.4]},"nolab":["A","B","C","D"],"poly":[["A","B","C","D","fl"]],"ra":[["D","A","B"],["A","B","C"],["B","C","D"],["C","D","A"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","mu dash"],["B","D","mu dash"]],"cap":"rectangle"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":150,"h":110,"pts":{"A":[0,0],"B":[3,0],"C":[4.8,2.4],"D":[1.8,2.4]},"nolab":["A","B","C","D"],"poly":[["A","B","C","D","fl"]],"tick":[["A","B",1],["B","C",1],["C","D",1],["D","A",1]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","mu dash"],["B","D","mu dash"]],"cap":"rhombus"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":120,"h":110,"pts":{"A":[0,0],"B":[2.4,0],"C":[2.4,2.4],"D":[0,2.4]},"nolab":["A","B","C","D"],"poly":[["A","B","C","D","fl"]],"tick":[["A","B",1],["B","C",1],["C","D",1],["D","A",1]],"ra":[["D","A","B"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"cap":"square"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">📖 Reminder: angles on parallel lines</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:16px 18px;margin:12px 0 4px;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: alternate angles</strong><br>Equal</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: alternate angles</strong><br>Equal</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: corresponding angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: corresponding angles</strong><br>Equal</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: co-interior angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: co-interior angles</strong><br>Add up to 180°</p></div>
            </div>
          </div>
          <div class="def-box">
            <div class="def-box-title">📖 Midpoint theorem</div>
            <p>
              The line segment joining the midpoints of two sides of a triangle is:<br>
              (1) <strong>parallel to the third side</strong>, and<br>
              (2) <strong>equal to half its length</strong>.<br><br>
              Converse: A line through the midpoint of one side of a triangle, parallel to the second side, bisects the third side.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":190,"pts":{"A":[2,4],"B":[0,0],"C":[6,0],"M":[1,2],"N":[4,2]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["A","C"],["B","C","ln",null,"14 cm"],["M","N","ac",null,"7 cm"]],"tick":[["A","M",1],["M","B",1],["A","N",2],["N","C",2]],"par":[["M","N",1],["B","C",1]],"lab":{"M":"w","N":"e"},"cap":"M and N are midpoints, so MN ∥ BC and MN = ½BC"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Using the midpoint theorem</div>
            <p>In △ABC, M is the midpoint of AB and N is the midpoint of AC.<br>
            If BC = 14 cm, then MN = 7 cm (half of BC).<br>
            Also, MN ∥ BC.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Midpoint theorem with x: DE = x + 3 and BC = 3x − 1</div><div class="example-step"><span class="step-num">1</span><span>D and E are the midpoints of AB and AC, so BC = 2 × DE.</span></div><div class="example-step"><span class="step-num">2</span><span>3x − 1 = 2(x + 3) = 2x + 6, so x = 7.</span></div><div class="example-step"><span class="step-num">3</span><span>DE = 10 and BC = 20. Check: 10 is half of 20 ✓</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Two angles next to each other in a parallelogram are co-interior angles, so they add up to 180°. If one is 65°, the one next to it is 115°.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Similarity & Midpoint Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Work with the midpoint theorem or similar triangle ratios.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Mode</div>
                <select id="g10c7bmode"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="midpoint">Midpoint theorem</option>
                  <option value="similar">Similar triangles</option>
                </select>
              </div>
              <div id="g10c7bInputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <button id="g10c7bBtn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Calculate
              </button>
            </div>
            <div id="g10c7bOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function makeInput(id, label, val){
                return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div>'
                  +'<input id="'+id+'" type="number" value="'+val+'" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';
              }
              function buildInputs(){
                const m=document.getElementById('g10c7bmode').value;
                const c=document.getElementById('g10c7bInputs');
                if(m==='midpoint'){
                  c.innerHTML=makeInput('g10c7bv1','Known side','18')+makeInput('g10c7bv2','Find (0=BC)','0');
                } else {
                  c.innerHTML=makeInput('g10c7bv1','Side 1 (△1)','6')+makeInput('g10c7bv2','Side 1 (△2)','9')+makeInput('g10c7bv3','Side 2 (△1)','8');
                }
                ['g10c7bv1','g10c7bv2','g10c7bv3'].forEach(id=>{
                  const el=document.getElementById(id);
                  if(el) el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
                });
              }
              function calc(){
                const m=document.getElementById('g10c7bmode').value;
                const out=document.getElementById('g10c7bOut');
                if(m==='midpoint'){
                  const v1=parseFloat(document.getElementById('g10c7bv1').value);
                  const v2=parseFloat(document.getElementById('g10c7bv2').value);
                  if(isNaN(v1)||v1<=0){out.innerHTML='<span style="color:#fca5a5;">Enter a valid side length.</span>';return;}
                  if(v2===0){
                    out.innerHTML='<span style="color:rgba(221,225,240,0.62);">BC (full side) = '+v1+', so MN = BC ÷ 2 = </span><span style="color:#6ee7b7;">'+v1/2+' units</span><br>'
                      +'<span style="color:rgba(221,225,240,0.62);font-size:13px;">MN ∥ BC (midpoint theorem)</span>';
                  } else {
                    out.innerHTML='<span style="color:rgba(221,225,240,0.62);">MN = '+v1+', so BC = MN × 2 = </span><span style="color:#6ee7b7;">'+v1*2+' units</span><br>'
                      +'<span style="color:rgba(221,225,240,0.62);font-size:13px;">MN ∥ BC (midpoint theorem)</span>';
                  }
                } else {
                  const s1=parseFloat(document.getElementById('g10c7bv1').value);
                  const s2=parseFloat(document.getElementById('g10c7bv2').value);
                  const s3=parseFloat(document.getElementById('g10c7bv3').value);
                  if([s1,s2,s3].some(isNaN)||[s1,s2,s3].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Enter valid side lengths.</span>';return;}
                  const ratio=s2/s1;
                  const s4=s3*ratio;
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Scale factor k = '+s2+' ÷ '+s1+' = '+ratio.toFixed(4)+'</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);">Corresponding side = '+s3+' × '+ratio.toFixed(4)+' = </span><span style="color:#6ee7b7;">'+s4.toFixed(2)+' units</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);font-size:13px;">Area ratio = k² = '+(ratio*ratio).toFixed(4)+'</span>';
                }
              }
              document.getElementById('g10c7bmode').addEventListener('change',()=>{buildInputs();});
              document.getElementById('g10c7bBtn').addEventListener('click',calc);
              buildInputs();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>In similar triangles, sides scale by factor k but areas scale by k². If sides double, the area quadruples.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: In △ABC, AB = 20 cm, AC = 22 cm and BC = 26 cm. D, E and F are the midpoints of AB, AC and BC</div><div class="example-step"><span class="step-num">1</span><span>Midpoint theorem: DE ∥ BC and DE = ½BC = 13 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>In the same way EF = ½AB = 10 cm and DF = ½AC = 11 cm. Each side of △DEF is half a side of △ABC.</span></div><div class="example-step"><span class="step-num">3</span><span>So the perimeter of △DEF is half the perimeter of △ABC: 13 + 10 + 11 = 34 cm, and half of 68 cm is 34 cm.</span></div><div class="example-step"><span class="step-num">4</span><span>Converse: a line through the midpoint of one side, parallel to a second side, bisects the third side.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> The midpoint theorem needs both points to be midpoints; state “midpoint theorem” as the reason for both DE ∥ BC and DE = ½BC.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "In a parallelogram, one angle is 70°. An adjacent angle is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":160,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[7.6,3.2],\"D\":[1.6,3.2]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\",\"ln\",null,null],[\"D\",\"A\",\"ln\",null,null]],\"par\":[[\"A\",\"B\",1],[\"D\",\"C\",1],[\"A\",\"D\",2],[\"B\",\"C\",2]],\"ang\":[[\"B\",\"A\",\"D\",\"70°\",\"gn\",18]]}'></div>",
          options: ["70°", "110°", "140°", "35°"],
          answer: 1,
          topic: "Quadrilaterals & midpoint theorem"
        },
        {
          type: "mc",
          text: "Which quadrilateral has diagonals that bisect each other at right angles AND bisect the vertex angles?",
          options: ["Rectangle", "Parallelogram", "Rhombus", "Trapezium"],
          answer: 2,
          topic: "Quadrilaterals & midpoint theorem"
        },
        {
          type: "input",
          text: "In △PQR, M is the midpoint of PQ and N is the midpoint of PR. If QR = 18, find MN.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":190,\"pts\":{\"Q\":[0,0],\"R\":[7,0],\"P\":[2.5,5],\"M\":[1.25,2.5],\"N\":[4.75,2.5]},\"poly\":[[\"P\",\"Q\",\"R\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\",\"ln\",null,\"18\"],[\"R\",\"P\"],[\"M\",\"N\",\"ac\"]],\"tick\":[[\"P\",\"M\",1],[\"M\",\"Q\",1],[\"P\",\"N\",2],[\"N\",\"R\",2]],\"lab\":{\"M\":\"w\",\"N\":\"e\",\"P\":\"n\"}}'></div>",
          answer: "9",
          topic: "Quadrilaterals & midpoint theorem"
        },
        {
          type: "mc",
          text: "The diagonals of a rectangle are 10 cm. One side is 6 cm. The other side is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":320,\"h\":180,\"pts\":{\"A\":[0,0],\"B\":[8,0],\"C\":[8,6],\"D\":[0,6]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,\"6 cm\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"txt\":[[3.4,3.4,\"10 cm\",\"ac\"]]}'></div>",
          options: ["4 cm", "8 cm", "√136 cm", "16 cm"],
          answer: 1,
          topic: "Quadrilaterals & midpoint theorem"
        },
        {
          type: "mc",
          text: "ABCD is a parallelogram. If AC = 20, the diagonals bisect each other, so AO =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":160,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[7.6,3.2],\"D\":[1.6,3.2],\"O\":[3.8,1.6]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\",\"ln\",null,null],[\"D\",\"A\",\"ln\",null,null],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"mu dash\"]],\"par\":[[\"A\",\"B\",1],[\"D\",\"C\",1],[\"A\",\"D\",2],[\"B\",\"C\",2]],\"lab\":{\"O\":\"n\"}}'></div>",
          options: ["20", "10", "5", "Cannot determine"],
          answer: 1,
          topic: "Quadrilaterals & midpoint theorem"
        },
        {
          type: "input",
          text: "In △XYZ, D and E are the midpoints of XY and XZ. DE = 2x + 1 and YZ = 5x − 4. Find YZ.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":190,\"pts\":{\"Y\":[0,0],\"Z\":[7,0],\"X\":[2.5,5],\"D\":[1.25,2.5],\"E\":[4.75,2.5]},\"poly\":[[\"X\",\"Y\",\"Z\",\"fl\"]],\"seg\":[[\"X\",\"Y\"],[\"Y\",\"Z\",\"ln\",null,\"5x − 4\"],[\"Z\",\"X\"],[\"D\",\"E\",\"ac\"]],\"tick\":[[\"X\",\"D\",1],[\"D\",\"Y\",1],[\"X\",\"E\",2],[\"E\",\"Z\",2]],\"lab\":{\"D\":\"w\",\"E\":\"e\",\"X\":\"n\"},\"txt\":[[3,2.75,\"2x + 1\",\"ac\"]]}'></div>",
          answer: "26",
          topic: "Quadrilaterals & midpoint theorem"
        },
        {
          type: "input",
          text: "Rectangle ABCD has diagonals AC = 3x − 2 and BD = x + 10. Using the fact that a rectangle's diagonals are equal, find AC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"pts\":{\"A\":[0,0],\"B\":[7,0],\"C\":[7,4],\"D\":[0,4]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"hl\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"txt\":[[5.1,3.45,\"3x − 2\",\"ac\",\"end\"],[4.75,0.55,\"x + 10\",\"hl\",\"end\"]]}'></div>",
          answer: "16",
          topic: "Quadrilaterals & midpoint theorem"
        },
        { type: "input", text: "P, Q, R and S are the midpoints of the sides AB, BC, CD and DA of quadrilateral ABCD. The diagonals are AC = 10 and BD = 14.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":220,\"pts\":{\"A\":[0,0],\"B\":[8,-1],\"C\":[10,6],\"D\":[2,7],\"P\":[4,-0.5],\"Q\":[9,2.5],\"R\":[6,6.5],\"S\":[1,3.5]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"mu dash\"],[\"B\",\"D\",\"mu dash\"],[\"P\",\"Q\",\"ac\"],[\"Q\",\"R\",\"ac\"],[\"R\",\"S\",\"ac\"],[\"S\",\"P\",\"ac\"]],\"dots\":[\"P\",\"Q\",\"R\",\"S\"],\"txt\":[[8.3,4.3,\"10\",\"len\"],[7.1,0.9,\"14\",\"len\"]]}'></div>Find the perimeter of PQRS.", answer: "24", topic: "Quadrilaterals & midpoint theorem" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":160,\"pts\":{\"A\":[2,4],\"B\":[0,0],\"C\":[7,0],\"D\":[1,2],\"E\":[4.5,2],\"F\":[3.5,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"C\"],[\"D\",\"E\",\"ac\"],[\"E\",\"F\",\"ac\"]],\"tick\":[[\"A\",\"D\",1],[\"D\",\"B\",1],[\"A\",\"E\",2],[\"E\",\"C\",2],[\"B\",\"F\",3],[\"F\",\"C\",3]],\"lab\":{\"A\":\"n\",\"D\":\"w\",\"E\":\"e\",\"F\":\"s\"}}'></div>D, E and F are the midpoints of AB, AC and BC of △ABC. Prove that BDEF is a parallelogram.", answer: "proof", steps: [{"s":"DE ∥ BC, so DE ∥ BF","r":"midpt"},{"s":"EF ∥ AB, so EF ∥ BD","r":"midpt"},{"s":"BDEF is a parallelogram","r":"bothpar","d":[0,1]}], extra: ["DE = BC","BD = BF"], reasons: ["midpt","given","bothpar","oppsides","diagconv","corr","above"], topic: "Quadrilaterals & midpoint theorem" }
      ]
    },
    {
      id: 702,
      chapter: 7,
      name: "Special quadrilaterals — kite & trapezium",
      fullName: "Defining and proving properties of the kite and trapezium",
      lesson: {
        heading: "The kite and trapezium — definitions and properties",
        sub: "Chapter 7 · Topic 3",
        body: `
          <p>CAPS requires you to <strong>define</strong> each special quadrilateral precisely, then <strong>investigate and prove</strong> its properties — not simply memorise a list of facts.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Kite — definition and properties</div>
            <p>
              A <strong>kite</strong> is a quadrilateral with <strong>two pairs of adjacent sides equal</strong>.<br>
              Properties (provable from the definition using congruent triangles):<br>
              • One diagonal bisects the other at 90° (the axis of symmetry).<br>
              • One pair of opposite angles (between the unequal sides) are equal.<br>
              • The axis of symmetry bisects the angles it passes through.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":200,"h":220,"pts":{"K":[0,4],"I":[-2,1.5],"T":[0,-2],"E":[2,1.5],"O":[0,1.5]},"nolab":["O"],"poly":[["K","I","T","E","fl"]],"seg":[["K","I"],["I","T"],["T","E"],["E","K"],["K","T","ac"],["I","E","mu dash"]],"tick":[["K","I",1],["K","E",1],["T","I",2],["T","E",2]],"ra":[["I","O","K"]],"cap":"Kite KITE: KI = KE, TI = TE; the diagonals meet at 90°"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Trapezium — definition and properties</div>
            <p>
              A <strong>trapezium</strong> is a quadrilateral with <strong>exactly one pair of parallel sides</strong>.<br>
              Co-interior angles between the parallel sides are supplementary (add to 180°) — this follows directly from the parallel-line angle theorems.<br>
              A trapezium has no general rule linking its diagonals unless further information (like it being isosceles) is given.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":220,"h":140,"pts":{"A":[0,0],"B":[6,0],"C":[4.5,3],"D":[1.5,3]},"poly":[["A","B","C","D","fl2"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"par":[["A","B",1],["D","C",1]],"cap":"Trapezium: one pair of parallel sides"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Proving a kite property</div>
            <p>
              In kite KITE with KI = KE and TI = TE, diagonal KT is drawn. Prove KT bisects ∠IKE.<br>
              In △KIT and △KET: <span class="math">KI = KE</span> (given), <span class="math">TI = TE</span> (given), <span class="math">KT = KT</span> (common)<br>
              <span class="math">∴ △KIT ≡ △KET</span> (SSS)<br>
              <span class="math">∴ ∠IKT = ∠EKT</span> (corresponding ∠s of congruent triangles) — so KT bisects ∠IKE.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 A single counter-example disproves a conjecture</div>
            <p>If you're asked to investigate a property, one clear counter-example is enough to show a conjecture is false — but proving a conjecture true requires a general argument (using congruency or known theorems), not just checking several examples.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: The diagonals of a kite: AB = AD = 13, CB = CD = 15 and BD = 24</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":190,"pts":{"A":[0,5],"B":[-12,0],"C":[0,-9],"D":[12,0],"O":[0,0]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B","ln",null,"13"],["B","C","ln",null,"15"],["C","D"],["D","A"],["A","C","ac"],["B","D","mu dash"]],"ra":[["A","O","D"]],"lab":{"O":"se"}}'></div><div class="example-step"><span class="step-num">1</span><span>AC bisects BD at 90°, so BO = 12 and there are right angles at O.</span></div><div class="example-step"><span class="step-num">2</span><span>In △ABO: AO² = 13² − 12² = 25, so AO = 5.</span></div><div class="example-step"><span class="step-num">3</span><span>In △CBO: OC² = 15² − 12² = 81, so OC = 9.</span></div><div class="example-step"><span class="step-num">4</span><span>AC = 5 + 9 = 14.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>The four angles of any quadrilateral add up to 360°, because a diagonal divides it into two triangles: 2 × 180° = 360°.</span></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>A kite's two diagonals are <strong>not both</strong> axes of symmetry — only the diagonal joining the vertices between the equal sides is. Sketch a kite and test this yourself.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A kite has two pairs of:",
          options: ["Adjacent sides equal", "Opposite sides equal", "Opposite sides parallel", "Adjacent angles equal"],
          answer: 0,
          topic: "Special quadrilaterals — kite & trapezium"
        },
        {
          type: "mc",
          text: "In a trapezium with one pair of parallel sides, the co-interior angles between those parallel sides are:",
          options: ["Supplementary (sum to 180°)", "Equal", "Complementary (sum to 90°)", "Always 90° each"],
          answer: 0,
          topic: "Special quadrilaterals — kite & trapezium"
        },
        {
          type: "input",
          text: "In trapezium ABCD with AB ∥ DC, angle A = 110°. Find angle D (co-interior with A).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":160,\"pts\":{\"A\":[1.3,3.4],\"B\":[5.6,3.4],\"C\":[7,0],\"D\":[0,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"par\":[[\"A\",\"B\"],[\"D\",\"C\"]],\"ang\":[[\"D\",\"A\",\"B\",\"110°\",\"gn\",16],[\"C\",\"D\",\"A\",\"?\",\"or\",18]]}'></div>",
          answer: "70",
          topic: "Special quadrilaterals — kite & trapezium"
        },
        {
          type: "mc",
          text: "In a kite, the diagonal that lies along the axis of symmetry:",
          options: ["Bisects the other diagonal at 90°", "Is equal in length to the other diagonal", "Is parallel to two sides", "Bisects only one angle of the kite"],
          answer: 0,
          topic: "Special quadrilaterals — kite & trapezium"
        },
        {
          type: "mc",
          text: "To disprove the conjecture 'every trapezium has equal diagonals', you need:",
          options: ["Just one counter-example", "At least three counter-examples", "A general proof", "It cannot be disproved"],
          answer: 0,
          topic: "Special quadrilaterals — kite & trapezium"
        },
        {
          type: "input",
          text: "In kite ABCD (AB = AD, CB = CD), ∠A = 70° and ∠B = ∠D = 115°. Find ∠C (using the angle sum of a quadrilateral).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":230,\"pts\":{\"A\":[0,5],\"B\":[-3.5,0],\"C\":[0,-2.2],\"D\":[3.5,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\"],[\"D\",\"A\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"D\",1],[\"C\",\"B\",2],[\"C\",\"D\",2]],\"ang\":[[\"B\",\"A\",\"D\",\"70°\",\"gn\",20],[\"A\",\"B\",\"C\",\"115°\",\"or\",13],[\"C\",\"D\",\"A\",\"115°\",\"or\",13]]}'></div>",
          answer: "60",
          altAnswers: ["60°"],
          topic: "Special quadrilaterals — kite & trapezium"
        },
        {
          type: "input",
          text: "In trapezium PQRS, PQ ∥ SR. ∠P = (2x + 10)° and ∠S = (3x − 5)° are co-interior angles. Find ∠P.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":170,\"pts\":{\"P\":[1,3.4],\"Q\":[5.4,3.4],\"R\":[7,0],\"S\":[0,0]},\"poly\":[[\"P\",\"Q\",\"R\",\"S\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"S\"],[\"S\",\"P\"]],\"par\":[[\"P\",\"Q\"],[\"S\",\"R\"]],\"ang\":[[\"S\",\"P\",\"Q\",\"\",\"gn\",16],[\"R\",\"S\",\"P\",\"\",\"or\",16]],\"txt\":[[1.55,2.75,\"2x + 10°\",\"gn\",\"start\"],[0.85,0.35,\"3x − 5°\",\"or\",\"start\"]]}'></div>",
          answer: "80",
          altAnswers: ["80°"],
          topic: "Special quadrilaterals — kite & trapezium"
        },
        { type: "input", text: "In kite ABCD, AB = AD = 10, CB = CD = 17 and the short diagonal BD = 16. Find the length of the long diagonal AC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":230,\"pts\":{\"A\":[0,6],\"B\":[-8,0],\"C\":[0,-15],\"D\":[8,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"10\"],[\"B\",\"C\",\"ln\",null,\"17\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"B\",\"D\",\"ac\"],[\"A\",\"C\",\"mu dash\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"D\",1],[\"C\",\"B\",2],[\"C\",\"D\",2]],\"txt\":[[-3.4,0.7,\"16\",\"ac\"]]}'></div>", answer: "21", topic: "Special quadrilaterals — kite & trapezium" }
      ]
    },
    {
      id: 703,
      chapter: 7,
      name: "Special quadrilaterals — parallelogram family",
      fullName: "Proving properties of the parallelogram, rectangle, rhombus, and square",
      lesson: {
        heading: "The parallelogram family — rectangle, rhombus, and square",
        sub: "Chapter 7 · Topic 4",
        body: `
          <p>The rectangle, rhombus, and square are all <strong>special cases of the parallelogram</strong> — each adds extra conditions on top of the basic parallelogram properties.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Parallelogram — the base definition</div>
            <p>
              A <strong>parallelogram</strong> is a quadrilateral with <strong>two pairs of opposite sides parallel</strong>.<br>
              From this definition alone, you can prove: opposite sides are equal, opposite angles are equal, and the diagonals bisect each other.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Building up the family</div>
            <p>
              <strong>Rectangle</strong> = parallelogram + all angles 90° → diagonals are also <strong>equal</strong>.<br>
              <strong>Rhombus</strong> = parallelogram + all sides equal → diagonals <strong>bisect each other at 90°</strong> and <strong>bisect the vertex angles</strong>.<br>
              <strong>Square</strong> = rectangle + rhombus (all properties of both) → diagonals are equal, bisect each other at 90°, and bisect the angles.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":240,"h":150,"pts":{"A":[0,0],"B":[5,0],"C":[6.5,3],"D":[1.5,3]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["B","D","ac"]],"par":[["A","B",1],["D","C",1],["A","D",2],["B","C",2]],"ang":[["D","B","A","1","gn",18],["B","D","C","1","gn",18],["B","D","A","2","or",14],["D","B","C","2","or",14]],"cap":"Diagonal BD makes two pairs of alternate angles"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Proving opposite angles of a parallelogram are equal</div>
            <p>
              In parallelogram ABCD, prove <span class="math">∠A = ∠C</span>.<br>
              Draw diagonal BD. Since AB ∥ DC: <span class="math">∠ABD = ∠BDC</span> (alt ∠s).<br>
              Since AD ∥ BC: <span class="math">∠ADB = ∠DBC</span> (alt ∠s).<br>
              <span class="math">BD = BD</span> (common) → <span class="math">△ABD ≡ △CDB</span> (AAS)<br>
              <span class="math">∴ ∠A = ∠C</span> (corresponding ∠s of congruent triangles).
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Quick identification chart</div>
            <p>
              | Shape | Sides | Angles | Diagonals |<br>
              | Parallelogram | opp. sides ∥ and = | opp. ∠s = | bisect each other |<br>
              | Rectangle | as above | all 90° | equal + bisect each other |<br>
              | Rhombus | all sides = | opp. ∠s = | bisect each other at 90°, bisect ∠s |<br>
              | Square | all sides = | all 90° | equal, bisect at 90°, bisect ∠s |
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: The side of a rhombus with diagonals 10 cm and 24 cm</div><div class="mf-fig" data-fig='{"t":"geo","w":270,"h":150,"pts":{"A":[-12,0],"B":[0,-5],"C":[12,0],"D":[0,5],"O":[0,0]},"nolab":["A","B","C","D","O"],"poly":[["A","B","C","D","fl"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","mu dash"],["B","D","mu dash"]],"ra":[["C","O","D"]],"txt":[[6,-1.7,"12","len"],[-1.3,2,"5","len"],[7.6,3.4,"?","ac"]]}'></div><div class="example-step"><span class="step-num">1</span><span>The diagonals bisect each other at 90°, so they make four right-angled triangles with short sides 5 cm and 12 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>Side² = 5² + 12² = 169, so each side is 13 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A bisector in a parallelogram: AB = 9, AD = 4, and BF bisects ∠ABC</div><div class="mf-fig" data-fig='{"t":"geo","w":290,"h":140,"pts":{"A":[0,0],"B":[9,0],"C":[10.5,3.708],"D":[1.5,3.708],"F":[6.5,3.708]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B","ln",null,"9"],["B","C"],["C","D"],["D","A","ln",null,"4"],["B","F","ac"]],"ang":[["F","B","A","","gn",20],["C","B","F","","gn",25],["C","F","B","","or",16]],"lab":{"F":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠ABF = ∠CFB (alt ∠s, AB ∥ DC).</span></div><div class="example-step"><span class="step-num">2</span><span>∠ABF = ∠CBF (BF bisects ∠ABC), so ∠CFB = ∠CBF.</span></div><div class="example-step"><span class="step-num">3</span><span>△CBF is isosceles, so CF = CB = 4.</span></div><div class="example-step"><span class="step-num">4</span><span>DC = AB = 9, so DF = 9 − 4 = 5.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>To prove a quadrilateral is a <em>specific</em> type, you must show it satisfies that shape's <em>definition</em> first — proving "diagonals bisect each other" alone only proves it's a parallelogram, not automatically a rectangle or rhombus.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Which property is true for a rhombus but not for a general parallelogram?",
          options: ["Diagonals bisect each other at 90°", "Opposite sides are parallel", "Opposite angles are equal", "Diagonals bisect each other"],
          answer: 0,
          topic: "Special quadrilaterals — parallelogram family"
        },
        {
          type: "input",
          text: "In rectangle ABCD, diagonal AC = 26 cm. Find diagonal BD.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"pts\":{\"A\":[0,0],\"B\":[7,0],\"C\":[7,4],\"D\":[0,4]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"mu dash\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"txt\":[[4.9,3.4,\"26 cm\",\"ac\",\"end\"]]}'></div>",
          answer: "26",
          topic: "Special quadrilaterals — parallelogram family"
        },
        {
          type: "mc",
          text: "A quadrilateral has diagonals that bisect each other but are NOT equal and NOT perpendicular. It must be a:",
          options: ["Parallelogram (but not rectangle, rhombus, or square)", "Rectangle", "Rhombus", "Kite"],
          answer: 0,
          topic: "Special quadrilaterals — parallelogram family"
        },
        {
          type: "mc",
          text: "To prove a parallelogram is a rhombus, which single condition is sufficient?",
          options: ["One pair of adjacent sides are equal", "The diagonals are equal", "One angle is 90°", "The diagonals bisect each other"],
          answer: 0,
          topic: "Special quadrilaterals — parallelogram family"
        },
        {
          type: "input",
          text: "In rhombus PQRS, diagonal PR = 16 and diagonal QS = 12. The diagonals intersect at O. Find PO (half of PR).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":190,\"pts\":{\"P\":[-8,0],\"Q\":[0,-6],\"R\":[8,0],\"S\":[0,6],\"O\":[0,0]},\"poly\":[[\"P\",\"Q\",\"R\",\"S\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"S\"],[\"S\",\"P\"],[\"P\",\"R\",\"ac\"],[\"Q\",\"S\",\"mu dash\"]],\"ra\":[[\"R\",\"O\",\"S\"]],\"tick\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"S\"],[\"S\",\"P\"]],\"lab\":{\"O\":\"sw\"},\"nolab\":[]}'></div>",
          answer: "8",
          topic: "Special quadrilaterals — parallelogram family"
        },
        {
          type: "input",
          text: "A rhombus has diagonals of length 16 cm and 12 cm. Find the length of one side of the rhombus.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":190,\"pts\":{\"A\":[-8,0],\"B\":[0,-6],\"C\":[8,0],\"D\":[0,6],\"O\":[0,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"mu dash\"]],\"ra\":[[\"C\",\"O\",\"D\"]],\"tick\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"O\"]}'></div>",
          answer: "10",
          altAnswers: ["10 cm"],
          topic: "Special quadrilaterals — parallelogram family"
        },
        {
          type: "input",
          text: "Rectangle PQRS has diagonals PR = 5x − 3 and QS = 2x + 12. Find PR.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"pts\":{\"P\":[0,0],\"Q\":[7,0],\"R\":[7,4],\"S\":[0,4]},\"poly\":[[\"P\",\"Q\",\"R\",\"S\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\",\"ln\",null,null],[\"R\",\"S\"],[\"S\",\"P\"],[\"P\",\"R\",\"ac\"],[\"Q\",\"S\",\"hl\"]],\"ra\":[[\"P\",\"Q\",\"R\"]],\"txt\":[[5.1,3.45,\"5x − 3\",\"ac\",\"end\"],[4.75,0.55,\"2x + 12\",\"hl\",\"end\"]]}'></div>",
          answer: "22",
          topic: "Special quadrilaterals — parallelogram family"
        },
        { type: "input", text: "ABCD is a parallelogram with AB = 10 and AD = 6. The bisector of ∠DAB meets DC at E.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":160,\"pts\":{\"A\":[0,0],\"B\":[10,0],\"C\":[13,5.2],\"D\":[3,5.2],\"E\":[9,5.2]},\"poly\":[[\"A\",\"B\",\"C\",\"D\"]],\"seg\":[[\"A\",\"E\",\"ac\"],[\"A\",\"B\",null,null,\"10\"],[\"A\",\"D\",null,null,\"6\"],[\"D\",\"C\"],[\"C\",\"B\"]],\"ang\":[[\"B\",\"A\",\"E\",null,null,22],[\"E\",\"A\",\"D\",null,null,26]]}'></div>Find the length of EC.", answer: "4", topic: "Special quadrilaterals — parallelogram family" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[5,0],\"C\":[6.5,3],\"D\":[1.5,3]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"]],\"par\":[[\"A\",\"B\",1],[\"D\",\"C\",1],[\"A\",\"D\",2],[\"B\",\"C\",2]]}'></div>ABCD is a parallelogram. Use the diagonal AC to prove that ∠B = ∠D.", answer: "proof", steps: [{"s":"AB = CD","r":"oppsides"},{"s":"BC = DA","r":"oppsides"},{"s":"AC = CA","r":"common"},{"s":"△ABC ≡ △CDA","r":"SSS","d":[0,1,2]},{"s":"∠B = ∠D","r":"congr","d":[3]}], extra: ["AB = BC","AC = BD"], reasons: ["oppsides","common","SSS","SAS","congr","alt","diagbis","given"], topic: "Special quadrilaterals — parallelogram family" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 7 Workbook — Euclidean Geometry",
    questions: [
      {
        number: 1,
        text: "In △ABC, D is on AB and E is on AC such that DE ∥ BC. AD = 4, DB = 6, and BC = 15.",
        parts: [
          { label: "a", text: "Show that △ADE ||| △ABC.", marks: 4 },
          { label: "b", text: "Calculate DE.", marks: 3 },
          { label: "c", text: "If the area of △ADE is 16 cm², find the area of △ABC.", marks: 3 }
        ]
      },
      {
        number: 2,
        text: "PQRS is a parallelogram where PQ = 2x − 3 and RS = x + 4. The diagonal PR = 18.",
        parts: [
          { label: "a", text: "Find x.", marks: 3 },
          { label: "b", text: "Hence find PQ.", marks: 1 },
          { label: "c", text: "Find PT where T is the intersection of the diagonals.", marks: 2 }
        ]
      },
      {
        number: 3,
        text: "In △ABC, M and N are the midpoints of AB and AC respectively. MN = 3x − 2 and BC = 4x + 6.",
        parts: [
          { label: "a", text: "Use the midpoint theorem to write an equation.", marks: 2 },
          { label: "b", text: "Solve for x.", marks: 2 },
          { label: "c", text: "Find BC.", marks: 1 }
        ]
      },
      { number: 4, text: "<strong>Exam-style question</strong> — In △ABC, D is the midpoint of AB and E is the midpoint of AC. BC = 22 cm and ∠ABC = 62°. Separately, PQRS is a parallelogram with ∠P = 3x + 10° and ∠Q = 2x − 5°.<div style=\"display:flex;flex-wrap:wrap;gap:4px 24px;justify-content:center\"><div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":190,\"pts\":{\"B\":[0,0],\"C\":[7,0],\"A\":[2.5,5],\"D\":[1.25,2.5],\"E\":[4.75,2.5]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,\"22 cm\"],[\"C\",\"A\"],[\"D\",\"E\",\"ac\"]],\"tick\":[[\"A\",\"D\",1],[\"D\",\"B\",1],[\"A\",\"E\",2],[\"E\",\"C\",2]],\"ang\":[[\"C\",\"B\",\"A\",\"62°\",\"gn\",18]],\"lab\":{\"D\":\"w\",\"E\":\"e\"},\"dots\":[\"D\",\"E\"]}'></div><div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":150,\"pts\":{\"P\":[0,0],\"Q\":[7,0],\"R\":[8.5,3],\"S\":[1.5,3]},\"poly\":[[\"P\",\"Q\",\"R\",\"S\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"S\"],[\"S\",\"P\"]],\"par\":[[\"P\",\"Q\",1],[\"S\",\"R\",1],[\"P\",\"S\",2],[\"Q\",\"R\",2]],\"ang\":[[\"Q\",\"P\",\"S\",\"\",\"gn\",18],[\"R\",\"Q\",\"P\",\"\",\"or\",16]],\"txt\":[[1.0,0.35,\"3x + 10°\",\"gn\",\"start\"],[6.3,0.35,\"2x − 5°\",\"or\",\"end\"]]}'></div></div>", parts: [{ label: "a", text: "State the midpoint theorem.", marks: 2 }, { label: "b", text: "Calculate the length of DE.", marks: 1 }, { label: "c", text: "Calculate ∠ADE. Give a reason.", marks: 2 }, { label: "d", text: "Calculate x, and hence the sizes of ∠P and ∠R.", marks: 4 }, { label: "e", text: "State TWO properties of a rhombus that are not true of every parallelogram.", marks: 2 }, { label: "f", text: "Name the quadrilateral that has (i) exactly one pair of opposite sides parallel, (ii) two pairs of adjacent sides equal.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "∠A common; ∠ADE=∠ABC (corr angles, DE∥BC) → AA → △ADE|||△ABC",
        b: "AD/AB = DE/BC → 4/10 = DE/15 → DE = 6",
        c: "Area ratio = (4/10)² = 16/100 → Area ABC = 100 cm²"
      },
      2: {
        a: "PQ=RS (opp sides parallelogram): 2x−3=x+4 → x=7",
        b: "PQ = 11",
        c: "PT = PR/2 = 9"
      },
      3: {
        a: "MN = ½BC → 3x−2 = ½(4x+6)",
        b: "3x−2=2x+3 → x=5",
        c: "BC = 26"
      },
      4: { a: "The line joining the midpoints of two sides of a triangle is parallel to the third side and equal to half of it", b: "DE = ½BC = 11 cm", c: "∠ADE = 62° (corresponding angles, DE ∥ BC)", d: "Co-interior angles of a parallelogram: 3x + 10 + 2x − 5 = 180 → 5x = 175 → x = 35; ∠P = 115° and ∠R = ∠P = 115° (opposite angles of a parallelogram)", e: "Any two: all four sides are equal; the diagonals bisect each other at right angles; the diagonals bisect the angles", f: "(i) trapezium (ii) kite" }
    }
  }
});
