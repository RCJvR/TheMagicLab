// Math Magician — Graad 12, Hoofstuk 5
// Polinome — Resttheorema, Faktorteorema, Kubieke Vergelykings

MathMagician.registerChapter(5, {
  topics: [
    {
      id: 500,
      chapter: 5,
      name: "Resttheorema & faktorteorema",
      fullName: "Polinoomdeling, resttheorema, en faktorteorema",
      lesson: {
        heading: "Resttheorema en faktorteorema",
        sub: "Hoofstuk 5 · Onderwerp 1",
        body: `
          <p>Die <strong>resttheorema</strong> en <strong>faktorteorema</strong> laat ons toe om doeltreffend met polinome te werk sonder lang deling.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Resttheorema</div>
            <p>
              Wanneer die polinoom p(x) gedeel word deur (x − a), is die res <span class="math">p(a)</span>.<br><br>
              As die res 0 is, dan is (x − a) 'n <strong>faktor</strong> van p(x).
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Faktorteorema</div>
            <p>
              (x − a) is 'n faktor van p(x) as en slegs as <span class="math">p(a) = 0</span>.<br><br>
              Om faktore van 'n kubieke p(x) = ax³ + bx² + cx + d te vind:<br>
              1. Toets faktore van <span class="math">d/a</span> (rasionale-wortel-teorema)<br>
              2. Sodra een faktor (x − a) gevind is, deel om 'n kwadratiese te kry<br>
              3. Faktoriseer die kwadratiese
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld</div>
            <p>p(x) = x³ − 2x² − 5x + 6<br>
            Toets x = 1: p(1) = 1 − 2 − 5 + 6 = 0 ✓ → (x − 1) is 'n faktor<br>
            Deel: p(x) = (x − 1)(x² − x − 6) = (x − 1)(x − 3)(x + 2)<br>
            Wortels: x = 1, 3, −2</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-3,-9,4,10],"grid":1,"axes":{"ticks":2},"free":true,"fn":[{"f":"x*x*x-2*x*x-5*x+6","c":"ac"}],"pts":{"A":[-2,0],"B":[1,0],"C":[3,0],"D":[0,6]},"dots":true,"names":{"A":"−2","B":"1","C":"3","D":"(0 ; 6)"},"lab":{"A":"nw","B":"ne","C":"se","D":"e"},"cap":"p(x) = (x − 1)(x − 3)(x + 2): wortels −2, 1 en 3"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Sintetiese deling (kort metode)</div>
            <p>
              Om p(x) deur (x − a) te deel: skryf koëffisiënte van p(x) neer, bring die eerste af, dan vermenigvuldig met a en tel herhaaldelik op.<br>
              Die laaste getal is die res.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Deel ’n derdegraadse uitdrukking deur ’n faktor: x³ − 4x² + x + 6 en (x − 2)</div><div class="example-step"><span class="step-num">1</span><span>(x − 2) is ’n faktor, want 8 − 16 + 2 + 6 = 0.</span></div><div class="example-step"><span class="step-num">2</span><span>Skryf (x − 2)(x² + kx − 3). Die x² kom van x³ ÷ x, en die −3 kom van 6 ÷ (−2).</span></div><div class="example-step"><span class="step-num">3</span><span>Vergelyk die x²-terme: kx² − 2x² = −4x², dus is k = −2.</span></div><div class="example-step"><span class="step-num">4</span><span>(x − 2)(x² − 2x − 3) = (x − 2)(x − 3)(x + 1).</span></div><div class="example-step"><span class="step-num">5</span><span>Die kort metode gee dieselfde getalle. Gebruik 2 met die koëffisiënte 1; −4; 1; 6: bring 1 af, dan −4 + 2 = −2, dan 1 − 4 = −3, dan 6 − 6 = 0. Die laaste getal, 0, is die res.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Rest-/Faktorteorema-Sakrekenaar</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer koëffisiënte van p(x) = ax³+bx²+cx+d en 'n waarde in — bereken p(a) (die res).</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a (x³)</div><input id="g12c5a" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b (x²)</div><input id="g12c5b" type="number" value="-2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c (x)</div><input id="g12c5c" type="number" value="-5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">d (konst.)</div><input id="g12c5d" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Deel deur (x−k), k=</div><input id="g12c5k" type="number" value="1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c5Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Evalueer</button>
            </div>
            <div id="g12c5Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const a=gv('g12c5a'),b=gv('g12c5b'),c=gv('g12c5c'),d=gv('g12c5d'),k=gv('g12c5k');
                const out=document.getElementById('g12c5Out');
                if([a,b,c,d,k].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Voer alle waardes in.</span>';return;}
                const rem=a*k*k*k+b*k*k+c*k+d;
                const pstr=(a!==0?a+'x³':'')+(b>=0&&a!==0?'+':'')+b+'x²'+(c>=0?'+':'')+c+'x'+(d>=0?'+':'')+d;
                let html='<span style="color:rgba(221,225,240,0.62);">p(x) = '+pstr+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">p('+k+') = '+a+'('+k+')³ + '+b+'('+k+')² + '+c+'('+k+') + '+d+'</span><br>';
                html+='<span style="color:'+(rem===0?'#6ee7b7':'#fcd34d')+';">p('+k+') = '+rem+'</span><br>';
                if(rem===0) html+='<span style="color:#6ee7b7;">✅ (x − '+k+") IS ’n faktor van p(x)</span>";
                else html+='<span style="color:rgba(221,225,240,0.62);">Res wanneer gedeel deur (x − '+k+') = '+rem+'</span>';
                out.innerHTML=html;
              }
              ['g12c5a','g12c5b','g12c5c','g12c5d','g12c5k'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c5Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: f(x) = x³ + px² + qx − 6 het ’n faktor (x − 1) en laat ’n res van −12 wanneer dit deur (x + 2) gedeel word. Bepaal p en q</div><div class="example-step"><span class="step-num">1</span><span>f(1) = 0: 1 + p + q − 6 = 0 → p + q = 5.</span></div><div class="example-step"><span class="step-num">2</span><span>f(−2) = −12: −8 + 4p − 2q − 6 = −12 → 2p − q = 1.</span></div><div class="example-step"><span class="step-num">3</span><span>Tel die vergelykings op: 3p = 6 → p = 2, dus q = 3.</span></div><div class="example-step"><span class="step-num">4</span><span>Kontroleer: f(x) = x³ + 2x² + 3x − 6 en f(1) = 1 + 2 + 3 − 6 = 0 ✓.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Om deur (x + 2) te deel, beteken om x = −2 te vervang, nie x = 2 nie.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "p(x) = x³ − 3x + 2. Bepaal die res wanneer gedeel deur (x − 2).", options: ["4", "0", "2", "6"], answer: 0, topic: "Resttheorema & faktorteorema" },
        { type: "mc", text: "As p(3) = 0, watter een is 'n faktor van p(x)?", options: ["(x + 3)", "(x − 3)", "(3x − 1)", "(x · 3)"], answer: 1, topic: "Resttheorema & faktorteorema" },
        { type: "input", text: "p(x) = 2x³ − 3x² + x − 4. Bepaal p(2).", answer: "2", topic: "Resttheorema & faktorteorema" },
        { type: "mc", text: "Om 'n faktor van x³ + x² − 4x − 4 te vind, toets heelgetal-faktore van:", options: ["1", "4", "−4", "Beide B en C"], answer: 3, topic: "Resttheorema & faktorteorema" },
        { type: "mc", text: "x³ − 6x² + 11x − 6 = (x−1)(x−2)(x−3). Die som van die wortels is:", options: ["6", "11", "−6", "−11"], answer: 0, topic: "Resttheorema & faktorteorema" },
        { type: "mc", text: "Los op vir x: x³ + 2x² − 5x − 6 = 0", options: ["x = −3, −1, 2", "x = −1, 1, 6", "x = 1, 2, 3", "x = −2, 1, 3"], answer: 0, topic: "Resttheorema & faktorteorema" },
        { type: "input", text: "p(x) = x³ − 2x² + 3x − 5. R₁ is die res wanneer p(x) gedeel word deur (x − 3), en R₂ is die res wanneer p(x) gedeel word deur (x + 1). Bereken R₁ − R₂.", answer: "24", topic: "Resttheorema & faktorteorema" }
      ]
    },
    {
      id: 501,
      chapter: 5,
      name: "Kubieke polinome — skets & oplos",
      fullName: "Oplos van kubieke vergelykings en skets van kubieke funksies",
      lesson: {
        heading: "Kubieke vergelykings en grafieke",
        sub: "Hoofstuk 5 · Onderwerp 2",
        body: `
          <div class="tip-box"><span class="tip-icon">💡</span><span>Sommige stappe in hierdie les gebruik die afgeleide, f′(x), om draaipunte te bepaal. Die volgende hoofstuk leer dit. As jy nog nie daardie hoofstuk gedoen het nie, slaan daardie stappe nou oor en kom later terug.</span></div>
          <div class="def-box">
            <div class="def-box-title">📖 Oplos van kubieke vergelykings</div>
            <p>
              Algemene metode:<br>
              1. Skuif alle terme na een kant → p(x) = 0<br>
              2. Vind een wortel met die faktorteorema<br>
              3. Faktoriseer as (x − a)(kwadratiese) = 0<br>
              4. Los die kwadratiese op (kan 0, 1, of 2 verdere reële oplossings hê)
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Skets van y = ax³ + bx² + cx + d</div>
            <p>
              Sleutelkenmerke om te vind met differensiaalrekene (uit Hst. 6) of algebra:<br>
              • y-afsnit: stel x = 0<br>
              • x-afsnitte: los p(x) = 0 op (faktorteorema)<br>
              • Draaipunte: los p'(x) = 0 op<br>
              • Eindgedrag: as a > 0, val links/styg regs; as a &lt; 0, styg links/val regs<br>
              • Buigpunt: waar konkawiteit verander (p''(x) = 0)
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Skets y = x³ − 3x + 2</div>
            <p>y-afsnit: (0, 2)<br>
            x-afsnitte: faktoriseer → (x−1)²(x+2) → x = 1 (dubbel) en x = −2<br>
            Dubbele wortel → raaklyn aan die x-as by x = 1<br>
            y' = 3x² − 3 = 0 → x = ±1 (draaipunte by (1, 0) min en (−1, 4) maks)<br>
            Einde: a > 0 → val links, styg regs</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[-3,-2,3,6],"grid":1,"axes":{"ticks":1},"fn":[{"f":"x*x*x-3*x+2","c":"ac"}],"pts":{"M":[-1,4],"N":[1,0],"A":[-2,0],"Y":[0,2]},"dots":true,"names":{"M":"max (−1 ; 4)","N":"min (1 ; 0)","A":"(−2 ; 0)","Y":"(0 ; 2)"},"lab":{"M":"n","N":"s","A":"nw","Y":"e"},"cap":"y = x³ − 3x + 2: die dubbelwortel by x = 1 is &#39;n draaipunt op die x-as"}'></div>


          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Wanneer x³ ’n koëffisiënt het: los op 2x³ + 3x² − 3x − 2 = 0</div><div class="example-step"><span class="step-num">1</span><span>Toets x = 1: 2 + 3 − 3 − 2 = 0, dus is (x − 1) ’n faktor.</span></div><div class="example-step"><span class="step-num">2</span><span>Deel: (x − 1)(2x² + 5x + 2) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>Faktoriseer die kwadratiese deel: (x − 1)(2x + 1)(x + 2) = 0.</span></div><div class="example-step"><span class="step-num">4</span><span>x = 1, x = −½ of x = −2.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Kubieke-Wortelvinder (Faktorteorema)</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer p(x) = ax³+bx²+cx+d in — toets outomaties rasionale wortels, en wys dan die volledige faktorisering en wortels.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a (x³)</div><input id="g12c5t2a" type="number" value="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b (x²)</div><input id="g12c5t2b" type="number" value="-2" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c (x)</div><input id="g12c5t2c" type="number" value="-5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">d (konst.)</div><input id="g12c5t2d" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c5t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Vind Wortels</button>
            </div>
            <div id="g12c5t2Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const a=gv('g12c5t2a'),b=gv('g12c5t2b'),c=gv('g12c5t2c'),d=gv('g12c5t2d');
                const out=document.getElementById('g12c5t2Out');
                if([a,b,c,d].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Voer kubieke koëffisiënte in (a ≠ 0).</span>';return;}
                const p=x=>a*x*x*x+b*x*x+c*x+d;
                // vind rasionale wortel: toets faktore van d/a
                const absD=Math.abs(d),absA=Math.abs(a);
                let root1=null;
                const tests=[];
                for(let i=1;i<=absD*2+1;i++){for(let j=1;j<=absA+1;j++){[i/j,-i/j].forEach(r=>{if(Math.abs(p(r))<1e-9)tests.push(r);});}}
                if(tests.length>0) root1=tests[0];
                else{out.innerHTML="<span style=\\"color:#fca5a5;\\">Geen eenvoudige rasionale wortel gevind nie. Probeer ’n ander kubieke.</span>";return;}
                // sintetiese deling van ax³+bx²+cx+d deur (x−root1)
                const A=a,B=b+a*root1,C=c+B*root1;
                // kwadratiese: Ax²+Bx+C
                const disc=B*B-4*A*C;
                let html='<span style="color:rgba(221,225,240,0.62);">Rasionale wortel gevind: x = '+root1+' (getoets met faktorteorema)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Kwosiënt na deling deur (x−'+root1+'): '+A+'x² + '+B+'x + '+f4(C)+'</span><br>';
                if(disc<0){
                  html+='<span style="color:rgba(221,225,240,0.62);">Δ = '+f4(disc)+' < 0 → kwadratiese het geen reële wortels nie</span><br>';
                  html+='<span style="color:#6ee7b7;">Enigste reële wortel: x = '+root1+'</span>';
                } else if(disc===0){
                  const r2=-B/(2*A);
                  html+='<span style="color:#6ee7b7;">Wortels: x = '+root1+' en x = '+f4(r2)+' (dubbele wortel)</span>';
                } else {
                  const r2=(-B+Math.sqrt(disc))/(2*A),r3=(-B-Math.sqrt(disc))/(2*A);
                  html+='<span style="color:rgba(221,225,240,0.62);">Δ = '+f4(disc)+' → twee verdere wortels uit die kwadratiese formule</span><br>';
                  html+='<span style="color:#6ee7b7;">Wortels: x = '+f4(root1)+',  x = '+f4(r2)+',  x = '+f4(r3)+'</span>';
                }
                out.innerHTML=html;
              }
              ['g12c5t2a','g12c5t2b','g12c5t2c','g12c5t2d'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c5t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Skets f(x) = −x³ + 3x² + 9x − 27</div><div class="example-step"><span class="step-num">1</span><span>Faktoriseer: f(x) = −(x³ − 3x² − 9x + 27) = −(x − 3)²(x + 3). x-afsnitte: x = −3 en x = 3 (herhaal: die grafiek raak).</span></div><div class="example-step"><span class="step-num">2</span><span>y-afsnit: −27.</span></div><div class="example-step"><span class="step-num">3</span><span>f′(x) = −3x² + 6x + 9 = −3(x − 3)(x + 1) → draaipunte by x = 3: (3; 0) maksimum, en x = −1: (−1; −32) minimum.</span></div><div class="example-step"><span class="step-num">4</span><span>a &lt; 0: die grafiek styg links en daal regs.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> ’n Herhaalde wortel beteken die grafiek <strong>raak</strong> die x-as daar en daardie punt is ’n draaipunt.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Los op: x³ − 7x + 6 = 0. Die wortels is:", options: ["1, 2, −3", "−1, −2, 3", "−1, 3, −2", "1, 2, 3"], answer: 0, topic: "Kubieke polinome — skets & oplos" },
        { type: "mc", text: "As 'n kubieke 'n dubbele wortel by x = 2 en nog 'n wortel by x = −1 het, kan dit wees:", options: ["(x−2)²(x+1)", "(x+2)²(x−1)", "(x−2)(x+1)²", "(x+2)(x−1)²"], answer: 0, topic: "Kubieke polinome — skets & oplos" },
        { type: "mc", text: "y = −2x³ + … Eindgedrag:", options: ["Val links, styg regs", "Styg links, val regs", "Val albei kante", "Styg albei kante"], answer: 1, topic: "Kubieke polinome — skets & oplos" },
        { type: "input", text: "p(x) = x³ + kx² − x − 6 en (x+2) is 'n faktor. Bepaal k.", answer: "3", topic: "Kubieke polinome — skets & oplos" },
        { type: "mc", text: "'n Kubieke vergelyking kan hoogstens hoeveel reële wortels hê?", options: ["1", "2", "3", "4"], answer: 2, topic: "Kubieke polinome — skets & oplos" },
        { type: "mc", text: "Los op vir x: 2x³ − x² − 5x − 2 = 0", options: ["x = −1, −½, 2", "x = 1, ½, −2", "x = −1, 2, 5", "x = 1, −2, −5"], answer: 0, topic: "Kubieke polinome — skets & oplos" },
        { type: "input", text: "x³ − x² − 4x + 4 = 0 het wortels p < q < r. Bereken die waarde van p·q·r.", answer: "-4", altAnswers: ["−4"], topic: "Kubieke polinome — skets & oplos" }
      ]
    },
    {
      id: 502,
      chapter: 5,
      name: "Bepaal onbekende koëffisiënte",
      fullName: "Gebruik van die resttheorema en faktorteorema om onbekende koëffisiënte in 'n polinoom te bepaal",
      lesson: {
        heading: "Bepaal onbekende koëffisiënte met die resttheorema en faktorteorema",
        sub: "Hoofstuk 5 · Onderwerp 3",
        body: `
          <p>'n Baie algemene Graad 12-vraagstyl gee 'n polinoom met een of meer onbekende koëffisiënte (soos p of k) en 'n voorwaarde oor die res of 'n bekende faktor — jy moet 'n vergelyking vir die onbekende(s) opstel en oplos.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Die metode</div>
            <p>
              1. Gebruik die gegewe voorwaarde — "(x − a) is 'n faktor" beteken p(a) = 0; "res is R wanneer gedeel deur (x − a)" beteken p(a) = R.<br>
              2. Vervang x = a in p(x) (wat die onbekende konstante bevat).<br>
              3. Stel die resulterende uitdrukking gelyk aan 0 (faktor) of R (res).<br>
              4. Los die resulterende vergelyking op vir die onbekende.<br><br>
              As daar twee onbekendes is, benodig jy twee voorwaardes (twee vergelykings, gelyktydig opgelos).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Een onbekende</div>
            <p>p(x) = 2x³ + kx² − 5x + 6, en (x − 1) is 'n faktor. Bepaal k.<br>
            p(1) = 2 + k − 5 + 6 = 0 → k + 3 = 0 → k = −3</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Res gegee, nie nul nie</div>
            <p>p(x) = x³ − px + 4 laat 'n res van 10 wanneer gedeel deur (x − 3). Bepaal p.<br>
            p(3) = 27 − 3p + 4 = 10 → 31 − 3p = 10 → 3p = 21 → p = 7</p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Twee onbekendes</div>
            <p>p(x) = x³ + ax² + bx − 6. (x − 1) en (x − 2) is albei faktore. Bepaal a en b.<br>
            p(1) = 1 + a + b − 6 = 0 → a + b = 5<br>
            p(2) = 8 + 4a + 2b − 6 = 0 → 4a + 2b = −2 → 2a + b = −1<br>
            Trek af: a = −6, dan b = 11</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Eksamenwenk</div>
            <p>Kontroleer altyd jou onbekende deur dit terug in p(x) te vervang en te bevestig dat p(a) wel gelyk is aan 0 (of die gestelde res).</p>
          </div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Onbekende-Koëffisiënt-Oplosser</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">p(x) = x³ + kx² + cx + d (koëffisiënt van x³ vas op 1). Gegewe (x − wortel) is 'n faktor, los op vir k.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c (x-koëff.)</div><input id="g12c5u_c" type="number" value="-1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">d (konst.)</div><input id="g12c5u_d" type="number" value="-6" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Wortel a (x−a is faktor)</div><input id="g12c5u_a" type="number" value="-2" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Res R (0 = faktor)</div><input id="g12c5u_R" type="number" value="0" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c5uBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Los op vir k</button>
            </div>
            <div id="g12c5uOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const c=gv('g12c5u_c'),d=gv('g12c5u_d'),a=gv('g12c5u_a'),R=gv('g12c5u_R');
                const out=document.getElementById('g12c5uOut');
                if([c,d,a,R].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Voer alle waardes in.</span>';return;}
                if(a===0){out.innerHTML="<span style=\\"color:#fca5a5;\\">Wortel a kan nie 0 wees met hierdie opstelling nie (k-koëffisiënt verdwyn).</span>";return;}
                // p(x) = x^3 + k x^2 + c x + d; p(a) = a^3 + k a^2 + c a + d = R
                // los op vir k: k = (R - a^3 - c*a - d) / a^2
                const k=(R - a*a*a - c*a - d)/(a*a);
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">p(x) = x³ + kx² + '+c+'x + '+d+'</span><br>'+
                  '<span style="color:rgba(221,225,240,0.62);">p('+a+') = '+a+'³ + k('+a+')² + '+c+'('+a+') + '+d+' = '+R+'</span><br>'+
                  '<span style="color:#6ee7b7;">k = '+f4(k)+'</span>';
              }
              ['g12c5u_c','g12c5u_d','g12c5u_a','g12c5u_R'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c5uBtn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "input", text: "p(x) = 2x³ + kx² − 7x + 9, en (x − 1) is 'n faktor. Bepaal k.", answer: "-4", altAnswers: ["−4"], topic: "Bepaal onbekende koëffisiënte" },
        { type: "mc", text: "p(x) = x³ − px + 5 laat 'n res van 9 wanneer gedeel deur (x − 2). Watter vergelyking bepaal p?", options: ["8 − 2p + 5 = 9", "8 + 2p + 5 = 9", "4 − 2p + 5 = 9", "2 − p + 5 = 9"], answer: 0, topic: "Bepaal onbekende koëffisiënte" },
        { type: "input", text: "Gebruik p(x) = x³ − px + 5 met res 9 by x = 2 (8 − 2p + 5 = 9), bepaal p.", answer: "2", topic: "Bepaal onbekende koëffisiënte" },
        { type: "mc", text: "As 'n polinoom TWEE onbekende koëffisiënte het, hoeveel bekende faktor-/res-voorwaardes benodig jy oor die algemeen?", options: ["Een", "Twee", "Drie", "Geen — een is altyd genoeg"], answer: 1, topic: "Bepaal onbekende koëffisiënte" },
        { type: "input", text: "p(x) = x³ + ax² + bx − 8. (x−1) en (x−2) is faktore, wat a+b=7 en 2a+b=0 gee. Bepaal a.", answer: "-7", altAnswers: ["−7"], topic: "Bepaal onbekende koëffisiënte" },
        { type: "mc", text: "p(x) = x³ + ax² + bx − 4. (x − 1) is 'n faktor, en p(x) laat 'n res van −6 wanneer gedeel deur (x + 1). Bepaal a en b.", options: ["a = 1, b = 2", "a = 2, b = 1", "a = −1, b = 4", "a = 3, b = 0"], answer: 0, topic: "Bepaal onbekende koëffisiënte" },
        { type: "mc", text: "p(x) = 3x³ + kx² + 4, en (x − 2) is 'n faktor. Bepaal k, en bepaal dus al drie wortels van p(x) = 0.", options: ["k = −7; wortels: −⅔, 1, 2", "k = 7; wortels: ⅔, −1, −2", "k = −7; wortels: −1, 2, 3", "k = 4; wortels: −2, 1, 2"], answer: 0, topic: "Bepaal onbekende koëffisiënte" },
        { type: "input", text: "f(x) = x³ + px² + qx + 6 is deelbaar deur albei (x − 1) en (x − 2). Vind p.", answer: "0", topic: "Bepaal onbekende koëffisiënte" }
      ]
    },
    {
      id: 503,
      chapter: 5,
      name: "Skets van kubieke grafieke uit sleutelkenmerke",
      fullName: "Kombineer x-afsnitte, y-afsnit, draaipunte, en eindgedrag om 'n kubieke te skets",
      lesson: {
        heading: "Skets van kubieke grafieke uit sleutelkenmerke",
        sub: "Hoofstuk 5 · Onderwerp 4",
        body: `
          <p>Sodra jy 'n kubieke kan faktoriseer en die wortels kan vind, gaan die skets van die grafiek daaroor om al die sleutelkenmerke in een samehangende, korrek-gevormde kurwe te kombineer.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Kontrolelys vir die skets van y = ax³ + bx² + cx + d</div>
            <p>
              • <strong>y-afsnit:</strong> die waarde van d (stel x = 0)<br>
              • <strong>x-afsnitte:</strong> wortels uit die faktorteorema — let op enkele teenoor dubbele (herhaalde) wortels<br>
              • <strong>Vorm by 'n herhaalde wortel:</strong> die kurwe <em>raak</em> die x-as (soos 'n parabool) by 'n dubbele wortel, en <em>gaan reguit deur met 'n buigpunt-agtige afplatting</em> by 'n drievoudige wortel<br>
              • <strong>Eindgedrag:</strong> a > 0 → af aan die verste linkerkant, op aan die verste regterkant; a &lt; 0 → op aan die verste linkerkant, af aan die verste regterkant<br>
              • <strong>Draaipunte:</strong> gevind met differensiaalrekene (afgeleide = 0) — volledig gedek in die Differensiaalrekene-hoofstuk, maar jy moet herken dat 'n kubieke hoogstens 2 draaipunte het
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Skets y = (x+2)(x−1)²</div>
            <p>Wortels: x = −2 (enkel, kurwe kruis) en x = 1 (dubbel, kurwe raak)<br>
            y-afsnit: (0+2)(0−1)² = 2(1) = 2 → (0; 2)<br>
            a > 0 (brei uit: leidende term is x³) → val links, styg regs<br>
            Vorm: kom op vanaf onder-links, kruis by x=−2, styg na 'n plaaslike maksimum, kom terug af om die x-as by x=1 te raak, styg dan weer na regs.</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Lees 'n skets agteruit</div>
            <p>Gegewe 'n skets wat x-afsnitte by −2, 1 (dubbel) en 'n y-afsnit van 2 wys, kan jy die vergelyking herbou: y = a(x+2)(x−1)², vervang dan die y-afsnit om a te vind.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal die vergelyking uit die x-afsnitte en nog een punt</div><div class="example-step"><span class="step-num">1</span><span>’n Derdegraadse grafiek raak die x-as by x = 1, sny dit by x = −4 en het ’n y-afsnit van 8. Die dubbele wortel gee ’n kwadraat: y = a(x + 4)(x − 1)².</span></div><div class="example-step"><span class="step-num">2</span><span>Vervang (0; 8): 8 = a(4)(−1)² = 4a, dus is a = 2.</span></div><div class="example-step"><span class="step-num">3</span><span>’n Ander derdegraadse grafiek het x-afsnitte −2, 1 en 4 en ’n y-afsnit van 16. Dan is 16 = a(2)(−1)(−4) = 8a, dus is a = 2.</span></div><div class="example-step"><span class="step-num">4</span><span>Nou kan jy enige waarde bepaal: f(2) = 2(4)(1)(−2) = −16.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Die grafiek raak die x-as by ’n draaipunt: bepaal k as f(x) = x³ − 27x + k die x-as by sy minimum raak</div><div class="example-step"><span class="step-num">1</span><span>Hiervoor het jy die afgeleide uit die volgende hoofstuk nodig: f′(x) = 3x² − 27 = 0, dus is x = 3 of x = −3.</span></div><div class="example-step"><span class="step-num">2</span><span>Die getal voor x³ is positief, dus gaan die grafiek op, af en weer op. Die minimum is aan die regterkant, by x = 3.</span></div><div class="example-step"><span class="step-num">3</span><span>Om die x-as te raak, beteken f(3) = 0: 27 − 81 + k = 0, dus is k = 54.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">📈 Kubieke-Grafiekplotter</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer koëffisiënte a, b, c, d in vir y = ax³+bx²+cx+d en sien die skets met afsnitte gemerk.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div><input id="g12c5pa" type="number" value="1" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">b</div><input id="g12c5pb" type="number" value="0" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">c</div><input id="g12c5pc" type="number" value="-3" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">d</div><input id="g12c5pd" type="number" value="2" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c5pBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Plot</button>
            </div>
            <div style="display:flex;gap:8px 20px;flex-wrap:wrap;align-items:flex-start;"><div style="flex:0 1 440px;min-width:0;"><svg id="g12c5pSvg" viewBox="0 0 340 300" style="width:100%;max-width:440px;background:#1e1b4b;border-radius:10px;border:1px solid rgba(99,102,241,0.25);"></svg></div>
            <div id="g12c5pOut" style="flex:1 1 230px;min-width:0;font-size:13px;line-height:1.8;color:rgba(221,225,240,0.85);min-height:24px;margin-top:8px;"></div></div>
            <script>
            (function(){
              const svgNS='http://www.w3.org/2000/svg';
              const svg=document.getElementById('g12c5pSvg');
              const W=340,H=300;
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function el(tag,attrs){const e=document.createElementNS(svgNS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);return e;}
              function draw(){
                const a=gv('g12c5pa'),b=gv('g12c5pb'),c=gv('g12c5pc'),d=gv('g12c5pd');
                const out=document.getElementById('g12c5pOut');
                svg.innerHTML='';
                if([a,b,c,d].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Voer koëffisiënte in (a ≠ 0).</span>';return;}
                const p=x=>((a*x+b)*x+c)*x+d;
                const r2=v=>{const n=Math.round(v*100)/100;return String(n===0?0:n).replace('-','−');};
                // turning points (or the point of inflection if there are none)
                const D=b*b-3*a*c, tp=D>0?[(-b-Math.sqrt(D))/(3*a),(-b+Math.sqrt(D))/(3*a)].sort((u,v)=>u-v):[];
                const key=tp.length?tp:[-b/(3*a)];
                // x-intercepts: one search in every stretch where the graph only rises or only falls
                const R=1+Math.max(Math.abs(b/a),Math.abs(c/a),Math.abs(d/a)), size=x=>Math.abs(a*x*x*x)+Math.abs(b*x*x)+Math.abs(c*x)+Math.abs(d)+1e-9;
                const touch=x=>Math.abs(p(x))<1e-9*size(x), roots=key.filter(touch), stops=[-R].concat(tp,[R]);
                for(let i=0;i<stops.length-1;i++){
                  let lo=stops[i],hi=stops[i+1];
                  if(touch(lo)||touch(hi)||p(lo)*p(hi)>0)continue;
                  for(let k=0;k<80;k++){const m=(lo+hi)/2;if(p(lo)*p(m)<=0)hi=m;else lo=m;}
                  if(!roots.some(q=>Math.abs(q-lo)<1e-4))roots.push((lo+hi)/2);
                }
                roots.sort((u,v)=>u-v);
                // window: shows the intercepts and the turning points
                const span=(vals,least)=>{let lo=Math.min(0,...vals),hi=Math.max(0,...vals);const m=Math.max((hi-lo)*0.22,(least-(hi-lo))/2,least*0.15);return [lo-m,hi+m];};
                const [x0,x1]=span(roots.concat(key),4),[y0,y1]=span([d].concat(key.map(p)),6);
                const toPx=(x,y)=>[(x-x0)/(x1-x0)*W, H-(y-y0)/(y1-y0)*H], [ox,oy]=toPx(0,0);
                const line=(X1,Y1,X2,Y2,o)=>svg.appendChild(el('line',{x1:X1,y1:Y1,x2:X2,y2:Y2,stroke:'rgba(221,225,240,'+o+')','stroke-width':1}));
                const T=(x,y,t,an)=>{const e=el('text',{x:x,y:y,'font-size':10,'text-anchor':an,fill:'rgba(221,225,240,0.75)'});e.textContent=t;svg.appendChild(e);};
                const step=r=>{const m=Math.pow(10,Math.floor(Math.log10(r/7)));return m*[1,2,5,10].find(k=>k*m>=r/7);};
                line(0,oy,W,oy,0.30);line(ox,0,ox,H,0.30);
                const sx=step(x1-x0),sy=step(y1-y0),low=oy+16>H,left=ox<34;
                for(let n=Math.ceil(x0/sx);n*sx<=x1;n++){const X=toPx(n*sx,0)[0];if(!n||X<10||X>W-14)continue;line(X,oy-3,X,oy+3,0.45);T(X,low?oy-6:oy+14,r2(n*sx),'middle');}
                for(let n=Math.ceil(y0/sy);n*sy<=y1;n++){const Y=toPx(0,n*sy)[1];if(!n||Y<18||Y>H-6)continue;line(ox-3,Y,ox+3,Y,0.45);T(left?ox+6:ox-6,Y+3.5,r2(n*sy),left?'start':'end');}
                T(W-4,oy-6,'x','end');T(ox+7,11,'y','start');
                let pts=[];
                for(let px=0;px<=W;px+=1){const Y=toPx(0,p(x0+px/W*(x1-x0)))[1];pts.push(px+','+Math.max(-2000,Math.min(2000,Y)).toFixed(1));}
                svg.appendChild(el('polyline',{points:pts.join(' '),fill:'none',stroke:'#6ee7b7','stroke-width':2}));
                const dot=(x,y,col)=>{const [X,Y]=toPx(x,y);svg.appendChild(el('circle',{cx:X,cy:Y,r:4,fill:col}));};
                roots.forEach(x=>dot(x,0,'#fca5a5'));dot(0,d,'#fcd34d');
                const term=(k,v)=>!k?'':(k<0?' − ':' + ')+(Math.abs(k)===1&&v?'':Math.abs(k))+v;
                const eq=(term(a,'x³')+term(b,'x²')+term(c,'x')+term(d,'')).replace(/^ [+] /,'').replace(/^ − /,'−');
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">y = '+eq+'</span><br>'+
                  '<span style="color:#fcd34d;">● y-afsnit: (0; '+r2(d)+')</span><br>'+
                  '<span style="color:#fca5a5;">● '+(roots.length>1?'x-afsnitte':'x-afsnit')+': '+roots.map(x=>'('+r2(x)+'; 0)').join(', ')+'</span><br>'+
                  '<span style="color:rgba(221,225,240,0.62);">Eindgedrag: '+(a>0?'val links, styg regs':'styg links, val regs')+'</span>';
              }
              ['g12c5pa','g12c5pb','g12c5pc','g12c5pd'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')draw();});});
              document.getElementById('g12c5pBtn').addEventListener('click',draw);
              draw();
            })();
            </script>
          </div>
        `
      },
      questions: [
        { type: "mc", text: "By 'n dubbele (herhaalde) wortel, doen 'n kubieke grafiek die volgende:", options: ["Kruis die x-as skerp", "Raak die x-as en draai terug", "Het 'n vertikale asimptoot", "Het 'n y-afsnit daar"], answer: 1, topic: "Skets van kubieke grafieke uit sleutelkenmerke" },
        { type: "mc", text: "y = (x+3)(x−2)² het x-afsnitte by:", options: ["x = −3 slegs", "x = −3 (kruis) en x = 2 (raak)", "x = 3 en x = −2", "x = −3 en x = 2, altwee kruisend"], answer: 1, topic: "Skets van kubieke grafieke uit sleutelkenmerke" },
        { type: "input", text: "y = a(x+2)(x−1)² gaan deur (0; 8). Bepaal a.", answer: "4", topic: "Skets van kubieke grafieke uit sleutelkenmerke" },
        { type: "mc", text: "'n Kubieke met a > 0 en slegs een reële wortel (geen herhaalde wortels) sal:", options: ["Links val, regs styg, en die x-as presies een keer kruis", "Links styg, regs val", "Die x-as twee keer raak", "Geen y-afsnit hê nie"], answer: 0, topic: "Skets van kubieke grafieke uit sleutelkenmerke" },
        { type: "mc", text: "Die maksimum aantal draaipunte wat 'n kubieke grafiek kan hê is:", options: ["1", "2", "3", "0"], answer: 1, topic: "Skets van kubieke grafieke uit sleutelkenmerke" },
        { type: "input", text: "Die grafiek van 'n kubieke het x-afsnitte by x = −3 en x = 2 (dubbele wortel), en 'n y-afsnit by (0; −24). Bepaal die waarde van a in y = a(x+3)(x−2)².", answer: "-2", altAnswers: ["−2"], topic: "Skets van kubieke grafieke uit sleutelkenmerke" },
        { type: "input", text: "'n Kubieke grafiek het 'n dubbele wortel by x = −1, 'n enkele wortel by x = 3, en gaan deur die punt (1; −16). Bepaal die waarde van a in y = a(x+1)²(x−3).", answer: "2", topic: "Skets van kubieke grafieke uit sleutelkenmerke" },
        { type: "input", text: "Die kubiese funksie f het x-afsnitte by −1, 2 en 3, en sy y-afsnit is 12.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"free\":true,\"w\":280,\"h\":230,\"view\":[-2,-16,4,16],\"pad\":26,\"axes\":{\"tx\":1,\"ty\":4},\"pts\":{\"P\":[-1,0],\"Q\":[2,0],\"R\":[3,0],\"S\":[0,12]},\"nolab\":[\"P\",\"Q\",\"R\",\"S\"],\"dots\":true,\"fn\":[{\"f\":\"2*(x+1)*(x-2)*(x-3)\",\"lab\":[3.75,8,\"f\"]}]}'></div>Bepaal f(1).", answer: "8", topic: "Skets van kubieke grafieke uit sleutelkenmerke" },
        { type: "input", text: "Die grafiek van f(x) = x³ − 3x² − 9x + k raak die x-as by sy lokale minimum. Vind k.", answer: "27", topic: "Skets van kubieke grafieke uit sleutelkenmerke" }
      ]
    },
    {
      id: 504,
      chapter: 5,
      name: "Snyding van kubiese grafiek en lyn & ongelykhede",
      fullName: "Waar ’n kubiese grafiek ’n lyn ontmoet, raaklyne uit herhaalde wortels, en ongelykhede soos x·f′(x) < 0 vanaf ’n grafiek oplos",
      lesson: {
        heading: "Snyding van kubiese grafiek en lyn & ongelykhede",
        sub: "Hoofstuk 5 · Onderwerp 5",
        body: `
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Herinnering aan die afgeleide, wat die volgende hoofstuk leer</div><div class="example-step"><span class="step-num">1</span><span>Die afgeleide van xⁿ is nxⁿ⁻¹, en die afgeleide van ’n getal is 0. Dus het f(x) = x³ − 6x² + 5x + 1 die afgeleide f′(x) = 3x² − 12x + 5.</span></div><div class="example-step"><span class="step-num">2</span><span>f′(a) is die gradiënt van die raaklyn by x = a. By ’n draaipunt is f′(x) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>f″(x) is die afgeleide van f′(x). Hier is f″(x) = 6x − 12. Die buigpunt is waar f″(x) = 0, dus by x = 2.</span></div><div class="example-step"><span class="step-num">4</span><span>As dit vir jou nuut is, doen eers Hoofstuk 6 en kom dan terug na hierdie les.</span></div></div>
          <p>Vraestel 1 se calculusvrae gee dikwels ’n kubiese f en ’n lyn g, en vra dan waar hulle ontmoet, wanneer een bo die ander is, en vir watter x ’n uitdrukking soos <span class="math">x·f′(x)</span> negatief is. Dit is vrae waar jy die teken lees.</p><div class="def-box"><div class="def-box-title">📖 Waar ’n kubiese grafiek ’n lyn ontmoet</div><p>Stel f(x) = g(x), skuif alles na een kant en los die kubiese vergelyking op met die faktorstelling. ’n <strong>Herhaalde wortel</strong> beteken die lyn is ’n <strong>raaklyn</strong> by daardie punt.</p></div><div class="example-box"><div class="example-box-title">✏️ Voorbeeld 1: f(x) = x³ − 4x² + x + 6 en g(x) = x + 6</div><div class="example-step"><span class="step-num">1</span><span>x³ − 4x² + x + 6 = x + 6 ⟹ x³ − 4x² = 0 ⟹ x²(x − 4) = 0</span></div><div class="example-step"><span class="step-num">2</span><span>x = 0 (herhaalde wortel: g raak f by (0; 6)) of x = 4, wat (4; 10) gee.</span></div><div class="example-step"><span class="step-num">3</span><span>Kontrole: f′(x) = 3x² − 8x + 1, dus f′(0) = 1 = gradiënt van g. g is die raaklyn by x = 0.</span></div><div class="example-step"><span class="step-num">4</span><span>f(x) ≥ g(x) ⟺ x²(x − 4) ≥ 0 ⟺ x = 0 of x ≥ 4.</span></div></div><div class="def-box"><div class="def-box-title">📖 Tekens van die grafiek aflees</div><p>f(x) &gt; 0: grafiek bo die x-as. &nbsp; f′(x) &gt; 0: grafiek stygend. &nbsp; f′(x) &lt; 0: grafiek dalend. &nbsp; f′′(x) &gt; 0: konkaaf op (regs van die buigpunt wanneer a &gt; 0).<br>Vir ’n <strong>produk</strong> soos x·f′(x) &lt; 0 moet die twee faktore <strong>teenoorgestelde tekens</strong> hê; vir ’n produk &gt; 0 moet hulle <strong>dieselfde teken</strong> hê. Teken twee tekenlyne en vergelyk.</p></div><div class="example-box"><div class="example-box-title">✏️ Voorbeeld 2: f(x) = x³ − 3x² − 9x + 27 = (x − 3)²(x + 3)</div><div class="example-step"><span class="step-num">1</span><span>f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1): draaipunte by x = −1 (maksimum, f(−1) = 32) en x = 3 (minimum, f(3) = 0).</span></div><div class="example-step"><span class="step-num">2</span><span>f(x) &lt; 0 vir x &lt; −3. &nbsp; f′(x) &lt; 0 (dalend) vir −1 &lt; x &lt; 3.</span></div><div class="example-step"><span class="step-num">3</span><span>x·f′(x) &gt; 0: albei positief vir x &gt; 3; albei negatief vir −1 &lt; x &lt; 0. Antwoord: −1 &lt; x &lt; 0 of x &gt; 3.</span></div><div class="example-step"><span class="step-num">4</span><span>f(x)·f′(x) ≤ 0: x ≤ −3 of −1 ≤ x ≤ 3.</span></div><div class="example-step"><span class="step-num">5</span><span>f′′(x) = 6x − 6: konkaaf op vir x &gt; 1; buigpunt by x = 1.</span></div></div>          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal k sodat y = 5x + k ’n raaklyn aan f(x) = x³ + 2x + 4 is by x = 1</div><div class="example-step"><span class="step-num">1</span><span>Toets die gradiënt: f′(x) = 3x² + 2, dus is f′(1) = 5. Dit stem met die lyn ooreen.</span></div><div class="example-step"><span class="step-num">2</span><span>Die raaklyn en die grafiek deel die punt waar x = 1: f(1) = 1 + 2 + 4 = 7.</span></div><div class="example-step"><span class="step-num">3</span><span>7 = 5(1) + k, dus is k = 2.</span></div></div>
<div class="tip-box"><span class="tip-icon">💡</span><span>Sluit die eindpunte net in wanneer die ongelykheid ≤ of ≥ het, en onthou dat ’n herhaalde wortel (’n raakpunt) die uitdrukking daar nul maak sonder om die teken te verander.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "f(x) = x³ − 6x² + 2x + 5 en g(x) = 2x + 5. Bepaal die x-koördinaat van die punt waar g vir f SNY (nie raak nie).", "answer": "6", "topic": "Snyding van kubiese grafiek en lyn & ongelykhede"},
        {"type": "mc", "text": "Wanneer f(x) − g(x) ’n herhaalde wortel by x = a het, is die lyn g:", "options": ["’n raaklyn aan f by x = a", "parallel aan f", "loodreg op f by x = a", "’n asimptoot"], "answer": 0, "topic": "Snyding van kubiese grafiek en lyn & ongelykhede"},
        {"type": "mc", "text": "Vir f(x) = (x − 5)²(x + 1), vir watter x is f dalend?", "options": ["1 < x < 5", "x < 1", "x > 5", "−1 < x < 5"], "answer": 0, "topic": "Snyding van kubiese grafiek en lyn & ongelykhede"},
        {"type": "mc", "text": "Vir f(x) = (x − 5)²(x + 1), los op x·f′(x) > 0.", "options": ["0 < x < 1 of x > 5", "1 < x < 5", "x < 0 of 1 < x < 5", "x > 1"], "answer": 0, "topic": "Snyding van kubiese grafiek en lyn & ongelykhede"},
        {"type": "input", "text": "f(x) = x³ − 9x² + 15x + 25. Bepaal die x-koördinaat van die buigpunt.", "answer": "3", "topic": "Snyding van kubiese grafiek en lyn & ongelykhede"},
        {"type": "mc", "text": "f(x) = x³ − 6x² + 2x + 5, g(x) = 2x + 5. Vir watter x is f(x) ≥ g(x)?", "options": ["x = 0 of x ≥ 6", "0 ≤ x ≤ 6", "x ≥ 6", "x ≤ 0"], "answer": 0, "topic": "Snyding van kubiese grafiek en lyn & ongelykhede"},
        {"type": "mc", "text": "’n Kubiese funksie met a > 0 het draaipunte by x = −2 en x = 1. Waar is f′(x) < 0?", "options": ["−2 < x < 1", "x < −2 of x > 1", "x > 1", "x < −2"], "answer": 0, "topic": "Snyding van kubiese grafiek en lyn & ongelykhede"},
        {"type": "input", "text": "Die lyn y = 2x + k is ’n raaklyn aan f(x) = x³ − x by die punt waar x = 1. Bepaal k.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":230,\"view\":[-2,-5,2.4,5],\"free\":true,\"axes\":{},\"pts\":{\"A\":[-1.4,-4.8],\"B\":[2.4,2.8],\"P\":[1,0]},\"seg\":[[\"A\",\"B\",\"ac\"]],\"fn\":[{\"f\":\"x*x*x-x\",\"lab\":[2.05,4.4,\"f\"]}],\"nolab\":[\"A\",\"B\",\"P\"],\"dots\":[\"P\"]}'></div>", "answer": "-2", "altAnswers": ["−2"], "topic": "Snyding van kubiese grafiek en lyn & ongelykhede"}
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 5 Werkboek — Polinome",
    questions: [
      { number: 1, text: "p(x) = 2x³ + x² − 13x + 6", parts: [
        { label: "a", text: "Toon dat (x − 2) 'n faktor is.", marks: 2 },
        { label: "b", text: "Faktoriseer p(x) volledig.", marks: 4 },
        { label: "c", text: "Los p(x) = 0 op.", marks: 2 }
      ]},
      { number: 2, text: "f(x) = x³ − x² − 8x + 12", parts: [
        { label: "a", text: "Bepaal alle x-afsnitte.", marks: 5 },
        { label: "b", text: "Bepaal die y-afsnit.", marks: 1 },
        { label: "c", text: "Beskryf die eindgedrag.", marks: 2 },
        { label: "d", text: "Maak 'n growwe skets.", marks: 3 }
      ]},
      { number: 3, text: "kx³ − 3x² + 2x + 4 laat 'n res van 12 wanneer gedeel deur (x − 2). Bepaal k.", parts: [
        { label: "a", text: "Pas die resttheorema toe.", marks: 2 },
        { label: "b", text: "Los op vir k.", marks: 2 }
      ]},
      { number: 4, text: "Die tabel hieronder gee waardes van p(x) = x³ − 3x² − x + 3 vir verskeie waardes van x:<br><table style='border-collapse:collapse;font-family:monospace;font-size:12px;margin-top:6px;'><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>x</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>4</td></tr><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>p(x)</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−15</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>15</td></tr></table>", parts: [
        { label: "a", text: "Gebruik die tabel om die x-afsnitte van die grafiek van p neer te skryf.", marks: 2 },
        { label: "b", text: "Skryf die y-afsnit neer.", marks: 1 },
        { label: "c", text: "Skryf dus p(x) in volledig gefaktoriseerde vorm.", marks: 2 },
        { label: "d", text: "Beskryf die eindgedrag van die grafiek, met verwysing na die tabelwaardes by x = −2 en x = 4.", marks: 2 }
      ]},
      { number: 5, text: "<strong>Eksamenstyl-vraag</strong> — f(x) = 2x³ − 3x² − 11x + 6", parts: [
        { label: "a", text: "Toon dat (x − 3) ’n faktor van f(x) is.", marks: 2 },
        { label: "b", text: "Faktoriseer dus f(x) volledig.", marks: 3 },
        { label: "c", text: "Skryf die x-afsnitte van die grafiek van f neer.", marks: 1 },
        { label: "d", text: "Los op f(x) ≥ 0.", marks: 3 },
        { label: "e", text: "Bereken die res wanneer f(x) deur (x + 1) gedeel word.", marks: 2 },
        { label: "f", text: "Teken ’n netjiese skets van f en toon die afsnitte met die asse.", marks: 2 }
      ]}
    ],
    answers: {
      1: { a: "p(2)=16+4−26+6=0 ✓", b: "p(x)=(x−2)(2x²+5x−3)=(x−2)(2x−1)(x+3)", c: "x=2, x=½, x=−3" },
      2: { a: "Toets x=2: 8−4−16+12=0 ✓; deel: (x−2)(x²+x−6)=(x−2)(x+3)(x−2)=(x−2)²(x+3); x=2(dubbel),x=−3", b: "(0,12)", c: "a=1>0: val links, styg regs", d: "Raak die x-as by 2, sny by −3, y-afsnit by 12" },
      3: { a: "p(2)=8k−12+4+4=8k−4=12", b: "8k=16→k=2" },
      4: { a: "x = −1, 1, 3 (die waardes van x waar p(x) = 0 in die tabel)", b: "(0; 3)", c: "p(x) = (x+1)(x−1)(x−3)", d: "Leidende koëffisiënt a = 1 > 0, dus val die grafiek na links en styg na regs — bevestig deur die tabel: p(−2) = −15 (baie negatief soos x verminder) en p(4) = 15 (positief en toenemend soos x vermeerder)." },
      5: { a: "f(3) = 54 − 27 − 33 + 6 = 0, dus is (x − 3) ’n faktor", b: "f(x) = (x − 3)(2x² + 3x − 2) = (x − 3)(2x − 1)(x + 2)", c: "x = 3, x = ½, x = −2", d: "a &gt; 0: −2 ≤ x ≤ ½ of x ≥ 3", e: "f(−1) = −2 − 3 + 11 + 6 = 12", f: "Kubiese grafiek wat regs styg, die x-as by −2, ½ en 3 sny en die y-as by 6" }
    }
  }
});
