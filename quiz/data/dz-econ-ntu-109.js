(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-ntu-109", name: "台大 109", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "消費者行為", q: R`If an individual’s utility function is given by $U(x, y) = \sqrt{x \cdot y}$ and $I = 100$, $p_x = 1$, $p_y = 4$, his or her preferred consumption bundle $(x^*, y^*)$ will be:`,
     opts: [R`(20, 20).`, R`(50, 12.5).`, R`(40, 15).`, R`(60, 10).`, R`(80, 5).`], ans: "B",
     exp: R`【題意】效用是 $\sqrt{xy}$，所得 100，$x$ 一單位 1 元，$y$ 一單位 4 元。最想要的組合是哪一個？
【理由】$\sqrt{xy}=x^{1/2}y^{1/2}$，兩個次方一樣，所以兩種商品各花一半的錢：
$$x^*=\frac{50}1=50,\quad y^*=\frac{50}4=12.5$$
【其他選項】$(20,20)$、$(40,15)$、$(60,10)$、$(80,5)$ 都剛好花完 100 元，但 $xy$ 分別是 400、600、600、400，都比 625 小。
【單字】utility function：效用函數。consumption bundle：消費組合。
【小心】這五個選項都符合預算，所以不能只檢查錢有沒有花完，要比效用。`},
    {no: "2", ch: "消費者行為", q: R`An individual has a utility function for tennis rackets ($x$) and tennis balls ($y$) of the form $U(x, y) = \min(3x, y)$. His or her expenditure function is given by:`,
     opts: [R`$E = \left(\frac{p_x}{3} + p_y\right) U$.`, R`$E = \left(p_x + 3p_y\right) U$.`, R`$E = \left(3p_x + p_y\right) U$.`, R`$E = \left(p_x + \frac{p_y}{3}\right) U$.`, R`$E = \left(\frac{p_x + p_y}{3}\right) U$.`], ans: "A",
     exp: R`【題意】效用是 $\min(3x,y)$。要達到效用 $U$，最少要花多少錢（支出函數）？
【理由】取最小值，多出來的那一邊沒有用，所以兩邊相等：$3x=y=U$，也就是 $x=\frac U3$、$y=U$。代入支出：
$$E=p_x\cdot\frac U3+p_y\cdot U=\left(\frac{p_x}3+p_y\right)U$$
【其他選項】把 3 乘在 $p_x$ 或 $p_y$ 上的，都是比例弄反。只把 $p_y$ 除以 3 的，是把 $x$ 和 $y$ 對調了。兩個都除以 3 的，會讓 $y$ 只買 $\frac U3$，達不到效用 $U$。
【單字】expenditure function：支出函數，達到某個效用最少要花的錢。
【小心】$3x=y$ 的意思是 1 個 $x$ 配 3 個 $y$（一支球拍配三顆球）。`},
    {no: "3", ch: "消費者行為", q: R`Suppose that Romeo has the utility function $U = S_R^5 S_J^1$ and Juliet has the utility function $U = S_R^1 S_J^5$, where $S_R$ is Romeo’s spaghetti consumption and $S_J$ is Juliet’s. They have 48 units of spaghetti to divide between them.`,
     opts: [R`Juliet would want to give Romeo some spaghetti if she had more than 38 units of spaghetti.`, R`Romeo would want to give Juliet some spaghetti if he had more than 24 units of spaghetti.`, R`Romeo and Juliet would never disagree about how to divide the spaghetti.`, R`Romeo would want to give Juliet some spaghetti if he had more than 36 units of spaghetti.`, R`Juliet would want to give Romeo some spaghetti if she had more than 40 units of spaghetti.`], ans: "E",
     exp: R`【題意】Romeo 的效用是 $S_R^5S_J$，Juliet 的效用是 $S_RS_J^5$，兩個人都會在乎對方吃多少。義大利麵一共 48 單位，哪個敘述正確？
【理由】先找每個人心中最好的分法。Juliet 的次方是 1 和 5，總共 6 份，她希望自己拿 5 份：
$$S_J=\frac56\times48=40,\quad S_R=8$$
所以她手上超過 40 單位時，會想分一些給 Romeo。Romeo 剛好相反，希望自己拿 40，超過 40 才會想分給 Juliet。
【其他選項】Juliet 超過 38：門檻是 40，在 38 到 40 之間她還想要更多。Romeo 超過 24 或 36：他的門檻也是 40。兩人不會有爭執：一個想自己拿 40，另一個也想自己拿 40，總共才 48，一定會爭。
【單字】divide：分配。disagree：意見不同。
【小心】柯布－道格拉斯效用 $x^ay^b$，總量固定時，$x$ 分到 $\frac a{a+b}$。`},
    {no: "4", ch: "市場失靈與資訊", q: R`A small coffee company roasts coffee beans in its shop. The unroasted beans cost the company \$2 per pound. The marginal cost of roasting coffee beans is $(150 - 10q + q^2)/100$ dollars per pound when $q$ pounds are roasted. The smell of roasting beans imposes costs on the company’s neighbors. The total amount that neighbors would be willing to pay to have the shop stop roasting altogether is $0.05q^2$, where $q$ is the number of pounds being roasted. The company sells its output in a competitive market at \$4.50 per pound. What is the socially efficient amount of coffee for the company to roast?`,
     opts: [R`10 pounds.`, R`15 pounds.`, R`the square root of 10 pounds.`, R`45 pounds.`, R`none of the above.`], ans: "A",
     exp: R`【題意】咖啡店烘豆子。生豆每磅 2 元，烘豆的邊際成本是 $\frac{150-10q+q^2}{100}$，烘豆味道讓鄰居損失 $0.05q^2$。咖啡每磅賣 4.5 元。社會上最有效率的產量是多少？
【理由】效率的條件是價格＝社會邊際成本。社會邊際成本是三項相加：
1. 生豆：2。
2. 烘豆：$1.5-0.1q+0.01q^2$。
3. 外部邊際成本：$0.05q^2$ 微分，$0.1q$。
$$2+1.5-0.1q+0.01q^2+0.1q=3.5+0.01q^2$$
等於 4.5，$q^2=100$，$q=10$。
【其他選項】15 磅、45 磅：代進去社會邊際成本是 5.75 和 23.75，都比價格高。$\sqrt{10}$ 磅：把 $q^2=100$ 誤解成 $q^2=10$。
【單字】marginal cost：邊際成本。socially efficient：對整個社會有效率。
【小心】$0.05q^2$ 是鄰居的「總」損失，要先微分才是邊際的。生豆的 2 元也不能漏。`},
    {no: "5", ch: "市場失靈與資訊", q: R`A firm hires two kinds of workers, alphas and betas. The population at large has equal number of alphas and betas. One can’t tell a beta from an alpha by looking at her, but an alpha will produce \$3,000 worth of output per month and a beta will produce \$2,500 worth of output in a month. The firm decides to distinguish alphas from betas by having workers take an examination. A worker will be paid \$3,000 if she gets at least 60 answers right and \$2,500 otherwise. For each question that they get right on the exam, alphas have to spend 1/2 hour studying and betas have to spend 1 hour. For either type, an hour’s studying is as bad as giving up \$20 of income per month. This scheme leads to`,
     opts: [R`a separating equilibrium where alphas score 60 and betas score 0.`, R`a pooling equilibrium where alphas score 60 and betas score 0.`, R`a pooling equilibrium where everybody scores 60.`, R`a pooling equilibrium where everybody scores 0.`, R`a separating equilibrium where everybody scores 60.`], ans: "D",
     exp: R`【題意】公司分不出能力高的 alpha（每月產出 3,000 元）和能力低的 beta（2,500 元），所以用考試分辨：答對 60 題以上領 3,000 元，不然領 2,500 元。每答對一題，alpha 要讀半小時，beta 要讀一小時，讀一小時等於損失 20 元。結果會怎樣？
【理由】考到 60 題可以多領 500 元。
alpha 的成本：$60\times0.5\times20=600$ 元。
beta 的成本：$60\times1\times20=1200$ 元。
兩種人的成本都比 500 元高，所以沒有人要讀書，大家都考 0 分。大家的選擇一樣，叫混同均衡（pooling）。
【其他選項】alpha 考 60、beta 考 0：要 alpha 的成本低於 500 才會發生，而且那叫分離均衡，不是混同。大家都考 60：成本太高，不划算。
【單字】separating equilibrium：分離均衡，不同類型做不同選擇。pooling equilibrium：混同均衡，大家選一樣。
【小心】訊號有用的條件是「能力高的人划算、能力低的人不划算」，這題連能力高的人都不划算。`},
    {no: "6", ch: "消費者行為", q: R`Suppose two individuals in an exchange economy have identical utility functions given by $U = x^{1/2} y^{1/2}$. Person A has an endowment of $x = 9$, $y = 8$, person B has one of $x = 16$, $y = 2$. The price ratio that will prevail in equilibrium is:`,
     opts: [R`$p_x/p_y = 2.5$`, R`$p_x/p_y = 1$`, R`$p_x/p_y = 0.4$`, R`$p_x/p_y = 0.125$`, R`$p_x/p_y = 0.5$`], ans: "C",
     exp: R`【題意】兩個人的效用都是 $x^{1/2}y^{1/2}$。A 有 $(9,8)$，B 有 $(16,2)$。交換之後的均衡價格比 $\frac{p_x}{p_y}$ 是多少？
【理由】兩個人的偏好一樣，而且只看 $x$ 和 $y$ 的比例，所以均衡時每個人的 $\frac yx$ 都等於整個社會的比例。社會一共有 $x=25$、$y=10$。邊際替代率是 $\frac yx$，等於價格比：
$$\frac{p_x}{p_y}=\frac yx=\frac{10}{25}=0.4$$
【其他選項】2.5：上下弄反。1：兩種東西一樣多才會是 1。0.125：只看 B 的 $\frac2{16}$。0.5：不符合總量。
【單字】exchange economy：交換經濟。endowment：原本擁有的東西。prevail：出現。
【小心】比較少的東西比較貴：$y$ 比 $x$ 少，所以 $p_y$ 比較高，比值小於 1。`},
    {no: "7", ch: "消費者行為", q: R`In an isolated mountain village, the only crop is corn. Villagers plan for two time periods. In the first time period each villager will harvest 100 bushels. In the second time period, no corn will be harvested. There is no trade with the rest of the world and no stocks of corn remain from before the first period. Corn can be stored from one time period to the next, but rats eat 25% of what is stored. The villagers all have Cobb-Douglas utility functions $U(C_1, C_2) = C_1 C_2$ and can allocate their own corn between consumption and storage as they wish. If the introduction of cats to the village reduces the rats’ predations to 10% of what is stored,`,
     opts: [R`consumption in the first time period will not change.`, R`villagers will consume 5% more corn in each time period.`, R`consumption in the first time period will increase but by less than 5%.`, R`consumption in the second time period will not change.`, R`consumption in the first time period will decrease.`], ans: "A",
     exp: R`【題意】村民第一期收成 100，第二期沒有收成，可以把玉米存到第二期，但老鼠會吃掉 25%。效用是 $C_1C_2$。養貓之後老鼠只吃 10%，消費會怎麼變？
【理由】存 1 單位，第二期剩下 $s$ 單位（$s$ 從 0.75 變 0.9）。限制是 $C_2=s(100-C_1)$，效用是
$$C_1\cdot s(100-C_1)$$
$s$ 只是乘在前面的倍數，不影響最好的 $C_1$，永遠是 50。所以第一期消費不變。
【其他選項】兩期都多 5%、第一期增加一點、第一期減少：第一期都是 50，不會變。第二期不變：第二期從 $50\times0.75=37.5$ 變成 $50\times0.9=45$，增加了。
【單字】harvest：收成。predation：被吃掉。storage：儲存。
【小心】柯布－道格拉斯效用會固定花一半的「資源」在第一期。替代效果（存起來更划算）和所得效果（變有錢了）剛好抵消。`},
    {no: "8", ch: "市場失靈與資訊", q: R`A group of 9 consumers are trying to decide whether to connect to a new communications network. Consumer 1 is of type 1, consumer 2 of type 2, consumer 3 of type 3, and so on. Each consumer’s willingness to pay to belong to the network is proportional to the number of consumers who belong. The willingness to pay of a type $n$ consumer is equal to $k \times n$, where $k$ is the number of consumers who belong. What is the highest price at which 7 consumers could all connect to the network and either make a profit or at least break even?`,
     opts: [R`\$23`, R`\$19`, R`\$18`, R`\$26`, R`\$21`], ans: "E",
     exp: R`【題意】9 個消費者考慮要不要加入通訊網路。第 $n$ 型的人願意付 $k\times n$，$k$ 是加入的人數。要讓 7 個人都加入而且不虧，價格最高是多少？
【理由】願意付最多的 7 個人是第 3 型到第 9 型。7 個人加入時 $k=7$，裡面願意付最少的是第 3 型：
$$7\times3=21$$
價格最高是 21 元，再高第 3 型就會退出。
【其他選項】18、19：第 3 型還有剩，價格還可以再高。23、26：超過 21，第 3 型會退出，就不到 7 個人了。
【單字】willingness to pay：願意付的最高價格。break even：不賺不賠。
【小心】不是取第 1 型到第 7 型。加入的一定是願意付最多的那群人。這種「越多人用越有價值」叫網路外部性。`},
    {no: "9", ch: "彈性", q: R`Assume the supply curve for diapers is a typical, upward-sloping straight line, and the demand curve for diapers is a typical, downward-sloping straight line. Suppose the equilibrium quantity in the market for diapers is 1,000 per month when there is no tax. Then a tax of \$0.50 per diaper is imposed. The effective price paid by buyers increases from \$1.50 to \$1.90 and the effective price received by sellers falls from \$1.50 to \$1.40. The government’s tax revenue amounts to \$475 per month. Which of the following statements is correct?`,
     opts: [R`After the tax is imposed, the equilibrium quantity of diapers is 900 per month.`, R`The demand for diapers is more elastic than the supply of diapers.`, R`The deadweight loss of the tax is \$12.50.`, R`The tax causes a decrease in consumer surplus of \$380.`, R`none of the above.`], ans: "C",
     exp: R`【題意】尿布市場原本數量 1,000，課每片 0.5 元的稅後，買方付的價格從 1.5 漲到 1.9，賣方收到的從 1.5 降到 1.4，稅收是 475 元。哪個敘述正確？
【理由】先用稅收算出稅後數量：$475\div0.5=950$。供需都是直線，無謂損失是三角形：
$$\frac12\times0.5\times(1000-950)=12.5$$
【其他選項】稅後數量 900：是 950。需求比供給有彈性：買方多付 0.4、賣方少收 0.1，買方負擔比較多，所以需求比較沒有彈性。消費者剩餘減少 380：380 只是買方繳的稅（$0.4\times950$），還要加上三角形 $\frac12\times0.4\times50=10$，一共 390。
【單字】effective price：實際付出或收到的價格。deadweight loss：無謂損失。tax revenue：稅收。
【小心】剩餘的減少＝稅的部分＋無謂損失的部分，不要漏掉三角形。`},
    {no: "10", ch: "獨占性競爭與寡占", q: R`Pat and Joe are playing a game. The rules of the game are simple. Pat is given \$100. He can either give it to Joe or keep it for himself. If he keeps it for himself, \$50 will be taken back and the remaining will be split between them. If he gives it to Joe, Joe can either divide it into two equal parts or keep it for himself. If he divides it into two equal parts, each of them will get \$50. If he does not split the money, he will get the entire amount. Which of the following is likely to happen in this case?`,
     opts: [R`Pat will give the money to Joe.`, R`Joe will keep the money for himself.`, R`A socially inefficient equilibrium will occur.`, R`Multiple equilibria will occur.`, R`none of the above.`], ans: "C",
     exp: R`【題意】Pat 拿到 100 元。他自己留著，會被收回 50 元，剩下的兩人平分。他把錢給 Joe，Joe 可以平分（各 50），也可以全部自己拿走。結果最可能是什麼？
【理由】從後面往前推。Joe 拿到錢時，平分得 50、全拿得 100，他會全拿，Pat 得 0。Pat 預先想到，就會自己留著，兩個人各拿 25 元。一共只有 50 元，比原本可以有的 100 元少，是沒有效率的均衡。
【其他選項】Pat 會把錢給 Joe：給了他會拿 0，不如留著拿 25。Joe 會把錢留下來：這是 Joe 拿到錢時的打算，但 Pat 根本不會給他，所以不會發生。多重均衡：每一步都有唯一最好的選擇，只有一個均衡。
【單字】remaining：剩下的。split：平分。socially inefficient：對社會沒有效率。
【小心】有先後順序的賽局，要從最後一個人開始往回推（逆向歸納）。`},
    {no: "11", ch: "獨占性競爭與寡占", q: R`Suppose the point of tangency that characterizes long-run equilibrium for a monopolistically competitive firm occurs at $Q_1$ units of output. This level of output, $Q_1$,`,
     opts: [R`exceeds the level of output at which marginal revenue equals marginal cost.`, R`exceeds the level of output at which marginal cost equals average total cost.`, R`falls short of the level of output at which price equals marginal cost.`, R`exceeds the firm’s efficient scale of output.`, R`none of the above.`], ans: "C",
     exp: R`【題意】獨占性競爭廠商長期均衡時，需求線和平均成本線相切在產量 $Q_1$。關於 $Q_1$，哪個正確？
【理由】獨占性競爭的需求線是負斜率，$MR<P$。廠商生產在 $MR=MC$，所以在 $Q_1$ 時 $P>MC$。價格等於邊際成本的產量在更右邊，$Q_1$ 比它少。
【其他選項】超過 $MR=MC$ 的產量：$Q_1$ 就是 $MR=MC$ 的產量，不會超過。超過 $MC=ATC$ 的產量、超過效率規模：需求線是負斜率，切點一定在平均成本線往下降的那一段，還沒到最低點，所以是「不到」，不是超過。
【單字】tangency：相切。falls short of：不到。efficient scale：效率規模，平均成本最低的產量。
【小心】這叫「超額產能」：獨占性競爭長期的產量比平均成本最低的產量少。`},
    {no: "12", ch: "完全競爭", q: R`In the short run, a market consists of 100 identical firms. The market price is \$6, and the total cost to each firm of producing various levels of output is given in the table below. What will total quantity supplied be in the market?
| Output | Total Cost |
| 0 | \$1 |
| 1 | \$7 |
| 2 | \$12 |
| 3 | \$21 |
| 4 | \$32 |
| 5 | \$45 |`,
     opts: [R`100 units`, R`200 units`, R`300 units`, R`400 units`, R`500 units`], ans: "B",
     exp: R`【題意】市場有 100 家一樣的廠商，價格是 6 元，表格是每家的總成本。市場總供給量是多少？
【理由】算每多生產一單位的邊際成本：第 1 單位 $7-1=6$，第 2 單位 $12-7=5$，第 3 單位 $21-12=9$。價格 6 元，第 1、2 單位都值得生產，第 3 單位成本 9 元不值得，所以每家生產 2 單位，利潤是 $12-12=0$。100 家就是 200 單位。
【其他選項】100：只生產 1 單位利潤是 $6-7=-1$，不如 2 單位。300、400、500：第 3 單位以後的邊際成本都比 6 高。
【單字】identical：一樣的。short run：短期。total quantity supplied：總供給量。
【小心】產量 0 的總成本是 1，是固定成本。不生產會虧 1 元，生產 2 單位剛好不虧，所以要生產。`},
    {no: "13", ch: "市場失靈與資訊", q: R`The table below shows the preferences of three neighbors regarding the number of security guards they need to guard their locality.
| Voters | Most Preferred | In Between | Least Preferred |
| Joseph | 2 | 6 | 4 |
| Catherine | 4 | 2 | 6 |
| Bob | 6 | 4 | 2 |
Which of the following is true?`,
     opts: [R`The society takes a unanimous decision to employ 6 security guards.`, R`The cumulative preference in this situation does not guarantee transitivity.`, R`The voters prefer 2 guards over 4 guards, when asked to choose between employing either 2 or 4 guards.`, R`The voters prefer 4 guards over 6 guards, when asked to choose between employing either 4 or 6 guards.`, R`none of the above.`], ans: "B",
     exp: R`【題意】三個鄰居對保全人數（2、4、6 人）的喜好順序不同，用多數決投票，哪個敘述是對的？
【理由】兩兩投票：
2 對 4：Joseph 選 2，Catherine 和 Bob 選 4，4 贏。
4 對 6：Catherine 選 4，Joseph 和 Bob 選 6，6 贏。
2 對 6：Bob 選 6，Joseph 和 Catherine 選 2，2 贏。
結果是 4 贏 2、6 贏 4、2 又贏 6，繞成一圈。每個人的喜好都有一致的順序，加總後卻沒有，也就是不符合遞移性。
【其他選項】全體一致選 6 人：三個人的第一名都不同。2 贏過 4：是 4 贏。4 贏過 6：是 6 贏。
【單字】unanimous：全體一致的。cumulative preference：加總起來的偏好。transitivity：遞移性，A 勝 B、B 勝 C，則 A 勝 C。
【小心】這叫投票矛盾（康多塞矛盾）。投票的順序不同，最後的結果就不同。`},
    {no: "14", ch: "國際貿易與金融", q: R`If Taiwan’s central bank wants to keep the NT dollar undervalued against the US dollar, what can it do?
• (I) buys the NT dollar and sells the US dollar
• (II) buys the US dollar and sells the NT dollar
• (III) raises the interest rate
• (IV) lowers the interest rate`,
     opts: [R`(I) and (III)`, R`(I) and (IV)`, R`(II) and (III)`, R`(II) and (IV)`, R`none of the above`], ans: "D",
     exp: R`【題意】台灣的中央銀行想讓新台幣對美元維持「低估」，可以怎麼做？
【理由】要讓新台幣便宜，就要增加新台幣的供給、增加美元的需求：
賣新台幣、買美元（II）。
降低利率（IV）：台灣利率低，資金會流出去，新台幣的需求減少，也會貶值。
【其他選項】買新台幣、賣美元（I）：會讓新台幣升值。提高利率（III）：會吸引資金流入，新台幣升值。所以有 I 或 III 的組合都不對。
【單字】undervalued：價值被低估。
【小心】賣新台幣、買美元的時候，外匯存底會增加。`},
    {no: "15", ch: "所得決定與政策", q: R`If a \$15 billion reduction in taxation produces a change of \$20 billion in output, the value of the government taxation multiplier is ______.`,
     opts: [R`0.25`, R`1/3`, R`5`, R`35`, R`none of the above`], ans: "E",
     exp: R`【題意】減稅 150 億，產出增加 200 億。租稅乘數是多少？
【理由】租稅乘數＝產出的變動 ÷ 稅的變動：
$$\frac{20}{-15}=-\frac43$$
就算不看負號也是 $\frac43$，選項都沒有，所以是以上皆非。
【其他選項】0.25 和 $\frac13$：都不是 20 ÷ 15。5：是 20 減 15，乘數不是用減的。35：是兩個數相加。
【單字】reduction in taxation：減稅。multiplier：乘數。
【小心】稅和產出的方向相反（減稅、產出增加），所以租稅乘數是負的。`},
    {no: "16", ch: "所得決定與政策", q: R`Multipliers amplify an initial shock. When do multiplier effects take place?`,
     opts: [R`During recessions only`, R`During expansions only`, R`During both recessions and expansions`, R`During both recessions and expansions, but only if the economy is not at full employment`, R`During both recessions and expansions, but only if the inflation rate is positive`], ans: "C",
     exp: R`【題意】乘數會把一開始的衝擊放大。乘數效果什麼時候會發生？
【理由】乘數的原理是「一個人的支出是另一個人的所得」。支出增加，會一輪一輪帶動更多支出。支出減少，也會一輪一輪減少。所以擴張和衰退都會發生。
【其他選項】只在衰退、只在擴張：只講了一半。要在未達充分就業時、要在通膨率是正的時候：題目說的是放大「衝擊」這個原理，課本沒有加上這些條件。
【單字】amplify：放大。initial shock：一開始的衝擊。recession：衰退。expansion：擴張。
【小心】選「未達充分就業」也有人主張，因為充分就業時多出來的支出主要會變成物價上漲。這題問的是一般原理，所以選沒有加條件的。`},
    {no: "17", ch: "貨幣與金融市場", q: R`Suppose that the money supply increases by 20 percent. What does the quantity theory of money tell us must happen to real GDP?`,
     opts: [R`It must increase by more than 20 percent`, R`It must increase by less than 20 percent`, R`It must increase by exactly 20 percent`, R`It won’t change at all`, R`none of the above`], ans: "D",
     exp: R`【題意】貨幣供給增加 20%。根據貨幣數量學說，實質 GDP 會怎樣？
【理由】貨幣數量學說是 $MV=PY$。它假設流通速度 $V$ 固定，實質產出 $Y$ 由生產要素和技術決定，不受貨幣影響。所以 $M$ 增加 20%，只有物價 $P$ 增加 20%，實質 GDP 完全不變。
【其他選項】實質 GDP 增加超過、低於或剛好 20%：會增加 20% 的是「名目」GDP（$PY$），不是實質 GDP。
【單字】quantity theory of money：貨幣數量學說。real GDP：實質 GDP。
【小心】看清楚題目問實質還是名目。問名目 GDP 的話，答案是剛好增加 20%。`},
    {no: "18", ch: "所得決定與政策", q: R`If the central bank did not follow the Taylor principle, an increase in inflation would lead to a decrease in ______.`,
     opts: [R`the nominal interest`, R`the real interest rate`, R`aggregate output`, R`all of the above`, R`none of the above`], ans: "B",
     exp: R`【題意】如果中央銀行沒有遵守泰勒原則，通膨上升會讓什麼下降？
【理由】泰勒原則是：通膨上升 1 個百分點，名目利率要上升「超過」1 個百分點，實質利率才會上升。沒有遵守，名目利率升得比通膨少：
$$\text{實質利率}=\text{名目利率}-\text{通膨率}$$
實質利率就會下降。
【其他選項】名目利率：可能還是有上升，只是不夠多。總產出：實質利率下降會刺激支出，產出不會因此減少。以上皆是：前面兩個不對。
【單字】Taylor principle：泰勒原則。nominal interest：名目利率。real interest rate：實質利率。
【小心】實質利率下降會讓支出增加、通膨更高，所以泰勒原則是讓通膨穩定的條件。`},
    {no: "19", ch: "貨幣與金融市場", q: R`The classical dichotomy states that`,
     opts: [R`money is superneutral`, R`goods markets are separated from labor markets`, R`demand is separate from supply`, R`real markets determine nominal outcomes, not the reverse`, R`none of the above`], ans: "D",
     exp: R`【題意】古典二分法說的是什麼？
【理由】古典二分法把變數分成「實質」和「名目」兩類。實質變數（產出、就業、實質利率）由實質市場決定，貨幣只影響物價這類名目變數。所以影響的方向是從實質到名目，名目不會反過來影響實質。
【其他選項】貨幣超中立：講的是貨幣「成長率」不影響實質變數，是更強的另一個主張。商品市場和勞動市場分開、需求和供給分開：二分法分的是實質和名目，不是這些市場。
【單字】classical dichotomy：古典二分法。superneutral：超中立。nominal outcomes：名目的結果。
【小心】這個選項的文字不夠精確，因為名目變數也要看貨幣數量。重點是後半句「not the reverse」：名目不會影響實質。`},
    {no: "21", ch: "所得決定與政策", q: R`Which of the following statements are the implications of the Ricardian equivalence theorem?
• (I) government debt policy must be handled correctly for the economy to prosper.
• (II) the amounts of government spending are not neutral.
• (III) an increase in government spending has no effect on the economy, as long as there is an equal change in taxes.
• (IV) the timing of taxes collected by the government is neutral.`,
     opts: [R`(II) and (III)`, R`(I) and (III)`, R`(II) and (IV)`, R`(III) and (IV)`, R`none of the above`], ans: "C",
     exp: R`【題意】哪些是李嘉圖等價定理的意思？
【理由】李嘉圖等價說：政府支出固定時，現在課稅或先借錢以後再課稅，結果一樣，因為大家知道將來要還，會先把錢存起來。
（IV）課稅的「時間」是中立的：就是這個定理。
（II）政府支出的「數量」不是中立的：支出多少，會影響大家一輩子要繳的稅，所以有影響。
【其他選項】（I）政府債務要好好處理經濟才會好：定理說借債或課稅沒有差，剛好相反。（III）支出增加、稅也同額增加，就沒有影響：支出改變就會有影響。
【單字】Ricardian equivalence：李嘉圖等價。timing：時間點。neutral：中立，沒有影響。
【小心】定理說的是「怎麼籌錢」沒差，不是「花多少」沒差。`},
    {no: "22", ch: "所得決定與政策", q: R`[Questions 22-25]
Consider a consumer that lives for two periods (time $t$ and $t + 1$). In the first period she receives an endowment of 4 units and in the second period an endowment of 10 units. At the beginning of the first period the consumer does not own any assets (i.e., $b_t = 0$). The interest rate at which the consumer can borrow or save is $r$. The budget constraints are
$c_t + b_{t+1} = y_t$, $c_{t+1} = y_{t+1} + (1 + r) b_{t+1}$
Assume that the preferences of the consumer are given by
$U(c_t, c_{t+1}) = \log c_t + \beta \log c_{t+1}$, $\beta \in [0, 1]$.
Under what condition will the consumer be a borrower in the first period?`,
     opts: [R`$\frac{\beta}{1+r} > 2.5$`, R`$\frac{1+r}{\beta} > 2.5$`, R`$(1 + r) > 2.5$`, R`$\beta(1 + r) > 2.5$`, R`none of the above`], ans: "E",
     exp: R`【題意】消費者活兩期，第一期所得 4，第二期所得 10，利率 $r$，效用是 $\log c_t+\beta\log c_{t+1}$。什麼條件下，第一期會借錢？
【理由】1. 最好的安排符合尤拉方程式：
$$c_{t+1}=\beta(1+r)c_t$$
2. 剛好不借不存時 $c_t=4$、$c_{t+1}=10$，這時 $\beta(1+r)=\frac{10}4=2.5$。
3. 會借錢，就是想在第一期消費超過 4，也就是利率不夠高：
$$\beta(1+r)<2.5$$
選項都沒有這個條件，所以是以上皆非。
【其他選項】$\beta(1+r)>2.5$：方向反了，這時會存錢。$\frac{\beta}{1+r}>2.5$、$\frac{1+r}{\beta}>2.5$：式子不對，$\beta$ 和 $1+r$ 應該相乘。$(1+r)>2.5$：漏掉 $\beta$，方向也反了。
【單字】endowment：稟賦，這裡是每期的所得。borrower：借錢的人。
【小心】$\beta$ 越大越有耐心、$r$ 越高存錢越划算，兩個都會讓人存錢，所以借錢的條件是「小於」。`},
    {no: "23", ch: "所得決定與政策", q: R`[Questions 22-25]
Consider a consumer that lives for two periods (time $t$ and $t + 1$). In the first period she receives an endowment of 4 units and in the second period an endowment of 10 units. At the beginning of the first period the consumer does not own any assets (i.e., $b_t = 0$). The interest rate at which the consumer can borrow or save is $r$. The budget constraints are
$c_t + b_{t+1} = y_t$, $c_{t+1} = y_{t+1} + (1 + r) b_{t+1}$
Assume that the preferences of the consumer are given by
$U(c_t, c_{t+1}) = \log c_t + \beta \log c_{t+1}$, $\beta \in [0, 1]$.
A Keynesian consumption function is given by
$c_t = 0.9 y_t$
Which of the following statements are true?
• (I) The marginal propensity to consume (MPC) in this model is always smaller than the MPC in the Keynesian model.
• (II) In the Keynesian consumption function, a consumer always save a fixed fraction of her current income.
• (III) The consumption function in this model is consistent with the Keynesian consumption function.`,
     opts: [R`(I) only`, R`(II) only`, R`(I) and (II)`, R`(I) and (II) and (III)`, R`none of the above`], ans: "B",
     exp: R`【題意】凱因斯消費函數是 $c_t=0.9y_t$。和上面的兩期模型比較，哪些敘述是對的？
【理由】兩期模型的第一期消費是
$$c_t=\frac1{1+\beta}\left(y_t+\frac{y_{t+1}}{1+r}\right)$$
（I）這個模型的 MPC 一定比 0.9 小：MPC 是 $\frac1{1+\beta}$。$\beta$ 很小時（小於 $\frac19$）會超過 0.9，所以「一定」不對。
（II）凱因斯的消費者固定存現在所得的 10%，對。
（III）兩個消費函數一致：兩期模型的消費還要看未來所得，凱因斯的只看現在所得，不一致。
只有（II）對。
【其他選項】包含（I）或（III）的組合都不對。
【單字】marginal propensity to consume：邊際消費傾向，所得多 1 元會多消費多少。fraction：比例。
【小心】看到 always 要找反例。$\beta$ 的範圍是 0 到 1，要連很小的值也檢查。`},
    {no: "24", ch: "所得決定與政策", q: R`[Questions 22-25]
Consider a consumer that lives for two periods (time $t$ and $t + 1$). In the first period she receives an endowment of 4 units and in the second period an endowment of 10 units. At the beginning of the first period the consumer does not own any assets (i.e., $b_t = 0$). The interest rate at which the consumer can borrow or save is $r$. The budget constraints are
$c_t + b_{t+1} = y_t$, $c_{t+1} = y_{t+1} + (1 + r) b_{t+1}$
Assume that the preferences of the consumer are given by
$U(c_t, c_{t+1}) = \log c_t + \beta \log c_{t+1}$, $\beta \in [0, 1]$.
Suppose that the consumer faces a liquidity constraint, which means that she can save but is unable to borrow in the first-period. Which of the following statements are true?
• (I) The optimal second-period consumption will be 10 units.
• (II) There will be a welfare loss.
• (III) There will be a kink in the budget constraint line.`,
     opts: [R`(I) only`, R`(II) only`, R`(I) and (II)`, R`(I) and (II) and (III)`, R`none of the above`], ans: "D",
     exp: R`【題意】假設消費者第一期可以存錢，但是不能借錢（流動性限制）。哪些敘述是對的？
【理由】題目的意思是這個限制真的綁住他，也就是他本來想借錢。
（I）不能借，只好第一期消費 4、第二期消費 10，對。
（II）不能選原本最想要的組合，效用下降，有福利損失，對。
（III）預算線在 $(4,10)$ 的地方斷掉：左邊可以存錢，右邊不能借，形成一個轉折點，對。
【其他選項】只選一個或兩個的，都漏掉了正確的敘述。
【單字】liquidity constraint：流動性限制，不能借錢。welfare loss：福利損失。kink：轉折點。
【小心】如果消費者本來就想存錢，（I）和（II）就不成立。題目沒有寫清楚，要從下一題的「liquidity constrained」看出他是想借錢的人。`},
    {no: "25", ch: "所得決定與政策", q: R`[Questions 22-25]
Consider a consumer that lives for two periods (time $t$ and $t + 1$). In the first period she receives an endowment of 4 units and in the second period an endowment of 10 units. At the beginning of the first period the consumer does not own any assets (i.e., $b_t = 0$). The interest rate at which the consumer can borrow or save is $r$. The budget constraints are
$c_t + b_{t+1} = y_t$, $c_{t+1} = y_{t+1} + (1 + r) b_{t+1}$
Assume that the preferences of the consumer are given by
$U(c_t, c_{t+1}) = \log c_t + \beta \log c_{t+1}$, $\beta \in [0, 1]$.
Continue to assume that the consumer is liquidity constrained in the first-period. Furthermore, assume $\beta = 1$ and $r = 0$. Suppose that the income in the first period increases by a small number $\epsilon$ (while the income in the second period remains unchanged). What is the marginal propensity to consume for the consumer faced by borrowing constraint.`,
     opts: [R`0.5`, R`1`, R`0`, R`0.9`, R`none of the above`], ans: "B",
     exp: R`【題意】消費者第一期還是不能借錢，$\beta=1$、$r=0$。第一期所得增加一點點 $\epsilon$，第二期不變。他的邊際消費傾向是多少？
【理由】沒有限制時，他想把兩期平均，每期消費 $\frac{4+10}2=7$。但是他只有 4 而且不能借，所以第一期的錢全部花掉。多拿到 $\epsilon$，還是不到 7，也會全部花掉，MPC 是 1。
【其他選項】0.5：這是沒有借錢限制時的答案，多的錢會平均分到兩期。0：代表全部存起來，但他現在正缺錢。0.9：是上面凱因斯消費函數的數字。
【單字】borrowing constraint：借錢的限制。marginal propensity to consume：邊際消費傾向。
【小心】借不到錢的人，多拿到的錢會馬上花掉。這就是發現金給低所得家庭，刺激消費比較有效的原因。`}
  ]
}))(String.raw);
