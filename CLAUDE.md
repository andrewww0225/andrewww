# evidence-mirror

GitHub Pages：https://andrewww0225.github.io/andrewww/（repo andrewww0225/andrewww，main 分支直接上線）

- 根目錄 `index.html`、`frag/`、`evidence-table_backup.html` 是論文證據對照表，由 `D:/學校/專題/查證工具/sync.pl` 從備份同步過來，不要在這裡直接改。
- `quiz/` 是測驗網站「土豆集散地」，下面都是它的說明。
- `fsqca/index.html` 是 fsQCA 表4-8、4-9 的圖解簡報（單一 HTML、無外部檔案）。2026-11-30 起這裡就是唯一的檔案（Claude outputs 裡的原檔與本機版已由 Andrew 要求清掉），要改就直接改這個檔。
- `fitness/` 是彈力帶訓練 app（純靜態 PWA，資料存 localStorage），說明在 `fitness/README.md`；新增或改名檔案時要同步改 `fitness/sw.js` 的 `ASSETS` 並把 `CACHE` 版本加 1。

## quiz/ 結構

| 檔案 | 內容 |
|---|---|
| `index.html` | 只有骨架，依序載入下面的檔案 |
| `style.css` | 全部樣式（含深色模式） |
| `app.js` | 題庫註冊 `QUIZ.register`、路由、首頁／科目頁／練習／模擬考／錯題本／瀏覽題庫、`expHtml()` 解析 |
| `eggs.js` | 彩蛋：隨機冒圖、音效 `EGG_SOUNDS`、音量、各圖比例面板 |
| `zones.js` | 考試專區（二技統測、學測、大轉）：設定都在開頭的 `ZONES`，加上入口頁、每日題目、錯題 1／3／7／14 天再出現（學測沒有每日和再出現） |
| `math.js` | `mathHtml()`：把 LaTeX 的一小部分轉成瀏覽器內建的數學式（MathML），沒有外部套件 |
| `data/subjects.js` | 科目清單，順序＝首頁順序 |
| `data/<科目>-ch<N>.js` | 一章一檔：`QUIZ.register({group, groupName, id, name, slides?, questions:[{q, opts, ans:"B", exp?}]})`，題目照課本原題號排 |
| `data/tongce-<c 國文｜e 英文>-<學年>.js` | 二技統測考古題，一年一檔，格式見下面「二技統測」 |
| `data/dz-<calc 微積分｜econ 經濟學>-<ntu 台大｜tcus 臺綜大｜ust 台聯大>-<學年>.js` | 大轉考古題，一份考卷一檔，格式見下面「大轉」 |
| `data/gsat-<科目>-<學年>.js` | 學測考古題，一份考卷一檔，格式見下面「學測」 |
| `img/tongce/`、`img/gsat/`、`img/dazhuan/` | 統測、學測、大轉的題目附圖（檔名 `gsat-`、`dz-` 開頭的放各自的資料夾） |
| `data/mat.js` | 彩蛋圖片清單（靜態網站讀不到資料夾，新增圖片要加在這） |
| `data/essays.js` | 簡答題重點 `QUIZ_ESSAYS[科目id] = [{q, a(HTML), src}]`；有資料的科目才會在科目頁出現入口（`#/s/<科目>/essay`）。答案只照課本照片寫，不從選擇題推 |
| `data/guesses.js` | Claude 推測之申論題 `QUIZ_GUESSES[科目id] = [{ch, q, a(HTML), src, star?}]`，入口 `#/s/<科目>/guess`，和簡答題共用 `renderEssay()`；只照課本照片寫 |
| `mat/` | 彩蛋圖片與音效 |
| `slides/<id>/p<N>.jpg` | 投影片頁圖；資料檔有 `slides` 時，exp 裡的「投影片 p16、p2～3」會顯示對應圖片 |

- 路由：`#/`、`#/s/<科目>`、`#/s/<科目>/(practice|exam|wrong|browse)`；專區是 `#/z/<tongce｜gsat｜dazhuan>`、`#/z/<專區>/daily`（學測沒有 daily）。
- 都存在 localStorage，手機和電腦不會同步：設定 `quiz:prefs`、錯題本 `quiz:wrong:<科目>`、專區每日進度 `quiz:daily:<專區>`（學測沒有）。

## 二技統測

- 考試日 2027-04-25，共同類，只有國文、英文。現在有 115～110 學年度，共 600 題。
- 資料檔可以直接改（一題一段，多行文字用反引號）。和一般題庫不同的欄位：
  - `zone: "tongce"`：首頁收在同一張卡片，題目代號用「卷名#題號」，改錯字不會弄丟錯題紀錄。
  - `rich: true`：文字可以用標記：`[u]`、`[uu]`、`[b]`、`[i]`、`____`、`__①__`、`[img:檔名 寬x高]`、`|` 開頭的表格，說明在 `app.js` 的 `rich()`。
  - `passages` 和題目的 `g`：同一篇文章的題組，會綁在一起照順序出。`title`、`tr`（翻譯或大意）作答後才顯示。
  - `sec`：大題。模擬考照考卷的比例，從各大題出題；只選一個學年度時，50 題就是那一份考卷。
  - `needExp: true`：沒有 `exp` 的題目不會出現。`key` 是官方標準答案，檢查工具拿來核對 `ans`。
- 詳解由 Claude 寫，頁面要保留「詳解由 Claude 撰寫，答案以統測中心公布為準」。選項順序會打亂，所以詳解要寫選項內容，不能寫 A、B、C、D。
- 不接 LoL 懲罰（不碰 `fitness/`、`jj.json`）。
- 補其他年份（每支程式開頭有用法，都用 `py -I` 跑，工作檔放暫存資料夾，不進 repo）：
  1. 考古題可以直接下載（Andrew 2026-12-24 同意，放暫存資料夾），從 `https://web1.tcte.edu.tw/EXAM/<學年>_2y/` 抓試題 docx、pdf 和標準答案 pdf。
  2. `tools/tongce/` 依序跑 `docx2json.py`、`parse.py`、`tosrc.py`，再對照頁面圖片補底線、表格、附圖。
  3. 寫 `keys.json`，跑 `check_src.py` 和官方 PDF 核對。它說答案對不上時，先看答案 PDF 的圖片，有時只是文字抽錯位置。
  4. 請沒看過答案的獨立代理先作答，和官方答案比對；再寫詳解，另外找獨立代理審。字音、字形、成語查教育部辭典。
  5. `build.py` 產生資料檔（印出的大題範圍要和考卷上寫的一樣），加進 `data/subjects.js`，跑 `check-bank.ps1`。

## 學測

- 大考中心公布的試題、答案、評分原則，115～100 學年度全部做完，共 3,979 題（100 是 Andrew 指定的終點）。
- 一般題庫，跟財務規劃、物流一樣（Andrew 12/24 決定）：練習、模擬考、錯題本、全部題目。`ZONES.gsat` 沒有 `size`，所以沒有每日題目，寫錯的也不會隔幾天再出現。沒有考試倒數。不接 LoL 懲罰。
- 科目代號：`c` 國文（111 起叫國綜）、`e` 英文、`ma` 數學A、`mb` 數學B、`m` 數學（110 以前不分 A、B）、`s` 社會、`n` 自然。
- 資料檔由 `tools/gsat/build.py` 產生，要改就改原始文字再重跑；只改錯字可以直接改資料檔。欄位和統測一樣，另外有：
  - `ans: "BDE"` 是多選，要全對才算對。答案只有一個的多選題加 `multi: true`。
  - `fill: "-63"` 是選填題，一格一個數字或符號，題目裡用 `\ans{13-1}` 標格子。
  - `sol` 是非選擇題，照大考中心評分原則，自己寫完看答案再按對或錯；模擬考不出。
  - 文章的 `bank`：文意選填、篇章結構整組共用的選項。`keep: true`：選項不打亂（選項是圖的時候）。
  - `alt: "BC"`：大考中心公布兩組答案都給分時的第二組（110 自然第 32 題；102 社會第 19、35、65 題，102 自然第 1 題，100 國文第 15、16、19 題，100 自然第 57 題）。單選題也可以用。`as: "A"`：卷上印的題號；110 以前數學的選填題 A、B…接在選擇題後面編號，到第 20 題。
  - `no` 加 `sec`：另外編號的大題（中譯英）。`n`：前面有題目沒收時的原題號。`skip`：沒收的題號。
- 沒收：國寫、106 以前國文的非選擇題、英文作文（沒辦法自己對答案）。英文混合題第 47、48 題共用一句說明，拆成兩題，說明文字略改。
- 109 社會第 4、17、24 題和 103 社會第 24 題，大考中心公布無答案、全部給分，沒有收。110 以前的中譯英大考中心只公布關鍵詞和評分原則（107 以前連關鍵詞都沒有，只有部分詞句的譯法和常見錯誤），參考譯文由 Claude 寫，題目裡有註明。102、101、100 有官方參考句，但在評分文件裡是圖片，文字層抓不到，要把 PDF 轉成圖來看。
- 自然的單選、多選混著排，統一放在「選擇題」；選項本身是圖的寫 `圖(A)` 並加 `keep: true`。太長的數學式由 `build.py` 拆段，手機才會換行。
- 這一區是給另一群人用的，學測頁不放回首頁的「所有科目」按鈕（`zones.js` 的 `alone: true`，Andrew 12/24 指定）。
- 詳解由 Claude 寫，頁面要保留「詳解由 Claude 撰寫，答案以大考中心公布為準」。詳解寫選項內容，不寫 A、B、C、D。
- 每份考卷都要：照頁面圖校對題目、請沒看過答案的代理作答並和官方答案比對、請沒參與的代理審詳解，再跑 `check-bank.ps1`。

## 大轉

- 台大、臺綜大、台聯大 109、111～115 學年度轉學考：微積分 216 題、經濟學 365 題。每日預設微積分 3 題、經濟學 5 題。
- 110 學年度三個來源都沒有考卷（台大的清單是空的、臺綜大和台聯大沒有檔案），所以補的是 109。
- 每日新題只出到「學到」的那一章，預設微積分到瑕積分、經濟學到生產理論（`ZONES.dazhuan.learned`），Andrew 可以在入口頁自己改。
- 資料檔的欄位和統測一樣，不同的有：
  - `ch`：章節，要寫 `ZONES.dazhuan.chapters` 裡有的名字（照上課順序）。`name` 是考卷。`no` 是原題號，`sec` 是原卷的大題。
  - `math: true`：`$…$` 是行內數學式，`$$…$$` 獨立一行（太長可以左右滑）。錢的符號寫 `\$`。文字用 `R` 開頭的反引號（`String.raw`），反斜線不用寫兩次。
  - `sol`：計算題、問答題的答案。沒有選項，先自己算，看答案後自己按對或錯；模擬考不會出。
  - `tf: true／false`：是非題。
- 考卷沒有官方解答，答案和詳解都是 Claude 寫的，頁面要保留這句話。答案的查法：微積分用數值計算驗算；經濟學由兩個代理各自解題，答案一樣才收。
- 沒收的 17 題（都是經濟學）：
  - 答案有爭議：台大 109 第 20 題；台大 112 第 1、7、9、10、23 題；台大 114 第 18 題；台大 115 第 12、17、25 題；臺綜大 109 是非第 3 題；臺綜大 114 第 21、34、39 題；臺綜大 115 第 12 題；台聯大 109 是非第 2 題；台聯大 111 第 9 題。
  - 台大 112 第 7～10 題原卷附一篇《經濟學人》長文，網站不放文章，只收不用讀文章的第 8 題。
- 不接 LoL 懲罰。
- 行內數學式不會換行，超過手機寬度就改成 `$$…$$` 或拆成幾行。`math.js` 不認得的指令會顯示成原始文字，檢查工具會報錯。

## 工具（tools/，`.ps1` 用 Windows PowerShell 5.1 跑；`tongce/`、`gsat/` 的 Python 用 `py -I` 跑）

- 檢查題庫：`powershell -NoProfile -ExecutionPolicy Bypass -File tools\check-bank.ps1`
  - 用無頭 Edge 跑 `tools/check.html`（直接用網站的程式）。
  - 印出各章題數、答案分布、格式錯誤、重複題、缺少的投影片圖。
  - 統測題庫另外查：缺詳解、答案和官方 `key` 不同、詳解寫到選項字母、題組編號、標記沒成對、缺附圖。
  - 學測題庫另外查：缺題、缺詳解、答案和官方 `key` 不同、詳解寫到選項字母、題組編號、數學式、標記、附圖。
  - 大轉題庫另外查：缺詳解、章節不在清單、數學式轉不出來、詳解寫到選項字母、標記沒成對、缺附圖。
  - 新增或修改題庫後先跑這個，不用開瀏覽器。
  - 要用 PowerShell 工具跑（先設 `[Console]::OutputEncoding = [Text.Encoding]::UTF8`）；從 Bash 呼叫會印「Could not read report」。
- 投影片轉圖：`powershell -NoProfile -ExecutionPolicy Bypass -File tools\pdf-pages.ps1 -Pdf <pdf> -OutDir quiz\slides\<id> -Pages "3,14,15"`
  - 用 Windows 內建 PDF 引擎，輸出 1280px jpg。
  - 「投影片 pN」＝PDF 第 N 頁。
- push：`powershell -NoProfile -ExecutionPolicy Bypass -File tools\push.ps1`
  - 只印一行 `PUSH OK remote = local = xxxxxxx`。
  - 只有 Andrew 說 push 才跑。用 Bash 工具跑即可（run_in_terminal 會擋含中文的路徑）。

## 改網站的習慣

- 只讀要改的那個檔案的相關段落（`grep -n` 定位），不要整份讀。
- 驗證：
  - 小改動（文字、數字）用 grep 確認就好。
  - 有畫面或互動的改動才開預覽：preview_start `quiz`（`.claude/launch.json`，python http.server 埠 8765），網址 http://localhost:8765/quiz/。
  - 預覽會吃到舊快取：先 `fetch(檔名, {cache:'reload'})` 再重新整理。
- 換掉音檔內容時，要把 `eggs.js` 的 `EGG_SOUND_VER` 加 1，不然瀏覽器會播舊檔。
- GitHub Pages 快取約 10 分鐘，push 後舊訪客最多 10 分鐘才看到新版。
- commit 可以直接做；push 一定等 Andrew 說。有沒推的 commit 時，每晚 22:00 的 LoL 同步會停，所以整批做完再 commit，並提醒 Andrew 推。
