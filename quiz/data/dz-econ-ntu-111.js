(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-ntu-111", name: "台大 111", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "消費者行為", q: R`A consumer has an income level I and the C-D utility function U(x,y) = xy. If the prices are Px=2Py=2, his/her demand $(x^*, y^*)$ must be:`,
     opts: [R`$x^* = y^*$`, R`$x^* = 2y^*$`, R`$x^* = 3y^*$`, R`$y^* = 2x^*$`], ans: "D",
     exp: R`【題意】效用是 $xy$，$P_x=2P_y=2$（也就是 $P_x=2$、$P_y=1$）。需求量 $x^*$ 和 $y^*$ 的關係是什麼？
【理由】$xy$ 的兩個次方一樣，所以兩種商品各花一半的錢：
$$x^*=\frac I{2\cdot2}=\frac I4,\quad y^*=\frac I{2\cdot1}=\frac I2$$
所以 $y^*=2x^*$。
【其他選項】$x^*=y^*$：價格一樣時才會相等。$x^*=2y^*$：弄反了，$x$ 比較貴，應該買比較少。$x^*=3y^*$：沒有根據。
【單字】income level：所得水準。C-D utility function：柯布－道格拉斯效用函數。
【小心】「Px=2Py=2」要拆成兩個：$P_x=2$，$2P_y=2$，所以 $P_y=1$。`},
    {no: "2", ch: "供給與需求", q: R`If the demand for good X goes down when the price of good Y goes up, these two goods are considered:`,
     opts: [R`complements`, R`substitutes`, R`homogeneous goods`, R`public goods`], ans: "A",
     exp: R`【題意】$Y$ 的價格上漲，$X$ 的需求減少。這兩種商品是什麼關係？
【理由】$Y$ 變貴，買 $Y$ 的人變少，跟它一起用的 $X$ 也買得少，這是互補品。例如印表機變貴，墨水的需求減少。
【其他選項】替代品：$Y$ 變貴，大家改買 $X$，$X$ 的需求會「增加」。同質商品：是指品質完全一樣的商品。公共財：是指不能排除別人使用、也不會互相競爭的商品。
【單字】complements：互補品。substitutes：替代品。homogeneous：同質的。
【小心】看的是「另一個商品的價格」和「這個商品的需求」。方向相反是互補，方向相同是替代。`},
    {no: "3", ch: "消費者行為", q: R`The indiffeence curves of a consumer over two normal goods (X, Y) must have the property:`,
     opts: [R`they intersect only once.`, R`they must be positively sloped.`, R`they must have the same slopes.`, R`they should never intersect.`], ans: "D",
     exp: R`【題意】兩種正常財的無異曲線，一定有什麼性質？
【理由】每條無異曲線代表一個效用。兩條線如果相交，交點就同時有兩個不同的效用，互相矛盾，所以絕對不會相交。
【其他選項】只相交一次：一次也不行。一定是正斜率：兩種都是喜歡的東西，多一個就要少另一個才會一樣滿意，所以是負斜率。斜率都一樣：不一定，每一點的邊際替代率可以不同。
【單字】indifference curve：無異曲線。intersect：相交。slope：斜率。
【原卷】題目印的 indiffeence 應該是 indifference。`},
    {no: "4", ch: "成本", q: R`The term economies of scaley indicates that a firm’s production has the property:`,
     opts: [R`short-run average cost goes up with output.`, R`short-run average cost goes down with output.`, R`long-run average cost goes up with output.`, R`long-run average cost goes down with output.`], ans: "D",
     exp: R`【題意】規模經濟是指廠商的生產有什麼性質？
【理由】規模經濟是指產量增加時，「長期」平均成本下降。原因是可以分工、可以用大型設備。
【其他選項】短期平均成本上升或下降：規模經濟是長期的概念，長期所有投入都可以調整，工廠大小也可以改變。長期平均成本上升：那叫規模不經濟。
【單字】economies of scale：規模經濟。long-run average cost：長期平均成本。
【小心】短期平均成本上升，通常是因為邊際報酬遞減，和規模經濟是不同的概念。
【原卷】題目印的 scaley 應該是 scale。`},
    {no: "5", ch: "成本", q: R`A production firm’s average costs (AC) and marginal costs (MC) must have the relation:`,
     opts: [R`always MC > AC`, R`always MC < AC`, R`always MC = AC`, R`MC may be greater or lower than AC.`], ans: "D",
     exp: R`【題意】平均成本（AC）和邊際成本（MC）的關係是什麼？
【理由】邊際成本會拉動平均成本。MC 小於 AC 時，AC 會下降。MC 大於 AC 時，AC 會上升。MC 在 AC 的最低點和它相交。所以 MC 可能比 AC 大，也可能比較小。
【其他選項】三個「永遠」都不對：在不同的產量，兩者的大小關係會改變。
【單字】average cost：平均成本。marginal cost：邊際成本。
【小心】可以想成考試分數：新的一次比平均高，平均就上升；比平均低，平均就下降。`},
    {no: "6", ch: "消費者行為", q: R`A consumer has an income level I and the C-D utility function U(x,y) = min{x, y}. If the prices are Px=2Py=2, then his/her demand $(x^*, y^*)$ must be:`,
     opts: [R`$x^* = y^*$`, R`$x^* = 2y^*$`, R`$x^* = 4y^*$`, R`$x^* = 2x^*$`], ans: "A",
     exp: R`【題意】效用是 $\min\{x,y\}$，$P_x=2$、$P_y=1$。需求量的關係是什麼？
【理由】取兩個的最小值，多出來的那一邊沒有用，所以兩種商品一定買一樣多，$x^*=y^*$。跟價格沒有關係：
$$2x+y=I\ \Rightarrow\ x^*=y^*=\frac I3$$
【其他選項】其他的比例都會讓其中一種商品買太多，浪費錢。
【單字】demand：需求。
【小心】完全互補品的比例由效用函數決定，價格改變只會影響買幾組，不會改變比例。
【原卷】題目說它是 C-D（柯布－道格拉斯）效用函數，其實這是完全互補的效用函數。有一個選項印成 $x^*=2x^*$，應該是 $y^*=2x^*$。`},
    {no: "7", ch: "消費者行為", q: R`A consumer has an income level I and the C-D utility function U(x,y) = x+y. If the prices are Px=2Py=2, then his/her demand $(x^*, y^*)$ must be:`,
     opts: [R`$x^* = 0$`, R`$x^* = I/2$`, R`$y^* = 0$`, R`$y^* = I/2$`], ans: "A",
     exp: R`【題意】效用是 $x+y$，$P_x=2$、$P_y=1$。需求量是什麼？
【理由】$x$ 和 $y$ 一個換一個都一樣滿意，是完全替代品，只買便宜的那一種。$y$ 比較便宜，所以全部的錢都買 $y$：
$$x^*=0,\quad y^*=I$$
【其他選項】$x^*=\frac I2$、$y^*=0$：這是全部買 $x$，比較貴，不划算。$y^*=\frac I2$：所得全部買 $y$ 是 $I$，不是一半。
【單字】perfect substitutes：完全替代品。
【小心】完全替代品的答案通常在角落（其中一個是 0），不能用「邊際替代率等於價格比」。
【原卷】題目說它是 C-D 效用函數，其實這是完全替代的效用函數。`},
    {no: "8", ch: "獨占", q: R`A monopolist, trying to maximize his profits, will choose a price/quantity combination that, compared with the competition equilibrium, has the properties:`,
     opts: [R`price too low, quantity too low`, R`price too low, quantity too high`, R`price too high, quantity too low`, R`price too high, quantity too high`], ans: "C",
     exp: R`【題意】獨占廠商追求最大利潤。和完全競爭的均衡相比，它的價格和數量怎樣？
【理由】獨占廠商生產在 $MR=MC$，而 $MR<P$，所以產量比 $P=MC$ 的競爭產量少。數量少，價格就比較高。
【其他選項】價格太低：獨占有市場力量，會提高價格。數量太多：要減少數量才能把價格拉高。
【單字】monopolist：獨占廠商。competition equilibrium：競爭均衡。
【小心】需求線是負斜率，價格高和數量少會一起發生，不可能「價格高、數量也多」。`},
    {no: "9", ch: "市場失靈與資訊", q: R`If a public good is provided by the consumers voluntarily in an economy, its equilibrium level, compared with the social optimal level, will be:`,
     opts: [R`too low`, R`too high`, R`the same`, R`may be too high or too low`], ans: "A",
     exp: R`【題意】公共財如果由大家自願提供，數量和社會最適的數量相比會怎樣？
【理由】公共財不能排除沒付錢的人，所以大家會想搭便車，等別人出錢。每個人只考慮自己的好處，沒有考慮別人也得到好處，提供的量就太少。
【其他選項】太多、剛好：自願提供沒有把別人的好處算進去，不會太多也不會剛好。可能太多也可能太少：搭便車的方向很明確，是太少。
【單字】public good：公共財。voluntarily：自願地。social optimal level：社會最適數量。
【小心】公共財的最適條件是「每個人的邊際利益相加＝邊際成本」。`},
    {no: "10", ch: "消費者行為", q: R`Which statement in the following is not true:`,
     opts: [R`normal goods must be ordinary goods`, R`normal goods may not be ordinary goods`, R`income-inferior goods can be ordinary goods`, R`income-inferior goods can be Giffen goods`], ans: "B",
     exp: R`【題意】哪個敘述「不」正確？
【理由】正常財一定是普通財。價格上漲時，替代效果讓人少買，所得效果（變窮了）也讓正常財少買，兩個方向相同，需求量一定減少。所以「正常財可以不是普通財」是錯的。
【其他選項】正常財一定是普通財：對。劣等財可以是普通財：對，只要替代效果比所得效果大。劣等財可以是季芬財：對，所得效果大過替代效果時，價格上漲反而買更多。
【單字】normal good：正常財，所得增加會多買。ordinary good：普通財，價格上漲會少買。inferior good：劣等財。Giffen good：季芬財。
【小心】正常或劣等是看「所得」，普通或季芬是看「價格」。季芬財一定是劣等財，反過來不一定。`},
    {no: "11", ch: "獨占", q: R`A monopolist has a constant marginal cost of production C=20, and faces the market demand Q = 100-P. What then will be the consumer surplus if the monopolist maximizes his profits:`,
     opts: [R`1600`, R`1200`, R`800`, R`520`], ans: "C",
     exp: R`【題意】獨占廠商的邊際成本固定是 20，市場需求 $Q=100-P$。利潤最大時，消費者剩餘是多少？
【理由】1. 改寫需求 $P=100-Q$，$MR=100-2Q$。
2. $MR=MC$：$100-2Q=20$，$Q=40$，$P=60$。
3. 消費者剩餘是需求線以下、價格以上的三角形：
$$\frac12\times(100-60)\times40=800$$
【其他選項】1600：忘了乘 $\frac12$，或算成利潤（$40\times40=1600$）。1200、520：都不是這個三角形的面積。
【單字】constant marginal cost：固定的邊際成本。consumer surplus：消費者剩餘。
【小心】如果是完全競爭，$P=20$、$Q=80$，消費者剩餘是 3200。獨占讓它少了很多。`},
    {no: "12", ch: "市場失靈與資訊", q: R`If the level of a public good is determined by simple majority rule by all members in a society, the voting outcome must be:`,
     opts: [R`equal to the social optimal level`, R`greater than the social optimal level`, R`lower than the social optimal level`, R`greater or lower than the social optimal level`], ans: "D",
     exp: R`【題意】公共財的數量由全體用多數決投票決定。結果會怎樣？
【理由】多數決的結果由「中位數選民」決定，也就是排在中間的那個人想要的數量。社會最適數量看的是所有人的好處「加總」。中間那個人的想法和平均不一定一樣，所以結果可能比最適多，也可能比較少。
【其他選項】剛好等於、一定比較多、一定比較少：都要看大家的偏好怎麼分布，不一定。
【單字】simple majority rule：簡單多數決。outcome：結果。
【小心】和「自願提供」比較：自願提供一定太少（搭便車），投票決定則不一定。`},
    {no: "13", ch: "貨幣與金融市場", q: R`Which of the following policy is considered quantitative easing?`,
     opts: [R`The central bank prints money and directly transfer it to households`, R`The central bank prints money and directly transfer it to financial institutions`, R`The central bank purchases short-term Treasury securities`, R`The central bank sells short-term Treasury securities`, R`The central bank purchases long-term Treasury securities`], ans: "E",
     exp: R`【題意】哪一個政策是量化寬鬆（QE）？
【理由】量化寬鬆是短期利率已經接近 0、沒辦法再降的時候，中央銀行改買「長期」公債等資產，把長期利率壓低，並增加銀行的準備金。
【其他選項】印鈔票直接發給家庭：這叫直升機撒錢。印鈔票直接給金融機構：QE 是「買」資產，不是送錢。買短期公債：這是一般的公開市場操作。賣短期公債：這是緊縮政策，方向相反。
【單字】quantitative easing：量化寬鬆。Treasury securities：美國公債。purchase：購買。
【小心】分辨的重點是「長期」和「買」。`},
    {no: "14", ch: "失業與通膨", q: R`Which of the following events will decrease the unemployment rate?`,
     opts: [R`A decrease in the number of employed workers and no changes in the total population`, R`A decrease in the labor force and an increase in the total population`, R`A decrease in the number of employed workers and no changes in the labor force`, R`An increase in the labor force and no changes in the number of employed workers`, R`A decrease in the labor force and no changes in the number of employed workers`], ans: "E",
     exp: R`【題意】哪一個情形會讓失業率下降？
【理由】失業率＝失業人數 ÷ 勞動力，勞動力＝就業＋失業。勞動力減少、就業人數不變，表示減少的是失業的人。分子和分母減少一樣的人數，失業率會下降。例如就業 90、失業 10，失業率 10%；勞動力少 5 人後，失業 5，失業率約 5.3%。
【其他選項】就業減少、總人口不變：不知道這些人變成失業還是退出，不會因此下降。勞動力減少、總人口增加：不知道減少的是就業還是失業的人。就業減少、勞動力不變：失業增加，失業率上升。勞動力增加、就業不變：增加的都是失業的人，失業率上升。
【單字】labor force：勞動力。employed workers：就業的人。
【小心】失業率下降不一定是好事。這題就是有人放棄找工作，離開了勞動力。`},
    {no: "15", ch: "國際貿易與金融", q: R`Consider two economies, the US and Europe. Suppose that investors can buy either US or European risk-free one-period bonds. European bonds have an interest rate of $i_t^{EU}$ and US bonds have an interest rate of $i_t^{EU}$. Moreover, let $e_t$ denote the amount of dollars that can be obtained for one Euro in period $t$. The values of $i_t^{US}$, $i_t^{EU}$, and $e_t$ are as follows
| $i_t^{US}$ | $i_t^{EU}$ | $e_t$ |
| 0.05 | 0.1 | 1.1 |
Suppose that the uncovered interest rate parity (UIP) holds, then what will be $e_{t+1}$?`,
     opts: [R`0.89`, R`0.95`, R`1`, R`1.01`, R`1.05`], ans: "E",
     exp: R`【題意】美國債券利率 5%，歐洲債券利率 10%，現在 1 歐元換 1.1 美元。無拋補利率平價（UIP）成立時，下一期的匯率是多少？
【理由】1 美元買美國債券，下一期有 $1.05$ 美元。換成歐元買歐洲債券，下一期有 $\frac{1.1}{e_t}$ 歐元，再換回美元。兩個報酬要一樣：
$$1.05=\frac{1.1}{1.1}\times e_{t+1}\ \Rightarrow\ e_{t+1}=1.05$$
【其他選項】0.89、0.95、1、1.01：代回去，兩邊的報酬都不一樣。
【單字】uncovered interest rate parity：無拋補利率平價。risk-free：無風險。one-period bond：一期的債券。
【小心】歐洲利率比較高，歐元就要貶值（從 1.1 降到 1.05），兩邊的報酬才會一樣。
【原卷】題目文字裡的美國利率印成 $i_t^{EU}$，應該是 $i_t^{US}$，表格是對的。`},
    {no: "16", ch: "經濟成長", q: R`[Question 16 to 18]
Consider a Solow growth model. A household uses s proportion of its income to invest. Let $i_t$ denote the investment, $c_t$ denote the consumption, and $y_t$ denote the income, then
$i_t = s y_t$
$c_t = (1-s) y_t$
Moreover, a household's income is generated from the capital $k_t$, and the production function follows
$y_t = A k_t^{\alpha}$
The accumulation rule of capital per capita is:
$k_{t+1} = (1-\delta) k_{t+1} + i_t$
Let $\delta = 0.2, A = 1, s = 0.4, \alpha = 0.5$
Which of the following is the steady state capital per capita?`,
     opts: [R`0.25`, R`0.5`, R`1`, R`2`, R`4`], ans: "E",
     exp: R`【題意】梭羅成長模型，折舊率 $\delta=0.2$、$A=1$、儲蓄率 $s=0.4$、$\alpha=0.5$。穩定狀態的每人資本是多少？
【理由】穩定狀態時，新投資剛好補上折舊：
$$sAk^{\alpha}=\delta k$$
$$0.4\sqrt k=0.2k\ \Rightarrow\ \sqrt k=2\ \Rightarrow\ k=4$$
【其他選項】2：是 $\sqrt k$ 的值，忘了平方。0.25、0.5：把 $s$ 和 $\delta$ 上下弄反。1：要 $s=\delta$ 才會是 1。
【單字】steady state：穩定狀態。capital per capita：每人資本。depreciation：折舊。
【小心】一般公式是 $k^*=\left(\frac{sA}{\delta}\right)^{\frac1{1-\alpha}}$。
【原卷】資本累積式的右邊印成 $k_{t+1}$，應該是 $k_t$。`},
    {no: "17", ch: "經濟成長", q: R`[Question 16 to 18]
Consider a Solow growth model. A household uses s proportion of its income to invest. Let $i_t$ denote the investment, $c_t$ denote the consumption, and $y_t$ denote the income, then
$i_t = s y_t$
$c_t = (1-s) y_t$
Moreover, a household's income is generated from the capital $k_t$, and the production function follows
$y_t = A k_t^{\alpha}$
The accumulation rule of capital per capita is:
$k_{t+1} = (1-\delta) k_{t+1} + i_t$
Let $\delta = 0.2, A = 1, s = 0.4, \alpha = 0.5$
The golden rule saving rate denotes the saving rate that maximizes the steady state consumption. Which of the following is the golden rule saving rate?`,
     opts: [R`0.5`, R`0.1`, R`0.2`, R`0.6`, R`0.8`], ans: "A",
     exp: R`【題意】黃金律儲蓄率是讓穩定狀態的「消費」最大的儲蓄率。它是多少？
【理由】穩定狀態的消費是產出減掉折舊：
$$c=Ak^{\alpha}-\delta k$$
對 $k$ 微分等於 0，$\alpha Ak^{\alpha-1}=\delta$，也就是 $\alpha y=\delta k$。穩定狀態時 $sy=\delta k$，所以
$$s=\alpha=0.5$$
【其他選項】0.2：是折舊率。0.1：是 $\alpha\delta$。0.6：是現在的消費比例 $1-s$。0.8：是 $1-\delta$。
【單字】golden rule saving rate：黃金律儲蓄率。maximize：讓……最大。
【小心】生產函數是 $k^{\alpha}$ 時，黃金律儲蓄率就是 $\alpha$，跟折舊率和 $A$ 都沒有關係。`},
    {no: "18", ch: "經濟成長", q: R`[Question 16 to 18]
Consider a Solow growth model. A household uses s proportion of its income to invest. Let $i_t$ denote the investment, $c_t$ denote the consumption, and $y_t$ denote the income, then
$i_t = s y_t$
$c_t = (1-s) y_t$
Moreover, a household's income is generated from the capital $k_t$, and the production function follows
$y_t = A k_t^{\alpha}$
The accumulation rule of capital per capita is:
$k_{t+1} = (1-\delta) k_{t+1} + i_t$
Let $\delta = 0.2, A = 1, s = 0.4, \alpha = 0.5$
[img:dz-econ-ntu-111-18.jpg 550x257]
Suppose the economy was initially at the steady state, and the productivity, $A$, increases permanently and unexpectedly at period 5. Which of the following graph characterizes the dynamics of consumption?`,
     opts: [R`Graph (A)`, R`Graph (B)`, R`Graph (C)`, R`Graph (D)`, R`Graph (E)`], ans: "B",
     exp: R`【題意】經濟原本在穩定狀態，第 5 期生產力 $A$ 突然永久上升。哪張圖是消費的變化？
【理由】消費是 $c_t=(1-s)Ak_t^{\alpha}$。
1. 第 5 期 $A$ 上升，資本 $k$ 還沒變，產出和消費馬上「跳」高一截。
2. 產出增加，投資也增加，資本慢慢累積，消費繼續慢慢上升。
3. 最後到達新的穩定狀態，不再改變。
所以要選「先跳高，再慢慢上升到更高水準」的圖。
【其他選項】沒有跳、只是慢慢上升的圖：這是資本的變化，不是消費。跳上去以後就不變或掉回來的圖：漏掉資本累積會讓消費繼續增加，而且生產力是永久上升，不會掉回原來的水準。
【單字】permanently：永久地。unexpectedly：沒有預料到地。dynamics：隨時間的變化。
【小心】資本是慢慢累積的，不會跳。產出和消費裡面有 $A$，所以會跳。
【原卷】資本累積式的右邊印成 $k_{t+1}$，應該是 $k_t$。`},
    {no: "19", ch: "國民所得", q: R`[Question 19 to 20]
Consider a closed economy where the only products are apples and oranges. Let $Q_t^a$ and $P_t^a$ be the quantity and price of apples at time $t$, and let $Q_t^o$ and $P_t^o$ be the quantity and price of oranges at time $t$.
|  | Apple |  | Orange |  |
|  | $Q_t^a$ | $P_t^a$ | $Q_t^o$ | $P_t^o$ |
| t=2022 | 90 | 1 | 1 | 5 |
| t=2000 | 50 | 1 | 50 | 1 |
Solve for the Real GDP in 2022 (base period 2000).`,
     opts: [R`91`, R`95`, R`100`, R`105`, R`200`], ans: "A",
     exp: R`【題意】經濟只有蘋果和柳橙。以 2000 年為基期，2022 年的實質 GDP 是多少？
【理由】實質 GDP 用「當年的數量」乘「基期的價格」：
$$90\times1+1\times1=91$$
【其他選項】95：用 2022 年的價格算（$90\times1+1\times5$），是名目 GDP。100：是 2000 年的 GDP。105、200：都不是這個算法。
【單字】closed economy：封閉經濟。base period：基期。real GDP：實質 GDP。
【小心】實質 GDP 的價格固定在基期，這樣才能只比較數量的變化。`},
    {no: "20", ch: "失業與通膨", q: R`[Question 19 to 20]
Consider a closed economy where the only products are apples and oranges. Let $Q_t^a$ and $P_t^a$ be the quantity and price of apples at time $t$, and let $Q_t^o$ and $P_t^o$ be the quantity and price of oranges at time $t$.
|  | Apple |  | Orange |  |
|  | $Q_t^a$ | $P_t^a$ | $Q_t^o$ | $P_t^o$ |
| t=2022 | 90 | 1 | 1 | 5 |
| t=2000 | 50 | 1 | 50 | 1 |
Following question 19, solve for the consumer price index (CPI) in 2022 (base period 2000).`,
     opts: [R`300`, R`200`, R`105`, R`100`, R`91`], ans: "A",
     exp: R`【題意】接著上一題，以 2000 年為基期，2022 年的消費者物價指數（CPI）是多少？
【理由】CPI 用基期的一籃商品（50 個蘋果、50 個柳橙），比較兩年要花多少錢：
2000 年：$50\times1+50\times1=100$
2022 年：$50\times1+50\times5=300$
$$\frac{300}{100}\times100=300$$
【其他選項】91：是上一題的實質 GDP。100：是基期的 CPI。200：是物價上漲率，指數從 100 變 300，漲了 200%，不是指數本身。105：照 CPI 的算法算不出這個數字。
【單字】consumer price index：消費者物價指數。
【小心】CPI 的數量固定用基期，GDP 平減指數的數量用當年。這題大家幾乎不買變貴的柳橙了，所以平減指數只有 $\frac{95}{91}\times100\approx104$，差很多。`},
    {no: "21", ch: "所得決定與政策", q: R`[Question 21 to 23]
Consider a two-period model with saving decisions. Let the household's utility be
$U(c_1, c_2) = 2(c_1)^{\frac{1}{2}} + \beta 2(c_2)^{\frac{1}{2}}$
Where $\beta = 0.8$ is the time discount factor. The household period 1 and period 2 budget constraints are
$c_1 + b = e_1$
$c_2 = (1+r)b + e_2$
Let $e_1 = e_2 = 1$.
Solve for the equilibrium interest rate $r$.`,
     opts: [R`0`, R`0.2`, R`0.25`, R`0.5`, R`0.8`], ans: "C",
     exp: R`【題意】兩期模型，效用是 $2\sqrt{c_1}+0.8\cdot2\sqrt{c_2}$，兩期所得都是 1。均衡利率是多少？
【理由】1. 尤拉方程式（第一期少花 1 元，第二期多花 $1+r$ 元，效用不變）：
$$c_1^{-1/2}=\beta(1+r)c_2^{-1/2}$$
2. 大家都一樣，沒有人可以跟別人借，所以均衡時 $b=0$，$c_1=c_2=1$。
3. 代入得 $1=0.8(1+r)$，$1+r=1.25$，$r=0.25$。
【其他選項】0：要 $\beta=1$ 才會是 0。0.2：是 $1-\beta$，不是 $\frac1{\beta}-1$。0.5、0.8：代回去等式不成立。
【單字】time discount factor：時間折現因子。budget constraint：預算限制。equilibrium interest rate：均衡利率。
【小心】均衡利率是讓大家「剛好不想借也不想存」的利率，不是個人自己選的。`},
    {no: "22", ch: "所得決定與政策", q: R`[Question 21 to 23]
Consider a two-period model with saving decisions. Let the household's utility be
$U(c_1, c_2) = 2(c_1)^{\frac{1}{2}} + \beta 2(c_2)^{\frac{1}{2}}$
Where $\beta = 0.8$ is the time discount factor. The household period 1 and period 2 budget constraints are
$c_1 + b = e_1$
$c_2 = (1+r)b + e_2$
Let $e_1 = e_2 = 1$.
Suppose now there is a government. The government charges a lump sum tax from households at period 1. The government saves the tax income by lending to the credit market, and the return of the lending is transferred back to the households at period 2. How will the policy influence the equilibrium interest rates?`,
     opts: [R`Increase`, R`Decrease`, R`No effect`, R`Uncertain`, R`None of the above`], ans: "C",
     exp: R`【題意】政府在第一期向家庭收定額稅，把稅收拿去借給別人，第二期連本帶利還給家庭。均衡利率會怎麼變？
【理由】政府收走 $T$，第二期還 $(1+r)T$，現值剛好等於 $T$，家庭一輩子的所得沒有改變。家庭只要自己少存 $T$，就能維持原來的消費。政府多存 $T$、家庭少存 $T$，總儲蓄不變，利率不變。這就是李嘉圖等價。
【其他選項】上升、下降：只看到政府多存錢，忘了家庭會少存一樣多。不確定：定額稅不影響家庭的選擇，結果很確定。
【單字】lump sum tax：定額稅，不管做什麼都繳一樣多。credit market：信用市場。transfer：移轉。
【小心】關鍵是「定額」稅。下一題換成消費稅，結果就不同了。`},
    {no: "23", ch: "所得決定與政策", q: R`[Question 21 to 23]
Consider a two-period model with saving decisions. Let the household's utility be
$U(c_1, c_2) = 2(c_1)^{\frac{1}{2}} + \beta 2(c_2)^{\frac{1}{2}}$
Where $\beta = 0.8$ is the time discount factor. The household period 1 and period 2 budget constraints are
$c_1 + b = e_1$
$c_2 = (1+r)b + e_2$
Let $e_1 = e_2 = 1$.
The government charges a proportional tax on consumption from households at period 1. The government saves the tax income by lending to the credit market, and the return of the lending is transferred back to the households at period 2. How will the policy influence the equilibrium interest rates?`,
     opts: [R`Increase`, R`Decrease`, R`No effect`, R`Uncertain`, R`None of the above`], ans: "B",
     exp: R`【題意】改成在第一期對「消費」課比例稅，政府一樣把稅收借出去，第二期還給家庭。均衡利率會怎麼變？
【理由】第一期消費變貴（1 元的消費要付 $1+\tau$ 元），大家想把消費延到第二期，儲蓄意願增加。尤拉方程式變成
$$\frac{c_1^{-1/2}}{1+\tau}=\beta(1+r)c_2^{-1/2}$$
均衡時 $c_1=c_2=1$，所以
$$1+r=\frac1{\beta(1+\tau)}$$
$\tau$ 越大，利率越低。
【其他選項】上升：方向反了。沒有影響：定額稅才沒有影響，消費稅會改變兩期消費的相對價格。不確定：從式子可以看出一定是下降。
【單字】proportional tax：比例稅。consumption：消費。
【小心】想存錢的人變多，資金供給增加，利率就下降。`},
    {no: "24", ch: "所得決定與政策", q: R`The permanent income hypothesis states that consumption is determined by the permanent income instead of the current income. Consider a discrete-time infinite horizon economy, and consumers live forever. A consumer’s consumption utility functions are the same across periods, and a consumer discounts time by $1/(1+\rho)$, where $\rho$ =0.25. The consumer’s income comes from exogenously determined endowments. Moreover, the consumer can save or borrow from a credit market with an interest rate $r = \rho$. Suppose now the consumer’s income of the current period increases 1 unit, but her income remains unchanged for all period after, then how much will the consumer’s current consumption increase?`,
     opts: [R`0.2`, R`0.25`, R`0.5`, R`0.75`, R`0.8`], ans: "A",
     exp: R`【題意】恆常所得假說。消費者活無限期，$\rho=0.25$，利率 $r=\rho$。如果只有這一期的所得增加 1，之後不變，這一期的消費會增加多少？
【理由】$r=\rho$ 時，消費者想讓每一期的消費都一樣。多出來的 1 單位要平均分到現在和以後每一期。設每期多消費 $x$，現值相加等於 1：
$$x\left(1+\frac1{1+r}+\frac1{(1+r)^2}+\cdots\right)=x\cdot\frac{1+r}r=1$$
$$x=\frac r{1+r}=\frac{0.25}{1.25}=0.2$$
【其他選項】0.25：是利率 $r$，忘了這一期也要消費。0.8：是存起來的部分。0.5、0.75：不符合上面的式子。
【單字】permanent income：恆常所得。infinite horizon：無限期。endowment：稟賦。
【小心】可以驗算：這期消費 0.2、存 0.8，之後每期的利息是 $0.8\times0.25=0.2$，剛好可以永遠多消費 0.2。`},
    {no: "25", ch: "貨幣與金融市場", q: R`The Fisher equation states the long-run relationship between nominal interest rate, real interest rate, and the inflation rate. Suppose that the Fisher equation holds and that monetary policy is neutral in the sense that it has no impact on the real interest rate in the long run. Then given that the real interest rate is fixed over time, if the central bank increases the nominal interest rate target, how will the inflation rate respond in the long run?`,
     opts: [R`Increase`, R`Decrease`, R`Unchanged`, R`Uncertain`, R`None of the above`], ans: "A",
     exp: R`【題意】費雪方程式成立，長期的實質利率不受貨幣政策影響。中央銀行提高名目利率目標，長期的通膨率會怎樣？
【理由】費雪方程式：
$$\text{名目利率}=\text{實質利率}+\text{通膨率}$$
實質利率固定，名目利率上升，通膨率就要上升一樣多。
【其他選項】下降：這是「短期」的看法，升息會壓低需求和通膨，但題目問的是長期而且實質利率固定。不變：等式就不成立了。不確定：從等式可以直接得到方向。
【單字】Fisher equation：費雪方程式。nominal interest rate target：名目利率目標。in the long run：長期。
【小心】短期和長期的方向相反。題目有寫 long run 和 real interest rate is fixed，就用費雪方程式。`}
  ]
}))(String.raw);
