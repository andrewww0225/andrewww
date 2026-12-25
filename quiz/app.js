/* ---------- 題庫註冊 ---------- */
const subjects = Object.create(null);
const subjectOrder = [];
window.QUIZ = {
  register(s) {
    s.issues = [];
    s.questions.forEach((q, i) => {
      if (q.tf !== undefined) { q.opts = TF_OPTS; q.a = TF_OPTS[q.tf ? 0 : 1]; } // 是非題
      if (q.fill !== undefined) { q.opts = FILL_KEYS; q.a = [...q.fill.replace(/-/g, '−')]; } // 選填題：一格填一個數字或符號
      if (!q.opts && q.g) q.opts = ((s.passages || {})[q.g] || {}).bank; // 文意選填：整組共用文章的選項
      if (q.sol !== undefined) q.opts = []; // 計算題：沒有選項，看完答案自己按對或錯
      // ans 用選項字母寫答案（"B"；複選寫 "AC"），換成選項文字
      if (q.ans && q.a === undefined && Array.isArray(q.opts)) {
        const picked = [...q.ans].map(c => q.opts[LETTERS.indexOf(c)]);
        q.a = picked.length > 1 || q.multi ? picked : picked[0]; // multi：多選題，就算答案只有一個
        if (q.alt) q.alt = [...q.alt].map(c => q.opts[LETTERS.indexOf(c)]); // alt：官方公布也算對的另一組答案
      }
      const ans = Array.isArray(q.a) ? q.a : [q.a];
      if (q.sol !== undefined) { if (!String(q.sol).trim()) s.issues.push(`第 ${q.no || i + 1} 題沒有答案`); }
      else if (!Array.isArray(q.opts) || q.opts.length < 2) s.issues.push(`第 ${i + 1} 題選項不足`);
      else if (!ans.every(a => q.opts.includes(a))) s.issues.push(`第 ${i + 1} 題的答案不在選項裡`);
      // 統測用卷名加題號當代號，之後修錯字才不會弄丟錯題紀錄
      q.num = q.n || i + 1; // 課本原題號（資料檔照課本順序寫；中間有題目沒收時，用 n 寫原題號）
      q.key = s.zone ? s.id + '#' + (q.no ? (q.sec || '') + q.no : q.num) : hash(q.q + '|' + (q.opts || []).join('|'));
      q.sid = s.group || s.id; // 錯題記在哪個科目（每日 10 題會混著兩科）
      if (s.slides) q.slides = s.slides;
      if (s.rich) q.rich = true; // 題目和詳解用 rich() 的標記
      if (s.math) q.math = true; // 文字裡的 $…$ 是數學式，錢的符號寫 \$
      if (q.g) { // 同一篇文章的題組
        q.pas = (s.passages || {})[q.g];
        if (q.pas) q.pas.trName = s.trName;
        else s.issues.push(`第 ${i + 1} 題找不到文章 ${q.g}`);
      }
    });
    if (s.needExp) s.questions = s.questions.filter(q => (q.exp || '').trim()); // 沒有詳解就不出這題，check-bank 會列出來
    if (!s.group) {
      subjects[s.id] = s;
      subjectOrder.push(s.id);
      return;
    }
    // 有 group 的檔案是某科目的一章，併進同一個科目；大轉的檔案是一份考卷，章節寫在每一題的 ch
    const order = ((ZONES[s.zone] || {}).chapters || {})[s.group];
    let g = subjects[s.group];
    if (!g) {
      g = subjects[s.group] = { id: s.group, name: s.groupName, zone: s.zone, chapters: [], questions: [], issues: [] };
      if (order) g.papers = []; // 大轉可以選章節，也可以選考卷
      subjectOrder.push(s.group);
    }
    s.questions.forEach(q => {
      q.chapter = order ? q.ch : s.name;
      if (order) q.paper = s.name;
      if (order && !order.includes(q.ch)) s.issues.push(`第 ${q.no} 題的章節「${q.ch}」不在清單裡`);
    });
    g.questions.push(...s.questions);
    (order ? g.papers : g.chapters).push({ name: s.name, count: s.questions.length });
    if (order) g.chapters = order.map(name => ({ name, count: g.questions.filter(q => q.chapter === name).length })).filter(c => c.count);
    g.issues.push(...s.issues.map(t => s.name + ' ' + t));
  }
};

function hash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

/* ---------- 本機儲存（失敗時不影響使用） ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const prefs = Object.assign({ shuffleQ: true, shuffleO: true, practiceSize: 'all', examSize: '50', eggs: true, eggPct: null }, store.get('quiz:prefs', {}));
const savePrefs = () => store.set('quiz:prefs', prefs);
const getWrong = id => store.get('quiz:wrong:' + id, {}) || {};
const setWrong = (id, w) => store.set('quiz:wrong:' + id, w);
const wrongCount = (id, qs = subjects[id].questions) => {
  const w = getWrong(id);
  return qs.filter(q => w[q.key]).length;
};
// 目前勾選的章節（kind 是 chapters）或考卷（papers，只有大轉有）；沒有勾或全勾就是全部
const selected = (id, kind) => ((prefs[kind] || {})[id] || []).filter(n => (subjects[id][kind] || []).some(c => c.name === n));
function pool(id) {
  const chs = selected(id, 'chapters'), papers = selected(id, 'papers');
  return subjects[id].questions.filter(q => (!chs.length || chs.includes(q.chapter)) && (!papers.length || papers.includes(q.paper)));
}
function setSelected(id, kind, names) {
  prefs[kind] = { ...prefs[kind], [id]: names.length === subjects[id][kind].length ? [] : names };
  savePrefs();
  renderSubject(id);
}
function toggleChip(id, kind, k) {
  const { name } = subjects[id][kind][k], sel = selected(id, kind);
  setSelected(id, kind, sel.includes(name) ? sel.filter(n => n !== name) : [...sel, name]);
}
const selectLearned = id => setSelected(id, 'chapters', learnedChapters(ZONES[subjects[id].zone], id).filter(n => subjects[id].chapters.some(c => c.name === n)));

/* ---------- 工具 ---------- */
const $app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// 投影片圖：題庫有設 slides 資料夾時，exp 裡寫到的「投影片 p16、p18」「p2～3」那幾頁
function slidesHtml(q) {
  if (!q.exp || !q.slides) return '';
  const pages = new Set();
  for (const m of q.exp.matchAll(/投影片\s*((?:p\d+(?:[～~–-]p?\d+)?[、,，\s]*)+)/g))
    for (const [, a, b] of m[1].matchAll(/p(\d+)(?:[～~–-]p?(\d+))?/g))
      for (let n = +a; n <= Math.min(+(b || a), +a + 5); n++) pages.add(n);
  return [...pages].map(n => `<img class="slide" src="${q.slides}p${n}.jpg" loading="lazy" alt="投影片 p${n}">`).join('');
}
// 統測題庫的標記：[u]底線[/u]、[uu]雙底線[/uu]、[b]、[i]、____ 空格、__①__ 編號的空格、[img:檔名 寬x高] 獨佔一行，
// | 開頭的行是表格（! 標題格、^ 和上面那格合併、< 和左邊那格合併）。先 esc() 再換成標籤，資料裡寫 HTML 不會生效
const richInline = s => esc(s)
  .replace(/\[(\/?)([ubi]|su[pb])\]/g, '<$1$2>')
  .replace(/\[uu\]/g, '<u class="uu">').replace(/\[\/uu\]/g, '</u>')
  .replace(/__([①-⑳甲乙丙丁戊己]|\d{1,2})__/g, '<span class="bl">$1</span>')
  .replace(/_{4,}/g, '<span class="bl">　　</span>');
function richTable(lines) {
  const rows = lines.map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
  return `<div class="tbl"><table>${rows.map((r, y) => `<tr>${r.map((c, x) => {
    if (c === '^' || c === '<') return '';
    let down = 1, right = 1;
    while (rows[y + down] && rows[y + down][x] === '^') down++;
    while (r[x + right] === '<') right++;
    const tag = c[0] === '!' ? 'th' : 'td';
    return `<${tag}${down > 1 ? ` rowspan="${down}"` : ''}${right > 1 ? ` colspan="${right}"` : ''}>${richInline(c.replace(/^!/, ''))}</${tag}>`;
  }).join('')}</tr>`).join('')}</table></div>`;
}
// 數學式先換成代號放旁邊，等其他標記處理完再放回去，裡面的 | _ [ ] 才不會被當成標記
function takeMath(text, maths) {
  return text.replace(/\\\$|\$\$([\s\S]+?)\$\$|\$((?:\\.|[^$\\])+)\$/g, (m, block, inline) => {
    if (m === '\\$') return '$';
    try { maths.push(mathHtml(block || inline, !!block)); } catch (e) { maths.push(`<code class="math-bad">${esc(m)}</code>`); }
    return (block ? '\uE002' : '\uE000') + (maths.length - 1) + '\uE001';
  });
}
function rich(text, math) {
  const maths = [];
  if (math) text = takeMath(String(text), maths);
  let html = '', table = [], br = ''; // 表格和圖自己就佔一行，後面的文字不用再換行
  const endTable = () => { if (table.length) { html += richTable(table); table = []; br = ''; } };
  for (const line of String(text).split('\n')) {
    if (line[0] === '|') { table.push(line); continue; }
    endTable();
    const img = line.match(/^\[img:([\w.-]+) (\d+)x(\d+)\]$/);
    if (img) {
      const [, name, w, h] = img, src = `img/${{ dz: 'dazhuan', gsat: 'gsat' }[name.split('-')[0]] || 'tongce'}/${name}`;
      html += `<a class="fig${+h > +w ? ' tall' : ''}" href="${src}" target="_blank" rel="noopener"><img src="${src}" width="${w}" height="${h}" loading="lazy" alt="題目附圖，點一下看大圖"></a>`;
      br = '';
    } else if (/^\uE002\d+\uE001$/.test(line)) { // 獨立一行的數學式
      html += `<div class="mb">${line}</div>`;
      br = '';
    } else {
      html += br + richInline(line);
      br = '\n';
    }
  }
  endTable();
  return math ? html.replace(/[\uE000\uE002](\d+)\uE001/g, (m, i) => maths[i]) : html;
}
const txt = (q, s) => q.rich ? rich(s, q.math) : esc(s);
// 詳解行首的【理由】【其他選項】…標成小標
const richLabels = (s, math) => rich(s, math).replace(/(^|\n|<\/div>)【([^】]{1,6})】/g, '$1<b class="lb">$2</b>　');
// 題目文字：對話、附表格這種有好幾行的用一般粗細，整段粗體不好讀
const stemHtml = (q, id) => `<div class="q-text${q.math || (q.rich && q.q.includes('\n')) ? ' long' : ''}"${id ? ` id="${id}"` : ''}>${txt(q, q.q)}</div>`;
// 題組的文章。標題會透露文章主題，作答後（done）才顯示
function pasHtml(q, open, done, attrs = '') {
  if (!q.pas) return '';
  return `<details class="pas" ${open ? 'open' : ''} ${attrs}><summary>文章${done ? '：' + esc(q.pas.title) : ''}</summary><div>${rich(q.pas.text, q.math)}</div></details>`;
}
const paperNo = q => `${q.paper} ${q.sec || ''}第 ${q.no} 題`; // 大轉：哪一份考卷的第幾題
const srcLabel = q => q.paper ? `${paperNo(q)}・${q.chapter}` : q.rich ? `${q.chapter} ${examNo(q)}` : q.chapter;
const examNo = q => q.no || q.as ? `${q.sec}第 ${q.no || q.as} 題` : `第 ${q.num} 題`; // no：另外編號的大題（學測的中譯英）；as：考卷上印的編號（110 以前數學選填題的 A、B…）
// 解析：預設把投影片放在文字上面；練習模式傳 false，圖改放到「下一題」按鈕下面，才不會把按鈕擠下去
function expHtml(q, withSlides = true) {
  if (!q.exp) return '';
  if (q.rich) return `<div class="exp">${richLabels(q.exp, q.math)}${q.pas && q.pas.tr
    ? `<details class="pas"><summary>${esc(q.pas.trName)}</summary><div>${richLabels(q.pas.tr, q.math)}</div></details>` : ''}</div>`;
  return `<div class="exp">${withSlides ? slidesHtml(q) : ''}${esc(q.exp)}</div>`;
}
// 計算題的答案和步驟
const solHtml = q => `<div class="feedback sol"><div class="sol-a"><b class="lb">答案</b>　${txt(q, q.sol)}</div>${expHtml(q)}</div>`;
const LETTERS = 'ABCDEFGHIJ';
const TF_OPTS = ['True（對）', 'False（錯）'];
const FILL_KEYS = ['−', '±', ...'0123456789', '⌫']; // 選填題的按鍵，和答題卷一樣
const fillText = (q, list) => list.map((c, k) => `${q.num}-${k + 1} 填 ${c}`).join('、');
const listText = (q, list) => q.fill ? fillText(q, list) : list.join('、'); // 答案或作答內容寫成一行
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// 選項裡有「以上皆是」「選項(A)(B)」之類參照順序的字樣時，不打亂這題的選項
const ORDER_BOUND = /以上|皆是|皆非|皆對|皆錯|兩者|前述|選項|[（(][A-Ea-e][)）]/;
const ORDER_BOUND_EN = /\b(none|all|both|neither) (of )?(the|these|above)\b.*(above|correct|listed|apply)|\ball above\b/i; // 大轉：None of the above…
const answersOf = q => Array.isArray(q.a) ? q.a : [q.a];
const answerText = q => listText(q, answersOf(q)) + (q.alt ? ' 或 ' + listText(q, q.alt) : '');
// 統測有整組選項都是「①②」「甲、丙」這種組合的，照原本順序比較好找
const COMBO = /^[①-⑳甲乙丙丁戊ⅠⅡⅢⅣA-E、，\s]+$/;
const keepOrder = q => q.opts === TF_OPTS || q.fill || q.keep || (q.pas && q.pas.bank) || q.opts.some(o => ORDER_BOUND.test(o)) || (q.rich && (q.opts.every(o => COMBO.test(o)) || q.opts.some(o => ORDER_BOUND_EN.test(o))));

// 出題單位：一般題目一題一個；同一篇文章的題目綁成一個，不拆開、照原本順序
function unitsOf(questions) {
  const units = [];
  for (const q of questions) {
    const last = units[units.length - 1];
    if (q.pas && last && last[0].pas === q.pas) last.push(q); else units.push([q]);
  }
  return units;
}
// fits[i][r]：只用第 i 個以後的單位，能不能剛好湊到 r 題
function fitTable(units, n) {
  const fits = units.map(() => []);
  fits.push([true]);
  for (let i = units.length - 1; i >= 0; i--)
    for (let r = 0; r <= n; r++) fits[i][r] = !!(fits[i + 1][r] || (r >= units[i].length && fits[i + 1][r - units[i].length]));
  return fits;
}
// 從前面開始挑，剛好湊滿 n 題（全是單題時就等於取前 n 題）；題組湊不出剛好 n 題就取最接近又不超過的
function pickUnits(units, n) {
  const fits = fitTable(units, n);
  while (!fits[0][n]) n--;
  return units.filter((u, i) => {
    if (u.length > n || !fits[i + 1][n - u.length]) return false;
    n -= u.length;
    return true;
  });
}
const mixed = units => prefs.shuffleQ ? shuffle(units) : units;
// 統測模擬考：各大題（sec）照整份考卷的比例出題，也照考卷的大題順序排
function pickBySection(questions, n) {
  const secs = [...new Set(questions.map(q => q.sec))].map(sec => mixed(unitsOf(questions.filter(q => q.sec === sec))));
  let best = [{ off: 0, take: [] }]; // best[t]：前幾個大題共出 t 題時，離比例最近的分法
  for (const units of secs) {
    const want = units.flat().length / questions.length * n, fits = fitTable(units, n)[0], next = [];
    best.forEach((b, t) => {
      for (let k = 0; t + k <= n; k++) {
        const off = b.off + (k - want) ** 2;
        if (fits[k] && !(next[t + k] && next[t + k].off <= off)) next[t + k] = { off, take: [...b.take, k] };
      }
    });
    best = next;
  }
  while (!best[n]) n--;
  return secs.flatMap((units, i) => pickUnits(units, best[n].take[i]));
}

const toItem = q => ({
  q,
  opts: prefs.shuffleO && !keepOrder(q) ? shuffle(q.opts) : [...q.opts],
  multi: Array.isArray(q.a), // 要按「確認答案」的題目（多選、選填）
  picked: [],
  judged: false,
  correct: false
});
function buildItems(questions, size, bySection) {
  const n = size === 'all' ? questions.length : Math.min(Number(size), questions.length);
  return (bySection ? pickBySection(questions, n) : pickUnits(mixed(unitsOf(questions)), n)).flat().map(toItem);
}

function judge(item) {
  const hit = ans => item.picked.length === ans.length && item.picked.every((p, k) => item.q.fill ? p === ans[k] : ans.includes(p));
  item.correct = hit(answersOf(item.q)) || !!item.q.alt && hit(item.q.alt);
  item.judged = true;
  if (item.picked.length) record(item); // 模擬考沒寫的題目算錯，但不收進錯題本
}
// 答錯加進錯題本，答對就從錯題本移除
function record(item) {
  const id = item.q.sid, w = getWrong(id);
  if (item.correct) delete w[item.q.key];
  else w[item.q.key] = (w[item.q.key] || 0) + 1;
  setWrong(id, w);
  if (subjects[id].zone) zoneMark(item.q, item.correct); // 排下次出現的日子，在 zones.js
}

/* ---------- 路由 ---------- */
let session = null;
const go = h => { window.scrollTo(0, 0); if (location.hash === h) route(); else location.hash = h; };
window.addEventListener('hashchange', route);

function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  if (parts[0] === 's' && subjects[parts[1]]) {
    const id = parts[1], mode = parts[2];
    if (!mode) return renderSubject(id);
    if (mode === 'browse') return renderBrowse(id);
    if (mode === 'essay' && essaysOf(id).length) return renderEssay(id);
    if (mode === 'guess' && guessesOf(id).length) return renderEssay(id, 'guess');
    if (!session || session.subjectId !== id || session.mode !== mode) return location.replace('#/s/' + id);
    return mode === 'exam' ? renderExam() : renderPractice();
  }
  if (parts[0] === 'z' && Object.prototype.hasOwnProperty.call(ZONES, parts[1]) && zoneSubjects(ZONES[parts[1]]).length) return renderZone(ZONES[parts[1]], parts[2]);
  renderHome();
}

/* ---------- 首頁 ---------- */
function renderHome() {
  session = null;
  document.title = '土豆集散地';
  const shown = new Set(); // 同一個專區的科目收在同一張卡片裡
  const cards = subjectOrder.filter(id => subjects[id]).map(id => {
    const s = subjects[id], w = wrongCount(id);
    if (s.zone) return shown.has(s.zone) ? '' : (shown.add(s.zone), zoneCard(ZONES[s.zone]));
    return `<button class="card subject" onclick="go('#/s/${id}')">
      <div><div class="name">${esc(s.name)}</div>
      <div class="muted">${s.chapters ? s.chapters.length + ' 章・' : ''}${s.questions.length} 題${w ? `<span class="pill">錯題 ${w}</span>` : ''}</div></div>
      <span class="arrow">›</span></button>`;
  }).join('');
  $app.innerHTML = `<h1>土豆集散地</h1><p class="muted" style="margin-top:0">選一個科目開始</p>
    ${cards || '<div class="card muted">目前沒有科目。</div>'}`;
}

/* ---------- 科目頁 ---------- */
const sizeLabel = (n, all) => `${all ? '全部 ' : ''}${n} 題`;
function sizeSelect(name, value, total, choices, label = sizeLabel) {
  const opts = choices.filter(n => n < total).map(n => `<option value="${n}" ${value == n ? 'selected' : ''}>${label(n)}</option>`).join('');
  return `<select onchange="prefs.${name}=this.value;savePrefs()">${opts}
    <option value="all" ${value === 'all' || Number(value) >= total ? 'selected' : ''}>${label(total, true)}</option></select>`;
}

function renderSubject(id) {
  session = null;
  const s = subjects[id], qs = pool(id), total = qs.length, w = wrongCount(id, qs);
  const last = store.get('quiz:last:' + id, null);
  const sel = selected(id, 'chapters'), papers = selected(id, 'papers');
  const z = ZONES[s.zone], text = z && z.text; // 專區的說法寫在 zones.js（統測：章節＝學年度，題數用考卷的說法）
  const examTotal = qs.filter(q => q.sol === undefined).length;
  const onePaper = sel.length === 1 || (s.chapters || []).length === 1; // 只選一個學年度時，全部就是那一份考卷
  const examLabel = z && z.bySection ? (n, all) => n === z.paper || (all && onePaper) ? `整份 ${n} 題` : sizeLabel(n, all && (!z.paper || n > 100)) : sizeLabel;
  const learned = z && learnedChapters(z, id); // 大轉：還沒學到的章節用虛線框
  const chips = (kind, on, all) => `<div class="chips">
        <button class="chip ${on.length ? '' : 'on'}" onclick="setSelected('${id}', '${kind}', [])">${all}</button>
        ${s[kind].map((c, k) => `<button class="chip ${on.includes(c.name) ? 'on' : ''}${learned && kind === 'chapters' && !learned.includes(c.name) ? ' later' : ''}"
          onclick="toggleChip('${id}', '${kind}', ${k})">${esc(c.name)}<span class="muted"> ${c.count}</span></button>`).join('')}
      </div>`;
  const chapterCard = s.chapters && s.chapters.length > 1 ? `
    <div class="card"><h2>${z ? text.filter : '章節'}</h2><p class="muted" style="margin:0 0 10px">${z ? text.filterHint
      : '點章節可以只刷那幾章（可以多選），點「全部」就是整個科目。'}</p>
      ${chips('chapters', sel, `全部 ${s.questions.length} 題`)}
      ${learned ? `<p style="margin:10px 0 0"><button class="link-btn" onclick="selectLearned('${id}')">只選學到的章節（到${learnedTo(z, id)}）</button></p>` : ''}
      ${s.papers ? `<h2 style="margin-top:16px">考卷</h2>${chips('papers', papers, '全部')}` : ''}</div>` : '';
  document.title = s.name + '｜土豆集散地';
  $app.innerHTML = `
    <div class="topbar">${z ? `<button class="link-btn" onclick="go('${zoneHash(z)}')">‹ ${z.name}</button>`
      : `<button class="link-btn" onclick="go('#/')">‹ 所有科目</button>`}</div>
    <h1>${esc(s.name)}</h1>
    <p class="muted" style="margin-top:0">${sel.length ? `已選 ${sel.length} ${z ? text.unit : '章'}・` : ''}${papers.length ? `已選 ${papers.length} 份考卷・` : ''}共 ${total} 題${last ? `　·　上次模擬考 ${last.score} / ${last.total}` : ''}</p>
    ${z ? `<p class="muted">${z.note}</p>` : ''}
    ${s.issues.length ? `<div class="warn">題庫有問題，這些題目可能無法正確批改：${s.issues.map(esc).join('、')}</div>` : ''}
    <div class="card mode">
      <h2>瀏覽題庫</h2>
      <p class="muted">${z ? text.browse(s.questions.length)
        : `照章節和課本原題號列出全部 ${s.questions.length} 題和答案，不計分。`}</p>
      <div class="row"><button class="btn secondary" onclick="go('#/s/${id}/browse')">打開題庫</button></div>
    </div>
    ${essaysOf(id).length ? `<div class="card mode">
      <h2>簡答題重點</h2>
      <p class="muted">老師圈的 ${essaysOf(id).length} 題簡答題，附課本整理的答案和出處。</p>
      <div class="row"><button class="btn secondary" onclick="go('#/s/${id}/essay')">打開重點表</button></div>
    </div>` : ''}
    ${guessesOf(id).length ? `<div class="card mode">
      <h2>Claude 推測之申論題可能題目</h2>
      <p class="muted">依課本頁面推測的 ${guessesOf(id).length} 題申論方向和答題重點，不是老師說會考的。</p>
      <div class="row"><button class="btn secondary" onclick="go('#/s/${id}/guess')">打開推測題</button></div>
    </div>` : ''}
    ${chapterCard}
    <div class="card mode">
      <h2>練習模式</h2>
      <p class="muted">${z ? text.practice : '一次一題，選完馬上知道對錯和正確答案。'}</p>
      <div class="row">${sizeSelect('practiceSize', prefs.practiceSize, total, [10, 20, 50, 100])}
        <button class="btn" onclick="start('${id}','practice')">開始練習</button></div>
    </div>
    ${s.questions.every(q => q.sol !== undefined) ? '' : `<div class="card mode">
      <h2>模擬考</h2>
      <p class="muted">${z ? text.exam : '全部寫完再交卷，交卷後一次批改、算分數。'}</p>
      <div class="row">${sizeSelect('examSize', prefs.examSize, examTotal, [20, 50, 100], examLabel)}
        <button class="btn" onclick="start('${id}','exam')">開始考試</button></div>
    </div>`}
    <div class="card mode">
      <h2>錯題本 ${w ? `<span class="pill">${w} 題</span>` : ''}</h2>
      <p class="muted">${w ? '只刷答錯過的題目，答對一次就會移出錯題本。' : '目前沒有錯題。練習或考試答錯的題目會自動收進來。'}</p>
      <div class="row"><button class="btn" ${w ? '' : 'disabled'} onclick="start('${id}','wrong')">刷錯題</button>
        ${w ? `<button class="link-btn" onclick="clearWrong('${id}')">清空錯題本</button>` : ''}</div>
      <p class="muted" style="margin:10px 0 0;font-size:.9em">⚠️ 錯題記錄存在這台裝置的瀏覽器裡：手機和電腦各自分開，換瀏覽器、用無痕模式或清除瀏覽資料都會不見。</p>
    </div>
    <div class="card toggles">
      <label><input type="checkbox" ${prefs.shuffleQ ? 'checked' : ''} onchange="prefs.shuffleQ=this.checked;savePrefs()"> 題目順序隨機</label>
      <label><input type="checkbox" ${prefs.shuffleO ? 'checked' : ''} onchange="prefs.shuffleO=this.checked;savePrefs()"> 選項順序隨機</label>
      ${(window.QUIZ_MAT || []).length ? `<label><input type="checkbox" id="eggToggle" ${prefs.eggs ? 'checked' : ''} onchange="prefs.eggs=this.checked;savePrefs()"> 🎉 彩蛋圖片（作答途中隨機冒出圖片）</label>` : ''}
      ${eggPanel()}
    </div>`;
}

/* ---------- 簡答題重點（data/essays.js）／申論推測（data/guesses.js） ---------- */
const essaysOf = id => (window.QUIZ_ESSAYS || {})[id] || [];
const guessesOf = id => (window.QUIZ_GUESSES || {})[id] || [];
const ESSAY_KINDS = {
  essay: { title: '簡答題重點', list: essaysOf, note: '答案照課本原文整理' },
  guess: { title: 'Claude 推測之申論題可能題目', list: guessesOf,
    note: '這些是 Claude 依課本頁面（含學長姐畫線）推測的，不是老師說會考的；★ 是比較建議優先準備的題目' }
};
function renderEssay(id, kind = 'essay') {
  session = null;
  const s = subjects[id], k = ESSAY_KINDS[kind], list = k.list(id), show = prefs.essayAns !== false;
  let lastCh = null;
  const rows = list.map((e, i) => {
    // 有寫 ch 的題目照章節分段
    const head = e.ch && e.ch !== lastCh ? `<tr class="essay-ch"><th colspan="2">${esc(e.ch)}</th></tr>` : '';
    lastCh = e.ch;
    return `${head}<tr>
      <th scope="row"><span class="essay-n">${i + 1}.</span> ${e.star ? '<span class="pill">★ 優先</span> ' : ''}${esc(e.q)}<div class="muted essay-src">${esc(e.src)}</div></th>
      <td>${!show ? '<span class="muted">（答案已遮住）</span>'
        : e.a ? e.a : '<span class="pill">待補：還沒拿到課本頁面</span>'}</td></tr>`;
  }).join('');
  document.title = k.title + '｜' + s.name;
  $app.innerHTML = `
    <div class="topbar"><button class="link-btn" onclick="go('#/s/${id}')">‹ 回科目</button>
      <span class="title">${esc(s.name)}・${k.title}</span></div>
    <div class="card toggles"><label><input type="checkbox" ${show ? 'checked' : ''}
      onchange="prefs.essayAns=this.checked;savePrefs();renderEssay('${id}','${kind}')"> 顯示答案</label>
      <p class="muted" style="margin:4px 0 0">共 ${list.length} 題・${k.note}</p></div>
    <div class="card essay-wrap"><table class="essay">
      <thead><tr><th scope="col">題目</th><th scope="col">答案</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`;
}

/* ---------- 瀏覽題庫 ---------- */
function renderBrowse(id) {
  session = null;
  const s = subjects[id], z = ZONES[s.zone], w = getWrong(id), show = prefs.browseAns !== false;
  const chs = s.chapters || [];
  const qs = s.papers ? chs.flatMap(c => s.questions.filter(q => q.chapter === c.name)) : s.questions; // 大轉照章節排，不照考卷
  let lastCh = null, lastPas = null;
  const cards = qs.map(q => {
    const head = q.chapter && q.chapter !== lastCh
      ? `<h2 class="browse-ch" id="bc${chs.findIndex(c => c.name === q.chapter)}">${esc(q.chapter)}</h2>` : '';
    lastCh = q.chapter;
    const pas = q.pas && q.pas !== lastPas ? `<div class="card">${pasHtml(q, true, show)}</div>` : '';
    lastPas = q.pas;
    const ans = answersOf(q), self = q.sol !== undefined;
    const opts = q.opts.map((o, k) => `<div class="opt static ${show && ans.includes(o) ? 'right' : ''}">
      <span class="key">${LETTERS[k]}</span><span class="txt">${txt(q, o)}</span></div>`).join('');
    return `${head}${pas}<div class="card">
      <div class="q-meta"><span>${q.paper ? esc(paperNo(q)) : `${examNo(q)} ${multiTag(q)}`}</span>${w[q.key] ? `<span class="pill">錯過 ${w[q.key]} 次</span>` : ''}</div>
      ${stemHtml(q)}
      ${self ? (show ? solHtml(q) : '') : q.fill ? '' : `<div class="opts">${opts}</div>`}
      ${show && !self ? `<div class="feedback ok">答案：${q.fill ? fillText(q, ans) : [ans, q.alt].filter(Boolean).map(s => s.map(a => LETTERS[q.opts.indexOf(a)]).join('')).join(' 或 ')}${expHtml(q)}</div>` : ''}</div>`;
  }).join('');
  document.title = '瀏覽題庫｜' + s.name;
  $app.innerHTML = `
    <div class="topbar"><button class="link-btn" onclick="go('#/s/${id}')">‹ 回科目</button>
      <span class="title">${esc(s.name)}・瀏覽題庫</span>${eggBtn()}</div>
    <div class="card toggles"><label><input type="checkbox" ${show ? 'checked' : ''}
      onchange="prefs.browseAns=this.checked;savePrefs();renderBrowse('${id}')"> 顯示答案</label>
      <p class="muted" style="margin:4px 0 0">共 ${qs.length} 題${z ? '。' + z.note : ''}</p></div>
    ${chs.length > 1 ? `<div class="jump">${chs.map((c, k) => `<button class="chip"
      onclick="document.getElementById('bc${k}').scrollIntoView()">${esc(z ? c.name : c.name.split(' ')[0])}</button>`).join('')}</div>` : ''}
    ${cards}`;
}

function clearWrong(id) {
  if (confirm('確定要清空這個科目的錯題本？')) { setWrong(id, {}); renderSubject(id); }
}

function start(id, mode) {
  const qs = pool(id);
  let items;
  if (mode === 'wrong') {
    const w = getWrong(id);
    items = buildItems(qs.filter(q => w[q.key]), 'all');
  } else {
    const exam = mode === 'exam', z = ZONES[subjects[id].zone];
    // 模擬考只出有選項的題目
    items = buildItems(exam ? qs.filter(q => q.sol === undefined) : qs, exam ? prefs.examSize : prefs.practiceSize, exam && z && z.bySection);
  }
  if (!items.length) return alert('沒有符合的題目。');
  session = newSession({ subjectId: id, base: '#/s/' + id, back: '回科目', title: subjects[id].name, mode, items });
  go(`#/s/${id}/${mode}`);
}
// base 是結束後要回去的頁面，back 是那個按鈕的字；專區的每日題目在 zones.js 自己組
const newSession = o => ({ i: 0, finished: false, shownAt: 0, ...o });

/* ---------- 練習模式 / 錯題本 ---------- */
const multiTag = q => q.fill ? '<b>（選填）</b>' : Array.isArray(q.a) ? `<b>（${(ZONES[subjects[q.sid].zone] || {}).multiName || '複選'}）</b>` : '';
// 選填題：上面是要填的格子，下面是按鍵，按了就填進下一格
function fillPad(item, idx, onPick) {
  const { q, picked, judged } = item;
  const nos = [...q.q.matchAll(/\\ans\{([^}]+)\}/g)].map(m => m[1]); // 題目裡印的格號
  const slots = q.a.map((a, k) => `<span class="slot${judged ? (picked[k] === a ? ' right' : ' wrong') : k === picked.length ? ' now' : ''}"><small>${nos.length === q.a.length ? nos[k] : `${q.num}-${k + 1}`}</small>${picked[k] || '&nbsp;'}</span>`).join('');
  return `<div class="slots">${slots}</div>${judged ? '' : `<div class="pad">${FILL_KEYS.map((c, k) =>
    `<button onclick="${onPick}(${idx},${k})"${c === '⌫' ? ' aria-label="刪掉一格"' : ''}>${c}</button>`).join('')}</div>`}`;
}
// 按下第 k 個選項（或按鍵）之後的作答內容
function pickOne(item, o) {
  const { q, picked } = item;
  if (q.fill) return o === '⌫' ? picked.slice(0, -1) : picked.length < q.a.length ? [...picked, o] : picked;
  if (item.multi) return picked.includes(o) ? picked.filter(p => p !== o) : [...picked, o];
  return [o];
}
const canConfirm = item => item.q.fill ? item.picked.length === item.q.a.length : item.picked.length > 0;
function optButtons(item, idx, onPick) {
  if (item.q.fill) return fillPad(item, idx, onPick);
  const ans = item.correct && item.q.alt ? item.picked : answersOf(item.q);
  return item.opts.map((o, k) => {
    let cls = 'opt';
    if (item.judged) {
      if (ans.includes(o)) cls += ' right';
      else if (item.picked.includes(o)) cls += ' wrong';
    } else if (item.picked.includes(o)) cls += ' picked';
    return `<button class="${cls}" ${item.judged ? 'disabled' : ''} onclick="${onPick}(${idx},${k})">
      <span class="key">${LETTERS[k]}</span><span class="txt">${txt(item.q, o)}</span></button>`;
  }).join('');
}

function feedbackHTML(item) {
  if (!item.judged) return '';
  const exp = expHtml(item.q, false);
  if (item.correct) return `<div class="feedback ok">✓ 答對了${exp}</div>`;
  return `<div class="feedback bad">✗ 答錯了，正確答案：${txt(item.q, answerText(item.q))}${exp}</div>`;
}

function renderPractice() {
  if (session.finished) return renderPracticeResult();
  const { items, i } = session, item = items[i];
  const done = items.filter(t => t.judged).length, right = items.filter(t => t.correct).length;
  const title = { wrong: '錯題本', daily: '每日練習' }[session.mode] || '練習模式';
  let action = '';
  const self = item.q.sol !== undefined, [see, act] = (ZONES[subjects[item.q.sid].zone] || {}).solText || ['看答案和步驟', '算']; // 學測的非選擇題用「寫」
  if (self) action = item.open
    ? `<button class="btn mark bad" onclick="selfMark(false)">我${act}錯了</button><button class="btn mark ok" onclick="selfMark(true)">我${act}對了</button>`
    : `<button class="btn" onclick="showSol()">${see}</button>`;
  else if (item.judged) action = `<button class="btn" onclick="nextQ()">${i + 1 < items.length ? '下一題' : '看結果'}</button>`;
  else if (item.multi) action = `<button class="btn" ${canConfirm(item) ? '' : 'disabled'} onclick="confirmMulti()">確認答案</button>`;
  $app.innerHTML = `
    <div class="topbar"><button class="link-btn" onclick="quitSession()">‹ 結束</button>
      <span class="title">${esc(session.title)}・${title}</span>${eggBtn()}</div>
    <div class="progress"><div style="width:${done / items.length * 100}%"></div></div>
    <div class="card">
      <div class="q-meta"><span>第 ${i + 1} / ${items.length} 題 ${multiTag(item.q)}</span><span>答對 ${right} / ${done}</span></div>
      ${item.q.chapter ? `<div class="q-chapter">${session.subjectId ? '' : esc(subjects[item.q.sid].name) + '・'}${esc(srcLabel(item.q))}${item.review ? '<span class="pill">之前寫錯</span>' : ''}</div>` : ''}
      ${pasHtml(item.q, !session.pasClosed, item.judged, 'ontoggle="session.pasClosed=!this.open"')}
      ${stemHtml(item.q, item.q.pas && 'stem')}
      ${self ? (item.open ? solHtml(item.q) : '') : `<div class="opts">${optButtons(item, i, 'pickPractice')}</div>
      ${feedbackHTML(item)}`}
      <div class="actions">${action}</div>
      ${item.judged ? slidesHtml(item.q) : ''}
    </div>
    <p class="hint kbd-hint">鍵盤：${self ? `Enter 看答案，1 ${act}對了、2 ${act}錯了` : item.q.fill ? '數字鍵和減號填答案，Backspace 刪掉一格，Enter 確認／下一題' : '數字鍵選選項，Enter 確認／下一題'}</p>`;
}

function pickPractice(idx, k) {
  const item = session.items[idx], o = item.opts[k];
  // 剛換題的瞬間不接受點擊，避免連點「下一題」誤選到新題目的選項
  if (item.judged || Date.now() - session.shownAt < 350) return;
  item.picked = pickOne(item, o);
  if (!item.multi) {
    judge(item);
    if (session.mode === 'daily') dailySave(item);
  }
  renderPractice();
}

function confirmMulti() {
  const item = session.items[session.i];
  if (!canConfirm(item) || item.judged) return;
  judge(item);
  if (session.mode === 'daily') dailySave(item);
  renderPractice();
}

function showSol() {
  if (Date.now() - session.shownAt < 350) return; // 連點「下一題」時不要直接翻出下一題的答案
  session.items[session.i].open = true;
  session.shownAt = Date.now();
  renderPractice();
}
// 自己對完答案按「我算對了／我算錯了」，記下來就換下一題
function selfMark(ok) {
  const item = session.items[session.i];
  if (!item.open || Date.now() - session.shownAt < 350) return; // 連點「看答案」時不要誤按到對錯
  item.correct = ok;
  item.judged = true;
  record(item);
  if (session.mode === 'daily') dailySave(item);
  nextQ();
}

function nextQ() {
  const pas = session.items[session.i].q.pas;
  if (session.i + 1 < session.items.length) { session.i++; session.shownAt = Date.now(); }
  else session.finished = true;
  const same = !session.finished && pas && session.items[session.i].q.pas === pas;
  if (!same) session.pasClosed = false;
  renderPractice();
  window.scrollTo(0, 0);
  if (same) document.getElementById('stem').scrollIntoView(); // 還是同一篇文章：直接停在題目，往上滑就是文章
}

function quitSession() {
  const answered = session.items.some(t => t.judged || t.picked.length);
  if (session.mode === 'exam' && !session.finished && answered && !confirm('還沒交卷，確定要離開？作答內容不會保留。')) return;
  if (session.mode !== 'exam' && !session.finished && answered && session.items.some(t => t.judged)) {
    if (session.mode === 'daily') return go(session.base); // 進度已經存好，回去可以接著寫
    session.finished = true;
    return renderPracticeResult();
  }
  go(session.base);
}

function renderPracticeResult() {
  const judged = session.items.filter(t => t.judged), right = judged.filter(t => t.correct).length;
  const wrongItems = judged.filter(t => !t.correct);
  $app.innerHTML = `
    <div class="topbar"><button class="link-btn" onclick="go('${session.base}')">‹ ${session.back}</button><span class="title"></span>${eggBtn()}</div>
    <div class="card" style="text-align:center">
      <div class="muted">${session.mode === 'daily' ? `今日 ${session.items.length} 題寫完了` : `${session.mode === 'wrong' ? '錯題本' : '練習'}結束`}</div>
      <div class="score">${right} / ${judged.length}</div>
      <div class="muted">${judged.length ? Math.round(right / judged.length * 100) : 0}%${session.mode === 'daily' && wrongItems.length ? '・寫錯的明天會再出現' : ''}</div>
      <div class="actions" style="justify-content:center">
        ${wrongItems.length ? `<button class="btn" onclick="redoWrong()">再練這次錯的 ${wrongItems.length} 題</button>` : ''}
        <button class="btn secondary" onclick="go('${session.base}')">${session.back}</button>
      </div>
    </div>
    ${wrongItems.map(t => reviewCard(t)).join('')}`;
}

function reviewCard(t) {
  return `<div class="card">${t.q.rich ? `<div class="q-chapter">${esc(srcLabel(t.q))}</div>` : ''}${pasHtml(t.q, false, true)}${stemHtml(t.q)}
    ${t.q.sol !== undefined ? solHtml(t.q) : `<div class="muted">你的答案：${txt(t.q, listText(t.q, t.picked) || '未作答')}</div>
    <div style="color:var(--ok);font-weight:bold">正確答案：${txt(t.q, answerText(t.q))}</div>
    ${expHtml(t.q)}`}</div>`;
}

function redoWrong() {
  const qs = session.items.filter(t => t.judged && !t.correct).map(t => t.q);
  const { subjectId, base, back, title } = session;
  session = newSession({ subjectId, base, back, title, mode: 'practice', items: buildItems(qs, 'all') });
  if (location.hash.endsWith('/practice')) renderPractice(); else go(base + '/practice');
  window.scrollTo(0, 0);
}

/* ---------- 模擬考 ---------- */
function renderExam() {
  const { items, finished } = session;
  const answered = items.filter(t => t.picked.length).length;
  let head = '';
  if (finished) {
    const right = items.filter(t => t.correct).length;
    head = `<div class="card" style="text-align:center">
      <div class="muted">模擬考成績</div>
      <div class="score">${right} / ${items.length}</div>
      <div class="muted">${Math.round(right / items.length * 100)} 分（百分制）</div>
      <div class="actions" style="justify-content:center">
        <button class="btn" onclick="start('${session.subjectId}','exam')">再考一次</button>
        <button class="btn secondary" onclick="go('#/s/${session.subjectId}')">回科目</button></div>
      <label class="toggles" style="display:flex;justify-content:center;gap:8px;margin-top:10px;cursor:pointer">
        <input type="checkbox" ${session.onlyWrong ? 'checked' : ''} onchange="session.onlyWrong=this.checked;renderExam()"> 只看錯的題目</label>
    </div>`;
  }
  const bySection = (ZONES[subjects[session.subjectId].zone] || {}).bySection;
  let lastSec = null, lastPas = null;
  const qs = items.map((t, idx) => {
    if (finished && session.onlyWrong && t.correct) return '';
    // 統測：大題開頭放標題；題組的文章只在第一題前面攤開，後面幾題收在卡片裡，不用往回捲
    const sec = bySection && t.q.sec && t.q.sec !== lastSec ? `<h2 class="browse-ch">${esc(t.q.sec)}</h2>` : '';
    const newPas = t.q.pas && t.q.pas !== lastPas;
    lastSec = t.q.sec;
    lastPas = t.q.pas;
    const cls = finished ? (t.correct ? 'done-ok' : 'done-bad') : (session.flagUnanswered && !t.picked.length ? 'unanswered' : '');
    return `${sec}${newPas ? `<div class="card">${pasHtml(t.q, true, finished)}</div>` : ''}<div class="card exam-q ${cls}" id="eq${idx}">
      <div class="q-meta"><span>第 ${idx + 1} 題 ${multiTag(t.q)}</span>${t.q.chapter ? `<span>${esc(srcLabel(t.q))}</span>` : ''}</div>
      ${newPas ? '' : pasHtml(t.q, false, finished)}
      ${stemHtml(t.q)}
      <div class="opts">${optButtons(t, idx, 'pickExam')}</div>
      ${finished ? feedbackHTML(t) : ''}</div>`;
  }).join('');
  $app.innerHTML = `
    <div class="topbar exam-top"><button class="link-btn" onclick="quitSession()">‹ ${finished ? '回科目' : '離開'}</button>
      <span class="title">${esc(subjects[session.subjectId].name)}・模擬考</span>${eggBtn()}
      <button class="qpad-toggle" onclick="toggleQpad()" aria-expanded="false" aria-controls="qpad">題號 <span class="arrow">▾</span></button></div>
    <nav class="qpad" id="qpad" aria-label="題號盤">${items.map((t, idx) =>
      `<button class="${qpadCls(t)}" data-q="${idx}" onclick="jumpQ(${idx})">${idx + 1}</button>`).join('')}</nav>
    ${head}${qs}
    ${finished ? '' : `<div class="sticky"><div class="inner"><span class="muted" id="answered">已作答 ${answered} / ${items.length}</span>
      <button class="btn" onclick="submitExam()">交卷</button></div></div>`}`;
}

// 題號盤：灰色＝還沒寫、綠色＝寫了；交卷後改成對（綠）錯（紅）；按「交卷」時沒寫的會標紅框
function qpadCls(t) {
  if (session.finished) return t.correct ? 'ok' : 'bad';
  return (t.picked.length ? 'done' : '') + (session.flagUnanswered && !t.picked.length ? ' miss' : '');
}
function jumpQ(idx) {
  const card = document.getElementById('eq' + idx);
  if (!card) return; // 「只看錯的題目」時對的題目不在頁面上
  card.scrollIntoView({ block: 'center' });
  toggleQpad(false);
}
// 寬螢幕題號盤固定在左邊；窄螢幕收在右上角的「題號 ▾」裡
function toggleQpad(open) {
  const pad = document.getElementById('qpad'), btn = document.querySelector('.qpad-toggle');
  if (!pad || !btn) return;
  open = open ?? !pad.classList.contains('open');
  pad.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}

function pickExam(idx, k) {
  const t = session.items[idx], o = t.opts[k];
  if (session.finished) return;
  t.picked = pickOne(t, o);
  // 只更新這一題，避免整頁重畫跳動
  const card = document.getElementById('eq' + idx);
  card.querySelector('.opts').innerHTML = optButtons(t, idx, 'pickExam');
  card.classList.remove('unanswered');
  const key = document.querySelector(`.qpad [data-q="${idx}"]`);
  if (key) key.className = qpadCls(t);
  document.getElementById('answered').textContent =
    `已作答 ${session.items.filter(x => x.picked.length).length} / ${session.items.length}`;
}

function submitExam() {
  const missing = session.items.filter(t => !t.picked.length).length;
  if (missing && !confirm(`還有 ${missing} 題沒寫，確定要交卷？`)) {
    session.flagUnanswered = true;
    renderExam();
    const first = session.items.findIndex(t => !t.picked.length);
    document.getElementById('eq' + first).scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  session.items.forEach(judge);
  session.finished = true;
  store.set('quiz:last:' + session.subjectId, {
    score: session.items.filter(t => t.correct).length, total: session.items.length
  });
  renderExam();
  window.scrollTo(0, 0);
}

/* ---------- 鍵盤（練習模式） ---------- */
document.addEventListener('keydown', e => {
  if (!session || session.mode === 'exam' || session.finished || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!/\/(practice|wrong|daily)$/.test(location.hash) || e.target.closest('button, select, input, summary, a')) return;
  const item = session.items[session.i];
  const n = e.key === '0' ? 10 : parseInt(e.key, 10); // 0 是第 10 個選項
  if (item.q.sol !== undefined) {
    if (item.open && (n === 1 || n === 2)) selfMark(n === 1);
    else if (!item.open && e.key === 'Enter') { e.preventDefault(); showSol(); }
    return;
  }
  const pad = item.q.fill ? FILL_KEYS.indexOf({ '-': '−', Backspace: '⌫' }[e.key] || e.key) : -1; // 選填題直接打字
  if (pad >= 0) { e.preventDefault(); pickPractice(session.i, pad); }
  else if (!item.q.fill && n >= 1 && n <= item.opts.length && !item.judged) pickPractice(session.i, n - 1);
  else if (e.key === 'Enter') {
    e.preventDefault();
    if (item.judged) nextQ(); else if (item.multi) confirmMulti();
  }
});

/* ---------- 載入題庫 ---------- */
function loadSubjects() {
  const ids = window.QUIZ_SUBJECTS || [];
  let pending = ids.length;
  if (!pending) return route();
  ids.forEach(id => {
    const el = document.createElement('script');
    el.async = false; // 照清單順序執行，章節順序才不會亂
    el.src = 'data/' + id + '.js';
    el.onload = el.onerror = () => { if (--pending === 0) route(); };
    document.head.appendChild(el);
  });
}
