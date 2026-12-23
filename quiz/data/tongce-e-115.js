// 二技統測共同科目 英文 115 學年度，50 題。題目和答案出自技專校院入學測驗中心 https://web1.tcte.edu.tw/EXAM/115_2y/
// 詳解（exp）、文章標題（title）和翻譯（tr）由 Claude 撰寫。文字標記見 app.js 的 rich()
// key 是官方標準答案，tools/check-bank.ps1 會拿來核對每題的 ans；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "tongce", group: "tongce-e", groupName: "統測英文",
  id: "tongce-e-115", name: "115 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: "BDBCDCACBCABADADABABCADCDCABDDCDBCBBDCABDADCABDACB",
  passages: {
    "26-29": {title: "迪士尼動畫裡的性別角色", text: "Media research examined how Disney has reinforced and reshaped gender roles over time. Early animated films such as [i]Snow White[/i], [i]Cinderella[/i], and [i]Sleeping Beauty[/i] often portrayed female characters as passive and dependent, and defined them by their appearance. In contrast, male characters __①__ as heroic saviors. These portrayals could influence children’s understanding of gender and idealize traditional relationships. Over the years, __②__, Disney has begun to challenge these conventions. Characters like Elsa, Mulan, Merida, and Moana demonstrated __③__, leadership, and self-reliance, presenting women as capable, confident and in control of their life. In addition, media research pointed out that Disney has historically offered __④__, although its recent films show gradual improvements toward the idea that all races should have equal rights and treatment. By changing its storytelling, Disney is now moving from highlighting stereotypes to promoting self-confidence and more balanced representations. While traditional gender biases remain, contemporary stories reflect a cultural shift toward greater equality and diversity in children’s media.",
      tr: "媒體研究探討迪士尼怎麼加強、又怎麼改變性別角色。早期的《白雪公主》《灰姑娘》《睡美人》把女性寫得被動、依賴別人，只看外表；男性則是英勇的救星。這會影響孩子對性別的看法。後來迪士尼開始打破這種慣例，艾莎、木蘭、梅莉達、莫娜都很獨立，能領導、靠自己。研究也指出，迪士尼過去的角色在種族上不夠多元，近年的電影才慢慢改善。傳統的性別偏見還在，但現在的故事已經走向平等和多元。"},
    "30-33": {title: "靠汗水發電的智慧手錶", text: "A growing number of people have chosen to wear smartwatches in recent years. The role of smartwatches has been evolving from simple __①__ to multifunctional wearables. These devices offer wearers such features as fitness tracking, heart rate monitoring, notification alerts, and even smartphone integration. However, the limited battery life of smartwatches __②__, thus making scientists start to discover innovative power solutions like sweat harvesting or sweat collection (汗水採集) . They have adopted energy harvesting technology and explored the potential of sweat as an energy source for smartwatches. In the case of sweat-powered smartwatches, the energy is collected from the sweat __③__ the human body during physical activities. Human sweat contains small amounts of chemical compounds and ions that can be converted into usable __④__. Early models and experimental devices have been developed, focusing on efficient sweat collection and the integration of energy-harvesting modules into the watch’s design.",
      tr: "愈來愈多人戴智慧手錶。它從單純的計時工具，變成多功能的穿戴裝置，可以記錄運動、量心跳、收通知，還能連接手機。可是電池撐不久是一大難題，所以科學家開始研究「收集汗水」來供電。人運動時會流汗，汗水裡有少量的化合物和離子，可以轉換成電力。目前已經做出早期的樣品和實驗裝置，重點是有效收集汗水，並把發電的零件放進手錶裡。"},
    "34-37": {title: "氣候變遷造成的心理創傷", text: "Climate change is increasingly recognized as a mental health threat. Extreme events like hurricanes, floods, and wildfires can cause climate trauma (氣候創傷) , defined as the severe and long-lasting emotional effects of such events. Experts __①__ this condition __①__ a community-wide trauma requiring collective healing. Over half of the people surveyed following the UK’s 2022 heatwave __②__ negative mental health impacts, including anxiety and sleep disruption. Additionally, research shows that people with fewer resources __③__. For instance, about half of low-income individuals experienced post-traumatic stress after Hurricane Katrina, significantly higher than general population. However, there is hope. Communities with strong social connections handle difficulties better and recover more __④__ from disasters. Spending time in nature, adopting environmentally sustainable practices, and encouraging others to do the same are also good ways to combat feelings of helplessness. While the mental health impacts are serious, awareness of climate trauma and collective action can help us cope and create a better future.",
      tr: "大家愈來愈認為，氣候變遷也威脅心理健康。颶風、水災、野火這些極端事件會造成「氣候創傷」，也就是嚴重又長期的情緒影響。專家說這是整個社區的創傷，需要大家一起療癒。2022 年英國熱浪之後的調查發現，超過一半的人心理受到影響，例如焦慮、睡不好。資源少的人受到的影響更大：卡崔娜颶風之後，大約一半的低收入者有創傷後壓力，比一般人高很多。不過還是有希望，人際關係緊密的社區恢復得比較順利；親近自然、做環保、鼓勵別人一起做，也能減少無助的感覺。"},
    "38-40": {title: "八個國家和地區的進出口增減率", text: `The bar chart given below shows the percentage increase or decrease in exports and imports in 2025 as compared to the same period in 2024. Eight countries or economies were selected for comparison. Take Taiwan for example. From January to April 2025, Taiwan’s year-on-year increase in exports was 20.6 % and year-on-year increase in imports was 20.4 %. Answer the questions based on the chart below.
[img:115e-38.jpg 1413x876]`,
      tr: "這張長條圖比較八個國家或經濟體 2025 年和 2024 年同期的進出口增減率。以台灣為例，2025 年 1 到 4 月出口比去年同期多 20.6%，進口多 20.4%。"},
    "41-43": {title: "成人和家長怎麼預防網路成癮", text: `Chart One shows how adults at risk of internet addiction attempt to prevent it. In comparison, Chart Two shows how parents try to stop their underage children, who already overuse the internet, from becoming addicted. Answer the questions based on the charts.
[b]Chart One: the adult group[/b]
[img:115e-41a.jpg 1338x832]
[b]Chart Two: the parent group[/b]
[img:115e-41b.jpg 1341x966]`,
      tr: "圖一是有網路成癮風險的成人用什麼方法預防；圖二是家長用什麼方法，避免已經過度上網的未成年孩子成癮。成人最多的是「沒有用任何方法」（62.5%），其次是「培養不上網的活動或嗜好」（21.4%）。家長最多的是「設定每天上網的時間上限」（52%），「沒有用任何方法」是 16.9%。"},
    "44-46": {title: "台灣的獨立書店", text: `Independent bookstores (IB) have long been an important part of Taiwan’s cultural and intellectual life, offering more than just places to buy books. Their story began in 1981 when the first well-known Ton Shan Bookstore opened near National Taiwan University, setting an example for many others to follow. According to the Taiwan Association for Independent Bookshop Culture, Taiwan is now experiencing what is called a second wave of independent bookstores. The first generation, known as IB 1.0 generation, started a business during the 1980s and 1990s, the time of political transformation and growing democracy. These early bookstores promoted freedom of thought by selling books on literature, philosophy, and social sciences, which helped readers explore new ideas and engage in open discussions about society.
Unlike IB 1.0 generation, the IB 2.0 generation in the 21st century has adopted a brand-new development focus. Instead of politics, these bookstores center on lifestyle, creativity, and community. Many have opened in rural or suburban areas, combining literature with cafés, art galleries, or guesthouses. Their owners act as cultural guides to promote simple, meaningful living and show that happiness is not tied to wealth. Because they are free from high rents and commercial pressure, these shops can organize local events, support small producers, and provide friendly spaces for discussion. Each bookstore’s unique character adds richness to Taiwan’s culture, turning small towns into creative centers. Together, they represent a calm but powerful cultural movement that values connection, imagination, and the idea that culture can grow anywhere.`,
      tr: `第一段：獨立書店是台灣文化的重要部分。第一家有名的唐山書店 1981 年在台大附近開幕，之後很多書店跟進。1980、90 年代的書店稱為 IB 1.0，當時政治轉型、民主發展，書店賣文學、哲學、社會科學的書，推廣思想自由。
第二段：21 世紀的 IB 2.0 不再以政治為主，改重視生活風格、創意和社區。很多開在鄉村或郊區，結合咖啡館、藝廊或民宿。沒有高房租和商業壓力，所以能辦活動、支持小生產者、提供聊天的空間。`},
    "47-50": {title: "用 AI 修復受損的畫", text: `A research team at the Massachusetts Institute of Technology (MIT) has developed a new way to repair damaged paintings using artificial intelligence (AI). Normally, human experts fix paintings slowly by hand. They study each damaged area, match colors, and fill in cracks or missing parts. Some artworks can take weeks or even years to restore. Experts must also know perfectly well about an artist’s style to keep his or her painting authentic.
The AI method is much faster and goes through a different process. First, the computer scans a painting and finds all damaged areas automatically. Then it creates a digital “mask” that marks the exact spots needing to be repaired. This mask is printed on a thin polymer film, which is placed over the painting to guide the restoration material while protecting the original surface. If necessary, the film can be removed, and the artwork stays safe and unchanged. The AI also saves a digital copy of the mask to help future experts understand the restoration work. In one test, the system identified more than five thousand damaged spots and matched tens of thousands of colors in only three and a half hours.
Even with AI, human experts remain important. They check whether the AI’s work respects the artist’s style. This AI method may help museums bring damaged paintings out of storage and show them to the public again. It may also create new jobs for people interested to become digital restoration specialists and AI art technicians. Combining AI and human skill shows how technology can support art, protect cultural heritage, and give people new ways to enjoy and learn from old artworks.`,
      tr: `第一段：麻省理工學院（MIT）的研究團隊想出用 AI 修復畫作的新方法。平常是專家親手慢慢修，要檢查每個損壞的地方、配色、補裂縫，有些作品要花好幾個星期甚至好幾年，專家還要很了解畫家的風格。
第二段：AI 快得多。電腦先掃描畫作，自動找出損壞的地方，再做出數位「遮罩」，標出要修的位置。遮罩印在很薄的膜上，蓋在畫上引導修復，又能保護原作，需要時也能拿掉。AI 還會存下遮罩的數位檔，給以後的專家參考。一次測試裡，系統只用三個半小時，就找出五千多個損壞的地方，配出好幾萬種顏色。
第三段：專家還是很重要，要確認 AI 的成果有沒有尊重畫家的風格。這個方法可以讓博物館把收在倉庫裡的受損畫作再拿出來展示，也可能帶來新的工作。`}
  },
  questions: [
    // 1
    {sec: "字彙測驗", q: "The shop sells these pens in packs of a ____, which is cheaper than buying them one by one.",
     opts: ["cent", "dozen", "loaf", "meter"], ans: "B",
     exp: `【題意】這家店的筆一包十二枝，比一枝一枝買便宜。
【理由】dozen 是「一打」，也就是 12 個，in packs of a dozen 就是「一包十二枝」。
【其他選項】cent 分（錢的單位）；loaf 一條（麵包）；meter 公尺。都不能用來數筆。
【單字】pack：一包。one by one：一個一個。`},
    // 2
    {sec: "字彙測驗", q: "Ratings and reviews are important in that they can help to get more new customers and boost business ____.",
     opts: ["bakery", "curtain", "failure", "growth"], ans: "D",
     exp: `【題意】評分和評論很重要，因為能帶來更多新客人，促進生意成長。
【理由】boost 是「促進、提高」，business growth 是「生意成長」。
【其他選項】bakery 麵包店；curtain 窗簾；failure 失敗（店家不會想促進失敗）。
【單字】rating：評分。in that：因為、原因在於。customer：客人。`},
    // 3
    {sec: "字彙測驗", q: "The ____ mission of this restaurant is to offer tasty food and fast service, thereby attracting people to visit.",
     opts: ["blank", "central", "grassy", "lonely"], ans: "B",
     exp: `【題意】這家餐廳的核心任務，是提供好吃的食物和快速的服務，藉此吸引客人上門。
【理由】central 是「核心的、最重要的」，central mission 就是「核心任務」。
【其他選項】blank 空白的；grassy 長滿草的；lonely 寂寞的。都不能形容餐廳的任務。
【單字】mission：任務、使命。thereby：藉此。attract：吸引。`},
    // 4
    {sec: "字彙測驗", q: "Lily is traveling to Japan tomorrow, so she wants to know about the ____ rate of New Taiwan Dollar to Japanese Yen.",
     opts: ["advantage", "charity", "exchange", "majority"], ans: "C",
     exp: `【題意】Lily 明天要去日本，所以想知道新台幣換日圓的匯率。
【理由】exchange rate 是「匯率」，固定這樣搭配。
【其他選項】advantage 優勢；charity 慈善；majority 大多數。這三個字和 rate 放在一起都不通。
【單字】exchange：交換、兌換。the exchange rate of A to B：A 兌 B 的匯率。`},
    // 5
    {sec: "字彙測驗", q: "Some countries proposed a ____ break for sugar-free packaged drinks to encourage healthy diets and lower medical costs.",
     opts: ["flame", "gap", "panic", "tax"], ans: "D",
     exp: `【題意】有些國家提議給無糖包裝飲料減稅，鼓勵大家吃得健康，也降低醫療費用。
【理由】tax break 是固定用法，意思是「減稅、稅務優惠」。
【其他選項】flame 火焰；gap 差距；panic 恐慌。這三個字和 break 放在一起，都沒有「優惠」的意思。
【單字】propose：提議。sugar-free：無糖的。encourage：鼓勵。diet：飲食。`},
    // 6
    {sec: "字彙測驗", q: "Caregivers can ____ and track changes in an elderly patient’s health through wearable medical devices.",
     opts: ["arrest", "litter", "observe", "threaten"], ans: "C",
     exp: `【題意】照顧者可以用穿戴式醫療裝置，觀察、追蹤年長病人的健康變化。
【理由】空格用 and 和 track changes（追蹤變化）連在一起，意思要相近，所以選 observe（觀察）。
【其他選項】arrest 逮捕；litter 亂丟垃圾；threaten 威脅。
【單字】caregiver：照顧者。elderly：年長的。wearable：穿戴式的。device：裝置。`},
    // 7
    {sec: "字彙測驗", q: "Jacob cannot buy additional software until his boss ____ all purchase orders for a new joint research project.",
     opts: ["approves", "explodes", "pretends", "stitches"], ans: "A",
     exp: `【題意】老闆把新合作研究計畫的採購單全部核准之前，Jacob 不能再買其他軟體。
【理由】approve 是「核准」，approve a purchase order 就是「核准採購單」。
【其他選項】explode 爆炸；pretend 假裝；stitch 縫。
【文法】not … until …：直到……才……。
【單字】additional：額外的。purchase order：採購單。joint：共同的。`},
    // 8
    {sec: "字彙測驗", q: "Having checked the factory, the ____ responded positively to the workplace for providing clean and organized production areas.",
     opts: ["criminal", "elevator", "inspector", "journal"], ans: "C",
     exp: `【題意】檢查完工廠後，檢查員對這個工作場所給了很好的評價，因為生產區乾淨又整齊。
【理由】Having checked the factory（檢查完工廠）的主詞就是空格，會做這件事的人是 inspector（檢查員）。
【其他選項】criminal 罪犯；elevator 電梯；journal 期刊、日誌。
【文法】Having ＋ 過去分詞：表示先做完這件事，後面才發生主要的動作。
【單字】respond：回應。positively：正面地。organized：整齊的、有條理的。`},
    // 9
    {sec: "字彙測驗", q: "Companies use ____ placements with YouTubers instead of traditional ads to reach more people and increase sales.",
     opts: ["knight", "product", "receipt", "thirst"], ans: "B",
     exp: `【題意】公司不用傳統廣告，改和 YouTuber 合作置入性行銷，讓更多人看到，提高銷量。
【理由】product placement 是固定用法，意思是「置入性行銷」，把產品放進影片或節目裡。
【其他選項】knight 騎士；receipt 收據；thirst 口渴。
【單字】placement：放置。instead of：而不是。reach：接觸到。`},
    // 10
    {sec: "字彙測驗", q: "The police are now ____ online scams that use fake government websites to steal personal information.",
     opts: ["awarding", "comforting", "investigating", "persuading"], ans: "C",
     exp: `【題意】有詐騙集團用假的政府網站偷個人資料，警方正在調查。
【理由】investigate 是「調查」，警方遇到網路詐騙，要做的就是調查。
【其他選項】award 頒獎；comfort 安慰；persuade 說服。
【單字】scam：詐騙。fake：假的。steal：偷。`},
    // 11
    {sec: "字彙測驗", q: "To improve work efficiency, the rough idea of a four-day work week is starting to ____ in some companies.",
     opts: ["emerge", "interpret", "loosen", "rebel"], ans: "A",
     exp: `【題意】為了提高工作效率，有些公司開始出現「一週上班四天」的初步想法。
【理由】emerge 是「出現、浮現」。主詞是 idea（想法），後面也沒有受詞，用 emerge 剛好。
【其他選項】interpret 解釋；loosen 鬆開；rebel 反抗。
【單字】improve：提高、改善。efficiency：效率。rough：粗略的、初步的。`},
    // 12
    {sec: "字彙測驗", q: "Low ____ can make the air feel cooler, even if the temperature is fairly high in places at the same latitude.",
     opts: ["fulfillment", "humidity", "motivation", "reference"], ans: "B",
     exp: `【題意】在緯度相同的地方，就算氣溫相當高，只要溼度低，空氣就會感覺比較涼。
【理由】humidity 是「溼度」。溼度低，會讓人覺得空氣比較涼。
【其他選項】fulfillment 實現、滿足；motivation 動力；reference 參考。
【單字】temperature：溫度。latitude：緯度。even if：就算。`},
    // 13
    {sec: "字彙測驗", q: "Henry ____ the bill, saying he was charged for dishes he never ordered and asked the waiter to review it again.",
     opts: ["disputed", "imitated", "launched", "offended"], ans: "A",
     exp: `【題意】Henry 對帳單有意見，說裡面有他沒點的菜，請服務生再檢查一次。
【理由】dispute 是「提出異議、爭論」。後面說他被多收了沒點的菜錢，所以是對帳單有意見。
【其他選項】imitate 模仿；launch 推出、發射；offend 冒犯。
【單字】bill：帳單。charge：收費。review：再檢查一次。`},
    // 14
    {sec: "字彙測驗", q: "The teacher felt very ____ towards her student who asked for a leave of absence due to severe family problems.",
     opts: ["grammatical", "mountainous", "primitive", "sympathetic"], ans: "D",
     exp: `【題意】學生因為家裡有嚴重的問題來請假，老師很同情這位學生。
【理由】feel sympathetic towards 是「同情某人」。
【其他選項】grammatical 文法的；mountainous 多山的；primitive 原始的。
【單字】leave of absence：請假。due to：因為。severe：嚴重的。`},
    // 15
    {sec: "字彙測驗", q: "Despite the short notice, Jenny managed to prepare ____ for the project briefing and met her clients’ expectations.",
     opts: ["adequately", "athletically", "shamefully", "stingily"], ans: "A",
     exp: `【題意】雖然通知得很臨時，Jenny 還是為專案簡報做了充分的準備，達到客戶的期望。
【理由】adequately 是「充分地、足夠地」。準備充分，才能達到客戶的期望。
【其他選項】athletically 運動方面地；shamefully 可恥地；stingily 小氣地。
【單字】despite：儘管。short notice：臨時通知。manage to：設法做到。briefing：簡報。expectation：期望。`},
    // 16
    {sec: "對話測驗", q: `Charlotte: Kyle, I could barely sleep last night. The music was too loud from your apartment!
Kyle: Oh no, I’m really sorry about that. We were throwing a birthday party for my friend, and we didn’t realize how loud we were getting.
Charlotte: I understand, but the music and shouting went on until 2 a.m.! ____
Kyle: I’ll make sure it doesn’t happen again. Thanks for letting me know.`,
     opts: ["How many guests are you inviting?", "Did you guys go grocery shopping?", "Would you mind turning up the volume?", "Could you please keep it down next time?"], ans: "D",
     exp: `【題意】Charlotte 抱怨 Kyle 家的音樂和喊叫聲吵到半夜兩點。「＿＿」Kyle 說「我保證不會再發生，謝謝你告訴我」。
【理由】Could you please keep it down next time?（下次可以小聲一點嗎？）是提出要求，後面剛好接 Kyle 的保證。
【其他選項】
・How many guests are you inviting?（你要邀請多少客人？）派對已經結束了，問這個沒有意義。
・Did you guys go grocery shopping?（你們有去買菜嗎？）和噪音無關。
・Would you mind turning up the volume?（可以把音量調大嗎？）和抱怨太吵相反。
【單字】barely：幾乎不。throw a party：辦派對。keep it down：小聲一點。turn up：調大。`},
    // 17
    {sec: "對話測驗", q: `Leo: Oh no, I’m out of money again this month!
Sherry: How did that happen? Didn’t you plan your budget?
Leo: Not really... I usually just spend what I have without thinking ahead.
Sherry: That’s why ____ It helps you avoid problems and get ready for the future.`,
     opts: ["it’s necessary to manage your finances early.", "you should spend your money once you earn it.", "it’s acceptable to think about money until later.", "you can ignore budgeting when you are young."], ans: "A",
     exp: `【題意】Leo 這個月又沒錢了，他平常有多少就花多少。Sherry 說「所以＿＿這能幫你避免問題，為未來做準備」。
【理由】it’s necessary to manage your finances early.（早點管理自己的財務是必要的。）和後面「避免問題、為未來做準備」接得起來。
【其他選項】
・you should spend your money once you earn it.（一賺到錢就該花掉。）這正是 Leo 的問題。
・it’s acceptable to think about money until later.（以後再想錢的事也沒關係。）和「為未來做準備」相反。
・you can ignore budgeting when you are young.（年輕時可以不管預算。）也是相反的建議。
【單字】budget：預算。finances：財務。ahead：事先。ignore：忽略。`},
    // 18
    {sec: "對話測驗", q: `Amy: Hey, did you see that influencer’s new post? She’s promoting a skincare product.
Bill: Oh yeah, I saw that. ____
Amy: I feel the same. I had an awful experience with her. I bought perfume that she recommended, and it smelled nothing like what she said!
Bill: That’s disappointing. I guess we have to do some research before buying things online!`,
     opts: ["She’s given really useful skincare routine suggestions.", "It’s getting hard to know whether influencers’ reviews are real.", "Her video went viral in just a few days with thousands of comments.", "The price was more reasonable than what’s sold on the official website."], ans: "B",
     exp: `【題意】Amy 說有個網紅在推薦保養品。Bill 說「我有看到。＿＿」Amy 說「我也這樣覺得」，還說自己買過這個網紅推薦的香水，味道和說的完全不一樣。
【理由】It’s getting hard to know whether influencers’ reviews are real.（愈來愈難知道網紅的評價是不是真的。）Amy 的壞經驗剛好支持這個懷疑。
【其他選項】
・She’s given really useful skincare routine suggestions.（她給的保養建議很實用。）是稱讚，和 Amy 的壞經驗矛盾。
・Her video went viral in just a few days with thousands of comments.（她的影片幾天就爆紅，有幾千則留言。）只是說影片很紅，和後面的壞經驗無關。
・The price was more reasonable than what’s sold on the official website.（價錢比官網更合理。）在講價錢，和後面的話無關。
【單字】influencer：網紅。promote：宣傳。awful：很糟的。go viral：爆紅。`},
    // 19
    {sec: "對話測驗", q: `Customer: Excuse me, I’m ready to order, but I don’t see any menus here.
Waiter: Oh, we’ve switched to a QR code system. Just scan this code with your phone to view the menu and place your order online.
Customer: Oh, I didn’t know that. ____
Waiter: No worries! Let me grab you a printed menu right away. You can still order with me at the table.`,
     opts: ["I don’t have my phone with me today.", "I prefer using digital menus over paper ones.", "I have the restaurant’s app installed on my phone.", "I’ve already charged my phone to a full battery."], ans: "A",
     exp: `【題意】客人說沒看到菜單，服務生說改用手機掃 QR code 點餐。客人回答「我不知道耶。＿＿」，服務生說「沒關係，我馬上拿紙本菜單給你」。
【理由】I don’t have my phone with me today.（我今天沒帶手機。）沒有手機就不能掃碼，所以服務生才去拿紙本菜單。
【其他選項】
・I prefer using digital menus over paper ones.（比起紙本，我比較喜歡電子菜單。）這樣就不需要紙本。
・I have the restaurant’s app installed on my phone.（我手機裡有裝這家餐廳的 app。）有手機就能掃碼。
・I’ve already charged my phone to a full battery.（我的手機已經充飽電。）一樣能掃碼。
【單字】switch to：改用。scan：掃描。place an order：點餐、下單。grab：拿。`},
    // 20
    {sec: "對話測驗", q: `Eric: Our flight got canceled because of the typhoon. The airline told me it was a natural disaster, so they weren’t responsible for our accommodation.
Mia: Oh no! That means ____
Eric: Yeah, we should look online soon before all the nearby hotels are booked.
Mia: Good idea. Let’s find somewhere to stay until the weather gets better.`,
     opts: ["someone else will handle our accommodation.", "we’ll need to organize a place to stay on our own.", "the airline will book a hotel for us before we arrive.", "we can forget about the weather until the flight resumes."], ans: "B",
     exp: `【題意】颱風讓班機取消，航空公司說這是天災，不負責住宿。Mia 說「糟糕！那就表示＿＿」Eric 說「對，要趕快上網找，不然附近的飯店都會被訂滿」。
【理由】we’ll need to organize a place to stay on our own.（我們要自己安排住的地方。）和「趕快上網找飯店」接得起來。
【其他選項】
・someone else will handle our accommodation.（別人會處理我們的住宿。）和航空公司不負責矛盾。
・the airline will book a hotel for us before we arrive.（航空公司會先幫我們訂好飯店。）也和航空公司不負責矛盾。
・we can forget about the weather until the flight resumes.（班機恢復之前，可以不用管天氣。）和找飯店無關。
【單字】accommodation：住宿。natural disaster：天災。on one’s own：靠自己。resume：恢復。`},
    // 21
    {sec: "對話測驗", q: `Alex: After learning about the political systems in Germany, Canada, and Japan, I really admire democracy. ____
Jamie: That’s true. In democratic countries, citizens can vote for their leaders and express their opinions freely.
Alex: Exactly. That’s why democracy is so precious and hard-won. We shouldn’t take it for granted.
Jamie: I agree. People need to value their rights and use them responsibly.`,
     opts: ["It encourages people to remain neutral about political issues.", "It forces citizens to agree with the decisions of the government.", "It allows people to have a say in decisions that affect their lives.", "It limits how much individuals can express their personal opinions."], ans: "C",
     exp: `【題意】Alex 說自己很欣賞民主。「＿＿」Jamie 說「沒錯，在民主國家，公民可以投票選領導人，也能自由表達意見」。
【理由】It allows people to have a say in decisions that affect their lives.（民主讓大家對影響自己生活的決定有發言權。）和 Jamie 說的投票、自由表達一致。
【其他選項】
・It encourages people to remain neutral about political issues.（鼓勵大家對政治議題保持中立。）投票和表達意見是參與，不是中立。
・It forces citizens to agree with the decisions of the government.（強迫公民同意政府的決定。）和民主相反。
・It limits how much individuals can express their personal opinions.（限制個人表達意見。）和「自由表達意見」矛盾。
【單字】democracy：民主。have a say in：對……有發言權。hard-won：得來不易的。take … for granted：把……當成理所當然。`},
    // 22
    {sec: "對話測驗", q: `Interviewer: Paul, why do you want to find a part-time job?
Paul: Prices are going up on almost everything. Honestly, I can’t stand this anymore. My pocket money can no longer cover my expenses now.
Interviewer: I see. As a business major, ____
Paul: I think it’s partly because of the rising tariffs on imports and exports. Our economy depends on global trade. That probably makes prices go up.`,
     opts: ["what do you think causes this?", "how do you find partners for this?", "how are your expenses allocated?", "what are the tariffs for each country?"], ans: "A",
     exp: `【題意】Paul 說什麼都變貴，零用錢不夠用，所以想打工。面試官說「你是商科學生，＿＿」Paul 回答「我想部分原因是進出口的關稅提高」。
【理由】what do you think causes this?（你覺得是什麼造成的？）Paul 回答的是原因，所以面試官問的就是原因。
【其他選項】
・how do you find partners for this?（你怎麼找合作夥伴？）和物價無關。
・how are your expenses allocated?（你的開銷怎麼分配？）Paul 沒有說自己的錢怎麼分配。
・what are the tariffs for each country?（每個國家的關稅是多少？）Paul 沒有說各國的數字。
【單字】expense：開銷。major：主修某科的學生。tariff：關稅。allocate：分配。can’t stand：受不了。`},
    // 23
    {sec: "對話測驗", q: `Ethan: How was your vacation in the Netherlands? I heard you visited the floating farm in the Rotterdam port!
Sandy: Fantastic! It’s actually the world’s first floating dairy farm. The farm suddenly becomes well-known worldwide.
Ethan: ____ I’m planning a week’s paid vacation in Europe.
Sandy: Look at this photo. Visitors are watching cows making milk on the water platform! The floating farm is now home to cows that live and graze on the farm.`,
     opts: ["Have your family gone swimming in the ocean?", "Would you talk about the shrinking land problem?", "Are flower products out of stock in the Rotterdam port?", "Could you show me why the tourist spot is popular?"], ans: "D",
     exp: `【題意】Sandy 說荷蘭鹿特丹港有世界第一座水上酪農場，一下子變得很有名。Ethan 說「＿＿我打算請一週有薪假去歐洲」。Sandy 說「你看這張照片」，接著介紹農場。
【理由】Could you show me why the tourist spot is popular?（可以讓我看看這個景點為什麼受歡迎嗎？）Sandy 拿出照片說明，正好回答這個問題。
【其他選項】
・Have your family gone swimming in the ocean?（你的家人有去海裡游泳嗎？）和農場無關。
・Would you talk about the shrinking land problem?（可以談談土地變少的問題嗎？）Sandy 接著講的是遊客看牛，沒有談土地。
・Are flower products out of stock in the Rotterdam port?（鹿特丹港的花卉產品缺貨了嗎？）和農場無關。
【單字】floating：漂浮的。dairy farm：酪農場。paid vacation：有薪假。graze：吃草。out of stock：缺貨。`},
    // 24
    {sec: "對話測驗", q: `Roger: I’m struggling with this profit line graph for the first half of the year. Why did the profits drop in March?
Rina: Well, do you remember we bought a new machine that month, about two million dollars’ worth? We stopped production for a few days to replace the old machine.
Roger: You made a good point! ____ Does that mean the investment worked?
Rina: Exactly! As you can see, the new machine increased our profits for the three consecutive months, all the way up from April to June. Our strategy really paid off.`,
     opts: ["The production has slowed down.", "The graph you used had an error in it.", "The profits peaked a few months later.", "The line has continued to drop gradually."], ans: "C",
     exp: `【題意】Roger 看上半年的獲利折線圖，問三月為什麼下降。Rina 說那個月買了新機器，停工幾天。Roger 說「有道理！＿＿這表示投資有用嗎？」Rina 說「沒錯，四月到六月的獲利連續三個月上升」。
【理由】The profits peaked a few months later.（幾個月後，獲利到達最高點。）和四到六月一路上升一致，後面才會問「投資有用嗎」。
【其他選項】
・The production has slowed down.（生產變慢了。）和獲利上升不合。
・The graph you used had an error in it.（你用的圖表有錯。）兩個人都在用這張圖討論，沒有說它錯。
・The line has continued to drop gradually.（折線一直慢慢下降。）和連續上升相反。
【單字】profit：獲利。replace：更換。peak：到達最高點。consecutive：連續的。pay off：有成果。`},
    // 25
    {sec: "對話測驗", q: `Tour guide: Welcome to our Eastern Taiwan Adventure! This guided tour will take you to explore the beauty of eastern Taiwan while learning its culture.
Tourist: Wow, that’s awesome! It’ll be a great opportunity to experience the local culture.
Tour guide: Definitely! ____ It’s a wonderful way to connect with local heritage.
Tourist: That sounds really meaningful. I can’t wait to learn more!`,
     opts: ["We’ll stop at convenience stores so you can use the restroom facilities.", "You’ll find out that Taiwan is located in the northwestern Pacific Ocean.", "You’ll have a gym and swimming pool to use during your stay at the hotel.", "We’ll visit an indigenous village where you can try traditional weaving."], ans: "D",
     exp: `【題意】導遊介紹東台灣之旅，可以看風景，也可以認識文化。導遊說「＿＿這是接觸在地文化資產的好方法」，遊客說「聽起來很有意義」。
【理由】We’ll visit an indigenous village where you can try traditional weaving.（我們會去原住民部落，你可以體驗傳統編織。）這就是接觸在地文化。
【其他選項】
・We’ll stop at convenience stores so you can use the restroom facilities.（我們會停在便利商店，讓你上廁所。）和文化無關。
・You’ll find out that Taiwan is located in the northwestern Pacific Ocean.（你會知道台灣在西北太平洋。）是地理知識，不是體驗文化。
・You’ll have a gym and swimming pool to use during your stay at the hotel.（住飯店時可以用健身房和游泳池。）和文化無關。
【單字】indigenous：原住民的。weaving：編織。heritage：文化資產。restroom：廁所。`},
    // 26
    {sec: "綜合測驗", g: "26-29", q: "空格 ①",
     opts: ["will be depicting", "are depicting", "were depicted", "have depicted"], ans: "C",
     exp: `【題意】相反地，男性角色被描寫成英勇的救星。
【理由】男性角色是「被」描寫，要用被動語態 be ＋ 過去分詞；前一句講早期動畫，用的是過去式，所以選 were depicted。
【其他選項】will be depicting、are depicting、have depicted 都是主動，意思會變成「男性角色去描寫別人」。
【文法】depict A as B：把 A 描寫成 B。改成被動就是 A be depicted as B。
【單字】heroic：英勇的。savior：救星。in contrast：相反地。`},
    // 27
    {sec: "綜合測驗", g: "26-29", q: "空格 ②",
     opts: ["however", "as usual", "for instance", "similarly"], ans: "A",
     exp: `【題意】不過，這些年來，迪士尼開始挑戰這些慣例。
【理由】前面說早期動畫把女性寫得很被動，後面說迪士尼開始改變，前後相反，用 however（不過）。
【其他選項】as usual 像平常一樣；for instance 例如；similarly 同樣地。都沒有轉折的意思。
【單字】challenge：挑戰、質疑。convention：慣例。`},
    // 28
    {sec: "綜合測驗", g: "26-29", q: "空格 ③",
     opts: ["evidence", "independence", "hesitation", "relaxation"], ans: "B",
     exp: `【題意】艾莎、木蘭、梅莉達、莫娜這些角色，展現出獨立、領導力和自立。
【理由】空格和 leadership（領導力）、self-reliance（自立）並列，後面又說她們有能力、有自信，所以選 independence（獨立）。
【其他選項】evidence 證據；hesitation 猶豫；relaxation 放鬆。都不能和領導力、自立並列。
【單字】demonstrate：展現。capable：有能力的。confident：有自信的。`},
    // 29
    {sec: "綜合測驗", g: "26-29", q: "空格 ④",
     opts: ["the discussion of politics", "the opposite of heroism", "several award-winning records", "limited racial representations"], ans: "D",
     exp: `【題意】另外，媒體研究指出，迪士尼過去呈現的種族很有限，不過最近的電影慢慢在改善，走向「各種族都該有平等的權利和待遇」。
【理由】後面說「各種族都該平等」，可見前面講的是種族不夠多元，選 limited racial representations（有限的種族呈現）。
【其他選項】the discussion of politics 政治的討論；the opposite of heroism 和英雄精神相反的事；several award-winning records 幾項得獎紀錄。都和種族平等無關。
【單字】racial：種族的。representation：呈現。gradual：逐漸的。treatment：對待。`},
    // 30
    {sec: "綜合測驗", g: "30-33", q: "空格 ①",
     opts: ["household goods", "filmmaking apps", "bluetooth headsets", "timekeeping devices"], ans: "D",
     exp: `【題意】智慧手錶的角色，已經從單純的計時裝置變成多功能的穿戴裝置。
【理由】手錶本來就是用來看時間的，所以選 timekeeping devices（計時裝置）。
【其他選項】household goods 家庭用品；filmmaking apps 拍片 app；bluetooth headsets 藍牙耳機。都不是手錶原本的功能。
【文法】evolve from A to B：從 A 演變成 B。
【單字】multifunctional：多功能的。wearable：穿戴裝置。feature：功能。`},
    // 31
    {sec: "綜合測驗", g: "30-33", q: "空格 ②",
     opts: ["lasts a very long time", "provides a broken function", "remains a big challenge", "receives a high-quality response"], ans: "C",
     exp: `【題意】可是，智慧手錶的電池撐不久，仍然是一大難題，科學家因此開始尋找新的供電方法。
【理由】limited battery life（電池續航力有限）是缺點，後面又說科學家在找解決方法，所以選 remains a big challenge（仍然是很大的挑戰）。
【其他選項】
・lasts a very long time（撐很久）：和「有限」矛盾。
・provides a broken function（提供壞掉的功能）：意思不通。
・receives a high-quality response（得到高品質的回應）：和找解決方法無關。
【單字】battery life：電池續航力。innovative：創新的。solution：解決方法。`},
    // 32
    {sec: "綜合測驗", g: "30-33", q: "空格 ③",
     opts: ["to produce", "by producing", "producing for", "produced by"], ans: "D",
     exp: `【題意】靠汗水供電的智慧手錶，能量來自人運動時身體流出的汗。
【理由】汗水是「被」身體製造出來的，所以用過去分詞 produced by 修飾前面的 sweat，等於 the sweat which is produced by the human body。
【其他選項】to produce、by producing、producing for 都是主動，意思會變成汗水去製造身體。
【文法】名詞 ＋ 過去分詞：表示「被……的」。
【單字】collect：收集。physical activity：身體活動、運動。`},
    // 33
    {sec: "綜合測驗", g: "30-33", q: "空格 ④",
     opts: ["abstract art", "electric power", "high nutrition", "personal bias"], ans: "B",
     exp: `【題意】人的汗水裡有少量的化合物和離子，可以轉換成能用的電力。
【理由】整篇在講用汗水替手錶供電，所以選 electric power（電力）。
【其他選項】abstract art 抽象藝術；high nutrition 高營養；personal bias 個人偏見。都和供電無關。
【單字】chemical compound：化合物。convert … into …：把……轉換成……。usable：能用的。`},
    // 34
    {sec: "綜合測驗", g: "34-37", q: "空格 ①",
     opts: ["prevent...from", "add...to", "describe...as", "bring...in"], ans: "C",
     exp: `【題意】專家把這種情況描述成整個社區的創傷，需要大家一起療癒。
【理由】describe A as B 是「把 A 描述成 B」。A 是 this condition（這種情況），B 是 a community-wide trauma（整個社區的創傷）。
【其他選項】prevent … from … 阻止……；add … to … 把……加到……；bring … in 把……帶進來。放進句子都不通。
【單字】trauma：創傷。community-wide：整個社區的。collective：集體的。healing：療癒。`},
    // 35
    {sec: "綜合測驗", g: "34-37", q: "空格 ②",
     opts: ["reports", "reported", "reporting", "to report"], ans: "B",
     exp: `【題意】2022 年英國熱浪之後接受調查的人裡，超過一半說自己的心理健康受到負面影響，例如焦慮、睡不好。
【理由】主詞是 Over half of the people，surveyed 只是修飾 people，所以這句還缺主要動詞。事情發生在 2022 年，用過去式 reported。
【其他選項】reports 是給單數主詞用的現在式；reporting、to report 不能當主要動詞。
【文法】people surveyed ＝ people who were surveyed，被調查的人。
【單字】survey：調查。heatwave：熱浪。anxiety：焦慮。disruption：干擾。`},
    // 36
    {sec: "綜合測驗", g: "34-37", q: "空格 ③",
     opts: ["have higher employment rates", "face greater negative effects", "experience fewer mental problems", "enjoy more outdoor activities"], ans: "B",
     exp: `【題意】另外，研究顯示，資源比較少的人受到的負面影響更大。
【理由】後面用 For instance 舉例：低收入者大約一半有創傷後壓力，比一般人高很多，所以選 face greater negative effects（受到更大的負面影響）。
【其他選項】
・have higher employment rates（就業率比較高）：和例子無關。
・experience fewer mental problems（心理問題比較少）：和例子相反。
・enjoy more outdoor activities（有更多戶外活動）：和例子無關。
【單字】resource：資源。low-income：低收入的。significantly：明顯地。employment：就業。`},
    // 37
    {sec: "綜合測驗", g: "34-37", q: "空格 ④",
     opts: ["scarcely", "remotely", "roughly", "smoothly"], ans: "D",
     exp: `【題意】人際關係緊密的社區，比較能應付困難，災後也恢復得比較順利。
【理由】前面說「比較能應付困難」，and 後面也要是好的結果，所以選 smoothly（順利地）。
【其他選項】scarcely 幾乎不；remotely 遙遠地；roughly 大約、粗略地。
【單字】connection：連結。handle：應付。recover from：從……恢復。disaster：災難。`},
    // 38
    {sec: "閱讀測驗", g: "38-40", q: "Which of the following is the most likely to release the statistics of Taiwan’s exports and imports?",
     opts: ["Ministry of Labor.", "Ministry of Education.", "Ministry of Finance.", "Ministry of Foreign Affairs."], ans: "C",
     exp: `【題意】下列哪個單位最可能公布台灣的進出口統計？
【理由】Ministry of Finance 是財政部。海關屬於財政部，所以進出口統計由財政部公布。
【其他選項】Ministry of Labor 勞動部；Ministry of Education 教育部；Ministry of Foreign Affairs 外交部。都不是負責進出口統計的單位。
【單字】release：公布。statistics：統計資料。ministry：（政府的）部。`},
    // 39
    {sec: "閱讀測驗", g: "38-40", q: "According to the chart, which of the following statements is true?",
     opts: ["Germany and South Korea had a negative percentage change in their exports.", "China and Singapore had the same increase of 5.8 percentage points in their exports.", "Taiwan and Hong Kong imported more than they exported in the first quarter of the year.", "The US and Japan had a huge difference between exports and imports from January to March."], ans: "A",
     exp: `【題意】根據圖表，哪一句是對的？
【理由】德國出口 −5.7%，南韓出口 −0.6%，兩個都是負的。
【其他選項】
・中國和新加坡出口都增加 5.8 個百分點：中國出口是 5.8%，但新加坡的 5.8% 是進口，出口是 2.8%。
・台灣和香港第一季的進口比出口多：圖上是和去年比的增減率，不是金額，看不出誰多誰少。
・美國和日本的進出口差很多：美國是 25% 和 3.2%，差很多；日本是 1.3% 和 3.2%，只差 1.9 個百分點。
【單字】year-on-year：和去年同期相比。percentage point：百分點。negative：負的。`},
    // 40
    {sec: "閱讀測驗", g: "38-40", q: "Which of the following statements can be inferred from the chart?",
     opts: ["Taiwan’s government would help upgrade the economy by decreasing exports.", "The South Korean government would make efforts to improve exports and imports.", "Imports of goods and services into the US would stop entirely by the end of 2025.", "Decreasing exports and increasing imports would cause China’s economy to boom in 2025."], ans: "B",
     exp: `【題意】從圖表可以推論出哪一句？
【理由】南韓的出口是 −0.6%，進口是 −1.8%，兩個都下降，所以可以推論南韓政府會努力改善進出口。
【其他選項】
・台灣政府會靠減少出口來提升經濟：台灣的出口比去年同期多 20.6%，圖表看不出要減少出口。
・美國的進口會在 2025 年底前完全停止：美國的進口增加 25%，看不出會停止。
・出口減少、進口增加會讓中國的經濟在 2025 年變好：中國是出口增加、進口減少，和這句相反。
【單字】infer：推論。make efforts：努力。upgrade：提升。boom：繁榮。`},
    // 41
    {sec: "閱讀測驗", g: "41-43", q: "What is the main purpose of these two charts?",
     opts: ["The types of online events people like to attend.", "The reasons why people become addicted to the internet.", "The digital tools whose features attract different internet users.", "The methods people use for the prevention of internet addiction."], ans: "D",
     exp: `【題意】這兩張圖表的主要目的是什麼？
【理由】說明文字說，圖一是成人怎麼預防網路成癮，圖二是家長怎麼避免孩子成癮，所以是「預防網路成癮的方法」。
【其他選項】
・大家喜歡參加的線上活動類型：圖表沒有提到。
・人為什麼會網路成癮：圖表列的是預防的方法，不是成癮的原因。
・吸引不同網友的數位工具：圖表裡的數位工具是用來管理上網，不是吸引網友。
【單字】purpose：目的。method：方法。prevention：預防。addiction：成癮。`},
    // 42
    {sec: "閱讀測驗", g: "41-43", q: "Which of the following statements is true?",
     opts: ["Parents tend to be more active than adults in avoiding internet overuse.", "Both adult and parent groups stop internet use completely in their daily life.", "Over two-thirds of parents do nothing to limit internet use for their children.", "Nearly all of the adults try to develop new habits to reduce their internet usage."], ans: "A",
     exp: `【題意】哪一句是對的？
【理由】成人有 62.5% 沒有用任何方法，家長只有 16.9%，可見家長比較積極。
【其他選項】
・成人和家長都完全不上網：圖表列的多半是限制時間、改變習慣；「不讓孩子用手機」的家長也只有 8.9%。
・超過三分之二的家長沒有限制孩子上網：沒有用任何方法的家長只有 16.9%。
・幾乎所有成人都在培養新習慣來減少上網：成人有 62.5% 沒有用任何方法。
【單字】tend to：傾向。overuse：過度使用。two-thirds：三分之二。`},
    // 43
    {sec: "閱讀測驗", g: "41-43", q: "Which of the following strategies is [uu]NOT[/uu] listed by either groups in the charts?",
     opts: ["Limiting daily internet use time.", "Developing good offline habits or hobbies.", "Completing tasks before the use of the internet.", "Restricting the purchase of tablets or phones."], ans: "D",
     exp: `【題意】哪一個方法「沒有」出現在圖表裡？
【理由】Restricting the purchase of tablets or phones（限制購買平板或手機）兩張圖都沒有。圖上有的是限制「使用」，不是限制「購買」。
【其他選項】這三個圖上都有：
・Limiting daily internet use time：兩張圖都有「設定每天上網的時間上限」。
・Developing good offline habits or hobbies：成人是「培養不上網的活動或嗜好」，家長是「鼓勵不上網的活動和興趣」。
・Completing tasks before the use of the internet：兩張圖都有「先做完事情再上網」。
【單字】strategy：方法、策略。restrict：限制。purchase：購買。`},
    // 44
    {sec: "閱讀測驗", g: "44-46", q: "What is this passage mainly about?",
     opts: ["The growing popularity of cafés and guesthouses.", "The economic problems of independent bookstores.", "The changing role of independent bookstores in Taiwan.", "The biological impact of independent bookstores in Taiwan."], ans: "C",
     exp: `【題意】這篇文章主要在講什麼？
【理由】第一段講 1980、90 年代的書店推廣思想自由，第二段講 21 世紀的書店重視生活和社區。整篇在講台灣獨立書店的角色怎麼改變。
【其他選項】
・咖啡館和民宿愈來愈受歡迎：咖啡館和民宿只是新一代書店結合的東西，是細節。
・獨立書店的經濟問題：文章反而說這些書店沒有高房租和商業壓力。
・獨立書店對生物的影響：biological 是「生物的」，文章講的是文化。
【單字】mainly：主要。role：角色。economic：經濟的。`},
    // 45
    {sec: "閱讀測驗", g: "44-46", q: "According to the passage, what is the major difference between IB 1.0 and IB 2.0?",
     opts: ["IB 1.0 valued political freedom; IB 2.0 promotes creative living.", "IB 1.0 sold books published locally; IB 2.0 imports foreign books.", "IB 1.0 started in small towns; IB 2.0 makes businesses grow in big cities.", "IB 1.0 focused on operational costs; IB 2.0 centers on local cuisine development."], ans: "A",
     exp: `【題意】根據文章，IB 1.0 和 IB 2.0 最大的不同是什麼？
【理由】第一段說 1.0 推廣思想自由（promoted freedom of thought），背景是政治轉型和民主發展；第二段說 2.0 重視生活風格、創意和社區（lifestyle, creativity, and community）。
【其他選項】
・1.0 賣本地出版的書、2.0 進口外國書：文章沒有提到。
・1.0 從小鎮開始、2.0 在大城市發展：說反了。第一家有名的唐山書店開在台大附近，2.0 很多開在鄉村或郊區。
・1.0 重視營運成本、2.0 重視地方美食：文章沒有提到。
【單字】independent：獨立的。transformation：轉變。promote：推廣。rural：鄉村的。suburban：郊區的。`},
    // 46
    {sec: "閱讀測驗", g: "44-46", q: "According to the passage, what can be inferred about today’s independent bookstores?",
     opts: ["They compete mainly with online sellers for higher profits.", "They connect people through art and reading in shared spaces.", "They rely on the grant from the government to stay in business.", "They avoid cultural events to reduce financial pressure in cities."], ans: "B",
     exp: `【題意】根據文章，關於現在的獨立書店，可以推論出什麼？
【理由】第二段說書店結合咖啡館、藝廊或民宿，會辦在地活動，也提供討論的空間，所以是「在共用的空間裡，用藝術和閱讀把人連在一起」。
【其他選項】
・主要和網路賣家競爭，追求更高的利潤：文章沒有提到網路賣家，還說幸福和財富沒有綁在一起。
・靠政府補助才能經營：文章沒有提到。
・避免辦文化活動來減少城市裡的財務壓力：相反，這些書店會辦在地活動，而且很多不在城市。
【單字】compete with：和……競爭。shared：共用的。grant：補助金。stay in business：繼續經營。`},
    // 47
    {sec: "閱讀測驗", g: "47-50", q: "According to the passage, why does traditional restoration take a very long time?",
     opts: ["Experts must create a new way to fix the painting.", "Experts must print a film and place it on the artwork.", "Experts must write a report for future restoration work.", "Experts must check damaged areas and match colors by hand."], ans: "D",
     exp: `【題意】根據文章，傳統的修復為什麼要花很久？
【理由】第一段說專家「slowly by hand」（用手慢慢修），要檢查每個損壞的地方、配色、補裂縫。
【其他選項】
・專家要想出新的修復方法：文章沒有這樣說，新方法是研究團隊用 AI 做的。
・專家要印一張膜蓋在畫上：這是 AI 的做法。
・專家要為以後的修復寫報告：文章沒有提到。留給以後專家參考的，是 AI 存的數位遮罩。
【單字】restoration：修復。damaged：損壞的。crack：裂縫。by hand：用手。`},
    // 48
    {sec: "閱讀測驗", g: "47-50", q: "Which of the following shows the correct order of some steps in the AI restoration method?",
     opts: ["Scan a painting → Create a digital mask → Print the mask on a film", "Place a film on a painting → Scan the painting → Remove the film", "Scan a painting → Print a digital mask on a film → Create the mask", "Save a digital copy → Create the film → Print a digital mask on a film"], ans: "A",
     exp: `【題意】哪一個是 AI 修復步驟的正確順序？
【理由】第二段的順序是：First, the computer scans a painting（先掃描畫作）→ Then it creates a digital mask（再做出數位遮罩）→ This mask is printed on a thin polymer film（把遮罩印在薄膜上）。
【其他選項】
・先放膜，再掃描，最後拿掉膜：要先掃描、做好遮罩，才有膜可以放。
・先掃描，再把遮罩印在膜上，最後做遮罩：遮罩要先做出來，才能印。
・先存數位檔，再做膜，最後印遮罩：沒有第一步的掃描，也沒有做遮罩。
【單字】order：順序。scan：掃描。mask：遮罩。film：薄膜。`},
    // 49
    {sec: "閱讀測驗", g: "47-50", q: "According to the passage, what is the benefit for museums to use AI?",
     opts: ["They can sell more digital copies to the public.", "They can replace all human workforce with robots.", "They can repair paintings faster and put them on display.", "They can create art styles that have never existed before."], ans: "C",
     exp: `【題意】根據文章，博物館用 AI 有什麼好處？
【理由】第二段說 AI「much faster」（快得多），第三段說可以把受損的畫從倉庫拿出來，再展示給大眾看。
【其他選項】
・賣更多數位複製品給大眾：文章裡的數位檔是給專家參考，沒有要賣。
・用機器人取代所有人力：第三段說專家還是很重要。
・創造從來沒有過的藝術風格：AI 是修復原作，要尊重畫家本來的風格。
【單字】benefit：好處。on display：展示中。storage：存放、倉庫。workforce：人力。`},
    // 50
    {sec: "閱讀測驗", g: "47-50", q: "According to the passage, what is this AI technology [uu]NOT[/uu] designed to do?",
     opts: ["Make the restoration process more efficiently.", "Take over the jobs and decisions of human experts.", "Provide digital records for future conservation needs.", "Help experts identify the damaged spots on paintings."], ans: "B",
     exp: `【題意】根據文章，這項 AI 技術「不是」用來做什麼？
【理由】第三段說 human experts remain important（專家還是很重要），要由專家確認 AI 的成果，所以 AI 不是用來取代專家的工作和決定。
【其他選項】這三個都是 AI 做得到的事：
・Make the restoration process more efficiently：讓修復更有效率。
・Provide digital records for future conservation needs：留下數位紀錄，給以後的保存工作用。
・Help experts identify the damaged spots on paintings：幫專家找出畫上損壞的地方。
【單字】take over：接手、取代。conservation：保存、維護。identify：找出、辨認。`}
  ]
});
