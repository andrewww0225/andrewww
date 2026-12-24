/* ---------- 考試專區（二技統測、學測、大轉）：入口頁、每日題目、寫錯的隔幾天再出現 ---------- */
// 題庫檔寫 zone: "tongce" 就歸到那一區，首頁每一區只有一張卡片。各區的進度分開存在 quiz:daily:區名
// 沒有寫 size 的區（學測）是一般題庫，跟財務規劃、物流一樣：沒有每日題目，寫錯的只進錯題本，不會隔幾天再出現
const ZONES = {
  tongce: {
    id: 'tongce', name: '二技統測', subjects: [['tongce-c', '國文'], ['tongce-e', '英文']], size: { 'tongce-c': 5, 'tongce-e': 5 },
    examDay: '2027-04-25', paper: 50, bySection: true, // paper：一份考卷幾題；bySection： 模擬考照考卷各大題的比例出題
    note: '詳解由 Claude 撰寫，答案以統測中心公布為準。',
    source: () => `題目和答案出自技專校院入學測驗中心 ${subjects['tongce-c'].chapters.map(c => c.name.split(' ')[0]).join('、')} 學年度二技統測共同科目。`,
    text: {
      unit: '個學年度', filter: '學年度', filterHint: '點學年度可以只刷那幾年（可以多選），點「全部」就是所有年份。',
      browse: n => `照學年度和原題號列出全部 ${n} 題、答案和詳解，不計分。`,
      practice: '一次一題，選完馬上看對錯和詳解。同一篇文章的題目會接著出。',
      exam: '全部寫完再交卷，交卷後一次批改、看詳解。各大題的題數照真正的考卷比例。'
    }
  },
  gsat: {
    id: 'gsat', name: '學測', subjects: [['gsat-c', '國綜'], ['gsat-e', '英文'], ['gsat-ma', '數學A'], ['gsat-mb', '數學B'], ['gsat-m', '數學（110 以前）'], ['gsat-s', '社會'], ['gsat-n', '自然']],
    alone: true, bySection: true, multiName: '多選', solText: ['看參考答案', '寫'],
    note: '詳解由 Claude 撰寫，答案以大考中心公布為準。',
    source: () => `題目和答案出自大學入學考試中心 ${[...new Set(zoneSubjects(ZONES.gsat).flatMap(([id]) => subjects[id].chapters.map(c => c.name.split(' ')[0])))].join('、')} 學年度學科能力測驗。`,
    text: {
      unit: '個學年度', filter: '學年度', filterHint: '點學年度可以只刷那幾年（可以多選），點「全部」就是所有年份。',
      browse: n => `照學年度和原題號列出全部 ${n} 題、答案和詳解，不計分。`,
      practice: '一次一題。選擇題和選填題寫完馬上看對錯和詳解；非選擇題先自己寫，再看參考答案，自己按對或錯。同一篇文章的題目會接著出。',
      exam: '全部寫完再交卷，交卷後一次批改、看詳解。照考卷的大題順序和比例出題，只選一個學年度就能考整份；非選擇題不出，多選題要全對才算對。'
    }
  },
  dazhuan: {
    id: 'dazhuan', name: '大轉', subjects: [['dz-calc', '微積分'], ['dz-econ', '經濟學']], size: { 'dz-calc': 3, 'dz-econ': 5 },
    // 章節照上課順序；learned 是「學到哪一章」的預設值，每日題目只出到那一章（可以在入口頁改）
    chapters: {
      'dz-calc': ['函數與極限', '微分', '微分的應用', '積分', '積分的應用', '瑕積分', '級數', '多變數微分', '重積分', '微分方程'],
      'dz-econ': ['導論與機會成本', '供給與需求', '彈性', '消費者行為', '生產理論', '成本', '完全競爭', '獨占', '獨占性競爭與寡占', '要素市場', '市場失靈與資訊',
        '國民所得', '失業與通膨', '所得決定與政策', '貨幣與金融市場', '景氣與菲力浦曲線', '經濟成長', '國際貿易與金融']
    },
    learned: { 'dz-calc': '瑕積分', 'dz-econ': '生產理論' },
    note: '答案和詳解都由 Claude 撰寫，考卷沒有公布官方解答。',
    source: () => `題目出自台大、臺綜大、台聯大 ${[...new Set(zoneSubjects(ZONES.dazhuan).flatMap(([id]) => subjects[id].papers.map(p => p.name.split(' ')[1])))].join('、')} 學年度轉學考。`,
    text: {
      unit: '章', filter: '章節', filterHint: '點章節可以只刷那幾章（可以多選），點「全部」就是整個科目。虛線框的章節還沒學到。',
      browse: n => `照章節列出全部 ${n} 題、答案和詳解，不計分。`,
      practice: '一次一題。選擇題選完馬上看對錯和詳解；計算題和問答題先自己寫，再看答案和步驟，自己按對或錯。',
      exam: '只出選擇題和是非題，全部寫完再交卷，交卷後一次批改、看詳解。'
    }
  }
};
const DUE_STEPS = [1, 3, 7, 14]; // 寫錯後隔幾天再出現：到期寫對就換下一個間隔，最後一次也寫對就結束
const SIZES = [0, 3, 5, 10, 15]; // 每天幾題的選單
const zoneHash = z => '#/z/' + z.id;
const zoneSubjects = z => z.subjects.filter(([id]) => subjects[id]);

const dayStr = (add = 0) => {
  const now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
};
// quiz:daily:區名 存三樣：
// seen {代號: 最後一次寫的日期}、due {代號: {n: 第幾個間隔, d: 到期日}}、
// today {d: 日期, keys, review, ans: {代號: {p: 選了第幾個選項（計算題是空的）, ok}}}
const getDaily = z => ({ seen: {}, due: {}, today: null, ...store.get('quiz:daily:' + z.id, {}) });
const setDaily = (z, st) => store.set('quiz:daily:' + z.id, st);
const dailySize = (z, id) => Number((prefs.daily || {})[id] ?? z.size[id]);
const allDone = t => t.keys.length > 0 && t.keys.every(k => t.ans[k]);
// 學到的章節（沒有章節順序的區就是 null，代表全部）
const learnedTo = (z, id) => {
  const ch = (prefs.learned || {})[id];
  return z.chapters[id].includes(ch) ? ch : z.learned[id]; // 章節改名後，存著的舊名字不算
};
const learnedChapters = (z, id) => z.chapters ? z.chapters[id].slice(0, z.chapters[id].indexOf(learnedTo(z, id)) + 1) : null;

// 專區題目每答一題都會呼叫（練習、模擬考、錯題本、每日都算）
function zoneMark(q, ok) {
  const z = ZONES[subjects[q.sid].zone];
  if (!z.size) return;
  const st = getDaily(z), due = st.due[q.key];
  st.seen[q.key] = dayStr();
  if (!ok) st.due[q.key] = { n: 0, d: dayStr(DUE_STEPS[0]) };
  else if (due && due.d <= dayStr()) { // 還沒到期就寫對的不動，時間到還是會再出現
    const n = due.n + 1;
    if (n < DUE_STEPS.length) st.due[q.key] = { n, d: dayStr(DUE_STEPS[n]) };
    else delete st.due[q.key];
  }
  setDaily(z, st);
}

/* ---------- 今天要寫的題目 ---------- */
const dailySet = z => zoneSubjects(z).map(([id]) => dailySize(z, id) + learnedTo(z, id)).join();
// 今天選好的那一批。題庫改過、已經不在的題目不算；全部都不在了就當作今天還沒選
function liveToday(z, t) {
  if (!t || t.d !== dayStr()) return null;
  const all = new Set(zoneSubjects(z).flatMap(([id]) => subjects[id].questions.map(q => q.key))), has = k => all.has(k);
  if (t.keys.length && !t.keys.some(has)) return null;
  return { ...t, keys: t.keys.filter(has), review: t.review.filter(has), ans: Object.fromEntries(Object.entries(t.ans).filter(([k]) => has(k))) };
}
function pickDaily(z, st) {
  const today = dayStr(), keys = [], review = [];
  for (const [id] of zoneSubjects(z)) {
    const n = dailySize(z, id), chs = learnedChapters(z, id), every = subjects[id].questions;
    const all = chs ? every.filter(q => chs.includes(q.chapter)) : every; // 新題只出學到的；自己去練後面章節寫錯的，到期一樣會出現
    const due = every.filter(q => st.due[q.key] && st.due[q.key].d <= today)
      .sort((a, b) => st.due[a.key].d.localeCompare(st.due[b.key].d));
    // 每天先放一組新題（一題或一整篇文章的題組），但有到期的錯題就至少留一格；其他位子給複習，最多佔六成（5 題裡 3 題）
    const fresh = shuffle(unitsOf(all.filter(q => !st.seen[q.key])));
    const room = n - (due.length ? 1 : 0);
    const first = room > 0 && fresh.length ? fresh.find(u => u.length <= room) || fresh[0].slice(0, room) : [];
    const list = due.slice(0, fresh.length ? Math.min(Math.ceil(n * .6), n - first.length) : n);
    list.push(...first);
    list.push(...pickUnits(fresh.filter(u => u !== first && u[0] !== first[0]), n - list.length).flat());
    // 新題不夠：先補其他到期的錯題，再補最久沒寫的
    const old = all.filter(q => st.seen[q.key]).sort((a, b) => st.seen[a.key].localeCompare(st.seen[b.key]));
    for (const q of [...due, ...old]) if (list.length < n && !list.includes(q)) list.push(q);
    for (const q of list) {
      if (keys.includes(q.key)) continue;
      const same = q.pas ? list.filter(x => x.pas === q.pas).sort((a, b) => a.num - b.num) : [q]; // 同一篇文章的排在一起
      keys.push(...same.map(x => x.key));
    }
    review.push(...due.filter(q => list.includes(q)).map(q => q.key));
  }
  return { d: today, keys, review, ans: {}, ...(z.chapters && { set: dailySet(z) }) }; // set：選題時的設定
}
// 第一次打開時選好存起來，同一天重開都是同一批
function dailyToday(z) {
  const st = getDaily(z), t = liveToday(z, st.today);
  if (t) return t;
  st.today = pickDaily(z, st);
  setDaily(z, st);
  return st.today;
}
function startDaily(z) {
  const t = dailyToday(z), all = zoneSubjects(z).flatMap(([id]) => subjects[id].questions);
  const items = t.keys.map(k => all.find(q => q.key === k)).filter(Boolean).map(q => {
    const a = t.ans[q.key];
    return { ...toItem(q), review: t.review.includes(q.key), ...(a && { picked: a.p.map(k => q.opts[k]), correct: a.ok, judged: true }) };
  });
  const i = items.findIndex(x => !x.judged);
  session = newSession({ base: zoneHash(z), back: '回' + z.name, title: z.name, mode: 'daily', items, i: Math.max(i, 0), finished: i < 0 });
}
function dailySave(item) {
  const { q, picked, correct } = item, z = ZONES[subjects[q.sid].zone], st = getDaily(z);
  if (!st.today || !st.today.keys.includes(q.key)) return;
  st.today.ans[q.key] = { p: picked.map(o => q.opts.indexOf(o)), ok: correct };
  setDaily(z, st);
}
// 入口頁的「每天幾題」（daily）和「學到哪一章」（learned）
function setDailyPref(zid, name, id, value) {
  const z = ZONES[zid], st = getDaily(z);
  prefs[name] = { ...prefs[name], [id]: value };
  savePrefs();
  if (st.today && !Object.keys(st.today.ans).length) { st.today = null; setDaily(z, st); } // 今天還沒動筆就直接重選
  renderZone(z);
}

/* ---------- 畫面 ---------- */
function zoneCard(z) {
  const t = z.size && liveToday(z, getDaily(z).today), list = zoneSubjects(z);
  const total = t ? t.keys.length : z.size ? list.reduce((s, [id]) => s + dailySize(z, id), 0) : 0;
  const w = list.reduce((s, [id]) => s + wrongCount(id), 0);
  return `<button class="card subject" onclick="go('${zoneHash(z)}')">
      <div><div class="name">${z.name}</div>
      <div class="muted">${list.map(([, name]) => name).join('、')}・${z.size ? `今日 ${t ? Object.keys(t.ans).length : 0} / ${total} 題` : list.reduce((s, [id]) => s + subjects[id].questions.length, 0) + ' 題'}${w ? `<span class="pill">錯題 ${w}</span>` : ''}</div></div>
      <span class="arrow">›</span></button>`;
}
function dailyCard(z, list) { // 入口頁的「今日 N 題」
  const base = zoneHash(z), t = dailyToday(z), total = t.keys.length, done = Object.values(t.ans);
  const count = id => t.keys.filter(k => k.startsWith(id + '-')).length;
  const label = !total ? '今天沒有題目' : allDone(t) ? '看今天的結果' : done.length ? `接著寫（還有 ${total - done.length} 題）` : `開始今日 ${total} 題`;
  const pick = (name, id, opts) => `<select onchange="setDailyPref('${z.id}', '${name}', '${id}', this.value)">${opts.map(([v, text, on]) =>
    `<option value="${v}" ${on ? 'selected' : ''}>${text}</option>`).join('')}</select>`;
  return `<div class="card mode">
      <h2>今日 ${total} 題 ${allDone(t) ? `<span class="pill good">寫完了・答對 ${done.filter(a => a.ok).length} 題</span>` : ''}</h2>
      <p class="muted">${list.map(([id, name]) => `${name} ${count(id)} 題`).join('、')}${t.review.length ? `，其中 ${t.review.length} 題是之前寫錯的` : ''}。</p>
      <div class="progress"><div style="width:${total ? done.length / total * 100 : 0}%"></div></div>
      <div class="row"><button class="btn" ${total ? '' : 'disabled'} onclick="go('${base}/daily')">${label}</button></div>
      ${z.chapters ? `<div class="daily-set">${list.map(([id, name]) => `<div><b>${name}</b>
        ${pick('daily', id, SIZES.map(n => [n, `每天 ${n} 題`, n === dailySize(z, id)]))}
        ${pick('learned', id, z.chapters[id].map(c => [c, '學到' + c, c === learnedTo(z, id)]))}</div>`).join('')}</div>`
      : `<div class="row daily-size">每天${list.map(([id, name]) => `<label>${name}
        ${pick('daily', id, SIZES.map(n => [n, n + ' 題', n === dailySize(z, id)]))}</label>`).join('')}</div>`}
      ${done.length && (z.chapters ? t.set !== dailySet(z) : list.some(([id]) => count(id) !== dailySize(z, id)))
        ? `<p class="muted">今天已經開始寫了，新的${z.chapters ? '設定' : '題數'}明天生效。</p>` : ''}
      <p class="muted" style="margin:0">${z.chapters ? '新題只出到學到的那一章。' : ''}寫錯的題目隔 ${DUE_STEPS[0]} 天會再出現；寫對之後，再隔 ${DUE_STEPS.slice(1).join('、')} 天各出現一次。在練習、模擬考寫錯的也算。</p>
    </div>`;
}
function renderZone(z, mode) {
  const base = zoneHash(z);
  if (mode === 'daily' && z.size) {
    if (!session || session.mode !== 'daily' || session.base !== base) startDaily(z);
    return session.items.length ? renderPractice() : location.replace(base);
  }
  if (mode && session && session.base === base && session.mode === mode) return renderPractice(); // 再練這次錯的
  if (mode) return location.replace(base);
  session = null;
  document.title = z.name + '｜土豆集散地';
  const list = zoneSubjects(z), left = z.examDay ? (Date.parse(z.examDay) - Date.parse(dayStr())) / 864e5 : 0;
  $app.innerHTML = `
    ${z.alone ? '' : `<div class="topbar"><button class="link-btn" onclick="go('#/')">‹ 所有科目</button></div>`}
    <h1>${z.name}</h1>
    ${z.examDay ? `<p class="muted" style="margin-top:0">考試日 ${z.examDay}${left > 0 ? `，還有 ${left} 天` : ''}</p>` : ''}
    ${z.size ? dailyCard(z, list) : ''}
    ${list.map(([id, name]) => {
      const w = wrongCount(id), exam = subjects[id].questions.some(q => q.sol === undefined);
      return `<button class="card subject" onclick="go('#/s/${id}')">
      <div><div class="name">${name}</div>
      <div class="muted">${subjects[id].questions.length} 題・練習${exam ? '、模擬考' : ''}${w ? `<span class="pill">錯題 ${w}</span>` : ''}</div></div>
      <span class="arrow">›</span></button>`;
    }).join('')}
    <p class="muted">${esc(z.source() + z.note)}</p>
    <p class="muted">⚠️ ${z.size ? '每日進度和' : ''}錯題記錄存在這台裝置的瀏覽器裡：手機和電腦各自分開，換瀏覽器、用無痕模式或清除瀏覽資料都會不見。</p>`;
}
