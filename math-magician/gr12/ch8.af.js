// Math Magician — Graad 12, Hoofstuk 8
// Euklidiese Meetkunde — Proporsie, Gelykvormigheid, Stelling van Pythagoras

MathMagician.registerChapter(8, {
  topics: [
    {
      id: 800,
      chapter: 8,
      name: "Eweredigheid, veelhoeke & driehoekstellings",
      fullName: "Verhouding en eweredigheid, veelhoeke, en die eweredigheidstelling",
      lesson: {
        heading: "Eweredigheid en die eweredigheidstelling",
        sub: "Hoofstuk 8 · Onderwerp 1",
        body: `
          <p>Graad 12 Euklidiese Meetkunde stel formele bewyse van die eweredigheid- en gelykvormigheidstellings bekend — die diepste vlak van meetkundige redenering in die CAPS-kurrikulum.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Eweredigheidstelling (ET)</div>
            <p>
              As 'n lyn parallel aan een sy van 'n driehoek getrek word, verdeel dit die ander twee sye eweredig.<br><br>
              In △ABC met DE ∥ BC:<br>
              <span class="math">AD/DB = AE/EC</span><br><br>
              Omgekeerde: As AD/DB = AE/EC, dan DE ∥ BC.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Middelpuntstelling (herroep)</div>
            <p>
              Die lyn wat die middelpunte van twee sye van 'n driehoek verbind, is parallel aan die derde sy en die helfte van sy lengte.<br>
              (Dit is 'n spesiale geval van die ET waar AD/DB = 1)
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Gebruik van die ET</div>
            <p>In △PQR, ST ∥ QR, PS = 4, SQ = 6, TR = 9.<br>
            Volgens die ET: PS/SQ = PT/TR<br>
            4/6 = PT/9<br>
            PT = 6</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":220,"pts":{"P":[2,6],"Q":[0,0],"R":[7,0],"S":[1.2,3.6],"T":[4,3.6]},"poly":[["P","Q","R","fl"]],"seg":[["P","S","ln",null,"4"],["S","Q","ln",null,"6"],["P","T","ln",null,"PT"],["T","R","ln",null,"9"],["Q","R"],["S","T","ac"]],"par":[["S","T",1],["Q","R",1]],"lab":{"S":"w","T":"e"},"cap":"ST ∥ QR, so PS : SQ = PT : TR"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Eweredigheid in veelhoeke</div>
            <p>
              Gelykvormige veelhoeke het eweredige sye en gelyke hoeke.<br>
              Verhouding van oppervlaktes van gelykvormige figure = (verhouding van sye)²<br>
              Verhouding van volumes van gelykvormige voorwerpe = (verhouding van sye)³
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Van ’n syverhouding na ’n oppervlakte: DE ∥ BC, AD = 2, DB = 1 en die oppervlakte van △ADE is 24 cm². Bepaal die oppervlakte van DBCE</div><div class="mf-fig" data-fig='{"t":"geo","w":270,"h":200,"pad":34,"pts":{"A":[3.4,6],"B":[0,0],"C":[9,0],"D":[1.133,2],"E":[7.133,2]},"poly":[["A","D","E","fl"]],"seg":[["A","D","ln",null,"2"],["D","B","ln",null,"1"],["A","E","ln",null,null],["E","C","ln",null,null],["B","C","ln",null,null],["D","E","ac",null,null]],"par":[["D","E"],["B","C"]],"lab":{"A":"n","B":"sw","C":"se","D":"w","E":"e"}}'></div><div class="example-step"><span class="step-num">1</span><span>△ADE en △ABC is gelykvormig. Vergelyk heel sye: AD/AB = 2/3.</span></div><div class="example-step"><span class="step-num">2</span><span>Oppervlakte △ADE ÷ oppervlakte △ABC = (2/3)² = 4/9.</span></div><div class="example-step"><span class="step-num">3</span><span>Oppervlakte △ABC = 24 × 9/4 = 54 cm².</span></div><div class="example-step"><span class="step-num">4</span><span>Oppervlakte DBCE = 54 − 24 = 30 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Van volumes na oppervlaktes: twee gelykvormige liggame se volumes is in die verhouding 27 : 64</div><div class="example-step"><span class="step-num">1</span><span>Neem die derdemagswortel om die lengtes te kry: 3 : 4.</span></div><div class="example-step"><span class="step-num">2</span><span>Kwadreer die lengtes om die buite-oppervlaktes te kry: 9 : 16.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Om die omgekeerde van ’n stelling te bewys, trek die lyn waarvan jy seker is, en wys dan dat dit dieselfde lyn moet wees as die een wat jy gekry het.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 ET- & Eweredigheid-Sakrekenaar</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">In △ABC met DE ∥ BC: AD/DB = AE/EC. Voer enige drie in — vind die vierde. Sien ook oppervlakteverhouding.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">AD</div><input id="g12c8AD" type="number" value="3" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">DB</div><input id="g12c8DB" type="number" value="5" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">AE</div><input id="g12c8AE" type="number" value="6" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">EC (leeg=vind)</div><input id="g12c8EC" type="text" placeholder="?" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c8Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Los op</button>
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
                  html+='<br><span style="color:rgba(221,225,240,0.62);">Gelykvormigheidsverhouding △ADE:△ABC = AD/AB = '+AD+'/'+(AD+DB)+' = '+f4(AD/(AD+DB))+'</span>';
                  html+='<br><span style="color:#fcd34d;">Oppervlakteverhouding △ADE:△ABC = ('+f4(AD/(AD+DB))+')² = '+f4((AD/(AD+DB))*(AD/(AD+DB)))+'</span>';
                } else if(AD&&DB&&AE&&EC){
                  const lhs=AD/DB,rhs=AE/EC;
                  const isParallel=Math.abs(lhs-rhs)<0.0001;
                  html='<span style="color:rgba(221,225,240,0.62);">AD/DB = '+f4(lhs)+'   AE/EC = '+f4(rhs)+'</span><br>';
                  html+=isParallel?'<span style="color:#6ee7b7;">✅ DE ∥ BC (verhoudings gelyk — omgekeerde ET)</span>':'<span style="color:#fca5a5;">❌ DE is NIE parallel aan BC nie</span>';
                } else {
                  out.innerHTML="<span style=\\"color:#fca5a5;\\">Voer AD, DB, AE in en laat EC leeg om dit te vind, of voer al vier in om parallelisme te toets.</span>";return;
                }
                out.innerHTML=html;
              }
              ['g12c8AD','g12c8DB','g12c8AE','g12c8EC'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c8Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: In △ABC is DE ∥ BC met D op AB en E op AC. AD = x, DB = x + 2, AE = 4 en EC = 6</div><div class="example-step"><span class="step-num">1</span><span>Lyn ∥ een sy van △: AD/DB = AE/EC → x/(x + 2) = 4/6.</span></div><div class="example-step"><span class="step-num">2</span><span>6x = 4x + 8 → x = 4. Dus AD = 4, DB = 6, AB = 10.</span></div><div class="example-step"><span class="step-num">3</span><span>△ADE ||| △ABC (∠∠∠), dus DE/BC = AD/AB = 4/10 = 2/5.</span></div><div class="example-step"><span class="step-num">4</span><span>As BC = 15, dan is DE = 6.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> AD/DB vergelyk die twee dele van ’n sy (eweredigheid); DE/BC = AD/AB vergelyk ’n deel met die hele sy (gelykvormige driehoeke). Moenie hulle meng nie.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "In △ABC, DE ∥ BC, AD = 3, DB = 5. As AE = 6, bepaal EC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[2.125,3.75],\"E\":[5.5,3.75]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"3\"],[\"D\",\"B\",\"ln\",null,\"5\"],[\"A\",\"E\",\"ln\",null,\"6\"],[\"E\",\"C\",\"ln\",null,\"?\"],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", options: ["10", "8", "15", "4"], answer: 0, topic: "Eweredigheid, veelhoeke & driehoekstellings" },
        { type: "mc", text: "Twee gelykvormige driehoeke het sye in verhouding 3:5. Verhouding van hul oppervlaktes:", options: ["3:5", "9:25", "27:125", "6:10"], answer: 1, topic: "Eweredigheid, veelhoeke & driehoekstellings" },
        { type: "input", text: "In △XYZ, MN ∥ YZ, XM = 4, MY = 8, XN = 3. Bepaal NZ.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"X\":[3.4,6],\"Y\":[0,0],\"Z\":[9,0],\"M\":[2.267,4],\"N\":[5.267,4]},\"poly\":[[\"X\",\"M\",\"N\",\"fl\"]],\"seg\":[[\"X\",\"M\",\"ln\",null,\"4\"],[\"M\",\"Y\",\"ln\",null,\"8\"],[\"X\",\"N\",\"ln\",null,\"3\"],[\"N\",\"Z\",\"ln\",null,\"?\"],[\"Y\",\"Z\",\"ln\",null,null],[\"M\",\"N\",\"ac\",null,null]],\"par\":[[\"M\",\"N\"],[\"Y\",\"Z\"]],\"lab\":{\"X\":\"n\",\"Y\":\"sw\",\"Z\":\"se\",\"M\":\"w\",\"N\":\"e\"}}'></div>", answer: "6", topic: "Eweredigheid, veelhoeke & driehoekstellings" },
        { type: "mc", text: "Die omgekeerde van die ET sê: as AD/DB = AE/EC in △ABC, dan:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.87,3.3],\"E\":[5.92,3.3]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,null],[\"D\",\"B\",\"ln\",null,null],[\"A\",\"E\",\"ln\",null,null],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", options: ["A, D, B is kollineêr", "DE ∥ BC", "DE = BC/2", "△ADE is gelyksydig"], answer: 1, topic: "Eweredigheid, veelhoeke & driehoekstellings" },
        { type: "mc", text: "Gelykvormige voorwerpe het volumes in verhouding 8:27. Hul oppervlaktes is in verhouding:", options: ["2:3", "4:9", "8:27", "16:81"], answer: 1, topic: "Eweredigheid, veelhoeke & driehoekstellings" },
        { type: "input", text: "In △ABC is D op AB en E op AC met DE ∥ BC. AD = x + 2, DB = x − 1, AE = x + 5, EC = x + 1. Bepaal die waarde van x.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.36,2.4],\"E\":[6.76,2.4]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"x + 2\"],[\"D\",\"B\",\"ln\",null,\"x − 1\"],[\"A\",\"E\",\"ln\",null,\"x + 5\"],[\"E\",\"C\",\"ln\",null,\"x + 1\"],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", answer: "7", topic: "Eweredigheid, veelhoeke & driehoekstellings" },
        { type: "input", text: "In △ABC, DE ∥ BC met AD = 4 en DB = 6. Die oppervlakte van △ADE is 20 cm². Bepaal die oppervlakte van vierhoek DBCE.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[2.04,3.6],\"E\":[5.64,3.6]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"4\"],[\"D\",\"B\",\"ln\",null,\"6\"],[\"A\",\"E\",\"ln\",null,null],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", answer: "105", topic: "Eweredigheid, veelhoeke & driehoekstellings" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":160,\"pts\":{\"A\":[1.5,4],\"B\":[0,0],\"C\":[7,0],\"D\":[0.9,2.4],\"E\":[3.7,2.4],\"F\":[2.8,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"C\"],[\"D\",\"E\",\"ac\"],[\"E\",\"F\",\"ac\"]],\"par\":[[\"D\",\"E\",1],[\"B\",\"C\",1],[\"F\",\"E\",2],[\"B\",\"A\",2]],\"lab\":{\"A\":\"n\",\"D\":\"w\",\"E\":\"ne\",\"F\":\"s\"}}'></div>In △ABC lê D op AB, E op AC en F op BC, met DE ∥ BC en EF ∥ AB. Bewys dat AD/DB = BF/FC.", answer: "proof", steps: [{"s":"AD/DB = AE/EC","r":"prop"},{"s":"AE/EC = BF/FC","r":"prop"},{"s":"AD/DB = BF/FC","r":"above","d":[0,1]}], extra: ["AD/DB = DE/BC","AE/EC = DE/BC"], reasons: ["prop","sim","equi","midpt","given","alt","above"], topic: "Eweredigheid, veelhoeke & driehoekstellings" }
      ]
    },
    {
      id: 801,
      chapter: 8,
      name: "Gelykvormigheid & bewyse van die Stelling van Pythagoras",
      fullName: "Gelykvormigheid van driehoeke en die bewys van die Stelling van Pythagoras",
      lesson: {
        heading: "Driehoekgelykvormigheid en die Stelling van Pythagoras",
        sub: "Hoofstuk 8 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Gelykvormigheid (|||) — voorwaardes</div>
            <p>
              △ABC ||| △DEF as:<br>
              (HH) Twee pare gelyke hoeke, OF<br>
              (SSS) Al drie pare sye eweredig: AB/DE = BC/EF = AC/DF, OF<br>
              (SHS) Twee sye eweredig met gelyke ingeslote hoek<br><br>
              <strong>Belangrik:</strong> In Graad 12 moet jy gelykvormigheid formeel met redes bewys.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Bewys van die Stelling van Pythagoras</div>
            <p>
              Deur gelykvormigheid te gebruik: In reghoekige △ABC met regte hoek by C, teken hoogtelyn CD na AB.<br>
              Dan is △ABC ||| △ACD ||| △CBD (almal HH)<br>
              Uit hierdie gelykvormighede:<br>
              <span class="math">AC² = AB · AD</span> en <span class="math">BC² = AB · DB</span><br>
              Optel: <span class="math">AC² + BC² = AB(AD + DB) = AB² ✓</span>
            </p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Gelykvormigheidsbewys</div>
            <div class="mf-fig" data-fig='{"t":"geo","w":280,"h":190,"pts":{"B":[0,0],"C":[8,0],"A":[2,3.4641],"D":[2,0]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["B","C"],["C","A"],["A","D","ac"]],"ra":[["B","A","C"],["A","D","C"]],"lab":{"A":"n","D":"s"}}'></div>
            <div class="example-step"><span class="step-num">1</span><span>In △ABC is ∠BAC = 90° en AD ⊥ BC. Bewys △ABD ||| △CAD.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>In △ABD en △CAD: ∠ADB = ∠CDA = 90° (AD ⊥ BC)</span></div>
            <div class="example-step"><span class="step-num">3</span><span>∠BAD = 90° − ∠B (∠-som van △ABD) en ∠C = 90° − ∠B (∠-som van △ABC), so ∠BAD = ∠C</span></div>
            <div class="example-step"><span class="step-num">4</span><span>∴ △ABD ||| △CAD (∠∠∠)</span></div>
            <div class="example-step"><span class="step-num">5</span><span>Gevolg: BD/AD = AD/DC, so <strong>AD² = BD · DC</strong>.</span></div>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Gevolg van gelykvormigheid: eweredige sye</div>
            <p>
              Sodra gelykvormigheid bewys is, is ooreenstemmende sye eweredig.<br>
              Skryf altyd: <span class="math">AB/DE = BC/EF = AC/DF</span> (in dieselfde VOLGORDE as die gelykvormigheidstelling)
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Van oppervlaktes na ’n sy: △PQR ||| △XYZ, met oppervlaktes 50 cm² en 18 cm². QR = 20 cm. Bepaal YZ</div><div class="example-step"><span class="step-num">1</span><span>Verhouding van die oppervlaktes: 50/18 = 25/9.</span></div><div class="example-step"><span class="step-num">2</span><span>Neem die vierkantswortel om die verhouding van die sye te kry: 5/3.</span></div><div class="example-step"><span class="step-num">3</span><span>20/YZ = 5/3, dus is YZ = 12 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Wanneer daar x in die lengtes is: ∠ACB = 90°, CD ⊥ AB, CD = 4, AD = x en DB = x + 6</div><div class="example-step"><span class="step-num">1</span><span>CD² = AD · DB, dus is 16 = x(x + 6).</span></div><div class="example-step"><span class="step-num">2</span><span>x² + 6x − 16 = 0, dus is (x + 8)(x − 2) = 0.</span></div><div class="example-step"><span class="step-num">3</span><span>’n Lengte kan nie negatief wees nie, dus is x = 2. AB = 2 + 8 = 10.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Gelykvormige driehoeke in ’n sirkel: PAB en PCD is reguit lyne wat die sirkel sny. Bewys dat PA · PB = PC · PD</div><div class="mf-fig" data-fig='{"t":"geo","w":310,"h":220,"view":[-1,-4.2,11,4.2],"pts":{"P":[0,0],"O":[7,0],"A":[3.811,1.179],"B":[8.966,2.774],"C":[3.702,-0.828],"D":[9.631,-2.154]},"circ":[["O",3.4]],"nolab":["O"],"seg":[["P","B"],["P","D"],["A","C","ac"],["B","D","ac"]],"lab":{"P":"w","A":"nw","B":"ne","C":"sw","D":"se"}}'></div><div class="example-step"><span class="step-num">1</span><span>In △PAC en △PDB: ∠P is gemeen.</span></div><div class="example-step"><span class="step-num">2</span><span>∠PAC = ∠PDB (buitehoek van koordevierhoek ABDC).</span></div><div class="example-step"><span class="step-num">3</span><span>Dus is △PAC ||| △PDB (∠∠∠), met die letters in ooreenstemmende volgorde.</span></div><div class="example-step"><span class="step-num">4</span><span>PA/PD = PC/PB, dus is PA · PB = PC · PD.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Gelykvormigheid- & Oppervlakteverhouding-Sakrekenaar</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer ooreenstemmende sye AB en DE in — vind die gelykvormigheidsverhouding, oppervlakteverhouding, en enige ontbrekende sy.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">AB (△1 sy)</div><input id="g12c8t2ab" type="number" value="6" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">DE (△2 sy)</div><input id="g12c8t2de" type="number" value="9" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Bekende sy (△1)</div><input id="g12c8t2s1" type="number" value="4" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c8t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g12c8t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const AB=gv('g12c8t2ab'),DE=gv('g12c8t2de'),s1=gv('g12c8t2s1');
                const out=document.getElementById('g12c8t2Out');
                if([AB,DE].some(isNaN)||AB<=0||DE<=0){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe AB en DE in.</span>';return;}
                const k=DE/AB;
                const s2=s1*k;
                let html='<span style="color:rgba(221,225,240,0.62);">Gelykvormigheidsverhouding: AB/DE = '+AB+'/'+DE+' = 1:'+f4(k)+'</span><br>';
                html+='<span style="color:#fcd34d;">Oppervlakteverhouding △1 : △2 = 1 : '+f4(k*k)+'   (verhouding van sye)²</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Volumeverhouding (indien 3D): 1 : '+f4(k*k*k)+'   (verhouding van sye)³</span>';
                if(!isNaN(s1)&&s1>0) html+='<br><span style="color:#6ee7b7;">Ooreenstemmende sy in △2: '+f4(s2)+'</span>';
                out.innerHTML=html;
              }
              ['g12c8t2ab','g12c8t2de','g12c8t2s1'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g12c8t2Btn').addEventListener('click',calc);

            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: In reghoekige △ABC (∠C = 90°) is CD ⊥ AB met AD = 4 en DB = 9</div><div class="example-step"><span class="step-num">1</span><span>△ACD ||| △CBD (∠∠∠), dus AD/CD = CD/DB → CD² = AD · DB = 36 → CD = 6.</span></div><div class="example-step"><span class="step-num">2</span><span>△ACD ||| △ABC, dus AC² = AD · AB = 4 × 13 = 52 → AC = 2√13.</span></div><div class="example-step"><span class="step-num">3</span><span>△CBD ||| △ABC, dus BC² = DB · AB = 9 × 13 = 117 → BC = 3√13.</span></div><div class="example-step"><span class="step-num">4</span><span>Kontroleer met Pythagoras: 52 + 117 = 169 = 13² ✓.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Skryf die gelykvormige driehoeke met die ooreenstemmende hoeke in dieselfde volgorde voordat jy die verhoudings skryf.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "△PQR ||| △STU (in daardie volgorde). As PQ = 6, ST = 9, QR = 4, bepaal TU.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":340,\"h\":180,\"pad\":32,\"pts\":{\"P\":[1,5.9],\"Q\":[0,0],\"R\":[4,0],\"S\":[7.9,8.26],\"T\":[6.5,0],\"U\":[12.1,0]},\"poly\":[[\"P\",\"Q\",\"R\",\"fl\"],[\"S\",\"T\",\"U\",\"fl\"]],\"seg\":[[\"P\",\"Q\",\"ln\",null,\"6\"],[\"Q\",\"R\",\"ln\",null,\"4\"],[\"R\",\"P\",\"ln\",null,null],[\"S\",\"T\",\"ln\",null,\"9\"],[\"T\",\"U\",\"ln\",null,\"?\"],[\"U\",\"S\",\"ln\",null,null]],\"lab\":{\"P\":\"n\",\"Q\":\"sw\",\"R\":\"se\",\"S\":\"n\",\"T\":\"sw\",\"U\":\"se\"}}'></div>", options: ["6", "8", "3", "12"], answer: 0, topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "mc", text: "Watter een is voldoende om driehoeke gelykvormig te bewys?", options: ["SSH", "HHH", "SHS eweredig", "Beide B en C"], answer: 3, topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "mc", text: "In reghoekige △ABC (regte hoek by C), ontmoet hoogtelyn CD AB by D. Dan is △ACD ||| △ABC met ooreenstemming:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[11,0],\"D\":[4,0],\"C\":[4,5.292]},\"seg\":[[\"A\",\"D\",\"ln\",null,null],[\"D\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,null],[\"C\",\"D\",\"ac\",null,null]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"D\":\"s\"}}'></div>", options: ["A↔A, C↔B, D↔C", "A↔A, C↔C, D↔B", "C↔A, D↔C, A↔B", "A↔B, C↔C, D↔A"], answer: 0, topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "input", text: "In die Pythagoras-bewys: AC² = AB · AD. As AB = 25 en AD = 9, bepaal AC.", answer: "15", topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "mc", text: "△ABC ||| △PQR. As die oppervlakte van △ABC = 18 cm² en AB/PQ = 1/2, is die oppervlakte van △PQR =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":340,\"h\":180,\"pad\":32,\"pts\":{\"A\":[2,4.4],\"B\":[0,0],\"C\":[6,0],\"P\":[11.7,7.04],\"Q\":[8.5,0],\"R\":[18.1,0]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"],[\"P\",\"Q\",\"R\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,null],[\"P\",\"Q\",\"ln\",null,null],[\"Q\",\"R\",\"ln\",null,null],[\"R\",\"P\",\"ln\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"P\":\"n\",\"Q\":\"sw\",\"R\":\"se\"},\"txt\":[[2.6,1.4,\"18 cm²\"],[12.02,2.24,\"?\"]]}'></div>", options: ["36 cm²", "72 cm²", "9 cm²", "4.5 cm²"], answer: 1, topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "input", text: "In reghoekige △ABC (regte hoek by C), ontmoet hoogtelyn CD AB by D, met AD = 3 en DB = 12. Bereken AC (met AC² = AB · AD), en laat jou antwoord in eenvoudigste wortelvorm.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[15,0],\"D\":[3,0],\"C\":[3,6]},\"seg\":[[\"A\",\"D\",\"ln\",null,\"3\"],[\"D\",\"B\",\"ln\",null,\"12\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"?\"],[\"C\",\"D\",\"ac\",null,null]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"D\":\"s\"}}'></div>", answer: "3√5", altAnswers: ["3sqrt5", "3√(5)", "sqrt(45)", "√45"], topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "input", text: "△ABC ||| △DEF. Die oppervlakte van △ABC is 45 cm² en die oppervlakte van △DEF is 20 cm². As BC = 12 cm, bepaal die lengte van EF.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":340,\"h\":180,\"pad\":32,\"pts\":{\"A\":[2,4.4],\"B\":[0,0],\"C\":[6,0],\"D\":[10.1,3.52],\"E\":[8.5,0],\"F\":[13.3,0]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"],[\"D\",\"E\",\"F\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,\"12\"],[\"C\",\"A\",\"ln\",null,null],[\"D\",\"E\",\"ln\",null,null],[\"E\",\"F\",\"ln\",null,\"?\"],[\"F\",\"D\",\"ln\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"n\",\"E\":\"sw\",\"F\":\"se\"},\"txt\":[[2.6,1.4,\"45 cm²\"],[10.26,1.12,\"20 cm²\"]]}'></div>", answer: "8", topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "input", text: "In △ABC is ∠ACB = 90° en CD ⊥ AB. AD = x, DB = x + 7 en CD = 12. Bereken AB.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[25,0],\"D\":[9,0],\"C\":[9,12]},\"seg\":[[\"A\",\"D\",\"ln\",null,\"x\"],[\"D\",\"B\",\"ln\",null,\"x + 7\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,null],[\"C\",\"D\",\"ac\",null,\"12\"]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"D\":\"s\"}}'></div>", answer: "25", topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[1.5,2.598],\"D\":[1.5,0]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"C\",\"D\",\"ac\"]],\"ra\":[[\"B\",\"C\",\"A\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"C\":\"n\",\"D\":\"s\"}}'></div>In △ABC is ∠ACB = 90° en CD ⊥ AB. Bewys dat AC² = AD·AB.", answer: "proof", steps: [{"s":"∠A is gemeen aan △ACD en △ABC","r":"common"},{"s":"∠ADC = ∠ACB = 90°","r":"given"},{"s":"∠ACD = ∠B","r":"sumtri","d":[0,1]},{"s":"△ACD ||| △ABC","r":"equi","d":[0,1,2]},{"s":"AC/AB = AD/AC","r":"sim","d":[3]},{"s":"AC² = AD·AB","r":"above","d":[4]}], extra: ["AC/AB = CD/AD","AD = DB"], reasons: ["common","given","sumtri","equi","sim","prop","strline","above"], topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"pts\":{\"O\":[0,0],\"A\":[-2.819,1.026],\"B\":[2.598,-1.5],\"C\":[-2.298,-1.928],\"D\":[1.5,2.598],\"E\":[-0.663,0.021]},\"circ\":[[\"O\",3]],\"nolab\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"C\",\"D\"],[\"A\",\"C\",\"ac\"],[\"D\",\"B\",\"ac\"]],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"sw\",\"D\":\"ne\",\"E\":\"n\"},\"view\":[-3.9,-3.9,3.9,3.9],\"w\":200,\"h\":200}'></div>Die koorde AB en CD van 'n sirkel sny by E. Bewys dat AE·EB = CE·ED.", answer: "proof", steps: [{"s":"∠CAE = ∠BDE","r":"sameseg"},{"s":"∠ACE = ∠DBE","r":"sameseg"},{"s":"∠AEC = ∠DEB","r":"vertopp"},{"s":"△AEC ||| △DEB","r":"equi","d":[0,1,2]},{"s":"AE/DE = CE/BE","r":"sim","d":[3]},{"s":"AE·EB = CE·ED","r":"above","d":[4]}], extra: ["AE = EB","∠CAE = ∠ACE"], reasons: ["sameseg","vertopp","cyclic","centre","equi","sim","tanchord","above"], topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[1.5,2.598],\"D\":[1.5,0]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"C\",\"D\",\"ac\"]],\"ra\":[[\"B\",\"C\",\"A\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"C\":\"n\",\"D\":\"s\"}}'></div>In △ABC is ∠ACB = 90° en CD ⊥ AB. Gebruik gelykvormige driehoeke om Pythagoras te bewys: AB² = AC² + BC².", answer: "proof", steps: [{"s":"△ACD ||| △ABC","r":"equi"},{"s":"AC/AB = AD/AC, dus AC² = AD·AB","r":"sim","d":[0]},{"s":"△CBD ||| △ABC","r":"equi"},{"s":"BC/AB = BD/BC, dus BC² = BD·AB","r":"sim","d":[2]},{"s":"AC² + BC² = AB(AD + DB) = AB²","r":"above","d":[1,3]}], extra: ["△ACD ≡ △CBD","CD² = AC·BC"], reasons: ["equi","sim","common","sumtri","prop","congr","given","above"], topic: "Gelykvormigheid & bewyse van die Stelling van Pythagoras" }
      ]
    },
    {
      id: 802,
      chapter: 8,
      name: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke",
      fullName: "Nodige en voldoende voorwaardes vir veelhoeke om gelykvormig te wees, en skaalfaktor-vraagstukke",
      lesson: {
        heading: "Gelykvormige veelhoeke en skaalfaktor-vraagstukke",
        sub: "Hoofstuk 8 · Onderwerp 3",
        body: `
          <p>Hierdie les hersien presies <strong>wanneer twee veelhoeke</strong> (nie net driehoeke nie) gelykvormig genoem kan word.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Voorwaardes vir gelykvormige veelhoeke</div>
            <p>
              Twee veelhoeke is gelykvormig as en slegs as:<br>
              1. Hul ooreenstemmende hoeke gelyk is, EN<br>
              2. Hul ooreenstemmende sye eweredig is.<br><br>
              <strong>Albei voorwaardes is nodig</strong> vir veelhoeke met meer as 3 sye — anders as driehoeke, waar HH alleen (gelyke hoeke) reeds voldoende is omdat die hoeksom die sye afdwing om eweredig te wees.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Waarom driehoeke spesiaal is</div>
            <p>
              Vir driehoeke dwing gelyke hoeke (HH) outomaties eweredige sye af — dit is NIE waar vir vierhoeke en ander veelhoeke nie.<br>
              Voorbeeld: 'n vierkant en 'n nie-vierkantige reghoek het almal gelyke hoeke (90°) maar is nie gelykvormig nie tensy hul sye ook in dieselfde verhouding is.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Skaalfaktor</div>
            <p>
              Die <strong>skaalfaktor k</strong> is die verhouding van ooreenstemmende lengtes tussen gelykvormige figure.<br>
              Lengtes skaleer met k, oppervlaktes skaleer met k², volumes skaleer met k³.<br><br>
              Om ontbrekende lengtes te vind: vermenigvuldig die ooreenstemmende oorspronklike lengte met die skaalfaktor.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld</div>
            <p>Twee gelykvormige vyfhoeke het ooreenstemmende sye 6 cm en 15 cm.<br>
            Skaalfaktor k = 15/6 = 2.5<br>
            As die kleiner vyfhoek 'n omtrek van 40 cm en oppervlakte van 60 cm² het, het die groter een:<br>
            Omtrek = 40 × 2.5 = 100 cm<br>
            Oppervlakte = 60 × 2.5² = 60 × 6.25 = 375 cm²</p>
          </div>

          <div class="tip-box">
            <div class="tip-box-title">💡 Algemene fout</div>
            <p>
              Moenie die lineêre skaalfaktor direk op oppervlakte of volume toepas nie — kwadreer dit altyd vir oppervlakte, kubeer dit vir volume.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Werk terug na die skaalfaktor</div><div class="example-step"><span class="step-num">1</span><span>Twee gelykvormige figure se oppervlaktes is 18 cm² en 50 cm². k² = 50/18 = 25/9, dus is k = 5/3. ’n Sy van 6 cm word 6 × 5/3 = 10 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>Twee gelykvormige liggame se volumes is 8 cm³ en 125 cm³. k³ = 125/8, dus is k = 5/2. ’n Buite-oppervlakte van 24 cm² word 24 × (5/2)² = 150 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Oppervlaktes op ’n kaart met skaal 1 : 20 000</div><div class="example-step"><span class="step-num">1</span><span>1 cm op die kaart is 20 000 cm = 200 m = 0,2 km.</span></div><div class="example-step"><span class="step-num">2</span><span>1 cm² op die kaart is 0,2 × 0,2 = 0,04 km².</span></div><div class="example-step"><span class="step-num">3</span><span>15 cm² op die kaart is 15 × 0,04 = 0,6 km².</span></div></div>
          <div class="def-box">
            <div class="def-box-title">📖 Onthou: hoeke op ewewydige lyne</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:16px 18px;margin:12px 0 4px;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: verwisselende hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: verwisselende hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: ooreenkomstige hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: ooreenkomstige hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: mede-binnehoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: mede-binnehoeke</strong><br>Tel op tot 180°</p></div>
            </div>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Parallelle lyne maak gelykvormige driehoeke: AB ∥ CD, en AD en BC kruis by O. AB = 6, CD = 9 en AO = 4. Bepaal OD</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":200,"pad":32,"pts":{"A":[1.5,8],"B":[7.5,8],"O":[5,4.8],"C":[1.25,0],"D":[10.25,0]},"poly":[],"seg":[["A","B","ln",null,"6"],["C","D","ln",null,"9"],["A","O","ac",null,"4"],["O","D","ac",null,"?"],["B","C"]],"par":[["A","B"],["C","D"]],"lab":{"A":"nw","B":"ne","C":"sw","D":"se","O":"e"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠A = ∠D en ∠B = ∠C (verwisselende hoeke, AB ∥ CD).</span></div><div class="example-step"><span class="step-num">2</span><span>Dus is △AOB ||| △DOC (∠∠∠).</span></div><div class="example-step"><span class="step-num">3</span><span>AO/DO = AB/DC, dus is 4/OD = 6/9 en OD = 6.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Skaalfaktor-Verkenner</div>
            <p style="margin-bottom:8px;color:rgba(221,225,240,0.70);font-size:13px;">Voer twee ooreenstemmende sye van gelykvormige veelhoeke in, plus 'n bekende omtrek/oppervlakte/volume — skaleer die res.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Sy (klein)</div><input id="g12c8t3s1" type="number" value="6" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Sy (groot)</div><input id="g12c8t3s2" type="number" value="15" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Omtrek (klein)</div><input id="g12c8t3p1" type="number" value="40" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Oppervlakte (klein)</div><input id="g12c8t3a1" type="number" value="60" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g12c8t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Skaleer op</button>
            </div>
            <div id="g12c8t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){const v=parseFloat(document.getElementById(id).value);return isNaN(v)?null:v;}
              function f4(n){return parseFloat(n.toFixed(4));}
              function calc(){
                const s1=gv('g12c8t3s1'),s2=gv('g12c8t3s2'),p1=gv('g12c8t3p1'),a1=gv('g12c8t3a1');
                const out=document.getElementById('g12c8t3Out');
                if(!s1||!s2||s1<=0||s2<=0){out.innerHTML='<span style="color:#fca5a5;">Voer albei positiewe ooreenstemmende sye in.</span>';return;}
                const k=s2/s1;
                let html='<span style="color:rgba(221,225,240,0.62);">Skaalfaktor k = '+s2+'/'+s1+' = '+f4(k)+'</span><br>';
                if(p1) html+='<span style="color:#6ee7b7;">Omtrek (groot) = '+p1+' × '+f4(k)+' = '+f4(p1*k)+'</span><br>';
                if(a1) html+='<span style="color:#fcd34d;">Oppervlakte (groot) = '+a1+' × '+f4(k)+'² = '+f4(a1*k*k)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">(Volume, indien van toepassing, sou skaleer met k³ = '+f4(k*k*k)+')</span>';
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
        { type: "mc", text: "Vir 'n driehoek, watter voorwaarde alleen is voldoende om gelykvormigheid te bewys?", options: ["Eweredige sye slegs", "Gelyke hoeke (HH) slegs", "Gelyke hoeke OF eweredige sye — enige een alleen is voldoende", "Geeneen is ooit voldoende nie"], answer: 2, topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "mc", text: "'n Vierkant en 'n nie-vierkantige reghoek het albei alle hoeke gelyk aan 90°. Is hulle noodwendig gelykvormig?", options: ["Ja, altyd", "Nee — sye moet ook eweredig wees", "Ja, as omtrekke gelyk is", "Slegs as hulle kongruent is"], answer: 1, topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "input", text: "Twee gelykvormige sesse hoeke het ooreenstemmende sye 4 cm en 10 cm. Bepaal die skaalfaktor (groot ÷ klein).", answer: "2.5", altAnswers: ["2,5", "5/2"], topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "mc", text: "Gelykvormige figure het skaalfaktor 3. As die kleiner een oppervlakte 12 cm² het, het die groter een oppervlakte:", options: ["36 cm²", "108 cm²", "15 cm²", "324 cm²"], answer: 1, topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "mc", text: "Vir veelhoeke met meer as 3 sye, watter stelling is WAAR?", options: ["Gelyke hoeke alleen waarborg gelykvormigheid", "Eweredige sye alleen waarborg gelykvormigheid", "Beide gelyke hoeke ÉN eweredige sye word benodig", "Geen voorwaarde word ooit vereis nie"], answer: 2, topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "input", text: "Twee gelykvormige trapesiums het oppervlaktes 32 cm² en 200 cm². As die korter parallelle sy van die kleiner trapesium 5 cm is, bepaal die ooreenstemmende sy van die groter trapesium.", answer: "12.5", altAnswers: ["12,5"], topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "input", text: "Twee gelykvormige silinders (gelykvormige voorwerpe) het volumes 27 cm³ en 216 cm³. As die oppervlak van die kleiner silinder 54 cm² is, bepaal die oppervlak van die groter silinder.", answer: "216", topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "input", text: "In △ABC is ∠ACB = 90° en CD ⊥ AB, met AD = 4 en DB = 16.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":170,\"pts\":{\"A\":[0,0],\"B\":[20,0],\"D\":[4,0],\"C\":[4,8]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"C\",\"D\",\"ac\"],[\"A\",\"D\",null,null,\"4\"],[\"D\",\"B\",null,null,\"16\"]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"C\":\"n\",\"D\":\"s\"}}'></div>Bereken die oppervlakte van △ABC.", answer: "80", topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "input", text: "'n Kaart het 'n skaal van 1 : 50 000. 'n Plaas beslaan 12 cm² op die kaart. Wat is die werklike oppervlakte van die plaas in km²?", answer: "3", topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[4.5,3],\"D\":[1.5,3],\"O\":[3,2]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"ac\"]],\"par\":[[\"A\",\"B\",1],[\"D\",\"C\",1]],\"lab\":{\"O\":\"s\"}}'></div>ABCD is 'n trapesium met AB ∥ DC. Die hoeklyne sny by O. Bewys dat AO·OD = BO·OC.", answer: "proof", steps: [{"s":"∠OAB = ∠OCD","r":"alt"},{"s":"∠OBA = ∠ODC","r":"alt"},{"s":"∠AOB = ∠COD","r":"vertopp"},{"s":"△AOB ||| △COD","r":"equi","d":[0,1,2]},{"s":"AO/OC = BO/OD","r":"sim","d":[3]},{"s":"AO·OD = BO·OC","r":"above","d":[4]}], extra: ["AO = OC","AO/OC = AD/BC"], reasons: ["alt","corr","vertopp","equi","sim","prop","given","above"], topic: "Gelykvormige veelhoeke & skaalfaktor-vraagstukke" }
      ]
    },
    {
      id: 803,
      chapter: 8,
      name: "Eksamineerbare gelykvormigheidsbewyse",
      fullName: "Bewys van die eweredigheidstelling, die gelykhoekige-driehoekestelling en Pythagoras",
      lesson: {
        heading: "Eksamineerbare gelykvormigheidsbewyse",
        sub: "Hoofstuk 8 · Onderwerp 4",
        body: `
          <p>Drie Graad 12-stellings kan as bewyse gevra word: die <strong>eweredigheidstelling</strong>, die <strong>gelykhoekige-driehoekestelling</strong> en <strong>Pythagoras met gelykvormige driehoeke</strong>. Elkeen is ongeveer 6 punte werd.</p><div class="example-box"><div class="example-box-title">✏️ Stelling 1: ’n lyn parallel aan een sy van ’n driehoek verdeel die ander twee sye eweredig</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":150,"pts":{"A":[2,3],"B":[0,0],"C":[6,0],"D":[1.2,1.8],"E":[3.6,1.8]},"seg":[["A","B"],["B","C"],["C","A"],["D","E"],["B","E","dash"],["C","D","dash"]],"par":[["D","E",1],["B","C",1]],"lab":{"A":"n","B":"sw","C":"se","D":"w","E":"e"}}'></div><p><strong>Gegee:</strong> △ABC met D op AB en E op AC, DE ∥ BC.<br><strong>TB:</strong> AD/DB = AE/EC<br><strong>Konstruksie:</strong> Verbind BE en CD. Trek hoogtes h vanaf E op AB en k vanaf D op AC.</p><div class="example-step"><span class="step-num">1</span><span>Opp △ADE / opp △BDE = (½·AD·h)/(½·DB·h) = AD/DB <em>[dieselfde hoogte]</em></span></div><div class="example-step"><span class="step-num">2</span><span>Opp △ADE / opp △CED = (½·AE·k)/(½·EC·k) = AE/EC <em>[dieselfde hoogte]</em></span></div><div class="example-step"><span class="step-num">3</span><span>Opp △BDE = opp △CED <em>[dieselfde basis DE, tussen ∥ lyne]</em></span></div><div class="example-step"><span class="step-num">4</span><span>AD/DB = AE/EC <em>[uit bostaande]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Stelling 2: gelykhoekige driehoeke is gelykvormig</div><div class="mf-fig" data-fig='{"t":"geo","w":300,"h":140,"pts":{"A":[0,2.4],"B":[-1.2,0],"C":[2.4,0],"G":[-0.8,0.8],"H":[1.6,0.8],"D":[5,1.6],"E":[4.2,0],"F":[6.6,0]},"seg":[["A","B"],["B","C"],["C","A"],["G","H","dash"],["D","E"],["E","F"],["F","D"]],"lab":{"A":"n","B":"sw","C":"se","G":"w","H":"e","D":"n","E":"sw","F":"se"}}'></div><p><strong>Gegee:</strong> △ABC en △DEF met ∠A = ∠D, ∠B = ∠E, ∠C = ∠F.<br><strong>TB:</strong> DE/AB = DF/AC<br><strong>Konstruksie:</strong> Merk G op AB en H op AC sodat AG = DE en AH = DF. Verbind GH.</p><div class="example-step"><span class="step-num">1</span><span>△AGH ≡ △DEF <em>[SHS]</em></span></div><div class="example-step"><span class="step-num">2</span><span>∠AGH = ∠E = ∠B <em>[≡ △e; gegee]</em></span></div><div class="example-step"><span class="step-num">3</span><span>GH ∥ BC <em>[ooreenk ∠e gelyk]</em></span></div><div class="example-step"><span class="step-num">4</span><span>AG/AB = AH/AC <em>[lyn ∥ een sy van △]</em></span></div><div class="example-step"><span class="step-num">5</span><span>DE/AB = DF/AC <em>[AG = DE, AH = DF]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Stelling 3: Pythagoras, bewys met gelykvormige driehoeke</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":150,"pts":{"A":[0,0],"B":[6,0],"C":[1.5,2.598],"D":[1.5,0]},"seg":[["A","B"],["B","C"],["C","A"],["C","D","ac"]],"ra":[["B","C","A"],["C","D","B"]],"lab":{"C":"n","D":"s"}}'></div><p><strong>Gegee:</strong> △ABC met ∠ACB = 90° en CD ⊥ AB.<br><strong>TB:</strong> AB² = AC² + BC²</p><div class="example-step"><span class="step-num">1</span><span>△ACD ||| △ABC (∠A gemeen, ∠ADC = ∠ACB = 90°) <em>[∠∠∠]</em></span></div><div class="example-step"><span class="step-num">2</span><span>AC/AB = AD/AC, dus AC² = AD·AB <em>[sye van ||| △e in verh]</em></span></div><div class="example-step"><span class="step-num">3</span><span>△CBD ||| △ABC, dus BC² = DB·AB <em>[dieselfde redes]</em></span></div><div class="example-step"><span class="step-num">4</span><span>AC² + BC² = AB(AD + DB) = AB·AB = AB² <em>[uit bostaande]</em></span></div></div><div class="tip-box"><span class="tip-icon">💡</span><span>In die oppervlakbewys is die sleutelstap dat △BDE en △CED dieselfde basis DE het en tussen dieselfde parallelle lyne lê, dus is hul oppervlaktes gelyk.</span></div>
        `
      },
      questions: [
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":150,\"pts\":{\"A\":[2,3],\"B\":[0,0],\"C\":[6,0],\"D\":[1.2,1.8],\"E\":[3.6,1.8]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"D\",\"E\"],[\"B\",\"E\",\"dash\"],[\"C\",\"D\",\"dash\"]],\"par\":[[\"D\",\"E\",1],[\"B\",\"C\",1]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>In △ABC is DE ∥ BC. BE en CD is verbind. Bewys dat AD/DB = AE/EC.", "answer": "proof", "steps": [{"s": "opp △ADE / opp △BDE = AD/DB", "r": "sameh"}, {"s": "opp △ADE / opp △CED = AE/EC", "r": "sameh"}, {"s": "opp △BDE = opp △CED", "r": "samebase"}, {"s": "AD/DB = AE/EC", "r": "above", "d": [0, 1, 2]}], "extra": ["AD = DB", "opp △ADE = opp △BDE"], "reasons": ["sameh", "samebase", "prop", "sim", "given", "above"], "topic": "Eksamineerbare gelykvormigheidsbewyse"},
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":140,\"pts\":{\"A\":[0,2.4],\"B\":[-1.2,0],\"C\":[2.4,0],\"G\":[-0.8,0.8],\"H\":[1.6,0.8],\"D\":[5,1.6],\"E\":[4.2,0],\"F\":[6.6,0]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"],[\"G\",\"H\",\"dash\"],[\"D\",\"E\"],[\"E\",\"F\"],[\"F\",\"D\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"G\":\"w\",\"H\":\"e\",\"D\":\"n\",\"E\":\"sw\",\"F\":\"se\"}}'></div>In △ABC en △DEF is ∠A = ∠D, ∠B = ∠E en ∠C = ∠F. G en H lê op AB en AC met AG = DE en AH = DF. Bewys dat DE/AB = DF/AC.", "answer": "proof", "steps": [{"s": "△AGH ≡ △DEF", "r": "SAS"}, {"s": "∠AGH = ∠E", "r": "congr", "d": [0]}, {"s": "∠AGH = ∠B", "r": "above", "d": [1]}, {"s": "GH ∥ BC", "r": "corrconv", "d": [2]}, {"s": "AG/AB = AH/AC", "r": "prop", "d": [3]}, {"s": "DE/AB = DF/AC", "r": "above", "d": [4]}], "extra": ["GH = BC", "△AGH ≡ △ABC"], "reasons": ["SAS", "congr", "corrconv", "alt", "prop", "sim", "above"], "topic": "Eksamineerbare gelykvormigheidsbewyse"},
        {"type": "mc", "text": "Die bewys van die eweredigheidstelling gebruik:", "options": ["Oppervlaktes van driehoeke met dieselfde hoogte", "Net kongruente driehoeke", "Die stelling van Pythagoras", "Sirkelstellings"], "answer": 0, "topic": "Eksamineerbare gelykvormigheidsbewyse"},
        {"type": "mc", "text": "Waarom is opp △BDE = opp △CED in die eweredigheidsbewys?<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.7,3],\"E\":[6.2,3]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,null],[\"D\",\"B\",\"ln\",null,null],[\"A\",\"E\",\"ln\",null,null],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null],[\"B\",\"E\",\"or\"],[\"C\",\"D\",\"or\"]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", "options": ["Dieselfde basis DE en tussen dieselfde parallelle lyne", "Hulle is kongruent", "D en E is middelpunte", "Hulle is gelykvormig"], "answer": 0, "topic": "Eksamineerbare gelykvormigheidsbewyse"},
        {"type": "mc", "text": "In die gelykhoekige-driehoekebewys is GH ∥ BC omdat:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"G\":[1.36,2.4],\"H\":[6.76,2.4]},\"poly\":[[\"A\",\"G\",\"H\",\"fl\"]],\"seg\":[[\"A\",\"G\",\"ln\",null,null],[\"G\",\"B\",\"ln\",null,null],[\"A\",\"H\",\"ln\",null,null],[\"H\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"G\",\"H\",\"ac\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"G\":\"w\",\"H\":\"e\"}}'></div>", "options": ["Ooreenkomstige hoeke gelyk is", "GH = BC", "G en H middelpunte is", "Verwisselende hoeke supplementêr is"], "answer": 0, "topic": "Eksamineerbare gelykvormigheidsbewyse"},
        {"type": "input", "text": "In △ABC is ∠ACB = 90° en CD ⊥ AB met AD = 2 en DB = 8. Bepaal AC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":180,\"pad\":30,\"pts\":{\"A\":[0,0],\"B\":[10,0],\"D\":[2,0],\"C\":[2,4]},\"seg\":[[\"A\",\"D\",\"ln\",null,\"2\"],[\"D\",\"B\",\"ln\",null,\"8\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"A\",\"ln\",null,\"?\"],[\"C\",\"D\",\"ac\",null,null]],\"ra\":[[\"A\",\"C\",\"B\"],[\"C\",\"D\",\"B\"]],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"D\":\"s\"}}'></div>", "answer": "2√5", "altAnswers": ["2sqrt5", "2sqrt(5)", "√20", "4.47", "4,47"], "topic": "Eksamineerbare gelykvormigheidsbewyse"}
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 8 Werkboek — Euklidiese Meetkunde",
    questions: [
      { number: 1, text: "In △ABC is D op AB en E op AC sodat DE ∥ BC. AD = 2x − 3, DB = x + 1, AE = 3x − 2, EC = 2x + 2.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.7,3],\"E\":[6.2,3]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"2x − 3\"],[\"D\",\"B\",\"ln\",null,\"x + 1\"],[\"A\",\"E\",\"ln\",null,\"3x − 2\"],[\"E\",\"C\",\"ln\",null,\"2x + 2\"],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", parts: [
        { label: "a", text: "Gebruik die ET om 'n vergelyking te skryf.", marks: 2 },
        { label: "b", text: "Los op vir x.", marks: 3 },
        { label: "c", text: "Bepaal AD en DB.", marks: 2 }
      ]},
      { number: 2, text: "Bewys die volgende: In △ABC is D op AB en E op AC met AD/DB = AE/EC. Bewys DE ∥ BC. (Bewys die omgekeerde van die ET)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.87,3.3],\"E\":[5.92,3.3]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,null],[\"D\",\"B\",\"ln\",null,null],[\"A\",\"E\",\"ln\",null,null],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\"}}'></div>", parts: [
        { label: "a", text: "Gee die gegewe en wat bewys moet word.", marks: 2 },
        { label: "b", text: "Skryf die bewys met behulp van konstruksie (teken DE' ∥ BC en toon E' = E).", marks: 6 }
      ]},
      { number: 3, text: "In die figuur is ∠BAC = 90° en AD ⊥ BC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":180,\"pad\":30,\"pts\":{\"B\":[0,0],\"C\":[8,0],\"D\":[2.4,0],\"A\":[2.4,3.666]},\"seg\":[[\"B\",\"C\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"A\",\"D\",\"ac\"]],\"ra\":[[\"B\",\"A\",\"C\"],[\"A\",\"D\",\"C\"]],\"lab\":{\"B\":\"sw\",\"C\":\"se\",\"A\":\"n\",\"D\":\"s\"}}'></div>", parts: [
        { label: "a", text: "Bewys △ABD ||| △CAD.", marks: 4 },
        { label: "b", text: "Bewys dus dat AB² = BD · BC.", marks: 3 },
        { label: "c", text: "As BD = 2 en DC = 6, bepaal AB en AC.", marks: 4 }
      ]},
      { number: 4, text: "<strong>Eksamenstyl-vraag</strong> — In △ABC lê D op AB en E op AC met DE ∥ BC. AD = 6, DB = 4, AE = 9 en BC = 15. F lê op BC met DF ∥ AC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":200,\"pad\":34,\"pts\":{\"A\":[3.4,6],\"B\":[0,0],\"C\":[9,0],\"D\":[1.36,2.4],\"E\":[6.76,2.4],\"F\":[3.6,0]},\"poly\":[[\"A\",\"D\",\"E\",\"fl\"]],\"seg\":[[\"A\",\"D\",\"ln\",null,\"6\"],[\"D\",\"B\",\"ln\",null,\"4\"],[\"A\",\"E\",\"ln\",null,\"9\"],[\"E\",\"C\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"D\",\"E\",\"ac\",null,null],[\"D\",\"F\",\"ac\"]],\"par\":[[\"D\",\"E\"],[\"B\",\"C\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"w\",\"E\":\"e\",\"F\":\"s\"}}'></div>", parts: [
        { label: "a", text: "Bereken EC, met ’n rede.", marks: 3 },
        { label: "b", text: "Bewys dat △ADE ||| △ABC.", marks: 3 },
        { label: "c", text: "Bereken dus DE.", marks: 2 },
        { label: "d", text: "Bereken BF : FC, met ’n rede.", marks: 3 },
        { label: "e", text: "Bereken BF.", marks: 2 }
      ]}
    ],
    answers: {
      1: { a: "(2x−3)/(x+1)=(3x−2)/(2x+2)", b: "(2x−3)(2x+2)=(3x−2)(x+1)→4x²−2x−6=3x²+x−2→x²−3x−4=0→(x−4)(x+1)=0→x=4", c: "AD=5, DB=5" },
      2: { a: "Gegee: AD/DB=AE/EC; TB: DE∥BC", b: "Teken DE'∥BC; volgens ET: AD/DB=AE'/E'C; maar AD/DB=AE/EC(gegewe)→AE'/E'C=AE/EC→E'=E→DE∥BC ✓" },
      3: { a: "In △ABD en △CAD: ∠ADB=∠ADC=90°; ∠ABD=∠CAD(hoeke van△BAC som: ∠B=90°−∠BAD=∠CAD); ∴△ABD|||△CAD(HH)", b: "In △ABD en △CBA: ∠B is gemeen en ∠ADB=∠CAB=90°, dus △ABD|||△CBA (HH) → AB/CB=BD/AB → AB²=BD·BC", c: "BC=8; AB²=2×8=16→AB=4; AC²=6×8=48→AC=4√3" },
      4: { a: "AD/DB = AE/EC (lyn ∥ een sy van △) → 6/4 = 9/EC → EC = 6", b: "∠A is gemeen; ∠ADE = ∠ABC (ooreenk ∠e, DE ∥ BC); ∠AED = ∠ACB (ooreenk ∠e); dus △ADE ||| △ABC (∠∠∠)", c: "DE/BC = AD/AB → DE/15 = 6/10 → DE = 9", d: "BF/FC = BD/DA (lyn ∥ een sy van △, DF ∥ AC) = 4/6 = 2 : 3", e: "BF = 2/5 × 15 = 6" }
    }
  }
});
