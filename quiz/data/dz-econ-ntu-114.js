(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-ntu-114", name: "台大 114", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "失業與通膨", q: R`The unemployment rate is defined as:`,
     opts: [R`the ratio of all adults not working to the total population`, R`the ratio of unemployed to employed members of the labor force`, R`the ratio of unemployed members of the labor force to the total labor force`, R`the ratio of discouraged workers to the total population`, R`the ratio of unemployed members of the labor force to the total population`], ans: "C",
     exp: R`【題意】失業率的定義是什麼？
【理由】失業率＝失業人數 ÷ 勞動力。勞動力是就業的人加失業的人。
【其他選項】沒工作的成年人除以總人口：沒工作不一定是失業，例如學生和退休的人。失業除以就業：分母少了失業的人。喪志勞工除以總人口：喪志勞工不算失業。失業除以總人口：分母錯了，小孩和不想工作的人不該算進去。
【單字】ratio：比率。labor force：勞動力。discouraged workers：喪志勞工。
【小心】沒有在找工作的人，不算失業，也不算勞動力。`},
    {no: "2", ch: "失業與通膨", q: R`In 1979, in the face of rising competition in the fast food hamburger market, McDonald’s reduced the price of its cheeseburger to \$0.43. If the CPI in 1979 was 37.2 and the CPI in 2005 was 100, what is the price of a 1979 cheeseburger in 2005 dollars?`,
     opts: [R`\$0.77`, R`\$7.36`, R`\$1.16`, R`\$0.43`, R`\$0.14`], ans: "C",
     exp: R`【題意】1979 年吉士漢堡是 0.43 美元。1979 年的 CPI 是 37.2，2005 年是 100。這個漢堡換成 2005 年的錢是多少？
【理由】用兩年的 CPI 比例換算：
$$0.43\times\frac{100}{37.2}\approx1.16$$
【其他選項】0.43：沒有換算。0.14：比原價還小，方向錯了，物價上漲後數字應該變大。0.77 和 7.36：都不是用 100 ÷ 37.2 這個比例算出來的。
【單字】CPI：消費者物價指數。in 2005 dollars：用 2005 年的錢來表示。
【小心】物價上漲，換成後來的錢數字會變大。算出來變小，就是乘除弄反了。`},
    {no: "3", ch: "失業與通膨", q: R`Sometimes when discussing inflation, we use a measure of inflation that excludes ____ from its calculation because these prices tend to be volatile.`,
     opts: [R`commodity and energy prices`, R`food and energy prices`, R`housing prices`, R`food and housing prices`, R`energy and housing prices`], ans: "B",
     exp: R`【題意】有時候我們會用一種通膨指標，把價格變動很大的東西排除掉。排除的是什麼？
【理由】這種指標叫核心通膨，排除食物和能源，因為它們受天氣和國際局勢影響，短期漲跌很大。
【其他選項】商品和能源、房價、食物和房價、能源和房價：都不是核心通膨的標準定義，核心通膨沒有排除房價。
【單字】volatile：變動很大的。exclude：排除。core inflation：核心通膨。`},
    {no: "4", ch: "貨幣與金融市場", q: R`The monetary base consists of:`,
     opts: [R`reserves and currency`, R`M1 plus M2`, R`only M1`, R`gold reserves plus currency`, R`a country’s holdings of foreign and domestic currencies`], ans: "A",
     exp: R`【題意】貨幣基數包括什麼？
【理由】貨幣基數＝流通在外的通貨＋銀行的準備金，是中央銀行可以直接控制的部分。
【其他選項】M1 加 M2：M2 本來就包括 M1，不能相加。只有 M1：M1 是通貨加活期存款，不是貨幣基數。黃金準備加通貨、持有的本國和外國貨幣：都不是定義。
【單字】monetary base：貨幣基數，也叫強力貨幣。reserves：準備金。currency：通貨。
【小心】M1 裡的是「存款」，貨幣基數裡的是「準備金」，不要弄混。`},
    {no: "5", ch: "要素市場", q: R`The labor demand curve slopes downward because:`,
     opts: [R`wages are inflexible`, R`wages are higher when demand falls`, R`of the diminishing marginal product of labor`, R`of the income effect`, R`None of these answers are correct.`], ans: "C",
     exp: R`【題意】勞動需求曲線為什麼是向下的？
【理由】廠商請人時，會比較工資和多請一個人帶來的產值。人越多，多請一個人增加的產量越少（邊際產量遞減），所以工資要降低，廠商才願意多請人。
【其他選項】工資僵固：說的是工資不容易改變，和斜率無關。需求下降時工資較高：方向錯了。所得效果：這是勞動「供給」要考慮的。None：已經有正確的選項。
【單字】diminishing marginal product of labor：勞動的邊際產量遞減。`},
    {no: "6", ch: "要素市場", q: R`An increase in the income taxes on wages results in:`,
     opts: [R`the labor demand curve shifting left`, R`the labor supply curve shifting left`, R`the labor supply and demand curves shifting left`, R`the labor demand curve shifting right`, R`neither the labor supply nor demand curves shifting`], ans: "B",
     exp: R`【題意】對工資課的所得稅提高，會有什麼結果？
【理由】稅提高後，同樣的工資，勞工實際拿到的變少，願意工作的時間減少，勞動供給曲線向左移。廠商付的錢和勞工的生產力都沒變，需求不動。
【其他選項】需求左移或右移：廠商的邊際產量沒有改變，需求不會動。兩個都左移：需求不動。兩個都不動：供給會動。
【單字】income taxes on wages：對工資課的所得稅。
【小心】這種稅是勞工繳的，所以動的是供給。題目沒說廠商那邊有任何改變。`},
    {no: "7", ch: "生產理論", q: R`The law of diminishing marginal product to capital means that as we add additional units of capital:`,
     opts: [R`and labor, output will increase but at a constant rate`, R`and labor, output will increase but at a decreasing rate`, R`but hold labor constant, output will increase but at an increasing rate`, R`but hold labor constant, output will increase but at a constant rate`, R`but hold labor constant, output will increase but at a decreasing rate`], ans: "E",
     exp: R`【題意】資本的邊際產量遞減，是說增加資本時會怎樣？
【理由】邊際產量遞減的條件是「其他投入不變」。勞動固定，只增加資本，產量會繼續增加，但增加得越來越慢。
【其他選項】同時增加勞動的兩個：兩種一起增加，說的是規模報酬，不是邊際報酬。勞動不變、增加得越來越快：方向相反。勞動不變、固定速度增加：這是邊際產量固定。
【單字】hold … constant：讓……維持不變。at a decreasing rate：以越來越慢的速度。
【小心】遞減的是「多出來的產量」，總產量還是在增加。`},
    {no: "8", ch: "經濟成長", q: R`When a lower-income economy’s GDP is able to “catch up” with a higher-income economy’s GDP, this behavior is related to an important concept in the study of economic:`,
     opts: [R`growth`, R`divergence`, R`convergence`, R`fluctuations`, R`asset markets`], ans: "C",
     exp: R`【題意】低所得國家的 GDP 追上高所得國家，這叫什麼？
【理由】窮國成長得比較快、慢慢追上富國，差距變小，叫收斂（追趕效果）。因為窮國的資本少，多一單位資本帶來的產量比較大。
【其他選項】growth：成長，範圍太大，沒有「追上」的意思。divergence：發散，差距越來越大。fluctuations：景氣波動。asset markets：資產市場。
【單字】catch up：追上。convergence：收斂。`},
    {no: "9", ch: "經濟成長", q: R`The study of economic growth concentrates on understanding the determinants of:`,
     opts: [R`the rate of price changes`, R`the change in nominal total GDP over time`, R`the rate of population growth`, R`the change in per capita GDP over time`, R`None of these answers are correct.`], ans: "D",
     exp: R`【題意】經濟成長的研究，主要是要了解什麼的決定因素？
【理由】成長理論看的是「每人」GDP 長期怎麼變化，因為這最能代表生活水準。
【其他選項】物價變動率：這是通膨。名目總 GDP 的變化：包括物價上漲，也沒有除以人口。人口成長率：只是影響因素之一。None：已經有正確的選項。
【單字】determinants：決定因素。per capita：每人的。nominal：名目的，沒有扣掉物價。`},
    {no: "10", ch: "所得決定與政策", q: R`The IS curve describes the ____ relationship between ____ and ____.`,
     opts: [R`negative; tax rate; investment`, R`positive; interest rate; output`, R`positive; tax rate; government expenditure`, R`negative; interest rate; output`, R`negative; interest rate; money supply`], ans: "D",
     exp: R`【題意】IS 曲線說的是哪兩個變數的什麼關係？
【理由】利率上升，借錢變貴，投資和消費減少，產出就下降。所以利率和產出是負的關係。
【其他選項】稅率和投資、稅率和政府支出、利率和貨幣供給：都不是 IS 曲線的兩個軸。利率和產出是正的關係：方向錯了，那比較像 LM 曲線。
【單字】IS：investment–saving，投資等於儲蓄。output：產出。
【小心】IS 是商品市場均衡，斜率是負的；LM 是貨幣市場均衡，斜率是正的。`},
    {no: "11", ch: "所得決定與政策", q: R`According to the IS curve, when interest rates rise, ____ and ____.`,
     opts: [R`governments borrow less; firms produce less`, R`firms and households borrow more; firms produce less`, R`firms and households borrow less; firms produce less`, R`firms and households borrow more; firms produce more`, R`firms and households borrow more; governments produce more`], ans: "C",
     exp: R`【題意】根據 IS 曲線，利率上升時會發生什麼事？
【理由】利率上升，借錢的成本變高，廠商和家庭都少借錢，投資和大筆消費減少。需求變少，廠商就減少生產。
【其他選項】政府借錢減少：IS 曲線說的是廠商和家庭，不是政府。借更多：利率高，應該借更少。生產更多：需求減少，產量也會減少。
【單字】household：家庭。borrow：借入。`},
    {no: "12", ch: "所得決定與政策", q: R`In the short run, if the Federal Reserve reduces interest rates, firms:`,
     opts: [R`do not change their capital stock`, R`buy less capital and the marginal product of capital falls`, R`allow their capital to fully depreciate`, R`accumulate more inventory`, R`buy more capital and the marginal product of capital falls`], ans: "E",
     exp: R`【題意】短期內，聯準會降低利率，廠商會怎麼做？
【理由】利率降低，借錢買機器變便宜，廠商多買資本。資本越多，每多一單位資本增加的產量越少，所以資本的邊際產量下降。
【其他選項】不改變資本、少買資本、讓資本全部折舊：利率降低時應該多買。累積更多存貨：重點是投資在機器設備，不是存貨。
【單字】capital stock：資本存量。depreciate：折舊。marginal product of capital：資本的邊際產量。
【小心】廠商會一直買到「資本的邊際產量＝利率」為止，所以利率降低時，邊際產量也會跟著降低。`},
    {no: "13", ch: "國際貿易與金融", q: R`When the U.S. economy runs a trade ____, it is implicitly asking the rest of the world to ____.`,
     opts: [R`deficit; finance some of its savings`, R`surplus; finance some of its investment`, R`deficit; finance some of its investment`, R`balance; finance some of its investment`, R`surplus; buy more U.S.-made goods and services`], ans: "C",
     exp: R`【題意】美國出現貿易____時，其實就是在請其他國家幫忙____。
【理由】進口大於出口就是貿易赤字。國民所得恆等式：
$$NX=S-I$$
赤字表示儲蓄比投資少，不夠的部分要靠外國人的錢，也就是外國幫忙支付一部分投資。
【其他選項】赤字、支付儲蓄：儲蓄不需要別人出錢，要的是投資。順差、支付投資：順差時是美國把多的儲蓄借給別國。平衡、支付投資：平衡時不需要外國的錢。順差、買更多美國貨：順差是結果，和「融通」的意思不合。
【單字】trade deficit：貿易赤字。surplus：順差。finance：提供資金。implicitly：沒有明說地。`},
    {no: "14", ch: "要素市場", q: R`In May 2025, legislators passed a new law to increase public holidays from 12 days to 16 days. Assume that the labor market of full-time research assistants in NTU is perfectly competitive. The slope of the demand curve is negative, while the slope of the supply curve is positive. What would be the outcome of the new law?`,
     opts: [R`The equilibrium monthly salary would increase.`, R`The equilibrium monthly salary would decrease.`, R`The equilibrium number of research assistants would increase.`, R`The equilibrium number of research assistants would decrease.`], ans: "B",
     exp: R`【題意】2025 年 5 月修法，國定假日從 12 天增加到 16 天。假設台大全職研究助理的勞動市場是完全競爭，需求線負斜率、供給線正斜率。會有什麼結果？
【理由】月薪一樣，放假變多：
雇主這邊：每個月做的事變少，同樣月薪願意請的人變少，需求減少。
助理這邊：同樣月薪、工作天變少，願意做的人變多，供給增加。
需求減少、供給增加，兩個都讓薪水下降，所以均衡月薪一定下降。
【其他選項】月薪上升：方向相反。人數增加或減少：需求讓人數減少，供給讓人數增加，方向相反，不能確定。
【單字】public holidays：國定假日。equilibrium：均衡。
【小心】兩條線一起移動時，方向一致的（薪水）可以確定，方向相反的（人數）不能確定。`},
    {no: "15", ch: "要素市場", q: R`[b]第 14 題：[/b]In May 2025, legislators passed a new law to increase public holidays from 12 days to 16 days. Assume that the labor market of full-time research assistants in NTU is perfectly competitive. The slope of the demand curve is negative, while the slope of the supply curve is positive. What would be the outcome of the new law?
[b]第 15 題：[/b]Continue from the previous question. Instead of being a perfect competitive market, the salary of full-time research assistants is fixed by the university at \$36,300 a month. What would be the outcome of the new law?`,
     opts: [R`The equilibrium number of research assistants would increase.`, R`The equilibrium number of research assistants would decrease.`, R`The equilibrium number of research assistants would not change.`, R`The equilibrium number of research assistants could either increase or decrease.`], ans: "D",
     exp: R`【題意】承第 14 題，但薪水不是由市場決定，而是學校固定每月 36,300 元。放假變多後會有什麼結果？
【理由】薪水固定，就不一定剛好是均衡。人數由「比較少的那一邊」決定：
如果 36,300 高於均衡，想做的人太多，人數由需求決定。放假變多讓需求減少，人數減少。
如果 36,300 低於均衡，請不到人，人數由供給決定。放假變多讓供給增加，只要放假後還是請不到人，人數就會增加。
題目沒說是哪一種，所以可能增加，也可能減少。
【其他選項】一定增加、一定減少：要先知道薪水比均衡高還是低。不變：需求和供給都移動了，人數會改變。
【單字】fixed by the university：由學校固定。
【小心】價格被固定時，成交量看供給和需求中比較小的那一個。`},
    {no: "16", ch: "供給與需求", q: R`Suppose the market of advanced IC in country U is perfectly competitive. The slope of the demand curve is negative, while the slope of the supply curve is positive. No domestic firm in country U can produce advanced IC. All of the suppliers are outside Country U. The president of country U is considering either of the two potential policies: (i) Sellers of advanced IC have to pay a \$32 tariff per unit. (ii) Consumers of advanced IC need to pay a \$32 consumption tax per unit. The president wants to maximize the domestic welfare (i.e. consumers’ surplus plus the tax revenue) in County U. Which policy is better?`,
     opts: [R`Policy (i)`, R`Policy (ii)`, R`The same`, R`Unable to judge because of insufficient information`], ans: "C",
     exp: R`【題意】U 國的先進晶片市場是完全競爭，賣家都在國外。總統考慮兩種政策：（i）賣家每單位付 32 元關稅；（ii）消費者每單位付 32 元消費稅。要讓本國福利（消費者剩餘加稅收）最大，哪個比較好？
【理由】不管向賣方還是買方課稅，只要每單位的稅一樣，買方付的價格、賣方收的價格、數量都一樣。消費者剩餘和稅收也都一樣，所以兩種政策結果相同。
【其他選項】選任何一種比較好：只看誰去繳稅，沒有看最後的價格和數量。資訊不足：不需要知道彈性，就能知道兩種結果一樣。
【單字】tariff：關稅。consumption tax：消費稅。domestic welfare：本國福利。
【小心】這就是「稅由誰繳，不影響由誰負擔」。因為所有晶片都是進口的，關稅和消費稅課到的東西也完全一樣。`},
    {no: "17", ch: "獨占", q: R`[b]第 16 題：[/b]Suppose the market of advanced IC in country U is perfectly competitive. The slope of the demand curve is negative, while the slope of the supply curve is positive. No domestic firm in country U can produce advanced IC. All of the suppliers are outside Country U. The president of country U is considering either of the two potential policies: (i) Sellers of advanced IC have to pay a \$32 tariff per unit. (ii) Consumers of advanced IC need to pay a \$32 consumption tax per unit. The president wants to maximize the domestic welfare (i.e. consumers’ surplus plus the tax revenue) in County U. Which policy is better?
[b]第 17 題：[/b]Continue from the previous Question. However, assume that advanced IC is produced by a monopolistic firm in the world, and this firm is not in Country U. Moreover, this firm can charge different prices in each country to maximize its profit. The president of County U still wants to maximize the domestic welfare. Which policy is better?`,
     opts: [R`Policy (i)`, R`Policy (ii)`, R`The same`, R`Unable to judge because of insufficient information`], ans: "C",
     exp: R`【題意】承第 16 題，但晶片改由一家外國獨占廠商生產，它可以在每個國家收不同價格。哪個政策對本國福利比較好？
【理由】獨占廠商看的是「扣掉稅以後」自己能收多少。向廠商課 32 元，等於成本多 32 元；向消費者課 32 元，等於需求線下移 32 元。兩種情況的利潤最大條件是同一個：
$$MR-32=MC$$
產量一樣，消費者付的總價一樣，稅收也一樣，所以兩種政策還是相同。
【其他選項】選任何一種比較好：忘了獨占廠商會照稅調整價格。資訊不足：不用知道需求的樣子就能判斷。
【單字】monopolistic firm：獨占廠商。
【小心】「向誰課稅都一樣」不只在完全競爭成立，獨占時從量稅也成立。`},
    {no: "19", ch: "市場失靈與資訊", q: R`RSV (Respiratory Syncytial virus, 呼吸道融合病毒) is an infectious disease. Before the invention of a vaccine, almost all children experienced at least one RSV infection before two years of age. A vaccine for this disease was approved for use in 2024. A person can get one dose of the vaccine to be perfectly prevented from the virus. The vaccine is produced by a monopolistic firm with constant marginal cost of \$20 for one dose of the vaccine. In addition to paying for the vaccine, an individual also incurs some non-monetary cost (such as time cost) to receive a dose of the vaccine. The non-monetary cost is \$5 for each individual. When the proportion of people receiving one dose of the vaccine in the society is $x \in [0, 1]$, the probability of RSV inflection for those who do not receive the vaccine is $(1 - x)$. An RSV inflection would result in a \$50 cost for each individual due to the illness. Which of the following statements is correct?`,
     opts: [R`Without government intervention, the equilibrium proportion $x$ is 0.3.`, R`Without government intervention, the equilibrium proportion $x$ is 0.4.`, R`The socially optimal level of $x$ can be achieved when the government subsidize the firm \$25 for each dose of the vaccine.`, R`The socially optimal level of $x$ can be achieved when the government subsidize the firm \$50 for each dose of the vaccine.`, R`None of the above statements`], ans: "D",
     exp: R`【題意】RSV 疫苗由獨占廠商生產，每劑邊際成本 20 元。打疫苗的人還要花 5 元的時間成本。社會上打疫苗的比例是 $x$ 時，沒打的人得病的機率是 $1-x$，得病的損失是 50 元。哪個敘述正確？
【理由】1. 需求：打疫苗可以避免的損失是 $50(1-x)$，扣掉時間成本 5 元，最多願意付
$$P=45-50x$$
2. 沒有政府時，獨占廠商讓 $MR=MC$：
$$45-100x=20\ \Rightarrow\ x=0.25$$
3. 社會最好：總成本是 $25x+50(1-x)^2$，微分等於 0：
$$25-100(1-x)=0\ \Rightarrow\ x=0.75$$
4. 每劑補貼 $s$ 元，要讓廠商選 $x=0.75$：
$$45-75=20-s\ \Rightarrow\ s=50$$
【其他選項】0.3 和 0.4：均衡是 0.25。補貼 25 元：$45-100x=-5$，$x=0.5$，還不夠。None：補貼 50 元是對的。
【單字】dose：一劑。non-monetary cost：不是錢的成本。subsidize：補貼。
【小心】疫苗有外部好處：打的人越多，沒打的人越安全。所以社會最好的比例比市場的高。原卷的 inflection 應該是 infection（感染）。`},
    {no: "20", ch: "市場失靈與資訊", q: R`[b]第 19 題：[/b]RSV (Respiratory Syncytial virus, 呼吸道融合病毒) is an infectious disease. Before the invention of a vaccine, almost all children experienced at least one RSV infection before two years of age. A vaccine for this disease was approved for use in 2024. A person can get one dose of the vaccine to be perfectly prevented from the virus. The vaccine is produced by a monopolistic firm with constant marginal cost of \$20 for one dose of the vaccine. In addition to paying for the vaccine, an individual also incurs some non-monetary cost (such as time cost) to receive a dose of the vaccine. The non-monetary cost is \$5 for each individual. When the proportion of people receiving one dose of the vaccine in the society is $x \in [0, 1]$, the probability of RSV inflection for those who do not receive the vaccine is $(1 - x)$. An RSV inflection would result in a \$50 cost for each individual due to the illness. Which of the following statements is correct?
[b]第 20 題：[/b]Continue from the previous question. However, instead of a monopolistic firm, the vaccine is produced at constant marginal cost of \$20 in a perfectly competitive industry. Which of the following statements is correct?`,
     opts: [R`Without government intervention, the equilibrium proportion $x$ is 0.5.`, R`Without government intervention, the equilibrium proportion $x$ is 0.6.`, R`The socially optimal level of $x$ can be achieved when the government subsidize the firm \$10 for each dose of the vaccine.`, R`The socially optimal level of $x$ can be achieved when the government subsidize the firm \$20 for each dose of the vaccine.`, R`None of the above statements`], ans: "A",
     exp: R`【題意】承第 19 題，但疫苗改由完全競爭的產業生產，邊際成本一樣是 20 元。哪個敘述正確？
【理由】1. 完全競爭時價格等於邊際成本：
$$45-50x=20\ \Rightarrow\ x=0.5$$
所以沒有政府時，均衡比例是 0.5。
2. 社會最好的比例還是 0.75（和第 19 題一樣）。要讓大家願意打到 0.75，價格要降到 $45-37.5=7.5$ 元，補貼是 $20-7.5=12.5$ 元。
【其他選項】0.6：均衡是 0.5。補貼 10 元：$x=0.7$，不夠。補貼 20 元：$x=0.9$，太多。None：0.5 是對的。
【單字】perfectly competitive industry：完全競爭產業。
【小心】獨占要補貼 50 元，完全競爭只要 12.5 元，因為獨占廠商本來就故意少賣，要補更多才會達到社會最好的數量。`},
    {no: "21", ch: "獨占", q: R`Taiwan’s Fair Trade Commission (FTC) voted in December 2024 to block delivery platform Uber Eats’ proposed acquisition of rival service Foodpanda on the grounds that it would restrict competition. Which of the following statements about the potential effects of this proposed merger is INCORRECT?`,
     opts: [R`Restaurants may be charged a higher fee to access the delivery platform.`, R`Consumers may need to pay a higher service fee for food delivery.`, R`Consumers may benefit from economics of density.`, R`The salary of delivery persons may drop.`, R`None of the above statements`], ans: "E",
     exp: R`【題意】公平會在 2024 年 12 月否決 Uber Eats 併購 Foodpanda。下列關於這個併購可能影響的敘述，哪個「不」正確？
【理由】四個敘述都有可能發生，所以沒有不正確的，選「以上皆非」。
餐廳要付更高的上架費、消費者要付更高的服務費、外送員的薪水可能下降：合併後競爭對手變少，平台對三方的議價力都變大。
消費者可能享受到密度經濟的好處：訂單集中，外送員一趟可以送更多單，送得更快、成本更低。
【單字】acquisition：併購。on the grounds that：理由是。economies of density：密度經濟，同一區的訂單越多，平均成本越低。
【小心】合併有壞處也可能有好處。敘述都用 may（可能），只要說得通就不算錯。原卷的 economics of density 應該是 economies of density。`},
    {no: "22", ch: "市場失靈與資訊", q: R`Carbon emissions cause global warming, which is costly to the society. Taiwan began to implement a carbon fee program on Jan. 1, 2025, that applies to Taiwan’s biggest carbon-emitters, such as steel firms. Suppose the steel industry is perfectly competitive. The slope of steel demand curve is negative, while the slope of steel supply curve is positive. Which of the following prediction about the effects of this program is INCORRECT?`,
     opts: [R`Consumers of steel must be worse off.`, R`Some steel producers may decide to exit the industry.`, R`The equilibrium steel price must increase.`, R`Social welfare must be lower.`, R`None of the above statements`], ans: "D",
     exp: R`【題意】台灣 2025 年開始對大量排碳的業者（例如鋼鐵業）收碳費。假設鋼鐵業是完全競爭，需求線負斜率、供給線正斜率。哪個預測「不」正確？
【理由】排碳會傷害別人，是負的外部性，原來的產量太多。收碳費讓廠商把這個成本算進去，產量減少到比較適當的水準，社會福利可以提高，所以「社會福利一定降低」是錯的。
【其他選項】均衡價格一定上升：廠商成本增加，供給線左移，價格上升，正確。鋼鐵的消費者一定變差：價格上升，正確。有些廠商可能退出：成本增加後虧損的會離開，正確。
【單字】carbon fee：碳費。carbon emissions：碳排放。exit the industry：退出產業。
【小心】一般的稅會造成無謂損失，但對污染課稅是在修正市場的錯誤，兩種情況不能混在一起。`},
    {no: "23", ch: "經濟成長", q: R`In 2024, Daron Acemoglu, Simon Johnson, and James Robinson were awarded Nobel Prize in Economics for studies of how institutions are formed and affect prosperity. Which of the following statements on their research contributions is INCORRECT?`,
     opts: [R`Institutions that establish fundamental economic freedoms and the rule of law are good for long-run growth.`, R`Extractive institutions provide short-term gains for the people in power.`, R`When Europeans colonized large parts of the world, inclusive institutions were more likely to be implemented in places with denser indigenous population.`, R`The severity of the diseases that spread through the settler communities reduced the likelihood to choose a more inclusive institution.`, R`None of the above statements`], ans: "C",
     exp: R`【題意】2024 年諾貝爾經濟學獎頒給 Acemoglu、Johnson、Robinson，研究制度怎麼形成、怎麼影響繁榮。關於他們的研究，哪個「不」正確？
【理由】他們發現：殖民地原來的人口越密，歐洲人越傾向建立「榨取式」制度，因為可以利用當地的人力。人口少的地方，歐洲人自己移民過去，才會建立「廣納式」制度。這個選項把方向說反了。
【其他選項】經濟自由和法治對長期成長有好處：是他們的主要結論。榨取式制度給掌權的人短期利益：正確，所以制度很難改。移民者死於疾病的比例高，就比較不會建立廣納式制度：正確，歐洲人不願意住下來。
【單字】institutions：制度。inclusive：廣納的，大家都能參與。extractive：榨取的。indigenous population：原住民人口。
【小心】題目問 INCORRECT。`},
    {sec: "非選", no: "1", ch: "供給與需求", q: R`Assume that the market of egg is perfect competitive in Country T, a small country in the world. The domestic supply and demand of egg are
$Q_s = 60P$
$Q_d = 4800 - 20P$
where the unit of price ($P$) is dollar per kilogram and and unit of quantity ($Q$) is tonne. Supply curve of egg at the world market is horizontal at \$20. Importing eggs to County T requires a trade permit issued by its government. For simplicity, assume that the shipping cost is zero.
(i) What is the equilibrium price of quantity of egg in Country T when the government does not issue any trade permit?
(ii) Because of bird flu, the supply in Country T reduces to $Q_s^{flu} = 30P$ but the the supply curve in the world market is unchanged. In order to keep the domestic price of egg fixed at the original level, the government decides to issue trade permits to import eggs. What would be the quantity of the permits?`,
     sol: R`(i) 價格 60 元，數量 3,600 噸
(ii) 進口許可 1,800 噸`,
     exp: R`【題意】T 國的雞蛋市場是完全競爭，國內供給 $Q_s=60P$，需求 $Q_d=4800-20P$，國際價格是 20 元，進口要有政府的許可。
【步驟】1. 沒有許可，就只有國內市場：
$$60P=4800-20P\ \Rightarrow\ P=60$$
代回去，$Q=60\times60=3600$ 噸。
2. 禽流感後國內供給變成 $30P$。要讓價格維持 60 元：
需求量 $4800-20\times60=3600$ 噸，國內供給量 $30\times60=1800$ 噸。
不夠的部分靠進口：
$$3600-1800=1800$$
所以要發 1,800 噸的進口許可。
【單字】trade permit：貿易許可。horizontal supply curve：水平的供給線，表示照國際價格要買多少都有。
【小心】國際價格 20 元只表示一定有人願意賣，國內價格由許可的數量決定。如果完全不進口，$30P=4800-20P$，價格會漲到 96 元。`}
  ]
}))(String.raw);
