// 二技統測共同科目 英文 112 學年度，50 題。題目和答案出自技專校院入學測驗中心 https://web1.tcte.edu.tw/EXAM/112_2y/
// 詳解（exp）、文章標題（title）和翻譯（tr）由 Claude 撰寫。文字標記見 app.js 的 rich()
// key 是官方標準答案，tools/check-bank.ps1 會拿來核對每題的 ans；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "tongce", group: "tongce-e", groupName: "統測英文",
  id: "tongce-e-112", name: "112 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: "BCDABCBADBABAACBCCADDBCDABDBACBDCACDBADCACDCBDAADB",
  passages: {
    "26-30": {title: "喀拉哈里沙漠", text: "The Kalahari Desert spans three African countries; it goes across Botswana, Namibia, and South Africa. It can get very hot in the summer, the hottest season there. The desert is in the southern hemisphere, and therefore, its seasons are __①__ from those in the northern hemisphere. There, summer lasts from November to March; winter lasts from May to August. In the summer, temperatures can __②__ over 100 degrees during the day. At night, they go down to around 68 or 70 degrees. In the winter, temperatures during the day are about 77 degrees, __③__ the nights can get very, very cold. Temperatures can drop to 14 degrees! Although the Kalahari is a desert, it __④__ rain. The rain is usually not steady. Instead, it comes in thunderstorms. When it rains, dry water holes fill up, and __⑤__ lakes. The rainy season is between November and April, and the rainiest month is usually April.",
      tr: "喀拉哈里沙漠跨過非洲的三個國家：波札那、納米比亞和南非。因為在南半球，季節和北半球不一樣：夏天是 11 月到 3 月，冬天是 5 月到 8 月。夏天白天可能超過 100 度（這裡是華氏，大約攝氏 38 度），晚上會降到 68 到 70 度左右。冬天白天大約 77 度，但是晚上非常冷，會降到 14 度（大約攝氏零下 10 度）。雖然是沙漠，還是會下雨，不過常常是雷雨。下雨時，乾掉的水坑會裝滿水，湖也一樣。雨季是 11 月到 4 月，下最多雨的通常是 4 月。"},
    "31-35": {title: "哭有什麼好處？", text: "Watching a touching movie, going through a stressful event, and even receiving good news may all lead to the similar reaction—bursting into tears. Crying is a part of everyone’s life. Some people cry more __①__ than others. Nevertheless, it remains unclear about the reasons __②__ crying happens. Humans are the only species to weep from emotions, and scientists still do not know how the physical act of crying is connected to our feelings. However, the study of crying does show some positive effects. One of the __③__ benefits of crying is that it relieves physical tension and stress. Crying also releases endorphins, the body’s natural feel-good chemicals, that contribute to a better mood. Together __④__ the release of stress, crying can help regulate and even lower the temperature of our brains. When we cry, we take in many quick __⑤__ of cool air. As a result, our body may cool down and thus our mood may improve.",
      tr: "看感人的電影、遇到壓力大的事，甚至聽到好消息，都可能讓人哭。有些人比較容易哭，但是還不清楚人為什麼會哭。人類是唯一會因為情緒哭的動物。研究發現哭有一些好處：可以減輕身體的緊張和壓力；會釋放腦內啡，這是身體天然的快樂物質，讓心情變好；還能幫助調節、降低大腦的溫度。哭的時候會快速吸進很多冷空氣，身體因此降溫，心情也可能變好。"},
    "36-40": {title: "表情符號的用處", text: "In this digital era, emojis are part of our daily communication. These small icons—smiley faces, winking eyes, hearts of all shapes—are used in text messages, emails, and social media. They are __①__ these days because they can increase the accuracy of our brief messages and decrease the misunderstanding in communication. __②__, a picture is worth a thousand words. Because emojis often represent an easily identified thought or feeling, they are mostly __③__ in context. They help us add tone and clarity to our communication. Emojis are visual aids and can be used in many ways, __④__ softening the mood of serious conversations, expressing ourselves in a more comfortable way, and communicating when words fail us. However, emojis are not labeled, so their meaning is __⑤__ to those who use them. Some emojis may have different meanings across cultures. Therefore, when using emojis, we should use them with caution.",
      tr: "在數位時代，表情符號是每天溝通的一部分，出現在簡訊、電子郵件和社群媒體上。它們能讓簡短的訊息更準確，減少誤會。俗話說，一張圖勝過一千個字。因為表情符號通常代表很容易辨認的想法或感覺，所以大多能從上下文看懂。它們也能幫我們緩和嚴肅的談話、更自在地表達自己，或者在說不出話時溝通。不過，表情符號沒有標示意思，意思是由使用的人決定的。有些符號在不同文化裡有不同的意思，所以使用時要小心。"},
    "41-45": {title: "顏色怎麼影響心情？", text: `The environment can influence our emotions. The experiences we gain through our five senses (sight, sound, taste, touch, and smell), such as the weather, food, and music, can directly impact our happiness. This is especially true of the colors around us. Research has shown that “warm colors” are rated as more exciting, while “cool colors” leave people feeling more relaxed. Experts have identified warm and cool colors that can improve our mood.
Warm colors make us think of warm things, such as sunlight and heat. Orange, for example, is one of the most social of all colors. It reflects youth and energy and is a great choice for a room with lots of action, activity, and high energy. In addition, studies have confirmed exposure to natural light to be one of the most effective ways to increase our happiness. The color yellow makes people associate with the sun and feel cozy in many countries. For this reason, it can be the best paint color for rooms.
In contrast, cool colors give us feelings of calmness, relaxation, and freshness. Of the cool colors, green is a dominant color in nature. Spending time outdoors has been found to help with mental health problems such as anxiety and depression. So, why not try painting our rooms green that make us feel like living in the great outdoors? Likewise, painting our rooms with dark blue or light blue can also be a good choice. [b]Shades[/b] of blue color are not just calming; they have been linked with productivity, honesty, and authority. If these are the things that bring us joy, we should consider using dark blue for our rooms. In short, using the right colors can make us happy, relieve our stress, and help us wander off into a good night’s sleep.`,
      tr: "環境會影響心情，我們身邊的顏色也是。研究發現暖色讓人興奮，冷色讓人放鬆。暖色讓人想到陽光和熱，例如橘色代表年輕和活力，很適合活動多的房間；黃色在很多國家會讓人想到太陽，覺得舒服，很適合用來漆房間。冷色讓人平靜、放鬆、清新，例如綠色是大自然的主要顏色，待在戶外對焦慮和憂鬱有幫助，所以可以把房間漆成綠色；深淺不同的藍色讓人平靜，也讓人想到效率、誠實和權威。總之，用對顏色可以讓我們快樂、減輕壓力，也睡得更好。"},
    "46-50": {title: "什麼是認知失調？", text: `Do your actions sometimes go against your beliefs? Here are some examples that you may even notice on your own. You fully understand smoking is harmful to your health, but you do it anyway. You want to lose weight, but don’t exercise regularly or eat a nutritious diet. You believe that if you want a good career, you have to do well in school, but you just cannot give up video games. The difference between what you are doing and what you believe you should be doing can cause a feeling of mental discomfort known as “cognitive dissonance.” This term was created by a psychologist called Leon Festinger in 1954. People with cognitive dissonance may experience various kinds of feelings: anxiety, embarrassment, regret, sadness, shame, or stress. These negative feelings can also influence how they view themselves, and therefore lower their self-confidence and self-worth.
To reduce cognitive dissonance, some doctors and psychologists offer three pieces of advice: change your behavior, change your thoughts, and [b]justify[/b] your behavior and thoughts. Some people can take the advice and put it into practice. One example is that a person who often drinks alcohol and then drives may choose to stop drinking or hire a taxi after having a few drinks. However, some people who experience cognitive dissonance do not want to change their actions. They find reasons to explain their actions and justify the conflict between their actions and beliefs. For example, after tasting the sweet desserts, you might tell yourself, “It’s probably a low-fat doughnut. Not a big deal. I’ll start dieting right after this.” Although it is quite impossible to achieve a full agreement between our actions and beliefs, we can change something in order to bring back balance.`,
      tr: "你做的事有時候會和你相信的事不一樣嗎？例如知道抽菸不好還是抽；想減肥卻不運動、不好好吃；想有好工作，要把書念好，卻放不下電玩。做的事和相信的事不一樣，心裡會不舒服，這就是「認知失調」，是心理學家費斯汀格在 1954 年提出的。有認知失調的人可能會焦慮、尷尬、後悔、難過、羞愧或有壓力，也會降低自信。要減輕認知失調，專家建議三個方法：改變行為、改變想法，或為行為和想法找理由。有些人會改變行為，例如喝酒後開車的人改成不喝，或坐計程車。有些人不想改變，就找理由，例如吃了甜甜圈，就告訴自己這是低脂的，吃完再開始減肥。行為和想法很難完全一致，但是可以做一些改變，找回平衡。"}
  },
  questions: [
    // 1
    {sec: "字彙測驗", q: "The teacher can help students talk through their problems, but they still need to come up with their own ____.",
     opts: ["populations", "solutions", "traditions", "vacations"], ans: "B",
     exp: `【題意】老師可以陪學生把問題說清楚，但學生還是要自己想出解決方法。
【理由】come up with a solution 是「想出解決方法」，前面的 problems（問題）是線索。
【其他選項】population 人口；tradition 傳統；vacation 假期。
【單字】come up with：想出。talk through：把……談清楚。`},
    // 2
    {sec: "字彙測驗", q: "As a modern designer, Kelly ____ fresh forms of expression to commonly accepted ideas.",
     opts: ["avoids", "escapes", "prefers", "rejects"], ans: "C",
     exp: `【題意】Kelly 是現代設計師，比起大家普遍接受的想法，她更喜歡新鮮的表達方式。
【理由】prefer A to B 是「喜歡 A 勝過 B」，句子後面有 to，剛好搭配。
【其他選項】avoid 避免；escape 逃離；reject 拒絕。這三個字不和 to 這樣搭配，而且現代設計師不會排斥新的東西。
【單字】fresh：新鮮的、新的。expression：表達。commonly：普遍地。`},
    // 3
    {sec: "字彙測驗", q: "Born with a beautiful voice, this girl has got a natural ____ in singing since she was little.",
     opts: ["essay", "meter", "onion", "talent"], ans: "D",
     exp: `【題意】這個女孩天生聲音好聽，從小就有唱歌的天分。
【理由】a natural talent in singing 是「天生的唱歌才能」，和前面天生好聲音的意思相同。
【其他選項】essay 文章；meter 公尺；onion 洋蔥。
【單字】be born with：天生就有。talent：天分、才能。`},
    // 4
    {sec: "字彙測驗", q: "Lisa has made months of preparation for the marathon, so she is ____ of her performance in the race.",
     opts: ["confident", "immediate", "medical", "obvious"], ans: "A",
     exp: `【題意】Lisa 為了馬拉松準備了好幾個月，所以對自己在比賽的表現有信心。
【理由】be confident of 是「對……有信心」，準備了很久，所以有信心。
【其他選項】immediate 立刻的；medical 醫療的；obvious 明顯的。都不能形容人的心情。
【單字】preparation：準備。performance：表現。race：賽跑、比賽。`},
    // 5
    {sec: "字彙測驗", q: "Sam told us over the phone to take the ____ on the right when we reached a fork in the road.",
     opts: ["lamb", "path", "rent", "score"], ans: "B",
     exp: `【題意】Sam 在電話裡告訴我們，走到岔路時，要走右邊那條路。
【理由】take the path 是「走那條路」，後面的 a fork in the road（岔路）是線索。
【其他選項】lamb 小羊；rent 租金；score 分數。
【單字】path：小路。fork：叉子，這裡是岔路。reach：到達。`},
    // 6
    {sec: "字彙測驗", q: "At night markets in Taiwan, many ____ sell items ranging from snacks to daily necessities.",
     opts: ["headlines", "kingdoms", "merchants", "semesters"], ans: "C",
     exp: `【題意】在台灣的夜市，很多商人賣各種東西，從零食到日用品都有。
【理由】會在夜市賣東西的人是 merchants（商人）。
【其他選項】headline 標題；kingdom 王國；semester 學期。都不是人，不能賣東西。
【單字】range from A to B：從 A 到 B 都有。daily necessities：日用品。`},
    // 7
    {sec: "字彙測驗", q: "My landlord came to fix the air conditioner because its pipe was broken and water started to ____ down the wall.",
     opts: ["bend", "drip", "melt", "settle"], ans: "B",
     exp: `【題意】房東來修冷氣，因為管子破了，水開始沿著牆壁滴下來。
【理由】drip 是「滴下」，水管破了，水會往下滴。
【其他選項】bend 彎曲；melt 融化（冰才會融化，水不會）；settle 安頓、解決。
【單字】landlord：房東。pipe：管子。air conditioner：冷氣機。`},
    // 8
    {sec: "字彙測驗", q: "To manage large orders, the boss had to decide whether to hire new employees or ask the ____ ones to work overtime.",
     opts: ["current", "drowsy", "hollow", "jealous"], ans: "A",
     exp: `【題意】要處理大量的訂單，老闆必須決定要請新員工，還是請現有的員工加班。
【理由】current 是「現在的、現有的」，和前面的 new（新的）相對。
【其他選項】drowsy 想睡的；hollow 空心的；jealous 嫉妒的。
【單字】manage：處理。hire：雇用。employee：員工。work overtime：加班。`},
    // 9
    {sec: "字彙測驗", q: "The office clerks are told to ____ the documents in the proper drawers so that they can find them easily and quickly.",
     opts: ["bury", "crash", "drain", "file"], ans: "D",
     exp: `【題意】公司要求職員把文件放進正確的抽屜歸檔，這樣可以又快又容易找到。
【理由】file 在這裡是動詞，意思是「歸檔」，file the documents 就是把文件放到固定的地方。
【其他選項】bury 埋；crash 撞毀；drain 排水。
【單字】clerk：職員。document：文件。proper：正確的、適當的。drawer：抽屜。`},
    // 10
    {sec: "字彙測驗", q: "In a ____ country, all citizens have a right to participate in making decisions that affect their personal interests.",
     opts: ["crispy", "democratic", "previous", "shallow"], ans: "B",
     exp: `【題意】在民主國家，影響個人利益的決定，所有公民都有權利參與。
【理由】公民有權利參與決定，是 democratic（民主的）國家的特色。
【其他選項】crispy 酥脆的；previous 以前的；shallow 淺的。
【單字】citizen：公民。right：權利。participate in：參與。affect：影響。`},
    // 11
    {sec: "字彙測驗", q: "People recycle paper, plastic, and glass by classifying these items into three ____ containers of different colors.",
     opts: ["assigned", "emotional", "leisurely", "nutritious"], ans: "A",
     exp: `【題意】大家做回收時，把紙、塑膠和玻璃分成三類，放進三個不同顏色的指定容器。
【理由】assigned 是「指定的」，assigned containers 就是指定要用的容器。
【其他選項】emotional 情緒的；leisurely 悠閒的；nutritious 有營養的。都不能形容容器。
【單字】recycle：回收。classify：分類。container：容器。`},
    // 12
    {sec: "字彙測驗", q: "The store ____ to give the money back to customers if they are not satisfied with the items they bought.",
     opts: ["endangers", "guarantees", "immigrates", "manufactures"], ans: "B",
     exp: `【題意】如果客人對買的東西不滿意，這家店保證退錢。
【理由】guarantee to ＋ 原形動詞是「保證做……」，符合退錢的承諾。
【其他選項】endanger 使陷入危險；immigrate 移民；manufacture 製造。
【單字】be satisfied with：對……滿意。give the money back：退錢。`},
    // 13
    {sec: "字彙測驗", q: "The characters in this movie do not really exist; they are from a world of ____ invented by the screenwriter.",
     opts: ["fiction", "grammar", "luxury", "refusal"], ans: "A",
     exp: `【題意】這部電影裡的角色不是真的存在，他們來自編劇創造的虛構世界。
【理由】fiction 是「虛構、小說」，和前面的 do not really exist（不是真的存在）意思相同。
【其他選項】grammar 文法；luxury 奢侈；refusal 拒絕。
【單字】character：角色。exist：存在。invent：發明、創造。screenwriter：編劇。`},
    // 14
    {sec: "字彙測驗", q: "Popular singers nowadays ____ with their fans through the use of social media to create more interactions.",
     opts: ["bond", "chew", "foam", "split"], ans: "A",
     exp: `【題意】現在的流行歌手用社群媒體和粉絲建立感情，增加互動。
【理由】bond with 是「和……建立感情」，和後面的增加互動意思相合。
【其他選項】chew 咀嚼；foam 起泡沫；split 分開（和增加互動相反）。
【單字】nowadays：現在。social media：社群媒體。interaction：互動。`},
    // 15
    {sec: "字彙測驗", q: "The root of the large tree was damaged after the typhoon, so people worried that it could ____ anytime.",
     opts: ["absorb", "blossom", "collapse", "interpret"], ans: "C",
     exp: `【題意】颱風過後，這棵大樹的根受損了，大家擔心它隨時會倒下來。
【理由】collapse 是「倒塌」，樹根壞了，樹就可能倒下來。
【其他選項】absorb 吸收；blossom 開花；interpret 解釋。都不會讓人這麼擔心。
【單字】root：根。damage：損壞。anytime：隨時。`},
    // 16
    {sec: "對話測驗", q: `Jason: Does any bus go from here to the airport?
Mandy: Yes. Bus number 10 runs to the airport.
Jason: ____
Mandy: Every 15 minutes. The next bus will be coming in just three minutes.`,
     opts: ["How much is the bus ticket?", "How often does the bus run?", "How far is the airport from here?", "How long will it take to get there?"], ans: "B",
     exp: `【題意】Jason 問有沒有公車到機場，Mandy 說 10 號公車有到。Jason 問「＿＿」Mandy 說「每 15 分鐘一班，下一班再三分鐘就來了。」
【理由】How often does the bus run?（公車多久一班？）回答是 Every 15 minutes（每 15 分鐘），問的是次數。
【其他選項】
・How much is the bus ticket?（車票多少錢？）要回答價錢。
・How far is the airport from here?（機場離這裡多遠？）要回答距離。
・How long will it take to get there?（到那裡要多久？）回答不會有 every。
【文法】How often 問「多久一次」，回答常用 every ＋ 時間。`},
    // 17
    {sec: "對話測驗", q: `Richard: Sorry, I’m gonna be late for our coffee date. There’s a traffic jam up ahead.
Linda: Oh no! What time will you be here?
Richard: ____ There’s a lot of traffic. I’ll be as fast as I can.
Linda: Okay. Keep me updated, please. I need to leave in two hours for my dentist appointment.`,
     opts: ["Let’s cancel our date.", "Let’s fix another time.", "It’s hard to say for sure.", "It’s easy to arrive on time."], ans: "C",
     exp: `【題意】Richard 塞車，喝咖啡會遲到。Linda 問他幾點到，他說「＿＿ 路上車很多，我會盡快。」
【理由】It’s hard to say for sure.（很難說得準。）因為塞車，他不能確定幾點到。
【其他選項】
・Let’s cancel our date.（我們取消約會吧。）他說會盡快到，沒有要取消。
・Let’s fix another time.（我們改約別的時間吧。）也和「我會盡快」不合。
・It’s easy to arrive on time.（準時到很容易。）他正在塞車。
【單字】traffic jam：塞車。keep me updated：有消息就告訴我。appointment：預約。`},
    // 18
    {sec: "對話測驗", q: `Doug: I lost my laptop computer the other day.
Kenji: Oh, that’s not good. How did it happen?
Doug: I left my bag under the seat when I got off the bus. I reported it and checked the missing items but didn’t have any good luck.
Kenji: ____
Doug: Thank God, yes. I already saved all the important stuff on a hard drive.`,
     opts: ["Have you found your laptop bag?", "Do you want to rescue your data?", "Do you back up your files regularly?", "Have you got your computer back?"], ans: "C",
     exp: `【題意】Doug 把筆電忘在公車座位下，找不回來。Kenji 問「＿＿」Doug 說「謝天謝地，有。我已經把重要的東西都存在硬碟裡了。」
【理由】Do you back up your files regularly?（你有定期備份檔案嗎？）Doug 回答的就是備份。
【其他選項】
・Have you found your laptop bag?（找到筆電包了嗎？）他說沒有找到。
・Do you want to rescue your data?（你想救回資料嗎？）他早就存好了，不需要救。
・Have you got your computer back?（電腦拿回來了嗎？）也是還沒找到。
【單字】back up：備份。hard drive：硬碟。regularly：定期地。the other day：前幾天。`},
    // 19
    {sec: "對話測驗", q: `Emma: Do you know who won the annual writing contest held by our school?
Larry: I suppose Pamela did. She’s been quite a writer since she was in elementary school.
Emma: Brenda turned out to be a dark horse of this competition. So, ____
Larry: Who is Brenda? I’ve never heard of this name.`,
     opts: ["you guessed wrong.", "you can say that again.", "they didn’t win first prize.", "they competed in horse racing."], ans: "A",
     exp: `【題意】Emma 問 Larry 知不知道誰贏了寫作比賽，Larry 猜是 Pamela。Emma 說「Brenda 是這次比賽的黑馬，所以＿＿」
【理由】you guessed wrong.（你猜錯了。）贏的是 Brenda，不是 Pamela。
【其他選項】
・you can say that again.（你說得對極了。）是同意對方，但是 Larry 猜錯了。
・they didn’t win first prize.（他們沒有得第一名。）Brenda 得了第一名。
・they competed in horse racing.（他們參加賽馬。）dark horse 是「黑馬」，和賽馬無關。
【單字】annual：每年的。dark horse：黑馬，指沒有人想到會贏的人。turn out：結果是。`},
    // 20
    {sec: "對話測驗", q: `Chris: I’m not feeling well. I might’ve got a flu.
Doctor: Okay, let me check. You have a high fever, a runny nose, and a cough. Is there anything else that makes you feel sick? I’m writing you a prescription.
Chris: I also have a sore throat and headache. Excuse me, ____
Doctor: There might be drowsiness, but it doesn’t really affect your health.`,
     opts: ["will the medicine ease my pain?", "what diet should I pay attention to?", "how should I do with the medicine?", "does the medicine have side effects?"], ans: "D",
     exp: `【題意】Chris 覺得自己可能得了流感，去看醫生，醫生要開藥。Chris 問「不好意思，＿＿」醫生說「可能會想睡覺，但是不會影響健康。」
【理由】does the medicine have side effects?（這個藥有副作用嗎？）想睡覺就是副作用。
【其他選項】
・will the medicine ease my pain?（藥會減輕我的疼痛嗎？）醫生沒有說到疼痛。
・what diet should I pay attention to?（飲食要注意什麼？）醫生沒有說到飲食。
・how should I do with the medicine?（想問這個藥該怎麼處理，但是英文也不對，要用 what，不是 how。）醫生沒有說怎麼吃藥。
【單字】prescription：處方。side effect：副作用。drowsiness：想睡。sore throat：喉嚨痛。`},
    // 21
    {sec: "對話測驗", q: `Mandy: How wonderful! You’re hired by the well-known semiconductor company.
William: To be honest, I was shocked the moment I got the news.
Mandy: Why? Didn’t you do well at the interview?
William: Yes, but I can hardly believe it happened. ____`,
     opts: ["The company had an interview without me.", "They didn’t choose me due to my education.", "Honest people work in the semiconductor industry.", "I was the only one chosen out of so many applicants."], ans: "D",
     exp: `【題意】William 被有名的半導體公司錄取。他說面試表現得不錯，但還是很難相信。「＿＿」
【理由】I was the only one chosen out of so many applicants.（那麼多應徵者裡只有我被選上。）說明他為什麼很難相信。
【其他選項】
・The company had an interview without me.（公司面試時沒有我。）他有去面試。
・They didn’t choose me due to my education.（他們因為我的學歷沒有選我。）他被錄取了。
・Honest people work in the semiconductor industry.（誠實的人在半導體業工作。）和他的驚訝無關。
【單字】semiconductor：半導體。applicant：應徵者。hardly：幾乎不。due to：因為。`},
    // 22
    {sec: "對話測驗", q: `Janet: Surprise! ____
Peter: Oh Janet, please say it’s not true!
Janet: I already told mom and dad. They both agree that skydiving can release you from the stresses of your everyday life.
Peter: I don’t want to take the course. You know I’m afraid of heights.`,
     opts: ["The skydiving course got cancelled.", "I signed you up for a skydiving class.", "Our parents like to do skydiving with me.", "You’ll have to teach another skydiving class."], ans: "B",
     exp: `【題意】Janet 說「驚喜！＿＿」Peter 說不想上這個課，他怕高。
【理由】I signed you up for a skydiving class.（我幫你報名了跳傘課。）所以 Peter 很驚訝，說不想上。
【其他選項】
・The skydiving course got cancelled.（跳傘課取消了。）取消的話，Peter 應該高興。
・Our parents like to do skydiving with me.（爸媽喜歡和我一起跳傘。）和 Peter 要上課無關。
・You’ll have to teach another skydiving class.（你要再教一班跳傘課。）Peter 怕高，不會教跳傘。
【單字】sign up for：報名。skydiving：跳傘。release：釋放。be afraid of heights：怕高。`},
    // 23
    {sec: "對話測驗", q: `Dad: I’m told that Matt was your school’s top chemistry student.
Noah: Dad, “Is!” ____
Dad: Oh, he’s still in school. Are you a good friend of his?
Noah: I don’t consider we’re good friends. I just often see him do experiments in the lab.`,
     opts: ["He is my close friend.", "He left school last year.", "He has another year left.", "He stopped studying chemistry."], ans: "C",
     exp: `【題意】爸爸說「聽說 Matt『以前是』你們學校化學最好的學生。」Noah 說「爸，是『現在是』！＿＿」爸爸說「喔，他還在學校。」
【理由】He has another year left.（他還有一年。）表示還沒畢業，所以爸爸才知道他還在學校。
【其他選項】
・He is my close friend.（他是我的好朋友。）Noah 後面說他們不算好朋友。
・He left school last year.（他去年離開學校了。）和「還在學校」矛盾。
・He stopped studying chemistry.（他不念化學了。）Noah 說常看到他做實驗。
【單字】chemistry：化學。experiment：實驗。consider：認為。`},
    // 24
    {sec: "對話測驗", q: `Receptionist: Good morning! How can I help you?
Francis: Hi. This is my first day, and ____
Receptionist: Welcome! Please take a seat. Let me give Teresa Huang a call, and she’ll give you an orientation of the company.
Francis: Thank you!`,
     opts: ["I want to take a personal leave.", "I’d like to file a job application.", "I’ll spend a week touring the city.", "I need to report to human resources."], ans: "D",
     exp: `【題意】Francis 對櫃台說「這是我第一天上班，＿＿」櫃台說歡迎，請 Teresa Huang 來幫他介紹公司。
【理由】I need to report to human resources.（我要去人資部報到。）第一天上班要先報到。
【其他選項】
・I want to take a personal leave.（我想請事假。）第一天不會請假。
・I’d like to file a job application.（我想應徵工作。）他已經開始上班了。
・I’ll spend a week touring the city.（我會花一星期逛這個城市。）和上班無關。
【單字】report to：向……報到。human resources：人力資源部。orientation：新人訓練、到職說明。personal leave：事假。`},
    // 25
    {sec: "對話測驗", q: `Police: Good afternoon! Your driver’s license, please.
Brian: Here you go, Sir. But I’m not sure why ____
Police: You just ran a red light and broke the traffic rules.
Brian: I thought I stopped. I’m very sorry. I promise I’ll never do it again.
Police: Here’s your ticket. Paying your fine is a way to show your regret.`,
     opts: ["I’m being pulled over.", "I can’t make promises.", "I’m running low on fuel.", "I can’t see the green light."], ans: "A",
     exp: `【題意】警察要看 Brian 的駕照。Brian 說「在這裡，但是我不確定為什麼＿＿」警察說他闖紅燈。
【理由】I’m being pulled over.（我被攔下來。）警察接著說明攔他的原因。
【其他選項】
・I can’t make promises.（我不能做承諾。）和警察的回答無關。
・I’m running low on fuel.（我快沒油了。）警察說的是闖紅燈。
・I can’t see the green light.（我看不到綠燈。）警察是說他違規，不是回答這個。
【單字】pull over：把車攔到路邊。run a red light：闖紅燈。ticket：罰單。fine：罰款。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "空格 ①",
     opts: ["afraid", "different", "equal", "similar"], ans: "B",
     exp: `【題意】這個沙漠在南半球，所以季節和北半球不一樣。
【理由】be different from 是「和……不同」，後面的 from 是線索。
【其他選項】afraid 害怕，後面接 of；equal 相等、similar 類似，後面都接 to，而且意思和文章相反。
【單字】hemisphere：半球。therefore：所以。season：季節。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "空格 ②",
     opts: ["fall from", "move off", "step down", "rise to"], ans: "D",
     exp: `【題意】夏天白天的溫度可能升到 100 度以上。
【理由】前面說夏天很熱，溫度會上升，用 rise to（上升到）。
【其他選項】fall from 從……掉下來；move off 離開；step down 下台、辭職。
【單字】temperature：溫度。degree：度。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "空格 ③",
     opts: ["and", "but", "for", "or"], ans: "B",
     exp: `【題意】冬天白天大約 77 度，但是晚上會變得非常冷。
【理由】白天溫暖，晚上很冷，前後相反，用 but（但是）。
【其他選項】and 而且；for 因為；or 或者。都不能表示相反。
【單字】drop to：降到。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "空格 ④",
     opts: ["does get", "doesn’t take", "can stop", "can’t have"], ans: "A",
     exp: `【題意】雖然喀拉哈里是沙漠，但是真的會下雨。
【理由】Although（雖然）後面說是沙漠，所以主要句子要說「還是會下雨」。does get 用助動詞 does 加強語氣，意思是「真的有」。
【其他選項】doesn’t take 不拿；can stop 可以停止；can’t have 不能有。意思都和後面說的雷雨、雨季不合。
【文法】do／does／did ＋ 原形動詞：強調「真的、確實」。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "空格 ⑤",
     opts: ["neither do", "do neither", "so do", "do so"], ans: "C",
     exp: `【題意】下雨時，乾掉的水坑會裝滿水，湖也會。
【理由】「……也是」的倒裝句是 so ＋ 助動詞 ＋ 主詞。前面的動詞是 fill up（現在式、複數），所以是 so do lakes。
【其他選項】neither do 是「也不」，用在否定句；do neither 和 do so 沒有倒裝，後面不能直接接主詞 lakes。
【文法】肯定句用 so do I（我也是），否定句用 neither do I（我也不）。`},
    // 31
    {sec: "綜合測驗", g: "31-35", q: "空格 ①",
     opts: ["easy", "easily", "easier", "easiest"], ans: "B",
     exp: `【題意】有些人比別人更容易哭。
【理由】空格修飾動詞 cry（哭），要用副詞。前面有 more、後面有 than，所以是 more easily（更容易）。
【其他選項】easy 是形容詞；easier 是形容詞的比較級，不能再加 more；easiest 是形容詞的最高級。
【文法】cry easily：很容易哭。副詞修飾動詞。`},
    // 32
    {sec: "綜合測驗", g: "31-35", q: "空格 ②",
     opts: ["what", "which", "who", "why"], ans: "D",
     exp: `【題意】不過，人會哭的原因還不清楚。
【理由】先行詞是 reasons（原因），關係副詞用 why：the reasons why crying happens。
【其他選項】what 前面不能有先行詞；which 在後面的句子裡要當主詞或受詞，但是 crying happens 已經很完整；who 用來代替人。
【單字】nevertheless：不過。remain：仍然是。unclear：不清楚的。`},
    // 33
    {sec: "綜合測驗", g: "31-35", q: "空格 ③",
     opts: ["know", "knew", "known", "knowing"], ans: "C",
     exp: `【題意】哭已知的好處之一，是能減輕身體的緊張和壓力。
【理由】空格形容 benefits（好處），用過去分詞 known（已經被知道的）當形容詞。
【其他選項】know 和 knew 是動詞，不能放在名詞前面形容；knowing 是「知情的、懂的」，不能形容好處。
【單字】relieve：減輕。tension：緊張。physical：身體的。`},
    // 34
    {sec: "綜合測驗", g: "31-35", q: "空格 ④",
     opts: ["with", "from", "among", "down"], ans: "A",
     exp: `【題意】除了釋放壓力以外，哭還能幫助調節大腦的溫度，甚至降低溫度。
【理由】together with 是「連同、和……一起」，這裡是說哭同時有這兩種好處。
【其他選項】from 從；among 在……之中；down 往下。都不能和 together 這樣搭配。
【單字】release：釋放。regulate：調節。`},
    // 35
    {sec: "綜合測驗", g: "31-35", q: "空格 ⑤",
     opts: ["losses", "chances", "breaths", "results"], ans: "C",
     exp: `【題意】哭的時候，我們會很快地吸進很多冷空氣。
【理由】take breaths of air 是「吸氣」，breath 是「一口氣」。
【其他選項】loss 失去；chance 機會；result 結果。都不能和冷空氣搭配。
【單字】take in：吸入。as a result：因此。cool down：降溫、冷靜。improve：改善。`},
    // 36
    {sec: "綜合測驗", g: "36-40", q: "空格 ①",
     opts: ["nowhere", "whatever", "wherever", "everywhere"], ans: "D",
     exp: `【題意】現在到處都是表情符號，因為它們能讓簡短的訊息更準確。
【理由】everywhere 是「到處」，表示用得很普遍，和後面說的好處相合。
【其他選項】nowhere 沒有任何地方，意思相反；whatever 不管什麼；wherever 不管哪裡。後兩個字通常用來帶出另一個句子，放在這裡意思不完整。
【單字】accuracy：準確度。misunderstanding：誤會。brief：簡短的。`},
    // 37
    {sec: "綜合測驗", g: "36-40", q: "空格 ②",
     opts: ["All of a sudden", "As the saying goes", "In return", "In contrast"], ans: "B",
     exp: `【題意】俗話說，一張圖勝過一千個字。
【理由】後面是有名的諺語，前面用 As the saying goes（俗話說）。
【其他選項】All of a sudden 突然；In return 作為回報；In contrast 相反地。
【單字】be worth：值得、相當於。saying：諺語。`},
    // 38
    {sec: "綜合測驗", g: "36-40", q: "空格 ③",
     opts: ["understood", "understand", "spoken", "speak"], ans: "A",
     exp: `【題意】因為表情符號通常代表很容易辨認的想法，所以大多能從上下文看懂。
【理由】they 是表情符號，是「被」看懂的，用被動 are understood。
【其他選項】understand 和 speak 是原形動詞，不能接在 are 後面；spoken 是「被說」，但是表情符號不是用說的。
【單字】represent：代表。identify：辨認。context：上下文。`},
    // 39
    {sec: "綜合測驗", g: "36-40", q: "空格 ④",
     opts: ["despite", "unlike", "opposite to", "such as"], ans: "D",
     exp: `【題意】表情符號有很多用法，例如緩和嚴肅的談話。
【理由】後面列出三個例子，用 such as（例如）。
【其他選項】despite 儘管；unlike 不像；opposite to 和……相反。都不能用來舉例。
【單字】visual aid：視覺輔助。soften：使緩和。words fail us：說不出話。`},
    // 40
    {sec: "綜合測驗", g: "36-40", q: "空格 ⑤",
     opts: ["between", "in", "up", "with"], ans: "C",
     exp: `【題意】表情符號沒有標示意思，所以意思由使用的人決定。
【理由】be up to someone 是「由某人決定」。
【其他選項】between、in、with 放在 is 和 to 中間都不通。
【單字】label：標示。with caution：小心地。across cultures：在不同的文化裡。`},
    // 41
    {sec: "閱讀測驗", g: "41-45", q: "What is this passage mainly about?",
     opts: ["The effects of colors on how we feel.", "The most popular colors designers use.", "The color meanings we learn from fashion.", "The best paint colors for living room furniture."], ans: "A",
     exp: `【題意】這篇文章主要在談什麼？
【理由】整篇都在說不同的顏色帶給人什麼感覺，所以是 The effects of colors on how we feel.（顏色對心情的影響。）
【其他選項】
・The most popular colors designers use.（設計師最常用的顏色。）文中沒有談設計師。
・The color meanings we learn from fashion.（從時尚學到的顏色意思。）文中沒有談時尚。
・The best paint colors for living room furniture.（客廳家具最好的油漆顏色。）文中談的是房間，不是家具。
【單字】effect：影響。emotion：情緒。impact：影響。`},
    // 42
    {sec: "閱讀測驗", g: "41-45", q: "Which of the following statements best explains the idea that orange is one of the most social of all colors?",
     opts: ["Orange is an easy color to wear and absolutely looks good on people who love parties.", "Those people whose favorite color is orange love to keep a certain distance from others.", "If orange is used to decorate a social event, it gets people talking and inspires a good mood.", "People with a positive attitude in life prefer to choose the color orange for their clothes."], ans: "C",
     exp: `【題意】文章說橘色是最有社交感的顏色之一，哪一句最能說明？
【理由】文章說橘色代表年輕和活力，適合活動多的房間。用在社交場合，能讓大家開始聊天、心情變好，最符合 social（社交的）的意思。
【其他選項】
・橘色很好穿，喜歡派對的人穿了一定好看：文中沒有談穿衣服。
・喜歡橘色的人想和別人保持距離：和「社交」相反。
・態度正面的人喜歡穿橘色的衣服：文中沒有提到。
【單字】social：社交的。decorate：裝飾。inspire：激發。`},
    // 43
    {sec: "閱讀測驗", g: "41-45", q: "Which of the following is closest in meaning to the word “[b]shades[/b]” in the third paragraph?",
     opts: ["The brand of paints", "The texture of paints", "The popularity of a color", "The degrees of a color"], ans: "D",
     exp: `【題意】第三段的 shades 和哪一個意思最接近？
【理由】shades of blue 是深淺不同的藍色，前一句剛說到深藍和淺藍，所以是 The degrees of a color（顏色的深淺程度）。
【其他選項】brand 品牌；texture 質地；popularity 受歡迎的程度。
【單字】shade：（顏色的）深淺，也有「陰影」的意思。`},
    // 44
    {sec: "閱讀測驗", g: "41-45", q: "According to the passage, which of the following statements is [uu]NOT[/uu] true?",
     opts: ["Green is the color we associate with nature and the outdoors.", "Blue is the paint color to help create a relaxing space at home.", "Orange, green, and yellow are warm colors that make us feel energetic.", "Yellow represents sunshine, happiness, and warmth in many cultures."], ans: "C",
     exp: `【題意】根據文章，哪一句是「不對的」？
【理由】綠色在第三段，是冷色，不是暖色，所以 Orange, green, and yellow are warm colors 不對。
【其他選項】
・綠色讓人想到大自然和戶外：第三段有提到。
・藍色能讓家裡更放鬆：第三段說藍色讓人平靜，也適合漆房間。
・黃色在很多文化代表陽光、快樂和溫暖：第二段說黃色在很多國家讓人想到太陽，覺得溫暖舒服。
【單字】associate with：和……聯想在一起。energetic：有活力的。cozy：溫暖舒服的。`},
    // 45
    {sec: "閱讀測驗", g: "41-45", q: "According to the passage, which set of words is the best for describing the color blue?",
     opts: ["Exciting, patient, and warm.", "Calm, honest, and productive.", "Crazy, energetic, and natural.", "Anxious, dominant, and peaceful."], ans: "B",
     exp: `【題意】根據文章，哪一組字最適合形容藍色？
【理由】第三段說藍色 calming（讓人平靜），還讓人想到 productivity（效率）和 honesty（誠實），對應 Calm, honest, and productive.
【其他選項】
・Exciting, patient, and warm.（令人興奮、有耐心、溫暖。）令人興奮和溫暖是暖色的感覺。
・Crazy, energetic, and natural.（瘋狂、有活力、自然。）有活力是橘色，自然是綠色。
・Anxious, dominant, and peaceful.（焦慮、主要的、平靜。）藍色不會讓人焦慮；dominant 說的是綠色。
【單字】productive：有效率的、產量高的。authority：權威。`},
    // 46
    {sec: "閱讀測驗", g: "46-50", q: "What is the main idea of the passage?",
     opts: ["Why people have smoking problems.", "How people suffer from physical illness.", "Why people fail to express their emotions.", "How people deal with cognitive dissonance."], ans: "D",
     exp: `【題意】這篇文章的主旨是什麼？
【理由】文章先說明什麼是認知失調，再說減輕的方法，所以是 How people deal with cognitive dissonance.（人們怎麼面對認知失調。）
【其他選項】
・Why people have smoking problems.（人們為什麼有抽菸的問題。）抽菸只是一個例子。
・How people suffer from physical illness.（人們怎麼受身體疾病的苦。）文中談的是心理。
・Why people fail to express their emotions.（人們為什麼無法表達情緒。）文中沒有提到。
【單字】deal with：處理、面對。suffer from：受……的苦。`},
    // 47
    {sec: "閱讀測驗", g: "46-50", q: "According to the passage, which of the following statements is true?",
     opts: ["Cognitive dissonance occurs when our beliefs and actions are in conflict with each other.", "Cognitive dissonance was a theory proposed by a psychologist in the nineteenth century.", "People usually feel comfortable when their thought and action don’t agree with each other.", "People experiencing cognitive dissonance will finally change their behavior and thoughts."], ans: "A",
     exp: `【題意】根據文章，哪一句是對的？
【理由】第一段說，做的事和相信的事不一樣，會讓人心裡不舒服，這就是認知失調。
【其他選項】
・是十九世紀的心理學家提出的：是 1954 年，二十世紀。
・想法和行為不一致時，人通常覺得舒服：相反，會不舒服。
・有認知失調的人最後都會改變：文中說有些人不想改變，會找理由。
【單字】conflict：衝突。propose：提出。occur：發生。`},
    // 48
    {sec: "閱讀測驗", g: "46-50", q: "According to the passage, which of the following is [uu]NOT[/uu] the feeling people with cognitive dissonance may experience when they want to lose weight but don’t exercise regularly?",
     opts: ["Happiness.", "Guilt.", "Regret.", "Nervousness."], ans: "A",
     exp: `【題意】想減肥卻沒有規律運動的人，如果有認知失調，哪一種感覺「不會」出現？
【理由】文中列的都是負面的感覺，Happiness（快樂）是正面的，不會出現。
【其他選項】
・Guilt（內疚）：和文中的 shame（羞愧）相近。
・Regret（後悔）：文中有提到。
・Nervousness（緊張）：和文中的 anxiety（焦慮）相近。
【單字】negative：負面的。embarrassment：尷尬。`},
    // 49
    {sec: "閱讀測驗", g: "46-50", q: "According to the passage, what can be done to reduce cognitive dissonance?",
     opts: ["Maintain one’s behavior as one wishes.", "Change one’s thoughts to please others.", "Ask one’s friend to explain his/her behavior.", "Balance between one’s behavior and thoughts."], ans: "D",
     exp: `【題意】根據文章，可以怎麼減輕認知失調？
【理由】最後一段說可以改變行為或想法，讓兩者恢復平衡（bring back balance），也就是 Balance between one’s behavior and thoughts.（讓行為和想法平衡。）
【其他選項】
・Maintain one’s behavior as one wishes.（想做什麼就繼續做。）沒有改變，衝突還在。
・Change one’s thoughts to please others.（為了讓別人高興而改變想法。）文中不是為了別人。
・Ask one’s friend to explain his/her behavior.（請朋友解釋行為。）文中沒有提到。
【單字】maintain：維持。please：使……高興。achieve：達成。`},
    // 50
    {sec: "閱讀測驗", g: "46-50", q: "Which of the following is closest in meaning to the word “[b]justify[/b]” in the second paragraph?",
     opts: ["To report a result", "To give a good reason", "To create a new term", "To voice a negative feeling"], ans: "B",
     exp: `【題意】第二段的 justify 和哪一個意思最接近？
【理由】文中說有些人「找理由解釋自己的行為」，例如告訴自己甜甜圈是低脂的，所以 justify 是 To give a good reason（給一個好理由）。
【其他選項】report a result 報告結果；create a new term 創造新的詞；voice a negative feeling 說出負面的感覺。
【單字】justify：證明……是合理的、為……找理由。`}
  ]
});
