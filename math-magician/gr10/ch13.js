// Math Magician — Grade 10, Chapter 13
// Measurement

MathMagician.registerChapter(13, {
  topics: [
    {
      id: 1300,
      chapter: 13,
      name: "Area & surface area",
      fullName: "Area of polygons, surface area of prisms, cylinders, pyramids, cones, and spheres",
      lesson: {
        heading: "Area and surface area",
        sub: "Chapter 13 · Topic 1",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Area of 2D shapes</div>
            <p>
              <strong>Rectangle:</strong> A = l × w<br>
              <strong>Triangle:</strong> A = ½bh<br>
              <strong>Parallelogram:</strong> A = b × h<br>
              <strong>Trapezium:</strong> A = ½(a+b)×h<br>
              <strong>Circle:</strong> A = πr²
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Surface area (SA) of 3D shapes</div>
            <p>
              <strong>Right prism:</strong> SA = 2 × (area of base) + perimeter of base × height<br>
              <strong>Cylinder:</strong> SA = 2πr² + 2πrh<br>
              <strong>Cone:</strong> SA = πr² + πrl (where l = slant height = √(r²+h²))<br>
              <strong>Sphere:</strong> SA = 4πr²<br>
              <strong>Square pyramid:</strong> SA = base² + 4 × (½ × base × slant height)
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"solid","kind":"cuboid","w":160,"h":140,"bw":70,"hh":50,"ox":26,"oy":20,"cap":"prism"}'></div><div class="mf-fig" data-fig='{"t":"solid","kind":"triprism","w":160,"h":140,"bw":70,"hh":50,"ox":26,"oy":20,"cap":"triangular prism"}'></div><div class="mf-fig" data-fig='{"t":"solid","kind":"cylinder","w":150,"h":150,"cap":"cylinder"}'></div><div class="mf-fig" data-fig='{"t":"solid","kind":"cone","w":150,"h":150,"cap":"cone"}'></div><div class="mf-fig" data-fig='{"t":"solid","kind":"sphere","w":150,"h":150,"cap":"sphere"}'></div></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Cylinder SA</div>
            <p>Cylinder: r = 4 cm, h = 10 cm<br>
            SA = 2π(4)² + 2π(4)(10)<br>
            = 32π + 80π = 112π ≈ 351.86 cm²</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A triangular prism: the base is a right-angled triangle with short sides 3 cm and 4 cm, and the prism is 12 cm long</div><div class="mf-fig" data-fig='{"t":"solid","kind":"triprism","w":260,"h":170,"bw":88,"hh":66,"ox":76,"oy":34,"apex":0,"labels":{"l":"4 cm","b":"12 cm","h":"3 cm"}}'></div><div class="example-step"><span class="step-num">1</span><span>Find the third side of the triangle first: √(3² + 4²) = 5 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>The three side faces are the lateral surface area: perimeter × length = (3 + 4 + 5) × 12 = 144 cm².</span></div><div class="example-step"><span class="step-num">3</span><span>Add the two triangles for the total: 144 + 2 × (½ × 3 × 4) = 156 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Find the height from the surface area: a cylinder with r = 3 cm and SA = 84π cm²</div><div class="example-step"><span class="step-num">1</span><span>Substitute: 84π = 2π(3)² + 2π(3)h = 18π + 6πh.</span></div><div class="example-step"><span class="step-num">2</span><span>Divide every term by π: 84 = 18 + 6h, so 6h = 66.</span></div><div class="example-step"><span class="step-num">3</span><span>h = 11 cm.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>The distance around a circle (its circumference) is 2πr, and around a semicircle it is πr. For a combined shape, add only the edges on the outside.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Surface Area Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Select a 3D shape and enter its dimensions — get the full surface area calculation.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Shape</div>
                <select id="g10c13shape"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="cylinder">Cylinder</option>
                  <option value="cone">Cone</option>
                  <option value="sphere">Sphere</option>
                  <option value="rect_prism">Rectangular Prism</option>
                </select>
              </div>
              <div id="g10c13inputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <button id="g10c13Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g10c13Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function inp(id,label,val){return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div><input id="'+id+'" type="number" value="'+val+'" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';}
              function f(n){return n.toFixed(2);}
              function buildInputs(){
                const s=document.getElementById('g10c13shape').value;
                const c=document.getElementById('g10c13inputs');
                if(s==='cylinder') c.innerHTML=inp('g10c13r','Radius (r)','4')+inp('g10c13h','Height (h)','10');
                else if(s==='cone') c.innerHTML=inp('g10c13r','Radius (r)','3')+inp('g10c13h','Height (h)','4');
                else if(s==='sphere') c.innerHTML=inp('g10c13r','Radius (r)','5');
                else c.innerHTML=inp('g10c13l','Length (l)','6')+inp('g10c13w','Width (w)','4')+inp('g10c13h','Height (h)','3');
                ['g10c13r','g10c13h','g10c13l','g10c13w'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              }
              function val(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              function calc(){
                const s=document.getElementById('g10c13shape').value;
                const out=document.getElementById('g10c13Out');
                let SA,formula,working;
                if(s==='cylinder'){
                  const r=val('g10c13r'),h=val('g10c13h');
                  if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive values.</span>';return;}
                  SA=2*π*r*r+2*π*r*h;
                  formula='SA = 2πr² + 2πrh';
                  working='= 2π('+r+')² + 2π('+r+')('+h+') = '+f(2*π*r*r)+' + '+f(2*π*r*h);
                } else if(s==='cone'){
                  const r=val('g10c13r'),h=val('g10c13h');
                  if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive values.</span>';return;}
                  const l=Math.sqrt(r*r+h*h);
                  SA=π*r*r+π*r*l;
                  formula='SA = πr² + πrl (slant l = √(r²+h²))';
                  working='l = √('+r+'²+'+h+'²) = '+f(l)+'\\n= π('+r+')² + π('+r+')('+f(l)+') = '+f(π*r*r)+' + '+f(π*r*l);
                } else if(s==='sphere'){
                  const r=val('g10c13r');
                  if(isNaN(r)||r<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive radius.</span>';return;}
                  SA=4*π*r*r;
                  formula='SA = 4πr²';
                  working='= 4π('+r+')² = '+f(4*π*r*r);
                } else {
                  const l=val('g10c13l'),w=val('g10c13w'),h=val('g10c13h');
                  if([l,w,h].some(isNaN)||[l,w,h].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Enter positive values.</span>';return;}
                  SA=2*(l*w+l*h+w*h);
                  formula='SA = 2(lw + lh + wh)';
                  working='= 2('+l+'×'+w+' + '+l+'×'+h+' + '+w+'×'+h+') = 2('+f(l*w+l*h+w*h)+')';
                }
                let html='<span style="color:rgba(221,225,240,0.62);">Formula: </span><span style="color:#fcd34d;">'+formula+'</span><br>';
                working.split('\\n').forEach(line=>{ html+='<span style="color:rgba(221,225,240,0.62);">'+line+'</span><br>'; });
                html+='<span style="color:#6ee7b7;">SA = '+f(SA)+' units²</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c13shape').addEventListener('change',()=>{buildInputs();});
              document.getElementById('g10c13Btn').addEventListener('click',calc);
              buildInputs();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>For a cone, always calculate the <strong>slant height</strong> l = √(r² + h²) first — the SA formula uses l, not the vertical height h.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: Surface area of a 4 × 3 × 2 cm box and a cylinder with r = 2 cm, h = 5 cm</div><div class="example-step"><span class="step-num">1</span><span>Box: SA = 2(lb + lh + bh) = 2(12 + 8 + 6) = 52 cm².</span></div><div class="example-step"><span class="step-num">2</span><span>Cylinder: two circles 2πr² = 8π; curved side 2πrh = 20π.</span></div><div class="example-step"><span class="step-num">3</span><span>Total = 28π ≈ 88,0 cm².</span></div><div class="example-step"><span class="step-num">4</span><span>Area answers are in square units (cm²).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Surface area is in square units and volume in cubic units — include the correct unit.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A cone has base radius 3 cm and slant height 5 cm. Its curved surface area is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cone\",\"w\":220,\"h\":190,\"labels\":{\"r\":\"3 cm\",\"s\":\"5 cm\"}}'></div>",
          options: ["15π cm²", "9π cm²", "24π cm²", "45π cm²"],
          answer: 0,
          topic: "Area & surface area"
        },
        {
          type: "input",
          text: "A rectangle has l = 8 cm and w = 5 cm. Find its area.",
          answer: "40",
          topic: "Area & surface area"
        },
        {
          type: "mc",
          text: "Total surface area of a sphere with r = 6 cm:",
          options: ["36π cm²", "72π cm²", "144π cm²", "288π cm²"],
          answer: 2,
          topic: "Area & surface area"
        },
        {
          type: "mc",
          text: "A right prism has a right-angled triangular base with legs 6 cm and 4 cm, and height 10 cm. Its lateral surface area is closest to:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"triprism\",\"w\":250,\"h\":170,\"bw\":96,\"hh\":64,\"ox\":70,\"oy\":34,\"apex\":0,\"labels\":{\"l\":\"6 cm\",\"b\":\"10 cm\",\"h\":\"4 cm\"}}'></div>",
          options: ["172 cm²", "200 cm²", "240 cm²", "150 cm²"],
          answer: 0,
          topic: "Area & surface area"
        },
        {
          type: "input",
          text: "Cylinder r = 3 cm, h = 7 cm. Find the curved surface area in terms of π.",
          answer: "42π",
          topic: "Area & surface area"
        },
        {
          type: "input",
          text: "A cylinder has total surface area 220π cm² and radius 5 cm. Find its height.",
          answer: "17",
          topic: "Area & surface area"
        },
        {
          type: "input",
          text: "A trapezium-shaped garden has parallel sides 8 m and 14 m, and height 6 m. A circular fountain of radius 2 m is built inside it. Find the remaining area of the garden, correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":170,\"pts\":{\"A\":[0,0],\"B\":[14,0],\"C\":[11,6],\"D\":[3,6],\"M\":[7,3],\"R\":[9,3],\"P\":[3,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"14 m\"],[\"B\",\"C\"],[\"C\",\"D\",\"ln\",null,\"8 m\"],[\"D\",\"A\"],[\"D\",\"P\",\"mu dash\"],[\"M\",\"R\",\"ac\"]],\"circ\":[[\"M\",2]],\"ra\":[[\"B\",\"P\",\"D\"]],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"M\",\"R\",\"P\"],\"txt\":[[3.4,1.6,\"6 m\",\"len\",\"start\"],[8,3.3,\"2 m\",\"ac\"]]}'></div>",
          answer: "53.43",
          altAnswers: ["53,43"],
          topic: "Area & surface area"
        }
      ]
    },
    {
      id: 1301,
      chapter: 13,
      name: "Volume & scale factor",
      fullName: "Volume of 3D shapes and the effect of a scale factor",
      lesson: {
        heading: "Volume and the effect of a scale factor",
        sub: "Chapter 13 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Volume of 3D shapes</div>
            <p>
              <strong>Right prism/cylinder:</strong> V = area of base × height<br>
              → Cylinder: V = πr²h<br>
              <strong>Pyramid:</strong> V = ⅓ × base area × height<br>
              <strong>Cone:</strong> V = ⅓πr²h<br>
              <strong>Sphere:</strong> V = (4/3)πr³
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Effect of multiplying a dimension by k</div>
            <p>
              If all dimensions are multiplied by k:<br>
              • <strong>Length</strong> scales by k<br>
              • <strong>Area / Surface area</strong> scales by k²<br>
              • <strong>Volume</strong> scales by k³<br><br>
              This applies only when ALL dimensions are scaled by the same factor.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Scale factor</div>
            <p>A box has volume 24 cm³. All dimensions are doubled (k=2).<br>
            New volume = 24 × 2³ = 24 × 8 = 192 cm³<br><br>
            A sphere with r = 3 cm is enlarged to r = 6 cm (k=2).<br>
            SA increases by factor 4 (2²); Volume by factor 8 (2³).</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Find the radius from the volume: a cone with V = 48π cm³ and h = 9 cm</div><div class="example-step"><span class="step-num">1</span><span>48π = ⅓πr² × 9 = 3πr².</span></div><div class="example-step"><span class="step-num">2</span><span>Divide by 3π: r² = 16, so r = 4 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: From volume back to length, and real areas from a model</div><div class="example-step"><span class="step-num">1</span><span>Lengths in the ratio k give areas in the ratio k² and volumes in the ratio k³.</span></div><div class="example-step"><span class="step-num">2</span><span>Two similar solids have volumes 8 cm³ and 343 cm³. Take cube roots: the lengths are in the ratio 2 : 7.</span></div><div class="example-step"><span class="step-num">3</span><span>A model has a scale of 1 : 50 and a wall of 800 cm². The real wall is 800 × 50² = 2 000 000 cm².</span></div><div class="example-step"><span class="step-num">4</span><span>1 m² = 100 cm × 100 cm = 10 000 cm², so the wall is 200 m². In the same way, 1 m³ = 1 000 000 cm³.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>If only the radius of a cylinder or cone is tripled, the volume becomes 3² = 9 times as big, because r is squared in the formula. If only the height is tripled, the volume becomes 3 times as big.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Volume &amp; Scale Factor Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Select a shape, enter dimensions and a scale factor — compare original and scaled volumes.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Shape</div>
                <select id="g10c13t2shape" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="cylinder">Cylinder</option>
                  <option value="cone">Cone</option>
                  <option value="sphere">Sphere</option>
                  <option value="rect_prism">Rect. Prism</option>
                  <option value="pyramid">Sq. Pyramid</option>
                </select>
              </div>
              <div id="g10c13t2inputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Scale factor k</div><input id="g10c13t2k" type="number" value="2" step="0.5" min="0.1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c13t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g10c13t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function inp(id,label,val){return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div><input id="'+id+'" type="number" value="'+val+'" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';}
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function build(){
                const s=document.getElementById('g10c13t2shape').value;
                const c=document.getElementById('g10c13t2inputs');
                if(s==='cylinder') c.innerHTML=inp('g10c13t2r','Radius','4')+inp('g10c13t2h','Height','10');
                else if(s==='cone') c.innerHTML=inp('g10c13t2r','Radius','3')+inp('g10c13t2h','Height','4');
                else if(s==='sphere') c.innerHTML=inp('g10c13t2r','Radius','5');
                else if(s==='rect_prism') c.innerHTML=inp('g10c13t2l','Length','6')+inp('g10c13t2w','Width','4')+inp('g10c13t2h','Height','3');
                else c.innerHTML=inp('g10c13t2b','Base side','5')+inp('g10c13t2h','Height','8');
                ['g10c13t2r','g10c13t2h','g10c13t2l','g10c13t2w','g10c13t2b','g10c13t2k'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              }
              function gv(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              function calc(){
                const s=document.getElementById('g10c13t2shape').value;
                const k=gv('g10c13t2k');
                const out=document.getElementById('g10c13t2Out');
                if(isNaN(k)||k<=0){out.innerHTML='<span style="color:#fca5a5;">Enter a positive scale factor.</span>';return;}
                let V,label;
                if(s==='cylinder'){const r=gv('g10c13t2r'),h=gv('g10c13t2h');if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Positive values required.</span>';return;}V=π*r*r*h;label='π×'+r+'²×'+h;}
                else if(s==='cone'){const r=gv('g10c13t2r'),h=gv('g10c13t2h');if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Positive values required.</span>';return;}V=π*r*r*h/3;label='⅓π×'+r+'²×'+h;}
                else if(s==='sphere'){const r=gv('g10c13t2r');if(isNaN(r)||r<=0){out.innerHTML='<span style="color:#fca5a5;">Positive radius required.</span>';return;}V=4/3*π*r*r*r;label='(4/3)π×'+r+'³';}
                else if(s==='rect_prism'){const l=gv('g10c13t2l'),w=gv('g10c13t2w'),h=gv('g10c13t2h');if([l,w,h].some(isNaN)||[l,w,h].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Positive values required.</span>';return;}V=l*w*h;label=l+'×'+w+'×'+h;}
                else{const b=gv('g10c13t2b'),h=gv('g10c13t2h');if(isNaN(b)||isNaN(h)||b<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Positive values required.</span>';return;}V=b*b*h/3;label='⅓×'+b+'²×'+h;}
                const Vnew=V*k*k*k;
                let html='<span style="color:rgba(221,225,240,0.62);">Original V = '+label+' = </span><span style="color:#fcd34d;">'+f(V)+' units³</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Scale factor k = '+k+' → Volume scales by k³ = '+f(k*k*k)+'</span><br>';
                html+='<span style="color:#6ee7b7;">New volume = '+f(V)+' × '+f(k*k*k)+' = '+f(Vnew)+' units³</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">SA scales by k² = '+f(k*k)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c13t2shape').addEventListener('change',()=>{build();});
              document.getElementById('g10c13t2Btn').addEventListener('click',calc);
              build();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Scale factor k affects: length → ×k, area/SA → ×k², volume → ×k³. Doubling all dimensions increases volume by 8, not 2.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: A rectangular prism measures 5 × 4 × 3 cm</div><div class="example-step"><span class="step-num">1</span><span>V = 5 × 4 × 3 = 60 cm³.</span></div><div class="example-step"><span class="step-num">2</span><span>All three dimensions doubled: V × 2³ = 480 cm³.</span></div><div class="example-step"><span class="step-num">3</span><span>Only the height doubled: V × 2 = 120 cm³.</span></div><div class="example-step"><span class="step-num">4</span><span>All dimensions doubled multiplies the surface area by 2² = 4.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Doubling the dimensions does not double the volume — it multiplies it by 8.</span></div>
        `
      },
      questions: [
        {
          type: "input",
          text: "Sphere with r = 3 cm. Find volume in terms of π.",
          answer: "36π",
          topic: "Volume & scale factor"
        },
        {
          type: "mc",
          text: "A cylinder has r = 2 and h = 5. If r is doubled only, the new volume is:",
          options: ["4 times the original", "2 times", "8 times", "Same"],
          answer: 0,
          topic: "Volume & scale factor"
        },
        {
          type: "mc",
          text: "All dimensions of a shape are tripled. By what factor does the surface area increase?",
          options: ["3", "6", "9", "27"],
          answer: 2,
          topic: "Volume & scale factor"
        },
        {
          type: "mc",
          text: "A cone has V = 120 cm³. If all dimensions are halved, the new volume is:",
          options: ["60 cm³", "30 cm³", "15 cm³", "90 cm³"],
          answer: 2,
          topic: "Volume & scale factor"
        },
        {
          type: "input",
          text: "A rectangular box is 7×3×4 cm. Find its volume.",
          answer: "84",
          topic: "Volume & scale factor"
        },
        {
          type: "input",
          text: "A cone has volume 100π cm³ and height 12 cm. Find its radius.",
          answer: "5",
          topic: "Volume & scale factor"
        },
        {
          type: "input",
          text: "Two similar solids have volumes 27 cm³ and 125 cm³. Find the ratio of their corresponding lengths, in simplest form (smaller : larger).",
          answer: "3:5",
          altAnswers: ["3/5"],
          topic: "Volume & scale factor"
        },
        { type: "input", text: "A model car is built to a scale of 1 : 20. Painting the model takes enough paint to cover 600 cm². How many square metres must be painted on the real car?", answer: "24", topic: "Volume & scale factor" }
      ]
    },
    {
      id: 1302,
      chapter: 13,
      name: "Composite solids",
      fullName: "Volume and surface area of composite (combined) solid figures",
      lesson: {
        heading: "Composite solids",
        sub: "Chapter 13 · Topic 3",
        body: `
          <p>A <strong>composite solid</strong> is made by joining two or more basic solids together (e.g. a cone on top of a cylinder, or a hemisphere on top of a cone).</p>

          <div class="def-box">
            <div class="def-box-title">📖 Strategy for composite solids</div>
            <p>
              <strong>Volume:</strong> simply ADD the volumes of the separate parts.<br>
              <strong>Surface area:</strong> you must be careful — do NOT add the full surface areas of each part. Any face where two solids join is <em>internal</em> and must be EXCLUDED from the total surface area (it is not an outer surface).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Cylinder + hemisphere + cone</div>
            <p>A solid has a cylinder (r=2, h=10), a hemisphere on one end (r=2), and a cone on the other end (r=2, height 2, so slant l=√(2²+2²)=√8).<br><br>
            <strong>Volume</strong> = cylinder + hemisphere + cone<br>
            = πr²h + ⅔πr³ + ⅓πr²h_cone<br>
            = π(2)²(10) + ⅔π(2)³ + ⅓π(2)²(2)<br>
            = 40π + 16π/3 + 8π/3 = 40π + 8π = 48π ≈ 150.80 cm³<br><br>
            <strong>Surface area</strong> = curved cylinder + curved hemisphere + curved cone (flat circular ends are internal, excluded)<br>
            = 2πrh + 2πr² + πrl<br>
            = 2π(2)(10) + 2π(2)² + π(2)(√8) ≈ 125.66 + 25.13 + 17.77 ≈ 168.56 cm²</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":320,"h":120,"view":[-2.6,-2.8,12.6,2.8],"pts":{"a":[0,2],"b":[10,2],"c":[10,-2],"d":[0,-2],"e":[12,0],"o":[0,0],"r":[0,2]},"nolab":["a","b","c","d","e","o","r"],"seg":[["a","b"],["d","c","ln",null,"10"],["b","e"],["e","c"],["a","d","mu dash"],["b","c","mu dash"],["o","r","or",null,"r = 2"],[[10,0],"e","mu",null,"2"]],"arc":[["o",2,90,270,"ln"]],"cap":"Side view: hemisphere + cylinder + cone"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 Common trap</div>
            <p>Never include the flat circular face(s) where two solids are joined in the surface area — only the OUTER, visible surfaces count.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A ball sinks in water: the glass is a cylinder with r = 4 cm and the ball has r = 3 cm</div><div class="mf-fig" data-fig='{"t":"geo","w":200,"h":190,"pts":{"P":[0,0],"Q":[8,0],"R":[8,10],"S":[0,10]},"nolab":["P","Q","R","S"],"poly":[[[0,0],[8,0],[8,8],[0,8],"fl"]],"seg":[["P","Q"],["Q","R"],["S","P"],[[0,8],[8,8],"ac"],[[0,5.75],[8,5.75],"mu dash"]],"circ":[[[4,3],3]],"txt":[[9.7,6.6,"x","ac"]],"view":[-1,-0.5,11,10.5]}'></div><div class="example-step"><span class="step-num">1</span><span>The water rises by the volume of the ball: V = 4/3 × π × 3³ = 36π cm³.</span></div><div class="example-step"><span class="step-num">2</span><span>The extra water is a cylinder with r = 4 cm and height x: π × 4² × x = 16πx.</span></div><div class="example-step"><span class="step-num">3</span><span>16πx = 36π, so x = 2,25 cm.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Composite Solid Calculator — Cylinder with Cone/Hemisphere Cap</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Build a cylinder with an optional cone or hemisphere on top — get the combined volume and surface area.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Radius r</div><input id="g10c13cr" type="number" value="2" min="0.1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Cylinder height</div><input id="g10c13ch" type="number" value="10" min="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Top cap</div>
                <select id="g10c13cap" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="none">None (plain cylinder)</option>
                  <option value="cone">Cone</option>
                  <option value="hemisphere">Hemisphere</option>
                </select>
              </div>
              <div id="g10c13capH" style="display:none;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Cone height</div><input id="g10c13coneh" type="number" value="2" min="0.1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:monospace;text-align:center;"></div>
              <button id="g10c13cBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g10c13cOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function f(n){return n.toFixed(2);}
              function toggleConeH(){document.getElementById('g10c13capH').style.display=document.getElementById('g10c13cap').value==='cone'?'':'none';}
              function run(){
                const r=parseFloat(document.getElementById('g10c13cr').value);
                const h=parseFloat(document.getElementById('g10c13ch').value);
                const cap=document.getElementById('g10c13cap').value;
                const out=document.getElementById('g10c13cOut');
                if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive radius and height.</span>';return;}
                let V=π*r*r*h;
                let SA=2*π*r*h+π*r*r; // curved cylinder + ONE flat base (bottom); top face replaced or open
                let detail='<span style="color:rgba(221,225,240,0.62);">Cylinder: V = πr²h = '+f(π*r*r*h)+' cm³; curved SA = 2πrh = '+f(2*π*r*h)+' cm²; base SA = πr² = '+f(π*r*r)+' cm²</span><br>';
                if(cap==='cone'){
                  const ch=parseFloat(document.getElementById('g10c13coneh').value);
                  if(isNaN(ch)||ch<=0){out.innerHTML='<span style="color:#fca5a5;">Enter a positive cone height.</span>';return;}
                  const Vcone=π*r*r*ch/3;
                  const l=Math.sqrt(r*r+ch*ch);
                  const SAcone=π*r*l;
                  V+=Vcone;
                  SA+=SAcone; // top circular face is internal, excluded
                  detail+='<span style="color:rgba(221,225,240,0.62);">Cone cap: V = ⅓πr²h = '+f(Vcone)+' cm³; slant l = √(r²+h²) = '+f(l)+'; curved SA = πrl = '+f(SAcone)+' cm² (flat join excluded)</span><br>';
                } else if(cap==='hemisphere'){
                  const Vhemi=(2/3)*π*r*r*r;
                  const SAhemi=2*π*r*r;
                  V+=Vhemi;
                  SA+=SAhemi; // flat circle of hemisphere is internal, excluded
                  detail+='<span style="color:rgba(221,225,240,0.62);">Hemisphere cap: V = ⅔πr³ = '+f(Vhemi)+' cm³; curved SA = 2πr² = '+f(SAhemi)+' cm² (flat join excluded)</span><br>';
                } else {
                  SA+=π*r*r; // plain cylinder: include the top face too
                  detail+='<span style="color:rgba(221,225,240,0.62);">No cap: top flat face included = πr² = '+f(π*r*r)+' cm²</span><br>';
                }
                let html=detail;
                html+='<span style="color:#6ee7b7;">Total volume = '+f(V)+' cm³</span><br>';
                html+='<span style="color:#6ee7b7;">Total surface area = '+f(SA)+' cm²</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c13cap').addEventListener('change',()=>{toggleConeH();run();});
              document.getElementById('g10c13cBtn').addEventListener('click',run);
              ['g10c13cr','g10c13ch','g10c13coneh'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              toggleConeH();
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Before calculating, sketch the composite solid and shade the faces that are actually on the OUTSIDE — this prevents the common mistake of double-counting or including internal joins.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A composite solid is a cylinder (r=3, h=8) with a hemisphere (r=3) on top. Its total volume is closest to:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"dome\":true,\"w\":230,\"h\":220,\"labels\":{\"r\":\"3 cm\",\"h\":\"8 cm\"}}'></div>",
          options: ["282.7 cm³", "226.2 cm³", "339.3 cm³", "254.5 cm³"],
          answer: 0,
          topic: "Composite solids"
        },
        {
          type: "mc",
          text: "When finding the surface area of a composite solid formed by joining two shapes, you must:",
          options: ["Add both full surface areas", "Exclude the internal joined face(s) from the total", "Only calculate the volume, not surface area", "Double the smaller shape's surface area"],
          answer: 1,
          topic: "Composite solids"
        },
        {
          type: "input",
          text: "A cone (r=3, h=4) sits on a cylinder (r=3, h=6). Find the total volume in terms of π.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"tip\":true,\"w\":230,\"h\":220,\"labels\":{\"r\":\"3\",\"h\":\"6\",\"k\":\"4\"}}'></div>",
          answer: "66π",
          topic: "Composite solids"
        },
        {
          type: "mc",
          text: "A composite solid = cube (side 4 cm) with a square pyramid (base 4×4, height 3 cm) on top. Total volume is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cuboid\",\"w\":220,\"h\":220,\"bw\":92,\"hh\":84,\"ox\":40,\"oy\":26,\"roof\":66,\"labels\":{\"l\":\"4 cm\",\"h\":\"4 cm\",\"k\":\"3 cm\"}}'></div>",
          options: ["80 cm³", "64 cm³", "16 cm³", "112 cm³"],
          answer: 0,
          topic: "Composite solids"
        },
        {
          type: "mc",
          text: "For a cylinder capped with a hemisphere, which face is excluded from the total surface area calculation?",
          options: ["The curved cylinder surface", "The bottom circular base", "The flat circle where the hemisphere meets the cylinder", "The curved hemisphere surface"],
          answer: 2,
          topic: "Composite solids"
        },
        {
          type: "input",
          text: "A composite solid is a cylinder (r=4, h=9) with a cone (r=4, height=3) on top. Find the total volume in terms of π.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"tip\":true,\"w\":230,\"h\":230,\"labels\":{\"r\":\"4\",\"h\":\"9\",\"k\":\"3\"}}'></div>",
          answer: "160π",
          topic: "Composite solids"
        },
        {
          type: "input",
          text: "A composite solid is a cylinder (r=3, h=10) with a hemisphere (r=3) on top. Find the total surface area (curved cylinder + flat bottom base + curved hemisphere, excluding the internal join), correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"dome\":true,\"w\":230,\"h\":230,\"labels\":{\"r\":\"3\",\"h\":\"10\"}}'></div>",
          answer: "273.32",
          altAnswers: ["273,32"],
          topic: "Composite solids"
        },
        { type: "input", text: "A cylindrical glass with a radius of 3 cm holds water. A solid metal ball with a radius of 1,5 cm is dropped in and sinks. By how many centimetres does the water level rise?", answer: "0.5", altAnswers: ["0,5","0.50","0,50","1/2"], topic: "Composite solids" }
      ]
    },
    {
      id: 1303,
      chapter: 13,
      name: "Pyramids and cones in depth",
      fullName: "Detailed volume and surface area problems involving right pyramids and cones",
      lesson: {
        heading: "Pyramids and cones in depth",
        sub: "Chapter 13 · Topic 4",
        body: `
          <p>CAPS specifies that pyramid bases in Grade 10 are either an <strong>equilateral triangle</strong> or a <strong>square</strong> — this section works through both cases carefully.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Square-based pyramid</div>
            <p>
              <strong>Volume:</strong> V = ⅓ × base² × height (perpendicular height)<br>
              <strong>Surface area:</strong> SA = base² + 4 × (½ × base × slant height)<br>
              Slant height (of a triangular face) is found using Pythagoras: <span class="math">l_face² = h² + (base/2)²</span> if h is the perpendicular height from the centre of the base.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"solid","kind":"pyramid","bw":110,"hh":90,"labels":{"l":"6 cm","h":"4 cm"},"w":240,"h":200,"cap":"Height 4 cm, half the base 3 cm: slant height 5 cm"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Triangular-based pyramid (equilateral triangle base)</div>
            <p>
              <strong>Base area</strong> (equilateral triangle, side a): <span class="math">A = (√3/4)a²</span><br>
              <strong>Volume:</strong> V = ⅓ × base area × height
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Cone recap</div>
            <p>
              <strong>Volume:</strong> V = ⅓πr²h<br>
              <strong>Slant height:</strong> l = √(r² + h²)<br>
              <strong>Total surface area:</strong> SA = πr² + πrl
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"solid","kind":"cone","labels":{"r":"r","h":"h","s":"l"},"w":200,"h":190,"cap":"l² = r² + h²"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Square pyramid</div>
            <p>Square pyramid: base = 6 cm, perpendicular height = 4 cm.<br>
            Slant height of a face: <span class="math">l = √(4² + 3²) = √25 = 5 cm</span> (using half the base = 3)<br>
            Volume = ⅓(6²)(4) = ⅓(144) = 48 cm³<br>
            SA = 6² + 4(½×6×5) = 36 + 60 = 96 cm²</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A triangular pyramid: equilateral base with side 10 cm and height 12 cm</div><div class="example-step"><span class="step-num">1</span><span>Base area = (√3/4) × 10² = 25√3 = 43,30 cm².</span></div><div class="example-step"><span class="step-num">2</span><span>V = ⅓ × 25√3 × 12 = 100√3 = 173,21 cm³.</span></div><div class="example-step"><span class="step-num">3</span><span>Round only at the end.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Work back to a height, and melt one solid to make others</div><div class="example-step"><span class="step-num">1</span><span>A cone has V = 84π cm³ and r = 6 cm: 84π = ⅓π × 36 × h = 12πh, so h = 7 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>A metal cylinder (r = 6 cm, h = 10 cm) is melted to make cones (r = 3 cm, h = 4 cm). The volume of the metal stays the same.</span></div><div class="example-step"><span class="step-num">3</span><span>Cylinder: π × 36 × 10 = 360π. One cone: ⅓π × 9 × 4 = 12π.</span></div><div class="example-step"><span class="step-num">4</span><span>Number of cones = 360π ÷ 12π = 30. If the answer is not whole, round down.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Square Pyramid Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter the base side and the perpendicular height — get the slant height, volume, and total surface area.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Base side</div><input id="g10c13pb" type="number" value="6" min="0.1" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Perp. height</div><input id="g10c13ph" type="number" value="4" min="0.1" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c13pBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g10c13pOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(2);}
              function run(){
                const b=parseFloat(document.getElementById('g10c13pb').value);
                const h=parseFloat(document.getElementById('g10c13ph').value);
                const out=document.getElementById('g10c13pOut');
                if(isNaN(b)||isNaN(h)||b<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive values.</span>';return;}
                const l=Math.sqrt(h*h+(b/2)*(b/2));
                const V=(b*b*h)/3;
                const SA=b*b+4*(0.5*b*l);
                let html='<span style="color:rgba(221,225,240,0.62);">Slant height l = √(h² + (b/2)²) = √('+h+'² + '+(b/2)+'²) = </span><span style="color:#fcd34d;">'+f(l)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Volume = ⅓b²h = ⅓('+b+'²)('+h+') = </span><span style="color:#6ee7b7;">'+f(V)+' units³</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">SA = b² + 4(½bl) = '+b+'² + 4(½×'+b+'×'+f(l)+') = </span><span style="color:#6ee7b7;">'+f(SA)+' units²</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c13pBtn').addEventListener('click',run);
              ['g10c13pb','g10c13ph'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Don't confuse the pyramid's perpendicular height (used in the volume formula) with the slant height of a triangular face (used in the surface area formula) — they are different lengths found using different right triangles.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: A square pyramid has base 16 cm and perpendicular height 6 cm</div><div class="example-step"><span class="step-num">1</span><span>Slant height of a face: √(6² + 8²) = 10 cm (8 is half the base).</span></div><div class="example-step"><span class="step-num">2</span><span>SA = base + 4 triangles = 256 + 4 × ½ × 16 × 10 = 256 + 320 = 576 cm².</span></div><div class="example-step"><span class="step-num">3</span><span>V = ⅓ × base area × height = ⅓ × 256 × 6 = 512 cm³.</span></div><div class="example-step"><span class="step-num">4</span><span>A prism with the same base and height would have three times this volume.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Use the slant height for the surface area of the faces and the perpendicular height for the volume.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A square pyramid has base 8 cm and perpendicular height 3 cm. Its volume is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"pyramid\",\"w\":250,\"h\":180,\"bw\":124,\"hh\":76,\"hy\":0.72,\"labels\":{\"l\":\"8 cm\",\"h\":\"3 cm\"}}'></div>",
          options: ["64 cm³", "192 cm³", "24 cm³", "96 cm³"],
          answer: 0,
          topic: "Pyramids and cones in depth"
        },
        {
          type: "input",
          text: "A square pyramid has base 10 cm and perpendicular height 12 cm. Find the slant height of a triangular face.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"pyramid\",\"w\":240,\"h\":200,\"bw\":110,\"hh\":110,\"hy\":0.7,\"slant\":\"?\",\"labels\":{\"l\":\"10 cm\",\"h\":\"12 cm\"}}'></div>",
          answer: "13",
          topic: "Pyramids and cones in depth"
        },
        {
          type: "mc",
          text: "A cone has radius 5 cm and height 12 cm. Its total surface area (in terms of π) is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cone\",\"w\":220,\"h\":200,\"hy\":0.72,\"labels\":{\"r\":\"5 cm\",\"h\":\"12 cm\"}}'></div>",
          options: ["90π cm²", "60π cm²", "25π cm²", "156π cm²"],
          answer: 0,
          topic: "Pyramids and cones in depth"
        },
        {
          type: "mc",
          text: "The area of an equilateral triangle with side 6 cm is:",
          options: ["9√3 cm²", "18 cm²", "36 cm²", "6√3 cm²"],
          answer: 0,
          topic: "Pyramids and cones in depth"
        },
        {
          type: "input",
          text: "A square pyramid has base 8 cm and total surface area 144 cm². Given the base area is 64 cm², find the total lateral (triangular faces) area.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"pyramid\",\"w\":240,\"h\":180,\"bw\":110,\"hh\":80,\"labels\":{\"l\":\"8 cm\"}}'></div>",
          answer: "80",
          topic: "Pyramids and cones in depth"
        },
        {
          type: "input",
          text: "A triangular pyramid has an equilateral triangle base with side 8 cm, and perpendicular height 10 cm. Find its volume, correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":220,\"pts\":{\"A\":[0,0],\"B\":[6,-1.4],\"C\":[8,1.4],\"T\":[4.67,8],\"G\":[4.67,0]},\"seg\":[[\"A\",\"B\",\"ln\",null,\"8 cm\"],[\"B\",\"C\"],[\"A\",\"C\",\"mu dash\"],[\"A\",\"T\"],[\"B\",\"T\"],[\"C\",\"T\"],[\"T\",\"G\",\"ac dash\"]],\"nolab\":[\"A\",\"B\",\"C\",\"T\",\"G\"],\"txt\":[[4.4,2.8,\"10 cm\",\"ac\",\"end\"]]}'></div>",
          answer: "92.38",
          altAnswers: ["92,38"],
          topic: "Pyramids and cones in depth"
        },
        {
          type: "input",
          text: "A cone has volume 150π cm³ and radius 5 cm. Find its height.",
          answer: "18",
          topic: "Pyramids and cones in depth"
        },
        { type: "input", text: "A solid metal cone with radius 6 cm and height 8 cm is melted down and recast into solid spheres of radius 2 cm. How many complete spheres can be made?", answer: "9", topic: "Pyramids and cones in depth" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 13 Workbook — Measurement",
    questions: [
      {
        number: 1,
        text: "A composite shape consists of a rectangle 10 cm × 6 cm with a semicircle attached to one short end.",
        parts: [
          { label: "a", text: "Calculate the area of the composite shape (to 2 decimal places).", marks: 4 },
          { label: "b", text: "Calculate the perimeter.", marks: 4 }
        ]
      },
      {
        number: 2,
        text: "A cone has base diameter 12 cm and height 8 cm.",
        parts: [
          { label: "a", text: "Calculate the slant height l.", marks: 2 },
          { label: "b", text: "Calculate the total surface area (in terms of π, then to 2 d.p.).", marks: 4 },
          { label: "c", text: "Calculate the volume (in terms of π).", marks: 3 }
        ]
      },
      {
        number: 3,
        text: "A model of a building has a rectangular prism base (6×4×3 cm) with a rectangular pyramid on top (base 6×4 cm, height 2 cm).",
        parts: [
          { label: "a", text: "Calculate the total volume of the model.", marks: 4 },
          { label: "b", text: "The actual building is 50 times larger in each dimension. What is its actual volume?", marks: 2 }
        ]
      },
      { number: 4, text: "<strong>Exam-style question</strong> — A closed cylinder has a radius of 7 cm and a height of 20 cm. Give answers correct to two decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"w\":250,\"h\":190,\"labels\":{\"r\":\"7 cm\",\"h\":\"20 cm\"}}'></div>", parts: [{ label: "a", text: "Calculate the volume of the cylinder.", marks: 2 }, { label: "b", text: "Calculate the total surface area of the cylinder.", marks: 3 }, { label: "c", text: "A cone has the same base and height as the cylinder. Calculate its volume, and state how it compares with the volume of the cylinder.", marks: 2 }, { label: "d", text: "Calculate the slant height of the cone and its curved surface area.", marks: 3 }, { label: "e", text: "If the radius and height of the cylinder are both tripled, by what factor does its volume change?", marks: 2 }, { label: "f", text: "Calculate the volume of a sphere with a radius of 6 cm.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "Rectangle: 10×6=60; semicircle: ½π(3)²=4.5π≈14.14; Total≈74.14 cm²",
        b: "2 long sides + 1 short side + semicircle circumference: 2(10)+6+π(3)=26+3π≈35.42 cm"
      },
      2: {
        a: "l = √(6²+8²) = √100 = 10 cm",
        b: "SA = π(6²) + π(6)(10) = 36π + 60π = 96π ≈ 301.59 cm²",
        c: "V = ⅓π(6²)(8) = 96π cm³"
      },
      3: {
        a: "Prism: 6×4×3=72; Pyramid: ⅓×24×2=16; Total=88 cm³",
        b: "Scale factor=50; Volume scales by 50³=125000; Actual=88×125000=11 000 000 cm³=11 m³"
      },
      4: { a: "V = πr²h = π(7)²(20) = 3 078,76 cm³", b: "SA = 2πr² + 2πrh = 98π + 280π = 378π = 1 187,52 cm²", c: "V = ⅓πr²h = 1 026,25 cm³, one third of the cylinder’s volume", d: "s = √(7² + 20²) = √449 = 21,19 cm; curved area = πrs = π(7)(21,19) = 465,98 cm²", e: "3³ = 27 times larger", f: "V = (4/3)π(6)³ = 288π = 904,78 cm³" }
    }
  }
});
