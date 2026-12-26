// Math Magician — Graad 10, Hoofstuk 6
// Funksies

MathMagician.registerChapter(6, {
  topics: [
    {
      id: 600,
      chapter: 6,
      name: "Lineêre, kwadratiese & hiperboliese funksies",
      fullName: "Lineêre, kwadratiese, en hiperboliese funksies — sketswerk en eienskappe",
      lesson: {
        heading: "Lineêre, kwadratiese, en hiperboliese funksies",
        sub: "Hoofstuk 6 · Onderwerp 1",
        body: `
          <p>'n <strong>Funksie</strong> ken presies een uitvoer (y-waarde) aan elke toevoer (x-waarde) toe. In Graad 10 bestudeer ons vyf hooffunksiefamilies.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Lineêre funksie: y = mx + c</div>
            <p>
              Reguit lyn. <span class="math">m</span> = gradiënt (helling), <span class="math">c</span> = y-afsnit.<br>
              Domein: ℝ, Waardeversameling: ℝ<br>
              x-afsnit: stel y = 0; y-afsnit: stel x = 0
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Kwadratiese funksie: y = ax² + bx + c (of y = a(x−p)² + q)</div>
            <p>
              Parabool. <span class="math">a > 0</span>: open opwaarts (minimum), <span class="math">a < 0</span>: open afwaarts (maksimum).<br>
              Draaipuntvorm <span class="math">y = a(x−p)² + q</span>: draaipunt by (p, q).<br>
              Simmetrie-as: <span class="math">x = p</span> (of <span class="math">x = −b/2a</span>)<br>
              Waardeversameling: <span class="math">[q; ∞)</span> as a > 0, of <span class="math">(−∞; q]</span> as a < 0
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Hiperboliese funksie: y = a/x + q  (of y = a/(x+p) + q)</div>
            <p>
              Twee takke. Asimptote: <span class="math">x = −p</span> (vertikaal) en <span class="math">y = q</span> (horisontaal).<br>
              Domein: ℝ \ {−p}, Waardeversameling: ℝ \ {q}
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Skets y = −(x+1)² + 4</div>
            <p>Draaipunt: (−1, 4) — maksimum (a = −1 &lt; 0)<br>
            Simmetrie-as: x = −1<br>
            y-afsnit: x=0 → y = −1 + 4 = 3<br>
            x-afsnitte: −(x+1)² + 4 = 0 → (x+1)² = 4 → x = 1 of x = −3<br>
            Waardeversameling: (−∞; 4]</p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal die draaipunt van y = x² − 6x + 5</div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":260,"h":230,"view":[-1,-5,7,7],"pad":18,"axes":{"ticks":1},"pts":{"P":[3,-4]},"nolab":["P"],"dots":["P"],"fn":[{"f":"x*x-6*x+5"}],"txt":[[3,-4.8,"(3; −4)","ac"]]}'></div><div class="example-step"><span class="step-num">1</span><span>Simmetrie-as: x = −b/2a = −(−6)/2(1) = 3.</span></div><div class="example-step"><span class="step-num">2</span><span>Vervang x = 3: y = 9 − 18 + 5 = −4. Die draaipunt is (3; −4).</span></div><div class="example-step"><span class="step-num">3</span><span>a bly dieselfde, dus in draaipuntvorm is y = (x − 3)² − 4. a &gt; 0, dus is −4 die minimum waarde.</span></div><div class="example-step"><span class="step-num">4</span><span>x-afsnitte: (x − 1)(x − 5) = 0, dus x = 1 of x = 5. y-afsnit: 5.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal die vergelyking uit punte op die grafiek</div><div class="example-step"><span class="step-num">1</span><span>’n Parabool met x-afsnitte 1 en 4 is y = a(x − 1)(x − 4). Sy y-afsnit is 12, dus 12 = a(−1)(−4) = 4a en a = 3.</span></div><div class="example-step"><span class="step-num">2</span><span>Die hiperbool y = a/x + q gaan deur (1; 8) en (3; 4). Vervang albei punte: a + q = 8 en a/3 + q = 4.</span></div><div class="example-step"><span class="step-num">3</span><span>Trek af: 2a/3 = 4, dus a = 6 en q = 2.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Asimptote en afsnitte van y = 6/(x + 1) − 2</div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":260,"h":230,"view":[-7,-8,6,8],"pad":18,"axes":{"ticks":2},"fn":[{"f":"6/(x+1)-2","breaks":[-1]}],"asym":[["x",-1],["y",-2]]}'></div><div class="example-step"><span class="step-num">1</span><span>Die noemer mag nie 0 wees nie, dus is die vertikale asimptoot x = −1. Die horisontale asimptoot is y = −2.</span></div><div class="example-step"><span class="step-num">2</span><span>y-afsnit (x = 0): y = 6/1 − 2 = 4.</span></div><div class="example-step"><span class="step-num">3</span><span>x-afsnit (y = 0): 6/(x + 1) = 2, dus x + 1 = 3 en x = 2.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Parabool-eienskappe</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Voer a, p, q in vir <strong>y = a(x − p)² + q</strong> — alle sleuteleienskappe onmiddellik.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div>
                <input id="g10c6a" type="number" value="-1" step="0.5"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">p</div>
                <input id="g10c6p" type="number" value="-1" step="0.5"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">q</div>
                <input id="g10c6q" type="number" value="4" step="0.5"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c6Btn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Ontleed
              </button>
            </div>
            <div id="g10c6Out" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function fmt(n){return Number.isInteger(n)?''+n:n.toFixed(2).replace(/\.?0+$/,'');}
              function run(){
                const a=parseFloat(document.getElementById('g10c6a').value);
                const p=parseFloat(document.getElementById('g10c6p').value);
                const q=parseFloat(document.getElementById('g10c6q').value);
                const out=document.getElementById('g10c6Out');
                if([a,p,q].some(isNaN)||a===0){out.innerHTML='<span style="color:#fca5a5;">Voer geldige waardes in (a ≠ 0).</span>';return;}
                const yint=a*(-p)*(-p)+q; // x=0: a(0-p)²+q
                // x-afsnitte: a(x-p)²+q=0 → (x-p)²=-q/a
                const disc=-q/a;
                let xintStr;
                if(disc<0) xintStr='Geen (parabool sny nie die x-as nie)';
                else if(disc===0) xintStr='x = '+fmt(p)+' (raak die x-as)';
                else { const sq=Math.sqrt(disc); xintStr='x = '+fmt(p+sq)+' en x = '+fmt(p-sq); }
                const opens=a>0?'opwaarts (minimum)':'afwaarts (maksimum)';
                const range=a>0?'y ≥ '+fmt(q):'y ≤ '+fmt(q);
                let html='<span style="color:rgba(221,225,240,0.62);">Vergelyking: </span><span style="color:#fcd34d;">y = '+fmt(a)+'(x − ('+fmt(p)+'))² + '+fmt(q)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Open: </span><span style="color:#fcd34d;">'+opens+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Draaipunt: </span><span style="color:#6ee7b7;">('+fmt(p)+' ; '+fmt(q)+')</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Simmetrie-as: </span><span style="color:#fcd34d;">x = '+fmt(p)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">y-afsnit: </span><span style="color:#fcd34d;">y = '+fmt(yint)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">x-afsnit(te): </span><span style="color:#fcd34d;">'+xintStr+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Waardeversameling: </span><span style="color:#6ee7b7;">'+range+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c6Btn').addEventListener('click',run);
              ['g10c6a','g10c6p','g10c6q'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Draaipuntvorm <span class="math">y = a(x−p)² + q</span> gee jou alles met een oogopslag: draaipunt (p, q), simmetrie-as x = p, en die rigting van opening vanaf a.</span></div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);margin-top:12px;">
            <div class="def-box-title" style="color:#a5b4fc;">📈 Funksiegrafeerder — Lineêr · Kwadraties · Hiperbolies</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Kies 'n funksietipe, verstel die parameters, en kyk hoe die grafiek verander.</p>
            <div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
              <button id="g10c6gmP" class="g10c6gm" style="padding:5px 13px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;border:none;background:rgba(99,102,241,0.30);color:#a5b4fc;">Parabool</button>
              <button id="g10c6gmH" class="g10c6gm" style="padding:5px 13px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;border:none;background:transparent;color:rgba(221,225,240,0.62);">Hiperbool</button>
              <button id="g10c6gmL" class="g10c6gm" style="padding:5px 13px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;border:none;background:transparent;color:rgba(221,225,240,0.62);">Lineêr</button>
            </div>
            <div id="g10c6ginp" style="margin-bottom:10px;"></div>
            <canvas id="g10c6gcv" style="width:100%;max-width:520px;display:block;border-radius:8px;background:rgba(15,10,40,0.88);border:1px solid rgba(99,102,241,0.22);"></canvas>
            <script>
            (function(){
              const cv=document.getElementById('g10c6gcv');
              const DPR=Math.min(window.devicePixelRatio||1,2);
              const W=520,H=320;
              cv.width=W*DPR;cv.height=H*DPR;
              const ctx=cv.getContext('2d');
              const _tk=(mn,mx,maxN)=>{const raw=(mx-mn)/maxN,p=Math.pow(10,Math.floor(Math.log10(raw))),m=raw/p;const st=Math.max(1,(m<=1?1:m<=2?2:m<=5?5:10)*p);const t=[];for(let v=Math.ceil(mn/st)*st;v<=mx+1e-9;v+=st)t.push(Math.round(v*1e6)/1e6);return t;}; // nice, non-overlapping tick values
              ctx.scale(DPR,DPR);
              let mode='para';
              let xMn=-8,xMx=8,yMn=-8,yMx=8;
              const px=x=>(x-xMn)/(xMx-xMn)*W;
              const py=y=>H-(y-yMn)/(yMx-yMn)*H;
              const fmt=n=>{const r=Math.round(n*100)/100;return r%1===0?r+'':r+'';}

              function drawGrid(){
                ctx.clearRect(0,0,W,H);
                for(const x of _tk(xMn,xMx,W/34)){
                  ctx.strokeStyle=x===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                  ctx.lineWidth=x===0?1.5:1;
                  ctx.beginPath();ctx.moveTo(px(x),0);ctx.lineTo(px(x),H);ctx.stroke();
                }
                for(const y of _tk(yMn,yMx,H/22)){
                  ctx.strokeStyle=y===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                  ctx.lineWidth=y===0?1.5:1;
                  ctx.beginPath();ctx.moveTo(0,py(y));ctx.lineTo(W,py(y));ctx.stroke();
                }
                ctx.fillStyle='rgba(165,180,252,0.55)';ctx.font='11px monospace';
                const ax0=Math.max(20,Math.min(px(0)-4,W-20));
                const ay0=Math.max(14,Math.min(py(0)+14,H-4));
                ctx.textAlign='center';
                for(const x of _tk(xMn,xMx,W/34)){if(x!==0)ctx.fillText(x,px(x),ay0);}
                ctx.textAlign='right';
                for(const y of _tk(yMn,yMx,H/22)){if(y!==0)ctx.fillText(y,ax0,py(y)+4);}
              }

              function curve(fn,color,skipJump){
                ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.lineJoin='round';
                ctx.beginPath();let on=false,pv=null;
                const N=W*2;
                for(let i=0;i<=N;i++){
                  const x=xMn+(i/N)*(xMx-xMn);
                  const y=fn(x);
                  if(!isFinite(y)||y<yMn-40||y>yMx+40){on=false;pv=null;continue;}
                  if(skipJump&&pv!==null&&Math.abs(y-pv)>(yMx-yMn)*0.5){on=false;}
                  if(!on){ctx.moveTo(px(x),py(y));on=true;}else ctx.lineTo(px(x),py(y));
                  pv=y;
                }
                ctx.stroke();
              }

              function dot(x,y,color){
                if(x<xMn-0.5||x>xMx+0.5||y<yMn-0.5||y>yMx+0.5)return;
                ctx.fillStyle=color;ctx.beginPath();ctx.arc(px(x),py(y),5,0,Math.PI*2);ctx.fill();
                ctx.strokeStyle='rgba(8,4,24,0.9)';ctx.lineWidth=1.2;ctx.stroke();
              }

              function lbl(x,y,text,color,dx,dy){
                dx=dx==null?8:dx;dy=dy==null?-13:dy;
                if(x<xMn-1||x>xMx+1)return;
                ctx.fillStyle=color;ctx.font='bold 10px monospace';ctx.textAlign='left';
                ctx.fillText(text,px(x)+dx,py(y)+dy);
              }

              function dashV(x,color){
                ctx.save();ctx.strokeStyle=color;ctx.lineWidth=1;ctx.setLineDash([5,4]);
                ctx.beginPath();ctx.moveTo(px(x),0);ctx.lineTo(px(x),H);ctx.stroke();ctx.restore();
              }
              function dashH(y,color){
                ctx.save();ctx.strokeStyle=color;ctx.lineWidth=1;ctx.setLineDash([5,4]);
                ctx.beginPath();ctx.moveTo(0,py(y));ctx.lineTo(W,py(y));ctx.stroke();ctx.restore();
              }

              function drawPara(){
                const a=parseFloat(document.getElementById('g10c6ga2').value);
                const p=parseFloat(document.getElementById('g10c6gp2').value);
                const q=parseFloat(document.getElementById('g10c6gq2').value);
                if([a,p,q].some(isNaN)||a===0)return;
                const span=Math.max(6,Math.abs(q)+4);
                xMn=p-7;xMx=p+7;
                if(a>0){yMn=q-1.5;yMx=q+span;}else{yMn=q-span;yMx=q+1.5;}
                xMn=Math.min(xMn,-2);xMx=Math.max(xMx,2);
                yMn=Math.min(yMn,-3);yMx=Math.max(yMx,3);
                drawGrid();
                dashV(p,'rgba(252,211,77,0.30)');
                curve(x=>a*(x-p)*(x-p)+q,'#6ee7b7',false);
                dot(p,q,'#fcd34d');lbl(p,q,'V('+fmt(p)+', '+fmt(q)+')','#fcd34d');
                const yi=a*p*p+q;
                dot(0,yi,'#a5b4fc');lbl(0,yi,'(0, '+fmt(yi)+')','#a5b4fc');
                const disc=-q/a;
                if(disc>0){
                  const sq=Math.sqrt(disc);
                  [p+sq,p-sq].forEach(xi=>{dot(xi,0,'#6ee7b7');lbl(xi,0,'('+fmt(xi)+', 0)','#6ee7b7',4,-14);});
                } else if(disc===0){
                  dot(p,0,'#6ee7b7');lbl(p,0,'('+fmt(p)+', 0)','#6ee7b7',4,-14);
                }
              }

              function drawHyp(){
                const a=parseFloat(document.getElementById('g10c6gha2').value);
                const p=parseFloat(document.getElementById('g10c6ghp2').value);
                const q=parseFloat(document.getElementById('g10c6ghq2').value);
                if([a,p,q].some(isNaN)||a===0)return;
                xMn=-9;xMx=9;yMn=-9;yMx=9;
                drawGrid();
                dashV(-p,'rgba(252,165,165,0.45)');
                dashH(q,'rgba(252,165,165,0.45)');
                ctx.fillStyle='#fca5a5';ctx.font='bold 10px monospace';
                ctx.textAlign='left';ctx.fillText('x='+fmt(-p),px(-p)+4,13);
                ctx.textAlign='right';ctx.fillText('y='+fmt(q),W-3,py(q)-5);
                curve(x=>a/(x+p)+q,'#6ee7b7',true);
                if(Math.abs(p)>0.01){const yi=a/p+q;if(Math.abs(yi)<9){dot(0,yi,'#a5b4fc');lbl(0,yi,'(0, '+fmt(yi)+')','#a5b4fc');}}
                if(Math.abs(q)>0.01){const xi=-p-a/q;if(Math.abs(xi)<9){dot(xi,0,'#fcd34d');lbl(xi,0,'('+fmt(xi)+', 0)','#fcd34d',4,-14);}}
              }

              function drawLin(){
                const m=parseFloat(document.getElementById('g10c6glm').value);
                const c=parseFloat(document.getElementById('g10c6glc').value);
                if([m,c].some(isNaN))return;
                xMn=-8;xMx=8;yMn=-8;yMx=8;
                drawGrid();
                curve(x=>m*x+c,'#6ee7b7',false);
                if(Math.abs(c)<=8){dot(0,c,'#a5b4fc');lbl(0,c,'(0, '+fmt(c)+')','#a5b4fc');}
                if(Math.abs(m)>0.01){const xi=-c/m;if(Math.abs(xi)<=8){dot(xi,0,'#fcd34d');lbl(xi,0,'('+fmt(xi)+', 0)','#fcd34d',4,-14);}}
              }

              const inp=document.getElementById('g10c6ginp');
              const IS='width:64px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;';
              const LS='font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;';
              const BS='background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:6px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;align-self:flex-end;';
              function fld(id,l,v){return '<div><div style="'+LS+'">'+l+'</div><input id="'+id+'" type="number" value="'+v+'" step="0.5" style="'+IS+'"></div>';}

              function renderInp(){
                let h='<div style="display:flex;gap:8px;flex-wrap:wrap;">';
                if(mode==='para') h+=fld('g10c6ga2','a','-1')+fld('g10c6gp2','p','-1')+fld('g10c6gq2','q','4');
                else if(mode==='hyp') h+=fld('g10c6gha2','a','2')+fld('g10c6ghp2','p','0')+fld('g10c6ghq2','q','0');
                else h+=fld('g10c6glm','m (helling)','2')+fld('g10c6glc','c','−1'.replace('−','-'));
                h+='<button id="g10c6gBtn" style="'+BS+'">Plot</button></div>';
                if(mode==='para') h+='<div style="font-size:11px;color:rgba(221,225,240,0.62);margin-top:5px;">y = a(x − p)² + q &nbsp;|&nbsp; draaipunt: (p, q) &nbsp;|&nbsp; as: x = p</div>';
                if(mode==='hyp') h+='<div style="font-size:11px;color:rgba(221,225,240,0.62);margin-top:5px;">y = a/(x+p) + q &nbsp;|&nbsp; vertikale asimptoot: x = −p &nbsp;|&nbsp; horisontaal: y = q</div>';
                inp.innerHTML=h;
                document.getElementById('g10c6gBtn').addEventListener('click',plot);
                inp.querySelectorAll('input').forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter')plot();}));
              }

              function plot(){if(mode==='para')drawPara();else if(mode==='hyp')drawHyp();else drawLin();}

              ['g10c6gmP','g10c6gmH','g10c6gmL'].forEach((id,i)=>{
                document.getElementById(id).addEventListener('click',function(){
                  mode=['para','hyp','lin'][i];
                  document.querySelectorAll('.g10c6gm').forEach(b=>{b.style.background='transparent';b.style.color='rgba(221,225,240,0.50)';});
                  this.style.background='rgba(99,102,241,0.30)';this.style.color='#a5b4fc';
                  renderInp();plot();
                });
              });
              renderInp();plot();
            })();
            </script>
          </div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Vir y = 2(x−3)² − 1, is die draaipunt:",
          options: ["(3, −1)", "(−3, 1)", "(3, 1)", "(−3, −1)"],
          answer: 0,
          topic: "Lineêre, kwadratiese & hiperboliese funksies"
        },
        {
          type: "mc",
          text: "Die simmetrie-as van y = −x² + 4x − 3 is:",
          options: ["x = 2", "x = −2", "x = 4", "x = 1"],
          answer: 0,
          topic: "Lineêre, kwadratiese & hiperboliese funksies"
        },
        {
          type: "mc",
          text: "Vir y = 3/x − 2, is die horisontale asimptoot:",
          options: ["y = 2", "y = −2", "x = 3", "x = 0"],
          answer: 1,
          topic: "Lineêre, kwadratiese & hiperboliese funksies"
        },
        {
          type: "input",
          text: "Vir y = −x² + 4x + 5, bepaal die maksimum y-waarde.",
          answer: "9",
          topic: "Lineêre, kwadratiese & hiperboliese funksies"
        },
        {
          type: "mc",
          text: "Die waardeversameling van y = (x−2)² + 3 is:",
          options: ["y ≥ 3", "y ≤ 3", "y ≥ 2", "alle reële getalle"],
          answer: 0,
          topic: "Lineêre, kwadratiese & hiperboliese funksies"
        },
        {
          type: "input",
          text: "'n Parabool het x-afsnitte by x = −1 en x = 3, en 'n y-afsnit van −6. Bepaal die waarde van a in y = a(x+1)(x−3).",
          answer: "2",
          topic: "Lineêre, kwadratiese & hiperboliese funksies"
        },
        { type: "input", text: "Die hiperbool y = a/x + q gaan deur (1 ; 5) en (2 ; 3). Vind q.", answer: "1", topic: "Lineêre, kwadratiese & hiperboliese funksies" }
      ]
    },
    {
      id: 601,
      chapter: 6,
      name: "Eksponensiële & trig-funksies",
      fullName: "Eksponensiële funksies, trigonometriese funksies, en grafiekinterpretasie",
      lesson: {
        heading: "Eksponensiële en trigonometriese funksies",
        sub: "Hoofstuk 6 · Onderwerp 2",
        body: `
          <div class="def-box">
            <div class="def-box-title">📖 Eksponensiële funksie: y = abˣ + q</div>
            <p>
              Grondtal b > 0, b ≠ 1. Horisontale asimptoot: y = q.<br>
              As b > 1: eksponensiële groei. As 0 &lt; b &lt; 1: eksponensiële verval.<br>
              Domein: ℝ; Waardeversameling: y > q (as a > 0)<br>
              y-afsnit: <span class="math">y = a·b⁰ + q = a + q</span>
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Trigonometriese funksies (Graad 10-omvang)</div>
            <p>
              <strong>y = a·sin(x) + q</strong> en <strong>y = a·cos(x) + q</strong>:<br>
              Amplitude = |a|, vertikale skuif = q<br>
              Periode = 360°<br>
              Waardeversameling: [q − |a|; q + |a|]<br><br>
              <strong>y = a·tan(x) + q</strong>:<br>
              Periode = 180°; asimptote by x = 90° + 180°n
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: y = 2sin x − 1 vir x ∈ [0°; 360°]</div>
            <p>
              Amplitude = 2, vertikale skuif = −1<br>
              Maksimum: 2(1) − 1 = 1 (by x = 90°)<br>
              Minimum: 2(−1) − 1 = −3 (by x = 270°)<br>
              Waardeversameling: [−3; 1]<br>
              x-afsnitte: sin x = ½ → x = 30° of 150°
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Lees grafieke</div>
            <p>
              Identifiseer vanuit 'n grafiek: afsnitte, draaipunte, asimptote, simmetrie-asse, domein, waardeversameling, en periodes. Skryf altyd die vergelyking van asimptote neer.
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal a, b en q: y = ab<sup>x</sup> + q het asimptoot y = 1 en gaan deur (0; 4) en (2; 13)</div><div class="example-step"><span class="step-num">1</span><span>Die asimptoot gee q = 1.</span></div><div class="example-step"><span class="step-num">2</span><span>Vervang (0; 4): a · b⁰ + 1 = 4, dus a = 3.</span></div><div class="example-step"><span class="step-num">3</span><span>Vervang (2; 13): 3b² + 1 = 13, dus b² = 4 en b = 2 (b &gt; 0). Die vergelyking is y = 3 · 2<sup>x</sup> + 1.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Waar ontmoet y = sin x en y = 3cos x, vir x ∈ [0°; 360°]?</div><div class="example-step"><span class="step-num">1</span><span>sin x = 3cos x. Deel albei kante deur cos x. sin x ÷ cos x = tan x, dus tan x = 3.</span></div><div class="example-step"><span class="step-num">2</span><span>x = 71,6°. tan herhaal elke 180°, dus ook x = 71,6° + 180° = 251,6°.</span></div><div class="example-step"><span class="step-num">3</span><span>Toets ’n waarde tussenin: by 90° is sin x = 1 en 3cos x = 0. Dus is sin x &gt; 3cos x vir 71,6° &lt; x &lt; 251,6°.</span></div></div>
          <div class="tip-box"><span class="tip-icon">💡</span><span>As jy x met −x vervang, word die grafiek in die y-as gereflekteer. (⅓)<sup>x</sup> = 3<sup>−x</sup>, dus is y = (⅓)<sup>x</sup> die spieëlbeeld van y = 3<sup>x</sup> in die y-as.</span></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Trig-funksie-eienskappe</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Voer a en q in vir <strong>y = a · sin/cos(x) + q</strong> — amplitude, waardeversameling, maks en min.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Funksie</div>
                <select id="g10c6tfn"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;">
                  <option value="sin">sin</option>
                  <option value="cos">cos</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div>
                <input id="g10c6ta" type="number" value="2" step="0.5"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">q</div>
                <input id="g10c6tq" type="number" value="-1" step="0.5"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c6tBtn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Ontleed
              </button>
            </div>
            <div id="g10c6tOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function fmt(n){return Number.isInteger(n)?''+n:n.toFixed(2).replace(/\.?0+$/,'');}
              function run(){
                const fn=document.getElementById('g10c6tfn').value;
                const a=parseFloat(document.getElementById('g10c6ta').value);
                const q=parseFloat(document.getElementById('g10c6tq').value);
                const out=document.getElementById('g10c6tOut');
                if(isNaN(a)||isNaN(q)){out.innerHTML='<span style="color:#fca5a5;">Voer geldige waardes in.</span>';return;}
                const amp=Math.abs(a);
                const maxY=amp+q, minY=-amp+q;
                const maxX=fn==='sin'?'90°':'0° en 360°';
                const minX=fn==='sin'?'270°':'180°';
                if(a<0){/*flip*/}
                const actualMaxX=a>0?maxX:minX;
                const actualMinX=a>0?minX:maxX;
                let html='<span style="color:rgba(221,225,240,0.62);">Funksie: </span><span style="color:#fcd34d;">y = '+fmt(a)+'·'+fn+'(x) + '+fmt(q)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Amplitude: </span><span style="color:#fcd34d;">|a| = '+fmt(amp)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Periode: </span><span style="color:#fcd34d;">360°</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Maksimum: </span><span style="color:#6ee7b7;">y = '+fmt(a>0?maxY:minY)+' by x = '+(a>0?maxX:minX)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Minimum: </span><span style="color:#fca5a5;">y = '+fmt(a>0?minY:maxY)+' by x = '+(a>0?minX:maxX)+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Waardeversameling: </span><span style="color:#6ee7b7;">['+fmt(Math.min(maxY,minY))+' ; '+fmt(Math.max(maxY,minY))+']</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Vertikale skuif: </span><span style="color:#fcd34d;">'+fmt(q)+(q>0?' (opwaarts geskuif)':q<0?' (afwaarts geskuif)':' (geen skuif)')+'</span>';
                out.innerHTML=html;
              }
              document.getElementById('g10c6tBtn').addEventListener('click',run);
              document.getElementById('g10c6tfn').addEventListener('change',run);
              ['g10c6ta','g10c6tq'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span><strong>a</strong> beheer hoogte (amplitude), <strong>q</strong> skuif die hele grafiek op of af. 'n Negatiewe <strong>a</strong> spieël die grafiek — die maks- en min-posisies ruil om.</span></div>

          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);margin-top:12px;">
            <div class="def-box-title" style="color:#a5b4fc;">📈 Funksiegrafeerder — Eksponensieel · Trigonometries</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Visualiseer eksponensiële groei/verval en trig-golwe — verstel parameters om te sien hoe die grafiek verander.</p>
            <div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
              <button id="g10c6gm2E" class="g10c6gm2" style="padding:5px 13px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;border:none;background:rgba(99,102,241,0.30);color:#a5b4fc;">Eksponensieel</button>
              <button id="g10c6gm2T" class="g10c6gm2" style="padding:5px 13px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;border:none;background:transparent;color:rgba(221,225,240,0.62);">Trig (sin/cos/tan)</button>
            </div>
            <div id="g10c6ginp2" style="margin-bottom:10px;"></div>
            <canvas id="g10c6gcv2" style="width:100%;max-width:520px;display:block;border-radius:8px;background:rgba(15,10,40,0.88);border:1px solid rgba(99,102,241,0.22);"></canvas>
            <script>
            (function(){
              const cv=document.getElementById('g10c6gcv2');
              const DPR=Math.min(window.devicePixelRatio||1,2);
              const W=520,H=320;
              cv.width=W*DPR;cv.height=H*DPR;
              const ctx=cv.getContext('2d');
              const _tk=(mn,mx,maxN)=>{const raw=(mx-mn)/maxN,p=Math.pow(10,Math.floor(Math.log10(raw))),m=raw/p;const st=Math.max(1,(m<=1?1:m<=2?2:m<=5?5:10)*p);const t=[];for(let v=Math.ceil(mn/st)*st;v<=mx+1e-9;v+=st)t.push(Math.round(v*1e6)/1e6);return t;}; // nice, non-overlapping tick values
              ctx.scale(DPR,DPR);
              let mode='exp';
              let xMn,xMx,yMn,yMx;
              const px=x=>(x-xMn)/(xMx-xMn)*W;
              const py=y=>H-(y-yMn)/(yMx-yMn)*H;
              const fmt=n=>{const r=Math.round(n*100)/100;return r+'';}
              const toRad=d=>d*Math.PI/180;

              function drawGrid(xLabels){
                ctx.clearRect(0,0,W,H);
                if(xLabels){
                  // graad-gebaseerde rooster vir trig
                  [0,90,180,270,360].forEach(d=>{
                    ctx.strokeStyle=d===0||d===360?'rgba(99,102,241,0.14)':'rgba(99,102,241,0.14)';
                    ctx.lineWidth=1;
                    ctx.beginPath();ctx.moveTo(px(d),0);ctx.lineTo(px(d),H);ctx.stroke();
                  });
                  for(const y of _tk(yMn,yMx,H/22)){
                    ctx.strokeStyle=y===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                    ctx.lineWidth=y===0?1.5:1;
                    ctx.beginPath();ctx.moveTo(0,py(y));ctx.lineTo(W,py(y));ctx.stroke();
                  }
                  // x-etikette in grade
                  ctx.fillStyle='rgba(165,180,252,0.55)';ctx.font='11px monospace';
                  const ay0=Math.max(14,Math.min(py(0)+14,H-4));
                  ctx.textAlign='center';
                  [0,90,180,270,360].forEach(d=>ctx.fillText(d+'°',px(d),ay0));
                  // y-etikette
                  ctx.textAlign='right';
                  const ax0=Math.max(26,Math.min(px(0)-4,W-20));
                  for(const y of _tk(yMn,yMx,H/22)){if(y!==0)ctx.fillText(y,ax0,py(y)+4);}
                } else {
                  for(const x of _tk(xMn,xMx,W/34)){
                    ctx.strokeStyle=x===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                    ctx.lineWidth=x===0?1.5:1;
                    ctx.beginPath();ctx.moveTo(px(x),0);ctx.lineTo(px(x),H);ctx.stroke();
                  }
                  for(const y of _tk(yMn,yMx,H/22)){
                    ctx.strokeStyle=y===0?'rgba(165,180,252,0.50)':'rgba(99,102,241,0.14)';
                    ctx.lineWidth=y===0?1.5:1;
                    ctx.beginPath();ctx.moveTo(0,py(y));ctx.lineTo(W,py(y));ctx.stroke();
                  }
                  ctx.fillStyle='rgba(165,180,252,0.55)';ctx.font='11px monospace';
                  const ax0=Math.max(20,Math.min(px(0)-4,W-20));
                  const ay0=Math.max(14,Math.min(py(0)+14,H-4));
                  ctx.textAlign='center';
                  for(const x of _tk(xMn,xMx,W/34)){if(x!==0)ctx.fillText(x,px(x),ay0);}
                  ctx.textAlign='right';
                  for(const y of _tk(yMn,yMx,H/22)){if(y!==0)ctx.fillText(y,ax0,py(y)+4);}
                }
              }

              function curve(fn,color,skipJump){
                ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.lineJoin='round';
                ctx.beginPath();let on=false,pv=null;
                const N=W*2;
                for(let i=0;i<=N;i++){
                  const x=xMn+(i/N)*(xMx-xMn);
                  const y=fn(x);
                  if(!isFinite(y)||y<yMn-50||y>yMx+50){on=false;pv=null;continue;}
                  if(skipJump&&pv!==null&&Math.abs(y-pv)>(yMx-yMn)*0.5){on=false;}
                  if(!on){ctx.moveTo(px(x),py(y));on=true;}else ctx.lineTo(px(x),py(y));
                  pv=y;
                }
                ctx.stroke();
              }

              function dot(x,y,color){
                if(x<xMn-0.5||x>xMx+0.5||y<yMn-0.5||y>yMx+0.5)return;
                ctx.fillStyle=color;ctx.beginPath();ctx.arc(px(x),py(y),5,0,Math.PI*2);ctx.fill();
                ctx.strokeStyle='rgba(8,4,24,0.9)';ctx.lineWidth=1.2;ctx.stroke();
              }

              function lbl(x,y,text,color,dx,dy){
                dx=dx==null?8:dx;dy=dy==null?-13:dy;
                ctx.fillStyle=color;ctx.font='bold 10px monospace';ctx.textAlign='left';
                ctx.fillText(text,px(x)+dx,py(y)+dy);
              }

              function dashH(y,color){
                ctx.save();ctx.strokeStyle=color;ctx.lineWidth=1;ctx.setLineDash([5,4]);
                ctx.beginPath();ctx.moveTo(0,py(y));ctx.lineTo(W,py(y));ctx.stroke();ctx.restore();
              }

              function drawExp(){
                const a=parseFloat(document.getElementById('g10c6gea').value);
                const b=parseFloat(document.getElementById('g10c6geb').value);
                const q=parseFloat(document.getElementById('g10c6geq').value);
                if([a,b,q].some(isNaN)||b<=0||b===1||a===0)return;
                xMn=-6;xMx=6;
                // skat y-omvang
                const yVals=[-3,-1.5,0,1.5,3].map(x=>a*Math.pow(b,x)+q).filter(isFinite);
                yMn=Math.min(q-1,...yVals)-1;yMx=Math.max(...yVals)+1;
                yMn=Math.min(yMn,-2);yMx=Math.max(yMx,2);
                drawGrid(false);
                dashH(q,'rgba(252,165,165,0.45)');
                ctx.fillStyle='#fca5a5';ctx.font='bold 10px monospace';ctx.textAlign='right';
                ctx.fillText('y='+fmt(q),W-3,py(q)-5);
                curve(x=>a*Math.pow(b,x)+q,'#6ee7b7',false);
                // y-afsnit (x=0)
                const yi=a+q;
                dot(0,yi,'#fcd34d');lbl(0,yi,'(0, '+fmt(yi)+')','#fcd34d');
                // toon groei/verval-etiket
                const gd=b>1?'Groei (b='+fmt(b)+'>1)':'Verval (0<b='+fmt(b)+'<1)';
                ctx.fillStyle='rgba(165,180,252,0.50)';ctx.font='11px monospace';ctx.textAlign='left';
                ctx.fillText(gd,6,14);
              }

              function drawTrig(){
                const fn=document.getElementById('g10c6gtfn3').value;
                const a=parseFloat(document.getElementById('g10c6gta3').value);
                const q=parseFloat(document.getElementById('g10c6gtq3').value);
                if([a,q].some(isNaN))return;
                const amp=Math.abs(a);
                xMn=0;xMx=360;
                if(fn==='tan'){yMn=-6;yMx=6;}
                else{yMn=Math.min(-amp+q-0.5,-3);yMx=Math.max(amp+q+0.5,3);}
                drawGrid(true);
                const fmap={sin:d=>a*Math.sin(toRad(d))+q, cos:d=>a*Math.cos(toRad(d))+q, tan:d=>a*Math.tan(toRad(d))+q};
                curve(fmap[fn],'#6ee7b7',fn==='tan');
                // sleutelpunte vir sin & cos
                if(fn!=='tan'){
                  const maxD=fn==='sin'?(a>0?90:270):(a>0?0:180);
                  const minD=fn==='sin'?(a>0?270:90):(a>0?180:360);
                  const maxY=a>0?amp+q:-amp+q;
                  const minY=a>0?-amp+q:amp+q;
                  dot(maxD,maxY,'#6ee7b7');lbl(maxD,maxY,'maks '+fmt(maxY),'#6ee7b7',6,-6);
                  dot(minD,minY,'#fca5a5');lbl(minD,minY,'min '+fmt(minY),'#fca5a5',6,14);
                  // y-afsnit
                  const yi0=fmap[fn](0);
                  dot(0,yi0,'#fcd34d');lbl(0,yi0,'(0°, '+fmt(yi0)+')','#fcd34d',6,-6);
                  // nulpunte (benader vir sin/cos geskuif)
                  if(Math.abs(q)<amp){
                    const base=fn==='sin'?Math.asin(-q/a)*180/Math.PI:Math.acos(-q/a)*180/Math.PI;
                    [base, 180-base, 360+base].forEach(d=>{
                      if(d>=0&&d<=360){dot(d,0,'rgba(165,180,252,0.7)');lbl(d,0,Math.round(d)+'°','rgba(165,180,252,0.7)',4,-12);}
                    });
                  }
                }
                // periode-etiket
                const period=fn==='tan'?'Periode: 180°':'Periode: 360°';
                ctx.fillStyle='rgba(165,180,252,0.50)';ctx.font='11px monospace';ctx.textAlign='left';
                {const _t='Waardeversameling: ['+fmt(q-amp)+', '+fmt(q+amp)+']   '+period,_w=ctx.measureText(_t).width;ctx.save();ctx.fillStyle='rgba(15,10,40,0.85)';ctx.fillRect(W-_w-14,3,_w+10,16);ctx.restore();ctx.textAlign='right';ctx.fillText(_t,W-9,15);} // top-right: the y-axis labels sit on the left in trig mode
              }

              const inp=document.getElementById('g10c6ginp2');
              const IS='background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:6px;border-radius:7px;font-size:14px;font-family:monospace;text-align:center;';
              const LS='font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:3px;';
              const BS='background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:6px 14px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;align-self:flex-end;';
              function fld(id,l,v,w){return '<div><div style="'+LS+'">'+l+'</div><input id="'+id+'" type="number" value="'+v+'" step="0.5" style="width:'+(w||64)+'px;'+IS+'"></div>';}
              function sel(id,l,opts){
                let s='<div><div style="'+LS+'">'+l+'</div><select id="'+id+'" style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:monospace;">';
                opts.forEach(o=>s+='<option value="'+o+'">'+o+'</option>');
                return s+'</select></div>';
              }

              function renderInp(){
                let h='<div style="display:flex;gap:8px;flex-wrap:wrap;">';
                if(mode==='exp'){
                  h+=fld('g10c6gea','a','3',60)+fld('g10c6geb','b (grondtal)','2',64)+fld('g10c6geq','q','−1'.replace('−','-'),60);
                  h+='<button id="g10c6gBtn2" style="'+BS+'">Plot</button></div>';
                  h+='<div style="font-size:11px;color:rgba(221,225,240,0.62);margin-top:5px;">y = a·bˣ + q &nbsp;|&nbsp; asimptoot: y = q &nbsp;|&nbsp; b > 0, b ≠ 1</div>';
                } else {
                  h+=sel('g10c6gtfn3','funksie',['sin','cos','tan'])+fld('g10c6gta3','a','2',60)+fld('g10c6gtq3','q','−1'.replace('−','-'),60);
                  h+='<button id="g10c6gBtn2" style="'+BS+'">Plot</button></div>';
                  h+='<div style="font-size:11px;color:rgba(221,225,240,0.62);margin-top:5px;">y = a·f(x) + q &nbsp;|&nbsp; x ∈ [0°; 360°]</div>';
                }
                inp.innerHTML=h;
                document.getElementById('g10c6gBtn2').addEventListener('click',plot);
                inp.querySelectorAll('input,select').forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter')plot();}));
                if(mode==='trig') document.getElementById('g10c6gtfn3').addEventListener('change',plot);
              }

              function plot(){if(mode==='exp')drawExp();else drawTrig();}

              ['g10c6gm2E','g10c6gm2T'].forEach((id,i)=>{
                document.getElementById(id).addEventListener('click',function(){
                  mode=['exp','trig'][i];
                  document.querySelectorAll('.g10c6gm2').forEach(b=>{b.style.background='transparent';b.style.color='rgba(221,225,240,0.50)';});
                  this.style.background='rgba(99,102,241,0.30)';this.style.color='#a5b4fc';
                  renderInp();plot();
                });
              });
              renderInp();plot();
            })();
            </script>
          </div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Die asimptoot van y = 3·2^x − 4 is:",
          options: ["y = 4", "y = −4", "y = 3", "x = 0"],
          answer: 1,
          topic: "Eksponensiële & trig-funksies"
        },
        {
          type: "mc",
          text: "Die amplitude van y = −3cos x + 1 is:",
          options: ["1", "−3", "3", "−2"],
          answer: 2,
          topic: "Eksponensiële & trig-funksies"
        },
        {
          type: "mc",
          text: "Die periode van y = tan x is:",
          options: ["360°", "90°", "180°", "270°"],
          answer: 2,
          topic: "Eksponensiële & trig-funksies"
        },
        {
          type: "input",
          text: "Vir y = 2sin x + 1, wat is die maksimum y-waarde?",
          answer: "3",
          topic: "Eksponensiële & trig-funksies"
        },
        {
          type: "mc",
          text: "y = 2^x en y = (½)^x hou verband met mekaar deur:",
          options: ["Hulle is dieselfde grafiek", "Een is 'n spieëling van die ander in die y-as", "Een is 'n spieëling in die x-as", "Een is 'n vertikale strekking van die ander"],
          answer: 1,
          topic: "Eksponensiële & trig-funksies"
        },
        {
          type: "input",
          text: "'n Eksponensiële funksie y = ab^x + 2 gaan deur (0; 5) en (1; 11). Bepaal die waarde van b.",
          answer: "3",
          topic: "Eksponensiële & trig-funksies"
        }
      ]
    },
    {
      id: 602,
      chapter: 6,
      name: "Die konsep van 'n funksie",
      fullName: "Funksies as unieke toevoer-uitvoer-verwantskappe oor tabelle, grafieke, woorde, en formules",
      lesson: {
        heading: "Die konsep van 'n funksie",
        sub: "Hoofstuk 6 · Onderwerp 3",
        body: `
          <p>Voordat jy grafieke skets, is dit noodsaaklik om te verstaan wat 'n verwantskap in die eerste plek 'n <strong>funksie</strong> maak.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Definisie (Graad 10-vlak)</div>
            <p>
              'n <strong>Funksie</strong> is 'n verwantskap waar elke <strong>toevoerwaarde</strong> (onafhanklike veranderlike, gewoonlik x) presies <strong>een unieke uitvoerwaarde</strong> (afhanklike veranderlike, gewoonlik y) gee.<br>
              As enige toevoer meer as een uitvoer oplewer, is die verwantskap <em>nie</em> 'n funksie nie.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Vier voorstellings</div>
            <p>
              'n Funksie kan voorgestel word as:<br>
              • 'n <strong>Tabel</strong> van toevoer-/uitvoerpare<br>
              • 'n <strong>Grafiek</strong> op die Cartesiese vlak<br>
              • 'n <strong>Formule</strong> (vergelyking), bv. <span class="math">y = 2x + 1</span><br>
              • 'n <strong>Woordelikse beskrywing</strong>, bv. "verdubbel die toevoer en tel een by"<br>
              Jy moet vlot tussen al vier kan omskakel.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Is dit 'n funksie?</div>
            <p>
              Tabel: x = 1 → y = 2; x = 2 → y = 4; x = 3 → y = 6. Elke x gee een y → <strong>funksie</strong>.<br>
              Tabel: x = 1 → y = 2; x = 1 → y = 5. Dieselfde x gee twee verskillende y-waardes → <strong>nie 'n funksie nie</strong>.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Die vertikale-lyn-toets (grafies)</div>
            <p>
              As 'n vertikale lyn wat enige plek op die grafiek getrek word die kurwe <strong>meer as een keer</strong> sny, is die verwantskap <em>nie</em> 'n funksie nie.<br>
              'n Sirkel, byvoorbeeld, druip hierdie toets — maar 'n parabool wat opwaarts open, slaag dit.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">💡 Diskreet teenoor kontinu</div>
            <p>Sommige werklike funksies is slegs sinvol vir heelgetal-toevoere (bv. aantal leerders in 'n klas) — hierdie is <strong>diskreet</strong>. Ander, soos temperatuur oor tyd, is <strong>kontinu</strong>, en kan enige reële waarde aanneem.</p>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Die woorde "toevoer" en "uitvoer" stem direk ooreen met "onafhanklike veranderlike" (x) en "afhanklike veranderlike" (y) — die uitvoer <em>hang af van</em> die toevoer wat jy kies.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Watter van hierdie tabelle verteenwoordig 'n funksie?",
          options: ["x: 1,2,3 → y: 5,7,9", "x: 1,1,2 → y: 3,4,5", "x: 2,3,2 → y: 6,7,9", "x: 1,2,1 → y: 4,5,9"],
          answer: 0,
          topic: "Die konsep van 'n funksie"
        },
        {
          type: "mc",
          text: "'n Grafiek druip die vertikale-lyn-toets. Dit beteken:",
          options: ["Dit is nie 'n funksie nie", "Dit is 'n lineêre funksie", "Dit het geen y-afsnit nie", "Dit is simmetries"],
          answer: 0,
          topic: "Die konsep van 'n funksie"
        },
        {
          type: "input",
          text: "'n Funksie word beskryf as 'verdriedubbel die toevoer en trek 2 af'. Skryf sy formule met y en x (vorm: y = ax + b). Gee die waarde van a.",
          answer: "3",
          topic: "Die konsep van 'n funksie"
        },
        {
          type: "mc",
          text: "Watter werklike scenario word die beste as 'n diskrete funksie gemodelleer?",
          options: ["Aantal motors per dag verkoop", "Temperatuur gedurende 'n dag", "Hoogte van 'n groeiende plant oor tyd", "Afstand afgelê deur 'n motor oor tyd"],
          answer: 0,
          topic: "Die konsep van 'n funksie"
        },
        {
          type: "mc",
          text: "In die funksie y = x², gee die toevoer x = −3 en x = 3 albei y = 9. Is y = x² steeds 'n geldige funksie?",
          options: ["Ja — elke toevoer gee steeds slegs een uitvoer", "Nee — twee toevoere kan nie 'n uitvoer deel nie", "Slegs vir positiewe x", "Slegs as x tot heelgetalle beperk is"],
          answer: 0,
          topic: "Die konsep van 'n funksie"
        },
        {
          type: "mc",
          text: "Watter van die volgende vergelykings verteenwoordig NIE y as 'n funksie van x nie?",
          options: ["y = x² + 1", "x = y²", "y = 2x − 3", "y = |x|"],
          answer: 1,
          topic: "Die konsep van 'n funksie"
        }
      ]
    },
    {
      id: 603,
      chapter: 6,
      name: "Effek van parameters a en q",
      fullName: "Ondersoek hoe die parameters a en q y = x², y = 1/x, en y = bˣ transformeer",
      lesson: {
        heading: "Ondersoek die effek van parameters a en q",
        sub: "Hoofstuk 6 · Onderwerp 4",
        body: `
          <p>Sodra jy die basiese vorms van <span class="math">y = x²</span>, <span class="math">y = 1/x</span>, en <span class="math">y = bˣ</span> ken, vra CAPS jou om te ondersoek wat gebeur wanneer jy <span class="math">y = a·f(x) + q</span> skryf.</p>

          <div class="def-box">
            <div class="def-box-title">📖 Die rol van q — vertikale skuif</div>
            <p>
              Om <span class="math">q</span> by te tel, skuif die <strong>hele grafiek op of af</strong> met |q| eenhede.<br>
              <span class="math">q > 0</span>: skuif op. <span class="math">q < 0</span>: skuif af.<br>
              Vir <span class="math">y = x² + q</span>: draaipunt beweeg van (0,0) na (0, q).<br>
              Vir <span class="math">y = 1/x + q</span>: horisontale asimptoot beweeg van y = 0 na y = q.<br>
              Vir <span class="math">y = bˣ + q</span>: horisontale asimptoot beweeg van y = 0 na y = q.
            </p>
          </div>

          <div class="def-box">
            <div class="def-box-title">📖 Die rol van a — vertikale strekking en spieëling</div>
            <p>
              Om met <span class="math">a</span> te vermenigvuldig, strek (|a| &gt; 1) of druk (0 &lt; |a| &lt; 1) die grafiek <strong>vertikaal</strong> saam.<br>
              As <span class="math">a &lt; 0</span>, word die grafiek ook <strong>om die x-as gespieël</strong> (onderstebo gekeer).<br>
              Vir <span class="math">y = ax²</span>: a &gt; 0 open opwaarts, a &lt; 0 open afwaarts — steiler vir groter |a|.<br>
              Vir <span class="math">y = a/x</span>: a &gt; 0 plaas takke in kwadrante 1 & 3; a &lt; 0 plaas hulle in kwadrante 2 & 4.
            </p>
          </div>

          <div class="example-box">
            <div class="example-box-title">✏️ Voorbeeld: Vergelyk y = x², y = 2x², y = x² − 3</div>
            <p>
              <span class="math">y = x²</span>: standaardparabool, draaipunt (0, 0).<br>
              <span class="math">y = 2x²</span>: dieselfde draaipunt, maar <strong>nouer</strong> (vertikaal gestrek met faktor 2).<br>
              <span class="math">y = x² − 3</span>: dieselfde vorm as y = x², maar <strong>3 eenhede afwaarts</strong> geskuif, draaipunt (0, −3).
            </p>
          </div>
<div class="mf-row"><div class="mf-fig" data-fig='{"t":"geo","w":140,"h":140,"view":[-3,-4,3,6],"grid":1,"axes":{"o":false},"fn":[{"f":"x*x","c":"mu dash"},{"f":"x*x+2","c":"ac"}],"cap":"y = x² + 2: q = 2 skuif op"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":140,"h":140,"view":[-3,-4,3,6],"grid":1,"axes":{"o":false},"fn":[{"f":"x*x","c":"mu dash"},{"f":"x*x-3","c":"ac"}],"cap":"y = x² − 3: skuif af"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":140,"h":140,"view":[-3,-4,3,6],"grid":1,"axes":{"o":false},"fn":[{"f":"x*x","c":"mu dash"},{"f":"2*x*x","c":"ac"}],"cap":"y = 2x²: nouer"}'></div><div class="mf-fig" data-fig='{"t":"geo","w":140,"h":140,"view":[-3,-4,3,6],"grid":1,"axes":{"o":false},"fn":[{"f":"x*x","c":"mu dash"},{"f":"-x*x","c":"ac"}],"cap":"y = −x²: gereflekteer"}'></div></div>


          <div class="def-box">
            <div class="def-box-title">💡 Opsommingstabel</div>
            <p>
              | Parameter | Effek |<br>
              | a &gt; 0 | dieselfde oriëntasie as die ouergrafiek |<br>
              | a &lt; 0 | gespieël om die x-as |<br>
              | \|a\| &gt; 1 | vertikaal gestrek (steiler / nouer) |<br>
              | 0 &lt; \|a\| &lt; 1 | vertikaal saamgedruk (platter / wyer) |<br>
              | q &gt; 0 | opwaarts geskuif |<br>
              | q &lt; 0 | afwaarts geskuif |
            </p>
          </div>

          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Lees ’n ongelykheid van ’n grafiek af: f(x) = x² − 1 en g(x) = x + 1</div><div class="mf-fig" data-fig='{"t":"geo","free":true,"w":260,"h":230,"view":[-3,-2,4,5],"pad":18,"axes":{"ticks":1},"pts":{"P":[-1,0],"Q":[2,3]},"nolab":["P","Q"],"dots":["P","Q"],"fn":[{"f":"x*x-1","lab":[-2.7,4.2,"f"]},{"f":"x+1","c":"hl","lab":[3.2,3.6,"g"]}]}'></div><div class="example-step"><span class="step-num">1</span><span>Die grafieke ontmoet waar x² − 1 = x + 1. Dit is x² − x − 2 = 0, dus x = −1 of x = 2.</span></div><div class="example-step"><span class="step-num">2</span><span>f(x) ≤ g(x) waar f op of onder g is: −1 ≤ x ≤ 2.</span></div><div class="example-step"><span class="step-num">3</span><span>f(x) ≥ g(x) waar f op of bo g is: x ≤ −1 of x ≥ 2.</span></div><div class="example-step"><span class="step-num">4</span><span>f(x) ≤ 0 waar f op of onder die x-as is: −1 ≤ x ≤ 1.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Twee punte op dieselfde hoogte: y = 2(x − 1)² + 3</div><div class="example-step"><span class="step-num">1</span><span>Die simmetrie-as is x = 1. Die punt (4; 21) lê 3 eenhede regs daarvan.</span></div><div class="example-step"><span class="step-num">2</span><span>Sy spieëlbeeld lê 3 eenhede links: x = 1 − 3 = −2.</span></div><div class="example-step"><span class="step-num">3</span><span>Toets: 2(−3)² + 3 = 21 ✓</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Bepaal die vergelyking uit die draaipunt en een ander punt</div><div class="example-step"><span class="step-num">1</span><span>Draaipunt (0; −6), dus y = ax² − 6. Die grafiek gaan deur (2; 6): 6 = 4a − 6, dus a = 3 en y = 3x² − 6.</span></div><div class="example-step"><span class="step-num">2</span><span>Draaipunt (3; −2), dus y = a(x − 3)² − 2. Die grafiek gaan deur (5; 6): 6 = 4a − 2, dus a = 2 en y = 2(x − 3)² − 2.</span></div></div>
          <div class="example-box"><div class="example-box-title">✏️ Voorbeeld: Gemiddelde gradiënt van f(x) = x² + 1 tussen x = 1 en x = 4</div><div class="example-step"><span class="step-num">1</span><span>Die gemiddelde gradiënt is die gradiënt van die reguit lyn deur die twee punte: (f(b) − f(a))/(b − a).</span></div><div class="example-step"><span class="step-num">2</span><span>f(1) = 2 en f(4) = 17.</span></div><div class="example-step"><span class="step-num">3</span><span>Gemiddelde gradiënt = (17 − 2)/(4 − 1) = 15/3 = 5.</span></div></div>
          <div class="def-box" style="border-color:rgba(99,102,241,0.30);background:rgba(99,102,241,0.07);">
            <div class="def-box-title" style="color:#a5b4fc;">🔢 Parameter-effek-Verkenner</div>
            <p style="margin-bottom:10px;color:rgba(221,225,240,0.70);font-size:13px;">Kies 'n ouergrafiek en verstel a en q — sien die beskrewe transformasie.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">Ouergrafiek</div>
                <select id="g10c6pgFn"
                  style="background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:14px;font-family:'JetBrains Mono',monospace;">
                  <option value="sq">y = x²</option>
                  <option value="hyp">y = 1/x</option>
                  <option value="exp">y = bˣ (b=2)</option>
                </select>
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">a</div>
                <input id="g10c6pgA" type="number" value="2" step="0.5"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <div>
                <div style="font-size:11px;color:rgba(221,225,240,0.62);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">q</div>
                <input id="g10c6pgQ" type="number" value="-3" step="0.5"
                  style="width:70px;background:#1e1b4b;border:1px solid rgba(99,102,241,0.40);color:#fcd34d;padding:7px;border-radius:7px;font-size:15px;font-family:'JetBrains Mono',monospace;text-align:center;">
              </div>
              <button id="g10c6pgBtn"
                style="background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;padding:7px 16px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:14px;">
                Beskryf
              </button>
            </div>
            <div id="g10c6pgOut" style="font-size:14px;line-height:2.2;color:rgba(221,225,240,0.85);min-height:24px;"></div>
            <script>
            (function(){
              function fmt(n){return Number.isInteger(n)?''+n:n.toFixed(2).replace(/\\.?0+$/,'');}
              function run(){
                const fn=document.getElementById('g10c6pgFn').value;
                const a=parseFloat(document.getElementById('g10c6pgA').value);
                const q=parseFloat(document.getElementById('g10c6pgQ').value);
                const out=document.getElementById('g10c6pgOut');
                if(isNaN(a)||isNaN(q)||a===0){out.innerHTML='<span style="color:#fca5a5;">Voer geldige waardes in (a ≠ 0).</span>';return;}
                const label=fn==='sq'?'x²':fn==='hyp'?'1/x':'2ˣ';
                let html='<span style="color:rgba(221,225,240,0.62);">Funksie: </span><span style="color:#fcd34d;">y = '+fmt(a)+'·'+label+' '+(q>=0?'+ '+fmt(q):'− '+fmt(Math.abs(q)))+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Oriëntasie: </span><span style="color:#fcd34d;">'+(a>0?'dieselfde as ouergrafiek':'gespieël om die x-as')+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Strekking: </span><span style="color:#fcd34d;">'+(Math.abs(a)>1?'vertikaal gestrek (nouer/steiler), faktor '+fmt(Math.abs(a)):Math.abs(a)===1?'geen strekking (dieselfde breedte)':'vertikaal saamgedruk (wyer/platter), faktor '+fmt(Math.abs(a)))+'</span><br>';
                html+='<span style="color:rgba(221,225,240,0.62);">Vertikale skuif: </span><span style="color:#fcd34d;">'+(q>0?fmt(q)+' eenhede op':q<0?fmt(Math.abs(q))+' eenhede af':'geen')+'</span><br>';
                if(fn==='sq'){
                  html+='<span style="color:#6ee7b7;">Draaipunt: (0, '+fmt(q)+')</span>';
                } else if(fn==='hyp'){
                  html+='<span style="color:#6ee7b7;">Asimptote: x = 0 en y = '+fmt(q)+'</span>';
                } else {
                  html+='<span style="color:#6ee7b7;">Horisontale asimptoot: y = '+fmt(q)+'; y-afsnit: y = '+fmt(a+q)+'</span>';
                }
                out.innerHTML=html;
              }
              document.getElementById('g10c6pgBtn').addEventListener('click',run);
              document.getElementById('g10c6pgFn').addEventListener('change',run);
              ['g10c6pgA','g10c6pgQ'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter')run();}));
              run();
            })();
            </script>
          </div>

          <div class="tip-box"><span class="tip-icon">💡</span><span>Oefen om transformasies eers in woorde te beskryf — "3 eenhede afwaarts geskuif, gespieël, met 2 gestrek" — voordat jy die vergelyking skryf. Eksaminatore vra dikwels dat jy in <em>enige</em> rigting werk.</span></div>
        `
      },
      questions: [
        {
          type: "mc",
          text: "Vergeleke met y = x², is die grafiek van y = x² + 5:",
          options: ["5 eenhede opwaarts geskuif", "5 eenhede afwaarts geskuif", "5 eenhede na links geskuif", "Met faktor 5 gestrek"],
          answer: 0,
          topic: "Effek van parameters a en q"
        },
        {
          type: "mc",
          text: "Die grafiek van y = −3x² vergeleke met y = x² is:",
          options: ["Gespieël en gestrek (nouer, open afwaarts)", "Slegs gespieël (dieselfde breedte, open afwaarts)", "Slegs gestrek (open opwaarts, nouer)", "3 eenhede afwaarts geskuif"],
          answer: 0,
          topic: "Effek van parameters a en q"
        },
        {
          type: "input",
          text: "Vir y = 1/x − 4, wat is die vergelyking van die horisontale asimptoot?",
          answer: "y=-4",
          altAnswers: ["y = -4", "y=−4"],
          topic: "Effek van parameters a en q"
        },
        {
          type: "mc",
          text: "Vir y = 0.5x², vergeleke met y = x², is die grafiek:",
          options: ["Vertikaal saamgedruk (wyer)", "Vertikaal gestrek (nouer)", "Afwaarts geskuif", "Gespieël om die x-as"],
          answer: 0,
          topic: "Effek van parameters a en q"
        },
        {
          type: "input",
          text: "Vir y = 2(x²) − 3, wat is die y-koördinaat van die draaipunt?",
          answer: "-3",
          altAnswers: ["−3"],
          topic: "Effek van parameters a en q"
        },
        {
          type: "input",
          text: "Vir y = −3(x+2)² + 7 lê die punt (0; y) op die grafiek. Gebruik die simmetrie-as om die x-waarde van die ander punt op die grafiek met dieselfde y-waarde te vind.",
          answer: "-4",
          altAnswers: ["−4"],
          topic: "Effek van parameters a en q"
        },
        { type: "mc", text: "Die grafieke van f(x) = −x² + 4 en g(x) = x + 2 word getoon.<div class=\"mf-fig\" data-fig='{\"t\":\"geo\",\"free\":true,\"w\":280,\"h\":230,\"view\":[-3,-2,3,5],\"pad\":24,\"axes\":{\"ticks\":1},\"pts\":{\"P\":[-2,0],\"Q\":[1,3]},\"nolab\":[\"P\",\"Q\"],\"dots\":[\"P\",\"Q\"],\"fn\":[{\"f\":\"-x*x+4\",\"lab\":[-2.6,-1.4,\"f\"]},{\"f\":\"x+2\",\"c\":\"hl\",\"lab\":[2.2,4.6,\"g\"]}]}'></div>Vir watter waardes van x is f(x) ≥ g(x)?", options: ["−2 ≤ x ≤ 1","x ≤ −2 of x ≥ 1","−1 ≤ x ≤ 2","x ≥ 1"], answer: 0, topic: "Effek van parameters a en q" },
        { type: "input", text: "Die parabool y = ax² + q het sy draaipunt by (0 ; 8) en sny die x-as by x = 2. Vind a.", answer: "-2", topic: "Effek van parameters a en q" }
      ]
    }
  ],
  workbook: {
    title: "Hoofstuk 6 Werkboek — Funksies",
    questions: [
      {
        number: 1,
        text: "Vir die parabool y = −2x² + 8x − 6:",
        parts: [
          { label: "a", text: "Skryf in draaipuntvorm y = a(x−p)² + q.", marks: 3 },
          { label: "b", text: "Gee die draaipunt en simmetrie-as.", marks: 2 },
          { label: "c", text: "Vind x- en y-afsnitte.", marks: 4 },
          { label: "d", text: "Gee die waardeversameling.", marks: 1 },
          { label: "e", text: "Skets die grafiek.", marks: 3 }
        ]
      },
      {
        number: 2,
        text: "Vir die hiperbool y = 4/(x−2) + 1:",
        parts: [
          { label: "a", text: "Gee die asimptote.", marks: 2 },
          { label: "b", text: "Vind die x- en y-afsnitte.", marks: 3 },
          { label: "c", text: "Skets die grafiek.", marks: 3 }
        ]
      },
      {
        number: 3,
        text: "Skets y = sin x en y = 2cos x op dieselfde stel asse vir x ∈ [0°; 360°]. Merk alle afsnitte en draaipunte.",
        parts: [
          { label: "a", text: "y = sin x", marks: 3 },
          { label: "b", text: "y = 2cos x", marks: 3 },
          { label: "c", text: "Gee die x-waardes waar sin x > 2cos x.", marks: 3 }
        ]
      },
      {
        number: 4,
        text: "Die grafiek van y = ab^x + q gaan deur (0, 5) en (1, 11) met asimptoot y = 3.",
        parts: [
          { label: "a", text: "Gebruik die asimptoot om q te bepaal.", marks: 1 },
          { label: "b", text: "Bepaal a en b.", marks: 4 }
        ]
      },
      {
        number: 5,
        text: "Die tabel hieronder gee waardes van 'n kwadratiese funksie y = f(x):<br><table style='border-collapse:collapse;font-family:monospace;font-size:12px;margin-top:6px;'><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>x</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>2</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>4</td></tr><tr><th style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>y</th><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>8</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>−1</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>0</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>3</td><td style='padding:4px 10px;border:1px solid rgba(255,255,255,0.15);'>8</td></tr></table>",
        parts: [
          { label: "a", text: "Gee die draaipunt van die funksie, direk uit die tabel gelees.", marks: 1 },
          { label: "b", text: "Gee die vergelyking van die simmetrie-as.", marks: 1 },
          { label: "c", text: "Gebruik die draaipunt en een ander punt uit die tabel om die vergelyking van f(x) te bepaal in die vorm y = a(x−p)² + q.", marks: 4 },
          { label: "d", text: "Gebruik die tabel om die gemiddelde gradiënt tussen x = −1 en x = 2 te bereken.", marks: 3 }
        ]
      },
      { number: 6, text: "<strong>Eksamenstyl-vraag</strong> — Gegee f(x) = −x² + 4, g(x) = 2/x + 1 en h(x) = 2ˣ − 8.", parts: [{ label: "a", text: "Skryf die koördinate van die draaipunt van f en die terrein van f neer.", marks: 2 }, { label: "b", text: "Bepaal die x-afsnitte van f.", marks: 2 }, { label: "c", text: "Skryf die vergelykings van die asimptote van g neer.", marks: 2 }, { label: "d", text: "Bepaal die x-afsnit van g.", marks: 2 }, { label: "e", text: "Vir watter waardes van x is f(x) ≥ 0?", marks: 2 }, { label: "f", text: "Skryf die y-afsnit en die vergelyking van die asimptoot van h neer.", marks: 2 }, { label: "g", text: "Beskryf hoe die grafiek van f verander as sy vergelyking y = −x² + 1 word.", marks: 1 }, { label: "h", text: "Toon dat die grafieke van f en g by (−2; 0) sny.", marks: 2 }] }
    ],
    answers: {
      1: {
        a: "y = −2(x−2)² + 2",
        b: "Draaipunt (2, 2); as x = 2",
        c: "y-afsnit: (0, −6); x-afsnitte: los −2x²+8x−6=0 op → x²−4x+3=0 → x=1 of x=3",
        d: "Waardeversameling: y ≤ 2",
        e: "Afwaarts-openende parabool deur (0,−6), (1,0), (2,2), (3,0), (4,−6)"
      },
      2: {
        a: "x=2 (vertikaal), y=1 (horisontaal)",
        b: "x-afsnit: 4/(x−2)=−1 → x=−2; y-afsnit: 4/(−2)+1=−1",
        c: "Twee takke: K1 relatief tot (2,1)"
      },
      3: {
        a: "sin x: nulpunte 0°,180°,360°; maks (90°,1); min (270°,−1)",
        b: "2cos x: nulpunte 90°,270°; maks (0°,2),(360°,2); min (180°,−2)",
        c: "Die grafieke sny waar tan x = 2: x ≈ 63,4° en x ≈ 243,4°. sin x > 2cos x vir 63,4° < x < 243,4°"
      },
      4: {
        a: "q = 3",
        b: "a+3=5 → a=2; 2b+3=11 → b=4; y=2·4^x+3"
      },
      5: {
        a: "Draaipunt (1, −1) — die kleinste y-waarde in die tabel, met ooreenstemmende y-waardes aan weerskante",
        b: "x = 1",
        c: "Gebruik draaipunt (1,−1) en punt (4,8): 8 = a(4−1)²−1 → 9=9a → a=1; y=(x−1)²−1",
        d: "Gemiddelde gradiënt = (f(2)−f(−1))/(2−(−1)) = (0−3)/3 = −1"
      },
      6: { a: "Draaipunt (0; 4); terrein y ≤ 4", b: "−x² + 4 = 0 → x² = 4 → x = −2 of x = 2", c: "x = 0 en y = 1", d: "2/x + 1 = 0 → 2/x = −1 → x = −2: (−2; 0)", e: "−2 ≤ x ≤ 2", f: "y-afsnit: 2⁰ − 8 = −7, dus (0; −7); asimptoot y = −8", g: "Dit skuif 3 eenhede af", h: "f(−2) = −4 + 4 = 0 en g(−2) = −1 + 1 = 0, dus gaan albei grafieke deur (−2; 0)" }
    }
  }
});
