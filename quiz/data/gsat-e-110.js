// 學科能力測驗 英文 110 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-110", name: "110 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["C", "C", "A", "A", "D", "D", "B", "D", "A", "C", "B", "A", "A", "C", "B", "D", "C", "B", "D", "B", "C", "C", "A", "A", "D", "A", "C", "C", "A", "D", "J", "G", "F", "H", "D", "E", "C", "B", "A", "I", "B", "D", "D", "B", "A", "B", "C", "D", "D", "D", "C", "B", "B", "A", "C", "D"],
  passages: {
    "16-20": {title: "巴塞隆納的鴿子避孕計畫", text: `Street pigeons are a common sight in many European cities. In fact, a visit to a major European city just would not be the same __16__ encountering them: bathing in fountains, perching on historic buildings, and flocking in public squares. In Barcelona, however, the birds are now threatening to __17__ the city’s historic center, pooping on monuments, buildings, and even tourists.
The city council originally proposed __18__ the pigeon population by gathering the birds and shooting them. But that idea led to strong protests from numerous animal rights groups. After heated debates and discussions, the government was finally persuaded to consider another __19__ effective method: giving the pigeons birth control.
In 2016, the city council decided to put its 85,000 pigeon population on a birth control pill to block the formation of eggs in birds. Starting from April 2017, the pills were placed in 40 bird feeders __20__ throughout the city. It was predicted that there would be a decrease of 20 percent in the pigeon population in the first year and between 70 and 80 percent in four or five years.`,
      tr: "街上的鴿子是許多歐洲城市常見的景象，但在巴塞隆納，鴿子到處排便，快要占領歷史中心，弄髒古蹟、建築，甚至遊客。市議會原本想把鴿子抓起來射殺，引起許多動物權益團體強烈抗議。經過激烈討論，政府改用另一種一樣有效的方法：讓鴿子避孕。2016 年市議會決定讓全市 85,000 隻鴿子吃避孕藥，阻止牠們形成蛋。2017 年 4 月起，藥放在遍布全市的 40 個餵食器裡，預計第一年鴿子減少 20%，四到五年減少 70% 到 80%。"},
    "21-25": {title: "被雷打中七次的人", text: `Being hit by lightning is a rare event. Over the course of an 80-year life span, the odds of being hit by lightning are 1 in 3,000, __21__ the probability of being struck seven different times. Roy Sullivan, a park ranger in the United States, was struck by lightning more recorded times than any other human being. Over his 36-year career, Sullivan was struck by lightning seven times—and __22__ each shock!
Strikes one, two, and three were pure bad luck, he thought. But after strike four, Sullivan became __23__ death and took precautions during lightning strikes. Strike five occurred in 1973 when Sullivan was on patrol. A storm cloud “chased” him until he was struck. The same thing happened again in 1976. Sullivan, while surveying a campground, felt that a cloud was __24__ him, and tried all he could to run—but it got him anyway. Finally, on 25 June 1977, a seventh and final bolt struck Sullivan as he was fishing in a pond. “I don’t believe God is after me,” he theorized. “If he was, the first bolt __25__ enough. Best I can figure is that I have some chemical, some mineral, in my body that draws lightning. I just wish I knew.”`,
      tr: "80 年的一生中被雷打中的機率是三千分之一，更不用說被打中七次。美國的公園管理員 Roy Sullivan 是有紀錄以來被雷打中最多次的人，36 年的工作生涯中被打中七次，每次都活下來。前三次他覺得只是運氣差，第四次以後變得很怕死，打雷時會小心防備。1973 年第五次，他巡邏時覺得雷雲在追他；1976 年勘查露營地時又發生一次。1977 年第七次是在池塘釣魚時。他說不認為是上帝要懲罰他，不然第一道雷就夠了；他猜是身體裡有某種會引雷的化學物質或礦物。"},
    "26-30": {title: "快要消失的熱帶冰河", text: `Glaciers are usually associated with colder climates. But some mountain ranges of South America, Africa, and Indonesia are also __26__ glaciers and ice sheets. These tropical glaciers serve as a major source of water supply to one-sixth of the world’s population.
A newly published study, however, revealed that rising temperatures are posing an __27__ threat to the last tropical glaciers in Indonesia’s Papua region. The ice sheets, which once spanned 20 square kilometers, are thinning over five times as quickly compared to a few years ago. __28__ already shrunk by 85% to a mere 0.5 square kilometers, Papua’s glaciers will completely disappear within a decade, researchers have predicted.
The disappearance of the glaciers will also leave a significant __29__ impact. For many indigenous Papuans, the ice sheets represent a sacred symbol. “The mountains and valleys are the arms and legs of their god and the glaciers are the head,” explained the head researcher.
The study warned that Papua’s glaciers are only the “first to go” if greenhouse gases are __30__ and temperatures continue rising. And this is certainly a serious warning about the depressing fate of other glaciers around the world.`,
      tr: "冰河常讓人想到寒冷的氣候，但南美洲、非洲和印尼的一些山脈也有冰河和冰層，是世界六分之一人口的重要水源。最新研究指出，升高的氣溫正直接威脅印尼巴布亞地區僅存的熱帶冰河，冰層變薄的速度是幾年前的五倍多。原本有 20 平方公里，已縮小 85%，只剩 0.5 平方公里，研究者預測十年內會完全消失。這也會帶來重大的文化衝擊，因為當地許多原住民把冰層當作神聖象徵。研究警告，如果溫室氣體不受控制、氣溫繼續上升，其他冰河也會步上後塵。"},
    "31-40": {title: "運動不必痛苦", text: `If you cannot find ways to fit exercise into your busy daily schedule, don’t worry! Exercise doesn’t always have to be laborious. Research shows that __31__ amounts of exercise—even just 15 minutes a day—helps ease depression, enhance self-image, relieve stress, and much more. That’s right. Doing exercise makes you happy, and you don’t have to be a fitness __32__ to do it. What you need to do is to make “start slow and have fun” a motto to __33__. Then you’ll be well on your way to using physical activity as a tool to make you feel better every day.
The “no pain, no gain” view of exercise is now considered old-fashioned. In fact, __34__ health studies prove that exercise doesn’t have to hurt to be effective. You might __35__ that if working out doesn’t give you pain, it isn’t working. According to fitness trainers, physically __36__ exercises may make you breathe heavily and your muscles may ache temporarily, but exercise should not be painful. In fact, if it is, it may __37__ an injury or muscle strain. Many great forms of exercise—like walking, swimming, or gentle stretching—get results without the __38__ or discomfort some people associate with exercise.
For the sake of your health, it is time to make regular exercise a part of your life. Keep in mind that even short periods of low-impact exercise serve as a powerful __39__ to improve your health. So, no matter how busy you are, try to __40__ for exercise every day, like a 15-minute walk with your dog. Your body will thank you in many ways.`,
      bank: ["means", "soreness", "point to", "argue", "demanding", "abide by", "fanatic", "current", "make time", "modest"],
      tr: "如果你忙到很難安排運動，別擔心！研究顯示，即使每天只運動 15 分鐘這樣適度的量，也能減輕憂鬱、改善自我形象、紓解壓力。你不必是健身狂，只要把「慢慢開始、開心就好」當作座右銘來遵守。「沒有痛苦就沒有收穫」的觀念已經過時，最新的健康研究證明運動不必痛才有效。費力的運動可能讓你喘、肌肉暫時痠痛，但不該疼痛；如果會痛，可能代表受傷或拉傷。走路、游泳、伸展都能有效果，又不會痠痛不適。即使短時間、低衝擊的運動，也是改善健康的有力方法，所以每天撥點時間運動吧。"},
    "41-44": {title: "用仙人掌發電", text: `The prickly pear cactus is such a powerful symbol in Mexico that it occupies a prime spot on Mexico’s national flag. The plant was considered sacred by the ancient Aztecs, and modern-day Mexicans eat it, drink it, and even use it in medicines and shampoos. Now scientists have come up with a new use for the bright green plant: producing renewable energy.
Known locally as [i]nopal[/i], the prickly pear is farmed on a massive scale in Mexico. Over the years, only the edible soft inner flesh has been used. The cactus’s thick outer layer (i.e., husk), with all those spines, had always been viewed as a waste product until researchers developed a biogas generator to turn the husks into electricity.
The pilot project dedicated to developing the cactus biogas generator began in the south of Mexico City. The area produces 200,000 tons a year of prickly pear cactus—up to 10 tons of which ends up as waste on the floor of the cactus market each day. Then, a local green energy startup company got the idea to turn that waste into energy. The generator is now in place at the cactus market, where the vendors are enthusiastic about this new way to utilize the tons of cactus husks that once went directly into the trash.
The prickly pear has a number of advantages over other biofuel crops, such as wheat, sugarcane, and soybeans. For one thing, only the husk of the cactus is used for generating biofuel, while its inner flesh is still preserved for food. Therefore, using the plant as a fuel source will not put pressure on food prices. Moreover, the cactus requires minimum water, and thus is not grown on traditional agricultural pasture. This means that no increased competition arises for the water or land presently used for food production.
The project in Mexico City has brought new hope to reducing the use of fossil fuels. If it can be expanded, the prickly pear could be the key to Mexico’s energy future.`,
      tr: "梨果仙人掌是墨西哥重要的象徵，出現在國旗上。古代阿茲特克人視為神聖植物，現代人拿來吃、喝、做藥和洗髮精，科學家又發現新用途：生產再生能源。過去只用柔軟的果肉，帶刺的厚外皮當廢物丟掉，後來研究者開發沼氣發電機把外皮變成電。試驗計畫在墨西哥城南部開始，當地市場每天最多有 10 噸仙人掌廢料，現在攤販很歡迎這個新方法。和小麥、甘蔗、大豆相比，它只用外皮，果肉仍可食用，不影響糧價；需水少，不必和糧食爭水爭地。若能推廣，可能是墨西哥能源未來的關鍵。"},
    "45-48": {title: "護照的歷史", text: `The concept of a travel document, which shows a person is under a ruler’s protection while in a foreign land, has probably existed since rulers and states were first invented. But the earliest mention of an object which we might recognize as a passport appeared in about 450 B.C. The Hebrew Bible states that Nehemiah, an official serving King Artaxerxes of ancient Persia, asked permission to travel to Judah. The King agreed and gave Nehemiah a letter “to the governors of the province beyond the river,” requesting safe passage for him as he travelled through their lands.
Later, in the medieval Islamic Caliphate, a form of passport was the [i]bara’a[/i], a receipt for taxes paid. Only people who paid their taxes were permitted to travel to different regions of the Caliphate. In medieval Europe, on the other hand, travel documents were issued by local authorities, and generally contained a list of towns and cities which the document holder was permitted to enter or pass through. On the whole, documents were not required for travel to seaports, which were considered open trading points, but documents were required to travel inland from seaports.
King Henry V of England is credited with having invented the first true passport, as a way of helping his subjects prove who they were in foreign lands. The earliest reference to these documents is found in a 15[sup]th[/sup]-century Act of Parliament, while the term “passport” came into use about a century later. Nevertheless, passports were not generally required for international travel until the First World War. It was at this time that passports as we would recognize them today began to be used.`,
      tr: "旅行文件的概念很早就有。最早類似護照的紀錄約在西元前 450 年：《希伯來聖經》記載波斯王給官員 Nehemiah 一封信，請沿途省長讓他安全通過。中世紀伊斯蘭哈里發國用納稅收據當通行證明；中世紀歐洲由地方當局發文件，列出持有人可以進入的城鎮，去海港通常不需要，從海港往內陸才需要。英王亨利五世被認為發明了第一本真正的護照，幫臣民在國外證明身分；相關紀錄見於 15 世紀的國會法案，passport 一詞約一百年後才出現。到第一次世界大戰，國際旅行才普遍需要護照。"},
    "49-52": {title: "富蘭克林的玻璃琴", text: `Benjamin Franklin, one of the Founding Fathers of the United States, was not only a great politician but also a highly accomplished scientist and inventor. Of his many achievements, probably the least well-known are his accomplishments in music. He invented an instrument for which both Mozart and Beethoven composed music—the glass armonica.
In 1761, while living in England, Franklin heard a performer playing musical glasses. Franklin was charmed by the music, but felt that there was a better way to create the same sound. He had a glassmaker create thirty-seven hemispheres made of glass, with each being a different size and thickness to produce different pitches. The glass hemispheres were color coded with paint to identify the notes. Franklin ran an iron rod through a hole in the top of each hemisphere so that [b]they[/b] could nest together from largest to smallest. He linked all of this to a device shaped like a spinning wheel, with a foot control that turned the rod, making the glass hemispheres rotate. Franklin moistened his fingers and held them against the rims of the glass hemispheres as they turned, producing a unique sound. He mastered the instrument and took it to parties and gatherings to play for his friends and acquaintances. The instrument became so popular that thousands were built and sold.
But musical fashions changed. Music was moving out of the relatively small halls of Mozart’s day into the large concert halls of the 19[sup]th[/sup] century, and without amplification, the glass armonica simply couldn’t be heard. Concert reviews from the period mourned the fact that the armonica sounded wonderful—only when it could be heard. So, alas, Franklin’s marvelous invention was ultimately abandoned. The popularity of the instrument faded early in the 19[sup]th[/sup] century, but it is still played occasionally today.`,
      tr: "富蘭克林除了是政治家、科學家、發明家，在音樂上也有成就：他發明了玻璃琴，莫札特和貝多芬都為它作曲。1761 年他在英國聽到有人演奏玻璃杯，想找更好的方法，請玻璃師傅做了 37 個大小和厚度不同的玻璃半球，塗色標示音名，用鐵棒從大到小串起來，接上像紡車、用腳控制的裝置讓它旋轉，再用沾濕的手指觸碰杯緣發聲。樂器大受歡迎。後來音樂改到大型音樂廳演出，沒有擴音就聽不見，19 世紀初逐漸沒落，但現在偶爾仍有人演奏。"},
    "53-56": {title: "為身心障礙兒童打造的樂園", text: `Morgan’s Wonderland, located in San Antonio, Texas, is a theme park geared mainly toward mentally or physically disabled children. The park was built by Gordon Hartman, a former real estate developer. The creation of the park was inspired by his daughter, Morgan, who suffers from severe cognitive delay and physical challenges.
The world’s first [b]ultra-accessible[/b] family fun park, Morgan’s Wonderland opened in the spring of 2010. Admission for guests with special needs is free, and fees for the general public are set at a much discounted price so that people of all ages and abilities can come together and play in a fun and safe environment.
Completely wheelchair-accessible, the park features 25 acres of attractions including rides, playgrounds, a catch-and-release fishing lake, and picnic areas throughout the park. The rides are custom-designed to accommodate wheelchair riders so that every family member can enjoy the fun. The adapted rides include the Off-Road Adventure, where guests can test their driving skills in sporty vehicles. Moreover, each visitor is offered the option to wear a GPS Adventure Band, which allows them to keep track of each other while in the park. The band also enables them to take part in electronic activities. For example, when the riders scan the band at the Off-Road Adventure, a photo will be taken and sent to their email.
In June 2017, Morgan’s Wonderland celebrated the opening of Morgan’s Inspiration Island. The new expansion is composed of five themed splash pads and a River Boat Adventure Ride. The wheelchair guests can transfer out of their chairs into unique, waterproof chairs and enjoy the splash park without risking damage to their personal wheelchairs.
“Morgan taught me that there’s more to life in many ways than what I saw before,” said Hartman. “The blessing that Morgan has brought is beyond anything that I ever could have imagined and could explain.”`,
      tr: "Morgan’s Wonderland 位於德州聖安東尼奧，是主要為身心障礙兒童設計的主題樂園。建造者 Gordon Hartman 原是房地產開發商，靈感來自有嚴重認知遲緩和身體障礙的女兒 Morgan。樂園 2010 年春天開幕，特殊需求遊客免費，一般民眾票價很低。園區完全能讓輪椅通行，有遊樂設施、遊戲場、釣魚湖和野餐區，還提供可定位、參加電子活動的 GPS 手環。2017 年又開了 Morgan’s Inspiration Island，有五個主題戲水區和遊船，可換乘防水輪椅。Hartman 說女兒帶給他的福氣超乎想像。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "Tom is really a naughty boy. He likes to _____ and play jokes on his younger sister when their parents are not around.",
     opts: ["alert", "spare", "tease", "oppose"], ans: "C",
     exp: `【題意】Tom 很頑皮，爸媽不在時喜歡 ____ 妹妹、捉弄她。
【理由】tease 是「逗弄、取笑」。它和後面的 play jokes on（開玩笑捉弄）意思相近，也符合 naughty（頑皮）。
【其他選項】alert 使警覺、通知；spare 饒過、撥出；oppose 反對。
【單字】naughty：頑皮的。`},
    // 2
    {sec: "詞彙題", q: "Elderly shoppers in this store are advised to take the elevator rather than the _____, which may move too fast for them to keep their balance.",
     opts: ["airway", "operator", "escalator", "instrument"], ans: "C",
     exp: `【題意】建議年長顧客搭電梯，不要搭 ____，因為它可能移動太快，讓他們站不穩。
【理由】和 elevator（直立式電梯）相對、人站在上面會移動的是 escalator（手扶梯）。
【其他選項】airway 氣道、航線；operator 操作員、接線生；instrument 儀器、樂器。
【單字】keep balance：保持平衡。`},
    // 3
    {sec: "詞彙題", q: "Upon hearing its master’s call, the dog wagged its tail, and followed her out of the room _____.",
     opts: ["obediently", "apparently", "logically", "thoroughly"], ans: "A",
     exp: `【題意】狗聽到主人叫牠，就搖著尾巴，____ 跟著她走出房間。
【理由】obediently 是「聽話地、順從地」，描述狗聽到呼喚就跟著走。
【其他選項】apparently 顯然地；logically 合邏輯地；thoroughly 徹底地。
【單字】wag：搖（尾巴）。`},
    // 4
    {sec: "詞彙題", q: "Since many of our house plants are from humid jungle environments, they need _____ air to keep them green and healthy.",
     opts: ["moist", "stale", "crisp", "fertile"], ans: "A",
     exp: `【題意】很多室內植物來自潮濕的叢林，所以需要 ____ 的空氣才能保持翠綠健康。
【理由】線索是 humid（潮濕的）。moist 是「濕潤的」，符合植物原本的生長環境。
【其他選項】stale 不新鮮的、混濁的；crisp（空氣）清爽乾冷的；fertile 肥沃的（多形容土地）。`},
    // 5
    {sec: "詞彙題", q: "The skydiver managed to land safely after jumping out of the aircraft, even though her _____ failed to open in midair.",
     opts: ["glimpse", "latitude", "segment", "parachute"], ans: "D",
     exp: `【題意】跳傘者跳出飛機後，雖然 ____ 在半空中沒打開，還是平安落地。
【理由】跳傘時在空中要打開的東西是 parachute（降落傘）。
【其他選項】glimpse 一瞥；latitude 緯度；segment 部分、片段。
【單字】skydiver：跳傘者。midair：半空中。`},
    // 6
    {sec: "詞彙題", q: "The invention of the steam engine, which was used to power heavy machines, brought about a _____ change in society.",
     opts: ["persuasive", "harmonious", "conventional", "revolutionary"], ans: "D",
     exp: `【題意】蒸汽機用來推動重型機器，它的發明為社會帶來 ____ 的改變。
【理由】revolutionary 是「革命性的」，形容非常巨大、徹底的改變。蒸汽機正是這樣的發明。
【其他選項】persuasive 有說服力的；harmonious 和諧的；conventional 傳統的、常規的（和「改變」相反）。
【單字】bring about：引起、帶來。`},
    // 7
    {sec: "詞彙題", q: "To encourage classroom _____, the teacher divided the class into groups and asked them to solve a problem together with their partners.",
     opts: ["operation", "interaction", "adjustment", "explanation"], ans: "B",
     exp: `【題意】為了鼓勵課堂上的 ____，老師把全班分組，要大家和夥伴一起解決問題。
【理由】分組合作是為了讓學生彼此交流，所以是 interaction（互動）。
【其他選項】operation 操作、手術；adjustment 調整；explanation 解釋。`},
    // 8
    {sec: "詞彙題", q: "Lisa _____ onto the ground and injured her ankle while she was playing basketball yesterday.",
     opts: ["buried", "punched", "scattered", "tumbled"], ans: "D",
     exp: `【題意】Lisa 昨天打籃球時 ____ 在地上，腳踝受傷了。
【理由】tumble 是「跌倒、滾下」，後面的 onto the ground 和腳踝受傷都是線索。
【其他選項】bury 埋；punch 用拳頭打；scatter 撒、散開。
【單字】ankle：腳踝。`},
    // 9
    {sec: "詞彙題", q: "Hundreds of residents received free testing _____ from the city government to find out if their water contained any harmful chemicals.",
     opts: ["kits", "trials", "zones", "proofs"], ans: "A",
     exp: `【題意】數百名居民拿到市政府免費的檢測 ____，用來查出水裡有沒有有害化學物質。
【理由】testing kit 是「檢測工具組」，是可以拿到手、自己用來檢驗的東西。
【其他選項】trial 試驗、審判；zone 區域；proof 證據。
【單字】resident：居民。contain：含有。`},
    // 10
    {sec: "詞彙題", q: "The 2011 Nobel Peace Prize was awarded _____ to three women for the efforts they made in fighting for women’s rights.",
     opts: ["actively", "earnestly", "jointly", "naturally"], ans: "C",
     exp: `【題意】2011 年諾貝爾和平獎 ____ 頒給三位女性，表揚她們爭取女權的努力。
【理由】一個獎由三個人一起得，用 jointly（共同地），awarded jointly to 是「共同頒給」。
【其他選項】actively 積極地；earnestly 認真誠懇地；naturally 自然地。
【單字】award：頒發。`},
    // 11
    {sec: "詞彙題", q: "The company is _____ and making great profits under the wise leadership of the chief executive officer.",
     opts: ["applauding", "flourishing", "circulating", "exceeding"], ans: "B",
     exp: `【題意】在執行長英明的領導下，公司很 ____，而且獲利豐厚。
【理由】flourishing 是「蓬勃發展的」，和 making great profits（賺大錢）方向一致。
【其他選項】applaud 鼓掌稱讚；circulate 循環、流通；exceed 超過（後面需要受詞）。
【單字】chief executive officer：執行長。`},
    // 12
    {sec: "詞彙題", q: "It is absolutely _____ to waste your money on an expensive car when you cannot even get a driver’s license.",
     opts: ["absurd", "cautious", "vigorous", "obstinate"], ans: "A",
     exp: `【題意】連駕照都拿不到，卻花錢買昂貴的車，實在太 ____ 了。
【理由】不能開車卻買名車，很不合理。absurd 是「荒謬的」。
【其他選項】cautious 謹慎的；vigorous 精力充沛的；obstinate 固執的（通常形容人或態度）。
【單字】license：執照。`},
    // 13
    {sec: "詞彙題", q: "The problem of illegal drug use is very complex and cannot be traced to merely one _____ reason.",
     opts: ["singular", "countable", "favorable", "defensive"], ans: "A",
     exp: `【題意】非法用藥的問題很複雜，不能只歸因於某一個 ____ 原因。
【理由】one singular reason 是「單單一個原因」，singular 加強「唯一一個」的意思，和前面的 very complex（很複雜）相對。
【其他選項】countable 可數的；favorable 有利的、贊同的；defensive 防禦的。
【單字】be traced to：追溯到、歸因於。`},
    // 14
    {sec: "詞彙題", q: "The non-profit organization has _____ $1 million over five years to finance the construction of the medical center.",
     opts: ["equipped", "resolved", "committed", "associated"], ans: "C",
     exp: `【題意】這個非營利組織已經 ____ 五年內出 100 萬美元，資助興建醫療中心。
【理由】commit 錢，是「承諾投入、撥出」一筆資金。後面的 to finance（為了資助）說明這筆錢的用途。
【其他選項】equip 裝備、配備；resolve 解決、下決心；associate 聯想、使有關聯。
【單字】finance：提供資金。construction：建造。`},
    // 15
    {sec: "詞彙題", q: "One week after the typhoon, some bridges were finally opened and bus service _____ in the country’s most severely damaged areas.",
     opts: ["departed", "resumed", "transported", "corresponded"], ans: "B",
     exp: `【題意】颱風過後一週，一些橋終於開放，受災最嚴重地區的公車也 ____。
【理由】resume 是「恢復、重新開始」。橋通了，中斷的公車服務就恢復行駛。
【其他選項】depart 出發、離開；transport 運送（需要受詞）；correspond 符合、通信。
【單字】severely：嚴重地。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["as", "for", "though", "without"], ans: "D",
     exp: `【題意】事實上，到歐洲大城市旅行，如果 ____ 遇到鴿子，感覺就是不一樣了。
【理由】would not be the same without… 是「少了……就不一樣了」。上一句說鴿子是常見景象，少了牠們就不像歐洲城市。
【其他選項】as 當作、隨著；for 為了；though 雖然。三個都會變成「遇到鴿子反而不一樣」的怪意思，或文法不通。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["set up", "hang on", "take over", "break down"], ans: "C",
     exp: `【題意】但在巴塞隆納，這些鳥現在快要 ____ 這座城市的歷史中心。
【理由】take over 是「占領、接管」。鴿子多到到處排便，好像占領了市中心。
【其他選項】set up 建立；hang on 緊抓、稍等；break down 故障、分解。
【單字】threaten to：有……的危險、恐怕會。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["counting", "reducing", "displaying", "maintaining"], ans: "B",
     exp: `【題意】市議會原本提議把鴿子抓起來射殺，藉此 ____ 鴿子數量。
【理由】射殺的目的是讓數量變少，所以是 reducing。propose 後面接動名詞 V-ing。
【其他選項】counting 計算；displaying 展示；maintaining 維持。
【單字】council：議會。population：（動物的）族群數量。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["nearly", "shortly", "precisely", "similarly"], ans: "D",
     exp: `【題意】政府最後被說服，考慮另一個 ____ 有效的方法：讓鴿子避孕。
【理由】避孕和射殺都能減少數量，similarly effective 是「同樣有效的」。
【其他選項】nearly 幾乎（another nearly effective 變成「快要有效」）；shortly 不久；precisely 精確地。
【單字】birth control：避孕、節育。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["installing", "installed", "to install", "having installed"], ans: "B",
     exp: `【題意】藥丸放在 40 個 ____ 在全市各處的鳥類餵食器裡。
【理由】餵食器是「被裝設」的，用過去分詞 installed 修飾 bird feeders，等於 which were installed。
【其他選項】installing 是主動，餵食器不會自己裝東西；to install 表示「將要去裝」；having installed 是主動完成式，意思不對。
【文法】名詞＋過去分詞：表示被動的後位修飾。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["if it isn’t", "as you can see", "not to mention", "with regard to"], ans: "C",
     exp: `【題意】一生被雷打中的機率是三千分之一，____ 被打中七次的機率。
【理由】not to mention 是「更不用說」。一次都很難了，七次的機率當然更低。
【其他選項】if it isn’t 如果它不是；as you can see 如你所見；with regard to 關於。三個都無法表達「更不用說」。
【單字】odds：機率。life span：壽命。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["piloted", "rejected", "survived", "tracked"], ans: "C",
     exp: `【題意】Sullivan 被雷打中七次，而且每一次電擊都 ____！
【理由】後面還有他第五、六、七次的經歷，表示他每次都沒死。survive 是「從……中存活」。
【其他選項】pilot 駕駛、試行；reject 拒絕；track 追蹤。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["fearful of", "critical of", "doubtful about", "positive about"], ans: "A",
     exp: `【題意】第四次被打中後，Sullivan 變得 ____ 死亡，打雷時會採取防範措施。
【理由】後面的 took precautions（小心防備）表示他開始害怕，fearful of 是「害怕」。
【其他選項】critical of 批評；doubtful about 懷疑；positive about 對……樂觀。
【單字】precaution：預防措施。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["coming after", "getting over", "holding on to", "watching out for"], ans: "A",
     exp: `【題意】他勘查露營地時，覺得有一朵雲正在 ____ 他，拼命想跑開。
【理由】come after 是「追趕」。前一次雷雲 chased（追）他，這次說 The same thing happened again（同樣的事又發生）。
【其他選項】getting over 從……中恢復；holding on to 緊抓著；watching out for 提防、留意（雲不會提防他）。
【單字】survey：勘查。campground：露營地。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["was", "had been", "would be", "would have been"], ans: "D",
     exp: `【題意】他說：「如果上帝真要對付我，第一道雷就 ____ 足夠了。」
【理由】這是和過去事實相反的推論：第一道雷發生在過去，結果子句用 would have ＋ p.p.（would have been）。意思是「第一下就夠了，不必打七次」。
【其他選項】was、had been 不是假設語氣的結果子句；would be 指現在或未來，和過去的第一道雷不合。
【文法】條件子句講現在的看法（If he was），結果講過去（would have been），兩邊時間可以不同。
【單字】be after someone：找某人麻煩、追著某人。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["home to", "covers of", "roofs over", "room for"], ans: "A",
     exp: `【題意】但是南美洲、非洲和印尼的一些山脈也 ____ 冰河和冰層。
【理由】be home to 是「是……的所在地、擁有」。
【其他選項】covers of ……的封面或覆蓋物；roofs over ……上方的屋頂；room for 容納……的空間。三個都不是「山上有冰河」的慣用說法。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["occasional", "elaborate", "immediate", "offensive"], ans: "C",
     exp: `【題意】上升的氣溫正對巴布亞最後的熱帶冰河造成 ____ 威脅。
【理由】冰層變薄速度是原來的五倍多，十年內就會消失，威脅就在眼前。immediate threat 是「立即的威脅」。
【其他選項】occasional 偶爾的；elaborate 精心製作的；offensive 冒犯人的、攻擊性的。
【單字】pose a threat：造成威脅。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["Have", "Had", "Having", "Having been"], ans: "C",
     exp: `【題意】____ 已經縮小 85%、只剩 0.5 平方公里，巴布亞的冰河十年內將完全消失。
【理由】兩個子句主詞相同（Papua’s glaciers），前面可改成分詞構句。「已經縮小」是完成的事，shrink 在這裡是主動，所以用 Having shrunk。
【其他選項】Have、Had 放在句首沒有主詞也沒有連接詞，文法不通；Having been 後面接 shrunk 變成被動「被縮小」，冰河是自己縮小的。
【文法】Having ＋ p.p.：表示比主要子句更早完成的動作。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["cultural", "moral", "political", "environmental"], ans: "A",
     exp: `【題意】冰河消失也會帶來重大的 ____ 衝擊。對許多巴布亞原住民來說，冰層是神聖的象徵。
【理由】後面講的是信仰和象徵，山谷是神的手腳、冰河是神的頭，屬於 cultural（文化的）衝擊。
【其他選項】moral 道德的；political 政治的；environmental 環境的。空格後的內容都在講原住民的信仰，不是在講道德、政治或生態。
【單字】indigenous：原住民的。sacred：神聖的。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["kept balanced", "made released", "seen dismissed", "left unchecked"], ans: "D",
     exp: `【題意】研究警告，如果溫室氣體被 ____、氣溫持續上升，巴布亞的冰河只是「第一個消失的」。
【理由】left unchecked 是「放任不管、不加控制」，這樣氣溫才會繼續上升。
【其他選項】kept balanced 保持平衡（就不會是壞事）；made released 文法不通（make 後面接過去分詞不能這樣用）；seen dismissed 被看到遭駁回，意思不通。
【文法】leave ＋ 受詞 ＋ 過去分詞，被動就是 be left unchecked。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "J",
     exp: `【題意】研究顯示，____ 運動量（即使一天只有 15 分鐘）就有幫助。
【理由】空格修飾 amounts，後面舉例 just 15 minutes，表示量不大。modest 是「適度的、不大的」。
【單字】modest：適度的、不多的。laborious：費力的。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "G",
     exp: `【題意】運動讓你快樂，而且你不必是健身 ____ 才做得到。
【理由】a fitness fanatic 是「健身狂熱者」。空格前有 a，需要一個指人的單數名詞。
【單字】fanatic：狂熱者。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "F",
     exp: `【題意】你要做的是把「慢慢開始、開心就好」當作一句要 ____ 的座右銘。
【理由】motto to abide by 是「要遵守的座右銘」。不定詞修飾名詞時，abide by 的介系詞 by 要保留。
【單字】abide by：遵守。motto：座右銘。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "H",
     exp: `【題意】「沒有痛苦就沒有收穫」現在被認為過時了，____ 健康研究證明運動不必痛才有效。
【理由】和 old-fashioned（過時的）相對，是 current（目前的、最新的）研究。
【單字】current：目前的。effective：有效的。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "D",
     exp: `【題意】你可能會 ____：如果運動不讓你覺得痛，就代表沒效。
【理由】might 後面接原形動詞，再接 that 子句。argue that 是「主張、認為」，這裡提出一般人可能有的想法，下一句再反駁。
【單字】work out：運動、健身。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "E",
     exp: `【題意】健身教練說，身體上 ____ 的運動可能讓你喘、肌肉暫時痠痛。
【理由】會讓人喘和痠的是費力的運動，demanding 是「吃力的、要求高的」。
【單字】demanding：費力的。temporarily：暫時地。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "C",
     exp: `【題意】事實上，如果運動會痛，它可能 ____ 受傷或肌肉拉傷。
【理由】may 後面接原形動詞。point to 是「顯示、指向」，疼痛代表可能已經受傷。
【單字】point to：顯示。strain：拉傷。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "B",
     exp: `【題意】走路、游泳、伸展等運動，不會有有些人聯想到運動的那種 ____ 或不適，也能有效果。
【理由】空格和 discomfort（不舒服）用 or 並列，又和前面的 ache 相呼應，所以是 soreness（痠痛）。
【單字】soreness：痠痛。associate A with B：把 A 和 B 聯想在一起。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "A",
     exp: `【題意】即使短時間的低衝擊運動，也是改善健康的有力 ____。
【理由】a means to V 是「做……的方法、手段」。a powerful means to improve your health 就是改善健康的有力方法。
【單字】means：方法（單複數同形）。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "I",
     exp: `【題意】所以不管多忙，每天都試著 ____ 運動。
【理由】try to 後面接原形動詞。make time for 是「撥出時間做」。
【單字】for the sake of：為了……的好處。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "What is the purpose of this passage?",
     opts: ["To argue for the benefits of [i]nopales[/i].", "To introduce a new source of energy.", "To predict the future agriculture policy of Mexico.", "To change people’s ideas about energy consumption."], ans: "B",
     exp: `【題意】這篇文章的目的是什麼？
【理由】第一段最後帶出主題：仙人掌的新用途是 producing renewable energy（生產再生能源），後面各段都在介紹這件事，所以是 introduce a new source of energy。
【其他選項】
・argue for the benefits of nopales：文章不是在全面推銷仙人掌的好處，重點只在發電。
・agriculture policy：沒有談墨西哥的農業政策。
・energy consumption：講的是能源來源，不是改變大家的用電觀念。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following is [b]NOT[/b] mentioned as a function of the prickly pear?",
     opts: ["For treating illnesses.", "For personal hygiene.", "For food and beverage.", "For gardening and landscaping."], ans: "D",
     exp: `【題意】下列何者沒有被提到是仙人掌的用途？
【理由】gardening and landscaping（園藝造景）全文都沒有提到。
【其他選項】
・treating illnesses：第一段的 medicines（藥物）。
・personal hygiene：第一段的 shampoos（洗髮精）。
・food and beverage：第一段的 eat it, drink it。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following statements about the prickly pear cactus is true?",
     opts: ["Its soft inner part is often discarded.", "It was not discovered until the modern era.", "It turns into 200,000 tons of waste in Mexico each year.", "It appears in a prominent place on Mexico’s national flag."], ans: "D",
     exp: `【題意】關於梨果仙人掌，哪個敘述正確？
【理由】第一段說它 occupies a prime spot on Mexico’s national flag（在國旗上占重要位置），也就是在國旗的顯眼處。
【其他選項】
・soft inner part is often discarded：被丟掉的是外皮，果肉一直有在利用。
・not discovered until the modern era：古代阿茲特克人就把它當神聖植物。
・200,000 tons of waste：200,000 噸是每年的產量，不是廢料量。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "What advantage does the prickly pear cactus have over other biofuel crops?",
     opts: ["It generates more energy.", "It will not influence food prices.", "It may replace feed for livestock.", "It can increase global food production."], ans: "B",
     exp: `【題意】和其他生質燃料作物相比，仙人掌有什麼優勢？
【理由】第四段說只用外皮發電，果肉仍當食物，will not put pressure on food prices（不會推高糧價）。
【其他選項】
・generates more energy：沒有比較發電量。
・replace feed for livestock：沒有提到牲畜飼料。
・increase global food production：只說不和糧食生產爭水爭地，沒說能增加全球糧食。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "How is the information in the passage organized?",
     opts: ["In order of time.", "By cause and effect.", "In order of importance.", "By definition and illustration."], ans: "A",
     exp: `【題意】文章的資訊是怎麼安排的？
【理由】依序是西元前 450 年、中世紀、亨利五世、15 世紀、第一次世界大戰，照時間先後排列。
【其他選項】
・cause and effect：沒有用因果關係串起各段。
・order of importance：沒有比較哪個比較重要。
・definition and illustration：不是先下定義再舉例。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following statements is true about the earliest travel document?",
     opts: ["It was issued by the king of Judah.", "It was given to an official of Persia.", "It appeared more than three thousand years ago.", "It served to invite people to travel beyond the river."], ans: "B",
     exp: `【題意】關於最早的旅行文件，哪個敘述正確？
【理由】第一段說 Nehemiah 是服侍波斯國王的官員，國王給他一封信，所以這份文件是發給一位波斯的官員。
【其他選項】
・issued by the king of Judah：發信的是波斯國王，Judah 是他要去的地方。
・more than three thousand years ago：約西元前 450 年，距今約兩千五百年，不到三千年。
・invite people to travel：信是請沿途省長讓他安全通過，不是邀請別人去旅行。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "When did the term “passport” start being used?",
     opts: ["In about 450 B.C.", "During World War I.", "In the 16[sup]th[/sup] century.", "During King Henry V’s reign."], ans: "C",
     exp: `【題意】passport 這個詞什麼時候開始使用？
【理由】第三段說最早紀錄在 15 世紀的法案，而這個詞 came into use about a century later（約一百年後才使用），15 世紀加一百年是 16 世紀。
【其他選項】
・About 450 B.C.：是最早類似護照的文件出現的時間。
・World War I：是現代樣式的護照開始使用的時間。
・King Henry V’s reign：他被認為發明了護照，但這個詞是後來才有。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following is [b]NOT[/b] mentioned in the passage as a form of passport?",
     opts: ["A letter.", "A receipt.", "A proof of identity.", "A list of seaports."], ans: "D",
     exp: `【題意】下列何者沒有被提到是護照的一種形式？
【理由】中世紀歐洲的文件列的是 towns and cities（城鎮清單）。seaports（海港）只是說去那裡一般不需要文件，沒有「海港清單」這種護照。
【其他選項】
・A letter：波斯國王給的信。
・A receipt：伊斯蘭哈里發國的納稅收據。
・A proof of identity：亨利五世讓臣民在國外證明身分。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: `Which of the following is the closest illustration of Benjamin Franklin’s invention?
[img:gsat-110e-49.jpg 785x269]`,
     opts: ["圖(A)", "圖(B)", "圖(C)", "圖(D)"], ans: "D", keep: true,
     exp: `【題意】哪一張圖最接近富蘭克林的發明？
【理由】依第二段的描述：玻璃半球用鐵棒橫向串起、由大到小套在一起，接上像紡車的輪子，用腳踏控制旋轉。圖(D) 有一排由大到小串起的碗狀物、側面的輪子和下方的踏板。
【其他選項】
・圖(A)：一個個直立排放的玻璃杯，是他改良之前的 musical glasses。
・圖(B)：架上掛著一排排鐘，不是玻璃半球。
・圖(C)：有大輪子，但看起來是紡織用的機器，沒有玻璃半球。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following statements is true about how the glass armonica works?",
     opts: ["Water has to be poured into the glass hemispheres.", "Colored paint makes it sound better and last longer.", "An iron rod is used to strike the thicker glass hemispheres.", "The performer’s fingers have to be slightly wet when playing it."], ans: "D",
     exp: `【題意】關於玻璃琴的運作方式，哪個敘述正確？
【理由】第二段說富蘭克林 moistened his fingers（把手指沾濕），按在旋轉的玻璃杯緣上發聲。
【其他選項】
・Water has to be poured into：沾濕的是手指，不是把水倒進玻璃半球。
・Colored paint makes it sound better：顏色只是用來辨認音符。
・An iron rod is used to strike：鐵棒是用來串起玻璃半球的，不是拿來敲。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "According to the passage, why did the glass armonica lose its popularity?",
     opts: ["The skill of playing the glass armonica was very hard to master.", "Famous musicians like Beethoven had problems composing for it.", "Concert halls became too big for its music to be heard by the audience.", "Reviewers in that time indicated that it was clumsy and not fashionable."], ans: "C",
     exp: `【題意】玻璃琴為什麼不再流行？
【理由】最後一段說音樂移到 19 世紀的大型音樂廳，沒有擴音，玻璃琴的聲音根本聽不到。
【其他選項】
・skill … hard to master：沒有說很難學。
・Beethoven had problems composing：貝多芬有為它作曲，沒說遇到困難。
・clumsy and not fashionable：樂評說它聲音很美，可惜只有聽得到的時候才行。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "What does the highlighted “[b]they[/b]” in the second paragraph refer to?",
     opts: ["Iron rods.", "Hemispheres.", "Colored notes.", "Musical pitches."], ans: "B",
     exp: `【題意】第二段的 they 指什麼？
【理由】鐵棒穿過每個半球頂端的洞，so that they could nest together from largest to smallest（讓它們能由大到小套在一起）。能套在一起的是玻璃半球（Hemispheres）。
【其他選項】
・Iron rods：鐵棒只有一根，是用來串東西的。
・Colored notes：顏色是用來標示音名，不是能套疊的物體。
・Musical pitches：音高是聲音，不能由大到小套在一起。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "What is the passage mainly about?",
     opts: ["The new addition to Morgan’s Wonderland.", "The establishment and features of a special theme park.", "The advanced technological devices in Morgan’s Wonderland.", "The needs of people who suffer from physical and mental disabilities."], ans: "B",
     exp: `【題意】這篇文章主要在講什麼？
【理由】全文先講樂園為什麼建立，再介紹開幕、票價、設施和擴建，就是「一座特別主題樂園的成立與特色」。
【其他選項】
・new addition：新園區只在倒數第二段提到。
・advanced technological devices：GPS 手環只是其中一項。
・needs of people … disabilities：文章主角是樂園，不是在分析身心障礙者的需求。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "What does “[b]ultra-accessible[/b]” in the second paragraph imply?",
     opts: ["It’s easy for all visitors to use the facilities.", "Admission is free for people young and old.", "Wheelchairs are provided for every featured attraction.", "Morgan’s Wonderland is situated in a convenient location."], ans: "A",
     exp: `【題意】第二段的 ultra-accessible 暗示什麼？
【理由】accessible 是「容易進入、使用的」，ultra 是「極度」。後面說各年齡、各種能力的人都能一起玩，第三段也說設施讓輪椅使用者能玩，表示所有遊客都能方便使用。
【其他選項】
・Admission is free：只有特殊需求的遊客免費。
・Wheelchairs are provided：是設施能讓輪椅上去，不是每個景點都提供輪椅。
・convenient location：和地點方不方便無關。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following is [b]NOT[/b] mentioned as a fun activity in the park?",
     opts: ["Fishing.", "Driving.", "Hiking.", "Picnicking."], ans: "C",
     exp: `【題意】下列何者沒有被提到是園內的活動？
【理由】全文沒有提到 hiking（健行）。
【其他選項】
・Fishing：catch-and-release fishing lake（釣了放回的釣魚湖）。
・Driving：Off-Road Adventure 可以試駕車技。
・Picnicking：園內有 picnic areas（野餐區）。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following statements is true about Morgan’s Wonderland?",
     opts: ["Waterproof chairs enable visitors to roam all over the park.", "Morgan’s Inspiration Island includes 25 acres of attractions.", "The success of the park is exactly what Morgan intended to achieve.", "GPS bands allow visitors to enjoy the convenience of the electronic devices."], ans: "D",
     exp: `【題意】關於 Morgan’s Wonderland，哪個敘述正確？
【理由】第三段說 GPS 手環讓遊客掌握彼此位置，還能參加電子活動，例如刷手環拍照寄到電子郵件，也就是享受電子裝置的便利。
【其他選項】
・Waterproof chairs … all over the park：防水輪椅是在戲水區用的。
・Inspiration Island includes 25 acres：25 英畝是原本樂園的設施面積。
・exactly what Morgan intended：建園的是爸爸 Hartman，不是 Morgan 的計畫。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
根據新聞報導，每年全球有超過百萬人在道路事故中喪失性命。`,
     sol: `According to news reports, more than a million people around the world lose their lives in road accidents every year.
可以換的寫法：over one million；worldwide；traffic accidents；each year
（大考中心這一年只公布關鍵詞和評分原則，整句由 Claude 依關鍵詞寫成。）`,
     exp: `【重點】
・根據新聞報導：According to news reports，後面加逗號。
・超過百萬人：more than a million people 或 over one million people。
・在道路事故中：in road accidents 或 in traffic accidents。
・喪失性命：lose their lives。
・每年：every year 或 each year，year 用單數。
・全球：around the world 或 worldwide。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
因此，交通法規必須嚴格執行，以確保所有用路人的安全。`,
     sol: `Therefore, traffic regulations must be strictly enforced to ensure the safety of all road users.
可以換的寫法：Thus；traffic laws；in order to ensure
（大考中心這一年只公布關鍵詞和評分原則，整句由 Claude 依關鍵詞寫成。）`,
     exp: `【重點】
・因此：Therefore 或 Thus，後面加逗號。
・交通法規：traffic regulations 或 traffic laws。
・必須嚴格執行：must be strictly enforced，法規是「被執行」，要用被動。
・以確保：to ensure 或 in order to ensure。
・所有用路人的安全：the safety of all road users。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`}
  ]
});
