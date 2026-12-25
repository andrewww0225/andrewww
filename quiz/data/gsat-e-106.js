// 學科能力測驗 英文 106 學年度，58 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-106", name: "106 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["B", "A", "C", "D", "B", "A", "B", "D", "C", "B", "A", "C", "C", "A", "D", "B", "C", "D", "D", "A", "D", "C", "A", "B", "B", "D", "A", "B", "C", "B", "C", "G", "I", "A", "J", "H", "D", "B", "F", "E", "B", "A", "D", "C", "A", "C", "B", "D", "B", "D", "A", "C", "C", "B", "D", "A"],
  passages: {
    "16-20": {title: "認識針眼", text: `You begin to notice a bit of pain on your eyelid each time you blink. You __16__ the mirror to find a tiny red spot on the base of your lower lashes. These __17__ are probably the beginning of an eye stye.
An eye stye is a small bump, resembling a pimple, that develops when an oil gland at the edge of an eyelid becomes infected by bacteria. These bacteria are found in the nose and are easily __18__ to the eye when you rub your nose, then your eye. Pus will build up in the center of the stye, causing a yellowish spot. Usually a stye is accompanied by a swollen eye.
__19__ a stye can look unpleasant at times, it is usually harmless and doesn’t cause vision problems. Most styes heal on their own within a few days. You might speed up healing time by gently pressing a warm washcloth __20__ your eyelid for 10 minutes, 3 or 4 times a day. Make sure you don’t squeeze or pop a stye like you would a pimple. Doing so may cause a severe eye infection.`,
      tr: "【大意】眨眼時眼皮有點痛，照鏡子發現下睫毛根部有小紅點，這可能是針眼的開始。針眼是眼瞼邊緣油脂腺受細菌感染長出的小腫包，細菌常因揉完鼻子又揉眼睛而帶到眼睛。針眼看起來不好看，但通常無害，幾天會自己好；熱敷可加快復原，不要擠它。"},
    "21-25": {title: "會長大的鞋", text: `Shoes are hugely important for protecting our feet, especially in places like Africa, where healthcare provision is limited. Unfortunately, shoes are not always readily available for people living in poverty, __21__ shoes that are the right size. Almost as soon as a child receives shoes to wear, he/she is likely to have grown out of them. Then the child has to __22__ with shoes that are too small. [i]The Shoe That Grows[/i], created by a charity called Because International, changes all this. It allows children to __23__ their shoes’ size as their feet grow.
The innovative footwear resembles a common sandal and is made of leather straps and rubber soles, a material similar to that used in tires. They come __24__ two sizes, and can expand in three places. The straps on the heel and toe control the length of the shoe, __25__ the two on either side allow for different widths. With this special design, the shoes can “grow” up to five sizes and last for at least five years.`,
      tr: "【大意】在非洲等醫療有限的地方，鞋子很能保護腳，但窮人不一定有鞋，更別說合腳的鞋；孩子長得快，鞋很快就太小。慈善團體設計的 The Shoe That Grows 像涼鞋，可以隨腳長大調整，有兩種尺寸、三處可伸展，最多放大五個尺碼，至少穿五年。"},
    "26-30": {title: "壞天氣與工作效率", text: `Research has proven that weather plays a part in our moods: Warmer temperatures and exposure to sunshine increase positive thinking, whereas cold, rainy days bring anxiety and fatigue. __26__, many people believe that bad weather can reduce productivity and efficiency.
There is, however, a significant __27__ between such beliefs and the actual effect of weather on people’s performance at work. Using empirical data from laboratory experiments __28__ observations of a mid-sized Japanese bank in real life, researchers find that weather conditions indeed influence a worker’s focus. When the weather is bad, individuals tend to focus more on their work rather than thinking about activities they could __29__ outside of work. But photos showing outdoor activities, such as sailing on a sunny day or walking in the woods, can greatly distract workers and thus __30__ their productivity. The findings conclude that workers are actually most productive when the weather is lousy—and only if nothing reminds them of good weather.`,
      tr: "【大意】研究證明天氣影響心情，所以很多人認為壞天氣會降低工作效率。但實際情況和想法有很大落差：實驗室資料加上日本一家銀行的實際觀察顯示，天氣差時人比較專心工作；看到晴天戶外活動的照片反而會分心。結論是天氣很糟、又沒有東西讓人想起好天氣時，工作效率最高。"},
    "31-40": {title: "古埃及人與洋蔥", text: `The widespread popularity of onions is not limited to modern-day kitchens. There is evidence of onions being used for culinary and medicinal purposes all over the ancient world. Nonetheless, no culture __31__ onions quite as much as the ancient Egyptians. For them, the onion was not just food or medicine; it held significant __32__ meaning. Onions were considered to be __33__ of eternal life. The circle-within-a-circle structure of an onion, for them, __34__ the eternity of existence. According to certain documents, ancient Egyptians also used onions for medicinal purposes, but they likely would have viewed the __35__ power of the vegetable as magical, rather than medical.
Onions are depicted in many paintings __36__ inside pyramids and tombs that span the history of ancient Egypt. They __37__ as a funeral offering shown upon the altars of the gods. The dead were buried with onions and onion flowers on or around various __38__ of their bodies. Mummies have also been found with onions and onion flowers __39__ their pelvis, chest, ears, eyes, and feet.
Some scholars theorize that onions may have been used for the dead because it was believed that their strong scent would __40__ the dead to breathe again. Other researchers believe it was because onions were known for their special curative properties, which would be helpful in the afterlife.`,
      bank: ["reflected", "parts", "admired", "functioned", "prompt", "decorating", "spiritual", "discovered", "symbols", "healing"],
      tr: "【大意】古代各地都拿洋蔥做菜和治病，但最推崇它的是古埃及人。他們認為洋蔥有宗教上的意義，層層的圓圈象徵永恆，連它的療效也被看成帶有魔力。金字塔和墓室的壁畫常畫洋蔥，它也是供品和陪葬品，木乃伊身上就發現過。有人認為是為了用氣味讓死者重新呼吸，也有人認為是看重它的療效。"},
    "41-44": {title: "測驗狗狗的認知特質", text: `Is your dog an Einstein or a Charmer? For US $60, a recently-founded company called Dognition will help you learn more about your dog’s cognitive traits. It offers an online test telling you about the brain behind the bark.
Dognition’s test measures a dog’s intellect in several aspects—from empathy to memory to reasoning skills. But don’t expect it to measure your pet’s IQ. Dr. Hare, one of the [b]venture[/b]’s co-founders, says a dog’s intelligence can’t be described with a single number. Just as humans have a wide range of intelligences, so do dogs. The question is what type your dog relies on more.
After you plunk your money down, Dognition’s website will take you through a questionnaire about your dog: For example, how excited does your dog get around other dogs, or children? Do fireworks scare your pup? Then, Dognition guides you through tests that are as fun as playing fetch or hide-and-seek. At the end, you get a report of your dog’s cognitive profile.
Your dog could fall into one of nine categories: Ace, Stargazer, Maverick, Charmer, Socialite, Protodog, Einstein, Expert, or Renaissance Dog. That can give you something to brag about on Dognition’s Facebook page. It also can shed new light on why dogs do the things they do. For example, a Charmer is a dog that trusts you so much that it would prefer to solve problems using information you give it rather than information it can get with its own eyes.
Dognition helps people understand their dogs in ways that they have never been able to do. This new understanding can enrich the relationship between dogs and their owners.`,
      tr: "【大意】新創公司 Dognition 收 60 美元，提供線上測驗分析狗的認知特質。測驗看同理心、記憶、推理等多方面，但不是測智商，因為狗和人一樣有多種智能。飼主先填問卷，再照指示和狗玩幾個像遊戲的測試，最後拿到報告，狗會被歸為九類之一，例如 Charmer 很信任主人，寧可靠主人給的訊息解決問題。"},
    "45-48": {title: "巴西戰舞 Capoeira", text: `Capoeira is a martial art that combines elements of fight, acrobatics, drumming, singing, dance, and rituals. It involves a variety of techniques that make use of the hands, feet, legs, arms, and head. Although Capoeira appears dancelike, many of its basic techniques are similar to those in other martial arts.
Capoeira was created nearly 500 years ago in Brazil by African slaves. It is believed that the martial art was connected with tribal fighting in Africa, in which people fought body to body, without weapons, in order to acquire a bride or desired woman. In the sixteenth century, when the Africans were taken from their homes to Brazil against their will and kept in slavery, Capoeira began to take form among the community of slaves for self-defense. But it soon became a strong weapon in the life-or-death struggle against their oppressors. When the slave owners realized the power of Capoeira, they began to punish those who practiced it. Capoeiristas learned to camouflage the forbidden fights with singing, clapping, and dancing as though it were simply entertainment.
At first, Capoeira was considered illegal in Brazil. However, a man known as Mestre Bimba devoted a great deal of time and effort to convincing the Brazilian authorities that Capoeira has great cultural value and should become an official fighting style. He succeeded in his endeavor and transformed the martial art into Brazil’s national sport. He and Mestre Pastinha were the first to open schools, and the Capoeira tree grew, spreading its branches across the world. Nowadays, it is performed in movies and music clips. Capoeira is also believed to have influenced several dancing styles like breaking and hip-hop.`,
      tr: "【大意】Capoeira 是結合格鬥、特技、鼓、歌唱、舞蹈和儀式的武術。近五百年前由被帶到巴西的非洲奴隸創造，原本用來自衛和對抗壓迫者；奴隸主開始處罰練習者後，他們用歌舞把打鬥偽裝成娛樂。它起初在巴西是非法的，經 Mestre Bimba 努力爭取才成為國家運動，之後傳到世界各地。"},
    "49-52": {title: "畫家 Winslow Homer 展覽介紹", text: `Winslow Homer (1836-1910) is regarded by many as the greatest American painter of the nineteenth century. Born and raised in Boston, he began his career at age eighteen in his hometown, working as an apprentice at a printing company. Skilled at drawing, he soon made a name for himself making illustrations for novels, sheet music, magazines, and children’s books.
He then moved to New York City, where he worked as a freelance illustrator with [i]Harper’s Weekly[/i], a popular magazine of the time, and began painting. Homer was assigned to cover the inauguration of President Lincoln and, later, the Civil War. His pictures of the Union troops won international recognition. Homer moved to England and, after a two-year stay, returned to America. He settled permanently in Maine in 1883.
From the late 1850s until his death in 1910, Winslow Homer produced a body of work distinguished by its thoughtful expression and its independence from artistic conventions. A man of multiple talents, Homer excelled equally in the arts of illustration, oil painting, and watercolor. Many of his works—depictions of children at play and in school, farm girls attending to their work, hunters and their prey—have become classic images of nineteenth-century American life. [b]Others[/b] speak to more universal themes such as the primal relationship of humans to nature.
This two-week exhibition highlights a wide and representative range of Homer’s art. It shows his extraordinary career from the battlefields, farmland, and coastal villages of America, to the North Sea fishing village of Cullercoats, the rocky coast of Maine, the Adirondacks, and the Caribbean. The exhibition offers viewers an opportunity to experience and appreciate the breadth of his remarkable artistic achievement.`,
      tr: "【大意】Winslow Homer（1836–1910）被許多人認為是美國十九世紀最偉大的畫家。他十八歲在家鄉波士頓的印刷公司當學徒，以插畫成名；後來到紐約替雜誌畫插畫並開始作畫，南北戰爭的畫作讓他獲得國際肯定。他擅長插畫、油畫和水彩，題材有美國生活，也有人與自然的關係。這檔兩週展覽呈現他各時期的作品。"},
    "53-56": {title: "茶如何成為英國的代表飲料", text: `Tea, the most typical English drink, became established in Britain because of the influence of a foreign princess, Catherine of Braganza, the queen of Charles II. A lover of tea since her childhood in Portugal, she brought tea-drinking to the English royal court and set a trend for the beverage in the seventeenth century. The fashion soon spread beyond the circle of the nobility to the middle classes, and tea became a popular drink at the London coffee houses where people met to do business and discuss events of the day. Many employers served a cup of tea to their workers in the middle of the morning, thus inventing [b]a lasting British institution[/b], the “tea break.” However, drinking tea in social settings outside the workplace was beyond the means of the majority of British people. It came with a high price tag and tea was taxed as well.
Around 1800, the seventh Duchess of Bedford, Anne Maria, began the popular practice of “afternoon tea,” a ceremony taking place at about four o’clock. Until then, people did not usually eat or drink anything between lunch and dinner. At approximately the same time, the Earl of Sandwich popularized a new way of eating bread—in thin slices, with something (e.g., jam or cucumbers) between them. Before long, a small meal at the end of the afternoon, involving tea and sandwiches, had become part of the British way of life.
As tea became much cheaper during the nineteenth century, its popularity spread right through all corners of the British society. Thus, tea became Britain’s favorite drink. In working-class households, it was served with the main meal of the day, eaten when workers returned home after a day’s labor. This meal has become known as “high tea.”
Today, tea can be drunk at any time of the day, and accounts for over two-fifths of all beverages consumed in Britain—with the exception of water.`,
      tr: "【大意】葡萄牙公主 Catherine 嫁給查理二世，把喝茶帶進英國宮廷，十七世紀掀起風潮，並出現工作中的 tea break，但當時茶很貴，多數人在工作場合外喝不起。約 1800 年貝德福公爵夫人帶起下午茶；十九世紀茶價大降，普及各階層，勞工家庭晚餐配茶稱為 high tea。今天除了水以外，茶占英國飲料消費超過五分之二。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "John’s clock is not functioning _____. The alarm rings even when it’s not set to go off.",
     opts: ["tenderly", "properly", "solidly", "favorably"], ans: "B",
     exp: `【題意】John 的鬧鐘運作得不 ____，沒有設定時間也會響。
【理由】沒設定就響，表示鬧鐘沒有「正常地」運作，用 properly。
【其他選項】tenderly 溫柔地；solidly 堅固地、扎實地；favorably 贊同地、有利地。
【單字】function：運作。go off：（鬧鐘）響起。`},
    // 2
    {sec: "詞彙題", q: "Michael has decided to _____ a career in physics and has set his mind on becoming a professor.",
     opts: ["pursue", "swear", "reserve", "draft"], ans: "A",
     exp: `【題意】Michael 決定要 ____ 物理方面的事業，並下定決心當教授。
【理由】pursue a career 是「追求、從事某項事業」的固定搭配。
【其他選項】swear 發誓；reserve 預訂、保留；draft 起草。
【單字】set one's mind on：下定決心要。`},
    // 3
    {sec: "詞彙題", q: "Peter plans to hike in a _____ part of Africa, where he might not meet another human being for days.",
     opts: ["native", "tricky", "remote", "vacant"], ans: "C",
     exp: `【題意】Peter 打算到非洲一個 ____ 的地區健行，在那裡可能好幾天遇不到別人。
【理由】好幾天見不到人，代表地點偏僻，用 remote。
【其他選項】native 本地的、原生的；tricky 棘手的；vacant 空著的（多指座位、房間、職位沒人使用）。
【單字】hike：健行。human being：人類。`},
    // 4
    {sec: "詞彙題", q: "People in this community tend to _____ with the group they belong to, and often put group interests before personal ones.",
     opts: ["appoint", "eliminate", "occupy", "identify"], ans: "D",
     exp: `【題意】這個社區的人傾向對所屬團體 ____，常把團體利益放在個人利益之前。
【理由】identify with 是「認同」，重視團體利益就是認同團體。
【其他選項】appoint 任命；eliminate 消除；occupy 占據。三個都不能和 with 組成合理的意思。
【單字】interest：利益。put A before B：把 A 看得比 B 重要。`},
    // 5
    {sec: "詞彙題", q: "I mistook the man for a well-known actor and asked for his autograph; it was really _____.",
     opts: ["relaxing", "embarrassing", "appealing", "defending"], ans: "B",
     exp: `【題意】我把那個人誤認成知名演員，向他要簽名，真的很 ____。
【理由】認錯人是丟臉的事，用 embarrassing（令人尷尬的）。
【其他選項】relaxing 令人放鬆的；appealing 吸引人的；defending 防守的、辯護的。
【單字】mistake A for B：把 A 誤認為 B。autograph：親筆簽名。`},
    // 6
    {sec: "詞彙題", q: "After spending most of her salary on rent and food, Amelia _____ had any money left for entertainment and other expenses.",
     opts: ["barely", "fairly", "merely", "readily"], ans: "A",
     exp: `【題意】薪水大多花在房租和食物上後，Amelia ____ 有錢可以用在娛樂和其他開銷。
【理由】錢幾乎花光了，用 barely（幾乎沒有），barely had any money 就是「幾乎沒剩錢」。
【其他選項】fairly 相當地、公平地；merely 僅僅；readily 樂意地、容易地。三個放進去都變成「她有錢」，和前半句矛盾或不通。
【單字】salary：薪水。expense：開銷。`},
    // 7
    {sec: "詞彙題", q: "In the Bermuda Triangle, a region in the western part of the North Atlantic Ocean, some airplanes and ships were reported to have mysteriously disappeared without a _____.",
     opts: ["guide", "trace", "code", "print"], ans: "B",
     exp: `【題意】在百慕達三角，據說有些飛機和船隻神祕消失，不留一點 ____。
【理由】without a trace 是「毫無蹤跡」。
【其他選項】guide 嚮導、指南；code 密碼、代碼；print 印痕、印刷（沒有 disappear without a print 的說法）。
【單字】mysteriously：神祕地。`},
    // 8
    {sec: "詞彙題", q: "Shouting greetings and waving a big sign, Tony _____ the passing shoppers to visit his shop and buy the freshly baked bread.",
     opts: ["accessed", "edited", "imposed", "urged"], ans: "D",
     exp: `【題意】Tony 大聲打招呼、揮著大牌子，____ 路過的人到他店裡買現烤麵包。
【理由】urge 人 to V 是「極力勸說某人做某事」。
【其他選項】accessed 進入、存取；edited 編輯；imposed 強加（常接 on，不接「人 to V」）。
【單字】passing：經過的。freshly baked：剛出爐的。`},
    // 9
    {sec: "詞彙題", q: "With a continuous 3 km stretch of golden sand, the beach attracts artists around the world each summer to create amazing _____ with its fine soft sand.",
     opts: ["constitutions", "objections", "sculptures", "adventures"], ans: "C",
     exp: `【題意】這片三公里長的金色沙灘，每年夏天吸引各地藝術家用細軟的沙創作驚人的 ____。
【理由】藝術家用沙做出的是沙雕，用 sculptures。
【其他選項】constitutions 憲法、體質；objections 反對；adventures 冒險（不是用沙「做出來」的東西）。
【單字】continuous：連續的。stretch：一大片、一段。`},
    // 10
    {sec: "詞彙題", q: "The clouds parted and a _____ of light fell on the church, through the windows, and onto the floor.",
     opts: ["dip", "beam", "spark", "path"], ans: "B",
     exp: `【題意】雲散開了，一 ____ 光穿過窗戶照在教堂的地板上。
【理由】一道光是 a beam of light。
【其他選項】dip 下沉、浸一下；spark 火花（瞬間的小亮點，不會穿窗照到地上）；path 路徑（a path of light 指光走過的路線，這裡是穿窗「落」下的一束光，用 beam）。
【單字】part：分開。`},
    // 11
    {sec: "詞彙題", q: "Instead of a gift, Tim’s grandmother always _____ some money in the birthday card she gave him.",
     opts: ["enclosed", "installed", "preserved", "rewarded"], ans: "A",
     exp: `【題意】Tim 的祖母不送禮物，而是總在生日卡片裡 ____ 一些錢。
【理由】enclose 是「把東西裝進信封或卡片裡附上」。
【其他選項】installed 安裝；preserved 保存、醃製；rewarded 獎賞（受詞通常是人，不是錢）。
【單字】instead of：代替、而不是。`},
    // 12
    {sec: "詞彙題", q: "While winning a gold _____ is what every Olympic athlete dreams of, it becomes meaningless if it is achieved by cheating.",
     opts: ["signal", "glory", "medal", "profit"], ans: "C",
     exp: `【題意】奪得金 ____ 是每位奧運選手的夢想，但靠作弊得到就毫無意義。
【理由】a gold medal 是「金牌」。
【其他選項】signal 信號；glory 榮耀（抽象的光榮，沒有 a gold glory 的說法）；profit 利潤。
【單字】meaningless：沒有意義的。`},
    // 13
    {sec: "詞彙題", q: "The thief went into the apartment building and stole some jewelry. He then _____ himself as a security guard and walked out the front gate.",
     opts: ["balanced", "calculated", "disguised", "registered"], ans: "C",
     exp: `【題意】小偷進公寓偷了珠寶，接著把自己 ____ 成保全，從大門走出去。
【理由】disguise oneself as 是「喬裝成」。
【其他選項】balanced 使平衡；calculated 計算；registered 登記、註冊。
【單字】jewelry：珠寶。security guard：保全人員。`},
    // 14
    {sec: "詞彙題", q: "Due to numerous accidents that occurred while people were playing Pokémon GO, players were advised to be _____ of possible dangers in the environment.",
     opts: ["aware", "ashamed", "doubtful", "guilty"], ans: "A",
     exp: `【題意】因為玩 Pokémon GO 時發生很多意外，玩家被建議要 ____ 周遭可能的危險。
【理由】be aware of 是「注意到、警覺」。
【其他選項】ashamed 羞愧的；doubtful 懷疑的；guilty 有罪的、內疚的。
【單字】numerous：許多的。occur：發生。`},
    // 15
    {sec: "詞彙題", q: "Sherlock Holmes, a detective in a popular fiction series, has impressed readers with his amazing powers of _____ and his knowledge of trivial facts.",
     opts: ["innocence", "estimation", "assurance", "observation"], ans: "D",
     exp: `【題意】偵探福爾摩斯以驚人的 ____ 力和瑣碎知識讓讀者印象深刻。
【理由】偵探厲害的地方是觀察力，powers of observation。
【其他選項】innocence 天真、清白；estimation 估計；assurance 保證、自信。
【單字】fiction：小說。trivial：瑣碎的。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["check out", "look into", "watch over", "see through"], ans: "B",
     exp: `【理由】照鏡子是 look into the mirror。
【其他選項】check out 查看（後面直接接要看的對象，意思會變成檢查鏡子本身）；watch over 看守、照顧；see through 看穿。
【單字】lash：睫毛。base：根部。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["incidents", "measures", "symptoms", "explanations"], ans: "C",
     exp: `【理由】前面說的眼皮痛和紅點，是身體的「症狀」symptoms。
【其他選項】incidents 事件；measures 措施；explanations 解釋。
【單字】eye stye：針眼。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["attracted", "contributed", "exposed", "transferred"], ans: "D",
     exp: `【理由】鼻子裡的細菌因為揉鼻子再揉眼睛而「被轉移到」眼睛，be transferred to。
【其他選項】attracted 被吸引（細菌是被手帶過去的）；contributed 貢獻、促成；exposed 暴露（be exposed to 是接觸到某種東西，意思和「帶到眼睛」不同）。
【單字】gland：腺體。infect：感染。bacteria：細菌。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["As", "If", "Unless", "Although"], ans: "D",
     exp: `【理由】前半句「看起來不好看」，後半句「通常無害」，兩者相反，用 Although（雖然）。
【其他選項】As 因為；If 如果；Unless 除非。三個都表達不出前後的轉折。
【單字】harmless：無害的。vision：視力。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["against", "among", "about", "after"], ans: "A",
     exp: `【理由】把熱毛巾「貼著」眼皮按壓，press A against B。
【其他選項】among 在三者以上之中；about 在周圍、關於；after 在之後。
【單字】washcloth：小毛巾。squeeze：擠壓。pop：弄破。pimple：青春痘。`},
    // 21
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["except for", "provided with", "far from", "let alone"], ans: "D",
     exp: `【理由】連鞋都不容易取得，「更不用說」合腳的鞋，用 let alone。
【其他選項】except for 除了；provided with 配有；far from 遠非。三個都接不出「更別提」的意思。
【單字】poverty：貧窮。provision：供應。`},
    // 22
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["get done", "get lost", "make do", "make believe"], ans: "C",
     exp: `【理由】鞋太小也只能「將就著用」，make do with。
【其他選項】get done 把事做完；get lost 迷路；make believe 假裝。
【單字】grow out of：長大到穿不下。`},
    // 23
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["adjust", "explore", "insert", "overlook"], ans: "A",
     exp: `【理由】腳長大時可以「調整」鞋子大小，adjust。
【其他選項】explore 探索；insert 插入；overlook 忽略。
【單字】charity：慈善團體。`},
    // 24
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["by", "in", "from", "down"], ans: "B",
     exp: `【理由】表示商品有哪些尺寸，說 come in two sizes。
【其他選項】come by 取得、順道拜訪；come from 來自；come down 下降。
【單字】sandal：涼鞋。strap：帶子。sole：鞋底。`},
    // 25
    {sec: "綜合測驗", g: "21-25", q: "",
     opts: ["whether", "while", "with", "for"], ans: "B",
     exp: `【理由】前面講腳跟和腳趾的帶子管長度，後面講兩側的帶子管寬度，兩件事對照，用 while。
【其他選項】whether 是否；with 是介系詞，後面不能接完整句子 the two…allow；for 當連接詞表示「因為」，兩句沒有因果關係。
【單字】heel：腳跟。width：寬度。`},
    // 26
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["At most", "In contrast", "Literally", "Accordingly"], ans: "D",
     exp: `【理由】前面說壞天氣帶來焦慮和疲倦，所以很多人認為它會降低效率，是順著推論，用 Accordingly（因此）。
【其他選項】At most 最多；In contrast 相反地（前後沒有相反）；Literally 照字面地、真正地。
【單字】fatigue：疲倦。efficiency：效率。`},
    // 27
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["gap", "link", "clue", "ratio"], ans: "A",
     exp: `【理由】however 表示大家的想法和實際影響不一樣，兩者之間有「落差」gap。
【其他選項】link 關聯（後文證明想法和事實相反，重點是差距）；clue 線索；ratio 比例。
【單字】significant：顯著的。`},
    // 28
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["out of", "as well as", "in case of", "due to"], ans: "B",
     exp: `【理由】研究用了實驗室資料「以及」銀行的實地觀察，兩種來源並列，as well as。
【其他選項】out of 出於、從…之中；in case of 萬一；due to 由於（實驗資料並不是因為銀行觀察才有的）。
【單字】empirical：實證的。observation：觀察。`},
    // 29
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["break off", "approve of", "engage in", "take over"], ans: "C",
     exp: `【理由】下班後可以「從事」的活動，engage in activities。
【其他選項】break off 中斷；approve of 贊成；take over 接管。
【單字】outside of work：工作以外。`},
    // 30
    {sec: "綜合測驗", g: "26-30", q: "",
     opts: ["reform", "lower", "switch", "demand"], ans: "B",
     exp: `【理由】照片讓人分心，結果「降低」生產力，lower。
【其他選項】reform 改革；switch 轉換；demand 要求。
【單字】distract：使分心。lousy：很糟的。`},
    // 31
    {sec: "文意選填", g: "31-40", q: "空格 31",
     ans: "C",
     exp: `【理由】空格缺過去式動詞：沒有哪個文化像古埃及人那麼「推崇、欣賞」洋蔥，admired。
【單字】culinary：烹飪的。medicinal：藥用的。`},
    // 32
    {sec: "文意選填", g: "31-40", q: "空格 32",
     ans: "G",
     exp: `【理由】空格修飾 meaning。不只是食物和藥，還有「精神、宗教上的」意義，spiritual。
【單字】significant：重要的。`},
    // 33
    {sec: "文意選填", g: "31-40", q: "空格 33",
     ans: "I",
     exp: `【理由】be considered to be 後面接名詞：洋蔥被看作永恆生命的「象徵」symbols。
【單字】eternal：永恆的。`},
    // 34
    {sec: "文意選填", g: "31-40", q: "空格 34",
     ans: "A",
     exp: `【理由】洋蔥一圈套一圈的構造「反映出」生命的永恆，reflected。
【單字】structure：構造。existence：存在。`},
    // 35
    {sec: "文意選填", g: "31-40", q: "空格 35",
     ans: "J",
     exp: `【理由】前面提到藥用目的，空格修飾 power：洋蔥的「治療」力量，healing。
【單字】view A as B：把 A 看成 B。`},
    // 36
    {sec: "文意選填", g: "31-40", q: "空格 36",
     ans: "H",
     exp: `【理由】paintings 後面缺分詞：在金字塔和墓室裡被「發現」的畫，discovered。
【單字】depict：描繪。tomb：墓。span：橫跨。`},
    // 37
    {sec: "文意選填", g: "31-40", q: "空格 37",
     ans: "D",
     exp: `【理由】空格缺動詞並接 as：洋蔥「充當」喪葬供品，functioned as。
【單字】funeral：葬禮。offering：供品。altar：祭壇。`},
    // 38
    {sec: "文意選填", g: "31-40", q: "空格 38",
     ans: "B",
     exp: `【理由】various 後面接複數名詞：放在身體各個「部位」上或周圍，parts。
【單字】bury：埋葬。`},
    // 39
    {sec: "文意選填", g: "31-40", q: "空格 39",
     ans: "F",
     exp: `【理由】洋蔥和洋蔥花「裝飾著」骨盆、胸部、耳朵等處，用現在分詞 decorating。
【單字】mummy：木乃伊。pelvis：骨盆。`},
    // 40
    {sec: "文意選填", g: "31-40", q: "空格 40",
     ans: "E",
     exp: `【理由】would 後面接原形動詞：強烈氣味會「促使」死者再次呼吸，prompt 人 to V。
【單字】scent：氣味。curative：有療效的。afterlife：死後的世界。`},
    // 41
    {sec: "閱讀測驗", g: "41-44", q: "What is the third paragraph mainly about?",
     opts: ["The theory behind the questionnaire used in the Dognition test.", "The procedure for evaluating a dog’s intellect on Dognition.", "The products one can get by paying a fee to Dognition.", "The characteristics of the activities Dognition offers."], ans: "B",
     exp: `【題意】第三段主要在講什麼？
【理由】第三段依序說付錢、填問卷、做測試、拿報告，是在說明評估狗智能的「流程」。
【其他選項】
・The theory behind the questionnaire：只舉了問卷的問題例子，沒講背後理論。
・The products one can get：付費得到的是測驗與報告，段落沒有在介紹商品。
・The characteristics of the activities：只用一句說測試很好玩，不是整段重點。
【單字】plunk down：付（錢）。questionnaire：問卷。`},
    // 42
    {sec: "閱讀測驗", g: "41-44", q: "According to the passage, which of the following statements is true?",
     opts: ["Different dogs display strengths in different intelligences.", "A dog’s cognitive profile is composed of nine cognitive skills.", "The purpose of Dognition’s testing is to control a dog’s behavior.", "A dog’s intelligence can be ranked based on the score of a Dognition’s test."], ans: "A",
     exp: `【題意】下列哪一項正確？
【理由】第二段說狗和人一樣有多種智能，問題是你的狗比較依賴哪一種，可見不同的狗強項不同。
【其他選項】
・composed of nine cognitive skills：九是狗被分成的「類別」數，不是九種認知能力。
・to control a dog’s behavior：目的是幫飼主了解狗，不是控制行為。
・ranked based on the score：第二段明說狗的智能不能用單一數字描述。
【單字】cognitive：認知的。empathy：同理心。`},
    // 43
    {sec: "閱讀測驗", g: "41-44", q: "Which of the following is closest in meaning to the word “[b]venture[/b]” in the second paragraph?",
     opts: ["Creative measurement.", "Risky attempt.", "Non-profit organization.", "New business."], ans: "D",
     exp: `【題意】第二段的 venture 意思最接近哪個？
【理由】Dr. Hare 是 the venture’s co-founders 之一，指的就是第一段那家新成立的公司 Dognition，也就是「新事業」。
【其他選項】
・Creative measurement：共同創辦人創立的是公司，不是某種測量方法。
・Risky attempt：venture 有冒險的意思，但本文沒有談風險。
・Non-profit organization：它收費 60 美元，文中也稱它是 company。
【單字】co-founder：共同創辦人。`},
    // 44
    {sec: "閱讀測驗", g: "41-44", q: "According to the passage, what would a Charmer most likely do?",
     opts: ["Stay away from people whenever possible.", "Imitate how other dogs solve problems.", "Rely on its owner to point out where a treat is.", "Follow its own senses to get what it wants."], ans: "C",
     exp: `【題意】Charmer 型的狗最可能怎麼做？
【理由】第四段說 Charmer 寧可用你給的訊息解決問題，而不是靠自己眼睛看到的，所以會靠主人指出點心在哪裡。
【其他選項】
・Stay away from people：牠非常信任人，不會躲開。
・Imitate how other dogs solve problems：文中沒有說牠模仿別的狗。
・Follow its own senses：和「不靠自己眼睛」正好相反。
【單字】shed light on：讓人更了解。brag about：炫耀。`},
    // 45
    {sec: "閱讀測驗", g: "45-48", q: "What is the passage mainly about?",
     opts: ["The history of Capoeira.", "The values of Capoeira.", "The contribution of Capoeira.", "The techniques of Capoeira."], ans: "A",
     exp: `【題意】本文主要在講什麼？
【理由】第二段講起源和奴隸時代，第三段講從非法到成為國家運動並傳開，主軸是它的「歷史」。
【其他選項】
・The values of Capoeira：文化價值只在說服政府那一句提到。
・The contribution of Capoeira：對舞蹈的影響只在最後一句。
・The techniques of Capoeira：技巧只在第一段簡單介紹。
【單字】martial art：武術。acrobatics：特技。`},
    // 46
    {sec: "閱讀測驗", g: "45-48", q: "Which of the following will probably [b]NOT[/b] be found in the performance of Capoeira?",
     opts: ["Singing with drums.", "Sweeping with the legs.", "Stabbing with swords.", "Striking with the hands."], ans: "C",
     exp: `【題意】下列何者在 Capoeira 表演中大概看不到？
【理由】第一段列出用手、腳、腿、手臂和頭的技巧，沒有任何兵器；第二段也說它的源頭是不用武器的肉搏，所以不會有持劍刺擊。
【其他選項】
・Singing with drums：第一段列了 drumming 和 singing。
・Sweeping with the legs：用腿是它的技巧之一。
・Striking with the hands：用手也是它的技巧之一。
【單字】stab：刺。ritual：儀式。`},
    // 47
    {sec: "閱讀測驗", g: "45-48", q: "What is the author’s attitude toward Capoeira as a sport?",
     opts: ["Admiring.", "Objective.", "Doubtful.", "Harsh."], ans: "B",
     exp: `【題意】作者對 Capoeira 這項運動的態度是什麼？
【理由】全文只陳述起源、演變和現況，沒有自己的讚美或批評，屬於客觀 objective。
【其他選項】
・Admiring：作者沒有用讚嘆的字眼表達個人喜愛。
・Doubtful：作者沒有質疑它的價值。
・Harsh：文中沒有嚴厲批評。
【單字】attitude：態度。`},
    // 48
    {sec: "閱讀測驗", g: "45-48", q: "According to the passage, which of the following statements is true about Capoeira?",
     opts: ["It was greatly influenced by modern dancing styles.", "It was initially created as a type of dance and ritual.", "It was mainly performed to protect a bride or desired woman.", "It was officially recognized in Brazil through the effort of Mestre Bimba."], ans: "D",
     exp: `【題意】關於 Capoeira，下列何者正確？
【理由】第三段說 Mestre Bimba 說服巴西當局，讓它成為官方認可的格鬥方式和國家運動。
【其他選項】
・greatly influenced by modern dancing styles：方向相反，是它影響了 breaking 和 hip-hop。
・initially created as a type of dance and ritual：起初是為了自衛，歌舞是後來的偽裝。
・to protect a bride：爭取新娘是非洲部落打鬥的目的，不是 Capoeira 的表演用途。
【單字】camouflage：偽裝。oppressor：壓迫者。endeavor：努力。`},
    // 49
    {sec: "閱讀測驗", g: "49-52", q: "Where does this passage most likely appear?",
     opts: ["On an ad featuring contemporary arts.", "On a website of an art gallery.", "In a booklet on American-born British artists.", "In an encyclopedia on the art of printing."], ans: "B",
     exp: `【題意】本文最可能出現在哪裡？
【理由】最後一段寫 This two-week exhibition…offers viewers an opportunity，是展覽宣傳，最可能在藝廊網站上。
【其他選項】
・an ad featuring contemporary arts：Homer 是十九世紀畫家，不是當代藝術。
・American-born British artists：他只在英國待兩年，仍是美國畫家。
・an encyclopedia on the art of printing：本文主角是畫家，不是印刷技術。
【單字】exhibition：展覽。highlight：重點呈現。`},
    // 50
    {sec: "閱讀測驗", g: "49-52", q: "Which of the following is true about Homer’s career?",
     opts: ["He achieved international fame with his vivid paintings of England.", "He is considered the greatest illustrator in the history of American art.", "He is better known for his watercolors than his illustrations and oil paintings.", "He first established his reputation as an illustrator in his hometown of Boston."], ans: "D",
     exp: `【題意】關於 Homer 的事業，下列何者正確？
【理由】第一段說他在家鄉波士頓起步，很快以插畫闖出名號。
【其他選項】
・paintings of England：讓他獲得國際肯定的是聯邦軍（南北戰爭）的畫。
・the greatest illustrator：文章說的是許多人認為他是最偉大的「畫家」，不是插畫家。
・better known for his watercolors：第三段說他三種畫都同樣出色，沒有分高下。
【單字】apprentice：學徒。make a name for oneself：成名。`},
    // 51
    {sec: "閱讀測驗", g: "49-52", q: "According to the passage, which of the following best characterizes Homer’s art?",
     opts: ["His pictures vividly portrayed the life of nineteenth-century Americans.", "His art thoughtfully expressed the voices of people suffering from war.", "His style faithfully conformed to the artistic traditions of his time.", "His paintings constantly reflected his desire to escape from society."], ans: "A",
     exp: `【題意】下列何者最能描述 Homer 的藝術？
【理由】第三段舉出玩耍的孩子、工作的農家女孩、獵人等，說這些已成為十九世紀美國生活的經典圖像。
【其他選項】
・voices of people suffering from war：他畫過南北戰爭，但文章沒有說他的藝術在替戰爭受害者發聲。
・conformed to the artistic traditions：第三段說他的作品獨立於藝術常規之外。
・desire to escape from society：文中沒有提到他想逃離社會。
【單字】convention：常規。distinguished by：以…為特色。`},
    // 52
    {sec: "閱讀測驗", g: "49-52", q: "What does “[b]Others[/b]” in the third paragraph refer to?",
     opts: ["Other artists.", "Other themes.", "Other works.", "Other images."], ans: "C",
     exp: `【題意】第三段的 Others 指什麼？
【理由】前一句開頭是 Many of his works，下一句的 Others 就是他「其他的作品」。
【其他選項】
・Other artists：整段都在講 Homer 一人。
・Other themes：句子說 Others 訴說更普遍的主題，主詞不能是主題本身。
・Other images：images 出現在前句的補語，是作品「成為」的東西；和 Many of his works 對應的是其他作品。
【單字】universal：普遍的。primal：原始的。`},
    // 53
    {sec: "閱讀測驗", g: "53-56", q: "How is this passage organized?",
     opts: ["By cause and effect.", "In the order of importance.", "In the sequence of time.", "By comparison and contrast."], ans: "C",
     exp: `【題意】本文如何組織？
【理由】依序講十七世紀、約 1800 年、十九世紀、今天，是按時間順序。
【其他選項】
・By cause and effect：文中有些因果，但整篇不是用因果串起來的。
・In the order of importance：沒有依重要程度排列。
・By comparison and contrast：沒有拿兩件事對照比較。
【單字】sequence：順序。`},
    // 54
    {sec: "閱讀測驗", g: "53-56", q: "What does the phrase “[b]a lasting British institution[/b]” in the first paragraph mean?",
     opts: ["The most popular British organization.", "A long-standing tradition in the UK.", "The last tea company in London.", "A well-established British business."], ans: "B",
     exp: `【題意】第一段的 a lasting British institution 是什麼意思？
【理由】它指的是 tea break；institution 在這裡是「慣例、制度」，lasting 是持久的，也就是長久流傳的英國傳統。
【其他選項】
・organization：tea break 是習慣，不是組織。
・The last tea company：lasting 是「持久的」，不是 last「最後的」。
・British business：它不是一家企業。
【單字】institution：制度、習俗；機構。`},
    // 55
    {sec: "閱讀測驗", g: "53-56", q: "According to the passage, why was tea [b]NOT[/b] a common drink of everyday life in the seventeenth century?",
     opts: ["It was only served at coffee houses in London.", "It was taxed as an alcoholic drink.", "It was forbidden outside of the business setting.", "It was too expensive for most people."], ans: "D",
     exp: `【題意】為什麼十七世紀茶不是日常生活的常見飲料？
【理由】第一段末說在工作場所外喝茶超出多數英國人的負擔，價格高又要課稅，也就是太貴。
【其他選項】
・only served at coffee houses：宮廷和工作場所也喝得到。
・taxed as an alcoholic drink：文章只說茶被課稅，沒有說當成酒類。
・forbidden outside of the business setting：沒有禁令，是付不起。
【單字】beyond the means of：超出…的負擔能力。`},
    // 56
    {sec: "閱讀測驗", g: "53-56", q: "According to the passage, which of the following is true?",
     opts: ["High tea was served later in the day than afternoon tea in the nineteenth century.", "British people had tea breaks twice a day in the eighteenth century.", "Princess Catherine brought tea to England after visiting Portugal.", "The Earl of Sandwich started the afternoon tea ceremony."], ans: "A",
     exp: `【題意】下列哪一項正確？
【理由】下午茶約在四點；high tea 是配著主餐、等勞工下工回家才吃，時間比下午茶晚。
【其他選項】
・tea breaks twice a day：文章只提到上午中段的 tea break。
・after visiting Portugal：她是葡萄牙人，從小就愛喝茶，不是去訪問後帶回來。
・The Earl of Sandwich started：開創下午茶的是貝德福公爵夫人，伯爵推廣的是三明治吃法。
【單字】beverage：飲料。account for：占。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
玉山(Jade Mountain)在冬天常常覆蓋著厚厚的積雪，使整個山頂閃耀如玉。`,
     sol: `Jade Mountain is often covered with thick snow in winter, which makes the entire mountaintop shine like jade.
可以換的寫法：the whole mountaintop；heavy snow；making the entire peak glitter like jade
（大考中心這一年只公布評分原則和常見錯誤，沒有參考答案，整句由 Claude 寫成。）`,
     exp: `【重點】
・玉山在冬天常常覆蓋著積雪：Jade Mountain is often covered with…in winter，「覆蓋著」要用被動 is covered。
・厚厚的積雪：thick snow 或 heavy snow，snow 不加 s。
・使…閃耀：用 which makes＋受詞＋原形動詞（makes…shine）。
・整個山頂：the entire mountaintop 或 the whole peak，「整個」不要漏掉。
・如玉：like jade。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
征服玉山一直是國內外登山者最困難的挑戰之一。`,
     sol: `Conquering Jade Mountain has always been one of the most difficult challenges for mountain climbers at home and abroad.
可以換的寫法：toughest challenges；hikers／mountaineers；both domestic and foreign climbers
（大考中心這一年只公布評分原則和常見錯誤，沒有參考答案，整句由 Claude 寫成。）`,
     exp: `【重點】
・征服玉山：句首當主詞要用動名詞 Conquering Jade Mountain，注意 conquer 的拼法。
・一直是：has always been，用現在完成式表示從以前到現在，always 譯出「一直」。
・最困難的挑戰之一：one of the most difficult challenges，one of 後面接複數，別漏掉 s。
・國內外：at home and abroad。
・登山者：mountain climbers。
【給分】每題 4 分，原則上每個錯誤扣 0.5 分。`}
  ]
});
