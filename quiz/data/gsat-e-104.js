// 學科能力測驗 英文 104 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-104", name: "104 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["D", "C", "C", "B", "D", "A", "D", "A", "C", "B", "C", "B", "C", "B", "A", "A", "B", "A", "B", "C", "D", "C", "B", "D", "A", "D", "B", "A", "C", "A", "C", "D", "H", "I", "A", "E", "J", "G", "F", "B", "B", "B", "D", "C", "C", "C", "A", "A", "A", "B", "C", "C", "D", "C", "C", "B"],
  passages: {
    "16-20": {title: "太極拳的好處", text: `Tai Chi Chuan is a type of ancient Chinese martial art. People __16__ Tai Chi mainly for its health benefits. This centuries-old Chinese mind-body exercise is now gaining popularity in the United States.
The most familiar aspect of Tai Chi Chuan is the hand form, which is a series of slow-flowing movements with poetic names __17__ “dragons stirring up the wind” and “wave hands like clouds.” These movements, forming an exercise system, __18__ one to effortlessly experience the vital life force, or the Qi energy, in one’s body.
Tai Chi Chuan is not only a physical but also a __19__ exercise. Psychologically, this exercise may increase communication between the body and the mind and enable one to deal with other people more effectively. It __20__ stress and creates calmness and confidence. Relaxation and a feeling of joy are among the first noticeable differences in a Tai Chi student.`,
      tr: "太極拳是中國古老的武術，人們主要為了健康而練，現在在美國也越來越受歡迎。最為人熟悉的是拳架，由一連串緩慢流暢、名稱富有詩意的動作組成，能讓人輕鬆感受體內的「氣」。它不只是身體運動，也是心理運動：增進身心溝通、幫助人際相處、減輕壓力，帶來平靜與自信。"},
    "21-25": {title: "象徵好運或厄運的鳥", text: "Much like the dove and robin, the bluebird is considered a very lucky sign in most cultures, particularly when seen in the spring. __21__, a woodpecker, when seen near the home, is regarded as a good sign. In contrast, the peacock is not __22__ seen as lucky. In places like India, the peacock is considered lucky because the great many “eyes” on its feathers are said to alert it to __23__ evil. Peacocks are also highly valued in China and Japan, where they are kept as symbols by the ruling families to __24__ their status and wealth. However, the peacock receives only scorn from the rest of the world. The feathers of peacocks are considered the most __25__ part of the bird because the eye-shaped markings on them are associated with “evil eyes.” To bring the evil eye into the home is thus believed to invite trouble and sorrow.",
      tr: "藍鳥在多數文化裡是吉兆，啄木鳥出現在家附近也一樣。孔雀則不是到處都受歡迎：印度認為牠羽毛上的許多「眼睛」能讓牠警覺邪惡；中國和日本的統治家族飼養孔雀來象徵地位和財富；但世界其他地方卻看不起牠，認為羽毛上像眼睛的花紋和「邪惡之眼」有關，帶進家裡會招來麻煩和悲傷。"},
    "26-30": {title: "樹木提供的食物與蘋果", text: `Nutritional products that can be collected from trees include fruits, nuts, seeds, leaves, and bark. Tree products have been an important part of diets for thousands of years, from early humans __26__ fruits and nuts to the first cultivation of important trees, such as mango and apple.
The apple is one of the world’s most cultivated fruit trees, __27__ over 7,000 different kinds in existence. Despite their great __28__, however, most domesticated apples can be traced back to a common ancestor, the wild apple of Central Asia, [i]Malus sieversii[/i]. Apples have been grown for thousands of years in Asia and Europe, and __29__ to North America by European colonists in the 17[sup]th[/sup] century. Today, apples are __30__ eaten the world over and form the basis for multi-million dollar industries. In 2005, at least 55 million tons of apples were grown worldwide, which generated a value of about $10 billion.`,
      tr: "樹木能提供水果、堅果、種子、葉子和樹皮，幾千年來一直是飲食的重要部分。蘋果是世界上栽培最多的果樹之一，品種超過七千種，但多數栽培種都可追溯到中亞的野生蘋果。蘋果在亞洲和歐洲種了幾千年，十七世紀由歐洲移民帶到北美。如今全世界的人經常吃蘋果，它也支撐起龐大的產業。"},
    "31-40": {title: "迴紋針的故事", text: `A paperclip, made of steel wire bent into a hooped shape, is an instrument used to hold sheets of paper together. This common __31__ is a wonder of simplicity and function. But where did this simple, cheap, and indispensable invention come from?
In the late 19[sup]th[/sup] century, the most common way to hold papers together was by using a pin. Although the pin was an inexpensive tool and was easily __32__, it would leave holes in the paper. Later, as steel wire became more common, inventors began to notice its elastic feature. With this feature, it could be stretched and __33__ various clip-like objects. In the years just prior to 1900, quite a few paperclip designs emerged. The name most frequently __34__ the paperclip invention is Johan Vaaler, a Norwegian inventor. However, Vaaler’s clips were not the same as the paperclips currently in use. Specifically, they did not have the interior loop we see today. The __35__ looped design was invented by Gem Manufacturing Ltd. in England. This clip is therefore sometimes __36__ the Gem clip.
Because of Vaaler, the paperclip played an important __37__ role in Norway. During World War II, Norway was occupied by the Nazis. Norwegians were prohibited from wearing any __38__ of their national unity, such as buttons with the initials of their king. Thus, in __39__, they started wearing paperclips to show their solidarity. The reason for doing this was simple: Paperclips were a Norwegian invention whose original function was to bind together. After the war, a giant paperclip statue was erected in Oslo to __40__ Vaaler—even though his design was never actually manufactured.`,
      bank: ["familiar", "honor", "device", "removable", "known as", "protest", "symbol", "twisted into", "associated with", "historical"],
      tr: "迴紋針是簡單又實用的常見文具。十九世紀末人們多用大頭針固定紙張，但會留下針孔；後來鋼絲普及，發明家利用它的彈性做出各種夾子。最常和迴紋針發明連在一起的人是挪威人 Vaaler，不過他的設計沒有現在常見的內圈，這種款式是英國 Gem 公司發明的。二戰時挪威被納粹占領，人民不能配戴象徵團結的物品，就改別迴紋針表達抗議與團結；戰後奧斯陸立了巨型迴紋針雕像紀念 Vaaler。"},
    "41-44": {title: "泰武國小古謠傳唱隊", text: `In 2009, the Taiwu Elementary School Folk Singers were invited to perform in Belgium, France, Germany, and Luxemburg. In 2011, they were voted as one of the world’s top five performance groups by audiences of Japan Broadcasting Corporation’s Amazing Voice program.
Recalling the group’s first tour in Europe, Camake Valaule, a physical education teacher and the founder of the Taiwu Elementary School Folk Singers, admitted that he felt very nervous. He was worried that the audience would fall asleep since most of the 75-minute performance was a cappella, that is, singing without instrumental sound. Surprisingly, the audience listened with full focus and high spirits. Camake said, “They told me afterward that through our performance, they had a vision of our country, our village, without having to visit it. This experience greatly boosted our confidence.”
According to Camake Valaule, singing traditional ballads has helped students and their parents to re-understand their culture. “It used to be that the only ones who could sing these songs were tribal elders aged between 50 and 60. Now with the children performing the pieces, parents are beginning to ask, ‘Why do we not know how to sing these ballads?’ Many times nowadays, it is the children who teach the songs to their parents, putting back [b]the pieces of a blurred memory[/b].”
Winning international fame, however, was neither the original intention nor the main reason why Camake founded the group in 2006. The most important thing was to make children understand why they sing these songs and to preserve and pass on their culture. Referring to the relocation of Taiwu Elementary School and Taiwu Village following Typhoon Morakot in August 2009, Camake said, “We could not take the forest or our houses in the mountains with us; but we were able to bring our culture along. As long as the children are willing to sing, I will always be there for them, singing with them and leading them to experience the meaning of the ballads.”`,
      tr: "泰武國小古謠傳唱隊 2009 年受邀到歐洲演出，2011 年被日本放送協會節目的觀眾票選為全球前五名的表演團體。創辦人是體育老師 Camake Valaule，第一次歐洲巡演時他很擔心無伴奏演唱會讓觀眾睡著，結果觀眾聽得很投入。傳唱古謠讓學生和家長重新認識自己的文化，常常是孩子反過來教父母唱。他創團的目的是保存與傳承文化；莫拉克颱風後學校和部落遷村，他說帶不走山林和房子，但帶得走文化。"},
    "45-48": {title: "過度醫療的問題", text: `When it comes to medical care, many patients and doctors believe “more is better.” But what they do not realize is that overtreatment—too many scans, too many blood tests, too many procedures—may pose harm. Sometimes a test leads you down a path to more and more testing, some of which may be invasive, or to treatment for things that should be left alone.
Terrence Power, for example, complained that after his wife learned she had Wegener’s disease, an uncommon disorder of the immune system, they found it difficult to refuse testing recommended by her physician. The doctor insisted on office visits every three weeks, even when she was feeling well. He frequently ordered blood tests and X-rays, and repeatedly referred her to specialists for even minor complaints. Even when tests came back negative, more were ordered, and she was hospitalized as a precaution when she developed a cold. She had as many as 25 doctor visits during one six-month period. The couple was spending about $30,000 a year for her care.
After several years of physical suffering and near financial ruin from the medical costs, the couple began questioning the treatment after consulting with other patients in online support groups. “It’s a really hard thing to determine when [b]they[/b]’ve crossed the line,” Mr. Power said. “You think she’s getting the best care in the world, but after a while you start to wonder: What is the objective?” Mr. Power then spoke with his own primary care doctor, who advised him to find a new specialist to oversee Mrs. Power’s care. Under the new doctor’s care, the regular testing stopped and Mrs. Power’s condition stabilized. Now she sees the doctor only four or five times a year.`,
      tr: "很多病人和醫師認為醫療「越多越好」，但過多的掃描、抽血和處置可能造成傷害。例如 Power 太太得知自己患有少見的免疫系統疾病後，難以拒絕醫師建議的檢查：每三週回診、頻繁抽血和照 X 光、小毛病也轉介專科，半年看診多達 25 次，一年花約三萬美元。幾年後身心與經濟都快撐不住，夫妻開始質疑；換了新的專科醫師後停止例行檢查，病情穩定，現在一年只看四、五次。"},
    "49-52": {title: "攝影家 Henri Cartier-Bresson", text: `Henri Cartier-Bresson (1908–2004) is one of the most original and influential figures in the history of photography. His humane, spontaneous photographs helped establish photojournalism as an art form.
Cartier-Bresson’s family was wealthy—his father made a fortune as a textile manufacturer—but Cartier-Bresson later joked that due to his parents’ frugal ways, it often seemed as though his family was poor.
Educated in Paris, Cartier-Bresson developed an early love for literature and the arts. As a teenager, Cartier-Bresson rebelled against his parents’ formal ways of education. In his early adulthood, he even drifted toward communism. But it was art that remained at the center of his life.
Cartier-Bresson traveled to Africa in 1931 to hunt antelope and boar. And Africa fueled another interest in him: photography. He then wandered around the world with his camera, using a handheld camera to catch images from fleeting moments of everyday life.
Not long after World War II, Cartier-Bresson traveled east, spending considerable time in India, where he met and photographed Gandhi shortly before his assassination in 1948. Cartier-Bresson’s subsequent work to document Gandhi’s death and its immediate impact on the country became one of [i]Life Magazine[/i]’s most prized photo essays.
Cartier-Bresson’s approach to photography remained much the same throughout his life. He made clear his dislike of images that had been improved by artificial light, darkroom effects, and even cropping. The naturalist in Cartier-Bresson believed that all editing should be done when the photo is taken. In 1952, his first book, [i]The Decisive Moment[/i], a rich collection of his work spanning two decades, was published. “There is nothing in this world that does not have a decisive moment,” he said.
In 1968, he began to turn away from photography and returned to his passion for drawing and painting.`,
      tr: "Henri Cartier-Bresson 是攝影史上極具影響力的人物，幫助新聞攝影成為一種藝術。他家境富裕但父母節儉；從小熱愛文學藝術。1931 年到非洲打獵時迷上攝影，之後帶著手持相機到世界各地捕捉日常生活的瞬間。二戰後到印度，在甘地遇刺前不久拍過他，之後記錄甘地之死及其影響。他不喜歡事後修飾照片，認為取捨應在按快門時完成。1968 年起逐漸轉回素描和繪畫。"},
    "53-56": {title: "久坐對健康的危害", text: `You’ve most likely heard the news by now: A car-commuting, desk-bound, TV-watching lifestyle can be harmful to our health. All the time that we spend rooted in the chair is linked to increased risks of so many deadly diseases that experts have named this modern-day health epidemic the “sitting disease.”
Sitting for too long slows down the body’s metabolism and the way enzymes break down our fat reserves, raising both blood sugar levels and blood pressure. Small amounts of regular activity, even just standing and moving around, throughout the day is enough to bring the increased levels back down. And those small amounts of activity add up—30 minutes of light activity in two or three-minute bursts can be just as effective as a half-hour block of exercise. But without that activity, blood sugar levels and blood pressure keep creeping up, steadily damaging the inside of the arteries and increasing the risk of diabetes, heart disease, stroke, and other serious diseases. In essence, fundamental changes in biology occur if you sit for too long.
But wait, you’re a runner. You needn’t worry about the harm of a [b]sedentary[/b] lifestyle because you exercise regularly, right? Well, not so fast. Recent studies show that people spend an average of 64 hours a week sitting, whether or not they exercise 150 minutes a week as recommended by World Health Organization (WHO). Regular exercisers, furthermore, are found to be about 30 percent less active on days when they exercise. Overall, most people simply aren’t exercising or moving around enough to counteract all the harm that can result from sitting nine hours or more a day.
Scared straight out of your chair? Good. The remedy is as simple as standing up and taking activity breaks.`,
      tr: "開車通勤、整天坐辦公桌、看電視的生活有害健康，專家稱之為「久坐病」。久坐讓代謝變慢、血糖和血壓上升；一天中不時站起來動一動就能讓數值降回來，分成兩三分鐘的輕度活動累積 30 分鐘，效果可比一次運動半小時。即使有規律運動的人也不能放心，因為一週坐著的時間一樣很長，運動日的其他活動反而更少。解決方法很簡單：站起來、休息時活動一下。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "Nowadays many companies adopt a ______ work schedule which allows their employees to decide when to arrive at work—from as early as 6 a.m. to as late as 11 a.m.",
     opts: ["relative", "severe", "primitive", "flexible"], ans: "D",
     exp: `【題意】許多公司採用 ____ 上班時間制，員工可以自己決定幾點到公司。
【理由】最早六點、最晚十一點到都可以，代表時間有彈性。flexible work schedule 就是「彈性工時」。
【其他選項】relative 相對的；severe 嚴重的、嚴厲的；primitive 原始的。
【單字】adopt：採用。employee：員工。`},
    // 2
    {sec: "詞彙題", q: "To teach children right from wrong, some parents will ______ their children when they behave well and punish them when they misbehave.",
     opts: ["settle", "declare", "reward", "neglect"], ans: "C",
     exp: `【題意】為了教孩子分辨對錯，有些父母在孩子表現好時 ____ 他們，不乖時處罰他們。
【理由】空格和後面的 punish（處罰）相對，所以是 reward（獎勵）。
【其他選項】settle 解決、定居；declare 宣布；neglect 忽視。
【單字】behave：表現、守規矩。misbehave：行為不當。`},
    // 3
    {sec: "詞彙題", q: "To stick to a tight budget, Robert bought a more ______ LED TV instead of a fancy, expensive 3D TV.",
     opts: ["technical", "significant", "affordable", "expressive"], ans: "C",
     exp: `【題意】為了不超出很緊的預算，Robert 買了一臺比較 ____ 的 LED 電視，而不是昂貴的 3D 電視。
【理由】預算有限，買的是負擔得起的東西。affordable 表示「價格負擔得起的」，和 expensive 相對。
【其他選項】technical 技術上的；significant 重要的；expressive 富有表情的、善於表達的。
【單字】stick to：遵守。budget：預算。`},
    // 4
    {sec: "詞彙題", q: "David’s new book made it to the best-seller list because of its beautiful ______ and amusing stories.",
     opts: ["operations", "illustrations", "engagements", "accomplishments"], ans: "B",
     exp: `【題意】David 的新書因為有漂亮的 ____ 和有趣的故事而登上暢銷榜。
【理由】書裡能用「漂亮」形容、又和故事並列的，是插圖 illustrations。
【其他選項】operations 操作、手術；engagements 訂婚、約定；accomplishments 成就。
【單字】best-seller：暢銷書。amusing：有趣的。`},
    // 5
    {sec: "詞彙題", q: "The airport was closed because of the snowstorm, and our ______ for Paris had to be delayed until the following day.",
     opts: ["movement", "registration", "tendency", "departure"], ans: "D",
     exp: `【題意】機場因暴風雪關閉，我們前往巴黎的 ____ 只好延到隔天。
【理由】機場關閉，飛機無法起飛，延後的是出發 departure。
【其他選項】movement 移動、運動；registration 註冊、登記；tendency 傾向。
【單字】snowstorm：暴風雪。delay：延後。`},
    // 6
    {sec: "詞彙題", q: "The moment the students felt the earthquake, they ran ______ out of the classroom to an open area outside.",
     opts: ["swiftly", "nearly", "loosely", "formally"], ans: "A",
     exp: `【題意】學生一感覺到地震，就 ____ 跑出教室到空曠處。
【理由】地震時要趕快避難，swiftly 是「迅速地」。
【其他選項】nearly 幾乎；loosely 鬆散地；formally 正式地。
【單字】the moment：一…就…。`},
    // 7
    {sec: "詞彙題", q: "The ______ capacity of this elevator is 400 kilograms. For safety reasons, it shouldn’t be overloaded.",
     opts: ["delicate", "automatic", "essential", "maximum"], ans: "D",
     exp: `【題意】這部電梯的 ____ 載重量是四百公斤，為了安全不可超載。
【理由】不能超過的上限就是 maximum（最大的），maximum capacity 是「最大容量、最大載重」。
【其他選項】delicate 精緻的、脆弱的；automatic 自動的；essential 必要的。
【單字】capacity：容量。overload：超載。`},
    // 8
    {sec: "詞彙題", q: "An open display of ______ behavior between men and women, such as hugging and kissing, is not allowed in some conservative societies.",
     opts: ["intimate", "ashamed", "earnest", "urgent"], ans: "A",
     exp: `【題意】有些保守的社會不允許男女公開做出 ____ 行為，例如擁抱和親吻。
【理由】擁抱和親吻屬於親密行為，intimate 就是「親密的」。
【其他選項】ashamed 感到羞愧的；earnest 認真誠懇的；urgent 緊急的。
【單字】display：展現。conservative：保守的。`},
    // 9
    {sec: "詞彙題", q: "When taking medicine, we should read the instructions on the ______ carefully because they provide important information such as how and when to take it.",
     opts: ["medals", "quotes", "labels", "recipes"], ans: "C",
     exp: `【題意】吃藥時應仔細看 ____ 上的說明，因為上面寫著服用方式和時間。
【理由】藥袋、藥瓶上寫用法的是標籤 labels。
【其他選項】medals 獎牌；quotes 引文、報價；recipes 食譜。注意 recipe 和藥的處方 prescription 不同。
【單字】instructions：使用說明。`},
    // 10
    {sec: "詞彙題", q: "The angry passengers argued ______ with the airline staff because their flight was cancelled without any reason.",
     opts: ["evidently", "furiously", "obediently", "suspiciously"], ans: "B",
     exp: `【題意】航班無故取消，生氣的乘客 ____ 和航空公司人員爭論。
【理由】主詞是 angry passengers，爭吵時的態度是 furiously（憤怒地、激烈地）。
【其他選項】evidently 顯然地；obediently 順從地；suspiciously 懷疑地。
【單字】passenger：乘客。staff：工作人員。`},
    // 11
    {sec: "詞彙題", q: "To ______ the new product, the company offered some free samples before they officially launched it.",
     opts: ["contribute", "impress", "promote", "estimate"], ans: "C",
     exp: `【題意】為了 ____ 新產品，公司在正式上市前發送免費試用品。
【理由】送試用品是為了宣傳、促銷，也就是 promote。
【其他選項】contribute 貢獻；impress 使人印象深刻，受詞通常是人；estimate 估計。
【單字】sample：試用品。launch：推出上市。`},
    // 12
    {sec: "詞彙題", q: "I was worried about my first overseas trip, but my father ______ me that he would help plan the trip so that nothing would go wrong.",
     opts: ["rescued", "assured", "inspired", "conveyed"], ans: "B",
     exp: `【題意】我很擔心第一次出國旅行，但爸爸向我 ____ 他會幫忙規畫，讓一切順利。
【理由】assure 人 that… 是「向某人保證…」，用來讓對方放心。
【其他選項】rescued 拯救；inspired 鼓舞、啟發；conveyed 傳達，通常接訊息或感受，不接「人 + that 子句」。
【單字】overseas：海外的。go wrong：出差錯。`},
    // 13
    {sec: "詞彙題", q: "The recent cooking oil scandals have led to calls for tougher ______ of sales of food products.",
     opts: ["tolerance", "guarantee", "regulation", "distribution"], ans: "C",
     exp: `【題意】最近的食用油醜聞，讓各界呼籲對食品銷售實施更嚴格的 ____。
【理由】出了食安醜聞，需要加強的是管制。tougher regulation 就是「更嚴格的管理」。
【其他選項】tolerance 容忍；guarantee 保證；distribution 配送、分布。
【單字】scandal：醜聞。call for：呼籲。`},
    // 14
    {sec: "詞彙題", q: "John should ______ more often with his friends and family after work, instead of staying in his room to play computer games.",
     opts: ["explore", "interact", "negotiate", "participate"], ans: "B",
     exp: `【題意】John 下班後應該多和親友 ____，不要老待在房間打電動。
【理由】interact with 人是「和某人互動」，和「獨自待在房間」相對。
【其他選項】explore 探索，直接接受詞；negotiate with 是談判，和親友相處用不到；participate 後面接 in，表示參加活動。
【單字】instead of：而不是。`},
    // 15
    {sec: "詞彙題", q: "To prevent the spread of the Ebola virus from West Africa to the rest of the world, many airports have begun Ebola ______ for passengers from the infected areas.",
     opts: ["screenings", "listings", "clippings", "blockings"], ans: "A",
     exp: `【題意】為防止伊波拉病毒從西非擴散，許多機場開始對疫區旅客做伊波拉 ____。
【理由】防疫時檢查旅客有沒有染病叫 screening（篩檢）。
【其他選項】listings 列表、名單；clippings 剪下的東西、剪報；blockings 阻擋，不是檢查旅客的說法。
【單字】spread：擴散。infected：受感染的。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["practice", "consult", "display", "manage"], ans: "A",
     exp: `【理由】practice 可指「練習、從事」某種運動或技藝，practice Tai Chi 就是打太極拳。
【其他選項】consult 請教、查閱；display 展示，和「主要為了健康」不合；manage 管理、設法做到。
【單字】martial art：武術。benefit：益處。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["from", "like", "between", "regarding"], ans: "B",
     exp: `【理由】後面舉出兩個動作名稱當例子，like 在這裡表示「像是」。
【其他選項】from 來自；between 在兩者之間；regarding 關於。這三個都不能用來舉例。
【單字】poetic：有詩意的。stir up：攪動。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["allow", "allows", "allowed", "allowing"], ans: "A",
     exp: `【理由】主詞是 These movements，forming an exercise system 只是插在中間的補充，句子還缺主要動詞。主詞是複數，用 allow。
【其他選項】allows 用於單數主詞（別被 system 誤導）；allowed 是過去式，全文用現在式說明一般事實；allowing 不能當主要動詞。
【單字】effortlessly：毫不費力地。vital：維持生命的。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["formal", "mental", "social", "global"], ans: "B",
     exp: `【理由】not only a physical but also a… 前後相對，下一句又以 Psychologically 開頭，可知是「心理的」mental。
【其他選項】formal 正式的；social 社交的，雖提到與人相處，但下一句的重點是身心之間；global 全球的。
【單字】psychologically：在心理方面。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["imposes", "offends", "reduces", "disturbs"], ans: "C",
     exp: `【理由】後面說它帶來平靜和自信，所以對壓力是「減少」reduces。
【其他選項】imposes 把（壓力等）加在別人身上，意思相反；offends 冒犯；disturbs 打擾。
【單字】calmness：平靜。noticeable：明顯的。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["Therefore", "Nevertheless", "Roughly", "Similarly"], ans: "D",
     exp: `【理由】前一句說藍鳥是吉兆，這句說啄木鳥也是好兆頭，兩者同類，用 Similarly（同樣地）。
【其他選項】Therefore 表示因果，啄木鳥好運並不是藍鳥造成的；Nevertheless 表示「儘管如此」，用在轉折；Roughly 大約。
【單字】sign：預兆。woodpecker：啄木鳥。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["officially", "mutually", "universally", "eventually"], ans: "C",
     exp: `【理由】下文說有些地方認為孔雀吉利、有些地方不喜歡，可知牠「並非各地一致」被看成好運。not universally 是部分否定。
【其他選項】officially 官方地；mutually 互相地；eventually 最後。這三個都和「各地看法不同」無關。
【單字】in contrast：相較之下。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["approach", "approaching", "approached", "be approaching"], ans: "B",
     exp: `【理由】alert 人 to + 名詞／動名詞，是「讓某人警覺到…」。這裡的 to 是介系詞，後接名詞片語 approaching evil（正在靠近的邪惡），其中 approaching 是修飾 evil 的現在分詞。
【其他選項】approach 原形會讓 to 變成不定詞，和 alert to 的用法不合；approached 表示「已被接近的」，意思不通；be approaching 是原形 be 開頭的動詞片語，不能放在介系詞 to 後面修飾 evil。
【單字】alert：使警覺。evil：邪惡。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["replace", "disguise", "distinguish", "represent"], ans: "D",
     exp: `【理由】統治家族養孔雀當作 symbols，作用是「代表」地位和財富，用 represent。
【其他選項】replace 取代；disguise 掩飾，和當象徵相反；distinguish 區分，不是「代表」的意思。
【單字】status：地位。ruling family：統治家族。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["unlucky", "illogical", "impossible", "unnecessary"], ans: "A",
     exp: `【理由】羽毛花紋和「邪惡之眼」有關，帶回家會招來不幸，所以羽毛被看成最「不吉利的」unlucky 部分。
【其他選項】illogical 不合邏輯的；impossible 不可能的；unnecessary 不必要的。這三個都和招來厄運無關。
【單字】scorn：輕蔑。sorrow：悲傷。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["to gather", "gather", "gathered", "gathering"], ans: "D",
     exp: `【理由】from A to B 中，A 是 early humans 加上修飾語。人類主動採集，用現在分詞 gathering（= who gathered），和後面的名詞片語 the first cultivation 相對應。
【其他選項】to gather 表示「將要、為了採集」，不合；gather 原形動詞不能直接接在名詞後修飾；gathered 表示「被採集」，人類變成被採的對象。
【單字】cultivation：栽培。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["all", "with", "around", "still"], ans: "B",
     exp: `【理由】with + 名詞 + 介系詞片語，可以補充說明主句：「有超過七千個品種存在」。
【其他選項】all、still 不能把後面的名詞片語接到句子上；around 是「大約」，和 over（超過）衝突，也無法連接。
【單字】in existence：現存的。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["variety", "harvest", "condition", "discovery"], ans: "A",
     exp: `【理由】前面說有七千多種，所以是「儘管種類繁多」，great variety 即多樣性。
【其他選項】harvest 收成；condition 狀況；discovery 發現。前文談的是品種多，這三個都接不上。
【單字】domesticated：人工馴化栽培的。ancestor：祖先。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["bring", "have brought", "were brought", "have been brought"], ans: "C",
     exp: `【理由】蘋果是「被帶到」北美，要用被動；句尾有過去時間 in the 17th century，用過去式 were brought。
【其他選項】bring、have brought 是主動，蘋果不會自己帶東西；have been brought 是現在完成式，不能和明確的過去時間 17th century 連用。
【單字】colonist：殖民者、移民。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["regularly", "particularly", "permanently", "barely"], ans: "A",
     exp: `【理由】後面說蘋果形成數百萬美元的產業，可知全世界的人「經常」吃，用 regularly。
【其他選項】particularly 尤其；permanently 永久地；barely 幾乎不，意思相反。
【單字】the world over：世界各地。generate：產生。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "C",
     exp: `【理由】This common ____ 是指前一句的 instrument（用具）。同義的名詞是 device。
【單字】instrument：器具。wonder：奇蹟、了不起的東西。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "D",
     exp: `【理由】大頭針便宜，又「可以輕易拔下」，只是會留下洞。was easily removable 表示容易取下。
【單字】inexpensive：便宜的。pin：大頭針。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "H",
     exp: `【理由】和 stretched 並列，描述鋼絲可以拉長、「扭成」各種像夾子的東西，用 twisted into。
【單字】elastic：有彈性的。emerge：出現。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "I",
     exp: `【理由】意思是「最常和迴紋針發明聯想在一起的名字」。the name (that is) associated with… 是分詞片語。
【單字】frequently：經常。prior to：在…之前。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "A",
     exp: `【理由】空格在 The 和 looped design 之間，指大家今天看慣的、有內圈的樣式，用 familiar（熟悉的）。
【單字】interior：內部的。loop：圈。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "E",
     exp: `【理由】因為是 Gem 公司發明的，所以這種夾子有時「被稱為」Gem clip，用 (is) known as。
【單字】therefore：因此。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "J",
     exp: `【理由】空格修飾 role。後面講的是二戰時期的事，所以是「重要的歷史角色」historical role。
【單字】role：角色。occupy：占領。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "G",
     exp: `【理由】納粹禁止挪威人配戴任何代表國家團結的「象徵物」symbol，例如印有國王姓名縮寫的鈕扣。
【單字】prohibit：禁止。initials：姓名首字母。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "F",
     exp: `【理由】象徵物被禁，人們改別迴紋針來對抗禁令。in protest 是「以示抗議」。
【單字】solidarity：團結一致。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "B",
     exp: `【理由】戰後立雕像是為了「向 Vaaler 致敬」，to honor 是紀念、表揚。
【單字】erect：豎立。manufacture：製造。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following is true about Taiwu Elementary School Folk Singers?",
     opts: ["The group was first established in 2009.", "The group was founded by a PE teacher.", "The singers usually sing popular folk songs.", "The singers learn to sing from their parents."], ans: "B",
     exp: `【題意】關於泰武國小古謠傳唱隊，何者正確？
【理由】第二段說 Camake Valaule 是體育老師（physical education teacher），也是創辦人。PE 就是體育課。
【其他選項】
・established in 2009：成立於 2006 年，2009 年是受邀到歐洲的年份。
・popular folk songs：他們唱的是傳統古謠（traditional ballads），不是流行民歌。
・learn to sing from their parents：文中說常常是孩子教父母唱。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "On his first trip to Europe, why did Camake think the audience might fall asleep?",
     opts: ["The average age of the audience was between fifty and sixty.", "Most of the performance was not accompanied by any instrument.", "Nobody could understand the language and the meaning of the songs.", "The audience could not visualize the theme sung by the school children."], ans: "B",
     exp: `【題意】第一次到歐洲時，Camake 為什麼覺得觀眾可能睡著？
【理由】75 分鐘的演出大部分是 a cappella，也就是沒有樂器伴奏。
【其他選項】
・between fifty and sixty：五、六十歲是以前會唱這些歌的部落長者，不是觀眾。
・Nobody could understand the language：文中沒有把語言當成他擔心的原因，他明說的是無伴奏。
・could not visualize the theme：觀眾事後反而說透過表演看見了他們的部落。
【單字】a cappella：無伴奏合唱。boost：提升。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "What does “[b]the pieces of a blurred memory[/b]” in the third paragraph most likely refer to?",
     opts: ["The children’s ignorance of their own culture.", "The fading memories about old tribal people.", "The broken pieces of knowledge taught at school.", "The parents’ vague understanding of their own tradition."], ans: "D",
     exp: `【題意】第三段的「模糊記憶的碎片」指什麼？
【理由】前面說父母開始問「我們怎麼不會唱」，現在由孩子教他們，把碎片拼回來。所以指父母對自己傳統模糊不全的認識。
【其他選項】
・children’s ignorance：是孩子在教父母，不清楚的不是孩子。
・memories about old tribal people：拼回的是歌謠代表的文化，不是關於長者本人的回憶。
・knowledge taught at school：句子談的是親子之間傳唱，和學校課業知識無關。
【單字】blurred：模糊的。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "What did Camake realize after the incident of Typhoon Morakot?",
     opts: ["The significance of the relocation of Taiwu Elementary School.", "The need to respect nature to avoid being destroyed by it.", "The importance of passing on the traditional culture.", "The consequence of building houses in the forest."], ans: "C",
     exp: `【題意】莫拉克颱風之後，Camake 體認到什麼？
【理由】他說山林和房子帶不走，但文化可以帶著走，只要孩子願意唱就會陪他們。重點是傳承傳統文化。
【其他選項】
・significance of the relocation：遷村只是背景，他沒有在講遷校本身的意義。
・respect nature：文中沒有提到要敬畏自然以免受害。
・building houses in the forest：提到山上的房子是說帶不走，不是在檢討蓋房子的後果。
【單字】relocation：遷移。preserve：保存。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "What is the main idea of this passage?",
     opts: ["Treatments do not always cause harmful side effects.", "Patients tend to believe more testing is better treatment.", "Too much medical care may not be beneficial to patients.", "Doctors generally recommend office visits that are necessary."], ans: "C",
     exp: `【題意】本文主旨是什麼？
【理由】第一段就說過度治療可能有害，後面用 Power 太太的經歷證明。也就是太多醫療未必對病人有益。
【其他選項】
・do not always cause harmful side effects：文章強調的是可能造成傷害，方向相反。
・Patients tend to believe more testing is better：這只是第一句提到的觀念，文章接著就在反駁它。
・office visits that are necessary：例子裡的醫師要求的回診遠多於需要。
【單字】overtreatment：過度治療。invasive：侵入性的。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following was a problem for Mrs. Power during her medical treatment?",
     opts: ["She had to be hospitalized for three weeks whenever she had a cold.", "She didn’t have any insurance, so she went broke because of her illness.", "When test results showed she was fine, her doctor still ordered more tests.", "Her doctor asked her to consult other specialists due to her constant complaints."], ans: "C",
     exp: `【題意】Power 太太治療期間遇到什麼問題？
【理由】第二段說 Even when tests came back negative, more were ordered。檢驗的 negative 是「沒有異常」，醫師仍繼續開檢查。
【其他選項】
・hospitalized for three weeks：三週是回診的間隔；感冒住院是預防措施，沒說住多久。
・didn’t have any insurance：全文沒有提到保險。
・due to her constant complaints：是醫師連小毛病也轉介，原因不是她一直抱怨。
【單字】refer：轉介。precaution：預防措施。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "Who does “[b]they[/b]” in the third paragraph most likely refer to?",
     opts: ["Physicians.", "Other patients.", "Mr. and Mrs. Power.", "The online support groups."], ans: "A",
     exp: `【題意】第三段的 they 最可能指誰？
【理由】「很難判斷 they 什麼時候越過了界線」，做過頭的是一直安排檢查和治療的醫師。
【其他選項】
・Other patients：其他病友是幫助他們起疑的人。
・Mr. and Mrs. Power：說話的人正是 Power 先生，他在判斷別人是否過頭。
・online support groups：網路互助團體只提供交流，沒有替她做治療。
【單字】cross the line：越界、做得太過分。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following best describes the author’s attitude toward medical tests?",
     opts: ["More tests than necessary are too much.", "Medical tests are essential for disease prevention.", "Many tests are needed for confirmation of diagnosis.", "Doctors’ interpretations of test results are seldom wrong."], ans: "A",
     exp: `【題意】作者對醫療檢查的態度是什麼？
【理由】作者不是反對檢查，而是認為超過需要的檢查就太多了，可能有害。
【其他選項】
・essential for disease prevention：作者沒有主張檢查是預防疾病的必要手段。
・needed for confirmation of diagnosis：例子中反覆檢查沒有帶來好處，停止後病情反而穩定。
・seldom wrong：全文沒有討論醫師判讀正不正確。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following best describes Cartier-Bresson’s family background?",
     opts: ["His family was rich but was very economical.", "His father went to Paris to open a textile factory.", "His wealthy family went bankrupt and became poor.", "His parents were very liberal in their ways of education."], ans: "A",
     exp: `【題意】哪一項最能描述他的家庭背景？
【理由】第二段說家裡很有錢（wealthy），但父母很節儉（frugal），讓他覺得好像很窮。
【其他選項】
・went to Paris to open a textile factory：父親是紡織業者，但到巴黎的事只提到兒子在那裡受教育。
・went bankrupt：沒有破產，「好像很窮」是節儉造成的玩笑話。
・very liberal：他反抗父母的是 formal（拘謹正式）的教育方式。
【單字】textile：紡織品。frugal：節儉的。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following is true about Cartier-Bresson’s career in photography?",
     opts: ["He devoted himself to photography all his life.", "He developed a passion for photography when he traveled to Africa.", "He quit photography right after the publication of [i]The Decisive Moment[/i].", "During World War II, he documented the everyday life of the Indian people."], ans: "B",
     exp: `【題意】關於他的攝影生涯，何者正確？
【理由】第四段說非洲點燃了他另一個興趣：攝影。
【其他選項】
・all his life：1968 年起他逐漸離開攝影，回去畫畫。
・right after the publication：書在 1952 年出版，1968 年才開始轉向，隔了十多年。
・During World War II：他是在二戰結束後不久才到印度。
【單字】fuel：激起。fleeting：稍縱即逝的。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "What significance did Cartier-Bresson have to Gandhi of India?",
     opts: ["He witnessed Gandhi’s assassination in 1948.", "He was the first photographer to take Gandhi’s photo.", "He used photos to document the effect of Gandhi’s death on India.", "His photos told the world who was guilty of assassinating Gandhi."], ans: "C",
     exp: `【題意】他對印度的甘地有什麼重要性？
【理由】第五段說他後續的作品記錄了甘地之死以及對印度的立即影響，成為《生活》雜誌備受珍視的攝影專題。
【其他選項】
・witnessed Gandhi’s assassination：文中說的是遇刺「前不久」拍過他，沒說親眼目睹。
・the first photographer：沒有說他是第一位。
・who was guilty：照片記錄的是影響，不是指認兇手。
【單字】assassination：暗殺。subsequent：後續的。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following is true about Cartier-Bresson’s approach to photography?",
     opts: ["He never waited for a decisive moment to shoot photos.", "He preferred to edit his images carefully in his darkroom.", "Most of his photos described things that happen every day.", "He experimented with different ways and settled on being a naturalist."], ans: "C",
     exp: `【題意】關於他的攝影手法，何者正確？
【理由】第四段說他用手持相機捕捉日常生活中稍縱即逝的瞬間，可知照片多是每天發生的事。
【其他選項】
・never waited for a decisive moment：他說世上萬物都有決定性的瞬間，書名也叫《決定性的瞬間》。
・edit his images carefully in his darkroom：他明白表示不喜歡暗房效果和裁切。
・experimented with different ways：文中說他的手法一生大致沒變。
【單字】crop：裁切照片。span：橫跨。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "What is the purpose of this passage?",
     opts: ["To point out the challenges of the modern lifestyle.", "To discuss how a modern epidemic may spread quickly.", "To explore the effects of regular exercise to our body.", "To explain the threat to our health from long hours of sitting."], ans: "D",
     exp: `【題意】本文的目的是什麼？
【理由】全文說明久坐如何傷害身體，最後叫讀者站起來活動，目的是說明長時間坐著對健康的威脅。
【其他選項】
・challenges of the modern lifestyle：範圍太大，文章只談久坐這一項。
・may spread quickly：epidemic 是比喻這個問題很普遍，沒有討論如何傳播。
・effects of regular exercise：運動只在第三段用來說明光靠它不夠。
【單字】epidemic：流行病。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "What does the word “[b]sedentary[/b]” in the third paragraph most likely mean?",
     opts: ["Modern.", "Risky.", "Inactive.", "Epidemic."], ans: "C",
     exp: `【題意】第三段的 sedentary 是什麼意思？
【理由】sedentary lifestyle 回指前面整天坐著的生活，意思是「久坐不動的」，最接近 inactive。
【其他選項】
・Modern：現代生活常久坐，但這個字本身不是「現代的」。
・Risky：有風險是久坐的結果（harm），不是字義。
・Epidemic：是流行病，前文用來比喻久坐問題。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "What is the best way to bring down high blood sugar level and blood pressure?",
     opts: ["Exercising for 150 minutes or more every week.", "Getting rid of the habit of car commuting and TV watching.", "Interrupting sitting time with light activity as often as possible.", "Standing or moving around for at least two or three minutes every day."], ans: "C",
     exp: `【題意】降低偏高的血糖和血壓，最好的方法是什麼？
【理由】第二段說整天不時有少量活動，即使只是站著和走動，就足以讓升高的數值降下來。也就是盡量常常用輕度活動打斷久坐。
【其他選項】
・150 minutes or more every week：第三段說即使達到這個量，仍然可能坐太久。
・car commuting and TV watching：光戒掉這兩件事，上班時仍可能一直坐著。
・two or three minutes every day：兩三分鐘是每一次活動的長度，例子是一天累積 30 分鐘。
【單字】metabolism：新陳代謝。interrupt：打斷。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "Which of the following may be inferred about those who do serious exercise?",
     opts: ["They often live longer than those who don’t exercise.", "They tend to stand or move around less on days they work out.", "They generally spend less time sitting than those who are inactive.", "They usually do not meet the standard of exercise recommended by WHO."], ans: "B",
     exp: `【題意】關於認真運動的人，可以推論出什麼？
【理由】第三段說規律運動者在有運動的日子，活動量大約少了三成，也就是那天比較少站起來走動。
【其他選項】
・live longer：全文沒有比較壽命。
・spend less time sitting：文中說不論有沒有達到運動建議量，每週平均都坐很久。
・do not meet the standard：文章沒有說運動的人通常達不到世界衛生組織的建議。
【單字】counteract：抵銷。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
一個成功的企業不應該把獲利當作最主要的目標。`,
     sol: `A successful business should not regard making profit as its primary goal.
可以換的寫法：enterprise；make profit its main goal；the most important objective
（大考中心這一年只公布評分原則、部分詞句的譯法和常見錯誤，整句由 Claude 寫成。）`,
     exp: `【重點】
・一個成功的企業：A successful business（或 enterprise）。「成功的」要用形容詞 successful。
・不應該：should not。
・把…當作…：regard A as B。
・獲利：making profit 或 profits。不要寫成 benefits（好處）。
・最主要的目標：its primary goal。most 和 main 不要疊在一起寫成 the most main goal。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分，相同的錯誤只扣一次。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
它應該負起社會責任，以增進大眾的福祉。`,
     sol: `It should take on its social responsibilities to enhance the well-being of the public.
可以換的寫法：enhance public well-being；enhance public welfare；enhance the welfare of the public
（大考中心這一年只公布評分原則、部分詞句的譯法和常見錯誤，整句由 Claude 寫成。）`,
     exp: `【重點】
・它：It，指前一句的企業。
・應該負起社會責任：should take on its social responsibilities，注意 responsibilities 的拼法。
・以增進：to enhance，用不定詞表示目的。
・大眾的福祉：the well-being of the public，也可以寫 public welfare。「福祉」不是 benefits。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分，相同的錯誤只扣一次。`}
  ]
});
