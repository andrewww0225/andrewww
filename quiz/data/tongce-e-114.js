// 二技統測共同科目 英文 114 學年度，50 題。題目和答案出自技專校院入學測驗中心 https://web1.tcte.edu.tw/EXAM/114_2y/
// 詳解（exp）、文章標題（title）和翻譯（tr）由 Claude 撰寫。文字標記見 app.js 的 rich()
// key 是官方標準答案，tools/check-bank.ps1 會拿來核對每題的 ans；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "tongce", group: "tongce-e", groupName: "統測英文",
  id: "tongce-e-114", name: "114 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: "CDBADACBDACBABCCDACBABAABDCBACDBDCDBADBDCDACABDABC",
  passages: {
    "26-29": {title: "飯後散步的好處", text: "Many of us may have the feeling of laziness after a big meal, and we feel like relaxing on the couch, taking a nap, or having a rest. But researchers found that a simple habit, like __①__ after eating, can actually bring us health benefits. For example, research shows that walking after meals can improve digestion. It helps the stomach work better, which __②__ digestion and makes food move through the digestive system faster. This can especially be helpful for people with irritable bowel syndrome (腸道激躁症). __③__, research reveals that taking a short walk after eating can also help maintain blood sugar levels stable. People who walk after meals keep their blood sugar levels steady __④__ those who stay sitting. It is best to walk soon after eating because blood sugar levels usually increase dramatically about an hour after a meal.",
      tr: "吃完大餐，很多人會覺得懶洋洋，想在沙發上休息、睡午覺。但研究發現，飯後去散個步，真的對健康有好處。散步能讓胃運作得更好，加快消化，食物也能更快通過消化系統，對有腸道激躁症的人特別有幫助。飯後短短走一段路，還能讓血糖保持穩定，走路的人比一直坐著的人平穩。吃完大約一小時血糖會大幅上升，所以最好吃完不久就去走。"},
    "30-33": {title: "無人機的由來和用途", text: "In 1935 the British produced a number of radio-controlled aircraft for target practice and training. It is thought that the term “drone” (無人機) started to be used at this time, __①__ the name of the DH.82B Queen Bee, an early radio-controlled target aircraft. Drones now __②__, ranging from monitoring climate change to carrying out search and rescue tasks, photography, filming, and goods delivery. __③__ the 9/11 terrorist attacks, the United States has significantly increased its use of drones. They are mostly used for the careful watching of areas where troops cannot safely reach. However, they are also used as weapons for killing people who are considered __④__. Their use in current conflicts and over some countries has raised questions regarding whether it is morally right to use drones as weapons, especially when it could result in the killing of innocent people.",
      tr: "1935 年，英國製造了一批用無線電遙控的飛機，用來練習射擊和訓練。一般認為 drone（無人機）這個詞就是那時候開始用的，靈感來自早期的遙控靶機 Queen Bee（女王蜂）。現在無人機的用途很多，從監測氣候變遷，到搜救、拍照、拍影片、送貨都有。九一一恐怖攻擊之後，美國大量增加使用無人機，主要用來監視軍隊不能安全到達的地方，但也當成武器，攻擊被認為有武器、很危險的人。用無人機當武器在道德上對不對，引起很多質疑，因為可能會害死無辜的人。"},
    "34-37": {title: "鹿港散步之旅", text: "Lukang (鹿港), one of Taiwan’s earliest Han Chinese settlements, offers a great walking tour through its historic streets. The streets are filled with ancient temples and __①__. Visitors can start their tour at the Taisugar railway station, which is well __②__. From there, they can follow a 3.5-kilometer path to see important places like Lukang Longshan Temple. Built in 1786, this temple features beautiful architecture and a peaceful garden, making it a __③__. As you wander through the narrow alleys, you will find the Lukang Folk Arts Museum, which shows colonial buildings and the area’s rich culture. The tour ends at the busy Lukang Mazu Temple, where people gather to __④__ and celebrate. Along the way, you can enjoy local foods like meatball dumplings from the food stalls. Whether you explore by yourself or take a guided tour, Lukang offers a fun experience for everyone.",
      tr: "鹿港是台灣最早的漢人聚落之一，很適合散步逛老街。街上有很多古老的廟宇和修復得很漂亮的建築。可以從保存良好的台糖火車站出發，沿著 3.5 公里的路線走，經過 1786 年興建的鹿港龍山寺，那裡建築漂亮、花園安靜，很適合休息。穿過窄巷，會看到鹿港民俗文物館，可以看殖民時期的建築和在地文化。最後到熱鬧的鹿港媽祖廟，大家在那裡拜拜、慶祝。沿路還可以在小吃攤吃肉圓。"},
    "38-40": {title: "五國學生覺得老師的期望太高嗎？", text: `School can be a source of stress for high school students. This bar chart shows the perceptions of 15-year-olds from five countries regarding the statement “My teachers expect too much of me at school.” Answer the questions based on the chart below.
[img:114e-38.jpg 1278x782]`,
      tr: "這張長條圖調查五個國家的 15 歲學生，問他們同不同意「老師在學校對我的期望太高」。黑色是女生，灰色是男生。同意的比例由高到低，依序是以色列、威爾斯、美國、德國、加拿大。"},
    "41-43": {title: "AI 對各國工作的影響", text: `More and more employment opportunities are exposed to AI around the world (i.e., exposure 關連性). As many studies have predicted, it is very likely that jobs will be replaced by AI. However, in many cases AI actually makes our work better and more productive (i.e., complementarity 互補性). Answer the questions based on the chart below.
[img:114e-41.jpg 1270x759]`,
      tr: `說明文字：世界上愈來愈多工作和 AI 有關聯（exposure，關連性）。很多研究預測工作可能被 AI 取代，但很多時候，AI 反而能讓工作做得更好、更有效率（complementarity，互補性）。
圖表把工作分成三種：黑色是關連性低，白色是關連性高、互補性低，灰色是關連性高、互補性高。白色加灰色就是關連性高的工作：全世界大約 38%，先進經濟體大約 58%，新興市場大約 36%，低收入國家大約 24%。`},
    "44-46": {title: "飲料和血管健康", text: `What you drink has a significant impact on your blood vessels and overall health. The poorer the condition of your blood vessels, the higher your risk for stroke. Recent studies have provided new insights into how different drinks affect blood vessel health and how we choose healthy drinks.
One study examined the effects of drinking soft drinks and fruit juices on stroke risk. Researchers found that consuming just one soft drink per day was associated with a 22% increase in overall stroke risk. Interestingly, this study found that drinking one processed fruit juice daily was linked to an even higher increased risk of 37%. The study also noted that while fruit juices can contain nutrients good for blood vessels, many of them also have added sweeteners and preservatives that can cause the fruit juices to lose their positive effects. Nevertheless, drinking seven or more glasses of water daily was linked to a reduced risk of stroke, showing that water is a healthier choice than sugary drinks such as soft drinks and fruit juices.
Another study investigated the impact of coffee and tea consumption on stroke risk. Results of the study showed that drinking more than four cups of coffee daily was associated with a 37% increase in stroke risk, although moderate coffee intake did not appear to raise this risk. In contrast, drinking more than four cups of tea daily was linked to an average 19% decrease in stroke risk. Black and green tea were found to be particularly helpful, associated with a 29% and 27% reduction in stroke risk, respectively.`,
      tr: `第一段：喝什麼，對血管和健康影響很大。血管的狀況愈差，中風的風險愈高。
第二段：一項研究看汽水和果汁。每天喝一杯汽水，中風風險高 22%；每天喝一杯加工果汁，風險高 37%。果汁有對血管好的營養，但很多加了甜味劑和防腐劑，可能就失去這些好處。每天喝七杯以上的水，中風風險比較低。
第三段：另一項研究看咖啡和茶。每天喝超過四杯咖啡，中風風險高 37%，適量喝則沒有增加風險。每天喝超過四杯茶，風險平均低 19%；紅茶和綠茶特別有幫助，分別低 29% 和 27%。`},
    "47-50": {title: "台灣的野生動物表演新規定", text: `Taiwan has introduced new regulations to stop live shows featuring wild animals like dolphins, tigers, and other wild mammals. The Ministry of Agriculture (MOA) announced these changes in July 2024, banning the use of wild animals for entertainment or close interactions with visitors. The new laws came after a 2022 case involving Leofoo Village Theme Park, where visitors were allowed to feed lions and tigers, raising animal safety concerns. Animal rights groups support the new regulations but believe more clarity is needed, especially for marine mammals. Under the new rules, businesses that keep wild animals must show how they care for and display the wild animals.
Taiwan joins 13 other countries, including Switzerland, Hungary, Costa Rica, and India, that have banned captive animal performances. In Canada and France, laws strictly ban dolphin and whale shows. Additionally, all 30 places in the United Kingdom that kept dolphins and whales had closed by 1993. South Korea has stopped tourists from interacting with dolphins, but they still hold dolphin performances. However, places like Farglory Ocean Park in Hualien and Yehliu Ocean World in New Taipei still host dolphin shows. Although their permits for holding wild animal shows will expire in 2026, it is uncertain if the ocean park companies will apply for a new permit. In the future, zoos and aquariums in Taiwan that wish to continue their shows of wild animals must meet three criteria: shows must reflect the animals’ natural behavior, have educational values, and promote an emotional connection with the audience. Facilities that do not follow these rules risk losing their permits under Taiwan’s Animal Protection Act.`,
      tr: `第一段：台灣訂了新規定，停止海豚、老虎等野生動物的現場表演。農業部在 2024 年 7 月宣布，禁止用野生動物做娛樂，也禁止和遊客近距離互動。起因是 2022 年六福村讓遊客餵獅子和老虎，引起動物安全的疑慮。動保團體支持新規定，但希望說得更清楚，特別是海洋哺乳類。飼養野生動物的業者，也要說明怎麼照顧和展示動物。
第二段：瑞士、匈牙利、哥斯大黎加、印度等 13 國已經禁止圈養動物表演，台灣也加入了。加拿大和法國嚴格禁止海豚和鯨魚表演；英國養海豚和鯨魚的 30 個地方，到 1993 年已經全部關閉；南韓禁止遊客和海豚互動，但還有表演。花蓮遠雄海洋公園和新北野柳海洋世界還有海豚秀，許可證 2026 年到期，會不會再申請還不確定。以後想繼續表演，要符合三個條件：表現動物的自然行為、有教育意義、讓觀眾產生情感連結。不遵守的可能會失去許可證。`}
  },
  questions: [
    // 1
    {sec: "字彙測驗", q: "People discussed food safety as the main ____ of concern after news reports on unsafe hot chili pepper powder.",
     opts: ["command", "freedom", "subject", "village"], ans: "C",
     exp: `【題意】新聞報導有問題的辣椒粉之後，食品安全成了大家最關心的話題。
【理由】subject 是「主題、話題」，the main subject of concern 就是「最關心的話題」。
【其他選項】command 命令；freedom 自由；village 村莊。
【單字】food safety：食品安全。concern：關心、擔心。chili pepper powder：辣椒粉。`},
    // 2
    {sec: "字彙測驗", q: "In order to maintain a positive brand image, a business should take negative comments seriously, not treat them as ____.",
     opts: ["candy apples", "dark horses", "night owls", "sour grapes"], ans: "D",
     exp: `【題意】為了維持好的品牌形象，公司應該認真看待負面評論，不要當成別人的酸葡萄心理。
【理由】sour grapes 是「酸葡萄」，指得不到就說不好。把負評當成酸葡萄，就是覺得對方只是嫉妒、不用理會，剛好和前面的「認真看待」相反。
【其他選項】candy apples 裹糖的蘋果；dark horses 黑馬（沒人看好卻獲勝的人）；night owls 夜貓子。
【單字】maintain：維持。brand image：品牌形象。take … seriously：認真看待。treat A as B：把 A 當成 B。`},
    // 3
    {sec: "字彙測驗", q: "Liam was happy to see his child’s display of ____, learning to ride a bike without training wheels.",
     opts: ["alphabet", "bravery", "element", "summary"], ans: "B",
     exp: `【題意】Liam 很高興看到孩子表現得很勇敢，沒裝輔助輪就學騎腳踏車。
【理由】bravery 是「勇敢」。沒有輔助輪還願意學，就是勇敢的表現。
【其他選項】alphabet 字母表；element 元素；summary 摘要。
【單字】display：表現。training wheels：輔助輪。`},
    // 4
    {sec: "字彙測驗", q: "One of the missions for the ____ is to act as a go-between for the two countries involved in the conflict.",
     opts: ["ambassador", "geography", "ownership", "porcelain"], ans: "A",
     exp: `【題意】這位大使的任務之一，是在發生衝突的兩國之間當中間人。
【理由】go-between 是「中間人」。在兩個國家之間協調的人，是 ambassador（大使）。
【其他選項】geography 地理；ownership 所有權；porcelain 瓷器。
【單字】mission：任務。act as：擔任。conflict：衝突。involved in：牽涉在……裡。`},
    // 5
    {sec: "字彙測驗", q: "After the global pandemic, the ____ business in many countries grew popular again and made profits from travelers.",
     opts: ["chimney", "mystery", "stadium", "tourism"], ans: "D",
     exp: `【題意】全球疫情過後，很多國家的觀光業又熱門起來，從旅客身上賺到錢。
【理由】後面說從 travelers（旅客）賺錢，所以是 tourism business（觀光業）。
【其他選項】chimney 煙囪；mystery 謎；stadium 體育場。
【單字】pandemic：大規模的疫情。profit：利潤。`},
    // 6
    {sec: "字彙測驗", q: "The warning system, through mobile phone messages, ____ people to prepare for the strong typhoon and helped reduce damage.",
     opts: ["enabled", "imported", "splashed", "tightened"], ans: "A",
     exp: `【題意】警報系統用手機簡訊通知，讓大家能為強颱做準備，也減少了損失。
【理由】enable ＋ 人 ＋ to ＋ 動詞，是「讓某人能夠做……」，剛好符合這句的句型。
【其他選項】import 進口；splash 潑、濺；tighten 拉緊。意思都不通。
【單字】warning system：警報系統。prepare for：為……做準備。damage：損害。`},
    // 7
    {sec: "字彙測驗", q: "The parents will have to ____ the trip because their child is seriously ill and needs to be cared for.",
     opts: ["broadcast", "multiply", "postpone", "whisper"], ans: "C",
     exp: `【題意】孩子病得很重，需要人照顧，所以爸媽必須延後旅行。
【理由】postpone 是「延後」。孩子生病不能出門，旅行就要延後。
【其他選項】broadcast 廣播；multiply 相乘、增加；whisper 小聲說。
【單字】seriously：嚴重地。care for：照顧。`},
    // 8
    {sec: "字彙測驗", q: "Pollution can ____ the quality of soil and water, thus making it difficult for farmers to grow healthy food.",
     opts: ["compete", "destroy", "harvest", "steam"], ans: "B",
     exp: `【題意】汙染會破壞土壤和水的品質，讓農夫很難種出健康的食物。
【理由】destroy 是「破壞」。後面說很難種出健康的食物，可見土壤和水的品質被破壞了。
【其他選項】compete 競爭；harvest 收割；steam 蒸。
【單字】pollution：汙染。quality：品質。soil：土壤。thus：因此。`},
    // 9
    {sec: "字彙測驗", q: "The sudden increase in cyberattacks has created a significant ____ to national security and personal privacy.",
     opts: ["collar", "colony", "thread", "threat"], ans: "D",
     exp: `【題意】網路攻擊突然增加，對國家安全和個人隱私造成很大的威脅。
【理由】threat 是「威脅」，a threat to … 是「對……的威脅」。
【其他選項】collar 衣領；colony 殖民地；thread 線（和 threat 只差最後一個字母，很容易看錯）。
【單字】cyberattack：網路攻擊。significant：重大的。national security：國家安全。privacy：隱私。`},
    // 10
    {sec: "字彙測驗", q: "The invention of the silicon chip was a ____ in the history of the computer. It has greatly changed our lives for the better.",
     opts: ["landmark", "ministry", "sacrifice", "telegraph"], ans: "A",
     exp: `【題意】矽晶片的發明是電腦史上的里程碑，讓我們的生活變得更好。
【理由】landmark 除了「地標」，也有「里程碑」的意思，指歷史上重要的事件。
【其他選項】ministry（政府的）部；sacrifice 犧牲；telegraph 電報。
【單字】invention：發明。silicon chip：矽晶片。for the better：變得更好。`},
    // 11
    {sec: "字彙測驗", q: "The government must find a way to ____ the problems caused by increasing traffic jams in the city.",
     opts: ["recycle", "resemble", "resolve", "revenge"], ans: "C",
     exp: `【題意】城市塞車愈來愈嚴重，政府必須想辦法解決這些問題。
【理由】resolve 是「解決」，resolve the problems 就是「解決問題」。
【其他選項】recycle 回收；resemble 長得像；revenge 報復。
【單字】cause：造成。increasing：愈來愈多的。traffic jam：塞車。`},
    // 12
    {sec: "字彙測驗", q: "Jason prefers to ____ chop garlic so as to add a strong flavor to his Taiwanese beef noodle soup.",
     opts: ["abstractly", "coarsely", "enormously", "spiritually"], ans: "B",
     exp: `【題意】Jason 喜歡把蒜頭切成粗粒，讓台灣牛肉麵的味道更濃。
【理由】coarsely 是「粗粗地」，coarsely chop 就是「切成粗粒」。
【其他選項】abstractly 抽象地；enormously 極大地；spiritually 精神上。都不能形容怎麼切。
【單字】chop：切、剁。garlic：蒜頭。so as to：為了。flavor：味道。`},
    // 13
    {sec: "字彙測驗", q: "Despite his impressive achievements at work, Tony remained modest and never ____ about his success.",
     opts: ["boasted", "kneeled", "reformed", "wakened"], ans: "A",
     exp: `【題意】Tony 的工作成績很亮眼，但一直很謙虛，從來不吹噓自己的成功。
【理由】前面說 remained modest（保持謙虛），所以後面是 never boasted（從來不吹噓）。boast about 是「吹噓、炫耀」。
【其他選項】kneel 跪；reform 改革；waken 醒來、叫醒。
【單字】despite：儘管。impressive：令人佩服的。achievement：成就。modest：謙虛的。`},
    // 14
    {sec: "字彙測驗", q: "More and more young adults have been suffering from mental illnesses such as anxiety and ____ over the past few years.",
     opts: ["admiration", "depression", "evaluation", "profession"], ans: "B",
     exp: `【題意】過去幾年，愈來愈多年輕人有焦慮、憂鬱這類心理疾病。
【理由】such as 後面要舉心理疾病的例子。和 anxiety（焦慮）並列的是 depression（憂鬱）。
【其他選項】admiration 欽佩；evaluation 評估；profession 職業。都不是疾病。
【單字】suffer from：受……之苦。mental illness：心理疾病。anxiety：焦慮。`},
    // 15
    {sec: "字彙測驗", q: "The nationwide trade fair held each year has become a source of ____ for college students to explore new ideas.",
     opts: ["acquaintance", "graduation", "inspiration", "resistance"], ans: "C",
     exp: `【題意】每年舉辦的全國商展，已經成為大學生探索新點子的靈感來源。
【理由】inspiration 是「靈感」，a source of inspiration 是「靈感來源」。
【其他選項】acquaintance 認識的人；graduation 畢業；resistance 抵抗。
【單字】nationwide：全國的。trade fair：商展。source：來源。explore：探索。`},
    // 16
    {sec: "對話測驗", q: `Custom officer: Hello, madam. Could I please see your passport and arrival card?
Traveler: Sure. There you are. I’ve completed the card online.
Custom officer: ____ Are you here for business or vacation?
Traveler: I’m here to visit my customers.`,
     opts: ["How’s your vacation going?", "How’ve you studied English?", "What brings you here this time?", "What can you do with a business degree?"], ans: "C",
     exp: `【題意】海關人員看了護照和入境卡，說「＿＿你是來出差還是度假？」旅客說「我來拜訪客戶」。
【理由】What brings you here this time?（這次來的目的是什麼？）後面接著問出差還是度假，都是在問來的目的。
【其他選項】
・How’s your vacation going?（假期過得怎麼樣？）海關還不知道對方是不是來度假。
・How’ve you studied English?（你是怎麼學英文的？）和入境無關。
・What can you do with a business degree?（有商學學位可以做什麼？）和入境無關。
【單字】passport：護照。arrival card：入境卡。customer：客戶。degree：學位。`},
    // 17
    {sec: "對話測驗", q: `Jessica: I’ve been getting into baking recently, especially making cookies.
Steven: That’s great! ____
Jessica: I tried to stick to the methods my grandma taught me, but I think the cookies I made were a bit too sweet.
Steven: That’s a great way to honor your grandma’s tradition! For adjusting the sweetness, I suggest you use a scale to measure sugar levels.`,
     opts: ["Do you think the cakes you made are very sweet?", "Can you bring the cakes you made for me to try?", "Can your grandma teach me how to make cookies too?", "Do you need to follow a recipe exactly when making them?"], ans: "D",
     exp: `【題意】Jessica 最近迷上烘焙，特別是做餅乾。Steven 說「很棒！＿＿」Jessica 說「我盡量照奶奶教我的方法做，但餅乾有點太甜」。
【理由】Do you need to follow a recipe exactly when making them?（做的時候要完全照食譜嗎？）Jessica 回答自己照著奶奶的方法做，剛好對得上。
【其他選項】
・Do you think the cakes you made are very sweet?（你覺得你做的蛋糕很甜嗎？）她做的是餅乾，不是蛋糕。
・Can you bring the cakes you made for me to try?（可以帶你做的蛋糕給我吃嗎？）一樣說成了蛋糕。
・Can your grandma teach me how to make cookies too?（你奶奶也可以教我做餅乾嗎？）Jessica 這時還沒提到奶奶，也沒有回答可不可以教。
【單字】get into：開始迷上。recipe：食譜。stick to：照著、堅持。scale：秤。measure：測量。`},
    // 18
    {sec: "對話測驗", q: `Asher: Lately, I’ve been learning to play chess during my breaks.
David: I’ve always thought chess is complicated. How are you finding it?
Asher: It’s tough but rewarding. The more you play, the more you improve.
David: Maybe you could teach me sometime. ____`,
     opts: ["I’ve always wanted to learn.", "I think I’m second to none now.", "I’m not interested in chess at all.", "I’m already very familiar with chess."], ans: "A",
     exp: `【題意】Asher 最近在學西洋棋，說很難但很有收穫。David 說「也許你可以找時間教我。＿＿」
【理由】I’ve always wanted to learn.（我一直很想學。）請對方教自己，接這句最自然。
【其他選項】
・I think I’m second to none now.（我覺得我現在是最厲害的。）那就不用請人教了。
・I’m not interested in chess at all.（我對西洋棋完全沒興趣。）和請人教矛盾。
・I’m already very familiar with chess.（我已經很熟西洋棋了。）也不用請人教。
【單字】complicated：複雜的。tough：困難的。rewarding：有收穫的、值得的。second to none：比誰都好。`},
    // 19
    {sec: "對話測驗", q: `Olivia: I feel like I’m stressed out. Do you have any tips on preparing for exams?
Lucas: For me, I break the study material into smaller sections.
Olivia: ____
Lucas: Absolutely! It makes your material manageable and helps you stay focused.`,
     opts: ["How did you manage your study time?", "What can you do to manage your study time?", "Does it really help to manage my study material?", "Is it difficult to break down all my study material?"], ans: "C",
     exp: `【題意】Olivia 問準備考試的訣竅，Lucas 說他會把讀書內容拆成小部分。Olivia 問「＿＿」Lucas 說「當然！這樣比較好掌握，也比較能專心」。
【理由】Does it really help to manage my study material?（這樣真的能幫我整理讀書內容嗎？）可以用「是」或「不是」回答，Lucas 才會說 Absolutely!（當然！）
【其他選項】
・How did you manage your study time?（你怎麼安排讀書時間？）問的是方法，不能用「當然」回答。
・What can you do to manage your study time?（你可以怎麼安排讀書時間？）也不能用「當然」回答。
・Is it difficult to break down all my study material?（把讀書內容拆開很難嗎？）回答「當然」會變成「很難」，和後面說的好處矛盾。
【單字】stressed out：壓力很大。tip：訣竅。section：部分。manageable：好處理的。stay focused：保持專心。`},
    // 20
    {sec: "對話測驗", q: `Kitty: I’m really surprised there were not many people at this fantastic restaurant.
Jenny: I’m not particularly surprised because ____ I haven’t been there personally though.
Kitty: Well, I don’t care what the reviews say — I love their spicy dishes very much. How about we go there for dinner tomorrow after our tiring day at work? I’d love for you to try it!
Jenny: Sounds like a good idea. I guess the same foods taste pleasant to some people and horrible to others.`,
     opts: ["they know how to meet customer preferences.", "it has got some negative feedback on the Internet.", "they serve some budget and tasty meals every day.", "its location is a few-minute walk from the city center."], ans: "B",
     exp: `【題意】Kitty 很驚訝這家很棒的餐廳客人不多。Jenny 說「我不太意外，因為＿＿不過我自己沒去過」。Kitty 說「我不管評論怎麼說，我很喜歡他們的辣菜」。
【理由】it has got some negative feedback on the Internet.（它在網路上有一些負評。）有負評所以客人少，Kitty 也才會說「不管評論怎麼說」。
【其他選項】這三個都是優點，不能說明客人為什麼少：
・they know how to meet customer preferences.（他們知道怎麼滿足客人的喜好。）
・they serve some budget and tasty meals every day.（他們每天供應平價又好吃的餐點。）
・its location is a few-minute walk from the city center.（從市中心走幾分鐘就到。）
【單字】particularly：特別。personally：親自。feedback：意見回饋。preference：喜好。budget：平價的。`},
    // 21
    {sec: "對話測驗", q: `Dave: Look! So many people are doing exercises on the sports field. You can see activities like running, jogging, group dance, and workout training here.
Leo: Yeah, that’s why I’m here for jogging. You know, I’ve lost two kilograms in just one month.
Dave: That’s amazing! I don’t really need to lose weight, but I know exercise helps relieve stress. This is exactly what I need right now.
Leo: ____ We can be workout buddies and support each other for our different goals.`,
     opts: ["That’s really good to hear.", "That’s a whole other story.", "That’s a bit out of left field.", "That’s easier said than done."], ans: "A",
     exp: `【題意】Dave 說自己不用減重，但運動能減輕壓力，正是他現在需要的。Leo 說「＿＿我們可以當運動夥伴，互相支持不同的目標」。
【理由】That’s really good to hear.（聽你這麼說真好。）是正面的回應，接得上後面的「一起運動、互相支持」。
【其他選項】
・That’s a whole other story.（那完全是另一回事。）和後面邀對方一起運動接不起來。
・That’s a bit out of left field.（那有點突然、有點奇怪。）和後面的支持不合。
・That’s easier said than done.（說得比做得容易。）是懷疑對方做不到，和支持不合。
【單字】jogging：慢跑。relieve：減輕。workout：運動、健身。buddy：夥伴。`},
    // 22
    {sec: "對話測驗", q: `Peter: Have you heard about the Penghu Fireworks Festival this year?
Mary: Yes, I have. I can’t wait to watch the amazing fireworks lighting up the sky.
Peter: I heard they have some new designs for the show.
Mary: ____ It’ll be great to see how they blend local culture into the fireworks display.`,
     opts: ["That’s an amazing auto show.", "That sounds incredibly exciting.", "I don’t want to wait for this year’s fireworks display.", "I’ll wait until the fireworks display takes place next year."], ans: "B",
     exp: `【題意】Peter 說今年澎湖花火節的煙火有新設計。Mary 說「＿＿看他們怎麼把在地文化融入煙火，一定很棒」。
【理由】That sounds incredibly exciting.（聽起來超令人興奮。）和 Mary 前面說的「等不及要看」、後面說的「一定很棒」一致。
【其他選項】
・That’s an amazing auto show.（那真是很棒的車展。）兩個人在講煙火，不是車展。
・I don’t want to wait for this year’s fireworks display.（我不想等今年的煙火了。）聽起來像不想看，和她的期待不合。
・I’ll wait until the fireworks display takes place next year.（我要等到明年的煙火。）她期待的是今年的。
【單字】fireworks：煙火。design：設計。incredibly：非常。blend A into B：把 A 融入 B。`},
    // 23
    {sec: "對話測驗", q: `Cindy: Do you think men and women are treated equally at work?
John: ____ Women often get paid less for the same job.
Cindy: What can we do to close the gender pay gap in the workplace?
John: We should create a culture of respect and ensure that salary information is open and clear.`,
     opts: ["I don’t see it that way.", "This topic is on the way out.", "We won’t stand in your way.", "You have a way with people."], ans: "A",
     exp: `【題意】Cindy 問「你覺得職場上男女受到平等的對待嗎？」John 說「＿＿女性做一樣的工作，薪水常常比較少」。
【理由】I don’t see it that way.（我不這麼認為。）後面說女性的薪水比較少，就是不平等，所以是否定的回答。
【其他選項】這三個都有 way，但意思不合：
・This topic is on the way out.（這個話題快過時了。）
・We won’t stand in your way.（我們不會阻擋你。）
・You have a way with people.（你很會和人相處。）
【單字】equally：平等地。gender pay gap：性別薪資差距。ensure：確保。respect：尊重。`},
    // 24
    {sec: "對話測驗", q: `Mike: Do you think we can completely eliminate plastic waste?
Tom: ____ I believe we can become plastic-free, but finding effective alternatives to cope with plastic waste is challenging.
Mike: Perhaps we can begin with food and drink industries and encourage them to adopt eco-friendly cups.
Tom: That could be a positive step forward.`,
     opts: ["That’s such a huge topic.", "We’ve gotten so far off topic.", "Let’s shift the topic of conversation.", "That’s the topic we should stop discussion."], ans: "A",
     exp: `【題意】Mike 問「你覺得我們能完全消除塑膠垃圾嗎？」Tom 說「＿＿我相信可以做到無塑，但要找到有效的替代品很難」。
【理由】That’s such a huge topic.（這是一個很大的題目。）後面接著說「相信做得到，但不容易」，語氣最順。
【其他選項】
・We’ve gotten so far off topic.（我們離題太遠了。）兩個人才剛開始談塑膠垃圾，沒有離題。
・Let’s shift the topic of conversation.（我們換個話題吧。）Tom 後面還在談同一件事。
・That’s the topic we should stop discussion.（這個話題我們不要再談了。）也和後面繼續談矛盾。
【單字】completely：完全地。eliminate：消除。alternative：替代品。cope with：處理。eco-friendly：環保的。`},
    // 25
    {sec: "對話測驗", q: `Angel: Good afternoon, Fashion Outfit. This is Angel speaking. How may I help you?
Sophie: Yeah, I bought a blue dress suit at your store a week ago. But I found its color faded so quickly after the first wash. I did follow the washing instructions.
Angel: I’m very sorry to hear that. However, our refund or exchange policy doesn’t include clothes that have been washed or worn.
Sophie: I see. ____ Could you please offer a discount for my next purchase?`,
     opts: ["I won’t visit your store again.", "I won’t be able to return it then.", "The outfits don’t suit my dress code.", "Your clothes don’t have washing labels."], ans: "B",
     exp: `【題意】Sophie 一週前買的藍色套裝，洗一次就褪色了。店員說洗過或穿過的衣服不能退換。Sophie 說「我知道了。＿＿那下次買東西可以給我折扣嗎？」
【理由】I won’t be able to return it then.（那我就不能退貨了。）她先接受不能退，再問有沒有折扣。
【其他選項】
・I won’t visit your store again.（我不會再來你們店了。）不再來，就不用問下次的折扣。
・The outfits don’t suit my dress code.（這些衣服不符合我的服裝規定。）她的問題是褪色，不是款式。
・Your clothes don’t have washing labels.（你們的衣服沒有洗標。）她說自己照著洗滌說明洗，可見有說明。
【單字】fade：褪色。instruction：說明。refund：退款。exchange：換貨。purchase：購買。`},
    // 26
    {sec: "綜合測驗", g: "26-29", q: "空格 ①",
     opts: ["taking a short nap", "having a good bath", "relaxing on the couch", "going for a short walk"], ans: "D",
     exp: `【題意】研究人員發現，飯後去散個步這種簡單的習慣，真的能帶來健康的好處。
【理由】下一句舉例說 walking after meals can improve digestion（飯後走路能幫助消化），所以這裡講的是散步。
【其他選項】taking a short nap 小睡一下、relaxing on the couch 在沙發上休息：都是前一句說的懶洋洋的做法，But 後面要講不一樣的事。having a good bath 好好洗個澡：文章沒有提到。
【單字】laziness：懶惰。benefit：好處。improve：改善。digestion：消化。`},
    // 27
    {sec: "綜合測驗", g: "26-29", q: "空格 ②",
     opts: ["calls off", "leaves out", "speeds up", "turns down"], ans: "C",
     exp: `【題意】散步讓胃運作得更好，可以加快消化，食物也更快通過消化系統。
【理由】後面說食物移動得 faster（更快），所以選 speeds up（加快）。
【其他選項】calls off 取消；leaves out 省略、漏掉；turns down 拒絕、調小。
【單字】stomach：胃。digestive system：消化系統。`},
    // 28
    {sec: "綜合測驗", g: "26-29", q: "空格 ③",
     opts: ["At first", "In addition", "Consequently", "Nevertheless"], ans: "B",
     exp: `【題意】此外，研究也發現，飯後短短散步可以幫助血糖保持穩定。
【理由】前面講對消化的好處，這句再加一個對血糖的好處，句子裡也有 also（也），所以用 In addition（此外）。
【其他選項】At first 一開始；Consequently 因此；Nevertheless 然而。
【單字】reveal：顯示。maintain：維持。blood sugar level：血糖值。stable：穩定的。`},
    // 29
    {sec: "綜合測驗", g: "26-29", q: "空格 ④",
     opts: ["compared with", "resulted from", "produced by", "suited for"], ans: "A",
     exp: `【題意】和一直坐著的人相比，飯後散步的人血糖比較平穩。
【理由】前面是走路的人，後面是坐著的人，兩種人在比較，用 compared with（和……相比）。
【其他選項】resulted from 起因於；produced by 由……製造；suited for 適合。
【單字】steady：平穩的。dramatically：大幅地。`},
    // 30
    {sec: "綜合測驗", g: "30-33", q: "空格 ①",
     opts: ["inspiring for", "to inspire", "inspired by", "who inspired"], ans: "C",
     exp: `【題意】drone 這個詞，靈感來自早期的遙控靶機 DH.82B「女王蜂」的名字。
【理由】這個詞是「受到」名字的啟發，用過去分詞 inspired by（受……啟發）。
【其他選項】inspiring for、to inspire、who inspired 都是主動的意思，會變成這個詞去啟發名字；而且 who 只能指人。
【文法】逗號 ＋ 過去分詞，補充說明前面的事，等於 which was inspired by …。
【單字】term：用詞。radio-controlled：無線電遙控的。target：靶、目標。aircraft：飛機。drone 原本的意思是雄蜂。`},
    // 31
    {sec: "綜合測驗", g: "30-33", q: "空格 ②",
     opts: ["use two forms of energy", "are poorly equipped", "carry on-board crew", "have many functions"], ans: "D",
     exp: `【題意】無人機現在有很多用途，從監測氣候變遷，到搜救、拍照、拍影片、送貨都可以。
【理由】後面用 ranging from A to B 列出一長串用途，所以選 have many functions（有很多功能）。
【其他選項】use two forms of energy 使用兩種能源；are poorly equipped 裝備很差；carry on-board crew 載著機組人員（無人機上沒有人）。
【單字】range from A to B：範圍從 A 到 B。monitor：監測。carry out：執行。search and rescue：搜救。`},
    // 32
    {sec: "綜合測驗", g: "30-33", q: "空格 ③",
     opts: ["Before", "Since", "During", "Upon"], ans: "B",
     exp: `【題意】自從九一一恐怖攻擊以來，美國大量增加使用無人機。
【理由】動詞是現在完成式 has significantly increased，表示從過去一直到現在，要搭配 Since（自從）。
【其他選項】Before 在……之前；During 在……期間；Upon 一……就。放在這裡，和現在完成式搭配不起來。
【文法】Since ＋ 過去的事件，後面的主要句子用現在完成式 have / has ＋ 過去分詞。
【單字】terrorist attack：恐怖攻擊。significantly：大幅地。`},
    // 33
    {sec: "綜合測驗", g: "30-33", q: "空格 ④",
     opts: ["free and equal", "safe and sound", "grateful and humbled", "armed and dangerous"], ans: "D",
     exp: `【題意】不過，無人機也被當成武器，用來殺死被認為有武器、很危險的人。
【理由】前面說無人機是 weapons for killing people（殺人的武器），被當成目標的人應該是 armed and dangerous（有武器又危險的）。
【其他選項】free and equal 自由平等的；safe and sound 平安無事的；grateful and humbled 感激又謙卑的。
【單字】troop：軍隊。weapon：武器。conflict：衝突。innocent：無辜的。`},
    // 34
    {sec: "綜合測驗", g: "34-37", q: "空格 ①",
     opts: ["thoughtfully written novels", "brightly shining diamond rings", "beautifully restored buildings", "swiftly flowing mountain streams"], ans: "C",
     exp: `【題意】街上到處都是古老的廟宇和修復得很漂亮的建築。
【理由】空格和 ancient temples（古老的廟宇）並列，也要是老街上看得到的東西，所以選 beautifully restored buildings（修復得很漂亮的建築）。
【其他選項】thoughtfully written novels 寫得很用心的小說；brightly shining diamond rings 閃亮的鑽戒；swiftly flowing mountain streams 流得很快的山溪。都不是老街上的景物。
【單字】settlement：聚落。historic：有歷史的。be filled with：充滿。restore：修復。`},
    // 35
    {sec: "綜合測驗", g: "34-37", q: "空格 ②",
     opts: ["preserve", "preserves", "preserving", "preserved"], ans: "D",
     exp: `【題意】遊客可以從台糖火車站開始，這個車站保存得很好。
【理由】車站是「被」保存的，用 be ＋ 過去分詞：is well preserved（保存得很好）。
【其他選項】preserve 和 preserves 不能直接接在 is 後面；preserving 是主動，意思會變成車站去保存別的東西。
【文法】be well ＋ 過去分詞：「……得很好」，例如 be well written（寫得很好）。
【單字】preserve：保存。`},
    // 36
    {sec: "綜合測驗", g: "34-37", q: "空格 ③",
     opts: ["good space to cook", "nice spot to relax", "great sports arena", "major business location"], ans: "B",
     exp: `【題意】這座廟有漂亮的建築和安靜的花園，是放鬆的好地方。
【理由】前面說有 a peaceful garden（安靜的花園），所以是 nice spot to relax（放鬆的好地方）。
【其他選項】good space to cook 煮飯的好地方；great sports arena 很棒的運動場；major business location 重要的商業地點。都和安靜的廟不合。
【單字】feature：有……的特色。architecture：建築。peaceful：安靜的。spot：地點。`},
    // 37
    {sec: "綜合測驗", g: "34-37", q: "空格 ④",
     opts: ["pray", "slip", "endure", "develop"], ans: "A",
     exp: `【題意】行程最後到熱鬧的鹿港媽祖廟，大家聚在那裡祈禱、慶祝。
【理由】大家到廟裡是要 pray（祈禱、拜拜）。
【其他選項】slip 滑倒；endure 忍受；develop 發展。
【單字】gather：聚集。celebrate：慶祝。`},
    // 38
    {sec: "閱讀測驗", g: "38-40", q: "Which of the countries has more than half of its high school students who agree that their teachers expect too much from them?",
     opts: ["Canada.", "Wales.", "Germany.", "Israel."], ans: "D",
     exp: `【題意】哪一個國家有超過一半的高中生，同意老師對自己的期望太高？
【理由】以色列的女生大約 57%，男生大約 60%，都超過 50%。
【其他選項】威爾斯大約 38%；德國的女生大約 28%、男生大約 31%；加拿大的女生大約 16%、男生大約 25%。都不到一半。
【單字】stress：壓力。perception：看法。expect：期望。`},
    // 39
    {sec: "閱讀測驗", g: "38-40", q: "Which of the statements is true about high school students’ perceptions of their teachers’ expectations?",
     opts: ["Less than one-fifth of female students in the USA agree with their teachers’ high expectations.", "An equal percentage of male and female students in Wales agree with the target statement.", "In comparison with male students, a higher percentage of female students agree with the target statement.", "The difference in the perceptions of teachers’ expectations between Canadian male and female students is the smallest."], ans: "B",
     exp: `【題意】關於高中生怎麼看老師的期望，哪一句是對的？
【理由】威爾斯的兩條長條一樣高，男生和女生都是大約 38%。
【其他選項】
・美國女生同意的不到五分之一：美國女生大約 33%，超過五分之一（20%）。
・女生同意的比例比男生高：以色列、美國、德國、加拿大都是男生比較高，威爾斯一樣高。
・加拿大男女生的差距最小：加拿大差大約 9 個百分點，是差距最大的；最小的是威爾斯。
【單字】equal：相等的。percentage：百分比。statement：說法、陳述。in comparison with：和……相比。`},
    // 40
    {sec: "閱讀測驗", g: "38-40", q: "Which of the following statements can be inferred from the chart?",
     opts: ["High school students in Germany experience a lot of stress solely because of their teachers’ expectations.", "American male and female students differ greatly in their views on teachers’ expectations and stress levels.", "Overall, male high school students experience less stress from their teachers’ expectations than female students.", "High school students in Canada have the lowest teachers’ expectations and stress levels compared with those in other countries."], ans: "D",
     exp: `【題意】從圖表可以推論出哪一句？
【理由】加拿大的男生和女生，同意的比例都是五個國家裡最低的，所以可以推論加拿大學生感受到的老師期望和壓力最低。
【其他選項】
・德國學生的壓力「只」來自老師的期望：solely 是「只、僅僅」，圖表沒有調查別的壓力來源。
・美國男女生的看法差很多：大約 36% 和 33%，只差 3 個百分點左右。
・整體來說，男生因為老師的期望感受到的壓力比女生少：大部分國家是男生比較高，剛好相反。
【單字】infer：推論。solely：只、僅僅。differ in：在……方面不同。overall：整體來說。`},
    // 41
    {sec: "閱讀測驗", g: "41-43", q: "Which of the following is the most likely title for the chart?",
     opts: ["AI’s Impact on Productivity and Wages Relationship", "AI’s Impact on Automation and Information Technology", "Employment Shares by AI Exposure and Complementarity", "Employment Locations for High- and Low-Exposure to AI"], ans: "C",
     exp: `【題意】哪一個最可能是這張圖表的標題？
【理由】圖表把工作依照和 AI 的關連性、互補性分成三種，畫出各占多少，所以標題是「依 AI 關連性和互補性區分的就業比例」。
【其他選項】
・AI 對生產力和薪資關係的影響：圖表沒有薪資的資料。
・AI 對自動化和資訊科技的影響：圖表沒有這兩項。
・AI 關連性高和低的工作地點：圖表比的是比例，不是工作在哪裡。
【單字】employment：就業。share：占比、比例。wage：薪資。impact：影響。`},
    // 42
    {sec: "閱讀測驗", g: "41-43", q: "According to the chart, which of the following statements is true?",
     opts: ["AI exposure in low-income countries is expected to be 40 percent.", "About 80 percent of employment is not exposed to AI in emerging markets.", "The percentages of AI exposure and complementarity are equal worldwide.", "In advanced economies, nearly 60 percent of jobs are highly exposed to AI."], ans: "D",
     exp: `【題意】根據圖表，哪一句是對的？
【理由】在先進經濟體，關連性高的工作（灰色加白色）大約 58%，接近 60%。
【其他選項】
・低收入國家的 AI 關連性大約是 40%：灰色加白色只有大約 24%。
・新興市場大約 80% 的工作和 AI 沒有關連：黑色大約 64%，而且意思是關連性「低」，不是「沒有」。
・全世界的關連性和互補性比例一樣：關連性高的工作大約 38%，其中互補性也高的只有大約 16%。
【單字】advanced economies：先進經濟體。emerging markets：新興市場。be exposed to：接觸到。`},
    // 43
    {sec: "閱讀測驗", g: "41-43", q: "Which of the following statements can be inferred from the chart?",
     opts: ["Advanced economies can benefit from AI for work productivity.", "Low-income countries tend to be better equipped for AI adoption.", "Emerging markets and low-income countries face zero risk from AI.", "The potential impact of AI on the global labor market has been very fast."], ans: "A",
     exp: `【題意】從圖表可以推論出哪一句？
【理由】先進經濟體的灰色最多，大約 26%。灰色是互補性高，表示 AI 能讓工作做得更好，所以可以推論先進經濟體能靠 AI 提高工作的生產力。
【其他選項】
・低收入國家比較準備好採用 AI：低收入國家關連性高的工作最少，看不出準備得比較好。
・新興市場和低收入國家完全沒有 AI 的風險：這些國家也有「關連性高、互補性低」的工作，分別大約 20% 和 16%。
・AI 對全球勞動市場的影響非常快：圖表沒有時間的資料，看不出快慢。
【單字】benefit from：從……得到好處。productivity：生產力。be equipped for：為……做好準備。adoption：採用。`},
    // 44
    {sec: "閱讀測驗", g: "44-46", q: "Which of the following is the best title for this passage?",
     opts: ["The Treatment for a Stroke", "The Nutrients in Fruit Juices", "Drinks for Your Blood Vessels", "Drinking Tea for Your Heart Health"], ans: "C",
     exp: `【題意】哪一個是這篇文章最好的標題？
【理由】整篇在講汽水、果汁、水、咖啡、茶怎麼影響血管和中風風險，所以選 Drinks for Your Blood Vessels（為你的血管選飲料）。
【其他選項】
・The Treatment for a Stroke（中風的治療）：文章講的是風險，不是怎麼治療。
・The Nutrients in Fruit Juices（果汁裡的營養）：只是第二段的一小部分。
・Drinking Tea for Your Heart Health（喝茶顧心臟）：茶只是其中一種飲料，文章講的也是血管和中風。
【單字】blood vessel：血管。stroke：中風。treatment：治療。nutrient：營養素。`},
    // 45
    {sec: "閱讀測驗", g: "44-46", q: "According to the passage, which of the following drinks is considered most useful for health?",
     opts: ["Water and tea.", "Fruit juice and water.", "Coffee and soft drink.", "Soft drink and fruit juice."], ans: "A",
     exp: `【題意】根據文章，哪些飲料對健康最有幫助？
【理由】每天喝七杯以上的水，中風風險比較低；每天喝超過四杯茶，風險平均低 19%。所以是水和茶。
【其他選項】
・果汁和水：每天喝一杯加工果汁，中風風險高 37%。
・咖啡和汽水：每天喝一杯汽水，風險高 22%；每天喝超過四杯咖啡，風險高 37%。
・汽水和果汁：兩種都和較高的中風風險有關。
【單字】be associated with：和……有關。increase：增加。reduce：減少。sugary：含糖的。`},
    // 46
    {sec: "閱讀測驗", g: "44-46", q: "According to the passage, which of the following statements is [uu]NOT[/uu] true?",
     opts: ["Drinking black and green tea daily is especially helpful in reducing stroke risk.", "Drinking more than four cups of coffee daily has positive effects on blood vessels.", "Drinking one processed fruit juice daily has a higher stroke risk than one soft drink.", "Drinking more than seven glasses of water daily can be effective for stroke prevention."], ans: "B",
     exp: `【題意】根據文章，哪一句「不」正確？
【理由】第三段說每天喝超過四杯咖啡，中風風險高 37%，所以對血管沒有好的影響。
【其他選項】這三句都符合文章：
・Drinking black and green tea daily is especially helpful in reducing stroke risk：紅茶和綠茶特別有幫助，風險分別低 29% 和 27%。
・Drinking one processed fruit juice daily has a higher stroke risk than one soft drink：加工果汁高 37%，汽水高 22%。
・Drinking more than seven glasses of water daily can be effective for stroke prevention：每天喝七杯以上的水，風險比較低。
【單字】processed：加工的。moderate：適量的。sweetener：甜味劑。preservative：防腐劑。respectively：分別地。`},
    // 47
    {sec: "閱讀測驗", g: "47-50", q: "Which of the changes did Taiwan’s MOA make about wild animals in July 2024?",
     opts: ["It allowed more zoos to keep wild animals.", "It began allowing visitors to feed wild animals.", "It encouraged wild animal interactions with people.", "It banned live performances involving wild animals."], ans: "D",
     exp: `【題意】2024 年 7 月，台灣農業部對野生動物做了什麼改變？
【理由】第一段說農業部宣布禁止用野生動物做娛樂，要停止海豚、老虎等動物的現場表演，所以選「禁止野生動物的現場表演」。
【其他選項】
・讓更多動物園養野生動物：文章沒有提到。
・開始讓遊客餵野生動物：讓遊客餵食是 2022 年六福村的事，也是訂新規定的起因。
・鼓勵野生動物和人互動：相反，新規定禁止近距離互動。
【單字】regulation：規定。ban：禁止。performance：表演。entertainment：娛樂。`},
    // 48
    {sec: "閱讀測驗", g: "47-50", q: "What might happen to zoos or aquariums in Taiwan that do not follow the new regulations?",
     opts: ["They might lose their permits.", "They might close down forever.", "They might reduce ticket prices.", "They might release all their animals."], ans: "A",
     exp: `【題意】台灣的動物園或水族館如果不遵守新規定，可能會怎麼樣？
【理由】最後一句說不遵守的場所 risk losing their permits（可能失去許可證）。
【其他選項】永遠關閉、降低票價、把動物全部放走，文章都沒有提到。
【單字】facility：場所、設施。permit：許可證。risk ＋ 動詞ing：有……的風險。`},
    // 49
    {sec: "閱讀測驗", g: "47-50", q: "Which of the following countries will continue to hold dolphin performances until at least 2025?",
     opts: ["Canada.", "Taiwan.", "Switzerland.", "United Kingdom."], ans: "B",
     exp: `【題意】下列哪個國家，至少到 2025 年還會有海豚表演？
【理由】第二段說花蓮遠雄海洋公園和新北野柳海洋世界還有海豚秀，許可證到 2026 年才到期，所以是台灣。
【其他選項】
・加拿大：法律嚴格禁止海豚和鯨魚表演。
・瑞士：是已經禁止圈養動物表演的國家之一。
・英國：養海豚和鯨魚的地方，到 1993 年已經全部關閉。
【單字】host：舉辦。expire：到期。captive：被圈養的。strictly：嚴格地。`},
    // 50
    {sec: "閱讀測驗", g: "47-50", q: "Which of the following is [uu]NOT[/uu] a condition for keeping wild animal shows under the new laws?",
     opts: ["Offering educational insights.", "Displaying animals’ natural behaviors.", "Promoting interactions between animals.", "Fostering an emotional bond with people."], ans: "C",
     exp: `【題意】在新規定下，哪一個「不是」繼續辦野生動物表演的條件？
【理由】文章列的三個條件是：表現動物的自然行為、有教育意義、讓觀眾產生情感連結。沒有「促進動物之間的互動」。
【其他選項】這三個都是條件：
・Offering educational insights：有教育意義。
・Displaying animals’ natural behaviors：表現動物的自然行為。
・Fostering an emotional bond with people：和人建立情感連結。
【單字】condition：條件。criteria：標準（複數）。insight：見解。foster：促進。bond：連結。`}
  ]
});
