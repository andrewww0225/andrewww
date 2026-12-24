// 二技統測共同科目 英文 113 學年度，50 題。題目和答案出自技專校院入學測驗中心 https://web1.tcte.edu.tw/EXAM/113_2y/
// 詳解（exp）、文章標題（title）和翻譯（tr）由 Claude 撰寫。文字標記見 app.js 的 rich()
// key 是官方標準答案，tools/check-bank.ps1 會拿來核對每題的 ans；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "tongce", group: "tongce-e", groupName: "統測英文",
  id: "tongce-e-113", name: "113 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: "BDCBADCABDACBDADBCACDBDACDABCCDBACBDADABCABBCAACDB",
  passages: {
    "26-29": {title: "陪伴失智長者的治療犬", text: "According to the statistics from the Ministry of the Interior, the aging index of Pingtung County in 2021 ranked fifth among the 22 cities and counties in Taiwan. This result shows that the planning of long-term care services for people __①__ 65 and above is an urgent issue. President Chain Store Corporation (PCSC) has been noting the rate of dementia (失智症) much __②__ in the elderly population since 2014. PCSC worked with Pingtung Christian Hospital to launch a public welfare fundraising program called “Dog Therapy for the Elderly.” This program __③__ with the Professional Animal-Assisted Therapy Association offers dog therapy services for elders with dementia at 7-ELEVEN stores. The therapy dogs are trained to give comfort to elders. It is expected that this program can help __④__ the progression of dementia for the elderly. In the meantime, PCSC hopes to enhance public awareness of the prevention and care of dementia.",
      tr: "內政部的統計顯示，2021 年屏東縣的老化指數在全台 22 個縣市裡排第五，所以 65 歲以上長者的長期照顧是很急的問題。統一超商從 2014 年開始注意到，老年人失智的比例高很多，於是和屏東基督教醫院合作，推出「長者狗狗治療」的公益募款計畫，並和專業的動物輔助治療協會一起，在 7-ELEVEN 門市提供狗狗治療服務。治療犬受過訓練，可以安慰長者。大家希望這個計畫能減緩失智惡化，也讓更多人重視失智症的預防和照顧。"},
    "30-33": {title: "西瓜可以幫助降血壓", text: "Nothing is more refreshing than a slice of watermelon on a hot summer day! Research has shown that watermelon has a wide range of health benefits, particularly __①__ blood pressure. In a study conducted at Florida State University in the US, a group of overweight middle-aged participants was given watermelons for six weeks, but __②__ watermelon was given for another six weeks. The participants had their blood pressure checked whether they ate watermelon or not. Results showed that watermelon significantly reduced blood pressure in overweight individuals both at rest and under stress. __③__, a similar study was conducted at Reading University in the UK. The researchers’ main goal was to examine the degree to __④__ L-citrulline (左旋瓜胺酸), a natural element found in watermelon, helps to lower blood pressure. Results found that L-citrulline encourages healthy blood pressure by producing nitric oxide, a gas that relaxes blood vessels and supports the flow of bloodstream.",
      tr: "炎熱的夏天，沒有什麼比一片西瓜更清爽了。研究發現西瓜對健康有很多好處，特別是降血壓。美國佛羅里達州立大學請一群過重的中年人吃六週的西瓜，另外六週不吃，不管有沒有吃都量血壓。結果西瓜明顯降低了他們休息時和有壓力時的血壓。英國瑞丁大學也做了類似的研究，想知道西瓜裡的左旋瓜胺酸對降血壓有多少幫助。結果發現，它會產生一氧化氮，這種氣體能放鬆血管，讓血液流動更順。"},
    "34-37": {title: "防止土地變成沙漠", text: "Land changes into desert, i.e., desertification (沙漠化), if there have been farming activities on it or if many trees have been cut down. To avoid such a global crisis, we can devise several plans. First, we need to plant more trees __①__ their roots hold the soil, stopping it from washing away in the wind and rain. Next, we should manage water wisely. __②__, when it rains, we can store water in dams and use it to water crops during the dry season. Moreover, stones can be placed in the form of circles on the ground to keep water on the soil __③__ it will not run out fast. Finally, we can use a hose with pin-sized holes lying on top of the soil to let water __④__ slowly onto the ground. This can effectively save water. These plans can help prevent land from becoming desert and help people deal with drought.",
      tr: "土地如果一直種東西，或樹被砍掉太多，就會變成沙漠。要避免這個全球的危機，有幾個方法。第一，多種樹，因為樹根會抓住土壤，不會被風雨帶走。第二，聰明地管理水，例如下雨時把水存在水庫，乾季時用來灌溉。第三，把石頭在地上排成圓圈，讓水留在土裡，不會很快流走。最後，用有小洞的水管放在土上，讓水慢慢滴到地面，可以省水。這些方法能防止沙漠化，也能幫助人們面對乾旱。"},
    "38-40": {title: "國際培幼會消除貧窮的五個方法", text: `A presentation slide given below shows the global efforts that Plan International has been making to help fight poverty. Plan International is a leading development organization focusing on children living in poor conditions. Answer the questions based on the slide given.
[img:113e-38.jpg 656x670]
[b]1. Quality Education[/b]
Plan International helps children access quality education by training teachers, building new schools, and breaking down barriers that prevent many children, girls in particular, from attending and staying in school.
[b]2. Access to Health Care[/b]
Plan International helps communities build health clinics, train health care workers, and invest in equipment and medicine, so children can grow up healthy and strong.
[b]3. Water and Sanitation[/b]
Plan International helps communities build school toilets and community water points. We also help establish organizations to ensure water points’ continued management and maintenance.
[b]4. Economic Security[/b]
Plan International works to overcome poverty by helping communities around the world gain the financial security they need to thrive.
[b]5. Child Participation[/b]
Plan International helps children engage in citizenship, express their views, and make decisions that will shape their future and influence the people around them.`,
      tr: "國際培幼會關心生活貧窮的兒童。投影片介紹他們對抗貧窮的五個方法：一，優質教育：訓練老師、蓋學校，幫助孩子（尤其是女孩）上學。二，醫療：蓋診所、訓練醫護人員、投資設備和藥品。三，水和衛生：蓋學校廁所和社區供水站，並成立組織負責維護。四，經濟安全：幫助社區得到穩定的收入。五，兒童參與：讓孩子表達意見，做出影響自己未來的決定。圖片上寫著，10 月 17 日是國際消除貧窮日。"},
    "41-43": {title: "企業怎麼選擇合作的網紅？", text: `Over the last two decades, social media have become a part of people’s lives and a crucial way for businesses to reach new audiences. The following chart shows the factors that businesses consider before deciding to work with an influencer.
[img:113e-41.jpg 1200x836]`,
      tr: "過去二十年，社群媒體成為生活的一部分，也是企業接觸新客人的重要方法。這張長條圖是企業決定和哪個網紅合作時考慮的因素，由高到低是：內容品質 81%、目標客群 78%、互動率 73%、品牌訊息 56%、預算 50%、地點 43%、追蹤人數 43%、以前的業配表現 30%、話題熱度 24%、別人推薦 15%、其他 4%。"},
    "44-46": {title: "吃宵夜的好處和壞處", text: `Sometimes we may find ourselves wandering to the kitchen for a midnight snack. The reasons for late-night snacking can be different. Maybe it is genuine hunger. Perhaps it is stress. Or it is just that new Netflix series which makes us want to have popcorn. Although research shows that late-night snacking can have its benefits to our health, it also comes with some negative sides. For this reason, the important things we need to know are why we snack and how we can make better snack choices.
The positive sides of late-night snacking mainly include filling dietary gaps and serving as sleep connection. For example, late-night snacks like whole-grain crackers or Greek yogurt with berries can provide essential vitamins and minerals that we have missed during the day. Snacks rich in proteins such as beans and legumes can also aid muscle recovery. Moreover, eating such bedtime snacks as nuts and seeds can help our body produce some key chemicals that regulate sleep.
The negative sides of late-night snacking include the possibility of causing digestive discomfort and having weighty concern. For instance, eating spicy late-night snacks might result in heartburn, acid reflux, or indigestion. Eating too many snacks high in sugar and saturated fat can also bring about stomach upset. In addition, nighttime TV paired with a late-night snack can lead to overeating. Without being careful about what we eat, we may end up eating more calories than we need.`,
      tr: "有時候我們會在半夜走到廚房找東西吃，可能是真的餓了，可能是壓力大，也可能是因為在看 Netflix 影集。吃宵夜的好處是補充白天缺少的營養，也能幫助睡眠。例如全麥餅乾或優格加莓果有維生素和礦物質，豆類的蛋白質可以幫助肌肉恢復，堅果和種子能幫助身體產生調節睡眠的物質。壞處是可能肚子不舒服和變胖。例如吃辣可能會胃灼熱、胃食道逆流或消化不良，吃太多糖和飽和脂肪也會讓胃不舒服，邊看電視邊吃還容易吃太多。"},
    "47-50": {title: "逛街購物的好處和壞處", text: `Good news for shopping lovers, as you do not have to feel guilty anymore. Going shopping at the mall often seems to do more than just empty your wallet. As a matter of fact, it may help you live longer. A study done in Taiwan showed that shopping is actually good for people over 65. In a group of 1,850 old people, 28% of men and 23% of women who shopped regularly had a better chance of living longer, compared to those who never shopped or those who went shopping less than once a week. The benefits may come from the physical activity of walking around, and the social interaction and positive mood during shopping. Interestingly, these old people did not necessarily have to buy anything to enjoy these benefits. A news report outlined similar benefits of shopping, such as lifting one’s mood, lowering stress levels, sharpening mental clarity, and providing chances to exercise.
Shopping is, however, not always enjoyable for all ages. A study in the UK discovered that even though people there had more money and the economy was doing well, a lot of them felt sad after shopping, especially if they bought something they later regretted. A survey in Europe also found that one-third of shoppers bought things carelessly and sometimes got into debt. The research team conducting the study suggests that stores should be careful not to trick people into buying things they do not need.
Shopping appears to have its advantages and disadvantages. For older people, encouraging them to remain active and social through shopping could be valuable. It is also important to advise people to be thoughtful and happy shoppers by planning and preparing carefully before heading to the stores.`,
      tr: "愛逛街的人有好消息：逛街可能讓人活得更久。台灣的一項研究調查了 1,850 位 65 歲以上的長者，發現固定逛街的人比較長壽。原因可能是走路運動、和人互動，還有心情變好，就算沒有買東西也有這些好處。不過，不是每個年紀的人都喜歡購物。英國的研究發現，很多人購物後心情不好，特別是買了後悔的東西；歐洲的調查也發現，三分之一的人會亂買東西，有時還會欠債。研究人員建議，商店不應該騙人買不需要的東西。最後，文章建議鼓勵長者逛街，保持活動和社交；大家購物前也要先想清楚、做好計畫。"}
  },
  questions: [
    // 1
    {sec: "字彙測驗", q: "The change in the average weather ____ in a region over a long period of time is called climate.",
     opts: ["diseases", "patterns", "selections", "triangles"], ans: "B",
     exp: `【題意】一個地區的平均天氣型態，經過很長一段時間的變化，就叫做氣候。
【理由】weather patterns 是「天氣型態」，指天氣變化的規律。
【其他選項】disease 疾病；selection 選擇；triangle 三角形。都和天氣無關。
【單字】average：平均的。region：地區。climate：氣候。`},
    // 2
    {sec: "字彙測驗", q: "The college conducted a survey to ____ the careers students were pursuing after they graduated last year.",
     opts: ["cancel", "roast", "slide", "track"], ans: "D",
     exp: `【題意】這所大學做了調查，追蹤去年畢業的學生從事什麼工作。
【理由】track 是「追蹤」，track the careers 就是追蹤學生的工作情況。
【其他選項】cancel 取消；roast 烤；slide 滑動。
【單字】conduct a survey：做調查。pursue a career：從事某種工作。graduate：畢業。`},
    // 3
    {sec: "字彙測驗", q: "Scientists have continued to make important ____ in the fight against diseases for good health.",
     opts: ["cream", "furniture", "progress", "traffic"], ans: "C",
     exp: `【題意】為了身體健康，科學家在對抗疾病方面持續有重要的進展。
【理由】make progress 是固定用法，意思是「有進展、有進步」。
【其他選項】cream 奶油；furniture 家具；traffic 交通。
【單字】progress：進展（不可數，不加 s）。the fight against：對抗……。disease：疾病。`},
    // 4
    {sec: "字彙測驗", q: "You should carefully read the ____ contract to get to know the terms and conditions before signing it.",
     opts: ["absent", "entire", "selfish", "thirsty"], ans: "B",
     exp: `【題意】簽名前，應該仔細讀完整份合約，了解裡面的條款。
【理由】entire 是「整個的、全部的」，the entire contract 就是「整份合約」。
【其他選項】absent 缺席的；selfish 自私的；thirsty 口渴的。這三個字通常形容人，不能形容合約。
【單字】contract：合約。terms and conditions：條款。sign：簽名。`},
    // 5
    {sec: "字彙測驗", q: "A quick ____ to earthquake warnings can reduce the threat of damage, injuries, and loss of life.",
     opts: ["response", "sweater", "tangerine", "youngster"], ans: "A",
     exp: `【題意】快速回應地震警報，可以減少損害、受傷和死亡的威脅。
【理由】response to 是「對……的回應」，a quick response 就是「快速的反應」。
【其他選項】sweater 毛衣；tangerine 橘子；youngster 年輕人。
【單字】warning：警報。reduce：減少。threat：威脅。injury：受傷。`},
    // 6
    {sec: "字彙測驗", q: "In Taiwan, drivers must stop their ____ to allow people to cross the road within a marked crosswalk.",
     opts: ["columns", "garages", "receipts", "vehicles"], ans: "D",
     exp: `【題意】在台灣，駕駛人必須停車，讓行人走行人穿越道過馬路。
【理由】駕駛人要停下來的是 vehicles（車輛）。
【其他選項】column 圓柱、專欄；garage 車庫；receipt 收據。
【單字】driver：駕駛人。allow：允許、讓。crosswalk：行人穿越道。`},
    // 7
    {sec: "字彙測驗", q: "Nancy is using many ____ apps on her tablet that have made studying more fun and enjoyable.",
     opts: ["anxious", "dishonest", "educational", "humid"], ans: "C",
     exp: `【題意】Nancy 在平板上用很多教育類的 app，讓讀書更有趣、更快樂。
【理由】後面說讓 studying（讀書）更有趣，所以是 educational（教育的）app。
【其他選項】anxious 焦慮的；dishonest 不誠實的；humid 潮濕的。
【單字】tablet：平板電腦。enjoyable：令人愉快的。`},
    // 8
    {sec: "字彙測驗", q: "Because of an ____ grant from the government, the team could continue the rest of research projects.",
     opts: ["additional", "empty", "innocent", "opposite"], ans: "A",
     exp: `【題意】因為政府給了一筆額外的補助，團隊可以繼續做完剩下的研究計畫。
【理由】additional 是「額外的」，有額外的錢，才能繼續做研究。
【其他選項】empty 空的；innocent 無辜的；opposite 相反的。都不能形容補助金。
【單字】grant：補助金。the rest of：剩下的。research project：研究計畫。`},
    // 9
    {sec: "字彙測驗", q: "The figures in this edition of business journal ____ the housing market prices and sales from the past few months.",
     opts: ["broil", "reflect", "scold", "terrify"], ans: "B",
     exp: `【題意】這一期商業期刊的數字，反映出過去幾個月的房價和銷售情況。
【理由】reflect 是「反映」，數字可以反映市場的情況。
【其他選項】broil 烤，後面接食物；scold 責罵、terrify 使害怕，後面都接人。這裡接的是價格和銷售，都不通。
【單字】figure：數字。edition：（期刊的）一期、版本。housing market：房屋市場。`},
    // 10
    {sec: "字彙測驗", q: "Doctors believe that many serious illnesses can be avoided if they are ____ and treated early enough.",
     opts: ["deepened", "deposited", "desired", "detected"], ans: "D",
     exp: `【題意】醫生認為，很多重病如果能早一點發現、早一點治療，就可以避免。
【理由】detect 是「發現、檢查出來」，被動是 be detected。後面接 treated（被治療），順序是先發現再治療。
【其他選項】deepen 加深；deposit 存錢、存放；desire 渴望。
【單字】illness：疾病。avoid：避免。treat：治療。`},
    // 11
    {sec: "字彙測驗", q: "After receiving a call for help, my uncle came and skillfully ____ a snake inside the house.",
     opts: ["captured", "elected", "forecasted", "renewed"], ans: "A",
     exp: `【題意】我叔叔接到求救電話後過來，很熟練地抓住了房子裡的一條蛇。
【理由】capture 是「捕捉」，對象是蛇，剛好合適。
【其他選項】elect 選舉；forecast 預測；renew 更新、續約。
【單字】skillfully：熟練地。a call for help：求救電話。`},
    // 12
    {sec: "字彙測驗", q: "In order to show the value of a new product to their current and potential customers, the company will hold a product ____.",
     opts: ["bracelet", "circumstance", "demonstration", "memorial"], ans: "C",
     exp: `【題意】為了讓現在的客人和可能的客人看到新產品的價值，公司會辦一場產品展示。
【理由】product demonstration 是「產品展示、示範」，現場示範給客人看。
【其他選項】bracelet 手環；circumstance 情況；memorial 紀念碑。
【單字】value：價值。current：現在的。potential：可能的、有潛力的。`},
    // 13
    {sec: "字彙測驗", q: "To build healthy relationships, it is essential for us to ____ a positive attitude towards communication.",
     opts: ["bargain", "cultivate", "horrify", "neglect"], ans: "B",
     exp: `【題意】要建立健康的關係，我們一定要培養積極的溝通態度。
【理由】cultivate 是「培養」，cultivate an attitude 就是「培養態度」。
【其他選項】bargain 討價還價；horrify 使驚恐；neglect 忽略（和文意相反）。
【單字】relationship：關係。essential：必要的。positive：積極的、正面的。attitude towards：對……的態度。`},
    // 14
    {sec: "字彙測驗", q: "The company developed three types of software, ____ data analysis, cybersecurity, and customer relationship management.",
     opts: ["accidentally", "elegantly", "fiercely", "namely"], ans: "D",
     exp: `【題意】這家公司開發了三種軟體，也就是資料分析、網路安全和客戶關係管理。
【理由】namely 是「也就是」，後面把前面說的三種東西一個一個列出來。
【其他選項】accidentally 意外地；elegantly 優雅地；fiercely 猛烈地。
【單字】analysis：分析。cybersecurity：網路安全。management：管理。`},
    // 15
    {sec: "字彙測驗", q: "The umbrella Jenny just bought is made of very ____ material so that it can be used for a relatively long time.",
     opts: ["durable", "furious", "ignorant", "occasional"], ans: "A",
     exp: `【題意】Jenny 剛買的雨傘是用很耐用的材料做的，所以可以用比較久。
【理由】後面說可以用很久，所以材料是 durable（耐用的）。
【其他選項】furious 狂怒的；ignorant 無知的；occasional 偶爾的。
【單字】material：材料。relatively：相對地、比較。be made of：用……做的。`},
    // 16
    {sec: "對話測驗", q: `Sam: This is my first time studying abroad. It’s been exciting, but I’ve got to admit that I’ve been feeling homesick lately.
Laura: I bet. Is there anything you can do to cope with homesickness?
Sam: Well, I try to get involved in campus activities and make new friends. ____
Laura: That’s great! Building new connections and learning the local culture can be really rewarding. Your parents would be happy about that, too.`,
     opts: ["And that makes me miss my family more.", "So I can’t fly home for the summer vacation.", "So I don’t have time to work on my assignments.", "And that keeps my mind off feelings of loneliness."], ans: "D",
     exp: `【題意】Sam 第一次出國念書，最近很想家。他說自己參加校園活動、交新朋友。「＿＿」Laura 說「太好了！認識新朋友、學習當地文化很有收穫。」
【理由】And that keeps my mind off feelings of loneliness.（這樣我就不會一直想著孤單的感覺。）是好的結果，所以 Laura 才說太好了。
【其他選項】
・And that makes me miss my family more.（這樣讓我更想念家人。）是不好的結果，和「太好了」不合。
・So I can’t fly home for the summer vacation.（所以我暑假不能飛回家。）和「太好了」不合。
・So I don’t have time to work on my assignments.（所以我沒有時間寫作業。）也是不好的結果。
【單字】homesick：想家的。cope with：處理、應付。get involved in：參加。keep one’s mind off：不去想……。`},
    // 17
    {sec: "對話測驗", q: `Jessica: Did you hear about the big factory fire last week?
Benjamin: Yeah, it’s sad to see quite a few people die from the heavy smoke.
Jessica: I’m wondering how often your workers are trained in fire drills, so they know what to do if there is a fire.
Benjamin: Fire safety is a big deal. To get well prepared in case of a fire, ____`,
     opts: ["we learn to play with fire.", "we hold drills on a regular basis.", "we switch off the smoke detector.", "we set fire to some safety equipment."], ans: "B",
     exp: `【題意】兩人談到工廠大火。Jessica 問員工多久做一次消防演習。Benjamin 說消防安全很重要，「為了做好準備，＿＿」
【理由】we hold drills on a regular basis.（我們定期舉行演習。）剛好回答多久做一次。
【其他選項】
・we learn to play with fire.（我們學習玩火。）很危險。
・we switch off the smoke detector.（我們關掉煙霧偵測器。）發生火災時就不會有警報。
・we set fire to some safety equipment.（我們放火燒一些安全設備。）和安全相反。
【單字】fire drill：消防演習。on a regular basis：定期地。in case of：萬一發生……。smoke detector：煙霧偵測器。`},
    // 18
    {sec: "對話測驗", q: `Doctor: Good afternoon, Mr. Johnson. What can I do for you?
Mr. Johnson: Well doctor, I’ve been having a dry cough for a few days, and I think I may also have a bit of a fever.
Doctor: Mm, ____ It’s 39 degrees. Do you have any difficulty breathing?
Mr. Johnson: Yes, I do. I think I may have lost my sense of taste and smell, too.`,
     opts: ["could you take a breath?", "let me check your medical record.", "let me take your temperature.", "could you keep your voice down?"], ans: "C",
     exp: `【題意】Johnson 先生說他乾咳了幾天，好像也有點發燒。醫生說「嗯，＿＿ 39 度。」
【理由】let me take your temperature.（讓我量一下你的體溫。）後面的 39 度就是量出來的體溫。
【其他選項】
・could you take a breath?（可以吸一口氣嗎？）和 39 度無關。
・let me check your medical record.（讓我看一下你的病歷。）病歷不會寫現在的體溫。
・could you keep your voice down?（可以小聲一點嗎？）和看病無關。
【單字】dry cough：乾咳。fever：發燒。take one’s temperature：量體溫。difficulty breathing：呼吸困難。`},
    // 19
    {sec: "對話測驗", q: `Tom: Aren’t you worried that AI is gonna take away our jobs after we graduate?
Ellen: Well, AI has replaced some routine tasks, such as data entry and customer services. But it also creates new jobs, like data scientists and prompt engineers.
Tom: I see. ____ We also need to know what jobs might be starting to change.
Ellen: Right. Continuous learning will be the key to success in the future.`,
     opts: ["It’s not all about job loss.", "AI has taken over all the jobs.", "The new jobs might be too easy for us.", "What AI can do has nothing to do with jobs."], ans: "A",
     exp: `【題意】Tom 擔心 AI 會搶走工作。Ellen 說 AI 取代了一些例行工作，但也創造新的工作。Tom 說「我懂了。＿＿ 我們也要知道哪些工作可能會開始改變。」
【理由】It’s not all about job loss.（不是只有失去工作而已。）接受了 Ellen 說的「也創造新的工作」，後面用 also 補充。
【其他選項】
・AI has taken over all the jobs.（AI 已經取代所有的工作。）Ellen 只說取代了一些。
・The new jobs might be too easy for us.（新的工作對我們可能太簡單。）前後都沒有提到難不難。
・What AI can do has nothing to do with jobs.（AI 能做的事和工作無關。）和兩人的話相反。
【單字】replace：取代。routine：例行的。data entry：資料輸入。has nothing to do with：和……無關。`},
    // 20
    {sec: "對話測驗", q: `Taxi driver: I’ll put your luggage in the trunk for you. Where would you like me to drive you?
James: To the airport, please. By the way, ____
Taxi driver: Yes, sure. (40 minutes later) Here we are. That’ll be NT$ 450, please.
James: Thanks for the ride. Keep the change.`,
     opts: ["can you pick us up at the entrance?", "who will you meet in the entrance?", "can you drop us off near the entrance?", "which entrance are you looking for?"], ans: "C",
     exp: `【題意】James 要坐計程車去機場。他說「對了，＿＿」司機說「好，沒問題」。四十分鐘後到了。
【理由】can you drop us off near the entrance?（可以讓我們在入口附近下車嗎？）是請司機幫忙，所以司機回答沒問題。
【其他選項】
・can you pick us up at the entrance?（可以在入口接我們嗎？）他們已經要上車了。
・who will you meet in the entrance?（你要在入口和誰見面？）不能用「好，沒問題」回答。
・which entrance are you looking for?（你在找哪一個入口？）這是司機可能會問的話。
【單字】trunk：後車廂。drop off：讓……下車。pick up：接（人）。entrance：入口。Keep the change.：不用找錢。`},
    // 21
    {sec: "對話測驗", q: `Julia: How’s your new place? That’s quite far away from your parents, isn’t it?
Daniel: It’s really nice. ____
Julia: Have you met your neighbors yet?
Daniel: Yes, I met them yesterday. They’re friendly and care about the environment. They keep the neighborhood clean and green.`,
     opts: ["I wish I had time to meet my neighbors soon.", "I want to find a new apartment for rent in your area.", "I see my parents every day after I moved in their house.", "I feel relaxed in the apartment after I finished unpacking."], ans: "D",
     exp: `【題意】Julia 問 Daniel 新家怎麼樣，離父母很遠吧。Daniel 說「很不錯。＿＿」後面又說昨天已經見過鄰居。
【理由】I feel relaxed in the apartment after I finished unpacking.（整理完行李後，我在公寓裡覺得很放鬆。）接著說明新家很不錯。
【其他選項】
・I wish I had time to meet my neighbors soon.（真希望我有時間快點認識鄰居。）他昨天已經見過鄰居了。
・I want to find a new apartment for rent in your area.（我想在你住的地方找新的公寓租。）他才剛搬家，也很滿意。
・I see my parents every day after I moved in their house.（搬進父母家後，我每天都看到他們。）和離父母很遠矛盾。
【單字】unpack：打開行李、整理東西。relaxed：放鬆的。neighborhood：社區、鄰近地區。`},
    // 22
    {sec: "對話測驗", q: `Alex: The Aowanda National Forest Recreation Area is incredible. I’ve never felt so calm and connected to nature.
Sarah: I see what you mean. Being out here and away from the city is like a reset for our soul.
Alex: The towering trees, the flowing rivers, and the starry night sky—they’re all breathtaking. ____
Sarah: Absolutely. The Earth is a gift that we should never take for granted.`,
     opts: ["We should be home rather than spend time outdoors.", "We should be careful not to damage the environment.", "We should use up natural resources as fast as we can.", "We should learn to keep ourselves busy during the day."], ans: "B",
     exp: `【題意】兩人在奧萬大國家森林遊樂區。Alex 說樹、河流和星空都很美。「＿＿」Sarah 說「沒錯，地球是禮物，我們不應該覺得理所當然。」
【理由】We should be careful not to damage the environment.（我們應該小心，不要破壞環境。）和 Sarah 說要珍惜地球的意思相同。
【其他選項】
・We should be home rather than spend time outdoors.（我們應該待在家裡，不要在戶外。）他們很喜歡戶外。
・We should use up natural resources as fast as we can.（我們應該盡快用完天然資源。）和珍惜地球相反。
・We should learn to keep ourselves busy during the day.（我們應該學會讓自己白天很忙。）和放鬆的心情不合。
【單字】breathtaking：美得令人驚嘆的。take … for granted：把……當成理所當然。natural resource：天然資源。`},
    // 23
    {sec: "對話測驗", q: `Sophie: I’d like to apply for the opening position as a part-time library assistant.
Bob: Okay! Fill out the application form and turn it in, please.
Sophie: ____
Bob: We’ll inform you in a week if we find you qualified for this position.`,
     opts: ["Where can I find the city’s largest public library?", "What are the opening hours of the public library?", "Whom should I ask if I have questions about the form?", "When will I hear from you after submitting the form?"], ans: "D",
     exp: `【題意】Sophie 想應徵圖書館的兼職助理。Bob 請她填好申請表交出來。Sophie 問「＿＿」Bob 說「如果你符合資格，我們一星期後會通知你。」
【理由】When will I hear from you after submitting the form?（交了表格以後，什麼時候會收到你們的消息？）Bob 用 in a week（一星期後）回答時間。
【其他選項】
・Where can I find the city’s largest public library?（市內最大的公共圖書館在哪裡？）問的是地點。
・What are the opening hours of the public library?（圖書館幾點開放？）和通知無關。
・Whom should I ask if I have questions about the form?（表格有問題時應該問誰？）問的是人。
【單字】apply for：應徵、申請。part-time：兼職的。turn in：繳交。submit：提交。qualified：符合資格的。in a week：一星期後（一星期內是 within a week）。`},
    // 24
    {sec: "對話測驗", q: `Receptionist: Hello, Hogwarts Language College. How may I help you?
Mandy: Yes, I’d like to attend one of your evening classes.
Receptionist: Okay, ____
Mandy: It’s English course A165 for intermediate students. I’d like a long course for twelve weeks.`,
     opts: ["which class are you keen on?", "which college are you in favor of?", "could I get your contact details, please?", "would you like to come for a math class first?"], ans: "A",
     exp: `【題意】Mandy 打電話到語言學校，說想上晚上的課。接待人員說「好，＿＿」Mandy 說「是中級學生的英文課 A165，我想上十二週的長期課程。」
【理由】which class are you keen on?（你對哪一門課有興趣？）Mandy 回答的就是課程名稱。
【其他選項】
・which college are you in favor of?（你喜歡哪一所學院？）她回答的是課程，不是學校。
・could I get your contact details, please?（可以給我你的聯絡資料嗎？）她沒有給電話或地址。
・would you like to come for a math class first?（你要不要先來上數學課？）她說的是英文課。
【單字】attend：參加、上（課）。be keen on：對……很有興趣。intermediate：中級的。contact details：聯絡資料。`},
    // 25
    {sec: "對話測驗", q: `Daniel: Have you noticed how noisy it’s been inside our building lately?
Sarah: Yeah, it’s hard to escape loud noises. I can’t stand them anymore.
Daniel: Me either. ____
Sarah: Let’s contact the management committee and see how they can reduce noise.`,
     opts: ["Where can we escape from the building?", "When will the building likely be sold out?", "What should we do about this noise pollution?", "Why did the manager complain about the noise?"], ans: "C",
     exp: `【題意】Daniel 和 Sarah 都受不了大樓裡的噪音。Daniel 說「＿＿」Sarah 說「我們聯絡管理委員會，看他們怎麼減少噪音。」
【理由】What should we do about this noise pollution?（這個噪音問題該怎麼辦？）Sarah 後面提出解決的方法。
【其他選項】
・Where can we escape from the building?（我們可以從哪裡逃出大樓？）問的是逃生的地方。
・When will the building likely be sold out?（大樓什麼時候會賣完？）和噪音無關。
・Why did the manager complain about the noise?（經理為什麼抱怨噪音？）抱怨的是他們兩人，不是經理。
【單字】stand：忍受。noise pollution：噪音污染。management committee：管理委員會。`},
    // 26
    {sec: "綜合測驗", g: "26-29", q: "空格 ①",
     opts: ["ages", "who ages", "who aging", "aged"], ans: "D",
     exp: `【題意】65 歲以上的人的長期照顧，是很急的問題。
【理由】aged ＋ 數字是「……歲的」，放在 people 後面形容：people aged 65 and above（65 歲以上的人）。
【其他選項】ages 是名詞，雖然有些美國媒體會寫 people ages 65，但標準的寫法是 aged；who ages、who aging 的 age 是動詞「變老」，不能用來說幾歲，要說 who are aged 65。
【文法】people aged 65 ＝ people who are 65 years old。`},
    // 27
    {sec: "綜合測驗", g: "26-29", q: "空格 ②",
     opts: ["higher", "shorter", "lower", "longer"], ans: "A",
     exp: `【題意】統一超商注意到，老年人失智的比例高很多。
【理由】rate（比例）用 high 或 low 形容。老年人比較容易失智，所以是 much higher。
【其他選項】shorter 比較短、longer 比較長，不能形容比例；lower 比較低，和事實相反。
【文法】much 放在比較級前面，表示「……得多」。`},
    // 28
    {sec: "綜合測驗", g: "26-29", q: "空格 ③",
     opts: ["apart", "together", "seldom", "nearly"], ans: "B",
     exp: `【題意】這個計畫和專業的動物輔助治療協會一起，為失智長者提供狗狗治療服務。
【理由】together with 是「和……一起」，剛好接後面的協會。
【其他選項】apart 分開；seldom 很少；nearly 幾乎。這三個字都不能和後面的 with 這樣連用。
【單字】association：協會。therapy：治療。`},
    // 29
    {sec: "綜合測驗", g: "26-29", q: "空格 ④",
     opts: ["develop", "push", "slow", "raise"], ans: "C",
     exp: `【題意】大家希望這個計畫能減緩長者失智的惡化。
【理由】slow 在這裡是動詞，意思是「使變慢」，slow the progression of dementia 就是減緩失智惡化。
【其他選項】develop 發展；push 推動；raise 提高。都會變成讓失智更嚴重。
【單字】progression：（疾病的）進展。enhance：提高。awareness：認識、意識。prevention：預防。`},
    // 30
    {sec: "綜合測驗", g: "30-33", q: "空格 ①",
     opts: ["lowers", "is lowered", "lowering", "is lowering"], ans: "C",
     exp: `【題意】西瓜對健康有很多好處，特別是降低血壓。
【理由】空格是用來說明 benefits（好處）的例子，要用名詞，所以把動詞變成動名詞 lowering。
【其他選項】lowers、is lowered、is lowering 都是句子的動詞，但前面已經有動詞 has，不能再放一個。
【單字】benefit：好處。particularly：特別是。lower：降低。blood pressure：血壓。`},
    // 31
    {sec: "綜合測驗", g: "30-33", q: "空格 ②",
     opts: ["any", "many", "much", "no"], ans: "D",
     exp: `【題意】參加者有六週吃西瓜，但是另外六週沒有西瓜可以吃。
【理由】but（但是）表示前後相反，前面是有給西瓜，後面就是沒有給，用 no watermelon。
【其他選項】any 是「任何」，沒有「沒給」的意思，和 but 接不起來；many 後面要接複數名詞；much 是「很多」，也和前面沒有相反。
【單字】participant：參加者。overweight：過重的。`},
    // 32
    {sec: "綜合測驗", g: "30-33", q: "空格 ③",
     opts: ["At first", "In addition", "For example", "By contrast"], ans: "B",
     exp: `【題意】另外，英國的瑞丁大學也做了一個類似的研究。
【理由】前面說美國的研究，這裡再補充一個類似的研究，用 In addition（另外）。
【其他選項】At first 一開始；For example 例如（英國的研究不是前面的例子）；By contrast 相反地（後面說的是「類似的」研究）。
【單字】similar：類似的。conduct：進行。`},
    // 33
    {sec: "綜合測驗", g: "30-33", q: "空格 ④",
     opts: ["which", "whom", "when", "where"], ans: "A",
     exp: `【題意】研究人員主要想了解，左旋瓜胺酸對降血壓有多大的幫助。
【理由】the degree to which 是「到什麼程度」。which 代替前面的 degree（程度），前面有介系詞 to。
【其他選項】whom 只能代替人；when 和 where 前面不能這樣加 to。
【單字】examine：檢查、研究。degree：程度。element：成分。`},
    // 34
    {sec: "綜合測驗", g: "34-37", q: "空格 ①",
     opts: ["but", "than", "because", "whereas"], ans: "C",
     exp: `【題意】我們要多種樹，因為樹根會抓住土壤，不讓風和雨把土帶走。
【理由】後面說明種樹的原因，用 because（因為）。
【其他選項】but 但是；than 比（前面的 more 是「更多」，不是在比較）；whereas 然而。
【單字】root：根。soil：土壤。wash away：沖走。`},
    // 35
    {sec: "綜合測驗", g: "34-37", q: "空格 ②",
     opts: ["For a moment", "For instance", "To this day", "To conclude"], ans: "B",
     exp: `【題意】例如，下雨時我們可以把水存在水庫裡，乾季時用來灌溉農作物。
【理由】前面說要聰明地管理水，這裡舉出一個做法，用 For instance（例如）。
【其他選項】For a moment 一會兒；To this day 直到今天；To conclude 總結來說（後面還有其他方法，不是結論）。
【單字】store：儲存。dam：水壩、水庫。crop：農作物。dry season：乾季。`},
    // 36
    {sec: "綜合測驗", g: "34-37", q: "空格 ③",
     opts: ["long before", "as though", "soon after", "so that"], ans: "D",
     exp: `【題意】把石頭排成圓圈，讓水留在土裡，這樣水就不會很快流光。
【理由】so that 是「以便、這樣才能」，後面說明這樣做的目的。
【其他選項】long before 早在……之前；as though 好像；soon after 在……不久之後。
【單字】in the form of：以……的形狀。run out：用完。`},
    // 37
    {sec: "綜合測驗", g: "34-37", q: "空格 ④",
     opts: ["drip", "dripping", "to drip", "be dripped"], ans: "A",
     exp: `【題意】我們可以用有小洞的水管，讓水慢慢滴到地面上。
【理由】let ＋ 受詞 ＋ 原形動詞：let water drip（讓水滴下來）。
【其他選項】dripping 和 to drip 不能接在 let 的受詞後面；be dripped 是被動，但水是自己滴下來的。
【單字】hose：水管。pin-sized：像針一樣小的。drip：滴下。`},
    // 38
    {sec: "閱讀測驗", g: "38-40", q: "Which of the following is the most likely title for the presentation slide?",
     opts: ["5 Tips to Stay Healthy", "5 Reasons to Save Water", "5 Steps to Be Educated", "5 Ways to End Poverty"], ans: "D",
     exp: `【題意】這張投影片最可能的標題是什麼？
【理由】題目說這是對抗貧窮的努力，下面列出五個方法，所以是 5 Ways to End Poverty（消除貧窮的五個方法）。
【其他選項】5 Tips to Stay Healthy 保持健康的五個技巧；5 Reasons to Save Water 省水的五個理由；5 Steps to Be Educated 受教育的五個步驟。健康和教育都只是五個方法中的一個，投影片也沒有談省水。
【單字】presentation slide：簡報投影片。poverty：貧窮。`},
    // 39
    {sec: "閱讀測驗", g: "38-40", q: "According to the presentation slide, which of the following statements is [uu]NOT[/uu] true?",
     opts: ["Children who live in poverty have easy access to essential health services.", "The International Day for the eradication of poverty is held on October 17.", "Water and sanitation are important for the survival and development of children.", "Children, especially girls, in poor countries have limited opportunities for education."], ans: "A",
     exp: `【題意】根據投影片，哪一句是「不對的」？
【理由】Children who live in poverty have easy access to essential health services.（貧窮的孩子很容易得到基本的醫療服務。）不對。就是因為不容易，國際培幼會才要幫忙蓋診所、訓練醫護人員。
【其他選項】
・國際消除貧窮日是 10 月 17 日：圖片上有寫。
・水和衛生對孩子的生存和發展很重要：第三點說要蓋廁所和供水站。
・貧窮國家的孩子，尤其是女孩，受教育的機會很少：第一點說有很多障礙，讓孩子不能上學。
【單字】have access to：能夠得到、使用。essential：基本的、必要的。sanitation：衛生。barrier：障礙。`},
    // 40
    {sec: "閱讀測驗", g: "38-40", q: "Which of the following statements does the presentation slide best support?",
     opts: ["Plan International hopes to train children to work overseas.", "Plan International helps children lift themselves out of poverty.", "Plan International hopes to make decisions for children in the world.", "Plan International helps children use social media for their education."], ans: "B",
     exp: `【題意】投影片最支持哪一句話？
【理由】Plan International helps children lift themselves out of poverty.（國際培幼會幫助孩子脫離貧窮。）這五個方法都是為了這個目的。
【其他選項】
・train children to work overseas（訓練孩子到國外工作）：投影片沒有提到。
・make decisions for children（替孩子做決定）：第五點說的是讓孩子自己做決定。
・use social media for their education（用社群媒體學習）：投影片沒有提到。
【單字】lift … out of poverty：幫助……脫離貧窮。engage in：參與。`},
    // 41
    {sec: "閱讀測驗", g: "41-43", q: "According to the chart, which is the number one consideration when a business decides to work with an influencer?",
     opts: ["How far the influencer lives from the business.", "How much the business should pay the influencer.", "How good the influencer’s ability to create content is.", "How popular the influencer’s sponsorship performance is."], ans: "C",
     exp: `【題意】根據圖表，企業決定和網紅合作時，最優先考慮的是什麼？
【理由】最高的是 Quality of content（內容品質）81%，也就是 How good the influencer’s ability to create content is.（網紅做內容的能力有多好。）
【其他選項】
・How far the influencer lives from the business.（網紅住得離公司多遠。）地點是 43%。
・How much the business should pay the influencer.（公司要付網紅多少錢。）預算是 50%。
・How popular the influencer’s sponsorship performance is.（網紅的業配表現有多受歡迎。）是 30%。
【單字】consideration：考慮的因素。influencer：網紅。sponsorship：贊助、業配。`},
    // 42
    {sec: "閱讀測驗", g: "41-43", q: "According to the chart, which of the following statements is true?",
     opts: ["An influencer who is suitable for target customers is more likely to be hired than the one who is trending.", "An influencer with a high follower count is more likely to be hired than the one with a high engagement rate.", "An influencer who produces quality films is less likely to be hired than the one who is often referred by someone else.", "An influencer who is good at promoting brand messages is less likely to be hired than the one who did well on former sponsorship."], ans: "A",
     exp: `【題意】根據圖表，哪一句是對的？
【理由】適合目標客群是 78%，話題熱度是 24%，所以適合目標客群的網紅比較容易被選上。
【其他選項】
・追蹤人數多的比互動率高的容易被選上：追蹤人數 43%，互動率 73%，說反了。
・影片品質好的比常被別人推薦的不容易被選上：內容品質 81%，推薦 15%，說反了。
・擅長宣傳品牌訊息的比以前業配表現好的不容易被選上：品牌訊息 56%，業配表現 30%，說反了。
【單字】target customer：目標客人。engagement rate：互動率。refer：推薦。former：以前的。`},
    // 43
    {sec: "閱讀測驗", g: "41-43", q: "Which combination of factors will have the highest possibility for a new influencer to get hired?",
     opts: ["Target audience, follower count, and trending.", "Quality of content, engagement rate, and trending.", "Brand message, follower count, and the number of referrals.", "Target audience, engagement rate, and the number of referrals."], ans: "B",
     exp: `【題意】哪一組因素，最可能讓新的網紅被選上？
【理由】內容品質 81%、互動率 73%、話題熱度 24%，加起來是 178，四組裡最高。
【其他選項】
・目標客群、追蹤人數、話題熱度：78＋43＋24＝145。
・品牌訊息、追蹤人數、推薦人數：56＋43＋15＝114。
・目標客群、互動率、推薦人數：78＋73＋15＝166。
【單字】combination：組合。possibility：可能性。audience：觀眾、客群。`},
    // 44
    {sec: "閱讀測驗", g: "44-46", q: "What is the best title for this passage?",
     opts: ["The Recipes for Snacking at Late Night", "The Pros and Cons of Late-Night Snacking", "The Easy Ways to Stop Eating at Late Night", "The Best Healthy Choices of Late-Night Snacks"], ans: "B",
     exp: `【題意】這篇文章最好的標題是什麼？
【理由】第二段說好處，第三段說壞處，所以是 The Pros and Cons of Late-Night Snacking（吃宵夜的好處和壞處）。
【其他選項】
・The Recipes for Snacking at Late Night（宵夜的食譜）：文中沒有教怎麼做菜。
・The Easy Ways to Stop Eating at Late Night（不吃宵夜的簡單方法）：文中沒有教人不吃。
・The Best Healthy Choices of Late-Night Snacks（最健康的宵夜選擇）：只說到第二段的一部分。
【單字】pros and cons：好處和壞處。recipe：食譜。`},
    // 45
    {sec: "閱讀測驗", g: "44-46", q: "According to the passage, which of the following is [uu]NOT[/uu] a reason for people to snack at late night?",
     opts: ["They tend to eat snacks when they feel stressed.", "They find snacks to eat because they are hungry.", "They choose snacks that can make them overweight.", "They like to eat snacks while watching movies on TV."], ans: "C",
     exp: `【題意】根據文章，哪一個「不是」大家吃宵夜的原因？
【理由】They choose snacks that can make them overweight.（他們選會讓自己變胖的零食。）變胖是吃宵夜可能的結果，不是原因。
【其他選項】
・壓力大的時候會吃零食：第一段有 stress（壓力）。
・因為餓了才找東西吃：第一段有 hunger（飢餓）。
・喜歡邊看電視上的影片邊吃：第一段說看 Netflix 影集會想吃爆米花。
【單字】genuine：真正的。tend to：容易、傾向。overweight：過重的。`},
    // 46
    {sec: "閱讀測驗", g: "44-46", q: "According to the passage, which of the following statements is true?",
     opts: ["Eating spicy snacks at late night might lead to heartburn.", "Eating high-protein late-night snacks can help fight a cold.", "Eating late-night snacks high in sugar might cause skin diseases.", "Eating late-night snacks while watching TV can help stay in shape."], ans: "A",
     exp: `【題意】根據文章，哪一句是對的？
【理由】第三段說 eating spicy late-night snacks might result in heartburn，吃辣的宵夜可能會胃灼熱。
【其他選項】
・高蛋白的宵夜可以對抗感冒：文中說的是幫助肌肉恢復。
・高糖的宵夜可能造成皮膚病：文中說的是胃不舒服。
・邊看電視邊吃宵夜可以保持身材：文中說的是會吃太多。
【單字】result in、lead to：造成。heartburn：胃灼熱、火燒心。protein：蛋白質。stay in shape：保持身材。`},
    // 47
    {sec: "閱讀測驗", g: "47-50", q: "What is the main idea of the passage?",
     opts: ["The impact of shopping on individuals.", "The consequences of careless shopping.", "The surveys on items people buy online.", "The cost of shopping in foreign countries."], ans: "A",
     exp: `【題意】這篇文章的主旨是什麼？
【理由】文章說了購物對人的好處和壞處，所以是 The impact of shopping on individuals（購物對個人的影響）。
【其他選項】
・The consequences of careless shopping（亂買東西的後果）：只說到第二段。
・The surveys on items people buy online（網路購物商品的調查）：文中沒有談網路購物。
・The cost of shopping in foreign countries（在國外購物的花費）：文中沒有提到。
【單字】impact on：對……的影響。individual：個人。consequence：後果。`},
    // 48
    {sec: "閱讀測驗", g: "47-50", q: "According to the passage, which of the following is a shopping benefit for older people?",
     opts: ["Becoming less clear-headed.", "Feeling stressed while shopping.", "Having chances to talk with people.", "Going into debt from shopping trips."], ans: "C",
     exp: `【題意】根據文章，哪一個是購物對長者的好處？
【理由】第一段提到 social interaction（和人互動），也就是 Having chances to talk with people（有機會和人說話）。
【其他選項】
・頭腦變得比較不清楚：文中說的是頭腦更清楚（sharpening mental clarity）。
・購物時覺得有壓力：文中說的是降低壓力。
・因為購物欠債：這是壞處，而且說的不是長者。
【單字】clear-headed：頭腦清楚的。interaction：互動。go into debt：欠債。`},
    // 49
    {sec: "閱讀測驗", g: "47-50", q: "According to the passage, which of the following is one negative part of shopping?",
     opts: ["People become rich due to their shopping plans.", "People tend to shop for what is necessary for them.", "People think twice before shopping and save money.", "People feel unhappy and regret their shopping items."], ans: "D",
     exp: `【題意】根據文章，哪一個是購物的壞處？
【理由】第二段說很多人購物後心情不好，特別是買了後悔的東西，和 People feel unhappy and regret their shopping items.（人們不快樂，後悔買的東西。）相同。
【其他選項】
・因為購物計畫變有錢：文中沒有提到，而且這是好處。
・只買需要的東西：文中說有人會亂買。
・購物前想清楚，存下錢：這是建議，不是壞處。
【單字】regret：後悔。necessary：需要的。think twice：再想一想。`},
    // 50
    {sec: "閱讀測驗", g: "47-50", q: "According to the passage, which of the following is [uu]NOT[/uu] a suggestion about shopping?",
     opts: ["It is good to encourage older people to shop.", "It is necessary to ask stores to offer more sales.", "It is essential to plan and prepare for shopping.", "It is important to be thoughtful before shopping."], ans: "B",
     exp: `【題意】根據文章，哪一個「不是」購物的建議？
【理由】文中沒有要商店辦更多特價（offer more sales），只說商店不應該騙人買不需要的東西。
【其他選項】
・鼓勵長者去購物是好的：第三段有提到。
・購物前要計畫和準備：第三段有提到。
・購物前要想清楚：第三段有提到。
【單字】encourage：鼓勵。trick … into：騙……去做。sale：特價活動。thoughtful：考慮周到的。`}
  ]
});
