// 學科能力測驗 英文 102 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-102", name: "102 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["B", "C", "A", "D", "C", "B", "A", "D", "B", "C", "C", "D", "A", "D", "C", "B", "D", "D", "B", "A", "D", "A", "B", "C", "C", "B", "A", "B", "A", "D", "D", "I", "E", "C", "B", "J", "A", "F", "G", "H", "A", "A", "D", "C", "D", "C", "D", "B", "A", "B", "C", "D", "B", "C", "D", "B"],
  passages: {
    "16-20": {title: "電話區碼", text: `An area code is a section of a telephone number which generally represents the geographical area that the phone receiving the call is based in. It is the two or three digits just before the local number. If the number __16__ is in the same area as the number making the call, an area code usually doesn’t need to be dialed. The local number, __17__, must always be dialed in its entirety.
The area code was introduced in the United States in 1947. It was created __18__ the format of XYX, with X being any number between 2-9 and Y being either 1 or 0. Cities and areas with higher populations would have a smaller first and third digit, and 1 as the center digit. New York, being the largest city in the United States, was __19__ the 212 area code, followed by Los Angeles at 213.
In countries other than the United States and Canada, the area code generally determines the __20__ of a call. Calls within an area code and often a small group of neighboring area codes are normally charged at a lower rate than outside the area code.`,
      tr: "區碼是電話號碼中代表受話地區的部分，位在市內號碼前面。如果對方和自己在同一區，通常不必撥區碼，市內號碼則一定要完整撥出。美國在 1947 年開始使用區碼，人口多的地方分到第一、三碼較小、中間是 1 的號碼，例如紐約是 212。在美國和加拿大以外的國家，區碼通常決定通話費用，同一區碼內（常也包括鄰近幾個區碼）的通話比撥到範圍外便宜。"},
    "21-25": {title: "硬幣的價值怎麼決定", text: "For coin collectors who invest money in coins, the value of a coin is determined by various factors. First, scarcity is a major determinant. __21__ a coin is, the more it is worth. Note, however, that rarity has little to do with the __22__ of a coin. Many thousand-year-old coins often sell for no more than a few dollars because there are a lot of them around, __23__ a 1913 Liberty Head Nickel may sell for over one million US dollars because there are only five in existence. Furthermore, the demand for a particular coin will also __24__ influence coin values. Some coins may command higher prices because they are more popular with collectors. For example, a 1798 dime is much rarer than a 1916 dime, but the __25__ sells for significantly more, simply because many more people collect early 20[sup]th[/sup] century dimes than dimes from the 1700s.",
      tr: "收藏家眼中，硬幣的價值取決於幾項因素。首先是稀有程度，愈稀有愈值錢，但稀有和年代久遠沒什麼關係：許多千年古幣因為存世很多，只值幾美元；1913 年的自由女神頭像五分鎳幣只有五枚，可賣超過一百萬美元。其次是需求，受收藏家歡迎的硬幣價格較高，例如 1916 年的十分幣雖然不如 1798 年的稀有，卻賣得貴很多。"},
    "26-30": {title: "心理學家比奈與智力測驗", text: "French psychologist Alfred Binet (1859-1911) took a different approach from most other psychologists of his day: He was interested in the workings of the __26__ mind rather than the nature of mental illness. He wanted to find a way to measure the ability to think and reason, apart from education in any particular field. In 1905 he developed a test in which he __27__ children do tasks such as follow commands, copy patterns, name objects, and put things in order or arrange them properly. He later created a standard of measuring children’s intelligence __28__ the data he had collected from the French children he studied. If 70 percent of 8-year-olds could pass a particular test, then __29__ on the test represented an 8-year-old’s level of intelligence. From Binet’s work, the phrase “intelligence quotient” (“IQ”) entered the English vocabulary. The IQ is the ratio of “mental age” to chronological age times 100, with 100 __30__ the average. So, an 8-year-old who passes the 10-year-old’s test would have an IQ of 10/8 times 100, or 125.",
      tr: "法國心理學家 Alfred Binet 和當時多數心理學家不同，他想了解的是一般人的心智怎麼運作，而不是精神疾病，並希望能撇開專業教育來測量思考和推理能力。1905 年他設計測驗讓兒童完成各種任務，後來根據法國兒童的資料訂出智力的衡量標準。「智商」一詞就來自他的研究：心智年齡除以實際年齡再乘以 100，平均值是 100。"},
    "31-40": {title: "面臨危機的珊瑚礁", text: `Often called “rainforests of the sea,” coral reefs provide a home for 25% of all species in the ocean. They are stony structures full of dark hideaways where fish and sea animals can lay their eggs and __31__ from predators. Without these underwater “apartment houses,” there would be fewer fish in the ocean. Some species might even become __32__ or disappear completely.
There are thousands of reefs in the world; __33__, however, they are now in serious danger. More than one-third are in such bad shape that they could die within ten years. Many might not even __34__ that long! Scientists are working hard to find out what leads to this destruction. There are still a lot of questions unanswered, but three main causes have been __35__.
The first cause is pollution on land. The pollutants run with rainwater into rivers and streams, which __36__ the poisons into the ocean. Chemicals from the poisons kill reefs or make them weak, so they have less __37__ to diseases.
Global warming is another reason. Higher ocean temperatures kill the important food source for the coral—the algae, the tiny greenish-gold water plants that live on coral. When the algae die, the coral loses its color and it also dies __38__. This process, known as “coral bleaching,” has happened more and more frequently in recent years.
The last factor contributing to the __39__ of coral reefs is people. People sometimes crash into reefs with their boats or drop anchors on them, breaking off large chunks of coral. Divers who walk on reefs can also do serious damage. Moreover, some people even break coral off to collect for __40__ since it is so colorful and pretty.
How can we help the reefs? We need to learn more about them and work together to stop the activities that may threaten their existence.`,
      bank: ["resistance", "identified", "last", "escape", "sadly", "eventually", "disappearance", "souvenirs", "endangered", "carry"],
      tr: "珊瑚礁有「海中雨林」之稱，供海洋中四分之一的物種棲息，讓魚類和海洋動物產卵、躲避掠食者。可惜全世界許多珊瑚礁正陷入嚴重危機，超過三分之一可能在十年內死亡。已知的三大原因是：陸地污染物順著河川流入海洋、全球暖化使珊瑚賴以為生的藻類死亡而造成白化，以及人類的破壞，例如船隻撞擊、下錨、潛水者踩踏和採集珊瑚。我們需要更了解珊瑚礁，一起阻止這些危害。"},
    "41-44": {title: "瑞士刀的由來", text: `The Swiss army knife is a popular device that is recognized all over the world. In Switzerland, there is a saying that every good Swiss citizen has one in his or her pocket. But the knife had humble beginnings.
In the late nineteenth century, the Swiss army issued its soldiers a gun that required a special screwdriver to dismantle and clean it. At the same time, canned food was becoming common in the army. Swiss generals decided to issue each soldier a standard knife to serve both as a screwdriver and a can opener.
[b]It[/b] was a lifesaver for Swiss knife makers, who were struggling to compete with cheaper German imports. In 1884, Carl Elsener, head of the Swiss knife manufacturer Victorinox, seized that opportunity with both hands, and designed a soldier’s knife that the army loved. It was a simple knife with one big blade, a can opener, and a screwdriver.
A few years after the soldier’s knife was issued, the “Schweizer Offizier Messer,” or Swiss Officer’s Knife, came on the market. Interestingly, the Officer’s Knife was never given to those serving in the army. The Swiss military purchasers considered the new model with a corkscrew for opening wine not “essential for survival,” so officers had to buy this new model by themselves. But its special multi-functional design later launched the knife as a global brand. After the Second World War, a great number of American soldiers were stationed in Europe. And as they could buy the Swiss army knife at shops on military bases, they bought huge quantities of them. However, it seems that “Schweizer Offizier Messer” was too difficult for them to say, so they just called it the Swiss army knife, and that is the name it is now known by all over the world.`,
      tr: "19 世紀末，瑞士軍隊發給士兵的槍需要特殊螺絲起子拆解清理，軍中罐頭食品也日漸普遍，將領因此決定每人配發一把能當螺絲起子和開罐器的刀。這個決定救了被便宜德國貨壓著打的瑞士刀匠，Victorinox 的負責人設計出軍隊喜愛的士兵刀。幾年後，附紅酒開瓶鑽的軍官刀上市，軍方認為不是必需品，沒有配發。二戰後駐歐美軍大量購買，嫌德文名稱難唸，直接叫它 Swiss army knife。"},
    "45-48": {title: "太空垃圾問題", text: `Space is where our future is—trips to the Moon, Mars and beyond. Most people would think that aside from comets and stars there is little else out there. But, since our space journey started we have left so much trash there that scientists are now concerned that if we don’t clean it up, we may all be in mortal danger.
The first piece of space junk was created in 1964, when the American satellite Vanguard I stopped operating and lost its connection with the ground center. However, since it kept orbiting around the Earth without any consequences, scientists became increasingly comfortable abandoning things that no longer served any useful purpose in space.
It is estimated that there are currently over 500,000 pieces of man-made trash orbiting the Earth at speeds of up to 17,500 miles per hour. The junk varies from tiny pieces of paint chipped off rockets to cameras, huge fuel tanks, and even odd items like the million-dollar tool kit that astronaut Heidemarie Stefanyshyn-Piper lost during a spacewalk.
The major problem with the space trash is that it may hit working satellites and damage traveling spacecraft. Moreover, pieces of junk may collide with each other and break into fragments which fall back to the Earth. To avoid this, scientists have devised several ways for clearing the sky. Ground stations have been built to monitor larger pieces of space trash to prevent them from crashing into working satellites or space shuttles. Future plans include a cooperative effort among many nations to stop littering in space and to clean up the trash already there.`,
      tr: "人類開始探索太空後，留下的垃圾多到讓科學家擔心。1964 年美國衛星 Vanguard I 停止運作，成了第一件太空垃圾；因為它繞著地球轉也沒造成影響，大家就愈來愈不在意丟棄物品。如今超過 50 萬件人造垃圾高速繞行地球，小到油漆碎片，大到燃料槽。它們可能撞壞衛星和太空船，或互撞後碎片落回地球。目前已設地面站監控較大的垃圾，未來計畫各國合作清理。"},
    "49-52": {title: "能量飲料與酒測", text: `An alcohol breath test (ABT) is often used by the police to find out whether a person is drunk while driving. In the United States, the legal blood alcohol limit is 0.08% for people aged 21 years or older, while people under 21 are not allowed to drive a car with any level of alcohol in their body. A “positive” test result, a result over the legal limit, allows the police to arrest the driver. However, many people who tested positive on the test have claimed that they only drank a “non-alcoholic” energy drink. Can one of these energy drinks really cause someone to test positive on an ABT? Researchers in Missouri set up an experiment to find out.
First, the amount of alcohol in 27 different popular energy drinks was measured. All but one had an alcohol level greater than 0.005%. In nine of the 27 drinks, the alcohol level was at least 0.096%. The scientists then investigated the possibility that these small levels of alcohol could be detected by an ABT. They asked test subjects to drink a full can or bottle of an energy drink and then gave each subject an ABT one minute and 15 minutes after the drink was finished.
For 11 of the 27 energy drinks, the ABT did detect the presence of alcohol if the test was given within one minute after the drink was taken. However, alcohol could not be detected for any of the drinks if the test was given 15 minutes after the drink was consumed. This shows that when the test is taken plays a crucial role in the test result. The sooner the test is conducted after the consumption of these drinks, the more likely a positive alcohol reading will be obtained.`,
      tr: "警察常用吐氣酒測檢查駕駛是否酒醉。美國 21 歲以上的法定血液酒精上限是 0.08%，未滿 21 歲則體內不得有任何酒精。有些酒測超標的人聲稱只喝了「無酒精」能量飲料，密蘇里州的研究人員因此做實驗：他們檢測 27 種飲料，發現除一種外都含少量酒精，再請受試者喝完後分別在 1 分鐘和 15 分鐘受測。結果喝完立刻測，有 11 種驗得出酒精；15 分鐘後全部驗不出。"},
    "53-56": {title: "印度人額頭上的紅點", text: `The majority of Indian women wear a red dot between their eyebrows. While it is generally taken as an indicator of their marital status, the practice is primarily related to the Hindu religion. The dot goes by different names in different Hindi dialects, and “bindi” is the one that is most commonly known. Traditionally, the dot carries no gender restriction: Men as well as women wear it. However, the tradition of men wearing it has faded in recent times, so nowadays we see a lot more women than men wearing one.
The position of the bindi is standard: center of the forehead, close to the eyebrows. It represents a third, or inner eye. Hindu tradition holds that all people have three eyes: The two outer ones are used for seeing the outside world, and the third one is there to focus inward toward God. As such, the dot signifies piety and serves as a constant reminder to keep God in the front of a believer’s thoughts.
Red is the traditional color of the dot. It is said that in ancient times a man would place a drop of blood between his wife’s eyes to seal their marriage. According to Hindu beliefs, the color red is believed to bring good fortune to the married couple. Today, people go with different colors depending upon their preferences. Women often wear dots that match the color of their clothes. Decorative or sticker bindis come in all sizes, colors and variations, and can be worn by young and old, married and unmarried people alike. Wearing a bindi has become more of a fashion statement than a religious custom.`,
      tr: "多數印度女性眉間點著紅點，一般視為已婚的標誌，但這個習俗主要和印度教有關。紅點最常見的名稱是 bindi，傳統上男女都可以點，現在以女性居多。它位在額頭中央，代表向內朝向神的第三隻眼，提醒信徒心中有神。傳統用紅色，是相信能為夫妻帶來好運。如今顏色和樣式很多，還有貼紙款，不分年齡、婚否都能佩戴，時尚意味已經大於宗教意義。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "It rained so hard yesterday that the baseball game had to be ____ until next Saturday.",
     opts: ["surrendered", "postponed", "abandoned", "opposed"], ans: "B",
     exp: `【題意】昨天雨下得很大，棒球賽只好 ____ 到下週六。
【理由】因雨改到下週六舉行，是「延期」postpone。
【其他選項】surrendered 投降、交出；abandoned 放棄、取消（不會接「直到下週六」）；opposed 反對。
【單字】rain hard：下大雨。until：直到。`},
    // 2
    {sec: "詞彙題", q: "As more people rely on the Internet for information, it has ____ newspapers as the most important source of news.",
     opts: ["distributed", "subtracted", "replaced", "transferred"], ans: "C",
     exp: `【題意】愈來愈多人靠網路取得資訊，它已經 ____ 報紙，成為最重要的新聞來源。
【理由】網路現在是最重要的來源，表示它「取代」了報紙：replace。
【其他選項】distributed 分發；subtracted 減去（用在算術）；transferred 轉移、調動。
【單字】rely on：依賴。source：來源。`},
    // 3
    {sec: "詞彙題", q: "Having saved enough money, Joy ____ two trips for this summer vacation, one to France and the other to Australia.",
     opts: ["booked", "observed", "enclosed", "deposited"], ans: "A",
     exp: `【題意】存夠了錢，Joy 為這個暑假 ____ 了兩趟旅行，一趟去法國，一趟去澳洲。
【理由】旅行要事先「預訂」，用 book。
【其他選項】observed 觀察、遵守；enclosed 隨信附上、圍住；deposited 存款、放置。
【單字】save money：存錢。trip：旅行。`},
    // 4
    {sec: "詞彙題", q: "Since I do not fully understand your proposal, I am not in the position to make any ____ on it.",
     opts: ["difference", "solution", "demand", "comment"], ans: "D",
     exp: `【題意】因為我還沒完全了解你的提案，沒有立場對它做任何 ____。
【理由】不了解就不便評論，make a comment on 是「對…發表意見」。
【其他選項】difference 差異（make a difference 是「有影響」，和前句理由接不上）；solution 解決辦法（接的介系詞是 to）；demand 要求。
【單字】proposal：提案。be in the position to：有立場、有資格。`},
    // 5
    {sec: "詞彙題", q: "Betty was ____ to accept her friend’s suggestion because she thought she could come up with a better idea herself.",
     opts: ["tolerable", "sensitive", "reluctant", "modest"], ans: "C",
     exp: `【題意】Betty 很 ____ 接受朋友的建議，因為她覺得自己能想出更好的點子。
【理由】覺得自己的點子更好，就不太願意接受別人的：be reluctant to 是「不情願」。
【其他選項】tolerable 可忍受的；sensitive 敏感的；modest 謙虛的（和她的想法相反）。
【單字】suggestion：建議。come up with：想出。`},
    // 6
    {sec: "詞彙題", q: "The bank tries its best to attract more customers. Its staff members are always available to provide ____ service.",
     opts: ["singular", "prompt", "expensive", "probable"], ans: "B",
     exp: `【題意】銀行努力吸引更多顧客，行員隨時可以提供 ____ 服務。
【理由】能吸引顧客的是又快又即時的服務：prompt service。
【其他選項】singular 單一的、非凡的；expensive 昂貴的（吸引不了顧客）；probable 很可能的。
【單字】attract：吸引。staff：員工。available：有空的、可提供的。`},
    // 7
    {sec: "詞彙題", q: "John’s part-time experience at the cafeteria is good ____ for running his own restaurant.",
     opts: ["preparation", "recognition", "formation", "calculation"], ans: "A",
     exp: `【題意】John 在自助餐廳打工的經驗，對他自己開餐廳是很好的 ____。
【理由】先打工累積經驗，是為開店做「準備」：preparation for。
【其他選項】recognition 認可、認出；formation 形成、隊形；calculation 計算。
【單字】part-time：兼職的。run a restaurant：經營餐廳。`},
    // 8
    {sec: "詞彙題", q: "Women’s fashions are ____ changing: One season they may favor pantsuits, but the next season they may prefer miniskirts.",
     opts: ["lately", "shortly", "relatively", "constantly"], ans: "D",
     exp: `【題意】女性時尚 ____ 在變：這一季可能流行褲裝，下一季又可能偏好迷你裙。
【理由】每一季都不同，表示「不斷地」改變：constantly。
【其他選項】lately 最近（多和完成式連用，也沒表達「一直變」）；shortly 不久後；relatively 相對地。
【單字】favor：偏愛。pantsuit：褲裝。`},
    // 9
    {sec: "詞彙題", q: "Standing on the seashore, we saw a ____ of seagulls flying over the ocean before they glided down and settled on the water.",
     opts: ["pack", "flock", "herd", "school"], ans: "B",
     exp: `【題意】站在海邊，我們看到一 ____ 海鷗飛過海面，之後滑翔下來停在水上。
【理由】鳥群的量詞用 flock：a flock of seagulls。
【其他選項】pack 用在狼、狗等；herd 用在牛、象等獸群；school 用在魚群。
【單字】seagull：海鷗。glide：滑翔。`},
    // 10
    {sec: "詞彙題", q: "The book is not only informative but also ____, making me laugh and feel relaxed while reading it.",
     opts: ["understanding", "infecting", "entertaining", "annoying"], ans: "C",
     exp: `【題意】這本書不只內容豐富，也很 ____，讓我邊看邊笑、覺得放鬆。
【理由】讓人發笑、放鬆，就是「有趣的、有娛樂性的」entertaining。
【其他選項】understanding 善解人意的；infecting 使人感染的；annoying 惱人的（和笑、放鬆相反）。
【單字】informative：增長知識的。`},
    // 11
    {sec: "詞彙題", q: "After working in front of my computer for the entire day, my neck and shoulders got so ____ that I couldn’t even turn my head.",
     opts: ["dense", "harsh", "stiff", "concrete"], ans: "C",
     exp: `【題意】在電腦前工作一整天後，我的脖子和肩膀變得好 ____，連頭都轉不動。
【理由】肌肉「僵硬」用 stiff。
【其他選項】dense 濃密的；harsh 嚴厲的、刺耳的；concrete 具體的、混凝土的。
【單字】entire：整個的。`},
    // 12
    {sec: "詞彙題", q: "Getting a flu shot before the start of flu season gives our body a chance to build up protection against the ____ that could make us sick.",
     opts: ["poison", "misery", "leak", "virus"], ans: "D",
     exp: `【題意】流感季開始前打疫苗，讓身體有機會建立對抗會使我們生病的 ____ 的防護力。
【理由】流感是由病毒引起的，疫苗防的是 virus。
【其他選項】poison 毒藥；misery 痛苦、悲慘；leak 漏洞、滲漏。
【單字】flu shot：流感疫苗。build up：建立。`},
    // 13
    {sec: "詞彙題", q: "The kingdom began to ____ after the death of its ruler, and was soon taken over by a neighboring country.",
     opts: ["collapse", "dismiss", "rebel", "withdraw"], ans: "A",
     exp: `【題意】統治者死後，王國開始 ____，很快就被鄰國併吞。
【理由】國家「瓦解、崩潰」用 collapse。
【其他選項】dismiss 解散、解僱（後面要接受詞，不是國家自己瓦解）；rebel 反叛（是人民反叛，不是王國）；withdraw 撤退、提款。
【單字】ruler：統治者。take over：接管。`},
    // 14
    {sec: "詞彙題", q: "Though Kevin failed in last year’s singing contest, he did not feel ____. This year he practiced day and night and finally won first place in the competition.",
     opts: ["relieved", "suspected", "discounted", "frustrated"], ans: "D",
     exp: `【題意】雖然 Kevin 去年歌唱比賽失利，他並不覺得 ____。今年他日夜練習，終於拿到第一名。
【理由】失敗了卻沒有喪氣，所以繼續苦練：frustrated 是「挫折的」。
【其他選項】relieved 鬆一口氣的；suspected 被懷疑的；discounted 打折的、被忽視的。
【單字】contest：比賽。competition：競賽。`},
    // 15
    {sec: "詞彙題", q: "Emma and Joe are looking for a live-in babysitter for their three-year-old twins, ____ one who knows how to cook.",
     opts: ["initially", "apparently", "preferably", "considerably"], ans: "C",
     exp: `【題意】Emma 和 Joe 要替三歲雙胞胎找住在家裡的保母，____ 是會做飯的。
【理由】會做飯是希望有的加分條件，preferably 是「最好是」。
【其他選項】initially 起初；apparently 顯然；considerably 相當多地。
【單字】live-in：住在雇主家的。twins：雙胞胎。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["calling", "being called", "having called", "has been calling"], ans: "B",
     exp: `【理由】the number being called 是「被撥打的號碼」，號碼是被打的一方，要用被動的分詞片語。後半句的 the number making the call 才是打電話的一方。
【其他選項】calling 主動，變成號碼自己在打電話；having called 主動完成式；has been calling 是動詞，句中已經有動詞 is。
【單字】area code：區碼。dial：撥號。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["in fact", "to illustrate", "at the same time", "on the other hand"], ans: "D",
     exp: `【理由】前一句說區碼通常不用撥，這句說市內號碼一定要撥完整，兩者對比，用 on the other hand（另一方面）。
【其他選項】in fact 事實上，用來加強或更正前句；to illustrate 舉例說明，後面要接例子；at the same time 同時，只表示兩事並存，點不出「可以不撥」和「一定要撥」的對比。
【單字】in its entirety：完整地。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["for", "as", "by", "in"], ans: "D",
     exp: `【理由】in the format of 是「以…的格式」。
【其他選項】for、as、by 都不和 the format of 搭配表示「採用某種格式」。
【單字】format：格式。digit：數字。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["reserved", "assigned", "represented", "assembled"], ans: "B",
     exp: `【理由】紐約是最大城市，所以「被分配到」212：be assigned。
【其他選項】reserved 保留、預訂；represented 代表（是區碼代表地區，不是紐約代表區碼）；assembled 集合、組裝。
【單字】population：人口。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["cost", "format", "quality", "distance"], ans: "A",
     exp: `【理由】後句說區內通話費率較低，可知區碼決定通話的「費用」cost。
【其他選項】format 格式；quality 品質；distance 距離（文章談的是收費高低）。
【單字】charge：收費。rate：費率。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["Rare as", "The rare", "Rarest", "The rarer"], ans: "D",
     exp: `【理由】「The ＋比較級…, the ＋比較級…」表示「愈…就愈…」。後半是 the more it is worth，前半用 The rarer。
【其他選項】Rare as 是「雖然稀有」；The rare 不是比較級；Rarest 是最高級。
【單字】scarcity：稀少。determinant：決定因素。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["age", "shape", "size", "weight"], ans: "A",
     exp: `【理由】後面舉例：千年古幣因為數量多而不值錢，可見稀有和「年代」age 沒什麼關係。
【其他選項】shape 形狀、size 大小、weight 重量：後面的例子比的是新舊，和這三項無關。
【單字】have little to do with：和…沒什麼關係。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["since", "while", "whether", "if"], ans: "B",
     exp: `【理由】前面是數量多、只值幾美元的古幣，後面是只有五枚、值百萬的硬幣，兩相對比用 while（而）。
【其他選項】since 因為；whether 是否；if 如果。三者都表達不出對比。
【單字】in existence：現存的。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["merely", "hardly", "greatly", "roughly"], ans: "C",
     exp: `【理由】下文說熱門硬幣價格明顯較高，表示需求對價值的影響很「大」：greatly。
【其他選項】merely 僅僅；hardly 幾乎不（意思相反）；roughly 大約、粗略地。
【單字】demand：需求。influence：影響。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["older", "better", "latter", "bigger"], ans: "C",
     exp: `【理由】前面依序提到 1798 年和 1916 年的十分幣，the latter 指「後者」，也就是 1916 年的。下文說收藏 20 世紀初十分幣的人多得多，可以確認。
【其他選項】older 較舊的（那是 1798 年的，和下文理由相反）；better 較好的、bigger 較大的：文章沒有比較品相或大小。
【單字】dime：十分硬幣。significantly：顯著地。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["contrary", "normal", "detective", "mutual"], ans: "B",
     exp: `【理由】和「精神疾病」相對的，是「正常的」心智：the normal mind。
【其他選項】contrary 相反的；detective 偵探的；mutual 互相的。
【單字】approach：方法、取向。mental illness：精神疾病。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["had", "kept", "wanted", "asked"], ans: "A",
     exp: `【理由】空格後是「受詞 children ＋原形動詞 do」，只有使役動詞 had 能這樣用：had children do（讓兒童做）。
【其他選項】kept 後面要接 V-ing 或形容詞；wanted 和 asked 後面要接 to do。
【單字】command：指令。arrange：排列。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["composed of", "based on", "resulting in", "fighting against"], ans: "B",
     exp: `【理由】衡量標準是「根據」他蒐集的資料訂出來的：based on。
【其他選項】composed of 由…組成（標準不是由資料拼成的東西）；resulting in 導致；fighting against 對抗。
【單字】standard：標準。data：資料。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["success", "objection", "agreement", "discovery"], ans: "A",
     exp: `【理由】前面說如果 70% 的八歲兒童能「通過」某測驗，那麼在該測驗上「成功」success 就代表八歲的智力程度。
【其他選項】objection 反對；agreement 同意；discovery 發現。三者都不是 pass 的意思。
【單字】represent：代表。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["is", "are", "been", "being"], ans: "D",
     exp: `【理由】with ＋名詞＋分詞，用來補充說明：with 100 being the average（以 100 作為平均值）。
【其他選項】is、are 是限定動詞，with 後面不能接完整子句；been 是過去分詞，要和 have 連用。
【單字】ratio：比例。chronological age：實際年齡。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "D",
     exp: `【理由】and 前後是兩個原形動詞：lay their eggs and escape from predators（產卵並躲避掠食者）。
【單字】hideaway：藏身處。predator：掠食者。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "I",
     exp: `【理由】become 後接形容詞，又和 disappear completely 並列，是「瀕臨絕種的」endangered。
【單字】species：物種。completely：完全地。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "E",
     exp: `【理由】前面說世界上有數千座珊瑚礁，however 轉到它們正陷入危機，這裡用副詞 sadly（令人難過的是）表達惋惜。
【單字】reef：礁。in danger：處於危險中。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "C",
     exp: `【理由】might not even 後接原形動詞。前句說可能十年內死亡，這句說很多甚至「撐」不了那麼久：last。
【單字】in bad shape：狀況很差。destruction：毀壞。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "B",
     exp: `【理由】have been 後接過去分詞形成被動：三個主要原因已經被「找出」identified。
【單字】cause：原因。unanswered：尚未解答的。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "J",
     exp: `【理由】which 指河川溪流，它們把毒物「帶」進海裡：carry the poisons into the ocean。
【單字】pollutant：污染物。stream：溪流。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "A",
     exp: `【理由】化學物質使珊瑚變虛弱，所以對疾病的「抵抗力」較差：resistance to diseases。
【單字】chemical：化學物質。weak：虛弱的。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "F",
     exp: `【理由】藻類死掉後，珊瑚先失去顏色，「最後」也跟著死亡：eventually。
【單字】algae：藻類。bleaching：白化、漂白。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "G",
     exp: `【理由】the ＋名詞＋ of coral reefs。全段談破壞珊瑚礁的原因，這裡是珊瑚礁的「消失」disappearance。
【單字】factor：因素。contribute to：促成。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "H",
     exp: `【理由】有人把珊瑚折下來收集，當作「紀念品」souvenirs，因為它色彩漂亮。
【單字】anchor：錨。chunk：大塊。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "What is the main purpose of the passage?",
     opts: ["To explain the origin of the Swiss army knife.", "To introduce the functions of the Swiss army knife.", "To emphasize the importance of the Swiss army knife.", "To tell a story about the designer of the Swiss army knife."], ans: "A",
     exp: `【理由】全文從軍隊的需求、士兵刀的設計講到名稱的由來，重點是瑞士刀的「起源」。
【其他選項】
・「introduce the functions」：功能只是敘述中順帶提到，不是主旨。
・「emphasize the importance」：文章沒有在論證它多重要，而是在講它怎麼來的。
・「the designer」：設計者 Elsener 只出現在其中一段。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "What does “[b]It[/b]” in the third paragraph refer to?",
     opts: ["The Swiss army needed a knife for every soldier.", "Every good Swiss citizen had a knife in his pocket.", "Swiss knives were competing with imported knives.", "Canned food was becoming popular in the Swiss army."], ans: "A",
     exp: `【理由】It 指上一段最後那件事：將領決定每個士兵配發一把標準刀具。也就是軍隊需要每人一把刀，這筆訂單救了瑞士刀匠。
【其他選項】
・「Every good Swiss citizen」：那是第一段提到的俗諺，和刀匠的生意無關。
・「competing with imported knives」：這是刀匠原本的困境，不會是救星。
・「Canned food」：罐頭普及只是需要開罐器的原因之一，直接帶來生意的是軍隊要配發刀具。
【單字】lifesaver：救星。struggle：掙扎。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "Why didn’t the Swiss army purchase the Swiss Officer’s Knife?",
     opts: ["The design of the knife was too simple.", "The knife was sold out to American soldiers.", "The army had no budget to make the purchase.", "The new design was not considered necessary for officers to own."], ans: "D",
     exp: `【理由】文中說軍方採購人員認為附開瓶器的新款不是「求生必需品」，所以軍官要自己買。
【其他選項】
・「too simple」：軍官刀功能更多；簡單的是士兵刀。
・「sold out to American soldiers」：美軍大量購買是二戰以後的事，和當初不採購無關。
・「no budget」：文章沒說經費不足，理由是認為非必要。
【單字】essential：必要的。corkscrew：開瓶塞鑽。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "Who gave the name “the Swiss army knife” to the knife discussed in the passage?",
     opts: ["Carl Elsener.", "Swiss generals.", "American soldiers.", "German businessmen."], ans: "C",
     exp: `【理由】最後一段說美軍覺得德文名稱太難唸，就改叫它 Swiss army knife。
【其他選項】
・「Carl Elsener」：是設計士兵刀的人，文中沒說他取了這個英文名。
・「Swiss generals」：他們決定配發刀具，沒有命名。
・「German businessmen」：德國只出現在便宜的進口刀具。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "What was the first piece of man-made space trash?",
     opts: ["A camera.", "A tool kit.", "A fuel tank.", "A broken satellite."], ans: "D",
     exp: `【理由】第二段說第一件太空垃圾出現於 Vanguard I 衛星停止運作、和地面中心失聯時，也就是一顆壞掉的衛星。
【其他選項】
・「camera」「tool kit」「fuel tank」：第三段舉它們當作現在各式各樣垃圾的例子，不是第一件。
【單字】junk：廢棄物。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "Why were scientists [b]NOT[/b] concerned about space trash in the beginning?",
     opts: ["It no longer served any useful purpose.", "It was millions of miles away from the Earth.", "It did not cause any problems.", "It was regarded as similar to comets and stars."], ans: "C",
     exp: `【理由】第二段說它繼續繞地球轉，without any consequences（沒造成任何後果），科學家因此放心丟棄。
【其他選項】
・「no longer served any useful purpose」：這是被丟棄的原因，不是不擔心的原因。
・「millions of miles away」：它繞著地球轉，文章沒說離得很遠。
・「similar to comets and stars」：文章只說一般人以為太空中除了彗星和恆星沒什麼東西。
【單字】consequence：後果。abandon：丟棄。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following statements is true about space junk?",
     opts: ["It is huge, heavy machines.", "It never changes position.", "It floats slowly around the Earth.", "It may cause problems for space shuttles."], ans: "D",
     exp: `【理由】最後一段說地面站監控大型垃圾，避免它們撞上衛星或太空梭，可見它們會給太空梭帶來麻煩。
【其他選項】
・「huge, heavy machines」：也有小到油漆碎片的垃圾。
・「never changes position」：它們一直繞著地球移動。
・「floats slowly」：時速可高達 17,500 英里，一點也不慢。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "What has been done about the space trash problem?",
     opts: ["Scientists have cleaned up most of the trash.", "Large pieces of space trash are being closely watched.", "Many nations have worked together to stop polluting space.", "Ground stations are built to help store the trash properly in space."], ans: "B",
     exp: `【理由】文中說已經建了地面站監控較大的太空垃圾，也就是大型碎片正受到嚴密注意。
【其他選項】
・「cleaned up most of the trash」：清理還只是未來的計畫。
・「have worked together」：各國合作屬於 future plans，還沒做到。
・「store the trash」：地面站的工作是監控，不是在太空儲存垃圾。
【單字】monitor：監控。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "For a person who just turned 20, what is the legal alcohol level allowed while driving in the US?",
     opts: ["0.000%.", "0.005%.", "0.080%.", "0.096%."], ans: "A",
     exp: `【理由】剛滿 20 歲屬於未滿 21 歲，文中說這些人體內有任何酒精都不准開車，所以容許值是 0.000%。
【其他選項】
・「0.005%」：這是檢測飲料時提到的含量門檻，和法律無關。
・「0.080%」：這是 21 歲以上的上限。
・「0.096%」：這是九種飲料至少達到的酒精濃度。
【單字】legal limit：法定上限。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "What is the purpose of the Missouri experiment?",
     opts: ["To introduce a new method of calculating blood alcohol levels.", "To discover the relation between energy drinks and ABT test results.", "To warn about the dangers of drinking energy drinks mixed with alcohol.", "To challenge the current legal alcohol limit for drivers in the United States."], ans: "B",
     exp: `【理由】第一段末提問：能量飲料真的會讓人酒測呈陽性嗎？實驗就是要找出能量飲料和酒測結果的關係。
【其他選項】
・「new method of calculating」：實驗沒有發明新的計算方法。
・「mixed with alcohol」：研究的是標示「無酒精」的飲料本身，不是摻酒喝。
・「challenge the current legal alcohol limit」：文章只說明法定上限，沒有質疑它。
【單字】detect：偵測。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "What were the participants of the experiment asked to do after they finished their energy drink?",
     opts: ["To line up in the laboratory.", "To recall the drink brands.", "To take an alcohol breath test.", "To check their breath for freshness."], ans: "C",
     exp: `【理由】第二段說受試者喝完一整罐或一瓶後，在 1 分鐘和 15 分鐘時接受酒測。
【其他選項】
・「line up」：沒提到排隊。
・「recall the drink brands」：沒要求回想品牌。
・「freshness」：測的是吐氣中的酒精，不是口氣清新。
【單字】subject：受試者。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "What is the most important factor that affects the ABT test result for energy drink consumers?",
     opts: ["The age of the person who takes the test.", "The place where the test is given.", "The equipment that the test uses.", "The time when the test is taken."], ans: "D",
     exp: `【理由】最後一段說何時受測是關鍵：喝完愈快測，愈可能測出酒精，15 分鐘後就驗不出來。
【其他選項】
・「age」：文章只說年齡會影響法定上限，沒有說年齡會影響酒測結果。
・「place」：文章沒談測試地點。
・「equipment」：文章沒比較不同儀器。
【單字】crucial：關鍵的。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "Why did people in India start wearing a red dot on their forehead?",
     opts: ["To indicate their social rank.", "To show their religious belief.", "To display their financial status.", "To highlight their family background."], ans: "B",
     exp: `【理由】第一段說這個做法主要和印度教有關，第二段說紅點提醒信徒心中有神，可見起初是表示宗教信仰。
【其他選項】
・「social rank」：文章沒提到社會階級。
・「financial status」：全文沒有提到財富或經濟地位，紅點連到的是宗教和婚姻。
・「family background」：紅點常被看作婚姻狀態的標誌，但沒有表示家世。
【單字】marital status：婚姻狀況。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "What is the significance of the third eye in Hindu tradition?",
     opts: ["To stay in harmony with nature.", "To observe the outside world more clearly.", "To pay respect to God.", "To see things with a subjective view."], ans: "C",
     exp: `【理由】第二段說第三隻眼是向內注視神，紅點代表虔誠、提醒把神放在心上，也就是表達對神的敬意。
【其他選項】
・「harmony with nature」：文章沒提到和自然和諧相處。
・「observe the outside world」：看外界是另外兩隻眼睛的工作。
・「subjective view」：向內看是指朝向神，不是用主觀看事情。
【單字】piety：虔誠。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "Why was red chosen as the original color of the bindi?",
     opts: ["The red dot represented the blood of God.", "Red stood for a wife’s love for her husband.", "The word “bindi” means “red” in some Hindi dialects.", "Red was supposed to bring blessings to a married couple."], ans: "D",
     exp: `【理由】第三段說依照印度教信仰，紅色能為結婚的夫妻帶來好運，也就是帶來祝福。
【其他選項】
・「blood of God」：文中的血是傳說中丈夫點在妻子眉間的血，不是神的血。
・「a wife's love」：那滴血是丈夫用來確定婚姻，不代表妻子的愛。
・「means “red”」：bindi 是紅點本身的名稱，文章沒說它是「紅色」的意思。
【單字】good fortune：好運。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following statements is true about the practice of wearing a bindi today?",
     opts: ["Bindis are worn anywhere on the face now.", "Bindis are now used as a decorative item.", "Most Indian women do not like to wear bindis anymore.", "Wearing a bindi has become more popular among Indian men."], ans: "B",
     exp: `【理由】最後一段說有裝飾款和貼紙款，戴 bindi 已經比較像時尚打扮而不是宗教習俗，也就是當作裝飾品。
【其他選項】
・「anywhere on the face」：位置是固定的，在額頭中央靠近眉毛。
・「do not like to wear」：第一段開頭就說多數印度女性都點。
・「more popular among Indian men」：男性點紅點的傳統近來反而式微。
【單字】decorative：裝飾用的。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
都會地區的高房價對社會產生了嚴重的影響。`,
     sol: `High house prices in urban areas have produced serious effects on society.
也可以寫：housing；city areas；created／resulted in；severe；impacts／influences；in；the society`,
     exp: `【重點】
・都會地區：urban areas / metropolitan areas / city areas。
・高房價：high house prices / high housing prices。價格用 high，不用 expensive。
・對社會產生了嚴重的影響：have produced serious effects on society，也常說 have had a serious impact on society。「產生了」到現在仍有影響，用現在完成式。
・注意主詞 prices 是複數，動詞用 have。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
政府正推出新的政策，以滿足人們的住房需求。`,
     sol: `The government is launching new policies to satisfy people’s housing needs.
也可以寫：putting forward；meet；demands`,
     exp: `【重點】
・政府：the government，注意中間的 n。
・正推出：is launching / is putting forward，也可以用 is introducing，「正」用現在進行式。
・新的政策：new policies。policy 是政策，不要拼成 police（警察）。
・以滿足：to satisfy / to meet，用不定詞表示目的。
・人們的住房需求：people’s housing needs / demands。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`}
  ]
});
