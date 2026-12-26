// Math Magician — Graad 12, Hoofstuk 9
// Statistiek — Regressie en Korrelasie

MathMagician.registerChapter(9, {
  topics: [
    {
      id: 900,
      chapter: 9,
      name: "Spreidingsdiagramme & regressie",
      fullName: "Spreidingsdiagramme, lyn van beste passing, en kleinste-kwadrate-regressie",
      lesson: {
        heading: "Spreidingsdiagramme en regressie",
        sub: "Hoofstuk 9 · Onderwerp 1",
        body: `
          <p>Graad 12-statistiek stel <strong>bivariaat-data</strong> bekend — die bestudering van die verwantskap tussen twee veranderlikes.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Spreidingsdiagramme</div>
            <p>
              'n <strong>Spreidingsdiagram</strong> vertoon pare data (x, y) as punte op 'n Cartesiese vlak.<br>
              Word gebruik om visueel te bepaal of 'n verwantskap (korrelasie) tussen x en y bestaan.<br><br>
              Patrone om na te kyk:<br>
              • Punte styg van links na regs → positiewe korrelasie<br>
              • Punte val van links na regs → negatiewe korrelasie<br>
              • Geen patroon nie → geen korrelasie nie
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Lyn van beste passing (regressielyn)</div>
            <p>
              Die <strong>kleinste-kwadrate-regressielyn</strong> (ŷ = a + bx) minimeer die som van gekwadreerde vertikale afstande van datapunte na die lyn.<br><br>
              Formules (mag sakrekenaar gebruik in eksamen):<br>
              <span class="math">b = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²)</span><br>
              <span class="math">a = ȳ − bx̄</span><br><br>
              Die lyn gaan altyd deur die <strong>gemiddelde punt (x̄, ȳ)</strong>.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":240,"view":[0,0,9,19],"grid":1,"axes":{"ticks":2},"free":true,"pts":{"p0":[1,3.2],"p1":[2,4.6],"p2":[3,7.4],"p3":[4,8.5],"p4":[5,11.3],"p5":[6,12.6],"p6":[7,15.1],"p7":[8,17.4]},"dots":true,"nolab":["p0","p1","p2","p3","p4","p5","p6","p7"],"fn":[{"f":"0.889+2.027*x","c":"hl","lab":[0.5,16.5,"ŷ = 0,89 + 2,03x"]}],"cap":"Die kleinste-kwadrate-lyn gaan deur (x̄ ; ȳ)"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Gebruik van die regressielyn</div>
            <p>
              <strong>Interpolasie:</strong> voorspel y vir 'n x binne die databereik (betroubaar)<br>
              <strong>Ekstrapolasie:</strong> voorspel y vir 'n x buite die databereik (onbetroubaar)<br><br>
              Gee altyd aan of 'n voorspelling 'n interpolasie of ekstrapolasie is.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal self die lyn: die punte is (1; 3), (2; 5), (4; 8) en (5; 10)</div><div class="example-step"><span class="step-num">1</span><span>Tel op: n = 4, Σx = 12, Σy = 26, Σxy = 3 + 10 + 32 + 50 = 95 en Σx² = 1 + 4 + 16 + 25 = 46.</span></div><div class="example-step"><span class="step-num">2</span><span>b = (4 × 95 − 12 × 26)/(4 × 46 − 12²) = 68/40 = 1,7.</span></div><div class="example-step"><span class="step-num">3</span><span>x̄ = 12 ÷ 4 = 3 en ȳ = 26 ÷ 4 = 6,5, dus is a = 6,5 − 1,7 × 3 = 1,4.</span></div><div class="example-step"><span class="step-num">4</span><span>ŷ = 1,4 + 1,7x.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Dieselfde lyn met ’n sakrekenaar</div><div class="example-step"><span class="step-num">1</span><span>Kies die statistiekmodus, en dan die lyn A + BX. Op baie Casio-sakrekenaars is dit MODE, 2 (STAT), 2 (A + BX).</span></div><div class="example-step"><span class="step-num">2</span><span>Tik elke x-waarde in die X-kolom en elke y-waarde in die Y-kolom. Druk = ná elkeen, en AC aan die einde.</span></div><div class="example-step"><span class="step-num">3</span><span>Maak die regressiekieslys oop (Reg, onder SHIFT en STAT). Kies A, B of r en druk =.</span></div><div class="example-step"><span class="step-num">4</span><span>Vir die vier punte hierbo behoort jy A = 1,4, B = 1,7 en r = 0,998 te kry.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Gebruik die gemiddelde punt om a te bepaal: vir 10 pare is Σx = 40 en Σy = 300, en die lyn is ŷ = a + 5x</div><div class="example-step"><span class="step-num">1</span><span>x̄ = 40 ÷ 10 = 4 en ȳ = 300 ÷ 10 = 30.</span></div><div class="example-step"><span class="step-num">2</span><span>Die lyn gaan deur (4; 30): 30 = a + 5(4), dus is a = 10.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Regressielyn-Sakrekenaar</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer gepaarde data in (x en y kommageskei) — bereken ŷ = a + bx, r, en maak voorspellings.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:8px;">
              <div style="flex:1;min-width:200px;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x-waardes (kommageskei)</div><input id="g12c9xv" type="text" value="2,3,4,5,6,8" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;"></div>
              <div style="flex:1;min-width:200px;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y-waardes (kommageskei)</div><input id="g12c9yv" type="text" value="45,52,58,65,70,82" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;"></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Voorspel by x=</div><input id="g12c9xp" type="number" value="7" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c9Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g12c9Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const xraw=document.getElementById('g12c9xv').value,yraw=document.getElementById('g12c9yv').value;
                const xs=xraw.split(',').map(s=>parseFloat(s.trim())),ys=yraw.split(',').map(s=>parseFloat(s.trim()));
                const out=document.getElementById('g12c9Out');
                if(xs.some(isNaN)||ys.some(isNaN)||xs.length<2||xs.length!==ys.length){out.innerHTML='<span style="color:#fca5a5;">Voer gelyklengte numeriese x- en y-lyste in (min. 2).</span>';return;}
                const n=xs.length;
                const sx=xs.reduce((a,b)=>a+b,0),sy=ys.reduce((a,b)=>a+b,0);
                const sxy=xs.reduce((a,x,i)=>a+x*ys[i],0);
                const sx2=xs.reduce((a,x)=>a+x*x,0);
                const sy2=ys.reduce((a,y)=>a+y*y,0);
                const b=(n*sxy-sx*sy)/(n*sx2-sx*sx);
                const xbar=sx/n,ybar=sy/n;
                const a=ybar-b*xbar;
                const r=(n*sxy-sx*sy)/Math.sqrt((n*sx2-sx*sx)*(n*sy2-sy*sy));
                const xp=parseFloat(document.getElementById('g12c9xp').value);
                const xmin=Math.min(...xs),xmax=Math.max(...xs);
                const pred=a+b*xp;
                const strength=Math.abs(r)>=0.8?'sterk':Math.abs(r)>=0.5?'matige':'swak';
                const dir=r>=0?'positiewe':'negatiewe';
                let html='<span style="color:rgba(221,225,240,0.62);">n='+n+'  x̄='+f(xbar)+'  ȳ='+f(ybar)+'</span><br>';
                html+='<span style="color:#6ee7b7;">ŷ = '+f(a)+' + '+f(b)+'x</span><br>';
                html+='<span style="color:#fcd34d;">r = '+f(r)+'  ('+strength+' '+dir+' korrelasie)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">r² = '+f(r*r)+' → '+f(r*r*100)+'% van variasie in y verklaar deur x</span>';
                if(!isNaN(xp)){
                  const interp=xp>=xmin&&xp<=xmax;
                  html+='<br><span style="color:#6ee7b7;">ŷ('+xp+') = '+f(pred)+'  ['+(interp?'interpolasie':'ekstrapolasie — minder betroubaar')+']</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g12c9Btn').addEventListener('click',calc);
              ['g12c9xp'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: ’n Regressielyn vir ure geleer (x) en punt (y) is ŷ = 12,5 + 3,2x, uit data met x tussen 1 en 10</div><div class="example-step"><span class="step-num">1</span><span>Gradiënt 3,2: elke ekstra uur leer hou verband met ongeveer 3,2 punte meer.</span></div><div class="example-step"><span class="step-num">2</span><span>Afsnit 12,5: die voorspelde punt vir 0 uur — wees versigtig, want 0 is buite die data.</span></div><div class="example-step"><span class="step-num">3</span><span>Voorspel vir 6 uur: ŷ = 12,5 + 19,2 = 31,7 — interpolasie, betroubaar.</span></div><div class="example-step"><span class="step-num">4</span><span>Voorspel vir 30 uur: ŷ = 108,5 — ekstrapolasie, onbetroubaar (en onmoontlik bo 100).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> ’n Uitskieter kan die regressielyn sterk trek; identifiseer dit op die spreidiagram voordat jy voorspellings vertrou.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "'n Spreidingsdiagram wys punte wat van links na regs val. Die korrelasie is:", options: ["Positief", "Negatief", "Nul", "Kan nie bepaal word nie"], answer: 1, topic: "Spreidingsdiagramme & regressie" },
        { type: "mc", text: "Die regressielyn gaan altyd deur:", options: ["Die oorsprong", "Die mediaanpunt", "Die gemiddelde punt (x̄, ȳ)", "Die punt (0, a)"], answer: 2, topic: "Spreidingsdiagramme & regressie" },
        { type: "mc", text: "Om y te voorspel vir x = 50 wanneer data wissel van x = 10 tot 40 is:", options: ["Interpolasie", "Ekstrapolasie", "Korrelasie", "Regressie"], answer: 1, topic: "Spreidingsdiagramme & regressie" },
        { type: "input", text: "Regressielyn: ŷ = 3.2 + 1.5x. Voorspel y wanneer x = 4.", answer: "9.2", altAnswers: ["9,2"], topic: "Spreidingsdiagramme & regressie" },
        { type: "mc", text: "Die kleinste-kwadrate-lyn minimeer:", options: ["Die som van residue", "Die som van gekwadreerde residue", "Die produk van x en y", "Die variasiewydte van y"], answer: 1, topic: "Spreidingsdiagramme & regressie" },
        { type: "input", text: "'n Datastel van 5 punte het: Σx = 20, Σy = 50, Σxy = 220, Σx² = 90, n = 5. Bereken die gradiënt b van die kleinste-kwadrate-regressielyn.", answer: "2", topic: "Spreidingsdiagramme & regressie" },
        { type: "mc", text: "Die regressielyn vir 'n datastel is ŷ = 12 + 2.5x, gebaseer op data met x tussen 3 en 15. 'n Voorspelde waarde van 57 is van hierdie lyn afgelees. Watter x-waarde is gebruik, en is hierdie voorspelling 'n interpolasie of ekstrapolasie?", options: ["x = 18; ekstrapolasie (18 is buite die databereik)", "x = 18; interpolasie (18 is binne die databereik)", "x = 22.8; ekstrapolasie", "x = 8; interpolasie"], answer: 0, topic: "Spreidingsdiagramme & regressie" },
        { type: "mc", text: "Data vir studie-ure (van 0 tot 10 uur) en punte gee die regressielyn ŷ = 40 + 2,5x. 'n Leerder wil 75% hê. Wat stel die model voor, en hoe betroubaar is dit?", options: ["14 uur, en dit is betroubaar want dit kom van die regressielyn","14 uur, maar dit is ekstrapolasie buite die data, dus is dit onbetroubaar","35 uur, en dit is betroubaar","Die model kan nie 'n antwoord gee nie"], answer: 1, topic: "Spreidingsdiagramme & regressie" }
      ]
    },
    {
      id: 901,
      chapter: 9,
      name: "Korrelasiekoëffisiënt",
      fullName: "Pearson se korrelasiekoëffisiënt en die interpretasie van die sterkte van korrelasie",
      lesson: {
        heading: "Korrelasiekoëffisiënt",
        sub: "Hoofstuk 9 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Pearson se korrelasiekoëffisiënt (r)</div>
            <p>
              Die <strong>korrelasiekoëffisiënt r</strong> meet die sterkte en rigting van die lineêre verwantskap tussen x en y.<br><br>
              <span class="math">−1 ≤ r ≤ 1</span><br><br>
              Interpretasie:<br>
              r = 1: volmaakte positiewe lineêre korrelasie<br>
              r = −1: volmaakte negatiewe lineêre korrelasie<br>
              r = 0: geen lineêre korrelasie nie<br>
              0.8 ≤ |r| < 1: sterk korrelasie<br>
              0.5 ≤ |r| < 0.8: matige korrelasie<br>
              |r| < 0.5: swak korrelasie
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":160,"h":140,"view":[0,0,10,10],"pad":12,"axes":{"x":" ","y":" ","o":false},"pts":{"p0":[1,1.5],"p1":[2,2.2],"p2":[3,3.4],"p3":[4,3.9],"p4":[5,5.3],"p5":[6,5.8],"p6":[7,7.1],"p7":[8,7.6],"p8":[9,8.9]},"dots":true,"nolab":["p0","p1","p2","p3","p4","p5","p6","p7","p8"],"cap":"sterk positief: r ≈ 0,99"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":160,"h":140,"view":[0,0,10,10],"pad":12,"axes":{"x":" ","y":" ","o":false},"pts":{"p0":[1,7],"p1":[2,8.5],"p2":[3,5.5],"p3":[4,7.5],"p4":[5,4.5],"p5":[6,6.5],"p6":[7,3.5],"p7":[8,5.5],"p8":[9,3]},"dots":true,"nolab":["p0","p1","p2","p3","p4","p5","p6","p7","p8"],"cap":"matig negatief: r ≈ −0,7"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":160,"h":140,"view":[0,0,10,10],"pad":12,"axes":{"x":" ","y":" ","o":false},"pts":{"p0":[1,5],"p1":[2,2],"p2":[3,8],"p3":[4,4],"p4":[5,6.5],"p5":[6,2.5],"p6":[7,7.5],"p7":[8,3.5],"p8":[9,6]},"dots":true,"nolab":["p0","p1","p2","p3","p4","p5","p6","p7","p8"],"cap":"geen korrelasie nie: r ≈ 0"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">📖 Belangrike onderskeidings</div>
            <p>
              <strong>Korrelasie ≠ Kousaliteit</strong><br>
              'n Hoë r-waarde beteken die veranderlikes is lineêr verwant, maar bewys NIE dat die een die ander veroorsaak nie. Daar mag 'n steurende veranderlike wees.<br><br>
              Voorbeeld: Roomysverkope en verdrinkingsyfers styg albei in die somer → gekorreleer, maar roomys veroorsaak nie verdrinking nie.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 r² (bepalingskoëffisiënt): ekstra, buite KABV</div>
            <p>
              <span class="math">r²</span> vertel ons die proporsie van variasie in y wat deur x verklaar word.<br>
              Bv. r = 0.9 → r² = 0.81 → 81% van variasie in y word verklaar deur die lineêre verwantskap met x.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: (Ekstra, buite KABV) r sonder die sakrekenaar se modus, vir (1; 3), (2; 5), (4; 8) en (5; 10)</div><div class="example-step"><span class="step-num">1</span><span>Die formule is r = (nΣxy − ΣxΣy)/√[(nΣx² − (Σx)²)(nΣy² − (Σy)²)].</span></div><div class="example-step"><span class="step-num">2</span><span>Hier is n = 4, Σx = 12, Σy = 26, Σxy = 95, Σx² = 46 en Σy² = 9 + 25 + 64 + 100 = 198.</span></div><div class="example-step"><span class="step-num">3</span><span>Bo: 4 × 95 − 12 × 26 = 68. Onder: √(40 × 116) = 68,12.</span></div><div class="example-step"><span class="step-num">4</span><span>r = 68 ÷ 68,12 = 0,998.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>As jy al die punte ewe ver op, af, links of regs skuif, verander die patroon van die punte nie. Dus verander r ook nie.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Korrelasiekoëffisiënt-Sakrekenaar</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer gepaarde x- en y-waardes in om r en r² te bereken, met interpretasie.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div style="flex:1;min-width:200px;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x-waardes (kommageskei)</div><input id="g12c9t2x" type="text" value="1,2,3,4,5" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;"></div>
              <div style="flex:1;min-width:200px;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">y-waardes (kommageskei)</div><input id="g12c9t2y" type="text" value="2,4,5,4,5" style="width:100%;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;box-sizing:border-box;"></div>
            </div>
            <button id="g12c9t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;margin-bottom:10px;">Bereken r</button>
            <div id="g12c9t2Out" style="font-size:13px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n,d=4){return parseFloat(n.toFixed(d));}
              function calc(){
                const xs=document.getElementById('g12c9t2x').value.split(',').map(s=>parseFloat(s.trim()));
                const ys=document.getElementById('g12c9t2y').value.split(',').map(s=>parseFloat(s.trim()));
                const out=document.getElementById('g12c9t2Out');
                if(xs.some(isNaN)||ys.some(isNaN)||xs.length<2||xs.length!==ys.length){out.innerHTML='<span style="color:#fca5a5;">Voer gelyklengte numeriese x- en y-lyste in (min. 2).</span>';return;}
                const n=xs.length;
                const sx=xs.reduce((a,b)=>a+b,0),sy=ys.reduce((a,b)=>a+b,0);
                const sxy=xs.reduce((a,x,i)=>a+x*ys[i],0);
                const sx2=xs.reduce((a,x)=>a+x*x,0),sy2=ys.reduce((a,y)=>a+y*y,0);
                const num=n*sxy-sx*sy;
                const den=Math.sqrt((n*sx2-sx*sx)*(n*sy2-sy*sy));
                if(den===0){out.innerHTML='<span style="color:#fca5a5;">Kan nie r bereken nie — een van die datastelle het nul-variansie.</span>';return;}
                const r=num/den;
                const r2=r*r;
                const strength=Math.abs(r)>=0.8?'sterk':Math.abs(r)>=0.5?'matige':'swak';
                const dir=r>0?'positiewe':r<0?'negatiewe':'geen';
                let html='<span style="color:#6ee7b7;">r = '+f(r)+'</span>';
                html+='<span style="color:rgba(221,225,240,0.62);"> → '+strength+' '+dir+' lineêre korrelasie</span><br>';
                html+='<span style="color:#fcd34d;">r² = '+f(r2)+' → '+f(r2*100,2)+'% van variasie in y word deur x verklaar</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">⚠ Korrelasie ≠ kousaliteit. \\'n Hoë |r| beteken nie dat x veroorsaak y nie.</span>';
                out.innerHTML=html;
              }
              document.getElementById('g12c9t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Data: x = 1, 2, 3, 4, 5 en y = 2, 4, 5, 4, 5</div><div class="example-step"><span class="step-num">1</span><span>Gemiddeldes: x̄ = 3, ȳ = 4.</span></div><div class="example-step"><span class="step-num">2</span><span>Met die sakrekenaar (STAT, A + BX) of met die hand: b = 0,6 en a = 4 − 0,6 × 3 = 2,2, dus ŷ = 2,2 + 0,6x.</span></div><div class="example-step"><span class="step-num">3</span><span>r = 0,77: ’n redelik sterk positiewe korrelasie.</span></div><div class="example-step"><span class="step-num">4</span><span>Voorspelling vir x = 3,5 (interpolasie): ŷ = 2,2 + 2,1 = 4,3 — betroubaar omdat 3,5 binne die data lê.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> r meet net die sterkte van ’n <strong>lineêre</strong> verwantskap, en korrelasie bewys nie dat x vir y veroorsaak nie.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "r = −0.92 dui op:", options: ["Swak negatiewe korrelasie", "Sterk positiewe korrelasie", "Sterk negatiewe korrelasie", "Geen korrelasie nie"], answer: 2, topic: "Korrelasiekoëffisiënt" },
        { type: "mc", text: "(Ekstra, buite KABV) r = 0.6 beteken watter persentasie van variasie in y deur x verklaar word?", options: ["60%", "36%", "0.6%", "6%"], answer: 1, topic: "Korrelasiekoëffisiënt" },
        { type: "mc", text: "Watter r-waarde wys die swakste korrelasie?", options: ["r = 0.9", "r = −0.85", "r = 0.3", "r = −0.95"], answer: 2, topic: "Korrelasiekoëffisiënt" },
        { type: "mc", text: "'n Studie vind r = 0.88 tussen ure studeer en toetstellings. Dit beteken:", options: ["Studeer veroorsaak goeie tellings", "Sterk positiewe lineêre assosiasie tussen die veranderlikes", "Meer studeer lei altyd tot beter tellings", "Die verwantskap is presies lineêr"], answer: 1, topic: "Korrelasiekoëffisiënt" },
        { type: "input", text: "(Ekstra, buite KABV) r = 0.75. Bepaal r² as 'n persentasie (%).", answer: "56.25", altAnswers: ["56,25"], topic: "Korrelasiekoëffisiënt" },
        { type: "input", text: "(Ekstra, buite KABV) Vir 'n datastel: n = 5, Σx = 20, Σy = 50, Σxy = 220, Σx² = 90, Σy² = 560. Bereken die korrelasiekoëffisiënt r, tot 2 desimale plekke.", answer: "0.82", altAnswers: ["0,82"], topic: "Korrelasiekoëffisiënt" },
        { type: "mc", text: "As 'n konstante bedrag by elke y-waarde in 'n datastel getel word (bv. 10 punte by elke toetstelling getel), doen die korrelasiekoëffisiënt r tussen x en y die volgende:", options: ["Neem toe", "Neem af", "Bly presies dieselfde", "Word onbepaald"], answer: 2, topic: "Korrelasiekoëffisiënt" }
      ]
    },
    {
      id: 902,
      chapter: 9,
      name: "Simmetriese & skewe data",
      fullName: "Hersiening van simmetriese en skewe verdelings, en die lees van skeefheid uit opsommende statistieke of 'n grafiek",
      lesson: {
        heading: "Simmetriese en skewe data",
        sub: "Hoofstuk 9 · Onderwerp 3",
        body: `
          <p>Jy moet ook hersien hoe die <strong>vorm</strong> van 'n enkelveranderlike (univariaat) verdeling beskryf word — simmetries of skeef.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Simmetriese verdelings</div>
            <p>
              'n Verdeling is <strong>simmetries</strong> as sy linker- en regterhelftes spieëlbeelde is.<br>
              Vir simmetriese data: <span class="math">gemiddelde ≈ mediaan ≈ modus</span><br>
              Die boks-en-snor-diagram het snorre van ongeveer gelyke lengte, en die boks is gesentreer.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Skewe verdelings</div>
            <p>
              <strong>Positief skeef (regs-skeef):</strong> 'n lang stert aan die regterkant.<br>
              <span class="math">gemiddelde &gt; mediaan &gt; modus</span> — die gemiddelde word na die stert toe getrek deur uiterste hoë waardes.<br><br>
              <strong>Negatief skeef (links-skeef):</strong> 'n lang stert aan die linkerkant.<br>
              <span class="math">gemiddelde &lt; mediaan &lt; modus</span> — die gemiddelde word afgetrek deur uiterste lae waardes.
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.exp(-(x-3.2)*(x-3.2)/1.2)","c":"ac"}],"cap":"simmetries"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.pow(x-0.2,2)*Math.exp(-(x-0.2)*1.1)*1.2","c":"ac"}],"cap":"positief skeef (stert regs)"}'></div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":170,"h":120,"view":[0,-0.1,6.4,1.15],"pad":10,"axes":{"x":" ","y":" ","o":false},"fn":[{"f":"Math.pow(6.2-x,2)*Math.exp(-(6.2-x)*1.1)*1.2","c":"ac"}],"cap":"negatief skeef (stert links)"}'></div></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld</div>
            <p>'n Klastoets het gemiddelde = 58, mediaan = 65, modus = 70.<br>
            Aangesien gemiddelde &lt; mediaan &lt; modus, is die data <strong>negatief (links) skeef</strong> — 'n paar baie lae punte trek die gemiddelde af.</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Lees skeefheid van 'n boksplot</div>
            <p>
              As die snor/boks aan die LINKERKANT van die mediaan langer is → negatief skeef (links-skeef).<br>
              As die snor/boks aan die REGTERKANT van die mediaan langer is → positief skeef (regs-skeef).<br>
              Gelyke boks-/snorlengtes aan beide kante → simmetries.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Hoe een ekstra waarde die standaardafwyking verander: 8; 8; 12; 12</div><div class="example-step"><span class="step-num">1</span><span>Die gemiddelde is 10. Elke waarde is 2 van die gemiddelde af, dus is σ = √(16/4) = 2.</span></div><div class="example-step"><span class="step-num">2</span><span>Voeg ’n waarde van 18 by, ver van die gemiddelde af: die nuwe gemiddelde is 11,6 en σ = 3,67. Die data is meer versprei.</span></div><div class="example-step"><span class="step-num">3</span><span>Voeg eerder ’n waarde naby die gemiddelde by, soos 10,5: die nuwe gemiddelde is 10,1 en σ = 1,80. Die data is minder versprei.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Skeefheidsidentifiseerder</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer die gemiddelde, mediaan en modus van 'n datastel in — identifiseer die tipe skeefheid.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Gemiddelde</div><input id="g12c9t3mean" type="number" value="58" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Mediaan</div><input id="g12c9t3med" type="number" value="65" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Modus</div><input id="g12c9t3mode" type="number" value="70" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c9t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Identifiseer vorm</button>
            </div>
            <div id="g12c9t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const mean=gv('g12c9t3mean'),med=gv('g12c9t3med'),mode=gv('g12c9t3mode');
                const out=document.getElementById('g12c9t3Out');
                if([mean,med,mode].some(isNaN)){out.innerHTML='<span style="color:#fca5a5;">Voer gemiddelde, mediaan en modus in.</span>';return;}
                let shape,color;
                if(Math.abs(mean-med)<0.001&&Math.abs(med-mode)<0.001){shape='Simmetries (gemiddelde ≈ mediaan ≈ modus)';color='#6ee7b7';}
                else if(mean>med&&med>mode){shape='Positief skeef (regs-skeef) — stert na regs, gemiddelde &gt; mediaan &gt; modus';color='#fcd34d';}
                else if(mean<med&&med<mode){shape='Negatief skeef (links-skeef) — stert na links, gemiddelde &lt; mediaan &lt; modus';color='#fcd34d';}
                else {shape='Gemengde patroon — nie \\'n netjiese handboek-skeefheid nie, maar vergelyk gemiddelde met mediaan om die rigting te bepaal';color='rgba(221,225,240,0.70);'}
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Gemiddelde='+mean+'  Mediaan='+med+'  Modus='+mode+'</span><br><span style="color:'+color+';">'+shape+'</span>';
              }
              ['g12c9t3mean','g12c9t3med','g12c9t3mode'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c9t3Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Vyfgetalopsomming: minimum 10, Q₁ 15, mediaan 18, Q₃ 26, maksimum 40</div><div class="example-step"><span class="step-num">1</span><span>Mediaan − Q₁ = 3 en Q₃ − mediaan = 8: die boonste helfte is meer versprei.</span></div><div class="example-step"><span class="step-num">2</span><span>Die data is positief skeef (stert na regs), dus is die gemiddeld groter as die mediaan.</span></div><div class="example-step"><span class="step-num">3</span><span>IKV = 26 − 15 = 11. Boonste grens = 26 + 1,5 × 11 = 42,5.</span></div><div class="example-step"><span class="step-num">4</span><span>40 &lt; 42,5, dus is die maksimum nie ’n uitskieter nie.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Skeefheid word genoem na die kant van die lang stert: ’n lang stert na regs is <strong>positiewe</strong> skeefheid.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "'n Datastel het gemiddelde = 72, mediaan = 68, modus = 65. Die data is:", options: ["Simmetries", "Positief skeef", "Negatief skeef", "Kan nie bepaal word nie"], answer: 1, topic: "Simmetriese & skewe data" },
        { type: "mc", text: "In 'n simmetriese verdeling verwag ons:", options: ["Gemiddelde ver van mediaan", "Gemiddelde ≈ mediaan ≈ modus", "Modus &gt; gemiddelde altyd", "Geen modus bestaan nie"], answer: 1, topic: "Simmetriese & skewe data" },
        { type: "mc", text: "Op 'n boks-en-snor-diagram dui 'n lang snor links van die mediaan op:", options: ["Positiewe skeefheid", "Negatiewe skeefheid", "Simmetrie", "'n Fout in die data"], answer: 1, topic: "Simmetriese & skewe data" },
        { type: "input", text: "'n Verdeling het gemiddelde = 40, mediaan = 40, modus = 40. Hoeveel van die drie maatstawwe is gelyk (as 'n getal)?", answer: "3", topic: "Simmetriese & skewe data" },
        { type: "mc", text: "Salarisdata vir 'n maatskappy is gewoonlik sterk positief skeef. Dit beteken:", options: ["Die meeste salarisse is hoog, met 'n paar baie laag", "Die meeste salarisse is laag tot matig, met 'n paar baie hoog wat die gemiddelde optrek", "Alle salarisse is dieselfde", "Die mediaan is groter as die gemiddelde"], answer: 1, topic: "Simmetriese & skewe data" },
        { type: "mc", text: "'n Datastel het mediaan = 50 en modus = 58. Die verdeling is bekend om negatief skeef te wees. Watter een van die volgende is 'n aanneemlike waarde vir die gemiddelde?", options: ["45", "50", "55", "60"], answer: 0, topic: "Simmetriese & skewe data" },
        { type: "mc", text: "'n Boksplot het: Minimum = 10, Q1 = 42, Mediaan = 48, Q3 = 50, Maksimum = 52. Beskryf die skeefheid van die verdeling.", options: ["Positief skeef", "Negatief skeef", "Simmetries", "Kan nie uit hierdie data bepaal word nie"], answer: 1, topic: "Simmetriese & skewe data" },
        { type: "input", text: "Vir 10 leerders is Σx = 60 (studie-ure) en Σy = 620 (punte). Die kleinstekwadrate-regressielyn is ŷ = a + 4,5x. Bepaal a.", answer: "35", topic: "Simmetriese & skewe data" },
        { type: "mc", text: "20 waardes het 'n gemiddeld van 15 en 'n standaardafwyking van 2. Nog een waarde, 15, word bygevoeg. Wat gebeur met die standaardafwyking?", options: ["Dit neem toe","Dit neem effens af","Dit bly presies dieselfde","Dit word 0"], answer: 1, topic: "Simmetriese & skewe data" }
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 9 Werkboek — Statistiek",
    questions: [
      { number: 1, text: "Die tabel wys die aantal ure oefening (x) en eksamentellings (y) vir 6 studente:", parts: [
        { label: "", text: "| x | 2 | 3 | 4 | 5 | 6 | 8 |\n| y | 45 | 52 | 58 | 65 | 70 | 82 |", marks: 0 },
        { label: "a", text: "Teken die spreidingsdiagram.", marks: 3 },
        { label: "b", text: "Bereken x̄ en ȳ.", marks: 2 },
        { label: "c", text: "Gebruik jou sakrekenaar om die vergelyking van die kleinste-kwadrate-regressielyn te vind.", marks: 3 },
        { label: "d", text: "Bepaal die korrelasiekoëffisiënt r en kommentarieer op die sterkte van die verwantskap.", marks: 2 },
        { label: "e", text: "Voorspel die telling vir 'n student wat 7 ure oefen. Is dit interpolasie of ekstrapolasie?", marks: 2 }
      ]},
      { number: 2, text: "'n Navorser beweer dat skoengrootte en IK gekorreleer is (r = 0.72 in 'n studie van kinders tussen 5 en 15 jaar oud).", parts: [
        { label: "a", text: "Wat dui r = 0.72 aan oor die verwantskap?", marks: 2 },
        { label: "b", text: "Stel 'n steurende veranderlike voor wat hierdie korrelasie kan verklaar.", marks: 2 },
        { label: "c", text: "Waarom is dit verkeerd om af te lei dat groter voete hoër IK veroorsaak?", marks: 2 }
      ]},
      { number: 3, text: "Die vyfgetalopsomming vir 'n klas se toetstellings (uit 65) is: Minimum = 32, Q1 = 45, Mediaan = 58, Q3 = 62, Maksimum = 65. Die gemiddelde van die datastel is 50.", parts: [
        { label: "a", text: "Bereken die lengte van die onderste snor (Minimum tot Q1) en die boonste snor (Q3 tot Maksimum).", marks: 2 },
        { label: "b", text: "Vergelyk die lengte van die boks aan elke kant van die mediaan (Q1 tot Mediaan teenoor Mediaan tot Q3).", marks: 2 },
        { label: "c", text: "Beskryf dus die skeefheid van die verdeling.", marks: 2 },
        { label: "d", text: "Ondersteun die gegewe gemiddelde van 50 jou antwoord in (c)? Verduidelik deur die gemiddelde en mediaan te vergelyk.", marks: 2 }
      ]},
      { number: 4, text: "<strong>Eksamenstyl-vraag</strong> — Sewe leerders het die ure wat hulle geleer het (x) en hul toetspunt in % (y) aangeteken: (2; 45), (3; 50), (5; 58), (6; 63), (8; 70), (9; 72), (11; 82).", parts: [
        { label: "a", text: "Bepaal die vergelyking van die kleinstekwadrate-regressielyn.", marks: 3 },
        { label: "b", text: "Bereken die korrelasiekoëffisiënt r.", marks: 2 },
        { label: "c", text: "Beskryf die verwantskap tussen ure geleer en punte.", marks: 1 },
        { label: "d", text: "Voorspel die punt van ’n leerder wat vir 7 uur leer.", marks: 2 },
        { label: "e", text: "Verduidelik waarom die lyn nie gebruik moet word om die punt vir 20 uur se leer te voorspel nie.", marks: 2 },
        { label: "f", text: "Bereken die standaardafwyking van die punte.", marks: 2 }
      ]}
    ],
    answers: {
      1: { a: "Punte korrek geteken", b: "x̄=28/6≈4.67; ȳ=372/6=62", c: "Gebruik sakrekenaar: ŷ ≈ 33.4 + 6.13x", d: "r≈0.999 (baie sterk positiewe lineêre korrelasie)", e: "ŷ ≈ 33.4 + 6.13(7) ≈ 33.4 + 42.9 ≈ 76.3; interpolasie (7 is binne bereik 2–8)" },
      2: { a: "Matige tot sterk positiewe lineêre assosiasie", b: "Ouderdom — ouer kinders het beide groter voete en hoër IK weens ontwikkeling", c: "Korrelasie impliseer nie kousaliteit nie — 'n derde veranderlike (ouderdom) dryf albei" },
      3: { a: "Onderste snor = 45−32 = 13; Boonste snor = 65−62 = 3 — die onderste snor is baie langer", b: "Q1 tot Mediaan = 58−45 = 13; Mediaan tot Q3 = 62−58 = 4 — die onderste helfte van die boks is ook langer", c: "Beide die snor en boks is langer aan die onderste (linker-) kant, dus is die verdeling negatief skeef (links-skeef) — 'n stert van lae tellings", d: "Ja: gemiddelde (50) < mediaan (58), wat ooreenstem met die verwagte volgorde gemiddelde < mediaan vir 'n negatief skewe verdeling, wat die skeefheid bevestig" },
      4: { a: "ŷ = 37,86 + 3,98x (sakrekenaar)", b: "r = 0,997", c: "’n Baie sterk positiewe lineêre verwantskap", d: "ŷ = 37,86 + 3,98(7) = 65,7 ≈ 66%", e: "20 uur lê ver buite die data (ekstrapolasie); die lyn sou ongeveer 117% voorspel, wat onmoontlik is", f: "σ = 12,0 (gemiddeld 62,86)" }
    }
  }
});
