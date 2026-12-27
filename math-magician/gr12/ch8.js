// Math Magician — Grade 12, Chapter 8
// Euclidean Geometry — Proportion, Similarity, Pythagorean Theorem

MathMagician.registerChapter(8, {
  topics: [
    {
      id: 800,
      chapter: 8,
      name: "Proportion, polygons & triangle theorems",
      fullName: "Ratio and proportion, polygons, and the basic proportionality theorem",
      lesson: {
        heading: "Proportion and the basic proportionality theorem",
        sub: "Chapter 8 · Topic 1",
        body: `
          <p>Grade 12 Euclidean Geometry introduces formal proofs of the proportionality and similarity theorems — the deepest level of geometric reasoning in the CAPS curriculum.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Basic proportionality theorem (BPT)</div>
            <p>
              If a line is drawn parallel to one side of a triangle, it divides the other two sides proportionally.<br><br>
              In △ABC with DE ∥ BC:<br>
              <span class="math">AD/DB = AE/EC</span><br><br>
              Converse: If AD/DB = AE/EC, then DE ∥ BC.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Midpoint theorem (recap)</div>
            <p>
              The line joining midpoints of two sides of a triangle is parallel to the third side and half its length.<br>
              (This is a special case of BPT where AD/DB = 1)
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Using BPT</div>
            <p>In △PQR, ST ∥ QR, PS = 4, SQ = 6, TR = 9.<br>
            By BPT: PS/SQ = PT/TR<br>
            4/6 = PT/9<br>
            PT = 6</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":220,"pts":{"P":[2,6],"Q":[0,0],"R":[7,0],"S":[1.2,3.6],"T":[4,3.6]},"poly":[["P","Q","R","fl"]],"seg":[["P","S","ln",null,"4"],["S","Q","ln",null,"6"],["P","T","ln",null,"PT"],["T","R","ln",null,"9"],["Q","R"],["S","T","ac"]],"par":[["S","T",1],["Q","R",1]],"lab":{"S":"w","T":"e"},"cap":"ST ∥ QR, so PS : SQ = PT : TR"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Proportion in polygons</div>
            <p>
              Similar polygons have proportional sides and equal angles.<br>
              Ratio of areas of similar figures = (ratio of sides)²<br>
              Ratio of volumes of similar solids = (ratio of sides)³
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: From a side ratio to an area: DE ∥ BC, AD = 2, DB = 1 and the area of △ADE is 24 cm². Find the area of DBCE</div><div class="mf-fig" data-fig='{"t":"geo","w":270,"h":200,"pad":34,"pts":{"A":[3.4,6],"B":[0,0],"C":[9,0],"D":[1.133,2],"E":[7.133,2]},"poly":[["A","D","E","fl"]],"seg":[["A","D","ln",null,"2"],["D","B","ln",null,"1"],["A","E","ln",null,null],["E","C","ln",null,null],["B","C","ln",null,null],["D","E","ac",null,null]],"par":[["D","E"],["B","C"]],"lab":{"A":"n","B":"sw","C":"se","D":"w","E":"e"}}'></div><div class="example-step"><span class="step-num">1</span><span>△ADE and △ABC are similar. Compare whole sides: AD/AB = 2/3.</span></div><div class="example-step"><span class="step-num">2</span><span>Area △ADE ÷ area △ABC = (2/3)² = 4/9.</span></div><div class="example-step"><span class="step-num">3</span><span>Area △ABC = 24 × 9/4 = 54 cm².</span></div><div class="example-step"><span class="step-num">4</span><span>Area DBCE = 54 − 24 = 30 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: From volumes to areas: two similar solids have volumes in the ratio 27 : 64</div><div class="example-step"><span class="step-num">1</span><span>Take the cube root to get the lengths: 3 : 4.</span></div><div class="example-step"><span class="step-num">2</span><span>Square the lengths to get the surface areas: 9 : 16.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>To prove the converse of a theorem, draw the line that you know is right, and then show that it must be the same line as the one you were given.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 BPT & Proportion Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">In △ABC with DE ∥ BC: AD/DB = AE/EC. Enter any three — find the fourth. Also see area ratio.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">AD</div><input id="g12c8AD" type="number" value="3" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">DB</div><input id="g12c8DB" type="number" value="5" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">AE</div><input id="g12c8AE" type="number" value="6" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">EC (blank=find)</div><input id="g12c8EC" type="text" placeholder="?" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c8Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g12c8Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){const v=parseFloat(document.getElementById(id).value);return isNaN(v)?null:v;}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const AD=gv('g12c8AD'),DB=gv('g12c8DB'),AE=gv('g12c8AE');
                const ECraw=document.getElementById('g12c8EC').value.trim();
                const EC=ECraw===''||ECraw==='?'?null:parseFloat(ECraw);
                const out=document.getElementById('g12c8Out');
                let html='';
                if(AD&&DB&&AE&&!EC){
                  const ec=AE*DB/AD;
                  document.getElementById('g12c8EC').value=f4(ec);
                  html='<span style="color:rgba(221,225,240,0.62);">AD/DB = AE/EC → EC = AE×DB/AD</span><br>'+
                    '<span style="color:rgba(221,225,240,0.62);">EC = '+AE+'×'+DB+'/'+AD+'</span><br>'+
                    '<span style="color:#6ee7b7;">EC = '+f4(ec)+'</span>';
                  const ratio=AD/DB,ratioArea=ratio*ratio;
                  html+='<br><span style="color:rgba(221,225,240,0.62);">Similarity ratio △ADE:△ABC = AD/AB = '+AD+'/'+(AD+DB)+' = '+f4(AD/(AD+DB))+'</span>';
                  html+='<br><span style="color:#fcd34d;">Area ratio △ADE:△ABC = ('+f4(AD/(AD+DB))+')² = '+f4((AD/(AD+DB))*(AD/(AD+DB)))+'</span>';
                } else if(AD&&DB&&AE&&EC){
                  const lhs=AD/DB,rhs=AE/EC;
                  const isParallel=Math.abs(lhs-rhs)<0.0001;
                  html='<span style="color:rgba(221,225,240,0.62);">AD/DB = '+f4(lhs)+'   AE/EC = '+f4(rhs)+'</span><br>';
                  html+=isParallel?'<span style="color:#6ee7b7;">✅ DE ∥ BC (ratios equal — converse BPT)</span>':'<span style="color:#fca5a5;">❌ DE is NOT parallel to BC</span>';
                } else {
                  out.innerHTML='<span style="color:#fca5a5;">Enter AD, DB, AE and leave EC blank to find it, or enter all four to test parallelism.</span>';return;
                }
                out.innerHTML=html;
              }
              ['g12c8AD','g12c8DB','g12c8AE','g12c8EC'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c8Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: In △ABC, DE ∥ BC with D on AB and E on AC. AD = x, DB = x + 2, AE = 4 and EC = 6</div><div class="example-step"><span class="step-num">1</span><span>Line ∥ one side of △: AD/DB = AE/EC → x/(x + 2) = 4/6.</span></div><div class="example-step"><span class="step-num">2</span><span>6x = 4x + 8 → x = 4. So AD = 4, DB = 6, AB = 10.</span></div><div class="example-step"><span class="step-num">3</span><span>△ADE ||| △ABC (∠∠∠), so DE/BC = AD/AB = 4/10 = 2/5.</span></div><div class="example-step"><span class="step-num">4</span><span>If BC = 15, then DE = 6.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> AD/DB compares the two parts of a side (proportionality); DE/BC = AD/AB compares a part with the whole side (similar triangles). Do not mix them.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "In △ABC, DE ∥ BC, AD = 3, DB = 5. If AE = 6, find EC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[2.125,3.75],\"E\":[5.5,3.75]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"3\"],[\"D\",\"B\",\"ln\",null,\"5\"],[\"A\",\"E\",\"ln\",null,\"6\"],[\"E\",\"C\",\"ln\",null,\"?\"],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", options: ["10", "8", "15", "4"], answer: 0, topic: "Proportion, polygons & triangle theorems" },
        { type: "mc", text: "Two similar triangles have sides in ratio 3:5. Ratio of their areas:", options: ["3:5", "9:25", "27:125", "6:10"], answer: 1, topic: "Proportion, polygons & triangle theorems" },
        { type: "input", text: "In △XYZ, MN ∥ YZ, XM = 4, MY = 8, XN = 3. Find NZ.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"X\":[3.4,6],\"Y\":[0,0],\"Z\":[9,0],\"M\":[2.267,4],\"N\":[5.267,4]},\"poly\":[[\"X\",\"M\",\"N\",\"fl\"]],\"seg\":[[\"X\",\"M\",\"ln\",null,\"4\"],[\"M\",\"Y\",\"ln\",null,\"8\"],[\"X\",\"N\",\"ln\",null,\"3\"],[\"N\",\"Z\",\"ln\",null,\"?\"],[\"Y\",\"Z\",\"ln\",null,null],[\"M\",\"N\",\"ac\",null,null]],\"par\":[[\"M\",\"N\"],[\"Y\",\"Z\"]],\"lab\":{\"X\":\"n\",\"Y\":\"sw\",\"Z\":\"se\",\"M\":\"w\",\"N\":\"e\"}}'></div>", answer: "6", topic: "Proportion, polygons & triangle theorems" },
        { type: "mc", text: "The converse of BPT states: if AD/DB = AE/EC in △ABC, then:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.87,3.3],\"E\":[5.92,3.3]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,null],[\"D\",\"B\",\"ln\",null,null],[\"A\",\"E\",\"ln\",null,null],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", options: ["A, D, B are collinear", "DE ∥ BC", "DE = BC/2", "△ADE is equilateral"], answer: 1, topic: "Proportion, polygons & triangle theorems" },
        { type: "mc", text: "Similar solids have volumes in ratio 8:27. Their surface areas are in ratio:", options: ["2:3", "4:9", "8:27", "16:81"], answer: 1, topic: "Proportion, polygons & triangle theorems" },
        { type: "input", text: "In △ABC, D is on AB and E is on AC with DE ∥ BC. AD = x + 2, DB = x − 1, AE = x + 5, EC = x + 1. Determine the value of x.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.36,2.4],\"E\":[6.76,2.4]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"x + 2\"],[\"D\",\"B\",\"ln\",null,\"x − 1\"],[\"A\",\"E\",\"ln\",null,\"x + 5\"],[\"E\",\"C\",\"ln\",null,\"x + 1\"],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", answer: "7", topic: "Proportion, polygons & triangle theorems" },
        { type: "input", text: "In △ABC, DE ∥ BC with AD = 4 and DB = 6. The area of △ADE is 20 cm². Determine the area of quadrilateral DBCE.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[2.04,3.6],\"E\":[5.64,3.6]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"4\"],[\"D\",\"B\",\"ln\",null,\"6\"],[\"A\",\"E\",\"ln\",null,null],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", answer: "105", topic: "Proportion, polygons & triangle theorems" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":160,\"pts\":{\"A\":[1.5,4],\"B\":[0,0],\"C\":[7,0],\"D\":[0.9,2.4],\"E\":[3.7,2.4],\"F\":[2.8,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"C\"],[\"D\",\"E\",\"ac\"],[\"E\",\"F\",\"ac\"]],\"par\":[[\"D\",\"E\",1],[\"B\",\"C\",1],[\"F\",\"E\",2],[\"B\",\"A\",2]],\"lab\":{\"A\":\"n\",\"D\":\"w\",\"E\":\"ne\",\"F\":\"s\"}}'></div>In △ABC, D lies on AB, E on AC and F on BC, with DE ∥ BC and EF ∥ AB. Prove that AD/DB = BF/FC.", answer: "proof", steps: [{"s":"AD/DB = AE/EC","r":"prop"},{"s":"AE/EC = BF/FC","r":"prop"},{"s":"AD/DB = BF/FC","r":"above","d":[0,1]}], extra: ["AD/DB = DE/BC","AE/EC = DE/BC"], reasons: ["prop","sim","equi","midpt","given","alt","above"], topic: "Proportion, polygons & triangle theorems" }
      ]
    },
    {
      id: 801,
      chapter: 8,
      name: "Similarity & Pythagorean theorem proofs",
      fullName: "Similarity of triangles and the proof of the Pythagorean theorem",
      lesson: {
        heading: "Triangle similarity and the Pythagorean theorem",
        sub: "Chapter 8 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Similarity (|||) — conditions</div>
            <p>
              △ABC ||| △DEF if:<br>
              (AA) Two pairs of equal angles, OR<br>
              (SSS) All three pairs of sides proportional: AB/DE = BC/EF = AC/DF, OR<br>
              (SAS) Two sides proportional with equal included angle<br><br>
              <strong>Important:</strong> In Grade 12, you must prove similarity formally with reasons.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Proof of the Pythagorean theorem</div>
            <p>
              Using similarity: In right △ABC with right angle at C, draw altitude CD to AB.<br>
              Then △ABC ||| △ACD ||| △CBD (all AA)<br>
              From these similarities:<br>
              <span class="math">AC² = AB · AD</span> and <span class="math">BC² = AB · DB</span><br>
              Adding: <span class="math">AC² + BC² = AB(AD + DB) = AB² ✓</span>
            </p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Example: Similarity proof</div>
            <div class="mf-fig" data-fig='{"t":"geo","w":280,"h":190,"pts":{"B":[0,0],"C":[8,0],"A":[2,3.4641],"D":[2,0]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C"],["C","A"],["A","D","ac"]],"ra":[["B","A","C"],["A","D","C"]],"lab":{"A":"n","D":"s"}}'></div>
            <div class="example-step"><span class="step-num">1</span><span>In △ABC, ∠BAC = 90° and AD ⊥ BC. Prove △ABD ||| △CAD.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>In △ABD and △CAD: ∠ADB = ∠CDA = 90° (AD ⊥ BC)</span></div>
            <div class="example-step"><span class="step-num">3</span><span>∠BAD = 90° − ∠B (∠ sum of △ABD) and ∠C = 90° − ∠B (∠ sum of △ABC), so ∠BAD = ∠C</span></div>
            <div class="example-step"><span class="step-num">4</span><span>∴ △ABD ||| △CAD (∠∠∠)</span></div>
            <div class="example-step"><span class="step-num">5</span><span>Consequence: BD/AD = AD/DC, so <strong>AD² = BD · DC</strong>.</span></div>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Similarity consequence: proportional sides</div>
            <p>
              Once similarity is proved, corresponding sides are proportional.<br>
              Always write: <span class="math">AB/DE = BC/EF = AC/DF</span> (in the same ORDER as the similarity statement)
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: From areas to a side: △PQR ||| △XYZ, with areas 50 cm² and 18 cm². QR = 20 cm. Find YZ</div><div class="example-step"><span class="step-num">1</span><span>Ratio of the areas: 50/18 = 25/9.</span></div><div class="example-step"><span class="step-num">2</span><span>Take the square root to get the ratio of the sides: 5/3.</span></div><div class="example-step"><span class="step-num">3</span><span>20/YZ = 5/3, so YZ = 12 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: When the lengths have x in them: ∠ACB = 90°, CD ⊥ AB, CD = 4, AD = x and DB = x + 6</div><div class="example-step"><span class="step-num">1</span><span>CD² = AD · DB, so 16 = x(x + 6).</span></div><div class="example-step"><span class="step-num">2</span><span>x² + 6x − 16 = 0, so (x + 8)(x − 2) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>A length cannot be negative, so x = 2. AB = 2 + 8 = 10.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Similar triangles in a circle: PAB and PCD are straight lines that cut the circle. Prove that PA · PB = PC · PD</div><div class="mf-fig" data-fig='{"t":"geo","w":310,"h":220,"view":[-1,-4.2,11,4.2],"pts":{"P":[0,0],"O":[7,0],"A":[3.811,1.179],"B":[8.966,2.774],"C":[3.702,-0.828],"D":[9.631,-2.154]},"circ":[["O",3.4]],"nolab":["O"],"seg":[["P","B"],["P","D"],["A","C","ac"],["B","D","ac"]],"lab":{"P":"w","A":"nw","B":"ne","C":"sw","D":"se"}}'></div><div class="example-step"><span class="step-num">1</span><span>In △PAC and △PDB: ∠P is common.</span></div><div class="example-step"><span class="step-num">2</span><span>∠PAC = ∠PDB (exterior angle of cyclic quadrilateral ABDC).</span></div><div class="example-step"><span class="step-num">3</span><span>So △PAC ||| △PDB (∠∠∠), with the letters in matching order.</span></div><div class="example-step"><span class="step-num">4</span><span>PA/PD = PC/PB, so PA · PB = PC · PD.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Similarity & Area Ratio Calculator</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter corresponding sides AB and DE — find the similarity ratio, area ratio, and any missing side.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">AB (△1 side)</div><input id="g12c8t2ab" type="number" value="6" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">DE (△2 side)</div><input id="g12c8t2de" type="number" value="9" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Known side (△1)</div><input id="g12c8t2s1" type="number" value="4" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c8t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g12c8t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const AB=gv('g12c8t2ab'),DE=gv('g12c8t2de'),s1=gv('g12c8t2s1');
                const out=document.getElementById('g12c8t2Out');
                if([AB,DE].some(isNaN)||AB<=0||DE<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive AB and DE.</span>';return;}
                const k=DE/AB;
                const s2=s1*k;
                let html='<span style="color:rgba(221,225,240,0.62);">Similarity ratio: AB/DE = '+AB+'/'+DE+' = 1:'+f4(k)+'</span><br>';
                html+='<span style="color:#fcd34d;">Area ratio △1 : △2 = 1 : '+f4(k*k)+'   (ratio of sides)²</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Volume ratio (if 3D): 1 : '+f4(k*k*k)+'   (ratio of sides)³</span>';
                if(!isNaN(s1)&&s1>0) html+='<br><span style="color:#6ee7b7;">Corresponding side in △2: '+f4(s2)+'</span>';
                out.innerHTML=html;
              }
              ['g12c8t2ab','g12c8t2de','g12c8t2s1'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c8t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: In right-angled △ABC (∠C = 90°), CD ⊥ AB with AD = 4 and DB = 9</div><div class="example-step"><span class="step-num">1</span><span>△ACD ||| △CBD (∠∠∠), so AD/CD = CD/DB → CD² = AD · DB = 36 → CD = 6.</span></div><div class="example-step"><span class="step-num">2</span><span>△ACD ||| △ABC, so AC² = AD · AB = 4 × 13 = 52 → AC = 2√13.</span></div><div class="example-step"><span class="step-num">3</span><span>△CBD ||| △ABC, so BC² = DB · AB = 9 × 13 = 117 → BC = 3√13.</span></div><div class="example-step"><span class="step-num">4</span><span>Check with Pythagoras: 52 + 117 = 169 = 13² ✓.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Write the similar triangles with the matching angles in the same order before you write the ratios.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "△PQR ||| △STU (in that order). If PQ = 6, ST = 9, QR = 4, find TU.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":340,\"h\":180,\"pad\":32,\"pts\":{\"P\":[1,5.9],\"Q\":[0,0],\"R\":[4,0],\"S\":[7.9,8.26],\"T\":[6.5,0],\"U\":[12.1,0]},\"poly\":[[\"P\",\"Q\",\"R\",\"fl\"],[\"S\",\"T\",\"U\",\"fl\"]],\"seg\":[[\"P\",\"Q\",\"ln\",null,\"6\"],[\"Q\",\"R\",\"ln\",null,\"4\"],[\"R\",\"P\",\"ln\",null,null],[\"S\",\"T\",\"ln\",null,\"9\"],[\"T\",\"U\",\"ln\",null,\"?\"],[\"U\",\"S\",\"ln\",null,null]],\"lab\":{\"P\":\"n\",\"Q\":\"sw\",\"R\":\"se\",\"S\":\"n\",\"T\":\"sw\",\"U\":\"se\"}}'></div>", options: ["6", "8", "3", "12"], answer: 0, topic: "Similarity & Pythagorean theorem proofs" },
        { type: "mc", text: "Which is sufficient to prove triangles similar?", options: ["SSA", "AAA", "SAS proportional", "Both B and C"], answer: 3, topic: "Similarity & Pythagorean theorem proofs" },
        { type: "mc", text: "In right △ABC (right angle C), altitude CD meets AB at D. Then △ACD ||| △ABC with correspondence:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[11,0],\"D\":[4,0],\"C\":[4,5.292]},\"seg\":[[\"A\",\"D\",\"ln\",null,null],[\"D\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,null],[\"C\",\"D\",\"ac\",null,null]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"D\":\"s\"}}'></div>", options: ["A↔A, C↔B, D↔C", "A↔A, C↔C, D↔B", "C↔A, D↔C, A↔B", "A↔B, C↔C, D↔A"], answer: 0, topic: "Similarity & Pythagorean theorem proofs" },
        { type: "input", text: "In the Pythagorean proof: AC² = AB · AD. If AB = 25 and AD = 9, find AC.", answer: "15", topic: "Similarity & Pythagorean theorem proofs" },
        { type: "mc", text: "△ABC ||| △PQR. If area of △ABC = 18 cm² and AB/PQ = 1/2, area of △PQR =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":340,\"h\":180,\"pad\":32,\"pts\":{\"A\":[2,4.4],\"B\":[0,0],\"C\":[6,0],\"P\":[11.7,7.04],\"Q\":[8.5,0],\"R\":[18.1,0]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"],[\"P\",\"Q\",\"R\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,null],[\"P\",\"Q\",\"ln\",null,null],[\"Q\",\"R\",\"ln\",null,null],[\"R\",\"P\",\"ln\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"P\":\"n\",\"Q\":\"sw\",\"R\":\"se\"},\"txt\":[[2.6,1.4,\"18 cm²\"],[12.02,2.24,\"?\"]]}'></div>", options: ["36 cm²", "72 cm²", "9 cm²", "4.5 cm²"], answer: 1, topic: "Similarity & Pythagorean theorem proofs" },
        { type: "input", text: "In right △ABC (right angle at C), altitude CD meets AB at D, with AD = 3 and DB = 12. Calculate AC (using AC² = AB · AD), leaving your answer in simplest surd form.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[15,0],\"D\":[3,0],\"C\":[3,6]},\"seg\":[[\"A\",\"D\",\"ln\",null,\"3\"],[\"D\",\"B\",\"ln\",null,\"12\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"?\"],[\"C\",\"D\",\"ac\",null,null]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"D\":\"s\"}}'></div>", answer: "3√5", altAnswers: ["3sqrt5", "3√(5)", "sqrt(45)", "√45"], topic: "Similarity & Pythagorean theorem proofs" },
        { type: "input", text: "△ABC ||| △DEF. The area of △ABC is 45 cm² and the area of △DEF is 20 cm². If BC = 12 cm, determine the length of EF.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":340,\"h\":180,\"pad\":32,\"pts\":{\"A\":[2,4.4],\"B\":[0,0],\"C\":[6,0],\"D\":[10.1,3.52],\"E\":[8.5,0],\"F\":[13.3,0]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"],[\"D\",\"E\",\"F\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"12\"],[\"C\",\"A\",\"ln\",null,null],[\"D\",\"E\",\"ln\",null,null],[\"E\",\"F\",\"ln\",null,\"?\"],[\"F\",\"D\",\"ln\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"n\",\"E\":\"sw\",\"F\":\"se\"},\"txt\":[[2.6,1.4,\"45 cm²\"],[10.26,1.12,\"20 cm²\"]]}'></div>", answer: "8", topic: "Similarity & Pythagorean theorem proofs" },
        { type: "input", text: "In △ABC, ∠ACB = 90° and CD ⊥ AB. AD = x, DB = x + 7 and CD = 12. Find AB.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[25,0],\"D\":[9,0],\"C\":[9,12]},\"seg\":[[\"A\",\"D\",\"ln\",null,\"x\"],[\"D\",\"B\",\"ln\",null,\"x + 7\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,null],[\"C\",\"D\",\"ac\",null,\"12\"]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"D\":\"s\"}}'></div>", answer: "25", topic: "Similarity & Pythagorean theorem proofs" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[1.5,2.598],\"D\":[1.5,0]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"C\",\"D\",\"ac\"]],\"ra\":[[\"B\",\"C\",\"A\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"C\":\"n\",\"D\":\"s\"}}'></div>In △ABC, ∠ACB = 90° and CD ⊥ AB. Prove that AC² = AD·AB.", answer: "proof", steps: [{"s":"∠A is common to △ACD and △ABC","r":"common"},{"s":"∠ADC = ∠ACB = 90°","r":"given"},{"s":"∠ACD = ∠B","r":"sumtri","d":[0,1]},{"s":"△ACD ||| △ABC","r":"equi","d":[0,1,2]},{"s":"AC/AB = AD/AC","r":"sim","d":[3]},{"s":"AC² = AD·AB","r":"above","d":[4]}], extra: ["AC/AB = CD/AD","AD = DB"], reasons: ["common","given","sumtri","equi","sim","prop","strline","above"], topic: "Similarity & Pythagorean theorem proofs" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"pts\":{\"O\":[0,0],\"A\":[-2.819,1.026],\"B\":[2.598,-1.5],\"C\":[-2.298,-1.928],\"D\":[1.5,2.598],\"E\":[-0.663,0.021]},\"circ\":[[\"O\",3]],\"nolab\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"C\",\"D\"],[\"A\",\"C\",\"ac\"],[\"D\",\"B\",\"ac\"]],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"sw\",\"D\":\"ne\",\"E\":\"n\"},\"view\":[-3.9,-3.9,3.9,3.9],\"w\":200,\"h\":200}'></div>The chords AB and CD of a circle intersect at E. Prove that AE·EB = CE·ED.", answer: "proof", steps: [{"s":"∠CAE = ∠BDE","r":"sameseg"},{"s":"∠ACE = ∠DBE","r":"sameseg"},{"s":"∠AEC = ∠DEB","r":"vertopp"},{"s":"△AEC ||| △DEB","r":"equi","d":[0,1,2]},{"s":"AE/DE = CE/BE","r":"sim","d":[3]},{"s":"AE·EB = CE·ED","r":"above","d":[4]}], extra: ["AE = EB","∠CAE = ∠ACE"], reasons: ["sameseg","vertopp","cyclic","centre","equi","sim","tanchord","above"], topic: "Similarity & Pythagorean theorem proofs" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[1.5,2.598],\"D\":[1.5,0]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"C\",\"D\",\"ac\"]],\"ra\":[[\"B\",\"C\",\"A\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"C\":\"n\",\"D\":\"s\"}}'></div>In △ABC, ∠ACB = 90° and CD ⊥ AB. Use similar triangles to prove Pythagoras: AB² = AC² + BC².", answer: "proof", steps: [{"s":"△ACD ||| △ABC","r":"equi"},{"s":"AC/AB = AD/AC, so AC² = AD·AB","r":"sim","d":[0]},{"s":"△CBD ||| △ABC","r":"equi"},{"s":"BC/AB = BD/BC, so BC² = BD·AB","r":"sim","d":[2]},{"s":"AC² + BC² = AB(AD + DB) = AB²","r":"above","d":[1,3]}], extra: ["△ACD ≡ △CBD","CD² = AC·BC"], reasons: ["equi","sim","common","sumtri","prop","congr","given","above"], topic: "Similarity & Pythagorean theorem proofs" }
      ]
    },
    {
      id: 802,
      chapter: 8,
      name: "Similar polygons & scale factor problems",
      fullName: "Necessary and sufficient conditions for polygons to be similar, and scale-factor problems",
      lesson: {
        heading: "Similar polygons and scale factor problems",
        sub: "Chapter 8 · Topic 3",
        body: `
          <p>This lesson revises exactly <strong>when two polygons</strong> (not just triangles) can be called similar.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Conditions for similar polygons</div>
            <p>
              Two polygons are similar if and only if:<br>
              1. Their corresponding angles are equal, AND<br>
              2. Their corresponding sides are in proportion.<br><br>
              <strong>Both conditions are necessary</strong> for polygons with more than 3 sides — unlike triangles, where AA alone (equal angles) is already sufficient because the angle sum forces the sides into proportion.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Why triangles are special</div>
            <p>
              For triangles, equal angles (AA) automatically forces proportional sides — this is NOT true for quadrilaterals and other polygons.<br>
              Example: a square and a non-square rectangle have all equal angles (90°) but are not similar unless their sides are also in the same ratio.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Scale factor</div>
            <p>
              The <strong>scale factor k</strong> is the ratio of corresponding lengths between similar figures.<br>
              Lengths scale by k, areas scale by k², volumes scale by k³.<br><br>
              To find missing lengths: multiply the corresponding original length by the scale factor.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>Two similar pentagons have corresponding sides 6 cm and 15 cm.<br>
            Scale factor k = 15/6 = 2.5<br>
            If the smaller pentagon has perimeter 40 cm and area 60 cm², the larger has:<br>
            Perimeter = 40 × 2.5 = 100 cm<br>
            Area = 60 × 2.5² = 60 × 6.25 = 375 cm²</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Common mistake</div>
            <p>
              Do NOT apply the linear scale factor directly to area or volume — always square it for area, cube it for volume.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Work back to the scale factor</div><div class="example-step"><span class="step-num">1</span><span>Two similar shapes have areas 18 cm² and 50 cm². k² = 50/18 = 25/9, so k = 5/3. A side of 6 cm becomes 6 × 5/3 = 10 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>Two similar solids have volumes 8 cm³ and 125 cm³. k³ = 125/8, so k = 5/2. A surface area of 24 cm² becomes 24 × (5/2)² = 150 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Areas on a map with scale 1 : 20 000</div><div class="example-step"><span class="step-num">1</span><span>1 cm on the map is 20 000 cm = 200 m = 0,2 km.</span></div><div class="example-step"><span class="step-num">2</span><span>1 cm² on the map is 0,2 × 0,2 = 0,04 km².</span></div><div class="example-step"><span class="step-num">3</span><span>15 cm² on the map is 15 × 0,04 = 0,6 km².</span></div></div>
          <div class="def-box">
            <div class="def-box-title">📖 Reminder: angles on parallel lines</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:16px 18px;margin:12px 0 4px;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: alternate angles</strong><br>Equal</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: alternate angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: alternate angles</strong><br>Equal</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: corresponding angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: corresponding angles</strong><br>Equal</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: co-interior angles" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: co-interior angles</strong><br>Add up to 180°</p></div>
            </div>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Parallel lines make similar triangles: AB ∥ CD, and AD and BC cross at O. AB = 6, CD = 9 and AO = 4. Find OD</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":200,"pad":32,"pts":{"A":[1.5,8],"B":[7.5,8],"O":[5,4.8],"C":[1.25,0],"D":[10.25,0]},"poly":[],"seg":[["A","B","ln",null,"6"],["C","D","ln",null,"9"],["A","O","ac",null,"4"],["O","D","ac",null,"?"],["B","C"]],"par":[["A","B"],["C","D"]],"lab":{"A":"nw","B":"ne","C":"sw","D":"se","O":"e"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠A = ∠D and ∠B = ∠C (alternate angles, AB ∥ CD).</span></div><div class="example-step"><span class="step-num">2</span><span>So △AOB ||| △DOC (∠∠∠).</span></div><div class="example-step"><span class="step-num">3</span><span>AO/DO = AB/DC, so 4/OD = 6/9 and OD = 6.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Scale Factor Explorer</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Enter two corresponding sides of similar polygons, plus a known perimeter/area/volume — scale the rest.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side (small)</div><input id="g12c8t3s1" type="number" value="6" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Side (large)</div><input id="g12c8t3s2" type="number" value="15" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Perimeter (small)</div><input id="g12c8t3p1" type="number" value="40" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Area (small)</div><input id="g12c8t3a1" type="number" value="60" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c8t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Scale up</button>
            </div>
            <div id="g12c8t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){const v=parseFloat(document.getElementById(id).value);return isNaN(v)?null:v;}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const s1=gv('g12c8t3s1'),s2=gv('g12c8t3s2'),p1=gv('g12c8t3p1'),a1=gv('g12c8t3a1');
                const out=document.getElementById('g12c8t3Out');
                if(!s1||!s2||s1<=0||s2<=0){out.innerHTML='<span style="color:#fca5a5;">Enter both positive corresponding sides.</span>';return;}
                const k=s2/s1;
                let html='<span style="color:rgba(221,225,240,0.62);">Scale factor k = '+s2+'/'+s1+' = '+f4(k)+'</span><br>';
                if(p1) html+='<span style="color:#6ee7b7;">Perimeter (large) = '+p1+' × '+f4(k)+' = '+f4(p1*k)+'</span><br>';
                if(a1) html+='<span style="color:#fcd34d;">Area (large) = '+a1+' × '+f4(k)+'² = '+f4(a1*k*k)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">(Volume, if applicable, would scale by k³ = '+f4(k*k*k)+')</span>';
                out.innerHTML=html;
              }
              ['g12c8t3s1','g12c8t3s2','g12c8t3p1','g12c8t3a1'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c8t3Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "For a triangle, which condition alone is sufficient to prove similarity?", options: ["Proportional sides only", "Equal angles (AA) only", "Equal angles OR proportional sides — either alone is sufficient", "Neither is ever sufficient"], answer: 2, topic: "Similar polygons & scale factor problems" },
        { type: "mc", text: "A square and a non-square rectangle both have all angles equal to 90°. Are they necessarily similar?", options: ["Yes, always", "No — sides must also be proportional", "Yes, if perimeters are equal", "Only if they are congruent"], answer: 1, topic: "Similar polygons & scale factor problems" },
        { type: "input", text: "Two similar hexagons have corresponding sides 4 cm and 10 cm. Find the scale factor (large ÷ small).", answer: "2.5", altAnswers: ["2,5", "5/2"], topic: "Similar polygons & scale factor problems" },
        { type: "mc", text: "Similar figures have scale factor 3. If the smaller has area 12 cm², the larger has area:", options: ["36 cm²", "108 cm²", "15 cm²", "324 cm²"], answer: 1, topic: "Similar polygons & scale factor problems" },
        { type: "mc", text: "For polygons with more than 3 sides, which statement is TRUE?", options: ["Equal angles alone guarantees similarity", "Proportional sides alone guarantees similarity", "Both equal angles AND proportional sides are needed", "Neither condition is ever required"], answer: 2, topic: "Similar polygons & scale factor problems" },
        { type: "input", text: "Two similar trapeziums have areas 32 cm² and 200 cm². If the shorter parallel side of the smaller trapezium is 5 cm, find the corresponding side of the larger trapezium.", answer: "12.5", altAnswers: ["12,5"], topic: "Similar polygons & scale factor problems" },
        { type: "input", text: "Two similar cylinders (similar solids) have volumes 27 cm³ and 216 cm³. If the surface area of the smaller cylinder is 54 cm², find the surface area of the larger cylinder.", answer: "216", topic: "Similar polygons & scale factor problems" },
        { type: "input", text: "In △ABC, ∠ACB = 90° and CD ⊥ AB, with AD = 4 and DB = 16.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":170,\"pts\":{\"A\":[0,0],\"B\":[20,0],\"D\":[4,0],\"C\":[4,8]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"C\",\"D\",\"ac\"],[\"A\",\"D\",null,null,\"4\"],[\"D\",\"B\",null,null,\"16\"]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"C\":\"n\",\"D\":\"s\"}}'></div>Find the area of △ABC.", answer: "80", topic: "Similar polygons & scale factor problems" },
        { type: "input", text: "A map has a scale of 1 : 50 000. A farm covers 12 cm² on the map. What is the real area of the farm in km²?", answer: "3", topic: "Similar polygons & scale factor problems" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[4.5,3],\"D\":[1.5,3],\"O\":[3,2]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"ac\"]],\"par\":[[\"A\",\"B\",1],[\"D\",\"C\",1]],\"lab\":{\"O\":\"s\"}}'></div>ABCD is a trapezium with AB ∥ DC. The diagonals meet at O. Prove that AO·OD = BO·OC.", answer: "proof", steps: [{"s":"∠OAB = ∠OCD","r":"alt"},{"s":"∠OBA = ∠ODC","r":"alt"},{"s":"∠AOB = ∠COD","r":"vertopp"},{"s":"△AOB ||| △COD","r":"equi","d":[0,1,2]},{"s":"AO/OC = BO/OD","r":"sim","d":[3]},{"s":"AO·OD = BO·OC","r":"above","d":[4]}], extra: ["AO = OC","AO/OC = AD/BC"], reasons: ["alt","corr","vertopp","equi","sim","prop","given","above"], topic: "Similar polygons & scale factor problems" }
      ]
    },
    {
      id: 803,
      chapter: 8,
      name: "Examinable similarity proofs",
      fullName: "Proving the proportionality theorem, the equiangular triangles theorem and Pythagoras",
      lesson: {
        heading: "Examinable similarity proofs",
        sub: "Chapter 8 · Topic 4",
        body: `
          <p>Three Grade 12 theorems can be asked as proofs: the <strong>proportionality theorem</strong>, the <strong>equiangular triangles theorem</strong> and <strong>Pythagoras by similar triangles</strong>. Each is worth about 6 marks.</p><div class="example-box"><div class="example-box-title">✏️ Theorem 1: a line parallel to one side of a triangle divides the other two sides proportionally</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":150,"pts":{"A":[2,3],"B":[0,0],"C":[6,0],"D":[1.2,1.8],"E":[3.6,1.8]},"seg":[["A","B"],["B","C"],["C","A"],["D","E"],["B","E","dash"],["C","D","dash"]],"par":[["D","E",1],["B","C",1]],"lab":{"A":"n","B":"sw","C":"se","D":"w","E":"e"}}'></div><p><strong>Given:</strong> △ABC with D on AB and E on AC, DE ∥ BC.<br><strong>RTP:</strong> AD/DB = AE/EC<br><strong>Construction:</strong> Join BE and CD. Draw heights h from E to AB and k from D to AC.</p><div class="example-step"><span class="step-num">1</span><span>Area △ADE / area △BDE = (½·AD·h)/(½·DB·h) = AD/DB <em>[same height]</em></span></div><div class="example-step"><span class="step-num">2</span><span>Area △ADE / area △CED = (½·AE·k)/(½·EC·k) = AE/EC <em>[same height]</em></span></div><div class="example-step"><span class="step-num">3</span><span>Area △BDE = area △CED <em>[same base DE, between ∥ lines]</em></span></div><div class="example-step"><span class="step-num">4</span><span>AD/DB = AE/EC <em>[above]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Theorem 2: equiangular triangles are similar</div><div class="mf-fig" data-fig='{"t":"geo","w":300,"h":140,"pts":{"A":[0,2.4],"B":[-1.2,0],"C":[2.4,0],"G":[-0.8,0.8],"H":[1.6,0.8],"D":[5,1.6],"E":[4.2,0],"F":[6.6,0]},"seg":[["A","B"],["B","C"],["C","A"],["G","H","dash"],["D","E"],["E","F"],["F","D"]],"lab":{"A":"n","B":"sw","C":"se","G":"w","H":"e","D":"n","E":"sw","F":"se"}}'></div><p><strong>Given:</strong> △ABC and △DEF with ∠A = ∠D, ∠B = ∠E, ∠C = ∠F.<br><strong>RTP:</strong> DE/AB = DF/AC<br><strong>Construction:</strong> Mark G on AB and H on AC so that AG = DE and AH = DF. Join GH.</p><div class="example-step"><span class="step-num">1</span><span>△AGH ≡ △DEF <em>[SAS]</em></span></div><div class="example-step"><span class="step-num">2</span><span>∠AGH = ∠E = ∠B <em>[≡ △s; given]</em></span></div><div class="example-step"><span class="step-num">3</span><span>GH ∥ BC <em>[corr ∠s equal]</em></span></div><div class="example-step"><span class="step-num">4</span><span>AG/AB = AH/AC <em>[line ∥ one side of △]</em></span></div><div class="example-step"><span class="step-num">5</span><span>DE/AB = DF/AC <em>[AG = DE, AH = DF]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Theorem 3: Pythagoras, proved with similar triangles</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":150,"pts":{"A":[0,0],"B":[6,0],"C":[1.5,2.598],"D":[1.5,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","D","ac"]],"ra":[["B","C","A"],["C","D","B"]],"lab":{"C":"n","D":"s"}}'></div><p><strong>Given:</strong> △ABC with ∠ACB = 90° and CD ⊥ AB.<br><strong>RTP:</strong> AB² = AC² + BC²</p><div class="example-step"><span class="step-num">1</span><span>△ACD ||| △ABC (∠A common, ∠ADC = ∠ACB = 90°) <em>[∠∠∠]</em></span></div><div class="example-step"><span class="step-num">2</span><span>AC/AB = AD/AC, so AC² = AD·AB <em>[sides of ||| △s in prop]</em></span></div><div class="example-step"><span class="step-num">3</span><span>△CBD ||| △ABC, so BC² = DB·AB <em>[same reasons]</em></span></div><div class="example-step"><span class="step-num">4</span><span>AC² + BC² = AB(AD + DB) = AB·AB = AB² <em>[above]</em></span></div></div><div class="tip-box"><span class="tip-icon">💡</span><span>In the area proof, the key step is that △BDE and △CED have the same base DE and lie between the same parallel lines, so their areas are equal.</span></div>
        `
      },
      questions: [
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":150,\"pts\":{\"A\":[2,3],\"B\":[0,0],\"C\":[6,0],\"D\":[1.2,1.8],\"E\":[3.6,1.8]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"D\",\"E\"],[\"B\",\"E\",\"dash\"],[\"C\",\"D\",\"dash\"]],\"par\":[[\"D\",\"E\",1],[\"B\",\"C\",1]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>In △ABC, DE ∥ BC. BE and CD are joined. Prove that AD/DB = AE/EC.", "answer": "proof", "steps": [{"s": "area △ADE / area △BDE = AD/DB", "r": "sameh"}, {"s": "area △ADE / area △CED = AE/EC", "r": "sameh"}, {"s": "area △BDE = area △CED", "r": "samebase"}, {"s": "AD/DB = AE/EC", "r": "above", "d": [0, 1, 2]}], "extra": ["AD = DB", "area △ADE = area △BDE"], "reasons": ["sameh", "samebase", "prop", "sim", "given", "above"], "topic": "Examinable similarity proofs"},
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":140,\"pts\":{\"A\":[0,2.4],\"B\":[-1.2,0],\"C\":[2.4,0],\"G\":[-0.8,0.8],\"H\":[1.6,0.8],\"D\":[5,1.6],\"E\":[4.2,0],\"F\":[6.6,0]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"G\",\"H\",\"dash\"],[\"D\",\"E\"],[\"E\",\"F\"],[\"F\",\"D\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"G\":\"w\",\"H\":\"e\",\"D\":\"n\",\"E\":\"sw\",\"F\":\"se\"}}'></div>In △ABC and △DEF, ∠A = ∠D, ∠B = ∠E and ∠C = ∠F. G and H lie on AB and AC with AG = DE and AH = DF. Prove that DE/AB = DF/AC.", "answer": "proof", "steps": [{"s": "△AGH ≡ △DEF", "r": "SAS"}, {"s": "∠AGH = ∠E", "r": "congr", "d": [0]}, {"s": "∠AGH = ∠B", "r": "above", "d": [1]}, {"s": "GH ∥ BC", "r": "corrconv", "d": [2]}, {"s": "AG/AB = AH/AC", "r": "prop", "d": [3]}, {"s": "DE/AB = DF/AC", "r": "above", "d": [4]}], "extra": ["GH = BC", "△AGH ≡ △ABC"], "reasons": ["SAS", "congr", "corrconv", "alt", "prop", "sim", "above"], "topic": "Examinable similarity proofs"},
        {"type": "mc", "text": "The proof of the proportionality theorem uses:", "options": ["Areas of triangles with the same height", "Congruent triangles only", "The theorem of Pythagoras", "Circle theorems"], "answer": 0, "topic": "Examinable similarity proofs"},
        {"type": "mc", "text": "Why is area △BDE = area △CED in the proportionality proof?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.7,3],\"E\":[6.2,3]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,null],[\"D\",\"B\",\"ln\",null,null],[\"A\",\"E\",\"ln\",null,null],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null],[\"B\",\"E\",\"or\"],[\"C\",\"D\",\"or\"]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", "options": ["Same base DE and between the same parallel lines", "They are congruent", "D and E are midpoints", "They are similar"], "answer": 0, "topic": "Examinable similarity proofs"},
        {"type": "mc", "text": "In the equiangular-triangles proof, GH ∥ BC because:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"G\":[1.36,2.4],\"H\":[6.76,2.4]},\"poly\":[[\"A\",\"G\",\"H\",\"fl\"]],\"seg\":[[\"A\",\"G\",\"ln\",null,null],[\"G\",\"B\",\"ln\",null,null],[\"A\",\"H\",\"ln\",null,null],[\"H\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"G\",\"H\",\"ac\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"G\":\"w\",\"H\":\"e\"}}'></div>", "options": ["Corresponding angles are equal", "GH = BC", "G and H are midpoints", "Alternate angles are supplementary"], "answer": 0, "topic": "Examinable similarity proofs"},
        {"type": "input", "text": "In △ABC, ∠ACB = 90° and CD ⊥ AB with AD = 2 and DB = 8. Find AC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[10,0],\"D\":[2,0],\"C\":[2,4]},\"seg\":[[\"A\",\"D\",\"ln\",null,\"2\"],[\"D\",\"B\",\"ln\",null,\"8\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"?\"],[\"C\",\"D\",\"ac\",null,null]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"D\":\"s\"}}'></div>", "answer": "2√5", "altAnswers": ["2sqrt5", "2sqrt(5)", "√20", "4.47", "4,47"], "topic": "Examinable similarity proofs"}
      ]
    }
  ],
  workbook: {
    title: "Chapter 8 Workbook — Euclidean Geometry",
    questions: [
      { number: 1, text: "In △ABC, D is on AB and E is on AC such that DE ∥ BC. AD = 2x − 3, DB = x + 1, AE = 3x − 2, EC = 2x + 2.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.7,3],\"E\":[6.2,3]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"2x − 3\"],[\"D\",\"B\",\"ln\",null,\"x + 1\"],[\"A\",\"E\",\"ln\",null,\"3x − 2\"],[\"E\",\"C\",\"ln\",null,\"2x + 2\"],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", parts: [
        { label: "a", text: "Use BPT to write an equation.", marks: 2 },
        { label: "b", text: "Solve for x.", marks: 3 },
        { label: "c", text: "Find AD and DB.", marks: 2 }
      ]},
      { number: 2, text: "Prove the following: In △ABC, D is on AB and E is on AC with AD/DB = AE/EC. Prove DE ∥ BC. (Prove the converse of BPT)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.87,3.3],\"E\":[5.92,3.3]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,null],[\"D\",\"B\",\"ln\",null,null],[\"A\",\"E\",\"ln\",null,null],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", parts: [
        { label: "a", text: "State the given and required to prove.", marks: 2 },
        { label: "b", text: "Write the proof using construction (draw DE' ∥ BC and show E' = E).", marks: 6 }
      ]},
      { number: 3, text: "In the figure, ∠BAC = 90° and AD ⊥ BC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":180,\"pad\":30,\"pts\":{\"B\":[0,0],\"C\":[8,0],\"D\":[2.4,0],\"A\":[2.4,3.666]},\"seg\":[[\"B\",\"C\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"A\",\"D\",\"ac\"]],\"ra\":[[\"B\",\"A\",\"C\"],[\"A\",\"D\",\"C\"]],\"lab\":{\"B\":\"sw\",\"C\":\"se\",\"A\":\"n\",\"D\":\"s\"}}'></div>", parts: [
        { label: "a", text: "Prove △ABD ||| △CAD.", marks: 4 },
        { label: "b", text: "Hence prove that AB² = BD · BC.", marks: 3 },
        { label: "c", text: "If BD = 2 and DC = 6, find AB and AC.", marks: 4 }
      ]},
      { number: 4, text: "<strong>Exam-style question</strong> — In △ABC, D lies on AB and E on AC with DE ∥ BC. AD = 6, DB = 4, AE = 9 and BC = 15. F lies on BC with DF ∥ AC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.36,2.4],\"E\":[6.76,2.4],\"F\":[3.6,0]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"6\"],[\"D\",\"B\",\"ln\",null,\"4\"],[\"A\",\"E\",\"ln\",null,\"9\"],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null],[\"D\",\"F\",\"ac\"]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\",\"F\":\"s\"}}'></div>", parts: [
        { label: "a", text: "Calculate EC, with a reason.", marks: 3 },
        { label: "b", text: "Prove that △ADE ||| △ABC.", marks: 3 },
        { label: "c", text: "Hence calculate DE.", marks: 2 },
        { label: "d", text: "Calculate BF : FC, with a reason.", marks: 3 },
        { label: "e", text: "Calculate BF.", marks: 2 }
      ]}
    ],
    answers: {
      1: { a: "(2x−3)/(x+1)=(3x−2)/(2x+2)", b: "(2x−3)(2x+2)=(3x−2)(x+1)→4x²−2x−6=3x²+x−2→x²−3x−4=0→(x−4)(x+1)=0→x=4", c: "AD=5, DB=5" },
      2: { a: "Given: AD/DB=AE/EC; RTP: DE∥BC", b: "Draw DE'∥BC; by BPT: AD/DB=AE'/E'C; but AD/DB=AE/EC(given)→AE'/E'C=AE/EC→E'=E→DE∥BC ✓" },
      3: { a: "In △ABD and △CAD: ∠ADB=∠ADC=90°; ∠ABD=∠CAD(angles of△BAC sum: ∠B=90°−∠BAD=∠CAD); ∴△ABD|||△CAD(AA)", b: "In △ABD and △CBA: ∠B is common and ∠ADB=∠CAB=90°, so △ABD|||△CBA (AA) → AB/CB=BD/AB → AB²=BD·BC", c: "BC=8; AB²=2×8=16→AB=4; AC²=6×8=48→AC=4√3" },
      4: { a: "AD/DB = AE/EC (line ∥ one side of △) → 6/4 = 9/EC → EC = 6", b: "∠A is common; ∠ADE = ∠ABC (corr ∠s, DE ∥ BC); ∠AED = ∠ACB (corr ∠s); so △ADE ||| △ABC (∠∠∠)", c: "DE/BC = AD/AB → DE/15 = 6/10 → DE = 9", d: "BF/FC = BD/DA (line ∥ one side of △, DF ∥ AC) = 4/6 = 2 : 3", e: "BF = 2/5 × 15 = 6" }
    }
  }
});
