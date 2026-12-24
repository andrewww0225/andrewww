// 學科能力測驗 英文 114 學年度，52 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({
  zone: "gsat", group: "gsat-e", groupName: "學測英文",
  id: "gsat-e-114", name: "114 學年度", rich: true, needExp: true, trName: "文章中文大意",
  key: ["C", "A", "A", "C", "C", "D", "D", "A", "B", "A", "B", "B", "A", "C", "D", "D", "C", "C", "B", "A", "I", "A", "B", "F", "D", "C", "E", "G", "J", "H", "D", "C", "A", "B", "A", "C", "D", "C", "A", "B", "D", "B", "C", "A", "D", "A", "／", "／", "CDGI", "／"],
  passages: {
    "11-15": {title: "「世界咖啡館」討論法", text: `In 1995, a group of business and academic leaders met at the home of Juanita Brown and David Isaacs in Mill Valley, California. None of them had any idea they were about to create a social innovation that __11__ rapidly around the world.
The group was supposed to have a large-circle discussion in their beautiful garden. Unfortunately, it started pouring. With their plan __12__ by the rain, the two dozen participants squeezed into the living room. They broke into small, intimate table conversations, recording their insights on paper tablecloths. They periodically stopped their conversations to switch tables so the insights and ideas might __13__ and deepen. As they moved from one table to another, they noticed new ideas emerging from the discussions. This in turn enriched subsequent rounds of conversation. Over the course of the morning, the innovative discussion process __14__ a new form of collective effort that transformed the depth, scope, and quality of their discussion.
The World Café was __15__ created. Since that rainy morning in Mill Valley, the World Café approach has been applied to multi-group discussions and cooperative actions by businesses, industries, and educational institutions around the world.`,
      tr: "1995 年，一群企業和學術界的領導者到加州 Mill Valley 的 Juanita Brown 和 David Isaacs 家聚會，沒想到創造了後來傳遍全世界的討論方法。本來要在花園圍成大圈討論，卻下起大雨，二十幾個人擠進客廳，分成小桌聊天，把想法寫在紙桌布上，每隔一段時間換桌，讓想法流動、加深。換桌後出現新的想法，讓下一輪討論更豐富。這個過程帶來新的合作方式，「世界咖啡館」就這樣誕生，現在企業、產業和教育機構都在用。"},
    "16-20": {title: "為什麼會暈車？", text: `If you have ever been sick to your stomach on a rocking boat or a bumpy car ride, you know the discomfort of motion sickness. It can __16__ suddenly, progressing from a feeling of uneasiness to a cold sweat. Soon, it can lead to dizziness, nausea, and vomiting.
Motion sickness occurs when the signals your brain receives from your eyes, ears, and body __17__. Your brain doesn’t know whether you are stationary or moving when these parts send conflicting information: One part of your balance-sensing system detects that your body is moving, but the other parts __18__. Your brain’s confused reaction makes you feel sick. You may experience the discomfort from the motion of cars, boats, or amusement park rides. You may also get sick from playing video games, or looking through a microscope.
You can take some __19__ to help avoid the discomfort. If you are traveling, reserve seats where motion is felt the least, such as the front row of a car or forward cars of a train. Looking out into the distance from the vehicle can help __20__. You can also take medicine before your ride to avoid or reduce nausea and vomiting.`,
      tr: "坐船搖晃或坐車顛簸時想吐，就是動暈症。它會突然發作，從不舒服變成冒冷汗，再到頭暈、噁心、嘔吐。原因是眼睛、耳朵和身體傳給大腦的訊息不一致：一部分的平衡系統覺得身體在動，其他部分卻不覺得，大腦搞混了，就不舒服。坐車、坐船、玩遊樂設施，甚至打電動、看顯微鏡都可能發生。可以先做預防，例如坐在晃動最少的位子（汽車前座、火車前面的車廂）、看遠方，或上車前吃藥。"},
    "21-30": {title: "巴黎聖母院的鐘", text: `The Notre-Dame de Paris is one of the most famous cathedrals in Europe. Located at the heart of Paris, this medieval cathedral is __21__ for its intricate architecture, stunning stained glass windows, and, above all, its bells.
Mounted in the two tall towers of the cathedral, Notre-Dame’s bells have been ringing for over 800 years. In fact, there is documented __22__ to the ringing of bells even before the cathedral’s construction was completed, dating as far back as the 12[sup]th[/sup] century. The 10 bells vary in size, each __23__ a name. The largest one, named “Emmanuel,” weighs over 13 tons. It is the only one of the whole group that __24__ the French Revolution, while the rest were melted down for weapons. The melted bells were recast in the late 19[sup]th[/sup] century. But due to their poor acoustic quality, all of the bells were replaced in 2013—except for Emmanuel, which __25__ its renowned, excellent sound. This particular bell, ringing in F sharp, is considered one of the most harmonically beautiful in Europe.
Over centuries, the bells have become a __26__ part of life in Paris, where they are known as “the cathedral’s voice.” They have been used to mark the hours of the day, to call the __27__ to prayer, and to signal emergency situations such as fires and invasions. They have also rung in times of __28__ and of mourning, announcing such events as royal weddings and coronations of kings, as well as funerals of heads of state.
However, after the devastating fire that damaged the cathedral in 2019, the bells fell __29__. The building went through a complex and time-consuming process of __30__, and the famous monument was finally reopened on December 8, 2024. The sounds of Notre-Dame bells once again filled the air in Paris, and will be heard for generations to come.`,
      bank: ["reference", "bearing", "familiar", "retained", "faithful", "survived", "celebration", "restoration", "noted", "silent"],
      tr: "聖母院是歐洲有名的大教堂，以複雜的建築、美麗的彩色玻璃和鐘聲聞名。教堂的鐘響了 800 多年，甚至在 12 世紀教堂還沒蓋好時就有敲鐘的記錄。十座鐘大小不同，每座都有名字，最大的叫 Emmanuel，超過 13 公噸，是唯一在法國大革命後留下來的，其他都被熔掉做武器。後來重鑄的鐘音質不好，2013 年除了 Emmanuel，全部換新。鐘聲是巴黎生活中熟悉的一部分，用來報時、叫信徒禱告、警告火災和敵人入侵，也在慶祝和哀悼的時候響起。2019 年大火後鐘聲停了，經過複雜的修復，2024 年 12 月 8 日重新開放。"},
    "31-34": {title: "膠囊旅館", text: `A capsule hotel, also known as a pod hotel, is a unique type of basic, affordable accommodation. Originated in Japan, these hotels were initially meant for business professionals to stay close to populated business districts without spending a lot. __31__
A typical room of a capsule hotel is roughly the length and width of a single bed, with sufficient height for a guest to crawl in and sit up on the bed. The walls of each capsule may be made of wood, metal or any rigid material, but are often fiberglass or plastic. __32__ Each capsule is equipped with a comfortable mattress, a small light, and sometimes a television or other entertainment options. Such minimalist design is what makes these hotels both inexpensive and efficient, providing only the essential elements for a good night sleep.
The first capsule hotel, the Capsule Inn Osaka, opened in 1979. Since then, capsule hotels have quickly spread to other cities and countries. Chains have emerged in Taiwan, Singapore, and even on resort islands like Bali. Pod hotels are also seen in Europe and North America, especially in big cities like New York, London, and Paris. __33__ Instead of the traditional bare pod-sized style, new chains now feature interior design that appeals to digitally connected travelers from around the world. Guests may enjoy facilities such as free Wi-Fi, mobile charging, and even a soundless alarm system that raises the sleeping guests into a seated position while gradually brightening the lights.
While offering budget-conscious travelers a unique option, capsule hotels may not be suitable for everyone. Some hotels may not provide air conditioning in the capsules, leading to poor air flow. __34__ Also, you may have to share common facilities (such as bathrooms) with other guests. And, if you’re worried about feeling claustrophobic in small spaces, you’d better think twice before making a reservation.`,
      bank: ["In response to rising demands, these hotels are embracing a wave of innovation.", "The room’s thin plastic walls easily transmit the sound of snoring made by neighboring guests.", "The chambers are stacked side-by-side, two units high, with the upper rooms reached by a ladder.", "Today, they provide low-budget, overnight lodging in commerce centers in large cities worldwide."],
      tr: "膠囊旅館是便宜的基本住宿，起源於日本，一開始是給商務人士住在市中心附近，又不用花很多錢。現在全世界大城市的商業區都有。房間大約一張單人床的長寬，高度夠人爬進去坐起來，裡面有床墊、小燈，有時有電視。房間兩層並排堆疊，上層要用梯子。第一間膠囊旅館 1979 年在大阪開幕，後來傳到臺灣、新加坡、峇里島、歐洲和北美。為了滿足越來越多的需求，新的旅館加入創新設計，有免費 Wi-Fi、充電和無聲鬧鐘。不過它不適合每個人：可能沒有空調、隔音差、共用浴室，怕狹小空間的人要想清楚。"},
    "35-38": {title: "紅綠燈的演變", text: `While waiting to cross the street at busy intersections, have you ever wondered who invented the traffic light? Most people credit the first traffic light to Nottingham engineer John Peake Knight. A railway manager, Knight specialized in designing the signaling system for Britain’s growing railway network in the 1860s. He saw no reason why this could not be adapted for use on the busy London intersections. Thus, he proposed a signaling system based on the railway movable-arm signal: Arms extending horizontally commanded drivers to stop, whereas arms lowered to a 45-degree angle told drivers to move on, resembling a traffic director’s gestures. Red and green gas lamps were added to the signal for use at night. A police officer was stationed by the side to operate the system.
Knight’s traffic signal was installed near London’s Westminster Bridge in December 1868, but the system was short-lived. A gas leak one month later caused an explosion in the lights, injuring the policeman operating it. Deemed a public hazard, the project was immediately dropped, and traffic lights were banned until their return in 1929 back to the British streets.
In the early 1900s, versions of the British traffic lights appeared in big cities in America, where traffic was on a sharp rise. Systems using movable arms were popular in Chicago, while those using the red and green lights were adopted in San Francisco. Patents with innovations on Knight’s ideas were filed nationwide. A major breakthrough was the yellow light invented by a Detroit police officer William Potts. Installed in Detroit in 1920, Potts’ three-color system allowed for the added signal “proceed with caution” to be displayed.
Now, with the emergence of self-driving cars, researchers have begun to suggest that traffic signals are no longer necessary. Intersections will operate in a way that cars automatically adjust their speed to cross through, while maintaining safe distances from other vehicles. In the near future, we may experience a brand new form of traffic management!`,
      tr: "紅綠燈是誰發明的？大多數人認為是英國諾丁漢的工程師 John Peake Knight。1860 年代，他替鐵路設計號誌，覺得可以用在倫敦的路口。他的號誌有可以動的橫臂：橫臂平舉是停，放低 45 度是走，像交通指揮的手勢，晚上再加上紅、綠的煤氣燈，由警察在旁邊操作。1868 年 12 月裝在西敏橋附近，但一個月後煤氣漏氣爆炸，警察受傷，計畫馬上取消，直到 1929 年英國街上才又有紅綠燈。1900 年代初，美國大城市也有不同的版本。1920 年底特律警察 William Potts 加上黃燈，讓燈號多了「小心通過」。現在有自動駕駛車，研究人員認為將來可能不需要紅綠燈，車子會自己調整速度通過路口。"},
    "39-42": {title: "看恐怖片的好處和壞處", text: `Typically featuring zombies and serial killers, horror movies are too frightening to be fun for some people. But many others enjoy a good fear spectacle, and line up to see the latest scary movie. Given the variations in preferences, new studies have started to untangle the benefits and risks of horror movies.
One benefit of horror movies revolves around the concept of so-called “safe fear.” When watching a frightening film, people are in the comfort of their own home or theater seats rather than under the threat of any real danger. In a controlled environment, these films may actually reduce the negative impact on viewers and help them become tougher. Secondly, as people are drawn into the story, they tend to take the perspective of the characters and rehearse the plot unconsciously. Researchers believe that viewers are [b]learning vicariously[/b] this way, picking up tips on how to handle threats in the real world. In addition, studies show that the thrill and excitement linked with scary films can be therapeutic: It allows viewers to release bottled-up emotions and experience a sense of relief after the movie is over. This probably explains why during the COVID-19 pandemic, horror and pandemic thrillers were the most-watched movies on digital movie apps.
However, researchers also find that horror movies can have negative effects on some people. People who are more sensitive to anxiety can panic after viewing a thriller. For those with unpleasant experiences, trauma may be triggered by the themes and images in the movies, which could make their symptoms worse. Furthermore, watching horror movies can disturb sleep patterns, as the residual fear and anxiety they evoke may keep people awake all night, thus leading to fatigue and irritability the following day. Finally, specialists warn that frightening films can have a negative impact on children. Children under 14 who watch horror movies have a greater chance of developing anxiety later in adulthood. Worse yet, exposure to graphic violence and bloodshed can make them less sensitive to real-life violence and more accepting of aggression.`,
      tr: "恐怖片常有殭屍和殺人魔，有些人覺得太可怕，有些人卻排隊搶著看。新研究開始了解好處和風險。好處一是「安全的恐懼」：在家裡或電影院看，沒有真正的危險，可以減少負面影響，讓人更堅強。二是觀眾會用角色的角度想，不知不覺排練劇情，學到面對危險的方法。三是能釋放壓抑的情緒，看完覺得輕鬆，也許這就是疫情期間驚悚片最多人看的原因。壞處是容易焦慮的人可能恐慌，有創傷的人症狀可能變嚴重，也會影響睡眠，隔天疲倦、易怒。14 歲以下的孩子看恐怖片，長大後比較容易焦慮，也可能對真實的暴力變得麻木。"},
    "43-46": {title: "俄國人天生愛喝酒嗎？", text: `Russia is widely portrayed as the most alcohol-dependent country in the world. Critics of the country say that drinking is almost an inherent trait of the Russian people. However, there is more to the story.
The consumption of alcoholic beverages was unusual in ancient Russia. Before the adoption of Christianity in Russia (10[sup]th[/sup] century), there were no vineyards and therefore no wine. People only drank beverages with low alcohol content. Vodka, Russia’s national drink, was not a Russian invention. The liquid was originally a grape alcohol introduced from France in the late 14[sup]th[/sup] century. The first Russian-made vodka appeared in the 15[sup]th[/sup] century, and the drink remained relatively low in alcohol content until the mid-18[sup]th[/sup] century.
There is contradictory information about Russians’ inclination toward alcohol in the 15[sup]th[/sup] and 16[sup]th[/sup] centuries. Some documents noted that Russians “indulge in excessive drinking whenever the occasion arises,” while others claimed that Russians “rarely drink wine.” The heaviest drinkers in medieval Europe were actually Germans. There were many sayings about their desire for alcohol, such as “drunk as a German.”
The Russian state played a significant role in the spread of alcohol consumption in the country. In the 19[sup]th[/sup] century, the emperors began to establish a state monopoly, largely due to the rise of illegal production of low-quality vodka. Thus, only the government was permitted to produce the alcohol. [b]This[/b] soon filled the state treasury with huge revenues, but it also encouraged vodka consumption. The situation worsened when the industrial production of vodka began in the country, causing its prices to drop sharply and making it available to even low-income citizens.
Meanwhile, a powerful anti-alcohol movement started in the 19[sup]th[/sup] century. Government policies were made and public organizations established to prevent the spread of alcoholism in the country. The movement continued over the years; however, the problem remains. Although Russia does not occupy first place when it comes to alcohol consumption per capita, it is still close to the top.`,
      tr: "俄國常被說是世界上最依賴酒的國家，但事情沒那麼簡單。古代俄國很少人喝酒，10 世紀接受基督教以前沒有葡萄園，也沒有葡萄酒。國飲伏特加不是俄國發明的，它原本是 14 世紀末從法國傳來、用葡萄做的烈酒，15 世紀才有俄國自己做的伏特加，到 18 世紀中酒精濃度都還不高。15、16 世紀的記錄互相矛盾，中世紀歐洲喝最多的其實是德國人。國家也有責任：19 世紀沙皇為了對付非法的劣質伏特加，改由政府專賣，國庫賺了很多錢，也鼓勵大家喝；工業生產後，價格大跌，窮人也買得起。同時 19 世紀開始有強大的反酒運動，但問題還在。俄國人均喝酒量雖然不是第一，仍然排在前面。"},
    "47-50": {title: "動物園好不好？", text: `A zoo is a place where animals in captivity are put on display for humans to see. While early zoos put emphasis on displaying as many unusual creatures as possible, most modern zoos now focus on conservation and education. Still, many animal rights activists believe the cost of confining animals outweighs the benefits. What are your opinions? Feel free to share your ideas on this forum.
【Amy】Personally I’m against zoos, though I do understand some of the arguments why they should exist. I don’t agree with caging animals for our entertainment.
【Ben】What gives humans the right to capture, confine, or breed other species? Even if an animal is endangered, does that justify restricting its freedom?
【Cathy】Zoos are a tradition, and a visit to a zoo is a wholesome family activity. Wildlife encounters are unforgettable experiences for children and adults alike.
【Daniel】To me, a zoo can be a good place for endangered species which have difficulty finding suitable mates in the wild.
【Eddie】My childhood memory of a polar bear pacing back and forth in a very small space in a zoo keeps haunting me. Is it a good idea to keep animals in sites not suited to them?
【Frank】Well, if zoos are an inevitability, zoo keepers must provide the best possible conditions for the animals that live in captivity—to say the least!
【George】Zoos have an educational aspect to it. It’s easier to learn about an animal by seeing them in person.
【Henry】Most animals in zoos are not endangered, nor are they being prepared for release into natural habitats. In fact, it is nearly impossible to release captive-bred animals.
【Irene】Fostering empathy…By seeing an animal up close, the public could be encouraged to be more sensitive and compassionate to a species that is facing extinction in the wild.
【Jack】In making a case for or against zoos, both sides argue that they’re saving animals. Whether or not zoos benefit the animal community, they certainly do make money. Like it or not, zoos will continue to exist as long as there is a demand for them.`,
      tr: "動物園把圈養的動物展示給人看。早期的動物園想展示越多稀奇的動物越好，現在大多重視保育和教育；但很多動物權利人士認為，關住動物的代價大於好處。論壇的意見：Amy 反對，不同意為了娛樂把動物關起來。Ben 問人類有什麼權利抓、關、繁殖動物。Cathy 說逛動物園是健康的家庭活動，難忘的經驗。Daniel 說動物園可以幫瀕危動物找到伴侶。Eddie 忘不了小時候看到北極熊在小空間來回走。Frank 說如果一定要有動物園，至少要提供最好的條件。George 說親眼看到動物比較容易學。Henry 說動物園的動物大多不是瀕危，也很難放回野外。Irene 說近距離看動物，能培養同理心。Jack 說不管好壞，動物園會賺錢，只要有需求就會繼續存在。"}
  },
  questions: [
    // 1
    {sec: "詞彙題", q: "If you put a ______ under a leaking faucet, you will be surprised at the amount of water collected in 24 hours.",
     opts: ["border", "timer", "container", "marker"], ans: "C",
     exp: `【題意】在漏水的水龍頭下放一個容器，你會很驚訝 24 小時內收集到多少水。
【理由】container 是「容器」，可以用來裝水。
【其他選項】border 邊界；timer 計時器；marker 麥克筆、標記。都不能裝水。
【單字】leaking：漏水的。faucet：水龍頭。`},
    // 2
    {sec: "詞彙題", q: "The local farmers’ market is popular as it offers a variety of fresh seasonal ______ to people in the community.",
     opts: ["produce", "fashion", "brand", "trend"], ans: "A",
     exp: `【題意】當地的農夫市集很受歡迎，因為提供社區居民各種新鮮的當季農產品。
【理由】produce 當名詞是「農產品」，前面的 fresh seasonal（新鮮當季的）和農夫市集是線索。
【其他選項】fashion 流行服飾；brand 品牌；trend 趨勢。都不能說「新鮮當季」。
【單字】seasonal：季節性的。community：社區。`},
    // 3
    {sec: "詞彙題", q: "As the years have passed by, many of my childhood memories are already ______; I can no longer recall clearly what happened back then.",
     opts: ["blurring", "trimming", "draining", "glaring"], ans: "A",
     exp: `【題意】隨著時間過去，我很多童年記憶已經模糊，想不清楚當時發生什麼事。
【理由】blur 是「變模糊」，後面 can no longer recall clearly（不能再清楚想起）是線索。
【其他選項】trimming 修剪；draining 排水、耗盡；glaring 刺眼的、怒視。
【單字】recall：想起。`},
    // 4
    {sec: "詞彙題", q: "Racist remarks are by nature ______ and hurtful, and should be avoided on all occasions.",
     opts: ["excessive", "furious", "offensive", "stubborn"], ans: "C",
     exp: `【題意】種族歧視的話本來就很冒犯人、很傷人，任何場合都應該避免。
【理由】offensive 是「冒犯人的」，和後面的 hurtful（傷人的）意思相近。
【其他選項】excessive 過多的；furious 憤怒的（形容人的情緒）；stubborn 固執的。
【單字】racist：種族歧視的。remark：言論。by nature：本質上。`},
    // 5
    {sec: "詞彙題", q: "Not satisfied with the first ______ of her essay, Mary revised it several times before turning it in to the teacher.",
     opts: ["text", "brush", "draft", "plot"], ans: "C",
     exp: `【題意】Mary 對作文的初稿不滿意，修改了好幾次才交給老師。
【理由】draft 是「草稿」，first draft 是「初稿」，後面說 revised it several times（修改好幾次）。
【其他選項】text 文字、課文；brush 刷子；plot 情節。
【單字】revise：修改。turn in：繳交。`},
    // 6
    {sec: "詞彙題", q: "Left ______ for years, the deserted house was filled with a thick coating of dust and a smell of old damp wood.",
     opts: ["casual", "fragile", "remote", "vacant"], ans: "D",
     exp: `【題意】這間廢棄的房子空了很多年，積了厚厚的灰塵，還有又舊又溼的木頭味。
【理由】vacant 是「沒人住的、空的」，和 deserted（被遺棄的）相合。leave ＋ 受詞 ＋ 形容詞是「讓……處在某種狀態」。
【其他選項】casual 隨便的；fragile 易碎的；remote 遙遠的（說位置，不會造成灰塵）。
【單字】deserted：廢棄的。coating：一層（覆蓋物）。damp：潮溼的。`},
    // 7
    {sec: "詞彙題", q: "The high school student showed ______ courage when she helped the old man escape from the fire.",
     opts: ["gigantic", "exclusive", "multiple", "enormous"], ans: "D",
     exp: `【題意】這名高中生幫老人逃出火災，展現了非常大的勇氣。
【理由】enormous 是「非常大的」，可以形容 courage（勇氣）、effort（努力）這種看不見的東西。
【其他選項】gigantic 巨大的（多半形容體積大的東西）；exclusive 獨有的；multiple 多個的（後面接複數名詞）。
【單字】courage：勇氣。escape from：從……逃出。`},
    // 8
    {sec: "詞彙題", q: "Publicly financed projects are often ______ or delayed during tough economic times due to a lack of resources.",
     opts: ["halted", "hatched", "possessed", "reinforced"], ans: "A",
     exp: `【題意】經濟不好的時候，由公家出錢的計畫常因為缺乏資源而停擺或延後。
【理由】halt 是「停止」，和後面的 delayed（延後）都是資源不足的結果。
【其他選項】hatched 孵化；possessed 擁有；reinforced 加強（和缺資源相反）。
【單字】finance：提供資金。tough：困難的。`},
    // 9
    {sec: "詞彙題", q: "Despite his busy schedule, the President ______ the school’s graduation ceremony with his presence and a heartwarming speech.",
     opts: ["praised", "graced", "addressed", "credited"], ans: "B",
     exp: `【題意】總統雖然很忙，還是親自出席學校的畢業典禮，並發表溫馨的演講，讓典禮增添光彩。
【理由】grace ＋ 場合 ＋ with one’s presence 是「大駕光臨、使……增光」。
【其他選項】praised 稱讚；addressed 對……演說（address the ceremony with his presence 不通）；credited 歸功於。
【單字】graduation ceremony：畢業典禮。presence：出席。`},
    // 10
    {sec: "詞彙題", q: "The manager of the company was sued for ______ abusing his colleagues, calling them “hopeless losers.”",
     opts: ["verbally", "dominantly", "legitimately", "relevantly"], ans: "A",
     exp: `【題意】公司經理因為用言語辱罵同事，叫他們「沒希望的失敗者」，被告上法院。
【理由】verbally 是「用言語」，後面 calling them “hopeless losers” 就是罵人的話。
【其他選項】dominantly 佔優勢地；legitimately 合法地（合法就不會被告）；relevantly 相關地。
【單字】sue：控告。abuse：辱罵、虐待。`},
    // 11
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["had spread", "would spread", "had been spreading", "would have spread"], ans: "B",
     exp: `【題意】當時沒有人知道，他們就要創造一個後來會快速傳遍世界的新方法。
【理由】從 1995 年看「之後」的事，用過去未來式 would ＋ 原形動詞：would spread。
【其他選項】had spread、had been spreading 是「在那之前已經傳開」，但當時還沒創造出來；would have spread 是「本來會傳開（但沒有）」，和事實相反。
【文法】had any idea 是過去式，所以後面說未來的事用 would。`},
    // 12
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["facilitated", "disrupted", "disclosed", "fulfilled"], ans: "B",
     exp: `【題意】計畫被雨打斷，二十幾個人就擠進客廳。
【理由】disrupt 是「打斷、打亂」，前面說本來要在花園討論，卻下大雨。
【其他選項】facilitated 促進；disclosed 透露；fulfilled 實現。意思都和計畫被雨影響不合。
【文法】With ＋ 受詞 ＋ 過去分詞：表示「……被……之後」。`},
    // 13
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["circulate", "emphasize", "recover", "preserve"], ans: "A",
     exp: `【題意】他們定時停下來換桌，讓想法可以流通、加深。
【理由】circulate 是「流通、流傳」，換桌之後，想法從一桌帶到另一桌。
【其他選項】emphasize 強調；recover 恢復；preserve 保存。和換桌的目的不合，而且 emphasize、preserve 後面要接受詞。
【單字】periodically：定期地。insight：見解。`},
    // 14
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["made up for", "kept track of", "gave rise to", "looked out for"], ans: "C",
     exp: `【題意】這個新的討論過程帶來了一種新的合作方式，改變了討論的深度、廣度和品質。
【理由】give rise to 是「引起、帶來」，後面接結果 a new form of collective effort。
【其他選項】made up for 彌補；kept track of 記錄、掌握；looked out for 留意、照顧。
【單字】collective：集體的。transform：改變。scope：範圍。`},
    // 15
    {sec: "綜合測驗", g: "11-15", q: "",
     opts: ["still", "also", "further", "thus"], ans: "D",
     exp: `【題意】世界咖啡館就這樣誕生了。
【理由】前面說完整個過程，這裡說結果，用 thus（因此、就這樣）。
【其他選項】still 仍然；also 也；further 進一步。都不能表示結果。
【單字】approach：方法。institution：機構。`},
    // 16
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["crash", "flush", "burst", "strike"], ans: "D",
     exp: `【題意】它可能突然發作，從不舒服變成冒冷汗。
【理由】strike 在這裡是「（疾病）突然侵襲、發作」。
【其他選項】crash 撞毀；flush 臉紅、沖水；burst 爆裂。不能用來說病突然發作。
【單字】motion sickness：動暈症。uneasiness：不舒服、不安。`},
    // 17
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["are not regular", "can hardly move", "do not match", "are rarely cued"], ans: "C",
     exp: `【題意】當大腦從眼睛、耳朵和身體收到的訊息不一致，就會發生動暈症。
【理由】match 是「相符」，後面說 send conflicting information（傳送互相矛盾的訊息），所以是 do not match（不相符）。
【其他選項】are not regular 不規律；can hardly move 幾乎不能動；are rarely cued 很少被提示。訊息的問題是互相矛盾，不是不動或不規律。
【單字】signal：訊號。conflicting：互相矛盾的。`},
    // 18
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["aren’t", "won’t", "don’t", "haven’t"], ans: "C",
     exp: `【題意】平衡系統的一部分偵測到身體在動，其他部分卻沒有偵測到。
【理由】前面的動詞是 detects（現在簡單式），為了不重複，後面用助動詞 don’t 代替 don’t detect。
【其他選項】aren’t 要代替 be 動詞；won’t 是未來式；haven’t 是完成式。都和 detects 不合。
【文法】一般動詞的現在式，省略時用 do / does / don’t / doesn’t。`},
    // 19
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["special opportunities", "preventive measures", "potential risks", "significant advantages"], ans: "B",
     exp: `【題意】你可以採取一些預防措施來避免不舒服。
【理由】take measures 是「採取措施」，preventive measures 是「預防措施」，後面舉的都是預防方法。
【其他選項】special opportunities 特別的機會；potential risks 可能的風險（take risks 是冒險）；significant advantages 重大的優勢。
【單字】preventive：預防的。reserve：預訂。`},
    // 20
    {sec: "綜合測驗", g: "16-20", q: "",
     opts: ["as well", "by far", "at least", "after all"], ans: "A",
     exp: `【題意】從車裡看遠方也有幫助。
【理由】as well 是「也」，放在句尾。前面說坐晃動小的位子，這裡再加一個方法。
【其他選項】by far 遠遠地（用來加強最高級）；at least 至少；after all 畢竟。
【單字】distance：遠處。`},
    // 21
    {sec: "文意選填", g: "21-30", q: "空格 21",
     ans: "I",
     exp: `【題意】這座中世紀大教堂，以複雜的建築、美麗的彩色玻璃，特別是鐘聲聞名。
【理由】be noted for 是「以……聞名」，和 be famous for 意思一樣。
【其他選項】familiar 是「熟悉的」，後面通常接 to 或 with。
【單字】intricate：複雜精細的。stained glass：彩色玻璃。`},
    // 22
    {sec: "文意選填", g: "21-30", q: "空格 22",
     ans: "A",
     exp: `【題意】事實上，在教堂蓋好之前，就有敲鐘的文字記錄。
【理由】there is 後面放名詞，後面有 to：reference to 是「提到、關於……的記錄」。
【單字】documented：有文件記錄的。date back to：追溯到。`},
    // 23
    {sec: "文意選填", g: "21-30", q: "空格 23",
     ans: "B",
     exp: `【題意】十座鐘大小不同，每一座都有名字。
【理由】each bearing a name ＝ and each bears a name，bear a name 是「有名字」。
【文法】獨立分詞構句：each（主詞）＋ bearing（V-ing）。
【單字】vary：不同。`},
    // 24
    {sec: "文意選填", g: "21-30", q: "空格 24",
     ans: "F",
     exp: `【題意】它是整組裡唯一撐過法國大革命的鐘，其他的都被熔掉做武器。
【理由】that 後面缺動詞，survive 是「從……活下來、撐過」。The rest were melted down（其他被熔掉）是線索。
【單字】melt down：熔化。`},
    // 25
    {sec: "文意選填", g: "21-30", q: "空格 25",
     ans: "D",
     exp: `【題意】2013 年所有的鐘都換新，只有 Emmanuel 例外，它仍保有有名的優美聲音。
【理由】which 後面缺動詞，retain 是「保留」，後面接 its renowned, excellent sound。
【其他選項】survived 是「撐過、存活」，後面要接災難或戰爭，不能接聲音。
【單字】acoustic：聲音的。renowned：有名的。`},
    // 26
    {sec: "文意選填", g: "21-30", q: "空格 26",
     ans: "C",
     exp: `【題意】幾百年來，鐘聲成了巴黎生活中熟悉的一部分。
【理由】a 和 part 中間放形容詞，familiar 是「熟悉的」，聽了好幾百年當然熟悉。
【其他選項】silent 是「安靜的」，和鐘響不合；noted 是「有名的」，說「有名的一部分」不如「熟悉」通順。
【單字】the cathedral’s voice：大教堂的聲音。`},
    // 27
    {sec: "文意選填", g: "21-30", q: "空格 27",
     ans: "E",
     exp: `【題意】鐘用來報時、召喚信徒禱告，也用來警告火災、入侵這類緊急狀況。
【理由】the ＋ 形容詞可以指「……的人」：the faithful 是「信徒」，和後面的 prayer（禱告）相合。
【文法】the rich 有錢人、the poor 窮人，也是同樣的用法。
【單字】emergency：緊急狀況。invasion：入侵。`},
    // 28
    {sec: "文意選填", g: "21-30", q: "空格 28",
     ans: "G",
     exp: `【題意】它們也在慶祝和哀悼的時候響起，宣布皇室婚禮、國王加冕，以及國家領袖的葬禮。
【理由】in times of 後面放名詞，和 mourning（哀悼）相對的是 celebration（慶祝）；婚禮、加冕是喜事。
【單字】mourning：哀悼。coronation：加冕。funeral：葬禮。`},
    // 29
    {sec: "文意選填", g: "21-30", q: "空格 29",
     ans: "J",
     exp: `【題意】2019 年大火損壞教堂後，鐘聲就安靜了。
【理由】fall silent 是「變安靜」，fall 後面可以接形容詞。最後說鐘聲「再次」響起，是線索。
【單字】devastating：毀滅性的。`},
    // 30
    {sec: "文意選填", g: "21-30", q: "空格 30",
     ans: "H",
     exp: `【題意】教堂經過複雜又花時間的修復，2024 年 12 月 8 日終於重新開放。
【理由】a process of 後面放名詞，restoration 是「修復」，火災後要修復才能開放。
【單字】time-consuming：花時間的。monument：歷史建築。`},
    // 31
    {sec: "篇章結構", g: "31-34", q: "空格 31",
     ans: "D",
     exp: `【題意】這些旅館起源於日本，本來是給商務人士花不多的錢住在熱鬧的商業區附近。＿＿
【理由】前面說 were initially meant for（一開始是給），後面就接現在：Today, they provide low-budget, overnight lodging in commerce centers in large cities worldwide.（現在，它們在全世界大城市的商業中心提供便宜的過夜住宿。）initially 和 Today 剛好相對。
【單字】lodging：住宿。populated：人口多的。`},
    // 32
    {sec: "篇章結構", g: "31-34", q: "空格 32",
     ans: "C",
     exp: `【題意】膠囊的牆可以用木頭、金屬，但多半是玻璃纖維或塑膠。＿＿ 每個膠囊都有舒服的床墊、小燈……。
【理由】這一段在介紹房間的樣子，接著說怎麼排列：The chambers are stacked side-by-side, two units high, with the upper rooms reached by a ladder.（房間並排堆成兩層，上層要爬梯子。）
【單字】chamber：房間。stack：堆疊。equipped with：配有。`},
    // 33
    {sec: "篇章結構", g: "31-34", q: "空格 33",
     ans: "A",
     exp: `【題意】膠囊旅館也出現在歐洲和北美的大城市。＿＿ 新的連鎖旅館不再只有傳統的簡單樣式，而有吸引數位旅客的設計。
【理由】後面說新設計、免費 Wi-Fi、無聲鬧鐘，都是創新：In response to rising demands, these hotels are embracing a wave of innovation.（為了回應增加的需求，這些旅館迎來一波創新。）
【單字】in response to：回應。embrace：接受、擁抱。`},
    // 34
    {sec: "篇章結構", g: "31-34", q: "空格 34",
     ans: "B",
     exp: `【題意】有些旅館的膠囊裡沒有空調，空氣不流通。＿＿ 另外，你可能要和其他客人共用設施。
【理由】這一段說缺點，前後都是缺點，中間也要放缺點：The room’s thin plastic walls easily transmit the sound of snoring made by neighboring guests.（薄薄的塑膠牆很容易傳來隔壁的打呼聲。）
【單字】transmit：傳送。snore：打呼。claustrophobic：有幽閉恐懼的。`},
    // 35
    {sec: "閱讀測驗", g: "35-38", q: "What is this passage mainly about?",
     opts: ["The evolution of traffic control systems.", "The inventors of traffic lights in history.", "The functions of different traffic signals.", "The development of modern transportation."], ans: "A",
     exp: `【題意】這篇文章主要在說什麼？
【理由】文章從鐵路號誌、煤氣燈、黃燈，一路說到自動駕駛，談的是 The evolution of traffic control systems（交通管制系統的演變）。
【其他選項】
・歷史上紅綠燈的發明人：只提到兩個人，最後一段說的是未來，不是人。
・不同交通號誌的功能：功能只有稍微提到。
・現代交通工具的發展：文章談的是號誌，不是交通工具。
【單字】evolution：演變。`},
    // 36
    {sec: "閱讀測驗", g: "35-38", q: `Which of the following pictures shows Knight’s proposed traffic signal?
[img:gsat-114e-36.jpg 888x727]`,
     opts: ["圖 (A)", "圖 (B)", "圖 (C)", "圖 (D)"], ans: "C", keep: true,
     exp: `【題意】哪一張圖是 Knight 提出的交通號誌？
【理由】文章說它有可以動的橫臂，放低 45 度是走，晚上再加上紅綠燈。圖中柱子兩邊有向下斜的橫臂、上面有燈的，就是它。
【其他選項】
・上面有人像、兩個圓燈的柱子：沒有橫臂。
・只有一根柱子和兩支橫臂：沒有燈，晚上不能用。
・寫著 STOP 和 GO 的箱子：沒有橫臂，也沒有紅綠燈。
【單字】horizontally：水平地。angle：角度。resemble：像。`},
    // 37
    {sec: "閱讀測驗", g: "35-38", q: "Which of the following statements is true, according to the passage?",
     opts: ["Knight was injured in the explosion of his traffic light.", "Potts’ traffic light was the first one to appear in the USA.", "The first traffic signal originated from the idea of a traffic director.", "Future vehicles may not need traffic lights to cross an intersection."], ans: "D",
     exp: `【題意】根據文章，哪一句是對的？
【理由】Future vehicles may not need traffic lights to cross an intersection.（未來的車可能不需要紅綠燈就能過路口。）最後一段說自動駕駛車會自己調整速度，安全通過。
【其他選項】
・Knight 在爆炸中受傷：受傷的是操作號誌的警察。
・Potts 的紅綠燈是美國第一個：在他之前，芝加哥和舊金山已經有了。
・第一個號誌的想法來自交通指揮：想法來自鐵路號誌，只是看起來像交通指揮的手勢。
【單字】intersection：路口。originate from：來自。`},
    // 38
    {sec: "閱讀測驗", g: "35-38", q: `Here is a sentence: “[b]This design was adopted in later traffic light designs across the world.[/b]”
Which paragraph is most suitable to have it as the final sentence?`,
     opts: ["Paragraph 1.", "Paragraph 2.", "Paragraph 3.", "Paragraph 4."], ans: "C",
     exp: `【題意】「這個設計後來被全世界的紅綠燈採用。」這句最適合放在哪一段的最後？
【理由】Paragraph 3（第三段）的最後說 Potts 的三色系統，加上「小心通過」的黃燈。現在全世界的紅綠燈都是三色，所以 this design 指它。
【其他選項】第一段是 Knight 號誌的設計；第二段說爆炸以後計畫取消；第四段說未來可能不用紅綠燈。
【單字】adopt：採用。proceed with caution：小心通過。`},
    // 39
    {sec: "閱讀測驗", g: "39-42", q: "What field of study does the research mentioned in the passage most likely belong to?",
     opts: ["Psychology.", "Education.", "Philosophy.", "Communication."], ans: "A",
     exp: `【題意】文章中的研究最可能屬於哪個領域？
【理由】文章談恐懼、焦慮、創傷、情緒釋放，都是心理的研究，所以是 Psychology（心理學）。
【其他選項】Education 教育學；Philosophy 哲學；Communication 傳播學。文章沒有談教學、哲學問題或媒體怎麼傳播。
【單字】therapeutic：有治療效果的。trauma：創傷。`},
    // 40
    {sec: "閱讀測驗", g: "39-42", q: "What does the author mean by “[b]learning vicariously[/b]” in the second paragraph?",
     opts: ["Making inquiries without reservation.", "Gaining knowledge through observation.", "Acquiring insights by face-to-face interaction.", "Obtaining information from personal experience."], ans: "B",
     exp: `【題意】第二段的 learning vicariously 是什麼意思？
【理由】前面說觀眾用角色的角度想、在腦中排練劇情，從故事學到面對危險的方法，所以是 Gaining knowledge through observation（透過觀察得到知識），不是自己親身經歷。
【其他選項】
・Making inquiries without reservation（毫無保留地詢問）：看電影不會提問。
・Acquiring insights by face-to-face interaction（面對面互動得到見解）：觀眾沒有和角色互動。
・Obtaining information from personal experience（從個人經驗得到資訊）：剛好相反。
【單字】vicariously：間接感受地。rehearse：排練。`},
    // 41
    {sec: "閱讀測驗", g: "39-42", q: "Which of the following statements about horror movies can be inferred from the passage?",
     opts: ["Most horror movie lovers are prone to aggressive behavior.", "There are far more benefits to horror movies than disadvantages.", "COVID-19 was an important source of inspiration for horror movies.", "Watching horror movies may have a long-term effect on personality."], ans: "D",
     exp: `【題意】從文章可以推論出關於恐怖片的哪一句？
【理由】Watching horror movies may have a long-term effect on personality.（看恐怖片可能對個性有長期影響。）最後說孩子看了，長大後比較容易焦慮，也可能更能接受攻擊行為。
【其他選項】
・大多數恐怖片迷容易有攻擊行為：文章說的是孩子「可能」受影響，不是大多數影迷。
・好處比壞處多很多：文章兩邊都說，沒有比較多少。
・疫情是恐怖片的重要靈感：疫情時是「很多人看」，沒說是靈感。
【單字】prone to：容易……的。aggression：攻擊行為。`},
    // 42
    {sec: "閱讀測驗", g: "39-42", q: "How does the author develop the ideas in this passage?",
     opts: ["By defining and illustrating a concept.", "By showing opposing views of an issue.", "By presenting cause and effect of a problem.", "By providing steps for settling a disagreement."], ans: "B",
     exp: `【題意】作者怎麼發展這篇文章的想法？
【理由】第二段說好處，第三段用 However（然而）說壞處，是 By showing opposing views of an issue（展示一個議題的相反看法）。
【其他選項】
・定義並說明一個概念：safe fear 只是其中一點。
・說明問題的原因和結果：文章主要是比較好處和壞處。
・提供解決爭議的步驟：沒有步驟。
【單字】opposing：相反的。`},
    // 43
    {sec: "閱讀測驗", g: "43-46", q: "What is the main purpose of the second paragraph in the passage?",
     opts: ["To discuss the content of alcoholic drinks in ancient Europe.", "To highlight the French impact on Russians’ drinking habits.", "To argue against the assumption that Russians are born drinkers.", "To link Russians’ vodka consumption to their adoption of Christianity."], ans: "C",
     exp: `【題意】文章第二段的主要目的是什麼？
【理由】第一段說有人認為喝酒是俄國人的天性，但「事情沒那麼簡單」；第二段說古代俄國人很少喝酒，伏特加也是外來的。所以是 To argue against the assumption that Russians are born drinkers（反駁俄國人天生愛喝酒的看法）。
【其他選項】
・討論古代歐洲酒的成分：只談俄國，而且不是重點。
・強調法國對俄國喝酒習慣的影響：法國只是伏特加的來源。
・把喝伏特加和接受基督教連在一起：接受基督教的年代只是用來說明以前沒有葡萄酒。
【單字】inherent：天生的。trait：特質。assumption：假設、看法。`},
    // 44
    {sec: "閱讀測驗", g: "43-46", q: "Which of the following is true about vodka production?",
     opts: ["Vodka production in Russia started in the 15[sup]th[/sup] century.", "The first vodka made from wheat was imported from France.", "Germany was the biggest vodka producer in medieval Europe.", "Russian people were encouraged to make their own vodka in the 19[sup]th[/sup] century."], ans: "A",
     exp: `【題意】關於伏特加的生產，哪一句是對的？
【理由】Vodka production in Russia started in the 15th century.（俄國的伏特加生產從 15 世紀開始。）第二段說第一批俄國做的伏特加在 15 世紀出現。
【其他選項】
・第一批用小麥做的伏特加從法國進口：從法國傳來的是「葡萄」做的酒。
・德國是中世紀歐洲最大的伏特加生產國：文章說德國人「喝」最多。
・19 世紀俄國人被鼓勵自己做伏特加：剛好相反，只有政府可以生產。
【單字】beverage：飲料。content：含量。`},
    // 45
    {sec: "閱讀測驗", g: "43-46", q: "What does “[b]This[/b]” in the fourth paragraph refer to?",
     opts: ["The alcohol.", "The government.", "The illegal production.", "The state monopoly."], ans: "D",
     exp: `【題意】第四段的 This 指什麼？
【理由】前一句說 only the government was permitted to produce the alcohol（只有政府可以生產酒），也就是前面的 state monopoly（國家專賣），它讓國庫賺了很多錢。
【其他選項】The alcohol 酒；The government 政府；The illegal production 非法生產。讓國庫賺錢的是專賣制度，非法生產反而讓國家少賺。
【單字】monopoly：專賣、壟斷。treasury：國庫。revenue：收入。`},
    // 46
    {sec: "閱讀測驗", g: "43-46", q: "How does the author conclude the passage in the last paragraph?",
     opts: ["By providing further facts.", "By summarizing the main ideas.", "By raising a new problem.", "By making a future prediction."], ans: "A",
     exp: `【題意】作者在最後一段怎麼結束文章？
【理由】最後一段補充 19 世紀開始的反酒運動、政府政策和現在的排名，是 By providing further facts（提供更多事實）。
【其他選項】
・By summarizing the main ideas（總結主要內容）：最後一段說的是新的資訊，不是整理前面。
・By raising a new problem（提出新的問題）：酗酒是前面就談的問題。
・By making a future prediction（預測未來）：沒有談未來。
【單字】alcoholism：酗酒。per capita：每人平均。`},
    // 47
    {sec: "混合題", g: "47-50", q: `下面的句子是文章重點。請從文章中找出最適當的單詞填入空格，需要時改變字形，讓句子語意完整、語法正確。請寫出空格 47 的單詞（一個 word）。
Modern zoos serve the purposes of conserving endangered species as well as __47__ visitors. However, some people are against zoos because the animals __48__ there will lose the freedom they enjoy in the wild.`,
     sol: "entertaining（也可以寫：educating）",
     exp: `【題意】現代動物園的目的是保育瀕危動物，還有娛樂（教育）遊客。
【理由】as well as 前後要用一樣的形式，前面是 conserving，所以這裡也用 V-ing。文章的 entertainment（娛樂）改成 entertaining，或 education（教育）改成 educating。
【給分】選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 48
    {sec: "混合題", g: "47-50", q: `下面的句子是文章重點。請從文章中找出最適當的單詞填入空格，需要時改變字形，讓句子語意完整、語法正確。請寫出空格 48 的單詞（一個 word）。
Modern zoos serve the purposes of conserving endangered species as well as __47__ visitors. However, some people are against zoos because the animals __48__ there will lose the freedom they enjoy in the wild.`,
     sol: "confined（也可以寫：caged）",
     exp: `【題意】有人反對動物園，因為關在那裡的動物會失去野外的自由。
【理由】空格放在 animals 後面形容，動物是「被關」，要用過去分詞：confined 或 caged。文章的 confining、caging 要改成過去分詞。
【給分】選字和字形都對得 2 分；字形或拼字錯誤得 1 分。`},
    // 49
    {sec: "混合題", g: "47-50", q: "In the above forum discussion, which [b]ONES[/b] show a positive attitude toward zoos?（多選題）",
     opts: ["Amy", "Ben", "Cathy", "Daniel", "Eddie", "Frank", "George", "Henry", "Irene", "Jack"], ans: "CDGI", keep: true,
     exp: `【題意】論壇裡哪些人對動物園是正面的態度？
【理由】
・Cathy：健康的家庭活動、難忘的經驗。
・Daniel：對瀕危動物是好地方，可以找到伴侶。
・George：有教育功能，親眼看比較容易學。
・Irene：能培養同理心，讓大家更關心快絕種的動物。
【其他選項】
・Amy、Ben、Eddie：反對把動物關起來，或質疑環境不適合。
・Frank：只是說「如果一定要有」，就要給最好的條件，不是支持。
・Henry：說動物園的動物大多不是瀕危，也很難放回野外，是在質疑保育的說法。
・Jack：只說動物園會賺錢、會繼續存在，沒有表示支持。`},
    // 50
    {sec: "混合題", g: "47-50", q: "Which [b]phrase[/b] on the forum discussion carries the meaning of “building the ability to understand and share the feelings of others”?（簡答）",
     sol: "fostering empathy",
     exp: `【題意】論壇裡哪個片語的意思是「培養了解、分享別人感受的能力」？
【理由】empathy 是「同理心」，foster 是「培養」，所以是 Irene 說的 fostering empathy。
【給分】答對得 2 分。`},
    // 中譯英1
    {sec: "中譯英", no: 1, q: `請把這個句子翻成正確、通順的英文：
人類的想像和創意是科技進步最大的驅動力。`,
     sol: `Human imagination and creativity is the biggest driving force for technological advancement.
可以換的寫法：Human’s、Mankind’s；the strongest；driving power；technological advances、advance`,
     exp: `【重點】
・人類的想像和創意：Human（或 Human’s、Mankind’s）imagination and creativity。
・動詞用 is，把想像和創意當成一件事（照參考答案）。
・最大的：the biggest 或 the strongest。
・驅動力：driving force 或 driving power，後面接 for。
・科技進步：technological advancement（或 advances、advance）。
【給分】每題 4 分，每個錯誤扣 0.5 分；句首沒有大寫或標點不對也要扣。`},
    // 中譯英2
    {sec: "中譯英", no: 2, q: `請把這個句子翻成正確、通順的英文：
過去在科幻電影中出現的神奇物件，現在正逐一成真。`,
     sol: `Amazing things that appeared in science-fiction movies in the past are now becoming reality one by one.
可以換的寫法：Fantastic objects；sci-fi；films；becoming real`,
     exp: `【重點】
・神奇物件：Amazing things 或 Fantastic objects，後面用 that appeared in… 形容。
・科幻電影：science-fiction movies 或 sci-fi films。
・過去：in the past，放在 movies 後面，動詞用過去式 appeared。
・現在正……：are now becoming，用現在進行式。
・成真：become reality 或 become real。
・逐一：one by one。
【給分】每題 4 分，每個錯誤扣 0.5 分；句首沒有大寫或標點不對也要扣。`}
  ]
});
