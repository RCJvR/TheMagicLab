// Math Magician — Grade 8, Chapter 14 data
// Area and Perimeter

MathMagician.registerChapter(14, {
  topics: [
    {
      id: 1401,
      chapter: 14,
      name: "Perimeter of 2D shapes",
      fullName: "The perimeter of 2D shapes",
      lesson: {
        heading: "The perimeter of 2D shapes",
        sub: "Chapter 14 · Topic 1",
        body: `
          <p>The <strong>perimeter</strong> is the total distance around the outside of a shape. It is measured in linear units (mm, cm, m, km).</p>
          <div class="def-box">
            <div class="def-box-title">📖 Perimeter formulas</div>
            <p>
              <strong>Square:</strong> <span class="math">P = 4s</span><br>
              <strong>Rectangle:</strong> <span class="math">P = 2(l + b)</span><br>
              <strong>Triangle:</strong> <span class="math">P = a + b + c</span> (sum of all sides)<br>
              <strong>Circle (circumference):</strong> <span class="math">C = 2πr = πd</span><br>
              <strong>Semicircle (perimeter):</strong> <span class="math">P = πr + 2r</span>
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Worked examples</div>
            <div class="example-step"><span class="step-num">1</span><span>Rectangle 8 × 5: <span class="math">P = 2(8+5) = 26 cm</span></span></div>
            <div class="example-step"><span class="step-num">2</span><span>Circle r = 7: <span class="math">C = 2 × π × 7 = 43.98 cm</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Semicircle r = 10: <span class="math">P = π(10) + 2(10) = 31.42 + 20 = 51.42 cm</span></span></div>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Composite shape</div><div class="example-step"><span class="step-num">1</span><span>An L-shape is 10 cm wide and 7 cm high. The top part is 5 cm wide and the bottom part is 3 cm high.</span></div><div class="example-step"><span class="step-num">2</span><span>Find the two missing sides: <span class="math">10 − 5 = 5 cm</span> and <span class="math">7 − 3 = 4 cm</span></span></div><div class="example-step"><span class="step-num">3</span><span>Add all six outside edges: <span class="math">10 + 3 + 5 + 4 + 5 + 7 = 34 cm</span></span></div><div class="example-step"><span class="step-num">4</span><span>Check: for an L-shape the perimeter equals that of the surrounding rectangle, <span class="math">2(10 + 7) = 34</span> ✓</span></div></div><div class="tip-box" style="border-color:rgba(244,63,94,0.30);background:rgba(244,63,94,0.07);color:#fda4af;"><span class="tip-icon">⚠️</span><span><strong style="color:#fecdd3;">Common mistake</strong> Perimeter is a length, so its unit is cm or m — not cm². Do not add lines that are inside the shape.</span></div><div class="g8-sim" data-sim="1401"></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>For composite shapes (shapes made of multiple parts), find the perimeter of the outer boundary only — don't include any internal lines.</span></div>
        `
      },
      questions: [
        { type: "input", text: "Find the perimeter of a rectangle with length 12 cm and breadth 7 cm.", answer: "38", topic: "Perimeter" },
        { type: "mc", text: "A parallelogram has a base of 14 cm and a slanted side of 7 cm. Its perpendicular height is 6 cm. Find the perimeter.", options: ["40 cm", "42 cm", "84 cm", "21 cm"], answer: 1, topic: "Perimeter" },
        { type: "input", text: "A square has perimeter 52 cm. Find its side length.", answer: "13", topic: "Perimeter" },
        { type: "mc", text: "A trapezium has parallel sides 8 cm and 12 cm, and slanted sides 5 cm and 7 cm. What is its perimeter?", options: ["20 cm", "32 cm", "27 cm", "25 cm"], answer: 1, topic: "Perimeter" },
        { type: "input", text: "A triangle has sides 13 cm, 14 cm, and 15 cm. Find the perimeter.", answer: "42", topic: "Perimeter" },
        { type: "input", text: "A rectangular field is 3 times as long as it is wide. Its perimeter is 96 m. Find the length of the field in m.", answer: "36", topic: "Perimeter" },
        { type: "input", text: "A garden path is a rectangle 12 m by 6 m with a semicircle (radius 3 m) attached along one 6 m side. Calculate the total outer perimeter of the shape (the joined 6 m edge is not counted). Use π = 3.142, give your answer to 2 d.p.", answer: "39.43", topic: "Perimeter" },
      ]
    },
    {
      id: 1402,
      chapter: 14,
      name: "Areas of 2D shapes",
      fullName: "Areas of 2D shapes",
      lesson: {
        heading: "Areas of 2D shapes",
        sub: "Chapter 14 · Topic 2",
        body: `
          <p>The <strong>area</strong> is the amount of surface enclosed by a shape. It is measured in square units (mm², cm², m², km²).</p>
          <div class="def-box">
            <div class="def-box-title">📖 Area formulas</div>
            <p>
              <strong>Square:</strong> <span class="math">A = s²</span><br>
              <strong>Rectangle:</strong> <span class="math">A = l × b</span><br>
              <strong>Triangle:</strong> <span class="math">A = ½ × base × height</span> (perpendicular height!)<br>
              <strong>Parallelogram:</strong> <span class="math">A = base × perpendicular height</span><br>
              <strong>Trapezium:</strong> <span class="math">A = ½(a + b) × h</span> where a and b are parallel sides<br>
              <strong>Circle:</strong> <span class="math">A = πr²</span>
            </p>
          </div>
          <div class="tip-box" style="border-color:rgba(244,63,94,0.30);background:rgba(244,63,94,0.07);color:#fda4af;"><span class="tip-icon">⚠️</span><span><strong style="color:#fecdd3;">Common mistake</strong> The height of a triangle must be <strong>perpendicular</strong> to the base. Do not use the sloping side as the height: in <span class="math">A = ½ × b × h</span>, h meets the base at 90°.</span></div>
          <div class="example-box">
            <div class="example-box-title">✏️ A shape made of two parts</div>
            <div class="example-step"><span class="step-num">1</span><span>A rectangle is 8 cm by 5 cm. A triangle with base 8 cm and height 3 cm sits on top. Find the total area.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Rectangle: <span class="math">8 × 5 = 40 cm²</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Triangle: <span class="math">½ × 8 × 3 = 12 cm²</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Add the parts: <span class="math">40 + 12 = 52 cm²</span></span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ A piece is cut out</div>
            <div class="example-step"><span class="step-num">1</span><span>A circle with radius 3 cm is cut out of a rectangle of 12 cm by 7 cm. Find the area that is left. Use π = 3.142.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Rectangle: <span class="math">12 × 7 = 84 cm²</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Circle: <span class="math">3.142 × 3² = 28.278 cm²</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Subtract the hole: <span class="math">84 − 28.278 = 55.722</span>, which is 55.72 cm² to 2 decimal places.</span></div>
          </div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🎮 Try it — Area Calculator</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;margin-top:8px;">
              <div style="display:flex;flex-direction:column;gap:3px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);text-transform:uppercase;">Shape</label>
              <select id="areaShape" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#a5b4fc;padding:7px 10px;border-radius:7px;font-size:12px;font-family:DM Sans,sans-serif;">
                <option value="rect">Rectangle</option>
                <option value="tri">Triangle</option>
                <option value="para">Parallelogram</option>
                <option value="trap">Trapezium</option>
              </select></div>
              <div id="areaInputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <button id="areaBtn" style="padding:7px 14px;border-radius:7px;border:none;background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;font-family:DM Sans,sans-serif;font-size:12px;font-weight:700;cursor:pointer;">Calculate</button>
            </div>
            <div id="areaOut" style="font-family:JetBrains Mono,monospace;font-size:13px;color:#6ee7b7;"></div>
          </div>
          <script>
          (function(){
            const configs={
              rect:{fields:['Length','Breadth'],calc:(v)=>v[0]*v[1],formula:'l × b'},
              tri:{fields:['Base','Height'],calc:(v)=>0.5*v[0]*v[1],formula:'½ × b × h'},
              para:{fields:['Base','Height'],calc:(v)=>v[0]*v[1],formula:'b × h'},
              trap:{fields:['Side a','Side b','Height'],calc:(v)=>0.5*(v[0]+v[1])*v[2],formula:'½(a+b)×h'},
              circ:{fields:['Radius'],calc:(v)=>Math.PI*v[0]*v[0],formula:'πr²'},
            };
            function buildInputs(shape){
              const div=document.getElementById('areaInputs');
              div.innerHTML='';
              configs[shape].fields.forEach((f,i)=>{
                const wrap=document.createElement('div');
                wrap.style.cssText='display:flex;flex-direction:column;gap:3px;';
                wrap.innerHTML='<label style="font-size:10px;color:rgba(221,225,240,0.62);text-transform:uppercase;">'+f+'</label><input id="af'+i+'" type="number" value="'+(i===2?5:i===1?6:8)+'" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px 8px;border-radius:7px;font-size:13px;font-family:JetBrains Mono,monospace;text-align:center;">';
                div.appendChild(wrap);
              });
            }
            function calc(){
              const shape=document.getElementById('areaShape').value;
              const cfg=configs[shape];
              const vals=cfg.fields.map((_,i)=>parseFloat(document.getElementById('af'+i).value)||0);
              const area=cfg.calc(vals);
              document.getElementById('areaOut').innerHTML='Area = '+cfg.formula+' = <strong>'+area.toFixed(3).replace(/\\.?0+$/,'')+' units²</strong>';
            }
            document.getElementById('areaShape').addEventListener('change',function(){buildInputs(this.value);});
            document.getElementById('areaBtn').addEventListener('click',calc);
            buildInputs('rect');
          })();
          </script>
          <div class="tip-box"><span class="tip-icon">💡</span><span>The height in area formulas is always the <strong>perpendicular</strong> height — the shortest distance between the base and opposite side. It is not always a side of the shape.</span></div>
        `
      },
      questions: [
        { type: "input", text: "Find the area of a triangle with base 14 cm and perpendicular height 9 cm.", answer: "63", topic: "Area" },
        { type: "mc", text: "Find the area of a circle with radius 6 cm. (Use π = 3.142)", options: ["113.11 cm²", "56.56 cm²", "226.22 cm²", "37.70 cm²"], answer: 0, topic: "Area" },
        { type: "input", text: "A trapezium has parallel sides 8 cm and 14 cm, and perpendicular height 5 cm. Find its area.", answer: "55", topic: "Area" },
        { type: "mc", text: "A parallelogram has base 12 cm and height 7 cm. Find its area.", options: ["19 cm²", "38 cm²", "42 cm²", "84 cm²"], answer: 3, topic: "Area" },
        { type: "input", text: "Find the area of a rectangle with length 3.5 m and breadth 2.4 m.", answer: "8.4", topic: "Area" },
        { type: "input", text: "A composite shape is a rectangle 10 cm by 6 cm with a right-angled triangle (base 6 cm, height 4 cm) attached along one 6 cm side. Calculate the total area.", answer: "72", topic: "Area" },
        { type: "input", text: "A circular pizza has radius 15 cm and is cut into 8 equal slices. Calculate the area of one slice, correct to 2 decimal places. (Use π = 3.142)", answer: "88.37", topic: "Area" },
      ]
    },
    {
      id: 1403,
      chapter: 14,
      name: "Equations using formulae",
      fullName: "Solving equations using formulae",
      lesson: {
        heading: "Solving equations using formulae",
        sub: "Chapter 14 · Topic 3",
        body: `
          <p>When an area or perimeter is given, rearrange the formula to find an unknown dimension.</p>
          <div class="example-box">
            <div class="example-box-title">✏️ Worked examples</div>
            <div class="example-step"><span class="step-num">1</span><span>Area of rectangle = 72 cm², length = 9 cm. Find breadth.<br>
            <span class="math">A = l × b → 72 = 9 × b → b = 72/9 = 8 cm</span></span></div>
            <div class="example-step"><span class="step-num">2</span><span>Perimeter of rectangle = 54 cm, length = 16 cm. Find breadth.<br>
            <span class="math">54 = 2(16 + b) → 27 = 16 + b → b = 11 cm</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Area of circle = 78.55 cm². Find radius.<br>
            <span class="math">78.55 = πr² → r² = 78.55/π = 25 → r = 5 cm</span></span></div>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Finding the height of a triangle</div><div class="example-step"><span class="step-num">1</span><span>A triangle has area <span class="math">36 cm²</span> and base <span class="math">8 cm</span>. Find its height.</span></div><div class="example-step"><span class="step-num">2</span><span><span class="math">A = ½ × b × h</span> → <span class="math">36 = ½ × 8 × h</span></span></div><div class="example-step"><span class="step-num">3</span><span><span class="math">36 = 4h</span>, so <span class="math">h = 9 cm</span></span></div><div class="example-step"><span class="step-num">4</span><span>Check: <span class="math">½ × 8 × 9 = 36</span> ✓</span></div></div>
          <div class="example-box">
            <div class="example-box-title">✏️ A path around a circle</div>
            <div class="example-step"><span class="step-num">1</span><span>A round pond has radius 4 m. A path 2 m wide goes all the way around it. Find the area of the path. Use π = 3.142.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>The path makes the radius longer: <span class="math">4 + 2 = 6 m</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Pond and path together: <span class="math">3.142 × 6² = 113.112 m²</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Pond only: <span class="math">3.142 × 4² = 50.272 m²</span></span></div>
            <div class="example-step"><span class="step-num">5</span><span>Path only: <span class="math">113.112 − 50.272 = 62.84 m²</span></span></div>
          </div><div class="g8-sim" data-sim="1403"></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Treat area/perimeter formulas like equations with variables. Substitute what you know, then solve for the unknown using inverse operations.</span></div>
        `
      },
      questions: [
        { type: "input", text: "A rectangle has area 96 cm² and length 12 cm. Find the breadth.", answer: "8", topic: "Area" },
        { type: "mc", text: "A circle has area 50.27 cm². Find its radius (use π = 3.142).", options: ["4 cm", "5 cm", "6 cm", "8 cm"], answer: 0, topic: "Area" },
        { type: "input", text: "A triangle has area 45 cm² and base 10 cm. Find the perpendicular height.", answer: "9", topic: "Area" },
        { type: "mc", text: "A square has perimeter 36 cm. Find its area.", options: ["144 cm²", "9 cm²", "81 cm²", "36 cm²"], answer: 2, topic: "Area" },
        { type: "input", text: "A parallelogram has area 91 cm² and height 7 cm. Find the base.", answer: "13", topic: "Area" },
        { type: "input", text: "A trapezium has area 88 cm² and parallel sides of 10 cm and 12 cm. Find the perpendicular height.", answer: "8", topic: "Area" },
        { type: "input", text: "A circular garden has area 201.088 m² (use π = 3.142). A path of uniform width 1 m is built around it. Find the new combined area of the garden and path together, correct to 3 decimal places.", answer: "254.502", topic: "Area" },
      ]
    },
    {
      id: 1404,
      chapter: 14,
      name: "SI unit conversions",
      fullName: "Conversions using SI units",
      lesson: {
        heading: "Conversions using SI units",
        sub: "Chapter 14 · Topic 4",
        body: `
          <p>Area and perimeter use different unit scales. Converting correctly between them is essential for exam accuracy.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Length conversions</div>
            <p>
              <span class="math">1 km = 1 000 m = 100 000 cm = 1 000 000 mm</span><br>
              <span class="math">1 m = 100 cm = 1 000 mm</span><br>
              <span class="math">1 cm = 10 mm</span>
            </p>
          </div>
          <div class="def-box">
            <div class="def-box-title">📖 Area conversions (square units)</div>
            <p>
              <span class="math">1 m² = 10 000 cm²</span> (because 100 cm × 100 cm)<br>
              <span class="math">1 cm² = 100 mm²</span> (because 10 mm × 10 mm)<br>
              <span class="math">1 km² = 1 000 000 m²</span><br>
              <span class="math">1 hectare (ha) = 10 000 m²</span><br><br>
              <strong>Rule:</strong> to convert area, square the linear conversion factor.<br>
              e.g. 1 m = 100 cm → 1 m² = 100² cm² = 10 000 cm²
            </p>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Worked examples</div><div class="example-step"><span class="step-num">1</span><span><span class="math">2.5 m² = 2.5 × 10 000 = 25 000 cm²</span></span></div><div class="example-step"><span class="step-num">2</span><span><span class="math">45 000 cm² = 45 000 ÷ 10 000 = 4.5 m²</span></span></div><div class="example-step"><span class="step-num">3</span><span><span class="math">3 ha = 3 × 10 000 = 30 000 m²</span></span></div><div class="example-step"><span class="step-num">4</span><span><span class="math">350 mm² = 350 ÷ 100 = 3.5 cm²</span></span></div></div><div class="g8-sim" data-sim="1404"></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Area conversion factors are always the <em>square</em> of the length conversion. Students lose marks by using 100 instead of 10 000 when converting m² to cm².</span></div>
        `
      },
      questions: [
        { type: "input", text: "Convert 3.5 m² to cm².", answer: "35000", topic: "Conversions" },
        { type: "mc", text: "Convert 450 000 cm² to m².", options: ["0.45 m²", "4.5 m²", "45 m²", "450 m²"], answer: 2, topic: "Conversions" },
        { type: "input", text: "Convert 2.4 km to metres.", answer: "2400", topic: "Conversions" },
        { type: "mc", text: "A field measures 300 m × 200 m. Express its area in hectares.", options: ["60 ha", "600 ha", "0.6 ha", "6 ha"], answer: 3, topic: "Conversions" },
        { type: "input", text: "Convert 85 000 mm² to cm².", answer: "850", topic: "Conversions" },
        { type: "input", text: "A rectangular plot measures 0.05 km by 300 m. Convert both to metres and calculate the area of the plot in hectares.", answer: "1.5", topic: "Conversions" },
        { type: "input", text: "A rectangular tile has area 450 cm². If 200 identical tiles are needed to cover a floor exactly, calculate the floor's area in m².", answer: "9", topic: "Conversions" },
      ]
    },
    {
      id: 1405,
      chapter: 14,
      name: "Ch 14 Exam focus",
      fullName: "Examination focus exercise",
      lesson: {
        heading: "Chapter 14 — Examination focus",
        sub: "Chapter 14 · Review",
        body: `
          <p>Area and perimeter questions often involve composite shapes, unit conversions, and finding unknown dimensions from given areas or perimeters.</p>
          <div class="def-box">
            <div class="def-box-title">📋 Chapter 14 summary</div>
            <p>
              ✅ Perimeter = total boundary; area = surface enclosed<br>
              ✅ Height in area formulas = perpendicular height<br>
              ✅ Trapezium: A = ½(a+b)h; Circle: A = πr², C = 2πr<br>
              ✅ Composite shapes: break into known shapes, add/subtract areas<br>
              ✅ Area unit conversions: square the linear factor (m²=10 000 cm²)<br>
              ✅ Rearrange formula to find unknown dimensions
            </p>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>For composite shapes, shade or outline the region you're calculating — it prevents double-counting. Areas of cut-out regions are subtracted.</span></div>
        `
      },
      questions: [
        { type: "input", text: "A rectangle (10 × 8 cm) has a circle of radius 2 cm cut from its centre. Find the remaining area. (Use π = 3.142, give to 2 d.p.)", answer: "67.43", topic: "Mixed" },
        { type: "mc", text: "A trapezium has parallel sides 6 m and 10 m and height 4 m. Find its area.", options: ["32 m²", "48 m²", "24 m²", "64 m²"], answer: 0, topic: "Mixed" },
        { type: "input", text: "A rectangle has perimeter 60 cm and length 18 cm. Find its area.", answer: "216", topic: "Mixed" },
        { type: "mc", text: "Convert 2.75 m² to cm².", options: ["2 750 cm²", "27 500 cm²", "275 000 cm²", "275 cm²"], answer: 1, topic: "Mixed" },
        { type: "input", text: "A circle has circumference 62.84 cm. Find its area. (Use π = 3.142)", answer: "314.2", topic: "Mixed" },
        { type: "input", text: "A rectangular garden 15 m by 9 m has a square flower bed of side 3 m cut from one corner. Calculate the remaining area.", answer: "126", topic: "Mixed" },
        { type: "input", text: "A running track has two straight sections of 100 m each and two semicircular ends of radius 30 m. Calculate the total distance around the track. Use π = 3.142, give your answer to 2 d.p.", answer: "388.52", topic: "Mixed" },
      ]
    },
  ],
  workbook: {
    chapter: 14, chapterName: "Area and Perimeter",
    topics: [
      {
        name: "Perimeter of 2D shapes",
        questions: [
          { num: "1", text: "Calculate the perimeter of each shape:", parts: [
            { label: "a)", text: "Rectangle: l = 15 cm, b = 8 cm.", marks: 2 },
            { label: "b)", text: "Circle with r = 9 cm. (Use π = 3.142)", marks: 2 },
            { label: "c)", text: "Trapezium with parallel sides 7 cm and 13 cm, and slant sides each 10 cm.", marks: 2 },
            { label: "d)", text: "A square has perimeter 52 cm. Find its side length and area.", marks: 3 },
          ]},
        ]
      },
      {
        name: "Areas and unit conversions",
        questions: [
          { num: "2", text: "Calculate the area of each shape:", parts: [
            { label: "a)", text: "Circle with r = 9 cm.", marks: 2 },
            { label: "b)", text: "Trapezium with parallel sides 7 cm and 13 cm, height 8 cm.", marks: 3 },
            { label: "c)", text: "A circular lawn of radius 7 m has a 2 m wide path around it. Find the area of the path only.", marks: 5 },
          ]},
          { num: "3", text: "Convert:", parts: [
            { label: "a)", text: "4.2 m² to cm²", marks: 1 },
            { label: "b)", text: "85 000 mm² to m²", marks: 2 },
            { label: "c)", text: "A room is 6.4 m × 4.5 m. Find the floor area in m² and in cm².", marks: 3 },
          ]},
        ]
      },
    ]
  },
  answerKey: {
    chapter: 14, chapterName: "Chapter 14 — Area and Perimeter",
    topics: [
      {
        name: "Perimeter of 2D shapes",
        answers: [
          { num: "Q1a", ans: "P = 46 cm", note: "2(15+8)=46" },
          { num: "Q1b", ans: "C ≈ 56.56 cm", note: "2×3.142×9=56.556" },
          { num: "Q1c", ans: "P = 40 cm", note: "7+13+10+10=40" },
          { num: "Q1d", ans: "Side = 13 cm; Area = 169 cm²", note: "52÷4=13; 13²=169" },
        ]
      },
      {
        name: "Areas and unit conversions",
        answers: [
          { num: "Q2a", ans: "A ≈ 254.50 cm²", note: "3.142×81=254.502" },
          { num: "Q2b", ans: "A = 80 cm²", note: "½(7+13)×8=80" },
          { num: "Q2c", ans: "≈ 100.53 m²", note: "π(9²−7²)=π×32≈100.53" },
          { num: "Q3a", ans: "42 000 cm²", note: "4.2×10 000=42 000" },
          { num: "Q3b", ans: "0.085 m²", note: "85 000 ÷ 1 000 000 = 0.085 (1 m² = 1 000 000 mm²)" },
          { num: "Q3c", ans: "28.8 m² = 288 000 cm²", note: "6.4×4.5=28.8; ×10 000=288 000" },
        ]
      },
    ]
  }
});
