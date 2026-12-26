(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-tcus-109", name: "臺綜大 109", rich: true, math: true, needExp: true,
  questions: [
    {sec: "是非", no: "1", ch: "獨占", tf: true, q: R`The firm in a monopoly market is not a price taker, and so it might set the price of the product at where the elasticity of demand is greater than 1 in magnitude.`,
     exp: R`【題意】獨占廠商不是價格接受者，所以可能把價格訂在需求彈性大於 1 的地方。
【理由】獨占廠商可以自己選價格。利潤最大時 $MR=MC$。邊際成本是正的，所以 $MR$ 也是正的：
$$MR=P\left(1-\frac1{|\epsilon|}\right)>0\ \Rightarrow\ |\epsilon|>1$$
所以它會在有彈性的範圍訂價。
【單字】price taker：價格接受者。in magnitude：只看大小、不看正負號。
【小心】彈性小於 1 的時候，漲價會讓收入增加、成本減少，廠商會繼續漲價，不會停在那裡。`},
    {sec: "是非", no: "2", ch: "消費者行為", tf: false, q: R`If income rises and the price of good $x$ falls, the consumer will always buy more units of good $x$.`,
     exp: R`【題意】所得增加，而且商品 $x$ 降價，消費者一定會買更多的 $x$。
【理由】如果 $x$ 是劣等財，所得增加會讓他少買。降價會讓他多買，但是不一定能抵過所得增加的影響，所以買的數量可能減少。
【改正】If $x$ is a normal good, the consumer will buy more units of $x$ when income rises and the price of $x$ falls.
【單字】inferior good：劣等財。normal good：正常財。
【小心】看到 always 就找反例。例如泡麵降價，但是薪水加倍，可能就改吃別的。`},
    {sec: "是非", no: "4", ch: "市場失靈與資訊", tf: false, q: R`Three investment options are available in a market. All three options provide the same expected rate of return but have different levels of risk associated with them. Investing in Option A is the riskiest, while investing in Option C is the safest. Option B has a moderate level of risk associated with it. A risk-neutral individual will choose Option B.`,
     exp: R`【題意】三個投資的預期報酬率一樣，A 風險最高、C 最低、B 在中間。風險中立的人會選 B。
【理由】風險中立的人只看預期報酬，不在乎風險。三個的預期報酬都一樣，所以對他來說「沒有差別」，不會特別選 B。
【改正】A risk-neutral individual is indifferent among the three options.
【單字】expected rate of return：預期報酬率。risk-neutral：風險中立。indifferent：覺得沒有差別。
【小心】「中立」不是選中間的意思。討厭風險的人選 C，喜歡風險的人選 A。`},
    {sec: "是非", no: "5", ch: "市場失靈與資訊", tf: false, q: R`The moral hazard problem occurs when one agent in a transaction knows about a hidden characteristic of a good.`,
     exp: R`【題意】道德風險是交易的一方知道商品隱藏的「特性」。
【理由】隱藏的「特性」是逆選擇，例如二手車賣家知道車子有問題。道德風險是隱藏的「行為」，例如買了保險之後就不小心。
【改正】The adverse selection problem occurs when one agent in a transaction knows about a hidden characteristic of a good.
【單字】moral hazard：道德風險。hidden characteristic：隱藏的特性。agent：參與交易的人。
【小心】特性（characteristic）對逆選擇，行為（action）對道德風險。`},
    {sec: "是非", no: "6", ch: "經濟成長", tf: true, q: R`The Solow growth model predicts that economies with higher savings rates will have higher income per capita in the long run than identical economies with lower savings rates.`,
     exp: R`【題意】梭羅模型預測，其他條件都一樣，儲蓄率比較高的經濟，長期的每人所得比較高。
【理由】穩定狀態是 $sf(k)=\delta k$。儲蓄率 $s$ 高，投資比較多，穩定狀態的每人資本 $k$ 比較高，每人所得就比較高。
【單字】savings rate：儲蓄率。income per capita：每人所得。identical：一樣的。
【小心】比較高的是所得的「水準」。長期的成長率由技術進步決定，和儲蓄率沒有關係。`},
    {sec: "是非", no: "7", ch: "國際貿易與金融", tf: false, q: R`Monetary policy is most effective under fixed exchange regime.`,
     exp: R`【題意】固定匯率制度下，貨幣政策最有效。
【理由】固定匯率時，中央銀行要一直買賣外匯來維持匯率。例如增加貨幣、降低利率，資金會流出，本國貨幣有貶值壓力，中央銀行只好賣外匯、收回本國貨幣，貨幣供給又回到原來的水準，等於沒有效果。
【改正】Monetary policy is most effective under a flexible (floating) exchange rate regime.
【單字】monetary policy：貨幣政策。exchange regime：匯率制度。
【小心】這是資金可以自由進出的情形。固定匯率下，有效的是財政政策。`},
    {sec: "是非", no: "8", ch: "貨幣與金融市場", tf: false, q: R`According to the Taylor principle, an increase in inflation by one percentage point should prompt the central bank to raise the real interest rate by more than one percentage point.`,
     exp: R`【題意】根據泰勒原則，通膨上升 1 個百分點，中央銀行應該讓「實質」利率上升超過 1 個百分點。
【理由】超過 1 個百分點的是「名目」利率。名目利率升得比通膨多，實質利率就會上升，但實質利率只要有上升就好，不用超過 1 個百分點。
【改正】…should prompt the central bank to raise the nominal interest rate by more than one percentage point.
【單字】Taylor principle：泰勒原則。prompt：促使。percentage point：百分點。
【小心】題目只改了 nominal 變 real 一個字，要看仔細。`},
    {sec: "是非", no: "9", ch: "貨幣與金融市場", tf: false, q: R`If the Friedman rule for long-term monetary policy were implemented, the result would be a 2% inflation target.`,
     exp: R`【題意】如果實施傅利曼法則，結果會是 2% 的通膨目標。
【理由】傅利曼法則主張讓「名目利率等於 0」，這樣拿著現金就沒有成本。根據費雪方程式：
$$0=\text{實質利率}+\text{通膨率}$$
實質利率是正的，通膨率就是負的，也就是要有通貨「緊縮」。
【改正】…the result would be deflation at a rate equal to the real interest rate.
【單字】Friedman rule：傅利曼法則。implement：實施。deflation：通貨緊縮。
【小心】2% 的通膨目標，是現在很多中央銀行實際採用的做法。傅利曼另外主張過「貨幣供給每年固定成長一個比例」，那也不是訂通膨目標。`},
    {sec: "是非", no: "10", ch: "國際貿易與金融", tf: false, q: R`A trade surplus will lead to an increase in foreign reserves accumulation.`,
     exp: R`【題意】貿易順差會讓外匯存底增加。
【理由】賺到的外匯可以由民間拿去買外國的資產，不一定進到中央銀行。中央銀行「買進外匯」，外匯存底才會增加。匯率自由浮動、中央銀行不干預時，貿易順差不會改變外匯存底。
【改正】A trade surplus leads to an increase in foreign reserves only if the central bank buys the foreign currency.
【單字】foreign reserves：外匯存底。accumulation：累積。
【小心】在固定匯率、而且沒有民間資金流出的條件下，這句話會成立。題目沒有寫條件，所以判斷為錯，作答時要把條件寫出來。`},
    {sec: "非選", no: "1", ch: "獨占性競爭與寡占", q: R`Figure 1 given below shows the payoffs to two firms for choosing two alternative strategies. The first number listed in each cell is the payoff to the row player, and the second number listed is the payoff to the column player. Find the dominant strategy equilibrium and the Nash equilibrium of this game.

Figure 1: The payoff matrix
|  |  | Firm B | Firm B |
|  |  | Strategy X | Strategy Y |
| Firm A | Strategy X | 2.4, 2.6 | 2.4, 0 |
| Firm A | Strategy Y | 5.2, 3.0 | 4, 0 |`,
     sol: R`優勢策略均衡：A 選 Y、B 選 X，報酬 (5.2, 3.0)
奈許均衡：同一個，而且只有這一個`,
     exp: R`【題意】表格是兩家廠商選策略的報酬，每格第一個數字是 A 的、第二個是 B 的。找出優勢策略均衡和奈許均衡。
【步驟】1. 看 A（比較同一欄的第一個數字）：
B 選 X：A 選 X 得 2.4，選 Y 得 5.2，選 Y。
B 選 Y：A 選 X 得 2.4，選 Y 得 4，選 Y。
不管 B 選什麼，A 都選 Y，所以 Y 是 A 的優勢策略。
2. 看 B（比較同一列的第二個數字）：
A 選 X：B 選 X 得 2.6，選 Y 得 0，選 X。
A 選 Y：B 選 X 得 3.0，選 Y 得 0，選 X。
所以 X 是 B 的優勢策略。
3. 兩家都有優勢策略，優勢策略均衡是「A 選 Y、B 選 X」，報酬是 $(5.2,\ 3.0)$。
4. 這也是奈許均衡：任何一家單獨改變，報酬都會變少。而且只有這一個，因為在其他格子，一定有一家想改選自己的優勢策略。
【單字】dominant strategy：優勢策略。payoff：報酬。row：列。column：欄。
【小心】優勢策略均衡一定是奈許均衡，反過來不一定。`},
    {sec: "非選", no: "2", ch: "獨占性競爭與寡占", q: R`[img:dz-econ-tcus-109-2.jpg 860x234]
Alex puts \$100 on the table. Bob chooses either to take \$51 for himself and \$49 for Clare or pass. If Bob passes, then Alex adds another \$2 and Clare chooses either to take \$52 for herself and \$50 for Bob or pass. If Clare passes, then Alex adds another \$2 and Bob chooses either to take \$53 for himself and \$51 for Clare or pass, and so on. In other words, a player chooses either to take \$2 more for himself/herself or pass, and, every time a player passes, Alex adds another \$2. The game ends if \$200 is on the table or either Bob or Clare chooses not to pass before that. If the amount on the table reached \$200, then Bob and Clare get \$99.99 each (Alex takes two pennies back). Figure 2 below shows the extensive form of this game. Bob's payoff is written first and Clare's second. Determine the equilibrium in this game.`,
     sol: R`每個人輪到時都選擇結束，所以 Bob 第一步就結束
報酬：Bob 51 元、Clare 49 元`,
     exp: R`【題意】Bob 和 Clare 輪流選「拿錢結束」或「讓給對方」。每讓一次，桌上多 2 元。圖上的報酬，前面是 Bob 的，後面是 Clare 的。求均衡。
【步驟】1. 從最後一步往回推（逆向歸納）。
2. 最後輪到 Clare：結束拿 100，讓給對方只有 99.99，所以她會結束，報酬是 $(98,100)$。
3. 前一步輪到 Bob：結束拿 99，讓給 Clare 他只會得到 98，所以他會結束。
4. 再往前每一步都一樣：自己結束，會比讓給對方、對方下一步結束，多拿 1 元，所以每個人輪到時都會結束。
5. 所以 Bob 在第一步就會結束，Bob 拿 51 元，Clare 拿 49 元。
【單字】extensive form：賽局樹。pass：讓給對方。two pennies：兩分錢。
【小心】這叫蜈蚣賽局。均衡的結果 $(51,49)$ 比一直讓到最後的 $(99.99,99.99)$ 差很多，但是最後那 0.01 元的差別，讓合作從後面往前全部瓦解。`},
    {sec: "非選", no: "3", ch: "獨占性競爭與寡占", q: R`[img:dz-econ-tcus-109-3.jpg 860x360]
Consider the game where the trust game is played twice in succession. Your payoff is written first and Bernie's second. Figure 3 shows the payoffs which are the sum of payoff in each round.
(a) How do you and Bernie behave in this trust game?
(b) What would be the solution if the trust game is repeated many times? Say, twenty thousand times?`,
     sol: R`(a) 兩回合你都不信任，報酬 (20, 20)；如果你信任，Bernie 會欺騙
(b) 次數有限而且大家都知道（兩萬次也是），結果一樣沒有信任。次數無限或不知道何時結束，而且 Bernie 夠重視未來，才可能維持信任和合作`,
     exp: R`【題意】信任賽局連續玩兩次，圖上是兩次加起來的報酬，前面是你的，後面是 Bernie 的。(a) 兩個人會怎麼做？(b) 如果重複很多次，例如兩萬次呢？
【步驟】1. (a) 從第二回合往回推。輪到 Bernie 時，欺騙都比合作多：$40>25$、$60>45$、$45>30$，所以他會欺騙。
2. 第二回合你知道他會欺騙，所以不信任比較好：$20>10$、$10>0$、$25>15$。
3. 回到第一回合。Bernie 合作的話，第二回合你還是不信任，他得 25；欺騙的話得 40，所以他會欺騙。
4. 你第一回合信任只得 10，不信任得 20，所以你不信任。
5. 結果是兩回合你都不信任，報酬 $(20,20)$。如果你信任了，Bernie 就會欺騙。
6. (b) 兩萬次雖然很多，但還是有「最後一次」。最後一次 Bernie 一定欺騙，你就不信任；往前推，每一次都一樣，還是沒有信任。
7. 要能合作，次數要是無限的，或是不知道什麼時候結束。這時你可以說「你騙我一次，我就再也不信任你」。從圖上推出一回合的報酬：合作是 $(15,15)$，欺騙是 $(0,30)$，不信任是 $(10,10)$。設折現因子是 $\delta$，Bernie 願意合作的條件是
$$\frac{15}{1-\delta}\ge30+\frac{10\delta}{1-\delta}$$
解出來 $\delta\ge\frac34$，也就是他夠重視未來。
【單字】trust：信任。cheat：欺騙。cooperate：合作。in succession：連續地。
【小心】(b) 要分清楚「有限次而且大家都知道」和「無限次」。作答時兩種都寫，並說明理由。`},
    {sec: "非選", no: "4", ch: "所得決定與政策", q: R`The consumer lives for 3 periods, we can interpret them as childhood, productive age and retirement. The consumer receives income $y$ in the second period, but no income in the first and in the third period. Thus the income vector is $(y_1, y_2, y_3) = (0, y, 0)$. The consumer chooses how much to consume in period 1, 2 and 3, i.e., $(c_1, c_2, c_3)$, and how much to save/borrow in period 1 and 2, i.e., $(s_1, s_2)$. The utility function is

$u(c_1, c_2, c_3) = \log c_1 + \beta \log c_2 + \beta^2 \log c_3$

with $\beta \in (0,1)$ and the gross interest rate on savings is $1 + r$.
(a) Write the maximization problem as one with 3 budget constraints, one for the first period, one for the second period and one for the third period.
(b) Substitute in for savings and write the maximization problem as one with 1 lifetime budget constraint.
(c) Solve for the optimal choice of $c_1, c_2, c_3$ along with $s_1, s_2$.
(d) From now on assume that $\beta(1+r) = 1$. Solve for the optimal choice of $c_1, c_2, c_3$ along with $s_1, s_2$. Discuss briefly what is consumption smoothing. How much consumption smoothing do we see in this case?`,
     sol: R`(a) $\max\ \log c_1+\beta\log c_2+\beta^2\log c_3$，限制：
$c_1+s_1=0$
$c_2+s_2=y+(1+r)s_1$
$c_3=(1+r)s_2$
(b) 目標相同，限制：$c_1+\frac{c_2}{1+r}+\frac{c_3}{(1+r)^2}=\frac y{1+r}$
(c) 令 $D=1+\beta+\beta^2$：
$c_1=\frac y{(1+r)D}$，$c_2=\frac{\beta y}D$，$c_3=\frac{\beta^2(1+r)y}D$
$s_1=-\frac y{(1+r)D}$，$s_2=\frac{\beta^2y}D$
(d) $c_1=c_2=c_3=\frac{\beta y}D$，$s_1=-\frac{\beta y}D$，$s_2=\frac{\beta^2y}D$，三期消費相同，是完全的消費平滑`,
     exp: R`【題意】一個人活三期，只有第二期有所得 $y$。效用是 $\log c_1+\beta\log c_2+\beta^2\log c_3$，利率是 $r$。(a) 用三條預算限制寫出問題。(b) 合成一條一輩子的預算限制。(c) 解出消費和儲蓄。(d) 當 $\beta(1+r)=1$ 時再解一次，並討論消費平滑。
【步驟】1. (a) 第一期沒有所得，只能借錢，所以 $s_1$ 是負的：
$$c_1+s_1=0$$
$$c_2+s_2=y+(1+r)s_1$$
$$c_3=(1+r)s_2$$
2. (b) 把 $s_1$、$s_2$ 消掉，全部換成第一期的現值：
$$c_1+\frac{c_2}{1+r}+\frac{c_3}{(1+r)^2}=\frac y{1+r}$$
3. (c) 相鄰兩期的尤拉方程式：
$$c_2=\beta(1+r)c_1,\quad c_3=\beta(1+r)c_2$$
代進預算，左邊變成 $c_1(1+\beta+\beta^2)$。令 $D=1+\beta+\beta^2$：
$$c_1=\frac y{(1+r)D}$$
$$c_2=\frac{\beta y}D$$
$$c_3=\frac{\beta^2(1+r)y}D$$
4. 儲蓄：$s_1=-c_1$，而 $s_2=\frac{c_3}{1+r}$：
$$s_1=-\frac y{(1+r)D},\quad s_2=\frac{\beta^2y}D$$
5. (d) $\beta(1+r)=1$ 時 $\frac1{1+r}=\beta$，三期的消費都一樣：
$$c_1=c_2=c_3=\frac{\beta y}D$$
$$s_1=-\frac{\beta y}D,\quad s_2=\frac{\beta^2y}D$$
6. 消費平滑的意思是用借錢和存錢，讓每一期的消費差不多，不會跟著所得大起大落。這裡三期消費完全相同，是「完全」的平滑：小時候借錢，工作時還債並存錢，退休時花存款。
【單字】lifetime budget constraint：一輩子的預算限制。substitute in：代入。consumption smoothing：消費平滑。retirement：退休。
【小心】所得在第二期，換成第一期的現值要除以 $1+r$，不要寫成 $y$。`}
  ]
}))(String.raw);
