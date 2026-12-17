/* Arduino sketch -> async JavaScript, for Model Mage Circuits.
   ArduinoTranslate(source) returns code that expects the board's functions
   (pinMode, digitalWrite, ...) plus three helpers:
     __int(value, type)  stores a number the way an int, byte, long ... keeps it
     __div(a, b)         whole-number division, as between two ints
     __flt(x, places)    a decimal number as print() shows it: 73.00
     __tick()            a pause now and then, so a loop without a delay()
                         cannot freeze the page; always gives true          */
(function(root){
  'use strict';
  const TYPE = '(?:(?:const|static|volatile|unsigned|signed)\\s+)*(?:void|int|float|double|long|short|unsigned|byte|word|bool|boolean|char|String|u?int(?:8|16|32)_t)(?:\\s+(?:int|long|double))?';
  const ESC = { n:'\n', t:'\t', r:'\r', 0:'\0', '\\':'\\', "'":"'", '"':'"' };
  // functions that give a number with decimals
  const FLOAT_FNS = ['sqrt','pow','sin','cos','tan','float','double','parseFloat','toFloat','log','exp','atan2','__F'];
  // functions whose answer is a float only if something inside them is
  const SAME_FNS = new Set(['abs','min','max','constrain','__div']);

  function kindOf(type){
    const t = type.replace(/\b(const|static|volatile|signed)\b/g,'').replace(/\s+/g,' ').trim();
    if (/float|double/.test(t)) return 'float';
    if (/unsigned long|uint32/.test(t)) return 'ulong';
    if (/long|^int32/.test(t)) return 'long';
    if (/byte|uint8|unsigned char/.test(t)) return 'byte';
    if (/unsigned|word|uint16/.test(t)) return 'uint';
    if (/bool/.test(t)) return 'bool';
    if (/char|int8/.test(t)) return 'char';
    if (/String|void/.test(t)) return 'other';
    return 'int';
  }

  /* what each name in the sketch was declared as */
  function readTypes(src){
    const types = {};
    const note = (name, kind)=>{ if (!types[name] || kind==='float') types[name] = kind; };
    const re = new RegExp('\\b('+TYPE+')\\s+(?=[A-Za-z_])','g');
    let m;
    while ((m = re.exec(src))){
      const kind = kindOf(m[1]);
      // int a = 1, b, c[3];  stops at ; ) { or the end of a parameter
      let i = re.lastIndex, depth = 0, name = /^\w+/.exec(src.slice(i))[0];
      note(name, kind); i += name.length;
      if (/^\s*\(/.test(src.slice(i))) continue;              // a function
      for (; i<src.length; i++){
        const c = src[i];
        if ('([{'.includes(c)) depth++;
        else if (')]}'.includes(c)){ if (!depth--) break; }
        else if (c===';') break;
        else if (c===',' && !depth){
          const n = /^\s*(\w+)\s*(?=[=,;\[])/.exec(src.slice(i+1));
          if (!n || new RegExp('^'+TYPE+'$').test(n[1])) break;
          note(n[1], kind);
        }
      }
    }
    src.replace(/^[ \t]*#\s*define\s+(\w+)[ \t]+(.+)$/gm, (x,name,v)=>{ note(name, /\d\.\d*|\.\d/.test(v) ? 'float' : 'int'); return x; });
    return types;
  }

  const tokenise = src => src.match(/\s+|__S\d+__|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+|[A-Za-z_]\w*|<<=|>>=|\+\+|--|&&|\|\||=>|[=!<>]=|[-+*\/%&|^]=|<<|>>|[\s\S]/g) || [];
  const blank = t => /^\s+$/.test(t);
  const OPEN = { '(':')', '[':']', '{':'}' }, CLOSE = { ')':'(', ']':'[', '}':'{' };

  /* Division between two whole numbers drops the decimals: 7 / 2 is 3. */
  function wholeDivision(src, types){
    const T = tokenise(src);
    const prev = i => { i--; while (i>=0 && blank(T[i])) i--; return i; };
    const next = i => { i++; while (i<T.length && blank(T[i])) i++; return i; };
    const back = i => { const c = T[i], o = CLOSE[c]; let d = 0; for (; i>=0; i--){ if (T[i]===c) d++; else if (T[i]===o && !--d) return i; } return 0; };
    const fwd = i => { const o = T[i], c = OPEN[o]; let d = 0; for (; i<T.length; i++){ if (T[i]===o) d++; else if (T[i]===c && !--d) return i; } return T.length-1; };
    const word = t => t!==undefined && /^[\w.]/.test(t) && !/^(return|await|else|case|__F)$/.test(t);
    // first token of the value that ends at i
    const startOf = i => {
      for (;;){
        if (CLOSE[T[i]]){ i = back(i); const p = prev(i); if (p>=0 && (word(T[p]) || T[p]===']' ) && T[i]!=='{'){ i = p; continue; } }
        const p = prev(i);
        if (p>=0 && T[p]==='.'){ i = prev(p); continue; }
        if (p>=0 && (T[p]==='await' || T[p]==='__F')) return p;
        if (p>=0 && T[p]==='~' && T[prev(p)]==='~') return prev(p);
        return i;
      }
    };
    const endOf = i => {
      while (i<T.length && /^(?:[-+!~]|await|__F)$/.test(T[i])) i = next(i);
      if (OPEN[T[i]]) i = fwd(i);
      for (;;){
        const n = next(i);
        if (n<T.length && (T[n]==='(' || T[n]==='[')) i = fwd(n);
        else if (n<T.length && T[n]==='.') i = next(n);
        else return i;
      }
    };
    const isFloat = (a, b) => {
      for (let i=a; i<=b; i++){
        const t = T[i];
        if (/^\d*\.\d*$|^\d.*[eE]/.test(t) && /\d/.test(t) || types[t]==='float' || FLOAT_FNS.includes(t)) return true;
        // a call gives its own type, whatever goes into it; so does an index
        if (/^[A-Za-z_]/.test(t) && T[next(i)]==='(' && !SAME_FNS.has(t) && t!=='await' && t!=='__F') i = fwd(next(i));
        else if (t==='[') i = fwd(i);
      }
      return false;
    };
    for (let i=0; i<T.length; i++){
      if (T[i]!=='/') continue;
      let a = startOf(prev(i));
      for (;;){ const p = prev(a); if (p>=0 && /^[*\/%]$/.test(T[p])) a = startOf(prev(p)); else break; }
      const r = next(i), b = endOf(r), l = prev(i);
      if (isFloat(a, l) || isFloat(r, b)) continue;
      const left = T.slice(a, l+1).join(''), right = T.slice(r, b+1).join('');
      T.splice(a, b-a+1, ...tokenise(`__div(${left}, ${right})`));
      i = a-1;                       // what is inside was done already: skip to its end
      i = fwd(next(a));
    }
    // print() shows a decimal number with two places, or as many as asked for
    for (let i=0; i<T.length; i++){
      if (!/^print(?:ln)?$/.test(T[i]) || T[next(i)]!=='(') continue;
      const o = next(i), c = fwd(o);
      let e = o+1; while (e<c && T[e]!==',') e = OPEN[T[e]] ? fwd(e)+1 : e+1;
      if (!isFloat(o+1, e-1)) continue;
      T[o] = '(__flt('; T[c] = '))';
    }
    return T.join('');
  }

  /* A value put into an int loses its decimals, and wraps past 32 767. */
  function storeWhole(src, types){
    const T = tokenise(src);
    let out = '';
    for (let i=0; i<T.length; i++){
      const t = T[i], kind = types[t];
      out += t;
      if (!kind || kind==='float' || kind==='other') continue;
      let p = i-1; while (p>=0 && blank(T[p])) p--;
      if (T[p]==='.') continue;
      let j = i+1; while (j<T.length && blank(T[j])) j++;
      const op = T[j];
      if (op!=='=' && !/^(?:[-+*\/%&|^]|<<|>>)=$/.test(op||'')) continue;
      let k = j+1, depth = 0;
      for (; k<T.length; k++){
        if (OPEN[T[k]]) depth++;
        else if (CLOSE[T[k]]){ if (!depth--) break; }
        else if (!depth && (T[k]===';' || T[k]===',')) break;
      }
      const rhs = T.slice(j+1, k).join('').trim();
      if (/^\[|^new Array|^$/.test(rhs)) continue;
      const inner = storeWhole(rhs, types);
      out += ` = __int(${op==='=' ? inner : `${t} ${op.slice(0,-1)} (${inner})`}, '${kind}')`;
      i = k-1;
    }
    return out;
  }

  /* while and for keep asking __tick(), in their condition */
  function tickLoops(src){
    const re = /\b(while|for)\s*\(/g; let out = '', at = 0, m;
    while ((m = re.exec(src))){
      let i = re.lastIndex, d = 1, semis = [];
      for (; i<src.length; i++){
        if (src[i]==='(') d++;
        else if (src[i]===')'){ if (!--d) break; }
        else if (src[i]===';' && d===1) semis.push(i);
      }
      const a = m[1]==='while' ? re.lastIndex : semis[0]+1, b = m[1]==='while' ? i : semis[1];
      if (m[1]==='for' && semis.length!==2) continue;         // for (x : list)
      const cond = src.slice(a, b).trim() || 'true';
      out += src.slice(at, a) + ` (await __tick()) && (${cond})`;
      at = b; re.lastIndex = b;
    }
    return out + src.slice(at);
  }

  function ArduinoTranslate(src){
    // Text in quotes is set aside first, so a printed "HIGH" or "int" is not
    // rewritten as code; comments go at the same time.
    const strings = [];
    src = src.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])'/g, (m, at, all)=>{
      if (m[0]==='/') return ' ';
      if (m[0]==="'"){
        // 'A' is the number 65, except when it is printed
        const ch = m[1]==='\\' ? (ESC[m[2]]||m[2]) : m[1];
        if (!/print(?:ln)?\s*\(\s*$/.test(all.slice(0, at))) return String(ch.charCodeAt(0));
        m = JSON.stringify(ch);
      }
      strings.push(m); return `__S${strings.length-1}__`;
    });
    src = src.replace(/\b(0x[\da-fA-F]+|0b[01]+|\d+)(?:[uU][lL]?|[lL][uU]?)\b/g, '$1')
             .replace(/\b(0x[\da-fA-F]+|0b[01]+)\b/g, m=>String(Number(m)))
             .replace(/(\d\.\d*|\.\d+)[fF]\b/g, '$1');
    const types = readTypes(src);
    Object.keys(types).filter(n=>types[n]==='char').forEach(n=>{
      src = src.replace(new RegExp('(print(?:ln)?\\s*\\(\\s*)'+n+'(\\s*\\))','g'), `$1__chr(${n})$2`);
    });
    src = src.replace(/(print(?:ln)?\s*\(\s*)(?:\(\s*char\s*\)\s*(\w+)|char\s*\(\s*(\w+)\s*\))(\s*\))/g, (m,a,x,y,b)=>`${a}__chr(${x||y})${b}`);
    const fns = [];
    src = src
      .replace(/^[ \t]*#\s*define\s+(\w+)[ \t]+(.+)$/gm, 'let $1=$2;')
      .replace(/^[ \t]*#.*$/gm, '')
      // functions: setup(), loop() and any the student writes
      .replace(new RegExp('\\b'+TYPE+'\\s+(\\w+)\\s*\\(([^()]*)\\)\\s*\\{','g'), (m,name,params)=>{
        fns.push(name);
        const names = params.split(',').map(p=>(/(\w+)\s*(?:\[\s*\])?\s*$/.exec(p)||[])[1]).filter(n=>n && n!=='void');
        return `async function ${name}(${names.join(',')}){`;
      })
      .replace(new RegExp('\\b'+TYPE+'\\s+\\w+\\s*\\([^()]*\\)\\s*;','g'), m=>/^\s*\w[\w\s]*\([^()\d]*\)\s*;$/.test(m) ? '' : m)   // prototypes
      .replace(/\bServo\s+(\w+(?:\s*,\s*\w+)*)\s*;/g, (m,names)=>'let '+names.split(',').map(n=>n.trim()+'=new Servo()').join(',')+';')
      .replace(/\b(LiquidCrystal(?:_I2C)?)\s+(\w+)\s*\(/g, 'let $2=new $1(')
      .replace(/\(\s*(?:float|double)\s*\)/g, ' __F ')           // a unary + that marks a float
      .replace(new RegExp('\\(\\s*'+TYPE+'\\s*\\)(?=\\s*[\\w(.-])','g'), '~~')
      .replace(new RegExp('\\b'+TYPE+'\\s+(?=[A-Za-z_])','g'), 'let ')
      .replace(/\blet\s+(\w+)\s*\[[^\]]*\]\s*=\s*\{([^{}]*)\}/g, 'let $1=[$2]')
      .replace(/\blet\s+(\w+)\s*\[([^\]]+)\]\s*;/g, 'let $1=new Array($2).fill(0);')
      .replace(/\blet\s+([^;()]*);/g, (m,list)=>'let '+list.replace(/(^|,)(\s*\w+)\s*(?=,|$)/g, (x,c,n,at)=>{
        // only between declarations, not between the numbers of a list
        const before = list.slice(0, at), open = (before.match(/[\[{]/g)||[]).length - (before.match(/[\]}]/g)||[]).length;
        return open || /^\s*\d/.test(n) ? x : c+n+'=0';
      })+';')
      .replace(/\bHIGH\b/g,'1').replace(/\bLOW\b/g,'0')
      .replace(/\bOUTPUT\b/g,"'OUTPUT'").replace(/\bINPUT_PULLUP\b/g,"'INPUT_PULLUP'").replace(/\bINPUT\b/g,"'INPUT'");
    src = storeWhole(wholeDivision(src, types).replace(/\b__F\b/g, '+'), types);
    src = tickLoops(src);
    // delay() really waits, and so do the functions a student writes: without
    // "await" the rest of loop() would run on at once.
    ['delay','delayMicroseconds','pulseIn', ...fns].forEach(f=>{
      src = src.replace(new RegExp('(?<!await\\s)(?<!function\\s)(?<![.\\w])'+f+'\\s*\\(','g'), 'await '+f+'(');
    });
    return src.replace(/__S(\d+)__/g, (m,i)=>strings[i]);
  }

  ArduinoTranslate.store = (v, kind)=>{
    if (typeof v==='boolean') v = v ? 1 : 0;
    if (typeof v!=='number') return v;
    if (kind==='bool') return v ? 1 : 0;
    v = Math.trunc(v)||0;
    switch (kind){
      case 'int': return (v<<16)>>16;
      case 'uint': return v&65535;
      case 'byte': return v&255;
      case 'char': return (v<<24)>>24;
      case 'ulong': return v>>>0;
      default: return v|0;
    }
  };
  ArduinoTranslate.div = (a, b)=> b ? Math.trunc(a/b) : 0;

  if (typeof module!=='undefined' && module.exports) module.exports = ArduinoTranslate;
  else root.ArduinoTranslate = ArduinoTranslate;
})(this);
