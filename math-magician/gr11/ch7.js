// Math Magician — Grade 11, Chapter 7
// Measurement (advanced)

MathMagician.registerChapter(7, {
  topics: [
    {
      id: 700,
      chapter: 7,
      name: "Surface area of complex solids",
      fullName: "Surface area of pyramids, cones, spheres, and combinations",
      lesson: {
        heading: "Surface area of complex solids",
        sub: "Chapter 7 · Topic 1",
        body: `
          <p>Grade 11 Measurement revisits 3D shapes with greater rigour and introduces combination solids.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Surface area formulae (recap)</div>
            <p>
              <strong>Right prism:</strong> SA = 2 × base area + lateral area<br>
              <strong>Cylinder:</strong> SA = 2πr² + 2πrh<br>
              <strong>Cone:</strong> SA = πr² + πrl, where l = slant height = √(r² + h²)<br>
              <strong>Sphere:</strong> SA = 4πr²<br>
              <strong>Square pyramid:</strong> SA = b² + 4(½ × b × l)
            </p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Example: Combination solid</div>
            <div class="mf-fig" data-fig='{"t":"geo","w":200,"h":220,"view":[-5.5,-0.8,5.5,15],"pts":{"a":[-4,0],"b":[4,0],"c":[4,10],"d":[-4,10],"o":[0,10]},"nolab":["a","b","c","d","o"],"seg":[["a","b","ln",null,"r = 4"],["b","c","ln",null,"10"],["d","a"],["d","c","mu dash"]],"arc":[["o",4,0,180,"ln"]]}'></div>
            <div class="example-step"><span class="step-num">1</span><span>A cylinder (r = 4 cm, h = 10 cm) has a hemisphere on top. The top of the cylinder is covered by the hemisphere, so it is not part of the outside surface.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Bottom circle: π(4)² = 16π · Curved cylinder: 2π(4)(10) = 80π · Curved hemisphere: 2π(4)² = 32π</span></div>
            <div class="example-step"><span class="step-num">3</span><span>Total SA = 16π + 80π + 32π = 128π ≈ <strong>402,1 cm²</strong></span></div>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Combination solids — key idea</div>
            <p>
              For a solid made from two shapes joined together:<br>
              SA = SA of shape 1 + SA of shape 2 − 2 × (area of the joined face)<br>
              (The joined face is hidden from both shapes)
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A square pyramid: base sides 10 cm and height 12 cm. Find the surface area</div><div class="mf-fig" data-fig='{"t":"solid","kind":"pyramid","w":240,"h":200,"bw":110,"hh":110,"hy":0.86,"labels":{"l":"10 cm","h":"12 cm"}}'></div><div class="example-step"><span class="step-num">1</span><span>The slant height comes from Pythagoras, with half the base side: l = √(12² + 5²) = √169 = 13 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>Base: 10² = 100 cm².</span></div><div class="example-step"><span class="step-num">3</span><span>Four triangles: 4 × ½ × 10 × 13 = 260 cm².</span></div><div class="example-step"><span class="step-num">4</span><span>Total = 100 + 260 = 360 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A cone joined to a hemisphere: r = 3 cm and the cone is 4 cm high</div><div class="mf-fig" data-fig='{"t":"geo","w":200,"h":230,"pad":28,"view":[-3.4,-3,3.4,4],"pts":{"A":[-3,0],"B":[3,0],"T":[0,4],"M":[0,0]},"seg":[["A","T"],["B","T"],["A","M","mu dash"],["M","B","mu dash",null,"3"],["T","M","mu dash",null,"4"]],"arc":[["M",3,180,360,"ln"]],"nolab":["A","B","T","M"]}'></div><div class="example-step"><span class="step-num">1</span><span>Slant height of the cone: l = √(3² + 4²) = 5 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>The circles are joined, so neither of them is outside. Use only the curved parts.</span></div><div class="example-step"><span class="step-num">3</span><span>Cone: πrl = 15π. Hemisphere: 2πr² = 18π.</span></div><div class="example-step"><span class="step-num">4</span><span>Total = 15π + 18π = 33π cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A hole inside: a cube with sides of 8 cm has a hollow sphere of radius 3 cm inside it</div><div class="example-step"><span class="step-num">1</span><span>The hollow does not touch the faces, so all six faces stay whole: 6 × 8² = 384 cm².</span></div><div class="example-step"><span class="step-num">2</span><span>The inside of the hollow is also a surface: 4π(3)² = 36π = 113,10 cm².</span></div><div class="example-step"><span class="step-num">3</span><span>Add them, because the hollow makes extra surface: 384 + 113,10 = 497,10 cm².</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Combination Solid SA Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Select a combination — enter dimensions — get the total external surface area.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Combination</div>
                <select id="g11c7combo" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="cylhem">Cylinder + Hemisphere on top</option>
                  <option value="cylcone">Cylinder + Cone on top</option>
                  <option value="cubesphere">Cube − inscribed sphere removed</option>
                </select>
              </div>
              <div id="g11c7inputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <button id="g11c7Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate SA</button>
            </div>
            <div id="g11c7Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function f(n){return n.toFixed(2);}
              function inp(id,label,val){return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div><input id="'+id+'" type="number" value="'+val+'" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';}
              function gv(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              function build(){
                const c=document.getElementById('g11c7combo').value;
                const d=document.getElementById('g11c7inputs');
                if(c==='cylhem') d.innerHTML=inp('g11c7r','Radius r','4')+inp('g11c7h','Cyl. height h','10');
                else if(c==='cylcone') d.innerHTML=inp('g11c7r','Radius r','5')+inp('g11c7h','Cyl. height h','8')+inp('g11c7ch','Cone height','3');
                else d.innerHTML=inp('g11c7s','Cube side a','10');
                ['g11c7r','g11c7h','g11c7ch','g11c7s'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              }
              function calc(){
                const c=document.getElementById('g11c7combo').value;
                const out=document.getElementById('g11c7Out');
                let html='';
                if(c==='cylhem'){
                  const r=gv('g11c7r'),h=gv('g11c7h');
                  if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive values.</span>';return;}
                  const bottom=π*r*r,curved=2*π*r*h,hemi=2*π*r*r;
                  const total=bottom+curved+hemi;
                  html='<span style="color:rgba(221,225,240,0.62);">Bottom circle: πr² = '+f(bottom)+'</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Curved cylinder: 2πrh = '+f(curved)+'</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Hemisphere (curved only): 2πr² = '+f(hemi)+'</span><br>';
                  html+='<span style="color:#6ee7b7;">Total SA = '+f(total)+' units²</span>';
                } else if(c==='cylcone'){
                  const r=gv('g11c7r'),h=gv('g11c7h'),ch=gv('g11c7ch');
                  if([r,h,ch].some(isNaN)||[r,h,ch].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Enter positive values.</span>';return;}
                  const l=Math.sqrt(r*r+ch*ch);
                  const bottom=π*r*r,curved=2*π*r*h,coneSA=π*r*l;
                  const total=bottom+curved+coneSA;
                  html='<span style="color:rgba(221,225,240,0.62);">Slant height l = √('+r+'²+'+ch+'²) = '+f(l)+'</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Bottom: πr² = '+f(bottom)+'</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Cylinder curved: 2πrh = '+f(curved)+'</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Cone lateral: πrl = '+f(coneSA)+'</span><br>';
                  html+='<span style="color:#6ee7b7;">Total SA = '+f(total)+' units²</span>';
                } else {
                  const s=gv('g11c7s');
                  if(isNaN(s)||s<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive side length.</span>';return;}
                  const cubeSA=6*s*s;
                  html='<span style="color:rgba(221,225,240,0.62);">Cube SA = 6a² = '+f(cubeSA)+'</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">(Note: removing a sphere from inside doesn\\'t change external SA)</span><br>';
                  html+='<span style="color:#6ee7b7;">External SA = '+f(cubeSA)+' units²</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g11c7combo').addEventListener('change',()=>{build();});
              document.getElementById('g11c7Btn').addEventListener('click',calc);
              build();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>When two solids share a face, subtract that circular area <strong>twice</strong> (once from each solid's SA). The shared face is internal and not part of the external surface.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: A solid is a cylinder (r = 6 cm, h = 10 cm) with a cone on top (height 8 cm). Find its total surface area</div><div class="example-step"><span class="step-num">1</span><span>Base (circle): πr² = 36π.</span></div><div class="example-step"><span class="step-num">2</span><span>Curved side of the cylinder: 2πrh = 120π.</span></div><div class="example-step"><span class="step-num">3</span><span>Slant height of the cone: l = √(6² + 8²) = 10 cm. Curved surface of the cone: πrl = 60π.</span></div><div class="example-step"><span class="step-num">4</span><span>Total = 36π + 120π + 60π = 216π ≈ 678,6 cm² (the joined circle is not exposed, so it is left out).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Leave out faces where the parts are joined — they are inside the solid.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A cone has r = 5 cm and h = 12 cm. Slant height l =<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cone\",\"w\":220,\"h\":200,\"hy\":0.8,\"labels\":{\"r\":\"5 cm\",\"h\":\"12 cm\"}}'></div>",
          options: ["13 cm", "17 cm", "7 cm", "√119 cm"],
          answer: 0,
          topic: "Surface area of complex solids"
        },
        {
          type: "input",
          text: "Total SA of a sphere with r = 6 cm (in terms of π).<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"sphere\",\"w\":200,\"h\":180,\"labels\":{\"r\":\"6 cm\"}}'></div>",
          answer: "144π",
          topic: "Surface area of complex solids"
        },
        {
          type: "mc",
          text: "A closed cylinder has r = 3 and h = 7. SA =<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"w\":230,\"h\":210,\"labels\":{\"r\":\"3\",\"h\":\"7\"}}'></div>",
          options: ["60π", "42π", "66π", "48π"],
          answer: 0,
          topic: "Surface area of complex solids"
        },
        {
          type: "mc",
          text: "A square pyramid has base 6 cm and slant height 5 cm. SA =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":190,\"pad\":32,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"T\":[3,5],\"M\":[3,0]},\"poly\":[[\"A\",\"B\",\"T\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"6 cm\"],[\"B\",\"T\"],[\"T\",\"A\"],[\"T\",\"M\",\"ac dash\"]],\"ra\":[[\"B\",\"M\",\"T\"]],\"nolab\":[\"A\",\"B\",\"T\",\"M\"],\"txt\":[[3.2,1.3,\"5 cm\",\"len\",\"start\"]],\"cap\":\"One of the four side faces\"}'></div>",
          options: ["96 cm²", "60 cm²", "132 cm²", "72 cm²"],
          answer: 0,
          topic: "Surface area of complex solids"
        },
        {
          type: "mc",
          text: "A hemisphere is placed on top of a cylinder. Which surface is excluded from the total SA?<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"w\":230,\"h\":220,\"dome\":true,\"labels\":{\"r\":\"\",\"h\":\"\"}}'></div>",
          options: ["The curved cylinder surface", "The flat circular face shared between them", "The bottom circle", "None — all surfaces are included"],
          answer: 1,
          topic: "Surface area of complex solids"
        },
        {
          type: "input",
          text: "A cone (r = 5 cm, h = 12 cm) is joined base-to-base with a hemisphere of the same radius. Find the total surface area of the combined solid, in terms of π.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":290,\"pad\":28,\"view\":[-5.4,-5,5.4,12],\"pts\":{\"A\":[-5,0],\"B\":[5,0],\"T\":[0,12],\"M\":[0,0]},\"seg\":[[\"A\",\"T\"],[\"B\",\"T\"],[\"A\",\"M\",\"mu dash\"],[\"M\",\"B\",\"mu dash\",null,\"5 cm\"],[\"T\",\"M\",\"mu dash\"]],\"arc\":[[\"M\",5,180,360,\"ln\"]],\"nolab\":[\"A\",\"B\",\"T\",\"M\"],\"txt\":[[-0.4,2.6,\"12 cm\",\"len\",\"end\"]]}'></div>",
          answer: "115π",
          topic: "Surface area of complex solids"
        },
        {
          type: "input",
          text: "A sphere of radius 5 cm is removed from the centre of a solid cube of side 10 cm, leaving a spherical cavity. Find the TOTAL exposed surface area (outer cube faces plus the inner spherical cavity), correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"pad\":30,\"pts\":{\"A\":[-5,-5],\"B\":[5,-5],\"C\":[5,5],\"D\":[-5,5],\"O\":[0,0],\"E\":[5,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"10 cm\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"O\",\"E\",\"ac\",null,\"5 cm\"]],\"circ\":[[\"O\",5]],\"dots\":[\"O\"],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"O\",\"E\"]}'></div>",
          answer: "914.16",
          topic: "Surface area of complex solids"
        }
      ]
    },
    {
      id: 701,
      chapter: 7,
      name: "Volume & the effect of scale factor k",
      fullName: "Volume of solids and the effect of multiplying dimensions by k",
      lesson: {
        heading: "Volume and the scale factor effect",
        sub: "Chapter 7 · Topic 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Volume formulae</div>
            <p>
              <strong>Prism/Cylinder:</strong> V = base area × height<br>
              <strong>Pyramid/Cone:</strong> V = ⅓ × base area × height<br>
              <strong>Sphere:</strong> V = (4/3)πr³
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Effect of multiplying a dimension by k</div>
            <p>
              Multiplying <em>one</em> linear dimension by k:<br>
              Length → k × original length<br>
              Area of a rectangle → k × original area<br>
              Volume → k × original volume, if that length is in the formula once, such as h<br>
              Volume → k² × original volume, if it is the radius of a cylinder or cone, because the formula has r²<br>
              Total surface area → work it out again, because only some of the faces change<br><br>
              Multiplying <em>all</em> dimensions by k (similar enlargement):<br>
              Length → k<br>
              Surface area → k²<br>
              Volume → k³
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Scale factor k = 3</div>
            <p>If a box has SA = 54 cm² and V = 27 cm³, and all dimensions are tripled:<br>
            New SA = 9 × 54 = 486 cm²<br>
            New V = 27 × 27 = 729 cm³</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Only one dimension doubled?</div>
            <p>
              Cylinder V = πr²h. If only h is doubled: new V = πr²(2h) = 2V → doubles.<br>
              If only r is doubled: new V = π(2r)²h = 4πr²h = 4V → quadruples.<br>
              <em>Be specific</em> about which dimension changes!
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Equal volumes: a cylinder (r = 4 cm, h = 9 cm) is melted and made into a sphere. Find the radius of the sphere</div><div class="example-step"><span class="step-num">1</span><span>Cylinder: V = π(4)²(9) = 144π cm³.</span></div><div class="example-step"><span class="step-num">2</span><span>Sphere: (4/3)πR³ = 144π, so R³ = 144 × 3 ÷ 4 = 108.</span></div><div class="example-step"><span class="step-num">3</span><span>R = ∛108 = 4,76 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A cone and a cylinder with the same radius and volume. The cylinder is 7 cm high</div><div class="example-step"><span class="step-num">1</span><span>Set the volumes equal: ⅓πr²h = πr²(7).</span></div><div class="example-step"><span class="step-num">2</span><span>πr² is on both sides, so ⅓h = 7 and h = 21 cm.</span></div><div class="example-step"><span class="step-num">3</span><span>The cone must be 3 times as high as the cylinder.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Scale factors that are not whole numbers</div><div class="example-step"><span class="step-num">1</span><span>Every length grows by 20%, so k = 1,2. Surface area: 1,2² = 1,44 times. Volume: 1,2³ = 1,728 times.</span></div><div class="example-step"><span class="step-num">2</span><span>A model has lengths 1/10 of the real ones, so its volume is (1/10)³ = 1/1 000 of the real volume.</span></div><div class="example-step"><span class="step-num">3</span><span>If the real volume is 2 m³, the model is 2 ÷ 1 000 = 0,002 m³. 1 m³ = 1 000 000 cm³, so that is 2 000 cm³.</span></div><div class="example-step"><span class="step-num">4</span><span>For a cylinder with r tripled and h halved, take each change on its own: 3² × ½ = 4,5 times the volume.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Volume & Scale Factor Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Calculate volume, then see how scale factor k affects SA and V.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Shape</div>
                <select id="g11c7t2shape" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="sphere">Sphere</option>
                  <option value="cylinder">Cylinder</option>
                  <option value="cone">Cone</option>
                  <option value="cube">Cube</option>
                </select>
              </div>
              <div id="g11c7t2inputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Scale factor k</div>
                <input id="g11c7t2k" type="number" value="2" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g11c7t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g11c7t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function f(n){return n.toFixed(3);}
              function inp(id,label,val){return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div><input id="'+id+'" type="number" value="'+val+'" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';}
              function gv(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              function build(){
                const s=document.getElementById('g11c7t2shape').value;
                const d=document.getElementById('g11c7t2inputs');
                if(s==='sphere') d.innerHTML=inp('g11c7t2r','Radius r','5');
                else if(s==='cylinder') d.innerHTML=inp('g11c7t2r','Radius r','4')+inp('g11c7t2h','Height h','8');
                else if(s==='cone') d.innerHTML=inp('g11c7t2r','Radius r','3')+inp('g11c7t2h','Height h','4');
                else d.innerHTML=inp('g11c7t2a','Side a','6');
                ['g11c7t2r','g11c7t2h','g11c7t2a','g11c7t2k'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              }
              function calc(){
                const s=document.getElementById('g11c7t2shape').value;
                const k=gv('g11c7t2k');
                const out=document.getElementById('g11c7t2Out');
                if(isNaN(k)||k<=0){out.innerHTML='<span style="color:#fca5a5;">Enter a positive scale factor.</span>';return;}
                let V,sa,label;
                if(s==='sphere'){const r=gv('g11c7t2r');if(isNaN(r)||r<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive radius.</span>';return;}V=(4/3)*π*r*r*r;sa=4*π*r*r;label='r='+r;}
                else if(s==='cylinder'){const r=gv('g11c7t2r'),h=gv('g11c7t2h');if([r,h].some(isNaN)||[r,h].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Enter positive values.</span>';return;}V=π*r*r*h;sa=2*π*r*(r+h);label='r='+r+', h='+h;}
                else if(s==='cone'){const r=gv('g11c7t2r'),h=gv('g11c7t2h');if([r,h].some(isNaN)||[r,h].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Enter positive values.</span>';return;}const l=Math.sqrt(r*r+h*h);V=(1/3)*π*r*r*h;sa=π*r*(r+l);label='r='+r+', h='+h;}
                else{const a=gv('g11c7t2a');if(isNaN(a)||a<=0){out.innerHTML='<span style="color:#fca5a5;">Enter positive side.</span>';return;}V=a*a*a;sa=6*a*a;label='a='+a;}
                const newV=V*k*k*k,newSA=sa*k*k;
                let html='<span style="color:rgba(221,225,240,0.62);">Original ('+s+', '+label+')</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Volume V = '+f(V)+'</span>   <span style="color:rgba(221,225,240,0.62);">Surface Area = '+f(sa)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Scale factor k = '+k+' → SA × k² = × '+f(k*k)+'   V × k³ = × '+f(k*k*k)+'</span><br>';
                html+='<span style="color:#fcd34d;">New SA = '+f(newSA)+'</span>   <span style="color:#6ee7b7;">New V = '+f(newV)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c7t2shape').addEventListener('change',()=>{build();});
              document.getElementById('g11c7t2Btn').addEventListener('click',calc);
              build();
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: A cone has radius 4 cm and height 9 cm</div><div class="example-step"><span class="step-num">1</span><span>V = ⅓πr²h = ⅓π(16)(9) = 48π ≈ 150,8 cm³.</span></div><div class="example-step"><span class="step-num">2</span><span>If every dimension is multiplied by 3: V × 3³ = 27 × 48π = 1 296π cm³.</span></div><div class="example-step"><span class="step-num">3</span><span>If only the radius is doubled: V × 2² = 4 × 48π = 192π cm³.</span></div><div class="example-step"><span class="step-num">4</span><span>If only the height is doubled: V × 2 = 96π cm³.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Volume scales by k³ only when <strong>all</strong> dimensions are multiplied by k.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "All dimensions of a solid are halved. Its volume becomes:",
          options: ["1/2 of original", "1/4 of original", "1/8 of original", "1/16 of original"],
          answer: 2,
          topic: "Volume & the effect of scale factor k"
        },
        {
          type: "input",
          text: "Cone: r = 3 cm, h = 4 cm. Find volume in terms of π.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cone\",\"w\":220,\"h\":200,\"hy\":0.7,\"labels\":{\"r\":\"3 cm\",\"h\":\"4 cm\"}}'></div>",
          answer: "12π",
          topic: "Volume & the effect of scale factor k"
        },
        {
          type: "mc",
          text: "A sphere's radius is doubled. Its surface area increases by factor:",
          options: ["2", "4", "8", "16"],
          answer: 1,
          topic: "Volume & the effect of scale factor k"
        },
        {
          type: "mc",
          text: "If the height of a cylinder is tripled (radius unchanged), the volume:",
          options: ["Triples", "Increases by 9×", "Doubles", "Increases by 27×"],
          answer: 0,
          topic: "Volume & the effect of scale factor k"
        },
        {
          type: "input",
          text: "V of a sphere with r = 3 cm (to 2 decimal places, use π ≈ 3.14159).<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"sphere\",\"w\":200,\"h\":180,\"labels\":{\"r\":\"3 cm\"}}'></div>",
          answer: "113.10",
          altAnswers: ["113.1"],
          topic: "Volume & the effect of scale factor k"
        },
        {
          type: "mc",
          text: "A cylinder's radius is doubled and its height is halved. By what factor does its volume change?",
          options: ["×2", "×1 (unchanged)", "×4", "×½"],
          answer: 0,
          topic: "Volume & the effect of scale factor k"
        },
        {
          type: "input",
          text: "A sphere and a cone have equal volumes. The cone has r = 6 cm and h = 8 cm. Find the radius of the sphere, correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cone\",\"w\":220,\"h\":200,\"hy\":0.7,\"labels\":{\"r\":\"6 cm\",\"h\":\"8 cm\"}}'></div>",
          answer: "4.16",
          topic: "Volume & the effect of scale factor k"
        },
        { type: "input", text: "A cone and a cylinder have the same radius and the same volume. The cylinder is 5 cm high. How high is the cone? (cm)<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"w\":230,\"h\":210,\"labels\":{\"r\":\"r\",\"h\":\"5 cm\"}}'></div>", answer: "15", topic: "Volume & the effect of scale factor k" }
      ]
    },
    {
      id: 702,
      chapter: 7,
      name: "Composite shapes in context",
      fullName: "Solving practical, real-world problems involving multiple composite 2D and 3D shapes",
      lesson: {
        heading: "Composite shapes in context",
        sub: "Chapter 7 · Topic 3",
        body: `
          <p>CAPS requires you to apply the surface area and volume formulae to <strong>real, practical problems</strong> — tanks, silos, packaging, building materials — where a single object is made of several joined shapes, and you must reason about which faces are "real" (painted, filled, exposed) and which are internal.</p>

          <div class="def-box">
            <div class="def-box-title">📖 A practical problem-solving checklist</div>
            <p>
              1. Sketch (or imagine) the solid and label every shape that makes it up.<br>
              2. Decide: do you need surface area (paint, material, wrapping) or volume (capacity, contents, cost of filling)?<br>
              3. Identify shared/internal faces that must be <em>excluded</em> from surface area.<br>
              4. Convert units consistently (e.g. cm³ → litres: 1000 cm³ = 1 ℓ) before answering.<br>
              5. Round sensibly for the context (money, materials) but keep full accuracy mid-calculation.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Silo capacity</div>
            <p>A grain silo is a cylinder (r = 3 m, h = 6 m) topped with a cone (same radius, height 2 m).<br>
            Volume = cylinder + cone = π(3)²(6) + ⅓π(3)²(2) = 54π + 6π = 60π ≈ 188.5 m³<br>
            In litres: 188.5 m³ × 1000 = 188 496 ℓ (using more accurate π)</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":200,"h":220,"view":[-4.5,-0.8,4.5,9],"pts":{"a":[-3,0],"b":[3,0],"c":[3,6],"d":[-3,6],"t":[0,8]},"nolab":["a","b","c","d","t"],"seg":[["a","b","ln",null,"r = 3 m"],["b","c","ln",null,"6 m"],["d","a"],["d","c","mu dash"],["d","t"],["t","c"],[[0,6],"t","mu dash"]],"txt":[[0.9,6.7,"2 m","or","start"]],"cap":"Cylinder + cone, same radius"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Material and cost</div>
            <p>An open-top rectangular water tank (no lid) is 2 m × 1.5 m × 1 m. Sheet metal costs R185/m².<br>
            Surface area (base + 4 sides, no top) = (2×1.5) + 2(2×1) + 2(1.5×1) = 3 + 4 + 3 = 10 m²<br>
            Cost = 10 × R185 = R1 850</p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Always re-read the question to check whether a lid/base/top is included — "open tank" or "no lid" means you must subtract that face from the total surface area.</span></div>

          <div class="example-box"><div class="example-box-title">✏️ Example: Water in a cone: the cone is 9 m deep with a top radius of 6 m. The water is 3 m deep</div><div class="mf-fig" data-fig='{"t":"geo","w":230,"h":230,"pad":36,"pts":{"A":[-6,9],"B":[6,9],"V":[0,0],"C":[-2,3],"D":[2,3],"M":[0,9],"N":[0,3]},"poly":[["C","D","V","fl"]],"seg":[["A","V"],["B","V"],["A","B"],["M","B","ac",null,"6 m"],["C","D","ac"],["M","V","mu dash"]],"nolab":["A","B","V","C","D","M","N"],"txt":[[-0.4,6.2,"9 m","len","end"],[2.5,1.2,"3 m","ac","start"]]}'></div><div class="example-step"><span class="step-num">1</span><span>The water makes a smaller cone with the same shape. Similar triangles: r/3 = 6/9, so r = 2 m.</span></div><div class="example-step"><span class="step-num">2</span><span>V = ⅓π(2)²(3) = 4π m³.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: Round up or round down?</div><div class="example-step"><span class="step-num">1</span><span>Paint: a closed cylinder has r = 1 m and h = 3 m. SA = 2π(1)² + 2π(1)(3) = 8π = 25,13 m².</span></div><div class="example-step"><span class="step-num">2</span><span>One litre covers 7 m²: 25,13 ÷ 7 = 3,59. You must have enough paint, so round up: 4 litres.</span></div><div class="example-step"><span class="step-num">3</span><span>Pouring: a hemisphere with r = 6 cm holds ⅔π(6)³ = 144π cm³. A cup with r = 2 cm and h = 5 cm holds π(2)²(5) = 20π cm³.</span></div><div class="example-step"><span class="step-num">4</span><span>144π ÷ 20π = 7,2. Only full cups count, so round down: 7 cups.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Unit Conversion & Cost Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Convert a volume to litres, or find material cost from an area and a price per m².</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <button id="g11c7t3vol" style="padding:6px 14px;border-radius:6px;border:1px solid rgba(99,102,241,0.50);cursor:pointer;font-size:13px;font-weight:600;background:rgba(99,102,241,0.30);color:#a5b4fc;">Volume → Litres</button>
              <button id="g11c7t3cost" style="padding:6px 14px;border-radius:6px;border:1px solid rgba(99,102,241,0.20);cursor:pointer;font-size:13px;font-weight:600;background:transparent;color:rgba(221,225,240,0.62);">Area → Cost</button>
            </div>
            <div id="g11c7t3volP" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Volume (cm³)</div><input id="g11c7t3v" type="number" value="5000" min="0" style="width:100px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c7t3volBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Convert</button>
            </div>
            <div id="g11c7t3costP" style="display:none;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Area (m²)</div><input id="g11c7t3a" type="number" value="10" min="0" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Price (R/m²)</div><input id="g11c7t3p" type="number" value="185" min="0" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c7t3costBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate Cost</button>
            </div>
            <div id="g11c7t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function R(n){return 'R'+n.toLocaleString('en-ZA',{minimumFractionDigits:2,maximumFractionDigits:2});}
              function gv(id){return parseFloat(document.getElementById(id).value);}
              const volBtn=document.getElementById('g11c7t3vol'),costBtn=document.getElementById('g11c7t3cost');
              const volP=document.getElementById('g11c7t3volP'),costP=document.getElementById('g11c7t3costP');
              const out=document.getElementById('g11c7t3Out');
              function setMode(m){
                if(m==='vol'){volP.style.display='flex';costP.style.display='none';volBtn.style.background='rgba(99,102,241,0.30)';volBtn.style.color='#a5b4fc';volBtn.style.borderColor='rgba(99,102,241,0.50)';costBtn.style.background='transparent';costBtn.style.color='rgba(221,225,240,0.50)';costBtn.style.borderColor='rgba(99,102,241,0.20)';}
                else{costP.style.display='flex';volP.style.display='none';costBtn.style.background='rgba(99,102,241,0.30)';costBtn.style.color='#a5b4fc';costBtn.style.borderColor='rgba(99,102,241,0.50)';volBtn.style.background='transparent';volBtn.style.color='rgba(221,225,240,0.50)';volBtn.style.borderColor='rgba(99,102,241,0.20)';}
                out.innerHTML='';
              }
              volBtn.addEventListener('click',()=>setMode('vol'));
              costBtn.addEventListener('click',()=>setMode('cost'));
              document.getElementById('g11c7t3volBtn').addEventListener('click',()=>{
                const v=gv('g11c7t3v');
                if(isNaN(v)||v<0){out.innerHTML='<span style="color:#fca5a5;">Enter a non-negative volume.</span>';return;}
                const litres=v/1000;
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">1000 cm³ = 1 litre</span><br><span style="color:#6ee7b7;">'+v+' cm³ = '+litres.toLocaleString('en-ZA',{maximumFractionDigits:3})+' ℓ</span>';
              });
              document.getElementById('g11c7t3costBtn').addEventListener('click',()=>{
                const a=gv('g11c7t3a'),p=gv('g11c7t3p');
                if([a,p].some(isNaN)||a<0||p<0){out.innerHTML='<span style="color:#fca5a5;">Enter non-negative values.</span>';return;}
                const cost=a*p;
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Cost = Area × Price = '+a+' m² × '+R(p)+'/m²</span><br><span style="color:#6ee7b7;">Total cost = '+R(cost)+'</span>';
              });
              setMode('vol');
            })();
            </script>
          </div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A closed rectangular box 40 cm × 30 cm × 20 cm holds water. Its capacity in litres is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cuboid\",\"w\":290,\"h\":180,\"bw\":120,\"hh\":62,\"ox\":44,\"oy\":30,\"labels\":{\"l\":\"40 cm\",\"b\":\"30 cm\",\"h\":\"20 cm\"}}'></div>",
          options: ["24 ℓ", "2.4 ℓ", "240 ℓ", "0.24 ℓ"],
          answer: 0,
          topic: "Composite shapes in context"
        },
        {
          type: "mc",
          text: "A silo is a cylinder (r = 2 m, h = 5 m) with a cone (r = 2 m, h = 1.5 m) on top. Total volume (in terms of π):<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":240,\"pad\":58,\"pts\":{\"A\":[-2,0],\"B\":[2,0],\"C\":[2,5],\"D\":[-2,5],\"T\":[0,6.5],\"M\":[0,5],\"N\":[0,0],\"E\":[2.5,5],\"F\":[2.5,6.5]},\"seg\":[[\"A\",\"N\"],[\"N\",\"B\",\"or\",null,\"2 m\"],[\"B\",\"C\",\"ln\",null,\"5 m\"],[\"D\",\"A\"],[\"D\",\"C\",\"mu dash\"],[\"D\",\"T\"],[\"T\",\"C\"],[\"M\",\"T\",\"mu dash\"],[\"C\",\"E\",\"mu dash\"],[\"T\",\"F\",\"mu dash\"],[\"E\",\"F\",\"ac\",null,\"1.5 m\"]],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"T\",\"M\",\"N\",\"E\",\"F\"]}'></div>",
          options: ["22π m³", "20π m³", "24π m³", "26π m³"],
          answer: 0,
          topic: "Composite shapes in context"
        },
        {
          type: "input",
          text: "An open (no lid) cube tank has side 1.2 m. Sheet costs R150/m². Find the total cost (to the nearest rand). [Surface = 5 faces]<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cuboid\",\"w\":230,\"h\":180,\"bw\":84,\"hh\":84,\"ox\":40,\"oy\":28,\"labels\":{\"l\":\"1.2 m\",\"b\":\"1.2 m\",\"h\":\"1.2 m\"}}'></div>",
          answer: "1080",
          topic: "Composite shapes in context"
        },
        {
          type: "mc",
          text: "Which quantity would you use to answer 'how much paint is needed to cover this water tower'?",
          options: ["Volume", "Surface area", "Perimeter", "Diameter"],
          answer: 1,
          topic: "Composite shapes in context"
        },
        {
          type: "input",
          text: "A cylindrical can (r = 7 cm, h = 15 cm, closed both ends) is to be re-covered in paper. Find the surface area to the nearest cm² (use π ≈ 3.142).<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"w\":230,\"h\":220,\"labels\":{\"r\":\"7 cm\",\"h\":\"15 cm\"}}'></div>",
          answer: "968",
          altAnswers: ["967", "969"],
          topic: "Composite shapes in context"
        },
        {
          type: "mc",
          text: "A rectangular swimming pool 8 m × 4 m × 1.5 m (deep) is filled with water. The volume of water needed, in kilolitres (1 kℓ = 1 m³), is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cuboid\",\"w\":310,\"h\":150,\"bw\":140,\"hh\":32,\"ox\":56,\"oy\":34,\"labels\":{\"l\":\"8 m\",\"b\":\"4 m\",\"h\":\"1.5 m\"}}'></div>",
          options: ["48 kℓ", "480 kℓ", "4.8 kℓ", "12 kℓ"],
          answer: 0,
          topic: "Composite shapes in context"
        },
        {
          type: "input",
          text: "A closed cylindrical tank (r = 1.4 m, h = 2.5 m) must be painted on the outside (top, bottom, and curved surface). Paint covers 6 m² per litre. Using π ≈ 3.142, find the minimum whole number of litres of paint needed.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"w\":230,\"h\":210,\"labels\":{\"r\":\"1.4 m\",\"h\":\"2.5 m\"}}'></div>",
          answer: "6",
          topic: "Composite shapes in context"
        },
        {
          type: "input",
          text: "A water reservoir is shaped like a cone with the point facing down, top radius 3 m and height 4 m. It is filled with water to a depth of 2 m (measured from the point). Find the volume of water, in terms of π (use similar triangles to find the water surface radius first).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":230,\"pad\":36,\"pts\":{\"A\":[-3,4],\"B\":[3,4],\"V\":[0,0],\"C\":[-1.5,2],\"D\":[1.5,2],\"M\":[0,4],\"N\":[0,2]},\"poly\":[[\"C\",\"D\",\"V\",\"fl\"]],\"seg\":[[\"A\",\"V\"],[\"B\",\"V\"],[\"A\",\"B\"],[\"M\",\"B\",\"ac\",null,\"3 m\"],[\"C\",\"D\",\"ac\"],[\"M\",\"V\",\"mu dash\"]],\"nolab\":[\"A\",\"B\",\"V\",\"C\",\"D\",\"M\",\"N\"],\"txt\":[[-0.2,3,\"4 m\",\"len\",\"end\"],[1.75,0.9,\"2 m\",\"ac\",\"start\"]]}'></div>",
          answer: "1.5π",
          topic: "Composite shapes in context"
        },
        { type: "input", text: "A hemispherical bowl with a radius of 9 cm is full of soup. The soup is poured into cylindrical mugs with a radius of 3 cm and a height of 6 cm. How many mugs can be filled completely?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":170,\"pad\":24,\"view\":[-9.5,-9.4,19,2],\"pts\":{\"A\":[-9,0],\"B\":[9,0],\"M\":[0,0],\"P\":[12,-9],\"Q\":[18,-9],\"U\":[18,-3],\"V\":[12,-3],\"W\":[15,-3]},\"seg\":[[\"A\",\"M\"],[\"M\",\"B\",\"ac\",null,\"9 cm\"],[\"P\",\"Q\"],[\"Q\",\"U\",\"ln\",null,\"6\"],[\"U\",\"V\"],[\"V\",\"P\"],[\"W\",\"U\",\"ac\",null,\"3\"]],\"arc\":[[\"M\",9,180,360,\"ln\"]],\"nolab\":[\"A\",\"B\",\"M\",\"P\",\"Q\",\"U\",\"V\",\"W\"]}'></div>", answer: "9", topic: "Composite shapes in context" }
      ]
    },
    {
      id: 703,
      chapter: 7,
      name: "Measurement with trigonometry",
      fullName: "Solving 2D and 3D measurement problems that combine surface area/volume with trigonometric ratios",
      lesson: {
        heading: "Measurement combined with trigonometry",
        sub: "Chapter 7 · Topic 4",
        body: `
          <p>CAPS explicitly requires problems in 2D and 3D that combine measurement (surface area, volume, perimeter) with trigonometry — usually you must first use a trig ratio or the Pythagorean theorem to find an unknown length or angle, and then substitute it into a measurement formula.</p>

          <div class="def-box">
            <div class="def-box-title">📖 The two-stage method</div>
            <p>
              <strong>Stage 1 — Trigonometry:</strong> Use SOH-CAHTOA, the sine rule, cosine rule, or Pythagoras to find a missing side or angle (often the height, slant height, or radius).<br>
              <strong>Stage 2 — Measurement:</strong> Substitute the value found into the relevant surface area, volume, or perimeter formula.<br><br>
              Common triggers: "angle of elevation", "the slant makes an angle of...", "cross-section is a triangle with angle...".
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Cone height from a half-angle</div>
            <p>A cone has base radius 6 cm. The slant side makes an angle of 65° with the base.<br>
            Stage 1: tan(65°) = h/6 → h = 6 tan(65°) ≈ 12.867 cm<br>
            Slant height l = 6/cos(65°) ≈ 14.197 cm<br>
            Stage 2: Volume = ⅓π(6)²(12.867) ≈ 485.1 cm³</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":220,"h":230,"pts":{"A":[-6,0],"B":[6,0],"T":[0,12.87],"O":[0,0]},"nolab":["A","O"],"seg":[["A","B"],["B","T","ac",null,"l"],["T","A"],["O","T","mu dash",null,"h"],["O","B","or",null,"6"]],"ang":[["T","B","A","65°","gn",20]],"ra":[["B","O","T"]],"lab":{"T":"n","B":"se"},"cap":"Cross-section: tan 65° = h/6 and cos 65° = 6/l"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Example: Prism cross-section using the area rule</div>
            <p>A triangular prism has length 12 cm. Its triangular cross-section has two sides 8 cm and 10 cm with an included angle of 50°.<br>
            Cross-section area = ½(8)(10)sin(50°) ≈ 30.64 cm²<br>
            Volume = area × length ≈ 30.64 × 12 ≈ 367.7 cm³</p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Keep full calculator accuracy for trig values through Stage 1 — only round the final answer in Stage 2, otherwise rounding errors compound.</span></div>

          <div class="example-box"><div class="example-box-title">✏️ Example: A pyramid from the angle of its face: square base 8 cm, each face makes 60° with the base</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":230,"pad":32,"pts":{"A":[-4,0],"B":[4,0],"T":[0,6.928],"M":[0,0]},"seg":[["A","M"],["M","B","or",null,"4"],["B","T","ac",null,null],["T","A"],["T","M","mu dash",null,"h"]],"ra":[["B","M","T"]],"ang":[["T","B","A","60°","gn",22]],"nolab":["A","B","T","M"]}'></div><div class="example-step"><span class="step-num">1</span><span>Cut the pyramid through the middle. From the centre of the base to the middle of a side is half of 8 cm: 4 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>In the right-angled triangle, tan 60° = h/4.</span></div><div class="example-step"><span class="step-num">3</span><span>h = 4 tan 60° = 6,93 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: The curved surface of a cone: r = 2 m and the side makes 50° with the ground</div><div class="example-step"><span class="step-num">1</span><span>Slant height: cos 50° = 2/l, so l = 2 ÷ cos 50° = 3,111 m.</span></div><div class="example-step"><span class="step-num">2</span><span>Curved surface = πrl = π × 2 × 3,111 = 19,55 m².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Example: A ball that just fits in a cube-shaped box. What part of the box does it fill?</div><div class="example-step"><span class="step-num">1</span><span>Let the ball have radius r. It touches all the sides, so every side of the box is 2r.</span></div><div class="example-step"><span class="step-num">2</span><span>Ball: (4/3)πr³. Box: (2r)³ = 8r³.</span></div><div class="example-step"><span class="step-num">3</span><span>Divide: (4/3)π ÷ 8 = 0,524. The r³ cancels, so the size of the ball does not matter. It fills 52% of the box.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Cone Height-from-Angle → Volume Calculator</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter the base radius and the base angle the slant makes with the base — get height, slant height, and volume.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Radius r (cm)</div><input id="g11c7t4r" type="number" value="6" min="0.01" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Base angle (°)</div><input id="g11c7t4ang" type="number" value="65" min="1" max="89" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c7t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g11c7t4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function f(n){return n.toFixed(3);}
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const r=gv('g11c7t4r'),ang=gv('g11c7t4ang');
                const out=document.getElementById('g11c7t4Out');
                if([r,ang].some(isNaN)||r<=0||ang<=0||ang>=90){out.innerHTML='<span style="color:#fca5a5;">Enter r > 0 and an angle strictly between 0° and 90°.</span>';return;}
                const rad=ang*π/180;
                const h=r*Math.tan(rad);
                const l=r/Math.cos(rad);
                const V=(1/3)*π*r*r*h;
                const SA=π*r*r+π*r*l;
                let html='<span style="color:rgba(221,225,240,0.62);">Stage 1 — Trig: h = r·tan('+ang+'°) = '+r+'×tan('+ang+'°) = '+f(h)+' cm</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Slant l = r/cos('+ang+'°) = '+f(l)+' cm</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Stage 2 — Measurement: V = ⅓πr²h = '+f(V)+' cm³</span><br>';
                html+='<span style="color:#6ee7b7;">Total SA = πr² + πrl = '+f(SA)+' cm²</span>   <span style="color:#fcd34d;">Volume = '+f(V)+' cm³</span>';
                out.innerHTML=html;
              }
              ['g11c7t4r','g11c7t4ang'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g11c7t4Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A cone has base radius 5 cm. The slant makes an angle of 60° with the base. The height is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":230,\"pad\":32,\"pts\":{\"A\":[-5,0],\"B\":[5,0],\"T\":[0,8.66],\"M\":[0,0]},\"seg\":[[\"A\",\"M\"],[\"M\",\"B\",\"or\",null,\"5 cm\"],[\"B\",\"T\",\"ac\",null,null],[\"T\",\"A\"],[\"T\",\"M\",\"mu dash\",null,null]],\"ra\":[[\"B\",\"M\",\"T\"]],\"ang\":[[\"T\",\"B\",\"A\",\"60°\",\"gn\",22]],\"nolab\":[\"A\",\"B\",\"T\",\"M\"]}'></div>",
          options: ["5tan(60°) cm", "5cos(60°) cm", "5sin(60°) cm", "5/tan(60°) cm"],
          answer: 0,
          topic: "Measurement with trigonometry"
        },
        {
          type: "mc",
          text: "A triangular prism (length 10 cm) has a cross-section with two sides 6 cm and 9 cm and an included angle of 40°. Its volume is closest to:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":160,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[9,0],\"C\":[4.596,3.857]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"9 cm\"],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ln\",null,\"6 cm\"]],\"ang\":[[\"B\",\"A\",\"C\",\"40°\",\"gn\",26]],\"ra\":[],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\"},\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["173.6 cm³", "270 cm³", "347.2 cm³", "54 cm³"],
          answer: 0,
          topic: "Measurement with trigonometry"
        },
        {
          type: "input",
          text: "A cone has radius 4 cm and the slant side makes a 70° angle with the base. Find the height (to 2 decimal places).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":270,\"pad\":32,\"pts\":{\"A\":[-4,0],\"B\":[4,0],\"T\":[0,10.99],\"M\":[0,0]},\"seg\":[[\"A\",\"M\"],[\"M\",\"B\",\"or\",null,\"4 cm\"],[\"B\",\"T\",\"ac\",null,null],[\"T\",\"A\"],[\"T\",\"M\",\"mu dash\",null,null]],\"ra\":[[\"B\",\"M\",\"T\"]],\"ang\":[[\"T\",\"B\",\"A\",\"70°\",\"gn\",22]],\"nolab\":[\"A\",\"B\",\"T\",\"M\"]}'></div>",
          answer: "10.99",
          topic: "Measurement with trigonometry"
        },
        {
          type: "mc",
          text: "To find the cross-sectional area of a triangular prism when two sides and the included angle are known, you should use:",
          options: ["Area = ½ab sin(C)", "Area = ½ base × height only", "The cosine rule directly for area", "Heron's formula only"],
          answer: 0,
          topic: "Measurement with trigonometry"
        },
        {
          type: "mc",
          text: "A ladder leans against a cylindrical water tower of radius 3 m, touching the ground 8 m from the base. What must you compute first before finding any surface area involving the ladder's length?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":230,\"pad\":28,\"pts\":{\"A\":[-3,0],\"B\":[3,0],\"C\":[3,9],\"D\":[-3,9],\"L\":[11,0],\"T\":[3,7]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"B\",\"L\",\"ln\",null,\"8 m\"],[\"L\",\"T\",\"ac\"]],\"ra\":[[\"L\",\"B\",\"T\"]],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"L\",\"T\"],\"txt\":[[0,1,\"r = 3 m\",\"len\"]]}'></div>",
          options: ["The ladder's length using Pythagoras/trigonometry", "The tower's volume", "The tower's surface area", "The tower's circumference"],
          answer: 0,
          topic: "Measurement with trigonometry"
        },
        {
          type: "input",
          text: "A right pyramid has a square base of side 10 cm. Each triangular face makes an angle of 68° with the base. Find the height of the pyramid, correct to 2 decimal places. (Hint: use the apothem — half the base side.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":270,\"pad\":32,\"pts\":{\"A\":[-5,0],\"B\":[5,0],\"T\":[0,12.375],\"M\":[0,0]},\"seg\":[[\"A\",\"M\"],[\"M\",\"B\",\"or\",null,\"5 cm\"],[\"B\",\"T\",\"ac\",null,null],[\"T\",\"A\"],[\"T\",\"M\",\"mu dash\",null,\"h\"]],\"ra\":[[\"B\",\"M\",\"T\"]],\"ang\":[[\"T\",\"B\",\"A\",\"68°\",\"gn\",22]],\"nolab\":[\"A\",\"B\",\"T\",\"M\"]}'></div>",
          answer: "12.38",
          topic: "Measurement with trigonometry"
        },
        {
          type: "input",
          text: "A conical tent has base radius 3.5 m, and the canvas makes an angle of 55° with the ground. Find the area of canvas needed (curved surface area only), correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":220,\"pad\":32,\"pts\":{\"A\":[-3.5,0],\"B\":[3.5,0],\"T\":[0,4.999],\"M\":[0,0]},\"seg\":[[\"A\",\"M\"],[\"M\",\"B\",\"or\",null,\"3.5 m\"],[\"B\",\"T\",\"ac\",null,null],[\"T\",\"A\"],[\"T\",\"M\",\"mu dash\",null,null]],\"ra\":[[\"B\",\"M\",\"T\"]],\"ang\":[[\"T\",\"B\",\"A\",\"55°\",\"gn\",22]],\"nolab\":[\"A\",\"B\",\"T\",\"M\"]}'></div>",
          answer: "67.10",
          topic: "Measurement with trigonometry"
        },
        { type: "input", text: "A ball fits exactly inside a cylindrical tin, touching the top, the bottom and the curved side. What percentage of the tin's volume does the ball fill, to the nearest whole number? (%)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":200,\"pad\":26,\"pts\":{\"A\":[-3,-3],\"B\":[3,-3],\"C\":[3,3],\"D\":[-3,3],\"O\":[0,0],\"E\":[3,0]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"O\",\"E\",\"ac\",null,\"r\"]],\"circ\":[[\"O\",3,\"or\"]],\"dots\":[\"O\"],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"O\",\"E\"]}'></div>", answer: "67", topic: "Measurement with trigonometry" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 7 Workbook — Measurement",
    questions: [
      {
        number: 1,
        text: "A solid consists of a cylinder (r = 5 cm, h = 8 cm) with a cone on top (r = 5 cm, h = 3 cm).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":240,\"pad\":58,\"pts\":{\"A\":[-5,0],\"B\":[5,0],\"C\":[5,8],\"D\":[-5,8],\"T\":[0,11],\"M\":[0,8],\"N\":[0,0],\"E\":[6.25,8],\"F\":[6.25,11]},\"seg\":[[\"A\",\"N\"],[\"N\",\"B\",\"or\",null,\"5 cm\"],[\"B\",\"C\",\"ln\",null,\"8 cm\"],[\"D\",\"A\"],[\"D\",\"C\",\"mu dash\"],[\"D\",\"T\"],[\"T\",\"C\"],[\"M\",\"T\",\"mu dash\"],[\"C\",\"E\",\"mu dash\"],[\"T\",\"F\",\"mu dash\"],[\"E\",\"F\",\"ac\",null,\"3 cm\"]],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"T\",\"M\",\"N\",\"E\",\"F\"]}'></div>",
        parts: [
          { label: "a", text: "Calculate the slant height of the cone.", marks: 2 },
          { label: "b", text: "Calculate the total surface area of the combined solid (exclude the shared base).", marks: 5 },
          { label: "c", text: "Calculate the total volume.", marks: 4 }
        ]
      },
      {
        number: 2,
        text: "A sphere has radius 6 cm.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"sphere\",\"w\":200,\"h\":180,\"labels\":{\"r\":\"6 cm\"}}'></div>",
        parts: [
          { label: "a", text: "Find the volume (leave in terms of π).", marks: 2 },
          { label: "b", text: "The radius is increased by 50%. Find the new volume (terms of π).", marks: 3 },
          { label: "c", text: "By what factor has the volume increased?", marks: 2 }
        ]
      },
      { number: 3, text: "<strong>Exam-style question</strong> — A grain silo is a cylinder with a hemisphere on top. The radius is 3 m and the height of the cylindrical part is 10 m. Give answers correct to two decimal places.<div style=\"display:flex;flex-wrap:wrap;gap:4px 24px;justify-content:center\"><div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"dome\":true,\"w\":250,\"h\":250,\"labels\":{\"r\":\"3 m\",\"h\":\"10 m\"}}'></div><div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"pyramid\",\"w\":200,\"h\":190,\"bw\":100,\"hh\":100,\"labels\":{\"l\":\"6 m\",\"h\":\"4 m\"}}'></div></div>", parts: [{ label: "a", text: "Calculate the volume of the silo.", marks: 4 }, { label: "b", text: "Calculate the outside surface area of the silo, excluding the base.", marks: 4 }, { label: "c", text: "A scale model is made in which every length is 1/50 of the real length. Calculate the volume of the model in cm³.", marks: 3 }, { label: "d", text: "A right pyramid has a square base of side 6 m and a perpendicular height of 4 m. Calculate the slant height of a face and the total surface area.", marks: 3 }] }
    ],
    answers: {
      1: {
        a: "l = √(25+9) = √34 ≈ 5.83 cm",
        b: "Bottom circle: 25π; cylinder curved: 80π; cone curved: 5√34·π; Total = (105 + 5√34)π ≈ 421.5 cm²",
        c: "Cylinder: π(25)(8)=200π; Cone: ⅓π(25)(3)=25π; Total=225π≈706.9 cm³"
      },
      2: {
        a: "V = (4/3)π(216) = 288π cm³",
        b: "r=9; V=(4/3)π(729)=972π cm³",
        c: "972π/288π = 3.375 = (3/2)³ = k³ where k=1.5 ✓"
      },
      3: { a: "Cylinder: π(3)²(10) = 90π; hemisphere: ⅔π(3)³ = 18π; total 108π = 339,29 m³", b: "Curved cylinder: 2π(3)(10) = 60π; hemisphere: 2π(3)² = 18π; total 78π = 245,04 m²", c: "Volume factor (1/50)³ = 1/125 000; 339,29 ÷ 125 000 = 0,002714 m³ = 2 714 cm³ (to the nearest cm³)", d: "Slant height = √(4² + 3²) = 5 m; total surface area = 6² + 4 × ½ × 6 × 5 = 36 + 60 = 96 m²" }
    }
  }
});
