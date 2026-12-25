// 學科能力測驗 英文 101 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-101", name: "101 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["C", "A", "B", "D", "B", "B", "D", "C", "B", "A", "C", "C", "D", "B", "A", "D", "D", "A", "C", "B", "B", "C", "C", "D", "A", "D", "B", "C", "A", "B", "I", "C", "J", "F", "H", "D", "B", "E", "A", "G", "D", "A", "C", "A", "C", "D", "B", "A", "C", "B", "D", "A", "A", "A", "D", "D"],
  passages: {
    "16-20": {title: "俄羅斯的 Kizhi 島", text: `Kizhi is an island on Lake Onega in Karelia, Russia, with a beautiful collection of wooden churches and houses. It is one of the most popular tourist __16__ in Russia and a United Nations Educational, Scientific, and Cultural Organization (UNESCO) World Heritage Site.
The island is about 7 km long and 0.5 km wide. It is surrounded by about 5,000 other islands, some of __17__ are just rocks sticking out of the ground.
The entire island of Kizhi is, __18__, an outdoor museum of wooden architecture created in 1966. It contains many historically significant and beautiful wooden structures, __19__ windmills, boathouses, chapels, fish houses, and homes. The jewel of the architecture is the 22-domed Transfiguration Church, built in the early 1700s. It is about 37 m tall, __20__ it one of the tallest log structures in the world. The church was built with pine trees brought from the mainland, which was quite common for the 18th century.`,
      tr: "Kizhi 是俄羅斯卡累利亞地區奧涅加湖上的小島，以美麗的木造教堂和房屋聞名，也是聯合國教科文組織的世界遺產。島長約 7 公里、寬約 0.5 公里，四周約有 5,000 座島，有些只是露出的岩石。全島是一座 1966 年成立的戶外木造建築博物館，有風車、船屋、禮拜堂等。最精華的是 1700 年代初建造、有 22 個圓頂的主顯聖容教堂，高約 37 公尺，是世界最高的原木建築之一，用從本土運來的松木蓋成，這在 18 世紀很常見。"},
    "21-25": {title: "諸神藏起人類的神性", text: `There was once a time when all human beings were gods. However, they often took their divinity for granted and __21__ abused it. Seeing this, Brahma, the chief god, decided to take their divinity away from them and hide it __22__ it could never be found.
Brahma called a council of the gods to help him decide on a place to hide the divinity. The gods suggested that they hide it __23__ in the earth or take it to the top of the highest mountain. But Brahma thought __24__ would do because he believed humans would dig into the earth and climb every mountain, and eventually find it. So, the gods gave up.
Brahma thought for a long time and finally decided to hide their divinity in the center of their own being, for humans would never think to __25__ it there. Since that time humans have been going up and down the earth, digging, climbing, and exploring—searching for something already within themselves.`,
      tr: "從前人人都是神，卻不珍惜神性、甚至濫用。主神梵天決定收走神性，藏到找不到的地方。眾神建議埋在地下深處或帶到最高的山頂，梵天認為都行不通，因為人類會挖地、爬山找到它。最後他決定藏在人類自己內心的中央，因為人絕不會想到去那裡找。從此人類上山下地到處探尋，找的其實是早就在自己身上的東西。"},
    "26-30": {title: "世界問候日 World Hello Day", text: `In the fall of 1973, in an effort to bring attention to the conflict between Egypt and Israel, [i]World Hello Day[/i] was born. The objective is to promote peace all over the world, and to __26__ barriers between every nationality. Since then, [i]World Hello Day[/i]—November 21st of every year—__27__ observed by people in 180 countries.
Taking part couldn’t be __28__. All one has to do is say hello to 10 people on the day. However, in response to the __29__ of this event, the concepts of fostering peace and harmony do not have to be confined to one day a year. We can __30__ the spirit going by communicating often and consciously. It is a simple act that anyone can do and it reminds us that communication is more effective than conflict.`,
      tr: "1973 年秋天，為了讓人注意埃及和以色列的衝突，世界問候日誕生了。目的是促進全球和平、打破各國之間的隔閡。此後每年 11 月 21 日，180 個國家的人都響應。參加方法很簡單，當天向 10 個人打招呼就好。和平與和諧的理念不必只限一天，我們可以常常用心溝通，讓這份精神延續；它提醒我們溝通比衝突更有效。"},
    "31-40": {title: "颱風是怎麼命名的", text: `Generally there are two ways to name typhoons: the number-based convention and the list-based convention. Following the number-based convention, typhoons are coded with __31__ types of numbers such as a 4-digit or a 6-digit code. For example, the 14th typhoon in 2003 can be labeled either as Typhoon 0314 or Typhoon 200314. The __32__ of this convention, however, is that a number is hard to remember. The list-based convention, on the other hand, is based on the list of typhoon names compiled in advance by a committee, and is more widely used.
At the very beginning, only __33__ names were used because at that time typhoons were named after girlfriends or wives of the experts on the committee. In 1979, however, male names were also included because women protested against the original naming __34__ for reasons of gender equality.
In Asia, Western names were used until 2000 when the committee decided to use Asian names to __35__ Asians’ awareness of typhoons. The names were chosen from a name pool __36__ of 140 names, 10 each from the 14 members of the committee. Each country has its unique naming preferences. Korea and Japan __37__ animal names and China likes names of gods such as Longwang (dragon king) and Fengshen (god of the wind).
After the 140 names are all used in order, they will be __38__. But the names can be changed. If a member country suffers great damage from a certain typhoon, it can __39__ that the name of the typhoon be deleted from the list at the annual committee meeting. For example, the names of Nabi by South Korea, and Longwang by China were __40__ with other names in 2007. The deletion of both names was due to the severe damage caused by the typhoons bearing the names.`,
      bank: ["request", "favor", "disadvantage", "composed", "recycled", "practice", "replaced", "raise", "various", "female"],
      tr: "颱風命名大致有編號和名單兩種方式。編號用不同形式的數字代碼，缺點是難記；名單式是用委員會事先編好的名字，使用較廣。起初只用女性名字，1979 年起也加入男性名字。亞洲原本用西方名字，2000 年起改用亞洲名字，提高亞洲人的防颱意識；名稱庫有 140 個名字，由 14 個成員各提供 10 個。各國偏好不同，韓國和日本偏愛動物名，中國則喜歡龍王、風神等神明名。名字依序用完後重新循環。成員若因某個颱風受災嚴重，可要求把名字除名，例如 Nabi 和龍王在 2007 年被換掉。"},
    "41-44": {title: "kilt 的穿法、格紋與配件", text: `The kilt is a skirt traditionally worn by Scottish men. It is a tailored garment that is wrapped around the wearer’s body at the waist starting from one side, around the front and back and across the front again to the opposite side. The overlapping layers in front are called “aprons.” Usually, the kilt covers the body from the waist down to just above the knees. A properly made kilt should not be so loose that the wearer can easily twist the kilt around the body, nor should it be so tight that it causes bulging of the fabric where it is buckled. Underwear may be worn as one prefers.
One of the most distinctive features of the kilt is the pattern of squares, or sett, it exhibits. The association of particular patterns with individual families can be traced back hundreds of years. Then in the Victorian era (19th century), weaving companies began to systematically record and formalize the system of setts for commercial purposes. Today there are also setts for States and Provinces, schools and universities, and general patterns that anybody can wear.
The kilt can be worn with accessories. On the front apron, there is often a kilt pin, topped with a small decorative family symbol. A small knife can be worn with the kilt too. It typically comes in a very wide variety, from fairly plain to quite elaborate silver- and jewel-ornamented designs. The kilt can also be worn with a sporran, which is the Gaelic word for pouch or purse.`,
      tr: "kilt 是蘇格蘭男性的傳統裙裝，從腰部一側圍起，繞過前後，再橫過前面到另一側，前面重疊的部分叫 apron，長度通常到膝蓋上方；不能鬆到可以隨意轉動，也不能緊到扣住處鼓起，內褲穿不穿隨意。它的一大特色是格紋（sett）：某些格紋代表特定家族，已有數百年；19 世紀織布公司為了生意把格紋系統化記錄下來，今天州、省、學校也有自己的格紋。配件有裙針、小刀和皮包（sporran）。"},
    "45-48": {title: "爵士歌手 Wesla Whitfield 專訪", text: `Wesla Whitfield, a famous jazz singer, has a unique style and life story, so I decided to see one of her performances and interview her for my column.
I went to a nightclub in New York and watched the stage lights go up. After the band played an introduction, Wesla Whitfield wheeled herself onstage in a wheelchair. As she sang, Whitfield’s voice was so powerful and soulful that everyone in the room forgot the wheelchair was even there.
At 57, Whitfield is small and pretty, witty and humble, persistent and philosophical. Raised in California, Whitfield began performing in public at age 18, when she took a job as a singing waitress at a pizza parlor. After studying classical music in college, she moved to San Francisco and went on to sing with the San Francisco Opera Chorus.
Walking home from rehearsal at age 29, she was caught in the midst of a random shooting that left her paralyzed from the waist down. I asked how she dealt with the realization that she’d never walk again, and she confessed that initially she didn’t want to face it. After a year of depression she tried to kill herself. She was then admitted to a hospital for treatment, where she was able to recover.
Whitfield said she came to understand that the only thing she had lost in this misfortunate event was the ability to walk. She still possessed her most valuable asset—her mind. Pointing to her head, she said, “Everything important is in here. The only real disability in life is losing your mind.” When I asked if she was angry about what she had lost, she admitted to being frustrated occasionally, “especially when everybody’s dancing, because I love to dance. But [u][b]when that happens[/b][/u] I just remove myself so I can focus instead on what I can do.”`,
      tr: "作者到紐約夜店看爵士歌手 Wesla Whitfield 表演。她坐輪椅上台，歌聲動人到讓全場忘了輪椅。57 歲的她 18 歲時在披薩店當唱歌的女服務生開始公開表演，大學學古典音樂，後來加入舊金山歌劇院合唱團。29 歲時排練後走路回家遇上隨機槍擊，腰部以下癱瘓；憂鬱一年後曾試圖自殺，住院治療後走出來。她體會到失去的只是走路能力，最寶貴的頭腦還在；偶爾看到大家跳舞會沮喪，就離開現場，專注在自己能做的事。"},
    "49-52": {title: "關於叉子", text: `Forks trace their origins back to the ancient Greeks. Forks at that time were fairly large with two tines that aided in the carving of meat in the kitchen. The tines prevented meat from twisting or moving during carving and allowed food to slide off more easily than it would with a knife.
By the 7th century A.D., royal courts of the Middle East began to use forks at the table for dining. From the 10th through the 13th centuries, forks were fairly common among the wealthy in Byzantium. In the 11th century, a Byzantine wife brought forks to Italy; however, they were not widely adopted there until the 16th century. Then in 1533, forks were brought from Italy to France. The French were also slow to accept forks, for using them was thought to be awkward.
In 1608, forks were brought to England by Thomas Coryate, who saw them during his travels in Italy. The English first ridiculed forks as being unnecessary. “Why should a person need a fork when God had given him hands?” they asked. Slowly, however, forks came to be adopted by the wealthy as a symbol of their social status. They were prized possessions made of expensive materials intended to impress guests. By the mid 1600s, eating with forks was considered fashionable among the wealthy British.
Early table forks were modeled after kitchen forks, but small pieces of food often fell through the two tines or slipped off easily. In late 17th century France, larger forks with four curved tines were developed. The additional tines made diners less likely to drop food, and the curved tines served as a scoop so people did not have to constantly switch to a spoon while eating. By the early 19th century, four-tined forks had also been developed in Germany and England and slowly began to spread to America.`,
      tr: "叉子起源於古希臘，當時是廚房裡切肉用的兩齒大叉。7 世紀中東宮廷開始在餐桌上使用；10 到 13 世紀在拜占庭富人間常見；11 世紀傳到義大利，到 16 世紀才普及；1533 年傳到法國；1608 年傳到英國，起初被嘲笑沒必要，後來成為富人身分地位的象徵。早期餐叉兩齒容易掉食物，17 世紀末法國發展出四個彎齒的大叉，19 世紀初德、英也有，並慢慢傳到美國。"},
    "53-56": {title: "怎麼幫動物拍照", text: `Animals are a favorite subject of many photographers. Cats, dogs, and other pets top the list, followed by zoo animals. However, because it’s hard to get them to sit still and “perform on command,” some professional photographers refuse to photograph pets.
One way to get an appealing portrait of a cat or dog is to hold a biscuit or treat above the camera. The animal’s longing look toward the food will be captured by the camera, but the treat won’t appear in the picture because it’s out of the camera’s range. When you show the picture to your friends afterwards, they’ll be impressed by your pet’s loving expression.
If you are using fast film, you can take some good, quick shots of a pet by simply snapping a picture right after calling its name. You’ll get a different expression from your pet using this technique. Depending on your pet’s mood, the picture will capture an interested, curious expression or possibly a look of annoyance, especially if you’ve awakened it from a nap.
Taking pictures of zoo animals requires a little more patience. After all, you can’t wake up a lion! You may have to wait for a while until the animal does something interesting or moves into a position for you to get a good shot. When photographing zoo animals, don’t get too close to the cages, and never tap on the glass or throw things between the bars of a cage. Concentrate on shooting some good pictures, and always respect the animals you are photographing.`,
      tr: "動物是許多攝影師喜愛的題材，寵物最常見，其次是動物園動物；但寵物很難聽指令坐好，有些專業攝影師不拍。拍貓狗時可在相機上方拿餅乾，拍下渴望的眼神；用高感度底片時，叫名字後立刻按快門可拍到不同表情。拍動物園動物要更有耐心等待，別太靠近籠子、不要敲玻璃或丟東西，要尊重拍攝的動物。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "The ending of the movie did not come as a ____ to John because he had already read the novel that the movie was based on.",
     opts: ["vision", "focus", "surprise", "conclusion"], ans: "C",
     exp: `【題意】John 早就讀過電影改編的原著小說，所以結局對他來說不算 ____。
【理由】先讀過小說就知道結局，看到時不會意外。come as a surprise to someone 是「讓某人感到意外」。
【其他選項】vision 視力、遠見（和事先知不知道結局無關）；focus 焦點（說結局「不是焦點」無法用「讀過原著」解釋）；conclusion 結論、結尾（句子已經在講結局，說結局不是結尾並不通）。
【單字】be based on：以…為根據、改編自。novel：小說。`},
    // 2
    {sec: "詞彙題", q: "In order to stay healthy and fit, John exercises ____. He works out twice a week in a gym.",
     opts: ["regularly", "directly", "hardly", "gradually"], ans: "A",
     exp: `【題意】為了保持健康，John ____ 運動，每週上健身房鍛鍊兩次。
【理由】每週固定兩次就是「規律地」運動：regularly。
【其他選項】directly 直接地（運動沒有直接或間接的問題）；hardly 幾乎不（和每週兩次、想保持健康相反）；gradually 逐漸地（講慢慢的變化，句中說的是固定習慣）。
【單字】stay fit：保持體態健康。work out：鍛鍊身體。`},
    // 3
    {sec: "詞彙題", q: "Traveling is a good way for us to ____ different cultures and broaden our horizons.",
     opts: ["assume", "explore", "occupy", "inspire"], ans: "B",
     exp: `【題意】旅行是讓我們 ____ 不同文化、開闊眼界的好方法。
【理由】旅行能實地認識、探索別的文化，用 explore。
【其他選項】assume 假定、承擔（假定文化不能開闊眼界）；occupy 占據（占領別的文化不是旅行的目的）；inspire 啟發、激勵（它的受詞通常是人，是文化啟發我們，不是我們啟發文化）。
【單字】broaden one's horizons：開闊眼界。`},
    // 4
    {sec: "詞彙題", q: "The story about Hou-I shooting down nine suns is a well-known Chinese ____, but it may not be a true historical event.",
     opts: ["figure", "rumor", "miracle", "legend"], ans: "D",
     exp: `【題意】后羿射下九個太陽是有名的中國 ____，但可能不是真實的歷史事件。
【理由】代代相傳、不一定是真事的故事叫 legend（傳說）。
【其他選項】figure 人物、數字（后羿射日是一個故事，不是一個人物）；rumor 謠言（指正在流傳、未經證實的消息，不用來稱古老故事）；miracle 奇蹟（指真的發生的不可思議之事，和「可能不是史實」衝突，也不是一種故事）。
【單字】historical event：歷史事件。`},
    // 5
    {sec: "詞彙題", q: "According to recent research, children under the age of 12 are generally not ____ enough to recognize risk and deal with dangerous situations.",
     opts: ["diligent", "mature", "familiar", "sincere"], ans: "B",
     exp: `【題意】研究顯示，未滿 12 歲的兒童通常還不夠 ____，無法辨認風險、應付危險。
【理由】年紀小、心智發展還沒成熟，所以是 mature（成熟的）。
【其他選項】diligent 勤奮的（勤不勤奮和年齡、辨認危險關係不大）；familiar 熟悉的（要說熟悉什麼，通常接 with，這裡沒有對象）；sincere 真誠的（真誠是待人態度，和避開危險無關）。
【單字】recognize：辨認、認出。risk：風險。`},
    // 6
    {sec: "詞彙題", q: "Helen let out a sigh of ____ after hearing that her brother was not injured in the accident.",
     opts: ["hesitation", "relief", "sorrow", "triumph"], ans: "B",
     exp: `【題意】Helen 聽到弟弟（或哥哥）在事故中沒受傷，____ 地嘆了一口氣。
【理由】知道親人平安，原本擔心的心情放下了：a sigh of relief 是「鬆了一口氣」。
【其他選項】hesitation 猶豫（沒有要做決定的事）；sorrow 悲傷（聽到沒受傷不會悲傷）；triumph 勝利的喜悅（親人平安不是打贏了什麼）。
【單字】let out：發出。injured：受傷的。`},
    // 7
    {sec: "詞彙題", q: "Research suggests that people with outgoing personalities tend to be more ____, often expecting that good things will happen.",
     opts: ["efficient", "practical", "changeable", "optimistic"], ans: "D",
     exp: `【題意】研究指出，個性外向的人往往比較 ____，常預期好事會發生。
【理由】後面的「預期好事會發生」就是 optimistic（樂觀的）的定義。
【其他選項】efficient 有效率的（講做事快又好）；practical 務實的（講注重實際，不是往好處想）；changeable 多變的（講容易改變，和期待好事無關）。
【單字】outgoing：外向的。tend to：傾向於。`},
    // 8
    {sec: "詞彙題", q: "No one could beat Paul at running. He has won the running championship ____ for three years.",
     opts: ["rapidly", "urgently", "continuously", "temporarily"], ans: "C",
     exp: `【題意】賽跑沒人贏得了 Paul，他已經三年 ____ 拿下冠軍。
【理由】沒人贏得了他，表示三年都是他拿冠軍、沒有中斷：continuously（連續地）。
【其他選項】rapidly 快速地（形容速度，不能說很快地贏了三年冠軍）；urgently 緊急地（得冠軍沒有急迫性）；temporarily 暫時地（和三年都沒人能贏他相反）。
【單字】beat：打敗。championship：冠軍（賽）。`},
    // 9
    {sec: "詞彙題", q: "If you fly from Taipei to Tokyo, you’ll be taking an international, rather than a ____ flight.",
     opts: ["liberal", "domestic", "connected", "universal"], ans: "B",
     exp: `【題意】如果從台北飛東京，你搭的是國際線，而不是 ____ 航班。
【理由】和 international（國際的）相對的是 domestic（國內的）。
【其他選項】liberal 自由的、開明的（不是航班的分類）；connected 連接的（轉機班機說 connecting flight，也不是「國際」的相反）；universal 全世界的、普遍的（意思靠近國際，無法形成對比）。
【單字】rather than：而不是。`},
    // 10
    {sec: "詞彙題", q: "Jack is very proud of his fancy new motorcycle. He has been ____ to all his friends about how cool it looks and how fast it runs.",
     opts: ["boasting", "proposing", "gossiping", "confessing"], ans: "A",
     exp: `【題意】Jack 很得意他的新機車，一直向朋友 ____ 它多帥、跑得多快。
【理由】得意地講自己東西有多好是「誇耀」：boast about。
【其他選項】proposing 提議、求婚（介紹車子多帥不是提建議）；gossiping 說閒話（通常是談別人的私事，不是炫耀自己的東西）；confessing 坦白、承認（多用在做錯事或祕密，和得意的心情相反）。
【單字】fancy：高級的、別緻的。`},
    // 11
    {sec: "詞彙題", q: "The ideas about family have changed ____ in the past twenty years. For example, my grandfather was one of ten children in his family, but I am the only child.",
     opts: ["mutually", "narrowly", "considerably", "scarcely"], ans: "C",
     exp: `【題意】過去二十年家庭觀念改變得 ____。例如祖父有九個兄弟姊妹，而我是獨生子女。
【理由】從十個孩子到一個孩子，差距很大，所以是 considerably（相當大地）。
【其他選項】mutually 互相地（改變沒有雙方互相可言）；narrowly 勉強地、狹窄地（表示差一點點，和例子的巨大差距相反）；scarcely 幾乎沒有（等於說沒什麼改變，和例子相反）。
【單字】only child：獨生子女。`},
    // 12
    {sec: "詞彙題", q: "The chairperson of the meeting asked everyone to speak up instead of ____ their opinions among themselves.",
     opts: ["reciting", "giggling", "murmuring", "whistling"], ans: "C",
     exp: `【題意】主席請大家大聲說出意見，不要自己人之間 ____。
【理由】和 speak up（大聲講）相反的是小聲嘀咕：murmuring。
【其他選項】reciting 背誦（意見不是拿來背的）；giggling 咯咯笑（笑不能傳達意見，後面也不接 opinions）；whistling 吹口哨（無法用口哨表達意見）。
【單字】chairperson：主席。speak up：大聲說、公開表達。`},
    // 13
    {sec: "詞彙題", q: "Although Mr. Chen is rich, he is a very ____ person and is never willing to spend any money to help those who are in need.",
     opts: ["absolute", "precise", "economic", "stingy"], ans: "D",
     exp: `【題意】陳先生很有錢，卻是很 ____ 的人，從不肯花錢幫助需要的人。
【理由】有錢卻一毛不拔是 stingy（吝嗇的、小氣的）。
【其他選項】absolute 絕對的（不能形容人的個性）；precise 精確的（講做事仔細，和肯不肯花錢無關）；economic 經濟上的、經濟學的（不是形容人節省；「節儉的」是 economical 或 thrifty）。
【單字】in need：有困難、需要幫助的。`},
    // 14
    {sec: "詞彙題", q: "If you want to know what your dreams mean, now there are websites you can visit to help you ____ them.",
     opts: ["overcome", "interpret", "transfer", "revise"], ans: "B",
     exp: `【題意】想知道夢代表什麼，現在有網站可以幫你 ____ 它們。
【理由】知道夢的意思就是「解讀」夢：interpret。
【其他選項】overcome 克服（目的是了解意思，不是戰勝夢）；transfer 轉移（夢搬到別處也不會知道意思）；revise 修訂（改掉夢的內容無法說明它的含義）。
【單字】mean：意思是。`},
    // 15
    {sec: "詞彙題", q: "The memory ____ of the new computer has been increased so that more information can be stored.",
     opts: ["capacity", "occupation", "attachment", "machinery"], ans: "A",
     exp: `【題意】新電腦的記憶體 ____ 增加了，可以存更多資料。
【理由】能存多少叫「容量」，memory capacity 是記憶體容量。
【其他選項】occupation 職業、占領（不是可以增加的儲存量）；attachment 附件、附著（記憶體附件無法表示能存多少）；machinery 機械裝置的總稱（不能和 memory 組成「容量」的意思）。
【單字】store：儲存。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["affairs", "fashions", "industries", "attractions"], ans: "D",
     exp: `【理由】tourist attraction 是「觀光景點」。前面描述島上的美麗建築，說它是熱門景點之一。
【其他選項】
・affairs：是「事務」，tourist affairs 指觀光方面的公事，一座島不會是一件事務。
・fashions：是「流行、時尚」，島不是一種流行風潮。
・industries：是「產業」，觀光業可以是產業，但一座島不是一種產業。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["them", "that", "those", "which"], ans: "D",
     exp: `【理由】逗號後要接子句，some of which 用關係代名詞把兩句連起來，which 指前面的 5,000 座島。
【其他選項】
・them：只是代名詞，不能連接兩個子句；用它的話逗號前後就變成沒有連接詞的兩個完整句。
・that：關係代名詞 that 不能放在介系詞 of 後面。
・those：是指示代名詞，同樣沒有連接兩句的功能。
【單字】stick out：突出。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["in fact", "once again", "as usual", "for instance"], ans: "A",
     exp: `【理由】前面介紹小島，接著進一步點出「全島其實就是一座戶外博物館」，用 in fact（事實上）加強說明。
【其他選項】
・once again：是「再一次」，前面沒有提過它是博物館，談不上重複。
・as usual：是「照例、像平常一樣」，島是博物館不是例行的事。
・for instance：是「例如」，要舉例說明前面的概念，但這句是在講整座島本身，不是某個例子。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["except", "besides", "including", "regarding"], ans: "C",
     exp: `【理由】風車、船屋、禮拜堂等是「許多木造建築」裡面的項目，用 including（包括）列舉。
【其他選項】
・except：是「除了…之外（不算在內）」，會變成這些木造建築不在其中。
・besides：是「除此之外還有」，表示在那些建築以外另外加上，但風車、船屋本身就是那些木造建築。
・regarding：是「關於」，用來帶出話題，不能列舉項目。
【單字】windmill：風車。chapel：小禮拜堂。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["make", "making", "made", "to make"], ans: "B",
     exp: `【理由】主要子句已經有動詞 is，逗號後用分詞 making 表示結果：高約 37 公尺，使它成為世界最高的原木建築之一。
【其他選項】
・make：原形動詞不能直接接在完整句子後面，缺少連接詞和主詞。
・made：過去分詞表示被動，但後面有受詞 it，應該用主動的分詞。
・to make：不定詞表示目的，會變成教堂長到 37 公尺是「為了」成為最高建築之一，但這裡講的是結果。
【單字】dome：圓頂。log：原木。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["yet", "even", "never", "rather"], ans: "B",
     exp: `【理由】他們不只把神性視為理所當然，「甚至」還濫用它。even 表示程度更進一步。
【其他選項】
・yet：是「然而、還」，濫用和不珍惜是同一方向，沒有轉折。
・never：是「從未」，若他們從沒濫用，主神就沒有理由收回神性。
・rather：是「反而、相當」，and rather 表示和前面相反的做法，但這裡是加重。
【單字】take ... for granted：把…視為理所當然。abuse：濫用。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["though", "because", "where", "when"], ans: "C",
     exp: `【理由】藏到「它永遠不會被找到的地方」，where 引導表示地點的子句。
【其他選項】
・though：是「雖然」，「藏起來，雖然它永遠找不到」不符合藏的目的。
・because：是「因為」，找不到是藏的目的，不是藏的原因。
・when：是「當…的時候」，重點是藏在哪裡，不是什麼時候藏。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["close", "apart", "deep", "hard"], ans: "C",
     exp: `【理由】hide it deep in the earth 是「深深藏在地下」。下一句說人類會「挖」進地裡，可見是埋得很深。
【其他選項】
・close：是「靠近」，後面要接 to，而且靠近地面更容易被找到。
・apart：是「分開地」，神性藏在地下不是要拆開或隔開。
・hard：是「努力地、用力地」，不能表示藏的位置深淺。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["each", "more", "any", "neither"], ans: "D",
     exp: `【理由】眾神提了地下和山頂兩個地方，梵天認為「兩個都不行」：neither would do。do 在這裡是「行得通」。
【其他選項】
・each：是「每一個都」，會變成兩個地方都可行，和後面說人類會找到矛盾。
・more：是「更多」，沒有說明兩個建議行不行。
・any：肯定句裡是「任何一個都」，表示都可以，和他拒絕的理由相反。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["look for", "get over", "do without", "bump into"], ans: "A",
     exp: `【理由】藏在人的內心，是因為人絕不會想到去那裡「尋找」它：look for。後句的 searching for 是同義提示。
【其他選項】
・get over：是「克服、從…恢復」，神性不是要克服的困難。
・do without：是「沒有…也行」，和藏東西怕被找到無關。
・bump into：是「偶然撞見」，偶遇不能事先「想到要去做」。
【單字】council：會議。being：存在、本身。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["skip over", "come across", "look into", "break down"], ans: "D",
     exp: `【理由】break down barriers 是「打破隔閡」，和促進和平的目的一致。
【其他選項】
・skip over：是「略過、跳過」，略過隔閡等於不處理它。
・come across：是「偶然遇到」，活動目的不是碰見隔閡。
・look into：是「調查」，只研究隔閡還不能促進和平，搭配 barriers 的固定說法是打破。
【單字】objective：目標。nationality：國籍、民族。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["is", "has been", "was", "had been"], ans: "B",
     exp: `【理由】Since then（從那時起）表示從過去持續到現在，用現在完成式；主詞是活動、被人遵行，所以是 has been observed。
【其他選項】
・is：現在簡單式不能和 Since then 搭配表示一直延續。
・was：過去簡單式只說過去某時的事，但活動到現在還在舉行。
・had been：過去完成式表示在過去某一刻以前，這裡是延續到現在。
【單字】observe：遵守、慶祝（節日）。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["quicker", "sooner", "easier", "better"], ans: "C",
     exp: `【理由】下一句說只要向 10 個人打招呼。couldn't be easier 是「再簡單不過了」。
【其他選項】
・quicker：是「更快」，重點在參加的門檻低，後面講的是做法簡單，不是花多少時間。
・sooner：是「更早」，參加日期固定在 11 月 21 日，沒有早晚的問題。
・better：couldn't be better 是「好得不得了」，是在稱讚品質，後面的做法說明的是容易。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["aim", "tone", "key", "peak"], ans: "A",
     exp: `【理由】in response to the aim of this event 是「呼應這個活動的目標」，目標就是前面說的促進和平。
【其他選項】
・tone：是「語氣、基調」，促進和平與和諧是活動要達成的事，不是說話的口氣。
・key：是「關鍵」，of this event 的關鍵會指成功的要素，但這裡要回應的是它想達成什麼。
・peak：是「高峰」，回應活動的最熱鬧時刻和理念不必限一天沒有關聯。
【單字】foster：促進、培養。harmony：和諧。be confined to：限於。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["push", "keep", "bring", "make"], ans: "B",
     exp: `【理由】keep something going 是「讓某事持續下去」，呼應前面說的不必只限一天。
【其他選項】
・push：push the spirit going 不是英文用法，push 後面不能這樣接受詞加分詞。
・bring：bring something going 不成立，bring 表示帶來，不表示維持。
・make：make 後面接受詞要用原形動詞（make it go），不能接 going。
【單字】consciously：有意識地、用心地。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "I",
     exp: `【理由】後面舉出 4 位數和 6 位數兩種代碼，所以是 various types of numbers（各種不同形式的數字）。空格後是複數名詞 types，前面需要形容詞。
【單字】convention：慣例、做法。digit：位數。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "C",
     exp: `【理由】後面說數字很難記，這是這種方法的缺點：disadvantage。
【單字】code：編號、代碼。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "J",
     exp: `【理由】後面說當時用委員會專家的女友或妻子命名，1979 年才加入男性名字，所以起初只有女性名字：female names。
【單字】name after：以…的名字命名。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "F",
     exp: `【理由】女性基於性別平等抗議的是原本的命名「做法」：naming practice。practice 是慣常的做法。
【單字】protest against：抗議。gender equality：性別平等。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "H",
     exp: `【理由】改用亞洲名字是為了提高亞洲人對颱風的警覺，raise awareness 是「提升意識」。to 後面接原形動詞。
【單字】awareness：意識、警覺。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "D",
     exp: `【理由】a name pool composed of 140 names 是「由 140 個名字組成的名稱庫」，composed of 表示「由…組成」。
【單字】pool：可供選用的一批。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "B",
     exp: `【理由】後半句說中國「喜歡」神明的名字，前面對照韓國和日本偏好動物名：favor 當動詞是「偏愛」。主詞是兩國，用原形。
【單字】preference：偏好。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "E",
     exp: `【理由】140 個名字依序用完後，會再從頭使用：they will be recycled（循環使用）。
【單字】in order：依序。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "A",
     exp: `【理由】成員國可以「要求」把名字刪除。request that ＋ 子句時，子句動詞用原形，所以是 be deleted。
【單字】delete：刪除。annual：年度的。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "G",
     exp: `【理由】名字被刪除後，用別的名字「取代」：be replaced with。後句的 deletion 是提示。
【單字】severe：嚴重的。bear：帶有。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "What’s the proper way of wearing the kilt?",
     opts: ["It should be worn with underwear underneath it.", "It should loosely fit on the body to be turned around.", "It should be long enough to cover the wearer’s knees.", "It should be wrapped across the front of the body two times."], ans: "D",
     exp: `【理由】第一段說布從一側圍起，繞過前面和後面，再一次橫過前面（across the front again），所以前面共包覆兩次。
【其他選項】
・「worn with underwear」：文章說內褲可依個人喜好（as one prefers），不是一定要穿。
・「loosely fit ... turned around」：文章說不應鬆到能輕易繞著身體轉。
・「cover the wearer's knees」：文章說通常只到膝蓋上方（just above the knees）。
【單字】overlapping：重疊的。buckle：用扣環扣住。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following is a correct description about setts?",
     opts: ["They were once symbols for different Scottish families.", "They were established by the government for business purposes.", "They represented different States and Provinces in the 19th century.", "They used to come in one general pattern for all individuals and institutions."], ans: "A",
     exp: `【理由】第二段說特定格紋和各個家族的連結可追溯數百年，可見格紋曾是不同蘇格蘭家族的標誌。
【其他選項】
・「established by the government」：為商業目的把格紋系統化的是織布公司，不是政府。
・「States and Provinces in the 19th century」：文章說「今天」也有州和省的格紋，19 世紀做的是織布公司的記錄整理。
・「one general pattern」：文章說不同家族有各自的格紋，通用格紋只是今天眾多種類之一。
【單字】be traced back：追溯到。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following items is [b]NOT[/b] typically worn with the kilt for decoration?",
     opts: ["A pin.", "A purse.", "A ruby apron.", "A silver knife."], ans: "C",
     exp: `【題意】下列哪一樣「通常不是」搭配 kilt 的裝飾品？
【理由】文章的 apron 是裙子前面重疊的布料本身，不是另外戴的裝飾，全文也沒提到紅寶石圍裙。
【其他選項】
・「A pin」：第三段說前面常別上頂端有家族標誌的裙針。
・「A purse」：sporran 在蓋爾語就是小袋或錢包，可搭配 kilt。
・「A silver knife」：小刀可搭配穿戴，有些用銀和寶石裝飾。
【單字】accessory：配件。ornamented：裝飾的。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "What is the purpose of this passage?",
     opts: ["To introduce a Scottish garment.", "To advertise a weaving pattern.", "To persuade men to wear kilts.", "To compare a skirt with a kilt."], ans: "A",
     exp: `【理由】全文說明這種服裝的穿法、格紋和配件，目的是介紹一種蘇格蘭服裝（garment）。
【其他選項】
・「advertise a weaving pattern」：格紋只是第二段的內容，文章也沒有推銷任何一種花色。
・「persuade men to wear kilts」：全文是客觀說明，沒有勸人去穿。
・「compare a skirt with a kilt」：kilt 本身就是一種裙子，文章沒有拿它和其他裙子比較。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "In which of the following places has Wesla Whitfield worked?",
     opts: ["A college.", "A hospital.", "A pizza parlor.", "A news agency."], ans: "C",
     exp: `【理由】第三段說她 18 歲時在披薩店（pizza parlor）當唱歌的女服務生。
【其他選項】
・「A college」：她在大學是讀古典音樂的學生，不是在那裡工作。
・「A hospital」：她是住院接受治療的病人。
・「A news agency」：寫專欄訪問她的是作者，她沒有在新聞機構工作。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "What does “[u][b]when that happens[/b][/u]” mean in the last paragraph?",
     opts: ["When Wesla is losing her mind.", "When Wesla is singing on the stage.", "When Wesla is going out in her wheelchair.", "When Wesla is watching other people dancing."], ans: "D",
     exp: `【理由】前一句說大家跳舞時她特別沮喪，因為她愛跳舞。that 指的就是看著別人跳舞的情況。
【其他選項】
・「losing her mind」：她認為失去心智才是真正的殘疾，但這和後面那句的 that 無關。
・「singing on the stage」：唱歌是她能做的事，不會讓她想離開。
・「going out in her wheelchair」：前文沒有提到坐輪椅外出讓她沮喪。
【單字】frustrated：沮喪的。remove oneself：離開現場。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following statements is true about Wesla Whitfield’s physical disability?",
     opts: ["It was caused by a traffic accident.", "It made her sad and depressed at first.", "It seriously affected her singing career.", "It happened when she was a college student."], ans: "B",
     exp: `【理由】她說一開始不願面對，憂鬱了一年，甚至試圖自殺，可見身體的殘疾起初讓她很難過、消沉。
【其他選項】
・「traffic accident」：原因是隨機槍擊（random shooting），不是車禍。
・「affected her singing career」：她仍是有名的爵士歌手，歌聲讓人忘了輪椅。
・「a college student」：事情發生在 29 歲，那時大學早已讀完。
【單字】paralyzed：癱瘓的。depression：憂鬱。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "What advice would Wesla most likely give other disabled people?",
     opts: ["Ignore what you have lost and make the best use of what you have.", "Be modest and hard-working to earn respect from other people.", "Acquire a skill so that you can still be successful and famous.", "Try to sing whenever you feel upset and depressed."], ans: "A",
     exp: `【理由】她說只失去走路能力，最重要的頭腦還在，要專注在自己做得到的事。所以會建議：別管失去的，善用擁有的。
【其他選項】
・「modest and hard-working」：文中說她謙虛、有毅力，但她給的想法不是靠這些贏得別人尊敬。
・「successful and famous」：她沒有把成名當成目標。
・「Try to sing」：唱歌是她個人的專長，她的重點是做自己能做的事，不是叫大家唱歌。
【單字】asset：資產。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "What is the passage mainly about?",
     opts: ["The different designs of forks.", "The spread of fork-aided cooking.", "The history of using forks for dining.", "The development of fork-related table manners."], ans: "C",
     exp: `【理由】全文按時間講叉子從廚房工具變成餐具、在各地流傳和改良的過程，主題是用叉子進食的歷史。
【其他選項】
・「different designs」：兩齒和四齒的設計只在部分段落提到，不是全文主軸。
・「fork-aided cooking」：叉子幫忙切肉只在開頭，之後講的都是用餐。
・「table manners」：文章講各地人接不接受叉子，沒有說明用叉子的禮儀規矩。
【單字】tine：叉齒。carve：切（肉）。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "By which route did the use of forks spread?",
     opts: ["Middle East→Greece→England→Italy→France", "Greece→Middle East→Italy→France→England", "Greece→Middle East→France→Italy→Germany", "Middle East→France→England→Italy→Germany"], ans: "B",
     exp: `【理由】依時間：希臘起源 → 7 世紀中東 → 11 世紀義大利 → 1533 年法國 → 1608 年英國。（中間經過拜占庭，是一位拜占庭的妻子把叉子帶到義大利。）
【其他選項】
・「Middle East→Greece→England」：起點應是希臘，不是中東；英國也是很晚才接觸。
・「Greece→Middle East→France→Italy」：順序顛倒，是先到義大利，再從義大利傳到法國。
・「Middle East→France→England→Italy」：少了起源地希臘，而且法國和英國的叉子是從義大利這條路來的。
【單字】Byzantium：拜占庭帝國。adopt：採用。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "How did forks become popular in England?",
     opts: ["Wealthy British were impressed by the design of forks.", "Wealthy British thought it awkward to use their hands to eat.", "Wealthy British gave special forks to the nobles as luxurious gifts.", "Wealthy British considered dining with forks a sign of social status."], ans: "D",
     exp: `【理由】第三段說富人漸漸接納叉子，當作社會地位的象徵（a symbol of their social status）。
【其他選項】
・「impressed by the design」：讓叉子受歡迎的是身分象徵，不是設計本身。
・「awkward to use their hands」：「用叉子很彆扭」是法國人的看法；英國人起初反而問，有手為什麼還要用叉子。
・「gifts」：文章說昂貴的叉子是用來讓客人印象深刻，沒有說拿去送貴族。
【單字】prized possession：珍藏品。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "Why were forks made into a curved shape?",
     opts: ["They could be used to scoop food as well.", "They looked more fashionable in this way.", "They were designed in this way for export to the US.", "They ensured the meat would not twist while being cut."], ans: "A",
     exp: `【理由】最後一段說彎齒可以當杓子舀食物（served as a scoop），用餐時不必一直換湯匙。
【其他選項】
・「more fashionable」：時尚指的是 17 世紀中用叉子吃飯這件事，不是彎齒的原因。
・「export to the US」：傳到美國是後來的事，彎齒最早在法國發展。
・「not twist while being cut」：防止肉扭動是早期廚房兩齒叉的功能。
【單字】scoop：杓子、舀。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "Why do some professional photographers [b]NOT[/b] like to take pictures of pets?",
     opts: ["Pets may not follow orders.", "Pets don’t want to be bothered.", "Pets may not like photographers.", "Pets seldom change their expressions."], ans: "A",
     exp: `【理由】第一段說很難讓寵物坐好、照指令表演，也就是不一定聽命令。
【其他選項】
・「don't want to be bothered」：文中提到吵醒寵物牠可能不高興，但這不是攝影師拒拍的理由。
・「not like photographers」：文章沒有說寵物討厭攝影師。
・「seldom change their expressions」：相反，文章說叫名字就能拍到不同表情。
【單字】command：指令。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "What is the use of a biscuit in taking pictures of a pet?",
     opts: ["To capture a cute look.", "To create a special atmosphere.", "To arouse the appetite of the pet.", "To keep the pet from looking at the camera."], ans: "A",
     exp: `【理由】把餅乾拿在相機上方，可以拍到牠渴望的眼神，朋友看了會覺得表情很可愛討喜。
【其他選項】
・「special atmosphere」：餅乾在鏡頭外，目的是引出表情，不是布置氣氛。
・「arouse the appetite」：引起食慾只是手段，拍照者要的是那個眼神。
・「keep the pet from looking at the camera」：餅乾就在相機上方，是要讓牠往鏡頭方向看。
【單字】longing：渴望的。appealing：吸引人的。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "What is the advantage of calling your pet’s name when taking a shot of it?",
     opts: ["To help your pet look its best.", "To make sure that your pet sits still.", "To keep your pet awake for a while.", "To catch a different expression of your pet."], ans: "D",
     exp: `【理由】第三段說叫名字後馬上拍，能得到寵物不一樣的表情。
【其他選項】
・「look its best」：拍到的可能是好奇，也可能是惱怒的表情，不保證是最好看的樣子。
・「sits still」：叫名字不能保證牠坐著不動。
・「awake for a while」：文中只提到把睡著的寵物叫醒會有惱怒表情，目的不是讓牠保持清醒。
【單字】snap：按快門拍攝。annoyance：惱怒。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "In what way is photographing zoo animals different from photographing pets?",
     opts: ["You need to have fast film.", "You need special equipment.", "You need to stay close to the animals.", "You need more time to watch and wait."], ans: "D",
     exp: `【理由】第四段說拍動物園動物需要多一點耐心，要等牠做出有趣的動作或移到好位置。
【其他選項】
・「fast film」：高感度底片是拍寵物快照時提到的。
・「special equipment」：文章沒有說需要特殊器材。
・「stay close」：相反，文章叫人不要太靠近籠子。
【單字】patience：耐心。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
近年來，許多臺灣製作的影片已經受到國際的重視。`,
     sol: `In recent years, many films made in Taiwan have received international attention.
也可以寫：Recently／Over the past few years／In the past few years／In the last few years；a great number of／a lot of；Taiwan-produced movies／Taiwan-made films／movies produced in Taiwan；have attracted／gained／obtained／drawn／won；global／worldwide attention；have been internationally recognized`,
     exp: `【重點】
・近年來：in recent years / recently / over the past few years。這類時間詞搭配現在完成式。
・臺灣製作的影片：films made in Taiwan / Taiwan-made movies，用過去分詞表示「被製作的」。
・已經受到：have received / attracted / gained，主詞是複數，用 have。
・國際的重視：international attention，也可寫 have been internationally recognized。attention 在這裡不可數。
【給分】每題 4 分，各部分各占 1 分，每個錯誤扣 0.5 分；相同拼字錯誤只扣一次；句首未大寫或標點不妥各扣 0.5 分，只扣一次。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
拍攝這些電影的地點也成為熱門的觀光景點。`,
     sol: `The locations where these movies were shot have become popular tourist attractions.
也可以寫：places；in which；films；made；hot；sightseeing；spots／sites
（大考中心的參考句沒有寫出「也」；加上 also，寫成 have also become，意思更完整。）`,
     exp: `【重點】
・拍攝這些電影的地點：the locations / places where these movies were shot。用關係子句修飾「地點」，shoot 的過去分詞是 shot。
・也成為：have become，最好加上 also，把「也」譯出來。
・熱門的：popular / hot。
・觀光景點：tourist attractions / spots / sites。
・主詞的中心是複數的 locations，動詞用 have，不要受子句裡的動詞影響。
【給分】每題 4 分，各部分各占 1 分，每個錯誤扣 0.5 分；相同拼字錯誤只扣一次；句首未大寫或標點不妥各扣 0.5 分，只扣一次。`}
  ]
});
