// Math Magician — Graad 9, Hoofstuk 12 data (Afrikaans)
// Meetkunde van Reguit Lyne

MathMagician.registerChapter(12, {
  topics: [
    {
      id: 23,
      chapter: 12,
      name: "Hoekverhoudings",
      fullName: "Hoekverhoudings by reguit lyne",
      lesson: {
        heading: "Hoekverhoudings by reguit lyne",
        sub: "Hoofstuk 12 · Onderwerp 1",
        body: `
          <p>Verskeie belangrike hoekverhoudings ontstaan wanneer lyne mekaar sny, of wanneer ewewydige lyne deur 'n transversaal gesny word.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Basiese hoekverhoudings</div>
            <p>
              <strong>Hoeke op 'n reguit lyn:</strong> som = 180° (supplementêr)<br>
              <strong>Hoeke rondom 'n punt:</strong> som = 360°<br>
              <strong>Regoorstaande hoeke:</strong> gelyk (gevorm deur snydende lyne)<br>
              <strong>Komplementêre hoeke:</strong> som = 90°<br>
              <strong>Supplementêre hoeke:</strong> som = 180°
            </p>
          </div>
          <div class="def-box">
            <div class="def-box-title">📖 Ewewydige lyne gesny deur 'n transversaal</div>
            <p>
              <strong>Ooreenkomstige hoeke (F-hoeke):</strong> gelyk<br>
              <strong>Verwisselende binnehoeke (Z-hoeke):</strong> gelyk<br>
              <strong>Mede-binnehoeke (C-hoeke):</strong> supplementêr (tel op tot 180°)<br><br>
              <em>Hierdie verhoudings werk ook in OMGEKEERDE rigting: as enige paar aan die voorwaarde voldoen, is die lyne ewewydig.</em>
            </p>
          </div>
          <div class="def-box" data-board="letters">
            <div class="def-box-title">📖 Die letters: Z, N, F en C</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:16px 18px;margin:12px 0 4px;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: verwisselende hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: verwisselende hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: ooreenkomstige hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: ooreenkomstige hoeke</strong><br>Gelyk</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: mede-binnehoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: mede-binnehoeke</strong><br>Tel op tot 180°</p></div>
            </div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Gee altyd 'n rede by elke hoekberekening. "Regoorst. ∠e", "Verw. binnehoeke, AB ∥ CD", "Mede-binnehoeke, PQ ∥ RS" — redes verdien punte.</span></div>
          <div class="example-box">
            <div class="example-box-title">✏️ Hoeke met x, en hoeke in 'n verhouding</div>
            <div class="example-step"><span class="step-num">1</span><span>Die vier hoeke om 'n punt is x, 2x, x + 40° en 120°. Vind x.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Hoeke om 'n punt tel op tot 360°: <span class="math">x + 2x + x + 40° + 120° = 360°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">4x + 160° = 360°</span>, so <span class="math">4x = 200°</span> en <span class="math">x = 50°</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Twee hoeke op 'n reguit lyn is in die verhouding 4 : 5. Dit is <span class="math">4 + 5 = 9</span> dele, en 1 deel is <span class="math">180° ÷ 9 = 20°</span>.</span></div>
            <div class="example-step"><span class="step-num">5</span><span>Die hoeke is <span class="math">4 × 20° = 80°</span> en <span class="math">5 × 20° = 100°</span>.</span></div>
            <div class="mf-fig" data-fig='{"t":"geo","w":240,"h":200,"view":[-3,-2.8,3,2.6],"pts":{"O":[0,0],"P":[3,0],"Q":[1.928,2.298],"R":[-2.598,1.5],"S":[-1.5,-2.598]},"nolab":["O","P","Q","R","S"],"seg":[["O","P"],["O","Q"],["O","R"],["O","S"]],"ang":[["P","O","Q","x","gn",18],["Q","O","R","2x","or",18],["R","O","S","","ac",18],["S","O","P","120°","hl",18]],"txt":[[-0.85,-0.45,"x + 40°","ac","end"]],"dots":["O"]}'></div>
          </div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Probeer dit &#8212; Hoekverhouding-oplosser</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Voer bekende hoeke in, kies 'n verhouding, en vind die onbekende met 'n rede.</p>
            <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px;">
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Verhouding</label>
                <select id="ang4Rel" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#a5b4fc;padding:7px 10px;border-radius:7px;font-size:12px;font-family:DM Sans,sans-serif;">
                  <option value="supp">Supplementêr (180°)</option>
                  <option value="comp">Komplementêr (90°)</option>
                  <option value="rev">Omwenteling (360°)</option>
                  <option value="vert">Regoorstaande (gelyk)</option>
                  <option value="coInt">Mede-binne (180°)</option>
                </select>
              </div>
              <div style="display:flex;flex-direction:column;gap:4px;"><label style="font-size:10px;color:rgba(221,225,240,0.62);">Bekende hoek(e) (kommageskei)</label>
                <input id="ang4Known" type="text" value="72" style="min-width:140px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px 10px;border-radius:7px;font-size:14px;font-family:JetBrains Mono,monospace;">
              </div>
              <button id="ang4Solve" style="padding:7px 14px;border-radius:7px;border:none;background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;font-family:DM Sans,sans-serif;font-size:12px;font-weight:700;cursor:pointer;">Los op</button>
            </div>
            <div id="ang4Out" style="font-family:JetBrains Mono,monospace;font-size:12.5px;line-height:2;"></div>
          </div>
          <script>
          (function(){
            var reasons={supp:'Hoeke op ’n reguit lyn',comp:'Komplementêre hoeke',rev:'Hoeke rondom ’n punt',vert:'Regoorst. ∠e (gelyk)',coInt:'Mede-binne ∠e, lyne ∥'};
            var totals={supp:180,comp:90,rev:360,vert:null,coInt:180};
            function solve(){
              var rel=document.getElementById('ang4Rel').value;
              var vals=document.getElementById('ang4Known').value.split(',').map(function(s){return parseFloat(s.trim());}).filter(function(n){return !isNaN(n);});
              var el=document.getElementById('ang4Out');
              if(!vals.length){el.innerHTML='<span style="color:#fca5a5;">Voer ten minste een hoek in.</span>';return;}
              var lines=['<div><span style="color:rgba(221,225,240,0.62);">Rede: </span><span style="color:#fbbf24;">'+reasons[rel]+'</span></div>'];
              if(rel==='vert'){lines.push('<div><span style="color:rgba(221,225,240,0.62);">Onbekend: </span><span style="color:#6ee7b7;font-size:15px;font-weight:700;">'+vals[0]+'°</span></div>');}
              else{var sum=vals.reduce(function(a,b){return a+b;},0);var unknown=totals[rel]-sum;lines.push('<div><span style="color:rgba(221,225,240,0.62);">Som van bekendes: </span><span style="color:#a5b4fc;">'+sum+'°</span></div>');lines.push('<div><span style="color:rgba(221,225,240,0.62);">Onbekend: </span><span style="color:#6ee7b7;font-size:15px;font-weight:700;">'+unknown+'°</span></div>');}
              el.innerHTML=lines.join('');
            }
            document.getElementById('ang4Solve').addEventListener('click',solve);
            document.getElementById('ang4Known').addEventListener('keydown',function(e){if(e.key==='Enter')solve();});
            solve();
          })();
          </script>
        `
      },
      questions: [
        { type: "input", text: "'n Hoek is 37°. Vind sy supplementêre hoek.", answer: "143", topic: "Lyne" },
        { type: "mc", text: "Regoorstaande hoeke is:", options: ["Supplementêr", "Komplementêr", "Gelyk", "Aangrensend"], answer: 2, topic: "Lyne" },
        { type: "input", text: "Twee ewewydige lyne word deur 'n transversaal gesny. Een mede-binnehoek is 65°. Vind die ander.", answer: "115", topic: "Lyne" },
        { type: "mc", text: "Watter hoekpaar is gelyk wanneer dit deur ewewydige lyne en 'n transversaal gevorm word?", options: ["Mede-binne", "Ooreenkomstig", "Supplementêr", "Aangrensend"], answer: 1, topic: "Lyne" },
        { type: "mc", text: "Hoeke van 3x° en (x + 40)° is regoorstaande hoeke. Vind x.", options: ["20", "10", "15", "35"], answer: 0, topic: "Lyne" },
        { type: "input", text: "Twee hoeke op 'n reguit lyn is in die verhouding 5 : 7. Bereken die grootte van die kleiner hoek (in grade).", answer: "75", topic: "Lyne" },
        { type: "input", text: "Vier hoeke rondom 'n punt is (2x)°, (3x)°, (4x)° en 90°. Vind x.", answer: "30", topic: "Lyne" },
      ]
    },
    {
      id: 24,
      chapter: 12,
      name: "Bewys van ewewydige lyne",
      fullName: "Bewys dat lyne ewewydig is en probleemoplossing",
      lesson: {
        heading: "Bewys dat lyne ewewydig is",
        sub: "Hoofstuk 12 · Onderwerp 2",
        body: `
          <p>Ons kan bewys dat lyne ewewydig is deur te wys dat spesifieke hoekpare aan die vereiste voorwaardes voldoen.</p>
          <div class="def-box">
            <div class="def-box-title">📖 Voorwaardes om AB ∥ CD te bewys</div>
            <p>
              As 'n transversaal twee lyne sny en:<br>
              • <strong>Ooreenkomstige hoeke is gelyk</strong> → lyne is ewewydig<br>
              • <strong>Verwisselende binnehoeke is gelyk</strong> → lyne is ewewydig<br>
              • <strong>Mede-binnehoeke is supplementêr</strong> → lyne is ewewydig
            </p>
          </div>
          <div class="def-box" data-board="letters">
            <div class="def-box-title">📖 Soek die letter: Z, N, F of C</div>
            <p>Die letter wys jou watter twee hoeke bymekaar hoort. Dit kan ook onderstebo of 'n spieëlbeeld wees.</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:22px 24px;margin:14px 0;">
              <div><svg viewBox="20 40 300 200" role="img" aria-label="Z: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M224 80L184 80A40 40 0 0 0 197.2 109.7Z" fill="#3aa0e8"/><text x="152.7" y="119.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M116 200L156 200A40 40 0 0 0 142.8 170.3Z" fill="#3aa0e8"/><text x="187.3" y="176.3" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M254.8 45.8L85.2 234.2" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 80H224L116 200H260" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>Z: verwisselende hoeke</strong><br>Die twee hoeke binne die Z is gelyk.</p></div>
              <div><svg viewBox="-5 23 350 233" role="img" aria-label="N: verwisselende hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M110 90L110 130A40 40 0 0 0 140.7 115.6Z" fill="#3aa0e8"/><text x="143.1" y="168.6" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M230 190L230 150A40 40 0 0 0 199.3 164.4Z" fill="#3aa0e8"/><text x="196.9" y="127.4" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M110 250L110 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M230 250L230 30" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M74.7 60.6L265.3 219.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M101 42L110 32L119 42M221 42L230 32L239 42" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 235V90L230 190V45" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>N: verwisselende hoeke</strong><br>'n N is 'n Z op sy sy. Die twee hoeke daarbinne is gelyk.</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="F: ooreenkomstige hoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M160 80L146.3 117.6A40 40 0 0 0 200 80Z" fill="#3aa0e8"/><text x="195.6" y="138.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M130.9 160L117.2 197.6A40 40 0 0 0 170.9 160Z" fill="#3aa0e8"/><text x="166.5" y="218.8" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 160L310 160" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M173.7 42.4L98.4 249.3" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 151L308 160L298 169" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M270 80H160L105.4 230M130.9 160H240" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>F: ooreenkomstige hoeke</strong><br>Die twee hoeke onder die arms van die F is gelyk.</p></div>
              <div><svg viewBox="20 40 300 200" role="img" aria-label="C: mede-binnehoeke" style="display:block;width:100%;border-radius:10px;background:rgba(10,15,30,0.60);"><path d="M105 80L115.4 118.6A40 40 0 0 0 145 80Z" fill="#3aa0e8"/><text x="154.2" y="125.7" style="font-size:23px;fill:#3aa0e8;text-anchor:middle;white-space:pre;">1</text><path d="M137.2 200L177.2 200A40 40 0 0 0 126.8 161.4Z" fill="#4fb06a"/><text x="174.9" y="158.8" style="font-size:23px;fill:#4fb06a;text-anchor:middle;white-space:pre;">2</text><path d="M30 80L310 80" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M30 200L310 200" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M93.1 35.6L149.1 244.4" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/><path d="M298 71L308 80L298 89M298 191L308 200L298 209" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M265 80H105L137.2 200H265" fill="none" stroke="#ffcb45" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="margin:8px 0 0;"><strong>C: mede-binnehoeke</strong><br>Die twee hoeke binne die C tel op tot 180°.</p></div>
            </div>
            <p>Dit werk ook andersom: as die hoeke by die reël pas, is die lyne ewewydig.</p>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeelde met Z, N, F en C</div>
            <div class="example-step"><span class="step-num">1</span><span>Die lyne is ewewydig in al vier voorbeelde. Z: <span class="math">∠1 = 48°</span>. Verwisselende hoeke is gelyk, so <span class="math">∠2 = 48°</span>.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>N: <span class="math">∠1 = 50°</span>. Verwisselende hoeke is gelyk, so <span class="math">∠2 = 50°</span>.</span></div>
            <div class="example-step"><span class="step-num">3</span><span>F: <span class="math">∠1 = 110°</span>. Ooreenkomstige hoeke is gelyk, so <span class="math">∠2 = 110°</span>.</span></div>
            <div class="example-step"><span class="step-num">4</span><span>C: <span class="math">∠1 = 75°</span>. Mede-binnehoeke tel op tot 180°, so <span class="math">∠2 = 180° − 75° = 105°</span>.</span></div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Die letter help jou net om die hoeke te vind. Skryf in jou antwoord die naam van die hoeke en die ewewydige lyne, bv. "verwisselende hoeke, AB ∥ CD".</span></div>
          <div class="example-box">
            <div class="example-box-title">✏️ Is die lyne ewewydig?</div>
            <div class="example-step"><span class="step-num">1</span><span>∠1 en ∠2 is mede-binnehoeke, met <span class="math">∠1 = 70°</span> en <span class="math">∠2 = 110°</span>. Is die lyne ewewydig?</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Tel die twee hoeke op: <span class="math">70° + 110° = 180°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Ja. Mede-binnehoeke wat optel tot 180° bewys dat die lyne ewewydig is.</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Vind 'n onbekende hoek</div>
            <div class="example-step"><span class="step-num">1</span><span>Die lyne is ewewydig. Twee mede-binnehoeke is x en 55°. Vind x.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Mede-binnehoeke tussen ewewydige lyne tel op tot 180°: <span class="math">x + 55° = 180°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">x = 180° − 55° = 125°</span></span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Los x op met verwisselende hoeke</div>
            <div class="example-step"><span class="step-num">1</span><span>Die lyne is ewewydig. Twee verwisselende hoeke is <span class="math">(3x + 10)°</span> en <span class="math">(x + 50)°</span>. Vind x.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Verwisselende hoeke tussen ewewydige lyne is gelyk: <span class="math">3x + 10 = x + 50</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">2x = 40</span>, dus <span class="math">x = 20</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span>Toets: <span class="math">3 × 20 + 10 = 70</span> en <span class="math">20 + 50 = 70</span> ✓</span></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Bewys dat twee lyne ewewydig is</div>
            <div class="example-step"><span class="step-num">1</span><span>EF sny AB by G en CD by H, en <span class="math">∠EGB + ∠DHF = 180°</span>. Bewys dat <span class="math">AB ∥ CD</span>.</span></div>
            <div class="example-step"><span class="step-num">2</span><span><span class="math">∠AGH = ∠EGB</span> (regoorstaande hoeke)</span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">∠CHG = ∠DHF</span> (regoorstaande hoeke)</span></div>
            <div class="example-step"><span class="step-num">4</span><span>So <span class="math">∠AGH + ∠CHG = 180°</span>, en hierdie twee is mede-binnehoeke.</span></div>
            <div class="example-step"><span class="step-num">5</span><span><span class="math">AB ∥ CD</span> (mede-binnehoeke tel op tot 180°)</span></div>
            <div class="mf-fig" data-fig='{"t":"geo","w":270,"h":210,"pts":{"A":[0,3],"B":[7.5,3],"C":[0,0],"D":[7.5,0],"G":[4.5,3],"H":[3,0],"E":[5.4,4.8],"F":[2.1,-1.8]},"lab":{"A":"w","B":"e","C":"w","D":"e","E":"n","F":"s","G":"nw","H":"nw"},"seg":[["A","B"],["C","D"],["E","F","ac"]],"ang":[["E","G","B","","gn",18],["D","H","F","","or",18]]}'></div>
          </div>
          <div class="example-box">
            <div class="example-box-title">✏️ Een hoek met die ander een beskryf</div>
            <div class="example-step"><span class="step-num">1</span><span>Hoeke a en b is mede-binnehoeke tussen ewewydige lyne. a is 40° meer as drie keer b. Vind albei.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Skryf a met b: <span class="math">a = 3b + 40°</span></span></div>
            <div class="example-step"><span class="step-num">3</span><span>Mede-binnehoeke tel op tot 180°: <span class="math">3b + 40° + b = 180°</span></span></div>
            <div class="example-step"><span class="step-num">4</span><span><span class="math">4b = 140°</span>, so <span class="math">b = 35°</span> en <span class="math">a = 3 × 35° + 40° = 145°</span></span></div>
            <div class="example-step"><span class="step-num">5</span><span>Toets: <span class="math">145° + 35° = 180°</span> ✓</span></div>
          </div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>Noem watter lyne ewewydig is en gee die volledige rede in elke stap — bv. "∠3 = ∠5 (verw. binnehoeke; AB ∥ CD)".</span></div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">&#127918; Probeer dit &#8212; Ewewydige-lyne Hoekverkenner</div>
            <p style="font-size:11px;color:rgba(221,225,240,0.62);margin-bottom:10px;">Sleep die skuifknoppie om die transversaalhoek te verander. Al 8 hoeke word regstreeks bygewerk met hulle verhoudings.</p>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">
              <input id="parAng" type="range" min="25" max="155" value="65" style="flex:1;min-width:140px;accent-color:#6366f1;">
              <input id="parAngNum" type="number" value="65" min="25" max="155" style="width:60px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:15px;font-family:JetBrains Mono,monospace;text-align:center;">
              <span style="color:#a5b4fc;font-family:JetBrains Mono,monospace;">°</span>
            </div>
            <div>
              <svg id="parSvg" viewBox="0 0 480 220" role="img" aria-label="Twee ewewydige lyne wat deur 'n transversaal gesny word" style="display:block;width:100%;max-width:560px;border-radius:10px;background:rgba(10,15,30,0.60);"></svg>
              <div id="parOut" style="font-family:JetBrains Mono,monospace;font-size:11.5px;line-height:1.8;margin-top:12px;display:flex;flex-wrap:wrap;gap:4px 40px;"></div>
            </div>
          </div>
          <script>
          (function(){
            var ang=document.getElementById('parAng'),num=document.getElementById('parAngNum'),SUN='#fbbf24',BLUE='#a5b4fc';
            function update(){
              var deg=parseFloat(ang.value)||65,sup=180-deg,rad=Math.PI/180,cot=1/Math.tan(deg*rad);
              // Two parallel lines, 90 apart. The transversal crosses them at P and Q; equal angles have the same colour.
              var y1=65,y2=155,P=[240+45*cot,y1],Q=[240-45*cot,y2],h='';
              function at(p,a,d){return [(p[0]+Math.cos(a*rad)*d).toFixed(1),(p[1]-Math.sin(a*rad)*d).toFixed(1)];}
              function line(a,b,c){return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/>';}
              [P,Q].forEach(function(p){
                [[0,deg,SUN,deg],[deg,180,BLUE,sup],[180,180+deg,SUN,deg],[180+deg,360,BLUE,sup]].forEach(function(s){
                  var a=at(p,s[0],22),b=at(p,s[1],22),m=at(p,(s[0]+s[1])/2,Math.max(42,17/Math.sin(s[3]/2*rad)+12));
                  h+='<path d="M'+p[0]+' '+p[1]+'L'+a+'A22 22 0 0 0 '+b+'Z" fill="'+s[2]+'" opacity="0.75"/>';
                  h+='<text x="'+m[0]+'" y="'+(+m[1]+6)+'" text-anchor="middle" font-size="17" font-weight="700" fill="'+s[2]+'" font-family="JetBrains Mono,monospace">'+s[3]+'°</text>';
                });
              });
              h+=line([14,y1],[466,y1],'#818cf8')+line([14,y2],[466,y2],'#818cf8')+line(at(P,deg,52),at(Q,deg+180,52),'#f1e4cb');
              [y1,y2].forEach(function(y){h+='<path d="M442 '+(y-9)+'L452 '+y+'L442 '+(y+9)+'" fill="none" stroke="#818cf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';});
              document.getElementById('parSvg').innerHTML=h;
              var lo=Math.min(deg,sup),hi=Math.max(deg,sup),row=function(c,n,v){return '<div><span style="color:'+c+';">•</span> '+n+': <span style="color:'+c+';font-weight:700;">'+v+'°</span></div>';};
              document.getElementById('parOut').innerHTML='<div>'+(deg===90?row(SUN,'Regte hoeke',90):row(deg<90?SUN:BLUE,'Skerp hoeke',lo)+row(deg<90?BLUE:SUN,'Stomp hoeke',hi))+'</div><div>'+[
                '<div>Ooreenkomstig (F): <strong>gelyk</strong></div>','<div>Verw. binne (Z): <strong>gelyk</strong></div>','<div>Mede-binne (C): '+deg+'° + '+sup+'° = <strong>180°</strong></div>','<div>Regoorstaande: <strong>gelyk</strong></div>'
              ].join('')+'</div>';
            }
            ang.addEventListener('input',function(){num.value=ang.value;update();});
            num.addEventListener('input',function(){if(+num.value>=25&&+num.value<=155){ang.value=num.value;update();}});
            num.addEventListener('change',function(){num.value=ang.value=Math.min(155,Math.max(25,Math.round(+num.value)||65));update();});
            update();
          })();
          </script>
          <div class="tip-box"><span class="tip-icon">💡</span><span>"Ooreenkomstige hoeke, PQ ∥ RS" is 'n volledige rede; net "ooreenkomstige hoeke" is onvolledig.</span></div>
        `
      },
      questions: [
        { type: "mc", text: "As verwisselende binnehoeke gelyk is wanneer twee lyne deur 'n transversaal gesny word, is die lyne:", options: ["Loodreg", "Ewewydig", "Gelyke lengte", "Skeef"], answer: 1, topic: "Lyne" },
        { type: "input", text: "Twee verwisselende hoeke is (4x - 10)° en (2x + 30)°. Vind x.", answer: "20", topic: "Lyne" },
        { type: "mc", text: "Mede-binnehoeke tel op tot 180°. Dit is 'n rede om af te lei dat:", options: ["Hoeke is gelyk", "Lyne is loodreg", "Lyne is ewewydig", "Hoeke is komplementêr"], answer: 2, topic: "Lyne" },
        { type: "input", text: "Ooreenkomstige hoeke is (5x + 15)° en (3x + 45)°. Vind x.", answer: "15", topic: "Lyne" },
        { type: "mc", text: "Watter VOLLEDIGE rede sou jy gebruik vir verwisselende binnehoeke?", options: ["Verw. hoeke", "Verw. binnehoeke, AB ∥ CD", "Gelyke hoeke", "Z-patroon"], answer: 1, topic: "Lyne" },
        { type: "input", text: "Twee mede-binnehoeke is (2x + 10)° en (3x - 30)°. Vind x.", answer: "40", topic: "Lyne" },
        { type: "input", text: "Twee lyne word deur 'n transversaal gesny sodat een paar mede-binnehoeke 118° en 62° is (wat bevestig dat die twee lyne ewewydig is). 'n Derde lyn, ewewydig aan die eerste, vorm 'n ooreenkomstige hoek van (2x + 10)° met die transversaal (ooreenstemmend met die 118°-hoek). Vind x.", answer: "54", topic: "Lyne" },
        { type: "input", text: "Twee ewewydige lyne word deur 'n snylyn gesny. Hoeke a en b is ko-binnehoeke, en a is 30° meer as twee keer b. Vind a. (°)", answer: "130", topic: "Lyne" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":200,\"pts\":{\"A\":[0,3],\"B\":[7,3],\"C\":[0,0],\"D\":[7,0],\"G\":[3,3],\"H\":[4.5,0],\"E\":[2.1,4.8],\"F\":[5.4,-1.8]},\"seg\":[[\"A\",\"B\"],[\"C\",\"D\"],[\"E\",\"F\",\"ac\"]],\"ang\":[[\"A\",\"G\",\"E\",\"x\",\"gn\",16],[\"D\",\"H\",\"F\",\"x\",\"gn\",16]],\"lab\":{\"G\":\"ne\",\"H\":\"sw\",\"E\":\"n\",\"F\":\"s\"}}'></div>Die lyn EF sny AB by G en CD by H, en ∠AGE = ∠DHF. Bewys dat AB ∥ CD.", answer: "proof", steps: [{"s":"∠AGE = ∠DHF","r":"given"},{"s":"∠AGE = ∠BGH","r":"vertopp"},{"s":"∠DHF = ∠CHG","r":"vertopp"},{"s":"∠BGH = ∠CHG","r":"above","d":[0,1,2]},{"s":"AB ∥ CD","r":"altconv","d":[3]}], extra: ["∠AGE = ∠AGH","∠BGH + ∠CHG = 180°"], reasons: ["given","vertopp","strline","alt","corr","altconv","coint","above"], topic: "Lyne" }
      ]
    },
    {
      id: 1201,
      chapter: 12,
      name: "Hoekprobleme met redes oplos",
      fullName: "Meetkundige probleme met hoekverwantskappe oplos, met redes",
      lesson: {
        heading: "Hoekprobleme met redes oplos",
        sub: "Hoofstuk 12 · Onderwerp 3",
        body: `
<p>In meetkunde moet jy 'n <strong>rede</strong> vir elke bewering gee. Werk vanaf wat gegee is, een stap op 'n slag, en skryf die rede tussen hakies.</p>
<div class="mf-fig" data-fig='{"t":"geo","w":300,"h":200,"view":[-0.5,-0.5,9,6],"pts":{"A":[0,4],"B":[8.5,4],"C":[0,1],"D":[8.5,1],"P":[5.6,5.6],"Q":[2.2,-0.2],"E":[4.66,4],"F":[2.9,1]},"lab":{"A":"w","B":"e","C":"w","D":"e","P":"ne","Q":"sw","E":"se","F":"se"},"seg":[["A","B","ac"],["C","D","ac"],["P","Q"]],"par":[["A","B",1],["C","D",1]],"ang":[["B","E","P","57°","gn",18],["C","F","E","y","hl",18],["E","F","D","x","or",16]],"dots":["E","F"]}'></div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: AB ∥ CD, en ∠BEP = 57°</div>
  <div class="example-step"><span class="step-num">1</span><span>x = ∠EFD = ∠BEP = 57°  (ooreenk ∠e; AB ∥ CD)</span></div>
  <div class="example-step"><span class="step-num">2</span><span>y = ∠CFE = 180° − 57° = 123°  (∠e op 'n reguit lyn)</span></div>
  <div class="example-step"><span class="step-num">3</span><span>Toets: ∠AEF = ∠BEP = 57° (regoorst ∠e), en ∠AEF + y = 57° + 123° = 180° (ko-binne ∠e; AB ∥ CD) ✓</span></div>
</div>
<div class="def-box">
  <div class="def-box-title">📖 Standaardredes</div>
<p>∠e op 'n reguit lyn · ∠e om 'n punt · regoorst ∠e · ooreenk ∠e (AB ∥ CD) · verwiss ∠e (AB ∥ CD) · ko-binne ∠e (AB ∥ CD) · ∠-som van △ · buite∠ van △</p>
</div>
<div class="example-box">
  <div class="example-box-title">✏️ Voorbeeld: 'n vergelyking uit hoeke</div>
  <div class="example-step"><span class="step-num">1</span><span>Twee ko-binnehoeke tussen parallelle lyne is (2x + 10)° en (3x − 5)°.</span></div>
  <div class="example-step"><span class="step-num">2</span><span>2x + 10 + 3x − 5 = 180  (ko-binne ∠e; lyne ∥)</span></div>
  <div class="example-step"><span class="step-num">3</span><span>5x + 5 = 180, so <strong>x = 35</strong>; die hoeke is 80° en 100°.</span></div>
</div>
          <div class="example-box">
            <div class="example-box-title">✏️ 'n Punt tussen twee ewewydige lyne</div>
            <div class="example-step"><span class="step-num">1</span><span>AB ∥ CD, ∠BAE = 50° en ∠DCE = 30°. Vind ∠AEC.</span></div>
            <div class="example-step"><span class="step-num">2</span><span>Trek FG deur E, ewewydig aan AB en CD.</span></div>
            <div class="example-step"><span class="step-num">3</span><span><span class="math">∠AEF = 50°</span> (verwisselende hoeke, AB ∥ FG)</span></div>
            <div class="example-step"><span class="step-num">4</span><span><span class="math">∠CEF = 30°</span> (verwisselende hoeke, CD ∥ FG)</span></div>
            <div class="example-step"><span class="step-num">5</span><span><span class="math">∠AEC = 50° + 30° = 80°</span></span></div>
            <div class="mf-fig" data-fig='{"t":"geo","w":270,"h":200,"pts":{"A":[0,4],"B":[5.4,4],"C":[0,0],"D":[5.4,0],"E":[2.261,1.305],"F":[0,1.305],"G":[5.4,1.305]},"lab":{"A":"w","B":"e","C":"w","D":"e","E":"se","F":"w","G":"e"},"seg":[["A","B"],["C","D"],["F","G","mu dash"],["A","E","ac"],["C","E","ac"]],"par":[["A","B",1],["C","D",1]],"ang":[["B","A","E","50°","gn",18],["E","C","D","30°","or",24]],"dots":["E"]}'></div>
          </div>
<div class="tip-box"><span class="tip-icon">💡</span><span>"Ooreenk", "verwiss" en "ko-binne" is net geldige redes as die lyne parallel is: noem altyd die parallelle lyne.</span></div>
          <div class="g8-sim" data-sim="1201"></div>
        `
      },
      questions: [
        {"type": "input", "text": "Twee parallelle lyne word deur 'n snylyn gesny. Een hoek is 64°. Wat is sy ko-binnehoek? (°)", "answer": "116", "topic": "Hoekprobleme met redes oplos"},
        {"type": "input", "text": "Verwisselende hoeke tussen parallelle lyne is 3x − 10° en 2x + 25°. Bepaal x. (°)", "answer": "35", "topic": "Hoekprobleme met redes oplos"},
        {"type": "input", "text": "Hoeke om 'n punt is 90°, 120°, x en 2x. Bepaal x. (°)", "answer": "50", "topic": "Hoekprobleme met redes oplos"},
        {"type": "mc", "text": "Watter rede is korrek vir \"regoorstaande hoeke is gelyk\"?", "options": ["regoorst ∠e", "ooreenk ∠e", "∠e op 'n reguit lyn", "ko-binne ∠e"], "answer": 0, "topic": "Hoekprobleme met redes oplos"},
        {"type": "input", "text": "Twee hoeke op 'n reguit lyn is 4x en 5x. Bepaal x. (°)", "answer": "20", "topic": "Hoekprobleme met redes oplos"},
        {"type": "mc", "text": "Ooreenkomstige hoeke is 72° en 72°. Wat kan jy aflei?", "options": ["Die lyne ontmoet", "Niks", "Die lyne is parallel", "Die lyne is loodreg"], "answer": 2, "topic": "Hoekprobleme met redes oplos"},
        { type: "input", text: "AB ∥ CD en E lê tussen die lyne, met ∠BAE = 2x, ∠DCE = 3x en ∠AEC = 100°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":180,\"pts\":{\"A\":[0,4],\"B\":[7,4],\"C\":[0,0],\"D\":[7,0],\"E\":[4.2,2.1]},\"seg\":[[\"A\",\"B\"],[\"C\",\"D\"],[\"A\",\"E\",\"ac\"],[\"C\",\"E\",\"ac\"]],\"par\":[[\"A\",\"B\"],[\"C\",\"D\"]],\"ang\":[[\"B\",\"A\",\"E\",\"2x\"],[\"E\",\"C\",\"D\",\"3x\"],[\"A\",\"E\",\"C\",\"100°\",\"ac\"]],\"lab\":{\"E\":\"e\"}}'></div>Vind x.", answer: "20", topic: "Hoekprobleme met redes oplos" },
        { type: "proof", text: "<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":280,\"h\":160,\"pts\":{\"B\":[0,0],\"C\":[5,0],\"A\":[2,3],\"D\":[-1,3],\"E\":[6,3]},\"seg\":[[\"B\",\"C\"],[\"A\",\"B\"],[\"A\",\"C\"],[\"D\",\"E\",\"ac\"]],\"par\":[[\"D\",\"E\",1],[\"B\",\"C\",1]],\"ang\":[[\"D\",\"A\",\"B\",\"\",\"gn\",16],[\"A\",\"B\",\"C\",\"\",\"gn\",16],[\"C\",\"A\",\"E\",\"\",\"or\",16],[\"B\",\"C\",\"A\",\"\",\"or\",16]],\"lab\":{\"A\":\"n\"}}'></div>In △ABC word die lyn DAE deur A ewewydig aan BC getrek. Bewys dat ∠B + ∠BAC + ∠C = 180°.", answer: "proof", steps: [{"s":"DE ∥ BC","r":"constr"},{"s":"∠DAB = ∠B","r":"alt","d":[0]},{"s":"∠EAC = ∠C","r":"alt","d":[0]},{"s":"∠DAB + ∠BAC + ∠EAC = 180°","r":"strline"},{"s":"∠B + ∠BAC + ∠C = 180°","r":"above","d":[1,2,3]}], extra: ["∠DAB = ∠C","AB = AC"], reasons: ["constr","alt","corr","strline","vertopp","sumtri","given","above"], topic: "Hoekprobleme met redes oplos" }
      ]
    },
    {
      id: 1202,
      chapter: 12,
      name: "Hfst 12 Eksamenfokus",
      fullName: "Eksamenoefening: meetkunde van reguit lyne",
      lesson: {
        heading: "Hfst 12 Eksamenfokus",
        sub: "Hoofstuk 12 · Onderwerp 4",
        body: `
<p>Hierdie vrae meng die hele hoofstuk, soos 'n toets doen. Benoem die hoekpaar (F-, Z- of C-vorm) voordat jy die parallelle lyne gebruik.</p>
<div class="tip-box"><span class="tip-icon">💡</span><span>Skryf die reël of formule neer wat jy gebruik, vervang dan, en gee die antwoord met eenhede. Punte word vir elke stap gegee.</span></div>
        `
      },
      questions: [
        {"type": "input", "text": "Die supplement van 47° is: (°)", "answer": "133", "topic": "Hfst 12 Eksamenfokus"},
        {"type": "input", "text": "Die komplement van 28° is: (°)", "answer": "62", "topic": "Hfst 12 Eksamenfokus"},
        {"type": "input", "text": "Regoorstaande hoeke is 5x − 20° en 3x + 30°. Bepaal x. (°)", "answer": "25", "topic": "Hfst 12 Eksamenfokus"},
        {"type": "mc", "text": "Ko-binnehoeke van 110° en 75° wys dat die lyne:", "options": ["parallel is", "nie parallel is nie", "loodreg is", "dieselfde lyn is"], "answer": 1, "topic": "Hfst 12 Eksamenfokus"},
        {"type": "input", "text": "Drie hoeke op 'n reguit lyn is x, x + 30° en 2x. Bepaal x. (°)", "answer": "37,5", "altAnswers": ["37,5"], "topic": "Hfst 12 Eksamenfokus"},
        { type: "input", text: "AB ∥ CD. Punt E lê tussen die ewewydige lyne, met ∠BAE = 40° en ∠DCE = 35°.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"w\":260,\"h\":180,\"pts\":{\"A\":[0,4],\"B\":[7,4],\"C\":[0,0],\"D\":[7,0],\"E\":[4.2,2.1]},\"seg\":[[\"A\",\"B\"],[\"C\",\"D\"],[\"A\",\"E\",\"ac\"],[\"C\",\"E\",\"ac\"]],\"par\":[[\"A\",\"B\"],[\"C\",\"D\"]],\"ang\":[[\"B\",\"A\",\"E\",\"40°\"],[\"E\",\"C\",\"D\",\"35°\"],[\"A\",\"E\",\"C\",\"?\",\"ac\"]],\"lab\":{\"E\":\"e\"}}'></div>Bereken ∠AEC. (°)", answer: "75", topic: "Hfst 12 Eksamenfokus" }
      ]
    },
  ],
  workbook: {
    chapter: 12, chapterName: "Meetkunde van Reguit Lyne",
    topics: [
      {
        name: "Hoekverhoudings",
        questions: [
          {
            num: "1",
            text: "Bereken die waarde van elke onbekende hoek, en gee 'n rede vir elke stap:",
            parts: [
              { label: "a)", text: "Drie hoeke op 'n reguit lyn is (2x)°, (x + 20)° en 40°. Vind x en al die hoeke.", marks: 4 },
              { label: "b)", text: "Hoeke rondom 'n punt sluit (3y)°, (2y + 20)°, (y + 40)° en 90° in. Vind y.", marks: 4 },
              { label: "c)", text: "Twee snydende lyne vorm hoeke (4a - 5)° en (2a + 35)°. As hulle regoorstaande hoeke is, vind a en albei hoeke.", marks: 4 },
            ]
          },
        ]
      },
      {
        name: "Ewewydige Lyne",
        questions: [
          {
            num: "2",
            text: "AB ∥ CD en EF is 'n transversaal. Hoek AEF = (3x + 20)° en hoek CFE = (x + 60)°.",
            parts: [
              { label: "a)", text: "Verduidelik waarom AEF en CFE verwisselende binnehoeke is.", marks: 2 },
              { label: "b)", text: "Vind x en albei hoeke.", marks: 3 },
              { label: "c)", text: "Vind die mede-binnehoek by AEF aan dieselfde kant van die transversaal.", marks: 2 },
            ]
          },
        ]
      },
      {
        "name": "Hoekprobleme met redes oplos",
        "questions": [
          {
            "num": "3",
            "text": "AB ∥ CD. 'n Snylyn sny AB by E en CD by F. ∠AEF = 3x + 15° en ∠EFD = 5x − 25°.",
            "parts": [
              {
                "label": "a)",
                "text": "Watter hoekpaar is ∠AEF en ∠EFD?",
                "marks": 1
              },
              {
                "label": "b)",
                "text": "Bereken x, met 'n rede.",
                "marks": 3
              },
              {
                "label": "c)",
                "text": "Bereken ∠BEF, met 'n rede.",
                "marks": 2
              }
            ]
          }
        ]
      },
    ]
  },
  answerKey: {
    chapter: 12, chapterName: "Hoofstuk 12 — Meetkunde van Reguit Lyne",
    topics: [
      {
        name: "Hoekverhoudings",
        answers: [
          { num: "Q1a", ans: "x = 40; hoeke: 80°, 60°, 40°", note: "2x + x + 20 + 40 = 180 (∠e op 'n reguit lyn) → 3x = 120 → x = 40" },
          { num: "Q1b", ans: "y = 35; hoeke: 105°, 90°, 75°, 90°", note: "3y + 2y + 20 + y + 40 + 90 = 360 (∠e om 'n punt) → 6y = 210 → y = 35" },
          { num: "Q1c", ans: "a = 20; albei hoeke = 75°", note: "4a-5=2a+35 → 2a=40 → a=20; hoek = 4(20)-5=75°" },
        ]
      },
      {
        name: "Ewewydige Lyne",
        answers: [
          { num: "Q2a", ans: "Hulle is aan teenoorgestelde kante van die transversaal tussen die ewewydige lyne, en vorm 'n Z-vorm.", note: "Verwisselende binnehoeke lê tussen die ewewydige lyne aan teenoorgestelde kante van die transversaal" },
          { num: "Q2b", ans: "x = 20; albei hoeke = 80°", note: "3x+20 = x+60 → 2x=40 → x=20; hoek = 80°" },
          { num: "Q2c", ans: "100°", note: "Mede-binnehoeke tel op tot 180°; 180°-80°=100°" },
        ]
      },
      {
        "name": "Hoekprobleme met redes oplos",
        "answers": [
          {
            "num": "Q3a",
            "ans": "Verwisselende hoeke",
            "note": "'n Z-vorm tussen die parallelle lyne"
          },
          {
            "num": "Q3b",
            "ans": "x = 20°",
            "note": "3x + 15 = 5x − 25 (verwiss ∠e; AB ∥ CD); 40 = 2x"
          },
          {
            "num": "Q3c",
            "ans": "∠BEF = 105°",
            "note": "∠AEF = 75°; 180 − 75 (∠e op 'n reguit lyn)"
          }
        ]
      },
    ]
  }
});
