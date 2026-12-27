// Math Magician — Graad 11, Hoofstuk 8
// Euklidiese Meetkunde — Sirkelmeetkunde

MathMagician.registerChapter(8, {
  topics: [
    {
      id: 800,
      chapter: 8,
      name: "Sirkelstellings",
      fullName: "Stellings oor sirkels — koorde, hoeke, en boë",
      lesson: {
        heading: "Sirkelstellings",
        sub: "Hoofstuk 8 · Onderwerp 1",
        body: `
          <p>Sirkelmeetkunde is 'n groot nuwe afdeling in Graad 11. Jy moet die stellings ken ÉN dit formeel kan bewys.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Die agt sleutel-sirkelstellings</div>
            <p>
              <strong>1. Koord en middelpunt:</strong> Die loodlyn vanaf die middelpunt na 'n koord halveer die koord.<br>
              <strong>2. Loodregte halveerder:</strong> Die loodregte halveerder van 'n koord gaan deur die middelpunt.<br>
              <strong>3. Middelpuntshoek:</strong> Die hoek wat deur 'n boog by die middelpunt onderspan word, is dubbel die hoek wat by die omtrek onderspan word.<br>
              <strong>4. Dieselfde boog:</strong> Hoeke in dieselfde segment is gelyk (hoeke onderspan deur dieselfde boog).<br>
              <strong>5. Halfsirkel:</strong> Die hoek in 'n halfsirkel is 90°.<br>
              <strong>6. Koordevierhoek:</strong> Opponerende hoeke van 'n koordevierhoek is supplementêr (som tot 180°).<br>
              <strong>7. Buitehoek:</strong> Die buitehoek van 'n koordevierhoek is gelyk aan die binne-opponerende hoek.<br>
              <strong>8. Raaklyn-radius:</strong> Die raaklyn aan 'n sirkel is loodreg op die radius by die raakpunt.
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"M":[0,-1.5]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["O","M","ac"]],"ra":[["O","M","B"]],"tick":[["A","M",1],["M","B",1]],"lab":{"M":"s"},"cap":"1 & 2. OM ⊥ AB ⇔ AM = MB"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"C":[0.0,3.0]},"circ":[["O",3]],"dots":["O"],"seg":[["O","A","ac"],["O","B","ac"],["C","A"],["C","B"]],"ang":[["A","O","B","2x","hl",14],["A","C","B","x","gn",16]],"cap":"3. middelpunts∠ = 2 × omtreks∠"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.8191,-1.0261],"B":[2.8191,-1.0261],"C":[1.5,2.5981],"D":[-1.7207,2.4575]},"circ":[["O",3]],"dots":["O"],"seg":[["C","A"],["C","B"],["D","A"],["D","B"],["A","B","mu"]],"ang":[["A","C","B","x","gn",16],["A","D","B","x","gn",16]],"nolab":["O"],"cap":"4. ∠e in dieselfde segment is gelyk"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-3.0,0.0],"B":[3.0,0.0],"C":[1.5,2.5981]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B","ac"],["A","C"],["C","B"]],"ra":[["A","C","B"]],"cap":"5. ∠ in &#39;n halfsirkel = 90°"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.8191,-1.0261],"B":[2.2981,-1.9284],"C":[2.2981,1.9284],"D":[-1.9284,2.2981]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"ang":[["B","A","D","x","gn",15],["D","C","B","180°−x","hl",15]],"nolab":["O"],"cap":"6. teenoorst ∠e van koordevierhoek = 180°"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,4.6],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"C":[1.9284,2.2981],"D":[-2.2981,1.9284],"E":[1.627,4.007]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["C","E","dash"]],"ang":[["B","A","D","x","gn",15],["E","C","D","x","gn",15]],"nolab":["O"],"cap":"7. buite∠ van koordevierhoek = teenoorst binne∠"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":165,"h":165,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"T":[-0.0,-3.0],"P":[-3.7,-3],"Q":[3.7,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["P","Q","ac"],["O","T"]],"ra":[["O","T","Q"]],"nolab":["P","Q"],"lab":{"T":"s"},"cap":"8. raaklyn ⊥ radius"}'></div></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Middelpuntshoekstelling</div>
            <p>O is die middelpunt. ∠AOB = 80° (middelpuntshoek). Dan is ∠ACB (hoek by omtrek, dieselfde boog) = 40°.<br>
            (Middelpuntshoek = 2 × omtrekshoek)</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Omgekeerde stellings</div>
            <p>
              Elke stelling het 'n omgekeerde wat gebruik word om te bewys dat vier punte konsikliek is (op een sirkel lê):<br>
              Bv. As opponerende hoeke van 'n vierhoek supplementêr is → is dit 'n koordevierhoek.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Punt op die klein boog: ∠AOB = 140° en D is op die kort boog AB. Bepaal ∠ADB</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.819,-1.026],"B":[2.819,-1.026],"C":[0,3],"D":[0.776,-2.898]},"circ":[["O",3]],"dots":["O"],"seg":[["O","A","ac"],["O","B","ac"],["A","D"],["D","B"],["C","A","mu dash"],["C","B","mu dash"]],"ang":[["A","O","B","140°","hl",14],["B","D","A","?","or",14]],"nolab":[],"lab":{"A":"w","B":"e","C":"n","D":"s","O":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>Neem enige punt C op die lang boog. ∠ACB = ½ × 140° = 70° (∠ by middelpunt = 2 × ∠ by omtrek).</span></div><div class="example-step"><span class="step-num">2</span><span>ACBD is ’n koordevierhoek, dus ∠ADB = 180° − 70° = 110° (teenoorst ∠e van koordevierhoek).</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>Gelyke koorde:</strong> in ’n sirkel onderspan gelyke koorde gelyke hoeke by die omtrek. As AB = AD, is die hoeke teenoor AB en AD by die sirkel gelyk. Die kort rede is “gelyke koorde; gelyke ∠e”.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Bewys: ABCD is ’n koordevierhoek met AB ∥ DC. Bewys dat ∠A = ∠B</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.598,-1.5],"B":[2.598,-1.5],"C":[1.5,2.598],"D":[-1.5,2.598]},"circ":[["O",3]],"dots":[],"seg":[["A","B"],["B","C"],["C","D"],["D","A"]],"par":[["A","B"],["D","C"]],"nolab":["O"],"lab":{"A":"sw","B":"se","C":"ne","D":"nw"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠A + ∠D = 180° (ko-binne ∠e; AB ∥ DC).</span></div><div class="example-step"><span class="step-num">2</span><span>∠B + ∠D = 180° (teenoorst ∠e van koordevierhoek).</span></div><div class="example-step"><span class="step-num">3</span><span>Albei somme is 180° en albei bevat ∠D, dus ∠A = ∠B.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Sirkelstelling-hoekberekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Kies 'n stelling, voer die bekende hoek in, en vind die onbekende.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Stelling</div>
                <select id="g11c8thm" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;max-width:280px;">
                  <option value="central">Middelpuntshoek → omtrekshoek</option>
                  <option value="circ">Omtrekshoek → middelpuntshoek</option>
                  <option value="cyclicA">Koordevierhoek: vind opponerende hoek</option>
                  <option value="extcyclic">Koordevierhoek: buitehoek</option>
                  <option value="semicircle">Hoek in halfsirkel (= 90°)</option>
                  <option value="sameseg">Hoeke in dieselfde segment (gelyk)</option>
                </select>
              </div>
              <div id="g11c8inp" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <button id="g11c8Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g11c8Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function lbl(id,label,val,mn,mx){return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div><input id="'+id+'" type="number" value="'+val+'" min="'+(mn||0)+'" max="'+(mx||360)+'" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';}
              function gv(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              const descs={
                central:'Die middelpuntshoek (∠AOB) is dubbel die ingeskrewe hoek. Voer middelpuntshoek in → vind omtrekshoek.',
                circ:'Voer omtrekshoek in → vind middelpuntshoek (dubbel).',
                cyclicA:'Voer een hoek van ’n koordevierhoek in → vind sy opponerende hoek (supplementêr: som = 180°).',
                extcyclic:'Voer die binnehoek by een hoekpunt in → die buitehoek by die opponerende hoekpunt is daaraan gelyk.',
                semicircle:'Die hoek in ’n halfsirkel is altyd 90°. Voer die middelpuntshoek van die deursnee (180°) in → bevestig.',
                sameseg:'Hoeke wat deur dieselfde boog in dieselfde segment onderspan word, is gelyk. Voer een in → kry die ander.'
              };
              function build(){
                const t=document.getElementById('g11c8thm').value;
                const d=document.getElementById('g11c8inp');
                if(t==='central') d.innerHTML=lbl('g11c8a','Middelpunts-∠AOB (°)','80',1,359);
                else if(t==='circ') d.innerHTML=lbl('g11c8a','Omtreks-∠ (°)','40',1,179);
                else if(t==='cyclicA') d.innerHTML=lbl('g11c8a','Bekende ∠ (°)','78',1,179);
                else if(t==='extcyclic') d.innerHTML=lbl('g11c8a','Binne-opp. ∠ (°)','65',1,179);
                else if(t==='semicircle') d.innerHTML='<span style="color:rgba(221,225,240,0.62);font-size:13px;padding:7px 0;display:block;">Geen toevoer nodig nie — hoek in halfsirkel is altyd 90°.</span>';
                else d.innerHTML=lbl('g11c8a','Bekende ∠ (°)','55',1,179);
                const el=document.getElementById('g11c8a');
                if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              }
              function calc(){
                const t=document.getElementById('g11c8thm').value;
                const out=document.getElementById('g11c8Out');
                const a=gv('g11c8a');
                let html='';
                if(t==='semicircle'){out.innerHTML='<span style="color:#6ee7b7;">∠ACB = 90° (hoek in ’n halfsirkel; AB is ’n deursnee)</span>';return;}
                if(isNaN(a)||a<=0){out.innerHTML='<span style="color:#fca5a5;">Voer ’n geldige hoek in.</span>';return;}
                if(t==='central'){
                  if(a<=0||a>=360){out.innerHTML='<span style="color:#fca5a5;">Middelpuntshoek moet tussen 0° en 360° wees.</span>';return;}
                  const circ=a/2;
                  html='<span style="color:rgba(221,225,240,0.62);">Middelpunts-∠AOB = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Reël: omtrekshoek = ½ middelpuntshoek</span><br>';
                  html+='<span style="color:#6ee7b7;">∠ACB (by omtrek) = '+circ+'°</span>';
                } else if(t==='circ'){
                  if(a<=0||a>=180){out.innerHTML='<span style="color:#fca5a5;">Omtrekshoek moet tussen 0° en 180° wees.</span>';return;}
                  const cent=a*2;
                  html='<span style="color:rgba(221,225,240,0.62);">Omtrekshoek = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Reël: middelpuntshoek = 2 × omtrekshoek</span><br>';
                  html+='<span style="color:#6ee7b7;">Middelpunts-∠AOB = '+cent+'°</span>';
                } else if(t==='cyclicA'){
                  if(a<=0||a>=180){out.innerHTML='<span style="color:#fca5a5;">Hoek moet tussen 0° en 180° wees.</span>';return;}
                  const opp=180-a;
                  html='<span style="color:rgba(221,225,240,0.62);">Bekende hoek = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Reël: opponerende hoeke van koordevierhoek is supplementêr</span><br>';
                  html+='<span style="color:#6ee7b7;">Opponerende hoek = 180° − '+a+'° = '+opp+'°</span>';
                } else if(t==='extcyclic'){
                  html='<span style="color:rgba(221,225,240,0.62);">Binne-opponerende hoek = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Reël: buitehoek van koordevierhoek = binne-opponerende hoek</span><br>';
                  html+='<span style="color:#6ee7b7;">Buitehoek = '+a+'°</span>';
                } else {
                  html='<span style="color:rgba(221,225,240,0.62);">Bekende hoek onderspan deur boog = '+a+'°</span><br>';
                  html+='<span style="color:rgba(221,225,240,0.62);">Reël: hoeke in dieselfde segment (dieselfde boog) is gelyk</span><br>';
                  html+='<span style="color:#6ee7b7;">Alle ander ingeskrewe hoeke op dieselfde boog = '+a+'°</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g11c8thm').addEventListener('change',()=>{build();});
              document.getElementById('g11c8Btn').addEventListener('click',calc);
              build();
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: O is die middelpunt. A, B en C lê op die sirkel en ∠ACB = 35°. D lê op die groot boog</div><div class="example-step"><span class="step-num">1</span><span>∠AOB = 2 × 35° = 70° (midpts-∠ = 2 × omtreks-∠).</span></div><div class="example-step"><span class="step-num">2</span><span>OA = OB (radiusse), dus ∠OAB = ∠OBA = (180° − 70°) ÷ 2 = 55° (∠e teenoor gelyke sye).</span></div><div class="example-step"><span class="step-num">3</span><span>∠ADB = ∠ACB = 35° (∠e in dieselfde segm).</span></div><div class="example-step"><span class="step-num">4</span><span>Elke bewering het ’n rede in die standaard afgekorte vorm.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Die middelpuntshoek en die omtrekshoek moet op <strong>dieselfde boog</strong> staan.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "O is die middelpunt. Boog AB onderspan ∠AOB = 110° by die middelpunt. ∠ACB by die omtrek =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.457,-1.721],\"B\":[2.457,-1.721],\"C\":[-0.261,2.989]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"O\",\"A\",\"ac\"],[\"O\",\"B\",\"ac\"],[\"C\",\"A\"],[\"C\",\"B\"]],\"ang\":[[\"A\",\"O\",\"B\",\"110°\",\"hl\",14],[\"A\",\"C\",\"B\",\"?\",\"gn\",20]],\"nolab\":[],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"C\":\"n\",\"O\":\"n\"}}'></div>",
          options: ["110°", "55°", "220°", "70°"],
          answer: 1,
          topic: "Sirkelstellings"
        },
        {
          type: "mc",
          text: "ABCD is 'n koordevierhoek. ∠A = 78°. Dan is ∠C =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.819,-1.026],\"B\":[1.5,-2.598],\"C\":[2.819,1.026],\"D\":[-1.026,2.819]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"ang\":[[\"B\",\"A\",\"D\",\"78°\",\"gn\",15],[\"D\",\"C\",\"B\",\"?\",\"or\",15]],\"nolab\":[\"O\"],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"e\",\"D\":\"n\"}}'></div>",
          options: ["78°", "102°", "156°", "282°"],
          answer: 1,
          topic: "Sirkelstellings"
        },
        {
          type: "mc",
          text: "AB is 'n deursnee. ∠ACB waar C op die sirkel lê, is gelyk aan:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-3,0],\"B\":[3,0],\"C\":[1.721,2.457]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\"],[\"A\",\"C\"],[\"C\",\"B\"]],\"ang\":[[\"A\",\"C\",\"B\",\"?\",\"or\",16]],\"nolab\":[],\"lab\":{\"A\":\"w\",\"B\":\"e\",\"C\":\"ne\",\"O\":\"s\"}}'></div>",
          options: ["180°", "90°", "45°", "Hang af van die posisie van C"],
          answer: 1,
          topic: "Sirkelstellings"
        },
        {
          type: "mc",
          text: "'n Raaklyn raak 'n sirkel by P. OP is 'n radius. Die hoek tussen OP en die raaklyn is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-3],\"S\":[-3.7,-3],\"T\":[3.7,-3]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"S\",\"T\",\"ac\"],[\"O\",\"P\"]],\"ang\":[[\"T\",\"P\",\"O\",\"?\",\"or\",18]],\"nolab\":[\"S\",\"T\"],\"lab\":{\"P\":\"s\",\"O\":\"n\"}}'></div>",
          options: ["45°", "60°", "90°", "180°"],
          answer: 2,
          topic: "Sirkelstellings"
        },
        {
          type: "mc",
          text: "Twee hoeke ingeskryf in dieselfde sirkel, wat albei boog PQ onderspan, is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[-2.457,-1.721],\"Q\":[2.457,-1.721],\"A\":[1.026,2.819],\"B\":[-1.721,2.457]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"A\",\"P\"],[\"A\",\"Q\"],[\"B\",\"P\"],[\"B\",\"Q\"]],\"ang\":[[\"P\",\"A\",\"Q\",\"\",\"gn\",18],[\"P\",\"B\",\"Q\",\"\",\"or\",18]],\"nolab\":[\"O\"],\"lab\":{\"P\":\"sw\",\"Q\":\"se\",\"A\":\"n\",\"B\":\"nw\"}}'></div>",
          options: ["Supplementêr", "Komplementêr", "Gelyk", "Verwant deur 'n faktor van 2"],
          answer: 2,
          topic: "Sirkelstellings"
        },
        {
          type: "input",
          text: "AB is 'n deursnee van 'n sirkel, en C is 'n punt op die sirkel met ∠BAC = 35°. Bereken ∠ABC.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-3,0],\"B\":[3,0],\"C\":[1.026,2.819]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\"],[\"A\",\"C\"],[\"C\",\"B\"]],\"ang\":[[\"B\",\"A\",\"C\",\"35°\",\"gn\",26],[\"C\",\"B\",\"A\",\"?\",\"or\",18]],\"nolab\":[],\"lab\":{\"A\":\"w\",\"B\":\"e\",\"C\":\"n\",\"O\":\"s\"}}'></div>",
          answer: "55",
          topic: "Sirkelstellings"
        },
        {
          type: "input",
          text: "O is die middelpunt van 'n sirkel. Koord AB onderspan ∠AOB = 100° by die middelpunt. D is 'n punt op die kleiner boog AB. Bereken ∠ADB (die hoek wat deur AB by D, op die kleiner boog, onderspan word).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.298,-1.928],\"B\":[2.298,-1.928],\"D\":[0.776,-2.898]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"O\",\"A\",\"ac\"],[\"O\",\"B\",\"ac\"],[\"A\",\"D\"],[\"D\",\"B\"]],\"ang\":[[\"A\",\"O\",\"B\",\"100°\",\"hl\",14]],\"nolab\":[],\"lab\":{\"A\":\"sw\",\"B\":\"se\",\"D\":\"s\",\"O\":\"n\"}}'></div>",
          answer: "130",
          topic: "Sirkelstellings"
        },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"pts\":{\"O\":[0,0],\"A\":[0,-3],\"B\":[-2.819,-1.026],\"C\":[0.521,2.954],\"D\":[2.819,-1.026]},\"circ\":[[\"O\",3]],\"nolab\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"D\",1]],\"lab\":{\"A\":\"s\",\"B\":\"w\",\"C\":\"n\",\"D\":\"e\"},\"view\":[-3.9,-3.9,3.9,3.9],\"w\":200,\"h\":200}'></div>ABCD is 'n koordevierhoek met AB = AD. Bewys dat CA ∠BCD halveer (∠ACB = ∠ACD).", answer: "proof", steps: [{"s":"AB = AD","r":"given"},{"s":"∠ABD = ∠ADB","r":"isos","d":[0]},{"s":"∠ACB = ∠ADB","r":"sameseg"},{"s":"∠ACD = ∠ABD","r":"sameseg"},{"s":"∠ACB = ∠ACD","r":"above","d":[1,2,3]}], extra: ["∠ACB = ∠ABC","∠BAD = ∠BCD"], reasons: ["given","isos","sameseg","cyclic","centre","tanchord","radii","above"], topic: "Sirkelstellings" }
      ]
    },
    {
      id: 801,
      chapter: 8,
      name: "Raaklynstellings & koordbewyse",
      fullName: "Raaklynstellings, koord-hoekstellings, en formele sirkelbewyse",
      lesson: {
        heading: "Raaklynstellings en koord-hoekverwantskappe",
        sub: "Hoofstuk 8 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Raaklynstellings</div>
            <p>
              <strong>Raaklyn vanaf 'n buitepunt:</strong> Die twee raaklyne wat vanaf 'n buitepunt na 'n sirkel getrek word, is gelyk in lengte.<br>
              <strong>Raaklyn-koordhoek:</strong> Die hoek tussen 'n raaklyn en 'n koord is gelyk aan die ingeskrewe hoek aan die teenoorgestelde kant van die koord (die tussensegmentstelling).<br>
              <span class="math">∠ tussen raaklyn en koord = ∠ in tussensegment</span>
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","w":170,"h":200,"view":[-3.9,-5.9,3.9,3.9],"pts":{"O":[0,0],"P":[0,-5.2],"A":[-2.4,-1.8],"B":[2.4,-1.8]},"circ":[["O",3]],"dots":["O"],"seg":[["P","A","ac"],["P","B","ac"],["O","A","mu dash"],["O","B","mu dash"]],"tick":[["P","A",1],["P","B",1]],"ra":[["O","A","P"],["O","B","P"]],"lab":{"P":"s","A":"w","B":"e"},"cap":"Raaklyne vanaf P is gelyk: PA = PB"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":170,"h":170,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-0.0,-3.0],"B":[2.2981,1.9284],"C":[-2.8191,1.0261],"S":[-3.7,-3],"T":[3.7,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["S","T","ac"],["A","B"],["A","C"],["C","B"]],"ang":[["T","A","B","x","gn",16],["A","C","B","x","gn",16]],"nolab":["O"],"lab":{"A":"s","T":"s"},"cap":"Raaklyn-koord: die hoek tussen raaklyn en koord = die hoek in die teenoorstaande segment"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":170,"h":170,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,1.5],"B":[2.9544,-0.5209],"C":[0.5209,2.9544],"D":[-1.7207,-2.4575],"P":[-0.411,0.704]},"circ":[["O",3]],"dots":["O","P"],"seg":[["A","B","ac"],["C","D","gn"]],"nolab":["O"],"lab":{"P":"se"},"cap":"PA × PB = PC × PD"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">📖 Koordstellings</div>
            <p>
              <strong>Gelyke koorde:</strong> Gelyke koorde onderspan gelyke hoeke by die middelpunt.<br>
              <strong>Koordafstand:</strong> Koorde ewe ver van die middelpunt af, is gelyk.<br>
              <strong>Snydende koorde:</strong> As koorde AB en CD by P binne 'n sirkel sny:<br>
              <span class="math">PA × PB = PC × PD</span>
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Tussensegmentstelling</div>
            <p>Raaklyn by A. Koord AB. Ingeskrewe hoek ACB in die tussensegment = 58°.<br>
            Dan is die hoek tussen die raaklyn en koord AB (aan die ander kant van AB as C) = 58°.</p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Bewysstruktuur vir sirkelstellings</div>
            <p>
              Altyd:<br>
              1. Trek hulplyne waar nodig (bv. trek die radius na die raakpunt).<br>
              2. Stel die stelling wat bewys word, duidelik.<br>
              3. Gebruik redekodes: ∠ in halfsirkel; opp ∠e koordevierhoek; raaklyn⊥radius; ens.
            </p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>Die omgekeerde van die raaklyn-koordstelling:</strong> as die hoek tussen ’n lyn en ’n koord gelyk is aan die hoek in die oorstaande segment, is die lyn ’n raaklyn aan die sirkel. Gebruik dit wanneer ’n vraag sê “bewys dat hierdie lyn ’n raaklyn is”.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Bewys met twee raaklyne: PA en PB raak die sirkel by A en B. Bewys dat OAPB ’n koordevierhoek is</div><div class="mf-fig" data-fig='{"t":"geo","w":190,"h":220,"view":[-3.9,-5.9,3.9,3.9],"pts":{"O":[0,0],"P":[0,-5.2],"A":[-2.4504,-1.7308],"B":[2.4504,-1.7308]},"circ":[["O",3]],"dots":["O"],"seg":[["P","A","ac"],["P","B","ac"],["O","A"],["O","B"]],"ra":[["O","A","P"],["O","B","P"]],"lab":{"P":"s","A":"w","B":"e","O":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠OAP = 90° (raaklyn ⊥ radius).</span></div><div class="example-step"><span class="step-num">2</span><span>∠OBP = 90° (raaklyn ⊥ radius).</span></div><div class="example-step"><span class="step-num">3</span><span>∠OAP + ∠OBP = 180°, en hierdie is teenoorstaande hoeke van OAPB.</span></div><div class="example-step"><span class="step-num">4</span><span>Dus is OAPB ’n koordevierhoek (teenoorst ∠e supplementêr).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Bewys met ’n parallelle lyn: TA is ’n raaklyn by A en TA ∥ BC. Bewys dat AB = AC</div><div class="mf-fig" data-fig='{"t":"geo","w":220,"h":200,"view":[-4.3,-3.6,4.3,3.9],"pts":{"O":[0,0],"A":[0,3],"B":[-2.598,-1.5],"C":[2.598,-1.5],"S":[-4,3],"T":[4,3]},"circ":[["O",3]],"nolab":["O","S"],"seg":[["S","T","ac"],["A","B"],["A","C"],["B","C"]],"par":[["A","T"],["B","C"]],"ang":[["T","A","C","","gn",18],["A","C","B","","gn",18],["C","B","A","","gn",18]],"lab":{"A":"n","T":"n","B":"sw","C":"se"}}'></div><div class="example-step"><span class="step-num">1</span><span>∠TAC = ∠ACB (verwisselende ∠e; TA ∥ BC).</span></div><div class="example-step"><span class="step-num">2</span><span>∠TAC = ∠ABC (raaklyn-koordstelling).</span></div><div class="example-step"><span class="step-num">3</span><span>Dus ∠ACB = ∠ABC, en AB = AC (sye teenoor gelyke ∠e).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Ekstra, buite KABV: ’n raaklyn en ’n sekans. PT = 6 cm en PA = 4 cm</div><div class="mf-fig" data-fig='{"t":"geo","w":270,"h":190,"view":[-0.6,-1.8,10,5],"pts":{"P":[0,0],"A":[4,0],"B":[9,0],"O":[6.5,1.658],"T":[4.536,3.927]},"circ":[["O",3]],"nolab":["O"],"seg":[["P","B"],["P","T","ac"]],"lab":{"P":"w","A":"sw","B":"se","T":"nw"},"txt":[[1.6,2.2,"6","ac","end"],[2,-0.75,"4","len"]]}'></div><div class="example-step"><span class="step-num">1</span><span>Die reël is PT² = PA × PB, met albei lengtes vanaf P gemeet.</span></div><div class="example-step"><span class="step-num">2</span><span>36 = 4 × PB, dus PB = 9 cm.</span></div><div class="example-step"><span class="step-num">3</span><span>AB = PB − PA = 9 − 4 = 5 cm.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>Ekstra, buite KABV:</strong> die reëls vir snydende koorde (PA × PB = PC × PD) en vir ’n raaklyn en ’n sekans (PT² = PA × PB) is nie in die Graad 11 KABV-plan nie. Dit is goeie oefening, maar jou KABV-eksamen sal nie daarvoor vra nie.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Koord- & Raaklynberekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Snydende koorde (PA × PB = PC × PD) of raaklyn-sekans (PT² = PQ × PR).</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <button id="g11c8t2chord" style="padding:6px 14px;border-radius:6px;border:1px solid rgba(99,102,241,0.50);cursor:pointer;font-size:13px;font-weight:600;background:rgba(99,102,241,0.30);color:#a5b4fc;">Snydende koorde</button>
              <button id="g11c8t2tang" style="padding:6px 14px;border-radius:6px;border:1px solid rgba(99,102,241,0.20);cursor:pointer;font-size:13px;font-weight:600;background:transparent;color:rgba(221,225,240,0.62);">Raaklyn-sekans</button>
            </div>
            <div id="g11c8t2chordP" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PA</div><input id="g11c8pa" type="number" value="4" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PB</div><input id="g11c8pb" type="number" value="9" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PC</div><input id="g11c8pc" type="number" value="6" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PD (onbekend)</div><input id="g11c8pd" type="text" value="?" readonly style="width:65px;background:#0f0d1a;border:1px solid rgba(99,102,241,0.20);color:#6ee7b7;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c8t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Los op</button>
            </div>
            <div id="g11c8t2tangP" style="display:none;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PT (raaklyn)</div><input id="g11c8pt" type="number" value="8" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PQ (naaste)</div><input id="g11c8pq" type="number" value="4" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">PR (onbekend)</div><input id="g11c8pr" type="text" value="?" readonly style="width:65px;background:#0f0d1a;border:1px solid rgba(99,102,241,0.20);color:#6ee7b7;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c8t2Btn2" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Los op</button>
            </div>
            <div id="g11c8t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4));}
              function gv(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              const chordBtn=document.getElementById('g11c8t2chord'),tangBtn=document.getElementById('g11c8t2tang');
              const chordP=document.getElementById('g11c8t2chordP'),tangP=document.getElementById('g11c8t2tangP');
              const out=document.getElementById('g11c8t2Out');
              function setMode(mode){
                if(mode==='chord'){chordP.style.display='flex';tangP.style.display='none';chordBtn.style.background='rgba(99,102,241,0.30)';chordBtn.style.color='#a5b4fc';chordBtn.style.borderColor='rgba(99,102,241,0.50)';tangBtn.style.background='transparent';tangBtn.style.color='rgba(221,225,240,0.50)';tangBtn.style.borderColor='rgba(99,102,241,0.20)';}
                else{tangP.style.display='flex';chordP.style.display='none';tangBtn.style.background='rgba(99,102,241,0.30)';tangBtn.style.color='#a5b4fc';tangBtn.style.borderColor='rgba(99,102,241,0.50)';chordBtn.style.background='transparent';chordBtn.style.color='rgba(221,225,240,0.50)';chordBtn.style.borderColor='rgba(99,102,241,0.20)';}
                out.innerHTML='';
              }
              chordBtn.addEventListener('click',()=>setMode('chord'));
              tangBtn.addEventListener('click',()=>setMode('tang'));
              document.getElementById('g11c8t2Btn').addEventListener('click',()=>{
                const pa=gv('g11c8pa'),pb=gv('g11c8pb'),pc=gv('g11c8pc');
                if([pa,pb,pc].some(isNaN)||[pa,pb,pc].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe waardes vir PA, PB, PC in.</span>';return;}
                const pd=pa*pb/pc;
                document.getElementById('g11c8pd').value=f(pd);
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">PA × PB = '+f(pa*pb)+'</span><br><span style="color:rgba(221,225,240,0.62);">PC × PD = PA × PB → PD = '+f(pa*pb)+' ÷ '+pc+' = '+f(pd)+'</span><br><span style="color:#6ee7b7;">PD = '+f(pd)+'</span>';
              });
              document.getElementById('g11c8t2Btn2').addEventListener('click',()=>{
                const pt=gv('g11c8pt'),pq=gv('g11c8pq');
                if([pt,pq].some(isNaN)||[pt,pq].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe PT en PQ in.</span>';return;}
                const pr=pt*pt/pq;
                document.getElementById('g11c8pr').value=f(pr);
                out.innerHTML='<span style="color:rgba(221,225,240,0.62);">PT² = '+f(pt*pt)+'</span><br><span style="color:rgba(221,225,240,0.62);">PR = PT² ÷ PQ = '+f(pt*pt)+' ÷ '+pq+' = '+f(pr)+'</span><br><span style="color:#fcd34d;">QR = PR − PQ = '+f(pr - pq)+'</span><br><span style="color:#6ee7b7;">PR = '+f(pr)+'</span>';
              });
              ['g11c8pa','g11c8pb','g11c8pc'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('g11c8t2Btn').click();});});
              ['g11c8pt','g11c8pq'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('g11c8t2Btn2').click();});});
            })();
            </script>
          </div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Raaklyne PA en PB raak ’n sirkel met middelpunt O by A en B; ∠APB = 50°. C lê op die groot boog</div><div class="example-step"><span class="step-num">1</span><span>PA = PB (raaklyne vanaf dieselfde punt), dus ∠PAB = ∠PBA = (180° − 50°) ÷ 2 = 65°.</span></div><div class="example-step"><span class="step-num">2</span><span>∠ACB = ∠PAB = 65° (raaklyn-koordstelling).</span></div><div class="example-step"><span class="step-num">3</span><span>∠OAP = ∠OBP = 90° (raakl ⊥ radius), dus ∠AOB = 360° − 90° − 90° − 50° = 130°.</span></div><div class="example-step"><span class="step-num">4</span><span>Kontrole: ∠AOB = 2 × ∠ACB = 130° ✓.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Die raaklyn-koordhoek is gelyk aan die hoek in die <strong>teenoorstaande</strong> segment — aan die ander kant van die koord.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Twee raaklyne vanaf buitepunt P raak die sirkel by A en B. As PA = 5 cm, dan is PB =<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":230,\"view\":[-3.9,-5.9303403868632945,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.23],\"A\":[-2.457,-1.721],\"B\":[2.457,-1.721]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"]],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"},\"txt\":[[-2.9,-3.9,\"5 cm\",\"ac\",\"end\"]]}'></div>",
          options: ["5 cm", "10 cm", "2.5 cm", "Kan nie bepaal word nie"],
          answer: 0,
          topic: "Raaklynstellings & koordbewyse"
        },
        {
          type: "mc",
          text: "Die tussensegmentstelling sê die hoek tussen 'n raaklyn en 'n koord is gelyk aan:",
          options: ["Die middelpuntshoek", "Die hoek in die tussensegment", "Die supplement van die koordhoek", "90°"],
          answer: 1,
          topic: "Raaklynstellings & koordbewyse"
        },
        {
          type: "mc",
          text: "Koorde PQ en RS sny by T binne 'n sirkel. PT = 4, TQ = 9, RT = 6. Bereken TS.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":230,\"pts\":{\"O\":[0,0],\"T\":[0,-3.2],\"P\":[-2.495,-6.326],\"Q\":[5.616,3.835],\"R\":[-6,-3.2],\"S\":[6,-3.2]},\"circ\":[[\"O\",6.8]],\"nolab\":[\"O\"],\"seg\":[[\"P\",\"Q\",\"ac\"],[\"R\",\"S\",\"hl\"]],\"lab\":{\"T\":\"se\",\"P\":\"s\",\"Q\":\"n\",\"R\":\"w\",\"S\":\"e\"},\"txt\":[[-1.6475,-4.763,\"4\",\"ac\",\"end\"],[2.408,0.7175000000000004,\"9\",\"ac\",\"end\"],[-3.6,-2.8,\"6\",\"hl\"]]}'></div>",
          options: ["6", "8", "4", "12"],
          answer: 0,
          topic: "Raaklynstellings & koordbewyse"
        },
        {
          type: "mc",
          text: "Die omgekeerde van die raaklyn-koordstelling kan gebruik word om te bewys:",
          options: ["'n Lyn is 'n raaklyn", "'n Punt is die middelpunt", "'n Hoek is 'n regte hoek", "'n Vierhoek is 'n koordevierhoek"],
          answer: 0,
          topic: "Raaklynstellings & koordbewyse"
        },
        {
          type: "mc",
          text: "Die loodlyn vanaf die middelpunt na 'n koord:",
          options: ["Halveer die koord", "Is gelyk aan die radius", "Halveer die koordhoek", "Is 'n raaklyn aan die koord"],
          answer: 0,
          topic: "Raaklynstellings & koordbewyse"
        },
        {
          type: "input",
          text: "PA en PB is raaklyne vanaf buitepunt P na 'n sirkel met middelpunt O, en raak die sirkel by A en B. ∠APB = 70°. Bereken ∠AOB. (Wenk: OAPB het twee regte hoeke, by A en B.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":240,\"view\":[-3.9,-5.9303403868632945,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.23],\"A\":[-2.457,-1.721],\"B\":[2.457,-1.721]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"],[\"O\",\"A\",\"mu dash\"],[\"O\",\"B\",\"mu dash\"]],\"ang\":[[\"A\",\"P\",\"B\",\"70°\",\"gn\",20],[\"B\",\"O\",\"A\",\"?\",\"or\",12]],\"ra\":[[\"O\",\"A\",\"P\"],[\"O\",\"B\",\"P\"]],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"}}'></div>",
          answer: "110",
          topic: "Raaklynstellings & koordbewyse"
        },
        {
          type: "input",
          text: "Vanaf buitepunt P raak raaklyn PT = 12 cm 'n sirkel by T. Sekans PAB (A nader aan P) sny die sirkel met PA = 8 cm. Gebruik PT² = PA × PB om die lengte van AB te bereken.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":210,\"view\":[-1.6,-4.7,18.8,8.4],\"pts\":{\"P\":[0,0],\"A\":[8,0],\"B\":[18,0],\"O\":[13,0],\"T\":[11.077,4.615]},\"circ\":[[\"O\",5]],\"nolab\":[\"O\"],\"seg\":[[\"P\",\"B\"],[\"P\",\"T\",\"ac\"]],\"lab\":{\"P\":\"s\",\"A\":\"sw\",\"B\":\"se\",\"T\":\"n\"},\"txt\":[[5,3,\"12 cm\",\"ac\",\"end\"],[4,-1.4,\"8 cm\",\"len\"]]}'></div>",
          answer: "10",
          topic: "Raaklynstellings & koordbewyse"
        },
        { type: "input", text: "Raaklyne PA en PB word vanaf 'n buitepunt P aan 'n sirkel met middelpunt O getrek. ∠APB = 40° en C is 'n punt op die groot boog AB. Bereken ∠ACB. (°)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":300,\"view\":[-3.9,-9.47141320048926,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-8.771],\"A\":[-2.819,-1.026],\"B\":[2.819,-1.026],\"C\":[0.785,2.895]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"],[\"A\",\"C\"],[\"B\",\"C\"]],\"ang\":[[\"A\",\"P\",\"B\",\"40°\",\"gn\",30],[\"A\",\"C\",\"B\",\"?\",\"or\",18]],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"s\",\"C\":\"n\"}}'></div>", answer: "70", topic: "Raaklynstellings & koordbewyse" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":220,\"view\":[-3.9,-5.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[0,-5.2],\"A\":[-2.4504,-1.7308],\"B\":[2.4504,-1.7308]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"A\",\"ac\"],[\"P\",\"B\",\"ac\"],[\"O\",\"A\",\"mu dash\"],[\"O\",\"B\",\"mu dash\"],[\"O\",\"P\"]],\"ra\":[[\"O\",\"A\",\"P\"],[\"O\",\"B\",\"P\"]],\"lab\":{\"P\":\"s\",\"A\":\"w\",\"B\":\"e\",\"O\":\"n\"}}'></div>PA en PB is raaklyne aan die sirkel met middelpunt O, wat dit by A en B raak. Bewys dat OP ∠APB halveer.", answer: "proof", steps: [{"s":"∠OAP = ∠OBP = 90°","r":"tanrad"},{"s":"OA = OB","r":"radii"},{"s":"OP = OP","r":"common"},{"s":"△OAP ≡ △OBP","r":"RHS","d":[0,1,2]},{"s":"∠APO = ∠BPO","r":"congr","d":[3]}], extra: ["OA = AP","∠AOB = 2∠APB"], reasons: ["tanrad","radii","common","RHS","SAS","congr","tanchord","isos"], topic: "Raaklynstellings & koordbewyse" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":200,\"view\":[-4.3,-3.6,4.3,3.9],\"pts\":{\"O\":[0,0],\"A\":[0,3],\"B\":[-2.598,-1.5],\"C\":[2.598,-1.5],\"S\":[-4,3],\"T\":[4,3]},\"circ\":[[\"O\",3]],\"nolab\":[\"O\"],\"seg\":[[\"S\",\"T\",\"ac\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"B\",\"C\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"C\",1]],\"ang\":[[\"T\",\"A\",\"C\",\"\",\"gn\",18]],\"lab\":{\"A\":\"n\",\"T\":\"n\",\"S\":\"n\",\"B\":\"sw\",\"C\":\"se\"}}'></div>TA is 'n raaklyn aan die sirkel by A. B en C lê op die sirkel met AB = AC. Bewys dat TA ∥ BC.", answer: "proof", steps: [{"s":"AB = AC","r":"given"},{"s":"∠ABC = ∠ACB","r":"isos","d":[0]},{"s":"∠TAC = ∠ABC","r":"tanchord"},{"s":"∠TAC = ∠ACB","r":"above","d":[1,2]},{"s":"TA ∥ BC","r":"altconv","d":[3]}], extra: ["∠TAC = ∠BAC","∠TAC = ∠ACB = 90°"], reasons: ["given","isos","tanchord","tanrad","sameseg","alt","altconv","above"], topic: "Raaklynstellings & koordbewyse" }
      ]
    },
    {
      id: 802,
      chapter: 8,
      name: "Koord-, radius- en afstandberekeninge",
      fullName: "Die gebruik van die loodregte-halveerder-van-'n-koord-stelling saam met Pythagoras om radiusse, koordlengtes, en afstande vanaf die middelpunt te bereken",
      lesson: {
        heading: "Koord-, radius- en afstandberekeninge",
        sub: "Hoofstuk 8 · Onderwerp 3",
        body: `
          <p>Die stelling dat <strong>die lyn vanaf die middelpunt loodreg op 'n koord die koord halveer</strong> (en die omgekeerde daarvan) verander elke koordvraagstuk in 'n reghoekige-driehoekvraagstuk — opgelos met Pythagoras.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Die reghoekige driehoek wat in elke koord skuil</div>
            <p>
              As O die middelpunt is, OM ⊥ koord AB by M, dan is AM = MB = ½AB, en driehoek OMA is reghoekig by M.<br>
              <span class="math">OA² = OM² + AM²</span>, d.w.s. <span class="math">r² = d² + (½c)²</span><br>
              waar r = radius, d = afstand vanaf middelpunt na koord, c = koordlengte.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":220,"h":220,"view":[-5.9,-5.9,5.9,5.9],"pts":{"O":[0,0],"A":[-4,-3],"B":[4,-3],"M":[0,-3]},"circ":[["O",5]],"dots":["O"],"seg":[["A","B"],["O","A","ac",null,"r"],["O","M","gn",null,"d"],["A","M","or",null,"½c"]],"ra":[["O","M","B"]],"lab":{"M":"s"},"cap":"r² = d² + (½k)²"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Bereken die radius</div>
            <p>'n Koord met lengte 48 mm is 7 mm vanaf die middelpunt.<br>
            r² = 7² + 24² = 49 + 576 = 625 → r = 25 mm</p>
          </div>

                    <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Twee koorde, dieselfde sirkel</div>
            <div class="example-step"><span class="step-num">1</span><span>AB en CD is koorde van 'n sirkel met middelpunt O. OM ⊥ AB en ON ⊥ CD. AB = 48 mm, OM = 7 mm en ON = 20 mm. Bepaal CD.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>AM = 24 mm (lyn uit middelpunt ⊥ koord), so <span class="math">r² = 7² + 24² = 625</span> en r = 25 mm.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>In △ONC: <span class="math">CN² = r² − ON² = 625 − 400 = 225</span>, so CN = 15 mm.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>CD = 2 × CN = <strong>30 mm</strong> (lyn uit middelpunt ⊥ koord halveer dit).</span></div>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Enige twee van {radius, half-koord, afstand vanaf middelpunt} bepaal die derde via Pythagoras — identifiseer watter twee jy gegee is, en los dan die onbekende op.</span></div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Twee parallelle koorde van 24 cm en 18 cm in ’n sirkel met radius 15 cm. Hoe ver is hulle uitmekaar?</div><div class="mf-fig" data-fig='{"t":"geo","w":230,"h":230,"pts":{"O":[0,0],"A":[-12,9],"B":[12,9],"C":[-9,-12],"D":[9,-12],"M":[0,9],"N":[0,-12]},"circ":[["O",15]],"seg":[["A","B","ac"],["C","D","ac"],["M","N","mu dash"],["O","B","mu dash",null,"15"],["O","D","mu dash",null,"15"]],"ra":[["B","M","O"],["D","N","O"]],"dots":["O"],"nolab":["A","B","C","D","M","N"],"lab":{"O":"w"},"txt":[[-6,10,"24","ac"],[-4.6,-11,"18","ac"]]}'></div><div class="example-step"><span class="step-num">1</span><span>Eerste koord: die helfte is 12 cm. d = √(15² − 12²) = √81 = 9 cm van die middelpunt af.</span></div><div class="example-step"><span class="step-num">2</span><span>Tweede koord: die helfte is 9 cm. d = √(15² − 9²) = √144 = 12 cm van die middelpunt af.</span></div><div class="example-step"><span class="step-num">3</span><span>Aan weerskante van die middelpunt, tel op: 9 + 12 = 21 cm.</span></div><div class="example-step"><span class="step-num">4</span><span>Aan dieselfde kant van die middelpunt, trek af: 12 − 9 = 3 cm.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Koord–Radius–Afstand-oplosser</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Voer enige twee van radius r, koordlengte c, afstand d vanaf die middelpunt in — los op vir die derde met r² = d² + (c/2)².</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Radius r</div><input id="g11c8t3r" type="text" value="25" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Koord c</div><input id="g11c8t3c" type="text" value="48" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Afstand d</div><input id="g11c8t3d" type="text" value="?" style="width:75px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c8t3Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Los op</button>
            </div>
            <p style="margin:0 0 8px;color:rgba(221,225,240,0.62);font-size:12px;">Los die onbekende waarde as <code>?</code> — vul die ander twee in.</p>
            <div id="g11c8t3Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return parseFloat(n.toFixed(4));}
              function raw(id){return document.getElementById(id).value.trim();}
              function calc(){
                const out=document.getElementById('g11c8t3Out');
                const rS=raw('g11c8t3r'),cS=raw('g11c8t3c'),dS=raw('g11c8t3d');
                const isQ=s=>s==='?'||s==='';
                const vals=[rS,cS,dS];
                const unknownCount=vals.filter(isQ).length;
                if(unknownCount!==1){out.innerHTML='<span style="color:#fca5a5;">Voer presies twee waardes in en los die derde as ? .</span>';return;}
                const r=isQ(rS)?NaN:parseFloat(rS), c=isQ(cS)?NaN:parseFloat(cS), d=isQ(dS)?NaN:parseFloat(dS);
                if(isQ(rS)){
                  if(isNaN(c)||isNaN(d)||c<=0||d<0){out.innerHTML='<span style="color:#fca5a5;">Voer ’n geldige positiewe koord en nie-negatiewe afstand in.</span>';return;}
                  const half=c/2, newR=Math.sqrt(d*d+half*half);
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">r² = d² + (c/2)² = '+f(d*d)+' + '+f(half*half)+'</span><br><span style="color:#6ee7b7;">r = '+f(newR)+'</span>';
                } else if(isQ(cS)){
                  if(isNaN(r)||isNaN(d)||r<=0||d<0||d>=r){out.innerHTML='<span style="color:#fca5a5;">Voer ’n geldige radius en afstand in (afstand moet kleiner as die radius wees).</span>';return;}
                  const half=Math.sqrt(r*r-d*d), newC=2*half;
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">(c/2)² = r² − d² = '+f(r*r)+' − '+f(d*d)+'</span><br><span style="color:#6ee7b7;">c = '+f(newC)+'</span>';
                } else {
                  if(isNaN(r)||isNaN(c)||r<=0||c<=0||c>2*r){out.innerHTML='<span style="color:#fca5a5;">Voer ’n geldige radius en koord in (koord kan nie langer as die deursnee wees nie).</span>';return;}
                  const half=c/2, newD=Math.sqrt(r*r-half*half);
                  out.innerHTML='<span style="color:rgba(221,225,240,0.62);">d² = r² − (c/2)² = '+f(r*r)+' − '+f(half*half)+'</span><br><span style="color:#6ee7b7;">d = '+f(newD)+'</span>';
                }
              }
              ['g11c8t3r','g11c8t3c','g11c8t3d'].forEach(id=>{document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              document.getElementById('g11c8t3Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "'n Koord met lengte 30 mm is 8 mm vanaf die middelpunt. Die radius is:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.647,-1.412],\"B\":[2.647,-1.412],\"M\":[0,-1.412]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"8\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\"},\"txt\":[[-1.4,-2.3,\"30\",\"ac\"]]}'></div>",
          options: ["17 mm", "34 mm", "23 mm", "15 mm"],
          answer: 0,
          topic: "Koord-, radius- en afstandberekeninge"
        },
        {
          type: "input",
          text: "Radius = 13 cm. 'n Koord is 5 cm vanaf die middelpunt. Bereken die lengte van die koord (cm).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.769,-1.154],\"B\":[2.769,-1.154],\"M\":[0,-1.154]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"5\"],[\"O\",\"B\",\"mu dash\",null,\"13\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\"}}'></div>",
          answer: "24",
          topic: "Koord-, radius- en afstandberekeninge"
        },
        {
          type: "mc",
          text: "Die loodlyn wat vanaf die middelpunt van 'n sirkel na 'n koord getrek word, doen altyd die volgende:",
          options: ["Halveer die koord", "Verdubbel die koord", "Is gelyk aan die koord", "Halveer die sirkelomtrek slegs as die koord 'n deursnee is"],
          answer: 0,
          topic: "Koord-, radius- en afstandberekeninge"
        },
        {
          type: "input",
          text: "'n Sirkel het radius 10 cm. Bereken die afstand vanaf die middelpunt na 'n koord met lengte 12 cm (tot 1 desimale plek).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-1.8,-2.4],\"B\":[1.8,-2.4],\"M\":[0,-2.4]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"?\"],[\"O\",\"B\",\"mu dash\",null,\"10\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\"},\"txt\":[[-1,-2.1,\"12\",\"ac\"]]}'></div>",
          answer: "8.0",
          altAnswers: ["8"],
          topic: "Koord-, radius- en afstandberekeninge"
        },
        {
          type: "mc",
          text: "Twee gelyke koorde AB en CD lê in dieselfde sirkel. Watter stelling moet waar wees?",
          options: ["Hulle is ewe ver van die middelpunt af", "Hulle sny binne die sirkel", "Hulle onderspan verskillende hoeke by die middelpunt", "Een moet 'n deursnee wees"],
          answer: 0,
          topic: "Koord-, radius- en afstandberekeninge"
        },
        {
          type: "input",
          text: "Twee parallelle koorde AB = 16 cm en CD = 12 cm lê aan dieselfde kant van middelpunt O van 'n sirkel met radius 10 cm. Bereken die afstand tussen die twee koorde.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":220,\"pts\":{\"O\":[0,0],\"A\":[-8,6],\"B\":[8,6],\"C\":[-6,8],\"D\":[6,8]},\"circ\":[[\"O\",10]],\"seg\":[[\"A\",\"B\",\"ac\"],[\"C\",\"D\",\"ac\"],[\"O\",\"B\",\"mu dash\",null,\"10\"]],\"dots\":[\"O\"],\"lab\":{\"A\":\"w\",\"B\":\"e\",\"C\":\"nw\",\"D\":\"ne\",\"O\":\"w\"}}'></div>",
          answer: "2",
          topic: "Koord-, radius- en afstandberekeninge"
        },
        {
          type: "input",
          text: "'n Sirkelvormige dam het deursnee 34 m. 'n Reguit houtbrug (a koord) kruis die dam met sy twee uiteindes 30 m uitmekaar. Bereken die loodregte afstand vanaf die middelpunt van die dam na die brug, in meter.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.647,-1.412],\"B\":[2.647,-1.412],\"M\":[0,-1.412]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\",null,null],[\"O\",\"M\",\"mu dash\",null,\"?\"],[\"O\",\"B\",\"mu dash\",null,\"17 m\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"nolab\":[\"A\",\"B\",\"M\"],\"lab\":{\"O\":\"n\"},\"txt\":[[-0.9,-2.2,\"30 m\",\"ac\"]]}'></div>",
          answer: "8",
          topic: "Koord-, radius- en afstandberekeninge"
        },
        { type: "input", text: "Twee ewewydige koorde van 24 cm en 10 cm lê aan weerskante van die middelpunt van 'n sirkel met radius 13 cm.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":220,\"pts\":{\"O\":[0,0],\"A\":[-12,5],\"B\":[12,5],\"C\":[-5,-12],\"D\":[5,-12],\"M\":[0,5],\"N\":[0,-12]},\"circ\":[[\"O\",13]],\"seg\":[[\"A\",\"B\",\"ac\",null,\"24\"],[\"C\",\"D\",\"ac\",null,\"10\"],[\"M\",\"N\",\"mu dash\"],[\"O\",\"B\",\"mu dash\",null,\"13\"]],\"par\":[[\"A\",\"B\"],[\"C\",\"D\"]],\"dots\":[\"O\"],\"nolab\":[\"M\",\"N\",\"A\",\"B\",\"C\",\"D\"]}'></div>Hoe ver is die koorde van mekaar? (cm)", answer: "17", topic: "Koord-, radius- en afstandberekeninge" }
      ]
    },
    {
      id: 803,
      chapter: 8,
      name: "Sirkelmeetkunde-vraagstukke",
      fullName: "Die oplos van multi-stap vraagstukke wat verskeie sirkelstellings kombineer, en die skryf van formele bewyse",
      lesson: {
        heading: "Sirkelmeetkunde-vraagstukke oplos",
        sub: "Hoofstuk 8 · Onderwerp 4",
        body: `
          <p>'n <strong>Vraagstuk (rider)</strong> is 'n multi-stap probleem waar jy verskeie sirkelstellings (en soms driehoek-hoekeienskappe) in volgorde moet kombineer om onbekende hoeke te vind of 'n resultaat te bewys. Dit is die kognitiewe vlak wat die meeste in Graad 11- en 12-eksamens getoets word.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Strategie vir vraagstukke</div>
            <p>
              1. Merk alle gegewe inligting op die diagram (gelyke hoeke, gelyke lengtes, regte hoeke, ewewydige lyne).<br>
              2. Soek na: gelykbenige driehoeke (twee radiusse), koordevierhoeke, raaklyn-koordhoeke, en hoeke in dieselfde segment.<br>
              3. Werk van wat jy weet na wat jy nodig het toe — skryf 'n rede na elke stelling (bv. "∠e in dieselfde segment", "opp ∠e koordevierhoek", "raaklyn ⊥ radius", "buite-∠ van koordevierhoek").<br>
              4. Ketting klein afleidings aanmekaar — vraagstukke word selde in een stap opgelos.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Onthou: hoeke op ewewydige lyne</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:16px 18px;margin:12px 0 4px;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: verwisselende hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: verwisselende hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: ooreenkomstige hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: ooreenkomstige hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: ko-binnehoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: ko-binnehoeke</strong><br>Tel op tot 180°</p></div>
            </div>
          </div>
                    <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Stellings aanmekaarketting</div>
            <div class="mf-fig" data-fig='{"t":"geo","w":220,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-0.0,-3.0],"B":[2.2981,1.9284],"C":[-2.8191,1.0261],"S":[-3.7,-3],"T":[3.7,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["S","T","ac"],["A","B"],["A","C"],["C","B"],["O","A","mu"],["O","B","mu"]],"ang":[["T","A","B","65°","gn",18],["A","C","B","","or",16],["A","O","B","","hl",12]],"lab":{"A":"s","T":"s","O":"w"},"nolab":["S"]}'></div>
            <div class="example-step"><span class="step-num">1</span><span>O is die middelpunt. TA is 'n raaklyn by A en ∠TAB = 65°. C lê op die groot boog. Bepaal ∠ACB, ∠AOB en ∠OAB.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>∠ACB = ∠TAB = <strong>65°</strong> (raaklyn-koordstelling)</span></div>
            <div class="example-step"><span class="step-num">3</span><span>∠AOB = 2 × ∠ACB = <strong>130°</strong> (middelpunts∠ = 2 × omtreks∠)</span></div>
            <div class="example-step"><span class="step-num">4</span><span>OA = OB (radiusse), so ∠OAB = ∠OBA = (180° − 130°) ÷ 2 = <strong>25°</strong> (∠e oorkant gelyke sye)</span></div>
            <div class="example-step"><span class="step-num">5</span><span>Toets: ∠OAT = ∠OAB + ∠BAT = 25° + 65° = 90° (raaklyn ⊥ radius) ✓</span></div>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Algemene "gee-weg"-tekens vir vraagstukke</div>
            <p>
              • Twee radiusse na dieselfde koord getrek → gelykbenige driehoek, basishoeke gelyk.<br>
              • 'n Raaklyn en 'n radius wat ontmoet → 90°-hoek om in 'n reghoekige driehoek te gebruik.<br>
              • 'n Koordevierhoek wat binne 'n groter diagram versteek is → supplementêre opponerende hoeke.<br>
              • Twee koorde/raaklyne vanaf 'n buitepunt → gelyke lengtes of gelyke raaklyn-koordhoeke.
            </p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Gee altyd die rede in die standaard verkorte vorm wat jou onderwyser/nasiener verwag — 'n korrekte hoek sonder 'n rede verloor gewoonlik punte.</span></div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Bewys met x: O is die middelpunt en ∠OAB = x. Bewys dat ∠ACB = 90° − x</div><div class="mf-fig" data-fig='{"t":"geo","w":210,"h":210,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.598,-1.5],"B":[2.598,-1.5],"C":[-0.521,2.954]},"circ":[["O",3]],"dots":["O"],"seg":[["C","A"],["C","B"],["A","B"],["O","A","ac"],["O","B","ac"]],"ang":[["O","A","B","x","hl",24],["A","C","B","?","gn",18]],"nolab":[],"lab":{"A":"sw","B":"se","C":"n","O":"n"}}'></div><div class="example-step"><span class="step-num">1</span><span>OA = OB (radiusse), dus ∠OBA = x (∠e teenoor gelyke sye).</span></div><div class="example-step"><span class="step-num">2</span><span>∠AOB = 180° − 2x (som van ∠e van △).</span></div><div class="example-step"><span class="step-num">3</span><span>∠ACB = ½∠AOB = 90° − x (∠ by middelpunt = 2 × ∠ by omtrek).</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Twee kort meetkundeprobleme</div><div class="example-step"><span class="step-num">1</span><span>Die hoeklyne van koordevierhoek ABCD ontmoet by E. ∠BAC = 30° en ∠ABD = 50°. In △ABE is ∠BEC = 30° + 50° = 80° (buite ∠ van △).</span></div><div class="example-step"><span class="step-num">2</span><span>ABCD is ’n koordevierhoek met ∠A = 2y + 10° en ∠C = 3y. Dan is 2y + 10° + 3y = 180° (teenoorst ∠e van koordevierhoek).</span></div><div class="example-step"><span class="step-num">3</span><span>5y = 170°, dus y = 34°.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Hoekjagtery-vraagstuk-deurloop</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Voer die middelpuntshoek Ô in (in terme van 'n veranderlike x, as 'n aantal grade per eenheid x) om 'n volledige gekettingde vraagstuk stap-vir-stap opgelos te sien.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">x (°)</div><input id="g11c8t4x" type="number" value="35" min="1" max="89" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g11c8t4Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Jag hoeke</button>
            </div>
            <div id="g11c8t4Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function gv(id){return parseFloat(document.getElementById(id).value);}
              function calc(){
                const x=gv('g11c8t4x');
                const out=document.getElementById('g11c8t4Out');
                if(isNaN(x)||x<=0||x>=90){out.innerHTML='<span style="color:#fca5a5;">Voer x streng tussen 0° en 90° in.</span>';return;}
                const central=2*x;
                const cyclicOpp=180-central;
                const extAngle=central;
                let html='<span style="color:rgba(221,225,240,0.62);">Stap 1: ∠ by omtrek = x = '+x+'° (gegee)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Stap 2: middelpunts-∠O = 2 × x = '+central+'° (∠ by middelpunt = 2 × ∠ by omtrek)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Stap 3: as hierdie middelpuntshoek binne ’n koordevierhoek-tipe figuur ABPO lê, is die opponerende ∠ = 180° − '+central+'° = '+cyclicOpp+'° (opp ∠e koordevierhoek)</span><br>';
                html+='<span style="color:#6ee7b7;">Stap 4: buitehoek by die aangrensende hoekpunt = '+extAngle+'° (buite-∠ koordevierhoek = binne-opp ∠)</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);font-size:12px;">Dit weerspieël die ketting van redenasie wat in multi-stap vraagstukke gebruik word — elke nuwe hoek hang af van die een voor dit.</span>';
                out.innerHTML=html;
              }
              document.getElementById('g11c8t4x').addEventListener('keydown',e=>{if(e.key==='Enter')calc();});
              document.getElementById('g11c8t4Btn').addEventListener('click',calc);
              calc();
            })();
            </script>
          </div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "In 'n vraagstuk word twee radiusse OA en OB na koord AB getrek. Driehoek OAB is:",
          options: ["Gelykbenig (OA = OB, albei radiusse)", "Altyd gelyksydig", "Altyd reghoekig by O", "Skalene"],
          answer: 0,
          topic: "Sirkelmeetkunde-vraagstukke"
        },
        {
          type: "mc",
          text: "O is die middelpunt, Ô = 2x. Die ingeskrewe hoek op dieselfde boog, by die omtrek, is gelyk aan:",
          options: ["x", "2x", "180 − 2x", "90 − x"],
          answer: 0,
          topic: "Sirkelmeetkunde-vraagstukke"
        },
        {
          type: "input",
          text: "ABCD is 'n koordevierhoek met ∠A = 3y en ∠C = 2y + 30°. Los op vir y.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":310,\"h\":230,\"view\":[-6.6,-3.9,6.6,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.898,-0.776],\"B\":[1.5,-2.598],\"C\":[2.898,0.776],\"D\":[-0.776,2.898]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"ang\":[[\"B\",\"A\",\"D\",\"\",\"gn\",16],[\"D\",\"C\",\"B\",\"\",\"or\",16]],\"nolab\":[\"O\"],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"e\",\"D\":\"n\"},\"txt\":[[-3.5,-1.7,\"3y\",\"gn\",\"end\"],[3.4,1.6,\"2y + 30°\",\"or\",\"start\"]]}'></div>",
          answer: "30",
          topic: "Sirkelmeetkunde-vraagstukke"
        },
        {
          type: "mc",
          text: "Die korrekte rede om te gee vir 'opponerende hoeke van 'n koordevierhoek is supplementêr' in 'n bewys, is:",
          options: ["opp ∠e koordevierhoek", "∠e in dieselfde segment", "raaklyn ⊥ radius", "buite-∠ van driehoek"],
          answer: 0,
          topic: "Sirkelmeetkunde-vraagstukke"
        },
        {
          type: "mc",
          text: "PT is 'n raaklyn by T, en TA is 'n koord. As die raaklyn-koordhoek by T 48° is, is die ingeskrewe hoek in die tussensegment:<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"T\":[0,-3],\"A\":[2.719,1.268],\"B\":[-2.819,1.026],\"P\":[3.7,-3],\"S\":[-3.7,-3]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"S\",\"P\",\"ac\"],[\"T\",\"A\"],[\"T\",\"B\"],[\"A\",\"B\"]],\"ang\":[[\"P\",\"T\",\"A\",\"48°\",\"gn\",20],[\"T\",\"B\",\"A\",\"?\",\"or\",18]],\"nolab\":[\"O\",\"B\",\"S\"],\"lab\":{\"T\":\"s\",\"A\":\"ne\",\"B\":\"w\",\"P\":\"s\"}}'></div>",
          options: ["48°", "96°", "132°", "42°"],
          answer: 0,
          topic: "Sirkelmeetkunde-vraagstukke"
        },
        {
          type: "input",
          text: "In 'n vraagstuk is ∠BAC = 40° (hoek by omtrek op boog BC) en ∠ACD = 25° (hoek by omtrek op boog AD, met ABCD 'n koordevierhoek en diagonale wat binne ontmoet). Gebruik die buitehoek van die driehoek wat deur die diagonale gevorm word om die hoek tussen koorde AC en BD te bereken, aan die kant wat ∠BAC en ∠ACD bevat (d.w.s. die buitehoek van die gevormde driehoek).<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":240,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.598,1.5],\"B\":[-1.928,-2.298],\"C\":[1.928,-2.298],\"D\":[-0.521,2.954]},\"circ\":[[\"O\",3]],\"dots\":[],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"],[\"B\",\"D\",\"hl\"]],\"ang\":[[\"B\",\"A\",\"C\",\"40°\",\"gn\",26],[\"A\",\"C\",\"D\",\"25°\",\"or\",34]],\"nolab\":[\"O\"],\"lab\":{\"A\":\"nw\",\"B\":\"sw\",\"C\":\"se\",\"D\":\"n\"}}'></div>",
          answer: "65",
          topic: "Sirkelmeetkunde-vraagstukke"
        },
        {
          type: "input",
          text: "PQ is 'n deursnee van 'n sirkel met middelpunt O, en R is 'n punt op die sirkel sodat PR = RQ. As ∠RPQ = 2y, bepaal die waarde van y. (Wenk: kombineer die halfsirkelstelling met die gelykbenige driehoek PRQ.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"P\":[-3,0],\"Q\":[3,0],\"R\":[0,3]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"P\",\"Q\",\"ac\"],[\"P\",\"R\"],[\"R\",\"Q\"]],\"ang\":[[\"Q\",\"P\",\"R\",\"2y\",\"gn\",24]],\"tick\":[[\"P\",\"R\",1],[\"R\",\"Q\",1]],\"nolab\":[],\"lab\":{\"P\":\"w\",\"Q\":\"e\",\"R\":\"n\",\"O\":\"s\"}}'></div>",
          answer: "22.5",
          altAnswers: ["22,5"],
          topic: "Sirkelmeetkunde-vraagstukke"
        },
        { type: "input", text: "O is die middelpunt van die sirkel en ST is 'n raaklyn by A. Die hoek tussen die raaklyn en koord AB is 64°, en C lê op die groot boog.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":240,\"pts\":{\"O\":[0,0],\"A\":[0,-3],\"B\":[2.364,1.847],\"C\":[-2.819,1.026],\"S\":[-3,-3],\"T\":[4,-3]},\"circ\":[[\"O\",3]],\"seg\":[[\"S\",\"T\"],[\"A\",\"B\"],[\"C\",\"A\"],[\"C\",\"B\"],[\"O\",\"A\",\"mu dash\"],[\"O\",\"B\",\"mu dash\"]],\"ang\":[[\"T\",\"A\",\"B\",\"64°\"],[\"B\",\"O\",\"A\",\"?\",\"ac\",14]],\"dots\":[\"O\"],\"lab\":{\"A\":\"s\",\"T\":\"s\",\"S\":\"s\"}}'></div>Bereken ∠AOB. (°)", answer: "128", topic: "Sirkelmeetkunde-vraagstukke" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"pts\":{\"O\":[0,0],\"A\":[-2.598,-1.5],\"C\":[2.598,-1.5],\"B\":[-0.521,2.954]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"B\",\"A\"],[\"B\",\"C\"],[\"A\",\"C\"],[\"O\",\"A\",\"ac\"],[\"O\",\"C\",\"ac\"]],\"ang\":[[\"A\",\"B\",\"C\",\"x\",\"gn\",18],[\"O\",\"A\",\"C\",\"?\",\"hl\",22]],\"lab\":{\"O\":\"n\",\"A\":\"sw\",\"C\":\"se\",\"B\":\"n\"},\"view\":[-3.9,-3.9,3.9,3.9],\"w\":200,\"h\":200}'></div>O is die middelpunt van die sirkel en A, B, C lê daarop, met ∠ABC = x. Bewys dat ∠OAC = 90° − x.", answer: "proof", steps: [{"s":"∠AOC = 2x","r":"centre"},{"s":"OA = OC","r":"radii"},{"s":"∠OAC = ∠OCA","r":"isos","d":[1]},{"s":"2∠OAC + 2x = 180°","r":"sumtri","d":[0,2]},{"s":"∠OAC = 90° − x","r":"above","d":[3]}], extra: ["∠AOC = x","OA = AC"], reasons: ["centre","radii","isos","sumtri","sameseg","cyclic","strline","above"], topic: "Sirkelmeetkunde-vraagstukke" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":230,\"h\":200,\"view\":[-3.9,-3.9,5.1,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.598,1.5],\"B\":[-1.928,-2.298],\"C\":[2.298,-1.928],\"D\":[1.928,2.298],\"E\":[4.411,-1.743]},\"circ\":[[\"O\",3]],\"nolab\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"B\",\"E\"],[\"C\",\"D\"],[\"D\",\"A\"]],\"ang\":[[\"B\",\"A\",\"D\",\"\",\"gn\",18],[\"D\",\"C\",\"E\",\"\",\"gn\",18]],\"lab\":{\"A\":\"w\",\"B\":\"sw\",\"C\":\"s\",\"D\":\"ne\",\"E\":\"e\"}}'></div>ABCD is 'n koordevierhoek en BC word verleng tot by E. Bewys dat ∠DCE = ∠A.", answer: "proof", steps: [{"s":"∠A + ∠BCD = 180°","r":"cyclic"},{"s":"∠BCD + ∠DCE = 180°","r":"strline"},{"s":"∠DCE = ∠A","r":"above","d":[0,1]}], extra: ["∠DCE = ∠B","∠A = ∠BCD"], reasons: ["cyclic","strline","sameseg","centre","vertopp","tanchord","above"], topic: "Sirkelmeetkunde-vraagstukke" }
      ]
    },
    {
      id: 804,
      chapter: 8,
      name: "Eksamineerbare sirkelstellingbewyse",
      fullName: "Bewys van die vier eksamineerbare sirkelstellings: gegee, konstruksie, bewerings en redes",
      lesson: {
        heading: "Eksamineerbare sirkelstellingbewyse",
        sub: "Hoofstuk 8 · Onderwerp 5",
        body: `
          <p>Graad 11 en 12 Vraestel 2 vra dikwels dat jy <strong>een van vier sirkelstellings bewys</strong> (ongeveer 5–6 punte). Punte gaan na die konstruksie, elke bewering met sy rede, en die gevolgtrekking. Skryf <strong>Gegee</strong>, <strong>Te bewys (TB)</strong>, die <strong>konstruksie</strong>, en dan die bewys.</p><div class="example-box"><div class="example-box-title">✏️ Stelling 1: die lyn vanaf die middelpunt loodreg op ’n koord halveer die koord</div><div class="mf-fig" data-fig='{"t":"geo","w":190,"h":190,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"M":[0,-1.5]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["O","M","ac"],["O","A","dash"],["O","B","dash"]],"ra":[["O","M","B"]],"lab":{"M":"s","O":"n"}}'></div><p><strong>Gegee:</strong> Sirkel met middelpunt O; OM ⊥ koord AB.<br><strong>TB:</strong> AM = MB<br><strong>Konstruksie:</strong> Verbind OA en OB.</p><div class="example-step"><span class="step-num">1</span><span>In △OMA en △OMB: OA = OB <em>[radiusse]</em></span></div><div class="example-step"><span class="step-num">2</span><span>∠OMA = ∠OMB = 90° <em>[gegee]</em></span></div><div class="example-step"><span class="step-num">3</span><span>OM = OM <em>[gemeen]</em></span></div><div class="example-step"><span class="step-num">4</span><span>△OMA ≡ △OMB <em>[RSS]</em></span></div><div class="example-step"><span class="step-num">5</span><span>AM = MB <em>[≡ △e]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Stelling 2: die middelpuntshoek is twee keer die omtrekshoek</div><div class="mf-fig" data-fig='{"t":"geo","w":190,"h":190,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.5981,-1.5],"B":[2.5981,-1.5],"C":[0,3],"D":[0,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["C","A"],["C","B"],["O","A","ac"],["O","B","ac"],["C","D","dash"]],"lab":{"D":"s","O":"e"}}'></div><p><strong>Gegee:</strong> Sirkel met middelpunt O; boog AB onderspan ∠AOB by die middelpunt en ∠ACB by die omtrek.<br><strong>TB:</strong> ∠AOB = 2∠ACB<br><strong>Konstruksie:</strong> Trek CO en verleng dit tot by D.</p><div class="example-step"><span class="step-num">1</span><span>OA = OC, dus ∠OAC = ∠OCA <em>[radiusse; ∠e teenoor gelyke sye]</em></span></div><div class="example-step"><span class="step-num">2</span><span>∠AOD = ∠OAC + ∠OCA = 2∠OCA <em>[buite-∠ van △]</em></span></div><div class="example-step"><span class="step-num">3</span><span>Net so ∠BOD = 2∠OCB <em>[dieselfde redes]</em></span></div><div class="example-step"><span class="step-num">4</span><span>∠AOB = ∠AOD + ∠BOD = 2(∠OCA + ∠OCB) = 2∠ACB <em>[uit bostaande]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Stelling 3: die teenoorstaande hoeke van ’n koordevierhoek is supplementêr</div><div class="mf-fig" data-fig='{"t":"geo","w":190,"h":190,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[-2.8191,-1.0261],"B":[2.2981,-1.9284],"C":[2.2981,1.9284],"D":[-1.9284,2.2981]},"circ":[["O",3]],"dots":["O"],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["O","B","ac"],["O","D","ac"]],"lab":{"O":"w"}}'></div><p><strong>Gegee:</strong> ABCD is ’n koordevierhoek in ’n sirkel met middelpunt O.<br><strong>TB:</strong> ∠A + ∠C = 180°<br><strong>Konstruksie:</strong> Trek OB en OD.</p><div class="example-step"><span class="step-num">1</span><span>Ô₁ (teenoor ∠A) = 2∠A <em>[midpts-∠ = 2 × omtreks-∠]</em></span></div><div class="example-step"><span class="step-num">2</span><span>Ô₂ (teenoor ∠C) = 2∠C <em>[midpts-∠ = 2 × omtreks-∠]</em></span></div><div class="example-step"><span class="step-num">3</span><span>Ô₁ + Ô₂ = 360° <em>[∠e om ’n punt]</em></span></div><div class="example-step"><span class="step-num">4</span><span>2∠A + 2∠C = 360°, dus ∠A + ∠C = 180° <em>[uit bostaande]</em></span></div></div><div class="example-box"><div class="example-box-title">✏️ Stelling 4: die raaklyn-koordstelling</div><div class="mf-fig" data-fig='{"t":"geo","w":200,"h":200,"view":[-3.9,-3.9,3.9,3.9],"pts":{"O":[0,0],"A":[0,-3],"B":[2.2981,1.9284],"C":[-2.8191,1.0261],"F":[0,3],"D":[-3.7,-3],"E":[3.7,-3]},"circ":[["O",3]],"dots":["O"],"seg":[["D","E","ac"],["A","B"],["A","C"],["C","B"],["A","F","dash"],["F","B","dash"]],"lab":{"A":"s","D":"s","E":"s","F":"n","O":"w"}}'></div><p><strong>Gegee:</strong> DAE is ’n raaklyn by A; koord AB; C op die sirkel.<br><strong>TB:</strong> ∠BAE = ∠ACB<br><strong>Konstruksie:</strong> Trek middellyn AOF en verbind FB.</p><div class="example-step"><span class="step-num">1</span><span>∠FAE = 90° <em>[raakl ⊥ radius]</em></span></div><div class="example-step"><span class="step-num">2</span><span>∠FBA = 90° <em>[∠ in halwe sirkel]</em></span></div><div class="example-step"><span class="step-num">3</span><span>∠F + ∠FAB = 90° <em>[som van ∠e van △]</em></span></div><div class="example-step"><span class="step-num">4</span><span>∠FAB + ∠BAE = 90°, dus ∠BAE = ∠F <em>[uit bostaande]</em></span></div><div class="example-step"><span class="step-num">5</span><span>∠F = ∠ACB <em>[∠e in dieselfde segm]</em></span></div><div class="example-step"><span class="step-num">6</span><span>∠BAE = ∠ACB <em>[uit bostaande]</em></span></div></div><div class="tip-box"><span class="tip-icon">💡</span><span>Die konstruksie verdien op sigself ’n punt. Leer dit saam met die stelling: OA en OB vir stelling 1; CO verleng vir stelling 2; OB en OD vir stelling 3; middellyn AOF vir stelling 4.</span></div>
        `
      },
      questions: [
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":190,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.5981,-1.5],\"B\":[2.5981,-1.5],\"M\":[0,-1.5]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"O\",\"M\",\"ac\"],[\"O\",\"A\",\"dash\"],[\"O\",\"B\",\"dash\"]],\"ra\":[[\"O\",\"M\",\"B\"]],\"lab\":{\"M\":\"s\",\"O\":\"n\"}}'></div>O is die middelpunt van die sirkel en OM ⊥ AB. Bewys dat AM = MB.", "answer": "proof", "steps": [{"s": "OA = OB", "r": "radii"}, {"s": "∠OMA = ∠OMB = 90°", "r": "given"}, {"s": "OM = OM", "r": "common"}, {"s": "△OMA ≡ △OMB", "r": "RHS", "d": [0, 1, 2]}, {"s": "AM = MB", "r": "congr", "d": [3]}], "extra": ["∠OAM = 90°", "AM = OM"], "reasons": ["radii", "given", "common", "RHS", "SAS", "congr", "isos", "above"], "topic": "Eksamineerbare sirkelstellingbewyse"},
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":190,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.5981,-1.5],\"B\":[2.5981,-1.5],\"C\":[0,3],\"D\":[0,-3]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"C\",\"A\"],[\"C\",\"B\"],[\"O\",\"A\",\"ac\"],[\"O\",\"B\",\"ac\"],[\"C\",\"D\",\"dash\"]],\"lab\":{\"D\":\"s\",\"O\":\"e\"}}'></div>O is die middelpunt. CO is verleng tot by D. Bewys dat ∠AOB = 2∠ACB.", "answer": "proof", "steps": [{"s": "OA = OC", "r": "radii"}, {"s": "∠OAC = ∠OCA", "r": "isos", "d": [0]}, {"s": "∠AOD = 2∠OCA", "r": "extri", "d": [1]}, {"s": "OB = OC, dus ∠OBC = ∠OCB", "r": "isos"}, {"s": "∠BOD = 2∠OCB", "r": "extri", "d": [3]}, {"s": "∠AOB = 2(∠OCA + ∠OCB) = 2∠ACB", "r": "above", "d": [2, 4]}], "extra": ["∠AOB = ∠ACB", "OA = AC"], "reasons": ["radii", "isos", "extri", "sumtri", "centre", "sameseg", "above"], "topic": "Eksamineerbare sirkelstellingbewyse"},
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":190,\"h\":190,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.8191,-1.0261],\"B\":[2.2981,-1.9284],\"C\":[2.2981,1.9284],\"D\":[-1.9284,2.2981]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"O\",\"B\",\"ac\"],[\"O\",\"D\",\"ac\"]],\"lab\":{\"O\":\"w\"}}'></div>ABCD is ’n koordevierhoek en O is die middelpunt. Bewys dat ∠A + ∠C = 180°.", "answer": "proof", "steps": [{"s": "Ô₁ = 2∠A", "r": "centre"}, {"s": "Ô₂ = 2∠C", "r": "centre"}, {"s": "Ô₁ + Ô₂ = 360°", "r": "rndpt"}, {"s": "∠A + ∠C = 180°", "r": "above", "d": [0, 1, 2]}], "extra": ["∠A = ∠C", "Ô₁ = ∠A"], "reasons": ["centre", "rndpt", "cyclic", "sameseg", "strline", "above"], "topic": "Eksamineerbare sirkelstellingbewyse"},
        {"type": "proof", "text": "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":200,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[0,-3],\"B\":[2.2981,1.9284],\"C\":[-2.8191,1.0261],\"F\":[0,3],\"D\":[-3.7,-3],\"E\":[3.7,-3]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"D\",\"E\",\"ac\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"C\",\"B\"],[\"A\",\"F\",\"dash\"],[\"F\",\"B\",\"dash\"]],\"lab\":{\"A\":\"s\",\"D\":\"s\",\"E\":\"s\",\"F\":\"n\",\"O\":\"w\"}}'></div>DAE is ’n raaklyn by A en AOF is ’n middellyn. Bewys dat ∠BAE = ∠ACB.", "answer": "proof", "steps": [{"s": "∠FAE = 90°", "r": "tanrad"}, {"s": "∠FBA = 90°", "r": "semic"}, {"s": "∠F + ∠FAB = 90°", "r": "sumtri", "d": [1]}, {"s": "∠BAE = ∠F", "r": "above", "d": [0, 2]}, {"s": "∠F = ∠ACB", "r": "sameseg"}, {"s": "∠BAE = ∠ACB", "r": "above", "d": [3, 4]}], "extra": ["∠FAB = ∠ACB", "AB = FB"], "reasons": ["tanrad", "semic", "sumtri", "sameseg", "centre", "cyclic", "above"], "topic": "Eksamineerbare sirkelstellingbewyse"},
        {"type": "mc", "text": "Watter konstruksie word gebruik om die raaklyn-koordstelling te bewys?", "options": ["Trek ’n middellyn vanaf die raakpunt en verbind dit met die koord", "Verbind die middelpunt met die middelpunt van die koord", "Verleng die koord tot dit die raaklyn ontmoet", "Geen konstruksie is nodig nie"], "answer": 0, "topic": "Eksamineerbare sirkelstellingbewyse"},
        {"type": "mc", "text": "In die bewys dat die lyn vanaf die middelpunt ⊥ koord die koord halveer, is die driehoeke kongruent volgens:", "options": ["SHS", "RSS", "HHS", "SSS"], "answer": 1, "topic": "Eksamineerbare sirkelstellingbewyse"},
        {"type": "mc", "text": "Die bewys van ‘midpts-∠ = 2 × omtreks-∠’ gebruik hoofsaaklik:", "options": ["Gelykbenige driehoeke en die buitehoek van ’n driehoek", "Parallelle lyne", "Gelykvormige driehoeke", "Die raaklyn-koordstelling"], "answer": 0, "topic": "Eksamineerbare sirkelstellingbewyse"}
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 8-werkboek — Euklidiese Meetkunde (Sirkelmeetkunde)",
    questions: [
      {
        number: 1,
        text: "O is die middelpunt van die sirkel. A, B, C, D is punte op die sirkel. ∠AOB = 136°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":230,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-2.782,-1.124],\"B\":[2.782,-1.124],\"C\":[2.984,-0.314],\"D\":[-0.261,2.989]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"O\",\"A\",\"ac\"],[\"O\",\"B\",\"ac\"],[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"mu\"]],\"ang\":[[\"A\",\"O\",\"B\",\"\",\"hl\",13]],\"nolab\":[],\"lab\":{\"A\":\"w\",\"B\":\"se\",\"C\":\"e\",\"D\":\"n\",\"O\":\"n\"},\"txt\":[[0,-2.1,\"136°\",\"hl\"]]}'></div>",
        parts: [
          { label: "a", text: "Bereken ∠ACB. Gee 'n rede.", marks: 2 },
          { label: "b", text: "As ABCD 'n koordevierhoek is en ∠ABC = 104°, bereken ∠ADC.", marks: 2 },
          { label: "c", text: "Bereken die buitehoek van ABCD by D.", marks: 2 }
        ]
      },
      {
        number: 2,
        text: "Bewys dat die hoek wat deur 'n deursnee by die omtrek onderspan word, 90° is. (Gebruik die stelling dat die middelpuntshoek dubbel die omtrekshoek is.)<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":210,\"h\":210,\"view\":[-3.9,-3.9,3.9,3.9],\"pts\":{\"O\":[0,0],\"A\":[-3,0],\"B\":[3,0],\"C\":[1.5,2.598]},\"circ\":[[\"O\",3]],\"dots\":[\"O\"],\"seg\":[[\"A\",\"B\",\"ac\"],[\"A\",\"C\"],[\"C\",\"B\"]],\"nolab\":[],\"lab\":{\"A\":\"w\",\"B\":\"e\",\"C\":\"ne\",\"O\":\"s\"}}'></div>",
        parts: [
          { label: "a", text: "Stel die gegewe inligting duidelik.", marks: 1 },
          { label: "b", text: "Skryf die volledige bewys.", marks: 5 }
        ]
      },
      {
        number: 3,
        text: "In die figuur is PT 'n raaklyn aan die sirkel by T, en PQR is 'n sekans. PT = 8 cm en PQ = 4 cm.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":220,\"view\":[-1.6,-4.6,17.6,9.6],\"pts\":{\"P\":[0,0],\"Q\":[4,0],\"R\":[16,0],\"O\":[10,2.5],\"T\":[4.8,6.4]},\"circ\":[[\"O\",6.5]],\"nolab\":[\"O\"],\"seg\":[[\"P\",\"R\"],[\"P\",\"T\",\"ac\"]],\"lab\":{\"P\":\"w\",\"Q\":\"ne\",\"R\":\"se\",\"T\":\"nw\"},\"txt\":[[1.9,3.8000000000000003,\"8 cm\",\"ac\",\"end\"],[1.6,-1.6,\"4 cm\",\"len\"]]}'></div>",
        parts: [
          { label: "a", text: "(Ekstra, buite KABV) Gebruik die raaklyn-sekansverwantskap PT² = PQ × PR om PR te bereken.", marks: 3 },
          { label: "b", text: "Bereken QR.", marks: 1 }
        ]
      },
      { number: 4, text: "<strong>Eksamenstyl-vraag</strong> — O is die middelpunt van ’n sirkel. A, B, C en D lê in daardie volgorde op die sirkel, dus is ABCD ’n koordevierhoek. Boog BCD onderspan ∠BOD = 140° by die middelpunt. TD is ’n raaklyn aan die sirkel by D, met T aan dieselfde kant van BD as A, en ∠ABD = 55°. Gee redes vir alle bewerings.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":300,\"h\":270,\"pts\":{\"O\":[0,0],\"A\":[0.0,5.0],\"B\":[-4.698,-1.71],\"C\":[-0.0,-5.0],\"D\":[4.698,-1.71],\"T\":[6.066,2.049],\"S\":[3.843,-4.059]},\"circ\":[[\"O\",5]],\"seg\":[[\"A\",\"B\"],[\"A\",\"D\"],[\"B\",\"D\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"O\",\"B\",\"mu\"],[\"O\",\"D\",\"mu\"],[\"S\",\"T\",\"ac\"]],\"ang\":[[\"B\",\"O\",\"D\",\"140°\",\"gn\",16],[\"A\",\"B\",\"D\",\"55°\",\"or\",20]],\"dots\":[\"O\"],\"nolab\":[\"S\"],\"lab\":{\"O\":\"n\",\"A\":\"n\",\"B\":\"w\",\"C\":\"s\",\"D\":\"se\",\"T\":\"e\"}}'></div>", parts: [{ label: "a", text: "Bereken ∠BAD.", marks: 2 }, { label: "b", text: "Bereken ∠BCD.", marks: 2 }, { label: "c", text: "Bereken ∠TDA.", marks: 2 }, { label: "d", text: "Bereken ∠ADB.", marks: 2 }, { label: "e", text: "Bewys dat AB = AD.", marks: 2 }, { label: "f", text: "Stel die stelling oor die lyn wat vanaf die middelpunt van ’n sirkel loodreg op ’n koord getrek word.", marks: 2 }, { label: "g", text: "’n Sirkel het ’n radius van 13 cm. Bereken die afstand van die middelpunt na ’n koord met ’n lengte van 24 cm.", marks: 3 }] }
    ],
    answers: {
      1: {
        a: "∠ACB = 68° (∠ by omtrek = ½ middelpunts-∠, dieselfde boog AB)",
        b: "∠ADC = 180° − 104° = 76° (opp ∠e van koordevierhoek)",
        c: "Buite-∠ by D = binne-opponerende ∠ = ∠ABC = 104°"
      },
      2: {
        a: "Gegee: AB is 'n deursnee; C is enige punt op die sirkel (op die groter boog); O is die middelpunt",
        b: "∠AOB = 180° (AB is 'n deursnee, 'n reguit lyn); ∠ACB = ½∠AOB = ½(180°) = 90° (∠ by omtrek = ½ middelpunts-∠)"
      },
      3: {
        a: "8² = 4 × PR → PR = 64/4 = 16 cm",
        b: "QR = PR − PQ = 16 − 4 = 12 cm"
      },
      4: { a: "∠BAD = ½ × 140° = 70° (middelpuntshoek = 2 × omtrekshoek)", b: "∠BCD = 180° − 70° = 110° (teenoorstaande hoeke van ’n koordevierhoek)", c: "∠TDA = ∠ABD = 55° (raaklyn-koordstelling: hoek tussen raaklyn en koord = hoek in die teenoorstaande segment)", d: "∠ADB = 180° − 70° − 55° = 55° (som van die hoeke van ’n driehoek)", e: "∠ABD = ∠ADB = 55°, dus AD = AB (sye teenoor gelyke hoeke)", f: "Die lyn vanaf die middelpunt loodreg op ’n koord halveer die koord", g: "Die helfte van die koord is 12 cm; d = √(13² − 12²) = √25 = 5 cm (lyn vanaf middelpunt ⊥ koord halveer dit; Pythagoras)" }
    }
  }
});
