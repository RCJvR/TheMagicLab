// Math Magician — Grade 10, Chapter 11
// Trigonometry Part 2 — 2D Problems

MathMagician.registerChapter(11, {
  topics: [
    {
      id: 1100,
      chapter: 11,
      name: "2D trig problems",
      fullName: "Solving two-dimensional problems using trigonometry",
      lesson: {
        heading: "Two-dimensional trigonometry problems",
        sub: "Chapter 11 · Topic 1",
        body: `
          <p>Trigonometry is applied to real-world problems involving <strong>angles of elevation</strong>, <strong>angles of depression</strong>, and problems requiring multiple triangles.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Angles of elevation and depression</div>
            <p>
              <strong>Angle of elevation:</strong> the angle measured <em>upward</em> from the horizontal to the line of sight.<br>
              <strong>Angle of depression:</strong> the angle measured <em>downward</em> from the horizontal to the line of sight.<br><br>
              These are equal (alternate angles) when the observer and object are on a horizontal plane.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Height of a building</div>
            <p>From a point 40 m from the base of a building, the angle of elevation to the top is 32°.<br>
            <span class="math">tan 32° = height/40</span><br>
            <span class="math">height = 40 × tan 32° ≈ 40 × 0.6249 ≈ 25.0 m</span></p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":180,"pts":{"O":[0,0],"B":[40,0],"T":[40,25]},"poly":[["O","B","T","fl"]],"nolab":["O","B","T"],"seg":[["O","B","ln",null,"40 m"],["B","T","ln",null,"h"],["O","T","ac"]],"ra":[["O","B","T"]],"ang":[["B","O","T","32°","gn",28]],"cap":"h = 40 tan 32°"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Strategy for 2D problems</div>
            <p>
              1. Draw a clear diagram.<br>
              2. Label all known and unknown sides and angles.<br>
              3. Identify the right triangle(s).<br>
              4. Apply the appropriate ratio (sin/cos/tan).<br>
              5. Solve for the unknown.<br>
              6. State your answer in context with correct units.
            </p>
          </div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Right Triangle Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter an angle and one side — find the remaining sides using SOH-CAH-TOA.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle θ (°)</div>
                <input id="g10c11ang" type="number" value="32" min="1" max="89"
                  style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Known side</div>
                <select id="g10c11side"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="adj">Adjacent</option>
                  <option value="opp">Opposite</option>
                  <option value="hyp">Hypotenuse</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Length</div>
                <input id="g10c11len" type="number" value="40" min="0.01"
                  style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c11Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g10c11Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(4);}
              function run(){
                const ang=parseFloat(document.getElementById('g10c11ang').value);
                const side=document.getElementById('g10c11side').value;
                const len=parseFloat(document.getElementById('g10c11len').value);
                const out=document.getElementById('g10c11Out');
                if(isNaN(ang)||isNaN(len)||ang<=0||ang>=90||len<=0){out.innerHTML='<span style="color:#fca5a5;">Enter valid angle (1°–89°) and positive length.</span>';return;}
                const rad=ang*Math.PI/180;
                const sinA=Math.sin(rad),cosA=Math.cos(rad),tanA=Math.tan(rad);
                let adj,opp,hyp;
                if(side==='adj'){adj=len;opp=adj*tanA;hyp=adj/cosA;}
                else if(side==='opp'){opp=len;adj=opp/tanA;hyp=opp/sinA;}
                else{hyp=len;opp=hyp*sinA;adj=hyp*cosA;}
                const used=side==='adj'?'tan θ = opp/adj → opp = adj × tan θ\\ncos θ = adj/hyp → hyp = adj/cos θ'
                  :side==='opp'?'tan θ = opp/adj → adj = opp/tan θ\\nsin θ = opp/hyp → hyp = opp/sin θ'
                  :'sin θ = opp/hyp → opp = hyp × sin θ\\ncos θ = adj/hyp → adj = hyp × cos θ';
                let html='<span style="color:rgba(221,225,240,0.62);">θ = '+ang+'°, sin = '+f(sinA)+', cos = '+f(cosA)+', tan = '+f(tanA)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">'+used.replace('\\n','<br><span style="color:rgba(221,225,240,0.62);">')+'</span><br>';
                html+='<span style="color:#6ee7b7;">Adjacent = '+f(adj)+'</span>  <span style="color:#6ee7b7;">Opposite = '+f(opp)+'</span>  <span style="color:#6ee7b7;">Hypotenuse = '+f(hyp)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c11Btn').addEventListener('click',run);
              ['g10c11ang','g10c11len'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>For elevation/depression problems, the angle is always measured from the <strong>horizontal</strong>. The adjacent side is the horizontal distance and the opposite is the vertical height.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: A 6 m ladder makes an angle of 70° with the ground; a 30 m building is 40 m away</div><div class="example-step"><span class="step-num">1</span><span>Height reached: 6 sin 70° = 5,64 m.</span></div><div class="example-step"><span class="step-num">2</span><span>Distance of the foot from the wall: 6 cos 70° = 2,05 m.</span></div><div class="example-step"><span class="step-num">3</span><span>Angle of elevation to the top of the building: tan θ = 30/40 → θ = 36,9°.</span></div><div class="example-step"><span class="step-num">4</span><span>Draw a sketch and mark the right angle before choosing the ratio.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Angles of elevation and depression are measured from the <strong>horizontal</strong>, not from the vertical.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "From the top of a 30 m cliff, the angle of depression to a boat is 28°. The horizontal distance to the boat is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":320,\"h\":190,\"pad\":36,\"pts\":{\"F\":[0,0],\"T\":[0,30],\"C\":[56.421793960389955,0],\"H\":[42.31634547029247,30]},\"seg\":[[\"F\",\"C\",\"ln\",null,null],[\"F\",\"T\",\"ln\",null,\"30 m\"],[\"T\",\"H\",\"mu dash\"],[\"T\",\"C\",\"ac\"]],\"ra\":[[\"T\",\"F\",\"C\"]],\"ang\":[[\"H\",\"T\",\"C\",\"28°\",\"gn\",34]],\"nolab\":[\"F\",\"T\",\"C\",\"H\"]}'></div>",
          options: ["30/tan28°", "30·tan28°", "30·sin28°", "30/sin28°"],
          answer: 0,
          topic: "2D trig problems"
        },
        {
          type: "input",
          text: "A ladder leans against a wall. The ladder is 5 m and makes a 60° angle with the ground. How high up the wall does it reach? (to 1 decimal place)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":230,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[2.5,0],\"C\":[2.5,4.33]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ac\",null,\"5 m\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"60°\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          answer: "4.3",
          altAnswers: ["4,3"],
          topic: "2D trig problems"
        },
        {
          type: "mc",
          text: "The angle of elevation from A to the top of a tower is 45°. If the tower is 20 m tall, the distance from A to the base is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":220,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[20,0],\"C\":[20,20]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"20 m\"],[\"A\",\"C\",\"ac\",null,null]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"45°\",\"gn\",24]],\"nolab\":[\"B\",\"C\"],\"lab\":{\"A\":\"sw\"}}'></div>",
          options: ["20 m", "10 m", "20√2 m", "40 m"],
          answer: 0,
          topic: "2D trig problems"
        },
        {
          type: "mc",
          text: "From the top of a building 50 m high, the angle of depression to a car is 35°. The distance from the base of the building to the car (to nearest metre) is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":190,\"pad\":36,\"pts\":{\"F\":[0,0],\"T\":[0,50],\"C\":[71.40740033710573,0],\"H\":[53.55555025282929,50]},\"seg\":[[\"F\",\"C\",\"ln\",null,null],[\"F\",\"T\",\"ln\",null,\"50 m\"],[\"T\",\"H\",\"mu dash\"],[\"T\",\"C\",\"ac\"]],\"ra\":[[\"T\",\"F\",\"C\"]],\"ang\":[[\"H\",\"T\",\"C\",\"35°\",\"gn\",34]],\"nolab\":[\"F\",\"T\",\"C\",\"H\"]}'></div>",
          options: ["35 m", "71 m", "29 m", "61 m"],
          answer: 1,
          topic: "2D trig problems"
        },
        {
          type: "mc",
          text: "Two people stand on opposite sides of a flagpole. Person A is 8 m away and sees the top at 60°. Person B sees the top at 45°. What equation finds the height h?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":210,\"pad\":30,\"pts\":{\"A\":[0,0],\"F\":[8,0],\"B\":[21.86,0],\"T\":[8,13.86]},\"seg\":[[\"A\",\"F\",\"ln\",null,\"8 m\"],[\"F\",\"B\"],[\"F\",\"T\",\"ln\",null,\"h\"],[\"A\",\"T\",\"ac\"],[\"B\",\"T\",\"ac\"]],\"ra\":[[\"A\",\"F\",\"T\"]],\"ang\":[[\"F\",\"A\",\"T\",\"60°\",\"gn\",20],[\"T\",\"B\",\"F\",\"45°\",\"or\",22]],\"nolab\":[\"F\",\"T\"],\"lab\":{\"A\":\"sw\",\"B\":\"se\"}}'></div>",
          options: ["h = 8·tan60°", "h = 8·sin60°", "h = 8/tan60°", "h = 8·cos60°"],
          answer: 0,
          topic: "2D trig problems"
        },
        {
          type: "input",
          text: "From a point 25 m from the base of a tower, the angle of elevation to the top is 38°. Find the height of the tower, correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":210,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[25,0],\"C\":[25,19.53]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"25 m\"],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ac\",null,null]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"38°\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          answer: "19.53",
          altAnswers: ["19,53"],
          topic: "2D trig problems"
        },
        {
          type: "input",
          text: "A vertical pole 12 m tall casts a horizontal shadow of 9 m. Find the angle of elevation of the sun, correct to 1 decimal place.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":230,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[9,0],\"C\":[9,12]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"9 m\"],[\"B\",\"C\",\"ln\",null,\"12 m\"],[\"A\",\"C\",\"ac\",null,null]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"?\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          answer: "53.1",
          altAnswers: ["53,1", "53.1°"],
          topic: "2D trig problems"
        }
      ]
    },
    {
      id: 1101,
      chapter: 11,
      name: "Multi-triangle problems",
      fullName: "Problems involving two or more triangles",
      lesson: {
        heading: "Problems involving multiple triangles",
        sub: "Chapter 11 · Topic 2",
        body: `
          <p>Some problems require you to work through <strong>two triangles</strong> in sequence, using the answer from the first to solve the second.</p>

          
<div class="mf-fig" data-fig='{"t":"geo","w":320,"h":200,"pts":{"B":[0,0],"A":[20,0],"C":[39.24,0],"T":[39.24,27.47]},"seg":[["B","A","ln",null,"20 m"],["A","C","ln",null,"d"],["C","T","ln",null,"h"],["B","T","ac"],["A","T","ac"]],"ra":[["A","C","T"]],"ang":[["C","B","T","35°","gn",30],["C","A","T","55°","or",22]],"lab":{"B":"sw","A":"s","C":"se","T":"ne"},"cap":"Two right-angled triangles share the height h = CT"}'></div>
<div class="example-box">
            <div class="example-box-title">✏️ Example: Two-triangle problem</div>
            <p>From point A, the angle of elevation to the top (T) of a building is 55°. From point B, which is 20 m further away from the building's base (C), the angle is 35°.<br><br>
            Let BC = 20, AC = d (unknown), CT = h.<br>
            From △ACT: <span class="math">tan 55° = h/d → h = d·tan55°</span><br>
            From △BCT: <span class="math">tan 35° = h/(d+20)</span><br>
            Substitute: <span class="math">d·tan55° = (d+20)·tan35°</span><br>
            <span class="math">d(tan55° − tan35°) = 20·tan35°</span><br>
            <span class="math">d = 20·tan35°/(tan55° − tan35°)</span><br>
            Then h = d·tan55°</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Tip: Carrying exact values</div>
            <p>When solving in two stages, keep the intermediate answer <em>unrounded</em> in your calculator, then round only at the final step.</p>
          </div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Two-Triangle Height Finder</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Two observers at A (closer) and B (further) see the top of a vertical structure. Enter angles of elevation and the distance AB — find the height.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle at A (°)</div><input id="g10c11t2a" type="number" value="55" min="1" max="89" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Angle at B (°)</div><input id="g10c11t2b" type="number" value="35" min="1" max="89" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Distance AB (m)</div><input id="g10c11t2d" type="number" value="20" min="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c11t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g10c11t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(3);}
              function run(){
                const angA=parseFloat(document.getElementById('g10c11t2a').value);
                const angB=parseFloat(document.getElementById('g10c11t2b').value);
                const AB=parseFloat(document.getElementById('g10c11t2d').value);
                const out=document.getElementById('g10c11t2Out');
                if(isNaN(angA)||isNaN(angB)||isNaN(AB)||angA<=angB||angA>=90||angB<=0||AB<=0){
                  out.innerHTML='<span style="color:#fca5a5;">Angle at A must be greater than angle at B (A is closer). Both must be between 1° and 89°.</span>';return;
                }
                const tA=Math.tan(angA*Math.PI/180),tB=Math.tan(angB*Math.PI/180);
                // h = d·tanA·tanB/(tanA − tanB)
                const h=AB*tA*tB/(tA-tB);
                const d=h/tA;
                let html='<span style="color:rgba(221,225,240,0.62);">From △ACT: h = d·tanA → d = h/tanA</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">From △BCT: h = (d+AB)·tanB</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Solving: h = AB·tanA·tanB/(tanA−tanB) = '+AB+'×'+f(tA)+'×'+f(tB)+'/('+f(tA)+'−'+f(tB)+')</span><br>';
                html+='<span style="color:#6ee7b7;">Height = '+f(h)+' m</span>  <span style="color:rgba(221,225,240,0.62);">Distance AC = '+f(d)+' m</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c11t2Btn').addEventListener('click',run);
              ['g10c11t2a','g10c11t2b','g10c11t2d'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>The formula h = d·tanA·tanB/(tanA − tanB) comes from setting up both tan equations and eliminating d algebraically — a key exam technique.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Exam-level worked example: From A the angle of elevation to the top of a tower is 30°. After walking 50 m towards it to B, the angle is 45°</div><div class="example-step"><span class="step-num">1</span><span>Let the height be h. From B: distance to the foot = h/tan 45° = h.</span></div><div class="example-step"><span class="step-num">2</span><span>From A: distance = h/tan 30° = 1,732h.</span></div><div class="example-step"><span class="step-num">3</span><span>AB = 1,732h − h = 50 → 0,732h = 50.</span></div><div class="example-step"><span class="step-num">4</span><span>h = 68,3 m.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Common mistake:</strong> Use the side the two triangles share (the height h) to link them.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "In a two-triangle problem, you must always:",
          options: ["Use the same angle in both triangles", "Find a shared side between the two triangles", "Use sin for one and cos for the other", "Convert to degrees first"],
          answer: 1,
          topic: "Multi-triangle problems"
        },
        {
          type: "mc",
          text: "From A, the elevation to a tower top is 40°. From B (15 m further back), it is 25°. The shared side is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":190,\"pad\":26,\"pts\":{\"B\":[0,0],\"A\":[15,0],\"F\":[33.76,0],\"T\":[33.76,15.74]},\"seg\":[[\"B\",\"A\",\"ln\",null,\"15 m\"],[\"A\",\"F\"],[\"F\",\"T\"],[\"B\",\"T\",\"ac\"],[\"A\",\"T\",\"ac\"]],\"ra\":[[\"A\",\"F\",\"T\"]],\"ang\":[[\"F\",\"B\",\"T\",\"25°\",\"gn\",34],[\"F\",\"A\",\"T\",\"40°\",\"or\",24]],\"nolab\":[\"F\",\"T\"],\"lab\":{\"B\":\"sw\",\"A\":\"s\"}}'></div>",
          options: ["The tower height", "The base from B", "The hypotenuse", "The distance AB"],
          answer: 0,
          topic: "Multi-triangle problems"
        },
        {
          type: "mc",
          text: "A kite string makes 50° with the ground and is 80 m long. Assuming the string is straight, the height of the kite is approximately:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":230,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[51.4,0],\"C\":[51.4,61.3]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"A\",\"C\",\"ac\",null,\"80 m\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"50°\",\"gn\",24]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["51 m", "61 m", "73 m", "80 m"],
          answer: 1,
          topic: "Multi-triangle problems"
        },
        {
          type: "mc",
          text: "When carrying intermediate values in calculator, you should:",
          options: ["Round to 2 decimal places each step", "Round only at the final answer", "Use only special angles", "Convert to radians first"],
          answer: 1,
          topic: "Multi-triangle problems"
        },
        {
          type: "input",
          text: "In a right triangle, which ratio relates the opposite side to the hypotenuse?",
          answer: "sin",
          topic: "Multi-triangle problems"
        },
        {
          type: "input",
          text: "From A, the angle of elevation to the top of a tower is 50°. From B, 15 m further from the tower along the same line, the angle is 30°. Find the height of the tower, correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":190,\"pad\":26,\"pts\":{\"B\":[0,0],\"A\":[15,0],\"F\":[29.1,0],\"T\":[29.1,16.8]},\"seg\":[[\"B\",\"A\",\"ln\",null,\"15 m\"],[\"A\",\"F\"],[\"F\",\"T\"],[\"B\",\"T\",\"ac\"],[\"A\",\"T\",\"ac\"]],\"ra\":[[\"A\",\"F\",\"T\"]],\"ang\":[[\"F\",\"B\",\"T\",\"30°\",\"gn\",34],[\"F\",\"A\",\"T\",\"50°\",\"or\",24]],\"nolab\":[\"F\",\"T\"],\"lab\":{\"B\":\"sw\",\"A\":\"s\"}}'></div>",
          answer: "16.80",
          altAnswers: ["16.8", "16,80", "16,8"],
          topic: "Multi-triangle problems"
        },
        { type: "input", text: "From the top of a 20 m building, the angles of depression to two cars X and Y, in a straight line on the same side of the building, are 45° and 30°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":320,\"h\":180,\"pad\":46,\"pts\":{\"F\":[0,0],\"T\":[0,20],\"X\":[20,0],\"Y\":[34.64,0],\"H\":[16,20]},\"seg\":[[\"F\",\"Y\"],[\"T\",\"H\",\"mu dash\"],[\"T\",\"X\",\"ac dash\"],[\"T\",\"Y\",\"ac dash\"],[\"F\",\"T\",null,null,\"20 m\"]],\"ra\":[[\"T\",\"F\",\"Y\"]],\"ang\":[[\"H\",\"T\",\"X\",\"45°\",null,26],[\"H\",\"T\",\"Y\",\"30°\",\"ac\",64]],\"nolab\":[\"F\",\"T\",\"H\"],\"lab\":{\"X\":\"s\",\"Y\":\"s\"}}'></div>How far apart are the cars, to 2 decimal places? (m)", answer: "14.64", altAnswers: ["14,64"], topic: "Multi-triangle problems" }
      ]
    },
    {
      id: 1102,
      chapter: 11,
      name: "Bearings & navigation problems",
      fullName: "Solving two-dimensional problems involving compass bearings",
      lesson: {
        heading: "Bearings and navigation problems",
        sub: "Chapter 11 · Topic 3",
        body: `
          <p>A <strong>bearing</strong> is a way of describing direction as an angle measured <em>clockwise from North</em>, always written as three digits (e.g. 035°, 270°).</p>

          <div class="def-box">
            <div class="def-box-title">📖 Reading and using bearings</div>
            <p>
              • North = 000°, East = 090°, South = 180°, West = 270°.<br>
              • A bearing of 060° means 60° clockwise from North.<br>
              • To find the return (back) bearing, add 180° if the original bearing is under 180°, or subtract 180° if it is 180° or more.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":200,"h":200,"view":[-4.5,-4.5,4.5,4.5],"pts":{"P":[0,0],"N":[0,4],"D":[3.19,2.41],"E":[4,0],"S":[0,-4],"W":[-4,0]},"seg":[["P","N","ln",">"],["P","E","mu"],["P","S","mu"],["P","W","mu"],["P","D","ac",">"]],"ang":[["N","P","D","053°","gn",26]],"lab":{"N":"n","E":"e","S":"s","W":"w","P":"sw"},"nolab":["D"],"cap":"A bearing is measured clockwise from North, with three digits"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Strategy for bearing problems</div>
            <p>
              1. Draw a diagram with compass directions marked at each point.<br>
              2. Convert bearings into angles inside the triangle formed by the paths (often using co-interior or alternate angle facts, since North lines at different points are parallel).<br>
              3. Apply right-angled trigonometry (or split into right triangles) to find the unknown distance or angle.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example</div>
            <p>A ship sails from port P on a bearing of 090° (due East) for 40 km to point Q. From Q, it's known that the bearing back to P is 270°.<br>
            A hiker at P wants the bearing of a mountain M, due North of Q at a distance of 30 km.<br>
            Since PQ ⊥ QM (P→Q is East, Q→M is North), △PQM is right-angled at Q.<br>
            <span class="math">tan(∠QPM) = 30/40 = 0.75 → ∠QPM ≈ 36.87°</span><br>
            Bearing of M from P = 090° − 36.87° ≈ 053.1°</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":330,"h":220,"pad":44,"pts":{"P":[0,0],"Q":[40,0],"M":[40,30],"N":[0,22]},"seg":[["P","Q","ln",null,"40 km"],["Q","M","ln",null,"30 km"],["P","M","ac"],["P","N","ln",">"]],"ra":[["P","Q","M"]],"ang":[["N","P","M","053,1°","gn",30]],"lab":{"N":"n","P":"sw","Q":"se","M":"ne"}}'></div>


          <div class="example-box"><div class="example-box-title">✏️ Example: How far north and how far east? A ship sails 20 km on a bearing of 035°</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":240,"pts":{"O":[0,0],"N":[0,19],"P":[11.47,16.38],"E":[0,16.38]},"seg":[["O","N","ln","&gt;"],["O","P","ac",null,"20 km"],["E","P","mu dash"]],"ra":[["O","E","P"]],"ang":[["P","O","N","35°","gn",34]],"nolab":["E","O","P"],"lab":{"N":"n"},"txt":[[5.6,17.2,"E","len"],[-1.8,8,"N","len"]]}'></div><div class="example-step"><span class="step-num">1</span><span>The bearing is measured from north, so the north part is next to the 35° angle: 20 cos 35° = 16,38 km.</span></div><div class="example-step"><span class="step-num">2</span><span>The east part is opposite the angle: 20 sin 35° = 11,47 km.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>If two bearings differ by 90°, the path makes a right-angle turn and you can use Pythagoras. For 7 km on 040° and then 24 km on 130°, the distance from the start is √(7² + 24²) = 25 km.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Right-Angle Bearing Solver</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">A person travels East then North (a right-angle turn) — enter both distances to find the direct distance and the bearing back to the start.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">East leg (km)</div><input id="g10c11bE" type="number" value="40" min="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">North leg (km)</div><input id="g10c11bN" type="number" value="30" min="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c11bBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Solve</button>
            </div>
            <div id="g10c11bOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(2);}
              function run(){
                const E=parseFloat(document.getElementById('g10c11bE').value);
                const N=parseFloat(document.getElementById('g10c11bN').value);
                const out=document.getElementById('g10c11bOut');
                if(isNaN(E)||isNaN(N)||E<=0||N<=0){out.innerHTML='<span style="color:#fca5a5;">Enter two positive distances.</span>';return;}
                const dist=Math.sqrt(E*E+N*N);
                const angleFromEast=Math.atan2(N,E)*180/Math.PI; // angle above the East line at start
                const bearingOut=90-angleFromEast; // bearing of final point from start
                const bearingBack=(bearingOut+180)%360;
                let html='<span style="color:rgba(221,225,240,0.62);">Direct distance = √(E²+N²) = √('+E+'²+'+N+'²) = </span><span style="color:#6ee7b7;">'+f(dist)+' km</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Angle above East line = tan⁻¹('+N+'/'+E+') ≈ '+f(angleFromEast)+'°</span><br>';
                html+='<span style="color:#6ee7b7;">Bearing of finish point from start ≈ '+f(bearingOut)+'°</span>  ';
                html+='<span style="color:#fcd34d;">Bearing back to start ≈ '+f(bearingBack)+'°</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c11bBtn').addEventListener('click',run);
              ['g10c11bE','g10c11bN'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>North lines drawn at two different points are parallel — this lets you use alternate/co-interior angle facts to transfer a bearing angle into a usable triangle angle.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "A bearing of 135° means the direction is:",
          options: ["Due South", "South-East", "North-East", "South-West"],
          answer: 1,
          topic: "Bearings & navigation problems"
        },
        {
          type: "mc",
          text: "If the bearing from A to B is 050°, the bearing from B to A (the return bearing) is:",
          options: ["050°", "130°", "230°", "310°"],
          answer: 2,
          topic: "Bearings & navigation problems"
        },
        {
          type: "input",
          text: "A hiker walks 60 km East then 25 km North. Find the direct distance back to the start (to 1 decimal place).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":52,\"pts\":{\"S\":[0,0],\"P\":[60,0],\"Q\":[60,25],\"N\":[0,30],\"M\":[60,13.5]},\"seg\":[[\"S\",\"P\",\"ac\",null,\"60 km\"],[\"P\",\"Q\",\"ac\",null,\"25 km\"],[\"S\",\"Q\",\"mu dash\"],[\"S\",\"N\",\"ln\",\"&gt;\"]],\"nolab\":[\"P\",\"Q\",\"M\",\"S\"],\"lab\":{\"N\":\"n\"},\"ra\":[[\"S\",\"P\",\"Q\"]]}'></div>",
          answer: "65.0",
          altAnswers: ["65", "65,0"],
          topic: "Bearings & navigation problems"
        },
        {
          type: "mc",
          text: "A ship travels 50 km on a bearing of 090° then 50 km on a bearing of 000°. The angle between its outbound leg and its final position (as seen from the start), measured from East towards North, is closest to:",
          options: ["30°", "45°", "60°", "90°"],
          answer: 1,
          topic: "Bearings & navigation problems"
        },
        {
          type: "mc",
          text: "Two towns' North lines are used in a bearing problem. Why can alternate angles be used between them?",
          options: ["The North lines are perpendicular", "The North lines are parallel", "The towns are the same distance from the equator", "Bearings are always less than 180°"],
          answer: 1,
          topic: "Bearings & navigation problems"
        },
        {
          type: "input",
          text: "A hiker walks 18 km on a bearing of 060°, then 24 km on a bearing of 150° (a right-angle turn). Find the direct distance from the start to the final point.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":250,\"pad\":52,\"pts\":{\"S\":[0,0],\"P\":[15.59,9],\"Q\":[27.59,-11.78],\"N\":[0,12],\"M\":[15.59,17.4]},\"seg\":[[\"S\",\"P\",\"ac\",null,null],[\"P\",\"Q\",\"ac\",null,\"24 km\"],[\"S\",\"Q\",\"mu dash\"],[\"S\",\"N\",\"ln\",\"&gt;\"],[\"P\",\"M\",\"ln\",\"&gt;\"]],\"nolab\":[\"P\",\"Q\",\"M\",\"S\"],\"lab\":{\"N\":\"n\"},\"ang\":[[\"P\",\"S\",\"N\",\"60°\",\"gn\",22]],\"ra\":[[\"S\",\"P\",\"Q\"]],\"txt\":[[10.4,3.2,\"18 km\",\"len\"]]}'></div>",
          answer: "30",
          altAnswers: ["30 km", "30.0"],
          topic: "Bearings & navigation problems"
        },
        {
          type: "input",
          text: "A ship sails 45 km on a bearing of 090°, then 28 km on a bearing of 000°. Find the bearing of the final position from the start point, to the nearest degree.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":200,\"pad\":52,\"pts\":{\"S\":[0,0],\"P\":[45,0],\"Q\":[45,28],\"N\":[0,30],\"M\":[45,13.5]},\"seg\":[[\"S\",\"P\",\"ac\",null,\"45 km\"],[\"P\",\"Q\",\"ac\",null,\"28 km\"],[\"S\",\"Q\",\"mu dash\"],[\"S\",\"N\",\"ln\",\"&gt;\"]],\"nolab\":[\"P\",\"Q\",\"M\",\"S\"],\"lab\":{\"N\":\"n\"},\"ang\":[[\"Q\",\"S\",\"N\",\"?\",\"gn\",24]],\"ra\":[[\"S\",\"P\",\"Q\"]]}'></div>",
          answer: "058",
          altAnswers: ["58", "058°", "58°"],
          topic: "Bearings & navigation problems"
        },
        { type: "input", text: "A ship sails 10 km on a bearing of 060° and then 10 km on a bearing of 150°. How far is it from its starting point, to 2 decimal places? (km)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":210,\"pad\":52,\"pts\":{\"S\":[0,0],\"P\":[8.66,5],\"Q\":[13.66,-3.66],\"N\":[0,6.5],\"M\":[8.66,8.9]},\"seg\":[[\"S\",\"P\",\"ac\",null,null],[\"P\",\"Q\",\"ac\",null,\"10 km\"],[\"S\",\"Q\",\"mu dash\"],[\"S\",\"N\",\"ln\",\"&gt;\"],[\"P\",\"M\",\"ln\",\"&gt;\"]],\"nolab\":[\"P\",\"Q\",\"M\",\"S\"],\"lab\":{\"N\":\"n\"},\"ang\":[[\"P\",\"S\",\"N\",\"60°\",\"gn\",22]],\"ra\":[[\"S\",\"P\",\"Q\"]],\"txt\":[[5.9,1.7,\"10 km\",\"len\"]]}'></div>", answer: "14.14", altAnswers: ["14,14"], topic: "Bearings & navigation problems" }
      ]
    },
    {
      id: 1103,
      chapter: 11,
      name: "Mixed 2D trigonometry applications",
      fullName: "Combining elevation, depression, and multi-triangle techniques in mixed problems",
      lesson: {
        heading: "Mixed 2D trigonometry applications",
        sub: "Chapter 11 · Topic 4",
        body: `
          <p>Exam problems often combine several ideas at once — elevation and depression, two triangles, and sometimes the sine or cosine rule extended informally through right-angled splitting.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Recognising the right approach</div>
            <p>
              • If ONE right triangle and one unknown → use SOH-CAH-TOA directly.<br>
              • If TWO triangles share a common side or angle → set up two equations and solve simultaneously (as in the flagpole/two-triangle method).<br>
              • If a problem gives both an angle of elevation and an angle of depression from the same point → the two angles combine to give the full angle between the lines of sight.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Example: Elevation and depression together</div>
            <p>From the top of a 45 m tower, the angle of elevation to the top of a taller building is 20°, and the angle of depression to the base of the same building is 35°. The buildings are on level ground.<br>
            Horizontal distance: <span class="math">tan35° = 45/d → d = 45/tan35° ≈ 64.26 m</span><br>
            Extra height above tower level: <span class="math">tan20° = h/d → h = 64.26 × tan20° ≈ 23.39 m</span><br>
            Total building height ≈ 45 + 23.39 ≈ 68.39 m</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":300,"h":240,"pts":{"F":[0,0],"A":[0,45],"B":[64.26,0],"T":[64.26,68.39],"H":[64.26,45]},"seg":[["F","A","ln",null,"45 m"],["F","B","ln",null,"d"],["B","T"],["A","T","ac"],["A","B","ac"],["A","H","mu dash"]],"ang":[["H","A","T","20°","gn",28],["H","A","B","35°","hl",22]],"lab":{"F":"sw","A":"nw","B":"se","T":"ne","H":"e"},"cap":"The horizontal line AH splits the angles: 20° up, 35° down"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 The classic "two flagpoles" problem</div>
            <p>Two flagpoles of different heights stand a known distance apart, connected by two ropes crossing between the top of each pole and the foot of the other. The height at which the ropes cross can be found using similar triangles: <span class="math">height = (h₁ × h₂)/(h₁ + h₂)</span>, independent of the distance between the poles!</p>
          </div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Two Flagpoles — Rope Crossing Height</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Enter the heights of two flagpoles — find where two ropes (top-to-foot) crossing between them intersect.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Pole 1 height (m)</div><input id="g10c11fh1" type="number" value="10" min="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Pole 2 height (m)</div><input id="g10c11fh2" type="number" value="15" min="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Distance apart (m)</div><input id="g10c11fd" type="number" value="30" min="0.1" style="width:85px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c11fBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Calculate</button>
            </div>
            <div id="g10c11fOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(3);}
              function run(){
                const h1=parseFloat(document.getElementById('g10c11fh1').value);
                const h2=parseFloat(document.getElementById('g10c11fh2').value);
                const d=parseFloat(document.getElementById('g10c11fd').value);
                const out=document.getElementById('g10c11fOut');
                if([h1,h2,d].some(isNaN)||h1<=0||h2<=0||d<=0){out.innerHTML='<span style="color:#fca5a5;">Enter three positive values.</span>';return;}
                const h=(h1*h2)/(h1+h2);
                let html='<span style="color:rgba(221,225,240,0.62);">height = (h₁×h₂)/(h₁+h₂) = ('+h1+'×'+h2+')/('+h1+'+'+h2+')</span><br>';
                html+='<span style="color:#6ee7b7;">Crossing height ≈ '+f(h)+' m</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">— notice this does NOT depend on the distance apart ('+d+' m had no effect)!</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c11fBtn').addEventListener('click',run);
              ['g10c11fh1','g10c11fh2','g10c11fd'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>The flagpole-crossing-height formula surprises many learners because the distance between the poles cancels out algebraically — always check whether a "obviously needed" value actually cancels before assuming you're missing information.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Two flagpoles are 12 m and 8 m tall. Ropes connect the top of each to the foot of the other. The height where they cross is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":220,\"pad\":46,\"pts\":{\"A\":[0,0],\"B\":[24,0],\"P\":[0,12],\"Q\":[24,8],\"X\":[14.4,4.8],\"Y\":[14.4,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"P\",\"ln\",null,\"12 m\"],[\"B\",\"Q\",\"ln\",null,\"8 m\"],[\"P\",\"B\",\"ac\"],[\"Q\",\"A\",\"ac\"],[\"X\",\"Y\",\"mu dash\"]],\"nolab\":[\"A\",\"B\",\"P\",\"Q\",\"X\",\"Y\"],\"txt\":[[15.8,2,\"h\",\"ac\"]]}'></div>",
          options: ["4.8 m", "10 m", "6 m", "20 m"],
          answer: 0,
          topic: "Mixed 2D trigonometry applications"
        },
        {
          type: "mc",
          text: "From a 50 m tower, the angle of depression to the base of a nearby building is 40°, and the angle of elevation to its top is 15°. Which two right triangles are needed?",
          options: ["Only one — they use the same triangle", "One triangle for the horizontal distance, another for the extra height above the tower", "Neither — use the sine rule only", "The building height cannot be found"],
          answer: 1,
          topic: "Mixed 2D trigonometry applications"
        },
        {
          type: "input",
          text: "Two flagpoles are 20 m and 30 m tall. Find the height (in m, to 1 decimal place) where the connecting ropes cross.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":220,\"pad\":46,\"pts\":{\"A\":[0,0],\"B\":[24,0],\"P\":[0,20],\"Q\":[24,30],\"X\":[9.6,12],\"Y\":[9.6,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"P\",\"ln\",null,\"20 m\"],[\"B\",\"Q\",\"ln\",null,\"30 m\"],[\"P\",\"B\",\"ac\"],[\"Q\",\"A\",\"ac\"],[\"X\",\"Y\",\"mu dash\"]],\"nolab\":[\"A\",\"B\",\"P\",\"Q\",\"X\",\"Y\"],\"txt\":[[11,5.6,\"h\",\"ac\"]]}'></div>",
          answer: "12.0",
          altAnswers: ["12", "12,0"],
          topic: "Mixed 2D trigonometry applications"
        },
        {
          type: "mc",
          text: "In the flagpole-crossing problem, the distance between the poles:",
          options: ["Must be measured first", "Cancels out of the final height formula", "Doubles the crossing height", "Is needed to find which rope is longer"],
          answer: 1,
          topic: "Mixed 2D trigonometry applications"
        },
        {
          type: "mc",
          text: "From the top of a cliff, the angle of depression to a boat is 25° and to a second boat further out is 12°. To find the distance between the boats, you should:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":330,\"h\":130,\"pad\":26,\"pts\":{\"F\":[0,0],\"T\":[0,20],\"A\":[42.89,0],\"B\":[94.09,0],\"H\":[60,20]},\"seg\":[[\"F\",\"B\"],[\"F\",\"T\"],[\"T\",\"H\",\"mu dash\"],[\"T\",\"A\",\"ac\"],[\"T\",\"B\",\"ac\"]],\"ra\":[[\"T\",\"F\",\"B\"]],\"ang\":[[\"H\",\"T\",\"A\",\"\",\"gn\",36],[\"H\",\"T\",\"B\",\"12°\",\"or\",84]],\"txt\":[[11,9.4,\"25°\",\"gn\"]],\"nolab\":[\"F\",\"T\",\"A\",\"B\",\"H\"],\"dots\":[\"A\",\"B\"]}'></div>",
          options: ["Subtract the two horizontal distances found separately", "Add the two angles", "Use only the closer boat's data", "Multiply the two tangent ratios"],
          answer: 0,
          topic: "Mixed 2D trigonometry applications"
        },
        {
          type: "input",
          text: "From the top of a 36 m tower, the angle of depression to the base of a nearby building is 32°, and the angle of elevation to the top of the same building is 18°. Find the total height of the building, correct to 2 decimal places.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":260,\"pad\":34,\"pts\":{\"F\":[0,0],\"T\":[0,36],\"B\":[57.61,0],\"C\":[57.61,54.72],\"H\":[57.61,36]},\"seg\":[[\"F\",\"B\"],[\"F\",\"T\",\"ln\",null,\"36 m\"],[\"B\",\"C\"],[\"T\",\"H\",\"mu dash\"],[\"T\",\"B\",\"ac\"],[\"T\",\"C\",\"ac\"]],\"ra\":[[\"T\",\"F\",\"B\"],[\"T\",\"H\",\"C\"]],\"ang\":[[\"H\",\"T\",\"C\",\"18°\",\"or\",44],[\"H\",\"T\",\"B\",\"32°\",\"gn\",30]],\"nolab\":[\"F\",\"T\",\"B\",\"C\",\"H\"]}'></div>",
          answer: "54.72",
          altAnswers: ["54,72"],
          topic: "Mixed 2D trigonometry applications"
        },
        { type: "input", text: "A 6 m flagpole stands on top of a building. From a point A on the ground, 30 m from the foot of the building, the angle of elevation to the top of the pole is 35°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":220,\"pts\":{\"F\":[0,0],\"T\":[0,15],\"P\":[0,21],\"A\":[30,0],\"W\":[-5,0],\"V\":[-5,15]},\"poly\":[[\"W\",\"F\",\"T\",\"V\",\"fl\"]],\"seg\":[[\"A\",\"F\",null,null,\"30 m\"],[\"T\",\"P\",\"hl\",null,\"6 m\"],[\"A\",\"P\",\"ac dash\"]],\"ra\":[[\"A\",\"F\",\"T\"]],\"ang\":[[\"F\",\"A\",\"P\",\"35°\"]],\"nolab\":[\"W\",\"V\",\"F\",\"T\"],\"lab\":{\"P\":\"n\"}}'></div>Find the height of the building, to 2 decimal places. (m)", answer: "15.01", altAnswers: ["15,01"], topic: "Mixed 2D trigonometry applications" }
      ]
    }
  ],
  workbook: {
    title: "Chapter 11 Workbook — Trigonometry Part 2",
    questions: [
      {
        number: 1,
        text: "A pilot flying at 3 500 m altitude sees an airport at an angle of depression of 18°.",
        parts: [
          { label: "a", text: "Draw a diagram.", marks: 2 },
          { label: "b", text: "Calculate the horizontal distance from the plane to the airport (to the nearest metre).", marks: 3 }
        ]
      },
      {
        number: 2,
        text: "From point A on level ground, the angle of elevation to the top of a vertical tower BC is 48°. Point A is 25 m from the base B.",
        parts: [
          { label: "a", text: "Find the height of the tower (to 2 decimal places).", marks: 3 },
          { label: "b", text: "Point D is on the same line as A and B, on the other side of B, 10 m from B. Find the angle of elevation from D to the top of the tower.", marks: 4 }
        ]
      },
      {
        number: 3,
        text: "From the top of a cliff 60 m high, two boats A and B are observed in the sea. Boat A has angle of depression 42°, boat B has angle of depression 28°. Boats A and B are on the same side of the cliff in a straight line.",
        parts: [
          { label: "a", text: "Find the distance from the base of the cliff to boat A.", marks: 3 },
          { label: "b", text: "Find the distance from the base of the cliff to boat B.", marks: 3 },
          { label: "c", text: "Find the distance between the two boats.", marks: 1 }
        ]
      },
      { number: 4, text: "<strong>Exam-style question</strong> — From the top of a building 40 m high, the angle of depression of a car on the level ground is 28°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":360,\"h\":200,\"pad\":40,\"pts\":{\"F\":[0,0],\"T\":[0,40],\"H\":[75.22905861385328,40],\"C\":[75.22905861385328,0],\"D\":[40,0]},\"seg\":[[\"F\",\"C\"],[\"F\",\"T\",\"ln\",null,\"40 m\"],[\"T\",\"H\",\"mu dash\"],[\"T\",\"C\",\"ac\"],[\"T\",\"D\",\"or\"]],\"ra\":[[\"T\",\"F\",\"C\"]],\"ang\":[[\"H\",\"T\",\"C\",\"28°\",\"ac\",95],[\"H\",\"T\",\"D\",\"45°\",\"or\",40]],\"dots\":[\"C\",\"D\"],\"nolab\":[\"H\"],\"lab\":{\"F\":\"sw\",\"T\":\"nw\",\"C\":\"s\",\"D\":\"s\"}}'></div>", parts: [{ label: "a", text: "Calculate the horizontal distance from the foot of the building to the car.", marks: 3 }, { label: "b", text: "The car drives straight towards the building until the angle of depression is 45°. How far did the car travel?", marks: 3 }, { label: "c", text: "A ship sails 12 km on a bearing of 060°. How far north and how far east of its starting point is it?", marks: 4 }, { label: "d", text: "Explain the difference between an angle of elevation and an angle of depression.", marks: 2 }, { label: "e", text: "A ramp 3 m long rises 0,5 m. Calculate the angle the ramp makes with the horizontal.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "Right triangle: horizontal distance from directly below plane to airport",
        b: "tan18° = 3500/d → d = 3500/tan18° ≈ 10 772 m"
      },
      2: {
        a: "tan48° = BC/25 → BC = 25×tan48° ≈ 27.77 m",
        b: "DB = 10 m, so tan θ = 27.77/10 → θ ≈ 70.2°"
      },
      3: {
        a: "tan42° = 60/dA → dA = 60/tan42° ≈ 66.64 m",
        b: "tan28° = 60/dB → dB = 60/tan28° ≈ 112.84 m",
        c: "AB = 112.84 − 66.64 ≈ 46.20 m"
      },
      4: { a: "tan 28° = 40/d → d = 40/tan 28° = 75,23 m", b: "At 45°: d = 40/tan 45° = 40 m; distance travelled = 75,23 − 40 = 35,23 m", c: "North: 12 cos 60° = 6 km; east: 12 sin 60° = 10,39 km", d: "Both are measured from the horizontal: an angle of elevation is measured upwards to an object above the observer, an angle of depression downwards to an object below", e: "sin θ = 0,5/3 → θ = 9,6°" }
    }
  }
});
