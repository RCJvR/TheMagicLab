// Math Magician — Graad 12, Hoofstuk 4
// Trigonometrie — Saamgestelde Hoeke en Dubbelhoeke

MathMagician.registerChapter(4, {
  topics: [
    {
      id: 400,
      chapter: 4,
      name: "Saamgestelde-hoek-identiteite",
      fullName: "Saamgestelde-hoek-identiteite en hul bewyse",
      lesson: {
        heading: "Saamgestelde-hoek-identiteite",
        sub: "Hoofstuk 4 · Onderwerp 1",
        body: `
          <p>Graad 12-trigonometrie stel die <strong>saamgestelde-hoekformules</strong> bekend — die kragtigste gereedskap in die trig-gereedskapskis, gebruik om sin/cos van somme en verskille van hoeke uit te brei.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Saamgestelde-hoek-identiteite (op formuleblad gegee)</div>
            <p>
              <span class="math">sin(α ± β) = sinα·cosβ ± cosα·sinβ</span><br>
              <span class="math">cos(α + β) = cosα·cosβ − sinα·sinβ</span><br>
              <span class="math">cos(α − β) = cosα·cosβ + sinα·sinβ</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Dubbelhoek-identiteite (afgelei)</div>
            <p>
              Stel β = α in die saamgestelde formules:<br>
              <span class="math">sin(2α) = 2sinα·cosα</span><br>
              <span class="math">cos(2α) = cos²α − sin²α = 1 − 2sin²α = 2cos²α − 1</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Presiese waarde</div>
            <p>Evalueer sin 75° sonder 'n sakrekenaar:<br>
            <span class="math">sin 75° = sin(45° + 30°) = sin45°cos30° + cos45°sin30°</span><br>
            <span class="math">= (√2/2)(√3/2) + (√2/2)(½) = √6/4 + √2/4 = (√6 + √2)/4</span></p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Bewys 'n identiteit</div>
            
            <div class="example-step"><span class="step-num">1</span><span>Bewys: sin(x + 30°) + sin(x − 30°) = √3 sin x</span></div>
            <div class="example-step"><span class="step-num">2</span><span>LK = (sin x cos 30° + cos x sin 30°) + (sin x cos 30° − cos x sin 30°)</span></div>
            <div class="example-step"><span class="step-num">3</span><span>= 2 sin x cos 30° = 2 sin x · (√3/2) = √3 sin x = RK ✓</span></div>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Waar kom cos(α − β) vandaan?</div><div class="mf-fig" data-fig='{"t":"geo","w":280,"h":270,"view":[-1.3,-1.3,1.4,1.4],"axes":{"o":false},"pts":{"O":[0,0],"P":[0.139,0.99],"Q":[0.99,0.139]},"seg":[["O","P"],["O","Q"],["P","Q","ac"]],"circ":[["O",1]],"ang":[["Q","O","P","α − β","gn",20]],"lab":{"O":"sw","P":"ne","Q":"ne"},"dots":["P","Q"]}'></div><div class="example-step"><span class="step-num">1</span><span>P en Q lê op ’n sirkel met radius 1: P(cos α; sin α) en Q(cos β; sin β). Die hoek tussen OP en OQ is α − β.</span></div><div class="example-step"><span class="step-num">2</span><span>Afstandsformule: PQ² = (cos α − cos β)² + (sin α − sin β)² = 2 − 2(cos α cos β + sin α sin β).</span></div><div class="example-step"><span class="step-num">3</span><span>Kosinusreël in △OPQ: PQ² = 1² + 1² − 2(1)(1)cos(α − β) = 2 − 2cos(α − β).</span></div><div class="example-step"><span class="step-num">4</span><span>Die twee antwoorde is gelyk, dus is cos(α − β) = cos α cos β + sin α sin β.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Kry die ander formules uit cos(α − β)</div><div class="example-step"><span class="step-num">1</span><span>cos(α + β) = cos(α − (−β)) = cos α cos(−β) + sin α sin(−β) = cos α cos β − sin α sin β.</span></div><div class="example-step"><span class="step-num">2</span><span>sin(α + β) = cos(90° − (α + β)) = cos((90° − α) − β).</span></div><div class="example-step"><span class="step-num">3</span><span>= cos(90° − α) cos β + sin(90° − α) sin β = sin α cos β + cos α sin β.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Van een verhouding na die ander: sin α = 5/13 en cos β = 4/5, met α en β skerp</div><div class="mf-fig" data-fig='{"t":"geo","w":340,"h":150,"pad":26,"pts":{"A":[0,0],"B":[12,0],"C":[12,5],"D":[15.5,0],"E":[23.5,0],"F":[23.5,6]},"poly":[["A","B","C","fl"],["D","E","F","fl"]],"seg":[["A","B","ln",null,null],["B","C","ln",null,"5"],["A","C","ac",null,"13"],["D","E","ln",null,"4"],["E","F","ln",null,null],["D","F","ac",null,"5"]],"ra":[["A","B","C"],["D","E","F"]],"ang":[["B","A","C","α","gn",26],["E","D","F","β","gn",26]],"nolab":["A","B","C","D","E","F"]}'></div><div class="example-step"><span class="step-num">1</span><span>Pythagoras in die eerste driehoek: 13² − 5² = 144, dus is die derde sy 12 en cos α = 12/13.</span></div><div class="example-step"><span class="step-num">2</span><span>In die tweede driehoek: 5² − 4² = 9, dus is sin β = 3/5.</span></div><div class="example-step"><span class="step-num">3</span><span>sin 2α = 2 sin α cos α = 2 × 5/13 × 12/13 = 120/169.</span></div><div class="example-step"><span class="step-num">4</span><span>cos(α + β) = 12/13 × 4/5 − 5/13 × 3/5 = 48/65 − 15/65 = 33/65.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Gebruik ’n formule agteruit: cos 70° cos 10° + sin 70° sin 10°</div><div class="example-step"><span class="step-num">1</span><span>Dit lyk soos cos α cos β + sin α sin β, wat cos(α − β) is.</span></div><div class="example-step"><span class="step-num">2</span><span>= cos(70° − 10°) = cos 60° = ½.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Saamgestelde- & Dubbelhoek-Sakrekenaar</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer hoeke α en β in — brei sin(α±β), cos(α±β), en dubbelhoekvorme uit.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">α (°)</div><input id="g12c4a" type="number" value="45" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">β (°)</div><input id="g12c4b" type="number" value="30" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Brei uit</button>
            </div>
            <div id="g12c4Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function d2r(d){return d*π/180;}
              function f(n){return n.toFixed(6);}
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const αd=gv('g12c4a'),βd=gv('g12c4b');
                const out=document.getElementById('g12c4Out');
                if(isNaN(αd)||isNaN(βd)){out.innerHTML='<span style="color:#fca5a5;">Voer hoeke α en β in.</span>';return;}
                const α=d2r(αd),β=d2r(βd);
                const sinα=Math.sin(α),cosα=Math.cos(α),sinβ=Math.sin(β),cosβ=Math.cos(β);
                let html='<span style="color:rgba(221,225,240,0.62);">α = '+αd+'°, β = '+βd+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">sin(α+β) = sinα·cosβ+cosα·sinβ = '+f(sinα)+'·'+f(cosβ)+'+'+f(cosα)+'·'+f(sinβ)+'</span>';
                html+='  <span style="color:#6ee7b7;">= '+f(sinα*cosβ+cosα*sinβ)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">sin(α−β) = sinα·cosβ−cosα·sinβ</span>  <span style="color:#6ee7b7;">= '+f(sinα*cosβ-cosα*sinβ)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">cos(α+β) = cosα·cosβ−sinα·sinβ</span>  <span style="color:#6ee7b7;">= '+f(cosα*cosβ-sinα*sinβ)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">cos(α−β) = cosα·cosβ+sinα·sinβ</span>  <span style="color:#6ee7b7;">= '+f(cosα*cosβ+sinα*sinβ)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">— Dubbelhoek (met α) —</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">sin(2α) = 2sinα·cosα</span>  <span style="color:#fcd34d;">= '+f(2*sinα*cosα)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">cos(2α) = cos²α−sin²α = 1−2sin²α = 2cos²α−1</span>  <span style="color:#fcd34d;">= '+f(cosα*cosα-sinα*sinα)+'</span>';
                out.innerHTML=html;
              }
              ['g12c4a','g12c4b'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c4Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Bepaal cos 75° sonder ’n sakrekenaar, en bewys sin(A + B) − sin(A − B) = 2 cos A sin B</div><div class="example-step"><span class="step-num">1</span><span>cos 75° = cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30°.</span></div><div class="example-step"><span class="step-num">2</span><span>= (√2/2)(√3/2) − (√2/2)(½) = (√6 − √2)/4.</span></div><div class="example-step"><span class="step-num">3</span><span>LK = (sin A cos B + cos A sin B) − (sin A cos B − cos A sin B).</span></div><div class="example-step"><span class="step-num">4</span><span>= 2 cos A sin B = RK.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> cos(A + B) is <strong>nie</strong> cos A + cos B nie. Gebruik altyd die uitbreidingsformule.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "cos(A − B) = ", options: ["cosAcosB − sinAsinB", "cosAcosB + sinAsinB", "sinAcosB + cosAsinB", "cosA − cosB"], answer: 1, topic: "Saamgestelde-hoek-identiteite" },
        { type: "mc", text: "sin(2θ) anders uitgedruk:", options: ["sin²θ − cos²θ", "2sinθcosθ", "cos²θ − sin²θ", "2cos²θ − 1"], answer: 1, topic: "Saamgestelde-hoek-identiteite" },
        { type: "mc", text: "Presiese waarde van cos 15° = cos(45° − 30°):", options: ["(√6+√2)/4", "(√6−√2)/4", "(√3+1)/4", "(√3−1)/4"], answer: 0, topic: "Saamgestelde-hoek-identiteite" },
        { type: "mc", text: "cos(2x) uitgedruk slegs in terme van sinx:", options: ["2cos²x−1", "1−2sin²x", "cos²x−sin²x", "2sinxcosx"], answer: 1, topic: "Saamgestelde-hoek-identiteite" },
        { type: "input", text: "As sinα = 3/5 (α skerp), bepaal sin(2α).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":170,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[4,0],\"C\":[4,3]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,\"3\"],[\"A\",\"C\",\"ac\",null,\"5\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"ang\":[[\"B\",\"A\",\"C\",\"α\",\"gn\",30]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>", answer: "24/25", topic: "Saamgestelde-hoek-identiteite" },
        { type: "input", text: "As sinA = 3/5 en cosB = 12/13, met A en B albei skerp, bepaal sin(A+B) as 'n breuk.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":340,\"h\":150,\"pad\":26,\"pts\":{\"A\":[0,0],\"B\":[8,0],\"C\":[8,6],\"D\":[11.5,0],\"E\":[23.5,0],\"F\":[23.5,5]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"],[\"D\",\"E\",\"F\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"3\"],[\"A\",\"C\",\"ac\",null,\"5\"],[\"D\",\"E\",\"ln\",null,\"12\"],[\"E\",\"F\",\"ln\",null,null],[\"D\",\"F\",\"ac\",null,\"13\"]],\"ra\":[[\"A\",\"B\",\"C\"],[\"D\",\"E\",\"F\"]],\"ang\":[[\"B\",\"A\",\"C\",\"A\",\"gn\",26],[\"E\",\"D\",\"F\",\"B\",\"gn\",26]],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\"]}'></div>", answer: "56/65", topic: "Saamgestelde-hoek-identiteite" },
        { type: "input", text: "Bepaal sonder 'n sakrekenaar die waarde van sin 75° cos 15° + cos 75° sin 15°.", answer: "1", topic: "Saamgestelde-hoek-identiteite" }
      ]
    },
    {
      id: 401,
      chapter: 4,
      name: "Trig-vergelykings & 3D-toepassings",
      fullName: "Oplos van trig-vergelykings met saamgestelde hoeke en 3D-trigonometrievraagstukke",
      lesson: {
        heading: "Oplos van trig-vergelykings en 3D-vraagstukke",
        sub: "Hoofstuk 4 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Algemene oplossings van trig-vergelykings</div>
            <p>
              Vir <span class="math">sin x = k</span>: <span class="math">x = arcsin(k) + 360°n</span> of <span class="math">x = 180° − arcsin(k) + 360°n</span><br>
              Vir <span class="math">cos x = k</span>: <span class="math">x = ±arccos(k) + 360°n</span><br>
              Vir <span class="math">tan x = k</span>: <span class="math">x = arctan(k) + 180°n</span><br>
              (n ∈ ℤ — die "algemene oplossing")<br><br>
              Vervang spesifieke waardes van n om oplossings in 'n gegewe interval te vind.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Algemene oplossing</div>
            <p>Los sin(2x + 10°) = cos 40° op vir x ∈ [0°; 360°]<br>
            cos 40° = sin 50° (koverhouding)<br>
            <span class="math">2x + 10° = 50° + 360°n → x = 20° + 180°n</span><br>
            <span class="math">2x + 10° = 130° + 360°n → x = 60° + 180°n</span><br>
            In [0°; 360°]: x = 20°, 60°, 200°, 240°</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 3D-trigonometrie</div>
            <p>
              Probleme in 3D vereis dat jy <strong>reghoekige driehoeke binne die 3D-figuur</strong> identifiseer en die sinusreël, kosinusreël, of basiese trig-verhoudings stap vir stap toepas.<br><br>
              Sleutelstrategie: teken elke relevante driehoek apart met gemerkte sye en hoeke.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Vergelyking wat faktoriseer: 2cos²x + cos x − 1 = 0 vir x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Dink aan cos x as een letter, k: 2k² + k − 1 = (2k − 1)(k + 1).</span></div><div class="example-step"><span class="step-num">2</span><span>cos x = ½ of cos x = −1.</span></div><div class="example-step"><span class="step-num">3</span><span>cos x = ½: x = 60° of 300°. cos x = −1: x = 180°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Kies die regte vorm van cos 2x: los op cos 2x + 3 sin x = 2 vir x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Die ander term het sin x, dus gebruik cos 2x = 1 − 2sin²x.</span></div><div class="example-step"><span class="step-num">2</span><span>1 − 2sin²x + 3 sin x = 2 word 2sin²x − 3 sin x + 1 = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>(2 sin x − 1)(sin x − 1) = 0, dus is sin x = ½ of sin x = 1.</span></div><div class="example-step"><span class="step-num">4</span><span>x = 30°, 150° of 90°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Sinus aan een kant en kosinus aan die ander kant: sin(x + 60°) = cos x vir x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Skryf albei as sinusse: cos x = sin(90° − x), dus is sin(x + 60°) = sin(90° − x).</span></div><div class="example-step"><span class="step-num">2</span><span>x + 60° = 90° − x + 360°n, dus is 2x = 30° + 360°n en x = 15° + 180°n.</span></div><div class="example-step"><span class="step-num">3</span><span>Die ander geval, x + 60° = 180° − (90° − x), gee 60° = 90°, wat onmoontlik is.</span></div><div class="example-step"><span class="step-num">4</span><span>x = 15° of 195°.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Algemene-Oplossing-Vinder</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer sin/cos/tan = k in → kry die algemene oplossing en oplossings in [0°; 360°].</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Funksie</div>
                <select id="g12c4t2fn" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="sin">sin</option><option value="cos">cos</option><option value="tan">tan</option>
                </select>
              </div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x = k</div><input id="g12c4t2k" type="number" value="0.5" step="0.01" min="-1" max="1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c4t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Los op</button>
            </div>
            <div id="g12c4t2Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(2));}
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function gs(id){return document.getElementById(id).value;}
              function calc(){
                const fn=gs('g12c4t2fn'),k=gv('g12c4t2k');
                const out=document.getElementById('g12c4t2Out');
                if(isNaN(k)){out.innerHTML='<span style="color:#fca5a5;">Voer k in.</span>';return;}
                const d2r=x=>x*Math.PI/180,r2d=x=>x*180/Math.PI;
                let html='',sols=[];
                if(fn==='sin'){
                  if(k<-1||k>1){out.innerHTML='<span style="color:#fca5a5;">sin x = k vereis −1 ≤ k ≤ 1.</span>';return;}
                  const ref=f(r2d(Math.asin(k)));
                  html='<span style="color:rgba(221,225,240,0.62);">Algemeen: x = '+ref+'° + 360°n  OF  x = '+(180-ref)+'° + 360°n</span><br>';
                  for(let n=-2;n<=2;n++){[ref+360*n,180-ref+360*n].forEach(v=>{if(v>=0&&v<=360)sols.push(f(v));});}
                } else if(fn==='cos'){
                  if(k<-1||k>1){out.innerHTML='<span style="color:#fca5a5;">cos x = k vereis −1 ≤ k ≤ 1.</span>';return;}
                  const ref=f(r2d(Math.acos(k)));
                  html='<span style="color:rgba(221,225,240,0.62);">Algemeen: x = ±'+ref+'° + 360°n</span><br>';
                  for(let n=-2;n<=2;n++){[ref+360*n,-ref+360*n].forEach(v=>{if(v>=0&&v<=360)sols.push(f(v));});}
                } else {
                  const ref=f(r2d(Math.atan(k)));
                  html='<span style="color:rgba(221,225,240,0.62);">Algemeen: x = '+ref+'° + 180°n</span><br>';
                  for(let n=-3;n<=3;n++){const v=ref+180*n;if(v>=0&&v<=360)sols.push(f(v));}
                }
                const unique=[...new Set(sols.map(String))].map(Number).sort((a,b)=>a-b);
                html+='<span style="color:#6ee7b7;">Oplossings in [0°; 360°]: x = '+unique.join('°, ')+'°</span>';
                out.innerHTML=html;
              }
              document.getElementById('g12c4t2k').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g12c4t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Los op sin 2x = cos x vir x ∈ [0°; 360°]</div><div class="example-step"><span class="step-num">1</span><span>Gebruik die dubbelhoekformule: 2 sin x cos x = cos x.</span></div><div class="example-step"><span class="step-num">2</span><span>Bring alles na een kant en faktoriseer: cos x(2 sin x − 1) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>cos x = 0 → x = 90° of 270°.</span></div><div class="example-step"><span class="step-num">4</span><span>sin x = ½ → x = 30° of 150°.</span></div><div class="example-step"><span class="step-num">5</span><span>Oplossings: x = 30°, 90°, 150°, 270°.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Moet nooit albei kante deur cos x deel nie — jy verloor die oplossings waar cos x = 0. Faktoriseer eerder.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Algemene oplossing van tan x = 1:", options: ["x = 45° + 360°n", "x = 45° + 180°n", "x = ±45° + 360°n", "x = 135° + 360°n"], answer: 1, topic: "Trig-vergelykings & 3D-toepassings" },
        { type: "mc", text: "Los sin(x − 20°) = ½ op vir x ∈ [0°; 360°]. Die oplossings is:", options: ["x = 50° en 130°", "x = 50° en 170°", "x = 70° en 130°", "x = 90° en 70°"], answer: 1, topic: "Trig-vergelykings & 3D-toepassings" },
        { type: "mc", text: "In 'n 3D-probleem word die hoek van hoogte vanaf A na die punt T bo-op 'n vertikale toring BT gevind deur:", options: ["tan(hoek) = BT/AB", "Die kosinusreël in 3D", "Twee afsonderlike 2D-reghoekige driehoeke", "Die sinusreël direk in 3D"], answer: 0, topic: "Trig-vergelykings & 3D-toepassings" },
        { type: "mc", text: "Los op: 2sin²x − sinx − 1 = 0 vir x ∈ [0°; 360°]", options: ["x = 90°, 210°, 330°", "x = 90°, 210°, 270°", "x = 30°, 150°, 270°", "x = 270°, 210°, 330°"], answer: 0, topic: "Trig-vergelykings & 3D-toepassings" },
        { type: "input", text: "sin(x + 45°) = −1 vir x ∈ [0°; 360°]. Bepaal x.", answer: "225", altAnswers: ["225°"], topic: "Trig-vergelykings & 3D-toepassings" },
        { type: "mc", text: "Los op vir x ∈ [0°; 360°]: cos2x = sinx", options: ["x = 30°, 150°, 270°", "x = 30°, 150° slegs", "x = 60°, 300°, 90°", "x = 90°, 270°"], answer: 0, topic: "Trig-vergelykings & 3D-toepassings" }
      ]
    },
    {
      id: 402,
      chapter: 4,
      name: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D",
      fullName: "Toepassing van die sinusreël, kosinusreël, en oppervlakte-reël om probleme in twee en drie dimensies op te los",
      lesson: {
        heading: "Sinusreël, kosinusreël, en oppervlakte-reël in 2D/3D",
        sub: "Hoofstuk 4 · Onderwerp 3",
        body: `
          <p>Graad 12-probleme kombineer dikwels die sinusreël, kosinusreël, en oppervlakte-reël van Graad 11 met 3D-redenering — deur plat driehoeke een op 'n slag uit 'n 3D-figuur te onttrek.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Die drie reëls (formuleblad-herinnering)</div>
            <p>
              <strong>Sinusreël:</strong> <span class="math">a/sinA = b/sinB = c/sinC</span><br>
              <strong>Kosinusreël:</strong> <span class="math">a² = b² + c² − 2bc·cosA</span><br>
              <strong>Oppervlakte-reël:</strong> <span class="math">Oppervlakte = ½ab·sinC</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Strategie vir 3D-probleme</div>
            <p>
              1. Identifiseer die vertikale/horisontale driehoek en enige driehoek wat NIE reghoekig is nie — dit is gewoonlik waar die sinus- of kosinusreël benodig word.<br>
              2. Teken elke driehoek apart, in 2D, en merk elke bekende sy/hoek.<br>
              3. Werk vanaf die driehoek met die meeste bekende inligting na die onbekende wat jy nodig het.<br>
              4. 'n Algemene patroon: gebruik die sinusreël in die horisontale (of skuins) driehoek om 'n sy te vind, dan gebruik basiese reghoekige-driehoek-trig (tan) in die vertikale driehoek om 'n hoogte te vind.
            </p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Toringprobleem</div>
            <div class="mf-fig" data-fig='{"t":"geo","w":280,"h":230,"pts":{"Q":[0,0],"R":[6,0],"P":[4.2,2.2],"T":[4.2,7]},"seg":[["Q","R","ln",null,"50 m"],["R","P"],["P","Q","mu dash"],["P","T","ac"],["Q","T","hl"]],"ang":[["R","Q","P","40°","gn",30],["P","R","Q","70°","or",18],["P","Q","T","25°","hl",46]],"ra":[["Q","P","T"]],"lab":{"Q":"sw","R":"se","P":"e","T":"n"}}'></div>
            <div class="example-step"><span class="step-num">1</span><span>TP is 'n vertikale toring. Q en R lê op gelyk grond saam met P. QR = 50 m, ∠PQR = 40°, ∠QRP = 70°, en die hoogtehoek van T vanaf Q is 25°. Bepaal die hoogte TP.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>In △PQR (op die grond): ∠QPR = 180° − 40° − 70° = 70°.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>Sinusreël: PQ / sin 70° = QR / sin 70°, so PQ = 50 m.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>In reghoekige △TPQ: TP = PQ · tan 25° = 50 × 0,4663 ≈ <strong>23,3 m</strong>.</span></div>
            <div class="example-step"><span class="step-num">5</span><span>Dit is die klassieke 3D-patroon: bepaal 'n sy in die horisontale driehoek met die sinus- of cosinusreël, en gebruik dan die vertikale reghoekige driehoek.</span></div>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Cosinusreël met algebra</div>
            
            <div class="example-step"><span class="step-num">1</span><span>In △ABC is a = c − 4, b = c − 2 en ∠C = 120°. Bepaal c.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>c² = a² + b² − 2ab cos 120° = a² + b² + ab, want cos 120° = −½.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>c² = (c − 4)² + (c − 2)² + (c − 4)(c − 2) = 3c² − 18c + 28</span></div>
            <div class="example-step"><span class="step-num">4</span><span>0 = 2c² − 18c + 28, so c² − 9c + 14 = 0 en (c − 7)(c − 2) = 0.</span></div>
            <div class="example-step"><span class="step-num">5</span><span>c = 2 maak a negatief, so <strong>c = 7</strong> (sye 3, 5 en 7).</span></div>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Oppervlakte uit twee sye en die hoek tussen hulle, en ’n hoek uit drie sye</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":190,"pad":30,"pts":{"P":[0,0],"Q":[6,0],"R":[1,4.899]},"poly":[["P","Q","R","fl"]],"seg":[["P","Q","ln",null,"6"],["Q","R","ln",null,"7"],["P","R","ln",null,"5"]],"ang":[["Q","P","R","θ","gn",20]],"ra":[],"lab":{"P":"sw","Q":"se","R":"n"},"nolab":["P","Q","R"]}'></div><div class="example-step"><span class="step-num">1</span><span>Oppervlakte: met a = 7, b = 8 en ∠C = 30° is die oppervlakte = ½ × 7 × 8 × sin 30° = 14 vierkante eenhede.</span></div><div class="example-step"><span class="step-num">2</span><span>Hoek: ’n driehoek het sye 5, 6 en 7, soos in die figuur. θ lê oorkant die sy van 7.</span></div><div class="example-step"><span class="step-num">3</span><span>7² = 5² + 6² − 2(5)(6)cos θ, dus is cos θ = (25 + 36 − 49)/60 = 0,2.</span></div><div class="example-step"><span class="step-num">4</span><span>θ = 78,5°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: (Ekstra, buite KABV) Die sinusreël en die sirkel deur die drie hoekpunte van ’n driehoek</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[0.776,2.898],"B":[-2.819,-1.026],"C":[2.298,-1.928],"D":[2.819,1.026]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["A","C"],["B","C","ln",null,"a"],["B","D","mu dash"],["D","C","ac"]],"ra":[["B","C","D"]],"nolab":[],"lab":{"A":"n","B":"w","C":"se","D":"e","O":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>BD is ’n middellyn, dus is BD = 2R en ∠BCD = 90° (hoek in ’n halfsirkel).</span></div><div class="example-step"><span class="step-num">2</span><span>∠D = ∠A, want albei staan op koord BC. In △BCD: sin D = a/2R.</span></div><div class="example-step"><span class="step-num">3</span><span>Dus is sin A = a/2R, wat a/sin A = 2R gee. Dieselfde geld vir b/sin B en c/sin C.</span></div><div class="example-step"><span class="step-num">4</span><span>As a = 10 en ∠A = 30°, dan is 2R = 10 ÷ 0,5 = 20 en R = 10.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Driehoekoplosser (Sinus-/Kosinus-/Oppervlakte-reël)</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer twee sye en die ingeslote hoek C in — vind die derde sy, die ander hoeke, en die oppervlakte.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Sy a</div><input id="g12c4t3a" type="number" value="8" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Sy b</div><input id="g12c4t3b" type="number" value="10" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Hoek C (°, ingeslote)</div><input id="g12c4t3C" type="number" value="55" min="0.1" max="179.9" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c4t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Los Driehoek Op</button>
            </div>
            <div id="g12c4t3Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const a=gv('g12c4t3a'),b=gv('g12c4t3b'),C=gv('g12c4t3C');
                const out=document.getElementById('g12c4t3Out');
                if([a,b,C].some(isNaN)||a<=0||b<=0||C<=0||C>=180){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe sye en 0 &lt; C &lt; 180° in.</span>';return;}
                const Cr=C*Math.PI/180;
                const c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(Cr));
                const area=0.5*a*b*Math.sin(Cr);
                // sinusreël vir hoek A: sinA/a = sinC/c
                const sinA=a*Math.sin(Cr)/c;
                const A=Math.asin(Math.min(1,sinA))*180/Math.PI;
                const B=180-C-A;
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Kosinusreël: c² = a²+b²−2ab·cosC = '+f(a*a)+'+'+f(b*b)+'−2('+a+')('+b+')cos('+C+'°)</span><br>'+
                  '<span style="color:#6ee7b7;">c = '+f(c)+'</span><br>'+
                  '<span style="color:rgba(221,225,240,0.62);">Sinusreël: sinA/a = sinC/c → A ≈ '+f(A)+'°,  B ≈ '+f(B)+'°</span><br>'+
                  '<span style="color:#fcd34d;">Oppervlakte = ½ab·sinC = ½('+a+')('+b+')sin('+C+'°) = '+f(area)+' eenhede²</span>';
              }
              ['g12c4t3a','g12c4t3b','g12c4t3C'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c4t3Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "Die oppervlakte-reël vir 'n driehoek met sye a, b en ingeslote hoek C is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"pad\":30,\"pts\":{\"C\":[0,0],\"B\":[7,0],\"A\":[2.868,4.096]},\"poly\":[[\"C\",\"B\",\"A\",\"fl\"]],\"seg\":[[\"C\",\"B\",\"ln\",null,\"a\"],[\"B\",\"A\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"b\"]],\"ang\":[[\"B\",\"C\",\"A\",\"\",\"gn\",24]],\"ra\":[],\"lab\":{\"C\":\"sw\",\"B\":\"se\",\"A\":\"n\"},\"nolab\":[]}'></div>", options: ["½ab·sinC", "½ab·cosC", "abc/2", "½(a+b)sinC"], answer: 0, topic: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D" },
        { type: "mc", text: "Die kosinusreël is die nuttigste wanneer jy weet:", options: ["Twee hoeke en een sy", "Slegs drie hoeke", "Twee sye en die ingeslote hoek (of drie sye)", "Slegs een sy en een hoek"], answer: 2, topic: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D" },
        { type: "input", text: "Driehoek met a = 6, b = 9, ingeslote hoek C = 60°. Bepaal die oppervlakte (2 dp).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"pad\":30,\"pts\":{\"C\":[0,0],\"B\":[6,0],\"A\":[4.5,7.794]},\"poly\":[[\"C\",\"B\",\"A\",\"fl\"]],\"seg\":[[\"C\",\"B\",\"ln\",null,\"6\"],[\"B\",\"A\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"9\"]],\"ang\":[[\"B\",\"C\",\"A\",\"60°\",\"gn\",22]],\"ra\":[],\"lab\":{\"C\":\"sw\",\"B\":\"se\",\"A\":\"n\"},\"nolab\":[]}'></div>", answer: "23.38", altAnswers: ["23,38"], topic: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D" },
        { type: "mc", text: "In 'n tipiese 3D-toringprobleem, nadat 'n horisontale sy met die sinus- of kosinusreël gevind is, word die hoogte gewoonlik gevind deur:", options: ["Die oppervlakte-reël", "Reghoekige-driehoek-trig (bv. tan)", "Die saamgestelde-hoek-identiteite", "Nog 'n toepassing van die kosinusreël"], answer: 1, topic: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D" },
        { type: "input", text: "Driehoek met sye a = 6, b = 8, c = 10. Gebruik die kosinusreël om hoek C (teenoor sy c) te bepaal, tot die naaste graad.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"pad\":30,\"pts\":{\"C\":[0,0],\"B\":[6,0],\"A\":[0,8]},\"poly\":[[\"C\",\"B\",\"A\",\"fl\"]],\"seg\":[[\"C\",\"B\",\"ln\",null,\"6\"],[\"B\",\"A\",\"ln\",null,\"10\"],[\"C\",\"A\",\"ln\",null,\"8\"]],\"ang\":[[\"B\",\"C\",\"A\",\"?\",\"or\",20]],\"ra\":[],\"lab\":{\"C\":\"sw\",\"B\":\"se\",\"A\":\"nw\"},\"nolab\":[]}'></div>", answer: "90", topic: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D" },
        { type: "mc", text: "(Ekstra, buite KABV) Die sinusreël sê a/sinA = b/sinB = c/sinC. Hierdie verhouding is ook gelyk aan:", options: ["2R (R = omgeskrewe radius)", "Die driehoek se oppervlakte", "a + b + c", "Die omtrek gedeel deur 2"], answer: 0, topic: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D" },
        { type: "input", text: "TP is 'n vertikale toring. Q is 'n punt op die grond met 'n hoek van hoogte na T gelyk aan 42°. R is 'n ander punt op die grond met QR = 60 m, hoek PQR = 130°, en hoek QRP = 30°. Bepaal die hoogte van die toring TP (2 d.p.).", answer: "78.98", altAnswers: ["78,98"], topic: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D" },
        { type: "input", text: "AB is 'n vertikale toring met sy voet A op gelyk grond. C en D is op die grond met CD = 50 m, ∠ACD = 60° en ∠ADC = 50°. Die hoogtehoek van B vanaf C is 30°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":220,\"pts\":{\"A\":[0,0],\"B\":[0,4.2],\"C\":[-3.4,-1.6],\"D\":[3.2,-2.3]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",null,null,\"50 m\"],[\"A\",\"C\",\"mu dash\"],[\"A\",\"D\",\"mu dash\"],[\"C\",\"B\",\"hl dash\"]],\"ra\":[[\"B\",\"A\",\"D\"]],\"ang\":[[\"D\",\"C\",\"A\",\"60°\",null,22],[\"A\",\"D\",\"C\",\"50°\",null,22],[\"A\",\"C\",\"B\",\"30°\",\"hl\",40]],\"lab\":{\"A\":\"se\",\"B\":\"n\",\"C\":\"w\",\"D\":\"e\"}}'></div>Bereken die hoogte van die toring, tot 2 desimale plekke. (m)", answer: "23.53", altAnswers: ["23,53"], topic: "Sinus-, kosinus- & oppervlakte-reël in 2D en 3D" }
      ]
    },
    {
      id: 403,
      chapter: 4,
      name: "Bewys van trigonometriese identiteite",
      fullName: "Tegnieke om trig-identiteite te bewys deur saamgestelde en dubbelhoekformules te gebruik",
      lesson: {
        heading: "Bewys van trigonometriese identiteite",
        sub: "Hoofstuk 4 · Onderwerp 4",
        body: `
          <p>"Bewys"- of "toon dat"-vrae vereis 'n logiese ketting van algebraïese stappe van een kant van 'n identiteit na die ander, deur bekende identiteite te gebruik — nie net numeriese toetsing nie.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Algemene strategie</div>
            <p>
              1. Begin met die meer ingewikkelde kant (gewoonlik die LK).<br>
              2. Brei enige saamgestelde of dubbelhoeke uit met die standaardidentiteite.<br>
              3. Vereenvoudig met algebra (faktorisering, gemene noemers) en die identiteit <span class="math">sin²θ + cos²θ = 1</span> waar nuttig.<br>
              4. Bly werk totdat jy presies die ander kant bereik. Werk nooit gelyktydig aan beide kante en "ontmoet in die middel" nie — skryf dit as een aaneenlopende ketting.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Bewys sin2A/(1+cos2A) = tanA</div>
            <p><span class="math">LK = 2sinAcosA / (1 + 2cos²A − 1) = 2sinAcosA / 2cos²A = sinA/cosA = tanA = RK</span> ✓</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Bewys (cosx − sinx)² = 1 − sin2x</div>
            <p><span class="math">LK = cos²x − 2sinxcosx + sin²x = (cos²x+sin²x) − 2sinxcosx = 1 − sin2x = RK</span> ✓</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Algemene boustene</div>
            <p>
              • sin2A = 2sinAcosA<br>
              • cos2A = cos²A − sin²A = 1 − 2sin²A = 2cos²A − 1 (drie omruilbare vorme — kies watter een ook al by die res van die uitdrukking pas)<br>
              • Let op vir 'n "verskil van kwadrate"-patroon: (cosA−sinA)(cosA+sinA) = cos²A − sin²A = cos2A
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Gebruik die kwadraat: θ is skerp en sin 2θ = 0,44. Bepaal sin θ + cos θ</div><div class="example-step"><span class="step-num">1</span><span>(sin θ + cos θ)² = sin²θ + cos²θ + 2 sin θ cos θ = 1 + sin 2θ.</span></div><div class="example-step"><span class="step-num">2</span><span>= 1 + 0,44 = 1,44.</span></div><div class="example-step"><span class="step-num">3</span><span>θ is skerp, dus is sin θ en cos θ albei positief: sin θ + cos θ = √1,44 = 1,2.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Identiteitkontroleerder (numeriese verifikasie)</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Kies 'n bewerde identiteit en 'n toetshoek — sien beide kante geëvalueer om te kyk of hulle werklik ooreenstem ('n numeriese redelikheidstoets, nie 'n plaasvervanger vir 'n algebraïese bewys nie).</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Identiteit</div>
                <select id="g12c4t4id" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;max-width:260px;">
                  <option value="i1">sin2A/(1+cos2A) = tanA</option>
                  <option value="i2">(cosA−sinA)² = 1−sin2A</option>
                  <option value="i3">cos2A = 1−2sin²A</option>
                </select>
              </div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">A (°)</div><input id="g12c4t4A" type="number" value="35" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c4t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Kontroleer</button>
            </div>
            <div id="g12c4t4Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function gs(id){return document.getElementById(id).value;}
              function f(n){return parseFloat(n.toFixed(6));}
              function calc(){
                const id=gs('g12c4t4id'),Ad=gv('g12c4t4A');
                const out=document.getElementById('g12c4t4Out');
                if(isNaN(Ad)){out.innerHTML="<span style=\\"color:#fca5a5;\\">Voer ’n hoek in.</span>";return;}
                const A=Ad*Math.PI/180;
                const s=Math.sin(A),c=Math.cos(A);
                let lhs,rhs,label;
                if(id==='i1'){
                  label='sin2A/(1+cos2A) vs tanA';
                  const denom=1+(2*c*c-1);
                  lhs=Math.abs(denom)<1e-9?NaN:(2*s*c)/denom;
                  rhs=Math.tan(A);
                } else if(id==='i2'){
                  label='(cosA−sinA)² vs 1−sin2A';
                  lhs=(c-s)*(c-s);
                  rhs=1-2*s*c;
                } else {
                  label='cos2A vs 1−2sin²A';
                  lhs=c*c-s*s;
                  rhs=1-2*s*s;
                }
                const match=!isNaN(lhs)&&Math.abs(lhs-rhs)<1e-6;
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">'+label+',  A = '+Ad+'°</span><br>'+
                  '<span style="color:#fcd34d;">LK = '+(isNaN(lhs)?'onbepaald':f(lhs))+'</span><br>'+
                  '<span style="color:#6ee7b7;">RK = '+f(rhs)+'</span><br>'+
                  (match?'<span style="color:#6ee7b7;">✅ Stem ooreen — konsekwent met die identiteit wat waar is.</span>':'<span style="color:#fca5a5;">⚠ Stem nie ooreen by hierdie hoek nie (of onbepaald) — kontroleer vir beperkings.</span>');
              }
              document.getElementById('g12c4t4A').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g12c4t4id').addEventListener('change',calc);
              document.getElementById('g12c4t4Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "Om 'n identiteit te bewys, is die standaardbenadering om:", options: ["Een getal te vervang en te stop", "Van die meer komplekse kant af te werk om algebraïes die ander kant te bereik", "Gelyktydig aan beide kante te werk en in die middel te ontmoet", "Aan te neem die identiteit is waar sonder bewys"], answer: 1, topic: "Bewys van trigonometriese identiteite" },
        { type: "mc", text: "Vereenvoudig: (1 − cos2A)/sin2A", options: ["tanA", "cotA", "sinA", "2tanA"], answer: 0, topic: "Bewys van trigonometriese identiteite" },
        { type: "mc", text: "1 − (sinA − cosA)² vereenvoudig na:", options: ["1 + sin2A", "sin2A", "cos2A", "−sin2A"], answer: 1, topic: "Bewys van trigonometriese identiteite" },
        { type: "input", text: "Vereenvoudig (sinA + cosA)² − 1 in terme van 'n dubbelhoek.", answer: "sin2A", altAnswers: ["sin(2A)"], topic: "Bewys van trigonometriese identiteite" },
        { type: "mc", text: "Watter identiteit is NIE 'n geldige vorm van cos2A nie?", options: ["cos²A − sin²A", "1 − 2sin²A", "2cos²A − 1", "2cosA·sinA"], answer: 3, topic: "Bewys van trigonometriese identiteite" },
        { type: "input", text: "Vereenvoudig (1 − cos2A)/sin2A na 'n enkele trig-verhouding.", answer: "tanA", altAnswers: ["tan A", "tan(A)"], topic: "Bewys van trigonometriese identiteite" },
        { type: "input", text: "θ is skerp en sin 2θ = 0,6. Bepaal sin θ + cos θ, korrek tot 2 desimale plekke, sonder om θ te bereken.", answer: "1.26", altAnswers: ["1,26"], topic: "Bewys van trigonometriese identiteite" }
      ]
    },
    {
      id: 404,
      chapter: 4,
      name: "Reduksieformules",
      fullName: "Reduksieformules: skryf enige hoek as ’n skerp hoek",
      lesson: {
        heading: "Reduksieformules",
        sub: "Hoofstuk 4 · Onderwerp 5",
        body: `
          <p>’n <strong>Reduksieformule</strong> skryf die trigonometriese verhouding van ’n groot of negatiewe hoek as die verhouding van ’n skerp hoek. Gebruik die <strong>ASTK-reël</strong> vir die teken: in kwadrant 1 is alle verhoudings positief; in kwadrant 2 is slegs sin positief; in kwadrant 3 is slegs tan positief; in kwadrant 4 is slegs cos positief.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Kernresultate</div>
            <p>
              <span class="math">sin(90° − x) = cos x</span> &nbsp; <span class="math">cos(90° − x) = sin x</span><br>
              <span class="math">sin(90° + x) = cos x</span> &nbsp; <span class="math">cos(90° + x) = −sin x</span><br>
              <span class="math">sin(180° − x) = sin x</span> &nbsp; <span class="math">cos(180° − x) = −cos x</span><br>
              <span class="math">sin(180° + x) = −sin x</span> &nbsp; <span class="math">cos(180° + x) = −cos x</span><br>
              <span class="math">sin(360° − x) = −sin x</span> &nbsp; <span class="math">cos(360° − x) = cos x</span><br>
              <span class="math">sin(−x) = −sin x</span> &nbsp; <span class="math">cos(−x) = cos x</span><br>
              <span class="math">tan(180° − x) = −tan x</span> &nbsp; <span class="math">tan(180° + x) = tan x</span>
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: vereenvoudig</div>
            <div class="example-step"><span class="step-num">1</span><span>sin(540° + x) = sin(180° + x) = −sin x (540° = 360° + 180°)</span></div>
            <div class="example-step"><span class="step-num">2</span><span>cos(90° + x) = −sin x en sin(−x) = −sin x</span></div>
            <div class="example-step"><span class="step-num">3</span><span>sin(540° + x)·cos(90° + x) ÷ sin(−x) = (−sin x)(−sin x) ÷ (−sin x) = −sin x</span></div>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Vereenvoudig sonder ’n sakrekenaar: [sin(180° − x) · cos(−x)] / [cos(90° + x) · sin(90° − x)]</div><div class="example-step"><span class="step-num">1</span><span>sin(180° − x) = sin x (kwadrant 2, sin positief).</span></div><div class="example-step"><span class="step-num">2</span><span>cos(−x) = cos x.</span></div><div class="example-step"><span class="step-num">3</span><span>cos(90° + x) = −sin x en sin(90° − x) = cos x.</span></div><div class="example-step"><span class="step-num">4</span><span>Uitdrukking = (sin x · cos x)/(−sin x · cos x) = −1.</span></div><div class="example-step"><span class="step-num">5</span><span>Net so: sin 150° · tan 225° / cos 300° = (½ × 1)/(½) = 1.</span></div></div>          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Spesiale hoeke in die ander kwadrante, sonder ’n sakrekenaar</div><div class="example-step"><span class="step-num">1</span><span>sin 240° = sin(180° + 60°) = −sin 60° = −√3/2.</span></div><div class="example-step"><span class="step-num">2</span><span>cos 315° = cos(360° − 45°) = cos 45° = √2/2.</span></div><div class="example-step"><span class="step-num">3</span><span>tan 120° = tan(180° − 60°) = −tan 60° = −√3.</span></div></div>
<div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Besluit die teken uit die kwadrant van die <strong>oorspronklike</strong> hoek (CAST), en verander die verhouding net vir 90° ± x en 270° ± x.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "sin(90° − x) is gelyk aan:", options: ["sin x", "cos x", "−cos x", "−sin x"], answer: 1, topic: "Reduksieformules" },
        { type: "mc", text: "cos(90° + x) is gelyk aan:", options: ["cos x", "−cos x", "sin x", "−sin x"], answer: 3, topic: "Reduksieformules" },
        { type: "input", text: "Vind sonder ’n sakrekenaar cos 300° as ’n breuk.", answer: "1/2", altAnswers: ["0,5", "0.5"], topic: "Reduksieformules" },
        { type: "mc", text: "cos(540° + x) vereenvoudig tot:", options: ["sin x", "−sin x", "cos x", "−cos x"], answer: 3, topic: "Reduksieformules" },
        { type: "input", text: "Vereenvoudig sin(360° − x)·sin(90° + x) ÷ cos(−x) tot ’n enkele trigonometriese verhouding.", answer: "-sinx", altAnswers: ["-sin x", "−sin x", "−sinx"], topic: "Reduksieformules" },
        { type: "mc", text: "tan(180° − x) is gelyk aan:", options: ["tan x", "−tan x", "cot x", "−cot x"], answer: 1, topic: "Reduksieformules" },
        { type: "input", text: "Vind sonder ’n sakrekenaar cos 120° as ’n breuk.", answer: "-1/2", altAnswers: ["−1/2", "-0,5", "−0,5"], topic: "Reduksieformules" }
      ]
    },
    {
      id: 405,
      chapter: 4,
      name: "Verskuifde trigonometriese grafieke",
      fullName: "Verskuiwings, amplitude en periode van trigonometriese grafieke",
      lesson: {
        heading: "Verskuifde trigonometriese grafieke",
        sub: "Hoofstuk 4 · Onderwerp 6",
        body: `
          <p>’n Verskuiwing van ’n trig-grafiek verander die fase, nie die vorm nie. ’n Horisontale verskuiwing voeg ’n hoek binne die hakies by; ’n vertikale verskuiwing voeg ’n konstante buite die hakies by.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Die grafiek lees</div>
            <p>
              <span class="math">y = a·f(bx + c) + q</span>: amplitude <span class="math">|a|</span>, periode <span class="math">360° ÷ |b|</span> (vir sin en cos), en die grafiek skuif <strong>links met c ÷ b</strong> en op met q.
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld</div>
            <div class="example-step"><span class="step-num">1</span><span>cos 2x, 45° na links verskuif: cos[2(x + 45°)] = cos(2x + 90°) = −sin 2x.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>y = 2 sin x − 1 het amplitude 2 en waardeversameling −3 ≤ y ≤ 1.</span></div>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Sketsvraag: f(x) = 2cos(x − 30°) − 1 vir x ∈ [−180°; 180°]</div><div class="example-step"><span class="step-num">1</span><span>Lees die eienskappe af: amplitude 2, periode 360°, verskuiwing 30° na regs, dan 1 eenheid af.</span></div><div class="example-step"><span class="step-num">2</span><span>Waardeversameling: van −2 − 1 = −3 tot 2 − 1 = 1, dus y ∈ [−3; 1].</span></div><div class="example-step"><span class="step-num">3</span><span>Maksimum waar x − 30° = 0°: (30°; 1). Minimum waar x − 30° = −180°: (−150°; −3).</span></div><div class="example-step"><span class="step-num">4</span><span>x-afsnitte: cos(x − 30°) = ½ → x − 30° = ±60° → x = 90° of x = −30°.</span></div><div class="example-step"><span class="step-num">5</span><span>y-afsnit: f(0) = 2cos(−30°) − 1 = √3 − 1 ≈ 0,73.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> (x − 30°) skuif die grafiek 30° na <strong>regs</strong>, nie links nie. Kontroleer deur die x-waarde van ’n draaipunt te vervang.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Die periode van y = sin 2x + 3 is:", options: ["360°", "180°", "90°", "720°"], answer: 1, topic: "Verskuifde trigonometriese grafieke" },
        { type: "mc", text: "cos(3x + 90°) is gelyk aan:", options: ["cos 3x", "−sin 3x", "sin 3x", "−cos 3x"], answer: 1, topic: "Verskuifde trigonometriese grafieke" },
        { type: "input", text: "Die grafiek van sin x word 90° na links verskuif. Gee die nuwe vergelyking in die eenvoudigste vorm.", answer: "cosx", altAnswers: ["cos x", "cos(x)"], topic: "Verskuifde trigonometriese grafieke" },
        { type: "mc", text: "Die waardeversameling van y = 3 sin x − 2 is:", options: ["[−1; 1]", "[−5; 1]", "[−3; 3]", "[−2; 1]"], answer: 1, topic: "Verskuifde trigonometriese grafieke" },
        { type: "input", text: "Die grafiek van cos x word 90° na regs verskuif. Gee die nuwe vergelyking in die eenvoudigste vorm.", answer: "sinx", altAnswers: ["sin x", "sin(x)"], topic: "Verskuifde trigonometriese grafieke" },
        { type: "mc", text: "Die amplitude van y = −3 cos x + 1 is:", options: ["1", "−3", "3", "−1"], answer: 2, topic: "Verskuifde trigonometriese grafieke" },
        { type: "input", text: "Vereenvoudig cos(x − 90°) + sin(x + 90°).", answer: "sinx+cosx", altAnswers: ["sin x + cos x", "cosx+sinx", "cos x + sin x"], topic: "Verskuifde trigonometriese grafieke" }
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 4 Werkboek — Trigonometrie",
    questions: [
      { number: 1, text: "Sonder 'n sakrekenaar:", parts: [
        { label: "a", text: "Evalueer sin 105° deur sin(60° + 45°) te gebruik.", marks: 4 },
        { label: "b", text: "Evalueer cos 2(30°) deur elk van die drie dubbelhoekvorme te gebruik.", marks: 4 }
      ]},
      { number: 2, text: "Bewys die volgende identiteite:", parts: [
        { label: "a", text: "cos(x + 45°) + cos(x − 45°) = √2 cos x", marks: 4 },
        { label: "b", text: "sin(A + B)/sin(A − B) = (tanA + tanB)/(tanA − tanB)", marks: 5 }
      ]},
      { number: 3, text: "Los op vir x ∈ [0°; 360°]:", parts: [
        { label: "a", text: "cos(2x) = cos x", marks: 5 },
        { label: "b", text: "sin(x + 30°) = cos x", marks: 5 }
      ]},
      { number: 4, text: "<strong>Eksamenstyl-vraag</strong> — Beantwoord die trigonometrievrae hieronder sonder ’n sakrekenaar waar moontlik.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":230,\"pad\":34,\"pts\":{\"A\":[0,0],\"B\":[8,-1.6],\"Q\":[4.6,2.2],\"P\":[4.6,7]},\"seg\":[[\"A\",\"B\",\"ln\",null,\"80 m\"],[\"A\",\"Q\"],[\"B\",\"Q\"],[\"P\",\"Q\",\"ac\"],[\"A\",\"P\",\"mu dash\"]],\"ra\":[[\"P\",\"Q\",\"A\"]],\"ang\":[[\"B\",\"A\",\"Q\",\"50°\",\"gn\",30],[\"Q\",\"B\",\"A\",\"60°\",\"gn\",24]],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"Q\":\"e\",\"P\":\"n\"}}'></div>", parts: [
        { label: "a", text: "Bewys dat cos 2x/(cos x − sin x) = cos x + sin x.", marks: 4 },
        { label: "b", text: "Bepaal die algemene oplossing van cos 2x + 5 cos x = 2.", marks: 6 },
        { label: "c", text: "PQ is ’n vertikale toring met voetpunt Q. A en B is op gelyke grond met Q, AB = 80 m, ∠QAB = 50° en ∠QBA = 60°. Die hoogtehoek van P vanaf A is 30°. Bereken AQ en die hoogte PQ.", marks: 5 }
      ]}
    ],
    answers: {
      1: { a: "sin105°=sin60°cos45°+cos60°sin45°=(√3/2)(√2/2)+(½)(√2/2)=√6/4+√2/4=(√6+√2)/4", b: "cos60°=cos²30°−sin²30°=¾−¼=½; =1−2sin²30°=1−½=½; =2cos²30°−1=3/2−1=½ ✓" },
      2: { a: "LK=(cosxcos45°−sinxsin45°)+(cosxcos45°+sinxsin45°)=2cosxcos45°=2cosx(√2/2)=√2cosx=RK", b: "LK=(sinAcosB+cosAsinB)/(sinAcosB−cosAsinB); deel teller en noemer deur cosAcosB → (tanA+tanB)/(tanA−tanB)=RK" },
      3: { a: "cos2x=cosx→2cos²x−1=cosx→2cos²x−cosx−1=0→(2cosx+1)(cosx−1)=0→cosx=−½of1→x=120°,240°,0°,360°", b: "sinxcos30°+cosxsin30°=cosx→(√3/2)sinx+(½)cosx=cosx→(√3/2)sinx=½cosx→tanx=1/√3→x=30°,210°" },
      4: { a: "LK = (cos²x − sin²x)/(cos x − sin x) = (cos x − sin x)(cos x + sin x)/(cos x − sin x) = cos x + sin x = RK", b: "2cos²x − 1 + 5 cos x = 2 → 2cos²x + 5 cos x − 3 = 0 → (2 cos x − 1)(cos x + 3) = 0. cos x = ½: x = 60° + k·360° of x = 300° + k·360°, k ∈ ℤ; cos x = −3 het geen oplossing nie", c: "∠AQB = 180° − 50° − 60° = 70°. Sinusreël: AQ = 80 sin 60°/sin 70° = 73,7 m. PQ = AQ tan 30° = 42,6 m" }
    }
  }
});
