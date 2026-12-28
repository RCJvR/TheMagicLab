// Math Magician — Grade 11, Chapter 8
// Euclidean Geometry — Circle Geometry

MathMagician.registerChapter(8, {
  topics: [
    {
      id: 800,
      chapter: 8,
      name: "Circle theorems",
      fullName: "Theorems about circles — chords, angles, and arcs",
      lesson: {
        heading: "Circle theorems",
        sub: "Chapter 8 · Topic 1",
        body: `
          <p>Circle geometry is a major new section in Grade 11. You must know the theorems AND be able to prove them formally.</p>

          <div class="def-box">
            <div class="def-box-title">📖 The eight key circle theorems</div>
            <p>
              <strong>1. Chord and centre:</strong> The perpendicular from the centre to a chord bisects the chord.<br>
              <strong>2. Perpendicular bisector:</strong> The perpendicular bisector of a chord passes through the centre.<br>
              <strong>3. Central angle:</strong> The angle subtended by an arc at the centre is double the angle subtended at the circumference.<br>
              <strong>4. Same arc:</strong> Angles in the same segment are equal (angles subtended by the same arc).<br>
              <strong>5. Semicircle:</strong> The angle in a semicircle is 90°.<br>
              <strong>6. Cyclic quadrilateral:</strong> Opposite angles of a cyclic quadrilateral are supplementary (sum to 180°).<br>
              <strong>7. Exterior angle:</strong> The exterior angle of a cyclic quadrilateral equals the interior opposite angle.<br>
              <strong>8. Tangent-radius:</strong> The tangent to a circle is perpendicular to the radius at the point of contact.
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"M":[0,-1.5]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["O","M","ac"]],"ra":[["O","M","B"]],"tick":[["A","M",1],["M","B",1]],"lab":{"M":"s"},"cap":"1 & 2. OM ⊥ AB ⇔ AM = MB"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"C":[0.0,3.0]},"circ":[["O",3]],"dots":["O"],"seg":[["O","A","ac"],["O","B","ac"],["C","A"],["C","B"]],"ang":[["A","O","B","2x","hl",14],["A","C","B","x","gn",16]],"cap":"3. ∠ at centre = 2 × ∠ at circumference"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.8191,-1.0261],"B":[2.8191,-1.0261],"C":[1.5,2.5981],"D":[-1.7207,2.4575]},"circ":[["O",3]],"dots":["O"],"seg":[["C","A"],["C","B"],["D","A"],["D","B"],["A","B","mu"]],"ang":[["A","C","B","x","gn",16],["A","D","B","x","gn",16]],"nolab":["O"],"cap":"4. ∠s in the same segment are equal"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-3.0,0.0],"B":[3.0,0.0],"C":[1.5,2.5981]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B","ac"],["A","C"],["C","B"]],"ra":[["A","C","B"]],"cap":"5. ∠ in a semicircle = 90°"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.8191,-1.0261],"B":[2.2981,-1.9284],"C":[2.2981,1.9284],"D":[-1.9284,2.2981]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"ang":[["B","A","D","x","gn",15],["D","C","B","180°−x","hl",15]],"nolab":["O"],"cap":"6. opp ∠s of a cyclic quad = 180°"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,4.6],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"C":[1.9284,2.2981],"D":[-2.2981,1.9284],"E":[1.627,4.007]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["C","E","dash"]],"ang":[["B","A","D","x","gn",15],["E","C","D","x","gn",15]],"nolab":["O"],"cap":"7. ext ∠ of cyclic quad = int opp ∠"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"T":[-0.0,-3.0],"P":[-3.7,-3],"Q":[3.7,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["P","Q","ac"],["O","T"]],"ra":[["O","T","Q"]],"nolab":["P","Q"],"lab":{"T":"s"},"cap":"8. tangent ⊥ radius"}'></div></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Central angle theorem</div>
            <p>O is the centre. ∠AOB = 80° (central angle). Then ∠ACB (angle at circumference, same arc) = 40°.<br>
            (Central angle = 2 × circumference angle)</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Converse theorems</div>
            <p>
              Each theorem has a converse used to prove that four points are concyclic (lie on a circle):<br>
              E.g. If opposite angles of a quadrilateral are supplementary → it is a cyclic quadrilateral.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A point on the minor arc: ∠AOB = 140° and D is on the short arc AB. Find ∠ADB</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.819,-1.026],"B":[2.819,-1.026],"C":[0,3],"D":[0.776,-2.898]},"circ":[["O",3]],"dots":["O"],"seg":[["O","A","ac"],["O","B","ac"],["A","D"],["D","B"],["C","A","mu dash"],["C","B","mu dash"]],"ang":[["A","O","B","140°","hl",14],["B","D","A","?","or",14]],"nolab":[],"lab":{"A":"w","B":"e","C":"n","D":"s","O":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>Take any point C on the long arc. ∠ACB = ½ × 140° = 70° (∠ at centre = 2 × ∠ at circumference).</span></div><div class="example-step"><span class="step-num">2</span><span>ACBD is a cyclic quadrilateral, so ∠ADB = 180° − 70° = 110° (opp ∠s of cyclic quad).</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>Equal chords:</strong> in a circle, equal chords subtend equal angles at the circumference. If AB = AD, the angles that AB and AD face at the circle are equal. The short reason is “equal chords; equal ∠s”.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A proof: ABCD is a cyclic quadrilateral with AB ∥ DC. Prove that ∠A = ∠B</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.598,-1.5],"B":[2.598,-1.5],"C":[1.5,2.598],"D":[-1.5,2.598]},"circ":[["O",3]],"dots":[],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"par":[["A","B"],["D","C"]],"nolab":["O"],"lab":{"A":"sw","B":"se","C":"ne","D":"nw"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠A + ∠D = 180° (co-interior ∠s; AB ∥ DC).</span></div><div class="example-step"><span class="step-num">2</span><span>∠B + ∠D = 180° (opp ∠s of cyclic quad).</span></div><div class="example-step"><span class="step-num">3</span><span>Both sums are 180° and both contain ∠D, so ∠A = ∠B.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Circle Theorem Angle Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Choose a theorem, enter the known angle, and find the unknown.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Theorem</div>
                <select id="g11c8thm" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;max-width:280px;">
                  <option value="central">Central angle → circumference angle</option>
                  <option value="circ">Circumference angle → central angle</option>
                  <option value="cyclicA">Cyclic quad: find opposite angle</option>
                  <option value="extcyclic">Cyclic quad: exterior angle</option>
                  <option value="semicircle">Angle in semicircle (= 90°)</option>
                  <option value="sameseg">Same segment angles (equal)</option>
                </select>
              </div>
              <div id="g11c8inp" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <button id="g11c8Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g11c8Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function lbl(id,label,val,mn,mx){return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div><input id="'+id+'" type="number" value="'+val+'" min="'+(mn||0)+'" max="'+(mx||360)+'" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';}
              function gv(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              const descs={
                central:'The central angle (∠AOB) is double the inscribed angle. Enter central angle → find circumference angle.',
                circ:'Enter circumference angle → find central angle (double).',
                cyclicA:'Enter one angle of a cyclic quad → find its opposite (supplementary: sum = 180°).',
                extcyclic:'Enter the interior angle at one vertex → the exterior angle at the opposite vertex equals it.',
                semicircle:'The angle in a semicircle is always 90°. Enter diameter central angle (180°) → confirmed.',
                sameseg:'Angles subtended by the same arc in the same segment are equal. Enter one → get the other.'
              };
              function build(){
                const t=document.getElementById('g11c8thm').value;
                const d=document.getElementById('g11c8inp');
                if(t==='central') d.innerHTML=lbl('g11c8a','Central ∠AOB (°)','80',1,359);
                else if(t==='circ') d.innerHTML=lbl('g11c8a','Circumference ∠ (°)','40',1,179);
                else if(t==='cyclicA') d.innerHTML=lbl('g11c8a','Known ∠ (°)','78',1,179);
                else if(t==='extcyclic') d.innerHTML=lbl('g11c8a','Interior opp. ∠ (°)','65',1,179);
                else if(t==='semicircle') d.innerHTML='<span style="color:rgba(221,225,240,0.62);font-size:13px;padding:7px 0;display:block;">No input needed — angle in semicircle is always 90°.</span>';
                else d.innerHTML=lbl('g11c8a','Known ∠ (°)','55',1,179);
                const el=document.getElementById('g11c8a');
                if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              }
              function calc(){
                const t=document.getElementById('g11c8thm').value;
                const out=document.getElementById('g11c8Out');
                const a=gv('g11c8a');
                let html='';
                if(t==='semicircle'){out.innerHTML='<span style="color:#6ee7b7;">∠ACB = 90° (angle in a semicircle; AB is a diameter)</span>';return;}
                if(isNaN(a)||a<=0){out.innerHTML='<span style="color:#fca5a5;">Enter a valid angle.</span>';return;}
                if(t==='central'){
                  if(a<=0||a>=360){out.innerHTML='<span style="color:#fca5a5;">Central angle must be between 0° and 360°.</span>';return;}
                  const circ=a/2;
                  html='<span style="color:rgba(221,225,240,0.62);">Central ∠AOB = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Rule: circumference angle = ½ central angle</span><br>';
                  html+='<span style="color:#6ee7b7;">∠ACB (at circumference) = '+circ+'°</span>';
                } else if(t==='circ'){
                  if(a<=0||a>=180){out.innerHTML='<span style="color:#fca5a5;">Circumference angle must be between 0° and 180°.</span>';return;}
                  const cent=a*2;
                  html='<span style="color:rgba(221,225,240,0.62);">Circumference angle = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Rule: central angle = 2 × circumference angle</span><br>';
                  html+='<span style="color:#6ee7b7;">Central ∠AOB = '+cent+'°</span>';
                } else if(t==='cyclicA'){
                  if(a<=0||a>=180){out.innerHTML='<span style="color:#fca5a5;">Angle must be between 0° and 180°.</span>';return;}
                  const opp=180-a;
                  html='<span style="color:rgba(221,225,240,0.62);">Known angle = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Rule: opposite angles of cyclic quad are supplementary</span><br>';
                  html+='<span style="color:#6ee7b7;">Opposite angle = 180° − '+a+'° = '+opp+'°</span>';
                } else if(t==='extcyclic'){
                  html='<span style="color:rgba(221,225,240,0.62);">Interior opposite angle = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Rule: exterior angle of cyclic quad = interior opposite angle</span><br>';
                  html+='<span style="color:#6ee7b7;">Exterior angle = '+a+'°</span>';
                } else {
                  html='<span style="color:rgba(221,225,240,0.62);">Known angle subtended by arc = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Rule: angles in same segment (same arc) are equal</span><br>';
                  html+='<span style="color:#6ee7b7;">All other inscribed angles on the same arc = '+a+'°</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g11c8thm').addEventListener('change',()=>{build();});
              document.getElementById('g11c8Btn').addEventListener('click',calc);
              build();
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: O is the centre. A, B and C lie on the circle and ∠ACB = 35°. D lies on the major arc</div><div class="example-step"><span class="step-num">1</span><span>∠AOB = 2 × 35° = 70° (∠ at centre = 2 × ∠ at circumference).</span></div><div class="example-step"><span class="step-num">2</span><span>OA = OB (radii), so ∠OAB = ∠OBA = (180° − 70°) ÷ 2 = 55° (∠s opp equal sides).</span></div><div class="example-step"><span class="step-num">3</span><span>∠ADB = ∠ACB = 35° (∠s in the same segment).</span></div><div class="example-step"><span class="step-num">4</span><span>Every statement has a reason in the standard abbreviated form.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> The angle at the centre and the angle at the circumference must stand on the <strong>same arc</strong>.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "O is the centre. Arc AB subtends ∠AOB = 110° at centre. ∠ACB at circumference =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.457,-1.721],\"B\":[2.457,-1.721],\"C\":[-0.261,2.989]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"O\",\"A\",\"ac\"],[\"O\",\"B\",\"ac\"],[\"C\",\"A\"],[\"C\",\"B\"]],\"ang\":[[\"A\",\"O\",\"B\",\"110°\",\"hl\",14],[\"A\",\"C\",\"B\",\"?\",\"gn\",20]],\"nolab\":[],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"O\":\"n\"}}'></div>",
          options: ["110°", "55°", "220°", "70°"],
          answer: 1,
          topic: "Circle theorems"
        },
        {
          type: "mc",
          text: "ABCD is a cyclic quadrilateral. ∠A = 78°. Then ∠C =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.819,-1.026],\"B\":[1.5,-2.598],\"C\":[2.819,1.026],\"D\":[-1.026,2.819]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"ang\":[[\"B\",\"A\",\"D\",\"78°\",\"gn\",15],[\"D\",\"C\",\"B\",\"?\",\"or\",15]],\"nolab\":[\"O\"],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"e\",\"D\":\"n\"}}'></div>",
          options: ["78°", "102°", "156°", "282°"],
          answer: 1,
          topic: "Circle theorems"
        },
        {
          type: "mc",
          text: "AB is a diameter. ∠ACB where C is on the circle equals:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-3,0],\"B\":[3,0],\"C\":[1.721,2.457]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\"],[\"A\",\"C\"],[\"C\",\"B\"]],\"ang\":[[\"A\",\"C\",\"B\",\"?\",\"or\",16]],\"nolab\":[],\"lab\":{\"A\":\"w\",\"B\":\"e\",\"C\":\"ne\",\"O\":\"s\"}}'></div>",
          options: ["180°", "90°", "45°", "Depends on position of C"],
          answer: 1,
          topic: "Circle theorems"
        },
        {
          type: "mc",
          text: "A tangent touches a circle at P. OP is a radius. The angle between OP and the tangent is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-3],\"S\":[-3.7,-3],\"T\":[3.7,-3]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"S\",\"T\",\"ac\"],[\"O\",\"P\"]],\"ang\":[[\"T\",\"P\",\"O\",\"?\",\"or\",18]],\"nolab\":[\"S\",\"T\"],\"lab\":{\"P\":\"s\",\"O\":\"n\"}}'></div>",
          options: ["45°", "60°", "90°", "180°"],
          answer: 2,
          topic: "Circle theorems"
        },
        {
          type: "mc",
          text: "Two angles inscribed in the same circle, both subtending arc PQ, are:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[-2.457,-1.721],\"Q\":[2.457,-1.721],\"A\":[1.026,2.819],\"B\":[-1.721,2.457]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"A\",\"P\"],[\"A\",\"Q\"],[\"B\",\"P\"],[\"B\",\"Q\"]],\"ang\":[[\"P\",\"A\",\"Q\",\"\",\"gn\",18],[\"P\",\"B\",\"Q\",\"\",\"or\",18]],\"nolab\":[\"O\"],\"lab\":{\"P\":\"sw\",\"Q\":\"se\",\"A\":\"n\",\"B\":\"nw\"}}'></div>",
          options: ["Supplementary", "Complementary", "Equal", "Related by factor of 2"],
          answer: 2,
          topic: "Circle theorems"
        },
        {
          type: "input",
          text: "AB is a diameter of a circle, and C is a point on the circle with ∠BAC = 35°. Find ∠ABC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-3,0],\"B\":[3,0],\"C\":[1.026,2.819]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\"],[\"A\",\"C\"],[\"C\",\"B\"]],\"ang\":[[\"B\",\"A\",\"C\",\"35°\",\"gn\",26],[\"C\",\"B\",\"A\",\"?\",\"or\",18]],\"nolab\":[],\"lab\":{\"A\":\"w\",\"B\":\"e\",\"C\":\"n\",\"O\":\"s\"}}'></div>",
          answer: "55",
          topic: "Circle theorems"
        },
        {
          type: "input",
          text: "O is the centre of a circle. Chord AB subtends ∠AOB = 100° at the centre. D is a point on the minor arc AB. Find ∠ADB (the angle subtended by AB at D, on the minor arc).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.298,-1.928],\"B\":[2.298,-1.928],\"D\":[0.776,-2.898]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"O\",\"A\",\"ac\"],[\"O\",\"B\",\"ac\"],[\"A\",\"D\"],[\"D\",\"B\"]],\"ang\":[[\"A\",\"O\",\"B\",\"100°\",\"hl\",14]],\"nolab\":[],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"D\":\"s\",\"O\":\"n\"}}'></div>",
          answer: "130",
          topic: "Circle theorems"
        },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"pts\":{\"O\":[0,0],\"A\":[0,-3],\"B\":[-2.819,-1.026],\"C\":[0.521,2.954],\"D\":[2.819,-1.026]},\"circ\":[[\"O\",3]],\"nolab\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"D\",1]],\"lab\":{\"A\":\"s\",\"B\":\"w\",\"C\":\"n\",\"D\":\"e\"},\"view\":[-3.9,-3.9,3.9,3.9],\"w\":200,\"h\":200}'></div>ABCD is a cyclic quadrilateral with AB = AD. Prove that CA bisects ∠BCD (∠ACB = ∠ACD).", answer: "proof", steps: [{"s":"AB = AD","r":"given"},{"s":"∠ABD = ∠ADB","r":"isos","d":[0]},{"s":"∠ACB = ∠ADB","r":"sameseg"},{"s":"∠ACD = ∠ABD","r":"sameseg"},{"s":"∠ACB = ∠ACD","r":"above","d":[1,2,3]}], extra: ["∠ACB = ∠ABC","∠BAD = ∠BCD"], reasons: ["given","isos","sameseg","cyclic","centre","tanchord","radii","above"], topic: "Circle theorems" }
      ]
    },
    {
      id: 801,
      chapter: 8,
      name: "Tangent theorems & chord proofs",
      fullName: "Tangent theorems, chord-angle theorems, and formal circle proofs",
      lesson: {
        heading: "Tangent theorems and chord-angle relationships",
        sub: "Chapter 8 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Tangent theorems</div>
            <p>
              <strong>Tangent from external point:</strong> The two tangents drawn from an external point to a circle are equal in length.<br>
              <strong>Tan-chord angle (tangent-chord angle):</strong> The angle between a tangent and a chord equals the inscribed angle on the opposite side of the chord (alternate segment theorem).<br>
              <span class="math">∠ between tangent and chord = ∠ in alternate segment</span>
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","w":170,"h":200,"view":[-3.9,-5.9,3.9,3.9],"pts":{"O":[0,0],"P":[0,-5.2],"A":[-2.4,-1.8],"B":[2.4,-1.8]},"circ":[["O",3]],"dots":["O"],"seg":[["P","A","ac"],["P","B","ac"],["O","A","mu dash"],["O","B","mu dash"]],"tick":[["P","A",1],["P","B",1]],"ra":[["O","A","P"],["O","B","P"]],"lab":{"P":"s","A":"w","B":"e"},"cap":"Tangents from P are equal: PA = PB"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":170,"h":170,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-0.0,-3.0],"B":[2.2981,1.9284],"C":[-2.8191,1.0261],"S":[-3.7,-3],"T":[3.7,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["S","T","ac"],["A","B"],["A","C"],["C","B"]],"ang":[["T","A","B","x","gn",16],["A","C","B","x","gn",16]],"nolab":["O"],"lab":{"A":"s","T":"s"},"cap":"Tan-chord: the angle between tangent and chord = the angle in the alternate segment"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":170,"h":170,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,1.5],"B":[2.9544,-0.5209],"C":[0.5209,2.9544],"D":[-1.7207,-2.4575],"P":[-0.411,0.704]},"circ":[["O",3]],"dots":["O","P"],"seg":[["A","B","ac"],["C","D","gn"]],"nolab":["O"],"lab":{"P":"se"},"cap":"PA × PB = PC × PD"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">📖 Chord theorems</div>
            <p>
              <strong>Equal chords:</strong> Equal chords subtend equal angles at the centre.<br>
              <strong>Chord distance:</strong> Chords equidistant from the centre are equal.<br>
              <strong>Intersecting chords:</strong> If chords AB and CD intersect at P inside a circle:<br>
              <span class="math">PA × PB = PC × PD</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Alternate segment theorem</div>
            <p>Tangent at A. Chord AB. Inscribed angle ACB in the alternate segment = 58°.<br>
            Then the angle between the tangent and chord AB (on the other side of AB from C) = 58°.</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Proof structure for circle theorems</div>
            <p>
              Always:<br>
              1. Draw auxiliary lines where needed (e.g. draw the radius to the point of tangency).<br>
              2. State the theorem being proved clearly.<br>
              3. Use reason codes: ∠ in semicircle; opp ∠s cyclic quad; tan⊥radius; etc.
            </p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>The converse of the tan-chord theorem:</strong> if the angle between a line and a chord equals the angle in the alternate segment, the line is a tangent to the circle. Use it when a question says “prove that this line is a tangent”.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A proof with two tangents: PA and PB touch the circle at A and B. Prove that OAPB is a cyclic quadrilateral</div><div class="mf-fig" data-fig='{"t":"geo","w":190,"h":220,"view":[-3.9,-5.9,3.9,3.9],"pts":{"O":[0,0],"P":[0,-5.2],"A":[-2.4504,-1.7308],"B":[2.4504,-1.7308]},"circ":[["O",3]],"dots":["O"],"seg":[["P","A","ac"],["P","B","ac"],["O","A"],["O","B"]],"ra":[["O","A","P"],["O","B","P"]],"lab":{"P":"s","A":"w","B":"e","O":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠OAP = 90° (tan ⊥ radius).</span></div><div class="example-step"><span class="step-num">2</span><span>∠OBP = 90° (tan ⊥ radius).</span></div><div class="example-step"><span class="step-num">3</span><span>∠OAP + ∠OBP = 180°, and these are opposite angles of OAPB.</span></div><div class="example-step"><span class="step-num">4</span><span>So OAPB is a cyclic quadrilateral (opp ∠s supplementary).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A proof with a parallel line: TA is a tangent at A and TA ∥ BC. Prove that AB = AC</div><div class="mf-fig" data-fig='{"t":"geo","w":220,"h":200,"view":[-4.3,-3.6,4.3,3.9],"pts":{"O":[0,0],"A":[0,3],"B":[-2.598,-1.5],"C":[2.598,-1.5],"S":[-4,3],"T":[4,3]},"circ":[["O",3]],"nolab":["O","S"],"seg":[["S","T","ac"],["A","B"],["A","C"],["B","C"]],"par":[["A","T"],["B","C"]],"ang":[["T","A","C","","gn",18],["A","C","B","","gn",18],["C","B","A","","gn",18]],"lab":{"A":"n","T":"n","B":"sw","C":"se"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠TAC = ∠ACB (alternate ∠s; TA ∥ BC).</span></div><div class="example-step"><span class="step-num">2</span><span>∠TAC = ∠ABC (tan-chord theorem).</span></div><div class="example-step"><span class="step-num">3</span><span>So ∠ACB = ∠ABC, and AB = AC (sides opp equal ∠s).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Extra, beyond CAPS: a tangent and a secant. PT = 6 cm and PA = 4 cm</div><div class="mf-fig" data-fig='{"t":"geo","w":270,"h":190,"view":[-0.6,-1.8,10,5],"pts":{"P":[0,0],"A":[4,0],"B":[9,0],"O":[6.5,1.658],"T":[4.536,3.927]},"circ":[["O",3]],"nolab":["O"],"seg":[["P","B"],["P","T","ac"]],"lab":{"P":"w","A":"sw","B":"se","T":"nw"},"txt":[[1.6,2.2,"6","ac","end"],[2,-0.75,"4","len"]]}'></div><div class="example-step"><span class="step-num">1</span><span>The rule is PT² = PA × PB, with both lengths measured from P.</span></div><div class="example-step"><span class="step-num">2</span><span>36 = 4 × PB, so PB = 9 cm.</span></div><div class="example-step"><span class="step-num">3</span><span>AB = PB − PA = 9 − 4 = 5 cm.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>Extra, beyond CAPS:</strong> the rules for intersecting chords (PA × PB = PC × PD) and for a tangent and a secant (PT² = PA × PB) are not in the Grade 11 CAPS plan. They are good practice, but your CAPS exam will not ask for them.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Chord & Tangent Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Intersecting chords (PA × PB = PC × PD) or tangent-secant (PT² = PQ × PR).</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <button id="g11c8t2chord" style="padding:6px 14px;border-radius:6px;border:1px solid rgba(99,102,241,0.50);cursor:pointer;font-size:13px;font-weight:600;background:rgba(99,102,241,0.30);color:#a5b4fc;">Intersecting Chords</button>
              <button id="g11c8t2tang" style="padding:6px 14px;border-radius:6px;border:1px solid rgba(99,102,241,0.20);cursor:pointer;font-size:13px;font-weight:600;background:transparent;color:rgba(221,225,240,0.62);">Tangent-Secant</button>
            </div>
            <div id="g11c8t2chordP" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PA</div><input id="g11c8pa" type="number" value="4" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PB</div><input id="g11c8pb" type="number" value="9" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PC</div><input id="g11c8pc" type="number" value="6" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PD (unknown)</div><input id="g11c8pd" type="text" value="?" readonly style="width:65px;background:#0f0d1a;border:1px solid rgba(99,102,241,0.20);color:#6ee7b7;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c8t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g11c8t2tangP" style="display:none;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PT (tangent)</div><input id="g11c8pt" type="number" value="8" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PQ (near)</div><input id="g11c8pq" type="number" value="4" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PR (unknown)</div><input id="g11c8pr" type="text" value="?" readonly style="width:65px;background:#0f0d1a;border:1px solid rgba(99,102,241,0.20);color:#6ee7b7;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c8t2Btn2" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g11c8t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4));}
              function gv(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              const chordBtn=document.getElementById('g11c8t2chord'),tangBtn=document.getElementById('g11c8t2tang');
              const chordP=document.getElementById('g11c8t2chordP'),tangP=document.getElementById('g11c8t2tangP');
              const out=document.getElementById('g11c8t2Out');
              function setMode(mode){
                if(mode==='chord'){chordP.style.display='flex';tangP.style.display='none';chordBtn.style.background='rgba(99,102,241,0.30)';chordBtn.style.color='#a5b4fc';chordBtn.style.borderColor='rgba(99,102,241,0.50)';tangBtn.style.background='transparent';tangBtn.style.color='rgba(221,225,240,0.50)';tangBtn.style.borderColor='rgba(99,102,241,0.20)';}
                else{tangP.style.display='flex';chordP.style.display='none';tangBtn.style.background='rgba(99,102,241,0.30)';tangBtn.style.color='#a5b4fc';tangBtn.style.borderColor='rgba(99,102,241,0.50)';chordBtn.style.background='transparent';chordBtn.style.color='rgba(221,225,240,0.50)';chordBtn.style.borderColor='rgba(99,102,241,0.20)';}
                out.innerHTML='';
              }
              chordBtn.addEventListener('click',()=>setMode('chord'));
              tangBtn.addEventListener('click',()=>setMode('tang'));
              document.getElementById('g11c8t2Btn').addEventListener('click',()=>{
                const pa=gv('g11c8pa'),pb=gv('g11c8pb'),pc=gv('g11c8pc');
                if([pa,pb,pc].some(isNaN)||[pa,pb,pc].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Enter positive values for PA, PB, PC.</span>';return;}
                const pd=pa*pb/pc;
                document.getElementById('g11c8pd').value=f(pd);
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">PA × PB = '+f(pa*pb)+'</span><br><span style="color:rgba(221,225,240,0.62);">PC × PD = PA × PB → PD = '+f(pa*pb)+' ÷ '+pc+' = '+f(pd)+'</span><br><span style="color:#6ee7b7;">PD = '+f(pd)+'</span>';
              });
              document.getElementById('g11c8t2Btn2').addEventListener('click',()=>{
                const pt=gv('g11c8pt'),pq=gv('g11c8pq');
                if([pt,pq].some(isNaN)||[pt,pq].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Enter positive PT and PQ.</span>';return;}
                const pr=pt*pt/pq;
                document.getElementById('g11c8pr').value=f(pr);
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">PT² = '+f(pt*pt)+'</span><br><span style="color:rgba(221,225,240,0.62);">PR = PT² ÷ PQ = '+f(pt*pt)+' ÷ '+pq+' = '+f(pr)+'</span><br><span style="color:#fcd34d;">QR = PR − PQ = '+f(pr - pq)+'</span><br><span style="color:#6ee7b7;">PR = '+f(pr)+'</span>';
              });
              ['g11c8pa','g11c8pb','g11c8pc'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('g11c8t2Btn').click();});});
              ['g11c8pt','g11c8pq'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('g11c8t2Btn2').click();});});
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Tangents PA and PB touch a circle with centre O at A and B; ∠APB = 50°. C lies on the major arc</div><div class="example-step"><span class="step-num">1</span><span>PA = PB (tangents from the same point), so ∠PAB = ∠PBA = (180° − 50°) ÷ 2 = 65°.</span></div><div class="example-step"><span class="step-num">2</span><span>∠ACB = ∠PAB = 65° (tan-chord theorem).</span></div><div class="example-step"><span class="step-num">3</span><span>∠OAP = ∠OBP = 90° (tan ⊥ radius), so ∠AOB = 360° − 90° − 90° − 50° = 130°.</span></div><div class="example-step"><span class="step-num">4</span><span>Check: ∠AOB = 2 × ∠ACB = 130° ✓.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> The tan-chord angle equals the angle in the <strong>alternate</strong> segment — on the other side of the chord.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Two tangents from external point P touch the circle at A and B. If PA = 5 cm, then PB =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":230,\"view\":[-3.9,-5.9303403868632945,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.23],\"A\":[-2.457,-1.721],\"B\":[2.457,-1.721]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"]],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"},\"txt\":[[-2.9,-3.9,\"5 cm\",\"ac\",\"end\"]]}'></div>",
          options: ["5 cm", "10 cm", "2.5 cm", "Cannot determine"],
          answer: 0,
          topic: "Tangent theorems & chord proofs"
        },
        {
          type: "mc",
          text: "The alternate segment theorem says the angle between a tangent and a chord equals:",
          options: ["The central angle", "The angle in the alternate segment", "The supplement of the chord angle", "90°"],
          answer: 1,
          topic: "Tangent theorems & chord proofs"
        },
        {
          type: "mc",
          text: "Chords PQ and RS intersect at T inside a circle. PT = 4, TQ = 9, RT = 6. Find TS.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":230,\"pts\":{\"O\":[0,0],\"T\":[0,-3.2],\"P\":[-2.495,-6.326],\"Q\":[5.616,3.835],\"R\":[-6,-3.2],\"S\":[6,-3.2]},\"circ\":[[\"O\",6.8]],\"nolab\":[\"O\"],\"seg\":[[\"P\",\"Q\",\"ac\"],[\"R\",\"S\",\"hl\"]],\"lab\":{\"T\":\"se\",\"P\":\"s\",\"Q\":\"n\",\"R\":\"w\",\"S\":\"e\"},\"txt\":[[-1.6475,-4.763,\"4\",\"ac\",\"end\"],[2.408,0.7175000000000004,\"9\",\"ac\",\"end\"],[-3.6,-2.8,\"6\",\"hl\"]]}'></div>",
          options: ["6", "8", "4", "12"],
          answer: 0,
          topic: "Tangent theorems & chord proofs"
        },
        {
          type: "mc",
          text: "The converse of the tan-chord theorem can be used to prove:",
          options: ["A line is a tangent", "A point is the centre", "An angle is a right angle", "A quadrilateral is cyclic"],
          answer: 0,
          topic: "Tangent theorems & chord proofs"
        },
        {
          type: "mc",
          text: "The perpendicular from the centre to a chord:",
          options: ["Bisects the chord", "Is equal to the radius", "Bisects the chord angle", "Is tangent to the chord"],
          answer: 0,
          topic: "Tangent theorems & chord proofs"
        },
        {
          type: "input",
          text: "PA and PB are tangents from external point P to a circle with centre O, touching at A and B. ∠APB = 70°. Find ∠AOB. (Hint: OAPB has two right angles, at A and B.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":240,\"view\":[-3.9,-5.9303403868632945,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.23],\"A\":[-2.457,-1.721],\"B\":[2.457,-1.721]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"],[\"O\",\"A\",\"mu dash\"],[\"O\",\"B\",\"mu dash\"]],\"ang\":[[\"A\",\"P\",\"B\",\"70°\",\"gn\",20],[\"B\",\"O\",\"A\",\"?\",\"or\",12]],\"ra\":[[\"O\",\"A\",\"P\"],[\"O\",\"B\",\"P\"]],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"}}'></div>",
          answer: "110",
          topic: "Tangent theorems & chord proofs"
        },
        {
          type: "input",
          text: "From external point P, tangent PT = 12 cm touches a circle at T. Secant PAB (A nearer to P) cuts the circle with PA = 8 cm. Using PT² = PA × PB, find the length of AB.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":210,\"view\":[-1.6,-4.7,18.8,8.4],\"pts\":{\"P\":[0,0],\"A\":[8,0],\"B\":[18,0],\"O\":[13,0],\"T\":[11.077,4.615]},\"circ\":[[\"O\",5]],\"nolab\":[\"O\"],\"seg\":[[\"P\",\"B\"],[\"P\",\"T\",\"ac\"]],\"lab\":{\"P\":\"s\",\"A\":\"sw\",\"B\":\"se\",\"T\":\"n\"},\"txt\":[[5,3,\"12 cm\",\"ac\",\"end\"],[4,-1.4,\"8 cm\",\"len\"]]}'></div>",
          answer: "10",
          topic: "Tangent theorems & chord proofs"
        },
        { type: "input", text: "Tangents PA and PB are drawn from an external point P to a circle with centre O. ∠APB = 40° and C is a point on the major arc AB. Find ∠ACB. (°)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":300,\"view\":[-3.9,-9.47141320048926,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-8.771],\"A\":[-2.819,-1.026],\"B\":[2.819,-1.026],\"C\":[0.785,2.895]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"],[\"A\",\"C\"],[\"B\",\"C\"]],\"ang\":[[\"A\",\"P\",\"B\",\"40°\",\"gn\",30],[\"A\",\"C\",\"B\",\"?\",\"or\",18]],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"s\",\"C\":\"n\"}}'></div>", answer: "70", topic: "Tangent theorems & chord proofs" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":220,\"view\":[-3.9,-5.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.2],\"A\":[-2.4504,-1.7308],\"B\":[2.4504,-1.7308]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"],[\"O\",\"A\",\"mu dash\"],[\"O\",\"B\",\"mu dash\"],[\"O\",\"P\"]],\"ra\":[[\"O\",\"A\",\"P\"],[\"O\",\"B\",\"P\"]],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"}}'></div>PA and PB are tangents to the circle with centre O, touching it at A and B. Prove that OP bisects ∠APB.", answer: "proof", steps: [{"s":"∠OAP = ∠OBP = 90°","r":"tanrad"},{"s":"OA = OB","r":"radii"},{"s":"OP = OP","r":"common"},{"s":"△OAP ≡ △OBP","r":"RHS","d":[0,1,2]},{"s":"∠APO = ∠BPO","r":"congr","d":[3]}], extra: ["OA = AP","∠AOB = 2∠APB"], reasons: ["tanrad","radii","common","RHS","SAS","congr","tanchord","isos"], topic: "Tangent theorems & chord proofs" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":200,\"view\":[-4.3,-3.6,4.3,3.9],\"pts\":{\"O\":[0,0],\"A\":[0,3],\"B\":[-2.598,-1.5],\"C\":[2.598,-1.5],\"S\":[-4,3],\"T\":[4,3]},\"circ\":[[\"O\",3]],\"nolab\":[\"O\"],\"seg\":[[\"S\",\"T\",\"ac\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"C\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"C\",1]],\"ang\":[[\"T\",\"A\",\"C\",\"\",\"gn\",18]],\"lab\":{\"A\":\"n\",\"T\":\"n\",\"S\":\"n\",\"B\":\"sw\",\"C\":\"se\"}}'></div>TA is a tangent to the circle at A. B and C lie on the circle with AB = AC. Prove that TA ∥ BC.", answer: "proof", steps: [{"s":"AB = AC","r":"given"},{"s":"∠ABC = ∠ACB","r":"isos","d":[0]},{"s":"∠TAC = ∠ABC","r":"tanchord"},{"s":"∠TAC = ∠ACB","r":"above","d":[1,2]},{"s":"TA ∥ BC","r":"altconv","d":[3]}], extra: ["∠TAC = ∠BAC","∠TAC = ∠ACB = 90°"], reasons: ["given","isos","tanchord","tanrad","sameseg","alt","altconv","above"], topic: "Tangent theorems & chord proofs" }
      ]
    },
    {
      id: 802,
      chapter: 8,
      name: "Chord, radius & distance calculations",
      fullName: "Using the perpendicular-bisector-of-a-chord theorem with Pythagoras to find radii, chord lengths, and distances from the centre",
      lesson: {
        heading: "Chord, radius, and distance calculations",
        sub: "Chapter 8 · Topic 3",
        body: `
          <p>The theorem that <strong>the line from the centre perpendicular to a chord bisects the chord</strong> (and its converse) turns every chord problem into a right-angled triangle problem — solved with Pythagoras.</p>

          <div class="def-box">
            <div class="def-box-title">📖 The right triangle hiding in every chord</div>
            <p>
              If O is the centre, OM ⊥ chord AB at M, then AM = MB = ½AB, and triangle OMA is right-angled at M.<br>
              <span class="math">OA² = OM² + AM²</span>, i.e. <span class="math">r² = d² + (½c)²</span><br>
              where r = radius, d = distance from centre to chord, c = chord length.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":220,"h":220,"view":[-5.9,-5.9,5.9,5.9],"pts":{"O":[0,0],"A":[-4,-3],"B":[4,-3],"M":[0,-3]},"circ":[["O",5]],"dots":["O"],"seg":[["A","B"],["O","A","ac",null,"r"],["O","M","gn",null,"d"],["A","M","or",null,"½c"]],"ra":[["O","M","B"]],"lab":{"M":"s"},"cap":"r² = d² + (½c)²"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Find the radius</div>
            <p>A chord of length 48 mm is 7 mm from the centre.<br>
            r² = 7² + 24² = 49 + 576 = 625 → r = 25 mm</p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Example: Two chords, same circle</div>
            <div class="example-step"><span class="step-num">1</span><span>AB and CD are chords of a circle with centre O. OM ⊥ AB and ON ⊥ CD. AB = 48 mm, OM = 7 mm and ON = 20 mm. Find CD.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>AM = 24 mm (line from centre ⊥ chord), so <span class="math">r² = 7² + 24² = 625</span> and r = 25 mm.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>In △ONC: <span class="math">CN² = r² − ON² = 625 − 400 = 225</span>, so CN = 15 mm.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>CD = 2 × CN = <strong>30 mm</strong> (line from centre ⊥ chord bisects it).</span></div>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Any two of {radius, half-chord, distance from centre} determine the third via Pythagoras — identify which two you're given, then solve for the unknown.</span></div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Two parallel chords of 24 cm and 18 cm in a circle with radius 15 cm. How far apart are they?</div><div class="mf-fig" data-fig='{"t":"geo","w":230,"h":230,"pts":{"O":[0,0],"A":[-12,9],"B":[12,9],"C":[-9,-12],"D":[9,-12],"M":[0,9],"N":[0,-12]},"circ":[["O",15]],"seg":[["A","B","ac"],["C","D","ac"],["M","N","mu dash"],["O","B","mu dash",null,"15"],["O","D","mu dash",null,"15"]],"ra":[["B","M","O"],["D","N","O"]],"dots":["O"],"nolab":["A","B","C","D","M","N"],"lab":{"O":"w"},"txt":[[-6,10,"24","ac"],[-4.6,-11,"18","ac"]]}'></div><div class="example-step"><span class="step-num">1</span><span>First chord: half is 12 cm. d = √(15² − 12²) = √81 = 9 cm from the centre.</span></div><div class="example-step"><span class="step-num">2</span><span>Second chord: half is 9 cm. d = √(15² − 9²) = √144 = 12 cm from the centre.</span></div><div class="example-step"><span class="step-num">3</span><span>On opposite sides of the centre, add: 9 + 12 = 21 cm.</span></div><div class="example-step"><span class="step-num">4</span><span>On the same side of the centre, subtract: 12 − 9 = 3 cm.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Chord–Radius–Distance Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter any two of radius r, chord length c, distance d from the centre — solve for the third using r² = d² + (c/2)².</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Radius r</div><input id="g11c8t3r" type="text" value="25" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Chord c</div><input id="g11c8t3c" type="text" value="48" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Distance d</div><input id="g11c8t3d" type="text" value="?" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c8t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <p style="margin:0 0 8px;color:rgba(221,225,240,0.62);font-size:12px;">Leave the unknown value as <code>?</code> — fill in the other two.</p>
            <div id="g11c8t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4));}
              function raw(id){return document.getElementById(id).value.trim();}
              function calc(){
                const out=document.getElementById('g11c8t3Out');
                const rS=raw('g11c8t3r'),cS=raw('g11c8t3c'),dS=raw('g11c8t3d');
                const isQ=s=>s==='?'||s==='';
                const vals=[rS,cS,dS];
                const unknownCount=vals.filter(isQ).length;
                if(unknownCount!==1){out.innerHTML='<span style="color:#fca5a5;">Enter exactly two values and leave the third as ? .</span>';return;}
                const r=isQ(rS)?NaN:parseFloat(rS), c=isQ(cS)?NaN:parseFloat(cS), d=isQ(dS)?NaN:parseFloat(dS);
                if(isQ(rS)){
                  if(isNaN(c)||isNaN(d)||c<=0||d<0){out.innerHTML='<span style="color:#fca5a5;">Enter valid positive chord and non-negative distance.</span>';return;}
                  const half=c/2, newR=Math.sqrt(d*d+half*half);
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">r² = d² + (c/2)² = '+f(d*d)+' + '+f(half*half)+'</span><br><span style="color:#6ee7b7;">r = '+f(newR)+'</span>';
                } else if(isQ(cS)){
                  if(isNaN(r)||isNaN(d)||r<=0||d<0||d>=r){out.innerHTML='<span style="color:#fca5a5;">Enter valid radius and distance (distance must be less than radius).</span>';return;}
                  const half=Math.sqrt(r*r-d*d), newC=2*half;
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">(c/2)² = r² − d² = '+f(r*r)+' − '+f(d*d)+'</span><br><span style="color:#6ee7b7;">c = '+f(newC)+'</span>';
                } else {
                  if(isNaN(r)||isNaN(c)||r<=0||c<=0||c>2*r){out.innerHTML='<span style="color:#fca5a5;">Enter valid radius and chord (chord cannot exceed the diameter).</span>';return;}
                  const half=c/2, newD=Math.sqrt(r*r-half*half);
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">d² = r² − (c/2)² = '+f(r*r)+' − '+f(half*half)+'</span><br><span style="color:#6ee7b7;">d = '+f(newD)+'</span>';
                }
              }
              ['g11c8t3r','g11c8t3c','g11c8t3d'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g11c8t3Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A chord of length 30 mm is 8 mm from the centre. The radius is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.647,-1.412],\"B\":[2.647,-1.412],\"M\":[0,-1.412]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"8\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\"},\"txt\":[[-1.4,-2.3,\"30\",\"ac\"]]}'></div>",
          options: ["17 mm", "34 mm", "23 mm", "15 mm"],
          answer: 0,
          topic: "Chord, radius & distance calculations"
        },
        {
          type: "input",
          text: "Radius = 13 cm. A chord is 5 cm from the centre. Find the length of the chord (cm).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.769,-1.154],\"B\":[2.769,-1.154],\"M\":[0,-1.154]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"5\"],[\"O\",\"B\",\"mu dash\",null,\"13\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\"}}'></div>",
          answer: "24",
          topic: "Chord, radius & distance calculations"
        },
        {
          type: "mc",
          text: "The perpendicular drawn from the centre of a circle to a chord always:",
          options: ["Bisects the chord", "Doubles the chord", "Is equal to the chord", "Bisects the circle's circumference only if the chord is a diameter"],
          answer: 0,
          topic: "Chord, radius & distance calculations"
        },
        {
          type: "input",
          text: "A circle has radius 10 cm. Find the distance from the centre to a chord of length 12 cm (to 1 decimal place).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-1.8,-2.4],\"B\":[1.8,-2.4],\"M\":[0,-2.4]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"?\"],[\"O\",\"B\",\"mu dash\",null,\"10\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\"},\"txt\":[[-1,-2.1,\"12\",\"ac\"]]}'></div>",
          answer: "8.0",
          altAnswers: ["8"],
          topic: "Chord, radius & distance calculations"
        },
        {
          type: "mc",
          text: "Two equal chords AB and CD lie in the same circle. Which statement must be true?",
          options: ["They are equidistant from the centre", "They intersect inside the circle", "They subtend different angles at the centre", "One must be a diameter"],
          answer: 0,
          topic: "Chord, radius & distance calculations"
        },
        {
          type: "input",
          text: "Two parallel chords AB = 16 cm and CD = 12 cm lie on the same side of the centre O of a circle with radius 10 cm. Find the distance between the two chords.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":220,\"pts\":{\"O\":[0,0],\"A\":[-8,6],\"B\":[8,6],\"C\":[-6,8],\"D\":[6,8]},\"circ\":[[\"O\",10]],\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",\"ac\"],[\"O\",\"B\",\"mu dash\",null,\"10\"]],\"dots\":[\"O\"],\"lab\":{\"A\":\"w\",\"B\":\"e\",\"C\":\"nw\",\"D\":\"ne\",\"O\":\"w\"}}'></div>",
          answer: "2",
          topic: "Chord, radius & distance calculations"
        },
        {
          type: "input",
          text: "A circular pond has diameter 34 m. A straight wooden bridge (a chord) crosses the pond with its two ends 30 m apart. Find the perpendicular distance from the centre of the pond to the bridge, in metres.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.647,-1.412],\"B\":[2.647,-1.412],\"M\":[0,-1.412]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"?\"],[\"O\",\"B\",\"mu dash\",null,\"17 m\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\"},\"txt\":[[-0.9,-2.2,\"30 m\",\"ac\"]]}'></div>",
          answer: "8",
          topic: "Chord, radius & distance calculations"
        },
        { type: "input", text: "Two parallel chords of 24 cm and 10 cm lie on opposite sides of the centre of a circle with radius 13 cm.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":220,\"pts\":{\"O\":[0,0],\"A\":[-12,5],\"B\":[12,5],\"C\":[-5,-12],\"D\":[5,-12],\"M\":[0,5],\"N\":[0,-12]},\"circ\":[[\"O\",13]],\"seg\":[[\"A\",\"B\",\"ac\",null,\"24\"],[\"C\",\"D\",\"ac\",null,\"10\"],[\"M\",\"N\",\"mu dash\"],[\"O\",\"B\",\"mu dash\",null,\"13\"]],\"par\":[[\"A\",\"B\"],[\"C\",\"D\"]],\"dots\":[\"O\"],\"nolab\":[\"M\",\"N\",\"A\",\"B\",\"C\",\"D\"]}'></div>How far apart are the chords? (cm)", answer: "17", topic: "Chord, radius & distance calculations" }
      ]
    },
    {
      id: 803,
      chapter: 8,
      name: "Circle geometry riders",
      fullName: "Solving multi-step riders that combine several circle theorems, and writing formal proofs",
      lesson: {
        heading: "Solving circle geometry riders",
        sub: "Chapter 8 · Topic 4",
        body: `
          <p>A <strong>rider</strong> is a multi-step problem where you must combine several circle theorems (and sometimes triangle angle properties) in sequence to find unknown angles or prove a result. This is the cognitive level most tested in Grade 11 and 12 examinations.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Strategy for riders</div>
            <p>
              1. Mark all given information on the diagram (equal angles, equal lengths, right angles, parallel lines).<br>
              2. Look for: isosceles triangles (two radii), cyclic quadrilaterals, tangent-chord angles, and angles in the same segment.<br>
              3. Work from what you know towards what you need — write a reason after every statement (e.g. "∠s in same segment", "opp ∠s cyclic quad", "tan ⊥ radius", "ext ∠ of cyclic quad").<br>
              4. Chain small deductions — riders are rarely solved in one step.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Reminder: angles on parallel lines</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:16px 18px;margin:12px 0 4px;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: alternate angles</strong><br>Equal</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: alternate angles</strong><br>Equal</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: corresponding angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: corresponding angles</strong><br>Equal</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: co-interior angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: co-interior angles</strong><br>Add up to 180°</p></div>
            </div>
          </div>
                    <div class="example-box">
            <div class="example-box-title">✏️ Example: Chaining theorems</div>
            <div class="mf-fig" data-fig='{"t":"geo","w":220,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-0.0,-3.0],"B":[2.2981,1.9284],"C":[-2.8191,1.0261],"S":[-3.7,-3],"T":[3.7,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["S","T","ac"],["A","B"],["A","C"],["C","B"],["O","A","mu"],["O","B","mu"]],"ang":[["T","A","B","65°","gn",18],["A","C","B","","or",16],["A","O","B","","hl",12]],"lab":{"A":"s","T":"s","O":"w"},"nolab":["S"]}'></div>
            <div class="example-step"><span class="step-num">1</span><span>O is the centre. TA is a tangent at A and ∠TAB = 65°. C lies on the major arc. Find ∠ACB, ∠AOB and ∠OAB.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>∠ACB = ∠TAB = <strong>65°</strong> (tan-chord theorem)</span></div>
            <div class="example-step"><span class="step-num">3</span><span>∠AOB = 2 × ∠ACB = <strong>130°</strong> (∠ at centre = 2 × ∠ at circumference)</span></div>
            <div class="example-step"><span class="step-num">4</span><span>OA = OB (radii), so ∠OAB = ∠OBA = (180° − 130°) ÷ 2 = <strong>25°</strong> (∠s opp equal sides)</span></div>
            <div class="example-step"><span class="step-num">5</span><span>Check: ∠OAT = ∠OAB + ∠BAT = 25° + 65° = 90° (tan ⊥ radius) ✓</span></div>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Common rider "give-aways"</div>
            <p>
              • Two radii drawn to the same chord → isosceles triangle, base angles equal.<br>
              • A tangent and a radius meeting → 90° angle to use in a right-angled triangle.<br>
              • A cyclic quadrilateral hidden inside a bigger diagram → supplementary opposite angles.<br>
              • Two chords/tangents from an external point → equal lengths or equal tangent-chord angles.
            </p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Always state the reason in the standard abbreviated form your teacher/marker expects — a correct angle without a reason usually loses marks.</span></div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A proof with x: O is the centre and ∠OAB = x. Prove that ∠ACB = 90° − x</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.598,-1.5],"B":[2.598,-1.5],"C":[-0.521,2.954]},"circ":[["O",3]],"dots":["O"],"seg":[["C","A"],["C","B"],["A","B"],["O","A","ac"],["O","B","ac"]],"ang":[["O","A","B","x","hl",24],["A","C","B","?","gn",18]],"nolab":[],"lab":{"A":"sw","B":"se","C":"n","O":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>OA = OB (radii), so ∠OBA = x (∠s opp equal sides).</span></div><div class="example-step"><span class="step-num">2</span><span>∠AOB = 180° − 2x (sum of ∠s of △).</span></div><div class="example-step"><span class="step-num">3</span><span>∠ACB = ½∠AOB = 90° − x (∠ at centre = 2 × ∠ at circumference).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Two short riders</div><div class="example-step"><span class="step-num">1</span><span>The diagonals of cyclic quadrilateral ABCD meet at E. ∠BAC = 30° and ∠ABD = 50°. In △ABE, ∠BEC = 30° + 50° = 80° (ext ∠ of △).</span></div><div class="example-step"><span class="step-num">2</span><span>ABCD is cyclic with ∠A = 2y + 10° and ∠C = 3y. Then 2y + 10° + 3y = 180° (opp ∠s of cyclic quad).</span></div><div class="example-step"><span class="step-num">3</span><span>5y = 170°, so y = 34°.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Angle-Chase Rider Walkthrough</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter the central angle Ô (in terms of a variable x, as a number of degrees per unit x) to see a full chained rider solved step by step.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x (°)</div><input id="g11c8t4x" type="number" value="35" min="1" max="89" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c8t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Chase angles</button>
            </div>
            <div id="g11c8t4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const x=gv('g11c8t4x');
                const out=document.getElementById('g11c8t4Out');
                if(isNaN(x)||x<=0||x>=90){out.innerHTML='<span style="color:#fca5a5;">Enter x strictly between 0° and 90°.</span>';return;}
                const central=2*x;
                const cyclicOpp=180-central;
                const extAngle=central;
                let html='<span style="color:rgba(221,225,240,0.62);">Step 1: ∠ at circumference = x = '+x+'° (given)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Step 2: central ∠O = 2 × x = '+central+'° (∠ at centre = 2 × ∠ at circumference)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Step 3: if this central angle sits inside cyclic quad ABPO-type figure, opposite ∠ = 180° − '+central+'° = '+cyclicOpp+'° (opp ∠s cyclic quad)</span><br>';
                html+='<span style="color:#6ee7b7;">Step 4: exterior angle at the adjacent vertex = '+extAngle+'° (ext ∠ cyclic quad = int opp ∠)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);font-size:12px;">This mirrors the chain of reasoning used in multi-step riders — each new angle depends on the one before it.</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c8t4x').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g11c8t4Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "In a rider, two radii OA and OB are drawn to chord AB. Triangle OAB is:",
          options: ["Isosceles (OA = OB, both radii)", "Equilateral always", "Right-angled at O always", "Scalene"],
          answer: 0,
          topic: "Circle geometry riders"
        },
        {
          type: "mc",
          text: "O is the centre, Ô = 2x. The inscribed angle on the same arc, at the circumference, equals:",
          options: ["x", "2x", "180 − 2x", "90 − x"],
          answer: 0,
          topic: "Circle geometry riders"
        },
        {
          type: "input",
          text: "ABCD is a cyclic quadrilateral with ∠A = 3y and ∠C = 2y + 30°. Solve for y.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":310,\"h\":230,\"view\":[-6.6,-3.9,6.6,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.898,-0.776],\"B\":[1.5,-2.598],\"C\":[2.898,0.776],\"D\":[-0.776,2.898]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"ang\":[[\"B\",\"A\",\"D\",\"\",\"gn\",16],[\"D\",\"C\",\"B\",\"\",\"or\",16]],\"nolab\":[\"O\"],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"e\",\"D\":\"n\"},\"txt\":[[-3.5,-1.7,\"3y\",\"gn\",\"end\"],[3.4,1.6,\"2y + 30°\",\"or\",\"start\"]]}'></div>",
          answer: "30",
          topic: "Circle geometry riders"
        },
        {
          type: "mc",
          text: "The correct reason to give for 'opposite angles of a cyclic quadrilateral are supplementary' in a proof is:",
          options: ["opp ∠s cyclic quad", "∠s in same segment", "tan ⊥ radius", "ext ∠ of triangle"],
          answer: 0,
          topic: "Circle geometry riders"
        },
        {
          type: "mc",
          text: "PT is a tangent at T, and TA is a chord. If the tangent-chord angle at T is 48°, the inscribed angle in the alternate segment is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"T\":[0,-3],\"A\":[2.719,1.268],\"B\":[-2.819,1.026],\"P\":[3.7,-3],\"S\":[-3.7,-3]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"S\",\"P\",\"ac\"],[\"T\",\"A\"],[\"T\",\"B\"],[\"A\",\"B\"]],\"ang\":[[\"P\",\"T\",\"A\",\"48°\",\"gn\",20],[\"T\",\"B\",\"A\",\"?\",\"or\",18]],\"nolab\":[\"O\",\"B\",\"S\"],\"lab\":{\"T\":\"s\",\"A\":\"ne\",\"B\":\"w\",\"P\":\"s\"}}'></div>",
          options: ["48°", "96°", "132°", "42°"],
          answer: 0,
          topic: "Circle geometry riders"
        },
        {
          type: "input",
          text: "In a rider, ∠BAC = 40° (angle at circumference on arc BC) and ∠ACD = 25° (angle at circumference on arc AD, with ABCD cyclic and diagonals meeting inside). Using the exterior angle of triangle formed by the diagonals, find the angle between chords AC and BD, on the side containing ∠BAC and ∠ACD (i.e. the exterior angle of the triangle formed).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":240,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.598,1.5],\"B\":[-1.928,-2.298],\"C\":[1.928,-2.298],\"D\":[-0.521,2.954]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"hl\"]],\"ang\":[[\"B\",\"A\",\"C\",\"40°\",\"gn\",26],[\"A\",\"C\",\"D\",\"25°\",\"or\",34]],\"nolab\":[\"O\"],\"lab\":{\"A\":\"nw\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"n\"}}'></div>",
          answer: "65",
          topic: "Circle geometry riders"
        },
        {
          type: "input",
          text: "PQ is a diameter of a circle with centre O, and R is a point on the circle such that PR = RQ. If ∠RPQ = 2y, determine the value of y. (Hint: combine the semicircle theorem with the isosceles triangle PRQ.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[-3,0],\"Q\":[3,0],\"R\":[0,3]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"Q\",\"ac\"],[\"P\",\"R\"],[\"R\",\"Q\"]],\"ang\":[[\"Q\",\"P\",\"R\",\"2y\",\"gn\",24]],\"tick\":[[\"P\",\"R\",1],[\"R\",\"Q\",1]],\"nolab\":[],\"lab\":{\"P\":\"w\",\"Q\":\"e\",\"R\":\"n\",\"O\":\"s\"}}'></div>",
          answer: "22.5",
          altAnswers: ["22,5"],
          topic: "Circle geometry riders"
        },
        { type: "input", text: "O is the centre of the circle and ST is a tangent at A. The angle between the tangent and chord AB is 64°, and C lies on the major arc.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":240,\"pts\":{\"O\":[0,0],\"A\":[0,-3],\"B\":[2.364,1.847],\"C\":[-2.819,1.026],\"S\":[-3,-3],\"T\":[4,-3]},\"circ\":[[\"O\",3]],\"seg\":[[\"S\",\"T\"],[\"A\",\"B\"],[\"C\",\"A\"],[\"C\",\"B\"],[\"O\",\"A\",\"mu dash\"],[\"O\",\"B\",\"mu dash\"]],\"ang\":[[\"T\",\"A\",\"B\",\"64°\"],[\"B\",\"O\",\"A\",\"?\",\"ac\",14]],\"dots\":[\"O\"],\"lab\":{\"A\":\"s\",\"T\":\"s\",\"S\":\"s\"}}'></div>Find ∠AOB. (°)", answer: "128", topic: "Circle geometry riders" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"pts\":{\"O\":[0,0],\"A\":[-2.598,-1.5],\"C\":[2.598,-1.5],\"B\":[-0.521,2.954]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"B\",\"A\"],[\"B\",\"C\"],[\"A\",\"C\"],[\"O\",\"A\",\"ac\"],[\"O\",\"C\",\"ac\"]],\"ang\":[[\"A\",\"B\",\"C\",\"x\",\"gn\",18],[\"O\",\"A\",\"C\",\"?\",\"hl\",22]],\"lab\":{\"O\":\"n\",\"A\":\"sw\",\"C\":\"se\",\"B\":\"n\"},\"view\":[-3.9,-3.9,3.9,3.9],\"w\":200,\"h\":200}'></div>O is the centre of the circle and A, B, C lie on it, with ∠ABC = x. Prove that ∠OAC = 90° − x.", answer: "proof", steps: [{"s":"∠AOC = 2x","r":"centre"},{"s":"OA = OC","r":"radii"},{"s":"∠OAC = ∠OCA","r":"isos","d":[1]},{"s":"2∠OAC + 2x = 180°","r":"sumtri","d":[0,2]},{"s":"∠OAC = 90° − x","r":"above","d":[3]}], extra: ["∠AOC = x","OA = AC"], reasons: ["centre","radii","isos","sumtri","sameseg","cyclic","strline","above"], topic: "Circle geometry riders" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":200,\"view\":[-3.9,-3.9,5.1,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.598,1.5],\"B\":[-1.928,-2.298],\"C\":[2.298,-1.928],\"D\":[1.928,2.298],\"E\":[4.411,-1.743]},\"circ\":[[\"O\",3]],\"nolab\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"B\",\"E\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"ang\":[[\"B\",\"A\",\"D\",\"\",\"gn\",18],[\"D\",\"C\",\"E\",\"\",\"gn\",18]],\"lab\":{\"A\":\"w\",\"B\":\"sw\",\"C\":\"s\",\"D\":\"ne\",\"E\":\"e\"}}'></div>ABCD is a cyclic quadrilateral and BC is extended to E. Prove that ∠DCE = ∠A.", answer: "proof", steps: [{"s":"∠A + ∠BCD = 180°","r":"cyclic"},{"s":"∠BCD + ∠DCE = 180°","r":"strline"},{"s":"∠DCE = ∠A","r":"above","d":[0,1]}], extra: ["∠DCE = ∠B","∠A = ∠BCD"], reasons: ["cyclic","strline","sameseg","centre","vertopp","tanchord","above"], topic: "Circle geometry riders" }
      ]
    },
    {
      id: 804,
      chapter: 8,
      name: "Examinable circle-theorem proofs",
      fullName: "Proving the four examinable circle theorems: given, construction, statements and reasons",
      lesson: {
        heading: "Examinable circle-theorem proofs",
        sub: "Chapter 8 · Topic 5",
        body: `
          <p>Grade 11 and 12 Paper 2 often asks you to <strong>prove one of four circle theorems</strong> (about 5–6 marks). Marks go to the construction, each statement with its reason, and the conclusion. Write <strong>Given</strong>, <strong>Required to prove (RTP)</strong>, the <strong>construction</strong>, then the proof.</p><div class="example-box"><div class="example-box-title">✏️ Theorem 1: the line from the centre perpendicular to a chord bisects the chord</div><div class="mf-fig" data-fig='{"t":"geo","w":190,"h":190,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"M":[0,-1.5]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["O","M","ac"],["O","A","dash"],["O","B","dash"]],"ra":[["O","M","B"]],"lab":{"M":"s","O":"n"}}'></div><p><strong>Given:</strong> Circle with centre O; OM ⊥ chord AB.<br><strong>RTP:</strong> AM = MB<br><strong>Construction:</strong> Join OA and OB.</p><div class="example-step"><span class="step-num">1</span><span>In △OMA and △OMB: OA = OB <em>[radii]</em></span></div><div class="example-step"><span class="step-num">2</span><span>∠OMA = ∠OMB = 90° <em>[given]</em></span></div><div class="example-step"><span class="step-num">3</span><span>OM = OM <em>[common]</em></span></div><div class="example-step"><span class="step-num">4</span><span>△OMA ≡ △OMB <em>[RHS]</em></span></div><div class="example-step"><span class="step-num">5</span><span>AM = MB <em>[≡ △s]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Theorem 2: the angle at the centre is twice the angle at the circumference</div><div class="mf-fig" data-fig='{"t":"geo","w":190,"h":190,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"C":[0,3],"D":[0,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["C","A"],["C","B"],["O","A","ac"],["O","B","ac"],["C","D","dash"]],"lab":{"D":"s","O":"e"}}'></div><p><strong>Given:</strong> Circle with centre O; arc AB subtends ∠AOB at the centre and ∠ACB at the circumference.<br><strong>RTP:</strong> ∠AOB = 2∠ACB<br><strong>Construction:</strong> Draw CO and produce it to D.</p><div class="example-step"><span class="step-num">1</span><span>OA = OC, so ∠OAC = ∠OCA <em>[radii; ∠s opp equal sides]</em></span></div><div class="example-step"><span class="step-num">2</span><span>∠AOD = ∠OAC + ∠OCA = 2∠OCA <em>[ext ∠ of △]</em></span></div><div class="example-step"><span class="step-num">3</span><span>Similarly ∠BOD = 2∠OCB <em>[same reasons]</em></span></div><div class="example-step"><span class="step-num">4</span><span>∠AOB = ∠AOD + ∠BOD = 2(∠OCA + ∠OCB) = 2∠ACB <em>[above]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Theorem 3: the opposite angles of a cyclic quadrilateral are supplementary</div><div class="mf-fig" data-fig='{"t":"geo","w":190,"h":190,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.8191,-1.0261],"B":[2.2981,-1.9284],"C":[2.2981,1.9284],"D":[-1.9284,2.2981]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["O","B","ac"],["O","D","ac"]],"lab":{"O":"w"}}'></div><p><strong>Given:</strong> ABCD is a cyclic quadrilateral in a circle with centre O.<br><strong>RTP:</strong> ∠A + ∠C = 180°<br><strong>Construction:</strong> Draw OB and OD.</p><div class="example-step"><span class="step-num">1</span><span>Ô₁ (facing ∠A) = 2∠A <em>[∠ at centre = 2 × ∠ at circ]</em></span></div><div class="example-step"><span class="step-num">2</span><span>Ô₂ (facing ∠C) = 2∠C <em>[∠ at centre = 2 × ∠ at circ]</em></span></div><div class="example-step"><span class="step-num">3</span><span>Ô₁ + Ô₂ = 360° <em>[∠s around a point]</em></span></div><div class="example-step"><span class="step-num">4</span><span>2∠A + 2∠C = 360°, so ∠A + ∠C = 180° <em>[above]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Theorem 4: the tan-chord theorem</div><div class="mf-fig" data-fig='{"t":"geo","w":200,"h":200,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[0,-3],"B":[2.2981,1.9284],"C":[-2.8191,1.0261],"F":[0,3],"D":[-3.7,-3],"E":[3.7,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["D","E","ac"],["A","B"],["A","C"],["C","B"],["A","F","dash"],["F","B","dash"]],"lab":{"A":"s","D":"s","E":"s","F":"n","O":"w"}}'></div><p><strong>Given:</strong> DAE is a tangent at A; chord AB; C on the circle.<br><strong>RTP:</strong> ∠BAE = ∠ACB<br><strong>Construction:</strong> Draw diameter AOF and join FB.</p><div class="example-step"><span class="step-num">1</span><span>∠FAE = 90° <em>[tan ⊥ radius]</em></span></div><div class="example-step"><span class="step-num">2</span><span>∠FBA = 90° <em>[∠ in semi-circle]</em></span></div><div class="example-step"><span class="step-num">3</span><span>∠F + ∠FAB = 90° <em>[sum of ∠s of △]</em></span></div><div class="example-step"><span class="step-num">4</span><span>∠FAB + ∠BAE = 90°, so ∠BAE = ∠F <em>[above]</em></span></div><div class="example-step"><span class="step-num">5</span><span>∠F = ∠ACB <em>[∠s in the same seg]</em></span></div><div class="example-step"><span class="step-num">6</span><span>∠BAE = ∠ACB <em>[above]</em></span></div></div><div class="tip-box"><span class="tip-icon">💡</span><span>The construction earns a mark on its own. Learn it with the theorem: OA and OB for theorem 1; CO produced for theorem 2; OB and OD for theorem 3; diameter AOF for theorem 4.</span></div>
        `
      },
      questions: [
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":190,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.5981,-1.5],\"B\":[2.5981,-1.5],\"M\":[0,-1.5]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"O\",\"M\",\"ac\"],[\"O\",\"A\",\"dash\"],[\"O\",\"B\",\"dash\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"lab\":{\"M\":\"s\",\"O\":\"n\"}}'></div>O is the centre of the circle and OM ⊥ AB. Prove that AM = MB.", "answer": "proof", "steps": [{"s": "OA = OB", "r": "radii"}, {"s": "∠OMA = ∠OMB = 90°", "r": "given"}, {"s": "OM = OM", "r": "common"}, {"s": "△OMA ≡ △OMB", "r": "RHS", "d": [0, 1, 2]}, {"s": "AM = MB", "r": "congr", "d": [3]}], "extra": ["∠OAM = 90°", "AM = OM"], "reasons": ["radii", "given", "common", "RHS", "SAS", "congr", "isos", "above"], "topic": "Examinable circle-theorem proofs"},
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":190,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.5981,-1.5],\"B\":[2.5981,-1.5],\"C\":[0,3],\"D\":[0,-3]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"C\",\"A\"],[\"C\",\"B\"],[\"O\",\"A\",\"ac\"],[\"O\",\"B\",\"ac\"],[\"C\",\"D\",\"dash\"]],\"lab\":{\"D\":\"s\",\"O\":\"e\"}}'></div>O is the centre. CO is produced to D. Prove that ∠AOB = 2∠ACB.", "answer": "proof", "steps": [{"s": "OA = OC", "r": "radii"}, {"s": "∠OAC = ∠OCA", "r": "isos", "d": [0]}, {"s": "∠AOD = 2∠OCA", "r": "extri", "d": [1]}, {"s": "OB = OC, so ∠OBC = ∠OCB", "r": "isos"}, {"s": "∠BOD = 2∠OCB", "r": "extri", "d": [3]}, {"s": "∠AOB = 2(∠OCA + ∠OCB) = 2∠ACB", "r": "above", "d": [2, 4]}], "extra": ["∠AOB = ∠ACB", "OA = AC"], "reasons": ["radii", "isos", "extri", "sumtri", "centre", "sameseg", "above"], "topic": "Examinable circle-theorem proofs"},
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":190,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.8191,-1.0261],\"B\":[2.2981,-1.9284],\"C\":[2.2981,1.9284],\"D\":[-1.9284,2.2981]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"O\",\"B\",\"ac\"],[\"O\",\"D\",\"ac\"]],\"lab\":{\"O\":\"w\"}}'></div>ABCD is a cyclic quadrilateral and O is the centre. Prove that ∠A + ∠C = 180°.", "answer": "proof", "steps": [{"s": "Ô₁ = 2∠A", "r": "centre"}, {"s": "Ô₂ = 2∠C", "r": "centre"}, {"s": "Ô₁ + Ô₂ = 360°", "r": "rndpt"}, {"s": "∠A + ∠C = 180°", "r": "above", "d": [0, 1, 2]}], "extra": ["∠A = ∠C", "Ô₁ = ∠A"], "reasons": ["centre", "rndpt", "cyclic", "sameseg", "strline", "above"], "topic": "Examinable circle-theorem proofs"},
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":200,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[0,-3],\"B\":[2.2981,1.9284],\"C\":[-2.8191,1.0261],\"F\":[0,3],\"D\":[-3.7,-3],\"E\":[3.7,-3]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"D\",\"E\",\"ac\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"C\",\"B\"],[\"A\",\"F\",\"dash\"],[\"F\",\"B\",\"dash\"]],\"lab\":{\"A\":\"s\",\"D\":\"s\",\"E\":\"s\",\"F\":\"n\",\"O\":\"w\"}}'></div>DAE is a tangent at A and AOF is a diameter. Prove that ∠BAE = ∠ACB.", "answer": "proof", "steps": [{"s": "∠FAE = 90°", "r": "tanrad"}, {"s": "∠FBA = 90°", "r": "semic"}, {"s": "∠F + ∠FAB = 90°", "r": "sumtri", "d": [1]}, {"s": "∠BAE = ∠F", "r": "above", "d": [0, 2]}, {"s": "∠F = ∠ACB", "r": "sameseg"}, {"s": "∠BAE = ∠ACB", "r": "above", "d": [3, 4]}], "extra": ["∠FAB = ∠ACB", "AB = FB"], "reasons": ["tanrad", "semic", "sumtri", "sameseg", "centre", "cyclic", "above"], "topic": "Examinable circle-theorem proofs"},
        {"type": "mc", "text": "Which construction is used to prove the tan-chord theorem?", "options": ["Draw a diameter from the point of contact and join it to the chord", "Join the centre to the midpoint of the chord", "Produce the chord to meet the tangent", "No construction is needed"], "answer": 0, "topic": "Examinable circle-theorem proofs"},
        {"type": "mc", "text": "In the proof that the line from the centre ⊥ chord bisects the chord, the triangles are congruent by:", "options": ["SAS", "RHS", "AAS", "SSS"], "answer": 1, "topic": "Examinable circle-theorem proofs"},
        {"type": "mc", "text": "The proof of ‘∠ at centre = 2 × ∠ at circumference’ mainly uses:", "options": ["Isosceles triangles and the exterior angle of a triangle", "Parallel lines", "Similar triangles", "The tan-chord theorem"], "answer": 0, "topic": "Examinable circle-theorem proofs"}
      ]
    }
  ],
  workbook: {
    title: "Chapter 8 Workbook — Euclidean Geometry (Circle Geometry)",
    questions: [
      {
        number: 1,
        text: "O is the centre of the circle. A, B, C, D are points on the circle. ∠AOB = 136°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":230,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.782,-1.124],\"B\":[2.782,-1.124],\"C\":[2.984,-0.314],\"D\":[-0.261,2.989]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"O\",\"A\",\"ac\"],[\"O\",\"B\",\"ac\"],[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"mu\"]],\"ang\":[[\"A\",\"O\",\"B\",\"\",\"hl\",13]],\"nolab\":[],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"e\",\"D\":\"n\",\"O\":\"n\"},\"txt\":[[0,-2.1,\"136°\",\"hl\"]]}'></div>",
        parts: [
          { label: "a", text: "Find ∠ACB. Give a reason.", marks: 2 },
          { label: "b", text: "If ABCD is a cyclic quadrilateral and ∠ABC = 104°, find ∠ADC.", marks: 2 },
          { label: "c", text: "Find the exterior angle of ABCD at D.", marks: 2 }
        ]
      },
      {
        number: 2,
        text: "Prove that the angle subtended by a diameter at the circumference is 90°. (Use the theorem that the central angle is double the circumference angle.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-3,0],\"B\":[3,0],\"C\":[1.5,2.598]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\"],[\"A\",\"C\"],[\"C\",\"B\"]],\"nolab\":[],\"lab\":{\"A\":\"w\",\"B\":\"e\",\"C\":\"ne\",\"O\":\"s\"}}'></div>",
        parts: [
          { label: "a", text: "State the given information clearly.", marks: 1 },
          { label: "b", text: "Write the full proof.", marks: 5 }
        ]
      },
      {
        number: 3,
        text: "In the figure, PT is a tangent to the circle at T, and PQR is a secant. PT = 8 cm and PQ = 4 cm.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":220,\"view\":[-1.6,-4.6,17.6,9.6],\"pts\":{\"P\":[0,0],\"Q\":[4,0],\"R\":[16,0],\"O\":[10,2.5],\"T\":[4.8,6.4]},\"circ\":[[\"O\",6.5]],\"nolab\":[\"O\"],\"seg\":[[\"P\",\"R\"],[\"P\",\"T\",\"ac\"]],\"lab\":{\"P\":\"w\",\"Q\":\"ne\",\"R\":\"se\",\"T\":\"nw\"},\"txt\":[[1.9,3.8000000000000003,\"8 cm\",\"ac\",\"end\"],[1.6,-1.6,\"4 cm\",\"len\"]]}'></div>",
        parts: [
          { label: "a", text: "(Extra, beyond CAPS) Using the tangent-secant relationship PT² = PQ × PR, find PR.", marks: 3 },
          { label: "b", text: "Find QR.", marks: 1 }
        ]
      },
      { number: 4, text: "<strong>Exam-style question</strong> — O is the centre of a circle. A, B, C and D lie on the circle in that order, so ABCD is a cyclic quadrilateral. Arc BCD subtends ∠BOD = 140° at the centre. TD is a tangent to the circle at D, with T on the same side of BD as A, and ∠ABD = 55°. Give reasons for all statements.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":270,\"pts\":{\"O\":[0,0],\"A\":[0.0,5.0],\"B\":[-4.698,-1.71],\"C\":[-0.0,-5.0],\"D\":[4.698,-1.71],\"T\":[6.066,2.049],\"S\":[3.843,-4.059]},\"circ\":[[\"O\",5]],\"seg\":[[\"A\",\"B\"],[\"A\",\"D\"],[\"B\",\"D\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"O\",\"B\",\"mu\"],[\"O\",\"D\",\"mu\"],[\"S\",\"T\",\"ac\"]],\"ang\":[[\"B\",\"O\",\"D\",\"140°\",\"gn\",16],[\"A\",\"B\",\"D\",\"55°\",\"or\",20]],\"dots\":[\"O\"],\"nolab\":[\"S\"],\"lab\":{\"O\":\"n\",\"A\":\"n\",\"B\":\"w\",\"C\":\"s\",\"D\":\"se\",\"T\":\"e\"}}'></div>", parts: [{ label: "a", text: "Calculate ∠BAD.", marks: 2 }, { label: "b", text: "Calculate ∠BCD.", marks: 2 }, { label: "c", text: "Calculate ∠TDA.", marks: 2 }, { label: "d", text: "Calculate ∠ADB.", marks: 2 }, { label: "e", text: "Prove that AB = AD.", marks: 2 }, { label: "f", text: "State the theorem about the line drawn from the centre of a circle perpendicular to a chord.", marks: 2 }, { label: "g", text: "A circle has a radius of 13 cm. Calculate the distance from the centre to a chord of length 24 cm.", marks: 3 }] }
    ],
    answers: {
      1: {
        a: "∠ACB = 68° (∠ at circumference = ½ central ∠, same arc AB)",
        b: "∠ADC = 180° − 104° = 76° (opp ∠s of cyclic quad)",
        c: "Exterior ∠ at D = interior opposite ∠ = ∠ABC = 104°"
      },
      2: {
        a: "Given: AB is a diameter; C is any point on the circle (on major arc); O is centre",
        b: "∠AOB = 180° (AB is diameter, straight line); ∠ACB = ½∠AOB = ½(180°) = 90° (∠ at circumference = ½ central ∠)"
      },
      3: {
        a: "8² = 4 × PR → PR = 64/4 = 16 cm",
        b: "QR = PR − PQ = 16 − 4 = 12 cm"
      },
      4: { a: "∠BAD = ½ × 140° = 70° (angle at the centre = 2 × angle at the circumference)", b: "∠BCD = 180° − 70° = 110° (opposite angles of a cyclic quadrilateral)", c: "∠TDA = ∠ABD = 55° (tangent–chord theorem: angle between tangent and chord = angle in the alternate segment)", d: "∠ADB = 180° − 70° − 55° = 55° (sum of the angles of a triangle)", e: "∠ABD = ∠ADB = 55°, so AD = AB (sides opposite equal angles)", f: "The line from the centre perpendicular to a chord bisects the chord", g: "Half the chord is 12 cm; d = √(13² − 12²) = √25 = 5 cm (line from centre ⊥ chord bisects it; Pythagoras)" }
    }
  }
});
