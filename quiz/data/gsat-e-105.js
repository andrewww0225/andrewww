// 學科能力測驗 英文 105 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-105", name: "105 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["C", "D", "A", "C", "A", "D", "C", "D", "A", "C", "B", "A", "A", "C", "D", "A", "C", "B", "D", "D", "C", "B", "D", "A", "B", "D", "D", "B", "C", "A", "J", "C", "D", "G", "I", "H", "F", "B", "A", "E", "C", "B", "B", "D", "C", "B", "A", "C", "D", "C", "B", "A", "A", "C", "A", "D"],
  passages: {
    "16-20": {title: "麻煩的肉票", text: "Bill and Sam decided to kidnap the son of a banker to compensate for their business loss. They kidnapped the boy and hid him in a cave. They asked for a ransom of $2,000 to return the boy. __16__, their plan quickly got out of control. Their young captive __17__ to be a mischievous boy. He viewed the kidnapping as a wonderful camping trip. He demanded that his kidnappers play tiring games with him, such as riding Bill as a horse for nine miles. Bill and Sam were soon desperate and decided to __18__ the little terror. They lowered the price to $1,500. Yet, knowing perfectly well __19__ a troublemaker his son was, the father refused to give them any money. __20__, he asked the kidnappers to pay him $250 to take the boy back. To persuade the boy to return home, Bill and Sam had to tell him that his father was taking him bear-hunting. The kidnappers finally handed over the boy and $250 to the banker and fled town as quickly as they could.",
      tr: "Bill 和 Sam 做生意賠了錢，決定綁架銀行家的兒子，把他藏在山洞裡，要求 2,000 美元贖金。沒想到這男孩非常頑皮，把綁架當成露營，逼兩人陪他玩很累人的遊戲。兩人受不了，把贖金降到 1,500 美元；父親太清楚兒子多會闖禍，不但不付錢，反而要他們付 250 美元才肯把兒子領回去。兩人只好騙男孩說爸爸要帶他去獵熊，最後交出男孩和 250 美元，趕快逃離小鎮。"},
    "21-25": {title: "測謊機", text: `A polygraph machine, also known as a “lie detector,” is a common part of criminal investigations. The instrument is used to measure __21__ a person’s body reacts to questions. The theory underlying it is that lying is stressful, and that this stress can be measured and recorded on a polygraph machine.
When a person takes a polygraph test, four to six wires, called sensors, are __22__ to different parts of his body. The sensors pick up signals from the person’s blood pressure, pulse, and perspiration. __23__ the process of questioning, all the signals are recorded on a single strip of moving paper. Once the questions are finished, the examiner analyzes the results to determine if the person tested __24__ truthful.
Well-trained examiners can usually detect lying with a high degree of __25__ when they use a polygraph. However, because different people behave differently when lying, a polygraph test is by no means perfect.`,
      tr: "測謊機是刑事調查常用的儀器，用來測量一個人面對問題時身體如何反應。原理是說謊會有壓力，而壓力可以被測量、記錄。受測時身上接四到六條感應線，偵測血壓、脈搏和流汗，訊號在整個問話過程中記錄在移動的紙帶上，結束後由施測者分析受測者有沒有說實話。受過良好訓練的人通常能相當準確地看出謊言，但每個人說謊時表現不同，所以測謊絕非完美。"},
    "26-30": {title: "國際貿易", text: `International trade is the exchange of goods and services between countries. Trade is driven by different production costs in different countries, making __26__ cheaper for some countries to import goods rather than make them. A country is said to have a comparative advantage over another when it can produce a commodity more cheaply. This comparative advantage is __27__ by key factors of production such as land, capital, and labor.
While international trade has long been conducted in history, its economic, social, and political importance has been __28__ in recent centuries. During the 1990s, international trade grew by nearly 8.6% each year. In the year 1990 alone, the growth in trade in services was as high as 19%.
Today, all countries are involved in, and to varying degrees dependent on, trade with other countries. __29__ international trade, nations would be limited to the goods and services produced within their own borders. Trade is certainly a main __30__ force for globalization. It is also the subject of many international agreements that aim to govern and facilitate international trade, such as those negotiated through the World Trade Organization (WTO).`,
      tr: "國際貿易是國與國之間商品和服務的交換。各國生產成本不同，對某些國家來說進口比自己做便宜。一國能用較低成本生產某商品，就有「比較利益」，這取決於土地、資本、勞力等生產要素。貿易自古就有，近幾百年重要性不斷上升。如今所有國家都參與並依賴貿易，沒有貿易就只能使用國內生產的東西。貿易是全球化的主要動力，也是許多國際協定（例如透過世界貿易組織談成的協定）處理的主題。"},
    "31-40": {title: "親手造出一座森林", text: `Are forests always created by nature? A man from rural India proves that this is not necessarily __31__.
Abdul Kareem, who used to be an airline ticketing agent, has a great love for the woods. Though he never went to college, he can talk about plants and trees like an expert. In 1977, he bought a piece of rocky wasteland with the __32__ of growing trees on it. In the beginning, people thought he was __33__ to waste his time and money on the land. But he simply __34__ them and kept working on the soil and planting trees there. The land was so __35__ that it had to be watered several times a day. Kareem had to fetch the water from a source that was a kilometer away. In the first two years, none of the trees he planted __36__. However, in the third year, several young trees started growing. Greatly __37__ by the result, Kareem planted more trees and his man-made forest began to take shape.
Kareem let his forest grow naturally, without using fertilizers or insecticides. He believed in the ability of nature to renew itself without the __38__ of humans. That’s why he did not allow fallen leaves or twigs from the forest to be removed.
After years of hard work, Kareem has not only realized his dream but also transformed a piece of __39__ property into a beautiful forest. Today, his forest is home to 1,500 medicinal plants, 2,000 varieties of trees, rare birds, animals, and insects. Now, scientists from all over the world come to visit his __40__. They hope to find the secret of his success.`,
      bank: ["deserted", "interference", "vision", "crazy", "creation", "encouraged", "ignored", "survived", "dry", "true"],
      tr: "森林一定是大自然創造的嗎？印度鄉間的 Abdul Kareem 證明未必如此。他原本是機票票務員，沒上過大學，卻很懂植物。1977 年他買下一塊多石的荒地想種樹，大家覺得他瘋了，他不理會，繼續整地種樹。土地很乾，一天要澆好幾次水，還得到一公里外取水。前兩年樹全沒活，第三年開始有幼樹長大，他大受鼓舞，人造森林逐漸成形。他不用肥料和殺蟲劑，讓森林自然生長，連落葉枯枝也不清走。如今荒地成了擁有大量植物和動物的森林，各國科學家前來研究他成功的祕訣。"},
    "41-44": {title: "日本的血型性格說", text: `In Japan, a person’s blood type is popularly believed to decide his/her temperament and personality. Type-A people are generally considered sensitive perfectionists and good team players, but over-anxious. Type Os are curious and generous but stubborn. Type ABs are artistic but mysterious and unpredictable, and type Bs are cheerful but eccentric, individualistic, and selfish. Though lacking scientific evidence, this belief is widely seen in books, magazines, and television shows.
The blood-type belief has been used in unusual ways. The women’s softball team that won gold for Japan at the Beijing Olympics is reported to have used blood-type theories to customize training for each player. Some kindergartens have adopted teaching methods along blood group lines, and even major companies reportedly make decisions about assignments based on an employee’s blood type. In 1990, Mitsubishi Electronics was reported to have announced the formation of a team composed entirely of AB workers, thanks to “their ability to make plans.”
The belief even affects politics. One former prime minister considered it important enough to reveal in his official profile that he was a type A, while his opposition rival was type B. In 2011, a minister, Ryu Matsumoto, was forced to resign after only a week in office, when a bad-tempered encounter with local officials was televised. In his resignation speech, he blamed his failings on the fact that he was blood type B.
The blood-type craze, considered simply harmless fun by some Japanese, may manifest itself as prejudice and discrimination. In fact, this seems so common that the Japanese now have a term for it: [i]bura-hara[/i], meaning blood-type harassment. There are reports of discrimination leading to children being bullied, ending of happy relationships, and loss of job opportunities due to blood type.`,
      tr: "日本流行認為血型決定性格：A 型敏感、追求完美、善於合作但容易焦慮；O 型好奇大方但固執；AB 型有藝術氣質但神祕難測；B 型開朗但古怪、我行我素又自私。這種說法缺乏科學證據，卻常見於書籍和節目，還被用在球隊訓練、幼兒園教學和公司分派工作上，甚至影響政治。有些人當它是無傷大雅的樂趣，但它也可能變成偏見和歧視，日文甚至有「血型騷擾」的說法，造成兒童被霸凌、戀情告吹、失去工作機會。"},
    "45-48": {title: "小朋友的發明", text: `Like many other five-year-olds, Jeanie Low of Houston, Texas, would use a stool to help her reach the bathroom sink. However, the plastic step-stool she had at home was unstable and cluttered up the small bathroom shared by her whole family. After learning of an invention contest held by her school that year, Jeanie resolved to enter the contest by creating a stool that would be a permanent fixture in the bathroom, and yet could be kept out of the way when not in use.
Jeanie decided to make a stool attached to the bathroom cabinet door under the sink. She cut a plank of wood into two pieces, each about two feet wide and one foot long. Using metal hinges, Jeanie attached one piece of the wood to the front of the cabinet door, and the second piece to the first. The first piece was set just high enough so that when it swung out horizontally from the cabinet door, the second piece would swing down from the first, just touching the ground, and so serving as a support for the first piece of the wood. This created a convenient, sturdy platform for any person too short to reach the sink. When not in use, the hinges allowed the two pieces of wood to fold back up tightly against the cabinet, where they were held in place by magnets. Jeanie called her invention the “Kiddie Stool.”
Jeanie’s Kiddie Stool won first place in her school’s contest. Two years later, it was awarded first prize again at Houston’s first annual Invention Fair. As a result, Jeanie was invited to make a number of public appearances with her Kiddie Stool, and was featured on local TV as well as in newspapers. Many people found the story of the Kiddie Stool inspiring because it showed that with imagination, anyone can be an inventor.`,
      tr: "住在休士頓的 Jeanie Low 五歲時要踩凳子才搆得到洗手臺，但家裡的塑膠踏凳不穩，又占掉小浴室的空間。學校舉辦發明比賽，她決定做一個固定在浴室、不用時又能收起來的凳子：把兩片木板用金屬鉸鏈接在洗手臺下的櫃門上，拉出時一片成為踏板、另一片往下撐住地面；收起時用磁鐵吸在櫃子上。這個 Kiddie Stool 拿下校內第一名，兩年後又在休士頓發明展得獎，她也上了電視和報紙。"},
    "49-52": {title: "中東衝突下的失學兒童", text: `Ongoing conflicts across the Middle East have prevented more than 13 million children from attending school, according to a report published by UNICEF, the United Nations Children’s Fund.
The report states that 40% of all children across the region are currently not receiving an education, which is a result of two consequences of violence: structural damage to schools and the displacement of populations, also called “forced migration.” Both issues result from the tide of violence that has crossed the region in recent years. The report examines nine countries where a state of war has become the norm. Across these countries, violence has made 8,500 schools unusable. In certain cases, communities have relied on school buildings to function as shelters for the displaced, with up to nine families living in a single classroom in former schools across[b] Iraq[/b].
The report pays particularly close attention to Syria, where a bloody civil war has displaced at least nine million people since the war began in 2011. With the crisis now in its fifth year, basic public services, including education, inside Syria have been stretched to breaking point. Within the country, the quality and availability of education depends on whether a particular region is suffering violence.
The report concludes with an earnest request to international policymakers to distribute financial and other resources to ease the regional crisis. With more than 13 million children already driven from classrooms by conflict, it is no exaggeration to say that the educational prospects of a generation of children are [b]in the balance[/b]. The forces that are crushing individual lives and futures are also destroying the prospects for an entire region.`,
      tr: "聯合國兒童基金會的報告指出，中東持續的衝突讓超過 1,300 萬名兒童無法上學，占當地兒童的四成，原因是校舍受損和人口被迫遷移。報告調查的九個戰亂國家中有 8,500 所學校無法使用，有些校舍變成避難所，例如伊拉克曾有多達九戶人家擠在一間教室。敘利亞自 2011 年內戰以來至少 900 萬人流離失所，教育等公共服務瀕臨崩潰。報告呼籲國際決策者投入資金和資源，因為一整個世代孩子的受教前途正處於危急未定的狀態。"},
    "53-56": {title: "海蛇喝什麼水", text: `Many marine animals, including penguins and marine iguanas, have evolved ways to get rid of excess salt by using special salt-expelling glands around their tongue. However, the sea snake’s salt glands cannot handle the massive amounts of salt that would enter their bodies if they actually drank seawater. This poses a serious problem when it comes to getting enough water to drink. If seawater is not an option, how does this animal survive in the ocean?
An international team of researchers focused on a population of yellow-bellied sea snakes living near Costa Rica, where rain often does not fall for up to seven months out of the year. Because yellow-bellied sea snakes usually spend all of their time far from land, rain is the animals’ only source of fresh water. When it rains, a thin layer of fresh water forms on top of the ocean, providing the snakes with a fleeting opportunity to lap up that precious resource. But during the dry season when there is no rain, snakes presumably have nothing to drink. Thus, the team became interested in testing whether sea snakes became dehydrated at sea.
The researchers collected more than 500 yellow-bellied sea snakes and weighed them. They found that during the dry season about half of the snakes accepted fresh water offered to them, while nearly none did during the wet season. A snake’s likelihood to drink also correlated with its body condition, with more withered snakes being more likely to drink, and to drink more. Finally, as predicted, snakes captured during the dry season contained significantly less body water than those scooped up in the rainy season. Thus, it seems the snake is able to endure certain degrees of dehydration in between rains. Scientists believe that dehydration at sea may explain the declining populations of sea snakes in some parts of the world.`,
      tr: "企鵝、海鬣蜥等海洋動物能靠鹽腺排掉多餘鹽分，但海蛇的鹽腺應付不了喝海水帶進的大量鹽分。研究團隊以哥斯大黎加附近的黃腹海蛇為對象，當地一年可能長達七個月不下雨；下雨時海面形成薄薄一層淡水，是牠們唯一能喝的水。團隊抓了 500 多條蛇秤重，發現乾季約有一半的蛇肯喝提供的淡水，雨季幾乎沒有；身體越乾癟的蛇越會喝、喝得越多；乾季抓到的蛇體內水分明顯較少。可見海蛇能在兩場雨之間忍受一定程度的脫水，科學家認為在海上脫水可能是某些地區海蛇減少的原因。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "Posters of the local rock band were displayed in store windows to promote the sale of their _____ tickets.",
     opts: ["journey", "traffic", "concert", "record"], ans: "C",
     exp: `【題意】店家櫥窗貼出當地搖滾樂團的海報，好推銷他們的 ____ 門票。
【理由】樂團賣的門票是演唱會的票，concert tickets 就是「演唱會門票」。
【其他選項】journey 旅程；traffic 交通；record 紀錄、唱片（唱片不會賣「門票」）。
【單字】promote：促銷、宣傳。display：展示。`},
    // 2
    {sec: "詞彙題", q: "Maria didn’t want to deliver the bad news to David about his failing the job interview. She herself was quite _____ about it.",
     opts: ["awful", "drowsy", "tragic", "upset"], ans: "D",
     exp: `【題意】Maria 不想把 David 面試失敗的壞消息告訴他，她自己也為這件事很 ____。
【理由】She herself 表示連她自己都不好受，upset 是「難過的、心煩的」，用來形容人的心情。
【其他選項】awful 糟糕的（多形容事情好壞）；drowsy 想睡的；tragic 悲慘的（形容事件）。
【單字】deliver：傳達。job interview：工作面試。`},
    // 3
    {sec: "詞彙題", q: "The newcomer speaks with a strong Irish _____; he must be from Ireland.",
     opts: ["accent", "identity", "gratitude", "signature"], ans: "A",
     exp: `【題意】新來的人講話帶很重的愛爾蘭 ____，他一定是愛爾蘭來的。
【理由】能從「講話」聽出是哪裡人，靠的是口音 accent。
【其他選項】identity 身分；gratitude 感激；signature 簽名。
【單字】newcomer：新來的人。`},
    // 4
    {sec: "詞彙題", q: "Although Maggie has been physically _____ to her wheelchair since the car accident, she does not limit herself to indoor activities.",
     opts: ["ceased", "committed", "confined", "conveyed"], ans: "C",
     exp: `【題意】Maggie 車禍後行動上一直 ____ 在輪椅上，但她不讓自己只做室內活動。
【理由】be confined to a wheelchair 是固定用法，指「行動只能依靠輪椅」。
【其他選項】ceased 停止；committed 承諾、投入（committed to 是「致力於」，意思不合）；conveyed 傳達、運送。
【單字】physically：身體上。indoor：室內的。`},
    // 5
    {sec: "詞彙題", q: "All passengers riding in cars are required to fasten their seatbelts in order to reduce the risk of _____ in case of an accident.",
     opts: ["injury", "offense", "sacrifice", "victim"], ans: "A",
     exp: `【題意】車上乘客都必須繫安全帶，以降低發生事故時 ____ 的風險。
【理由】安全帶是用來減少受傷的機會，injury 是「傷害、受傷」。
【其他選項】offense 犯法、冒犯；sacrifice 犧牲；victim 受害者（指人，不說 the risk of victim）。
【單字】fasten：繫緊。in case of：萬一發生。`},
    // 6
    {sec: "詞彙題", q: "The principal of this school is a man of exceptional _____. He sets aside a part of his salary for a scholarship fund for children from needy families.",
     opts: ["security", "maturity", "facility", "generosity"], ans: "D",
     exp: `【題意】這位校長非常 ____，他從薪水中撥出一部分，給清寒家庭的孩子當獎學金。
【理由】拿自己的錢幫助別人，是慷慨 generosity。
【其他選項】security 安全；maturity 成熟；facility 設施、熟練。
【單字】exceptional：非凡的。set aside：撥出、留下。needy：貧困的。`},
    // 7
    {sec: "詞彙題", q: "The science teacher always _____ the use of the laboratory equipment before she lets her students use it on their own.",
     opts: ["tolerates", "associates", "demonstrates", "exaggerates"], ans: "C",
     exp: `【題意】自然老師總是先 ____ 實驗器材的用法，才讓學生自己操作。
【理由】在學生動手之前，老師要先做給他們看，demonstrate 就是「示範」。
【其他選項】tolerates 容忍；associates 聯想；exaggerates 誇大。
【單字】laboratory equipment：實驗室器材。on their own：靠自己。`},
    // 8
    {sec: "詞彙題", q: "Most of the area is covered by woods, where bird species are so _____ that it is a paradise for birdwatchers.",
     opts: ["durable", "private", "realistic", "numerous"], ans: "D",
     exp: `【題意】這一區大多是樹林，鳥種非常 ____，是賞鳥人的天堂。
【理由】賞鳥的天堂代表鳥的種類很多，numerous 是「許多的」。
【其他選項】durable 耐用的；private 私人的；realistic 實際的、逼真的。
【單字】species：物種。paradise：天堂、樂園。`},
    // 9
    {sec: "詞彙題", q: "In most cases, the committee members can reach agreement quickly. _____, however, they differ greatly in opinion and have a hard time making decisions.",
     opts: ["Occasionally", "Automatically", "Enormously", "Innocently"], ans: "A",
     exp: `【題意】委員們通常很快就能達成共識；不過 ____ 他們意見差很多，很難做決定。
【理由】In most cases（大多數時候）和 however 形成對比，空格是「偶爾」Occasionally。
【其他選項】Automatically 自動地；Enormously 極大地；Innocently 天真地。
【單字】committee：委員會。reach agreement：達成共識。`},
    // 10
    {sec: "詞彙題", q: "Many people try to save a lot of money before _____, since having enough money would give them a sense of security for their future.",
     opts: ["isolation", "promotion", "retirement", "announcement"], ans: "C",
     exp: `【題意】很多人想在 ____ 前存很多錢，因為錢夠用會讓他們對未來有安全感。
【理由】退休後收入減少，所以要在退休 retirement 前先存錢。
【其他選項】isolation 隔離、孤立；promotion 升遷、促銷；announcement 宣布。
【單字】a sense of security：安全感。`},
    // 11
    {sec: "詞彙題", q: "In winter, our skin tends to become dry and _____, a problem which is usually treated by applying lotions or creams.",
     opts: ["alert", "itchy", "steady", "flexible"], ans: "B",
     exp: `【題意】冬天皮膚容易變得又乾又 ____，通常擦乳液或乳霜來處理。
【理由】皮膚乾燥常伴隨發癢，itchy 是「癢的」。
【其他選項】alert 警覺的；steady 穩定的；flexible 有彈性的（有彈性不是要處理的問題）。
【單字】tend to：容易、傾向。lotion：乳液。`},
    // 12
    {sec: "詞彙題", q: "Benson married Julie soon after he had _____ her heart and gained her parents’ approval.",
     opts: ["conquered", "estimated", "guaranteed", "intensified"], ans: "A",
     exp: `【題意】Benson ____ Julie 的芳心、得到她父母同意後，很快就和她結婚。
【理由】conquer one's heart 是「擄獲某人的心」。
【其他選項】estimated 估計；guaranteed 保證；intensified 加強。
【單字】gain：獲得。approval：贊同、許可。`},
    // 13
    {sec: "詞彙題", q: "The recent flood completely _____ my parents’ farm. The farmhouse and fruit trees were all gone and nothing was left.",
     opts: ["ruined", "cracked", "hastened", "neglected"], ans: "A",
     exp: `【題意】最近的洪水把我爸媽的農場完全 ____ 了，農舍和果樹全沒了，什麼都不剩。
【理由】後句說東西全部消失，所以是「毀掉」ruined。
【其他選項】cracked 使裂開（程度不夠）；hastened 催促、加快；neglected 忽略（洪水不會「忽略」農場）。
【單字】farmhouse：農舍。`},
    // 14
    {sec: "詞彙題", q: "The results of this survey are not reliable because the people it questioned were not a typical or _____ sample of the entire population that was studied.",
     opts: ["primitive", "spiritual", "representative", "informative"], ans: "C",
     exp: `【題意】這份調查不可靠，因為受訪者不是整個研究母體中典型或 ____ 的樣本。
【理由】or 前後意思相近，和 typical（典型的）相近的是 representative（有代表性的）。
【其他選項】primitive 原始的；spiritual 精神上的；informative 提供很多資訊的。
【單字】survey：調查。population：母體、人口。`},
    // 15
    {sec: "詞彙題", q: "In line with the worldwide green movement, carmakers have been working hard to make their new models more _____ friendly to reduce pollution.",
     opts: ["liberally", "individually", "financially", "environmentally"], ans: "D",
     exp: `【題意】配合全球環保運動，車廠努力讓新車款對 ____ 更友善，以減少汙染。
【理由】目的是減少汙染，environmentally friendly 就是「環保的」。
【其他選項】liberally 大量地、自由地；individually 個別地；financially 財務上。
【單字】in line with：配合、符合。pollution：汙染。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["However", "Otherwise", "Furthermore", "Accordingly"], ans: "A",
     exp: `【理由】前面是照計畫要贖金，後面說計畫很快就失控，語氣轉折，用 However（然而）。
【其他選項】Otherwise 否則；Furthermore 此外（用來補充同方向的事）；Accordingly 因此。
【單字】ransom：贖金。captive：俘虜。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["made believe", "got along", "turned out", "felt like"], ans: "C",
     exp: `【理由】turn out to be 是「結果原來是」。抓來才發現這孩子很調皮。
【其他選項】made believe 假裝（填入後變成「假裝很調皮」，但後文顯示他是真的調皮）；got along 相處；felt like 想要（後面不接 to be）。
【單字】mischievous：調皮的。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["hold on to", "get rid of", "make fun of", "take advantage of"], ans: "B",
     exp: `【理由】兩人已經快崩潰，又把價錢降低，是想趕快「擺脫」get rid of 這個小魔頭。
【其他選項】hold on to 緊抓不放；make fun of 取笑；take advantage of 利用。
【單字】desperate：走投無路的。terror：恐怖的人、小搗蛋。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["how", "that", "why", "what"], ans: "D",
     exp: `【理由】know what a troublemaker his son was 是感嘆式的名詞子句：「知道兒子是多麼會惹麻煩的人」。結構是 what a＋名詞＋主詞＋動詞。
【其他選項】how 要接形容詞或副詞，不能直接接 a troublemaker；that 和 why 後面要接完整句子，a troublemaker his son was 的詞序不成立。
【單字】troublemaker：惹麻煩的人。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["Namely", "Altogether", "Simply", "Instead"], ans: "D",
     exp: `【理由】父親不但不付錢，「反而」要綁匪付錢，用 Instead。
【其他選項】Namely 也就是；Altogether 總共、完全地；Simply 只是、簡直。
【單字】refuse：拒絕。persuade：說服。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["what", "when", "how", "why"], ans: "C",
     exp: `【理由】measure how a person's body reacts 是「測量人的身體如何反應」。reacts 後面沒有缺受詞，所以用表示方式的 how。
【其他選項】what 要在子句中當主詞或受詞，這個子句已經完整；when 是「什麼時候」、why 是「為什麼」，儀器量的不是時間或原因。
【單字】polygraph：測謊機。underlie：是…的基礎。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["adapted", "attached", "related", "restricted"], ans: "B",
     exp: `【理由】感應線要接在身體不同部位，be attached to 是「被裝在、被貼在」。
【其他選項】adapted 改編、適應；related 有關聯（不是實際接上去）；restricted 限制。
【單字】sensor：感應器。perspiration：流汗。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["Before", "Among", "Without", "Throughout"], ans: "D",
     exp: `【理由】訊號是在「整個」問話過程中一直被記錄，用 Throughout（自始至終）。
【其他選項】Before 在…之前（還沒問就沒有訊號）；Among 在三者以上之中；Without 沒有。
【單字】pulse：脈搏。strip：長條。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["was being", "would be", "was to be", "would have been"], ans: "A",
     exp: `【理由】要判斷的是受測者「當時」回答時是不是在說實話，用過去進行式 was being truthful。the person tested 是「受測的人」。
【其他選項】would be 指過去看未來；was to be 指原本預定要；would have been 用在與過去事實相反的假設。
【單字】truthful：誠實的。analyze：分析。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["quantity", "accuracy", "possibility", "emergency"], ans: "B",
     exp: `【理由】with a high degree of accuracy 是「相當準確地」。
【其他選項】quantity 數量；possibility 可能性；emergency 緊急情況。
【單字】detect：察覺。by no means：絕不。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["them", "such", "what", "it"], ans: "D",
     exp: `【理由】make it＋形容詞＋for 某人＋to V：it 是虛受詞，代替後面的 to import goods…。
【其他選項】them、such、what 都不能當虛受詞來代替後面的不定詞片語。
【單字】drive：驅動。commodity：商品。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["installed", "reserved", "opposed", "determined"], ans: "D",
     exp: `【理由】比較利益是由土地、資本、勞力這些要素「決定」的，be determined by。
【其他選項】installed 安裝；reserved 保留、預訂；opposed 反對。
【單字】comparative advantage：比較利益。capital：資本。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["to the point", "on the rise", "off the hook", "for the record"], ans: "B",
     exp: `【理由】後面舉出貿易快速成長的數字，所以重要性是「在上升中」on the rise。
【其他選項】to the point 切中要點；off the hook 脫身、免除責任；for the record 鄭重聲明、供記錄。
【單字】conduct：進行。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["Despite", "Between", "Without", "Under"], ans: "C",
     exp: `【理由】後面說各國只能用國內生產的東西，這是「沒有」貿易時的情況：Without。搭配 would 表示假設。
【其他選項】Despite 儘管；Between 在兩者之間；Under 在…之下。
【單字】be limited to：受限於。border：國界。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["driving", "pulling", "riding", "bringing"], ans: "A",
     exp: `【理由】driving force 是固定搭配，「推動力」。
【其他選項】pulling force 是物理上的「拉力」，一般不用來比喻「推動某件事的力量」；riding（騎乘）、bringing（帶來）和 force 不構成「推動力」這個固定搭配。
【單字】globalization：全球化。facilitate：促進。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "J",
     exp: `【理由】開頭問「森林一定是自然形成的嗎」，主角證明這「不一定是真的」：not necessarily true。
【單字】rural：鄉村的。necessarily：必然地。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "C",
     exp: `【理由】with the vision of growing trees 是「懷著在上面種樹的願景」。the 和 of 之間要用名詞。
【單字】wasteland：荒地。vision：願景。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "D",
     exp: `【理由】he was ____ to waste his time and money：別人認為他花時間和錢在荒地上是「瘋了」crazy。
【單字】in the beginning：起初。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "G",
     exp: `【理由】But 表示他沒有因為別人的看法停下來，而是「不理會」他們，ignored。需要過去式動詞。
【單字】soil：土壤。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "I",
     exp: `【理由】so…that… 表示「太…以致於」。必須一天澆好幾次水，是因為土地很「乾」dry。
【單字】water（動詞）：澆水。fetch：去取來。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "H",
     exp: `【理由】However 後面說第三年有幼樹開始生長，所以前兩年種的樹沒有一棵「存活」survived。
【單字】source：水源、來源。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "F",
     exp: `【理由】看到樹長起來，他大受「鼓舞」encouraged，於是種更多。Greatly encouraged by… 是分詞構句。
【單字】take shape：成形。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "B",
     exp: `【理由】他相信大自然能自己更新，不需要人類「干預」interference。
【單字】fertilizer：肥料。insecticide：殺蟲劑。renew：更新。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "A",
     exp: `【理由】原本是沒人使用的荒地，deserted property 指「荒廢的土地」，和後面的 beautiful forest 對比。
【單字】transform A into B：把 A 變成 B。property：房地產、地產。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "E",
     exp: `【理由】森林是他一手打造的，his creation 指「他的作品」。
【單字】medicinal：藥用的。variety：品種、種類。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "What is the speaker’s attitude toward the blood-type belief in Japan?",
     opts: ["Negative.", "Defensive.", "Objective.", "Encouraging."], ans: "C",
     exp: `【題意】作者對日本血型信仰的態度是什麼？
【理由】作者平實地介紹內容、各種應用和造成的問題，有指出缺乏科學證據，也提到有人覺得無害，沒有呼籲大家支持或反對，屬於客觀敘述。
【其他選項】
・Negative：雖然寫到歧視的問題，但全文以報導事實為主，沒有表示自己反對。
・Defensive：作者沒有替這種說法辯護，還說它缺乏科學證據。
・Encouraging：作者沒有鼓勵讀者相信或使用它。
【單字】attitude：態度。objective：客觀的。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "According to the examples mentioned in the passage, which blood type can we infer is the[b] LEAST[/b] favored in Japan?",
     opts: ["Type A.", "Type B.", "Type O.", "Type AB."], ans: "B",
     exp: `【題意】依文中例子推測，哪種血型在日本最不受歡迎？
【理由】B 型被描述為古怪、自我、自私；那位部長發脾氣後也把過失怪到自己是 B 型。
【其他選項】
・Type A：被認為敏感、追求完美、善於團隊合作，前首相還特地公開自己是這型。
・Type O：好奇又大方，只有固執一項缺點。
・Type AB：有藝術氣質，公司還專門用這型員工組成團隊。
【單字】favor：偏愛。eccentric：古怪的。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "Why did Prime Minister Ryu Matsumoto resign from office?",
     opts: ["He revealed his rival’s blood type.", "He was seen behaving rudely on TV.", "He blamed his failings on local officials.", "He was discriminated against because of blood type."], ans: "B",
     exp: `【題意】松本龍為什麼辭職？
【理由】文中說他和地方官員會面時脾氣很差的樣子被電視播出，因此被迫辭職，也就是在電視上被看到態度無禮。（題目稱他 Prime Minister，但文章說他是 a minister，也就是部長，作答以文章為準。）
【其他選項】
・revealed his rival's blood type：在官方簡歷中寫出自己和對手血型的是一位前首相，不是松本龍，也不是松本辭職的原因。
・blamed his failings on local officials：他把過失怪到自己的血型，不是怪地方官員。
・discriminated against：文中沒說他因血型受歧視，血型是他自己拿來解釋的理由。
【單字】resign：辭職。televise：電視播出。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "Which field is [b]NOT[/b] mentioned in the passage as being affected by blood-type beliefs?",
     opts: ["Education.", "Sports.", "Business.", "Medicine."], ans: "D",
     exp: `【題意】文中沒有提到血型信仰影響哪個領域？
【理由】全文沒有任何關於醫療的例子。
【其他選項】
・Education：幼兒園依血型採用不同教學法。
・Sports：日本女子壘球隊依血型調整訓練。
・Business：大公司依血型分派工作。
【單字】customize：量身訂做。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "Why did Jeanie Low invent the Kiddie Stool, according to the passage?",
     opts: ["Many other five-year-olds had problems reaching the bathroom sink.", "She did not think that plastic stools were tall enough for her.", "The stool in her bathroom was not firm and often got in the way.", "She was invited to enter an invention contest held by her school."], ans: "C",
     exp: `【題意】Jeanie 為什麼發明這個凳子？
【理由】家裡原來的凳子不穩（unstable），又讓浴室很雜亂（cluttered up），她想做一個穩固又能收起來的。比賽是她動手的機會。
【其他選項】
・Many other five-year-olds had problems：第一句只是說她像其他五歲小孩一樣要用凳子，不是為了別人。
・not tall enough：問題是不穩和礙事，文中沒說塑膠凳不夠高。
・She was invited to enter：她是得知學校有比賽後自己決定參加，不是受邀。
【單字】unstable：不穩的。fixture：固定裝置。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following statements is true about how the Kiddie Stool works?",
     opts: ["The Kiddie Stool will swing out only when the cabinet door opens.", "It uses hinges and magnets to keep the wooden pieces in place.", "It swings from left to right to be attached to the cabinet door.", "The platform is supported by two pieces of metal."], ans: "B",
     exp: `【題意】關於凳子的運作方式，何者正確？
【理由】鉸鏈讓木板能拉出和折回，磁鐵把收起的木板固定在櫃子上。
【其他選項】
・only when the cabinet door opens：凳子是從櫃門上向外翻出，不需要打開櫃門。
・from left to right：第一片是水平向外翻出，第二片往下垂，不是左右擺動。
・two pieces of metal：支撐踏板的是第二片木板，金屬的部分是鉸鏈。
【單字】hinge：鉸鏈。magnet：磁鐵。horizontally：水平地。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "What are the characteristics of Jeanie’s Kiddie Stool?",
     opts: ["Permanent and foldable.", "Fragile and eye-catching.", "Conventional and touching.", "Convenient and recyclable."], ans: "A",
     exp: `【題意】這個凳子有什麼特色？
【理由】它固定裝在櫃門上（permanent fixture），不用時可以折起來（fold back up）。
【其他選項】
・Fragile and eye-catching：文中說它很堅固（sturdy），不是易碎。
・Conventional and touching：這是新發明，不是傳統樣式。
・Convenient and recyclable：雖然方便，但文中完全沒談回收。
【單字】sturdy：堅固的。foldable：可折疊的。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following sayings best captures the spirit of Jeanie Low’s story?",
     opts: ["Failure is the mother of success.", "There’s nothing new under the sun.", "Necessity is the mother of invention.", "Genius is 1% inspiration and 99% perspiration."], ans: "C",
     exp: `【題意】哪句諺語最能代表這個故事的精神？
【理由】她因為家裡的凳子不好用、有實際需要，才想出新發明：需要為發明之母。
【其他選項】
・Failure is the mother of success：文中沒有提到她失敗過。
・There's nothing new under the sun：意思是沒有新鮮事，和發明新東西相反。
・1% inspiration and 99% perspiration：強調長期苦練流汗，文章強調的是需求和想像力。
【單字】necessity：需要。inspiration：靈感。perspiration：汗水。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "What is this article mainly about?",
     opts: ["Why people are moving away from their own countries.", "Why there are civil wars and violence in the Middle East.", "Why many schools have become shelters for displaced families.", "Why many children in the Middle East are not attending school."], ans: "D",
     exp: `【題意】本文主要在講什麼？
【理由】第一句點出主題：衝突使大量兒童無法上學，後面各段都在說明原因、現況和呼籲。
【其他選項】
・people are moving away：人口遷移只是孩子失學的原因之一。
・why there are civil wars：文中沒有分析戰爭為什麼發生。
・schools have become shelters：校舍當避難所只是第二段的一個例子。
【單字】conflict：衝突。attend school：上學。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "Why is “[b]Iraq[/b]” mentioned in the second paragraph?",
     opts: ["To convince people that temporary housing can be easily found.", "To prove that classrooms there are big enough to host many families.", "To give an example of why schools are not usable for children’s learning.", "To show how structural damages of school can affect the quality of education."], ans: "C",
     exp: `【題意】第二段為什麼提到伊拉克？
【理由】前文說校舍被拿來收容難民，接著舉伊拉克一間教室住到九戶為例，說明學校為什麼沒辦法讓孩子上課。
【其他選項】
・temporary housing can be easily found：擠進教室正表示住處很難找。
・classrooms there are big enough：重點是擁擠的窘境，不是教室很大。
・structural damages：這個例子講的是校舍被占用收容，不是建築受損，也沒談教學品質。
【單字】shelter：避難所。the displaced：流離失所的人。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "What does the phrase “[b]in the balance[/b]” in the last paragraph most likely mean?",
     opts: ["Being well taken care of.", "In an uncertain situation.", "Under control by the authority.", "Moving in the wrong direction."], ans: "B",
     exp: `【題意】片語 in the balance 最可能是什麼意思？
【理由】孩子已被趕出教室，未來能不能受教育還不確定，要看國際是否伸出援手。in the balance 就是「懸而未決、前途未卜」。
【其他選項】
・Being well taken care of：和上千萬兒童失學的情況相反。
・Under control by the authority：文中呼籲外界幫忙，看不出有當局掌控住情況。
・Moving in the wrong direction：指方向錯誤，這個片語沒有「方向」的意思，講的是結果還不確定。
【單字】prospect：前景。earnest：懇切的。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "According to the passage, which of the following statements is true?",
     opts: ["The war in Syria has been going on since 2011.", "More than nine thousand schools have been destroyed by wars.", "Thirteen million people have been forced to leave their homes in the Middle East.", "Forty percent of all children in the world are not attending schools due to ongoing conflict."], ans: "A",
     exp: `【題意】依本文，何者正確？
【理由】第三段說敘利亞內戰 2011 年開始，危機已進入第五年，表示仍在持續。
【其他選項】
・More than nine thousand schools：文中是 8,500 所學校無法使用，不到九千。
・Thirteen million people have been forced to leave：1,300 萬是失學兒童人數，不是離開家園的人數。
・Forty percent of all children in the world：四成指的是中東地區的兒童，不是全世界。
【單字】civil war：內戰。unusable：無法使用的。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "What is the purpose of the study described in this passage?",
     opts: ["To test if sea snakes lose body water at sea.", "To see whether sea snakes drink water offered to them.", "To find out if sea snakes are greatly reduced in population.", "To prove that sea snakes drink only water coming from rivers."], ans: "A",
     exp: `【題意】這項研究的目的是什麼？
【理由】第二段最後一句說，團隊想測試海蛇在海上是否會脫水，也就是身體是否會失去水分。
【其他選項】
・drink water offered to them：給水喝是用來檢驗脫水的方法，不是最終目的。
・greatly reduced in population：數量減少是文末的推測，不是研究要查的事。
・only water coming from rivers：文中說雨水是牠們唯一的淡水來源，沒提河水。
【單字】dehydrated：脫水的。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following is true about sea snakes?",
     opts: ["Their salt glands can remove the salt in the seawater.", "They can drink seawater when it mixes with rainwater.", "The ocean is like a desert to them since they don’t drink seawater.", "They usually live near the coastal area where there is more fresh water."], ans: "C",
     exp: `【題意】關於海蛇，何者正確？
【理由】海裡雖然到處是水，海蛇卻不能喝海水，沒下雨就沒水喝，對牠們來說海洋就像沙漠。
【其他選項】
・salt glands can remove the salt：第一段說牠們的鹽腺處理不了喝海水帶來的鹽分。
・when it mixes with rainwater：牠們喝的是浮在海面上的那層淡水，不是混了雨水的海水。
・near the coastal area：文中說牠們通常一直待在遠離陸地的地方。
【單字】excess：過多的。gland：腺體。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following is one of the findings of the study?",
     opts: ["If a sea snake was dried and weak, it drank more fresh water.", "If captured in the wet season, sea snakes drank a lot of fresh water.", "Most of the sea snakes had lost a lot of body water when captured.", "Dehydration is not a problem among sea snakes since they live at sea."], ans: "A",
     exp: `【題意】何者是研究的發現之一？
【理由】文中說越乾癟（withered）的蛇越可能喝水，也喝得越多。
【其他選項】
・captured in the wet season：雨季抓到的蛇幾乎都不喝。
・Most of the sea snakes had lost a lot：文中只說乾季抓到的蛇體內水分比雨季的少，乾季肯喝水的也只有約一半，推不出大多數蛇大量失水。
・Dehydration is not a problem：研究顯示海蛇會脫水，還可能因此數量減少。
【單字】correlate with：與…相關。withered：乾癟的。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "What can be inferred from the study?",
     opts: ["Sea snakes can easily survive long years of drought.", "Evolution will very likely enable sea snakes to drink seawater.", "Sea snakes will be the last creature affected by global warming.", "The sea snakes’ population distribution is closely related to rainfall."], ans: "D",
     exp: `【題意】從研究可以推論什麼？
【理由】海蛇靠雨水補充淡水，脫水又可能使某些地區的海蛇減少，所以牠們分布在哪裡、有多少，和降雨很有關係。
【其他選項】
・survive long years of drought：牠們只能忍受兩場雨之間一定程度的脫水，不代表撐得過多年乾旱。
・enable sea snakes to drink seawater：文中沒有任何內容預測牠們會演化出這種能力。
・the last creature affected by global warming：全文沒有談全球暖化。
【單字】endure：忍受。distribution：分布。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
相較於他們父母的世代，現今年輕人享受較多的自由和繁榮。`,
     sol: `In comparison with their parents’ generation, young people today enjoy more freedom and prosperity.
可以換的寫法：Compared with their parents’ generation；young people nowadays
（大考中心這一年只公布評分原則、部分詞句的譯法和常見錯誤，整句由 Claude 寫成。）`,
     exp: `【重點】
・相較於他們父母的世代：In comparison with / Compared with their parents' generation。「父母的」要用所有格 parents'。
・現今年輕人：young people today / nowadays。
・享受：enjoy，直接接受詞。
・較多的自由和繁榮：more freedom and prosperity。兩個都是不可數名詞，不加 s；「繁榮」不要漏掉，也注意拼字。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
但是在這個快速改變的世界中，他們必須學習如何有效地因應新的挑戰。`,
     sol: `However, in this rapidly changing world, they must learn how to react to new challenges effectively.
可以換的寫法：But；fast-changing world；should learn to react to new challenges effectively
（大考中心這一年只公布評分原則、部分詞句的譯法和常見錯誤，整句由 Claude 寫成。）`,
     exp: `【重點】
・在這個快速改變的世界中：in this rapidly changing world / fast-changing world。
・必須：must 或 should 後面直接接原形動詞，不加 to。
・學習如何因應：learn how to react to…。
・有效地：effectively（有效果地），不要寫成 efficiently（有效率地）。
・新的挑戰：new challenges，注意 challenges 的拼法。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`}
  ]
});
