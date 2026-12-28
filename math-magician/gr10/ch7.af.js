// Math Magician — Grade 10, Hoofstuk 7 data (Afrikaans)
// Euklidiese meetkunde Deel 1

MathMagician.registerChapter(7, {
  topics: [
    {
      id: 700,
      chapter: 7,
      name: "Driehoeke",
      fullName: "Driehoek-eienskappe, kongruensie, en gelykvormigheid",
      lesson: {
        heading: "Driehoeke — eienskappe, kongruensie, en gelykvormigheid",
        sub: "Hoofstuk 7 · Onderwerp 1",
        body: `
          <p>In Graad 10 beweeg Euklidiese Meetkunde van waarneming na <strong>bewys deur stellings</strong>.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Driehoek-hoeksom & buitehoek</div>
            <p>
              Die som van binnehoeke van 'n driehoek = 180°.<br>
              'n Buitehoek = som van die twee nie-aangrensende binnehoeke.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Kongruente driehoeke (≡)</div>
            <p>Twee driehoeke is kongruent as ooreenstemmende sye en hoeke gelyk is. Voorwaardes:<br>
            <strong>SSS</strong> — drie sye<br>
            <strong>SHS</strong> — twee sye en ingeslote hoek<br>
            <strong>HHS</strong> — twee hoeke en ooreenstemmende sy<br>
            <strong>RSS</strong> — regte hoek, skuinssy, sy</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Gelykvormige driehoeke (|||)</div>
            <p>Twee driehoeke is gelykvormig as:<br>
            • Ooreenstemmende hoeke gelyk is (HH of HHH), OF<br>
            • Ooreenstemmende sye eweredig is (SSS-eweredigheid)<br><br>
            As △ABC ||| △DEF met verhouding k, dan is ooreenstemmende sye in verhouding k en oppervlaktes in verhouding k².</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":240,"h":200,"pts":{"P":[2,4],"Q":[0,0],"R":[5,0],"S":[1,2],"T":[3.5,2]},"poly":[["P","Q","R","fl"]],"seg":[["P","Q"],["Q","R"],["R","P"],["S","T","ac"]],"ang":[["P","Q","R","","gn",16],["P","S","T","","gn",14]],"lab":{"S":"w","T":"e"},"cap":"∠P is gemeen en ∠PQR = ∠PST, so △PQR ||| △PST (HH)"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Bewys gelykvormigheid</div>
            <p>In △PQR en △PST is ∠P gemeenskaplik en ∠PQR = ∠PST. Bewys △PQR ||| △PST.<br><br>
            In △PQR en △PST:<br>
            ∠P = ∠P (gemeenskaplik)<br>
            ∠PQR = ∠PST (gegee)<br>
            ∴ △PQR ||| △PST (HH)</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Sye en oppervlaktes van gelykvormige driehoeke: △ABC ||| △DEF</div><div class="example-step"><span class="step-num">1</span><span>Die volgorde van die letters wys watter sye ooreenstem: AB/DE = BC/EF = AC/DF.</span></div><div class="example-step"><span class="step-num">2</span><span>AB = 4, DE = 10 en AC = 6. 4/10 = 6/DF, dus DF = 15.</span></div><div class="example-step"><span class="step-num">3</span><span>As die oppervlaktes in die verhouding 16 : 49 is, neem die vierkantswortel vir die sye: 4 : 7. As BC = 20, dan is EF = 20 × 7/4 = 35.</span></div><div class="example-step"><span class="step-num">4</span><span>As D op AB lê, vergelyk AD met die hele sy AB, nie met DB nie.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>In ’n gelykbenige driehoek is die hoeke teenoor die gelyke sye gelyk. As die hoek tussen die gelyke sye 40° is, is die ander twee (180° − 40°)/2 = 70° elk.</span></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Twee hoeke op ’n reguit lyn tel op tot 180°. As hulle ook gelyk is, is elkeen 90°.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Driehoek-hoekberekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Voer enige twee hoeke in — vind die derde. Of voer 'n buitehoek en een nie-aangrensende binnehoek in.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Modus</div>
                <select id="g10c7mode"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="interior">Binnehoeke</option>
                  <option value="exterior">Buitehoek</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;" id="g10c7l1">∠A</div>
                <input id="g10c7a1" type="number" value="52" min="0" max="180"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;" id="g10c7l2">∠B</div>
                <input id="g10c7a2" type="number" value="73" min="0" max="180"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c7Btn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Bereken
              </button>
            </div>
            <div id="g10c7Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function updateLabels(){
                const m=document.getElementById('g10c7mode').value;
                document.getElementById('g10c7l1').textContent=m==='interior'?'∠A':"Buite-hoek";
                document.getElementById('g10c7l2').textContent=m==='interior'?'∠B':"Nie-aangr. ∠";
              }
              function calc(){
                const m=document.getElementById('g10c7mode').value;
                const a=parseFloat(document.getElementById('g10c7a1').value);
                const b=parseFloat(document.getElementById('g10c7a2').value);
                const out=document.getElementById('g10c7Out');
                if(isNaN(a)||isNaN(b)||a<=0||b<=0){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe hoekwaardes in.</span>';return;}
                if(m==='interior'){
                  const c=180-a-b;
                  if(c<=0){out.innerHTML='<span style="color:#fca5a5;">Ongeldig: hoeke moet op 180° optel.</span>';return;}
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">∠A + ∠B + ∠C = 180°</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);">'+a+'° + '+b+'° + ∠C = 180°</span><br>'
                    +'<span style="color:#6ee7b7;">∠C = '+c+'°</span>';
                } else {
                  if(b>=a){out.innerHTML='<span style="color:#fca5a5;">Nie-aangrensende binnehoek moet kleiner wees as die buitehoek.</span>';return;}
                  const other=a-b;
                  const third=180-other-b;
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Buite-hoek = som van twee nie-aangrensende binnehoeke</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);">'+a+'° = '+b+'° + 2de nie-aangrensende hoek</span><br>'
                    +'<span style="color:#6ee7b7;">2de nie-aangrensende hoek = '+other+'°</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);">3de binnehoek (aangrensend aan die buitehoek, vorm ’n reguitlynpaar) = 180° − '+a+'° = </span><span style="color:#fcd34d;">'+third+'°</span>';
                }
              }
              document.getElementById('g10c7mode').addEventListener('change',()=>{updateLabels();});
              document.getElementById('g10c7Btn').addEventListener('click',calc);
              ['g10c7a1','g10c7a2'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();}));
              updateLabels();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>'n Buitehoek is 'n kortpad — dit is direk gelyk aan die som van die twee ver binnehoeke, sonder dat jy eers al drie binnehoeke hoef te vind.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: In △ABC is AB = AC en AD halveer ∠BAC, met D op BC. Bewys dat BD = DC</div><div class="example-step"><span class="step-num">1</span><span>In △ABD en △ACD: AB = AC (gegee).</span></div><div class="example-step"><span class="step-num">2</span><span>∠BAD = ∠CAD (AD halveer ∠A).</span></div><div class="example-step"><span class="step-num">3</span><span>AD = AD (gemeen).</span></div><div class="example-step"><span class="step-num">4</span><span>△ABD ≡ △ACD (SHS), dus BD = DC (≡ △e).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> HHH is nie ’n kongruensievoorwaarde nie — gelyke hoeke wys net dat die driehoeke dieselfde vorm het, nie dieselfde grootte nie.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "'n Buitehoek van 'n driehoek is 110°. Een nie-aangrensende binnehoek is 45°. Vind die ander nie-aangrensende binnehoek.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":180,\"pts\":{\"A\":[1.6,3.6],\"B\":[0,0],\"C\":[4.4,0],\"D\":[6.6,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"D\"]],\"ang\":[[\"A\",\"C\",\"D\",\"110°\",\"gn\",18],[\"C\",\"B\",\"A\",\"45°\",\"or\",22]],\"nolab\":[\"A\",\"B\",\"C\",\"D\"]}'></div>",
          options: ["65°", "70°", "55°", "45°"],
          answer: 0,
          topic: "Driehoeke"
        },
        {
          type: "mc",
          text: "Watter stel voorwaardes bewys twee driehoeke kongruent?",
          options: ["HHH", "SSH", "SHS", "SHH"],
          answer: 2,
          topic: "Driehoeke"
        },
        {
          type: "mc",
          text: "Twee gelykvormige driehoeke het sye in verhouding 2:3. Die verhouding van hul oppervlaktes is:",
          options: ["2:3", "4:9", "8:27", "1:1"],
          answer: 1,
          topic: "Driehoeke"
        },
        {
          type: "input",
          text: "In △ABC ||| △DEF, AB = 6, DE = 9, en BC = 8. Vind EF.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":320,\"h\":170,\"pts\":{\"A\":[1.2,3.2],\"B\":[0,0],\"C\":[4,0],\"D\":[8,4.8],\"E\":[6.2,0],\"F\":[12.2,0]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"],[\"D\",\"E\",\"F\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"6\"],[\"B\",\"C\",\"ln\",null,\"8\"],[\"C\",\"A\"],[\"D\",\"E\",\"ln\",null,\"9\"],[\"E\",\"F\",\"ln\",null,\"?\"],[\"F\",\"D\"]],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"n\",\"E\":\"sw\",\"F\":\"se\"}}'></div>",
          answer: "12",
          topic: "Driehoeke"
        },
        {
          type: "mc",
          text: "In 'n gelykbenige driehoek met twee gelyke hoeke van 52°, is die derde hoek:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":180,\"pts\":{\"A\":[3,3.84],\"B\":[0,0],\"C\":[6,0]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"A\"]],\"tick\":[[\"A\",\"B\"],[\"A\",\"C\"]],\"ang\":[[\"C\",\"B\",\"A\",\"52°\",\"gn\",18],[\"A\",\"C\",\"B\",\"52°\",\"gn\",18]],\"nolab\":[\"A\",\"B\",\"C\"]}'></div>",
          options: ["76°", "128°", "52°", "104°"],
          answer: 0,
          topic: "Driehoeke"
        },
        {
          type: "input",
          text: "△ABC ||| △DEF en die verhouding van hul oppervlaktes is 9:25 (Oppervlakte ABC : Oppervlakte DEF). As BC = 12, vind EF.",
          answer: "20",
          topic: "Driehoeke"
        },
        {
          type: "input",
          text: "In gelykbenige △ABC met AB = AC, is die buitehoek by C 130°. Vind die grootte van ∠A.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":190,\"pts\":{\"A\":[3,3.58],\"B\":[0,0],\"C\":[6,0],\"D\":[8.4,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"D\"]],\"tick\":[[\"A\",\"B\"],[\"A\",\"C\"]],\"ang\":[[\"D\",\"C\",\"A\",\"130°\",\"gn\",18]],\"nolab\":[\"D\"],\"lab\":{\"A\":\"n\",\"B\":\"sw\",\"C\":\"s\"}}'></div>",
          answer: "80",
          altAnswers: ["80°"],
          topic: "Driehoeke"
        },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":170,\"pts\":{\"A\":[3,4],\"B\":[0,0],\"C\":[6,0],\"D\":[3,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"C\"],[\"A\",\"D\",\"ac\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"C\",1],[\"B\",\"D\",2],[\"D\",\"C\",2]],\"lab\":{\"A\":\"n\",\"D\":\"s\"}}'></div>In △ABC is AB = AC en D is die middelpunt van BC. Bewys dat AD ⊥ BC.", answer: "proof", steps: [{"s":"AB = AC","r":"given"},{"s":"BD = DC","r":"given"},{"s":"AD = AD","r":"common"},{"s":"△ABD ≡ △ACD","r":"SSS","d":[0,1,2]},{"s":"∠ADB = ∠ADC","r":"congr","d":[3]},{"s":"∠ADB + ∠ADC = 180°","r":"strline"},{"s":"∠ADB = 90°, dus AD ⊥ BC","r":"above","d":[4,5]}], extra: ["∠B = ∠BAD","AD = BD"], reasons: ["given","common","SSS","SAS","RHS","congr","strline","isos","above"], topic: "Driehoeke" }
      ]
    },
    {
      id: 701,
      chapter: 7,
      name: "Vierhoeke & middellynstelling",
      fullName: "Vierhoek-eienskappe en die middellynstelling",
      lesson: {
        heading: "Vierhoeke en die middellynstelling",
        sub: "Hoofstuk 7 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Vierhoek-eienskappe</div>
            <p>
              <strong>Parallelogram:</strong> Opponerende sye ∥ en gelyk; opponerende hoeke gelyk; diagonale halveer mekaar.<br>
              <strong>Reghoek:</strong> Al die eienskappe van 'n parallelogram + alle hoeke 90°; diagonale gelyk.<br>
              <strong>Ruit:</strong> Al die eienskappe van 'n parallelogram + alle sye gelyk; diagonale halveer mekaar by 90° en halveer die hoeke.<br>
              <strong>Vierkant:</strong> Al die eienskappe van reghoek + ruit.<br>
              <strong>Trapesium:</strong> Een paar ewewydige sye.
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","w":150,"h":110,"pts":{"A":[0,0],"B":[4,0],"C":[5.2,2.4],"D":[1.2,2.4]},"nolab":["A","B","C","D"],"poly":[["A","B","C","D","fl"]],"par":[["A","B",1],["D","C",1],["A","D",2],["B","C",2]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"cap":"parallelogram"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":150,"h":110,"pts":{"A":[0,0],"B":[4,0],"C":[4,2.4],"D":[0,2.4]},"nolab":["A","B","C","D"],"poly":[["A","B","C","D","fl"]],"ra":[["D","A","B"],["A","B","C"],["B","C","D"],["C","D","A"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","mu dash"],["B","D","mu dash"]],"cap":"reghoek"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":150,"h":110,"pts":{"A":[0,0],"B":[3,0],"C":[4.8,2.4],"D":[1.8,2.4]},"nolab":["A","B","C","D"],"poly":[["A","B","C","D","fl"]],"tick":[["A","B",1],["B","C",1],["C","D",1],["D","A",1]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","mu dash"],["B","D","mu dash"]],"cap":"ruit"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":120,"h":110,"pts":{"A":[0,0],"B":[2.4,0],"C":[2.4,2.4],"D":[0,2.4]},"nolab":["A","B","C","D"],"poly":[["A","B","C","D","fl"]],"tick":[["A","B",1],["B","C",1],["C","D",1],["D","A",1]],"ra":[["D","A","B"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"cap":"vierkant"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">📖 Onthou: hoeke op ewewydige lyne</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:16px 18px;margin:12px 0 4px;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: verwisselende hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: verwisselende hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: ooreenkomstige hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: ooreenkomstige hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: ko-binnehoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: ko-binnehoeke</strong><br>Tel op tot 180°</p></div>
            </div>
          </div>
          <div class="def-box">
            <div class="def-box-title">📖 Middellynstelling</div>
            <p>
              Die lynstuk wat die middelpunte van twee sye van 'n driehoek verbind, is:<br>
              (1) <strong>ewewydig aan die derde sy</strong>, en<br>
              (2) <strong>gelyk aan die helfte van sy lengte</strong>.<br><br>
              Omgekeerde: 'n Lyn deur die middelpunt van een sy van 'n driehoek, ewewydig aan die tweede sy, halveer die derde sy.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":260,"h":190,"pts":{"A":[2,4],"B":[0,0],"C":[6,0],"M":[1,2],"N":[4,2]},"poly":[["A","B","C","fl"]],"seg":[["A","B"],["A","C"],["B","C","ln",null,"14 cm"],["M","N","ac",null,"7 cm"]],"tick":[["A","M",1],["M","B",1],["A","N",2],["N","C",2]],"par":[["M","N",1],["B","C",1]],"lab":{"M":"w","N":"e"},"cap":"M en N is middelpunte, so MN ∥ BC en MN = ½BC"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Gebruik van die middellynstelling</div>
            <p>In △ABC is M die middelpunt van AB en N die middelpunt van AC.<br>
            As BC = 14 cm, dan is MN = 7 cm (die helfte van BC).<br>
            Verder is MN ∥ BC.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Middellynstelling met x: DE = x + 3 en BC = 3x − 1</div><div class="example-step"><span class="step-num">1</span><span>D en E is die middelpunte van AB en AC, dus BC = 2 × DE.</span></div><div class="example-step"><span class="step-num">2</span><span>3x − 1 = 2(x + 3) = 2x + 6, dus x = 7.</span></div><div class="example-step"><span class="step-num">3</span><span>DE = 10 en BC = 20. Toets: 10 is die helfte van 20 ✓</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Twee hoeke langs mekaar in ’n parallelogram is ko-binnehoeke, dus tel hulle op tot 180°. As een 65° is, is die een langsaan 115°.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Gelykvormigheid- & middellynberekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Werk met die middellynstelling of gelykvormige driehoek-verhoudings.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Modus</div>
                <select id="g10c7bmode"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="midpoint">Middellynstelling</option>
                  <option value="similar">Gelykvormige driehoeke</option>
                </select>
              </div>
              <div id="g10c7bInputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <button id="g10c7bBtn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Bereken
              </button>
            </div>
            <div id="g10c7bOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function makeInput(id, label, val){
                return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div>'
                  +'<input id="'+id+'" type="number" value="'+val+'" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';
              }
              function buildInputs(){
                const m=document.getElementById('g10c7bmode').value;
                const c=document.getElementById('g10c7bInputs');
                if(m==='midpoint'){
                  c.innerHTML=makeInput('g10c7bv1','Bekende sy','18')+makeInput('g10c7bv2','Vind (0=BC)','0');
                } else {
                  c.innerHTML=makeInput('g10c7bv1','Sy 1 (△1)','6')+makeInput('g10c7bv2','Sy 1 (△2)','9')+makeInput('g10c7bv3','Sy 2 (△1)','8');
                }
                ['g10c7bv1','g10c7bv2','g10c7bv3'].forEach(id=>{
                  const el=document.getElementById(id);
                  if(el) el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
                });
              }
              function calc(){
                const m=document.getElementById('g10c7bmode').value;
                const out=document.getElementById('g10c7bOut');
                if(m==='midpoint'){
                  const v1=parseFloat(document.getElementById('g10c7bv1').value);
                  const v2=parseFloat(document.getElementById('g10c7bv2').value);
                  if(isNaN(v1)||v1<=0){out.innerHTML='<span style="color:#fca5a5;">Voer ’n geldige sylengte in.</span>';return;}
                  if(v2===0){
                    out.innerHTML='<span style="color:rgba(221,225,240,0.62);">BC (volle sy) = '+v1+', dus MN = BC ÷ 2 = </span><span style="color:#6ee7b7;">'+v1/2+' eenhede</span><br>'
                      +'<span style="color:rgba(221,225,240,0.62);font-size:13px;">MN ∥ BC (middellynstelling)</span>';
                  } else {
                    out.innerHTML='<span style="color:rgba(221,225,240,0.62);">MN = '+v1+', dus BC = MN × 2 = </span><span style="color:#6ee7b7;">'+v1*2+' eenhede</span><br>'
                      +'<span style="color:rgba(221,225,240,0.62);font-size:13px;">MN ∥ BC (middellynstelling)</span>';
                  }
                } else {
                  const s1=parseFloat(document.getElementById('g10c7bv1').value);
                  const s2=parseFloat(document.getElementById('g10c7bv2').value);
                  const s3=parseFloat(document.getElementById('g10c7bv3').value);
                  if([s1,s2,s3].some(isNaN)||[s1,s2,s3].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Voer geldige sylengtes in.</span>';return;}
                  const ratio=s2/s1;
                  const s4=s3*ratio;
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">Skaalfaktor k = '+s2+' ÷ '+s1+' = '+ratio.toFixed(4)+'</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);">Ooreenstemmende sy = '+s3+' × '+ratio.toFixed(4)+' = </span><span style="color:#6ee7b7;">'+s4.toFixed(2)+' eenhede</span><br>'
                    +'<span style="color:rgba(221,225,240,0.62);font-size:13px;">Oppervlakteverhouding = k² = '+(ratio*ratio).toFixed(4)+'</span>';
                }
              }
              document.getElementById('g10c7bmode').addEventListener('change',()=>{buildInputs();});
              document.getElementById('g10c7bBtn').addEventListener('click',calc);
              buildInputs();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>In gelykvormige driehoeke skaleer sye met faktor k, maar oppervlaktes skaleer met k². As sye verdubbel, verviervoudig die oppervlakte.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: In △ABC is AB = 20 cm, AC = 22 cm en BC = 26 cm. D, E en F is die middelpunte van AB, AC en BC</div><div class="example-step"><span class="step-num">1</span><span>Middellynstelling: DE ∥ BC en DE = ½BC = 13 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>Net so is EF = ½AB = 10 cm en DF = ½AC = 11 cm. Elke sy van △DEF is die helfte van ’n sy van △ABC.</span></div><div class="example-step"><span class="step-num">3</span><span>Dus is die omtrek van △DEF die helfte van die omtrek van △ABC: 13 + 10 + 11 = 34 cm, en die helfte van 68 cm is 34 cm.</span></div><div class="example-step"><span class="step-num">4</span><span>Omgekeerde: ’n lyn deur die middelpunt van een sy, parallel aan ’n tweede sy, halveer die derde sy.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Die middellynstelling vereis dat albei punte middelpunte is; gee “middellynstelling” as die rede vir beide DE ∥ BC en DE = ½BC.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "In 'n parallelogram is een hoek 70°. 'n Aangrensende hoek is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":160,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[7.6,3.2],\"D\":[1.6,3.2]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\",\"ln\",null,null],[\"D\",\"A\",\"ln\",null,null]],\"par\":[[\"A\",\"B\",1],[\"D\",\"C\",1],[\"A\",\"D\",2],[\"B\",\"C\",2]],\"ang\":[[\"B\",\"A\",\"D\",\"70°\",\"gn\",18]]}'></div>",
          options: ["70°", "110°", "140°", "35°"],
          answer: 1,
          topic: "Vierhoeke & middellynstelling"
        },
        {
          type: "mc",
          text: "Watter vierhoek het diagonale wat mekaar by regte hoeke halveer EN die hoekpunthoeke halveer?",
          options: ["Reghoek", "Parallelogram", "Ruit", "Trapesium"],
          answer: 2,
          topic: "Vierhoeke & middellynstelling"
        },
        {
          type: "input",
          text: "In △PQR is M die middelpunt van PQ en N die middelpunt van PR. As QR = 18, vind MN.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":190,\"pts\":{\"Q\":[0,0],\"R\":[7,0],\"P\":[2.5,5],\"M\":[1.25,2.5],\"N\":[4.75,2.5]},\"poly\":[[\"P\",\"Q\",\"R\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\",\"ln\",null,\"18\"],[\"R\",\"P\"],[\"M\",\"N\",\"ac\"]],\"tick\":[[\"P\",\"M\",1],[\"M\",\"Q\",1],[\"P\",\"N\",2],[\"N\",\"R\",2]],\"lab\":{\"M\":\"w\",\"N\":\"e\",\"P\":\"n\"}}'></div>",
          answer: "9",
          topic: "Vierhoeke & middellynstelling"
        },
        {
          type: "mc",
          text: "Die diagonale van 'n reghoek is 10 cm. Een sy is 6 cm. Die ander sy is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":320,\"h\":180,\"pts\":{\"A\":[0,0],\"B\":[8,0],\"C\":[8,6],\"D\":[0,6]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,\"6 cm\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"txt\":[[3.4,3.4,\"10 cm\",\"ac\"]]}'></div>",
          options: ["4 cm", "8 cm", "√136 cm", "16 cm"],
          answer: 1,
          topic: "Vierhoeke & middellynstelling"
        },
        {
          type: "mc",
          text: "ABCD is 'n parallelogram. As AC = 20, halveer die diagonale mekaar, dus AO =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":160,\"pts\":{\"A\":[0,0],\"B\":[6,0],\"C\":[7.6,3.2],\"D\":[1.6,3.2],\"O\":[3.8,1.6]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\",\"ln\",null,null],[\"D\",\"A\",\"ln\",null,null],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"mu dash\"]],\"par\":[[\"A\",\"B\",1],[\"D\",\"C\",1],[\"A\",\"D\",2],[\"B\",\"C\",2]],\"lab\":{\"O\":\"n\"}}'></div>",
          options: ["20", "10", "5", "Kan nie bepaal word nie"],
          answer: 1,
          topic: "Vierhoeke & middellynstelling"
        },
        {
          type: "input",
          text: "In △XYZ is D en E die middelpunte van XY en XZ. DE = 2x + 1 en YZ = 5x − 4. Vind YZ.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":190,\"pts\":{\"Y\":[0,0],\"Z\":[7,0],\"X\":[2.5,5],\"D\":[1.25,2.5],\"E\":[4.75,2.5]},\"poly\":[[\"X\",\"Y\",\"Z\",\"fl\"]],\"seg\":[[\"X\",\"Y\"],[\"Y\",\"Z\",\"ln\",null,\"5x − 4\"],[\"Z\",\"X\"],[\"D\",\"E\",\"ac\"]],\"tick\":[[\"X\",\"D\",1],[\"D\",\"Y\",1],[\"X\",\"E\",2],[\"E\",\"Z\",2]],\"lab\":{\"D\":\"w\",\"E\":\"e\",\"X\":\"n\"},\"txt\":[[3,2.75,\"2x + 1\",\"ac\"]]}'></div>",
          answer: "26",
          topic: "Vierhoeke & middellynstelling"
        },
        {
          type: "input",
          text: "Reghoek ABCD het diagonale AC = 3x − 2 en BD = x + 10. Gebruik die feit dat 'n reghoek se diagonale gelyk is om AC te vind.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"pts\":{\"A\":[0,0],\"B\":[7,0],\"C\":[7,4],\"D\":[0,4]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"hl\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"txt\":[[5.1,3.45,\"3x − 2\",\"ac\",\"end\"],[4.75,0.55,\"x + 10\",\"hl\",\"end\"]]}'></div>",
          answer: "16",
          topic: "Vierhoeke & middellynstelling"
        },
        { type: "input", text: "P, Q, R en S is die middelpunte van die sye AB, BC, CD en DA van vierhoek ABCD. Die hoeklyne is AC = 10 en BD = 14.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":220,\"pts\":{\"A\":[0,0],\"B\":[8,-1],\"C\":[10,6],\"D\":[2,7],\"P\":[4,-0.5],\"Q\":[9,2.5],\"R\":[6,6.5],\"S\":[1,3.5]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"mu dash\"],[\"B\",\"D\",\"mu dash\"],[\"P\",\"Q\",\"ac\"],[\"Q\",\"R\",\"ac\"],[\"R\",\"S\",\"ac\"],[\"S\",\"P\",\"ac\"]],\"dots\":[\"P\",\"Q\",\"R\",\"S\"],\"txt\":[[8.3,4.3,\"10\",\"len\"],[7.1,0.9,\"14\",\"len\"]]}'></div>Bereken die omtrek van PQRS.", answer: "24", topic: "Vierhoeke & middellynstelling" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":160,\"pts\":{\"A\":[2,4],\"B\":[0,0],\"C\":[7,0],\"D\":[1,2],\"E\":[4.5,2],\"F\":[3.5,0]},\"seg\":[[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"C\"],[\"D\",\"E\",\"ac\"],[\"E\",\"F\",\"ac\"]],\"tick\":[[\"A\",\"D\",1],[\"D\",\"B\",1],[\"A\",\"E\",2],[\"E\",\"C\",2],[\"B\",\"F\",3],[\"F\",\"C\",3]],\"lab\":{\"A\":\"n\",\"D\":\"w\",\"E\":\"e\",\"F\":\"s\"}}'></div>D, E en F is die middelpunte van AB, AC en BC van △ABC. Bewys dat BDEF 'n parallelogram is.", answer: "proof", steps: [{"s":"DE ∥ BC, dus DE ∥ BF","r":"midpt"},{"s":"EF ∥ AB, dus EF ∥ BD","r":"midpt"},{"s":"BDEF is 'n parallelogram","r":"bothpar","d":[0,1]}], extra: ["DE = BC","BD = BF"], reasons: ["midpt","given","bothpar","oppsides","diagconv","corr","above"], topic: "Vierhoeke & middellynstelling" }
      ]
    },
    {
      id: 702,
      chapter: 7,
      name: "Spesiale vierhoeke — vlieër & trapesium",
      fullName: "Definisie en bewys van eienskappe van die vlieër en trapesium",
      lesson: {
        heading: "Die vlieër en trapesium — definisies en eienskappe",
        sub: "Hoofstuk 7 · Onderwerp 3",
        body: `
          <p>CAPS vereis dat jy elke spesiale vierhoek presies <strong>definieer</strong>, en dan sy eienskappe <strong>ondersoek en bewys</strong> — nie net 'n lys feite memoriseer nie.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Vlieër — definisie en eienskappe</div>
            <p>
              'n <strong>Vlieër</strong> is 'n vierhoek met <strong>twee pare aangrensende gelyke sye</strong>.<br>
              Eienskappe (bewysbaar uit die definisie deur kongruente driehoeke te gebruik):<br>
              • Een diagonaal halveer die ander by 90° (die simmetrie-as).<br>
              • Een paar opponerende hoeke (tussen die ongelyke sye) is gelyk.<br>
              • Die simmetrie-as halveer die hoeke waardeur dit gaan.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":200,"h":220,"pts":{"K":[0,4],"I":[-2,1.5],"T":[0,-2],"E":[2,1.5],"O":[0,1.5]},"nolab":["O"],"poly":[["K","I","T","E","fl"]],"seg":[["K","I"],["I","T"],["T","E"],["E","K"],["K","T","ac"],["I","E","mu dash"]],"tick":[["K","I",1],["K","E",1],["T","I",2],["T","E",2]],"ra":[["I","O","K"]],"cap":"Vlieër KITE: KI = KE, TI = TE; die hoeklyne ontmoet teen 90°"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Trapesium — definisie en eienskappe</div>
            <p>
              'n <strong>Trapesium</strong> is 'n vierhoek met <strong>presies een paar ewewydige sye</strong>.<br>
              Mede-binnehoeke tussen die ewewydige sye is supplementêr (tel op tot 180°) — dit volg direk uit die ewewydige-lyn-hoekstellings.<br>
              'n Trapesium het geen algemene reël wat sy diagonale koppel nie, tensy verdere inligting (soos dat dit gelykbenig is) gegee word.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":220,"h":140,"pts":{"A":[0,0],"B":[6,0],"C":[4.5,3],"D":[1.5,3]},"poly":[["A","B","C","D","fl2"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"par":[["A","B",1],["D","C",1]],"cap":"Trapesium: een paar parallelle sye"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Bewys van 'n vlieër-eienskap</div>
            <p>
              In vlieër KITE met KI = KE en TI = TE, word diagonaal KT getrek. Bewys KT halveer ∠IKE.<br>
              In △KIT en △KET: <span class="math">KI = KE</span> (gegee), <span class="math">TI = TE</span> (gegee), <span class="math">KT = KT</span> (gemeenskaplik)<br>
              <span class="math">∴ △KIT ≡ △KET</span> (SSS)<br>
              <span class="math">∴ ∠IKT = ∠EKT</span> (ooreenstemmende ∠e van kongruente driehoeke) — dus halveer KT ∠IKE.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 'n Enkele teenvoorbeeld weerlê 'n vermoede</div>
            <p>As jy gevra word om 'n eienskap te ondersoek, is een duidelike teenvoorbeeld genoeg om te wys 'n vermoede is vals — maar om 'n vermoede as waar te bewys, verg 'n algemene argument (met kongruensie of bekende stellings), nie net verskeie voorbeelde nagaan nie.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Die hoeklyne van ’n vlieër: AB = AD = 13, CB = CD = 15 en BD = 24</div><div class="mf-fig" data-fig='{"t":"geo","w":260,"h":190,"pts":{"A":[0,5],"B":[-12,0],"C":[0,-9],"D":[12,0],"O":[0,0]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B","ln",null,"13"],["B","C","ln",null,"15"],["C","D"],["D","A"],["A","C","ac"],["B","D","mu dash"]],"ra":[["A","O","D"]],"lab":{"O":"se"}}'></div><div class="example-step"><span class="step-num">1</span><span>AC halveer BD teen 90°, dus BO = 12 en daar is regte hoeke by O.</span></div><div class="example-step"><span class="step-num">2</span><span>In △ABO: AO² = 13² − 12² = 25, dus AO = 5.</span></div><div class="example-step"><span class="step-num">3</span><span>In △CBO: OC² = 15² − 12² = 81, dus OC = 9.</span></div><div class="example-step"><span class="step-num">4</span><span>AC = 5 + 9 = 14.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Die vier hoeke van enige vierhoek tel op tot 360°, want ’n hoeklyn verdeel dit in twee driehoeke: 2 × 180° = 360°.</span></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>'n Vlieër se twee diagonale is <strong>nie albei</strong> simmetrie-asse nie — slegs die diagonaal wat die hoekpunte tussen die gelyke sye verbind, is een. Skets 'n vlieër en toets dit self.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "'n Vlieër het twee pare:",
          options: ["Aangrensende sye gelyk", "Opponerende sye gelyk", "Opponerende sye ewewydig", "Aangrensende hoeke gelyk"],
          answer: 0,
          topic: "Spesiale vierhoeke — vlieër & trapesium"
        },
        {
          type: "mc",
          text: "In 'n trapesium met een paar ewewydige sye, is die mede-binnehoeke tussen daardie ewewydige sye:",
          options: ["Supplementêr (tel op tot 180°)", "Gelyk", "Komplementêr (tel op tot 90°)", "Altyd elk 90°"],
          answer: 0,
          topic: "Spesiale vierhoeke — vlieër & trapesium"
        },
        {
          type: "input",
          text: "In trapesium ABCD met AB ∥ DC, hoek A = 110°. Vind hoek D (mede-binne met A).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":160,\"pts\":{\"A\":[1.3,3.4],\"B\":[5.6,3.4],\"C\":[7,0],\"D\":[0,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"par\":[[\"A\",\"B\"],[\"D\",\"C\"]],\"ang\":[[\"D\",\"A\",\"B\",\"110°\",\"gn\",16],[\"C\",\"D\",\"A\",\"?\",\"or\",18]]}'></div>",
          answer: "70",
          topic: "Spesiale vierhoeke — vlieër & trapesium"
        },
        {
          type: "mc",
          text: "In 'n vlieër is die diagonaal wat op die simmetrie-as lê:",
          options: ["Halveer die ander diagonaal by 90°", "Gelyk in lengte aan die ander diagonaal", "Ewewydig aan twee sye", "Halveer net een hoek van die vlieër"],
          answer: 0,
          topic: "Spesiale vierhoeke — vlieër & trapesium"
        },
        {
          type: "mc",
          text: "Om die vermoede 'elke trapesium het gelyke diagonale' te weerlê, benodig jy:",
          options: ["Net een teenvoorbeeld", "Minstens drie teenvoorbeelde", "'n Algemene bewys", "Dit kan nie weerlê word nie"],
          answer: 0,
          topic: "Spesiale vierhoeke — vlieër & trapesium"
        },
        {
          type: "input",
          text: "In vlieër ABCD (AB = AD, CB = CD), ∠A = 70° en ∠B = ∠D = 115°. Vind ∠C (met die hoeksom van 'n vierhoek).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":230,\"pts\":{\"A\":[0,5],\"B\":[-3.5,0],\"C\":[0,-2.2],\"D\":[3.5,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,null],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\"],[\"D\",\"A\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"D\",1],[\"C\",\"B\",2],[\"C\",\"D\",2]],\"ang\":[[\"B\",\"A\",\"D\",\"70°\",\"gn\",20],[\"A\",\"B\",\"C\",\"115°\",\"or\",13],[\"C\",\"D\",\"A\",\"115°\",\"or\",13]]}'></div>",
          answer: "60",
          altAnswers: ["60°"],
          topic: "Spesiale vierhoeke — vlieër & trapesium"
        },
        {
          type: "input",
          text: "In trapesium PQRS, PQ ∥ SR. ∠P = (2x + 10)° en ∠S = (3x − 5)° is mede-binnehoeke. Vind ∠P.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":290,\"h\":170,\"pts\":{\"P\":[1,3.4],\"Q\":[5.4,3.4],\"R\":[7,0],\"S\":[0,0]},\"poly\":[[\"P\",\"Q\",\"R\",\"S\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"S\"],[\"S\",\"P\"]],\"par\":[[\"P\",\"Q\"],[\"S\",\"R\"]],\"ang\":[[\"S\",\"P\",\"Q\",\"\",\"gn\",16],[\"R\",\"S\",\"P\",\"\",\"or\",16]],\"txt\":[[1.55,2.75,\"2x + 10°\",\"gn\",\"start\"],[0.85,0.35,\"3x − 5°\",\"or\",\"start\"]]}'></div>",
          answer: "80",
          altAnswers: ["80°"],
          topic: "Spesiale vierhoeke — vlieër & trapesium"
        },
        { type: "input", text: "In vlieër ABCD is AB = AD = 10, CB = CD = 17 en die kort hoeklyn BD = 16. Bereken die lengte van die lang hoeklyn AC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":230,\"pts\":{\"A\":[0,6],\"B\":[-8,0],\"C\":[0,-15],\"D\":[8,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"10\"],[\"B\",\"C\",\"ln\",null,\"17\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"B\",\"D\",\"ac\"],[\"A\",\"C\",\"mu dash\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"D\",1],[\"C\",\"B\",2],[\"C\",\"D\",2]],\"txt\":[[-3.4,0.7,\"16\",\"ac\"]]}'></div>", answer: "21", topic: "Spesiale vierhoeke — vlieër & trapesium" }
      ]
    },
    {
      id: 703,
      chapter: 7,
      name: "Spesiale vierhoeke — parallelogramfamilie",
      fullName: "Bewys van eienskappe van die parallelogram, reghoek, ruit, en vierkant",
      lesson: {
        heading: "Die parallelogramfamilie — reghoek, ruit, en vierkant",
        sub: "Hoofstuk 7 · Onderwerp 4",
        body: `
          <p>Die reghoek, ruit, en vierkant is almal <strong>spesiale gevalle van die parallelogram</strong> — elkeen voeg ekstra voorwaardes by, bo-op die basiese parallelogram-eienskappe.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Parallelogram — die basisdefinisie</div>
            <p>
              'n <strong>Parallelogram</strong> is 'n vierhoek met <strong>twee pare opponerende sye ewewydig</strong>.<br>
              Uit hierdie definisie alleen kan jy bewys: opponerende sye is gelyk, opponerende hoeke is gelyk, en die diagonale halveer mekaar.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Bou van die familie</div>
            <p>
              <strong>Reghoek</strong> = parallelogram + alle hoeke 90° → diagonale is ook <strong>gelyk</strong>.<br>
              <strong>Ruit</strong> = parallelogram + alle sye gelyk → diagonale <strong>halveer mekaar by 90°</strong> en <strong>halveer die hoekpunthoeke</strong>.<br>
              <strong>Vierkant</strong> = reghoek + ruit (al die eienskappe van albei) → diagonale is gelyk, halveer mekaar by 90°, en halveer die hoeke.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":240,"h":150,"pts":{"A":[0,0],"B":[5,0],"C":[6.5,3],"D":[1.5,3]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["B","D","ac"]],"par":[["A","B",1],["D","C",1],["A","D",2],["B","C",2]],"ang":[["D","B","A","1","gn",18],["B","D","C","1","gn",18],["B","D","A","2","or",14],["D","B","C","2","or",14]],"cap":"Hoeklyn BD vorm twee pare verwisselende hoeke"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Bewys dat opponerende hoeke van 'n parallelogram gelyk is</div>
            <p>
              In parallelogram ABCD, bewys <span class="math">∠A = ∠C</span>.<br>
              Trek diagonaal BD. Aangesien AB ∥ DC: <span class="math">∠ABD = ∠BDC</span> (verwiss. ∠e).<br>
              Aangesien AD ∥ BC: <span class="math">∠ADB = ∠DBC</span> (verwiss. ∠e).<br>
              <span class="math">BD = BD</span> (gemeenskaplik) → <span class="math">△ABD ≡ △CDB</span> (HHS)<br>
              <span class="math">∴ ∠A = ∠C</span> (ooreenstemmende ∠e van kongruente driehoeke).
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Vinnige identifikasietabel</div>
            <p>
              | Vorm | Sye | Hoeke | Diagonale |<br>
              | Parallelogram | opp. sye ∥ en = | opp. ∠e = | halveer mekaar |<br>
              | Reghoek | soos hierbo | alle 90° | gelyk + halveer mekaar |<br>
              | Ruit | alle sye = | opp. ∠e = | halveer mekaar by 90°, halveer ∠e |<br>
              | Vierkant | alle sye = | alle 90° | gelyk, halveer by 90°, halveer ∠e |
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Die sy van ’n ruit met hoeklyne 10 cm en 24 cm</div><div class="mf-fig" data-fig='{"t":"geo","w":270,"h":150,"pts":{"A":[-12,0],"B":[0,-5],"C":[12,0],"D":[0,5],"O":[0,0]},"nolab":["A","B","C","D","O"],"poly":[["A","B","C","D","fl"]],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","mu dash"],["B","D","mu dash"]],"ra":[["C","O","D"]],"txt":[[6,-1.7,"12","len"],[-1.3,2,"5","len"],[7.6,3.4,"?","ac"]]}'></div><div class="example-step"><span class="step-num">1</span><span>Die hoeklyne halveer mekaar teen 90°, dus maak hulle vier reghoekige driehoeke met kort sye 5 cm en 12 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>Sy² = 5² + 12² = 169, dus is elke sy 13 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Halveerlyn in ’n parallelogram: AB = 9, AD = 4, en BF halveer ∠ABC</div><div class="mf-fig" data-fig='{"t":"geo","w":290,"h":140,"pts":{"A":[0,0],"B":[9,0],"C":[10.5,3.708],"D":[1.5,3.708],"F":[6.5,3.708]},"poly":[["A","B","C","D","fl"]],"seg":[["A","B","ln",null,"9"],["B","C"],["C","D"],["D","A","ln",null,"4"],["B","F","ac"]],"ang":[["F","B","A","","gn",20],["C","B","F","","gn",25],["C","F","B","","or",16]],"lab":{"F":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠ABF = ∠CFB (verw ∠e, AB ∥ DC).</span></div><div class="example-step"><span class="step-num">2</span><span>∠ABF = ∠CBF (BF halveer ∠ABC), dus ∠CFB = ∠CBF.</span></div><div class="example-step"><span class="step-num">3</span><span>△CBF is gelykbenig, dus CF = CB = 4.</span></div><div class="example-step"><span class="step-num">4</span><span>DC = AB = 9, dus DF = 9 − 4 = 5.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Om te bewys 'n vierhoek is 'n <em>spesifieke</em> tipe, moet jy eers wys dit voldoen aan daardie vorm se <em>definisie</em> — om net te bewys "diagonale halveer mekaar" bewys slegs dit is 'n parallelogram, nie outomaties 'n reghoek of ruit nie.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Watter eienskap is waar vir 'n ruit maar nie vir 'n algemene parallelogram nie?",
          options: ["Diagonale halveer mekaar by 90°", "Opponerende sye is ewewydig", "Opponerende hoeke is gelyk", "Diagonale halveer mekaar"],
          answer: 0,
          topic: "Spesiale vierhoeke — parallelogramfamilie"
        },
        {
          type: "input",
          text: "In reghoek ABCD is diagonaal AC = 26 cm. Vind diagonaal BD.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"pts\":{\"A\":[0,0],\"B\":[7,0],\"C\":[7,4],\"D\":[0,4]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,null],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"mu dash\"]],\"ra\":[[\"A\",\"B\",\"C\"]],\"txt\":[[4.9,3.4,\"26 cm\",\"ac\",\"end\"]]}'></div>",
          answer: "26",
          topic: "Spesiale vierhoeke — parallelogramfamilie"
        },
        {
          type: "mc",
          text: "'n Vierhoek het diagonale wat mekaar halveer maar NIE gelyk is NIE en NIE loodreg is NIE. Dit moet 'n:",
          options: ["Parallelogram (maar nie reghoek, ruit, of vierkant nie)", "Reghoek", "Ruit", "Vlieër"],
          answer: 0,
          topic: "Spesiale vierhoeke — parallelogramfamilie"
        },
        {
          type: "mc",
          text: "Om te bewys 'n parallelogram is 'n ruit, watter enkele voorwaarde is voldoende?",
          options: ["Een paar aangrensende sye is gelyk", "Die diagonale is gelyk", "Een hoek is 90°", "Die diagonale halveer mekaar"],
          answer: 0,
          topic: "Spesiale vierhoeke — parallelogramfamilie"
        },
        {
          type: "input",
          text: "In ruit PQRS is diagonaal PR = 16 en diagonaal QS = 12. Die diagonale sny mekaar by O. Vind PO (die helfte van PR).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":190,\"pts\":{\"P\":[-8,0],\"Q\":[0,-6],\"R\":[8,0],\"S\":[0,6],\"O\":[0,0]},\"poly\":[[\"P\",\"Q\",\"R\",\"S\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"S\"],[\"S\",\"P\"],[\"P\",\"R\",\"ac\"],[\"Q\",\"S\",\"mu dash\"]],\"ra\":[[\"R\",\"O\",\"S\"]],\"tick\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"S\"],[\"S\",\"P\"]],\"lab\":{\"O\":\"sw\"},\"nolab\":[]}'></div>",
          answer: "8",
          topic: "Spesiale vierhoeke — parallelogramfamilie"
        },
        {
          type: "input",
          text: "'n Ruit het diagonale van lengte 16 cm en 12 cm. Vind die lengte van een sy van die ruit.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":270,\"h\":190,\"pts\":{\"A\":[-8,0],\"B\":[0,-6],\"C\":[8,0],\"D\":[0,6],\"O\":[0,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"mu dash\"]],\"ra\":[[\"C\",\"O\",\"D\"]],\"tick\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"lab\":{\"O\":\"sw\"},\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"O\"]}'></div>",
          answer: "10",
          altAnswers: ["10 cm"],
          topic: "Spesiale vierhoeke — parallelogramfamilie"
        },
        {
          type: "input",
          text: "Reghoek PQRS het diagonale PR = 5x − 3 en QS = 2x + 12. Vind PR.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":250,\"h\":180,\"pts\":{\"P\":[0,0],\"Q\":[7,0],\"R\":[7,4],\"S\":[0,4]},\"poly\":[[\"P\",\"Q\",\"R\",\"S\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\",\"ln\",null,null],[\"R\",\"S\"],[\"S\",\"P\"],[\"P\",\"R\",\"ac\"],[\"Q\",\"S\",\"hl\"]],\"ra\":[[\"P\",\"Q\",\"R\"]],\"txt\":[[5.1,3.45,\"5x − 3\",\"ac\",\"end\"],[4.75,0.55,\"2x + 12\",\"hl\",\"end\"]]}'></div>",
          answer: "22",
          topic: "Spesiale vierhoeke — parallelogramfamilie"
        },
        { type: "input", text: "ABCD is 'n parallelogram met AB = 10 en AD = 6. Die halveerlyn van ∠DAB sny DC by E.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":160,\"pts\":{\"A\":[0,0],\"B\":[10,0],\"C\":[13,5.2],\"D\":[3,5.2],\"E\":[9,5.2]},\"poly\":[[\"A\",\"B\",\"C\",\"D\"]],\"seg\":[[\"A\",\"E\",\"ac\"],[\"A\",\"B\",null,null,\"10\"],[\"A\",\"D\",null,null,\"6\"],[\"D\",\"C\"],[\"C\",\"B\"]],\"ang\":[[\"B\",\"A\",\"E\",null,null,22],[\"E\",\"A\",\"D\",null,null,26]]}'></div>Bereken die lengte van EC.", answer: "4", topic: "Spesiale vierhoeke — parallelogramfamilie" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":150,\"pts\":{\"A\":[0,0],\"B\":[5,0],\"C\":[6.5,3],\"D\":[1.5,3]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"]],\"par\":[[\"A\",\"B\",1],[\"D\",\"C\",1],[\"A\",\"D\",2],[\"B\",\"C\",2]]}'></div>ABCD is 'n parallelogram. Gebruik die hoeklyn AC om te bewys dat ∠B = ∠D.", answer: "proof", steps: [{"s":"AB = CD","r":"oppsides"},{"s":"BC = DA","r":"oppsides"},{"s":"AC = CA","r":"common"},{"s":"△ABC ≡ △CDA","r":"SSS","d":[0,1,2]},{"s":"∠B = ∠D","r":"congr","d":[3]}], extra: ["AB = BC","AC = BD"], reasons: ["oppsides","common","SSS","SAS","congr","alt","diagbis","given"], topic: "Spesiale vierhoeke — parallelogramfamilie" }
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 7 Werkboek — Euklidiese meetkunde",
    questions: [
      {
        number: 1,
        text: "In △ABC is D op AB en E op AC sodat DE ∥ BC. AD = 4, DB = 6, en BC = 15.",
        parts: [
          { label: "a", text: "Wys dat △ADE ||| △ABC.", marks: 4 },
          { label: "b", text: "Bereken DE.", marks: 3 },
          { label: "c", text: "As die oppervlakte van △ADE 16 cm² is, vind die oppervlakte van △ABC.", marks: 3 }
        ]
      },
      {
        number: 2,
        text: "PQRS is 'n parallelogram waar PQ = 2x − 3 en RS = x + 4. Die diagonaal PR = 18.",
        parts: [
          { label: "a", text: "Vind x.", marks: 3 },
          { label: "b", text: "Vind dus PQ.", marks: 1 },
          { label: "c", text: "Vind PT waar T die snypunt van die diagonale is.", marks: 2 }
        ]
      },
      {
        number: 3,
        text: "In △ABC is M en N onderskeidelik die middelpunte van AB en AC. MN = 3x − 2 en BC = 4x + 6.",
        parts: [
          { label: "a", text: "Gebruik die middellynstelling om 'n vergelyking te skryf.", marks: 2 },
          { label: "b", text: "Los op vir x.", marks: 2 },
          { label: "c", text: "Vind BC.", marks: 1 }
        ]
      },
      { number: 4, text: "<strong>Eksamenstyl-vraag</strong> — In △ABC is D die middelpunt van AB en E die middelpunt van AC. BC = 22 cm en ∠ABC = 62°. Afsonderlik is PQRS ’n parallelogram met ∠P = 3x + 10° en ∠Q = 2x − 5°.<div style=\"display:flex;flex-wrap:wrap;gap:4px 24px;justify-content:center\"><div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":190,\"pts\":{\"B\":[0,0],\"C\":[7,0],\"A\":[2.5,5],\"D\":[1.25,2.5],\"E\":[4.75,2.5]},\"poly\":[[\"A\",\"B\",\"C\",\"fl\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\",\"ln\",null,\"22 cm\"],[\"C\",\"A\"],[\"D\",\"E\",\"ac\"]],\"tick\":[[\"A\",\"D\",1],[\"D\",\"B\",1],[\"A\",\"E\",2],[\"E\",\"C\",2]],\"ang\":[[\"C\",\"B\",\"A\",\"62°\",\"gn\",18]],\"lab\":{\"D\":\"w\",\"E\":\"e\"},\"dots\":[\"D\",\"E\"]}'></div><div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":150,\"pts\":{\"P\":[0,0],\"Q\":[7,0],\"R\":[8.5,3],\"S\":[1.5,3]},\"poly\":[[\"P\",\"Q\",\"R\",\"S\",\"fl\"]],\"seg\":[[\"P\",\"Q\"],[\"Q\",\"R\"],[\"R\",\"S\"],[\"S\",\"P\"]],\"par\":[[\"P\",\"Q\",1],[\"S\",\"R\",1],[\"P\",\"S\",2],[\"Q\",\"R\",2]],\"ang\":[[\"Q\",\"P\",\"S\",\"\",\"gn\",18],[\"R\",\"Q\",\"P\",\"\",\"or\",16]],\"txt\":[[1.0,0.35,\"3x + 10°\",\"gn\",\"start\"],[6.3,0.35,\"2x − 5°\",\"or\",\"end\"]]}'></div></div>", parts: [{ label: "a", text: "Stel die middellynstelling.", marks: 2 }, { label: "b", text: "Bereken die lengte van DE.", marks: 1 }, { label: "c", text: "Bereken ∠ADE. Gee ’n rede.", marks: 2 }, { label: "d", text: "Bereken x, en dus die groottes van ∠P en ∠R.", marks: 4 }, { label: "e", text: "Noem TWEE eienskappe van ’n ruit wat nie vir elke parallelogram waar is nie.", marks: 2 }, { label: "f", text: "Noem die vierhoek wat (i) presies een paar teenoorstaande sye parallel het, (ii) twee pare aangrensende sye gelyk het.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "∠A gemeenskaplik; ∠ADE=∠ABC (ooreenst. hoeke, DE∥BC) → HH → △ADE|||△ABC",
        b: "AD/AB = DE/BC → 4/10 = DE/15 → DE = 6",
        c: "Oppervlakteverhouding = (4/10)² = 16/100 → Oppervlakte ABC = 100 cm²"
      },
      2: {
        a: "PQ=RS (opp sye parallelogram): 2x−3=x+4 → x=7",
        b: "PQ = 11",
        c: "PT = PR/2 = 9"
      },
      3: {
        a: "MN = ½BC → 3x−2 = ½(4x+6)",
        b: "3x−2=2x+3 → x=5",
        c: "BC = 26"
      },
      4: { a: "Die lyn wat die middelpunte van twee sye van ’n driehoek verbind, is parallel aan die derde sy en gelyk aan die helfte daarvan", b: "DE = ½BC = 11 cm", c: "∠ADE = 62° (ooreenkomstige hoeke, DE ∥ BC)", d: "Ko-binnehoeke van ’n parallelogram: 3x + 10 + 2x − 5 = 180 → 5x = 175 → x = 35; ∠P = 115° en ∠R = ∠P = 115° (teenoorstaande hoeke van ’n parallelogram)", e: "Enige twee: al vier sye is gelyk; die hoeklyne halveer mekaar loodreg; die hoeklyne halveer die hoeke", f: "(i) trapesium (ii) vlieër" }
    }
  }
});
