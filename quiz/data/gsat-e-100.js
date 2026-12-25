// 學科能力測驗 英文 100 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-100", name: "100 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["A", "B", "A", "D", "D", "C", "B", "C", "A", "A", "B", "D", "B", "C", "A", "C", "A", "A", "B", "D", "B", "B", "C", "D", "A", "D", "C", "B", "A", "D", "D", "J", "A", "E", "H", "F", "G", "C", "I", "B", "C", "C", "A", "D", "A", "D", "A", "A", "D", "D", "B", "A", "C", "D", "B", "C"],
  passages: {
    "16-20": {title: "古埃及的來世信仰", text: "When it comes to Egypt, people think of pyramids and mummies, both of which are closely related to Egyptian religious beliefs. The ancient Egyptians believed firmly in life __16__ death. When a person died, his or her soul was thought to travel to an underworld, where it __17__ a series of judgments before it could progress to a better life in the next world. For the soul to travel smoothly, the body had to __18__ unharmed. Thus, they learned how to preserve the body by drying it out, oiling and then __19__ the body in linen, before placing it in the coffin. Egyptians also built pyramids as __20__ for their kings, or pharaohs. The pyramid housed the pharaoh’s body together with priceless treasure, which would accompany him into the next world.",
      tr: "古埃及人深信死後還有生命。他們認為人死後靈魂會到冥界，經過一連串審判才能到來世過更好的生活；靈魂要順利前往，身體必須保持完好，所以他們把遺體弄乾、塗油、用亞麻布包裹後放入棺木。他們也為法老建造金字塔當陵墓，裡面放著遺體和陪他到來世的珍寶。"},
    "21-25": {title: "音樂劇 MAMMA MIA!", text: `On March 23, 1999, the musical MAMMA MIA! made its first public appearance in London. It __21__ the kind of welcome it has been getting ever since. The audience went wild. They were literally out of their seats and singing and dancing in the aisles.
MAMMA MIA! has become a __22__ entertainment phenomenon. More than 30 million people all over the world have fallen in love with the characters, the story and the music. The musical has been performed in more than nine languages, with more productions than any __23__ musical. Its worldwide popularity is mainly due to its theme music, which showcases ABBA’s timeless songs in a fresh and vital way __24__ retains the essence of both pop music and good musical theater. It has __25__ so many people that a film version was also made. To no one’s surprise, it has enjoyed similar popularity.`,
      tr: "音樂劇 MAMMA MIA! 1999 年 3 月 23 日在倫敦首演，觀眾反應熱烈，之後一直如此。它已成為全球性的娛樂現象，超過三千萬人喜愛，以九種以上語言演出，製作版本比其他音樂劇都多。受歡迎的主因是音樂，以新鮮有活力的方式呈現 ABBA 的經典歌曲。它吸引了這麼多人，所以也拍成電影，同樣大受歡迎。"},
    "26-30": {title: "水和鑽石哪個比較值錢", text: `Which is more valuable? Water or diamonds? Water is more useful to mankind than diamonds, and yet __26__ are costlier. Why? Called the diamond-water paradox, this is a classic problem posed to students of economics.
The answer has to do with supply and demand. Being a rare natural resource, diamonds are __27__ in supply. However, their demand is high because many people buy them to tell the world that they have money, __28__ as [i]conspicuous consumption[/i] in economics. In other words, the scarcity of goods is __29__ causes humans to attribute value. If we __30__ surrounded by an unending abundance of diamonds, we probably wouldn’t value them very much. Hence, diamonds carry a higher monetary value than water, even though we find more use for water.`,
      tr: "水比鑽石有用，鑽石卻比較貴，這就是經濟學上的「鑽石與水的矛盾」。答案和供需有關：鑽石稀少、供給有限，需求卻很高，因為很多人買它來向世界展示財富，經濟學稱為炫耀性消費。換句話說，稀少讓人賦予物品價值；如果鑽石多到無窮無盡，我們大概就不會那麼看重它了。"},
    "31-40": {title: "爆米花的健康問題與自製方法", text: `Popcorn is one of the snacks that rarely fail to make watching a movie more fun. However, the modern way of preparing this __31__ snack may carry an unhappy secret. Research by the U.S. government now reports that microwave popcorn may contain substances that can cause health __32__.
Researchers found that commercial popcorn companies often coat their microwave popcorn bags with a __33__ called perfluorooctanoic acid (PFOA) which has been found to cause both cancer and lung disease in laboratory animals. Making matters worse, the artificial butter substitute that generally __34__ with microwavable popcorn contains a common food-flavoring substance. This substance, according to health scientists, is __35__ for some serious lung diseases.
For an easy and __36__ alternative, nutritionists suggest that we pop our own popcorn. All that is __37__ is a large, high pot, about four tablespoons of vegetable oil and a small handful of organic popcorn kernels. When the kernels start __38__, shake the pot to let the steam escape and to let the unpopped kernels fall to the bottom. As soon as the popping slows down, __39__ the pot from the stove. Then pour the popcorn into a bowl and season with a small __40__ of real butter or olive oil and natural salt. And the healthy and fun snack is ready to serve.`,
      bank: ["chemical", "amount", "popping", "popular", "comes", "healthy", "needed", "responsible", "remove", "problems"],
      tr: "爆米花是看電影的好搭檔，但現代的做法可能藏著問題。美國政府的研究指出，微波爆米花可能含有危害健康的物質：紙袋常塗一種叫 PFOA 的化學物質，在實驗動物身上會引起癌症和肺病；附的人工奶油替代品含一種常見調味物質，科學家認為會引起嚴重肺病。營養學家建議自己爆：用大深鍋、植物油和有機玉米粒，爆時搖鍋，聲音變慢就離火，倒入碗中用少量真奶油或橄欖油和天然鹽調味。"},
    "41-44": {title: "關於溝通的常見錯誤觀念", text: `There is a long-held belief that when meeting someone, the more eye contact we have with the person, the better. The result is an unfortunate tendency for people making initial contact—in a job interview, for example—to stare fixedly at the other individual. However, this behavior is likely to make the interviewer feel very uncomfortable. Most of us are comfortable with eye contact lasting a few seconds. But eye contact which persists longer than that can make us nervous.
Another widely accepted belief is that powerful people in a society—often men—show their dominance over others by touching them in a variety of ways. In fact, research shows that in almost all cases, lower-status people initiate touch. Women also initiate touch more often than men do.
The belief that rapid speech and lying go together is also widespread and enduring. We react strongly—and suspiciously—to fast talk. However, the opposite is a greater cause for suspicion. Speech that is slow, because it is laced with pauses or errors, is a more reliable indicator of lying than the opposite.`,
      tr: "本文舉三個常見觀念並加以反駁：初次見面時眼神接觸愈多愈好（其實盯超過幾秒會讓人緊張）；有權勢的人（常是男性）用觸碰展現支配（研究顯示幾乎都是地位低的人先碰觸，女性也比男性常主動）；講話快和說謊有關（其實充滿停頓和錯誤的慢速說話更可能是說謊）。"},
    "45-48": {title: "大象如何分辨敵友", text: `It is easy for us to tell our friends from our enemies. But can other animals do the same? Elephants can! They can use their sense of vision and smell to tell the difference between people who pose a threat and those who do not.
In Kenya, researchers found that elephants react differently to clothing worn by men of the Maasai and Kamba ethnic groups. Young Maasai men spear animals and thus pose a threat to elephants; Kamba men are mainly farmers and are not a danger to elephants.
In an experiment conducted by animal scientists, elephants were first presented with clean clothing or clothing that had been worn for five days by either a Maasai or a Kamba man. When the elephants detected the smell of clothing worn by a Maasai man, they moved away from the smell faster and took longer to relax than when they detected the smells of either clothing worn by Kamba men or clothing that had not been worn at all.
Garment color also plays a role, though in a different way. In the same study, when the elephants saw red clothing not worn before, they reacted angrily, as red is typically worn by Maasai men. Rather than running away as they did with the smell, the elephants acted aggressively toward the red clothing.
The researchers believe that the elephants’ emotional reactions are due to their different interpretations of the smells and the sights. Smelling a potential danger means that a threat is nearby and the best thing to do is run away and hide. Seeing a potential threat without its smell means that risk is low. Therefore, instead of showing fear and running away, the elephants express their anger and become aggressive.`,
      tr: "大象能用視覺和嗅覺分辨人有沒有威脅。在肯亞，年輕的 Maasai 男子會獵捕動物，對大象有威脅；Kamba 人主要務農，不危害大象。實驗中，大象聞到 Maasai 男子穿過的衣服會更快走避、更久才放鬆；看到沒穿過的紅衣服（Maasai 人常穿紅色）則生氣並表現出攻擊性。研究者認為，聞到氣味代表危險就在附近，該逃；只看到而沒聞到代表風險低，所以表現憤怒。"},
    "49-52": {title: "一名籃球員的故事", text: `It was something she had dreamed of since she was five. Finally, after years of training and intensive workouts, Deborah Duffey was going to compete in her first high school basketball game. The goals of becoming an outstanding player and playing college ball were never far from Deborah’s mind.
The game was against Mills High School. With 1:42 minutes left in the game, Deborah’s team led by one point. A player of Mills had possession of the ball, and Deborah ran to guard against her. As Deborah shuffled sideways to block the player, her knee went out and she collapsed on the court in burning pain. Just like that, Deborah’s season was over.
After suffering the bad injury, Deborah found that, for the first time in her life, she was in a situation beyond her control. Game after game, she could do nothing but sit on the sidelines watching others play the game that she loved so much.
Injuries limited Deborah’s time on the court as she hurt her knees three more times in the next five years. She had to spend countless hours in a physical therapy clinic to receive treatment. Her frequent visits there gave her a passion and respect for the profession. And Deborah began to see a new light in her life.
Currently a senior in college, Deborah focuses on pursuing a degree in physical therapy. After she graduates, Deborah plans to use her knowledge to educate people how to best take care of their bodies and cope with the feelings of hopelessness that she remembers so well.`,
      tr: "Deborah Duffey 從五歲起就夢想打籃球，高中第一場比賽在剩 1 分 42 秒時，她側移防守時膝蓋受傷倒地，整個球季報銷，只能坐在場邊看。之後五年她膝蓋又傷了三次，常到物理治療診所，因而對這個專業產生熱情。她現在大四，攻讀物理治療，畢業後想教人照顧身體、面對無助感。"},
    "53-56": {title: "紅杉為什麼長壽", text: `Redwood trees are the tallest plants on the earth, reaching heights of up to 100 meters. They are also known for their longevity, typically 500 to 1000 years, but sometimes more than 2000 years. A hundred million years ago, in the age of dinosaurs, redwoods were common in the forests of a much more moist and tropical North America. As the climate became drier and colder, they retreated to a narrow strip along the Pacific coast of Northern California.
The trunk of redwood trees is very stout and usually forms a single straight column. It is covered with a beautiful soft, spongy bark. This bark can be pretty thick, well over two feet in the more mature trees. It gives the older trees a certain kind of protection from insects, but the main benefit is that it keeps the center of the tree intact from moderate forest fires because of its thickness. This fire resistant quality explains why the giant redwood grows to live that long. While most other types of trees are destroyed by forest fires, the giant redwood actually prospers because of them. Moderate fires will clear the ground of competing plant life, and the rising heat dries and opens the ripe cones of the redwood, releasing many thousands of seeds onto the ground below.
New trees are often produced from sprouts, little baby trees, which form at the base of the trunk. These sprouts grow slowly, nourished by the root system of the “mother” tree. When the main tree dies, the sprouts are then free to grow as full trees, forming a “[b]fairy ring[/b]” of trees around the initial tree. These trees, in turn, may give rise to more sprouts, and the cycle continues.`,
      tr: "紅杉是地球上最高的植物，高可達 100 公尺，壽命常有 500 到 1000 年，有的超過 2000 年。一億年前北美潮濕且屬熱帶氣候時紅杉很常見，氣候變乾變冷後退到北加州沿海的狹長地帶。它的樹皮很厚，可稍微防蟲，主要好處是讓樹心不受中等火勢傷害，這是它長壽的原因；火還能清除競爭植物、讓毬果打開散出種子。樹幹基部常長出幼苗，母樹死後長成大樹圍成「仙女環」。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "All the new students were given one minute to ____ introduce themselves to the whole class.",
     opts: ["briefly", "famously", "gradually", "obviously"], ans: "A",
     exp: `【題意】新生每人有一分鐘向全班 ____ 自我介紹。
【理由】只有一分鐘，所以是「簡短地」介紹：briefly。
【其他選項】famously 是「出名地」，自我介紹沒有出不出名的做法；gradually 是「逐漸地」，指慢慢一點一點變化，和限時一分鐘不合；obviously 是「明顯地」，用來表示事情很清楚，不能形容怎麼介紹自己。
【單字】introduce：介紹。`},
    // 2
    {sec: "詞彙題", q: "His dark brown jacket had holes in the elbows and had ____ to light brown, but he continued to wear it.",
     opts: ["cycled", "faded", "loosened", "divided"], ans: "B",
     exp: `【題意】他的深棕色外套手肘破了洞，顏色也 ____ 成淺棕色，但他還是繼續穿。
【理由】衣服穿久了顏色變淡，是「褪色」fade。
【其他選項】cycled 是「騎腳踏車、循環」，和外套顏色變淺無關；loosened 是「變鬆」，講鬆緊，不講顏色；divided 是「分開」，外套顏色不會分成淺棕色。
【單字】elbow：手肘。`},
    // 3
    {sec: "詞彙題", q: "Everyone in our company enjoys working with Jason. He’s got all the qualities that make a ____ partner.",
     opts: ["desirable", "comfortable", "frequent", "hostile"], ans: "A",
     exp: `【題意】公司裡大家都喜歡和 Jason 共事，他具備成為 ____ 夥伴的所有特質。
【理由】大家喜歡和他共事，表示他是「理想的、讓人想要的」夥伴：desirable。
【其他選項】comfortable 是「舒適的、自在的」，多指東西讓身體舒服或人自己覺得自在，不是用來讚美一個人工作能力和為人的字；frequent 是「頻繁的」，講次數；hostile 是「有敵意的」，和大家喜歡他相反。
【單字】quality：特質。`},
    // 4
    {sec: "詞彙題", q: "Eyes are sensitive to light. Looking at the sun ____ could damage our eyes.",
     opts: ["hardly", "specially", "totally", "directly"], ans: "D",
     exp: `【題意】眼睛對光很敏感，____ 看太陽可能傷眼睛。
【理由】「直視」太陽：look at the sun directly。
【其他選項】hardly 是「幾乎不」，幾乎不看就不會傷眼；specially 是「特地」，傷眼和是不是特地看無關；totally 是「完全地」，用來加強程度，不能形容看的方向。
【單字】sensitive：敏感的。damage：傷害。`},
    // 5
    {sec: "詞彙題", q: "We were forced to ____ our plan for the weekend picnic because of the bad weather.",
     opts: ["maintain", "record", "propose", "cancel"], ans: "D",
     exp: `【題意】因為天氣不好，我們不得不 ____ 週末野餐計畫。
【理由】天氣差只好「取消」cancel。
【其他選項】maintain 是「維持」，和天氣差、被迫改變相反；record 是「記錄」，天氣差不會逼人把計畫記下來；propose 是「提議」，計畫已經有了，壞天氣不會逼人去提議它。
【單字】be forced to：被迫。`},
    // 6
    {sec: "詞彙題", q: "Three people are running for mayor. All three ____ seem confident that they will be elected, but we won’t know until the outcome of the election is announced.",
     opts: ["particles", "receivers", "candidates", "containers"], ans: "C",
     exp: `【題意】三個人競選市長，三位 ____ 都很有信心會當選。
【理由】出來競選的人是「候選人」candidate。
【其他選項】particles 是「微粒」；receivers 是「接收者、話筒」；containers 是「容器」。三個都不是參加選舉的人。
【單字】run for：競選。outcome：結果。`},
    // 7
    {sec: "詞彙題", q: "If you ____ a traffic law, such as drinking and driving, you may not drive for some time.",
     opts: ["destroy", "violate", "attack", "invade"], ans: "B",
     exp: `【題意】如果你 ____ 交通法規，例如酒後駕車，可能有一段時間不能開車。
【理由】「違反」法律用 violate。
【其他選項】destroy 是「摧毀」實際的東西；attack 是「攻擊」；invade 是「入侵」地方。法規不能用這三個字表示沒遵守。
【單字】traffic law：交通法規。`},
    // 8
    {sec: "詞彙題", q: "Applying to college means sending in applications, writing study plans, and so on. It’s a long ____, and it makes students nervous.",
     opts: ["errand", "operation", "process", "display"], ans: "C",
     exp: `【題意】申請大學要寄申請表、寫讀書計畫等等，是個漫長的 ____，讓學生緊張。
【理由】一連串的步驟合起來是一個「過程」process。
【其他選項】errand 是「跑腿」，指出門辦的小事；operation 是「手術、操作、行動」，不指申請的一連串步驟；display 是「展示」，寄申請表、寫讀書計畫不是把東西擺出來給人看。
【單字】application：申請（表）。`},
    // 9
    {sec: "詞彙題", q: "Dr. Chu’s speech on the new energy source attracted great ____ from the audience at the conference.",
     opts: ["attention", "fortune", "solution", "influence"], ans: "A",
     exp: `【題意】朱博士關於新能源的演講引起聽眾很大的 ____。
【理由】attract attention 是固定搭配「引起注意」。
【其他選項】fortune 是「財富、運氣」，演講不會從聽眾那裡引來財富；solution 是「解決辦法」，演講不會從聽眾那裡吸引到解決辦法；influence 是「影響力」，是演講影響別人，不會說從聽眾吸引影響力。
【單字】conference：研討會。`},
    // 10
    {sec: "詞彙題", q: "Everyone in the office must attend the meeting tomorrow. There are no ____ allowed.",
     opts: ["exceptions", "additions", "divisions", "measures"], ans: "A",
     exp: `【題意】辦公室每個人明天都必須出席會議，不容許任何 ____。
【理由】「每個人都必須」，就是沒有「例外」exception。
【其他選項】additions 是「增加的人或物」；divisions 是「分割、部門」；measures 是「措施」。三者都和「誰可以不出席」無關。
【單字】attend：出席。allow：允許。`},
    // 11
    {sec: "詞彙題", q: "To make fresh lemonade, cut the lemon in half, ____ the juice into a bowl, and then add as much water and sugar as you like.",
     opts: ["decrease", "squeeze", "freeze", "cease"], ans: "B",
     exp: `【題意】做新鮮檸檬汁：把檸檬切半，把汁 ____ 到碗裡，再加水和糖。
【理由】檸檬汁要用手「擠」出來：squeeze。
【其他選項】decrease 是「減少」；freeze 是「冷凍」；cease 是「停止」。三個字都沒辦法把汁弄進碗裡。
【單字】lemonade：檸檬水。in half：成兩半。`},
    // 12
    {sec: "詞彙題", q: "Buddhism is the ____ religion in Thailand, with 90% of the total population identified as Buddhists.",
     opts: ["racial", "competitive", "modest", "dominant"], ans: "D",
     exp: `【題意】佛教是泰國 ____ 宗教，全國人口有九成是佛教徒。
【理由】九成的人信，是占「主要、優勢」地位的宗教：dominant。
【其他選項】racial 是「種族的」，九成人口信仰講的是人數多寡，不是種族；competitive 是「競爭的、好競爭的」，九成人口信佛教講的是占多數，不是在和誰競爭；modest 是「謙虛的、不大的」，和九成這麼高的比例相反。
【單字】identify as：認定為（be identified as 是「被認定為」）。`},
    // 13
    {sec: "詞彙題", q: "When I open a book, I look first at the table of ____ to get a general idea of the book and to see which chapters I might be interested in reading.",
     opts: ["contracts", "contents", "contests", "contacts"], ans: "B",
     exp: `【題意】打開書時，我先看 ____，了解大概內容和哪些章節可能有興趣。
【理由】書的「目錄」是 table of contents。
【其他選項】contracts 是「合約」；contests 是「比賽」；contacts 是「聯絡人、接觸」。都不是列出章節的東西。
【單字】chapter：章節。`},
    // 14
    {sec: "詞彙題", q: "The children were so ____ to see the clown appear on stage that they laughed, screamed, and clapped their hands happily.",
     opts: ["admirable", "fearful", "delighted", "intense"], ans: "C",
     exp: `【題意】孩子們看到小丑上台非常 ____，又笑又叫又拍手。
【理由】又笑又拍手表示很「開心」：delighted。
【其他選項】admirable 是「令人欽佩的」，形容值得稱讚的人或行為，不是孩子的心情；fearful 是「害怕的」，和開心拍手相反；intense 是「強烈的」，多形容感覺或活動，不說 be intense to see。
【單字】clown：小丑。clap：拍手。`},
    // 15
    {sec: "詞彙題", q: "Typhoon Maggie brought to I-lan County a huge amount of rainfall, much greater than the ____ rainfall of the season in the area.",
     opts: ["average", "considerate", "promising", "enjoyable"], ans: "A",
     exp: `【題意】颱風帶給宜蘭大量雨水，遠多於該地這一季的 ____ 雨量。
【理由】比較的基準是往年的「平均」雨量：average rainfall。
【其他選項】considerate 是「體貼的」，形容人；promising 是「有前途的」；enjoyable 是「令人愉快的」。三者都不能當雨量多寡的比較標準。
【單字】rainfall：降雨量。county：縣。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["for", "by", "after", "into"], ans: "C",
     exp: `【理由】life after death 是「死後的生命」。下一句講人死後靈魂的去處，正是在說明這件事。
【其他選項】for 是「為了」；by 是「藉著、在…之前」；into 是「進入」。接上 death 都沒有「死後」的意思。
【單字】firmly：堅定地。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["went through", "made up", "changed into", "turned out"], ans: "A",
     exp: `【理由】go through 是「經歷」：靈魂要經歷一連串審判。
【其他選項】made up 是「編造、組成」，靈魂不會編造或組成審判；changed into 是「變成」，靈魂不是變成審判；turned out 是「結果是」，不能接「一連串審判」當受詞來表示經歷。
【單字】underworld：冥界。judgment：審判。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["remain", "remind", "repair", "replace"], ans: "A",
     exp: `【理由】remain 後面可接形容詞，表示「保持某狀態」：remain unharmed 是保持完好。
【其他選項】remind 是「提醒」；repair 是「修理」；replace 是「取代」。這三個都是要接受詞的動作，不能直接接 unharmed 表示維持原狀。
【單字】unharmed：未受損的。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["wrapped", "wrapping", "to wrap", "being wrapped"], ans: "B",
     exp: `【理由】前面是 by drying it out, oiling and then …，三個動作並列都在 by 後面，要用同樣的 V-ing：wrapping。
【其他選項】wrapped 是過去式或過去分詞，和 drying、oiling 形式不一致；to wrap 是不定詞，不能和 V-ing 並列；being wrapped 是被動，但後面接受詞 the body，是「包裹遺體」，要用主動。
【單字】linen：亞麻布。coffin：棺木。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["galleries", "landmarks", "companies", "tombs"], ans: "D",
     exp: `【理由】金字塔裡放法老的遺體和陪葬品，是法老的「陵墓」tomb。
【其他選項】galleries 是「畫廊」，給人參觀展品；landmarks 是「地標」，金字塔現在是地標，但當初蓋來是為了安放遺體；companies 是「公司、同伴」，金字塔是建築物，不是為法老蓋的公司或同伴。
【單字】pharaoh：法老。priceless：無價的。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["is given", "was given", "has given", "had given"], ans: "B",
     exp: `【理由】主詞 It 是音樂劇，歡迎是它「得到」的，要用被動；首演是 1999 年的事，用過去式：was given。
【其他選項】is given 是現在式，和過去的首演時間不合；has given、had given 都是主動，變成音樂劇把歡迎給別人。
【單字】literally：真的、確實地。aisle：走道。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["worthy", "global", "sticky", "physical"], ans: "B",
     exp: `【理由】後面說全世界三千多萬人喜愛它，所以是「全球性的」現象：global。
【其他選項】worthy 是「值得的」，通常要說值得什麼；sticky 是「黏的」，不能用來形容受歡迎的娛樂現象；physical 是「身體的、物質的」，和全球觀眾無關。
【單字】phenomenon：現象。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["one", "thing", "other", "else"], ans: "C",
     exp: `【理由】any other + 單數名詞用來比較「任何其他的」：比其他任何音樂劇有更多製作版本。它自己也是音樂劇，比較時要加 other 排除自己。
【其他選項】one、thing 放在 any 和 musical 中間都不成文法；else 要放在 anyone、anything 這類字後面，不能放在名詞前。
【單字】production：（劇的）製作版本。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["how", "what", "where", "that"], ans: "D",
     exp: `【理由】空格引導形容詞子句修飾 a fresh and vital way，子句裡缺主詞（retains 前面沒有主詞），用關係代名詞 that。
【其他選項】how 和 the way 的用法重複，也不能當主詞；what 本身包含先行詞，前面已有 way；where 是表地點的關係副詞，不能當主詞。
【單字】retain：保留。essence：精髓。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["appealed to", "presented with", "resulted in", "brought about"], ans: "A",
     exp: `【理由】appeal to 是「吸引」：它吸引了很多人，所以拍成電影。
【其他選項】presented with 要說 present 某人 with 某物，而且意思是「贈送」；resulted in 和 brought about 都是「導致」，後面接結果事件，說導致這麼多人意思不通。
【單字】showcase：展現。version：版本。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["the above", "the former", "the following", "the latter"], ans: "D",
     exp: `【理由】句子前半先提 Water 再提 diamonds，「後者」the latter 指鑽石，和 are costlier 相合。
【其他選項】the former 是「前者」，指水，水比較貴就和事實相反；the above 是「以上所述」，沒指明是哪一個；the following 是「以下所述」，後面沒有列出東西。
【單字】costly：昂貴的。paradox：矛盾、悖論。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["traded", "weakened", "limited", "noticed"], ans: "C",
     exp: `【理由】鑽石是稀有資源，所以供給「有限」：limited in supply。
【其他選項】traded 是「被交易」；weakened 是「被削弱」；noticed 是「被注意到」。三者接 in supply 都沒辦法說明「稀有」。
【單字】supply and demand：供給與需求。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["term", "termed", "terms", "was termed"], ans: "B",
     exp: `【理由】逗號後是分詞片語，補充說明這種行為「被稱為」炫耀性消費：(which is) termed as …。
【其他選項】term、terms 是原形或現在式，前面已有完整句子，不能再直接接一個動詞；was termed 是完整的動詞形式，沒有連接詞就接不上前面的句子。
【單字】conspicuous consumption：炫耀性消費。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["what", "which", "why", "how"], ans: "A",
     exp: `【理由】the scarcity of goods is what causes … 是「物品稀少正是讓人賦予價值的原因」。what 當 causes 的主詞，也引導子句作 is 的補語。
【其他選項】which 需要有先行詞或指某個範圍中的哪一個，這裡沒有；why、how 是副詞，不能當 causes 的主詞。
【單字】scarcity：稀少。attribute value：賦予價值。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["be", "being", "to be", "were"], ans: "D",
     exp: `【理由】和事實相反的假設：實際上鑽石並不多，所以 if 子句用過去式，be 動詞用 were，搭配主要子句的 wouldn’t。
【其他選項】be 是原形，不能在 if 子句當這個假設的動詞；being、to be 不是完整動詞，we 後面會沒有動詞。
【單字】abundance：大量。monetary：金錢的。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "D",
     exp: `【理由】爆米花讓看電影更有趣，是很「受歡迎的」零食：popular。
【單字】snack：零食。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "J",
     exp: `【理由】health problems 是「健康問題」。物質 cause 的是問題，要用名詞。
【單字】substance：物質。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "A",
     exp: `【理由】紙袋上塗的是一種叫 PFOA（全氟辛酸）的「化學物質」：a chemical。
【單字】coat：塗上一層。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "E",
     exp: `【理由】come with 是「附帶」：微波爆米花通常附有人工奶油替代品。主詞是單數，用 comes。
【單字】substitute：替代品。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "H",
     exp: `【理由】be responsible for 是「是…的原因」：這種物質是某些嚴重肺病的元兇。
【單字】flavoring：調味用的。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "F",
     exp: `【理由】和有害的微波爆米花相對，要找簡單又「健康的」替代做法：healthy。空格和 easy 用 and 連接，要用形容詞。
【單字】alternative：替代選擇。nutritionist：營養師。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "G",
     exp: `【理由】All that is needed is … 是「需要的只有…」。
【單字】tablespoon：大匙。kernel：玉米粒。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "C",
     exp: `【理由】start 後接 V-ing：玉米粒開始「爆開」popping。
【單字】steam：蒸氣。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "I",
     exp: `【理由】這裡是祈使句，需要原形動詞：把鍋子從爐上「移開」remove … from。
【單字】stove：爐子。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "B",
     exp: `【理由】a small amount of 是「少量的」。
【單字】season：調味。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following statements is true according to the passage?",
     opts: ["Rapid speech without mistakes is a reliable sign of intelligence.", "Women often play a more dominant role than men in a community.", "Speaking slowly is more often a sign of lying than speaking quickly.", "Touching tends to be initiated first by people of higher social positions."], ans: "C",
     exp: `【題意】根據本文，哪個敘述正確？
【理由】最後一段說，夾雜停頓和錯誤的慢速說話，比快速說話更能可靠地指出說謊。
【其他選項】
・「Rapid speech without mistakes … intelligence」：文章談的是說話速度和說謊的關係，沒有用它判斷聰明才智。
・「Women often play a more dominant role」：文中只說女性比男性常主動觸碰，而主動觸碰的多是地位較低的人，推不出女性更有支配力。
・「initiated first by people of higher social positions」：和原文相反，幾乎都是地位較低的人先主動。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "What is true about fixing your eyes on a person when you first meet him/her?",
     opts: ["Fixing your eyes on the person will make him/her feel at ease.", "It is more polite to fix your eyes on him/her as long as you can.", "Most people feel uneasy to have eye contact for over a few seconds.", "It doesn’t make a difference whether you fix your eyes on him/her or not."], ans: "C",
     exp: `【題意】初次見面時盯著對方看，哪個敘述正確？
【理由】第一段說眼神接觸幾秒大多數人覺得自在，超過就會緊張。
【其他選項】
・「make him/her feel at ease」：原文說死盯著看很可能讓面試官非常不自在。
・「more polite … as long as you can」：這是文章要糾正的舊觀念，看太久反而讓人緊張。
・「doesn’t make a difference」：看幾秒和看很久，對方感受不同，所以有差別。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following is [b]NOT[/b] discussed in the passage?",
     opts: ["Facial expressions.", "Physical contact.", "Rate of speech.", "Eye contact."], ans: "A",
     exp: `【題意】哪一項本文「沒有」討論？
【理由】全文談眼神接觸、肢體觸碰和說話速度，沒有談臉部表情。
【其他選項】
・「Physical contact」：第二段談觸碰。
・「Rate of speech」：第三段談說話快慢。
・「Eye contact」：第一段談眼神接觸。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "What is the main idea of the passage?",
     opts: ["People have an instinct for interpreting non-verbal communication.", "We should not judge the intention of a person by his body language.", "A good knowledge of body language is essential for successful communication.", "Common beliefs about verbal and non-verbal communication are not always correct."], ans: "D",
     exp: `【題意】本文主旨是什麼？
【理由】三段都是先提一個大家相信的觀念，再說事實不是那樣，涵蓋語言和非語言溝通。
【其他選項】
・「an instinct for interpreting」：文章沒有說人天生就會解讀，反而指出大家常解讀錯。
・「should not judge the intention … by his body language」：作者沒有要人完全不看肢體語言，而且說話速度是語言方面，這句也沒涵蓋。
・「essential for successful communication」：文章重點是破除錯誤觀念，沒有主張肢體語言知識是溝通成功的必要條件。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "According to the passage, which of the following statements is true about Kamba and Maasai people?",
     opts: ["Maasai people are a threat to elephants.", "Kamba people raise elephants for farming.", "Both Kamba and Maasai people are elephant hunters.", "Both Kamba and Maasai people traditionally wear red clothing."], ans: "A",
     exp: `【題意】關於 Kamba 人和 Maasai 人，哪個敘述正確？
【理由】第二段說年輕的 Maasai 男子用矛刺動物，對大象構成威脅。
【其他選項】
・「raise elephants for farming」：Kamba 人是農夫，文中沒說他們養大象。
・「Both … are elephant hunters」：Kamba 人不危害大象。
・「Both … wear red clothing」：文中只說紅色是 Maasai 男子常穿的顏色。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "How did the elephants react to smell in the study?",
     opts: ["They attacked a man with the smell of new clothing.", "They needed time to relax when smelling something unfamiliar.", "They became anxious when they smelled Kamba-scented clothing.", "They were frightened and ran away when they smelled their enemies."], ans: "D",
     exp: `【題意】實驗中大象對氣味有什麼反應？
【理由】聞到敵人（Maasai 人）衣服的氣味，大象更快走開、更久才放鬆；末段也說聞到潛在危險時最好的做法是逃跑躲起來。
【其他選項】
・「attacked a man with the smell of new clothing」：實驗給的是衣服，不是真人，對氣味的反應也不是攻擊。
・「relax when smelling something unfamiliar」：需要較久放鬆是因為聞到 Maasai 人的氣味，不是因為陌生。
・「anxious when they smelled Kamba-scented clothing」：讓大象較緊張的是 Maasai 人的氣味，Kamba 人的反應比較輕。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "What is the main idea of this passage?",
     opts: ["Elephants use sight and smell to detect danger.", "Elephants attack people who wear red clothing.", "Scientists are now able to control elephants’ emotions.", "Some Kenyan tribes understand elephants’ emotions very well."], ans: "A",
     exp: `【題意】本文主旨是什麼？
【理由】第一段就點明大象用視覺和嗅覺分辨誰有威脅，後面的實驗都在說明這點。
【其他選項】
・「attack people who wear red clothing」：實驗只說牠們對紅色衣服有攻擊性反應，沒說攻擊穿紅衣的人，也只是一個細節。
・「control elephants’ emotions」：研究是觀察反應，不是控制情緒。
・「Kenyan tribes understand elephants’ emotions」：兩族是實驗中衣服的來源，文章沒講他們懂大象的情緒。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "What can be inferred about the elephant’s behavior from this passage?",
     opts: ["Elephants learn from their experiences.", "Elephants have sharper sense of smell than sight.", "Elephants are more intelligent than other animals.", "Elephants tend to attack rather than escape when in danger."], ans: "A",
     exp: `【題意】從本文可以推論大象的什麼行為？
【理由】本文沒有直接寫大象會學習，要自己推論。兩族中只有 Maasai 男子對大象有威脅，而大象對他們穿過的衣服氣味、甚至沒人穿過的紅衣服都有特別反應。衣服顏色本身不會傷害大象，牠們能把紅色和危險連在一起，可推知是從過去的經驗學來的。
【其他選項】
・「sharper sense of smell than sight」：文章說兩種感覺引起的反應不同，沒有比較哪個較敏銳。
・「more intelligent than other animals」：第一段問其他動物能不能分辨敵友，只舉大象為例，沒有比較聰明程度。
・「attack rather than escape when in danger」：聞到危險氣味時牠們是逃跑，只有看到而沒聞到、風險低時才表現攻擊性。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "What is the best title for this passage?",
     opts: ["A Painful Mistake", "A Great Adventure", "A Lifelong Punishment", "A New Direction in Life"], ans: "D",
     exp: `【題意】本文最好的標題是什麼？
【理由】故事從籃球夢、受傷，最後轉向物理治療，重點是人生找到「新方向」。
【其他選項】
・「A Painful Mistake」：受傷是意外，文章沒說她犯了什麼錯。
・「A Great Adventure」：文章講受傷和轉換目標，沒有冒險經歷。
・「A Lifelong Punishment」：受傷讓她發現新志向，不是一輩子的懲罰。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "How did Deborah feel when she first hurt her knee?",
     opts: ["Excited.", "Confused.", "Ashamed.", "Disappointed."], ans: "D",
     exp: `【題意】第一次膝蓋受傷時，Deborah 的感受如何？
【理由】球季結束，她一場又一場只能坐在場邊看別人打她熱愛的運動，心情是「失望」；後面也提到她記得那種無望感。
【其他選項】
・「Excited」：受傷是在期待很久的比賽中退場，不會興奮。
・「Confused」：文章描寫的是無法掌控、只能旁觀的失落，沒有寫她搞不清楚狀況。
・「Ashamed」：文章沒有寫她覺得自己做了丟臉的事。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "What is true about Deborah Duffey?",
     opts: ["She didn’t play on the court after the initial injury.", "She injured her knee when she was trying to block her opponent.", "She knew that she couldn’t be a basketball player when she was a child.", "She refused to seek professional assistance to help her recover from her injuries."], ans: "B",
     exp: `【題意】關於 Deborah，哪個敘述正確？
【理由】第二段說她側移去擋對手時，膝蓋撐不住而受傷。
【其他選項】
・「didn’t play on the court after the initial injury」：之後五年又傷了三次，原文說傷勢「限制」她上場時間，並不是完全沒再打。
・「knew that she couldn’t be a basketball player」：她從五歲就夢想打籃球，高中時仍想打大學籃球。
・「refused to seek professional assistance」：她花了無數時間在物理治療診所接受治療。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "What was the new light that Deborah saw in her life?",
     opts: ["To help people take care of their bodies.", "To become a teacher of Physical Education.", "To become an outstanding basketball player.", "To receive treatment in a physical therapy office."], ans: "A",
     exp: `【題意】Deborah 看到的人生新光芒是什麼？
【理由】末段說她攻讀物理治療，畢業後要教人如何照顧自己的身體。
【其他選項】
・「teacher of Physical Education」：她念的是物理治療（physical therapy），不是體育教學。
・「outstanding basketball player」：這是受傷前的舊目標。
・「receive treatment」：接受治療是她接觸這個專業的過程，新目標是用專業幫助別人。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "Why were redwood trees more prominent in the forests of North America millions of years ago?",
     opts: ["The trees were taller and stronger.", "The soil was softer for seeds to sprout.", "The climate was warmer and more humid.", "The temperature was lower along the Pacific coast."], ans: "C",
     exp: `【題意】幾百萬年前紅杉在北美森林為什麼比較常見？
【理由】第一段說當時北美潮濕得多、屬熱帶，後來氣候變乾變冷，紅杉才退到沿海。所以原因是氣候較溫暖潮濕。
【其他選項】
・「taller and stronger」：文章沒有說古代紅杉更高更壯。
・「soil was softer」：文章沒有提土壤軟硬影響發芽。
・「temperature was lower along the Pacific coast」：氣候變冷是紅杉減少的原因之一，方向相反。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "What does a “[b]fairy ring[/b]” in the last paragraph refer to?",
     opts: ["Circled tree trunks.", "Connected root systems.", "Insect holes around an old tree.", "Young trees surrounding a mature tree."], ans: "D",
     exp: `【題意】最後一段的 fairy ring 指什麼？
【理由】原文說幼苗在母樹死後長成大樹，在最初那棵樹周圍形成一圈樹，就是圍著老樹的年輕樹木。
【其他選項】
・「Circled tree trunks」：指的是許多棵樹排成一圈，不是樹幹本身呈圓形或被圈起來。
・「Connected root systems」：根系是供幼苗養分的東西，環是由地上的樹組成。
・「Insect holes」：文章說樹皮可防蟲，沒有蟲洞圍成環。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following is a function of the tree bark as mentioned in the passage?",
     opts: ["It allows redwood trees to bear seeds.", "It prevents redwood trees from attack by insects.", "It helps redwood trees absorb moisture in the air.", "It makes redwood trees more beautiful and appealing."], ans: "B",
     exp: `【題意】下列哪個是文章提到的樹皮功能？
【理由】第二段說樹皮讓較老的樹受到一定程度的防蟲保護。
【其他選項】
・「bear seeds」：種子來自毬果，是火的熱氣讓毬果打開。
・「absorb moisture」：文章只說樹皮柔軟像海綿、很厚，沒說它吸收空氣中的水分。
・「more beautiful and appealing」：原文說樹皮很美，但那是外觀描述，不是它的功能。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "Why do redwood trees grow to live that long according to the passage?",
     opts: ["They have heavy and straight tree trunks.", "They are properly watered and nourished.", "They are more resistant to fire damage than other trees.", "They produce many young trees to sustain their life cycle."], ans: "C",
     exp: `【題意】根據本文，紅杉為什麼能活這麼久？
【理由】第二段說耐火的特性解釋了它為何長壽：多數樹被森林大火毀掉，紅杉的厚樹皮能保護樹心。
【其他選項】
・「heavy and straight tree trunks」：樹幹粗直是外形，文章沒說它讓樹長壽。
・「properly watered and nourished」：得到根系滋養的是幼苗，和老樹的壽命無關。
・「many young trees」：幼苗讓新樹接續生長，但文章解釋單棵樹長壽用的是耐火。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
臺灣的夜市早已被認為足以代表我們的在地文化。`,
     sol: `Taiwan’s night markets have long been regarded as representing our local culture.
也可以寫：Night markets in Taiwan／The night markets in Taiwan；have already been；recognized as／considered as／known as／thought of as；as a (good) symbol of；the local culture
另一種句型：Taiwan’s night markets have long been considered／known／thought／recognized to represent our local culture.（represent 前面可加 well 或 be able to）`,
     exp: `【重點】
・臺灣的夜市：Taiwan’s night markets / night markets in Taiwan。night market 是兩個字，不要連在一起寫。
・早已被認為：have long been regarded，從以前持續到現在，用現在完成式的被動。
・足以代表：接在 regarded 後面用 as representing；接在 considered 後面用 to represent。
・我們的在地文化：our local culture，culture 不要拼成 colture。
【給分】每題 4 分，各部分獨立且各占 1 分，每個錯誤扣 0.5 分，各部分扣完為止；相同拼字錯誤只扣一次；句首未大寫或標點不妥各扣 0.5 分，只扣一次。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
每年它們都吸引了成千上萬來自不同國家的觀光客。`,
     sol: `Every year they attract hundreds and thousands of tourists from different countries.
也可以寫：Each year；the (night) markets；thousands and thousands of／hundreds and hundreds of／hundreds of thousands of／millions of／thousands of；visitors；coming from；many different／many；nations`,
     exp: `【重點】
・每年：every year / each year，year 用單數。
・它們都吸引了：they attract。這是每年都發生的事，用現在簡單式。
・成千上萬：hundreds and thousands of / thousands of，後面接複數名詞。
・來自不同國家的觀光客：tourists from different countries。country 的複數是 countries，不要寫成 countrys。
【給分】每題 4 分，各部分獨立且各占 1 分，每個錯誤扣 0.5 分，各部分扣完為止；相同拼字錯誤只扣一次；句首未大寫或標點不妥各扣 0.5 分，只扣一次。`}
  ]
});
