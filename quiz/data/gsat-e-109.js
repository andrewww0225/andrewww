// 學科能力測驗 英文 109 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-109", name: "109 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["B", "B", "D", "D", "B", "A", "C", "D", "C", "C", "A", "A", "D", "A", "B", "B", "B", "C", "D", "A", "A", "B", "A", "B", "C", "D", "C", "B", "B", "A", "F", "D", "A", "H", "B", "J", "C", "E", "I", "G", "D", "A", "D", "B", "A", "C", "D", "C", "D", "D", "C", "B", "B", "C", "A", "D"],
  passages: {
    "16-20": {title: "指甲花彩繪幫助癌症病人", text: `The art and tradition of using all-natural paste from the henna plant to create temporary henna tattoos goes back to ancient Asia and the Middle East. Over the centuries, henna tattoos __16__ used in weddings and holiday celebrations because they are thought to carry blessings from the gods. Today, the ancient art form has found a new __17__ in the hands of contemporary artists.
Henna Heals, an artist group based in Canada, uses henna tattoos to help women suffering from cancer feel confident and beautiful again. They draw elegant henna crowns on the women’s bare heads to help them __18__ the loss of their hair after cancer treatment. Featuring floral patterns, religious symbols, and messages of hope, the painted henna crowns are amazing substitutes for the hats and wigs that the cancer patients would __19__ use to cover their heads. Many women report that the henna crowns really work as a healing device, helping them build a more __20__ self-image at a time when they are vulnerable and depressed. According to Frances Darwin, founder of Henna Heals, the number of artists now involved in the project across Canada and the US has grown to over 150.`,
      tr: "用指甲花（henna）植物做成的天然糊料畫暫時性紋身，是起源於古代亞洲和中東的傳統。幾百年來，人們認為它帶有神的祝福，常用在婚禮和節慶。如今這門古老藝術在當代藝術家手中有了新用途：加拿大團體 Henna Heals 在因治療癌症而掉髮的女性頭上畫出優雅的「頭冠」，有花紋、宗教符號和希望的話語，可以代替帽子和假髮。許多人說這有療癒效果，讓她們在脆弱低落時對自己更有正面的看法。目前加拿大和美國已有超過 150 位藝術家參與。"},
    "21-25": {title: "植物也會「打噴嚏」", text: `When a person sneezes, the droplets can spread diseases. Now research shows that plants have a somewhat __21__ problem. Plant diseases can also spread through tiny water drops that jump off leaves—a plant’s version of a sneeze.
Scientists already knew earlier that wind and splashes of rainwater can move bacteria and other germs from leaf to leaf. __22__ other possible transmission routes, researchers at Virginia Tech observed water drops on the leaves of wheat plants that were infected with leaf rust. They found that the sick plants could “sneeze” and __23__ tiny water drops filled with leaf rust germs, spreading the disease to neighboring plants.
The researchers noticed that small drops of water on the wheat leaves would move to combine and form a larger drop. As they were moving, the energy of the droplets in motion would be released. This energy allowed the water __24__ into the air, which looked just like sneezing!
However, not all plants can sneeze. The ability is __25__ to those with leaves that are hydrophobic, or repel water—a special feature that forces the liquid to move away when the leaf is exposed to it.`,
      tr: "人打噴嚏的飛沫會傳播疾病，研究發現植物也有類似的問題：病菌會藉著從葉子上彈起的小水滴傳播。科學家早就知道風和濺起的雨水能把病菌從一片葉子帶到另一片。維吉尼亞理工大學的研究者為了找其他傳播途徑，觀察感染葉銹病的小麥，發現葉上的小水滴會移動、合併成大水滴，過程中釋放能量，讓水彈到空中，把病菌傳給鄰近植株。不過只有葉面排斥水（疏水性）的植物才做得到。"},
    "26-30": {title: "「藍色星期一」的由來", text: `The idea of Blue Monday dates back to a 2005 campaign by Sky Travel. The travel company wanted to __26__ people to take January vacations, so they reached out to a psychologist. The scholar then developed an equation to find the most depressing day of the year, and it turned out to be the third Monday in January. Since then, other companies have jumped on the bandwagon to promote everything from soft drinks to new clothes as a __27__. A group in the UK even started a website devoted to “beating Blue Monday.”
Many scientists, however, say there is no evidence that Blue Monday causes any more sadness than other specific days of the year. __28__, the idea of Blue Monday persists. According to psychologist Dean Burnett, people feel down in January __29__ post-holiday discontent, and the Blue Monday claim makes it seem like there are scientific reasons for this. Also, the idea __30__ a very complex issue regarding depression into something simple and easily understandable, and that tends to appeal to a lot of people.`,
      tr: "「藍色星期一」的說法來自 2005 年 Sky Travel 公司的宣傳活動。公司想鼓勵大家一月出遊，請一位心理學家算出一年中最憂鬱的日子，結果是一月的第三個星期一。之後許多公司跟風，把自家飲料、衣服當成解藥來推銷。很多科學家表示沒有證據顯示這天讓人特別難過，但這個說法仍然流傳。心理學家 Dean Burnett 認為，人們一月心情低落是因為假期後的不滿足，這個說法讓它看起來有科學根據，又把複雜的憂鬱問題簡化得好懂，所以很吸引人。"},
    "31-40": {title: "酒窩", text: `Dimples are small folds or indentations on the cheeks of one’s face. Generally, they appear on both cheeks; a single dimple on one cheek is a relatively __31__ phenomenon. Some cultures are found to show preference for dimples on one’s cheeks, as the feature is claimed to be a sign of __32__.
Though often associated with beauty, most dimples are actually a genetic __33__ caused by shortened facial muscles. When a person smiles, the shorter-than-normal muscle pulls up the facial skin, which in turn creates a small indentation—or dimple—in the skin. Such dimples tend to occur in families, and are assumed to be an inherited feature. In fact, some researchers believe that the __34__ of dimples from parents to children takes only one gene. If neither of the parents has dimple genes, their children will not __35__ the trait.
Not all dimples are formed by a genetic defect, though; some may appear due to the __36__ of excessive fat on the face. Such dimples are not a permanent trait, for they vanish when the excessive fat goes away. Many babies, for example, have dimples on their __37__ cheeks. As they grow older and lose their baby fat, the dimples may __38__ with time.
For those people who were born without __39__ dimples, various methods can be applied to successfully create them. These methods __40__ from a simple step like makeup to a drastic one like surgery. It all depends on whether you think it is worth the effort.`,
      bank: ["flaw", "exhibit", "chubby", "attractiveness", "fade", "rare", "range", "transfer", "natural", "presence"],
      tr: "酒窩是臉頰上的小凹陷，通常兩邊都有，只有一邊的比較少見。有些文化特別喜歡酒窩，認為它代表吸引力。其實多數酒窩是臉部肌肉較短造成的遺傳缺陷：笑的時候短肌肉拉起皮膚，就出現凹陷。它常在家族中出現，有研究者認為只靠一個基因就能傳給子女。也有些酒窩是臉上脂肪太多造成的，例如嬰兒胖嘟嘟臉頰上的酒窩，長大瘦下來可能就消失。天生沒有酒窩的人，可以靠化妝到手術等方法做出來，值不值得就看自己。"},
    "41-44": {title: "夾腳拖的歷史與問題", text: `The flip-flop is the simplest shoe on the planet. It consists of a piece of rubber, plastic, leather, or woven material in the outline of a foot, with a strap holding the sandal to a wearer’s toes. The name comes from the sound the sandals make when they slap the walking feet.
The earliest record of people wearing the flip-flop comes from Egypt, but many ancient cultures had their own variants of the footwear. In the Greek version, the toe strap ran between the first and second toes, while Roman sandals had the strap between the second and third toes. The Mesopotamians wore the strap between the third and fourth toes. In India, “toe knob” sandals had a knob between the first and second toes.
Modern flip-flops derive from Japanese [i]zōris[/i], which were often worn with socks dividing the big toe from the rest, and were typically made of rice straw. During World War II, Japan seized much of Southeast Asia’s rubber. In 1945, devastated from the war, the country set about establishing a cheap industry that could rebuild its economy. The Japanese used their rubber reserves from the war to mass-produce the simplest Japanese footwear. Rubber thus replaced rice straw as the major material for the flip-flop.
In the 1950s, flip-flops became popular in the United States as soldiers returning from occupied Japan brought [i]zōris[/i] home. The sandals have subsequently undergone redesign, often appearing in bright colors in line with Californian beach culture. They have remained popular due to their convenience, and are often worn with bathing suits or summer clothing. Some people also wear dressy versions for more formal occasions.
Despite their popularity, flip-flops provoke some questions. Their simple design is responsible for many foot injuries. Another issue is the suitability of exposing feet on the street and places other than the beach. But even more serious is their environmental impact: Millions of plastic discards end up in landfills or the ocean, releasing chemicals and at the same time taking centuries to decompose.`,
      tr: "夾腳拖是構造最簡單的鞋，名字來自走路時拍打腳的聲音。最早的紀錄在埃及，各古文明的夾帶位置不同。現代夾腳拖源自日本的草履，原本多用稻草做；1945 年日本用戰時留下的橡膠大量生產，橡膠從此成為主要材料。1950 年代駐日美軍把它帶回美國，之後改成鮮豔色彩，配合加州海灘文化而流行。不過它也有問題：容易造成腳傷、在海灘以外露腳是否合適，以及大量塑膠廢棄物污染環境。"},
    "45-48": {title: "引水人", text: `Ships are the lifeline of trade among countries. Almost everything, from food to machinery, comes by way of the sea in huge ships piloted by captains. But the captain of a ship is responsible for guiding the vessel until they hit a port, waiting to enter the harbor. The task of bringing the ship into the harbor and anchoring it is taken up by a different captain. This captain is called a marine pilot.
A marine pilot is a boat pilot with specialized knowledge of a particular port or harbor. The pilot is needed to direct large ships into a port, where there are often deep water channels surrounded by shallower seabeds. Without the services of a marine pilot, docking ships would be hazardous. There would be a real chance of running aground and damaging the ship and the cargo, some of which might be dangerous if released into a water-based ecosystem.
In addition to the shallower seabeds, tide and wind pose further challenges for bringing ships into a port. During different tides, currents may change from one direction to the other. The same strategy for docking a vessel during an incoming tide may not work during an outgoing tide. Also, the wind can significantly alter the direction of the ship and how it reacts, adding to the difficulty of anchoring the ship.
Marine pilotage is a job that requires a high degree of proficiency as well as quick and independent thinking. Above all, it is about risk management. A marine pilot goes on board at [b]a crucial time[/b] and controls the vessel based on his or her knowledge of the port and the situation at hand. The pilot is responsible for not only the safety of the ship but also the protection of the port and the marine environment.`,
      tr: "船運是國際貿易的命脈。船長把船開到港口外等候，之後由另一位專家把船帶進港並停泊，稱為引水人（marine pilot）。引水人熟悉特定港口：港內深水航道旁常是淺灘，沒有引水人容易擱淺，損壞船和貨物，甚至污染生態。潮汐和風也會增加靠港難度。這份工作需要高超技術、快速而獨立的判斷，最重要的是風險管理，要對船、港口和海洋環境的安全負責。"},
    "49-52": {title: "橄欖油的品質", text: `Probably the most widely used oil in cooking, olive oil is made by crushing olives with stone or steel blades to release the oil. Extra virgin oil, the finest grade, is made from the first pressing of the olives and has a very low acidity rate (under 1%). To be qualified as “extra virgin,” the oil must also pass both an official test in a laboratory and a sensory evaluation by a trained tasting panel. It must be free from impurity, while exhibiting some fruitiness and creating a pleasant bitter flavor along with a peppery sensation in the mouth. Second on the ranking is virgin olive oil. It is also a first pressing, but has a slightly higher acidity level (under 2%). Lastly, pure olive oil is the cheapest olive oil. It is refined to remove its impurities and blended to improve flavor, and is recommended for all-purpose cooking.
Packaging and storage also have an impact on the quality of olive oil. Olive oil spoils quickly when exposed to direct sunlight, so it should be stored in the dark at 16-18°C. Moisture and oxygen promote oxidation and therefore limit its shelf life. Plastic containers usually do not provide adequate protection from light, heat, or moisture; additionally, small particles in plastics can leak into the oil, which further reduces its quality.
Olive oil tasters have long adopted descriptive terms such as “pure” and “light” to evaluate the quality of olive oil. Recently, however, the International Olive Council (IOC) is seeking input on test methods to improve the transparency of the testing process and boost the accuracy of the results. A redefinition of the term “olive oil” is also proposed to make a clear distinction between virgin olive oil and pure olive oil. Industry members of the IOC hope to promote the trade of olive oil by initiating these changes.`,
      tr: "橄欖油是壓碎橄欖榨出的油。最高級的特級初榨（extra virgin）來自第一次壓榨，酸度低於 1%，還要通過實驗室檢驗和品油小組的感官評鑑；其次是初榨（virgin），酸度低於 2%；純橄欖油（pure）最便宜，經過精煉和調配。包裝與保存也影響品質：要避光、放在 16–18°C，避免濕氣和氧氣，塑膠容器不理想。國際橄欖理事會（IOC）正在徵詢檢驗方法的意見，並提議重新定義「橄欖油」，讓分級更清楚。"},
    "53-56": {title: "日本用狗叫和鹿鳴防止火車撞鹿", text: `Researchers in Japan have installed on a train a speaker that barks like a dog and snorts like a deer in order to prevent collisions with animals on the tracks.
The country has been troubled by a problem with trains colliding with deer on its railways. According to Japan’s transport ministry, there were 613 cases of train services suspended or delayed for at least 30 minutes resulting from collisions with deer and other wild animals in 2016-17.
Deer are attracted to railway lines because of a need for iron in their diets. They lick the rails to pick up iron filings caused by the action of wheels against tracks. This dietary need has led to a constant battle to keep the deer separate from [b]the unforgiving nature of tons of onrushing rolling stock[/b]. In the past, flashing red lights and even lion faces have been unsuccessfully trialed in an attempt to keep deer off the tracks.
This new device has been invented by a team at the country’s Railway Technical Research Institute (RTRI). RTRI officials explain that deer have a habit of repeatedly snorting short, shrill sounds to alert other deer when they perceive danger. The barking of the hound, which drives deer to panic, strengthens the effect of the warning noise, according to the RTRI. When the deer hear a combination of a 3-second-long recording of a deer’s snort and 20 seconds of a barking dog, they panic and flee rapidly.
RTRI researchers say late-night tests, at times when deer are most frequently seen by railway tracks, have resulted in a 45 percent reduction of deer sighting. Future plans include static barking sites where deer are commonly seen, but “the noises will not be blared in areas where people live beside the tracks.”`,
      tr: "日本研究人員在火車上裝了會發出狗吠和鹿鳴的喇叭，避免撞到動物。2016-17 年度，撞到鹿和其他野生動物造成停駛或延誤 30 分鐘以上的有 613 件。鹿需要鐵質，會舔鐵軌上的鐵屑。過去試過紅色閃光燈和獅子臉都沒效。鹿遇到危險會發出短促尖銳的鼻音警告同伴，加上狗吠聲，鹿就會驚慌逃走。深夜測試中，看到鹿的次數減少 45%。未來打算在鹿常出沒處設固定的發聲點，但不會設在有人住的地方。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "After hours of discussion, our class finally reached the _____ that we would go to Hualien for our graduation trip.",
     opts: ["balance", "conclusion", "definition", "harmony"], ans: "B",
     exp: `【題意】討論了好幾個小時，班上終於得出 ____：畢業旅行去花蓮。
【理由】reach a conclusion 是「得出結論」。討論很久之後做出決定，後面的 that 子句就是結論的內容。
【其他選項】balance 平衡；definition 定義；harmony 和諧。
【單字】graduation trip：畢業旅行。`},
    // 2
    {sec: "詞彙題", q: "Jane _____ her teacher by passing the exam with a nearly perfect score; she almost failed the course last semester.",
     opts: ["bored", "amazed", "charmed", "informed"], ans: "B",
     exp: `【題意】Jane 考試拿到接近滿分，讓老師很 ____，因為她上學期差點被當。
【理由】amaze 是「使驚奇」。原本差點不及格，現在幾乎滿分，老師當然很驚訝。
【其他選項】bore 使厭煩；charm 迷住、吸引；inform 通知。
【單字】semester：學期。`},
    // 3
    {sec: "詞彙題", q: "The vacuum cleaner is not working. Let’s send it back to the _____ to have it inspected and repaired.",
     opts: ["lecturer", "publisher", "researcher", "manufacturer"], ans: "D",
     exp: `【題意】吸塵器壞了，我們把它送回給 ____ 檢查和修理。
【理由】產品故障要送回做出它的地方，manufacturer 是「製造商」。
【其他選項】lecturer 講師；publisher 出版商；researcher 研究人員。
【單字】inspect：檢查。`},
    // 4
    {sec: "詞彙題", q: "Due to the global financial crisis, the country’s exports _____ by 40 percent last month, the largest drop since 2000.",
     opts: ["flattered", "transformed", "relieved", "decreased"], ans: "D",
     exp: `【題意】受全球金融危機影響，該國上個月出口 ____ 了 40%，是 2000 年以來最大跌幅。
【理由】後面的 drop（下跌）是線索，decrease 是「減少」。
【其他選項】flatter 奉承；transform 使改變形態；relieve 減輕、使放心。
【單字】export：出口（貨物）。financial crisis：金融危機。`},
    // 5
    {sec: "詞彙題", q: "The potato chips have been left uncovered on the table for such a long time that they no longer taste fresh and _____.",
     opts: ["solid", "crispy", "original", "smooth"], ans: "B",
     exp: `【題意】洋芋片沒蓋好，在桌上放太久，吃起來不再新鮮和 ____。
【理由】洋芋片受潮就不脆了，crispy 是「酥脆的」。
【其他選項】solid 固體的、堅固的；original 原本的；smooth 平滑的。
【單字】uncovered：沒有蓋住的。`},
    // 6
    {sec: "詞彙題", q: "The townspeople built a _____ in memory of the brave teacher who sacrificed her life to save her students from a burning bus.",
     opts: ["monument", "refugee", "souvenir", "firecracker"], ans: "A",
     exp: `【題意】鎮民建了一座 ____，紀念那位為了從著火的公車上救學生而犧牲生命的勇敢老師。
【理由】in memory of 是「為了紀念」。可以「建造」又用來紀念人的是 monument（紀念碑）。
【其他選項】refugee 難民；souvenir 紀念品（旅行買的小東西，不會用建造的）；firecracker 鞭炮。
【單字】sacrifice：犧牲。`},
    // 7
    {sec: "詞彙題", q: "The students in Professor Smith’s classical Chinese class are required to _____ poems by famous Chinese poets.",
     opts: ["construct", "expose", "recite", "install"], ans: "C",
     exp: `【題意】Smith 教授的古典中文課要求學生 ____ 中國著名詩人的詩。
【理由】recite a poem 是「背誦、朗誦詩」，是上詩詞課常見的要求。
【其他選項】construct 建造；expose 揭露、使暴露；install 安裝。`},
    // 8
    {sec: "詞彙題", q: "Although Mr. Tang claims that the house belongs to him, he has not offered any proof of _____.",
     opts: ["convention", "relationship", "insurance", "ownership"], ans: "D",
     exp: `【題意】唐先生聲稱房子是他的，卻沒有提出任何 ____ 證明。
【理由】belongs to him 是「屬於他」，所以要證明的是 ownership（所有權）。
【其他選項】convention 慣例、大會；relationship 關係；insurance 保險。
【單字】claim：聲稱。proof：證據。`},
    // 9
    {sec: "詞彙題", q: "Ancient Athens, famous for its early development of the democratic system, is often said to be the _____ of democracy.",
     opts: ["mission", "target", "cradle", "milestone"], ans: "C",
     exp: `【題意】古雅典很早就發展出民主制度，常被稱為民主的 ____。
【理由】cradle 原意是「搖籃」，引申為發源地。the cradle of democracy 就是「民主的搖籃」。
【其他選項】mission 使命；target 目標；milestone 里程碑（指重要進展，不是發源地）。`},
    // 10
    {sec: "詞彙題", q: "The candy can no longer be sold because it was found to contain artificial ingredients far beyond the _____ level.",
     opts: ["abundant", "immense", "permissible", "descriptive"], ans: "C",
     exp: `【題意】這種糖果不能再賣了，因為裡面的人工成分遠超過 ____ 標準。
【理由】permissible level 是「容許量」。超過容許量才會被禁止販售。
【其他選項】abundant 豐富的；immense 巨大的；descriptive 描述性的。
【單字】artificial ingredient：人工成分。`},
    // 11
    {sec: "詞彙題", q: "Jack’s excellent performance in last week’s game has _____ all the doubts about his ability to play on our school basketball team.",
     opts: ["erased", "canceled", "overlooked", "replaced"], ans: "A",
     exp: `【題意】Jack 上週比賽表現出色，____ 了大家對他能否加入校籃球隊的一切疑慮。
【理由】erase doubts 是「消除疑慮」，erase 本義是「擦掉」。
【其他選項】cancel 取消（用在活動、訂單）；overlook 忽略；replace 取代。
【單字】doubt：懷疑、疑慮。`},
    // 12
    {sec: "詞彙題", q: "It is bullying to _____ a foreign speaker’s accent. No one deserves to be laughed at for their pronunciation.",
     opts: ["mock", "sneak", "prompt", "glare"], ans: "A",
     exp: `【題意】____ 外國人說話的口音是霸凌行為，沒有人應該因為發音被嘲笑。
【理由】後句的 be laughed at（被嘲笑）是線索。mock 是「嘲笑、模仿取笑」。
【其他選項】sneak 偷偷地走；prompt 促使；glare 怒目瞪視（瞪人要說 glare at）。
【單字】accent：口音。deserve：應受。`},
    // 13
    {sec: "詞彙題", q: "Mary lost ten kilograms in three months, so her _____ skin-tight jeans are now hanging off her hips.",
     opts: ["barely", "evenly", "currently", "formerly"], ans: "D",
     exp: `【題意】Mary 三個月瘦了 10 公斤，所以她 ____ 很貼身的牛仔褲現在鬆鬆地掛在臀部上。
【理由】褲子以前很合身緊貼，現在變鬆了。formerly 是「以前、原本」。
【其他選項】barely 幾乎不；evenly 平均地；currently 目前（和「現在已經變鬆」矛盾）。
【單字】skin-tight：緊身的。`},
    // 14
    {sec: "詞彙題", q: "The police officer showed us pictures of drunk driving accidents to highlight the importance of staying _____ on the road.",
     opts: ["sober", "majestic", "vigorous", "noticeable"], ans: "A",
     exp: `【題意】警察給我們看酒駕事故的照片，強調開車上路時保持 ____ 的重要。
【理由】和 drunk（喝醉的）相反的是 sober（清醒、沒喝醉的）。
【其他選項】majestic 雄偉的；vigorous 精力充沛的；noticeable 顯眼的。
【單字】highlight：強調。`},
    // 15
    {sec: "詞彙題", q: "The claim that eating chocolate can prevent heart disease is _____ because there is not enough scientific evidence to support it.",
     opts: ["creative", "disputable", "circular", "magnificent"], ans: "B",
     exp: `【題意】「吃巧克力可以預防心臟病」這種說法是 ____，因為沒有足夠的科學證據支持。
【理由】證據不足的說法是有爭議、可以質疑的，disputable 是「有爭議的」。
【其他選項】creative 有創造力的；circular 圓形的、循環論證的；magnificent 壯麗的。
【單字】claim：說法、主張。evidence：證據。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["were being", "have been", "will be", "had to be"], ans: "B",
     exp: `【題意】幾百年來，指甲花紋身一直 ____ 用在婚禮和節慶上。
【理由】Over the centuries（幾百年來）表示從過去持續到現在，要用現在完成式。紋身是「被使用」，所以是 have been used。
【其他選項】were being 是過去進行式，指過去某個時候正在發生；will be 指未來；had to be 是「必須」。三個都和句意、時間不合。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["competition", "application", "investigation", "participation"], ans: "B",
     exp: `【題意】今天，這門古老藝術在當代藝術家手中找到了新的 ____。
【理由】下一段說它被用來幫助癌症病人，是新的用途。application 有「應用、用途」的意思。
【其他選項】competition 競爭；investigation 調查；participation 參與。
【單字】contemporary：當代的。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["carry away", "build on", "cope with", "get off"], ans: "C",
     exp: `【題意】他們在女性光禿的頭上畫頭冠，幫助她們 ____ 治療後掉髮的失落。
【理由】cope with 是「應付、面對（困難）」。掉髮是病人要面對的難題。
【其他選項】carry away 帶走、使失去自制；build on 以……為基礎；get off 下車、離開。
【單字】bare：光禿的。treatment：治療。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["moreover", "altogether", "namely", "otherwise"], ans: "D",
     exp: `【題意】畫出的頭冠是帽子和假髮的絕佳替代品，病人 ____ 會用那些東西來遮住頭。
【理由】otherwise 是「否則、在別的情況下」。意思是如果沒有頭冠，她們本來會戴帽子或假髮。
【其他選項】moreover 此外；altogether 完全、總共；namely 也就是。
【單字】substitute：替代品。wig：假髮。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["positive", "general", "flexible", "considerate"], ans: "A",
     exp: `【題意】頭冠有療癒作用，幫助她們在脆弱低落時建立更 ____ 的自我形象。
【理由】療癒的結果是往好的方向看自己，a positive self-image 是「正面的自我形象」。
【其他選項】general 一般的；flexible 有彈性的；considerate 體貼的（形容對別人）。
【單字】vulnerable：脆弱的。depressed：沮喪的。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["similar", "miserable", "realistic", "temporary"], ans: "A",
     exp: `【題意】現在研究顯示，植物也有個有點 ____ 的問題。
【理由】前句說人打噴嚏會傳病，後句說植物病害 also（也）能靠水滴傳播，所以是 similar（類似的）。
【其他選項】miserable 悲慘的；realistic 現實的；temporary 暫時的。
【單字】droplet：飛沫、小水滴。somewhat：有點。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["As a result of", "In a search for", "With a view to", "To the extent of"], ans: "B",
     exp: `【題意】____ 其他可能的傳播途徑，研究者觀察了受感染小麥葉子上的水滴。
【理由】已經知道風和雨能傳播，研究者還要找別的途徑。in a search for 是「為了尋找」。
【其他選項】As a result of 是「由於」；With a view to 是「為了」，後面接想達成的動作（V-ing），接「途徑」這個名詞意思不通；To the extent of 是「到……的程度」。
【單字】transmission route：傳播途徑。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["shoot out", "hold on", "come across", "give up"], ans: "A",
     exp: `【題意】生病的植物會「打噴嚏」，把充滿病菌的小水滴 ____。
【理由】打噴嚏是把東西噴出去，shoot out 是「射出、噴出」。
【其他選項】hold on 抓住、等一下；come across 偶然遇到；give up 放棄。
【單字】infected：受感染的。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["jump", "to jump", "jumping", "jumped"], ans: "B",
     exp: `【題意】這股能量讓水 ____ 到空中，看起來就像打噴嚏。
【理由】allow + 受詞 + to V，是「讓……能夠做某事」，所以是 to jump。
【其他選項】jump、jumping、jumped 都不能接在 allow the water 後面。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["curious", "relative", "unique", "primitive"], ans: "C",
     exp: `【題意】這種能力是葉面排斥水的植物所 ____ 的。
【理由】上一句說不是所有植物都會打噴嚏。be unique to 是「……所獨有的」。
【其他選項】curious 好奇的；relative 相對的、有關的（relative to 是「相對於」）；primitive 原始的。
【單字】hydrophobic：疏水的。repel：排斥。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["increase", "require", "command", "encourage"], ans: "D",
     exp: `【題意】旅行社想要 ____ 人們在一月度假，於是找上一位心理學家。
【理由】旅行社希望客人出遊。encourage + 人 + to V 是「鼓勵某人做某事」。
【其他選項】increase 增加（不能接「人 + to V」）；require 要求、command 命令，旅行社沒有權力強迫客人。
【單字】campaign：宣傳活動。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["disguise", "merit", "remedy", "ceremony"], ans: "C",
     exp: `【題意】其他公司也跟風，把飲料到新衣服都當成 ____ 來推銷。
【理由】既然那天最憂鬱，商品就被包裝成解決憂鬱的「良方」。remedy 是「解藥、補救方法」。
【其他選項】disguise 偽裝；merit 優點；ceremony 典禮。
【單字】jump on the bandwagon：跟風。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["If so", "And yet", "On that", "With this"], ans: "B",
     exp: `【題意】很多科學家說沒有證據；____，這個說法還是一直存在。
【理由】「沒有證據」和「仍然流傳」是轉折關係，And yet 是「然而」。
【其他選項】If so 是「如果這樣」；On that 和 With this 是「關於那點」「說完這個」，都沒有轉折的意思。
【單字】persist：持續存在。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["as for", "owing to", "in spite of", "with respect to"], ans: "B",
     exp: `【題意】人們一月心情低落，是 ____ 假期後的不滿足感。
【理由】後半是前半的原因，owing to 是「由於」。
【其他選項】as for 至於；in spite of 儘管；with respect to 關於。
【單字】discontent：不滿。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["breaks down", "mixes up", "tears off", "results in"], ans: "A",
     exp: `【題意】這個說法把一個非常複雜的憂鬱問題 ____ 成簡單易懂的東西。
【理由】break down A into B 是「把 A 分解、拆成 B」。這裡指把複雜的事化成簡單的說法。
【其他選項】mix up 混淆（搭配是和別的東西搞混）；tear off 撕下；result in 是「導致」，不會寫成 result in A into B。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "F",
     exp: `【題意】酒窩通常兩邊都有，只有單邊酒窩是比較 ____ 的現象。
【理由】和 Generally（通常）相對，單邊是少見情況，rare 是「罕見的」。
【單字】relatively：相對地。phenomenon：現象。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "D",
     exp: `【題意】有些文化偏愛酒窩，因為據說它是 ____ 的象徵。
【理由】受人喜歡的特徵代表好的特質。a sign of 後面接名詞，下一段的 associated with beauty 也呼應，所以是 attractiveness（吸引力）。
【單字】preference：偏好。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "A",
     exp: `【題意】酒窩雖然常和美聯想在一起，其實多半是臉部肌肉較短造成的遺傳 ____。
【理由】Though（雖然）表示和「美」相反的看法。a genetic flaw 是「遺傳缺陷」，第三段的 genetic defect 是同義說法。
【單字】flaw：缺陷。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "H",
     exp: `【題意】有研究者認為，酒窩從父母 ____ 給子女只需要一個基因。
【理由】空格前有 the、後面有 of…from parents to children，是「從父母到子女的傳遞」，transfer 在這裡當名詞。
【單字】transfer：轉移、傳遞。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "B",
     exp: `【題意】如果父母都沒有酒窩基因，子女就不會 ____ 這個特徵。
【理由】will not 後面接原形動詞。exhibit a trait 是「表現出某個特徵」。
【單字】exhibit：顯現。trait：特徵。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "J",
     exp: `【題意】有些酒窩可能是因為臉上 ____ 過多脂肪而出現。
【理由】the presence of 是「……的存在」。臉上有多餘脂肪，才形成這種酒窩；脂肪沒了酒窩就消失。
【單字】presence：存在。excessive：過多的。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "C",
     exp: `【題意】例如很多嬰兒在 ____ 臉頰上有酒窩。
【理由】舉例說明脂肪造成的酒窩，嬰兒的臉頰肉肉的，chubby 是「圓胖的」。
【單字】chubby：胖嘟嘟的。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "E",
     exp: `【題意】等他們長大、嬰兒肥消失，酒窩可能隨時間 ____。
【理由】may 後面接原形動詞。脂肪沒了酒窩會慢慢消失，fade 是「逐漸消退」，呼應前面的 vanish。
【單字】vanish：消失。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "I",
     exp: `【題意】天生沒有 ____ 酒窩的人，可以用各種方法做出酒窩。
【理由】born without natural dimples 是「天生沒有自然酒窩」，和後面人工做出來的酒窩相對。
【單字】apply：運用。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "G",
     exp: `【題意】這些方法 ____ 從化妝這種簡單步驟，到手術這種激烈手段。
【理由】range from A to B 是「範圍從 A 到 B 都有」。
【單字】drastic：激烈的、大幅的。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: `Which culture most likely created the sandals shown in the picture?
[img:gsat-109e-41.jpg 225x205]`,
     opts: ["Indian.", "Greek.", "Mesopotamian.", "Roman."], ans: "D",
     exp: `【題意】圖中的涼鞋最可能是哪個文化做的？
【理由】圖中腳趾間的帶子夾在第二和第三趾之間（從大拇趾數起）。第二段說羅馬涼鞋的帶子就在這個位置。
【其他選項】
・Indian：是第一、二趾間的一顆「趾鈕」。
・Greek：帶子在第一、二趾之間。
・Mesopotamian：帶子在第三、四趾之間。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "Why is the footwear discussed in the passage called “flip-flop”?",
     opts: ["Because of the noise it makes.", "Because of its changeable design.", "Because of its simple structure.", "Because of the comfort of wearing it."], ans: "A",
     exp: `【題意】這種鞋為什麼叫 flip-flop？
【理由】第一段最後說，名字來自鞋子走路時拍打腳的聲音，也就是它發出的聲響。
【其他選項】
・its changeable design：文中沒說名字和可變的設計有關。
・its simple structure：構造簡單是事實，但不是命名原因。
・the comfort of wearing it：沒有提到因舒適而命名。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following is true about the modern development of the flip-flop?",
     opts: ["Modern flip-flops originated from Indian toe knob sandals.", "Americans loved the Japanese flip-flop because of its bright colors.", "Rubber became the major material of the flip-flop before World War II.", "The sandals American soldiers brought home from Japan later became modern flip-flops."], ans: "D",
     exp: `【題意】關於夾腳拖的現代發展，哪個正確？
【理由】第三段說現代夾腳拖源自日本的 zōris，第四段說美軍把 zōris 帶回美國，之後經過重新設計。所以美軍帶回的涼鞋後來變成現代夾腳拖。
【其他選項】
・originated from Indian toe knob sandals：現代款源自日本，不是印度。
・loved … because of its bright colors：鮮豔顏色是傳到美國之後才改的。
・before World War II：橡膠取代稻草是 1945 年之後的事。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following is [b]NOT[/b] mentioned as a concern of wearing the flip-flop?",
     opts: ["Personal health.", "Poor quality.", "Social appropriateness.", "Marine pollution."], ans: "B",
     exp: `【題意】哪一項「沒有」被提到是穿夾腳拖的疑慮？
【理由】最後一段提到腳傷、場合是否合適、環境污染，沒有說它品質差。
【其他選項】
・Personal health：對應 many foot injuries（腳傷）。
・Social appropriateness：對應在海灘以外露腳是否合適。
・Marine pollution：對應塑膠廢棄物流入海洋。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "What is the passage mainly about?",
     opts: ["A special profession.", "Shipping and trading.", "Guidelines for safe docking.", "Protection of the marine environment."], ans: "A",
     exp: `【題意】這篇文章主要在講什麼？
【理由】全文介紹引水人做什麼、為什麼需要、要具備什麼能力，也就是一種特殊的職業。
【其他選項】
・Shipping and trading：只在開頭當引言。
・Guidelines for safe docking：沒有列出靠港的操作規則。
・Protection of the marine environment：只是引水人的責任之一。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following is part of the knowledge that a marine pilot must have?",
     opts: ["The value of the ships.", "The content of the cargo.", "The weather conditions.", "The diversity of marine life."], ans: "C",
     exp: `【題意】下列哪一項是引水人必須具備的知識？
【理由】第三段說潮汐和風會影響船進港，引水人必須掌握這類天氣、海象狀況。
【其他選項】
・The value of the ships：沒有說要知道船值多少錢。
・The content of the cargo：只說有些貨物外洩很危險，沒說引水人要懂貨物內容。
・The diversity of marine life：沒有提到海洋生物多樣性。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "What does “[b]a crucial time[/b]” in the last paragraph refer to?",
     opts: ["When the vessel hits a flat.", "When the channel is not deep enough.", "When there is a collision of two ships.", "When a ship is waiting to enter the port."], ans: "D",
     exp: `【題意】最後一段的 a crucial time（關鍵時刻）指什麼？
【理由】第一段說船長把船開到港口、等著進港時，由引水人接手。所以引水人上船的時刻就是船等待進港的時候。
【其他選項】
・hits a flat：引水人的工作是避免擱淺，不是擱淺後才來。
・not deep enough：文章沒有說航道變淺時才上船。
・collision of two ships：文中沒有提到船相撞。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "How does the author conclude the passage in the last paragraph?",
     opts: ["By adding new details.", "By predicting future development.", "By summarizing the main points.", "By giving advice to the general public."], ans: "C",
     exp: `【題意】作者在最後一段用什麼方式結束文章？
【理由】最後一段把前面的重點收起來：這是需要高度專業的工作，重在風險管理，要顧船、港口和環境的安全。這是總結要點。
【其他選項】
・adding new details：主要是整合前文，不是另外展開新的細節。
・predicting future development：沒有預測未來。
・giving advice to the general public：沒有給一般人建議。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "What is the passage mainly about?",
     opts: ["The flavor of olive oil.", "The trade of olive oil.", "The promotion of olive oil.", "The quality of olive oil."], ans: "D",
     exp: `【題意】這篇文章主要在講什麼？
【理由】三段分別談分級、包裝與保存的影響、檢驗方法的改進，都圍繞橄欖油的品質。
【其他選項】
・flavor：味道只是評鑑的一項。
・trade：貿易只在最後一句提到。
・promotion：文章不是在宣傳推銷橄欖油。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following statements is true about extra virgin olive oil?",
     opts: ["It is free from any bitter flavor.", "It is refined to remove its impurities.", "It requires mixing of more than one kind of oil.", "It has a lower acidity rate than virgin olive oil."], ans: "D",
     exp: `【題意】關於特級初榨橄欖油，哪個敘述正確？
【理由】文中說特級初榨酸度低於 1%，初榨低於 2%，所以特級初榨的酸度標準更低。
【其他選項】
・free from any bitter flavor：它反而要有宜人的苦味。
・refined to remove its impurities：經過精煉的是 pure olive oil。
・mixing of more than one kind of oil：經過調配的也是 pure olive oil。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "According to the passage, what is the best way to store olive oil?",
     opts: ["In a plastic container in a damp cellar.", "In a clear glass bottle near the kitchen stove.", "In an airtight glass bottle in a kitchen cupboard.", "In an airproof bottle next to a well-lighted window."], ans: "C",
     exp: `【題意】依照文章，保存橄欖油最好的方式是什麼？
【理由】要避光，也要避開濕氣和氧氣，塑膠容器不好。密封的玻璃瓶放在櫥櫃裡最符合。
【其他選項】
・plastic container in a damp cellar：塑膠容器加上潮濕環境都不好。
・near the kitchen stove：透明瓶會透光，爐子旁又熱。
・next to a well-lighted window：陽光會讓油很快變質。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "What is the IOC trying to do?",
     opts: ["Train more qualified olive oil tasters.", "Improve the ways of grading olive oil.", "Look for new techniques to boost production.", "Build better connections among industry members."], ans: "B",
     exp: `【題意】IOC 正想做什麼？
【理由】最後一段說 IOC 在徵詢檢驗方法的意見，要讓檢驗更透明、結果更準，並重新定義名稱來區分等級。這是改進橄欖油的分級方式。
【其他選項】
・Train more qualified olive oil tasters：沒有提到培訓品油師。
・boost production：要提升的是檢驗準確度，不是產量。
・connections among industry members：沒有提到加強成員之間的聯繫。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "Why are deer attracted to train tracks?",
     opts: ["They mate at night near railways.", "They need nutrition from train tracks.", "They like to snort at the passing train.", "They sharpen their horns rubbing against the rails."], ans: "B",
     exp: `【題意】鹿為什麼被鐵軌吸引？
【理由】第三段說鹿的飲食需要鐵，會舔鐵軌取得鐵屑，也就是從鐵軌獲得營養。
【其他選項】
・mate at night near railways：沒有提到交配。
・snort at the passing train：鼻音是警告同伴用的。
・sharpen their horns：牠們是舔鐵軌，不是磨角。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "What device has [b]NOT[/b] been used to solve the railway problem in Japan?",
     opts: ["Flashing lights.", "Barking speakers.", "Noisy train tracks.", "Lion face paintings."], ans: "C",
     exp: `【題意】哪一種裝置「沒有」被用來解決日本的鐵路問題？
【理由】閃光燈、獅子臉和狗叫喇叭都試過。文中沒有人故意讓鐵軌發出噪音。
【其他選項】
・Flashing lights：過去試過紅色閃光燈。
・Barking speakers：就是這次的新裝置。
・Lion face paintings：對應文中試過的 lion faces。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following is true about the deer issue discussed in the passage?",
     opts: ["RTRI’s new invention prompts deer to run away.", "People living near the tracks complain about deer snorts.", "45 percent of train delays in Japan was caused by deer collision.", "A combination of sound and visual devices attracts more deer to the tracks."], ans: "A",
     exp: `【題意】關於文中的鹿的問題，哪個敘述正確？
【理由】第四段說鹿聽到鹿鳴加狗吠就驚慌、快速逃走，所以新發明能讓鹿跑開。
【其他選項】
・People living near the tracks complain：沒有提到居民抱怨，只說有人住的地方不會播放。
・45 percent of train delays：45% 是看到鹿的次數減少的比例。
・attracts more deer：聲音是用來趕走鹿，不是吸引鹿。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "What does the author mean by “[b]the unforgiving nature of tons of onrushing rolling stock[/b]” in the third paragraph?",
     opts: ["The heavy weight of iron materials.", "The cruelty of a barking hound.", "The battle between deer and other animals.", "The danger of a fast-moving train."], ans: "D",
     exp: `【題意】the unforgiving nature of tons of onrushing rolling stock 是什麼意思？
【理由】rolling stock 是鐵路車輛，onrushing 是迎面衝來，unforgiving 是毫不留情。整句指重達好幾噸、高速衝來的火車很危險。
【其他選項】
・heavy weight of iron materials：重點是衝來的火車，不是鐵材的重量。
・cruelty of a barking hound：和狗無關。
・battle between deer and other animals：講的是讓鹿避開火車，不是動物打架。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
我們有時會違背自己的意願去做某些事情，就只為了要取悅朋友。`,
     sol: `Sometimes we do certain things against our own will just to please our friends.
可以換的寫法：that go against our own will；that violate our own will（以上兩個用來替換 against our own will）；only to please our friends
（大考中心這一年只公布關鍵詞和評分原則，整句由 Claude 依關鍵詞寫成。）`,
     exp: `【重點】
・我們有時會：Sometimes we… 或 We sometimes…。
・違背自己的意願：慣用說法是 against our will（大考中心也接受 willingness 這個字）；也可用動詞 go against 或 violate，接在 things 後面要寫成 that go against／that violate。
・去做某些事情：do certain things 或 do something。
・就只為了：just to 或 only to。
・取悅朋友：please our friends。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分；相同的拼字或文法錯誤只扣一次。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
其實，在面對同儕壓力的時候，我們應該學習堅持自己的原則。`,
     sol: `In fact, when facing peer pressure, we should learn to stick to our own principles.
可以換的寫法：Actually；when we face peer pressure；in the face of peer pressure
（大考中心這一年只公布關鍵詞和評分原則，整句由 Claude 依關鍵詞寫成。）`,
     exp: `【重點】
・其實：In fact 或 Actually，後面加逗號。
・面對同儕壓力的時候：when facing peer pressure 或 when we face peer pressure。
・應該學習：should learn to V。
・堅持：stick to。
・自己的原則：our own principles，principle 常用複數。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分；相同的拼字或文法錯誤只扣一次。`}
  ]
});
