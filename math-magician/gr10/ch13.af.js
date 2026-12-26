// Math Magician — Graad 10, Hoofstuk 13
// Meting

MathMagician.registerChapter(13, {
  topics: [
    {
      id: 1300,
      chapter: 13,
      name: "Oppervlakte & oppervlak",
      fullName: "Oppervlakte van veelhoeke, oppervlak van prismas, silinders, piramides, keëls, en sfere",
      lesson: {
        heading: "Oppervlakte en oppervlak",
        sub: "Hoofstuk 13 · Onderwerp 1",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Oppervlakte van 2D-vorms</div>
            <p>
              <strong>Reghoek:</strong> A = l × b<br>
              <strong>Driehoek:</strong> A = ½bh<br>
              <strong>Parallelogram:</strong> A = b × h<br>
              <strong>Trapesium:</strong> A = ½(a+b)×h<br>
              <strong>Sirkel:</strong> A = πr²
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Oppervlak (SA) van 3D-voorwerpe</div>
            <p>
              <strong>Regte prisma:</strong> SA = 2 × (oppervlakte van basis) + omtrek van basis × hoogte<br>
              <strong>Silinder:</strong> SA = 2πr² + 2πrh<br>
              <strong>Keël:</strong> SA = πr² + πrl (waar l = skuinshoogte = √(r²+h²))<br>
              <strong>Sfeer:</strong> SA = 4πr²<br>
              <strong>Vierkantige piramide:</strong> SA = basis² + 4 × (½ × basis × skuinshoogte)
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"solid","kind":"cuboid","w":160,"h":140,"bw":70,"hh":50,"ox":26,"oy":20,"cap":"prisma"}'></div><div class="mf-fig" data-fig='{"t":"solid","kind":"triprism","w":160,"h":140,"bw":70,"hh":50,"ox":26,"oy":20,"cap":"driehoekige prisma"}'></div><div class="mf-fig" data-fig='{"t":"solid","kind":"cylinder","w":150,"h":150,"cap":"silinder"}'></div><div class="mf-fig" data-fig='{"t":"solid","kind":"cone","w":150,"h":150,"cap":"keël"}'></div><div class="mf-fig" data-fig='{"t":"solid","kind":"sphere","w":150,"h":150,"cap":"sfeer"}'></div></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Silinder-SA</div>
            <p>Silinder: r = 4 cm, h = 10 cm<br>
            SA = 2π(4)² + 2π(4)(10)<br>
            = 32π + 80π = 112π ≈ 351.86 cm²</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Driehoekige prisma: die basis is ’n reghoekige driehoek met kort sye 3 cm en 4 cm, en die prisma is 12 cm lank</div><div class="mf-fig" data-fig='{"t":"solid","kind":"triprism","w":260,"h":170,"bw":88,"hh":66,"ox":76,"oy":34,"apex":0,"labels":{"l":"4 cm","b":"12 cm","h":"3 cm"}}'></div><div class="example-step"><span class="step-num">1</span><span>Bepaal eers die derde sy van die driehoek: √(3² + 4²) = 5 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>Die drie syvlakke is die laterale oppervlakte: omtrek × lengte = (3 + 4 + 5) × 12 = 144 cm².</span></div><div class="example-step"><span class="step-num">3</span><span>Tel die twee driehoeke by vir die totaal: 144 + 2 × (½ × 3 × 4) = 156 cm².</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal die hoogte uit die buite-oppervlakte: ’n silinder met r = 3 cm en SA = 84π cm²</div><div class="example-step"><span class="step-num">1</span><span>Vervang: 84π = 2π(3)² + 2π(3)h = 18π + 6πh.</span></div><div class="example-step"><span class="step-num">2</span><span>Deel elke term deur π: 84 = 18 + 6h, dus 6h = 66.</span></div><div class="example-step"><span class="step-num">3</span><span>h = 11 cm.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Die afstand om ’n sirkel (sy omtrek) is 2πr, en om ’n halfsirkel is dit πr. Vir ’n saamgestelde vorm, tel net die rande aan die buitekant op.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Oppervlak-Berekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Kies 'n 3D-vorm en voer sy afmetings in — kry die volledige oppervlak-berekening.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Vorm</div>
                <select id="g10c13shape"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="cylinder">Silinder</option>
                  <option value="cone">Keël</option>
                  <option value="sphere">Sfeer</option>
                  <option value="rect_prism">Reghoekige Prisma</option>
                </select>
              </div>
              <div id="g10c13inputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <button id="g10c13Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g10c13Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function inp(id,label,val){return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div><input id="'+id+'" type="number" value="'+val+'" min="0.01" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';}
              function f(n){return n.toFixed(2);}
              function buildInputs(){
                const s=document.getElementById('g10c13shape').value;
                const c=document.getElementById('g10c13inputs');
                if(s==='cylinder') c.innerHTML=inp('g10c13r','Radius (r)','4')+inp('g10c13h','Hoogte (h)','10');
                else if(s==='cone') c.innerHTML=inp('g10c13r','Radius (r)','3')+inp('g10c13h','Hoogte (h)','4');
                else if(s==='sphere') c.innerHTML=inp('g10c13r','Radius (r)','5');
                else c.innerHTML=inp('g10c13l','Lengte (l)','6')+inp('g10c13w','Breedte (w)','4')+inp('g10c13h','Hoogte (h)','3');
                ['g10c13r','g10c13h','g10c13l','g10c13w'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              }
              function val(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              function calc(){
                const s=document.getElementById('g10c13shape').value;
                const out=document.getElementById('g10c13Out');
                let SA,formula,working;
                if(s==='cylinder'){
                  const r=val('g10c13r'),h=val('g10c13h');
                  if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe waardes in.</span>';return;}
                  SA=2*π*r*r+2*π*r*h;
                  formula='SA = 2πr² + 2πrh';
                  working='= 2π('+r+')² + 2π('+r+')('+h+') = '+f(2*π*r*r)+' + '+f(2*π*r*h);
                } else if(s==='cone'){
                  const r=val('g10c13r'),h=val('g10c13h');
                  if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe waardes in.</span>';return;}
                  const l=Math.sqrt(r*r+h*h);
                  SA=π*r*r+π*r*l;
                  formula='SA = πr² + πrl (skuinshoogte l = √(r²+h²))';
                  working='l = √('+r+'²+'+h+'²) = '+f(l)+'\\n= π('+r+')² + π('+r+')('+f(l)+') = '+f(π*r*r)+' + '+f(π*r*l);
                } else if(s==='sphere'){
                  const r=val('g10c13r');
                  if(isNaN(r)||r<=0){out.innerHTML="<span style=\\"color:#fca5a5;\\">Voer ’n positiewe radius in.</span>";return;}
                  SA=4*π*r*r;
                  formula='SA = 4πr²';
                  working='= 4π('+r+')² = '+f(4*π*r*r);
                } else {
                  const l=val('g10c13l'),w=val('g10c13w'),h=val('g10c13h');
                  if([l,w,h].some(isNaN)||[l,w,h].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe waardes in.</span>';return;}
                  SA=2*(l*w+l*h+w*h);
                  formula='SA = 2(lb + lh + bh)';
                  working='= 2('+l+'×'+w+' + '+l+'×'+h+' + '+w+'×'+h+') = 2('+f(l*w+l*h+w*h)+')';
                }
                let html='<span style="color:rgba(221,225,240,0.62);">Formule: </span><span style="color:#fcd34d;">'+formula+'</span><br>';
                working.split('\\n').forEach(line=>{ html+='<span style="color:rgba(221,225,240,0.62);">'+line+'</span><br>'; });
                html+='<span style="color:#6ee7b7;">SA = '+f(SA)+' eenhede²</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c13shape').addEventListener('change',()=>{buildInputs();});
              document.getElementById('g10c13Btn').addEventListener('click',calc);
              buildInputs();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Bereken vir 'n keël altyd eers die <strong>skuinshoogte</strong> l = √(r² + h²) — die SA-formule gebruik l, nie die vertikale hoogte h nie.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: Buite-oppervlakte van ’n boks van 4 × 3 × 2 cm en ’n silinder met r = 2 cm, h = 5 cm</div><div class="example-step"><span class="step-num">1</span><span>Boks: SA = 2(lb + lh + bh) = 2(12 + 8 + 6) = 52 cm².</span></div><div class="example-step"><span class="step-num">2</span><span>Silinder: twee sirkels 2πr² = 8π; geboë kant 2πrh = 20π.</span></div><div class="example-step"><span class="step-num">3</span><span>Totaal = 28π ≈ 88,0 cm².</span></div><div class="example-step"><span class="step-num">4</span><span>Oppervlakte-antwoorde is in vierkante eenhede (cm²).</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Buite-oppervlakte is in vierkante eenhede en volume in kubieke eenhede — sluit die korrekte eenheid in.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "'n Keël het basisradius 3 cm en skuinshoogte 5 cm. Sy geboë oppervlakte is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cone\",\"w\":220,\"h\":190,\"labels\":{\"r\":\"3 cm\",\"s\":\"5 cm\"}}'></div>",
          options: ["15π cm²", "9π cm²", "24π cm²", "45π cm²"],
          answer: 0,
          topic: "Oppervlakte & oppervlak"
        },
        {
          type: "input",
          text: "'n Reghoek het l = 8 cm en b = 5 cm. Bereken sy oppervlakte.",
          answer: "40",
          topic: "Oppervlakte & oppervlak"
        },
        {
          type: "mc",
          text: "Totale oppervlak van 'n sfeer met r = 6 cm:",
          options: ["36π cm²", "72π cm²", "144π cm²", "288π cm²"],
          answer: 2,
          topic: "Oppervlakte & oppervlak"
        },
        {
          type: "mc",
          text: "'n Regte prisma het 'n reghoekige driehoekige basis met reghoeksye 6 cm en 4 cm, en hoogte 10 cm. Sy laterale oppervlak is naaste aan:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"triprism\",\"w\":250,\"h\":170,\"bw\":96,\"hh\":64,\"ox\":70,\"oy\":34,\"apex\":0,\"labels\":{\"l\":\"6 cm\",\"b\":\"10 cm\",\"h\":\"4 cm\"}}'></div>",
          options: ["172 cm²", "200 cm²", "240 cm²", "150 cm²"],
          answer: 0,
          topic: "Oppervlakte & oppervlak"
        },
        {
          type: "input",
          text: "Silinder r = 3 cm, h = 7 cm. Bereken die geboë oppervlak in terme van π.",
          answer: "42π",
          topic: "Oppervlakte & oppervlak"
        },
        {
          type: "input",
          text: "'n Silinder het 'n totale oppervlak van 220π cm² en radius 5 cm. Bereken sy hoogte.",
          answer: "17",
          topic: "Oppervlakte & oppervlak"
        },
        {
          type: "input",
          text: "'n Trapesiumvormige tuin het parallelle sye van 8 m en 14 m, en hoogte 6 m. 'n Sirkelvormige fontein met radius 2 m word binne-in gebou. Bereken die oorblywende oppervlakte van die tuin, korrek tot 2 desimale plekke.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":170,\"pts\":{\"A\":[0,0],\"B\":[14,0],\"C\":[11,6],\"D\":[3,6],\"M\":[7,3],\"R\":[9,3],\"P\":[3,0]},\"poly\":[[\"A\",\"B\",\"C\",\"D\",\"fl\"]],\"seg\":[[\"A\",\"B\",\"ln\",null,\"14 m\"],[\"B\",\"C\"],[\"C\",\"D\",\"ln\",null,\"8 m\"],[\"D\",\"A\"],[\"D\",\"P\",\"mu dash\"],[\"M\",\"R\",\"ac\"]],\"circ\":[[\"M\",2]],\"ra\":[[\"B\",\"P\",\"D\"]],\"nolab\":[\"A\",\"B\",\"C\",\"D\",\"M\",\"R\",\"P\"],\"txt\":[[3.4,1.6,\"6 m\",\"len\",\"start\"],[8,3.3,\"2 m\",\"ac\"]]}'></div>",
          answer: "53.43",
          altAnswers: ["53,43"],
          topic: "Oppervlakte & oppervlak"
        }
      ]
    },
    {
      id: 1301,
      chapter: 13,
      name: "Volume & skaalfaktor",
      fullName: "Volume van 3D-voorwerpe en die effek van 'n skaalfaktor",
      lesson: {
        heading: "Volume en die effek van 'n skaalfaktor",
        sub: "Hoofstuk 13 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Volume van 3D-voorwerpe</div>
            <p>
              <strong>Regte prisma/silinder:</strong> V = oppervlakte van basis × hoogte<br>
              → Silinder: V = πr²h<br>
              <strong>Piramide:</strong> V = ⅓ × basisoppervlakte × hoogte<br>
              <strong>Keël:</strong> V = ⅓πr²h<br>
              <strong>Sfeer:</strong> V = (4/3)πr³
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Effek van vermenigvuldiging van 'n afmeting met k</div>
            <p>
              As alle afmetings met k vermenigvuldig word:<br>
              • <strong>Lengte</strong> skaleer met k<br>
              • <strong>Oppervlakte / oppervlak</strong> skaleer met k²<br>
              • <strong>Volume</strong> skaleer met k³<br><br>
              Dit geld slegs wanneer AL die afmetings met dieselfde faktor geskaleer word.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Skaalfaktor</div>
            <p>'n Boks het 'n volume van 24 cm³. Al die afmetings word verdubbel (k=2).<br>
            Nuwe volume = 24 × 2³ = 24 × 8 = 192 cm³<br><br>
            'n Sfeer met r = 3 cm word vergroot na r = 6 cm (k=2).<br>
            SA neem toe met faktor 4 (2²); Volume met faktor 8 (2³).</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal die radius uit die volume: ’n keël met V = 48π cm³ en h = 9 cm</div><div class="example-step"><span class="step-num">1</span><span>48π = ⅓πr² × 9 = 3πr².</span></div><div class="example-step"><span class="step-num">2</span><span>Deel deur 3π: r² = 16, dus r = 4 cm.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Van volume terug na lengte, en werklike oppervlaktes uit ’n model</div><div class="example-step"><span class="step-num">1</span><span>Lengtes in die verhouding k gee oppervlaktes in die verhouding k² en volumes in die verhouding k³.</span></div><div class="example-step"><span class="step-num">2</span><span>Twee gelykvormige liggame het volumes van 8 cm³ en 343 cm³. Neem derdemagswortels: die lengtes is in die verhouding 2 : 7.</span></div><div class="example-step"><span class="step-num">3</span><span>’n Model het ’n skaal van 1 : 50 en ’n muur van 800 cm². Die werklike muur is 800 × 50² = 2 000 000 cm².</span></div><div class="example-step"><span class="step-num">4</span><span>1 m² = 100 cm × 100 cm = 10 000 cm², dus is die muur 200 m². Net so is 1 m³ = 1 000 000 cm³.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>As net die radius van ’n silinder of keël verdriedubbel word, word die volume 3² = 9 keer so groot, want r word in die formule gekwadreer. As net die hoogte verdriedubbel word, word die volume 3 keer so groot.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Volume- &amp; Skaalfaktor-Berekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Kies 'n vorm, voer afmetings en 'n skaalfaktor in — vergelyk oorspronklike en geskaleerde volumes.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Vorm</div>
                <select id="g10c13t2shape" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="cylinder">Silinder</option>
                  <option value="cone">Keël</option>
                  <option value="sphere">Sfeer</option>
                  <option value="rect_prism">Regh. Prisma</option>
                  <option value="pyramid">Vk. Piramide</option>
                </select>
              </div>
              <div id="g10c13t2inputs" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Skaalfaktor k</div><input id="g10c13t2k" type="number" value="2" step="0.5" min="0.1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c13t2Btn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g10c13t2Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function inp(id,label,val){return '<div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">'+label+'</div><input id="'+id+'" type="number" value="'+val+'" min="0.01" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:\\'JetBrains Mono\\',monospace;text-align:center;"></div>';}
              function f(n){return parseFloat(n.toFixed(4)).toString();}
              function build(){
                const s=document.getElementById('g10c13t2shape').value;
                const c=document.getElementById('g10c13t2inputs');
                if(s==='cylinder') c.innerHTML=inp('g10c13t2r','Radius','4')+inp('g10c13t2h','Hoogte','10');
                else if(s==='cone') c.innerHTML=inp('g10c13t2r','Radius','3')+inp('g10c13t2h','Hoogte','4');
                else if(s==='sphere') c.innerHTML=inp('g10c13t2r','Radius','5');
                else if(s==='rect_prism') c.innerHTML=inp('g10c13t2l','Lengte','6')+inp('g10c13t2w','Breedte','4')+inp('g10c13t2h','Hoogte','3');
                else c.innerHTML=inp('g10c13t2b','Basissy','5')+inp('g10c13t2h','Hoogte','8');
                ['g10c13t2r','g10c13t2h','g10c13t2l','g10c13t2w','g10c13t2b','g10c13t2k'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')calc();});});
              }
              function gv(id){const el=document.getElementById(id);return el?parseFloat(el.value):NaN;}
              function calc(){
                const s=document.getElementById('g10c13t2shape').value;
                const k=gv('g10c13t2k');
                const out=document.getElementById('g10c13t2Out');
                if(isNaN(k)||k<=0){out.innerHTML="<span style=\\"color:#fca5a5;\\">Voer ’n positiewe skaalfaktor in.</span>";return;}
                let V,label;
                if(s==='cylinder'){const r=gv('g10c13t2r'),h=gv('g10c13t2h');if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Positiewe waardes vereis.</span>';return;}V=π*r*r*h;label='π×'+r+'²×'+h;}
                else if(s==='cone'){const r=gv('g10c13t2r'),h=gv('g10c13t2h');if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Positiewe waardes vereis.</span>';return;}V=π*r*r*h/3;label='⅓π×'+r+'²×'+h;}
                else if(s==='sphere'){const r=gv('g10c13t2r');if(isNaN(r)||r<=0){out.innerHTML='<span style="color:#fca5a5;">Positiewe radius vereis.</span>';return;}V=4/3*π*r*r*r;label='(4/3)π×'+r+'³';}
                else if(s==='rect_prism'){const l=gv('g10c13t2l'),w=gv('g10c13t2w'),h=gv('g10c13t2h');if([l,w,h].some(isNaN)||[l,w,h].some(x=>x<=0)){out.innerHTML='<span style="color:#fca5a5;">Positiewe waardes vereis.</span>';return;}V=l*w*h;label=l+'×'+w+'×'+h;}
                else{const b=gv('g10c13t2b'),h=gv('g10c13t2h');if(isNaN(b)||isNaN(h)||b<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Positiewe waardes vereis.</span>';return;}V=b*b*h/3;label='⅓×'+b+'²×'+h;}
                const Vnew=V*k*k*k;
                let html='<span style="color:rgba(221,225,240,0.62);">Oorspronklike V = '+label+' = </span><span style="color:#fcd34d;">'+f(V)+' eenhede³</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Skaalfaktor k = '+k+' → Volume skaleer met k³ = '+f(k*k*k)+'</span><br>';
                html+='<span style="color:#6ee7b7;">Nuwe volume = '+f(V)+' × '+f(k*k*k)+' = '+f(Vnew)+' eenhede³</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">SA skaleer met k² = '+f(k*k)+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c13t2shape').addEventListener('change',()=>{build();});
              document.getElementById('g10c13t2Btn').addEventListener('click',calc);
              build();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Skaalfaktor k beïnvloed: lengte → ×k, oppervlakte/SA → ×k², volume → ×k³. Om al die afmetings te verdubbel, vermeerder die volume met 8, nie 2 nie.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: ’n Reghoekige prisma meet 5 × 4 × 3 cm</div><div class="example-step"><span class="step-num">1</span><span>V = 5 × 4 × 3 = 60 cm³.</span></div><div class="example-step"><span class="step-num">2</span><span>Al drie afmetings verdubbel: V × 2³ = 480 cm³.</span></div><div class="example-step"><span class="step-num">3</span><span>Net die hoogte verdubbel: V × 2 = 120 cm³.</span></div><div class="example-step"><span class="step-num">4</span><span>Al die afmetings verdubbel vermenigvuldig die buite-oppervlakte met 2² = 4.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Om die afmetings te verdubbel, verdubbel nie die volume nie — dit vermenigvuldig dit met 8.</span></div>
        `
      },
      questions: [
        {
          type: "input",
          text: "Sfeer met r = 3 cm. Bereken die volume in terme van π.",
          answer: "36π",
          topic: "Volume & skaalfaktor"
        },
        {
          type: "mc",
          text: "'n Silinder het r = 2 en h = 5. As slegs r verdubbel word, is die nuwe volume:",
          options: ["4 keer die oorspronklike", "2 keer", "8 keer", "Dieselfde"],
          answer: 0,
          topic: "Volume & skaalfaktor"
        },
        {
          type: "mc",
          text: "Al die afmetings van 'n vorm word verdriedubbel. Met watter faktor neem die oppervlak toe?",
          options: ["3", "6", "9", "27"],
          answer: 2,
          topic: "Volume & skaalfaktor"
        },
        {
          type: "mc",
          text: "'n Keël het V = 120 cm³. As al die afmetings gehalveer word, is die nuwe volume:",
          options: ["60 cm³", "30 cm³", "15 cm³", "90 cm³"],
          answer: 2,
          topic: "Volume & skaalfaktor"
        },
        {
          type: "input",
          text: "'n Reghoekige boks is 7×3×4 cm. Bereken sy volume.",
          answer: "84",
          topic: "Volume & skaalfaktor"
        },
        {
          type: "input",
          text: "'n Keël het 'n volume van 100π cm³ en hoogte 12 cm. Bereken sy radius.",
          answer: "5",
          topic: "Volume & skaalfaktor"
        },
        {
          type: "input",
          text: "Twee gelykvormige voorwerpe het volumes van 27 cm³ en 125 cm³. Bepaal die verhouding van hul ooreenstemmende lengtes, in eenvoudigste vorm (kleiner : groter).",
          answer: "3:5",
          altAnswers: ["3/5"],
          topic: "Volume & skaalfaktor"
        },
        { type: "input", text: "'n Modelmotor word op 'n skaal van 1 : 20 gebou. Om die model te verf, is genoeg verf nodig om 600 cm² te bedek. Hoeveel vierkante meter moet op die regte motor geverf word?", answer: "24", topic: "Volume & skaalfaktor" }
      ]
    },
    {
      id: 1302,
      chapter: 13,
      name: "Saamgestelde voorwerpe",
      fullName: "Volume en oppervlak van saamgestelde (gekombineerde) soliede figure",
      lesson: {
        heading: "Saamgestelde voorwerpe",
        sub: "Hoofstuk 13 · Onderwerp 3",
        body: `
          <p>'n <strong>Saamgestelde voorwerp</strong> word gevorm deur twee of meer basiese voorwerpe saam te voeg (bv. 'n keël bo-op 'n silinder, of 'n halfsfeer bo-op 'n keël).</p>

          <div class="def-box">
            <div class="def-box-title">📖 Strategie vir saamgestelde voorwerpe</div>
            <p>
              <strong>Volume:</strong> tel eenvoudig die volumes van die afsonderlike dele bymekaar.<br>
              <strong>Oppervlak:</strong> jy moet versigtig wees — moenie die volle oppervlaktes van elke deel bymekaartel nie. Enige vlak waar twee voorwerpe saamvoeg, is <em>intern</em> en moet UITGESLUIT word van die totale oppervlak (dit is nie 'n buitenste oppervlak nie).
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Silinder + halfsfeer + keël</div>
            <p>'n Voorwerp het 'n silinder (r=2, h=10), 'n halfsfeer aan een kant (r=2), en 'n keël aan die ander kant (r=2, hoogte 2, dus skuinshoogte l=√(2²+2²)=√8).<br><br>
            <strong>Volume</strong> = silinder + halfsfeer + keël<br>
            = πr²h + ⅔πr³ + ⅓πr²h_keël<br>
            = π(2)²(10) + ⅔π(2)³ + ⅓π(2)²(2)<br>
            = 40π + 16π/3 + 8π/3 = 40π + 8π = 48π ≈ 150.80 cm³<br><br>
            <strong>Oppervlak</strong> = geboë silinder + geboë halfsfeer + geboë keël (plat sirkelvormige eindes is intern, uitgesluit)<br>
            = 2πrh + 2πr² + πrl<br>
            = 2π(2)(10) + 2π(2)² + π(2)(√8) ≈ 125.66 + 25.13 + 17.77 ≈ 168.56 cm²</p>
          </div>
<div class="mf-fig" data-fig='{"t":"geo","w":320,"h":120,"view":[-2.6,-2.8,12.6,2.8],"pts":{"a":[0,2],"b":[10,2],"c":[10,-2],"d":[0,-2],"e":[12,0],"o":[0,0],"r":[0,2]},"nolab":["a","b","c","d","e","o","r"],"seg":[["a","b"],["d","c","ln",null,"10"],["b","e"],["e","c"],["a","d","mu dash"],["b","c","mu dash"],["o","r","or",null,"r = 2"],[[10,0],"e","mu",null,"2"]],"arc":[["o",2,90,270,"ln"]],"cap":"Syaansig: halfsfeer + silinder + keël"}'></div>


          <div class="def-box">
            <div class="def-box-title">💡 Algemene strik</div>
            <p>Moet nooit die plat sirkelvormige vlak(ke) insluit waar twee voorwerpe saamgevoeg is in die oppervlak nie — slegs die BUITENSTE, sigbare oppervlaktes tel.</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Bal sink in water: die glas is ’n silinder met r = 4 cm en die bal het r = 3 cm</div><div class="mf-fig" data-fig='{"t":"geo","w":200,"h":190,"pts":{"P":[0,0],"Q":[8,0],"R":[8,10],"S":[0,10]},"nolab":["P","Q","R","S"],"poly":[[[0,0],[8,0],[8,8],[0,8],"fl"]],"seg":[["P","Q"],["Q","R"],["S","P"],[[0,8],[8,8],"ac"],[[0,5.75],[8,5.75],"mu dash"]],"circ":[[[4,3],3]],"txt":[[9.7,6.6,"x","ac"]],"view":[-1,-0.5,11,10.5]}'></div><div class="example-step"><span class="step-num">1</span><span>Die water styg met die volume van die bal: V = 4/3 × π × 3³ = 36π cm³.</span></div><div class="example-step"><span class="step-num">2</span><span>Die ekstra water is ’n silinder met r = 4 cm en hoogte x: π × 4² × x = 16πx.</span></div><div class="example-step"><span class="step-num">3</span><span>16πx = 36π, dus x = 2,25 cm.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Saamgestelde Voorwerp-Berekenaar — Silinder met Keël-/Halfsfeerdop</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Bou 'n silinder met 'n opsionele keël of halfsfeer bo-op — kry die gekombineerde volume en oppervlak.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Radius r</div><input id="g10c13cr" type="number" value="2" min="0.1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Silinderhoogte</div><input id="g10c13ch" type="number" value="10" min="0.1" style="width:80px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Bo-dop</div>
                <select id="g10c13cap" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:13px;font-family:'JetBrains Mono',monospace;">
                  <option value="none">Geen (gewone silinder)</option>
                  <option value="cone">Keël</option>
                  <option value="hemisphere">Halfsfeer</option>
                </select>
              </div>
              <div id="g10c13capH" style="display:none;"><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Keëlhoogte</div><input id="g10c13coneh" type="number" value="2" min="0.1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:monospace;text-align:center;"></div>
              <button id="g10c13cBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g10c13cOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              const π=Math.PI;
              function f(n){return n.toFixed(2);}
              function toggleConeH(){document.getElementById('g10c13capH').style.display=document.getElementById('g10c13cap').value==='cone'?'':'none';}
              function run(){
                const r=parseFloat(document.getElementById('g10c13cr').value);
                const h=parseFloat(document.getElementById('g10c13ch').value);
                const cap=document.getElementById('g10c13cap').value;
                const out=document.getElementById('g10c13cOut');
                if(isNaN(r)||isNaN(h)||r<=0||h<=0){out.innerHTML="<span style=\\"color:#fca5a5;\\">Voer ’n positiewe radius en hoogte in.</span>";return;}
                let V=π*r*r*h;
                let SA=2*π*r*h+π*r*r; // curved cylinder + ONE flat base (bottom); top face replaced or open
                let detail='<span style="color:rgba(221,225,240,0.62);">Silinder: V = πr²h = '+f(π*r*r*h)+' cm³; geboë SA = 2πrh = '+f(2*π*r*h)+' cm²; basis-SA = πr² = '+f(π*r*r)+' cm²</span><br>';
                if(cap==='cone'){
                  const ch=parseFloat(document.getElementById('g10c13coneh').value);
                  if(isNaN(ch)||ch<=0){out.innerHTML="<span style=\\"color:#fca5a5;\\">Voer ’n positiewe keëlhoogte in.</span>";return;}
                  const Vcone=π*r*r*ch/3;
                  const l=Math.sqrt(r*r+ch*ch);
                  const SAcone=π*r*l;
                  V+=Vcone;
                  SA+=SAcone; // top circular face is internal, excluded
                  detail+='<span style="color:rgba(221,225,240,0.62);">Keëldop: V = ⅓πr²h = '+f(Vcone)+' cm³; skuinshoogte l = √(r²+h²) = '+f(l)+'; geboë SA = πrl = '+f(SAcone)+' cm² (interne verbinding uitgesluit)</span><br>';
                } else if(cap==='hemisphere'){
                  const Vhemi=(2/3)*π*r*r*r;
                  const SAhemi=2*π*r*r;
                  V+=Vhemi;
                  SA+=SAhemi; // flat circle of hemisphere is internal, excluded
                  detail+='<span style="color:rgba(221,225,240,0.62);">Halfsfeerdop: V = ⅔πr³ = '+f(Vhemi)+' cm³; geboë SA = 2πr² = '+f(SAhemi)+' cm² (interne verbinding uitgesluit)</span><br>';
                } else {
                  SA+=π*r*r; // plain cylinder: include the top face too
                  detail+='<span style="color:rgba(221,225,240,0.62);">Geen dop: boonste plat vlak ingesluit = πr² = '+f(π*r*r)+' cm²</span><br>';
                }
                let html=detail;
                html+='<span style="color:#6ee7b7;">Totale volume = '+f(V)+' cm³</span><br>';
                html+='<span style="color:#6ee7b7;">Totale oppervlak = '+f(SA)+' cm²</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c13cap').addEventListener('change',()=>{toggleConeH();run();});
              document.getElementById('g10c13cBtn').addEventListener('click',run);
              ['g10c13cr','g10c13ch','g10c13coneh'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              toggleConeH();
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Skets die saamgestelde voorwerp voor jy bereken, en merk die vlakke wat werklik aan die BUITEKANT is — dit voorkom die algemene fout van dubbeltelling of die insluiting van interne verbindings.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "'n Saamgestelde voorwerp is 'n silinder (r=3, h=8) met 'n halfsfeer (r=3) bo-op. Sy totale volume is naaste aan:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"dome\":true,\"w\":230,\"h\":220,\"labels\":{\"r\":\"3 cm\",\"h\":\"8 cm\"}}'></div>",
          options: ["282.7 cm³", "226.2 cm³", "339.3 cm³", "254.5 cm³"],
          answer: 0,
          topic: "Saamgestelde voorwerpe"
        },
        {
          type: "mc",
          text: "Wanneer die oppervlak van 'n saamgestelde voorwerp bereken word wat deur die saamvoeging van twee vorms gevorm is, moet jy:",
          options: ["Albei volle oppervlaktes bymekaartel", "Die interne saamgevoegde vlak(ke) uitsluit van die totaal", "Slegs die volume bereken, nie die oppervlak nie", "Die kleiner vorm se oppervlak verdubbel"],
          answer: 1,
          topic: "Saamgestelde voorwerpe"
        },
        {
          type: "input",
          text: "'n Keël (r=3, h=4) sit bo-op 'n silinder (r=3, h=6). Bereken die totale volume in terme van π.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"tip\":true,\"w\":230,\"h\":220,\"labels\":{\"r\":\"3\",\"h\":\"6\",\"k\":\"4\"}}'></div>",
          answer: "66π",
          topic: "Saamgestelde voorwerpe"
        },
        {
          type: "mc",
          text: "'n Saamgestelde voorwerp = kubus (sy 4 cm) met 'n vierkantige piramide (basis 4×4, hoogte 3 cm) bo-op. Die totale volume is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cuboid\",\"w\":220,\"h\":220,\"bw\":92,\"hh\":84,\"ox\":40,\"oy\":26,\"roof\":66,\"labels\":{\"l\":\"4 cm\",\"h\":\"4 cm\",\"k\":\"3 cm\"}}'></div>",
          options: ["80 cm³", "64 cm³", "16 cm³", "112 cm³"],
          answer: 0,
          topic: "Saamgestelde voorwerpe"
        },
        {
          type: "mc",
          text: "Vir 'n silinder met 'n halfsfeerdop, watter vlak word uitgesluit van die totale oppervlakberekening?",
          options: ["Die geboë silindervlak", "Die onderste sirkelvormige basis", "Die plat sirkel waar die halfsfeer die silinder ontmoet", "Die geboë halfsfeervlak"],
          answer: 2,
          topic: "Saamgestelde voorwerpe"
        },
        {
          type: "input",
          text: "'n Saamgestelde voorwerp is 'n silinder (r=4, h=9) met 'n keël (r=4, hoogte=3) bo-op. Bereken die totale volume in terme van π.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"tip\":true,\"w\":230,\"h\":230,\"labels\":{\"r\":\"4\",\"h\":\"9\",\"k\":\"3\"}}'></div>",
          answer: "160π",
          topic: "Saamgestelde voorwerpe"
        },
        {
          type: "input",
          text: "'n Saamgestelde voorwerp is 'n silinder (r=3, h=10) met 'n halfsfeer (r=3) bo-op. Bereken die totale oppervlak (geboë silinder + plat onderste basis + geboë halfsfeer, met uitsluiting van die interne verbinding), korrek tot 2 desimale plekke.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"dome\":true,\"w\":230,\"h\":230,\"labels\":{\"r\":\"3\",\"h\":\"10\"}}'></div>",
          answer: "273.32",
          altAnswers: ["273,32"],
          topic: "Saamgestelde voorwerpe"
        },
        { type: "input", text: "'n Silindriese glas met 'n radius van 3 cm bevat water. 'n Soliede metaalbal met 'n radius van 1,5 cm word daarin laat val en sink. Met hoeveel sentimeter styg die watervlak?", answer: "0.5", altAnswers: ["0,5","0.50","0,50","1/2"], topic: "Saamgestelde voorwerpe" }
      ]
    },
    {
      id: 1303,
      chapter: 13,
      name: "Piramides en keëls in diepte",
      fullName: "Gedetailleerde volume- en oppervlakvraagstukke wat regte piramides en keëls betrek",
      lesson: {
        heading: "Piramides en keëls in diepte",
        sub: "Hoofstuk 13 · Onderwerp 4",
        body: `
          <p>CAPS bepaal dat piramidebasisse in Graad 10 óf 'n <strong>gelyksydige driehoek</strong> óf 'n <strong>vierkant</strong> is — hierdie afdeling werk beide gevalle noukeurig deur.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Vierkant-gebaseerde piramide</div>
            <p>
              <strong>Volume:</strong> V = ⅓ × basis² × hoogte (loodregte hoogte)<br>
              <strong>Oppervlak:</strong> SA = basis² + 4 × (½ × basis × skuinshoogte)<br>
              Skuinshoogte (van 'n driehoekige vlak) word met Pythagoras gevind: <span class="math">l_vlak² = h² + (basis/2)²</span> as h die loodregte hoogte vanaf die middelpunt van die basis is.
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"solid","kind":"pyramid","bw":110,"hh":90,"labels":{"l":"6 cm","h":"4 cm"},"w":240,"h":200,"cap":"Hoogte 4 cm, helfte van die basis 3 cm: skuinshoogte 5 cm"}'></div>


          <div class="def-box">
            <div class="def-box-title">📖 Driehoek-gebaseerde piramide (gelyksydige driehoekbasis)</div>
            <p>
              <strong>Basisoppervlakte</strong> (gelyksydige driehoek, sy a): <span class="math">A = (√3/4)a²</span><br>
              <strong>Volume:</strong> V = ⅓ × basisoppervlakte × hoogte
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Keël-opsomming</div>
            <p>
              <strong>Volume:</strong> V = ⅓πr²h<br>
              <strong>Skuinshoogte:</strong> l = √(r² + h²)<br>
              <strong>Totale oppervlak:</strong> SA = πr² + πrl
            </p>
          </div>
<div class="mf-fig" data-fig='{"t":"solid","kind":"cone","labels":{"r":"r","h":"h","s":"l"},"w":200,"h":190,"cap":"s² = r² + h²"}'></div>


          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Vierkantige piramide</div>
            <p>Vierkantige piramide: basis = 6 cm, loodregte hoogte = 4 cm.<br>
            Skuinshoogte van 'n vlak: <span class="math">l = √(4² + 3²) = √25 = 5 cm</span> (met die helfte van die basis = 3)<br>
            Volume = ⅓(6²)(4) = ⅓(144) = 48 cm³<br>
            SA = 6² + 4(½×6×5) = 36 + 60 = 96 cm²</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: ’n Driehoekige piramide: gelyksydige basis met sy 10 cm en hoogte 12 cm</div><div class="example-step"><span class="step-num">1</span><span>Basisoppervlakte = (√3/4) × 10² = 25√3 = 43,30 cm².</span></div><div class="example-step"><span class="step-num">2</span><span>V = ⅓ × 25√3 × 12 = 100√3 = 173,21 cm³.</span></div><div class="example-step"><span class="step-num">3</span><span>Rond eers aan die einde af.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Werk terug na ’n hoogte, en smelt een liggaam om ander te maak</div><div class="example-step"><span class="step-num">1</span><span>’n Keël het V = 84π cm³ en r = 6 cm: 84π = ⅓π × 36 × h = 12πh, dus h = 7 cm.</span></div><div class="example-step"><span class="step-num">2</span><span>’n Metaalsilinder (r = 6 cm, h = 10 cm) word gesmelt om keëls (r = 3 cm, h = 4 cm) te maak. Die volume van die metaal bly dieselfde.</span></div><div class="example-step"><span class="step-num">3</span><span>Silinder: π × 36 × 10 = 360π. Een keël: ⅓π × 9 × 4 = 12π.</span></div><div class="example-step"><span class="step-num">4</span><span>Aantal keëls = 360π ÷ 12π = 30. As die antwoord nie heel is nie, rond af na onder.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Vierkantige Piramide-Berekenaar</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Voer die basissy en die loodregte hoogte in — kry die skuinshoogte, volume, en totale oppervlak.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Basissy</div><input id="g10c13pb" type="number" value="6" min="0.1" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <div><div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Loodr. hoogte</div><input id="g10c13ph" type="number" value="4" min="0.1" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;"></div>
              <button id="g10c13pBtn" style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">Bereken</button>
            </div>
            <div id="g10c13pOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function f(n){return n.toFixed(2);}
              function run(){
                const b=parseFloat(document.getElementById('g10c13pb').value);
                const h=parseFloat(document.getElementById('g10c13ph').value);
                const out=document.getElementById('g10c13pOut');
                if(isNaN(b)||isNaN(h)||b<=0||h<=0){out.innerHTML='<span style="color:#fca5a5;">Voer positiewe waardes in.</span>';return;}
                const l=Math.sqrt(h*h+(b/2)*(b/2));
                const V=(b*b*h)/3;
                const SA=b*b+4*(0.5*b*l);
                let html='<span style="color:rgba(221,225,240,0.62);">Skuinshoogte l = √(h² + (b/2)²) = √('+h+'² + '+(b/2)+'²) = </span><span style="color:#fcd34d;">'+f(l)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Volume = ⅓b²h = ⅓('+b+'²)('+h+') = </span><span style="color:#6ee7b7;">'+f(V)+' eenhede³</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">SA = b² + 4(½bl) = '+b+'² + 4(½×'+b+'×'+f(l)+') = </span><span style="color:#6ee7b7;">'+f(SA)+' eenhede²</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c13pBtn').addEventListener('click',run);
              ['g10c13pb','g10c13ph'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Moenie die piramide se loodregte hoogte (gebruik in die volumeformule) met die skuinshoogte van 'n driehoekige vlak (gebruik in die oppervlakformule) verwar nie — dit is verskillende lengtes wat met verskillende reghoekige driehoeke gevind word.</span></div>
          <div class="example-box"><div class="example-box-title">✏️ Uitgewerkte voorbeeld op eksamenvlak: ’n Vierkantige piramide het basis 16 cm en loodregte hoogte 6 cm</div><div class="example-step"><span class="step-num">1</span><span>Skuinshoogte van ’n vlak: √(6² + 8²) = 10 cm (8 is die helfte van die basis).</span></div><div class="example-step"><span class="step-num">2</span><span>SA = basis + 4 driehoeke = 256 + 4 × ½ × 16 × 10 = 256 + 320 = 576 cm².</span></div><div class="example-step"><span class="step-num">3</span><span>V = ⅓ × basisoppervlakte × hoogte = ⅓ × 256 × 6 = 512 cm³.</span></div><div class="example-step"><span class="step-num">4</span><span>’n Prisma met dieselfde basis en hoogte sou drie keer hierdie volume hê.</span></div></div><div class="tip-box"><span class="tip-icon">⚠️</span><span><strong>Algemene fout:</strong> Gebruik die skuinshoogte vir die oppervlakte van die vlakke en die loodregte hoogte vir die volume.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "'n Vierkantige piramide het basis 8 cm en loodregte hoogte 3 cm. Sy volume is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"pyramid\",\"w\":250,\"h\":180,\"bw\":124,\"hh\":76,\"hy\":0.72,\"labels\":{\"l\":\"8 cm\",\"h\":\"3 cm\"}}'></div>",
          options: ["64 cm³", "192 cm³", "24 cm³", "96 cm³"],
          answer: 0,
          topic: "Piramides en keëls in diepte"
        },
        {
          type: "input",
          text: "'n Vierkantige piramide het basis 10 cm en loodregte hoogte 12 cm. Bereken die skuinshoogte van 'n driehoekige vlak.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"pyramid\",\"w\":240,\"h\":200,\"bw\":110,\"hh\":110,\"hy\":0.7,\"slant\":\"?\",\"labels\":{\"l\":\"10 cm\",\"h\":\"12 cm\"}}'></div>",
          answer: "13",
          topic: "Piramides en keëls in diepte"
        },
        {
          type: "mc",
          text: "'n Keël het radius 5 cm en hoogte 12 cm. Sy totale oppervlak (in terme van π) is:<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cone\",\"w\":220,\"h\":200,\"hy\":0.72,\"labels\":{\"r\":\"5 cm\",\"h\":\"12 cm\"}}'></div>",
          options: ["90π cm²", "60π cm²", "25π cm²", "156π cm²"],
          answer: 0,
          topic: "Piramides en keëls in diepte"
        },
        {
          type: "mc",
          text: "Die oppervlakte van 'n gelyksydige driehoek met sy 6 cm is:",
          options: ["9√3 cm²", "18 cm²", "36 cm²", "6√3 cm²"],
          answer: 0,
          topic: "Piramides en keëls in diepte"
        },
        {
          type: "input",
          text: "'n Vierkantige piramide het basis 8 cm en totale oppervlak 144 cm². Gegewe dat die basisoppervlakte 64 cm² is, bereken die totale laterale (driehoekige vlakke) oppervlakte.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"pyramid\",\"w\":240,\"h\":180,\"bw\":110,\"hh\":80,\"labels\":{\"l\":\"8 cm\"}}'></div>",
          answer: "80",
          topic: "Piramides en keëls in diepte"
        },
        {
          type: "input",
          text: "'n Driehoekige piramide het 'n gelyksydige driehoekbasis met sy 8 cm, en loodregte hoogte 10 cm. Bereken die volume, korrek tot 2 desimale plekke.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":240,\"h\":220,\"pts\":{\"A\":[0,0],\"B\":[6,-1.4],\"C\":[8,1.4],\"T\":[4.67,8],\"G\":[4.67,0]},\"seg\":[[\"A\",\"B\",\"ln\",null,\"8 cm\"],[\"B\",\"C\"],[\"A\",\"C\",\"mu dash\"],[\"A\",\"T\"],[\"B\",\"T\"],[\"C\",\"T\"],[\"T\",\"G\",\"ac dash\"]],\"nolab\":[\"A\",\"B\",\"C\",\"T\",\"G\"],\"txt\":[[4.4,2.8,\"10 cm\",\"ac\",\"end\"]]}'></div>",
          answer: "92.38",
          altAnswers: ["92,38"],
          topic: "Piramides en keëls in diepte"
        },
        {
          type: "input",
          text: "'n Keël het 'n volume van 150π cm³ en radius 5 cm. Bereken sy hoogte.",
          answer: "18",
          topic: "Piramides en keëls in diepte"
        },
        { type: "input", text: "'n Soliede metaalkeël met radius 6 cm en hoogte 8 cm word gesmelt en in soliede sfere met radius 2 cm gegiet. Hoeveel volledige sfere kan gemaak word?", answer: "9", topic: "Piramides en keëls in diepte" }
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 13 Werkboek — Meting",
    questions: [
      {
        number: 1,
        text: "'n Saamgestelde vorm bestaan uit 'n reghoek 10 cm × 6 cm met 'n halfsirkel aan een kort kant vasgeheg.",
        parts: [
          { label: "a", text: "Bereken die oppervlakte van die saamgestelde vorm (tot 2 desimale plekke).", marks: 4 },
          { label: "b", text: "Bereken die omtrek.", marks: 4 }
        ]
      },
      {
        number: 2,
        text: "'n Keël het basisdeursnee 12 cm en hoogte 8 cm.",
        parts: [
          { label: "a", text: "Bereken die skuinshoogte l.", marks: 2 },
          { label: "b", text: "Bereken die totale oppervlak (in terme van π, dan tot 2 desimale plekke).", marks: 4 },
          { label: "c", text: "Bereken die volume (in terme van π).", marks: 3 }
        ]
      },
      {
        number: 3,
        text: "'n Model van 'n gebou het 'n reghoekige prisma-basis (6×4×3 cm) met 'n reghoekige piramide bo-op (basis 6×4 cm, hoogte 2 cm).",
        parts: [
          { label: "a", text: "Bereken die totale volume van die model.", marks: 4 },
          { label: "b", text: "Die werklike gebou is 50 keer groter in elke afmeting. Wat is sy werklike volume?", marks: 2 }
        ]
      },
      { number: 4, text: "<strong>Eksamenstyl-vraag</strong> — ’n Geslote silinder het ’n radius van 7 cm en ’n hoogte van 20 cm. Gee antwoorde korrek tot twee desimale plekke.<div class=\"mf-fig\" data-fig='{\"t\":\"solid\",\"kind\":\"cylinder\",\"w\":250,\"h\":190,\"labels\":{\"r\":\"7 cm\",\"h\":\"20 cm\"}}'></div>", parts: [{ label: "a", text: "Bereken die volume van die silinder.", marks: 2 }, { label: "b", text: "Bereken die totale buite-oppervlakte van die silinder.", marks: 3 }, { label: "c", text: "’n Keël het dieselfde basis en hoogte as die silinder. Bereken sy volume, en noem hoe dit met die volume van die silinder vergelyk.", marks: 2 }, { label: "d", text: "Bereken die skuinshoogte van die keël en sy geboë buite-oppervlakte.", marks: 3 }, { label: "e", text: "As die radius en hoogte van die silinder albei verdriedubbel word, met watter faktor verander sy volume?", marks: 2 }, { label: "f", text: "Bereken die volume van ’n sfeer met ’n radius van 6 cm.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "Reghoek: 10×6=60; halfsirkel: ½π(3)²=4.5π≈14.14; Totaal≈74.14 cm²",
        b: "2 lang sye + 1 kort sy + halfsirkelomtrek: 2(10)+6+π(3)=26+3π≈35.42 cm"
      },
      2: {
        a: "l = √(6²+8²) = √100 = 10 cm",
        b: "SA = π(6²) + π(6)(10) = 36π + 60π = 96π ≈ 301.59 cm²",
        c: "V = ⅓π(6²)(8) = 96π cm³"
      },
      3: {
        a: "Prisma: 6×4×3=72; Piramide: ⅓×24×2=16; Totaal=88 cm³",
        b: "Skaalfaktor=50; Volume skaleer met 50³=125000; Werklik=88×125000=11 000 000 cm³=11 m³"
      },
      4: { a: "V = πr²h = π(7)²(20) = 3 078,76 cm³", b: "SA = 2πr² + 2πrh = 98π + 280π = 378π = 1 187,52 cm²", c: "V = ⅓πr²h = 1 026,25 cm³, een derde van die silinder se volume", d: "s = √(7² + 20²) = √449 = 21,19 cm; geboë oppervlakte = πrs = π(7)(21,19) = 465,98 cm²", e: "3³ = 27 keer groter", f: "V = (4/3)π(6)³ = 288π = 904,78 cm³" }
    }
  }
});
