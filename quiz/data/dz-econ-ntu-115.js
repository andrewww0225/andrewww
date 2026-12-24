(R => QUIZ.register({
  zone: "dazhuan", group: "dz-econ", groupName: "經濟學", id: "dz-econ-ntu-115", name: "台大 115", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "完全競爭", q: R`In a perfectly competitive market, suppose each firm’s average total cost function and marginal cost function respectively follow:
$ATC(Q) = Q + 20/Q$
where Q refers to quantity. What is the quantity at the shutdown point?`,
     opts: [R`0`, R`5`, R`6`, R`10`, R`There is no shutdown point`], ans: "A",
     exp: R`【題意】完全競爭市場裡，每家廠商的平均總成本是 $ATC(Q)=Q+\frac{20}Q$。歇業點的產量是多少？
【理由】1. 總成本是 $TC=Q\times ATC=Q^2+20$，固定成本是 20，變動成本是 $Q^2$。
2. 平均變動成本 $AVC=\frac{Q^2}Q=Q$。
3. 歇業點是 AVC 的最低點。AVC 等於 $Q$，產量越少越低，最低在 $Q=0$。
【其他選項】5、6、10：都不是 AVC 的最低點。沒有歇業點：AVC 的最低點就在 $Q=0$，價格只要大於 0，廠商都會生產。
【單字】average total cost：平均總成本。shutdown point：歇業點。
【小心】歇業點看 AVC，損益兩平點才看 ATC。
【原卷】題目說給了平均總成本和邊際成本兩個函數，但只印出平均總成本。邊際成本可以自己算：$MC=2Q$。`},
    {no: "2", ch: "完全競爭", q: R`[b]第 1 題：[/b]In a perfectly competitive market, suppose each firm’s average total cost function and marginal cost function respectively follow:
$ATC(Q) = Q + 20/Q$
where Q refers to quantity. What is the quantity at the shutdown point?
[b]第 2 題：[/b]Following the previous question, if the market price is 6, what is the firm’s maximized profit?`,
     opts: [R`9`, R`-9`, R`11`, R`-11`, R`None of the above`], ans: "D",
     exp: R`【題意】承第 1 題，市場價格是 6，廠商的最大利潤是多少？
【理由】1. $TC=Q^2+20$，$MC=2Q$。完全競爭讓 $P=MC$：
$$6=2Q\ \Rightarrow\ Q=3$$
2. 利潤：
$$6\times3-(3^2+20)=18-29=-11$$
【其他選項】9：忘了減固定成本 20，$18-9=9$。−9 和 11：正負號或計算弄錯。None：−11 是對的。
【單字】maximized profit：最大利潤。
【小心】虧 11 元還是要生產，因為不生產會虧掉全部的固定成本 20 元。「最大利潤」可以是負的。`},
    {no: "3", ch: "市場失靈與資訊", q: R`The “no-fault unilateral divorce laws” that swept the United States in the 1970s allowed a married person to get divorced without the consent of their spouse, a departure from previous practice based on mutual consent. Suppose in 1970s the probability that any married individual preferred to divorce is 40%, and this figure was not affected by the law changes. We do not know whether a married couple could bargain (that is, trade with each other) over the divorce decision, but we are certain that the formation of marriages is independent of subsequent divorce preference. Also, in the absence of transactions costs, the probability that a married couple with only one divorce-preferred partner ended up with a divorce is 50%. If within-couple bargaining was possible and has no transactions costs, what is the divorce rate before the law change?`,
     opts: [R`12%`, R`16%`, R`40%`, R`64%`, R`None of the above`], ans: "C",
     exp: R`【題意】1970 年代美國改成「一方想離婚就可以離」，以前要兩個人都同意。每個已婚的人想離婚的機率是 40%，而且夫妻兩人是獨立的。沒有交易成本時，只有一方想離婚的夫妻，最後離婚的機率是 50%。如果夫妻可以協商而且沒有交易成本，修法「前」的離婚率是多少？
【理由】1. 兩人都想離：$0.4\times0.4=0.16$，一定離婚。
2. 只有一人想離：$2\times0.4\times0.6=0.48$，協商後有一半離婚，就是 0.24。
3. 兩人都不想離：不會離婚。
加起來 $0.16+0.24=0.40$，也就是 40%。
【其他選項】16%：這是不能協商時的答案，只算兩人都想離的。64%：這是修法後、不能協商時的答案。12%：不是任何情況的答案。
【單字】unilateral：單方面的。consent：同意。bargain：協商。transaction costs：交易成本。
【小心】這是寇斯定理的應用：可以協商而且沒有交易成本時，法律怎麼規定不影響結果，修法前後都是 40%。`},
    {no: "4", ch: "市場失靈與資訊", q: R`[b]第 3 題：[/b]The “no-fault unilateral divorce laws” that swept the United States in the 1970s allowed a married person to get divorced without the consent of their spouse, a departure from previous practice based on mutual consent. Suppose in 1970s the probability that any married individual preferred to divorce is 40%, and this figure was not affected by the law changes. We do not know whether a married couple could bargain (that is, trade with each other) over the divorce decision, but we are certain that the formation of marriages is independent of subsequent divorce preference. Also, in the absence of transactions costs, the probability that a married couple with only one divorce-preferred partner ended up with a divorce is 50%. If within-couple bargaining was possible and has no transactions costs, what is the divorce rate before the law change?
[b]第 4 題：[/b]Following the previous question, if within-couple bargaining was impossible, calibrate the divorce rate after the law changes.`,
     opts: [R`12%`, R`16%`, R`40%`, R`64%`, R`None of the above`], ans: "D",
     exp: R`【題意】承第 3 題，如果夫妻「不能」協商，修法「後」的離婚率是多少？
【理由】修法後，只要有一個人想離就會離婚。先算兩個人都不想離的機率：
$$0.6\times0.6=0.36$$
所以離婚率是 $1-0.36=0.64$，也就是 64%。
【其他選項】16%：這是修法前（要兩人都同意）的答案。40%：這是可以協商時的答案。12%：不是任何情況的答案。
【單字】calibrate：（用數字）算出來。
【小心】「至少一個人想離」用 1 減「兩個人都不想離」最快。不能協商時，法律就會影響結果：從 16% 變成 64%。`},
    {no: "5", ch: "供給與需求", q: R`The flagship university offers 1,000 parking lots for students. The demand is $P = 550 - Q/10$, where $Q$ is the quantity demanded and $P$ is the rent. If there is no intervention, the equilibrium rent will be 450. However, criticism surged online stating that the university's parking rent is too high, likening the school to an unscrupulous landlord. Under pressure, the university sets the rent at 50. Due to excess demand, the university adopted a "first-come, first-served" policy, resulting in long queues. If the queuing cost for each person is 100, what is the demand function under the new policy?`,
     opts: [R`$P = 550 - Q/10$`, R`$P = 50 - Q/10$`, R`$P = 450 - Q/10$`, R`$P = 650 - Q/10$`, R`$P = 500 - Q/10$`], ans: "C",
     exp: R`【題意】大學有 1,000 個停車位，需求是 $P=550-\frac Q{10}$，均衡租金 450。學校改成只收 50，用先到先得的方式，每個人排隊的成本是 100。新政策下的需求函數是什麼？
【理由】每個人除了付租金，還要多付 100 的排隊成本。所以願意付的「租金」比原來少 100：
$$P=550-\frac Q{10}-100=450-\frac Q{10}$$
【其他選項】$550-\frac Q{10}$：沒有算排隊成本。$650-\frac Q{10}$：方向錯了，排隊會讓人願意付的變少。$50-\frac Q{10}$ 和 $500-\frac Q{10}$：減掉的不是 100。
【單字】parking lot：停車位。queue：排隊。first-come, first-served：先到先得。
【小心】多出來的成本會讓需求線往下移同樣的距離，斜率不變。`},
    {no: "6", ch: "供給與需求", q: R`[b]第 5 題：[/b]The flagship university offers 1,000 parking lots for students. The demand is $P = 550 - Q/10$, where $Q$ is the quantity demanded and $P$ is the rent. If there is no intervention, the equilibrium rent will be 450. However, criticism surged online stating that the university's parking rent is too high, likening the school to an unscrupulous landlord. Under pressure, the university sets the rent at 50. Due to excess demand, the university adopted a "first-come, first-served" policy, resulting in long queues. If the queuing cost for each person is 100, what is the demand function under the new policy?
[b]第 6 題：[/b]Following the previous question, what is the consumer’s surplus under the new policy?`,
     opts: [R`50,000`, R`250,000`, R`350,000`, R`400,000`, R`None of the above`], ans: "C",
     exp: R`【題意】承第 5 題，新政策下的消費者剩餘是多少？
【理由】需求線是 $P=450-\frac Q{10}$，租金是 50，停車位只有 1,000 個。消費者剩餘是需求線和租金 50 之間、數量 0 到 1,000 的面積，是一個梯形：
第 1 個人：$450-50=400$。第 1,000 個人：$350-50=300$。
$$\frac{(400+300)\times1000}2=350000$$
【其他選項】400,000：當成長方形，沒有考慮需求線向下。50,000：這是價格 450、沒有排隊時的消費者剩餘。250,000：又多扣了一次排隊成本。None：350,000 是對的。
【單字】consumer’s surplus：消費者剩餘。
【小心】要假設停車位是給最想要的那 1,000 人。如果是在願意排隊的人裡隨機分配，剩餘會比較小，但那個答案不在選項裡。`},
    {no: "7", ch: "市場失靈與資訊", q: R`A firm generates pollution that creates negative externality on neighboring households. The following graph shows the demand for the firm’s product and the social marginal cost curve and the private marginal cost curve, which excludes externality. The numbers in the graph represent the corresponding areas. Please answer Questions 7-8.
[img:dz-econ-ntu-115-7.jpg 850x680]
Suppose that there are no transaction costs, that there is no legal penalty for polluting, and that it is impossible for the neighbors to move away to avoid the pollution. The firm will produce a quantity of 80 to maximize its profit. If the neighbors are contemplating striking a deal with the firm and persuade the firm to reduce the quantity to 70, what is the price range of the deal?`,
     opts: [R`Between 5 and 7`, R`Between 12 and 24`, R`Between 8 and 20`, R`Between 7 and 20`, R`None of the above`], ans: "E",
     exp: R`【題意】一家廠商排放污染，傷害附近住戶。圖中的數字是各區的面積。沒有交易成本，法律不罰污染，住戶也不能搬走。廠商原本生產 80。住戶想付錢請廠商減產到 70，價錢的範圍是多少？
【理由】1. 廠商最少要收多少：從 80 減到 70，少賺需求線和私人邊際成本之間的面積，是 5。
2. 住戶最多願意付多少：少受的傷害是兩條成本線之間、70 到 80 的面積，是 $5+7=12$。
所以價錢在 5 和 12 之間，選項裡沒有，選「以上皆非」。
【其他選項】5 到 7：住戶少受的傷害是 12，不是 7。12 到 24、8 到 20、7 到 20：下限都不對，廠商收到 5 就願意了。
【單字】negative externality：負的外部性。strike a deal：達成協議。
【小心】兩條成本線的距離就是污染造成的傷害。70 到 80 之間的傷害包括 5 和 7 兩塊。`},
    {no: "8", ch: "市場失靈與資訊", q: R`A firm generates pollution that creates negative externality on neighboring households. The following graph shows the demand for the firm’s product and the social marginal cost curve and the private marginal cost curve, which excludes externality. The numbers in the graph represent the corresponding areas. Please answer Questions 7-8.
[img:dz-econ-ntu-115-7.jpg 850x680]
[b]第 7 題：[/b]Suppose that there are no transaction costs, that there is no legal penalty for polluting, and that it is impossible for the neighbors to move away to avoid the pollution. The firm will produce a quantity of 80 to maximize its profit. If the neighbors are contemplating striking a deal with the firm and persuade the firm to reduce the quantity to 70, what is the price range of the deal?
[b]第 8 題：[/b]Following the previous question, how much is the increase in social surplus (the total surplus of consumer, producer, and neighbors) from this deal?`,
     opts: [R`5`, R`7`, R`8`, R`12`, R`None of the above`], ans: "B",
     exp: R`【題意】承第 7 題，這個協議讓社會剩餘（消費者、生產者和住戶的總和）增加多少？
【理由】減產 10 單位：廠商少賺 5，住戶少受傷害 12，所以整個社會多了 $12-5=7$。圖上就是社會邊際成本高過需求線的三角形。
【其他選項】5：這是廠商少賺的。12：這是住戶少受的傷害，沒有扣掉廠商的損失。8：這是產量 0 到 70 之間、需求線和社會邊際成本線中間的面積，和減產無關。
【單字】social surplus：社會剩餘。
【小心】住戶付給廠商的錢只是從一邊移到另一邊，不影響社會總剩餘。`},
    {no: "9", ch: "市場失靈與資訊", q: R`A firm generates pollution that creates negative externality on neighboring households. The following graph shows the demand for the firm’s product and the social marginal cost curve and the private marginal cost curve, which excludes externality. The numbers in the graph represent the corresponding areas.
[img:dz-econ-ntu-115-7.jpg 850x680]
Suppose transaction costs are so high that negotiation is impossible, and that it would cost the neighbors 6 to move away, how much is the resulting social surplus?
（和第 7 題一樣，法律不罰污染。）`,
     opts: [R`5`, R`12`, R`17`, R`20`, R`None of the above`], ans: "E",
     exp: R`【題意】交易成本太高，不能協商。住戶搬走要花 6。最後的社會剩餘是多少？
【理由】1. 不能協商，廠商會生產 80。
2. 住戶不搬會受到的傷害是兩條成本線之間、0 到 80 的面積：$12+5+7=24$。搬走只要 6，所以會搬。
3. 搬走後沒有人受傷害。生產的剩餘是需求線和私人邊際成本之間的面積：$8+12+5=25$。
4. 扣掉搬家的 6：
$$25-6=19$$
選項裡沒有 19，選「以上皆非」。
【其他選項】20：$8+12$，只算到產量 70。17：$12+5$，少算了 8。5 和 12：都只是其中一塊面積。
【單字】transaction costs：交易成本。move away：搬走。
【小心】先比較「搬」和「不搬」哪個便宜，再算總剩餘。住戶搬走後，私人成本就等於社會成本。`},
    {no: "10", ch: "獨占", q: R`Consider a monopolist facing two markets with different demands, and the monopolist can price discriminate by setting different prices in the two markets. Which of the following statements is (are) true if the monopolist is to maximize its total profit?`,
     opts: [R`Price is set higher for the market where the demand is more elastic.`, R`Price is set lower for the market where the demand is more elastic.`, R`Price is set higher for the market where demanders’ average income is higher.`, R`Exercising price discrimination decreases the monopolist’s profit, if compared to the case when the monopolist cannot price discriminate.`, R`Exercising price discrimination decreases total social welfare, if compared to the case when the monopolist cannot price discriminate.`], ans: "B",
     exp: R`【題意】獨占廠商面對兩個需求不同的市場，可以定不同的價格。要讓總利潤最大，哪個敘述正確？
【理由】需求彈性大的市場，漲價客人就跑掉，所以價格要定得比較低；彈性小的市場可以定得比較高。例如學生票比較便宜。
【其他選項】彈性大的定比較高：方向相反。平均所得高的定比較高：要看彈性，不是看所得。差別取價會讓獨占的利潤減少：可以選擇不差別取價，所以利潤只會一樣或更高。差別取價會減少社會福利：不一定，如果總產量增加，福利可能提高。
【單字】price discriminate：差別取價。elastic：有彈性的。
【小心】公式是 $P\left(1-\frac1{|e|}\right)=MC$，$|e|$ 越大，價格越低。`},
    {no: "11", ch: "供給與需求", q: R`Lucy obtained daily sales of gasoline and its price in Taipei city for a period of 6 month (so she has around 180 observations of price-quantity pairs). She can use these data to`,
     opts: [R`estimate the demand curve for gasoline at some local points.`, R`estimate the price elasticity of demand for gasoline at some local points.`, R`estimate the entire demand curve for gasoline.`, R`estimate the price elasticity of the entire demand for gasoline.`, R`None of the above.`], ans: "E",
     exp: R`【題意】Lucy 有台北市 6 個月每天的汽油銷售量和價格，大約 180 組資料。她可以用這些資料做什麼？
【理由】每一組價格和數量，都是當天供給和需求的交點。6 個月裡供給和需求可能都在移動，把這些點連起來，既不是需求線，也不是供給線。只有價格和數量，不能估計需求，也不能估計需求彈性。
【其他選項】估計某些點附近的需求線、某些點附近的需求彈性、整條需求線、整條線的彈性：都要先知道價格的變動是供給造成的，只有這兩種資料看不出來。
【單字】observations：觀察值。estimate：估計。price elasticity of demand：需求的價格彈性。
【小心】這叫認定問題。要估計需求，必須另外找到只讓供給移動的原因，例如國際油價或稅的改變。`},
    {no: "13", ch: "要素市場", q: R`The marginal product of the labor curve represents:`,
     opts: [R`the demand for wages`, R`the supply of labor`, R`the demand for labor`, R`the demand for capital`, R`the supply of wages`], ans: "C",
     exp: R`【題意】勞動的邊際產量曲線代表什麼？
【理由】競爭廠商請人請到「勞動的邊際產量＝實質工資」為止。給一個實質工資，就能從邊際產量曲線找到要請多少人，所以這條線就是勞動需求曲線。
【其他選項】工資的需求、工資的供給：工資是價格，沒有這種說法。勞動供給：由勞工對休閒和所得的選擇決定。資本需求：要看資本的邊際產量。
【單字】marginal product of labor：勞動的邊際產量。`},
    {no: "14", ch: "生產理論", q: R`Consider the function $g(X, Y, Z) = X+YZ$. This function displays`,
     opts: [R`increasing returns to scale in (X, Y, Z)`, R`constant returns to scale in (X, Y, Z)`, R`decreasing returns to scale in (X, Y, Z)`, R`we cannot tell`], ans: "A",
     exp: R`【題意】$g(X,Y,Z)=X+YZ$ 的規模報酬是哪一種？
【理由】三種投入都變成 2 倍：
$$2X+(2Y)(2Z)=2X+4YZ$$
原來的 2 倍只有 $2X+2YZ$。現在比 2 倍還多，所以是遞增規模報酬。
【其他選項】固定：$YZ$ 那一項變成 4 倍，不是 2 倍。遞減：產量增加超過 2 倍，不是比較少。cannot tell：代進去就能判斷。
【單字】display：顯示出。increasing returns to scale：規模報酬遞增。
【小心】加法的項要一項一項看：$X$ 變 2 倍，$YZ$ 變 4 倍，合起來超過 2 倍。`},
    {no: "15", ch: "經濟成長", q: R`Suppose that the production function is $Y = AK$ and that A remains constant over time. Then the real interest rate__________ as the economy grows`,
     opts: [R`Remains constant`, R`Increases`, R`Decreases`, R`May increase or decrease`], ans: "A",
     exp: R`【題意】生產函數是 $Y=AK$，$A$ 不隨時間改變。經濟成長時，實質利率會怎樣？
【理由】實質利率等於資本的邊際產量。把 $Y=AK$ 對 $K$ 微分，邊際產量就是 $A$。$A$ 固定，所以實質利率也固定。
【其他選項】增加、減少：$K$ 變多時，邊際產量還是 $A$，不會改變。一般的生產函數才會因為邊際報酬遞減而讓利率下降。
【單字】real interest rate：實質利率。remain constant：維持不變。
【小心】AK 模型的重點就是資本沒有報酬遞減，所以可以一直成長。`},
    {no: "16", ch: "所得決定與政策", q: R`Which of the following is NOT an example of a shift to the IS curve?`,
     opts: [R`An increase in the marginal product of capital`, R`A tax cut in investment tax`, R`Consumers become pessimistic about the economy and future productivity growth`, R`The Federal Reserve increases the interest rate`, R`All above examples are shifts to the IS curve`], ans: "D",
     exp: R`【題意】下列哪一個「不會」讓 IS 曲線移動？
【理由】IS 曲線的縱軸就是利率。聯準會提高利率，是在同一條 IS 曲線上移動，不是整條線移動。
【其他選項】資本的邊際產量提高：同樣利率下，廠商更想投資，IS 右移。投資稅減免：投資增加，IS 右移。消費者變悲觀：消費減少，IS 左移。All above：聯準會提高利率那一項不是移動。
【單字】shift：（整條線）移動。pessimistic：悲觀的。tax cut：減稅。
【小心】軸上的變數改變是沿著線移動，其他因素改變才是整條線移動。`},
    {no: "18", ch: "所得決定與政策", q: R`According to the life-cycle and permanent-income hypotheses, if future income rises permanently, current consumption:`,
     opts: [R`Falls`, R`Rises`, R`Does not change`, R`Change temporarily`], ans: "B",
     exp: R`【題意】根據生命循環和恆常所得假說，未來的所得「永久」增加時，現在的消費會怎樣？
【理由】這兩個假說都說，人看的是一輩子的所得，不是只看今年。未來所得永久增加，一輩子的所得就變多，現在就會開始多消費。
【其他選項】減少：方向相反。不變：只看今年所得時才會不變，和假說不合。只是暫時改變：永久的所得變化，消費也會永久改變。
【單字】permanent income：恆常所得。life-cycle：生命循環。
【小心】如果是「暫時」增加（例如一次性的獎金），消費只會增加一點點，大部分存起來。`},
    {no: "19", ch: "景氣與菲力浦曲線", q: R`According to the Phillips curve, if current output is above potential output:`,
     opts: [R`inflation falls`, R`inflation is constant`, R`inflation rises`, R`unemployment falls`], ans: "C",
     exp: R`【題意】根據菲力浦曲線，現在的產出高於潛在產出時會怎樣？
【理由】產出高於潛在產出，表示景氣過熱，工人和機器不夠用，廠商會加薪、漲價，通膨就上升。
【其他選項】通膨下降：產出低於潛在產出時才會這樣。通膨不變：產出剛好等於潛在產出時才會這樣。失業下降：產出高時失業率是低的，但題目問的是菲力浦曲線，它說明的是通膨的變化。
【單字】potential output：潛在產出。current output：目前的產出。
【小心】產出高於潛在，通膨上升；低於潛在，通膨下降；剛好相等，通膨不變。`},
    {no: "20", ch: "景氣與菲力浦曲線", q: R`Consider two economies. Economy 1 has a steep Phillips curve and Economy 2 has a gently sloped Phillips curve. If each economy experiences an identical economic expansion, ________ would increase less in ________.`,
     opts: [R`the change in inflation; Economy 2`, R`the change in unemployment; Economy 1`, R`the change in unemployment; Economy 2`, R`the change in interest rates; Economy 1`, R`Not enough information is given.`], ans: "A",
     exp: R`【題意】經濟體 1 的菲力浦曲線很陡，經濟體 2 的比較平。兩個發生一樣大的景氣擴張，什麼在哪一個經濟體增加得比較少？
【理由】菲力浦曲線的橫軸是產出、縱軸是通膨的變化。產出增加一樣多時，曲線越平，通膨增加越少。所以是經濟體 2 的通膨變化比較少。
【其他選項】和失業有關的兩個：菲力浦曲線的斜率說的是通膨，看不出哪一個經濟體的失業變化比較少。利率：菲力浦曲線沒有說到利率。資訊不足：斜率已經足夠判斷。
【單字】steep：陡的。gently sloped：平緩的。expansion：擴張。
【小心】斜率越陡，同樣的產出變化帶來的通膨變化越大。`},
    {no: "21", ch: "所得決定與政策", q: R`When an economy is in a deflationary spiral, and nominal interest rates are close to zero, it may be necessary:`,
     opts: [R`for the Fed to print money`, R`for the Fed to buy financial securities`, R`to use fiscal stimulus`, R`All of these answers are correct.`, R`None of these answers are correct`], ans: "D",
     exp: R`【題意】經濟陷入通貨緊縮的惡性循環，名目利率又接近 0，可能需要做什麼？
【理由】名目利率已經接近 0，不能再用一般的降息。這時可以用其他方法：聯準會印鈔票、買進金融證券（量化寬鬆），政府用財政政策刺激。三種都有用，所以選全部都對。
【其他選項】印鈔票、買證券、財政刺激：單獨看都對，但三個都對時要選全部。None：和理由相反。
【單字】deflationary spiral：通縮螺旋，物價一直跌、需求一直減少。fiscal stimulus：財政刺激。
【小心】物價下跌時，實質利率＝名目利率＋物價下跌的速度，就算名目利率是 0，實質利率還是很高。`},
    {no: "22", ch: "消費者行為", q: R`If consumption exhibits diminishing marginal utility, then:`,
     opts: [R`utility can never be equal to zero`, R`the utility function is downward sloping`, R`additional units of consumption raise utility by smaller and smaller amounts`, R`more consumption leads to declining utility`], ans: "C",
     exp: R`【題意】消費的邊際效用遞減，是什麼意思？
【理由】邊際效用是多消費一單位增加的效用。遞減就是越來越少：第一杯飲料很滿足，第二杯還是喜歡，但增加的滿足比較少。
【其他選項】效用不可能是 0：和遞減無關。效用函數往下：總效用還是增加的，只是變慢。消費越多效用越低：這是邊際效用變成負的才會發生。
【單字】diminishing marginal utility：邊際效用遞減。additional：額外的。
【小心】遞減的是「邊際」效用，總效用還是在增加。`},
    {no: "23", ch: "要素市場", q: R`For the profit-maximizing firm, if the real interest rate is greater than the marginal product of capital, the firm should`,
     opts: [R`invest in more capital`, R`reduces investment`, R`keep its capital stock the same`, R`hire more workers`], ans: "B",
     exp: R`【題意】追求利潤最大的廠商，如果實質利率大於資本的邊際產量，應該怎麼做？
【理由】實質利率是多用一單位資本的成本，邊際產量是多用一單位資本得到的東西。成本大於好處，就應該少投資。
【其他選項】多投資：邊際產量大於利率時才對。維持不變：兩個相等時才對。多請工人：題目只比較資本的成本和好處。
【單字】profit-maximizing：追求利潤最大的。marginal product of capital：資本的邊際產量。
【小心】減少資本後，資本的邊際產量會上升，一直減到和利率相等為止。`},
    {no: "24", ch: "導論與機會成本", q: R`The ultimate effect of the "invisible hand" of Adam Smith is that, in a competitive economy, everyone`,
     opts: [R`will increase their profits in a free market.`, R`should act to maximize economic growth`, R`benefits if each acts in his/her own interest`, R`should act to promote the public interest`], ans: "C",
     exp: R`【題意】亞當斯密說的「看不見的手」，最後的效果是：在競爭的經濟裡，每個人……？
【理由】亞當斯密認為，每個人追求自己的利益，透過市場價格的引導，結果對大家都有好處。
【其他選項】每個人的利潤都會增加：競爭市場裡有人賺也有人賠。應該努力讓經濟成長最大、應該努力追求公共利益：他說的是「不用刻意」追求公共利益，結果也會對大家好。
【單字】invisible hand：看不見的手。in one’s own interest：為了自己的利益。
【小心】有兩個錯誤選項用了 should（應該），看不見的手說的是「會自然發生」，不是「應該要做」。`}
  ]
}))(String.raw);
