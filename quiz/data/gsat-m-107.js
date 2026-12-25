// 學科能力測驗 數學 107 學年度，20 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
(R => QUIZ.register({
  zone: "gsat", group: "gsat-m", groupName: "學測數學",
  id: "gsat-m-107", name: "107 學年度", rich: true, math: true, needExp: true, trName: "",
  key: ["D", "C", "E", "B", "C", "E", "D", "AD", "BCE", "BC", "CE", "ACD", "24", "170", "254", "92", "35", "72", "1323", "337"],
  passages: {

  },
  questions: [
    // 1
    {sec: "單選題", q: R`給定相異兩點 $A$、$B$，試問空間中能使 $\triangle PAB$ 成一正三角形的所有點 $P$ 所成集合為下列哪一選項？`,
     opts: ["兩個點", "一線段", "一直線", "一圓", "一平面"], ans: "D",
     exp: R`【想法】正三角形要求 $\overline{PA}=\overline{PB}=\overline{AB}$，而且題目問的是空間，不是平面。
【步驟】1. $P$ 到 $A$、$B$ 等距，所以 $P$ 在 $\overline{AB}$ 的垂直平分面上。
2. 在這個平面上，$P$ 到 $\overline{AB}$ 中點的距離固定是 $\dfrac{\sqrt{3}}{2}\overline{AB}$。
3. 平面上到定點距離固定的點形成一個圓。
【小心】只在紙面上想，會以為只有兩個點。把三角形繞著直線 $AB$ 旋轉，就掃出一個圓。`},
    // 2
    {sec: "單選題", q: "一份試卷共有 10 題單選題，每題有 5 個選項，其中只有一個選項是正確答案。假設小明以隨機猜答的方式回答此試卷，且各題猜答方式互不影響。試估計小明全部答對的機率最接近下列哪一選項？",
     opts: ["$10^{-5}$", "$10^{-6}$", "$10^{-7}$", "$10^{-8}$", "$10^{-9}$"], ans: "C",
     exp: R`【想法】每題猜對的機率是 $\dfrac{1}{5}$，各題互不影響，所以直接相乘。
【步驟】1. 全對的機率是 $\left(\dfrac{1}{5}\right)^{10}$​$=\left(\dfrac{2}{10}\right)^{10}$​$=1024\times10^{-10}$。
2. $1024\times10^{-10}$​$=1.024\times10^{-7}$，最接近 $10^{-7}$。`},
    // 3
    {sec: "單選題", q: "某公司規定員工可在一星期（七天）當中選擇兩天休假。若甲、乙兩人隨機選擇休假日且兩人的選擇互不相關，試問一星期當中發生兩人在同一天休假的機率為何？",
     opts: [R`$\dfrac{1}{3}$`, R`$\dfrac{8}{21}$`, R`$\dfrac{3}{7}$`, R`$\dfrac{10}{21}$`, R`$\dfrac{11}{21}$`], ans: "E",
     exp: R`【想法】「在同一天休假」就是兩人的休假日至少有一天相同。先算完全沒有重疊的機率比較快。
【步驟】1. 甲選定兩天後，乙共有 $C^7_2=21$ 種選法。
2. 乙完全避開甲，要從剩下 5 天選 2 天，有 10 種。
3. 所求為 $1-\dfrac{10}{21}=\dfrac{11}{21}$。
【小心】$\dfrac{10}{21}$ 是兩人完全沒有同一天休假的機率。`},
    // 4
    {sec: "單選題", q: R`試問有多少個整數 $x$ 滿足 $10^9<2^x<9^{10}$？
（對數值：$\log_{10}2$ ≈ 0.3010，$\log_{10}3$ ≈ 0.4771）`,
     opts: ["1個", "2個", "3個", "4個", "0個"], ans: "B",
     exp: R`【想法】指數很大，兩邊取常用對數。
【步驟】1. $10^9<2^x$ 得 $9<x\log_{10}2$，所以 $x>\dfrac{9}{0.3010}\approx29.9$。
2. $9^{10}=3^{20}$，所以 $x\log_{10}2<20\log_{10}3$。
3. $x$​$<\dfrac{20\times0.4771}{0.3010}$​$\approx31.7$。
4. 整數 $x$ 是 30、31，共 2 個。`},
    // 5
    {sec: "單選題", q: R`試問共有幾個角度 $\theta$ 滿足 $0^\circ<\theta<180^\circ$，且 $\cos(3\theta-60^\circ)$, $\cos3\theta$, $\cos(3\theta+60^\circ)$ 依序成一等差數列？`,
     opts: ["1個", "2個", "3個", "4個", "5個"], ans: "C",
     exp: R`【想法】三數成等差，就是頭尾相加等於中間的兩倍。
【步驟】1. 用和角公式：$\cos(3\theta-60^\circ)+\cos(3\theta+60^\circ)$​$=2\cos3\theta\cos60^\circ$​$=\cos3\theta$。
2. 等差的條件是 $\cos3\theta=2\cos3\theta$，所以 $\cos3\theta=0$。
3. $0^\circ<3\theta<540^\circ$，得 $3\theta=90^\circ,270^\circ,450^\circ$。
4. $\theta=30^\circ,90^\circ,150^\circ$，共 3 個。`},
    // 6
    {sec: "單選題", q: R`某貨品為避免因成本變動而造成售價波動太過劇烈，當週售價相對於前一週售價的漲跌幅定為當週成本相對於前一週成本的漲跌幅的一半。例如下表中第二週成本上漲 100%，所以第二週售價上漲 50%。依此定價方式以及下表的資訊，試選出正確的選項。
【註：
$$\text{成本漲跌幅}=\dfrac{\text{當週成本}-\text{前週成本}}{\text{前週成本}}\text{，}\text{售價漲跌幅}=\dfrac{\text{當週售價}-\text{前週售價}}{\text{前週售價}}$$
。】
|  | !第一週 | !第二週 | !第三週 | !第四週 |
| 成本 | 50 | 100 | 50 | 90 |
| 售價 | 120 | 180 | $x$ | $y$ |`,
     opts: ["$120=x<y<180$", "$120<x<y<180$", "$x<120<y<180$", "$120=x<180<y$", "$120<x<180<y$"], ans: "E",
     exp: R`【想法】一週一週算：售價漲跌幅是成本漲跌幅的一半。
【步驟】1. 第三週成本由 100 降到 50，跌 50%，售價跌 25%：$x=180\times0.75=135$。
2. 第四週成本由 50 漲到 90，漲 80%，售價漲 40%：$y=135\times1.4=189$。
3. 所以 $120<x<180<y$。
【小心】成本回到 50，售價不會回到 120，因為每次漲跌的基準不同。`},
    // 7
    {sec: "單選題", q: R`$\triangle ABC$ 內接於圓心為 $O$ 之單位圓。若 $\overrightarrow{OA}+\overrightarrow{OB}+\sqrt{3}\overrightarrow{OC}=\vec{0}$，則 $\angle BAC$ 之度數為何？`,
     opts: [R`$30^\circ$`, R`$45^\circ$`, R`$60^\circ$`, R`$75^\circ$`, R`$90^\circ$`], ans: "D",
     exp: R`【想法】把一個向量移到等號另一邊再取長度平方，就能求圓心角。單位圓上三個向量長度都是 1。
【步驟】1. $\overrightarrow{OB}+\sqrt{3}\overrightarrow{OC}=-\overrightarrow{OA}$，兩邊平方：$1+3+2\sqrt{3}\cos\angle BOC=1$。
2. 得 $\cos\angle BOC=-\dfrac{\sqrt{3}}{2}$，$\angle BOC=150^\circ$。
3. 同理 $\angle AOC=150^\circ$，所以 $\angle AOB=60^\circ$，圓心在三角形內部。
4. 圓周角是圓心角的一半：$\angle BAC=\dfrac{150^\circ}{2}=75^\circ$。`},
    // 8
    {sec: "多選題", q: `某年學科能力測驗小華的成績為：國文 11 級分、英文 12 級分、數學 9 級分、自然 9 級分、社會 12 級分。他考慮申請一些校系，表1為大考中心公布的學測各科成績標準；表2是他最有興趣的五個校系規定的申請檢定標準，依規定申請者需通過該校系所有檢定標準才會被列入篩選。例如甲校系規定國文成績須達均標、英文須達前標、且社會須達均標；丙校系則規定英文成績須達均標、且數學或自然至少有一科達前標。表2空白者表示該校系對該科成績未規定檢定標準。
表1 學測各科成績標準
|  | !頂標 | !前標 | !均標 | !後標 | !底標 |
| 國文 | 13 | 12 | 10 | 9 | 7 |
| 英文 | 14 | 12 | 9 | 6 | 4 |
| 數學 | 12 | 10 | 7 | 4 | 3 |
| 自然 | 13 | 11 | 9 | 6 | 5 |
| 社會 | 13 | 12 | 10 | 8 | 7 |
表2 校系篩選規定
|  | !國文 | !英文 | !數學 | !自然 | !社會 |
| 甲校系 | 均標 | 前標 |  |  | 均標 |
| 乙校系 | 前標 | 均標 |  |  | 前標 |
| 丙校系 |  | 均標 | 一科達前標 | < |  |
| 丁校系 | 一科達前標 | < |  | 均標 | 均標 |
| 戊校系 | 均標 | 前標 | 均標 | 前標 |  |
根據以上資訊，試問小華可以考慮申請哪些校系（會被列入篩選）？`,
     opts: ["甲校系", "乙校系", "丙校系", "丁校系", "戊校系"], ans: "AD",
     exp: `【想法】小華是國 11、英 12、數 9、自 9、社 12。每個校系的條件要全部通過。
【理由】
・甲校系：國 11 達均標 10，英 12 達前標 12，社 12 達均標 10，全部通過。
・丁校系：國文或英文一科達前標，英 12 達標；自 9 達均標 9；社 12 達均標 10，全部通過。
【其他選項】
・乙校系：國文要前標 12，只有 11。
・丙校系：數學或自然要一科達前標，數 9 未達 10，自 9 未達 11。
・戊校系：自然要前標 11，只有 9。`},
    // 9
    {sec: "多選題", q: "已知多項式 $f(x)$ 除以 $x^2-1$ 之餘式為 $2x+1$。試選出正確的選項。",
     opts: ["$f(0)=1$", "$f(1)=3$", "$f(x)$ 可能為一次式", "$f(x)$ 可能為 $4x^4+2x^2-3$", "$f(x)$ 可能為 $4x^4+2x^3-3$"], ans: "BCE",
     exp: `【想法】用除法原理寫成 $f(x)$​$=(x^2-1)q(x)+2x+1$。所以只能確定 $f(1)=3$、$f(-1)=-1$。
【理由】
・$f(1)=3$：代入 $x=1$，前面那一項是 0，得 3。
・可能為一次式：取 $q(x)=0$，$f(x)=2x+1$ 就是一次式。
・可能為 $4x^4+2x^3-3$：它的 $f(1)=3$、$f(-1)=-1$，兩個條件都符合。
【其他選項】
・$f(0)=1$：$f(0)=-q(0)+1$，要看 $q(0)$，不一定是 1。
・可能為 $4x^4+2x^2-3$：它的 $f(-1)=3$，應該是 $-1$。
【小心】只檢查 $x=1$ 不夠，$x=-1$ 也要檢查。`},
    // 10
    {sec: "多選題", q: R`已知坐標平面上 $\triangle ABC$，其中 $\overrightarrow{AB}=(-4,3)$，且 $\overrightarrow{AC}=\left(\dfrac{2}{5},\dfrac{4}{5}\right)$。試選出正確的選項。`,
     opts: [R`$\overline{BC}=5$`, R`$\triangle ABC$ 是直角三角形`, R`$\triangle ABC$ 的面積為 $\dfrac{11}{5}$`, R`$\sin B>\sin C$`, R`$\cos A>\cos B$`], ans: "BC",
     exp: R`【想法】先求 $\overrightarrow{BC}$​$=\overrightarrow{AC}-\overrightarrow{AB}$​$=\left(\dfrac{22}{5},-\dfrac{11}{5}\right)$，再算長度和內積。
【理由】
・是直角三角形：$\overrightarrow{AC}\cdot\overrightarrow{BC}$​$=\dfrac{44}{25}-\dfrac{44}{25}$​$=0$，所以 $\angle C=90^\circ$。
・面積 $\dfrac{11}{5}$：$\dfrac{1}{2}\left|(-4)\times\dfrac{4}{5}-3\times\dfrac{2}{5}\right|$​$=\dfrac{11}{5}$。
【其他選項】
・$\overline{BC}=5$：斜邊 $\overline{AB}=5$，而 $\overline{BC}=\dfrac{11\sqrt{5}}{5}$，不是 5。
・$\sin B>\sin C$：$\angle C=90^\circ$，$\sin C=1$ 是最大值，$\sin B$ 比它小。
・$\cos A>\cos B$：$\overline{AC}=\dfrac{2\sqrt{5}}{5}$ 比 $\overline{BC}$ 短，所以 $\cos A=\dfrac{\overline{AC}}{5}$ 小於 $\cos B=\dfrac{\overline{BC}}{5}$。`},
    // 11
    {sec: "多選題", q: R`坐標空間中，設直線 $L:\dfrac{x-1}{2}$​$=\dfrac{y-2}{-3}$​$=\dfrac{z}{-1}$，平面 $E_1:2x-3y-z=0$，平面 $E_2:x+y-z=0$。試選出正確的選項。`,
     opts: ["點 $(3,0,-1)$ 在直線 $L$ 上", "點 $(1,2,3)$ 在平面 $E_1$ 上", "直線 $L$ 與平面 $E_1$ 垂直", "直線 $L$ 在平面 $E_2$ 上", "平面 $E_1$ 與 $E_2$ 交於一直線"], ans: "CE",
     exp: R`【想法】直線 $L$ 通過 $(1,2,0)$，方向向量是 $(2,-3,-1)$。
【理由】
・直線與 $E_1$ 垂直：$E_1$ 的法向量是 $(2,-3,-1)$，和直線方向相同。
・兩平面交於一直線：法向量 $(2,-3,-1)$ 和 $(1,1,-1)$ 不平行，兩平面又都過原點。
【其他選項】
・點 $(3,0,-1)$ 在直線上：代入三個比值得 $1$、$\dfrac{2}{3}$、$1$，不相等。
・點 $(1,2,3)$ 在 $E_1$ 上：代入得 $2-6-3=-7$，不是 0。
・直線在 $E_2$ 上：方向和法向量內積為 0，但 $(1,2,0)$ 代入得 3，不是 0，所以直線和平面平行而不在面上。`},
    // 12
    {sec: "多選題", q: "試問下列哪些選項中的二次曲線，其焦點（之一）是拋物線 $y^2=2x$ 的焦點？",
     opts: [R`$y=\left(x-\dfrac{1}{2}\right)^2-\dfrac{1}{4}$`, R`$\dfrac{x^2}{4}+\dfrac{y^2}{3}=1$`, R`$x^2+\dfrac{4y^2}{3}=1$`, "$8x^2-8y^2=1$", "$4x^2-4y^2=1$"], ans: "ACD",
     exp: R`【想法】$y^2=2x$ 就是 $y^2=4\times\dfrac{1}{2}x$，焦點是 $\left(\dfrac{1}{2},0\right)$。逐一求各曲線的焦點。
【理由】
・拋物線 $y=\left(x-\dfrac{1}{2}\right)^2-\dfrac{1}{4}$：頂點 $\left(\dfrac{1}{2},-\dfrac{1}{4}\right)$，焦距 $\dfrac{1}{4}$，開口向上，焦點是 $\left(\dfrac{1}{2},0\right)$。
・$x^2+\dfrac{4y^2}{3}=1$：$c^2=1-\dfrac{3}{4}=\dfrac{1}{4}$，焦點 $\left(\pm\dfrac{1}{2},0\right)$。
・$8x^2-8y^2=1$：$a^2=b^2=\dfrac{1}{8}$，$c^2=\dfrac{1}{4}$，焦點 $\left(\pm\dfrac{1}{2},0\right)$。
【其他選項】
・$\dfrac{x^2}{4}+\dfrac{y^2}{3}=1$：$c^2=4-3=1$，焦點是 $(\pm1,0)$。
・$4x^2-4y^2=1$：$c^2=\dfrac{1}{4}+\dfrac{1}{4}=\dfrac{1}{2}$，焦點是 $\left(\pm\dfrac{\sqrt{2}}{2},0\right)$。`},
    // 13
    {sec: "選填題", as: "A", q: R`已知坐標平面上三點 $(3,\log3)$、$(6,\log6)$ 與 $(12,y)$ 在同一直線上，則 $y=\log\ans{13}\ans{14}$。`,
     fill: "24",
     exp: R`【想法】三點共線，任兩點算出的斜率相同。
【步驟】1. 前兩點斜率是 $\dfrac{\log6-\log3}{6-3}=\dfrac{\log2}{3}$。
2. 從 $x=6$ 到 $x=12$ 增加 6，$y$ 增加 $6\times\dfrac{\log2}{3}=2\log2$。
3. $y=\log6+\log4=\log24$。`},
    // 14
    {sec: "選填題", as: "B", q: R`如圖所示（只是示意圖），將梯子 $\overline{AB}$ 靠在與地面垂直的牆 $AC$ 上，測得與水平地面的夾角 $\angle ABC$ 為 $60^\circ$。將在地面上的底 $B$ 沿著地面向外拉 51 公分到點 $F$（即 $\overline{FB}=51$ 公分），此時梯子 $\overline{EF}$ 與地面的夾角 $\angle EFC$ 之正弦值為 $\sin\angle EFC=0.6$，則梯子長 $\overline{AB}=\ans{15}\ans{16}\ans{17}$ 公分。
[img:gsat-107m-14.jpg 284x258]`,
     fill: "170",
     exp: R`【想法】梯子長度不變，設長為 $L$，用兩個位置的底邊長相減。
【步驟】1. 原來 $\overline{BC}=L\cos60^\circ=0.5L$。
2. 拉開後 $\sin\angle EFC=0.6$，所以 $\cos\angle EFC=0.8$，$\overline{FC}=0.8L$。
3. $0.8L-0.5L=51$，得 $L=170$。`},
    // 15
    {sec: "選填題", as: "C", q: R`平面上兩點 $A$、$B$ 之距離為 5，以 $A$ 為圓心作一半徑為 $r$（$0<r<5$）的圓 $\Gamma$，過 $B$ 作圓 $\Gamma$ 的切線，切點（之一）為 $P$。當 $r$ 變動時，$\triangle PAB$ 的面積最大可能值為 $\dfrac{\ans{18}\ans{19}}{\ans{20}}$。（化成最簡分數）`,
     fill: "254",
     exp: R`【想法】切線垂直於過切點的半徑，所以 $\triangle PAB$ 在 $P$ 是直角。
【步驟】1. $\overline{PA}=r$，$\overline{PB}=\sqrt{25-r^2}$。
2. 面積是 $\dfrac{1}{2}r\sqrt{25-r^2}$。
3. 兩股平方和固定是 25，由算幾不等式，兩股相等時乘積最大，$r^2=\dfrac{25}{2}$。
4. 最大面積是 $\dfrac{1}{2}\times\dfrac{25}{2}=\dfrac{25}{4}$。`},
    // 16
    {sec: "選填題", as: "D", q: R`坐標平面上，圓 $\Gamma$ 完全落在四個不等式：$x-y\le4$、$x+y\le18$、$x-y\ge-2$、$x+y\ge-24$ 所圍成的區域內。則 $\Gamma$ 最大可能面積為 $\dfrac{\ans{21}}{\ans{22}}\pi$。（化成最簡分數）`,
     fill: "92",
     exp: R`【想法】四條直線圍成長方形，圓的直徑不能超過較短的那個寬。
【步驟】1. $x-y=4$ 與 $x-y=-2$ 的距離是 $\dfrac{6}{\sqrt{2}}=3\sqrt{2}$。
2. $x+y=18$ 與 $x+y=-24$ 的距離是 $\dfrac{42}{\sqrt{2}}=21\sqrt{2}$。
3. 半徑最大是 $\dfrac{3\sqrt{2}}{2}$，面積是 $\dfrac{9}{2}\pi$。`},
    // 17
    {sec: "選填題", as: "E", q: R`坐標平面上，若拋物線 $y=x^2+2x-3$ 的頂點為 $C$，與 $x$ 軸的交點為 $A$、$B$，則 $\cos\angle ACB=\dfrac{\ans{23}}{\ans{24}}$。（化成最簡分數）`,
     fill: "35",
     exp: R`【想法】先求三個點，再用向量內積算夾角。
【步驟】1. $y=(x+1)^2-4$，頂點 $C(-1,-4)$。
2. $y=(x+3)(x-1)$，交點是 $(-3,0)$、$(1,0)$。
3. $\overrightarrow{CA}=(-2,4)$，$\overrightarrow{CB}=(2,4)$。
4. $\cos\angle ACB$​$=\dfrac{-4+16}{\sqrt{20}\sqrt{20}}$​$=\dfrac{3}{5}$。`},
    // 18
    {sec: "選填題", as: "F", q: R`設 $a,b,c,d,e,x,y,z$ 皆為實數，考慮矩陣相乘：
$$\begin{bmatrix}a&b\\c&d\\1&2\end{bmatrix}\begin{bmatrix}-3&5&7\\-4&6&e\end{bmatrix}=\begin{bmatrix}3&x&7\\0&y&7\\-11&z&23\end{bmatrix}$$
則 $y=\dfrac{\ans{25}}{\ans{26}}$。（化成最簡分數）`,
     fill: "72",
     exp: R`【想法】乘積的每一格，是左邊某一列和右邊某一行對應相乘再相加。$y$ 在第二列。
【步驟】1. 先看第三列第三行：$7+2e=23$，得 $e=8$。
2. 第二列：$-3c-4d=0$，$7c+8d=7$。
3. 由第一式 $c=-\dfrac{4}{3}d$，代入第二式得 $-\dfrac{4}{3}d=7$，所以 $c=7$、$d=-\dfrac{21}{4}$。
4. $y$​$=5c+6d$​$=35-\dfrac{63}{2}$​$=\dfrac{7}{2}$。`},
    // 19
    {sec: "選填題", as: "G", q: R`設 $D$ 為 $\triangle ABC$ 中 $\overline{BC}$ 邊上的一點，已知 $\angle ABC=75^\circ$、$\angle ACB=45^\circ$、$\angle ADB=60^\circ$。若 $\overrightarrow{AD}=s\overrightarrow{AB}+t\overrightarrow{AC}$，則 $s=\dfrac{\ans{27}}{\ans{28}}$，$t=\dfrac{\ans{29}}{\ans{30}}$。（化成最簡分數）`,
     fill: "1323",
     exp: R`【想法】$s$、$t$ 由 $D$ 分 $\overline{BC}$ 的比決定，所以先求 $\overline{BD}:\overline{DC}$。
【步驟】1. $\angle BAC$​$=180^\circ-75^\circ-45^\circ$​$=60^\circ$。
2. $\triangle ABD$ 中 $\angle BAD$​$=180^\circ-75^\circ-60^\circ$​$=45^\circ$，所以 $\angle DAC=15^\circ$。
3. 由正弦定理：$\overline{BD}=\overline{AD}\dfrac{\sin45^\circ}{\sin75^\circ}$，$\overline{DC}=\overline{AD}\dfrac{\sin15^\circ}{\sin45^\circ}$。
4. $\dfrac{\overline{BD}}{\overline{DC}}$​$=\dfrac{\sin^245^\circ}{\sin75^\circ\sin15^\circ}$​$=\dfrac{1/2}{1/4}$​$=2$。
5. 由分點公式，$\overrightarrow{AD}=\dfrac{1}{3}\overrightarrow{AB}+\dfrac{2}{3}\overrightarrow{AC}$。
【小心】靠近 $C$ 的點，$\overrightarrow{AC}$ 的係數比較大。`},
    // 20
    {sec: "選填題", as: "H", q: R`將一塊邊長 $\overline{AB}=15$ 公分、$\overline{BC}=20$ 公分的長方形鐵片 $ABCD$ 沿對角線 $\overline{BD}$ 對摺後豎立，使得平面 $ABD$ 與平面 $CBD$ 垂直，則 $A$、$C$ 兩點（在空間）的距離 $\overline{AC}=\sqrt{\ans{31}\ans{32}\ans{33}}$ 公分。（化成最簡根式）`,
     fill: "337",
     exp: R`【想法】兩面垂直時，從 $A$、$C$ 各向交線 $BD$ 作垂線，就能用兩次畢氏定理。
【步驟】1. $\overline{BD}=25$。作 $\overline{AH}\perp\overline{BD}$、$\overline{CK}\perp\overline{BD}$，$\overline{AH}$​$=\overline{CK}$​$=\dfrac{15\times20}{25}$​$=12$。
2. $\overline{BH}=\dfrac{15^2}{25}=9$，$\overline{BK}=\dfrac{20^2}{25}=16$，所以 $\overline{HK}=7$。
3. 兩面垂直，$\overline{AH}$ 垂直於平面 $CBD$，所以 $\overline{AC}^2$​$=\overline{AH}^2+\overline{HK}^2+\overline{KC}^2$。
4. $\overline{AC}^2$​$=144+49+144$​$=337$，$\overline{AC}=\sqrt{337}$。`}
  ]
}))(String.raw);
