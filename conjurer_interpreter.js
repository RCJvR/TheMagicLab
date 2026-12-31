// ═══════════════════════════════════════════════════════════════════════════
// Code Conjurer — Java Interpreter (IEB/CAPS Gr 10-12 subset)
// Recursive-descent parser → AST → tree-walking interpreter
// Checked against real Java: node scripts/check-java.js
// ═══════════════════════════════════════════════════════════════════════════
(function (root) {
'use strict';

// ─── TOKENISER ───────────────────────────────────────────────────────────────
const TT = {
  NUM:'NUM', STR:'STR', CHAR:'CHAR', BOOL:'BOOL', NULL:'NULL', IDENT:'IDENT',
  PLUS:'+', MINUS:'-', STAR:'*', SLASH:'/', PERCENT:'%',
  EQ:'=', PLUSEQ:'+=', MINUSEQ:'-=', STAREQ:'*=', SLASHEQ:'/=', PERCENTEQ:'%=',
  EQEQ:'==', NEQ:'!=', LT:'<', GT:'>', LTE:'<=', GTE:'>=',
  AND:'&&', OR:'||', NOT:'!',
  PLUSPLUS:'++', MINUSMINUS:'--',
  LPAREN:'(', RPAREN:')', LBRACE:'{', RBRACE:'}', LBRACKET:'[', RBRACKET:']',
  SEMI:';', COMMA:',', DOT:'.', COLON:':', QUESTION:'?', PIPE:'|', ARROW:'->', REF:'::',
  KW:'KW', EOF:'EOF'
};

const KEYWORDS = new Set([
  'int','double','long','float','boolean','char','String','void',
  'if','else','for','while','do','switch','case','break','continue','return','default',
  'new','this','null','true','false',
  'class','public','private','protected','static','final',
  'try','catch','finally','throw','throws',
  'import','package','instanceof',
  'abstract','interface','extends','implements','super'
]);

function tokenise(src) {
  // Normalise common Unicode math operators to ASCII equivalents
  // These can appear when code is copied from lesson explanations or docs
  src = src
    .replace(/≤/g, '<=')   // ≤ → <=
    .replace(/≥/g, '>=')   // ≥ → >=
    .replace(/≠/g, '!=')   // ≠ → !=
    .replace(/−/g, '-')    // − → -
    .replace(/×/g, '*')    // × → *
    .replace(/÷/g, '/')    // ÷ → /
    .replace(/–/g, '-')    // – → -
    .replace(/—/g, '-');   // — → -
  const tokens = [];
  let i = 0, line = 1;
  while (i < src.length) {
    // whitespace
    if (/\s/.test(src[i])) { if (src[i] === '\n') line++; i++; continue; }
    // block comment
    if (src[i] === '/' && src[i+1] === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i+1] === '/')) {
        if (src[i] === '\n') line++;
        i++;
      }
      i += 2; continue;
    }
    // line comment
    if (src[i] === '/' && src[i+1] === '/') {
      while (i < src.length && src[i] !== '\n') i++;
      continue;
    }
    // string literal
    if (src[i] === '"') {
      let s = ''; i++;
      while (i < src.length && src[i] !== '"') {
        if (src[i] === '\\') { i++;
          const esc = {n:'\n',t:'\t',r:'\r','"':'"','\\':'\\','0':'\0'};
          s += esc[src[i]] || src[i];
        } else s += src[i];
        i++;
      }
      i++; tokens.push({ type: TT.STR, val: s, line }); continue;
    }
    // char literal
    if (src[i] === "'") {
      i++;
      let c = src[i]; i++;
      if (c === '\\') { const esc = {n:'\n',t:'\t',r:'\r',"'":'\'','"':'"','\\':'\\','0':'\0'}; c = esc[src[i]] || src[i]; i++; }
      i++; // closing '
      tokens.push({ type: TT.CHAR, val: new Chr(c.charCodeAt(0)), line }); continue;
    }
    // number
    if (/\d/.test(src[i]) || (src[i] === '.' && /\d/.test(src[i+1]))) {
      const m = /^(0[xX][\da-fA-F_]+|[\d_]*\.?[\d_]*(?:[eE][+-]?\d+)?)([lLfFdD]?)/.exec(src.slice(i, i + 60)), n = m[1].replace(/_/g, '');
      i += m[0].length;
      const hex = /^0x/i.test(n), dbl = !hex && (/[.eE]/.test(n) || /[fFdD]/.test(m[2]));
      if (!dbl && !m[2] && +n > 2147483648) throw { message: `integer number too large: ${n}`, line };
      tokens.push({ type: TT.NUM, val: dbl ? new Dbl(parseFloat(n), /[fF]/.test(m[2])) : m[2] ? BigInt(n) : Number(n), line }); continue;
    }
    // annotation such as @Override: read past it
    if (src[i] === '@') { const m = /^@[\w.]+(\s*\([^)]*\))?/.exec(src.slice(i)); if (m) { i += m[0].length; continue; } }
    // identifier / keyword
    if (/[A-Za-z_$]/.test(src[i])) {
      let id = '';
      while (i < src.length && /[\w$]/.test(src[i])) id += src[i++];
      const type = KEYWORDS.has(id) ? TT.KW : TT.IDENT;
      let val = id;
      if (id === 'true') { tokens.push({ type: TT.BOOL, val: true, line }); continue; }
      if (id === 'false') { tokens.push({ type: TT.BOOL, val: false, line }); continue; }
      if (id === 'null') { tokens.push({ type: TT.NULL, val: null, line }); continue; }
      tokens.push({ type, val: id, line }); continue;
    }
    // two/three char operators
    const two = src.slice(i, i+2);
    const twoCharOps = {'++':TT.PLUSPLUS,'--':TT.MINUSMINUS,'+=':TT.PLUSEQ,'-=':TT.MINUSEQ,
      '*=':TT.STAREQ,'/=':TT.SLASHEQ,'%=':TT.PERCENTEQ,'==':TT.EQEQ,'!=':TT.NEQ,
      '<=':TT.LTE,'>=':TT.GTE,'&&':TT.AND,'||':TT.OR,'->':TT.ARROW,'::':TT.REF};
    if (twoCharOps[two]) { tokens.push({ type: twoCharOps[two], val: two, line }); i += 2; continue; }
    // single char
    const oneCharOps = {'+':TT.PLUS,'-':TT.MINUS,'*':TT.STAR,'/':TT.SLASH,'%':TT.PERCENT,
      '=':TT.EQ,'<':TT.LT,'>':TT.GT,'!':TT.NOT,'(':TT.LPAREN,')':TT.RPAREN,
      '{':TT.LBRACE,'}':TT.RBRACE,'[':TT.LBRACKET,']':TT.RBRACKET,
      ';':TT.SEMI,',':TT.COMMA,'.':TT.DOT,':':TT.COLON,'?':TT.QUESTION,'|':TT.PIPE};
    if (oneCharOps[src[i]]) { tokens.push({ type: oneCharOps[src[i]], val: src[i], line }); i++; continue; }
    throw { message: `Unknown character '${src[i]}'`, line };
  }
  tokens.push({ type: TT.EOF, val: 'the end of the program', line });
  return tokens;
}

// ─── PARSER ──────────────────────────────────────────────────────────────────
function parse(tokens) {
  let pos = 0;
  const peek   = (off=0) => tokens[pos + off];
  const check  = (t, v) => peek().type === t && (v === undefined || peek().val === v);
  const at     = (t, v) => { const ok = check(t,v); if (ok) pos++; return ok; };
  const expect = (t, v) => {
    if (!check(t,v)) throw { message: `Expected ${v||t} but got '${peek().val}'`, line: peek().line };
    return tokens[pos++];
  };

  // the type variables that may be used here: class Box<T>, static <T> void show(T x). Inside a type they are written as 'T
  const tvars = [], isTvar = n => tvars.some(l => l.includes(n));
  function parseTypeParams(names) {
    const out = [];
    expect(TT.LT);
    do { const name = expect(TT.IDENT).val; names.push(name); out.push({ name, bound: at(TT.KW, 'extends') ? parseType() : null }); } while (at(TT.COMMA));
    expect(TT.GT);
    return out;
  }

  // type names
  const isType = () => {
    const v = peek().val;
    return (peek().type === TT.KW && ['int','double','long','float','boolean','char','void','String'].includes(v))
        || (peek().type === TT.IDENT);
  };
  const isEntry = () => check(TT.IDENT, 'Map') && peek(1).type === TT.DOT && peek(2).val === 'Entry';
  // look-ahead: the place after <...> that starts at off (off itself when there is none), or -1 when it is not a type
  const generics = off => {
    if (peek(off).type !== TT.LT) return off;
    for (let j = off, deep = 0; ; j++) {
      const k = peek(j);
      if (k.type === TT.LT) deep++;
      else if (k.type === TT.GT) { if (!--deep) return j + 1; }
      else if (![TT.IDENT, TT.COMMA, TT.DOT, TT.LBRACKET, TT.RBRACKET, TT.QUESTION].includes(k.type) && !(k.type === TT.KW && ['int','double','long','float','boolean','char','String','extends','super'].includes(k.val))) return -1;
    }
  };
  // look-ahead: is this a var declaration?
  const isVarDecl = () => {
    if (!isType()) return false;
    let j = 1;
    if (peek().type === TT.IDENT) { if (isEntry()) j = 3; if ((j = generics(j)) < 0) return false; }
    // skip array brackets []
    while (peek(j).type === TT.LBRACKET && peek(j+1).type === TT.RBRACKET) j += 2;
    return peek(j).type === TT.IDENT;
  };

  function parseType() {
    if (!isType()) throw { message: `Expected a type but got '${peek().val}'`, line: peek().line };
    const line = peek().line, entry = isEntry();
    let base = tokens[pos++].val, arr = 0;
    if (entry) { pos += 2; base = 'Map.Entry'; }
    if (isTvar(base)) base = "'" + base;
    if (check(TT.LT)) base += parseTypeArgs(line);
    while (check(TT.LBRACKET) && peek(1).type === TT.RBRACKET) { pos += 2; arr++; }
    return arr ? { base, arr } : base;
  }

  // <String, Integer> as text; <> stays <>
  function parseTypeArgs(line) {
    const out = [];
    expect(TT.LT);
    if (!check(TT.GT)) do {
      if (at(TT.QUESTION)) { if (at(TT.KW, 'extends') || at(TT.KW, 'super')) parseType(); out.push('?'); continue; }
      const t = parseType();
      if (['int','double','long','float','boolean','char'].includes(t)) throw { message: `unexpected type: a class such as ${Object.keys(BOXES).find(k => BOXES[k] === t)} is needed between < and >, not ${t}`, line };
      out.push(typeof t === 'object' ? t.base + '[]'.repeat(t.arr) : t);
    } while (at(TT.COMMA));
    expect(TT.GT);
    return `<${out.join(',')}>`;
  }

  // ── Statements ──────────────────────────────────────────────────────────
  function parseBlock() {
    expect(TT.LBRACE);
    const stmts = [];
    while (!check(TT.RBRACE) && !check(TT.EOF)) stmts.push(parseStatement());
    expect(TT.RBRACE);
    return { kind: 'Block', stmts };
  }

  function parseStatement() {
    const t = peek();
    // labelled / case / default handled in switch
    if (t.type === TT.LBRACE) return parseBlock();
    if (at(TT.SEMI)) return { kind: 'Block', stmts: [] };
    if (check(TT.KW, 'final')) { pos++; return { ...parseVarDecl(), final: true }; }
    if (t.type === TT.KW) {
      if (t.val === 'if')       return parseIf();
      if (t.val === 'for')      return parseFor();
      if (t.val === 'while')    return parseWhile();
      if (t.val === 'do')       return parseDo();
      if (t.val === 'return')   return parseReturn();
      if (t.val === 'break')    { pos++; expect(TT.SEMI); return { kind: 'Break' }; }
      if (t.val === 'continue') { pos++; expect(TT.SEMI); return { kind: 'Continue' }; }
      if (t.val === 'switch')   return parseSwitch();
      if (t.val === 'try')      return parseTry();
      if (t.val === 'throw')    return parseThrow();
    }
    // variable declaration
    if (isVarDecl()) return parseVarDecl();
    // expression statement
    const expr = parseExpr();
    expect(TT.SEMI);
    return { kind: 'ExprStmt', expr };
  }

  function parseIf() {
    expect(TT.KW, 'if'); expect(TT.LPAREN);
    const cond = parseExpr();
    expect(TT.RPAREN);
    const then = parseStatement();
    let els = null;
    if (at(TT.KW, 'else')) els = parseStatement();
    return { kind: 'If', cond, then, els };
  }

  function parseFor() {
    expect(TT.KW, 'for'); expect(TT.LPAREN);
    // enhanced for: for(Type var : array)
    if (check(TT.KW, 'final')) pos++;
    if (isVarDecl()) {
      const saved = pos, type = parseType(), name = expect(TT.IDENT).val;
      if (at(TT.COLON)) {
        const iter = parseExpr();
        expect(TT.RPAREN);
        return { kind: 'ForEach', type, name, iter, body: parseStatement() };
      }
      pos = saved;
    }

    // standard for
    let init = null;
    if (!check(TT.SEMI)) {
      if (isVarDecl()) { init = parseVarDecl(true); expect(TT.SEMI); }
      else { init = { kind: 'ExprStmt', expr: parseExpr() }; expect(TT.SEMI); }
    } else expect(TT.SEMI);
    const cond = check(TT.SEMI) ? null : parseExpr();
    expect(TT.SEMI);
    const update = [];
    if (!check(TT.RPAREN)) do update.push(parseExpr()); while (at(TT.COMMA));
    expect(TT.RPAREN);
    const body = parseStatement();
    return { kind: 'For', init, cond, update, body };
  }

  function parseWhile() {
    expect(TT.KW, 'while'); expect(TT.LPAREN);
    const cond = parseExpr(); expect(TT.RPAREN);
    const body = parseStatement();
    return { kind: 'While', cond, body };
  }

  function parseDo() {
    expect(TT.KW, 'do');
    const body = parseStatement();
    expect(TT.KW, 'while'); expect(TT.LPAREN);
    const cond = parseExpr(); expect(TT.RPAREN); expect(TT.SEMI);
    return { kind: 'DoWhile', cond, body };
  }

  function parseReturn() {
    expect(TT.KW, 'return');
    const val = check(TT.SEMI) ? null : parseExpr();
    expect(TT.SEMI);
    return { kind: 'Return', val };
  }

  function parseSwitch() {
    expect(TT.KW, 'switch'); expect(TT.LPAREN);
    const expr = parseExpr(); expect(TT.RPAREN); expect(TT.LBRACE);
    const cases = [];
    while (!check(TT.RBRACE)) {
      if (at(TT.KW, 'case')) {
        const val = parseExpr(); expect(TT.COLON);
        const stmts = [];
        while (!check(TT.KW, 'case') && !check(TT.KW, 'default') && !check(TT.RBRACE) && !check(TT.EOF))
          stmts.push(parseStatement());
        cases.push({ val, stmts });
      } else if (at(TT.KW, 'default')) {
        expect(TT.COLON);
        const stmts = [];
        while (!check(TT.KW, 'case') && !check(TT.RBRACE) && !check(TT.EOF))
          stmts.push(parseStatement());
        cases.push({ val: null, stmts, isDefault: true });
      } else break;
    }
    expect(TT.RBRACE);
    return { kind: 'Switch', expr, cases };
  }

  function parseTry() {
    expect(TT.KW, 'try');
    const line = peek().line, resources = [];
    if (at(TT.LPAREN)) {                                    // try (Scanner in = new Scanner(new File("x.txt"))) { ... }
      do {
        if (check(TT.RPAREN)) break;
        if (check(TT.KW, 'final')) pos++;
        if (isVarDecl()) { const type = parseType(), name = expect(TT.IDENT).val; expect(TT.EQ); resources.push({ type, name, init: parseExpr() }); }
        else resources.push({ init: parseExpr() });
      } while (at(TT.SEMI));
      expect(TT.RPAREN);
    }
    const body = parseBlock();
    const catches = [];
    while (check(TT.KW, 'catch')) {
      pos++;
      expect(TT.LPAREN);
      const exTypes = [];
      do { if (check(TT.KW, 'final')) pos++; exTypes.push(tokens[pos++].val); } while (at(TT.PIPE));
      const exName = expect(TT.IDENT).val;
      expect(TT.RPAREN);
      const catchBody = parseBlock();
      catches.push({ exTypes, exName, body: catchBody });
    }
    let fin = null;
    if (at(TT.KW, 'finally')) fin = parseBlock();
    if (!catches.length && !fin && !resources.length) throw { message: "'try' without 'catch', 'finally' or resource declarations", line };
    return { kind: 'Try', body, catches, fin, resources };
  }

  function parseThrow() {
    expect(TT.KW, 'throw');
    const expr = parseExpr(); expect(TT.SEMI);
    return { kind: 'Throw', expr };
  }

  // {1, 2, 3} or {{1, 2}, {3, 4}}, for an array of this type
  function parseArrayInit(type) {
    expect(TT.LBRACE);
    const items = [];
    while (!check(TT.RBRACE)) { items.push(parseInit(elemType(type))); if (!at(TT.COMMA)) break; }
    expect(TT.RBRACE);
    return { kind: 'ArrayInit', type, items };
  }
  function parseInit(type) { return check(TT.LBRACE) ? parseArrayInit(type) : parseExpr(); }

  // the names after a type: a = 1, b, c[] = {1, 2}
  function parseDeclarators(type) {
    const decls = [];
    do {
      const nameTok = expect(TT.IDENT);
      let t = type;
      while (check(TT.LBRACKET) && peek(1).type === TT.RBRACKET) { pos += 2; t = arrayOf(t); }
      decls.push({ name: nameTok.val, type: t, line: nameTok.line, init: at(TT.EQ) ? parseInit(t) : null });
    } while (at(TT.COMMA));
    return decls;
  }

  function parseVarDecl(noSemi=false) {
    const type = parseType(), decls = parseDeclarators(type);
    if (!noSemi) expect(TT.SEMI);
    return { kind: 'VarDecl', type, decls };
  }

  // ── Expressions (precedence climbing) ────────────────────────────────────
  function parseExpr() { return parseAssign(); }
  function parseAssign() {
    const e = parseTernary(), line = peek().line;
    const ops = [TT.EQ, TT.PLUSEQ, TT.MINUSEQ, TT.STAREQ, TT.SLASHEQ, TT.PERCENTEQ];
    if (ops.includes(peek().type)) { const op = tokens[pos++].type; const r = parseAssign(); return { kind: 'Assign', op, left: e, right: r, line }; }
    return e;
  }
  function parseTernary() {
    const e = parseOr();
    if (at(TT.QUESTION)) {
      const then = parseExpr(); expect(TT.COLON); const els = parseTernary();
      return { kind: 'Ternary', cond: e, then, els };
    }
    return e;
  }
  function parseOr()  { let e = parseAnd(); while (at(TT.OR))  e = { kind:'BinOp', op:'||', left:e, right:parseAnd()  }; return e; }
  function parseAnd() { let e = parseEq();  while (at(TT.AND)) e = { kind:'BinOp', op:'&&', left:e, right:parseEq()  }; return e; }
  function parseEq()  {
    let e = parseRel();
    while (check(TT.EQEQ) || check(TT.NEQ)) { const op = tokens[pos++].type; e = { kind:'BinOp', op, left:e, right:parseRel() }; }
    return e;
  }
  function parseRel() {
    let e = parseAdd();
    if (at(TT.KW, 'instanceof')) return { kind:'InstanceOf', expr:e, type:parseType() };
    while ([TT.LT,TT.GT,TT.LTE,TT.GTE].includes(peek().type)) {
      // Don't consume > if it's part of >> (shift — not in scope)
      const op = tokens[pos++].type;
      e = { kind:'BinOp', op, left:e, right:parseAdd() };
    }
    return e;
  }
  function parseAdd() {
    let e = parseMul();
    while (check(TT.PLUS) || check(TT.MINUS)) { const op = tokens[pos++].type; e = { kind:'BinOp', op, left:e, right:parseMul() }; }
    return e;
  }
  function parseMul() {
    let e = parseCast();
    while (check(TT.STAR) || check(TT.SLASH) || check(TT.PERCENT)) { const op = tokens[pos++].type; e = { kind:'BinOp', op, left:e, right:parseCast() }; }
    return e;
  }
  // explicit cast: (int) expr or (Dog) animal
  function parseCast() {
    if (check(TT.LPAREN) && peek(2).type === TT.RPAREN) {
      const t = peek(1), n = peek(3);
      if ((t.type === TT.KW && ['int','double','long','float','char','boolean','String'].includes(t.val)) || (t.type === TT.IDENT && ['short','byte'].includes(t.val)) ||
          (t.type === TT.IDENT && ([TT.IDENT, TT.STR, TT.LPAREN, TT.NULL, TT.NUM, TT.CHAR, TT.BOOL].includes(n.type) || (n.type === TT.KW && ['new','this'].includes(n.val))))) {
        pos += 3;
        return { kind:'Cast', type: isTvar(t.val) ? "'" + t.val : t.val, expr: parseCast() };
      }
    }
    // (T[]) new Object[5], (List<String>) x
    if (check(TT.LPAREN) && (peek(1).type === TT.IDENT || (peek(1).type === TT.KW && ['int','double','long','float','boolean','char','String'].includes(peek(1).val)))) {
      let j = generics(2);
      while (j > 0 && peek(j).type === TT.LBRACKET && peek(j + 1).type === TT.RBRACKET) j += 2;
      const n = j > 2 && peek(j).type === TT.RPAREN && peek(j + 1);
      if (n && ([TT.IDENT, TT.STR, TT.LPAREN, TT.NULL].includes(n.type) || (n.type === TT.KW && ['new','this'].includes(n.val)))) {
        pos++; const type = parseType(); expect(TT.RPAREN);
        return { kind:'Cast', type, expr: parseCast() };
      }
    }
    return parseUnary();
  }
  function parseUnary() {
    if (at(TT.NOT))    return { kind:'Unary', op:'!',     expr: parseCast() };
    if (at(TT.MINUS))  return { kind:'Unary', op:'-',     expr: parseCast() };
    if (at(TT.PLUS))   return { kind:'Unary', op:'+',     expr: parseCast() };
    if (at(TT.PLUSPLUS))   return { kind:'PreInc', op:'++', expr: parseUnary() };
    if (at(TT.MINUSMINUS)) return { kind:'PreInc', op:'--', expr: parseUnary() };
    return parsePostfix();
  }
  function parsePostfix() {
    let e = parsePrimary();
    while (true) {
      if (at(TT.DOT)) {
        if (check(TT.LT)) parseTypeArgs(peek().line);          // Util.<Integer>max(a, b)
        const member = expect(TT.IDENT).val;
        if (check(TT.LPAREN)) e = { kind:'MethodCall', obj:e, method:member, args:parseArgs() };
        else e = { kind:'Field', obj:e, field:member };
      } else if (check(TT.LBRACKET)) {
        pos++; const idx = parseExpr(); expect(TT.RBRACKET);
        e = { kind:'Index', obj:e, idx };
      } else if (at(TT.PLUSPLUS))   { e = { kind:'PostInc', op:'++', expr:e }; }
      else if (at(TT.MINUSMINUS))   { e = { kind:'PostInc', op:'--', expr:e }; }
      else if (at(TT.REF)) e = { kind:'MethodRef', obj:e, method: at(TT.KW, 'new') ? 'new' : expect(TT.IDENT).val };
      else break;
    }
    return e;
  }
  function parseArgs() {
    expect(TT.LPAREN); const args = [];
    if (!check(TT.RPAREN)) { do { args.push(parseExpr()); } while (at(TT.COMMA)); }
    expect(TT.RPAREN); return args;
  }
  // x -> ...   () -> ...   (a, b) -> ...   (int a, int b) -> { ... }
  const isLambda = () => {
    if (check(TT.IDENT)) return peek(1).type === TT.ARROW;
    if (!check(TT.LPAREN)) return false;
    for (let j = 0, deep = 0; peek(j).type !== TT.EOF; j++) {
      if (peek(j).type === TT.LPAREN) deep++;
      else if (peek(j).type === TT.RPAREN && !--deep) return peek(j + 1).type === TT.ARROW;
    }
    return false;
  };
  function parseLambda() {
    let params = [];
    if (check(TT.IDENT)) params.push({ name: tokens[pos++].val, type: null });
    else if (peek(1).type === TT.IDENT && [TT.COMMA, TT.RPAREN].includes(peek(2).type)) {
      pos++;
      do params.push({ name: expect(TT.IDENT).val, type: null }); while (at(TT.COMMA));
      expect(TT.RPAREN);
    } else params = parseParams();
    expect(TT.ARROW);
    const from = pos, body = check(TT.LBRACE) ? parseBlock() : parseExpr();
    // every name used in the body: those that are variables around the lambda may not change
    const names = new Set();
    for (let j = from; j < pos; j++) if (tokens[j].type === TT.IDENT && tokens[j - 1].type !== TT.DOT && tokens[j + 1].type !== TT.LPAREN) names.add(tokens[j].val);
    return { kind: 'Lambda', params, body, names };
  }
  function parsePrimary() {
    const t = peek();
    if (isLambda()) return parseLambda();
    if (isType() && peek(1).type === TT.LBRACKET && peek(2).type === TT.RBRACKET) { const type = parseType(); expect(TT.REF); expect(TT.KW, 'new'); return { kind:'MethodRef', array: type, method:'new' }; }
    if (t.type === TT.NUM)  { pos++; return { kind:'Literal', val:t.val, jtype:'number' }; }
    if (t.type === TT.STR)  { pos++; return { kind:'Literal', val:t.val, jtype:'String' }; }
    if (t.type === TT.CHAR) { pos++; return { kind:'Literal', val:t.val, jtype:'char' }; }
    if (t.type === TT.BOOL) { pos++; return { kind:'Literal', val:t.val, jtype:'boolean' }; }
    if (t.type === TT.NULL) { pos++; return { kind:'Literal', val:null,  jtype:'null' }; }
    if (t.type === TT.LPAREN) {
      pos++; const e = parseExpr(); expect(TT.RPAREN);
      return { kind:'Paren', expr:e };
    }
    if (t.type === TT.KW && t.val === 'new') {
      pos++;
      let typeName = tokens[pos++].val;
      if (isTvar(typeName)) throw { message: check(TT.LBRACKET) ? `generic array creation: Java cannot make an array of ${typeName}. Use (${typeName}[]) new Object[...] or an ArrayList<${typeName}>` : `unexpected type: Java cannot make a new ${typeName}, because it does not know which class ${typeName} is`, line: t.line };
      if (check(TT.LT)) typeName += parseTypeArgs(t.line);
      // array: new int[size], new int[r][c] or new int[]{1, 2, 3}
      if (check(TT.LBRACKET)) {
        const dims = [];
        let type = typeName;
        while (at(TT.LBRACKET)) { dims.push(check(TT.RBRACKET) ? null : parseExpr()); expect(TT.RBRACKET); type = arrayOf(type); }
        if (check(TT.LBRACE)) return parseArrayInit(type);
        return { kind:'NewArray', type, dims };
      }
      // object: new ClassName(args)
      const args = parseArgs();
      return { kind:'NewObj', typeName, args };
    }
    if (t.type === TT.KW && t.val === 'this') { pos++; return check(TT.LPAREN) ? { kind:'CtorCall', which:'this', args:parseArgs() } : { kind:'This' }; }
    if (t.type === TT.KW && t.val === 'super') { pos++; return check(TT.LPAREN) ? { kind:'CtorCall', which:'super', args:parseArgs() } : { kind:'Super' }; }
    if (t.type === TT.IDENT) {
      pos++;
      if (check(TT.LPAREN)) return { kind:'Call', name:t.val, args:parseArgs() };
      return { kind:'Var', name:t.val };
    }
    // Static class refs: System.out.println etc handled via IDENT chain
    if (t.type === TT.KW && ['int','double','String','boolean','char','long'].includes(t.val)) {
      // Could be a class method call like Integer.parseInt — parse as Var
      pos++; return { kind:'Var', name:t.val };
    }
    throw { message:`Unexpected token '${t.val}'`, line: t.line };
  }

  // ── Top-level: class definition ──────────────────────────────────────────
  const MODS = ['public','private','protected','static','final','abstract'];
  const parseMods = () => { const m = []; while (check(TT.KW) && MODS.includes(peek().val)) m.push(tokens[pos++].val); return m; };
  function parseClass(outer = null, before = []) {
    const cmods = before.concat(parseMods()), isInterface = at(TT.KW, 'interface');
    if (!isInterface) expect(TT.KW, 'class');
    const name = expect(TT.IDENT).val, ifaces = [], upArgs = {}, names = [];
    let superName = null;
    tvars.push(names);
    const tparams = check(TT.LT) ? parseTypeParams(names) : [];
    const up = () => { const n = expect(TT.IDENT).val; if (check(TT.LT)) upArgs[n] = typeArgs(n + parseTypeArgs(peek().line)); return n; };   // Comparable<Learner>
    const cls = { name, outer, isInterface, isAbstract: isInterface || cmods.includes('abstract'), fields: [], methods: [], constructors: [], ifaces, tparams, upArgs };
    if (at(TT.KW, 'extends')) { if (isInterface) do ifaces.push(up()); while (at(TT.COMMA)); else superName = up(); }
    if (at(TT.KW, 'implements')) do ifaces.push(up()); while (at(TT.COMMA));
    cls.superName = superName;
    expect(TT.LBRACE);
    while (!check(TT.RBRACE) && !check(TT.EOF)) {
      if (at(TT.SEMI)) continue;
      const mods = parseMods();
      if (isInterface && check(TT.KW, 'default')) pos++;
      // constructor: ClassName(
      if (peek().type === TT.IDENT && peek().val === name && peek(1).type === TT.LPAREN) {
        pos++;
        const params = parseParams(), throws = parseThrows();
        cls.constructors.push({ params, body: parseBlock(), mods, cls: name, throws });
        continue;
      }
      // class inside a class
      if (check(TT.KW, 'class') || check(TT.KW, 'interface')) { classes.push(parseClass(name, mods)); continue; }
      const own = []; tvars.push(own);
      const mparams = check(TT.LT) ? parseTypeParams(own) : [];       // static <T> void show(T x)
      if (!isType()) throw { message: `Unexpected '${peek().val}' in class ${name}`, line: peek().line };
      const type = parseType();
      if (peek(1).type === TT.LPAREN) {
        const mname = expect(TT.IDENT).val, params = parseParams(), throws = parseThrows();
        const body = check(TT.LBRACE) ? parseBlock() : null;
        if (!body) expect(TT.SEMI);
        cls.methods.push({ name: mname, type, params, body, mods, cls: name, throws, tparams: mparams });
        tvars.pop();
        continue;
      }
      tvars.pop();
      if (isInterface) mods.push('static', 'final');
      const decls = parseDeclarators(type);
      expect(TT.SEMI);
      cls.fields.push({ decls, mods });
    }
    expect(TT.RBRACE);
    tvars.pop();
    return cls;
  }
  function parseThrows() { const out = []; if (at(TT.KW, 'throws')) do out.push(expect(TT.IDENT).val); while (at(TT.COMMA)); return out; }

  function parseParams() {
    expect(TT.LPAREN); const params = [];
    if (!check(TT.RPAREN)) {
      do {
        if (check(TT.KW, 'final')) pos++;
        let type = parseType(); const name = expect(TT.IDENT).val;
        while (check(TT.LBRACKET) && peek(1).type === TT.RBRACKET) { pos += 2; type = arrayOf(type); }
        params.push({ type, name });
      } while (at(TT.COMMA));
    }
    expect(TT.RPAREN); return params;
  }

  // ── Parse entire file ────────────────────────────────────────────────────
  // skip package/import
  while (check(TT.KW) && (peek().val === 'package' || peek().val === 'import')) {
    while (!check(TT.SEMI) && !check(TT.EOF)) pos++;
    pos++;
  }
  const classes = [];
  while (!check(TT.EOF)) {
    classes.push(parseClass());
  }
  return classes;
}

// ─── VALUES ──────────────────────────────────────────────────────────────────
// int, short, byte = JS number   long = BigInt   double, float = Dbl   char = Chr
// boolean = JS boolean   String = JS string   arrays = JS array with .t   objects = Obj
class Dbl { constructor(v, f = false) { this.v = f ? Math.fround(v) : v; this.f = f; } }
class Chr { constructor(code) { this.code = code & 0xffff; } toString() { return String.fromCharCode(this.code); } }
class Obj { constructor(cls) { this.cls = cls; this.fields = Object.create(null); this.msg = null; } }
class Native { constructor(cls) { this.cls = cls; } }
// ArrayList, HashMap ... : the items of a list, or the entries { k, v, h } of a set or map
class Coll extends Native {
  constructor(cls, targs) { super(cls); this.targs = targs && targs.length ? targs : null; this.items = []; this.byHash = new Map(); this.mod = 0; this.cap = 16; this.fixed = false; }
}
// a lambda, a method reference or a ready-made Comparator. sig = { method, params, ret } once its type is known
class Fn extends Native {
  constructor(parts) { super('lambda expression'); this.fields = {}; this.sig = null; this.targs = []; Object.assign(this, parts); }
}
class ClassRef { constructor(name) { this.name = name; } }

const arrayOf  = t => typeof t === 'object' ? { base: t.base, arr: t.arr + 1 } : { base: t, arr: 1 };
const elemType = t => typeof t !== 'object' ? t : t.arr === 1 ? t.base : { base: t.base, arr: t.arr - 1 };
const showType = t => (typeof t === 'object' ? t.base + '[]'.repeat(t.arr) : t).replace(/'/g, '');
const open     = t => typeof t === 'object' ? t.base.includes("'") : !!t && t.includes("'");      // has a type variable in it
// put the real types in the place of the type variables: 'Box<'T>' with { T: 'Integer' } → 'Box<Integer>'
const fill     = (t, m) => !open(t) ? t : typeof t === 'object' ? (b => typeof b === 'object' ? { base: b.base, arr: b.arr + t.arr } : { base: b, arr: t.arr })(readType(fill(t.base, m))) :
  readType(t.replace(/'(\w+)/g, (x, n) => m && m[n] !== undefined && m[n] !== '?' ? m[n] : x));
const makeArr  = (items, t) => { items.t = t; return items; };
const isNum    = v => typeof v === 'number' || typeof v === 'bigint' || v instanceof Dbl || v instanceof Chr;
const num      = v => v instanceof Dbl ? v.v : v instanceof Chr ? v.code : Number(v);
const rawType  = t => typeof t === 'string' && t.includes('<') ? t.slice(0, t.indexOf('<')) : t;
// 'Map<String,List<Integer>>' → ['String', 'List<Integer>']; 'int[]' → an array type
const typeArgs = t => {
  if (typeof t !== 'string' || !t.includes('<')) return [];
  const out = []; let deep = 0, cur = '';
  for (const c of t.slice(t.indexOf('<') + 1, -1)) { if (c === ',' && !deep) { out.push(cur); cur = ''; } else { deep += c === '<' ? 1 : c === '>' ? -1 : 0; cur += c; } }
  if (cur) out.push(cur);
  return out;
};
const readType = t => { let n = 0; while (t.endsWith('[]')) { t = t.slice(0, -2); n++; } return n ? { base: t, arr: n } : t; };
const kind = v =>
  typeof v === 'number' ? 'int' : typeof v === 'bigint' ? 'long' : typeof v === 'string' ? 'String' : typeof v === 'boolean' ? 'boolean' :
  v instanceof Dbl ? (v.f ? 'float' : 'double') : v instanceof Chr ? 'char' : v == null ? '<null>' : Array.isArray(v) ? showType(v.t || 'Object[]') : v.cls || 'Object';

const BOXES = { Integer: 'int', Double: 'double', Character: 'char', Boolean: 'boolean', Long: 'long', Float: 'float', Short: 'short', Byte: 'byte' };
// exception → [parent, package]
const EXC = {
  Throwable: [null, 'java.lang'], Exception: ['Throwable', 'java.lang'], Error: ['Throwable', 'java.lang'], StackOverflowError: ['Error', 'java.lang'],
  RuntimeException: ['Exception', 'java.lang'], ArithmeticException: ['RuntimeException', 'java.lang'], NullPointerException: ['RuntimeException', 'java.lang'],
  ClassCastException: ['RuntimeException', 'java.lang'], NegativeArraySizeException: ['RuntimeException', 'java.lang'], IllegalStateException: ['RuntimeException', 'java.lang'],
  UnsupportedOperationException: ['RuntimeException', 'java.lang'], IndexOutOfBoundsException: ['RuntimeException', 'java.lang'],
  ArrayIndexOutOfBoundsException: ['IndexOutOfBoundsException', 'java.lang'], StringIndexOutOfBoundsException: ['IndexOutOfBoundsException', 'java.lang'],
  IllegalArgumentException: ['RuntimeException', 'java.lang'], NumberFormatException: ['IllegalArgumentException', 'java.lang'], ArrayStoreException: ['RuntimeException', 'java.lang'],
  IllegalFormatException: ['IllegalArgumentException', 'java.util'], IllegalFormatConversionException: ['IllegalFormatException', 'java.util'], MissingFormatArgumentException: ['IllegalFormatException', 'java.util'],
  ConcurrentModificationException: ['RuntimeException', 'java.util'],
  NoSuchElementException: ['RuntimeException', 'java.util'], InputMismatchException: ['NoSuchElementException', 'java.util'],
  IOException: ['Exception', 'java.io'], FileNotFoundException: ['IOException', 'java.io'], InterruptedException: ['Exception', 'java.lang'], CloneNotSupportedException: ['Exception', 'java.lang']
};
// functional interface → [its method, its parameters, what it returns]; a number is the place of the type between < and >
const FUNC = {
  Runnable: ['run', [], 'void'], Supplier: ['get', [], 0], Consumer: ['accept', [0], 'void'], BiConsumer: ['accept', [0, 1], 'void'],
  Function: ['apply', [0], 1], BiFunction: ['apply', [0, 1], 2], UnaryOperator: ['apply', [0], 0], BinaryOperator: ['apply', [0, 0], 0],
  Predicate: ['test', [0], 'boolean'], BiPredicate: ['test', [0, 1], 'boolean'], Comparator: ['compare', [0, 0], 'int'],
  ToIntFunction: ['applyAsInt', [0], 'int'], ToDoubleFunction: ['applyAsDouble', [0], 'double'], ToLongFunction: ['applyAsLong', [0], 'long'],
  IntPredicate: ['test', ['int'], 'boolean'], IntFunction: ['apply', ['int'], 0], IntConsumer: ['accept', ['int'], 'void'], IntSupplier: ['getAsInt', [], 'int'],
  IntUnaryOperator: ['applyAsInt', ['int'], 'int'], IntBinaryOperator: ['applyAsInt', ['int', 'int'], 'int'],
  DoublePredicate: ['test', ['double'], 'boolean'], DoubleFunction: ['apply', ['double'], 0], DoubleConsumer: ['accept', ['double'], 'void'], DoubleSupplier: ['getAsDouble', [], 'double'],
  DoubleUnaryOperator: ['applyAsDouble', ['double'], 'double'], DoubleBinaryOperator: ['applyAsDouble', ['double', 'double'], 'double'], BooleanSupplier: ['getAsBoolean', [], 'boolean']
};
for (const P of ['Int', 'Long', 'Double']) {
  const p = P.toLowerCase();
  Object.assign(FUNC, { [P + 'Predicate']: ['test', [p], 'boolean'], [P + 'Function']: ['apply', [p], 0], [P + 'Consumer']: ['accept', [p], 'void'], [P + 'Supplier']: ['getAs' + P, [], p],
    [P + 'UnaryOperator']: ['applyAs' + P, [p], p], [P + 'BinaryOperator']: ['applyAs' + P, [p, p], p] });
  for (const Q of ['Int', 'Long', 'Double']) if (P !== Q) FUNC[`${P}To${Q}Function`] = ['applyAs' + Q, [p], Q.toLowerCase()];
}
// other ready-made classes → what each of them is as well
const NATIVE = {
  Scanner: ['Closeable', 'AutoCloseable'], Random: [], Comparable: [], Number: [], UnaryOperator: ['Function'], BinaryOperator: ['BiFunction'], PrintStream: ['Closeable', 'AutoCloseable'], InputStream: ['Closeable', 'AutoCloseable'],
  File: ['Comparable'], Reader: ['Closeable', 'AutoCloseable'], Writer: ['Closeable', 'AutoCloseable'], Closeable: ['AutoCloseable'], AutoCloseable: [],
  InputStreamReader: ['Reader', 'Closeable', 'AutoCloseable'], FileReader: ['InputStreamReader', 'Reader', 'Closeable', 'AutoCloseable'], BufferedReader: ['Reader', 'Closeable', 'AutoCloseable'],
  FileWriter: ['Writer', 'Closeable', 'AutoCloseable'], BufferedWriter: ['Writer', 'Closeable', 'AutoCloseable'], PrintWriter: ['Writer', 'Closeable', 'AutoCloseable'],
  Stream: [], IntStream: [], LongStream: [], DoubleStream: [], Collector: [], Optional: [], OptionalInt: [], OptionalLong: [], OptionalDouble: [],
  IntSummaryStatistics: [], LongSummaryStatistics: [], DoubleSummaryStatistics: []
};
const FILES = new Set(['File', 'FileReader', 'InputStreamReader', 'BufferedReader', 'FileWriter', 'BufferedWriter', 'PrintWriter']);
const END = Symbol('end of the stream');
const STATIC_CLASSES = new Set(['Stream', 'IntStream', 'LongStream', 'DoubleStream', 'Collectors', 'Optional', 'OptionalInt', 'OptionalLong', 'OptionalDouble', 'Comparator', 'Function', 'UnaryOperator', 'System', 'Math', 'String', 'Arrays', 'Object', 'Collections', 'List', 'Set', 'Map', ...Object.keys(BOXES)]);
// class or interface → what it is as well
const COLL = {
  ArrayList: ['List', 'Collection', 'Iterable'], List: ['Collection', 'Iterable'], Collection: ['Iterable'], Iterable: [],
  LinkedList: ['List', 'Deque', 'Queue', 'Collection', 'Iterable'], Deque: ['Queue', 'Collection', 'Iterable'], Queue: ['Collection', 'Iterable'],
  PriorityQueue: ['Queue', 'Collection', 'Iterable'],
  HashSet: ['Set', 'Collection', 'Iterable'], LinkedHashSet: ['HashSet', 'Set', 'Collection', 'Iterable'], TreeSet: ['Set', 'Collection', 'Iterable'], Set: ['Collection', 'Iterable'],
  HashMap: ['Map'], LinkedHashMap: ['HashMap', 'Map'], TreeMap: ['Map'], Map: [], 'Map.Entry': [], Iterator: []
};
const MAKES = new Set(['PriorityQueue', 'ArrayList', 'LinkedList', 'HashSet', 'LinkedHashSet', 'TreeSet', 'HashMap', 'LinkedHashMap', 'TreeMap']);
const isMap = c => c.endsWith('Map'), isSet = c => c.endsWith('Set');
const NATIVE_CLASSES = new Set([...Object.keys(NATIVE), ...Object.keys(FUNC), ...Object.keys(COLL)]);

const compileError = message => ({ message });          // Java would refuse to compile this
const javaError = (type, msg = null) => {               // a Java exception that a program can catch
  const o = new Obj(type); o.msg = msg;
  return { message: msg === null ? type : `${type}: ${msg}`, jex: o };
};
const bad = (from, to) => compileError(`incompatible types: ${from} cannot be converted to ${showType(to)}`);
const lossy = (from, to) => compileError(`incompatible types: possible lossy conversion from ${from} to ${showType(to)}`);
const noSymbol = what => compileError(`cannot find symbol: ${what}`);

function dblStr(d) {
  const v = d.v;
  if (Number.isNaN(v)) return 'NaN';
  if (!Number.isFinite(v)) return v > 0 ? 'Infinity' : '-Infinity';
  if (v === 0) return Object.is(v, -0) ? '-0.0' : '0.0';
  let s = String(v);
  if (d.f) for (let p = 1; p <= 9; p++) { s = v.toPrecision(p); if (Math.fround(+s) === v) break; }
  let [m, e] = Number(s).toExponential().split('e');
  const a = Math.abs(v);
  if (a >= 1e-3 && a < 1e7) { s = String(Number(s)); return s.includes('.') ? s : s + '.0'; }
  return (m.includes('.') ? m : m + '.0') + 'E' + Number(e);
}

// + - * / % with Java's rules for int, long, float and double
function arith(op, l, r) {
  if ((l === null && isNum(r)) || (r === null && isNum(l))) throw javaError('NullPointerException');   // an Integer that is null
  if (!isNum(l) || !isNum(r)) throw compileError(`bad operand types for binary operator '${op}': ${kind(l)} and ${kind(r)}`);
  if (l instanceof Dbl || r instanceof Dbl) {
    const a = num(l), b = num(r), f = !((l instanceof Dbl && !l.f) || (r instanceof Dbl && !r.f));
    return new Dbl(op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '/' ? a / b : a % b, f);
  }
  const zero = () => { throw javaError('ArithmeticException', '/ by zero'); };
  if (typeof l === 'bigint' || typeof r === 'bigint') {
    const a = typeof l === 'bigint' ? l : BigInt(num(l)), b = typeof r === 'bigint' ? r : BigInt(num(r));
    if ((op === '/' || op === '%') && b === 0n) zero();
    return BigInt.asIntN(64, op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '/' ? a / b : a % b);
  }
  const a = num(l), b = num(r);
  if ((op === '/' || op === '%') && b === 0) zero();
  return op === '+' ? (a + b) | 0 : op === '-' ? (a - b) | 0 : op === '*' ? Math.imul(a, b) : op === '/' ? (a / b) | 0 : (a % b) | 0;
}

function same(l, r, op = '==') {
  if (isNum(l) && isNum(r)) return typeof l === 'bigint' && typeof r === 'bigint' ? l === r : num(l) === num(r);
  if (l != null && r != null && (isNum(l) || isNum(r) || typeof l !== typeof r)) throw compileError(`bad operand types for binary operator '${op}': ${kind(l)} and ${kind(r)}`);
  return (l ?? null) === (r ?? null);
}

// (int) x, (double) x, (char) x ... for numbers
function castNum(v, t) {
  if (!isNum(v)) throw bad(kind(v), t);
  if (t === 'double' || t === 'float') return new Dbl(num(v), t === 'float');
  if (t === 'long') {
    if (typeof v === 'bigint') return v;
    const n = num(v);
    if (Number.isNaN(n)) return 0n;
    return n >= 9223372036854775807 ? 9223372036854775807n : n <= -9223372036854775808 ? -9223372036854775808n : BigInt(Math.trunc(n));
  }
  const i = typeof v === 'bigint' ? Number(BigInt.asIntN(32, v)) : v instanceof Dbl ? (Number.isNaN(v.v) ? 0 : Math.trunc(Math.max(-2147483648, Math.min(2147483647, v.v)))) | 0 : num(v);
  return t === 'char' ? new Chr(i) : t === 'short' ? (i << 16) >> 16 : t === 'byte' ? (i << 24) >> 24 : i;
}

// %d %5.2f %-10s %,.2f %c %b %x %e %n
function javaFormat(fmt, args, strs) {
  let i = 0;
  return fmt.replace(/%([-+ 0,(#]*)(\d+)?(?:\.(\d+))?([a-zA-Z%])/g, (m, flags, width, prec, c) => {
    if (c === 'n') return '\n';
    const pad = s => { const w = +width || 0; return flags.includes('-') ? s.padEnd(w) : s.padStart(w); };
    if (c === '%') return pad('%');
    if (i >= args.length) throw javaError('MissingFormatArgumentException', `Format specifier '${m}'`);
    const v = args[i], text = strs[i++], C = c.toLowerCase(), up = s => c === C ? s : s.toUpperCase();
    const wrong = () => { const full = { int: 'Integer', char: 'Character' }[kind(v)] || kind(v)[0].toUpperCase() + kind(v).slice(1); throw javaError('IllegalFormatConversionException', `${c} != java.lang.${full}`); };
    if (C === 's') return pad(up(prec === undefined ? text : text.slice(0, +prec)));
    if (C === 'b') return pad(up(String(v === null ? false : typeof v === 'boolean' ? v : true)));
    if (v === null) return pad('null');
    if (C === 'c') return pad(up(v instanceof Chr ? String(v) : typeof v === 'number' ? String.fromCharCode(v) : wrong()));
    if (C === 'x' || C === 'o') { if (typeof v !== 'number' && typeof v !== 'bigint') wrong(); const s = (typeof v === 'number' ? v >>> 0 : BigInt.asUintN(64, v)).toString(C === 'x' ? 16 : 8); return pad(up(flags.includes('0') ? s.padStart(+width || 0, '0') : s)); }
    let neg, body;
    if (C === 'd') { if (typeof v !== 'number' && typeof v !== 'bigint') wrong(); neg = v < 0; body = String(v).replace('-', ''); }
    else if (C === 'f' || C === 'e') {
      if (!(v instanceof Dbl)) wrong();
      if (!Number.isFinite(v.v)) return pad(dblStr(v));
      neg = v.v < 0 || Object.is(v.v, -0);
      const p = prec === undefined ? 6 : +prec;
      let [d, e] = Math.abs(v.f ? Number(dblStr(v)) : v.v).toExponential().split('e'); d = d.replace('.', ''); e = +e;
      const round = (digits, keep) => {        // round half up on the decimal digits, as Java does
        if (keep < 0) return ['0', 0];
        digits = digits.padEnd(keep + 1, '0');
        let n = BigInt(digits.slice(0, keep) || '0'); if (digits[keep] >= '5') n++;
        const s = n.toString().padStart(keep, '0'); return [s, s.length > keep ? 1 : 0];
      };
      if (C === 'e') { const [s, o] = round(d, p + 1), x = v.v === 0 ? 0 : e + o; body = s[0] + (p ? '.' + s.slice(1, p + 1) : '') + 'e' + (x < 0 ? '-' : '+') + String(Math.abs(x)).padStart(2, '0'); if (c === 'E') body = body.toUpperCase(); }
      else { let [s] = round(e < 0 ? '0'.repeat(-e) + d : d, (e < 0 ? 0 : e) + 1 + p); s = s.padStart(p + 1, '0'); body = p ? s.slice(0, -p) + '.' + s.slice(-p) : s; }
    } else throw javaError('IllegalFormatException', `Unknown format '%${c}'`);
    if (flags.includes(',')) body = body.replace(/^\d+/, x => x.replace(/\B(?=(\d{3})+$)/g, ','));
    const sign = neg ? '-' : flags.includes('+') ? '+' : flags.includes(' ') ? ' ' : '';
    return flags.includes('0') && !flags.includes('-') ? sign + body.padStart((+width || 0) - sign.length, '0') : pad(sign + body);
  });
}

// ─── VARIABLES IN SCOPE ──────────────────────────────────────────────────────
class Env {
  // frame = { cls: class the code belongs to, self: the object for 'this', or null in a static method }
  constructor(parent, frame) { this.parent = parent; this.frame = frame || parent.frame; this.vars = Object.create(null); }
  find(name) { for (let e = this; e; e = e.parent) if (name in e.vars) return e.vars[name]; return null; }
  declare(name, t, v, fin = false) {
    if (this.find(name)) throw compileError(`variable ${name} is already defined`);
    return this.vars[name] = { v, t, fin, name };
  }
}
const BREAK = { k: 'break' }, CONTINUE = { k: 'continue' };

// ─── INTERPRETER ─────────────────────────────────────────────────────────────
class JavaInterpreter {
  // files = the text files that the program may use: { 'marks.txt': 'Sam,67\n' }. Programs read, change and add files here
  constructor(outputFn, inputFn, files = {}) {
    this.files = files;
    this.touchedFiles = false; // did the program change a file?
    this.writers = [];        // open files that the program writes to
    this.output = outputFn;   // (str, newline = true) => void
    this.inputFn = inputFn;   // (prompt) => Promise<string>
    this.classes = Object.create(null);   // class name → AST node
    this.statics = Object.create(null);   // class name → static fields
    this.stepCount = 0;
    this.maxSteps = 100000;
    this.depth = 0;
  }

  async run(src) {
    const classes = parse(tokenise(src));
    if (!classes.length) throw { message: 'No class found.' };
    for (const c of classes) {
      if (this.classes[c.name]) throw compileError(`duplicate class: ${c.name}`);
      this.classes[c.name] = c;
    }
    for (const c of classes) this.checkClass(c);
    let main = null, mainClass = null;
    for (const c of classes) { main = c.methods.find(m => m.name === 'main' && m.mods.includes('static')); if (main) { mainClass = c; break; } }
    if (!main) throw { message: 'No public static void main(String[] args) found.' };
    const env = this._lastEnv = new Env(null, { cls: mainClass.name, self: null, throws: main.throws });
    this.generic = classes.some(c => c.tparams.length || c.methods.some(m => m.tparams.length));
    if (main.params[0]) env.declare(main.params[0].name, main.params[0].type, makeArr([], main.params[0].type));
    try {
      for (const c of classes) await this.initStatics(c);
      await this.execBlock(main.body, env);
    } catch (e) {
      if (e && e.exit) return;
      throw this.asJava(e);
    }
  }

  // a very deep recursion runs out of room in the browser too
  asJava(e) { return e instanceof RangeError && /call stack/i.test(e.message) ? javaError('StackOverflowError') : e; }

  checkClass(c) {
    for (let k = c, n = 0; k && k.superName; k = this.classes[k.superName]) {
      if (!this.classes[k.superName] && !EXC[k.superName] && k.superName !== 'Object') throw noSymbol(`class ${k.superName}`);
      if (++n > 100) throw compileError(`cyclic inheritance involving ${c.name}`);
    }
    if (c.isAbstract) return;
    const all = this.methodsOf(c.name);
    for (const m of all) if (!m.body && !all.some(x => x.body && x.name === m.name && x.params.length === m.params.length))
      throw compileError(`${c.name} is not abstract and does not override abstract method ${m.name}(${m.params.map(p => showType(p.type)).join(',')}) in ${m.cls}`);
  }

  // this class, its parents, and their interfaces, nearest first
  chain(name) {
    const out = [], later = [];
    for (let c = this.classes[name]; c; c = this.classes[c.superName]) { out.push(c); later.push(...c.ifaces); }
    while (later.length) { const c = this.classes[later.shift()]; if (c && !out.includes(c)) { out.push(c); later.push(...c.ifaces); } }
    return out;
  }
  methodsOf(name, method) { const all = this.chain(name).flatMap(c => c.methods); return method ? all.filter(m => m.name === method) : all; }
  builtinRoot(name) { let c = this.classes[name]; while (c && this.classes[c.superName]) c = this.classes[c.superName]; return c ? c.superName : name; }
  isA(cls, t) {
    t = rawType(t);
    if (COLL[cls] && !this.classes[cls]) return t === 'Object' || cls === t || COLL[cls].includes(t);
    if (t === 'Object' || cls === t || this.chain(cls).some(c => c.name === t || c.ifaces.includes(t) || c.ifaces.some(i => !this.classes[i] && (NATIVE[i] || []).includes(t)))) return true;
    if (!this.classes[cls] && (NATIVE[cls] || []).includes(t)) return true;
    for (let e = this.builtinRoot(cls); EXC[e]; e = EXC[e][0]) if (e === t) return true;
    return false;
  }
  outermost(name) { let c = this.classes[name]; while (c && c.outer) c = this.classes[c.outer]; return c ? c.name : name; }
  checkAccess(member, name, from) {
    if (member.mods.includes('private') && this.outermost(member.cls) !== this.outermost(from)) throw compileError(`${name} has private access in ${member.cls}`);
  }

  async initStatics(c) {
    const env = new Env(null, { cls: c.name, self: null }), store = this.statics[c.name] = Object.create(null);
    const list = c.fields.filter(f => f.mods.includes('static'));
    for (const f of list) for (const d of f.decls) store[d.name] = { v: this.defaultVal(d.type), t: d.type, fin: f.mods.includes('final'), mods: f.mods, cls: c.name, name: d.name, unset: !d.init };
    for (const f of list) for (const d of f.decls) if (d.init) store[d.name].v = this.coerce(await this.evalExpr(d.init, env), d.type, d.init, env);
  }
  findStatic(cls, name) { for (const c of this.chain(cls)) { const s = this.statics[c.name]; if (s && name in s) return s[name]; } return null; }

  step() { if (++this.stepCount > this.maxSteps) throw { message: `Infinite loop? Exceeded ${this.maxSteps} steps.` }; }

  // ── Types ────────────────────────────────────────────────────────────────
  defaultVal(t) {
    if (typeof t === 'object') return null;
    return { int: 0, short: 0, byte: 0, long: 0n, boolean: false, double: new Dbl(0), float: new Dbl(0, true), char: new Chr(0) }[t] ?? null;
  }

  isConst(n, env) {
    return !n ? false : n.kind === 'Literal' ? true : n.kind === 'Paren' || n.kind === 'Unary' || n.kind === 'Cast' ? this.isConst(n.expr, env) :
      n.kind === 'BinOp' ? this.isConst(n.left, env) && this.isConst(n.right, env) : n.kind === 'Var' ? !!(env.find(n.name) || this.findStatic(env.frame.cls, n.name) || {}).fin : false;
  }

  // the value as it is stored in a variable of type t, or Java's own compile error
  coerce(v, t, node, env) {
    const from = kind(v);
    if (typeof t === 'string' && t[0] === "'") {                   // a type variable of which the real type is not known here
      if (v === undefined) throw bad('void', t);
      if (v instanceof Fn && !v.sig) throw compileError(`incompatible types: ${showType(t)} is not a functional interface`);
      return v;
    }
    if (typeof t === 'object') {
      if (v === null || (Array.isArray(v) && (showType(v.t) === showType(t) || ((v.t.arr === t.arr || open(t)) && !this.primitive(v.t.base) && !this.primitive(t.base))))) return v;
      throw bad(from, t);
    }
    if (v === undefined) throw bad('void', t);
    if (v === null && this.primitive(t) && node && node.kind !== 'Literal') throw javaError('NullPointerException');
    switch (t) {
      case 'var': case 'Object':
        if (v instanceof Fn && !v.sig) throw compileError(t === 'var' ? 'cannot infer type: a lambda expression needs a type such as Runnable or Predicate<String>, not var' : 'incompatible types: Object is not a functional interface');
        return v;
      case 'int': if (typeof v === 'number') return v; if (v instanceof Chr) return v.code; break;
      case 'long': if (typeof v === 'bigint') return v; if (typeof v === 'number' || v instanceof Chr) return BigInt(num(v)); break;
      case 'double': if (isNum(v)) return new Dbl(num(v)); break;
      case 'float': if (isNum(v) && from !== 'double') return new Dbl(num(v), true); break;
      case 'short': case 'byte': if (typeof v === 'number' && castNum(v, t) === v) return v; break;
      case 'char': if (v instanceof Chr) return v; if (typeof v === 'number' && v >= 0 && v < 65536 && this.isConst(node, env)) return new Chr(v); break;
      case 'boolean': if (typeof v === 'boolean') return v; throw bad(from, t);
      case 'String': if (typeof v === 'string' || v === null) return v; throw bad(from, t);
      default:
        if (BOXES[t]) { if (v === null || from === BOXES[t] || (typeof v === 'number' && (t === 'Short' || t === 'Byte'))) return v; throw bad(from, t); }
        if (!this.classes[rawType(t)] && !EXC[t] && !NATIVE_CLASSES.has(rawType(t))) throw noSymbol(`class ${rawType(t)}`);
        if (rawType(t) === 'Number' && isNum(v) && !(v instanceof Chr)) return v;
        if (rawType(t) === 'Comparable' && (typeof v === 'string' || typeof v === 'boolean' || isNum(v))) return v;
        if (v instanceof Coll && this.isA(v.cls, t) && !this.classes[rawType(t)]) {
          const want = typeArgs(t);
          if (want.length && !v.targs && !want.some(open)) {              // new ArrayList<>() gets its type here
            const T = want.map(w => w === '?' ? null : readType(w));
            for (const x of v.items) { if (isMap(v.cls)) { if (T[0]) this.coerce(x.k, T[0]); if (T[1]) this.coerce(x.v, T[1]); } else if (T[0]) this.coerce(v.set ? x.k : x, T[0]); }
            v.targs = want;
          }
          if (v.targs && want.some((w, i) => w !== '?' && !open(w) && !open(v.targs[i]) && v.targs[i] !== undefined && v.targs[i] !== w)) throw bad(`${v.cls}<${v.targs.join(',')}>`, t);
          return v;
        }
        if (v instanceof Fn && (!v.sig || v.cls === rawType(t))) return this.typed(v, t);
        if (v === null || ((v instanceof Obj || v instanceof Native) && this.isA(v.cls, t))) { if (v instanceof Obj) this.generics(v, t); else if (v === null && t.includes('<') && this.classes[rawType(t)]) this.checkArgs(this.classes[rawType(t)], typeArgs(t)); return v; }
        throw bad(from, t);
    }
    throw isNum(v) ? lossy(from, t) : bad(from, t);
  }

  // ── Generic classes and methods: class Box<T>, static <T> void show(T x) ──
  // for a class and its type arguments: class → { T: 'Integer' }, also for its parents and interfaces
  typeMap(cls, targs = []) {
    const out = {}, walk = (name, args) => {
      const c = this.classes[name];
      if (!c || out[name]) return;
      const m = out[name] = {};
      c.tparams.forEach((p, i) => { m[p.name] = args[i] !== undefined ? args[i] : name === cls ? "'" + p.name : undefined; });
      for (const up of [c.superName, ...c.ifaces]) if (up) walk(up, (c.upArgs[up] || []).map(a => fill(a, m)).map(a => typeof a === 'object' ? showType(a) : a));
    };
    walk(cls, targs);
    return out;
  }
  mapOf(o) { return o.map || (o.map = this.typeMap(o.cls, o.targs || [])); }
  // the type t as it is in this piece of code
  real(t, frame) {
    if (!open(t)) return t;
    const own = frame.self && this.classes[frame.self.cls] ? this.mapOf(frame.self)[frame.cls] : null;
    return fill(t, { ...own, ...frame.binds });
  }
  declare(env, name, type, v, node, fin) {
    const t = this.real(type, env.frame), x = env.declare(name, t, v === undefined ? v : this.coerce(v, t, node, env), fin);
    if (typeof type === 'string' && type[0] === "'") x.tv = type.slice(1);
    return x;
  }
  fits(type, bound) {
    const b = rawType(bound), t = rawType(type);
    if (!bound || b === 'Object' || open(type) || type === '?') return true;
    if (b === 'Number') return ['Integer', 'Double', 'Long', 'Float', 'Short', 'Byte', 'Number'].includes(t);
    if (b === 'Comparable' && (t === 'String' || BOXES[t])) return true;
    return this.isA(t, b);
  }
  checkArgs(c, args) {
    if (!c.tparams.length) throw compileError(`type ${c.name} does not take parameters`);
    if (args.length !== c.tparams.length) throw compileError(`wrong number of type arguments; required ${c.tparams.length}`);
    args.forEach((a, i) => { if (!this.fits(a, c.tparams[i].bound)) throw compileError(`type argument ${a} is not within bounds of type-variable ${c.tparams[i].name}`); });
  }
  // an object of a class goes into a variable of type t: do the types between < and > agree?
  generics(o, t) {
    const want = typeArgs(t), raw = rawType(t), c = this.classes[raw];
    if (!want.length || !c) return;
    this.checkArgs(c, want.map(w => w));
    const have = this.mapOf(o)[raw] || {}, own = this.classes[o.cls].tparams;
    let found = false;
    want.forEach((w, i) => {
      const h = have[c.tparams[i].name];
      if (w === '?' || open(w) || h === undefined) return;
      const k = own.findIndex(p => "'" + p.name === h);
      if (k >= 0) { o.targs = o.targs || own.map(p => "'" + p.name); o.targs[k] = w; found = true; }        // new Box<>(5) gets its type here
      else if (!open(h) && h !== w) throw bad(`${raw}<${c.tparams.map(p => showType(have[p.name] ?? '?')).join(',')}>`, t);
    });
    if (!found) return;
    o.map = null;
    for (const f of Object.values(o.fields)) if (f.open) { f.t = fill(f.open, this.mapOf(o)[f.cls]); if (f.v !== undefined) f.v = this.coerce(f.v, f.t); }
  }
  // which type is T in this call of static <T> T last(List<T> list)?
  infer(m, args) {
    if (!m.tparams.length) return null;
    const b = {}, mine = t => typeof t === 'string' && t[0] === "'" && m.tparams.some(p => p.name === t.slice(1)) ? t.slice(1) : null;
    const box = v => { const k = kind(v); return v === null || v instanceof Fn ? null : Object.keys(BOXES).find(x => BOXES[x] === k) || k; };
    m.params.forEach((p, i) => {
      const v = args[i], T = p.type;
      if (v === null) return;
      if (typeof T === 'object') { const n = mine(T.base); if (n && Array.isArray(v)) b[n] = showType(v.t.arr === T.arr ? v.t.base : { base: v.t.base, arr: v.t.arr - T.arr }); return; }
      const c = this.classes[rawType(T)], have = v instanceof Coll || v instanceof Fn ? v.targs || [] : v instanceof Obj && c ? c.tparams.map(x => (this.mapOf(v)[c.name] || {})[x.name]) : [];
      typeArgs(T).forEach((a, k) => { const n = mine(a); if (n && have[k] !== undefined && have[k] !== '?' && !open(have[k]) && b[n] === undefined) b[n] = have[k]; });
    });
    for (const { name } of m.tparams) if (b[name] === undefined) {
      const kinds = new Set(args.filter((v, i) => mine(m.params[i].type) === name).map(box).filter(Boolean));
      if (kinds.size === 1) b[name] = [...kinds][0];
    }
    for (const { name, bound } of m.tparams) if (b[name] !== undefined && !this.fits(b[name], bound)) throw compileError(`method ${m.name} cannot be used with ${b[name]}: ${name} must be a type that extends ${showType(bound)}`);
    return b;
  }
  // the type variable of a variable such as T x, or null
  tvar(node, env) {
    if (!this.generic) return null;
    while (node.kind === 'Paren') node = node.expr;
    const v = node.kind === 'Var' ? this.lookup(node.name, env) : node.kind === 'Field' && node.obj.kind === 'This' && env.frame.self ? env.frame.self.fields[node.field] : null;
    return v && v.tv || null;
  }
  checkTvar(tv, name, env) {
    const all = [...(env.frame.tparams || []), ...this.classes[env.frame.cls].tparams], p = all.find(x => x.name === tv), b = p && p.bound ? rawType(p.bound) : null;
    if (!p || ['equals', 'hashCode', 'toString', 'getClass'].includes(name)) return;
    const ok = b === 'Comparable' ? name === 'compareTo' : b === 'Number' ? /^(int|double|long|float)Value$/.test(name) : this.classes[b] ? this.methodsOf(b, name).length : !!b;
    if (!ok) throw noSymbol(`method ${name}() for a variable of type ${tv}. Java knows only that ${tv} is ${b ? 'a type that extends ' + showType(p.bound) : 'some class'}`);
  }

  // ── Exceptions that must be caught or declared, such as IOException ──────
  mayThrow(type, env) {
    if (['RuntimeException', 'Error'].some(t => this.isA(type, t))) return;
    for (let e = env; e; e = e.parent) { if (e.catches && e.catches.some(t => this.isA(type, t))) return; if (e.lambda) break; if (!e.parent && (e.frame.throws || []).some(t => this.isA(type, t))) return; }
    throw compileError(`unreported exception ${type}; must be caught or declared to be thrown`);
  }

  // ── Lambdas and method references ────────────────────────────────────────
  // the one method that a lambda of type t must supply
  signature(t) {
    const raw = rawType(t), c = this.classes[raw];
    if (c) {
      const todo = c.isInterface ? this.methodsOf(raw).filter(m => !m.body && !m.mods.includes('static')) : [];
      if (!todo.length || todo.some(m => m.name !== todo[0].name)) throw compileError(`incompatible types: ${raw} is not a functional interface`);
      const m = this.typeMap(raw, typeArgs(t))[todo[0].cls] || {}, type = x => { const y = fill(x, m); return open(y) ? null : y; };
      return { method: todo[0].name, params: todo[0].params.map(p => type(p.type)), ret: type(todo[0].type) };
    }
    if (!FUNC[raw]) throw compileError(`incompatible types: ${raw} is not a functional interface`);
    const [method, params, ret] = FUNC[raw], targs = typeArgs(t);
    const type = x => typeof x === 'string' ? x : targs[x] === undefined || targs[x] === '?' || open(targs[x]) ? null : readType(targs[x]);
    return { method, params: params.map(type), ret: type(ret) };
  }
  typed(f, t) {
    const targs = typeArgs(t);
    if (targs.some((w, i) => w !== '?' && !open(w) && f.targs[i] !== undefined && f.targs[i] !== '?' && !open(f.targs[i]) && f.targs[i] !== w)) throw bad(`${f.cls}<${f.targs.join(',')}>`, t);
    if (f.sig && f.targs.length && targs.every(w => w === '?' || open(w))) return f;
    const sig = this.signature(t);
    if (f.params) {
      if (f.params.length !== sig.params.length) throw compileError(`incompatible types: incompatible parameter types in lambda expression: ${rawType(t)} gives ${sig.params.length}, not ${f.params.length}`);
      f.params.forEach((p, i) => { if (p.type && p.type !== 'var' && sig.params[i] && showType(p.type) !== showType(sig.params[i])) throw compileError(`incompatible types: incompatible parameter types in lambda expression: ${showType(p.type)} where ${showType(sig.params[i])} is needed`); });
    }
    return new Fn({ ...f, cls: rawType(t), sig, targs, loose: false });
  }
  // an argument that must be a function, such as the one of forEach(). A Comparator<Animal> may also sort a list of Dogs
  func(v, type, targs = []) {
    if (v === null) throw javaError('NullPointerException');
    if (v instanceof Fn && v.sig && v.cls === type) return v;
    const known = targs.length && targs.every(x => x !== undefined && x !== null);
    return this.coerce(v, known ? `${type}<${targs.join(',')}>` : type);
  }
  ready(cls, native, more) { return new Fn({ cls, native, sig: this.signature(cls), ...more }); }

  makeLambda(node, env) {
    for (const p of node.params) if (env.find(p.name)) throw compileError(`variable ${p.name} is already defined`);
    for (const n of node.names) {
      const v = env.find(n);
      if (!v) continue;
      if (v.v === undefined) throw compileError(`variable ${n} might not have been initialized`);
      if (v.changed) throw this.notFinal(n);
      v.captured = true;
    }
    const home = new Env(null, env.frame);                 // the variables that exist now, not those declared later
    for (let e = env; e; e = e.parent) for (const n in e.vars) if (!(n in home.vars)) home.vars[n] = e.vars[n];
    home.lambda = true;
    return new Fn({ params: node.params.map(p => p.type ? { name: p.name, type: this.real(p.type, env.frame) } : p), body: node.body, home });
  }
  notFinal(n) { return compileError(`local variables referenced from a lambda expression must be final or effectively final: ${n} changes`); }

  async makeRef(node, env) {
    const m = node.method, o = node.obj, val = v => ({ kind: 'Value', v });
    if (node.array) return new Fn({ native: async ([n]) => this.newArray(node.array, [this.coerce(n, 'int')]) });
    let obj;
    if (o.kind === 'Super') throw compileError('super:: is not supported here: use a lambda');
    if (o.kind === 'Var' && !this.lookup(o.name, env) && (this.classes[o.name] || NATIVE_CLASSES.has(o.name) || EXC[o.name] || STATIC_CLASSES.has(o.name))) obj = new ClassRef(o.name);
    else obj = await this.evalExpr(o, env);
    if (obj === null) throw this.nullError(o, `use ${m} of`);
    const call = (x, args) => this.evalMethodCall({ kind: 'MethodCall', obj: val(x), method: m, args: args.map(val) }, env);
    if (!(obj instanceof ClassRef)) return new Fn({ native: args => call(obj, args) });
    const c = obj.name;
    if (m === 'new') return new Fn({ native: args => this.evalNewObj({ typeName: c, args: args.map(val) }, env) });
    const mine = this.classes[c];
    if (mine && !this.methodsOf(c, m).length && !['toString', 'equals', 'hashCode', 'getClass'].includes(m) && !this.isA(c, 'Throwable')) throw compileError(`invalid method reference: cannot find symbol: method ${m}() in class ${c}`);
    const onObject = args => mine ? !this.methodsOf(c, m).some(x => x.mods.includes('static') && x.params.length === args.length) :
      c === 'String' ? !['valueOf', 'format', 'join', 'copyValueOf'].includes(m) : BOXES[c] ? /^(compareTo|equals|\w+Value)$/.test(m) : !['Math', 'Arrays', 'System', 'Collections'].includes(c);
    return new Fn({ native: args => {
      if (!onObject(args)) return call(obj, args);
      if (!args.length) throw compileError(`invalid method reference: non-static method ${m}() cannot be referenced from a static context`);
      if (args[0] === null) throw javaError('NullPointerException');
      if (mine && !(args[0] instanceof Obj && this.isA(args[0].cls, c))) throw bad(kind(args[0]), c);
      return call(args[0], args.slice(1));
    } });
  }

  // run a function. An object of a class that implements the interface works as well
  async callFn(f, args) {
    if (f instanceof Obj) return this.callOn(f, FUNC[this.funcOf(f)][0], args, this._lastEnv);
    const { method, params, ret } = f.sig;
    this.step();
    if (args.length !== params.length) throw compileError(`method ${method} in ${f.cls} needs ${params.length} argument${params.length === 1 ? '' : 's'} but was given ${args.length}`);
    args = args.map((a, i) => params[i] ? this.coerce(a, params[i]) : a);
    if (++this.depth > 6000) throw javaError('StackOverflowError');
    let v, node, env = f.home;
    if (f.native) v = await f.native(args);
    else {
      env = new Env(f.home);
      f.params.forEach((p, i) => { const t = p.type && p.type !== 'var' ? p.type : params[i] || 'Object'; env.declare(p.name, t, this.coerce(args[i], t)); });
      if (f.body.kind === 'Block') {
        const r = await this.execBlock(f.body, env);
        if (ret === 'void' && r && r.v !== undefined) throw compileError('incompatible types: bad return type in lambda expression: unexpected return value');
        if (ret !== 'void' && (!r || r.v === undefined)) throw compileError('incompatible types: bad return type in lambda expression: missing return value');
        if (r) { v = r.v; node = r.node; env = r.env; }
      } else {
        if (ret === 'void' && !['Assign', 'PreInc', 'PostInc', 'MethodCall', 'Call', 'NewObj'].includes(f.body.kind)) throw compileError('incompatible types: bad return type in lambda expression: the body must do something, such as calling a method');
        v = await this.evalExpr(f.body, env); node = f.body;
      }
    }
    this.depth--;
    if (ret === 'void') return undefined;
    if (v === undefined) throw compileError(`incompatible types: bad return type in lambda expression: void cannot be converted to ${ret ? showType(ret) : 'a value'}`);
    return ret ? this.coerce(v, ret, node, env) : v;
  }
  funcOf(obj) { for (const c of this.chain(obj.cls)) for (const i of c.ifaces) if (FUNC[i] && !this.classes[i]) return i; return null; }

  // f.apply(x), and the methods that make a new function out of f
  async fnMethod(f, name, args, env) {
    if (this.classes[f.cls]) return this.callOn(f, name, args, env);
    if (name === f.sig.method) return this.callFn(f, args);
    const t = f.targs, a = args[0], run = (g, x) => this.callFn(g, x), key = f.cls + '.' + name + args.length;
    if (/^Comparator\.(reversed|thenComparing)/.test(key)) {
      if (f.loose) throw compileError(`cannot find symbol: Java does not know the type of the lambda before .${name}(): write it, as in (Learner x) -> ..., or use a method reference such as Learner::getName`);
      if (key === 'Comparator.reversed0') return this.ready('Comparator', ([x, y]) => run(f, [y, x]), { targs: t });
      const next = name === 'thenComparing' && args.length === 1 && (a instanceof Obj || (a instanceof Fn && (a.cls === 'Comparator' || (a.params && a.params.length === 2)))) ? this.func(a, 'Comparator', [t[0]]) : this.byKey(name.replace('thenC', 'c'), args, t[0]);
      return this.ready('Comparator', async ([x, y]) => await run(f, [x, y]) || run(next, [x, y]), { targs: t });
    }
    if (/^(Bi)?Consumer\.andThen1$/.test(key)) { const g = this.func(a, f.cls, t); return this.ready(f.cls, async x => { await run(f, x); await run(g, x); }, { targs: t }); }
    if (/^((Bi)?Function|(Unary|Binary)Operator)\.andThen1$/.test(key)) { const g = this.func(a, 'Function'); return this.ready(/^B/.test(f.cls) ? 'BiFunction' : 'Function', async x => run(g, [await run(f, x)])); }
    if (/^(Function|UnaryOperator)\.compose1$/.test(key)) { const g = this.func(a, 'Function'); return this.ready('Function', async x => run(f, [await run(g, x)])); }
    if (/Predicate\.negate0$/.test(key)) return this.ready(f.cls, async x => !await run(f, x), { targs: t, sig: f.sig });
    if (/Predicate\.(and|or)1$/.test(key)) { const g = this.func(a, f.cls, t); return this.ready(f.cls, async x => name === 'and' ? await run(f, x) && await run(g, x) : await run(f, x) || await run(g, x), { targs: t, sig: f.sig }); }
    return this.objectMethod(f, name, args, env);
  }
  // Comparator.comparing(Learner::getName), comparingInt(...), comparingDouble(...)
  byKey(name, args, type) {
    const num = /^comparing(Int|Double|Long)$/.exec(name), order = args.length === 2 && !num ? this.func(args[1], 'Comparator') : null;
    if ((!num && name !== 'comparing') || !args.length || args.length > (num ? 1 : 2)) throw noSymbol(`method ${name}(${args.map(kind).join(',')}) in class Comparator`);
    const f = args[0], key = f instanceof Fn && f.sig ? f : this.func(f, num ? `To${num[1]}Function` : 'Function', num ? [type] : []);
    if (!num && !(key instanceof Fn && key.sig.method === 'apply')) throw bad(kind(key), 'Function');
    return this.ready('Comparator', async ([a, b]) => { const x = await this.callFn(key, [a]), y = await this.callFn(key, [b]); return order ? this.callFn(order, [x, y]) : Math.sign(await this.compare(x, y)); },
      { targs: type ? [type] : [], loose: !type && f instanceof Fn && !!f.params && f.params.some(p => !p.type) });
  }
  comparators(cls, name, args, no) {
    const key = name + args.length, natural = back => this.ready('Comparator', ([a, b]) => back ? this.compare(b, a) : this.compare(a, b));
    if (cls === 'Map.Entry') {
      const part = { comparingByKey: 'k', comparingByValue: 'v' }[name], order = args.length ? this.func(args[0], 'Comparator') : natural(false);
      if (!part || args.length > 1) throw no();
      return this.ready('Comparator', ([a, b]) => this.callFn(order, [a.e[part], b.e[part]]));
    }
    if (cls !== 'Comparator') { if (key === 'identity0') return this.ready(cls, async ([x]) => x); throw no(); }
    if (key === 'naturalOrder0' || key === 'reverseOrder0') return natural(name === 'reverseOrder');
    return this.byKey(name, args);
  }

  primitive(t) { return ['int', 'long', 'double', 'float', 'char', 'boolean', 'short', 'byte'].includes(t); }
  bool(v) { if (typeof v !== 'boolean') throw bad(kind(v), 'boolean'); return v; }

  // ── Statements ───────────────────────────────────────────────────────────
  async execBlock(block, env) {
    for (const s of block.stmts) { const r = await this.execStmt(s, env); if (r) return r; }
  }

  async execStmt(node, env) {
    this.step();
    switch (node.kind) {
      case 'Block':    return this.execBlock(node, new Env(env));
      case 'VarDecl':
        for (const d of node.decls) {
          if (env.find(d.name)) throw compileError(`variable ${d.name} is already defined`);
          const T = this.real(d.type, env.frame), tv = d.init && this.primitive(T) && this.tvar(d.init, env);
          if (tv) throw bad(tv, T);
          const v = d.init ? this.coerce(await this.evalExpr(d.init, env), T, d.init, env) : undefined;
          if (!d.init) this.coerce(this.defaultVal(T), T);
          const x = env.declare(d.name, T === 'var' ? (Array.isArray(v) ? v.t : kind(v)) : T, v, !!node.final);
          if (typeof d.type === 'string' && d.type[0] === "'") x.tv = d.type.slice(1);
        }
        return;
      case 'ExprStmt': await this.evalExpr(node.expr, env); return;
      case 'If':
        if (this.bool(await this.evalExpr(node.cond, env))) return this.execStmt(node.then, new Env(env));
        return node.els ? this.execStmt(node.els, new Env(env)) : undefined;
      case 'For': {
        const scope = new Env(env);
        if (node.init) await this.execStmt(node.init, scope);
        while (true) {
          this.step();
          if (node.cond && !this.bool(await this.evalExpr(node.cond, scope))) return;
          const r = await this.execStmt(node.body, new Env(scope));
          if (r === BREAK) return;
          if (r && r !== CONTINUE) return r;
          for (const u of node.update) await this.evalExpr(u, scope);
        }
      }
      case 'ForEach': {
        const arr = await this.evalExpr(node.iter, env);
        if (arr === null) throw javaError('NullPointerException');
        if (arr instanceof Coll) {
          if (isMap(arr.cls)) throw compileError('for-each not applicable to a ' + arr.cls + ': use its keySet(), values() or entrySet()');
          for (const next = this.walk(arr); next.more();) {
            this.step();
            const scope = new Env(env);
            this.declare(scope, node.name, node.type, next.next(), node.iter);
            const r = await this.execStmt(node.body, scope);
            if (r === BREAK) return;
            if (r && r !== CONTINUE) return r;
          }
          return;
        }
        if (arr instanceof Obj && this.isA(arr.cls, 'Iterable')) {           // a class of the learner's own with iterator()
          const it = await this.callOn(arr, 'iterator', [], env), ask = (o, m) => this.evalMethodCall({ kind: 'MethodCall', obj: { kind: 'Value', v: o }, method: m, args: [] }, env);
          while (await ask(it, 'hasNext')) {
            this.step();
            const scope = new Env(env);
            this.declare(scope, node.name, node.type, await ask(it, 'next'), node.iter);
            const r = await this.execStmt(node.body, scope);
            if (r === BREAK) return;
            if (r && r !== CONTINUE) return r;
          }
          return;
        }
        if (!Array.isArray(arr)) throw compileError('for-each not applicable to expression type: ' + kind(arr) + ' is not an array');
        for (let i = 0; i < arr.length; i++) {
          this.step();
          const scope = new Env(env);
          this.declare(scope, node.name, node.type, arr[i]);
          const r = await this.execStmt(node.body, scope);
          if (r === BREAK) return;
          if (r && r !== CONTINUE) return r;
        }
        return;
      }
      case 'While': case 'DoWhile': {
        let first = node.kind === 'DoWhile';
        while (first || this.bool(await this.evalExpr(node.cond, env))) {
          first = false;
          this.step();
          const r = await this.execStmt(node.body, new Env(env));
          if (r === BREAK) return;
          if (r && r !== CONTINUE) return r;
        }
        return;
      }
      case 'Return':   return { k: 'return', v: node.val ? await this.evalExpr(node.val, env) : undefined, node: node.val, env };
      case 'Break':    return BREAK;
      case 'Continue': return CONTINUE;
      case 'Switch': {
        const val = await this.evalExpr(node.expr, env), scope = new Env(env);
        if (val === null) throw javaError('NullPointerException');
        let start = -1;
        for (let i = 0; i < node.cases.length && start < 0; i++) if (!node.cases[i].isDefault && same(val, await this.evalExpr(node.cases[i].val, env))) start = i;
        if (start < 0) start = node.cases.findIndex(c => c.isDefault);
        if (start < 0) return;
        for (const c of node.cases.slice(start)) for (const s of c.stmts) {
          const r = await this.execStmt(s, scope);
          if (r === BREAK) return;
          if (r) return r;
        }
        return;
      }
      case 'Try':      return this.execTry(node, env);
      case 'Throw': {
        const v = await this.evalExpr(node.expr, env);
        if (v === null) throw javaError('NullPointerException');
        if (!(v instanceof Obj) || !this.isA(v.cls, 'Throwable')) throw bad(kind(v), 'Throwable');
        if (node.expr.kind === 'NewObj') this.mayThrow(v.cls, env);
        const msg = await this.callOn(v, 'getMessage', [], env);
        throw { message: msg === null ? v.cls : `${v.cls}: ${msg}`, jex: v };
      }
    }
    throw { message: `Unknown statement: ${node.kind}` };
  }

  async execTry(node, env) {
    let result, error = null;
    const depth = this.depth, body = new Env(env);
    if (node.catches.length) body.catches = node.catches.flatMap(c => c.exTypes);
    try { result = await (node.resources.length ? this.withResources(node, body) : this.execBlock(node.body, body)); }
    catch (raw) {
      const e = this.asJava(raw);
      error = e; this.depth = depth;
      const c = e && e.jex && node.catches.find(c => c.exTypes.some(t => { if (!this.classes[t] && !EXC[t]) throw noSymbol(`class ${t}`); return this.isA(e.jex.cls, t); }));
      if (c) {
        error = null;
        const scope = new Env(env);
        scope.declare(c.exName, c.exTypes.length === 1 ? c.exTypes[0] : 'Exception', e.jex);
        try { result = await this.execBlock(c.body, scope); } catch (e2) { error = this.asJava(e2); }
      }
    }
    // finally also runs after a return or an uncaught exception, but not after Stop or a mistake in the code
    if (node.fin && (!error || error.jex)) { const r = await this.execBlock(node.fin, new Env(env)); if (r) return r; }
    if (error) throw error;
    return result;
  }

  // try (...): whatever happens in the block, close what was opened, the last one first
  async withResources(node, env) {
    const opened = [];
    let result, error = null;
    try {
      for (const r of node.resources) {
        const v = await this.evalExpr(r.init, env);
        if (v !== null && !((v instanceof Obj || v instanceof Native) && this.isA(v.cls, 'AutoCloseable'))) throw bad(kind(v), 'AutoCloseable');
        if (r.name) this.declare(env, r.name, r.type, v, r.init, true);
        if (v !== null) opened.push(v);
      }
      result = await this.execBlock(node.body, new Env(env));
    } catch (e) { error = this.asJava(e); }
    if (!error || error.jex) for (const v of opened.reverse()) {
      try { await this.evalMethodCall({ kind: 'MethodCall', obj: { kind: 'Value', v }, method: 'close', args: [] }, env); } catch (e) { error = error || this.asJava(e); }
    }
    if (error) throw error;
    return result;
  }

  // ── Expressions ──────────────────────────────────────────────────────────
  async evalExpr(node, env) {
    this.step();
    switch (node.kind) {
      case 'Literal': return node.val;
      case 'Paren':   return this.evalExpr(node.expr, env);
      case 'Var':     return this.evalVar(node.name, env);
      case 'This':    if (!env.frame.self) throw compileError('non-static variable this cannot be referenced from a static context'); return env.frame.self;
      case 'BinOp':   return this.evalBinOp(node, env);
      case 'Unary': {
        const v = await this.evalExpr(node.expr, env);
        if (node.op === '!') return !this.bool(v);
        if (!isNum(v)) throw compileError(`bad operand type ${kind(v)} for unary operator '${node.op}'`);
        if (node.op === '+') return v instanceof Chr ? v.code : v;
        return v instanceof Dbl ? new Dbl(-v.v, v.f) : typeof v === 'bigint' ? BigInt.asIntN(64, -v) : -num(v) | 0;
      }
      case 'Cast':    return this.evalCast(await this.evalExpr(node.expr, env), node.type);
      case 'InstanceOf': {
        const v = await this.evalExpr(node.expr, env);
        return v === null ? false : v instanceof Obj || v instanceof Native ? this.isA(v.cls, node.type) : showType(node.type) === 'Object' || kind(v) === (BOXES[node.type] || showType(node.type));
      }
      case 'Ternary': {
        const yes = this.bool(await this.evalExpr(node.cond, env)), v = await this.evalExpr(yes ? node.then : node.els, env);
        const other = this.literalKind(yes ? node.els : node.then);     // b ? 1 : 2.5 is always a double
        return other === 'double' && isNum(v) ? new Dbl(num(v)) : v;
      }
      case 'Assign': {
        const ref = await this.ref(node.left, env), old = node.op === TT.EQ ? null : this.read(ref);
        const r = await this.evalExpr(node.right, env);
        if (node.op === TT.EQ) return this.write(ref, this.coerce(r, ref.t, node.right, env));
        return this.write(ref, await this.update(node.op[0], old, r, ref.t));
      }
      case 'PreInc': case 'PostInc': {
        const ref = await this.ref(node.expr, env), old = this.read(ref);
        if (!isNum(old)) throw compileError(`bad operand type ${kind(old)} for unary operator '${node.op}'`);
        const now = this.write(ref, castNum(arith(node.op[0], old, 1), BOXES[ref.t] || ref.t));
        return node.kind === 'PreInc' ? now : old;
      }
      case 'Field':   return this.read(await this.ref(node, env));
      case 'Index':   return this.read(await this.ref(node, env));
      case 'MethodCall': return this.evalMethodCall(node, env);
      case 'Call':    return this.evalCall(node, env);
      case 'CtorCall': throw compileError(`call to ${node.which} must be the first statement in a constructor`);
      case 'Super':   throw compileError("'.' expected after super");
      case 'NewArray': {
        const dims = [];
        for (const d of node.dims) dims.push(d ? this.coerce(await this.evalExpr(d, env), 'int') : null);
        for (const d of dims) if (d !== null && d < 0) throw javaError('NegativeArraySizeException', String(d));
        return this.newArray(node.type, dims);
      }
      case 'ArrayInit': {
        const el = elemType(node.type), items = [];
        if (typeof node.type !== 'object') throw compileError(`illegal initializer for ${node.type}`);
        for (const n of node.items) items.push(this.coerce(await this.evalExpr(n, env), el, n, env));
        return makeArr(items, node.type);
      }
      case 'NewObj':  return this.evalNewObj(node, env);
      case 'Lambda':  return this.makeLambda(node, env);
      case 'MethodRef': return this.makeRef(node, env);
      case 'Value':   return node.v;
    }
    throw { message: `Unknown expression: ${node.kind}` };
  }

  literalKind(n) { while (n.kind === 'Paren' || n.kind === 'Unary') n = n.expr; return n.kind === 'Cast' ? n.type : n.kind === 'Literal' ? kind(n.val) : null; }

  newArray(t, dims) {
    const el = elemType(t), a = [];
    for (let i = 0; i < dims[0]; i++) a.push(dims.length > 1 && dims[1] !== null ? this.newArray(el, dims.slice(1)) : this.defaultVal(el));
    return makeArr(a, t);
  }

  lookup(name, env) {
    const local = env.find(name);
    if (local) return local;
    const { cls, self } = env.frame;
    if (self && name in self.fields) { const f = self.fields[name]; if (f.mods.includes('private') && f.cls !== cls && this.outermost(f.cls) !== this.outermost(cls)) this.checkAccess(f, name, cls); return f; }
    for (let c = cls; c; c = this.classes[c].outer) {
      const s = this.findStatic(c, name);
      if (s) return s;
      if (!self && this.chain(c).some(k => k.fields.some(f => f.decls.some(d => d.name === name)))) throw compileError(`non-static variable ${name} cannot be referenced from a static context`);
    }
    return null;
  }
  evalVar(name, env) {
    const v = this.lookup(name, env);
    if (v) return this.read(v);
    if (this.classes[name] || STATIC_CLASSES.has(name)) return new ClassRef(name);
    throw noSymbol(`variable ${name}`);
  }

  // a place that can be read and written: a variable, a field or an array element
  async ref(node, env) {
    if (node.kind === 'Paren') return this.ref(node.expr, env);
    if (node.kind === 'Var') { const v = this.lookup(node.name, env); if (!v) throw noSymbol(`variable ${node.name}`); return v; }
    if (node.kind === 'Index') {
      const arr = await this.evalExpr(node.obj, env), idx = await this.evalExpr(node.idx, env);
      if (arr === null) throw this.nullError(node.obj, 'use an element of');
      if (!Array.isArray(arr)) throw compileError(`array required, but ${kind(arr)} found`);
      const i = this.coerce(idx, 'int');
      if (i < 0 || i >= arr.length) throw javaError('ArrayIndexOutOfBoundsException', `Index ${i} out of bounds for length ${arr.length}`);
      return { t: elemType(arr.t), get v() { return arr[i]; }, set v(x) { arr[i] = x; } };
    }
    if (node.kind === 'Field') {
      const f = node.field, self = node.obj.kind === 'Super' ? env.frame.self : null, obj = self || await this.evalExpr(node.obj, env);
      if (obj === null) throw this.nullError(node.obj, `read ${f} of`);
      if (Array.isArray(obj) && f === 'length') return { v: obj.length, t: 'int', fin: true, name: 'length' };
      if (obj instanceof ClassRef) {
        const s = this.classes[obj.name] ? this.findStatic(obj.name, f) : this.constant(obj.name, f);
        if (!s) throw this.classes[obj.name] && this.chain(obj.name).some(k => k.fields.some(x => x.decls.some(d => d.name === f))) ? compileError(`non-static variable ${f} cannot be referenced from a static context`) : noSymbol(`variable ${f}`);
        if (s.mods) this.checkAccess(s, f, env.frame.cls);
        return s;
      }
      if (obj instanceof Obj) {
        const e = obj.fields[f] || this.findStatic(obj.cls, f);
        if (e) { this.checkAccess(e, f, env.frame.cls); return e; }
      }
      throw noSymbol(`variable ${f}`);
    }
    throw compileError('unexpected type: a variable was expected before =');
  }
  constant(cls, name) {
    const c = { System: { out: new Native('PrintStream'), err: new Native('PrintStream'), in: new Native('InputStream') }, Map: { Entry: new ClassRef('Map.Entry') },
      Math: { PI: new Dbl(Math.PI), E: new Dbl(Math.E) },
      Integer: { MAX_VALUE: 2147483647, MIN_VALUE: -2147483648 }, Long: { MAX_VALUE: 9223372036854775807n, MIN_VALUE: -9223372036854775808n },
      Double: { MAX_VALUE: new Dbl(Number.MAX_VALUE), MIN_VALUE: new Dbl(Number.MIN_VALUE), POSITIVE_INFINITY: new Dbl(Infinity), NEGATIVE_INFINITY: new Dbl(-Infinity), NaN: new Dbl(NaN) } }[cls];
    return c && name in c ? { v: c[name], t: 'Object', fin: true, name } : null;
  }
  read(ref) { if (ref.v === undefined) throw compileError(`variable ${ref.name} might not have been initialized`); return ref.v; }
  write(ref, v) {
    if (ref.fin && !(ref.v === undefined || ref.unset)) throw compileError(`cannot assign a value to final variable ${ref.name}`);
    if (ref.captured) throw this.notFinal(ref.name);
    if (ref.v !== undefined) ref.changed = true;
    if (ref.unset) ref.unset = false;
    ref.v = v; return v;
  }
  nullError(node, what) {
    const name = node.kind === 'Var' ? node.name : node.kind === 'Field' ? node.field : null;
    return javaError('NullPointerException', name ? `Cannot ${what} "${name}" because "${name}" is null` : null);
  }

  // x += y keeps the type of x, as Java does
  async update(op, old, r, t) {
    if (op === '+' && (t === 'String' || typeof old === 'string')) return await this.str(old) + await this.str(r);
    return castNum(arith(op, old, r), BOXES[t] || t);
  }

  async evalBinOp(node, env) {
    const op = node.op;
    if (op === '&&') return this.bool(await this.evalExpr(node.left, env)) && this.bool(await this.evalExpr(node.right, env));
    if (op === '||') return this.bool(await this.evalExpr(node.left, env)) || this.bool(await this.evalExpr(node.right, env));
    const l = await this.evalExpr(node.left, env), early = op === '+' && (l instanceof Obj || l instanceof Coll) ? await this.str(l) : null;   // text first: the right side may change the object
    const r = await this.evalExpr(node.right, env);
    if (early !== null && typeof r === 'string') return early + r;
    if (l === undefined || r === undefined) throw compileError("'void' type not allowed here");
    if (op === '==') return same(l, r);
    if (op === '!=') return !same(l, r, '!=');
    if (op === '+' && (typeof l === 'string' || typeof r === 'string' || (l === null && r === null))) return await this.str(l) + await this.str(r);
    const tv = this.generic && (this.tvar(node.left, env) || this.tvar(node.right, env));
    if (tv) throw compileError(`bad operand types for binary operator '${op}': Java does not know that ${tv} is a number${op.length < 3 && '<>='.includes(op[0]) ? '. Use compareTo()' : ''}`);
    if (['<', '>', '<=', '>='].includes(op)) {
      if (!isNum(l) || !isNum(r)) throw compileError(`bad operand types for binary operator '${op}': ${kind(l)} and ${kind(r)}`);
      const big = typeof l === 'bigint' && typeof r === 'bigint', a = big ? l : num(l), b = big ? r : num(r);
      return op === '<' ? a < b : op === '>' ? a > b : op === '<=' ? a <= b : a >= b;
    }
    return arith(op, l, r);
  }

  evalCast(v, t) {
    if (open(t)) return v;                                 // (T) x is not checked
    if (v instanceof Coll) { const r = rawType(t); if (this.isA(v.cls, r)) return v; throw javaError('ClassCastException', `class ${v.cls} cannot be cast to class ${showType(r)}`); }
    if (['int', 'long', 'double', 'float', 'char', 'short', 'byte'].includes(t)) return castNum(v, t);
    if (t === 'boolean') return typeof v === 'boolean' ? v : this.coerce(v, t);
    if (v === null || t === 'Object') return v;
    if (v instanceof Obj) {
      const r = rawType(t);
      if (!this.classes[r] && !EXC[r] && !NATIVE_CLASSES.has(r)) throw noSymbol(`class ${showType(r)}`);
      if (this.isA(v.cls, r)) return v;
      throw javaError('ClassCastException', `class ${v.cls} cannot be cast to class ${showType(r)}`);
    }
    return this.coerce(v, t);
  }

  // ── Calling methods ──────────────────────────────────────────────────────
  async evalArgs(nodes, env) {
    const args = [];
    for (const a of nodes) { const v = await this.evalExpr(a, env); if (v === undefined) throw compileError("'void' type not allowed here"); args.push(v); }
    return args;
  }

  // the overload whose parameters fit the arguments best
  pick(list, args, label, self) {
    const types = self && this.classes[self.cls] ? this.mapOf(self) : null, T = (m, i) => types && open(m.params[i].type) ? fill(m.params[i].type, m.tparams && m.tparams.length ? Object.fromEntries(Object.entries(types[m.cls] || {}).filter(([n]) => !m.tparams.some(p => p.name === n))) : types[m.cls]) : m.params[i].type;
    let best = null, low = Infinity;
    for (const m of list) {
      if (m.params.length !== args.length) continue;
      let score = 0;
      for (let i = 0; i < args.length && score < Infinity; i++) {
        const t = T(m, i);
        try { this.coerce(args[i], t); } catch (e) { score = Infinity; break; }
        const k = kind(args[i]), order = ['char', 'int', 'long', 'float', 'double'];
        if (k === showType(t) || args[i] === null) continue;
        score += order.includes(k) && order.includes(t) ? order.indexOf(t) - order.indexOf(k) : t === 'Object' || (typeof t === 'string' && t[0] === "'") ? 50 : args[i] instanceof Obj ? 1 + Math.max(0, this.chain(k).findIndex(c => c.name === t)) : 10;
      }
      if (score < low) { low = score; best = m; }
    }
    if (best) return best;
    const given = args.map(kind).join(',') || 'no arguments';
    if (list.length === 1) {
      const p = list[0].params;
      if (p.length === args.length) p.forEach((x, i) => this.coerce(args[i], T(list[0], i)));   // says exactly which type is wrong
      throw compileError(`${label} needs (${p.map(x => showType(x.type)).join(',')}) but was given ${given}`);
    }
    throw compileError(`no suitable method found for ${label} with ${given}`);
  }

  async invoke(m, args, self) {
    if (!m.body && self instanceof Fn) return this.callFn(self, args);
    if (!m.body) throw compileError(`abstract method ${m.name}() cannot be called directly`);
    if (++this.depth > 6000) throw javaError('StackOverflowError');
    const env = new Env(null, { cls: m.cls, self, throws: m.throws, tparams: m.tparams, binds: this.infer(m, args) });
    m.params.forEach((p, i) => this.declare(env, p.name, p.type, args[i] === undefined ? null : args[i]));
    const r = await this.execBlock(m.body, env);
    this.depth--;
    if (m.type === 'void') { if (r && r.v !== undefined) throw compileError('incompatible types: unexpected return value'); return undefined; }
    if (!r || r.v === undefined) throw compileError(`missing return statement in ${m.name}()`);
    return this.coerce(r.v, this.real(m.type, env.frame), r.node, r.env);
  }

  // name(args) with nothing in front of it
  async evalCall(node, env) {
    const args = await this.evalArgs(node.args, env), { cls, self } = env.frame;
    for (let c = cls; c; c = this.classes[c].outer) {
      const list = this.methodsOf(c === cls && self ? self.cls : c, node.name).filter(m => !m.mods.includes('private') || m.cls === c);
      if (!list.length) continue;
      const m = this.pick(list, args, node.name + '()', c === cls ? self : null);
      for (const t of m.throws) this.mayThrow(t, env);
      if (m.mods.includes('static')) return this.invoke(m, args, null);
      if (!self || c !== cls) throw compileError(`non-static method ${node.name}() cannot be referenced from a static context`);
      return this.invoke(m, args, self);
    }
    if (self) return this.objectMethod(self, node.name, args, env);
    throw noSymbol(`method ${node.name}(${args.map(kind).join(',')})`);
  }

  // a method on an object, using the object's own version (polymorphism)
  async callOn(obj, name, args, env, from = obj.cls) {
    const list = this.methodsOf(from, name).filter(m => !m.mods.includes('private') || m.cls === env.frame.cls || !this.methodsOf(from, name).some(x => !x.mods.includes('private')));
    if (!list.length && obj instanceof Obj && this.funcOf(obj) && !['toString', 'equals', 'hashCode', 'getClass'].includes(name)) {      // new ByMark().reversed()
      const t = this.funcOf(obj); return this.fnMethod(this.ready(t, x => this.callOn(obj, FUNC[t][0], x, env)), name, args, env);
    }
    if (!list.length) return this.objectMethod(obj, name, args, env);
    const m = this.pick(list, args, name + '()', obj);
    this.checkAccess(m, name + '()', env.frame.cls);
    for (const t of m.throws) this.mayThrow(t, env);
    return this.invoke(m, args, m.mods.includes('static') ? null : obj);
  }

  // methods every object has, and those of exceptions
  async objectMethod(obj, name, args, env) {
    const isExc = this.isA(obj.cls, 'Throwable');
    if (isExc && (name === 'getMessage' || name === 'getLocalizedMessage')) return obj.msg;
    if (isExc && name === 'getCause') return null;
    if (isExc && name === 'printStackTrace') { this.output(await this.str(obj)); return undefined; }
    if (name === 'toString') {
      if (!isExc) return `${obj.cls}@${this.hash(obj).toString(16)}`;
      const m = await this.callOn(obj, 'getMessage', [], env || this._lastEnv);
      return this.fullName(obj.cls) + (m === null ? '' : ': ' + m);
    }
    if (name === 'equals' && args.length === 1) return obj === args[0];
    if (name === 'hashCode') return this.hash(obj);
    if (name === 'forEach' && args.length === 1 && this.isA(obj.cls, 'Iterable')) {
      const f = this.func(args[0], 'Consumer');
      const it = await this.callOn(obj, 'iterator', [], env), ask = m => this.evalMethodCall({ kind: 'MethodCall', obj: { kind: 'Value', v: it }, method: m, args: [] }, env);
      while (await ask('hasNext')) await this.callFn(f, [await ask('next')]);
      return undefined;
    }
    if (name === 'getClass') { const c = new Native('Class'); c.of = obj.cls; return c; }
    throw noSymbol(`method ${name}(${args.map(kind).join(',')}) in class ${obj.cls}`);
  }
  fullName(c) { return this.classes[c] || !EXC[c] ? c : EXC[c][1] + '.' + c; }
  hash(o) { this.hashes = this.hashes || new WeakMap(); if (!this.hashes.has(o)) this.hashes.set(o, Math.floor(0x10000000 + Math.random() * 0x60000000)); return this.hashes.get(o); }

  async evalMethodCall(node, env) {
    const name = node.method;
    if (node.obj.kind === 'Super') {
      const args = await this.evalArgs(node.args, env), { cls, self } = env.frame;
      if (!self) throw compileError('non-static variable super cannot be referenced from a static context');
      const c = this.classes[cls], up = this.classes[c.superName] ? c.superName : c.ifaces.find(i => this.methodsOf(i, name).length);
      return up ? this.callOn(self, name, args, env, up) : this.objectMethod(self, name, args, env);
    }
    const obj = await this.evalExpr(node.obj, env), args = await this.evalArgs(node.args, env);
    if (obj === null) throw this.nullError(node.obj, `call ${name}() on`);
    const tv = this.tvar(node.obj, env);
    if (tv) this.checkTvar(tv, name, env);
    if (obj === undefined) throw compileError('void cannot be dereferenced');
    if (obj instanceof ClassRef) {
      if (!this.classes[obj.name]) return this.staticMethod(obj.name, name, args);
      const m = this.pick(this.methodsOf(obj.name, name).length ? this.methodsOf(obj.name, name) : (() => { throw noSymbol(`method ${name}() in class ${obj.name}`); })(), args, name + '()');
      this.checkAccess(m, name + '()', env.frame.cls);
      if (!m.mods.includes('static')) throw compileError(`non-static method ${name}() cannot be referenced from a static context`);
      for (const t of m.throws) this.mayThrow(t, env);
      return this.invoke(m, args, null);
    }
    if (typeof obj === 'string') return this.stringMethod(obj, name, args);
    if (obj instanceof Obj) return this.callOn(obj, name, args, env);
    if (obj instanceof Coll) return this.collMethod(obj, name, args, node, env);
    if (obj instanceof Fn) return this.fnMethod(obj, name, args, env);
    if (obj instanceof Native) return this.nativeMethod(obj, name, args, env);
    if (Array.isArray(obj)) {
      if (name === 'clone') return makeArr(obj.slice(), obj.t);
      if (name === 'equals') return obj === args[0];
      if (name === 'toString') return this.arrName(obj);
      throw noSymbol(`method ${name}() for an array${name === 'length' ? ' (use .length without brackets)' : ''}`);
    }
    if (name === 'equals') return kind(obj) === kind(args[0]) && same(obj, args[0]);
    if (name === 'toString') return this.str(obj);
    if (name === 'compareTo') return Math.sign(num(obj) - num(args[0]));
    if (name === 'hashCode') return this.hashOf(obj);
    const to = { intValue: 'int', doubleValue: 'double', longValue: 'long', floatValue: 'float', charValue: 'char', booleanValue: 'boolean' }[name];
    if (to) return this.evalCast(obj, to);
    throw compileError(`${kind(obj)} cannot be dereferenced`);
  }

  async evalNewObj(node, env) {
    const args = await this.evalArgs(node.args, env), name = rawType(node.typeName);
    if (MAKES.has(name) && !this.classes[name]) { const T = typeArgs(this.real(node.typeName, env.frame)); return this.newColl(name, T.some(open) ? [] : T, args); }
    if ((COLL[name] || FUNC[name]) && !this.classes[name]) throw compileError(`${name} is abstract; cannot be instantiated`);
    if (this.classes[name]) {
      const c = this.classes[name];
      if (c.isAbstract) throw compileError(`${name} is abstract; cannot be instantiated`);
      const obj = new Obj(name), given = typeArgs(this.real(node.typeName, env.frame));
      if (given.length) { this.checkArgs(c, given); if (!given.some(open)) obj.targs = given; }
      else if (node.typeName.includes('<') && !c.tparams.length) throw compileError(`cannot infer type arguments for ${name}: ${name} does not take parameters`);
      const types = this.mapOf(obj);
      for (const k of this.chain(name).reverse()) for (const f of k.fields) if (!f.mods.includes('static'))
        for (const d of f.decls) obj.fields[d.name] = { v: this.defaultVal(d.type), t: fill(d.type, types[k.name]), open: open(d.type) ? d.type : null, tv: typeof d.type === 'string' && d.type[0] === "'" ? d.type.slice(1) : null, fin: f.mods.includes('final'), unset: true, mods: f.mods, cls: k.name, name: d.name };
      await this.construct(obj, name, args, env.frame.cls, env);
      return obj;
    }
    if (EXC[name]) { const o = new Obj(name); if (args.length) o.msg = typeof args[0] === 'string' || args[0] === null ? args[0] : await this.str(args[0]); return o; }
    if (FILES.has(name) || (name === 'Scanner' && args[0] instanceof Native && args[0].cls !== 'InputStream')) return this.openFile(name, args, env);
    if (name === 'Scanner') { const s = new Native(name); s.buf = typeof args[0] === 'string' ? args[0] : ''; s.fixed = typeof args[0] === 'string'; return s; }
    if (name === 'Random') { const r = new Native(name); r.seed = ((args.length ? BigInt(num(args[0])) : BigInt(Math.floor(Math.random() * 2 ** 47))) ^ 0x5DEECE66Dn) & ((1n << 48n) - 1n); return r; }
    if (name === 'String') return args.length ? (Array.isArray(args[0]) ? args[0].join('') : this.coerce(args[0], 'String')) : '';
    if (name === 'Object') return new Obj('Object');
    throw noSymbol(`class ${name}`);
  }

  async construct(obj, name, args, from, caller) {
    if (++this.depth > 6000) throw javaError('StackOverflowError');
    const c = this.classes[name], ctor = c.constructors.length ? this.pick(c.constructors, args, `constructor ${name}`, obj) : null;
    if (!ctor && args.length) throw compileError(`constructor ${name} needs no arguments but was given ${args.map(kind).join(',')}`);
    if (ctor) this.checkAccess({ mods: ctor.mods, cls: name }, `${name}()`, from);
    if (ctor && caller) for (const t of ctor.throws) this.mayThrow(t, caller);
    const env = new Env(null, { cls: name, self: obj, throws: ctor ? ctor.throws : [] });
    if (ctor) ctor.params.forEach((p, i) => this.declare(env, p.name, p.type, args[i]));
    let stmts = ctor ? ctor.body.stmts : [], call = stmts[0] && stmts[0].kind === 'ExprStmt' && stmts[0].expr.kind === 'CtorCall' ? stmts[0].expr : null;
    const given = call ? await this.evalArgs(call.args, env) : [];
    if (call) stmts = stmts.slice(1);
    if (call && call.which === 'this') await this.construct(obj, name, given, name);
    else {
      if (this.classes[c.superName]) await this.construct(obj, c.superName, given, name);
      else if (given.length) obj.msg = await this.strOrNull(given[0]);
      const fenv = new Env(null, { cls: name, self: obj, throws: ctor ? ctor.throws : [] });
      for (const f of c.fields) if (!f.mods.includes('static')) for (const d of f.decls) if (d.init) this.write(obj.fields[d.name], this.coerce(await this.evalExpr(d.init, fenv), obj.fields[d.name].t, d.init, fenv));
    }
    await this.execBlock({ stmts }, env);
    this.depth--;
  }

  // ── Text ─────────────────────────────────────────────────────────────────
  async strOrNull(v) { return v === null ? null : this.str(v); }
  async str(v) {
    if (v instanceof Obj) { const s = await this.callOn(v, 'toString', [], this._lastEnv); return s === null ? 'null' : s; }
    if (v instanceof Coll) {
      const out = [], self = x => x === v ? '(this Collection)' : this.str(x);
      for (const x of this.sorted(v)) out.push(isMap(v.cls) ? await self(x.k) + '=' + await self(x.v) : await self(v.set ? x.k : x));
      return isMap(v.cls) ? `{${out.join(', ')}}` : `[${out.join(', ')}]`;
    }
    if (v instanceof Native && v.cls === 'File') return v.path;
    if (v instanceof Native && v.cls.startsWith('Optional')) return v.has ? `${v.cls}[${await this.str(v.v)}]` : v.cls + '.empty';
    if (v instanceof Native && v.cls.endsWith('Statistics')) { const f = x => v.cls[0] === 'D' ? '%f' : '%d'; return v.cls + this.formatNow(`{count=%d, sum=${f()}, min=${f()}, average=%f, max=${f()}}`, [v.count, v.sum, v.min, v.average, v.max]); }
    if (v instanceof Native && v.cls === 'Map.Entry') return await this.str(v.e.k) + '=' + await this.str(v.e.v);
    return this.show(v);
  }
  arrName(v) { const code = { int: 'I', double: 'D', char: 'C', boolean: 'Z', long: 'J', float: 'F', short: 'S', byte: 'B' }[v.t.base]; return '['.repeat(v.t.arr) + (code || `L${v.t.base === 'String' ? 'java.lang.String' : v.t.base};`) + '@' + this.hash(v).toString(16); }
  show(v) {
    if (v === null || v === undefined) return 'null';
    if (v instanceof Dbl) return dblStr(v);
    if (Array.isArray(v)) return this.arrName(v);
    if (v instanceof Native) return v.cls === 'Class' ? 'class ' + this.fullName(v.of) : v.cls;
    return String(v);
  }
  formatNow(f, args) { return javaFormat(f, args, args.map(x => this.show(x))); }
  async format(args) {
    if (typeof args[0] !== 'string') throw bad(kind(args[0] ?? null), 'String');
    const rest = args.slice(1), strs = [];
    for (const a of rest) strs.push(await this.str(a));
    return javaFormat(args[0], rest, strs);
  }

  // for the variable inspector: the variables of main when the program ended
  variables() {
    const text = v => Array.isArray(v) ? '[' + v.slice(0, 8).map(text).join(', ') + (v.length > 8 ? ', ...' : '') + ']' :
      v instanceof Coll ? (l => (isMap(v.cls) ? '{' : '[') + l.slice(0, 8).map(x => isMap(v.cls) ? text(x.k) + '=' + text(x.v) : text(v.set ? x.k : x)).join(', ') + (l.length > 8 ? ', ...' : '') + (isMap(v.cls) ? '}' : ']'))(this.sorted(v)) :
      v instanceof Obj ? (Object.keys(v.fields).length ? v.cls + ' { ' + Object.values(v.fields).map(f => f.name + ' = ' + (f.v instanceof Obj ? f.v.cls : text(f.v))).join(', ') + ' }' : v.cls) : v === undefined ? 'no value yet' : this.show(v);
    const env = this._lastEnv, main = env && this.classes[env.frame.cls].methods.find(m => m.name === 'main');
    return env ? Object.values(env.vars).filter(x => !main.params[0] || x.name !== main.params[0].name).map(x => ({ name: x.name, type: showType(x.t), text: text(x.v) })) : [];
  }

  // ── ArrayList, HashMap and the other collections ─────────────────────────
  async newColl(name, targs, args) {
    const c = new Coll(name, targs), from = args[0]; c.set = isSet(name);
    if (from === null) throw javaError('NullPointerException');
    if (name === 'PriorityQueue') {
      const by = args.length === 2 ? args[1] : from, T = targs && targs.length ? [targs[0]] : [];
      if (args.length > 2) throw noSymbol(`constructor ${name}(${args.map(kind).join(',')})`);
      if (args.length && typeof from === 'number') { if (from < 1) throw javaError('IllegalArgumentException'); if (args.length === 1) return c; }
      if (by instanceof Coll) { if (isMap(by.cls)) throw bad(by.cls, name); if (!c.targs) c.targs = by.targs; c.cmp = by.cls === 'PriorityQueue' || by.cls === 'TreeSet' ? by.cmp : undefined; c.items = this.sorted(by).map(x => by.set ? x.k : x); await this.heapify(c); }
      else if (args.length) c.cmp = this.func(by, 'Comparator', T);
      return c;
    }
    if (typeof from === 'number' && name !== 'LinkedList' && !/^Tree/.test(name)) { if (from < 0) throw javaError('IllegalArgumentException', `Illegal ${name === 'ArrayList' ? 'Capacity' : 'initial capacity'}: ${from}`); while (c.cap < from) c.cap *= 2; if (from <= 8 && name !== 'ArrayList') { c.cap = 1; while (c.cap < from) c.cap *= 2; } }
    else if (from instanceof Coll) {
      if (isMap(name) !== isMap(from.cls)) throw bad(from.cls, name);
      if (!c.targs) c.targs = from.targs;
      const n = from.items.length, want = isMap(name) ? n / 0.75 + 1 : Math.max(Math.trunc(n / 0.75) + 1, 16);
      if (n) { c.cap = 1; while (c.cap < Math.trunc(want)) c.cap *= 2; }
      for (const x of this.sorted(from)) await (isMap(name) ? this.put(c, x.k, x.v) : this.addTo(c, from.set ? x.k : x));
    } else if (args.length === 1 && /^Tree/.test(name) && (from instanceof Fn || (from instanceof Obj && this.isA(from.cls, 'Comparator')))) c.cmp = this.func(from, 'Comparator', targs && targs.length ? [targs[0]] : []);
    else if (args.length) throw noSymbol(`constructor ${name}(${args.map(kind).join(',')})`);
    return c;
  }
  elem(c, v, i = 0, node) { return c.targs && c.targs[i] !== undefined && c.targs[i] !== '?' ? this.coerce(v, readType(c.targs[i]), node) : v; }

  async hashOf(v) {
    if (v === null) return 0;
    if (typeof v === 'string') return this.stringMethod(v, 'hashCode', []);
    if (typeof v === 'boolean') return v ? 1231 : 1237;
    if (typeof v === 'bigint') return Number(BigInt.asIntN(32, v ^ (BigInt.asUintN(64, v) >> 32n)));
    if (v instanceof Dbl) { const d = new DataView(new ArrayBuffer(8)); if (v.f) { d.setFloat32(0, v.v); return d.getInt32(0); } d.setFloat64(0, v.v); return d.getInt32(0) ^ d.getInt32(4); }
    if (isNum(v)) return num(v);
    if (v instanceof Obj) return this.callOn(v, 'hashCode', [], this._lastEnv);
    if (v instanceof Coll) {
      let h = isMap(v.cls) || v.set ? 0 : 1;
      for (const x of v.items) h = isMap(v.cls) ? (h + (await this.hashOf(x.k) ^ await this.hashOf(x.v))) | 0 : v.set ? (h + await this.hashOf(x.k)) | 0 : (Math.imul(31, h) + await this.hashOf(x)) | 0;
      return h;
    }
    return this.hash(v);
  }
  // a.equals(b)
  async equal(a, b) {
    if (a === null || b === null) return a === b;
    if (a instanceof Obj) return this.callOn(a, 'equals', [b], this._lastEnv);
    if (isNum(a) || typeof a !== 'object') return kind(a) === kind(b) && (isNum(a) ? num(a) === num(b) && (typeof a !== 'bigint' || a === b) : a === b);
    if (a === b) return true;
    if (!(a instanceof Coll) || !(b instanceof Coll) || isMap(a.cls) !== isMap(b.cls) || !!a.set !== !!b.set || a.items.length !== b.items.length) return false;
    for (let i = 0; i < a.items.length; i++) {
      const x = a.items[i];
      if (isMap(a.cls)) { const e = await this.entry(b, x.k); if (!e || !await this.equal(x.v, e.v)) return false; }
      else if (a.set ? !await this.entry(b, x.k) : !await this.equal(x, b.items[i])) return false;
    }
    return true;
  }
  // Java's natural order
  async compare(a, b) {
    this.step();
    if (a === null || b === null) throw javaError('NullPointerException');
    if (typeof a === 'string' && typeof b === 'string') return a < b ? -1 : a > b ? 1 : 0;
    if (isNum(a) && isNum(b)) return num(a) - num(b);
    if (a instanceof Obj && this.isA(a.cls, 'Comparable')) return this.callOn(a, 'compareTo', [b], this._lastEnv);
    if (typeof a === 'boolean' && typeof b === 'boolean') return a - b;
    throw compileError(`${kind(a)} has no order: let the class implement Comparable<${kind(a)}> and write compareTo()`);
  }
  order(a, b, by) { return by ? this.callFn(by, [a, b]) : this.compare(a, b); }
  async sortList(list, by) {                                   // a stable merge sort, as in Java
    if (list.length < 2) return list;
    const m = list.length >> 1, a = await this.sortList(list.slice(0, m), by), b = await this.sortList(list.slice(m), by), out = [];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) out.push(await this.order(a[i], b[j], by) <= 0 ? a[i++] : b[j++]);
    return out.concat(a.slice(i), b.slice(j));
  }
  // the order in which Java walks through it: a HashMap by hash, a TreeMap is kept sorted, the others as added
  sorted(c) {
    if (!/^Hash/.test(c.cls)) return c.items;
    const spot = e => (e.h ^ (e.h >>> 16)) & (c.cap - 1);
    return c.items.map((e, i) => [spot(e), i, e]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
  }
  async entry(c, k) {
    if (c.cls.startsWith('Tree')) { for (const e of c.items) if (!await this.order(k, e.k, c.cmp)) return e; return null; }
    for (const e of c.byHash.get(await this.hashOf(k)) || []) if (await this.equal(k, e.k)) return e;
    return null;
  }
  async put(c, k, v) {
    const old = await this.entry(c, k);
    if (old) { const was = old.v; old.v = v; return was; }
    if (c.cls.startsWith('Tree')) {
      await this.order(k, k, c.cmp);
      let i = 0; while (i < c.items.length && await this.order(c.items[i].k, k, c.cmp) < 0) i++;
      c.items.splice(i, 0, { k, v });
    } else {
      const h = await this.hashOf(k), e = { k, v, h };
      c.items.push(e); c.byHash.set(h, (c.byHash.get(h) || []).concat(e));
      while (c.items.length > c.cap * 0.75) c.cap *= 2;
    }
    c.mod++; return null;
  }
  drop(c, e) {
    c.items.splice(c.items.indexOf(e), 1); c.mod++;
    if (c.byHash.has(e.h)) c.byHash.set(e.h, c.byHash.get(e.h).filter(x => x !== e));
  }
  // PriorityQueue keeps a heap in c.items: the smallest is at the front, the rest is only partly sorted
  async heapUp(c, k, x) {
    const L = c.items;
    while (k > 0) { const up = (k - 1) >>> 1; if (await this.order(x, L[up], c.cmp) >= 0) break; L[k] = L[up]; k = up; }
    L[k] = x;
  }
  async heapDown(c, k, x) {
    const L = c.items, n = L.length;
    while (k < n >>> 1) {
      let i = 2 * k + 1;
      if (i + 1 < n && await this.order(L[i], L[i + 1], c.cmp) > 0) i++;
      if (await this.order(x, L[i], c.cmp) <= 0) break;
      L[k] = L[i]; k = i;
    }
    L[k] = x;
  }
  async heapify(c) { for (let i = (c.items.length >>> 1) - 1; i >= 0; i--) await this.heapDown(c, i, c.items[i]); }
  // gives back the item that moved to a place already passed, if any
  async heapRemove(c, i) {
    const L = c.items, last = L.pop(); c.mod++;
    if (i === L.length) return null;
    await this.heapDown(c, i, last);
    if (L[i] !== last) return null;
    await this.heapUp(c, i, last);
    return L[i] !== last ? { moved: last } : null;
  }
  async addTo(c, v) {
    if (c.cls === 'PriorityQueue') {
      if (v === null) throw javaError('NullPointerException');
      if (!c.items.length) await this.order(v, v, c.cmp);
      c.mod++; c.items.push(v); await this.heapUp(c, c.items.length - 1, v); return true;
    }
    if (!c.set) { c.items.push(v); c.mod++; return true; }
    if (await this.entry(c, v)) return false;
    await this.put(c, v, true); return true;
  }
  // one step at a time, with Java's error when the collection changes on the way
  walk(c) {
    if (c.cls === 'PriorityQueue') {
      let i = 0, mod = c.mod, last = -1, held; const again = [];
      return {
        more: () => i < c.items.length || again.length > 0,
        next: () => {
          if (c.mod !== mod) throw javaError('ConcurrentModificationException');
          if (i < c.items.length) return c.items[last = i++];
          last = -1; if (!again.length) throw javaError('NoSuchElementException');
          return (held = again.shift()).moved;
        },
        remove: async () => {
          if (last >= 0) { const m = await this.heapRemove(c, last); last = -1; if (m) again.push(m); else i--; }
          else if (held) { await this.heapRemove(c, c.items.indexOf(held.moved)); held = null; }
          else throw javaError('IllegalStateException');
          mod = c.mod;
        }
      };
    }
    const src = c.of || c, list = c.set || c.of ? this.sorted(c).slice() : null;
    let i = 0, mod = src.mod, last;
    return {
      more: () => c.cls === 'LinkedList' ? i < c.items.length : i !== (list ? list.length : c.items.length),
      next: () => {
        if (src.mod !== mod) throw javaError('ConcurrentModificationException');
        if (i >= (list ? list.length : c.items.length)) throw javaError('NoSuchElementException');
        last = i++; return list ? (c.set ? list[last].k : list[last]) : c.items[last];
      },
      remove: async () => {
        if (last === undefined) throw javaError('IllegalStateException');
        if (c.fixed && c.fixed !== 'view') throw javaError('UnsupportedOperationException');
        if (!list) { c.items.splice(last, 1); src.mod++; i = last; }
        else { const e = c.of ? c.entries[last] : list[last]; this.drop(src, e); }
        mod = src.mod; last = undefined;
      }
    };
  }
  // a list or set of values made from a map: keySet(), values(), entrySet()
  view(map, what) {
    const c = new Coll('ArrayList', map.targs && (what === 'keySet' ? [map.targs[0]] : what === 'values' ? [map.targs[1]] : [`Map.Entry<${map.targs.join(',')}>`]));
    c.entries = this.sorted(map).slice();
    c.items = c.entries.map(e => { if (what === 'keySet') return e.k; if (what === 'values') return e.v; const n = new Native('Map.Entry'); n.e = e; n.map = map; return n; });
    c.of = map; c.fixed = 'view'; c.cls = what === 'values' ? 'Collection' : 'Set';
    return c;
  }

  async collMethod(c, name, args, node, env) {
    const L = c.items, n = args.length, a = args[0], no = () => noSymbol(`method ${name}(${args.map(kind).join(',')}) in class ${c.cls}`);
    const at = (i, max = L.length - 1) => { i = this.coerce(i, 'int', node.args[0]); if (i < 0 || i > max) throw javaError('IndexOutOfBoundsException', max === L.length || c.cls === 'LinkedList' ? `Index: ${i}, Size: ${L.length}` : `Index ${i} out of bounds for length ${L.length}`); return i; };
    const coll = v => { if (v === null) throw javaError('NullPointerException'); if (!(v instanceof Coll) || isMap(v.cls)) throw bad(kind(v), 'Collection'); return this.sorted(v).map(x => v.set ? x.k : x); };
    const list = this.isA(c.cls, 'List');
    if (name === 'size' && !n) return L.length;
    if (name === 'isEmpty' && !n) return !L.length;
    if (name === 'toString' && !n) return this.str(c);
    if (name === 'hashCode' && !n) return this.hashOf(c);
    if (name === 'equals' && n === 1) return this.equal(c, a);
    if (name === 'getClass' && !n) { const k = new Native('Class'); k.of = c.cls; return k; }
    if (c.fixed && (c.fixed !== 'sized' || !['set'].includes(name)) && ['add', 'addAll', 'remove', 'removeAll', 'retainAll', 'clear', 'set', 'put', 'putAll', 'putIfAbsent'].includes(name)) {
      if (c.fixed === 'view') throw compileError(`${name}() on the keys or values of a map does not work here: change the map itself`);
      throw javaError('UnsupportedOperationException');
    }
    const T = c.targs || [];
    if (name === 'forEach' && n === 1) {
      const f = this.func(a, isMap(c.cls) ? 'BiConsumer' : 'Consumer', isMap(c.cls) ? [T[0], T[1]] : [T[0]]);
      if (!isMap(c.cls) && c.cls !== 'ArrayList') { for (const w = this.walk(c); w.more();) await this.callFn(f, [w.next()]); return undefined; }
      const mod = c.mod, items = isMap(c.cls) ? this.sorted(c).slice() : L;
      for (let i = 0; i < items.length && (c.mod === mod || /Hash/.test(c.cls)); i++) await this.callFn(f, isMap(c.cls) ? [items[i].k, items[i].v] : [items[i]]);
      if (c.mod !== mod) throw javaError('ConcurrentModificationException');
      return undefined;
    }
    if (c.cls === 'PriorityQueue') {
      const empty = () => { if (!L.length) throw javaError('NoSuchElementException'); }, take = async () => { const x = L[0], last = L.pop(); c.mod++; if (L.length) await this.heapDown(c, 0, last); return x; };
      switch (name + n) {
        case 'offer1': return this.addTo(c, this.elem(c, a, 0, node.args[0]));
        case 'peek0': return L.length ? L[0] : null;
        case 'element0': empty(); return L[0];
        case 'poll0': return L.length ? take() : null;
        case 'remove0': empty(); return take();
        case 'remove1': for (let i = 0; i < L.length; i++) if (await this.equal(a, L[i])) { await this.heapRemove(c, i); return true; } return false;
        case 'removeIf1': case 'removeAll1': case 'retainAll1': {
          const f = name === 'removeIf' ? this.func(a, 'Predicate', [T[0]]) : null, stay = []; if (!f) coll(a);
          for (const x of L) if (f ? !await this.callFn(f, [x]) : await this.collMethod(a, 'contains', [x], node, env) === (name === 'retainAll')) stay.push(x);
          const any = stay.length !== L.length; if (any) { L.splice(0, L.length, ...stay); c.mod++; await this.heapify(c); } return any;
        }
      }
    }
    if ((name === 'stream' || name === 'parallelStream') && !n && !isMap(c.cls)) return this.streamOf('Stream', coll(c));
    if (name === 'removeIf' && n === 1 && !isMap(c.cls)) {
      const f = this.func(a, 'Predicate', [T[0]]); let any = false;
      if (c.fixed === 'all') throw javaError('UnsupportedOperationException');
      for (const w = this.walk(c); w.more();) if (await this.callFn(f, [w.next()])) { await w.remove(); any = true; }
      return any;
    }
    if (name === 'clear' && !n) { L.length = 0; c.byHash.clear(); c.mod++; return undefined; }

    if (isMap(c.cls)) {
      const key = () => { if (a === null && c.cls === 'TreeMap') throw javaError('NullPointerException'); return this.entry(c, a); };
      switch (name + n) {
        case 'put2': return this.put(c, this.elem(c, a, 0, node.args[0]), this.elem(c, args[1], 1, node.args[1]));
        case 'putIfAbsent2': { const e = await key(); if (e && e.v !== null) return e.v; await this.put(c, this.elem(c, a), this.elem(c, args[1], 1)); return null; }
        case 'putAll1': if (!(a instanceof Coll) || !isMap(a.cls)) throw bad(kind(a), 'Map'); for (const e of this.sorted(a)) await this.put(c, this.elem(c, e.k), this.elem(c, e.v, 1)); return undefined;
        case 'get1': { const e = await key(); return e ? e.v : null; }
        case 'getOrDefault2': { const e = await key(); return e ? e.v : this.elem(c, args[1], 1, node.args[1]); }
        case 'containsKey1': return !!await key();
        case 'containsValue1': for (const e of L) if (await this.equal(a, e.v)) return true; return false;
        case 'remove1': { const e = await key(); if (!e) return null; this.drop(c, e); return e.v; }
        case 'computeIfAbsent2': { const f = this.func(args[1], 'Function', [T[0], T[1]]), e = await key(); if (e && e.v !== null) return e.v; const v = await this.callFn(f, [a]); if (v !== null) await this.put(c, this.elem(c, a), v); return v; }
        case 'compute2': case 'computeIfPresent2': {
          const f = this.func(args[1], 'BiFunction', [T[0], T[1], T[1]]), e = await key(), old = e ? e.v : null;
          if (old === null && name === 'computeIfPresent') return null;
          const v = await this.callFn(f, [a, old]);
          if (v !== null) await this.put(c, this.elem(c, a), v); else if (e) this.drop(c, e);
          return v;
        }
        case 'merge3': {
          const f = this.func(args[2], 'BiFunction', [T[1], T[1], T[1]]), e = await key(), now = this.elem(c, args[1], 1, node.args[1]);
          const v = e && e.v !== null ? await this.callFn(f, [e.v, now]) : now;
          if (v !== null) await this.put(c, this.elem(c, a), v); else this.drop(c, e);
          return v;
        }
        case 'replaceAll1': { const f = this.func(a, 'BiFunction', [T[0], T[1], T[1]]); for (const e of this.sorted(c).slice()) e.v = await this.callFn(f, [e.k, e.v]); return undefined; }
        case 'keySet0': case 'values0': case 'entrySet0': return this.view(c, name);
        case 'firstKey0': case 'lastKey0': if (c.cls !== 'TreeMap') break; if (!L.length) throw javaError('NoSuchElementException'); return L[name === 'firstKey' ? 0 : L.length - 1].k;
      }
      throw no();
    }

    switch (name + n) {
      case 'contains1': if (c.set) return !!await this.entry(c, a); for (const x of L) if (await this.equal(a, x)) return true; return false;
      case 'containsAll1': for (const x of coll(a)) if (!await this.collMethod(c, 'contains', [x], node, env)) return false; return true;
      case 'iterator0': { const it = new Native('Iterator'); it.walk = this.walk(c); return it; }
      case 'add1': return this.addTo(c, this.elem(c, a, 0, node.args[0]));
      case 'addAll1': { let any = false; for (const x of coll(a)) any = await this.addTo(c, this.elem(c, x)) || any; return any; }
      case 'removeAll1': case 'retainAll1': {
        const keep = name === 'retainAll', other = a, was = L.length; coll(a);
        for (const x of L.slice()) if (await this.collMethod(other, 'contains', [c.set ? x.k : x], node, env) !== keep) { if (c.set) this.drop(c, x); else L.splice(L.indexOf(x), 1); }
        if (L.length !== was) c.mod++; return L.length !== was;
      }
      case 'toArray0': return makeArr(coll(c), { base: 'Object', arr: 1 });
      case 'toArray1': if (!Array.isArray(a)) break; return makeArr(coll(c), a.t);
      case 'first0': case 'last0': if (c.cls !== 'TreeSet') break; if (!L.length) throw javaError('NoSuchElementException'); return L[name === 'first' ? 0 : L.length - 1].k;
      case 'remove1': {
        if (c.set) { const e = await this.entry(c, a); if (e) this.drop(c, e); return !!e; }
        if (!list) break;
        // remove(2) takes out place 2; remove("Sam") and remove(Integer.valueOf(2)) take out that item
        const arg = node.args[0], held = c.cls === 'LinkedList' && node.obj.kind === 'Var' ? rawType((this.lookup(node.obj.name, env) || {}).t) : '';
        const boxed = held === 'Queue' || held === 'Deque' ? true : arg.kind === 'Cast' ? !this.primitive(arg.type) : arg.kind === 'MethodCall' ? arg.method === 'valueOf' || (arg.method === 'get' && !(await this.evalExpr(arg.obj, env) instanceof Obj)) :
          arg.kind === 'Var' ? !this.primitive((this.lookup(arg.name, env) || {}).t) : false;
        if ((typeof a === 'number' || a instanceof Chr) && !boxed) { c.mod++; return L.splice(at(a), 1)[0]; }
        for (let i = 0; i < L.length; i++) if (await this.equal(a, L[i])) { L.splice(i, 1); c.mod++; return true; }
        return false;
      }
    }
    if (list) switch (name + n) {
      case 'get1': return L[at(a)];
      case 'set2': { const i = at(a), was = L[i]; L[i] = this.elem(c, args[1], 0, node.args[1]); return was; }
      case 'add2': L.splice(at(a, L.length), 0, this.elem(c, args[1], 0, node.args[1])); c.mod++; return undefined;
      case 'addAll2': L.splice(at(a, L.length), 0, ...coll(args[1]).map(x => this.elem(c, x))); c.mod++; return coll(args[1]).length > 0;
      case 'indexOf1': for (let i = 0; i < L.length; i++) if (await this.equal(a, L[i])) return i; return -1;
      case 'lastIndexOf1': for (let i = L.length; i--;) if (await this.equal(a, L[i])) return i; return -1;
      case 'subList2': {
        const [from, to] = args.map(x => this.coerce(x, 'int'));
        if (from < 0) throw javaError('IndexOutOfBoundsException', `fromIndex = ${from}`); if (to > L.length) throw javaError('IndexOutOfBoundsException', `toIndex = ${to}`); if (from > to) throw javaError('IllegalArgumentException', `fromIndex(${from}) > toIndex(${to})`);
        const s = new Coll('ArrayList', c.targs); s.items = L.slice(from, to); return s;
      }
      case 'sort1': {
        const by = a === null ? null : this.func(a, 'Comparator', [T[0]]);
        if (c.fixed === 'all') throw javaError('UnsupportedOperationException');
        L.splice(0, L.length, ...await this.sortList(L, by)); if (c.cls === 'ArrayList') c.mod++; return undefined;
      }
      case 'replaceAll1': { const f = this.func(a, 'UnaryOperator', [T[0]]); if (c.fixed === 'all') throw javaError('UnsupportedOperationException'); for (let i = 0; i < L.length; i++) L[i] = await this.callFn(f, [L[i]]); return undefined; }
    }
    if (c.cls === 'LinkedList') {                          // also a Queue and a Deque
      const first = () => { if (!L.length) throw javaError('NoSuchElementException'); }, item = () => this.elem(c, a, 0, node.args[0]);
      switch (name + n) {
        case 'getFirst0': case 'element0': first(); return L[0];
        case 'getLast0': first(); return L[L.length - 1];
        case 'peek0': case 'peekFirst0': return L.length ? L[0] : null;
        case 'peekLast0': return L.length ? L[L.length - 1] : null;
        case 'removeFirst0': case 'remove0': case 'pop0': first(); c.mod++; return L.shift();
        case 'removeLast0': first(); c.mod++; return L.pop();
        case 'poll0': case 'pollFirst0': if (!L.length) return null; c.mod++; return L.shift();
        case 'pollLast0': if (!L.length) return null; c.mod++; return L.pop();
        case 'addFirst1': case 'push1': case 'offerFirst1': L.unshift(item()); c.mod++; return name === 'offerFirst' ? true : undefined;
        case 'addLast1': case 'offerLast1': case 'offer1': L.push(item()); c.mod++; return name === 'addLast' ? undefined : true;
      }    }
    throw no();
  }

  async collections(cls, name, args, no) {
    const c = args[0], make = (items, fixed) => { const l = new Coll('ArrayList'); l.items = items; l.fixed = fixed; const k = new Set(items.map(kind)); if (k.size === 1 && !k.has('<null>')) l.targs = [Object.keys(BOXES).find(b => BOXES[b] === [...k][0]) || [...k][0]]; return l; };
    const items = args.length === 1 && Array.isArray(c) && !this.primitive(c.t.base) ? c.slice() : args;
    if (cls === 'Arrays') return make(items, 'sized');
    if (cls === 'List' && name === 'of') { if (items.includes(null)) throw javaError('NullPointerException'); return make(items, 'all'); }
    if (cls === 'List' && name === 'copyOf' && c instanceof Coll) return make(this.sorted(c).map(x => c.set ? x.k : x), 'all');
    if (cls !== 'Collections') throw no();
    if (name === 'reverseOrder' && args.length < 2) { const by = args.length ? this.func(c, 'Comparator') : null; return this.ready('Comparator', ([a, b]) => this.order(b, a, by)); }
    if (c === null) throw javaError('NullPointerException');
    if (!(c instanceof Coll) || isMap(c.cls)) throw no();
    const L = c.items, by = args.length === 2 && ['max', 'min', 'sort'].includes(name) && args[1] !== null ? this.func(args[1], 'Comparator', c.targs || []) : null, vals = this.sorted(c).map(x => c.set ? x.k : x), key = name + args.length;
    if (name === 'max' || name === 'min') { if (!L.length) throw javaError('NoSuchElementException'); let best = vals[0]; for (const v of vals.slice(1)) { const d = await this.order(v, best, by); if (name === 'max' ? d > 0 : d < 0) best = v; } return best; }
    if (key === 'frequency2') { let k = 0; for (const v of vals) if (await this.equal(v, args[1])) k++; return k; }
    if (!this.isA(c.cls, 'List')) throw no();
    if (c.fixed === 'all' && ['sort', 'reverse', 'shuffle', 'swap'].includes(name)) throw javaError('UnsupportedOperationException');
    if (name === 'sort') { L.splice(0, L.length, ...await this.sortList(L, by)); if (c.cls === 'ArrayList') c.mod++; return undefined; }
    if (key === 'reverse1') { L.reverse(); return undefined; }
    if (key === 'shuffle1' || key === 'shuffle2') {
      const rnd = args[1] || await this.evalNewObj({ typeName: 'Random', args: [] }, this._lastEnv);
      for (let i = L.length; i > 1; i--) { const j = await this.nativeMethod(rnd, 'nextInt', [i]); [L[i - 1], L[j]] = [L[j], L[i - 1]]; } return undefined;
    }
    if (key === 'swap3') { const [i, j] = args.slice(1).map(x => this.coerce(x, 'int')); for (const x of [i, j]) if (x < 0 || x >= L.length) throw javaError('IndexOutOfBoundsException', `Index ${x} out of bounds for length ${L.length}`); [L[i], L[j]] = [L[j], L[i]]; return undefined; }
    throw no();
  }

  // ── Text files ───────────────────────────────────────────────────────────
  // this.files holds the text of every file by name. What a program writes waits in w.buf until flush() or close(), as in Java
  fileName(x, param = 'String') { if (x === null) throw javaError('NullPointerException'); return x instanceof Native && x.cls === 'File' ? x.path : this.coerce(x, param); }
  textOf(path) {
    const f = this.files[path.replace(/^\.\//, '')];
    if (typeof f !== 'string') throw javaError('FileNotFoundException', `${path} (No such file or directory)`);
    return f;
  }
  async openFile(cls, args, env) {
    const o = new Native(cls), [a, b] = args, no = () => noSymbol(`constructor ${cls}(${args.map(kind).join(',')})`);
    if (cls === 'File') { if (!args.length || args.length > 2) throw no(); o.path = args.length === 2 ? `${this.fileName(a)}/${this.coerce(b, 'String')}` : this.need(a); return o; }
    if (a === null) throw javaError('NullPointerException');
    if (cls === 'InputStreamReader') { if (!(a instanceof Native) || a.cls !== 'InputStream') throw no(); o.live = true; return o; }
    if (/Reader$|Scanner/.test(cls)) {
      if (cls === 'BufferedReader' || (cls === 'Scanner' && a.cls !== 'File')) {
        if (!(a instanceof Native) || !this.isA(a.cls, 'Reader')) throw no();
        if (cls === 'Scanner') { o.buf = a.src ? this.rest(a) : ''; o.fixed = !a.live; o.of = a; return o; }
        o.live = a.live; o.src = a.src || a; return o;
      }
      if (cls === 'FileReader' ? args.length !== 1 : false) throw no();
      const path = this.fileName(a);
      this.mayThrow('FileNotFoundException', env);
      const text = this.textOf(path);
      if (cls === 'Scanner') { o.buf = text.replace(/\r\n?/g, '\n'); o.fixed = o.file = true; return o; }
      o.text = text; o.at = 0; o.src = o; return o;
    }
    // writers: a FileWriter, or one around another writer
    if (a instanceof Native && this.isA(a.cls, 'Writer')) { if (cls === 'FileWriter' || args.length > 2) throw no(); o.to = a; }
    else {
      if (cls === 'BufferedWriter' || args.length > (cls === 'FileWriter' ? 2 : 1)) throw no();
      const path = this.fileName(a), key = path.replace(/^\.\//, '');
      this.mayThrow(cls === 'FileWriter' ? 'IOException' : 'FileNotFoundException', env);
      if (!key || /[\\/]/.test(key)) throw javaError('FileNotFoundException', `${path} (No such file or directory)`);
      if (b === undefined || !this.coerce(b, 'boolean') || typeof this.files[key] !== 'string') this.files[key] = '';
      o.file = key;
    }
    o.auto = cls === 'PrintWriter' && !!o.to && b === true;
    o.buf = ''; this.writers.push(o); this.touchedFiles = true; return o;
  }
  flush(w, all = true) {
    const t = w.buf; w.buf = '';
    if (w.to) { w.to.buf += t; if (all || w.to.buf.length >= 8192) this.flush(w.to, all); } else this.files[w.file] += t;
  }
  // the files that still have text waiting because the program forgot close()
  unsaved() { const at = w => w.to ? at(w.to) : w.file; return [...new Set(this.writers.filter(w => w.buf).map(at))]; }
  rest(r) { const t = r.text.slice(r.at); r.at = r.text.length; return t; }

  async writerMethod(w, name, args, env) {
    const print = w.cls === 'PrintWriter', n = args.length, a = args[0];
    const put = t => { if (w.closed) { if (print) return; throw javaError('IOException', 'Stream closed'); } w.buf += t; if (w.buf.length >= 8192) this.flush(w, false); };
    const out = () => { if (!print) this.mayThrow('IOException', env); };
    if (print && (name === 'println' || name === 'print') && n < 2) {
      if (name === 'print' && !n) throw compileError('print() needs something to print');
      put((n ? await this.printed(a) : '') + (name === 'println' ? '\n' : '')); if (w.auto && name === 'println') this.flush(w); return undefined;
    }
    if (print && (name === 'printf' || name === 'format')) { put(await this.format(args)); if (w.auto) this.flush(w); return w; }
    if (print && name === 'checkError' && !n) return false;
    if (name === 'write' && (n === 1 || n === 3)) {
      out();
      let t = typeof a === 'number' || a instanceof Chr ? String.fromCharCode(num(a)) : Array.isArray(a) ? a.join('') : this.need(a);
      if (n === 3) t = t.slice(args[1], args[1] + args[2]);
      put(t); return undefined;
    }
    if (name === 'append' && n === 1) { out(); put(await this.str(a)); return w; }
    if (name === 'newLine' && !n && w.cls === 'BufferedWriter') { out(); put('\n'); return undefined; }
    if (name === 'flush' && !n) { out(); if (w.closed && !print) throw javaError('IOException', 'Stream closed'); this.flush(w); return undefined; }
    if (name === 'close' && !n) { out(); if (!w.closed) this.flush(w); for (let x = w; x; x = x.to) x.closed = true; return undefined; }
    return this.objectMethod(w, name, args, env);
  }
  async readerMethod(r, name, args, env) {
    const s = r.src || r, n = args.length;
    if (!['readLine', 'read', 'ready', 'close', 'lines'].includes(name) || (['readLine', 'lines'].includes(name) && r.cls !== 'BufferedReader') || n) return this.objectMethod(r, name, args, env);
    if (name !== 'lines') this.mayThrow('IOException', env);
    if (name === 'close') { s.closed = true; return undefined; }
    if (s.closed) throw javaError('IOException', 'Stream closed');
    if (r.live && !(s.text && s.at < s.text.length)) { if (name === 'ready') return false; s.text = String(await this.inputFn('Input:')) + '\n'; s.at = 0; this.step(); }
    const line = () => { if (s.at >= s.text.length) return null; const m = /\r\n|\n|\r/g; m.lastIndex = s.at; const e = m.exec(s.text), t = s.text.slice(s.at, e ? e.index : undefined); s.at = e ? m.lastIndex : s.text.length; return t; };
    if (name === 'readLine') return line();
    if (name === 'ready') return s.at < s.text.length;
    if (name === 'read') return s.at < s.text.length ? s.text.charCodeAt(s.at++) : -1;
    return this.stream('Stream', async () => line() ?? END);
  }
  fileMethod(f, name, args, env) {
    if (['delete', 'createNewFile', 'renameTo'].includes(name)) this.touchedFiles = true;
    const key = f.path.replace(/^\.\//, ''), here = typeof this.files[key] === 'string';
    switch (name + args.length) {
      case 'exists0': case 'isFile0': case 'canRead0': case 'canWrite0': return here;
      case 'isDirectory0': return false;
      case 'getName0': return f.path.split('/').pop();
      case 'getPath0': case 'toString0': return f.path;
      case 'getAbsolutePath0': return '/' + key;
      case 'length0': return here ? BigInt(new TextEncoder().encode(this.files[key]).length) : 0n;
      case 'delete0': if (!here) return false; delete this.files[key]; return true;
      case 'createNewFile0': this.mayThrow('IOException', env); if (here) return false; if (/[\\/]/.test(key)) throw javaError('IOException', 'No such file or directory'); this.files[key] = ''; return true;
      case 'renameTo1': { const to = this.fileName(args[0], 'File'); if (!here) return false; this.files[to] = this.files[key]; if (to !== key) delete this.files[key]; return true; }
      case 'equals1': return args[0] instanceof Native && args[0].cls === 'File' && args[0].path === f.path;
    }
    return this.objectMethod(f, name, args, env);
  }
  // what println(x) and print(x) write
  async printed(x) { return Array.isArray(x) && showType(x.t) === 'char[]' ? x.join('') : this.str(x); }

  // ── Streams ──────────────────────────────────────────────────────────────
  // a stream gives one item at a time with pull(), and END after the last one. Nothing happens until the last step asks for items
  stream(cls, pull) { const s = new Native(cls); s.pull = pull; return s; }
  streamOf(cls, items) { let i = 0; return this.stream(cls, async () => i < items.length ? items[i++] : END); }
  optional(cls, v) { const o = new Native(cls); o.has = v !== undefined && v !== null; o.v = v; return o; }
  // adds doubles exactly as Java's sum() does
  adder(p) {
    if (p !== 'Double') { let t = p === 'Int' ? 0 : 0n; return { add: v => { t = arith('+', t, castNum(v, p === 'Int' ? 'int' : 'long')); }, end: () => t }; }
    let s = 0, c = 0, simple = 0;
    return { add: v => { const x = num(v), y = x - c, z = s + y; simple += x; c = (z - s) - y; s = z; }, end: () => { const t = s - c; return new Dbl(Number.isNaN(t) && !Number.isFinite(simple) && !Number.isNaN(simple) ? simple : t); } };
  }
  stats(p) {
    const s = new Native(p + 'SummaryStatistics'), t = p.toLowerCase(), sum = this.adder(p === 'Int' ? 'Long' : p);
    const top = { Int: [2147483647, -2147483648], Long: [9223372036854775807n, -9223372036854775808n], Double: [new Dbl(Infinity), new Dbl(-Infinity)] }[p];
    s.count = 0n; [s.min, s.max] = top; s.average = new Dbl(0); s.sum = sum.end();
    s.add = v => { v = castNum(v, t); s.count++; sum.add(v); s.sum = sum.end(); if (num(v) < num(s.min)) s.min = v; if (num(v) > num(s.max)) s.max = v; s.average = new Dbl(num(s.sum) / Number(s.count)); };
    return s;
  }

  async streamMethod(s, name, args, env) {
    const P = s.cls.slice(0, -6), n = args.length, key = name + n, no = () => noSymbol(`method ${name}(${args.map(kind).join(',')}) in class ${s.cls}`);
    if (s.used) throw javaError('IllegalStateException', 'stream has already been operated upon or closed');
    const pull = async () => { const v = await s.pull(); if (v !== END) this.step(); return v; };
    const fn = (type, i = 0) => this.func(args[i], type), run = (f, ...x) => this.callFn(f, x);
    const next = (p, cls = s.cls) => { s.used = true; return this.stream(cls, p); };
    const each = async f => { s.used = true; for (let v; (v = await pull()) !== END;) if (await f(v) === false) return; };
    const all = async () => { const out = []; await each(v => { out.push(v); }); return out; };
    const map = (f, cls) => next(async () => { const v = await pull(); return v === END ? END : run(f, v); }, cls);
    const later = make => { let from; return next(async () => { if (!from) from = await make(); return from.length ? from.shift() : END; }); };      // sorted() needs all the items first
    const rest = async () => { const out = []; for (let v; (v = await pull()) !== END;) out.push(v); return out; };
    const flag = async (stop, answer) => { const f = fn(P + 'Predicate'); let r = !answer; await each(async v => { if (await run(f, v) === stop) { r = answer; return false; } }); return r; };
    const best = async by => { let b; await each(async v => { if (b === undefined || await by(v, b)) b = v; }); return this.optional('Optional' + P, b); };
    switch (key) {
      case 'filter1': { const f = fn(P + 'Predicate'); return next(async () => { for (let v; (v = await pull()) !== END;) if (await run(f, v)) return v; return END; }); }
      case 'map1': return map(fn(P ? P + 'UnaryOperator' : 'Function'));
      case 'peek1': { const f = fn(P + 'Consumer'); return next(async () => { const v = await pull(); if (v !== END) await run(f, v); return v; }); }
      case 'mapToInt1': case 'mapToLong1': case 'mapToDouble1': { const Q = name.slice(5); if (P === Q) throw no(); return map(fn(P ? `${P}To${Q}Function` : `To${Q}Function`), Q + 'Stream'); }
      case 'mapToObj1': if (!P) throw no(); return map(fn(P + 'Function'), 'Stream');
      case 'boxed0': if (!P) throw no(); return next(pull, 'Stream');
      case 'asDoubleStream0': case 'asLongStream0': { const Q = name.slice(2, -6); if (!P || P === Q) throw no(); return next(async () => { const v = await pull(); return v === END ? END : castNum(v, Q.toLowerCase()); }, Q + 'Stream'); }
      case 'flatMap1': {
        const f = fn(P ? P + 'Function' : 'Function'); let cur = null;
        return next(async () => { for (;;) { if (cur) { const v = await cur.pull(); if (v !== END) return v; cur = null; } const v = await pull(); if (v === END) return END; const c = await run(f, v); if (c !== null && !(c instanceof Native && c.cls === s.cls)) throw bad(kind(c), s.cls); cur = c; } });
      }
      case 'distinct0': { const seen = new Coll('HashSet'); seen.set = true; return next(async () => { for (let v; (v = await pull()) !== END;) if (await this.addTo(seen, v)) return v; return END; }); }
      case 'sorted0': return later(async () => this.sortList(await rest()));
      case 'sorted1': { if (P) throw no(); const f = fn('Comparator'); return later(async () => this.sortList(await rest(), f)); }
      case 'limit1': case 'skip1': {
        const max = num(this.coerce(args[0], 'long')); let i = 0;
        if (max < 0) throw javaError('IllegalArgumentException', String(max));
        return next(name === 'limit' ? async () => i++ < max ? pull() : END : async () => { while (i++ < max) if (await pull() === END) return END; return pull(); });
      }
      case 'takeWhile1': { const f = fn(P + 'Predicate'); let done = false; return next(async () => { if (done) return END; const v = await pull(); if (v !== END && await run(f, v)) return v; done = true; return END; }); }
      case 'dropWhile1': { const f = fn(P + 'Predicate'); let on = false; return next(async () => { for (let v; (v = await pull()) !== END;) if (on || !await run(f, v)) { on = true; return v; } return END; }); }
      case 'forEach1': case 'forEachOrdered1': { const f = fn(P + 'Consumer'); await each(async v => { await run(f, v); }); return undefined; }
      case 'count0': { let c = 0n; await each(() => { c++; }); return c; }
      case 'anyMatch1': return flag(true, true);
      case 'allMatch1': return flag(false, false);
      case 'noneMatch1': return flag(true, false);
      case 'findFirst0': case 'findAny0': { let r; await each(v => { r = v; return false; }); if (r === null) throw javaError('NullPointerException'); return this.optional('Optional' + P, r); }
      case 'min1': case 'max1': { if (P) throw no(); const f = fn('Comparator'); return best(async (a, b) => { const d = await run(f, a, b); return name === 'min' ? d < 0 : d >= 0; }); }
      case 'min0': case 'max0': if (!P) throw no(); return best((a, b) => name === 'min' ? num(a) < num(b) : num(a) > num(b));
      case 'sum0': { if (!P) throw no(); const t = this.adder(P); await each(v => { t.add(v); }); return t.end(); }
      case 'average0': { if (!P) throw no(); const t = this.stats(P); await each(v => { t.add(v); }); return this.optional('OptionalDouble', t.count ? t.average : undefined); }
      case 'summaryStatistics0': { if (!P) throw no(); const t = this.stats(P); await each(v => { t.add(v); }); return t; }
      case 'reduce1': { const f = fn(P + 'BinaryOperator'); let r; await each(async v => { r = r === undefined ? v : await run(f, r, v); }); return this.optional('Optional' + P, r); }
      case 'reduce2': case 'reduce3': { if (P && n === 3) throw no(); const f = fn(n === 3 ? 'BiFunction' : P + 'BinaryOperator', 1); let r = P ? this.coerce(args[0], P.toLowerCase()) : args[0]; await each(async v => { r = await run(f, r, v); }); return r; }
      case 'toList0': { if (P) throw no(); const l = this.listOf(await all()); l.fixed = 'all'; return l; }
      case 'toArray0': return makeArr(await all(), { base: P ? P.toLowerCase() : 'Object', arr: 1 });
      case 'toArray1': { if (P) throw no(); const items = await all(), arr = await run(fn('IntFunction'), items.length); items.forEach((v, i) => { try { arr[i] = this.coerce(v, elemType(arr.t)); } catch (e) { throw javaError('ArrayStoreException', kind(v)); } }); return arr; }
      case 'iterator0': { s.used = true; const items = await rest(), it = new Native('Iterator'); it.walk = this.walk(this.listOf(items)); return it; }
      case 'collect1': { if (P) throw no(); const c = args[0]; if (!(c instanceof Native) || c.cls !== 'Collector') throw bad(kind(c), 'Collector'); const st = await c.make(); await each(async v => { await c.add(st, v); }); return c.end(st); }
      case 'close0': return undefined;
    }
    return this.objectMethod(s, name, args, env);
  }
  listOf(items) { const l = new Coll('ArrayList'); l.items = items; return l; }

  streamSource(cls, name, args, no) {
    const P = cls.slice(0, -6), [a, b, c] = args, t = P ? P.toLowerCase() : null, key = name + args.length, give = v => t ? this.coerce(v, t) : v;
    if (name === 'of') { const arr = args.length === 1 && Array.isArray(a) && (P ? showType(a.t) === t + '[]' : !this.primitive(elemType(a.t))); return this.streamOf(cls, arr ? a.slice() : args.map(give)); }
    if (key === 'empty0') return this.streamOf(cls, []);
    if (key === 'ofNullable1' && !P) return this.streamOf(cls, a === null ? [] : [a]);
    if (key === 'concat2') { let first = true; for (const s of args) { if (!(s instanceof Native) || s.cls !== cls) throw bad(kind(s), cls); if (s.used) throw javaError('IllegalStateException', 'stream has already been operated upon or closed'); s.used = true; } return this.stream(cls, async () => { if (first) { const v = await a.pull(); if (v !== END) return v; first = false; } return b.pull(); }); }
    if ((P === 'Int' || P === 'Long') && /^range(Closed)?2$/.test(key)) {
      const one = P === 'Int' ? 1 : 1n, end = give(b); let i = P === 'Int' ? num(give(a)) : give(a);
      return this.stream(cls, async () => { if (name === 'range' ? i >= end : i > end) return END; const v = i; i += one; return v; });
    }
    if (key === 'generate1') { const f = this.func(a, P + 'Supplier'); return this.stream(cls, () => this.callFn(f, [])); }
    if (key === 'iterate2' || key === 'iterate3') {
      const f = this.func(args[args.length - 1], P + 'UnaryOperator'), test = c === undefined ? null : this.func(b, P + 'Predicate'); let v = give(a), first = true, done = false;
      return this.stream(cls, async () => { if (done) return END; if (first) first = false; else v = await this.callFn(f, [v]); if (test && !await this.callFn(test, [v])) { done = true; return END; } return v; });
    }
    throw no();
  }

  async optionalMethod(o, name, args, env) {
    const P = o.cls.slice(8), key = name + args.length, fn = (type, i = 0) => this.func(args[i], type), none = () => javaError('NoSuchElementException', 'No value present');
    const same = v => this.optional(o.cls, v);
    switch (key) {
      case 'isPresent0': return o.has;
      case 'isEmpty0': return !o.has;
      case 'get0': if (P) break; if (!o.has) throw none(); return o.v;
      case 'getAsInt0': case 'getAsDouble0': case 'getAsLong0': if (name !== 'getAs' + P) break; if (!o.has) throw none(); return o.v;
      case 'orElse1': { const v = P ? this.coerce(args[0], P.toLowerCase()) : args[0]; return o.has ? o.v : v; }
      case 'orElseGet1': return o.has ? o.v : this.callFn(fn(P + 'Supplier'), []);
      case 'orElseThrow0': if (!o.has) throw none(); return o.v;
      case 'orElseThrow1': { if (o.has) return o.v; const e = await this.callFn(fn('Supplier'), []); this.mayThrow(e.cls, env); const m = await this.callOn(e, 'getMessage', [], env); throw { message: m === null ? e.cls : `${e.cls}: ${m}`, jex: e }; }
      case 'ifPresent1': if (o.has) await this.callFn(fn(P + 'Consumer'), [o.v]); return undefined;
      case 'ifPresentOrElse2': await (o.has ? this.callFn(fn(P + 'Consumer'), [o.v]) : this.callFn(fn('Runnable', 1), [])); return undefined;
      case 'map1': if (P) break; return o.has ? same(await this.callFn(fn('Function'), [o.v])) : o;
      case 'flatMap1': if (P) break; return o.has ? this.callFn(fn('Function'), [o.v]) : o;
      case 'filter1': if (P) break; return !o.has || await this.callFn(fn('Predicate'), [o.v]) ? o : same();
      case 'toString0': return this.str(o);
      case 'equals1': return args[0] instanceof Native && args[0].cls === o.cls && o.has === args[0].has && (!o.has || this.equal(o.v, args[0].v));
    }
    return this.objectMethod(o, name, args, env);
  }

  // Collectors.toList(), groupingBy(...), joining(...) and the others
  async collectors(name, args, no) {
    const key = name + args.length, fn = (type, i = 0) => this.func(args[i], type), run = (f, ...x) => this.callFn(f, x);
    const col = (make, add, end = x => x) => { const c = new Native('Collector'); c.make = make; c.add = add; c.end = end; return c; };
    const down = (i, other) => { if (args.length <= i) return other; const c = args[i]; if (!(c instanceof Native) || c.cls !== 'Collector') throw bad(kind(c), 'Collector'); return c; };
    const into = cls => col(() => this.newColl(cls, null, []), (l, v) => this.addTo(l, v)), fix = l => { l.fixed = 'all'; return l; };
    const sum = P => col(() => this.stats(P), async (t, v) => t.add(await run(f, v)));
    const num3 = /^(summing|averaging|summarizing)(Int|Long|Double)$/.exec(name), f = num3 && args.length === 1 ? fn(`To${num3[2]}Function`) : null;
    if (f) { const c = sum(num3[2]); c.end = t => num3[1] === 'summing' ? num3[2] === 'Int' ? Number(BigInt.asIntN(32, t.sum)) : t.sum : num3[1] === 'averaging' ? t.average : t; return c; }
    const mapped = async (c, end) => { for (const e of c.items) e.v = await end(e.v); return c; };
    switch (key) {
      case 'toList0': return into('ArrayList');
      case 'toSet0': return into('HashSet');
      case 'toUnmodifiableList0': { const c = into('ArrayList'); c.end = fix; return c; }
      case 'toUnmodifiableSet0': { const c = into('HashSet'); c.end = fix; return c; }
      case 'toCollection1': return col(() => run(fn('Supplier')), (l, v) => this.addTo(l, v));
      case 'joining0': case 'joining1': case 'joining3': {
        const [sep = '', a = '', b = ''] = args.map(x => this.need(x));
        return col(() => [], (l, v) => { if (v !== null && typeof v !== 'string') throw bad(kind(v), 'String'); l.push(String(v)); }, l => a + l.join(sep) + b);
      }
      case 'counting0': return col(() => ({ n: 0n }), st => { st.n++; }, st => st.n);
      case 'minBy1': case 'maxBy1': { const by = fn('Comparator'); return col(() => ({}), async (st, v) => { if (st.v === undefined) st.v = v; else { const d = await run(by, v, st.v); if (name === 'minBy' ? d < 0 : d > 0) st.v = v; } }, st => this.optional('Optional', st.v)); }
      case 'mapping2': { const g = fn('Function'), d = down(1); return col(d.make, async (st, v) => d.add(st, await run(g, v)), d.end); }
      case 'filtering2': { const g = fn('Predicate'), d = down(1); return col(d.make, async (st, v) => { if (await run(g, v)) await d.add(st, v); }, d.end); }
      case 'collectingAndThen2': { const d = down(0), g = fn('Function', 1); return col(d.make, d.add, async st => run(g, await d.end(st))); }
      case 'reducing2': { const g = fn('BinaryOperator', 1); return col(() => ({ v: args[0] }), async (st, v) => { st.v = await run(g, st.v, v); }, st => st.v); }
      case 'groupingBy1': case 'groupingBy2': case 'groupingBy3': {
        const g = fn('Function'), d = down(args.length === 3 ? 2 : 1, into('ArrayList'));
        return col(() => args.length === 3 ? run(fn('Supplier', 1)) : this.newColl('HashMap', null, []), async (m, v) => {
          const k = await run(g, v); if (k === null) throw javaError('NullPointerException', 'element cannot be mapped to a null key');
          let e = await this.entry(m, k); if (!e) { await this.put(m, k, await d.make()); e = await this.entry(m, k); } await d.add(e.v, v);
        }, m => mapped(m, d.end));
      }
      case 'partitioningBy1': case 'partitioningBy2': {
        const g = fn('Predicate'), d = down(1, into('ArrayList'));
        return col(async () => { const m = await this.newColl('LinkedHashMap', null, []); await this.put(m, false, await d.make()); await this.put(m, true, await d.make()); return m; }, async (m, v) => d.add((await this.entry(m, await run(g, v))).v, v), m => mapped(m, d.end));
      }
      case 'toMap2': case 'toMap3': case 'toMap4': {
        const k = fn('Function'), w = fn('Function', 1), join = args.length > 2 ? fn('BinaryOperator', 2) : null;
        return col(() => args.length > 3 ? run(fn('Supplier', 3)) : this.newColl('HashMap', null, []), async (m, x) => {
          const a = await run(k, x), b = await run(w, x), e = await this.entry(m, a);
          if (b === null) throw javaError('NullPointerException');
          if (e && !join) throw javaError('IllegalStateException', `Duplicate key ${await this.str(a)} (attempted merging values ${await this.str(e.v)} and ${await this.str(b)})`);
          if (e) e.v = await run(join, e.v, b); else await this.put(m, a, b);
        });
      }
    }
    throw no();
  }

  // ── Built-in classes ─────────────────────────────────────────────────────
  async nativeMethod(o, name, args, env = this._lastEnv) {
    if (o.cls === 'File') return this.fileMethod(o, name, args, env);
    if (o.pull) return this.streamMethod(o, name, args, env);
    if (o.cls.startsWith('Optional')) return this.optionalMethod(o, name, args, env);
    if (this.isA(o.cls, 'Writer')) return this.writerMethod(o, name, args, env);
    if (this.isA(o.cls, 'Reader')) return this.readerMethod(o, name, args, env);
    if (o.cls.endsWith('Statistics')) {
      const v = { getMin: 'min', getMax: 'max', getAverage: 'average', getSum: 'sum', getCount: 'count' }[name];
      if (v && !args.length) return o[v];
      if (name === 'accept' && args.length === 1) { o.add(this.coerce(args[0], o.cls.startsWith('I') ? 'int' : o.cls.startsWith('L') ? 'long' : 'double')); return undefined; }
      if (name === 'toString') return this.str(o);
    }
    if (o.cls === 'PrintStream') {
      const text = () => this.printed(args[0]);
      if (name === 'println') { this.output(args.length ? await text() : ''); return undefined; }
      if (name === 'print') { if (!args.length) throw compileError('print() needs something to print'); this.output(await text(), false); return undefined; }
      if (name === 'printf' || name === 'format') { this.output(await this.format(args), false); return undefined; }
      if (name === 'flush') return undefined;
    }
    if (o.cls === 'Class') { if (name === 'getSimpleName') return o.of; if (name === 'getName') return this.fullName(o.of); }
    if (o.cls === 'Scanner') return this.scannerMethod(o, name, args);
    if (o.cls === 'Map.Entry') {
      if (name === 'getKey') return o.e.k; if (name === 'getValue') return o.e.v; if (name === 'toString') return this.str(o);
      if (name === 'setValue' && args.length === 1) { const was = o.e.v; o.e.v = this.elem(o.map, args[0], 1); return was; }
    }
    if (o.cls === 'Iterator') { if (name === 'hasNext') return o.walk.more(); if (name === 'next') return o.walk.next(); if (name === 'remove') return o.walk.remove(); }
    if (o.cls === 'Random') {
      const next = bits => { o.seed = (o.seed * 0x5DEECE66Dn + 0xBn) & ((1n << 48n) - 1n); return Number(BigInt.asIntN(32, o.seed >> BigInt(48 - bits))); };
      if (name === 'nextInt') {
        if (!args.length) return next(32);
        const a = args.map(x => this.coerce(x, 'int'));
        if (a.length === 1) {
          const n = a[0];
          if (n <= 0) throw javaError('IllegalArgumentException', 'bound must be positive');
          if ((n & -n) === n) return Number((BigInt(n) * BigInt(next(31))) >> 31n);
          for (;;) { const u = next(31), r = u % n; if (u - r + (n - 1) <= 2147483647) return r; }
        }
        if (a[0] >= a[1]) throw javaError('IllegalArgumentException', 'bound must be greater than origin');
        const n = a[1] - a[0];
        if ((n & (n - 1)) === 0) return (next(32) & (n - 1)) + a[0];
        for (;;) { const u = next(32) >>> 1, r = u % n; if (u + n - 1 - r <= 2147483647) return r + a[0]; }
      }
      if (name === 'nextDouble') { const hi = next(26), lo = next(27); return new Dbl((hi * 134217728 + lo) / 9007199254740992); }
      if (name === 'nextBoolean') return next(1) !== 0;
    }
    throw noSymbol(`method ${name}(${args.map(kind).join(',')}) in class ${o.cls}`);
  }

  // Like Java, nextInt() leaves the Enter key waiting for the next nextLine()
  async scannerMethod(s, name, args = []) {
    if (s.closed && name !== 'close') throw javaError('IllegalStateException', 'Scanner closed');
    if (name === 'close' && s.fixed) s.closed = true;
    if (name === 'useDelimiter' && args.length === 1) { s.delim = this.regex(args[0]).source; return s; }
    const more = async () => { if (s.fixed) { if (s.done || !s.buf || s.delim) return false; s.done = true; s.buf += '\n'; return true; } s.buf += String(await this.inputFn('Input:')) + '\n'; this.step(); return true; };
    // after useDelimiter: skip one delimiter, then read up to the next one
    const piece = async take => {
      const skip = new RegExp('^(?:' + s.delim + ')'), find = new RegExp(s.delim, 'g');
      for (;;) {
        const m = skip.exec(s.buf), from = m ? m[0].length : 0;
        let hit = null; find.lastIndex = from;
        while ((hit = find.exec(s.buf)) && !hit[0].length) { if (hit.index > from) break; find.lastIndex++; }
        if ((hit && from < s.buf.length) || !await more()) {
          if (from >= s.buf.length) { if (take) throw javaError('NoSuchElementException'); return null; }
          const end = hit ? hit.index : s.buf.length, t = s.buf.slice(from, end);
          if (take) s.buf = s.buf.slice(end);
          return t;
        }
      }
    };
    const token = async take => {
      if (s.delim) return piece(take);
      for (;;) {
        const m = /^\s*(\S+)(?=\s)/.exec(s.buf);
        if (m) { if (take) s.buf = s.buf.slice(m[0].length); return m[1]; }
        if (!await more()) { if (take) throw javaError('NoSuchElementException'); return null; }
      }
    };
    const INT = /^[+-]?\d+$/, DBL = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
    switch (name) {
      case 'nextLine': {
        while (!s.buf.includes('\n')) if (!await more()) throw javaError('NoSuchElementException', 'No line found');
        const i = s.buf.indexOf('\n'), line = s.buf.slice(0, i); s.buf = s.buf.slice(i + 1); return line;
      }
      case 'next': return token(true);
      case 'nextInt': case 'nextLong': {
        const t = await token(false);
        if (t === null) throw javaError('NoSuchElementException');
        if (!INT.test(t)) throw javaError('InputMismatchException', `For input string: "${t}"`);
        const n = BigInt(t.replace('+', '')), bits = name === 'nextInt' ? 32 : 64;
        if (BigInt.asIntN(bits, n) !== n) throw javaError('InputMismatchException', `For input string: "${t}"`);
        await token(true); return bits === 32 ? Number(n) : n;
      }
      case 'nextDouble': { const t = await token(false); if (t === null) throw javaError('NoSuchElementException'); if (!DBL.test(t)) throw javaError('InputMismatchException', `For input string: "${t}"`); await token(true); return new Dbl(Number(t)); }
      case 'nextBoolean': { const t = await token(false); if (t === null || !/^(true|false)$/i.test(t)) throw javaError('InputMismatchException', `For input string: "${t}"`); await token(true); return t.toLowerCase() === 'true'; }
      case 'hasNextInt': { const t = await token(false); return t !== null && INT.test(t); }
      case 'hasNextDouble': { const t = await token(false); return t !== null && DBL.test(t); }
      case 'hasNext': return await token(false) !== null;
      case 'hasNextLine': return s.buf.includes('\n') || await more();
      case 'close': return undefined;
    }
    throw noSymbol(`method ${name}() in class Scanner`);
  }

  async stringMethod(str, name, args) {
    const sub = v => v instanceof Chr ? String(v) : typeof v === 'number' ? String.fromCharCode(v) : this.need(v);
    const int = i => this.coerce(args[i], 'int');
    const oob = (b, e) => { if (b < 0 || e > str.length || b > e) throw javaError('StringIndexOutOfBoundsException', `Range [${b}, ${e}) out of bounds for length ${str.length}`); };
    const strings = list => makeArr(list, { base: 'String', arr: 1 });
    switch (name) {
      case 'length':       return str.length;
      case 'charAt': { const i = int(0); if (i < 0 || i >= str.length) throw javaError('StringIndexOutOfBoundsException', `Index ${i} out of bounds for length ${str.length}`); return new Chr(str.charCodeAt(i)); }
      case 'substring': { const b = int(0), e = args.length > 1 ? int(1) : str.length; oob(b, e); return str.slice(b, e); }
      case 'indexOf':      return str.indexOf(sub(args[0]), args.length > 1 ? int(1) : 0);
      case 'lastIndexOf':  return str.lastIndexOf(sub(args[0]), args.length > 1 ? int(1) : Infinity);
      case 'toUpperCase':  return str.toUpperCase();
      case 'toLowerCase':  return str.toLowerCase();
      case 'trim': case 'strip': return str.trim();
      case 'replace':      return str.split(sub(args[0])).join(sub(args[1]));
      case 'replaceAll':   return str.replace(this.regex(args[0], 'g'), this.need(args[1]));
      case 'replaceFirst': return str.replace(this.regex(args[0]), this.need(args[1]));
      case 'matches':      return new RegExp('^(?:' + this.regex(args[0]).source + ')$').test(str);
      case 'contains':     return str.includes(this.need(args[0]));
      case 'startsWith':   return str.startsWith(this.need(args[0]), args.length > 1 ? int(1) : 0);
      case 'endsWith':     return str.endsWith(this.need(args[0]));
      case 'equals':       return str === args[0];
      case 'equalsIgnoreCase': return typeof args[0] === 'string' && str.toLowerCase() === args[0].toLowerCase();
      case 'split': {
        const re = this.regex(args[0]), limit = args.length > 1 ? int(1) : 0;
        if (str === '') return strings(['']);
        let parts = str.split(re);
        if (limit > 0 && parts.length > limit) { parts = []; let rest = str, m; while (parts.length < limit - 1 && (m = re.exec(rest))) { parts.push(rest.slice(0, m.index)); rest = rest.slice(m.index + m[0].length); } parts.push(rest); }
        if (limit === 0) while (parts.length > 1 && parts[parts.length - 1] === '') parts.pop();
        return strings(parts);
      }
      case 'toCharArray':  return makeArr(str.split('').map(c => new Chr(c.charCodeAt(0))), { base: 'char', arr: 1 });
      case 'isEmpty':      return str.length === 0;
      case 'isBlank':      return str.trim() === '';
      case 'chars':        return this.streamOf('IntStream', str.split('').map(c => c.charCodeAt(0)));
      case 'lines':        return this.streamOf('Stream', str.replace(/\r\n?/g, '\n').replace(/\n$/, '').split('\n').filter((x, i, l) => l.length > 1 || x));
      case 'repeat':       return str.repeat(int(0));
      case 'compareTo': case 'compareToIgnoreCase': {
        let a = str, b = this.need(args[0]); if (name !== 'compareTo') { a = a.toLowerCase(); b = b.toLowerCase(); }
        for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a.charCodeAt(i) - b.charCodeAt(i);
        return a.length - b.length;
      }
      case 'concat':       return str + this.need(args[0]);
      case 'toString':     return str;
      case 'hashCode':     { let h = 0; for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0; return h; }
      case 'formatted':    return this.format([str, ...args]);
      case 'valueOf': case 'format': case 'join': return this.staticMethod('String', name, args);
    }
    throw noSymbol(`method ${name}(${args.map(kind).join(',')}) in class String`);
  }
  need(v) { if (v === null) throw javaError('NullPointerException'); return this.coerce(v === undefined ? null : v, 'String'); }
  regex(v, flags = '') { try { return new RegExp(this.need(v), flags); } catch (e) { if (e.jex || !(e instanceof SyntaxError)) throw e; throw javaError('IllegalArgumentException', `Bad pattern "${v}"`); } }

  parseNum(s, t) {
    if (s === null) throw t === 'double' ? javaError('NullPointerException') : javaError('NumberFormatException', 'Cannot parse null string: null');
    const x = this.need(s), fail = m => { throw javaError('NumberFormatException', m); };
    if (t === 'double') { const y = x.trim(); if (!y) fail('empty String'); if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?[dDfF]?$/.test(y)) fail(`For input string: "${x}"`); return new Dbl(parseFloat(y)); }
    if (!/^[+-]?\d+$/.test(x)) fail(`For input string: "${x}"`);
    const n = BigInt(x.replace('+', ''));
    if (BigInt.asIntN(t === 'int' ? 32 : 64, n) !== n) fail(`For input string: "${x}"`);
    return t === 'int' ? Number(n) : n;
  }

  async staticMethod(cls, name, args) {
    const a = args[0], b = args[1], no = () => noSymbol(`method ${name}(${args.map(kind).join(',')}) in class ${cls}`);
    if (/^(Int|Long|Double)?Stream$/.test(cls)) return this.streamSource(cls, name, args, no);
    if (cls === 'Collectors') return this.collectors(name, args, no);
    if (cls.startsWith('Optional')) {
      if (name === 'empty' && !args.length) return this.optional(cls);
      if (name === 'of' && args.length === 1) { if (a === null) throw javaError('NullPointerException'); return this.optional(cls, cls === 'Optional' ? a : this.coerce(a, cls.slice(8).toLowerCase())); }
      if (name === 'ofNullable' && args.length === 1 && cls === 'Optional') return this.optional(cls, a);
      throw no();
    }
    if (['Comparator', 'Function', 'UnaryOperator', 'Map.Entry'].includes(cls)) return this.comparators(cls, name, args, no);
    if (['Collections', 'List', 'Set', 'Map'].includes(cls) || (cls === 'Arrays' && name === 'asList')) return this.collections(cls, name, args, no);
    if (cls === 'Math') {
      const d = i => this.coerce(args[i], 'double').v, one = ['sqrt', 'floor', 'ceil', 'log', 'log10', 'exp', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'cbrt'];
      if (one.includes(name) && args.length === 1) return new Dbl(Math[name](d(0)));
      switch (name) {
        case 'abs':    if (!isNum(a)) break; return a instanceof Dbl ? new Dbl(Math.abs(a.v), a.f) : typeof a === 'bigint' ? (a < 0n ? -a : a) : Math.abs(num(a)) | 0;
        case 'pow':    return new Dbl(Math.pow(d(0), d(1)));
        case 'atan2':  return new Dbl(Math.atan2(d(0), d(1)));
        case 'hypot':  return new Dbl(Math.hypot(d(0), d(1)));
        case 'toRadians': return new Dbl(d(0) * (Math.PI / 180));
        case 'toDegrees': return new Dbl(d(0) * (180 / Math.PI));
        case 'signum': return new Dbl(Math.sign(d(0)));
        case 'round':  if (a instanceof Dbl && a.f) return castNum(new Dbl(Math.floor(a.v + 0.5)), 'int'); return castNum(new Dbl(Math.round(d(0))), 'long');
        case 'max': case 'min': {
          if (!isNum(a) || !isNum(b)) break;
          const z = arith('*', arith('+', a, b), 0), t = kind(z), x = castNum(a, t), y = castNum(b, t);
          return (name === 'max' ? (typeof x === 'bigint' ? x >= y : num(x) >= num(y)) : (typeof x === 'bigint' ? x <= y : num(x) <= num(y))) ? x : y;
        }
        case 'random': return new Dbl(Math.random());
        case 'floorMod': return arith('%', arith('+', arith('%', a, b), b), b);
        case 'floorDiv': return Math.floor(num(a) / num(b));
      }
      throw no();
    }
    if (cls === 'Integer' || cls === 'Long') {
      const t = BOXES[cls];
      if (name === 'parseInt' || name === 'parseLong') return this.parseNum(a, t);
      if (name === 'valueOf') return typeof a === 'string' || a === null ? this.parseNum(a, t) : this.coerce(a, t);
      if (name === 'toString') return String(this.coerce(a, t));
      const radix = { toBinaryString: 2, toOctalString: 8, toHexString: 16 }[name];
      if (radix) return (t === 'int' ? this.coerce(a, t) >>> 0 : BigInt.asUintN(64, this.coerce(a, t))).toString(radix);
      if (name === 'compare') return num(a) < num(b) ? -1 : num(a) > num(b) ? 1 : 0;
      if (name === 'sum') return arith('+', a, b);
      if (name === 'max' || name === 'min') return this.staticMethod('Math', name, args);
      throw no();
    }
    if (cls === 'Double' || cls === 'Float') {
      if (name === 'parseDouble' || name === 'parseFloat') { const r = this.parseNum(a, 'double'); return cls === 'Float' ? new Dbl(r.v, true) : r; }
      if (name === 'valueOf') return typeof a === 'string' || a === null ? this.parseNum(a, 'double') : this.coerce(a, 'double');
      if (name === 'toString') return dblStr(this.coerce(a, 'double'));
      if (name === 'isNaN') return Number.isNaN(num(a));
      if (name === 'compare') return num(a) < num(b) ? -1 : num(a) > num(b) ? 1 : 0;
      throw no();
    }
    if (cls === 'Boolean') {
      if (name === 'parseBoolean' || name === 'valueOf') return typeof a === 'boolean' ? a : a !== null && this.need(a).toLowerCase() === 'true';
      if (name === 'toString') return String(this.bool(a));
      throw no();
    }
    if (cls === 'Character') {
      const c = a instanceof Chr ? String(a) : typeof a === 'number' ? String.fromCharCode(a) : (() => { throw bad(kind(a ?? null), 'char'); })();
      switch (name) {
        case 'isLetter': case 'isAlphabetic': return /\p{L}/u.test(c);
        case 'isDigit':      return /\p{Nd}/u.test(c);
        case 'isLetterOrDigit': return /[\p{L}\p{Nd}]/u.test(c);
        case 'isUpperCase':  return /\p{Lu}/u.test(c);
        case 'isLowerCase':  return /\p{Ll}/u.test(c);
        case 'isWhitespace': return /\s/.test(c);
        case 'toUpperCase': case 'toLowerCase': { const u = c[name](), r = new Chr((u.length === 1 ? u : c).charCodeAt(0)); return a instanceof Chr ? r : r.code; }
        case 'getNumericValue': { const n = parseInt(c, 36); return Number.isNaN(n) ? -1 : n; }
        case 'toString': case 'valueOf': return name === 'valueOf' ? a : c;
      }
      throw no();
    }
    if (cls === 'String') {
      if (name === 'valueOf' || name === 'copyValueOf') return Array.isArray(a) && showType(a.t) === 'char[]' ? a.join('') : this.str(a);
      if (name === 'format') return this.format(args);
      if (name === 'join') { const parts = Array.isArray(b) ? b : b instanceof Coll ? this.sorted(b).map(x => b.set ? x.k : x) : args.slice(1), out = []; for (const p of parts) out.push(await this.str(p)); return out.join(this.need(a)); }
      throw no();
    }
    if (cls === 'System') {
      if (name === 'currentTimeMillis') return BigInt(Date.now());
      if (name === 'nanoTime') return BigInt(Math.round(performance.now() * 1e6));
      if (name === 'lineSeparator') return '\n';
      if (name === 'identityHashCode') return this.hash(a);
      if (name === 'exit') throw { exit: true, message: 'Program ended with System.exit.' };
      if (name === 'arraycopy') {
        const [src, sp, dst, dp, n] = args;
        if (src === null || dst === null) throw javaError('NullPointerException');
        if (sp < 0 || dp < 0 || n < 0 || sp + n > src.length || dp + n > dst.length) throw javaError('ArrayIndexOutOfBoundsException', 'arraycopy: the copy goes past the end of an array');
        src.slice(sp, sp + n).forEach((v, i) => { dst[dp + i] = v; }); return undefined;
      }
      throw no();
    }
    if (cls === 'Arrays') {
      if (a === null && name !== 'toString') throw javaError('NullPointerException');
      if (a !== null && !Array.isArray(a)) throw no();
      const list = async (v, deep) => { if (v === null) return 'null'; const out = []; for (const x of v) out.push(deep && Array.isArray(x) ? await list(x, true) : await this.str(x)); return '[' + out.join(', ') + ']'; };
      const range = (from, to) => { if (from < 0 || from > a.length) throw javaError('ArrayIndexOutOfBoundsException'); const r = a.slice(from, to); while (r.length < to - from) r.push(this.defaultVal(elemType(a.t))); return makeArr(r, a.t); };
      switch (name) {
        case 'stream': { const e = showType(elemType(a.t)), S = { int: 'IntStream', long: 'LongStream', double: 'DoubleStream' }[e] || 'Stream', part = args.length > 2 ? range(args[1], args[2]) : a.slice(); if (S === 'Stream' && this.primitive(e)) throw no(); return this.streamOf(S, [...part]); }
        case 'toString': return list(a, false);
        case 'deepToString': return list(a, true);
        case 'sort': {
          const from = args.length > 2 ? args[1] : 0, to = args.length > 2 ? args[2] : a.length, part = a.slice(from, to);
          if (args.length === 2) {
            if (this.primitive(elemType(a.t))) throw compileError(`no suitable method found for sort(${kind(a)},Comparator): use an array of objects such as Integer[]`);
            const by = b === null ? null : this.func(b, 'Comparator', [showType(elemType(a.t))]);
            (await this.sortList(part, by)).forEach((v, i) => { a[i] = v; }); return undefined;
          }
          if (part.some(x => x instanceof Obj)) { (await this.sortList(part)).forEach((v, i) => { a[from + i] = v; }); return undefined; }
          if (part.some(x => x === null)) throw javaError('NullPointerException');
          part.sort((x, y) => x instanceof Dbl ? x.v - y.v : isNum(x) ? num(x) - num(y) : x < y ? -1 : x > y ? 1 : 0).forEach((v, i) => { a[from + i] = v; });
          return undefined;
        }
        case 'fill': { const v = this.coerce(args[args.length - 1], elemType(a.t)); for (let i = args.length > 2 ? args[1] : 0, e = args.length > 2 ? args[2] : a.length; i < e; i++) a[i] = v; return undefined; }
        case 'copyOf': if (b < 0) throw javaError('NegativeArraySizeException', String(b)); return range(0, b);
        case 'copyOfRange': return range(args[1], args[2]);
        case 'equals': return Array.isArray(b) && a.length === b.length && a.every((v, i) => isNum(v) || typeof v !== 'object' || v === null ? same(v, b[i]) : v === b[i]);
      }
      throw no();
    }
    throw no();
  }
}

root.JavaInterpreter = JavaInterpreter;
if (typeof module !== 'undefined' && module.exports) module.exports = { JavaInterpreter };
})(typeof window !== 'undefined' ? window : globalThis);
