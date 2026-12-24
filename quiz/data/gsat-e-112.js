// 學科能力測驗 英文 112 學年度，52 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-112", name: "112 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["A", "C", "C", "B", "D", "D", "B", "A", "A", "D", "C", "D", "B", "B", "C", "B", "A", "A", "C", "D", "J", "B", "G", "F", "A", "H", "E", "C", "I", "D", "C", "A", "B", "D", "A", "C", "D", "B", "A", "D", "C", "D", "C", "B", "B", "C", "／", "／", "DF", "／"],
  passages: {
    "11-15": {title: "樹冠羞避現象", text: `In certain forests, when you look up you will see a network of cracks formed by gaps between the outermost edges of tree branches. It looks like a precisely engineered jigsaw puzzle, each branch growing just perfectly so it almost, __11__, touches the neighboring tree. This beautiful phenomenon is called crown shyness.
Scientists have been discussing crown shyness since the 1920s, proposing __12__ explanations for the phenomenon. Some researchers point out that as trees often grow close together, treetops can easily collide and break when swayed by the wind. In order to protect their branches from breakage, trees maintain “shyness gaps”—spaces large enough to prevent them from touching their neighbors.
Other scientists suggest that plants, like animals, __13__ resources—nutrients, water, space, and light. In forested areas with thick tree crowns, there is intense struggle for these resources. Gaps in the treetops resulting from crown shyness may allow trees to increase their __14__ light and enhance photosynthesis. Additionally, by having branches that do not touch those of their neighbors, trees may be able to limit the spread of leaf-eating insects, and potentially also the transmission of diseases from tree to tree. __15__ decades of investigation, there is no consensus on exactly what causes the beautiful and mysterious phenomenon of crown shyness.`,
      tr: "在某些森林裡抬頭看，可以看到樹枝最外緣之間有縫隙，連成像網子一樣的裂紋，像精密的拼圖，每根樹枝幾乎要碰到隔壁的樹，卻沒有碰到，這叫樹冠羞避。科學家從 1920 年代就在討論，提出好幾種解釋。有人認為樹靠得近，風一吹容易相撞折斷，所以留下縫隙保護樹枝。有人認為植物和動物一樣會爭資源，縫隙能讓樹照到更多光、加強光合作用，也可能減少吃葉子的昆蟲和疾病在樹之間傳播。研究了幾十年，原因到底是什麼，仍然沒有共識。"},
    "16-20": {title: "太空中的「查理布朗效應」", text: `Gravity has been at the top of the science agenda since the start of Mars missions. In the earlier days of space travel, scientists tried to overcome the force of gravity so that a rocket could shoot __16__ Earth’s pull in order to land humans on the moon. Today, they are more interested in how reduced gravity affects the astronauts’ __17__ condition.
Our bodies have evolved to exist within Earth’s gravity (1 g), not in the weightlessness of space (0 g) or the microgravity of Mars (0.3 g). When on Earth, we have more fluids in our lower body because they are pulled down by Earth’s gravity. However, with the absence of gravity in the outer space, our body fluids
__18__, shifting toward the upper body and the head. As a result, the astronauts have swollen, puffy faces, very much resembling that of the round-headed Charlie Brown in the famous comic strip. This “Charlie Brown effect” will be more __19__ when the astronauts go on their Mars missions, which will take about three years to complete, much longer than missions to the moon. Moreover, the effect is often __20__ space motion sickness, headaches, and nausea. Such a syndrome is considered the top health risk for the astronauts, and scientists are still trying to figure out how it may be prevented.`,
      tr: "火星任務開始以後，重力一直是科學界的重要議題。早期太空旅行想的是怎麼克服重力，讓火箭擺脫地球引力、把人送上月球；現在科學家更關心重力變小對太空人身體的影響。人體是在地球重力下演化的，在地球上體液多在下半身；到了沒有重力的太空，體液重新分配，往上半身和頭部移動，太空人的臉變得又腫又圓，很像漫畫裡的查理布朗。火星任務大約要三年，這個效應會更嚴重，還常伴隨太空暈動症、頭痛和噁心，被認為是太空人最大的健康風險，科學家仍在研究怎麼預防。"},
    "21-30": {title: "白開水一定是最健康的飲料嗎？", text: `Water makes up more than half of our body weight. To sustain this amount of fluid in our bodies, plain water is considered our best choice, for it contains no sugar and no calories. Yet, is water always the healthiest drink we can __21__? Well, it depends on who and where we are, and what we’re doing.
Obviously, a physically __22__ person with an outdoor job under the sun will need to drink more fluid than a desk-bound person who lives and works in an air-conditioned place. But there’s more to it than that. When a person sweats, he loses water and salt, so he needs to replace both. Replacing lost fluid with just plain water means the body has too much water and not enough salt. To __23__ things out, the body will get rid of water by producing urine. For this reason, milk can actually be more __24__ than drinking water. Milk naturally contains salt and lactose, a sugar which the human body needs in small amounts to help stimulate water __25__. Coconut water, which contains salt and carbohydrates, is also more functional than water at restoring and maintaining a normal fluid __26__ after exercise.
For the average person, however, water remains a very good __27__ for keeping hydrated—if you know how to drink it. The secret is: Never wait until the body is telling you you’re thirsty, since there must already have been significant changes in your body for it to eventually __28__ your consciousness. At that point, it might be well past the best moment to take in fluid. Also, drinking a lot of liquid in one go can cause more water to __29__ the body quickly and come out as urine. To __30__ this, you need to drink water throughout the day to maintain your hydration levels.`,
      bank: ["absorption", "active", "alert", "combat", "option", "effective", "even", "status", "pass through", "reach for"],
      tr: "水占體重一半以上，白開水沒有糖和熱量，常被認為是最好的選擇，但其實要看人、地點和在做什麼。在太陽下勞動的人流汗多，會同時流失水和鹽；只補白開水，體內水太多、鹽不夠，身體就排尿把水排掉。所以牛奶可能比水更有效，因為含有鹽和乳糖，有助吸收水分；椰子水含鹽和醣類，運動後也比水更能恢復體液。對一般人來說，水仍是很好的選擇，但別等口渴才喝，也不要一次灌很多，要整天分次喝。"},
    "31-34": {title: "聯覺：感官混在一起", text: `Have you ever thought of “coloring” the names of the days of the week? When you listen to someone speaking, do you see a rainbow of colors? Or perhaps Mozart’s music tastes like an apple pie to you? If so, it is very likely that you have synesthesia.
Synesthesia is a condition in which people’s senses intermix. In some cases, people with synesthesia may experience colors when they hear, read, or even think of letters and numbers. In others, words can trigger a real sensation of taste on their tongue.
__31__ In the early 1990s, however, scientists noticed that synesthetic colors do not change over time. When asked what color is evoked by a letter or number, synesthetic people would persistently give the same answer even if tested months or years apart. __32__ The most compelling support, however, comes from brain scans, which show that color processing areas in the brain light up when these people listen to certain words.
Is synesthesia genetically inherited or acquired after birth? Scientists agree that synesthesia has a genetic basis, because it frequently runs in families. But an actual synesthesia gene (or genes) has not been identified yet. __33__ For example, the flavors people with taste-word synesthesia experience are usually childhood flavors, such as chocolate or strawberries. Also, people with color-music synesthesia more often than not have had early musical training.
Once thought to be extremely rare, synesthesia is now found to affect about one to four percent of the population. __34__ As is often observed, most of us tend to associate lower notes with darker colors and higher notes with brighter colors. Researchers further point out that in most people synesthesia is active only during the first months of their infancy, while this ability remains forever in certain individuals.`,
      bank: ["This consistency serves as a proof that synesthesia is real.", "Meanwhile, environmental influences seem to shape a person’s synesthesia.", "People with synesthesia used to be accused of making their experiences up.", "Some studies even show that people may all be synesthetic to some degree."],
      tr: "聽人說話看見彩虹般的顏色，或覺得莫札特的音樂嚐起來像蘋果派，很可能就是有聯覺，也就是不同感官互相混合，例如看到字母、數字會看見顏色，或聽到詞語在舌頭上嚐到味道。以前這種經驗受到懷疑，後來發現他們隔很久再測，答案還是一樣，腦部掃描也看到處理顏色的區域亮起來。聯覺常在家族中出現，有遺傳基礎，但還沒找到基因，環境似乎也有影響。現在發現約百分之一到四的人有聯覺，甚至可能每個人都多少有一點，只是多數人只在嬰兒期的頭幾個月活躍。"},
    "35-38": {title: "呼拉圈的歷史", text: `When did people first experience the joy of the hula hoop? Although the term did not emerge until the 18[sup]th[/sup] century, toy hoops twirled around the waist, limbs, or neck can be traced back to ancient times. As early as 1000 BC, Egyptian children played with hoop toys of dried grapevine. They threw, jumped, and slung them around their bodies as we do today. They also struck them with sticks to roll them down the road. Hoop rolling was also popular in ancient Greece. Their hoops, often made of metal, were not merely toys for Greek children but served as exercise devices as well.
In the 14[sup]th[/sup] century, hoops were popular as a form of recreation in Great Britain. The craze for hoops even resulted in dislocated backs and heart attacks, according to medical records. The term “hula,” however, did not enter the English language until the 1700s, when British sailors first witnessed hula dancing in the Hawaiian Islands. Though no hoops were used, the movements of the ritual dances looked very similar to those in hooping. Thus “hula” and “hoop” came together, resulting in the term “hula hooping.”
Hoops spun their way through the cultures of pre-colonial America as well. Often considered as representing the circle of life, hoops featured prominently in the ritual dances of Native Americans. Dancers used small reed hoops as symbolic representations of animals such as eagles or snakes. With very rapid movements, they used the hoops to construct the symbolic forms around their bodies.
The hula hoop gained international popularity in the late 1950s, when a plastic version was successfully marketed by California’s Wham-O toy company. Twenty-five million plastic hoops were sold in less than four months. The hula hoop “fad” is still going strong today.`,
      tr: "「呼拉圈」這個詞到 18 世紀才出現，但繞在腰、手腳或脖子上轉的玩具圈古代就有。西元前 1000 年，埃及小孩用乾葡萄藤做的圈來丟、跳、繞身體轉，也用棍子打著讓它滾；古希臘的圈常用金屬做，既是玩具也是運動器材。14 世紀英國流行玩圈，甚至有人因此背部脫臼、心臟病發。1700 年代英國水手在夏威夷看到草裙舞（hula），動作很像轉圈，兩個詞就合在一起。美洲原住民在儀式舞蹈中用蘆葦小圈象徵動物和生命循環。1950 年代末，加州公司推出塑膠版，呼拉圈風行全球。"},
    "39-42": {title: "茶園裡的大象危機", text: `When you enjoy your morning cup of tea, you are probably not aware that those tea leaves can mean injury, or even death, for Asian elephants roaming Indian tea gardens.
In the Indian state of Assam, growing numbers of tea farms are destroying the Asian elephant’s habitats and endangering their population. Much of the forest land where tea is grown in Assam is flat and thus farmers must dig drainage trenches to prevent water from accumulating and hurting the shrubs. The trenches, however, can be death traps for the elephants. Since the elephants need to use tea plantations as landmarks when navigating forests, they almost inevitably have to move through the farms. Moreover, because there are fewer humans around, pregnant females often use tea-growing areas as safe shelters to give birth. But baby elephants, not used to negotiating rough ground, may easily fall into the trenches and get hurt; and once injured, they might not be able to climb out. When mothers try to dig their babies out, both may be trapped and smothered by thick mud. Furthermore, elephants are known to resist leaving their sick or dying behind, and a herd may linger at a trench with a trapped baby for hours, reluctant to move on until all hope is lost.
Is it possible for elephants to coexist with the prosperous tea business? Elephant Friendly Tea is an organization that takes the initiative to make [b]it[/b] possible. The organization encourages consumers to choose brands that take precautions to protect elephants and has set up a certification program to reward tea growers who are doing it right. Until now, only smaller tea brands have been certified, but awareness is growing. The organization believes that people may be motivated to buy elephant-friendly brands when they know more about the risk tea can pose to these endangered animals.`,
      tr: "你早上喝的茶，可能讓在印度茶園走動的亞洲象受傷甚至死亡。阿薩姆邦的茶園越來越多，破壞大象棲地。當地地勢平坦，農民要挖排水溝免得積水傷害茶樹，但這些溝可能變成大象的死亡陷阱。大象認路時必須穿過茶園，母象也常在人少的茶園生產；小象不習慣走崎嶇的地面，容易掉進溝裡受傷爬不出來，母象去救可能一起被泥巴悶住，象群也不願丟下牠們。Elephant Friendly Tea 這個組織鼓勵消費者選擇保護大象的品牌，並給做得好的茶農認證。"},
    "43-46": {title: "香料群島尚吉巴", text: `Situated off the coast of Tanzania and washed by the warm, clean waters of the Indian Ocean, Zanzibar is a tropical archipelago comprised of several scattered islands. This popular beach destination is now famous for its white sand beaches, slender palms, and turquoise seas. But few people know that in the past, control of Zanzibar meant access to unimaginable wealth.
From ancient times, Zanzibar has been a trading hotspot, thanks to its location on the trade route between Arabia and Africa. Traders from Asia had already visited the islands 900 years before the arrival of its first permanent settlers from the African mainland (around 1000 AD). In the 8[sup]th[/sup] century, Persian merchants built settlements here, which grew over the next four centuries into their trading posts. Between the 12[sup]th[/sup] and 15[sup]th[/sup] centuries, trade increased between Arabia, Persia, and Zanzibar, bringing the archipelago both wealth and power.
During the Age of Exploration, commerce in Zanzibar quickly boomed, largely due to the rise of the spice trade. At the close of the 15[sup]th[/sup] century, Europeans’ craze for spices gave rise to the Spice Route, a network of sea lanes joining Europe with the Far East, where most spices came from. In 1498, Portuguese explorer Vasco da Gama made the first sea voyage to India, via the southernmost tip of Africa. In 1499, he arrived at Zanzibar, an archipelago sitting at the crossroads of the Spice Route. The islands soon attracted traders from different lands. Hundreds of ships sailing the Spice Route docked here, bringing spices and goods for transaction, and Zanzibar became one of the biggest trading centers in the world.
Since the 16[sup]th[/sup] century, Zanzibar has come under the rule of the Portuguese, the Arabians, and then the British, each leaving a mark on the place. The paths of various religions also crossed here: Muslims have lived peacefully with Christians and Buddhists on the islands for centuries. The unique cultural intersections, scented with the aroma of cloves, vanilla, and cinnamon floating in the air, give these jewels on the Indian Ocean an amazing charm that goes far beyond tropical beach fun.`,
      tr: "尚吉巴是坦尚尼亞外海、印度洋上的熱帶群島，現在以白沙灘、棕櫚樹和藍綠色海水聞名，但過去掌控它就等於掌握龐大財富。它位在阿拉伯和非洲的貿易路線上，亞洲商人比非洲本土的首批定居者早 900 年到訪；8 世紀波斯商人建立聚落，後來成為貿易站。大航海時代香料貿易興起，它位在香料航線的交會點，成為世界最大的貿易中心之一。16 世紀以後先後被葡萄牙人、阿拉伯人、英國人統治，多種宗教和平共存，加上香料的香氣，讓它的魅力遠超過海灘。"},
    "47-50": {title: "顧客喜歡植物肉漢堡嗎？", text: `Even if you’re not a vegetarian, there’s a good chance you’ve heard of plant-based meat. These meat substitutes are often advertised as beneficial for the environment. [b]But do the customers really like them?[/b] Read the following chatroom discussions about GreenBurger, a product using alternative-meat patties.
【(A) Olivia】That’s a firm NO! I tried one when I was a prep cook for Next Level Burgers…tasted awful, just like mashed peas gone to rot.
【(B) Smith】I haven’t tried them. I just don’t see the point. They are heavily processed with more calories and sodium than meat and are more expensive too! Unless you are a strict vegetarian and eschew meat for ethical reasons, meat is surely a better deal.
【(C) Mika】Not really. It tastes too much like actual meat. If I wanted to eat a dead cow, I would go for real burgers. Being vegan means I try to stick to plant food. But this is just not something that will ever interest me.
【(D) Thomas】GreenBurger just tastes “beany” to me, so I think that whatever form it comes in, it works better in recipes that would usually contain beans, such as in a rice bowl (as ground meat substitute). That being said, I’m definitely a carnivore and prefer meat, but I don’t see anything wrong with choosing one of the fakey-fakey meaty things once in a while—just for a change.
【(E) Rico】I finally tried one last week. It didn’t taste that bad, but I was surprised to find it had 40 more calories than the meat version! Isn’t it supposed to be a healthy choice?
【(F) Linda】I liked it fine. I did NOT like the price, though. Hopefully that will come down. I’m trying to eat less beef.
【(G) Ablo】Yes! My whole family does. We’ve been mostly vegan 90% of the time for the last 6 years and we cannot thank GreenBurger enough! Especially when a burger craving hits…a GreenBurger does the trick. I’ve tried all kinds of vegan “burgers,” and GreenBurgers are closer to what I’m looking for. In fact, I can have them every day—vegan or not!
【(H) Alexander】Well, they taste good if you add plenty of spices and sauces. Good for you? No, not at all. They’re highly processed and contain no vegetables. They also contain a very large amount of processed coconut oil, which is even worse than lard. It’s a killer for sure if eaten regularly. So why risk your life?`,
      tr: "植物肉常宣傳對環境有益，但顧客真的喜歡嗎？聊天室裡對 GreenBurger 的看法：Olivia 覺得難吃得像爛掉的豌豆泥。Smith 沒吃過，認為加工多、熱量和鈉高又貴。Mika 吃素，嫌它太像真肉。Thomas 愛吃肉，覺得有豆味，用在飯碗類料理比較好，偶爾換口味可以。Rico 覺得味道不差，但熱量比肉版高。Linda 喜歡，但不喜歡價格。Ablo 全家大多吃素，非常喜歡。Alexander 說加很多香料和醬料會好吃，但加工多、不健康。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "The bus driver often complains about chewing gum found under passenger seats because it is ______ and very hard to remove.",
     opts: ["sticky", "greasy", "clumsy", "mighty"], ans: "A",
     exp: `【題意】公車司機常抱怨乘客座位下的口香糖，因為它黏黏的，很難清掉。
【理由】sticky 是「黏的」，口香糖黏在座位下，才會很難清除。
【其他選項】greasy 油膩的；clumsy 笨拙的；mighty 強大的。都不是口香糖難清的原因。
【單字】chewing gum：口香糖。remove：清除。`},
    // 2
    {sec: "詞彙題", q: "Jesse is a talented model. He can easily adopt an elegant ______ for a camera shoot.",
     opts: ["clap", "toss", "pose", "snap"], ans: "C",
     exp: `【題意】Jesse 是很有天分的模特兒，拍照時能輕鬆擺出優雅的姿勢。
【理由】pose 是「姿勢」，adopt a pose 就是「擺出姿勢」。
【其他選項】clap 拍手；toss 拋、甩；snap 啪的一聲。都不是拍照時擺的東西。
【單字】talented：有天分的。elegant：優雅的。`},
    // 3
    {sec: "詞彙題", q: "In order to draw her family tree, Mary tried to trace her ______ back to their arrival in North America.",
     opts: ["siblings", "commuters", "ancestors", "instructors"], ans: "C",
     exp: `【題意】為了畫家族樹，Mary 試著把祖先一路追溯到他們抵達北美的時候。
【理由】ancestors 是「祖先」，畫家族樹就是往上找祖先。
【其他選項】siblings 兄弟姊妹（同一輩，不用往回追溯那麼久）；commuters 通勤者；instructors 指導者。
【單字】family tree：家族樹。trace … back to：追溯到。`},
    // 4
    {sec: "詞彙題", q: "Upon the super typhoon warning, Nancy rushed to the supermarket—only to find the shelves almost ______ and the stock nearly gone.",
     opts: ["blank", "bare", "hollow", "queer"], ans: "B",
     exp: `【題意】超級颱風警報一發布，Nancy 趕去超市，卻發現架子幾乎空了，存貨也快沒了。
【理由】bare 是「光禿禿的、空無一物的」，bare shelves 就是空架子。後面 the stock nearly gone 是線索。
【其他選項】blank 空白的（指紙上沒有字）；hollow 中空的（指物體裡面是空的）；queer 奇怪的。
【單字】stock：存貨。`},
    // 5
    {sec: "詞彙題", q: "Even though Jack said “Sorry!” to me in person, I did not feel any ______ in his apology.",
     opts: ["liability", "generosity", "integrity", "sincerity"], ans: "D",
     exp: `【題意】雖然 Jack 當面跟我說對不起，我卻感受不到他道歉裡有任何誠意。
【理由】sincerity 是「誠意」，道歉要看有沒有誠意。
【其他選項】liability 法律責任；generosity 慷慨；integrity 正直（指人的品格）。
【單字】in person：親自、當面。apology：道歉。`},
    // 6
    {sec: "詞彙題", q: "My grandfather has astonishing powers of ______. He can still vividly describe his first day at school as a child.",
     opts: ["resolve", "fraction", "privilege", "recall"], ans: "D",
     exp: `【題意】我祖父的記憶力很驚人，他到現在還能生動描述小時候第一天上學的情形。
【理由】powers of recall 是「回想的能力、記憶力」，後面描述很久以前的事是線索。
【其他選項】resolve 決心；fraction 一小部分；privilege 特權。
【單字】astonishing：驚人的。vividly：生動地。`},
    // 7
    {sec: "詞彙題", q: "Recent research has found lots of evidence to ______ the drug company’s claims about its “miracle” tablets for curing cancer.",
     opts: ["provoke", "counter", "expose", "convert"], ans: "B",
     exp: `【題意】最近的研究找到很多證據，可以反駁這家藥廠說它的「神奇」藥片能治癌症的說法。
【理由】counter 是「反駁」。miracle 加了引號，表示作者不相信，證據是用來反駁說法的。
【其他選項】provoke 激起；expose 揭露（多接祕密、真相或壞事，不如「反駁說法」合適）；convert 轉變。
【單字】claim：宣稱。tablet：藥片。`},
    // 8
    {sec: "詞彙題", q: "Corrupt officials and misguided policies have ______ the country’s economy and burdened its people with enormous foreign debts.",
     opts: ["crippled", "accelerated", "rendered", "ventured"], ans: "A",
     exp: `【題意】貪汙的官員和錯誤的政策重創了國家經濟，讓人民背上龐大的外債。
【理由】cripple 是「使癱瘓、嚴重損害」，後面人民背債是經濟受害的結果。
【其他選項】accelerated 加速（是好的方向或只講快慢）；rendered 使變成（後面還要接形容詞）；ventured 冒險。
【單字】corrupt：貪汙的。burden：使負擔。debt：債務。`},
    // 9
    {sec: "詞彙題", q: "As a record number of fans showed up for the baseball final, the highways around the stadium were ______ with traffic all day.",
     opts: ["choked", "disturbed", "enclosed", "injected"], ans: "A",
     exp: `【題意】大批球迷湧入看棒球決賽，球場周圍的公路整天塞得滿滿的。
【理由】be choked with 是「被……塞住」，choked with traffic 就是塞車。
【其他選項】disturbed 被打擾；enclosed 被圍住；injected 被注射。都不能表示塞車。
【單字】a record number of：創紀錄數量的。`},
    // 10
    {sec: "詞彙題", q: "Studies show that the ______ unbiased media are in fact often deeply influenced by political ideology.",
     opts: ["undoubtedly", "roughly", "understandably", "supposedly"], ans: "D",
     exp: `【題意】研究顯示，那些大家以為不偏不倚的媒體，其實常深受政治意識形態影響。
【理由】supposedly 是「據說、理應（但其實未必）」，和後面的 in fact（事實上）形成對比。
【其他選項】undoubtedly 無疑地（和「事實上受影響」矛盾）；roughly 大約；understandably 可以理解地。
【單字】unbiased：公正、沒有偏見的。ideology：意識形態。`},
    // 11
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["in no time", "by all means", "but not quite", "and pretty much"], ans: "C",
     exp: `【題意】每根樹枝長得剛剛好，幾乎碰到隔壁的樹，但又沒有真的碰到。
【理由】almost, but not quite 是固定說法：「差一點，但沒有完全」。上文的 gaps（縫隙）表示樹枝沒有相碰。
【其他選項】in no time 立刻；by all means 當然、務必；and pretty much 而且差不多（沒有表達「沒碰到」的轉折）。
【單字】phenomenon：現象。`},
    // 12
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["universal", "productive", "conventional", "multiple"], ans: "D",
     exp: `【題意】科學家從 1920 年代就在討論，對這個現象提出多種解釋。
【理由】multiple 是「多個的」，後面接 Some researchers 和 Other scientists，可見解釋不只一種。
【其他選項】universal 普遍適用的；productive 有生產力的；conventional 傳統的。都和後面列出好幾種說法的內容不合。
【單字】propose：提出。explanation：解釋。`},
    // 13
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["get over", "compete for", "give way to", "make up for"], ans: "B",
     exp: `【題意】另一些科學家認為，植物和動物一樣會爭奪資源：養分、水、空間和光。
【理由】compete for 是「爭奪」，下一句 there is intense struggle for these resources（為了資源激烈競爭）是同樣的意思。
【其他選項】get over 克服、從……恢復；give way to 讓步給；make up for 彌補。
【單字】nutrient：養分。intense：激烈的。`},
    // 14
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["reliance on", "exposure to", "sensitivity to", "reflection on"], ans: "B",
     exp: `【題意】樹頂的縫隙能讓樹接觸到更多光線，加強光合作用。
【理由】exposure to 是「接觸到、暴露在」，有縫隙就能照到更多光。
【其他選項】reliance on 依賴；sensitivity to 對……的敏感度；reflection on 對……的思考、在……上的反射。都不是加強光合作用的原因。
【單字】photosynthesis：光合作用。enhance：加強。`},
    // 15
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["For", "Besides", "Despite", "Concerning"], ans: "C",
     exp: `【題意】儘管研究了幾十年，樹冠羞避的確切成因仍沒有共識。
【理由】Despite 是「儘管」，研究很久和沒有共識形成對比，後面可以直接接名詞片語。
【其他選項】For 因為、為了；Besides 除了……之外還有；Concerning 關於。都沒有轉折的意思。
【單字】decade：十年。consensus：共識。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["back to", "free of", "long before", "straight on"], ans: "B",
     exp: `【題意】早期科學家想克服重力，讓火箭衝出去、擺脫地球引力，把人送上月球。
【理由】free of 是「擺脫、脫離」，前面說要 overcome the force of gravity（克服重力）。
【其他選項】back to 回到；long before 早在……之前；straight on 一直往前。都不能表示脫離引力。
【單字】overcome：克服。pull：引力。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["physical", "perceptual", "mental", "external"], ans: "A",
     exp: `【題意】現在他們更關心重力減少怎麼影響太空人的身體狀況。
【理由】physical 是「身體的」，下一段講體液移動、臉腫、頭痛，都是身體方面的事。
【其他選項】perceptual 知覺的；mental 心理的；external 外部的。文章沒有談知覺或心理。
【單字】reduced：減少的。astronaut：太空人。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["redistribute", "redistributed", "redistributing", "being redistributed"], ans: "A",
     exp: `【題意】在沒有重力的太空，體液會重新分配，往上半身和頭部移動。
【理由】our body fluids 後面缺主要動詞，主詞是複數，講的是一般事實，所以用現在簡單式 redistribute。
【其他選項】redistributed 在這裡不通（會變成過去式，和前後的現在式不合）；redistributing、being redistributed 是分詞，不能單獨當句子的動詞。
【文法】逗號後的 shifting 是分詞構句，前面一定要有完整的主要子句。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["contagious", "unusual", "severe", "aggressive"], ans: "C",
     exp: `【題意】太空人出火星任務時，「查理布朗效應」會更嚴重。
【理由】severe 是「嚴重的」，火星任務約三年，比登月久很多，症狀自然更嚴重。
【其他選項】contagious 傳染性的；unusual 不尋常的；aggressive 有攻擊性的。都和時間變長沒有關係。
【單字】mission：任務。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["varied with", "brought about", "transferred from", "accompanied by"], ans: "D",
     exp: `【題意】而且，這個效應常常伴隨太空暈動症、頭痛和噁心。
【理由】be accompanied by 是「伴隨著……」，臉腫的同時常有這些症狀。
【其他選項】varied with 隨……而變化；brought about 引起（用被動要加 by，直接接名詞不通）；transferred from 從……轉移。
【單字】nausea：噁心。syndrome：症候群。`},
    // 21
    {sec: "文意選填", g: "21-30", q: "空格 21",
     ans: "J",
     exp: `【題意】可是，水永遠是我們能拿來喝的最健康飲料嗎？
【理由】can 後面要接原形動詞，reach for 是「伸手去拿」，指我們想喝東西時選什麼。
【其他選項】combat 是「對抗」，和飲料放在一起不通。
【單字】plain water：白開水。sustain：維持。`},
    // 22
    {sec: "文意選填", g: "21-30", q: "空格 22",
     ans: "B",
     exp: `【題意】在太陽下做戶外工作、活動量大的人，需要喝的水比坐辦公桌的人多。
【理由】physically active 是「身體活動量大的」，和後面的 desk-bound（整天坐著的）相對。
【文法】physically 是副詞，後面接形容詞修飾 person。
【單字】air-conditioned：有空調的。`},
    // 23
    {sec: "文意選填", g: "21-30", q: "空格 23",
     ans: "G",
     exp: `【題意】為了讓體內狀況平衡，身體會藉由排尿把水排掉。
【理由】even things out 是「使情況平均、平衡」。前面說水太多、鹽不夠，身體要調回平衡。
【單字】get rid of：除掉。urine：尿。`},
    // 24
    {sec: "文意選填", g: "21-30", q: "空格 24",
     ans: "F",
     exp: `【題意】因此，喝牛奶其實可能比喝水更有效。
【理由】more 後面接形容詞，effective 是「有效的」，這裡指補充水分的效果好。
【單字】lactose：乳糖。`},
    // 25
    {sec: "文意選填", g: "21-30", q: "空格 25",
     ans: "A",
     exp: `【題意】牛奶天然含有鹽和乳糖，人體需要少量乳糖來幫助刺激水分吸收。
【理由】stimulate water absorption 是「促進水分吸收」，空格前是 water，要接名詞。
【其他選項】status 是「狀態」，「刺激水分狀態」不通。
【單字】stimulate：刺激。`},
    // 26
    {sec: "文意選填", g: "21-30", q: "空格 26",
     ans: "H",
     exp: `【題意】椰子水在運動後恢復和維持正常體液狀態上，也比水更管用。
【理由】fluid status 是「體液狀態」，restore（恢復）和 maintain（維持）的對象是狀態。
【其他選項】absorption 是「吸收」，放在這裡指不出體內水分多寡，和「恢復、維持正常」搭不起來。
【單字】carbohydrate：醣類。restore：恢復。`},
    // 27
    {sec: "文意選填", g: "21-30", q: "空格 27",
     ans: "E",
     exp: `【題意】不過對一般人來說，要保持水分充足，水仍是很好的選擇。
【理由】option 是「選項、選擇」，a very good option for … 就是「……的好選擇」。
【單字】hydrated：水分充足的。`},
    // 28
    {sec: "文意選填", g: "21-30", q: "空格 28",
     ans: "C",
     exp: `【題意】身體一定已經發生很大的變化，才會終於讓你的意識警覺到。
【理由】alert 當動詞是「提醒、使警覺」，alert your consciousness 就是讓你意識到口渴。to 後面要接原形動詞。
【單字】significant：顯著的。consciousness：意識。`},
    // 29
    {sec: "文意選填", g: "21-30", q: "空格 29",
     ans: "I",
     exp: `【題意】一次喝太多液體，可能讓更多水很快穿過身體、變成尿排出來。
【理由】pass through 是「穿過、通過」，水沒有被留住就排掉了。
【單字】in one go：一次、一口氣。`},
    // 30
    {sec: "文意選填", g: "21-30", q: "空格 30",
     ans: "D",
     exp: `【題意】要對抗這個問題，你需要整天分次喝水，維持體內水分。
【理由】combat 是「對抗」，this 指前面說的水很快被排掉。
【其他選項】reach for 是「伸手去拿」，後面接 this 不合文意。
【單字】maintain：維持。`},
    // 31
    {sec: "篇章結構", g: "31-34", q: "空格 31",
     ans: "C",
     exp: `【題意】＿＿ 然而在 1990 年代初期，科學家注意到聯覺者看到的顏色不會隨時間改變。
【理由】空格後有 however（然而），表示前面說的是相反的情形：People with synesthesia used to be accused of making their experiences up.（聯覺者以前會被指控這些經驗是編出來的。）後來的研究才支持他們說的是真的。
【單字】accuse：指控。make up：編造。`},
    // 32
    {sec: "篇章結構", g: "31-34", q: "空格 32",
     ans: "A",
     exp: `【題意】就算隔幾個月或幾年再測，他們還是給一樣的答案。＿＿ 不過最有力的證據來自腦部掃描。
【理由】前面說答案一直相同，後面接 This consistency serves as a proof that synesthesia is real.（這種一致性證明聯覺是真的。）This consistency 指「答案都一樣」，下一句的 compelling support（有力的支持）也接得上「證明」。
【單字】consistency：一致性。compelling：有說服力的。`},
    // 33
    {sec: "篇章結構", g: "31-34", q: "空格 33",
     ans: "B",
     exp: `【題意】真正的聯覺基因還沒找到。＿＿ 例如，聯覺者嚐到的味道通常是童年的味道。
【理由】後面舉的童年口味、早年音樂訓練都是後天經驗，所以這裡要說：Meanwhile, environmental influences seem to shape a person’s synesthesia.（同時，環境影響似乎也會塑造一個人的聯覺。）
【單字】environmental：環境的。shape：塑造。`},
    // 34
    {sec: "篇章結構", g: "31-34", q: "空格 34",
     ans: "D",
     exp: `【題意】現在發現約有百分之一到四的人有聯覺。＿＿ 常見的現象是，我們多半把低音和深色、高音和亮色連在一起。
【理由】後面說「大多數人」也有類似的聯想，所以這裡要說：Some studies even show that people may all be synesthetic to some degree.（有些研究甚至顯示，每個人可能都有某種程度的聯覺。）
【單字】to some degree：在某種程度上。infancy：嬰兒期。`},
    // 35
    {sec: "閱讀測驗", g: "35-38", q: "What question does the passage answer?",
     opts: ["How was the word “hula-hooping” derived?", "Why did Wham-O start making hula hoops?", "Where did Hawaiian hula dancing come from?", "What was the favorite toy of ancient Egyptian kids?"], ans: "A",
     exp: `【題意】這篇文章回答了哪個問題？
【理由】第二段說明水手看到夏威夷的 hula 舞，動作像 hooping，兩個詞合成 hula hooping，回答了 How was the word “hula-hooping” derived?（這個詞是怎麼來的？）
【其他選項】
・Wham-O 為什麼開始做呼拉圈：只說公司成功行銷，沒說原因。
・夏威夷的 hula 舞從哪裡來：沒有談舞的起源。
・古埃及小孩最愛的玩具：只說他們玩圈，沒說是最愛。
【單字】derive：衍生、由來。`},
    // 36
    {sec: "閱讀測驗", g: "35-38", q: "Which of the following statements is true about use of the hoop in history?",
     opts: ["The British used it for medical purposes.", "Native Americans used it to train animals.", "Ancient Greeks used it as a tool for workout.", "Hawaiian dancers used it to represent the circle of life."], ans: "C",
     exp: `【題意】關於歷史上圈的用途，哪一句是對的？
【理由】Ancient Greeks used it as a tool for workout.（古希臘人把它當運動工具。）第一段說希臘的圈 served as exercise devices（也當運動器材）。
【其他選項】
・英國人用在醫療上：醫療記錄寫的是玩圈造成的傷害。
・美洲原住民用它訓練動物：是用圈象徵動物。
・夏威夷舞者用它代表生命循環：hula 舞沒有用圈，代表生命循環是美洲原住民。
【單字】workout：運動、鍛鍊。device：器材。`},
    // 37
    {sec: "閱讀測驗", g: "35-38", q: "Which of the following is [b]NOT[/b] mentioned as a way of enjoying hula hoop fun?",
     opts: ["Striking.", "Twirling.", "Spinning.", "Kicking."], ans: "D",
     exp: `【題意】下列哪一種玩法文章沒有提到？
【理由】文章提到用棍子打（struck）、繞身體轉（twirled、slung around），繞著身體轉就是讓圈旋轉，沒有提到用腳踢，所以是 Kicking。
【其他選項】Striking 在第一段「用棍子打」；Twirling 在第一段「繞腰、手腳或脖子轉」；Spinning 是讓圈旋轉，就是第一段說的繞著身體轉。
【單字】twirl：旋轉。strike：打。`},
    // 38
    {sec: "閱讀測驗", g: "35-38", q: "According to the passage, what materials have been used for making hoops?",
     opts: ["reed, grapevine, bamboo, plastic", "reed, grapevine, plastic, metal", "reed, bamboo, plastic, animal skin", "grapevine, plastic, metal, animal skin"], ans: "B",
     exp: `【題意】根據文章，做圈用過哪些材料？
【理由】四種材料都找得到：grapevine（葡萄藤，埃及）、metal（金屬，希臘）、reed（蘆葦，美洲原住民）、plastic（塑膠，Wham-O）。
【其他選項】其他組合裡的 bamboo（竹子）和 animal skin（獸皮），文章都沒有提到。
【單字】reed：蘆葦。`},
    // 39
    {sec: "閱讀測驗", g: "39-42", q: "Why do farmers in Assam dig trenches in tea gardens?",
     opts: ["To protect tea trees.", "To trap elephants.", "To expand tea farms.", "To mark boundaries of tea gardens."], ans: "A",
     exp: `【題意】阿薩姆的農民為什麼在茶園挖溝？
【理由】第二段說挖排水溝是 to prevent water from accumulating and hurting the shrubs（避免積水傷害茶樹），所以是 To protect tea trees（保護茶樹）。
【其他選項】
・困住大象：大象受困是意外後果，不是目的。
・擴大茶園：文章沒有說溝和擴大有關。
・標示茶園邊界：溝是用來排水的。
【單字】trench：溝。drainage：排水。shrub：灌木。`},
    // 40
    {sec: "閱讀測驗", g: "39-42", q: "Why are baby elephants easily injured in the Assam tea gardens according to the passage?",
     opts: ["They cannot find a safe shelter when climbing out of the trenches.", "They cannot locate the landmarks while trying to navigate forests.", "They are trapped by the sharp branches of the tea trees.", "They have difficulties moving around the uneven fields."], ans: "D",
     exp: `【題意】根據文章，小象為什麼容易在阿薩姆茶園受傷？
【理由】They have difficulties moving around the uneven fields.（牠們在高低不平的地上行走有困難。）文章說小象 not used to negotiating rough ground（不習慣應付崎嶇地面）。
【其他選項】
・爬出溝時找不到安全的躲避處：問題是爬不出來，不是找不到躲避處。
・認路時找不到地標：文章沒有說。
・被茶樹的尖枝困住：困住牠們的是溝和泥巴。
【單字】negotiate：（小心地）通過。uneven：不平的。`},
    // 41
    {sec: "閱讀測驗", g: "39-42", q: "Which of the following statements about elephants and the tea gardens is true according to the passage?",
     opts: ["The elephants use the trenches to roam around the tea gardens.", "The fast growth of the tea gardens destroys the elephants’ food source.", "Elephants are unwilling to leave their injured members behind in the tea gardens.", "Pregnant elephants avoid delivering babies in the tea gardens for fear of being disturbed."], ans: "C",
     exp: `【題意】關於大象和茶園，哪一句是對的？
【理由】Elephants are unwilling to leave their injured members behind in the tea gardens.（大象不願丟下茶園裡受傷的成員。）第二段說象群會在受困小象的溝邊停留好幾個小時。
【其他選項】
・大象利用溝在茶園走動：溝是陷阱。
・茶園快速擴張毀掉大象的食物來源：文章說破壞棲地，沒有提食物。
・懷孕母象怕被打擾而不在茶園生產：剛好相反，因為人少，常在茶園生產。
【單字】reluctant：不情願的。herd：（動物）群。`},
    // 42
    {sec: "閱讀測驗", g: "39-42", q: "What does “[b]it[/b]” in the last paragraph refer to?",
     opts: ["To certify elephant-friendly trenches and organizations.", "To reward tea growers for protecting the environment.", "To encourage consumers to choose high-quality brands.", "To create a win-win situation for elephants and tea farms."], ans: "D",
     exp: `【題意】最後一段的「it」指什麼？
【理由】it 指前一句問的事：大象能不能和興旺的茶葉生意共存。所以是 To create a win-win situation for elephants and tea farms（替大象和茶園創造雙贏）。
【其他選項】
・認證對大象友善的溝和組織：認證的對象是茶農，不是溝或組織。
・獎勵保護環境的茶農：這是組織的做法之一，不是 it 指的目標。
・鼓勵消費者選高品質品牌：文章鼓勵的是選保護大象的品牌，和品質無關。
【單字】coexist：共存。prosperous：興旺的。`},
    // 43
    {sec: "閱讀測驗", g: "43-46", q: "Which of the following is true about the earliest traders in Zanzibar?",
     opts: ["The earliest traders arrived around 900 AD.", "Most of the earliest merchants came from Africa.", "Asian merchants arrived centuries before the African settlers.", "Traders from Persia settled down permanently around 1000 AD."], ans: "C",
     exp: `【題意】關於尚吉巴最早的商人，哪一句是對的？
【理由】Asian merchants arrived centuries before the African settlers.（亞洲商人比非洲定居者早好幾個世紀到。）第二段說亞洲商人早了 900 年。
【其他選項】
・最早的商人約在西元 900 年到：900 是「早 900 年」，非洲人約西元 1000 年到，亞洲人約在西元 100 年就來過。
・最早的商人多半來自非洲：來自亞洲。
・波斯商人約西元 1000 年永久定居：約 1000 年的是非洲本土來的定居者，波斯人是 8 世紀建聚落。
【單字】permanent：永久的。merchant：商人。`},
    // 44
    {sec: "閱讀測驗", g: "43-46", q: `According to the passage, where is Zanzibar most likely located on the following map?
[img:gsat-112e-44.jpg 820x480]`,
     opts: ["A", "B", "C", "D"], ans: "B", keep: true,
     exp: `【題意】根據文章，尚吉巴最可能在地圖上的哪裡？
【理由】第一段說它在坦尚尼亞外海，被印度洋海水環繞。坦尚尼亞在非洲東岸，所以是地圖上非洲東邊海岸外、靠近印度洋的那個點。
【其他選項】
・歐洲和非洲西北角外的點：在大西洋。
・印度東邊的點：在亞洲，離坦尚尼亞很遠。
・非洲最南端附近的點：太南邊，坦尚尼亞在非洲東部中段。
【單字】off the coast of：在……外海。`},
    // 45
    {sec: "閱讀測驗", g: "43-46", q: "Which of the following can be inferred from the passage about Zanzibar?",
     opts: ["For centuries, Zanzibar has been a heaven for beach lovers.", "Cloves, vanilla, and cinnamon are common spices in Zanzibar.", "Besides spices, Zanzibar is well known for a great variety of jewelry.", "Vasco da Gama was Zanzibar’s first foreign ruler during the Age of Exploration."], ans: "B",
     exp: `【題意】從文章可以推論出哪一句？
【理由】Cloves, vanilla, and cinnamon are common spices in Zanzibar.（丁香、香草、肉桂是尚吉巴常見的香料。）最後一段說空氣中飄著這些香料的香味。
【其他選項】
・幾百年來都是海灘愛好者的天堂：以海灘聞名是現在的事，過去是貿易中心。
・除了香料還以各種珠寶聞名：jewels 是比喻這些島像印度洋上的寶石。
・達伽馬是大航海時代第一個外國統治者：他只是航行到此。
【單字】clove：丁香。cinnamon：肉桂。infer：推論。`},
    // 46
    {sec: "閱讀測驗", g: "43-46", q: "Which set of words is used in the passage to refer to Zanzibar?",
     opts: ["islands, settlements, posts, crossroads", "islands, posts, jewels, destination", "archipelago, islands, jewels, destination", "archipelago, settlements, paths, islands"], ans: "C",
     exp: `【題意】文章用哪一組詞來指尚吉巴？
【理由】第一段用 archipelago（群島）、islands、destination（旅遊目的地），最後一段用 jewels（寶石），四個都是指尚吉巴。
【其他選項】其他組合都混進 settlements（波斯人建的聚落）、posts（貿易站）或 paths（宗教的道路），這些都不是尚吉巴的代稱。
【單字】archipelago：群島。destination：目的地。`},
    // 47
    {sec: "混合題", g: "47-50", q: `請從文章中找出最適當的單詞（word）填入下列句子空格中，並視語法需要做適當的字形變化。[b]每格限填一個單詞（word）[/b]。（填充，4分）請寫出空格 47 的單詞。
On the whole, the chatroom discussions about GreenBurger mainly focus on the issues of __47__, price, and __48__ concerns.`,
     sol: "taste（也可以寫：health）",
     exp: `【題意】整體來說，聊天室主要討論 GreenBurger 的味道、價格和健康問題。
【理由】很多人談好不好吃（tasted awful、tastes “beany”、taste good），所以填名詞 taste。issues of 後面接名詞。taste 和 health 兩格順序可以互換。
【給分】選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 48
    {sec: "混合題", g: "47-50", q: `請從文章中找出最適當的單詞（word）填入下列句子空格中，並視語法需要做適當的字形變化。[b]每格限填一個單詞（word）[/b]。（填充，4分）請寫出空格 48 的單詞。
On the whole, the chatroom discussions about GreenBurger mainly focus on the issues of __47__, price, and __48__ concerns.`,
     sol: "health（也可以寫：taste）",
     exp: `【題意】整體來說，聊天室主要討論 GreenBurger 的味道、價格和健康問題。
【理由】Smith、Rico、Alexander 談熱量、鈉、加工和椰子油，都是健康考量，health concerns 就是「健康方面的顧慮」。文章有 healthy，要改成名詞 health。taste 和 health 兩格順序可以互換。
【給分】選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 49
    {sec: "混合題", g: "47-50", q: "From (A) to (H) in the above chatroom discussions, which ones show that GreenBurger can be a choice for the chatroom participants themselves [b]only under certain circumstances[/b]?（多選題，4分）",
     opts: ["Olivia", "Smith", "Mika", "Thomas", "Rico", "Linda", "Ablo", "Alexander"], ans: "DF", keep: true,
     exp: `【題意】哪些人表示，GreenBurger 只有在某些情況下才會是自己的選擇？
【理由】
・Thomas：本身愛吃肉，但偶爾想換口味時可以選，而且用在本來會放豆子的料理比較好。
・Linda：覺得還不錯、也想少吃牛肉，但不喜歡價格，希望降價。
【其他選項】
・Olivia、Mika：明確拒絕。
・Smith：沒吃過也不想吃；他說的素食者例外是指別人，不是自己。
・Rico：只是驚訝熱量比較高，沒有說在什麼情況下會選。
・Ablo：很喜歡，甚至可以天天吃，沒有條件。
・Alexander：雖然說加香料和醬料會好吃，但認為有害健康，不願冒險。
【單字】circumstance：情況。`},
    // 50
    {sec: "混合題", g: "47-50", q: "Which [b]phrase[/b] in the chatroom discussions means “serves the purpose” or “works well”?（簡答，2分）",
     sol: "does the trick",
     exp: `【題意】聊天室裡哪個片語的意思是「達到目的、很管用」？
【理由】Ablo 說想吃漢堡時 a GreenBurger does the trick，意思是吃 GreenBurger 就能解決、很管用。
【給分】答對得 2 分。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
歷史一再證明，戰爭會造成極為可怕的災難。`,
     sol: `History has proven time and again that wars will cause extremely terrible disasters.
可以換的寫法：proves、has proved；repeatedly；lead to；horrible`,
     exp: `【重點】
・歷史證明：History has proven（或 proves、has proved），後面接 that 子句。
・一再：time and again 或 repeatedly。
・戰爭：wars。
・造成：cause 或 lead to。
・極為可怕的災難：extremely terrible（或 horrible）disasters。
【給分】每題 4 分，每個錯誤扣 0.5 分；句首沒有大寫或標點不對也要扣。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
避免衝突、確保世界和平應該是所有人類追求的目標。`,
     sol: `To avoid conflicts and ensure world peace should be the goal pursued by all human beings.
可以換的寫法：Avoiding conflicts and ensuring world peace`,
     exp: `【重點】
・避免衝突：To avoid conflicts 或 Avoiding conflicts，整個片語當主詞。
・確保世界和平：and（to）ensure world peace，或 ensuring world peace，前後形式要一致。
・應該是……目標：should be the goal。
・所有人類追求的：pursued by all human beings，用過去分詞修飾 goal。
【給分】每題 4 分，每個錯誤扣 0.5 分；句首沒有大寫或標點不對也要扣。`}
  ]
});
