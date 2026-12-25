// 學科能力測驗 數學 109 學年度，20 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
(R => QUIZ.register({
  zone: "gsat", group: "gsat-m", groupName: "學測數學",
  id: "gsat-m-109", name: "109 學年度", rich: true, math: true, needExp: true, trName: "",
  key: ["B", "A", "B", "E", "C", "D", "D", "AB", "DE", "AD", "CE", "AC", "BD", "300", "19", "-5", "2105", "-3-1-2", "556", "163"],
  passages: {

  },
  questions: [
    // 1
    {sec: "單選題", q: R`已知兩個直角三角形三邊長分別為 3,4,5、5,12,13，$\alpha,\beta$ 分別為它們的一角，如下圖所示。試選出正確的選項。
[img:gsat-109m-1.jpg 450x160]`,
     opts: [R`$\sin\alpha>\sin\beta>\sin30^\circ$`, R`$\sin\alpha>\sin30^\circ>\sin\beta$`, R`$\sin\beta>\sin\alpha>\sin30^\circ$`, R`$\sin\beta>\sin30^\circ>\sin\alpha$`, R`$\sin30^\circ>\sin\alpha>\sin\beta$`], ans: "B",
     exp: R`【想法】直角三角形中，$\sin$ 是對邊除以斜邊。算出數值再比大小。
【步驟】1. $\sin\alpha=\dfrac{3}{5}=0.6$。
2. $\sin\beta=\dfrac{5}{13}\approx0.385$。
3. $\sin30^\circ=0.5$，所以 $\sin\alpha>\sin30^\circ>\sin\beta$。`},
    // 2
    {sec: "單選題", q: R`空間中有相異四點 $A,B,C,D$，已知內積 $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AD}$。試選出正確的選項。`,
     opts: [R`$\overrightarrow{AB}\cdot\overrightarrow{CD}=0$`, R`$\overline{AC}=\overline{AD}$`, R`$\overrightarrow{AB}$ 與 $\overrightarrow{CD}$ 平行`, R`$\overrightarrow{AD}\cdot\overrightarrow{BC}=0$`, "$A,B,C,D$ 四點在同一平面上"], ans: "A",
     exp: R`【想法】把等式移到同一邊，再把兩個向量合併。
【步驟】1. $\overrightarrow{AB}\cdot(\overrightarrow{AD}-\overrightarrow{AC})=0$。
2. $\overrightarrow{AD}-\overrightarrow{AC}=\overrightarrow{CD}$，所以 $\overrightarrow{AB}\cdot\overrightarrow{CD}=0$。
3. 這表示兩向量垂直（不是平行）。其他敘述不一定成立。例如 $A(0,0,0)$、$B(1,0,0)$、$C(0,1,0)$、$D(0,2,1)$ 符合條件，但 $\overline{AC}\ne\overline{AD}$，$\overrightarrow{AB}$ 與 $\overrightarrow{CD}$ 不平行，$\overrightarrow{AD}\cdot\overrightarrow{BC}=2$，且四點不共面。`},
    // 3
    {sec: "單選題", q: R`如圖所示，$O$ 為正六邊形之中心。試問下列哪個向量的終點 $P$ 落在 $\triangle ODE$ 內部（不含邊界）？
[img:gsat-109m-3.jpg 330x278]`,
     opts: [R`$\overrightarrow{OP}=\overrightarrow{OC}+\overrightarrow{OE}$`, R`$\overrightarrow{OP}=\dfrac{1}{4}\overrightarrow{OC}+\dfrac{1}{2}\overrightarrow{OE}$`, R`$\overrightarrow{OP}=-\dfrac{1}{4}\overrightarrow{OC}+\dfrac{1}{2}\overrightarrow{OE}$`, R`$\overrightarrow{OP}=\dfrac{1}{4}\overrightarrow{OC}-\dfrac{1}{2}\overrightarrow{OE}$`, R`$\overrightarrow{OP}=-\dfrac{1}{4}\overrightarrow{OC}-\dfrac{1}{2}\overrightarrow{OE}$`], ans: "B",
     exp: R`【想法】把 $\triangle ODE$ 內的點用 $\overrightarrow{OC}$、$\overrightarrow{OE}$ 表示。
【步驟】1. 正六邊形中 $\overrightarrow{OD}=\overrightarrow{OC}+\overrightarrow{OE}$。
2. 內部的點是 $\overrightarrow{OP}=s\overrightarrow{OD}+t\overrightarrow{OE}$，其中 $s>0$、$t>0$、$s+t<1$。
3. 改寫成 $\overrightarrow{OP}$​$=s\overrightarrow{OC}+(s+t)\overrightarrow{OE}$，所以 $\overrightarrow{OC}$ 的係數要大於 0，且小於 $\overrightarrow{OE}$ 的係數，後者小於 1。
4. 只有係數為 $\dfrac{1}{4}$ 和 $\dfrac{1}{2}$ 的那一個符合。
【小心】$\overrightarrow{OC}+\overrightarrow{OE}$ 的終點就是 $D$，在邊界上。`},
    // 4
    {sec: "單選題", q: R`令 $I$​$=\begin{bmatrix}1&0\\0&1\end{bmatrix}$，$A$​$=\begin{bmatrix}1&1\\3&4\end{bmatrix}$，$B=I+A+A^{-1}$，試選出代表 $BA$ 的選項。`,
     opts: [R`$\begin{bmatrix}1&0\\0&1\end{bmatrix}$`, R`$\begin{bmatrix}6&0\\0&6\end{bmatrix}$`, R`$\begin{bmatrix}4&-1\\-3&1\end{bmatrix}$`, R`$\begin{bmatrix}1&1\\3&4\end{bmatrix}$`, R`$\begin{bmatrix}6&6\\18&24\end{bmatrix}$`], ans: "E",
     exp: R`【想法】先把 $A$ 乘進括號，就不用求反矩陣。
【步驟】1. $BA$​$=(I+A+A^{-1})A$​$=A+A^2+I$。
2. $A^2$​$=\begin{bmatrix}4&5\\15&19\end{bmatrix}$。
3. 三個矩陣相加得 $\begin{bmatrix}6&6\\18&24\end{bmatrix}$。`},
    // 5
    {sec: "單選題", q: R`試問數線上有多少個整數點與點 $\sqrt{101}$ 的距離小於 5，但與點 $\sqrt{38}$ 的距離大於 3？`,
     opts: ["1個", "4個", "6個", "8個", "10個"], ans: "C",
     exp: R`【想法】分別找出兩個條件下整數的範圍，再取交集。
【步驟】1. $\sqrt{101}\approx10.05$，距離小於 5 的整數是 6 到 15。
2. $\sqrt{38}\approx6.16$，距離大於 3 的整數要小於 3.16 或大於 9.16。
3. 兩者都符合的是 10 到 15，共 6 個。`},
    // 6
    {sec: "單選題", q: R`連續投擲一公正骰子兩次，設出現的點數依序為 $a,b$。試問發生 $\log\left(a^2\right)+\log b>1$ 的機率為多少？`,
     opts: [R`$\dfrac{1}{3}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{2}{3}$`, R`$\dfrac{3}{4}$`, R`$\dfrac{5}{6}$`], ans: "D",
     exp: R`【想法】用對數律合併，變成整數的不等式。
【步驟】1. $\log(a^2)+\log b$​$=\log(a^2b)$​$>1$，即 $a^2b>10$。
2. 反過來數 $a^2b\le10$：$a=1$ 有 6 組，$a=2$ 有 2 組，$a=3$ 有 1 組，共 9 組。
3. 機率 $=1-\dfrac{9}{36}=\dfrac{3}{4}$。`},
    // 7
    {sec: "單選題", q: R`坐標平面上，函數圖形 $y=-\sqrt{3}x^3$ 上有兩點 $P,Q$ 到原點距離皆為 1。已知點 $P$ 坐標為 $(\cos\theta,\sin\theta)$，試問點 $Q$ 坐標為何？`,
     opts: [R`$\left(\cos(-\theta),\sin(-\theta)\right)$`, R`$\left(-\cos\theta,\sin\theta\right)$`, R`$\left(\cos(-\theta),-\sin\theta\right)$`, R`$\left(-\cos\theta,\sin(-\theta)\right)$`, R`$\left(\cos\theta,-\sin\theta\right)$`], ans: "D",
     exp: R`【想法】$y=-\sqrt{3}x^3$ 的圖形對稱於原點。
【步驟】1. 到原點距離為 1 的兩點，就是圖形和單位圓的兩個交點。
2. 由對稱性，$Q=(-\cos\theta,-\sin\theta)$。
3. $\sin(-\theta)=-\sin\theta$，所以 $Q$ 可寫成 $(-\cos\theta,\sin(-\theta))$。
【小心】$\cos(-\theta)=\cos\theta$，負號不會跑到 $\cos$ 外面。`},
    // 8
    {sec: "多選題", q: `有一個遊戲的規則如下：丟三顆公正骰子，若所得的點數恰滿足下列（A）或（B）兩個條件之一，可得到獎金 100 元；若兩個條件都滿足，則共得 200 元獎金；若兩個條件都不滿足，則無獎金。
（A）三個點數皆為奇數或者皆為偶數
（B）三個點數由小排到大為等差數列
若已知有兩顆骰子的點數分別為 1,3，且所得獎金為 100 元，則未知的骰子點數可能為何？`,
     opts: ["2", "3", "4", "5", "6"], ans: "AB",
     exp: `【想法】獎金 100 元表示兩個條件恰好只滿足一個。逐一代入。
【步驟】
・點數 2：三數 1、2、3 成等差，但有奇有偶，只滿足一個，對。
・點數 3：1、3、3 全是奇數，但不是等差，只滿足一個，對。
・點數 4：1、3、4 兩個條件都不滿足，獎金 0 元，錯。
・點數 5：1、3、5 全是奇數又是等差，獎金 200 元，錯。
・點數 6：1、3、6 兩個條件都不滿足，錯。`},
    // 9
    {sec: "多選題", q: R`在坐標平面上，有一通過原點 $O$ 的直線 $L$，以及一半徑為 2、圓心為原點 $O$ 的圓 $\Gamma$。$P,Q$ 為 $\Gamma$ 上相異 2 點，且 $\overline{OP},\overline{OQ}$ 分別與 $L$ 所夾的銳角皆為 $30^\circ$，試選出內積 $\overrightarrow{OP}\cdot\overrightarrow{OQ}$ 之值可能發生的選項。`,
     opts: [R`$2\sqrt{3}$`, R`$-2\sqrt{3}$`, "$0$", "$-2$", "$-4$"], ans: "DE",
     exp: R`【想法】把 $L$ 當成 $x$ 軸，先找出 $P$、$Q$ 可能的位置。
【步驟】1. 和 $L$ 夾 $30^\circ$ 的半徑，方向角是 $30^\circ$、$150^\circ$、$210^\circ$、$330^\circ$。
2. 任取兩個，夾角只可能是 $60^\circ$、$120^\circ$、$180^\circ$。
3. 內積 $=4\cos$（夾角），可能值是 $2$、$-2$、$-4$。
・$-2$、$-4$：分別是夾角 $120^\circ$、$180^\circ$，對。
・$2\sqrt{3}$、$-2\sqrt{3}$：需要夾角 $30^\circ$、$150^\circ$，不會出現，錯。
・$0$：需要夾角 $90^\circ$，不會出現，錯。`},
    // 10
    {sec: "多選題", q: "考慮多項式 $f(x)$​$=3x^4+11x^2-4$，試選出正確的選項。",
     opts: ["$y=f(x)$ 的圖形和 $y$ 軸交點的 $y$ 坐標小於 0", "$f(x)=0$ 有 4 個實根", "$f(x)=0$ 至少有一個有理根", "$f(x)=0$ 有一根介於 0 與 1 之間", "$f(x)=0$ 有一根介於 1 與 2 之間"], ans: "AD",
     exp: R`【想法】先因式分解：
$$f(x)=(3x^2-1)(x^2+4)$$
【步驟】
・和 $y$ 軸交點：$f(0)=-4<0$，對。
・有 4 個實根：$x^2+4=0$ 沒有實根，實根只有 $\pm\dfrac{1}{\sqrt{3}}$ 兩個，錯。
・至少一個有理根：$\pm\dfrac{1}{\sqrt{3}}$ 是無理數，另兩根是虛數，錯。
・有根介於 0 與 1：$\dfrac{1}{\sqrt{3}}\approx0.577$，對。
・有根介於 1 與 2：沒有根落在這裡，錯。`},
    // 11
    {sec: "多選題", q: R`設 $a,b,c$ 為實數且滿足 $\log a=1.1$、$\log b=2.2$、$\log c=3.3$。試選出正確的選項。
（對數值：$\log_{10}2$ ≈ 0.3010）`,
     opts: ["$a+c=2b$", "$1<a<10$", "$1000<c<2000$", "$b=2a$", "$a,b,c$ 成等比數列"], ans: "CE",
     exp: R`【想法】由對數寫出 $a=10^{1.1}$、$b=10^{2.2}$、$c=10^{3.3}$。
【步驟】
・$a+c=2b$：這是等差的條件。$a\approx13$、$b\approx158$、$c\approx1995$，明顯不成立，錯。
・$1<a<10$：$a=10^{1.1}>10$，錯。
・$1000<c<2000$：$c=1000\times10^{0.3}$，因 $0.3<\log_{10}2\approx0.3010$，所以 $10^{0.3}<2$，對。
・$b=2a$：$\dfrac{b}{a}=10^{1.1}$，不是 2，錯。
・成等比數列：$\dfrac{b}{a}=\dfrac{c}{b}=10^{1.1}$，對。`},
    // 12
    {sec: "多選題", q: `下表是 2011 年至 2018 年某國總就業人口與農業就業人口的部分相關數據，各年度的人口以人數計，有些是以千人計，有些以萬人計，例如 2011 年總就業人口為 1,070.9 萬人，65 歲以上男性農業就業人口為 69.1 千人。試根據表格資料選出正確的選項。
| ! | !就業人口 | < | < | !男性農業就業人口按年齡別分 | < | < | < |
| !年別 | !總就業人口（萬人） | !農業就業人口（萬人） | !男性農業就業人口（千人） | !39 歲以下（千人） | !40-49 歲（千人） | !50-64 歲（千人） | !65 歲以上（千人） |
| 2011 年 | 1,070.9 | 54.2 | 386.3 | 67.6 | 85.4 | 164.2 | 69.1 |
| 2012 年 | 1,086.0 | 54.4 | 394.9 | 67.5 | 87.0 | 169.5 | 70.9 |
| 2013 年 | 1,096.7 | 54.4 | 391.5 | 66.6 | 83.9 | 171.3 | 69.7 |
| 2014 年 | 1,107.9 | 54.8 | 391.2 | 65.8 | 79.8 | 173.0 | 72.6 |
| 2015 年 | 1,119.8 | 55.5 | 403.1 | 71.7 | 76.9 | 181.3 | 73.2 |
| 2016 年 | 1,126.7 | 55.7 | 404.5 | 77.4 | 77.4 | 176.4 | 73.3 |
| 2017 年 | 1,135.2 | 55.7 | 405.1 | 73.9 | 78.1 | 178.3 | 74.8 |
| 2018 年 | 1,143.4 | 56.1 | 415.1 | 72.0 | 78.8 | 184.9 | 79.4 |`,
     opts: ["從 2013 年至 2018 年，65 歲以上的男性農業就業人口逐年遞增", "從 2013 年至 2018 年，50 歲至 64 歲之男性農業就業人口逐年遞增", "上表中，每一年的男性農業就業人口占總就業人口的比率都小於百分之五", "上表中，每一年 50 歲至 64 歲之男性農業就業人口都少於 49 歲以下之男性農業就業人口", "就 65 歲以上之男性農業就業人口而言，2018 年比 2011 年增加了不到一萬人"], ans: "AC",
     exp: `【想法】逐項查表，注意「千人」和「萬人」的換算。1 萬人是 10 千人。
【步驟】
・65 歲以上 2013 到 2018 年：69.7、72.6、73.2、73.3、74.8、79.4，一直增加，對。
・50 至 64 歲逐年遞增：2016 年 176.4 比 2015 年 181.3 少，錯。
・占總就業人口不到百分之五：人數最多是 415.1 千人，即 41.51 萬人；總就業人口都超過 1000 萬，5% 超過 50 萬，對。
・50 至 64 歲少於 49 歲以下：49 歲以下要把兩欄相加。2011 年是 $67.6+85.4$​$=153.0$，比 164.2 少，錯。
・65 歲以上增加不到一萬人：$79.4-69.1$​$=10.3$ 千人，超過 1 萬人，錯。`},
    // 13
    {sec: "多選題", q: R`如示意圖，四面體 $OABC$ 中，$\triangle OAB$ 和 $\triangle OAC$ 均為正三角形，$\angle BOC=30^\circ$。試選出正確的選項。
[img:gsat-109m-13.jpg 245x245]`,
     opts: [R`$\overline{BC}>\overline{OC}$`, R`$\triangle OBC$ 是等腰三角形`, R`$\triangle OBC$ 的面積大於 $\triangle OAB$ 的面積`, R`$\angle CAB=30^\circ$`, R`平面 $OAB$ 和平面 $OAC$ 的夾角（以銳角計）小於 $30^\circ$`], ans: "BD",
     exp: R`【想法】設 $\overline{OA}=1$，則 $\overline{OB}=\overline{OC}=\overline{AB}=\overline{AC}=1$。
【步驟】
・$\overline{BC}>\overline{OC}$：$\overline{BC}^2$​$=2-2\cos30^\circ$​$=2-\sqrt{3}$​$<1$，錯。
・$\triangle OBC$ 等腰：$\overline{OB}=\overline{OC}$，對。
・$\triangle OBC$ 面積較大：它是 $\dfrac{1}{2}\sin30^\circ=0.25$，$\triangle OAB$ 是 $\dfrac{\sqrt{3}}{4}\approx0.433$，錯。
・$\angle CAB=30^\circ$：$\triangle ABC$ 和 $\triangle OBC$ 三邊相等（全等），所以對應角是 $30^\circ$，對。
・兩平面夾角小於 $30^\circ$：取 $\overline{OA}$ 中點 $M$，$\overline{MB}=\overline{MC}=\dfrac{\sqrt{3}}{2}$。由餘弦定理：
$$\cos\angle BMC=\dfrac{\dfrac{3}{2}-(2-\sqrt{3})}{\dfrac{3}{2}}\approx0.82$$
比 $\cos30^\circ\approx0.866$ 小，所以夾角大於 $30^\circ$，錯。`},
    // 14
    {sec: "選填題", as: "A", q: R`網路賣家以 200 元的成本取得某件模型，並以成本的 5 倍作為售價，差價即為利潤。但過了一段時間無人問津，因此賣家決定以逐次減少一半利潤的方式調降售價。若依此方式進行，則調降三次後該模型的售價為 $\ans{14}\ans{15}\ans{16}$ 元。`,
     fill: "300",
     exp: R`【想法】每次減半的是「利潤」，不是售價。
【步驟】1. 原售價 $200\times5=1000$ 元，利潤 800 元。
2. 調降三次後，利潤依序是 400、200、100 元。
3. 售價 $=200+100=300$ 元。`},
    // 15
    {sec: "選填題", as: "B", q: R`有一按鈕遊戲機，每投幣一枚，可按遊戲機三次。第一次按下會出現黑色或白色的機率各為 $\dfrac{1}{2}$；第二或第三次按下，出現與前一次同色的機率為 $\dfrac{1}{3}$，不同色的機率為 $\dfrac{2}{3}$。今某甲投幣一枚後，按三次均出現同色的機率為 $\dfrac{\ans{17}}{\ans{18}}$。（化為最簡分數）`,
     fill: "19",
     exp: R`【想法】三次同色：第一次什麼顏色都可以，後兩次都要和前一次相同。
【步驟】1. 第一次是黑或白，合起來的機率是 1。
2. 第二、三次各要同色，機率各 $\dfrac{1}{3}$。
3. 所求 $=1\times\dfrac{1}{3}\times\dfrac{1}{3}=\dfrac{1}{9}$。`},
    // 16
    {sec: "選填題", as: "C", q: R`設 $S$ 為坐標平面上直線 $2x+y=10$ 被平行線 $x-2y+15=0$ 與 $x-2y=0$ 所截的線段（含端點）。若直線 $3x-y=c$ 與 $S$ 有交點，則 $c$ 的最小值為 $\ans{19}\ans{20}$。`,
     fill: "-5",
     exp: `【想法】一次式 $3x-y$ 在線段上的最小值出現在端點。
【步驟】1. 解 $2x+y=10$ 與 $x-2y+15=0$，得端點 $(1,8)$。
2. 解 $2x+y=10$ 與 $x-2y=0$，得端點 $(4,2)$。
3. $c=3x-y$ 在兩端點的值是 $-5$ 和 10，最小值 $-5$。`},
    // 17
    {sec: "選填題", as: "D", q: R`平面上有一箏形 $ABCD$，其中 $\overline{AB}=\overline{BC}=\sqrt{2}$，$\overline{AD}=\overline{CD}=2$，$\angle BAD=135^\circ$。則 $\overline{AC}=\dfrac{\ans{21}\sqrt{\ans{22}\ans{23}}}{\ans{24}}$。（化為最簡根式）`,
     fill: "2105",
     exp: R`【想法】箏形的對角線 $BD$ 垂直平分 $AC$。
【步驟】1. 在 $\triangle ABD$ 用餘弦定理：$\overline{BD}^2$​$=2+4-2\times\sqrt{2}\times2\cos135^\circ$​$=10$。
2. $\triangle ABD$ 面積 $=\dfrac{1}{2}\times\sqrt{2}\times2\times\sin135^\circ=1$。
3. $A$ 到 $BD$ 的距離 $h=\dfrac{2}{\sqrt{10}}$。
4. $\overline{AC}$​$=2h$​$=\dfrac{4}{\sqrt{10}}$​$=\dfrac{2\sqrt{10}}{5}$。`},
    // 18
    {sec: "選填題", as: "E", q: R`空間中有三點 $A(1,7,2)$、$B(2,-6,3)$、$C(0,-4,1)$。若直線 $L$ 通過 $A$ 點並與直線 $BC$ 相交且垂直，則 $L$ 和直線 $BC$ 的交點坐標為 ($\ans{25}\ans{26}$, $\ans{27}\ans{28}$, $\ans{29}\ans{30}$)。`,
     fill: "-3-1-2",
     exp: R`【想法】交點就是 $A$ 在直線 $BC$ 上的垂足。
【步驟】1. $\overrightarrow{BC}=(-2,2,-2)$，方向向量取 $(1,-1,1)$。
2. 垂足設為 $H(2+t,-6-t,3+t)$，則 $\overrightarrow{AH}$​$=(1+t,-13-t,1+t)$。
3. $\overrightarrow{AH}\cdot(1,-1,1)$​$=15+3t$​$=0$，得 $t=-5$。
4. $H=(-3,-1,-2)$。`},
    // 19
    {sec: "選填題", as: "F", q: R`坐標平面上有一條拋物線 $\Gamma$，其上有四個點構成等腰梯形，且等腰梯形的對稱軸與 $\Gamma$ 的對稱軸重合。已知該等腰梯形的上底為 4、下底為 6、高為 14，則 $\Gamma$ 的焦距為 $\dfrac{\ans{31}}{\ans{32}\ans{33}}$。（化為最簡分數）`,
     fill: "556",
     exp: R`【想法】把拋物線的頂點放在原點，設為 $y=kx^2$，$k>0$。
【步驟】1. 上底 4、下底 6 對稱於軸，端點的 $x$ 坐標是 $\pm2$ 和 $\pm3$。
2. 高是兩底的 $y$ 坐標差：$9k-4k=14$，得 $k=\dfrac{14}{5}$。
3. 焦距 $=\dfrac{1}{4k}=\dfrac{5}{56}$。`},
    // 20
    {sec: "選填題", as: "G", q: R`設計師為天文館設計以不銹鋼片製成的月亮形狀，其中有一款設計圖如右圖所示：圖中，圓弧 $QRT$ 是一個以 $O$ 點為圓心、$\overline{QT}$ 為直徑的半圓，$\overline{QT}=2\sqrt{3}$。圓弧 $QST$ 的圓心在 $P$ 點，$\overline{PQ}=\overline{PT}=2$。圓弧 $QRT$ 與圓弧 $QST$ 所圍出的灰色區域 $QRTSQ$ 即為某一天所見的月亮形狀。設此灰色區域的面積為 $a\pi+\sqrt{b}$，其中 $\pi$ 為圓周率，$a$ 為有理數，$b$ 為整數，則 $a=\dfrac{\ans{34}}{\ans{35}}$（化為最簡分數），$b=\ans{36}$。
[img:gsat-109m-20.jpg 290x345]`,
     fill: "163",
     exp: R`【想法】月亮面積 ＝ 半圓面積 － 弦 $QT$ 和圓弧 $QST$ 圍成的弓形面積。
【步驟】1. 半圓半徑 $\sqrt{3}$，面積 $\dfrac{3\pi}{2}$。
2. $\overline{PO}=\sqrt{4-3}=1$，所以 $\angle QPT=120^\circ$。
3. 弓形 ＝ 扇形 － 三角形 $=\dfrac{4\pi}{3}-\sqrt{3}$。
4. 月亮面積 $=\dfrac{3\pi}{2}-\dfrac{4\pi}{3}+\sqrt{3}=\dfrac{\pi}{6}+\sqrt{3}$。
5. 所以 $a=\dfrac{1}{6}$，$b=3$。`}
  ]
}))(String.raw);
