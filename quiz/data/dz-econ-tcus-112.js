(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-tcus-112", name: "臺綜大 112", rich: true, math: true, needExp: true,
  questions: [
    {sec: "是非", no: "1", ch: "供給與需求", tf: true, q: R`If OPEC+ decided to cut oil production and everything else remains unchanged, the oil price will increase.`,
     exp: R`【題意】OPEC+ 決定減產石油，其他都不變，油價會上漲。
【理由】減產讓供給減少，供給線向左移。需求不變，均衡價格上升、數量減少。
【單字】cut production：減產。everything else remains unchanged：其他條件不變。
【小心】要有「其他不變」才能確定。如果同時全球衰退、需求也減少，油價就不一定漲。`},
    {sec: "是非", no: "2", ch: "彈性", tf: false, q: R`Housing demand is elastic because there are no good substitutes.`,
     exp: R`【題意】住房的需求有彈性，因為沒有好的替代品。
【理由】沒有好的替代品，漲價時也很難改買別的，所以需求是「沒有彈性」的。因為和結果的方向相反。
【改正】Housing demand is inelastic because there are no good substitutes.
【單字】elastic：有彈性的。inelastic：沒有彈性的。substitutes：替代品。
【小心】替代品越多，彈性越大。`},
    {sec: "是非", no: "3", ch: "市場失靈與資訊", tf: false, q: R`If the marginal social benefit of a car exceeds the marginal social cost of a car, production is NOT efficient because we are producing too many cars.`,
     exp: R`【題意】汽車的社會邊際利益大於社會邊際成本，表示生產沒有效率，因為生產太多。
【理由】邊際利益大於邊際成本，表示再多生產一輛，社會得到的比付出的多，所以是生產「太少」。沒有效率這一半是對的，原因寫反了。
【改正】…production is NOT efficient because we are producing too few cars.
【單字】marginal social benefit：社會邊際利益。marginal social cost：社會邊際成本。exceed：超過。
【小心】有效率的條件是社會邊際利益等於社會邊際成本。`},
    {sec: "是非", no: "4", ch: "要素市場", tf: false, q: R`When the labor supply is perfectly inelastic, imposing minimum wages will not result in unemployment.`,
     exp: R`【題意】勞動供給完全無彈性時，訂最低工資不會造成失業。
【理由】失業是「想工作的人數」和「廠商要僱的人數」的差。供給是垂直線，想工作的人數不變。但是工資提高後，廠商要僱的人減少，還是會有失業。
【改正】When the labor supply is perfectly inelastic, imposing a minimum wage above the equilibrium wage will still result in unemployment. （要「勞動需求」完全無彈性，才不會有失業。）
【單字】perfectly inelastic：完全無彈性。impose：實施。minimum wage：最低工資。
【小心】最低工資要高於均衡工資才有作用。`},
    {sec: "是非", no: "5", ch: "彈性", tf: true, q: R`If the elasticities of demand for alcohol, tobacco and gasoline are low and the elasticities of supply are high, then the burden of these taxes falls more heavily on buyers than on sellers.`,
     exp: R`【題意】酒、菸、汽油的需求彈性小、供給彈性大，所以這些稅主要由買方負擔。
【理由】彈性小的一方比較難躲開，負擔比較多。需求彈性小，買方就算漲價還是會買，所以稅大多轉嫁到價格上，由買方付。
【單字】burden of taxes：稅的負擔。elasticity of supply：供給彈性。
【小心】這和法律規定由誰去繳稅沒有關係。`},
    {sec: "是非", no: "6", ch: "消費者行為", tf: false, q: R`Diminishing marginal utility means a downward-sloping total utility curve.`,
     exp: R`【題意】邊際效用遞減的意思是總效用曲線向下。
【理由】邊際效用遞減是「多吃一口增加的滿足越來越少」。只要邊際效用還是正的，總效用就還在增加，只是增加得越來越慢。向下的是「邊際」效用曲線。
【改正】Diminishing marginal utility means a downward-sloping marginal utility curve.
【單字】diminishing marginal utility：邊際效用遞減。total utility：總效用。
【小心】總效用要到邊際效用變成負的時候，才會下降。`},
    {sec: "是非", no: "7", ch: "消費者行為", tf: true, q: R`Indifference Curves never intersect.`,
     exp: R`【題意】無異曲線絕對不會相交。
【理由】每條無異曲線代表不同的滿足程度。如果相交，交點就同時有兩種滿足程度，互相矛盾。
【單字】indifference curve：無異曲線。intersect：相交。
【小心】這是說「同一個人」的無異曲線。兩個不同的人的無異曲線可以相交。`},
    {sec: "是非", no: "8", ch: "成本", tf: true, q: R`Over the range of output for which the average product of labor curve is negatively sloped, the average variable cost curve is positively sloped.`,
     exp: R`【題意】在勞動平均產量下降的那一段，平均變動成本是上升的。
【理由】勞動是唯一的變動投入時，平均變動成本是
$$AVC=\frac{wL}Q=\frac w{Q/L}=\frac w{AP_L}$$
工資 $w$ 固定，平均產量 $AP_L$ 變小，$AVC$ 就變大。
【單字】average product of labor：勞動平均產量。average variable cost：平均變動成本。sloped：有斜率的。
【小心】同樣的道理，$MC=\frac w{MP_L}$，邊際產量下降時，邊際成本上升。`},
    {sec: "是非", no: "9", ch: "完全競爭", tf: false, q: R`A perfectly competitive firm definitely will shut down in the short run if its price is below its average total cost.`,
     exp: R`【題意】完全競爭廠商，價格低於平均總成本，短期就一定會停業。
【理由】短期固定成本已經付了，停業也拿不回來。只要價格比平均「變動」成本高，繼續生產還可以賺回一部分固定成本，虧得比較少。
【改正】A perfectly competitive firm will shut down in the short run if its price is below its average variable cost.
【單字】shut down：停業。definitely：一定。
【小心】短期看平均變動成本，長期才看平均總成本。`},
    {sec: "是非", no: "10", ch: "完全競爭", tf: false, q: R`If a firm is making zero economic profit in the long run, it will definitely quit the market because it is not making any money.`,
     exp: R`【題意】廠商長期的經濟利潤是零，就一定會退出，因為沒有賺錢。
【理由】經濟利潤已經扣掉機會成本。經濟利潤是零，表示賺的錢剛好和做別的事一樣多，會計利潤通常是正的，所以沒有理由要退出。
【改正】A firm making zero economic profit in the long run has no incentive to exit, because its revenue covers all of its opportunity costs.
【單字】economic profit：經濟利潤。quit the market：退出市場。
【小心】經濟利潤是「負的」才會退出。`},
    {sec: "是非", no: "11", ch: "獨占", tf: false, q: R`A profit-maximizing monopoly always produces an output in the inelastic range of its demand curve.`,
     exp: R`【題意】追求最大利潤的獨占廠商，一定在需求線「沒有彈性」的那一段生產。
【理由】沒有彈性的那一段，邊際收入是負的，少賣一點收入反而增加、成本也減少。所以利潤最大時，一定不會在那一段。利潤最大要 $MR=MC>0$，一定在有彈性的那一段。
【改正】A profit-maximizing monopoly always produces an output in the elastic range of its demand curve.
【單字】inelastic range：沒有彈性的範圍。profit-maximizing：利潤最大的。
【小心】邊際成本剛好是零的時候，會在彈性等於 1 的地方。`},
    {sec: "是非", no: "12", ch: "獨占", tf: true, q: R`A monopoly that can perfectly price discriminate creates no deadweight loss.`,
     exp: R`【題意】能完全差別取價的獨占廠商，不會造成無謂損失。
【理由】完全差別取價是每一單位都收買方願意付的最高價格。廠商會一直賣到價格等於邊際成本，數量和完全競爭一樣多，所以沒有無謂損失。
【單字】perfectly price discriminate：完全差別取價。deadweight loss：無謂損失。
【小心】有效率不代表公平：消費者剩餘全部變成廠商的利潤。`},
    {sec: "是非", no: "13", ch: "獨占性競爭與寡占", tf: false, q: R`Firms in monopolistic competition can make an economic profit in the long run.`,
     exp: R`【題意】獨占性競爭的廠商，長期可以有經濟利潤。
【理由】獨占性競爭可以自由進出。有利潤就會有新廠商加入，搶走客人，直到經濟利潤變成零。
【改正】Firms in monopolistic competition make zero economic profit in the long run.
【單字】monopolistic competition：獨占性競爭。in the long run：長期。
【小心】「獨占」有進入障礙，所以長期還可以有利潤。兩個名字很像，不要看錯。`},
    {sec: "是非", no: "14", ch: "獨占性競爭與寡占", tf: false, q: R`In game theory, one game can only yield at most one Nash equilibrium.`,
     exp: R`【題意】賽局最多只會有一個奈許均衡。
【理由】賽局可以有很多個奈許均衡。例如兩個人要約在同一個地方見面，「都去 A」和「都去 B」都是均衡。
【改正】In game theory, one game can yield more than one Nash equilibrium.
【單字】yield：產生。at most：最多。Nash equilibrium：奈許均衡。
【小心】只看純策略時，賽局也可能「沒有」均衡，例如剪刀石頭布。`},
    {sec: "是非", no: "15", ch: "失業與通膨", tf: false, q: R`Unemployment rate always decreases when the total number of unemployed people decreases.`,
     exp: R`【題意】失業的人數減少，失業率就一定下降。
【理由】失業率＝失業人數 ÷ 勞動力。如果勞動力減少的比例更大，失業率反而會上升。例如勞動力 100 人、失業 10 人是 10%；變成勞動力 80 人、失業 9 人，是 11.25%。
【改正】The unemployment rate does not always decrease when the number of unemployed people decreases; it also depends on the size of the labor force.
【單字】unemployment rate：失業率。total number：總數。
【小心】看到 always 就想想分母有沒有變。`},
    {sec: "是非", no: "16", ch: "失業與通膨", tf: false, q: R`CPI is biased upward when firms lower the quality instead of the price of products during a recession.`,
     exp: R`【題意】衰退時廠商不降價，而是降低品質，這會讓 CPI 高估物價上漲。
【理由】價格沒變、品質變差，等於同樣的錢買到比較差的東西，其實是變貴了。CPI 只看到價格沒變，所以「低估」了物價上漲。
【改正】CPI is biased downward when firms lower the quality instead of the price of products during a recession.
【單字】biased upward：偏高。biased downward：偏低。recession：衰退。
【小心】課本常說 CPI 會高估，是因為品質「變好」沒有算進去。這題剛好相反。`},
    {sec: "是非", no: "17", ch: "國民所得", tf: false, q: R`The United States has the largest GDP per person in the world in 2022.`,
     exp: R`【題意】2022 年美國的每人 GDP 是全世界最高。
【理由】美國是「總」GDP 最高。每人 GDP 有好幾個國家比美國高，例如 2022 年盧森堡的每人 GDP 超過 12 萬美元。
【改正】The United States had the largest total (nominal) GDP in the world in 2022, but not the largest GDP per person.
【單字】GDP per person：每人 GDP。
【小心】總量大不代表平均高，要看人口。`},
    {sec: "是非", no: "18", ch: "所得決定與政策", tf: false, q: R`Nominal interest rate is the opportunity cost of investment.`,
     exp: R`【題意】名目利率是投資的機會成本。
【理由】投資的機會成本是「實質」利率。實質利率是扣掉通膨之後，真正放棄的購買力。名目利率高如果只是因為通膨高，投資的成本並沒有增加。
【改正】The real interest rate is the opportunity cost of investment.
【單字】nominal interest rate：名目利率。real interest rate：實質利率。opportunity cost：機會成本。
【小心】通膨是零的時候，兩個利率才會一樣。`},
    {sec: "是非", no: "19", ch: "貨幣與金融市場", tf: true, q: R`Bitcoin should be considered as money if most firms accept it as a medium of exchange even without the approval of the central bank.`,
     exp: R`【題意】如果大部分的廠商都接受比特幣當作交易媒介，就算中央銀行沒有批准，比特幣也應該算是貨幣。
【理由】貨幣看的是「大家願不願意接受它來付款」，不是政府有沒有批准。歷史上貝殼、黃金都當過貨幣，那時也沒有中央銀行。
【單字】medium of exchange：交易媒介。approval：批准。
【小心】貨幣還有計價單位和價值儲存的功能。比特幣的價格變動很大，這兩項比較弱，但最關鍵的是大家普遍接受。`},
    {sec: "是非", no: "20", ch: "貨幣與金融市場", tf: false, q: R`Federal Fund rate is higher than the discount rate because banks can always borrow from the Fed through the discount window.`,
     exp: R`【題意】聯邦資金利率比重貼現率高，因為銀行隨時可以透過貼現窗口跟聯準會借錢。
【理由】銀行隨時可以用重貼現率跟聯準會借，所以不會用更高的利率跟別的銀行借。重貼現率就像上限，聯邦資金利率通常比較「低」。
【改正】The federal funds rate is lower than the discount rate because banks can always borrow from the Fed through the discount window.
【單字】federal funds rate：聯邦資金利率。discount rate：重貼現率。discount window：貼現窗口。
【小心】題目給的原因是對的，結論寫反了。`},
    {sec: "是非", no: "21", ch: "國際貿易與金融", tf: true, q: R`According to interest rate parity, a currency would appreciate immediately after a rate hike by the central bank.`,
     exp: R`【題意】根據利率平價，中央銀行升息後，這個國家的貨幣會馬上升值。
【理由】升息後，存這個國家的錢報酬比較高，大家搶著買它的貨幣，這個貨幣馬上升值。要升到「預期以後會慢慢貶值」，兩國的報酬才會再一樣。
【單字】interest rate parity：利率平價。appreciate：升值。rate hike：升息。
【小心】這是假設對未來匯率的預期不變，而且升息不是大家早就猜到的。`},
    {sec: "是非", no: "22", ch: "景氣與菲力浦曲線", tf: true, q: R`A rise in the oil price shifts the short-run aggregate supply leftward.`,
     exp: R`【題意】油價上漲，會讓短期總合供給線向左移。
【理由】石油是很多生產的投入。油價上漲讓成本增加，同樣的物價下，廠商願意生產的變少，所以短期總合供給線向左移。結果是物價上升、產出減少，叫停滯性通膨。
【單字】short-run aggregate supply：短期總合供給。leftward：向左。
【小心】移動的是整條線，不是沿著線走。`},
    {sec: "是非", no: "23", ch: "所得決定與政策", tf: false, q: R`Consider both the demand-sided and supply-sided effects, the government expenditure multiplier must be larger than the tax multiplier because government expenditure increases GDP directly.`,
     exp: R`【題意】同時考慮需求面和供給面的效果，政府支出乘數一定比租稅乘數大，因為政府支出會直接增加 GDP。
【理由】只看需求面，政府支出乘數比較大，因為減稅有一部分會被存起來。但是減稅還有供給面的效果：稅率低，大家更願意工作和投資，產能增加。加上這個效果，租稅乘數可能比較大，所以不能說「一定」。
【改正】Considering both demand-side and supply-side effects, the government expenditure multiplier may be larger or smaller than the tax multiplier.
【單字】government expenditure multiplier：政府支出乘數。tax multiplier：租稅乘數。
【小心】題目如果只說 demand side，答案就不同。`},
    {sec: "是非", no: "24", ch: "失業與通膨", tf: false, q: R`Core inflation is more important than overall inflation because it focuses on food and energy prices which consumers care the most.`,
     exp: R`【題意】核心通膨比整體通膨重要，因為它專門看消費者最關心的食物和能源價格。
【理由】核心通膨是「排除」食物和能源，因為它們的價格變動太大，會看不出長期趨勢。
【改正】Core inflation excludes food and energy prices because they are volatile, so it shows the underlying trend of inflation better.
【單字】core inflation：核心通膨。overall inflation：整體通膨。
【小心】核心不是「最重要的東西」的意思，而是去掉短期起伏之後的部分。`},
    {sec: "是非", no: "25", ch: "失業與通膨", tf: false, q: R`Many central banks set the target inflation rate at 2 percent instead of zero. This is because economies with high inflation tend to perform better than economies with price stability.`,
     exp: R`【題意】很多中央銀行把通膨目標訂在 2% 而不是 0，因為高通膨的經濟表現比物價穩定的好。
【理由】高通膨會讓經濟變差，所以原因是錯的。訂 2% 是為了留一點空間：避免掉進通貨緊縮；名目利率比較高，衰退時才有空間降息；而且物價指數本來就有一點高估。
【改正】Many central banks set the target at 2 percent instead of zero to keep a buffer against deflation and to leave room for cutting interest rates in a recession.
【單字】target inflation rate：通膨目標。price stability：物價穩定。deflation：通貨緊縮。
【小心】題目的前半句是事實，錯的是後半句的原因。`},
    {no: "2", ch: "獨占", q: R`[img:dz-econ-tcus-112-2.jpg 720x601]
Consider the following demand and cost function for a monopoly firm.
(a) Calculate the price elasticity of demand at Price = 6.
(b) Calculate the monopoly price.
(c) Calculate the economic profit.
(d) Calculate the consumer surplus and producer surplus.
(e) Calculate the deadweight loss.`,
     sol: R`(a) $-1$（大小是 1，單位彈性）
(b) 價格 8（數量 4）
(c) 12（圖上 $Q=4$ 時 ATC 約 5）
(d) 消費者剩餘 8，生產者剩餘 24
(e) 4`,
     exp: R`【步驟】1. 先從圖上讀出式子。需求線從 $(0,12)$ 到 $(12,0)$，邊際成本線從原點到 $(12,12)$：
$$P=12-Q,\quad MC=Q$$
2. (a) 價格 6 時數量是 6。需求線的 $\frac{\Delta Q}{\Delta P}=-1$：
$$-1\times\frac66=-1$$
3. (b) 邊際收入 $MR=12-2Q$。$MR=MC$：
$$12-2Q=Q\ \Rightarrow\ Q=4,\ P=8$$
4. (c) 從圖上看，$Q=4$ 時 ATC 大約是 5：
$$(8-5)\times4=12$$
5. (d) 消費者剩餘是需求線以下、價格 8 以上的三角形：
$$\frac12\times(12-8)\times4=8$$
生產者剩餘是價格 8 以下、MC 以上，數量 0 到 4 的梯形。左邊高 8、右邊高 $8-4=4$：
$$\frac{8+4}2\times4=24$$
6. (e) 有效率的數量是需求線和 MC 的交點，$Q=6$、$P=6$。無謂損失是數量 4 到 6 之間的三角形：
$$\frac12\times(8-4)\times(6-4)=4$$
【小心】利潤要用 ATC 算，不是用 AVC 或 MC。生產者剩餘要用價格和 MC 之間的面積算，不要扣固定成本。`},
    {no: "3", ch: "景氣與菲力浦曲線", q: R`[img:dz-econ-tcus-112-3.jpg 720x648]
Consider the following AD-AS graph where LAS and SAS denote Long-run AS and Short-run AS, respectively.
(a) What are the equilibrium price level and GDP in the short run?
(b) What are the equilibrium price level and GDP in the long run if no exogenous changes apply to the economy.
(c) If the government wants to avoid the recession with a tax cut, what are the equilibrium price level and GDP?
(d) Continuing from part (c), if a tax cut provides further supply-side effects and shifts the LAS by 2. What are the long-run equilibrium price level and GDP?
(e) Instead of fiscal policy, suggest a policy that can bring the economy to the equilibrium in part (c).`,
     sol: R`(a) 物價 5，GDP 10
(b) 物價 4，GDP 12
(c) 物價 6，GDP 12
(d) 物價 5，GDP 14
(e) 擴張性貨幣政策（例如中央銀行買進公債、降低利率）`,
     exp: R`【步驟】1. (a) 短期均衡是 AD 和 SAS 的交點，圖上是 GDP 10、物價 5。
2. (b) 長期的 GDP 是 LAS 的 12。現在的 GDP 比 12 少，有失業，工資會慢慢下降，成本降低，SAS 向右移，沿著 AD 走到和 LAS 的交點，物價是 4。
3. (c) 減稅讓 AD 向右移，SAS 不動。要讓 GDP 到 12，新的均衡在 SAS 和 LAS 的交點，物價是 6。
4. (d) 先求新的 AD。原來的 AD 經過 $(10,5)$ 和 $(12,4)$，斜率是 $-\frac12$。新的 AD 平行，而且經過 $(12,6)$：
$$P=12-\frac12Y$$
LAS 移到 14：
$$P=12-\frac12\times14=5$$
5. (e) 要讓 AD 向右移一樣多，也可以用擴張性的貨幣政策：中央銀行買進公債、降低利率，讓投資和消費增加。
【小心】(b) 和 (c) 的 GDP 都是 12，但物價不同：等經濟自己調整，物價會下降；用政策去刺激，物價會上升。`}
  ]
}))(String.raw);
