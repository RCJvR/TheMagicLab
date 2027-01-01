// EN/AF parity and structure of the Coding & Robotics lessons. Another grade: CORO_GRADE=5 node … ; Technology: LESSON_SET=tech-gr8 node …
const fs=require('fs'),p=require('path'),D=`scripts/${process.env.LESSON_SET||'coro-gr'+(process.env.CORO_GRADE||4)}/lessons`;let bad=0;const say=(...a)=>{bad++;console.log(...a)};
const T=f=>eval('('+fs.readFileSync(f,'utf8')+')');
const cmp=(a,b,path)=>{ if(typeof a!==typeof b||Array.isArray(a)!==Array.isArray(b))return say(path,'type'); if(a&&typeof a==='object'){const A=Object.keys(a),B=Object.keys(b);if(A.join()!==B.join())return say(path,'keys',A.filter(x=>!B.includes(x)),B.filter(x=>!A.includes(x)));A.forEach(k=>cmp(a[k],b[k],path+'.'+k));} else if(typeof a==='function'&&a.length!==b.length)say(path,'args'); else if(typeof a==='number'&&a!==b)say(path,a,b)};
for(const s of fs.readdirSync(D)){const g=f=>p.join(D,s,f),r=f=>fs.readFileSync(g(f),'utf8');
 cmp(T(g('en.t.js')),T(g('af.t.js')),s);const q=['en','af'].map(l=>T(g(l+'.quiz.js')));
 q[0].forEach((x,i)=>{const y=q[1][i];if(x.ans!==y.ans||x.opts.length!==y.opts.length||new Set(x.opts).size<4||new Set(y.opts).size<4)say(s,'quiz',i)});console.log(s,'answers',q[0].map(x=>x.ans).join(''));
 const tags=h=>(h.match(/<\/?[a-z0-9]+|data-fig="\w+"|goSim\('[\w-]+'\)|&#?\w+;/g)||[]).join(' ');for(const f of ['lesson.html','workbook.html']){const a=tags(r('en.'+f)).replace(/<\/?em/g,''),b=tags(r('af.'+f)).replace(/<\/?em/g,'');if(a!==b)say(s,f,'tags differ')}
 const nums=h=>(h.replace(/<[^>]+>/g,' ').match(/\(\d+( (marks|punte))?\)/g)||[]).map(x=>x.replace(/\D/g,'')).join();if(nums(r('en.workbook.html'))!==nums(r('af.workbook.html')))say(s,'marks');
 // marks inside a question add up
 r('en.workbook.html').split('wb-qnum').slice(1).forEach(x=>{const m=+(x.match(/\((\d+) marks/)||[])[1],k=[...x.matchAll(/\((\d+)\)/g)].reduce((a,c)=>a+ +c[1],0);if(m&&k&&m!==k)say(s,'marks add up',m,k)});
 for(const f of fs.readdirSync(p.join(D,s)))if(/^af/.test(f)&&/(^|[\s>(“"])'n\b(?!')/.test(r(f)))say(s,f,"straight 'n");
 for(const f of fs.readdirSync(p.join(D,s)))if(/CAPS|KABV/.test(r(f)))say(s,f,'CAPS');
 const used=[...r('explore.html').matchAll(/data-ta?="(\w+)"/g)].map(m=>m[1]).concat([...r('sims.js').matchAll(/\bT\.(\w+)/g)].map(m=>m[1])),t=T(g('en.t.js'));used.forEach(k=>{if(!(k in t))say(s,'missing T.'+k)});Object.keys(t).forEach(k=>{if(!used.includes(k)&&!/^(ed|cd|wr|sh|pp|vf)/.test(k)&&!['intro','next','again','right','notQuite'].includes(k))say(s,'unused',k)});}
console.log(bad?bad+' problems':'all fine');
