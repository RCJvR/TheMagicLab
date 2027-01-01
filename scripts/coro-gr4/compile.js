// compiles a shorthand bundle into scripts/coro-gr4/lessons/<slug>/ ; node compile.js src.txt [..]. Another grade: CORO_GRADE=5 node …
const fs=require('fs'),path=require('path');
const SET=process.env.LESSON_SET||`coro-gr${process.env.CORO_GRADE||4}`,HEAD=JSON.stringify(['/assets/explore/gr7-kit.js','/assets/explore/tech7-kit.js',...(/^tech/.test(SET)?['/assets/explore/tech89-kit.js']:['/coding-cauldron/vm.js','/coding-cauldron/blocks.js','/assets/explore/coro-kit.js'])]).replace(/,/g,', ');
const STD={en:"next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',",af:"next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.',"};
const B=s=>s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/__(.+?)__/g,'<em>$1</em>');
const IC='<i data-lucide="sparkles" style="width:16px;height:16px"></i>';
function lesson(t){const o=[];let mode='',n=0,ind='    ';const close=()=>{if(mode==='ul'||mode==='ol')o.push(ind+`</${mode}>`);if(mode==='tb')o.push(ind+'</table></div>');if(mode==='fg')o.push(ind+'</div>');mode=''};
 for(const raw of t.split('\n')){const l=raw.trim();if(!l){close();continue}let m;
  if(m=l.match(/^- (.+)/)){if(mode!=='ul'){close();o.push(ind+'<ul>');mode='ul'}o.push(ind+`  <li>${B(m[1])}</li>`);continue}
  if(m=l.match(/^\d+\. (.+)/)){if(mode!=='ol'){close();o.push(ind+'<ol>');mode='ol'}o.push(ind+`  <li>${B(m[1])}</li>`);continue}
  if(l[0]==='|'){const c=l.slice(1).replace(/\|\s*$/,'').split('|').map(x=>B(x.trim()));if(mode!=='tb'){close();o.push(ind+'<div class="table-wrap"><table class="compare-table">',ind+'  <tr>'+c.map(x=>`<th>${x}</th>`).join('')+'</tr>');mode='tb'}else o.push(ind+'  <tr>'+c.map(x=>`<td>${x}</td>`).join('')+'</tr>');continue}
  if(l[0]==='~'){const c=l.slice(1).split('|').map(x=>x.trim());if(mode!=='fg'){close();o.push(ind+'<div class="fact-grid">');mode='fg'}o.push(ind+`  <div class="fact"><div class="ic"><i data-lucide="${c[0]}"></i></div><div><b>${c[1]}</b><span>${B(c[2])}</span></div></div>`);continue}
  close();
  if(m=l.match(/^# (.+)/)){o.push((n?'\n':'')+`    <h2><span class="num">${++n}</span> ${m[1]}</h2>`);continue}
  if(m=l.match(/^## (.+)/)){o.push(ind+`<h3>${m[1]}</h3>`);continue}
  if(m=l.match(/^! (.+)/)){o.push(ind+`<p class="big-idea">${B(m[1])}</p>`);continue}
  if(m=l.match(/^=(\w+)$/)){o.push(ind+`<div class="stage wide" data-ml-no-theme data-fig="${m[1]}"></div>`);continue}
  if(m=l.match(/^\$ (.+)/)){o.push(ind+`<p class="formula">${B(m[1])}</p>`);continue}
  if(m=l.match(/^> ([\w-]+) (.+)/)){o.push(ind+`<button class="to-sim" onclick="goSim('${m[1]}')">${IC} ${m[2]}</button>`);continue}
  if(l==='[/]'){ind='    ';o.push(ind+'</div>');continue}
  if(m=l.match(/^\[(.+?)\] (.+)/)){o.push(ind+'<div class="try-box">');ind='      ';o.push(ind+`<span class="try-tag">${m[1]}</span>`,ind+`<h3>${m[2]}</h3>`);continue}
  o.push(ind+`<p>${B(l)}</p>`)}
 close();return o.join('\n')}
function workbook(t){return t.trim().split(/\n(?=\? )/).map(b=>{const i=b.indexOf('\n');return `    <div class="wb-q"><div class="wb-qnum">${b.slice(2,i).trim()}</div><div class="wb-qtext">${B(b.slice(i+1).trim().replace(/\n/g,' '))}</div></div>`}).join('\n')}
function explore(t){let n=0;const o=[];let lab=0;const endc=()=>{if(lab===2)o.push('        </div>','      </div>');lab=0};
 for(const raw of t.trim().split('\n')){const a=raw.trim().split(/\s+/);const c=a[0];
  if(c==='sim'){if(n)o.push('    </div>','');n++;o.push(`    <div class="sim c-${a[2]}" id="${a[1]}">`,`      <div class="sim-head"><span class="sim-tag" data-t="s${n}tag"></span><h2 data-t="s${n}title"></h2><p class="how" data-t="s${n}how"></p></div>`,`      <div class="ml-predict" data-t="s${n}predict"></div>`)}
  else if(c==='box')o.push(`      <div id="${a[1]}"></div>`)
  else if(c==='svg'){o.push('      <div class="lab">',`        <div class="stage" data-ml-no-theme><svg id="${a[1]}" viewBox="0 0 ${a[2]} ${a[3]}" role="img" data-ta="s${n}aria"></svg></div>`,'        <div class="controls">');lab=2}
  else if(c==='seg')o.push(a[2]?`          <div><div class="ctl-l" data-t="${a[2]}"></div><div class="seg" id="${a[1]}"></div></div>`:`          <div class="seg" id="${a[1]}"></div>`)
  else if(c==='range')o.push(`          <div><label class="ctl-l" for="${a[1]}" id="${a[1]}l"></label><input class="slider" id="${a[1]}" type="range" min="${a[2]}" max="${a[3]}" step="${a[4]}" value="${a[5]}"></div>`)
  else if(c==='row')o.push(`          <div class="row" id="${a[1]}">`+a.slice(2).map(x=>{const[i,k]=x.split(':');return `<button class="btn" type="button" id="${i}" data-t="${k}"></button>`}).join('')+'</div>')
  else if(c==='btn')o.push(`          <button class="btn" type="button" id="${a[1]}" data-t="${a[2]}"></button>`)
  else if(c==='sum'){if(a[2]!=='in')endc();o.push((lab?'          ':'      ')+`<div class="bubble" id="${a[1]}"></div>`)}
  else if(c==='fb'){endc();o.push(`      <div class="s-fb info" id="${a[1]}" aria-live="polite"></div>`)}
  else if(c==='list')  {endc();o.push(`      <ul class="tk-spec" id="${a[1]}"></ul>`)}
  else if(raw.trim())throw Error('explore '+raw)}
 endc();o.push('    </div>');return o.join('\n')}
for(const src of process.argv.slice(2)){const slug=path.basename(src,'.txt'),d=path.join(`scripts/${SET}/lessons`,slug);fs.mkdirSync(d,{recursive:true});
 fs.readFileSync(src,'utf8').replace(/\r/g,'').split(/^##### /m).slice(1).forEach(b=>{const i=b.indexOf('\n');let f=b.slice(0,i).trim(),t=b.slice(i+1).replace(/\s+$/,'');const lang=f.slice(0,2);
  if(f==='meta.json')t=t.replace(/^\{/,'{ "slug": "'+slug+'",').replace(/\}$/,`,\n  "head": ${HEAD}\n}`);
  if(/lesson$/.test(f)){t=lesson(t);f+='.html'}else if(/workbook$/.test(f)){t=workbook(t);f+='.html'}else if(f==='explore'){t=explore(t);f+='.html'}else if(/\.t$/.test(f)){t='{\n  '+STD[lang]+'\n'+t.replace(/,\s*$/,'')+'\n}';f+='.js'}else if(/\.quiz$/.test(f)){t='[\n'+t.replace(/,\s*$/,'')+'\n]';f+='.js'}
  if(/^af/.test(f))t=t.replace(/(^|[\s>(“"'`])'n(?=\s)/g,'$1’n');
  fs.writeFileSync(path.join(d,f),t+'\n')});console.log('ok',slug)}
