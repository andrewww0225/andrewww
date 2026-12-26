(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-tcus-111", name: "臺綜大 111", rich: true, math: true, needExp: true,
  questions: [
    {sec: "是非", no: "1", ch: "景氣與菲力浦曲線", tf: false, q: R`The Phillips curve describes a relationship between inflation and money supply.`,
     exp: R`【題意】菲力浦曲線描述的是通膨和貨幣供給的關係。
【理由】菲力浦曲線描述的是通膨率和「失業率」的關係。短期內，通膨高的時候失業率通常比較低。
【改正】The Phillips curve describes a relationship between inflation and unemployment.
【單字】Phillips curve：菲力浦曲線。money supply：貨幣供給。
【小心】講通膨和貨幣供給關係的是貨幣數量學說。`},
    {sec: "是非", no: "2", ch: "國民所得", tf: false, q: R`The gross domestic product (GDP) can be measured by $Y = C + I + X - M$, where $C, I, (X - M)$ denote the consumption expenditure, investment, and net exports of goods and services, respectively.`,
     exp: R`【題意】GDP 可以用 $Y=C+I+X-M$ 計算，分別是消費、投資和淨出口。
【理由】少了政府支出 $G$。支出面的 GDP 有四項：消費、投資、政府支出、淨出口。
【改正】$Y=C+I+G+(X-M)$, where $G$ denotes government expenditure.
【單字】gross domestic product：國內生產毛額。net exports：淨出口。expenditure：支出。
【小心】政府的移轉支付（例如老人年金）不算在 $G$ 裡面，因為沒有買東西。`},
    {sec: "是非", no: "3", ch: "國際貿易與金融", tf: false, q: R`The official foreign reserves will increase when a country has a trade surplus.`,
     exp: R`【題意】國家有貿易順差時，官方的外匯存底會增加。
【理由】貿易順差賺到的外匯，可以由民間拿去買外國的股票、債券，不一定進到中央銀行。外匯存底要中央銀行「買進外匯」才會增加。匯率自由浮動、中央銀行不干預時，貿易順差不會讓外匯存底增加。
【改正】The official foreign reserves will increase when the central bank buys foreign currency in the foreign exchange market.
【單字】official foreign reserves：官方外匯存底。trade surplus：貿易順差。
【小心】如果是固定匯率，而且沒有民間的資金流出，順差就會讓外匯存底增加。題目沒有寫這些條件，所以不能說一定會。`},
    {sec: "是非", no: "4", ch: "失業與通膨", tf: false, q: R`The consumer price index (CPI) is the only measure of price level.`,
     exp: R`【題意】CPI 是唯一衡量物價水準的指標。
【理由】還有別的指標，例如 GDP 平減指數、生產者物價指數（PPI）。
【改正】The CPI is one of several measures of the price level; others include the GDP deflator and the PPI.
【單字】consumer price index：消費者物價指數。the only：唯一的。price level：物價水準。
【小心】CPI 看消費者買的東西（包含進口品），GDP 平減指數看國內生產的東西。`},
    {sec: "是非", no: "5", ch: "導論與機會成本", tf: true, q: R`XXX and YYY are two neighboring countries. XXX can either produce 300 pounds of rice or 100 bushels of corn in a year, while YYY can either produce 500 pounds of rice or 200 bushels of corn. So XXX should specialize in producing rice and trade rice for corn with YYY.`,
     exp: R`【題意】XXX 一年可以生產 300 磅米或 100 蒲式耳玉米。YYY 可以生產 500 磅米或 200 蒲式耳玉米。所以 XXX 應該專門生產米，去換 YYY 的玉米。
【理由】比較生產 1 磅米要放棄多少玉米：
XXX：$\frac{100}{300}=\frac13$
YYY：$\frac{200}{500}=\frac25$
XXX 放棄的比較少，對米有比較利益，應該專門生產米。
【單字】neighboring：相鄰的。specialize in：專門生產。bushel：蒲式耳（體積單位）。
【小心】YYY 兩樣都可以做比較多（絕對利益），但貿易看的是比較利益。`},
    {sec: "是非", no: "6", ch: "市場失靈與資訊", tf: true, q: R`In perfect competition, environmental externalities need not distort the allocation of resources providing transactions costs are zero.`,
     exp: R`【題意】在完全競爭下，如果沒有交易成本，環境的外部性不一定會讓資源分配變差。
【理由】這是寇斯定理。沒有交易成本、財產權清楚時，汙染的人和受害的人可以自己談判，例如受害的人付錢請對方少排放。最後會得到有效率的結果。
【單字】externalities：外部性。distort：扭曲。providing：只要，等於 if。transactions costs：交易成本。
【小心】need not 是「不一定」，不是「一定不會」。`},
    {sec: "是非", no: "7", ch: "國際貿易與金融", tf: true, q: R`If the central bank of Taiwan would like to peg the TWD at an undervalued level, it will have to sell TWD and buy USD.`,
     exp: R`【題意】如果台灣的中央銀行想把新台幣固定在低估的水準，就必須賣新台幣、買美元。
【理由】低估的新台幣很便宜，市場上想買新台幣的人比想賣的多，新台幣有升值的壓力。中央銀行要賣出新台幣、買進美元，把多出來的需求補滿，匯率才會固定。
【單字】peg：把匯率固定住。undervalued：價值被低估。
【小心】這樣做的結果是外匯存底會一直增加。`},
    {sec: "是非", no: "8", ch: "貨幣與金融市場", tf: false, q: R`The Taylor principle is

Short-run interest rate = Long-run target $+ \rho_\pi$(Inflation $-$ Inflation target) $+ \rho_y$(output gap on percentage points)

where the coefficients are $0 < \rho_\pi < 1$, and $0 < \rho_y < 1$.`,
     exp: R`【題意】泰勒原則的式子中，通膨的係數 $\rho_\pi$ 介於 0 和 1 之間。
【理由】泰勒原則要求通膨上升 1 個百分點，名目利率要上升「超過」1 個百分點，這樣實質利率才會上升，才能壓低通膨。所以 $\rho_\pi$ 要大於 1。
【改正】According to the Taylor principle, the coefficient on inflation should satisfy $\rho_\pi>1$.
【單字】coefficient：係數。inflation target：通膨目標。output gap：產出缺口。
【小心】這個式子本身叫「泰勒法則」（Taylor rule），「泰勒原則」指的是 $\rho_\pi>1$ 這個要求。泰勒自己建議的數字是通膨 1.5、產出缺口 0.5。產出缺口的係數介於 0 和 1 是可以的。`},
    {sec: "是非", no: "9", ch: "貨幣與金融市場", tf: false, q: R`The equilibrium real interest rate will decrease but equilibrium quantity of credit will rise when there is a significant increase in the amount of government borrowing to issue shopping voucher.`,
     exp: R`【題意】政府大量借錢來發購物券，均衡實質利率會下降，信用的數量會增加。
【理由】政府借更多錢，信用的「需求」增加，需求線向右移，均衡利率「上升」，數量增加。後半句對，前半句錯。
【改正】Both the equilibrium real interest rate and the equilibrium quantity of credit will rise.
【單字】credit：信用，借貸的資金。borrowing：借錢。shopping voucher：購物券。
【小心】利率上升會讓民間的投資減少，這叫排擠效果。`},
    {sec: "是非", no: "10", ch: "貨幣與金融市場", tf: true, q: R`The procyclical behavior of interest rates (rising during business cycle expansions and falling during recessions) might lead to procyclical movements in the money supply.`,
     exp: R`【題意】利率順著景氣走（擴張時上升、衰退時下降），可能會讓貨幣供給也順著景氣走。
【理由】景氣好、利率高時，銀行保留多餘準備金的代價比較大，會把更多錢借出去，民眾也比較願意把現金存進銀行，貨幣乘數變大，貨幣供給增加。衰退時剛好相反。
【單字】procyclical：順景氣循環的。expansion：擴張。recession：衰退。
【小心】題目寫的是 might（可能），不是一定。中央銀行可以用政策抵消。`},
    {sec: "是非", no: "11", ch: "生產理論", tf: false, q: R`The production function $Y = \sqrt{KL}$ exhibits diminishing returns to scale and diminishing marginal productivities for $K$ and $L$.`,
     exp: R`【題意】$Y=\sqrt{KL}$ 是規模報酬遞減，而且 $K$ 和 $L$ 的邊際生產力都遞減。
【理由】兩種投入都變成 $t$ 倍：
$$\sqrt{tK\cdot tL}=t\sqrt{KL}$$
產量剛好也是 $t$ 倍，所以是規模報酬「固定」。邊際生產力遞減這一半是對的，因為每個投入的次方都是 $\frac12$，小於 1。
【改正】The production function $Y=\sqrt{KL}$ exhibits constant returns to scale and diminishing marginal productivities for $K$ and $L$.
【單字】returns to scale：規模報酬。marginal productivity：邊際生產力。exhibit：呈現。
【小心】規模報酬是「全部」投入一起增加，邊際生產力是「只有一種」增加，兩個是不同的問題。`},
    {sec: "是非", no: "12", ch: "消費者行為", tf: true, q: R`The following two utility functions:

$U(x,y) = \sqrt{xy}$

and

$U(x,y) = \log x + \log y$

represent the same preferences.`,
     exp: R`【題意】$\sqrt{xy}$ 和 $\log x+\log y$ 代表一樣的偏好。
【理由】$\log x+\log y=\log(xy)=2\log\sqrt{xy}$。第二個是把第一個取 $\log$ 再乘 2，是一個遞增的轉換，不會改變「比較喜歡哪一個」的順序，所以偏好一樣。
也可以比較邊際替代率，兩個都是 $\frac yx$。
【單字】utility function：效用函數。represent：代表。preferences：偏好。
【小心】效用的數字大小沒有意義，只有順序有意義。`},
    {sec: "是非", no: "13", ch: "消費者行為", tf: false, q: R`If utility is given by $u(x,y) = x^2 + 2xy + y^2$, this person's indifference curves are concentric circles.`,
     exp: R`【題意】效用是 $x^2+2xy+y^2$，這個人的無異曲線是同心圓。
【理由】$x^2+2xy+y^2=(x+y)^2$。效用固定，就是 $x+y$ 固定，所以無異曲線是斜率 $-1$ 的「直線」，兩種商品是完全替代品。
【改正】…this person's indifference curves are parallel straight lines with slope $-1$.
【單字】concentric circles：同心圓。indifference curve：無異曲線。
【小心】沒有中間的 $2xy$，$x^2+y^2$ 固定才是圓。看到平方先試試看能不能配方。`},
    {sec: "是非", no: "14", ch: "消費者行為", tf: true, q: R`If an individual's utility function for beer (x) and pizza (y) is given by $u(x,y) = \min(x, 5y)$, with budget constraint: $p_x x + p_y y = M$. The demand function for beer is given by:

$x^d = \frac{M}{p_x + 0.2 p_y}$`,
     exp: R`【題意】啤酒 $x$ 和披薩 $y$ 的效用是 $\min(x,5y)$，預算是 $p_xx+p_yy=M$。啤酒的需求函數是 $x^d=\frac M{p_x+0.2p_y}$。
【理由】取最小值，多出來的沒有用，所以 $x=5y$，也就是 $y=0.2x$。代入預算：
$$p_xx+p_y(0.2x)=M\ \Rightarrow\ x=\frac M{p_x+0.2p_y}$$
和題目一樣。
【單字】budget constraint：預算限制。demand function：需求函數。
【小心】$x=5y$ 是 5 杯啤酒配 1 片披薩，不是 1 杯配 5 片。`},
    {sec: "是非", no: "15", ch: "所得決定與政策", tf: false, q: R`Consider a two-period model with two types of households in the economy. Type A with constant endowment $w_A$ over time and type B with constant endowment $w_B$, with $w_B = (1 + 10\%)w_A$. Both of them begin with 0 initial assets. Households have preferences

$U = u(c_1) + \beta u(c_2)$

where $\beta \in (0,1)$ is the discount factor and the utility function is

$u(c_t) = \frac{c_t^{1-\theta} - 1}{1-\theta}, \ \theta > 1$

Also, assume the risk-free interest rate $r$ is constant, and $\beta(1+r) = 1$. Denote the optimal consumption for type-A household as $(c_1^A, c_2^A)$, and $(c_1^B, c_2^B)$ for type-B household. Then we know type-B household will have relatively lower consumption in the first period, i.e.,

$c_1^B < (1 + 10\%)c_1^A$`,
     exp: R`【題意】A 型家庭每期所得 $w_A$，B 型是它的 1.1 倍。$\beta(1+r)=1$。題目說 B 型第一期的消費會比 A 型的 1.1 倍還少。
【理由】尤拉方程式是
$$c_1^{-\theta}=\beta(1+r)c_2^{-\theta}$$
$\beta(1+r)=1$，所以 $c_1=c_2$，兩期消費一樣。所得每期也一樣，所以不用借也不用存，每期消費剛好等於所得。A 型是 $w_A$，B 型是 $1.1w_A$，剛好 1.1 倍。
【改正】$c_1^B=(1+10\%)c_1^A$
【單字】endowment：稟賦，每期的所得。discount factor：折現因子。risk-free：無風險。
【小心】這種效用函數下，消費和一輩子的所得成正比，所以有錢人和窮人花掉的「比例」一樣。`},
    {sec: "是非", no: "16", ch: "市場失靈與資訊", tf: false, q: R`Andy wants to buy a used laptop from an online exchange Web site. He expects 50 percent of the used laptop to have some defect. He is willing to pay up to \$80 for a laptop without any defect and \$0 for a defective laptop. An owner of a good-quality laptop is likely to sell if he gets a price of \$70. According to the above scenario, there exists a problem of moral hazard.`,
     exp: R`【題意】Andy 要在網路上買二手筆電，一半有瑕疵。沒瑕疵他最多付 80 元，有瑕疵付 0 元。好筆電的賣家要 70 元才賣。題目說這裡有道德風險的問題。
【理由】賣家知道品質，買家不知道，而且是「交易之前」的資訊問題，叫「逆選擇」。Andy 平均只願意付
$$0.5\times80+0.5\times0=40$$
比 70 元低，好筆電的賣家不會賣，市場上只剩下有瑕疵的。
【改正】…there exists a problem of adverse selection.
【單字】defect：瑕疵。moral hazard：道德風險。scenario：情境。
【小心】道德風險是「交易之後」改變行為，例如買了保險就不小心。`},
    {sec: "是非", no: "17", ch: "獨占", tf: true, q: R`A monopolist has marginal revenue $MR(Q)$ and marginal cost $MC(Q, \theta)$, where $\theta$ is some factor shifting marginal costs up. Let $Q^*$ denote the equilibrium output. If the monopolist's profit function is concave in $Q$, then

$\frac{dQ^*}{d\theta} < 0$.`,
     exp: R`【題意】獨占廠商的邊際成本是 $MC(Q,\theta)$，$\theta$ 增加會讓邊際成本上升。利潤函數是凹的。題目說 $\frac{dQ^*}{d\theta}<0$，也就是 $\theta$ 增加，產量減少。
【理由】1. 最佳產量符合 $MR(Q^*)=MC(Q^*,\theta)$。
2. 兩邊對 $\theta$ 微分：
$$\frac{dQ^*}{d\theta}=\frac{\partial MC/\partial\theta}{MR'(Q)-\partial MC/\partial Q}$$
3. 分子是正的（$\theta$ 讓邊際成本上升）。分母是利潤的二次微分，利潤函數是凹的（嚴格凹），所以是負的。
4. 正 ÷ 負，結果小於 0。
【單字】concave：凹的（向下彎）。shift up：往上移。
【小心】不用微分也可以想：邊際成本線往上移，和邊際收入線的交點就往左移。`},
    {sec: "是非", no: "18", ch: "要素市場", tf: false, q: R`Consider a static economy with a representative consumer that has the following utility function:

$U(C,L) = \log(C) + \log(L)$

and is subject to the budget constraint $C = w(1 - L)$. Where $C$, $L$ and $w$ represent consumption, leisure, and wage rates. The optimal labor supply, $1 - L$, is an increasing function of the wage rate.`,
     exp: R`【題意】效用是 $\log C+\log L$，$L$ 是休閒，預算是 $C=w(1-L)$。題目說最佳的勞動供給 $1-L$ 會隨工資增加。
【理由】把預算代進去：
$$\log w+\log(1-L)+\log L$$
$\log w$ 只是常數，不影響 $L$ 的選擇。微分等於 0：
$$\frac1L=\frac1{1-L}\ \Rightarrow\ L=\frac12$$
勞動供給永遠是 $\frac12$，和工資沒有關係。
【改正】The optimal labor supply is $1-L=\frac12$, which does not depend on the wage rate.
【單字】leisure：休閒。wage rate：工資。labor supply：勞動供給。
【小心】工資上升時，替代效果讓人多工作，所得效果讓人多休息。這個效用函數兩個剛好抵消。`},
    {sec: "非選", no: "1", ch: "獨占性競爭與寡占", q: R`There are $N$ lions and 1 sheep in a field. All the lions really want to eat the sheep, but the problem is that if a lion eats a sheep, it becomes a sheep. A lion would rather stay a lion than be eaten by another lion because there is no other way for a lion to die.
If there were 100 lions and 1 sheep, would one of the lions eat the sheep?`,
     sol: R`No，羊是安全的。`,
     exp: R`【題意】有很多隻獅子和 1 隻羊。獅子都想吃羊，但是吃了之後自己會變成羊，可能被別的獅子吃掉。獅子寧願活著當獅子。有 100 隻獅子時，會有獅子去吃羊嗎？
【步驟】1. 從最少的開始想。1 隻獅子：吃了變成羊，也沒有別的獅子會吃牠，所以會吃。
2. 2 隻獅子：吃的那隻變成羊，剩下 1 隻獅子，就是上一個情形，羊會被吃。所以沒有人敢吃。
3. 3 隻獅子：吃的那隻變成羊，剩下 2 隻獅子，羊是安全的。所以會有獅子去吃。
4. 規律：獅子是單數，會吃；是雙數，不會吃。
5. 100 是雙數，所以不會吃。
【單字】field：草地。would rather：寧願。
【小心】這種從最簡單的情形開始往上推的方法，和逆向歸納一樣，要假設每隻獅子都理性，而且知道其他獅子也理性。`},
    {sec: "非選", no: "2", ch: "獨占性競爭與寡占", q: R`There are $N$ lions and 1 sheep in a field. All the lions really want to eat the sheep, but the problem is that if a lion eats a sheep, it becomes a sheep. A lion would rather stay a lion than be eaten by another lion because there is no other way for a lion to die.
If there were 101 lions and 1 sheep, would one of the lions eat the sheep?`,
     sol: R`Yes，會有一隻獅子吃掉羊。`,
     exp: R`【題意】和上一題一樣的規則，獅子變成 101 隻，會有獅子去吃羊嗎？
【步驟】1. 如果一隻獅子吃了羊，牠變成羊，剩下 100 隻獅子和 1 隻羊。
2. 100 隻獅子時羊是安全的：1 隻獅子會吃，2 隻不敢吃，3 隻會吃……單數會吃、雙數不會吃，100 是雙數。
3. 所以吃羊的那隻獅子變成羊之後不會被吃，牠就會去吃。
【小心】只多一隻獅子，答案就完全相反。關鍵是「吃完之後剩下幾隻」，剩下雙數才安全。`}
  ]
}))(String.raw);
