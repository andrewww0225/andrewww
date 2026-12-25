// 學科能力測驗 英文 111 學年度，51 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-111", name: "111 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["B", "A", "C", "A", "A", "C", "B", "D", "D", "B", "A", "D", "C", "B", "D", "D", "A", "D", "C", "A", "C", "I", "F", "H", "D", "G", "J", "E", "A", "B", "D", "A", "C", "B", "B", "A", "C", "C", "D", "A", "B", "B", "D", "C", "A", "D", "／", "／", "CD"],
  passages: {
    "11-15": {title: "書鎮", text: `A book town is a rural town in which second-hand and antiquarian bookshops are concentrated. The concept was __11__ by Richard Booth, who opened the first second-hand bookshop in Hay-on-Wye, UK in 1961. Following him, many local people opened their own bookshops, and the small town soon became a model of sustainable rural development and tourism. Since the 1970s, book towns like Hay-on-Wye __12__ up all over the world.
Although all book towns have a great number of bookshops, that’s where the similarities __13__. Each of these towns shows unique features of its own. Some have many small private shops, while others have organizations steered by volunteers. Some even run regular activities to attract visitors. For example, an annual book festival is held in Hay-on-Wye. Clunes, in Australia, holds a monthly book talk that hosts authors to discuss their latest __14__.
As digital reading is changing our traditional way of reading, book towns like Hay-on-Wye are particularly important to __15__. The feel of a book, the smell, the weight, and the knowledge that a particular book might be more than a hundred years old—all these highlight the importance of preserving the physical book as a complement to technology.`,
      tr: "書鎮是二手書店和古書店集中的鄉村小鎮。這個構想由 Richard Booth 發起，他 1961 年在英國 Hay-on-Wye 開了第一家二手書店，許多居民跟著開店，小鎮成為鄉村永續發展和觀光的典範；1970 年代起，世界各地陸續出現書鎮。各個書鎮除了書店很多以外各有特色，有的是私人小店，有的由志工組織經營，有的定期辦書展或新書座談。在數位閱讀改變閱讀習慣的今天，書鎮對保存紙本書格外重要。"},
    "16-20": {title: "飛機窗戶為什麼是圓角", text: `Airline passengers may have noticed that all plane windows have rounded edges, instead of the hard corners commonly found in our house. The round windows are indeed pleasant to the eye, but they actually were designed for reasons __16__ aesthetics.
In the early days of aviation, plane windows __17__ square in shape. Then as commercial air travel became popular in the 1950s and airplanes began flying higher and faster, three planes mysteriously broke apart in midair. The cause? Square windows. Scientists found that sharp corners are natural weak spots where stress concentrates. The problem is __18__ when airplanes fly at higher altitudes, where the difference between the inside and outside pressure increases, causing added stress. When subjected to repeated pressurization high in the sky, the four corners on a square window may __19__.
Curved windows, on the other hand, distribute stress around more evenly, reducing the likelihood of cracks or breaks. Circular shapes are also stronger and resist deformation, and therefore can __20__ extreme differences in pressure inside and outside of an aircraft.
Thus, round windows are a major safety innovation that keeps planes from disintegrating mid-flight. They are also used on ships and spacecraft for their greater structural integrity.`,
      tr: "乘客可能注意過飛機窗戶都是圓角，這不只是好看，還有別的理由。早期飛機的窗戶是方形的；1950 年代民航普及、飛機飛得更高更快後，有三架飛機在空中解體，原因就是方形窗。尖角是應力集中的弱點，高度越高、機內外壓力差越大，問題越嚴重，反覆加壓後四個角可能釀成大禍。圓弧形窗戶能把應力分散得比較平均，也比較不容易變形，能承受很大的壓力差，是重要的安全設計，船和太空船也使用。"},
    "21-30": {title: "特技演員這一行", text: `A stunt person is a man or a woman who performs dangerous acts, usually in the television or movie industry. In this line of work, the person is paid to do daring actions that are deemed too __21__ for the regular actor to perform, including jumping from heights, crashing cars, or fighting with weapons.
Stunt work emerged out of __22__ over time. In the early days of the film industry, actors themselves shot acrobatic acts and dangerous scenes, until they began to get injured. There were, however, no __23__ crew members to perform impressive stunts at that time. If something dangerous needed to be done for a scene, the producers would hire anyone crazy or desperate enough to do it. These people were not trained to perform stunts, so they often __24__ things for the first time during the actual shooting. They had to learn from their own mistakes, which __25__ some their lives, and almost all suffered light or severe injuries.
Beginning around 1910, audiences developed a taste for serial action movies, which __26__ the use of dedicated stunt people to perform in dangerous scenes. Such demand increased with the rise of western movies, and many cowboys with masterful skills on horseback found a new __27__ as a stunt person. Tom Mix and Yakima Canutt were among the most famous. The 1960s and ’70s __28__ the development of most modern stunt technology, like air rams and bullet squibs. That technology has continued to evolve into the present.
Today, CGI (computer generated imagery) is widely used in filmmaking, and it is now __29__ to create very lifelike scenes without using real stunt people. However, CGI has difficulties of its own, and there will always be a demand for the realism and thrilling __30__ of an actual stunt. So the stunt industry is probably in no immediate danger of dying off.`,
      bank: ["possible", "sensation", "risky", "cost", "witnessed", "professional", "called for", "tried out", "necessity", "career"],
      tr: "特技演員在影視業中做對一般演員來說太危險的動作，例如高處跳下、撞車、用武器打鬥。這一行是因為需要而慢慢形成的。早期演員自己拍危險場面，後來開始受傷，但當時沒有專業特技人員，片商只好找任何敢做的人，他們在正式拍攝時才第一次嘗試，有人因此喪命。1910 年左右起，系列動作片和後來的西部片讓專業特技演員的需求增加，許多牛仔找到新工作。1960、70 年代出現多數現代特技技術。今天電腦合成影像能做出逼真場面，但真人特技的真實感和刺激仍有需求。"},
    "31-34": {title: "日本的盂蘭盆節", text: `[i]Obon[/i], or the Bon Festival, is a Japanese holiday that honors the spirits of the dead. __31__ The festival usually lasts for four to five days in August. During this period, many people travel back to their hometowns and spend time with loved ones, both past and present.
Though not a national holiday, [i]Obon[/i] is surely one of the most traditional events of the year. Celebration often begins with [i]mukaebi[/i] (welcoming fire), during which people make a small bonfire in front of their house to guide spirits upon their return back home. __32__ Food offerings are presented at house altars and temples. Some regions prepare horses made of cucumbers and cows made of eggplants, hoping that the spirits will come back to Earth quickly, on a horse, and leave slowly, riding the cow.
__33__ Paper lanterns and offerings are sent floating down rivers to accompany the ancestors back to their resting place. Many areas will also organize [i]bon-odori[/i] dances. The style of the dances varies from region to region but is normally based on the rhythms of [i]taiko[/i] drums. Performers usually play on a tall stage with lanterns and banners strung all around. Participants, often dressed in light cotton kimonos, are encouraged to dance to the music around the stage. __34__ Originally dedicated to the deceased, the dances have now become a symbol of the summer festival themselves.`,
      bank: ["Some people also visit the cemetery to clean up the family graves and pray for their ancestors.", "Such festive activities are usually held in parks, temples, and other public places around Japan.", "[i]Obon[/i] concludes with another bonfire, [i]okuribi[/i], lighting up the sky to see the ancestors’ spirits off.", "Originating from the Chinese Ghost Festival, this annual event has evolved into a time of family reunion."],
      tr: "盂蘭盆節是日本紀念亡靈的節日，源自中國的中元節，現在已成為家人團聚的時刻，通常在八月持續四到五天。節慶常以門前的小火堆迎接祖靈開始，有人也會去掃墓；家中佛壇和寺廟會擺供品，有些地方用小黃瓜做馬、茄子做牛，希望祖靈快快回來、慢慢離開。最後以送靈的火堆作結，並放水燈送祖先回去。許多地方也舉辦盆舞，參加者穿著浴衣隨太鼓節奏繞著舞台跳舞，原本是獻給亡者的舞，現在成了夏日祭典的象徵。"},
    "35-38": {title: "東非的馬賽人", text: `Standing proud in the savannah with their red blankets and painted shields, the Maasai people are one of the widely known symbols of East Africa. Their unique style, as remarked by Karen Blixen, author of [i]Out of Africa[/i], “has grown from the inside, and is an expression of the race and its history.”
The Maasai are a semi-nomadic group in Kenya and northern Tanzania, wandering in bands and living almost entirely on the meat, blood, and milk of their herds. Over the years, the fearless tribesmen have stood strong against slavery, and resisted the urging of the Kenyan and Tanzanian governments to adopt a more modern lifestyle. In fact, they are one of the few tribes that have retained most of their traditions. Up until recently, the only way for a Maasai boy to achieve warrior status was to single-handedly kill a lion with his spear.
Maasai clothing varies with age, gender, and place. The most recognizable piece of clothing is the [i]shúkà[/i], a sheet of fabric worn wrapped around the body. Red is a popular color, and women generally opt for checked, striped, or patterned pieces of cloth. Young men wear black for several months after their circumcision, a ritual signifying their coming of age. A Maasai warrior is rarely seen without his spear and shield. In Blixen’s words, “their weapons and finery are as much a part of their being as are a stag’s antlers” (a male deer’s horns).
Beadwork is an important part of Maasai culture. Beaded jewelry is made by women, and is famous for its complexity. Natural materials such as clay, shells, and ivory were used before trading with the Europeans in the 19[sup]th[/sup] century. They were then replaced by colorful glass beads, allowing for more detailed beadwork and color patterns. Multicolored beadwork is popular among both men and women. Each color holds a special meaning: White stands for peace, green for land and production, while red—the most favored color among the Maasai—is the symbol of unity and bravery.`,
      tr: "馬賽人身披紅毯、手持彩繪盾牌，是東非廣為人知的象徵。他們住在肯亞和坦尚尼亞北部，過著半游牧生活，主要靠牲畜的肉、血和奶維生，抵抗過奴役，也拒絕政府要他們改過現代生活的要求，保留了大部分傳統；以前男孩要獨自用矛殺死獅子才能成為戰士。服裝因年齡、性別、地區而不同，最有代表性的是裹在身上的布 shúkà，紅色很受歡迎，戰士很少不帶著長矛和盾牌。串珠是重要文化，19 世紀和歐洲人貿易後改用彩色玻璃珠，各種顏色有不同意義。"},
    "39-42": {title: "工地安全帽的歷史", text: `A hard hat is a helmet used mostly at worksites to protect the head from injuries due to falling objects. Since its introduction in the early 20[sup]th[/sup] century, the headgear has saved countless lives and is considered the number one safety tool for construction workers.
The hard hat was invented in 1919 by Edward W. Bullard, who had just returned from World War I. Before the war, workers used to smear their hats with coal tar for protection of their head. Bullard, having witnessed the life-saving power of the metal helmet in the War, decided to produce a head protection device that was affordable for every worker and lightweight enough to be worn all day long. The Hard Boiled Hat was thus born, using steamed canvas and leather, covered with black paint, and featuring a suspension system to reduce impact. Soon, hard hats became widely used. The headgear was later made mandatory at construction sites in major construction projects, such as the Hoover Dam in 1931 and the Golden Gate Bridge in 1933.
Over the past century, hard hats have advanced considerably, evolving from canvas and leather to aluminum, fiberglass, and, eventually, to thermoplastic. Recently, new models have been introduced and accessories added to meet the needs of laborers working on various job sites. For instance, a ventilated hard hat was developed to keep wearers cooler, and see-through face shields were attached to better see the hazards lurking above. Today, attachments include radios, sensors, cameras, and a lot more. A common color code has also been developed for recognizing people and their roles on site. Yellow is used for general laborers and contractors, white (or sometimes black) for supervisors and managers, and green for inspectors and new workers.
New products continue to expand the market. Global sales of hard hats totaled USD 2.1 billion in 2016, and are expected to reach USD 3.19 billion in 2025.`,
      tr: "安全帽主要在工地保護頭部免受掉落物傷害，20 世紀初問世以來救了無數人。Bullard 從第一次世界大戰回來後，在 1919 年發明它；戰前工人把焦油塗在帽子上保護頭部，他看到軍用金屬頭盔能救命，便用蒸過的帆布和皮革做出便宜又輕的帽子，後來大型工程規定必須配戴。一百年來材質從帆布皮革演進到鋁、玻璃纖維、熱塑性塑膠，也加上通風、透明面罩、無線電、感測器等配件，並用顏色區分身分。全球銷售額仍在成長。"},
    "43-46": {title: "斑馬魚的自我修復能力", text: `Zebrafish, named for their characteristic stripes, have been a popular test subject for researchers. Only a few centimeters in length, the fish breed easily in captivity, grow quickly, and their transparent body makes it easy to study their organs. Above all, they possess some amazing “self-healing” power. When part of their heart is removed, they can grow it back in a matter of weeks. When blinded, they can quickly regain the ability to see.
Recent studies show that humans and zebrafish have the same major organs and share 70 percent of the genes. Moreover, 84 percent of human genes associated with disease find a counterpart in zebrafish. Scientists thus hope that understanding the self-healing mystery of the fish may one day allow humans to regenerate such organs as eyes, hearts, and spines.
Researchers at Vanderbilt University are particularly interested in zebrafish retina regeneration. They have learned that damage of retina can cause blindness in zebrafish, yet it only takes about three to four weeks before vision is restored. The structure and cell types of zebrafish retinas are almost identical to those of humans. If the process can be [b]replicated[/b] in humans, it may give rise to new treatments for blindness caused by retinal damage.
In order to know exactly how zebrafish retina is regenerated, the team looked at the neurotransmitter gamma-aminobutyric acid (GABA), a chemical messenger in the brain that reduces the activity of neurons. They found that lowering GABA levels in zebrafish can trigger retina regeneration, while a high level of GABA concentration will suppress the regeneration process. This suggested that GABA plays an important role in the fish’s ability to regain their sight.
The team is beginning to test the GABA theory on mice. If that works, human trials will be next on the agenda. If the research proves successful in humans, some of the nearly 40 million blind people worldwide may one day have a tiny, striped fish to thank.`,
      tr: "斑馬魚體型小、好繁殖、長得快、身體透明，是熱門的實驗動物，而且有驚人的自我修復力：心臟被切掉一部分幾週就長回來，失明也能很快恢復視力。牠們和人類有相同的主要器官、七成基因相同，科學家希望有一天人類也能再生器官。Vanderbilt 大學研究視網膜再生，發現降低神經傳導物質 GABA 的濃度會啟動再生，濃度高則抑制。團隊正在老鼠身上測試，若成功再做人體試驗，也許能幫助許多失明者。"},
    "47-49": {title: "難民奧運代表隊的兩位選手", text: `[img:gsat-111e-47.jpg 120x158]
To support refugees and people facing crises around the world, the International Olympic Committee created the Refugee Olympic Team. Refugee athletes have been invited to compete in the Olympic Games since 2016. Here are two refugee athletes and their stories.
| Yusra Mardini is a swimmer who grew up in the war-torn country of Syria. Due to the unstable political situation there, Yusra sometimes had to train in pools under roofs that had been blown open by bombings. In 2015 when she was just a 17-year-old, her house was destroyed in the civil war, so she decided to flee her home country. She managed to reach Turkey through Lebanon. From Turkey, she boarded a small boat that held 20 people and set sail into the deep waters of the Aegean Sea. But 30 minutes later, the engine stopped and the boat began to sink. Yusra dove into the cold water, and—with the help of her sister and two men—swam and pushed the boat for over three hours to reach the Greek island of Lesbos. They saved everyone aboard. Yusra eventually settled in Germany and has since worked to inspire others to pursue their dreams. Her incredible story and superior swimming skills won her the opportunity to participate in the Olympic Games. She was a member of the Refugee Olympic Team for both the 2016 Rio Games and 2021 Tokyo Games. | Popole Misenga was born in the Democratic Republic of the Congo. When he was nine, the country’s civil war claimed the life of his mother and left him homeless. Escaping from the war zone, he wandered alone for a week in a rainforest before being rescued and taken to a center for displaced children in the capital, Kinshasa. There, Popole discovered judo, from which he gained strength in body and mind. “Judo helped me by giving me serenity, discipline, commitment—everything,” he said. He trained hard and became a professional judoka. However, each time he lost a competition, his coaches would lock him in a cage for days, feeding him only coffee and bread. Finally, when he was cruelly abused for not winning medals at the 2013 World Championships in Brazil, he decided to seek protection. Popole was granted asylum in 2014 by Brazilian government and later continued judo training at a youth facility. He made his Olympic debut at Rio 2016. He also represented the Refugee Olympic Team in 2021 Tokyo Games. |`,
      tr: "國際奧委會為支持難民成立難民奧運代表隊，2016 年起邀請難民選手參賽。敘利亞游泳選手 Yusra Mardini 在戰火中訓練，17 歲時房子被毀而逃離，搭船時引擎故障，她和姐妹及兩名男子下水推船三個多小時，救了全船的人；後來定居德國，參加了里約和東京奧運。剛果的 Popole Misenga 九歲時因內戰失去母親，在收容中心接觸柔道；輸了比賽就被教練虐待，2013 年在巴西比賽後尋求保護，獲得庇護，也參加了里約和東京奧運。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "When Jeffery doesn’t feel like cooking, he often orders pizza online and has it ______ to his house.",
     opts: ["advanced", "delivered", "offered", "stretched"], ans: "B",
     exp: `【題意】Jeffery 不想煮飯時，常上網訂披薩，請店家送到家。
【理由】deliver 是「運送、外送」，have it delivered to his house 就是「讓人把它送到家」。
【其他選項】advanced 前進、提前；offered 提供；stretched 伸展。都不能表示把披薩送到家。
【文法】have＋東西＋過去分詞：請別人做某事。`},
    // 2
    {sec: "詞彙題", q: "Jane is the best ______ I have ever had. I cannot imagine running my office without her help.",
     opts: ["assistant", "influence", "contribution", "politician"], ans: "A",
     exp: `【題意】Jane 是我有過最好的助理，沒有她幫忙，我無法想像怎麼管理辦公室。
【理由】assistant 是「助理」，後面說辦公室的運作需要她幫忙。
【其他選項】influence 影響（力）；contribution 貢獻；politician 政治人物。都和幫忙處理辦公室的人不合。
【單字】run an office：管理辦公室。`},
    // 3
    {sec: "詞彙題", q: "The temple celebrated Mazu Festival by hosting ten days of lion dances, Taiwanese operas, and traditional hand ______ shows.",
     opts: ["chat", "quiz", "puppet", "variety"], ans: "C",
     exp: `【題意】這間廟舉辦十天的舞獅、歌仔戲和傳統布袋戲來慶祝媽祖節。
【理由】puppet 是「木偶、布偶」，hand puppet show 就是「布袋戲」。
【其他選項】chat 聊天；quiz 小考、問答；variety 多樣、綜藝。和 hand 搭起來都不是傳統表演。
【單字】host：主辦。`},
    // 4
    {sec: "詞彙題", q: "The new vaccine was banned by the Food and Drug Administration due to its ____ fatal side effects.",
     opts: ["potentially", "delicately", "ambiguously", "optionally"], ans: "A",
     exp: `【題意】這種新疫苗因為有可能致命的副作用，被食品藥物管理局禁用。
【理由】potentially 是「可能地、潛在地」，potentially fatal 就是「可能致命的」。
【其他選項】delicately 精巧地；ambiguously 含糊地；optionally 可選擇地。都不能用來形容副作用致命的程度。
【單字】vaccine：疫苗。side effect：副作用。fatal：致命的。`},
    // 5
    {sec: "詞彙題", q: "______ the photos with dates and keywords help you sort them easily in your file.",
     opts: ["Tagging", "Flocking", "Rolling", "Snapping"], ans: "A",
     exp: `【題意】替照片標上日期和關鍵字，可以幫你在檔案裡輕鬆分類。
【理由】tag 是「加標籤」，加上日期和關鍵字就是在做標記。
【其他選項】Flocking 聚集；Rolling 滾動；Snapping 拍（快照）、折斷。都不是「加上日期和關鍵字」的意思。
【單字】sort：分類。`},
    // 6
    {sec: "詞彙題", q: "An ______ person is usually pleasant and easy to get along with, but don’t expect that he or she will always say “yes” to everything.",
     opts: ["enormous", "intimate", "agreeable", "ultimate"], ans: "C",
     exp: `【題意】好相處的人通常很討人喜歡、容易相處，但別以為他們什麼事都會答應。
【理由】agreeable 是「和善的、好相處的」，後面的 pleasant and easy to get along with 是線索。
【其他選項】enormous 巨大的；intimate 親密的；ultimate 最終的。都不能描述這種個性。
【單字】get along with：和……相處。`},
    // 7
    {sec: "詞彙題", q: "Hidden deep in a small alley among various tiny shops, the entrance of the Michelin star restaurant is barely ______ to passersby.",
     opts: ["identical", "visible", "available", "remarkable"], ans: "B",
     exp: `【題意】這家米其林星級餐廳藏在小巷裡眾多小店之間，路人幾乎看不到它的入口。
【理由】visible 是「看得見的」，barely visible 就是「幾乎看不見」。前面的 Hidden deep（藏得很深）是線索。
【其他選項】identical 完全相同的；available 可取得的；remarkable 非凡的。都和藏起來看不到無關。
【單字】alley：巷子。passersby：路人。`},
    // 8
    {sec: "詞彙題", q: "The original budget for my round-island trip was NT$5,000, but the ______ cost is likely to be 50 percent higher.",
     opts: ["moderate", "absolute", "promising", "eventual"], ans: "D",
     exp: `【題意】我環島旅行原本的預算是五千元，但最後的花費很可能多出一半。
【理由】eventual 是「最終的」，和前面的 original（原本的）相對。
【其他選項】moderate 適度的；absolute 絕對的；promising 有前途的。都不能和「原本的預算」形成對比。
【單字】budget：預算。`},
    // 9
    {sec: "詞彙題", q: "After watching a TV program on natural history, Adam decided to go on a ______ for dinosaur fossils in South Dakota.",
     opts: ["trial", "route", "strike", "quest"], ans: "D",
     exp: `【題意】Adam 看了自然史的電視節目後，決定到南達科他州尋找恐龍化石。
【理由】quest 是「尋找、探索」，go on a quest for 就是「踏上尋找……的旅程」。
【其他選項】trial 試驗、審判；route 路線；strike 罷工、打擊。都不能接在 go on a 後面表示尋找化石。
【單字】fossil：化石。`},
    // 10
    {sec: "詞彙題", q: "With pink cherry blossoms blooming everywhere, the valley ______ like a young bride under the bright spring sunshine.",
     opts: ["bounces", "blushes", "polishes", "transfers"], ans: "B",
     exp: `【題意】粉紅櫻花到處盛開，山谷在明亮的春陽下像年輕新娘一樣泛著紅暈。
【理由】blush 是「臉紅」，用擬人法把滿山粉紅比成害羞臉紅的新娘。
【其他選項】bounces 彈跳；polishes 擦亮；transfers 轉移。都和粉紅色、新娘的比喻不合。
【單字】bloom：開花。bride：新娘。`},
    // 11
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["initiated", "represented", "acknowledged", "manipulated"], ans: "A",
     exp: `【題意】書鎮這個構想是由 Richard Booth 發起的。
【理由】initiate 是「創始、發起」。後面說他開了第一家店，可見他是起頭的人。
【其他選項】represented 代表；acknowledged 承認；manipulated 操縱。都沒有「最先開始」的意思。
【單字】concept：概念。`},
    // 12
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["spring", "sprang", "had sprung", "have been springing"], ans: "D",
     exp: `【題意】從 1970 年代起，像 Hay-on-Wye 這樣的書鎮在世界各地不斷冒出來。
【理由】Since the 1970s 表示「從那時到現在」，要用和現在有關的完成式，所以是 have been springing（up），強調持續出現。
【其他選項】spring 是現在簡單式；sprang 是過去式；had sprung 是過去完成式。都不能配合「從那時到現在」。
【單字】spring up：迅速出現。`},
    // 13
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["form", "count", "end", "matter"], ans: "C",
     exp: `【題意】所有書鎮都有很多書店，但相似的地方也就到此為止。
【理由】that’s where the similarities end 是固定說法，意思是「相同點只有這樣」。下一句說每個鎮各有特色。
【其他選項】form 形成；count 算數、重要；matter 有關係。都不能表示「之後就不一樣了」。
【單字】similarity：相似處。`},
    // 14
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["trends", "releases", "agendas", "announcements"], ans: "B",
     exp: `【題意】Clunes 每月辦一次書籍座談，邀請作者討論他們最新發表的作品。
【理由】release 當名詞是「發行的作品」，作者的 latest releases 就是新書。
【其他選項】trends 趨勢；agendas 議程；announcements 公告。書籍座談上作者談的是自己的新作品。
【單字】host：接待、主持。`},
    // 15
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["get their worldwide fame", "conform to the new mode", "make their visitors satisfied", "keep the printed word alive"], ans: "D",
     exp: `【題意】書鎮在讓紙本文字繼續存在這件事上特別重要。
【理由】keep the printed word alive（讓印刷文字延續下去）。後面強調保存實體書的重要性。
【其他選項】
・獲得世界名聲：後文沒有談名氣。
・順應新模式：和保存紙本書的方向相反。
・讓遊客滿意：後文談的不是遊客。
【單字】preserve：保存。complement：補充。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["contrary to", "except for", "more of", "other than"], ans: "D",
     exp: `【題意】圓窗確實好看，但其實是為了美觀以外的理由而設計的。
【理由】other than 是「除了……以外」。下文說明真正的理由是安全。
【其他選項】contrary to 和……相反；except for 除了……之外（用來排除例外，不接在 reasons 後面表示「別的理由」）；more of 更多的。
【單字】aesthetics：美感。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["used to be", "were to be", "would have been", "must have been"], ans: "A",
     exp: `【題意】航空發展早期，飛機窗戶以前是方形的。
【理由】used to be 表示「過去是這樣，現在不是了」，現在的窗戶是圓角。
【其他選項】were to be 預定要是；would have been 本來會是（和事實相反）；must have been 一定是（推測）。這裡是在說確定的歷史事實。
【單字】aviation：航空。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["disguised", "understood", "confronted", "intensified"], ans: "D",
     exp: `【題意】飛機飛到更高的地方時，這個問題會加劇。
【理由】intensify 是「加強、加劇」。後面說壓力差變大、造成更多應力。
【其他選項】disguised 偽裝；understood 理解；confronted 面對。都不能表示問題變嚴重。
【單字】altitude：高度。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["cause conflict", "rebuild strength", "spell disaster", "endure shock"], ans: "C",
     exp: `【題意】在高空反覆加壓之下，方形窗的四個角可能招致災難。
【理由】spell disaster 是「意味著大禍臨頭、招致災難」，呼應前面的飛機解體。
【其他選項】cause conflict 引起衝突；rebuild strength 恢復力量；endure shock 忍受衝擊。都和角落是弱點的意思不合。
【單字】be subjected to：承受。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["tolerate", "improve", "justify", "obtain"], ans: "A",
     exp: `【題意】圓形更堅固、不易變形，所以能承受飛機內外極大的壓力差。
【理由】tolerate 是「忍受、承受」。
【其他選項】improve 改善；justify 證明……合理；obtain 取得。窗戶對壓力差只能說「承受」。
【單字】deformation：變形。`},
    // 21
    {sec: "文意選填", g: "21-30", q: "空格 21",
     ans: "C",
     exp: `【題意】被認為對一般演員來說太危險、不能親自做的大膽動作。
【理由】risky 是「危險的」，too 後面接形容詞。後面舉的跳樓、撞車都很危險。
【其他選項】possible 是「可能的」，「太可能」在這裡不通。
【單字】deem：認為。daring：大膽的。`},
    // 22
    {sec: "文意選填", g: "21-30", q: "空格 22",
     ans: "I",
     exp: `【題意】特技工作是隨著時間因為需要而產生的。
【理由】necessity 是「需要、必要」，emerge out of necessity 就是「因應需要而出現」。
【單字】emerge：出現。`},
    // 23
    {sec: "文意選填", g: "21-30", q: "空格 23",
     ans: "F",
     exp: `【題意】然而當時沒有專業的工作人員能表演厲害的特技。
【理由】professional 是「專業的」，修飾 crew members。下文說只能找沒受過訓練的人。
【單字】crew member：劇組人員。`},
    // 24
    {sec: "文意選填", g: "21-30", q: "空格 24",
     ans: "H",
     exp: `【題意】這些人沒受過特技訓練，常在實際拍攝時才第一次嘗試某些動作。
【理由】try out 是「試做」。同一句的 were not trained 表示講的是過去的事，所以用過去式 tried out。
【單字】shooting：拍攝。`},
    // 25
    {sec: "文意選填", g: "21-30", q: "空格 25",
     ans: "D",
     exp: `【題意】他們只能從自己的錯誤中學習，有些人為此付出了生命。
【理由】cost＋人＋lives 是固定用法「讓某人賠上性命」。cost 的過去式還是 cost。
【單字】severe：嚴重的。`},
    // 26
    {sec: "文意選填", g: "21-30", q: "空格 26",
     ans: "G",
     exp: `【題意】觀眾愛上系列動作片，這類電影需要用到專職的特技演員。
【理由】call for 是「需要」。下一句 Such demand（這樣的需求）可以印證。
【單字】serial：系列的。dedicated：專職的。`},
    // 27
    {sec: "文意選填", g: "21-30", q: "空格 27",
     ans: "J",
     exp: `【題意】許多馬術高超的牛仔找到當特技演員的新職業。
【理由】career 是「職業」，a new career as a stunt person 就是「當特技演員的新事業」。
【單字】masterful：技藝精湛的。`},
    // 28
    {sec: "文意選填", g: "21-30", q: "空格 28",
     ans: "E",
     exp: `【題意】1960 和 70 年代見證了多數現代特技技術的發展。
【理由】witness 是「見證」，可以用年代當主詞，表示那段時期發生了某件事。
【單字】evolve：演進。`},
    // 29
    {sec: "文意選填", g: "21-30", q: "空格 29",
     ans: "A",
     exp: `【題意】現在不用真的特技演員，也有可能做出非常逼真的場面。
【理由】it is possible to＋原形動詞：「做……是可能的」。
【其他選項】risky 是「危險的」，用電腦做畫面沒有危險可言。
【單字】lifelike：逼真的。`},
    // 30
    {sec: "文意選填", g: "21-30", q: "空格 30",
     ans: "B",
     exp: `【題意】人們永遠會想要真人特技帶來的真實感和刺激感受。
【理由】sensation 是「感覺、轟動」，thrilling sensation 就是「刺激的感受」。
【單字】realism：真實感。die off：消失。`},
    // 31
    {sec: "篇章結構", g: "31-34", q: "空格 31",
     ans: "D",
     exp: `【題意】盂蘭盆節是紀念亡靈的日本節日。＿＿ 節慶通常在八月持續四到五天。
【理由】開頭要介紹背景：Originating from the Chinese Ghost Festival（源自中國的中元節，演變為家庭團聚的時刻）。後面的家人團聚也和它呼應。
【單字】originate from：起源於。reunion：團聚。`},
    // 32
    {sec: "篇章結構", g: "31-34", q: "空格 32",
     ans: "A",
     exp: `【題意】人們在門前生小火堆引導祖靈回家。＿＿ 家中佛壇和寺廟會擺出供品。
【理由】這一段列舉節慶期間做的事。Some people also visit the cemetery（有些人也會去掃墓）用 also 接著前面的迎火。
【單字】cemetery：墓園。grave：墳墓。altar：祭壇。`},
    // 33
    {sec: "篇章結構", g: "31-34", q: "空格 33",
     ans: "C",
     exp: `【題意】＿＿ 紙燈籠和供品放到河裡漂流，陪伴祖先回到安息之處。
【理由】這段講送走祖靈，開頭要說節慶用另一個火堆作結：Obon concludes with another bonfire。another bonfire 呼應第二段的迎火。
【單字】conclude：結束。see … off：為……送行。`},
    // 34
    {sec: "篇章結構", g: "31-34", q: "空格 34",
     ans: "B",
     exp: `【題意】參加者被鼓勵隨音樂繞著舞台跳舞。＿＿ 這些舞原本獻給亡者，現在成了夏日祭典的象徵。
【理由】Such festive activities are usually held in parks, temples（這類節慶活動通常在公園、寺廟等公共場所舉行）。Such festive activities 指前面的盆舞。
【單字】festive：節慶的。deceased：亡者。`},
    // 35
    {sec: "閱讀測驗", g: "35-38", q: `Which of the following pictures best represents the image of a typical Maasai warrior?
[img:gsat-111e-35.jpg 790x724]`,
     opts: ["圖(A)", "圖(B)", "圖(C)", "圖(D)"], ans: "B", keep: true,
     exp: `【題意】哪一張圖最能代表典型的馬賽戰士？
【理由】圖(B)的人身上裹著布、拿著長矛和盾牌，符合文章說的 shúkà，以及戰士很少不帶矛和盾。
【其他選項】
・圖(A)：拿的是弓箭，沒有矛和盾。
・圖(C)：有盾但沒有矛，身上也沒有裹布。
・圖(D)：拿著長桿武器但沒有盾，上身沒有裹布。`},
    // 36
    {sec: "閱讀測驗", g: "35-38", q: "What can we learn from the passage about the Maasai people?",
     opts: ["They have been urged by governments to leave behind their traditions.", "They resist foreign influence because they were enslaved in the past.", "A boy has to kill a lion by himself before becoming an adult.", "A Maasai woman is usually good at beadwork and farming."], ans: "A",
     exp: `【題意】從文章可以知道馬賽人的什麼事？
【理由】They have been urged by governments to leave behind their traditions.（政府曾勸他們放棄傳統。）第二段說他們抵抗了政府要他們採取現代生活方式的要求。
【其他選項】
・因為過去被奴役所以抵抗外來影響：文章說他們挺身抵抗奴役，沒說被奴役過，也沒有這個因果。
・男孩要自己殺獅子才能成年：文章說的是以前要這樣才能取得戰士身分，Up until recently 表示現在已不是；成年儀式是另一回事。
・婦女擅長串珠和耕種：文章只說婦女做串珠，沒提耕種。
【單字】urge：力勸。retain：保留。`},
    // 37
    {sec: "閱讀測驗", g: "35-38", q: "Which of the following is true about Maasai clothing and beadwork?",
     opts: ["Striped and patterned cloth is preferred by young adults.", "Young men cannot wear black until they become warriors.", "Colorful glass jewelry became popular after the 19[sup]th[/sup] century.", "The color of the [i]shúkà[/i] represented one’s importance in the tribe."], ans: "C",
     exp: `【題意】關於馬賽人的服裝和串珠，哪一句正確？
【理由】Colorful glass jewelry became popular after the 19th century.（彩色玻璃飾品在 19 世紀之後流行。）最後一段說 19 世紀和歐洲人貿易後，天然材料被彩色玻璃珠取代；選項的 after the 19th century 要理解為 19 世紀有了這項貿易之後，文章沒有寫確切在哪一年流行。
【其他選項】
・年輕人偏好條紋和圖案布：文章說偏好這些的是女性。
・年輕男子成為戰士前不能穿黑色：文章說的是行成年禮後要穿幾個月黑色。
・shúkà 的顏色代表在部落中的地位：文章沒有這樣說。
【單字】bead：珠子。`},
    // 38
    {sec: "閱讀測驗", g: "35-38", q: "Why does the author quote Blixen’s comment at the end of the third paragraph?",
     opts: ["To explain how Maasai warriors hunt for deer in the wild.", "To exemplify the types of weapons used by Maasai warriors.", "To emphasize that weapons are an inseparable part of a Maasai warrior’s outfit.", "To show the similarities between the behavior of a Maasai warrior and that of a male deer."], ans: "C",
     exp: `【題意】作者為什麼在第三段結尾引用 Blixen 的話？
【理由】To emphasize that weapons are an inseparable part（強調武器是戰士裝扮中分不開的一部分）。引文把武器和服飾比作公鹿的角，是身體的一部分。
【其他選項】
・說明戰士怎麼獵鹿：鹿角只是比喻。
・舉例武器的種類：引文沒有列出種類。
・比較戰士和公鹿的行為：比的是「分不開」這一點，不是行為。
【單字】finery：華麗服飾。antler：鹿角。`},
    // 39
    {sec: "閱讀測驗", g: "39-42", q: "Which of the following aspects about hard hats is [b]NOT[/b] discussed in the passage?",
     opts: ["Their functions.", "Their appearances.", "Their materials.", "Their limitations."], ans: "D",
     exp: `【題意】關於安全帽，文章沒有討論哪一方面？
【理由】全文沒有談安全帽的缺點或做不到的事，所以是 Their limitations（它們的限制）。
【其他選項】
・功能：第一段說保護頭部。
・外觀：有黑漆和各種顏色。
・材料：帆布、皮革、鋁、玻璃纖維等。
【單字】limitation：限制。`},
    // 40
    {sec: "閱讀測驗", g: "39-42", q: `In what order did the following protective hats appear?
a. fiberglass hats
b. hats with see-through shields
c. hats with canvas and leather
d. hats with tar over them`,
     opts: ["d→c→a→b", "c→d→b→a", "c→b→a→d", "d→c→b→a"], ans: "A",
     exp: `【題意】焦油帽、帆布皮革帽、玻璃纖維帽、附透明面罩的帽子，出現的先後順序是什麼？
【理由】先後是：塗焦油的帽子（戰前），帆布和皮革做的帽子（1919 年），玻璃纖維帽（之後材質演進），附透明面罩的帽子（第三段在 Recently 之後才介紹的新配件）。
【小心】第二段先提到 Bullard，但焦油帽是戰前就有的，要看時間，不是看出現在文章的順序。`},
    // 41
    {sec: "閱讀測驗", g: "39-42", q: "According to the passage, which of the following statements is true about the hard hat?",
     opts: ["Global sales have doubled every ten years.", "The inspiration came from the inventor’s wartime experience.", "It was standard equipment for construction workers in the 1920s.", "Different colors are used in different industries to signal the roles of people on site."], ans: "B",
     exp: `【題意】關於安全帽，哪一句正確？
【理由】The inspiration came from the inventor’s wartime experience.（靈感來自發明者的戰爭經驗。）Bullard 在戰場看到金屬頭盔救命，才決定做安全帽。
【其他選項】
・全球銷量每十年翻倍：文章只給 2016 年和 2025 年預估兩個數字。
・1920 年代已是建築工人的標準配備：文章說強制配戴是 1931、1933 年的大型工程。
・不同產業用不同顏色表示身分：文章說的是一套通用的顏色代碼。
【單字】mandatory：強制的。`},
    // 42
    {sec: "閱讀測驗", g: "39-42", q: `Which of the following words are used in the passage to refer to the hard hat?
a. tool　b. code　c. device　d. helmet　e. accessory　f. headgear`,
     opts: ["a, b, d, e", "a, c, d, f", "c, d, e, f", "a, d, e, f"], ans: "B",
     exp: `【題意】文章用哪些字來指安全帽？
【理由】helmet（第一句 a helmet）、headgear（頭部裝備）、tool（number one safety tool）、device（head protection device）四個都指安全帽。
【其他選項】code 是顏色代碼；accessory（文中是 accessories）是加在帽子上的配件。凡是組合裡含這兩個字的都不對。
【單字】headgear：帽類、頭部護具。`},
    // 43
    {sec: "閱讀測驗", g: "43-46", q: "What can we learn about zebrafish from the passage?",
     opts: ["How they should be studied in labs.", "Where they derive their regenerative ability.", "Why they share humans’ genetic code.", "What they may offer in medical advancements."], ans: "D",
     exp: `【題意】從文章可以知道斑馬魚的什麼事？
【理由】What they may offer in medical advancements.（牠們可能對醫學進步有什麼貢獻。）全文說研究牠們也許能讓人類再生器官、治療失明。
【其他選項】
・在實驗室應該怎麼研究牠們：文章只說牠們容易研究，沒有講應該怎麼做。
・再生能力從哪裡來：成因還在研究中，GABA 只是影響過程的一個因素。
・為什麼和人類有相同基因：只說相同，沒解釋原因。
【單字】regenerative：再生的。`},
    // 44
    {sec: "閱讀測驗", g: "43-46", q: "Which of the following statements is true regarding GABA in zebrafish?",
     opts: ["Increasing GABA level facilitates neuron activities.", "There is a high level of GABA in the brain of zebrafish.", "Lowering GABA levels in the brain can stimulate retina regrowth.", "GABA contains chemical elements that trigger the growth of neurons."], ans: "C",
     exp: `【題意】關於斑馬魚體內的 GABA，哪一句正確？
【理由】Lowering GABA levels in the brain can stimulate retina regrowth.（降低腦中 GABA 濃度能刺激視網膜再生。）第四段說降低濃度可以 trigger retina regeneration。
【其他選項】
・增加 GABA 會促進神經元活動：剛好相反，它會降低神經元活動。
・斑馬魚腦中 GABA 濃度很高：文章沒有這樣說。
・GABA 含有讓神經元生長的化學元素：文章沒有提。
【單字】neuron：神經元。suppress：抑制。`},
    // 45
    {sec: "閱讀測驗", g: "43-46", q: "Which of the following is closest in meaning to “[b]replicated[/b]” in the third paragraph?",
     opts: ["Reproduced.", "Reassembled.", "Recycled.", "Restored."], ans: "A",
     exp: `【題意】第三段的 replicated 意思最接近哪個字？
【理由】replicate 是「複製、重現」，指在人類身上重現同樣的再生過程，和 Reproduced（重現）同義。
【其他選項】Reassembled 重新組裝；Recycled 回收利用；Restored 修復（指讓原來的東西恢復，不是在別處重做一次）。`},
    // 46
    {sec: "閱讀測驗", g: "43-46", q: "According to the passage, which of the following is an opinion, but [b]NOT[/b] a fact?",
     opts: ["Humans and zebrafish have 70 percent of genes in common.", "Zebrafish can quickly recover vision after damage to the retina.", "Scientists are testing if the GABA theory works on mice as it does on zebrafish.", "Understanding regeneration in zebrafish may allow humans to regrow their organs."], ans: "D",
     exp: `【題意】下列哪一句是看法而不是事實？
【理由】Understanding regeneration in zebrafish may allow humans to regrow their organs.（了解斑馬魚的再生也許能讓人類長回器官。）may 表示只是可能，文章也說是科學家的期望（hope）。
【其他選項】
・人類和斑馬魚有七成相同基因：研究結果。
・視網膜受損後能很快恢復視力：已觀察到的現象。
・正在老鼠身上測試 GABA 理論：正在做的事。
【單字】opinion：看法。`},
    // 47
    {sec: "混合題", g: "47-49", q: `請根據選文內容，從兩則故事中各選出一個單詞（word），分別填入下列兩句的空格，並視語法需要作適當的字形變化，使句子語意完整、語法正確，且符合全文文意。（填空，4分）
With her amazing courage and swimming skills, Yusra Mardini was not only able to save lives but also fulfill her dream of (A) ____ in the Olympic Games.
Judo helped Popole Misenga to be strong both physically and mentally, and gave him the courage to escape from the (B) ____ of his coaches.`,
     sol: `(A) participating（也可以寫：swimming；participation）
(B) abuse（也可以寫：abuses；abusing；cruelty；cruelties）`,
     exp: `【題意】Yusra 靠勇氣和泳技不只救了人，也實現了參加奧運的夢想。柔道讓 Popole 身心強壯，有勇氣逃離教練的虐待。
【理由】第一格：of 後面要接名詞或動名詞，Yusra 的故事有 participate in the Olympic Games，改成 participating，swimming 也可以。第二格：the 和 of 之間要名詞，Popole 的故事有 cruelly abused，改成名詞 abuse；由 cruelly 改成 cruelty 也可以。
【給分】每格 2 分，共 4 分。選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 48
    {sec: "混合題", g: "47-49", q: `Which word in Popole Misenga’s story means “protection given by a country or embassy to refugees from another country”?（簡答，2分）
____`,
     sol: "asylum（也可以寫：Asylum）",
     exp: `【題意】Popole 的故事裡，哪個字指「一個國家或大使館給外國難民的保護」？
【理由】最後一段說 Popole was granted asylum（獲得庇護），asylum 就是「政治庇護」。
【給分】滿分答案是 asylum；全題 2 分。`},
    // 49
    {sec: "混合題", g: "47-49", q: "請從下列(A)到(F)中，選出對Yusra Mardini 和 Popole Misenga都正確的選項。（多選題，4分）",
     opts: ["Being an Olympic medalist.", "Growing up in an orphanage.", "Joining the Olympic Games more than once.", "Leaving his/her hometown because of war.", "Showing talent in sports after going to a foreign country.", "Traveling through several countries before securing protection."], ans: "CD", multi: true,
     exp: `【題意】哪些敘述對 Yusra 和 Popole 兩個人都正確？
【理由】
・Joining the Olympic Games more than once：兩人都參加了 2016 里約和 2021 東京奧運。
・Leaving his/her hometown because of war：Yusra 因敘利亞內戰離開，Popole 九歲時逃離戰區。
【其他選項】
・得過奧運獎牌：兩人的故事都沒有說。
・在孤兒院長大：Popole 待過收容中心，Yusra 沒有。
・到國外之後才展現運動天分：兩人都在自己的國家就開始訓練。
・獲得保護前經過好幾個國家：Yusra 經過黎巴嫩、土耳其等地，Popole 是在巴西直接尋求保護。
【單字】orphanage：孤兒院。secure：取得。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
飼養寵物並非一項短暫的人生體驗，而是一個對動物的終生承諾。`,
     sol: `Keeping a pet is not a short-term life experience, but a lifelong commitment to an animal.
可以換的寫法：Raising pets；temporary experience in life；lifelong promise；to animals`,
     exp: `【重點】
・飼養寵物：Keeping 或 Raising pets／a pet，用動名詞當主詞。
・並非……而是……：not … but …。
・短暫的人生體驗：short-term 或 temporary life experience。
・終生承諾：lifelong commitment 或 promise。
・對動物：to an animal 或 to animals。
【給分】每題 4 分，每個錯誤扣 0.5 分；相同的錯誤只扣一次。句首沒有大寫或標點不對也要扣。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
在享受寵物所帶來的歡樂時，我們不該忽略要善盡照顧他們的責任。`,
     sol: `When we enjoy the joy they bring us, we should not neglect the responsibility of taking good care of them.
可以換的寫法：When enjoying / While enjoying；fun、pleasure；brought by pets、from pets；ignore、overlook；to take；taking care of them well`,
     exp: `【重點】
・在享受……時：When we enjoy、When enjoying 或 While enjoying。
・寵物帶來的歡樂：the joy（fun、pleasure）they bring us，或 brought by pets。
・我們不該忽略：we should not neglect（ignore、overlook）。
・善盡照顧的責任：the responsibility of taking（to take）good care of them。
【給分】每題 4 分，每個錯誤扣 0.5 分；相同的錯誤只扣一次。句首沒有大寫或標點不對也要扣。`}
  ]
});
