// 學科能力測驗 英文 108 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-108", name: "108 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["C", "C", "D", "B", "B", "C", "B", "A", "A", "B", "A", "D", "D", "B", "C", "C", "D", "B", "B", "A", "D", "C", "C", "A", "A", "B", "B", "D", "D", "B", "G", "E", "F", "B", "D", "C", "H", "J", "I", "A", "A", "B", "D", "C", "B", "D", "D", "A", "C", "D", "B", "B", "C", "B", "A", "D"],
  passages: {
    "16-20": {title: "愚人節的由來", text: `April Fools’ Day, one of the most light-hearted days of the year, has an unclear origin. Some see it as a celebration related to the turn of the seasons from winter to spring; others, however, believe that it __16__ the adoption of a new calendar.
Ancient cultures celebrated New Year’s Day on or around April 1, which roughly coincides with the beginning of spring. In 1582, Pope Gregory XIII ordered a new calendar, which called for New Year’s Day to be celebrated on January 1. However, many people, either refusing to accept the new date or not having heard about it, __17__ to celebrate New Year’s Day on April 1. Other people began to make fun of these traditionalists, sending them on “fool’s errands” or trying to fool them into believing something false. __18__, the practice spread throughout Europe and the rest of the world.
Nowadays, on April Fools’ Day, people often __19__ to create elaborate hoaxes to fool others. Newspapers, radio and TV stations, and websites have participated in the April 1 tradition of making __20__ reports in order to fool their audiences. The BBC once reported that Swiss farmers were experiencing a spaghetti crop and showed scenes of people harvesting noodles from trees. Guess what? Numerous viewers were fooled.`,
      tr: "愚人節是一年中最輕鬆的日子之一，起源不明。有人認為它和冬去春來的季節變換有關，有人認為它源自新曆法的採用。古代文化在 4 月 1 日前後慶祝新年；1582 年教宗格列高里十三世頒布新曆，把新年改為 1 月 1 日。有些人不肯接受或沒聽說，仍在 4 月 1 日過年，別人就捉弄他們，這個習俗後來傳到歐洲和全世界。現在大家常費盡心思設計騙局，媒體也會發假報導，例如 BBC 曾報導瑞士農民收成長在樹上的義大利麵，騙倒很多觀眾。"},
    "21-25": {title: "鳳梨葉做成的皮革", text: `The pineapple, a delicious tropical fruit, has been valued for centuries not only for its distinct and unique taste, but also for its miraculous health and medical benefits. But pineapples can also be a fashionable fruit: Pineapple leaves can __21__ a substitute for leather.
The idea was developed when a Spanish designer travelling to the Philippines observed a traditional Filipino shirt __22__ together with the fibers of pineapple leaves. After five years of research, she created from pineapple leaves a material which, like real leather, can be used for making bags, shoes, and __23__ textile products. It is an eco-friendly and biodegradable fiber.
This eco-friendly leather has clear __24__ for the environment, compared to real leather and synthetic leathers. It requires fewer chemicals, making it safer for the workers in factories. Its manufacture also leaves a smaller carbon footprint. In addition, the leftover material following the removal of fibers can even be used as a natural fertilizer back in the pineapple fields.
__25__ its low cost, this innovative material is already being used by many leading fashion companies to make their products.`,
      tr: "鳳梨不只好吃、有益健康，它的葉子還能當皮革的替代品。一位西班牙設計師到菲律賓時，看到用鳳梨葉纖維織成的傳統服裝而得到靈感，研究五年後做出像皮革的材料，可做包包、鞋子等，環保又可生物分解。和真皮、合成皮相比，它用的化學品較少、碳足跡較小，取出纖維後剩下的部分還能當肥料。因為成本低，已有許多知名時尚公司採用。"},
    "26-30": {title: "騙過大腦的減肥眼鏡", text: `Researchers from a university in Japan have developed “diet-glasses” that play tricks with one’s perception of food, which could be helpful to people on a diet. A camera and a viewing system are built __26__ these glasses. As the wearer brings the food toward their mouth, the camera captures an image of the food. It replays the image back through the glasses after processing it on an attached computer. The size of the food they are about to eat is magnified while __27__ of their hand remains normal. Their brain is __28__ tricked into thinking they are eating more than they really are. The study showed that participants who wore the glasses ate 9.3% less than those who did not wear them.
The team has also developed a special device which uses scent bottles and visual trickery to make the wearers of these glasses think that the plain snack they are eating is __29__ than it actually is. The device, for instance, can be set to __30__ one’s favorite flavor. Recent experiments with this device showed that 80% of the participants were fooled by the smell. For example, some participants thought that they were eating a chocolate snack, but in fact they were not.`,
      tr: "日本某大學的研究人員開發出「減肥眼鏡」。眼鏡內建攝影機和顯示系統，吃東西時拍下食物影像，經電腦處理後在鏡片上播放：食物被放大，手的大小不變，讓大腦以為吃得比實際多。研究顯示戴眼鏡的人少吃 9.3%。團隊另外開發用香味瓶和視覺手法的裝置，讓人覺得平淡的點心更好吃，例如可散發喜歡的口味氣味。實驗中 80% 的人被氣味騙過。"},
    "31-40": {title: "健忘的爸爸", text: `My father started to suffer from memory loss right after his marriage. Or so my mother told us. She said they were married on May 26, while my dad’s memory told him it was June 25. This often __31__ their anniversary celebration, for his rose bouquet always came one month late. Mom seldom asked Dad to go shopping in the traditional market for her. But whenever Dad __32__ on going, she made sure that he brought a shopping list. Dad certainly had the list __33__ when he left for the market, but he would somehow forget it, and then would find it again only after he returned home. Of course, the __34__ that he made were based mainly on his memory of the list. Unfortunately, the items were usually different from Mom’s __35__.
My father’s poor memory gave him certain advantages, though. For instance, he was __36__ with many secrets in my family and our community. Because of his poor memory, he had the __37__ of hearing everyone’s private matters. The reason was __38__: Dad would not remember any of it, we thought. As for our neighbors, they liked to invite my father to dinner so that they could tell him stories about their children, parents, friends, and pets. They also believed the secrets in their families would never be __39__. They were quite right, for my father cared __40__ about who did what to whom. But there is one thing he would never forget: showing up for dinner on time.`,
      bank: ["little", "purchases", "trusted", "requests", "insisted", "ready", "ruined", "privilege", "revealed", "obvious"],
      tr: "媽媽說爸爸一結婚就開始健忘：結婚日是 5 月 26 日，爸爸卻記成 6 月 25 日，常因此毀了紀念日，因為他的玫瑰總是晚一個月送到。爸爸堅持要上市場時，媽媽會確保他帶清單，但他總是忘在某處，回家後才找到，只好憑記憶買，買回來的常和媽媽要的不同。健忘也有好處：大家放心讓他知道祕密，因為覺得他不會記得。鄰居愛請他吃飯、跟他說家裡的事。他確實不在意誰對誰做了什麼，但有一件事他絕不會忘：準時出現吃晚餐。"},
    "41-44": {title: "會變性的神仙魚", text: `Angelfish, often found in the warm seas and coral reefs, are among the most brightly colored fish of the ocean. Brilliant colors and stripes form amazing patterns on their body. These patterns actually help the fish to hide from danger among roots and plants. At night, when these fish become inactive, their colors may become pale. Often, the young ones are differently colored than the adults. Some scientists believe that the color difference between the young and the old indicates their different social positions.
Another interesting fact about angelfish is that they have an occupation in the fish world. Most of them act as cleaners for other fish and pick dead tissue from their bodies. This is not their food, though. Their diet consists mainly of sponge and algae.
One particular kind of angelfish, the blackspot angelfish, has a special capability that allows it to change gender from female to male. However, the change is not made at random; it happens for a specific reason. Angelfish live in groups, and each group has one male fish, which is blue in color, and four female fish, which are yellow. The male angelfish is the strongest and largest member of the group. He is the one who protects and looks after the females. When the male dies, the group needs a new “security guard.” This is when the largest female in the group begins to change in appearance. She begins to grow larger in size, and after a week, she starts changing color, from yellow to blue. Slowly, her behavior toward the other fish also changes. She begins behaving like a male. Two weeks later, black stripes appear on her body, indicating the gender change is complete. She is now completely male!`,
      tr: "神仙魚常見於溫暖海域和珊瑚礁，顏色鮮豔，花紋能幫助牠們躲藏；晚上不活動時顏色可能變淡，幼魚和成魚顏色常不同。多數神仙魚會替其他魚清除死掉的組織，但主食是海綿和藻類。其中黑斑神仙魚能由雌變雄：一群有一條藍色雄魚和四條黃色雌魚，雄魚死後，最大的雌魚會先變大，一週後由黃轉藍，行為逐漸像雄魚，再兩週後身上出現黑條紋，變性完成。"},
    "45-48": {title: "北美的圖騰柱", text: `Totem poles in North America are poles or posts carved with symbols or figures by Aboriginal peoples of the Northwest Coast. Carved from large, straight trees and painted vibrant colors, the totem poles are not just unique works of art. The coastal peoples have long passed on knowledge from generation to generation through oral traditions, and totem poles were the traditional way of telling the story of an individual family or clan.
[img:gsat-108e-45.jpg 299x274]
The totem pole can be grouped into specific categories, depending on its location and the occasion for which it was carved. Welcome poles were traditionally placed on village beachfronts to greet visitors arriving by canoe. Inside the homes of high-ranking chiefs is where house poles were found. The family’s history was carefully carved into each pole. Placed along the rear or front walls of a house, house poles also helped to support the main beam of the roof.
Memorial poles stood in front of a house. They were erected in memory of a deceased chief or a high-ranking clan member. The poles depicted the person’s accomplishments or family history. Mortuary poles were also raised to honor the dead, but they differed from memorial poles, having a burial box placed at the top of the pole. Inside the burial box were the remains of the deceased.
While many of these poles can still be found in various locations on the west coast of North America, there is one pole that can now only be found in a museum—the shame pole. Traditionally, shame poles were carved for a chief to embarrass and ridicule another who had done something wrong. Once the wrong was made right, the pole was taken down.
Totem poles are important expressions of specific Aboriginal cultures. Despite the threats posed by cultural and political [b]encroachment[/b] of colonial forces, the art of totem pole carving has survived. Aboriginal carvers continue to carve totems as symbols of their cultural pride and clan kinship.`,
      tr: "圖騰柱是北美西北海岸原住民雕上符號或人像的柱子，除了是藝術品，也用來講述家族故事。依位置和用途分類：迎賓柱立在村落海灘迎接乘獨木舟的訪客；屋柱在高階酋長家中，刻家族歷史並支撐屋樑；紀念柱立在屋前紀念過世的酋長或重要成員；靈柩柱頂端放有裝遺骸的盒子；恥辱柱用來嘲笑做錯事的人，改正後就拆掉，現在只能在博物館看到。即使受到殖民勢力侵擾，雕刻藝術仍流傳下來。"},
    "49-52": {title: "耳蟲：腦中一直重播的歌", text: `Music has a tendency to get stuck in our heads. Sometimes a tune intrudes on our thoughts and then plays, and replays, in a never-ending loop. This interesting phenomenon becomes a [b]subject[/b] explored by many scientists. They use a range of terms to describe it—stuck-song syndrome, sticky music, cognitive itch, or most commonly “earworm.” Earworms can run around our heads for several minutes to numerous hours. As the melody repeats, it becomes embedded into our mind. Even though our ears do not hear the tune, our brain continues to play it.
Earworms often take the form of song fragments rather than entire songs, and the song is usually a familiar one. Researchers are not sure why some songs are more likely to get stuck in our heads than others, but everyone has their own tunes. Often those songs have a simple, upbeat melody and catchy, repetitive lyrics, such as popular commercial jingles and slightly annoying radio hits. Recent or repeated exposure to a song or even a small part of a song can also trigger earworms, as can word associations, such as a phrase similar to the lyrics of a song.
While earworms might be annoying, most people who experience them nevertheless report that they are pleasant or at least neutral. Only a third of people are disturbed by the song in their heads. How people cope with their earworms seems to depend on how they feel about them. Those who have positive feelings about their stuck songs prefer to just “let them be,” while those with negative feelings turn to more behavioral responses, which include coping strategies such as singing, talking, or even praying.`,
      tr: "音樂常會卡在腦中不斷重播，科學家稱之為「耳蟲」等，可能持續幾分鐘到好幾小時。耳蟲多是熟悉歌曲的片段，常是旋律簡單輕快、歌詞重複的歌，例如廣告歌；最近或反覆聽到、或聽到像歌詞的字句也會引發。大多數人覺得它愉快或無所謂，只有三分之一的人受干擾。喜歡的人就隨它去，討厭的人會用唱歌、說話甚至禱告來應付。"},
    "53-56": {title: "噴霧殺蟲罐沒那麼有效", text: `Got a bug bite problem? Many people who are troubled by skin rashes caused by bug bites use “foggers,” or “bug bombs,” to get rid of the annoying crawlers in their homes. Many people think these bug killers or pesticides will penetrate every place where the insects hide. Actually, quite the opposite is true. Once the pests detect the chemical fog in the room, they’ll hide themselves in walls or other hideaways, where you’ll never be able to treat them effectively.
Ohio State University researchers tested three commercially sold foggers in a study on the effect of foggers on bedbugs. After testing these brands on five different groups of live bedbugs for two hours, the scientists saw that the foggers had little—if any—effect on the insects. The researchers said bedbugs hide in cracks and crevices such as under sheets and mattresses, or deep in carpets where foggers won’t reach. Moreover, bugs that do come in contact with the mist may be resistant to the pesticide.
Foggers, or bug bombs, should really be a measure of last resort. First of all, the gases used in bug bombs are highly flammable and thus pose a serious risk of fire or explosion if the product is not used properly. Second, once a bug bomb is used, every surface in your home will be covered with the toxic pesticide. When you use a bug bomb, a chemical mixture rains down on your counters, furniture, floors, and walls, leaving behind oily and toxic substances. Your health might thus be endangered. Therefore, it is suggested that people leave the problem to the professionals.`,
      tr: "很多人用噴霧殺蟲罐對付叮人的蟲，以為藥霧能鑽進每個角落，其實蟲一察覺就躲進牆裡等地方。俄亥俄州立大學測試三種市售產品對床蝨的效果，發現幾乎沒用，因為床蝨躲在藥霧到不了的縫隙，碰到藥的也可能有抗藥性。而且這類產品氣體易燃，使用不當可能起火爆炸，毒性殘留物還會覆蓋家中所有表面危害健康，所以建議交給專業人員處理。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "Bobby cared a lot about his _____ at home and asked his parents not to go through his things without his permission.",
     opts: ["discipline", "facility", "privacy", "representation"], ans: "C",
     exp: `【題意】Bobby 很在意自己在家裡的 ____，要求爸媽沒有他的允許不要翻他的東西。
【理由】不讓別人翻自己的東西，重視的就是 privacy（隱私）。
【其他選項】discipline 紀律；facility 設施；representation 代表、呈現。
【單字】go through：翻查。permission：允許。`},
    // 2
    {sec: "詞彙題", q: "The new manager is a real gentleman. He is kind and humble, totally different from the former manager, who was _____ and bossy.",
     opts: ["eager", "liberal", "mean", "inferior"], ans: "C",
     exp: `【題意】新經理親切又謙虛，和以前那位 ____ 又愛指使人的經理完全不同。
【理由】空格要和 kind、humble 相反，並和 bossy（愛發號施令的）同類。mean 是「刻薄的、壞心的」。
【其他選項】eager 熱切的；liberal 開明的；inferior 較差的、下屬的。
【單字】humble：謙虛的。former：前任的。`},
    // 3
    {sec: "詞彙題", q: "The weather bureau _____ that the typhoon would bring strong winds and heavy rains, and warned everyone of the possible danger.",
     opts: ["conveyed", "associated", "interpreted", "predicted"], ans: "D",
     exp: `【題意】氣象局 ____ 颱風會帶來強風豪雨，並提醒大家注意危險。
【理由】would bring 是還沒發生的事，氣象局做的是 predict（預測）。
【其他選項】convey 傳達（通常接訊息、感受）；associate 聯想；interpret 解釋、口譯。
【單字】weather bureau：氣象局。`},
    // 4
    {sec: "詞彙題", q: "Different airlines have different _____ for carry-on luggage, but many international airlines limit a carry-on piece to 7 kilograms.",
     opts: ["landmarks", "restrictions", "percentages", "circumstances"], ans: "B",
     exp: `【題意】各家航空公司對手提行李有不同的 ____，但很多國際航空公司限制每件 7 公斤。
【理由】後半句的 limit（限制）就是線索，restrictions 是「限制規定」。
【其他選項】landmarks 地標；percentages 百分比；circumstances 情況、環境。
【單字】carry-on luggage：手提行李。`},
    // 5
    {sec: "詞彙題", q: "Many people were happy that the government had finally _____ Children’s Day as a national holiday.",
     opts: ["appointed", "declared", "performed", "involved"], ans: "B",
     exp: `【題意】很多人很高興政府終於 ____ 兒童節為國定假日。
【理由】declare A as B 是「宣布 A 為 B」，政府公告假日常用 declare。
【其他選項】appoint 任命（人擔任職位）；perform 執行、表演；involve 牽涉。
【單字】national holiday：國定假日。`},
    // 6
    {sec: "詞彙題", q: "To reach the goal of making her company a market leader, Michelle _____ a plan to open ten new stores around the country this year.",
     opts: ["advised", "occupied", "proposed", "recognized"], ans: "C",
     exp: `【題意】為了讓公司成為市場龍頭，Michelle ____ 一項今年在全國開十間新店的計畫。
【理由】propose a plan 是「提出計畫」，是常見搭配。
【其他選項】advise 建議、勸告（某人）；occupy 占據；recognize 認出、認可。
【單字】market leader：市場領導者。`},
    // 7
    {sec: "詞彙題", q: "Silence in some way is as _____ as speech. It can be used to show, for example, disagreement or lack of interest.",
     opts: ["sociable", "expressive", "reasonable", "objective"], ans: "B",
     exp: `【題意】沉默在某方面和說話一樣 ____，它可以用來表示不同意或沒興趣。
【理由】第二句說沉默能表達意思，所以是 expressive（富有表達力的）。
【其他選項】sociable 愛交際的；reasonable 合理的；objective 客觀的。
【單字】disagreement：不同意。`},
    // 8
    {sec: "詞彙題", q: "This TV program is designed for children, _____ for those under five. It contains no violence or strong language.",
     opts: ["particularly", "sensibly", "moderately", "considerably"], ans: "A",
     exp: `【題意】這個電視節目是為兒童設計的，____ 是五歲以下的孩子。
【理由】先說兒童，再指出其中特定的一群，用 particularly（尤其）。
【其他選項】sensibly 明智地；moderately 適度地；considerably 相當大地。
【單字】violence：暴力。`},
    // 9
    {sec: "詞彙題", q: "Tommy, please put away the toys in the box, or you might _____ on them and hurt yourself.",
     opts: ["stumble", "graze", "navigate", "dwell"], ans: "A",
     exp: `【題意】把玩具收進箱子裡，不然你可能會被它們 ____ 而受傷。
【理由】stumble on 是「踩到、絆到某物而踉蹌」，地上的玩具會絆倒人。
【其他選項】graze 擦傷、吃草；navigate 導航；dwell 居住（dwell on 是一直想著）。`},
    // 10
    {sec: "詞彙題", q: "The _____ costume party, held every September, is one of the biggest events of the school year.",
     opts: ["initial", "annual", "evident", "occasional"], ans: "B",
     exp: `【題意】每年九月舉行的 ____ 化裝舞會，是學年中最大的活動之一。
【理由】held every September 表示一年一次，就是 annual（年度的）。
【其他選項】initial 最初的；evident 明顯的；occasional 偶爾的。
【單字】costume party：化裝舞會。`},
    // 11
    {sec: "詞彙題", q: "In a job interview, attitude and personality are usually important _____ that influence the decision of the interviewers.",
     opts: ["factors", "outcomes", "missions", "identities"], ans: "A",
     exp: `【題意】面試時，態度和個性通常是影響面試官決定的重要 ____。
【理由】會影響決定的東西是 factors（因素）。
【其他選項】outcomes 結果；missions 任務；identities 身分。
【單字】personality：個性。`},
    // 12
    {sec: "詞彙題", q: "The snow-capped mountain is described so _____ in the book that the scene seems to come alive in front of the reader’s eyes.",
     opts: ["distantly", "meaningfully", "cheerfully", "vividly"], ans: "D",
     exp: `【題意】書裡把那座雪山描寫得如此 ____，景象彷彿活生生出現在讀者眼前。
【理由】come alive（活起來）表示描寫很生動，用 vividly（生動地）。
【其他選項】distantly 遙遠地；meaningfully 意味深長地；cheerfully 愉快地。
【單字】snow-capped：山頂積雪的。`},
    // 13
    {sec: "詞彙題", q: "Surrounded by flowers blooming and birds _____ merrily, the Wangs had a good time hiking in the national park.",
     opts: ["napping", "scooping", "flipping", "chirping"], ans: "D",
     exp: `【題意】周圍花朵盛開、鳥兒快樂地 ____，王家人在國家公園健行很開心。
【理由】鳥叫聲用 chirp（啁啾）。
【其他選項】nap 打盹；scoop 舀、挖；flip 翻轉、輕拋。
【單字】merrily：歡快地。`},
    // 14
    {sec: "詞彙題", q: "It is essential for us to maintain constant _____ with our friends to ensure that we have someone to talk to in times of need.",
     opts: ["benefit", "contact", "gesture", "favor"], ans: "B",
     exp: `【題意】和朋友保持固定的 ____ 很重要，需要時才有人可以聊。
【理由】maintain contact with 是「和某人保持聯絡」。
【其他選項】benefit 利益；gesture 手勢、表示；favor 恩惠、幫忙。
【單字】constant：持續的。essential：必要的。`},
    // 15
    {sec: "詞彙題", q: "The young generation in this country has shown less interest in factory work and other _____ labor jobs, such as house construction and fruit picking.",
     opts: ["causal", "durable", "manual", "violent"], ans: "C",
     exp: `【題意】這個國家的年輕一代對工廠工作和其他 ____ 勞動工作（如蓋房子、採水果）興趣降低。
【理由】蓋房子、採水果都要靠雙手出力，manual labor 是「體力勞動」。
【其他選項】causal 因果關係的（不要看成 casual）；durable 耐用的；violent 暴力的。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["leads to", "brings out", "stems from", "comes across"], ans: "C",
     exp: `【理由】句意是「有人認為它源自新曆法的採用」。stem from 是「起源於」。
【其他選項】lead to 導致（因果方向相反）；bring out 帶出、推出；come across 偶然遇到。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["continue", "continuing", "to continue", "continued"], ans: "D",
     exp: `【理由】主詞是 many people，中間的 either refusing… or not having heard… 只是分詞片語，句子還缺主要動詞。這是過去的事，用過去式 continued。
【其他選項】continue 是現在式，時態不合；continuing 和 to continue 都不能當主要動詞。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["Precisely", "Eventually", "Additionally", "Literally"], ans: "B",
     exp: `【理由】前面講有人開始捉弄守舊的人，後面講這個做法傳遍歐洲和世界，是經過一段時間的結果，用 Eventually（最後、終於）。
【其他選項】Precisely 精確地；Additionally 此外；Literally 照字面地、確實地。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["come to an end", "go to great lengths", "put in service", "hold in store"], ans: "B",
     exp: `【理由】go to great lengths to V 是「費盡心力去做」，和後面的 elaborate hoaxes（精心設計的騙局）相呼應。
【其他選項】come to an end 結束；put in service 是「啟用」；hold in store 是「儲備著、等著（某人）」。
【單字】hoax：騙局、惡作劇。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["fictional", "essential", "ancient", "subjective"], ans: "A",
     exp: `【理由】目的是騙觀眾，報導是編出來的，用 fictional（虛構的）。後面的義大利麵收成就是例子。
【其他選項】essential 必要的；ancient 古老的；subjective 主觀的。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["bring along", "turn out", "account for", "serve as"], ans: "D",
     exp: `【理由】句意是鳳梨葉可以「當作」皮革的替代品。serve as 是「充當、作為」。
【其他選項】bring along 帶來、帶著；turn out 結果是、生產出；account for 解釋、占（比例）。
【單字】substitute：替代品。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["wove", "weaving", "woven", "to weave"], ans: "C",
     exp: `【理由】observed a shirt 後面接分詞修飾 shirt。襯衫是「被織成的」，用過去分詞 woven（weave–wove–woven）。
【其他選項】wove 是過去式，句中已有動詞 observed；weaving 表示主動，襯衫不會自己織；to weave 表示「要去織」，意思不通。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["else", "those", "other", "such"], ans: "C",
     exp: `【理由】列舉 bags, shoes, and ____ textile products，意思是「以及其他紡織製品」，用 other。
【其他選項】else 要放在 something、what 等字後面；those 是「那些」，前面沒有指定哪些；such 要寫成 such as 或指前面提過的同類，在這裡不通。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["advantages", "considerations", "opportunities", "responsibilities"], ans: "A",
     exp: `【理由】後面列出化學品少、碳足跡小等好處，所以這種皮革對環境有明顯的 advantages（優點）。
【其他選項】considerations 考量；opportunities 機會；responsibilities 責任。
【單字】carbon footprint：碳足跡。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["Due to", "Nothing but", "In contrast to", "On behalf of"], ans: "A",
     exp: `【理由】低成本是許多公司採用它的原因，用 Due to（由於）。
【其他選項】Nothing but 只不過；In contrast to 和…相反；On behalf of 代表。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["beyond", "into", "from", "with"], ans: "B",
     exp: `【理由】be built into 是「內建在…裡面」，攝影機和顯示系統裝在眼鏡裡。
【其他選項】beyond 超過；build from 是「用…做成」，方向相反；built with 是「配備著、用…建造」，主詞應該是眼鏡。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["this", "that", "some", "other"], ans: "B",
     exp: `【理由】這句在比較兩個大小：食物的大小被放大，手的大小保持正常。為了不重複 the size，用代名詞 that，即 that of their hand。
【其他選項】this 不能用來代替前面的名詞再接 of；some 和 other 放進去意思不通，也無法代表 the size。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["beforehand", "likewise", "instead", "therefore"], ans: "D",
     exp: `【理由】前面是原因（食物看起來變大、手沒變），後面是結果（大腦被騙），用 therefore（因此）。
【其他選項】beforehand 事先；likewise 同樣地；instead 反而。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["prettier", "larger", "healthier", "tastier"], ans: "D",
     exp: `【理由】裝置加上喜歡的味道，後面的例子是以為自己在吃巧克力點心，重點在味道，所以讓平淡的點心感覺 tastier（更好吃）。
【其他選項】prettier 更漂亮；larger 更大（那是前一段眼鏡的效果，這裡用的是氣味）；healthier 更健康。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["impress", "release", "bother", "attract"], ans: "B",
     exp: `【理由】裝置用香味瓶，可以設定成「散發出」喜歡的味道，用 release（釋放）。
【其他選項】impress 使印象深刻；bother 打擾；attract 吸引。三者都不能表示放出氣味。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "G",
     exp: `【理由】爸爸記錯日期、花晚一個月到，紀念日慶祝就常被「毀掉」，用 ruined。
【單字】anniversary：週年紀念日。bouquet：花束。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "E",
     exp: `【理由】insist on + V-ing 是「堅持要做某事」。空格後的 on going 是線索。
【單字】seldom：很少。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "F",
     exp: "【理由】had the list ready 是「把清單準備好」。ready 當受詞補語，說明清單的狀態。"},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "B",
     exp: `【理由】the ____ that he made 是「他買的東西」。make purchases 是「購物」，所以填 purchases（買來的物品）。
【單字】be based on：以…為根據。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "D",
     exp: `【理由】買回來的東西和媽媽「要求要買的」不同，Mom's requests 就是媽媽交代的東西。
【單字】item：項目、物品。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "C",
     exp: `【理由】be trusted with secrets 是「被信任、可以知道祕密」。
【單字】community：社區。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "H",
     exp: "【理由】have the privilege of V-ing 是「有做某事的特權、榮幸」。空格後的 of hearing 是線索。"},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "J",
     exp: "【理由】冒號後面直接說明原因：他什麼都不會記得。所以這個理由很「明顯」，用 obvious。"},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "I",
     exp: `【理由】鄰居相信家裡的祕密永遠不會被「洩漏」。would never be 後接過去分詞 revealed。
【單字】reveal：洩漏、揭露。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "A",
     exp: "【理由】care little about 是「不太在意」。little 表示否定意味，正好說明鄰居為什麼可以放心。"},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "What is the job of an angelfish in the sea?",
     opts: ["Being a cleaner for other fish.", "Being a bodyguard for other fish.", "Being a gardener for roots and plants.", "Being a caretaker for sponge and algae."], ans: "A",
     exp: `【題意】神仙魚在海裡的工作是什麼？
【理由】第二段說多數神仙魚 act as cleaners for other fish（當其他魚的清潔工）。
【其他選項】
・bodyguard for other fish：保護者是雄魚，保護的是同群的雌魚。
・gardener for roots and plants：根和植物是牠們躲藏的地方。
・caretaker for sponge and algae：海綿和藻類是食物。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following statements is true about the color of angelfish?",
     opts: ["Female angelfish are blue in color.", "The colors of the fish become less bright at night.", "Male angelfish do not have black stripes on them.", "The adult fish and the young ones have the same colors."], ans: "B",
     exp: `【題意】關於神仙魚的顏色，何者正確？
【理由】第一段說晚上 their colors may become pale（顏色可能變淡），就是沒那麼鮮豔。
【其他選項】
・Female angelfish are blue：黑斑神仙魚的雌魚是黃色，雄魚才是藍色。
・do not have black stripes：變成雄魚的最後一步就是出現黑條紋。
・have the same colors：第一段說幼魚和成魚顏色常不同。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "According to the passage, what triggers the gender change in the blackspot angelfish?",
     opts: ["Dangers to the group.", "Changes in the fish’s diet.", "The birth of young angelfish.", "The death of the male fish in a group."], ans: "D",
     exp: `【題意】什麼會引發黑斑神仙魚變性？
【理由】第三段說 When the male dies，最大的雌魚就開始改變。
【其他選項】
・Dangers to the group：文章沒說遇到危險就變性。
・Changes in the fish's diet：和食物無關。
・The birth of young angelfish：沒有提到。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following describes the order of changes in the features of a blackspot angelfish during gender change?",
     opts: ["Size → behavior → color → stripes.", "Color → size → behavior → stripes.", "Size → color → behavior → stripes.", "Color → behavior → size → stripes."], ans: "C",
     exp: `【題意】變性時特徵改變的順序是什麼？
【理由】照第三段順序：先長大（grow larger），一週後變色（yellow to blue），接著行為改變，最後出現黑條紋。所以是體型、顏色、行為、條紋。
【其他選項】
・Size → behavior → color：行為是在變色之後才慢慢改變。
・Color → size → behavior：最先改變的是體型。
・Color → behavior → size：體型變大在最前面，不是第三步。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following is the best title for this passage?",
     opts: ["Totem Poles, the Legends of Aboriginal Peoples", "Totem Poles: Their Functions", "Totem Poles, Symbols of Historical Resistance", "Totem Poles: Their Designs"], ans: "B",
     exp: `【題意】本文最好的標題是什麼？
【理由】中間三段依序介紹各種圖騰柱放在哪裡、做什麼用，重點是功能。
【其他選項】
・the Legends of Aboriginal Peoples：沒有講任何傳說故事內容。
・Symbols of Historical Resistance：只有最後一段提到殖民勢力，不是主題。
・Their Designs：沒有詳細描述雕刻樣式或設計。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "How is the information about totem poles organized in Paragraphs 2 to 4?",
     opts: ["In order of importance.", "In order of time.", "By cause and effect.", "By classification."], ans: "D",
     exp: `【題意】第二到第四段的資訊是怎麼組織的？
【理由】第二段開頭說圖騰柱 can be grouped into specific categories，之後逐類介紹，是「分類」。
【其他選項】
・order of importance：沒有比較哪一種比較重要。
・order of time：沒有按年代先後。
・cause and effect：不是在說因果關係。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following is located at the edge of a body of water?",
     opts: ["The house pole.", "The shame pole.", "The memorial pole.", "The welcome pole."], ans: "D",
     exp: `【題意】哪一種柱子位在水邊？
【理由】迎賓柱立在 village beachfronts（村落的海灘前），就是水邊。
【其他選項】
・house pole：在屋子裡面。
・shame pole：文章沒說立在水邊。
・memorial pole：立在屋子前面。
【單字】a body of water：一片水域。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "Which is closest in meaning to the word “[b]encroachment[/b]” in the last paragraph?",
     opts: ["Invasion.", "Appointment.", "Objection.", "Enrichment."], ans: "A",
     exp: `【題意】最後一段的 encroachment 意思最接近哪個字？
【理由】encroachment 是「侵犯、侵占」。句中它是殖民勢力帶來的威脅，和 Invasion（入侵）最接近。
【其他選項】
・Appointment：任命、約會。
・Objection：反對。
・Enrichment：充實、使豐富，是正面意思，和 threats 不合。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "According to the passage, which of the following is true about an earworm?",
     opts: ["It is a creature living inside our ears.", "It is a tune memorized in a personal way.", "It is a melody repeating in our heads.", "It is a commercial recalled through lyrics."], ans: "C",
     exp: `【題意】關於耳蟲，何者正確？
【理由】第一段說曲調在我們腦中 plays, and replays，是在腦中重複的旋律。
【其他選項】
・a creature living inside our ears：earworm 只是比喻，不是真的蟲。
・memorized in a personal way：文章沒有說用個人化方式記憶。
・a commercial recalled through lyrics：廣告歌只是常見例子之一。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following best defines “[b]subject[/b]” in the first paragraph?",
     opts: ["A kind of mental disease.", "A course being taken.", "A participant in an experiment.", "A matter being studied."], ans: "D",
     exp: `【題意】第一段的 subject 意思是什麼？
【理由】原文是 a subject explored by many scientists（許多科學家探究的主題），就是被研究的事物。
【其他選項】
・mental disease：沒有說它是精神疾病。
・A course being taken：是「科目、課程」的意思，這裡不適用。
・A participant in an experiment：是「受試者」的意思，但這裡指的是耳蟲現象。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following is [b]NOT[/b] mentioned as a feature that would trigger earworms?",
     opts: ["Tunes repeatedly encountered.", "Melodies with smooth rhythms.", "Fragments of songs recently heard.", "Words similar to the lyrics of a song."], ans: "B",
     exp: `【題意】下列何者沒有被提到會引發耳蟲？
【理由】文章提到的旋律特徵是 simple, upbeat（簡單、輕快），沒有說節奏平順。
【其他選項】
・Tunes repeatedly encountered：第二段的 repeated exposure。
・Fragments of songs recently heard：第二段說最近聽到歌的一小段也會引發。
・Words similar to the lyrics：第二段的 a phrase similar to the lyrics。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "What is the third paragraph mainly about?",
     opts: ["Why people find earworms annoying.", "How people react to earworms.", "What people use to kill earworms.", "When people start to notice earworms."], ans: "B",
     exp: `【題意】第三段主要在講什麼？
【理由】第三段講大家對耳蟲的感受，以及怎麼應付，就是人們的反應。
【其他選項】
・Why people find earworms annoying：沒有解釋煩人的原因。
・What people use to kill earworms：唱歌、說話只是其中一部分人的做法，不是整段主旨。
・When people start to notice earworms：沒有提到時間點。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "What is this passage mainly about?",
     opts: ["Steps to get rid of bedbugs.", "Ways to use foggers correctly.", "The ineffectiveness of bug bombs.", "The problems caused by insects."], ans: "C",
     exp: `【題意】本文主要在講什麼？
【理由】全文說明噴霧殺蟲罐對蟲沒什麼效果，還有危險，重點是「無效」。
【其他選項】
・Steps to get rid of bedbugs：沒有列出除蟲步驟。
・Ways to use foggers correctly：作者不鼓勵使用，也沒教用法。
・problems caused by insects：蟲咬起疹子只是開頭引子。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "How do bedbugs react to foggers?",
     opts: ["They remain motionless.", "They retreat to safe places.", "They stop biting people.", "They escape into another house."], ans: "B",
     exp: `【題意】床蝨遇到藥霧會怎樣？
【理由】第一段說蟲一察覺藥霧就躲進牆或其他藏身處，就是退到安全的地方。
【其他選項】
・remain motionless：牠們會躲起來，不是不動。
・stop biting people：文章沒有說。
・escape into another house：躲在屋內的牆壁、縫隙，沒說跑到別人家。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "According to the passage, which of the following statements about foggers is true?",
     opts: ["They can cause a fire.", "They do not stay on furniture.", "They can kill most insects.", "They do not contain chemicals."], ans: "A",
     exp: `【題意】關於噴霧殺蟲罐，何者正確？
【理由】第三段說氣體 highly flammable（高度易燃），使用不當有起火或爆炸風險。
【其他選項】
・do not stay on furniture：藥劑會落在家具上並留下殘留物。
・kill most insects：研究發現幾乎沒效果。
・do not contain chemicals：文章說它噴出化學混合物。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "What does the author advise people to do with bedbug problems?",
     opts: ["Choose the right fogger.", "Clean the house regularly.", "Close the doors when using pesticides.", "Consult a pest-control expert."], ans: "D",
     exp: `【題意】作者建議遇到床蝨問題時怎麼做？
【理由】最後一句說 leave the problem to the professionals（交給專業人員），也就是找除蟲專家。
【其他選項】
・Choose the right fogger：作者認為這類產品是最後手段，不是挑對牌子就好。
・Clean the house regularly：沒有提到。
・Close the doors：沒有提到。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
自2007年營運以來，高鐵（the High Speed Rail）已成為臺灣最便利、最快速的交通工具之一。`,
     sol: `Since it began operation in 2007, the High Speed Rail has become one of the most convenient and fastest means of transportation in Taiwan.
可以換的寫法：Since starting operation；modes of transportation；forms of transport；quickest
（大考中心這一年只公布關鍵詞和評分原則，整句由 Claude 依關鍵詞寫成。）`,
     exp: `【重點】
・自2007年營運以來：Since it began operation in 2007。有「自…以來」，主要子句用現在完成式 has become。
・最便利、最快速：用最高級 the most convenient and fastest。
・…之一：one of the 後面接複數名詞 means of transportation（means 單複數同形）或 modes。
・注意 convenient、transportation 的拼字。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
對於強調職場效率的人而言，高鐵當然是商務旅行的首選。`,
     sol: `For people who emphasize workplace efficiency, the High Speed Rail is certainly the first choice for business travel.
可以換的寫法：For those who stress；of course；top choice；business trips
（大考中心這一年只公布關鍵詞和評分原則，整句由 Claude 依關鍵詞寫成。）`,
     exp: `【重點】
・對於…的人而言：For people who…。
・強調：emphasize 或 stress，主詞是 people，動詞用複數形。
・職場效率：workplace efficiency，efficiency 是名詞。
・當然是：is certainly。
・首選：the first choice，choice 是名詞。
・商務旅行：business travel 或 business trips。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`}
  ]
});
