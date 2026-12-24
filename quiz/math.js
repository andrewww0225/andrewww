/* ---------- 數學式：把題庫裡 $…$ 的 LaTeX 換成瀏覽器內建的 MathML，不用外部函式庫 ---------- */
// 只認得下面列出的寫法（夠轉學考用）；遇到不認得的指令會丟錯，tools/check-bank.ps1 會列出來
const MATH_SYM = { // 指令: [標籤, 字元]
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Pi: 'Π', Sigma: 'Σ', Omega: 'Ω', infty: '∞', ell: 'ℓ', emptyset: '∅', angle: '∠', triangle: '△', degree: '°'
};
const MATH_OP = {
  cdot: '·', times: '×', div: '÷', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', equiv: '≡', sim: '∼',
  to: '→', rightarrow: '→', leftarrow: '←', Rightarrow: '⇒', iff: '⇔', uparrow: '↑', downarrow: '↓', in: '∈', cup: '∪', cap: '∩', subset: '⊂', partial: '∂', nabla: '∇',
  ldots: '…', dots: '…', cdots: '⋯', mid: '|', perp: '⊥', forall: '∀', exists: '∃', parallel: '∥', cong: '≅', notin: '∉', because: '∵', therefore: '∴', circ: '∘'
};
const MATH_BIG = { int: '∫', iint: '∬', iiint: '∭', oint: '∮', sum: '∑', prod: '∏' };
const MATH_FN = ['sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'ln', 'log', 'exp', 'lim', 'max', 'min'];
const MATH_SPACE = { ',': .17, ':': .22, ';': .28, '!': -.17, ' ': .25, quad: 1, qquad: 2 };

function mathHtml(src, block) {
  const found = [...src.matchAll(/\\[a-zA-Z]+|\\[\s\S]|\d+(?:[.,]\d+)*|'+|[^\s]/g)];
  const toks = found.map(m => m[0]), pos = found.map(m => m.index);
  let p = 0;
  const fail = m => { throw new Error(`數學式「${src}」：${m}`); };
  const mo = (c, attr = '') => `<mo${attr}>${esc(c)}</mo>`;
  const row = a => a.length === 1 ? a[0] : `<mrow>${a.join('')}</mrow>`;
  const space = w => `<mspace width="${w}em"></mspace>`;
  const rawGroup = () => { // \text{…}：大括號裡原封不動，空格也留著
    if (toks[p] !== '{') fail('少了 {');
    const start = pos[p] + 1;
    for (let depth = 0; p < toks.length; p++) {
      if (toks[p] === '{') depth++;
      else if (toks[p] === '}' && !--depth) return src.slice(start, pos[p++]);
    }
    fail('少了 }');
  };
  const group = () => { // {…} 或單一個符號
    if (p >= toks.length) fail('結尾少了東西');
    if (toks[p] !== '{') {
      if (/^\d./.test(toks[p])) { // 和 LaTeX 一樣，\frac16 是六分之一：沒有大括號就只拿一個數字
        const rest = toks[p].slice(1), more = rest[0] === ',' ? [',', rest.slice(1)] : [rest]; // x_1,2 後面的逗號另外算
        toks.splice(p, 1, toks[p][0], ...more);
        pos.splice(p, 1, pos[p], ...more.map((m, i) => pos[p] + 1 + i));
      }
      return atom().html;
    }
    p++;
    const inner = list(['}']);
    p++;
    return row(inner);
  };
  const fence = c => {
    if (c === undefined) fail('\\left 或 \\right 後面少了括號');
    if (c === '.') return '';
    const ch = { '\\{': '{', '\\}': '}', '\\|': '‖', '\\langle': '⟨', '\\rangle': '⟩' }[c] || c;
    return mo(ch, ' stretchy="true" symmetric="true" lspace="0" rspace="0"');
  };
  const table = name => {
    const rows = [[]];
    for (;;) {
      rows[rows.length - 1].push(row(list(['&', '\\\\', '\\end'])));
      const t = toks[p++];
      if (t === '&') continue;
      if (t === '\\\\') { if (toks[p] !== '\\end') { rows.push([]); continue; } p++; }
      break;
    }
    if (rawGroup() !== name) fail(`\\begin{${name}} 沒有對應的 \\end`);
    const eq = name === 'aligned', cases = name === 'cases';
    const cells = rows.map(r => `<mtr>${r.map((c, i) =>
      `<mtd style="text-align:${eq ? (i % 2 ? 'left' : 'right') : cases ? 'left' : 'center'};padding:${eq ? '.25em 0' : '.15em .4em'}">${c}</mtd>`).join('')}</mtr>`).join('');
    const t = `<mtable${eq ? ' displaystyle="true"' : ''}>${cells}</mtable>`;
    if (eq || name === 'matrix') return t;
    const f = { cases: ['{', '.'], pmatrix: ['(', ')'], bmatrix: ['[', ']'], vmatrix: ['|', '|'] }[name] || fail(`不認得的環境 ${name}`);
    return `<mrow>${fence(f[0])}${t}${fence(f[1])}</mrow>`;
  };
  // 一個單位。type：ord 一般、fn 函數名、op 運算符號、big 大型運算子（上下限）、open 左括號、sp 空白
  function atom() {
    const t = toks[p++];
    if (t === '{') { p--; return { type: 'ord', html: group() }; }
    if (/^\.?\d/.test(t)) return { type: 'ord', html: `<mn>${t}</mn>` };
    if (/^[a-zA-Z]$/.test(t)) return { type: 'ord', html: `<mi>${t}</mi>` };
    if (t === '-') return { type: 'op', html: mo('−') };
    if (t === '(' || t === '[') return { type: 'open', html: mo(t, ' stretchy="false"') };
    if (t === ')' || t === ']') return { type: 'ord', html: mo(t, ' stretchy="false"') };
    if (t === '|') return { type: 'ord', html: mo('|', ' stretchy="false" lspace="0" rspace="0"') };
    if (t === ',') return { type: 'op', html: mo(',') };
    if (/^[+=<>/:;!.*?%]$/.test(t)) return { type: 'op', html: '/!%.*'.includes(t) ? mo(t, ' lspace="0" rspace="0"') : mo(t) };
    if (t[0] !== '\\') {
      if (/[^\x00-\x7f]/.test(t)) return { type: 'ord', html: `<mtext>${esc(t)}</mtext>` };
      fail(`不認得的符號 ${t}`);
    }
    const c = t.slice(1);
    if (c === '{' || c === '}') return { type: c === '{' ? 'open' : 'ord', html: mo(c, ' stretchy="false"') };
    if (c === '%' || c === '$' || c === '&') return { type: 'ord', html: `<mtext>${esc(c)}</mtext>` };
    if (c in MATH_SPACE) return { type: 'sp', html: space(MATH_SPACE[c]) };
    if (c in MATH_SYM) return { type: 'ord', html: `<mi mathvariant="normal">${MATH_SYM[c]}</mi>` };
    if (c in MATH_BIG) return { type: 'big', over: c === 'sum' || c === 'prod', html: mo(MATH_BIG[c]) };
    if (c === 'partial' || c === 'nabla') return { type: 'ord', html: `<mi mathvariant="normal">${MATH_OP[c]}</mi>` };
    if (c in MATH_OP) return { type: 'op', html: mo(MATH_OP[c]) };
    if (MATH_FN.includes(c)) return { type: 'fn', over: ['lim', 'max', 'min'].includes(c), html: `<mi mathvariant="normal">${c}</mi>` };
    switch (c) {
      case 'frac': case 'tfrac': case 'dfrac': {
        const a = group(), b = group(), f = `<mfrac>${a}${b}</mfrac>`;
        return { type: 'ord', html: c === 'dfrac' ? `<mstyle displaystyle="true">${f}</mstyle>` : c === 'tfrac' ? `<mstyle displaystyle="false">${f}</mstyle>` : f };
      }
      case 'sqrt': {
        if (toks[p] !== '[') return { type: 'ord', html: `<msqrt>${group()}</msqrt>` };
        p++;
        const n = row(list([']']));
        p++;
        return { type: 'ord', html: `<mroot>${group()}${n}</mroot>` };
      }
      case 'text': return { type: 'ord', html: `<mtext>${esc(rawGroup().replace(/\\([$%&{}])/g, '$1')).replace(/^ | $/g, ' ')}</mtext>` };
      case 'mathbf': return { type: 'ord', html: `<mi mathvariant="normal" style="font-weight:bold">${esc(rawGroup())}</mi>` };
      case 'mathbb': { const x = rawGroup(); return { type: 'ord', html: `<mi mathvariant="normal">${{ R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ' }[x] || fail(`\\mathbb{${x}}`)}</mi>` }; }
      case 'overline': return { type: 'ord', html: `<mover>${group()}<mo stretchy="true">‾</mo></mover>` };
      case 'bar': return { type: 'ord', html: `<mover accent="true">${group()}<mo stretchy="false">¯</mo></mover>` };
      case 'vec': return { type: 'ord', html: `<mover accent="true">${group()}<mo stretchy="false">→</mo></mover>` };
      case 'overrightarrow': return { type: 'ord', html: `<mover accent="true">${group()}<mo stretchy="true">→</mo></mover>` };
      case 'ans': return { type: 'ord', html: `<mtext class="ansbox">${esc(rawGroup())}</mtext>` }; // 選填題要填的格子：\ans{13-1}
      case 'left': {
        const open = fence(toks[p++]), inner = list(['\\right']);
        p++;
        return { type: 'ord', html: `<mrow>${open}${inner.join('')}${fence(toks[p++])}</mrow>` };
      }
      case 'begin': return { type: 'ord', html: table(rawGroup()) };
    }
    fail(`不認得的指令 \\${c}`);
  }
  function list(stops) {
    const out = [];
    let prev = null, gap = false; // gap：剛放過空白
    while (p < toks.length && !stops.includes(toks[p])) {
      const tok = toks[p];
      if (['}', '&', '\\right', '\\end', '\\\\'].includes(tok)) fail(`多了 ${tok}`);
      if (tok === '\\displaystyle') { // 後面的式子用獨立一行的大小
        p++;
        const was = block;
        block = true;
        out.push(`<mstyle displaystyle="true">${list(stops).join('')}</mstyle>`);
        block = was;
        break;
      }
      const a = atom();
      // 開頭、左括號、另一個運算符號後面的正負號是「負 1」不是「減 1」，前後不留空
      if (/^(-|\+|\\pm|\\mp)$/.test(tok) && (!prev || prev.type !== 'ord')) a.html = a.html.replace('<mo>', '<mo form="prefix" lspace="0" rspace="0">');
      let sub = '', sup = '', prime = '';
      while (p < toks.length && (toks[p] === '_' || toks[p] === '^' || toks[p][0] === "'")) {
        const t = toks[p++];
        if (t[0] === "'") prime = mo({ 1: '′', 2: '″', 3: '‴' }[t.length] || fail('太多撇號'), ' lspace="0" rspace="0"');
        else if (t === '_') sub = group();
        else sup = group();
      }
      if (prime) sup = sup ? `<mrow>${prime}${sup}</mrow>` : prime;
      const over = a.over && (block || a.type === 'fn'); // 行內的 ∑ 上下限放旁邊，lim 一律放下面
      if (sub && sup) a.html = over ? `<munderover>${a.html}${sub}${sup}</munderover>` : `<msubsup>${a.html}${sub}${sup}</msubsup>`;
      else if (sub) a.html = over ? `<munder>${a.html}${sub}</munder>` : `<msub>${a.html}${sub}</msub>`;
      else if (sup) a.html = over ? `<mover>${a.html}${sup}</mover>` : `<msup>${a.html}${sup}</msup>`;
      // sin x、2 ln x：函數名和前後的字之間留一點空（後面接括號就不用）
      if (!gap && prev && (a.type === 'fn' ? prev.type === 'ord' : prev.type === 'fn' && a.type !== 'open' && a.type !== 'sp')) out.push(space(.17));
      out.push(a.html);
      gap = a.type === 'sp';
      if (!gap) prev = a;
    }
    if (p >= toks.length && stops.length) fail(`少了 ${stops[0]}`);
    return out;
  }
  const inner = list([]);
  return `<math${block ? ' displaystyle="true"' : ''}>${row(inner)}</math>`; // 獨立一行的式子外面由 rich() 包 .mb，靠左、可以左右滑
}
