import type { ReadingPassage } from "@/lib/types";

// N4 reading passages set G (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN4G: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n4-61 — A diary entry about being sick
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-61",
    title: "熱[ねつ]が出[で]た日[ひ]の日記[にっき]",
    titleReading: "ねつがでたひのにっき",
    level: "N4",
    summary: "A diary entry about catching a cold, resting at home, and realizing the value of everyday health.",
    estMinutes: 3,
    tags: ["diary", "health", "family"],
    body: [
      "六月[ろくがつ]十日[とおか]　（火曜日[かようび]）　雨[あめ]\n今朝[けさ]起[お]きたら、頭[あたま]が痛[いた]くて、体[からだ]がだるかったです。熱[ねつ]を計[はか]ったら、三十八度[さんじゅうはちど]もありました。母[はは]に病院[びょういん]に連[つ]れて行[い]ってもらって、お医者[いしゃ]さんは「風邪[かぜ]ですね。二、三日[みっか]よく休[やす]んでください」と言[い]いました。",
      "一日中[いちにちじゅう]、布団[ふとん]の中[なか]で寝[ね]ていました。お昼[ひる]に、母[はは]がおかゆを作[つく]ってくれました。おかゆはあまり好[す]きじゃないですが、食[た]べると少[すこ]し元気[げんき]になりました。午後[ごご]には、友達[ともだち]のケンタから「学校[がっこう]の宿題[しゅくだい]は手伝[てつだ]おうか」というメールが来[き]ました。うれしかったので、すぐに返事[へんじ]を書[か]きました。",
      "夜[よる]、熱[ねつ]をもう一度[いちど]計[はか]ると、三十七度[さんじゅうななど]まで下[さ]がっていました。よかったです。病気[びょうき]になると、普通[ふつう]に歩[ある]いたり食[た]べたりできることが、どんなにありがたいかがわかります。早[はや]く元気[げんき]になって、明日[あした]は学校[がっこう]へ行[い]きたいです。"
    ],
    translation: [
      "June 10th (Tuesday) — Rain. When I woke up this morning, my head hurt and I felt sluggish. When I took my temperature, it was thirty-eight degrees. My mother took me to the hospital, and the doctor said, “It's a cold. Please rest well for two or three days.”",
      "I slept in the futon all day. At lunchtime, my mother made rice porridge for me. I don't really like rice porridge, but when I ate it, I felt a little better. In the afternoon, an email came from my friend Kenta saying, “Shall I help you with the school homework?” I was so happy that I wrote back right away.",
      "At night, when I took my temperature again, it had gone down to thirty-seven degrees. What a relief. When you get sick, you realize how grateful you are to be able to walk and eat normally. I want to get better soon and go to school tomorrow."
    ],
    questions: [
      {
        q: "What was the writer's temperature in the morning?",
        choices: ["Thirty-five degrees", "Thirty-seven degrees", "Thirty-eight degrees", "Forty degrees"],
        answerIndex: 2,
        explanation: "The temperature was thirty-eight degrees (三十八度もありました)."
      },
      {
        q: "What did the doctor say to do?",
        choices: ["Go to school tomorrow", "Take a bath twice a day", "Rest well for two or three days", "Drink only water"],
        answerIndex: 2,
        explanation: "The doctor said to rest well for two or three days (二、三日よく休んでください)."
      },
      {
        q: "Why was the writer happy in the afternoon?",
        choices: ["Because the fever went down", "Because Kenta offered to help with homework", "Because mother made curry", "Because school was cancelled"],
        answerIndex: 1,
        explanation: "Kenta emailed to offer help with the homework, and she was happy (宿題は手伝おうかというメール…うれしかった)."
      },
      {
        q: "What did the writer realize while being sick?",
        choices: ["He should exercise more", "Hospitals are expensive", "He doesn't like school", "Being able to walk and eat normally is something to be grateful for"],
        answerIndex: 3,
        explanation: "Being sick taught her how precious normal life is (普通に歩いたり食べたりできることが、どんなにありがたいか)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-62 — Volunteering at a nursing home
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-62",
    title: "老人[ろうじん]ホームでのボランティア",
    titleReading: "ろうじんホームでのぼらんてぃあ",
    level: "N4",
    summary: "A monthly volunteer visit to a nursing home where the writer plays games and listens to life stories.",
    estMinutes: 4,
    tags: ["volunteering", "community", "experience"],
    body: [
      "私[わたし]は月[つき]に一回[いっかい]、駅[えき]の近[ちか]くの老人[ろうじん]ホームでボランティアをしています。始[はじ]めたきっかけは、学校[がっこう]の先生[せんせい]の勧[すす]めでした。最初[さいしょ]は緊張[きんちょう]して、何[なに]を話[はな]せばいいか全[ぜん]然[ぜん]わかりませんでした。しかし、住[す]んでいる人[ひと]たちはとてもやさしくて、すぐに話[はな]せるようになりました。",
      "今[いま]では、一緒[いっしょ]にカルタやオセロをしたり、お茶[ちゃ]を飲[の]みながらおしゃべりをしたりしています。特[とく]に好[す]きなのは、おばあちゃんたちの昔[むかし]の話[はなし]です。一人[ひとり]のおばあちゃんは、若[わか]い頃[ごろ]にダンスの先生[せんせい]をしていたそうです。先月[せんげつ]、その方[かた]に簡単[かんたん]なステップを教[おし]えてもらいました。九十歳[きゅうじゅうさい]なのに、動[うご]きがとても軽[かる]くて、びっくりしました。",
      "ボランティアはお金[かね]にはなりませんが、もらえるものがたくさんあります。おばあちゃんの笑顔[えがお]を見[み]ると、こっちまで元気[げんき]になります。昨日[きのう]、あるおじいちゃんが「また来[き]てくれると、とても楽[たの]しみだよ」と言[い]ってくれました。この言葉[ことば]を聞[き]いて、来月[らいげつ]も絶対[ぜったい]に行[い]こうと決[き]めました。"
    ],
    translation: [
      "Once a month, I volunteer at a nursing home near the station. The reason I started was that my school teacher recommended it. At first I was nervous and had no idea what to talk about. But the people living there were so kind that I soon became able to talk with them.",
      "Now I play karuta and Othello with them, or chat while drinking tea. What I like most is the grandmothers' stories about the old days. One grandmother, I hear, was a dance teacher when she was young. Last month, she taught me some simple steps. Although she is ninety, her movements were so light that I was surprised.",
      "Volunteering doesn't make money, but there are many things I receive in return. When I see the grandmothers' smiles, I feel more energetic too. Yesterday, one grandfather said to me, “I really look forward to you coming again.” When I heard those words, I decided I would absolutely go again next month."
    ],
    questions: [
      {
        q: "Why did the writer start volunteering?",
        choices: ["To earn money", "Her teacher recommended it", "Her grandmother lived there", "She needed experience for a job"],
        answerIndex: 1,
        explanation: "She started because her school teacher recommended it (先生の勧めでした)."
      },
      {
        q: "What surprised the writer about the former dance teacher?",
        choices: ["She moved lightly despite being ninety", "She danced every day", "She was younger than expected", "She refused to teach"],
        answerIndex: 0,
        explanation: "Although she is ninety, her movements were light, which surprised the writer (九十歳なのに、動きがとても軽くて、びっくり)."
      },
      {
        q: "What activities do they do together?",
        choices: ["Karuta, Othello, and chatting over tea", "Cooking and cleaning", "Swimming and jogging", "Watching movies only"],
        answerIndex: 0,
        explanation: "They play karuta and Othello, and chat over tea (カルタやオセロをしたり、お茶を飲みながらおしゃべり)."
      },
      {
        q: "What did the grandfather's words make the writer decide?",
        choices: ["To stop volunteering", "To volunteer at a different home", "To definitely come again next month", "To become a nurse"],
        answerIndex: 2,
        explanation: "After his words, she decided to go again next month for sure (来月も絶対に行こうと決めました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-63 — Sports day
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-63",
    title: "運動[うんどう]会[かい]",
    titleReading: "うんどうかい",
    level: "N4",
    summary: "The annual school sports day: the relay race, the cheering, and a bento lunch with family.",
    estMinutes: 4,
    tags: ["school", "event", "sports"],
    body: [
      "先週[せんしゅう]の土曜日[どようび]、学校[がっこう]の運動[うんどう]会[かい]がありました。二週間[ふたしゅうかん]前[まえ]から、みんなで練習[れんしゅう]をしました。私[わたし]はリレーの三番目[さんばんめ]の走[はし]り手[て]に選[えら]ばれました。選[えら]ばれたときはうれしかったですが、転[ころ]んだらどうしようと心配[しんぱい]になりました。",
      "運動[うんどう]会[かい]の日[ひ]は、いい天気[てんき]でした。まず、応援[おうえん]のダンスがあって、それからクラスごとの対抗[たいこう]リレーがありました。私[わたし]の番[ばん]が来[き]たとき、ドキドキしましたが、前[まえ]の人[ひと]からバトンを受[う]け取[と]って、いちばん前[まえ]まで走[はし]りました。クラスは二位[にい]でした。優勝[ゆうしょう]できませんでしたが、みんなでハイタッチをしました。",
      "お昼[ひる]には、家族[かぞく]と一緒[いっしょ]にシートを敷[し]いて、お母[かあ]さんが作[つく]ったお弁当[べんとう]を食[た]べました。唐揚[からあ]げや卵焼[たまごや]きが入[はい]っていました。お父[とう]さんは写真[しゃしん]をたくさん撮[と]っていました。帰[かえ]る前[まえ]に、妹[いもうと]の綱引きも見[み]ました。運動[うんどう]会[かい]は当日[とうじつ]が一番[いちばん]楽[たの]しいですが、練習[れんしゅう]するうちに、クラスの仲間[なかま]と仲良[なかよ]くなれるのもいいと思[おも]います。"
    ],
    translation: [
      "Last Saturday, our school had its sports day. Everyone had practiced together from two weeks before. I was chosen as the third runner in the relay. I was happy when I was chosen, but I also started to worry, “What if I fall down?”",
      "The day of the sports day had fine weather. First there was a cheering dance, and then the class relay races. When my turn came, my heart was pounding, but I received the baton from the person before me and ran to first place. Our class came second. We couldn't win, but we all gave each other high fives.",
      "At lunchtime, I laid out a sheet with my family and ate the boxed lunch my mother had made. It had fried chicken and rolled omelet in it. My father took lots of photos. Before leaving, I watched my little sister's tug-of-war. The day itself is the most fun part of sports day, but I think it's also good that practicing makes you closer with your classmates."
    ],
    questions: [
      {
        q: "What role was the writer given in the relay?",
        choices: ["First runner", "Second runner", "Third runner", "Final runner"],
        answerIndex: 2,
        explanation: "She was chosen as the third runner (三番目の走り手に選ばれました)."
      },
      {
        q: "How did the writer feel before her turn?",
        choices: ["Completely calm", "Excited and a little nervous", "Sleepy", "Angry"],
        answerIndex: 1,
        explanation: "When her turn came she was excited/nervous (ドキドキしましたが…)."
      },
      {
        q: "What place did the class get?",
        choices: ["First", "Third", "Last", "Second"],
        answerIndex: 3,
        explanation: "The class came second (クラスは二位でした)."
      },
      {
        q: "What was in the bento?",
        choices: ["Fried chicken and rolled omelet", "Sushi and oranges", "Only rice balls", "Ramen and rice"],
        answerIndex: 0,
        explanation: "The bento had fried chicken and rolled omelet (唐揚げや卵焼きが入っていました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-64 — The day the dog came home
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-64",
    title: "犬[いぬ]が家[いえ]に来[き]た日[ひ]",
    titleReading: "いぬがいえにきたひ",
    level: "N4",
    summary: "After years of asking, the family finally takes home a shelter puppy and everyone learns about responsibility.",
    estMinutes: 4,
    tags: ["pet", "family", "animals"],
    body: [
      "私[わたし]は小[ちい]さいときから犬[いぬ]が欲[ほ]しかったですが、両親[りょうしん]は「家[いえ]が狭[せま]いから」と言[い]って、許[ゆる]してくれませんでした。去年[きょねん]、家[いえ]を引[ひ]っ越[こ]して、少[すこ]し広[ひろ]いアパートになったので、もう一度[いちど]お願[ねが]いしてみました。長[なが]い話[はな]し合[あ]いのあと、両親[りょうしん]は「全部[ぜんぶ]あなたが世話[せわ]をするなら」と、やっと許[ゆる]してくれました。",
      "三[みっ]か月[げつ]前[まえ]、保護[ほご]センターから子[こ]犬[いぬ]を引[ひ]き取[と]りました。名前[なまえ]は「モカ」です。茶色[ちゃいろ]くて、耳[みみ]が垂[た]れています。最初[さいしょ]の一週間[いっしゅうかん]は、夜中[よなか]に鳴[な]いて、家族[かぞく]みんなが眠[ねむ]れませんでした。トイレの練習[れんしゅう]も大変[たいへん]でした。でも、うまくできたときは、みんなで拍手[はくしゅ]しました。",
      "今[いま]では、毎朝[まいあさ]六時[ろくじ]にモカの散歩[さんぽ]に行[い]くのが私[わたし]の仕事[しごと]です。最初[さいしょ]は大変[たいへん]だと思[おも]いましたが、朝[あさ]の空気[くうき]を吸[す]って歩[ある]くのは、実[じつ]はとても気[き]持ち[もち]がいいです。モカがいると、家族[かぞく]の話[はなし]も増[ふ]えました。あのとき、「世話[せわ]をするなら」という条件[じょうけん]をつけた両親[りょうしん]は、今[いま]ではモカの一番[いちばん]の友達[ともだち]になっています。"
    ],
    translation: [
      "Ever since I was small, I wanted a dog, but my parents wouldn't allow it, saying, “Our home is too small.” Last year we moved to a slightly bigger apartment, so I asked them once more. After a long discussion, my parents finally allowed it on the condition that “you take care of it entirely yourself.”",
      "Three months ago, we took a puppy from an animal shelter. Its name is Mocha. It is brown, and its ears droop. For the first week, it cried in the middle of the night, and the whole family couldn't sleep. Toilet training was hard too. But when it succeeded, we all clapped.",
      "Now, taking Mocha for a walk at six every morning is my job. At first I thought it would be hard, but breathing the morning air and walking is actually a very nice feeling. Since Mocha came, our family talks more too. My parents, who at the time set the condition “only if you take care of it,” have now become Mocha's best friends."
    ],
    questions: [
      {
        q: "Why did the parents refuse the first request?",
        choices: ["Dogs are expensive", "The house was too small", "Someone had allergies", "They disliked animals"],
        answerIndex: 1,
        explanation: "They said the home was too small (家が狭いから)."
      },
      {
        q: "Where did the family get Mocha?",
        choices: ["From a pet shop", "From a friend", "From an animal shelter", "From the neighbors"],
        answerIndex: 2,
        explanation: "They took the puppy from an animal protection center (保護センターから子犬を引き取りました)."
      },
      {
        q: "What was difficult in the first week?",
        choices: ["Mocha cried at night and toilet training was hard", "Mocha was sick", "The walks were too long", "Mocha bit the father"],
        answerIndex: 0,
        explanation: "In the first week it cried at night and toilet training was hard (夜中に鳴いて…トイレの練習も大変でした)."
      },
      {
        q: "What has changed since Mocha arrived?",
        choices: ["The writer quit school", "The family talks more and the parents love Mocha", "They moved again", "The writer sleeps more"],
        answerIndex: 1,
        explanation: "The family talks more, and the parents became Mocha's best friends (家族の話も増えました…モカの一番の友達になっています)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-65 — New Year at our house
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-65",
    title: "我[わ]が家[いえ]のお正月[しょうがつ]",
    titleReading: "わがいえのおしょうがつ",
    level: "N4",
    summary: "How the writer's family spends New Year: year-end cleaning, shrine visit, New Year's money, and ozoni soup.",
    estMinutes: 4,
    tags: ["new year", "tradition", "family"],
    body: [
      "我[わ]が家[いえ]では、大晦日[おおみそか]の晩[ばん]からお正月[しょうがつ]モードになります。まず、三十一日[さんじゅういちにち]は大掃除[おおそうじ]です。みんなで窓[まど]や玄関[げんかい]をきれいにします。掃除[そうじ]が終[お]わると、母[はは]と一緒[いっしょ]におせち料理[りょうり]を作[つく]ります。私[わたし]の担当[たんとう]は、卵焼[たまごや]きです。年越し蕎麦[としこしそば]を食[た]べて、寝[ね]ます。",
      "元日[がんじつ]の朝[あさ]、家族[かぞく]で近[ちか]くの神社[じんじゃ]へ初詣[はつもうで]に行[い]きます。私[わたし]は毎年[まいとし]、同[おな]じお願[ねが]いをします。「家族[かぞく]みんなが健康[けんこう]でありますように」。帰[かえ]りに、近[ちか]くの親戚[しんせき]の家[いえ]へ行[い]って、お年玉[おとしだま]をもらいます。いとこたちと一緒[いっしょ]に遊[あそ]んで、帰[かえ]るのが遅[おそ]くなります。",
      "お正月[しょうがつ]のお昼[ひる]は、お雑煮[ぞうに]です。餅[もち]は焼[や]いて入[い]れます。祖母[そぼ]から母[はは]に伝[つた]わった味[あじ]です。お正月[しょうがつ]が終[お]わると、ちょっと寂[さび]しくなりますが、また一年[いちねん]がんばる力[ちから]をもらった気[き]がします。来年[らいねん]こそは、スキーに行[い]きたいと思[おも]っています。"
    ],
    translation: [
      "In my family, the New Year mood starts on New Year's Eve. First, on the thirty-first, we do the big year-end cleaning. Everyone cleans the windows and entrance together. When the cleaning is done, I make the New Year's dishes with my mother. My job is the rolled omelet. After eating year-crossing soba noodles, we go to bed.",
      "On the morning of New Year's Day, our family goes to the nearby shrine for the first shrine visit of the year. Every year I make the same wish: “May everyone in my family be healthy.” On the way back, we go to the house of nearby relatives and receive New Year's money. I play with my cousins, and it gets late before we go home.",
      "New Year's lunch is ozoni soup. The mochi is grilled and then added. It is a taste passed down from my grandmother to my mother. When New Year is over, I feel a little lonely, but I feel I have received the strength to try hard for another year. Next year, I definitely want to go skiing."
    ],
    questions: [
      {
        q: "What is the writer's job when making the New Year dishes?",
        choices: ["Making soup", "The rolled omelet", "Grilling fish", "Washing rice"],
        answerIndex: 1,
        explanation: "Her job is the rolled omelet (私の担当は、卵焼きです)."
      },
      {
        q: "What wish does the writer make every year?",
        choices: ["To pass the exams", "To travel abroad", "That everyone in the family stays healthy", "To get a new bike"],
        answerIndex: 2,
        explanation: "Her wish is that everyone in the family be healthy (家族みんなが健康でありますように)."
      },
      {
        q: "Where does the taste of the family's ozoni come from?",
        choices: ["The grandmother, passed to the mother", "A cookbook", "A restaurant", "The father's invention"],
        answerIndex: 0,
        explanation: "It is a taste passed from grandmother to mother (祖母から母に伝わった味です)."
      },
      {
        q: "What does the writer want to do next year?",
        choices: ["Learn to cook ozoni", "Visit a bigger shrine", "Go skiing", "Invite friends over"],
        answerIndex: 2,
        explanation: "Next year she definitely wants to go skiing (来年こそは、スキーに行きたい)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-66 — How to get along with your smartphone
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-66",
    title: "スマホとのつき合[つきあ]い方[かた]",
    titleReading: "すまほとのつきあいかた",
    level: "N4",
    summary: "The writer notices too much screen time, sets three rules, and finds life gets better in a month.",
    estMinutes: 4,
    tags: ["smartphone", "habits", "health"],
    body: [
      "私[わたし]は、スマホを見[み]る時間[じかん]が長[なが]すぎると思[おも]いました。アプリを見[み]ると、一[いち]日[にち]の平均[へいきん]が五時間[ごじかん]もありました。授業[じゅぎょう]中[ちゅう]も、時々[ときどき]見[み]てしまうし、寝[ね]る前[まえ]もベッドで一時間[いちじかん]ぐらい見[み]ています。友達[ともだち]と会[あ]っても、うちはスマホをいじってばかり。これではいけないと思[おも]いました。",
      "そこで、三[みっ]つ[つ]のルールを作[つく]りました。一[ひと]つ目[め]は、食事[しょくじ]のときはスマホを机[つくえ]に置[お]かないことです。二[ふた]つ目[め]は、夜[よる]十一時[じゅういちじ]を過[す]ぎたらスマホを充電器[じゅうでんき]のそばに置[お]くことです。三[みっ]つ目[め]は、暇[ひま]があれば本[ほん]を開[ひら]くことです。最初[さいしょ]の一週間[いっしゅうかん]は、指[ゆび]がスマホを探[さが]してしまいましたが、慣[な]れると楽[らく]になりました。",
      "一[いっ]か月[げつ]経[た]った今[いま]、使[つか]う時間[じかん]は三時間[さんじかん]ぐらいまで減[へ]りました。夜[よる]はよく眠[ねむ]れるし、本[ほん]も三冊[さんさつ]読[よ]めました。スマホをやめる必要[ひつよう]はないと思[おも]いますが、使[つか]い方[かた]を自分[じぶん]で決[き]めることは大切[たいせつ]です。今月[こんげつ]は、友達[ともだち]にもこのルールを教[おし]えて、一緒[いっしょ]にがんばる約束[やくそく]をしました。"
    ],
    translation: [
      "I thought my time looking at my smartphone was too long. When I checked the app, my daily average was a whole five hours. Even during class, I sometimes look at it, and before bed I look at it for about an hour in bed too. Even when I meet my friends, I just fiddle with my phone. I thought this wouldn't do.",
      "So I made three rules. First, don't put the smartphone on the desk during meals. Second, after eleven o'clock at night, put the smartphone next to its charger. Third, if you have free time, open a book. For the first week, my fingers kept searching for the smartphone, but once I got used to it, it became easy.",
      "A month has passed, and now my usage time has gone down to about three hours. I can sleep well at night, and I have read three books. I don't think it's necessary to quit the smartphone, but it's important to decide for yourself how to use it. This month, I taught this rule to my friends too, and we promised to try together."
    ],
    questions: [
      {
        q: "What was the writer's average daily smartphone time?",
        choices: ["Two hours", "Three hours", "Five hours", "Eight hours"],
        answerIndex: 2,
        explanation: "Her daily average was five hours (一日の平均が五時間もありました)."
      },
      {
        q: "Which of the following is one of the writer's rules?",
        choices: ["Use the phone only on weekends", "Don't put the phone on the desk during meals", "Buy a smaller phone", "Delete all apps"],
        answerIndex: 1,
        explanation: "The first rule is not putting the phone on the desk during meals (食事のときはスマホを机に置かないこと)."
      },
      {
        q: "What happened in the first week?",
        choices: ["She gave up the rules", "Her friends laughed at her", "Her eyes got worse", "Her fingers kept searching for the phone"],
        answerIndex: 3,
        explanation: "For the first week her fingers kept reaching for the smartphone (指がスマホを探してしまいました)."
      },
      {
        q: "What does the writer think about smartphones now?",
        choices: ["Everyone should throw them away", "They are useless for study", "It's important to decide how to use them yourself", "They are only for work"],
        answerIndex: 2,
        explanation: "You don't need to quit, but deciding how to use it yourself is important (使い方を自分で決めることは大切)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-67 — My favorite book
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-67",
    title: "私[わたし]の好[す]きな本[ほん]",
    titleReading: "わたしのすきなほん",
    level: "N4",
    summary: "About a book the writer rereads every year — a story of a boy and a dog — and a planned meeting with the author.",
    estMinutes: 4,
    tags: ["book", "hobby", "story"],
    body: [
      "私[わたし]が一番[いちばん]好[す]きな本[ほん]は、「北[きた]の国[くに]の少年[しょうねん]」という本[ほん]です。小学校[しょうがっこう]五年生[ごねんせい]のとき、図書館[としょかん]で偶然[ぐうぜん]見[み]つけました。父[ちち]と犬[いぬ]が北[きた]の国[くに]で生活[せいかつ]を始[はじ]める話[はなし]です。最初[さいしょ]は、「地図[ちず]や写真[しゃしん]ばかりの本[ほん]だな」と思[おも]って、あまり読[よ]む気[き]がしませんでした。",
      "しかし、読[よ]み始[はじ]めると、すぐに話[はなし]の世界[せかい]に入[はい]ってしまいました。少年[しょうねん]は冬[ふゆ]、凍[こお]った湖[みずうみ]を歩[ある]いて渡[わた]ります。そこで出[で]会[あ]った犬[いぬ]と、少[すこ]しずつ心[こころ]を開[ひら]いていきます。特[とく]に、病気[びょうき]の犬[いぬ]を抱[かか]えて病院[びょういん]まで走[はし]る場面[ばめん]は、何度[なんど]読[よ]んでも泣[な]いてしまいます。",
      "この本[ほん]から、親[おや]と子[こ]どもの関係[かんけい]や、生[い]き物[もの]への優[やさ]しさについて、たくさんのことを学[まな]びました。読[よ]むたびに、年[とし]によって気[き]づくことが違[ちが]うのも、面白[おもしろ]いところです。今年[ことし]の夏[なつ]、著者[ちょしゃ]のサイン会[かい]があると聞[き]いたので、ぜひ行[い]って、この本[ほん]についてのお話[はなし]を聞[き]きたいです。"
    ],
    translation: [
      "The book I like most is a book called “The Boy of the Northern Country.” I happened to find it in the library when I was in the fifth grade of elementary school. It is the story of a father and a dog starting a life in a northern country. At first, I thought it was “a book of nothing but maps and pictures,” so I didn't really feel like reading it.",
      "But once I started reading, I was soon drawn into the world of the story. In winter, the boy walks across a frozen lake. There, he meets a dog, and little by little they open their hearts to each other. Especially the scene where he runs to the hospital holding the sick dog makes me cry no matter how many times I read it.",
      "From this book, I learned a lot about the relationship between parents and children, and about kindness to living creatures. One interesting thing is that each time I read it, the things I notice are different depending on my age. This summer, I heard there will be an autograph session with the author, so I definitely want to go and hear their talk about this book."
    ],
    questions: [
      {
        q: "How did the writer find the book?",
        choices: ["A friend recommended it", "By chance at the library", "It was a gift", "The teacher read it in class"],
        answerIndex: 1,
        explanation: "She found it by chance at the library in fifth grade (図書館で偶然見つけました)."
      },
      {
        q: "What does the boy do in winter in the story?",
        choices: ["Crosses a frozen lake on foot", "Builds a snowman", "Plays in the snow all day", "Moves to the city"],
        answerIndex: 0,
        explanation: "In winter the boy walks across a frozen lake (冬、凍った湖を歩いて渡ります)."
      },
      {
        q: "Which scene always makes the writer cry?",
        choices: ["The father leaving home", "The first snow", "Running to the hospital holding the sick dog", "Saying goodbye to the dog"],
        answerIndex: 2,
        explanation: "The scene of running to the hospital holding the sick dog makes her cry every time (病気の犬を抱えて病院まで走る場面)."
      },
      {
        q: "Why does the writer find rereading interesting?",
        choices: ["The story changes each time", "The book gets shorter", "The things she notices differ with age", "New pictures are added"],
        answerIndex: 2,
        explanation: "Each reading, the things she notices differ by age (読むたびに、年によって気づくことが違う)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-68 — My first Shinkansen trip
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-68",
    title: "初[はじ]めての新幹線[しんかんせん]",
    titleReading: "はじめてのしんかんせん",
    level: "N4",
    summary: "The writer's first solo Shinkansen trip to Osaka: buying the ticket, looking for Mt. Fuji, and one small mistake.",
    estMinutes: 4,
    tags: ["travel", "train", "experience"],
    body: [
      "今年[ことし]の春[はる]、一人[ひとり]で新幹線[しんかんせん]に乗[の]って、大阪[おおさか]へ行[い]きました。お姉[ねえ]ちゃんが結婚[けっこん]して、大阪[おおさか]に引[ひ]っ越[こ]したからです。前[まえ]は家族[かぞく]で行[い]きましたが、今回[こんかい]は初[はじ]めての一[ひと]り旅[たび]でした。母[はは]は心配[しんぱい]して、荷物[にもつ]を二回[ふたかい]チェックしました。",
      "切符[きっぷ]はネットで予約[よやく]して、駅[えき]の機械[きかい]で受[う]け取[と]りました。指定席[していせき]の窓[まど]側[がわ]を取[と]りました。発車[はっしゃ]のベルが鳴[な]って、電車[でんしゃ]が動[うご]き出[だ]すと、あっという間[ま]に街[まち]の外[そと]に出[で]ました。富士山[ふじさん]が見[み]えると聞[き]いていたので、ずっと窓[まど]を見[み]ていましたが、その日[ひ]は残念[ざんねん]ながら雲[くも]に隠[かく]れていました。",
      "新幹線[しんかんせん]の中[なか]では、お弁当[べんとう]を食[た]べたり、音楽[おんがく]を聞[き]いたりして、二時間半[にじかんはん]があっという間[ま]でした。途中[とちゅう]、車内[しゃない]で電話[でんわ]をかけてはいけないことを、ちょっと忘[わす]れて話[はな]してしまいました。隣[となり]の人[ひと]は黙[だま]っていましたが、少[すこ]し恥[はじ]ずかしかったです。次[つぎ]は京都[きょうと]にも寄[よ]ってみたいです。"
    ],
    translation: [
      "This spring, I rode the Shinkansen alone and went to Osaka. My big sister got married and moved to Osaka. Before, we went as a family, but this time it was my first solo trip. My mother was worried and checked my luggage twice.",
      "I reserved the ticket online and picked it up at a machine in the station. I got a reserved seat by the window. When the departure bell rang and the train started to move, we were soon outside the city. I had heard that Mt. Fuji would be visible, so I kept looking out of the window, but unfortunately that day it was hidden by clouds.",
      "On the Shinkansen, I ate a boxed lunch and listened to music, and the two and a half hours were over in no time. On the way, I briefly forgot that you mustn't make phone calls inside the train and ended up chatting. The person next to me stayed silent, but I felt a little embarrassed. Next time, I want to stop by Kyoto too."
    ],
    questions: [
      {
        q: "Why did the writer go to Osaka?",
        choices: ["For a school trip", "Because her sister moved there after getting married", "For a job interview", "To see Mt. Fuji"],
        answerIndex: 1,
        explanation: "Her big sister married and moved to Osaka (お姉ちゃんが結婚して、大阪に引っ越したからです)."
      },
      {
        q: "How did she get the ticket?",
        choices: ["Reserved online and picked it up at the station machine", "Bought it from a friend", "Her mother bought it", "Got it free at the hotel"],
        answerIndex: 0,
        explanation: "She reserved online and picked it up at a station machine (ネットで予約して、駅の機械で受け取りました)."
      },
      {
        q: "What was disappointing during the ride?",
        choices: ["Mt. Fuji was hidden by clouds", "The train was late", "The bento was sold out", "The seat was uncomfortable"],
        answerIndex: 0,
        explanation: "Unfortunately Mt. Fuji was hidden by clouds that day (その日は残念ながら雲に隠れていました)."
      },
      {
        q: "What mistake did the writer make?",
        choices: ["She talked on the phone inside the train", "She lost her ticket", "She missed her stop", "She sat in the wrong seat"],
        answerIndex: 0,
        explanation: "She briefly forgot calls are forbidden and chatted (車内で電話をかけてはいけないことを、ちょっと忘れて)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-69 — Shopping online
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-69",
    title: "ネットでの買[か]い物[もの]",
    titleReading: "ねっとでのかいもの",
    level: "N4",
    summary: "The convenience of online shopping, one disappointing sweater, and a rule about when to shop online.",
    estMinutes: 4,
    tags: ["shopping", "internet", "habits"],
    body: [
      "私[わたし]はよく、ネットで買[か]い物[もの]をします。店[みせ]に行[い]かなくてもいいし、夜[よる]でも昼[ひる]でも注文[ちゅうもん]できます。評判[ひょうばん]や値段[ねだん]を比[くら]べるのも簡単[かんたん]です。近[ちか]くの商店街[しょうてんがい]にない物[もの]も買[か]えますし、重[おも]い物[もの]は家[いえ]まで届[とど]けてくれるので、楽[らく]です。",
      "しかし、ネット買[かい]物[もの]には悪[わる]いところもあります。先月[せんげつ]、写真[しゃしん]では青[あお]いセーターを買[か]ったのに、届[とど]いた物[もの]は暗[くら]い紺色[こんいろ]でした。サイズも少[すこ]し大[おお]きかったです。返品[へんぴん]もできましたが、手紙[てがみ]を書[か]いたり、箱[はこ]を用意[ようい]したりして、思[おも]ったより時間[じかん]がかかりました。それに、届[とど]くまで一週間[いっしゅうかん]待[ま]たなければなりませんでした。",
      "今[いま]では、服[ふく]はできるだけ店[みせ]で試着[しちゃく]してから買[か]うようにしています。ネットは、本[ほん]や文房具[ぶんぼうぐ]など、失敗[しっぱい]の少[すく]ない物[もの]だけにするルールです。便利[べんり]さと、手[て]に取[と]って確[たし]かめる安心[あんしん]の両方[りょうほう]、大切[たいせつ]なのは使[つか]い分[わ]けることだと学[まな]びました。"
    ],
    translation: [
      "I often shop online. I don't have to go to the store, and I can order any time, night or day. It's easy to compare reputations and prices. I can also buy things not available at the local shopping street, and heavy things are delivered to my house, so it's convenient.",
      "However, online shopping also has bad points. Last month, even though I bought a blue sweater in the photo, what arrived was a dark navy color. The size was a little big too. I was able to return it, but writing a letter and preparing the box took more time than I expected. Also, I had to wait a week until it arrived.",
      "Now, for clothes, I try them on in a store as much as possible before buying. For online shopping, my rule is to buy only things with little risk of failure, like books and stationery. I learned that the important thing is to use both wisely: the convenience of online shopping and the peace of mind of checking things with your own hands."
    ],
    questions: [
      {
        q: "What is one advantage of online shopping mentioned?",
        choices: ["It is always cheaper", "Heavy things are delivered to your house", "You get gifts every time", "Delivery is instant"],
        answerIndex: 1,
        explanation: "Heavy things are delivered to your home (重い物は家まで届けてくれるので、楽です)."
      },
      {
        q: "What was wrong with the sweater?",
        choices: ["The color was different and the size too big", "It was torn", "It smelled bad", "It was the wrong brand"],
        answerIndex: 0,
        explanation: "It arrived dark navy, not blue, and the size was a little big (暗い紺色…サイズも少し大きかった)."
      },
      {
        q: "Why does the writer now buy clothes in stores?",
        choices: ["Stores are cheaper", "To try them on before buying", "Because delivery stopped", "Her mother told her to"],
        answerIndex: 1,
        explanation: "She tries clothes on in stores before buying (服はできるだけ店で試着してから買うようにしています)."
      },
      {
        q: "What did the writer learn at the end?",
        choices: ["It's important to use online and stores wisely", "Never shop online again", "Expensive things are better", "Buying books online is forbidden"],
        answerIndex: 0,
        explanation: "The important thing is using both appropriately (大切なのは使い分けることだと学びました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-70 — Helping at home
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-70",
    title: "家[いえ]の手伝[てつだ]い",
    titleReading: "いえのてつだい",
    level: "N4",
    summary: "Weekly chores in a two-income household and what the writer learned about her mother's daily effort.",
    estMinutes: 4,
    tags: ["family", "chores", "cooking"],
    body: [
      "うちは、両親[りょうしん]が共[きょう]働[どう]きなので、子[こ]どもも家[いえ]の仕事[しごと]を手伝[てつだ]います。私[わたし]の担当[たんとう]は、月曜日[げつようび]と木曜日[もくようび]の夕飯[ゆうはん]を作[つく]ることと、ゴミを出[だ]すことです。妹[いもうと]は、洗濯[せんたく]と、表[おもて]の掃除[そうじ]です。最初[さいしょ]は「勉強[べんきょう]が忙[いそが]しいのに」と文句[もんく]を言[い]っていましたが、今[いま]は慣[な]れました。",
      "夕飯[ゆうはん]は、初[はじ]めは簡単[かんたん]な物[もの]しか作[つく]れませんでした。お母[かあ]さんが週末[しゅうまつ]にやり方[かた]を教[おし]えてくれるので、今[いま]はカレーや炒[いた]め物[もの]、味噌汁[みそしる]も作[つく]れます。お父[とう]さんは、「食[た]べた人[ひと]の顔[かお]を見[み]るのが一番[いちばん]のごちそうだよ」と言[い]いました。妹[いもうと]が「おいしい」と言[い]ってくれると、なんだかうれしくなります。",
      "手伝[てつだ]うようになって、家[いえ]の仕事[しごと]がどれほど大変[たいへん]かがわかりました。お母[かあ]さんは、仕事[しごと]のあと、毎日[まいにち]こうしていったのです。お金[かね]はもらいませんが、家族[かぞく]が笑[わら]ってくれると、やる気[き]が出[で]ます。この経験[けいけん]は、将来[しょうらい]一人暮[ひとりぐ]らしをするとき、必[かなら]ず役[やく]に立[だ]つと思[おも]います。"
    ],
    translation: [
      "In my family, both parents work, so the children also help with the housework. My jobs are cooking dinner on Mondays and Thursdays and taking out the garbage. My little sister does the laundry and cleans the front of the house. At first I complained, “I'm busy with my studies,” but now I'm used to it.",
      "At first, I could only make simple things for dinner. Because my mother teaches me how on weekends, I can now make curry, stir-fried dishes, and even miso soup. My father said, “Seeing the faces of the people who eat it is the greatest treat.” When my little sister says, “It's delicious,” I somehow feel happy.",
      "Since I started helping, I understand how hard housework is. This is what my mother had been doing every day after work. I don't get paid, but when my family smiles, I feel motivated. I'm sure this experience will be useful when I live alone in the future."
    ],
    questions: [
      {
        q: "What are the writer's household jobs?",
        choices: ["Cooking dinner twice a week and taking out the garbage", "Washing the car", "Cleaning all the windows", "Only doing homework"],
        answerIndex: 0,
        explanation: "Her jobs are cooking dinner on Mondays and Thursdays and taking out the garbage (夕飯を作ることと、ゴミを出すこと)."
      },
      {
        q: "Who taught the writer how to cook?",
        choices: ["Her father", "Her mother on weekends", "A cooking class", "Her sister"],
        answerIndex: 1,
        explanation: "Her mother teaches her how on weekends (お母さんが週末にやり方を教えてくれるので)."
      },
      {
        q: "What did the father say is the best treat?",
        choices: ["Seeing the faces of the people who eat", "Expensive food", "Resting after work", "Eating out"],
        answerIndex: 0,
        explanation: "Seeing the eaters' faces is the greatest treat (食べた人の顔を見るのが一番のごちそう)."
      },
      {
        q: "What does the writer think about the future?",
        choices: ["She will stop helping", "The experience will be useful when living alone", "She wants to be a chef", "She will marry early"],
        answerIndex: 1,
        explanation: "This experience will surely be useful when living alone (将来一人暮らしをするとき、必ず役に立つ)."
      }
    ]
  }
];
