// 二技統測共同科目 英文 110 學年度，50 題。題目和答案出自技專校院入學測驗中心 https://web1.tcte.edu.tw/EXAM/110_2y/
// 詳解（exp）、文章標題（title）和翻譯（tr）由 Claude 撰寫。文字標記見 app.js 的 rich()
// key 是官方標準答案，tools/check-bank.ps1 會拿來核對每題的 ans；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "tongce", group: "tongce-e", groupName: "統測英文",
  id: "tongce-e-110", name: "110 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: "ACDBACADCBADBCADBCBADACBDBDACBDCABDCDBCADBDACAABDC",
  passages: {
    "26-30": {title: "每天真的要喝八杯水嗎？", text: "Perhaps you have heard that drinking eight glasses of water per day is important for health. Water is one of the most important substances that humans need in order to live and grow. __①__ enough water or other liquid is essential to good health. However, simply drinking eight glasses of water a day is not always helpful for everyone. Health experts indicate that seniors may need __②__ amount of water to help stay healthy. __③__ average healthy adults, the elderly lose water faster. In addition, your water intake may depend on the type of __④__ that you follow. For instance, if you drink a lot of coffee or other caffeinated drinks, you will lose extra water __⑤__ an increase of urine. Also, if the food and drink you usually have tend to be salty, spicy, or sugary, you should increase your water intake by a little bit.",
      tr: "你可能聽過，每天喝八杯水對健康很重要。水是人類生存和成長最重要的物質之一，喝足夠的水對健康很重要。但是每天喝八杯水不一定對每個人都有幫助。健康專家說，年長的人可能需要更多水，因為和一般健康的成年人相比，他們流失水分比較快。另外，要喝多少水也和飲食有關。例如喝很多咖啡或含咖啡因的飲料，尿會變多，會流失更多水分。如果平常吃的、喝的比較鹹、辣或甜，也應該多喝一點水。"},
    "31-35": {title: "各國怎麼談論食物？", text: "Have you ever wondered how different cultures think about food? Research shows that American families talk about whether the food is healthy __①__ Italians care more about how tasty it is. British parents negotiate with kids over snacks. In France, children are taught __②__ food; in Sweden, all family members eat __③__ a symbol of equality. In Taiwan, we like to talk about the history, poetry, and seasonal changes of food. The evolution of Taiwanese dishes is divided into three periods. First, high-end restaurants __④__ Taiwanese dishes during the Japanese colonial era (1895 to 1945). Next, settlers from China brought in more dishes in the post-World War II era. Finally, from the 1990s __⑤__, advanced cooking skills have popularized Taiwanese cuisine. With people becoming more concerned about what is on their plate, food talks are heading towards topics of environment and health.",
      tr: "不同的文化怎麼看食物？研究發現，美國家庭談食物健不健康，義大利人更在意好不好吃，英國父母和孩子商量零食。法國的孩子學習評論食物；瑞典全家吃一樣的食物，象徵平等；台灣人喜歡談食物的歷史、詩和季節變化。台灣菜的發展分成三個時期：日治時期（1895 到 1945 年），高級餐廳供應台灣菜；戰後，中國來的移民帶來更多菜；1990 年代到現在，進步的烹飪技術讓台灣菜更受歡迎。現在大家更關心自己吃什麼，談食物時也會談環境和健康。"},
    "36-40": {title: "年輕時就要學理財", text: "At such a young age, financial management might be the last thing on your mind. However, it is something you have to cope with, or it could become a __①__ later in your life. To begin with, you need to truly understand the necessity of your expenses and create a budget accordingly because living __②__ your means, meaning not to spend more money than you earn, is essential to financial success. Furthermore, learning how to save money is another key. __③__, accumulating an emergency fund over time would help you cover unexpected costs. Life does not always stick to your plan, so it is better to start saving for a __④__ day. Managing life-long expenses is challenging, __⑤__ it is a task that must be done for most people. As a proverb says, \"wealth ignores those who ignore it.\" It is never too soon to take responsibility for planning your finances ahead.",
      tr: "年輕的時候，你可能根本不會想到理財，但是如果不處理，以後可能變成麻煩的問題。首先，要真正了解哪些錢是必要的，再照這個做預算。量入為出，不花超過賺的錢，是理財成功的關鍵。另外，要學會存錢，一點一點存下緊急預備金，可以應付突然的花費。人生不一定照計畫走，最好現在就開始存錢，以備不時之需。一輩子管理花費很不容易，但是大部分的人都必須做。有句諺語說：「你不理財，財不理你。」早點負起責任，規劃自己的財務，永遠不嫌早。"},
    "41-45": {title: "廣告照片可以相信嗎？", text: `Some people may have the experience of admiring the pictures of food shown on the restaurant menu. But they are speechless after seeing the food served. Travelers may find out that the beautiful 5-star hotel they booked online just looks good from outside but not inside. This is what marketers or marketing companies can do to use [b]misleading[/b] advertisements in order to sell their products and services.
Consumers may wonder how marketers can take something unattractive and turn it to something as amazing as they see in the advertisement. It is not just food that looks different from how it looks in the ad. Basically, anything can be made to look better with camera tricks and Photoshop, a computer program that allows users to make changes to a digital image. Moreover, behind those cool photos, it is a skilled and creative photographer that plays a key role in finishing the photo image.
Marketers have their way of telling a story to sell their products or services. As consumers, we know that marketers can lie about their products. According to a survey, American consumers indicated the reasons why marketers tend to lie. At the top of that list is because they want to sell their products, their brands, and their ideas more effectively.
This lack of trust has been built up over the years, ever since marketers began using false advertising to sell their products. However, the widespread use of the Internet has allowed consumers to have more choices over which products to buy. In a world where everyone seems to be selling something online for a little money, consumers care if sellers tell true and honest stories about their brands and products.`,
      tr: "有些人看菜單上的照片很好吃，等菜送來卻說不出話。旅客網路上訂的漂亮五星級飯店，可能只有外面好看。這就是行銷人員用誤導的廣告賣東西的方法。其實用拍照技巧和 Photoshop，什麼東西都能變得更好看，而做出這些照片的關鍵，是技術好又有創意的攝影師。一項調查問美國消費者，行銷人員為什麼會說謊，排第一的原因是想更有效地賣出產品、品牌和想法。行銷人員用不實廣告以後，消費者越來越不相信他們。現在網路讓消費者有更多選擇，所以大家在意賣家有沒有說真話。"},
    "46-50": {title: "視訊上課的好處和壞處", text: `The spread of COVID-19 has led to the closure of schools around the world and resulted in the rise in popularity of video conferencing in virtual classrooms. However, some people may feel concerned about the quality issues and challenges of the shift to the online environment.
Some believe that video conferencing is a powerful and flexible tool to meet educational goals more efficiently than before. Given the wide selection of options offered by online learning systems, teachers can prepare suitable online resources and create an appropriate e-learning environment to suit the needs of different types of learners, i.e., visual, audio, solo, or interactive learners. In addition, video conferencing can improve student attendance because it allows students to attend classes from any location of their choice, therefore lowering their chances of missing classes.
Others argue that teaching via video conferencing is not as simple as just seating students in front of a webcam. Students might be easily distracted by any surrounding social media and fail to concentrate on their screens when taking online lessons. Technical problems such as hardware failure, network connection issues, and software bugs can interrupt the flow of online classes or make it difficult for students to catch up with their virtual classmates. Another problem is the lack of human interaction usually provided by face-to-face classroom settings. This minimal interaction between students and teachers in online instruction often leads to a sense of isolation among students.
Video conferencing in education certainly has both advantages and disadvantages. Learning about its negative effects and reducing them are thus very important to help teachers and students benefit from the digital world during the COVID-19 pandemic.`,
      tr: "COVID-19 讓全世界的學校關閉，視訊上課變得很流行，但是有些人擔心品質和挑戰。有些人認為視訊上課很有彈性：老師可以準備適合的線上資源，配合不同類型的學生；學生在哪裡都能上課，比較不會缺課。也有人認為沒有那麼簡單：學生容易被社群媒體分心；硬體故障、網路和軟體的問題會打斷上課，也會讓學生跟不上；師生互動很少，學生會覺得孤單。視訊上課有好有壞，了解並減少壞處，才能幫助老師和學生從數位世界得到好處。"}
  },
  questions: [
    // 1
    {sec: "字彙測驗", q: "While learning how to ride a bicycle, Johnny has come to realize that he can maintain his ____ if he keeps moving.",
     opts: ["balance", "harvest", "lullaby", "symbol"], ans: "A",
     exp: `【題意】Johnny 學騎腳踏車時發現，只要一直往前騎，就能保持平衡。
【理由】maintain one’s balance 是「保持平衡」，騎腳踏車最需要平衡。
【其他選項】harvest 收成；lullaby 搖籃曲；symbol 象徵。
【單字】realize：發現、了解。maintain：保持。`},
    // 2
    {sec: "字彙測驗", q: "We need to decide what sales strategy we should ____ for encouraging customers to buy the new products.",
     opts: ["confuse", "freeze", "pursue", "reduce"], ans: "C",
     exp: `【題意】我們要決定採取什麼銷售策略，鼓勵客人買新產品。
【理由】pursue a strategy 是「採取策略」，pursue 也有「追求」的意思。
【其他選項】confuse 使困惑；freeze 結冰；reduce 減少。都不能和策略這樣搭配。
【單字】strategy：策略。encourage：鼓勵。`},
    // 3
    {sec: "字彙測驗", q: "As soon as the lifeguard saw someone nearly drown in the swimming pool, he took ____ action to save the man's life.",
     opts: ["loose", "minor", "rusty", "swift"], ans: "D",
     exp: `【題意】救生員一看到有人在游泳池快要溺水，就迅速行動，救了那個人的命。
【理由】take swift action 是「迅速採取行動」，有人溺水時一定要快。
【其他選項】loose 鬆的；minor 次要的；rusty 生鏽的。
【單字】lifeguard：救生員。drown：溺水。as soon as：一……就……。`},
    // 4
    {sec: "字彙測驗", q: "Nancy is good at managing her money, and she places a ____ of her salary into a savings account each month.",
     opts: ["culture", "portion", "receipt", "tremble"], ans: "B",
     exp: `【題意】Nancy 很會管理錢，每個月把一部分的薪水存進儲蓄帳戶。
【理由】a portion of 是「一部分的」，a portion of her salary 就是「她薪水的一部分」。
【其他選項】culture 文化；receipt 收據；tremble 發抖。
【單字】salary：薪水。savings account：儲蓄帳戶。`},
    // 5
    {sec: "字彙測驗", q: "A new ____ to teaching in Taiwan is the flipped classroom where students work in groups to discuss what they have studied at home.",
     opts: ["approach", "forehead", "objection", "security"], ans: "A",
     exp: `【題意】翻轉教室是台灣的一種新教學方法，學生在家先讀，到學校分組討論。
【理由】approach to 是「……的方法」，後面接 teaching（教學）。
【其他選項】forehead 額頭；objection 反對（也接 to，但意思是反對教學，不通）；security 安全。
【單字】flipped classroom：翻轉教室。discuss：討論。`},
    // 6
    {sec: "字彙測驗", q: "As climate change has already happened on Earth, scientists expect extreme weather events to become more ____ in the future.",
     opts: ["artistic", "crunchy", "frequent", "industrial"], ans: "C",
     exp: `【題意】地球已經發生氣候變遷，科學家預期未來的極端天氣會更頻繁。
【理由】frequent 是「頻繁的、常發生的」，形容天氣事件發生的次數。
【其他選項】artistic 藝術的；crunchy 酥脆的；industrial 工業的。
【單字】climate change：氣候變遷。extreme：極端的。expect：預期。`},
    // 7
    {sec: "字彙測驗", q: "Engineers have been fixing the computer system since it suddenly ____ and stopped operating in the early morning.",
     opts: ["crashed", "knitted", "quoted", "wrapped"], ans: "A",
     exp: `【題意】電腦系統清晨突然當機、停止運作，工程師一直在修理。
【理由】crash 用在電腦上是「當機」，和後面的 stopped operating（停止運作）意思相同。
【其他選項】knitted 編織；quoted 引用；wrapped 包裝。
【單字】engineer：工程師。operate：運作。suddenly：突然。`},
    // 8
    {sec: "字彙測驗", q: "Children should learn to express their ____ to others whenever they receive gifts or someone shows kindness to them.",
     opts: ["atmosphere", "evaluation", "foundation", "gratitude"], ans: "D",
     exp: `【題意】小孩收到禮物，或有人對他好的時候，應該學會向別人表達感謝。
【理由】express gratitude 是「表達感謝」，收到禮物時應該這樣做。
【其他選項】atmosphere 氣氛、大氣；evaluation 評估；foundation 基礎、基金會。
【單字】gratitude：感謝。whenever：每當。kindness：善意。`},
    // 9
    {sec: "字彙測驗", q: "People in Taiwan can ____ COVID-19 vaccines produced by global companies when they are available on the market.",
     opts: ["infect", "mislead", "obtain", "revise"], ans: "C",
     exp: `【題意】國際公司生產的 COVID-19 疫苗上市後，台灣人就可以取得。
【理由】obtain 是「取得」，後面說疫苗在市場上可以買到（available on the market）。
【其他選項】infect 感染；mislead 誤導；revise 修改。
【單字】vaccine：疫苗。available：可以取得的。global：全球的。`},
    // 10
    {sec: "字彙測驗", q: "Hotels provide most doors with \"Do Not ____\" signs so that the staff knows not to enter the room at certain times.",
     opts: ["Cherish", "Disturb", "Predict", "Relieve"], ans: "B",
     exp: `【題意】飯店的門大多有「請勿打擾」的牌子，讓員工知道有些時間不要進房間。
【理由】Do Not Disturb 是飯店常見的牌子，意思是「請勿打擾」。
【其他選項】cherish 珍惜；predict 預測；relieve 減輕。
【單字】disturb：打擾。sign：牌子。staff：員工。`},
    // 11
    {sec: "字彙測驗", q: "The tour guide told the tourists when to ____ in front of the fountain before their art museum tour began.",
     opts: ["assemble", "endanger", "quarrel", "translate"], ans: "A",
     exp: `【題意】美術館的行程開始前，導遊告訴遊客幾點在噴水池前面集合。
【理由】assemble 是「集合」，參觀前大家先在同一個地方集合。
【其他選項】endanger 使陷入危險；quarrel 吵架；translate 翻譯。
【單字】tour guide：導遊。fountain：噴水池。`},
    // 12
    {sec: "字彙測驗", q: "Henry has been constantly warned by the manager that his bad behavior might ____ his chance of getting a promotion.",
     opts: ["enlarge", "install", "rescue", "wreck"], ans: "D",
     exp: `【題意】經理一直警告 Henry，他的壞行為可能會毀掉升職的機會。
【理由】wreck one’s chance 是「毀掉機會」，壞行為會帶來不好的結果。
【其他選項】enlarge 擴大（意思相反）；install 安裝；rescue 拯救（意思相反）。
【單字】constantly：一直。warn：警告。promotion：升職。`},
    // 13
    {sec: "字彙測驗", q: "In addition to science fiction, young adults enjoy reading ____ literature that describes imaginary and magical worlds.",
     opts: ["cushion", "fantasy", "horizon", "reality"], ans: "B",
     exp: `【題意】除了科幻小說，年輕人也喜歡看描寫想像和魔法世界的奇幻文學。
【理由】fantasy literature 是「奇幻文學」，後面的 imaginary and magical（想像的、魔法的）是線索。
【其他選項】cushion 靠墊；horizon 地平線；reality 現實（意思相反）。
【單字】in addition to：除了……還有。science fiction：科幻小說。literature：文學。`},
    // 14
    {sec: "字彙測驗", q: "Some people like to shop at the wholesale store because they find it ____ to buy large amounts of things at low prices there.",
     opts: ["aggressive", "continuous", "economical", "pessimistic"], ans: "C",
     exp: `【題意】有些人喜歡去批發商店買東西，因為在那裡用便宜的價錢大量購買很省錢。
【理由】economical 是「省錢的、節約的」，和後面的 low prices（低價）相合。
【其他選項】aggressive 有攻擊性的；continuous 連續的；pessimistic 悲觀的。
【文法】economical 是「省錢的」；economic 是「經濟的」，不要弄混。
【單字】wholesale：批發。`},
    // 15
    {sec: "字彙測驗", q: "George still actively engages in learning and education to improve his ____ performance, even though he is in his late sixties.",
     opts: ["mental", "remote", "scarce", "vacant"], ans: "A",
     exp: `【題意】George 快七十歲了，還是積極學習，來提升自己的心智表現。
【理由】learning and education（學習和教育）和頭腦有關，所以是 mental performance（心智、頭腦的表現）。
【其他選項】remote 遙遠的；scarce 稀少的；vacant 空的。放在 performance（表現）前面都不通。
【單字】engage in：從事。mental：心智的。in one’s late sixties：六十七到六十九歲左右。`},
    // 16
    {sec: "對話測驗", q: `Robert: Excuse me. Is this the bus going to the train station?
Rosie: ____
Robert: Oh, then this is not it.
Rosie: No, you'll need to take it from the opposite direction.`,
     opts: ["No, this bus is not going to the zoo.", "Well, it depends on where you want to go.", "Yes, this bus will take you to the train station.", "Well, this bus is going to the other end, the zoo."], ans: "D",
     exp: `【題意】Robert 問這班公車有沒有到火車站，Rosie 說「＿＿」Robert 說「喔，那就不是這班。」Rosie 說要到對面搭。
【理由】Well, this bus is going to the other end, the zoo.（嗯，這班車是往另一頭的動物園。）所以 Robert 知道不是這班。
【其他選項】
・No, this bus is not going to the zoo.（不，這班車不到動物園。）Robert 問的是火車站，不是動物園。
・Well, it depends on where you want to go.（嗯，要看你想去哪裡。）他已經說要去火車站。
・Yes, this bus will take you to the train station.（對，這班車會到火車站。）和「不是這班」矛盾。
【單字】opposite：相反的、對面的。direction：方向。`},
    // 17
    {sec: "對話測驗", q: `Peter: Let's discuss where to eat with our guests after the meeting.
Frank: It's more convenient to dine in the cafeteria at our company.
Peter: Yes, but it might be less formal if we don't take them out to lunch.
Frank: ____ Let's flip a coin. Heads for in and tails for out.`,
     opts: ["There's a middle ground.", "Either way should be fine.", "When we eat matters a lot.", "It's the key to a healthy diet."], ans: "B",
     exp: `【題意】Peter 和 Frank 討論要在公司餐廳請客人吃飯，還是到外面吃。Frank 說「＿＿ 我們丟銅板吧，正面在公司，反面到外面。」
【理由】Either way should be fine.（兩種都可以。）兩種都可以，才會用丟銅板決定。
【其他選項】
・There’s a middle ground.（有折衷的辦法。）丟銅板是二選一，不是折衷。
・When we eat matters a lot.（什麼時候吃很重要。）他們討論的是在哪裡吃。
・It’s the key to a healthy diet.（這是健康飲食的關鍵。）和飲食健康無關。
【單字】cafeteria：自助餐廳。formal：正式的。flip a coin：丟銅板。heads：正面。tails：反面。`},
    // 18
    {sec: "對話測驗", q: `Liam: Hi, Alison. Do you have any hobbies after school?
Alison: Yes, I love to play chess. How about you?
Liam: ____
Alison: Maybe we can arrange both activities for the weekend.`,
     opts: ["Actually, I hate to be outdoors.", "We'd better go home before it rains.", "Actually, I prefer playing soccer to board games.", "We'd like to begin today's class with a jazz chant."], ans: "C",
     exp: `【題意】Alison 說她喜歡下棋，問 Liam 的嗜好。Liam 說「＿＿」Alison 說「也許週末可以兩種活動都安排。」
【理由】Actually, I prefer playing soccer to board games.（其實，比起棋類遊戲，我更喜歡踢足球。）這樣才有下棋和踢足球兩種活動。
【其他選項】
・Actually, I hate to be outdoors.（其實我討厭待在戶外。）沒有說喜歡做什麼活動。
・We’d better go home before it rains.（我們最好在下雨前回家。）沒有回答嗜好。
・We’d like to begin today’s class with a jazz chant.（今天的課先從爵士韻文開始。）是老師上課說的話。
【單字】hobby：嗜好。prefer A to B：喜歡 A 勝過 B。board game：棋類、桌上遊戲。`},
    // 19
    {sec: "對話測驗", q: `Mike: My friends are raving about Netflix's newest hit [i]The Queen's Gambit[/i].
Emma: ____
Mike: To me, it's the title, the plot, and the characters.
Emma: Thanks for your recommendation. I'm gonna follow it.`,
     opts: ["What else do your friends enjoy watching?", "What's so interesting about this TV series?", "I'll book a meeting room for your presentation.", "I'm following the latest fashion trend on social media."], ans: "B",
     exp: `【題意】Mike 說朋友都在稱讚 Netflix 的新影集《后翼棄兵》。Emma 問「＿＿」Mike 說「對我來說，是片名、劇情和角色。」
【理由】What’s so interesting about this TV series?（這部影集哪裡有趣？）Mike 接著說出三個有趣的地方。
【其他選項】
・What else do your friends enjoy watching?（你朋友還喜歡看什麼？）要回答節目名稱。
・I’ll book a meeting room for your presentation.（我會幫你的簡報訂會議室。）和影集無關。
・I’m following the latest fashion trend on social media.（我在社群媒體上追最新的流行。）也無關。
【單字】rave about：大力稱讚。plot：劇情。character：角色。recommendation：推薦。`},
    // 20
    {sec: "對話測驗", q: `Susan: I'm starving. Let's grab a bite.
Teddy: What kind of food do you want?
Susan: ____
Teddy: OK. I think we can find some in the cafeteria.`,
     opts: ["I have a craving for tacos.", "I have a poor appetite recently.", "I'm good at being a couch potato.", "I'm cooking by following a recipe."], ans: "A",
     exp: `【題意】Susan 很餓，Teddy 問她想吃什麼。Susan 說「＿＿」Teddy 說「好，我想自助餐廳裡有。」
【理由】I have a craving for tacos.（我很想吃墨西哥夾餅。）回答了想吃的食物。
【其他選項】
・I have a poor appetite recently.（我最近胃口不好。）和很餓矛盾。
・I’m good at being a couch potato.（我很會整天躺在沙發看電視。）沒有回答食物。
・I’m cooking by following a recipe.（我照著食譜做菜。）他們是要找東西吃，不是自己做菜。
【單字】starving：很餓的。grab a bite：隨便吃點東西。craving：很想要、渴望。appetite：胃口。`},
    // 21
    {sec: "對話測驗", q: `Tiffany: I'd like to get a part-time job this semester since tuition's gone up so much.
Angela: That makes sense. Did you discuss it with your parents?
Tiffany: Yes, I did. They told me not to work too many hours a day.
Angela: I can't agree with them more. ____`,
     opts: ["They'd prefer you not to study.", "Above all, we should work hard.", "They'd like you to work long hours.", "After all, we're here to go to school."], ans: "D",
     exp: `【題意】Tiffany 因為學費漲價，想找打工，爸媽叫她一天不要工作太久。Angela 說「我非常同意他們。＿＿」
【理由】After all, we’re here to go to school.（畢竟，我們來這裡是為了念書。）說明不要工作太久的原因。
【其他選項】
・They’d prefer you not to study.（他們希望你不要念書。）和爸媽的意思相反。
・Above all, we should work hard.（最重要的是，我們應該努力工作。）和不要工作太久不合。
・They’d like you to work long hours.（他們希望你工作很久。）也相反。
【文法】can’t agree with … more：再同意不過，非常同意。
【單字】tuition：學費。part-time：兼職的。after all：畢竟。`},
    // 22
    {sec: "對話測驗", q: `Aaron: Do you have the sales proposal with you?
Mike: Hold on! It's in my briefcase and I left it in my apartment.
Aaron: I'll wait here, but ____ or we'll be late for work.
Mike: Thanks for reminding me about the proposal. I'll be right back.`,
     opts: ["make it quick", "make ends meet", "take turns to look for the proposal", "take a rain check on your invitation"], ans: "A",
     exp: `【題意】Mike 把銷售提案忘在公寓裡，要回去拿。Aaron 說「我在這裡等，但是＿＿，不然我們上班會遲到。」
【理由】make it quick（快一點），後面的「不然會遲到」說明為什麼要快。
【其他選項】
・make ends meet（收支平衡，勉強過日子）：和錢有關，不是和時間有關。
・take turns to look for the proposal（輪流找提案）：提案在公寓的公事包裡，不用找。
・take a rain check on your invitation（邀請改天再說）：沒有人邀請。
【單字】proposal：提案。briefcase：公事包。remind：提醒。`},
    // 23
    {sec: "對話測驗", q: `Joan: What do you want for your birthday gift?
Betty: Mom, may I have a puppy? We've talked about this. Now I'm old enough to take care of one.
Joan: OK. ____
Betty: Sure! I'd love to get one from the animal shelter.`,
     opts: ["Instead of renting one, let's buy one.", "Instead of making one, let's borrow one.", "Instead of buying one, let's adopt one.", "Instead of borrowing one, let's purchase one."], ans: "C",
     exp: `【題意】Betty 生日想要一隻小狗，媽媽說「好，＿＿」Betty 說「好啊！我想從動物收容所帶一隻回來。」
【理由】Instead of buying one, let’s adopt one.（我們不要用買的，用領養的。）動物收容所的動物是給人領養的。
【其他選項】
・Instead of renting one, let’s buy one.（不要用租的，用買的。）收容所不是賣狗的地方。
・Instead of making one, let’s borrow one.（不要用做的，用借的。）Betty 想自己養，不是借。
・Instead of borrowing one, let’s purchase one.（不要用借的，用買的。）也不是領養。
【單字】puppy：小狗。adopt：領養。animal shelter：動物收容所。purchase：購買。`},
    // 24
    {sec: "對話測驗", q: `Jacky: Is it safe to travel in the States during the pandemic?
Linda: Why? ____
Jacky: Bingo! I was assigned to host a launch event in Florida next month.
Linda: Poor you! Buy both medical and travel insurance before your trip.`,
     opts: ["Is Disney World in Florida closed?", "Are you going there on business?", "A fancy restaurant was reserved for the party.", "My flight was cancelled because of the pandemic."], ans: "B",
     exp: `【題意】Jacky 問疫情期間去美國安不安全。Linda 說「為什麼這樣問？＿＿」Jacky 說「答對了！公司派我下個月去佛州主持上市活動。」
【理由】Are you going there on business?（你要去那裡出差嗎？）Jacky 說「答對了」，因為他真的是要出差。
【其他選項】
・Is Disney World in Florida closed?（佛州的迪士尼世界關了嗎？）和公司派他去無關。
・A fancy restaurant was reserved for the party.（派對訂了一家高級餐廳。）和前後都無關。
・My flight was cancelled because of the pandemic.（我的班機因為疫情取消了。）Linda 沒有要搭飛機。
【單字】pandemic：（全球的）疫情。on business：出差。assign：指派。insurance：保險。`},
    // 25
    {sec: "對話測驗", q: `Tina: Hi, Alan. ____
Alan: The 2020 Nobel prize winner Louise Glück's poetry [i]The Wild Iris[/i].
Tina: What a coincidence! I've just read the news yesterday.
Alan: Fantastic! Let's look forward to the discussion.`,
     opts: ["Where're we gonna meet for the library tour?", "Would you mind inviting Justin for a chat over coffee?", "Shall I check the last meeting notes on my smartphone?", "What're we gonna read for the next book club meeting?"], ans: "D",
     exp: `【題意】Tina 問 Alan「＿＿」Alan 說是 2020 年諾貝爾獎得主露伊絲．葛綠珂的詩集。Tina 說好巧，昨天剛看到這個新聞。Alan 說期待討論。
【理由】What’re we gonna read for the next book club meeting?（下次讀書會我們要讀什麼？）Alan 回答的是一本書，後面也說期待討論。
【其他選項】
・Where’re we gonna meet for the library tour?（圖書館導覽在哪裡集合？）要回答地點。
・Would you mind inviting Justin for a chat over coffee?（你介意請 Justin 來喝咖啡聊天嗎？）要回答介意或不介意。
・Shall I check the last meeting notes on my smartphone?（要我用手機看上次的會議記錄嗎？）不會回答書名。
【單字】poetry：詩。coincidence：巧合。look forward to：期待。book club：讀書會。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "空格 ①",
     opts: ["Being taken in", "Having taken in", "Take in", "Taken in"], ans: "B",
     exp: `【題意】喝足夠的水或其他液體，對健康很重要。
【理由】句子已經有動詞 is，所以空格到 liquid 是主詞，要用動名詞。喝水是人主動做的，所以用主動的 Having taken in。
【其他選項】Being taken in 是被動；Take in 是原形動詞，不能當主詞；Taken in 是過去分詞，表示被動，也不能當主詞。
【文法】平常更常用 Taking in 當主詞，但是選項裡沒有，Having taken in 是最合適的。
【單字】take in：攝取。liquid：液體。essential：必要的。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "空格 ②",
     opts: ["a decrease", "a decreased", "an increase", "an increased"], ans: "D",
     exp: `【題意】健康專家指出，年長的人可能需要更多的水來保持健康。
【理由】後面說年長的人流失水分比較快，所以需要更多。空格形容 amount（量），用過去分詞當形容詞：an increased amount（增加的量）。
【其他選項】a decrease、a decreased 是減少，意思相反；an increase 是名詞，不能放在 amount 前面形容。
【單字】indicate：指出。senior：年長的人。amount：量。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "空格 ③",
     opts: ["Compared with", "Familiar with", "Opposed to", "Similar to"], ans: "A",
     exp: `【題意】和一般健康的成年人相比，年長的人流失水分比較快。
【理由】後面有比較級 faster（比較快），是在比較兩種人，用 Compared with（和……相比）。
【其他選項】Familiar with 對……熟悉；Opposed to 反對；Similar to 和……相似（但是後面說不一樣）。
【單字】average：一般的、平均的。the elderly：年長的人。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "空格 ④",
     opts: ["loss", "edge", "diet", "output"], ans: "C",
     exp: `【題意】另外，要喝多少水，也看你的飲食習慣。
【理由】follow a diet 是「遵守某種飲食方式」，後面舉的咖啡和鹹、辣、甜的食物都和飲食有關。
【其他選項】loss 失去；edge 邊緣；output 產量。都不能和 follow 這樣搭配。
【單字】intake：攝取量。depend on：取決於。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "空格 ⑤",
     opts: ["on the lookout for", "as a result of", "leading to", "resulting in"], ans: "B",
     exp: `【題意】如果喝很多咖啡，因為尿變多，會流失更多水分。
【理由】尿變多是原因，流失水分是結果，用 as a result of（因為……的結果），後面接原因。
【其他選項】leading to 和 resulting in 都是「導致」，後面要接結果，方向相反；on the lookout for 是「注意尋找」。
【單字】caffeinated：含咖啡因的。urine：尿。`},
    // 31
    {sec: "綜合測驗", g: "31-35", q: "空格 ①",
     opts: ["because", "otherwise", "since", "while"], ans: "D",
     exp: `【題意】美國家庭談食物健不健康，而義大利人更在意好不好吃。
【理由】前後說兩個國家的不同，用 while（而、然而）表示對比。
【其他選項】because 因為；since 因為、自從；otherwise 否則。都不能表示對比。
【單字】culture：文化。tasty：好吃的。`},
    // 32
    {sec: "綜合測驗", g: "31-35", q: "空格 ②",
     opts: ["and evaluated", "be evaluating", "to evaluate", "the evaluation"], ans: "C",
     exp: `【題意】在法國，孩子被教導要評論食物。
【理由】teach 人 to ＋ 原形動詞是「教人做……」，被動是 be taught to evaluate。
【其他選項】and evaluated 會變成孩子「被教導、被評量」，後面接不上 food；are taught 後面要接 to ＋ 原形動詞，不能直接接 be evaluating；the evaluation 是名詞，後面也接不上 food。
【單字】evaluate：評價、評論。negotiate：協商。`},
    // 33
    {sec: "綜合測驗", g: "31-35", q: "空格 ③",
     opts: ["the same food as", "as same the food", "the food same as", "the same as food"], ans: "A",
     exp: `【題意】在瑞典，全家人吃一樣的食物，象徵平等。
【理由】the same food 是「一樣的食物」，後面的 as 是「作為」，as a symbol of equality 就是「作為平等的象徵」。
【其他選項】as same the food、the food same as 的順序錯誤，the same 要放在 food 前面；the same as food 的意思是「和食物一樣」。
【單字】symbol：象徵。equality：平等。`},
    // 34
    {sec: "綜合測驗", g: "31-35", q: "空格 ④",
     opts: ["are serving", "used to serve", "serve themselves", "were served"], ans: "B",
     exp: `【題意】第一個時期，日治時期的高級餐廳供應台灣菜。
【理由】這是過去的情況，用 used to ＋ 原形動詞（以前……）。餐廳主動供應菜，用主動。
【其他選項】are serving 是現在進行式，時間不對；serve themselves 是「自己拿菜吃」；were served 是被動，但餐廳不是被供應的。
【單字】high-end：高級的。colonial：殖民的。era：時代。`},
    // 35
    {sec: "綜合測驗", g: "31-35", q: "空格 ⑤",
     opts: ["as from", "before long", "since when", "until now"], ans: "D",
     exp: `【題意】最後，從 1990 年代到現在，進步的烹飪技術讓台灣菜更受歡迎。
【理由】from … until now 是「從……到現在」，後面的動詞是現在完成式 have popularized，也表示到現在。
【其他選項】as from 從……開始（前面已經有 from）；before long 不久之後；since when 從什麼時候開始。
【單字】advanced：進步的。popularize：使受歡迎。cuisine：菜、料理。`},
    // 36
    {sec: "綜合測驗", g: "36-40", q: "空格 ①",
     opts: ["bad egg", "big cheese", "hot potato", "hat rack"], ans: "C",
     exp: `【題意】如果現在不處理理財，以後可能會變成麻煩的問題。
【理由】hot potato 是「燙手山芋」，指沒有人想處理的難題。
【其他選項】bad egg 壞人；big cheese 大人物；hat rack 帽架。都不通。
【單字】financial management：財務管理。cope with：處理。`},
    // 37
    {sec: "綜合測驗", g: "36-40", q: "空格 ②",
     opts: ["away", "beyond", "out", "within"], ans: "D",
     exp: `【題意】量入為出，也就是不花超過賺的錢，是理財成功的關鍵。
【理由】後面解釋是「不要花超過賺的錢」，所以是 live within one’s means（量入為出）。
【其他選項】live beyond one’s means 是「入不敷出」，花的比賺的多，剛好相反；away、out 不能這樣用。
【單字】means：這裡指收入、財力。budget：預算。accordingly：照著（這個）。`},
    // 38
    {sec: "綜合測驗", g: "36-40", q: "空格 ③",
     opts: ["Blow by blow", "Little by little", "Side by side", "Word by word"], ans: "B",
     exp: `【題意】一點一點地存下緊急預備金，可以應付突然的花費。
【理由】後面有 over time（慢慢地），存錢是慢慢累積的，用 Little by little（一點一點地）。
【其他選項】Blow by blow 一步一步詳細地（說明事情）；Side by side 並排；Word by word 一個字一個字地。
【單字】accumulate：累積。emergency fund：緊急預備金。unexpected：意想不到的。`},
    // 39
    {sec: "綜合測驗", g: "36-40", q: "空格 ④",
     opts: ["blue", "public", "rainy", "smart"], ans: "C",
     exp: `【題意】人生不一定照計畫走，所以最好開始存錢，以備不時之需。
【理由】save for a rainy day 是固定用法，字面是「為下雨天存錢」，意思是「以備不時之需」。
【其他選項】blue 藍色的、憂鬱的；public 公共的；smart 聰明的。都不是固定用法。
【單字】stick to：照著、堅持。`},
    // 40
    {sec: "綜合測驗", g: "36-40", q: "空格 ⑤",
     opts: ["but", "than", "how", "which"], ans: "A",
     exp: `【題意】一輩子管理花費很不容易，但是大部分的人都必須做。
【理由】前面說很難，後面說必須做，前後相反，用 but（但是）。
【其他選項】than 比；how 如何；which 後面不能再接完整的句子 it is a task。
【單字】challenging：有挑戰的。proverb：諺語。responsibility：責任。`},
    // 41
    {sec: "閱讀測驗", g: "41-45", q: "What is the main idea of the passage?",
     opts: ["The techniques used in advertising photography.", "The need to shoot creative photos for businesses.", "The reasons why photography is important in boosting sales.", "The trust between marketers and consumers in digital marketing."], ans: "D",
     exp: `【題意】這篇文章的主旨是什麼？
【理由】文章說行銷人員用不實的廣告，讓消費者不再相信，現在網路上大家在意賣家誠不誠實。所以是 The trust between marketers and consumers in digital marketing.（數位行銷裡，行銷人員和消費者之間的信任。）
【其他選項】
・The techniques used in advertising photography.（廣告攝影的技巧。）只說到第二段。
・The need to shoot creative photos for businesses.（公司需要拍有創意的照片。）文中沒有這樣主張。
・The reasons why photography is important in boosting sales.（攝影對提高銷量很重要的原因。）不是全文重點。
【單字】marketer：行銷人員。consumer：消費者。trust：信任。`},
    // 42
    {sec: "閱讀測驗", g: "41-45", q: "Which of the following is closest in meaning to the word [b]misleading[/b] in the first paragraph?",
     opts: ["dense", "false", "insecure", "unattractive"], ans: "B",
     exp: `【題意】第一段的 misleading 和哪一個意思最接近？
【理由】前面說照片很好看，實際上卻不一樣，所以 misleading 是「誤導的」，和 false（不實的）最接近。文章最後一段也說 false advertising（不實廣告）。
【其他選項】dense 濃密的；insecure 沒有安全感的；unattractive 不吸引人的（廣告照片很吸引人）。
【單字】misleading：誤導的。speechless：說不出話的。`},
    // 43
    {sec: "閱讀測驗", g: "41-45", q: "According to the passage, which of the following is the key to creating photos of advertisements?",
     opts: ["Photoshop tools.", "Photo editing apps.", "A desktop computer.", "A skilled photographer."], ans: "D",
     exp: `【題意】根據文章，做出廣告照片的關鍵是什麼？
【理由】第二段最後說 it is a skilled and creative photographer that plays a key role，扮演關鍵角色的是技術好又有創意的攝影師。
【其他選項】
・Photoshop tools（Photoshop 工具）：文中有提到，但是強調的是攝影師。
・Photo editing apps（修圖 app）：文中沒有說是關鍵。
・A desktop computer（桌上型電腦）：文中沒有提到。
【文法】it is … that … 是強調句，強調的是中間的部分。
【單字】play a key role：扮演關鍵角色。skilled：技術好的。`},
    // 44
    {sec: "閱讀測驗", g: "41-45", q: "According to the passage, which of the following statements is true?",
     opts: ["Photographers can use camera tricks to take creative photos.", "Consumers seldom doubt about the marketing messages on TV.", "Marketers lie because they want to avoid trouble for their career.", "Advertising and marketing are the professions people trust the most."], ans: "A",
     exp: `【題意】根據文章，哪一句是對的？
【理由】第二段說用 camera tricks（拍照技巧）可以讓東西更好看，也提到有創意的攝影師，和 Photographers can use camera tricks to take creative photos. 相合。
【其他選項】
・消費者很少懷疑電視上的行銷訊息：文中說消費者知道行銷人員會說謊。
・行銷人員說謊是為了避免工作上的麻煩：文中說是為了賣產品、品牌和想法。
・廣告和行銷是大家最信任的職業：文中說大家越來越不信任。
【單字】doubt：懷疑。profession：職業。effectively：有效地。`},
    // 45
    {sec: "閱讀測驗", g: "41-45", q: "Which of the following inferences can be drawn from the passage?",
     opts: ["It is unlikely for businesses to earn the trust of consumers.", "Photographers should trick consumers to spend more money.", "Honesty is the best way for marketers to win over customers.", "Marketers have found no need to tell a product story to customers."], ans: "C",
     exp: `【題意】從文章可以推論出哪一句？
【理由】最後一句說消費者在意賣家有沒有說真實、誠實的故事，所以可以推論 Honesty is the best way for marketers to win over customers.（誠實是贏得客人最好的方法。）
【其他選項】
・企業不太可能得到消費者的信任：文中沒有說不可能，誠實就有機會。
・攝影師應該騙消費者多花錢：文中不贊成欺騙。
・行銷人員覺得不需要說產品的故事：文中說他們會用說故事的方法賣東西。
【單字】infer：推論。win over：贏得……的支持。honesty：誠實。`},
    // 46
    {sec: "閱讀測驗", g: "46-50", q: "What is the main idea of the passage?",
     opts: ["The positive and negative effects of online classes.", "An introduction to the online seating arrangement system.", "The stories about a powerful system to fight against diseases.", "An approach to virtual physical interactions between teachers and students."], ans: "A",
     exp: `【題意】這篇文章的主旨是什麼？
【理由】第二段說視訊上課的好處，第三段說壞處，所以是 The positive and negative effects of online classes.（線上課程的好處和壞處。）
【其他選項】
・An introduction to the online seating arrangement system.（線上座位安排系統的介紹。）文中沒有提到。
・The stories about a powerful system to fight against diseases.（一個對抗疾病的強大系統的故事。）文中談的是上課。
・An approach to virtual physical interactions between teachers and students.（讓師生進行虛擬肢體互動的方法。）文中說的是互動很少。
【單字】video conferencing：視訊會議。virtual：虛擬的、線上的。`},
    // 47
    {sec: "閱讀測驗", g: "46-50", q: "According to the passage, how can video conferencing increase attendance in virtual classrooms?",
     opts: ["Students can take online lessons at a place of their convenience.", "Classrooms are closed, and there is no current attendance record.", "Schools have cancelled the roll call requirement due to COVID-19.", "Teachers are allowed to give private lessons at students' own homes."], ans: "A",
     exp: `【題意】根據文章，視訊上課為什麼能提高出席率？
【理由】第二段說學生可以在自己選的任何地方上課，所以比較不會缺課，也就是 Students can take online lessons at a place of their convenience.（學生可以在方便的地方上線上課。）
【其他選項】
・教室關閉，現在沒有出席記錄：文中沒有提到出席記錄。
・學校因為 COVID-19 取消點名：文中沒有提到點名。
・老師可以到學生家上私人課：文中說的是線上上課。
【單字】attendance：出席。location：地點。convenience：方便。`},
    // 48
    {sec: "閱讀測驗", g: "46-50", q: "According to the passage, which of the following is considered a negative effect of online learning?",
     opts: ["Camera shyness.", "Technical difficulties.", "Active solo performance.", "Constant human interaction."], ans: "B",
     exp: `【題意】根據文章，哪一個是線上學習的壞處？
【理由】第三段說硬體故障、網路連線和軟體的問題會打斷上課，也就是 Technical difficulties（技術上的困難）。
【其他選項】
・Camera shyness（面對鏡頭會害羞）：文中沒有提到。
・Active solo performance（積極的個人表現）：文中沒有提到。
・Constant human interaction（一直有人際互動）：文中說的是互動很少。
【單字】hardware：硬體。failure：故障。interrupt：打斷。`},
    // 49
    {sec: "閱讀測驗", g: "46-50", q: "According to the passage, which of the following statements is [uu]NOT[/uu] true?",
     opts: ["Students' lack of access to reliable Internet may affect their learning performance.", "Students may find it hard to stay focused in front of the screen because of social media.", "A sense of isolation is a problem with online learning that some students might experience.", "Online learning systems cannot tailor the educational experience to individual students."], ans: "D",
     exp: `【題意】根據文章，哪一句是「不對的」？
【理由】第二段說老師可以準備適合的資源，配合不同類型的學生，所以「線上學習系統不能照每個學生調整」不對。
【其他選項】
・學生沒有穩定的網路，可能影響學習表現：第三段說網路問題會讓學生跟不上。
・因為社群媒體，學生可能很難專心看螢幕：第三段有提到。
・有些學生可能會覺得孤單：第三段有提到。
【單字】tailor：配合需要調整。individual：個別的。isolation：孤立、孤單。distract：使分心。`},
    // 50
    {sec: "閱讀測驗", g: "46-50", q: "Which of the following inferences can be drawn from the passage?",
     opts: ["Educators have experienced only benefits when using video conferencing.", "Teachers and students will not enjoy the digital world until COVID-19 disappears.", "Finding solutions to the technical problems caused by video conferencing is necessary.", "Video conferencing has led to more competitiveness between classmates than ever before."], ans: "C",
     exp: `【題意】從文章可以推論出哪一句？
【理由】最後一段說了解並減少壞處很重要，技術問題是壞處之一，所以可以推論 Finding solutions to the technical problems caused by video conferencing is necessary.（解決視訊上課的技術問題是必要的。）
【其他選項】
・教育人員用視訊上課只有好處：文中說好壞都有。
・COVID-19 消失前，師生不會喜歡數位世界：文中說減少壞處，就能在疫情期間得到好處。
・視訊上課讓同學之間更競爭：文中沒有提到。
【單字】solution：解決方法。educator：教育人員。competitiveness：競爭力、好勝心。`}
  ]
});
