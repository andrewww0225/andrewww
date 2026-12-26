(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-ntu-112", name: "台大 112", rich: true, math: true, needExp: true,
  questions: [
    {no: "2", ch: "國際貿易與金融", q: R`[時事題] Which of the following was NOT one of the criteria used by the US Department of the Treasury to identify a country as a currency manipulator?`,
     opts: [R`Net purchase of foreign currencies exceeding 2% of GDP`, R`Current account surplus exceeding 2% of GDP`, R`Capital account surplus exceeding 2% of GDP`, R`Bilateral trade surplus with the United States exceeding 20 billion USD`, R`None of the above`], ans: "C",
     exp: R`【題意】哪一個「不是」美國財政部判斷匯率操縱國的標準？
【理由】美國財政部看三件事：對美國的貿易順差、經常帳順差、持續單向買進外匯。沒有「資本帳順差」這一項。
【其他選項】買進外匯超過 GDP 的 2%：是標準。經常帳順差超過 GDP 的 2%：是 2019 年到 2021 年用的標準。對美貿易順差超過 200 億美元：是 2021 年以前用的標準。
【單字】currency manipulator：匯率操縱國。current account：經常帳。capital account：資本帳。bilateral：兩國之間的。
【小心】2021 年 12 月起，標準改成對美順差 150 億美元、經常帳順差 3%。考的重點是「哪三項」，不是數字。`},
    {no: "3", ch: "貨幣與金融市場", q: R`[時事題] Since March, 2022, the Fed has increased interest rate for 10 times. Which of the following rate was the Fed’s target when it conducts an interest rate hike?`,
     opts: [R`Rediscount rate`, R`Federal funds rate`, R`1-Year Treasury bill rate`, R`10-Year Treasury note rate`, R`Demand deposit (DD) account interest rate`], ans: "B",
     exp: R`【題意】2022 年 3 月起，美國聯準會升息 10 次。升息時，它設定目標的是哪一個利率？
【理由】聯準會的政策利率目標是聯邦資金利率，也就是銀行之間隔夜借準備金的利率。新聞說的「升息一碼」，指的就是把這個目標範圍提高 0.25 個百分點。
【其他選項】重貼現率：聯準會也會跟著調，但它不是目標利率。一年期國庫券利率、十年期公債利率：由市場決定，會受影響但不是直接設定的目標。活期存款利率：由各銀行自己決定。
【單字】federal funds rate：聯邦資金利率。interest rate hike：升息。Treasury bill：國庫券。
【小心】台灣的中央銀行宣布的是重貼現率，美國宣布的是聯邦資金利率，兩個不要混在一起。`},
    {no: "4", ch: "國民所得", q: R`[時事題] The DGBAS (主計處) announced that Taiwan’s economic growth rate was 2.35% in 2022. It refers to the growth rate of`,
     opts: [R`Nominal GDP`, R`Nominal GDP per capita`, R`Real GDP`, R`Real GDP per capita`, R`None of the above`], ans: "C",
     exp: R`【題意】主計處公布台灣 2022 年的經濟成長率是 2.35%。它是哪一個數字的成長率？
【理由】經濟成長率指的是「實質 GDP」的成長率。用實質的，才能去掉物價上漲的影響，看出產出真的增加多少。
【其他選項】名目 GDP：包含物價上漲。每人名目 GDP、每人實質 GDP：是平均每個人的數字，不是公布的經濟成長率。
【單字】economic growth rate：經濟成長率。per capita：每人平均。
【小心】要比較兩國人民的生活水準，才會用「每人」的數字。`},
    {no: "5", ch: "國際貿易與金融", q: R`Assuming that the GDP per capita in Taiwan was NT\$804,000 in 2019, when a Big-Mac hamburger was sold at NT\$72 in Taiwan and US\$6 in the US, and the currency exchange rate was then 1:30. Using solely the Big-Mac prices, what is the purchasing-power-parity GDP per capita in Taiwan of the same year?`,
     opts: [R`\$67,000`, R`\$134,000`, R`\$32,000`, R`\$26,800`, R`\$53,600`], ans: "A",
     exp: R`【題意】2019 年台灣每人 GDP 是 804,000 元新台幣。大麥克在台灣賣 72 元新台幣，在美國賣 6 美元，匯率是 30。只用大麥克的價格算，購買力平價的每人 GDP 是多少美元？
【理由】同樣一個大麥克，72 元新台幣和 6 美元買到的東西一樣，所以購買力平價的匯率是
$$\frac{72}6=12$$
每人 GDP 換成美元：
$$\frac{804000}{12}=67000$$
【其他選項】26,800：用市場匯率 30 去換。其他數字都不是用 12 換算出來的。
【單字】purchasing power parity：購買力平價。currency exchange rate：匯率。
【小心】題目說「只用大麥克的價格」，1:30 的市場匯率是用來誤導的。`},
    {no: "6", ch: "國民所得", q: R`If you purchased an apartment at the price of 20 million dollars at the beginning of 2022, and immediately rented it out for an annual rent of 400 thousand dollars. The apartment was built in 2000. By how much do these activities affect the GDP in 2022?`,
     opts: [R`20 million dollars`, R`400 thousand dollars`, R`20.4 million dollars`, R`0 dollars`, R`None of the above`], ans: "B",
     exp: R`【題意】2022 年初用 2,000 萬買一間 2000 年蓋的公寓，馬上出租，一年租金 40 萬。這些活動讓 2022 年的 GDP 增加多少？
【理由】公寓是 2000 年蓋的，早就算進那一年的 GDP。買賣舊房子只是換主人，沒有新的生產，不算。租金是 2022 年提供的居住服務，要算，所以是 40 萬。
【其他選項】2,000 萬、2,040 萬：把舊房子的買賣也算進去。0：漏掉租金。
【單字】purchase：購買。annual rent：一年的租金。
【小心】如果有付仲介費，仲介費是當年的服務，也要算進 GDP。這題沒有提到。`},
    {no: "8", ch: "貨幣與金融市場", q: R`（這句話出自 The Economist 在 2023 年 4 月 23 日刊出的文章，說的是美國銀行持有大量公債，利率上升時會有風險。）
The phrase “Recent fragility in American banks” refers to`,
     opts: [R`The deposit loss of PacWest Bancorp`, R`The bankruptcy of Silicon Valley Bank`, R`The collapse of First Republic Bank`, R`The bankruptcy of FTX Trading`, R`All of the above`], ans: "B",
     exp: R`【題意】2023 年 4 月 23 日的文章裡，「最近美國銀行的脆弱」指的是哪一件事？文章說，原因有一部分是銀行持有大量的公債，利率上升時會有損失。
【理由】2023 年 3 月，矽谷銀行（SVB）倒閉。它把很多存款拿去買長期債券，升息後債券價格下跌，存款人又急著領錢，所以撐不住。時間和原因都符合。
【其他選項】第一共和銀行：2023 年 5 月 1 日才倒閉，在文章之後。PacWest 的存款流失：3 月就有新聞，但它那時沒有倒閉，不是這波風波的代表。FTX：是加密貨幣交易所，不是銀行。以上皆是：前面有不對的。
【單字】fragility：脆弱。bankruptcy：破產。collapse：倒閉。
【小心】時事題要看文章的日期，之後才發生的事不可能寫在裡面。
【原卷】原卷第 7 到 10 題附了一篇《經濟學人》的文章。這裡只留下不用讀全文就能作答的這一題，括號裡的說明是另外補上的。`},
    {no: "11", ch: "失業與通膨", q: R`Scenario: 100 people live in Country X, and 60 of these people are working full time. Tara and Jen have been able to find only part-time jobs. John, Peter, and Luna just had to close their coffee shop; and John and Peter are looking for a new business venture. Luna has inherited a large sum of money and feels that she does not need to work anymore. Her sister Sara feels the same way. Four people in Country X are living in care facilities. Ten people are full-time students, and two of them currently are hoping to find a job. All other people are retirees or under the age of 16.
Refer to the scenario above. How would the Bureau of Labor Statistics classify Luna?`,
     opts: [R`Employed`, R`Unemployed`, R`In the labor force`, R`Potential worker`, R`Retired`], ans: "D",
     exp: R`【題意】Luna 的咖啡店關了，又繼承一大筆錢，覺得不用再工作。勞工統計局會把她歸在哪一類？
【理由】Luna 沒有工作，也沒有在找工作，所以不算就業、也不算失業，是「非勞動力」。但是她是成年人，也沒有住在照護機構或當兵，還是屬於「潛在勞動者」。有些課本用這個詞表示所有 16 歲以上、可以工作的人，再分成就業、失業、非勞動力。
【其他選項】Employed：她沒有工作。Unemployed：她沒有在找工作。In the labor force：勞動力只有就業和失業的人。Retired：退休不是統計上的分類，只是「非勞動力」的一種原因。
【單字】potential worker：潛在勞動者。inherit：繼承。classify：分類。
【小心】一般會答「非勞動力」（not in the labor force），但選項沒有。潛在勞動者的範圍比較大，包含非勞動力。`},
    {no: "12", ch: "失業與通膨", q: R`Scenario: 100 people live in Country X, and 60 of these people are working full time. Tara and Jen have been able to find only part-time jobs. John, Peter, and Luna just had to close their coffee shop; and John and Peter are looking for a new business venture. Luna has inherited a large sum of money and feels that she does not need to work anymore. Her sister Sara feels the same way. Four people in Country X are living in care facilities. Ten people are full-time students, and two of them currently are hoping to find a job. All other people are retirees or under the age of 16.
Refer to the scenario above. What is the size of the labor force in Country X?`,
     opts: [R`55`, R`64`, R`70`, R`78`, R`80`], ans: "B",
     exp: R`【題意】同一個情境，這個國家的勞動力有多少人？
【理由】勞動力＝就業＋失業。
就業：全職 60 人，加上兼職的 Tara 和 Jen，一共 62 人。
失業：店關了、正在找新事業的 John 和 Peter，2 人。
$$62+2=64$$
【其他選項】55：比全職的人數還少。70、78、80：把學生、退休或在照護機構的人算進去了。
【單字】labor force：勞動力。part-time：兼職。care facilities：照護機構。
【小心】兼職也算就業。那兩個學生只是「希望」找到工作，沒有說正在找，所以不算失業。Luna 和 Sara 不想工作，也不算。`},
    {no: "13", ch: "完全競爭", q: R`In a perfectly competitive market, suppose a firm’s average total cost (ATC) function follows $ATC = 2Q + 10/Q$, where Q refers to the quantity of output. Which of the following statement is correct?`,
     opts: [R`The firm is operating in the short term`, R`The firm has only variable cost`, R`The firm is running above shut-down point`, R`The firm is running at profit-maximizing point`, R`None of the above`], ans: "A",
     exp: R`【題意】完全競爭廠商的平均總成本是 $ATC=2Q+\frac{10}Q$。哪個敘述正確？
【理由】乘上 $Q$ 就是總成本：
$$TC=2Q^2+10$$
$Q=0$ 時還有 10 的成本，這是固定成本。只有短期才有固定成本，所以廠商是在短期。
【其他選項】只有變動成本：有 10 的固定成本。在停業點以上、在利潤最大的點：都要知道市場價格才能判斷，題目沒有給。
【單字】average total cost：平均總成本。shut-down point：停業點。short term：短期。
【小心】看到 $\frac{\text{常數}}Q$，就是平均固定成本。`},
    {no: "14", ch: "完全競爭", q: R`[b]第 13 題：[/b]In a perfectly competitive market, suppose a firm’s average total cost (ATC) function follows $ATC = 2Q + 10/Q$, where Q refers to the quantity of output. Which of the following statement is correct?
[b]第 14 題：[/b]Following Q13, if the market price of the output is 64, what is the optimal quantity of the firm?`,
     opts: [R`4`, R`8`, R`12`, R`16`, R`24`], ans: "D",
     exp: R`【題意】接著上一題，市場價格是 64，最好的產量是多少？
【理由】1. 總成本 $TC=2Q^2+10$，邊際成本 $MC=4Q$。
2. 完全競爭廠商生產到 $P=MC$：$64=4Q$，$Q=16$。
【其他選項】4、8、12：邊際成本是 16、32、48，都比 64 低，還可以多生產。24：邊際成本是 96，比價格高。
【單字】optimal quantity：最好的產量。market price：市場價格。
【小心】要用邊際成本，不是用平均總成本等於 64。`},
    {no: "15", ch: "完全競爭", q: R`[b]第 13 題：[/b]In a perfectly competitive market, suppose a firm’s average total cost (ATC) function follows $ATC = 2Q + 10/Q$, where Q refers to the quantity of output. Which of the following statement is correct?
[b]第 14 題：[/b]Following Q13, if the market price of the output is 64, what is the optimal quantity of the firm?
[b]第 15 題：[/b]Following Q14, what is the profit of the firm at the optimal point?`,
     opts: [R`0`, R`248`, R`502`, R`512`, R`1,024`], ans: "C",
     exp: R`【題意】接著第 14 題，在最好的產量，廠商的利潤是多少？
【理由】$Q=16$ 時：
收入：$64\times16=1024$
總成本：$2\times16^2+10=522$
$$1024-522=502$$
【其他選項】512：忘了減固定成本 10。1,024：是收入。0：長期才會變成 0。248：不符合計算。
【單字】profit：利潤。
【小心】固定成本不影響「產量」的選擇，但是算「利潤」時要扣掉。`},
    {no: "16", ch: "彈性", q: R`[img:dz-econ-ntu-112-16.jpg 395x295]
The figure above describes an individual’s demand for a certain product. What is the price elasticity of point A?`,
     opts: [R`-1/3`, R`-2/3`, R`-3/4`, R`-1`, R`-3`], ans: "B",
     exp: R`【題意】圖是一個人的需求線，A 點的價格是 4、數量是 12。A 點的需求價格彈性是多少？
【理由】需求線從價格 10 走到數量 20，價格每下降 1，數量增加 $\frac{20}{10}=2$。所以
$$\frac{\Delta Q}{\Delta P}\times\frac PQ=-2\times\frac4{12}=-\frac23$$
【其他選項】$-1$：要在中點（價格 5、數量 10）才是。$-\frac13$、$-\frac34$、$-3$：都不是這個式子的結果。
【單字】price elasticity：價格彈性。demand：需求。
【小心】斜率是 $-\frac12$，彈性要用它的倒數 $-2$。直線上每一點的斜率一樣，彈性卻不一樣。`},
    {no: "17", ch: "彈性", q: R`[img:dz-econ-ntu-112-16.jpg 395x295]
[b]第 16 題：[/b]The figure above describes an individual’s demand for a certain product. What is the price elasticity of point A?
[b]第 17 題：[/b]Following Q16, which of the following is correct?`,
     opts: [R`Point A and point B are equally elastic`, R`Point A is more elastic than point B`, R`Point A is less elastic than point B`, R`Point A and point B are not compatible in terms of elasticity`, R`Point A can be more or less elastic than point B depending on the exact position of point B`], ans: "C",
     exp: R`【題意】接著上一題，比較 A 點和 B 點的彈性，哪個正確？
【理由】直線的需求線，越往左上方，價格越高、數量越少，$\frac PQ$ 越大，彈性越大。B 在 A 的左上方，所以 A 比 B 沒有彈性。
【其他選項】一樣有彈性：直線上每一點的彈性都不同。A 比 B 有彈性：方向反了。不能比較、要看 B 的位置：圖上 B 一定在 A 的左上方，所以能確定。
【單字】elastic：有彈性的。compatible：能互相比較、相容的。
【小心】中點彈性是 1，中點以上大於 1，中點以下小於 1。A 的價格 4 低於中點的 5，所以小於 1。`},
    {no: "18", ch: "市場失靈與資訊", q: R`Which of the following is an example of adverse selection?`,
     opts: [R`Overgrazing of a common piece of land`, R`A passenger traveling in a subway without a ticket`, R`A customer buying a defective appliance from a used goods market`, R`The generation of hazardous waste by the production of a good`, R`An insured driver driving more carelessly`], ans: "C",
     exp: R`【題意】哪一個是逆選擇的例子？
【理由】逆選擇是「交易之前」，一方不知道另一方或商品的品質。二手市場的賣家知道電器有沒有問題，買家不知道，結果容易買到壞掉的，這就是逆選擇（檸檬市場）。
【其他選項】在公共草地過度放牧：是共有資源的問題。搭地鐵不買票：是搭便車。生產時產生有害廢棄物：是負的外部性。有保險就開車不小心：是「交易之後」改變行為，叫道德風險。
【單字】adverse selection：逆選擇。defective：有瑕疵的。overgrazing：過度放牧。insured：有保險的。
【小心】交易前藏起來的是「資訊」，叫逆選擇。交易後藏起來的是「行為」，叫道德風險。`},
    {no: "19", ch: "國際貿易與金融", q: R`Which of the following statements is correct?`,
     opts: [R`The principle of comparative advantage provides a basis for trade when two nations have the same opportunity cost of producing a good`, R`The principle of absolute advantage provides a basis for the determination of the terms of trade between two trading nations`, R`The principle of absolute advantage forms the basis of trade when a nation can produce more goods and services compared to other nations`, R`The principle of comparative advantage provides a range of prices within which trade will occur`, R`The principle comparative advantage is only relevant of country-to-country trade, not person-to-person trade`], ans: "D",
     exp: R`【題意】哪個敘述正確？
【理由】有比較利益的兩國，機會成本不同。只要貿易的價格在兩國的機會成本「之間」，雙方都有好處，所以比較利益會給出一個價格範圍。
【其他選項】兩國機會成本一樣：這時沒有比較利益，沒有貿易的理由。絕對利益決定貿易條件：貿易條件的範圍由機會成本決定，不是絕對利益。絕對利益是貿易的基礎：就算一國每樣都比較會做，還是可以靠比較利益貿易。只適用國家之間：人和人之間分工也適用。
【單字】comparative advantage：比較利益。absolute advantage：絕對利益。terms of trade：貿易條件。
【小心】比較利益看「機會成本」，絕對利益看「誰做得比較多或比較快」。
【原卷】only relevant of country-to-country trade 那個選項，principle 後面少印了 of。`},
    {no: "20", ch: "獨占", q: R`A monopolist sells in two markets. The inversed demand curve for her product is given by $P_1 = 21 - 3Q_1$ in the first market and $P_2 = 43 - 4Q_2$ in the second market, where $Q_i$ is the quantity sold in market i and $P_i$ is the price charged in market i. She has a constant marginal cost of production, $c = 3$, and no fixed costs. She can charge different prices in the two markets. What is the profit-maximizing combination of quantities for this monopolist?`,
     opts: [R`$Q_1 = 5$ and $Q_2 = 4$`, R`$Q_1 = 5$ and $Q_2 = 6$`, R`$Q_1 = 3$ and $Q_2 = 4$`, R`$Q_1 = 3$ and $Q_2 = 5$`, R`$Q_1 = 5$ and $Q_2 = 3$`], ans: "D",
     exp: R`【題意】獨占廠商在兩個市場賣，可以訂不同的價格，邊際成本固定是 3。兩個市場各賣多少，利潤最大？
【理由】邊際成本固定，兩個市場可以分開算，各自讓 $MR=MC$：
市場一：$MR_1=21-6Q_1=3$，$Q_1=3$。
市場二：$MR_2=43-8Q_2=3$，$Q_2=5$。
【其他選項】$Q_1=5$：代進去 $MR_1=-9$，賣太多了。$Q_2=4$：$MR_2=11$，還可以多賣。$Q_2=6$、$Q_2=3$：$MR_2$ 是 $-5$ 和 19，都不等於 3。
【單字】inverse demand curve：反需求線，把價格寫成數量的函數。constant marginal cost：固定的邊際成本。
【小心】直線需求 $P=a-bQ$ 的邊際收入是 $a-2bQ$，斜率要乘 2。價格是 $P_1=12$、$P_2=23$。`},
    {no: "21", ch: "市場失靈與資訊", q: R`There are only two people in an economy. Person A’s demand for a public good is $Q = 4 - P$ and person B’s demand is $Q = 9 - 2P$. The social benefit that 3 units of the public good can generate is`,
     opts: [R`3`, R`4`, R`7`, R`11`, R`unknown due to lack of information`], ans: "B",
     exp: R`【題意】只有兩個人。A 對公共財的需求是 $Q=4-P$，B 是 $Q=9-2P$。3 單位的公共財產生的社會利益是多少？
【理由】公共財大家一起用，所以把每個人願意付的價格「垂直」相加。$Q=3$ 時：
A：$P=4-3=1$
B：$P=\frac{9-3}2=3$
$$1+3=4$$
【其他選項】3：只算 B 的。7、11：都不是相加的結果。資訊不足：兩條需求都有給，可以算。
【單字】public good：公共財。social benefit：社會利益。
【小心】嚴格來說，4 是第 3 單位的「邊際」社會利益。如果算 3 單位的「總」利益，是需求線下的面積 $7.5+11.25=18.75$，選項沒有，所以題目要的是邊際的。`},
    {no: "22", ch: "市場失靈與資訊", q: R`People will continue to use a common property until the private marginal benefit from using it equals`,
     opts: [R`opportunity cost from using it`, R`the social marginal benefit from using it`, R`sum of individual costs of all users`, R`zero`, R`none of the above`], ans: "A",
     exp: R`【題意】大家會一直使用共有資源，直到使用它的私人邊際利益等於什麼？
【理由】每個人只比較自己的好處和自己的成本。自己的成本就是使用它的機會成本（花的時間、設備、放棄的其他工作）。私人邊際利益降到等於機會成本時，才會停止使用。
【其他選項】社會邊際利益、全部使用者的成本總和：使用的人不會考慮別人，這就是共有資源被過度使用的原因。零：只有完全不用花任何成本時才成立，是特例。
【單字】common property：共有資源。private marginal benefit：私人邊際利益。opportunity cost：機會成本。
【小心】不用付費不代表沒有成本。去湖邊釣魚不用錢，但時間也是成本。`},
    {no: "24", ch: "獨占", q: R`Consider a monopoly firm facing a market demand $P(Q) = 100 - Q$, where $Q$ refers to quantity of output and $P$ denotes the price. The marginal cost of the firm is fixed at 50. Which of the following is UNTRUE?`,
     opts: [R`The optimal quantity for the firm is 25`, R`The optimal price for the firm is 75`, R`The marginal revenue function is $MR(Q) = 100 - 2Q$`, R`The profit for the firm at the optimal point is 625`, R`None of the above`], ans: "E",
     exp: R`【題意】獨占廠商面對 $P=100-Q$，邊際成本固定是 50。哪個敘述「不對」？
【理由】1. $MR=100-2Q$。
2. $MR=MC$：$100-2Q=50$，$Q=25$。
3. $P=100-25=75$。
4. 利潤：$(75-50)\times25=625$。
四個敘述都對，所以沒有不對的，選以上皆非。
【其他選項】產量 25、價格 75、邊際收入 $100-2Q$、利潤 625：上面都算出來了，都是對的。
【單字】UNTRUE：不對的。marginal revenue：邊際收入。
【小心】問「哪個不對」時，None of the above 的意思是前面全部都對。利潤 625 是假設沒有固定成本。`},
    {no: "25", ch: "獨占性競爭與寡占", q: R`Suppose that a firm in a monopolistically competitive market has a constant marginal cost and it is making a positive profit in the short run. What will happen in the long-run equilibrium?`,
     opts: [R`The firm will keep producing the same quantity but earn zero profit`, R`The firm will produce zero units and earn zero profit`, R`The firm will produce more but earn zero profit`, R`The firm will produce less but earn a positive profit`, R`None of the above`], ans: "E",
     exp: R`【題意】獨占性競爭的廠商邊際成本固定，短期有正的利潤。長期均衡時會怎樣？
【理由】有利潤就會有新廠商加入，搶走一部分客人，原本廠商的需求線向左移，價格下降、「產量減少」，一直到利潤變成零。所以長期是「產量減少、利潤是零」，選項都沒有。
【其他選項】產量不變、利潤零：需求線左移，產量會減少。產量是零：利潤零不代表不生產。產量增加、利潤零：方向反了。產量減少、利潤還是正的：利潤還是正的，就會有人繼續加入。
【單字】monopolistically competitive：獨占性競爭的。long-run equilibrium：長期均衡。
【小心】這裡的零利潤是「經濟利潤」，已經包含機會成本，所以廠商還是願意留下來。`}
  ]
}))(String.raw);
