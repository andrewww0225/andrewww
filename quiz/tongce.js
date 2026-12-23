/* ---------- 二技統測：入口頁、每日 10 題、寫錯的隔幾天再出現 ---------- */
const TONGCE = '#/z/tongce';
const TONGCE_SUBJECTS = [['tongce-c', '國文'], ['tongce-e', '英文']];
const TONGCE_EXAM_DAY = '2027-04-25';
const TONGCE_STEPS = [1, 3, 7, 14]; // 寫錯後隔幾天再出現：到期寫對就換下一個間隔，最後一次也寫對就結束
const TONGCE_NOTE = '詳解由 Claude 撰寫，答案以統測中心公布為準。';

const dayStr = (add = 0) => {
  const now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
};
// quiz:daily:tongce 存三樣：
// seen {代號: 最後一次寫的日期}、due {代號: {n: 第幾個間隔, d: 到期日}}、today {d: 日期, keys, review, ans: {代號: {p: 選了第幾個選項, ok}}}
const getDaily = () => ({ seen: {}, due: {}, today: null, ...store.get('quiz:daily:tongce', {}) });
const setDaily = st => store.set('quiz:daily:tongce', st);
const dailySize = id => Number((prefs.daily || {})[id] ?? 5);
const allDone = t => t.keys.length > 0 && t.keys.every(k => t.ans[k]);

// 統測題目每答一題都會呼叫（練習、模擬考、錯題本、每日都算）
function tongceMark(q, ok) {
  const st = getDaily(), due = st.due[q.key];
  st.seen[q.key] = dayStr();
  if (!ok) st.due[q.key] = { n: 0, d: dayStr(TONGCE_STEPS[0]) };
  else if (due && due.d <= dayStr()) { // 還沒到期就寫對的不動，時間到還是會再出現
    const n = due.n + 1;
    if (n < TONGCE_STEPS.length) st.due[q.key] = { n, d: dayStr(TONGCE_STEPS[n]) };
    else delete st.due[q.key];
  }
  setDaily(st);
}

/* ---------- 今天要寫的題目 ---------- */
function pickDaily(st) {
  const today = dayStr(), keys = [], review = [];
  for (const [id] of TONGCE_SUBJECTS) {
    const n = dailySize(id), all = subjects[id].questions;
    const due = all.filter(q => st.due[q.key] && st.due[q.key].d <= today)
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
  return { d: today, keys, review, ans: {} };
}
// 第一次打開時選好存起來，同一天重開都是同一批
function tongceToday() {
  const st = getDaily();
  if (!st.today || st.today.d !== dayStr()) { st.today = pickDaily(st); setDaily(st); }
  return st.today;
}
function startDaily() {
  const t = tongceToday(), all = TONGCE_SUBJECTS.flatMap(([id]) => subjects[id].questions);
  const items = t.keys.map(k => all.find(q => q.key === k)).filter(Boolean).map(q => {
    const a = t.ans[q.key];
    return { ...toItem(q), review: t.review.includes(q.key), ...(a && { picked: a.p.map(k => q.opts[k]), correct: a.ok, judged: true }) };
  });
  const i = items.findIndex(x => !x.judged);
  session = newSession({ base: TONGCE, back: '回二技統測', title: '二技統測', mode: 'daily', items, i: Math.max(i, 0), finished: i < 0 });
}
function dailySave(item) {
  const st = getDaily(), { q, picked, correct } = item;
  if (!st.today || !st.today.keys.includes(q.key)) return;
  st.today.ans[q.key] = { p: picked.map(o => q.opts.indexOf(o)), ok: correct };
  setDaily(st);
}
function setDailySize(id, n) {
  prefs.daily = { ...prefs.daily, [id]: Number(n) };
  savePrefs();
  const st = getDaily();
  if (st.today && !Object.keys(st.today.ans).length) { st.today = null; setDaily(st); } // 今天還沒動筆就直接重選
  renderTongce();
}

/* ---------- 畫面 ---------- */
function tongceCard() {
  const t = getDaily().today, now = t && t.d === dayStr();
  const total = now ? t.keys.length : TONGCE_SUBJECTS.reduce((s, [id]) => s + dailySize(id), 0);
  const w = TONGCE_SUBJECTS.reduce((s, [id]) => s + wrongCount(id), 0);
  return `<button class="card subject" onclick="go('${TONGCE}')">
      <div><div class="name">二技統測</div>
      <div class="muted">國文、英文・今日 ${now ? Object.keys(t.ans).length : 0} / ${total} 題${w ? `<span class="pill">錯題 ${w}</span>` : ''}</div></div>
      <span class="arrow">›</span></button>`;
}
function renderTongce(mode) {
  if (mode === 'daily') {
    if (!session || session.mode !== 'daily') startDaily();
    return session.items.length ? renderPractice() : location.replace(TONGCE);
  }
  if (mode && session && session.base === TONGCE && session.mode === mode) return renderPractice(); // 再練這次錯的
  if (mode) return location.replace(TONGCE);
  session = null;
  document.title = '二技統測｜土豆集散地';
  const t = tongceToday(), total = t.keys.length, done = Object.values(t.ans);
  const count = id => t.keys.filter(k => k.startsWith(id + '-')).length;
  const left = (Date.parse(TONGCE_EXAM_DAY) - Date.parse(dayStr())) / 864e5;
  const label = !total ? '今天沒有題目' : allDone(t) ? '看今天的結果' : done.length ? `接著寫（還有 ${total - done.length} 題）` : `開始今日 ${total} 題`;
  const years = subjects['tongce-c'].chapters.map(c => c.name.split(' ')[0]).join('、');
  $app.innerHTML = `
    <div class="topbar"><button class="link-btn" onclick="go('#/')">‹ 所有科目</button></div>
    <h1>二技統測</h1>
    <p class="muted" style="margin-top:0">考試日 ${TONGCE_EXAM_DAY}${left > 0 ? `，還有 ${left} 天` : ''}</p>
    <div class="card mode">
      <h2>今日 ${total} 題 ${allDone(t) ? `<span class="pill good">寫完了・答對 ${done.filter(a => a.ok).length} 題</span>` : ''}</h2>
      <p class="muted">${TONGCE_SUBJECTS.map(([id, name]) => `${name} ${count(id)} 題`).join('、')}${t.review.length ? `，其中 ${t.review.length} 題是之前寫錯的` : ''}。</p>
      <div class="progress"><div style="width:${total ? done.length / total * 100 : 0}%"></div></div>
      <div class="row"><button class="btn" ${total ? '' : 'disabled'} onclick="go('${TONGCE}/daily')">${label}</button></div>
      <div class="row daily-size">每天${TONGCE_SUBJECTS.map(([id, name]) => `<label>${name}
        <select onchange="setDailySize('${id}', this.value)">${[0, 3, 5, 10, 15].map(n => `<option value="${n}" ${n === dailySize(id) ? 'selected' : ''}>${n} 題</option>`).join('')}</select></label>`).join('')}</div>
      ${done.length && TONGCE_SUBJECTS.some(([id]) => count(id) !== dailySize(id)) ? '<p class="muted">今天已經開始寫了，新的題數明天生效。</p>' : ''}
      <p class="muted" style="margin:0">寫錯的題目隔 ${TONGCE_STEPS[0]} 天會再出現；寫對之後，再隔 ${TONGCE_STEPS.slice(1).join('、')} 天各出現一次。在練習、模擬考寫錯的也算。</p>
    </div>
    ${TONGCE_SUBJECTS.map(([id, name]) => {
      const w = wrongCount(id);
      return `<button class="card subject" onclick="go('#/s/${id}')">
      <div><div class="name">${name}</div>
      <div class="muted">${subjects[id].questions.length} 題・練習、模擬考${w ? `<span class="pill">錯題 ${w}</span>` : ''}</div></div>
      <span class="arrow">›</span></button>`;
    }).join('')}
    <p class="muted">題目和答案出自技專校院入學測驗中心 ${years} 學年度二技統測共同科目。${TONGCE_NOTE}</p>
    <p class="muted">⚠️ 每日進度和錯題記錄存在這台裝置的瀏覽器裡：手機和電腦各自分開，換瀏覽器、用無痕模式或清除瀏覽資料都會不見。</p>`;
}
