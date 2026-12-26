// Math Magician — Graad 12, Hoofstuk 7
// Analitiese Meetkunde — Sirkels en Raaklyne

MathMagician.registerChapter(7, {
  topics: [
    {
      id: 700,
      chapter: 7,
      name: "Vergelyking van 'n sirkel",
      fullName: "Standaard- en algemene vorm van 'n sirkel, middelpunt en radius",
      lesson: {
        heading: "Vergelyking van 'n sirkel",
        sub: "Hoofstuk 7 · Onderwerp 1",
        body: `
          <p>Graad 12-analitiese meetkunde stel die <strong>sirkel</strong> bekend as 'n kurwe gedefinieer deur 'n vergelyking, en die raaklyn aan 'n sirkel by 'n gegewe punt.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Standaardvorm (middelpunt by die oorsprong)</div>
            <p>
              <span class="math">x² + y² = r²</span><br>
              Middelpunt: (0, 0), radius r
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Standaardvorm (middelpunt by (a, b))</div>
            <p>
              <span class="math">(x − a)² + (y − b)² = r²</span><br>
              Middelpunt: (a, b), radius r<br><br>
              Om die middelpunt en radius uit 'n punt op die sirkel te vind, gebruik die afstandsformule:<br>
              <span class="math">r = √[(x−a)² + (y−b)²]</span>
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-2,-3,6,5],"grid":1,"axes":{"ticks":1},"circ":[["C",3,"ac"]],"pts":{"C":[2,1],"P":[5,1]},"nolab":["P"],"dots":["C"],"names":{"C":"(a ; b)"},"lab":{"C":"n"},"seg":[["C","P","or",null,"r"]],"cap":"(x − a)² + (y − b)² = r²: middelpunt (a ; b), radius r"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Algemene vorm → Standaardvorm (voltooiing van die vierkant)</div>
            <p>
              <span class="math">x² + y² + Dx + Ey + F = 0</span><br>
              Voltooi die vierkant vir x en y afsonderlik:<br>
              <span class="math">x² + Dx = (x + D/2)² − (D/2)²</span><br><br>
              Voorbeeld: x² + y² − 6x + 4y − 3 = 0<br>
              → (x−3)² − 9 + (y+2)² − 4 − 3 = 0<br>
              → (x−3)² + (y+2)² = 16<br>
              Middelpunt: (3, −2), radius: 4
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Binne, op of buite? Gebruik die sirkel (x − 1)² + (y − 2)² = 20</div><div class="example-step"><span class="step-num">1</span><span>Vervang die punt in die linkerkant en vergelyk die antwoord met r² = 20.</span></div><div class="example-step"><span class="step-num">2</span><span>(2; 4): 1 + 4 = 5, wat kleiner as 20 is, dus is die punt binne.</span></div><div class="example-step"><span class="step-num">3</span><span>(3; 6): 4 + 16 = 20, dus is die punt op die sirkel.</span></div><div class="example-step"><span class="step-num">4</span><span>(4; 6): 9 + 16 = 25, wat groter as 20 is, dus is die punt buite.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal die middelpunt uit twee punte en ’n lyn: die sirkel gaan deur A(2; 1) en B(2; 7), en sy middelpunt lê op y = x + 1</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":250,"view":[-2,-1.6,7.4,8.4],"axes":{"o":false},"pts":{"A":[2,1],"B":[2,7],"C":[3,4],"S":[-1.4,-0.4],"T":[7,8],"U":[-0.8,4],"V":[7,4]},"seg":[["A","B"],["S","T","ac"],["U","V","mu dash"]],"circ":[["C",3.162]],"lab":{"A":"sw","B":"nw","C":"se"},"nolab":["S","T","U","V"],"dots":["A","B","C"]}'></div><div class="example-step"><span class="step-num">1</span><span>Die middelpunt is ewe ver van A en B af, dus lê dit op die middelloodlyn van AB.</span></div><div class="example-step"><span class="step-num">2</span><span>AB is vertikaal met middelpunt (2; 4), dus is die middelloodlyn die horisontale lyn y = 4.</span></div><div class="example-step"><span class="step-num">3</span><span>4 = x + 1, dus is x = 3. Die middelpunt is (3; 4).</span></div><div class="example-step"><span class="step-num">4</span><span>r² = (3 − 2)² + (4 − 1)² = 10, dus is die sirkel (x − 3)² + (y − 4)² = 10.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Regte hoek op die sirkel: die sirkel gaan deur O(0; 0), Q(10; 0) en R(0; 24)</div><div class="example-step"><span class="step-num">1</span><span>Die asse is loodreg op mekaar, dus is ∠QOR = 90°. Dit beteken dat QR ’n middellyn is.</span></div><div class="example-step"><span class="step-num">2</span><span>QR = √(10² + 24²) = √676 = 26, dus is r = 13.</span></div><div class="example-step"><span class="step-num">3</span><span>Die middelpunt van die sirkel is die middelpunt van QR: (5; 12).</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Sirkelvergelyking-Sakrekenaar</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer x²+y²+Dx+Ey+F=0 in — voltooi die vierkant om middelpunt, radius, en 'n punt te kontroleer.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">D (koëff. x)</div><input id="g12c7D" type="number" value="-6" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">E (koëff. y)</div><input id="g12c7E" type="number" value="4" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">F (konst.)</div><input id="g12c7F" type="number" value="-3" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Toetspunt x</div><input id="g12c7px" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Toetspunt y</div><input id="g12c7py" type="number" value="-1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c7Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Ontleed</button>
            </div>
            <div id="g12c7Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const D=gv('g12c7D'),E=gv('g12c7E'),F=gv('g12c7F'),px=gv('g12c7px'),py=gv('g12c7py');
                const out=document.getElementById('g12c7Out');
                if([D,E,F].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Voer D, E, F in.</span>';return;}
                const a=-D/2,b=-E/2;
                const r2=a*a+b*b-F;
                if(r2<=0){out.innerHTML="<span style=\\"color:#fca5a5;\\">Nie ’n geldige sirkel nie (r² = "+f4(r2)+" ≤ 0).</span>";return;}
                const r=Math.sqrt(r2);
                let html='<span style="color:rgba(221,225,240,0.62);">x²+y²+('+D+')x+('+E+')y+('+F+') = 0</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">(x+('+D+'/2))²−'+(D/2)*(D/2)+' + (y+('+E+'/2))²−'+(E/2)*(E/2)+' + '+F+' = 0</span><br>';
                html+='<span style="color:#fcd34d;">(x−'+f4(a)+')² + (y−'+f4(b)+')² = '+f4(r2)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Middelpunt: ('+f4(a)+'; '+f4(b)+')   Radius: '+f4(r)+'</span>';
                if(!isNaN(px)&&!isNaN(py)){
                  const dist2=(px-a)*(px-a)+(py-b)*(py-b);
                  const pos=dist2<r2-1e-9?'BINNE':dist2>r2+1e-9?'BUITE':'OP';
                  html+='<br><span style="color:rgba(221,225,240,0.62);">Punt ('+px+';'+py+'): afst² = '+f4(dist2)+', r² = '+f4(r2)+'</span>';
                  html+='<br><span style="color:'+(pos==='OP'?'#6ee7b7':pos==='BINNE'?'#fcd34d':'rgba(221,225,240,0.60)')+';">Punt is '+pos+' die sirkel</span>';
                }
                out.innerHTML=html;
              }
              ['g12c7D','g12c7E','g12c7F','g12c7px','g12c7py'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c7Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Bepaal die vergelyking van die sirkel met middellyn AB, waar A(−1; 4) en B(5; −4)</div><div class="example-step"><span class="step-num">1</span><span>Die middelpunt is die middelpunt van AB: ((−1 + 5)/2; (4 − 4)/2) = (2; 0).</span></div><div class="example-step"><span class="step-num">2</span><span>AB = √((5 + 1)² + (−4 − 4)²) = √100 = 10, dus r = 5.</span></div><div class="example-step"><span class="step-num">3</span><span>Vergelyking: (x − 2)² + y² = 25.</span></div><div class="example-step"><span class="step-num">4</span><span>Kontroleer met ’n ander punt, bv. (5; 4): 9 + 16 = 25 ✓, dus is (5; 4) ook op die sirkel.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Let op die tekens: ’n middelpunt by (2; 0) gee (x − 2)², en ’n middelpunt by (−2; 0) sou (x + 2)² gee.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Sirkel: (x − 2)² + (y + 3)² = 25. Middelpunt en radius:", options: ["(2, −3), r=5", "(−2, 3), r=5", "(2, −3), r=25", "(2, 3), r=5"], answer: 0, topic: "Vergelyking van 'n sirkel" },
        { type: "mc", text: "x² + y² = 49. Lê punt (3, 6) op, binne, of buite die sirkel?", options: ["Op", "Binne", "Buite", "Kan nie bepaal word nie"], answer: 1, topic: "Vergelyking van 'n sirkel" },
        { type: "input", text: "Skryf die vergelyking van 'n sirkel met middelpunt (−1, 4) en radius 3.", answer: "(x+1)²+(y-4)²=9", altAnswers: ["(x+1)² + (y-4)² = 9"], topic: "Vergelyking van 'n sirkel" },
        { type: "mc", text: "x² + y² − 4x + 6y − 12 = 0 in standaardvorm:", options: ["(x−2)²+(y+3)²=25", "(x+2)²+(y−3)²=25", "(x−2)²+(y+3)²=16", "(x−4)²+(y+6)²=12"], answer: 0, topic: "Vergelyking van 'n sirkel" },
        { type: "mc", text: "'n Sirkel het middelpunt (0, 0) en gaan deur (5, 12). Sy radius is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":220,\"view\":[-15,-15,15,15],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[5,12]},\"seg\":[[\"O\",\"P\",\"ac\",null,\"r\"]],\"circ\":[[\"O\",13]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"P\"],\"dots\":[\"P\"],\"txt\":[[8.6,13.4,\"(5; 12)\",\"ac\",\"start\"]]}'></div>", options: ["17", "13", "7", "√17"], answer: 1, topic: "Vergelyking van 'n sirkel" },
        { type: "input", text: "'n Sirkel gaan deur A(1; 2) en B(1; −4), en sy middelpunt lê op die lyn y = x − 2. Bepaal die middelpunt van die sirkel. Gee slegs die x-koördinaat.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":210,\"view\":[-4,-5.6,8.8,4.4],\"axes\":{\"o\":false},\"pts\":{\"A\":[1,2],\"B\":[1,-4],\"S\":[-3,-5],\"T\":[6,4]},\"seg\":[[\"A\",\"B\",\"ln\"],[\"S\",\"T\",\"ac\"]],\"lab\":{\"A\":\"nw\",\"B\":\"e\"},\"nolab\":[\"S\",\"T\"],\"dots\":[\"A\",\"B\"],\"txt\":[[4.3,1.3,\"y = x − 2\",\"ac\",\"start\"]]}'></div>", answer: "1", topic: "Vergelyking van 'n sirkel" },
        { type: "input", text: "'n Sirkel gaan deur O(0 ; 0), B(8 ; 0) en C(0 ; 6). Bereken sy radius.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":210,\"view\":[-3,-3.4,10.6,9.4],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"B\":[8,0],\"C\":[0,6],\"K\":[4,3]},\"seg\":[[\"O\",\"B\"],[\"O\",\"C\"]],\"circ\":[[\"K\",5]],\"lab\":{\"O\":\"sw\",\"B\":\"se\",\"C\":\"nw\"},\"nolab\":[\"K\"],\"dots\":[\"O\",\"B\",\"C\"]}'></div>", answer: "5", topic: "Vergelyking van 'n sirkel" }
      ]
    },
    {
      id: 701,
      chapter: 7,
      name: "Raaklyn aan 'n sirkel",
      fullName: "Vergelyking van 'n raaklyn aan 'n sirkel by 'n gegewe punt",
      lesson: {
        heading: "Raaklyn aan 'n sirkel",
        sub: "Hoofstuk 7 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Sleuteleienskap: raaklyn ⊥ radius</div>
            <p>
              Die raaklyn aan 'n sirkel by punt P is <strong>loodreg op die radius</strong> by P.<br><br>
              Metode om die raaklyn by P(x₁, y₁) op 'n sirkel met middelpunt C(a, b) te vind:<br>
              1. Bepaal die gradiënt van radius CP: <span class="math">m_r = (y₁ − b)/(x₁ − a)</span><br>
              2. Gradiënt van die raaklyn: <span class="math">m_t = −1/m_r</span><br>
              3. Vergelyking van die raaklyn: <span class="math">y − y₁ = m_t(x − x₁)</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld</div>
            <p>Sirkel: (x − 1)² + (y − 2)² = 25. Raaklyn by P(4, 6).<br>
            m_radius = (6−2)/(4−1) = 4/3<br>
            m_raaklyn = −3/4<br>
            Raaklyn: y − 6 = −¾(x − 4)<br>
            y = −¾x + 9</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":300,"h":240,"view":[-5,-4,11.5,9],"grid":1,"axes":{"ticks":2},"circ":[["C",5,"ac"]],"pts":{"C":[1,2],"P":[4,6]},"dots":true,"lab":{"C":"w","P":"ne"},"seg":[["C","P","or"]],"fn":[{"f":"-0.75*x+9","c":"gn","lab":[6.2,5.6,"y = −¾x + 9"]}],"ra":[["C","P",[8,3]]],"cap":"Die raaklyn by P(4 ; 6) is loodreg op die radius CP: m = −¾"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Raaklyn vanaf 'n buitepunt</div>
            <p>
              Vanaf 'n buitepunt P kan twee raaklyne na 'n sirkel getrek word.<br>
              Albei het gelyke lengte (sirkelstelling van Gr 11).<br>
              Om die raaklyne te vind: stel die loodregtheidsvoorwaarde en die afstandsvoorwaarde gelyktydig op.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Kontroleer of 'n lyn 'n raaklyn is</div>
            <p>
              Vervang die lyn in die sirkelvergelyking en kry 'n kwadratiese in x.<br>
              As diskriminant Δ = 0: die lyn is 'n raaklyn.<br>
              As Δ > 0: twee snypunte (sekans).<br>
              As Δ &lt; 0: geen snyding nie.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Horisontale en vertikale raaklyne aan (x − 2)² + (y − 1)² = 16</div><div class="example-step"><span class="step-num">1</span><span>By (2; 5) is die radius vanaf (2; 1) vertikaal, dus is die raaklyn horisontaal: y = 5, met gradiënt 0.</span></div><div class="example-step"><span class="step-num">2</span><span>By (6; 1) is die radius horisontaal, dus is die raaklyn vertikaal: x = 6. Die gradiënt is ongedefinieerd.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Is y = x + 4 ’n raaklyn aan x² + y² = 8, en waar raak dit?</div><div class="example-step"><span class="step-num">1</span><span>Vervang: x² + (x + 4)² = 8, dus is 2x² + 8x + 8 = 0 en x² + 4x + 4 = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>Δ = 4² − 4(1)(4) = 0, dus raak die lyn die sirkel een keer. Dit is ’n raaklyn.</span></div><div class="example-step"><span class="step-num">3</span><span>(x + 2)² = 0, dus is x = −2 en y = −2 + 4 = 2. Die raakpunt is (−2; 2).</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Raaklyn-aan-Sirkel-Sakrekenaar</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer sirkelmiddelpunt (a;b), radius r, en die raakpunt P(x₁;y₁) in — vind die raaklyn.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Middelpunt a</div><input id="g12c7t2a" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Middelpunt b</div><input id="g12c7t2b" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Punt x₁</div><input id="g12c7t2x1" type="number" value="4" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Punt y₁</div><input id="g12c7t2y1" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c7t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Vind Raaklyn</button>
            </div>
            <div id="g12c7t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const a=gv('g12c7t2a'),b=gv('g12c7t2b'),x1=gv('g12c7t2x1'),y1=gv('g12c7t2y1');
                const out=document.getElementById('g12c7t2Out');
                if([a,b,x1,y1].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Voer alle waardes in.</span>';return;}
                const dx=x1-a,dy=y1-b;
                if(dx===0&&dy===0){out.innerHTML='<span style="color:#fca5a5;">Punt is gelyk aan die middelpunt — nie op die sirkel nie.</span>';return;}
                if(dx===0){
                  // vertikale radius → horisontale raaklyn
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Radius is vertikaal → raaklyn is horisontaal</span><br><span style="color:#6ee7b7;">Raaklyn: y = '+y1+'</span>';return;
                }
                const mr=dy/dx;
                const mt=-1/mr;
                const yint=y1-mt*x1;
                let html='<span style="color:rgba(221,225,240,0.62);">m_radius = ('+y1+'−'+b+')/('+x1+'−'+a+') = '+f4(mr)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">m_raaklyn = −1/m_r = '+f4(mt)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">y − '+y1+' = '+f4(mt)+'(x − '+x1+')</span><br>';
                html+='<span style="color:#6ee7b7;">Raaklyn: y = '+f4(mt)+'x + '+f4(yint)+'</span>';
                out.innerHTML=html;
              }
              ['g12c7t2a','g12c7t2b','g12c7t2x1','g12c7t2y1'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c7t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Bepaal die vergelyking van die raaklyn aan x² + y² = 25 by P(3; 4)</div><div class="example-step"><span class="step-num">1</span><span>Die middelpunt is O(0; 0). Gradiënt van radius OP = 4/3.</span></div><div class="example-step"><span class="step-num">2</span><span>Die raaklyn is loodreg op die radius: m = −3/4.</span></div><div class="example-step"><span class="step-num">3</span><span>y − 4 = −¾(x − 3) → y = −¾x + 25/4.</span></div><div class="example-step"><span class="step-num">4</span><span>Kontroleer: vervang P — 4 = −9/4 + 25/4 = 16/4 ✓.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Die raaklyngradiënt is die <strong>negatiewe omgekeerde</strong> van die radiusgradiënt, nie net die negatief daarvan nie.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Raaklyn by (5, 12) op sirkel x² + y² = 169. Radiusgradiënt = 12/5. Raaklyngradiënt =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-22.75,-22.75,22.75,22.75],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[5,12],\"S\":[-7.48,17.2],\"T\":[17.48,6.8]},\"seg\":[[\"S\",\"T\",\"ac\"],[\"O\",\"P\",\"mu dash\"]],\"circ\":[[\"O\",13]],\"lab\":{\"O\":\"sw\",\"P\":\"ne\"},\"nolab\":[\"S\",\"T\"],\"dots\":[\"P\"]}'></div>", options: ["12/5", "5/12", "−5/12", "−12/5"], answer: 2, topic: "Raaklyn aan 'n sirkel" },
        { type: "mc", text: "Om te bevestig dat 'n lyn 'n raaklyn aan 'n sirkel is, moet die diskriminant by vervanging gelyk wees aan:", options: ["0", "1", "> 0", "< 0"], answer: 0, topic: "Raaklyn aan 'n sirkel" },
        { type: "mc", text: "Sirkel: x² + y² = 10. Raaklyn by (1, 3):<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-5.5335,-5.5335,5.5335,5.5335],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[1,3],\"S\":[-2.12,4.04],\"T\":[4.12,1.96]},\"seg\":[[\"S\",\"T\",\"ac\"],[\"O\",\"P\",\"mu dash\"]],\"circ\":[[\"O\",3.162]],\"lab\":{\"O\":\"sw\",\"P\":\"ne\"},\"nolab\":[\"S\",\"T\"],\"dots\":[\"P\"]}'></div>", options: ["x + 3y = 10", "3x + y = 10", "x + 3y = 10 en 3x + y = 10", "x − 3y = 10"], answer: 0, topic: "Raaklyn aan 'n sirkel" },
        { type: "mc", text: "Sirkelmiddelpunt (2, −1), punt P(5, 3) op sirkel. Gradiënt van radius CP:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"view\":[-4.6,-7.4,8.6,5.4],\"axes\":{\"o\":false},\"pts\":{\"C\":[2,-1],\"P\":[5,3]},\"seg\":[[\"C\",\"P\",\"ac\"]],\"circ\":[[\"C\",5]],\"lab\":{\"C\":\"sw\",\"P\":\"ne\"},\"dots\":[\"C\",\"P\"]}'></div>", options: ["3/4", "4/3", "−3/4", "−4/3"], answer: 1, topic: "Raaklyn aan 'n sirkel" },
        { type: "input", text: "Raaklyn by (0, 4) op sirkel x² + (y−1)² = 9. Wat is die gradiënt van die raaklyn?", answer: "0", topic: "Raaklyn aan 'n sirkel" },
        { type: "mc", text: "Sirkel: x² + y² = 20. Is die lyn y = 2x − 10 'n raaklyn, 'n sekans, of mis dit die sirkel?", options: ["Raaklyn (raak by (4; −2))", "Sekans (twee snypunte)", "Mis die sirkel heeltemal", "Gaan deur die middelpunt"], answer: 0, topic: "Raaklyn aan 'n sirkel" },
        { type: "input", text: "Die lyn y = 3x + 10 is 'n raaklyn aan die sirkel x² + y² = 10. Vind die raakpunt. Skryf (x ; y).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-5.5335,-5.5335,5.5335,5.5335],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[-3,1],\"S\":[-4.04,-2.12],\"T\":[-1.96,4.12]},\"seg\":[[\"S\",\"T\",\"ac\"],[\"O\",\"P\",\"mu dash\"]],\"circ\":[[\"O\",3.162]],\"lab\":{\"O\":\"sw\",\"P\":\"ne\"},\"nolab\":[\"S\",\"T\",\"P\"],\"dots\":[\"P\"]}'></div>", answer: "(-3 ; 1)", topic: "Raaklyn aan 'n sirkel" }
      ]
    },
    {
      id: 702,
      chapter: 7,
      name: "Lyne, koorde & sirkels",
      fullName: "'n Lyn wat 'n sirkel sny, koordlengte, en die loodlyn vanaf die middelpunt na 'n koord",
      lesson: {
        heading: "Lyne, koorde, en sirkels",
        sub: "Hoofstuk 7 · Onderwerp 3",
        body: `
          <p>'n Reguit lyn kan 'n sirkel in <strong>twee punte</strong> sny ('n sekans, wat 'n koord vorm), dit by presies <strong>een punt</strong> raak ('n raaklyn), of dit heeltemal mis.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Bepaal snypunte</div>
            <p>
              Om te vind waar 'n lyn y = mx + k 'n sirkel ontmoet, vervang die lyn in die sirkel se vergelyking om 'n kwadratiese in x te kry, los dan op.<br><br>
              Diskriminant Δ = b² − 4ac vertel jou:<br>
              Δ &gt; 0: lyn is 'n <strong>sekans</strong> — twee snypunte<br>
              Δ = 0: lyn is 'n <strong>raaklyn</strong> — een punt (raak)<br>
              Δ &lt; 0: lyn mis die sirkel heeltemal
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Koordlengte en die middelloodlyn</div>
            <p>
              'n <strong>Koord</strong> is 'n lynstuk wat twee punte op 'n sirkel verbind.<br>
              Die loodlyn vanaf die middelpunt van 'n sirkel na 'n koord <strong>halveer die koord</strong> (dit is waarom die middelpunt van A en B, waar AB 'n koord is, op die loodlyn vanaf die middelpunt lê).<br><br>
              Koordlengte: gebruik die afstandsformule tussen die twee snypunte, of gebruik<br>
              <span class="math">koord = 2√(r² − d²)</span> waar d die loodregte afstand vanaf die middelpunt na die koord is.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld</div>
            <p>Lyn y = x + 2 ontmoet sirkel x² + y² = 10 by A en B.<br>
            Vervang: x² + (x+2)² = 10 → 2x² + 4x − 6 = 0 → x² + 2x − 3 = 0 → (x+3)(x−1) = 0<br>
            x = −3 → y = −1;  x = 1 → y = 3<br>
            A(−3, −1), B(1, 3).  Middelpunt M = (−1, 1).<br>
            Aangesien O die middelpunt is (0,0), kan OM ⊥ AB gekontroleer word: m_OM × m_AB = (−1)×(1) = −1 ✓</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-4,-4,4,4],"grid":1,"axes":{"ticks":1},"circ":[["O",3.1622776601683795,"ac"]],"pts":{"O":[0,0],"A":[-3,-1],"B":[1,3],"M":[-1,1]},"dots":true,"lab":{"A":"sw","B":"ne","M":"nw","O":"se"},"fn":[{"f":"x+2","c":"gn"}],"seg":[["O","M","hl"]],"ra":[["O","M","B"]],"cap":"y = x + 2 sny x² + y² = 10 by A en B; OM ⊥ AB"}'></div>


          <div class="tip-box">
            <div class="tip-box-title">💡 Eksamenstrategie</div>
            <p>
              Wanneer 'n vraag die middelpunt van 'n koord noem, dink onmiddellik: "die lyn vanaf die middelpunt na hierdie middelpunt is loodreg op die koord." Dit ontsluit die meeste koord-meetkunde-bewyse.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Die lengte van ’n koord: r = 13 en die koord is 5 eenhede van die middelpunt af</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.704,-1.3],"B":[2.704,-1.3],"M":[0,-1.3]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B","ac",null,null],["O","M","mu dash",null,"5"],["O","B","mu dash",null,"13"]],"ra":[["O","M","B"]],"nolab":["A","B","M"],"lab":{"O":"n","A":"w","B":"e","M":"s"}}'></div><div class="example-step"><span class="step-num">1</span><span>Die radius, die afstand en die helfte van die koord vorm ’n reghoekige driehoek.</span></div><div class="example-step"><span class="step-num">2</span><span>Helfte van die koord = √(13² − 5²) = √144 = 12.</span></div><div class="example-step"><span class="step-num">3</span><span>Die koord is 2 × 12 = 24 eenhede lank.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Koord wanneer jy sy middelpunt ken: die sirkel is x² + y² = 40 en die middelpunt van die koord is M(2; 4)</div><div class="example-step"><span class="step-num">1</span><span>Die gradiënt van OM is 4/2 = 2.</span></div><div class="example-step"><span class="step-num">2</span><span>Die koord is loodreg op OM, dus is sy gradiënt −½.</span></div><div class="example-step"><span class="step-num">3</span><span>y − 4 = −½(x − 2). Vermenigvuldig met 2: 2y − 8 = −x + 2, dus is x + 2y = 10.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Lyn–Sirkel-Snyding-Verkenner</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer sirkel x²+y²=r² en lyn y=mx+k in — bepaal of dit 'n sekans, raaklyn, of mis, en die snypunte.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">r (radius)</div><input id="g12c7t3r" type="number" value="5" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">m (gradiënt)</div><input id="g12c7t3m" type="number" value="1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">k (y-afsnit)</div><input id="g12c7t3k" type="number" value="2" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c7t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Ontleed</button>
            </div>
            <div id="g12c7t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const r=gv('g12c7t3r'),m=gv('g12c7t3m'),k=gv('g12c7t3k');
                const out=document.getElementById('g12c7t3Out');
                if([r,m,k].some(isNaN)||r<=0){out.innerHTML="<span style=\\"color:#fca5a5;\\">Voer ’n positiewe radius en geldige m, k in.</span>";return;}
                // x² + (mx+k)² = r² → (1+m²)x² + 2mk x + (k²-r²) = 0
                const A=1+m*m,B=2*m*k,C=k*k-r*r;
                const disc=B*B-4*A*C;
                let html='<span style="color:rgba(221,225,240,0.62);">('+f4(A)+')x² + ('+f4(B)+')x + ('+f4(C)+') = 0,  Δ = '+f4(disc)+'</span><br>';
                if(disc<0){
                  html+='<span style="color:#fca5a5;">Δ &lt; 0 → die lyn mis die sirkel heeltemal.</span>';
                } else if(Math.abs(disc)<1e-9){
                  const x0=-B/(2*A),y0=m*x0+k;
                  html+="<span style=\\"color:#6ee7b7;\\">Δ = 0 → lyn is ’n RAAKLYN, wat raak by ("+f4(x0)+"; "+f4(y0)+")</span>";
                } else {
                  const x1=(-B+Math.sqrt(disc))/(2*A),x2=(-B-Math.sqrt(disc))/(2*A);
                  const y1=m*x1+k,y2=m*x2+k;
                  const chord=Math.sqrt((x1-x2)*(x1-x2)+(y1-y2)*(y1-y2));
                  html+='<span style="color:#6ee7b7;">Δ &gt; 0 → SEKANS, wat ontmoet by ('+f4(x1)+'; '+f4(y1)+') en ('+f4(x2)+'; '+f4(y2)+')</span><br>';
                  html+='<span style="color:#fcd34d;">Koordlengte = '+f4(chord)+'   Middelpunt M = ('+f4((x1+x2)/2)+'; '+f4((y1+y2)/2)+')</span>';
                }
                out.innerHTML=html;
              }
              ['g12c7t3r','g12c7t3m','g12c7t3k'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c7t3Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "Lyn y = x + 1 ontmoet sirkel x² + y² = 13. Die diskriminant van die gevolglike kwadratiese vertel ons:", options: ["Die gradiënt van die raaklyn", "Of die lyn 'n sekans, raaklyn is, of die sirkel mis", "Die radius van die sirkel", "Die middelpunt van die sirkel"], answer: 1, topic: "Lyne, koorde & sirkels" },
        { type: "mc", text: "AB is 'n koord van 'n sirkel met middelpunt O. M is die middelpunt van AB. Die verhouding tussen OM en AB is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.598,-1.5],\"B\":[2.598,-1.5],\"M\":[0,-1.5]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,null]],\"ra\":[],\"nolab\":[],\"lab\":{\"O\":\"n\",\"A\":\"w\",\"B\":\"e\",\"M\":\"s\"}}'></div>", options: ["OM ∥ AB", "OM ⊥ AB", "OM = AB", "Geen vaste verhouding nie"], answer: 1, topic: "Lyne, koorde & sirkels" },
        { type: "input", text: "'n Koord is op loodregte afstand 3 eenhede vanaf die middelpunt van 'n sirkel met radius 5. Bepaal die koordlengte.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.4,-1.8],\"B\":[2.4,-1.8],\"M\":[0,-1.8]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"3\"],[\"O\",\"B\",\"mu dash\",null,\"5\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\",\"A\":\"w\",\"B\":\"e\",\"M\":\"s\"}}'></div>", answer: "8", topic: "Lyne, koorde & sirkels" },
        { type: "mc", text: "Deur 'n lyn in 'n sirkel se vergelyking te vervang, kry mens 2x² − 4x + 6 = 0. Aangesien Δ &lt; 0, doen die lyn die volgende:", options: ["Is 'n raaklyn", "Is 'n sekans met twee punte", "Sny nie die sirkel nie", "Gaan deur die middelpunt"], answer: 2, topic: "Lyne, koorde & sirkels" },
        { type: "mc", text: "Sirkel x² + y² = 25. Lyn y = 7 − x ontmoet dit by twee punte. Die x-koördinate voldoen aan:", options: ["2x² − 14x + 24 = 0", "x² − 7x + 24 = 0", "2x² − 14x + 49 = 0", "x² + 7x − 24 = 0"], answer: 0, topic: "Lyne, koorde & sirkels" },
        { type: "input", text: "'n Koord van die sirkel x² + y² = 50 het middelpunt (3; 4). Bepaal die vergelyking van die lyn wat hierdie koord bevat, in die vorm 3x + 4y = k (gee k).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":230,\"view\":[-10,-10,11,11],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"M\":[3,4],\"A\":[-1,7],\"B\":[7,1]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"O\",\"M\",\"mu dash\"]],\"circ\":[[\"O\",7.071]],\"lab\":{\"O\":\"sw\",\"M\":\"ne\"},\"nolab\":[\"A\",\"B\"],\"dots\":[\"M\"]}'></div>", answer: "25", topic: "Lyne, koorde & sirkels" }
      ]
    },
    {
      id: 703,
      chapter: 7,
      name: "Raaklyne vanaf 'n buitepunt",
      fullName: "Bepaal die vergelykings van raaklyne getrek vanaf 'n punt buite die sirkel, en raaklyne parallel aan 'n gegewe lyn",
      lesson: {
        heading: "Raaklyne vanaf 'n buitepunt",
        sub: "Hoofstuk 7 · Onderwerp 4",
        body: `
          <p>Vanaf enige punt <strong>buite</strong> 'n sirkel kan presies <strong>twee raaklyne</strong> na die sirkel getrek word, en (volgens die Graad 11-sirkelstelling) is hulle gelyk in lengte.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Metode: raaklyn(e) parallel aan 'n gegewe lyn</div>
            <p>
              As 'n raaklyn <strong>parallel</strong> moet wees aan 'n lyn met gradiënt m, dan het die raaklyn dieselfde gradiënt m.<br>
              Vervang y = mx + c in die sirkelvergelyking, en stel die diskriminant Δ = 0 om c op te los. Daar is gewoonlik <strong>twee waardes van c</strong> (raaklyne aan teenoorgestelde kante van die sirkel).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: raaklyne parallel aan 'n lyn</div>
            <p>Bepaal die raaklyne aan x² + y² = 20 parallel aan y = 2x.<br>
            Raaklyn: y = 2x + c → x² + (2x+c)² = 20 → 5x² + 4cx + (c²−20) = 0<br>
            Δ = 0: 16c² − 20(c²−20) = 0 → −4c² + 400 = 0 → c² = 100 → c = ±10<br>
            Raaklyne: y = 2x + 10 en y = 2x − 10</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-7,-7,7,7],"grid":1,"axes":{"ticks":2},"circ":[["O",4.47213595499958,"ac"]],"pts":{"O":[0,0],"A":[-4,2],"B":[4,-2]},"dots":true,"nolab":["O"],"lab":{"A":"nw","B":"se"},"fn":[{"f":"2*x+10","c":"gn"},{"f":"2*x-10","c":"gn"},{"f":"2*x","c":"mu dash"}],"cap":"Die twee raaklyne parallel aan y = 2x raak by A(−4 ; 2) en B(4 ; −2)"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Raaklyne vanaf 'n buitepunt P(x₁, y₁)</div>
            <p>
              'n Raaklyn vanaf P het vergelyking y − y₁ = m(x − x₁) vir onbekende gradiënt m.<br>
              Vervang in die sirkelvergelyking en stel Δ = 0 — dit gee 'n kwadratiese (of vergelyking) in m, gewoonlik met twee oplossings (die twee raaklyne vanaf P).
            </p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Twee raaklyne, gelyke lengte</div>
            <p>
              As PA en PB raaklyne vanaf buitepunt P na 'n sirkel met middelpunt O is, wat raak by A en B, dan is PA = PB, en OP halveer ∠APB (dit volg uit die kongruente reghoekige driehoeke OAP en OBP).
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Gebruik die radius: bepaal die raaklyne aan x² + y² = 100 wat parallel aan 4x + 3y = 1 is</div><div class="example-step"><span class="step-num">1</span><span>Die gradiënt van die lyn is −4/3, dus het die radius na elke raakpunt gradiënt ¾: y = ¾x.</span></div><div class="example-step"><span class="step-num">2</span><span>Vervang in die sirkel: x² + (9/16)x² = 100, dus is x² = 64 en x = ±8.</span></div><div class="example-step"><span class="step-num">3</span><span>Die raakpunte is (8; 6) en (−8; −6).</span></div><div class="example-step"><span class="step-num">4</span><span>4(8) + 3(6) = 50, dus is die raaklyne 4x + 3y = 50 en 4x + 3y = −50.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Raaklyne vanaf ’n punt buite: vanaf P(0; 6) na x² + y² = 18</div><div class="example-step"><span class="step-num">1</span><span>’n Lyn deur P is y = mx + 6. Vervang: (1 + m²)x² + 12mx + 18 = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>Vir ’n raaklyn is Δ = 0: 144m² − 72(1 + m²) = 0, dus is 72m² = 72 en m = ±1.</span></div><div class="example-step"><span class="step-num">3</span><span>Die twee raaklyne is y = x + 6 en y = −x + 6.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Die lengte van ’n raaklyn: vanaf P(10; 7) na (x − 2)² + (y − 1)² = 36</div><div class="mf-fig" data-fig='{"t":"geo","w":280,"h":240,"view":[-5,-6,12.6,9],"axes":{"o":false},"pts":{"C":[2,1],"P":[10,7],"T":[2,7]},"seg":[["C","T","ln",null,"6"],["P","T","ac"],["C","P","mu dash",null,"10"]],"circ":[["C",6]],"ra":[["C","T","P"]],"lab":{"C":"s","P":"e","T":"n"},"dots":["C","P"]}'></div><div class="example-step"><span class="step-num">1</span><span>Die middelpunt is C(2; 1) en r = 6. CP² = 8² + 6² = 100.</span></div><div class="example-step"><span class="step-num">2</span><span>Die raaklyn is loodreg op die radius by T, dus gebruik Pythagoras: PT² = CP² − r² = 100 − 36 = 64.</span></div><div class="example-step"><span class="step-num">3</span><span>PT = 8 eenhede.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Parallelle-Raaklyn-Vinder</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Sirkel x²+y²=r², vind die twee raaklyne parallel aan 'n lyn met gegewe gradiënt m.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">r (radius)</div><input id="g12c7t4r" type="number" value="4" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">m (gradiënt)</div><input id="g12c7t4m" type="number" value="1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c7t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Vind raaklyne</button>
            </div>
            <div id="g12c7t4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const r=gv('g12c7t4r'),m=gv('g12c7t4m');
                const out=document.getElementById('g12c7t4Out');
                if([r,m].some(isNaN)||r<=0){out.innerHTML="<span style=\\"color:#fca5a5;\\">Voer ’n positiewe radius en ’n gradiënt m in.</span>";return;}
                // x²+(mx+c)²=r² → (1+m²)x²+2mcx+(c²-r²)=0; Δ=0 → 4m²c²-4(1+m²)(c²-r²)=0 → c² = r²(1+m²)
                const c2=r*r*(1+m*m);
                const c=Math.sqrt(c2);
                let html='<span style="color:rgba(221,225,240,0.62);">Sirkel: x² + y² = '+(r*r)+'   Raaklynvorm: y = '+m+'x + c</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Δ = 0 gee c² = r²(1+m²) = '+f4(c2)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Raaklyn 1: y = '+m+'x + '+f4(c)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Raaklyn 2: y = '+m+'x − '+f4(c)+'</span>';
                out.innerHTML=html;
              }
              ['g12c7t4r','g12c7t4m'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c7t4Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "Hoeveel raaklyne kan getrek word na 'n sirkel vanaf 'n punt buite die sirkel?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":230,\"view\":[-3.9,-6.1,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.2],\"A\":[-2.4504,-1.7308],\"B\":[2.4504,-1.7308]},\"circ\":[[\"O\",3]],\"dots\":[\"O\",\"P\"],\"seg\":[],\"nolab\":[\"A\",\"B\"],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"}}'></div>", options: ["1", "2", "0", "Oneindig veel"], answer: 1, topic: "Raaklyne vanaf 'n buitepunt" },
        { type: "mc", text: "PA en PB is raaklyne vanaf buitepunt P na 'n sirkel, wat raak by A en B. Watter stelling is waar?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":230,\"view\":[-3.9,-6.1,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.2],\"A\":[-2.4504,-1.7308],\"B\":[2.4504,-1.7308]},\"circ\":[[\"O\",3]],\"dots\":[\"O\",\"P\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"]],\"nolab\":[],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"}}'></div>", options: ["PA ≠ PB in die algemeen", "PA = PB altyd", "PA ∥ PB", "∠PAB = 90°"], answer: 1, topic: "Raaklyne vanaf 'n buitepunt" },
        { type: "input", text: "Bepaal c &gt; 0: y = x + c is 'n raaklyn aan x² + y² = 8.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-5.3732,-5.3732,5.3732,5.3732],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"A\":[-5.267,-1.268],\"B\":[1.268,5.267]},\"seg\":[[\"A\",\"B\",\"ac\"]],\"circ\":[[\"O\",2.828]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\"]}'></div>", answer: "4", topic: "Raaklyne vanaf 'n buitepunt" },
        { type: "mc", text: "Om raaklyne aan 'n sirkel parallel aan 'n gegewe lyn te vind, doen jy die volgende:", options: ["Gebruik dieselfde gradiënt en los Δ=0 op vir die y-afsnit", "Gebruik 'n loodregte gradiënt", "Vind slegs die middelpunt", "Gebruik die middelpunt van die lyn"], answer: 0, topic: "Raaklyne vanaf 'n buitepunt" },
        { type: "mc", text: "Sirkel x² + y² = 45. Raaklyne parallel aan y = 2x is y = 2x + c. Die twee waardes van c is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-12.7452,-12.7452,12.7452,12.7452],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"A\":[-10.902,-6.804],\"B\":[-1.098,12.804],\"C\":[1.098,-12.804],\"D\":[10.902,6.804]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",\"ac\"]],\"circ\":[[\"O\",6.708]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>", options: ["±9", "±15", "±45", "±3"], answer: 1, topic: "Raaklyne vanaf 'n buitepunt" },
        { type: "input", text: "Bepaal die vergelykings van die raaklyne aan x² + y² = 25 wat parallel is aan die lyn 3x + 4y = 7, in die vorm 3x + 4y = k. Gee die positiewe waarde van k.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-9.5,-9.5,9.5,9.5],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"A\":[-3.536,8.902],\"B\":[9.536,-0.902],\"C\":[-9.536,0.902],\"D\":[3.536,-8.902]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",\"ac\"]],\"circ\":[[\"O\",5]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>", answer: "25", topic: "Raaklyne vanaf 'n buitepunt" },
        { type: "input", text: "'n Raaklyn word vanaf P(7 ; 1) aan die sirkel x² + y² − 2x + 4y − 4 = 0 getrek, en raak dit by T.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":240,\"view\":[-3,-5.5,9.5,3],\"axes\":{\"ticks\":2},\"pts\":{\"C\":[1,-2],\"P\":[7,1],\"T\":[1,1]},\"circ\":[[\"C\",3]],\"seg\":[[\"P\",\"T\",\"ac\"],[\"C\",\"T\",\"mu dash\"],[\"C\",\"P\",\"mu dash\"]],\"ra\":[[\"C\",\"T\",\"P\"]],\"dots\":true,\"lab\":{\"T\":\"n\",\"P\":\"n\",\"C\":\"s\"}}'></div>Bereken die lengte van PT.", answer: "6", topic: "Raaklyne vanaf 'n buitepunt" }
      ]
    },
    {
      id: 704,
      chapter: 7,
      name: "Kortste afstande & getransleerde sirkels",
      fullName: "Kortste en langste afstande van ’n sirkel na ’n as of punt, transleer van sirkels, en besluit of twee sirkels ontmoet",
      lesson: {
        heading: "Kortste afstande & getransleerde sirkels",
        sub: "Hoofstuk 7 · Onderwerp 5",
        body: `
          <p>Vraestel 2 se analitiese meetkunde eindig dikwels met ’n vraag wat ’n prent in jou kop nodig het eerder as ’n nuwe formule: hoe ver is die sirkel van ’n as of ’n punt, waarheen beweeg dit ná ’n translasie, en raak twee sirkels?</p><div class="def-box"><div class="def-box-title">📖 Kernfeite</div><p>Sirkel met middelpunt (a; b) en radius r:<br>• Kortste afstand na die x-as = |b| − r (as |b| &gt; r). As |b| = r raak die sirkel die x-as; as |b| &lt; r sny dit die x-as.<br>• Kortste afstand na die y-as = |a| − r.<br>• Vir ’n punt P buite die sirkel op afstand d van die middelpunt: kortste afstand = d − r, langste afstand = d + r (albei gemeet langs die lyn deur die middelpunt).<br>• ’n Translasie skuif die middelpunt; die radius verander nie.<br>• Twee sirkels met middelpunte d uitmekaar: raak uitwendig as d = r₁ + r₂; sny in twee punte as |r₁ − r₂| &lt; d &lt; r₁ + r₂; ontmoet nie as d &gt; r₁ + r₂; raak inwendig as d = |r₁ − r₂|.</p></div><div class="example-box"><div class="example-box-title">✏️ Voorbeeld 1: x² + y² − 4x + 6y − 12 = 0</div><div class="mf-fig" data-fig='{"t":"geo","w":240,"h":220,"view":[-4,-9,12,5],"pts":{"O":[0,0],"C":[2,-3],"P":[10,2],"Q":[6.24,-0.35]},"circ":[["C",5]],"dots":["C","P"],"seg":[["C","P","dash"],["Q","P","ac"]],"lab":{"C":"w","P":"e","Q":"n"},"nolab":["O"]}'></div><div class="example-step"><span class="step-num">1</span><span>Voltooi die vierkante: (x − 2)² + (y + 3)² = 25, dus is die middelpunt C(2; −3) en r = 5.</span></div><div class="example-step"><span class="step-num">2</span><span>P(10; 2): CP = √((10 − 2)² + (2 + 3)²) = √89 = 9,43. Kortste afstand van P na die sirkel = 9,43 − 5 = 4,43; langste = 14,43.</span></div><div class="example-step"><span class="step-num">3</span><span>Die sirkel word 4 eenhede links en 9 eenhede op getransleer: (x; y) → (x − 4; y + 9). Nuwe middelpunt (−2; 6), radius steeds 5: (x + 2)² + (y − 6)² = 25.</span></div><div class="example-step"><span class="step-num">4</span><span>Kortste afstand van die nuwe sirkel na die x-as = 6 − 5 = 1 eenheid; na die y-as = 2 − 5 &lt; 0, dus sny dit die y-as.</span></div></div><div class="example-box"><div class="example-box-title">✏️ Voorbeeld 2: ontmoet twee sirkels?</div><div class="example-step"><span class="step-num">1</span><span>Sirkel A: middelpunt (2; −3), r = 5. Sirkel B: (x − 8)² + (y + 3)² = 9, middelpunt (8; −3), r = 3.</span></div><div class="example-step"><span class="step-num">2</span><span>Afstand tussen middelpunte d = 6. r₁ + r₂ = 8 en r₁ − r₂ = 2. Aangesien 2 &lt; 6 &lt; 8, sny die sirkels mekaar in twee punte.</span></div></div><div class="tip-box"><span class="tip-icon">💡</span><span>Maak altyd ’n skets: merk die middelpunt, trek die radius na die as of punt, en die kortste afstand is wat langs daardie lyn oorbly.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "(x − 3)² + (y − 7)² = 16. Bepaal die kortste afstand van die sirkel na die x-as.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":240,\"view\":[-2.4,-2,8.6,12],\"axes\":{\"o\":false},\"pts\":{\"C\":[3,7]},\"circ\":[[\"C\",4]],\"lab\":{\"C\":\"e\"},\"dots\":[\"C\"]}'></div>", "answer": "3", "topic": "Kortste afstande & getransleerde sirkels"},
        {"type": "mc", "text": "Vir (x − 3)² + (y − 7)² = 16, die sirkel en die y-as:", "options": ["sny in twee punte", "raak", "ontmoet nie", "kan nie bepaal word nie"], "answer": 0, "topic": "Kortste afstande & getransleerde sirkels"},
        {"type": "mc", "text": "x² + y² = 25 word 3 eenhede regs en 8 eenhede op getransleer. Die nuwe middelpunt is:", "options": ["(3; 8)", "(−3; 8)", "(8; 3)", "(3; −8)"], "answer": 0, "topic": "Kortste afstande & getransleerde sirkels"},
        {"type": "input", "text": "Ná die translasie in die vorige vraag, bepaal die kortste afstand van die sirkel na die x-as.", "answer": "3", "topic": "Kortste afstande & getransleerde sirkels"},
        {"type": "input", "text": "P(9; 12) en die sirkel x² + y² = 25. Bepaal die kortste afstand van P na die sirkel.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":230,\"view\":[-7,-7,13,15],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[9,12]},\"circ\":[[\"O\",5]],\"lab\":{\"O\":\"sw\",\"P\":\"e\"},\"dots\":[\"P\"]}'></div>", "answer": "10", "topic": "Kortste afstande & getransleerde sirkels"},
        {"type": "input", "text": "P(9; 12) en die sirkel x² + y² = 25. Bepaal die langste afstand van P na ’n punt op die sirkel.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":230,\"view\":[-7,-7,13,15],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"P\":[9,12]},\"circ\":[[\"O\",5]],\"lab\":{\"O\":\"sw\",\"P\":\"e\"},\"dots\":[\"P\"]}'></div>", "answer": "20", "topic": "Kortste afstande & getransleerde sirkels"},
        {"type": "mc", "text": "Vir watter waardes van k raak (x − k)² + (y − 2)² = 9 die y-as?", "options": ["k = ±3", "k = ±2", "k = ±9", "k = 0"], "answer": 0, "topic": "Kortste afstande & getransleerde sirkels"},
        {"type": "mc", "text": "Twee sirkels het radiusse 4 en 6, en hul middelpunte is 10 eenhede uitmekaar. Die sirkels:", "options": ["raak uitwendig", "sny in twee punte", "ontmoet nie", "raak inwendig"], "answer": 0, "topic": "Kortste afstande & getransleerde sirkels"},
        {"type": "input", "text": "(x + 1)² + (y − 5)² = 4 word getransleer deur (x; y) → (x + 4; y − 2). Bepaal die kortste afstand van die nuwe sirkel na die x-as.", "answer": "1", "topic": "Kortste afstande & getransleerde sirkels"}
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 7 Werkboek — Analitiese Meetkunde",
    questions: [
      { number: 1, text: "Sirkel: x² + y² − 8x + 2y + 8 = 0", parts: [
        { label: "a", text: "Skryf in standaardvorm deur die vierkant te voltooi.", marks: 4 },
        { label: "b", text: "Gee die middelpunt en radius.", marks: 2 },
        { label: "c", text: "Lê punt (6, −1) op, binne, of buite die sirkel?", marks: 2 }
      ]},
      { number: 2, text: "Sirkel met middelpunt C(3, 1) gaan deur A(−1, 4).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":240,\"view\":[-3.6,-5.4,9.4,8.4],\"axes\":{\"o\":false},\"pts\":{\"C\":[3,1],\"A\":[-1,4],\"S\":[-3.4,0.8],\"T\":[2,8]},\"seg\":[[\"S\",\"T\",\"ac\"],[\"C\",\"A\",\"mu dash\"]],\"circ\":[[\"C\",5]],\"lab\":{\"C\":\"se\",\"A\":\"nw\"},\"nolab\":[\"S\",\"T\"],\"dots\":[\"C\",\"A\"]}'></div>", parts: [
        { label: "a", text: "Bepaal die radius.", marks: 2 },
        { label: "b", text: "Skryf die vergelyking van die sirkel.", marks: 2 },
        { label: "c", text: "Bepaal die vergelyking van die raaklyn aan die sirkel by A.", marks: 4 }
      ]},
      { number: 3, text: "Lyn y = 2x + k is 'n raaklyn aan die sirkel x² + y² = 5.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":220,\"view\":[-4.2484,-4.2484,4.2484,4.2484],\"axes\":{\"o\":false},\"pts\":{\"O\":[0,0],\"A\":[-3.634,-2.268],\"B\":[-0.366,4.268],\"C\":[0.366,-4.268],\"D\":[3.634,2.268]},\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",\"ac\"]],\"circ\":[[\"O\",2.236]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>", parts: [
        { label: "a", text: "Vervang die lyn in die sirkelvergelyking.", marks: 2 },
        { label: "b", text: "Gebruik Δ = 0 om k te bepaal.", marks: 3 },
        { label: "c", text: "Skryf albei raaklynvergelykings.", marks: 1 }
      ]},
      { number: 4, text: "<strong>Eksamenstyl-vraag</strong> — ’n Sirkel het vergelyking x² + y² − 6x + 4y − 12 = 0. P(7; 1) en R(10; 6) is punte.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":240,\"view\":[-3.6,-8.4,12,8.4],\"axes\":{\"o\":false},\"pts\":{\"C\":[3,-2],\"P\":[7,1],\"R\":[10,6]},\"circ\":[[\"C\",5]],\"lab\":{\"P\":\"e\",\"R\":\"n\"},\"nolab\":[\"C\"],\"dots\":[\"P\",\"R\"]}'></div>", parts: [
        { label: "a", text: "Bepaal die middelpunt en radius van die sirkel.", marks: 3 },
        { label: "b", text: "Toon dat P op die sirkel lê.", marks: 1 },
        { label: "c", text: "Bepaal die vergelyking van die raaklyn aan die sirkel by P.", marks: 4 },
        { label: "d", text: "Bepaal die koördinate van die punt waar hierdie raaklyn die x-as sny.", marks: 2 },
        { label: "e", text: "Bereken die lengte van ’n raaklyn vanaf R aan die sirkel getrek.", marks: 3 }
      ]}
    ],
    answers: {
      1: { a: "(x−4)²−16+(y+1)²−1+8=0→(x−4)²+(y+1)²=9", b: "Middelpunt (4,−1); r=3", c: "(6−4)²+(−1+1)²=4<9→binne" },
      2: { a: "r=√[(−1−3)²+(4−1)²]=√(16+9)=5", b: "(x−3)²+(y−1)²=25", c: "m_CA=(4−1)/(−1−3)=−3/4; m_raak=4/3; y−4=(4/3)(x+1)→y=(4/3)x+16/3" },
      3: { a: "x²+(2x+k)²=5→5x²+4kx+k²−5=0", b: "Δ=16k²−20(k²−5)=0→−4k²+100=0→k²=25→k=±5", c: "y=2x+5 en y=2x−5" },
      4: { a: "(x − 3)² + (y + 2)² = 25: middelpunt (3; −2), r = 5", b: "49 + 1 − 42 + 4 − 12 = 0 ✓", c: "m(radius) = (1 + 2)/(7 − 3) = ¾, dus m(raaklyn) = −4/3; y − 1 = −4/3(x − 7) → y = −4/3x + 31/3", d: "0 = −4/3x + 31/3 → x = 7,75: (7,75; 0)", e: "CR² = (10 − 3)² + (6 + 2)² = 113; raaklynlengte = √(113 − 25) = √88 = 9,38 eenhede" }
    }
  }
});
