// 學科能力測驗 英文 113 學年度，52 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-113", name: "113 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["B", "A", "B", "B", "D", "C", "D", "C", "A", "B", "B", "D", "D", "A", "C", "B", "C", "A", "D", "C", "E", "I", "J", "C", "G", "A", "H", "B", "F", "D", "D", "C", "A", "B", "B", "D", "B", "A", "D", "A", "B", "C", "D", "B", "C", "C", "／", "／", "CF", "／"],
  passages: {
    "11-15": {title: "神秘客", text: `Mystery shoppers are paid consumers who are hired to shop in stores and collect data. They are sent to a wide variety of service-based businesses, including stores, restaurants, and banks—potentially anywhere customers are served. Sometimes referred to as secret shoppers, mystery shoppers __11__ regular customers to purchase items, eat in restaurants, make inquiries, or return items. They grade and report on the quality of products, customer service, and environment of the stores __12__ they are assigned.
When evaluating a business, mystery shoppers have to follow certain standard procedures to avoid __13__. They are often given a checklist that provides directions on what to observe or look out for to ensure consistency. Sometimes these shoppers collect data about their “normal” observations, such as cleanliness of the store or timeliness of the service. They may also pretend to be __14__ customers, arguing with a salesperson without a good reason. With the data they collect, mystery shoppers can identify areas for __15__ and thereby help enhance the quality of products and services. In this way, these secret shoppers may help a business gain a competitive edge.`,
      tr: "神秘客是受雇到商店買東西、收集資料的消費者。他們會到商店、餐廳、銀行等服務業，假裝成一般客人購物、用餐、詢問或退貨，再替商品品質、服務和環境打分數。評估時要照標準程序，用檢查表記錄，避免個人偏見。有時記錄乾淨程度、服務快慢這些平常的事，有時假裝成難應付的客人，沒有理由地和店員爭吵。這些資料可以找出要改進的地方，提升商品和服務品質，讓店家更有競爭力。"},
    "16-20": {title: "真人鬧鐘「敲窗人」", text: `The modern worker rolls out of bed, groans, and turns off an alarm clock before reluctantly getting up for the day’s work. But how did people get to work on time before alarm clocks were widely used?
During the second Industrial Age, people toiled at unusual hours in mines or factories and often had to get up for work early in the morning. They __16__ alarm clocks because adjustable alarms had been invented by the mid-19[sup]th[/sup] century. But the new device was still relatively expensive and unreliable. British workers thus relied on a human alarm clock known as a “knocker-up.” __17__ sticks or pea shooters, the human alarms would tour the streets, tap on windows, or blast them with dried peas, trying to wake paying customers in time for work.
Whether they wielded rods or pea shooters, knockers-up became __18__ throughout the United Kingdom. Every morning, these people, often older in age, were seen in big streets and small alleys, waking up their customers professionally. They usually would not leave people’s houses until they were sure their customers were awake.
While the practice continued in some parts of the country until the 1970s, it __19__ as alarm clocks became more widespread and affordable. Today, beeping alarm clocks and smartphones that play morning music are surely simpler and more convenient. However, they cannot __20__ the personal attention coming from the distinctive tap of a pea shooter.`,
      tr: "鬧鐘普及以前，人們怎麼準時上班？第二次工業時代，工人要很早起床去礦坑和工廠。雖然 19 世紀中已經有可以調時間的鬧鐘，但又貴又不可靠。英國工人就請「敲窗人」叫他們起床：敲窗人拿著長棍或吹豆管，在街上走，敲窗戶或用乾豌豆打窗戶，確定客人醒了才離開。這個工作在有些地方持續到 1970 年代，但鬧鐘越來越便宜、普遍，敲窗人就漸漸變少。現在的鬧鐘和手機更方便，卻比不上敲窗人那種用心。"},
    "21-30": {title: "風的電話", text: `On a hilltop overlooking the 2011-tsunami hit Otsuchi Town in northeastern Japan, there is a white phone booth standing all alone in the wind. The lonely “wind phone” serves to connect family members to their __21__ loved ones who died in the tsunami that claimed 18,000 lives. People come to speak to those they have lost, to say the words they never got to say on that __22__ day.
The idea for the wind phone was first __23__ by a Japanese garden designer named Itaru Sasaki, who was grieving over the death of his cousin in 2010, before the tsunami. Feeling that he needed a private space to help him navigate through the __24__, Sasaki positioned a booth where he could “speak” to the dead relative. The booth he built __25__ only an old dial phone with a disconnected phone line. When he stepped into the booth, he could pick up the phone to call his cousin, telling him how he was, and how he missed him. Sasaki stated in an interview: “Because my thoughts couldn’t be __26__ through a regular phone line, I wanted them to be carried on the wind.” Hence, the wind phone allows Sasaki to create a one-way conversation with deep, soulful personal meaning, and renders the grieving process more __27__ for him.
Sasaki opened his wind phone to the public in 2011, after the devastating tsunami. News about the phone gradually spread, and the booth has become a __28__ between the living and the dead. Phones resembling the wind phone have since been built around the world. Some were even set up to allow people to call their loved ones lost in the COVID-19 pandemic.
Grieving is a natural __29__ for coping with loss of a loved one, and people grieve in various ways. For those who speak into the wind phone, __30__ is always there: They believe that their messages will—through some unknown way—reach the deceased.`,
      bank: ["passed on", "bridge", "sorrow", "hope", "departed", "mechanism", "housed", "manageable", "fateful", "brought forth"],
      tr: "在日本東北受 2011 年海嘯重創的大槌町，山丘上有一座白色電話亭。「風的電話」讓人和在海嘯中過世的家人說話，說出來不及說的話。它是庭園設計師佐佐木格想到的，2010 年他的表親過世，他需要一個自己的空間來度過悲傷，就放了一座電話亭，裡面只有一支沒有接線的轉盤電話。他說，心裡的話沒辦法用一般的電話線傳出去，就讓風帶走。2011 年海嘯後他開放給大家使用，電話亭成了活著的人和過世的人之間的橋梁，世界各地也蓋了類似的電話。悲傷是面對失去的自然方式，對使用風的電話的人來說，希望一直都在。"},
    "31-34": {title: "受傷了還能運動嗎？", text: `While Dr. Weinstein, a surgeon at Dartmouth College, was trying to lift a heavy box, he twisted his back. The pain was agonizing. The surgeon could not sit, and when he lay down he could barely get up. So he decided to go out for a run. He took an aspirin, iced the injured area, and off he went. When he returned, he felt “pretty good.”
__31__ When people have sprained a muscle or tendon, they are usually advised not to go right back to exercising until the pain goes away. But Dr. Weinstein says that approach is outdated and counterproductive. In fact, when active people consult him, he usually tells them to just keep exercising.
Dr. Weinstein is not alone in his treatment of sports injury, but the specific advice can differ from specialist to specialist. __32__ They nevertheless caution that a cutback may be necessary, such as running shorter distances or going more slowly. Others say the patients may need to engage in sports outside of their usual, main sport (that is, to cross-train), at least some of the time. Still others say the safest thing to do is cross-train all the time until the pain is gone. __33__ Their consensus, however, is that unless the injury involves something as serious as a broken bone or a ripped muscle, moderate exercise can actually speed healing.
__34__ Thus, more and more patients are now advised to keep moving despite the pain. The rule of thumb, however, is to see a doctor first and get an accurate diagnosis. If a serious injury is ruled out and the pain is not getting worse after exercising, then the exercise “makes a lot of sense.”`,
      bank: ["For example, an injured runner might end up cycling and swimming instead of running.", "Over time, researchers have come to realize the importance of exercising when injured.", "Many suggest that most patients can continue with the sport they love.", "This seems to run counter to the common practice."],
      tr: "外科醫生 Weinstein 搬重物扭傷了背，卻決定出去跑步，回來覺得「還不錯」。這和一般的做法相反：大家通常建議受傷後不要運動，等不痛了再開始。但他認為這種做法過時又沒有幫助。其他專家也支持運動，只是建議不同：很多人說可以繼續原本喜歡的運動，但可能要減少距離或放慢；有人說要搭配別的運動；也有人說不痛之前都做別的運動。大家的共識是，只要不是骨折或肌肉撕裂，適度運動可以加快復原。研究人員慢慢了解到受傷時運動的重要，不過要先看醫生，確定沒有嚴重受傷。"},
    "35-38": {title: "魔鬼氈的發明", text: `One fine morning in 1941, Swiss engineer George de Mestral went for a walk in the woods with his dog. Upon their return home, he found a lot of burrs (from plants) stuck to the dog’s fur and his pants. He immediately rushed to his microscope and examined the burrs attached on his pants—feeling [b]a lightbulb moment[/b] coming on.
Upon closer examination, de Mestral observed that the burrs, which appeared straight to the naked eye, actually contained many small hooks that clung firmly to the loops in the fabric of his pants. He determined that if he could recreate the same thing, making hooks-and-loops that bind to each other firmly, he could produce a strong fastener with many uses.
De Mestral’s first challenge was finding a fabric for a strong bonding system. He first tried cotton, but it proved too soft and could not withstand repeated openings and closures. After years of research and testing, he learned that synthetics worked best and eventually settled on heat-treated nylon, a strong and durable substance. By 1955, he had completed an improved version of the product, with each square inch of material containing 300 hooks, which made it stay fastened and yet easy enough to pull apart when needed. Named “Velcro,” from the French words [i]velours[/i] (velvet) and [i]crochet[/i] (hook), the new product received a patent from the Swiss government in 1955. De Mestral thus began mass-producing Velcro, opening plants in Europe and eventually into Canada and the United States.
Initially Velcro did not fare well. As most fashion critics considered it ugly and cheap-looking, the use of Velcro was limited to athletic equipment. In the early 1960s, the product received a huge boost in popularity when NASA began using it in a lot of equipment that went into space along with astronauts. Today, de Mestral’s design is found almost everywhere: clothing and footwear, toys, airline seat cushions, blood pressure cuffs and surgeons’ gowns. Most impressively, the magical fastener was used in the first human artificial heart transplantation to hold together parts of the device.`,
      tr: "1941 年，瑞士工程師 de Mestral 帶狗去樹林散步，回家發現狗毛和褲子上黏滿帶刺的果實。他用顯微鏡看，發現上面有很多小鉤子，緊緊勾住布料的線圈。他想，如果能做出鉤子和線圈互相黏住的東西，就會是很好用的扣件。他先試棉布，但太軟、不耐用；多年研究後選了加熱處理的尼龍。1955 年改良版完成，取名 Velcro，並在瑞士拿到專利。一開始賣得不好，因為評論家覺得又醜又廉價，只用在運動器材。1960 年代初，美國太空總署用在太空裝備後大受歡迎。現在衣服、鞋子、玩具、飛機座椅、血壓計都有，連第一次人工心臟移植也用到。"},
    "39-42": {title: "把黃石公園畫給大家看的畫家", text: `Thomas Moran, a famous painter in the 19[sup]th[/sup] century, played an important role in the establishment of American national parks. His vivid paintings brought the splendor of the extraordinary landscapes before the eyes of American people, thus setting the stage for the regions to be widely recognized and officially established as national parks.
Moran came to the United States at age 7 with his family and settled in Philadelphia. They came from northwest England, [b]the blackened heart[/b] of the Industrial Revolution: Its main street was “a dark, unattractive hole” and the river running through it was a string of dirty water. That was all the nature that Moran knew. Moran began painting by age 15, inspired by the landscape paintings of the British master J.M.W. Turner. There was plenty of landscape for him to paint in America, much different from his hometown. Showing great talent in painting, Moran was soon hired as an illustrator at [i]Scribner’s Monthly[/i], and later appointed chief illustrator by age 34. In 1871, he was appointed to illustrate The Wonders of Yellowstone, a story by Nathaniel P. Langford, who had participated in an expedition to Yellowstone. Captivated by the utterly fantastic sights Langford described, Moran became eager to see this odd territory for himself.
In 1871 Moran joined the first US government survey of the Yellowstone region with photographer William Henry Jackson. For two weeks he filled his sketchbook with the landscape’s most stunning sights. Moran’s watercolors—the first color renderings of the area—as well as Jackson’s photos and the survey results were presented to the Congress. His powerful images of Yellowstone fired the imagination of Congress members. In March 1872, lawmakers officially made Yellowstone a national park, the world’s first.
Before Moran arrived, Yellowstone in the popular imagination was a harsh, wild place with hot water and steam coming out of hellish holes in the ground. Since the painter’s work appeared, Yellowstone National Park has come to be known as a picturesque wonderland. By the time Moran died, he had painted a dozen other areas that would become national parks or monuments.`,
      tr: "19 世紀畫家 Thomas Moran 對美國國家公園的設立很重要。他七歲從英格蘭西北部移民到費城，家鄉是工業革命的重汙染區，街道又黑又髒，河水也很髒。他 15 歲時已經開始畫畫，後來在《Scribner’s Monthly》當插畫家，34 歲時已是首席。1871 年，他替一篇黃石公園的文章畫插圖，被裡面描述的奇景吸引，很想親自去看。同年他和攝影師 Jackson 參加政府第一次的黃石勘查，兩週畫滿整本素描簿。他的水彩畫是這個地區第一批彩色的圖像，和照片、勘查結果一起送到國會，感動了議員。1872 年 3 月，黃石成為世界第一座國家公園。以前大家以為那裡荒涼可怕，後來才知道它很美。"},
    "43-46": {title: "冰島的「100% 魚」計畫", text: `In 2020, Petur Oddsson, a power station worker in Iceland, was struck by a 60,000-volt current. The electrical shock burned almost half of his body and melted layers of his skin off. Such deep and extensive burns can be fatal. But Oddsson’s life was saved by a creative invention: transplanting codfish skins onto human bodies.
A triumph for medical technology, Oddsson’s fish skin transplantation was actually part of the astonishing achievement of “100% Fish,” an ambitious task in promoting environmental efficiency. The Icelandic project, from which [b]this pioneering procedure[/b] emerged, strives for making a fundamental change in the marine industry. It aims to encourage full utilization of each fish caught, and to strengthen innovation in seafood products.
Reducing waste of fish catch has become a serious issue today, when many countries are faced with food crises. According to a 2003 study, about 60% of a codfish caught in Iceland was lost or wasted during the production process for human consumption. Under the guidance of 100% Fish, however, Icelanders are now using almost 95% of a cod. Cod skin, for example, is made into calcium supplement and energy drinks, and even as material for skin transplantation as in Oddsson’s case. Dried fish heads and spines are exported to West Africa, where they are used as the base of a protein-rich soup. Other groundbreaking products, including Omega-3 capsules, cold virus pretreatment sprays, and dog snacks are made from what was once cod catch detritus.
The Icelandic success is accomplished largely through cooperative efforts across various industries. 100% Fish takes the initiative to show seafood companies the importance of collaboration, and facilitate valuable connections between fishing companies and other participants of the project, including academia, start-ups, and research and development teams. By sharing knowledge and information, the different sectors are able to come up with improved processing and handling, through which creation of various innovative products was made possible. The project not only helps Icelanders to get 30% more value from each cod than most developed countries, but also provides an effective model to promote resource efficiency worldwide.`,
      tr: "2020 年，冰島的電廠工人 Oddsson 被 6 萬伏特的電擊中，身體將近一半燒傷，靠著移植鱈魚皮保住性命。這是「100% 魚」計畫的成果。這個計畫希望改變海洋產業，把每條捕到的魚完全利用。2003 年的研究說，冰島的鱈魚在加工時大約 60% 被浪費；現在用到將近 95%，魚皮做成鈣補充品、能量飲料和移植材料，魚頭和魚骨曬乾出口到西非煮湯，還有 Omega-3 膠囊、感冒噴劑、狗零食。成功的關鍵是各行業合作：漁業公司、學術界、新創公司和研發團隊互相分享知識。冰島人從每條鱈魚得到的價值，比大部分已開發國家多 30%，也成了全世界的榜樣。"},
    "47-50": {title: "寒鴉和龜蟻怎麼應付變化", text: `Many animals are known to live and move in groups to secure food and avoid predators. Over the years, people have been curious about the way they deal with [b]disturbances[/b] arising from the environment, and the operations underlying their responses as a group. Studies on jackdaws and turtle ants may provide some insights into the issue.
【Jackdaws】Jackdaws are birds in the crow family often found in the English countryside. They are highly social birds and often travel in large flocks. Normally, the birds enjoy a smooth flight together as a group when “commuting” between two locations, such as from their nesting site to their feeding ground. However, if a predator (such as a fox) is present, the pattern of their flight will change immediately. Instead of paying attention to all the other members and following the group pattern, they now focus only on the birds within a fixed distance from them, based on information coming from other members. By doing so, the flock members are able to keep a safe distance between themselves, and thus avoid crashing into each other while they flee from the predator.
【Turtle ants】Turtle ants often live in the cavities of dead branches in American forests. They have evolved search strategies to link their food source to their nests. They travel entirely along tree branches and vines, laying down trails of pheromone (a chemical substance) behind them so that other ants can follow. The trails connect the ants’ colonies and sources of food, forming a sort of communication network. However, since these trails can easily be broken by wind or rain, the ants have to find new paths to get around the broken points and reestablish the network. Often they have to work together to explore alternative routes many times before they finally settle on the most efficient one. By working collectively, the ants are able to improve the efficiency of their network and adapt to their ever-changing environment.`,
      tr: "很多動物成群行動，來找食物、躲避天敵。寒鴉是鴉科的鳥，常成群飛行；平常照著群體的方式飛，如果出現天敵（例如狐狸），就只注意固定距離內的同伴，互相保持安全距離，逃走時不會相撞。龜蟻住在枯枝的洞裡，在樹枝和藤蔓上留下費洛蒙的路線，讓其他螞蟻跟著走，形成溝通網路；風雨常把路線弄斷，牠們就一起找新路線，選出最有效率的一條，適應一直改變的環境。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "People who desire a ______ figure should exercise regularly and maintain healthy eating habits.",
     opts: ["spicy", "slender", "slight", "slippery"], ans: "B",
     exp: `【題意】想要苗條身材的人，應該規律運動，並維持健康的飲食習慣。
【理由】slender 是「苗條的」，a slender figure 是「苗條的身材」，運動和健康飲食可以做到。
【其他選項】spicy 辣的；slight 輕微的、瘦小的（說程度小或人瘦弱，不是大家想要的好身材）；slippery 滑的。
【單字】desire：渴望。figure：身材。maintain：維持。`},
    // 2
    {sec: "詞彙題", q: "Watching the sun ______ from a sea of clouds is a must-do activity for all visitors to Ali Mountain.",
     opts: ["emerging", "flashing", "rushing", "floating"], ans: "A",
     exp: `【題意】看太陽從雲海中升起，是所有到阿里山的遊客一定要做的事。
【理由】emerge from 是「從……出現」，太陽從雲海裡慢慢露出來。
【其他選項】flashing 閃光；rushing 衝；floating 漂浮。日出是慢慢出現，不是閃、衝或漂。
【文法】watch ＋ 受詞 ＋ V-ing：看著……正在做某事。
【單字】must-do：一定要做的。`},
    // 3
    {sec: "詞彙題", q: "Do you know what time the next bus is ______? I’ve been waiting here for more than 30 minutes.",
     opts: ["apt", "due", "bound", "docked"], ans: "B",
     exp: `【題意】你知道下一班公車幾點會到嗎？我在這裡等三十幾分鐘了。
【理由】due 用在交通工具，是「預定到達的」。
【其他選項】apt 傾向於……的；bound 前往……的（要說 bound for ＋ 地點）；docked（船）停靠的。
【單字】be due：預定到達、到期。`},
    // 4
    {sec: "詞彙題", q: "The roasting heat and high ______ made me feel hot and sticky, no matter what I did to cool off.",
     opts: ["density", "humidity", "circulation", "atmosphere"], ans: "B",
     exp: `【題意】酷熱和很高的溼度讓我又熱又黏，不管怎麼做都涼不下來。
【理由】humidity 是「溼度」，溼度高才會覺得 sticky（黏黏的）。
【其他選項】density 密度；circulation 循環、流通；atmosphere 大氣、氣氛。
【單字】roasting：極熱的。cool off：涼下來。`},
    // 5
    {sec: "詞彙題", q: "Artwork created by truly great artists such as Picasso and Monet will no doubt ______ the test of time.",
     opts: ["stay", "take", "serve", "stand"], ans: "D",
     exp: `【題意】像畢卡索、莫內這種真正偉大的藝術家，作品一定經得起時間考驗。
【理由】stand the test of time 是固定用法，意思是「經得起時間的考驗」。
【其他選項】stay 停留；take 拿（take a test 是「參加考試」）；serve 服務。都沒有「經得起」的意思。
【單字】artwork：藝術作品。no doubt：無疑地。`},
    // 6
    {sec: "詞彙題", q: "In some countries, military service is ______ for men only; women do not have to serve in the military.",
     opts: ["forceful", "realistic", "compulsory", "distinctive"], ans: "C",
     exp: `【題意】有些國家只有男性必須服兵役，女性不用當兵。
【理由】compulsory 是「義務的、強制的」，後面說女性 do not have to（不必）當兵，是線索。
【其他選項】forceful 有力的（說話或個性強勢，不是法律規定的）；realistic 實際的；distinctive 獨特的。
【單字】military service：兵役。`},
    // 7
    {sec: "詞彙題", q: "The team complained that its leader always took the ______ for all the hard work done by the team members.",
     opts: ["advantage", "revenge", "remedy", "credit"], ans: "D",
     exp: `【題意】隊員抱怨，隊長總是把大家努力的功勞都算成自己的。
【理由】take the credit for 是「把……的功勞歸給自己」。
【其他選項】advantage 優勢（take advantage of 是「利用」）；revenge 報復（take revenge on）；remedy 補救方法。
【單字】complain：抱怨。`},
    // 8
    {sec: "詞彙題", q: "Located at the center of the city, the business hotel ______ not only good service but also convenient public transport.",
     opts: ["proposes", "contains", "promises", "confirms"], ans: "C",
     exp: `【題意】這家商務飯店在市中心，不只保證有好的服務，交通也方便。
【理由】promise 除了「答應」，也有「保證會有、有希望帶來」的意思，用來介紹飯店的優點。
【其他選項】proposes 提議；contains 裝著、含有（服務不是裝在飯店裡的東西）；confirms 確認。
【單字】located at：位在。convenient：方便的。`},
    // 9
    {sec: "詞彙題", q: "As blood supplies have fallen to a critically low level, many hospitals are making an ______ for the public to donate blood.",
     opts: ["appeal", "approach", "operation", "observation"], ans: "A",
     exp: `【題意】血庫的存量低到危險，很多醫院呼籲民眾捐血。
【理由】make an appeal for 是「呼籲、請求」，請大家來捐血。
【其他選項】approach 方法、接近；operation 手術、運作；observation 觀察。放在「呼籲民眾捐血」這裡意思都不通。
【單字】supply：存量、供應。critically：危急地。donate：捐。`},
    // 10
    {sec: "詞彙題", q: "David felt disappointed when he found out that he could not choose his study partners, but would be ______ placed in a study group.",
     opts: ["eligibly", "randomly", "apparently", "consequently"], ans: "B",
     exp: `【題意】David 發現不能自己選讀書夥伴，而是會被隨機分到一組，覺得很失望。
【理由】randomly 是「隨機地」，和前面的 could not choose（不能選）相合。
【其他選項】eligibly 有資格地；apparently 顯然地；consequently 因此。
【單字】disappointed：失望的。place：安排、放置。`},
    // 11
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["call for", "pose as", "attend to", "engage in"], ans: "B",
     exp: `【題意】神秘客有時也叫秘密顧客，他們假裝成一般客人來買東西、吃飯、詢問或退貨。
【理由】pose as 是「假裝成」。他們其實是受雇的，不是真的客人。
【其他選項】call for 要求、呼籲；attend to 照顧、處理；engage in 從事。
【單字】make inquiries：詢問。return：退貨。`},
    // 12
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["in that", "with which", "for that", "to which"], ans: "D",
     exp: `【題意】他們替被分派去的商店的商品、服務和環境打分數。
【理由】後面是 they are assigned（他們被分派），要說 be assigned to a store，所以把 to 移到前面，變成 to which，which 代替 the stores。
【其他選項】with which 介系詞不對；in that 是「因為」；that 當關係代名詞時，前面不能直接放介系詞，所以 for that 不行。
【文法】介系詞 ＋ which：the stores to which they are assigned ＝ the stores (which) they are assigned to。`},
    // 13
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["keen competitions", "financial hardship", "racial conflicts", "personal bias"], ans: "D",
     exp: `【題意】評估店家時，神秘客要照標準程序，避免個人偏見。
【理由】personal bias 是「個人偏見」。大家照同一套程序和檢查表，結果才會一致（ensure consistency）。
【其他選項】keen competitions 激烈的競爭；financial hardship 經濟困難；racial conflicts 種族衝突。都和照程序評估無關。
【單字】bias：偏見。procedure：程序。consistency：一致。`},
    // 14
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["difficult", "potential", "constant", "anonymous"], ans: "A",
     exp: `【題意】他們也可能假裝成難應付的客人，沒有好理由就和店員爭吵。
【理由】difficult 形容人是「難應付的、難相處的」，後面 arguing（爭吵）就是線索。
【其他選項】potential 潛在的；constant 經常的；anonymous 匿名的。都和爭吵無關。
【單字】pretend：假裝。salesperson：店員。`},
    // 15
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["distribution", "expectation", "improvement", "management"], ans: "C",
     exp: `【題意】有了這些資料，神秘客可以找出要改進的地方，幫忙提升商品和服務品質。
【理由】areas for improvement 是「需要改進的地方」，後面 enhance the quality（提升品質）是線索。
【其他選項】distribution 分配；expectation 期待；management 管理。
【單字】identify：找出。enhance：提升。competitive edge：競爭優勢。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["must be using", "could have used", "had hardly used", "were mostly using"], ans: "B",
     exp: `【題意】他們其實可以用鬧鐘，因為 19 世紀中就已經發明了可以調時間的鬧鐘。
【理由】could have ＋ 過去分詞是「過去本來可以做，但實際上沒做」。後面說鬧鐘又貴又不可靠，所以他們沒有用。
【其他選項】must be using 現在一定正在用（時間不對）；had hardly used 幾乎沒用過（和後面的 because 接不起來）；were mostly using 大多在用（和後面說太貴相反）。
【單字】toil：辛苦工作。adjustable：可以調整的。unreliable：不可靠的。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["Aimed at", "Trained for", "Equipped with", "Exhausted by"], ans: "C",
     exp: `【題意】這些真人鬧鐘帶著長棍或吹豆管，走在街上敲窗戶。
【理由】equipped with 是「配有、帶著」，後面是工具。
【其他選項】Aimed at 目標是；Trained for 受過……訓練；Exhausted by 因……而累壞。
【文法】Equipped with… 是分詞構句，主詞和後面的 the human alarms 相同。
【單字】pea shooter：吹豆管。blast：射擊。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["familiar presences", "distant memories", "vague images", "public eyesores"], ans: "A",
     exp: `【題意】不管用長棍還是吹豆管，敲窗人在英國各地都成了大家熟悉的人物。
【理由】後面說每天早上在大街小巷都看得到他們，所以是 familiar presences（熟悉的身影）。
【其他選項】distant memories 遙遠的記憶；vague images 模糊的影像；public eyesores 大家覺得難看的東西（文章沒有批評他們）。
【單字】wield：揮舞、拿著。alley：小巷。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["remained", "dismissed", "revised", "declined"], ans: "D",
     exp: `【題意】雖然有些地方到 1970 年代還有這種做法，但鬧鐘變得普遍又便宜後，它就漸漸減少了。
【理由】decline 是「減少、衰退」。鬧鐘變便宜，就不需要敲窗人。
【其他選項】remained 維持不變（意思相反）；dismissed 解雇、不理會（要接受詞）；revised 修改。
【單字】widespread：普遍的。affordable：買得起的。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["forget", "change", "match", "regret"], ans: "C",
     exp: `【題意】但是它們比不上吹豆管獨特敲窗聲所帶來的那份用心。
【理由】match 在這裡是動詞，意思是「比得上」。前面說現代鬧鐘更方便，However 之後說它的缺點。
【其他選項】forget 忘記；change 改變；regret 後悔。鬧鐘不會忘記或後悔。
【單字】personal attention：個人的關心。distinctive：獨特的。`},
    // 21
    {sec: "文意選填", g: "21-30", q: "空格 21",
     ans: "E",
     exp: `【題意】這座「風的電話」讓家人和在海嘯中過世的親人連結。
【理由】loved ones 前面要放形容詞，departed 是「過世的」，後面說 who died in the tsunami 是線索。
【文法】departed 原本是 depart（離開），是「過世」的委婉說法。
【單字】loved ones：親人。claim lives：奪走生命。`},
    // 22
    {sec: "文意選填", g: "21-30", q: "空格 22",
     ans: "I",
     exp: `【題意】人們來對失去的親人說話，說出在那個決定命運的日子來不及說的話。
【理由】day 前面放形容詞，fateful 是「決定命運的、帶來不幸的」，指發生海嘯的那天。
【單字】fateful：影響重大（常是不好的）。`},
    // 23
    {sec: "文意選填", g: "21-30", q: "空格 23",
     ans: "J",
     exp: `【題意】風的電話這個想法，最早是由日本庭園設計師佐佐木格提出的。
【理由】was 後面放過去分詞，表示被動。bring forth 是「提出、產生」，idea（想法）可以被提出。
【其他選項】passed on 是「傳達、傳遞」，也是過去分詞，但第一次想到應該用「提出」。
【單字】grieve over：為……悲傷。`},
    // 24
    {sec: "文意選填", g: "21-30", q: "空格 24",
     ans: "C",
     exp: `【題意】他覺得需要一個自己的空間，幫他度過悲傷。
【理由】the 後面放名詞。他的表親過世，所以要度過的是 sorrow（悲傷）。
【單字】navigate through：度過（困難）。private：私人的。`},
    // 25
    {sec: "文意選填", g: "21-30", q: "空格 25",
     ans: "G",
     exp: `【題意】他蓋的電話亭裡，只有一支電話線沒接的老式轉盤電話。
【理由】主詞是 The booth，缺動詞。house 當動詞是「裡面放著、容納」。
【文法】house 名詞是「房子」，動詞是「容納」，發音的 s 變成 /z/。
【單字】dial phone：轉盤電話。disconnected：沒有接通的。`},
    // 26
    {sec: "文意選填", g: "21-30", q: "空格 26",
     ans: "A",
     exp: `【題意】因為我的想法沒辦法用一般的電話線傳達，我希望由風帶走。
【理由】couldn’t be 後面放過去分詞，pass on 是「傳達、傳遞」，和後面的 carried on the wind（被風帶走）意思相近。
【其他選項】brought forth 是「提出、產生」，不是把話傳過去。
【單字】regular：一般的。`},
    // 27
    {sec: "文意選填", g: "21-30", q: "空格 27",
     ans: "H",
     exp: `【題意】風的電話讓他能單方面地說話，也讓悲傷的過程比較好承受。
【理由】render ＋ 受詞 ＋ 形容詞是「使……變得……」，前面有 more，所以放形容詞 manageable（可以應付的）。
【單字】render：使成為。one-way：單向的。`},
    // 28
    {sec: "文意選填", g: "21-30", q: "空格 28",
     ans: "B",
     exp: `【題意】電話亭已經成了活著的人和過世的人之間的橋梁。
【理由】a 後面放單數名詞，後面有 between A and B（在兩者之間），所以是 bridge（橋梁）。
【單字】devastating：毀滅性的。the living：活著的人。the dead：死去的人。`},
    // 29
    {sec: "文意選填", g: "21-30", q: "空格 29",
     ans: "F",
     exp: `【題意】悲傷是面對失去親人的一種自然機制，每個人悲傷的方式不同。
【理由】natural 後面放名詞，mechanism 是「機制、方式」，後面 for coping with 是「用來應付……的」。
【單字】cope with：應付。loss：失去。`},
    // 30
    {sec: "文意選填", g: "21-30", q: "空格 30",
     ans: "D",
     exp: `【題意】對使用風的電話的人來說，希望一直都在：他們相信自己的話會用某種方式傳到過世的人那裡。
【理由】空格是主詞，後面說他們相信話會傳到，所以是 hope（希望）。
【其他選項】sorrow 悲傷也是名詞，但後面說的是相信、盼望，不是難過。
【單字】the deceased：過世的人。`},
    // 31
    {sec: "篇章結構", g: "31-34", q: "空格 31",
     ans: "D",
     exp: `【題意】＿＿ 人們拉傷肌肉或肌腱時，通常會被建議不要馬上回去運動，等到不痛再說。
【理由】前一段說醫生受傷後還去跑步，後面說一般建議不要馬上運動，兩個相反，所以是 This seems to run counter to the common practice.（這似乎和一般做法相反）。
【單字】run counter to：和……相反。sprain：扭傷。tendon：肌腱。`},
    // 32
    {sec: "篇章結構", g: "31-34", q: "空格 32",
     ans: "C",
     exp: `【題意】醫生們的建議不太一樣。＿＿ 不過他們提醒，可能要減少運動量，例如跑短一點、跑慢一點。
【理由】後面的 They（他們）要有對象，Many（很多專家）就是；他們先說可以繼續運動，nevertheless（不過）再提醒要減量。所以是 Many suggest that most patients can continue with the sport they love.（很多人建議大部分病人可以繼續做喜歡的運動。）
【文法】Many… Others… Still others…：很多人……，其他人……，還有些人……。
【單字】caution：提醒、警告。cutback：減少。`},
    // 33
    {sec: "篇章結構", g: "31-34", q: "空格 33",
     ans: "A",
     exp: `【題意】還有些人說，最安全的是一直做別的運動，直到不痛。＿＿ 他們的共識是……。
【理由】cross-train 是「做別的運動來訓練」，例子要接在它後面：For example, an injured runner might end up cycling and swimming instead of running.（例如受傷的跑者可能改成騎車和游泳，不跑步。）
【單字】end up V-ing：最後變成……。consensus：共識。ripped：撕裂的。`},
    // 34
    {sec: "篇章結構", g: "31-34", q: "空格 34",
     ans: "B",
     exp: `【題意】＿＿ 因此，現在越來越多病人被建議，即使會痛也要繼續動。
【理由】後面用 Thus（因此）說結果，前面就要說原因：Over time, researchers have come to realize the importance of exercising when injured.（研究人員慢慢了解受傷時運動的重要。）
【單字】come to realize：漸漸了解。rule of thumb：一般原則。diagnosis：診斷。rule out：排除。`},
    // 35
    {sec: "閱讀測驗", g: "35-38", q: `Which of the following pictures shows de Mestral’s invention?
[img:gsat-113e-35.jpg 888x660]`,
     opts: ["圖 (A)", "圖 (B)", "圖 (C)", "圖 (D)"], ans: "B", keep: true,
     exp: `【題意】哪一張圖是 de Mestral 的發明？
【理由】文章說他模仿鉤子勾住線圈，做出 hooks-and-loops（鉤子和線圈）黏在一起的扣件，就是魔鬼氈。圖中手拉開兩片布，放大圖一片是細鉤、一片是毛圈，就是它。
【其他選項】
・兩顆金屬圓扣的圖：是壓下去扣住的暗扣。
・有彈簧繩和鉤環的圖：是鑰匙圈用的扣環。
・白布上有金屬鉤和環的圖：是衣服的鉤扣，不是黏在一起的布料。
【單字】burr：帶刺的果實。fastener：扣件。`},
    // 36
    {sec: "閱讀測驗", g: "35-38", q: "What does the author mean by “[b]a lightbulb moment[/b]” in the first paragraph?",
     opts: ["A blessing in disguise.", "A happy ending.", "An unpredictable future.", "A sudden inspiration."], ans: "D",
     exp: `【題意】第一段的 a lightbulb moment 是什麼意思？
【理由】他看到果實黏在褲子上，馬上拿到顯微鏡下觀察，接著想出發明，就是 A sudden inspiration（突然的靈感）。像漫畫裡頭上亮起燈泡。
【其他選項】A blessing in disguise 因禍得福；A happy ending 圓滿的結局；An unpredictable future 無法預測的未來。
【單字】inspiration：靈感。`},
    // 37
    {sec: "閱讀測驗", g: "35-38", q: "Which of the following statements about Velcro is true?",
     opts: ["It has been a market favorite since its first appearance.", "Cotton was not durable enough to be used as its materials.", "It was given a French name because it was first produced in France.", "The design was intended to look as shiny and smooth as velvet."], ans: "B",
     exp: `【題意】關於 Velcro，哪一句是對的？
【理由】Cotton was not durable enough to be used as its materials.（棉布不夠耐用，不能當材料。）文章說棉布太軟，經不起一直打開和關上。
【其他選項】
・一出現就受市場歡迎：文章說 Initially Velcro did not fare well（一開始賣得不好）。
・取法文名字是因為最早在法國生產：名字來自兩個法文字，專利和工廠先在瑞士和歐洲，沒說在法國。
・設計成像絲絨一樣亮又滑：velours（絲絨）只是名字來源，評論家還覺得它醜。
【單字】durable：耐用的。withstand：承受。fare：進展。`},
    // 38
    {sec: "閱讀測驗", g: "35-38", q: "Which of the following fields is [b]NOT[/b] mentioned for Velcro uses in the passage?",
     opts: ["Civil engineering.", "Aerospace industry.", "Medical technology.", "Sports and recreation."], ans: "A",
     exp: `【題意】文章「沒有」提到 Velcro 用在哪個領域？
【理由】Civil engineering（土木工程，蓋橋、蓋路）文章完全沒有提到。
【其他選項】
・Aerospace industry（航太工業）：NASA 用在太空裝備上。
・Medical technology（醫療科技）：血壓計、手術衣、人工心臟移植。
・Sports and recreation（運動休閒）：一開始用在運動器材。
【單字】cuff：（血壓計的）臂帶。surgeon：外科醫生。`},
    // 39
    {sec: "閱讀測驗", g: "39-42", q: "What can we learn from the passage?",
     opts: ["How national parks around the world were established.", "How Yellowstone’s natural features were formed.", "Why Moran’s family moved to the United States.", "Why Moran started painting Yellowstone."], ans: "D",
     exp: `【題意】從文章可以知道什麼？
【理由】Why Moran started painting Yellowstone.（Moran 為什麼開始畫黃石。）他替 Langford 的文章畫插圖時，被奇景吸引，就想親自去看。
【其他選項】
・世界各地的國家公園怎麼設立：文章只談美國的，特別是黃石。
・黃石的自然景觀怎麼形成：文章沒有解釋。
・Moran 一家為什麼搬到美國：只說七歲時搬來，沒說原因。
【單字】captivated by：被……迷住。territory：地區。`},
    // 40
    {sec: "閱讀測驗", g: "39-42", q: "Why does the author use “[b]the blackened heart[/b]” in paragraph 2 to describe Moran’s hometown?",
     opts: ["The place was severely polluted.", "The town was filled with darkened holes.", "There were many evil-hearted industry owners.", "The laborers mostly wore dark and dirty uniforms."], ans: "A",
     exp: `【題意】作者為什麼用 the blackened heart（變黑的心臟）形容 Moran 的家鄉？
【理由】後面說主要街道「又黑又難看」，河流是「一條髒水」，表示這個地方汙染很嚴重：The place was severely polluted.
【其他選項】
・鎮上都是變黑的洞：hole 在這裡是「難看的地方」，不是真的洞。
・有很多壞心腸的工廠老闆：heart 在這裡是「中心」，不是心腸。
・工人大多穿又黑又髒的制服：文章沒有提到。
【單字】Industrial Revolution：工業革命。unattractive：不好看的。`},
    // 41
    {sec: "閱讀測驗", g: "39-42", q: "Which of the following statements is true about the Yellowstone National Park?",
     opts: ["Its establishment was proposed by Langford.", "Americans knew little about its beauty before the 1870s.", "The government project was started due to its rich natural resources.", "It was the only national park established because of Moran’s works."], ans: "B",
     exp: `【題意】關於黃石國家公園，哪一句是對的？
【理由】Americans knew little about its beauty before the 1870s.（1870 年代以前，美國人不太知道它的美。）文章說 Moran 去以前，大家以為那裡是荒涼、可怕的地方；1871 年他的畫出現後才變成美麗的仙境。
【其他選項】
・由 Langford 提議設立：他只是寫了探險的故事，設立是國會決定的。
・因為天然資源豐富才開始：文章沒有這樣說。
・唯一因為 Moran 的作品設立的國家公園：文章最後說他畫過的十幾個地方後來也成為國家公園或紀念區。
【單字】harsh：嚴酷的。picturesque：風景如畫的。`},
    // 42
    {sec: "閱讀測驗", g: "39-42", q: "What can be inferred from the passage?",
     opts: ["[i]Scribner’s Monthly[/i] was a magazine promoting national parks.", "Moran had visited Yellowstone before he started painting its landscapes.", "Color photos were not common when Moran started painting Yellowstone.", "Watercolor was the most popular form of landscape painting in the 19[sup]th[/sup] century."], ans: "C",
     exp: `【題意】從文章可以推論出什麼？
【理由】Color photos were not common when Moran started painting Yellowstone.（Moran 開始畫黃石時，彩色照片不普遍。）文章說他的水彩是這個地區「第一批彩色的圖像」，而同行還有攝影師，可見照片不是彩色的。
【其他選項】
・《Scribner’s Monthly》是推廣國家公園的雜誌：文章只說 Moran 在那裡當插畫家。
・Moran 畫黃石前就去過：他先看文字畫插圖，之後才去。
・水彩是 19 世紀最流行的風景畫形式：文章沒有比較。
【單字】rendering：描繪的作品。infer：推論。`},
    // 43
    {sec: "閱讀測驗", g: "43-46", q: "What is the primary goal of 100% Fish?",
     opts: ["To advance ocean technology.", "To reduce food crises worldwide.", "To enhance cross-industry cooperation.", "To make the most of marine resources."], ans: "D",
     exp: `【題意】100% Fish 主要的目標是什麼？
【理由】文章說計畫要 encourage full utilization of each fish caught（鼓勵完全利用每條捕到的魚），也就是 To make the most of marine resources（充分利用海洋資源）。
【其他選項】
・To advance ocean technology（推進海洋科技）：重點是用完整條魚，不是研究海洋。
・To reduce food crises worldwide（減少全球糧食危機）：文章用它來說明浪費是嚴重的問題，不是計畫的主要目標。
・To enhance cross-industry cooperation（加強跨行業合作）：合作是達成目標的方法。
【單字】utilization：利用。make the most of：充分利用。`},
    // 44
    {sec: "閱讀測驗", g: "43-46", q: "What does “[b]this pioneering procedure[/b]” in the second paragraph refer to?",
     opts: ["100% Fish’s mission.", "Oddsson’s skin transplant.", "A fundamental change in seafood business.", "A new approach to protect the environment."], ans: "B",
     exp: `【題意】第二段的 this pioneering procedure（這個開創性的手術）指什麼？
【理由】前一句說的是 Oddsson’s fish skin transplantation（Oddsson 的魚皮移植），而 procedure 也有「手術」的意思，所以指 Oddsson’s skin transplant。
【其他選項】100% Fish’s mission 計畫的任務；A fundamental change in seafood business 海鮮產業的根本改變；A new approach to protect the environment 保護環境的新方法。文章說這個 procedure 是「從計畫產生的」，所以不是計畫本身。
【單字】pioneering：開創性的。transplantation：移植。`},
    // 45
    {sec: "閱讀測驗", g: "43-46", q: "Which of the following is true according to the passage?",
     opts: ["Iceland has increased their fish catch by 30% in the last 20 years.", "Petur Oddsson was an important member of the Icelandic project.", "Cross-field collaboration has proved to be very fruitful for 100% Fish.", "100% Fish is a big international enterprise marketing seafood products."], ans: "C",
     exp: `【題意】根據文章，哪一句是對的？
【理由】Cross-field collaboration has proved to be very fruitful for 100% Fish.（跨領域合作對 100% Fish 很有成效。）最後一段說成功主要靠各行業合作，做出很多新產品。
【其他選項】
・冰島捕魚量 20 年增加 30%：30% 是「從每條鱈魚多得到的價值」，不是捕魚量。
・Oddsson 是計畫的重要成員：他是電廠工人，是接受移植的病人。
・100% Fish 是大型跨國海鮮公司：它是促進合作的計畫，不是公司。
【單字】collaboration：合作。fruitful：有成效的。`},
    // 46
    {sec: "閱讀測驗", g: "43-46", q: `Here is a sentence: “[b]Almost nothing of a fish is left for the trash bin.[/b]”
Which paragraph is most suitable to have it as the final sentence?`,
     opts: ["Paragraph 1.", "Paragraph 2.", "Paragraph 3.", "Paragraph 4."], ans: "C",
     exp: `【題意】「一條魚幾乎沒有東西留給垃圾桶。」這句最適合放在哪一段的最後？
【理由】Paragraph 3（第三段）說鱈魚利用到將近 95%，魚皮、魚頭、魚骨都做成產品，最後剛好用這句總結。
【其他選項】第一段說 Oddsson 的意外；第二段介紹計畫目標；第四段說跨行業合作，都還沒有或不再談魚的各部位怎麼用。
【單字】trash bin：垃圾桶。detritus：廢棄物。`},
    // 47
    {sec: "混合題", g: "47-50", q: `下面的句子是文章重點。請從文章中找出最適當的單詞填入空格，需要時改變字形，讓句子語意完整、語法正確。請寫出空格 47 的單詞（一個 word）。
Studies show that animals like jackdaws and turtle ants are able to use __47__ intelligence in both solving problems and __48__ to new challenging environment.`,
     sol: "group（也可以寫：collective）",
     exp: `【題意】研究顯示，像寒鴉和龜蟻這樣的動物，能用群體智慧解決問題。
【理由】文章說 jackdaws 用 as a group（一起），turtle ants 用 working collectively（共同合作）。intelligence 前面放形容詞或名詞：group intelligence、collective intelligence 都是「群體智慧」。文章寫的是副詞 collectively，要改成形容詞 collective。
【給分】選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 48
    {sec: "混合題", g: "47-50", q: `下面的句子是文章重點。請從文章中找出最適當的單詞填入空格，需要時改變字形，讓句子語意完整、語法正確。請寫出空格 48 的單詞（一個 word）。
Studies show that animals like jackdaws and turtle ants are able to use __47__ intelligence in both solving problems and __48__ to new challenging environment.`,
     sol: "adapting",
     exp: `【題意】……也能用群體智慧來適應新的、有挑戰的環境。
【理由】both A and B 的兩邊要用一樣的形式。前面是 solving problems，所以 adapt 要改成 adapting。文章最後說螞蟻能 adapt to their ever-changing environment（適應一直改變的環境）。
【給分】選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 49
    {sec: "混合題", g: "47-50", q: "From the options below, choose the [b]ONES[/b] that are true for both jackdaws and turtle ants.（多選題）",
     opts: ["They have special strategies to locate food sources.", "They have complex interactions led by a leader.", "They share information with their group members.", "They establish rules to stay away from enemies.", "They change their nesting sites from time to time.", "They show behavior governed by a unique system of communication."], ans: "CF",
     exp: `【題意】哪幾句對寒鴉和龜蟻「都」適用？
【理由】
・They share information with their group members.（和同伴分享資訊）：寒鴉靠其他成員的資訊決定注意哪些鳥，龜蟻留下費洛蒙讓同伴跟著走。
・They show behavior governed by a unique system of communication.（行為受獨特的溝通方式控制）：寒鴉遇到天敵時，照其他成員傳來的資訊改變飛行方式；龜蟻用費洛蒙形成溝通網路。
【其他選項】
・有特別的找食物方法：只有龜蟻有寫。
・有領導者帶領的複雜互動：兩種動物都沒有提到領導者。
・訂出遠離敵人的規則：躲天敵只有寒鴉。
・不時換築巢的地方：龜蟻換的是路線，不是巢。`},
    // 50
    {sec: "混合題", g: "47-50", q: "What is the “[b]disturbance[/b]” for jackdaws mentioned in the passage?（簡答）",
     sol: "a predator（也可以寫：a fox）",
     exp: `【題意】文章中，寒鴉遇到的 disturbance（干擾）是什麼？
【理由】文章說 if a predator (such as a fox) is present（如果有天敵出現，例如狐狸），寒鴉的飛行方式就會改變。所以干擾是 a predator，也可以寫 a fox。
【給分】答對得 2 分。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
每逢選舉季節，總會看到政治人物造訪各地著名廟宇。`,
     sol: `Every election season, politicians can be seen making visits to famous temples in different places.
可以換的寫法：During election season；will be seen；making a visit to、visiting；in different areas`,
     exp: `【重點】
・每逢……：Every 或 During，後面接 election season（選舉季節）。
・政治人物：politicians，用複數。
・總會看到：can be seen 或 will be seen，用被動，後面接 V-ing。
・造訪：visiting、making a visit to、making visits to。
・各地著名廟宇：famous temples in different places（或 areas），temples 要用複數。
【給分】每題 4 分，每個錯誤扣 0.5 分；句首沒有大寫或標點不對也要扣。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
除了祈求好的選舉結果，他們也希望展現對在地文化與習俗的尊重。`,
     sol: `Besides praying for good election results, they also hope to show respect to local culture and customs.
可以換的寫法：Aside from、Apart from、In addition to；voting results`,
     exp: `【重點】
・除了……（還有）：Besides、Aside from、Apart from、In addition to，後面接 V-ing，例如 praying for（祈求）。
・選舉結果：election results 或 voting results，results 用複數。
・他們也希望……：they also hope to ＋ 原形動詞。
・展現對……的尊重：show respect to。
・在地文化與習俗：local culture and customs，customs（習俗）要加 s。
【給分】每題 4 分，每個錯誤扣 0.5 分；句首沒有大寫或標點不對也要扣。`}
  ]
});
