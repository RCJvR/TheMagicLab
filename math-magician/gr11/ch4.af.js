// Math Magician — Graad 11, Hoofstuk 4
// Analitiese Meetkunde

MathMagician.registerChapter(4, {
  topics: [
    {
      id: 400,
      chapter: 4,
      name: "Vergelyking van 'n lyn & hellingshoek",
      fullName: "Vergelyking van 'n lyn en die hellingshoek",
      lesson: {
        heading: "Vergelyking van 'n lyn en hellingshoek",
        sub: "Hoofstuk 4 · Onderwerp 1",
        body: `
          <p>Graad 11 Analitiese Meetkunde brei Graad 10 uit om die <strong>hellingshoek</strong> en meer komplekse lynprobleme in te sluit.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Vorme van die vergelyking van 'n lyn</div>
            <p>
              <strong>Gradiënt-afsnit-vorm:</strong> <span class="math">y = mx + c</span><br>
              <strong>Punt-gradiënt-vorm:</strong> <span class="math">y − y₁ = m(x − x₁)</span><br>
              <strong>Twee-punt-vorm:</strong> <span class="math">(y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁)</span><br>
              <strong>Algemene vorm:</strong> <span class="math">ax + by + c = 0</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Hellingshoek (θ)</div>
            <p>
              Die <strong>hellingshoek</strong> is die hoek wat 'n lyn met die positiewe x-as maak, gemeet anti-kloksgewys, waar <span class="math">0° ≤ θ < 180°</span>.<br><br>
              <span class="math">tan θ = m</span> (waar m die gradiënt is)<br><br>
              As m > 0: skerp hoek (0° < θ < 90°)<br>
              As m < 0: stomp hoek (90° < θ < 180°)<br>
              As m = 0: θ = 0° (horisontale lyn)<br>
              Vertikale lyn: θ = 90° (ongedefinieerde gradiënt)
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-3,-2,3,5],"grid":1,"axes":{"ticks":1},"fn":[{"f":"2*x+3","c":"ac","lab":[0.3,4.4,"y = 2x + 3"]},{"f":"-x+1","c":"hl","lab":[-2.9,4.4,"y = −x + 1"]}],"pts":{"I":[-1.5,0],"P":[0,3],"X1":[0,0.0001],"J":[1,0],"Q":[-1,2],"X2":[2.5,0]},"nolab":["I","P","X1","J","Q","X2"],"ang":[["X1","I","P","63,4°","gn",20],["X2","J","Q","135°","or",14]],"cap":"tan θ = m: y = 2x + 3 maak 63,4° met die x-as, y = −x + 1 maak 135°"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld</div>
            <p>Lyn y = 2x + 3: m = 2, dus tan θ = 2 → θ = tan⁻¹(2) ≈ 63,4°<br>
            Lyn y = −x + 1: m = −1, dus tan θ = −1 → verwysingshoek 45° → θ = 135°</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Van ’n hoek na ’n vergelyking: ’n lyn deur A(5; 1) het ’n hellingshoek van 45°</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":220,"view":[-2,-5,7,3],"axes":{"ticks":1,"o":false},"pts":{"A":[5,1],"P":[4,0],"Q":[0,-4],"O":[0,0],"X":[6.5,0],"B":[7,3],"C":[-1,-5]},"poly":[["O","P","Q","fl"]],"seg":[["C","B","ac"]],"ang":[["X","P","A","45°","gn",22]],"nolab":["P","Q","O","X","B","C"],"lab":{"A":"nw"},"dots":["A","P","Q"]}'></div><div class="example-step"><span class="step-num">1</span><span>Gradiënt = tan van die hellingshoek: m = tan 45° = 1.</span></div><div class="example-step"><span class="step-num">2</span><span>y − 1 = 1(x − 5), dus y = x − 4.</span></div><div class="example-step"><span class="step-num">3</span><span>Op die x-as is y = 0, dus x = 4. Op die y-as is x = 0, dus y = −4.</span></div><div class="example-step"><span class="step-num">4</span><span>Die driehoek met die twee asse het sye van 4 en 4 langs die asse: oppervlakte = ½ × 4 × 4 = 8 vierkante eenhede.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Stomp hellingshoeke en loodregte lyne</div><div class="example-step"><span class="step-num">1</span><span>Hellingshoek 120°: m = tan 120° = −√3. Jou sakrekenaar gee −1,732.</span></div><div class="example-step"><span class="step-num">2</span><span>’n Lyn loodreg daarop het gradiënt 1/√3, want −√3 × 1/√3 = −1.</span></div><div class="example-step"><span class="step-num">3</span><span>Deur (0; 2) is die loodregte lyn y = (1/√3)x + 2.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Vanaf die algemene vorm: bepaal die gradiënt en hellingshoek van 2x + 5y − 10 = 0</div><div class="example-step"><span class="step-num">1</span><span>Kry y alleen: 5y = −2x + 10, dus y = −0,4x + 2.</span></div><div class="example-step"><span class="step-num">2</span><span>m = −0,4. Die verwysingshoek is tan⁻¹(0,4) = 21,8°.</span></div><div class="example-step"><span class="step-num">3</span><span>Die gradiënt is negatief, dus θ = 180° − 21,8° = 158,2°.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Lyn- &amp; Hellingshoek-Berekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Vind die hellingshoek vanaf 'n gradiënt, of 'n gradiënt vanaf 'n hoek. Kry dan die lynvergelyking deur 'n punt.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Gradiënt m</div><input id="g11c4m" type="number" value="2" step="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Punt x₁</div><input id="g11c4x1" type="number" value="0" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Punt y₁</div><input id="g11c4y1" type="number" value="3" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g11c4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function calc(){
                const m=parseFloat(document.getElementById('g11c4m').value);
                const x1=parseFloat(document.getElementById('g11c4x1').value);
                const y1=parseFloat(document.getElementById('g11c4y1').value);
                const out=document.getElementById('g11c4Out');
                if([m,x1,y1].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Voer geldige waardes in.</span>';return;}
                const rawTheta=Math.atan(m)*180/Math.PI;
                const theta=rawTheta<0?rawTheta+180:rawTheta;
                const c=y1-m*x1;
                const mPar=m;const mPerp=-1/m;
                let html='<span style="color:rgba(221,225,240,0.62);">tan θ = m = '+f(m)+' → θ = tan⁻¹('+f(m)+')'+(rawTheta<0?' + 180°':'')+'</span><br>';
                html+='<span style="color:#6ee7b7;">Hellingshoek θ = '+f(theta)+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Lyn deur ('+x1+'; '+y1+'): y − '+y1+' = '+f(m)+'(x − '+x1+')</span><br>';
                html+='<span style="color:#fcd34d;">y = '+f(m)+'x + '+f(c)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Parallelle gradiënt: </span><span style="color:#6ee7b7;">m∥ = '+f(mPar)+'</span>  ';
                html+='<span style="color:rgba(221,225,240,0.62);">Loodregte gradiënt: </span><span style="color:#6ee7b7;">m⊥ = '+f(mPerp)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c4Btn').addEventListener('click',calc);
              ['g11c4m','g11c4x1','g11c4y1'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));

            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Wanneer m < 0, gee tan⁻¹ 'n negatiewe hoek — tel 180° by om die korrekte hellingshoek in [0°; 180°) te kry. 'n Negatiewe gradiënt gee altyd 'n stomp hellingshoek.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Lyn deur A(−2; 1) en B(4; 5)</div><div class="example-step"><span class="step-num">1</span><span>m = (5 − 1)/(4 + 2) = 2/3.</span></div><div class="example-step"><span class="step-num">2</span><span>Inklinasie: tan θ = 2/3 → θ = 33,7°.</span></div><div class="example-step"><span class="step-num">3</span><span>Vergelyking: y − 1 = 2/3(x + 2) → y = 2/3x + 7/3.</span></div><div class="example-step"><span class="step-num">4</span><span>Vir ’n lyn met gradiënt −1: tan θ = −1 → θ = 180° − 45° = 135°.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> ’n Negatiewe gradiënt beteken ’n stomp inklinasie: tel 180° by die sakrekenaarantwoord.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "'n Lyn het gradiënt 1. Sy hellingshoek is:",
          options: ["30°", "45°", "60°", "90°"],
          answer: 1,
          topic: "Vergelyking van 'n lyn & hellingshoek"
        },
        {
          type: "mc",
          text: "'n Lyn maak 'n hoek van 120° met die positiewe x-as. Sy gradiënt is:",
          options: ["√3", "−√3", "1/√3", "−1/√3"],
          answer: 1,
          topic: "Vergelyking van 'n lyn & hellingshoek"
        },
        {
          type: "input",
          text: "'n Lyn gaan deur (2; 5) met gradiënt 3. Skryf die vergelyking in die vorm y = mx + c. Wat is c?",
          answer: "-1",
          altAnswers: ["−1"],
          topic: "Vergelyking van 'n lyn & hellingshoek"
        },
        {
          type: "mc",
          text: "Die hellingshoek van y = −√3·x + 2 is:",
          options: ["60°", "120°", "−60°", "150°"],
          answer: 1,
          topic: "Vergelyking van 'n lyn & hellingshoek"
        },
        {
          type: "mc",
          text: "Die vergelyking van 'n lyn deur (−1; 4) en (3; 0) is:",
          options: ["y = x + 5", "y = −x + 3", "y = x − 3", "y = −x + 5"],
          answer: 1,
          topic: "Vergelyking van 'n lyn & hellingshoek"
        },
        {
          type: "mc",
          text: "'n Lyn het 'n hellingshoek van 150°. Die vergelyking van 'n lyn loodreg daarop, deur (0; 4), is:",
          options: ["y = √3x + 4", "y = −√3x + 4", "y = (1/√3)x + 4", "y = −(1/√3)x + 4"],
          answer: 0,
          topic: "Vergelyking van 'n lyn & hellingshoek"
        },
        {
          type: "input",
          text: "'n Lyn gaan deur A(−2; 1) met 'n hellingshoek van 135°. Vind die x-koördinaat waar hierdie lyn die x-as sny.",
          answer: "-1",
          altAnswers: ["−1"],
          topic: "Vergelyking van 'n lyn & hellingshoek"
        },
        { type: "input", text: "'n Lyn met 'n inklinasiehoek van 135° gaan deur (2 ; 5). Bereken die oppervlakte van die driehoek wat dit met die twee asse vorm.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"view\":[-2,-2,9,9],\"axes\":{\"o\":false},\"pts\":{\"A\":[2,5],\"P\":[7,0],\"Q\":[0,7],\"O\":[0,0],\"X\":[8.8,0],\"B\":[-1.5,8.5],\"C\":[8.5,-1.5]},\"seg\":[[\"B\",\"C\",\"ac\"]],\"poly\":[[\"O\",\"P\",\"Q\",\"fl\"]],\"ang\":[[\"X\",\"P\",\"A\",\"135°\",\"gn\",18]],\"lab\":{\"A\":\"ne\"},\"nolab\":[\"P\",\"Q\",\"O\",\"X\",\"B\",\"C\"],\"dots\":[\"A\"]}'></div>", answer: "24.5", altAnswers: ["24,5","49/2"], topic: "Vergelyking van 'n lyn & hellingshoek" }
      ]
    },
    {
      id: 401,
      chapter: 4,
      name: "Parallelle, loodregte & komplekse probleme",
      fullName: "Parallelle lyne, loodregte lyne, en meerstap-analitiese meetkunde-probleme",
      lesson: {
        heading: "Parallelle, loodregte lyne, en komplekse probleme",
        sub: "Hoofstuk 4 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Parallelle en loodregte voorwaardes (opsomming + uitbreiding)</div>
            <p>
              <strong>Parallel:</strong> m₁ = m₂ (dieselfde gradiënt)<br>
              <strong>Loodreg:</strong> m₁ × m₂ = −1<br><br>
              Hoek tussen twee lyne met hellingshoeke θ₁ en θ₂:<br>
              <span class="math">tan α = |m₁ − m₂| / |1 + m₁m₂|</span><br>
              (waar α die skerp hoek tussen die lyne is)
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Komplekse probleem</div>
            <p>Driehoek met A(1;3), B(5;1), C(3;5).<br>
            Vind die vergelyking van die mediaan vanaf A na die middelpunt M van BC.<br>
            M = ((5+3)/2 ; (1+5)/2) = (4; 3)<br>
            m_AM = (3−3)/(4−1) = 0/3 = 0<br>
            Lyn AM: y = 3 (horisontaal)</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-1,-1,7,7],"grid":1,"axes":{"ticks":1},"pts":{"A":[1,3],"B":[5,1],"C":[3,5],"M":[4,3]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C"],["C","A"],["A","M","ac"]],"tick":[["B","M",1],["M","C",1]],"dots":true,"lab":{"A":"w","B":"se","C":"n","M":"e"},"cap":"Mediaan AM na die middelpunt M(4 ; 3) van BC"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 Belangrike konstruksies om te ken</div>
            <p>
              <strong>Mediaan:</strong> vanaf 'n hoekpunt na die middelpunt van die teenoorstaande sy<br>
              <strong>Hoogtelyn:</strong> vanaf 'n hoekpunt, loodreg op die teenoorstaande sy<br>
              <strong>Middelloodlyn:</strong> deur die middelpunt, loodreg op die lynstuk
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Werk terug vanaf ’n middelpunt, en bepaal ’n parallelle lyn</div><div class="example-step"><span class="step-num">1</span><span>M(5; 1) is die middelpunt van AB en A is (2; 3). Vir x: (2 + x)/2 = 5, dus x = 8.</span></div><div class="example-step"><span class="step-num">2</span><span>Vir y: (3 + y)/2 = 1, dus y = −1. B is (8; −1).</span></div><div class="example-step"><span class="step-num">3</span><span>Parallelle lyne het gelyke gradiënte. Die lyn deur (2; 1) parallel aan y = 3x + 1 is y − 1 = 3(x − 2), dus y = 3x − 5.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Die middelloodlyn van AB, met A(1; 1) en B(5; 3)</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":210,"view":[-0.8,-0.8,6.6,5.4],"axes":{"ticks":1,"o":false},"pts":{"A":[1,1],"B":[5,3],"M":[3,2],"P":[1.5,5],"Q":[4.2,-0.4]},"seg":[["A","B"],["P","Q","ac"]],"ra":[["B","M","P"]],"tick":[["A","M",1],["M","B",1]],"nolab":["P","Q"],"lab":{"A":"sw","B":"e","M":"s"},"dots":["A","B","M"]}'></div><div class="example-step"><span class="step-num">1</span><span>Middelpunt: M = ((1 + 5)/2; (1 + 3)/2) = (3; 2).</span></div><div class="example-step"><span class="step-num">2</span><span>Gradiënt van AB = (3 − 1)/(5 − 1) = ½, dus is die loodregte gradiënt −2.</span></div><div class="example-step"><span class="step-num">3</span><span>Deur M: y − 2 = −2(x − 3), dus y = −2x + 8.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Die hoogtelyn vanaf A(0; 7) na BC, met B(−1; 0) en C(5; 3)</div><div class="mf-fig" data-fig='{"t":"geo","w":250,"h":230,"view":[-2,-0.8,6.4,8.8],"axes":{"ticks":1,"o":false},"pts":{"A":[0,7],"B":[-1,0],"C":[5,3],"D":[2.6,1.8]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C"],["C","A"],["A","D","ac"]],"ra":[["C","D","A"]],"nolab":["D"],"lab":{"A":"ne","B":"nw","C":"e"},"dots":["A","B","C"]}'></div><div class="example-step"><span class="step-num">1</span><span>Gradiënt van BC = (3 − 0)/(5 + 1) = ½.</span></div><div class="example-step"><span class="step-num">2</span><span>Die hoogtelyn is loodreg op BC, dus is sy gradiënt −2.</span></div><div class="example-step"><span class="step-num">3</span><span>Dit gaan deur A, nie deur ’n middelpunt nie: y = −2x + 7.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Regte hoeke uit gradiënte: P(1; 1), Q(3; 4) en R(k; 2). Bepaal k as ∠PQR = 90°</div><div class="example-step"><span class="step-num">1</span><span>Die regte hoek is by Q, dus gebruik QP en QR. m(QP) = (4 − 1)/(3 − 1) = 3/2.</span></div><div class="example-step"><span class="step-num">2</span><span>Die produk van die gradiënte is −1, dus m(QR) = −2/3.</span></div><div class="example-step"><span class="step-num">3</span><span>m(QR) = (2 − 4)/(k − 3) = −2/3, dus k − 3 = 3 en k = 6.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Driehoek-Lynkonstruksie-Instrument</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Voer twee punte in — kry die mediaan, hoogtelyn (vanaf 'n derde hoekpunt), of middelloodlyn.</p>
            <div style="display:flex;gap:8px;margin-bottom:12px;">
              <button id="g11c4t2perp" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:13px;">Middelloodlyn</button>
              <button id="g11c4t2alt" style="background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;">Hoogtelyn</button>
              <button id="g11c4t2med" style="background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;">Mediaan</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">P₁ (x₁;y₁)</div><input id="g11c4t2x1" type="number" value="2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;"> <input id="g11c4t2y1" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;margin-left:4px;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">P₂ (x₂;y₂)</div><input id="g11c4t2x2" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;"> <input id="g11c4t2y2" type="number" value="5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;margin-left:4px;"></div>
              <div id="g11c4t2vPanel" style="display:none;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Hoekpunt V (x;y)</div><input id="g11c4t2vx" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;"> <input id="g11c4t2vy" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;text-align:center;margin-left:4px;"></div>
              <button id="g11c4t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g11c4t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              let mode='perp';
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function setMode(m){
                mode=m;
                ['perp','alt','med'].forEach(id=>{
                  const b=document.getElementById('g11c4t2'+id);
                  b.style.cssText=id===m?'background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:13px;':'background:rgba(99,102,241,0.15);color:#a5b4fc;padding:5px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:1px solid rgba(99,102,241,0.30);font-size:13px;';
                });
                document.getElementById('g11c4t2vPanel').style.display=m==='alt'?'':'none';
                document.getElementById('g11c4t2Out').innerHTML='';
              }
              ['perp','alt','med'].forEach(id=>document.getElementById('g11c4t2'+id).addEventListener('click',()=>setMode(id)));
              document.getElementById('g11c4t2Btn').addEventListener('click',()=>{
                const x1=parseFloat(document.getElementById('g11c4t2x1').value),y1=parseFloat(document.getElementById('g11c4t2y1').value);
                const x2=parseFloat(document.getElementById('g11c4t2x2').value),y2=parseFloat(document.getElementById('g11c4t2y2').value);
                const out=document.getElementById('g11c4t2Out');
                if([x1,y1,x2,y2].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Voer geldige koördinate in.</span>';return;}
                const mx=(x1+x2)/2,my=(y1+y2)/2;
                const mSeg=x2===x1?Infinity:(y2-y1)/(x2-x1);
                let html='';
                if(mode==='perp'){
                  const mPerp=mSeg===0?Infinity:-1/mSeg;
                  html='<span style="color:rgba(221,225,240,0.62);">Middelpunt M = ('+f(mx)+'; '+f(my)+')</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Gradiënt van lynstuk = '+f(mSeg)+'</span><br>';
                  if(mPerp===Infinity){html+='<span style="color:#6ee7b7;">Middelloodlyn: x = '+f(mx)+' (vertikale lyn)</span>';}
                  else{const c=my-mPerp*mx;html+='<span style="color:#6ee7b7;">Middelloodlyn: y = '+f(mPerp)+'x + '+f(c)+'</span>';}
                } else if(mode==='alt'){
                  const vx=parseFloat(document.getElementById('g11c4t2vx').value),vy=parseFloat(document.getElementById('g11c4t2vy').value);
                  if(isNaN(vx)||isNaN(vy)){out.innerHTML='<span style="color:#fca5a5;">Voer hoekpuntkoördinate in.</span>';return;}
                  const mAlt=mSeg===0?Infinity:-1/mSeg;
                  html='<span style="color:rgba(221,225,240,0.62);">Gradiënt van sy P₁P₂ = '+f(mSeg)+'</span><br>';
                  if(mAlt===Infinity){html+='<span style="color:#6ee7b7;">Hoogtelyn vanaf V: x = '+f(vx)+' (vertikaal)</span>';}
                  else{const c=vy-mAlt*vx;html+='<span style="color:#6ee7b7;">Hoogtelyn vanaf V('+vx+';'+vy+'): y = '+f(mAlt)+'x + '+f(c)+'</span>';}
                } else {
                  html='<span style="color:rgba(221,225,240,0.62);">Middelpunt M van P₁P₂ = ('+f(mx)+'; '+f(my)+')</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Die mediaan gaan van ’n hoekpunt na M. Voer ’n hoekpunt hieronder in om die lyn te kry:</span><br>';
                  const vx=parseFloat(document.getElementById('g11c4t2vx').value)||0,vy=parseFloat(document.getElementById('g11c4t2vy').value)||0;
                  const mMed=mx===vx?Infinity:(my-vy)/(mx-vx);
                  if(mMed===Infinity){html+='<span style="color:#6ee7b7;">Mediaan: x = '+f(vx)+'</span>';}
                  else{const c=my-mMed*mx;html+='<span style="color:#6ee7b7;">Mediaan: y = '+f(mMed)+'x + '+f(c)+'</span>';}
                }
                out.innerHTML=html;
              });
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Die hoogtelyn vanaf hoekpunt V na sy P₁P₂ het gradiënt −1/m(P₁P₂) en gaan deur V. Die middelloodlyn het dieselfde gradiënt, maar gaan deur die <em>middelpunt</em> van P₁P₂.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Die lyn deur P(k; 3) en Q(2; −1) is loodreg op y = 2x + 5. Bepaal k</div><div class="example-step"><span class="step-num">1</span><span>Loodregte gradiënte vermenigvuldig tot −1, dus m(PQ) = −½.</span></div><div class="example-step"><span class="step-num">2</span><span>m(PQ) = (3 − (−1))/(k − 2) = 4/(k − 2).</span></div><div class="example-step"><span class="step-num">3</span><span>4/(k − 2) = −½ → k − 2 = −8.</span></div><div class="example-step"><span class="step-num">4</span><span>k = −6.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Loodregte gradiënte is negatiewe omgekeerdes (2 → −½), nie net negatiewe (2 → −2) nie.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Die hoogtelyn vanaf A(0; 4) na sy BC waar B(2; 0) en C(6; 2). Gradiënt van BC:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":200,\"view\":[-1,-1,7,5],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[0,4],\"B\":[2,0],\"C\":[6,2],\"D\":[2.8,0.4]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"A\",\"D\",\"ac\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"ra\":[[\"C\",\"D\",\"A\"]],\"lab\":{\"A\":\"e\",\"B\":\"s\",\"C\":\"e\"},\"nolab\":[\"D\"],\"dots\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["½", "2", "−2", "−½"],
          answer: 0,
          topic: "Parallelle, loodregte & komplekse probleme"
        },
        {
          type: "mc",
          text: "Twee lyne het gradiënte 3 en −⅓. Hulle is:",
          options: ["Parallel", "Loodreg", "Dieselfde", "Nie een van die twee nie"],
          answer: 1,
          topic: "Parallelle, loodregte & komplekse probleme"
        },
        {
          type: "input",
          text: "M(3; 1) is die middelpunt van AB. A is (−1; 3). Vind die x-koördinaat van B.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":190,\"view\":[-2,-2,8,4.4],\"axes\":{\"o\":false},\"pts\":{\"A\":[-1,3],\"M\":[3,1],\"B\":[7,-1]},\"seg\":[[\"A\",\"B\"]],\"tick\":[[\"A\",\"M\",1],[\"M\",\"B\",1]],\"lab\":{\"A\":\"n\",\"M\":\"ne\",\"B\":\"ne\"},\"dots\":[\"A\",\"B\",\"M\"]}'></div>",
          answer: "7",
          topic: "Parallelle, loodregte & komplekse probleme"
        },
        {
          type: "mc",
          text: "Die middelloodlyn van lynstuk PQ waar P(2;4) en Q(6;2) gaan deur die middelpunt:",
          options: ["(4; 3)", "(4; 2)", "(3; 4)", "(8; 6)"],
          answer: 0,
          topic: "Parallelle, loodregte & komplekse probleme"
        },
        {
          type: "mc",
          text: "'n Lyn is parallel aan y = 2x − 3 en gaan deur (1; 5). Sy y-afsnit is:",
          options: ["3", "7", "−3", "1"],
          answer: 0,
          topic: "Parallelle, loodregte & komplekse probleme"
        },
        {
          type: "mc",
          text: "△ABC het A(−3; 2), B(5; −2), C(1; 6). Die vergelyking van die middelloodlyn van AB is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":240,\"view\":[-4,-3,6.4,7.4],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[-3,2],\"B\":[5,-2],\"C\":[1,6]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"ne\"},\"dots\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["y = 2x − 2", "y = 2x + 2", "y = −½x + 2", "y = −2x + 2"],
          answer: 0,
          topic: "Parallelle, loodregte & komplekse probleme"
        },
        {
          type: "input",
          text: "△ABC het A(−1; −2), B(3; 6), C(5; 5). Bereken die gradiënte van BA en BC, en gee dus die waarde van m_BA × m_BC (dit toon of hoek B = 90°).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":250,\"view\":[-2.4,-3,7,7.4],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[-1,-2],\"B\":[3,6],\"C\":[5,5]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"lab\":{\"A\":\"w\",\"B\":\"n\",\"C\":\"e\"},\"dots\":[\"A\",\"B\",\"C\"]}'></div>",
          answer: "-1",
          altAnswers: ["−1"],
          topic: "Parallelle, loodregte & komplekse probleme"
        },
        { type: "input", text: "A(0 ; 0), B(4 ; 2) en C(k ; 8) is gegee. Vir watter waarde van k is ∠ABC = 90°?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":240,\"view\":[-1,-1,6.4,9],\"axes\":{\"o\":false},\"pts\":{\"A\":[0,0],\"B\":[4,2],\"C\":[1,8]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"lab\":{\"A\":\"nw\",\"B\":\"e\"},\"nolab\":[\"C\"],\"dots\":[\"A\",\"B\"]}'></div>", answer: "1", topic: "Parallelle, loodregte & komplekse probleme" }
      ]
    },
    {
      id: 402,
      chapter: 4,
      name: "Hoek tussen twee lyne",
      fullName: "Vind die hoek tussen twee lyne deur hul hellingshoeke te gebruik",
      lesson: {
        heading: "Hoek tussen twee lyne",
        sub: "Hoofstuk 4 · Onderwerp 3",
        body: `
          <p>'n Algemene CAPS-styl vraag gee drie punte wat 'n driehoek vorm en vra vir die grootte van 'n hoek by een hoekpunt — dit word gevind deur die hellingshoeke van die twee lyne wat daar ontmoet, te gebruik.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Metode: hoek tussen twee lyne by 'n gemeenskaplike punt</div>
            <p>
              1. Vind die gradiënt van elke lyn wat by die hoekpunt ontmoet.<br>
              2. Vind die hellingshoek van elke lyn: <span class="math">tan θ = m</span>.<br>
              3. Die hoek tussen die lyne (binnehoek van die driehoek) is die <strong>verskil</strong> tussen die twee hellingshoeke — neem die positiewe verskil. Die twee lyne maak twee hoeke: hierdie verskil, en 180° minus hierdie verskil. Gebruik ’n skets om te sien watter een binne die driehoek is.<br><br>
              Alternatiewe direkte formule vir die skerp hoek tussen twee lyne:<br>
              <span class="math">tan α = |m₁ − m₂| / |1 + m₁m₂|</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld</div>
            <p>A(2; 5), B(−3; −4), C(4; −2). Vind <strong>Ĉ</strong> = die hoek by C in △ABC (hoek ACB).<br>
            <span class="math">m_CA = (5−(−2))/(2−4) = 7/(−2) = −3,5</span> → θ₁ = tan⁻¹(−3,5) + 180° ≈ 105,9°<br>
            <span class="math">m_CB = (−4−(−2))/(−3−4) = −2/−7 ≈ 0,286</span> → θ₂ = tan⁻¹(0,286) ≈ 15,9°<br>
            Hoek ACB = θ₁ − θ₂ ≈ 105,9° − 15,9° = 90,0°. (Trouens m_CA × m_CB = −3,5 × 2/7 = −1, dus CA ⊥ CB en Ĉ = 90° presies.)</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-4,-5,6,6],"grid":1,"axes":{"ticks":2},"pts":{"A":[2,5],"B":[-3,-4],"C":[4,-2]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C","ac"],["C","A","ac"]],"ang":[["A","C","B","Ĉ","gn",18]],"dots":true,"lab":{"A":"n","B":"sw","C":"e"},"cap":"Ĉ = inklinasie van CA − inklinasie van CB"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 Skets eers</div>
            <p>Maak altyd 'n rowwe skets. Die hoek wat jy soek, is die een wat fisies <em>binne</em> die driehoek by daardie hoekpunt is — dit help jou besluit of jy die twee hellingshoeke moet optel of aftrek, en vang tekenfoute op.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Wanneer een sy horisontaal is: P(0; 0), Q(5; 0) en R(3; 4)</div><div class="mf-fig" data-fig='{"t":"geo","w":240,"h":190,"view":[-1,-1,6.4,5],"axes":{"ticks":1,"o":false},"pts":{"P":[0,0],"Q":[5,0],"R":[3,4],"X":[6.3,0]},"poly":[["P","Q","R","fl"]],"seg":[["P","Q"],["Q","R"],["R","P"]],"ang":[["Q","P","R","53,1°","gn",30],["R","Q","P","63,4°","or",18]],"nolab":["X"],"lab":{"P":"sw","Q":"se","R":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>Hoek by P: PQ het ’n hellingshoek van 0°. Vir PR is tan θ = 4/3, dus θ = 53,1°. ∠RPQ = 53,1°.</span></div><div class="example-step"><span class="step-num">2</span><span>Hoek by Q: m(QR) = (4 − 0)/(3 − 5) = −2, dus is die hellingshoek 180° − 63,4° = 116,6°.</span></div><div class="example-step"><span class="step-num">3</span><span>Daardie hoek is buite die driehoek. Binne is ∠PQR = 180° − 116,6° = 63,4°.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Wanneer die hoek binne die driehoek stomp is: A(0; 0), B(4; 2) en C(−2; −4). Bepaal ∠BAC</div><div class="mf-fig" data-fig='{"t":"geo","w":240,"h":220,"view":[-3.4,-5,5.4,3.4],"axes":{"ticks":1,"o":false},"pts":{"A":[0,0],"B":[4,2],"C":[-2,-4]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C"],["C","A"]],"ang":[["C","A","B","","gn",16]],"lab":{"A":"nw","B":"ne","C":"sw"}}'></div><div class="example-step"><span class="step-num">1</span><span>m(AB) = ½, dus is sy hellingshoek 26,6°. m(AC) = 2, dus is sy hellingshoek 63,4°.</span></div><div class="example-step"><span class="step-num">2</span><span>Die verskil is 63,4° − 26,6° = 36,8°.</span></div><div class="example-step"><span class="step-num">3</span><span>Die skets toon ’n stomp hoek by A, dus ∠BAC = 180° − 36,8° = 143,2°.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Hoek-Tussen-Twee-Lyne-Berekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Voer twee gradiënte in — kry elke hellingshoek en die skerp hoek tussen die lyne.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Gradiënt m₁</div><input id="g11c4t3m1" type="number" value="-3.5" step="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Gradiënt m₂</div><input id="g11c4t3m2" type="number" value="0.286" step="0.001" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c4t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g11c4t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(2)).toString();}
              function incl(m){const r=Math.atan(m)*180/Math.PI;return r<0?r+180:r;}
              function calc(){
                const m1=parseFloat(document.getElementById('g11c4t3m1').value);
                const m2=parseFloat(document.getElementById('g11c4t3m2').value);
                const out=document.getElementById('g11c4t3Out');
                if([m1,m2].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Voer geldige gradiënte in.</span>';return;}
                const t1=incl(m1),t2=incl(m2);
                const diff=Math.abs(t1-t2);
                const interior=diff>90?180-diff:diff;
                const acuteFormula=Math.atan(Math.abs((m1-m2)/(1+m1*m2)))*180/Math.PI;
                let html='<span style="color:rgba(221,225,240,0.62);">θ₁ = tan⁻¹('+f(m1)+')'+(m1<0?' + 180°':'')+' = '+f(t1)+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">θ₂ = tan⁻¹('+f(m2)+')'+(m2<0?' + 180°':'')+' = '+f(t2)+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Verskil |θ₁ − θ₂| = '+f(diff)+'°</span><br>';
                html+='<span style="color:#6ee7b7;">Hoek tussen die lyne ≈ '+f(interior)+'°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Kontroleer via tan α = |m₁−m₂|/|1+m₁m₂| → α ≈ '+f(acuteFormula)+'° (skerp hoek tussen lyne)</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c4t3Btn').addEventListener('click',calc);
              ['g11c4t3m1','g11c4t3m2'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));
              calc();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>As albei lyne positiewe gradiënte het, trek die hellingshoeke direk van mekaar af. As een gradiënt negatief is, is sy hellingshoek stomp — die binnehoek van 'n driehoek is gewoonlik die verskil tussen die twee hellingshoeke.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Lyn 1 het hellingshoek 40°, lyn 2 het hellingshoek 110°. Die hoek tussen hulle is:",
          options: ["70°", "150°", "40°", "110°"],
          answer: 0,
          topic: "Hoek tussen twee lyne"
        },
        {
          type: "mc",
          text: "'n Lyn het gradiënt 1 (θ₁ = 45°) en 'n ander het gradiënt −1 (θ₂ = 135°). Die hoek tussen hulle is:",
          options: ["90°", "180°", "45°", "135°"],
          answer: 0,
          topic: "Hoek tussen twee lyne"
        },
        {
          type: "input",
          text: "A(0;0), B(4;0), C(2;2). Vind die grootte van hoek B (hoek ABC), tot die naaste graad. (Wenk: vind die gradiënte van BA en BC, dan hul hellingshoeke.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"view\":[-1,-1,5.4,3.4],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[0,0],\"B\":[4,0],\"C\":[2,2]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"ang\":[[\"C\",\"B\",\"A\",\"?\",\"or\",18]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\"}}'></div>",
          answer: "45",
          topic: "Hoek tussen twee lyne"
        },
        {
          type: "mc",
          text: "Deur tan α = |m₁ − m₂|/|1 + m₁m₂| te gebruik met m₁ = 2 en m₂ = 3, is tan α gelyk aan:",
          options: ["1/7", "5", "1", "7"],
          answer: 0,
          topic: "Hoek tussen twee lyne"
        },
        {
          type: "mc",
          text: "Twee lyne is loodreg. Wat is die hoek tussen hulle?",
          options: ["90°", "0°", "180°", "Kan nie bepaal word nie"],
          answer: 0,
          topic: "Hoek tussen twee lyne"
        },
        {
          type: "input",
          text: "Lyn 1 gaan deur (1;2) en (4;8). Lyn 2 gaan deur (0;5) en (3;−1). Vind die hoek tussen die twee lyne, tot die naaste graad.",
          answer: "53",
          topic: "Hoek tussen twee lyne"
        },
        {
          type: "input",
          text: "Driehoek PQR het P(0;0), Q(6;0), R(2;4). Vind die grootte van hoek QPR, tot die naaste graad.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":200,\"view\":[-1,-1,7.4,5.2],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"P\":[0,0],\"Q\":[6,0],\"R\":[2,4]},\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"P\"]],\"poly\":[[\"P\",\"Q\",\"R\",\"fl\"]],\"ang\":[[\"Q\",\"P\",\"R\",\"?\",\"or\",18]],\"lab\":{\"P\":\"sw\",\"Q\":\"se\",\"R\":\"n\"}}'></div>",
          answer: "63",
          topic: "Hoek tussen twee lyne"
        },
        { type: "input", text: "Driehoek ABC het hoekpunte A(0 ; 0), B(6 ; 0) en C(2 ; 4).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":200,\"view\":[-1,-1,7,5],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[2,4]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"ang\":[[\"A\",\"C\",\"B\",\"?\",\"ac\"]],\"dots\":true,\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\"}}'></div>Gebruik inklinasies om ∠ACB te bereken, tot die naaste graad.", answer: "72", topic: "Hoek tussen twee lyne" }
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 4 Werkboek — Analitiese Meetkunde",
    questions: [
      {
        number: 1,
        text: "Lyn ℓ het vergelyking 3x − 2y + 6 = 0.",
        parts: [
          { label: "a", text: "Skryf in gradiënt-afsnit-vorm.", marks: 2 },
          { label: "b", text: "Gee die gradiënt en y-afsnit.", marks: 2 },
          { label: "c", text: "Vind die hellingshoek (tot 1 desimale plek).", marks: 2 },
          { label: "d", text: "Skryf die vergelyking van 'n lyn parallel aan ℓ deur (4; −1).", marks: 3 },
          { label: "e", text: "Skryf die vergelyking van 'n lyn loodreg op ℓ deur (0; 0).", marks: 3 }
        ]
      },
      {
        number: 2,
        text: "A(−2; 1), B(4; 5), C(6; −1) is hoekpunte van △ABC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":220,\"view\":[-3,-2,7.4,6.4],\"axes\":{\"ticks\":1,\"o\":false},\"pts\":{\"A\":[-2,1],\"B\":[4,5],\"C\":[6,-1]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"lab\":{\"A\":\"w\",\"B\":\"n\",\"C\":\"s\"},\"dots\":[\"A\",\"B\",\"C\"]}'></div>",
        parts: [
          { label: "a", text: "Vind die middelpunt M van BC.", marks: 1 },
          { label: "b", text: "Vind die vergelyking van die mediaan AM.", marks: 3 },
          { label: "c", text: "Vind die vergelyking van die hoogtelyn vanaf B na AC.", marks: 4 },
          { label: "d", text: "Bereken die lengte van die mediaan AM (los jou antwoord in eenvoudigste wortelvorm).", marks: 3 }
        ]
      },
      { number: 3, text: "<strong>Eksamenstyl-vraag</strong> — A(−1; 2), B(3; 4) en C(5; 0) is die hoekpunte van △ABC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":220,\"view\":[-3.4,-1,6.8,5.5],\"axes\":true,\"pts\":{\"A\":[-1,2],\"B\":[3,4],\"C\":[5,0]},\"dots\":true,\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ac\"],[\"B\",\"C\",\"ac\"],[\"C\",\"A\",\"ac\"]],\"names\":{\"A\":\"A(−1; 2)\",\"B\":\"B(3; 4)\",\"C\":\"C(5; 0)\"},\"lab\":{\"A\":\"nw\",\"B\":\"n\",\"C\":\"se\"}}'></div>", parts: [{ label: "a", text: "Bereken die gradiënt van AB.", marks: 2 }, { label: "b", text: "Bereken die inklinasiehoek van AB.", marks: 2 }, { label: "c", text: "Toon dat AB ⊥ BC.", marks: 3 }, { label: "d", text: "Bepaal die vergelyking van die lyn deur C parallel aan AB.", marks: 3 }, { label: "e", text: "Bereken die oppervlakte van △ABC.", marks: 3 }, { label: "f", text: "Bereken ∠BAC. Gee ’n rede.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "y = (3/2)x + 3",
        b: "m = 3/2; c = 3",
        c: "θ = tan⁻¹(1.5) ≈ 56.3°",
        d: "y+1=(3/2)(x−4) → y=(3/2)x−7",
        e: "m_perp=−2/3; y=−(2/3)x"
      },
      2: {
        a: "M = (5; 2)",
        b: "m=(2−1)/(5−(−2))=1/7; y−1=(1/7)(x+2) → y=(1/7)x+9/7",
        c: "m_AC=(−1−1)/(6−(−2))=−1/4; m_alt=4; y−5=4(x−4) → y=4x−11",
        d: "AM = √[(5−(−2))² + (2−1)²] = √(49+1) = √50 = 5√2"
      },
      3: { a: "m = (4 − 2)/(3 + 1) = ½", b: "tan θ = ½ → θ = 26,57°", c: "m(BC) = (0 − 4)/(5 − 3) = −2; ½ × (−2) = −1, dus AB ⊥ BC", d: "y = ½x + c; 0 = ½(5) + c → c = −5/2; y = ½x − 5/2", e: "AB = √(16 + 4) = √20; BC = √(4 + 16) = √20; oppervlakte = ½ × AB × BC = ½ × 20 = 10 vierkante eenhede", f: "∠B = 90° en AB = BC, dus is △ABC ’n gelykbenige reghoekige driehoek: ∠BAC = 45°" }
    }
  }
});
