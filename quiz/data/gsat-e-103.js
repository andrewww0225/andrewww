// 學科能力測驗 英文 103 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-103", name: "103 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["C", "A", "A", "D", "C", "B", "C", "D", "B", "B", "C", "B", "C", "A", "C", "B", "A", "D", "A", "C", "B", "D", "C", "D", "A", "B", "C", "D", "A", "C", "I", "F", "E", "H", "D", "B", "C", "A", "J", "G", "B", "D", "A", "D", "A", "C", "D", "B", "B", "C", "A", "D", "C", "A", "C", "B"],
  passages: {
    "16-20": {title: "伊索和兩位旅人", text: `Aesop, the Greek writer of fables, was sitting by the roadside one day when a traveler asked him what sort of people lived in Athens. Aesop replied, “Tell me where you come from and what sort of people live there, and I’ll tell you what sort of people you’ll find in Athens.” __16__, the man answered, “I come from Argos, and there the people are all friendly, generous, and warm-hearted. I love them.” __17__ this, Aesop answered, “I’m happy to tell you, my dear friend, that you’ll find the people of Athens much the same.”
A few hours later, __18__ traveler came down the road. He too stopped and asked Aesop the same question. __19__, Aesop made the same request. But frowning, the man answered, “I’m from Argos and there the people are unfriendly, __20__, and vicious. They’re thieves and murderers, all of them.” “Well, I’m afraid you’ll find the people of Athens much the same,” replied Aesop.`,
      tr: "伊索坐在路邊，有位旅人問他雅典住的是什麼樣的人。伊索請對方先說自己家鄉的人如何。第一位旅人稱讚家鄉人友善慷慨，伊索說雅典人也差不多；後來第二位旅人批評同一個家鄉的人很壞，伊索同樣回答雅典人也差不多。意思是：你看到的別人，往往反映你自己的態度。"},
    "21-25": {title: "吉力馬札羅山的雪正在消失", text: "Every year tens of thousands of tourists visit Mount Kilimanjaro, the highest mountain in Tanzania, Africa, to witness the scenes depicted in Earnest Hemingway’s [i]The Snows of Kilimanjaro[/i]. They are attracted by the American writer’s __21__ of the millennia-old glaciers. However, this tourist attraction will soon __22__. According to the Climate Change Group, formed by environmentalists worldwide to document the effects of global warming, Mount Kilimanjaro’s snows and glaciers are melting and are __23__ to disappear by 2020. Not only will the summit lose its tourist attraction, but the disappearance of the snows will also cause major damage to the ecosystem on the dry African plains at its base. __24__ the snow covering the peak, there will not be enough moisture and water to nourish the plants and animals below. Rising temperatures, an effect of global warming, __25__ threaten the ecosystem of this mountain area. The loss of snows on the 5,892m peak, which have been there for about 11,700 years, could have disastrous effects on Tanzania.",
      tr: "坦尚尼亞的吉力馬札羅山因海明威的作品吸引大批遊客。但環保團體指出，全球暖化使山上的雪和冰川不斷融化，可能在 2020 年前消失。這不只讓山頂失去觀光吸引力，山下乾燥平原的生態也會因缺水而受害。"},
    "26-30": {title: "人常常先下決定才思考", text: "Most human beings actually decide before they think. When people encounter a complex issue and form an opinion, how thoroughly have they __26__ all the important factors involved before they make their decisions? The answer is: not very thoroughly, __27__ they are executives, specialized experts, or ordinary people in the street. Very few people, no matter how intelligent or experienced, can __28__ all the possibilities or outcomes of a policy or a course of action within just a short period of time. Those who take pride in being decisive often try their best to consider all the factors beforehand. __29__, it is not unusual for them to come up with a decision before they have the time to do so. And __30__ an opinion is formed, most of their thinking then is simply trying to find support for it.",
      tr: "多數人其實是先決定、後思考。面對複雜議題時，不論主管、專家或一般人，都很少把重要因素仔細想過。以果決自豪的人即使事前盡量考慮周全，也常在還沒時間想清楚前就有了結論；一旦有了看法，之後的思考多半只是在找理由支持它。"},
    "31-40": {title: "英語文化怎麼幫小孩取名", text: `In English-speaking cultures, the choice of first names for children can be prompted by many factors: tradition, religion, nature, culture, and fashion, to name just a few.
Certain people like to give a name that has been handed down in the family to show __31__ for or to remember a relative whom they love or admire. Some families have a tradition of __32__ the father’s first name to the first born son. In other families, a surname is included in the selection of a child’s given name to __33__ a family surname going. It may be the mother’s maiden name, for instance.
For a long time, __34__ has also played an important role in naming children. Boys’ names such as John, Peter, and Thomas are chosen from the Bible. Girls’ names such as Faith, Patience, and Sophie (wisdom) are chosen because they symbolize Christian qualities. However, for people who are not necessarily religious but are fond of nature, names __35__ things of beauty are often favored. Flower and plant names like Heather, Rosemary, and Iris __36__ this category.
Another factor that has had a great __37__ on the choice of names is the spread of culture through the media. People may choose a name because they are strongly __38__ a character in a book or a television series; they may also adopt names of famous people or their favorite actors and actresses. Sometimes, people pick foreign names for their children because those names are unusual and will thus make their children more __39__ and distinctive.
Finally, some people just pick a name the sound of which they like, __40__ of its meaning, its origins, or its popularity. However, even these people may look at the calendar to pick a lucky day when they make their choice.`,
      bank: ["drawn to", "fall into", "impact", "involving", "keep", "passing down", "regardless", "religion", "respect", "unique"],
      tr: "英語文化中取名受傳統、宗教、自然、文化、流行等影響。有人沿用家族傳下來的名字表示敬意，或把父親的名字傳給長子、把姓氏放進名字裡。宗教影響很大，許多名字來自聖經或象徵基督教美德；喜愛自然的人常選花草名。媒體也有影響，人們會取喜歡的角色或名人的名字，或用外國名字讓孩子顯得獨特。也有人只因好聽就選，不管意義和來源。"},
    "41-44": {title: "作家 Toni Morrison 的生平", text: `American writer Toni Morrison was born in 1931 in Ohio. She was raised in an African American family filled with songs and stories of Southern myths, which later shaped her prose. Her happy family life led to her excellent performance in school, despite the atmosphere of racial discrimination in the society.
After graduating from college, Morrison started to work as a teacher and got married in 1958. Several years later, her marriage began to fail. For a temporary escape, she joined a small writers’ group, in which each member was required to bring a story or poem for discussion. She wrote a story based on the life of a girl she knew in childhood who had prayed to God for blue eyes. The story was well received by the group, but then she put it away, thinking she was done with it.
In 1964, Morrison got divorced and devoted herself to writing. One day, she dusted off the story she had written for the writers’ group and decided to make it into a novel. She drew on her memories from childhood and expanded upon them using her imagination so that the characters developed a life of their own. [i]The Bluest Eye[/i] was eventually published in 1970. From 1970 to 1992, Morrison published five more novels.
In her novels, Morrison brings in different elements of the African American past, their struggles, problems and cultural memory. In [i]Song of Solomon[/i], for example, Morrison tells the story of an African American man and his search for identity in his culture. The novels and other works won her several prizes. In 1993, Morrison received the Nobel Prize in Literature. She is the eighth woman and the first African American woman to win the honor.`,
      tr: "Toni Morrison 1931 年生於美國俄亥俄州的非裔家庭。婚姻出問題時她加入寫作小組，寫了一個女孩祈求藍眼睛的故事。1964 年離婚後專心寫作，把它擴寫成小說《最藍的眼睛》。她的小說常寫非裔美國人的過去、掙扎與文化記憶，1993 年獲得諾貝爾文學獎。"},
    "45-48": {title: "訪談：Emanuel 三兄弟", text: `Below is an excerpt from an interview with Zeke Emanuel, a health-policy expert, on his famous brothers.
Interviewer: You’re the older brother of Rahm, the mayor of Chicago, and Ari, an extremely successful talent agent. And you’re a bioethicist and one of the architects of Obamacare. Isn’t writing a book about how great your family is a bit odd?
Zeke: I don’t write a book about how great my family is. There are lots of idiocies and foolishness—a lot to make fun of in the book. I wrote [i]Brothers Emanuel[/i] because I had begun jotting stories for my kids. And then we began getting a lot of questions: What did Mom put in the cereal? Three successful brothers, all different areas.
I: To what do you attribute the Emanuel brothers’ success?
Z: I would put success in quotes. We strive. First, I think we got this striving from our mother to make the world a better place. A second important thing is you never rest on the last victory. There’s always more to do. And maybe the third important thing is my father’s admonition that offense is the best defense. We don’t give up.
I: Do you still not have a TV?
Z: I don’t own a TV. I don’t own a car. I don’t Facebook. I don’t tweet.
I: But you have four cell phones.
Z: I’m down to two, thankfully.
I: Your brothers are a national source of fascination. Where do you think they’ll be in five years?
Z: Ari will be a superagent running the same company. Rahm would still be mayor of Chicago. I will probably continue to be my academic self. The one thing I can guarantee is none of us will have taken a cruise, none of us will be sitting on a beach with a pina colada.`,
      tr: "健康政策專家 Zeke Emanuel 受訪談他出名的兄弟。他說寫書不是為了誇耀家人，而是起初想替孩子記下故事。他認為兄弟的成就來自不斷努力、不停在上次的勝利、不放棄。他沒有電視、沒有車、不用社群網站；他預期五年後兄弟三人大致還是做現在的事，而且不會跑去度假享樂。"},
    "49-52": {title: "大規模開放線上課程 MOOC", text: `MOOC, a massive open online course, aims at providing large-scale interactive participation and open access via the web. In addition to traditional course materials such as videos, readings, and problem sets, MOOCs provide interactive user forums that help build a community for the students, professors, and teaching assistants.
MOOCs first made waves in the fall of 2011, when Professor Sebastian Thrun from Stanford University opened his graduate-level artificial intelligence course up to any student anywhere, and 160,000 students in more than 190 countries signed up. This new breed of online classes is shaking up the higher education world in many ways. Since the courses can be taken by hundreds of thousands of students at the same time, the number of universities might decrease dramatically. Professor Thrun has even envisioned a future in which there will only need to be 10 universities in the world. Perhaps the most striking thing about MOOCs, many of which are being taught by professors at prestigious universities, is that they’re free. This is certainly good news for [b]cash-strapped[/b] students.
There is a lot of excitement and fear surrounding MOOCs. While some say free online courses are a great way to increase the enrollment of minority students, others have said they will leave many students behind. Some critics have said that MOOCs promote an unrealistic one-size-fits-all model of higher education and that there is no replacement for true dialogues between professors and their students. After all, a brain is not a computer. We are not blank hard drives waiting to be filled with data. People learn from people they love and remember the things that arouse emotion. Some critics worry that online students will miss out on the social aspects of college.`,
      tr: "MOOC 是大規模的線上開放課程，除了影片和作業，還有互動討論區。2011 年史丹佛教授開放人工智慧課程，吸引 16 萬人報名。它免費、可同時容納大量學生，可能改變高等教育；但也有人批評它用同一套模式教所有人，無法取代師生對話和大學的社交生活。"},
    "53-56": {title: "汽車的新科技", text: `Today the car seems to make periodic leaps in progress. A variety of driver assistance technologies are appearing on new cars. A developing technology called Vehicle-to-Vehicle communication, or V2V, is being tested by automotive manufacturers as a way to help reduce the number of accidents. V2V works by using wireless signals to send information back and forth between cars about their location, speed and direction, so that they keep safe distances from each other. Another new technology being tested is Vehicle-to-Infrastructure communication, or V2I. V2I would allow vehicles to communicate with road signs or traffic signals and provide information to the vehicle about safety issues. V2I could also request traffic information from a traffic management system and access the best possible routes. Both V2V and V2I have the potential to reduce around 80 percent of vehicle crashes on the road.
More and more new cars can reverse-park, read traffic signs, maintain a safe distance in steady traffic and brake automatically to avoid crashes. Moreover, a number of firms are creating cars that drive themselves to a chosen destination without a human at the controls. It is predicted that driverless cars will be ready for sale within five years. If and when cars go completely driverless, the benefits will be enormous. Google, which already uses prototypes of such cars to ferry its staff along Californian freeways, once put a blind man in a prototype and filmed him being driven off to buy takeaway hamburgers. If this works, huge numbers of elderly and disabled people can regain their personal mobility. The young will not have to pay crippling motor insurance, because their reckless hands and feet will no longer touch the wheel or the accelerator. People who commute by car will gain hours each day to work, rest, or read a newspaper.`,
      tr: "新車的駕駛輔助技術越來越多。車與車通訊（V2V）讓車輛互傳位置、速度和方向以保持安全距離；車與基礎設施通訊（V2I）讓車輛和號誌、交通管理系統交換資訊。許多公司也在開發無人駕駛車，一旦實現，老人、身障者、年輕人和通勤族都能受益。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "Lost and scared, the little dog ____ along the streets, looking for its master.",
     opts: ["dismissed", "glided", "wandered", "marched"], ans: "C",
     exp: `【題意】迷路又害怕的小狗沿街 ____，找牠的主人。
【理由】邊走邊找、沒有固定方向，用 wandered（徘徊、遊蕩）。
【其他選項】dismissed 解散、解僱；glided 滑行（平順地移動，不像迷路的狗）；marched 齊步走、行軍（步伐堅定、有目標）。
【單字】scared：害怕的。master：主人。`},
    // 2
    {sec: "詞彙題", q: "On a sunny afternoon last month, we all took off our shoes and walked on the grass with ____ feet.",
     opts: ["bare", "raw", "tough", "slippery"], ans: "A",
     exp: `【題意】上個月某個晴朗的下午，我們都脫掉鞋子，____ 著腳走在草地上。
【理由】脫了鞋就是光腳，bare feet 是「赤腳」的固定說法。
【其他選項】raw 生的、未加工的；tough 堅韌的、艱難的；slippery 滑溜的（脫鞋不會讓腳變滑）。
【單字】take off：脫掉。`},
    // 3
    {sec: "詞彙題", q: "It is both legally and ____ wrong to spread rumors about other people on the Internet.",
     opts: ["morally", "physically", "literarily", "commercially"], ans: "A",
     exp: `【題意】在網路上散布別人的謠言，在法律上和 ____ 上都是錯的。
【理由】和 legally（法律上）並列，談是非對錯，最合適的是 morally（道德上）。
【其他選項】physically 身體上、實體上；literarily 文學上；commercially 商業上。
【單字】spread：散布。rumor：謠言。`},
    // 4
    {sec: "詞彙題", q: "These warm-up exercises are designed to help people ____ their muscles and prevent injuries.",
     opts: ["produce", "connect", "broaden", "loosen"], ans: "D",
     exp: `【題意】這些暖身運動是用來幫人 ____ 肌肉、避免受傷。
【理由】暖身是讓肌肉放鬆、不緊繃，loosen 是「放鬆、鬆開」。
【其他選項】produce 生產；connect 連接；broaden 拓寬（多用在視野、道路，不是暖身的作用）。
【單字】warm-up：暖身的。injury：傷害。`},
    // 5
    {sec: "詞彙題", q: "Mei-ling has a very close relationship with her parents. She always ____ them before she makes important decisions.",
     opts: ["impresses", "advises", "consults", "motivates"], ans: "C",
     exp: `【題意】美玲和父母很親近，做重要決定前總會先 ____ 他們。
【理由】做決定之前向人請教、商量，是 consult。
【其他選項】impresses 使印象深刻；advises 給建議（方向相反，是父母給她建議）；motivates 激勵。
【單字】relationship：關係。decision：決定。`},
    // 6
    {sec: "詞彙題", q: "The restaurant has a ____ charge of NT$250 per person. So the four of us need to pay at least NT$1,000 to eat there.",
     opts: ["definite", "minimum", "flexible", "numerous"], ans: "B",
     exp: `【題意】這家餐廳每人有 250 元的 ____ 消費，所以我們四個人至少要付 1,000 元。
【理由】後句的 at least（至少）說明這是最低消費：minimum charge。
【其他選項】definite 明確的；flexible 有彈性的（和「至少要付」相反）；numerous 許多的。
【單字】charge：收費。per person：每人。`},
    // 7
    {sec: "詞彙題", q: "At the Book Fair, exhibitors from 21 countries will ____ textbooks, novels, and comic books.",
     opts: ["predict", "require", "display", "target"], ans: "C",
     exp: `【題意】書展上，來自 21 個國家的參展者將 ____ 教科書、小說和漫畫。
【理由】參展者是把書擺出來給人看，display 是「展示」。
【其他選項】predict 預測；require 要求、需要；target 把…當作目標。
【單字】exhibitor：參展者。`},
    // 8
    {sec: "詞彙題", q: "Before John got on the stage to give the speech, he took a deep ____ to calm himself down.",
     opts: ["order", "rest", "effort", "breath"], ans: "D",
     exp: `【題意】John 上台演講前，深深吸了一口 ____ 讓自己冷靜下來。
【理由】take a deep breath 是「深呼吸」。
【其他選項】order 命令、順序；rest 休息（不說 a deep rest）；effort 努力。
【單字】stage：舞台。calm down：冷靜下來。`},
    // 9
    {sec: "詞彙題", q: "Most young people in Taiwan are not satisfied with a high school ____ and continue to pursue further education in college.",
     opts: ["maturity", "diploma", "foundation", "guarantee"], ans: "B",
     exp: `【題意】台灣多數年輕人不滿足於高中 ____，會繼續上大學深造。
【理由】讀完高中拿到的是文憑 diploma。
【其他選項】maturity 成熟；foundation 基礎、基金會；guarantee 保證。
【單字】pursue：追求。further education：進修。`},
    // 10
    {sec: "詞彙題", q: "Residents are told not to dump all household waste ____ into the trash can; reusable materials should first be sorted out and recycled.",
     opts: ["shortly", "straight", "forward", "namely"], ans: "B",
     exp: `【題意】居民被告知不要把所有家庭垃圾 ____ 丟進垃圾桶，可回收的要先挑出來。
【理由】意思是「沒分類就直接丟」，straight 當副詞就是「直接地」。
【其他選項】shortly 不久；forward 向前；namely 也就是。
【單字】household waste：家庭垃圾。sort out：分揀出來。`},
    // 11
    {sec: "詞彙題", q: "Kevin had been standing on a ladder trying to reach for a book on the top shelf when he lost his ____ and fell to the ground.",
     opts: ["volume", "weight", "balance", "direction"], ans: "C",
     exp: `【題意】Kevin 站在梯子上伸手拿書架頂層的書，結果失去 ____ 摔到地上。
【理由】站在梯子上摔下來，是因為重心不穩：lose one's balance（失去平衡）。
【其他選項】volume 音量、體積；weight 體重（lose weight 是減重，不會因此摔倒）；direction 方向。
【單字】ladder：梯子。reach for：伸手去拿。`},
    // 12
    {sec: "詞彙題", q: "If student enrollment continues to drop, some programs at the university may be ____ to reduce the operation costs.",
     opts: ["relieved", "eliminated", "projected", "accounted"], ans: "B",
     exp: `【題意】如果招生人數繼續下滑，大學的一些學程可能會被 ____ 以降低營運成本。
【理由】為了省成本而裁掉，用 eliminated（刪除、淘汰）。
【其他選項】relieved 減輕、使寬心；projected 預估、投射；accounted 出自 account（account for 是「說明、占比」，放這裡不通）。
【單字】enrollment：註冊人數。program：學程、課程。`},
    // 13
    {sec: "詞彙題", q: "People in that remote village feed themselves by hunting and engaging in ____ forms of agriculture. No modern agricultural methods are used.",
     opts: ["universal", "splendid", "primitive", "courteous"], ans: "C",
     exp: `【題意】那個偏遠村落的人靠打獵和 ____ 的農業養活自己，完全不用現代農法。
【理由】後句說沒有現代農業方法，所以是原始的 primitive。
【其他選項】universal 普遍的、全世界的；splendid 極好的；courteous 有禮貌的。
【單字】remote：偏遠的。engage in：從事。`},
    // 14
    {sec: "詞彙題", q: "The government issued a travel ____ for Taiwanese in response to the outbreak of civil war in Syria.",
     opts: ["alert", "monument", "exit", "circulation"], ans: "A",
     exp: `【題意】因為敘利亞爆發內戰，政府對台灣人發布旅遊 ____。
【理由】戰爭有危險，政府發布的是旅遊警示 travel alert。
【其他選項】monument 紀念碑；exit 出口；circulation 循環、流通。
【單字】issue：發布。outbreak：爆發。civil war：內戰。`},
    // 15
    {sec: "詞彙題", q: "The baby panda Yuan Zai at the Taipei Zoo was separated from her mother because of a minor injury that occurred during her birth. She was ____ by zookeepers for a while.",
     opts: ["departed", "jailed", "tended", "captured"], ans: "C",
     exp: `【題意】大貓熊圓仔出生時受了點小傷，和媽媽分開，有一段時間由保育員 ____。
【理由】受傷的幼獸需要人照顧，tend 是「照料」。
【其他選項】departed 離開；jailed 關進監獄；captured 捕捉（圓仔本來就在動物園出生，不需要捕捉）。
【單字】separate：分開。zookeeper：動物園管理員。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["Amazing", "Smiling", "Deciding", "Praying"], ans: "B",
     exp: `【理由】後面是那個人稱讚家鄉人的話，語氣開心，Smiling（微笑著）最合理，也和第二位旅人的 frowning（皺眉）形成對比。
【其他選項】
・Amazing：是「令人驚奇的」，指讓別人感到驚奇，不能用來描述這個人回答時的神情。
・Deciding：「決定著」，後面沒有要決定的事。
・Praying：「祈禱著」，和回答問題無關。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["At", "By", "For", "Into"], ans: "A",
     exp: `【理由】At this 是「聽到這話、於是」，表示伊索聽完後的反應。
【其他選項】
・By：By this 多指「藉此」或「到這時」，不表示聽到後回應。
・For：For this 是「為此」，說的是原因或目的；伊索是聽完回答後接話，不是在交代原因。
・Into：「進入」，不能這樣接 this。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["a", "the", "other", "another"], ans: "D",
     exp: `【理由】前面已經有一位旅人來問過（a traveler asked him），幾小時後來的是第二位，下一句也說他 too（也）停下來問同樣的問題，所以用 another（又一位、另一位）。
【其他選項】
・a：文法上可以接 traveler，但只表示「有一位旅人」，沒有點出和前一位的關係；這裡要和前一位對照，another 才貼切。
・the：指特定、已知的那一位，但這是新出現的人。
・other：other 後面接單數可數名詞時，前面要有 the 等限定詞。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["Again", "Indeed", "Together", "Moreover"], ans: "A",
     exp: `【理由】伊索「再一次」提出同樣的要求，用 Again。
【其他選項】
・Indeed：「的確」，用來加強前面的說法。
・Together：「一起」，只有伊索一人提問。
・Moreover：「此外」，用來補充新的一點，但這裡是重複同一件事。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["brave", "lonely", "mean", "skinny"], ans: "C",
     exp: `【理由】空格和 unfriendly、vicious 並列，都是負面性格，mean 在這裡是「刻薄的、壞心的」。
【其他選項】
・brave：「勇敢的」是稱讚。
・lonely：「寂寞的」不是罵人的壞性格。
・skinny：「很瘦的」是外表，不是性格。
【單字】vicious：惡毒的。frown：皺眉。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["situations", "descriptions", "translations", "calculations"], ans: "B",
     exp: `【理由】吸引遊客的是作家對古老冰川的「描寫」descriptions，前句的 depicted（描繪）就是提示。
【其他選項】
・situations：「情況」，不能表示作家寫下的景象。
・translations：「翻譯」，海明威並不是在翻譯冰川。
・calculations：「計算」，小說不是在計算。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["operate", "expand", "recover", "vanish"], ans: "D",
     exp: `【理由】下文說雪和冰川會融化消失，所以這個觀光景點很快會 vanish（消失）。
【其他選項】
・operate：「運作」，和融化無關。
・expand：「擴大」，和消失相反。
・recover：「恢復」，文章說情況正在惡化。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["capable", "ready", "likely", "horrible"], ans: "C",
     exp: `【理由】be likely to 是「很可能會」，用來做預測。
【其他選項】
・capable：用法是 capable of，不接 to。
・ready：「準備好」，用來說有意願或準備，雪不會「準備好」消失。
・horrible：「可怕的」，接 to disappear 不通。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["Among", "Besides", "Inside", "Without"], ans: "D",
     exp: `【理由】沒有山頂的雪，山下的動植物就得不到足夠水分，所以是 Without。
【其他選項】
・Among：「在…之中」，後面通常接複數名詞或群體；the snow 是不可數名詞，而且「在積雪之中」說不出缺水的條件。
・Besides：「除了…之外還有」，表示雪仍然存在。
・Inside：「在…裡面」，和缺水的因果無關。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["thus", "just", "instead", "otherwise"], ans: "A",
     exp: `【理由】前面說沒有雪會缺水，接著說升溫「因此」威脅這個山區的生態，用 thus。
【其他選項】
・just：「只是、剛剛」，會把嚴重的威脅說得很輕或像剛發生的一次事件。
・instead：「反而」，但前後是同一方向，沒有相反。
・otherwise：「否則」，升溫已是事實，不是假設的相反情況。
【單字】glacier：冰川。ecosystem：生態系。moisture：濕氣。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["conveyed", "examined", "solved", "implied"], ans: "B",
     exp: `【理由】做決定前要「仔細檢視」各個因素，examined 是「審查、檢視」，和 thoroughly（徹底地）搭配。
【其他選項】
・conveyed：「傳達」，重點不是把因素告訴別人。
・solved：「解決」，因素是拿來考慮的，不是拿來解答的。
・implied：「暗示」，是不明說地表達意思；下決定的人是要考量這些因素，不是暗示它們。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["whoever", "because", "whether", "rather"], ans: "C",
     exp: `【理由】whether they are A, B, or C 是「不論他們是 A、B 還是 C」。
【其他選項】
・whoever：「無論是誰」，可以說 whoever they are；但這裡 they are 後面已經接了 executives、experts、ordinary people 當補語，whoever 在子句中沒有位置。
・because：「因為」，身分是主管或專家並不是想得不周全的原因。
・rather：「寧可、相當」，是副詞，不能引導這個子句。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["set out", "turn out", "put into practice", "take into account"], ans: "D",
     exp: `【理由】很少人能在短時間內把所有可能結果都「考慮進去」：take into account。
【其他選項】
・set out：「出發、著手」，也可指「有條理地陳述、列出」；但本句談的是下決定前把各種可能的結果想進去，不是把它們寫出或說明清楚。
・turn out：「結果是、生產」，本句要說的是能不能「考量到」各種可能結果，不是「生產」出結果。
・put into practice：「付諸實行」，不可能把所有可能結果都實行。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["However", "Furthermore", "Conditionally", "Similarly"], ans: "A",
     exp: `【理由】前句說他們努力事先考慮周全，後句說常常沒想完就下決定，前後轉折，用 However。
【其他選項】
・Furthermore：「而且」，用在同方向的補充。
・Conditionally：「有條件地」，不是連接前後句的詞。
・Similarly：「同樣地」，但前後兩句意思相反。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["though", "unless", "once", "even"], ans: "C",
     exp: `【理由】once 是「一旦」：一旦形成看法，之後的思考多半只在找支持。
【其他選項】
・though：「雖然」，前後沒有讓步關係。
・unless：「除非」，意思會變成沒形成看法時才找支持，不通。
・even：是副詞，不能單獨引導子句。
【單字】encounter：遇到。decisive：果決的。beforehand：事先。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "I",
     exp: `【理由】show respect for 是「對…表示敬意」，後面接所愛或敬佩的親人。
【單字】hand down：傳下來。admire：敬佩。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "F",
     exp: `【理由】a tradition of 後面接動名詞；pass down A to B 是「把 A 傳給 B」。
【單字】first born：長子、頭胎的。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "E",
     exp: `【理由】keep a family surname going 是「讓家族的姓氏延續下去」，keep＋受詞＋V-ing。
【單字】maiden name：婚前的本姓。given name：名字（不含姓）。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "H",
     exp: `【理由】後面舉的例子是聖經人名和基督教美德，所以扮演重要角色的是宗教 religion。
【單字】Bible：聖經。symbolize：象徵。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "D",
     exp: `【理由】names involving things of beauty 是「和美好事物有關的名字」，用現在分詞修飾 names。
【單字】be fond of：喜愛。favor：偏愛。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "B",
     exp: `【理由】花草名「屬於」這一類：fall into this category。
【單字】category：類別。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "C",
     exp: `【理由】have a great impact on 是「對…有很大的影響」。
【單字】media：媒體。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "A",
     exp: `【理由】be drawn to 是「被…吸引」，指很喜歡書裡或影集裡的角色。
【單字】character：角色。adopt：採用。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "J",
     exp: `【理由】空格和 distinctive（與眾不同的）用 and 並列，又呼應前面的 unusual，所以是 unique（獨特的）。
【單字】distinctive：有特色的。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "G",
     exp: `【理由】regardless of 是「不管、不顧」：只因喜歡發音，不管意義、來源或流行度。
【單字】origin：起源。popularity：受歡迎程度。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "What is the passage mainly about?",
     opts: ["The life of black people in the U.S.", "The life of an African American writer.", "The history of African American culture.", "The history of the Nobel Prize in Literature."], ans: "B",
     exp: `【理由】全文依時間順序寫她的成長、婚姻、寫作和得獎，主題是一位非裔美國作家的生平。
【其他選項】
・「black people in the U.S.」：全文主角是一個人，不是美國黑人整體的生活。
・「history of African American culture」：文化只是她作品的題材，文章沒有敘述文化史。
・「history of the Nobel Prize」：諾貝爾獎只在最後提到她得獎。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "Why did Morrison join the writers’ group?",
     opts: ["She wanted to publish [i]The Bluest Eye[/i].", "She wanted to fight racial discrimination.", "She wanted to be a professional writer.", "She wanted to get away from her unhappy marriage."], ans: "D",
     exp: `【理由】第二段說婚姻開始失敗，她為了暫時逃避（a temporary escape）而加入。
【其他選項】
・「publish The Bluest Eye」：加入時還沒有這個故事，是在小組裡才寫的。
・「fight racial discrimination」：文章沒有把加入小組和反歧視連在一起，原因是婚姻。
・「be a professional writer」：她寫完就收起來，以為到此為止。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "According to the passage, what is one of the themes in Morrison’s works?",
     opts: ["A search for African American values.", "Divorced black women in American society.", "Songs and stories of African Americans in Ohio.", "History of African Americans from the 1970s through the 1990s."], ans: "A",
     exp: `【理由】最後一段舉《所羅門之歌》為例，寫一名非裔男子在自身文化中尋找認同，這就是對非裔美國人價值的追尋。
【其他選項】
・「Divorced black women」：離婚是她本人的經歷，文章沒說是作品主題。
・「Songs and stories ... in Ohio」：歌謠故事是影響她文筆的成長背景，不是作品主題。
・「from the 1970s through the 1990s」：那是她出版小說的年代，作品寫的是非裔美國人的過去。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following statements is true about Toni Morrison?",
     opts: ["She has been writing a lot since her adolescent years.", "She suffered from severe racial discrimination in her family.", "What she wrote in her novels are true stories of African Americans.", "No African American woman ever received a Nobel Prize in Literature before her."], ans: "D",
     exp: `【理由】文末說她是第一位獲得諾貝爾文學獎的非裔美國女性，代表在她之前沒有非裔美國女性得過諾貝爾文學獎。
【其他選項】
・「since her adolescent years」：她是婚姻出問題後才在小組寫故事，離婚後才專心寫作。
・「discrimination in her family」：家庭生活很快樂，歧視是在社會上。
・「true stories」：她用想像力擴寫童年記憶，是小說，不是真實紀錄。
【單字】dust off：拿出擱置很久的東西。draw on：取材自。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "What does Zeke Emanuel have in mind when saying “What did Mom put in the cereal?”",
     opts: ["The secret to bringing up successful kids.", "The recipe for a breakfast food.", "The difference among the brothers.", "The questions from his kids."], ans: "A",
     exp: `【理由】問題「媽媽在麥片裡加了什麼」後面接著說三兄弟在不同領域都成功。大家真正想問的是：怎麼養出這麼成功的孩子。
【其他選項】
・「recipe for a breakfast food」：只看字面，這是比喻，不是真的問食譜。
・「difference among the brothers」：重點是三人都成功的原因，不是彼此哪裡不同。
・「questions from his kids」：提問的是外界大眾，孩子是他寫故事的對象。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "What does Zeke Emanuel think of the modern conveniences mentioned in the interview?",
     opts: ["Better late than never.", "Practice makes perfect.", "One can live without many of them.", "They are great inventions."], ans: "C",
     exp: `【理由】他沒有電視和車、不用 Facebook 和 Twitter，手機也很慶幸減到兩支，可見很多現代便利品沒有也能過活。
【其他選項】
・「Better late than never」：意思是「晚做總比不做好」，他並沒有打算之後補買。
・「Practice makes perfect」：「熟能生巧」和這些產品無關。
・「great inventions」：他刻意少用，沒有稱讚它們。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "According to Zeke Emanuel, which of the following is a reason for the brothers’ success?",
     opts: ["They defend themselves by attacking others.", "They learn a lot from great people’s quotes.", "They are committed to glorifying their parents.", "They keep moving forward even after a big success."], ans: "D",
     exp: `【理由】他說的第二點是 never rest on the last victory，也就是大成功後仍繼續前進。
【其他選項】
・「attacking others」：父親說的「進攻是最好的防守」，他接著解釋是不放棄，不是攻擊別人。
・「great people's quotes」：put success in quotes 是把「成功」加上引號，表示保留，和名言無關。
・「glorifying their parents」：他提到父母是因為受到影響，不是為了歌頌他們。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following best summarizes Zeke Emanuel’s response to the last question?",
     opts: ["The brothers look forward to a family trip on a cruise.", "Nothing much will change in the near future for them.", "Higher positions and more power will be their goals.", "None of the brothers will go to the beach."], ans: "B",
     exp: `【理由】他說 Ari 還經營同一家公司、Rahm 仍是市長、自己繼續做學者，表示近期沒什麼大改變。
【其他選項】
・「family trip on a cruise」：他保證沒有人會去搭郵輪。
・「Higher positions and more power」：他預測的都是維持現職。
・「None of the brothers will go to the beach」：海灘只是舉例說他們不會閒著享樂，不能概括整段回答。
【單字】bioethicist：生命倫理學家。admonition：告誡。jot：匆匆記下。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "What does the word “[b]cash-strapped[/b]” in the second paragraph mean?",
     opts: ["Making a lot of money.", "Being short of money.", "Being careful with money.", "Spending little money."], ans: "B",
     exp: `【理由】前面說這些課程免費，對 cash-strapped 的學生是好消息，可見是「缺錢的」。
【其他選項】
・「Making a lot of money」：很會賺錢的人不會特別因為免費而受惠，意思相反。
・「careful with money」：謹慎用錢是習慣，這個詞講的是手頭拮据。
・「Spending little money」：花得少不代表沒錢。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following is [b]NOT[/b] one of the features of MOOCs?",
     opts: ["It is free to take the courses.", "Many courses are offered by famous universities.", "Most courses address artificial intelligence.", "Many students can take the course at the same time."], ans: "C",
     exp: `【理由】題目問「不是」特色的。人工智慧課只是第一個引起風潮的例子，文章沒說多數課程都是人工智慧。
【其他選項】
・「free to take」：第二段明說課程免費，是特色。
・「famous universities」：文中說許多由名校教授授課，是特色。
・「at the same time」：文中說可讓數十萬人同時修課，是特色。
【單字】prestigious：有聲望的。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "What is the second paragraph mainly about?",
     opts: ["The impact of MOOCs.", "The goal of MOOCs.", "The size of MOOC classes.", "The cost of MOOC courses."], ans: "A",
     exp: `【理由】第二段講 MOOC 興起後如何撼動高等教育，例如大學數量可能大減、對缺錢學生有利，主旨是它的影響。
【其他選項】
・「goal」：課程的目標寫在第一段第一句。
・「size」：人數多只是其中一項細節。
・「cost」：免費也只是段落後半的一點。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following is a problem of MOOCs mentioned in the passage?",
     opts: ["The disappearance of traditional course materials.", "The limited number of courses offered around the world.", "The overreliance on professors from prestigious universities.", "The lack of social interaction among students and professors."], ans: "D",
     exp: `【理由】最後一段批評者說無法取代教授和學生的真正對話，線上學生也會錯過大學的社交面向。
【其他選項】
・「disappearance of traditional course materials」：第一段說傳統教材仍然有，另外再加上討論區。
・「limited number of courses」：文章沒有說課程數量太少。
・「overreliance on professors」：名校教授授課被當成吸引人的地方，不是問題。
【單字】enrollment：註冊人數。minority：少數族群。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following statements is true about V2V?",
     opts: ["V2V communication has been very well developed.", "Through V2V, drivers can chat with each other on the road.", "V2V is designed to decrease crashes by keeping safe distances.", "Through V2V, a car can warn cyclists nearby of its approach."], ans: "C",
     exp: `【理由】V2V 是用來幫助減少事故，做法是傳送資訊讓車與車保持安全距離。
【其他選項】
・「very well developed」：文章說它還在發展、測試中。
・「drivers can chat」：傳的是位置、速度、方向，不是讓駕駛聊天。
・「warn cyclists」：文中只說車與車之間，沒提到自行車。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "What does “[b]infrastructure[/b]” in Vehicle-to-Infrastructure refer to?",
     opts: ["Traffic facilities and information systems.", "The basic structure of roads and bridges.", "Knowledge and regulations about safe driving.", "The traffic department of the government."], ans: "A",
     exp: `【理由】V2I 是車輛和路標、號誌溝通，也向交通管理系統要資訊，所以指交通設施和資訊系統。
【其他選項】
・「roads and bridges」：文中的對象是號誌和資訊系統，不是道路橋梁的結構。
・「Knowledge and regulations」：知識和法規無法和車輛傳訊號。
・「traffic department」：是系統和設備，不是政府部門。
【單字】infrastructure：基礎設施。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following is [b]NOT[/b] a potential benefit of driverless cars?",
     opts: ["The elderly will become more mobile.", "“Drivers” can sleep in cars all the way to work.", "People can race cars to their heart’s content.", "A blind man can get into a car and travel safely."], ans: "C",
     exp: `【理由】題目問「不是」好處的。文章說年輕人魯莽的手腳不會再碰方向盤和油門，所以不能盡情飆車。
【其他選項】
・「elderly ... more mobile」：文中說老人可重新自由行動。
・「sleep in cars」：文中說通勤者可多出時間休息。
・「blind man」：Google 讓盲人坐原型車出門買漢堡，是文中舉的好處。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "What can be inferred from the passage?",
     opts: ["Cars will refuse to start if the driver is drunk.", "The future may be a vehicle-accident-free era.", "Everyone, including children, can afford a car.", "The production of driverless cars is still far away."], ans: "B",
     exp: `【理由】文章說 V2V 和 V2I 有機會減少約八成車禍，無人車又排除人為魯莽操作，可推論未來可能邁向沒有車禍的時代。用 may 表示只是可能。
【其他選項】
・「drunk」：全文沒提到偵測酒駕。
・「afford a car」：只談行動能力和保費，沒說人人買得起車。
・「still far away」：文中預測五年內可能上市。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
有些年輕人辭掉都市裡的高薪工作，返回家鄉種植有機蔬菜。`,
     sol: `Some young people have quit their high-paying jobs in the city and returned to their hometowns to grow organic vegetables.
可以換的寫法：well-paid jobs；quit ... to return to their hometowns；gone back to
（大考中心這一年只公布評分原則、部分詞句的譯法和常見錯誤，整句由 Claude 寫成。）`,
     exp: `【重點】
・有些年輕人：some young people。
・辭掉都市裡的高薪工作：quit their high-paying / well-paid jobs in the city。quit 的過去式和過去分詞仍是 quit。
・返回家鄉：return to / go back to their hometowns。不能寫成 backed to home：back 當動詞是「後退、支持」，不是「返回家鄉」；home 當副詞時前面也不加 to，要寫 returned home 或 went back home。
・種植有機蔬菜：grow organic vegetables，注意 vegetables 的拼法。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
藉由決心與努力，很多人成功了，不但獲利更多，還過著更健康的生活。`,
     sol: `Through determination and effort, many of them have succeeded, not only making more profit but also living a healthier life.
可以換的寫法：With／Because of determination and efforts；many people have been successful；earning more money；leading healthier lives
（大考中心這一年只公布評分原則、部分詞句的譯法和常見錯誤，整句由 Claude 寫成。）`,
     exp: `【重點】
・藉由決心與努力：through / with / because of determination and effort(s)。
・很多人成功了：many people have succeeded / have been successful。success 是名詞，successed 這個字不存在。
・不但…還…：not only … but (also) …，前後用相同的詞性或形式。
・獲利更多：make more profit / earn more money。
・過著更健康的生活：live a healthier life / lead healthier lives，注意 healthier 的拼法。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`}
  ]
});
