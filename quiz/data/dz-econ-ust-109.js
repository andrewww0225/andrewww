(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-ust-109", name: "台聯大 109", rich: true, math: true, needExp: true,
  questions: [
    {sec: "是非", no: "1", ch: "景氣與菲力浦曲線", tf: false, q: R`The AD curve is steeper if the private investment is more sensitive to the interest rate.`,
     exp: R`【題意】民間投資對利率越敏感，AD 線越陡。
【理由】物價下降時，實質貨幣供給增加，利率下降，投資增加，這就是 AD 線向下的原因之一。投資對利率越敏感，利率下降同樣幅度，投資增加得越多，產出增加越多，所以 AD 線越「平」。
【圖怎麼畫】1. 畫兩條通過同一點的 AD 線，一條平、一條陡。
2. 物價下降一樣多，平的那條產出增加比較多，標上「投資敏感」。
【單字】steeper：比較陡的。private investment：民間投資。be sensitive to：對……敏感。
【小心】AD 的縱軸是物價、橫軸是產出，產出反應越大，線就越平。`},
    {sec: "是非", no: "3", ch: "貨幣與金融市場", tf: true, q: R`In the lonable funds model, the equilibrium interest rate rises when people expect their future income to increase.`,
     exp: R`【題意】可貸資金模型中，大家預期將來所得會增加，均衡利率就會上升。
【理由】預期以後會比較有錢，現在就會多消費、少儲蓄，可貸資金的供給減少，供給線向左移，利率上升。
【圖怎麼畫】1. 橫軸是可貸資金，縱軸是實質利率。
2. 供給線（儲蓄）向左移。
3. 均衡利率上升，資金數量減少。
【單字】loanable funds：可貸資金。expect：預期。
【小心】變的是「預期」的所得，現在的所得沒有增加，所以儲蓄是減少，不是增加。
【原卷】題目印的 lonable 應該是 loanable。`},
    {sec: "是非", no: "4", ch: "失業與通膨", tf: false, q: R`Assume that unemployment results from the minimum wage. Other things equal, the unemployment rate rises with the number of discouraged workers.`,
     exp: R`【題意】假設失業是最低工資造成的。其他不變，怯志勞工增加，失業率會上升。
【理由】怯志勞工放棄找工作，離開勞動力，不算失業。想工作的人減少，廠商要僱的人數沒有變，失業人數減少，失業率「下降」。
【圖怎麼畫】1. 畫勞動市場，最低工資高於均衡工資。
2. 勞動供給線向左移。
3. 在最低工資這條線上，供給量減需求量的距離（失業）變短。
【單字】discouraged workers：怯志勞工（喪志勞工）。minimum wage：最低工資。
【小心】失業率下降不一定是好消息，這裡只是有人放棄了。`},
    {sec: "是非", no: "5", ch: "貨幣與金融市場", tf: true, q: R`The value of money rises when the central bank raises the interest rate paid on the banks’ reserves.`,
     exp: R`【題意】中央銀行提高付給銀行準備金的利率，貨幣的價值會上升。
【理由】準備金的利息變高，銀行願意把更多錢留在中央銀行，借出去的錢變少，貨幣乘數變小，貨幣供給減少。錢變少，貨幣價值 $\frac1P$ 就上升，物價下降。
【圖怎麼畫】1. 橫軸是貨幣數量，縱軸是貨幣價值 $\frac1P$。
2. 貨幣供給是垂直線，向左移。
3. 貨幣需求線不動，均衡的 $\frac1P$ 上升。
【單字】value of money：貨幣的價值。reserves：準備金。
【小心】貨幣價值上升就是物價下降，不要想成利率。`},
    {sec: "是非", no: "6", ch: "貨幣與金融市場", tf: false, q: R`Assume that the required reserve ratio is 20%, the ratio of the currency held by the public to the money supply is 1/4, and the amount of currency issued is \$100. The maximum amount of money supply is \$500.`,
     exp: R`【題意】應提準備率 20%，民眾持有的通貨占貨幣供給的 $\frac14$，發行的通貨是 100 元。貨幣供給最多是 500 元。
【理由】1. 設貨幣供給是 $M$。民眾的通貨是 $\frac14M$，存款是 $\frac34M$。
2. 銀行沒有多留準備金時，準備金是 $0.2\times\frac34M=0.15M$。
3. 發行的 100 元不是在民眾手上，就是在銀行當準備金：
$$0.25M+0.15M=100\ \Rightarrow\ M=250$$
所以最多是 250 元，不是 500 元。
【改正】The maximum amount of money supply is \$250.
【單字】required reserve ratio：應提準備率。currency held by the public：民眾持有的通貨。
【小心】500 元是 $100\div0.2$，也就是假設民眾完全不拿現金，把錢全部存進銀行。`},
    {sec: "非選", no: "1", ch: "消費者行為", q: R`Suppose that movies are a normal good, but public transport is inferior. Draw an indifference map with a budget constraint and initial optimal choice. Now let income increase and draw a plausible new optimal choice.`,
     sol: R`預算線平行向外移，新的切點在原來切點的右下方（橫軸是電影、縱軸是大眾運輸）：電影變多、大眾運輸變少`,
     exp: R`【題意】電影是正常財，大眾運輸是劣等財。畫出無異曲線、預算線和原來的最佳選擇，再畫出所得增加後可能的新選擇。
【圖怎麼畫】1. 橫軸是電影，縱軸是大眾運輸。
2. 畫一條預算線，和一條向原點彎的無異曲線相切，切點 $E_0$ 是原來的選擇。
3. 所得增加，價格不變，預算線「平行」向外移。
4. 在新的預算線上，畫一條更高的無異曲線和它相切，切點 $E_1$ 要在 $E_0$ 的「右下方」：電影增加、大眾運輸減少。
【理由】正常財是所得增加會多買，所以電影增加。劣等財是所得增加會少買，所以大眾運輸減少。
【單字】normal good：正常財。inferior：劣等的。indifference map：無異曲線圖。plausible：合理的。
【小心】預算線要平行，因為兩種價格都沒有變。兩條無異曲線不能相交。`},
    {sec: "非選", no: "2", ch: "供給與需求", q: R`The football stadium of the National Central University has 30 seats. The demand for tickets is given by $P = 36 - (1/2)Q$, where $Q$ is the number of ticket-buying fans.
(a) Draw the supply and demand curves to scale in a graph.
(b) Determine the equilibrium admission price, and the amount of revenue generated from ticket sales for each game.
(c) A local alumnus and benefactor offers to install 6 more seats at no cost to the University. Compute the price that would be charged with this new supply and compute the revenue that would accrue at this new equilibrium price. Should the University accept the offer to install the seats?
(d) Redo the previous part of this question, assuming that the initial number of seats is 40, and the University has the option to increase capacity to 46 at no cost to itself. Should the University accept the offer in this case?`,
     sol: R`(a) 供給是 $Q=30$ 的垂直線，需求線從 (0, 36) 到 (72, 0)
(b) 票價 \$21，收入 \$630
(c) 票價 \$18，收入 \$648，應該接受
(d) 40 個：\$16、\$640；46 個：\$13、\$598，不應該接受`,
     exp: R`【題意】球場有 30 個座位，需求是 $P=36-\frac12Q$。(a) 畫供需圖。(b) 均衡票價和收入。(c) 校友要免費加 6 個座位，算新的價格和收入，該不該接受？(d) 如果原本是 40 個、可以加到 46 個呢？
【步驟】1. (a) 供給是 $Q=30$ 的垂直線，因為座位固定。需求線從 $(0,36)$ 到 $(72,0)$。
2. (b) $P=36-15=21$，收入 $21\times30=630$。
3. (c) $Q=36$：$P=36-18=18$，收入 $18\times36=648$，比 630 多，應該接受。
4. (d) $Q=40$：$P=16$，收入 640。$Q=46$：$P=13$，收入 598，比較少，不應該接受。
【想法】收入 $36Q-\frac12Q^2$ 在 $Q=36$ 時最大。還沒到 36，加座位收入會增加；超過 36，加座位收入會減少。
【單字】admission price：票價。revenue：收入。alumnus：校友。benefactor：捐助的人。
【小心】(d) 不接受，是假設大學一定要把 46 個座位全部賣掉。`},
    {sec: "非選", no: "3", ch: "彈性", q: R`Consider the demand curve $P = 100 - 2Q$. The supply curve is given by $P = 30$.
(a) Draw the supply and demand curves to scale, and compute the equilibrium price and quantity in this market.
(b) If the government imposes a tax of \$10 per unit, draw the new equilibrium and compute the new quantity traded and the amount of tax revenue generated.
(c) Is demand elastic or inelastic in this price range?`,
     sol: R`(a) 價格 \$30，數量 35
(b) 買方付 \$40，數量 30，稅收 \$300
(c) 沒有彈性（彈性大小約 0.43 到 0.67）`,
     exp: R`【題意】需求是 $P=100-2Q$，供給是 $P=30$。(a) 畫圖並求均衡。(b) 每單位課 10 元的稅，求新的數量和稅收。(c) 這個價格範圍的需求有沒有彈性？
【步驟】1. (a) 供給是高度 30 的水平線。需求線從 $(0,100)$ 到 $(50,0)$。
$$100-2Q=30\ \Rightarrow\ Q=35,\ P=30$$
2. (b) 供給是水平線，稅全部加到買方的價格，$P=40$：
$$100-2Q=40\ \Rightarrow\ Q=30$$
稅收 $10\times30=300$ 元。
3. (c) $\frac{\Delta Q}{\Delta P}=-\frac12$：
$P=30$ 時，$-\frac12\times\frac{30}{35}\approx-0.43$
$P=40$ 時，$-\frac12\times\frac{40}{30}\approx-0.67$
大小都比 1 小，所以沒有彈性。
【想法】(c) 也可以看支出：價格從 30 漲到 40，支出從 1050 增加到 1200，漲價支出反而增加，就是沒有彈性。
【單字】to scale：按照比例。inelastic：沒有彈性的。tax revenue：稅收。
【小心】供給完全有彈性（水平線）時，稅全部由買方負擔。`},
    {sec: "非選", no: "4", ch: "成本", q: R`Henry is contemplating opening a microbrewery and investing his savings of \$100,000 in it. He will quit his current job as a quality controller at Megaweiser where he is paid an annual salary of \$50,000. He plans on paying himself a salary of \$40,000 at the microbrewery. He also anticipates that his beer sales minus all costs other than his salary will yield him a surplus of \$55,000 per annum. The rate of return on savings is 7%.
(a) Calculate the accounting profits envisaged by Henry.
(b) Calculate the economic profits.
(c) Should Henry open the microbrewery?
(d) If all values except the return on savings remain the same, what rate of return would leave him indifferent between opening the brewery and not?`,
     sol: R`(a) \$15,000
(b) −\$2,000
(c) 不應該開
(d) 5%`,
     exp: R`【題意】Henry 想用存款 100,000 元開小啤酒廠。他要辭掉年薪 50,000 元的工作，在自己的廠裡付自己 40,000 元薪水。扣掉薪水以外的成本，每年剩 55,000 元。存款利率是 7%。(a) 會計利潤？(b) 經濟利潤？(c) 該不該開？(d) 利率多少時，開不開沒有差別？
【步驟】1. (a) 會計利潤扣掉實際付出去的錢，包括付給自己的薪水：
$$55000-40000=15000$$
2. (b) 經濟利潤要扣掉機會成本。放棄的薪水是 50,000 元，放棄的利息是 $100000\times7\%=7000$ 元：
$$55000-50000-7000=-2000$$
3. (c) 經濟利潤是負的，不應該開。
4. (d) 經濟利潤要剛好是 0。設利率是 $r$：
$$55000-50000-100000r=0\ \Rightarrow\ r=5\%$$
【單字】contemplate：考慮。microbrewery：小啤酒廠。accounting profit：會計利潤。economic profit：經濟利潤。indifferent：沒有差別。
【小心】算經濟利潤時，40,000 元是付給自己的，不能再扣一次。要扣的是放棄的 50,000 元。`}
  ]
}))(String.raw);
