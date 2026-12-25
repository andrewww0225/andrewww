// 學科能力測驗 英文 107 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-107", name: "107 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["C", "A", "B", "C", "C", "B", "D", "A", "D", "B", "C", "B", "D", "A", "C", "B", "A", "C", "C", "D", "B", "D", "B", "C", "A", "A", "D", "C", "A", "B", "C", "I", "F", "G", "J", "A", "D", "B", "H", "E", "D", "A", "C", "B", "C", "A", "A", "D", "C", "A", "B", "D", "B", "D", "A", "C"],
  passages: {
    "16-20": {title: "創造力可以培養", text: `It has long been assumed that creativity is some unusual trait enjoyed by the few. However, according to a wide array of scientific and sociological research, creativity is __16__ a sign of rare genius than a natural human potential. Thus, it can be nurtured and encouraged.
It is believed that taking breaks from a problem can help __17__ a moment of insight or stimulate new ideas. Unconventional solutions can also be explored. That is why some of the most successful companies in the world, such as 3M and Google, encourage their employees to __18__ all sorts of relaxing activities, such as playing pinball and wandering about the campus. During such breaks, the mind turns inward, __19__ it can subconsciously puzzle over subtle meanings and connections.
Another way to increase creativity is to take risks. This is because many breakthroughs come up when people venture __20__ their usual routines or areas of expertise. This can be done by, for example, learning new skills or traveling to new countries.`,
      tr: "很多人以為創造力是少數人才有的特質，但研究指出它是人天生的潛能，可以培養。遇到問題時休息一下，有助於產生靈感，所以 3M、Google 等公司鼓勵員工做放鬆活動，讓大腦在潛意識中思索。另一個方法是冒險，走出平常的習慣或專業領域，例如學新技能或到沒去過的國家旅行。"},
    "21-25": {title: "用頭髮清理漏油", text: `Hair usually gets greasy when it has not been washed because it soaks up oil—hence the need for shampoo! __21__ this oil-absorbing feature might not always be so great for our hygiene, it [i]can[/i] be great for the environment.
Matter of Trust, a nonprofit organization, has an innovative solution for removing the large-scale oil spill in the Gulf of Mexico in 2010, using the ultimate renewable __22__: human hair, of which there is an unlimited supply. Since its founding in 1998, Matter of Trust has collected donations of human hair and animal fur to __23__ the thousands of oil spills that happen each year. The hair and fur are made into mats and brooms and sent to __24__ waters to absorb the oil.
Across the United States each day, 300,000 pounds of hair and fur are cut. Matter of Trust is helping organize the collection of this __25__ hair and fur through thousands of salons, pet groomers, and ranchers. Individuals can also speak to local hair stylists and pet groomers about sending in leftover hair and fur.`,
      tr: "頭髮會吸油，這對衛生不太好，對環境卻很有用。非營利組織 Matter of Trust 用人髮這種用不完的再生資源處理 2010 年墨西哥灣大漏油，也長期收集人髮和動物毛，做成墊子和掃帚送到受污染的水域吸油。美國每天剪下約 30 萬磅毛髮，該組織協助透過髮廊、寵物美容師和牧場收集，個人也可以請店家寄出剩下的毛髮。"},
    "26-30": {title: "清醒夢", text: `You must have had this kind of experience: While in the middle of a normal dream, you suddenly realize that you are dreaming. This kind of dream is called a “lucid dream.” The term “lucid” means [i]clear[/i]; lucid dreamers know that they are dreaming and __26__ they are dreaming of. It is different from daydreaming. When a person is having a lucid dream, the person’s body is __27__; when a person daydreams, his/her body is awake. Thus, daydreams are really just waking thoughts. In lucid dreams, however, we are completely immersed in the dream world.
Yet, lucid dreaming is __28__ just having a clear dream. It is your chance to play around with the extraordinary abilities buried in unused parts of your brain. __29__, it is a way for you to put the deepest areas of your brain to good use while you’re sleeping. You can be an everyday Jane Doe or John Smith while awake but a superhero while sleeping, __30__ who you are in real life. All the obstacles of reality can be set aside and you are able to accomplish tasks that you could never manage in waking reality.`,
      tr: "做夢做到一半突然發現自己在做夢，這叫「清醒夢」。做清醒夢的人知道自己在做夢，也知道夢到什麼。它和白日夢不同：清醒夢時身體在睡覺，白日夢時身體是醒著的。清醒夢不只是做了個清楚的夢，還讓人有機會運用大腦深處的能力，醒著時是平凡人，睡著時可以當超級英雄，做到現實中辦不到的事。"},
    "31-40": {title: "幸運餅乾的起源", text: `Fortune cookies, commonly served after meals at Chinese restaurants in the U.S., are characterized by a fortune, which is written on a small piece of paper tucked inside the cookie. There are several __31__ stories about the origin of the fortune cookie. None of them, however, has been proven to be entirely true.
One of these stories __32__ the cookie’s origin back to 13[sup]th[/sup]- and 14[sup]th[/sup]-century China, which was then occupied by the Mongols. According to the legend, notes of __33__ plans for a revolution to overthrow the Mongols were hidden in mooncakes that would ordinarily have been stuffed with sweet bean paste. The revolution turned out to be __34__ and eventually led to the formation of the Ming Dynasty. This story may sound highly credible, but there seems to be no solid evidence that it inspired the creation of the __35__ we know of today as fortune cookies.
Another __36__ claims that David Jung, a Chinese immigrant living in Los Angeles, created the fortune cookie in 1918. Concerned about the poor people he saw wandering near his shop, he made cookies and passed them out free on the streets. Each cookie __37__ a strip of paper inside with an inspirational Bible quotation on it.
However, the more generally accepted story is that the fortune cookie first __38__ in either 1907 or 1914 in San Francisco, created by a Japanese immigrant, Makoto Hagiwara. The fortune cookie was based on a Japanese snack, but Hagiwara sweetened the recipe to appeal to American __39__. He enclosed thank-you notes in the cookies and served them to his guests with tea. Within a few years, Chinese restaurant owners in San Francisco had copied the recipe and __40__ the thank-you notes with fortune notes. Such fortune cookies became common in Chinese restaurants in the U.S. after World War II.`,
      bank: ["account", "appeared", "competing", "contained", "replaced", "secret", "successful", "tastes", "traces", "treats"],
      tr: "美國中式餐廳餐後常附幸運餅乾，裡面夾著寫有籤詩的紙條。它的起源有幾種互相競爭的說法，都沒有被完全證實。一說源自元代中國，推翻蒙古人的密謀紙條藏在月餅裡；一說是洛杉磯的華人移民 David Jung 在 1918 年做餅乾送給窮人，裡面放聖經語錄。較多人接受的說法是日本移民萩原真在舊金山根據日本點心做出，放感謝卡招待客人，後來中餐館仿效，把感謝卡換成籤紙，二戰後普及。"},
    "41-44": {title: "白宮的歷史", text: `For more than two hundred years, the White House has stood as a symbol of the United States Presidency, the U.S. government, and the American people. In 1790, President George Washington declared that the federal government would reside in a district “not exceeding ten miles square … on the river Potomac.” As preparations began, a competition was held to find a builder of the “President’s House.” Nine proposals were submitted, and the Irish-born architect James Hoban won the gold medal for his practical and handsome design. Construction began when the first cornerstone was laid in October of 1792. Although President Washington oversaw the construction of the house, he never lived in it. It was not until 1800, when the White House was nearly completed, that its first residents, President John Adams and his wife Abigail, moved in.
American presidents can express their individual style in how they decorate the house and in how they receive the public. Thomas Jefferson held the first inaugural open house in 1805; many of those who attended the swearing-in ceremony at the U.S. Capitol simply followed him home. President Jefferson also opened the house for public tours, and it has remained open, except during wartime, ever since. In addition, Jefferson welcomed visitors to annual receptions on New Year’s Day and on the Fourth of July. Abraham Lincoln did the same, but then the inaugural crowds became far too large for the White House to accommodate comfortably, and this also created a security issue. It was not until Grover Cleveland’s first presidency that some effective crowd control measures were implemented to address the problem caused by [b]this practice[/b].
At various times in history, the White House has been known as the “President’s Palace,” the “President’s House,” and the “Executive Mansion.” President Theodore Roosevelt officially gave the White House its current name in 1901.`,
      tr: "兩百多年來白宮是美國總統、政府和人民的象徵。1790 年華盛頓決定聯邦政府的所在地，之後舉辦競圖，愛爾蘭出生的建築師 James Hoban 勝出，1792 年動工。華盛頓監督建造但沒住過，第一位住戶是 John Adams 夫婦。各任總統用布置和接待民眾展現個人風格，Jefferson 開始就職日開放參觀和定期招待會，後來人潮太多，到 Cleveland 第一任時才有效管制。白宮用過幾個名稱，1901 年 Theodore Roosevelt 正式定名。"},
    "45-48": {title: "2012 年的西尼羅熱疫情", text: `West Nile is a tropical disease that begins in birds, which pass it on to mosquitoes that then go on to infect human beings with a bite. Most people who contract West Nile do not experience any symptoms at all, but, if they do, symptoms typically develop between 3 to 14 days after a mosquito bite. About 1 in 5 persons suffers fever, headaches, and body aches, usually lasting a week or so. A far less lucky 1 in 150 experiences high fever, tremors, paralysis, and coma. Some—especially the elderly and those with weak immune systems—die.
That is what made the major outbreaks of West Nile in the U.S. in the summer of 2012 so scary. The situation was particularly bad in Dallas, Texas, where the West Nile virus killed 10 people and sickened more than 200. The city declared a state of emergency and began aerial spraying of a pesticide to kill the mosquitoes, even though residents argued that the pesticide could be more dangerous than the disease.
Why was the summer of 2012 so hospitable to the West Nile virus and the mosquitoes that carry it? Blame the weather. An extremely mild winter allowed more mosquitoes than usual to survive, while the unusually high temperatures in that scorching summer further increased their number by speeding up their life cycle. The economic crisis may have also played a role: Homeowners who were not able to pay their bank loans were forced to abandon their properties, sometimes leaving behind swimming pools that made excellent mosquito breeding grounds.
The severity of tropical diseases is also a matter of whether governments are capable—and willing—to defend their populations against infections. Dallas County was not doing some of the key things to slow the spread of West Nile, such as testing dead birds and setting mosquito traps to test for the presence of the disease. Tropical infections are thus as much related to government inaction as they are to climate.`,
      tr: "西尼羅熱由鳥傳給蚊子，蚊子再叮人傳染。多數人沒有症狀，有症狀者多在叮咬後 3 到 14 天出現，少數重症甚至死亡。2012 年夏天美國爆發大流行，德州達拉斯特別嚴重，市府宣布緊急狀態並從空中噴藥。原因包括暖冬、酷暑使蚊子大增，經濟危機下被棄置的泳池成為孳生地；政府沒有做好檢驗死鳥、設捕蚊器等工作也有關係。"},
    "49-52": {title: "海水淡化", text: `Most parts of Taiwan have access to sufficient supplies of fresh water for drinking. But fresh water can be in short supply in many [b]arid[/b] regions of the world such as Saudi Arabia, where there are limited water resources. As the world population continues to grow, shortages of fresh water will occur more often and the need for additional water supplies will become critical. Some may ask, “Since the ocean covers more than 70 percent of the Earth, why not just get drinking water from the ocean?”
To turn seawater into fresh water, we need to remove the salt in seawater, that is, to desalinate seawater. The problem is that the desalination of water requires a lot of energy. Salt dissolves very easily in water, forming strong chemical bonds, and those bonds are difficult to break. The energy and technology to desalinate water are both expensive, and this means that desalinating water can be costly.
There are environmental costs of desalination as well. Sea life can get sucked into desalination plants, killing small ocean creatures like baby fish and plankton, upsetting the food chain. Also, there is the problem of what to do with the separated salt, which is left over as a very concentrated brine. Pumping this super-salty water back into the ocean can harm local aquatic life. Reducing these impacts is possible, but it adds to the costs.
Despite the economic and environmental hurdles, desalination is becoming increasingly attractive as human beings are using up fresh water from other sources. At present, desalinating seawater is the only viable way to provide water to growing populations in rural areas of the Middle East and North Africa. Therefore, the race is on to find a cheaper, cleaner, and more energy-efficient way of desalinating seawater, and promising new findings are being reported.`,
      tr: "臺灣多數地區飲用水充足，但沙烏地阿拉伯等乾旱地區缺水，隨人口增加，缺水會更常見。要把海水變淡水必須去除鹽分，鹽溶在水中形成很強的鍵結，打斷它需要大量能量，所以成本高。淡化廠還會吸入小生物、排出高濃度鹽水，傷害海洋生態。儘管有這些障礙，淡化仍越來越受重視，大家正在找更便宜、乾淨又節能的方法，已有令人期待的新發現。"},
    "53-56": {title: "搖籃曲的作用", text: `Four millennia ago, an ancient Babylonian wrote down what is possibly the first lullaby. It is a rather threatening lullaby, in which the baby is scolded for disturbing the house god with its crying and warned of terrifying consequences. It may have got the baby to sleep, but its message is far from comforting: If he/she does not stop crying, the demon will eat him/her. This lullaby may sound more scary than sleep-inducing, yet it is true that many lullabies—including those sung today—have dark [b]undertones[/b].
Research has shown that lullabies, when used correctly, can soothe and possibly even help to heal an infant; but it is the caretaker’s voice and the rhythm and melody of the music that babies respond to, not the content of the song. Then, what is the function of the content? According to studies, some lullabies provide advice, like the Babylonian lullaby, and quite a few others offer the space to sing the unsung, say the unsayable. Lyrics to those lullabies can indeed be interpreted as a reflection of the caregiver’s emotions.
Researchers believe that a large part of the function of lullabies is to help a mother vocalize her worries and concerns. The mother’s fear of loss especially makes sense since the infant/toddler years of life are fragile ones. Since there is a special physical bond between mother and child during this period, mothers feel they can sing to their child about their own fears and anxieties. Lullabies, therefore, serve as therapy for the mother. In addition, the songs are seemingly trying to work some magic—as if, by singing, the mother is saying, “Sadness has already touched this house; no need to come by again.”`,
      tr: "四千年前巴比倫人寫下可能是最早的搖籃曲，內容是威脅哭鬧的嬰兒；直到今天很多搖籃曲也帶有陰暗的意味。研究指出搖籃曲能安撫嬰兒，但嬰兒回應的是照顧者的聲音和旋律節奏，不是歌詞。歌詞有的是給建議，有的讓人唱出說不出口的話。研究者認為它很大一部分作用是讓母親抒發擔心和害怕失去孩子的情緒，對母親有療癒效果，也像在祈求不幸別再上門。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "Mangoes are a _____ fruit here in Taiwan; most of them reach their peak of sweetness in July.",
     opts: ["mature", "usual", "seasonal", "particular"], ans: "C",
     exp: `【題意】芒果在臺灣是 ____ 水果，多數在七月最甜。
【理由】只在某個時節最好吃，就是 seasonal（季節性的）。後半句的 in July 是線索。
【其他選項】mature 成熟的（指果實長熟的狀態，不能表示這種水果有固定產季）；usual 通常的；particular 特定的、特別的。
【單字】peak：高峰。sweetness：甜度。`},
    // 2
    {sec: "詞彙題", q: "Writing term papers and giving oral reports are typical course _____ for college students.",
     opts: ["requirements", "techniques", "situations", "principles"], ans: "A",
     exp: `【題意】寫期末報告和上臺口頭報告，是大學生常見的課程 ____。
【理由】這些是修課必須完成的事，course requirements 就是「課程要求」。
【其他選項】techniques 技巧；situations 情況；principles 原則。
【單字】term paper：期末報告。oral report：口頭報告。`},
    // 3
    {sec: "詞彙題", q: "If we work hard to _____ our dreams when we are young, we will not feel that we missed out on something when we get old.",
     opts: ["distribute", "fulfill", "convince", "monitor"], ans: "B",
     exp: `【題意】年輕時努力 ____ 夢想，老了就不會覺得錯過了什麼。
【理由】和 dreams 搭配、表示「實現」的動詞是 fulfill。
【其他選項】distribute 分發；convince 說服；monitor 監看。
【單字】miss out on：錯過。`},
    // 4
    {sec: "詞彙題", q: "Few people will trust you if you continue making _____ promises and never make efforts to keep them.",
     opts: ["chilly", "liberal", "hollow", "definite"], ans: "C",
     exp: `【題意】如果你一直許下 ____ 的承諾，卻從不努力兌現，很少人會信任你。
【理由】說了卻不做的承諾是「空洞的」承諾，hollow promises。
【其他選項】chilly 寒冷的、冷淡的；liberal 開明的、大方的；definite 明確的（明確的承諾本身不會讓人失去信任）。
【單字】make efforts：努力。`},
    // 5
    {sec: "詞彙題", q: "Becky _____ her ankle while she was playing tennis last week. Now it still hurts badly.",
     opts: ["slipped", "dumped", "twisted", "recovered"], ans: "C",
     exp: `【題意】Becky 上週打網球時 ____ 腳踝，現在還很痛。
【理由】twist one's ankle 是「扭傷腳踝」。
【其他選項】slipped 滑倒（是人滑倒，不是把腳踝弄傷的說法）；dumped 丟棄；recovered 復原（和還很痛矛盾）。
【單字】ankle：腳踝。badly：嚴重地。`},
    // 6
    {sec: "詞彙題", q: "Research shows that men and women usually think differently. For example, they have quite different _____ about what marriage means in their life.",
     opts: ["decisions", "beliefs", "styles", "degrees"], ans: "B",
     exp: `【題意】研究顯示男女想法常常不同，例如對婚姻在人生中的意義有很不一樣的 ____。
【理由】對「婚姻代表什麼」的看法，是一種 beliefs（信念、看法）。
【其他選項】decisions 決定；styles 風格；degrees 程度、學位。
【單字】marriage：婚姻。`},
    // 7
    {sec: "詞彙題", q: "The new manager is very _____. For instance, the employees are given much shorter deadlines for the same tasks than before.",
     opts: ["persuasive", "tolerable", "suspicious", "demanding"], ans: "D",
     exp: `【題意】新經理非常 ____，例如同樣的工作，給員工的期限比以前短很多。
【理由】要求很多、很嚴格，就是 demanding。
【其他選項】persuasive 有說服力的；tolerable 可以忍受的；suspicious 多疑的、可疑的。
【單字】deadline：截止期限。`},
    // 8
    {sec: "詞彙題", q: "While the couple were looking _____ for their missing children, the kids were actually having fun in the woods nearby.",
     opts: ["anxiously", "precisely", "evidently", "distinctly"], ans: "A",
     exp: `【題意】那對夫妻 ____ 尋找失蹤的孩子時，孩子們其實正在附近樹林裡玩。
【理由】找不到孩子的心情是焦急的，用 anxiously（焦急地）。
【其他選項】precisely 精確地；evidently 顯然地；distinctly 清楚地。
【單字】missing：失蹤的。nearby：附近的。`},
    // 9
    {sec: "詞彙題", q: "After delivering a very powerful speech, the award winner was _____ by a group of fans asking for her signature.",
     opts: ["deposited", "reserved", "vanished", "surrounded"], ans: "D",
     exp: `【題意】發表很有力的演說後，得獎者被一群要簽名的粉絲 ____。
【理由】很多粉絲圍上來要簽名，就是 surrounded（包圍）。
【其他選項】deposited 存放；reserved 保留、預訂；vanished 消失（不及物動詞，不能用被動）。
【單字】deliver a speech：發表演說。signature：簽名。`},
    // 10
    {sec: "詞彙題", q: "The interviewees were trying very hard to _____ the interviewers that they were very capable and should be given the job.",
     opts: ["credit", "impress", "relieve", "acquire"], ans: "B",
     exp: `【題意】面試者很努力讓面試官 ____，相信自己很有能力、應該錄取。
【理由】impress someone that… 是「讓某人印象深刻地相信…」。
【其他選項】credit 把功勞歸給、記入帳；relieve 減輕、使放心；acquire 取得。
【單字】capable：有能力的。interviewee：受面試者。`},
    // 11
    {sec: "詞彙題", q: "After the first snow of the year, the entire grassland disappeared under a _____ of snow.",
     opts: ["flake", "blossom", "blanket", "flash"], ans: "C",
     exp: `【題意】今年第一場雪後，整片草原消失在一 ____ 雪底下。
【理由】厚厚一層蓋住地面的雪叫 a blanket of snow（像毯子一樣）。
【其他選項】flake 薄片（一片雪花蓋不住草原）；blossom 花；flash 閃光。
【單字】grassland：草原。entire：整個的。`},
    // 12
    {sec: "詞彙題", q: "Peter likes books with wide _____, which provide him with enough space to write notes.",
     opts: ["angles", "margins", "exceptions", "limitations"], ans: "B",
     exp: `【題意】Peter 喜歡 ____ 寬的書，有足夠空間寫筆記。
【理由】書頁四周的空白叫 margins（頁邊空白）。
【其他選項】angles 角度；exceptions 例外；limitations 限制。
【單字】provide…with…：提供。`},
    // 13
    {sec: "詞彙題", q: "At the beginning of the semester, the teacher told the students that late assignments would receive a low grade as a _____.",
     opts: ["hardship", "comment", "bargain", "penalty"], ans: "D",
     exp: `【題意】學期初老師告訴學生，遲交作業會得低分作為 ____。
【理由】遲交而扣分是一種處罰，as a penalty。
【其他選項】hardship 艱困；comment 評語；bargain 便宜貨、交易。
【單字】semester：學期。assignment：作業。`},
    // 14
    {sec: "詞彙題", q: "Various studies have been _____ in this hospital to explore the link between a high-fat diet and cancer.",
     opts: ["conducted", "confirmed", "implied", "improved"], ans: "A",
     exp: `【題意】這家醫院 ____ 了多項研究，探討高脂飲食和癌症的關聯。
【理由】「進行研究」的固定搭配是 conduct a study。
【其他選項】confirmed 證實（研究是用來探討關聯的，不是研究本身被證實）；implied 暗示；improved 改善。
【單字】link：關聯。explore：探討。`},
    // 15
    {sec: "詞彙題", q: "Intense, fast-moving fires raged across much of California last week. The _____ firestorm has claimed the lives of thirty people.",
     opts: ["efficient", "reliable", "massive", "adequate"], ans: "C",
     exp: `【題意】猛烈快速的大火上週橫掃加州許多地方，這場 ____ 火災風暴奪走三十條人命。
【理由】橫掃大片地區又造成多人死亡，是 massive（巨大的）。
【其他選項】efficient 有效率的；reliable 可靠的；adequate 足夠的。
【單字】rage：肆虐。claim lives：奪走人命。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["more", "less", "better", "worse"], ans: "B",
     exp: `【理由】less A than B 是「與其說是 A，不如說是 B」。前一句說大家以為創造力只屬於少數人，However 之後要反駁，所以它比較不是天才的象徵，而是人天生的潛能。
【其他選項】more 會變成「是天才象徵多過天生潛能」，和後面的「可以培養」矛盾；better、worse 比的是好壞，但這裡要比的是創造力比較像哪一種東西（罕見天才的象徵或天生潛能），填進去句意不通。
【單字】trait：特質。nurture：培養。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["spark", "carve", "drill", "grind"], ans: "A",
     exp: `【理由】spark 是「激發、引發」，spark a moment of insight 就是激發靈光一閃，和後面的 stimulate 意思相近。
【其他選項】carve 雕刻；drill 鑽孔、操練；grind 研磨。
【單字】insight：洞察、領悟。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["refer to", "answer for", "take part in", "put up with"], ans: "C",
     exp: `【理由】公司鼓勵員工「參加」打彈珠臺、散步等放鬆活動，用 take part in。
【其他選項】refer to 提到、參考；answer for 為…負責；put up with 忍受。
【單字】wander：閒逛。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["if", "but", "where", "which"], ans: "C",
     exp: `【理由】空格前是 the mind turns inward（心思轉向內在），後面是完整句子「在那裡它能不知不覺地思索」。用關係副詞 where 指那個內在狀態。
【其他選項】if 表條件、but 表轉折，語意都接不上；which 是關係代名詞，後面要接缺主詞或受詞的句子，但這裡句子已經完整。
【單字】subconsciously：潛意識地。puzzle over：苦思。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["into", "without", "under", "beyond"], ans: "D",
     exp: `【理由】venture beyond 是「大膽跨出…之外」。冒險就是走出平常的習慣和專業。
【其他選項】into 是進入平常的習慣，和冒險相反；without 是「沒有」，不能表示走出原有的習慣；under 是「在…之下」，冒險到習慣和專業「底下」說不通。
【單字】routine：例行公事。expertise：專業知識。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["For", "While", "In case", "As long as"], ans: "B",
     exp: `【理由】前半句說吸油對衛生不好，後半句說對環境很好，兩者相反。While 可以表示「雖然」。
【其他選項】For 因為；In case 以防萬一；As long as 只要。這三個都不能表達讓步。
【單字】hygiene：衛生。absorb：吸收。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["equipment", "ingredient", "product", "resource"], ans: "D",
     exp: `【理由】冒號後說 human hair，而且供應無限，所以頭髮是一種可再生的 resource（資源）。
【其他選項】equipment 設備（指工具器材）；ingredient 原料、成分（指配方裡的一部分）；product 產品（頭髮不是製造出來的商品）。
【單字】renewable：可再生的。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["get away with", "clean up after", "run out of", "look down upon"], ans: "B",
     exp: `【理由】clean up after 是「收拾…留下的髒亂」，這裡指清理每年上千起漏油事故。
【其他選項】get away with 做壞事沒被罰；run out of 用完；look down upon 看不起。
【單字】oil spill：漏油。donation：捐贈。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["pollute", "polluting", "polluted", "pollution"], ans: "C",
     exp: `【理由】墊子是送去吸油的，所以是「已經被污染的」水域，用過去分詞 polluted 修飾 waters。
【其他選項】pollute 是原形動詞，不能放在這裡修飾名詞；polluting 表示「正在污染別人的」水；pollution 是名詞，pollution waters 不通。
【單字】mat：墊子。broom：掃帚。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["unneeded", "overthrown", "excluded", "disconnected"], ans: "A",
     exp: `【理由】剪下來的毛髮本來是沒人要的東西，unneeded（不需要的），和下一句的 leftover（剩下的）呼應。
【其他選項】overthrown 被推翻的；excluded 被排除的；disconnected 斷線的、分離不相關的。
【單字】groomer：寵物美容師。rancher：牧場主人。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["what", "why", "when", "which"], ans: "A",
     exp: `【理由】know what they are dreaming of 是「知道自己夢到什麼」。what 引導名詞子句，同時當 dreaming of 的受詞。
【其他選項】why、when 是副詞，of 後面還是缺受詞；which 表示「哪一個」，前面沒有可以挑選的範圍。
【單字】lucid：清楚的、清醒的。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["apart", "absent", "alone", "asleep"], ans: "D",
     exp: `【理由】後面用分號對比：做白日夢時身體是 awake（醒著），所以做清醒夢時身體是 asleep（睡著）。
【其他選項】apart 分開的；absent 缺席的；alone 單獨的。這些都不能和 awake 形成對比。
【單字】daydream：做白日夢。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["related to", "aside from", "more than", "nothing but"], ans: "C",
     exp: `【理由】下一句說清醒夢還能讓你運用大腦的特殊能力，所以它「不只是」做清楚的夢，用 more than。
【其他選項】related to 和…有關；aside from 除了（說清醒夢「是除了做清楚的夢以外」，沒講出它是什麼，句意不完整）；nothing but 只不過是（和下文相反）。
【單字】immerse：沉浸。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["In other words", "By no means", "At any cost", "On the contrary"], ans: "A",
     exp: `【理由】前一句說可以玩味大腦未使用部分的能力，後一句說讓大腦最深處派上用場，是換句話再說一次，用 In other words。
【其他選項】By no means 絕不；At any cost 不惜代價；On the contrary 相反地。兩句意思相同，不是相反。
【單字】put…to good use：善用。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["such as", "regardless of", "with respect to", "on behalf of"], ans: "B",
     exp: `【理由】不管現實中你是誰，在夢裡都能當超級英雄，用 regardless of（不論）。
【其他選項】such as 例如；with respect to 關於；on behalf of 代表。
【單字】obstacle：障礙。accomplish：完成。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "C",
     exp: `【理由】後面說有好幾種起源故事，沒有一種被證實，所以是彼此「競爭的、各說各話的」competing stories。空格在名詞前，需要形容詞。
【單字】characterize：以…為特色。tuck：塞入。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "I",
     exp: `【理由】trace…back to… 是「把…追溯到」。主詞 One of these stories 是單數，動詞用 traces。
【單字】origin：起源。occupy：占領。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "F",
     exp: `【理由】推翻統治者的計畫不能公開，所以藏在月餅裡的是 secret plans（祕密計畫）。
【單字】overthrow：推翻。revolution：革命。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "G",
     exp: `【理由】革命最後建立了明朝，可見是「成功的」，turn out to be successful。
【單字】turn out：結果是。dynasty：朝代。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "J",
     exp: `【理由】幸運餅乾是一種點心，treat 當名詞有「好吃的點心」的意思，複數 treats。
【單字】credible：可信的。solid evidence：確實的證據。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "A",
     exp: `【理由】another 後接單數名詞，account 是「說法、敘述」，和前文的 story 同義。
【單字】immigrant：移民。claim：聲稱。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "D",
     exp: `【理由】每個餅乾裡面「裝有」一張紙條，用過去式 contained。
【單字】inspirational：鼓舞人心的。quotation：引文。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "B",
     exp: `【理由】first appeared 是「最早出現」，後面接時間和地點。
【單字】generally accepted：普遍被接受的。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "H",
     exp: `【理由】調甜配方是為了迎合美國人的「口味」，tastes。
【單字】recipe：食譜、配方。appeal to：吸引。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "E",
     exp: `【理由】replace A with B 是「用 B 取代 A」，這裡把感謝卡換成籤紙。和 had copied 並列，用過去分詞 replaced。
【單字】enclose：附入。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "What is this passage mainly about?",
     opts: ["The design of the White House.", "The location of the White House.", "The importance of the White House.", "The history of the White House."], ans: "D",
     exp: `【題意】本文主要在講什麼？
【理由】全文依時間順序講白宮的選址、建造、第一位住戶、開放民眾的做法和名稱演變，是在講它的歷史。
【其他選項】
・The design of the White House：只有第一段提到設計競賽。
・The location of the White House：地點只在引用華盛頓的話時帶過。
・The importance of the White House：只有第一句說它是象徵，之後沒有繼續談重要性。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "What does “[b]this practice[/b]” refer to in the second paragraph?",
     opts: ["Holding an inaugural open house.", "Accommodating the crowds comfortably.", "Decorating the White House.", "Joining in the swearing-in ceremony."], ans: "A",
     exp: `【題意】第二段的 this practice 指什麼？
【理由】前面說就職當天的人潮大到白宮容納不下，還造成安全問題。造成問題的做法，就是就職日開放民眾進白宮（inaugural open house）。
【其他選項】
・Accommodating the crowds comfortably：這正是做不到的事，不是造成問題的做法。
・Decorating the White House：布置房子和人潮無關。
・Joining in the swearing-in ceremony：宣誓典禮在國會大廈舉行，不會讓白宮擠滿人。
【單字】inaugural：就職的。implement：實施。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "Who initiated the construction of the White House?",
     opts: ["John Adams.", "James Hoban.", "George Washington.", "Thomas Jefferson."], ans: "C",
     exp: `【題意】誰發起白宮的興建？
【理由】華盛頓宣布政府所在地、監督工程（oversaw the construction），興建是在他任內發起的。
【其他選項】
・John Adams：他是第一位住進去的總統，那時房子快蓋好了。
・James Hoban：他是設計的建築師，是競圖勝出者。
・Thomas Jefferson：他做的是開放民眾參觀，在房子蓋好之後。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "According to the passage, which of the following is [b]NOT[/b] true about the White House?",
     opts: ["The White House has had several names.", "The designer of the White House was an American president.", "People were not allowed to visit the White House during wartime.", "The White House is located in a district not larger than ten miles square."], ans: "B",
     exp: `【題意】關於白宮，哪一項「不」正確？
【理由】設計者是愛爾蘭出生的建築師 James Hoban，不是美國總統。
【其他選項】
・has had several names：第三段列出幾個舊名，敘述正確。
・not allowed to visit during wartime：第二段說除了戰時都開放，敘述正確。
・not larger than ten miles square：第一段說所在特區 not exceeding ten miles square，敘述正確。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "What is this passage mainly about?",
     opts: ["West Nile and methods to fight it.", "West Nile and governmental efficiency.", "West Nile and the conditions its virus thrives in.", "West Nile and its relation to tropical diseases."], ans: "C",
     exp: `【題意】本文主要在講什麼？
【理由】文章先介紹疾病，接著用大量篇幅解釋 2012 年病毒為何這麼猖獗（天氣、廢棄泳池、政府沒作為），重點是讓病毒興盛的條件。
【其他選項】
・methods to fight it：防治方法只零星提到噴藥和檢測。
・governmental efficiency：政府的作為只是最後一段談的其中一個因素。
・its relation to tropical diseases：第一句就說它是熱帶疾病，沒有另外比較或討論關係。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following statements is true about West Nile?",
     opts: ["Its symptoms usually appear within two weeks.", "It is spread through air and water in tropical areas.", "Over 20% of people who contract it will suffer severe symptoms.", "It comes from direct human contact with birds infected with the virus."], ans: "A",
     exp: `【題意】關於西尼羅熱，哪一項正確？
【理由】第一段說症狀通常在叮咬後 3 到 14 天出現，也就是兩週內。
【其他選項】
・spread through air and water：它是經由蚊子叮咬傳給人。
・Over 20% will suffer severe symptoms：約五分之一是發燒、頭痛等一般症狀，重症是 150 人中 1 人。
・direct human contact with birds：鳥先傳給蚊子，再由蚊子傳給人。
【單字】contract：感染（疾病）。paralysis：癱瘓。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "What did Dallas County do to fight off West Nile?",
     opts: ["They sprayed pesticide from the air.", "They asked citizens to stay away from dead birds.", "They encouraged citizens to get vaccinations.", "They drained the swimming pools in the county."], ans: "A",
     exp: `【題意】達拉斯郡為了對抗西尼羅熱做了什麼？
【理由】第二段說 the city（達拉斯市）宣布緊急狀態，並從空中噴灑殺蟲劑（aerial spraying）。題目寫的是 Dallas County（達拉斯郡），用詞和這裡不同，但四個選項中只有空中噴藥是文章提到當地做過的事。
【其他選項】
・stay away from dead birds：文章說的是當地沒有檢驗死鳥，沒說叫民眾遠離。
・get vaccinations：全文沒有提到疫苗。
・drained the swimming pools：廢棄泳池是孳生地，文章沒說有人把水排掉。
【單字】pesticide：殺蟲劑。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following is a reason why Dallas was hit most seriously in the U.S. in 2012?",
     opts: ["The increasing population in Texas raised the risk of contracting the disease.", "The government did not issue a warning about the disease in time.", "The residents worried about the county’s decision and action.", "The weather of the previous winter was not as cold as usual."], ans: "D",
     exp: `【題意】2012 年達拉斯疫情最嚴重的原因之一是什麼？
【理由】第三段說冬天異常溫暖，讓更多蚊子活下來，也就是前一個冬天沒有平常冷。
【其他選項】
・increasing population in Texas：文章沒有提到人口增加。
・did not issue a warning in time：文章批評的是沒做檢測和捕蚊，沒提警告太慢。
・residents worried about the decision：居民是擔心噴藥有害，這是事後的反應，不是疫情嚴重的原因。
【單字】mild：溫和的。scorching：酷熱的。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following is closest in meaning to “[b]arid[/b]” in the first paragraph?",
     opts: ["Occupied.", "Isolated.", "Dry.", "Remote."], ans: "C",
     exp: `【題意】第一段的 arid 意思最接近哪個？
【理由】句子說這些地區淡水短缺、水資源有限，所以 arid 是「乾旱的」，也就是 dry。
【其他選項】
・Occupied：「被占領的」和缺水無關。
・Isolated：「孤立的」講的是和外界隔絕，不是沒水。
・Remote：「偏遠的」講的是距離，偏遠地區不一定缺水。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "What is the second paragraph mainly about?",
     opts: ["The high cost of desalinating seawater.", "The major chemical characteristics of seawater.", "The urgent need to turn seawater into fresh water.", "The amount of energy produced in the desalination of seawater."], ans: "A",
     exp: `【題意】第二段主要在講什麼？
【理由】整段說明去鹽需要大量能量、能源和技術都貴，結尾是 desalinating water can be costly，重點是成本高。
【其他選項】
・major chemical characteristics of seawater：化學鍵只是用來解釋為什麼耗能。
・urgent need：迫切需求是第一段講的內容。
・energy produced：淡化是消耗能量，不是產生能量。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "According to the passage, which of the following statements is true?",
     opts: ["Mixing salt with water is not as easy as removing salt from seawater.", "Desalinating seawater may kill some sea creatures and disturb the food chain.", "Covering 70% of the Earth, the ocean has always satisfied human needs for water.", "The increasing population in Saudi Arabia has resulted in shortages of fresh water."], ans: "B",
     exp: `【題意】下列哪一項正確？
【理由】第三段說海洋生物會被吸進淡化廠，小魚和浮游生物死亡，打亂食物鏈。
【其他選項】
・Mixing salt with water is not as easy：正好相反，鹽很容易溶解，要分開才難。
・has always satisfied human needs：海水要淡化才能喝，而且世界上許多地方缺淡水。
・increasing population in Saudi Arabia：文章說沙烏地缺水是因水資源有限，人口增加是就全世界說的。
【單字】plankton：浮游生物。brine：濃鹽水。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following best describes the author’s attitude toward the future of desalination?",
     opts: ["Amazed.", "Doubtful.", "Conservative.", "Hopeful."], ans: "D",
     exp: `【題意】作者對海水淡化未來的態度是什麼？
【理由】最後說大家正在競相尋找更好的方法，而且有 promising（有希望的）新發現，態度是抱持希望。
【其他選項】
・Amazed：作者沒有表達驚嘆。
・Doubtful：作者雖然列出困難，結尾卻說前景看好。
・Conservative：「保守的」表示有所保留，和結尾的樂觀語氣不合。
【單字】viable：可行的。hurdle：障礙。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following titles best describes the main idea of this passage?",
     opts: ["The Origin of Lullabies", "The Functions of Lullabies", "Threatening Lullabies", "Sleep-Inducing Lullabies"], ans: "B",
     exp: `【題意】哪個標題最能表達全文主旨？
【理由】第二段問歌詞有什麼功能，並講安撫嬰兒；第三段講抒發母親情緒。全文重點是搖籃曲的功能。
【其他選項】
・The Origin of Lullabies：最早的搖籃曲只是開頭的例子。
・Threatening Lullabies：嚇人的歌詞只在第一段引出話題。
・Sleep-Inducing Lullabies：哄睡只是功能之一，沒有涵蓋母親抒發情緒。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following is closest in meaning to the word “[b]undertones[/b]” in the first paragraph?",
     opts: ["Consequences.", "Vocals.", "Whispers.", "Messages."], ans: "D",
     exp: `【題意】第一段的 undertones 意思最接近哪個？
【理由】前面舉的歌詞在威脅嬰兒，many lullabies have dark undertones 是說很多搖籃曲藏著陰暗的「含意、訊息」，最接近 messages。
【其他選項】
・Consequences：「後果」是指事情造成的結果，歌曲本身帶的是意思。
・Vocals：「歌聲」，陰暗的是內容而不是唱法。
・Whispers：「低語」是說話方式。
【單字】scold：責罵。demon：惡魔。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "What does the author use to support the idea that lullabies can have a soothing effect?",
     opts: ["Research reports.", "Examples found in history.", "Stories of caretakers.", "The author’s personal experiences."], ans: "A",
     exp: `【題意】作者用什麼來支持「搖籃曲能安撫嬰兒」？
【理由】第二段一開始就是 Research has shown…（研究顯示），用的是研究結果。
【其他選項】
・Examples found in history：歷史例子（巴比倫搖籃曲）是用來說明歌詞很嚇人。
・Stories of caretakers：文中沒有照顧者的故事。
・The author’s personal experiences：作者沒有談自己的經驗。
【單字】soothe：安撫。infant：嬰兒。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "According to this passage, which of the following statements is true?",
     opts: ["Scary lullabies better help babies fall asleep.", "Mothers prefer to sing lullabies with a joyful melody.", "Lullabies comfort not only the baby but also the mother.", "Babies react to both the music and the lyrics of lullabies."], ans: "C",
     exp: `【題意】下列哪一項正確？
【理由】第二段說能安撫嬰兒，第三段說對母親是一種治療（therapy for the mother），兩邊都得到安慰。
【其他選項】
・Scary lullabies better help babies fall asleep：文章沒有說嚇人的歌比較能哄睡，嬰兒回應的不是歌詞。
・prefer joyful melody：全文沒有說母親偏好歡樂旋律，反而談到唱出恐懼和擔憂。
・react to both the music and the lyrics：第二段明說嬰兒回應的是聲音和旋律節奏，不是內容。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
近年來，有越來越多超級颱風，通常造成嚴重災害。`,
     sol: `In recent years, there have been more and more super typhoons, which usually cause serious damage.
可以換的寫法：an increasing number of super typhoons；often；severe damage；result in
（大考中心這一年只公布評分原則和常見錯誤，沒有參考答案，整句由 Claude 寫成。）`,
     exp: `【重點】
・近年來：In recent years（years 用複數），主要子句常用現在完成式。
・有越來越多：there have been more and more…，後面接複數名詞 typhoons。
・超級颱風：super typhoons，注意 typhoon 的拼法。
・通常造成：usually cause；用 which 接時，指前面的颱風。
・嚴重災害：serious damage。damage 表示「損害」時不可數，不加 s。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
颱風來襲時，我們應準備足夠的食物，並待在室內，若有必要，應迅速移動至安全的地方。`,
     sol: `When a typhoon strikes, we should prepare enough food and stay indoors. If necessary, we should quickly move to a safe place.
可以換的寫法：hits；sufficient food；remain indoors；move to a safe place quickly
（大考中心這一年只公布評分原則和常見錯誤，沒有參考答案，整句由 Claude 寫成。）`,
     exp: `【重點】
・颱風來襲時：When a typhoon strikes，時間子句用現在式表示未來或常理。
・應準備足夠的食物：should prepare enough food。food 通常不加 s。
・待在室內：stay indoors（indoors 有 s，是副詞）。
・若有必要：if necessary，注意 necessary 的拼法。
・迅速移動至安全的地方：quickly move to a safe place。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`}
  ]
});
