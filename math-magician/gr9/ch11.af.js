// Math Magician — Graad 9, Hoofstuk 11 data (Afrikaans)
// Meetkunde van 2D-vorms

MathMagician.registerChapter(11, {
  topics: [
    {
      id: 21,
      chapter: 11,
      name: "Driehoeke en vierhoeke",
      fullName: "Eienskappe van driehoeke en vierhoeke",
      lesson: {
        heading: "Driehoeke en vierhoeke",
        sub: "Hoofstuk 11 · Onderwerp 1",
        body: `
          <p>Om die eienskappe van 2D-vorms te verstaan, stel ons in staat om onbekende hoeke en sye te bereken.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Driehoekeienskappe</div>
            <p>
              <strong>Hoeksom:</strong> hoeke in 'n driehoek = 180°<br>
              <strong>Gelyksydig:</strong> 3 gelyke sye, 3 hoeke van 60°<br>
              <strong>Gelykbenig:</strong> 2 gelyke sye; hoeke teenoor die gelyke sye is gelyk<br>
              <strong>Ongelyksydig:</strong> geen gelyke sye of hoeke nie<br>
              <strong>Reghoekig:</strong> een hoek = 90°<br>
              <strong>Buitehoek:</strong> = som van die twee nie-aangrensende binnehoeke
            </p>
          </div>
          <div class="def-box">
            <div class="def-box-title">📖 Vierhoek-hiërargie</div>
            <p>
              <strong>Parallelogram:</strong> 2 pare ewewydige sye; oorstaande sye gelyk; oorstaande hoeke gelyk; diagonale halveer mekaar.<br>
              <strong>Reghoek:</strong> parallelogram + alle hoeke 90°; diagonale gelyk.<br>
              <strong>Ruit:</strong> parallelogram + alle sye gelyk; diagonale halveer mekaar by 90°.<br>
              <strong>Vierkant:</strong> reghoek + ruit (alle sye gelyk, alle hoeke 90°).<br>
              <strong>Trapesium:</strong> presies een paar ewewydige sye.<br>
              <strong>Vlieër:</strong> twee pare aangrensende gelyke sye; een diagonaal halveer die ander by 90°.
            </p>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>In enige driehoek is die buitehoek gelyk aan die som van die twee nie-aangrensende binnehoeke.</span></div>

          <div class="example-box">
            <div class="example-box-title">✏️ Hoeke in 'n verhouding, en hoeke met x</div>
            <div class="example-step"><span class="step-num">1</span><span>Een hoeklyn verdeel 'n vierhoek in twee driehoeke, so sy hoeke tel altyd op tot <span class="math">2 × 180° = 360°</span>.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Die hoeke van 'n vierhoek is in die verhouding 1 : 2 : 3 : 4. Dit is <span class="math">1 + 2 + 3 + 4 = 10</span> dele.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>1 deel is <span class="math">360° ÷ 10 = 36°</span>, so die hoeke is 36°, 72°, 108° en 144°.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>Die hoeke van 'n driehoek is x°, (2x + 10)° en 50°: <span class="math">x + 2x + 10 + 50 = 180</span></span></div>
            <div class="example-step"><span class="step-num">5</span><span><span class="math">3x + 60 = 180</span>, so <span class="math">3x = 120</span> en <span class="math">x = 40</span></span></div>
            <div class="mf-fig" data-fig='{"t":"geo","w":230,"h":150,"pts":{"A":[0,0],"B":[6,0.4],"C":[4.8,3.6],"D":[1,3]},"nolab":["A","B","C","D"],"seg":[["A","B"],["B","C"],["C","D"],["D","A"],["A","C","ac dash"]],"txt":[[3.9,1.15,"180°","gn"],[1.8,2.2,"180°","or"]]}'></div>
          </div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Probeer dit &#8212; Driehoek- en Vierhoekhoek-oplosser</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Voer bekende hoeke in. Die onbekende hoek word met hoeksomreëls bereken.</p>
            <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;">
              <div style="display:flex;flex-direction:column;gap:4px;">
                <label style="font-size:10px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;">Vorm</label>
                <select id="shapeType" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#a5b4fc;padding:7px 10px;border-radius:7px;font-size:12px;font-family:DM Sans,sans-serif;">
                  <option value="tri">Driehoek (som = 180°)</option>
                  <option value="quad">Vierhoek (som = 360°)</option>
                </select>
              </div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">&ang;1 (°)</label><input id="ang1" type="number" value="65" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">&ang;2 (°)</label><input id="ang2" type="number" value="75" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div id="ang3div" style="display:none;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">&ang;3 (°)</label><input id="ang3" type="number" value="110" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <button id="angBtn" style="padding:7px 14px;border-radius:7px;border:none;background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;font-family:DM Sans,sans-serif;font-size:12px;font-weight:700;cursor:pointer;">Vind onbekende</button>
            </div>
            <div id="angOut" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            function setShape(){
              var isQ=document.getElementById('shapeType').value==='quad';
              document.getElementById('ang3div').style.display=isQ?'flex':'none';
            }
            document.getElementById('shapeType').addEventListener('change',function(){setShape();solve();});
            function solve(){
              var isQ=document.getElementById('shapeType').value==='quad';
              var total=isQ?360:180;
              var a1=parseFloat(document.getElementById('ang1').value)||0;
              var a2=parseFloat(document.getElementById('ang2').value)||0;
              var a3=isQ?(parseFloat(document.getElementById('ang3').value)||0):0;
              var known=a1+a2+a3,unknown=total-known;
              var out=document.getElementById('angOut');
              if(unknown<=0){out.innerHTML='<span style="color:#fca5a5;">Bekende hoeke is reeds gelyk aan of oorskry '+total+'°. Gaan waardes na.</span>';return;}
              out.innerHTML=[
                '<div><span style="color:rgba(221,225,240,0.62);">Hoeksomreël: </span><span style="color:#a5b4fc;">'+total+'°</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);">Som van bekende hoeke: </span><span style="color:#fbbf24;">'+a1+'° + '+a2+'°'+(isQ?' + '+a3+'°':'')+' = '+known+'°</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);">Onbekende hoek x: </span><span style="color:#6ee7b7;font-size:17px;font-weight:700;">'+unknown+'°</span></div>',
                '<div style="font-size:10px;color:rgba(221,225,240,0.62);margin-top:2px;">'+total+'° - '+known+'° = '+unknown+'°</div>',
              ].join('');
            }
            document.getElementById('angBtn').addEventListener('click',solve);
            setShape();solve();
          })();
          </script>
        Elke vierkant is 'n reghoek EN 'n ruit. Maar nie elke reghoek is 'n vierkant nie.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "Twee hoeke van 'n driehoek is 47° en 83°. Die derde hoek is:", options: ["50°", "40°", "60°", "130°"], answer: 0, topic: "2D-vorms" },
        { type: "mc", text: "In 'n gelykbenige driehoek is die basishoeke elk 55°. Die apekshoek is:", options: ["55°", "70°", "110°", "90°"], answer: 1, topic: "2D-vorms" },
        { type: "mc", text: "Watter vierhoek het diagonale wat mekaar by 90° halveer?", options: ["Reghoek", "Trapesium", "Ruit", "Vlieër"], answer: 2, topic: "2D-vorms" },
        { type: "input", text: "Die buitehoek van 'n driehoek is 115°. Een nie-aangrensende binnehoek is 60°. Vind die ander nie-aangrensende binnehoek.", answer: "55", topic: "2D-vorms" },
        { type: "mc", text: "Watter stelling oor 'n parallelogram is ONWAAR?", options: ["Oorstaande sye is gelyk", "Oorstaande hoeke is gelyk", "Alle hoeke is 90°", "Diagonale halveer mekaar"], answer: 2, topic: "2D-vorms" },
        { type: "input", text: "In driehoek PQR is hoek P = (3x + 5)°, hoek Q = 2x°, en hoek R = (4x - 5)°. Vind x.", answer: "20", topic: "2D-vorms" },
        { type: "input", text: "Die hoeke van 'n vierhoek is in die verhouding 2 : 3 : 4 : 6. Bereken die grootte van die grootste hoek (in grade).", answer: "144", topic: "2D-vorms" },
      ]
    },
    {
      id: 22,
      chapter: 11,
      name: "Gelykvormige en kongruente vorms",
      fullName: "Gelykvormigheid en kongruensie van driehoeke",
      lesson: {
        heading: "Gelykvormige en kongruente driehoeke",
        sub: "Hoofstuk 11 · Onderwerp 2",
        body: `
          <p><strong>Kongruente</strong> vorms is identies (dieselfde vorm ÉN grootte). <strong>Gelykvormige</strong> vorms het dieselfde vorm maar verskillende groottes.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Kongruensievoorwaardes (driehoeke)</div>
            <p>
              <strong>SSS:</strong> drie sye gelyk<br>
              <strong>SHS:</strong> twee sye en die ingeslote hoek gelyk<br>
              <strong>HHS/HSH:</strong> twee hoeke en 'n ooreenstemmende sy gelyk<br>
              <strong>RSS:</strong> regte hoek, skuinssy en een sy gelyk
            </p>
          </div>
          <div class="def-box">
            <div class="def-box-title">📖 Gelykvormigheid</div>
            <p>
              Driehoeke is gelykvormig as:<br>
              • Al drie pare hoeke gelyk is (HH is voldoende), OF<br>
              • Al die sye in dieselfde verhouding is (SSS-gelykvormigheid)<br><br>
              <strong>Skaalfaktor k:</strong> as sye van △ABC k keer die sye van △DEF is, dan is die oppervlaktes in die verhouding k²
            </p>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>By gelykvormigheidsprobleme, pas altyd ooreenstemmende hoekpunte in dieselfde volgorde by. △ABC ||| △DEF beteken A→D, B→E, C→F.</span></div>
          <div class="example-box">
            <div class="example-box-title">✏️ Van oppervlaktes terug na lengtes</div>
            <div class="example-step"><span class="step-num">1</span><span>Twee gelykvormige driehoeke het oppervlaktes van 16 cm² en 36 cm². Een sy van die kleiner driehoek is 10 cm. Vind die ooreenstemmende sy van die groter een.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Die oppervlaktes is in die verhouding k²: <span class="math">k² = 36/16</span>, so <span class="math">k = 6/4 = 3/2</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Lengtes word met k vermenigvuldig: <span class="math">10 × 3/2 = 15</span> cm.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>'n Omtrek is ook 'n lengte. As die kleiner omtrek 28 cm is, is die groter een <span class="math">28 × 3/2 = 42</span> cm.</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Skryf 'n bewys</div>
            <div class="example-step"><span class="step-num">1</span><span>AB en CD kruis by M, met AM = MB en CM = MD. Bewys dat <span class="math">△AMC ≡ △BMD</span>.</span></div>
            <div class="example-step"><span class="step-num">2</span><span><span class="math">AM = BM</span> (gegee)</span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">CM = DM</span> (gegee)</span></div>
            <div class="example-step"><span class="step-num">4</span><span><span class="math">∠AMC = ∠BMD</span> (regoorstaande hoeke)</span></div>
            <div class="example-step"><span class="step-num">5</span><span>So <span class="math">△AMC ≡ △BMD</span> (SHS: die hoek is tussen die twee sye)</span></div>
            <div class="example-step"><span class="step-num">6</span><span>Nou mag jy ook sê dat <span class="math">AC = BD</span>, want die driehoeke is kongruent.</span></div>
            <div class="mf-fig" data-fig='{"t":"geo","w":260,"h":160,"pts":{"A":[0,3],"C":[0,0],"B":[6,0],"D":[6,3],"M":[3,1.5]},"lab":{"A":"w","C":"w","B":"e","D":"e","M":"n"},"seg":[["A","B"],["C","D"],["A","C","ac"],["B","D","ac"]],"tick":[["A","M",1],["M","B",1],["C","M",2],["M","D",2]]}'></div>
          </div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Probeer dit &#8212; Gelykvormige Driehoeke-sakrekenaar</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Voer die sye van △ABC en △DEF in (in ooreenstemmende volgorde). Laat een sy van △DEF oop om dit te vind.</p>
            <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;"><div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);" for="g9stA" id="g9stAL">AB</label><input id="g9stA" type="number" value="3" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div><div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);" for="g9stB" id="g9stBL">BC</label><input id="g9stB" type="number" value="4" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div><div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);" for="g9stC" id="g9stCL">AC</label><input id="g9stC" type="number" value="5" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div></div>
            <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;"><div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);" for="g9stD" id="g9stDL">DE</label><input id="g9stD" type="number" value="6" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div><div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);" for="g9stE" id="g9stEL">EF</label><input id="g9stE" type="number" value="8" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div><div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);" for="g9stF" id="g9stFL">DF</label><input id="g9stF" type="number" value="" placeholder="?" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div></div>
            <div id="g9stOut" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function similarTriangles(T) {
  var $ = function (id) { return document.getElementById(id); };
  var ids = ['g9stA', 'g9stB', 'g9stC', 'g9stD', 'g9stE', 'g9stF'];
  function v(id) { var s = $(id).value.replace(',', '.').trim(); return s === '' ? null : parseFloat(s); }
  function f(x) { return String(Math.round(x * 1000) / 1000).replace('.', ','); }
  function run() {
    var s = ids.map(v), out = $('g9stOut');
    if (s.slice(0, 3).some(function (x) { return x === null || isNaN(x) || x <= 0; })) { out.innerHTML = '<span style="color:#fca5a5;">' + T.needABC + '</span>'; return; }
    var blanks = s.slice(3).filter(function (x) { return x === null; }).length;
    if (blanks > 1 || s.slice(3).some(function (x) { return x !== null && (isNaN(x) || x <= 0); })) { out.innerHTML = '<span style="color:#fca5a5;">' + T.needDEF + '</span>'; return; }
    var names = ['DE/AB', 'EF/BC', 'DF/AC'], ratios = [];
    for (var i = 0; i < 3; i++) if (s[i + 3] !== null) ratios.push([names[i], s[i + 3] / s[i]]);
    var k = ratios[0][1], same = ratios.every(function (r) { return Math.abs(r[1] - k) < 1e-6 * Math.max(1, k); });
    var h = '<div>' + ratios.map(function (r) { return r[0] + ' = ' + f(r[1]); }).join(' &nbsp; ') + '</div>';
    if (!same) { out.innerHTML = h + '<div style="color:#fca5a5;">✗ ' + T.notSim + '</div>'; return; }
    if (blanks === 1) {
      var j = s.slice(3).indexOf(null), side = ['DE', 'EF', 'DF'][j], orig = ['AB', 'BC', 'AC'][j];
      h += '<div style="color:#fbbf24;">' + side + ' = k × ' + orig + ' = ' + f(k) + ' × ' + f(s[j]) + ' = <b>' + f(k * s[j]) + '</b></div>';
    }
    h += '<div style="color:#6ee7b7;">✓ ' + (Math.abs(k - 1) < 1e-9 ? T.cong : T.sim) + '</div>' +
      '<div>' + T.scale + ' k = ' + f(k) + ' &nbsp; | &nbsp; ' + T.area + ' = k² = ' + f(k * k) + '</div>';
    out.innerHTML = h;
  }
  ids.forEach(function (id) { $(id).addEventListener('input', run); });
  run();
})({"tryit":"Probeer dit","needABC":"Voer al drie sye van △ABC in.","needDEF":"Voer die sye van △DEF in — hoogstens een mag oop wees.","notSim":"Die verhoudings verskil, dus is die driehoeke NIE gelykvormig nie.","sim":"Gelykvormig (sye in verhouding: SSS-gelykvormigheid).","cong":"Kongruent (k = 1: alle sye gelyk, SSS).","scale":"Skaalfaktor","area":"oppervlakteverhouding"});
          </script>
        `
      },
      questions: [
        { type: "mc", text: "Twee driehoeke het hoeke 40°, 70°, 70° en 40°, 70°, 70°. Hulle is:", options: ["Kongruent", "Gelykvormig (nie noodwendig kongruent nie)", "Nie een van beide nie", "Beide kongruent en gelykvormig"], answer: 1, topic: "2D-vorms" },
        { type: "mc", text: "Watter een is NIE 'n kongruensievoorwaarde vir driehoeke nie?", options: ["SSS", "HHS", "HHH", "RSS"], answer: 2, topic: "2D-vorms" },
        { type: "input", text: "Twee gelykvormige driehoeke het 'n skaalfaktor van 3. As die kleiner driehoek 'n oppervlakte van 8 cm² het, wat is die oppervlakte van die groter driehoek?", answer: "72", topic: "2D-vorms" },
        { type: "mc", text: "△ABC ||| △DEF met AB = 4, DE = 6 en BC = 5. Vind EF.", options: ["7,5", "3,33", "7", "10"], answer: 0, topic: "2D-vorms" },
        { type: "mc", text: "Die SHS-kongruensievoorwaarde vereis:", options: ["Slegs twee sye gelyk", "Twee hoeke en 'n sy gelyk", "Twee sye ÉN die INGESLOTE hoek gelyk", "Twee sye en enige hoek gelyk"], answer: 2, topic: "2D-vorms" },
        { type: "input", text: "Twee gelykvormige driehoeke het oppervlaktes 18 cm² en 50 cm². As die omtrek van die kleiner driehoek 24 cm is, vind die omtrek van die groter driehoek (in cm).", answer: "40", topic: "2D-vorms" },
        { type: "input", text: "Driehoek ABC is gelykvormig aan driehoek DEF, met driehoek DEF die groter een. Die verhouding van hulle oppervlaktes is 4 : 9. As die kortste sy van driehoek ABC 6 cm is, vind die lengte van die ooreenstemmende kortste sy van driehoek DEF (in cm).", answer: "9", topic: "2D-vorms" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":200,\"h\":200,\"pts\":{\"A\":[0,3.2],\"B\":[-2.2,0.8],\"C\":[0,-2.6],\"D\":[2.2,0.8]},\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"A\",\"C\",\"ac\"]],\"tick\":[[\"A\",\"B\",1],[\"A\",\"D\",1],[\"C\",\"B\",2],[\"C\",\"D\",2]],\"lab\":{\"A\":\"n\",\"C\":\"s\",\"B\":\"w\",\"D\":\"e\"}}'></div>ABCD is 'n vlieër met AB = AD en CB = CD. Bewys dat △ABC ≡ △ADC en dus ∠B = ∠D.", answer: "proof", steps: [{"s":"AB = AD","r":"given"},{"s":"CB = CD","r":"given"},{"s":"AC = AC","r":"common"},{"s":"△ABC ≡ △ADC","r":"SSS","d":[0,1,2]},{"s":"∠B = ∠D","r":"congr","d":[3]}], extra: ["AB = BC","∠BAC = ∠DCA"], reasons: ["given","common","SSS","SAS","AAS","RHS","congr","isos"], topic: "2D-vorms" }
      ]
    },
    {
      id: 1101,
      chapter: 11,
      name: "Hoeke van veelhoeke",
      fullName: "Die som van die binnehoeke van veelhoeke",
      lesson: {
        heading: "Hoeke van veelhoeke",
        sub: "Hoofstuk 11 · Onderwerp 3",
        body: `
<p>Trek al die hoeklyne vanuit een hoekpunt van 'n veelhoek. 'n Veelhoek met n sye word in (n − 2) driehoeke verdeel, en elke driehoek se hoeke tel op tot 180°.</p>
<div class="mf-fig" data-fig='{"t":"geo","w":220,"h":210,"pts":{"A":[1.8369701987210297e-16,3.0],"B":[-2.8531695488854605,0.9270509831248426],"C":[-1.7633557568774196,-2.427050983124842],"D":[1.7633557568774187,-2.427050983124843],"E":[2.853169548885461,0.9270509831248415]},"poly":[["A","B","C","D","E","fl"]],"seg":[["A","B"],["B","C"],["C","D"],["D","E"],["E","A"],["A","C","ac"],["A","D","ac"]],"txt":[[-1.25,0.5,"1","or"],[0,-1.3,"2","or"],[1.25,0.5,"3","or"]]}'></div>
<div class="def-box">
  <div class="def-box-title">📖 Som van die binnehoeke</div>
<p><span class="math">som = (n − 2) × 180°</span><br>'n Vyfhoek (n = 5): 3 × 180° = 540°. 'n Seshoek (n = 6): 4 × 180° = 720°.<br>In 'n <strong>reëlmatige</strong> veelhoek is al die hoeke gelyk, so elke hoek = (n − 2) × 180° ÷ n.</p>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: 'n reëlmatige agthoek</div>
  <div class="example-step"><span class="step-num">1</span><span>n = 8: som = 6 × 180° = 1 080°</span></div>
  <div class="example-step"><span class="step-num">2</span><span>Elke hoek = 1 080° ÷ 8 = <strong>135°</strong></span></div>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: bepaal die aantal sye</div>
  <div class="example-step"><span class="step-num">1</span><span>Die hoeke van 'n veelhoek tel op tot 1 440°. Hoeveel sye het dit?</span></div>
  <div class="example-step"><span class="step-num">2</span><span>(n − 2) × 180 = 1 440, so n − 2 = 8 en <strong>n = 10</strong>.</span></div>
</div>
          <div class="example-box">
            <div class="example-box-title">✏️ Binnehoek en buitehoek saam</div>
            <div class="example-step"><span class="step-num">1</span><span>Elke binnehoek van 'n reëlmatige veelhoek is 3 keer so groot as sy buitehoek. Hoeveel sye het dit?</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Noem die buitehoek e. Die binnehoek is 3e, en saam vorm hulle 'n reguit lyn: <span class="math">e + 3e = 180°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">4e = 180°</span>, so <span class="math">e = 45°</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Die buitehoeke tel op tot 360°: <span class="math">360° ÷ 45° = 8</span> sye.</span></div>
          </div>
<div class="tip-box"><span class="tip-icon">💡</span><span>Die buitehoeke van enige konvekse veelhoek, een by elke hoekpunt, tel altyd op tot 360°.</span></div>
          <div class="g8-sim" data-sim="1101"></div>
        `
      },
      questions: [
        {"type": "input", "text": "Wat is die som van die binnehoeke van 'n seshoek? (°)", "answer": "720", "topic": "Hoeke van veelhoeke"},
        {"type": "input", "text": "Wat is elke binnehoek van 'n reëlmatige vyfhoek? (°)", "answer": "108", "topic": "Hoeke van veelhoeke"},
        {"type": "input", "text": "Die binnehoeke van 'n veelhoek tel op tot 1 260°. Hoeveel sye het dit?", "answer": "9", "topic": "Hoeke van veelhoeke"},
        {"type": "input", "text": "Vier hoeke van 'n vyfhoek is 100°, 110°, 95° en 120°. Bepaal die vyfde hoek. (°)", "answer": "115", "topic": "Hoeke van veelhoeke"},
        {"type": "input", "text": "Wat is elke buitehoek van 'n reëlmatige seshoek? (°)", "answer": "60", "topic": "Hoeke van veelhoeke"},
        {"type": "mc", "text": "'n Reëlmatige veelhoek het binnehoeke van 150°. Hoeveel sye het dit?", "options": ["10", "11", "12", "15"], "answer": 2, "topic": "Hoeke van veelhoeke"},
        { type: "input", text: "Elke binnehoek van 'n reëlmatige veelhoek is 4 keer so groot as elke buitehoek. Hoeveel sye het die veelhoek?", answer: "10", topic: "Hoeke van veelhoeke" }
      ]
    },
    {
      id: 1102,
      chapter: 11,
      name: "Buitehoeke van driehoeke",
      fullName: "Die buitehoek van 'n driehoek en probleme daarmee oplos",
      lesson: {
        heading: "Buitehoeke van driehoeke",
        sub: "Hoofstuk 11 · Onderwerp 4",
        body: `
<p>As jy een sy van 'n driehoek verleng, is die hoek wat buite vorm 'n <strong>buitehoek</strong>.</p>
<div class="mf-fig" data-fig='{"t":"geo","w":300,"h":180,"view":[-0.4,-0.6,8,3.6],"pts":{"A":[0,0],"B":[5,0],"C":[1.8,3],"D":[7.5,0]},"lab":{"A":"sw","B":"s","C":"n","D":"s"},"seg":[["A","B"],["B","C"],["C","A"],["B","D","dash"]],"ang":[["C","B","D","x","hl",18],["B","A","C","a","ac",22],["A","C","B","c","ac",18]]}'></div>
<div class="def-box">
  <div class="def-box-title">📖 Buitehoekstelling</div>
<p>Die buitehoek is gelyk aan die som van die twee teenoorstaande binnehoeke: <span class="math">x = a + c</span>.<br>Hoekom? ∠ABC + x = 180° (reguit lyn) en ∠ABC + a + c = 180° (hoekesom), so x = a + c.</p>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld</div>
  <div class="example-step"><span class="step-num">1</span><span>a = 52°, c = 71°. Bepaal x en ∠ABC.</span></div>
  <div class="example-step"><span class="step-num">2</span><span>x = 52° + 71° = <strong>123°</strong> (buite∠ van △)</span></div>
  <div class="example-step"><span class="step-num">3</span><span>∠ABC = 180° − 123° = <strong>57°</strong> (∠e op 'n reguit lyn)</span></div>
</div>
<div class="tip-box"><span class="tip-icon">💡</span><span>Gee 'n rede by elke hoek wat jy vind: "buite∠ van △", "∠e op 'n reguit lyn", "∠-som van △".</span></div>
          <div class="g8-sim" data-sim="1102"></div>
        `
      },
      questions: [
        {"type": "input", "text": "Die teenoorstaande binnehoeke is 38° en 64°. Bepaal die buitehoek. (°)", "answer": "102", "topic": "Buitehoeke van driehoeke"},
        {"type": "input", "text": "'n Buitehoek is 140° en een teenoorstaande binnehoek is 85°. Bepaal die ander een. (°)", "answer": "55", "topic": "Buitehoeke van driehoeke"},
        {"type": "input", "text": "'n Buitehoek van 'n gelykbenige driehoek by sy basis is 110°. Bepaal die hoek by die tophoek. (°)", "answer": "40", "topic": "Buitehoeke van driehoeke"},
        {"type": "input", "text": "Die buitehoek is 3x en die teenoorstaande binnehoeke is x + 20° en 50°. Bepaal x. (°)", "answer": "35", "topic": "Buitehoeke van driehoeke"},
        {"type": "mc", "text": "'n Buitehoek van 'n driehoek is altyd:", "options": ["kleiner as albei teenoorstaande binnehoeke", "groter as elke teenoorstaande binnehoek", "gelyk aan 90°", "gelyk aan die aangrensende binnehoek"], "answer": 1, "topic": "Buitehoeke van driehoeke"},
        {"type": "input", "text": "Elke buitehoek van 'n gelyksydige driehoek is: (°)", "answer": "120", "topic": "Buitehoeke van driehoeke"},
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":170,\"pts\":{\"B\":[0,0],\"C\":[5,0],\"D\":[8,0],\"A\":[1.8,3.6],\"E\":[6.44,2.88]},\"seg\":[[\"B\",\"D\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"C\",\"E\",\"ac dash\"]],\"par\":[[\"B\",\"A\",1],[\"C\",\"E\",1]],\"ang\":[[\"B\",\"A\",\"C\",\"\",\"gn\",16],[\"A\",\"B\",\"C\",\"\",\"or\",18],[\"A\",\"C\",\"E\",\"\",\"gn\",22],[\"E\",\"C\",\"D\",\"\",\"or\",26]],\"lab\":{\"E\":\"ne\",\"D\":\"se\"}}'></div>In △ABC word BC verleng tot by D. CE word ewewydig aan BA getrek. Bewys dat ∠ACD = ∠A + ∠B.", answer: "proof", steps: [{"s":"CE ∥ BA","r":"constr"},{"s":"∠ACE = ∠A","r":"alt","d":[0]},{"s":"∠ECD = ∠B","r":"corr","d":[0]},{"s":"∠ACD = ∠ACE + ∠ECD = ∠A + ∠B","r":"above","d":[1,2]}], extra: ["∠ACE = ∠B","CE = BA"], reasons: ["constr","alt","corr","coint","vertopp","sumtri","given","above"], topic: "Buitehoeke van driehoeke" }
      ]
    },
    {
      id: 1103,
      chapter: 11,
      name: "Probleme met gelykvormige driehoeke",
      fullName: "Probleme oplos met kongruente en gelykvormige driehoeke",
      lesson: {
        heading: "Probleme met gelykvormige driehoeke",
        sub: "Hoofstuk 11 · Onderwerp 5",
        body: `
<p>In gelykvormige driehoeke is die hoeke gelyk en die sye in dieselfde verhouding. Vind die skaalfaktor uit een paar ooreenstemmende sye en gebruik dit dan vir die ander.</p>
<div class="mf-fig" data-fig='{"t":"geo","w":320,"h":170,"view":[-0.3,-0.6,13,4.6],"pts":{"A":[0,0],"B":[4,0],"C":[1.2,2],"D":[6,0],"E":[12,0],"F":[7.8,3]},"lab":{"A":"sw","B":"se","C":"n","D":"sw","E":"se","F":"n"},"seg":[["A","B","ln",null,"4"],["A","C","ln",null,"2,3"],["B","C","ln",null,"3,4"],["D","E","ln",null,"6"],["D","F","ln",null,"x"],["E","F","ln",null,"y"]],"poly":[["A","B","C","fl"],["D","E","F","fl2"]]}'></div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: △ABC ||| △DEF</div>
  <div class="example-step"><span class="step-num">1</span><span>Ooreenstemmende sye AB en DE: skaalfaktor = 6 ÷ 4 = 1,5.</span></div>
  <div class="example-step"><span class="step-num">2</span><span>x = DF = 1,5 × AC = 1,5 × 2,3 = <strong>3,45</strong></span></div>
  <div class="example-step"><span class="step-num">3</span><span>y = EF = 1,5 × BC = 1,5 × 3,4 = <strong>5,1</strong></span></div>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: die hoogte van 'n boom uit sy skaduwee</div>
  <div class="example-step"><span class="step-num">1</span><span>'n Paal van 1,5 m gooi 'n skaduwee van 2 m. Op dieselfde tyd gooi 'n boom 'n skaduwee van 12 m. Die son se strale vorm gelykvormige driehoeke.</span></div>
  <div class="example-step"><span class="step-num">2</span><span>hoogte ÷ 12 = 1,5 ÷ 2, so hoogte = 12 × 0,75 = <strong>9 m</strong></span></div>
</div>
<div class="tip-box"><span class="tip-icon">💡</span><span>Skryf die driehoeke met ooreenstemmende hoekpunte in dieselfde volgorde (△ABC ||| △DEF beteken A↔D, B↔E, C↔F), dan stem die sye ook ooreen.</span></div>
          <div class="g8-sim" data-sim="1103"></div>
        `
      },
      questions: [
        {"type": "input", "text": "△ABC ||| △PQR. AB = 5, PQ = 15 en BC = 7. Bepaal QR.", "answer": "21", "topic": "Probleme met gelykvormige driehoeke"},
        {"type": "input", "text": "'n Stok van 2 m gooi 'n skaduwee van 3 m. 'n Gebou gooi op dieselfde tyd 'n skaduwee van 27 m. Hoe hoog is die gebou? (m)", "answer": "18", "topic": "Probleme met gelykvormige driehoeke"},
        {"type": "mc", "text": "Twee driehoeke het hoeke 40°, 60°, 80° en 60°, 80°, 40°. Hulle is:", "options": ["gelykvormig", "beslis kongruent", "nie een nie", "net gelykvormig as hulle ewe groot is"], "answer": 0, "topic": "Probleme met gelykvormige driehoeke"},
        {"type": "input", "text": "Gelykvormige driehoeke het sye 4, 6, 8 en x, 9, 12. Bepaal x.", "answer": "6", "topic": "Probleme met gelykvormige driehoeke"},
        {"type": "mc", "text": "Watter voorwaarde is NIE genoeg om twee driehoeke kongruent te bewys nie?", "options": ["SSS", "SHS", "RHS", "HHH"], "answer": 3, "topic": "Probleme met gelykvormige driehoeke"},
        {"type": "input", "text": "Die skaalfaktor tussen twee gelykvormige driehoeke is 3. Die klein driehoek se omtrek is 14 cm. Wat is die groot een se omtrek? (cm)", "answer": "42", "topic": "Probleme met gelykvormige driehoeke"},
        { type: "input", text: "'n Persoon van 1,8 m lank staan 4 m van 'n lamppaal af. Hulle skaduwee is 2 m lank.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":200,\"pts\":{\"L\":[0,0],\"T\":[0,5.4],\"P\":[4,0],\"H\":[4,1.8],\"S\":[6,0]},\"seg\":[[\"L\",\"T\",\"ln\"],[\"P\",\"H\",\"hl\"],[\"L\",\"P\",null,null,\"4 m\"],[\"P\",\"S\",null,null,\"2 m\"],[\"T\",\"S\",\"ac dash\"]],\"ra\":[[\"T\",\"L\",\"S\"],[\"H\",\"P\",\"S\"]],\"nolab\":[\"L\",\"T\",\"P\",\"H\",\"S\"],\"txt\":[[-0.5,2.7,\"?\",\"ac\",\"end\"],[3.8,0.8,\"1,8 m\",\"hl\",\"end\"]]}'></div>Hoe hoog is die lamppaal? (m)", answer: "5.4", altAnswers: ["5,4"], topic: "Probleme met gelykvormige driehoeke" }
      ]
    },
    {
      id: 1104,
      chapter: 11,
      name: "Hfst 11 Eksamenfokus",
      fullName: "Eksamenoefening: meetkunde van 2D-vorms",
      lesson: {
        heading: "Hfst 11 Eksamenfokus",
        sub: "Hoofstuk 11 · Onderwerp 6",
        body: `
<p>Hierdie vrae meng die hele hoofstuk, soos 'n toets doen. Gee 'n rede vir elke hoek of sy wat jy bereken.</p>
<div class="tip-box"><span class="tip-icon">💡</span><span>Skryf die reël of formule neer wat jy gebruik, vervang dan, en gee die antwoord met eenhede. Punte word vir elke stap gegee.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "In △ABC is ∠A = 2x, ∠B = 3x en ∠C = 4x. Bepaal ∠C. (°)", "answer": "80", "topic": "Hfst 11 Eksamenfokus"},
        {"type": "input", "text": "'n Parallelogram het een hoek van 65°. Wat is die hoek langs dit? (°)", "answer": "115", "topic": "Hfst 11 Eksamenfokus"},
        {"type": "mc", "text": "Watter vierhoek het presies een paar parallelle sye?", "options": ["parallelogram", "vlieër", "trapesium", "ruit"], "answer": 2, "topic": "Hfst 11 Eksamenfokus"},
        {"type": "input", "text": "Wat is die som van die binnehoeke van 'n tienhoek (10 sye)? (°)", "answer": "1440", "topic": "Hfst 11 Eksamenfokus"},
        {"type": "input", "text": "In 'n gelykbenige driehoek is die twee gelyke hoeke elk 72°. Wat is die derde hoek? (°)", "answer": "36", "topic": "Hfst 11 Eksamenfokus"},
        { type: "input", text: "ABCD is 'n vierkant en CDE is 'n gelyksydige driehoek wat op DC gebou is, buite die vierkant.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":220,\"h\":230,\"pts\":{\"A\":[0,0],\"B\":[4,0],\"C\":[4,4],\"D\":[0,4],\"E\":[2,7.46]},\"poly\":[[\"A\",\"B\",\"C\",\"D\"]],\"seg\":[[\"A\",\"B\"],[\"B\",\"C\"],[\"C\",\"D\"],[\"D\",\"A\"],[\"D\",\"E\"],[\"C\",\"E\"],[\"A\",\"E\",\"ac\"]],\"ra\":[[\"B\",\"A\",\"D\"]],\"tick\":[[\"A\",\"D\"],[\"D\",\"E\"],[\"C\",\"E\"],[\"D\",\"C\"]]}'></div>Bereken ∠AED. (°)", answer: "15", topic: "Hfst 11 Eksamenfokus" }
      ]
    },
  ],
  workbook: {
    chapter: 11, chapterName: "Meetkunde van 2D-vorms",
    topics: [
      {
        name: "Driehoeke en Vierhoeke",
        questions: [
          {
            num: "1",
            text: "In driehoek ABC: hoek A = (2x + 10)°, hoek B = (3x - 5)° en hoek C = (x + 25)°.",
            parts: [
              { label: "a)", text: "Vind x.", marks: 3 },
              { label: "b)", text: "Vind elke hoek.", marks: 3 },
              { label: "c)", text: "Klassifiseer die driehoek (skerp, stomp of reghoekig).", marks: 2 },
            ]
          },
          {
            num: "2",
            text: "ABCD is 'n parallelogram. Hoek A = (4y - 10)° en hoek B = (2y + 10)°.",
            parts: [
              { label: "a)", text: "Vind y. (Gebruik die mede-binnehoek-eienskap: A + B = 180°)", marks: 3 },
              { label: "b)", text: "Vind al vier hoeke van die parallelogram.", marks: 3 },
            ]
          },
        ]
      },
      {
        name: "Gelykvormigheid en Kongruensie",
        questions: [
          {
            num: "3",
            text: "Twee gelykvormige driehoeke het ooreenstemmende sye in die verhouding 2 : 5.",
            parts: [
              { label: "a)", text: "As die kleiner driehoek 'n omtrek van 18 cm het, vind die omtrek van die groter driehoek.", marks: 2 },
              { label: "b)", text: "As die groter driehoek 'n oppervlakte van 100 cm² het, vind die oppervlakte van die kleiner driehoek.", marks: 3 },
            ]
          },
        ]
      },
      {
        "name": "Hoeke van veelhoeke",
        "questions": [
          {
            "num": "4",
            "text": "Veelhoeke en driehoeke.",
            "parts": [
              {
                "label": "a)",
                "text": "Bereken elke binnehoek van 'n reëlmatige 12-hoek.",
                "marks": 2
              },
              {
                "label": "b)",
                "text": "In △PQR word QR verleng tot S. ∠P = 48° en ∠PRS = 115°. Bereken ∠Q, met redes.",
                "marks": 3
              },
              {
                "label": "c)",
                "text": "'n Leerder van 1,8 m gooi 'n skaduwee van 1,2 m. 'n Vlagpaal gooi op dieselfde tyd 'n skaduwee van 6 m. Hoe hoog is die vlagpaal?",
                "marks": 3
              }
            ]
          }
        ]
      },
    ]
  },
  answerKey: {
    chapter: 11, chapterName: "Hoofstuk 11 — Meetkunde van 2D-vorms",
    topics: [
      {
        name: "Driehoeke en Vierhoeke",
        answers: [
          { num: "Q1a", ans: "x = 25", note: "(2x+10)+(3x−5)+(x+25)=180 (∠-som van △) → 6x+30=180 → x=25" },
          { num: "Q1b", ans: "A = 60°, B = 70°, C = 50°", note: "Vervang x = 25 in elk: 2(25)+10, 3(25)−5, 25+25" },
          { num: "Q1c", ans: "Skerphoekige driehoek", note: "Alle hoeke kleiner as 90°" },
          { num: "Q2a", ans: "y = 30", note: "(4y−10)+(2y+10)=180 (ko-binne ∠e, AD ∥ BC) → 6y=180 → y=30" },
          { num: "Q2b", ans: "A = C = 110°; B = D = 70°", note: "Oorstaande hoeke van 'n parallelogram gelyk; mede-binnehoeke vul mekaar aan" },
        ]
      },
      {
        name: "Gelykvormigheid en Kongruensie",
        answers: [
          { num: "Q3a", ans: "45 cm", note: "18 × 5/2 = 45" },
          { num: "Q3b", ans: "16 cm²", note: "Oppervlakteverhouding = (2/5)² = 4/25; kleiner = 100 × 4/25 = 16 cm²" },
        ]
      },
      {
        "name": "Hoeke van veelhoeke",
        "answers": [
          {
            "num": "Q4a",
            "ans": "150°",
            "note": "(12 − 2) × 180 = 1 800; 1 800 ÷ 12 = 150"
          },
          {
            "num": "Q4b",
            "ans": "∠Q = 67°",
            "note": "buite∠ van △: 115 = 48 + ∠Q"
          },
          {
            "num": "Q4c",
            "ans": "9 m",
            "note": "h/6 = 1,8/1,2 = 1,5"
          }
        ]
      },
    ]
  }
});
