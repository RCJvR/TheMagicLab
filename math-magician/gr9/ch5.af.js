// Math Magician — Graad 9, Hoofstuk 5 data
// Numeriese en Meetkundige Patrone

MathMagician.registerChapter(5, {
  topics: [
    {
      id: 9,
      chapter: 5,
      name: "Numeriese patrone",
      fullName: "Numeriese patrone — rye en die algemene term",
      lesson: {
        heading: "Numeriese patrone en die algemene term",
        sub: "Hoofstuk 5 · Onderwerp 1",
        body: `
          <p>'n <strong>Ry</strong> is 'n geordende lys getalle. In Graad 9 vind ons die <strong>algemene term (Tₙ)</strong> — 'n formule wat enige term gee vanaf sy posisienommer n.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Rekenkundige ry</div>
            <p>
              Elke term word verkry deur 'n konstante <strong>gemeenskaplike verskil (d)</strong> by te tel.<br>
              <span class="math">Tₙ = a + (n-1)d</span> waar a = eerste term, d = konstante verskil.<br><br>
              <strong>Bepaling van d:</strong> d = T2 - T1 = T3 - T2<br>
              <strong>Bepaling van 'n term:</strong> vervang n in die Tₙ-formule.
            </p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Uitgewerkte voorbeeld</div>
            <div class="example-step"><span class="step-num">1</span><span>Ry: 5, 8, 11, 14, … → d = 3, a = 5</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Tₙ = 5 + (n-1)(3) = 5 + 3n - 3 = 3n + 2</span></div>
            <div class="example-step"><span class="step-num">3</span><span>T10 = 3(10) + 2 = 32. Kontroleer: 5, 8, 11, 14, 17, 20, 23, 26, 29, 32 ✓</span></div>
            <div class="example-step"><span class="step-num">4</span><span>Is 50 'n term? 3n + 2 = 50 → n = 16. Ja, T16 = 50.</span></div>
            <div class="example-step"><span class="step-num">5</span><span>Is 51 'n term? 3n + 2 = 51 → n = 16,33. Nee (nie 'n natuurlike getal nie).</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ 'n Reël met n²</div>
            <div class="example-step"><span class="step-num">1</span><span>Vind die reël vir 3 ; 6 ; 11 ; 18 ; 27 ; …</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Die verskille is 3, 5, 7 en 9. Hulle is nie dieselfde nie, so die reël is nie lineêr nie.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>Vergelyk met die kwadraatgetalle 1 ; 4 ; 9 ; 16 ; 25. Elke term is 2 meer, so <span class="math">Tₙ = n² + 2</span>.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>Watter term is 102? <span class="math">n² + 2 = 102</span>, so <span class="math">n² = 100</span> en <span class="math">n = 10</span>.</span></div>
            <div class="example-step"><span class="step-num">5</span><span>As daar 'n getal voor n² staan, deel eers daardeur: <span class="math">2n² = 50</span> gee <span class="math">n² = 25</span> en <span class="math">n = 5</span>.</span></div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>In baie vuurhoutjiepatrone voeg elke nuwe figuur d vuurhoutjies by. Kyk na wat elke keer bygevoeg word, nie net na die totaal nie.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Probeer dit &#8212; Lineêre Ry-verkenner</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Voer die eerste term en gemeenskaplike verskil in. Sien die ry, algemene term, en enige T&#8345;.</p>
            <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;">
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Eerste term (a)</label><input id="seqA" type="number" value="3" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Gemeenskaplike verskil (d)</label><input id="seqD" type="number" value="4" style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">n =</label><input id="seqN" type="number" value="10" min="1" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
            </div>
            <div id="seqOut" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            function update(){
              const a=parseFloat(document.getElementById('seqA').value)||0;
              const d=parseFloat(document.getElementById('seqD').value)||0;
              const n=parseInt(document.getElementById('seqN').value)||1;
              const terms=Array.from({length:8},function(_,i){return a+i*d;});
              const tn=a+(n-1)*d;
              const c=a-d;
              const genStr=d===0?String(a):d+'n'+(c>0?' + '+c:c<0?' \u2212 '+Math.abs(c):'');
              document.getElementById('seqOut').innerHTML=[
                '<div><span style="color:rgba(221,225,240,0.62);width:130px;display:inline-block;">Eerste 8 terme:</span><span style="color:#a5b4fc;">'+terms.join(', ')+', …</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);width:130px;display:inline-block;">Algemene term:</span><span style="color:#fbbf24;">T\u2099 = '+genStr+'</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);width:130px;display:inline-block;">T<sub>'+n+'</sub>:</span><span style="color:#6ee7b7;font-size:15px;font-weight:700;">'+tn+'</span></div>',
              ].join('');
            }
            ['seqA','seqD','seqN'].forEach(function(id){document.getElementById(id).addEventListener('input',update);});
            update();
          })();
          </script>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Probeer dit &#8212; Meetkundige Patroon-bouer</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Stel die beginwaarde en hoeveel elemente per stap bygevoeg word. Sien die visuele patroon en formule groei.</p>
            <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;">
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Begin (a)</label><input id="gpA" type="number" value="4" min="1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">By elke stap (d)</label><input id="gpD" type="number" value="3" min="1" style="width:65px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Wys posisies</label><input id="gpSteps" type="number" value="5" min="1" max="8" style="width:55px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;"></div>
            </div>
            <svg id="gpSvg" viewBox="0 0 340 60" style="width:100%;max-width:340px;border-radius:8px;background:rgba(10,15,30,0.55);margin-bottom:10px;"></svg>
            <div id="gpOut" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            function update(){
              var a=parseInt(document.getElementById('gpA').value)||1;
              var d=parseInt(document.getElementById('gpD').value)||1;
              var steps=Math.min(parseInt(document.getElementById('gpSteps').value)||5,8);
              var terms=Array.from({length:steps},function(_,i){return a+i*d;});
              var svg=document.getElementById('gpSvg');
              var cols=steps,colW=340/cols,dotR=3,dotsPerRow=6;
              var svgH=60;svg.setAttribute('viewBox','0 0 340 '+svgH);
              var cells='';
              terms.forEach(function(count,idx){
                var cx=idx*colW+colW/2;
                // Draw dots to represent the count (max shown = 20 visually)
                var shown=Math.min(count,20);
                var rows=Math.ceil(shown/dotsPerRow);
                for(var i=0;i<shown;i++){
                  var col=i%dotsPerRow,row=Math.floor(i/dotsPerRow);
                  var dx=cx-(Math.min(shown,dotsPerRow)-1)*5/2+col*5;
                  var dy=svgH-10-row*8;
                  cells+='<circle cx="'+dx+'" cy="'+dy+'" r="'+dotR+'" fill="#6366f1" opacity="0.85"/>';
                }
                cells+='<text x="'+cx+'" y="12" text-anchor="middle" font-size="8" fill="rgba(245,158,11,0.80)" font-family="Syne,sans-serif" font-weight="700">n='+(idx+1)+'</text>';
                cells+='<text x="'+cx+'" y="22" text-anchor="middle" font-size="7" fill="rgba(221,225,240,0.62)" font-family="JetBrains Mono,monospace">'+count+'</text>';
              });
              svg.innerHTML=cells;
              var c=a-d;
              var genStr=(d===0?String(a):(d===1?'n':(d>0?d+'n':'-'+Math.abs(d)+'n')))+(c>0?' + '+c:c<0?' - '+Math.abs(c):'');
              document.getElementById('gpOut').innerHTML=[
                '<div><span style="color:rgba(221,225,240,0.62);min-width:140px;display:inline-block;">Ry:</span><span style="color:#a5b4fc;">'+terms.join(', ')+', …</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);min-width:140px;display:inline-block;">Algemene term Tₙ:</span><span style="color:#fbbf24;font-weight:700;">'+genStr+'</span></div>',
                '<div><span style="color:rgba(221,225,240,0.62);min-width:140px;display:inline-block;">T<sub>20</sub>:</span><span style="color:#6ee7b7;font-weight:700;">'+(a+19*d)+'</span></div>',
              ].join('');
            }
            ['gpA','gpD','gpSteps'].forEach(function(id){document.getElementById(id).addEventListener('input',update);});
            update();
          })();
          </script>
        `
      },
      questions: [
        { type: "mc", text: "Driehoeke word met vuurhoutjies gebou: 1 driehoek = 3, 2 = 5, 3 = 7. Die algemene term is:", options: ["Tₙ = 3n", "Tₙ = 2n + 1", "Tₙ = n + 2", "Tₙ = 2n - 1"], answer: 1, topic: "Patrone" },
        { type: "input", text: "Deur die driehoek-vuurhoutjiepatroon Tₙ = 2n + 1 te gebruik, hoeveel vuurhoutjies word vir 20 driehoeke benodig?", answer: "41", topic: "Patrone" },
        { type: "mc", text: "'n Patroon van vierkante gebruik teëls: 1 vierkant = 1, 2 in 'n ry = 4, 3 = 9. Dit is:", options: ["Rekenkundig", "Meetkundig (vermenigvuldiging)", "Vierkantsgetalle", "Fibonacci"], answer: 2, topic: "Patrone" },
        { type: "input", text: "Vir 'n puntpatroon waar Tₙ = n² + 1, vind T6.", answer: "37", topic: "Patrone" },
        { type: "mc", text: "Patroonposisies toon 4, 9, 16, 25 kolletjies. Wat is T10?", options: ["100", "101", "121", "36"], answer: 2, topic: "Patrone" },
        { type: "input", text: "'n Ry het algemene term Tₙ = 3n² - 2. Vir watter waarde van n is Tₙ = 73?", answer: "5", topic: "Patrone" },
        { type: "input", text: "Patroon A het algemene term Tₙ = 5n - 2. Patroon B het algemene term Tₙ = 3n + 8. Vir watter waarde van n gee die twee patrone gelyke terme?", answer: "5", topic: "Patrone" },
      ]
    },
    {
      id: 501,
      chapter: 5,
      name: "Meetkundige patrone",
      fullName: "Meetkundige patrone met 'n konstante verhouding",
      lesson: {
        heading: "Meetkundige patrone",
        sub: "Hoofstuk 5 · Onderwerp 2",
        body: `
<p>In 'n <strong>meetkundige patroon</strong> is elke term die vorige term <em>vermenigvuldig</em> met dieselfde getal, die <strong>konstante verhouding</strong> r. In 'n lineêre patroon <em>tel</em> jy elke keer dieselfde getal by.</p>
<div class="def-box">
  <div class="def-box-title">📖 Die reël vind</div>
<p>Konstante verhouding: r = T₂ ÷ T₁ = T₃ ÷ T₂.<br>Algemene term: <span class="math">Tₙ = a × rⁿ⁻¹</span>, waar a die eerste term is.</p>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: 3 ; 6 ; 12 ; 24 ; …</div>
  <div class="example-step"><span class="step-num">1</span><span>6 ÷ 3 = 2, 12 ÷ 6 = 2: die verhouding is konstant, r = 2, en a = 3.</span></div>
  <div class="example-step"><span class="step-num">2</span><span><span class="math">Tₙ = 3 × 2ⁿ⁻¹</span></span></div>
  <div class="example-step"><span class="step-num">3</span><span><span class="math">T₈ = 3 × 2⁷ = 3 × 128 = 384</span></span></div>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: 'n halveringspatroon</div>
  <div class="example-step"><span class="step-num">1</span><span>'n Bal word van 64 cm laat val. Elke bons bereik die helfte van die vorige hoogte: 64 ; 32 ; 16 ; …</span></div>
  <div class="example-step"><span class="step-num">2</span><span>r = 1/2, so die 5de hoogte is 64 × (1/2)⁴ = 64 ÷ 16 = <strong>4 cm</strong>.</span></div>
</div>
<div class="tip-box"><span class="tip-icon">💡</span><span>Toets eers die verskille. Konstante verskil: lineêr (Tₙ = dn + c). Konstante verhouding: meetkundig. Nie een nie: soek kwadrate, derdemagte of 'n ander reël.</span></div>
          <div class="g8-sim" data-sim="501"></div>
        `
      },
      questions: [
        {"type": "input", "text": "Bepaal die volgende term: 5 ; 15 ; 45 ; …", "answer": "135", "topic": "Meetkundige patrone"},
        {"type": "input", "text": "Wat is die konstante verhouding van 96 ; 48 ; 24 ; 12 ; …? Gee 'n breuk of desimale breuk.", "answer": "1/2", "altAnswers": ["0.5", "0,5"], "topic": "Meetkundige patrone"},
        {"type": "mc", "text": "Watter patroon is meetkundig?", "options": ["2 ; 5 ; 8 ; 11", "1 ; 4 ; 9 ; 16", "2 ; 6 ; 18 ; 54", "10 ; 8 ; 6 ; 4"], "answer": 2, "topic": "Meetkundige patrone"},
        {"type": "input", "text": "Tₙ = 2 × 3ⁿ⁻¹. Bereken T₅.", "answer": "162", "topic": "Meetkundige patrone"},
        {"type": "mc", "text": "Die algemene term van 4 ; 8 ; 16 ; 32 ; … is:", "options": ["Tₙ = 4n", "Tₙ = 4 × 2ⁿ⁻¹", "Tₙ = 2ⁿ", "Tₙ = 4n + 4"], "answer": 1, "topic": "Meetkundige patrone"},
        {"type": "input", "text": "'n Bakteriekolonie verdubbel elke uur. Dit begin met 50 bakterieë. Hoeveel is daar na 6 uur?", "answer": "3200", "topic": "Meetkundige patrone"},
        { type: "input", text: "'n Boodskap word in uur 1 aan 3 mense gestuur. In elke volgende uur stuur almal wat dit die vorige uur ontvang het, dit aan 3 nuwe mense. In watter uur ontvang meer as 1 000 nuwe mense dit?", answer: "7", topic: "Meetkundige patrone" }
      ]
    },
    {
      id: 502,
      chapter: 5,
      name: "Patrone uit prente",
      fullName: "Patrone uit prente en tabelle met 'n algemene reël beskryf",
      lesson: {
        heading: "Patrone uit prente",
        sub: "Hoofstuk 5 · Onderwerp 3",
        body: `
<p>Baie patrone word as prente gewys: vuurhoutjies, teëls of kolletjies. Tel elke prent, plaas die tellings in 'n tabel, en vind dan die reël.</p>
<div class="mf-fig" data-fig='{"t":"geo","w":320,"h":110,"pad":16,"view":[-0.3,-1,9.3,1.3],"pts":{"b0_0":[0,0],"t0_0":[0,1],"b0_1":[1,0],"t0_1":[1,1],"b2.5_0":[2.5,0],"t2.5_0":[2.5,1],"b2.5_1":[3.5,0],"t2.5_1":[3.5,1],"b2.5_2":[4.5,0],"t2.5_2":[4.5,1],"b6.0_0":[6.0,0],"t6.0_0":[6.0,1],"b6.0_1":[7.0,0],"t6.0_1":[7.0,1],"b6.0_2":[8.0,0],"t6.0_2":[8.0,1],"b6.0_3":[9.0,0],"t6.0_3":[9.0,1]},"nolab":["b0_0","t0_0","b0_1","t0_1","b2.5_0","t2.5_0","b2.5_1","t2.5_1","b2.5_2","t2.5_2","b6.0_0","t6.0_0","b6.0_1","t6.0_1","b6.0_2","t6.0_2","b6.0_3","t6.0_3"],"seg":[["b0_0","t0_0","or"],["b0_1","t0_1","or"],["b0_0","b0_1","or"],["t0_0","t0_1","or"],["b2.5_0","t2.5_0","or"],["b2.5_1","t2.5_1","or"],["b2.5_2","t2.5_2","or"],["b2.5_0","b2.5_1","or"],["t2.5_0","t2.5_1","or"],["b2.5_1","b2.5_2","or"],["t2.5_1","t2.5_2","or"],["b6.0_0","t6.0_0","or"],["b6.0_1","t6.0_1","or"],["b6.0_2","t6.0_2","or"],["b6.0_3","t6.0_3","or"],["b6.0_0","b6.0_1","or"],["t6.0_0","t6.0_1","or"],["b6.0_1","b6.0_2","or"],["t6.0_1","t6.0_2","or"],["b6.0_2","b6.0_3","or"],["t6.0_2","t6.0_3","or"]],"txt":[[0.5,-0.7,"4","mu"],[3.5,-0.7,"7","mu"],[7.5,-0.7,"10","mu"]],"cap":"1, 2 en 3 vierkante het 4, 7 en 10 vuurhoutjies nodig."}'></div>
<div class="math-block">Vierkante (n)      1   2   3   4
Vuurhoutjies (Tₙ)  4   7  10  13</div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: vind en gebruik die reël</div>
  <div class="example-step"><span class="step-num">1</span><span>Die verskil is elke keer 3, so Tₙ = 3n + c. Met n = 1: 3 + c = 4, so c = 1.</span></div>
  <div class="example-step"><span class="step-num">2</span><span>Reël: <span class="math">Tₙ = 3n + 1</span>. Dit maak sin: elke nuwe vierkant voeg 3 vuurhoutjies by die eerste een.</span></div>
  <div class="example-step"><span class="step-num">3</span><span>Vuurhoutjies vir 50 vierkante: T₅₀ = 3 × 50 + 1 = <strong>151</strong>.</span></div>
  <div class="example-step"><span class="step-num">4</span><span>Watter prent gebruik 100 vuurhoutjies? 3n + 1 = 100, so 3n = 99 en <strong>n = 33</strong>.</span></div>
</div>
<div class="tip-box"><span class="tip-icon">💡</span><span>Om die posisie n van 'n gegewe term te vind, stel die reël gelyk aan die term en los op. As n nie 'n heelgetal is nie, is die term nie in die patroon nie.</span></div>
          <div class="g8-sim" data-sim="502"></div>
        `
      },
      questions: [
        {"type": "input", "text": "Vuurhoutjievierkante in 'n ry gebruik 4 ; 7 ; 10 ; … vuurhoutjies. Hoeveel vuurhoutjies is nodig vir 20 vierkante?", "answer": "61", "topic": "Patrone uit prente"},
        {"type": "mc", "text": "'n Teëlpatroon het 5 ; 9 ; 13 ; 17 ; … teëls. Die reël is:", "options": ["Tₙ = 4n + 1", "Tₙ = 5n", "Tₙ = n + 4", "Tₙ = 4n + 5"], "answer": 0, "topic": "Patrone uit prente"},
        {"type": "input", "text": "Tₙ = 6n − 2. Watter term (n) is gelyk aan 100?", "answer": "17", "topic": "Patrone uit prente"},
        {"type": "mc", "text": "Is 75 'n term van Tₙ = 4n − 1?", "options": ["Ja, n = 19", "Ja, n = 18,5", "Nee, n is nie 'n heelgetal nie", "Nee, die patroon daal"], "answer": 0, "topic": "Patrone uit prente"},
        {"type": "input", "text": "Kolletjies vorm driehoeke: 1 ; 3 ; 6 ; 10 ; … Wat is die volgende term?", "answer": "15", "topic": "Patrone uit prente"},
        {"type": "input", "text": "'n Tabel: n = 1, 2, 3 gee y = 7, 12, 17. Bepaal y wanneer n = 10.", "answer": "52", "topic": "Patrone uit prente"},
        { type: "input", text: "Vierkantige tafels word in 'n ry aanmekaar geskuif. Een tafel sit 4 mense, twee tafels sit 6 en drie tafels sit 8. Hoeveel tafels is nodig om 50 mense te laat sit?", answer: "24", topic: "Patrone uit prente" }
      ]
    },
    {
      id: 503,
      chapter: 5,
      name: "Hfst 5 Eksamenfokus",
      fullName: "Eksamenoefening: numeriese en meetkundige patrone",
      lesson: {
        heading: "Hfst 5 Eksamenfokus",
        sub: "Hoofstuk 5 · Onderwerp 4",
        body: `
<p>Hierdie vrae meng die hele hoofstuk, soos 'n toets doen. Besluit eers of die patroon bytel (lineêr) of vermenigvuldig (meetkundig).</p>
<div class="tip-box"><span class="tip-icon">💡</span><span>Skryf die reël of formule neer wat jy gebruik, vervang dan, en gee die antwoord met eenhede. Punte word vir elke stap gegee.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "Bepaal T₁₀ van 2 ; 9 ; 16 ; 23 ; …", "answer": "65", "topic": "Hfst 5 Eksamenfokus"},
        {"type": "input", "text": "Bepaal die volgende term: 1 ; −2 ; 4 ; −8 ; …", "answer": "16", "topic": "Hfst 5 Eksamenfokus"},
        {"type": "mc", "text": "Die reël vir 1 ; 4 ; 9 ; 16 ; … is:", "options": ["Tₙ = 3n + 1", "Tₙ = 4n", "Tₙ = n²", "Tₙ = 2ⁿ"], "answer": 2, "topic": "Hfst 5 Eksamenfokus"},
        {"type": "input", "text": "Tₙ = 50 − 3n. Bereken T₂₀.", "answer": "-10", "topic": "Hfst 5 Eksamenfokus"},
        {"type": "input", "text": "'n Meetkundige patroon het T₁ = 81 en r = 1/3. Bereken T₄.", "answer": "3", "topic": "Hfst 5 Eksamenfokus"},
        {"type": "input", "text": "Bepaal die ontbrekende term: 7 ; 11 ; __ ; 19 ; 23", "answer": "15", "topic": "Hfst 5 Eksamenfokus"},
        { type: "input", text: "'n Vuurhoutjiepatroon gebruik 5 vuurhoutjies vir figuur 1, 9 vir figuur 2 en 13 vir figuur 3. Lerato het 250 vuurhoutjies. Wat is die grootste figuurnommer wat sy volledig kan bou?", answer: "62", topic: "Hfst 5 Eksamenfokus" }
      ]
    },
  ],
  workbook: {
    chapter: 5, chapterName: "Numeriese en Meetkundige Patrone",
    topics: [
      {
        name: "Numeriese Patrone",
        questions: [
          {
            num: "1",
            text: "Beskou die ry: 3, 7, 11, 15, …",
            parts: [
              { label: "a)", text: "Skryf die volgende twee terme neer.", marks: 2 },
              { label: "b)", text: "Bepaal die algemene term Tₙ.", marks: 3 },
              { label: "c)", text: "Bereken die 25ste term.", marks: 2 },
              { label: "d)", text: "Bepaal of 99 'n term is. Wys alle berekeninge.", marks: 3 },
            ]
          },
          {
            num: "2",
            text: "Die algemene term van 'n ry is Tₙ = 2n² - 1.",
            parts: [
              { label: "a)", text: "Skryf die eerste 4 terme neer.", marks: 2 },
              { label: "b)", text: "Vind die waarde van n waarvoor Tₙ = 31.", marks: 3 },
            ]
          },
        ]
      },
      {
        name: "Meetkundige Patrone",
        questions: [
          {
            num: "3",
            text: "Vyfhoeke word met vuurhoutjies in 'n ry geteken (wat sye deel): 1 vyfhoek = 5, 2 vyfhoeke = 9, 3 = 13.",
            parts: [
              { label: "a)", text: "Skryf die algemene term vir die aantal vuurhoutjies neer.", marks: 3 },
              { label: "b)", text: "Hoeveel vuurhoutjies word vir 15 vyfhoeke benodig?", marks: 2 },
              { label: "c)", text: "Kan presies 81 vuurhoutjies 'n volledige ry vyfhoeke maak?", marks: 3 },
            ]
          },
        ]
      },
      {
        "name": "Patrone uit prente",
        "questions": [
          {
            "num": "4",
            "text": "'n Patroon van tafels en stoele: 1 tafel sit 4, 2 tafels in 'n ry sit 6, 3 tafels sit 8.",
            "parts": [
              {
                "label": "a)",
                "text": "Skryf die algemene reël vir die aantal stoele neer.",
                "marks": 2
              },
              {
                "label": "b)",
                "text": "Hoeveel stoele pas om 25 tafels?",
                "marks": 2
              },
              {
                "label": "c)",
                "text": "Hoeveel tafels is nodig vir 60 mense?",
                "marks": 2
              }
            ]
          }
        ]
      },
    ]
  },
  answerKey: {
    chapter: 5, chapterName: "Hoofstuk 5 — Numeriese en Meetkundige Patrone",
    topics: [
      {
        name: "Numeriese Patrone",
        answers: [
          { num: "Q1a", ans: "19 en 23", note: "d = 4" },
          { num: "Q1b", ans: "Tₙ = 4n - 1", note: "a = 3, d = 4: Tₙ = 3 + (n-1)(4) = 4n - 1" },
          { num: "Q1c", ans: "99", note: "T25 = 4(25) - 1 = 99" },
          { num: "Q1d", ans: "Ja, T25 = 99", note: "4n - 1 = 99 → n = 25, wat 'n natuurlike getal is" },
          { num: "Q2a", ans: "1, 7, 17, 31", note: "2(1)²-1=1; 2(2)²-1=7; 2(3)²-1=17; 2(4)²-1=31" },
          { num: "Q2b", ans: "n = 4", note: "2n²-1=31 → 2n²=32 → n²=16 → n=4" },
        ]
      },
      {
        name: "Meetkundige Patrone",
        answers: [
          { num: "Q3a", ans: "Tₙ = 4n + 1", note: "a = 5, d = 4; Tₙ = 5 + (n-1)4 = 4n + 1" },
          { num: "Q3b", ans: "61 vuurhoutjies", note: "T15 = 4(15) + 1 = 61" },
          { num: "Q3c", ans: "Ja — 20 vyfhoeke: 4n+1 = 81 → n = 20", note: "n = 20, 'n natuurlike getal" },
        ]
      },
      {
        "name": "Patrone uit prente",
        "answers": [
          {
            "num": "Q4a",
            "ans": "Tₙ = 2n + 2",
            "note": "Verskil 2; 2(1) + c = 4, c = 2"
          },
          {
            "num": "Q4b",
            "ans": "52 stoele",
            "note": "2 × 25 + 2"
          },
          {
            "num": "Q4c",
            "ans": "29 tafels",
            "note": "2n + 2 = 60, n = 29"
          }
        ]
      },
    ]
  }
});
