// 二技統測共同科目 英文 111 學年度，50 題。題目和答案出自技專校院入學測驗中心 https://web1.tcte.edu.tw/EXAM/111_2y/
// 詳解（exp）、文章標題（title）和翻譯（tr）由 Claude 撰寫。文字標記見 app.js 的 rich()
// key 是官方標準答案，tools/check-bank.ps1 會拿來核對每題的 ans；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "tongce", group: "tongce-e", groupName: "統測英文",
  id: "tongce-e-111", name: "111 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: "DACBDACBCDCCBADBDACBADADBBDACABADCBCACBDDBCACADCDB",
  passages: {
    "26-30": {title: "哪一種睡姿最好？", text: "All of us have our preferred sleeping positions. How about yours? You might be __①__ to know that the way you sleep can affect your health. As a matter of fact, every sleeping position has its __②__ and cons, but many researchers say that sleeping on your back is the best. Side-sleeping may result in premature wrinkles and cause stiff neck or shoulder pain. Stomach-sleeping, in the meantime, is viewed __③__ the worst position since it can lead to back and neck pain. __④__, sleeping on your back will protect your backbone and help relieve pain by lowering pressure on your joints and muscles. It can also reduce the existence of fine lines and wrinkles. __⑤__ sleeping on your side or stomach, when you sleep on the back, your face does not directly contact the pillow. As doctors point out, sleeping on the back is the best way to make us healthy.",
      tr: "每個人都有喜歡的睡姿。你可能會很驚訝，睡姿會影響健康。每種睡姿都有優點和缺點，但是很多研究人員說仰睡最好。側睡可能會讓皺紋提早出現，脖子僵硬或肩膀痛。趴睡被認為是最差的睡姿，會造成背痛和脖子痛。不過，仰睡能保護脊椎，減少關節和肌肉的壓力，減輕疼痛，也能減少細紋和皺紋，因為仰睡時，臉不會直接碰到枕頭。"},
    "31-35": {title: "過度捕撈，魚會被吃光", text: "Among various food sources, people enjoy seafood very much. About 3 billion people in the world depend on __①__ and farmed seafood as a primary source of protein. To fulfill human needs, the fishing industry has become a major economic activity. __②__, overfishing has become a serious problem as the speed that fish can reproduce is slower than that of it being caught by fishermen. According to a UN report, Asia will run __③__ fish by 2048 if we do not take the amount of fish we catch into account. Every decision that __④__ in markets and restaurants may impact the seafood demand. The Taiwanese government has already established a website for guiding people how to choose seafood and prevent the sea animals from exhaustion. __⑤__, consumers can consciously engage in ocean conservation. After all, no buying, no killing.",
      tr: "很多人喜歡吃海鮮，全世界大約有 30 億人把野生捕撈和養殖的海鮮當作主要的蛋白質來源。為了滿足需求，漁業成為重要的經濟活動。同時，過度捕撈也變成嚴重的問題，因為魚繁殖的速度比不上被抓的速度。聯合國的報告說，如果不注意捕魚的數量，亞洲到 2048 年就會沒有魚。我們在市場和餐廳做的每個決定，都可能影響海鮮的需求。台灣政府已經設立網站，教大家怎麼選海鮮，避免海洋動物被抓光。因此，消費者可以有意識地參與海洋保育。畢竟，沒有買賣，就沒有殺害。"},
    "36-40": {title: "韋伯太空望遠鏡", text: "Never wait to wonder! Ever since the Italian astronomer Galileo Galilei invented his first telescope in 1609, our human eyes have continued to pursue the mysteries of __①__ and galaxies. Aiming to trace the first light of the universe and search for life in space, the James Webb Space Telescope (JWST) __②__ launched into the orbit between the Sun and Earth on December 25, 2021. Chief scientists such as John Mather and James Garvin at the NASA Goddard Space Flight Center in Maryland have managed JWST’s development __③__ 1996. Shaped like a honeycomb, JWST is equipped with 18 hexagonal mirror segments fit __④__ together to observe the universe. We cannot wait to see what JWST __⑤__ discover in the upcoming ten years. So, how are we going to participate and become part of the JWST project? NASA invites us to show our love by using the images of JWST to create pieces of art.",
      tr: "1609 年義大利天文學家伽利略發明他的第一台望遠鏡以後，人類就一直探索星星和星系的奧祕。韋伯太空望遠鏡（JWST）在 2021 年 12 月 25 日發射，要尋找宇宙最早的光和太空中的生命。約翰．馬瑟、詹姆斯．加文等科學家從 1996 年開始負責它的開發。它的形狀像蜂窩，有 18 片六邊形的鏡子，完美地拼在一起，用來觀察宇宙。我們等不及要看它未來十年會發現什麼。NASA 也邀請大家用它拍的照片創作藝術。"},
    "41-45": {title: "空檔年的好處和壞處", text: `A gap year is traditionally described as a one-year break from a student’s education. In some western countries, it is common for high school or college graduates to take a gap year before going into college or after completing their undergraduate studies. During this time, students can engage in a variety of activities ranging from working or learning to volunteering or traveling. For example, some students travel to another country to learn a foreign language, take an adventurous journey, find employment, or work to save an endangered species during their gap year.
Supporters of the gap year believe that the one-year leave provides students with perfect opportunities to explore the real world and expand their visions. In addition, with such a productive year of personal life experiences, these gap-year students will be able to further develop their resumes to benefit their future career search.
However, [b]opponents[/b] argue that one year away from school can lead to unsatisfactory academic progress because students treat it as an opportunity to take a break and have fun. Because some gap-year experiences like studying abroad or other academic learning programs can be quite expensive, financial concerns are often considered a major disadvantage of undertaking a gap year. Whether to take a gap-year leave, students will have to discuss with their teachers and parents.`,
      tr: "空檔年（gap year）是指學生暫停念書一年。在一些西方國家，高中或大學畢業生常常在升學前或畢業後休息一年，去工作、學習、當志工或旅行，例如到國外學語言、冒險、找工作，或幫忙保護瀕臨絕種的動物。支持的人認為，這一年能讓學生探索真實的世界、拓展視野，這些經驗也能讓履歷更好，對以後找工作有幫助。反對的人認為，離開學校一年，可能影響學業，因為學生會把它當成玩樂的機會；而且出國念書之類的活動很貴，錢也是很大的問題。要不要休息一年，學生要和老師、父母討論。"},
    "46-50": {title: "在室內種水果", text: `People living in Taiwan like to eat fruit. Seasonal fruits from all over the island are available in traditional markets and supermarkets. Farmers often need a lot of land to grow their fruits. However, some types of fruit do not require any outdoor space to grow your own fruit. You just need patience because it usually takes more than a year before you can enjoy lemons, avocados, or other delicious fruits when they are grown indoors.
Lemons, oranges, grapefruits, and limes are types of citrus fruit that can all be grown indoors. They will also give your home a citrus [b]aroma[/b] all year round. The process of planting such fruit is actually quite simple. You just need to rinse the seeds with water and plant them in damp soil, river sand, or special soil suitable for citrus fruits. Each seed should be placed in a pot. The young plants that have grown from the seeds should get enough light, but they should be protected from midday sun and dry air. The winter weather is also suitable for your citrus plants.
An avocado can be easily grown from its pit. You need to remove the flesh around the pit carefully, wash it gently, and then plant it in the soil. Alternatively, you can stick three toothpicks, 120 degrees apart into the middle of the seed and balance the pit in a cup of water without inserting it into the water completely. Once the plant has developed a root system in the water, take it out, and bury it in the soil. It will be better to keep the temperature at 18°C before the leaves come into bloom. Avocados love sunlight and heat, so place your avocado plant next to a sunny windowsill. The more light it gets, the better fruit it produces.`,
      tr: "台灣人喜歡吃水果。種水果通常需要很大的土地，但是有些水果可以種在室內，只是要有耐心，因為要一年以上才吃得到檸檬、酪梨等水果。檸檬、柳橙、葡萄柚和萊姆都是柑橘類，可以種在室內，還會讓家裡一整年都有香味。做法很簡單：把種子洗乾淨，種在濕的土、河沙或柑橘專用的土裡，一個盆子種一顆。小苗要有足夠的光，但是要避開中午的太陽和乾燥的空氣，冬天的天氣也適合柑橘。酪梨可以用果核種：把果肉小心清掉，輕輕洗乾淨，種在土裡；也可以插三根牙籤，架在一杯水上，不要全部泡進水裡，長出根後再種到土裡。長出葉子以前，溫度最好保持在 18 度。酪梨喜歡陽光和熱，要放在有太陽的窗邊，光線越多，果實越好。"}
  },
  questions: [
    // 1
    {sec: "字彙測驗", q: "Natural ____ such as coal, iron ore, and petroleum are very important to this nation’s economy.",
     opts: ["carpenters", "definitions", "proposals", "resources"], ans: "D",
     exp: `【題意】煤、鐵礦和石油這些天然資源，對這個國家的經濟非常重要。
【理由】後面舉的煤、鐵礦、石油都是 natural resources（天然資源）。
【其他選項】carpenter 木匠；definition 定義；proposal 提案。
【單字】coal：煤。iron ore：鐵礦。petroleum：石油。economy：經濟。`},
    // 2
    {sec: "字彙測驗", q: "I have ____ the current competitive price lists to this email and hope they meet your satisfaction.",
     opts: ["attached", "exhausted", "injured", "offended"], ans: "A",
     exp: `【題意】我把目前有競爭力的價格表附在這封信裡，希望您會滿意。
【理由】attach A to B 是「把 A 附在 B 裡」，寄電子郵件時常用。
【其他選項】exhausted 使筋疲力盡；injured 使受傷；offended 冒犯。
【單字】attach：附上。competitive：有競爭力的。price list：價格表。satisfaction：滿意。`},
    // 3
    {sec: "字彙測驗", q: "Before the students moved into the apartment, they had to ____ two months of rent with the landlord.",
     opts: ["breathe", "command", "deposit", "publish"], ans: "C",
     exp: `【題意】學生搬進公寓以前，要先付給房東兩個月的房租當押金。
【理由】deposit 是「付押金、存放」，租房子前要先付押金給房東。
【其他選項】breathe 呼吸；command 命令；publish 出版。
【單字】deposit：付押金、存錢。rent：房租。landlord：房東。`},
    // 4
    {sec: "字彙測驗", q: "If you find that gas is ____, it is important to phone the emergency number immediately to avoid explosion.",
     opts: ["gambling", "leaking", "peeling", "relaxing"], ans: "B",
     exp: `【題意】如果發現瓦斯外洩，一定要馬上打緊急電話，避免爆炸。
【理由】gas is leaking 是「瓦斯正在外洩」，後面的 explosion（爆炸）是線索。
【其他選項】gamble 賭博；peel 剝皮；relax 放鬆。
【單字】leak：漏出。emergency：緊急情況。explosion：爆炸。`},
    // 5
    {sec: "字彙測驗", q: "The student tried very hard and eventually ____ his shyness in delivering a speech in front of the class.",
     opts: ["awoke", "enforced", "inserted", "overcame"], ans: "D",
     exp: `【題意】這個學生很努力，最後克服了害羞，在全班面前演講。
【理由】overcame 是 overcome（克服）的過去式，overcome shyness 就是「克服害羞」。
【其他選項】awoke 醒來；enforced 執行（法律）；inserted 插入。
【單字】eventually：最後。shyness：害羞。deliver a speech：演講。`},
    // 6
    {sec: "字彙測驗", q: "Children often do not want to take medicine because they may dislike its ____ taste.",
     opts: ["bitter", "greedy", "humble", "silent"], ans: "A",
     exp: `【題意】小孩常常不想吃藥，因為不喜歡藥的苦味。
【理由】bitter 是「苦的」，藥通常是苦的。
【其他選項】greedy 貪心的；humble 謙虛的；silent 安靜的。都不能形容味道。
【單字】medicine：藥。taste：味道。dislike：不喜歡。`},
    // 7
    {sec: "字彙測驗", q: "In comparison with other students, Sherry is more ____ in that she puts in a lot of extra study time after class.",
     opts: ["ancient", "chilly", "diligent", "occasional"], ans: "C",
     exp: `【題意】和其他學生比起來，Sherry 更用功，因為她下課後多花很多時間讀書。
【理由】後面說她多花很多時間讀書，所以是 diligent（勤勞的、用功的）。
【其他選項】ancient 古老的；chilly 寒冷的；occasional 偶爾的。
【單字】in comparison with：和……相比。in that：因為。put in：投入（時間）。`},
    // 8
    {sec: "字彙測驗", q: "James is a man of ____; he never does anything that goes against his standard of good behavior.",
     opts: ["factory", "principle", "stomach", "whisper"], ans: "B",
     exp: `【題意】James 是有原則的人，不會做違反自己標準的事。
【理由】a man of principle 是「有原則的人」，後面的 standard（標準）是線索。
【其他選項】factory 工廠；stomach 胃；whisper 小聲說話。
【單字】principle：原則。go against：違反。standard：標準。behavior：行為。`},
    // 9
    {sec: "字彙測驗", q: "The professor ____ her points with tables and figures to provide visual aids for better understanding.",
     opts: ["divorced", "endangered", "illustrated", "trembled"], ans: "C",
     exp: `【題意】教授用表格和圖說明她的重點，讓大家看圖更容易懂。
【理由】illustrate 是「用圖或例子說明」，後面的 tables and figures（表格和圖）是線索。
【其他選項】divorced 離婚；endangered 使陷入危險；trembled 發抖。
【單字】table：表格。figure：圖。visual aid：視覺輔助。`},
    // 10
    {sec: "字彙測驗", q: "Sandy is a pet-lover and good at using different ____ to make her puppy do various tricks.",
     opts: ["alleys", "elections", "freezers", "gestures"], ans: "D",
     exp: `【題意】Sandy 很愛寵物，很會用不同的手勢，讓小狗做各種把戲。
【理由】gesture 是「手勢」，訓練小狗時常用手勢下命令。
【其他選項】alley 小巷；election 選舉；freezer 冷凍庫。
【單字】puppy：小狗。trick：把戲。various：各種的。`},
    // 11
    {sec: "字彙測驗", q: "When we travel abroad, it is necessary for the immigration officers to ____ the departure date on our passports.",
     opts: ["murder", "regret", "stamp", "waste"], ans: "C",
     exp: `【題意】出國旅行時，移民官要在護照上蓋離境日期的章。
【理由】stamp 在這裡是動詞，意思是「蓋章」，蓋在護照上。
【其他選項】murder 謀殺；regret 後悔；waste 浪費。
【單字】abroad：到國外。immigration officer：移民官。departure：離開、離境。passport：護照。`},
    // 12
    {sec: "字彙測驗", q: "According to medical research, most back pain can be relieved through exercise without ____.",
     opts: ["catalogue", "district", "surgery", "triumph"], ans: "C",
     exp: `【題意】醫學研究指出，大部分的背痛可以靠運動減輕，不用動手術。
【理由】without surgery 是「不用動手術」，和前面的運動對比。
【其他選項】catalogue 目錄；district 地區；triumph 勝利。
【單字】relieve：減輕。surgery：手術。medical：醫學的。`},
    // 13
    {sec: "字彙測驗", q: "On the first day of work, Oscar was told to treat all people in the workplace with ____ and respect.",
     opts: ["barrier", "courtesy", "fiction", "merchant"], ans: "B",
     exp: `【題意】上班第一天，公司告訴 Oscar，要用禮貌和尊重對待工作場所的每一個人。
【理由】courtesy 是「禮貌」，和後面的 respect（尊重）意思相近，用 and 連在一起。
【其他選項】barrier 障礙；fiction 小說、虛構；merchant 商人。
【單字】treat：對待。workplace：工作場所。respect：尊重。`},
    // 14
    {sec: "字彙測驗", q: "Ski resorts often use ____ snow to keep them open through the winter and early spring to extend their ski seasons.",
     opts: ["artificial", "brutal", "explosive", "fierce"], ans: "A",
     exp: `【題意】滑雪場常用人造雪，讓整個冬天和初春都能營業，延長滑雪季。
【理由】artificial 是「人造的」，天然的雪不夠時，會用人造雪。
【其他選項】brutal 殘忍的；explosive 爆炸性的；fierce 兇猛的。
【單字】resort：度假村。extend：延長。artificial：人造的。`},
    // 15
    {sec: "字彙測驗", q: "We will be more ____ and safer to wear bright-colored clothes when walking on the street at night.",
     opts: ["elderly", "gradual", "organic", "visible"], ans: "D",
     exp: `【題意】晚上走在街上時，穿亮色的衣服會更容易被看見，也更安全。
【理由】visible 是「看得見的」，亮色的衣服讓駕駛人看得到你，所以更安全。
【其他選項】elderly 年長的；gradual 逐漸的；organic 有機的。
【單字】bright-colored：亮色的。visible：看得見的。`},
    // 16
    {sec: "對話測驗", q: `Andy: Professor Lee, could I have a word with you?
Professor: Yes, of course. Andy, what’s on your mind?
Andy: Would it be all right if I leave class early today? I have a dentist appointment.
Professor: Andy, ____ Thanks for telling me.`,
     opts: ["you do have a class.", "that’s not a problem.", "I’ll be right with you.", "let me get this straight."], ans: "B",
     exp: `【題意】Andy 要看牙醫，問教授今天能不能早點離開。教授說「Andy，＿＿ 謝謝你告訴我。」
【理由】that’s not a problem.（沒問題。）表示答應，後面才說謝謝。
【其他選項】
・you do have a class.（你確實有課。）沒有回答可不可以。
・I’ll be right with you.（我馬上來。）是請對方等一下的話。
・let me get this straight.（讓我弄清楚。）是還沒聽懂、想確認時說的話。
【單字】have a word with：和……說幾句話。dentist：牙醫。appointment：預約。`},
    // 17
    {sec: "對話測驗", q: `Claire: I’m experiencing a culture shock.
Francis: Oh, really? I’m appreciating the dance steps native to the local culture.
Claire: ____ But I’m glad to see how passionate the dancers are in the music.
Francis: Guess what? We’re invited to the next slow dance.`,
     opts: ["I’m afraid you have a culture shock.", "We’re shocked to know our culture.", "You just came back from a wedding party.", "They’re different from those I'm familiar with."], ans: "D",
     exp: `【題意】Claire 說自己有文化衝擊。Francis 說他正在欣賞當地的舞步。Claire 說「＿＿ 但是我很高興看到跳舞的人這麼投入。」
【理由】They’re different from those I’m familiar with.（這些舞步和我熟悉的不一樣。）they 指舞步，後面用 but 說她高興的地方。
【其他選項】
・I’m afraid you have a culture shock.（恐怕你有文化衝擊。）有文化衝擊的是 Claire 自己。
・We’re shocked to know our culture.（我們很驚訝認識自己的文化。）他們談的是當地的文化，不是自己的。
・You just came back from a wedding party.（你剛從婚禮派對回來。）對話沒有提到婚禮。
【單字】culture shock：文化衝擊。appreciate：欣賞。native to：……特有的。passionate：熱情的。`},
    // 18
    {sec: "對話測驗", q: `Timothy: Jeremy is driving me to my job interview at the bank.
Angela: In that outfit? ____
Timothy: What would you recommend me to wear then?
Angela: If I were you, I’d wear a navy blue or gray suit with a white dress shirt and a tie.`,
     opts: ["Shouldn’t you change?", "Come on. It’s too late!", "Wish you get well soon!", "Wouldn’t you like to know?"], ans: "A",
     exp: `【題意】Timothy 要去銀行面試。Angela 說「穿這樣？＿＿」Timothy 問「那你建議我穿什麼？」
【理由】Shouldn’t you change?（你不換衣服嗎？）建議他換，所以他接著問該穿什麼。
【其他選項】
・Come on. It’s too late!（拜託，太晚了！）太晚了就不會再建議換衣服。
・Wish you get well soon!（祝你早日康復！）是對生病的人說的。
・Wouldn’t you like to know?（你很想知道吧？）是故意不告訴別人時說的。
【單字】outfit：整套衣服。recommend：建議。suit：西裝。navy blue：深藍色。`},
    // 19
    {sec: "對話測驗", q: `Staff: Good morning, sir. ____
Simon: My wife and I would like to walk along the beach collecting seashells and seaweeds.
Staff: Certainly, sir. January is a lovely season on our tropical island. May I suggest a candlelit dinner by the seashore?
Simon: Yes, please book a table for us at 7 p.m.`,
     opts: ["Would you care to join us for dinner?", "Would you like to upgrade to a superior double?", "How may I help you arrange today’s activities?", "How would you like to make a room reservation?"], ans: "C",
     exp: `【題意】飯店員工和 Simon 打招呼，說「＿＿」Simon 說他和太太想沿著海灘散步，撿貝殼和海草。
【理由】How may I help you arrange today’s activities?（今天的活動要我怎麼幫您安排？）Simon 回答的就是今天想做的事。
【其他選項】
・Would you care to join us for dinner?（您要和我們一起吃晚餐嗎？）晚餐是後面才談到的。
・Would you like to upgrade to a superior double?（您要升級到高級雙人房嗎？）他沒有回答房間的問題。
・How would you like to make a room reservation?（您想怎麼訂房？）他已經住在這裡了。
【單字】collect：收集。seashell：貝殼。candlelit：點蠟燭的。tropical：熱帶的。`},
    // 20
    {sec: "對話測驗", q: `Kevin: Hi, Laura. What’re you doing here?
Laura: Uh...I’m usually here on weekends. It’s my dad’s shop. So, you’re looking for a bike?
Kevin: Yeah. I’m thinking about getting some exercise instead of taking the bus all the time.
Laura: Well, you came to the right place. ____
Kevin: I don’t want a racer bike or a touring bike. Mostly, I’ll just be using it to get me back and forth from work.`,
     opts: ["Did you drive a racing car?", "Do you know what you’d like?", "What would you suggest that I buy?", "Where is the best place to buy a bike?"], ans: "B",
     exp: `【題意】Kevin 想買腳踏車。Laura 說「你來對地方了。＿＿」Kevin 說不要競賽車或旅行車，主要是上下班騎。
【理由】Do you know what you’d like?（你知道想要哪一種嗎？）Kevin 接著說明他想要的車。
【其他選項】
・Did you drive a racing car?（你開過賽車嗎？）和買腳踏車無關。
・What would you suggest that I buy?（你建議我買什麼？）這是客人問的話，Laura 是賣車的人。
・Where is the best place to buy a bike?（去哪裡買腳踏車最好？）Laura 剛說他來對地方了。
【單字】instead of：而不是。back and forth：來回。`},
    // 21
    {sec: "對話測驗", q: `Jennifer: Let’s have brunch together tomorrow.
Cathy: Sure. When would you like to meet?
Jennifer: How about 10 o’clock in the morning? ____
Cathy: No, I think we can get a nice table near the windows by 11 a.m.`,
     opts: ["Would that be too early?", "Would that be too long?", "How would you like to go?", "How do we reserve a table?"], ans: "A",
     exp: `【題意】Jennifer 約 Cathy 早上十點吃早午餐，問「＿＿」Cathy 說「不會，我想 11 點以前可以拿到靠窗的好位子。」
【理由】Would that be too early?（會太早嗎？）Cathy 用 No（不會）回答。
【其他選項】
・Would that be too long?（會太久嗎？）十點是時間點，不是一段時間。
・How would you like to go?（你想怎麼去？）不能用 No 回答。
・How do we reserve a table?（我們要怎麼訂位？）也不能用 No 回答。
【單字】brunch：早午餐。reserve：預訂。by：在……以前。`},
    // 22
    {sec: "對話測驗", q: `George: Sir, could you show me how to get to the library?
Jack: Sure! But the library is closed on Mondays.
George: That’s fine. ____
Jack: Alright, let me show you the way.`,
     opts: ["I just need to borrow the books I’ve reserved at the counter.", "I just want to apply for a membership card of the fitness center.", "I just want to copy some pages of the books for in-library use only.", "I just need to return these books to the book drop outside the library."], ans: "D",
     exp: `【題意】George 問圖書館怎麼走，Jack 說圖書館星期一不開。George 說「沒關係，＿＿」Jack 說「好，我帶你去。」
【理由】I just need to return these books to the book drop outside the library.（我只要把這些書還到圖書館外面的還書箱。）圖書館沒開也可以還書。
【其他選項】
・在櫃台拿預約的書：圖書館沒開，沒有人在櫃台。
・申請健身中心的會員卡：和圖書館無關。
・影印只能在館內看的書：沒開就進不去。
【單字】book drop：還書箱。counter：櫃台。in-library use：只能在館內使用。`},
    // 23
    {sec: "對話測驗", q: `Shawn: What’s playing at the cinema?
Vicky: You’re barking up the wrong tree.
Shawn: Do you never go to the movies?
Vicky: ____ It’s hard to believe, right? But that’s the case.`,
     opts: ["I’m afraid not.", "I’m a moviegoer.", "I like all sorts of films.", "I’m not a movie maker."], ans: "A",
     exp: `【題意】Shawn 問 Vicky 電影院在演什麼，她說他問錯人了。Shawn 問「你從來不看電影嗎？」Vicky 說「＿＿ 很難相信吧？但真的是這樣。」
【理由】I’m afraid not.（恐怕是不看。）回答從來不看電影，所以後面說很難相信。
【其他選項】
・I’m a moviegoer.（我很常看電影。）和「你問錯人了」矛盾。
・I like all sorts of films.（各種電影我都喜歡。）也矛盾。
・I’m not a movie maker.（我不是拍電影的人。）不拍電影很正常，不會很難相信。
【單字】bark up the wrong tree：問錯人、找錯方向。moviegoer：常看電影的人。that’s the case：事實就是這樣。`},
    // 24
    {sec: "對話測驗", q: `Max: I need you to help me arrange the annual meeting for next month.
May: No problem. Who’ll be coming and where should we have the meeting?
Max: You’ll need to talk to the manager and find out the details.
May: Sure! ____`,
     opts: ["The annual meeting has been put off till next year.", "The event won’t be able to bring in enough people.", "I find it challenging to rent a place for the camping.", "I’ll take care of everything for our company’s big event."], ans: "D",
     exp: `【題意】Max 請 May 幫忙安排下個月的年會，說細節要問經理。May 說「好！＿＿」
【理由】I’ll take care of everything for our company’s big event.（公司這場大活動，全部交給我。）她答應幫忙，所以這樣說。
【其他選項】
・The annual meeting has been put off till next year.（年會延到明年了。）年會是下個月，還在安排。
・The event won’t be able to bring in enough people.（這個活動沒辦法吸引足夠的人。）前面答應得很高興，不會這樣說。
・I find it challenging to rent a place for the camping.（我覺得租露營的場地很難。）談的是年會，不是露營。
【單字】arrange：安排。annual meeting：年會。put off：延期。`},
    // 25
    {sec: "對話測驗", q: `Tina: Did you get the email I forwarded to you this Monday?
Randy: Sorry, but I was too busy to check it. What was it about?
Tina: I just wanted to ask if you’d like to join our farewell party for Manager Lin.
Randy: Of course! ____ I’ll wish him a happy retirement!`,
     opts: ["Please check in.", "Please count me in.", "I retired after the party.", "I prepared a farewell dinner."], ans: "B",
     exp: `【題意】Tina 問 Randy 要不要參加林經理的歡送會。Randy 說「當然！＿＿ 我會祝他退休快樂！」
【理由】Please count me in.（算我一份。）表示要參加。
【其他選項】
・Please check in.（請報到、辦理入住。）和歡送會無關。
・I retired after the party.（派對後我退休了。）退休的是林經理。
・I prepared a farewell dinner.（我準備了歡送晚餐。）他剛剛才知道這件事。
【單字】farewell party：歡送會。forward：轉寄。count me in：算我一份。retirement：退休。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "空格 ①",
     opts: ["surprise", "surprised", "surprising", "to surprise"], ans: "B",
     exp: `【題意】你可能會很驚訝，知道睡姿會影響健康。
【理由】人「感到驚訝」用 surprised，You might be surprised to know 是「你可能會很驚訝地知道」。
【其他選項】surprise 是動詞或名詞，不能直接接在 be 後面形容人；surprising 是「令人驚訝的」，但這裡是你自己感到驚訝；to surprise 是「為了使人驚訝」，意思不通。
【文法】-ed 是「感到……的」，-ing 是「令人……的」。例如 I am surprised（我很驚訝）、The news is surprising（這個消息令人驚訝）。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "空格 ②",
     opts: ["dots", "echoes", "odds", "pros"], ans: "D",
     exp: `【題意】每種睡姿都有優點和缺點。
【理由】pros and cons 是固定用法，意思是「優點和缺點」。
【其他選項】dots 點；echoes 回音；odds 機率、可能性。
【單字】as a matter of fact：事實上。position：姿勢。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "空格 ③",
     opts: ["as", "by", "of", "to"], ans: "A",
     exp: `【題意】趴睡被認為是最差的睡姿。
【理由】view A as B 是「把 A 看成 B」，被動是 be viewed as。
【其他選項】by、of、to 都不能和 view 這樣搭配。
【單字】in the meantime：同時。lead to：導致。stiff：僵硬的。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "空格 ④",
     opts: ["In other words", "Similarly", "Nevertheless", "On one hand"], ans: "C",
     exp: `【題意】不過，仰睡能保護脊椎，幫助減輕疼痛。
【理由】前面說側睡和趴睡的缺點，後面說仰睡的優點，前後相反，用 Nevertheless（不過）。
【其他選項】In other words 換句話說；Similarly 同樣地；On one hand 一方面，常和 on the other hand 一起用，而且這裡是在比較不同的睡姿，不是說同一件事的兩面。
【單字】backbone：脊椎。joint：關節。muscle：肌肉。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "空格 ⑤",
     opts: ["Unlike", "From", "Before", "Over"], ans: "A",
     exp: `【題意】和側睡、趴睡不同，仰睡時臉不會直接碰到枕頭。
【理由】後面說的是仰睡和其他睡姿不同的地方，用 Unlike（不像）。
【其他選項】From 從；Before 在……之前；Over 超過。都不能表示「和……不同」。
【單字】contact：接觸。pillow：枕頭。wrinkle：皺紋。`},
    // 31
    {sec: "綜合測驗", g: "31-35", q: "空格 ①",
     opts: ["wild-catch", "wild-caught", "wildly-catch", "wildly-catching"], ans: "B",
     exp: `【題意】全世界大約有 30 億人，靠野生捕撈和養殖的海鮮當主要的蛋白質來源。
【理由】空格和 farmed（養殖的）並列，都形容 seafood，海鮮是「被」捕捉的，用過去分詞：wild-caught（野生捕撈的）。
【其他選項】wild-catch、wildly-catch 的 catch 沒有「被捕捉」的意思，不能和 farmed 並列；wildly-catching 是主動，而且 wildly 是「瘋狂地」。
【單字】depend on：依靠。primary：主要的。source：來源。`},
    // 32
    {sec: "綜合測驗", g: "31-35", q: "空格 ②",
     opts: ["At the same time", "From the first", "To sum up", "Once upon a time"], ans: "A",
     exp: `【題意】同時，過度捕撈也變成嚴重的問題。
【理由】漁業成為重要的經濟活動，過度捕撈的問題也跟著出現，兩件事一起發生，用 At the same time（同時）。
【其他選項】From the first 從一開始；To sum up 總結來說（後面還沒說完，不是結論）；Once upon a time 很久以前（用在說故事）。
【單字】fulfill：滿足。overfishing：過度捕撈。reproduce：繁殖。`},
    // 33
    {sec: "綜合測驗", g: "31-35", q: "空格 ③",
     opts: ["away from", "across", "over", "out of"], ans: "D",
     exp: `【題意】如果不注意捕魚的數量，亞洲到 2048 年就會沒有魚。
【理由】run out of 是「用完、沒有了」。
【其他選項】run away from 逃離；run across 偶然遇到；run over 輾過。意思都不通。
【單字】take … into account：考慮到。amount：數量。`},
    // 34
    {sec: "綜合測驗", g: "31-35", q: "空格 ④",
     opts: ["people making", "making people", "people make", "make people"], ans: "C",
     exp: `【題意】大家在市場和餐廳做的每個決定，都可能影響海鮮的需求。
【理由】後面的子句形容 decision，that 是 make 的受詞，還缺主詞和動詞：that people make（大家做的）。
【其他選項】people making、making people 沒有完整的動詞；make people 會變成「讓人……」，後面接不下去，而且 decision 是單數，要用 makes。
【文法】make a decision：做決定。that 代替 decision，在子句裡當 make 的受詞。`},
    // 35
    {sec: "綜合測驗", g: "31-35", q: "空格 ⑤",
     opts: ["For instance", "Hence", "Otherwise", "In comparison"], ans: "B",
     exp: `【題意】因此，消費者可以有意識地參與海洋保育。
【理由】前面說政府設了網站教大家選海鮮，後面說消費者可以參與保育，是結果，用 Hence（因此）。
【其他選項】For instance 例如；Otherwise 否則；In comparison 相比之下。
【單字】consumer：消費者。consciously：有意識地。conservation：保育。after all：畢竟。`},
    // 36
    {sec: "綜合測驗", g: "36-40", q: "空格 ①",
     opts: ["mirrors", "mountains", "stars", "ships"], ans: "C",
     exp: `【題意】人類一直探索星星和星系的奧祕。
【理由】望遠鏡看的是天空，後面又有 galaxies（星系），所以選 stars（星星）。
【其他選項】mirror 鏡子；mountain 山；ship 船。都不是用望遠鏡探索的宇宙奧祕。
【單字】astronomer：天文學家。telescope：望遠鏡。mystery：奧祕。galaxy：星系。`},
    // 37
    {sec: "綜合測驗", g: "36-40", q: "空格 ②",
     opts: ["was", "were", "had", "has"], ans: "A",
     exp: `【題意】韋伯太空望遠鏡在 2021 年 12 月 25 日發射。
【理由】望遠鏡是「被」發射的，時間是過去，用過去式被動：was launched。
【其他選項】were 用在複數主詞；had launched 是過去完成式，要和更晚的過去事情比較，這裡沒有；has launched 是現在完成式，不能和明確的過去時間（2021 年 12 月 25 日）一起用。
【單字】launch：發射。orbit：軌道。universe：宇宙。`},
    // 38
    {sec: "綜合測驗", g: "36-40", q: "空格 ③",
     opts: ["as", "during", "since", "with"], ans: "C",
     exp: `【題意】科學家從 1996 年開始，一直負責韋伯太空望遠鏡的開發。
【理由】前面是現在完成式 have managed，後面是開始的時間 1996，用 since（自從）。
【其他選項】as 當作、作為；during 1996 只表示「在 1996 年那一年」，和「一直到現在」的 have managed 不合；with 和、用。
【文法】have ＋ 過去分詞 ＋ since ＋ 過去的時間點：從……到現在一直……。`},
    // 39
    {sec: "綜合測驗", g: "36-40", q: "空格 ④",
     opts: ["perfect", "perfectly", "perfecting", "perfection"], ans: "B",
     exp: `【題意】18 片六邊形的鏡子完美地拼在一起。
【理由】空格修飾 fit（拼合），要用副詞 perfectly（完美地）。
【其他選項】perfect 是形容詞或動詞；perfecting 是動名詞或現在分詞；perfection 是名詞。都不能修飾動詞。
【單字】honeycomb：蜂窩。be equipped with：配備有。segment：部分。`},
    // 40
    {sec: "綜合測驗", g: "36-40", q: "空格 ⑤",
     opts: ["is", "did", "has", "will"], ans: "D",
     exp: `【題意】我們等不及要看它未來十年會發現什麼。
【理由】in the upcoming ten years（未來十年）是未來的時間，用 will discover。
【其他選項】is 後面不能接原形動詞；did 是過去式；has 後面要接過去分詞。
【單字】upcoming：即將到來的。participate：參與。`},
    // 41
    {sec: "閱讀測驗", g: "41-45", q: "What is the main idea of the passage?",
     opts: ["The cost and time of gap-year activities", "The purposes and programs of a gap year", "The types and contents of gap-year activities", "The advantages and disadvantages of a gap year"], ans: "D",
     exp: `【題意】這篇文章的主旨是什麼？
【理由】第二段說支持的人認為的好處，第三段說反對的人認為的壞處，所以是 The advantages and disadvantages of a gap year（空檔年的優點和缺點）。
【其他選項】
・The cost and time of gap-year activities（活動的費用和時間）：只說到一小部分。
・The purposes and programs of a gap year（空檔年的目的和課程）：沒有說到優缺點。
・The types and contents of gap-year activities（活動的種類和內容）：只說到第一段。
【單字】advantage：優點。disadvantage：缺點。gap：空隙。`},
    // 42
    {sec: "閱讀測驗", g: "41-45", q: "Which of the following inferences can be drawn from the second paragraph?",
     opts: ["Students can improve their eyesight in the gap year.", "Gap-year experiences can be a plus for future job hunting.", "Gap-year experiences are not useful for most of the students.", "Students will get married after they return from their gap year."], ans: "B",
     exp: `【題意】從第二段可以推論出哪一句？
【理由】第二段說這些經驗能讓履歷更好，對未來找工作有幫助，也就是 Gap-year experiences can be a plus for future job hunting.（空檔年的經驗對以後找工作有加分。）
【其他選項】
・Students can improve their eyesight in the gap year.（學生的視力會變好。）expand their visions 是「拓展視野」，不是眼睛的視力。
・Gap-year experiences are not useful for most of the students.（對大部分學生沒有用。）和第二段相反。
・Students will get married after they return from their gap year.（學生回來後會結婚。）文中沒有提到。
【單字】resume：履歷。explore：探索。a plus：加分的事。`},
    // 43
    {sec: "閱讀測驗", g: "41-45", q: "Which activity would most students [uu]LEAST[/uu] likely to do during their gap year?",
     opts: ["Learning something new", "Traveling to a foreign country", "Going back to school for taking more courses", "Saving the decreasing number of elephants in Africa"], ans: "C",
     exp: `【題意】在空檔年，學生「最不可能」做哪一件事？
【理由】空檔年就是暫停念書一年，所以最不可能 Going back to school for taking more courses（回學校修更多課）。
【其他選項】
・Learning something new（學新東西）：第一段有提到學習。
・Traveling to a foreign country（到國外旅行）：第一段有提到。
・Saving the decreasing number of elephants in Africa（保護非洲數量減少的大象）：第一段提到保護瀕臨絕種的動物。
【單字】endangered species：瀕臨絕種的動物。volunteer：當志工。`},
    // 44
    {sec: "閱讀測驗", g: "41-45", q: "Which of the following statements is true about the passage?",
     opts: ["Some students travel abroad to learn a language during their gap year.", "Money issues are never a consideration when students decide to take a gap year.", "Students all over the world are encouraged to take a gap year for national holidays.", "Kindergarten children in Europe often take a gap year to travel with their parents."], ans: "A",
     exp: `【題意】根據文章，哪一句是對的？
【理由】第一段說有些學生到其他國家學外語，和 Some students travel abroad to learn a language during their gap year. 相同。
【其他選項】
・決定時從來不考慮錢：第三段說錢是很大的問題。
・全世界的學生都被鼓勵在國定假日休息一年：文中說的是一些西方國家的學生。
・歐洲的幼兒園小朋友常和父母一起旅行一年：文中說的是高中或大學畢業生。
【單字】consideration：考慮的事。financial：財務的。`},
    // 45
    {sec: "閱讀測驗", g: "41-45", q: "Which of the following is closest in meaning to the word [b]opponents[/b] in the third paragraph?",
     opts: ["People who make progress", "People who promote something", "People who disagree with something", "People who approve of certain actions"], ans: "C",
     exp: `【題意】第三段的 opponents 和哪一個意思最接近？
【理由】第二段說支持的人，第三段用 However（但是）說空檔年的缺點，所以 opponents 是反對的人：People who disagree with something（不同意某件事的人）。
【其他選項】
・People who make progress（進步的人）
・People who promote something（推廣某件事的人）
・People who approve of certain actions（贊成某些行為的人）
後兩個意思都和反對相反。
【單字】opponent：反對者。supporter：支持者。argue：主張。`},
    // 46
    {sec: "閱讀測驗", g: "46-50", q: "What is the best title for this passage?",
     opts: ["The Fruits You Can Grow Indoors", "The Fruit Trees to Grow in Taiwan", "How to Plant Fruit Trees Outdoors", "How Much Soil Needed to Grow Fruits"], ans: "A",
     exp: `【題意】這篇文章最好的標題是什麼？
【理由】整篇都在說可以種在室內的水果，所以是 The Fruits You Can Grow Indoors（可以在室內種的水果）。
【其他選項】
・The Fruit Trees to Grow in Taiwan（在台灣種的果樹）：只說台灣，沒有說到室內。
・How to Plant Fruit Trees Outdoors（怎麼在戶外種果樹）：文中說的是室內。
・How Much Soil Needed to Grow Fruits（種水果要多少土）：文中沒有提到。
【單字】indoors：在室內。outdoors：在戶外。patience：耐心。`},
    // 47
    {sec: "閱讀測驗", g: "46-50", q: "What are the second and third paragraphs mainly about?",
     opts: ["They recommend the healthiest fruits to eat in Taiwan.", "They describe the health benefits each type of fruit has.", "They introduce a type of fruit and the nutrients it contains.", "They explain the process of growing fruit trees from seeds."], ans: "D",
     exp: `【題意】第二段和第三段主要在說什麼？
【理由】兩段都一步一步說明怎麼用種子種水果，所以是 They explain the process of growing fruit trees from seeds.（說明從種子種果樹的過程。）
【其他選項】
・推薦台灣最健康的水果：文中沒有提到。
・描述每種水果對健康的好處：文中沒有提到。
・介紹一種水果和它的營養：文中介紹柑橘類和酪梨，沒有談營養。
【單字】process：過程。seed：種子。rinse：沖洗。`},
    // 48
    {sec: "閱讀測驗", g: "46-50", q: "Which of the following statements is true about growing citrus and avocado plants?",
     opts: ["Like citrus plants, avocado plants love midday sun.", "Unlike avocado plants, citrus plants grow best in dry air.", "Like citrus plants, avocado plants should get enough light.", "Unlike avocado plants, citrus plants develop a root system in water."], ans: "C",
     exp: `【題意】關於種柑橘和酪梨，哪一句是對的？
【理由】第二段說柑橘的小苗要有足夠的光，第三段說酪梨喜歡陽光，光越多果實越好，所以兩種都需要足夠的光。
【其他選項】
・酪梨和柑橘一樣喜歡中午的太陽：柑橘要避開中午的太陽。
・柑橘在乾燥的空氣裡長得最好：柑橘也要避開乾燥的空氣。
・柑橘在水裡長根，酪梨不會：文中說的是酪梨可以在水裡長根。
【單字】citrus：柑橘類的。avocado：酪梨。midday：中午。`},
    // 49
    {sec: "閱讀測驗", g: "46-50", q: "According to the passage, which of the following statements is true?",
     opts: ["It usually does not take much time to grow fruits indoors.", "The winter weather is not good for citrus and avocado plants.", "Citrus fruits such as lemons and avocados can be grown indoors.", "Not all types of fruit plants can be grown and harvested indoors."], ans: "D",
     exp: `【題意】根據文章，哪一句是對的？
【理由】第一段說種水果通常需要很大的土地，只有「有些」水果不需要戶外空間，也就是 Not all types of fruit plants can be grown and harvested indoors.（不是所有的水果都能在室內種。）
【其他選項】
・在室內種水果通常不用很久：第一段說要一年以上。
・冬天的天氣對柑橘和酪梨不好：第二段說冬天的天氣也適合柑橘。
・檸檬、酪梨等柑橘類可以種在室內：酪梨不是柑橘類。
【單字】require：需要。harvest：收成。suitable：適合的。`},
    // 50
    {sec: "閱讀測驗", g: "46-50", q: "Which of the following is closest in meaning to the word [b]aroma[/b] in the second paragraph?",
     opts: ["Liquid", "Smell", "Weight", "Quantity"], ans: "B",
     exp: `【題意】第二段的 aroma 和哪一個意思最接近？
【理由】種柑橘類水果會讓家裡一整年都有柑橘的 aroma，也就是香味，所以選 Smell（氣味）。
【其他選項】liquid 液體；weight 重量；quantity 數量。
【單字】aroma：香味。all year round：一整年。`}
  ]
});
