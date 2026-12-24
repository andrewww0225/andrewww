// 學科能力測驗 英文 115 學年度，52 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-115", name: "115 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["B", "C", "B", "A", "D", "A", "C", "B", "C", "D", "B", "C", "D", "D", "A", "A", "B", "D", "B", "C", "E", "G", "F", "D", "A", "J", "B", "I", "H", "C", "C", "E", "A", "B", "C", "D", "A", "C", "D", "A", "A", "B", "C", "D", "A", "D", "／", "／", "ADE", "／"],
  passages: {
    "11-15": {title: "白犀牛的「社群網站」", text: `From the campfire to the café, people have always gathered together to share the latest news. White rhinoceroses, __11__, do the same thing—only their choice of meeting place is a giant pile of poop.
A new study indicates that rhinos have a smelly way to __12__. Scientists studying white rhinos in South Africa have found that these animals leave messages in their poop. In particular, they leave their poop in the same place for all the other members in the group to smell—just like humans leaving messages on social media. Furthermore, different rhinos leave different chemicals in their poop, which provide important __13__ about the age, sex, general health, and reproductive conditions of each specific rhino. This is of great significance for the peace and harmony in the group. When all members in a group know what’s going on with each other, it is __14__ that they will fight.
The researchers have even made “fake poop” to see how different rhinos would react. They find that dominant males are particularly __15__ the “fake poop” that carries chemicals from females ready to mate. The males sniff it for longer duration and come back to the same spot more frequently, a clear sign that they are gathering information about mating opportunities from the poop.`,
      tr: "人類總是聚在一起分享消息，白犀牛也一樣，只是牠們的聚會地點是一大堆糞便。研究南非白犀牛的科學家發現，牠們在糞便裡留下訊息，而且會把糞便留在同一個地方，讓群體裡的成員聞，像在社群媒體留言。每隻犀牛的化學物質不同，可以看出年齡、性別、健康和生育狀況，對群體的和平很重要：大家知道彼此的狀況，就比較不會打架。研究人員還做了假糞便，發現強勢的公犀牛對帶有準備交配的母犀牛氣味的假糞便特別有反應，聞比較久，也更常回來。"},
    "16-20": {title: "點心的由來", text: `The history of [i]dim sum[/i] stretches back to the early days of the Silk Road, an ancient network of trade routes connecting the East and the West. Those who traveled along the routes through China needed places to rest. Teahouses thus sprang up to __16__ the weary travelers, offering them a cup of tea to help them regain energy. But the culinary art of [i]dim sum[/i] __17__, for it was considered inappropriate to pair tea with food. Centuries later, the ability of tea to aid in digestion finally became known. Teahouse owners therefore began providing bite-sized snacks as an accompaniment, and the tradition of these Cantonese delicacies was born.
[i]Dim sum[/i] is more than just an example of Chinese cuisine. It is __18__ an enjoyable dining experience that can span hours. The small portions were designed to merely “touch the heart,” as the name literally means, and __19__ were first enjoyed as snacks. The small size allows the customer to order a great variety of dishes, creating a banquet of different tastes and flavors. It is customary for big groups to enjoy simple dishes together as __20__. Ultimately, [i]dim sum[/i]—the food—is only a small part of the [i]dim sum[/i] experience.`,
      tr: "點心的歷史可以追溯到絲路早期。旅人需要休息，茶館就出現，讓疲累的旅人喝杯茶恢復精神。但當時還沒有點心，因為大家認為茶配食物不合適。幾百年後，大家知道茶能幫助消化，茶館才開始提供一口大小的小吃，廣東點心就這樣誕生。點心不只是食物，更是可以持續好幾個小時的愉快聚餐。份量小，是為了「點一下心」，一開始就是當小吃吃的，也讓客人可以點很多種。大家常常一群人一起吃，是快樂的社交活動。"},
    "21-30": {title: "怎麼睡午覺最好？", text: `Are you feeling a little guilty about your daily mid-afternoon snooze? Well, you don’t need to. Taking a nap in the middle of the day is by no means __21__. In fact, you are giving your brain and your body some time to recharge and turn up refreshed.
Research has shown that napping is linked with brain size and __22__; specifically, it can boost our cognition and memory. In our early 20s, our brain starts shrinking, which gradually slows cognition and increases dementia __23__ in later life. The brain size of habitual nappers, however, is found to be better preserved. This suggests that napping may significantly __24__ age-related brain shrinkage, and thus lower the possibility of developing dementia. Neurologists also confirm that naps can enhance memory and learning. For students cramming for college exams, napping will help __25__ acquired knowledge and learned skills.
Understanding how to perfect your nap is vital for reaping its benefits. To begin with, you need to find out the ideal length of a nap. Some studies recommend napping for 20 to 40 minutes, while others __26__ shorter naps, such as 15 to 20 minutes. The best nap length, however, may __27__ a person’s physical condition and fatigue level. For some people, even a five-minute nap can bring about surprisingly __28__ benefits.
Furthermore, the environment where naps are taken also plays an important role. A dark space with little distraction is ideal for napping. So, find yourself a quiet place with __29__ light or with blackout curtains. If you can’t find a dark room, consider wearing a sleep mask. You can also add some soothing nature sounds to create a relaxing __30__, which can make your naps more effective.`,
      bank: ["retain", "depend on", "atmosphere", "delay", "unproductive", "risk", "function", "minimal", "dramatic", "point to"],
      tr: "睡午覺不用覺得有罪惡感，它絕對不是浪費時間，反而讓大腦和身體充電。研究發現午睡和大腦的大小、功能有關，能增強認知和記憶。人 20 歲出頭，大腦就開始縮小，老年失智的風險增加；習慣午睡的人，大腦比較不會縮小。午睡也能幫準備考試的學生記住學過的東西。要睡得好，先找適合的長度：有的研究建議 20 到 40 分鐘，有的建議 15 到 20 分鐘，要看個人的身體和疲勞程度，有時 5 分鐘就很有效。環境也很重要，要找光線少的安靜地方，或戴眼罩，加上自然的聲音營造放鬆的氣氛。"},
    "31-34": {title: "微笑代表什麼？", text: `Smiling is a gesture that many people engage in dozens of times a day without thought. Most people believe that smiling is an expression of good feelings, a simple way to show happiness and friendliness. But does this hold true across time and cultures?
__31__ In the West, for example, portraits of men and women before the 1700s typically depicted them with a serious, unsmiling expression. The absence of smiles stemmed partly from the attempt to hide their decayed teeth caused by poor dental hygiene. More importantly, smiling and laughter had long been perceived in the society as manifestations of a lack of self-control and good manners. Paintings with white-toothed smiles emerged after the 1700s, with the gradual rise of a culture that valued perception and responsiveness.
Recent studies also show that interpretations of smiling may vary from culture to culture. While in most cultures smiling is associated with positive emotions, in certain cultures the same person can be judged as less intelligent when smiling. __32__
The amount people smile is culturally influenced as well. People smile more when they are from countries that are high in individualism and low in population. These are often places where the needs and rights of the individual take precedence over those of the group. __33__ Newcomers from different parts of the world are found to smile more. Without a shared language, they often resort to smiling to get along with others. For them, smiling is a straightforward way to indicate that one is reliable and trustworthy.
__34__ As many psychologists now point out, this simple gesture is in fact far more complicated than it may appear.`,
      bank: ["Another crucial factor is a society’s immigration diversity.", "Various factors have thus contributed to the phenomenon of smiling.", "For most of recorded human history, the open smile has been deeply unfashionable.", "A genuine smile indicates contentment, while a forced smile suggests underlying distress.", "In fact, there is a well-known Russian proverb that goes, “Smiling with no reason is a sign of stupidity.”"],
      tr: "大家每天笑很多次，都覺得微笑代表開心和友善。但在不同時代和文化都是這樣嗎？其實在大部分的歷史裡，露齒的笑並不流行。1700 年代以前，西方肖像畫的人大多很嚴肅，一部分是牙齒不好，更重要的是社會認為笑代表沒有自制力、沒禮貌；1700 年代後才出現笑著露白牙的畫。不同文化對笑的看法也不同：有些文化覺得愛笑的人比較不聰明，俄國還有句諺語說「沒理由的笑是愚蠢的表現」。人笑多少也受文化影響：重視個人、人口少的國家笑得多；移民多的社會也是，因為沒有共同語言，要靠微笑和別人相處。很多因素都影響微笑，它比看起來複雜。"},
    "35-38": {title: "沙克爾頓和「堅忍號」", text: `In March 2022, the Endurance—the lost vessel of the famed polar explorer Ernest Shackleton—was found in Antarctica, 107 years after it sank. The news made headlines around the world, not only for the incredible achievement of the search team, but because the discovery marked the final chapter in a legendary story of extraordinary courage and perseverance.
On August 4, 1914, Sir Ernest Shackleton, along with a skilled crew of 27, set sail on the Endurance toward the South Pole, hoping to make the first land crossing over Antarctica. From Plymouth, UK, the team arrived in Buenos Aires, Argentina, and on November 5 reached South Georgia Island, the last settlement of civilization en route to Antarctica. There, the real challenge began. Two days after leaving South Georgia in December, the Endurance encountered floating ice, and was soon completely trapped in pack ice.
The worthy vessel held up for nine months, drifting down south slowly and then pushed northward by the ice. Gradually, the pressure from the ice buckled the planks. Freezing water rushed in and [b]exacerbated the situation[/b]. On October 27, 1915, Shackleton ordered his crew to abandon the ship, pitching tents on the ice a mile and a half away. Weeks later, they watched the Endurance sink beneath the Weddell Sea.
The next five months, the crew camped out on the pack ice as it drifted north, surviving on penguins, seals, and seaweed. Finally, the ice broke up enough for them to escape in lifeboats. For seven days, they sailed more than a hundred miles to the uninhabited Elephant Island. But the crew couldn’t survive long there. So, Shackleton made a dangerous attempt to get help: With five crew members, he sailed 800 miles over 16 days across freezing, stormy seas to South Georgia Island. Then the group hiked for 36 hours across the island to reach a whaling station.
Help was almost at hand, but ice and bad weather hindered their return. On August 30, 1916, Shackleton finally got back to Elephant Island with a ship big enough to rescue the rest of his men. All the members of the expedition team survived, but the Endurance remained lost under the sea until its discovery in 2022.`,
      tr: "2022 年 3 月，探險家沙克爾頓的船「堅忍號」在南極被找到，這時它已經沉了 107 年。1914 年 8 月 4 日，沙克爾頓帶著 27 名船員從英國出發，想第一個橫越南極大陸。他們經過阿根廷，11 月 5 日到南喬治亞島，12 月離開兩天後遇到浮冰，被困在冰裡。船撐了九個月，隨冰先往南漂、再往北，最後被冰壓壞進水，1915 年 10 月 27 日棄船，幾週後沉入威德爾海。船員在漂流的冰上露營五個月，靠企鵝、海豹、海草活下來，再坐救生艇七天到無人的象島。沙克爾頓帶五個人航行 800 英里回南喬治亞島求救，又走了 36 小時到捕鯨站。1916 年 8 月 30 日，他回到象島救出所有人。"},
    "39-42": {title: "螺旋梯", text: `In many old castles in Europe, visitors often find a fantastic spiral staircase, which provides a captivating focal point as it winds up the building. This prominent structure actually has a long and rich heritage.
In the Old Testament, reference is made to spiral staircases in the Temple of Solomon, suggesting that they were already in use by around 1,000 BC. The oldest spiral staircase still standing today is at Trajan’s Column in Rome. The staircase was built in 113 AD, with a total of 185 steps carved in stone and marble. Around this time, spiral staircases began to find much wider use in Roman architecture and across Europe.
Throughout the Middle Ages, winding staircases became a well-established feature of European castles, mainly for their advantages in helping to defend against attackers. To begin with, these staircases were quite narrow, so attackers would have to ascend one at a time, making it impossible to launch a mass attack. Also, the stairs were designed to turn clockwise upwards. This means that ascenders would have their right hand tight against the narrowest part of the staircases, close to the central pole, and as a result were unable to use their sword effectively. The attackers’ challenge was further complicated by the uneven steps of the staircase, often strategically designed by the castle owners. The defenders, living in the castles, were familiar with the stair pattern and could retreat up [b]them[/b] very swiftly; while the attackers were much more likely to stumble and fall, particularly in the dimly lit confines of the staircase.
Being associated with medieval castles and kings, spiral staircases gradually won popularity in European architecture, with new materials emerging to cope with customers’ needs. In Victorian times, cast iron spiral staircases were popular for public buildings and homes for the rich. In the latter half of the 20[sup]th[/sup] century, steel frames became cost-effective, and thus affordable for a much wider staircase market. Then, steel spiral staircases as fire escape stairs appeared in many buildings. Today, spiral staircases come in a wide variety of materials: steel, wood, concrete, and recently even glass. The timeless appeal of their classical design makes spiral staircases a much-desired feature in luxury homes, offices, and public buildings nowadays.`,
      tr: "歐洲很多古堡都有吸引人的螺旋梯。舊約聖經提過所羅門聖殿有螺旋梯，可見西元前 1000 年左右就有了；現存最老的在羅馬圖拉真柱，西元 113 年用石頭和大理石做的，共 185 階。中世紀的城堡常用它來防守：樓梯很窄，敵人只能一個一個上來；往上是順時針轉，敵人的右手靠近中間的柱子，不方便揮劍；階梯高低不平，熟悉的守軍可以快速往上退，敵人卻容易跌倒。後來它在歐洲建築流行，材料也一直改變：維多利亞時代用鑄鐵，20 世紀後半用鋼，現在有鋼、木、混凝土，甚至玻璃。它的設計很經典，是豪宅、辦公室和公共建築喜歡的特色。"},
    "43-46": {title: "地圖的上面為什麼是北方？", text: `Have you ever wondered why north comes at the top of a map? Well, north may seem a natural choice for the top spot today, but that wasn’t always the case.
Documents from ancient times indicate that many maps in early ages were pointing to the east, where the sun rose. In ancient India, for example, maps were most likely oriented to the east. Though there is no physical evidence to support [b]this[/b], the word [i]dakshina[/i] “south” in Indian languages also means “right,” suggesting that ancient Indians were oriented toward the east, and therefore south was on their right-hand side. Ample evidences from the Old Testament also suggest that east was at the top of maps in pre-Biblical and Biblical eras, a reason why east is still referred to as the “Orient” today.
In the oldest surviving maps, south is at the top, and north points down. Early Egyptian maps showed south on top, most likely because the Nile, vital to Egyptian livelihood, originated in the south. As rivers were believed to flow downward, “up” was therefore south. Map makers in Arabia also drew maps with south on top since the earliest Muslims lived north of Mecca, and a south-oriented map would show the followers looking up toward their holy city.
The preference for north arose during the European age of exploration. At the time, sailors relied on the North Star to find their way across the Mediterranean and later the Atlantic. By the 16[sup]th[/sup] century, when Europe’s search for trading routes was at its peak, maps became Eurocentric, with north on top. The expansion of European imperialism in the following centuries further established the “north up” practice as the standard.
Today, map orientation is taking on a new perspective. In perhaps our most common interaction with maps—the use of GPS systems on our phones and in our cars, directions have ceased to be as important. The layouts are dynamic, oriented toward our travel path.
So, perhaps the north-on-top practice is less a rule and more [b]a blip[/b]. After centuries of technological advancements, it seems we’ve ended up right where we began in ancient times: with ourselves in the middle, and our destinations at the top.`,
      tr: "現在地圖上面都是北方，但以前不一定。古代很多地圖朝東，也就是太陽升起的方向；古印度語的「南」也有「右」的意思，表示他們面向東方。舊約聖經也顯示當時地圖上面是東方，所以東方到現在還叫 Orient。現存最老的地圖是南方在上：埃及人的尼羅河從南方流來，水往下流，所以南方在上；阿拉伯人把南方放上面，因為早期的穆斯林住在麥加北邊，這樣就會往上看聖城。歐洲大航海時代，水手靠北極星找方向，16 世紀起地圖以歐洲為中心，北方在上，後來帝國主義讓它變成標準。現在用手機和車上的 GPS，地圖跟著我們的方向轉，方向已經沒那麼重要。所以北方在上也許只是暫時的現象。"},
    "47-50": {title: "奇妙村的特色商店", text: `Located along the sparkling coastline of the Pacific Ocean, Wonder Village is a famous indigenous district in eastern Taiwan. The historic village exhibits the traditional way of life of the tribe there. However, it does not live in the past. As numerous new restaurants and shops have sprung up in recent years, it has become not only a cultural center but also a unique commercial zone. The following six shops are examples of some of the specialty stores there.
【Oh Eco】Greatly concerned about the presence of fake “green” products on the market, Alice Bao decided to open this shop. She sells environmentally friendly items such as reusable bottles, bamboo toothbrushes, and soy candles. “Here everyone looks out for each other and the neighborhood,” she says. “There’s a sense of community in the area.”
【After Work】Neighborhood beer lovers rejoiced when After Work moved in last summer. “We knew we were coming into a really cool neighborhood,” says co-owner Joey Ma. Aside from handcrafted beer, the menu boasts hand-made gourmet pizzas such as the Yummy Duck n’ Cheese, loaded with roast duck and, yes, creamy delicious cheese. A truly unique blend!
【Aroma Paradise】The fragrances at this scent shop are largely customized to meet the individual shopper’s taste. Owner Joseph Tang says he knew the idea would work well in this unique district: “Each store is one of a kind in Wonder Village,” he states. “Aroma Paradise wants to create a paradise for those who are looking for fragrance made for their special preferences.”
【Something Different】Looking for something unique? Yes, at this tiny antique store you can always find, as promised, something different. Open since 1996, the store features traditional-style home accessories, ranging from cabinets and chairs to picture frames and decorative mirrors.
【Beyond World】Owner Foting Mayaw opened this boutique in what he calls “the most fascinating area in Taiwan.” The shop focuses on selling various “good goods” that showcase the skill and spirit of neighborhood artisans. From fashion items to rice snacks, it carries products only from local makers and small businesses owned by indigenous people.
【The Pinery】This restaurant got its name from the pineapple farms that once populated the area. Indeed, the fruit appears in some innovative menu items (e.g., pineapple jam on the burger). “Wonder Village is much more than just a tourist destination,” says owner Carol Hon. “It is a place where the old meets the new: diverse, unique, and always full of surprises.”`,
      tr: "奇妙村在臺灣東部的太平洋邊，是有名的原住民地區，既保留部落的傳統生活，也有很多新餐廳和商店，變成文化中心和特別的商業區。六間店：Oh Eco 賣真正環保的商品，例如可以重複使用的瓶子、竹牙刷和大豆蠟燭。After Work 賣手工啤酒和特別的披薩，例如烤鴨起司口味。Aroma Paradise 替每個客人調配香味。Something Different 是古董店，賣傳統風格的家具，例如櫃子、椅子、相框和鏡子。Beyond World 是精品店，只賣當地原住民工匠和小商家的東西，從服飾到米餅都有。The Pinery 是餐廳，名字來自以前的鳳梨田，漢堡會加鳳梨醬。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "The mayor has such a ______ schedule that it takes weeks to arrange an interview with her.",
     opts: ["hasty", "tight", "diligent", "routine"], ans: "B",
     exp: `【題意】市長的行程很滿，要花好幾週才能安排訪問她。
【理由】a tight schedule 是「很滿、很緊的行程」。
【其他選項】hasty 匆忙的（形容動作或決定太急）；diligent 勤勞的（形容人）；routine 例行的。
【單字】mayor：市長。arrange：安排。`},
    // 2
    {sec: "詞彙題", q: "Jane started as an ______ art designer, but now she has a professional studio of her own.",
     opts: ["official", "instant", "amateur", "elementary"], ans: "C",
     exp: `【題意】Jane 一開始是業餘的美術設計師，現在有自己的專業工作室。
【理由】amateur 是「業餘的」，和後面的 professional（專業的）相反，but 是線索。
【其他選項】official 官方的；instant 立即的；elementary 基礎的、小學的。
【單字】studio：工作室。`},
    // 3
    {sec: "詞彙題", q: "The teaching ______ at the famous high school soon attracted more than a dozen well-qualified applicants.",
     opts: ["career", "vacancy", "expectation", "inspiration"], ans: "B",
     exp: `【題意】這所有名高中的教師職缺，很快就吸引十幾位條件很好的人來應徵。
【理由】vacancy 是「職缺」，後面的 applicants（應徵者）是線索。
【其他選項】career 職業生涯；expectation 期待；inspiration 靈感。
【單字】well-qualified：條件很好的。applicant：應徵者。`},
    // 4
    {sec: "詞彙題", q: "Designed by a young engineer, the new product has created far more profit than ______ expected.",
     opts: ["initially", "genuinely", "alternatively", "fundamentally"], ans: "A",
     exp: `【題意】這個新產品由年輕工程師設計，賺的錢比一開始預期的多很多。
【理由】initially 是「一開始」，than initially expected 是「比一開始預期的」。
【其他選項】genuinely 真誠地；alternatively 或者、另外；fundamentally 根本上。
【單字】profit：利潤。`},
    // 5
    {sec: "詞彙題", q: "It has been confirmed that a balanced ______ of fruit and vegetables is a key element to good health.",
     opts: ["dimension", "integration", "provision", "consumption"], ans: "D",
     exp: `【題意】已經證實，均衡攝取蔬菜水果是健康的關鍵。
【理由】consumption 是「攝取、食用」，consumption of fruit and vegetables 是「吃蔬菜水果」。
【其他選項】dimension 尺寸、方面；integration 整合；provision 提供（說的是給別人，不是自己吃）。
【單字】confirm：證實。key element：關鍵。`},
    // 6
    {sec: "詞彙題", q: "As a shy boy afraid of making public appearances, Timmy ______ the thought of speaking before large audiences.",
     opts: ["dreads", "stresses", "wanders", "escapes"], ans: "A",
     exp: `【題意】Timmy 個性害羞，怕公開露面，一想到要在很多觀眾面前說話就很害怕。
【理由】dread 是「非常害怕、擔心」，dread the thought of 是「一想到……就害怕」。
【其他選項】stresses 強調；wanders 閒逛；escapes 逃脫。
【單字】make public appearances：公開露面。audience：觀眾。`},
    // 7
    {sec: "詞彙題", q: "To the newly-crowned winner of the piano competition, music is his life’s ______, which he has devoted himself to whole-heartedly.",
     opts: ["resource", "impact", "passion", "emphasis"], ans: "C",
     exp: `【題意】對這位剛得到鋼琴比賽冠軍的人來說，音樂是他一生的熱情，他全心投入。
【理由】passion 是「熱情、熱愛的事」，後面 devoted himself to whole-heartedly（全心投入）是線索。
【其他選項】resource 資源；impact 影響；emphasis 強調。
【單字】devote oneself to：投入。newly-crowned：剛得冠軍的。`},
    // 8
    {sec: "詞彙題", q: "The drunk driver who shouted at passers-by and ______ them with glass bottles was quickly arrested by the police.",
     opts: ["shattered", "assaulted", "overturned", "condemned"], ans: "B",
     exp: `【題意】酒駕的駕駛對路人大吼，還用玻璃瓶攻擊他們，很快就被警察逮捕。
【理由】assault 是「攻擊」，用玻璃瓶打人就是攻擊。
【其他選項】shattered 打碎（受詞是東西，不是人）；overturned 推翻、翻倒；condemned 譴責（用話批評，不是用玻璃瓶）。
【單字】passer-by：路人。arrest：逮捕。`},
    // 9
    {sec: "詞彙題", q: "There were so many people at the bus station that I had to ______ my way through the crowd to board the bus in time.",
     opts: ["crash", "tumble", "elbow", "struggle"], ans: "C",
     exp: `【題意】公車站人很多，我得用手肘擠過人群，才趕得上公車。
【理由】elbow 名詞是「手肘」，當動詞時 elbow one’s way through 是「（用手肘）擠過去」。
【其他選項】crash 撞毀；tumble 跌倒；struggle 掙扎（常說 struggle through the crowd；「用手肘擠過去」固定說 elbow one’s way）。
【單字】crowd：人群。board：上（車）。`},
    // 10
    {sec: "詞彙題", q: "Deadly shootings on US campuses have raised ______ concerns about how to prevent such tragic incidents from happening again.",
     opts: ["swift", "brutal", "harsh", "grave"], ans: "D",
     exp: `【題意】美國校園的致命槍擊案，讓大家非常擔心怎麼避免這種悲劇再發生。
【理由】grave 當形容詞是「嚴重的、重大的」，grave concerns 是「非常擔心」。
【其他選項】swift 迅速的；brutal 殘忍的；harsh 嚴厲的。都不能這樣形容 concerns（擔憂）。
【單字】deadly：致命的。incident：事件。`},
    // 11
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["what is more", "it turns out", "in other words", "all in all"], ans: "B",
     exp: `【題意】原來白犀牛也做一樣的事，只是聚會的地方是一大堆糞便。
【理由】it turns out 是「結果發現、原來」，用來說讓人意外的事。
【其他選項】what is more 而且；in other words 換句話說（後面不是用別的話解釋前面）；all in all 總之。
【單字】rhinoceros：犀牛。pile：一堆。`},
    // 12
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["demonstrate", "immigrate", "communicate", "manipulate"], ans: "C",
     exp: `【題意】新的研究指出，犀牛有一種很臭的溝通方式。
【理由】communicate 是「溝通」，後面說牠們在糞便裡留訊息，像人在社群媒體留言。
【其他選項】demonstrate 示範、證明；immigrate 移民；manipulate 操縱。
【單字】indicate：指出。`},
    // 13
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["doubts", "icons", "matches", "clues"], ans: "D",
     exp: `【題意】不同犀牛的糞便有不同的化學物質，提供年齡、性別、健康等重要線索。
【理由】clue 是「線索」，clues about 後面接可以推測的事。
【其他選項】doubts 懷疑；icons 圖示、偶像；matches 火柴、比賽。
【單字】chemical：化學物質。reproductive：生殖的。`},
    // 14
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["hardly surprising", "more acceptable", "truly important", "less likely"], ans: "D",
     exp: `【題意】群體成員知道彼此的狀況，就比較不會打架。
【理由】前面說這對群體的「和平與和諧」很重要，所以打架的機會變小：less likely（比較不可能）。
【其他選項】hardly surprising 不令人意外；more acceptable 比較能接受；truly important 真的很重要。放進去都變成會打架，和和平相反。
【文法】it is less likely that…：……比較不可能發生。`},
    // 15
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["responsive to", "annoyed at", "considerate of", "tolerant with"], ans: "A",
     exp: `【題意】強勢的公犀牛對帶有準備交配的母犀牛氣味的假糞便特別有反應。
【理由】responsive to 是「對……有反應」，後面說牠們聞比較久、更常回來。
【其他選項】annoyed at 對……生氣；considerate of 體貼；tolerant with 對……寬容。
【單字】dominant：強勢的。sniff：聞。mate：交配。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["accommodate", "compensate", "anticipate", "reinforce"], ans: "A",
     exp: `【題意】茶館出現，提供疲累的旅人休息，給他們一杯茶恢復精神。
【理由】accommodate 是「提供住宿、接待、配合需要」，剛好接 travelers（旅人）。
【其他選項】compensate 賠償；anticipate 預期；reinforce 加強。
【單字】spring up：突然出現。weary：疲累的。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["would hardly develop", "had yet to develop", "was fast developing", "had almost developed"], ans: "B",
     exp: `【題意】但是點心這種烹飪藝術還沒有發展出來，因為大家認為茶配食物不合適。
【理由】had yet to ＋ 原形動詞是「（當時）還沒有……」，後面說原因，幾百年後才開始有點心。
【其他選項】would hardly develop 幾乎不會發展（但後來有）；was fast developing 正快速發展；had almost developed 差不多發展好了。後兩個和「不合適」相反。
【單字】culinary：烹飪的。inappropriate：不適當的。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["passed on to", "brought up as", "thought to have", "meant to be"], ans: "D",
     exp: `【題意】它的用意是提供愉快的用餐經驗，可以持續好幾個小時。
【理由】be meant to be 是「目的是、本來就是要」，後面接 an enjoyable dining experience。
【其他選項】passed on to 傳給；brought up as 被養大成為；thought to have 被認為有（後面不通）。
【單字】span：持續（一段時間）。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["if so", "as such", "by then", "in that"], ans: "B",
     exp: `【題意】份量小是為了「點一下心」，所以一開始是當小吃吃的。
【理由】as such 是「因此、就這樣的性質來說」，前面說份量很小，所以就當小吃。
【其他選項】if so 如果是這樣；by then 到那時；in that 因為。
【文法】and 後面接第二個動詞：were designed… and were first enjoyed…。
【單字】portion：（食物的）份量。literally：字面上。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["a widely known delicacy", "an intimate romantic dinner", "a joyful social activity", "an amazing local cuisine"], ans: "C",
     exp: `【題意】一大群人常常一起分享簡單的菜，當作快樂的社交活動。
【理由】前面說 big groups（一大群人）、enjoy together（一起享受），所以是 a joyful social activity（快樂的社交活動）。
【其他選項】a widely known delicacy 有名的美食、an amazing local cuisine 很棒的當地料理（重點是吃的經驗，不是食物）；an intimate romantic dinner 親密浪漫的晚餐（人很多，不浪漫）。
【單字】customary：習慣的。banquet：宴會。`},
    // 21
    {sec: "文意選填", g: "21-30", q: "空格 21",
     ans: "E",
     exp: `【題意】中午小睡絕對不是沒有生產力的事。
【理由】by no means 是「絕不」，後面說午睡其實在幫大腦充電，所以是 unproductive（沒有生產力的）。
【文法】is by no means ＋ 形容詞：一點也不……。
【單字】recharge：充電。refreshed：精神恢復的。`},
    // 22
    {sec: "文意選填", g: "21-30", q: "空格 22",
     ans: "G",
     exp: `【題意】研究顯示，午睡和大腦的大小、功能有關。
【理由】brain size and ＿＿ 後面要放名詞，function 是「功能」，接著說能增強認知和記憶，都是大腦的功能。
【單字】be linked with：和……有關。boost：增強。cognition：認知。`},
    // 23
    {sec: "文意選填", g: "21-30", q: "空格 23",
     ans: "F",
     exp: `【題意】大腦縮小會讓認知變慢，也增加老年失智的風險。
【理由】increase 後面放名詞，dementia risk 是「失智的風險」。
【單字】shrink：縮小。dementia：失智症。`},
    // 24
    {sec: "文意選填", g: "21-30", q: "空格 24",
     ans: "D",
     exp: `【題意】午睡可能會大大延緩隨著年紀的大腦縮小，也降低失智的可能。
【理由】may 後面放原形動詞，delay 是「延緩」。習慣午睡的人大腦比較不會縮小。
【其他選項】retain 是「保留」，說成「保留大腦縮小」就相反了。
【單字】age-related：和年齡有關的。shrinkage：縮小。`},
    // 25
    {sec: "文意選填", g: "21-30", q: "空格 25",
     ans: "A",
     exp: `【題意】準備大學考試的學生，午睡能幫忙記住學到的知識和技能。
【理由】help 後面放原形動詞，retain 是「保留、記住」，受詞是 acquired knowledge（學到的知識）。
【單字】cram for：為……拚命讀書。acquire：獲得。`},
    // 26
    {sec: "文意選填", g: "21-30", q: "空格 26",
     ans: "J",
     exp: `【題意】有些研究建議睡 20 到 40 分鐘，其他研究則認為應該睡短一點，例如 15 到 20 分鐘。
【理由】others 後面缺動詞，point to 是「指向、指出」，和前面的 recommend（建議）相對。
【單字】while：然而。ideal：理想的。`},
    // 27
    {sec: "文意選填", g: "21-30", q: "空格 27",
     ans: "B",
     exp: `【題意】但是最適合的午睡長度，可能要看一個人的身體狀況和疲勞程度。
【理由】may 後面放原形動詞，depend on 是「取決於、看……而定」。
【單字】fatigue：疲勞。`},
    // 28
    {sec: "文意選填", g: "21-30", q: "空格 28",
     ans: "I",
     exp: `【題意】對有些人來說，即使只睡五分鐘，也能帶來驚人的明顯好處。
【理由】surprisingly 是副詞，後面放形容詞，dramatic 是「很大的、明顯的」。
【其他選項】minimal 是「很小的」，放在「驚人的」後面意思不合。
【單字】bring about：帶來。`},
    // 29
    {sec: "文意選填", g: "21-30", q: "空格 29",
     ans: "H",
     exp: `【題意】找個光線很少、或有遮光窗簾的安靜地方。
【理由】light 前面放形容詞，前面說黑暗的空間最適合，所以是 minimal light（很少的光）。
【單字】blackout curtain：遮光窗簾。distraction：讓人分心的事。`},
    // 30
    {sec: "文意選填", g: "21-30", q: "空格 30",
     ans: "C",
     exp: `【題意】你也可以加一些舒服的自然聲音，營造放鬆的氣氛。
【理由】a relaxing 後面放名詞，atmosphere 是「氣氛」。
【單字】soothing：令人放鬆的。`},
    // 31
    {sec: "篇章結構", g: "31-34", q: "空格 31",
     ans: "C",
     exp: `【題意】＿＿ 例如在西方，1700 年代以前的男女肖像畫通常畫得很嚴肅。
【理由】後面用 for example 舉古代的例子，前面就要說古代不愛笑：For most of recorded human history, the open smile has been deeply unfashionable.（有記錄以來的大部分時間，露齒大笑都不流行。）
【單字】portrait：肖像畫。unfashionable：不流行的。`},
    // 32
    {sec: "篇章結構", g: "31-34", q: "空格 32",
     ans: "E",
     exp: `【題意】有些文化覺得一個人笑的時候比較不聰明。＿＿
【理由】後面要接這種文化的例子：In fact, there is a well-known Russian proverb that goes, “Smiling with no reason is a sign of stupidity.”（事實上俄國有句有名的諺語：「沒理由的笑是愚蠢的表現。」）less intelligent 和 stupidity 意思一樣。
【單字】proverb：諺語。associate with：和……聯想。`},
    // 33
    {sec: "篇章結構", g: "31-34", q: "空格 33",
     ans: "A",
     exp: `【題意】重視個人的國家的人笑得比較多。＿＿ 來自世界各地的移民也被發現比較愛笑。
【理由】後面說 Newcomers from different parts of the world（來自世界各地的新移民），所以要先說移民的因素：Another crucial factor is a society’s immigration diversity.（另一個重要因素是社會移民的多樣性。）
【單字】individualism：個人主義。take precedence over：比……優先。`},
    // 34
    {sec: "篇章結構", g: "31-34", q: "空格 34",
     ans: "B",
     exp: `【題意】＿＿ 就像現在很多心理學家說的，這個簡單的動作其實比看起來複雜。
【理由】最後一段要總結前面各個因素：Various factors have thus contributed to the phenomenon of smiling.（所以很多因素都影響了微笑這個現象。）thus（所以）表示總結。
【其他選項】A genuine smile indicates contentment, while a forced smile suggests underlying distress.（真心的笑代表滿足，假笑代表心裡難過。）文章沒有談真笑和假笑。
【單字】contribute to：促成。phenomenon：現象。`},
    // 35
    {sec: "閱讀測驗", g: "35-38", q: "What is this passage mainly about?",
     opts: ["A renowned Antarctic explorer.", "The extreme weather in Antarctica.", "A challenging voyage to Antarctica.", "The amazing discovery of a sunken ship."], ans: "C",
     exp: `【題意】這篇文章主要在說什麼？
【理由】文章從出發、被冰困住、棄船、到求救，說的都是 A challenging voyage to Antarctica（一趟充滿挑戰的南極航行）。
【其他選項】
・A renowned Antarctic explorer（有名的南極探險家）：沒有介紹他的一生，只有這次航行。
・The extreme weather in Antarctica（南極的極端天氣）：只是困難之一。
・The amazing discovery of a sunken ship（發現沉船）：只有開頭和最後提到。
【單字】vessel：船。perseverance：毅力。`},
    // 36
    {sec: "閱讀測驗", g: "35-38", q: "Which of the following idioms is closest in meaning to “[b]exacerbated the situation[/b]” in the third paragraph?",
     opts: ["Broke the ice.", "Cost an arm and a leg.", "Missed the boat.", "Added fuel to the fire."], ans: "D",
     exp: `【題意】哪個成語和第三段的 exacerbated the situation（讓情況更糟）意思最接近？
【理由】冰把木板壓彎，冷水又衝進來，情況更糟。Added fuel to the fire 是「火上加油」，也是讓事情更糟。
【其他選項】Broke the ice 打破僵局；Cost an arm and a leg 非常貴；Missed the boat 錯失機會。
【單字】plank：木板。`},
    // 37
    {sec: "閱讀測驗", g: "35-38", q: "According to the passage, which of the following is true about Shackleton and his Antarctic expedition?",
     opts: ["His journey lasted more than two years.", "He was the first man to cross over the Antarctic.", "His team camped out on Elephant Island for five months.", "He sent five crew members on a lifeboat to get help from a whaling station."], ans: "A",
     exp: `【題意】根據文章，關於沙克爾頓和南極探險，哪一句是對的？
【理由】His journey lasted more than two years.（他的旅程超過兩年。）從 1914 年 8 月 4 日出發，到 1916 年 8 月 30 日救出船員，兩年多。
【其他選項】
・第一個橫越南極的人：他想第一個橫越，但船沉了，沒有成功。
・隊員在象島露營五個月：在「漂流的冰」上五個月，之後才到象島。
・派五名船員去捕鯨站求救：他自己帶著五個人一起去。
【單字】uninhabited：沒有人住的。hinder：阻礙。`},
    // 38
    {sec: "閱讀測驗", g: "35-38", q: `Which of the following shows the correct route of the Endurance after leaving South Georgia?
[img:gsat-115e-38.jpg 964x826]`,
     opts: ["圖 (A)", "圖 (B)", "圖 (C)", "圖 (D)"], ans: "C", keep: true,
     exp: `【題意】哪張圖是「堅忍號」離開南喬治亞島之後正確的路線？
【理由】文章說船被浮冰困住後，慢慢往南漂，再被冰往北推，最後沉在威德爾海。所以路線從南喬治亞島往南，再往北，在威德爾海裡停止，沒有到象島。
【其他選項】
・兩張路線繞一圈回到南喬治亞島的圖：船沉了，沒有回去；到象島和回南喬治亞島是坐救生艇。
・先到象島再往南的圖：文章說船是先往南漂，而且沒有到過象島。
【單字】route：路線。encounter：遇到。`},
    // 39
    {sec: "閱讀測驗", g: "39-42", q: "Which question can the passage answer?",
     opts: ["Where was the first spiral staircase constructed?", "Who was the first designer of the spiral staircase?", "What is the world’s most famous spiral staircase?", "Why is the spiral staircase popular in modern times?"], ans: "D",
     exp: `【題意】文章可以回答哪個問題？
【理由】Why is the spiral staircase popular in modern times?（螺旋梯在現代為什麼受歡迎？）最後說經典設計永遠有吸引力，讓它成為豪宅、辦公室喜歡的特色。
【其他選項】
・第一座螺旋梯蓋在哪裡：只說聖經提過，和現存最老的在哪裡，沒說第一座在哪。
・第一個設計的人是誰：沒有提到。
・世界上最有名的螺旋梯是哪座：沒有提到最有名的。
【單字】captivating：迷人的。heritage：傳統。`},
    // 40
    {sec: "閱讀測驗", g: "39-42", q: "What does “[b]them[/b]” in the third paragraph refer to?",
     opts: ["Stairs.", "Confines.", "Attackers.", "Defenders."], ans: "A",
     exp: `【題意】第三段的 them 指什麼？
【理由】前面說守軍熟悉 the stair pattern（階梯的樣子），可以快速往上退；retreat up 後面接的是樓梯，所以指 Stairs（階梯）。
【其他選項】Confines 狹小的範圍（在後面才出現）；Attackers 敵人；Defenders 守軍（守軍是主詞，不會退上自己）。
【單字】retreat：撤退。swiftly：快速地。`},
    // 41
    {sec: "閱讀測驗", g: "39-42", q: "According to the passage, which is a correct time sequence of the materials used in making spiral staircases?",
     opts: ["stone → iron → steel → glass", "stone → wood → iron → steel", "iron → marble → wood → glass", "marble → wood → stone → concrete"], ans: "A",
     exp: `【題意】根據文章，螺旋梯材料的正確時間順序是什麼？
【理由】羅馬時代用石頭和大理石，維多利亞時代用鑄鐵，20 世紀後半用鋼，最近才有玻璃，所以是 stone → iron → steel → glass。
【其他選項】
・stone → wood → iron → steel：木頭是文章說現在的材料，不在鐵之前。
・iron → marble → wood → glass：大理石在羅馬時代，比鐵早。
・marble → wood → stone → concrete：石頭和大理石同時，都在木頭之前。
【單字】cast iron：鑄鐵。concrete：混凝土。`},
    // 42
    {sec: "閱讀測驗", g: "39-42", q: "Which of the following statements can be inferred about spiral staircases in the Medieval Ages?",
     opts: ["The staircase was too narrow to allow any quick retreat.", "The clockwise design favored right-handed castle defenders.", "The uneven steps made it easier to ascend than descend the stairs.", "The staircase was dark enough for defenders to hide from attackers."], ans: "B",
     exp: `【題意】從文章可以推論出中世紀的螺旋梯怎麼樣？
【理由】The clockwise design favored right-handed castle defenders.（順時針的設計對用右手的守軍有利。）往上走的敵人右手靠近中間柱子，不好揮劍；守軍在上面往下，右手在寬的一側，比較好用劍。
【其他選項】
・太窄，不能快速撤退：文章說守軍可以快速往上退。
・高低不平讓上去比下來容易：文章只說敵人容易跌倒，沒有比較上下。
・夠暗，守軍可以躲敵人：暗是讓敵人容易跌倒，沒說可以躲。
【單字】favor：對……有利。ascend：往上走。`},
    // 43
    {sec: "閱讀測驗", g: "43-46", q: "What is the passage mainly about?",
     opts: ["Why east is referred to as the “Orient.”", "How maps differ from GPS in function.", "How map orientation evolved over time.", "Why maps were important during the age of exploration."], ans: "C",
     exp: `【題意】這篇文章主要在說什麼？
【理由】文章從朝東、朝南、朝北，說到現在的 GPS，談的是 How map orientation evolved over time（地圖方向怎麼隨著時間改變）。
【其他選項】
・東方為什麼叫 Orient：只有一句提到。
・地圖和 GPS 功能的不同：只談方向。
・為什麼大航海時代地圖很重要：只說當時為什麼北方在上。
【單字】orientation：方向。`},
    // 44
    {sec: "閱讀測驗", g: "43-46", q: "What does “[b]this[/b]” refer to in the second paragraph?",
     opts: ["The word [i]dakshina[/i].", "Physical evidence.", "Ancient India.", "East-orientation of maps."], ans: "D",
     exp: `【題意】第二段的 this 指什麼？
【理由】前一句說古印度的地圖「很可能朝東」，接著說沒有實物證據支持這件事，所以 this 是 East-orientation of maps（地圖朝東）。
【其他選項】The word dakshina 這個字；Physical evidence 實物證據；Ancient India 古印度。「證據支持證據」或「支持古印度」都不通。
【單字】evidence：證據。ample：充足的。`},
    // 45
    {sec: "閱讀測驗", g: "43-46", q: "Which of the following is closest in meaning to “[b]a blip[/b]” in the last paragraph?",
     opts: ["A temporary state.", "An urgent need.", "A critical decision.", "An advanced system."], ans: "A",
     exp: `【題意】最後一段的 a blip 和哪個意思最接近？
【理由】作者說北方在上「不是規則，而是 a blip」；後面說 GPS 又讓我們回到古代的方式，所以北方在上只是一段時間的現象：A temporary state（暫時的狀態）。
【其他選項】An urgent need 迫切的需要；A critical decision 重要的決定；An advanced system 先進的系統。都和「不是固定的規則」不合。
【單字】blip：短暫的變化。temporary：暫時的。`},
    // 46
    {sec: "閱讀測驗", g: "43-46", q: "Which of the following statements is true?",
     opts: ["Sailors took the North Star as their final destination.", "The GPS system has a fixed direction for orientation.", "South was placed at the top of maps in the pre-Biblical era.", "Old Islamic maps put south at the top for religious purposes."], ans: "D",
     exp: `【題意】哪一句是對的？
【理由】Old Islamic maps put south at the top for religious purposes.（古代伊斯蘭地圖為了宗教把南方放在上面。）因為信徒住在麥加北邊，南方在上就能往上看聖城。
【其他選項】
・水手把北極星當成目的地：他們用北極星「找方向」。
・GPS 有固定的方向：GPS 會跟著走的方向轉。
・聖經之前的時代地圖上面是南方：文章說那時上面是「東方」。
【單字】religious：宗教的。holy：神聖的。`},
    // 47
    {sec: "混合題", g: "47-50", q: `下面的句子是文章重點。請從文章中找出最適當的單詞填入空格，需要時改變字形，讓句子語意完整、語法正確。請寫出空格 47 的單詞（一個 word）。
Wonder Village, a famous tourist site, is characterized by its diversity and uniqueness. It is a place where the old meets the new—where tradition coexists harmoniously with __47__, and local features are perfectly __48__ with foreign elements.`,
     sol: "innovation",
     exp: `【題意】奇妙村是新舊相遇的地方，傳統和創新和諧共存。
【理由】where the old meets the new（新舊相遇），tradition（傳統）對應「舊」，空格就要是「新」的名詞。文章的 innovative（創新的）改成名詞 innovation。
【給分】選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 48
    {sec: "混合題", g: "47-50", q: `下面的句子是文章重點。請從文章中找出最適當的單詞填入空格，需要時改變字形，讓句子語意完整、語法正確。請寫出空格 48 的單詞（一個 word）。
Wonder Village, a famous tourist site, is characterized by its diversity and uniqueness. It is a place where the old meets the new—where tradition coexists harmoniously with __47__, and local features are perfectly __48__ with foreign elements.`,
     sol: "blended",
     exp: `【題意】當地特色和外來的東西完美地混合在一起。
【理由】be perfectly ＿＿ with 要用被動，文章的 blend（混合、結合）是名詞，改成過去分詞 blended，be blended with 是「和……融合」。
【給分】選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 49
    {sec: "混合題", g: "47-50", q: `While visiting Wonder Village, the Chen family decide to buy the following items as souvenirs:
(1) a 19[sup]th[/sup] century oil lamp
(2) recycled plastic sunglasses
(3) an aboriginal wooden beads necklace
Which stores should they go to for these items?（多選題）`,
     opts: ["Oh Eco", "After Work", "Aroma Paradise", "Something Different", "Beyond World", "The Pinery"], ans: "ADE", keep: true,
     exp: `【題意】陳家人想買 19 世紀的油燈、回收塑膠做的太陽眼鏡、原住民木珠項鍊，應該去哪些店？
【理由】
・Something Different：古董店，可以買到 19 世紀的油燈。
・Oh Eco：賣環保商品，可以買到回收塑膠做的太陽眼鏡。
・Beyond World：賣當地原住民工匠做的東西，可以買到原住民木珠項鍊。
【其他選項】
・After Work：賣啤酒和披薩。
・Aroma Paradise：賣香味商品。
・The Pinery：是餐廳。`},
    // 50
    {sec: "混合題", g: "47-50", q: "Which [b]phrase[/b] is used by Joseph Tang to describe the “uniqueness” of the stores in Wonder Village?（簡答）",
     sol: "one of a kind",
     exp: `【題意】Joseph Tang 用哪個片語形容奇妙村的商店很「獨特」？
【理由】他說 “Each store is one of a kind in Wonder Village.” one of a kind 是「獨一無二的」。
【給分】答對得 2 分。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
現在越來越多高中英文老師已經增加在課堂上使用英文的百分比。`,
     sol: `Now, more and more senior high school English teachers have increased the percentage of English use in class.
可以換的寫法：Nowadays；using English`,
     exp: `【重點】
・現在：Now 或 Nowadays。
・越來越多：more and more，後面接複數名詞 teachers。
・高中英文老師：senior high school English teachers。
・已經增加：用現在完成式 have increased。
・在課堂上使用英文的百分比：the percentage of English use in class（或 the percentage of using English in class）。
【給分】每題 4 分，每個錯誤扣 0.5 分；句首沒有大寫或標點不對也要扣。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
他們將學生依英語能力分成不同組別，進行多樣的聽、說活動。`,
     sol: `They divide students into different groups based on their English ability and conduct various listening and speaking activities.
可以換的寫法：English proficiency；diverse、a variety of`,
     exp: `【重點】
・將學生分成不同組別：divide students into different groups。
・依英語能力：based on their English ability（或 proficiency）。
・進行：conduct，和 divide 用 and 連接，都是原形動詞。
・多樣的聽、說活動：various（或 diverse、a variety of）listening and speaking activities，activities 用複數。
【給分】每題 4 分，每個錯誤扣 0.5 分；句首沒有大寫或標點不對也要扣。`}
  ]
});
