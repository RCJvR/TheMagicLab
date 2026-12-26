TK.fill();
/* Explore 1: The Test Bench. You push a 10 ml syringe (2 cm²) all the way in with 20 N, so the pressure is 10 N/cm².
   The syringe in the jaws sits 60 mm from the pivots; the tips are 1,5, 2 or 3 times as far from the pivots. With air, half of it is lost to compression. */
(function(){
  const $ = id => document.getElementById(id), A = { 5: 1.3, 10: 2, 20: 3.2 }; let f = 'air', a = 10, r = 1.5, k = 0, timer = 0, tests = 0;
  const result = () => { const V = Math.min(f === 'air' ? 4 : 10, a), s = V / A[a]; return { stroke: s, gap: s * r * 10, force: 10 * A[a] / r }; };
  function draw(){
    const q = result(); $('jw-svg').innerHTML = '<rect width="400" height="250" rx="12" fill="#12151d"/>' + TK.jaws({ gap: k * q.stroke / 5, area: A[a] / 1.3, fluid: f, ratio: r }) + TK.text(384, 34, '+ ' + Math.round(q.gap * k) + ' mm', 24, '#facc15', 'end');
  }
  const idle = () => { clearInterval(timer); k = 0; draw(); $('jw-sum').innerHTML = T.jwSpec; $('jw-fb').className = 's-fb info'; $('jw-fb').textContent = T.jwStart; };
  const seg = (id, l, get, set) => { $(id).innerHTML = l.map(([v, n]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(get())}">${n}</button>`).join(''); segOn($(id), v => { set(v); idle(); }); };
  seg('jw-f', T.jwF, () => f, v => { f = v; }); seg('jw-a', T.jwA, () => a, v => { a = +v; }); seg('jw-r', T.jwR, () => r, v => { r = +v; });
  $('jw-go').addEventListener('click', () => {
    clearInterval(timer); k = 0; tests++; const q = result(), g = Math.round(q.gap), F = Math.round(q.force), okG = q.gap >= 80, okF = q.force >= 9.95;
    timer = setInterval(() => { k = Math.min(1, k + .05); draw(); if (k >= 1) clearInterval(timer); }, 40);
    $('jw-sum').innerHTML = T.jwRes(g, okG, F, okF); $('jw-fb').className = 's-fb ' + (okG && okF ? 'good' : 'bad');
    $('jw-fb').innerHTML = okG && okF ? T.jwOk(tests) : f === 'air' ? T.jwAir : !okG && !okF ? T.jwBoth : !okG ? T.jwGap : T.jwForce;
  });
  idle();
})();

/* Explore 2: Steps in Order */
TK.order('or-box', { steps: T.orS, ask: T.orAsk, not: T.orNot, end: T.orEnd }, T);
/* Explore 3: Fix the Fault */
G7.cases('fx-box', { cases: T.fxC, ask: T.fxAsk, end: T.fxEnd, tip: T.fxTip }, T);
