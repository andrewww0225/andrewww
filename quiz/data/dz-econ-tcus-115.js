(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-tcus-115", name: "臺綜大 115", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "導論與機會成本", q: R`An economy makes only food and machines, and it always operates on its production possibilities frontier. Output last year was 1,000 units of food together with 47 machines; this year the figures are 1,050 units of food and 52 machines. Every one of the following could account for this rise in output except one. Which one?`,
     opts: [R`Unemployment fell.`, R`The amount of labor available grew.`, R`Technology improved.`, R`All of the events listed are capable of explaining the higher output.`], ans: "A",
     exp: R`【題意】一個經濟只生產食物和機器，而且「永遠在生產可能線上」生產。今年兩樣都比去年多。下列都可以解釋，除了哪一個？
【理由】一直在生產可能線上，表示資源本來就全部用完，沒有閒置的人力。失業減少是從線的「裡面」走到線上，和題目的條件不合，所以不能解釋。
【其他選項】勞動增加、技術進步：都會讓整條生產可能線往外移，兩樣都可以增加，可以解釋。All of the events：失業減少那一項不行。
【單字】operate on：在……上面運作。account for：解釋。
【小心】關鍵是 always operates on its frontier。沒有這句話，失業減少就可以是原因。`},
    {no: "2", ch: "導論與機會成本", q: R`[img:dz-econ-tcus-115-2.jpg 900x466]
Refer to Figure 1. Suppose Hana’s frontier represents 3 hours of labor. Based on this, how much time does Hana need to produce a single pie?`,
     opts: [R`1/4 of an hour`, R`1/3 of an hour`, R`3 hours`, R`4 hours`], ans: "A",
     exp: R`【題意】看圖 1，Hana 的生產可能線代表 3 小時的勞動。她做一個派要多久？
【理由】Hana 的線和橫軸交在 12，表示 3 小時全部做派可以做 12 個：
$$\frac{3}{12}=\frac14$$
所以一個派要 $\frac14$ 小時。
【其他選項】$\frac13$ 小時：不是用 12 個算的。3 小時：這是全部的時間。4 小時：這是一小時可以做 4 個，弄反了。
【單字】frontier：（生產可能線的）界線。tart：水果塔。
【小心】先看清楚橫軸是派、縱軸是水果塔，也不要看成右邊 Mei 的圖。`},
    {no: "3", ch: "導論與機會成本", q: R`[img:dz-econ-tcus-115-3.jpg 900x417]
Refer to Figure 2. Imagine that both Priya and Aiko split their available time evenly between producing bowls and producing cups. What is their combined output?`,
     opts: [R`a total of 2 bowls and 6 cups`, R`a total of 3 bowls and 7 cups`, R`a total of 4 bowls and 8 cups`, R`a total of 6 bowls and 14 cups`], ans: "B",
     exp: R`【題意】看圖 2，Priya 和 Aiko 都把時間平均分給碗和杯子，兩人一共做多少？
【理由】時間分一半，每樣就做到最大產量的一半。
Priya：最多 2 個碗或 8 個杯子，一半是 1 個碗、4 個杯子。
Aiko：最多 4 個碗或 6 個杯子，一半是 2 個碗、3 個杯子。
加起來是 3 個碗、7 個杯子。
【其他選項】6 個碗、14 個杯子：這是全部時間都拿來做同一樣的總和，沒有除以 2。另外兩個：加錯了。
【單字】split evenly：平均分配。combined output：合起來的產量。
【小心】一個人不能同時做到兩樣的最大量，時間要分。`},
    {no: "4", ch: "彈性", q: R`In what way does the idea of elasticity deepen our understanding of demand and supply?`,
     opts: [R`It lets us study supply and demand with greater precision than we could manage without the concept.`, R`It provides a stronger justification for claims such as “a rise in x will cause y to fall” than we would otherwise have.`, R`Without it, we could not tell which direction price tends to move when a surplus or a shortage appears.`, R`Without it, judging how competitive a given market is becomes very difficult.`], ans: "A",
     exp: R`【題意】彈性這個觀念，怎麼幫我們更了解供給和需求？
【理由】供需模型只告訴我們方向，例如價格漲、買的人變少。彈性告訴我們「變多少」，所以分析可以更精確。
【其他選項】讓「x 上升、y 會下降」有更強的理由：這是方向，不用彈性也知道。沒有彈性就不知道短缺或過剩時價格往哪走：這也是方向，供需模型就能判斷。沒有彈性就很難判斷市場競不競爭：競爭程度主要看廠商數量和進出的難易。
【單字】precision：精確。justification：理由。
【小心】方向用供需，大小用彈性。`},
    {no: "5", ch: "彈性", q: R`[img:dz-econ-tcus-115-5.jpg 900x735]
Refer to Figure 3. Take the portion of the demand curve running from B to C to cover prices from \$0 to \$15. When the price moves within the \$7-to-\$9 range, then`,
     opts: [R`the proportional change in quantity demanded is smaller than the proportional change in price.`, R`the proportional change in quantity demanded is larger than that of price.`, R`quantity demanded and price change by the same proportion.`, R`the price elasticity of demand is zero.`], ans: "A",
     exp: R`【題意】看圖 3，需求線從 B 到 C 這一段，價格是 0 到 15 元。價格在 7 到 9 元之間變動時會怎樣？
【理由】B 在直線的中點，彈性等於 1。B 到 C 是中點以下的部分，彈性小於 1，需求量變動的百分比小於價格變動的百分比。7 到 9 元在這一段裡面。
【其他選項】需求量變動比較大：中點以上（A 到 B）才會這樣。兩個一樣：只有在中點 B 附近才會這樣。彈性是 0：直線和橫軸相交的 C 點才是 0。
【單字】proportional change：變動的百分比。
【小心】直線需求線的斜率到處一樣，但彈性不一樣：越上面越有彈性，越下面越沒彈性。`},
    {no: "6", ch: "彈性", q: R`[img:dz-econ-tcus-115-5.jpg 900x735]
Refer to Figure 3. Should the price fall somewhere along the segment between points B and C, total revenue would be expected to`,
     opts: [R`rise.`, R`remain unchanged.`, R`fall.`, R`climb at first and then fall until it reaches its maximum.`], ans: "C",
     exp: R`【題意】看圖 3，價格在 B 到 C 這一段下降時，總收入會怎樣？
【理由】B 到 C 在中點以下，需求沒有彈性。降價時，多賣的數量不夠補回少收的錢，所以總收入減少。
【其他選項】增加：在 A 到 B（有彈性）降價才會這樣。不變：彈性等於 1 時才會這樣。先升後降：從 A 一路降到 C 才會這樣。
【單字】total revenue：總收入。segment：線段。
【小心】沒彈性時，價格和總收入同方向；有彈性時，價格和總收入反方向。`},
    {no: "7", ch: "彈性", q: R`When coffee costs \$10 per pound, Yuki buys 5 pounds of coffee and 10 gallons of milk each month. When the coffee price drops to \$8 per pound, her monthly purchases rise to 6 pounds of coffee and 12 gallons of milk. Yuki's cross-price elasticity of demand between coffee and milk equals`,
     opts: [R`0.82, indicating the two goods are substitutes.`, R`-0.82, indicating the two goods are complements.`, R`1.22, indicating the two goods are substitutes.`, R`-1.22, indicating the two goods are complements.`], ans: "B",
     exp: R`【題意】咖啡每磅 10 元時，Yuki 買 5 磅咖啡和 10 加侖牛奶。咖啡降到 8 元，她買 6 磅咖啡和 12 加侖牛奶。咖啡和牛奶的交叉彈性是多少？
【理由】交叉彈性＝牛奶數量變動的百分比 ÷ 咖啡價格變動的百分比，用中點法：
$$\frac{2/11}{-2/9}=\frac{0.182}{-0.222}\approx-0.82$$
咖啡便宜時，牛奶也買得多，是負的，所以是互補品。
【其他選項】正的兩個：正負號錯了，替代品才是正的。−1.22：這是把分子和分母弄反。
【單字】cross-price elasticity：交叉價格彈性。complements：互補品。substitutes：替代品。
【小心】要用「牛奶的數量」和「咖啡的價格」，不要用咖啡自己的數量。`},
    {no: "8", ch: "成本", q: R`At an output of 100 car washes, Nadia’s Car Wash reports an average variable cost of \$2 and an average fixed cost of \$3. The firm's total cost amounts to`,
     opts: [R`\$100.`, R`\$200.`, R`\$300.`, R`\$500.`], ans: "D",
     exp: R`【題意】洗 100 輛車時，平均變動成本是 2 元，平均固定成本是 3 元。總成本是多少？
【理由】平均總成本是 $2+3=5$ 元，總成本是
$$5\times100=500$$
【其他選項】100：這是產量。200：只算變動成本。300：只算固定成本。
【單字】average variable cost：平均變動成本。average fixed cost：平均固定成本。
【小心】平均成本要乘產量才是總成本。`},
    {no: "9", ch: "成本", q: R`Scenario A
Anita received \$1 million from part of settling an estate. She used the funds to buy a small business located in a town somewhere in Indonesia, and the business operates in a perfectly competitive industry. Had Anita instead placed the \$1 million in a risk-free bond fund, she could have earned \$100,000 per year. She also left her position at Lucky.Com Inc., where her annual salary was \$75,000, in order to devote all of her time to the new business.
Refer to Scenario A. For Anita to reach an economic profit of exactly zero, how large must her accounting profit be?`,
     opts: [R`\$100,000`, R`\$125,000`, R`\$175,000`, R`\$225,000`], ans: "C",
     exp: R`【題意】Anita 拿 100 萬元買了一家小公司。這筆錢放在無風險基金，每年可以賺 100,000 元。她也辭掉年薪 75,000 元的工作。經濟利潤要剛好是 0，會計利潤要多少？
【理由】經濟利潤＝會計利潤－隱藏成本。隱藏成本是放棄的投資收益和薪水：
$$100000+75000=175000$$
經濟利潤是 0，會計利潤就要剛好等於 175,000 元。
【其他選項】100,000：只算放棄的投資收益。125,000 和 225,000：都不是兩個機會成本的總和。
【單字】accounting profit：會計利潤。economic profit：經濟利潤。settle an estate：處理遺產。
【小心】買公司的 100 萬元不是成本，因為公司還在；成本是這筆錢放棄的收益。`},
    {no: "10", ch: "獨占", q: R`Which of the statements below is accurate?`,
     opts: [R`When a monopolist's marginal revenue is above its marginal cost, it can raise profit by lowering the per-unit price and selling additional units.`, R`When a monopolist's marginal revenue exceeds its marginal cost, it can raise profit by charging a higher per-unit price and selling fewer units.`, R`A monopolist producing where price equals the lowest point of average total cost earns positive economic profit.`, R`A monopolist that earns positive economic profit must be operating where MR equals MC.`], ans: "A",
     exp: R`【題意】關於獨占廠商，哪個敘述正確？
【理由】邊際收入大於邊際成本，表示多賣一個會多賺。獨占廠商要多賣就要降價，所以降價、多賣可以增加利潤。
【其他選項】MR 大於 MC 時漲價、少賣：方向相反。價格等於平均總成本的最低點，有正的經濟利潤：價格等於平均成本，利潤是 0。有正的經濟利潤，就一定在 MR 等於 MC：不一定，利潤是正的不代表已經最大。
【單字】accurate：正確的。per-unit price：每單位價格。
【小心】MR = MC 是利潤「最大」的條件，不是利潤「大於 0」的條件。`},
    {no: "11", ch: "獨占", q: R`A monopoly generates a deadweight loss because the monopoly’s`,
     opts: [R`output falls short of the socially optimal level.`, R`price is equal to its marginal revenue.`, R`price coincides with its average revenue.`, R`operation yields positive profits.`], ans: "A",
     exp: R`【題意】獨占為什麼會造成無謂損失？
【理由】獨占廠商為了維持高價，產量比社會最好的數量少。有些人願意付的價格高過成本，卻買不到，這些沒有發生的交易就是無謂損失。
【其他選項】價格等於邊際收入：這是完全競爭，獨占的價格大於邊際收入。價格等於平均收入：對，但所有廠商都是這樣，不是原因。有正的利潤：利潤只是從消費者移到廠商，不是社會的損失。
【單字】deadweight loss：無謂損失。fall short of：少於。`},
    {no: "13", ch: "要素市場", q: R`For a competitive firm aiming to maximize profit, its value-of-marginal-product curve serves as`,
     opts: [R`a curve that is continually rising.`, R`a curve that declines only while marginal product is increasing.`, R`the firm's labor supply curve.`, R`the firm's labor demand curve.`], ans: "D",
     exp: R`【題意】追求利潤最大的競爭廠商，它的邊際產值曲線就是什麼？
【理由】邊際產值是多請一個人增加的收入（價格乘邊際產量）。廠商請人請到「邊際產值＝工資」為止，所以給一個工資，就能從這條線看出要請多少人，它就是勞動需求曲線。
【其他選項】一直上升、只在邊際產量增加時下降：邊際產量遞減，所以這條線是向下的。勞動供給曲線：供給是由勞工決定的。
【單字】value of marginal product：邊際產值。serve as：當作。`},
    {no: "14", ch: "要素市場", q: R`The difference between purchase price and rental price applies to which factor or factors of production?`,
     opts: [R`only land`, R`only capital`, R`only land and capital`, R`land, capital, and labor alike`], ans: "C",
     exp: R`【題意】「購買價格」和「租用價格」的差別，適用在哪些生產要素？
【理由】土地和資本都可以買下來，也可以用租的，所以有兩種價格。勞工不能被買賣，只能付工資請他工作，等於只有租用價格。
【其他選項】只有土地、只有資本：兩個都可以買也可以租。三個都是：勞動不能買。
【單字】purchase price：購買價格。rental price：租用價格。factors of production：生產要素。`},
    {no: "15", ch: "國民所得", q: R`A professional gambler who relies on gambling for most of his income. He relocates from a place where gambling is banned to one where it is legal. Gambling supplied most of his income before the move and continues to do so afterward. His relocation`,
     opts: [R`increases GDP.`, R`lowers GDP.`, R`leaves GDP unchanged, since gambling is never counted in GDP.`, R`leaves GDP unchanged, because his income is counted no matter where he lives.`], ans: "A",
     exp: R`【題意】一個靠賭博賺錢的職業賭徒，從禁止賭博的地方搬到賭博合法的地方。他的收入主要還是賭博。搬家對 GDP 有什麼影響？
【理由】GDP 不算非法的交易。原來賭博是非法的，他的收入沒有算進 GDP；搬到合法的地方後就會算進去，所以 GDP 增加。
【其他選項】減少：方向相反。不變，因為賭博永遠不算：合法的賭博服務會算。不變，因為在哪裡都會算：非法的不算。
【單字】relocate：搬遷。banned：被禁止的。
【小心】他做的事完全一樣，只是統計算不算的差別。`},
    {no: "16", ch: "失業與通膨", q: R`The main idea of the consumer price index is to gauge how much consumer incomes must increase in order to keep constant a household’s`,
     opts: [R`level of real GDP.`, R`consumption-to-GDP ratio.`, R`net-exports-to-GDP ratio.`, R`standard of living.`], ans: "D",
     exp: R`【題意】消費者物價指數主要是想衡量：所得要增加多少，才能讓家庭的什麼維持不變？
【理由】物價上漲，同樣的錢買到的東西變少。CPI 告訴我們，買同樣的一籃東西要多花多少錢，也就是要維持同樣的「生活水準」需要多少錢。
【其他選項】實質 GDP、消費占 GDP 的比例、淨出口占 GDP 的比例：都是整個國家的數字，不是一個家庭的生活。
【單字】gauge：衡量。standard of living：生活水準。
【小心】CPI 沒有考慮大家會改買便宜的替代品，所以常常會高估生活費增加的幅度。`},
    {no: "17", ch: "經濟成長", q: R`Suppose real output has gone up in a country. In which of the following situations can we be certain that its productivity has risen as well?`,
     opts: [R`Total hours worked increased.`, R`Total hours worked stayed the same.`, R`Total hours worked declined.`, R`Both the second and the third cases apply.`], ans: "D",
     exp: R`【題意】一國的實質產出增加。在哪種情況下，可以確定生產力也提高了？
【理由】生產力是每小時的產出：
$$\text{生產力}=\frac{\text{產出}}{\text{工時}}$$
產出增加，工時不變或減少，生產力一定提高。所以第二和第三種情況都對。
【其他選項】工時增加：要看哪一個增加得多，不能確定。只選工時不變或只選工時減少：兩個都對，要選包括兩個的。
【單字】productivity：生產力。total hours worked：總工時。
【小心】題目問「可以確定」，只要有可能不成立就不能選。`},
    {no: "18", ch: "國民所得", q: R`In a closed economy, GDP equals 11,000, consumption equals 7,500, and taxes equal 2,000. At what level of government purchases would national saving be 1,000, and at that level would the government be running a deficit or a surplus?`,
     opts: [R`2,500, with a deficit`, R`2,500, with a surplus`, R`1,000, with a deficit`, R`1,000, with a surplus`], ans: "A",
     exp: R`【題意】封閉經濟，GDP 是 11,000，消費 7,500，稅 2,000。政府支出多少時，國民儲蓄是 1,000？這時政府是赤字還是盈餘？
【理由】1. 國民儲蓄：
$$S=Y-C-G$$
$$1000=11000-7500-G\ \Rightarrow\ G=2500$$
2. 政府收 2,000、花 2,500，少了 500，是赤字。
【其他選項】2,500、盈餘：支出大於稅收，是赤字。1,000 的兩個：把國民儲蓄當成政府支出了。
【單字】closed economy：封閉經濟，沒有進出口。national saving：國民儲蓄。deficit：赤字。surplus：盈餘。
【小心】國民儲蓄是私人儲蓄加政府儲蓄，這題是 $1500+(-500)=1000$。`},
    {no: "19", ch: "貨幣與金融市場", q: R`The supply of loanable funds will shift to the right due to which pair of changes below?`,
     opts: [R`tax reforms that encourage more saving, or a shrinking budget deficit`, R`tax reforms that encourage more saving, or larger investment tax credits`, R`a growing budget deficit, or larger investment tax credits`, R`a growing budget deficit, or tax reforms that discourage saving`], ans: "A",
     exp: R`【題意】哪一組改變會讓可貸資金的供給右移？
【理由】可貸資金的供給來自儲蓄。稅制鼓勵儲蓄，私人儲蓄增加；預算赤字縮小，政府儲蓄增加。兩個都讓供給右移。
【其他選項】有「投資抵減增加」的兩個：這會讓廠商更想借錢，影響的是「需求」。赤字擴大、不鼓勵儲蓄：都會讓供給左移。
【單字】loanable funds：可貸資金。budget deficit：預算赤字。investment tax credits：投資抵減。
【小心】想存錢的是供給，想借錢投資的是需求。`},
    {no: "20", ch: "貨幣與金融市場", q: R`Table 2
Harmony Bank
| Assets | | Liabilities | |
| Reserves | \$2,000 | Deposits | \$20,000 |
| Loans | 18,000 | | |
Refer to Table 2. With the central bank’s reserve requirement set at 9 percent, how much in excess reserves does Harmony Bank currently hold?`,
     opts: [R`\$200`, R`\$250`, R`\$400`, R`\$1,000`], ans: "A",
     exp: R`【題意】看表 2，法定準備率是 9%，Harmony 銀行有多少超額準備？
【理由】1. 法定準備：$20000\times9\%=1800$ 元。
2. 超額準備：$2000-1800=200$ 元。
【其他選項】250、400、1,000：都不是用 9% 算出來的，例如 400 是準備率 8% 的結果。
【單字】reserve requirement：法定準備率。excess reserves：超額準備。
【小心】準備率乘的是存款 20,000，不是放款 18,000。`},
    {no: "21", ch: "貨幣與金融市場", q: R`During the recession of 2008-2009, which action did the Fed take?`,
     opts: [R`It cut the federal funds rate while selling securities and loans.`, R`It cut the federal funds rate while purchasing securities and loans.`, R`It raised the federal funds rate while selling securities and loans.`, R`It raised the federal funds rate while purchasing securities and loans.`], ans: "B",
     exp: R`【題意】2008 到 2009 年的衰退時，聯準會做了什麼？
【理由】衰退時要刺激經濟：降低聯邦資金利率，讓借錢變便宜；並買進證券和貸款，把錢放到市場上。
【其他選項】降息、賣出證券：賣出會把錢收回來，和降息互相矛盾。升息的兩個：升息會讓景氣更差。
【單字】federal funds rate：聯邦資金利率。securities：證券。
【小心】買證券是放錢出去，賣證券是收錢回來。`},
    {no: "22", ch: "所得決定與政策", q: R`Consider the following chain of events:
a rise in the price level ↑ ⇒ money demand ↑ ⇒ equilibrium interest rate ↑ ⇒ quantity of goods and services demanded ↓
This chain helps explain why the`,
     opts: [R`money-supply curve is vertical.`, R`aggregate-demand curve shifts to the left following a monetary injection.`, R`aggregate-demand curve shifts to the right following a monetary injection.`, R`aggregate-demand curve slopes downward.`], ans: "D",
     exp: R`【題意】物價上升，貨幣需求增加，均衡利率上升，商品和服務的需求量減少。這一串變化說明了什麼？
【理由】開頭是物價上升，結尾是需求量減少，兩個方向相反，說明總需求線為什麼是向下的。這叫利率效果。
【其他選項】貨幣供給線是垂直的：那是因為由中央銀行決定。貨幣增加讓總需求線左移或右移：題目是從物價改變開始，沒有增加貨幣，所以是沿著線移動，不是整條移動。
【單字】price level：物價水準。monetary injection：增加貨幣。slope downward：向下傾斜。`},
    {no: "23", ch: "導論與機會成本", q: R`Suppose that Japan and Korea can each switch between producing cheese and producing bread at a constant rate.
Table 3
| | Labor hours to make 1 unit of | | Units produced in 40 hours | |
| | Cheese | Bread | Cheese | Bread |
| Japan | 1 | 4 | 40 | 10 |
| Korea | 4 | 8 | 10 | 5 |
Refer to Table 3. Using the table, one could draw a production possibilities frontier for Japan and a second one for Korea. If bread is placed on the horizontal axis, then`,
     opts: [R`Japan's frontier would have a slope of -4 and Korea's a slope of -2.`, R`Japan's frontier would have a slope of -0.25 and Korea's a slope of -0.5.`, R`Japan's frontier would have a slope of 0.25 and Korea's a slope of 0.5.`, R`Japan's frontier would have a slope of 4 and Korea's a slope of 2.`], ans: "A",
     exp: R`【題意】看表 3，如果麵包放在橫軸，日本和韓國的生產可能線斜率各是多少？
【理由】40 小時裡，日本最多做 40 單位起司或 10 單位麵包，韓國最多做 10 單位起司或 5 單位麵包。麵包在橫軸、起司在縱軸：
日本的斜率：$-\frac{40}{10}=-4$
韓國的斜率：$-\frac{10}5=-2$
【其他選項】−0.25 和 −0.5：這是把起司放在橫軸的結果。正的兩個：生產可能線是向下的，斜率要是負的。
【單字】at a constant rate：以固定的比率。horizontal axis：橫軸。
【小心】斜率的大小就是多做 1 單位麵包要放棄的起司：日本 4，韓國 2。所以韓國做麵包有比較優勢。`},
    {no: "24", ch: "供給與需求", q: R`Suppose that, at the same time, gasoline becomes more expensive, steel becomes cheaper, public transit becomes cheaper and more comfortable, autoworkers accept lower wages, and car insurance becomes pricier. Treat new cars as normal goods. What happens to the equilibrium price of new cars?`,
     opts: [R`It rises.`, R`It falls.`, R`It stays exactly the same.`, R`The direction of the change cannot be determined.`], ans: "B",
     exp: R`【題意】同時發生：汽油變貴、鋼鐵變便宜、大眾運輸更便宜舒適、汽車工人接受較低的工資、車險變貴。新車的均衡價格會怎樣？
【理由】分成需求和供給來看。
需求減少：汽油和車險是車子的互補品，變貴；大眾運輸是替代品，變便宜又舒適。
供給增加：鋼鐵便宜、工資下降，生產成本降低。
需求減少讓價格下降，供給增加也讓價格下降，所以價格一定下降。
【其他選項】上升、不變：兩個影響都讓價格下降。不能確定：不能確定的是「數量」，不是價格。
【單字】public transit：大眾運輸。autoworker：汽車工人。normal goods：正常財。
【小心】原因很多時，先一個一個分到供給或需求，再看方向。`},
    {no: "25", ch: "彈性", q: R`When wheat sells \$3 per bushel, farmers can sell 8 million bushels; at \$2 per bushel, they can move 10 million bushels. Which statement is true? The demand for wheat is`,
     opts: [R`income inelastic, so a higher wheat price would raise wheat farmers' total revenue.`, R`income elastic, so a higher wheat price would raise wheat farmers' total revenue.`, R`price inelastic, so a higher wheat price would raise wheat farmers' total revenue.`, R`price elastic, so a higher wheat price would raise wheat farmers' total revenue.`], ans: "C",
     exp: R`【題意】小麥每蒲式耳 3 元時賣 800 萬蒲式耳，2 元時賣 1,000 萬。哪個敘述正確？
【理由】比較總收入：3 元時是 $3\times800=2400$ 萬元，2 元時是 $2\times1000=2000$ 萬元。價格高的時候總收入比較多，表示需求沒有價格彈性，漲價會讓總收入增加。
【其他選項】所得彈性的兩個：題目只有價格和數量，沒有所得的資料。有價格彈性、漲價收入增加：有彈性時漲價，收入會減少，前後矛盾。
【單字】bushel：蒲式耳，穀物的單位。price inelastic：缺乏價格彈性。
【小心】不用算彈性，比較總收入就能判斷。`},
    {no: "26", ch: "彈性", q: R`Sellers of good Y collected \$100 in total revenue by selling 50 units last month. This month, after raising the price, they collected \$120 from 40 units. Over the same period the price of good X was unchanged, yet unit sales of X climbed from 20 to 40. We can conclude that goods X and Y are`,
     opts: [R`substitutes, with a cross-price elasticity of 0.60.`, R`complements, with a cross-price elasticity of 0.60.`, R`substitutes, with a cross-price elasticity of 1.67.`, R`complements, with a cross-price elasticity of 1.67.`], ans: "C",
     exp: R`【題意】Y 商品上個月賣 50 個，收入 100 元；這個月漲價，賣 40 個，收入 120 元。X 的價格不變，銷量從 20 增加到 40。X 和 Y 是什麼關係？交叉彈性是多少？
【理由】1. Y 的價格：上個月 $100\div50=2$ 元，這個月 $120\div40=3$ 元。
2. 用中點法：X 的數量變動 $\frac{20}{30}$，Y 的價格變動 $\frac1{2.5}$：
$$\frac{20/30}{1/2.5}=\frac{0.667}{0.4}\approx1.67$$
Y 漲價、X 賣得多，是正的，所以是替代品。
【其他選項】0.60：分子和分母弄反。互補品的兩個：交叉彈性是正的，不是互補品。
【單字】total revenue：總收入。cross-price elasticity：交叉價格彈性。
【小心】題目沒有直接給 Y 的價格，要先用收入除以數量算出來。`},
    {no: "27", ch: "彈性", q: R`Which of the following conditions would be consistent with cracking down on illegal drugs leading both to fewer drugs being sold and to lower total spending on illegal drugs by users?`,
     opts: [R`The crackdown shifts the demand curve for illegal drugs to the right.`, R`The price elasticity of demand for illegal drugs equals 1.3.`, R`The price elasticity of supply for illegal drugs equals 0.8.`, R`Because of the crackdown, the price of illegal drugs rises by 20 percent while the quantity sold falls by 16 percent.`], ans: "B",
     exp: R`【題意】取締毒品後，賣出的數量減少，使用者花在毒品上的「總金額」也減少。哪個條件符合？
【理由】取締讓供給減少，價格上升、數量減少。總金額要減少，數量減少的百分比必須比價格上升的百分比大，也就是需求彈性大於 1。1.3 大於 1，符合。
【其他選項】需求線右移：取締影響的是供給，需求右移會讓總金額增加。供給彈性 0.8：總金額變多還是變少，要看需求彈性。價格漲 20%、數量減 16%：數量減得比較少，總金額會增加。
【單字】crack down on：取締。consistent with：符合。
【小心】總支出就是賣方的總收入，漲價時總收入減少，表示需求有彈性。`},
    {no: "28", ch: "供給與需求", q: R`[img:dz-econ-tcus-115-28.jpg 900x747]
Refer to Figure 4. Suppose demand rises so that the equilibrium price climbs to \$22 and the equilibrium quantity grows to 110. For producers already operating in the market, the gain in producer surplus would equal`,
     opts: [R`\$90.`, R`\$210.`, R`\$360.`, R`\$480.`], ans: "D",
     exp: R`【題意】看圖 4，需求增加，均衡價格漲到 22 元，數量增加到 110。對「原本就在市場裡」的生產者，生產者剩餘增加多少？
【理由】原來的均衡是 16 元、80 單位。原本的生產者就是賣前 80 單位的人，每單位多賺 $22-16=6$ 元：
$$80\times6=480$$
【其他選項】90：這是新加入的生產者得到的三角形，$\frac{30\times6}2=90$。210 和 360：不是這塊長方形的面積。
【單字】producer surplus：生產者剩餘。already operating in the market：已經在市場裡的。
【小心】生產者剩餘總共增加 $480+90=570$，題目只問原本就在的，所以不加三角形。`},
    {no: "29", ch: "國際貿易與金融", q: R`[img:dz-econ-tcus-115-29.jpg 900x582]
Refer to Figure 5. Which expression correctly gives Nepal’s consumer surplus once trade takes place?`,
     opts: [R`Consumer surplus with trade $=(1/2)(Q_0)(P_1-P_0)$.`, R`Consumer surplus with trade $=(1/2)(Q_0)(P_3-P_0)$.`, R`Consumer surplus with trade $=(1/2)(Q_1)(P_3-P_1)$.`, R`None of these is correct.`], ans: "C",
     exp: R`【題意】看圖 5，尼泊爾開放起司貿易後，消費者剩餘是多少？
【理由】國際價格 $P_1$ 比國內價格 $P_0$ 高，所以會出口，國內消費者也要付 $P_1$。這時國內買 $Q_1$。消費者剩餘是需求線下面、$P_1$ 上面的三角形：底是 $Q_1$，高是 $P_3-P_1$：
$$\frac12Q_1(P_3-P_1)$$
【其他選項】用 $Q_0$ 和 $P_3-P_0$：這是沒有貿易時的消費者剩餘。用 $Q_0$ 和 $P_1-P_0$：高和底都不對。None：已經有正確的選項。
【單字】world price：國際價格。consumer surplus：消費者剩餘。
【小心】出口國的消費者會變差，因為國內價格也漲到國際價格。$Q_2$ 是國內的產量，不是消費量。`},
    {no: "30", ch: "市場失靈與資訊", q: R`Table 4
There are three families in a small town: the Tan family, the Lim family, and the Wong family. There is currently no streetlights in town, so nights are very dark. The three families are weighing whether to install streetlights along the main road and, if so, how many. The table below lists each family's willingness to pay for each streetlight.
| Number of Streetlights | The Tan Family | The Lim Family | The Wong Family |
| 1 | \$170 | \$240 | \$210 |
| 2 | 130 | 190 | 200 |
| 3 | 80 | 130 | 170 |
| 4 | 20 | 65 | 120 |
| 5 | 0 | 25 | 50 |
| 6 | 0 | 0 | 10 |
Refer to Table 4. Each streetlight costs \$180 to install, and the three families have agreed to share that cost equally. If they vote on how many to install, with each family voting purely according to its own willingness to pay (so as to maximize its own surplus), what is the largest number of streetlights a majority would still approve?`,
     opts: [R`1 streetlight`, R`2 streetlights`, R`3 streetlights`, R`4 streetlights`], ans: "D",
     exp: R`【題意】看表 4，每盞路燈 180 元，三家平分，每家每盞付 60 元。大家照自己的願付價格投票，最多可以通過幾盞？
【理由】每家看「再多一盞」的願付價格有沒有超過 60 元：
Tan 家：第 3 盞 80，第 4 盞 20，最多贊成 3 盞。
Lim 家：第 4 盞 65，第 5 盞 25，最多贊成 4 盞。
Wong 家：第 4 盞 120，第 5 盞 50，最多贊成 4 盞。
第 4 盞有 Lim 和 Wong 兩家贊成，過半數；第 5 盞沒有人贊成。所以最多 4 盞。
【其他選項】1、2、3 盞：都會通過，但不是最多的。
【單字】willingness to pay：願付價格。majority：過半數。
【小心】比較的是每家分攤的 60 元，不是整盞的 180 元。`},
    {no: "31", ch: "獨占", q: R`Scenario B
Assume P = 20 − Q represents the market demand for a good, and that the corresponding marginal revenue is MR = 20 − 2Q.
Refer to Scenario B. If the marginal cost of producing the good is zero, what total consumer surplus would buyers obtain in this market?`,
     opts: [R`10`, R`20`, R`50`, R`100`], ans: "C",
     exp: R`【題意】市場需求是 $P=20-Q$，邊際收入是 $MR=20-2Q$，邊際成本是 0。消費者剩餘是多少？
【理由】題目給了邊際收入，表示這是獨占市場。
1. $MR=MC$：$20-2Q=0$，$Q=10$。
2. 價格：$P=20-10=10$。
3. 消費者剩餘是需求線下面、價格上面的三角形：
$$\frac{10\times(20-10)}2=50$$
【其他選項】100：忘了除以 2，也是廠商的利潤 $10\times10$。10 和 20：這是價格、數量或需求線的截距。
【單字】marginal revenue：邊際收入。obtain：得到。
【小心】如果是完全競爭，價格等於 0，消費者剩餘是 200，選項裡沒有，也可以知道題目是在問獨占。`},
    {no: "32", ch: "獨占", q: R`Table 5
The total demand for high-speed Internet subscriptions in a small urban market is shown in the table below. Each provider faces an annual fixed cost of \$200,000, and the marginal cost of supplying one additional subscription is always \$80.
| Quantity | Price (per year) |
| 0 | \$320 |
| 2,000 | \$280 |
| 4,000 | \$240 |
| 6,000 | \$200 |
| 8,000 | \$160 |
| 10,000 | \$120 |
| 12,000 | \$80 |
| 14,000 | \$40 |
| 16,000 | \$0 |
Refer to Table 5. If a single high-speed Internet provider serves this market and seeks to maximize profit, it will`,
     opts: [R`provide 6,000 subscriptions priced at \$200 each.`, R`provide 8,000 subscriptions priced at \$160 each.`, R`provide 10,000 subscriptions priced at \$120 each.`, R`provide 12,000 subscriptions priced at \$80 each.`], ans: "A",
     exp: R`【題意】看表 5，高速網路每年的固定成本是 200,000 元，每多一個用戶的邊際成本是 80 元。只有一家業者時，利潤最大的數量和價格是多少？
【理由】每個用戶賺「價格減 80」，乘上數量再比較：
4,000 戶：$160\times4000=640000$
6,000 戶：$120\times6000=720000$
8,000 戶：$80\times8000=640000$
10,000 戶：$40\times10000=400000$
6,000 戶、200 元時最多，扣掉固定成本後利潤是 520,000 元。
【其他選項】8,000 戶、10,000 戶：上面算過，比較少。12,000 戶、80 元：價格等於邊際成本，是完全競爭的結果，還要虧固定成本。
【單字】subscription：訂閱（用戶）。maximize profit：讓利潤最大。
【小心】固定成本不影響要生產多少，每個數量都要扣一樣的 200,000 元。`},
    {no: "33", ch: "獨占性競爭與寡占", q: R`Hiro and Kenji compete in a local market, and each must choose among advertising on TV, advertising on radio, or not advertising at all. The profit outcomes are these: if both choose TV, each earns \$4,000; if both choose radio, each earns \$7,000; if neither advertises, each earns \$10,000. When one chooses TV and the other radio, the TV advertiser earns \$6,000 and the radio advertiser \$5,000. When one chooses TV and the other does not advertise, the TV advertiser earns \$11,000 and the other \$2,000. When one chooses radio and the other does not advertise, the radio advertiser earns \$12,000 and the other \$4,000. If both play their dominant strategy, Hiro will`,
     opts: [R`advertise on TV and earn \$4,000.`, R`advertise on radio and earn \$7,000.`, R`advertise on TV and earn \$11,000.`, R`skip advertising and earn \$10,000.`], ans: "B",
     exp: R`【題意】Hiro 和 Kenji 各自選擇電視廣告、廣播廣告或不做廣告。兩人都用優勢策略時，Hiro 會怎樣？
【理由】先把 Hiro 的報酬整理成表（單位：千元）：
| Hiro 的選擇 | Kenji 電視 | Kenji 廣播 | Kenji 不做 |
| 電視 | 4 | 6 | 11 |
| 廣播 | 5 | 7 | 12 |
| 不做 | 2 | 4 | 10 |
不管 Kenji 選什麼，廣播都是最高的，所以廣播是優勢策略。Kenji 也一樣。兩人都選廣播，各賺 7,000 元。
【其他選項】電視的兩個：電視永遠比廣播少 1,000 元。不做、賺 10,000：兩人都不做最好，但每個人都會想改做廣播。
【單字】dominant strategy：優勢策略。advertise：做廣告。
【小心】文字很長時先畫表，一欄一欄比較就不會亂。`},
    {no: "34", ch: "獨占性競爭與寡占", q: R`Mira and Sunita compete in a local market, and each is deciding whether advertising is worthwhile. If both advertise, each earns a profit of \$5,000. If neither advertises, each earns \$10,000. If just one of them advertises, that firm earns \$12,000 while the other earns \$2,000. In this prisoners'-dilemma setting, when the game is played only once, Mira should`,
     opts: [R`advertise, though if the game were repeated many times she would probably not advertise.`, R`advertise, and even with many repetitions she should probably keep advertising.`, R`not advertise, but with many repetitions she would probably switch to advertising.`, R`not advertise, and even with many repetitions she should still not advertise.`], ans: "A",
     exp: R`【題意】Mira 和 Sunita 決定要不要做廣告。都做，各賺 5,000；都不做，各賺 10,000；只有一個做，做的賺 12,000，另一個賺 2,000。只玩一次時，Mira 該怎麼做？
【理由】對方做廣告時，自己做賺 5,000，不做賺 2,000；對方不做時，自己做賺 12,000，不做賺 10,000。不管對方怎樣，做廣告都比較好，所以只玩一次時會做廣告。
重複很多次時，可以用「你做我也做」來處罰對方，兩人就可能合作，都不做廣告，各賺 10,000。
【其他選項】重複多次還是做廣告：重複時有機會合作。不做廣告的兩個：只玩一次時，做廣告是優勢策略。
【單字】prisoners’ dilemma：囚犯困境。repetition：重複。
【小心】囚犯困境的特點是：每個人都選對自己最好的，結果卻不是大家最好的。`},
    {no: "35", ch: "獨占性競爭與寡占", q: R`Table 6
The game of Chicken takes its name from a contest in which drivers prove their nerve by heading straight toward one another. Wei and Jun share an interest in avoiding a collision, yet each also has a private, competing interest in not being the first to swerve, so as to display courage to the onlookers. The payoff table is shown below, with each entry written as (Wei, Jun).
| | | Jun | |
| | | Turn | Drive Straight |
| Wei | Turn | (10, 10) | (5, 20) |
| Wei | Drive Straight | (20, 5) | (0, 0) |
Refer to Table 6. In this game of Chicken, how many Nash equilibria are there?`,
     opts: [R`0`, R`1`, R`2`, R`3`], ans: "C",
     exp: R`【題意】看表 6 的「膽小鬼賽局」，有幾個納許均衡？
【理由】一格一格檢查有沒有人想改變：
（轉彎, 轉彎）：自己改成直走，10 變 20，會想改。
（轉彎, 直走）：Wei 改成直走，5 變 0，不想改；Jun 改成轉彎，20 變 10，不想改。是均衡。
（直走, 轉彎）：和上面對稱，也是均衡。
（直走, 直走）：改成轉彎，0 變 5，會想改。
所以有 2 個。
【其他選項】0 個、1 個：漏掉了。3 個：要把混合策略（兩人都以 $\frac13$ 的機率轉彎）也算進去才是 3 個，基礎的課程只算純策略。
【單字】swerve：轉彎閃開。collision：相撞。Nash equilibrium：納許均衡。
【小心】題目沒有提到機率或混合策略時，就數純策略的均衡。`},
    {no: "36", ch: "要素市場", q: R`Suppose workers migrate into Thailand from Vietnam. Which of the following correctly describes what would happen in Thailand’s labor market?`,
     opts: [R`The equilibrium wage would rise and the quantity of labor would rise; with more workers, an extra worker adds more output.`, R`The equilibrium wage would fall and the quantity of labor would fall; with fewer workers, an extra worker adds less output.`, R`The equilibrium wage would fall while the quantity of labor would rise; with more workers, an extra worker adds less output.`, R`The equilibrium wage would fall while the quantity of labor would rise; with more workers, an extra worker adds more output.`], ans: "C",
     exp: R`【題意】工人從越南移入泰國，泰國的勞動市場會怎樣？
【理由】工人增加，勞動供給線右移，均衡工資下降，就業量增加。人越多，多一個工人增加的產量越少（邊際產量遞減）。
【其他選項】工資上升、數量增加：需求增加時才會這樣。工資和數量都減少：需求減少時才會這樣。工資下降、多一個工人增加更多產量：邊際產量應該遞減。
【單字】migrate：遷移。equilibrium wage：均衡工資。extra：額外的。
【小心】題目分成兩部分：工資和數量看供需，後半句看邊際產量遞減。`},
    {no: "37", ch: "供給與需求", q: R`How would consumer surplus change if the demand for a good rises while its supply stays unchanged?`,
     opts: [R`decreases.`, R`is unchanged.`, R`increases.`, R`may increase, decrease, or stay the same.`], ans: "D",
     exp: R`【題意】需求增加、供給不變時，消費者剩餘會怎麼改變？
【理由】有兩個相反的影響。需求增加，願意付的價格變高、買的人變多，剩餘增加；但均衡價格也上升，原來的消費者要付更多，剩餘減少。哪個比較大，要看需求怎麼移動、供給的斜率，所以增加、減少、不變都有可能。
【其他選項】一定減少、一定不變、一定增加：都只在特定的情況成立。例如供給是垂直線、需求平行右移時，剩餘不變；供給正斜率、需求平行右移時，剩餘會增加。
【單字】consumer surplus：消費者剩餘。
【小心】對照：供給是正斜率時，需求增加，「生產者」剩餘一定增加；需求是負斜率時，供給增加，「消費者」剩餘一定增加。`},
    {no: "38", ch: "市場失靈與資訊", q: R`Table 7
| | Voter Type | | | |
| | Type 1 | Type 2 | Type 3 | Type 4 |
| Percent of electorate | 32 | 20 | 15 | 33 |
| First choice | D | C | A | B |
| Second choice | C | A | D | D |
| Third choice | B | D | B | A |
| Fourth choice | A | B | C | C |
Refer to Table 7. The table lists how four voter types rank four possible outcomes (A, B, C, and D), along with the share of the electorate each type makes up. Imagine a Borda count is held in which every voter ranks the four outcomes, awarding 1 point to last place, 2 to second-to-last, 3 to the second best, and 4 to the best. Which outcome wins?`,
     opts: [R`A`, R`B`, R`C`, R`D`], ans: "D",
     exp: R`【題意】看表 7，四種選民對 A、B、C、D 的排名。用波達計分：第一名 4 分、第二名 3 分、第三名 2 分、最後 1 分。誰會贏？
【理由】分數乘上選民的比例再加起來：
A：$1\times32+3\times20+4\times15+2\times33=218$
B：$2\times32+1\times20+2\times15+4\times33=246$
C：$3\times32+4\times20+1\times15+1\times33=224$
D：$4\times32+2\times20+3\times15+3\times33=312$
D 最高。
【其他選項】B：第一名的票最多（33%），只比第一名的票數會是它贏，但波達計分不是。A 和 C：分數比較低。
【單字】Borda count：波達計分法。electorate：全體選民。
【小心】先看第一種選民（32%）：D 是 4 分、C 是 3 分、B 是 2 分、A 是 1 分，每一欄都要對清楚。`},
    {no: "39", ch: "經濟成長", q: R`Figure 6: The vertical axis measures output per worker, Y/L; the horizontal axis measures capital per worker, K/L.
[img:dz-econ-tcus-115-39.jpg 840x674]
Refer to Figure 6. Pick any point, label it point A, on the curve. If the economy sits at point A in 2031, it is guaranteed to still be at point A in 2032 provided that, between 2031 and 2032,`,
     opts: [R`physical capital stays fixed, the workforce doubles, and human capital, natural resources, and technology all double.`, R`physical capital doubles; human capital, natural resources, and technology all double; and the workforce stays the same.`, R`physical capital doubles, the workforce doubles, and human capital, natural resources, and technology all double.`, R`physical capital doubles, the workforce doubles, while human capital, natural resources, and technology stay constant.`], ans: "D",
     exp: R`【題意】圖 6 的縱軸是每人產出，橫軸是每人資本。2031 年在曲線上的 A 點，什麼情況下 2032 年一定還在 A 點？
【理由】要留在同一點，橫軸不能變，曲線也不能移動。
資本和工人都變 2 倍，每人資本 $\frac KL$ 不變，橫軸的位置不變。
人力資本、自然資源、技術不變，曲線不會移動。
【其他選項】資本不變、工人變 2 倍：每人資本減少，會往左走。資本變 2 倍、工人不變：每人資本增加，會往右走。全部都變 2 倍：技術進步會讓整條曲線往上移。
【單字】output per worker：每人產出。capital per worker：每人資本。workforce：勞動力。
【小心】橫軸的變數改變是沿著線移動，其他因素改變是整條線移動。嚴格說，工人變 2 倍、人力資本的總量不變，每人的人力資本會變少；這題要把「不變」看成每人的量不變。`},
    {no: "40", ch: "失業與通膨", q: R`Some individuals are not counted in the labor force because they have made no serious or recent effort to look for jobs. Yet some of them might actually want a job and are merely too discouraged to search seriously. If these people were instead counted as unemployed rather than out of the labor force, then`,
     opts: [R`both the unemployment rate and the labor-force participation rate would be higher.`, R`the unemployment rate would be higher while the labor-force participation rate would be lower.`, R`the unemployment rate would be lower while the labor-force participation rate would be higher.`, R`both the unemployment rate and the labor-force participation rate would be lower.`], ans: "A",
     exp: R`【題意】有些人想工作，但太灰心，沒有認真找，所以不算在勞動力裡。如果把他們改算成失業，會怎樣？
【理由】失業人數和勞動力都增加一樣多。
失業率＝失業 ÷ 勞動力：分子和分母加一樣的數，比率會上升。例如 $\frac{5}{100}$ 變成 $\frac{10}{105}$。
勞動參與率＝勞動力 ÷ 成年人口：分子增加，也上升。
【其他選項】其他三個：只要有一個寫 lower 就不對，兩個都會上升。
【單字】discouraged：灰心的。labor-force participation rate：勞動參與率。
【小心】所以官方的失業率可能「低估」真正想工作卻沒工作的人。`}
  ]
}))(String.raw);
