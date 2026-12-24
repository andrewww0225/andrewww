(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-tcus-113", name: "臺綜大 113", rich: true, math: true, needExp: true,
  questions: [
    {sec: "是非", no: "1", ch: "導論與機會成本", tf: false, q: R`A president candidate promises to produce more defense goods without any decreases in the production of other goods. This promise can be valid if the country is producing at a point on its production possibilities frontier.`,
     exp: R`【題意】總統候選人說，可以多生產國防用品，又不減少其他東西。如果這個國家在生產可能線「上」生產，這個承諾可以做到。
【理由】在生產可能線上，資源已經全部用完，多生產一種，一定要少生產另一種。在線的「裡面」（有資源閒置）才可能同時增加。
【改正】This promise can be valid only if the country is producing at a point inside its production possibilities frontier.
【單字】defense goods：國防用品。production possibilities frontier：生產可能線。valid：成立。`},
    {sec: "是非", no: "2", ch: "消費者行為", tf: true, q: R`The price of eggs rises. As a result, people have eggs for breakfast on fewer days and eat cereal instead. This behavior is an example of a decrease in the quantity demanded of eggs because of the substitution effect.`,
     exp: R`【題意】蛋的價格上漲，大家少吃蛋、改吃麥片。這是「替代效果讓蛋的需求量減少」的例子。
【理由】蛋變貴，和麥片比起來相對更貴，大家就用麥片代替蛋，這是替代效果。價格改變讓買的數量改變，叫「需求量」改變，用詞也對。
【單字】substitution effect：替代效果。quantity demanded：需求量。
【小心】蛋自己的價格改變，是沿著需求線移動，叫需求量改變，不是需求改變。`},
    {sec: "是非", no: "3", ch: "供給與需求", tf: false, q: R`A decrease in the expected future price of cars decreases the current quantity demanded of cars, that is, there is a movement upward along the demand curve for cars.`,
     exp: R`【題意】預期汽車以後會降價，現在的汽車需求量減少，也就是沿著需求線往上移動。
【理由】預期未來降價，大家想等以後再買，現在同樣價格下買的人變少，這是整條需求線左移。沿著需求線移動，只有在汽車「現在的價格」改變時才會發生。
【改正】A decrease in the expected future price of cars decreases the current demand for cars, that is, the demand curve shifts to the left.
【單字】expected future price：預期的未來價格。movement along the curve：沿著線移動。
【小心】原因是「自己現在的價格」就是沿線移動，其他原因都是整條線移動。`},
    {sec: "是非", no: "4", ch: "彈性", tf: true, q: R`When the price elasticity of demand is infinite, the demand for a good is perfectly elastic.`,
     exp: R`【題意】需求的價格彈性是無限大時，這個需求是完全彈性。
【理由】完全彈性的定義就是彈性無限大：價格只要漲一點點，需求量就變成 0，需求線是水平線。
【單字】infinite：無限大的。perfectly elastic：完全彈性。
【小心】水平線是完全彈性（無限大），垂直線是完全無彈性（0）。`},
    {sec: "是非", no: "5", ch: "彈性", tf: false, q: R`Suppose a consumption tax is imposed on a good. This will increase the price paid by the buyer but leave the price received by the seller unchanged.`,
     exp: R`【題意】對一種商品課消費稅，買方付的價格會增加，賣方收到的價格不變。
【理由】一般情況，稅由兩邊一起負擔：買方付的比原來多，賣方實際收到的比原來少。賣方收到的價格不變，只有在供給完全彈性或需求完全無彈性時才會發生。
【改正】This will increase the price paid by the buyer and decrease the price received by the seller.
【單字】consumption tax：消費稅。impose：課徵。
【小心】題目沒有說彈性，就用一般情況判斷：兩邊各負擔一部分。`},
    {sec: "是非", no: "6", ch: "供給與需求", tf: false, q: R`A sales tax on sellers of a good shifts the supply curve rightward because the tax is like a cost of production.`,
     exp: R`【題意】對賣方課銷售稅，供給線會向右移，因為稅就像生產成本。
【理由】後半句對，稅就像多出來的成本。但成本增加時，同樣價格願意賣的變少，供給線是向「左」移。
【改正】A sales tax on sellers shifts the supply curve leftward because the tax is like a cost of production.
【單字】sales tax：銷售稅。rightward：向右。leftward：向左。
【小心】這種題目常常一半對、一半錯，前後兩段都要檢查。`},
    {sec: "是非", no: "7", ch: "供給與需求", tf: true, q: R`A minimum wage set below the equilibrium wage rate has no effect.`,
     exp: R`【題意】最低工資定在均衡工資「下面」，沒有作用。
【理由】市場工資本來就比最低工資高，沒有人的薪水會受到影響。最低工資要定在均衡「上面」才有作用，會造成失業。
【單字】minimum wage：最低工資。equilibrium wage rate：均衡工資。
【小心】價格下限定在均衡下面沒有作用，價格上限定在均衡上面沒有作用。`},
    {sec: "是非", no: "8", ch: "消費者行為", tf: false, q: R`A consumer will maximize utility when the marginal utility is equal for all goods.`,
     exp: R`【題意】所有商品的邊際效用都相等時，消費者的效用最大。
【理由】要比較的是「每一元」買到的邊際效用，因為商品的價格不同：
$$\frac{MU_x}{P_x}=\frac{MU_y}{P_y}$$
貴的東西，邊際效用要比較大才值得。
【改正】A consumer will maximize utility when the marginal utility per dollar is equal for all goods.
【單字】marginal utility：邊際效用。per dollar：每一元。
【小心】只有在兩種商品的價格一樣時，邊際效用相等才對。`},
    {sec: "是非", no: "9", ch: "消費者行為", tf: false, q: R`For a person who consumes only pizza and burger, the slope of the budget line is called the marginal rate of substitution between perfect substitutes.`,
     exp: R`【題意】一個人只消費披薩和漢堡，預算線的斜率叫做完全替代品之間的邊際替代率。
【理由】預算線的斜率是兩種商品的「相對價格」，由市場決定。邊際替代率是無異曲線的斜率，由個人的喜好決定。
【改正】The slope of the budget line is called the relative price of one good in terms of the other.
【單字】budget line：預算線。marginal rate of substitution：邊際替代率。relative price：相對價格。
【小心】效用最大的那一點，兩個斜率剛好相等，但它們的意思不同。`},
    {sec: "是非", no: "10", ch: "消費者行為", tf: false, q: R`When two goods are perfect complement, their indifference curves are straight lines.`,
     exp: R`【題意】兩種商品是完全互補品時，無異曲線是直線。
【理由】完全互補品要照固定比例一起用（像左腳鞋和右腳鞋），只多一種沒有用，所以無異曲線是 L 型。直線是完全「替代」品。
【改正】When two goods are perfect complements, their indifference curves are L-shaped.
【單字】perfect complement：完全互補品。perfect substitute：完全替代品。indifference curve：無異曲線。`},
    {sec: "是非", no: "11", ch: "成本", tf: false, q: R`If marginal cost is rising, then average variable cost must be rising.`,
     exp: R`【題意】邊際成本上升時，平均變動成本一定也上升。
【理由】平均變動成本會不會上升，要看 MC 是在它的上面還是下面。MC 開始上升時，可能還比 AVC 低，這時 AVC 還在下降。MC 超過 AVC 之後，AVC 才上升。
【改正】If marginal cost is above average variable cost, then average variable cost must be rising.
【單字】marginal cost：邊際成本。average variable cost：平均變動成本。
【小心】像平均分數：這次考得比上次好（邊際上升），但只要還低於平均，平均還是會下降。`},
    {sec: "是非", no: "12", ch: "生產理論", tf: false, q: R`All else equal, if there are diminishing returns to scale, then production will decrease if both capital and labor increase.`,
     exp: R`【題意】其他條件不變，如果規模報酬遞減，資本和勞動都增加時，產量會減少。
【理由】規模報酬遞減是說：所有投入都變成 2 倍時，產量會增加，但增加不到 2 倍。它是增加得比較慢，不是減少。
例如 $Y=K^{0.3}L^{0.3}$，兩種投入都變 2 倍，產量變成 $2^{0.6}\approx1.52$ 倍。
【改正】If both inputs increase by the same proportion, production increases by a smaller proportion.
【單字】all else equal：其他條件不變。returns to scale：規模報酬。
【小心】規模報酬看的是「所有投入一起變」；只增加一種投入時，叫邊際報酬遞減。原卷要求判斷對錯，錯的要寫出正確的敘述。`},
    {sec: "是非", no: "13", ch: "市場失靈與資訊", tf: false, q: R`When a corporation decides to include its own corporate stock as part of the compensation for its employees, it is trying to solve the adverse selection problem.`,
     exp: R`【題意】公司把自己的股票當成員工薪水的一部分，是想解決逆向選擇的問題。
【理由】員工有了股票，公司賺錢自己也賺，就會認真工作。這是解決工作後偷懶的「道德風險」（代理問題）。逆向選擇是交易前隱藏資訊，例如應徵時誇大自己的能力。
【改正】It is trying to solve the moral hazard (principal-agent) problem.
【單字】corporate stock：公司股票。compensation：薪酬。adverse selection：逆向選擇。moral hazard：道德風險。
【小心】交易前隱藏資訊是逆向選擇，交易後改變行為是道德風險。`},
    {sec: "是非", no: "14", ch: "失業與通膨", tf: false, q: R`The core inflation is much more volatile than the overall inflation.`,
     exp: R`【題意】核心通膨的變動比整體通膨大很多。
【理由】核心通膨已經把變動大的食物和能源排除，所以比整體通膨「穩定」。
【改正】The core inflation is much less volatile than the overall inflation.
【單字】core inflation：核心通膨。volatile：變動大的。overall：整體的。`},
    {sec: "是非", no: "15", ch: "國民所得", tf: false, q: R`Real GDP is the production of final goods and services valued at the ratio of current prices to constant prices.`,
     exp: R`【題意】實質 GDP 是用「當期價格除以固定價格」的比率來計算最終商品和服務的產量。
【理由】實質 GDP 是用固定的「基期價格」計算產量，這樣只反映數量的改變。當期價格和固定價格的比率，比較像 GDP 平減指數。
【改正】Real GDP is the production of final goods and services valued at constant (base-year) prices.
【單字】final goods and services：最終商品和服務。current prices：當期價格。constant prices：固定價格。`},
    {sec: "是非", no: "16", ch: "國際貿易與金融", tf: false, q: R`In the foreign exchange market, if the demand for NT dollars permanently decreases, the Taiwan's central bank can maintain the exchange rate at its old equilibrium level indefinitely by buying NT dollars.`,
     exp: R`【題意】外匯市場上，新台幣的需求「永久」減少，台灣央行可以靠買進新台幣，永遠把匯率維持在原來的水準。
【理由】買進新台幣，要用外匯存底（例如美元）去買。外匯存底有限，需求如果永久減少，總有一天會用完，所以不能永遠維持。
【改正】The central bank can maintain the old exchange rate only temporarily, because its foreign reserves are limited.
【單字】permanently：永久地。indefinitely：無限期地。foreign reserves：外匯存底。
【小心】反過來，如果是需求增加，央行要賣出新台幣，新台幣可以自己印，就不會有用完的問題。`},
    {sec: "是非", no: "17", ch: "失業與通膨", tf: true, q: R`The unemployment rate measures the percentage of people in the labor force who can't find a job.`,
     exp: R`【題意】失業率是勞動力裡面找不到工作的人所占的百分比。
【理由】失業率＝失業人數 ÷ 勞動力。失業的人是想工作、正在找，但沒有工作的人，所以這句話是對的。
【單字】labor force：勞動力。measure：衡量。
【小心】分母是勞動力，不是全部的人口。沒有在找工作的人不算在裡面。`},
    {sec: "是非", no: "18", ch: "失業與通膨", tf: true, q: R`Structural unemployment usually lasts longer than frictional unemployment.`,
     exp: R`【題意】結構性失業通常比摩擦性失業持續得久。
【理由】摩擦性失業是換工作的空檔，時間短。結構性失業是技能或地點和職缺不合，要重新學技能或搬家，時間長。
【單字】structural unemployment：結構性失業。frictional unemployment：摩擦性失業。`},
    {sec: "是非", no: "19", ch: "貨幣與金融市場", tf: false, q: R`The opportunity cost of holding money is the inflation rate.`,
     exp: R`【題意】持有貨幣的機會成本是通貨膨脹率。
【理由】把錢放在身上，就少賺了存款或債券的利息，所以機會成本是「名目利率」。名目利率裡已經包含預期通膨。
【改正】The opportunity cost of holding money is the nominal interest rate.
【單字】opportunity cost：機會成本。nominal interest rate：名目利率。
【小心】是名目利率，不是實質利率：現金的實質報酬是負的通膨率，債券是實質利率，兩個相差剛好是名目利率。`},
    {sec: "是非", no: "20", ch: "所得決定與政策", tf: false, q: R`One reason the aggregate expenditure curve slopes upward is because investment increases when real GDP increases.`,
     exp: R`【題意】總支出曲線向上傾斜的原因之一，是實質 GDP 增加時投資會增加。
【理由】基本模型裡，投資是「自發性」的，不隨 GDP 改變。總支出曲線向上，是因為 GDP 增加時，消費會跟著增加。
【改正】One reason the aggregate expenditure curve slopes upward is because consumption expenditure increases when real GDP increases.
【單字】aggregate expenditure：總支出。slope upward：向上傾斜。autonomous：自發性的，不隨所得改變。
【小心】進階一點的模型會讓投資也隨所得增加，那時這句話可以成立。考試沒有特別說明，就用投資固定的基本模型。`},
    {sec: "是非", no: "21", ch: "國際貿易與金融", tf: false, q: R`If the Fed buy bonds in the open market, U.S. net exports will decrease.`,
     exp: R`【題意】聯準會在公開市場買進債券，美國的淨出口會減少。
【理由】買債券，貨幣供給增加，利率下降。資金流出美國，美元貶值，美國貨變便宜、外國貨變貴，淨出口「增加」。
【改正】If the Fed buys bonds in the open market, U.S. net exports will increase.
【單字】open market：公開市場。net exports：淨出口。depreciate：貶值。
【小心】一步一步推：買債券、利率降、貨幣貶值、出口增加。`},
    {sec: "是非", no: "22", ch: "貨幣與金融市場", tf: true, q: R`If there is a shortage of loanable funds, then the quantity of loanable funds demanded is greater than the quantity of loanable funds supplied and the interest rate is below equilibrium.`,
     exp: R`【題意】可貸資金短缺，表示可貸資金的需求量大於供給量，利率低於均衡。
【理由】利率像資金的價格。利率太低，想借錢的人多，想存錢的人少，資金就不夠。短缺會讓利率上升，回到均衡。
【單字】shortage：短缺。loanable funds：可貸資金。equilibrium：均衡。`},
    {sec: "是非", no: "23", ch: "貨幣與金融市場", tf: true, q: R`If $P$ denotes the price of goods and services measured in terms of money, then an increase in the value of money is associated with a decrease in $P$.`,
     exp: R`【題意】$P$ 是用錢表示的物價。貨幣的價值上升，會和 $P$ 下降一起出現。
【理由】一塊錢能買到的東西是 $\frac1P$，這就是貨幣的價值。貨幣的價值上升，表示 $\frac1P$ 變大，也就是 $P$ 變小。
【單字】in terms of money：用錢來表示。be associated with：和……有關。`},
    {sec: "是非", no: "24", ch: "國際貿易與金融", tf: false, q: R`Let the nominal exchange rate be foreign currency per Taiwan dollar. Other things the same, an increase in the foreign price level reduces the real exchange rate. This reduction could be offset by a decrease in the domestic price level.`,
     exp: R`【題意】名目匯率是每 1 元台幣換多少外幣。其他不變，外國物價上升會讓實質匯率下降。這個下降可以用「國內物價下降」來抵銷。
【理由】這樣定義時，實質匯率是
$$\frac{e\times P}{P^*}$$
$P^*$ 是外國物價，放在分母，上升會讓實質匯率下降，前半句對。要抵銷，分子要變大，國內物價 $P$ 必須「上升」。
【改正】This reduction could be offset by an increase in the domestic price level.
【單字】nominal exchange rate：名目匯率。offset：抵銷。domestic price level：國內物價水準。
【小心】先看清楚匯率是怎麼定義的。如果是每 1 外幣換多少台幣，公式要倒過來。`},
    {sec: "是非", no: "25", ch: "供給與需求", tf: true, q: R`A rise in the mortgage rate is likely to cause the demand curve for houses to shift to the left.`,
     exp: R`【題意】房貸利率上升，可能讓房子的需求線向左移。
【理由】房貸利率不是房子的價格，但它會讓買房的總成本增加，所以同樣房價下，買的人變少，整條需求線左移。
【單字】mortgage rate：房貸利率。shift to the left：向左移。`},
    {no: "2", ch: "國際貿易與金融", q: R`[img:dz-econ-tcus-113-2.jpg 900x549]
Figure 1 shows the equilibrium in the foreign exchange market (FX) where U.S. dollars are exchanged for NT dollars.
(a) If the exchange rate is fixed above $e^*$, which currency is overvalued?
(b) If the NT dollar is allowed to float, what will happen at exchange rates above $e^*$?
(c) If Taiwan's central bank would like to keep the exchange rate above $e^*$, what should the central bank do?
(d) Use the supply and demand model to show the central bank FX market intervention mentioned above.
(e) Assume that initially the FX market is in its equilibrium. Suppose that the Taiwan's demand for beef imported from the U.S. increases sharply. Other things being unchanged, how would this affect the value of the NT dollar? Use the graph to explain.`,
     sol: R`(a) 美元被高估（新台幣被低估）
(b) 美元供過於求，匯率下降回到 $e^*$，新台幣升值
(c) 買進美元、賣出新台幣
(d) 央行買美元，美元需求線右移，和原來的供給線在目標匯率相交，成交量增加
(e) 美元需求線右移，匯率上升，新台幣貶值`,
     exp: R`【題意】圖 1 是美元對新台幣的外匯市場，縱軸是匯率（1 美元換多少台幣），橫軸是美元的數量。
(a) 匯率固定在 $e^*$ 上面，哪一種貨幣被高估？
(b) 如果新台幣可以自由浮動，匯率在 $e^*$ 上面時會怎樣？
(c) 央行想讓匯率維持在 $e^*$ 上面，要怎麼做？
(d) 用供需圖說明央行的干預。
(e) 台灣對美國牛肉的進口需求大增，新台幣的價值會怎麼變？
【步驟】1. (a) 匯率比均衡高，表示 1 美元換到太多台幣，美元被高估，台幣被低估。
2. (b) 匯率在 $e^*$ 上面，美元的供給量大於需求量，有多的美元，匯率會跌回 $e^*$。
3. (c)(d) 央行把多出來的美元買走，付出新台幣。圖上是美元需求線右移，和供給線在目標匯率相交，數量變多。
4. (e) 買牛肉要用美元付錢，美元需求線右移，匯率上升，1 美元換到更多台幣，所以新台幣貶值。
【單字】overvalued：高估的。float：浮動。intervention：干預。
【小心】縱軸是「1 美元換多少台幣」，匯率上升是美元升值、新台幣貶值，不要看反。`},
    {no: "3", ch: "獨占性競爭與寡占", q: R`Ron Weasley and Hermione Granger are trying to decide what to do on a Friday night. They are each working in their rooms, and cannot communicate. They have to decide where to meet:
• At the Three Broomsticks to watch the Quidditch Cup (denoted by strategy B).
• At the library to study (denoted by strategy L).
They are each only happy if they are together, but Ron has a preference for the Three Broomsticks while Hermione has a preference for the library. Therefore, their payoffs are zero if they end up in different locations, one if they end up together in their non-preferred location, and 2 if they end up in their preferred location.
(a) Let Ron (denoted by player R) be the row player, and Hermione (denoted by player H) be the column player. Show the payoff matrix represents a simultaneous-move game between Ron and Hermione.
(b) What is the dominant strategy of Ron?
(c) What is a Nash equilibrium?
(d) Find the Nash equilibrium (if any) in this game.
(e) What will be the best strategy for Ron if he can make a decision first?`,
     sol: R`(a) 報酬矩陣（Ron, Hermione）：
| | Hermione：B | Hermione：L |
| Ron：B | (2, 1) | (0, 0) |
| Ron：L | (0, 0) | (1, 2) |
(b) 沒有優勢策略
(c) 每個人的策略都是對別人策略的最好反應，沒有人想單獨改變
(d) (B, B) 和 (L, L)
(e) 選 B，兩人都去三根掃帚`,
     exp: R`【題意】Ron 和 Hermione 不能聯絡，要各自決定去三根掃帚（B）或圖書館（L）。在一起才會開心：在自己喜歡的地方是 2，在不喜歡的地方是 1，沒碰到面是 0。Ron 喜歡 B，Hermione 喜歡 L。
【步驟】1. (a) 先寫報酬矩陣，每格是（Ron, Hermione）：
| | Hermione：B | Hermione：L |
| Ron：B | (2, 1) | (0, 0) |
| Ron：L | (0, 0) | (1, 2) |
2. (b) Hermione 選 B 時，Ron 選 B 比較好（2 大於 0）；Hermione 選 L 時，Ron 選 L 比較好（1 大於 0）。Ron 的選擇要看對方，所以沒有優勢策略。
3. (c) 納許均衡：每個人的策略，都是對別人策略的最好反應，沒有人想單獨改變。
4. (d) 檢查四格：(B, B) 和 (L, L) 沒有人想改，是納許均衡。另外兩格，兩個人都想改。
5. (e) Ron 先選而且 Hermione 看得到，Ron 選 B，Hermione 會跟著選 B，Ron 得到 2；選 L 只得到 1。
【單字】simultaneous-move game：同時行動的賽局。dominant strategy：優勢策略。payoff matrix：報酬矩陣。
【小心】(b) 要回答「沒有」。(d) 還有一個混合策略均衡：Ron 選 B 的機率是 $\frac23$，Hermione 選 B 的機率是 $\frac13$。題目問 if any，可以補上去。`}
  ]
}))(String.raw);
