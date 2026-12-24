(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-ntu-113", name: "台大 113", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "彈性", q: R`Mike always spends 15% of his monthly income on books. What is his income elasticity of demand for books?`,
     opts: [R`0`, R`0.15`, R`1`, R`None of the above`], ans: "C",
     exp: R`【題意】Mike 每個月都固定拿所得的 15% 買書。他對書的所得彈性是多少？
【理由】書的支出永遠是所得的 15%，所以所得增加 10%，買書的錢也增加 10%。書價不變，買的數量就增加 10%。兩個百分比一樣，所得彈性等於 1。
【其他選項】0：買書的量完全不隨所得改變時才是 0。0.15：這是花費占所得的比例，不是彈性。
【單字】income elasticity of demand：需求的所得彈性。
【小心】花費占所得的比例固定不變，所得彈性就是 1，不管比例是多少。`},
    {no: "2", ch: "彈性", q: R`The equilibrium price of bubble tea raised a lot last week, but the equilibrium quantiles remained the same. The following explanations are given by five econ-major students.
Joe: It’s because the supply drops and the demand is unit elasticity.
Rick: It’s because the supply drops and the demand is perfect inelasticity.
Summer: It’s because the demand increases and the supply is perfect inelasticity.
Jerry: It’s because the demand increases and the demand is perfect inelasticity.
Beth: It’s because the demand increases and the supply decreases in the same time.
Whose explanation may be right?`,
     opts: [R`Summer, Jerry, and Beth.`, R`Rick, Summer, and Jerry.`, R`Rick, Summer, and Beth.`, R`Joe, Jerry, and Beth.`], ans: "C",
     exp: R`【題意】珍珠奶茶的均衡價格上漲很多，均衡數量卻沒變。五個學生各說一個原因，誰可能是對的？
【理由】價格漲、數量不變，有三種可能：
Rick：供給減少，而需求完全無彈性（垂直線），數量不會變。
Summer：需求增加，而供給完全無彈性（垂直線），數量不會變。
Beth：需求增加、供給減少同時發生，兩邊對數量的影響剛好抵銷。
【其他選項】Joe 不對：需求是單位彈性時，供給減少會讓數量下降。Jerry 不對：需求是垂直線又向右移，數量一定增加。所以有 Joe 或 Jerry 的組合都不對。
【單字】perfect inelasticity：完全無彈性。unit elasticity：單位彈性。
【原卷】題目印的 quantiles 應該是 quantities（數量）。`},
    {no: "3", ch: "彈性", q: R`The market for product X is perfectly competitive; the slope of the supply curve is positive and the slope of the demand curve is negative. Suppose that at the original equilibrium point, the point elasticity of supply is smaller than that of demand. Which side pays more tax when the government imposes taxes on consumers?`,
     opts: [R`Producers`, R`Consumers`, R`Both sides pay the same amount of taxes.`, R`Unable to judge because of insufficient information.`], ans: "A",
     exp: R`【題意】供給線正斜率、需求線負斜率。原來均衡點的供給彈性比需求彈性小。政府向消費者課稅，哪一邊負擔比較多？
【理由】稅由誰負擔，看誰的彈性小：彈性小的一方比較不能躲開，負擔比較多。這題供給彈性比較小，所以生產者負擔比較多。
【其他選項】Consumers：需求彈性比較小時才會是消費者。Both sides pay the same：兩邊彈性一樣時才會平分。Unable to judge：題目已經給了彈性的大小，可以判斷。
【單字】point elasticity：點彈性。impose taxes on：對……課稅。
【小心】法律規定向誰課稅，不影響最後誰負擔。看到「向消費者課稅」不要直接選消費者。`},
    {no: "4", ch: "消費者行為", q: R`Jason consumes strawberries and cream but only in the fixed ratio of three boxes of strawberries to two cartons of cream. At any other ratio, the excess goods are totally useless to him. The cost of a box of strawberries is \$10 and the cost of a carton of cream is \$10. Walt’s income is \$200.`,
     opts: [R`Jason demands 10 cartons of cream`, R`Jason demands 10 boxes of strawberries.`, R`Jason demands 12 boxes of strawberries.`, R`None of the above`], ans: "C",
     exp: R`【題意】Jason 只照「3 盒草莓配 2 盒鮮奶油」的比例吃，多出來的對他沒有用。兩種都是一盒 10 元，所得 200 元。哪個敘述正確？
【理由】一定要照比例一起消費，這叫完全互補品。把 3 盒草莓加 2 盒鮮奶油看成一組，一組 50 元，200 元可以買 4 組，也就是 12 盒草莓、8 盒鮮奶油。
【其他選項】10 cartons of cream：鮮奶油應該是 8 盒。10 boxes of strawberries：草莓應該是 12 盒。這兩個都是把 200 元平分給兩種商品，沒有照 3 比 2。
【單字】fixed ratio：固定比例。excess：多出來的。perfect complements：完全互補品。
【原卷】題目印的是 Walt’s income，但前面的人是 Jason，應該是印錯了。`},
    {no: "5", ch: "獨占", q: R`A hotel holds a monopoly at a scenic spot and caters to two types of customers: business persons and tourists. An event is scheduled for this month, and the hotel expects 150 guests in total: 50 business persons willing to pay \$200 each for a room, and 100 tourists willing to pay \$400 each for a room. Currently, the hotel has exactly 150 rooms available, with a maintenance cost of \$150 per room. The hotel can accurately distinguish between businesspersons and tourists. Which of the following pricing strategies would be MOST beneficial for this hotel?`,
     opts: [R`It charges each business person \$200, and each tourist \$400.`, R`It charges each business person \$100, and each tourist \$500.`, R`It charges a uniform price of \$200 for all the guests.`, R`It charges a uniform price of \$400 for all the guests.`], ans: "A",
     exp: R`【題意】飯店在景點獨占。有 50 個商務客，每人最多願意付 200 元；100 個觀光客，每人最多願意付 400 元。房間剛好 150 間，每間維護費 150 元。飯店分得出兩種客人。哪種定價最有利？
【理由】對每種客人都收他們願意付的最高價格：
$$50\times200+100\times400=50000$$
兩種價格都高於維護費 150 元，全部租出去最賺。
【其他選項】商務客 100、觀光客 500：500 超過觀光客願意付的 400，觀光客不會來。全部收 200：總收入只有 30,000。全部收 400：商務客不會來，總收入 40,000。
【單字】cater to：服務（某類客人）。distinguish between：分辨。uniform price：統一價格。
【小心】能分辨客人、又能收不同價格，這叫差別取價。價格不能超過願付價格，否則客人不買。`},
    {no: "6", ch: "生產理論", q: R`What can you say about the returns to scale of the Leontief production function of capital $K$ and labor $L$: $Output = \min(2K, L)$?`,
     opts: [R`Constant Return to Scale`, R`Decreasing Return to Scale`, R`Increasing Return to Scale`, R`Cannot determine`], ans: "A",
     exp: R`【題意】生產函數是 $\min(2K,L)$，規模報酬是哪一種？
【理由】所有投入都變成 $t$ 倍：
$$\min(2tK,\ tL)=t\min(2K,\ L)$$
產量也剛好變成 $t$ 倍，所以是固定規模報酬。
【其他選項】Decreasing：產量增加不到 $t$ 倍才是遞減。Increasing：產量增加超過 $t$ 倍才是遞增。Cannot determine：函數已經給了，代進去就能判斷。
【單字】returns to scale：規模報酬。Leontief production function：固定比例的生產函數，投入要照固定比例搭配。
【小心】裡面的係數 2 不影響規模報酬，只決定 $K$ 和 $L$ 的搭配比例。`},
    {no: "7", ch: "成本", q: R`A firm’s long-run total cost curve is $TC(Q) = 800Q^2$. Derive the equation for the corresponding long-run average cost curve, $AC(Q)$. Given the equation of the long-run average cost curve, which of the following statements is true:`,
     opts: [R`The long-run marginal cost curve $MC(Q)$ lies below $AC(Q)$ for all positive quantities $Q$.`, R`The long-run marginal cost curve $MC(Q)$ is the same as the $AC(Q)$ for all positive quantities $Q$.`, R`The long-run marginal cost curve $MC(Q)$ lies above the $AC(Q)$ for all positive quantities $Q$.`, R`The long-run marginal cost curve $MC(Q)$ lies below $AC(Q)$ for some positive quantities $Q$ and above the $AC(Q)$ for some positive quantities $Q$.`], ans: "C",
     exp: R`【題意】長期總成本是 $TC=800Q^2$。先求長期平均成本，再判斷長期邊際成本和它的關係。
【理由】平均成本是總成本除以產量，邊際成本是總成本微分：
$$AC=800Q,\quad MC=1600Q$$
只要 $Q>0$，$1600Q$ 都大於 $800Q$，所以 MC 永遠在 AC 上面。
【其他選項】MC 在 AC 下面：AC 一直下降時才會這樣。MC 和 AC 一樣：AC 是水平線時才會相同。有時在上、有時在下：AC 是 U 型時才會這樣。
【單字】long-run：長期。derive：推導。
【小心】AC 上升時 MC 在上面，AC 下降時 MC 在下面。這題的 AC 是一直上升的直線。`},
    {no: "8", ch: "獨占", q: R`King Steel Corp., the shoe company, is so popular that it has monopoly power. The marginal cost of making extra shoes is quite low, and it doesn’t change much if they produce more shoes. A marketing expert tells the CEO of King Steel Corp. that if it decreased prices by 15%, it would sell so many more shoes that profits would rise. If the expert is correct, at its current output, is MC=MR, is MC >MR, or is MC < MR?`,
     opts: [R`MC=MR`, R`MC >MR`, R`MC <MR`, R`Cannot determine`], ans: "C",
     exp: R`【題意】一家有獨占力的鞋公司，邊際成本很低而且幾乎不變。專家說降價 15% 可以多賣很多鞋，利潤會增加。如果專家說得對，現在的產量是 MC 等於、大於還是小於 MR？
【理由】降價、多賣，利潤會增加，表示多賣一雙帶來的收入大於多做一雙的成本，也就是 $MR>MC$，等於說 $MC<MR$。
【其他選項】MC = MR：這時利潤已經最大，再改產量不會增加。MC > MR：這時應該減產，不是增產。Cannot determine：專家的話已經足夠判斷。
【單字】monopoly power：獨占力。marginal cost：邊際成本。
【小心】$MR>MC$ 就增產，$MR<MC$ 就減產，$MR=MC$ 時利潤最大。`},
    {no: "9", ch: "完全競爭", q: R`A perfectly competitive industry consists of two types of firms: 100 firms of type A and 30 firms of type B. Each type A firm has a short-run supply curve $SA(P) = 2P$. Each type B firm has a short-run supply curve $SB(P) = 10P$. The market demand curve is $D(P) = 5000 - 500P$. What is the short-run equilibrium price in this market?`,
     opts: [R`$P = 4$`, R`$P = 5$`, R`$P = 10$`, R`$P = 12$`], ans: "B",
     exp: R`【題意】完全競爭市場有 100 家甲型廠商和 30 家乙型廠商，每家的短期供給分別是 $2P$ 和 $10P$，市場需求是 $5000-500P$。短期均衡價格是多少？
【理由】把所有廠商的供給量加起來：
$$100\times2P+30\times10P=500P$$
供給等於需求：
$$500P=5000-500P\ \Rightarrow\ P=5$$
【其他選項】把 4、10、12 代進去，供給量和需求量都不相等。例如 $P=4$ 時供給 2000、需求 3000。
【單字】short-run supply curve：短期供給曲線。
【小心】市場供給是同一個價格下，把每家的「數量」加起來，還要乘上家數。`},
    {no: "10", ch: "供給與需求", q: R`Suppose that the domestic demand for television sets is described by $Q = 40{,}000 - 180P$ and that the supply is given by $Q = 20P$. Televisions can currently be freely imported at the world price of \$160. Suppose the government bans the import of television sets. How much would domestic producer surplus increase?`,
     opts: [R`144,000`, R`72,000`, R`36,000`, R`96,000`], ans: "A",
     exp: R`【題意】電視的國內需求是 $Q=40000-180P$，供給是 $Q=20P$，現在可以用國際價格 160 元自由進口。政府禁止進口後，國內的生產者剩餘增加多少？
【理由】1. 進口時價格是 160，國內生產 $20\times160=3200$ 台。
2. 禁止進口後，國內供需相等：
$$40000-180P=20P\ \Rightarrow\ P=200$$
產量 $20\times200=4000$ 台。
3. 生產者剩餘增加的部分是兩個價格之間、供給線左邊的梯形：
$$\frac{(3200+4000)\times40}2=144000$$
【其他選項】72,000 是只算一半。36,000 和 96,000 都對不上這個梯形面積。
【單字】producer surplus：生產者剩餘。ban：禁止。
【小心】梯形的上底和下底是兩個價格下的「國內產量」，不是需求量。`},
    {no: "11", ch: "供給與需求", q: R`[b]第 10 題：[/b]Suppose that the domestic demand for television sets is described by $Q = 40{,}000 - 180P$ and that the supply is given by $Q = 20P$. Televisions can currently be freely imported at the world price of \$160. Suppose the government bans the import of television sets. How much would domestic producer surplus increase?
[b]第 11 題：[/b]Continue from question 10. How much would deadweight loss change?`,
     opts: [R`80,000`, R`12,000`, R`21,000`, R`160,000`], ans: "D",
     exp: R`【題意】承第 10 題，禁止進口後，無謂損失改變多少？
【理由】1. 自由進口、價格 160 時，需求量 $40000-180\times160=11200$，國內產量 3200，進口 8000 台。
2. 禁止進口後價格 200，數量都是 4000，沒有進口。
3. 無謂損失是供給線和需求線之間、國際價格上面的三角形：底是原來的進口量 8000，高是價格差 40：
$$\frac{8000\times40}2=160000$$
【其他選項】80,000 只有一半。12,000 和 21,000 都對不上這個三角形。
【單字】deadweight loss：無謂損失，也就是整個社會少掉的好處。
【小心】可以驗算：消費者剩餘減少 $\frac{(11200+4000)\times40}2=304000$，生產者剩餘增加 144,000，兩個相減就是 160,000。`},
    {no: "12", ch: "市場失靈與資訊", q: R`Mark works as a business development officer for a leading electronics company. His main task is to meet potential clients at their offices and set up business deals with them. Mark earns a fixed salary every month irrespective of the number of clients approached and deals made. As his boss does not cross-check the number of clients he meets in a day, Mark often does not meet all the clients that he is supposed to. His behavior is an example of`,
     opts: [R`Moral hazard`, R`Adverse selection`, R`A positive externality`, R`A pecuniary externality`], ans: "A",
     exp: R`【題意】Mark 是業務，薪水固定，跟拜訪幾個客戶、談成幾筆都沒關係。老闆不會去查，所以他常常沒有拜訪完該拜訪的客戶。這是什麼現象？
【理由】簽約之後，一方的行為對方看不到，於是偷懶或不小心，這叫道德風險。Mark 是在「工作之後」偷懶，老闆看不到。
【其他選項】Adverse selection（逆向選擇）：在交易「之前」，一方隱藏自己的資訊，例如賣二手車的人知道車有問題。positive externality：對沒有參與的人帶來好處。pecuniary externality：透過市場價格影響到別人。
【單字】irrespective of：不管。cross-check：查證。moral hazard：道德風險。
【小心】交易前隱藏「特質」是逆向選擇，交易後隱藏「行為」是道德風險。`},
    {no: "13", ch: "經濟成長", q: R`Improvements in a country’s standard of living are brought about in the long run by`,
     opts: [R`technological progress.`, R`growth in the population.`, R`constructing more machines and buildings.`, R`immigration (monetary) policy.`], ans: "A",
     exp: R`【題意】長期來說，一國的生活水準進步是靠什麼？
【理由】生活水準看每個人的產量。資本一直增加會遇到報酬遞減，只有技術進步可以讓每人產量長期一直增加。
【其他選項】人口成長：總產量會增加，但每人產量不一定增加。多蓋機器和廠房：會遇到報酬遞減，效果越來越小。移民（貨幣）政策：不是長期每人產量增加的來源。
【單字】standard of living：生活水準。brought about by：由……造成。
【小心】題目問的是「長期」。資本累積短期有效，長期要靠技術進步。`},
    {no: "14", ch: "景氣與菲力浦曲線", q: R`Which of the following is not a correct characterization of the business cycle?`,
     opts: [R`Investment is procyclical.`, R`Consumption is procyclical.`, R`Investment is highly variable.`, R`Consumption is highly variable.`], ans: "D",
     exp: R`【題意】下列關於景氣循環的描述，哪一個「不」正確？
【理由】人們會用儲蓄或借錢，讓每年的消費差不多，所以消費的波動比 GDP 小。「消費波動很大」是錯的。
【其他選項】投資順景氣、消費順景氣：景氣好時兩個都增加，正確。投資波動很大：企業會大幅增加或延後投資，投資是 GDP 裡波動最大的部分，正確。
【單字】procyclical：順景氣循環，和景氣同方向。variable：變動大的。
【小心】題目問 not correct，要選錯的那一個。`},
    {no: "15", ch: "國民所得", q: R`Which of the following topics is NOT a primary concern of macroeconomists?`,
     opts: [R`fluctuations in the level of economic activity`, R`differences in standards of living across countries`, R`Why does the steel industry want tariffs?`, R`unemployment`], ans: "C",
     exp: R`【題意】下列哪一個「不是」總體經濟學家主要關心的？
【理由】鋼鐵業為什麼要關稅，是單一產業的問題，屬於個體經濟學。
【其他選項】經濟活動的波動、各國生活水準的差異、失業：都是整個經濟的問題，屬於總體經濟學。
【單字】primary concern：主要關心的事。tariff：關稅。
【小心】看單一市場、廠商或消費者是個體；看整個國家是總體。`},
    {no: "16", ch: "失業與通膨", q: R`In the long run, inflation is caused by`,
     opts: [R`aggressive labor unions.`, R`greedy monopolists.`, R`growth in the money supply.`, R`global warming.`], ans: "C",
     exp: R`【題意】長期的通貨膨脹是什麼造成的？
【理由】貨幣數量學說：長期產量由資源和技術決定，貨幣供給增加得比產量快，多出來的錢就反映在物價上。
【其他選項】工會要求加薪、獨占者貪心：可能讓物價漲一次，但不會讓物價一直漲。全球暖化：和物價持續上漲沒有直接關係。
【單字】labor unions：工會。money supply：貨幣供給。
【小心】通膨是物價「持續」上漲。一次性的漲價不算長期通膨的原因。`},
    {no: "17", ch: "失業與通膨", q: R`Suppose the BLS conducted a monthly survey of 1,000 individuals and found that 100 are unemployed, and 500 are not in the labor force. Which of the following statement is false?`,
     opts: [R`The labor force consists of 500 people.`, R`The unemployment rate is 10 percent`, R`Discouraged workers are included in the category of not in the labor force.`, R`The employment rate is 80 percent.`], ans: "B",
     exp: R`【題意】調查 1,000 人，100 人失業，500 人不在勞動力裡。哪個敘述是「錯」的？
【理由】勞動力是 $1000-500=500$ 人，失業率要除以勞動力：
$$\frac{100}{500}=20\%$$
所以「失業率 10%」是錯的。
【其他選項】勞動力 500 人：正確。喪志勞工算在非勞動力裡：正確，因為他們沒有在找工作。就業率 80%：就業者 400 人，除以勞動力 500 人是 80%，正確。（美國 BLS 另外有一個「就業人口比率」，除以全部的人，是 40%。題目寫的是就業率，而且 10% 明顯是錯的，所以選 10%。）
【單字】labor force：勞動力。discouraged workers：喪志勞工，想工作但已經放棄找的人。
【小心】失業率的分母是勞動力，不是全部的人。10% 就是用 1,000 人當分母的錯誤算法。`},
    {no: "18", ch: "景氣與菲力浦曲線", q: R`Real investment tends to be`,
     opts: [R`procyclical and less variable than real GDP.`, R`procyclical and more variable than real GDP.`, R`countercyclical and less variable than real GDP.`, R`countercyclical and more variable than real GDP.`], ans: "B",
     exp: R`【題意】實質投資通常有什麼特性？
【理由】景氣好時企業多投資，景氣差時就停下來，所以投資順景氣。而且企業可以把投資延後，變動的幅度比實質 GDP 大很多。
【其他選項】less variable 錯在波動比較小，那是消費的特性。countercyclical 是逆景氣，景氣好時反而減少，例如失業率。
【單字】procyclical：順景氣循環。countercyclical：逆景氣循環。variable：波動大的。`},
    {no: "19", ch: "國民所得", q: R`GDP and GNP may differ`,
     opts: [R`because some income generated by domestic production may be received as income by foreign residents.`, R`because some intermediate good inputs are imported.`, R`because some workers are illegal aliens.`, R`whenever tariff rates become excessively high.`], ans: "A",
     exp: R`【題意】GDP 和 GNP 為什麼可能不一樣？
【理由】GDP 算「國境內」生產的，GNP 算「本國人」賺到的。國內生產所得如果付給外國人，會算在 GDP，但不算在 GNP。
【其他選項】中間財進口：GDP 和 GNP 都只算附加價值，不是差別的原因。非法移工：是統計漏掉的問題，不是定義的差別。關稅太高：和兩者的定義無關。
【單字】domestic production：國內生產。foreign residents：外國居民。intermediate good：中間財。
【小心】GDP 看地點，GNP 看國籍：$GNP=GDP+$ 本國人在國外賺的 $-$ 外國人在國內賺的。`},
    {no: "20", ch: "國民所得", q: R`Additions to inventory are`,
     opts: [R`not counted as an expenditure in GDP accounting.`, R`counted as an intermediate input.`, R`counted as a component of investment spending.`, R`subtracted from sales revenue in calculating profit income.`], ans: "C",
     exp: R`【題意】存貨增加，在 GDP 裡怎麼算？
【理由】今年生產、還沒賣掉的東西，也是今年的產出。GDP 把它當成廠商自己買下來，算在投資裡，叫存貨投資。
【其他選項】不算進 GDP：這樣今年的產出就會少算。算中間投入：中間投入是拿去做別的東西用掉的。從銷售收入扣掉：這是公司會計的做法，不是 GDP 的算法。
【單字】inventory：存貨。expenditure：支出。
【小心】明年賣掉這些存貨時，消費增加、存貨減少，兩個抵銷，不會重複計算。`},
    {no: "21", ch: "所得決定與政策", q: R`All of the following are examples of contractionary fiscal policy except`,
     opts: [R`a reduction in government expenditures`, R`a reduction in transfer payments`, R`an increase in the discount rate`, R`an increase in tax rate`], ans: "C",
     exp: R`【題意】下列都是緊縮性財政政策，除了哪一個？
【理由】財政政策是政府支出和稅。提高重貼現率是中央銀行做的，屬於貨幣政策。
【其他選項】減少政府支出、減少移轉支付、提高稅率：都是政府讓總需求減少的做法，屬於緊縮性財政政策。
【單字】contractionary：緊縮性的。fiscal policy：財政政策。discount rate：重貼現率，銀行向中央銀行借錢的利率。transfer payments：移轉支付，例如補助金。
【小心】題目有 except，要選不屬於的那一個。`},
    {no: "22", ch: "所得決定與政策", q: R`The Laffer curve describes the relationship between`,
     opts: [R`inflation and tax rate.`, R`tax revenue and tax rate.`, R`government expenses and output.`, R`tax rate and government expenses.`], ans: "B",
     exp: R`【題意】拉弗曲線說的是哪兩個東西的關係？
【理由】拉弗曲線畫的是稅率和稅收：稅率從 0 開始提高，稅收會增加；提高到太高時，大家不想工作或逃稅，稅收反而減少。所以是先升後降的倒 U 型。
【其他選項】通膨和稅率、政府支出和產出、稅率和政府支出：都不是拉弗曲線的內容。
【單字】tax revenue：稅收。tax rate：稅率。`},
    {no: "23", ch: "所得決定與政策", q: R`According to the Lucas critique, changes in economic policy are likely to have important effects on`,
     opts: [R`the available amounts of natural resources.`, R`the behavior of consumers and firms.`, R`the preferences of consumers.`, R`none of the above.`], ans: "B",
     exp: R`【題意】根據盧卡斯批判，經濟政策改變時，對什麼會有重要的影響？
【理由】盧卡斯批判說：政策改變時，人們的預期會改變，行為也會跟著改變。所以不能用過去的數據直接預測新政策的效果。
【其他選項】天然資源的數量：不會因為政策的預期而改變。消費者的偏好：盧卡斯認為偏好不變，變的是行為。none of the above：已經有正確的選項。
【單字】critique：批判。consumers and firms：消費者和廠商。
【小心】preferences（偏好）和 behavior（行為）不一樣。偏好是喜歡什麼，行為是實際怎麼做。`},
    {no: "24", ch: "貨幣與金融市場", q: R`The following are all bank assets except`,
     opts: [R`loan outstanding`, R`reserves`, R`certificates of deposit`, R`government bonds.`], ans: "C",
     exp: R`【題意】下列都是銀行的資產，除了哪一個？
【理由】定期存單是客戶存在銀行的錢，銀行以後要還，所以是銀行的負債。
【其他選項】放款：銀行可以收回來的錢，是資產。準備金：銀行手上和放在中央銀行的錢，是資產。政府債券：銀行買的債券，是資產。
【單字】loan outstanding：還沒收回的放款。reserves：準備金。certificates of deposit：定期存單。
【小心】同一筆存款，對客戶是資產，對銀行是負債。`},
    {no: "25", ch: "景氣與菲力浦曲線", q: R`The short-run Phillips curve broke down in the 1990s. A possible explanation for this breakdown is`,
     opts: [R`an increase in inflation expectations`, R`an increase in labor productivity`, R`a surge in oil prices`, R`an increase in money supply.`], ans: "B",
     exp: R`【題意】1990 年代，短期菲力浦曲線「失業低、通膨就高」的關係不見了。可能的原因是什麼？
【理由】1990 年代美國失業率和通膨同時下降。勞動生產力提高時，同樣的成本可以生產更多，物價壓力變小，就業也增加，所以兩個可以一起下降。
【其他選項】預期通膨上升：會讓通膨更高，和當時的情況相反。油價大漲：會讓通膨和失業一起上升，那是 1970 年代。貨幣供給增加：只會沿著原來的曲線，失業低、通膨高。
【單字】broke down：失效。labor productivity：勞動生產力。surge：大漲。
【小心】先想清楚當時發生什麼事：1970 年代是兩個都高，1990 年代是兩個都低。`}
  ]
}))(String.raw);
